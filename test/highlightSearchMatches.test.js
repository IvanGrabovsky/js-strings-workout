import { describe, it, expect } from 'vitest';
import { highlightSearchMatches } from '../src/highlightSearchMatches.js';

describe('4.1: highlightSearchMatches', () => {
  it('test 1', () => {
    const fn = highlightSearchMatches;
    const res = highlightSearchMatches('JavaScript is awesome, javascript rocks', 'javascript');
    expect(res).toEqual("<mark class=\"highlight\">JavaScript</mark> is awesome, <mark class=\"highlight\">javascript</mark> rocks");
  });
  it('test 2', () => {
    const fn = highlightSearchMatches;
    const res = highlightSearchMatches('Київ', '');
    expect(res).toEqual("Київ");
  });
});
