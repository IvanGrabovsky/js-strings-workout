import { describe, it, expect } from 'vitest';
import { swapCase } from '../src/swapCase.js';

describe('2.9: swapCase', () => {
  it('test 1', () => {
    const fn = swapCase;
    const res = swapCase('Hello World');
    expect(res).toEqual("hELLO wORLD");
  });
  it('test 2', () => {
    const fn = swapCase;
    const res = swapCase('JavaScript 2026');
    expect(res).toEqual("jAVAsCRIPT 2026");
  });
  it('test 3', () => {
    const fn = swapCase;
    const res = swapCase('Kyiv');
    expect(res).toEqual("kYIV");
  });
});
