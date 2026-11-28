import { describe, it, expect } from 'vitest';
import { getCharCodeAtSafe } from '../src/getCharCodeAtSafe.js';

describe('1.9: getCharCodeAtSafe', () => {
  it('test 1', () => {
    const fn = getCharCodeAtSafe;
    const res = getCharCodeAtSafe('A', 0);
    expect(res).toEqual(65);
  });
  it('test 2', () => {
    const fn = getCharCodeAtSafe;
    const res = getCharCodeAtSafe('a', 0);
    expect(res).toEqual(97);
  });
  it('test 3', () => {
    const fn = getCharCodeAtSafe;
    const res = getCharCodeAtSafe('Hello', 1);
    expect(res).toEqual(101);
  });
  it('test 4', () => {
    const fn = getCharCodeAtSafe;
    const res = getCharCodeAtSafe('Hi', 5);
    expect(res).toEqual(null);
  });
  it('test 5', () => {
    const fn = getCharCodeAtSafe;
    const res = getCharCodeAtSafe('', 0);
    expect(res).toEqual(null);
  });
});
