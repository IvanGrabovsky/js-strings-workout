import { describe, it, expect } from 'vitest';
import { createXmlDomExplorer } from '../src/createXmlDomExplorer.js';

describe('5.13: createXmlDomExplorer', () => {
  it('test 1', () => {
    const fn = createXmlDomExplorer;
    const res = createXmlDomExplorer('<root><item id="1">Hi</item><item>Bye</item></root>');
    expect(res).toEqual(["root","item"]);
  });
});
