import { describe, it, expect } from 'vitest';
import { createSlugPreview } from '../src/createSlugPreview.js';

describe('4.3: createSlugPreview', () => {
  it('test 1', () => {
    const fn = createSlugPreview;
    const res = createSlugPreview('Привіт Світ!');
    expect(res).toEqual("pryvit-svit");
  });
  it('test 2', () => {
    const fn = createSlugPreview;
    const res = createSlugPreview('JavaScript для початківців: Частина 1');
    expect(res).toEqual("javascript-dlya-pochatkivtsiv-chastyna-1");
  });
});
