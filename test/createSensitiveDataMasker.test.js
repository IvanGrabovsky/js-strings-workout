import { describe, it, expect } from 'vitest';
import { createSensitiveDataMasker } from '../src/createSensitiveDataMasker.js';

describe('4.10: createSensitiveDataMasker', () => {
  it('test 1', () => {
    const fn = createSensitiveDataMasker;
    const res = createSensitiveDataMasker('4111222233334444', 4);
    expect(res).toEqual("••••••••••••4444");
  });
  it('test 2', () => {
    const fn = createSensitiveDataMasker;
    const res = createSensitiveDataMasker('secret123', 3);
    expect(res).toEqual("••••••123");
  });
});
