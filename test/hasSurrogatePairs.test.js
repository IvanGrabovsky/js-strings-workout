import { describe, it, expect } from 'vitest';
import { hasSurrogatePairs } from '../src/hasSurrogatePairs.js';

describe('1.13: hasSurrogatePairs', () => {
  it('test 1', () => {
    const fn = hasSurrogatePairs;
    const res = hasSurrogatePairs('Hello 🚀 world');
    expect(res).toEqual(true);
  });
  it('test 2', () => {
    const fn = hasSurrogatePairs;
    const res = hasSurrogatePairs('Just standard text');
    expect(res).toEqual(false);
  });
  it('test 3', () => {
    const fn = hasSurrogatePairs;
    const res = hasSurrogatePairs('Привіт!');
    expect(res).toEqual(false);
  });
  it('test 4', () => {
    const fn = hasSurrogatePairs;
    const res = hasSurrogatePairs('🔥');
    expect(res).toEqual(true);
  });
});
