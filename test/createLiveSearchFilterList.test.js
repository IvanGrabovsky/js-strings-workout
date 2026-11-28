import { describe, it, expect } from 'vitest';
import { createLiveSearchFilterList } from '../src/createLiveSearchFilterList.js';

describe('4.15: createLiveSearchFilterList', () => {
  it('test 1', () => {
    const fn = createLiveSearchFilterList;
    const res = (() => { const ul = document.createElement('ul'); ul.innerHTML = '<li>Київ</li><li>Одеса</li><li>Львів</li>'; const found = createLiveSearchFilterList(ul, 'од'); return [found, ul.children[0].style.display, ul.children[1].style.display]; })();
    expect(res).toEqual([1,"none",""]);
  });
});
