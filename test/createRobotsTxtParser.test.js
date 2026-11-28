import { describe, it, expect } from 'vitest';
import { createRobotsTxtParser } from '../src/createRobotsTxtParser.js';

describe('4.36: createRobotsTxtParser', () => {
  it('test 1', () => {
    const fn = createRobotsTxtParser;
    const res = createRobotsTxtParser('User-agent: *\nDisallow: /admin\n# коментар\nAllow: /');
    expect(res).toEqual([{"directive":"User-agent","path":"*"},{"directive":"Disallow","path":"/admin"},{"directive":"Allow","path":"/"}]);
  });
});
