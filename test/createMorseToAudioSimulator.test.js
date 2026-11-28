import { describe, it, expect } from 'vitest';
import { createMorseToAudioSimulator } from '../src/createMorseToAudioSimulator.js';

describe('5.33: createMorseToAudioSimulator', () => {
  it('test 1', () => {
    const fn = createMorseToAudioSimulator;
    const res = createMorseToAudioSimulator('... --- ...');
    expect(res).toEqual([100,100,100,300,300,300,100,100,100]);
  });
});
