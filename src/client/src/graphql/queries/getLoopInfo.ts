import { gql } from '@apollo/client';

export const GET_LOOP_INFO = gql`
  query GetLoopInfo {
    getLoopInfo {
      version
      network
    }
  }
`;
