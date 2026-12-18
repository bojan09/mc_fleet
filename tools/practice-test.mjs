// Lesson practice behaviour in a real browser:
// 1. choose/multi options in a lesson body are shuffled, so the answer's
//    position gives nothing away;
// 2. a "Show the working" panel after an exercise stays locked until that
//    exercise is checked.
// Run: node tools/practice-test.mjs   (set BROWSER=path to Chrome/Edge if needed)
import { startServer, launchBrowser } from './browser.mjs';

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
  check(b.exceptions.length === 0, `no script errors${b.exceptions.length ? ': ' + b.exceptions[0] : ''}`);
} finally {
  await b.close();
  server.close();
}
if (fail.length) { console.log(`\n${fail.length} check(s) failed.`); process.exit(1); }
console.log('\nPractice checks passed.');
