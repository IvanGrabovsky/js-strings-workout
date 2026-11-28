import { describe, it, expect } from 'vitest';
import { safeAtPolyfill } from '../src/safeAtPolyfill.js';

describe('1.27: safeAtPolyfill', () => {
  it('test 1', () => {
    const fn = safeAtPolyfill;
    const res = safeAtPolyfill('hello', 0);
    expect(res).toEqual("h");
  });
  it('test 2', () => {
    const fn = safeAtPolyfill;
    const res = safeAtPolyfill('hello', -1);
    expect(res).toEqual("o");
  });
  it('test 3', () => {
    const fn = safeAtPolyfill;
    const res = safeAtPolyfill('hello', -2);
    expect(res).toEqual("l");
  });
  it('test 4', () => {
    const fn = safeAtPolyfill;
    const res = safeAtPolyfill('hello', 10);
    expect(res).toEqual(undefined);
  });
  it('test 5', () => {
    const fn = safeAtPolyfill;
    const res = safeAtPolyfill('hello', -10);
    expect(res).toEqual(undefined);
  });
});
