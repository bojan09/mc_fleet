// Final exams: a different case is picked on each attempt (never the same one
// twice in a row), every step can be answered, and the result page shows a
// step-by-step review. The expert simulation shows the stronger call for
// weaker decisions. Usage: node tools/finals-test.mjs
import { startServer, launchBrowser } from './browser.mjs';

const server = await startServer();
const b = await launchBrowser();
await b.cdp('Page.enable');
await b.cdp('Page.navigate', { url: server.base + '#/dashboard' });
await new Promise((r) => setTimeout(r, 1500));
const fail = [];
const check = (ok, label) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}`); if (!ok) fail.push(label); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// Play one exam attempt with whatever answers are first in each step; return what was seen.
const playExam = (tid) => b.evaluate(`(async () => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  location.hash = '#/dashboard'; await wait(80); location.hash = '#/final/${tid}'; await wait(250);
  const firstStep = document.querySelector('.tl-step__title')?.textContent;
  document.querySelector('[data-start]').click(); await wait(120);
  let steps = 0, docs = 0;
  for (let guard = 0; guard < 20; guard++) {
    const ex = document.querySelector('#stepEx .exercise'); if (!ex) break;
    steps++; if (document.querySelector('#finalRoot .sdoc')) docs++;
    ex.querySelectorAll('select').forEach((s) => { s.selectedIndex = 1; });
    ex.querySelectorAll('input.input').forEach((i) => { i.value = 'x'; });
    const opt = ex.querySelector('input[type=radio], input[type=checkbox]'); if (opt) opt.checked = true;
    ex.querySelector('[data-ex-check]').click(); await wait(60);
    const nb = document.querySelector('[data-next]'); if (!nb) return { error: 'no next button at step ' + steps };
    nb.click(); await wait(100);
  }
  return { firstStep, steps, docs, review: document.querySelectorAll('.final-review__step').length, live: document.querySelectorAll('.final-review [data-ex]').length, ring: !!document.querySelector('.result') };
})()`);

const TIDS = ['beginner', 'advanced', 'operations', 'opsadvanced', 'opsexpert', 'security', 'secadvanced', 'secexpert', 'afterhours', 'afhadvanced', 'afhexpert', 'dispatch', 'dspexpert', 'tracking', 'ttadvanced', 'safety', 'safadvanced', 'safexpert', 'msah', 'msahadvanced'];
for (const tid of TIDS) {
  const seen = [];
  for (let n = 0; n < 4; n++) {
    const r = await playExam(tid);
    if (r.error) { check(false, `${tid}: ${r.error}`); break; }
    check(r.ring && r.review === r.steps && r.steps >= 4, `${tid} attempt ${n + 1}: ${r.steps} steps, review shows ${r.review}`);
    check(r.live === 0, `${tid} attempt ${n + 1}: review is static (no live exercises)`);
    if (seen.length) check(seen[seen.length - 1] !== r.firstStep, `${tid} attempt ${n + 1}: new case (${r.firstStep})`);
    seen.push(r.firstStep);
  }
  check(new Set(seen).size >= 2, `${tid}: more than one case seen over 4 attempts`);
}

const sim = await b.evaluate(`(async () => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  location.hash = '#/dashboard'; await wait(80); location.hash = '#/final/expert'; await wait(250);
  document.querySelector('[data-start]').click(); await wait(120);
  let stages = 0;
  for (let guard = 0; guard < 12; guard++) {
    const btns = [...document.querySelectorAll('#simResp button')]; if (!btns.length) break;
    stages++; btns[btns.length - 1].click(); await wait(60);
    document.querySelector('[data-next]').click(); await wait(100);
  }
  return { stages, rows: document.querySelectorAll('.table tbody tr').length, stronger: (document.body.textContent.match(/Stronger call:/g) || []).length, poorOrPartial: document.querySelectorAll('.table .badge--warning, .table .badge--critical').length };
})()`);
check(sim.stages >= 5 && sim.rows === sim.stages, `expert sim: ${sim.stages} stages, ${sim.rows} log rows`);
check(sim.stronger === sim.poorOrPartial, `expert sim: stronger call shown for each weaker decision (${sim.stronger}/${sim.poorOrPartial})`);

await b.close(); server.close();
if (fail.length) { console.log(`\n${fail.length} failed`); process.exit(1); }
console.log('\nAll final-exam checks passed');
