import { describe, it, expect } from 'vitest';
import { trimTrailingWhitespaces } from '../src/trimTrailingWhitespaces.js';

describe('2.12: trimTrailingWhitespaces', () => {
  it('test 1', () => {
    const fn = trimTrailingWhitespaces;
    const res = trimTrailingWhitespaces('   hello   ');
    expect(res).toEqual("   hello");
  });
  it('test 2', () => {
    const fn = trimTrailingWhitespaces;
    const res = trimTrailingWhitespaces('code   ');
    expect(res).toEqual("code");
  });
});
