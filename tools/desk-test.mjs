// Desk Tools: drafts stay in this browser, expire after 7 days, Clear removes
// them, empty drafts aren't kept; the call intake builds a correct note and
// safety prompts; in the browser, the page works at phone and desktop width.
// Usage: node tools/desk-test.mjs (browser part needs Edge or Chrome)
import { loadAcademy } from './load.mjs';
import { startServer, launchBrowser } from './browser.mjs';

const fail = [];
const check = (ok, label) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}`); if (!ok) fail.push(label); };

const A = loadAcademy(['localStorage', 'DESK_KEY', 'DESK_TOOLS', 'DESK_DRAFT_DAYS', 'deskDraft', 'deskDrafts', 'deskDraftSave', 'deskDraftClear', 'registerDeskTool', 'deskToolDepts', 'DAY_MS', 'intakeBuild', 'spellPhonetic']);
// Swap the stub's no-op storage for a working one.
const mem = new Map();
Object.assign(A.localStorage, { getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)), removeItem: (k) => mem.delete(k) });

A.deskDraftSave('intake', { unit: 'T-114', safe: true });
check(A.deskDraft('intake').unit === 'T-114' && A.deskDraft('intake').safe === true, 'draft saved and read back');
check(JSON.parse(mem.get(A.DESK_KEY)).intake.at > 0, 'stored under its own key with a time');
check(!JSON.stringify(A.getState()).includes('T-114'), 'drafts are not part of synced progress');

A.deskDraftSave('intake', { unit: '', safe: false });
check(!mem.has(A.DESK_KEY), 'an empty draft is not kept');

A.deskDraftSave('intake', { unit: 'T-120' });
A.deskDraftSave('message', { text: 'Update' });
A.deskDraftClear('intake');
check(!A.deskDraft('intake').unit && A.deskDraft('message').text === 'Update', 'Clear removes only that tool');

const old = JSON.parse(mem.get(A.DESK_KEY));
old.message.at = Date.now() - (A.DESK_DRAFT_DAYS + 1) * A.DAY_MS;
mem.set(A.DESK_KEY, JSON.stringify(old));
check(!A.deskDraft('message').text && !mem.has(A.DESK_KEY), `drafts older than ${A.DESK_DRAFT_DAYS} days are deleted`);

mem.set(A.DESK_KEY, '{broken');
check(Object.keys(A.deskDrafts()).length === 0, 'damaged storage is ignored');

let threw = false;
const before = A.DESK_TOOLS.length;
A.registerDeskTool({ id: 'zz-test', title: 'T', icon: 'info', depts: 'all', summary: '', html: () => '' });
try { A.registerDeskTool({ id: 'zz-test', title: 'T', icon: 'info', depts: 'all', summary: '', html: () => '' }); } catch (e) { threw = true; }
check(threw && A.DESK_TOOLS.length === before + 1, 'a tool id can be registered only once');
check(A.deskToolDepts(A.DESK_TOOLS[A.DESK_TOOLS.length - 1]).join() === 'maintenance,operations,security', '"all" means every department');

// Call intake: note, missing list, safety prompts.
{
  const t = new Date(2026, 11, 8, 2, 14);
  const empty = A.intakeBuild({}, t);
  check(empty.missing.length === 10 && /Is anyone hurt/.test(empty.missing[0]), 'empty intake lists the key questions, safety first');
  const f = { injury: 'no', place: 'shoulder', unit: 'T-114', trailer: 'TR-532', location: 'I-40 eastbound, mile marker 142', caller: 'Driver', verified: 'yes', problem: 'lost power uphill', lamp_amber: true, moves: 'no', loaded: 'loaded', loadtype: 'Refrigerated', reefer_set: '34', reefer_actual: '36', reefer_running: 'yes', canwait: 'no', escalated: 'After-hours team leader', escalated_at: '02:20', next_update: '03:00', triangles: true };
  const r = A.intakeBuild(f, t);
  check(r.missing.length === 0, 'complete intake has nothing missing');
  check(/Truck T-114, trailer TR-532/.test(r.note) && /I-40 eastbound, mile marker 142, on the shoulder/.test(r.note) && /Escalated to: After-hours team leader at 02:20/.test(r.note) && /set 34°F, actual 36°F, unit running/.test(r.note), 'note holds unit, location, reefer and escalation');
  check(/Warning lamps: amber check-engine/.test(r.note) && /Can move safely: NO/.test(r.note) && !/Still unknown/.test(r.note), 'note shows lamps and the move decision');
  check(!r.alerts.some(([k]) => k === 'critical'), 'no critical prompt for a safe, escalated stop');
  const lane = A.intakeBuild(Object.assign({}, f, { place: 'lane', triangles: false }), t);
  check(lane.alerts.some(([k, title]) => k === 'critical' && /traffic/.test(title)) && lane.alerts.some(([, , text]) => /within 10 minutes \(49 CFR 392\.22\)/.test(text)), 'in a lane: traffic prompt and warning devices rule');
  const hurt = A.intakeBuild(Object.assign({}, f, { injury: 'yes' }), t);
  check(hurt.alerts[0][0] === 'critical' && /911/.test(hurt.alerts[0][2]) && /INJURY REPORTED/.test(hurt.note), 'injury: 911 first, flagged in the note');
  const hz = A.intakeBuild(Object.assign({}, f, { loadtype: 'Hazmat', haz_leak: true }), t);
  check(hz.alerts.some(([, title, text]) => /Hazmat/.test(title) && /172\.604/.test(text)), 'hazmat leak: emergency number on the shipping papers');
  const wait = A.intakeBuild(Object.assign({}, f, { canwait: 'no', escalated: '' }), t);
  check(wait.alerts.some(([, title, text]) => /escalate/.test(title) && /maintenance team leader/.test(text) && /EFS code/.test(text) && /Don't approve spending yourself/.test(text)), "can't wait: the after-hours approval chain, no self-approval");
  const reef = A.intakeBuild(Object.assign({}, f, { reefer_running: 'no' }), t);
  check(reef.alerts.some(([, title]) => /Reefer not running/.test(title)) && /UNIT NOT RUNNING/.test(reef.note), 'reefer down: prompt and note');
  const unv = A.intakeBuild(Object.assign({}, f, { verified: 'no' }), t);
  check(unv.alerts.some(([, title]) => /not verified/.test(title)) && /NOT verified yet/.test(unv.note), 'unverified caller flagged');
  check(A.spellPhonetic('T-114') === 'Tango · dash · One · One · Four' && /Juliett/.test(A.spellPhonetic('j')) && A.spellPhonetic('a b') === 'Alfa  /  Bravo', 'phonetic spelling');
}

// Browser: page, live note, draft kept, Clear, phone layout.
if (process.argv.includes('--no-browser')) { finish(); } else {
  const server = await startServer();
  const b = await launchBrowser();
  const wait = async (expr, ms = 8000) => { for (let i = 0; i < ms / 100; i++) { if (await b.evaluate(expr).catch(() => false)) return true; await new Promise((r) => setTimeout(r, 100)); } return false; };
  const type = (sel, val) => b.evaluate(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); e.value = ${JSON.stringify(val)}; e.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`);
  const pick = (sel) => b.evaluate(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); e.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`);
  await b.cdp('Page.enable');
  for (const width of [375, 1366]) {
    console.log(`\n— ${width}px`);
    await b.cdp('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 768 });
    await b.cdp('Page.navigate', { url: server.base + '#/tools' });
    check(await wait(`!!document.querySelector('a[href="#/tools/intake"]')`), 'Desk Tools hub lists the intake tool');
    check(await b.evaluate(`!document.querySelector('#navTools').hidden`), 'nav link shown');
    await b.evaluate(`location.hash = '#/tools/intake', true`);
    check(await wait(`!!document.querySelector('[data-note]') && /CASE NOTE/.test(document.querySelector('[data-note]').textContent)`), 'tool page renders an empty note');
    check(await b.evaluate(`/EFS codes/.test(document.querySelector('.desk-privacy').textContent)`), 'privacy notice names payment codes');
    await pick('input[name="place"][value="lane"]');
    const vis = await b.evaluate(`(() => { const top = document.querySelector('[data-alerts-top]'); const side = document.querySelector('.desk-out [data-alerts]'); const shown = (e) => !!e && e.offsetParent !== null && /traffic/.test(e.textContent); return { top: shown(top), side: shown(side) }; })()`);
    check(width < 768 ? vis.top && !vis.side : vis.side && !vis.top, 'safety prompt visible where the user is looking');
    await type('#in-unit', 'T-114'); await type('#in-location', 'I-40 EB mile 142');
    check(await wait(`/Truck T-114/.test(document.querySelector('[data-note]').textContent) && /IN A TRAVEL LANE/.test(document.querySelector('[data-note]').textContent)`), 'note updates as you type');
    await b.evaluate(`document.querySelector('.desk-spell').open = true, true`);
    await type('#in-spell', 'T-114');
    check(await wait(`/Tango/.test(document.querySelector('[data-spell]').textContent)`), 'phonetic helper');
    await b.cdp('Page.reload');
    check(await wait(`document.querySelector('#in-unit') && document.querySelector('#in-unit').value === 'T-114' && document.querySelector('input[name="place"][value="lane"]').checked`), 'draft survives a reload');
    check(await b.evaluate(`!JSON.stringify(JSON.parse(localStorage.getItem('mca.v1') || '{}')).includes('T-114')`), 'draft not in progress data');
    const over = await b.evaluate(`(() => { const w = document.documentElement.clientWidth; return [...document.querySelectorAll('#view *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.right > w + 1; }).map((e) => e.className || e.tagName).slice(0, 4); })()`);
    check(over.length === 0, `nothing wider than the screen (${over.join(', ')})`);
    await b.evaluate(`document.querySelector('[data-desk-clear]').click(), true`);
    check(await wait(`document.querySelector('#in-unit') && document.querySelector('#in-unit').value === '' && !localStorage.getItem('mca.tools')`), 'Clear empties the form and the device');
  }
  check(b.exceptions.length === 0, `no script errors${b.exceptions.length ? ': ' + b.exceptions.join(' | ') : ''}`);
  await b.close(); server.close();
  finish();
}
function finish() {
  if (fail.length) { console.log(`\n${fail.length} failed.`); process.exit(1); }
  console.log('\nDesk Tools passed.');
}
