import { describe, it, expect } from 'vitest';
import { toUpperCaseSafe } from '../src/toUpperCaseSafe.js';

describe('2.5: toUpperCaseSafe', () => {
  it('test 1', () => {
    const fn = toUpperCaseSafe;
    const res = toUpperCaseSafe('javascript');
    expect(res).toEqual("JAVASCRIPT");
  });
  it('test 2', () => {
    const fn = toUpperCaseSafe;
    const res = toUpperCaseSafe('Київ');
    expect(res).toEqual("КИЇВ");
  });
  it('test 3', () => {
    const fn = toUpperCaseSafe;
    const res = toUpperCaseSafe(null);
    expect(res).toEqual("");
  });
  it('test 4', () => {
    const fn = toUpperCaseSafe;
    const res = toUpperCaseSafe(undefined);
    expect(res).toEqual("");
  });
});
