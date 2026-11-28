import { describe, it, expect } from 'vitest';
import { createSemanticVersionComparator } from '../src/createSemanticVersionComparator.js';

describe('5.26: createSemanticVersionComparator', () => {
  it('test 1', () => {
    const fn = createSemanticVersionComparator;
    const res = createSemanticVersionComparator('1.10.0', '1.2.0');
    expect(res).toEqual(1);
  });
  it('test 2', () => {
    const fn = createSemanticVersionComparator;
    const res = createSemanticVersionComparator('2.0.0', '2.0.0');
    expect(res).toEqual(0);
  });
  it('test 3', () => {
    const fn = createSemanticVersionComparator;
    const res = createSemanticVersionComparator('1.0.5', '1.0.9');
    expect(res).toEqual(-1);
  });
});
