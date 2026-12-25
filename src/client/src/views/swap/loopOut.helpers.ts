export type LoopOutTermsLimits = {
  min_swap_amount: number;
  max_swap_amount: number;
};

export type LoopOutCosts = {
  swap_fee_sat: number;
  htlc_sweep_fee_sat: number;
  max_swap_fee: number;
  max_prepay_amt: number;
  max_swap_routing_fee: number;
  max_prepay_routing_fee: number;
};

export type LoopOutChannel = {
  id: string;
  local_balance: number;
  local_reserve: number;
};

export type SwapStateTone = 'pending' | 'success' | 'failure';

export const LOOP_SWAPS_POLL_MS = 30_000;

// The Loop CLI's routing fee limit (cmd/loop/main.go getMaxRoutingFee). loopd
// needs the amount plus this limit to fit in the selected channels.
const MAX_ROUTING_FEE_BASE = 10;
const MAX_ROUTING_FEE_RATE = 20_000;
const FEE_RATE_TOTAL_PARTS = 1_000_000;

/**
 * loopd caps a sweep fee at 20% of what the sweep transaction moves
 * (utils/fees.go). One sweep can batch several swaps.
 */
export const MAX_SWEEP_FEE_PERCENT = 20;

const STATE_LABELS: Record<string, string> = {
  INITIATED: 'In progress',
  PREIMAGE_REVEALED: 'Sweeping',
  HTLC_PUBLISHED: 'HTLC published',
  INVOICE_SETTLED: 'Invoice settled',
  SUCCESS: 'Success',
  FAILED: 'Failed',
};

const FAILURE_LABELS: Record<string, string> = {
  FAILURE_REASON_OFFCHAIN: 'No route within the fee limits',
  FAILURE_REASON_TIMEOUT: 'The server HTLC confirmed too late',
  FAILURE_REASON_SWEEP_TIMEOUT: 'The sweep did not confirm in time',
  FAILURE_REASON_INSUFFICIENT_VALUE: 'The server HTLC was too small',
  FAILURE_REASON_TEMPORARY: 'Temporary error, restart loopd',
  FAILURE_REASON_INCORRECT_AMOUNT: 'Incorrect HTLC amount',
  FAILURE_REASON_ABANDONED: 'Abandoned',
  FAILURE_REASON_INSUFFICIENT_CONFIRMED_BALANCE: 'Not enough confirmed balance',
  FAILURE_REASON_INCORRECT_HTLC_AMT_SWEPT: 'Incorrect HTLC amount swept',
};

export const getStateLabel = (state: string): string =>
  STATE_LABELS[state] ?? state;

export const getFailureLabel = (reason: string): string =>
  FAILURE_LABELS[reason] ?? reason;

export const getStateTone = (state: string): SwapStateTone => {
  if (state === 'SUCCESS') return 'success';
  if (state === 'FAILED') return 'failure';
  return 'pending';
};

/**
 * loopd adds the prepay to a swap's cost only when the main payment settles
 * (loopout.go handlePaymentResult), so a failed swap's cost can leave it out.
 */
export const isCostIncomplete = (state: string): boolean =>
  getStateTone(state) === 'failure';

/** What a channel can send: loopd leaves the channel reserve untouched. */
export const getSpendable = (channel: LoopOutChannel): number =>
  Math.max(0, channel.local_balance - channel.local_reserve);

/** The fee estimate the Loop CLI shows: the swap fee plus the sweep fee. */
export const getEstimatedFee = (quote: LoopOutCosts): number =>
  quote.swap_fee_sat + quote.htlc_sweep_fee_sat;

/** The most a successful swap can cost off-chain: the fee and both routes. */
export const getMaxSuccessCost = (quote: LoopOutCosts): number =>
  quote.max_swap_fee +
  quote.max_swap_routing_fee +
  quote.max_prepay_routing_fee;

/**
 * The most a failed swap can cost: if the main payment fails after the
 * prepay settled, the prepay and its routing fee are lost.
 */
export const getMaxFailureCost = (quote: LoopOutCosts): number =>
  quote.max_prepay_amt + quote.max_prepay_routing_fee;

export const CONNECTION_LOST_MESSAGE =
  "The connection dropped before loopd's answer arrived. The swap may have started, so check the swap list before you try again.";

/**
 * True when a request failed without any answer from the server, so the
 * browser never saw what loopd did.
 */
export const isConnectionLost = ({
  graphQLErrors,
  networkError,
}: {
  graphQLErrors: readonly unknown[];
  networkError?: unknown;
}): boolean => !graphQLErrors.length && !!networkError;

export const getMaxRoutingFee = (amount: number): number =>
  MAX_ROUTING_FEE_BASE +
  Math.floor((amount * MAX_ROUTING_FEE_RATE) / FEE_RATE_TOTAL_PARTS);

/** What the selected channels must be able to send for this amount. */
export const getRequiredBalance = (amount: number): number =>
  amount + getMaxRoutingFee(amount);

/** The largest amount whose routing fee limit still fits in the balance. */
export const getMaxAmount = (spendable: number): number => {
  if (spendable <= MAX_ROUTING_FEE_BASE) return 0;

  // A lower bound, since the routing fee rounds down; then step up.
  let amount = Math.floor(
    ((spendable - MAX_ROUTING_FEE_BASE) * FEE_RATE_TOTAL_PARTS) /
      (FEE_RATE_TOTAL_PARTS + MAX_ROUTING_FEE_RATE)
  );
  while (getRequiredBalance(amount + 1) <= spendable) amount++;

  return amount;
};

/** Checks the amount against the terms. This check is exact, so it blocks. */
export const getAmountError = (
  amount: number,
  { min_swap_amount, max_swap_amount }: LoopOutTermsLimits
): string | undefined => {
  if (!Number.isSafeInteger(amount) || amount <= 0) {
    return 'Enter a whole number of sats.';
  }
  if (amount < min_swap_amount) {
    return `The minimum is ${min_swap_amount.toLocaleString()} sats.`;
  }
  if (amount > max_swap_amount) {
    return `The maximum is ${max_swap_amount.toLocaleString()} sats.`;
  }
  return undefined;
};

/**
 * Warns when the selected channels look too small. It only advises: loopd
 * also splits the payment and sees live balances, so its own check decides.
 */
export const getBalanceWarning = (
  amount: number,
  spendable?: number
): string | undefined => {
  if (spendable === undefined || getRequiredBalance(amount) <= spendable) {
    return undefined;
  }

  return `The selected channels may be too small: they can send ${spendable.toLocaleString()} sats, and this amount needs ${getRequiredBalance(amount).toLocaleString()} sats with its routing fee limit. loopd makes the final check.`;
};

export type SwapListView<T> = {
  swaps: T[];
  loading: boolean;
  /** No swaps exist, as far as the last successful answer shows. */
  empty: boolean;
  /** The last answer failed, so the swaps shown may be out of date. */
  stale: boolean;
};

/**
 * Keeps the last good swaps when a refresh fails, and never calls the list
 * empty unless loopd itself just said so.
 */
export const getSwapListView = <T>({
  swaps,
  previousSwaps,
  failed,
}: {
  swaps?: T[];
  previousSwaps?: T[];
  failed: boolean;
}): SwapListView<T> => {
  const known = swaps ?? (failed ? previousSwaps : undefined);

  return {
    swaps: known ?? [],
    loading: !failed && !swaps,
    empty: !failed && !!swaps && !swaps.length,
    stale: failed,
  };
};
