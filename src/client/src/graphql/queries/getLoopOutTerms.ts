import { gql } from '@apollo/client';

export const GET_LOOP_OUT_TERMS = gql`
  query GetLoopOutTerms {
    getLoopOutTerms {
      min_swap_amount
      max_swap_amount
    }
  }
`;
