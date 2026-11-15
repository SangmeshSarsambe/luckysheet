// deepCopyFlowData must produce exactly what jQuery's deep extend produced.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from './harness.mjs';

const eng = loadEngine('dist/luckysheet.umd.hooks.js');
const { we } = eng.I;
const $ = eng.window.$;

test('deepCopyFlowData equals $.extend(true, [], grid) and is independent', () => {
  const date = new eng.window.Date(0);
  const grid = [
    [null, { v: 1, m: '1', ct: { fa: 'General', t: 'n' } }, undefined, { f: '=A1', v: undefined, spl: null }],
    [{ v: 'x', ct: { t: 'inlineStr', s: [{ v: 'a', fc: '#000' }, { v: 'b' }] }, mc: { r: 1, c: 0, rs: 2, cs: 1 } }, , { d: date }],
    [],
    null,
  ];
  const expected = $.extend(true, [], grid);
  const got = we.deepCopyFlowData(grid);
  assert.deepEqual(JSON.parse(JSON.stringify(got)), JSON.parse(JSON.stringify(expected)));
  assert.equal(got.length, expected.length);
  assert.equal(got[0].length, expected[0].length);
  assert.equal(2 in got[0], 2 in expected[0]);          // undefined element skipped the same way
  assert.equal('v' in got[0][3], 'v' in expected[0][3]); // undefined property skipped the same way
  assert.equal(got[1][2].d, date);                       // non-plain objects kept by reference
  assert.notEqual(got[0][1], grid[0][1]);
  assert.notEqual(got[1][0].ct.s[0], grid[1][0].ct.s[0]);
  got[0][1].ct.fa = 'changed';
  assert.equal(grid[0][1].ct.fa, 'General');
});
