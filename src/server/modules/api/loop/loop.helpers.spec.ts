import {
  ECONOMY_SWAP_WAIT_SECONDS,
  getLoopOutRequest,
  getMaxRoutingFee,
  getOutLimits,
  getPublicationDeadline,
  getSwapId,
  mapQuote,
  mapSwap,
  parseSats,
  toLndChannelId,
  toShortChannelId,
} from './loop.helpers';
import { CreateLoopOutInput, LoopdSwapStatus } from './loop.types';

describe('loop helpers', () => {
  describe('getMaxRoutingFee', () => {
    // 10 sat base plus 2% of the amount, rounded down like Go's integer math.
    it.each([
      [0, 10],
      [49, 10],
      [50, 11],
      [1_337, 36],
      [250_000, 5_010],
      [1_234_567, 24_701],
      [100_000_000, 2_000_010],
    ])('allows %i sats to cost at most %i sats', (amount, expected) => {
      expect(getMaxRoutingFee(amount)).toBe(expected);
    });
  });

  describe('getOutLimits', () => {
    it('matches the Loop CLI limits for a quote', () => {
      const limits = getOutLimits(1_234_567, {
        swap_fee_sat: 1_500,
        prepay_amt_sat: 1_337,
        htlc_sweep_fee_sat: 1_234,
      });

      expect(limits).toEqual({
        max_swap_routing_fee: 24_701,
        max_prepay_routing_fee: 36,
        max_miner_fee: 308_500,
        max_swap_fee: 1_500,
        max_prepay_amt: 1_337,
      });
    });
  });

  describe('getPublicationDeadline', () => {
    it('publishes a fast swap now', () => {
      expect(getPublicationDeadline(true, 1_700_000_000)).toBe(1_700_000_000);
    });

    it('lets the server wait 30 minutes for an economy swap', () => {
      expect(getPublicationDeadline(false, 1_700_000_000)).toBe(
        1_700_000_000 + 30 * 60
      );
    });
  });

  describe('channel ids', () => {
    it.each([
      ['0x0x0', '0'],
      ['1x0x0', '1099511627776'],
      ['800000x1234x1', '879609302301671425'],
      ['840000x2000x0', '923589767462912000'],
      ['16777215x16777215x65535', '18446744073709551615'],
    ])('converts %s to %s and back', (shortId, lndId) => {
      expect(toLndChannelId(shortId)).toBe(lndId);
      expect(toShortChannelId(lndId)).toBe(shortId);
    });

    it.each([
      '',
      '1x2',
      '1x2x3x4',
      'ax1x1',
      '-1x0x0',
      ' 1x0x0',
      '1:0:0',
      '1.5x0x0',
      '16777216x0x0',
      '0x16777216x0',
      '0x0x65536',
      '123456789x0x0',
    ])('rejects the short channel id %p', shortId => {
      expect(() => toLndChannelId(shortId)).toThrow('Invalid channel id');
    });

    it.each(['', 'abc', '-1', '1.5', '1e3', '18446744073709551616'])(
      'rejects the lnd channel id %p',
      lndId => {
        expect(() => toShortChannelId(lndId)).toThrow('Invalid channel id');
      }
    );
  });

  describe('parseSats', () => {
    it('parses 64-bit integer strings', () => {
      expect(parseSats('0')).toBe(0);
      expect(parseSats('2100000000000000')).toBe(2_100_000_000_000_000);
      expect(parseSats(42)).toBe(42);
    });

    it.each(['', '1.5', 'abc', '9007199254740993', undefined])(
      'rejects %p',
      value => {
        expect(() => parseSats(value)).toThrow('invalid amount');
      }
    );
  });

  describe('getSwapId', () => {
    it('reads the hash from id_bytes', () => {
      const hash = 'ab'.repeat(32);
      const id_bytes = Buffer.from(hash, 'hex').toString('base64');
      expect(getSwapId({ id_bytes, id: 'ignored' })).toBe(hash);
    });

    it('falls back to the deprecated hex id', () => {
      expect(getSwapId({ id: 'cd'.repeat(32) })).toBe('cd'.repeat(32));
    });
  });

  describe('mapQuote', () => {
    it('adds the limits and the deadline to the quote', () => {
      const quote = mapQuote(
        250_000,
        {
          swap_fee_sat: '1000',
          prepay_amt_sat: '1337',
          htlc_sweep_fee_sat: '2000',
          conf_target: 9,
        },
        1_700_000_000
      );

      expect(quote).toEqual({
        amount: 250_000,
        swap_fee_sat: 1_000,
        prepay_amt_sat: 1_337,
        htlc_sweep_fee_sat: 2_000,
        conf_target: 9,
        max_swap_routing_fee: 5_010,
        max_prepay_routing_fee: 36,
        max_miner_fee: 500_000,
        max_swap_fee: 1_000,
        max_prepay_amt: 1_337,
        swap_publication_deadline: 1_700_000_000,
      });
    });
  });

  describe('mapSwap', () => {
    const swap: LoopdSwapStatus = {
      amt: '250000',
      id_bytes: Buffer.from('ef'.repeat(32), 'hex').toString('base64'),
      type: 'LOOP_OUT',
      state: 'SUCCESS',
      failure_reason: 'FAILURE_REASON_NONE',
      initiation_time: '1700000000123456789',
      last_update_time: '1700000600000000000',
      htlc_address: 'bc1qdeprecated',
      htlc_address_p2wsh: '',
      htlc_address_p2tr: 'bc1ptaproot',
      cost_server: '1000',
      cost_onchain: '1500',
      cost_offchain: '20',
      outgoing_chan_set: ['879609302301671425'],
      label: '',
    };

    it('converts amounts, times and channel ids', () => {
      expect(mapSwap(swap)).toEqual({
        id: 'ef'.repeat(32),
        state: 'SUCCESS',
        failure_reason: undefined,
        amt: 250_000,
        initiation_time: '2023-11-14T22:13:20.123Z',
        last_update_time: '2023-11-14T22:23:20.000Z',
        htlc_address: 'bc1ptaproot',
        cost_server: 1_000,
        cost_onchain: 1_500,
        cost_offchain: 20,
        outgoing_chan_set: ['800000x1234x1'],
        label: undefined,
      });
    });

    it('keeps the failure reason of a failed swap', () => {
      const failed = mapSwap({
        ...swap,
        state: 'FAILED',
        failure_reason: 'FAILURE_REASON_OFFCHAIN',
      });
      expect(failed.failure_reason).toBe('FAILURE_REASON_OFFCHAIN');
    });
  });

  describe('getLoopOutRequest', () => {
    const now = 1_700_000_000;
    const terms = { min_swap_amount: 250_000, max_swap_amount: 10_000_000 };
    const input: CreateLoopOutInput = {
      amount: 250_000,
      channels: ['800000x1234x1', '840000x2000x0', '800000x1234x1'],
      conf_target: 9,
      label: ' rebalance ',
      max_swap_routing_fee: 5_010,
      max_prepay_routing_fee: 36,
      max_miner_fee: 500_000,
      max_swap_fee: 1_000,
      max_prepay_amt: 1_337,
      swap_publication_deadline: now + ECONOMY_SWAP_WAIT_SECONDS,
    };

    it('builds the loopd request with 64-bit values as strings', () => {
      expect(getLoopOutRequest(input, terms, now)).toEqual({
        amt: '250000',
        dest: '',
        is_external_addr: false,
        max_swap_routing_fee: '5010',
        max_prepay_routing_fee: '36',
        max_swap_fee: '1000',
        max_prepay_amt: '1337',
        max_miner_fee: '500000',
        outgoing_chan_set: ['879609302301671425', '923589767462912000'],
        sweep_conf_target: 9,
        htlc_confirmations: 1,
        swap_publication_deadline: String(now + ECONOMY_SWAP_WAIT_SECONDS),
        label: 'rebalance',
        initiator: 'thunderhub',
      });
    });

    it('marks a custom address as external', () => {
      const request = getLoopOutRequest(
        { ...input, address: ' bc1qexample ' },
        terms,
        now
      );
      expect(request.dest).toBe('bc1qexample');
      expect(request.is_external_addr).toBe(true);
    });

    it('lets loopd pick the channels and the confirmation target', () => {
      const request = getLoopOutRequest(
        { ...input, channels: undefined, conf_target: undefined },
        terms,
        now
      );
      expect(request.outgoing_chan_set).toEqual([]);
      expect(request.sweep_conf_target).toBe(0);
    });
  });
});
