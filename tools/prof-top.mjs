// Summarise a .cpuprofile: top functions by self time. Usage: node tools/prof-top.mjs file.cpuprofile [n]
import fs from 'node:fs';
const prof = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const dt = prof.timeDeltas, self = new Map(); const byId = new Map(prof.nodes.map(n => [n.id, n]));
prof.samples.forEach((id, i) => { const n = byId.get(id); const k = `${n.callFrame.functionName || "(anon)"}:${n.callFrame.lineNumber + 1} [${(n.callFrame.url || "").split(/[\/]/).pop().slice(0, 28)}]`; self.set(k, (self.get(k) || 0) + (dt[i] || 0)); });
const total = [...self.values()].reduce((a, b) => a + b, 0);
[...self.entries()].sort((a, b) => b[1] - a[1]).slice(0, +process.argv[3] || 25).forEach(([k, v]) => console.log((v / 1000).toFixed(0).padStart(7) + ' ms ' + (100 * v / total).toFixed(1).padStart(5) + '%  ' + k));
