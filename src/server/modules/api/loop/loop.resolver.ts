import { Inject } from '@nestjs/common';
import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { GraphQLError } from 'graphql';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Logger } from 'winston';
import { CurrentUser } from '../../security/security.decorators';
import { UserId } from '../../security/security.types';
import { toWithError } from '../../../utils/async';
import { grpcErrorMessage } from '../../../utils/grpcError';
import { LoopService } from './loop.service';
import {
  checkAmount,
  getHtlcAddress,
  getLoopOutRequest,
  getPublicationDeadline,
  getSwapId,
  mapQuote,
  mapSwap,
  mapTerms,
  nowInSeconds,
} from './loop.helpers';
import {
  CreateLoopOut,
  CreateLoopOutInput,
  LoopInfo,
  LoopOutQuote,
  LoopOutTerms,
  LoopSwap,
} from './loop.types';

// loopd can save a swap and still answer with an error, and a connection can
// drop after loopd acted, so no error from the LoopOut call proves nothing
// started.
const UNKNOWN_OUTCOME_HINT =
  'loopd may still have started the swap, so check the swap list before you try again.';

@Resolver()
export class LoopResolver {
  constructor(
    private loopService: LoopService,
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: Logger
  ) {}

  @Query(() => LoopInfo, { nullable: true })
  async getLoopInfo(@CurrentUser() { id }: UserId): Promise<LoopInfo | null> {
    if (!this.loopService.getConnection(id)) return null;

    const info = await this.run(
      'Unable to connect to loopd',
      this.loopService.getInfo(id)
    );

    return { version: info.version, network: info.network };
  }

  @Query(() => LoopOutTerms)
  async getLoopOutTerms(@CurrentUser() { id }: UserId) {
    return this.getTerms(id);
  }

  @Query(() => LoopOutQuote)
  async getLoopOutQuote(
    @CurrentUser() { id }: UserId,
    @Args('amount') amount: number,
    @Args('conf_target', { type: () => Int, nullable: true })
    conf_target?: number,
    @Args('fast', { nullable: true }) fast?: boolean
  ) {
    this.check(() => checkAmount(amount));

    const deadline = getPublicationDeadline(!!fast, nowInSeconds());
    const quote = await this.run(
      'Unable to get a Loop Out quote',
      this.loopService.getOutQuote(id, amount, deadline, conf_target)
    );

    return this.check(() => mapQuote(amount, quote, deadline));
  }

  @Mutation(() => CreateLoopOut)
  async createLoopOut(
    @CurrentUser() { id }: UserId,
    @Args('input') input: CreateLoopOutInput
  ): Promise<CreateLoopOut> {
    const terms = await this.getTerms(id);
    const request = this.check(() =>
      getLoopOutRequest(input, terms, nowInSeconds())
    );

    this.logger.info('Starting Loop Out', {
      amount: request.amt,
      channels: request.outgoing_chan_set,
      external: request.is_external_addr,
    });

    const [swap, error] = await toWithError(
      this.loopService.loopOut(id, request)
    );

    if (error || !swap) {
      this.logger.error('Loop Out failed', { error: error?.message });
      const message = grpcErrorMessage('Loop Out failed', error);
      throw new GraphQLError(`${message}. ${UNKNOWN_OUTCOME_HINT}`);
    }

    return {
      id: getSwapId(swap),
      htlc_address: getHtlcAddress(swap),
      server_message: swap.server_message || undefined,
    };
  }

  @Query(() => [LoopSwap])
  async getLoopSwaps(@CurrentUser() { id }: UserId) {
    const { swaps } = await this.run(
      'Unable to get the Loop swaps',
      this.loopService.listOutSwaps(id)
    );

    const loopOuts = (swaps || []).filter(swap => swap.type === 'LOOP_OUT');

    return this.check(() =>
      loopOuts
        .map(mapSwap)
        .sort((a, b) => b.initiation_time.localeCompare(a.initiation_time))
    );
  }

  private async getTerms(id: string): Promise<LoopOutTerms> {
    const terms = await this.run(
      'Unable to get the Loop Out terms',
      this.loopService.getOutTerms(id)
    );

    return this.check(() => mapTerms(terms));
  }

  private check<T>(validate: () => T): T {
    try {
      return validate();
    } catch (error: any) {
      throw new GraphQLError(error.message);
    }
  }

  private async run<T>(fallback: string, promise: Promise<T>): Promise<T> {
    const [result, error] = await toWithError(promise);

    if (error) {
      this.logger.error(fallback, { error: error.message });
      throw new GraphQLError(grpcErrorMessage(fallback, error));
    }

    return result;
  }
}
