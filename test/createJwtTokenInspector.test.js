import { describe, it, expect } from 'vitest';
import { createJwtTokenInspector } from '../src/createJwtTokenInspector.js';

describe('5.14: createJwtTokenInspector', () => {
  it('test 1', () => {
    const fn = createJwtTokenInspector;
    const res = createJwtTokenInspector('eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NSJ9.sig').payload.sub;
    expect(res).toEqual("12345");
  });
});
