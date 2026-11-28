import { describe, it, expect } from 'vitest';
import { createCharWordCounter } from '../src/createCharWordCounter.js';

describe('4.5: createCharWordCounter', () => {
  it('test 1', () => {
    const fn = createCharWordCounter;
    const res = createCharWordCounter('Привіт усім друзям!', 50);
    expect(res).toEqual({"chars":19,"words":3,"remaining":31,"isOverLimit":false});
  });
  it('test 2', () => {
    const fn = createCharWordCounter;
    const res = createCharWordCounter('', 100);
    expect(res).toEqual({"chars":0,"words":0,"remaining":100,"isOverLimit":false});
  });
});
