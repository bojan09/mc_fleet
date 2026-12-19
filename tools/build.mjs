// Builds the app from the source modules in src/ (file-name order; the IIFE
// opens in the first module and closes in 06-engine.js):
//
//   script.js            everything except lesson text: a generated outline
//                        of the tracks (ids, titles, minutes) + engine + views
//   content/<track>.json lesson text per track (objectives, body, checks,
//                        examples, takeaways…), loaded when a page needs it
//
// The lesson modules (CONTENT below) build the tracks procedurally, so the
// build runs them in Node, then splits the result. It checks that outline +
// content put back together equal what the modules produce, syntax-checks
// script.js, and stamps content hashes:
//   index.html  script.js?v=<hash>, styles.css?v=<hash>
//   sw.js       VERSION (hash of every precached file), versioned URLs and
//               the content files to precache
// Usage: node tools/build.mjs
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'src');
const read = (f) => readFileSync(join(src, f), 'utf8');
const files = readdirSync(src).filter((f) => /^\d.*\.js$/.test(f)).sort();

// Modules that build TRACKS (and REF, RATECON, LESSON_MOVES used by the views).
const CONTENT = ['01-beginner.js', '02-advanced.js', '03-expert.js', '03b-enrich.js', '03c-deep.js', '03d-industry.js', '03e-invoicing.js', '03f-equipment.js', '03g-operations.js', '03h-operations-track.js', '03h2-operations-levels.js', '03k-process-visuals.js', '03k2-job-realism.js', '03l-software.js', '03l2-software-more.js', '03m-objective-checks.js', '03n-security-track.js', '03n2-security-levels.js', '03q-ops-beginner-more.js', '03r-security-beginner-more.js', '03s-ops-advanced-more.js', '03t-security-advanced-more.js', '03u-ops-expert-more.js', '03v-security-expert-more.js', '03w-question-rewrites.js', '03w2-question-rewrites-adv.js', '03x-afterhours-beginner.js', '03y-afterhours-advanced.js', '03z-afterhours-expert.js', '03zz-dispatch-path.js', '03zz2-safety-beginner.js', '03zz3-safety-advanced.js', '03zz4-safety-expert.js', '03zz4b-safety-hiring.js', '03zz5-msah-beginner.js', '03zz6-msah-advanced.js', '03zz7-lesson-coverage.js', '03zz7b-explanations.js', '03zz7t-tracking-beginner.js', '03zz7u-tracking-advanced.js', '03zz8-plain-language.js', '03zz9-quiz-bank.js'];
// Module quiz banks (src/03zz9<x>-bank-*.js) run with the lesson modules, after 03zz9-quiz-bank.js defines addQuizBank.
CONTENT.push(...files.filter((f) => /^03zz9[a-z]+-bank-.*\.js$/.test(f)));
CONTENT.push('03zzz9-lesson-visuals.js'); // infographics for lessons that had none
CONTENT.push('03zzz9y-tf-rewrites.js'); // last true/false checks rewritten, before depth checks are appended
CONTENT.push('03zzz9z-lesson-depth.js'); // deeper versions of the thinnest lessons (tools/depth-audit.mjs)
CONTENT.push('03zzz9z1-depth-tracker.js'); // records what the depth modules below add, for 03zzz9z9z-restore-depth.js
CONTENT.push('03zzz9z2-depth-ops.js'); // Operations Advanced and Expert depth
CONTENT.push('03zzz9z3-depth-sec.js'); // Security Advanced and Expert depth
CONTENT.push('03zzz9z4-depth-dispatch.js'); // Dispatch Beginner and Expert depth
CONTENT.push('03zzz9z5-depth-beginner.js'); // Security and Operations Beginner depth
CONTENT.push('03zzz9z6-depth-hiring.js'); // Safety hiring Beginner and Advanced depth
CONTENT.push('03zzz9z7-depth-tracking.js'); // Track & Trace Beginner and Advanced depth
CONTENT.push('03zzz9z8-depth-expert.js'); // the 25 lessons under 60 on the depth audit
CONTENT.push('03zzz9z9-explanations-2.js'); // last explanations under six words, after all checks are in place
// December 2026 audit, after the depth modules above so their checks keep their positions: helpers,
// deeper lessons, exercise and fact repairs, and last the plain-language pass for every level.
CONTENT.push(...files.filter((f) => /^03zzz9z[0-9z]/.test(f) && !CONTENT.includes(f)));
const LIGHT = ['id', 'title', 'minutes']; // lesson fields kept in script.js
const missing = CONTENT.filter((f) => !files.includes(f));
if (missing.length) throw new Error(`content modules not found: ${missing.join(', ')}`);

// 1. Run the lesson modules on their own.
const body = CONTENT.map(read).join('').replace(/^[\s\S]*?\(function\s*\(\)\s*\{\s*'use strict';/, '');
const data = new Function(`${body}\nreturn { TRACKS, REF, RATECON, LESSON_MOVES, SOFTWARE, SW_SECTIONS, SW_GROUPS };`)();

// A module quiz is its bank of applied questions plus half of the lesson questions (all of them when there is no bank).
const quizSize = (checks, bank) => (bank ? bank + Math.ceil(checks / 2) : checks);

// 2. Split: outline (light lesson fields) and per-track lesson content.
const outline = JSON.parse(JSON.stringify(data.TRACKS));
const content = {};
outline.forEach((t) => {
  content[t.id] = {};
  t.modules.forEach((m) => m.lessons.forEach((l) => {
    const heavy = {};
    Object.keys(l).filter((k) => !LIGHT.includes(k)).forEach((k) => { heavy[k] = l[k]; delete l[k]; });
    content[t.id][`${m.id}.${l.id}`] = heavy;
  }));
  // Module quiz bank (applied questions not used in the lessons) loads with the lesson text.
  t.modules.forEach((m) => { if (m.quiz) { content[t.id][`${m.id}._quiz`] = m.quiz; delete m.quiz; } });
});
// Platform pages: card, quiz and sources stay in script.js; the 14 page
// sections load with the page, from content/software.json.
const swOutline = JSON.parse(JSON.stringify(data.SOFTWARE));
content.software = {};
swOutline.forEach((p) => { content.software[p.id] = { sections: p.sections }; delete p.sections; });
// Extra final exam cases (src/05zzz<n>-variants-*.js) are only used on a
// final's page, so they load from content/finals.json instead of script.js.
// Each module only assigns EXAMS.<track>.variants or SIM.variants (plain data).
const VARIANTS = files.filter((f) => /^05zzz\d-variants-.*\.js$/.test(f));
{
  const exams = {}, sim = {};
  const proxy = new Proxy(exams, { get: (o, k) => (o[k] ||= {}) });
  for (const f of VARIANTS) new Function('EXAMS', 'SIM', `'use strict';\n${read(f)}`)(proxy, sim);
  const plain = (v, at) => {
    if (typeof v === 'function' || v === undefined) throw new Error(`final variants: ${at} is not plain data`);
    if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) plain(x, `${at}.${k}`);
  };
  content.finals = {};
  for (const [tid, o] of Object.entries(exams)) { if (Object.keys(o).join() !== 'variants') throw new Error(`final variants: EXAMS.${tid} sets more than variants`); content.finals[tid] = o.variants; }
  if (sim.variants) content.finals._sim = sim.variants;
  if (Object.keys(sim).some((k) => k !== 'variants')) throw new Error('final variants: SIM sets more than variants');
  plain(content.finals, 'finals');
}
const sha = (buf) => createHash('sha256').update(buf).digest('hex').slice(0, 10);
const dir = join(root, 'content');
if (existsSync(dir)) rmSync(dir, { recursive: true });
mkdirSync(dir);
const contentFiles = {};
for (const [id, c] of Object.entries(content)) {
  const text = JSON.stringify(c);
  writeFileSync(join(dir, `${id}.json`), text);
  contentFiles[id] = `content/${id}.json?v=${sha(text)}`;
}

// 3. script.js = generated outline module + every other module.
const generated = `/* =========================================================================
   T ACADEMY — script.js (built by tools/build.mjs)
   GENERATED: the track outline below comes from src/${CONTENT[0]}…${CONTENT[CONTENT.length - 1]}.
   Lesson text is in content/<track>.json and loaded on demand (05l-content).
   Edit the src/ modules, not this file.
   ========================================================================= */
(function () {
'use strict';
const TRACKS = ${JSON.stringify(outline)};
const [BEGINNER, ADVANCED, EXPERT, OPERATIONS] = ['beginner', 'advanced', 'expert', 'operations'].map((id) => TRACKS.find((t) => t.id === id));
const REF = ${JSON.stringify(data.REF)};
const RATECON = ${JSON.stringify(data.RATECON)};
const LESSON_MOVES = ${JSON.stringify(data.LESSON_MOVES)};
const SW_SECTIONS = ${JSON.stringify(data.SW_SECTIONS)};
const SW_GROUPS = ${JSON.stringify(data.SW_GROUPS)};
const SOFTWARE = ${JSON.stringify(swOutline)};
const SOFTWARE_MAP = new Map(SOFTWARE.map((s) => [s.id, s]));
const CONTENT_FILES = ${JSON.stringify(contentFiles)};
// Questions per module quiz, so pages without lesson text loaded can show it.
const QUIZ_SIZE = ${JSON.stringify(Object.fromEntries(data.TRACKS.flatMap((t) => t.modules.map((m) => [`${t.id}.${m.id}`, quizSize(m.lessons.reduce((a, l) => a + (l.check || []).length, 0), (m.quiz || []).length)]))))};
`;
const core = generated + files.filter((f) => !CONTENT.includes(f) && !VARIANTS.includes(f)).map(read).join('');
const out = join(root, 'script.js');
writeFileSync(out, core);
execFileSync(process.execPath, ['--check', out], { stdio: 'inherit' });

// 4. Outline + content must rebuild exactly what the lesson modules produce.
const rebuilt = JSON.parse(JSON.stringify(outline));
rebuilt.forEach((t) => t.modules.forEach((m) => { m.lessons.forEach((l, i) => { m.lessons[i] = Object.assign(l, content[t.id][`${m.id}.${l.id}`]); }); if (content[t.id][`${m.id}._quiz`]) m.quiz = content[t.id][`${m.id}._quiz`]; }));
const canon = (v) => JSON.stringify(v, (k, x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map((key) => [key, x[key]])) : x));
if (canon(rebuilt) !== canon(data.TRACKS)) throw new Error('outline + content do not match the lesson modules');
const swRebuilt = JSON.parse(JSON.stringify(swOutline)).map((p) => Object.assign(p, content.software[p.id]));
if (canon(swRebuilt) !== canon(data.SOFTWARE)) throw new Error('platform outline + content do not match the software modules');
const kb = (n) => `${Math.round(n / 1024)} KB`;
console.log(`Built script.js (${kb(core.length)}) and ${Object.keys(content).length} content files (${kb(Object.values(content).reduce((a, c) => a + JSON.stringify(c).length, 0))}) from ${files.length} modules.`);

// 5. Stamp hashes.
// Text files are hashed with LF line endings, so a Windows checkout (CRLF) and
// CI (LF) stamp the same versions.
const TEXT = /\.(html|js|css|json|webmanifest|svg|txt)$/;
const hash = (...names) => {
  const h = createHash('sha256');
  names.forEach((n) => { const buf = readFileSync(join(root, n)); h.update(TEXT.test(n) ? buf.toString('utf8').replace(/\r\n/g, '\n') : buf); });
  return h.digest('hex').slice(0, 10);
};
const stamp = (name, pairs) => {
  const file = join(root, name); let text = readFileSync(file, 'utf8');
  for (const [re, to] of pairs) { if (!re.test(text)) throw new Error(`${name}: ${re} not found`); text = text.replace(re, to); }
  writeFileSync(file, text);
};
const v = { js: hash('script.js'), css: hash('styles.css') };
stamp('index.html', [[/script\.js(\?v=\w+)?"/g, `script.js?v=${v.js}"`], [/styles\.css(\?v=\w+)?"/g, `styles.css?v=${v.css}"`]]);
stamp('sw.js', [
  [/'script\.js(\?v=\w+)?'/, `'script.js?v=${v.js}'`],
  [/'styles\.css(\?v=\w+)?'/, `'styles.css?v=${v.css}'`],
  [/(\/\/ content:start(\r?\n))[\s\S]*?([ \t]*\/\/ content:end)/, (_, start, nl, end) => `${start}${Object.values(contentFiles).map((f) => `  '${f}',${nl}`).join('')}${end}`]
]);
// App icons get a content hash too, so a changed icon has a new URL. Browsers
// that update an installed app (Chrome on Android) compare the manifest's icon
// URLs; an icon redrawn under the same file name may never reach the home screen.
for (const icon of ['icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png']) {
  const iv = hash(`icons/${icon}`), esc = icon.replace(/\./g, '\\.');
  if (icon === 'apple-touch-icon.png') stamp('index.html', [[new RegExp(`icons/${esc}(\\?v=\\w+)?"`, 'g'), `icons/${icon}?v=${iv}"`]]);
  else stamp('manifest.webmanifest', [[new RegExp(`"icons/${esc}(\\?v=\\w+)?"`, 'g'), `"icons/${icon}?v=${iv}"`]]);
  stamp('sw.js', [[new RegExp(`'icons/${esc}(\\?v=\\w+)?'`), `'icons/${icon}?v=${iv}'`]]);
}
// The release covers every precached file listed in sw.js (fonts, icons, content, thumbnails).
const precached = [...readFileSync(join(root, 'sw.js'), 'utf8').matchAll(/^\s+'([\w./-]+?)(?:\?v=\w+)?',?$/gm)].map((m) => m[1]).filter((f) => f !== './');
const release = hash(...new Set(['index.html', ...precached]));
stamp('sw.js', [[/const VERSION = '[^']*';/, `const VERSION = 'mca-${release}';`]]);
console.log(`Stamped release ${release} (script ${v.js}, styles ${v.css}).`);
