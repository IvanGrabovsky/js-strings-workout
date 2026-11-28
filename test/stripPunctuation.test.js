import { describe, it, expect } from 'vitest';
import { stripPunctuation } from '../src/stripPunctuation.js';

describe('2.27: stripPunctuation', () => {
  it('test 1', () => {
    const fn = stripPunctuation;
    const res = stripPunctuation('Привіт, світе! Як справи?');
    expect(res).toEqual("Привіт світе Як справи");
  });
  it('test 2', () => {
    const fn = stripPunctuation;
    const res = stripPunctuation('Hello, (World);: - yes!');
    expect(res).toEqual("Hello World  yes");
  });
});
