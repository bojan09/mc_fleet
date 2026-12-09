// Daily drill: 10 questions, up to 4 due from the review list, the rest from
// started levels plus the first level of the department, no repeats; one
// record per day keeps the better score; the streak counts days in a row;
// syncing two devices keeps the better score per day.
// Usage: node tools/drill-test.mjs
import { loadAcademy } from './load.mjs';

const realNow = Date.now;
let now = new Date(2026, 9, 8, 15, 0).getTime(); // 8 Oct 2026, 15:00 local
Date.now = () => now;
const RealDate = Date;
globalThis.Date = class extends RealDate { constructor(...a) { super(...(a.length ? a : [now])); } static now() { return now; } };
const A = loadAcademy(['drillItems', 'drillTracks', 'drillStreak', 'recordDrill', 'qBank', 'noteAnswer', 'mergeProgress', 'DRILL_SIZE', 'deptOf', 'focusDept']);
const fail = [];
const check = (ok, label) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}`); if (!ok) fail.push(label); };
const st = A.getState();
const day = 864e5;

const first = A.TRACKS.find((t) => A.deptOf(t) === A.focusDept());
let items = A.drillItems();
check(items.length === A.DRILL_SIZE, `fresh learner: ${A.DRILL_SIZE} questions`);
check(items.every((x) => x.b.t === first), 'fresh learner: all from the first level of their department');
check(new Set(items.map((x) => x.id)).size === items.length, 'no repeats');

// Six questions due on the review list.
const bank = [...A.qBank().values()].filter((b) => b.t === first);
bank.slice(0, 6).forEach((b) => A.noteAnswer(b.q, false));
items = A.drillItems();
const fromList = items.filter((x) => st.missed[x.id]).length;
check(items.length === A.DRILL_SIZE && fromList === 4, `4 of ${A.DRILL_SIZE} from the review list (got ${fromList})`);
check(new Set(items.map((x) => x.id)).size === items.length, 'still no repeats');

// Starting another level adds it to the mix.
const other = A.TRACKS.find((t) => t !== first);
const lessonKey = A.LESSONS.find((x) => x.t === other).key;
st.completed[lessonKey] = now;
check(A.drillTracks().includes(other) && A.drillTracks().includes(first), 'a started level joins the drill');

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
