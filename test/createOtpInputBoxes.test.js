import { describe, it, expect } from 'vitest';
import { createOtpInputBoxes } from '../src/createOtpInputBoxes.js';

describe('4.24: createOtpInputBoxes', () => {
  it('test 1', () => {
    const fn = createOtpInputBoxes;
    const res = (() => { let res = ''; const o = createOtpInputBoxes(3, c => res = c); const inps = o.querySelectorAll('input'); inps[0].value = '1'; inps[1].value = '2'; inps[2].value = '3'; inps[2].dispatchEvent(new Event('input')); return res; })();
    expect(res).toEqual("123");
  });
});
