import { describe, it, expect } from 'vitest';
import { findCharIndex } from '../src/findCharIndex.js';

describe('1.17: findCharIndex', () => {
  it('test 1', () => {
    const fn = findCharIndex;
    const res = findCharIndex('banana', 'a');
    expect(res).toEqual(1);
  });
  it('test 2', () => {
    const fn = findCharIndex;
    const res = findCharIndex('banana', 'n');
    expect(res).toEqual(2);
  });
  it('test 3', () => {
    const fn = findCharIndex;
    const res = findCharIndex('banana', 'z');
    expect(res).toEqual(-1);
  });
  it('test 4', () => {
    const fn = findCharIndex;
    const res = findCharIndex('', 'a');
    expect(res).toEqual(-1);
  });
});
