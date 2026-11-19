// Row/column grouping model (src/engine/outline-model.js): levels, nesting, collapse/expand,
// level buttons, insert/delete, and which rows the outline may hide or show.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_LEVEL, emptyAxis, normalizeAxis, isEmptyAxis, deriveGroups, groupAt, innermostGroupAt,
  groupsInRange, groupRange, ungroupRange, setCollapsed, showLevel, expandAll, collapseAll,
  clearAxis, shiftInsert, shiftDelete, hiddenIntervals, applyVisibility, dropStaleOwnership,
} from '../src/engine/outline-model.js';

// helpers ------------------------------------------------------------------------------
const spans = a => deriveGroups(a).groups.map(g => [g.level, g.start, g.end]);
const ok = r => { assert.equal(r.error, undefined, 'unexpected error ' + r.error); return r.axis; };
const build = (...ranges) => ranges.reduce((a, [s, e]) => ok(groupRange(a, s, e)), emptyAxis());
const collapse = (a, L, i) => ok(setCollapsed(a, L, i, true));
const expand = (a, L, i) => ok(setCollapsed(a, L, i, false));
// apply the visibility result to a rowhidden map like the UI does; returns [axis, map]
function apply(a, map = {}, keep) {
  const r = applyVisibility(a, map, keep);
  const m = { ...map };
  r.hide.forEach(i => (m[i] = 0));
  r.show.forEach(i => delete m[i]);
  return [r.axis, m, r];
}
const keys = m => Object.keys(m).map(Number).sort((x, y) => x - y);
const range = (s, e) => Array.from({ length: e - s + 1 }, (_, k) => s + k);

// grouping -----------------------------------------------------------------------------
test('single group', () => {
  const a = build([1, 3]);
  assert.deepEqual(spans(a), [[1, 1, 3]]);
  assert.deepEqual(a.level, { 1: 1, 2: 1, 3: 1 });
});

test('independent groups stay separate; adjacent ones merge (Excel)', () => {
  assert.deepEqual(spans(build([1, 3], [6, 8])), [[1, 1, 3], [1, 6, 8]]);
  assert.deepEqual(spans(build([1, 3], [4, 6])), [[1, 1, 6]]);
});

test('nested groups: parent and children are derived', () => {
  const a = build([1, 10], [2, 4], [6, 8]);
  const d = deriveGroups(a);
  assert.deepEqual(spans(a), [[1, 1, 10], [2, 2, 4], [2, 6, 8]]);
  assert.equal(d.maxLevel, 2);
  const outer = d.groups[0];
  assert.deepEqual(outer.children.map(p => d.groups[p].start), [2, 6]);
  assert.equal(d.groups[1].parent, 0);
  assert.equal(d.groups[2].parent, 0);
});

test('department > team example: 3 levels', () => {
  // rows 0..12: IT dept 1-7 (Team A 2-3, Team B 5-6), HR dept 9-11 (Recruitment 10-11)
  const a = build([1, 7], [2, 3], [5, 6], [9, 11], [10, 11]);
  assert.deepEqual(spans(a), [[1, 1, 7], [2, 2, 3], [2, 5, 6], [1, 9, 11], [2, 10, 11]]);
});

test('grouping a range that partially overlaps a group raises only the selected rows', () => {
  const a = build([1, 5], [4, 8]);
  assert.deepEqual(spans(a), [[1, 1, 8], [2, 4, 5]]);
});

test('grouping the same rows twice makes two levels with the same span', () => {
  assert.deepEqual(spans(build([2, 5], [2, 5])), [[1, 2, 5], [2, 2, 5]]);
});

test('at most 8 levels; the 9th is rejected without changing anything', () => {
  let a = emptyAxis();
  for (let k = 0; k < MAX_LEVEL; k++) a = ok(groupRange(a, k, 20 - k));
  assert.equal(deriveGroups(a).maxLevel, 8);
  assert.ok(groupRange(a, 5, 6).error === undefined);   // rows 5-6 are only at level 6
  const r = groupRange(a, 8, 9);                         // rows 7-13 are at level 8
  assert.equal(r.error, 'maxLevel');
  assert.equal(r.axis, a);
});

test('bad ranges are rejected', () => {
  assert.equal(groupRange(emptyAxis(), 5, 2).error, 'range');
  assert.equal(groupRange(emptyAxis(), -1, 2).error, 'range');
  assert.equal(ungroupRange(emptyAxis(), 0, 3).error, 'notGrouped');
});

test('operations do not change their input', () => {
  const a = build([1, 5]);
  const snap = JSON.stringify(a);
  groupRange(a, 2, 3); ungroupRange(a, 1, 5); setCollapsed(a, 1, 1, true); showLevel(a, 1);
  shiftInsert(a, 2, 3); shiftDelete(a, 1, 2); clearAxis(a); applyVisibility(a, {});
  assert.equal(JSON.stringify(a), snap);
});

// ungrouping ---------------------------------------------------------------------------
test('ungroup the inner level only: the parent stays', () => {
  const a = ok(ungroupRange(build([1, 10], [3, 5]), 3, 5));
  assert.deepEqual(spans(a), [[1, 1, 10]]);
});

test('ungroup the whole outer range removes one level everywhere in it', () => {
  const a = ok(ungroupRange(build([1, 10], [3, 5]), 1, 10));
  assert.deepEqual(spans(a), [[1, 3, 5]]);
});

test('ungroup part of a group splits it', () => {
  assert.deepEqual(spans(ok(ungroupRange(build([1, 10]), 4, 6))), [[1, 1, 3], [1, 7, 10]]);
});

test('ungroup leaves unrelated groups alone', () => {
  const a = ok(ungroupRange(build([1, 3], [6, 8]), 6, 8));
  assert.deepEqual(spans(a), [[1, 1, 3]]);
});

// collapse / expand --------------------------------------------------------------------
test('collapse hides the detail rows, not the summary row', () => {
  const a = collapse(build([1, 3]), 1, 2);
  const [, map, r] = apply(a);
  assert.deepEqual(r.hide, [1, 2, 3]);
  assert.deepEqual(keys(map), [1, 2, 3]);
});

test('collapsing a parent hides its children; expanding it keeps a collapsed child collapsed', () => {
  let a = build([1, 10], [3, 5], [7, 8]);
  a = collapse(a, 2, 3);                       // child 3-5 collapsed
  a = collapse(a, 1, 1);                       // parent collapsed
  let [ax, map] = apply(a);
  assert.deepEqual(keys(map), range(1, 10));
  ax = expand(ax, 1, 1);                       // expand parent
  [ax, map] = apply(ax, map);
  assert.deepEqual(keys(map), [3, 4, 5]);      // child still collapsed, 7-8 visible
  assert.deepEqual(Object.keys(ax.hidden).map(Number), [3, 4, 5]);
});

test('collapsing a child does not touch unrelated groups', () => {
  let a = build([1, 10], [3, 5], [7, 8], [12, 15]);
  a = collapse(a, 2, 7);
  const [, map] = apply(a);
  assert.deepEqual(keys(map), [7, 8]);
});

test('setCollapsed on a missing group is an error; repeating is a no-op', () => {
  const a = build([1, 3]);
  assert.equal(setCollapsed(a, 2, 1, true).error, 'noGroup');
  assert.equal(setCollapsed(a, 1, 9, true).error, 'noGroup');
  assert.equal(setCollapsed(a, 1, 1, false).unchanged, true);
});

test('level buttons: 1 = top summaries only, max+1 = everything', () => {
  const a = build([1, 10], [3, 5], [7, 8]);        // max level 2
  let [ax, map] = apply(ok(showLevel(a, 1)));
  assert.deepEqual(keys(map), range(1, 10));
  [ax, map] = apply(ok(showLevel(ax, 2)), map);    // level 1 open, level 2 closed
  assert.deepEqual(keys(map), [3, 4, 5, 7, 8]);
  [ax, map] = apply(ok(showLevel(ax, 3)), map);
  assert.deepEqual(keys(map), []);
});

test('expand all / collapse all', () => {
  const a = build([1, 10], [3, 5]);
  let [ax, map] = apply(ok(collapseAll(a)));
  assert.deepEqual(keys(map), range(1, 10));
  [ax, map] = apply(ok(expandAll(ax)), map);
  assert.deepEqual(keys(map), []);
  assert.deepEqual(ax.hidden, {});
});

test('a collapsed group stays collapsed when an unrelated group is added', () => {
  let a = collapse(build([1, 3]), 1, 1);
  a = ok(groupRange(a, 6, 8));
  assert.deepEqual(hiddenIntervals(a), [[1, 3]]);
});

test('adding a group inside a collapsed one keeps the outer one collapsed', () => {
  let a = collapse(build([1, 10]), 1, 1);
  a = ok(groupRange(a, 3, 5));
  assert.deepEqual(hiddenIntervals(a), [[1, 10]]);
});

test('ungrouping a collapsed group drops its flag (its rows come back)', () => {
  let a = collapse(build([1, 5]), 1, 1);
  let [ax, map] = apply(a);
  ax = ok(ungroupRange(ax, 1, 5));
  [ax, map] = apply(ax, map);
  assert.deepEqual(keys(map), []);
  assert.deepEqual(ax.collapsed, []);
});

// hidden by others ---------------------------------------------------------------------
test('rows hidden by the user before collapsing stay hidden after expanding', () => {
  const manual = { 2: 0 };
  let [ax, map] = apply(collapse(build([1, 4]), 1, 1), manual);
  assert.deepEqual(keys(map), [1, 2, 3, 4]);
  assert.deepEqual(Object.keys(ax.hidden).map(Number), [1, 3, 4]);   // 2 is not ours
  [ax, map] = apply(expand(ax, 1, 1), map);
  assert.deepEqual(keys(map), [2]);
});

test('rows a filter hides stay hidden even when the outline owned them', () => {
  // outline hid 1-4; later a filter also hides 3; expanding must leave 3 hidden
  let [ax, map] = apply(collapse(build([1, 4]), 1, 1));
  [ax, map] = apply(expand(ax, 1, 1), map, { 3: 1 });
  assert.deepEqual(keys(map), [3]);
  assert.deepEqual(ax.hidden, {});
});

test('clear outline shows only what the outline hid', () => {
  let [ax, map] = apply(collapse(build([1, 6], [2, 3]), 1, 1), { 5: 0, 20: 0 });
  [ax, map] = apply(ok(clearAxis(ax)), map);
  assert.deepEqual(keys(map), [5, 20]);
  assert.ok(isEmptyAxis(ax));
});

test('a row unhid by the user inside a collapsed group is hidden again by the next outline action', () => {
  let [ax, map] = apply(collapse(build([1, 4]), 1, 1));
  delete map[2];                                    // user "Unhide rows"
  [ax, map] = apply(ok(groupRange(ax, 8, 9)), map);
  assert.deepEqual(keys(map), [1, 2, 3, 4]);
});

test('dropStaleOwnership forgets rows someone else unhid', () => {
  const [ax, map] = apply(collapse(build([1, 4]), 1, 1));
  delete map[2];
  const n = dropStaleOwnership(ax, map);
  assert.deepEqual(Object.keys(n.hidden).map(Number), [1, 3, 4]);
  assert.equal(dropStaleOwnership(n, map), n);       // nothing stale: same object
});

// insert / delete ----------------------------------------------------------------------
test('insert inside a group: the group grows, the new rows join it', () => {
  const a = ok(shiftInsert(build([2, 5]), 4, 2));
  assert.deepEqual(spans(a), [[1, 2, 7]]);
});

test('insert at the first row of a group: the group moves down', () => {
  assert.deepEqual(spans(ok(shiftInsert(build([2, 5]), 2, 3))), [[1, 5, 8]]);
});

test('insert just after a group: the group is unchanged', () => {
  assert.deepEqual(spans(ok(shiftInsert(build([2, 5]), 6, 3))), [[1, 2, 5]]);
});

test('insert inside a nested group keeps both levels and the collapsed flags', () => {
  let a = collapse(build([1, 10], [3, 6]), 2, 3);
  a = ok(shiftInsert(a, 5, 2));
  assert.deepEqual(spans(a), [[1, 1, 12], [2, 3, 8]]);
  assert.deepEqual(a.collapsed, [[2, 3, 8]]);
});

test('rows inserted inside a collapsed group get hidden; owned rows move', () => {
  let [ax, map] = apply(collapse(build([2, 5]), 1, 2));
  ax = ok(shiftInsert(ax, 4, 2));
  // the engine shifts rowhidden itself; emulate that
  const shifted = {};
  for (const k of keys(map)) shifted[k >= 4 ? k + 2 : k] = 0;
  assert.deepEqual(Object.keys(ax.hidden).map(Number), [2, 3, 6, 7]);
  const r = applyVisibility(ax, shifted);
  assert.deepEqual(r.hide, [4, 5]);
});

test('delete inside a group shrinks it', () => {
  assert.deepEqual(spans(ok(shiftDelete(build([2, 8]), 4, 5))), [[1, 2, 6]]);
});

test('delete the first rows of a collapsed group: still collapsed', () => {
  let a = collapse(build([2, 8]), 1, 2);
  a = ok(shiftDelete(a, 1, 3));
  assert.deepEqual(spans(a), [[1, 1, 5]]);
  assert.deepEqual(a.collapsed, [[1, 1, 5]]);
});

test('delete a whole group removes it and its flag', () => {
  let a = collapse(build([2, 4], [8, 9]), 1, 2);
  a = ok(shiftDelete(a, 2, 4));
  assert.deepEqual(spans(a), [[1, 5, 6]]);
  assert.deepEqual(a.collapsed, []);
});

test('delete the rows between two groups merges them; the collapsed flag carries over', () => {
  let a = collapse(build([1, 3], [5, 7]), 1, 1);
  a = ok(shiftDelete(a, 4, 4));
  assert.deepEqual(spans(a), [[1, 1, 6]]);
  assert.deepEqual(a.collapsed, [[1, 1, 6]]);
});

test('insert/delete on an axis with no outline returns it unchanged', () => {
  const a = emptyAxis();
  assert.equal(shiftInsert(a, 0, 5).axis, a);
  assert.equal(shiftDelete(a, 0, 5).axis, a);
});

// lookup helpers -----------------------------------------------------------------------
test('groupAt / innermostGroupAt / groupsInRange', () => {
  const a = build([1, 10], [3, 5], [20, 30]);
  const d = deriveGroups(a);
  assert.equal(groupAt(d, 4, 2).start, 3);
  assert.equal(groupAt(d, 6, 2), null);
  assert.equal(innermostGroupAt(d, 4).level, 2);
  assert.equal(innermostGroupAt(d, 6).level, 1);
  assert.equal(innermostGroupAt(d, 15), null);
  assert.deepEqual(groupsInRange(d, 11, 25).map(g => g.start), [20]);
  assert.deepEqual(groupsInRange(d, 4, 4).map(g => [g.level, g.start]), [[1, 1], [2, 3]]);
});

// persistence --------------------------------------------------------------------------
test('normalizeAxis accepts saved JSON and drops junk', () => {
  const saved = JSON.parse(JSON.stringify(collapse(build([1, 3]), 1, 1)));
  assert.deepEqual(normalizeAxis(saved), saved);
  assert.deepEqual(normalizeAxis(null), emptyAxis());
  assert.deepEqual(normalizeAxis({ level: { 1: 2, x: 1, 3: 0, 4: 99 }, collapsed: [[1, 2], 'a', [1, 2, 3]], hidden: { 5: 1, y: 1 } }),
    { level: { 1: 2, 4: 8 }, collapsed: [[1, 2, 3]], hidden: { 5: 1 } });
});

// performance --------------------------------------------------------------------------
test('50,000 rows with 500 nested groups: collapse all and expand all are fast', () => {
  let a = emptyAxis();
  // 500 blocks of 100 rows, each with an inner group of 50: 1000 groups, 2 levels
  const n = emptyAxis();
  for (let b = 0; b < 500; b++) {
    const s = b * 100 + 1;
    for (let i = s; i < s + 98; i++) n.level[i] = 1;
    for (let i = s + 10; i < s + 60; i++) n.level[i] = 2;
  }
  a = n;
  const t0 = performance.now();
  let [ax, map] = apply(ok(collapseAll(a)));
  [ax, map] = apply(ok(expandAll(ax)), map);
  [ax, map] = apply(ok(showLevel(ax, 2)), map);
  const ms = performance.now() - t0;
  assert.equal(keys(map).length, 500 * 50);
  assert.ok(ms < 500, `took ${ms.toFixed(0)} ms`);
  const t1 = performance.now();
  for (let k = 0; k < 100; k++) groupsInRange(deriveGroups(ax), 25000, 25060);
  assert.ok(performance.now() - t1 < 2000);
});
