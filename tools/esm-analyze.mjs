// Scope analysis of the concatenated bundle, used by tools/esm-convert.mjs.
// Works out, for every source file in the manifest: which top-level bindings it
// declares, which bindings of other files it reads, and which it writes.
import fs from 'node:fs';
import path from 'node:path';
import * as espree from 'espree';
import { analyze } from 'eslint-scope';

export function loadParts() {
  const partsDir = 'src/parts';
  const manifest = JSON.parse(fs.readFileSync(path.join(partsDir, 'manifest.json'), 'utf8'));
  let offset = 0;
  const parts = manifest.parts.map(p => {
    const file = path.join(partsDir, p.file).replace(/\\/g, '/');
    const text = fs.readFileSync(file, 'latin1');
    const rec = { ...p, path: file, text, start: offset, end: offset + text.length };
    offset += text.length;
    return rec;
  });
  return { manifest, parts, source: parts.map(p => p.text).join('') };
}

export function analyzeBundle() {
  const { manifest, parts, source } = loadParts();
  const ast = espree.parse(source, { ecmaVersion: 2022, sourceType: 'script', range: true });
  const sm = analyze(ast, { ecmaVersion: 2022, sourceType: 'script' });
  // var luckysheet = (() => { ...top level... })();
  const iife = ast.body[0].declarations[0].init.callee;
  const top = sm.acquire(iife);
  if (!top) throw new Error('top scope not found');
  const partAt = (pos) => { let lo = 0, hi = parts.length - 1; while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (parts[mid].start <= pos) lo = mid; else hi = mid - 1; } return lo; };
  const bindings = new Map(); // name -> { name, part, kind, refs: [{start,end,part,write,read}], defs }
  for (const v of top.variables) {
    if (v.name === 'arguments') continue;
    const def = v.defs[0];
    const declPart = partAt(def.name.range[0]);
    const b = { name: v.name, part: declPart, kind: def.type, declRanges: v.identifiers.map(i => i.range), refs: [], variable: v };
    for (const r of v.references) {
      b.refs.push({ start: r.identifier.range[0], end: r.identifier.range[1], part: partAt(r.identifier.range[0]), write: r.isWrite(), read: r.isRead(), from: r.from });
    }
    bindings.set(v.name, b);
  }
  return { manifest, parts, source, ast, sm, top, iife, bindings, partAt };
}

if (process.argv[1] && process.argv[1].endsWith('esm-analyze.mjs')) {
  const a = analyzeBundle();
  const { parts, bindings, iife } = a;
  console.log('files:', parts.length, ' top-level bindings:', bindings.size);
  // 1. writes from a file other than the declaring one
  const cross = [];
  for (const b of bindings.values()) for (const r of b.refs) if (r.write && r.part !== b.part) cross.push(`${b.name}: declared in ${parts[b.part].file}, written in ${parts[r.part].file}`);
  console.log('cross-file writes:', cross.length);
  [...new Set(cross)].slice(0, 40).forEach(x => console.log('  ', x));
  // 2. top-level statements that are not plain declarations
  const odd = [];
  for (const st of iife.body.body) {
    if (st.type === 'FunctionDeclaration') continue;
    if (st.type === 'VariableDeclaration') continue;
    odd.push(`${st.type} in ${parts[a.partAt(st.range[0])].file}: ${a.source.slice(st.range[0], st.range[0] + 70).replace(/\s+/g, ' ')}`);
  }
  console.log('top-level statements that are not declarations:', odd.length);
  odd.slice(0, 20).forEach(x => console.log('  ', x));
  // 3. var initialisers at top level that are not Ie()/kl() wrappers
  const inits = {};
  for (const st of iife.body.body) if (st.type === 'VariableDeclaration') for (const d of st.declarations) {
    if (!d.init) continue;
    const k = d.init.type === 'CallExpression' && d.init.callee.type === 'Identifier' ? 'call ' + d.init.callee.name : d.init.type;
    const key = k + ' @ ' + parts[a.partAt(d.range[0])].file;
    if (!/^call (Ie|kl) /.test(key)) inits[key] = (inits[key] || 0) + 1;
  }
  console.log('top-level var initialisers other than Ie()/kl():');
  Object.entries(inits).slice(0, 30).forEach(([k, v]) => console.log('  ', v, k));
  // 4. implicit globals written
  const g = a.sm.globalScope.through.filter(r => r.isWrite()).map(r => r.identifier.name);
  console.log('assignments to undeclared names:', [...new Set(g)].join(', ') || 'none');
}
