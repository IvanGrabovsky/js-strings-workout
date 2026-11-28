import { describe, it, expect } from 'vitest';
import { checkEndsWith } from '../src/checkEndsWith.js';

describe('3.3: checkEndsWith', () => {
  it('test 1', () => {
    const fn = checkEndsWith;
    const res = checkEndsWith('index.html', '.html');
    expect(res).toEqual(true);
  });
  it('test 2', () => {
    const fn = checkEndsWith;
    const res = checkEndsWith('style.css', '.js');
    expect(res).toEqual(false);
  });
  it('test 3', () => {
    const fn = checkEndsWith;
    const res = checkEndsWith('script.min.js', '.js');
    expect(res).toEqual(true);
  });
});
