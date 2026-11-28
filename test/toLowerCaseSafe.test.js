import { describe, it, expect } from 'vitest';
import { toLowerCaseSafe } from '../src/toLowerCaseSafe.js';

describe('2.6: toLowerCaseSafe', () => {
  it('test 1', () => {
    const fn = toLowerCaseSafe;
    const res = toLowerCaseSafe('REACT');
    expect(res).toEqual("react");
  });
  it('test 2', () => {
    const fn = toLowerCaseSafe;
    const res = toLowerCaseSafe('ЛЬВІВ');
    expect(res).toEqual("львів");
  });
  it('test 3', () => {
    const fn = toLowerCaseSafe;
    const res = toLowerCaseSafe(123);
    expect(res).toEqual("");
  });
});
