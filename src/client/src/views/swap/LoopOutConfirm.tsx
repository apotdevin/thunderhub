import { ReactNode, useRef } from 'react';
import toast from 'react-hot-toast';
import { useApolloClient } from '@apollo/client';
import { AlertTriangle, Loader2 } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Sats } from './LoopOutFields';
import { useCreateLoopOutMutation } from '../../graphql/mutations/__generated__/createLoopOut.generated';
import { getErrorContent } from '../../utils/error';
import { getChannelName, LoopChannel } from './LoopOutChannels';
import { CONNECTION_LOST_MESSAGE, isConnectionLost } from './loopOut.helpers';
import { LoopOutQuote, LoopOutQuoteType } from './LoopOutQuote';

const SWAP_LIST_QUERY = 'GetLoopSwaps';

export type LoopOutPlan = {
  quote: LoopOutQuoteType;
  channels: LoopChannel[];
  address: string;
  fast: boolean;
  label: string;
  balanceWarning?: string;
};

type LoopOutConfirmProps = {
  plan: LoopOutPlan | null;
  onClose: () => void;
  onStarted: () => void;
  /** The outcome may be unknown, so the form asks for a new quote. */
  onFailed: () => void;
};

const Row = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="flex items-start justify-between gap-4 text-sm">
    <span className="shrink-0 text-muted-foreground">{label}</span>
    <span className="min-w-0 text-right font-medium wrap-break-word">
      {children}
    </span>
  </div>
);

const Summary = ({ plan }: { plan: LoopOutPlan }) => (
  <div className="space-y-2">
    <Row label="Amount">
      <Sats amount={plan.quote.amount} />
    </Row>
    <Row label="From">
      {plan.channels.length
        ? plan.channels
            .map(channel => `${getChannelName(channel)} (${channel.id})`)
            .join(', ')
        : 'Any channel, loopd picks'}
    </Row>
    <Row label="To">
      {plan.address ? (
        <span className="font-mono text-xs break-all">{plan.address}</span>
      ) : (
        "This node's on-chain wallet"
      )}
    </Row>
    <Row label="Speed">
      {plan.fast ? 'Fast' : 'Economy, the server may wait 30 minutes'}
    </Row>
    {plan.label && <Row label="Label">{plan.label}</Row>}
    {plan.balanceWarning && (
      <p className="text-xs text-amber-600 dark:text-amber-400">
        {plan.balanceWarning}
      </p>
    )}
  </div>
);

export const LoopOutConfirm = ({
  plan,
  onClose,
  onStarted,
  onFailed,
}: LoopOutConfirmProps) => {
  const client = useApolloClient();
  const [createLoopOut, { loading }] = useCreateLoopOutMutation({
    refetchQueries: [SWAP_LIST_QUERY],
    onCompleted: ({ createLoopOut: swap }) => {
      toast.success(
        <div className="space-y-1">
          <div>Loop Out started</div>
          <div className="font-mono text-[11px] break-all">{swap.id}</div>
        </div>
      );
      onStarted();
    },
    onError: error => {
      toast.error(
        isConnectionLost(error) ? (
          <div className="space-y-1">
            <div>{CONNECTION_LOST_MESSAGE}</div>
            <div className="text-xs opacity-70">{error.message}</div>
          </div>
        ) : (
          getErrorContent(error)
        )
      );
      client.refetchQueries({ include: [SWAP_LIST_QUERY] });
      onFailed();
    },
  });

  // A second click before React re-renders must not start a second swap.
  const starting = useRef(false);

  const start = async () => {
    if (!plan || starting.current) return;
    starting.current = true;
    const { quote } = plan;

    await createLoopOut({
      variables: {
        input: {
          amount: quote.amount,
          channels: plan.channels.map(channel => channel.id),
          address: plan.address || undefined,
          conf_target: quote.conf_target,
          label: plan.label || undefined,
          max_swap_routing_fee: quote.max_swap_routing_fee,
          max_prepay_routing_fee: quote.max_prepay_routing_fee,
          max_miner_fee: quote.max_miner_fee,
          max_swap_fee: quote.max_swap_fee,
          max_prepay_amt: quote.max_prepay_amt,
          swap_publication_deadline: quote.swap_publication_deadline,
        },
      },
    }).finally(() => {
      starting.current = false;
    });
  };

  return (
    <Dialog open={!!plan} onOpenChange={open => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Start Loop Out</DialogTitle>
          <DialogDescription>
            Check the details. The swap starts when you confirm.
          </DialogDescription>
        </DialogHeader>

        {plan && (
          <div className="space-y-4">
            <Summary plan={plan} />
            <LoopOutQuote quote={plan.quote} />
            <Alert>
              <AlertTriangle />
              <AlertDescription>
                Keep loopd running until the swap shows Success. loopd sweeps
                the funds on-chain itself.
              </AlertDescription>
            </Alert>
          </div>
        )}

        <DialogFooter>
          <Button variant="ghost" onClick={onClose} disabled={loading}>
            Back
          </Button>
          <Button onClick={start} disabled={!plan || loading}>
            {loading && <Loader2 className="animate-spin" size={16} />}
            Start Loop Out
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
