import { test } from 'node:test';
import assert from 'node:assert/strict';
import { trimUndoHistory } from '../src/engine/undo-limit.js';

// a grid of rows x cols without allocating its cells
const grid = (rows, cols) => Object.assign(new Array(rows), { 0: { length: cols } });
const big = n => ({ type: 'addRC', n, data: grid(6000, 65) });          // 390,000 cells, ~26 MB
const edit = n => ({ type: 'datachange', n, data: grid(6000, 65) });

test('undo limit: large sheets keep about 200 MB, the oldest steps go first', () => {
  const h = Array.from({ length: 20 }, (_, i) => big(i));
  trimUndoHistory(h);
  assert.deepEqual(h.map(e => e.n), [13, 14, 15, 16, 17, 18, 19]);
});

test('undo limit: normal sheets and cell edits are not touched', () => {
  const small = Array.from({ length: 60 }, () => ({ type: 'delRC', data: grid(246, 174) })), edits = Array.from({ length: 500 }, (_, i) => edit(i));
  trimUndoHistory(small); trimUndoHistory(edits); trimUndoHistory([]);
  assert.equal(small.length, 60); assert.equal(edits.length, 500);
});

test('undo limit: edits older than a dropped step go with it, an AI turn counts as its items, the newest step stays', () => {
  const h = [edit(0), big(1), edit(2), { type: 'batch', n: 3, items: Array.from({ length: 7 }, big) }, edit(4)];
  trimUndoHistory(h);
  assert.deepEqual(h.map(e => e.n), [2, 3, 4]);
  const one = [big(0), { type: 'batch', n: 1, items: Array.from({ length: 30 }, big) }];
  trimUndoHistory(one);
  assert.deepEqual(one.map(e => e.n), [1]);
});
