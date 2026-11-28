import { describe, it, expect } from 'vitest';
import { countWordFrequency } from '../src/countWordFrequency.js';

describe('3.24: countWordFrequency', () => {
  it('test 1', () => {
    const fn = countWordFrequency;
    const res = countWordFrequency('to be or not to be');
    expect(res).toEqual({"to":2,"be":2,"or":1,"not":1});
  });
  it('test 2', () => {
    const fn = countWordFrequency;
    const res = countWordFrequency('JS, js, Js!');
    expect(res).toEqual({"js":3});
  });
});
