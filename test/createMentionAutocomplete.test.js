import { describe, it, expect } from 'vitest';
import { createMentionAutocomplete } from '../src/createMentionAutocomplete.js';

describe('4.17: createMentionAutocomplete', () => {
  it('test 1', () => {
    const fn = createMentionAutocomplete;
    const res = createMentionAutocomplete('Зверніться до @bohdan для деталей', 21);
    expect(res).toEqual("bohdan");
  });
  it('test 2', () => {
    const fn = createMentionAutocomplete;
    const res = createMentionAutocomplete('Привіт усім', 5);
    expect(res).toEqual(null);
  });
});
