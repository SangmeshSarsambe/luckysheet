// Merging copies of conditional formatting rules (src/engine/cf-compact.js): every cell must end up
// with the same colours as before, whatever the cell values are.
import test from 'node:test';
import assert from 'node:assert/strict';
import { compactConditionalFormats, toRectangles, ruleKey } from '../src/engine/cf-compact.js';

const area = (r0, r1, c0, c1) => ({ row: [r0, r1], column: [c0, c1] });
const hi = (value, color, ...cellrange) => ({ type: 'default', cellrange, format: { textColor: '#000000', cellColor: color }, conditionName: 'greaterThan', conditionRange: [], conditionValue: [String(value)] });

// what the engine does for these rules: in order, the last matching rule sets the cell's colours.
// matches(rule, value) stands for the rule's condition; a "range" rule (top 10 etc.) is given a fixed
// per-cell answer, since its result does not depend on the order.
function paint(rules, values, rows = 12, cols = 12) {
  const out = {};
  for (const r of rules)
    for (const x of r.cellrange)
      for (let i = x.row[0]; i <= x.row[1]; i++)
        for (let j = x.column[0]; j <= x.column[1]; j++) {
          const v = values[i * cols + j];
          const hit = r.type === 'default' && r.conditionName === 'greaterThan' ? v > +r.conditionValue[0]
            : r.type === 'default' && r.conditionName === 'lessThan' ? v < +r.conditionValue[0]
            : r.type === 'dataBar' ? v > 0
            : (v * 7 + i + j) % 3 === 0;                       // top10, formula: some fixed answer per cell
          if (!hit) continue;
          const k = i + '_' + j;
          r.type === 'dataBar' ? (out[k] = { ...out[k], bar: r.format[0] }) : (out[k] = { ...out[k], text: r.format.textColor, cell: r.format.cellColor });
        }
  return out;
}

const rand = seed => () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;

test('copies of the same rules (as paste makes them) merge into one rule each, rectangles joined', () => {
  const rules = [];
  for (let w = 0; w < 10; w++) {                            // 10 pasted weeks, each pasting both rules on one column
    rules.push(hi(0, '#eeeeee', area(2, 8, w, w)));
    rules.push(hi(0.1, '#cccccc', area(2, 8, w, w)));
  }
  const out = compactConditionalFormats(rules);
  assert.equal(out.length, 2);
  assert.deepEqual(out[0].cellrange, [area(2, 8, 0, 9)]);
  assert.deepEqual(out[1].cellrange, [area(2, 8, 0, 9)]);
  assert.equal(out[1].conditionValue[0], '0.1');
  const r = rand(1);
  for (let t = 0; t < 20; t++) {
    const values = Array.from({ length: 144 }, () => Math.round(r() * 4) / 10 - 0.1);
    assert.deepEqual(paint(out, values), paint(rules, values));
  }
});

test('nothing to merge: null (the list is left as it is)', () => {
  assert.equal(compactConditionalFormats([hi(0, '#eeeeee', area(0, 0, 0, 0)), hi(1, '#cccccc', area(0, 0, 0, 0))]), null);
  assert.equal(compactConditionalFormats([]), null);
  assert.equal(compactConditionalFormats(null), null);
});

test('copies ordered differently on different cells: a rule may appear twice (grey, dark, grey)', () => {
  // cell A: grey then dark; cell B: dark then grey
  const rules = [];
  for (let w = 0; w < 6; w++) rules.push(hi(0, '#eeeeee', area(w, w, 0, 0)), hi(0.1, '#cccccc', area(w, w, 0, 1)), hi(0, '#eeeeee', area(w, w, 1, 1)));
  const out = compactConditionalFormats(rules);
  assert.equal(out.length, 3);
  for (const v of [-1, 0.05, 0.5]) {
    const values = new Array(144).fill(v);
    assert.deepEqual(paint(out, values), paint(rules, values));
  }
});

test('a rule that may not be split, needed at two places: left as it is', () => {
  const top = { type: 'default', cellrange: [area(0, 0, 0, 1)], format: { cellColor: '#00ff00' }, conditionName: 'top10', conditionRange: [], conditionValue: [1] };
  const rules = [hi(0, '#eeeeee', area(0, 0, 0, 0)), top, hi(0, '#eeeeee', area(0, 0, 1, 1)), hi(0.1, '#cccccc', area(0, 0, 0, 0))];
  // cell A: grey, top; cell B: top, grey. "top" cannot be duplicated, grey must be on both sides of it: fine
  const out = compactConditionalFormats(rules);
  assert.ok(out === null || out.filter(x => x === top).length === 1);
});

test('formula and whole-range rules are kept as they are, in order', () => {
  const f = { type: 'default', cellrange: [area(0, 3, 0, 0)], format: { cellColor: '#ff0000' }, conditionName: 'formula', conditionRange: [], conditionValue: ['=$A1>1'] };
  const top = { type: 'default', cellrange: [area(0, 5, 0, 5)], format: { cellColor: '#00ff00' }, conditionName: 'top10', conditionRange: [], conditionValue: [3] };
  const rules = [hi(0, '#eeeeee', area(0, 0, 0, 5)), f, hi(0, '#eeeeee', area(4, 4, 0, 5)), top, f];
  const out = compactConditionalFormats(rules);
  assert.ok(out);
  assert.equal(out.filter(x => x.conditionName === 'formula').length, 2);
  assert.ok(out.includes(f) && out.includes(top));       // the same objects, untouched
  assert.equal(out.filter(x => x.conditionName === 'greaterThan').length, 1);
});

test('the same rule with its keys in a different order is still the same rule', () => {
  const a = hi(0, '#eeeeee', area(0, 0, 0, 0));
  const b = { conditionValue: ['0'], conditionRange: [], conditionName: 'greaterThan', format: { cellColor: '#eeeeee', textColor: '#000000' }, cellrange: [area(1, 1, 0, 0)], type: 'default' };
  assert.equal(ruleKey(a), ruleKey(b));
  assert.equal(compactConditionalFormats([a, b]).length, 1);
});

test('rectangles: rows of runs stacked, gaps kept apart', () => {
  const W = 1 << 20, ids = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) ids.push(r * W + c);
  ids.push(3 * W + 0, 3 * W + 2, 5 * W + 0);
  assert.deepEqual(toRectangles(ids), [area(0, 2, 0, 3), area(3, 3, 0, 0), area(3, 3, 2, 2), area(5, 5, 0, 0)]);
});

test('300 random rule lists: every cell keeps its colours', () => {
  const r = rand(42);
  let merged = 0, skipped = 0;
  for (let t = 0; t < 300; t++) {
    const kinds = [hi(0, '#eeeeee'), hi(0.1, '#cccccc'), hi(0.2, '#93c47d'), { ...hi(0, '#ff0000'), conditionName: 'lessThan' }];
    const rules = [];
    const count = 2 + Math.floor(r() * 25);
    for (let i = 0; i < count; i++) {
      const r0 = Math.floor(r() * 12), c0 = Math.floor(r() * 12);
      const x = area(r0, Math.min(11, r0 + Math.floor(r() * 3)), c0, Math.min(11, c0 + Math.floor(r() * 3)));
      const roll = r();
      if (roll < 0.08) rules.push({ type: 'dataBar', cellrange: [x], format: ['#638ec6', '#ffffff'] });
      else if (roll < 0.14) rules.push({ type: 'default', cellrange: [x], format: { textColor: '#ffffff', cellColor: '#0000ff' }, conditionName: 'top10', conditionRange: [], conditionValue: [2] });
      else rules.push({ ...JSON.parse(JSON.stringify(kinds[Math.floor(r() * kinds.length)])), cellrange: [x] });
    }
    const out = compactConditionalFormats(rules);
    if (!out) { skipped++; continue; }
    merged++;
    assert.ok(out.length <= rules.length);
    for (let k = 0; k < 8; k++) {
      const values = Array.from({ length: 144 }, () => Math.round(r() * 5) / 10 - 0.15);
      assert.deepEqual(paint(out, values), paint(rules, values), 'case ' + t);
    }
  }
  assert.ok(merged > 50, `merged ${merged}, skipped ${skipped}`);
});
