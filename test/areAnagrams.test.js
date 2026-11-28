import { describe, it, expect } from 'vitest';
import { areAnagrams } from '../src/areAnagrams.js';

describe('3.25: areAnagrams', () => {
  it('test 1', () => {
    const fn = areAnagrams;
    const res = areAnagrams('listen', 'silent');
    expect(res).toEqual(true);
  });
  it('test 2', () => {
    const fn = areAnagrams;
    const res = areAnagrams('rail safety', 'fairy tales');
    expect(res).toEqual(true);
  });
  it('test 3', () => {
    const fn = areAnagrams;
    const res = areAnagrams('hello', 'world');
    expect(res).toEqual(false);
  });
});
