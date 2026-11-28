import { describe, it, expect } from 'vitest';
import { createUrlQueryParser } from '../src/createUrlQueryParser.js';

describe('4.13: createUrlQueryParser', () => {
  it('test 1', () => {
    const fn = createUrlQueryParser;
    const res = createUrlQueryParser('https://site.com/app?role=admin&name=John%20Doe');
    expect(res).toEqual({"role":"admin","name":"John Doe"});
  });
});
