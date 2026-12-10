// Call Desk: every case plays through start to finish with the best answers,
// a wrong answer is held back with feedback, report fields grade, the case note
// carries the facts, completion is recorded, and the audio files load.
// Usage: node tools/calldesk-test.mjs
import { startServer, launchBrowser } from './browser.mjs';
import { loadAcademy } from './load.mjs';

const { CALLDESK } = loadAcademy(['CALLDESK']);
const server = await startServer();
const b = await launchBrowser();
await b.cdp('Page.enable');
const fail = [];
const check = (ok, label) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}`); if (!ok) fail.push(label); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const go = async (hash) => { await b.cdp('Page.navigate', { url: server.base + hash }); await wait(1200); };
const ev = (js) => b.evaluate(`(async () => { ${js} })()`);
const click = (sel) => ev(`const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return false; e.click(); return true;`);
const pick = (text) => ev(`const e = [...document.querySelectorAll('[data-cd-stage] .fc__choice')].find((x) => x.textContent.trim() === ${JSON.stringify(text)}); if (!e) return false; e.click(); return true;`);

await go('#/practice');
check(await ev(`return !!document.querySelector('a[href="#/calldesk"]')`), 'Practice Lab links to the Call Desk');
await go('#/calldesk');
check(await ev(`return document.querySelectorAll('.cd-card').length`) === CALLDESK.length, `list shows ${CALLDESK.length} calls`);
check(await ev(`return /AI-generated voices, fictional people/.test(document.querySelector('#view').textContent)`), 'list labels the voices as AI-generated');

for (const [ci, c] of CALLDESK.entries()) {
  await go(`#/calldesk/${c.id}`);
  const tag = `calldesk ${c.id}`;
  check(await click('[data-cd-answer]'), `${tag}: call can be answered`);
  await wait(200);
  const au = await ev(`const a = document.querySelector('[data-cd-stage] audio'); return a ? a.getAttribute('src') : ''`);
  check(au === `audio/calldesk/${c.call.id}.mp3`, `${tag}: first clip plays ${c.call.id}`);
  if (ci === 0) {
    const r = await ev(`const res = await fetch('audio/calldesk/${c.call.id}.mp3'); const buf = await res.arrayBuffer(); const a = new Audio(); return { ok: res.ok, type: res.headers.get('content-type'), size: buf.byteLength, can: a.canPlayType('audio/mpeg') };`);
    check(r.ok && r.type === 'audio/mpeg' && r.size > 20000, `${tag}: audio file is served (${r.size} bytes)`);
    check(!!r.can, `${tag}: browser can play mp3 (${r.can})`);
    check(await ev(`return document.querySelector('.cd-call__tx p').textContent === ${JSON.stringify(Array.isArray(c.call.lines[0]) ? c.call.lines[0][0] : c.call.lines[0])}`), `${tag}: transcript shows the call`);
  }
  await click('[data-cd-heard]'); await wait(100);
  // Calm step: on the first case, try a wrong answer first.
  if (ci === 0) {
    const wrong = c.calm.choices.find((x) => !x.best);
    await pick(wrong.t); await wait(100);
    check(await ev(`return /What this would cause/.test(document.querySelector('[data-cd-fb]').textContent) && !!document.querySelector('.fc__choice.is-wrong')`), `${tag}: wrong answer shows what it would cause and stays on the step`);
  }
  check(await pick(c.calm.choices.find((x) => x.best).t), `${tag}: calm step accepts the best answer`);
  await wait(100); await click('[data-cd-next]'); await wait(100);
  // Missing step: tick exactly the correct options.
  await ev(`const opts = ${JSON.stringify(c.missing.options.map((o) => [o.t, o.correct]))}; document.querySelectorAll('[data-cd-stage] .cd-opt').forEach((l) => { const t = l.querySelector('span').textContent; const o = opts.find((x) => x[0] === t); l.querySelector('input').checked = !!(o && o[1]); }); return true;`);
  await click('[data-cd-check]'); await wait(100);
  check(await ev(`return document.querySelectorAll('[data-cd-stage] .cd-opt.is-ok').length`) === c.missing.options.length, `${tag}: missing facts graded right`);
  await click('[data-cd-ask]'); await wait(150);
  check(await ev(`const a = document.querySelector('[data-cd-stage] audio'); return a && a.getAttribute('src')`) === `audio/calldesk/${c.answer.id}.mp3`, `${tag}: answer clip plays`);
  await click('[data-cd-heard]'); await wait(100);
  // Report: the shown answers must pass their own grading.
  await ev(`const vals = ${JSON.stringify(c.report.map((f) => f.show))}; document.querySelectorAll('[data-cd-form] input').forEach((i, k) => { i.value = vals[k]; }); document.querySelector('[data-cd-form]').requestSubmit(); return true;`);
  await wait(150);
  check(await ev(`return document.querySelectorAll('.cd-field.is-ok').length`) === c.report.length, `${tag}: all ${c.report.length} report fields accept their model answer`);
  await click('[data-cd-next]'); await wait(100);
  check(await pick(c.decide.choices.find((x) => x.best).t), `${tag}: decision accepts the best answer`);
  await wait(100); await click('[data-cd-next]'); await wait(100);
  for (const [ui, u] of c.updates.entries()) {
    if (u.kind === 'call') {
      await click('[data-cd-answer]'); await wait(150);
      check(await ev(`const a = document.querySelector('[data-cd-stage] audio'); return a && a.getAttribute('src')`) === `audio/calldesk/${u.clip.id}.mp3`, `${tag}: update ${ui + 1} clip plays`);
      await click('[data-cd-heard]'); await wait(100);
    } else {
      check(await ev(`return !!document.querySelector('[data-cd-stage] .cd-wo')`), `${tag}: update ${ui + 1} shows the work-order comment`);
    }
    check(await pick(u.choices.find((x) => x.best).t), `${tag}: update ${ui + 1} accepts the best answer`);
    await wait(100); await click('[data-cd-next]'); await wait(150);
  }
  const res = await ev(`const r = document.querySelector('.sim-result strong'); const n = document.querySelector('.fc__note .msg__body'); return { r: r && r.textContent, n: n && n.textContent };`);
  const expectMax = 2 + c.report.length + 1 + c.updates.length;
  const expectPts = ci === 0 ? expectMax - 1 : expectMax;
  check(res.r === `${expectPts}/${expectMax} points · ${Math.round((expectPts / expectMax) * 100)}%`, `${tag}: score ${res.r}`);
  check(!!res.n && res.n.startsWith(c.start) && res.n.includes(c.report[0].show), `${tag}: case note starts with the call and carries the report`);
  check(await ev(`return JSON.parse(localStorage.getItem('mca.v1')).exercises['calldesk:${c.id}'] === 1`), `${tag}: completion recorded`);
}

// Report grading marks a wrong value wrong.
await go(`#/calldesk/${CALLDESK[0].id}`);
const c0 = CALLDESK[0];
await click('[data-cd-answer]'); await wait(100); await click('[data-cd-heard]'); await wait(100);
await pick(c0.calm.choices.find((x) => x.best).t); await wait(100); await click('[data-cd-next]'); await wait(100);
await click('[data-cd-check]'); await wait(100); await click('[data-cd-ask]'); await wait(100); await click('[data-cd-heard]'); await wait(100);
await ev(`document.querySelectorAll('[data-cd-form] input').forEach((i) => { i.value = 'no idea'; }); document.querySelector('[data-cd-form]').requestSubmit(); return true;`);
await wait(100);
check(await ev(`return document.querySelectorAll('.cd-field.is-bad').length`) === c0.report.length, 'wrong report values are marked wrong, with the right answer shown');
check(await ev(`return document.querySelectorAll('.cd-field__ans').length`) === c0.report.length, 'each report field shows the model answer');
check(b.exceptions.length === 0, `no script errors${b.exceptions.length ? ': ' + b.exceptions.join(' | ') : ''}`);
await b.close(); server.close();
if (fail.length) { console.log(`\n${fail.length} failed.`); process.exit(1); }
console.log('\nCall Desk passed.');
