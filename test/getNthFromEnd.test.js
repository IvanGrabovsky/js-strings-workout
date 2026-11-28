import { describe, it, expect } from 'vitest';
import { getNthFromEnd } from '../src/getNthFromEnd.js';

describe('1.4: getNthFromEnd', () => {
  it('test 1', () => {
    const fn = getNthFromEnd;
    const res = getNthFromEnd('JavaScript', 1);
    expect(res).toEqual("t");
  });
  it('test 2', () => {
    const fn = getNthFromEnd;
    const res = getNthFromEnd('JavaScript', 2);
    expect(res).toEqual("p");
  });
  it('test 3', () => {
    const fn = getNthFromEnd;
    const res = getNthFromEnd('JavaScript', 10);
    expect(res).toEqual("J");
  });
  it('test 4', () => {
    const fn = getNthFromEnd;
    const res = getNthFromEnd('JavaScript', 20);
    expect(res).toEqual("");
  });
  it('test 5', () => {
    const fn = getNthFromEnd;
    const res = getNthFromEnd('Code', 0);
    expect(res).toEqual("");
  });
});
