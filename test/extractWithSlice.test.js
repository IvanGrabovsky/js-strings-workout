import { describe, it, expect } from 'vitest';
import { extractWithSlice } from '../src/extractWithSlice.js';

describe('3.5: extractWithSlice', () => {
  it('test 1', () => {
    const fn = extractWithSlice;
    const res = extractWithSlice('The quick brown fox', 4, 9);
    expect(res).toEqual("quick");
  });
  it('test 2', () => {
    const fn = extractWithSlice;
    const res = extractWithSlice('JavaScript', -6);
    expect(res).toEqual("Script");
  });
  it('test 3', () => {
    const fn = extractWithSlice;
    const res = extractWithSlice('JavaScript', 0, 4);
    expect(res).toEqual("Java");
  });
  it('test 4', () => {
    const fn = extractWithSlice;
    const res = extractWithSlice('JavaScript', 4, -2);
    expect(res).toEqual("Scri");
  });
});
