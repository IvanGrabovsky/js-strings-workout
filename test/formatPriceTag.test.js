import { describe, it, expect } from 'vitest';
import { formatPriceTag } from '../src/formatPriceTag.js';

describe('2.4: formatPriceTag', () => {
  it('test 1', () => {
    const fn = formatPriceTag;
    const res = formatPriceTag('Кава', 45.5, 2, 'грн');
    expect(res).toEqual("Кава x2 = 91.00 грн");
  });
  it('test 2', () => {
    const fn = formatPriceTag;
    const res = formatPriceTag('Круасан', 30.0, 3, '₴');
    expect(res).toEqual("Круасан x3 = 90.00 ₴");
  });
});
