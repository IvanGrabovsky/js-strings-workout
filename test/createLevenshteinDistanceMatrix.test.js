import { describe, it, expect } from 'vitest';
import { createLevenshteinDistanceMatrix } from '../src/createLevenshteinDistanceMatrix.js';

describe('5.21: createLevenshteinDistanceMatrix', () => {
  it('test 1', () => {
    const fn = createLevenshteinDistanceMatrix;
    const res = createLevenshteinDistanceMatrix('кіт', 'кит');
    expect(res).toEqual(1);
  });
  it('test 2', () => {
    const fn = createLevenshteinDistanceMatrix;
    const res = createLevenshteinDistanceMatrix('kitten', 'sitting');
    expect(res).toEqual(3);
  });
});
