import { describe, it, expect } from 'vitest';
import { createCopyableCodeSnippet } from '../src/createCopyableCodeSnippet.js';

describe('4.11: createCopyableCodeSnippet', () => {
  it('test 1', () => {
    const fn = createCopyableCodeSnippet;
    const res = (() => { const snip = createCopyableCodeSnippet('const x = 10;'); snip.querySelector('button').click(); return [snip.querySelector('code').textContent, snip.querySelector('button').textContent]; })();
    expect(res).toEqual(["const x = 10;","Скопійовано!"]);
  });
});
