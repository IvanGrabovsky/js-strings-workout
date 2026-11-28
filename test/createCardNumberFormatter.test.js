import { describe, it, expect } from 'vitest';
import { createCardNumberFormatter } from '../src/createCardNumberFormatter.js';

describe('4.8: createCardNumberFormatter', () => {
  it('test 1', () => {
    const fn = createCardNumberFormatter;
    const res = createCardNumberFormatter('4111222233334444');
    expect(res).toEqual({"formatted":"4111 2222 3333 4444","brand":"visa"});
  });
  it('test 2', () => {
    const fn = createCardNumberFormatter;
    const res = createCardNumberFormatter('53754141');
    expect(res).toEqual({"formatted":"5375 4141","brand":"mastercard"});
  });
});
