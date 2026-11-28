import { describe, it, expect } from 'vitest';
import { createChangelogParser } from '../src/createChangelogParser.js';

describe('5.22: createChangelogParser', () => {
  it('test 1', () => {
    const fn = createChangelogParser;
    const res = createChangelogParser('## [1.0.0] - 2026-01-01\nПерший випуск\n## [1.1.0] - 2026-02-15');
    expect(res).toEqual([{"version":"1.0.0","date":"2026-01-01"},{"version":"1.1.0","date":"2026-02-15"}]);
  });
});
