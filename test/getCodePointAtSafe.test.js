import { describe, it, expect } from 'vitest';
import { getCodePointAtSafe } from '../src/getCodePointAtSafe.js';

describe('1.10: getCodePointAtSafe', () => {
  it('test 1', () => {
    const fn = getCodePointAtSafe;
    const res = getCodePointAtSafe('🚀', 0);
    expect(res).toEqual(128640);
  });
  it('test 2', () => {
    const fn = getCodePointAtSafe;
    const res = getCodePointAtSafe('A', 0);
    expect(res).toEqual(65);
  });
  it('test 3', () => {
    const fn = getCodePointAtSafe;
    const res = getCodePointAtSafe('Київ', 0);
    expect(res).toEqual(1050);
  });
  it('test 4', () => {
    const fn = getCodePointAtSafe;
    const res = getCodePointAtSafe('Hi', 10);
    expect(res).toEqual(null);
  });
});
