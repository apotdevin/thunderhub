import { Field, InputType, Int, ObjectType } from '@nestjs/graphql';

// loopd's REST gateway marshals proto field names and sends 64-bit integers as
// strings, so the raw responses below keep them as strings.

export type LoopdError = { code?: number; message?: string };

export type LoopdInfo = { version: string; network: string };

export type LoopdOutTerms = {
  min_swap_amount: string;
  max_swap_amount: string;
};

export type LoopdOutQuote = {
  swap_fee_sat: string;
  prepay_amt_sat: string;
  htlc_sweep_fee_sat: string;
  conf_target: number;
};

export type LoopdOutRequest = {
  amt: string;
  dest: string;
  is_external_addr: boolean;
  max_swap_routing_fee: string;
  max_prepay_routing_fee: string;
  max_swap_fee: string;
  max_prepay_amt: string;
  max_miner_fee: string;
  outgoing_chan_set: string[];
  sweep_conf_target: number;
  htlc_confirmations: number;
  swap_publication_deadline: string;
  label: string;
  initiator: string;
};

export type LoopdSwapResponse = {
  id?: string;
  id_bytes?: string;
  htlc_address?: string;
  htlc_address_p2wsh?: string;
  htlc_address_p2tr?: string;
  server_message?: string;
};

export type LoopdSwapStatus = {
  amt: string;
  id?: string;
  id_bytes?: string;
  type: string;
  state: string;
  failure_reason: string;
  initiation_time: string;
  last_update_time: string;
  htlc_address?: string;
  htlc_address_p2wsh?: string;
  htlc_address_p2tr?: string;
  cost_server: string;
  cost_onchain: string;
  cost_offchain: string;
  outgoing_chan_set?: string[];
  label?: string;
};

export type LoopdListSwaps = { swaps?: LoopdSwapStatus[] };

export type LoopOutLimits = {
  max_swap_routing_fee: number;
  max_prepay_routing_fee: number;
  max_miner_fee: number;
  max_swap_fee: number;
  max_prepay_amt: number;
};

@ObjectType()
export class LoopInfo {
  @Field()
  version: string;
  @Field()
  network: string;
}

@ObjectType()
export class LoopOutTerms {
  @Field()
  min_swap_amount: number;
  @Field()
  max_swap_amount: number;
}

@ObjectType()
export class LoopOutQuote {
  @Field()
  amount: number;
  @Field()
  swap_fee_sat: number;
  @Field()
  prepay_amt_sat: number;
  @Field()
  htlc_sweep_fee_sat: number;
  @Field(() => Int)
  conf_target: number;
  @Field()
  max_swap_routing_fee: number;
  @Field()
  max_prepay_routing_fee: number;
  @Field()
  max_miner_fee: number;
  @Field()
  max_swap_fee: number;
  @Field()
  max_prepay_amt: number;
  @Field()
  swap_publication_deadline: number;
}

@InputType()
export class CreateLoopOutInput {
  @Field()
  amount: number;
  @Field(() => [String], { nullable: true })
  channels?: string[];
  @Field({ nullable: true })
  address?: string;
  @Field(() => Int, { nullable: true })
  conf_target?: number;
  @Field({ nullable: true })
  label?: string;
  @Field()
  max_swap_routing_fee: number;
  @Field()
  max_prepay_routing_fee: number;
  @Field()
  max_miner_fee: number;
  @Field()
  max_swap_fee: number;
  @Field()
  max_prepay_amt: number;
  @Field()
  swap_publication_deadline: number;
}

@ObjectType()
export class CreateLoopOut {
  @Field()
  id: string;
  @Field()
  htlc_address: string;
  @Field({ nullable: true })
  server_message?: string;
}

@ObjectType()
export class LoopSwap {
  @Field()
  id: string;
  @Field()
  state: string;
  @Field({ nullable: true })
  failure_reason?: string;
  @Field()
  amt: number;
  @Field()
  initiation_time: string;
  @Field()
  last_update_time: string;
  @Field()
  htlc_address: string;
  @Field()
  cost_server: number;
  @Field()
  cost_onchain: number;
  @Field()
  cost_offchain: number;
  @Field(() => [String])
  outgoing_chan_set: string[];
  @Field({ nullable: true })
  label?: string;
}
