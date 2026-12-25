import * as Types from '../../types';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
const defaultOptions = {} as const;
export type GetLoopSwapsQueryVariables = Types.Exact<{ [key: string]: never }>;

export type GetLoopSwapsQuery = {
  __typename?: 'Query';
  getLoopSwaps: Array<{
    __typename?: 'LoopSwap';
    id: string;
    state: string;
    failure_reason?: string | null;
    amt: number;
    initiation_time: string;
    last_update_time: string;
    htlc_address: string;
    cost_server: number;
    cost_onchain: number;
    cost_offchain: number;
    outgoing_chan_set: Array<string>;
    label?: string | null;
  }>;
};

export const GetLoopSwapsDocument = gql`
  query GetLoopSwaps {
    getLoopSwaps {
      id
      state
      failure_reason
      amt
      initiation_time
      last_update_time
      htlc_address
      cost_server
      cost_onchain
      cost_offchain
      outgoing_chan_set
      label
    }
  }
`;

/**
 * __useGetLoopSwapsQuery__
 *
 * To run a query within a React component, call `useGetLoopSwapsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetLoopSwapsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetLoopSwapsQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetLoopSwapsQuery(
  baseOptions?: Apollo.QueryHookOptions<
    GetLoopSwapsQuery,
    GetLoopSwapsQueryVariables
  >
) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useQuery<GetLoopSwapsQuery, GetLoopSwapsQueryVariables>(
    GetLoopSwapsDocument,
    options
  );
}
export function useGetLoopSwapsLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<
    GetLoopSwapsQuery,
    GetLoopSwapsQueryVariables
  >
) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useLazyQuery<GetLoopSwapsQuery, GetLoopSwapsQueryVariables>(
    GetLoopSwapsDocument,
    options
  );
}
// @ts-ignore
export function useGetLoopSwapsSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<
    GetLoopSwapsQuery,
    GetLoopSwapsQueryVariables
  >
): Apollo.UseSuspenseQueryResult<GetLoopSwapsQuery, GetLoopSwapsQueryVariables>;
export function useGetLoopSwapsSuspenseQuery(
  baseOptions?:
    | Apollo.SkipToken
    | Apollo.SuspenseQueryHookOptions<
        GetLoopSwapsQuery,
        GetLoopSwapsQueryVariables
      >
): Apollo.UseSuspenseQueryResult<
  GetLoopSwapsQuery | undefined,
  GetLoopSwapsQueryVariables
>;
export function useGetLoopSwapsSuspenseQuery(
  baseOptions?:
    | Apollo.SkipToken
    | Apollo.SuspenseQueryHookOptions<
        GetLoopSwapsQuery,
        GetLoopSwapsQueryVariables
      >
) {
  const options =
    baseOptions === Apollo.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return Apollo.useSuspenseQuery<GetLoopSwapsQuery, GetLoopSwapsQueryVariables>(
    GetLoopSwapsDocument,
    options
  );
}
export type GetLoopSwapsQueryHookResult = ReturnType<
  typeof useGetLoopSwapsQuery
>;
export type GetLoopSwapsLazyQueryHookResult = ReturnType<
  typeof useGetLoopSwapsLazyQuery
>;
export type GetLoopSwapsSuspenseQueryHookResult = ReturnType<
  typeof useGetLoopSwapsSuspenseQuery
>;
export type GetLoopSwapsQueryResult = Apollo.QueryResult<
  GetLoopSwapsQuery,
  GetLoopSwapsQueryVariables
>;
