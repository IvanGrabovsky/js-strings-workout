import { describe, it, expect } from 'vitest';
import { createCaesarCipherUI } from '../src/createCaesarCipherUI.js';

describe('5.32: createCaesarCipherUI', () => {
  it('test 1', () => {
    const fn = createCaesarCipherUI;
    const res = createCaesarCipherUI('abc', 3);
    expect(res).toEqual("def");
  });
  it('test 2', () => {
    const fn = createCaesarCipherUI;
    const res = createCaesarCipherUI('XYZ', 3);
    expect(res).toEqual("ABC");
  });
});
