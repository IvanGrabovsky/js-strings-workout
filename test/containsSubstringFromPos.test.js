import { describe, it, expect } from 'vitest';
import { containsSubstringFromPos } from '../src/containsSubstringFromPos.js';

describe('1.16: containsSubstringFromPos', () => {
  it('test 1', () => {
    const fn = containsSubstringFromPos;
    const res = containsSubstringFromPos('hello world hello', 'hello', 5);
    expect(res).toEqual(true);
  });
  it('test 2', () => {
    const fn = containsSubstringFromPos;
    const res = containsSubstringFromPos('hello world', 'hello', 1);
    expect(res).toEqual(false);
  });
  it('test 3', () => {
    const fn = containsSubstringFromPos;
    const res = containsSubstringFromPos('javascript', 'script', 4);
    expect(res).toEqual(true);
  });
});
