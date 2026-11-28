import { describe, it, expect } from 'vitest';
import { replaceAllPolyfill } from '../src/replaceAllPolyfill.js';

describe('3.12: replaceAllPolyfill', () => {
  it('test 1', () => {
    const fn = replaceAllPolyfill;
    const res = replaceAllPolyfill('foo bar foo bar', 'foo', 'baz');
    expect(res).toEqual("baz bar baz bar");
  });
  it('test 2', () => {
    const fn = replaceAllPolyfill;
    const res = replaceAllPolyfill('2026.11.03', '.', '-');
    expect(res).toEqual("2026-11-03");
  });
});
