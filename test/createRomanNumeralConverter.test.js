import { describe, it, expect } from 'vitest';
import { createRomanNumeralConverter } from '../src/createRomanNumeralConverter.js';

describe('5.19: createRomanNumeralConverter', () => {
  it('test 1', () => {
    const fn = createRomanNumeralConverter;
    const res = createRomanNumeralConverter(2026);
    expect(res).toEqual("MMXXVI");
  });
  it('test 2', () => {
    const fn = createRomanNumeralConverter;
    const res = createRomanNumeralConverter(9);
    expect(res).toEqual("IX");
  });
});
