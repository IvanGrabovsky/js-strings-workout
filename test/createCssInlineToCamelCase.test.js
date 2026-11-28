import { describe, it, expect } from 'vitest';
import { createCssInlineToCamelCase } from '../src/createCssInlineToCamelCase.js';

describe('5.6: createCssInlineToCamelCase', () => {
  it('test 1', () => {
    const fn = createCssInlineToCamelCase;
    const res = createCssInlineToCamelCase('background-color: #000; font-size: 14px');
    expect(res).toEqual({"backgroundColor":"#000","fontSize":"14px"});
  });
});
