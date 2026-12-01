import { ApolloError } from '@apollo/client';
import { AlertTriangle, Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { getFormatDate, getWithCopy } from '../../components/generic/helpers';
import { Sats } from './LoopOutFields';
import { useGetChannelBalancesQuery } from '../../graphql/queries/__generated__/getChannelBalances.generated';
import {
  GetLoopSwapsQuery,
  useGetLoopSwapsQuery,
} from '../../graphql/queries/__generated__/getLoopSwaps.generated';
import { getErrorContent } from '../../utils/error';
import { getChannelName } from './LoopOutChannels';
import {
  getFailureLabel,
  getStateLabel,
  getStateTone,
  getSwapListView,
  isCostIncomplete,
  LOOP_SWAPS_POLL_MS,
  SwapStateTone,
} from './loopOut.helpers';

type LoopSwap = GetLoopSwapsQuery['getLoopSwaps'][number];

const TONE_CLASSES: Record<SwapStateTone, string> = {
  pending: 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400',
  success: 'bg-green-500/10 text-green-700 dark:text-green-400',
  failure: 'bg-red-500/10 text-red-700 dark:text-red-400',
};

const StateBadge = ({ swap }: { swap: LoopSwap }) => (
  <div className="flex flex-col items-start gap-0.5">
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${TONE_CLASSES[getStateTone(swap.state)]}`}
    >
      {getStateLabel(swap.state)}
    </span>
    {swap.failure_reason && (
      <span className="max-w-36 text-[11px] whitespace-normal text-muted-foreground">
        {getFailureLabel(swap.failure_reason)}
      </span>
    )}
  </div>
);

const useChannelNames = () => {
  const { data } = useGetChannelBalancesQuery();
  const names = new Map<string, string>();

  data?.getChannels.forEach(channel =>
    names.set(channel.id, getChannelName(channel))
  );

  return names;
};

// loopd forgets the channel set of older swaps when it restarts.
const getChannelsLabel = (swap: LoopSwap, names: Map<string, string>) =>
  swap.outgoing_chan_set.length
    ? swap.outgoing_chan_set.map(id => names.get(id) || id).join(', ')
    : 'Not set';

const getStarted = (swap: LoopSwap) =>
  getFormatDate(swap.initiation_time, 'yyyy.MM.dd HH:mm');

const SwapId = ({ swap }: { swap: LoopSwap }) => (
  <div className="flex flex-col gap-0.5">
    {getWithCopy(swap.id)}
    {swap.label && (
      <span
        className="max-w-40 truncate text-muted-foreground"
        title={swap.label}
      >
        {swap.label}
      </span>
    )}
  </div>
);

const Costs = ({ swap }: { swap: LoopSwap }) => (
  <div className="flex flex-col items-end gap-0.5">
    <Sats amount={swap.cost_server + swap.cost_onchain + swap.cost_offchain} />
    <span className="text-[11px] text-muted-foreground">
      Fee <Sats amount={swap.cost_server} noUnit /> · Chain{' '}
      <Sats amount={swap.cost_onchain} noUnit /> · Routing{' '}
      <Sats amount={swap.cost_offchain} noUnit />
    </span>
    {isCostIncomplete(swap.state) && (
      <span className="max-w-36 text-right text-[11px] whitespace-normal text-amber-600 dark:text-amber-400">
        May leave out a forfeited prepay
      </span>
    )}
  </div>
);

const SwapTable = ({ swaps }: { swaps: LoopSwap[] }) => {
  const names = useChannelNames();

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Started</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead>State</TableHead>
          <TableHead>Channels</TableHead>
          <TableHead className="text-right">Cost</TableHead>
          <TableHead>Swap</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {swaps.map(swap => (
          <TableRow key={swap.id}>
            <TableCell className="text-muted-foreground">
              {getStarted(swap)}
            </TableCell>
            <TableCell>
              <Sats amount={swap.amt} />
            </TableCell>
            <TableCell>
              <StateBadge swap={swap} />
            </TableCell>
            <TableCell className="text-xs">
              {getChannelsLabel(swap, names)}
            </TableCell>
            <TableCell className="text-right">
              <Costs swap={swap} />
            </TableCell>
            <TableCell className="text-xs">
              <SwapId swap={swap} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

/** Phones get one stacked row per swap instead of a wide table. */
const SwapRows = ({ swaps }: { swaps: LoopSwap[] }) => {
  const names = useChannelNames();

  return (
    <div className="divide-y">
      {swaps.map(swap => (
        <div key={swap.id} className="flex flex-col gap-1.5 py-3 text-xs">
          <div className="flex items-start justify-between gap-2 text-sm">
            <Sats amount={swap.amt} />
            <StateBadge swap={swap} />
          </div>
          <div className="flex justify-between gap-2 text-muted-foreground">
            <span>{getStarted(swap)}</span>
            <span className="truncate">{getChannelsLabel(swap, names)}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-muted-foreground">Cost</span>
            <Costs swap={swap} />
          </div>
          <SwapId swap={swap} />
        </div>
      ))}
    </div>
  );
};

const ListError = ({
  error,
  hasSwaps,
}: {
  error: ApolloError;
  hasSwaps: boolean;
}) => (
  <Alert variant="destructive" className="mb-3">
    <AlertTriangle />
    <AlertTitle>
      {hasSwaps
        ? 'Unable to refresh the swaps. This list may be out of date.'
        : 'Unable to load the swaps from loopd.'}
    </AlertTitle>
    <AlertDescription>{getErrorContent(error)}</AlertDescription>
  </Alert>
);

export const LoopSwaps = () => {
  const { data, previousData, error } = useGetLoopSwapsQuery({
    pollInterval: LOOP_SWAPS_POLL_MS,
  });

  const { swaps, loading, empty, stale } = getSwapListView({
    swaps: data?.getLoopSwaps,
    previousSwaps: previousData?.getLoopSwaps,
    failed: !!error,
  });

  return (
    <div className="flex flex-col gap-4">
      <div className="space-y-1">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          Loop Out History
          {swaps.length > 0 && (
            <Badge variant="secondary" className="min-w-5 justify-center">
              {swaps.length}
            </Badge>
          )}
        </h2>
        <p className="text-xs text-muted-foreground">
          loopd finishes each swap on its own. Keep it running until the swap
          shows Success.
        </p>
      </div>

      <Card>
        <CardContent>
          {stale && error && (
            <ListError error={error} hasSwaps={swaps.length > 0} />
          )}
          {loading && (
            <div className="flex justify-center py-6">
              <Loader2
                className="animate-spin text-muted-foreground"
                size={20}
              />
            </div>
          )}
          {empty && (
            <p className="py-4 text-center text-xs text-muted-foreground">
              No Loop Out swaps yet.
            </p>
          )}
          {swaps.length > 0 && (
            <>
              <div className="md:hidden">
                <SwapRows swaps={swaps} />
              </div>
              <div className="hidden md:block">
                <SwapTable swaps={swaps} />
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
