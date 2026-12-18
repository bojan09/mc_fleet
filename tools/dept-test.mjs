// Department filters on Practice Lab and Reference pages, achievements grouped
// by department, and the Escalation & Approval Matrix: typical owners marked
// "not confirmed", a trainer confirming rows for their group (escaped), and a
// member seeing the confirmed version. Uses tools/fake-supabase.js.
// Usage: node tools/dept-test.mjs
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './load.mjs';
import { startServer, launchBrowser } from './browser.mjs';

const override = (path) => (path === 'sw.js' ? 'self.addEventListener("fetch", () => {});' : null);
const fail = [];
const check = (ok, label) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}`); if (!ok) fail.push(label); };
const server = await startServer({ override });

async function session(seed) {
  const b = await launchBrowser();
  await b.cdp('Page.enable');
  if (seed) await b.cdp('Page.addScriptToEvaluateOnNewDocument', { source: `window.__FAKE_DB = ${JSON.stringify(seed)};\n${readFileSync(join(root, 'tools/fake-supabase.js'), 'utf8')}` });
  const wait = async (expr, ms = 8000) => { for (let i = 0; i < ms / 100; i++) { if (await b.evaluate(expr).catch(() => false)) return true; await new Promise((r) => setTimeout(r, 100)); } return false; };
  const go = async (hash) => { await b.evaluate(`location.hash = ${JSON.stringify(hash)}`); await new Promise((r) => setTimeout(r, 250)); };
  return { b, wait, go };
}
const text = `document.querySelector('#view').textContent`;

// 1. Signed out: filters, achievements, typical matrix.
{
  const { b, wait, go } = await session(null);
  await b.cdp('Page.navigate', { url: server.base + '#/scenarios' });
  check(await wait(`document.querySelectorAll('[data-dept-pick]').length >= 3`), 'scenarios show department chips');
  check(await b.evaluate(`document.querySelector('[data-dept-pick="all"]').getAttribute('aria-pressed') === 'true'`), 'first visit starts on All');
  await b.evaluate(`document.querySelector('[data-dept-pick="security"]').click()`);
  check(await wait(`document.querySelector('[data-dept-pick="security"]')?.getAttribute('aria-pressed') === 'true'`), 'security chip selected');
  check(await b.evaluate(`[...document.querySelectorAll('[data-sid]')].every((x) => x.dataset.sid.startsWith('sec-')) && document.querySelectorAll('[data-sid]').length > 0`), 'only security scenarios listed');
  check(await b.evaluate(`!/Security<span/.test(document.querySelector('[aria-label="Filter by level"]').innerHTML)`), 'level chips no longer mix in a Security chip');

  await go('#/exercises');
  check(await wait(`!!document.querySelector('[data-dept-pick="operations"]')`), 'exercises show department chips');
  await b.evaluate(`document.querySelector('[data-dept-pick="operations"]').click()`);
  await wait(`document.querySelector('[data-dept-pick="operations"]')?.getAttribute('aria-pressed') === 'true'`);
  const ex = await b.evaluate(`({ items: document.querySelectorAll('[data-exkey]').length, ops: [...document.querySelectorAll('[data-exkey]')].every((x) => /^(operations|opsadvanced|opsexpert|dispatch|dspexpert|tracking|ttadvanced)\\./.test(x.dataset.exkey)), chips: [...document.querySelectorAll('[data-f]')].map((x) => x.textContent) })`);
  check(ex.items > 20 && ex.ops, 'operations filter lists only operations exercises');
  check(ex.chips.some((c) => /^Beginner/.test(c)) && !ex.chips.some((c) => /Maintenance/.test(c)), 'level chips scoped to the department');

  await go('#/reference');
  check(await wait(`!!document.querySelector('[data-dept-pick="operations"]')`), 'quick reference has department chips');
  await b.evaluate(`document.querySelector('[data-dept-pick="operations"]').click()`);
  check(await wait(`/Hours, routes & fuel/.test(${text}) && !/Triage & urgency/.test(${text})`), 'operations reference sheets only');

  check(await wait(`/Dispatch desk/.test(${text}) && /Check calls: what to confirm/.test(${text})`), 'operations dispatch reference sheets listed');

  await go('#/calculators/hos');
  check(await wait(`/Driving hours left/.test(${text}) && /not|ELD/.test(${text})`), 'hours calculator opens and points to the ELD');
  check(await b.evaluate(`/6\\.50/.test(${text}) && /The 11-hour driving limit runs out first/.test(${text})`), 'hours calculator: 11-hour limit binds first (6.50 h)');

  await go('#/fleet/loads');
  check(await wait(`document.querySelectorAll('tr[data-load]').length === 10`), 'loads board lists 10 loads');
  await b.evaluate(`document.querySelector('tr[data-load="NFB-448213"]').click()`);
  check(await wait(`/Plan the 10-hour break now/.test(document.querySelector('.modal')?.textContent || '')`), 'load with time for a break gets a warning, not a critical');
  await b.evaluate(`document.querySelector('[data-close]').click()`);
  await b.evaluate(`document.querySelector('tr[data-load="LRK-7702"]').click()`);
  check(await wait(`/Breakdown: driver safety first/.test(document.querySelector('.modal')?.textContent || '')`), 'breakdown load recommends safety first');
  await b.evaluate(`document.querySelector('[data-close]').click()`);
  await go('#/fleet');
  check(await wait(`!!document.querySelector('[data-widget="fleet"] .fleet-board, [data-widget="fleet"] table')`), 'units board still renders');

  await go('#/fleet/security');
  check(await wait(`document.querySelectorAll('tr[data-sec-ev]').length === 7`), 'security alerts board lists 7 alerts');
  check(await b.evaluate(`document.querySelector('tr[data-sec-ev] .badge').textContent === 'Critical'`), 'alerts sorted with critical first');
  await b.evaluate(`document.querySelector('tr[data-sec-ev="SE-1047"]').click()`);
  check(await wait(`/You can do/.test(document.querySelector('.modal')?.textContent || '') && /Accounts payable/.test(document.querySelector('.modal').textContent) && !!document.querySelector('.modal a[href="#/escalations"]')`), 'alert separates own actions from escalation and links the matrix');
  await b.evaluate(`document.querySelector('.modal [data-close]').click()`);

  await go('#/calculators/secloss');
  check(await wait(`/Expected loss & control value/.test(${text}) && /180,000/.test(${text})`), 'security loss calculator matches the lesson example ($180,000 net)');

  await go('#/reference');
  await wait(`!!document.querySelector('[data-dept-pick="security"]')`);
  await b.evaluate(`document.querySelector('[data-dept-pick="security"]').click()`);
  check(await wait(`/Seal check: View, Verify, Tug, Twist/.test(${text}) && /Incident report fields/.test(${text}) && !/Dispatch desk/.test(${text})`), 'security reference sheets only');

  await go('#/flashcards');
  await wait(`!!document.querySelector('[data-dept-pick="operations"]')`);
  await b.evaluate(`document.querySelector('[data-dept-pick="operations"]').click()`);
  check(await wait(`/Hours & safety/.test(${text}) && /Billing & money/.test(${text})`), 'operations flashcard decks listed');

  await go('#/glossary');
  check(await wait(`/^Glossary/.test(document.querySelector('#view h1').textContent)`), 'glossary no longer titled maintenance-only');
  const terms = `[...document.querySelectorAll('.gl-item')].map((x) => x.dataset.term)`;
  check(await wait(`!!document.querySelector('[data-dept-pick="operations"]') && !!document.querySelector('[data-dept-pick="security"]') && !!document.querySelector('[data-dept-pick="maintenance"]')`), 'glossary has department chips');
  await b.evaluate(`document.querySelector('[data-dept-pick="operations"]').click()`);
  let t = await b.evaluate(terms);
  check(t.includes('Detention') && t.includes('HOS') && !t.includes('DPF') && !t.includes('Phishing'), 'operations glossary: dispatch terms, no emissions or phishing');
  check(await b.evaluate(`document.querySelector('[data-cat="Emissions"]').hidden && !document.querySelector('[data-cat="Finance"]').hidden`), 'categories without operations terms are hidden');
  await b.evaluate(`document.querySelector('[data-dept-pick="security"]').click()`);
  t = await b.evaluate(terms);
  check(t.includes('Phishing') && t.includes('BOL') && t.includes('Telematics') && !t.includes('DPF') && !t.includes('Detention'), 'security glossary: security terms plus shared ones (BOL, Telematics)');
  await b.evaluate(`document.querySelector('.gl-item[data-term="Telematics"] .gl-item__head').click()`);
  await b.evaluate(`location.hash = '#/glossary/DPF'`);
  check(await wait(`document.querySelector('.gl-item[data-term="DPF"]')?.classList.contains('is-open') && document.querySelector('[data-dept-pick="all"]').getAttribute('aria-pressed') === 'true'`), 'link to a term outside the department widens to All and opens it');

  await go('#/library');
  check(await wait(`!!document.querySelector('[data-dept-pick="security"]')`), 'visual library has department chips');
  await b.evaluate(`document.querySelector('[data-dept-pick="operations"]').click()`);
  const lib = `[...document.querySelectorAll('#libResults .lib-card')].map((x) => x.getAttribute('href').split('/').pop())`;
  let li = await b.evaluate(lib);
  check(li.includes('placards') && li.includes('dryvan') && !li.includes('boltseal') && !li.includes('drumbrake'), 'operations library: trailers and placards, no brake parts or seals');
  await b.evaluate(`document.querySelector('[data-dept-pick="maintenance"]').click()`);
  li = await b.evaluate(lib);
  check(li.includes('drumbrake') && !li.includes('placards') && !li.includes('covert-tracker'), 'maintenance library: parts, no security items');
  check(await b.evaluate(`document.querySelector('[data-libcat="security"]').hidden`), 'library category with no maintenance items is hidden');
  await b.evaluate(`document.querySelector('[data-dept-pick="all"]').click()`);


  await go('#/achievements');
  check(await wait(`/Security Academy/.test(${text}) && /Operations & Dispatch Academy/.test(${text}) && /Learning habits/.test(${text})`), 'achievements grouped by department');
  check(await b.evaluate(`/Maintenance Operations Certified/.test(${text}) && !/Fleet Operations Certified/.test(${text})`), 'maintenance badge titles no longer clash with Operations');

  await go('#/escalations');
  check(await wait(`/Escalation & Approval Matrix/.test(${text})`), 'matrix page opens');
  const m = await b.evaluate(`({ typical: (${text}.match(/Typical — not confirmed by your company/g) || []).length, setBy: /Set by your company/.test(${text}), banner: /Not confirmed by your company yet/.test(${text}), edit: !!document.querySelector('[data-esc-edit]'), dollars: /\\$\\d/.test(document.querySelector('#escRoot').textContent) })`);
  check(m.typical > 20 && m.setBy && m.banner, 'every row marked typical, limits left to the company');
  check(!m.edit, 'no edit button without a group');
  check(!m.dollars, 'no invented dollar limits');

  await go('#/library');
  check(await wait(`!!document.querySelector('[data-libcat="security"]')`), 'visual library has a Security & hazmat category');
  await b.evaluate(`document.querySelector('[data-libcat="security"]').click()`);
  check(await wait(`document.querySelectorAll('#libResults .lib-card').length === 6`), 'six security and hazmat drawings');
  await go('#/library/placards');
  check(await wait(`!!document.querySelector('.lib-art svg') && /simplified/.test(${text}) && /172\.504/.test(${text})`), 'placard page: drawing, simplified note and rule reference');

  // The Samsara and Fleetio academies became platform pages: old course links land there.
  await go('#/lesson/samsara/m1/l2');
  check(await wait(`location.hash === '#/software/samsara' && !!document.querySelector('#sw-best')`), 'old Samsara lesson link opens the Samsara page');
  check(await wait(`/Escalate, don.t decide/.test(document.querySelector('#sw-best').textContent) && !!document.querySelector('#sw-best .table') && !!document.querySelector('#sw-best [data-shot] .shot__help a[target="_blank"][rel~="noopener"]') && !document.querySelector('[data-shot] img')`), 'best practices: limits, escalation rows and screen guides with help links');
  await go('#/dept/fleetio');
  check(await wait(`location.hash === '#/software/fleetio' && !!document.querySelector('#sw-best')`), 'old Fleetio department link opens the Fleetio page');
  check(await b.evaluate(`!document.querySelector('#navTracks a[href="#/dept/samsara"], #navTracks a[href="#/dept/fleetio"]')`), 'sidebar lists departments only');
  await go('#/software/thermo-king');
  check(await wait(`!!document.querySelector('.sw-sec') && !document.querySelector('#sw-best')`), 'other platforms have no empty best-practices section');

  await go('#/lesson/security/m1/l1');
  check(await wait(`!!document.querySelector('#view a[href="#/escalations"]')`), 'lesson that says escalate links to the matrix');
  check(b.exceptions.length === 0, 'no script errors (signed out)' + (b.exceptions.length ? ': ' + b.exceptions[0] : ''));
  await b.close();
}

// 2. Trainer confirms rows for their group.
const trainer = {
  user: { id: 'me', email: 'me@example.test', user_metadata: { full_name: 'Test Trainer' } },
  tables: { groups: [{ id: 'g1', owner: 'me', name: 'Night shift', join_code: 'NIGHT234', created_at: '2026-01-01', escalations: {} }], group_members: [], progress: [], assignments: [], attempts: [], screenshots: [] }
};
{
  const { b, wait } = await session(trainer);
  await b.cdp('Page.navigate', { url: server.base + '#/escalations' });
  check(await wait(`!!document.querySelector('[data-esc-edit]')`), 'trainer sees the confirm button');
  await b.evaluate(`document.querySelector('[data-esc-edit]').click()`);
  check(await wait(`!!document.querySelector('[data-esc="s-bank"][data-k="owner"]')`), 'confirm dialog lists rows');
  check(await b.evaluate(`!document.querySelector('[data-esc="s-bank"][data-k="limit"]') && !!document.querySelector('[data-esc="m-estimate"][data-k="limit"]')`), 'limit field only where a limit applies');
  await b.evaluate(`(() => { const set = (id, k, v) => { document.querySelector('[data-esc="' + id + '"][data-k="' + k + '"]').value = v; }; set('s-bank', 'owner', 'Controller <img src=x onerror=alert(1)>'); set('m-estimate', 'owner', 'Shop manager'); set('m-estimate', 'limit', 'Up to $2,500'); set('m-estimate', 'note', 'Above that, the fleet director.'); document.querySelector('#escSave').click(); })()`);
  check(await wait(`!document.querySelector('#escSave') && Object.keys(window.__FAKE_DB.tables.groups[0].escalations).length === 2`), 'saved to the group row');
  const saved = await b.evaluate(`window.__FAKE_DB.tables.groups[0].escalations`);
  check(saved['m-estimate'].limit === 'Up to $2,500' && saved['m-estimate'].at > 0, 'limit and timestamp stored');
  check(await wait(`/2 of \\d+ confirmed for Night shift/.test(${text})`), 'banner counts confirmed rows');
  check(await b.evaluate(`!document.querySelector('#escRoot img') && /Controller <img/.test(${text}) && /Up to \\$2,500/.test(${text})`), 'confirmed values shown and escaped');
  check(b.exceptions.length === 0, 'no script errors (trainer)' + (b.exceptions.length ? ': ' + b.exceptions[0] : ''));
  await b.close();
}

// 3. A member sees the confirmed version, read-only.
{
  const member = JSON.parse(JSON.stringify(trainer));
  member.tables.groups[0].owner = 'someone-else';
  member.tables.groups[0].escalations = { 's-bank': { owner: 'Controller', limit: '', note: 'Callback to the number in the vendor file.', at: 1 }, bogus: { owner: 'x' } };
  member.tables.group_members = [{ group_id: 'g1', user_id: 'me' }];
  const { b, wait } = await session(member);
  await b.cdp('Page.navigate', { url: server.base + '#/escalations' });
  check(await wait(`/1 of \\d+ confirmed/.test(${text})`), 'member sees the group confirmation (unknown rows dropped)');
  check(await b.evaluate(`!document.querySelector('[data-esc-edit]') && /Callback to the number in the vendor file/.test(${text})`), 'member cannot edit; note shown');
  check(b.exceptions.length === 0, 'no script errors (member)' + (b.exceptions.length ? ': ' + b.exceptions[0] : ''));
  await b.close();
}
// Operations paths: old Operations Beginner dispatch lessons move to Dispatch Beginner,
// on this device and in the cloud copy; the department page offers both paths.
{
  const old = { completed: { 'operations.m1.l1': 1, 'operations.m3.l1': 2, 'operations.m4.l2': 3 }, quizzes: { 'operations.m3': { best: 1, at: 1 } }, bookmarks: ['operations.m4.l3'], last: 'operations.m3.l2' };
  const b = await launchBrowser();
  await b.cdp('Page.enable');
  await b.cdp('Page.addScriptToEvaluateOnNewDocument', { source: `if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('mca.v1', ${JSON.stringify(JSON.stringify(old))}); }` });
  const wait = async (expr, ms = 8000) => { for (let i = 0; i < ms / 100; i++) { if (await b.evaluate(expr).catch(() => false)) return true; await new Promise((r) => setTimeout(r, 100)); } return false; };
  await b.cdp('Page.navigate', { url: server.base + '#/dept/operations' });
  check(await wait(`/Choose your path/.test(${text}) && /Dispatch path/.test(${text}) && /Operations path/.test(${text}) && /Track & Trace path/.test(${text})`), 'operations department offers three paths');
  const st = await b.evaluate(`JSON.parse(localStorage.getItem('mca.v1'))`);
  check(st.completed['dispatch.m1.l1'] === 2 && st.completed['dispatch.m2.l2'] === 3 && st.completed['operations.m1.l1'] === 1, 'dispatch lessons keep their completion');
  check(!Object.keys(st.completed).some((k) => /^operations\.m[34]\./.test(k)), 'no old operations m3/m4 keys left');
  check(st.quizzes['dispatch.m1'] && st.bookmarks[0] === 'dispatch.m2.l3' && st.last === 'dispatch.m1.l2', 'quiz, bookmark and last lesson moved');
  check(await b.evaluate(`[...document.querySelectorAll('#navTracks .nav-track span:nth-child(2)')].map((x) => x.textContent).join('|').includes('Dispatch Beginner|Operations Beginner|Track & Trace Beginner|Advanced')`), 'nav lists Dispatch, Operations and Track & Trace Beginner, then Advanced');
  await b.evaluate(`location.hash = '#/track/operations'`);
  check(await wait(`/Orders and Customers/.test(${text})`), 'operations track shows its new modules');
  check(await b.evaluate(`[...document.querySelectorAll('.module')].map((m) => m.querySelector('.module__num, [class*=num]')?.textContent.trim()).filter(Boolean).join(',') !== ''`), 'module numbers render');
  await b.evaluate(`location.hash = '#/lesson/operations/m5/l1'`);
  check(await wait(`/Order Entry/.test(${text}) && /M3/.test(document.querySelector('.crumbs, nav[aria-label*=read], .breadcrumb')?.textContent || ${text})`), 'new operations module is numbered by position (M3)');
  check(b.exceptions.length === 0, 'no script errors (paths)' + (b.exceptions.length ? ': ' + b.exceptions[0] : ''));
  await b.close();
}
{
  const cloud = JSON.parse(JSON.stringify(trainer));
  cloud.tables.progress = [{ user_id: 'me', state: { completed: { 'operations.m4.l1': 5 }, quizzes: {}, finals: {} } }];
  const { b, wait } = await session(cloud);
  await b.cdp('Page.navigate', { url: server.base + '#/dashboard' });
  check(await wait(`(JSON.parse(localStorage.getItem('mca.v1') || '{}').completed || {})['dispatch.m2.l1'] === 5`), 'cloud copy with old keys merges under the new keys');
  check(await b.evaluate(`!('operations.m4.l1' in (JSON.parse(localStorage.getItem('mca.v1')).completed || {}))`), 'old cloud key not brought back');
  await b.close();
}
server.close();
if (fail.length) { console.log(`\n${fail.length} failed.`); process.exit(1); }
console.log('\nDepartments and escalations passed.');
