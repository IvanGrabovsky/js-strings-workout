import { describe, it, expect } from 'vitest';
import { createAutoExpandingTextarea } from '../src/createAutoExpandingTextarea.js';

describe('4.14: createAutoExpandingTextarea', () => {
  it('test 1', () => {
    const fn = createAutoExpandingTextarea;
    const res = (() => { const ta = createAutoExpandingTextarea(80); return [ta.style.height, ta.className]; })();
    expect(res).toEqual(["80px","auto-expand"]);
  });
});
