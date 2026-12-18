// Daily drill: mistakes that are due come first; the rest are questions not
// answered yet, only from finished lessons; module-quiz questions are left to
// the quiz; a question answered right never comes back. One record per day
// keeps the better score; the streak counts days in a row; syncing two
// devices keeps the better score per day and every answered-question bit.
// Usage: node tools/drill-test.mjs
import { loadAcademy } from './load.mjs';

const realNow = Date.now;
let now = new Date(2026, 9, 8, 15, 0).getTime(); // 8 Oct 2026, 15:00 local
Date.now = () => now;
const RealDate = Date;
globalThis.Date = class extends RealDate { constructor(...a) { super(...(a.length ? a : [now])); } static now() { return now; } };
const A = loadAcademy(['drillItems', 'drillStreak', 'recordDrill', 'qBank', 'noteAnswer', 'mergeProgress', 'DRILL_SIZE', 'answeredRight', 'wasAnswered']);
const fail = [];
const check = (ok, label) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}`); if (!ok) fail.push(label); };
const st = A.getState();
const day = 864e5;

let items = A.drillItems();
check(items.length === 0, 'fresh learner: nothing to drill (no lessons finished)');

// Finish one lesson without doing its knowledge check: its questions are new.
const x = A.LESSONS.find((l) => (l.l.check || []).length >= 4);
st.completed[x.key] = now;
items = A.drillItems();
const n = x.l.check.length;
check(items.length === Math.min(n, A.DRILL_SIZE), `one finished lesson: its ${n} unanswered questions (got ${items.length})`);
check(items.every((i) => i.id.startsWith(x.key + '#')), 'only from the finished lesson');
check(!items.some((i) => i.id.startsWith('qz.')), 'no module-quiz questions');
check(new Set(items.map((i) => i.id)).size === items.length, 'no repeats');

// Answer them: two right, one wrong.
A.noteAnswer(x.l.check[0], true); A.noteAnswer(x.l.check[1], true); A.noteAnswer(x.l.check[2], false);
check(A.answeredRight(`${x.key}#0`) && !A.answeredRight(`${x.key}#2`) && A.wasAnswered(`${x.key}#2`), 'answers are recorded per question');
items = A.drillItems();
check(!items.some((i) => i.id === `${x.key}#0` || i.id === `${x.key}#1`), 'questions answered right never come back');
check(items.some((i) => i.id === `${x.key}#2`), 'the mistake comes back');
check(items.length === n - 2, `the rest: the mistake plus ${n - 3} unanswered (got ${items.length})`);

// Right on review: it moves to a later day and leaves today's drill.
A.noteAnswer(x.l.check[2], true);
items = A.drillItems();
check(!items.some((i) => i.id === `${x.key}#2`), 'a reviewed mistake waits for its next review day');
now += day + 1;
check(A.drillItems().some((i) => i.id === `${x.key}#2`), 'and is back when it is due');
now -= day + 1;

// A finished knowledge check (saved before the bits existed) counts as answered.
const y = A.LESSONS.find((l) => l !== x && (l.l.check || []).length);
st.completed[y.key] = now; st.checks[y.key] = { score: 3, total: y.l.check.length };
check(!A.drillItems().some((i) => i.id.startsWith(y.key + '#')), 'a lesson whose check was finished earlier adds nothing new');

// Lessons not finished never feed the drill.
const z = A.LESSONS.find((l) => l !== x && l !== y && l.t === x.t && (l.l.check || []).length);
check(!A.drillItems().some((i) => i.id.startsWith(z.key + '#')), 'unfinished lessons add nothing');

// Sync ORs the answered bits.
const mm = A.mergeProgress({ seen: { a: 1 }, right: { a: 1 } }, { seen: { a: 2, b: 4 }, right: { b: 4 } });
check(mm.seen.a === 3 && mm.seen.b === 4 && mm.right.a === 1 && mm.right.b === 4, 'sync keeps every answered question from both devices');

// Records and streak.
check(A.drillStreak() === 0, 'no drills yet: streak 0');
A.recordDrill(6, 10); A.recordDrill(4, 10);
const today = Object.keys(st.drill)[0];
check(st.drill[today].ok === 6, 'a weaker second round keeps the better score');
A.recordDrill(9, 10);
check(st.drill[today].ok === 9, 'a better round replaces it');
check(A.drillStreak() === 1, 'streak 1 after today');
now += day; check(A.drillStreak() === 1, 'next day, not drilled yet: streak still 1');
A.recordDrill(7, 10); check(A.drillStreak() === 2, 'two days in a row: streak 2');
now += 2 * day; check(A.drillStreak() === 0, 'a missed day resets the streak');

// Sync.
const m = A.mergeProgress({ drill: { '2026-10-08': { ok: 5, n: 10 }, '2026-10-09': { ok: 8, n: 10 } } }, { drill: { '2026-10-08': { ok: 7, n: 10 }, '2026-10-07': { ok: 3, n: 10 } } });
check(m.drill['2026-10-08'].ok === 7 && m.drill['2026-10-09'].ok === 8 && m.drill['2026-10-07'].ok === 3, 'sync keeps every day and the better score');

globalThis.Date = RealDate; Date.now = realNow;
if (fail.length) { console.log(`\n${fail.length} failed.`); process.exit(1); }
console.log('\nDaily drill passed.');
