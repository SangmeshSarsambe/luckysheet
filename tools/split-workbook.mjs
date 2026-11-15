// Splits a huge workbook JSON (top-level array of sheet objects) into one minified
// file per sheet without ever holding the whole file as one string (it can exceed
// the JS string limit). Usage: node tools/split-workbook.mjs <workbook.json> <outDir>
// Writes <outDir>/sheet-NN.json and <outDir>/summary.json.
import fs from 'node:fs';
import path from 'node:path';

const [src = 'generated-sheets.json', outDir = 'data/sheets'] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const fd = fs.openSync(src, 'r');
const CHUNK = 64 << 20;
const buf = Buffer.allocUnsafe(CHUNK);
let depth = 0, inStr = false, esc = false;
let parts = [];          // buffers of the element being collected
let collecting = false;
const summary = [];
let n = 0;

function finish() {
  const text = Buffer.concat(parts).toString('utf8');
  parts = [];
  const sheet = JSON.parse(text);
  const cd = sheet.celldata || [];
  let formulas = 0, maxR = 0, maxC = 0, withValue = 0;
  const fnCount = {};
  const samples = [];
  for (const c of cd) {
    if (c.r > maxR) maxR = c.r;
    if (c.c > maxC) maxC = c.c;
    const v = c.v;
    if (v && v.v != null && v.v !== '') withValue++;
    if (v && typeof v.f === 'string') {
      formulas++;
      if (samples.length < 6 && formulas % 997 === 1) samples.push(v.f.slice(0, 160));
      const m = v.f.match(/[A-Z][A-Z0-9.]*(?=\()/g);
      if (m) for (const f of m) fnCount[f] = (fnCount[f] || 0) + 1;
    }
  }
  const file = `sheet-${String(n).padStart(2, '0')}.json`;
  fs.writeFileSync(path.join(outDir, file), JSON.stringify(sheet));
  summary.push({
    file, name: sheet.name, index: sheet.index, order: sheet.order, status: sheet.status,
    row: sheet.row, column: sheet.column, cells: cd.length, withValue, formulas,
    maxRow: maxR + 1, maxCol: maxC + 1,
    calcChain: Array.isArray(sheet.calcChain) ? sheet.calcChain.length : null,
    keys: Object.keys(sheet).filter(k => k !== 'celldata'),
    functions: Object.fromEntries(Object.entries(fnCount).sort((a, b) => b[1] - a[1]).slice(0, 25)),
    samples,
    srcMB: +(text.length / 1e6).toFixed(1),
  });
  console.log(`${file}  ${String(sheet.name).padEnd(28)} cells=${cd.length} formulas=${formulas} rows=${maxR + 1} cols=${maxC + 1}`);
  n++;
}

let read;
while ((read = fs.readSync(fd, buf, 0, CHUNK, null)) > 0) {
  let start = collecting ? 0 : -1;
  for (let i = 0; i < read; i++) {
    const b = buf[i];
    if (inStr) {
      if (esc) esc = false;
      else if (b === 92) esc = true;
      else if (b === 34) inStr = false;
      continue;
    }
    if (b === 34) { inStr = true; continue; }
    if (b === 123 || b === 91) {
      depth++;
      if (depth === 2 && !collecting) { collecting = true; start = i; }
    } else if (b === 125 || b === 93) {
      if (depth === 2 && collecting) {
        parts.push(Buffer.from(buf.subarray(start, i + 1)));
        collecting = false; start = -1;
        depth--;
        finish();
        continue;
      }
      depth--;
    }
  }
  if (collecting) parts.push(Buffer.from(buf.subarray(start, read)));
}
fs.closeSync(fd);
fs.writeFileSync(path.join(outDir, 'summary.json'), JSON.stringify(summary, null, 1));
console.log('sheets:', n);
