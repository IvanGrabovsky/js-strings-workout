import { describe, it, expect } from 'vitest';
import { capitalizeFirstLetter } from '../src/capitalizeFirstLetter.js';

describe('2.7: capitalizeFirstLetter', () => {
  it('test 1', () => {
    const fn = capitalizeFirstLetter;
    const res = capitalizeFirstLetter('developer');
    expect(res).toEqual("Developer");
  });
  it('test 2', () => {
    const fn = capitalizeFirstLetter;
    const res = capitalizeFirstLetter('javascript');
    expect(res).toEqual("Javascript");
  });
  it('test 3', () => {
    const fn = capitalizeFirstLetter;
    const res = capitalizeFirstLetter('a');
    expect(res).toEqual("A");
  });
  it('test 4', () => {
    const fn = capitalizeFirstLetter;
    const res = capitalizeFirstLetter('');
    expect(res).toEqual("");
  });
});
