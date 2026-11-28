import { describe, it, expect } from 'vitest';
import { truncateStringWithEllipsis } from '../src/truncateStringWithEllipsis.js';

describe('2.26: truncateStringWithEllipsis', () => {
  it('test 1', () => {
    const fn = truncateStringWithEllipsis;
    const res = truncateStringWithEllipsis('JavaScript is awesome', 14);
    expect(res).toEqual("JavaScript ...");
  });
  it('test 2', () => {
    const fn = truncateStringWithEllipsis;
    const res = truncateStringWithEllipsis('Short', 10);
    expect(res).toEqual("Short");
  });
  it('test 3', () => {
    const fn = truncateStringWithEllipsis;
    const res = truncateStringWithEllipsis('ExactLength', 11);
    expect(res).toEqual("ExactLength");
  });
  it('test 4', () => {
    const fn = truncateStringWithEllipsis;
    const res = truncateStringWithEllipsis('Long text', 3);
    expect(res).toEqual("Lon");
  });
});
