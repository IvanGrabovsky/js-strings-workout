import { describe, it, expect } from 'vitest';
import { formatCurrencyNumber } from '../src/formatCurrencyNumber.js';

describe('3.32: formatCurrencyNumber', () => {
  it('test 1', () => {
    const fn = formatCurrencyNumber;
    const res = formatCurrencyNumber(1234567.89, '₴');
    expect(res).toEqual("1 234 567.89 ₴");
  });
  it('test 2', () => {
    const fn = formatCurrencyNumber;
    const res = formatCurrencyNumber(500, '$');
    expect(res).toEqual("500.00 $");
  });
  it('test 3', () => {
    const fn = formatCurrencyNumber;
    const res = formatCurrencyNumber(10000000, 'EUR');
    expect(res).toEqual("10 000 000.00 EUR");
  });
});
