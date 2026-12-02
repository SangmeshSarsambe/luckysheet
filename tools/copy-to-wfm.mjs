// Build the bundle and copy it into the host app (WFM_Solutions), so its copy never drifts
// from this source.
//   npm run copy:wfm                   build, then copy
//   npm run copy:wfm -- --no-build     copy the existing dist/ files only
// The WFM folder defaults to ../WFM_Solutions-main (next to this repo); set WFM_DIR to override.
// Only the files below are written. Nothing is committed in either repo.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const wfm = path.resolve(process.env.WFM_DIR || '../WFM_Solutions-main');
const web = path.join(wfm, 'WFM_Solutions.Web');
if (!fs.existsSync(path.join(web, 'WFM_Solutions.Web.csproj'))) {
  console.error(`WFM app not found at ${web}. Set WFM_DIR to the WFM_Solutions folder.`);
  process.exit(1);
}

if (!process.argv.includes('--no-build'))
  execFileSync(process.execPath, ['tools/build.mjs'], { stdio: 'inherit' });

const files = [
  // [source, target inside WFM_Solutions.Web, required]
  ['dist/luckysheet.umd.js', 'wwwroot/lib/luckysheet/js/luckysheet.umd.js', true],
  ['dist/ai-tools.json', 'Ai/ai-tools.json', false],   // the AI tool catalog (from session 4 on)
  ['dist/ai-tool-groups.json', 'Ai/ai-tool-groups.json', false],   // its group descriptions (session 5)
];
const sha = buf => crypto.createHash('sha256').update(buf).digest('hex').slice(0, 16);

for (const [src, rel, required] of files) {
  if (!fs.existsSync(src)) {
    if (required) { console.error(`missing ${src}; run npm run build`); process.exit(1); }
    continue;
  }
  const dest = path.join(web, rel);
  if (!fs.existsSync(path.dirname(dest))) {
    console.error(`target folder missing: ${path.dirname(dest)}`);
    process.exit(1);
  }
  const data = fs.readFileSync(src);
  const before = fs.existsSync(dest) ? sha(fs.readFileSync(dest)) : 'none';
  fs.writeFileSync(dest, data);
  console.log(`${src} -> ${path.relative(wfm, dest)}  ${data.length} bytes  ${before === sha(data) ? 'unchanged' : before + ' -> ' + sha(data)}`);
}
