import * as Types from '../../types';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
const defaultOptions = {} as const;
export type GetLoopInfoQueryVariables = Types.Exact<{ [key: string]: never }>;

export type GetLoopInfoQuery = {
  __typename?: 'Query';
  getLoopInfo?: {
    __typename?: 'LoopInfo';
    version: string;
    network: string;
  } | null;
};

export const GetLoopInfoDocument = gql`
  query GetLoopInfo {
    getLoopInfo {
      version
      network
    }
  }
`;

/**
 * __useGetLoopInfoQuery__
 *
 * To run a query within a React component, call `useGetLoopInfoQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetLoopInfoQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetLoopInfoQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetLoopInfoQuery(
  baseOptions?: Apollo.QueryHookOptions<
    GetLoopInfoQuery,
    GetLoopInfoQueryVariables
  >
) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useQuery<GetLoopInfoQuery, GetLoopInfoQueryVariables>(
    GetLoopInfoDocument,
    options
  );
}
export function useGetLoopInfoLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<
    GetLoopInfoQuery,
    GetLoopInfoQueryVariables
  >
) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useLazyQuery<GetLoopInfoQuery, GetLoopInfoQueryVariables>(
    GetLoopInfoDocument,
    options
  );
}
// @ts-ignore
export function useGetLoopInfoSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<
    GetLoopInfoQuery,
    GetLoopInfoQueryVariables
  >
): Apollo.UseSuspenseQueryResult<GetLoopInfoQuery, GetLoopInfoQueryVariables>;
export function useGetLoopInfoSuspenseQuery(
  baseOptions?:
    | Apollo.SkipToken
    | Apollo.SuspenseQueryHookOptions<
        GetLoopInfoQuery,
        GetLoopInfoQueryVariables
      >
): Apollo.UseSuspenseQueryResult<
  GetLoopInfoQuery | undefined,
  GetLoopInfoQueryVariables
>;
export function useGetLoopInfoSuspenseQuery(
  baseOptions?:
    | Apollo.SkipToken
    | Apollo.SuspenseQueryHookOptions<
        GetLoopInfoQuery,
        GetLoopInfoQueryVariables
      >
) {
  const options =
    baseOptions === Apollo.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return Apollo.useSuspenseQuery<GetLoopInfoQuery, GetLoopInfoQueryVariables>(
    GetLoopInfoDocument,
    options
  );
}
export type GetLoopInfoQueryHookResult = ReturnType<typeof useGetLoopInfoQuery>;
export type GetLoopInfoLazyQueryHookResult = ReturnType<
  typeof useGetLoopInfoLazyQuery
>;
export type GetLoopInfoSuspenseQueryHookResult = ReturnType<
  typeof useGetLoopInfoSuspenseQuery
>;
export type GetLoopInfoQueryResult = Apollo.QueryResult<
  GetLoopInfoQuery,
  GetLoopInfoQueryVariables
>;
