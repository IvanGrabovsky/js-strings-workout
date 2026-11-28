import { describe, it, expect } from 'vitest';
import { reverseStringFast } from '../src/reverseStringFast.js';

describe('2.23: reverseStringFast', () => {
  it('test 1', () => {
    const fn = reverseStringFast;
    const res = reverseStringFast('привіт');
    expect(res).toEqual("тівирп");
  });
  it('test 2', () => {
    const fn = reverseStringFast;
    const res = reverseStringFast('12345');
    expect(res).toEqual("54321");
  });
  it('test 3', () => {
    const fn = reverseStringFast;
    const res = reverseStringFast('🚀✨');
    expect(res).toEqual("✨🚀");
  });
});
