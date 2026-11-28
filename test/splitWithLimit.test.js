import { describe, it, expect } from 'vitest';
import { splitWithLimit } from '../src/splitWithLimit.js';

describe('2.20: splitWithLimit', () => {
  it('test 1', () => {
    const fn = splitWithLimit;
    const res = splitWithLimit('a-b-c-d-e', '-', 3);
    expect(res).toEqual(["a","b","c"]);
  });
  it('test 2', () => {
    const fn = splitWithLimit;
    const res = splitWithLimit('one,two,three', ',', 1);
    expect(res).toEqual(["one"]);
  });
  it('test 3', () => {
    const fn = splitWithLimit;
    const res = splitWithLimit('x y z', ' ', 5);
    expect(res).toEqual(["x","y","z"]);
  });
});
