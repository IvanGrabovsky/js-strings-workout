import { describe, it, expect } from 'vitest';
import { getFirstAndLastChar } from '../src/getFirstAndLastChar.js';

describe('1.2: getFirstAndLastChar', () => {
  it('test 1', () => {
    const fn = getFirstAndLastChar;
    const res = getFirstAndLastChar('frontend');
    expect(res).toEqual("fd");
  });
  it('test 2', () => {
    const fn = getFirstAndLastChar;
    const res = getFirstAndLastChar('JS');
    expect(res).toEqual("JS");
  });
  it('test 3', () => {
    const fn = getFirstAndLastChar;
    const res = getFirstAndLastChar('A');
    expect(res).toEqual("AA");
  });
  it('test 4', () => {
    const fn = getFirstAndLastChar;
    const res = getFirstAndLastChar('');
    expect(res).toEqual("");
  });
  it('test 5', () => {
    const fn = getFirstAndLastChar;
    const res = getFirstAndLastChar('Київ');
    expect(res).toEqual("Кв");
  });
});
