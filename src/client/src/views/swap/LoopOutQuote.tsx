import { ReactNode } from 'react';
import { Sats } from './LoopOutFields';
import { GetLoopOutQuoteQuery } from '../../graphql/queries/__generated__/getLoopOutQuote.generated';
import {
  getEstimatedFee,
  getMaxFailureCost,
  getMaxSuccessCost,
  MAX_SWEEP_FEE_PERCENT,
} from './loopOut.helpers';

export type LoopOutQuoteType = GetLoopOutQuoteQuery['getLoopOutQuote'];

const Line = ({
  label,
  children,
  strong,
}: {
  label: string;
  children: ReactNode;
  strong?: boolean;
}) => (
  <div className="flex items-center justify-between gap-4 text-sm">
    <span className="text-muted-foreground">{label}</span>
    <span className={strong ? 'font-semibold' : 'font-medium'}>{children}</span>
  </div>
);

const Section = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <div className="space-y-1.5">
    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
      {title}
    </h4>
    {children}
  </div>
);

// loopd 0.36 does not hold the sweep to max_miner_fee: it caps the fee of the
// whole sweep transaction instead, so only the off-chain limits are shown.
export const LoopOutQuote = ({ quote }: { quote: LoopOutQuoteType }) => (
  <div className="space-y-4 rounded-lg border bg-muted/30 p-4">
    <Section title="Estimated cost">
      <Line label="Loop service fee">
        <Sats amount={quote.swap_fee_sat} />
      </Line>
      <Line label="On-chain sweep fee (estimate)">
        <Sats amount={quote.htlc_sweep_fee_sat} />
      </Line>
      <Line label="Total before routing fees" strong>
        <Sats amount={getEstimatedFee(quote)} />
      </Line>
    </Section>

    <div className="h-px bg-border" />

    <Section title="Limits loopd enforces">
      <Line label="Loop service fee">
        <Sats amount={quote.max_swap_fee} />
      </Line>
      <Line label="Prepay (no-show penalty)">
        <Sats amount={quote.max_prepay_amt} />
      </Line>
      <Line label="Swap routing fee">
        <Sats amount={quote.max_swap_routing_fee} />
      </Line>
      <Line label="Prepay routing fee">
        <Sats amount={quote.max_prepay_routing_fee} />
      </Line>
      <Line label="Most it costs off-chain if it succeeds" strong>
        <Sats amount={getMaxSuccessCost(quote)} />
      </Line>
      <Line label="Most it costs off-chain if the main payment fails" strong>
        <Sats amount={getMaxFailureCost(quote)} />
      </Line>
      <p className="pt-1 text-xs text-muted-foreground">
        The prepay is paid first and counts toward the amount and the service
        fee. If the main payment fails after the prepay settled, you lose the
        prepay and its routing fee. Once the main payment settles, the whole
        amount depends on loopd sweeping the HTLC before it times out, so keep
        loopd running until the swap shows Success. The sweep fee is only an
        estimate. loopd caps it at {MAX_SWEEP_FEE_PERCENT}% of what the sweep
        transaction moves, and one sweep can batch several swaps, so the
        on-chain cost can rise above the estimate when chain fees rise.
      </p>
    </Section>
  </div>
);
