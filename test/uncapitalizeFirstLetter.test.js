import { describe, it, expect } from 'vitest';
import { uncapitalizeFirstLetter } from '../src/uncapitalizeFirstLetter.js';

describe('2.8: uncapitalizeFirstLetter', () => {
  it('test 1', () => {
    const fn = uncapitalizeFirstLetter;
    const res = uncapitalizeFirstLetter('UserName');
    expect(res).toEqual("userName");
  });
  it('test 2', () => {
    const fn = uncapitalizeFirstLetter;
    const res = uncapitalizeFirstLetter('Component');
    expect(res).toEqual("component");
  });
  it('test 3', () => {
    const fn = uncapitalizeFirstLetter;
    const res = uncapitalizeFirstLetter('A');
    expect(res).toEqual("a");
  });
});
