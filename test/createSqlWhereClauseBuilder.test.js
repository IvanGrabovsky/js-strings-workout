import { describe, it, expect } from 'vitest';
import { createSqlWhereClauseBuilder } from '../src/createSqlWhereClauseBuilder.js';

describe('5.36: createSqlWhereClauseBuilder', () => {
  it('test 1', () => {
    const fn = createSqlWhereClauseBuilder;
    const res = createSqlWhereClauseBuilder({ status: 'active', count: 10 });
    expect(res).toEqual("WHERE status = 'active' AND count = 10");
  });
});
