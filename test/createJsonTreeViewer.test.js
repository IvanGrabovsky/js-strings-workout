import { describe, it, expect } from 'vitest';
import { createJsonTreeViewer } from '../src/createJsonTreeViewer.js';

describe('5.2: createJsonTreeViewer', () => {
  it('test 1', () => {
    const fn = createJsonTreeViewer;
    const res = createJsonTreeViewer('{"a":1}').isValid;
    expect(res).toEqual(true);
  });
  it('test 2', () => {
    const fn = createJsonTreeViewer;
    const res = createJsonTreeViewer('{broken}').isValid;
    expect(res).toEqual(false);
  });
});
