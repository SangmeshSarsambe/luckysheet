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
