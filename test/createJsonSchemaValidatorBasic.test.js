import { describe, it, expect } from 'vitest';
import { createJsonSchemaValidatorBasic } from '../src/createJsonSchemaValidatorBasic.js';

describe('5.35: createJsonSchemaValidatorBasic', () => {
  it('test 1', () => {
    const fn = createJsonSchemaValidatorBasic;
    const res = createJsonSchemaValidatorBasic({ name: 'string', age: 'number' }, { name: 'Тарас', age: 25 });
    expect(res).toEqual({"isValid":true,"errors":[]});
  });
  it('test 2', () => {
    const fn = createJsonSchemaValidatorBasic;
    const res = createJsonSchemaValidatorBasic({ age: 'number' }, { age: '25' }).isValid;
    expect(res).toEqual(false);
  });
});
