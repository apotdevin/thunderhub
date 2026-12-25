import * as Types from '../../types';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
const defaultOptions = {} as const;
export type GetChannelBalancesQueryVariables = Types.Exact<{
  [key: string]: never;
}>;

export type GetChannelBalancesQuery = {
  __typename?: 'Query';
  getChannels: Array<{
    __typename?: 'Channel';
    id: string;
    local_balance: number;
    local_reserve: number;
    partner_public_key: string;
    partner_node_info: {
      __typename?: 'Node';
      node?: { __typename?: 'NodeType'; alias: string } | null;
    };
    asset?: { __typename?: 'ChannelAsset'; asset_id: string } | null;
  }>;
};

export const GetChannelBalancesDocument = gql`
  query GetChannelBalances {
    getChannels(active: true) {
      id
      local_balance
      local_reserve
      partner_public_key
      partner_node_info {
        node {
          alias
        }
      }
      asset {
        asset_id
      }
    }
  }
`;

/**
 * __useGetChannelBalancesQuery__
 *
 * To run a query within a React component, call `useGetChannelBalancesQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetChannelBalancesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetChannelBalancesQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetChannelBalancesQuery(
  baseOptions?: Apollo.QueryHookOptions<
    GetChannelBalancesQuery,
    GetChannelBalancesQueryVariables
  >
) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useQuery<
    GetChannelBalancesQuery,
    GetChannelBalancesQueryVariables
  >(GetChannelBalancesDocument, options);
}
export function useGetChannelBalancesLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<
    GetChannelBalancesQuery,
    GetChannelBalancesQueryVariables
  >
) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useLazyQuery<
    GetChannelBalancesQuery,
    GetChannelBalancesQueryVariables
  >(GetChannelBalancesDocument, options);
}
// @ts-ignore
export function useGetChannelBalancesSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<
    GetChannelBalancesQuery,
    GetChannelBalancesQueryVariables
  >
): Apollo.UseSuspenseQueryResult<
  GetChannelBalancesQuery,
  GetChannelBalancesQueryVariables
>;
export function useGetChannelBalancesSuspenseQuery(
  baseOptions?:
    | Apollo.SkipToken
    | Apollo.SuspenseQueryHookOptions<
        GetChannelBalancesQuery,
        GetChannelBalancesQueryVariables
      >
): Apollo.UseSuspenseQueryResult<
  GetChannelBalancesQuery | undefined,
  GetChannelBalancesQueryVariables
>;
export function useGetChannelBalancesSuspenseQuery(
  baseOptions?:
    | Apollo.SkipToken
    | Apollo.SuspenseQueryHookOptions<
        GetChannelBalancesQuery,
        GetChannelBalancesQueryVariables
      >
) {
  const options =
    baseOptions === Apollo.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return Apollo.useSuspenseQuery<
    GetChannelBalancesQuery,
    GetChannelBalancesQueryVariables
  >(GetChannelBalancesDocument, options);
}
export type GetChannelBalancesQueryHookResult = ReturnType<
  typeof useGetChannelBalancesQuery
>;
export type GetChannelBalancesLazyQueryHookResult = ReturnType<
  typeof useGetChannelBalancesLazyQuery
>;
export type GetChannelBalancesSuspenseQueryHookResult = ReturnType<
  typeof useGetChannelBalancesSuspenseQuery
>;
export type GetChannelBalancesQueryResult = Apollo.QueryResult<
  GetChannelBalancesQuery,
  GetChannelBalancesQueryVariables
>;
