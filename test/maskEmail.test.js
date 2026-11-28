import { describe, it, expect } from 'vitest';
import { maskEmail } from '../src/maskEmail.js';

describe('3.16: maskEmail', () => {
  it('test 1', () => {
    const fn = maskEmail;
    const res = maskEmail('alexander@example.com');
    expect(res).toEqual("a***r@example.com");
  });
  it('test 2', () => {
    const fn = maskEmail;
    const res = maskEmail('ivan.grabovsky@gmail.com');
    expect(res).toEqual("i***y@gmail.com");
  });
  it('test 3', () => {
    const fn = maskEmail;
    const res = maskEmail('me@domain.org');
    expect(res).toEqual("***@domain.org");
  });
});
