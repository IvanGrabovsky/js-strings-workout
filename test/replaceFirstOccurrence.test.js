import { describe, it, expect } from 'vitest';
import { replaceFirstOccurrence } from '../src/replaceFirstOccurrence.js';

describe('3.10: replaceFirstOccurrence', () => {
  it('test 1', () => {
    const fn = replaceFirstOccurrence;
    const res = replaceFirstOccurrence('apple apple apple', 'apple', 'orange');
    expect(res).toEqual("orange apple apple");
  });
  it('test 2', () => {
    const fn = replaceFirstOccurrence;
    const res = replaceFirstOccurrence('blue sky, blue sea', 'blue', 'dark');
    expect(res).toEqual("dark sky, blue sea");
  });
});
