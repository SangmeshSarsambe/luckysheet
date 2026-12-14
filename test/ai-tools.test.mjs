// AI tool runner, the pure parts (src/engine/ai-args.js) and the catalog (ai/tools.json).
// The tools themselves (writes, formats, undo) run in a real browser: tools/ai-tools-test.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { validateArgs, parseA1, splitSheet, rangeText, columnLetters, columnNumber, isColor, parseLines, linesText, spansText } from '../src/engine/ai-args.js';

const catalog = JSON.parse(fs.readFileSync('ai/tools.json', 'utf8'));
const schema = name => catalog.find(t => t.name === name).input_schema;

test('catalog: snake_case unique names, A3 fields, only the allowed schema keywords', () => {
  const allowed = new Set(['type', 'properties', 'required', 'enum', 'items', 'minimum', 'maximum', 'additionalProperties', 'description']);
  const walk = (s, at) => {
    for (const k of Object.keys(s)) assert.ok(allowed.has(k), `${at}: keyword ${k}`);
    for (const [k, v] of Object.entries(s.properties || {})) walk(v, at + '.' + k);
    s.items && walk(s.items, at + '[]');
  };
  const names = new Set();
  for (const t of catalog) {
    assert.match(t.name, /^[a-z][a-z0-9_]*$/);
    assert.ok(!names.has(t.name), 'duplicate ' + t.name); names.add(t.name);
    assert.ok(['read', 'write'].includes(t.kind));
    assert.ok(['core', 'structure', 'data', 'rules', 'sheets', 'charts', 'more'].includes(t.group), t.name + ' group');
    assert.equal(typeof t.destructive, 'boolean');
    assert.equal(typeof t.description, 'string');
    assert.ok(t.description.length < 400, t.name + ' description too long');
    assert.equal(t.input_schema.type, 'object');
    assert.equal(t.input_schema.additionalProperties, false);
    walk(t.input_schema, t.name);
  }
  assert.deepEqual([...names], ['get_sheet_overview', 'read_range', 'write_range', 'format_range',
    'insert_rows_columns', 'delete_rows_columns', 'hide_show_rows_columns', 'set_size', 'freeze', 'group_rows_columns',
    'clear_range', 'merge_cells', 'find_replace', 'sort_range', 'filter_range',
    'conditional_format', 'remove_conditional_format', 'data_validation',
    'add_sheet', 'rename_sheet', 'delete_sheet', 'copy_sheet', 'move_sheet', 'activate_sheet', 'set_sheet_color', 'hide_show_sheet',
    'insert_chart', 'update_chart', 'delete_chart', 'list_charts', 'call_sheet_api']);
  // every group has a line in ai/tool-groups.json
  const groups = JSON.parse(fs.readFileSync('ai/tool-groups.json', 'utf8')).map(g => g.name);
  for (const t of catalog) assert.ok(groups.includes(t.group), t.name + ' group line');
  // only deleting is always destructive (clear_range / merge_cells ask depending on the call)
  assert.deepEqual(catalog.filter(t => t.destructive).map(t => t.name), ['delete_rows_columns', 'delete_sheet', 'delete_chart']);
});

test('validateArgs: good arguments pass', () => {
  assert.equal(validateArgs(schema('write_range'), { range: 'A1', values: [['Name', 1, true, null, '=A1']] }), null);
  assert.equal(validateArgs(schema('format_range'), { range: 'A1:C1', bold: true, bgColor: null, fontSize: 12, hAlign: 'center' }), null);
  assert.equal(validateArgs(schema('read_range'), { sheet: 'Data', range: 'C:C', include: ['values', 'formulas'], maxCells: 2000 }), null);
  assert.equal(validateArgs(schema('get_sheet_overview'), {}), null);
});

test('validateArgs: one clear message per problem', () => {
  assert.equal(validateArgs(schema('write_range'), { values: [[1]] }), 'Missing "range".');
  assert.equal(validateArgs(schema('format_range'), { range: 'A1', colour: '#fff' }),
    'Unknown argument "colour". Allowed: sheet, range, bold, italic, underline, strikethrough, fontColor, bgColor, fontSize, fontFamily, hAlign, vAlign, wrap, numberFormat, border.');
  assert.equal(validateArgs(schema('format_range'), { range: 'A1', hAlign: 'middle' }), 'hAlign must be one of "left", "center", "right", not "middle".');
  assert.equal(validateArgs(schema('format_range'), { range: 'A1', bold: 'yes' }), 'bold must be boolean, not string.');
  assert.equal(validateArgs(schema('format_range'), { range: 'A1', fontSize: 400 }), 'fontSize must be at most 72.');
  assert.equal(validateArgs(schema('read_range'), { range: 'A1', maxCells: 2.5 }), 'maxCells must be integer, not number.');
  assert.equal(validateArgs(schema('read_range'), { range: 'A1', maxCells: 0 }), 'maxCells must be at least 1.');
  assert.equal(validateArgs(schema('write_range'), { range: 'A1', values: [[{ x: 1 }]] }), 'values[0][0] must be string or number or boolean or null, not object.');
  assert.equal(validateArgs(schema('write_range'), { range: 'A1', values: 'abc' }), 'values must be array, not string.');
  assert.equal(validateArgs(schema('read_range'), { range: 'A1', include: ['all'] }), 'include[0] must be one of "values", "formulas", "formats", not "all".');
  assert.equal(validateArgs(schema('read_range'), 'A1'), 'arguments must be object, not string.');
});

test('parseA1: cells, ranges, whole rows and columns, $ signs, sorted corners', () => {
  assert.deepEqual(parseA1('A1'), { row: [0, 0], column: [0, 0] });
  assert.deepEqual(parseA1('B2:D20'), { row: [1, 19], column: [1, 3] });
  assert.deepEqual(parseA1('$b$2:$d$20'), { row: [1, 19], column: [1, 3] });
  assert.deepEqual(parseA1('D20:B2'), { row: [1, 19], column: [1, 3] });
  assert.deepEqual(parseA1('C:C'), { row: null, column: [2, 2] });
  assert.deepEqual(parseA1('AA:AB'), { row: null, column: [26, 27] });
  assert.deepEqual(parseA1('3:5'), { row: [2, 4], column: null });
  assert.deepEqual(parseA1(' A1 '), { row: [0, 0], column: [0, 0] });
  for (const bad of ['', 'A0', 'A', '3', 'A1:B2:C3', 'A1:3', 'ZZZZ1', '1A', 'A1-B2', null, 5])
    assert.equal(parseA1(bad), null, String(bad));
});

test('splitSheet / rangeText / column letters / colours', () => {
  assert.deepEqual(splitSheet("'My sheet'!A1:B2"), { sheet: 'My sheet', range: 'A1:B2' });
  assert.deepEqual(splitSheet("'Bob''s'!C3"), { sheet: "Bob's", range: 'C3' });
  assert.deepEqual(splitSheet('Data!A1'), { sheet: 'Data', range: 'A1' });
  assert.deepEqual(splitSheet('A1'), { sheet: null, range: 'A1' });
  assert.equal(rangeText({ row: [0, 0], column: [0, 0] }), 'A1');
  assert.equal(rangeText({ row: [1, 19], column: [1, 27] }), 'B2:AB20');
  for (const [n, s] of [[0, 'A'], [25, 'Z'], [26, 'AA'], [701, 'ZZ'], [702, 'AAA']]) {
    assert.equal(columnLetters(n), s);
    assert.equal(columnNumber(s), n);
  }
  assert.ok(isColor('#ff0000') && isColor('#FFF'));
  assert.ok(!isColor('red') && !isColor('#ff00') && !isColor(null));
});

test('parseLines / linesText: rows and columns for the structure tools', () => {
  assert.deepEqual(parseLines('rows', '5'), [4, 4]);
  assert.deepEqual(parseLines('rows', '7:5'), [4, 6]);
  assert.deepEqual(parseLines('rows', 'A5:D7'), [4, 6]);
  assert.deepEqual(parseLines('columns', 'c'), [2, 2]);
  assert.deepEqual(parseLines('columns', 'C:E'), [2, 4]);
  assert.deepEqual(parseLines('columns', 'B2:D9'), [1, 3]);
  for (const [type, bad] of [['rows', 'C'], ['rows', 'C:E'], ['columns', '5'], ['columns', '3:4'], ['rows', '0'], ['rows', ''], ['cols', '5'], ['rows', null]])
    assert.equal(parseLines(type, bad), null, type + ' ' + bad);
  assert.equal(linesText('rows', [4, 6]), '5:7');
  assert.equal(linesText('rows', [4, 4]), '5');
  assert.equal(linesText('columns', [2, 27]), 'C:AB');
});

test('spansText: hidden rows / columns as spans, capped', () => {
  assert.deepEqual(spansText('columns', ['2', '3', '4', '9']), ['C:E', 'J']);
  assert.deepEqual(spansText('rows', [9, 4, 5, 6, 5]), ['5:7', '10']);
  assert.deepEqual(spansText('rows', []), []);
  assert.deepEqual(spansText('rows', [0, 2, 4, 6], 2), ['1', '3', '+2 more']);
});

test('validateArgs: sort keys are checked item by item', () => {
  const sort = schema('sort_range');
  assert.equal(validateArgs(sort, { range: 'A1:D9', hasHeader: true, keys: [{ column: 'D', order: 'desc' }, { column: 'A', order: 'asc' }] }), null);
  assert.match(validateArgs(sort, { range: 'A1:D9', hasHeader: true, keys: [{ column: 'D' }] }), /Missing "keys\[0\]\.order"/);
  assert.match(validateArgs(sort, { range: 'A1:D9', hasHeader: true, keys: [{ column: 'D', order: 'down' }] }), /keys\[0\]\.order must be one of/);
  assert.match(validateArgs(sort, { range: 'A1:D9', keys: [] }), /Missing "hasHeader"/);
  assert.match(validateArgs(schema('clear_range'), { range: 'A1', what: 'everything' }), /what must be one of/);
});

test('validateArgs: nested border, style and the rules tools', () => {
  const fr = schema('format_range'), cf = schema('conditional_format'), dv = schema('data_validation');
  assert.equal(validateArgs(fr, { range: 'A1:D9', border: { where: 'outer', style: 'medium', color: '#333333' } }), null);
  assert.match(validateArgs(fr, { range: 'A1', border: { style: 'thin' } }), /Missing "border\.where"/);
  assert.match(validateArgs(fr, { range: 'A1', border: { where: 'around' } }), /border\.where must be one of/);
  assert.match(validateArgs(fr, { range: 'A1', border: { where: 'all', width: 2 } }), /Unknown argument "border\.width"/);
  assert.equal(validateArgs(cf, { range: 'B2:B9', rule: 'greater_than', value: 100, style: { bgColor: '#ff0000' } }), null);
  assert.equal(validateArgs(cf, { range: 'A2:F9', rule: 'formula', formula: '=$D2="Late"' }), null);
  assert.match(validateArgs(cf, { range: 'B2', rule: 'bigger' }), /rule must be one of/);
  assert.match(validateArgs(cf, { range: 'B2', rule: 'equal', value: true }), /value must be number or string/);
  assert.match(validateArgs(cf, { range: 'B2', rule: 'equal', value: 1, style: { color: '#fff' } }), /Unknown argument "style\.color"/);
  assert.equal(validateArgs(dv, { range: 'D2:D9', type: 'list', values: ['Open', 'Closed'], message: 'Pick one' }), null);
  assert.equal(validateArgs(dv, { range: 'D2:D9', type: 'date', min: '2026-01-01' }), null);
  assert.match(validateArgs(dv, { range: 'D2', type: 'dropdown' }), /type must be one of/);
  assert.match(validateArgs(dv, { range: 'D2', type: 'list', values: [1] }), /values\[0\] must be string/);
});

test('validateArgs: the sheets tools', () => {
  assert.equal(validateArgs(schema('add_sheet'), { name: 'Summary', position: 1 }), null);
  assert.match(validateArgs(schema('add_sheet'), {}), /Missing "name"/);
  assert.match(validateArgs(schema('add_sheet'), { name: 'S', position: 0 }), /position/);
  assert.match(validateArgs(schema('add_sheet'), { name: 'S', position: 1.5 }), /position/);
  assert.equal(validateArgs(schema('set_sheet_color'), { sheet: 'Data', color: null }), null);
  assert.match(validateArgs(schema('set_sheet_color'), { sheet: 'Data' }), /Missing "color"/);
  assert.match(validateArgs(schema('hide_show_sheet'), { sheet: 'Data', action: 'toggle' }), /action must be one of/);
  assert.match(validateArgs(schema('rename_sheet'), { sheet: 'Data', name: 'X' }), /Missing "newName"|Unknown argument "name"/);
});

test('validateArgs: the charts tools', () => {
  assert.equal(validateArgs(schema('insert_chart'), { range: 'Data!A1:D13', type: 'line-smooth', title: 'Sales', legend: 'none', anchor: 'H2', width: 600, seriesIn: 'rows' }), null);
  assert.match(validateArgs(schema('insert_chart'), { type: 'column' }), /Missing "range"/);
  assert.match(validateArgs(schema('insert_chart'), { range: 'A1:B5', type: 'histogram' }), /type must be one of/);
  assert.match(validateArgs(schema('insert_chart'), { range: 'A1:B5', width: 50 }), /width/);
  assert.equal(validateArgs(schema('update_chart'), { chartId: 'chart_1', title: 'Q1' }), null);
  assert.match(validateArgs(schema('update_chart'), { title: 'Q1' }), /Missing "chartId"/);
  assert.equal(validateArgs(schema('list_charts'), {}), null);
});

test('validateArgs: call_sheet_api only takes allowed methods', () => {
  assert.equal(validateArgs(schema('call_sheet_api'), { method: 'scroll', args: ['A500'] }), null);
  assert.equal(validateArgs(schema('call_sheet_api'), { method: 'setSheetZoom', args: [1.5], sheet: 'Data' }), null);
  for (const m of ['destroy', 'setConfig', 'create', 'refresh', 'insertImage', 'setCellValue', 'toJson'])
    assert.match(validateArgs(schema('call_sheet_api'), { method: m, args: [] }), /method must be one of/, m);
  assert.match(validateArgs(schema('call_sheet_api'), { method: 'scroll' }), /Missing "args"/);
  assert.match(validateArgs(schema('call_sheet_api'), { method: 'scroll', args: [{ targetRow: 5 }] }), /args\[0\]/);
});
