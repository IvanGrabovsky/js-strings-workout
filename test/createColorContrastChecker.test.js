import { describe, it, expect } from 'vitest';
import { createColorContrastChecker } from '../src/createColorContrastChecker.js';

describe('4.34: createColorContrastChecker', () => {
  it('test 1', () => {
    const fn = createColorContrastChecker;
    const res = createColorContrastChecker('#3ecf8e');
    expect(res).toEqual(true);
  });
  it('test 2', () => {
    const fn = createColorContrastChecker;
    const res = createColorContrastChecker('3ecf8e');
    expect(res).toEqual(false);
  });
});
