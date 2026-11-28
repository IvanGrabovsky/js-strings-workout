import { describe, it, expect } from 'vitest';
import { createProfanityFilter } from '../src/createProfanityFilter.js';

describe('4.22: createProfanityFilter', () => {
  it('test 1', () => {
    const fn = createProfanityFilter;
    const res = createProfanityFilter('Цей спам і реклама неприпустимі!', ['спам', 'реклама']);
    expect(res).toEqual("Цей *** і *** неприпустимі!");
  });
});
