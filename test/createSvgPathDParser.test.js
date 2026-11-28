import { describe, it, expect } from 'vitest';
import { createSvgPathDParser } from '../src/createSvgPathDParser.js';

describe('5.24: createSvgPathDParser', () => {
  it('test 1', () => {
    const fn = createSvgPathDParser;
    const res = createSvgPathDParser('M 10 20 L 30 40 Z');
    expect(res).toEqual([{"command":"M","args":[10,20]},{"command":"L","args":[30,40]},{"command":"Z","args":[]}]);
  });
});
