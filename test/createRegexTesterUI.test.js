import { describe, it, expect } from 'vitest';
import { createRegexTesterUI } from '../src/createRegexTesterUI.js';

describe('5.9: createRegexTesterUI', () => {
  it('test 1', () => {
    const fn = createRegexTesterUI;
    const res = createRegexTesterUI('\\d+', 'g', 'Тел: 123 та 456');
    expect(res).toEqual({"isValid":true,"count":2,"matches":["123","456"]});
  });
});
