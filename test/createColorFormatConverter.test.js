import { describe, it, expect } from 'vitest';
import { createColorFormatConverter } from '../src/createColorFormatConverter.js';

describe('5.29: createColorFormatConverter', () => {
  it('test 1', () => {
    const fn = createColorFormatConverter;
    const res = createColorFormatConverter('rgb(62, 207, 142)');
    expect(res).toEqual("#3ecf8e");
  });
});
