import { describe, it, expect } from 'vitest';
import { createMarkdownTableGenerator } from '../src/createMarkdownTableGenerator.js';

describe('5.34: createMarkdownTableGenerator', () => {
  it('test 1', () => {
    const fn = createMarkdownTableGenerator;
    const res = createMarkdownTableGenerator(['A', 'B'], [['1', '2']]);
    expect(res).toEqual("| A | B |\\n| --- | --- |\\n| 1 | 2 |");
  });
});
