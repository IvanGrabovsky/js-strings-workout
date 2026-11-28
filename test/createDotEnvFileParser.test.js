import { describe, it, expect } from 'vitest';
import { createDotEnvFileParser } from '../src/createDotEnvFileParser.js';

describe('5.27: createDotEnvFileParser', () => {
  it('test 1', () => {
    const fn = createDotEnvFileParser;
    const res = createDotEnvFileParser('PORT=3000\n# коментар\nDB_HOST="localhost"');
    expect(res).toEqual({"PORT":"3000","DB_HOST":"localhost"});
  });
});
