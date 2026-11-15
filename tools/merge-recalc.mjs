// One-time refactor (already applied; kept for the record): execFunctionGroup and
// execFunctionGroupChanged each carried their own copy of the ~550-line fallback
// recalculation (used when the dependency index is unavailable). This moves that
// code into one method, _recalcFallback, called by both.
import fs from 'node:fs';
const NL = '\r\n';
const file = 'src/parts/078-Ht.formula-engine.js';
let L = fs.readFileSync(file, 'latin1').split(NL);
const find = (s, from = 0) => { for (let i = from; i < L.length; i++) if (L[i].includes(s)) return i; throw new Error('not found: ' + s); };
const MARK = '// ---------- Gather function cells (fallback) ----------';
const aStart = find(MARK);
const bDef = find('            execFunctionGroupChanged: function');
const bStart = find(MARK, bDef);
const bEnd = find('            getChildrenVertex: function', bStart);   // line after B's closing "},"
// A's fallback body: aStart .. the line before A's closing "            },"
let aClose = bDef - 1; while (L[aClose].trim() === '') aClose--;        // "            },"
if (L[aClose] !== '            },') throw new Error('unexpected end of execFunctionGroup: ' + L[aClose]);
let bClose = bEnd - 1; while (L[bClose].trim() === '') bClose--;
if (L[bClose] !== '            },') throw new Error('unexpected end of execFunctionGroupChanged: ' + L[bClose]);

let body = L.slice(aStart, aClose);
const rep = (from, to) => { const i = body.findIndex(l => l.includes(from)); if (i < 0) throw new Error('body: ' + from); body[i] = body[i].replace(from, to); return i; };
// counters only for the edit-driven path (as before)
rep('window.__depFallbackPath = (window.__depFallbackPath || 0) + 1;', 'if (!_volatileOnly) window.__depFallbackPath = (window.__depFallbackPath || 0) + 1;');
rep('window.__depFallbackPathLast = { row: e, col: n, sheet: l };', 'if (!_volatileOnly) window.__depFallbackPathLast = { row: e, col: n, sheet: l };');
// nothing impacted: the volatile-only (load) path just stops
const iEmpty = body.findIndex(l => l.trim() === 'if (impacted.size === 0) {');
if (iEmpty < 0) throw new Error('empty-impacted block');
body.splice(iEmpty + 1, 0,
  '                    if (_volatileOnly) {',
  '                        allFuncCells = null;',
  '                        s.execFunctionExist = null;',
  '                        return;',
  '                    }');
// cycle banner and perf record only on the edit-driven path (as before)
const iCyc = body.findIndex(l => l.trim() === 'if (h.cycleErrorElement)' );
if (iCyc < 0) throw new Error('cycle banner');
body[iCyc] = body[iCyc].replace('if (h.cycleErrorElement)', 'if (h.cycleErrorElement && !_volatileOnly)');
const iPerf = body.map(l => l.includes('path: "fallback", ms: _efgMs2')).lastIndexOf(true);
if (iPerf < 0) throw new Error('perf record');
body[iPerf] = body[iPerf].replace('if (window.__perfDiag)', 'if (window.__perfDiag && !_volatileOnly)');

const method = [
  '            // Fallback recalculation, shared by execFunctionGroup (mode "edit") and',
  '            // execFunctionGroupChanged (mode "volatile", the load-time pass). Used only when',
  '            // the dependency index is disabled or could not be built: it rebuilds a per-cell',
  '            // dependency graph from the calc chains on every call.',
  '            _recalcFallback: function (e, n, l, execSet, opts) {',
  '                const s = this;',
  '                opts = opts || {};',
  '                const forceRefresh = opts.forceRefresh === true;',
  '                const _volatileOnly = opts.mode === "volatile";',
  '                const _efgT0 = opts.t0 != null ? opts.t0 : performance.now();',
  ...body,
  '            },',
  '',
];
const callA = ['                return s._recalcFallback(e, n, l, execSet, { forceRefresh: forceRefresh, mode: "edit", t0: _efgT0 });'];
const callB = ['                return s._recalcFallback(e, n, l, execSet, { mode: "volatile" });'];
// assemble back to front so indices stay valid
L = [
  ...L.slice(0, aStart), ...callA, ...L.slice(aClose, bDef),
  ...L.slice(bDef, bStart), ...callB, ...L.slice(bClose, bEnd),
  ...method,
  ...L.slice(bEnd),
];
fs.writeFileSync(file, Buffer.from(L.join(NL), 'latin1'));
console.log('fallback body:', body.length, 'lines; file now', L.length, 'lines');
