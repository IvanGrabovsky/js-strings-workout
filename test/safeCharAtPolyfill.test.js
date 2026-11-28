import { describe, it, expect } from 'vitest';
import { safeCharAtPolyfill } from '../src/safeCharAtPolyfill.js';

describe('1.28: safeCharAtPolyfill', () => {
  it('test 1', () => {
    const fn = safeCharAtPolyfill;
    const res = safeCharAtPolyfill('world', 0);
    expect(res).toEqual("w");
  });
  it('test 2', () => {
    const fn = safeCharAtPolyfill;
    const res = safeCharAtPolyfill('world', 4);
    expect(res).toEqual("d");
  });
  it('test 3', () => {
    const fn = safeCharAtPolyfill;
    const res = safeCharAtPolyfill('world', 10);
    expect(res).toEqual("");
  });
  it('test 4', () => {
    const fn = safeCharAtPolyfill;
    const res = safeCharAtPolyfill('world', -1);
    expect(res).toEqual("");
  });
});
