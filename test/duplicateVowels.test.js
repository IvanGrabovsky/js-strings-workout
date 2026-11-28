import { describe, it, expect } from 'vitest';
import { duplicateVowels } from '../src/duplicateVowels.js';

describe('2.29: duplicateVowels', () => {
  it('test 1', () => {
    const fn = duplicateVowels;
    const res = duplicateVowels('hello');
    expect(res).toEqual("heelloo");
  });
  it('test 2', () => {
    const fn = duplicateVowels;
    const res = duplicateVowels('Київ');
    expect(res).toEqual("Кииїїв");
  });
  it('test 3', () => {
    const fn = duplicateVowels;
    const res = duplicateVowels('sky');
    expect(res).toEqual("sky");
  });
});
