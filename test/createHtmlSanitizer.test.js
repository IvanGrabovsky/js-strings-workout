import { describe, it, expect } from 'vitest';
import { createHtmlSanitizer } from '../src/createHtmlSanitizer.js';

describe('5.3: createHtmlSanitizer', () => {
  it('test 1', () => {
    const fn = createHtmlSanitizer;
    const res = createHtmlSanitizer('<script>alert("xss");</script>');
    expect(res).toEqual("&lt;script&gt;alert(&quot;xss&quot;);&lt;/script&gt;");
  });
});
