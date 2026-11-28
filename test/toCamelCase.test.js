import { describe, it, expect } from 'vitest';
import { toCamelCase } from '../src/toCamelCase.js';

describe('3.21: toCamelCase', () => {
  it('test 1', () => {
    const fn = toCamelCase;
    const res = toCamelCase('font-size');
    expect(res).toEqual("fontSize");
  });
  it('test 2', () => {
    const fn = toCamelCase;
    const res = toCamelCase('background_color');
    expect(res).toEqual("backgroundColor");
  });
  it('test 3', () => {
    const fn = toCamelCase;
    const res = toCamelCase('user-first-name');
    expect(res).toEqual("userFirstName");
  });
});
