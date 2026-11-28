import { describe, it, expect } from 'vitest';
import { createTagInput } from '../src/createTagInput.js';

describe('4.6: createTagInput', () => {
  it('test 1', () => {
    const fn = createTagInput;
    const res = createTagInput('JS, React, js, NODE, React, css');
    expect(res).toEqual(["js","react","node","css"]);
  });
});
