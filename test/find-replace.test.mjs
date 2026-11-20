// Find and Replace matching (src/engine/find-replace.js): Excel wildcards, case, entire cell,
// special characters, literal replacement text, search text of cells, Find Next order.
import test from 'node:test';
import assert from 'node:assert/strict';
import { wildcardToRegExpSource, buildMatcher, cellSearchText, rawText, sortByRows, nextIndex } from '../src/engine/find-replace.js';

const m = (t, o) => buildMatcher(t, o);

test('plain text: substring, case-insensitive by default', () => {
  assert.ok(m('app').test('Apple pie'));
  assert.ok(!m('app', { matchCase: true }).test('Apple pie'));
  assert.ok(m('App', { matchCase: true }).test('Apple pie'));
});

test('entire cell contents', () => {
  assert.ok(m('apple', { wholeCell: true }).test('Apple'));
  assert.ok(!m('apple', { wholeCell: true }).test('Apple pie'));
});

test('wildcards * and ? (Excel)', () => {
  assert.ok(m('a*e').test('xxAppleyy'));
  assert.ok(m('a?c').test('abc'));
  assert.ok(!m('a?c').test('ac'));
  assert.ok(m('a*e', { wholeCell: true }).test('apple'));
  assert.ok(!m('a*e', { wholeCell: true }).test('apples'));
});

test('~ escapes wildcards', () => {
  assert.ok(m('5~*').test('5*2'));
  assert.ok(!m('5~*').test('52'));
  assert.ok(m('why~?').test('why?'));
  assert.ok(m('~~').test('a~b'));
});

test('regex characters are literal', () => {
  for (const s of ['(1)', 'a+b', '$100', '[x]', 'a.b', 'c:\\temp', '^up', 'x|y', '{2}', '1/2', 'a-b']) {
    assert.ok(m(s).test('>' + s + '<'), s);
  }
  assert.ok(!m('a.b').test('axb'));
  assert.ok(!m('a+b').test('aab'));
});

test('replace: every occurrence, replacement text is literal', () => {
  assert.deepEqual(m('a').replace('banana', 'o'), { text: 'bonono', count: 3 });
  assert.deepEqual(m('$').replace('$5 and $6', 'USD '), { text: 'USD 5 and USD 6', count: 2 });
  assert.deepEqual(m('x').replace('x', '$&$1'), { text: '$&$1', count: 1 });
  assert.deepEqual(m('A').replace('aAa', 'b'), { text: 'bbb', count: 3 });
  assert.deepEqual(m('A', { matchCase: true }).replace('aAa', 'b'), { text: 'aba', count: 1 });
});

test('replace with entire cell replaces the cell text once', () => {
  assert.deepEqual(m('apple', { wholeCell: true }).replace('Apple', 'Pear'), { text: 'Pear', count: 1 });
  assert.deepEqual(m('apple', { wholeCell: true }).replace('Apple pie', 'Pear'), { text: 'Apple pie', count: 0 });
});

test('replace with wildcards', () => {
  assert.deepEqual(m('t*t').replace('test text', 'X'), { text: 'X', count: 1 });   // greedy, like Excel
  assert.deepEqual(m('?b').replace('ab cb', 'Z'), { text: 'Z Z', count: 2 });
});

test('regular expression option', () => {
  assert.ok(m('^a\\d+$', { regex: true }).test('a123'));
  assert.equal(m('(', { regex: true }).error, 'regex');
  assert.equal(m('').error, 'empty');
});

test('search text of a cell: values vs formulas', () => {
  const f = { v: 30, m: '30', f: '=SUM(A1:A2)', ct: { fa: 'General', t: 'n' } };
  assert.equal(cellSearchText(f, '30', 'values'), '30');
  assert.equal(cellSearchText(f, '30', 'formulas'), '=SUM(A1:A2)');
  const n = { v: 1000, m: '1,000.00', ct: { fa: '#,##0.00', t: 'n' } };
  assert.equal(cellSearchText(n, '1,000.00', 'values'), '1,000.00');
  assert.equal(cellSearchText(n, '1,000.00', 'formulas'), '1000');
  assert.equal(cellSearchText(null, null, 'values'), null);
  assert.equal(cellSearchText({ bg: '#fff' }, '', 'values'), null);
});

test('raw text: dates and booleans as shown, numbers unformatted', () => {
  assert.equal(rawText({ v: 45000, m: '2023-03-15', ct: { fa: 'yyyy-MM-dd', t: 'd' } }, '2023-03-15'), '2023-03-15');
  assert.equal(rawText({ v: true, m: 'TRUE', ct: { t: 'b' } }, 'TRUE'), 'TRUE');
  assert.equal(rawText({ v: 0.25, m: '25%', ct: { fa: '0%', t: 'n' } }, '25%'), '0.25');
  assert.equal(rawText({ v: 'abc', m: 'abc' }, 'abc'), 'abc');
});

test('Find Next order: by rows, wraps around, and backwards', () => {
  const list = sortByRows([{ r: 5, c: 1 }, { r: 1, c: 3 }, { r: 1, c: 0 }, { r: 3, c: 2 }]);
  assert.deepEqual(list, [{ r: 1, c: 0 }, { r: 1, c: 3 }, { r: 3, c: 2 }, { r: 5, c: 1 }]);
  assert.equal(nextIndex(list, 0, 0), 0);
  assert.equal(nextIndex(list, 1, 0), 1);
  assert.equal(nextIndex(list, 5, 1), 0);
  assert.equal(nextIndex(list, 3, 2, true), 1);
  assert.equal(nextIndex(list, 1, 0, true), 3);
  assert.equal(nextIndex([], 0, 0), -1);
});
