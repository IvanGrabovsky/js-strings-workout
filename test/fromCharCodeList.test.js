import { describe, it, expect } from 'vitest';
import { fromCharCodeList } from '../src/fromCharCodeList.js';

describe('1.11: fromCharCodeList', () => {
  it('test 1', () => {
    const fn = fromCharCodeList;
    const res = fromCharCodeList([74, 83]);
    expect(res).toEqual("JS");
  });
  it('test 2', () => {
    const fn = fromCharCodeList;
    const res = fromCharCodeList([72, 101, 108, 108, 111]);
    expect(res).toEqual("Hello");
  });
  it('test 3', () => {
    const fn = fromCharCodeList;
    const res = fromCharCodeList([]);
    expect(res).toEqual("");
  });
  it('test 4', () => {
    const fn = fromCharCodeList;
    const res = fromCharCodeList([65, 66, 67]);
    expect(res).toEqual("ABC");
  });
});
