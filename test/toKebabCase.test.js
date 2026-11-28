import { describe, it, expect } from 'vitest';
import { toKebabCase } from '../src/toKebabCase.js';

describe('3.22: toKebabCase', () => {
  it('test 1', () => {
    const fn = toKebabCase;
    const res = toKebabCase('backgroundColor');
    expect(res).toEqual("background-color");
  });
  it('test 2', () => {
    const fn = toKebabCase;
    const res = toKebabCase('userFirstName');
    expect(res).toEqual("user-first-name");
  });
  it('test 3', () => {
    const fn = toKebabCase;
    const res = toKebabCase('simple');
    expect(res).toEqual("simple");
  });
});
