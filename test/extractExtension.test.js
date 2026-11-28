import { describe, it, expect } from 'vitest';
import { extractExtension } from '../src/extractExtension.js';

describe('3.9: extractExtension', () => {
  it('test 1', () => {
    const fn = extractExtension;
    const res = extractExtension('script.min.js');
    expect(res).toEqual("js");
  });
  it('test 2', () => {
    const fn = extractExtension;
    const res = extractExtension('archive.tar.gz');
    expect(res).toEqual("gz");
  });
  it('test 3', () => {
    const fn = extractExtension;
    const res = extractExtension('photo.PNG');
    expect(res).toEqual("png");
  });
  it('test 4', () => {
    const fn = extractExtension;
    const res = extractExtension('.gitignore');
    expect(res).toEqual("");
  });
  it('test 5', () => {
    const fn = extractExtension;
    const res = extractExtension('README');
    expect(res).toEqual("");
  });
});
