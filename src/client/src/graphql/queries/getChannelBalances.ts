import { gql } from '@apollo/client';

export const GET_CHANNEL_BALANCES = gql`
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
