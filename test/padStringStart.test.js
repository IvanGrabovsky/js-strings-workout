import { describe, it, expect } from 'vitest';
import { padStringStart } from '../src/padStringStart.js';

describe('2.15: padStringStart', () => {
  it('test 1', () => {
    const fn = padStringStart;
    const res = padStringStart('5', 3, '0');
    expect(res).toEqual("005");
  });
  it('test 2', () => {
    const fn = padStringStart;
    const res = padStringStart('42', 5, '0');
    expect(res).toEqual("00042");
  });
  it('test 3', () => {
    const fn = padStringStart;
    const res = padStringStart('hello', 8, '.');
    expect(res).toEqual("...hello");
  });
});
