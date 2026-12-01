import { gql } from '@apollo/client';

export const GET_LOOP_SWAPS = gql`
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
