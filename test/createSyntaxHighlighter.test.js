import { describe, it, expect } from 'vitest';
import { createSyntaxHighlighter } from '../src/createSyntaxHighlighter.js';

describe('5.8: createSyntaxHighlighter', () => {
  it('test 1', () => {
    const fn = createSyntaxHighlighter;
    const res = createSyntaxHighlighter('const a = "hello";');
    expect(res).toEqual("<span class=\"token-keyword\">const</span> a = <span class=\"token-string\">\"hello\"</span>;");
  });
});
