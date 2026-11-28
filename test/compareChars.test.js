import { describe, it, expect } from 'vitest';
import { compareChars } from '../src/compareChars.js';

describe('1.25: compareChars', () => {
  it('test 1', () => {
    const fn = compareChars;
    const res = compareChars('cat', 0, 1);
    expect(res).toEqual(1);
  });
  it('test 2', () => {
    const fn = compareChars;
    const res = compareChars('cat', 1, 0);
    expect(res).toEqual(-1);
  });
  it('test 3', () => {
    const fn = compareChars;
    const res = compareChars('cool', 1, 2);
    expect(res).toEqual(0);
  });
  it('test 4', () => {
    const fn = compareChars;
    const res = compareChars('a', 0, 5);
    expect(res).toEqual(0);
  });
});
