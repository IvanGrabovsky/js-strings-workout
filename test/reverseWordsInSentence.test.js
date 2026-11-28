import { describe, it, expect } from 'vitest';
import { reverseWordsInSentence } from '../src/reverseWordsInSentence.js';

describe('3.26: reverseWordsInSentence', () => {
  it('test 1', () => {
    const fn = reverseWordsInSentence;
    const res = reverseWordsInSentence('the quick brown fox');
    expect(res).toEqual("fox brown quick the");
  });
  it('test 2', () => {
    const fn = reverseWordsInSentence;
    const res = reverseWordsInSentence('JavaScript is fun');
    expect(res).toEqual("fun is JavaScript");
  });
  it('test 3', () => {
    const fn = reverseWordsInSentence;
    const res = reverseWordsInSentence('Single');
    expect(res).toEqual("Single");
  });
});
