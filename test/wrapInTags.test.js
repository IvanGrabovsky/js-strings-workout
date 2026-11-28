import { describe, it, expect } from 'vitest';
import { wrapInTags } from '../src/wrapInTags.js';

describe('2.28: wrapInTags', () => {
  it('test 1', () => {
    const fn = wrapInTags;
    const res = wrapInTags('Hello', 'b');
    expect(res).toEqual("<b>Hello</b>");
  });
  it('test 2', () => {
    const fn = wrapInTags;
    const res = wrapInTags('Alert!', 'div', 'danger');
    expect(res).toEqual("<div class=\"danger\">Alert!</div>");
  });
  it('test 3', () => {
    const fn = wrapInTags;
    const res = wrapInTags('Click me', 'button', 'btn btn-primary');
    expect(res).toEqual("<button class=\"btn btn-primary\">Click me</button>");
  });
});
