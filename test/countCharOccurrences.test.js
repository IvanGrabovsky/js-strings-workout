import { describe, it, expect } from 'vitest';
import { countCharOccurrences } from '../src/countCharOccurrences.js';

describe('1.21: countCharOccurrences', () => {
  it('test 1', () => {
    const fn = countCharOccurrences;
    const res = countCharOccurrences('mississippi', 's');
    expect(res).toEqual(4);
  });
  it('test 2', () => {
    const fn = countCharOccurrences;
    const res = countCharOccurrences('mississippi', 'p');
    expect(res).toEqual(2);
  });
  it('test 3', () => {
    const fn = countCharOccurrences;
    const res = countCharOccurrences('mississippi', 'm');
    expect(res).toEqual(1);
  });
  it('test 4', () => {
    const fn = countCharOccurrences;
    const res = countCharOccurrences('mississippi', 'z');
    expect(res).toEqual(0);
  });
  it('test 5', () => {
    const fn = countCharOccurrences;
    const res = countCharOccurrences('', 'a');
    expect(res).toEqual(0);
  });
});
