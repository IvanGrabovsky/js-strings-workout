import { describe, it, expect } from 'vitest';
import { checkEndsWithLength } from '../src/checkEndsWithLength.js';

describe('3.4: checkEndsWithLength', () => {
  it('test 1', () => {
    const fn = checkEndsWithLength;
    const res = checkEndsWithLength('hello world', 'hello', 5);
    expect(res).toEqual(true);
  });
  it('test 2', () => {
    const fn = checkEndsWithLength;
    const res = checkEndsWithLength('javascript', 'java', 4);
    expect(res).toEqual(true);
  });
  it('test 3', () => {
    const fn = checkEndsWithLength;
    const res = checkEndsWithLength('javascript', 'script', 4);
    expect(res).toEqual(false);
  });
});
