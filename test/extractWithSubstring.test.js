import { describe, it, expect } from 'vitest';
import { extractWithSubstring } from '../src/extractWithSubstring.js';

describe('3.6: extractWithSubstring', () => {
  it('test 1', () => {
    const fn = extractWithSubstring;
    const res = extractWithSubstring('JavaScript', 4, 10);
    expect(res).toEqual("Script");
  });
  it('test 2', () => {
    const fn = extractWithSubstring;
    const res = extractWithSubstring('JavaScript', 10, 4);
    expect(res).toEqual("Script");
  });
  it('test 3', () => {
    const fn = extractWithSubstring;
    const res = extractWithSubstring('JavaScript', -5, 4);
    expect(res).toEqual("Java");
  });
});
