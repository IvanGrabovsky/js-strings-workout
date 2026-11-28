import { describe, it, expect } from 'vitest';
import { createMultilineCommentBox } from '../src/createMultilineCommentBox.js';

describe('4.31: createMultilineCommentBox', () => {
  it('test 1', () => {
    const fn = createMultilineCommentBox;
    const res = (() => { let sent = ''; const box = createMultilineCommentBox(t => sent = t); box.value = 'Чудовий урок!'; box.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', ctrlKey: true })); return [sent, box.value]; })();
    expect(res).toEqual(["Чудовий урок!",""]);
  });
});
