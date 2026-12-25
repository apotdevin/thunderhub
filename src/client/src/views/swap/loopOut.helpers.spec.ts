import {
  getAmountError,
  getBalanceWarning,
  getEstimatedFee,
  getMaxAmount,
  getMaxFailureCost,
  getMaxSuccessCost,
  getMaxRoutingFee,
  getRequiredBalance,
  getSpendable,
  getStateTone,
  getSwapListView,
  isConnectionLost,
  isCostIncomplete,
} from './loopOut.helpers';

const terms = { min_swap_amount: 250_000, max_swap_amount: 5_000_000 };

const quote = {
  swap_fee_sat: 1_000,
  htlc_sweep_fee_sat: 2_000,
  max_swap_fee: 1_000,
  max_prepay_amt: 1_337,
  max_swap_routing_fee: 5_010,
  max_prepay_routing_fee: 36,
};

describe('getAmountError', () => {
  it('accepts an amount within the terms', () => {
    expect(getAmountError(250_000, terms)).toBeUndefined();
    expect(getAmountError(5_000_000, terms)).toBeUndefined();
  });

  it.each([0, -1, 1.5, NaN])('rejects %p', amount => {
    expect(getAmountError(amount, terms)).toBe('Enter a whole number of sats.');
  });

  it('rejects amounts outside the terms', () => {
    expect(getAmountError(249_999, terms)).toMatch('minimum');
    expect(getAmountError(5_000_001, terms)).toMatch('maximum');
  });

  it('leaves the channel balance out of the blocking check', () => {
    expect(getAmountError(300_000, terms)).toBeUndefined();
  });
});

describe('getBalanceWarning', () => {
  it('stays quiet when no channel is selected', () => {
    expect(getBalanceWarning(300_000)).toBeUndefined();
  });

  it('warns when the routing fee limit does not fit', () => {
    // 300,000 sats need 300,000 + 10 + 6,000 sats of balance.
    expect(getBalanceWarning(300_000, 306_010)).toBeUndefined();
    expect(getBalanceWarning(300_000, 306_009)).toBe(
      'The selected channels may be too small: they can send 306,009 sats, and this amount needs 306,010 sats with its routing fee limit. loopd makes the final check.'
    );
    expect(getBalanceWarning(300_000, 300_000)).toMatch('needs 306,010');
  });
});

describe('getSpendable', () => {
  it('keeps the channel reserve', () => {
    expect(
      getSpendable({
        id: '1x1x1',
        local_balance: 500_000,
        local_reserve: 10_000,
      })
    ).toBe(490_000);
  });

  it('never goes below zero', () => {
    expect(
      getSpendable({ id: '1x1x1', local_balance: 5_000, local_reserve: 10_000 })
    ).toBe(0);
  });
});

describe('fees', () => {
  it('estimates the swap fee plus the sweep fee', () => {
    expect(getEstimatedFee(quote)).toBe(3_000);
  });

  it('bounds a successful swap by the fee and both routing limits', () => {
    expect(getMaxSuccessCost(quote)).toBe(6_046);
  });

  it('bounds a failed swap by the prepay and its routing limit', () => {
    expect(getMaxFailureCost(quote)).toBe(1_373);
  });
});

describe('routing fee limit', () => {
  it.each([
    [49, 10],
    [50, 11],
    [250_000, 5_010],
    [1_234_567, 24_701],
  ])('allows %i sats %i sats of routing fees, like the CLI', (amount, fee) => {
    expect(getMaxRoutingFee(amount)).toBe(fee);
  });

  it.each([0, 10, 11, 61, 306_009, 306_010, 15_284_780])(
    'finds the largest amount that fits in %i sats',
    spendable => {
      const amount = getMaxAmount(spendable);
      expect(amount).toBeGreaterThanOrEqual(0);
      if (amount > 0) {
        expect(getRequiredBalance(amount)).toBeLessThanOrEqual(spendable);
      }
      expect(getRequiredBalance(amount + 1)).toBeGreaterThan(spendable);
    }
  );

  it('matches the hand-computed limit', () => {
    expect(getMaxAmount(306_010)).toBe(300_000);
    expect(getMaxAmount(306_009)).toBe(299_999);
    expect(getMaxAmount(10)).toBe(0);
  });
});

describe('getStateTone', () => {
  it.each([
    ['SUCCESS', 'success'],
    ['FAILED', 'failure'],
    ['INITIATED', 'pending'],
    ['PREIMAGE_REVEALED', 'pending'],
  ])('shows %s as %s', (state, tone) => {
    expect(getStateTone(state)).toBe(tone);
  });
});

describe('getSwapListView', () => {
  const swaps = [{ id: 'a' }, { id: 'b' }];

  it('waits for the first answer', () => {
    expect(getSwapListView({ failed: false })).toEqual({
      swaps: [],
      loading: true,
      empty: false,
      stale: false,
    });
  });

  it('shows the swaps loopd returned', () => {
    expect(getSwapListView({ swaps, failed: false })).toEqual({
      swaps,
      loading: false,
      empty: false,
      stale: false,
    });
  });

  it('calls the list empty only when loopd said so', () => {
    expect(getSwapListView({ swaps: [], failed: false }).empty).toBe(true);
  });

  it('keeps the last good swaps when a refresh fails', () => {
    expect(getSwapListView({ previousSwaps: swaps, failed: true })).toEqual({
      swaps,
      loading: false,
      empty: false,
      stale: true,
    });
  });

  it('never looks empty when the first load fails', () => {
    expect(getSwapListView({ failed: true })).toEqual({
      swaps: [],
      loading: false,
      empty: false,
      stale: true,
    });
  });

  it('does not call the list empty when a refresh after an empty list fails', () => {
    expect(getSwapListView({ previousSwaps: [], failed: true }).empty).toBe(
      false
    );
  });
});

describe('isConnectionLost', () => {
  it('is true when only the transport failed', () => {
    expect(
      isConnectionLost({
        graphQLErrors: [],
        networkError: new Error('Failed to fetch'),
      })
    ).toBe(true);
  });

  it('is false when the server answered with an error', () => {
    expect(
      isConnectionLost({
        graphQLErrors: [{ message: 'Loop Out failed: ...' }],
        networkError: null,
      })
    ).toBe(false);
  });

  it('is false without any error', () => {
    expect(isConnectionLost({ graphQLErrors: [], networkError: null })).toBe(
      false
    );
  });
});

describe('isCostIncomplete', () => {
  it.each([
    ['FAILED', true],
    ['SUCCESS', false],
    ['INITIATED', false],
    ['PREIMAGE_REVEALED', false],
  ])('marks the cost of a %s swap: %p', (state, incomplete) => {
    expect(isCostIncomplete(state)).toBe(incomplete);
  });
});
