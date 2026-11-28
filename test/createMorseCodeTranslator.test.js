import { describe, it, expect } from 'vitest';
import { createMorseCodeTranslator } from '../src/createMorseCodeTranslator.js';

describe('4.28: createMorseCodeTranslator', () => {
  it('test 1', () => {
    const fn = createMorseCodeTranslator;
    const res = createMorseCodeTranslator('SOS');
    expect(res).toEqual("... --- ...");
  });
  it('test 2', () => {
    const fn = createMorseCodeTranslator;
    const res = createMorseCodeTranslator('HI');
    expect(res).toEqual(".... ..");
  });
});
