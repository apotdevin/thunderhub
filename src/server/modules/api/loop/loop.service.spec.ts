import { EventEmitter } from 'events';
import { request } from 'https';

jest.mock('https', () => ({ request: jest.fn() }));
jest.mock('../../accounts/accounts.service', () => ({
  AccountsService: jest.fn(),
}));

import { LoopError, LoopService } from './loop.service';

const loop = {
  socket: '127.0.0.1:8081',
  macaroon: '0201036c6f6f70',
  cert: '-----BEGIN CERTIFICATE-----\nloopd\n-----END CERTIFICATE-----\n',
};

type FakeRequest = EventEmitter & {
  end: jest.Mock;
  destroy: jest.Mock;
};

const mockRequest = request as unknown as jest.Mock;

const fakeRequest = (): FakeRequest => {
  const req = new EventEmitter() as FakeRequest;
  req.end = jest.fn();
  req.destroy = jest.fn((error: Error) => req.emit('error', error));
  return req;
};

/** Makes the next https.request answer with the given status and body. */
const respondWith = (statusCode: number, body: string) =>
  mockRequest.mockImplementationOnce((_url, _options, callback) => {
    const req = fakeRequest();
    req.end.mockImplementation(() => {
      const res = Object.assign(new EventEmitter(), { statusCode });
      callback(res);
      res.emit('data', Buffer.from(body));
      res.emit('end');
    });
    return req;
  });

/** Makes the next https.request fail, or time out, before any answer. */
const failWith = (event: 'error' | 'timeout', error?: Error) =>
  mockRequest.mockImplementationOnce(() => {
    const req = fakeRequest();
    req.end.mockImplementation(() => req.emit(event, error));
    return req;
  });

describe('LoopService', () => {
  const accounts = { getAccount: jest.fn() };
  const service = new LoopService(accounts as never);

  beforeEach(() => {
    jest.clearAllMocks();
    accounts.getAccount.mockReturnValue({ loop });
  });

  it('sends the macaroon over TLS pinned to the loopd certificate', async () => {
    respondWith(200, '{"version":"0.36.0","network":"mainnet"}');

    await expect(service.getInfo('account')).resolves.toEqual({
      version: '0.36.0',
      network: 'mainnet',
    });

    const [url, options] = mockRequest.mock.calls[0];
    expect(url).toBe('https://127.0.0.1:8081/v1/loop/info');
    expect(options).toEqual({
      method: 'GET',
      ca: loop.cert,
      timeout: 30_000,
      headers: { 'Grpc-Metadata-macaroon': loop.macaroon },
    });
    expect(options).not.toHaveProperty('rejectUnauthorized');
    expect(options).not.toHaveProperty('agent');
  });

  it('builds the quote path and query', async () => {
    respondWith(200, '{}');

    await service.getOutQuote('account', 250_000, 1_700_001_800, 9);

    expect(mockRequest.mock.calls[0][0]).toBe(
      'https://127.0.0.1:8081/v1/loop/out/quote/250000' +
        '?swap_publication_deadline=1700001800&conf_target=9'
    );
  });

  it('leaves the confirmation target to loopd when none is given', async () => {
    respondWith(200, '{}');

    await service.getOutQuote('account', 250_000, 1_700_000_000);

    expect(mockRequest.mock.calls[0][0]).toBe(
      'https://127.0.0.1:8081/v1/loop/out/quote/250000' +
        '?swap_publication_deadline=1700000000'
    );
  });

  it('lists only Loop Out swaps', async () => {
    respondWith(200, '{"swaps":[]}');

    await service.listOutSwaps('account');

    expect(mockRequest.mock.calls[0][0]).toBe(
      'https://127.0.0.1:8081/v1/loop/swaps?list_swap_filter.swap_type=LOOP_OUT'
    );
  });

  it('posts the Loop Out request as JSON', async () => {
    respondWith(200, '{"id_bytes":"q80="}');
    const body = { amt: '250000', initiator: 'thunderhub' } as never;

    await service.loopOut('account', body);

    const [url, options] = mockRequest.mock.calls[0];
    const req = mockRequest.mock.results[0].value as FakeRequest;
    const payload = JSON.stringify(body);
    expect(url).toBe('https://127.0.0.1:8081/v1/loop/out');
    expect(options.method).toBe('POST');
    expect(options.headers).toEqual({
      'Grpc-Metadata-macaroon': loop.macaroon,
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(payload),
    });
    expect(req.end).toHaveBeenCalledWith(payload);
  });

  it('turns a loopd error body into a LoopError', async () => {
    respondWith(500, '{"code":2,"message":"swap amount too low","details":[]}');

    const error = await service.getOutTerms('account').catch(e => e);

    expect(error).toBeInstanceOf(LoopError);
    expect(error.message).toBe('swap amount too low');
  });

  it.each([
    [503, 14, 'connection error'],
    [504, 4, 'context deadline exceeded'],
  ])('passes on the message of an HTTP %i', async (status, code, message) => {
    respondWith(status, JSON.stringify({ code, message, details: [] }));

    const error = await service.loopOut('account', {} as never).catch(e => e);

    expect(error).toBeInstanceOf(LoopError);
    expect(error.message).toBe(message);
  });

  it('reports the HTTP status when the error body is not JSON', async () => {
    respondWith(502, 'Bad Gateway');

    const error = await service.getOutTerms('account').catch(e => e);

    expect(error.message).toBe('loopd returned HTTP 502');
  });

  it('rejects a successful answer that is not JSON', async () => {
    respondWith(200, 'not json');

    const error = await service.getOutTerms('account').catch(e => e);

    expect(error.message).toBe('loopd returned an invalid response');
  });

  it('reports connection errors', async () => {
    failWith('error', new Error('connect ECONNREFUSED 127.0.0.1:8081'));

    const error = await service.getInfo('account').catch(e => e);

    expect(error).toBeInstanceOf(LoopError);
    expect(error.message).toBe(
      'Unable to reach loopd at 127.0.0.1:8081: connect ECONNREFUSED 127.0.0.1:8081'
    );
  });

  it('gives up after the timeout', async () => {
    failWith('timeout');

    const error = await service.getInfo('account').catch(e => e);

    expect(error.message).toBe('loopd did not answer within 30 seconds');
  });

  it('does not call loopd for an account without Loop', async () => {
    accounts.getAccount.mockReturnValue({});

    const error = await service.getInfo('account').catch(e => e);

    expect(error.message).toBe('Loop is not configured for this account');
    expect(mockRequest).not.toHaveBeenCalled();
  });
});
