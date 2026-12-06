// Reviewer pack: one printable task per rebuilt coordinator skill, for a
// working fleet maintenance coordinator or manager to check for free.
// Each task shows the scenario as learners see it, the academy's answer key
// and the rules it relies on (front), and a review sheet (back): what would a
// real MC do differently? Built from the academy's own content, so it never
// drifts from the lessons. Print double-sided.
// Usage: node tools/reviewer-pack.mjs [out.pdf]   (needs Edge or Chrome, like the sweep)
//        writes the .html next to the PDF.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadAcademy, root } from './load.mjs';
import { launchBrowser } from './browser.mjs';

const A = loadAcademy(['renderBlocks', 'docHTML', 'diagramHTML', 'inline', 'esc', 'CONTACT_EMAIL', 'DEPT_BY_ID']);
const { esc } = A;
// Optional: --dept <id> or --track <id> builds a pack from that department's
// (or level's) lessons instead of the maintenance tasks below.
const argv = process.argv.slice(2); const opt = (k) => { const i = argv.indexOf(k); return i >= 0 ? argv.splice(i, 2)[1] : null; };
const DEPT = opt('--dept'); const TRACK = opt('--track');
const outPdf = resolve(argv[0] || join(root, `reviewer-pack${TRACK ? '-' + TRACK : DEPT ? '-' + DEPT : ''}.pdf`));
const outHtml = outPdf.replace(/\.pdf$/i, '') + '.html';

const lesson = (key) => { const [t, m, l] = key.split('.'); return A.TRACKS.find((x) => x.id === t).modules.find((x) => x.id === m).lessons.find((x) => x.id === l); };
const deep = (key, title) => { const d = (lesson(key).deep || []).find((x) => x.title === title); if (!d) throw new Error(`deep "${title}" not found in ${key}`); return d.blocks; };
const scen = (id) => { const s = A.SCENARIOS.find((x) => x.id === id); if (!s) throw new Error(`scenario ${id} not found`); return s; };
const find = (blocks, pred) => { const b = blocks.find(pred); if (!b) throw new Error('block not found'); return b; };
const L = 'ABCDEFGH';

const scenarioHTML = (s) => `<div class="msg"><div class="msg__h">${esc(s.from)} · ${esc((s.ctx || []).join(' · '))}</div><p>${esc(s.message)}</p></div>
  <ol class="opts">${s.options.map((o, i) => `<li><b>${L[i]}</b> ${esc(o.text)}</li>`).join('')}</ol>`;
const scenarioKey = (s) => s.options.map((o, i) => `<li><b>${L[i]} · ${esc(o.grade)}</b> — ${esc(o.fb)}</li>`).join('');
const exerciseHTML = (ex) => {
  if (ex.type === 'order') return `<p><b>Exercise:</b> ${esc(ex.prompt)}</p><ol class="opts">${ex.items.map((t) => `<li>${esc(t)}</li>`).join('')}</ol>`;
  if (ex.type === 'classify') return `<p><b>Exercise:</b> ${esc(ex.prompt)} (${ex.categories.map(esc).join(' / ')})</p><ul class="opts">${ex.items.map((it) => `<li>${esc(it.text)}</li>`).join('')}</ul>`;
  if (ex.type === 'choose' || ex.type === 'multi') return `<p><b>Exercise:</b> ${esc(ex.prompt)}</p><ol class="opts">${ex.options.map((o, i) => `<li><b>${L[i]}</b> ${esc(o.text)}</li>`).join('')}</ol>`;
  if (ex.type === 'extract') return `<p><b>Exercise:</b> ${esc(ex.prompt)}</p><ul class="opts">${ex.fields.map((f) => `<li>${esc(f.label)}</li>`).join('')}</ul>`;
  return '';
};
const exerciseKey = (ex) => {
  if (ex.type === 'order') return '<li>Order as listed above (top to bottom is correct).</li>';
  if (ex.type === 'classify') return ex.items.map((it) => `<li>${esc(it.text)} → <b>${esc(it.answer)}</b>. ${esc(it.why || '')}</li>`).join('');
  if (ex.type === 'choose' || ex.type === 'multi') return ex.options.map((o, i) => `<li><b>${L[i]} ${o.correct ? '✔ correct' : '✘'}</b> — ${esc(o.why || '')}</li>`).join('');
  if (ex.type === 'extract') return ex.fields.map((f) => `<li>${esc(f.label)}: <b>${esc(f.accept[0])}</b></li>`).join('');
  return '';
};
const ROLE = { operations: 'dispatcher or operations manager', security: 'security or safety lead', samsara: 'Samsara user at your company', fleetio: 'Fleetio user at your company' };
const SCOPE = TRACK ? (A.TRACKS.find((t) => t.id === TRACK) || {}).dept : DEPT;
const who = (SCOPE && ROLE[SCOPE]) || 'maintenance coordinator';
const reviewBox = (n) => `<section class="review"><h3>Task ${n} · your review</h3>
  <p class="q">1. What would a real ${who} do differently here? Anything missing, in the wrong order, or that wouldn't happen on a real shift?</p><div class="lines"></div>
  <p class="q">2. Is anything wrong, outdated or unrealistic: rules, numbers, prices, times, wording?</p><div class="lines short"></div>
  ${SCOPE ? '<p class="q">Are the "can do" and "escalate" lines right for how your company works? Who really owns each decision?</p><div class="lines short"></div>' : ''}
  <p class="q">3. How realistic is this task? <span class="boxes">☐ 1 not at all &nbsp; ☐ 2 &nbsp; ☐ 3 &nbsp; ☐ 4 &nbsp; ☐ 5 exactly like the job</span></p></section>`;

const pages = [];
const page = (n, title, objective, scenario, key, rules) => pages.push(`<article class="page">
  <header><span class="tag">Task ${n} of TOTAL</span><h2>${esc(title)}</h2><p class="obj"><b>Objective:</b> ${esc(objective)}</p></header>
  <section><h3>Scenario (as learners see it)</h3>${scenario}</section>
  <section class="key"><h3>Academy answer key</h3><ul>${key}</ul>${rules ? `<p class="rules"><b>Rules relied on:</b> ${esc(rules)}</p>` : ''}</section>
  ${reviewBox(n)}</article>`);

if (!SCOPE) {
// 1. Out of service at a roadside inspection
{
  const s = scen('roadside-oos'); const ex = find(lesson('beginner.m9.l2').body, (x) => x && x.exercise && x.exercise.type === 'order').exercise;
  page(1, 'Truck put out of service at a roadside inspection', 'Given a roadside report with an out-of-service brake violation, keep the unit parked, get it repaired at the scene, and certify the report within 15 days.',
    scenarioHTML(s) + exerciseHTML(ex), scenarioKey(s) + exerciseKey(ex), '49 CFR 396.9(c) out-of-service vehicles may not be driven until repaired; 396.9(d) carrier certifies corrections within 15 days and keeps a copy 12 months.');
}
// 2. Expired annual inspection at dispatch
{
  const s = scen('annual-lapse'); const ex = find(deep('advanced.m1.l1', 'The annual inspection program'), (x) => x && x.exercise).exercise;
  page(2, 'Expired annual inspection found at dispatch', 'Given a loaded trailer with an expired periodic inspection, stop it from being dispatched and fix the gap without losing the load.',
    scenarioHTML(s) + exerciseHTML(ex), scenarioKey(s) + exerciseKey(ex), '49 CFR 396.17 periodic inspection at least every 12 months; 396.19 inspector qualifications; 396.21 report kept 14 months; 396.25 brake inspectors.');
}
// 3. Fault-code triage
{
  const blocks = deep('advanced.m2.l1', 'Triage a fault list'); const table = find(blocks, (x) => x && x.table).table; const ex = find(blocks, (x) => x && x.exercise).exercise;
  const tbl = `<table class="t"><thead><tr>${table.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  page(3, 'Triage a telematics fault list', 'Given a multi-code fault snapshot, put every code in order of urgency and choose the right action for each.',
    `<p>T-412's telematics fault snapshot at 06:40:</p>${tbl}${exerciseHTML(ex)}`, exerciseKey(ex), 'SPN/FMI meanings follow SAE J1939 (paid standard; checked against public engine-maker guides).');
}
// 4. Tire pressure alert
{
  const s = scen('tpms-alert');
  page(4, 'Falling tire pressure on a loaded trailer', 'Given a tire-pressure alert, decide whether the unit may keep moving, and what the tire vendor needs.',
    scenarioHTML(s), scenarioKey(s), '49 CFR 393.75(a)(3) flat or audible leak is out of service; 393.75(i)(1) pressure too low for the load; FMCSA records under 50% of maximum pressure as out of service.');
}
// 5. Invoice review (practice invoice with planted errors)
{
  const blocks = deep('beginner.m8.l2', 'Reading a truck-stop service invoice');
  const docs = blocks.filter((x) => x && x.doc); const ex = find(blocks, (x) => x && x.exercise).exercise;
  page(5, 'Check a service invoice before payment', 'Given last month\'s invoice and a new one for the same truck, find every line that needs a question before payment.',
    `<p><b>Last month's invoice for the same truck</b> (INV 417-20931, approved and paid): odometer 412,880 mi · PO 48810, approved by J. Patel · glad hand seals 0.5 h labor · PM-A flat rate $135 · two oil filters · shop supplies 8% of labor, capped at $45.</p><p><b>The new invoice to check:</b></p>${A.docHTML(docs[1].doc)}${exerciseHTML(ex)}`, exerciseKey(ex), '');
}
// 6. Roadside service ticket
{
  const blocks = deep('advanced.m4.l2', 'Reading a roadside service ticket');
  const doc = find(blocks, (x) => x && x.doc).doc; const ex = find(blocks, (x) => x && x.exercise).exercise;
  page(6, 'Read a roadside service ticket', 'Given a roadside repair ticket, check response time, mileage, charges and the authorization limit.',
    A.docHTML(Object.assign({}, doc, { notes: null })) + exerciseHTML(ex), exerciseKey(ex) + '<li>Also taught: call-out fee, round-trip mileage, roadside labor minimums, parts runs and staying inside the authorization ($1,040.25 of $1,200).</li>', '');
}
// 7. Air-brake diagram check
pages.push(`<article class="page"><header><span class="tag">Task 7 of TOTAL</span><h2>Check the air-brake diagram</h2><p class="obj"><b>Objective:</b> Learners use this diagram to judge how serious an air-loss call is. It must be right.</p></header>
  ${A.diagramHTML('airbrake', 'Simplified tractor-trailer air brake system, as shown to learners.')}
  <section class="review"><h3>Task 7 · your review</h3><p class="q">1. Is any part, connection or label wrong or misleading for a coordinator?</p><div class="lines"></div>
  <p class="q">2. Are the pressures right in practice: governor about 100–125 psi, low-air warning before 60 psi, spring brakes applying around 20–45 psi?</p><div class="lines short"></div></section></article>`);

}
if (SCOPE) {
  const tracks = A.TRACKS.filter((t) => (TRACK ? t.id === TRACK : t.dept === DEPT));
  if (!tracks.length) throw new Error(`no tracks for ${TRACK || DEPT}`);
  const list = (items) => items.map((i) => `<li>${esc(i)}</li>`).join('');
  const qKey = (q) => q.t === 'tf' ? `<li>${esc(q.q)} → <b>${q.a ? 'True' : 'False'}</b>. ${esc(q.e || '')}</li>` : `<li>${esc(q.q)} → <b>${esc(q.o[q.a])}</b>. ${esc(q.e || '')}</li>`;
  let n = 0;
  tracks.forEach((t) => t.modules.forEach((m) => m.lessons.forEach((l) => {
    const pr = l.practical || {}; const ex = pr.exercise || ((pr.blocks || []).find((x) => x && x.exercise) || {}).exercise;
    const cmp = ((l.body || []).find((x) => x && x.compare) || {}).compare;
    n++;
    page(n, `${t.level} · ${l.title}`, (l.objectives || []).join('; '),
      `<p><b>Example from the lesson:</b> ${esc(l.example ? l.example.text : '')}</p>${ex ? exerciseHTML(ex) : ''}`,
      (ex ? exerciseKey(ex) : '') + (cmp ? `<li><b>${esc(cmp.yes.title)}:</b><ul>${list(cmp.yes.items)}</ul></li><li><b>${esc(cmp.no.title)}:</b><ul>${list(cmp.no.items)}</ul></li>` : '') + (l.check || []).map(qKey).join('') + `<li><b>Key takeaways taught:</b> ${esc((l.takeaways || []).join(' '))}</li>`,
      null);
  })));
}
const total = pages.length;
// Printed double-sided, each task's scenario is on the front of a sheet and its
// review on the back. Notes pages keep that order: one after the cover, and one
// after task 5, whose invoice runs the scenario onto a second page.
const notes = '<article class="page notes"><h3>Notes</h3><div class="lines" style="height:600pt"></div></article>';
if (!SCOPE) pages.splice(5, 0, notes);
const cover = `<article class="page cover"><span class="tag">MC Academy · reviewer pack</span><h1>Would a real ${who} do it this way?</h1>
  <p>MC Academy is a free online course for fleet and transportation teams.${SCOPE ? ` This pack covers ${esc(TRACK ? A.TRACKS.find((t) => t.id === TRACK).level : (A.DEPT_BY_ID && A.DEPT_BY_ID[DEPT] ? A.DEPT_BY_ID[DEPT].title : DEPT))}.` : ''} These ${total} tasks come from the course exactly as learners see them, with the answers the course teaches.</p>
  <p><b>What we ask:</b> each task has the scenario on the front and a review sheet on the back. Spend 5–10 minutes per task. Tell us what a real ${who} would do differently, and anything wrong, outdated or unrealistic. Short notes are perfect. You don't need to check spelling or layout.</p>
  <p><b>About you (optional):</b></p><div class="about"><div>Name: ____________________</div><div>Role: ____________________</div><div>Years in this kind of work: ______</div><div>Fleet size you work with: ______</div></div>
  <p><b>Return it</b> by photo or scan to <b>${esc(A.CONTACT_EMAIL)}</b>. Thank you.</p>
  <p class="small">All fleets, units, vendors, people and numbers in the examples are fictional. Generated ${new Date().toISOString().slice(0, 10)} from the course content.</p></article>`;

const css = `
@page { size: A4; margin: 14mm; }
body { font: 10pt/1.45 "IBM Plex Sans", system-ui, sans-serif; color: #000; background: #fff; margin: 0; }
.page { break-after: page; } .page:last-child { break-after: auto; }
h1 { font-size: 22pt; margin: 6pt 0 10pt; } h2 { font-size: 15pt; margin: 4pt 0; } h3 { font-size: 11pt; margin: 10pt 0 4pt; }
.tag { font: 600 8pt "IBM Plex Mono", monospace; letter-spacing: .08em; text-transform: uppercase; border: 1px solid #000; padding: 1px 5px; }
.obj { margin: 4pt 0 0; } .msg { border: 1px solid #000; padding: 6pt 8pt; } .msg__h { font: 600 8pt "IBM Plex Mono", monospace; }
.msg p { margin: 3pt 0 0; } .opts { margin: 4pt 0; padding-left: 16pt; } .opts li { margin: 2pt 0; }
.key { border-left: 3pt solid #000; padding-left: 8pt; } .key ul { margin: 0; padding-left: 14pt; } .key li { margin: 2pt 0; } .rules { font-size: 9pt; }
.t { border-collapse: collapse; width: 100%; font-size: 9pt; } .t th, .t td { border: .5pt solid #777; padding: 2pt 4pt; text-align: left; }
.review { border: 1.5pt solid #000; padding: 4pt 8pt 8pt; margin-top: 8pt; break-before: page; break-inside: avoid; } .review .q { margin: 6pt 0 2pt; font-weight: 600; }
.lines { height: 150pt; background: repeating-linear-gradient(#fff 0 17pt, #999 17pt 17.6pt); } .lines.short { height: 90pt; }
.boxes { font-weight: 400; } .about { display: grid; grid-template-columns: 1fr 1fr; gap: 8pt; margin: 6pt 0 10pt; }
.cover p { max-width: 150mm; } .small { font-size: 8.5pt; color: #333; }
.sdoc, .dgfig { break-inside: avoid; } .sdoc__notes { display: none; }
.sdoc { zoom: .74; margin: 4pt 0; } .dgfig { zoom: .9; }
`;
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>MC Academy — Reviewer pack</title>
<link rel="stylesheet" href="${pathToFileURL(join(root, 'styles.css')).href}">
<style>${readFileSync(join(root, 'tools/print-bw.css'), 'utf8')}${css}</style></head>
<body>${cover}${notes}${pages.join('').replace(/TOTAL/g, total)}</body></html>`;
writeFileSync(outHtml, html);

const b = await launchBrowser();
await b.cdp('Page.enable');
await b.cdp('Page.navigate', { url: pathToFileURL(outHtml).href });
for (let i = 0; i < 50 && !(await b.evaluate('document.readyState === "complete"').catch(() => false)); i++) await new Promise((r) => setTimeout(r, 100));
await b.evaluate('document.fonts.ready.then(() => true)');
const pdf = await b.cdp('Page.printToPDF', { printBackground: true, preferCSSPageSize: true });
if (!pdf.result || !pdf.result.data) throw new Error('PDF printing failed: ' + JSON.stringify(pdf.error || pdf));
writeFileSync(outPdf, Buffer.from(pdf.result.data, 'base64'));
await b.close();
console.log(`Reviewer pack: cover + ${total} tasks → ${outPdf}`);
