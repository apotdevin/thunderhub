import * as Types from '../../types';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
const defaultOptions = {} as const;
export type CreateLoopOutMutationVariables = Types.Exact<{
  input: Types.CreateLoopOutInput;
}>;

export type CreateLoopOutMutation = {
  __typename?: 'Mutation';
  createLoopOut: {
    __typename?: 'CreateLoopOut';
    id: string;
    htlc_address: string;
    server_message?: string | null;
  };
};

export const CreateLoopOutDocument = gql`
  mutation CreateLoopOut($input: CreateLoopOutInput!) {
    createLoopOut(input: $input) {
      id
      htlc_address
      server_message
    }
  }
`;
export type CreateLoopOutMutationFn = Apollo.MutationFunction<
  CreateLoopOutMutation,
  CreateLoopOutMutationVariables
>;

/**
 * __useCreateLoopOutMutation__
 *
 * To run a mutation, you first call `useCreateLoopOutMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateLoopOutMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createLoopOutMutation, { data, loading, error }] = useCreateLoopOutMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateLoopOutMutation(
  baseOptions?: Apollo.MutationHookOptions<
    CreateLoopOutMutation,
    CreateLoopOutMutationVariables
  >
) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useMutation<
    CreateLoopOutMutation,
    CreateLoopOutMutationVariables
  >(CreateLoopOutDocument, options);
}
export type CreateLoopOutMutationHookResult = ReturnType<
  typeof useCreateLoopOutMutation
>;
export type CreateLoopOutMutationResult =
  Apollo.MutationResult<CreateLoopOutMutation>;
export type CreateLoopOutMutationOptions = Apollo.BaseMutationOptions<
  CreateLoopOutMutation,
  CreateLoopOutMutationVariables
>;
