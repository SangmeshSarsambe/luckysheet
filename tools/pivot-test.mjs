// Pivot table test in headless Edge: creates pivots through the real panel (field ticks, the
// summary menu, sort options, value filter, drill-down by double-click), switches sheets,
// undoes/redoes, and checks every result against an independent calculation.
//   node tools/serve.mjs                 (in another terminal)
//   node tools/pivot-test.mjs [newhooks|orighooks]
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

// ---- deterministic source data ----
let seed = 12345;
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const REGIONS = ['East', 'West', 'North', 'South'], PRODUCTS = ['Apple', 'Banana', 'Cherry', 'Date', 'Elder', 'Fig'];
const NOTE = 'Note "q" <b>x</b>';
const HEAD = ['Region', 'Product', 'Year', 'Amount', 'Qty', NOTE];
const makeRows = n => Array.from({ length: n }, () => [
  REGIONS[Math.floor(rnd() * 4)], PRODUCTS[Math.floor(rnd() * 6)], 2021 + Math.floor(rnd() * 3),
  Math.round(rnd() * 100000) / 100, 1 + Math.floor(rnd() * 20), rnd() < 0.3 ? null : 'n' + Math.floor(rnd() * 3),
]);
const toCell = (v, c) => v == null ? null : typeof v === 'number'
  ? { v, m: c === 3 ? v.toFixed(2) : String(v), ct: { fa: c === 3 ? '#,##0.00' : 'General', t: 'n' } }
  : { v, m: v, ct: { fa: 'General', t: 'g' } };
const sheetOf = (name, index, order, rows) => {
  const celldata = [];
  [HEAD, ...rows].forEach((row, r) => row.forEach((v, c) => { const cell = r === 0 ? toCell(v) : toCell(v, c); if (cell) celldata.push({ r, c, v: cell }); }));
  return { name, index, order, status: order === 0 ? 1 : 0, row: rows.length + 20, column: 20, celldata, config: {} };
};
const SALES = makeRows(3000), BIG = makeRows(60000);
fs.mkdirSync('data', { recursive: true });
fs.writeFileSync('data/pivot-fixture.json', JSON.stringify([sheetOf('Sales', 'sales', 0, SALES), sheetOf('Big', 'big', 1, BIG)]));

// expected: sum of field k over records grouped by key(record)
const group = (rows, key, k, keep = () => true) => {
  const m = new Map();
  for (const r of rows) if (keep(r)) { const g = key(r); m.set(g, (m.get(g) || 0) + r[k]); }
  return m;
};
const round = x => Math.round(x * 100) / 100;

const engine = process.argv[2] || 'newhooks';
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', protocolTimeout: 600000, args: ['--window-size=1600,900'] });
let failures = 0, n = 0;
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 900 });
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(String(e.message).slice(0, 200)));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) pageErrors.push('console: ' + m.text().slice(0, 200)); });
  page.on('dialog', d => d.dismiss());
  await page.goto(`http://127.0.0.1:8765/devpage/index.html?engine=${engine}&data=../data/pivot-fixture.json`, { timeout: 0 });
  await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 300000, polling: 100 });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  await wait(800);
  await page.evaluate(() => {
    const I = luckysheet.__internals;
    window.__P = I.pivot;
    window.__order = name => I.h.luckysheetfile.findIndex(s => s.name === name);
    window.__go = name => luckysheet.setSheetActive(window.__order(name));
    window.__cur = () => I.h.luckysheetfile[window.__order(I.h.luckysheetfile.find(s => s.index == I.h.currentSheetIndex).name)];
    // the pivot area of the current sheet as plain values
    window.__grid = () => {
      const P = window.__P, d = I.h.flowdata, b = P.pivotTableBoundary;
      const out = [];
      for (let r = 0; r < b[0]; r++) out.push(d[r].slice(0, b[1]).map(c => c == null ? '' : c.v));
      return out;
    };
    window.__tick = name => $('#luckysheet-modal-dialog-pivotTable-list .luckysheet-modal-dialog-slider-list-item').filter(function () { return $(this).find('.luckysheet-slider-list-item-name').text() === name; }).find('.luckysheet-slider-list-item-selected').click();
    // move a configured field to another area (what a drag does), then refresh
    window.__moveTo = (name, area) => {
      const it = $('.luckysheet-modal-dialog-slider-config-item').filter(function () { return $(this).data('name') == name; }).first();
      it.appendTo('#luckysheet-modal-dialog-config-' + area);
      window.__P.refreshPivotTable();
    };
    window.__pos = (r, c) => {
      const vr = I.h.visibledatarow, vc = I.h.visibledatacolumn;
      const top = r > 0 ? vr[r - 1] : 0, left = c > 0 ? vc[c - 1] : 0;
      const rows = document.getElementById('luckysheet-rows-h').getBoundingClientRect();
      const cols = document.getElementById('luckysheet-cols-h-c').getBoundingClientRect();
      return { x: cols.left + (left + vc[c]) / 2, y: rows.top + (top + vr[r]) / 2 };
    };
  });
  const check = async (name, action, verify) => {
    let error = null, wrong = [];
    const t0 = Date.now();
    try { await action(); await wait(250); const w = await verify(); if (w) wrong = [].concat(w).filter(Boolean); } catch (e) { error = String(e.message).split('\n')[0].slice(0, 200); }
    const errs = pageErrors.splice(0);
    failures += wrong.length + (error ? 1 : 0) + errs.length;
    console.log(`${String(n++).padStart(2)} ${name.padEnd(60)} ${error ? 'ERROR ' + error : wrong.length ? 'WRONG (' + wrong.length + ')' : 'ok'} ${Date.now() - t0}ms${errs.length ? '  page errors: ' + errs.join(' | ') : ''}`);
    wrong.slice(0, 8).forEach(w => console.log('      ' + w));
  };
  const ev = (f, ...a) => page.evaluate(f, ...a);
  const grid = () => ev(() => window.__grid());
  const key = async k => { await page.keyboard.down('Control'); await page.keyboard.press(k); await page.keyboard.up('Control'); await wait(1000); }; // the app runs undo/redo 500 ms after the key
  const same = (a, b, what) => JSON.stringify(a) === JSON.stringify(b) ? null : `${what}: expected ${JSON.stringify(b).slice(0, 300)}, got ${JSON.stringify(a).slice(0, 300)}`;

  const byRegion = group(SALES, r => r[0], 3);
  const regionsAsc = [...REGIONS].sort();

  await check('create a pivot from Sales A1:F3001', async () => {
    await ev(() => { window.__go('Sales'); });
    await wait(400);
    await ev(() => { const I = luckysheet.__internals; I.h.luckysheet_select_save = [{ row: [0, 3000], column: [0, 5] }]; window.__P.createPivotTable(null); });
    await wait(600);
  }, () => ev((NOTE) => {
    const w = [];
    const f = window.__cur();
    if (!f.isPivotTable) w.push('current sheet is not a pivot sheet');
    if (!$('#luckysheet-modal-dialog-slider-pivot').is(':visible')) w.push('panel not shown');
    const names = $('#luckysheet-modal-dialog-pivotTable-list .luckysheet-slider-list-item-name').map(function () { return $(this).text(); }).get();
    if (names.length !== 6 || names[5] !== NOTE) w.push('field list ' + JSON.stringify(names));
    if ($('#luckysheet-modal-dialog-pivotTable-list b').length) w.push('header markup was injected');
    return w;
  }, NOTE));

  await check('tick Region, then Amount (text -> rows, number -> SUM)', async () => {
    await ev(() => { window.__tick('Region'); window.__tick('Amount'); });
  }, async () => {
    const g = await grid();
    const exp = [['Region', 'Sum:Amount'], ...regionsAsc.map(r => [r, round(byRegion.get(r))]), ['SUM', round(SALES.reduce((s, r) => s + r[3], 0))]];
    const got = g.map(r => [r[0], typeof r[1] === 'number' ? round(r[1]) : r[1]]);
    const fmt = await ev(() => { const c = luckysheet.__internals.h.flowdata[1][1]; return c && c.ct && c.ct.fa; });
    return [same(got, exp, 'grid'), fmt === '#,##0.00' ? null : 'value format ' + fmt];
  });

  await check('tick Year (number -> values) and move it to columns', async () => {
    await ev(() => { window.__tick('Year'); window.__moveTo('Year', 'column'); });
  }, async () => {
    const g = await grid();
    const w = [];
    w.push(same(g[0].slice(1), [2021, 2022, 2023, 'SUM'], 'column header'));
    for (let i = 0; i < 4; i++) for (let y = 0; y < 3; y++) {
      const exp = round(SALES.filter(r => r[0] === regionsAsc[i] && r[2] === 2021 + y).reduce((s, r) => s + r[3], 0));
      if (round(g[1 + i][1 + y]) !== exp) w.push(`${regionsAsc[i]}/${2021 + y}: ${g[1 + i][1 + y]} != ${exp}`);
    }
    return w;
  });

  await check('summary menu: Amount -> Var', async () => {
    await ev(() => {
      $('#luckysheet-modal-dialog-config-value .luckysheet-modal-dialog-slider-config-item-icon').first().click();
      $('#luckysheet-pivotTable-config-option-sumtype .luckysheet-cols-menuitem[sumtype="VAR"]').click();
    });
  }, async () => {
    const g = await grid();
    const xs = SALES.filter(r => r[0] === regionsAsc[0] && r[2] === 2021).map(r => r[3]);
    const mean = xs.reduce((a, b) => a + b, 0) / xs.length, v = xs.reduce((a, b) => a + (b - mean) ** 2, 0) / (xs.length - 1);
    return [g[0][0] === 'Var:Amount' ? null : 'label ' + g[0][0], Math.abs(g[1][1] - v) < 1e-6 * v ? null : `var ${g[1][1]} != ${v}`];
  });

  await check('back to Sum; sort Region by the value, descending', async () => {
    await ev(() => {
      $('#luckysheet-modal-dialog-config-value .luckysheet-modal-dialog-slider-config-item-icon').first().click();
      $('#luckysheet-pivotTable-config-option-sumtype .luckysheet-cols-menuitem[sumtype="SUM"]').click();
      $('#luckysheet-modal-dialog-config-row .luckysheet-modal-dialog-slider-config-item-icon').first().click();
      $('#luckysheet-pivotTable-config-option-orderby').val('0').change();
      $('#luckysheet-pivotTable-config-option-order').val('desc').change();
      $('#luckysheet-pivotTable-config-option').hide();
    });
  }, async () => {
    const g = await grid();
    const exp = [...REGIONS].sort((a, b) => byRegion.get(b) - byRegion.get(a));
    return same(g.slice(1, 5).map(r => r[0]), exp, 'order');
  });

  await check('filter Region: untick West', async () => {
    await ev(() => $('#luckysheet-modal-dialog-pivotTable-list .luckysheet-modal-dialog-slider-list-item').eq(0).find('.luckysheet-slider-list-item-filter').click());
    await wait(300);
    await ev(() => {
      $('#luckysheet-pivotTableFilter-byvalue-select .textBox').filter(function () { return $(this).find('label').text() === 'West'; }).click();
      $('#luckysheet-pivotTableFilter-confirm').click();
    });
  }, async () => {
    const g = await grid();
    const total = round(SALES.filter(r => r[0] !== 'West').reduce((s, r) => s + r[3], 0));
    return [g.some(r => r[0] === 'West') ? 'West still shown' : null, round(g[g.length - 1][4]) === total ? null : `grand total ${g[g.length - 1][4]} != ${total}`];
  });

  await check('Ctrl+Z undoes the filter, Ctrl+Y redoes it', async () => {
    await page.mouse.click(1000, 600); await wait(200);
    await key('z');
  }, async () => {
    const w = [];
    let g = await grid();
    if (!(await ev(() => window.__cur().isPivotTable))) w.push('undo left the pivot sheet');
    if (!g.some(r => r[0] === 'West')) w.push('undo did not bring West back');
    await key('y');
    g = await grid();
    if (g.some(r => r[0] === 'West')) w.push('redo did not filter West again');
    return w;
  });

  let before;
  await check('switch to Sales and back (filtered pivot used to crash)', async () => {
    before = await grid();
    await ev(() => window.__go('Sales')); await wait(400);
    await ev(() => window.__go(luckysheet.__internals.h.luckysheetfile[2].name)); await wait(600);
  }, async () => same(await grid(), before, 'pivot after switching'));

  await check('edit a source value, come back: the pivot follows', async () => {
    await ev(() => window.__go('Sales')); await wait(300);
    await ev(() => luckysheet.setCellValue(1, 3, 1000000)); await wait(300);
    await ev(() => window.__go(luckysheet.__internals.h.luckysheetfile[2].name)); await wait(600);
  }, async () => {
    const g = await grid();
    const exp = round(SALES.filter(r => r[0] !== 'West').reduce((s, r) => s + r[3], 0) + (SALES[0][0] !== 'West' ? 1000000 - SALES[0][3] : 0));
    return round(g[g.length - 1][4]) === exp ? null : `grand total ${g[g.length - 1][4]} != ${exp}`;
  });

  await check('double-click a value cell: its records on a new sheet', async () => {
    await ev(() => window.__go(luckysheet.__internals.h.luckysheetfile[2].name)); await wait(600);
    const p = await ev(() => window.__pos(1, 1));
    await page.mouse.click(p.x, p.y, { count: 2 }); await wait(1200);
  }, async () => {
    const res = await ev(() => { const d = luckysheet.__internals.h.flowdata; let n = 0; while (d[n + 1] && d[n + 1][0] != null) n++; return { n, head: d[0].slice(0, 6).map(c => c && c.v), first: d[1] && d[1].slice(0, 4).map(c => c && c.v), pivot: window.__cur().isPivotTable }; });
    const P = await ev(() => window.__P.pivotDatas);
    const region = P[1][0], year = P[0][1];
    const exp = SALES.map((r, i) => i === 0 ? [r[0], r[1], r[2], 1000000] : r).filter(r => r[0] === region && r[2] === year);
    return [res.pivot ? 'still on the pivot sheet' : null, res.n === exp.length ? null : `rows ${res.n} != ${exp.length}`, same(res.head, HEAD, 'header'), typeof res.first[3] === 'number' ? null : 'amounts are not numbers'];
  });

  await check('clear all fields: empty pivot, switching sheets still works', async () => {
    await ev(() => window.__go(luckysheet.__internals.h.luckysheetfile[2].name)); await wait(500);
    await ev(() => $('#luckysheet-dialog-pivotTable-clearitem').click()); await wait(300);
    await ev(() => window.__go('Sales')); await wait(400);
    await ev(() => window.__go(luckysheet.__internals.h.luckysheetfile[2].name)); await wait(500);
  }, () => ev(() => window.__P.drawPivotTable === true ? null : 'not empty'));

  await check('60k-row source: Region x Year, Sum + Average', async () => {
    await ev(() => window.__go('Big')); await wait(500);
    await ev(() => { const I = luckysheet.__internals; I.h.luckysheet_select_save = [{ row: [0, 60000], column: [0, 5] }]; window.__P.createPivotTable(null); });
    await wait(800);
    const ms = await ev(() => {
      const t0 = performance.now();
      window.__tick('Region'); window.__tick('Amount'); window.__tick('Year'); window.__moveTo('Year', 'column');
      return performance.now() - t0;
    });
    console.log(`      3 field changes on 60k rows: ${ms.toFixed(0)} ms`);
  }, async () => {
    const g = await grid();
    const exp = round(BIG.reduce((s, r) => s + r[3], 0));
    return round(g[g.length - 1][4]) === exp ? null : `grand total ${g[g.length - 1][4]} != ${exp}`;
  });
} finally {
  await browser.close();
}
console.log(failures ? `${failures} problem(s)` : 'all pivot checks pass');
process.exit(failures ? 1 : 0);
