import { describe, it, expect } from 'vitest';
import { isPalindromeStrict } from '../src/isPalindromeStrict.js';

describe('3.14: isPalindromeStrict', () => {
  it('test 1', () => {
    const fn = isPalindromeStrict;
    const res = isPalindromeStrict('A man, a plan, a canal: Panama');
    expect(res).toEqual(true);
  });
  it('test 2', () => {
    const fn = isPalindromeStrict;
    const res = isPalindromeStrict('Я несу гусеня');
    expect(res).toEqual(true);
  });
  it('test 3', () => {
    const fn = isPalindromeStrict;
    const res = isPalindromeStrict('Was it a car or a cat I saw?');
    expect(res).toEqual(true);
  });
  it('test 4', () => {
    const fn = isPalindromeStrict;
    const res = isPalindromeStrict('Hello world');
    expect(res).toEqual(false);
  });
});
