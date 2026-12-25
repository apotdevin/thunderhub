import { Checkbox } from '@/components/ui/checkbox';
import { shorten } from '../../components/generic/helpers';
import { Sats } from './LoopOutFields';
import { GetChannelBalancesQuery } from '../../graphql/queries/__generated__/getChannelBalances.generated';

export type LoopChannel = GetChannelBalancesQuery['getChannels'][number];

export const getChannelName = (channel: LoopChannel): string =>
  channel.partner_node_info?.node?.alias || shorten(channel.partner_public_key);

type LoopOutChannelsProps = {
  channels: LoopChannel[];
  selected: string[];
  onChange: (selected: string[]) => void;
};

export const LoopOutChannels = ({
  channels,
  selected,
  onChange,
}: LoopOutChannelsProps) => {
  const toggle = (id: string, checked: boolean) =>
    onChange(
      checked ? [...selected, id] : selected.filter(other => other !== id)
    );

  if (!channels.length) {
    return (
      <p className="rounded-md border p-3 text-sm text-muted-foreground">
        No active channels.
      </p>
    );
  }

  return (
    <div className="max-h-64 divide-y overflow-y-auto rounded-md border">
      {channels.map(channel => (
        <label
          key={channel.id}
          className="flex cursor-pointer items-center gap-3 px-3 py-2 transition-colors hover:bg-muted/50"
        >
          <Checkbox
            checked={selected.includes(channel.id)}
            onCheckedChange={checked => toggle(channel.id, checked === true)}
          />
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-sm">{getChannelName(channel)}</span>
            <span className="font-mono text-[11px] text-muted-foreground">
              {channel.id}
            </span>
          </span>
          <span className="shrink-0 text-sm tabular-nums">
            <Sats amount={channel.local_balance} />
          </span>
        </label>
      ))}
    </div>
  );
};
