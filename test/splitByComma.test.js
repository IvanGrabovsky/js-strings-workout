import { describe, it, expect } from 'vitest';
import { splitByComma } from '../src/splitByComma.js';

describe('2.18: splitByComma', () => {
  it('test 1', () => {
    const fn = splitByComma;
    const res = splitByComma('apple, banana, cherry');
    expect(res).toEqual(["apple","banana","cherry"]);
  });
  it('test 2', () => {
    const fn = splitByComma;
    const res = splitByComma('HTML,  CSS  ,  JS');
    expect(res).toEqual(["HTML","CSS","JS"]);
  });
  it('test 3', () => {
    const fn = splitByComma;
    const res = splitByComma('');
    expect(res).toEqual([]);
  });
});
