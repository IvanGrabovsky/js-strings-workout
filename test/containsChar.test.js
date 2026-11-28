import { describe, it, expect } from 'vitest';
import { containsChar } from '../src/containsChar.js';

describe('1.15: containsChar', () => {
  it('test 1', () => {
    const fn = containsChar;
    const res = containsChar('Frontend', 'e');
    expect(res).toEqual(true);
  });
  it('test 2', () => {
    const fn = containsChar;
    const res = containsChar('Frontend', 'z');
    expect(res).toEqual(false);
  });
  it('test 3', () => {
    const fn = containsChar;
    const res = containsChar('Frontend', 'E');
    expect(res).toEqual(false);
  });
  it('test 4', () => {
    const fn = containsChar;
    const res = containsChar('', 'a');
    expect(res).toEqual(false);
  });
});
