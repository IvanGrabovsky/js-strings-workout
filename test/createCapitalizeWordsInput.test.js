import { describe, it, expect } from 'vitest';
import { createCapitalizeWordsInput } from '../src/createCapitalizeWordsInput.js';

describe('4.16: createCapitalizeWordsInput', () => {
  it('test 1', () => {
    const fn = createCapitalizeWordsInput;
    const res = createCapitalizeWordsInput('тАРАС шЕВЧЕНКО');
    expect(res).toEqual("Тарас Шевченко");
  });
  it('test 2', () => {
    const fn = createCapitalizeWordsInput;
    const res = createCapitalizeWordsInput('  john   DOE  ');
    expect(res).toEqual("John Doe");
  });
});
