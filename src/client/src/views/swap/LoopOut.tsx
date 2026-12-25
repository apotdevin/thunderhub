import { ApolloError } from '@apollo/client';
import toast from 'react-hot-toast';
import { AlertTriangle, Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Sats } from './LoopOutFields';
import { useGetLoopOutTermsQuery } from '../../graphql/queries/__generated__/getLoopOutTerms.generated';
import { getErrorContent } from '../../utils/error';
import { LoopOutForm } from './LoopOutForm';
import { LoopSwaps } from './LoopSwaps';

const Code = ({ children }: { children: string }) => (
  <code className="font-mono">{children}</code>
);

/** Shown with the Boltz notice when the account has no loopd. */
export const LoopOutHint = () => (
  <p className="text-xs text-muted-foreground">
    Loop Out works when this account has loopd configured: set{' '}
    <Code>loopServerUrl</Code>, <Code>loopMacaroonPath</Code> and{' '}
    <Code>loopCertificatePath</Code> in the account config, or{' '}
    <Code>SSO_LOOP_SERVER_URL</Code>, <Code>SSO_LOOP_MACAROON_PATH</Code> and{' '}
    <Code>SSO_LOOP_CERT_PATH</Code> for the SSO account. Loop spends with its
    own loopd macaroon, not the account's lnd macaroon, so configure it only for
    accounts that are allowed to spend.
  </p>
);

export const LoopOutUnavailable = ({ error }: { error: ApolloError }) => (
  <Alert variant="destructive">
    <AlertTriangle />
    <AlertTitle>Loop Out is unavailable</AlertTitle>
    <AlertDescription>
      {getErrorContent(error)}
      <p>Check that loopd is running and reachable from ThunderHub.</p>
    </AlertDescription>
  </Alert>
);

export const LoopOut = ({
  version,
  network,
}: {
  version: string;
  network: string;
}) => {
  const { data, loading } = useGetLoopOutTermsQuery({
    onError: error => toast.error(getErrorContent(error)),
  });

  const terms = data?.getLoopOutTerms;

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">Loop Out</h2>
        <div className="flex flex-wrap items-center gap-2">
          {terms && (
            <>
              <Badge variant="secondary">
                Min <Sats amount={terms.min_swap_amount} />
              </Badge>
              <Badge variant="secondary">
                Max <Sats amount={terms.max_swap_amount} />
              </Badge>
            </>
          )}
          <Badge variant="outline">
            loopd {version} · {network}
          </Badge>
        </div>
      </div>

      <Card>
        <CardContent>
          {loading && (
            <div className="flex justify-center py-8">
              <Loader2
                className="animate-spin text-muted-foreground"
                size={20}
              />
            </div>
          )}
          {!loading && !terms && (
            <p className="py-4 text-center text-xs text-muted-foreground">
              Unable to get the Loop Out terms from loopd.
            </p>
          )}
          {terms && <LoopOutForm terms={terms} />}
        </CardContent>
      </Card>

      <LoopSwaps />
    </>
  );
};
