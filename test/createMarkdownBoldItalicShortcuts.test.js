import { describe, it, expect } from 'vitest';
import { createMarkdownBoldItalicShortcuts } from '../src/createMarkdownBoldItalicShortcuts.js';

describe('4.33: createMarkdownBoldItalicShortcuts', () => {
  it('test 1', () => {
    const fn = createMarkdownBoldItalicShortcuts;
    const res = createMarkdownBoldItalicShortcuts('Це важливий текст', 3, 11, '**');
    expect(res).toEqual("Це **важливий** текст");
  });
});
