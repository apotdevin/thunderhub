import {
  CreateLoopOutInput,
  LoopdOutQuote,
  LoopdOutRequest,
  LoopdOutTerms,
  LoopdSwapResponse,
  LoopdSwapStatus,
  LoopOutLimits,
  LoopOutQuote,
  LoopOutTerms,
  LoopSwap,
} from './loop.types';

// Fee limits mirror the Loop CLI (getOutLimits and getMaxRoutingFee in
// cmd/loop/main.go, CalcFee in swap/fees.go).
const MAX_ROUTING_FEE_BASE = 10;
const MAX_ROUTING_FEE_RATE = 20_000;
const FEE_RATE_TOTAL_PARTS = 1_000_000;
const MINER_FEE_MULTIPLIER = 250;

/** Like the CLI, an economy swap lets the server wait 30 minutes. */
export const ECONOMY_SWAP_WAIT_SECONDS = 30 * 60;
const CLOCK_SLACK_SECONDS = 60;

/** The CLI's default: reveal the preimage after one HTLC confirmation. */
const HTLC_CONFIRMATIONS = 1;
export const LOOP_INITIATOR = 'thunderhub';

// loopd rejects labels longer than 500 bytes or with its reserved prefix.
const MAX_LABEL_BYTES = 500;
const RESERVED_LABEL_PREFIX = '[reserved]';

// lnd packs a short channel id as (block << 40) | (tx << 16) | output.
const BLOCK_SHIFT = BigInt(40);
const TX_SHIFT = BigInt(16);
const MAX_BLOCK = 0xffffff;
const MAX_TX = 0xffffff;
const MAX_OUTPUT = 0xffff;
const SHORT_CHANNEL_ID = /^(\d{1,8})x(\d{1,8})x(\d{1,5})$/;
const UINT64 = /^\d{1,20}$/;
const MAX_UINT64 = (BigInt(1) << BigInt(64)) - BigInt(1);
const NANOS_PER_MILLI = BigInt(1_000_000);

const isSats = (value: number) => Number.isSafeInteger(value) && value >= 0;

export const nowInSeconds = () => Math.floor(Date.now() / 1000);

export const getMaxRoutingFee = (amount: number): number =>
  MAX_ROUTING_FEE_BASE +
  Number(
    (BigInt(amount) * BigInt(MAX_ROUTING_FEE_RATE)) /
      BigInt(FEE_RATE_TOTAL_PARTS)
  );

export const getOutLimits = (
  amount: number,
  quote: Pick<
    LoopOutQuote,
    'swap_fee_sat' | 'prepay_amt_sat' | 'htlc_sweep_fee_sat'
  >
): LoopOutLimits => ({
  max_swap_routing_fee: getMaxRoutingFee(amount),
  max_prepay_routing_fee: getMaxRoutingFee(quote.prepay_amt_sat),
  max_miner_fee: quote.htlc_sweep_fee_sat * MINER_FEE_MULTIPLIER,
  max_swap_fee: quote.swap_fee_sat,
  max_prepay_amt: quote.prepay_amt_sat,
});

export const getPublicationDeadline = (fast: boolean, now: number): number =>
  fast ? now : now + ECONOMY_SWAP_WAIT_SECONDS;

/** Converts a BOLT 7 short channel id (`block`x`tx`x`output`) to lnd's id. */
export const toLndChannelId = (shortId: string): string => {
  const match = SHORT_CHANNEL_ID.exec(shortId);
  const [block, tx, output] = (match?.slice(1) || []).map(Number);

  if (!match || block > MAX_BLOCK || tx > MAX_TX || output > MAX_OUTPUT) {
    throw new Error(`Invalid channel id: ${shortId}`);
  }

  return (
    (BigInt(block) << BLOCK_SHIFT) |
    (BigInt(tx) << TX_SHIFT) |
    BigInt(output)
  ).toString();
};

/** Converts lnd's uint64 channel id to a BOLT 7 short channel id. */
export const toShortChannelId = (lndId: string): string => {
  const id = UINT64.test(lndId) ? BigInt(lndId) : undefined;

  if (id === undefined || id > MAX_UINT64) {
    throw new Error(`Invalid channel id: ${lndId}`);
  }

  const block = id >> BLOCK_SHIFT;
  const tx = (id >> TX_SHIFT) & BigInt(MAX_TX);
  const output = id & BigInt(MAX_OUTPUT);

  return `${block}x${tx}x${output}`;
};

/** Parses one of loopd's 64-bit integer strings as a number of sats. */
export const parseSats = (value: string | number | undefined): number => {
  const sats =
    typeof value === 'string' && /^-?\d+$/.test(value) ? Number(value) : value;

  if (typeof sats !== 'number' || !Number.isSafeInteger(sats)) {
    throw new Error(`loopd returned an invalid amount: ${value}`);
  }

  return sats;
};

const nanosToIso = (nanos: string): string => {
  if (!UINT64.test(nanos)) {
    throw new Error(`loopd returned an invalid time: ${nanos}`);
  }

  return new Date(Number(BigInt(nanos) / NANOS_PER_MILLI)).toISOString();
};

/** loopd sends the swap hash as base64 bytes and deprecates the hex id. */
export const getSwapId = ({
  id,
  id_bytes,
}: Pick<LoopdSwapResponse, 'id' | 'id_bytes'>): string =>
  id_bytes ? Buffer.from(id_bytes, 'base64').toString('hex') : id || '';

export const getHtlcAddress = (
  swap: Pick<
    LoopdSwapResponse,
    'htlc_address' | 'htlc_address_p2tr' | 'htlc_address_p2wsh'
  >
): string =>
  swap.htlc_address_p2tr || swap.htlc_address_p2wsh || swap.htlc_address || '';

export const mapTerms = (terms: LoopdOutTerms): LoopOutTerms => ({
  min_swap_amount: parseSats(terms.min_swap_amount),
  max_swap_amount: parseSats(terms.max_swap_amount),
});

export const mapQuote = (
  amount: number,
  quote: LoopdOutQuote,
  deadline: number
): LoopOutQuote => {
  const fees = {
    swap_fee_sat: parseSats(quote.swap_fee_sat),
    prepay_amt_sat: parseSats(quote.prepay_amt_sat),
    htlc_sweep_fee_sat: parseSats(quote.htlc_sweep_fee_sat),
  };

  return {
    amount,
    ...fees,
    conf_target: quote.conf_target,
    ...getOutLimits(amount, fees),
    swap_publication_deadline: deadline,
  };
};

export const mapSwap = (swap: LoopdSwapStatus): LoopSwap => ({
  id: getSwapId(swap),
  state: swap.state,
  failure_reason:
    swap.failure_reason && swap.failure_reason !== 'FAILURE_REASON_NONE'
      ? swap.failure_reason
      : undefined,
  amt: parseSats(swap.amt),
  initiation_time: nanosToIso(swap.initiation_time),
  last_update_time: nanosToIso(swap.last_update_time),
  htlc_address: getHtlcAddress(swap),
  cost_server: parseSats(swap.cost_server),
  cost_onchain: parseSats(swap.cost_onchain),
  cost_offchain: parseSats(swap.cost_offchain),
  outgoing_chan_set: (swap.outgoing_chan_set || []).map(toShortChannelId),
  label: swap.label || undefined,
});

export const checkAmount = (amount: number): void => {
  if (!Number.isSafeInteger(amount) || amount <= 0) {
    throw new Error('The amount must be a whole number of sats above zero');
  }
};

const checkLimits = (input: CreateLoopOutInput): void => {
  const limits: (keyof LoopOutLimits)[] = [
    'max_swap_routing_fee',
    'max_prepay_routing_fee',
    'max_miner_fee',
    'max_swap_fee',
    'max_prepay_amt',
  ];

  limits.forEach(limit => {
    if (!isSats(input[limit])) {
      throw new Error(`${limit} must be a whole number of sats`);
    }
  });
};

const checkDeadline = (deadline: number, now: number): void => {
  const latest = now + ECONOMY_SWAP_WAIT_SECONDS + CLOCK_SLACK_SECONDS;

  if (!Number.isSafeInteger(deadline) || deadline <= 0 || deadline > latest) {
    throw new Error('Invalid publication deadline. Get a new quote.');
  }
};

const checkLabel = (label: string): void => {
  if (Buffer.byteLength(label, 'utf8') > MAX_LABEL_BYTES) {
    throw new Error(`The label can have at most ${MAX_LABEL_BYTES} bytes`);
  }
  if (label.startsWith(RESERVED_LABEL_PREFIX)) {
    throw new Error(`The label cannot start with ${RESERVED_LABEL_PREFIX}`);
  }
};

const checkLoopOutInput = (
  input: CreateLoopOutInput,
  { min_swap_amount, max_swap_amount }: LoopOutTerms,
  now: number
): void => {
  checkAmount(input.amount);
  if (input.amount < min_swap_amount || input.amount > max_swap_amount) {
    throw new Error(
      `The amount must be between ${min_swap_amount} and ${max_swap_amount} sats`
    );
  }
  checkLimits(input);
  checkDeadline(input.swap_publication_deadline, now);
  checkLabel(input.label?.trim() || '');
  if (input.conf_target != null && input.conf_target < 1) {
    throw new Error('The confirmation target must be at least 1 block');
  }
};

/** Validates a Loop Out from the client and builds loopd's request. */
export const getLoopOutRequest = (
  input: CreateLoopOutInput,
  terms: LoopOutTerms,
  now: number
): LoopdOutRequest => {
  checkLoopOutInput(input, terms, now);

  const address = input.address?.trim() || '';
  const channels = (input.channels || []).map(toLndChannelId);

  return {
    amt: String(input.amount),
    dest: address,
    is_external_addr: !!address,
    max_swap_routing_fee: String(input.max_swap_routing_fee),
    max_prepay_routing_fee: String(input.max_prepay_routing_fee),
    max_swap_fee: String(input.max_swap_fee),
    max_prepay_amt: String(input.max_prepay_amt),
    max_miner_fee: String(input.max_miner_fee),
    outgoing_chan_set: [...new Set(channels)],
    sweep_conf_target: input.conf_target || 0,
    htlc_confirmations: HTLC_CONFIRMATIONS,
    swap_publication_deadline: String(input.swap_publication_deadline),
    label: input.label?.trim() || '',
    initiator: LOOP_INITIATOR,
  };
};
