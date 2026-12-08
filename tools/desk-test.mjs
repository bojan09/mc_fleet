// Desk Tools: drafts stay in this browser, expire after 7 days, Clear removes
// them, empty drafts aren't kept; the call intake builds a correct note and
// safety prompts; in the browser, the page works at phone and desktop width.
// Usage: node tools/desk-test.mjs (browser part needs Edge or Chrome)
import { loadAcademy } from './load.mjs';
import { startServer, launchBrowser } from './browser.mjs';

const fail = [];
const check = (ok, label) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}`); if (!ok) fail.push(label); };

const A = loadAcademy(['localStorage', 'DESK_KEY', 'DESK_TOOLS', 'DESK_DRAFT_DAYS', 'deskDraft', 'deskDrafts', 'deskDraftSave', 'deskDraftClear', 'registerDeskTool', 'deskToolDepts', 'DAY_MS', 'intakeBuild', 'spellPhonetic', 'msgBuild', 'msgFillFromIntake', 'MSG_FROM_INTAKE', 'intakeHTML', 'msgHTML', 'convert', 'tzWallToUtc', 'tzTable', 'tzFormat', 'vinCheck', 'usdotCheck']);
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
check(A.deskToolDepts(A.DESK_TOOLS[A.DESK_TOOLS.length - 1]).join() === 'msah,maintenance,safety,afterhours,operations,security', '"all" means every department');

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

// Message builder: four messages, intake fill, field names shared with intake.
{
  const t = new Date(2026, 11, 8, 2, 30);
  const f = { unit: 'T-114', trailer: 'TR-532', location: 'I-40 eastbound, mile marker 142', problem: 'reefer shut down', moves: 'yes', loadtype: 'Refrigerated', appt: '08:00 Central', reefer_set: '34', reefer_actual: '41', reefer_running: 'no', canwait: 'no', decision: 'Approve reefer road service', why_now: 'load at 41°F and rising', approval: 'yes', vendor: 'Example Reefer Service', service: 'reefer road call', amount: '$450', vendor_eta: '90 minutes', actions: 'driver restarted unit twice', next_update: '03:00', status: 'waiting for approval', eta: 'new ETA 11:00 Central', impact: 'load 3 hours late, cargo at risk', waiting: 'EFS approval', owner: 'day maintenance coordinator', escalated: 'After-hours team leader' };
  const esc = A.msgBuild('escalation', f, t);
  check(esc.missing.length === 0 && /^URGENT: Decision needed: Unit T-114, EFS approval$/.test(esc.subject), 'escalation: urgent subject with EFS request');
  check(/Decision needed: Approve reefer road service/.test(esc.text) && /EFS approval requested: Example Reefer Service, reefer road call, estimate \$450, vendor ETA 90 minutes/.test(esc.text) && /UNIT NOT RUNNING/.test(esc.text), 'escalation holds decision, request and reefer state');
  const escMiss = A.msgBuild('escalation', { approval: 'yes' }, t);
  check(['Vendor', 'Service needed', 'Estimate amount', 'Decision you need'].every((m) => escMiss.missing.includes(m)), 'escalation lists missing EFS request fields');
  check(!/Still unknown/.test(escMiss.text), 'missing list stays out of the sent message');
  const dis = A.msgBuild('dispatch', f, t);
  check(dis.missing.length === 0 && /Delivery: new ETA 11:00 Central/.test(dis.text) && !/Decision needed/.test(dis.text) && /^Unit T-114 update at I-40/.test(dis.subject), 'dispatch update');
  const ho = A.msgBuild('handoff', f, t);
  check(ho.missing.length === 0 && /Waiting for: EFS approval/.test(ho.text) && /Needs EFS approval: Example Reefer Service/.test(ho.text) && /Picks it up: day maintenance coordinator/.test(ho.text), 'morning handoff');
  const ld = A.msgBuild('leadership', f, t);
  check(ld.missing.length === 0 && /Impact: load 3 hours late/.test(ld.text) && ld.text.split('\n').length <= 7, 'leadership update is short');
  const g = { unit: 'T-200', problem: '' };
  const n = A.msgFillFromIntake(g, { unit: 'T-114', location: 'I-40', problem: 'flat tire', triangles: true, caller_name: 'driver 52' });
  check(n === 2 && g.unit === 'T-200' && g.location === 'I-40' && g.problem === 'flat tire' && !('caller_name' in g) && !('triangles' in g), 'intake fill: empty fields only, shared fields only');
  const names = (html) => new Set([...html.matchAll(/name="([\w-]+)"/g)].map((m) => m[1]));
  const inN = names(A.intakeHTML()); const msN = names(A.msgHTML());
  const bad = A.MSG_FROM_INTAKE.filter((k) => !inN.has(k) || !msN.has(k));
  check(bad.length === 0, `shared fields exist in both forms${bad.length ? ': ' + bad.join(', ') : ''}`);
  check(!/EFS code"/.test(A.msgHTML()) && /never the EFS code/.test(A.msgHTML()), 'no field asks for the EFS code');
}

// Converter and time zones.
{
  const c = A.convert;
  check(c('temp', 'a', '34') === '1.1' && c('temp', 'b', '-20') === '-4' && c('temp', 'a', '32') === '0', '°F ↔ °C');
  check(c('bar', 'a', '100') === '6.89' && c('kpa', 'a', '110') === '758.4' && c('gal', 'a', '150') === '567.8' && c('mi', 'a', '100') === '160.9' && c('lb', 'a', '80000') === '36287' && c('ft', 'a', '13.5') === '4.11' && c('mph', 'b', '100') === '62', 'exact factors');
  check(c('mi', 'a', '') === '' && c('mi', 'a', 'abc') === '' && c('mi', 'a', '1,5') === '2.4', 'empty, non-numbers, decimal comma');
  const w = A.tzTable('2026-12-08', '02:30', 'America/Chicago');
  const by = (t, z) => t.rows.find((r) => r.zone === z);
  check(/03:30 EST/.test(by(w, 'America/New_York').text) && /01:30 MST/.test(by(w, 'America/Phoenix').text) && /00:30 PST/.test(by(w, 'America/Los_Angeles').text), 'winter: Central 02:30 → Eastern 03:30, Arizona 01:30, Pacific 00:30');
  check(by(w, 'America/Anchorage').rel === 'previous day' && /23:30/.test(by(w, 'America/Anchorage').text) && /22:30 HST/.test(by(w, 'Pacific/Honolulu').text), 'winter: Alaska and Hawaii on the previous day');
  const s = A.tzTable('2026-07-08', '02:30', 'America/Chicago');
  check(/03:30 EDT/.test(by(s, 'America/New_York').text) && /00:30 MST/.test(by(s, 'America/Phoenix').text) && /00:30 PDT/.test(by(s, 'America/Los_Angeles').text), 'summer: Arizona stays on MST, equal to Pacific');
  const gap = A.tzTable('2026-03-08', '02:30', 'America/Chicago');
  check(gap.gap && /03:30 CDT/.test(by(gap, 'America/Chicago').text), 'spring forward: 02:30 does not exist, flagged');
  const two = A.tzTable('2026-11-01', '01:30', 'America/Chicago');
  check(two.twice && !two.gap && /01:30 CDT/.test(by(two, 'America/Chicago').text), 'fall back: 01:30 happens twice, first one shown');
  check(A.tzTable('2026-12-08', '', 'America/Chicago') === null && A.tzTable('2026-12-08', '02:30', 'Europe/Paris') === null, 'bad input gives no table');
}

// VIN check (49 CFR 565.15) and USDOT number.
{
  // Known-valid VINs: they only pass if every letter value and position weight is right.
  ['1M8GDM9AXKP042788', '11111111111111111', '1HGCM82633A004352', 'JH4KA7561PC008269'].forEach((v) => {
    const r = A.vinCheck(v);
    check(r.check && r.check.ok && r.problems.length === 0, `valid VIN ${v} (check digit ${r.check && r.check.calc})`);
  });
  const typo = A.vinCheck('1M8GDM9AXKP042789');
  check(typo.check && !typo.check.ok && typo.check.calc !== '9' && /Check digit doesn't match/.test(typo.problems[0]), 'one wrong character fails the check digit');
  const ioq = A.vinCheck('1M8GDM9AXKPO42788');
  check(ioq.bad.length === 1 && ioq.bad[0].pos === 12 && ioq.check === null && /I, O and Q/.test(ioq.problems[0]), 'letter O flagged with its position');
  check(/has 16/.test(A.vinCheck('1M8GDM9AXKP04278').problems.join()), 'wrong length flagged');
  check(A.vinCheck('1m8 gdm9-axkp042788').check.ok, 'spaces, dashes and lower case accepted');
  const y = A.vinCheck('1M8GDM9AXKP042788').years;
  check(y[0] === 1989 && y[1] === 2019, 'model year K = 1989 or 2019');
  check(A.vinCheck('11111111111111111').years.join() === '2001,2031' && A.vinCheck('1HGCM82633A004352').years.join() === '2003,2033', 'model year digits repeat every 30 years');
  check(A.vinCheck('').problems.length === 0, 'empty VIN: no warnings');
  check(A.usdotCheck('1234567').ok && A.usdotCheck('USDOT 1234567').num === '1234567' && !A.usdotCheck('12a4').ok && !A.usdotCheck('123456789').ok, 'USDOT number: digits only, up to 8');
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
    check(await wait(`/In or near traffic/.test(document.querySelector('[data-say-now]').textContent)`) && await b.evaluate(`!document.querySelector('.desk-tool [role=alert]')`), 'screen readers hear the safety prompt once, from one place');
    check(await b.evaluate(`[...document.querySelectorAll('.desk-tool [role=radiogroup]')].every((g) => { const l = document.getElementById(g.getAttribute('aria-labelledby') || ''); return l && l.textContent.trim(); })`), 'every radio group is named by its question');
    const vis = await b.evaluate(`(() => { const top = document.querySelector('[data-alerts-top]'); const side = document.querySelector('.desk-out [data-alerts]'); const shown = (e) => !!e && e.offsetParent !== null && /traffic/.test(e.textContent); return { top: shown(top), side: shown(side) }; })()`);
    check(width < 768 ? vis.top && !vis.side : vis.side && !vis.top, 'safety prompt visible where the user is looking');
    await b.evaluate(`document.querySelector('[data-say-now]').textContent = 'x', true`);
    await type('#in-unit', 'T-114'); await type('#in-location', 'I-40 EB mile 142');
    check(await b.evaluate(`document.querySelector('[data-say-now]').textContent === 'x'`), 'typing does not repeat the prompt');
    check(await wait(`/Truck T-114/.test(document.querySelector('[data-note]').textContent) && /IN A TRAVEL LANE/.test(document.querySelector('[data-note]').textContent)`), 'note updates as you type');
    await b.evaluate(`document.querySelector('.desk-spell').open = true, true`);
    await type('#in-spell', 'T-114');
    check(await wait(`/Tango/.test(document.querySelector('[data-spell]').textContent)`), 'phonetic helper');
    await b.cdp('Page.reload');
    check(await wait(`document.querySelector('#in-unit') && document.querySelector('#in-unit').value === 'T-114' && document.querySelector('input[name="place"][value="lane"]').checked`), 'draft survives a reload');
    check(await b.evaluate(`!JSON.stringify(JSON.parse(localStorage.getItem('mca.v1') || '{}')).includes('T-114')`), 'draft not in progress data');
    const over = await b.evaluate(`(() => { const w = document.documentElement.clientWidth; return [...document.querySelectorAll('#view *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.right > w + 1; }).map((e) => e.className || e.tagName).slice(0, 4); })()`);
    check(over.length === 0, `nothing wider than the screen (${over.join(', ')})`);
    if (width === 375) {
      await b.evaluate(`Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: () => Promise.reject(new Error('denied')) } }), document.execCommand = () => false, document.querySelector('[data-copy]').click(), true`);
      check(await wait(`/Couldn't copy/.test(document.querySelector('#toasts').textContent)`), 'copy failure tells the user to copy by hand');
    }
    await b.evaluate(`document.querySelector('[data-desk-clear]').click(), true`);
    check(await wait(`document.querySelector('#in-unit') && document.querySelector('#in-unit').value === '' && !localStorage.getItem('mca.tools')`), 'Clear empties the form and the device');
  }

  // Message builder: kind switch, fill from intake, copy-ready text.
  console.log('\n— message builder');
  await b.cdp('Emulation.setDeviceMetricsOverride', { width: 1366, height: 900, deviceScaleFactor: 1, mobile: false });
  await b.evaluate(`localStorage.setItem('mca.tools', JSON.stringify({ intake: { at: Date.now(), fields: { unit: 'T-114', location: 'I-40 EB mile 142', problem: 'flat tire', canwait: 'no' } } })), location.hash = '#/tools/messages', true`);
  check(await wait(`!!document.querySelector('[data-desk="messages"] [data-note]') && /DISPATCH UPDATE/.test(document.querySelector('[data-note]').textContent)`), 'message page opens on dispatch update');
  check(await b.evaluate(`!document.querySelector('[data-intake-row]').hidden`), 'fill button shown when an intake draft exists');
  await b.evaluate(`document.querySelector('[data-fill]').click(), true`);
  check(await wait(`document.querySelector('#ms-unit').value === 'T-114' && /I-40 EB mile 142/.test(document.querySelector('[data-note]').textContent)`), 'fill from intake');
  await pick('input[name="kind"][value="escalation"]');
  check(await wait(`/URGENT ESCALATION/.test(document.querySelector('[data-note]').textContent) && !document.querySelector('#ms-decision').closest('[data-show]').hidden && document.querySelector('#ms-eta').closest('[data-show]').hidden`), 'escalation shows its own fields');
  await b.cdp('Page.reload');
  check(await wait(`document.querySelector('input[name="kind"][value="escalation"]') && document.querySelector('input[name="kind"][value="escalation"]').checked && document.querySelector('#ms-unit').value === 'T-114'`), 'message draft survives a reload');
  await b.cdp('Emulation.setDeviceMetricsOverride', { width: 375, height: 900, deviceScaleFactor: 1, mobile: true });
  const over2 = await b.evaluate(`(() => { const w = document.documentElement.clientWidth; return [...document.querySelectorAll('#view *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.right > w + 1; }).map((e) => e.className || e.tagName).slice(0, 4); })()`);
  check(over2.length === 0, `message builder fits a phone (${over2.join(', ')})`);

  // Converter and time zones.
  console.log('\n— converter');
  await b.cdp('Emulation.setDeviceMetricsOverride', { width: 1366, height: 900, deviceScaleFactor: 1, mobile: false });
  await b.evaluate(`location.hash = '#/tools/convert', true`);
  check(await wait(`!!document.querySelector('[data-tz-out] tr') && /Eastern/.test(document.querySelector('[data-tz-out]').textContent)`), 'converter page opens with the time table');
  await type('input[name="c_temp_a"]', '34');
  check(await wait(`document.querySelector('input[name="c_temp_b"]').value === '1.1'`), 'typing °F fills °C');
  await type('input[name="c_gal_b"]', '100');
  check(await wait(`document.querySelector('input[name="c_gal_a"]').value === '26.4'`), 'typing litres fills gallons');
  await b.evaluate(`(() => { const s = document.querySelector('#tz-from'); s.value = 'America/Chicago'; document.querySelector('#tz-date').value = '2026-12-08'; document.querySelector('#tz-time').value = '02:30'; s.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`);
  check(await wait(`/03:30 EST/.test(document.querySelector('[data-tz-out]').textContent)`), 'time table follows the inputs');
  await b.cdp('Page.reload');
  check(await wait(`document.querySelector('input[name="c_temp_a"]') && document.querySelector('input[name="c_temp_a"]').value === '34' && document.querySelector('input[name="c_temp_b"]').value === '1.1' && document.querySelector('#tz-time').value === '02:30'`), 'converter draft survives a reload');
  await b.cdp('Emulation.setDeviceMetricsOverride', { width: 375, height: 900, deviceScaleFactor: 1, mobile: true });
  const over3 = await b.evaluate(`(() => { const w = document.documentElement.clientWidth; return [...document.querySelectorAll('#view *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.right > w + 1; }).map((e) => e.className || e.tagName).slice(0, 4); })()`);
  check(over3.length === 0, `converter fits a phone (${over3.join(', ')})`);

  // VIN check and carrier lookup.
  console.log('\n— VIN check');
  await b.cdp('Emulation.setDeviceMetricsOverride', { width: 1366, height: 900, deviceScaleFactor: 1, mobile: false });
  await b.evaluate(`location.hash = '#/tools/vin', true`);
  check(await wait(`!!document.querySelector('#vin-in')`), 'VIN page opens');
  await type('#vin-in', '1M8GDM9AXKP042788');
  check(await wait(`/Valid VIN/.test(document.querySelector('[data-vin-out]').textContent) && /1989 or 2019/.test(document.querySelector('[data-vin-out]').textContent) && /One · Mike · Eight/.test(document.querySelector('[data-vin-out]').textContent)`), 'valid VIN: result, year and read-back');
  await type('#vin-in', '1M8GDM9AXKPO42788');
  check(await wait(`!!document.querySelector('.vin-ch.is-bad') && /I, O and Q/.test(document.querySelector('[data-vin-out]').textContent)`), 'bad letter highlighted');
  check(await b.evaluate(`document.querySelector('[data-dot-open]').disabled`), 'SAFER button off without a number');
  await type('#dot-in', '1234567');
  check(await wait(`!document.querySelector('[data-dot-open]').disabled`), 'SAFER button on with a valid number');
  await b.cdp('Page.reload');
  check(await wait(`document.querySelector('#vin-in') && document.querySelector('#vin-in').value === '1M8GDM9AXKPO42788' && document.querySelector('#dot-in').value === '1234567' && !!document.querySelector('.vin-ch.is-bad')`), 'VIN draft survives a reload');
  await b.cdp('Emulation.setDeviceMetricsOverride', { width: 375, height: 900, deviceScaleFactor: 1, mobile: true });
  const over4 = await b.evaluate(`(() => { const w = document.documentElement.clientWidth; return [...document.querySelectorAll('#view *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.right > w + 1; }).map((e) => e.className || e.tagName).slice(0, 4); })()`);
  check(over4.length === 0, `VIN page fits a phone (${over4.join(', ')})`);
  check(b.exceptions.length === 0, `no script errors${b.exceptions.length ? ': ' + b.exceptions.join(' | ') : ''}`);
  await b.close(); server.close();
  finish();
}
function finish() {
  if (fail.length) { console.log(`\n${fail.length} failed.`); process.exit(1); }
  console.log('\nDesk Tools passed.');
}
