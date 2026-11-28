import { describe, it, expect } from 'vitest';
import { getCharAtSafe } from '../src/getCharAtSafe.js';

describe('1.3: getCharAtSafe', () => {
  it('test 1', () => {
    const fn = getCharAtSafe;
    const res = getCharAtSafe('React', 0);
    expect(res).toEqual("R");
  });
  it('test 2', () => {
    const fn = getCharAtSafe;
    const res = getCharAtSafe('React', 4);
    expect(res).toEqual("t");
  });
  it('test 3', () => {
    const fn = getCharAtSafe;
    const res = getCharAtSafe('React', 10);
    expect(res).toEqual(null);
  });
  it('test 4', () => {
    const fn = getCharAtSafe;
    const res = getCharAtSafe('React', -1);
    expect(res).toEqual(null);
  });
  it('test 5', () => {
    const fn = getCharAtSafe;
    const res = getCharAtSafe('', 0);
    expect(res).toEqual(null);
  });
});
