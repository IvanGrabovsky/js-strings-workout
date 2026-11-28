import { describe, it, expect } from 'vitest';
import { fromCodePointList } from '../src/fromCodePointList.js';

describe('1.12: fromCodePointList', () => {
  it('test 1', () => {
    const fn = fromCodePointList;
    const res = fromCodePointList([128640, 10024]);
    expect(res).toEqual("🚀✨");
  });
  it('test 2', () => {
    const fn = fromCodePointList;
    const res = fromCodePointList([65, 66]);
    expect(res).toEqual("AB");
  });
  it('test 3', () => {
    const fn = fromCodePointList;
    const res = fromCodePointList([]);
    expect(res).toEqual("");
  });
});
