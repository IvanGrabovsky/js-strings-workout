import { describe, it, expect } from 'vitest';
import { isStringPrimitive } from '../src/isStringPrimitive.js';

describe('1.6: isStringPrimitive', () => {
  it('test 1', () => {
    const fn = isStringPrimitive;
    const res = isStringPrimitive('hello');
    expect(res).toEqual(true);
  });
  it('test 2', () => {
    const fn = isStringPrimitive;
    const res = isStringPrimitive('');
    expect(res).toEqual(true);
  });
  it('test 3', () => {
    const fn = isStringPrimitive;
    const res = isStringPrimitive(new String('text'));
    expect(res).toEqual(false);
  });
  it('test 4', () => {
    const fn = isStringPrimitive;
    const res = isStringPrimitive(123);
    expect(res).toEqual(false);
  });
  it('test 5', () => {
    const fn = isStringPrimitive;
    const res = isStringPrimitive(null);
    expect(res).toEqual(false);
  });
  it('test 6', () => {
    const fn = isStringPrimitive;
    const res = isStringPrimitive(undefined);
    expect(res).toEqual(false);
  });
});
