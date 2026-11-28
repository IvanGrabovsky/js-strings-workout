import { describe, it, expect } from 'vitest';
import { buildUserGreeting } from '../src/buildUserGreeting.js';

describe('2.3: buildUserGreeting', () => {
  it('test 1', () => {
    const fn = buildUserGreeting;
    const res = buildUserGreeting('Олена', 22, 'Київ');
    expect(res).toEqual("Привіт, мене звати Олена, мені 22 р., і я з міста Київ.");
  });
  it('test 2', () => {
    const fn = buildUserGreeting;
    const res = buildUserGreeting('Тарас', 28, 'Львів');
    expect(res).toEqual("Привіт, мене звати Тарас, мені 28 р., і я з міста Львів.");
  });
});
