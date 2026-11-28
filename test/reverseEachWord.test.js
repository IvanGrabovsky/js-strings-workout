import { describe, it, expect } from 'vitest';
import { reverseEachWord } from '../src/reverseEachWord.js';

describe('3.27: reverseEachWord', () => {
  it('test 1', () => {
    const fn = reverseEachWord;
    const res = reverseEachWord('hello world');
    expect(res).toEqual("olleh dlrow");
  });
  it('test 2', () => {
    const fn = reverseEachWord;
    const res = reverseEachWord('Frontend Camp');
    expect(res).toEqual("dnetnorF pmaC");
  });
});
