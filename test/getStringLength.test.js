import { describe, it, expect } from 'vitest';
import { getStringLength } from '../src/getStringLength.js';

describe('1.1: getStringLength', () => {
  it('test 1', () => {
    const fn = getStringLength;
    const res = getStringLength('hello');
    expect(res).toEqual(5);
  });
  it('test 2', () => {
    const fn = getStringLength;
    const res = getStringLength('');
    expect(res).toEqual(0);
  });
  it('test 3', () => {
    const fn = getStringLength;
    const res = getStringLength('JavaScript');
    expect(res).toEqual(10);
  });
  it('test 4', () => {
    const fn = getStringLength;
    const res = getStringLength('Слава Україні!');
    expect(res).toEqual(14);
  });
  it('test 5', () => {
    const fn = getStringLength;
    const res = getStringLength(null);
    expect(res).toEqual(0);
  });
  it('test 6', () => {
    const fn = getStringLength;
    const res = getStringLength(12345);
    expect(res).toEqual(0);
  });
});
