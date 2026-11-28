import { describe, it, expect } from 'vitest';
import { createCaseConverterUI } from '../src/createCaseConverterUI.js';

describe('5.15: createCaseConverterUI', () => {
  it('test 1', () => {
    const fn = createCaseConverterUI;
    const res = createCaseConverterUI('hello world', 'camel');
    expect(res).toEqual("helloWorld");
  });
  it('test 2', () => {
    const fn = createCaseConverterUI;
    const res = createCaseConverterUI('helloWorld', 'kebab');
    expect(res).toEqual("hello-world");
  });
});
