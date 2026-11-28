import { describe, it, expect } from 'vitest';
import { createTypingSpeedTestEngine } from '../src/createTypingSpeedTestEngine.js';

describe('5.20: createTypingSpeedTestEngine', () => {
  it('test 1', () => {
    const fn = createTypingSpeedTestEngine;
    const res = createTypingSpeedTestEngine('hello', 'helo');
    expect(res).toEqual(60);
  });
  it('test 2', () => {
    const fn = createTypingSpeedTestEngine;
    const res = createTypingSpeedTestEngine('react', 'react');
    expect(res).toEqual(100);
  });
});
