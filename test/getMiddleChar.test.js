import { describe, it, expect } from 'vitest';
import { getMiddleChar } from '../src/getMiddleChar.js';

describe('1.26: getMiddleChar', () => {
  it('test 1', () => {
    const fn = getMiddleChar;
    const res = getMiddleChar('test');
    expect(res).toEqual("es");
  });
  it('test 2', () => {
    const fn = getMiddleChar;
    const res = getMiddleChar('testing');
    expect(res).toEqual("t");
  });
  it('test 3', () => {
    const fn = getMiddleChar;
    const res = getMiddleChar('middle');
    expect(res).toEqual("dd");
  });
  it('test 4', () => {
    const fn = getMiddleChar;
    const res = getMiddleChar('A');
    expect(res).toEqual("A");
  });
  it('test 5', () => {
    const fn = getMiddleChar;
    const res = getMiddleChar('');
    expect(res).toEqual("");
  });
});
