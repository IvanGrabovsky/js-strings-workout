import { describe, it, expect } from 'vitest';
import { runLengthDecode } from '../src/runLengthDecode.js';

describe('3.29: runLengthDecode', () => {
  it('test 1', () => {
    const fn = runLengthDecode;
    const res = runLengthDecode('a3b2c1');
    expect(res).toEqual("aaabbc");
  });
  it('test 2', () => {
    const fn = runLengthDecode;
    const res = runLengthDecode('w6');
    expect(res).toEqual("wwwwww");
  });
  it('test 3', () => {
    const fn = runLengthDecode;
    const res = runLengthDecode('x1y1z1');
    expect(res).toEqual("xyz");
  });
});
