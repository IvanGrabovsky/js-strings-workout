import { describe, it, expect } from 'vitest';
import { createSubtitlesSrtParser } from '../src/createSubtitlesSrtParser.js';

describe('5.23: createSubtitlesSrtParser', () => {
  it('test 1', () => {
    const fn = createSubtitlesSrtParser;
    const res = createSubtitlesSrtParser('1\n00:00:01,000 --> 00:00:02,000\nПривіт!\n\n2\n00:00:03,000 --> 00:00:04,000\nЯк справи?');
    expect(res).toEqual([{"id":1,"time":"00:00:01,000 --> 00:00:02,000","text":"Привіт!"},{"id":2,"time":"00:00:03,000 --> 00:00:04,000","text":"Як справи?"}]);
  });
});
