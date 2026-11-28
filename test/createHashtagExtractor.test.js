import { describe, it, expect } from 'vitest';
import { createHashtagExtractor } from '../src/createHashtagExtractor.js';

describe('4.18: createHashtagExtractor', () => {
  it('test 1', () => {
    const fn = createHashtagExtractor;
    const res = createHashtagExtractor('Вивчаємо #JavaScript та #Frontend, це крутий #javascript курс!');
    expect(res).toEqual(["javascript","frontend"]);
  });
});
