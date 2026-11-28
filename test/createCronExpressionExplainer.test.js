import { describe, it, expect } from 'vitest';
import { createCronExpressionExplainer } from '../src/createCronExpressionExplainer.js';

describe('5.25: createCronExpressionExplainer', () => {
  it('test 1', () => {
    const fn = createCronExpressionExplainer;
    const res = createCronExpressionExplainer('* * * * *');
    expect(res).toEqual("Щохвилини");
  });
  it('test 2', () => {
    const fn = createCronExpressionExplainer;
    const res = createCronExpressionExplainer('*/15 * * * *');
    expect(res).toEqual("Кожні 15 хвилин");
  });
});
