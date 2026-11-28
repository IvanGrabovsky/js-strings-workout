import { describe, it, expect } from 'vitest';
import { createYamlKeyValueParser } from '../src/createYamlKeyValueParser.js';

describe('5.28: createYamlKeyValueParser', () => {
  it('test 1', () => {
    const fn = createYamlKeyValueParser;
    const res = createYamlKeyValueParser('title: Frontend\nlevel: Advanced');
    expect(res).toEqual({"title":"Frontend","level":"Advanced"});
  });
});
