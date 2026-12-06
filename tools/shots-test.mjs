// Verified screenshots: the "awaiting" placeholder, a filled screenshot with
// markers (escaped), and the trainer upload flow with the redaction
// checklist, using a fake Supabase client (tools/fake-supabase.js) and two
// test slots injected into the served script. Usage: node tools/shots-test.mjs
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './load.mjs';
import { startServer, launchBrowser } from './browser.mjs';

const SLOTS = [
  { slot: 'test.map', app: 'Testapp', title: 'Fleet map', show: 'every vehicle on one map' },
  { slot: 'test.list', app: 'Testapp', title: 'Vehicle list', show: 'the list of vehicles with status' }
];
const override = (path) => {
  if (path === 'script.js') {
    const s = readFileSync(join(root, 'script.js'), 'utf8'); const i = s.lastIndexOf('})();');
    return s.slice(0, i) + `registerShots(${JSON.stringify(SLOTS)});\n` + s.slice(i);
  }
  if (path === 'content/beginner.json') {
    const c = JSON.parse(readFileSync(join(root, 'content/beginner.json'), 'utf8'));
    c['m1.l1'].body.unshift({ shot: 'test.map' }, { shot: 'test.list' });
    return JSON.stringify(c);
  }
  if (path === 'sw.js') return 'self.addEventListener("fetch", () => {});';
  return null;
};
const seed = {
  user: { id: 'me', email: 'me@example.test', user_metadata: { full_name: 'Test Trainer' } },
  tables: {
    groups: [{ id: 'g1', owner: 'me', name: 'Night shift', join_code: 'NIGHT234', created_at: '2026-01-01' }],
    group_members: [], progress: [], assignments: [], attempts: [],
    screenshots: [{ group_id: 'g1', slot: 'test.map', path: 'g1/test.map/1700000000000.webp', caption: 'Fleet <b>map</b>', markers: [{ x: 10, y: 20, label: 'Search <img src=x onerror=alert(1)>' }, { x: 500, y: -3, label: 'Filter' }], captured_on: '2026-11-30', updated_at: '2026-11-30T10:00:00Z' }]
  }
};

const fail = [];
const check = (ok, label) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}`); if (!ok) fail.push(label); };
const server = await startServer({ override });
const lesson = server.base + '#/lesson/beginner/m1/l1';

async function session(withFake) {
  const b = await launchBrowser();
  await b.cdp('Page.enable');
  if (withFake) await b.cdp('Page.addScriptToEvaluateOnNewDocument', { source: `window.__FAKE_DB = ${JSON.stringify(seed)};\n${readFileSync(join(root, 'tools/fake-supabase.js'), 'utf8')}` });
  const wait = async (expr, ms = 8000) => { for (let i = 0; i < ms / 100; i++) { if (await b.evaluate(expr).catch(() => false)) return true; await new Promise((r) => setTimeout(r, 100)); } return false; };
  return { b, wait };
}

// 1. Signed out: placeholders, no picture, sign-in hint; manager asks to sign in.
{
  const { b, wait } = await session(false);
  await b.cdp('Page.navigate', { url: lesson });
  check(await wait(`document.querySelectorAll('[data-shot]').length === 2`), 'lesson shows both screenshot slots');
  const t = await b.evaluate(`document.querySelector('[data-shot="test.map"]').textContent`);
  check(/Awaiting verified screenshot/.test(t) && /every vehicle on one map/.test(t), 'placeholder says awaiting and what it should show');
  check(/Sign in and join your trainer group/.test(t), 'signed-out hint');
  check(!(await b.evaluate(`!!document.querySelector('[data-shot] img')`)), 'no picture without an account');
  await b.cdp('Page.navigate', { url: server.base + '?x=1#/trainer/screenshots' });
  check(await wait(`/Sign in to manage screenshots/.test(document.querySelector('#view').textContent)`), 'manager asks to sign in');
  check(b.exceptions.length === 0, 'no script errors (signed out)');
  await b.close();
}

// 2. Signed in (fake): the group's picture fills its slot; the other stays awaiting.
{
  const { b, wait } = await session(true);
  await b.cdp('Page.navigate', { url: lesson });
  check(await wait(`!!document.querySelector('[data-shot="test.map"] img')`), 'group screenshot loads into the lesson');
  const r = await b.evaluate(`(() => { const f = document.querySelector('[data-shot="test.map"]'); return { marks: f.querySelectorAll('.shot__mark').length, legend: f.querySelector('.shot__legend').textContent, injected: !!f.querySelector('.shot__legend img, figcaption b'), cap: f.querySelector('figcaption').textContent, src: f.querySelector('img').getAttribute('src'), last: f.querySelectorAll('.shot__mark')[1].style.left }; })()`);
  check(r.marks === 2 && /Search <img/.test(r.legend) && !r.injected, 'markers numbered, labels and caption escaped');
  check(r.last === '100%', 'marker positions clamped to the picture');
  check(/Verified screenshot/.test(r.cap) && /Fleet <b>map<\/b>/.test(r.cap), 'caption and verified note shown');
  check(/signed=/.test(r.src), 'picture uses a signed link');
  check(/Awaiting verified screenshot/.test(await b.evaluate(`document.querySelector('[data-shot="test.list"]').textContent`)), 'slot without an upload still says awaiting');

  // Trainer manager and upload.
  await b.cdp('Page.navigate', { url: server.base + '?x=2#/trainer/screenshots' });
  check(await wait(`document.querySelectorAll('.shot-item').length > 2 && !!document.querySelector('[data-shot-up="test.list"]') && !!document.querySelector('[data-shot-up="samsara.fleet-map"]')`), 'manager lists every slot, including academy slots');
  const total = await b.evaluate(`document.querySelectorAll('.shot-item').length`);
  check(new RegExp(`1/${total} screenshots added`).test(await b.evaluate(`document.querySelector('#shotRoot').textContent`)), 'manager counts added screenshots');
  await b.evaluate(`document.querySelector('[data-shot-up="test.list"]').click()`);
  check(await wait(`!!document.querySelector('.shot-form')`), 'upload dialog opens');
  const doc = (await b.cdp('DOM.getDocument', { depth: -1 })).result.root;
  const { nodeId } = (await b.cdp('DOM.querySelector', { nodeId: doc.nodeId, selector: '.shot-form input[type=file]' })).result;
  await b.cdp('DOM.setFileInputFiles', { nodeId, files: [join(root, 'icons/icon-512.png')] });
  check(await wait(`(() => { const i = document.querySelector('.shot-edit img'); return i && i.complete && i.naturalWidth > 0 && !document.querySelector('.shot-edit').hidden; })()`), 'preview shows the chosen picture');
  await b.evaluate(`(() => { const i = document.querySelector('.shot-edit img'); const r = i.getBoundingClientRect(); i.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 4 })); })()`);
  check(await b.evaluate(`document.querySelectorAll('.shot-edit .shot__mark').length === 1`), 'clicking the picture adds a numbered marker');
  await b.evaluate(`(() => { const f = document.querySelector('.shot-form'); f.caption.value = 'Vehicle list, all units'; document.querySelector('#shotSave').click(); })()`);
  check(await wait(`/checklist/.test(document.querySelector('.shot-form__err').textContent)`), 'save refused until the redaction checklist is confirmed');
  await b.evaluate(`document.querySelectorAll('.shot-redact input').forEach((c) => { c.checked = true; }); document.querySelector('#shotSave').click()`);
  check(await wait(`/Describe every marker/.test(document.querySelector('.shot-form__err').textContent)`), 'save refused while a marker has no description');
  await b.evaluate(`(() => { const i = document.querySelector('[data-mk="0"]'); i.value = 'Status column'; i.dispatchEvent(new Event('input')); document.querySelector('#shotSave').click(); })()`);
  check(await wait(`!document.querySelector('.shot-form') && window.__FAKE_DB.tables.screenshots.length === 2`), 'screenshot saved');
  const saved = await b.evaluate(`(() => { const row = window.__FAKE_DB.tables.screenshots.find((x) => x.slot === 'test.list'); const up = window.__FAKE_LOG.find((x) => x.storage === 'upload'); return { row, up, file: window.__FAKE_FILES[up && up.path] }; })()`);
  check(saved.up && /^g1\/test\.list\/\d{13}\.webp$/.test(saved.up.path) && saved.up.bucket === 'screenshots', 'file uploaded to the group folder as WebP');
  check(saved.file && saved.file.type === 'image/webp' && saved.file.size < 2 * 1024 * 1024, 'image re-encoded under 2 MB');
  check(saved.row && saved.row.path === saved.up.path && saved.row.redaction_confirmed === true && saved.row.markers.length === 1 && saved.row.markers[0].label === 'Status column', 'row stores path, markers and redaction confirmation');
  check(await wait(`/2\\/${total} screenshots added/.test(document.querySelector('#shotRoot').textContent)`), 'manager refreshes after saving');
  check(b.exceptions.length === 0, 'no script errors (signed in)' + (b.exceptions.length ? ': ' + b.exceptions[0] : ''));
  await b.close();
}
server.close();
if (fail.length) { console.log(`\n${fail.length} failed.`); process.exit(1); }
console.log('\nScreenshots passed.');
