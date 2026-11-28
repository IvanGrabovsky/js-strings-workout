import { describe, it, expect } from 'vitest';
import { reverseStringManual } from '../src/reverseStringManual.js';

describe('2.22: reverseStringManual', () => {
  it('test 1', () => {
    const fn = reverseStringManual;
    const res = reverseStringManual('hello');
    expect(res).toEqual("olleh");
  });
  it('test 2', () => {
    const fn = reverseStringManual;
    const res = reverseStringManual('JavaScript');
    expect(res).toEqual("tpircSavaJ");
  });
  it('test 3', () => {
    const fn = reverseStringManual;
    const res = reverseStringManual('');
    expect(res).toEqual("");
  });
});
