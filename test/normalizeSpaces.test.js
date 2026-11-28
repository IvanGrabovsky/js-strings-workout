import { describe, it, expect } from 'vitest';
import { normalizeSpaces } from '../src/normalizeSpaces.js';

describe('2.25: normalizeSpaces', () => {
  it('test 1', () => {
    const fn = normalizeSpaces;
    const res = normalizeSpaces('   This    is    a     test   ');
    expect(res).toEqual("This is a test");
  });
  it('test 2', () => {
    const fn = normalizeSpaces;
    const res = normalizeSpaces('Hello\n\t  World');
    expect(res).toEqual("Hello World");
  });
  it('test 3', () => {
    const fn = normalizeSpaces;
    const res = normalizeSpaces('OneWord');
    expect(res).toEqual("OneWord");
  });
});
