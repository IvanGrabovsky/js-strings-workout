import { describe, it, expect } from 'vitest';
import { replaceAllOccurrences } from '../src/replaceAllOccurrences.js';

describe('3.11: replaceAllOccurrences', () => {
  it('test 1', () => {
    const fn = replaceAllOccurrences;
    const res = replaceAllOccurrences('cat sat on a cat mat', 'cat', 'dog');
    expect(res).toEqual("dog sat on a dog mat");
  });
  it('test 2', () => {
    const fn = replaceAllOccurrences;
    const res = replaceAllOccurrences('1-2-3-4-5', '-', '/');
    expect(res).toEqual("1/2/3/4/5");
  });
  it('test 3', () => {
    const fn = replaceAllOccurrences;
    const res = replaceAllOccurrences('banana', 'a', 'o');
    expect(res).toEqual("bonono");
  });
});
