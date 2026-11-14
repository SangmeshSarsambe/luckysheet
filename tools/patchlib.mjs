// Helper for scripted, exact-match source edits on CRLF part files.
import fs from 'node:fs';
export function patchFile(file, edits) {
  let s = fs.readFileSync(file, 'latin1');
  const NL = '\r\n';
  for (const [from0, to0, expect = 1] of edits) {
    const from = from0.replace(/\r?\n/g, NL), to = to0.replace(/\r?\n/g, NL);
    const n = s.split(from).length - 1;
    if (n !== expect) throw new Error(`${file}: expected ${expect} match(es), got ${n} for:\n${from0.slice(0, 160)}`);
    s = s.split(from).join(to);
  }
  fs.writeFileSync(file, s, 'latin1');
}
