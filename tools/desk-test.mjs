// Desk Tools: drafts stay in this browser, expire after 7 days, Clear removes
// them, empty drafts aren't kept, and the page stays hidden until a tool
// exists. Usage: node tools/desk-test.mjs
import { loadAcademy } from './load.mjs';

const fail = [];
const check = (ok, label) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}`); if (!ok) fail.push(label); };

const A = loadAcademy(['localStorage', 'DESK_KEY', 'DESK_TOOLS', 'DESK_DRAFT_DAYS', 'deskDraft', 'deskDrafts', 'deskDraftSave', 'deskDraftClear', 'registerDeskTool', 'deskToolDepts', 'DAY_MS']);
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

if (fail.length) { console.log(`\n${fail.length} failed.`); process.exit(1); }
console.log('\nDesk Tools logic passed.');
