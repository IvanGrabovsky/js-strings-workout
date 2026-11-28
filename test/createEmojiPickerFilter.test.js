import { describe, it, expect } from 'vitest';
import { createEmojiPickerFilter } from '../src/createEmojiPickerFilter.js';

describe('5.17: createEmojiPickerFilter', () => {
  it('test 1', () => {
    const fn = createEmojiPickerFilter;
    const res = createEmojiPickerFilter([{ emoji: '🔥', keywords: 'fire вогонь' }, { emoji: '⭐', keywords: 'star зірка' }], 'вогонь');
    expect(res).toEqual(["🔥"]);
  });
});
