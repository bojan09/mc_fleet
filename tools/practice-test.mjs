// Lesson practice behaviour in a real browser:
// 1. choose/multi options in a lesson body are shuffled, so the answer's
//    position gives nothing away;
// 2. a "Show the working" panel after an exercise stays locked until that
//    exercise is checked;
// 3. review entries follow removed questions;
// 4. module quizzes open after the lessons, use only their own bank, and a
//    retake asks only the questions missed.
// Run: node tools/practice-test.mjs   (set BROWSER=path to Chrome/Edge if needed)
import { startServer, launchBrowser } from './browser.mjs';
import { loadAcademy } from './load.mjs';

const override = (path) => (path === 'sw.js' ? 'self.addEventListener("fetch", () => {});' : null);
const fail = [];
const check = (ok, label) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}`); if (!ok) fail.push(label); };
const server = await startServer({ override });
const b = await launchBrowser();
await b.cdp('Page.enable');
const wait = async (expr, ms = 8000) => { for (let i = 0; i < ms / 100; i++) { if (await b.evaluate(expr).catch(() => false)) return true; await new Promise((r) => setTimeout(r, 100)); } return false; };
const open = async (hash) => {
  await b.cdp('Page.navigate', { url: server.base + 'index.html?t=' + Math.random() + hash });
  return wait(`document.querySelectorAll('#view .exercise').length > 0`);
};

try {
  // 1. Shuffle: the first exercise with radio options, over several loads.
  const positions = new Set();
  for (let i = 0; i < 8; i++) {
    const loaded = await open('#/lesson/safety/m6/l1');
    if (i === 0) check(loaded, 'lesson with practice exercises loads');
    const order = await b.evaluate(`[...document.querySelector('#view .exercise input[type=radio]').closest('.opts').querySelectorAll('.opt')].map((o) => o.dataset.oi).join('')`);
    positions.add(order);
  }
  check(positions.size > 1, `choose options change order between visits (${positions.size} orders in 8 loads)`);

  // 2. "Show the working" is locked until the exercise before it is checked.
  check(await open('#/lesson/safety/m6/l2'), 'lesson with worked answer loads');
  const acc = `document.querySelector('#view .accordion[data-working]')`;
  check(await b.evaluate(`!!${acc} && ${acc}.querySelector('.acc-trigger').disabled`), 'working panel starts locked');
  await b.evaluate(`(() => { const acc = ${acc}; let n = acc.previousElementSibling; while (n && !n.matches('.exercise')) n = n.previousElementSibling; n.querySelectorAll('input').forEach((i) => { i.value = 'x'; }); n.querySelector('[data-ex-check]').click(); })()`);
  check(await wait(`!document.querySelector('#view .accordion[data-working]') && [...document.querySelectorAll('#view .acc-trigger')].every((t) => !t.disabled)`), 'checking the exercise unlocks the working panel');
  // 3. Review entries follow removed questions (QUESTION_MOVES): afterhours.m1.l1 lost old #3, old #4 is now #3.
  await b.evaluate(`localStorage.setItem('mca.v1', JSON.stringify({ missed: { 'afterhours.m1.l1#4': { n: 1, at: 1, box: 0, due: 0 }, 'afterhours.m1.l1#3': { n: 1, at: 1, box: 0, due: 0 }, 'afterhours.m1.l1#0': { n: 2, at: 1, box: 0, due: 0 } } }))`);
  const missedNow = async () => { await open('#/lesson/safety/m6/l1'); return b.evaluate(`Object.keys(JSON.parse(localStorage.getItem('mca.v1')).missed).sort().join(',')`); };
  const once = await missedNow();
  check(once === 'afterhours.m1.l1#0,afterhours.m1.l1#3', `review entries re-pointed (${once})`);
  const twice = await missedNow();
  check(twice === once, `migration runs once (${twice})`);
  // 4. Module quiz: locked until the module's lessons are done; only the
  //    module's own bank (no lesson repeats); a retake asks only the misses.
  const keys = loadAcademy().TRACK_BY_ID.safety.modules[0].lessons.map((l) => 'safety.m1.' + l.id);
  const setDone = (list) => b.evaluate(`localStorage.setItem('mca.v1', JSON.stringify({ qmoves: 1, completed: Object.fromEntries(${JSON.stringify(list)}.map((k) => [k, 1])) }))`);
  await setDone(keys.slice(1));
  await b.cdp('Page.navigate', { url: server.base + 'index.html?t=' + Math.random() + '#/quiz/safety/m1' });
  check(await wait(`/Finish 1 more lesson first/.test(document.querySelector('#view').textContent)`), 'quiz is locked until every lesson in the module is done');
  await setDone(keys);
  const quizAt = async () => { await b.cdp('Page.navigate', { url: server.base + 'index.html?t=' + Math.random() + '#/quiz/safety/m1' }); return wait(`!!document.querySelector('#quizRoot .q') || /answered all/.test(document.querySelector('#view').textContent)`); };
  check(await quizAt(), 'quiz opens once the lessons are done');
  const total = await b.evaluate(`+document.querySelector('#quizRoot strong').textContent.match(/of (\\d+)/)[1]`);
  check(total === 5, `first attempt: the 5 bank questions only, no lesson repeats (got ${total})`);
  const takeQuiz = async () => {
    let right = 0;
    for (;;) {
      const has = await b.evaluate(`!!document.querySelector('#quizRoot [data-q-check]')`); if (!has) break;
      right += await b.evaluate(`(() => { const q = document.querySelector('#quizRoot .q'); q.querySelector('input').checked = true; q.querySelector('[data-q-check]').click(); return q.querySelector('.opt input:checked').closest('.opt').classList.contains('is-correct') ? 1 : 0; })()`);
      await b.evaluate(`document.querySelector('#quizRoot [data-q-next]').click()`);
    }
    return right;
  };
  const r1 = await takeQuiz();
  check(await wait(`!!document.querySelector('#quizRoot .result')`), `first attempt finishes (${r1}/5 right)`);
  if (r1 < 5) {
    check(await quizAt(), 'retake opens');
    const n2 = await b.evaluate(`+document.querySelector('#quizRoot strong').textContent.match(/of (\\d+)/)[1]`);
    check(n2 === 5 - r1, `retake asks only the ${5 - r1} missed (got ${n2})`);
    const r2 = await takeQuiz();
    const best = await b.evaluate(`JSON.parse(localStorage.getItem('mca.v1')).quizzes['safety.m1'].best`);
    check(Math.abs(best - (r1 + r2) / 5) < 1e-9, `score counts each question's best answer across attempts (${best})`);
  }
  check(b.exceptions.length === 0, `no script errors${b.exceptions.length ? ': ' + b.exceptions[0] : ''}`);
} finally {
  await b.close();
  server.close();
}
if (fail.length) { console.log(`\n${fail.length} check(s) failed.`); process.exit(1); }
console.log('\nPractice checks passed.');
