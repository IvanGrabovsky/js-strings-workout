import { describe, it, expect } from 'vitest';
import { trimLeadingWhitespaces } from '../src/trimLeadingWhitespaces.js';

describe('2.11: trimLeadingWhitespaces', () => {
  it('test 1', () => {
    const fn = trimLeadingWhitespaces;
    const res = trimLeadingWhitespaces('   hello   ');
    expect(res).toEqual("hello   ");
  });
  it('test 2', () => {
    const fn = trimLeadingWhitespaces;
    const res = trimLeadingWhitespaces('   code');
    expect(res).toEqual("code");
  });
});
