// One-time refactor (already applied; kept for the record): moves the custom engine
// extensions out of src/parts/078-Ht.formula-engine.js into src/engine/*.js.
// Each new file holds one hoisted `function lsInstallXxx(p) { p._a = ..., p._b = ...; }`
// and the formula-engine part calls them where the code used to be. No behaviour change:
// the same assignments run in the same order on the same object.
import fs from 'node:fs';
const NL = '\r\n';
const partFile = 'src/parts/078-Ht.formula-engine.js';
const lines = fs.readFileSync(partFile, 'latin1').split(NL);
const find = (re, from = 0) => { for (let i = from; i < lines.length; i++) if (re.test(lines[i])) return i; throw new Error('not found: ' + re); };
const start = find(/^            p = Mp,$/) + 1;
// end of the Ie block: last "    }" followed by "    );"
let end = lines.length - 1;
while (!(lines[end] === '    );' && lines[end - 1] === '    }')) end--;
const blockEnd = end - 1; // index of "    }"

// first line of each section = its marker, pulled back over directly preceding comment lines
const commentStart = (i) => { while (/^            \/\//.test(lines[i - 1]) && i - 1 >= start) i--; return i; };
const marks = [
  ['calc-chain-index', 'lsInstallCalcChainIndex', /^            p\._calcChainIndex = /, 'calcChain position index: O(1) "is this cell in the chain?" checks.'],
  ['compile-cache', 'lsInstallCompileCache', /^            p\._outsideStrings = /, 'Formula text helpers and the bounded compiled-formula cache.'],
  ['pending-results', 'lsInstallPendingResults', /^            p\._egdMirror = /, 'Row-indexed mirror of execFunctionGlobalData (results not yet written to the grid).'],
  ['pass-range-cache', 'lsInstallPassRangeCache', /^            p\._passRangeCache = null,/, 'Per-pass cache of range reads: shared ranges, range families, lookup hashes, running sums.'],
  ['dependency-index', 'lsInstallDependencyIndex', /^            p\._formulaDependencyIndex = null,/, 'Persistent dependency index: which formulas read which ranges; incremental recalculation.'],
];
const idx = marks.map(m => find(m[2], start));
// comment headers: keep only the block that directly precedes each marker; stray stacked
// headers at the very top of the custom area are dropped (they described sections below)
const bounds = idx.map((i, k) => (k === 0 ? i : commentStart(i)));
// the pass-range-cache header was left stacked at the top; re-attach a proper one via the file header instead
fs.mkdirSync('src/engine', { recursive: true });
const manifest = JSON.parse(fs.readFileSync('src/parts/manifest.json', 'utf8'));
const calls = [];
const newEntries = [];
marks.forEach((m, k) => {
  const from = bounds[k], to = k + 1 < marks.length ? bounds[k + 1] : blockEnd; // [from, to)
  const body = lines.slice(from, to);
  // strip the trailing comma of the last assignment
  let last = body.length - 1;
  while (body[last].trim() === '') last--;
  body[last] = body[last].replace(/,\s*$/, '');
  const out = [
    `    // ${m[3]}`,
    `    // Custom engine code (not part of the original bundle). Installed onto the formula`,
    `    // engine object by src/parts/078-Ht.formula-engine.js. Shares the bundle's scope, so it`,
    `    // can use the store (h), config (me) and helpers (Ft, K, zl, B, H, ...) directly.`,
    `    function ${m[1]}(p) {`,
    ...body,
    `            ;`,
    `    }`,
    '',
  ];
  const file = `src/engine/${m[0]}.js`;
  fs.writeFileSync(file, Buffer.from(out.join(NL), 'latin1'));
  calls.push(`            ${m[1]}(p)${k + 1 < marks.length ? ',' : ''}`);
  newEntries.push({ file: `../engine/${m[0]}.js`, id: null, name: m[0] });
  console.log(file, body.length, 'lines');
});
const kept = [...lines.slice(0, start), '            // Custom engine extensions: see src/engine/*.js', ...calls, ...lines.slice(blockEnd)];
fs.writeFileSync(partFile, Buffer.from(kept.join(NL), 'latin1'));
const at = manifest.parts.findIndex(p => p.file === '078-Ht.formula-engine.js');
manifest.parts.splice(at, 0, ...newEntries);
fs.writeFileSync('src/parts/manifest.json', JSON.stringify(manifest, null, 1) + '\n');
console.log('formula-engine part now', kept.length, 'lines');
