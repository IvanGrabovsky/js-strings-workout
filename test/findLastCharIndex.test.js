import { describe, it, expect } from 'vitest';
import { findLastCharIndex } from '../src/findLastCharIndex.js';

describe('1.19: findLastCharIndex', () => {
  it('test 1', () => {
    const fn = findLastCharIndex;
    const res = findLastCharIndex('banana', 'a');
    expect(res).toEqual(5);
  });
  it('test 2', () => {
    const fn = findLastCharIndex;
    const res = findLastCharIndex('banana', 'n');
    expect(res).toEqual(4);
  });
  it('test 3', () => {
    const fn = findLastCharIndex;
    const res = findLastCharIndex('banana', 'b');
    expect(res).toEqual(0);
  });
  it('test 4', () => {
    const fn = findLastCharIndex;
    const res = findLastCharIndex('banana', 'x');
    expect(res).toEqual(-1);
  });
});
