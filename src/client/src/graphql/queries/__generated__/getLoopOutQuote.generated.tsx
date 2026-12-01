import * as Types from '../../types';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
const defaultOptions = {} as const;
export type GetLoopOutQuoteQueryVariables = Types.Exact<{
  amount: Types.Scalars['Float']['input'];
  conf_target?: Types.InputMaybe<Types.Scalars['Int']['input']>;
  fast?: Types.InputMaybe<Types.Scalars['Boolean']['input']>;
}>;

export type GetLoopOutQuoteQuery = {
  __typename?: 'Query';
  getLoopOutQuote: {
    __typename?: 'LoopOutQuote';
    amount: number;
    swap_fee_sat: number;
    prepay_amt_sat: number;
    htlc_sweep_fee_sat: number;
    conf_target: number;
    max_swap_routing_fee: number;
    max_prepay_routing_fee: number;
    max_miner_fee: number;
    max_swap_fee: number;
    max_prepay_amt: number;
    swap_publication_deadline: number;
  };
};

export const GetLoopOutQuoteDocument = gql`
  query GetLoopOutQuote($amount: Float!, $conf_target: Int, $fast: Boolean) {
    getLoopOutQuote(amount: $amount, conf_target: $conf_target, fast: $fast) {
      amount
      swap_fee_sat
      prepay_amt_sat
      htlc_sweep_fee_sat
      conf_target
      max_swap_routing_fee
      max_prepay_routing_fee
      max_miner_fee
      max_swap_fee
      max_prepay_amt
      swap_publication_deadline
    }
  }
`;

/**
 * __useGetLoopOutQuoteQuery__
 *
 * To run a query within a React component, call `useGetLoopOutQuoteQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetLoopOutQuoteQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetLoopOutQuoteQuery({
 *   variables: {
 *      amount: // value for 'amount'
 *      conf_target: // value for 'conf_target'
 *      fast: // value for 'fast'
 *   },
 * });
 */
export function useGetLoopOutQuoteQuery(
  baseOptions: Apollo.QueryHookOptions<
    GetLoopOutQuoteQuery,
    GetLoopOutQuoteQueryVariables
  > &
    (
      | { variables: GetLoopOutQuoteQueryVariables; skip?: boolean }
      | { skip: boolean }
    )
) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useQuery<GetLoopOutQuoteQuery, GetLoopOutQuoteQueryVariables>(
    GetLoopOutQuoteDocument,
    options
  );
}
export function useGetLoopOutQuoteLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<
    GetLoopOutQuoteQuery,
    GetLoopOutQuoteQueryVariables
  >
) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useLazyQuery<
    GetLoopOutQuoteQuery,
    GetLoopOutQuoteQueryVariables
  >(GetLoopOutQuoteDocument, options);
}
// @ts-ignore
export function useGetLoopOutQuoteSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<
    GetLoopOutQuoteQuery,
    GetLoopOutQuoteQueryVariables
  >
): Apollo.UseSuspenseQueryResult<
  GetLoopOutQuoteQuery,
  GetLoopOutQuoteQueryVariables
>;
export function useGetLoopOutQuoteSuspenseQuery(
  baseOptions?:
    | Apollo.SkipToken
    | Apollo.SuspenseQueryHookOptions<
        GetLoopOutQuoteQuery,
        GetLoopOutQuoteQueryVariables
      >
): Apollo.UseSuspenseQueryResult<
  GetLoopOutQuoteQuery | undefined,
  GetLoopOutQuoteQueryVariables
>;
export function useGetLoopOutQuoteSuspenseQuery(
  baseOptions?:
    | Apollo.SkipToken
    | Apollo.SuspenseQueryHookOptions<
        GetLoopOutQuoteQuery,
        GetLoopOutQuoteQueryVariables
      >
) {
  const options =
    baseOptions === Apollo.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return Apollo.useSuspenseQuery<
    GetLoopOutQuoteQuery,
    GetLoopOutQuoteQueryVariables
  >(GetLoopOutQuoteDocument, options);
}
export type GetLoopOutQuoteQueryHookResult = ReturnType<
  typeof useGetLoopOutQuoteQuery
>;
export type GetLoopOutQuoteLazyQueryHookResult = ReturnType<
  typeof useGetLoopOutQuoteLazyQuery
>;
export type GetLoopOutQuoteSuspenseQueryHookResult = ReturnType<
  typeof useGetLoopOutQuoteSuspenseQuery
>;
export type GetLoopOutQuoteQueryResult = Apollo.QueryResult<
  GetLoopOutQuoteQuery,
  GetLoopOutQuoteQueryVariables
>;
