import { describe, it, expect } from 'vitest';
import { createMaskedPhoneInput } from '../src/createMaskedPhoneInput.js';

describe('4.2: createMaskedPhoneInput', () => {
  it('test 1', () => {
    const fn = createMaskedPhoneInput;
    const res = createMaskedPhoneInput('0991234567');
    expect(res).toEqual("+38 (099) 123-45-67");
  });
  it('test 2', () => {
    const fn = createMaskedPhoneInput;
    const res = createMaskedPhoneInput('067');
    expect(res).toEqual("+38 (067) ___-__-__");
  });
});
