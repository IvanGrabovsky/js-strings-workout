import { describe, it, expect } from 'vitest';
import { toTitleCaseString } from '../src/toTitleCaseString.js';

describe('3.20: toTitleCaseString', () => {
  it('test 1', () => {
    const fn = toTitleCaseString;
    const res = toTitleCaseString('wELcOmE tO jAvAsCrIpT');
    expect(res).toEqual("Welcome To Javascript");
  });
  it('test 2', () => {
    const fn = toTitleCaseString;
    const res = toTitleCaseString('frontend camp 2026');
    expect(res).toEqual("Frontend Camp 2026");
  });
  it('test 3', () => {
    const fn = toTitleCaseString;
    const res = toTitleCaseString('київ столиця україни');
    expect(res).toEqual("Київ Столиця України");
  });
});
