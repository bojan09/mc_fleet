/* ============================================================
   WELCOME — the public landing page and the free demo lesson.
   First-time visitors who open the site with no route land here;
   anyone can open it again from the Learn menu. Every number and
   department on the page is read from the live curriculum, so the
   page stays true as departments and lessons are added.
   ============================================================ */
const WELCOME_KEY = 'mc-welcomed';
function welcomeSeen() { try { return localStorage.getItem(WELCOME_KEY) === '1'; } catch (e) { return true; } }
function markWelcomeSeen() { try { localStorage.setItem(WELCOME_KEY, '1'); } catch (e) { /* storage off: show the dashboard */ } }
// A visitor is new when nothing on this device says otherwise.
function isNewVisitor() {
  return !welcomeSeen() && !state.name && !Object.keys(state.completed || {}).length && !Object.keys(state.quizzes || {}).length && !Object.keys(state.finals || {}).length;
}
// The demo is the first lesson of the first department: the "start here" lesson for people new to trucking.
function demoLesson() {
  const t = DEPARTMENTS[0] && DEPARTMENTS[0].tracks[0];
  const m = t && t.modules[0]; const l = m && m.lessons[0];
  return l ? { t, m, l } : null;
}
// One line per department for the landing page; a new department falls back to the first sentence of its summary.
const WELCOME_PITCH = {
  msah: 'The night coordinator job from zero: the words, the people, a full shift, and night cases where maintenance and safety meet.',
  maintenance: 'Trucks and trailers, repair cases and vendors, approvals, compliance and costs, up to running the maintenance operation.',
  safety: 'Qualified drivers, drug and alcohol testing, hours and logs, inspections, crashes and audits, and the safety program.',
  afterhours: 'Cover the desk when the office is closed: safety first, the right details, the right escalation and a clean morning handoff.',
  operations: 'Brokers and carriers, dispatch, Hours of Service, appointments, exceptions and invoicing, with Dispatch and Operations paths.',
  security: 'Protect drivers, cargo, vehicles and information: fraud checks, seals and stops, yards, incidents and evidence.'
};
function firstSentence(s) { const m = String(s).match(/^.*?[.!?](?=\s|$)/); return m ? m[0] : s; }

function viewWelcome() {
  markWelcomeSeen();
  const demo = demoLesson();
  const demoHref = demo ? lessonHref(demo) : '#/curriculum';
  const levels = new Set(TRACKS.map((t) => t.tier)).size;
  const stats = [
    [DEPARTMENTS.length, 'departments'],
    [TRACKS.length, 'levels with a certificate'],
    [LESSONS.length, 'lessons'],
    [GLOSSARY.length, 'glossary terms'],
    [SCENARIOS.length, 'call scenarios']
  ];
  const steps = [
    ['layers', 'Pick your department and level', `Each department has up to ${levels} levels: Beginner for your first weeks, Advanced for the daily cases, Expert for leading the work. Suggested paths match common roles.`],
    ['book', 'Learn from real cases', 'Short lessons in plain words, built around the calls, documents and decisions of the job. Every lesson shows what you can decide yourself and what you escalate.'],
    ['check-circle', 'Check yourself, then prove it', 'Every check explains why the right answer is right and why the others are wrong. Pass the final assessment for a certificate an employer can verify online.']
  ];
  const tools = [
    ['#/scenarios', 'message', 'Scenario simulator', 'Answer driver, shop and customer calls.'],
    ['#/trees', 'branch', 'Decision trees', 'Step through a decision one question at a time.'],
    ['#/simulations', 'activity', 'Simulations', 'DVIRs, parts requests, warranty and software practice.'],
    ['#/flashcards', 'cards', 'Flashcards', 'Learn the words of the job.'],
    ['#/escalations', 'users', 'Escalation matrix', 'Who decides what, and who to call.'],
    ['#/glossary', 'book', 'Glossary', 'Plain-language meanings of trucking terms.']
  ];
  const html = `<div class="page welcome">
    <section class="hero welcome-hero" aria-labelledby="welcomeTitle">
      <div class="welcome-hero__text">
        <span class="eyebrow">RoadDesk Academy · Fleet Operations Training</span>
        <h1 id="welcomeTitle">Learn the work behind every truck on the road.</h1>
        <p>Training for maintenance coordinators, dispatchers, after-hours agents, and safety and security staff. Start with no trucking experience and work up to leading the team.</p>
        <div class="welcome-hero__cta">
          <a class="btn btn--primary btn--lg" href="${demoHref}" data-welcome-demo>${icon('play')} Try a free lesson</a>
          <button type="button" class="btn btn--lg welcome-hero__ghost" data-welcome-scroll="welcomeDepts">${icon('layers')} See the departments</button>
        </div>
        <p class="welcome-hero__note">No account needed. Your progress is saved in this browser; sign in later to keep it on every device.</p>
      </div>
      ${demo ? `<a class="welcome-demo" href="${demoHref}" aria-label="Free lesson: ${esc(demo.l.title)}">
        <span class="welcome-demo__tag">${icon('play', 'icon--sm')} Free lesson · ~${demo.l.minutes} min</span>
        <span class="track-icon" style="--c:${demo.t.color}">${icon(demo.t.icon)}</span>
        <strong>${esc(demo.l.title)}</strong>
        <span class="welcome-demo__from">${esc(deptOf(demo.t).title)} · ${esc(demo.t.tier)}</span>
        <span class="welcome-demo__go">Start the lesson ${icon('arrow-r', 'icon--sm')}</span>
      </a>` : ''}
    </section>

    <ul class="welcome-stats mt-6" aria-label="What's inside">${stats.map(([n, l]) => `<li><strong class="num">${n}</strong><span>${l}</span></li>`).join('')}</ul>

    <section class="mt-8" id="welcomeDepts" aria-labelledby="welcomeDeptsTitle" tabindex="-1">
      <h2 id="welcomeDeptsTitle" class="welcome-h2">Departments</h2>
      <p class="muted mb-4">Start with the department you work in. New to trucking? Start with ${esc(DEPARTMENTS[0].short)}.</p>
      <div class="grid grid--3 stagger">${DEPARTMENTS.map((d) => {
        const tiers = ['Beginner', 'Advanced', 'Expert'].filter((lv) => d.tracks.some((t) => t.tier === lv));
        const n = d.tracks.reduce((a, t) => a + t.modules.reduce((b, m) => b + m.lessons.length, 0), 0);
        return `<a class="card card--hover welcome-dept" href="#/dept/${d.id}" style="--c:${d.color}">
          <span class="track-icon">${icon(d.icon)}</span>
          <h3>${esc(d.title)}</h3>
          <p>${esc(WELCOME_PITCH[d.id] || firstSentence(d.summary))}</p>
          <span class="welcome-dept__meta">${tiers.map((lv) => `<span class="badge">${lv}</span>`).join('')}<span class="muted small">${n} lessons</span></span>
        </a>`; }).join('')}</div>
    </section>

    <section class="mt-8" aria-labelledby="welcomeHowTitle">
      <h2 id="welcomeHowTitle" class="welcome-h2">How it works</h2>
      <ol class="welcome-steps grid grid--3">${steps.map(([ic, t, d], i) => `<li class="card card--pad"><span class="welcome-steps__n">${i + 1}</span><span class="stat__icon">${icon(ic)}</span><h3>${t}</h3><p class="small">${d}</p></li>`).join('')}</ol>
    </section>

    <section class="mt-8" aria-labelledby="welcomePracTitle">
      <h2 id="welcomePracTitle" class="welcome-h2">Practice between lessons</h2>
      <div class="card"><div class="card__body dash-links welcome-tools">${tools.map(([href, ic, t, d]) => `<a href="${href}"><span class="activity__ic">${icon(ic, 'icon--sm')}</span><span class="grow"><strong>${t}</strong><span>${d}</span></span>${icon('chev-r', 'icon--sm')}</a>`).join('')}</div></div>
    </section>

    <section class="callout callout--info mt-8">${icon('info')}<div><p><strong>About the content.</strong> Lessons teach general U.S. rules and good practice for fleet work. Companies, people and sample documents are fictional. Your company's own policies, permissions and approval limits always come first.</p></div></section>

    <section class="welcome-end mt-8">
      <h2>Ready to start?</h2>
      <p>Take the free lesson, or go straight to your dashboard.</p>
      <div class="welcome-hero__cta"><a class="btn btn--primary btn--lg" href="${demoHref}">${icon('play')} Try a free lesson</a><a class="btn btn--lg" href="#/dashboard">${icon('grid')} Go to the dashboard</a></div>
    </section>
  </div>`;
  return {
    html, title: 'Welcome', nav: 'welcome', bottom: 'dashboard',
    after(view) {
      $$('[data-welcome-scroll]', view).forEach((b) => b.addEventListener('click', () => {
        const el = document.getElementById(b.dataset.welcomeScroll);
        if (el) { el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); el.focus({ preventScroll: true }); }
      }));
    }
  };
}
