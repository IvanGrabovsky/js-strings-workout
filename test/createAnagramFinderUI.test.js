import { describe, it, expect } from 'vitest';
import { createAnagramFinderUI } from '../src/createAnagramFinderUI.js';

describe('5.31: createAnagramFinderUI', () => {
  it('test 1', () => {
    const fn = createAnagramFinderUI;
    const res = createAnagramFinderUI('літо', ['тіло', 'стіл', 'літо', 'кіт']);
    expect(res).toEqual(["тіло"]);
  });
});
