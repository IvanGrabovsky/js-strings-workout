import { describe, it, expect } from 'vitest';
import { createPasswordStrengthMeter } from '../src/createPasswordStrengthMeter.js';

describe('4.4: createPasswordStrengthMeter', () => {
  it('test 1', () => {
    const fn = createPasswordStrengthMeter;
    const res = createPasswordStrengthMeter('12345');
    expect(res).toEqual({"score":0,"label":"Слабкий"});
  });
  it('test 2', () => {
    const fn = createPasswordStrengthMeter;
    const res = createPasswordStrengthMeter('Pass1234!');
    expect(res).toEqual({"score":4,"label":"Відмінний"});
  });
});
