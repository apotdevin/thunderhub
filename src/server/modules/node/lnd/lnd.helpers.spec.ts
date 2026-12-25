import { normalizePaymentRequest } from './lnd.helpers';

// BOLT 11 specification example
const request =
  'lnbc1pvjluezpp5qqqsyqcyq5rqwzqfqqqsyqcyq5rqwzqfqqqsyqcyq5rqwzqfqypqdpl2pkx2ctnv5sxxmmwwd5kgetjypeh2ursdae8g6twvus8g6rfwvs8qun0dfjkxaq8rkx3yf5tcsyz3d73gafnh3cax9rn449d9p5uxz9ezhhypd0elx87sjle52x86fux2ypatgddc6k63n7erqz25le42c4u4ecky03ylcqca784w';

describe('normalizePaymentRequest', () => {
  it('returns a valid request unchanged', () => {
    expect(normalizePaymentRequest(request)).toBe(request);
  });

  it('strips the lightning: prefix and surrounding whitespace', () => {
    expect(normalizePaymentRequest(` lightning:${request}\n`)).toBe(request);
    expect(normalizePaymentRequest(`LIGHTNING:${request}`)).toBe(request);
  });

  it('rejects anything that is not a BOLT 11 payment request', () => {
    expect(() =>
      normalizePaymentRequest('lightning:LNURL1DP68GURN8GHJ7')
    ).toThrow('Invalid payment request');
    expect(() => normalizePaymentRequest('not an invoice')).toThrow(
      'Invalid payment request'
    );
  });
});
