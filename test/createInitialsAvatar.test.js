import { describe, it, expect } from 'vitest';
import { createInitialsAvatar } from '../src/createInitialsAvatar.js';

describe('4.26: createInitialsAvatar', () => {
  it('test 1', () => {
    const fn = createInitialsAvatar;
    const res = createInitialsAvatar('Іван Грабовський');
    expect(res).toEqual("ІГ");
  });
  it('test 2', () => {
    const fn = createInitialsAvatar;
    const res = createInitialsAvatar('admin');
    expect(res).toEqual("A");
  });
});
