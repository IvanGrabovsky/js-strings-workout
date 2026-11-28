import { describe, it, expect } from 'vitest';
import { isAsciiOnly } from '../src/isAsciiOnly.js';

describe('1.30: isAsciiOnly', () => {
  it('test 1', () => {
    const fn = isAsciiOnly;
    const res = isAsciiOnly('Hello World 123!');
    expect(res).toEqual(true);
  });
  it('test 2', () => {
    const fn = isAsciiOnly;
    const res = isAsciiOnly('Привіт!');
    expect(res).toEqual(false);
  });
  it('test 3', () => {
    const fn = isAsciiOnly;
    const res = isAsciiOnly('Café');
    expect(res).toEqual(false);
  });
  it('test 4', () => {
    const fn = isAsciiOnly;
    const res = isAsciiOnly('Coding 🚀');
    expect(res).toEqual(false);
  });
});
