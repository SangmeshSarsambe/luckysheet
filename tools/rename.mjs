// Scope-aware rename of shared (module-level) names across all ES modules under src/.
// Reads tools/name-map.json ({ "oldName": "newName", ... }), refuses to run if any new
// name would clash with something visible where the old name is used, applies the
// renames, and (re)writes src/NAMES.md.
//   node tools/rename.mjs --check    report only
//   node tools/rename.mjs            apply
import fs from 'node:fs';
import path from 'node:path';
import * as espree from 'espree';
import { analyze } from 'eslint-scope';

const map = JSON.parse(fs.readFileSync('tools/name-map.json', 'utf8'));
const checkOnly = process.argv.includes('--check');
const files = [];
const walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => { const p = path.join(d, e.name).replace(/\\/g, '/'); if (e.isDirectory()) walk(p); else if (p.endsWith('.js')) files.push(p); });
walk('src');

const parsed = files.map(file => {
  const text = fs.readFileSync(file, 'utf8');
  const ast = espree.parse(text, { ecmaVersion: 2022, sourceType: 'module', range: true });
  const sm = analyze(ast, { ecmaVersion: 2022, sourceType: 'module' });
  const moduleScope = sm.globalScope.childScopes[0];
  return { file, text, ast, sm, moduleScope };
});

// where each mapped name is declared (not merely imported)
const declaredIn = {};
const allTopNames = new Set();
for (const f of parsed) for (const v of f.moduleScope.variables) {
  allTopNames.add(v.name);
  if (v.defs.some(d => d.type !== 'ImportBinding')) declaredIn[v.name] = f.file;
}
const problems = [];
for (const [oldName, newName] of Object.entries(map)) {
  if (!declaredIn[oldName]) problems.push(`${oldName}: not a module-level name`);
  if (allTopNames.has(newName)) problems.push(`${oldName} -> ${newName}: "${newName}" already exists as a module-level name`);
  if (!/^[A-Za-z_$][\w$]*$/.test(newName)) problems.push(`${oldName} -> ${newName}: not an identifier`);
}
if (new Set(Object.values(map)).size !== Object.values(map).length) problems.push('two old names map to the same new name');

const edits = new Map(); // file -> [{start,end,text}]
let refCount = 0;
for (const f of parsed) {
  const list = [];
  const shorthand = new Map(); // start -> true for shorthand property values
  (function visit(n) {
    if (!n || typeof n.type !== 'string') return;
    if (n.type === 'Property' && n.shorthand && n.value && (n.value.type === 'Identifier' || (n.value.type === 'AssignmentPattern' && n.value.left.type === 'Identifier'))) shorthand.set(n.key.range[0], true);
    for (const k in n) { const c = n[k]; if (k === 'parent') continue; if (Array.isArray(c)) c.forEach(visit); else if (c && typeof c.type === 'string') visit(c); }
  })(f.ast);
  const globalsUsed = new Set(f.sm.globalScope.through.map(r => r.identifier.name));
  for (const v of f.moduleScope.variables) {
    const newName = map[v.name];
    if (!newName) continue;
    if (globalsUsed.has(newName)) problems.push(`${f.file}: "${newName}" is also used as a global name here (renaming ${v.name})`);
    const seen = new Set();
    const add = (id) => {
      const key = id.range[0];
      if (seen.has(key)) return;
      seen.add(key);
      list.push({ start: id.range[0], end: id.range[1], text: shorthand.has(key) ? `${v.name}: ${newName}` : newName });
    };
    v.identifiers.forEach(add);
    for (const r of v.references) {
      for (let s = r.from; s && s !== f.moduleScope; s = s.upper) {
        if (s.set.has(newName)) { problems.push(`${f.file}: a local "${newName}" would capture a use of ${v.name} (offset ${r.identifier.range[0]})`); break; }
      }
      add(r.identifier);
      refCount++;
    }
  }
  if (list.length) edits.set(f.file, list);
}
if (problems.length) {
  console.log('PROBLEMS (' + problems.length + '):');
  [...new Set(problems)].slice(0, 60).forEach(p => console.log('  ' + p));
  process.exit(1);
}
console.log(`ok: ${Object.keys(map).length} names, ${refCount} uses, ${edits.size} files`);
if (checkOnly) process.exit(0);
for (const f of parsed) {
  const list = edits.get(f.file);
  if (!list) continue;
  list.sort((a, b) => b.start - a.start);
  let t = f.text;
  for (const e of list) t = t.slice(0, e.start) + e.text + t.slice(e.end);
  fs.writeFileSync(f.file, t);
}
// mapping table: append to what is already recorded
const tablePath = 'src/NAMES.md';
const prev = {};
if (fs.existsSync(tablePath)) for (const m of fs.readFileSync(tablePath, 'utf8').matchAll(/^\| `([^`]+)` \| `([^`]+)` \| `([^`]+)` \| (.*) \|$/gm)) prev[m[2]] = { old: m[1], file: m[3], note: m[4] };
const notes = fs.existsSync('tools/name-notes.json') ? JSON.parse(fs.readFileSync('tools/name-notes.json', 'utf8')) : {};
for (const [o, n] of Object.entries(map)) prev[n] = { old: prev[o] ? prev[o].old : o, file: declaredIn[o].replace(/^src\//, ''), note: notes[n] || (prev[o] ? prev[o].note : '') };
const rows = Object.entries(prev).sort((a, b) => a[0].toLowerCase().localeCompare(b[0].toLowerCase()));
fs.writeFileSync(tablePath, [
  '# Name map',
  '',
  'Names in the original bundle were minified. This table lists every shared name that has',
  'been given a readable one, so old line references and notes can still be traced.',
  'Names not listed here still carry their original short name.',
  '',
  '| Original | Now | Defined in | What it is |',
  '|---|---|---|---|',
  ...rows.map(([n, r]) => `| \`${r.old}\` | \`${n}\` | \`${r.file}\` | ${r.note} |`),
  '',
].join('\n'));
console.log('applied; table written to', tablePath);
