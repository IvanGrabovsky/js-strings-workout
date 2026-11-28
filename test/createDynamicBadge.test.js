import { describe, it, expect } from 'vitest';
import { createDynamicBadge } from '../src/createDynamicBadge.js';

describe('4.30: createDynamicBadge', () => {
  it('test 1', () => {
    const fn = createDynamicBadge;
    const res = (() => { const b = createDynamicBadge('success'); return [b.className, b.textContent]; })();
    expect(res).toEqual(["badge badge-success","Успішно"]);
  });
});
