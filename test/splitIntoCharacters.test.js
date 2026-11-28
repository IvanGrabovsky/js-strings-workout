import { describe, it, expect } from 'vitest';
import { splitIntoCharacters } from '../src/splitIntoCharacters.js';

describe('2.21: splitIntoCharacters', () => {
  it('test 1', () => {
    const fn = splitIntoCharacters;
    const res = splitIntoCharacters('abc');
    expect(res).toEqual(["a","b","c"]);
  });
  it('test 2', () => {
    const fn = splitIntoCharacters;
    const res = splitIntoCharacters('🚀✨');
    expect(res).toEqual(["🚀","✨"]);
  });
  it('test 3', () => {
    const fn = splitIntoCharacters;
    const res = splitIntoCharacters('');
    expect(res).toEqual([]);
  });
});
