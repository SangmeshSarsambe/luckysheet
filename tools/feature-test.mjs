// Feature test of the public API in headless Edge, on test/fixtures/structure.json.
// Each operation runs on a freshly loaded workbook. For each one it records:
//   - the complete workbook state afterwards (cells with values/formats/styles, merges,
//     borders, row/column sizes and hiding, freeze, filter, conditional formats,
//     data validation, images), to compare between builds
//   - whether undo restores the state from before the operation exactly
//   - whether every formula value equals what a full recalculation gives
//   node tools/serve.mjs                       (in another terminal)
//   node tools/feature-test.mjs newhooks       -> data/feature-newhooks.json
//   node tools/feature-test.mjs orighooks
//   node tools/feature-test.mjs --diff orighooks newhooks
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

if (process.argv[2] === '--diff') {
  const [a, b] = [process.argv[3], process.argv[4]].map(e => JSON.parse(fs.readFileSync(`data/feature-${e}.json`, 'utf8')));
  const bi = new Map(b.ops.map(o => [o.name, o]));
  let n = 0;
  for (const x of a.ops) {
    const y = bi.get(x.name);
    if (!y) continue;
    const parts = [];
    if (JSON.stringify(x.after) !== JSON.stringify(y.after)) {
      const keys = new Set([...Object.keys(x.after || {}), ...Object.keys(y.after || {})]);
      const d = [...keys].filter(k => JSON.stringify((x.after || {})[k]) !== JSON.stringify((y.after || {})[k]));
      parts.push('state differs at ' + d.length + ': ' + d.slice(0, 6).map(k => `${k} ${String(JSON.stringify((x.after || {})[k]))} | ${String(JSON.stringify((y.after || {})[k]))}`).join('  ;  ').slice(0, 700));
    }
    if (JSON.stringify(x.result) !== JSON.stringify(y.result)) parts.push(`result ${String(JSON.stringify(x.result)).slice(0, 150)} | ${String(JSON.stringify(y.result)).slice(0, 150)}`);
    if (x.error !== y.error) parts.push(`error ${x.error} | ${y.error}`);
    if (x.undoOk !== y.undoOk) parts.push(`undo restores: ${x.undoOk} | ${y.undoOk}`);
    if (x.stale !== y.stale) parts.push(`stale formula values: ${x.stale} | ${y.stale}`);
    if (parts.length) { n++; console.log(`${x.name}\n    ${parts.join('\n    ')}`); }
  }
  console.log(n ? `${n} operation(s) behave differently` : 'every operation behaves the same in both builds');
  process.exit(0);
}

const engine = process.argv[2] || 'newhooks';
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', protocolTimeout: 600000, args: ['--window-size=1600,900'] });
const wait = ms => new Promise(r => setTimeout(r, ms));
const R = (r0, r1, c0, c1) => `{ row: [${r0}, ${r1}], column: [${c0}, ${c1}] }`;
const IMG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';

// name, code (runs with Main active), undo: whether undo is expected to restore
const ONLY = process.env.OPS ? new RegExp(process.env.OPS) : null;
const OPS = [
  ['bold A1:B3', `luckysheet.setRangeFormat('bl', 1, { range: ${R(0, 2, 0, 1)} })`],
  ['italic + underline', `luckysheet.setRangeFormat('it', 1, { range: ${R(0, 2, 0, 1)} }); luckysheet.setRangeFormat('un', 1, { range: ${R(0, 2, 0, 1)} })`],
  ['font colour', `luckysheet.setRangeFormat('fc', '#ff0000', { range: ${R(0, 4, 0, 2)} })`],
  ['background colour', `luckysheet.setRangeFormat('bg', '#ffff00', { range: ${R(0, 4, 0, 2)} })`],
  ['font size', `luckysheet.setRangeFormat('fs', 16, { range: ${R(0, 1, 0, 1)} })`],
  ['font family', `luckysheet.setRangeFormat('ff', 'Courier New', { range: ${R(0, 1, 0, 1)} })`],
  ['horizontal align centre', `luckysheet.setRangeFormat('ht', '0', { range: ${R(0, 9, 0, 1)} })`],
  ['vertical align top', `luckysheet.setRangeFormat('vt', '1', { range: ${R(0, 9, 0, 1)} })`],
  ['wrap text', `luckysheet.setRangeFormat('tb', '2', { range: ${R(0, 3, 2, 2)} })`],
  ['number format 0.00', `luckysheet.setRangeFormat('ct', { fa: '0.00', t: 'n' }, { range: ${R(0, 9, 1, 1)} })`],
  ['number format percent', `luckysheet.setRangeFormat('ct', { fa: '0%', t: 'n' }, { range: ${R(0, 4, 0, 0)} })`],
  ['number format currency', `luckysheet.setRangeFormat('ct', { fa: '"$"#,##0.00', t: 'n' }, { range: ${R(0, 9, 1, 1)} })`],
  ['date format on numbers', `luckysheet.setRangeFormat('ct', { fa: 'yyyy-MM-dd', t: 'd' }, { range: ${R(0, 2, 0, 0)} })`],
  ['text format then type 0012', `luckysheet.setRangeFormat('ct', { fa: '@', t: 's' }, { range: ${R(12, 12, 0, 0)} }); luckysheet.setCellValue(12, 0, '0012')`],
  ['borders: all', `luckysheet.setRangeFormat('bd', { borderType: 'border-all', style: '1', color: '#000000' }, { range: ${R(0, 3, 0, 2)} })`],
  ['borders: outside thick', `luckysheet.setRangeFormat('bd', { borderType: 'border-outside', style: '8', color: '#0000ff' }, { range: ${R(1, 5, 0, 1)} })`],
  ['merge all', `luckysheet.setRangeMerge('all', { range: ${R(12, 13, 3, 4)} })`],
  ['merge then unmerge', `luckysheet.setRangeMerge('all', { range: ${R(12, 13, 3, 4)} }); luckysheet.cancelRangeMerge({ range: ${R(12, 13, 3, 4)} })`],
  ['merge horizontal', `luckysheet.setRangeMerge('horizontal', { range: ${R(14, 15, 0, 2)} })`],
  ['set range values (block)', `luckysheet.setRangeValue([[11, 12], ['=A12+B12', 'text']], { range: ${R(11, 12, 0, 1)} })`],
  ['set cell value: formula', `luckysheet.setCellValue(11, 5, '=SUM(A1:B10)')`],
  ['set cell value: text, date, percent, bool', `luckysheet.setCellValue(11, 6, 'hello'); luckysheet.setCellValue(12, 6, '2026-11-15'); luckysheet.setCellValue(13, 6, '12.5%'); luckysheet.setCellValue(14, 6, 'TRUE')`],
  ['set cell value: object with style', `luckysheet.setCellValue(11, 7, { v: 42, bl: 1, fc: '#00ff00' })`],
  ['setCellFormat', `luckysheet.setCellFormat(0, 0, 'bg', '#00ffff')`],
  ['overwrite an input that formulas read', `luckysheet.setCellValue(4, 0, 50)`],
  ['overwrite a formula with a value', `luckysheet.setCellValue(0, 2, 7)`],
  ['clear range (inputs)', `luckysheet.clearRange({ range: ${R(0, 2, 0, 0)} })`],
  ['clear cell', `luckysheet.clearCell(3, 0)`],
  ['delete range, shift up', `luckysheet.deleteRange('up', { range: ${R(2, 3, 0, 0)} })`],
  ['delete range, shift left', `luckysheet.deleteRange('left', { range: ${R(5, 5, 0, 0)} })`],
  ['delete cell, shift up', `luckysheet.deleteCell('up', 1, 1)`],
  ['hide rows 3-4', `luckysheet.hideRow(2, 3)`],
  ['hide then show rows', `luckysheet.hideRow(2, 3); luckysheet.showRow(2, 3)`],
  ['hide column B', `luckysheet.hideColumn(1, 1)`],
  ['hide then show column', `luckysheet.hideColumn(1, 1); luckysheet.showColumn(1, 1)`],
  ['row height', `luckysheet.setRowHeight({ 0: 40, 3: 10 })`],
  ['column width', `luckysheet.setColumnWidth({ 0: 150, 2: 30 })`],
  ['freeze first row', `luckysheet.frozenFirstRow()`],
  ['freeze first column', `luckysheet.frozenFirstColumn()`],
  ['freeze rows 1-3', `luckysheet.frozenRowRange({ row_focus: 2, column_focus: 0 })`],
  ['freeze both', `luckysheet.setBothFrozen(true, { range: { row_focus: 1, column_focus: 1 } })`],
  ['freeze then cancel', `luckysheet.frozenFirstRow(); luckysheet.cancelFrozen()`],
  ['sort A1:B10 ascending by A', `luckysheet.setRangeSort('asc', { range: ${R(0, 9, 0, 1)} })`],
  ['sort A1:B10 descending by A', `luckysheet.setRangeSort('des', { range: ${R(0, 9, 0, 1)} })`],
  ['multi-sort by B desc', `luckysheet.setRangeSortMulti(false, [{ i: 1, sort: 'des' }], { range: ${R(0, 9, 0, 1)} })`],
  ['filter on', `luckysheet.setRangeFilter('open', { range: ${R(0, 9, 0, 1)} })`],
  ['filter on then off', `luckysheet.setRangeFilter('open', { range: ${R(0, 9, 0, 1)} }); luckysheet.setRangeFilter('close')`],
  ['conditional format > 5', `luckysheet.setRangeConditionalFormatDefault('greaterThan', { type: 'value', content: [5] }, { format: { textColor: '#ff0000', cellColor: '#ffff00' }, cellrange: [${R(0, 9, 0, 0)}] })`],
  ['conditional format text contains', `luckysheet.setRangeConditionalFormatDefault('textContains', { type: 'value', content: ['a'] }, { format: { textColor: '#0000ff', cellColor: null }, cellrange: [${R(0, 4, 2, 2)}] })`],
  ['conditional format data bar', `luckysheet.setRangeConditionalFormat('dataBar', { cellrange: [${R(0, 9, 1, 1)}], format: ['#638ec6', '#ffffff'] })`],
  ['conditional format then delete', `luckysheet.setRangeConditionalFormatDefault('greaterThan', { type: 'value', content: [5] }, { format: { textColor: '#ff0000', cellColor: '#ffff00' }, cellrange: [${R(0, 9, 0, 0)}] }); luckysheet.deleteRangeConditionalFormat(0)`],
  ['conditional format cells (getter)', `luckysheet.setRangeConditionalFormatDefault('greaterThan', { type: 'value', content: [5] }, { format: { textColor: '#ff0000', cellColor: '#ffff00' }, cellrange: [${R(0, 9, 0, 0)}] }); return JSON.stringify(luckysheet.getConditionFormatCells ? Object.keys(luckysheet.getConditionFormatCells() || {}).length : null)`],
  ['data validation dropdown', `luckysheet.setDataVerification({ type: 'dropdown', value1: 'a,b,c' }, { range: ${R(0, 2, 6, 6)} })`],
  ['data validation number between', `luckysheet.setDataVerification({ type: 'number', type2: 'bw', value1: '1', value2: '10' }, { range: ${R(0, 4, 0, 0)} })`],
  ['data validation then delete', `luckysheet.setDataVerification({ type: 'dropdown', value1: 'a,b' }, { range: ${R(0, 2, 6, 6)} }); luckysheet.deleteDataVerification({ range: ${R(0, 2, 6, 6)} })`],
  ['validateCellValue (evaluates a formula at a cell)', `return JSON.stringify(luckysheet.validateCellValue(luckysheet.__internals.h.luckysheetfile[window.__order('Main')], 20, 5, '=SUM(A1:A10)*2'))`],
  ['find "apple"', `return JSON.stringify(luckysheet.find('apple') || null)`],
  ['find a number', `return JSON.stringify((luckysheet.find('10') || []).map(c => [c.row, c.column]))`],
  ['replace in Data', `luckysheet.setSheetActive(window.__order('Data')); return JSON.stringify(luckysheet.replace('100', '150') || null)`],
  ['matrix flip up-down', `luckysheet.matrixOperation('flipUpDown', { range: ${R(0, 3, 0, 1)} })`],
  ['matrix transpose', `luckysheet.matrixOperation('transpose', { range: ${R(0, 1, 0, 1)} })`],
  ['matrix calculation plus 5', `luckysheet.matrixCalculation('plus', 5, { range: ${R(0, 2, 0, 1)} })`],
  ['matrix calculation multiply 2', `luckysheet.matrixCalculation('multiply', 2, { range: ${R(0, 2, 1, 1)} })`],
  ['insert image', `luckysheet.insertImage('${IMG}', { rowIndex: 15, colIndex: 3 })`],
  ['insert image then delete', `luckysheet.insertImage('${IMG}', { rowIndex: 15, colIndex: 3 }); await new Promise(r => setTimeout(r, 600)); const ids = Object.keys(luckysheet.__internals.h.luckysheetfile[window.__order('Main')].images || {}); if (ids.length) luckysheet.deleteImage({ idList: ids }); return ids.length`],
  ['sheet colour', `luckysheet.setSheetColor('#ff0000', { order: window.__order('Data') })`],
  ['sheet zoom', `luckysheet.setSheetZoom(1.5)`],
  ['sheet order', `const F = luckysheet.__internals.h.luckysheetfile; luckysheet.setSheetOrder([{ index: F[window.__order('Extra')].index, order: 0 }, { index: F[window.__order('Main')].index, order: 1 }, { index: F[window.__order('Data')].index, order: 2 }]); return luckysheet.__internals.h.luckysheetfile.map(s => s.name).join(',')`],
  ['workbook name', `luckysheet.setWorkbookName('Book X'); return luckysheet.getWorkbookName ? luckysheet.getWorkbookName() : null`],
  // ---- autofill (drag-fill) through the same object the fill handle uses ----
  ['autofill series down (1,2 -> 3..8)', `luckysheet.setCellValue(0, 6, 1); luckysheet.setCellValue(1, 6, 2); await window.__fill([0, 1, 6, 6], [2, 7, 6, 6], 'down', '1'); return luckysheet.flowdata().slice(0, 8).map(r => r[6] && r[6].v).join(',')`],
  ['autofill copy down (1,2 -> 1,2,1,2..)', `luckysheet.setCellValue(0, 6, 1); luckysheet.setCellValue(1, 6, 2); await window.__fill([0, 1, 6, 6], [2, 7, 6, 6], 'down', '0'); return luckysheet.flowdata().slice(0, 8).map(r => r[6] && r[6].v).join(',')`],
  ['autofill text with number (Item1 -> Item2..)', `luckysheet.setCellValue(0, 6, 'Item1'); await window.__fill([0, 0, 6, 6], [1, 4, 6, 6], 'down', '1'); return luckysheet.flowdata().slice(0, 5).map(r => r[6] && r[6].v).join(',')`],
  ['autofill dates by day', `luckysheet.setCellValue(0, 6, '2026-01-30'); await window.__fill([0, 0, 6, 6], [1, 4, 6, 6], 'down', '4'); return luckysheet.flowdata().slice(0, 5).map(r => r[6] && r[6].m).join(',')`],
  ['autofill dates by month', `luckysheet.setCellValue(0, 6, '2026-01-31'); await window.__fill([0, 0, 6, 6], [1, 4, 6, 6], 'down', '6'); return luckysheet.flowdata().slice(0, 5).map(r => r[6] && r[6].m).join(',')`],
  ['autofill formula down', `luckysheet.setCellValue(0, 6, '=A1*2'); await window.__fill([0, 0, 6, 6], [1, 9, 6, 6], 'down', '1'); return luckysheet.flowdata().slice(0, 10).map(r => r[6] && (r[6].f + '=' + r[6].v)).join(' ')`],
  ['autofill formula right', `luckysheet.setCellValue(11, 0, '=A1+B1'); await window.__fill([11, 11, 0, 0], [11, 11, 1, 4], 'right', '1'); return luckysheet.flowdata()[11].slice(0, 5).map(c => c && (c.f + '=' + c.v)).join(' ')`],
  ['autofill formula up', `luckysheet.setCellValue(20, 6, '=A10+1'); await window.__fill([20, 20, 6, 6], [16, 19, 6, 6], 'up', '1'); return luckysheet.flowdata().slice(16, 21).map(r => r[6] && (r[6].f + '=' + r[6].v)).join(' ')`],
  ['autofill formula left', `luckysheet.setCellValue(11, 9, '=E1+1'); await window.__fill([11, 11, 9, 9], [11, 11, 6, 8], 'left', '1'); return luckysheet.flowdata()[11].slice(6, 10).map(c => c && (c.f + '=' + c.v)).join(' ')`],
  ['autofill formats only', `luckysheet.setRangeFormat('bg', '#00ff00', { range: ${R(0, 0, 0, 0)} }); await window.__fill([0, 0, 0, 0], [1, 3, 0, 0], 'down', '2'); return luckysheet.flowdata().slice(0, 4).map(r => r[0] && r[0].bg + ':' + r[0].v).join(',')`],
  // ---- copy / paste / cut ----
  ['copy formulas C1:C3 -> J5', `await window.__paste('copy', [0, 2, 2, 2], [4, 9]); return luckysheet.flowdata().slice(4, 7).map(r => r[9] && (r[9].f + '=' + r[9].v)).join(' ')`],
  ['copy values+formats A1:B3 -> H1', `luckysheet.setRangeFormat('bl', 1, { range: ${R(0, 0, 0, 1)} }); await window.__paste('copy', [0, 2, 0, 1], [0, 7]); return luckysheet.flowdata().slice(0, 3).map(r => [r[7] && r[7].v, r[7] && r[7].bl].join('/')).join(',')`],
  ['paste values only C1:C3 -> J5', `await window.__paste('values', [0, 2, 2, 2], [4, 9]); return luckysheet.flowdata().slice(4, 7).map(r => r[9] && (r[9].f + '=' + r[9].v)).join(' ')`],
  ['cut A1:A3 -> H1 (references follow)', `await window.__paste('cut', [0, 2, 0, 0], [0, 7]); return [luckysheet.getCellValue(0, 2, { type: 'f' }), luckysheet.getCellValue(0, 2)].join(' = ')`],
  ['cut a formula C2 -> J2', `await window.__paste('cut', [1, 1, 2, 2], [1, 9]); return [luckysheet.getCellValue(1, 9, { type: 'f' }), luckysheet.getCellValue(1, 9), luckysheet.getCellValue(7, 2)].join(' | ')`],
  ['copy a block from Data into Main', `luckysheet.setSheetActive(window.__order('Data')); window.__copyFrom = luckysheet.__internals.h.currentSheetIndex; luckysheet.setSheetActive(window.__order('Main')); await window.__paste('copy', [0, 4, 0, 1], [20, 0], window.__copyFrom); return luckysheet.flowdata().slice(20, 25).map(r => r[1] && (r[1].f + '=' + r[1].v)).join(' ')`],
  ['refreshFormula (full recalculation)', `await new Promise(res => { let d = false; const f = () => { if (!d) { d = true; res(); } }; try { luckysheet.refreshFormula(f); } catch (e) { f(); } setTimeout(f, 1500); })`],
  // getters (read-only)
  ['getCellValue', `return [luckysheet.getCellValue(0, 2), luckysheet.getCellValue(0, 2, { type: 'f' }), luckysheet.getCellValue(0, 2, { type: 'm' }), luckysheet.getCellValue(3, 2)]`],
  ['getRangeValue', `return JSON.stringify(luckysheet.getRangeValue({ range: ${R(0, 2, 0, 2)} }).map(r => r.map(c => c && [c.v, c.f])))`],
  ['getRangeArray', `return JSON.stringify([luckysheet.getRangeArray('oneDimensional', { range: ${R(0, 2, 0, 1)} }), luckysheet.getRangeArray('twoDimensional', { range: ${R(0, 1, 0, 2)} })])`],
  ['getRangeJson', `return JSON.stringify(luckysheet.getRangeJson(true, { range: ${R(0, 2, 0, 1)} }))`],
  ['getRangeDiagonal', `return JSON.stringify(luckysheet.getRangeDiagonal('normal', { range: ${R(0, 2, 0, 2)} }))`],
  ['getRangeBoolean', `return JSON.stringify(luckysheet.getRangeBoolean({ range: ${R(0, 2, 0, 1)} }))`],
  ['getRangeAxis / getRangeByTxt / getTxtByRange', `return JSON.stringify([luckysheet.getRangeByTxt('A1:B3'), luckysheet.getTxtByRange([${R(0, 2, 0, 1)}])])`],
  ['getSheetData size', `const d = luckysheet.getSheetData(); return [d.length, d[0].length]`],
  ['getConfig after row height', `luckysheet.setRowHeight({ 1: 33 }); return JSON.stringify(luckysheet.getConfig().rowlen)`],
  ['getRowHeight / getColumnWidth', `return JSON.stringify([luckysheet.getRowHeight([0, 1]), luckysheet.getColumnWidth([0, 1])])`],
  ['toJson round trip', `const j = luckysheet.toJson(); return [j.data.length, j.data.map(s => s.name).join(','), (j.data[0].celldata || []).length]`],
  ['transToCellData / transToData', `const cd = luckysheet.transToCellData(luckysheet.getSheetData()); const d = luckysheet.transToData(cd); return [cd.length, d.length, d[0].length, JSON.stringify(d[0][2] && d[0][2].v)]`],
  ['getAllSheets formulas', `return luckysheet.getAllSheets().map(s => s.name + ':' + (s.calcChain || []).length).join(',')`],
];

const out = { engine, ops: [] };
async function freshPage() {
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 900 });
  page.__errors = [];
  page.on('pageerror', e => page.__errors.push(String(e.message).slice(0, 160)));
  page.on('dialog', d => d.dismiss());
  await page.goto(`http://127.0.0.1:8765/devpage/index.html?engine=${engine}&data=../test/fixtures/structure.json`, { timeout: 0 });
  await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 120000, polling: 100 });
  await wait(500);
  await page.evaluate(() => {
    const I = luckysheet.__internals;
    window.__order = n => I.h.luckysheetfile.findIndex(s => s.name === n);
    window.__go = n => luckysheet.setSheetActive(window.__order(n));
    window.__snap = () => {
      const st = {};
      const pick = (o, ks) => { const r = {}; for (const k of ks) if (o && o[k] != null && JSON.stringify(o[k]) !== '{}' && JSON.stringify(o[k]) !== '[]') r[k] = o[k]; return r; };
      for (const sh of I.h.luckysheetfile) {
        const p = sh.name + '.';
        st[p + '#order'] = sh.order;
        st[p + '#cfg'] = pick(sh.config || {}, ['merge', 'rowlen', 'columnlen', 'rowhidden', 'colhidden', 'borderInfo', 'customHeight', 'customWidth']);
        st[p + '#frozen'] = sh.frozen || null;
        const _e = x => x == null || (typeof x === 'object' && Object.keys(x).length === 0) ? null : x;
        st[p + '#filter'] = [_e(sh.filter_select), _e(sh.filter)];
        st[p + '#cf'] = _e(sh.luckysheet_conditionformat_save);
        st[p + '#dv'] = _e(sh.dataVerification);
        st[p + '#images'] = sh.images ? Object.keys(sh.images).length : 0;
        st[p + '#color'] = sh.color || null;
        st[p + '#zoom'] = sh.zoomRatio || null;
        st[p + '#hide'] = sh.hide || 0;
        const data = sh.data;
        if (!Array.isArray(data)) continue;
        for (let r = 0; r < data.length; r++) { const row = data[r]; if (!row) continue; for (let c = 0; c < row.length; c++) {
          const cell = row[c];
          if (cell == null) continue;
          const v = cell.v;
          const e = pick(cell, ['f', 'm', 'ct', 'bl', 'it', 'un', 'cl', 'fc', 'bg', 'fs', 'ff', 'ht', 'vt', 'tb', 'tr', 'mc', 'ps']);
          if (v != null) e.v = typeof v === 'number' ? Math.round(v * 1e9) / 1e9 : v;
          if (Object.keys(e).length) st[p + r + '_' + c] = e;
        } }
      }
      return st;
    };
    // autofill: copy block [r0, r1, c0, c1] into apply block, in direction, with type
    window.__fill = async (src, dst, dir, type) => {
      const d = I.dropCell;
      d.copyRange = { row: [src[0], src[1]], column: [src[2], src[3]] };
      d.applyRange = { row: [dst[0], dst[1]], column: [dst[2], dst[3]] };
      d.direction = dir; d.applyType = type;
      I.h.luckysheet_select_save = [{ row: [Math.min(src[0], dst[0]), Math.max(src[1], dst[1])], column: [Math.min(src[2], dst[2]), Math.max(src[3], dst[3])], row_focus: src[0], column_focus: src[2] }];
      await d.update();
      await new Promise(r => setTimeout(r, 300));
    };
    // copy/cut/paste-values of block [r0, r1, c0, c1] to top-left [r, c] on the active sheet
    window.__paste = async (mode, src, at, fromSheet) => {
      const save = { dataSheetIndex: fromSheet || I.h.currentSheetIndex, copyRange: [{ row: [src[0], src[1]], column: [src[2], src[3]] }], RowlChange: false, HasMC: false };
      I.h.luckysheet_copy_save = save;
      I.h.luckysheet_select_save = [{ row: [at[0], at[0]], column: [at[1], at[1]], row_focus: at[0], column_focus: at[1] }];
      if (mode === 'cut') { I.h.luckysheet_paste_iscut = true; await I.selection.pasteHandlerOfCutPaste(save); I.h.luckysheet_paste_iscut = false; }
      else if (mode === 'values') await I.selection.pasteHandlerOfCopyPasteValues(save);
      else await I.selection.pasteHandlerOfCopyPaste(save);
      await new Promise(r => setTimeout(r, 300));
    };
    window.__stale = () => {
      const vals = () => { const o = {}; for (const sh of I.h.luckysheetfile) { if (!Array.isArray(sh.data)) continue; sh.data.forEach((row, r) => row && row.forEach((c, k) => { if (c && c.f != null) o[sh.name + r + '_' + k] = c.v; })); } return o; };
      const a = vals();
      I.p.execFunctionGroup(undefined, undefined, undefined, undefined, undefined, false, undefined, true); I.p.groupValuesRefresh(); I.p.execFunctionGlobalData = null;
      const b = vals();
      const same = (x, y) => x === y || (typeof x === 'number' && typeof y === 'number' && Math.abs(x - y) <= 1e-9 * Math.max(1, Math.abs(x))) || JSON.stringify(x) === JSON.stringify(y);
      return Object.keys(b).filter(k => !same(a[k], b[k])).map(k => `${k}: ${JSON.stringify(a[k])} -> ${JSON.stringify(b[k])}`);
    };
  });
  for (const s of ['Data', 'Extra', 'Main']) { await page.evaluate(x => window.__go(x), s); await wait(250); }
  return page;
}
let problems = 0;
try {
  for (const [name, code] of OPS) {
    if (ONLY && !ONLY.test(name)) continue;
    const page = await freshPage();
    const before = await page.evaluate(() => window.__snap());
    const historyBefore = await page.evaluate(() => luckysheet.__internals.h.jfredo.length);
    let result = null, error = null;
    try { result = await page.evaluate(`(async () => { ${code} })()`); } catch (e) { error = String(e.message).split('\n')[0].slice(0, 160); }
    await wait(700);
    const after = await page.evaluate(() => window.__snap());
    const recorded = await page.evaluate(() => luckysheet.__internals.h.jfredo.length) - historyBefore;
    // undo every history entry the operation recorded
    for (let i = 0; i < recorded; i++) { await page.evaluate(() => { window.__go('Main'); luckysheet.undo(); }); await wait(500); }
    const undone = await page.evaluate(() => window.__snap());
    const undoDiff = Object.keys({ ...before, ...undone }).filter(k => JSON.stringify(before[k]) !== JSON.stringify(undone[k]) && !/#zoom$/.test(k));
    const changed = Object.keys({ ...before, ...after }).filter(k => JSON.stringify(before[k]) !== JSON.stringify(after[k])).length;
    // stale values are checked on a fresh copy with the operation applied (no undo)
    const page2 = await freshPage();
    try { await page2.evaluate(`(async () => { ${code} })()`); } catch (e) { }
    await wait(700);
    const stale = await page2.evaluate(() => window.__stale());
    const errs = [...page.__errors, ...page2.__errors];
    await page.close(); await page2.close();
    const undoOk = recorded === 0 ? (changed === 0 ? 'no change' : 'no undo entry') : (undoDiff.length === 0 ? 'yes' : 'NO: ' + undoDiff.slice(0, 4).map(k => `${k} ${String(JSON.stringify(before[k])).slice(0, 80)} vs ${String(JSON.stringify(undone[k])).slice(0, 80)}`).join(' ; '));
    const bad = error || errs.length || stale.length || /^NO/.test(undoOk);
    if (bad) problems++;
    out.ops.push({ name, result, error, after, changed, undoOk, stale: stale.length, staleList: stale.slice(0, 5), pageErrors: errs });
    console.log(`${name.padEnd(42)} changed ${String(changed).padStart(3)}  undo: ${undoOk.slice(0, 120)}${stale.length ? '  STALE: ' + stale.slice(0, 3).join(' ; ') : ''}${error ? '  ERROR ' + error : ''}${errs.length ? '  page errors: ' + errs.slice(0, 2).join(' | ') : ''}${result != null ? '  -> ' + String(typeof result === 'string' ? result : JSON.stringify(result)).slice(0, 110) : ''}`);
  }
} finally { await browser.close(); }
fs.writeFileSync(`data/feature-${engine}.json`, JSON.stringify(out));
console.log(`\n${engine}: ${problems} operation(s) with a problem (error, stale value, or undo not restoring)`);
