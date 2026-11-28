import { describe, it, expect } from 'vitest';
import { createBase64EncoderDecoderUI } from '../src/createBase64EncoderDecoderUI.js';

describe('5.10: createBase64EncoderDecoderUI', () => {
  it('test 1', () => {
    const fn = createBase64EncoderDecoderUI;
    const res = createBase64EncoderDecoderUI('Київ', true);
    expect(res).toEqual("0JrQuNGX0LI=");
  });
  it('test 2', () => {
    const fn = createBase64EncoderDecoderUI;
    const res = createBase64EncoderDecoderUI('0JrQuNGX0LI=', false);
    expect(res).toEqual("Київ");
  });
});
