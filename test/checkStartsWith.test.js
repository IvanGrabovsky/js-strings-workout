import { describe, it, expect } from 'vitest';
import { checkStartsWith } from '../src/checkStartsWith.js';

describe('3.1: checkStartsWith', () => {
  it('test 1', () => {
    const fn = checkStartsWith;
    const res = checkStartsWith('https://camp.itstep.org', 'https://');
    expect(res).toEqual(true);
  });
  it('test 2', () => {
    const fn = checkStartsWith;
    const res = checkStartsWith('http://example.com', 'https://');
    expect(res).toEqual(false);
  });
  it('test 3', () => {
    const fn = checkStartsWith;
    const res = checkStartsWith('Hello', 'He');
    expect(res).toEqual(true);
  });
  it('test 4', () => {
    const fn = checkStartsWith;
    const res = checkStartsWith('Hello', 'he');
    expect(res).toEqual(false);
  });
});
