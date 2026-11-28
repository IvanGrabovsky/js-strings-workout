import { describe, it, expect } from 'vitest';
import { createJsTokenizer } from '../src/createJsTokenizer.js';

describe('5.7: createJsTokenizer', () => {
  it('test 1', () => {
    const fn = createJsTokenizer;
    const res = createJsTokenizer('const x = 42;');
    expect(res).toEqual([{"type":"keyword","value":"const"},{"type":"symbol","value":"="},{"type":"number","value":"42"},{"type":"symbol","value":";"}]);
  });
});
