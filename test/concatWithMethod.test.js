import { describe, it, expect } from 'vitest';
import { concatWithMethod } from '../src/concatWithMethod.js';

describe('2.2: concatWithMethod', () => {
  it('test 1', () => {
    const fn = concatWithMethod;
    const res = concatWithMethod('A', 'B', 'C', 'D');
    expect(res).toEqual("ABCD");
  });
  it('test 2', () => {
    const fn = concatWithMethod;
    const res = concatWithMethod('Hello', ', ', 'World', '!');
    expect(res).toEqual("Hello, World!");
  });
  it('test 3', () => {
    const fn = concatWithMethod;
    const res = concatWithMethod('Single');
    expect(res).toEqual("Single");
  });
});
