import { describe, it, expect } from 'vitest';
import { formatOrderNumber } from '../src/formatOrderNumber.js';

describe('2.17: formatOrderNumber', () => {
  it('test 1', () => {
    const fn = formatOrderNumber;
    const res = formatOrderNumber(42);
    expect(res).toEqual("#ORD-000042");
  });
  it('test 2', () => {
    const fn = formatOrderNumber;
    const res = formatOrderNumber(7, 4, 'INV-');
    expect(res).toEqual("INV-0007");
  });
  it('test 3', () => {
    const fn = formatOrderNumber;
    const res = formatOrderNumber(123456, 6);
    expect(res).toEqual("#ORD-123456");
  });
});
