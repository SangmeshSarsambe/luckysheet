// Build: bundles the ES modules under src/ into ONE script, dist/luckysheet.umd.js,
// that defines the global `luckysheet` exactly like the original bundle did.
//   node tools/build.mjs            production file
//   node tools/build.mjs --hooks    also dist/luckysheet.umd.hooks.js (exposes luckysheet.__internals
//                                   for tests) and dist/original.hooks.js (the untouched original
//                                   bundle with the same hook, for comparisons). Never ship those.
import fs from 'node:fs';
import crypto from 'node:crypto';
import { build } from 'esbuild';

const common = {
  bundle: true,
  format: 'iife',
  globalName: 'luckysheet',
  // the entry's default export is the API object; make that the global itself
  footer: { js: 'luckysheet = luckysheet.default;' },
  charset: 'utf8',
  legalComments: 'inline',
  minify: false,
  treeShaking: false,   // keep every declaration, exactly like the original bundle
  logLevel: 'warning',
  logLimit: 40,
};
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex').slice(0, 16);
fs.mkdirSync('dist', { recursive: true });
await build({ ...common, entryPoints: ['src/index.js'], outfile: 'dist/luckysheet.umd.js' });
console.log('dist/luckysheet.umd.js', fs.statSync('dist/luckysheet.umd.js').size, 'bytes', sha('dist/luckysheet.umd.js'));
// the AI tool catalog (prompt.txt A3): the bundle imports ai/tools.json; the server loads this
// copy (npm run copy:wfm puts it in WFM_Solutions.Web/Ai/ai-tools.json)
fs.copyFileSync('ai/tools.json', 'dist/ai-tools.json');
console.log('dist/ai-tools.json', JSON.parse(fs.readFileSync('dist/ai-tools.json', 'utf8')).map(t => t.name).join(', '));
// tool groups (A8.3): one line each for the model; the server sends a group's tools once loaded
fs.copyFileSync('ai/tool-groups.json', 'dist/ai-tool-groups.json');
{
  const groups = JSON.parse(fs.readFileSync('ai/tool-groups.json', 'utf8')).map(g => g.name);
  const missing = [...new Set(JSON.parse(fs.readFileSync('ai/tools.json', 'utf8')).map(t => t.group))].filter(g => !groups.includes(g));
  if (missing.length) throw new Error('ai/tool-groups.json has no entry for group(s): ' + missing.join(', '));
}

if (process.argv.includes('--hooks')) {
  await build({ ...common, entryPoints: ['src/index.hooks.js'], outfile: 'dist/luckysheet.umd.hooks.js' });
  // original bundle + the same internals, by patching its last statement
  const origPath = 'js/luckysheet.umd.0.5.5.js';
  let src = fs.readFileSync(origPath, 'latin1');
  const tail = 'return lv();';
  const at = src.lastIndexOf(tail);
  if (at < 0) throw new Error('original bundle tail not found');
  src = src.slice(0, at) +
    'var __ex = lv(); __ex.__internals = { get p() { return p }, get h() { return h }, get me() { return me }, get ve() { return ve },' +
    ' get ne() { return ne }, get we() { return we }, get dropCell() { return ll }, get selection() { return xt }, get pivot() { return Be }, nr: nr, Ye: Ye, Ft: Ft, initFunctions: t1 };' +
    ' return __ex;' + src.slice(at + tail.length);
  fs.writeFileSync('dist/original.hooks.js', Buffer.from(src, 'latin1'));
  console.log('wrote dist/luckysheet.umd.hooks.js and dist/original.hooks.js');
}
