import { describe, it, expect } from 'vitest';
import { createStringSimilarityVisualizer } from '../src/createStringSimilarityVisualizer.js';

describe('4.32: createStringSimilarityVisualizer', () => {
  it('test 1', () => {
    const fn = createStringSimilarityVisualizer;
    const res = createStringSimilarityVisualizer('JavaScript', 'Java');
    expect(res).toEqual(40);
  });
  it('test 2', () => {
    const fn = createStringSimilarityVisualizer;
    const res = createStringSimilarityVisualizer('тест', 'тест');
    expect(res).toEqual(100);
  });
});
