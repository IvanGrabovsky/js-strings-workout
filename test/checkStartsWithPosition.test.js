import { describe, it, expect } from 'vitest';
import { checkStartsWithPosition } from '../src/checkStartsWithPosition.js';

describe('3.2: checkStartsWithPosition', () => {
  it('test 1', () => {
    const fn = checkStartsWithPosition;
    const res = checkStartsWithPosition('const name = Ivan;', 'name', 6);
    expect(res).toEqual(true);
  });
  it('test 2', () => {
    const fn = checkStartsWithPosition;
    const res = checkStartsWithPosition('const name = Ivan;', 'name', 0);
    expect(res).toEqual(false);
  });
  it('test 3', () => {
    const fn = checkStartsWithPosition;
    const res = checkStartsWithPosition('banana', 'na', 2);
    expect(res).toEqual(true);
  });
});
