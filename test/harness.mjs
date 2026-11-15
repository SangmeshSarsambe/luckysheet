// Headless harness: loads dist/luckysheet.umd.js into jsdom and exposes engine
// internals (formula engine `p`, store `h`, config `me`, ...) for tests.
// Internals are reached by patching the bundle text in memory only.
import fs from 'node:fs';
import { JSDOM } from 'jsdom';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);

export function loadEngine(file = 'dist/luckysheet.umd.hooks.js') {
  const dom = new JSDOM('<!doctype html><html><body><div id="luckysheet"></div></body></html>', {
    runScripts: 'outside-only', pretendToBeVisual: true, url: 'http://localhost/'
  });
  const { window } = dom;
  window.eval(fs.readFileSync('node_modules/jquery/dist/jquery.js', 'utf8'));
  window.Worker = class { postMessage() {} terminate() {} };
  window.localforage = { getItem: async () => null, setItem: async () => null };
  window.markConditionalFormatDirty = () => {};
  window.HTMLCanvasElement.prototype.getContext = () => null;
  let src = fs.readFileSync(file, 'utf8');
  // The original bundle has no test hook: patch its last statement to expose the engine.
  // Builds made from src/index.hooks.js already provide luckysheet.__internals.
  if (src.lastIndexOf('return lv();') > -1 && src.indexOf('__internals') < 0) {
    const tail = 'return lv();';
    const at = src.lastIndexOf(tail);
    if (at < 0) throw new Error('bundle tail not found');
    src = src.slice(0, at) +
      'var __ex = lv(); __ex.__internals = { get p() { return p }, get h() { return h }, get me() { return me },' +
      ' get ve() { return ve }, get ne() { return ne }, get we() { return we }, nr: nr, Ye: Ye, Ft: Ft, initFunctions: t1 };' +
      ' return __ex;' + src.slice(at + tail.length);
  }
  window.eval(src + '\n;window.luckysheet = luckysheet;');
  window.luckysheet.__internals.initFunctions();
  return { window, luckysheet: window.luckysheet, ...window.luckysheet.__internals, I: window.luckysheet.__internals };
}

// Build a minimal workbook directly in the store (no UI). sheets: [{name, cells: {A1: 5, B1: '=A1*2'}}]
export function setWorkbook(eng, sheets) {
  const { I } = eng;
  const h = I.h;
  const files = sheets.map((s, n) => {
    const rows = s.rows || 50, cols = s.cols || 12;
    const data = Array.from({ length: rows }, () => new Array(cols).fill(null));
    const calcChain = [];
    for (const [addr, val] of Object.entries(s.cells || {})) {
      const m = /^([A-Z]+)(\d+)$/.exec(addr);
      let c = 0; for (const ch of m[1]) c = c * 26 + ch.charCodeAt(0) - 64;
      const r = +m[2] - 1; c -= 1;
      if (typeof val === 'string' && val[0] === '=') { data[r][c] = { f: val, v: null }; calcChain.push({ r, c, index: String(n) }); }
      else data[r][c] = { v: val, m: String(val), ct: { fa: 'General', t: typeof val === 'number' ? 'n' : 'g' } };
    }
    return { name: s.name, index: String(n), order: n, status: n === 0 ? 1 : 0, data, calcChain, config: {}, load: '1', row: rows, column: cols };
  });
  h.luckysheetfile = files;
  h.currentSheetIndex = '0';
  h.flowdata = files[0].data;
  h.config = {};
  I.ne.allowUpdate = false;
  const p = I.p;
  p.execFunctionGlobalData = null; p.execFunctionExist = null; p.groupValuesRefreshData = [];
  p.cellTextToIndexList = {};
  if (p._dependencyInvalidate) { p._formulaDependencyIndex = null; p._depIndexPrimed = false; }
  eng.window.luckysheet_getcelldata_cache = null;
  eng.window.luckysheet_dependentsheets_cache = null;
  return files;
}
export function cellValue(eng, sheet, addr) {
  const m = /^([A-Z]+)(\d+)$/.exec(addr);
  let c = 0; for (const ch of m[1]) c = c * 26 + ch.charCodeAt(0) - 64;
  const cell = eng.I.h.luckysheetfile[sheet].data[+m[2] - 1][c - 1];
  return cell == null ? null : cell.v;
}
