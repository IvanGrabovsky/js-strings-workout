import { describe, it, expect } from 'vitest';
import { createReadingTimeEstimator } from '../src/createReadingTimeEstimator.js';

describe('4.21: createReadingTimeEstimator', () => {
  it('test 1', () => {
    const fn = createReadingTimeEstimator;
    const res = createReadingTimeEstimator('Короткий текст на три слова');
    expect(res).toEqual("1 хв читання");
  });
});
