import { describe, it, expect } from 'vitest';
import { createUrlQueryStringBuilder } from '../src/createUrlQueryStringBuilder.js';

describe('4.12: createUrlQueryStringBuilder', () => {
  it('test 1', () => {
    const fn = createUrlQueryStringBuilder;
    const res = createUrlQueryStringBuilder('https://api.site.com/search', { q: 'frontend camp', page: 1 });
    expect(res).toEqual("https://api.site.com/search?q=frontend%20camp&page=1");
  });
});
