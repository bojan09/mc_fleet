/* ===========================================================================
   DAILY DRILL
   Up to ten quick questions. Mistakes come first: every question on the
   review list that is due again. The rest are questions the learner has NOT
   answered yet, and only from what they have covered: the knowledge checks
   of lessons they finished and, once a module's lessons are all done and its
   quiz has been taken, nothing else from it (the quiz used those questions).
   A question answered right is never asked again here; a wrong one joins
   the spaced review list. state.drill keeps one record per day { ok, n }.
   =========================================================================== */
const DRILL_SIZE = 10;
function drillItems() {
  const due = shuffle(missedList().filter(isDue)).slice(0, DRILL_SIZE);
  const pool = [];
  qBank().forEach((b) => {
    if (!b.t || b.id.startsWith('qz.') || state.missed[b.id] || wasAnswered(b.id) || !questionCovered(b)) return;
    pool.push({ id: b.id, b });
  });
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
    ${pageHead({ eyebrow: `${icon('flask', 'icon--sm')} Practice Lab`, title: 'Daily drill', text: `Up to ${DRILL_SIZE} quick questions. Mistakes that are due come first; the rest are questions you haven't answered yet, only from lessons you've finished. A question you get right doesn't come back. A wrong one joins your review list until it sticks.` })}
    ${items.length ? `
      <div class="card card--pad rv-start">
        <div><strong class="rv-start__n num">${items.length}</strong><span>question${items.length === 1 ? '' : 's'}${fromReview ? ` · ${fromReview} from your review list` : ''}</span>
          <div class="small muted rv-start__later">${today ? `Done today: ${today.ok}/${today.n}. Another round is extra practice.` : 'Not done today yet.'}${streak ? ` Drill streak: ${streak} day${streak === 1 ? '' : 's'}.` : ''}</div></div>
        <button type="button" class="btn btn--primary btn--lg" data-drill-start>${icon('play')} ${today ? 'Drill again' : 'Start drill'}</button>
      </div>
      <div id="drillRoot"></div>`
      : stateBlock({ ic: 'book', title: completedCount() ? 'Nothing new to drill' : 'Nothing to drill yet', text: completedCount() ? `You've answered every question from the lessons you've finished${missedList().length ? ', and no mistakes are due today' : ''}. Finish another lesson for new questions.` : 'Finish your first lesson and the drill fills with questions from it.', action: `<a class="btn btn--primary" href="${(recommended() || {}).href || '#/curriculum'}">Continue learning</a>` })}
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
