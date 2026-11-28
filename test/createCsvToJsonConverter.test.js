import { describe, it, expect } from 'vitest';
import { createCsvToJsonConverter } from '../src/createCsvToJsonConverter.js';

describe('5.11: createCsvToJsonConverter', () => {
  it('test 1', () => {
    const fn = createCsvToJsonConverter;
    const res = createCsvToJsonConverter('name,age\nІван,25\nМарія,22');
    expect(res).toEqual([{"name":"Іван","age":"25"},{"name":"Марія","age":"22"}]);
  });
});
