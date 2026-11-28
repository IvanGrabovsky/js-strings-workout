import { describe, it, expect } from 'vitest';
import { repeatString } from '../src/repeatString.js';

describe('2.13: repeatString', () => {
  it('test 1', () => {
    const fn = repeatString;
    const res = repeatString('abc', 3);
    expect(res).toEqual("abcabcabc");
  });
  it('test 2', () => {
    const fn = repeatString;
    const res = repeatString('*', 5);
    expect(res).toEqual("*****");
  });
  it('test 3', () => {
    const fn = repeatString;
    const res = repeatString('hello', 0);
    expect(res).toEqual("");
  });
  it('test 4', () => {
    const fn = repeatString;
    const res = repeatString('hi', -1);
    expect(res).toEqual("");
  });
});
