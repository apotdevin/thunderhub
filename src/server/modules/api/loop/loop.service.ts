import { Injectable } from '@nestjs/common';
import { IncomingMessage } from 'http';
import { request } from 'https';
import { AccountsService } from '../../accounts/accounts.service';
import { LoopConnection } from '../../files/files.types';
import {
  LoopdError,
  LoopdInfo,
  LoopdListSwaps,
  LoopdOutQuote,
  LoopdOutRequest,
  LoopdOutTerms,
  LoopdSwapResponse,
} from './loop.types';

const LOOP_REQUEST_TIMEOUT_MS = 30_000;

type HttpMethod = 'GET' | 'POST';

export class LoopError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'LoopError';
  }
}

const parseJson = (text: string): unknown => {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
};

export const parseLoopResponse = <T>(
  status: number | undefined,
  text: string
): T => {
  const json = parseJson(text);

  if (status && status >= 200 && status < 300) {
    if (!json || typeof json !== 'object') {
      throw new LoopError('loopd returned an invalid response');
    }
    return json as T;
  }

  const message = (json as LoopdError | undefined)?.message;
  throw new LoopError(message || `loopd returned HTTP ${status}`);
};

const readResponse = <T>(res: IncomingMessage): Promise<T> =>
  new Promise<T>((resolve, reject) => {
    const chunks: Buffer[] = [];
    res.on('data', (chunk: Buffer) => chunks.push(chunk));
    res.on('error', reject);
    res.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(parseLoopResponse<T>(res.statusCode, text));
      } catch (error) {
        reject(error);
      }
    });
  });

/**
 * Calls loopd's REST API. loopd runs next to lnd, so this goes straight to it
 * instead of through the Tor proxy, and trusts only loopd's own certificate.
 */
export const loopRequest = <T>(
  { socket, macaroon, cert }: LoopConnection,
  method: HttpMethod,
  path: string,
  body?: object
): Promise<T> =>
  new Promise<T>((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : undefined;
    const fail = (error: Error) =>
      reject(
        error instanceof LoopError
          ? error
          : new LoopError(
              `Unable to reach loopd at ${socket}: ${error.message}`
            )
      );

    const headers = {
      'Grpc-Metadata-macaroon': macaroon,
      ...(payload && {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload),
      }),
    };

    const req = request(
      `https://${socket}${path}`,
      { method, ca: cert, timeout: LOOP_REQUEST_TIMEOUT_MS, headers },
      res => readResponse<T>(res).then(resolve, fail)
    );

    req.on('timeout', () =>
      req.destroy(
        new LoopError(
          `loopd did not answer within ${LOOP_REQUEST_TIMEOUT_MS / 1000} seconds`
        )
      )
    );
    req.on('error', fail);
    req.end(payload);
  });

@Injectable()
export class LoopService {
  constructor(private accountsService: AccountsService) {}

  getConnection(id: string): LoopConnection | undefined {
    return this.accountsService.getAccount(id)?.loop;
  }

  getInfo(id: string) {
    return this.call<LoopdInfo>(id, 'GET', '/v1/loop/info');
  }

  getOutTerms(id: string) {
    return this.call<LoopdOutTerms>(id, 'GET', '/v1/loop/out/terms');
  }

  getOutQuote(
    id: string,
    amount: number,
    deadline: number,
    confTarget?: number
  ) {
    const query = new URLSearchParams({
      swap_publication_deadline: String(deadline),
      ...(confTarget && { conf_target: String(confTarget) }),
    });

    return this.call<LoopdOutQuote>(
      id,
      'GET',
      `/v1/loop/out/quote/${amount}?${query}`
    );
  }

  loopOut(id: string, body: LoopdOutRequest) {
    return this.call<LoopdSwapResponse>(id, 'POST', '/v1/loop/out', body);
  }

  listOutSwaps(id: string) {
    return this.call<LoopdListSwaps>(
      id,
      'GET',
      '/v1/loop/swaps?list_swap_filter.swap_type=LOOP_OUT'
    );
  }

  private async call<T>(
    id: string,
    method: HttpMethod,
    path: string,
    body?: object
  ): Promise<T> {
    const connection = this.getConnection(id);

    if (!connection) {
      throw new LoopError('Loop is not configured for this account');
    }

    return loopRequest<T>(connection, method, path, body);
  }
}
