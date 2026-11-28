import { describe, it, expect } from 'vitest';
import { createLoremIpsumGenerator } from '../src/createLoremIpsumGenerator.js';

describe('5.18: createLoremIpsumGenerator', () => {
  it('test 1', () => {
    const fn = createLoremIpsumGenerator;
    const res = createLoremIpsumGenerator(4);
    expect(res).toEqual("Lorem ipsum dolor sit.");
  });
});
