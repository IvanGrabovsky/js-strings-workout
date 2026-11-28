import { describe, it, expect } from 'vitest';
import { coerceToString } from '../src/coerceToString.js';

describe('1.8: coerceToString', () => {
  it('test 1', () => {
    const fn = coerceToString;
    const res = coerceToString(42);
    expect(res).toEqual("42");
  });
  it('test 2', () => {
    const fn = coerceToString;
    const res = coerceToString(true);
    expect(res).toEqual("true");
  });
  it('test 3', () => {
    const fn = coerceToString;
    const res = coerceToString(null);
    expect(res).toEqual("");
  });
  it('test 4', () => {
    const fn = coerceToString;
    const res = coerceToString(undefined);
    expect(res).toEqual("");
  });
  it('test 5', () => {
    const fn = coerceToString;
    const res = coerceToString([1, 2, 3]);
    expect(res).toEqual("1,2,3");
  });
});
