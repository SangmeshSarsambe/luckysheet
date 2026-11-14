// One-time splitter: cuts the original bundle at esbuild module boundaries
// (`var X = Ie(() => {...});` / `kl(...)`) into src/parts/*.js, byte-exact.
// Writes src/parts/manifest.json (order + original line ranges) used by tools/build.mjs.
import fs from 'node:fs';
import path from 'node:path';
const [src = 'js/luckysheet.umd.0.5.5.js', outDir = 'src/parts'] = process.argv.slice(2);
const buf = fs.readFileSync(src);
// split keeping line terminators so re-joining is byte-identical
const text = buf.toString('latin1');
const lines = text.match(/[^\n]*\n|[^\n]+$/g);
const strip = l => l.replace(/\r?\n$/, '');
// Readable names for modules whose role is known; others keep only their bundle id.
const NAMES = {"Sl":"config","Ze":"store","pu":"locale-1","yu":"locale-2","ku":"locale-3","wu":"locale-4","vt":"locale-index","va":"browser","gs":"vendor-pako-1","ys":"vendor-pako-2","Qi":"vendor-pako-3","_s":"vendor-pako-4","Eh":"vendor-pako-5","Hh":"vendor-pako-6","Ls":"vendor-pako-7","Td":"vendor-pako-8","Ad":"vendor-pako-9","Kt":"flowdata-control","Na":"alternate-format","Vr":"image-ctrl","pr":"data-verification","jr":"postil","Zs":"drop-cell-autofill","Hl":"freeze","on":"pivot-table","fc":"sparkline","Ha":"hyperlink","Gt":"refresh-undo","Jt":"server-sync","el":"dialogs","mr":"condition-format","qa":"selection-copy-paste","gl":"sheet-manage","Ht":"formula-engine","Vo":"search-replace","cm":"more-format","um":"location-cell","Xc":"if-formula-generator","Kc":"insert-formula","nl":"menu-button","dm":"split-column","Om":"print","Zm":"functions-impl","Jm":"functions-list","bm":"mouse-handlers","d1":"api-entry","lv":"entry","Li":"formula-runtime-helpers","Et":"store-getters","Sn":"store-setters"};
const startRe = /^    var .*= (Ie|kl)\(\(/;
const blocks = [];
for (let i = 0; i < lines.length; i++) {
  const l = strip(lines[i]);
  if (!startRe.test(l)) continue;
  let end = i;
  while (end < lines.length && strip(lines[end]) !== '    );') end++;
  if (end >= lines.length) throw new Error('unterminated block at line ' + (i + 1));
  const m = /([A-Za-z_$][\w$]*) = (?:Ie|kl)\(\(/.exec(l);
  blocks.push({ id: m[1], startLine: i + 1, endLine: end + 1 });
  i = end;
}
// header = runtime helpers before the first module's hoisted functions (line 1..58)
const firstBlock = blocks[0];
const parts = [];
let cursor = 0; // 0-based index of next unassigned line
const headerEnd = firstBlock.startLine - 1; // lines before first `var ... = Ie(`
parts.push({ file: '000-runtime-header.js', id: null, from: 1, to: headerEnd });
cursor = headerEnd;
blocks.forEach((b, n) => {
  const num = String(n + 1).padStart(3, '0');
  const safe = b.id.replace(/\$/g, 'S') + (NAMES[b.id] ? '.' + NAMES[b.id] : '');
  parts.push({ file: `${num}-${safe}.js`, id: b.id, name: NAMES[b.id] || null, from: cursor + 1, to: b.endLine, initLine: b.startLine });
  cursor = b.endLine;
});
parts.push({ file: '999-runtime-footer.js', id: null, from: cursor + 1, to: lines.length });
fs.mkdirSync(outDir, { recursive: true });
for (const p of parts) {
  fs.writeFileSync(path.join(outDir, p.file), Buffer.from(lines.slice(p.from - 1, p.to).join(''), 'latin1'));
}
fs.writeFileSync(path.join(outDir, 'manifest.json'), JSON.stringify({ source: src, parts }, null, 1) + '\n');
console.log('parts:', parts.length, 'lines:', lines.length);
