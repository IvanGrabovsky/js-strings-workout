import { describe, it, expect } from 'vitest';
import { concatWithPlus } from '../src/concatWithPlus.js';

describe('2.1: concatWithPlus', () => {
  it('test 1', () => {
    const fn = concatWithPlus;
    const res = concatWithPlus('Hello', 'World');
    expect(res).toEqual("Hello World");
  });
  it('test 2', () => {
    const fn = concatWithPlus;
    const res = concatWithPlus('Frontend', 'Camp', ' - ');
    expect(res).toEqual("Frontend - Camp");
  });
  it('test 3', () => {
    const fn = concatWithPlus;
    const res = concatWithPlus('2026', 'JS', '/');
    expect(res).toEqual("2026/JS");
  });
});
