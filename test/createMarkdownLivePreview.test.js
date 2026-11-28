import { describe, it, expect } from 'vitest';
import { createMarkdownLivePreview } from '../src/createMarkdownLivePreview.js';

describe('5.1: createMarkdownLivePreview', () => {
  it('test 1', () => {
    const fn = createMarkdownLivePreview;
    const res = createMarkdownLivePreview('# Заголовок\n## Підзаголовок з **жирним**');
    expect(res).toEqual("<h1>Заголовок</h1>\\n<h2>Підзаголовок з <strong>жирним</strong></h2>");
  });
});
