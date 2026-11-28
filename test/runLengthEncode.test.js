import { describe, it, expect } from 'vitest';
import { runLengthEncode } from '../src/runLengthEncode.js';

describe('3.28: runLengthEncode', () => {
  it('test 1', () => {
    const fn = runLengthEncode;
    const res = runLengthEncode('aaabbc');
    expect(res).toEqual("a3b2c1");
  });
  it('test 2', () => {
    const fn = runLengthEncode;
    const res = runLengthEncode('wwwwww');
    expect(res).toEqual("w6");
  });
  it('test 3', () => {
    const fn = runLengthEncode;
    const res = runLengthEncode('abc');
    expect(res).toEqual("a1b1c1");
  });
  it('test 4', () => {
    const fn = runLengthEncode;
    const res = runLengthEncode('');
    expect(res).toEqual("");
  });
});
