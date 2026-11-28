import { describe, it, expect } from 'vitest';
import { sliceVsSubstringComparison } from '../src/sliceVsSubstringComparison.js';

describe('3.7: sliceVsSubstringComparison', () => {
  it('test 1', () => {
    const fn = sliceVsSubstringComparison;
    const res = sliceVsSubstringComparison('JavaScript', 0, 4);
    expect(res).toEqual({"sliceRes":"Java","substringRes":"Java","areEqual":true});
  });
  it('test 2', () => {
    const fn = sliceVsSubstringComparison;
    const res = sliceVsSubstringComparison('JavaScript', 4, 0);
    expect(res).toEqual({"sliceRes":"","substringRes":"Java","areEqual":false});
  });
});
