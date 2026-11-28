import { describe, it, expect } from 'vitest';
import { buildQueryString } from '../src/buildQueryString.js';

describe('3.31: buildQueryString', () => {
  it('test 1', () => {
    const fn = buildQueryString;
    const res = buildQueryString({ search: 'js', page: 1 });
    expect(res).toEqual("search=js&page=1");
  });
  it('test 2', () => {
    const fn = buildQueryString;
    const res = buildQueryString({ tag: 'frontend camp', year: 2026 });
    expect(res).toEqual("tag=frontend%20camp&year=2026");
  });
  it('test 3', () => {
    const fn = buildQueryString;
    const res = buildQueryString({});
    expect(res).toEqual("");
  });
});
