import { describe, it, expect } from 'vitest';
import { censorProfanityWords } from '../src/censorProfanityWords.js';

describe('3.19: censorProfanityWords', () => {
  it('test 1', () => {
    const fn = censorProfanityWords;
    const res = censorProfanityWords('This is spam and fake news', ['spam', 'fake']);
    expect(res).toEqual("This is **** and **** news");
  });
  it('test 2', () => {
    const fn = censorProfanityWords;
    const res = censorProfanityWords('SPAM everywhere', ['spam']);
    expect(res).toEqual("**** everywhere");
  });
  it('test 3', () => {
    const fn = censorProfanityWords;
    const res = censorProfanityWords('Hello world', ['bad']);
    expect(res).toEqual("Hello world");
  });
});
