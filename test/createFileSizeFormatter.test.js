import { describe, it, expect } from 'vitest';
import { createFileSizeFormatter } from '../src/createFileSizeFormatter.js';

describe('4.20: createFileSizeFormatter', () => {
  it('test 1', () => {
    const fn = createFileSizeFormatter;
    const res = createFileSizeFormatter(1024);
    expect(res).toEqual("1 KB");
  });
  it('test 2', () => {
    const fn = createFileSizeFormatter;
    const res = createFileSizeFormatter(1572864);
    expect(res).toEqual("1.5 MB");
  });
});
