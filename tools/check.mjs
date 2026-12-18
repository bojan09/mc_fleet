// Content integrity checks: question answers, exercises, illustrations,
// library/lesson/path references, glossary links and platform pages.
// Usage: node tools/check.mjs   (exit code 1 when an error is found)
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { clips as cdClips, clipHash } from './calldesk-lib.mjs';
import { join } from 'node:path';
import { loadAcademy, root } from './load.mjs';

const A = loadAcademy(['DESK_TOOL_MAP', 'CALLDESK']);
const errors = []; const warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);

// Call Desk: every clip exists and was made from the text it plays.
{
  const mf = join(root, 'audio', 'calldesk', 'manifest.json');
  const man = existsSync(mf) ? JSON.parse(readFileSync(mf, 'utf8')) : {};
  const seen = new Set();
  for (const c of A.CALLDESK || []) {
    if (seen.has(c.id)) err(`calldesk ${c.id}`, 'duplicate case id'); seen.add(c.id);
    if (!c.calm.choices.some((x) => x.best) || !c.decide.choices.some((x) => x.best) || c.updates.some((u) => u.choices.filter((x) => x.best).length !== 1)) err(`calldesk ${c.id}`, 'each choice step needs exactly one best answer');
    if (!c.missing.options.some((o) => o.correct)) err(`calldesk ${c.id}`, 'missing step has no correct option');
    c.report.forEach((f) => { if (!f.need.length || f.need.some((g) => !g.length)) err(`calldesk ${c.id}`, `report field "${f.label}" has no accepted answers`); });
  }
  for (const k of cdClips(A.CALLDESK || [])) {
    if (!existsSync(join(root, 'audio', 'calldesk', `${k.id}.mp3`))) err(`calldesk clip ${k.id}`, 'audio file missing: run node tools/calldesk-audio.mjs');
    else if (man[k.id] !== clipHash(k)) err(`calldesk clip ${k.id}`, 'text changed since the audio was made: run node tools/calldesk-audio.mjs');
  }
}
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

/* Walk every data structure and validate anything that looks like a
   question, exercise, illustrated infographic or term link. */
const seen = new WeakSet();
const STEMS = new Map();
const count = { questions: 0, exercises: 0, links: 0 };
const rewritten = {}; // per track: rewritten questions, and how many have the right answer as the longest option
function walk(v, where) {
  if (typeof v === 'string') {
    count.links += (v.match(/\[\[/g) || []).length;
    for (const m of v.matchAll(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g)) if (!A.findTerm(m[1])) warn(where, `glossary link [[${m[1]}]] has no entry (shown as bold text)`);
    for (const m of v.matchAll(/#\/lesson\/(\w+)\/(\w+)\/(\w+)/g)) if (!A.LESSON_MAP.has(`${m[1]}.${m[2]}.${m[3]}`)) err(where, `link to missing lesson ${m[0]}`);
    for (const m of v.matchAll(/\]\(#\/scenarios\/([\w-]+)\)/g)) if (!A.SCENARIOS.some((x) => x.id === m[1])) err(where, `link to missing scenario ${m[1]}`);
    for (const m of v.matchAll(/\]\(#\/tools\/([\w-]+)\)/g)) if (!(A.DESK_TOOL_MAP && A.DESK_TOOL_MAP.has(m[1]))) err(where, `link to missing desk tool ${m[1]}`);
    for (const m of v.matchAll(/\]\(#\/calldesk\/([\w-]+)\)/g)) if (!(A.CALLDESK || []).some((x) => x.id === m[1])) err(where, `link to missing Call Desk case ${m[1]}`);
    return;
  }
  if (!v || typeof v !== 'object' || seen.has(v)) return;
  seen.add(v);
  if (typeof v.q === 'string' && 't' in v) {
    count.questions++;
    if (v.t === 'tf') { if (typeof v.a !== 'boolean') err(where, `true/false answer must be boolean: "${v.q.slice(0, 50)}"`); }
    else if (!Array.isArray(v.o) || !Number.isInteger(v.a) || v.a < 0 || v.a >= v.o.length) err(where, `answer index out of range: "${v.q.slice(0, 50)}"`);
    if (!v.e) warn(where, `question has no explanation: "${v.q.slice(0, 50)}"`);
    // Answer-length cue: a correct option much longer than every wrong one gives the answer away.
    if (v.t !== 'tf' && Array.isArray(v.o) && v.o.length > 2 && Number.isInteger(v.a)) {
      const len = v.o.map((x) => String(x).length); const other = Math.max(...len.filter((_, i) => i !== v.a));
      if (len[v.a] > other * 1.5) warn(where, `correct option is ${(len[v.a] / other).toFixed(1)}x longer than any wrong one (answer cue): "${v.q.slice(0, 50)}"`);
    }
    // Absolute words ("only", "never", "every"...) in two or more wrong options but not the right one let test-wise learners eliminate them.
    if (v.t !== 'tf' && Array.isArray(v.o) && Number.isInteger(v.a)) {
      const abs = /\b(always|never|only|all|none|every|guaranteed)\b/i;
      if (v.o.filter((o, i) => i !== v.a && abs.test(o)).length >= 2 && !abs.test(v.o[v.a])) warn(where, `absolute words only in wrong options (answer cue): "${v.q.slice(0, 50)}"`);
    }
    // Rewritten questions (marked "since") are held to a stricter standard: no length cue at all,
    // no careless-behaviour options anyone can rule out, and a valid go-live date.
    if (v.since || v.bank) {
      if (v.since && Number.isNaN(Date.parse(v.since))) err(where, `question "since" is not a date: "${v.q.slice(0, 50)}"`);
      if (v.t === 'tf') err(where, `rewritten question is true/false; use four options: "${v.q.slice(0, 50)}"`);
      else if (Array.isArray(v.o) && Number.isInteger(v.a)) {
        const len = v.o.map((x) => String(x).length); const other = Math.max(...len.filter((_, i) => i !== v.a));
        if (len[v.a] > other * 1.1) err(where, `rewritten question: correct option is ${(len[v.a] / other).toFixed(2)}x the longest wrong one (keep it within 1.1x): "${v.q.slice(0, 50)}"`);
        const careless = /\b(ignore|do nothing|wait and see|pretend|hope it|whatever)\b/i;
        v.o.forEach((o, i) => { if (i !== v.a && careless.test(o)) err(where, `rewritten question: wrong option "${o.slice(0, 40)}" is careless behaviour anyone can rule out; use a real mistake`); });
        const abs = /\b(always|never|only|all|none|every|guaranteed)\b/i;
        if (v.o.filter((o, i) => i !== v.a && abs.test(o)).length >= 2 && !abs.test(v.o[v.a])) err(where, `rewritten question: absolute words only in wrong options (answer cue): "${v.q.slice(0, 50)}"`);
        const r = rewritten[String(where).split('.')[0]] ||= { n: 0, longest: 0 }; r.n++; if (len[v.a] > other) r.longest++;
      }
    }
    // A negative stem must say so loudly.
    if (/\b(not|except)\b/.test(v.q) && !/\b(NOT|EXCEPT)\b/.test(v.q) && v.t !== 'tf') warn(where, `negative stem: write NOT/EXCEPT in capitals: "${v.q.slice(0, 50)}"`);
    // Before/after items must not repeat a lesson question word for word.
    const stem = v.q.toLowerCase().replace(/\W+/g, ' ').trim();
    if (STEMS.has(stem) && STEMS.get(stem) !== where && (where === 'PREPOST' || STEMS.get(stem) === 'PREPOST')) warn(where, `same question as ${STEMS.get(stem)}: "${v.q.slice(0, 50)}"`);
    if (!STEMS.has(stem)) STEMS.set(stem, where);
  }
  if (typeof v.type === 'string' && (v.options || v.items || v.fields)) {
    const t = v.type; count.exercises++;
    if (t === 'choose' && v.options.filter((o) => o.correct).length !== 1) err(where, `choose exercise needs exactly one correct option: "${String(v.prompt).slice(0, 50)}"`);
    if (t === 'multi' && !v.options.some((o) => o.correct)) err(where, 'multi exercise has no correct option');
    if (t === 'classify') v.items.forEach((it) => { if (!v.categories.includes(it.answer)) err(where, `classify answer "${it.answer}" is not a category`); });
    if (t === 'order' && v.items.length < 2) err(where, 'order exercise needs 2+ items');
    if (t === 'extract') v.fields.forEach((f) => { if (!f.accept || !f.accept.length) err(where, `extract field "${f.label}" has no accepted answers`); });
  }
  if (v.ig && v.art && !A.ART[v.art]) err(where, `illustration "${v.art}" missing from ART`);
  if (v.ig === 'versus') (v.items || []).forEach((it) => { if (it.art && !A.ART[it.art]) err(where, `illustration "${it.art}" missing from ART`); });
  if (v.ig === 'anatomy') (v.pins || []).forEach((p) => { if (p.x < 0 || p.x > 100 || p.y < 0 || p.y > 100) err(where, `pin "${p.t}" outside the figure`); });
  if (v.libPhoto && !(A.LIB_MAP.get(v.libPhoto) || {}).photo) err(where, `libPhoto "${v.libPhoto}" has no photo`);
  for (const [k, x] of Object.entries(v)) walk(x, where);
}

A.TRACKS.forEach((t) => t.modules.forEach((m) => m.lessons.forEach((l) => {
  const key = `${t.id}.${m.id}.${l.id}`;
  if (!l.title || !l.minutes) err(key, 'lesson needs a title and minutes');
  // Every learning objective needs at least one knowledge-check question.
  if ((l.check || []).length < (l.objectives || []).length) err(key, `${(l.check || []).length} questions for ${l.objectives.length} objectives: add one per objective`);
  walk(l, key);
})));
/* Module quiz banks: new applied questions, held to the rewrite standard plus
   four options, a full explanation, no repeat of a lesson question, and the
   right answer spread over the four positions. */
const LESSON_STEMS = new Set();
A.TRACKS.forEach((t) => t.modules.forEach((m) => m.lessons.forEach((l) => (l.check || []).forEach((q) => LESSON_STEMS.add(q.q.toLowerCase().replace(/\W+/g, ' ').trim())))));
let bankTotal = 0; const BANK_LONGEST = {};
A.TRACKS.forEach((t) => t.modules.forEach((m) => {
  if (!m.quiz) return;
  const w = `${t.id}.${m.id}.quiz`; bankTotal += m.quiz.length;
  m.quiz.forEach((q) => {
    const s = String(q.q || '').slice(0, 50);
    if (!q.bank) err(w, `bank question needs bank: true: "${s}"`);
    if (!['mc', 'scenario', 'wwyd'].includes(q.t)) err(w, `bank question type must be mc, scenario or wwyd: "${s}"`);
    if (!Array.isArray(q.o) || q.o.length !== 4) err(w, `bank question needs exactly four options: "${s}"`);
    if (String(q.e || '').length < 140) err(w, `bank explanation too short (${String(q.e || '').length} chars; say why the answer is right and why the most tempting wrong one is wrong): "${s}"`);
    if (LESSON_STEMS.has(String(q.q).toLowerCase().replace(/\W+/g, ' ').trim())) err(w, `bank question repeats a lesson question: "${s}"`);
    if (Array.isArray(q.o) && new Set(q.o.map((o) => o.toLowerCase())).size !== q.o.length) err(w, `duplicate options: "${s}"`);
  });
  const pos = [0, 0, 0, 0]; m.quiz.forEach((q) => { if (Number.isInteger(q.a) && q.a < 4) pos[q.a]++; });
  if (m.quiz.length >= 4 && Math.max(...pos) > Math.ceil(m.quiz.length / 2)) err(w, `right answer sits in the same position too often (${pos.join('/')}); spread it`);
  walk(m.quiz, w);
  const bl = (BANK_LONGEST[t.id] ||= { n: 0, longest: 0 });
  m.quiz.forEach((q) => { if (!Array.isArray(q.o)) return; const len = q.o.map((o) => o.length); bl.n++; if (len[q.a] > Math.max(...len.filter((_, i) => i !== q.a))) bl.longest++; });
}));
Object.entries(BANK_LONGEST).forEach(([t, r]) => { if (r.longest / r.n > 0.3) err(`${t} quiz bank`, `the right answer is the longest option in ${r.longest} of ${r.n} questions (keep it at 30% or less)`); });
['SCENARIOS', 'TREES', 'EXERCISES', 'FLASHCARDS', 'EXAMS', 'REF', 'GLOSSARY', 'PREPOST'].forEach((n) => A[n] && walk(A[n], n));

/* Final exam cases: each variant needs a title, steps with exercises and one
   fictional document step; simulation days need exactly one best option per stage. */
let finalCases = 0;
Object.entries(A.EXAMS || {}).forEach(([tid, E]) => [E, ...(E.variants || [])].forEach((c, k) => {
  const where = `EXAMS.${tid}${k ? `.variants[${k - 1}]` : ''}`; finalCases++;
  if (!Array.isArray(c.steps) || c.steps.length < 4) err(where, 'a final case needs 4+ steps');
  (c.steps || []).forEach((s, i) => { if (!s.exercise || !s.title || !s.label) err(`${where}.steps[${i}]`, 'step needs label, title and exercise'); });
  if (!k && (E.variants || []).length < 2) err(where, 'each final needs 2+ extra cases (variants)');
  if (k) {
    if (!c.caseTitle || !c.intro) err(where, 'a variant needs caseTitle and intro');
    if (!JSON.stringify(c.steps).includes('"doc":')) err(where, 'a variant needs one document step ({doc} block)');
  }
}));
if (A.SIM) [A.SIM, ...(A.SIM.variants || [])].forEach((S, k) => {
  const where = `SIM${k ? `.variants[${k - 1}]` : ''}`; finalCases++;
  if (!k && (S.variants || []).length < 2) err(where, 'the simulation needs 2+ extra days (variants)');
  if (!S.intro || !Array.isArray(S.stages) || S.stages.length < 5) err(where, 'a simulation day needs an intro and 5+ stages');
  (S.stages || []).forEach((st, i) => {
    if (st.options.filter((o) => o.pts === 3).length !== 1) err(`${where}.stages[${i}]`, 'needs exactly one best (pts 3) option');
    st.options.forEach((o) => { if (!o.text || !o.result || typeof o.pts !== 'number') err(`${where}.stages[${i}]`, 'option needs text, pts and result'); });
  });
});

/* Glossary */
const terms = new Map();
A.GLOSSARY.forEach((g) => {
  const k = g.term.toLowerCase();
  if (terms.has(k)) err('GLOSSARY', `duplicate term "${g.term}"`);
  terms.set(k, g);
  if (!g.def || !g.simple || !g.full || !g.cat) err('GLOSSARY', `"${g.term}" needs full, cat, def and simple`);
  (g.related || []).forEach((r) => { if (!A.findTerm(r)) warn('GLOSSARY', `"${g.term}" relates to missing term "${r}"`); });
});

/* Visual Library */
A.LIBRARY.forEach((x) => {
  const w = `library/${x.id}`;
  if (!x.photo && !x.art) err(w, 'needs a photo or an illustration');
  if (x.art && !A.ART[x.art]) err(w, `illustration "${x.art}" missing`);
  if (x.photo) {
    const p = A.LIB_PHOTOS[x.photo];
    if (!p) err(w, `photo "${x.photo}" missing from LIB_PHOTOS`);
    else [p.local, p.localSm].forEach((f) => { if (!existsSync(join(root, f))) err(w, `image file ${f} not found`); });
  }
  [...x.lessons, ...(x.strip || [])].forEach((k) => { if (!A.LESSON_MAP.has(k)) err(w, `lesson ${k} not found`); });
  (x.related || []).forEach((r) => { if (!A.LIB_MAP.has(r)) err(w, `related item ${r} not found`); });
});

Object.values(A.LIB_EXTRA_DEPTS || {}).flat().forEach((id) => { if (!A.LIB_MAP.has(id)) err('library departments', `unknown item "${id}"`); });

/* Glossary departments: every term is tagged, with known department codes only. */
A.GLOSSARY.forEach((g) => { const c = (A.GLOSSARY_DEPTS || {})[g.term]; if (!c || !/^[MOSACN]+$/.test(c)) err(`glossary/${g.term}`, 'needs a department in src/05zz-glossary-depts.js (M, O, S, A, C, N)'); });
Object.keys(A.GLOSSARY_DEPTS || {}).forEach((t) => { if (!A.GLOSSARY.some((g) => g.term === t)) err(`glossary departments`, `"${t}" is not a glossary term`); });

/* Screen guides: every software screen slot has plain text and an official help link. */
(A.SHOT_SLOTS || []).forEach((s) => {
  const w = `screen guide ${s.slot}`;
  if (!s.about) err(w, 'needs "about" text');
  const host = { Samsara: 'kb.samsara.com', Fleetio: 'help.fleetio.com' }[s.app];
  if (!Array.isArray(s.help) || !host || !new RegExp(`^https://${host.replace(/\./g, '\\.')}/`).test(s.help[1] || '')) err(w, `needs a help link on ${host || 'the vendor help site'}`);
});

/* Software & Platforms */
const swIds = new Set(A.SOFTWARE.map((s) => s.id));
A.SOFTWARE.forEach((s) => {
  const w = `software/${s.id}`;
  // "Best practices" is required only on the platforms that replaced their academies.
  A.SW_SECTIONS.forEach(([k]) => { if (k !== 'check' && (k !== 'best' || ['samsara', 'fleetio'].includes(s.id)) && !(s.sections[k] || []).length) err(w, `section "${k}" is empty`); });
  if (s.quiz.length < 3) err(w, 'needs at least 3 quiz questions');
  if (!s.sources.length) err(w, 'needs official sources');
  if (!s.checked) err(w, 'needs a "facts checked" date');
  walk(s, w);
});

/* Learning path references */
const pathItem = (it, w) => {
  if (it.m) { const [t, m] = it.m.split('.'); if (!(A.TRACK_BY_ID[t] && A.TRACK_BY_ID[t].modules.some((x) => x.id === m))) err(w, `module ${it.m} not found`); }
  if (it.sw && !swIds.has(it.sw)) err(w, `platform ${it.sw} not found`);
};
A.LEARN_PATH.forEach((st) => (st.items || []).forEach((it) => pathItem(it, `path/${st.id}`)));
A.LEARN_TOGETHER.forEach((g) => g.items.forEach((it) => pathItem(it, `together/${g.t}`)));
A.NOT_YET.forEach(([, t, key]) => pathItem({ m: key }, `not-yet/${t}`));

/* Platform facts age: reminder to re-check the official sources quarterly. */
const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
A.SOFTWARE.forEach((s) => {
  const m = String(s.checked || '').toLowerCase().match(/^(\w+) (\d{4})$/); const mi = m ? MONTHS.indexOf(m[1]) : -1;
  if (mi < 0) { err(`software/${s.id}`, `"checked" should be like "October 2026", got "${s.checked}"`); return; }
  const now = new Date(); const age = (now.getFullYear() - +m[2]) * 12 + now.getMonth() - mi;
  if (age >= 3) warn(`software/${s.id}`, `facts last checked ${s.checked} (${age} months ago): re-check the official sources and update "checked"`);
});

/* Quality gate for lesson practice and checks. Known weak spots are listed in
   tools/quality-baseline.json; anything NOT on that list is an error, so new
   content has to meet the bar while old content is repaired. The baseline
   only shrinks: after fixing items, run `node tools/check.mjs --baseline`
   (it drops fixed entries and never adds new ones).
   Rules:
   - terse-why: an option or item explains itself in fewer than 4 words
   - multi-wrong: a multi-select exercise has fewer than 2 wrong options
   - classify-cats: a classify exercise has fewer than 3 categories
   - dup-check: two knowledge-check questions in one lesson ask nearly the same thing
   - extract-brittle: every accepted answer for a field is a phrase of 3+ words */
const QUALITY_FILE = join(root, 'tools/quality-baseline.json');
const qHash = (x) => { let h = 5381; for (const c of String(x)) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0; return h.toString(36); };
const quality = new Map(); // id -> label
const flag = (rule, key, text, label) => quality.set(`${rule}|${key}|${qHash(text)}`, `${key}: ${rule}: ${label}`);
const words = (x) => String(x || '').replace(/\*\*|\[\[|\]\]/g, '').trim().split(/\s+/).filter(Boolean).length;
const stemWords = (q) => new Set(String(q).toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(' ').filter((w) => w.length > 2));
function qualityWalk(v, key) {
  if (!v || typeof v !== 'object') return;
  if (Array.isArray(v)) { v.forEach((x) => qualityWalk(x, key)); return; }
  if (typeof v.type === 'string' && (v.options || v.items || v.fields)) {
    const p = String(v.prompt || '').slice(0, 50);
    const parts = v.type === 'choose' || v.type === 'multi' ? v.options : v.type === 'classify' ? v.items : [];
    const terse = parts.filter((o) => words(o.why) < 4).length;
    if (terse) flag('terse-why', key, v.prompt + v.type, `${terse} of ${parts.length} explanations under 4 words: "${p}"`);
    if (v.type === 'multi' && v.options.filter((o) => !o.correct).length < 2) flag('multi-wrong', key, v.prompt, `only ${v.options.filter((o) => !o.correct).length} wrong option(s): "${p}"`);
    if (v.type === 'classify' && v.categories.length < 3) flag('classify-cats', key, v.prompt, `${v.categories.length} categories: "${p}"`);
    if (v.type === 'extract') v.fields.forEach((fd) => { if (fd.accept && fd.accept.every((t) => !/^[\d.:\s$%,]+h?$/.test(t) && words(t) >= 3)) flag('extract-brittle', key, fd.label, `every accepted answer for "${fd.label}" is 3+ words`); });
  }
  Object.values(v).forEach((x) => qualityWalk(x, key));
}
A.TRACKS.forEach((t) => t.modules.forEach((m) => m.lessons.forEach((l) => {
  const key = `${t.id}.${m.id}.${l.id}`;
  qualityWalk([l.body, l.practical], key);
  // Block shapes the renderer depends on (a wrong shape throws in the browser).
  const shape = (b) => {
    if (!b || typeof b !== 'object') return;
    if (b.compare) ['yes', 'no'].forEach((k) => { const c = b.compare[k]; if (!c || typeof c.title !== 'string' || !Array.isArray(c.items)) err(key, `compare.${k} needs { title, items: [] }`); });
    if (b.table && (!Array.isArray(b.table.head) || !Array.isArray(b.table.rows))) err(key, 'table needs head and rows arrays');
    if (b.tabs) { if (!Array.isArray(b.tabs)) err(key, 'tabs must be an array'); else b.tabs.forEach((t) => (t.body || []).forEach(shape)); }
    if (b.dialog && !Array.isArray(b.dialog)) err(key, 'dialog must be an array');
    if ((b.ol && !Array.isArray(b.ol)) || (b.ul && !Array.isArray(b.ul))) err(key, 'ol/ul must be arrays');
  };
  (l.body || []).forEach(shape);
  const qs = (l.check || []).map((q) => [q.q, stemWords(q.q)]);
  qs.forEach(([qa, a], i) => qs.slice(i + 1).forEach(([qb, b]) => {
    const inter = [...a].filter((w) => b.has(w)).length; const uni = new Set([...a, ...b]).size;
    if (uni && inter / uni >= 0.5) flag('dup-check', key, qa + '|' + qb, `"${qa.slice(0, 40)}" ≈ "${qb.slice(0, 40)}"`);
  }));
})));
{
  const base = existsSync(QUALITY_FILE) ? JSON.parse(readFileSync(QUALITY_FILE, 'utf8')) : [];
  const baseSet = new Set(base);
  const fresh = [...quality.keys()].filter((id) => !baseSet.has(id));
  const fixed = base.filter((id) => !quality.has(id));
  const arg = process.argv.find((x) => x.startsWith('--baseline'));
  if (arg) {
    const next = arg === '--baseline=init' ? [...quality.keys()].sort() : base.filter((id) => quality.has(id));
    writeFileSync(QUALITY_FILE, JSON.stringify(next, null, 0).replace(/","/g, '",\n"') + '\n');
    console.log(`Quality baseline: ${base.length} -> ${next.length} item(s).`);
  } else {
    fresh.forEach((id) => err('quality', quality.get(id) + ' (new content must meet the bar; see tools/check.mjs)'));
    if (fixed.length) warn('quality', `${fixed.length} baseline item(s) are fixed: run node tools/check.mjs --baseline to shrink the baseline`);
  }
  const byRule = {}; base.forEach((id) => { if (quality.has(id)) { const r = id.split('|')[0]; byRule[r] = (byRule[r] || 0) + 1; } });
  console.log(`Quality baseline (known weak spots left to repair): ${Object.entries(byRule).map(([r, n]) => `${r} ${n}`).join(', ') || 'none'}.`);
}

const lessons = A.TRACKS.reduce((n, t) => n + t.modules.reduce((a, m) => a + m.lessons.length, 0), 0);
console.log(`Checked ${A.TRACKS.length} tracks, ${lessons} lessons, ${A.GLOSSARY.length} glossary terms, ${A.LIBRARY.length} library items, ${A.SOFTWARE.length} platforms.`);
// In each track's rewritten questions the right answer may be the longest no more often than chance plus a margin.
Object.entries(rewritten).forEach(([t, r]) => { if (r.longest / r.n > 0.3) err(`${t} rewritten questions`, `the right answer is the longest option in ${Math.round(100 * r.longest / r.n)}% of them (keep it at 30% or less)`); });
console.log(`Validated ${count.questions} questions, ${count.exercises} exercises, ${count.links} glossary links, ${bankTotal} module-quiz bank questions, ${finalCases} final-exam cases.`);
if (warnings.length) console.log(`\n${warnings.length} warning(s):\n  ` + [...new Set(warnings)].join('\n  '));
if (errors.length) { console.log(`\n${errors.length} error(s):\n  ` + errors.join('\n  ')); process.exit(1); }
console.log('\nNo errors.');
