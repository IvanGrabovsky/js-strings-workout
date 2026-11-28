import { describe, it, expect } from 'vitest';
import { findLastCharIndexBefore } from '../src/findLastCharIndexBefore.js';

describe('1.20: findLastCharIndexBefore', () => {
  it('test 1', () => {
    const fn = findLastCharIndexBefore;
    const res = findLastCharIndexBefore('banana', 'a', 4);
    expect(res).toEqual(3);
  });
  it('test 2', () => {
    const fn = findLastCharIndexBefore;
    const res = findLastCharIndexBefore('banana', 'a', 2);
    expect(res).toEqual(1);
  });
  it('test 3', () => {
    const fn = findLastCharIndexBefore;
    const res = findLastCharIndexBefore('banana', 'a', 0);
    expect(res).toEqual(-1);
  });
});
