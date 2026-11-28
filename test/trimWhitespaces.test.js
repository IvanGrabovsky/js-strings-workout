import { describe, it, expect } from 'vitest';
import { trimWhitespaces } from '../src/trimWhitespaces.js';

describe('2.10: trimWhitespaces', () => {
  it('test 1', () => {
    const fn = trimWhitespaces;
    const res = trimWhitespaces('   hello world   ');
    expect(res).toEqual("hello world");
  });
  it('test 2', () => {
    const fn = trimWhitespaces;
    const res = trimWhitespaces('\t\n  test  \n');
    expect(res).toEqual("test");
  });
  it('test 3', () => {
    const fn = trimWhitespaces;
    const res = trimWhitespaces('no-spaces');
    expect(res).toEqual("no-spaces");
  });
});
