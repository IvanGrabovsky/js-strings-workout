import { describe, it, expect } from 'vitest';
import { toSnakeCase } from '../src/toSnakeCase.js';

describe('3.23: toSnakeCase', () => {
  it('test 1', () => {
    const fn = toSnakeCase;
    const res = toSnakeCase('totalUserCount');
    expect(res).toEqual("total_user_count");
  });
  it('test 2', () => {
    const fn = toSnakeCase;
    const res = toSnakeCase('firstName');
    expect(res).toEqual("first_name");
  });
});
