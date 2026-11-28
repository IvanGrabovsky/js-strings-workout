import { describe, it, expect } from 'vitest';
import { padStringEnd } from '../src/padStringEnd.js';

describe('2.16: padStringEnd', () => {
  it('test 1', () => {
    const fn = padStringEnd;
    const res = padStringEnd('code', 8, '-');
    expect(res).toEqual("code----");
  });
  it('test 2', () => {
    const fn = padStringEnd;
    const res = padStringEnd('10', 4, '0');
    expect(res).toEqual("1000");
  });
  it('test 3', () => {
    const fn = padStringEnd;
    const res = padStringEnd('test', 4, '*');
    expect(res).toEqual("test");
  });
});
