import { describe, it, expect } from 'vitest';
import { isCharAtIndexDigit } from '../src/isCharAtIndexDigit.js';

describe('1.24: isCharAtIndexDigit', () => {
  it('test 1', () => {
    const fn = isCharAtIndexDigit;
    const res = isCharAtIndexDigit('App2026', 3);
    expect(res).toEqual(true);
  });
  it('test 2', () => {
    const fn = isCharAtIndexDigit;
    const res = isCharAtIndexDigit('App2026', 2);
    expect(res).toEqual(false);
  });
  it('test 3', () => {
    const fn = isCharAtIndexDigit;
    const res = isCharAtIndexDigit('Room 9B', 5);
    expect(res).toEqual(true);
  });
  it('test 4', () => {
    const fn = isCharAtIndexDigit;
    const res = isCharAtIndexDigit('Room 9B', 6);
    expect(res).toEqual(false);
  });
});
