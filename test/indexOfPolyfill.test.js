import { describe, it, expect } from 'vitest';
import { indexOfPolyfill } from '../src/indexOfPolyfill.js';

describe('1.29: indexOfPolyfill', () => {
  it('test 1', () => {
    const fn = indexOfPolyfill;
    const res = indexOfPolyfill('javascript', 'script');
    expect(res).toEqual(4);
  });
  it('test 2', () => {
    const fn = indexOfPolyfill;
    const res = indexOfPolyfill('banana', 'na');
    expect(res).toEqual(2);
  });
  it('test 3', () => {
    const fn = indexOfPolyfill;
    const res = indexOfPolyfill('banana', 'z');
    expect(res).toEqual(-1);
  });
  it('test 4', () => {
    const fn = indexOfPolyfill;
    const res = indexOfPolyfill('hello', '');
    expect(res).toEqual(0);
  });
});
