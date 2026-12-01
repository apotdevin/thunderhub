import { ReactNode } from 'react';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Price } from '../../components/price/Price';
import { useConfigState } from '../../context/ConfigContext';
import { usePriceState } from '../../context/PriceContext';

export const Field = ({
  label,
  htmlFor,
  aside,
  children,
}: {
  label: string;
  htmlFor?: string;
  aside?: ReactNode;
  children: ReactNode;
}) => (
  <div className="space-y-2">
    <div className="flex items-center justify-between gap-2">
      <label
        htmlFor={htmlFor}
        className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
      >
        {label}
      </label>
      {aside}
    </div>
    {children}
  </div>
);

const HINT_TONES = {
  muted: 'text-muted-foreground',
  warning: 'text-amber-600 dark:text-amber-400',
  error: 'text-destructive',
};

export const Hint = ({
  id,
  tone = 'muted',
  children,
}: {
  id?: string;
  tone?: keyof typeof HINT_TONES;
  children: ReactNode;
}) => (
  <p id={id} className={`text-xs ${HINT_TONES[tone]}`}>
    {children}
  </p>
);

export const Choice = <T extends string>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: Record<T, string>;
  onChange: (value: T) => void;
}) => (
  <ToggleGroup
    type="single"
    variant="outline"
    size="sm"
    value={value}
    onValueChange={next => next && onChange(next as T)}
  >
    {(Object.keys(options) as T[]).map(option => (
      <ToggleGroupItem key={option} value={option}>
        {options[option]}
      </ToggleGroupItem>
    ))}
  </ToggleGroup>
);

/**
 * Exact sats, whatever display currency is chosen: the BTC display rounds to
 * four decimals and would show small fee limits as zero. A fiat value, when
 * prices are known, follows in brackets.
 */
export const Sats = ({
  amount,
  noUnit,
}: {
  amount: number;
  noUnit?: boolean;
}) => {
  const { currency, displayValues } = useConfigState();
  const { prices, dontShow } = usePriceState();

  if (!displayValues) return <>-</>;

  const showFiat =
    currency === 'fiat' && !!prices && !dontShow && !noUnit && amount > 0;

  return (
    <span className="font-mono">
      {amount.toLocaleString('en-US')}
      {!noUnit && <span className="ml-1 text-xs text-gray-500">sats</span>}
      {showFiat && (
        <span className="ml-1 text-muted-foreground">
          (<Price amount={amount} />)
        </span>
      )}
    </span>
  );
};
