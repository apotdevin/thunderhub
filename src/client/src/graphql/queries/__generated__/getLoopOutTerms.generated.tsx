import * as Types from '../../types';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
const defaultOptions = {} as const;
export type GetLoopOutTermsQueryVariables = Types.Exact<{
  [key: string]: never;
}>;

export type GetLoopOutTermsQuery = {
  __typename?: 'Query';
  getLoopOutTerms: {
    __typename?: 'LoopOutTerms';
    min_swap_amount: number;
    max_swap_amount: number;
  };
};

export const GetLoopOutTermsDocument = gql`
  query GetLoopOutTerms {
    getLoopOutTerms {
      min_swap_amount
      max_swap_amount
    }
  }
`;

/**
 * __useGetLoopOutTermsQuery__
 *
 * To run a query within a React component, call `useGetLoopOutTermsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetLoopOutTermsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetLoopOutTermsQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetLoopOutTermsQuery(
  baseOptions?: Apollo.QueryHookOptions<
    GetLoopOutTermsQuery,
    GetLoopOutTermsQueryVariables
  >
) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useQuery<GetLoopOutTermsQuery, GetLoopOutTermsQueryVariables>(
    GetLoopOutTermsDocument,
    options
  );
}
export function useGetLoopOutTermsLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<
    GetLoopOutTermsQuery,
    GetLoopOutTermsQueryVariables
  >
) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useLazyQuery<
    GetLoopOutTermsQuery,
    GetLoopOutTermsQueryVariables
  >(GetLoopOutTermsDocument, options);
}
// @ts-ignore
export function useGetLoopOutTermsSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<
    GetLoopOutTermsQuery,
    GetLoopOutTermsQueryVariables
  >
): Apollo.UseSuspenseQueryResult<
  GetLoopOutTermsQuery,
  GetLoopOutTermsQueryVariables
>;
export function useGetLoopOutTermsSuspenseQuery(
  baseOptions?:
    | Apollo.SkipToken
    | Apollo.SuspenseQueryHookOptions<
        GetLoopOutTermsQuery,
        GetLoopOutTermsQueryVariables
      >
): Apollo.UseSuspenseQueryResult<
  GetLoopOutTermsQuery | undefined,
  GetLoopOutTermsQueryVariables
>;
export function useGetLoopOutTermsSuspenseQuery(
  baseOptions?:
    | Apollo.SkipToken
    | Apollo.SuspenseQueryHookOptions<
        GetLoopOutTermsQuery,
        GetLoopOutTermsQueryVariables
      >
) {
  const options =
    baseOptions === Apollo.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return Apollo.useSuspenseQuery<
    GetLoopOutTermsQuery,
    GetLoopOutTermsQueryVariables
  >(GetLoopOutTermsDocument, options);
}
export type GetLoopOutTermsQueryHookResult = ReturnType<
  typeof useGetLoopOutTermsQuery
>;
export type GetLoopOutTermsLazyQueryHookResult = ReturnType<
  typeof useGetLoopOutTermsLazyQuery
>;
export type GetLoopOutTermsSuspenseQueryHookResult = ReturnType<
  typeof useGetLoopOutTermsSuspenseQuery
>;
export type GetLoopOutTermsQueryResult = Apollo.QueryResult<
  GetLoopOutTermsQuery,
  GetLoopOutTermsQueryVariables
>;
