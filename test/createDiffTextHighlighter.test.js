import { describe, it, expect } from 'vitest';
import { createDiffTextHighlighter } from '../src/createDiffTextHighlighter.js';

describe('5.4: createDiffTextHighlighter', () => {
  it('test 1', () => {
    const fn = createDiffTextHighlighter;
    const res = createDiffTextHighlighter(['JS', 'швидкий'], ['JS', 'потужний']);
    expect(res).toEqual([{"word":"JS","status":"same"},{"word":"потужний","status":"changed"}]);
  });
});
