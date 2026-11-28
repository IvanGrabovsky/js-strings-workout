import { describe, it, expect } from 'vitest';
import { createHexToRgbaConverter } from '../src/createHexToRgbaConverter.js';

describe('4.35: createHexToRgbaConverter', () => {
  it('test 1', () => {
    const fn = createHexToRgbaConverter;
    const res = createHexToRgbaConverter('#3ecf8e', 0.5);
    expect(res).toEqual("rgba(62, 207, 142, 0.5)");
  });
});
