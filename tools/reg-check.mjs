// Checks every federal rule the lessons cite against the eCFR change history.
// Scans src/*.js for section numbers in the parts we teach (49 CFR + 23 CFR 658),
// asks the eCFR versioner API for each section's latest version, and compares
// with the baseline in tools/regs.json.
//
//   node tools/reg-check.mjs            report; exit 1 if anything changed
//   node tools/reg-check.mjs --update   rewrite the baseline after review
//   node tools/reg-check.mjs --md FILE  also write a Markdown report to FILE
//
// Zero dependencies (Node 18+ fetch). Used by .github/workflows/reg-check.yml.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './load.mjs';

const PARTS_49 = ['40', '171', '172', '177', '180', '380', '382', '383', '385', '386', '387', '390', '391', '392', '393', '395', '396', '397'];
const PARTS_23 = ['658'];
const BASE = join(root, 'tools', 'regs.json');
const args = process.argv.slice(2);
const UPDATE = args.includes('--update');
const mdAt = args.indexOf('--md');
const MD = mdAt >= 0 ? args[mdAt + 1] : null;

// 1. Collect cited sections. Require a CFR-like context (§, CFR, Part, ecfr
// link) or a well-known FMCSA part so prices like "310.00" are ignored.
function cited() {
  const found = new Map(); // "49:395.3" -> count
  const re = new RegExp(`(?<![\\d.$])(${[...PARTS_49, ...PARTS_23].join('|')})\\.(\\d{1,4})(?![\\d])`, 'g');
  for (const f of readdirSync(join(root, 'src')).filter((x) => x.endsWith('.js'))) {
    const text = readFileSync(join(root, 'src', f), 'utf8');
    for (const m of text.matchAll(re)) {
      const [whole, part, sec] = m;
      if (/^0+$/.test(sec)) continue; // "40.00", "300.00": money, not rules
      const before = text.slice(Math.max(0, m.index - 40), m.index);
      const strongPart = ['382', '383', '385', '390', '391', '392', '393', '395', '396', '172', '177', '658'].includes(part);
      if (!strongPart && !/§|CFR|[Pp]art |section-/.test(before)) continue;
      const title = PARTS_23.includes(part) ? '23' : '49';
      const key = `${title}:${whole}`;
      found.set(key, (found.get(key) || 0) + 1);
    }
  }
  return [...found.keys()].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
}

async function latest(key) {
  const [title, section] = key.split(':');
  const url = `https://www.ecfr.gov/api/versioner/v1/versions/title-${title}.json?section=${section}`;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const r = await fetch(url, { headers: { Accept: 'application/json', 'User-Agent': 'training-content-reg-check' } });
      if (r.status === 404) return { missing: true };
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json();
      const v = (j.content_versions || []).sort((a, b) => a.date.localeCompare(b.date)).pop();
      if (!v) return { missing: true };
      return { date: v.date, removed: !!v.removed, name: (v.name || '').replace(/\s+/g, ' ').trim() };
    } catch (e) {
      if (attempt === 4) return { error: String(e.message || e) };
      await new Promise((r) => setTimeout(r, 2000 * attempt));
    }
  }
}

const keys = cited();
const baseline = existsSync(BASE) ? JSON.parse(readFileSync(BASE, 'utf8')) : { sections: {} };
const now = {};
const changed = [], added = [], gone = [], errors = [];
for (const k of keys) {
  const r = await latest(k);
  await new Promise((res) => setTimeout(res, 250)); // be polite to the API
  if (r.error) { errors.push(`${k} (${r.error})`); if (baseline.sections[k]) now[k] = baseline.sections[k]; continue; }
  if (r.missing) { gone.push(k); continue; }
  now[k] = { date: r.date, removed: r.removed, name: r.name };
  const old = baseline.sections[k];
  if (!old) added.push(k);
  else if (old.date !== r.date || old.removed !== r.removed) changed.push({ k, from: old.date, to: r.date, removed: r.removed, name: r.name });
}

const label = (k) => { const [t, s] = k.split(':'); return `${t} CFR ${s}`; };
const link = (k) => { const [t, s] = k.split(':'); return `https://www.ecfr.gov/current/title-${t}/section-${s}`; };
console.log(`Checked ${keys.length} cited sections.`);
for (const c of changed) console.log(`CHANGED ${label(c.k)}: ${c.from} -> ${c.to}${c.removed ? ' (REMOVED)' : ''}  ${c.name}`);
for (const k of gone) console.log(`NOT FOUND ${label(k)} (check the citation)`);
for (const k of added) console.log(`new citation ${label(k)} (added to baseline on --update)`);
for (const e of errors) console.log(`could not check ${e}`);

if (MD) {
  const lines = [];
  lines.push(`Monthly check of the federal rules cited in lessons (${keys.length} sections).`, '');
  if (changed.length) {
    lines.push('## Changed since the baseline', '', 'Read each change and update the lessons that cite it, then run `node tools/reg-check.mjs --update` and commit `tools/regs.json`.', '');
    for (const c of changed) lines.push(`- [${label(c.k)}](${link(c.k)}): new version dated ${c.to} (was ${c.from})${c.removed ? ' — **section removed**' : ''}. ${c.name}`);
    lines.push('');
  }
  if (gone.length) { lines.push('## Citations not found on eCFR', ''); for (const k of gone) lines.push(`- ${label(k)}: check the section number in the lesson text.`); lines.push(''); }
  if (errors.length) { lines.push('## Could not check', ''); for (const e of errors) lines.push(`- ${e}`); lines.push(''); }
  lines.push('Find where a section is cited: `grep -rn "395.3" src/`');
  writeFileSync(MD, lines.join('\n') + '\n');
}

if (UPDATE) {
  writeFileSync(BASE, JSON.stringify({ checked: new Date().toISOString().slice(0, 10), sections: now }, null, 1) + '\n');
  console.log(`Baseline written: ${Object.keys(now).length} sections.`);
} else if (changed.length || gone.length) process.exit(1);
