import { describe, it, expect } from 'vitest';
import { maskCreditCard } from '../src/maskCreditCard.js';

describe('3.15: maskCreditCard', () => {
  it('test 1', () => {
    const fn = maskCreditCard;
    const res = maskCreditCard('1234-5678-9012-3456');
    expect(res).toEqual("1234-****-****-3456");
  });
  it('test 2', () => {
    const fn = maskCreditCard;
    const res = maskCreditCard('1111222233334444');
    expect(res).toEqual("1111-****-****-4444");
  });
  it('test 3', () => {
    const fn = maskCreditCard;
    const res = maskCreditCard('123');
    expect(res).toEqual("123");
  });
});
