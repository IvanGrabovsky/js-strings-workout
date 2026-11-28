import { describe, it, expect } from 'vitest';
import { demonstrateImmutability } from '../src/demonstrateImmutability.js';

describe('1.5: demonstrateImmutability', () => {
  it('test 1', () => {
    const fn = demonstrateImmutability;
    const res = demonstrateImmutability('hello', 1, 'a');
    expect(res).toEqual("hallo");
  });
  it('test 2', () => {
    const fn = demonstrateImmutability;
    const res = demonstrateImmutability('code', 0, 'm');
    expect(res).toEqual("mode");
  });
  it('test 3', () => {
    const fn = demonstrateImmutability;
    const res = demonstrateImmutability('camp', 3, 'k');
    expect(res).toEqual("camk");
  });
  it('test 4', () => {
    const fn = demonstrateImmutability;
    const res = demonstrateImmutability('test', 10, 'z');
    expect(res).toEqual("test");
  });
});
