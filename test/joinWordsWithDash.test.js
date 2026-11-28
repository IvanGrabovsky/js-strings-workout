import { describe, it, expect } from 'vitest';
import { joinWordsWithDash } from '../src/joinWordsWithDash.js';

describe('2.24: joinWordsWithDash', () => {
  it('test 1', () => {
    const fn = joinWordsWithDash;
    const res = joinWordsWithDash(['Learn', 'JavaScript', 'Fast']);
    expect(res).toEqual("learn-javascript-fast");
  });
  it('test 2', () => {
    const fn = joinWordsWithDash;
    const res = joinWordsWithDash(['Super', 'UI', 'Component']);
    expect(res).toEqual("super-ui-component");
  });
  it('test 3', () => {
    const fn = joinWordsWithDash;
    const res = joinWordsWithDash([]);
    expect(res).toEqual("");
  });
});
