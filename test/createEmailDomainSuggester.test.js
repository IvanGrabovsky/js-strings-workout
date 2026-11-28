import { describe, it, expect } from 'vitest';
import { createEmailDomainSuggester } from '../src/createEmailDomainSuggester.js';

describe('4.7: createEmailDomainSuggester', () => {
  it('test 1', () => {
    const fn = createEmailDomainSuggester;
    const res = createEmailDomainSuggester('alex@gm');
    expect(res).toEqual(["alex@gmail.com"]);
  });
  it('test 2', () => {
    const fn = createEmailDomainSuggester;
    const res = createEmailDomainSuggester('alex');
    expect(res).toEqual([]);
  });
});
