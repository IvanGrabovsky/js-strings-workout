import { describe, it, expect } from 'vitest';
import { extractDomainFromUrl } from '../src/extractDomainFromUrl.js';

describe('3.8: extractDomainFromUrl', () => {
  it('test 1', () => {
    const fn = extractDomainFromUrl;
    const res = extractDomainFromUrl('https://developer.mozilla.org/en-US/docs');
    expect(res).toEqual("developer.mozilla.org");
  });
  it('test 2', () => {
    const fn = extractDomainFromUrl;
    const res = extractDomainFromUrl('http://www.google.com/search?q=js');
    expect(res).toEqual("google.com");
  });
  it('test 3', () => {
    const fn = extractDomainFromUrl;
    const res = extractDomainFromUrl('https://itstep.org');
    expect(res).toEqual("itstep.org");
  });
});
