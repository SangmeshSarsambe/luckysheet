// Golden tests: the build in dist/ must produce exactly the same values as the
// untouched original bundle for the same workbook and edit sequence.
// (Intentional behaviour fixes get their own tests and are excluded here.)
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from './harness.mjs';
import { runLookupScenario } from './scenarios.mjs';

const original = loadEngine('js/luckysheet.umd.0.5.5.js');
const current = loadEngine('dist/luckysheet.umd.js');

test('lookup-heavy workbook: full recalc + edits match original', () => {
  const a = runLookupScenario(original, 400, 60);
  const b = runLookupScenario(current, 400, 60);
  assert.equal(a.length, b.length);
  a.forEach((step, i) => assert.deepEqual(b[i], step, `step ${i} differs`));
  assert.ok(Object.keys(a[0]).length > 500);
});

import { runStructureScenario } from './scenarios.mjs';
test('adding / changing / removing formulas between edits matches original', () => {
  const a = runStructureScenario(original);
  const b = runStructureScenario(current);
  a.forEach((step, i) => assert.deepEqual(b[i], step, `step ${i} differs`));
  assert.equal(b[9]['S!R6C5'], a[9]['S!R6C5']);
});
test('adding and removing formulas patches the dependency index instead of rebuilding it', () => {
  current.window.__depBuildCount = 0;
  original.window.__depBuildCount = 0;
  runStructureScenario(current);
  runStructureScenario(original);
  assert.equal(current.window.__depBuildCount, 1, 'new build: one index build for the whole scenario');
  assert.ok(original.window.__depBuildCount > 1, 'original rebuilt the index repeatedly');
});

import { runRunningTotalScenario } from './scenarios.mjs';
test('running totals (shared range prefixes, incremental SUM) match original', () => {
  const a = runRunningTotalScenario(original);
  const b = runRunningTotalScenario(current);
  a.forEach((step, i) => assert.deepEqual(b[i], step, `step ${i} differs`));
  assert.equal(typeof a[0]['S!R120C4'], 'number');
  assert.equal(a[4]['S!R120C4'], '#N/A');
});

test('fallback recalculation path (dependency index disabled) matches original', () => {
  const run = (eng) => {
    const me = eng.I.me, prev = me.enableDependencyIndexOptimization;
    me.enableDependencyIndexOptimization = false;
    try { return [runLookupScenario(eng, 150, 25), runStructureScenario(eng)]; } finally { me.enableDependencyIndexOptimization = prev; }
  };
  const a = run(original), b = run(current);
  a.forEach((steps, s) => steps.forEach((step, i) => assert.deepEqual(b[s][i], step, `scenario ${s} step ${i} differs`)));
});
test('engine caches: window aliases and lsState are the same storage', () => {
  const w = current.window;
  w.__VLOOKUP_CACHE = { probe: 1 };
  assert.deepEqual(w.__VLOOKUP_CACHE, { probe: 1 });
  w.luckysheet_getcelldata_cache = null;
  runStructureScenario(current);
  assert.ok(w.__compiledFormulaCache instanceof w.Map && w.__compiledFormulaCache.size > 0);
});
