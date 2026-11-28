import { describe, it, expect } from 'vitest';
import { repeatPolyfill } from '../src/repeatPolyfill.js';

describe('2.14: repeatPolyfill', () => {
  it('test 1', () => {
    const fn = repeatPolyfill;
    const res = repeatPolyfill('Na', 4);
    expect(res).toEqual("NaNaNaNa");
  });
  it('test 2', () => {
    const fn = repeatPolyfill;
    const res = repeatPolyfill('!', 3);
    expect(res).toEqual("!!!");
  });
  it('test 3', () => {
    const fn = repeatPolyfill;
    const res = repeatPolyfill('text', 0);
    expect(res).toEqual("");
  });
});
