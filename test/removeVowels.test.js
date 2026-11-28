import { describe, it, expect } from 'vitest';
import { removeVowels } from '../src/removeVowels.js';

describe('2.30: removeVowels', () => {
  it('test 1', () => {
    const fn = removeVowels;
    const res = removeVowels('JavaScript');
    expect(res).toEqual("JvScrpt");
  });
  it('test 2', () => {
    const fn = removeVowels;
    const res = removeVowels('Frontend');
    expect(res).toEqual("Frntnd");
  });
  it('test 3', () => {
    const fn = removeVowels;
    const res = removeVowels('Україна');
    expect(res).toEqual("крн");
  });
});
