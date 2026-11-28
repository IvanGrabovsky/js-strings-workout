import { describe, it, expect } from 'vitest';
import { createTruncateWithTooltip } from '../src/createTruncateWithTooltip.js';

describe('4.9: createTruncateWithTooltip', () => {
  it('test 1', () => {
    const fn = createTruncateWithTooltip;
    const res = createTruncateWithTooltip('Сучасний веб-розробник на JavaScript', 15);
    expect(res).toEqual({"display":"Сучасний веб...","full":"Сучасний веб-розробник на JavaScript","isTruncated":true});
  });
  it('test 2', () => {
    const fn = createTruncateWithTooltip;
    const res = createTruncateWithTooltip('Привіт', 10);
    expect(res).toEqual({"display":"Привіт","full":"Привіт","isTruncated":false});
  });
});
