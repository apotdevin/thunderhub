import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { ChevronRight, Loader2, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useGetChannelBalancesQuery } from '../../graphql/queries/__generated__/getChannelBalances.generated';
import { useGetLoopOutQuoteLazyQuery } from '../../graphql/queries/__generated__/getLoopOutQuote.generated';
import { getErrorContent } from '../../utils/error';
import { LoopOutChannels } from './LoopOutChannels';
import { LoopOutConfirm, LoopOutPlan } from './LoopOutConfirm';
import { Choice, Field, Hint, Sats } from './LoopOutFields';
import { LoopOutQuote, LoopOutQuoteType } from './LoopOutQuote';
import {
  getAmountError,
  getBalanceWarning,
  getMaxAmount,
  getSpendable,
  LoopOutTermsLimits,
} from './loopOut.helpers';

type Destination = 'wallet' | 'address';
type Speed = 'economy' | 'fast';

const DESTINATIONS: Record<Destination, string> = {
  wallet: 'Node wallet',
  address: 'Address',
};

const SPEEDS: Record<Speed, string> = { economy: 'Economy', fast: 'Fast' };

const SPEED_HINTS: Record<Speed, string> = {
  economy:
    'The server may wait up to 30 minutes to publish its HTLC, and charges less.',
  fast: 'The server publishes its HTLC right away, and may charge more.',
};

const SelectionHint = ({
  count,
  spendable,
  maxSwap,
}: {
  count: number;
  spendable?: number;
  maxSwap: number;
}) => {
  if (!count) return <>None selected, so loopd picks the channels.</>;

  const maxAmount = Math.min(getMaxAmount(spendable || 0), maxSwap);

  // Say it in words when no amount fits.
  if (!maxAmount) {
    return (
      <>{count} selected. They have nothing to send after their reserves.</>
    );
  }

  return (
    <>
      {count} selected. After their reserves and the routing fee limit, the
      amount can be up to about <Sats amount={maxAmount} />.
    </>
  );
};

const useLoopChannels = () => {
  const { data } = useGetChannelBalancesQuery({
    onError: error => toast.error(getErrorContent(error)),
  });

  // Taproot Asset channels move assets, not sats, so a Loop Out cannot use them.
  return useMemo(
    () =>
      (data?.getChannels || [])
        .filter(channel => !channel.asset)
        .sort((a, b) => b.local_balance - a.local_balance),
    [data]
  );
};

export const LoopOutForm = ({ terms }: { terms: LoopOutTermsLimits }) => {
  const [amountText, setAmountText] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const [destination, setDestination] = useState<Destination>('wallet');
  const [address, setAddress] = useState('');
  const [speed, setSpeed] = useState<Speed>('economy');
  const [label, setLabel] = useState('');
  const [quote, setQuote] = useState<{
    key: string;
    value: LoopOutQuoteType;
  }>();
  const [plan, setPlan] = useState<LoopOutPlan | null>(null);

  const channels = useLoopChannels();
  const [fetchQuote, { loading: quoting }] = useGetLoopOutQuoteLazyQuery({
    fetchPolicy: 'network-only',
    onError: error => toast.error(getErrorContent(error)),
  });

  const chosen = channels.filter(channel => selected.includes(channel.id));
  const spendable = chosen.length
    ? chosen.reduce((sum, channel) => sum + getSpendable(channel), 0)
    : undefined;
  const amount = Number(amountText);
  const amountError = amountText ? getAmountError(amount, terms) : undefined;
  const balanceWarning =
    amountText && !amountError
      ? getBalanceWarning(amount, spendable)
      : undefined;
  const sendTo = destination === 'address' ? address.trim() : '';
  const fast = speed === 'fast';

  // A quote only counts for the inputs it was made for.
  const inputs = JSON.stringify([
    amountText,
    selected,
    destination,
    sendTo,
    speed,
    label,
  ]);
  const activeQuote = quote?.key === inputs ? quote.value : undefined;
  const canQuote =
    !!amountText && !amountError && (destination === 'wallet' || !!sendTo);

  const getQuote = async () => {
    const { data } = await fetchQuote({ variables: { amount, fast } });
    if (data?.getLoopOutQuote) {
      setQuote({ key: inputs, value: data.getLoopOutQuote });
    }
  };

  const reset = () => {
    setAmountText('');
    setSelected([]);
    setDestination('wallet');
    setAddress('');
    setSpeed('economy');
    setLabel('');
    setQuote(undefined);
    setPlan(null);
  };

  return (
    <div className="space-y-5">
      <Field label="Amount" htmlFor="loop-out-amount">
        <Input
          id="loop-out-amount"
          type="number"
          inputMode="numeric"
          min={terms.min_swap_amount}
          max={terms.max_swap_amount}
          placeholder="Sats"
          value={amountText}
          aria-invalid={!!amountError}
          aria-describedby="loop-out-amount-hint"
          onChange={event => setAmountText(event.target.value)}
        />
        <Hint
          id="loop-out-amount-hint"
          tone={amountError ? 'error' : balanceWarning ? 'warning' : 'muted'}
        >
          {amountError || balanceWarning || (
            <>
              Between <Sats amount={terms.min_swap_amount} /> and{' '}
              <Sats amount={terms.max_swap_amount} />.
            </>
          )}
        </Hint>
      </Field>

      <Field
        label="Channels"
        aside={
          selected.length > 0 && (
            <Button variant="ghost" size="sm" onClick={() => setSelected([])}>
              Clear
            </Button>
          )
        }
      >
        <Hint>
          <SelectionHint
            count={chosen.length}
            spendable={spendable}
            maxSwap={terms.max_swap_amount}
          />
        </Hint>
        <LoopOutChannels
          channels={channels}
          selected={selected}
          onChange={setSelected}
        />
      </Field>

      <Field
        label="Destination"
        htmlFor="loop-out-address"
        aside={
          <Choice
            value={destination}
            options={DESTINATIONS}
            onChange={setDestination}
          />
        }
      >
        {destination === 'address' ? (
          <Input
            id="loop-out-address"
            placeholder="Bitcoin address"
            value={address}
            spellCheck={false}
            onChange={event => setAddress(event.target.value)}
          />
        ) : (
          <Hint>loopd sweeps the funds to a new address in this node.</Hint>
        )}
      </Field>

      <Field
        label="Speed"
        aside={<Choice value={speed} options={SPEEDS} onChange={setSpeed} />}
      >
        <Hint>{SPEED_HINTS[speed]}</Hint>
      </Field>

      <Field label="Label (optional)" htmlFor="loop-out-label">
        <Input
          id="loop-out-label"
          maxLength={500}
          value={label}
          onChange={event => setLabel(event.target.value)}
        />
      </Field>

      {activeQuote ? (
        <div className="space-y-4">
          <LoopOutQuote quote={activeQuote} />
          <Button
            className="w-full"
            onClick={() =>
              setPlan({
                quote: activeQuote,
                channels: chosen,
                address: sendTo,
                fast,
                label: label.trim(),
                balanceWarning,
              })
            }
          >
            Start Loop Out
            <ChevronRight size={16} />
          </Button>
        </div>
      ) : (
        <Button
          className="w-full"
          disabled={!canQuote || quoting}
          onClick={getQuote}
        >
          {quoting ? (
            <Loader2 className="animate-spin" size={16} />
          ) : (
            <>
              <Zap size={14} />
              Get quote
            </>
          )}
        </Button>
      )}

      <LoopOutConfirm
        plan={plan}
        onClose={() => setPlan(null)}
        onStarted={reset}
        onFailed={() => {
          setPlan(null);
          setQuote(undefined);
        }}
      />
    </div>
  );
};
