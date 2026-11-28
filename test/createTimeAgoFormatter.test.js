import { describe, it, expect } from 'vitest';
import { createTimeAgoFormatter } from '../src/createTimeAgoFormatter.js';

describe('4.19: createTimeAgoFormatter', () => {
  it('test 1', () => {
    const fn = createTimeAgoFormatter;
    const res = createTimeAgoFormatter(45);
    expect(res).toEqual("щойно");
  });
  it('test 2', () => {
    const fn = createTimeAgoFormatter;
    const res = createTimeAgoFormatter(300);
    expect(res).toEqual("5 хв тому");
  });
  it('test 3', () => {
    const fn = createTimeAgoFormatter;
    const res = createTimeAgoFormatter(7200);
    expect(res).toEqual("2 год тому");
  });
});
