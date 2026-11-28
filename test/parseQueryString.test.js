import { describe, it, expect } from 'vitest';
import { parseQueryString } from '../src/parseQueryString.js';

describe('3.30: parseQueryString', () => {
  it('test 1', () => {
    const fn = parseQueryString;
    const res = parseQueryString('search=javascript&page=2&sort=desc');
    expect(res).toEqual({"search":"javascript","page":"2","sort":"desc"});
  });
  it('test 2', () => {
    const fn = parseQueryString;
    const res = parseQueryString('?name=Ivan&role=mentor');
    expect(res).toEqual({"name":"Ivan","role":"mentor"});
  });
  it('test 3', () => {
    const fn = parseQueryString;
    const res = parseQueryString('');
    expect(res).toEqual({});
  });
});
