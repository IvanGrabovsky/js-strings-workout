import { describe, it, expect } from 'vitest';
import { isCharAtIndexLetter } from '../src/isCharAtIndexLetter.js';

describe('1.23: isCharAtIndexLetter', () => {
  it('test 1', () => {
    const fn = isCharAtIndexLetter;
    const res = isCharAtIndexLetter('Hello 123', 0);
    expect(res).toEqual(true);
  });
  it('test 2', () => {
    const fn = isCharAtIndexLetter;
    const res = isCharAtIndexLetter('Hello 123', 5);
    expect(res).toEqual(false);
  });
  it('test 3', () => {
    const fn = isCharAtIndexLetter;
    const res = isCharAtIndexLetter('Hello 123', 6);
    expect(res).toEqual(false);
  });
  it('test 4', () => {
    const fn = isCharAtIndexLetter;
    const res = isCharAtIndexLetter('Київ!', 3);
    expect(res).toEqual(true);
  });
  it('test 5', () => {
    const fn = isCharAtIndexLetter;
    const res = isCharAtIndexLetter('Київ!', 4);
    expect(res).toEqual(false);
  });
});
