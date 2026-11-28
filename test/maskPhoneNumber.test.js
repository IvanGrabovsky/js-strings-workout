import { describe, it, expect } from 'vitest';
import { maskPhoneNumber } from '../src/maskPhoneNumber.js';

describe('3.17: maskPhoneNumber', () => {
  it('test 1', () => {
    const fn = maskPhoneNumber;
    const res = maskPhoneNumber('+380671234567');
    expect(res).toEqual("+38067***4567");
  });
  it('test 2', () => {
    const fn = maskPhoneNumber;
    const res = maskPhoneNumber('+380509998877');
    expect(res).toEqual("+38050***8877");
  });
});
