import { describe, it, expect } from 'vitest';
import { isPalindromeSimple } from '../src/isPalindromeSimple.js';

describe('3.13: isPalindromeSimple', () => {
  it('test 1', () => {
    const fn = isPalindromeSimple;
    const res = isPalindromeSimple('racecar');
    expect(res).toEqual(true);
  });
  it('test 2', () => {
    const fn = isPalindromeSimple;
    const res = isPalindromeSimple('noon');
    expect(res).toEqual(true);
  });
  it('test 3', () => {
    const fn = isPalindromeSimple;
    const res = isPalindromeSimple('hello');
    expect(res).toEqual(false);
  });
  it('test 4', () => {
    const fn = isPalindromeSimple;
    const res = isPalindromeSimple('Racecar');
    expect(res).toEqual(false);
  });
});
