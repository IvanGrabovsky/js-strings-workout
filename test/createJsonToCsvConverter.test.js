import { describe, it, expect } from 'vitest';
import { createJsonToCsvConverter } from '../src/createJsonToCsvConverter.js';

describe('5.12: createJsonToCsvConverter', () => {
  it('test 1', () => {
    const fn = createJsonToCsvConverter;
    const res = createJsonToCsvConverter([{ id: 1, val: 'A' }, { id: 2, val: 'B' }]);
    expect(res).toEqual("id,val\\n1,A\\n2,B");
  });
});
