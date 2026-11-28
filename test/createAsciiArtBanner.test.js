import { describe, it, expect } from 'vitest';
import { createAsciiArtBanner } from '../src/createAsciiArtBanner.js';

describe('5.16: createAsciiArtBanner', () => {
  it('test 1', () => {
    const fn = createAsciiArtBanner;
    const res = createAsciiArtBanner('CAMP');
    expect(res).toEqual("+------+\\n| CAMP |\\n+------+");
  });
});
