import { describe, it, expect } from 'vitest';
import { createBreadcrumbFromPath } from '../src/createBreadcrumbFromPath.js';

describe('4.27: createBreadcrumbFromPath', () => {
  it('test 1', () => {
    const fn = createBreadcrumbFromPath;
    const res = createBreadcrumbFromPath('/courses/js');
    expect(res).toEqual([{"label":"Головна","url":"/"},{"label":"Courses","url":"/courses"},{"label":"Js","url":"/courses/js"}]);
  });
});
