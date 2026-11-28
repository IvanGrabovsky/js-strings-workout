import { describe, it, expect } from 'vitest';
import { createAccordionSearchHighlighter } from '../src/createAccordionSearchHighlighter.js';

describe('4.23: createAccordionSearchHighlighter', () => {
  it('test 1', () => {
    const fn = createAccordionSearchHighlighter;
    const res = createAccordionSearchHighlighter([{ title: 'Питання 1', content: 'Оплата банківською карткою' }], 'картка')[0].isOpen;
    expect(res).toEqual(true);
  });
});
