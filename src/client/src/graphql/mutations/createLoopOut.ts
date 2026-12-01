import { gql } from '@apollo/client';

export const CREATE_LOOP_OUT = gql`
  mutation CreateLoopOut($input: CreateLoopOutInput!) {
    createLoopOut(input: $input) {
      id
      htlc_address
      server_message
    }
  }
`;
