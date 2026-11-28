import { describe, it, expect } from 'vitest';
import { generateSlug } from '../src/generateSlug.js';

describe('3.18: generateSlug', () => {
  it('test 1', () => {
    const fn = generateSlug;
    const res = generateSlug('JavaScript & Web Development 2026!');
    expect(res).toEqual("javascript-web-development-2026");
  });
  it('test 2', () => {
    const fn = generateSlug;
    const res = generateSlug('   Модуль 6: Рядки в JS   ');
    expect(res).toEqual("модуль-6-рядки-в-js");
  });
  it('test 3', () => {
    const fn = generateSlug;
    const res = generateSlug('Hello---World!!!');
    expect(res).toEqual("hello-world");
  });
});
