import { describe, it, expect } from 'vitest';
import { createCurrencyFormatter } from '../src/createCurrencyFormatter.js';

describe('4.25: createCurrencyFormatter', () => {
  it('test 1', () => {
    const fn = createCurrencyFormatter;
    const res = createCurrencyFormatter(1500000, 'UAH');
    expect(res).toEqual("1 500 000 ₴");
  });
  it('test 2', () => {
    const fn = createCurrencyFormatter;
    const res = createCurrencyFormatter(2500, 'USD');
    expect(res).toEqual("$2 500");
  });
});
