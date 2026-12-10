// Lesson depth audit: ranks every lesson by how much it teaches and practises.
// Reads the built content/*.json (run tools/build.mjs first).
//   node tools/depth-audit.mjs [count=25]   weakest lessons + per-track summary
// Score: words taught (capped), exercises and interactive widgets, knowledge checks, worked examples
// (dialogs, compare tabs, examples) and takeaways/tips/mistakes.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './load.mjs';

const N = Number(process.argv[2]) || 25;
const dir = join(root, 'content');
const words = (v) => (JSON.stringify(v || '').replace(/\\n/g, ' ').replace(/[{}[\]",:]/g, ' ').match(/[A-Za-z]{2,}/g) || []).length;
const count = (v, key) => { let n = 0; const walk = (x) => { if (Array.isArray(x)) x.forEach(walk); else if (x && typeof x === 'object') { if (key in x) n++; Object.values(x).forEach(walk); } }; walk(v); return n; };

const rows = [];
for (const f of readdirSync(dir).filter((x) => x.endsWith('.json') && !['software.json', 'finals.json'].includes(x))) {
  const track = f.replace(/\.json$/, '');
  const data = JSON.parse(readFileSync(join(dir, f), 'utf8'));
  for (const [id, l] of Object.entries(data)) {
    if (id.endsWith('._quiz')) continue;
    const all = [l.body, l.example, l.practical];
    const r = {
      id: `${track}.${id}`,
      words: words(all),
      ex: count(all, 'exercise') + count(all, 'widget'),
      checks: (l.check || []).length,
      worked: count(all, 'dialog') + count(all, 'tabs') + count(all, 'compare') + (l.example ? 1 : 0),
      extras: (l.takeaways || []).length + (l.tips || []).length + (l.mistakes || []).length
    };
    r.score = Math.min(r.words, 2500) / 100 + r.ex * 6 + r.checks * 2 + r.worked * 3 + r.extras;
    rows.push(r);
  }
}
rows.sort((a, b) => a.score - b.score);
const pad = (s, n) => String(s).padEnd(n);
console.log(`${rows.length} lessons. Weakest ${N}:`);
console.log(pad('lesson', 28), pad('score', 7), pad('words', 7), pad('ex', 4), pad('chk', 5), pad('worked', 7), 'extras');
for (const r of rows.slice(0, N)) console.log(pad(r.id, 28), pad(r.score.toFixed(1), 7), pad(r.words, 7), pad(r.ex, 4), pad(r.checks, 5), pad(r.worked, 7), r.extras);
const byTrack = {};
rows.forEach((r) => { const t = r.id.split('.')[0]; (byTrack[t] ||= []).push(r.score); });
console.log('\nMedian score per track:');
for (const [t, s] of Object.entries(byTrack).sort()) { s.sort((a, b) => a - b); console.log(pad(t, 14), pad(s[Math.floor(s.length / 2)].toFixed(1), 6), `(${s.length} lessons, min ${s[0].toFixed(1)})`); }
