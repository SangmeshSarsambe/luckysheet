// Build: concatenates src/parts/* in manifest order into dist/luckysheet.umd.js.
// `--verify <file>` additionally checks the output is byte-identical to <file>.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const partsDir = 'src/parts';
const manifest = JSON.parse(fs.readFileSync(path.join(partsDir, 'manifest.json'), 'utf8'));
const out = Buffer.concat(manifest.parts.map(p => fs.readFileSync(path.join(partsDir, p.file))));
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/luckysheet.umd.js', out);
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
console.log('dist/luckysheet.umd.js', out.length, 'bytes', sha(out).slice(0, 16));
const vi = process.argv.indexOf('--verify');
if (vi > -1) {
  const ref = fs.readFileSync(process.argv[vi + 1]);
  if (sha(ref) !== sha(out)) { console.error('VERIFY FAILED: output differs from', process.argv[vi + 1]); process.exit(1); }
  console.log('verify OK: byte-identical to', process.argv[vi + 1]);
}

// `--hooks` also writes test-only variants that expose engine internals as
// luckysheet.__internals (used by the browser tests; never ship these):
//   dist/luckysheet.umd.hooks.js (this build) and dist/original.hooks.js (the untouched original)
if (process.argv.includes('--hooks')) {
  const inject = (buf) => {
    let src = buf.toString('latin1');
    const tail = 'return lv();';
    const at = src.lastIndexOf(tail);
    if (at < 0) throw new Error('bundle tail not found');
    return Buffer.from(src.slice(0, at) +
      'var __ex = lv(); __ex.__internals = { get p() { return p }, get h() { return h }, get me() { return me }, get ve() { return ve },' +
      ' get ne() { return ne }, get we() { return we }, get dropCell() { return ll }, get selection() { return xt }, Ye: Ye };' +
      ' return __ex;' + src.slice(at + tail.length), 'latin1');
  };
  fs.writeFileSync('dist/luckysheet.umd.hooks.js', inject(out));
  fs.writeFileSync('dist/original.hooks.js', inject(fs.readFileSync(manifest.source)));
  console.log('wrote dist/luckysheet.umd.hooks.js and dist/original.hooks.js');
}
