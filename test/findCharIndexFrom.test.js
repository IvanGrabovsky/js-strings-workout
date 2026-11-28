import { describe, it, expect } from 'vitest';
import { findCharIndexFrom } from '../src/findCharIndexFrom.js';

describe('1.18: findCharIndexFrom', () => {
  it('test 1', () => {
    const fn = findCharIndexFrom;
    const res = findCharIndexFrom('banana', 'a', 2);
    expect(res).toEqual(3);
  });
  it('test 2', () => {
    const fn = findCharIndexFrom;
    const res = findCharIndexFrom('banana', 'a', 4);
    expect(res).toEqual(5);
  });
  it('test 3', () => {
    const fn = findCharIndexFrom;
    const res = findCharIndexFrom('banana', 'a', 6);
    expect(res).toEqual(-1);
  });
});
