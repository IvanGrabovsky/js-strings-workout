import { describe, it, expect } from 'vitest';
import { isStringObject } from '../src/isStringObject.js';

describe('1.7: isStringObject', () => {
  it('test 1', () => {
    const fn = isStringObject;
    const res = isStringObject(new String('test'));
    expect(res).toEqual(true);
  });
  it('test 2', () => {
    const fn = isStringObject;
    const res = isStringObject('test');
    expect(res).toEqual(false);
  });
  it('test 3', () => {
    const fn = isStringObject;
    const res = isStringObject(123);
    expect(res).toEqual(false);
  });
  it('test 4', () => {
    const fn = isStringObject;
    const res = isStringObject({});
    expect(res).toEqual(false);
  });
  it('test 5', () => {
    const fn = isStringObject;
    const res = isStringObject(null);
    expect(res).toEqual(false);
  });
});
