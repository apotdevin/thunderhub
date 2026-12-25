import { gql } from '@apollo/client';

export const GET_LOOP_OUT_QUOTE = gql`
  query GetLoopOutQuote($amount: Float!, $conf_target: Int, $fast: Boolean) {
    getLoopOutQuote(amount: $amount, conf_target: $conf_target, fast: $fast) {
      amount
      swap_fee_sat
      prepay_amt_sat
      htlc_sweep_fee_sat
      conf_target
      max_swap_routing_fee
      max_prepay_routing_fee
      max_miner_fee
      max_swap_fee
      max_prepay_amt
      swap_publication_deadline
    }
  }
`;
