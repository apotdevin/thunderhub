import { GraphQLError } from 'graphql';

jest.mock('../../accounts/accounts.service', () => ({
  AccountsService: jest.fn(),
}));
jest.mock('../../security/security.decorators', () => ({
  CurrentUser: () => () => undefined,
}));
jest.mock('../../security/security.types', () => ({}));

import { LoopResolver } from './loop.resolver';
import { LoopError } from './loop.service';
import { CreateLoopOutInput, LoopdSwapStatus } from './loop.types';

const NOW = 1_700_000_000;
const user = { id: 'account' } as never;

const mockService = () => ({
  getConnection: jest.fn().mockReturnValue({ socket: '127.0.0.1:8081' }),
  getInfo: jest.fn(),
  getOutTerms: jest.fn().mockResolvedValue({
    min_swap_amount: '250000',
    max_swap_amount: '5000000',
  }),
  getOutQuote: jest.fn(),
  loopOut: jest.fn(),
  listOutSwaps: jest.fn(),
});

const validInput = (): CreateLoopOutInput => ({
  amount: 250_000,
  channels: ['800000x1234x1'],
  conf_target: 9,
  max_swap_routing_fee: 5_010,
  max_prepay_routing_fee: 36,
  max_miner_fee: 500_000,
  max_swap_fee: 1_000,
  max_prepay_amt: 1_337,
  swap_publication_deadline: NOW + 30 * 60,
});

const swap = (overrides: Partial<LoopdSwapStatus>): LoopdSwapStatus => ({
  amt: '250000',
  id: 'aa',
  type: 'LOOP_OUT',
  state: 'INITIATED',
  failure_reason: 'FAILURE_REASON_NONE',
  initiation_time: '1700000000000000000',
  last_update_time: '1700000000000000000',
  cost_server: '0',
  cost_onchain: '0',
  cost_offchain: '0',
  outgoing_chan_set: [],
  ...overrides,
});

describe('LoopResolver', () => {
  const logger = { info: jest.fn(), error: jest.fn() };
  let service: ReturnType<typeof mockService>;
  let resolver: LoopResolver;

  beforeEach(() => {
    jest.spyOn(Date, 'now').mockReturnValue(NOW * 1000);
    service = mockService();
    resolver = new LoopResolver(service as never, logger as never);
  });

  afterEach(() => jest.restoreAllMocks());

  describe('getLoopInfo', () => {
    it('is null when the account has no loopd', async () => {
      service.getConnection.mockReturnValue(undefined);

      await expect(resolver.getLoopInfo(user)).resolves.toBeNull();
      expect(service.getInfo).not.toHaveBeenCalled();
    });

    it('returns the loopd version and network', async () => {
      service.getInfo.mockResolvedValue({
        version: '0.36.0',
        network: 'mainnet',
        rpc_listen: 'localhost:11010',
      });

      await expect(resolver.getLoopInfo(user)).resolves.toEqual({
        version: '0.36.0',
        network: 'mainnet',
      });
    });

    it('fails when loopd is configured but down', async () => {
      service.getInfo.mockRejectedValue(new LoopError('connection refused'));

      await expect(resolver.getLoopInfo(user)).rejects.toThrow(
        'Unable to connect to loopd: connection refused'
      );
    });
  });

  describe('getLoopOutQuote', () => {
    it.each([0, -1, 1.5, Number.MAX_SAFE_INTEGER + 1])(
      'rejects the amount %p',
      async amount => {
        await expect(resolver.getLoopOutQuote(user, amount)).rejects.toThrow(
          GraphQLError
        );
        expect(service.getOutQuote).not.toHaveBeenCalled();
      }
    );

    it('quotes an economy swap with a 30 minute deadline', async () => {
      service.getOutQuote.mockResolvedValue({
        swap_fee_sat: '1000',
        prepay_amt_sat: '1337',
        htlc_sweep_fee_sat: '2000',
        conf_target: 9,
      });

      const quote = await resolver.getLoopOutQuote(user, 250_000);

      expect(service.getOutQuote).toHaveBeenCalledWith(
        'account',
        250_000,
        NOW + 30 * 60,
        undefined
      );
      expect(quote.max_miner_fee).toBe(500_000);
      expect(quote.swap_publication_deadline).toBe(NOW + 30 * 60);
    });

    it('quotes a fast swap with a deadline of now', async () => {
      service.getOutQuote.mockResolvedValue({
        swap_fee_sat: '1000',
        prepay_amt_sat: '1337',
        htlc_sweep_fee_sat: '2000',
        conf_target: 6,
      });

      await resolver.getLoopOutQuote(user, 250_000, 6, true);

      expect(service.getOutQuote).toHaveBeenCalledWith(
        'account',
        250_000,
        NOW,
        6
      );
    });
  });

  describe('createLoopOut', () => {
    it.each<[string, Partial<CreateLoopOutInput>, string]>([
      ['a fractional amount', { amount: 250_000.5 }, 'whole number'],
      ['an amount below the terms', { amount: 249_999 }, 'between'],
      ['an amount above the terms', { amount: 5_000_001 }, 'between'],
      ['a negative limit', { max_miner_fee: -1 }, 'max_miner_fee'],
      ['a fractional limit', { max_swap_fee: 1.5 }, 'max_swap_fee'],
      ['an unsafe limit', { max_prepay_amt: 2 ** 53 }, 'max_prepay_amt'],
      ['a bad channel id', { channels: ['800000:1234:1'] }, 'channel id'],
      [
        'a deadline in an hour',
        { swap_publication_deadline: NOW + 3600 },
        'deadline',
      ],
      ['a missing deadline', { swap_publication_deadline: 0 }, 'deadline'],
      ['a long label', { label: 'x'.repeat(501) }, '500 bytes'],
      ['a reserved label', { label: '[reserved] autoloop' }, '[reserved]'],
      ['a zero confirmation target', { conf_target: 0 }, 'confirmation target'],
    ])('rejects %s', async (_, overrides, message) => {
      const error = await resolver
        .createLoopOut(user, { ...validInput(), ...overrides })
        .catch(e => e);

      expect(error).toBeInstanceOf(GraphQLError);
      expect(error.message).toContain(message);
      expect(error.message).not.toContain('may still have started');
      expect(service.loopOut).not.toHaveBeenCalled();
    });

    it('starts the swap with the confirmed limits', async () => {
      service.loopOut.mockResolvedValue({
        id_bytes: Buffer.from('ab'.repeat(32), 'hex').toString('base64'),
        htlc_address: 'bc1qdeprecated',
        htlc_address_p2tr: 'bc1ptaproot',
        server_message: '',
      });

      const result = await resolver.createLoopOut(user, validInput());

      expect(result).toEqual({
        id: 'ab'.repeat(32),
        htlc_address: 'bc1ptaproot',
        server_message: undefined,
      });
      expect(service.loopOut).toHaveBeenCalledWith(
        'account',
        expect.objectContaining({
          amt: '250000',
          outgoing_chan_set: ['879609302301671425'],
          max_miner_fee: '500000',
          swap_publication_deadline: String(NOW + 30 * 60),
          initiator: 'thunderhub',
        })
      );
    });

    it.each([
      ['loopd refuses the swap', 'balance too low'],
      ['loopd fails after saving it', 'unable to persist swap'],
      ['loopd does not answer', 'loopd did not answer within 30 seconds'],
      ['the connection drops', 'Unable to reach loopd at x: socket hang up'],
    ])('warns that the swap may have started when %s', async (_, message) => {
      service.loopOut.mockRejectedValue(new LoopError(message));

      await expect(resolver.createLoopOut(user, validInput())).rejects.toThrow(
        `Loop Out failed: ${message}. loopd may still have started the swap, so check the swap list before you try again.`
      );
    });

    it('adds no hint when the terms fetch fails before any swap request', async () => {
      service.getOutTerms.mockRejectedValue(
        new LoopError('connection refused')
      );

      const error = await resolver
        .createLoopOut(user, validInput())
        .catch(e => e);

      expect(error.message).toBe(
        'Unable to get the Loop Out terms: connection refused'
      );
      expect(service.loopOut).not.toHaveBeenCalled();
    });
  });

  describe('getLoopSwaps', () => {
    it('returns Loop Out swaps, newest first', async () => {
      service.listOutSwaps.mockResolvedValue({
        swaps: [
          swap({ id: 'old', initiation_time: '1600000000000000000' }),
          swap({ id: 'in', type: 'LOOP_IN' }),
          swap({ id: 'new', initiation_time: '1700000000000000000' }),
        ],
      });

      const swaps = await resolver.getLoopSwaps(user);

      expect(swaps.map(s => s.id)).toEqual(['new', 'old']);
    });

    it('handles a node without swaps', async () => {
      service.listOutSwaps.mockResolvedValue({ swaps: [] });

      await expect(resolver.getLoopSwaps(user)).resolves.toEqual([]);
    });
  });
});
