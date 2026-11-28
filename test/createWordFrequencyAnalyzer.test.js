import { describe, it, expect } from 'vitest';
import { createWordFrequencyAnalyzer } from '../src/createWordFrequencyAnalyzer.js';

describe('5.30: createWordFrequencyAnalyzer', () => {
  it('test 1', () => {
    const fn = createWordFrequencyAnalyzer;
    const res = createWordFrequencyAnalyzer('Київ — столиця. Київ прекрасний!');
    expect(res).toEqual({"київ":2,"столиця":1,"прекрасний":1});
  });
});
