/* ===========================================================================
   DAILY DRILL
   Ten quick questions a day. Up to four come from the review list (questions
   due again after a wrong answer); the rest are picked at random from the
   lesson checks and module quiz banks of the levels you have started, plus
   the first level of your department. Answers go through gradeQuestion(),
   so a wrong one joins the spaced review like any other question.
   state.drill keeps one record per day { ok, n } (best score that day).
   =========================================================================== */
const DRILL_SIZE = 10;
const DRILL_FROM_REVIEW = 4;
function drillTracks() {
  const d = focusDept();
  const started = TRACKS.filter((t) => { const s = trackStats(t); return s.done > 0 || s.quizzes > 0; });
  const first = TRACKS.find((t) => deptOf(t) === d);
  return [...new Set([...started, first].filter(Boolean))];
}
function drillItems() {
  const due = shuffle(missedList().filter(isDue)).slice(0, DRILL_FROM_REVIEW);
  const tids = new Set(drillTracks().map((t) => t.id));
  const pool = [];
  qBank().forEach((b) => { if (b.t && tids.has(b.t.id) && !state.missed[b.id]) pool.push({ id: b.id, b }); });
  return [...due, ...shuffle(pool).slice(0, DRILL_SIZE - due.length)];
}
function drillStreak() {
  const rec = state.drill || {};
  const d = new Date(); if (!rec[dayKey(d)]) d.setDate(d.getDate() - 1);
  let n = 0; while (rec[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function recordDrill(ok, n) {
  state.drill = state.drill || {};
  const k = todayStr(); const cur = state.drill[k];
  if (!cur || ok > cur.ok) state.drill[k] = { ok, n };
  const keys = Object.keys(state.drill).sort(); keys.slice(0, -120).forEach((x) => delete state.drill[x]);
  save();
}
function viewDrill() {
  const today = (state.drill || {})[todayStr()];
  const items = drillItems();
  const fromReview = items.filter((x) => state.missed[x.id]).length;
  const streak = drillStreak();
  const html = `<div class="page page--narrow rv">
    ${pageHead({ eyebrow: `${icon('flask', 'icon--sm')} Practice Lab`, title: 'Daily drill', text: `${DRILL_SIZE} quick questions, about 5 minutes. Up to ${DRILL_FROM_REVIEW} come from your review list; the rest are mixed from the levels you have started. A wrong answer joins your review list, so it comes back until it sticks.` })}
    ${items.length ? `
      <div class="card card--pad rv-start">
        <div><strong class="rv-start__n num">${items.length}</strong><span>question${items.length === 1 ? '' : 's'}${fromReview ? ` · ${fromReview} from your review list` : ''}</span>
          <div class="small muted rv-start__later">${today ? `Done today: ${today.ok}/${today.n}. Another round is extra practice.` : 'Not done today yet.'}${streak ? ` Drill streak: ${streak} day${streak === 1 ? '' : 's'}.` : ''}</div></div>
        <button type="button" class="btn btn--primary btn--lg" data-drill-start>${icon('play')} ${today ? 'Drill again' : 'Start drill'}</button>
      </div>
      <div id="drillRoot"></div>`
      : stateBlock({ ic: 'book', title: 'Nothing to drill yet', text: 'Open your first lesson and the drill fills with questions from it.', action: '<a class="btn btn--primary" href="#/curriculum">Go to the curriculum</a>' })}
  </div>`;
  return {
    html, title: 'Daily drill', nav: 'practice', bottom: 'practice', crumbs: [['Practice Lab', '#/practice'], ['Daily drill']],
    after: (v) => {
      const b = $('[data-drill-start]', v); if (!b) return;
      b.addEventListener('click', () => {
        b.closest('.rv-start').hidden = true;
        runReview($('#drillRoot', v), items, {
          finish: (ok, n) => {
            recordDrill(ok, n);
            const s = drillStreak(); const due = missedCount();
            return `<div class="card result anim-scale-in">${ring(ok / n, { size: 140, stroke: 12, color: 'var(--success)', sub: `${ok}/${n}`, fs: 28 })}
              <h2>${ok === n ? 'All correct' : 'Drill done'}</h2><p>${ok} of ${n} right. Drill streak: ${s} day${s === 1 ? '' : 's'}.${n - ok ? ` The ${n - ok} you missed ${n - ok === 1 ? 'is' : 'are'} on your review list.` : ''}</p>
              <div class="result__actions">${due ? `<a class="btn btn--primary" href="#/review">${icon('rotate')} Review mistakes (${due})</a>` : ''}<a class="btn" href="#/dashboard">${icon('grid')} Dashboard</a></div></div>`;
          }
        });
      });
    }
  };
}
