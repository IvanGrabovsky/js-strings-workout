import { describe, it, expect } from 'vitest';
import { createIbanValidatorAndFormatter } from '../src/createIbanValidatorAndFormatter.js';

describe('4.29: createIbanValidatorAndFormatter', () => {
  it('test 1', () => {
    const fn = createIbanValidatorAndFormatter;
    const res = createIbanValidatorAndFormatter('ua213223130000026007233566001');
    expect(res).toEqual({"formatted":"UA21 3223 1300 0002 6007 2335 6600 1","isValid":true});
  });
});
