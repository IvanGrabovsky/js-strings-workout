import { describe, it, expect } from 'vitest';
import { createMiniTemplateEngine } from '../src/createMiniTemplateEngine.js';

describe('5.5: createMiniTemplateEngine', () => {
  it('test 1', () => {
    const fn = createMiniTemplateEngine;
    const res = createMiniTemplateEngine('Привіт, {{name}}! Твій баланс: {{balance}} грн', { name: 'Ольга', balance: 500 });
    expect(res).toEqual("Привіт, Ольга! Твій баланс: 500 грн");
  });
});
