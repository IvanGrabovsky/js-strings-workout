import { describe, it, expect } from 'vitest';
import { createCodeObfuscatorSimple } from '../src/createCodeObfuscatorSimple.js';

describe('5.37: createCodeObfuscatorSimple', () => {
  it('test 1', () => {
    const fn = createCodeObfuscatorSimple;
    const res = createCodeObfuscatorSimple('let totalCounter = 0; totalCounter++;', ['totalCounter']);
    expect(res).toEqual("let _a = 0; _a++;");
  });
});
