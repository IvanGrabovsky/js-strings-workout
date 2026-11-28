import { describe, it, expect } from 'vitest';
import { splitIntoWords } from '../src/splitIntoWords.js';

describe('2.19: splitIntoWords', () => {
  it('test 1', () => {
    const fn = splitIntoWords;
    const res = splitIntoWords('Hello   world from  JavaScript');
    expect(res).toEqual(["Hello","world","from","JavaScript"]);
  });
  it('test 2', () => {
    const fn = splitIntoWords;
    const res = splitIntoWords('   Only one   ');
    expect(res).toEqual(["Only","one"]);
  });
  it('test 3', () => {
    const fn = splitIntoWords;
    const res = splitIntoWords('   ');
    expect(res).toEqual([]);
  });
});
