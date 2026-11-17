// Helper for scripted, exact-match source edits.
// patchFile(file, [[from, to, expectedMatches = 1], ...]); line breaks in the strings are
// matched against the file's own line endings (CRLF or LF). All edits are applied in
// memory and the file is written only if every edit matched.
import fs from 'node:fs';
export function patchFile(file, edits) {
  let s = fs.readFileSync(file, 'utf8');
  const NL = s.indexOf('\r\n') > -1 ? '\r\n' : '\n';
  for (const [from0, to0, expect = 1] of edits) {
    const from = from0.replace(/\r?\n/g, NL), to = to0.replace(/\r?\n/g, NL);
    const n = s.split(from).length - 1;
    if (n !== expect) throw new Error(`${file}: expected ${expect} match(es), got ${n} for:\n${from0.slice(0, 160)}`);
    s = s.split(from).join(to);
  }
  fs.writeFileSync(file, s);
}
