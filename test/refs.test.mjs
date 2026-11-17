// Unit tests for the reference adjusters used by "delete cells" and cut + paste.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from './harness.mjs';

const eng = loadEngine(process.env.LS_BUNDLE || 'dist/luckysheet.umd.hooks.js');
const del = (f, kind, r0, r1, c0, c1, home = 'S', target = 'S') => eng.I.shiftRefsForDeletedCells(f, home, target, kind, r0, r1, c0, c1);
const mv = (f, rect, dRow, dCol, o = {}) => eng.I.moveRefs(f, o.homeBefore || 'S', o.homeAfter || 'S', o.src || 'S', o.dst || 'S', rect[0], rect[1], rect[2], rect[3], dRow, dCol);

test('delete cells, shift up: only references into the moved column strip change', () => {
  // delete B2 (row 1, column 1), cells below move up by one
  assert.equal(del('=SUM(A1:A10)', 'moveUp', 1, 1, 1, 1), '=SUM(A1:A10)');
  assert.equal(del('=SUM(B1:B10)', 'moveUp', 1, 1, 1, 1), '=SUM(B1:B9)');
  assert.equal(del('=B2+1', 'moveUp', 1, 1, 1, 1), '=#REF!+1');
  assert.equal(del('=B5*2+$B$7', 'moveUp', 1, 1, 1, 1), '=B4*2+$B$6');
  assert.equal(del('=SUM(A1:B10)', 'moveUp', 1, 1, 1, 1), '=SUM(A1:B10)');   // range wider than the strip: unchanged
  assert.equal(del('=SUM(B:B)', 'moveUp', 1, 1, 1, 1), '=SUM(B:B)');
  assert.equal(del('="B5"&B5', 'moveUp', 1, 1, 1, 1), '="B5"&B4');            // text is left alone
  assert.equal(del('=SUM(B2:B2)', 'moveUp', 1, 1, 1, 1), '=SUM(#REF!)');
});
test('delete cells, shift left and other sheets', () => {
  assert.equal(del('=C6+A6+D7', 'moveLeft', 5, 5, 0, 0), '=B6+#REF!+D7');
  assert.equal(del('=SUM(A6:F6)', 'moveLeft', 5, 5, 0, 0), '=SUM(A6:E6)');
  assert.equal(del("=Main!B5+B5", 'moveUp', 1, 1, 1, 1, 'Data', 'Main'), '=Main!B4+B5');
  assert.equal(del("='My Sheet'!B5", 'moveUp', 1, 1, 1, 1, 'Data', 'My Sheet'), "='My Sheet'!B4");
  assert.equal(del('=LOG10(B5)', 'moveUp', 1, 1, 1, 1), '=LOG10(B4)');
});
test('move (cut + paste): references follow moved cells, moved formulas keep their meaning', () => {
  // A1:A3 moved to H1:H3 (dCol +7)
  assert.equal(mv('=$A$2+A$3+$A4', [0, 2, 0, 0], 0, 7), '=$H$2+H$3+$A4');
  assert.equal(mv('=SUM(A1:A3)', [0, 2, 0, 0], 0, 7), '=SUM(H1:H3)');
  assert.equal(mv('=SUM(A1:A10)', [0, 2, 0, 0], 0, 7), '=SUM(A1:A10)');      // only partly inside: unchanged
  assert.equal(mv('=C1+C2', [1, 1, 2, 2], 0, 7), '=C1+J2');
  // a moved formula pointing outside the block keeps pointing there
  assert.equal(mv('=A5*2', [1, 1, 2, 2], 0, 7), '=A5*2');
  // moved to another sheet: references to the old sheet get its name
  assert.equal(mv('=A5*2', [1, 1, 2, 2], 0, 0, { homeBefore: 'Main', homeAfter: 'Other', src: 'Main', dst: 'Other' }), '=Main!A5*2');
  assert.equal(mv('=Main!C2*2', [1, 1, 2, 2], 3, 0, { homeBefore: 'Data', homeAfter: 'Data', src: 'Main', dst: 'Other' }), '=Other!C5*2');
  assert.equal(mv('=C2', [1, 1, 2, 2], 0, 0, { homeBefore: 'Main', homeAfter: 'Main', src: 'Main', dst: 'Other' }), '=Other!C2');
});
