import { describe, it, expect } from 'vitest';
import { getRealCharacterCount } from '../src/getRealCharacterCount.js';

describe('1.14: getRealCharacterCount', () => {
  it('test 1', () => {
    const fn = getRealCharacterCount;
    const res = getRealCharacterCount('🚀🔥');
    expect(res).toEqual(2);
  });
  it('test 2', () => {
    const fn = getRealCharacterCount;
    const res = getRealCharacterCount('JavaScript');
    expect(res).toEqual(10);
  });
  it('test 3', () => {
    const fn = getRealCharacterCount;
    const res = getRealCharacterCount('Привіт 👋');
    expect(res).toEqual(8);
  });
  it('test 4', () => {
    const fn = getRealCharacterCount;
    const res = getRealCharacterCount('');
    expect(res).toEqual(0);
  });
});
