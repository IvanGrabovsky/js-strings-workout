import { describe, it, expect } from 'vitest';
import { allIndicesOf } from '../src/allIndicesOf.js';

describe('1.22: allIndicesOf', () => {
  it('test 1', () => {
    const fn = allIndicesOf;
    const res = allIndicesOf('banana', 'a');
    expect(res).toEqual([1,3,5]);
  });
  it('test 2', () => {
    const fn = allIndicesOf;
    const res = allIndicesOf('banana', 'an');
    expect(res).toEqual([1,3]);
  });
  it('test 3', () => {
    const fn = allIndicesOf;
    const res = allIndicesOf('banana', 'z');
    expect(res).toEqual([]);
  });
  it('test 4', () => {
    const fn = allIndicesOf;
    const res = allIndicesOf('test test test', 'test');
    expect(res).toEqual([0,5,10]);
  });
});
