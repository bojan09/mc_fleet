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

// A sample of what a lesson teaches: the strong call and its case note from
// "What a Night Coordinator Does" (kept short; lesson text loads on demand).
const WELCOME_CALL = [
  { dialog: [['Driver', 'My trailer tire just blew.'], ['You', 'Are you hurt, and where are you stopped?'], ['Driver', 'I\'m fine. Right shoulder, I-80 west.'], ['You', 'Flashers on and triangles out, please, and stay off the traffic side. What\'s the nearest mile marker?'], ['Driver', '212. Triangles are out.']] },
  { msg: { kind: 'good', title: 'Case note', text: '23:40 T-1918 / TR-5520. Trailer tire blowout. Driver unhurt, right shoulder I-80 WB MM 212, flashers on, triangles out. Road service ETA 01:05, approved by on-call manager (over limit). Check-in 01:15.' } }
];
/* Just added: anything new and worth showing goes here, newest first, so the
   landing page always promotes it. Each entry links to the real thing; an
   entry whose target is missing is dropped rather than shown broken. */
const WELCOME_NEW = [
  { icon: 'branch', kind: 'Practice', title: 'Decision trees for Safety, After-Hours and Track & Trace', text: 'Three new step-by-step cases: a crash call at 23:00 with a citation and a test clock running, a loaded reefer alarming at 01:10 with the team leader not answering, and a high-value truck going dark in the red zone. Six new Track & Trace scenarios too: time zones, a driver texting back, a missing POD, a fake driver change and damage found after delivery.', stat: () => `${['saf-crash', 'ah-reefer', 'tt-dark'].filter((k) => TREES[k]).length} trees, ${SCENARIOS.filter((s) => s.id.startsWith('tt-')).length} scenarios`, cta: 'Open the trees', href: '#/trees', ok: () => !!TREES['tt-dark'] },
  { icon: 'check', kind: 'Practice', title: 'See how much you improved, in every department', text: 'The before/after check now opens every department\'s first level: Operations, Dispatch, Track & Trace, Security, After-Hours, Safety and the Night Coordinator track. Eight new questions before you start, the same eight at the end, and your two scores side by side. It isn\'t graded.', stat: () => `${Object.keys(PREPOST).length} tracks`, cta: 'Try Operations', href: '#/pretest/operations', ok: () => !!PREPOST.operations },
  { icon: 'phone', kind: 'Call Desk', title: 'Operations and Security calls', text: 'Four new voiced calls: a driver held seven hours at a shipper with the hours running out, a truck with the wrong name on its door, a caller whose phone "died" asking where a trailer is parked, and a seal number that doesn\'t match at delivery. Calm the caller, catch what is missing, write the report and decide.', stat: () => `${CALLDESK.filter((x) => x.dept === 'operations' || x.dept === 'security').length} new calls`, cta: 'Take a call', href: '#/calldesk', ok: () => typeof CALLDESK !== 'undefined' && CALLDESK.some((x) => x.dept === 'security') },
  { icon: 'layers', kind: 'Lessons', title: 'Track & Trace and driver hiring, rebuilt', text: 'Every Track & Trace lesson and the Safety hiring modules now have worked calls and cases: ETAs built inside the hours rules, appointment changes, detention and POD checks, exception triage, dark-truck ladders, fraud at pickup, scorecards and claims, plus application checks, MVR and PSP, history logs, release-or-hold and decision notes.', stat: '29 lessons deepened', cta: 'Start reading', href: '#/lesson/tracking/m1/l1', ok: () => LESSON_MAP.has('tracking.m1.l1') },
  { icon: 'layers', kind: 'Lessons', title: 'Dispatch, Security and Operations Beginner, rebuilt', text: 'First-level Dispatch, Security and Operations lessons, plus Dispatch Expert, now teach by doing: worked loads, rate cons and hours plans, fake callers and seal checks, fuel-card skimmers, invoice totals, detention and factoring maths, tender entry, customer delay updates, handoffs and the morning at-risk report. Three exercises and three new checks in each.', stat: '40 lessons deepened', cta: 'Start reading', href: '#/lesson/dispatch/m1/l1', ok: () => LESSON_MAP.has('dispatch.m1.l1') },
  { icon: 'layers', kind: 'Lessons', title: 'Operations and Security Advanced and Expert, rebuilt', text: 'Second- and third-level Operations and Security lessons now work through real numbers and cases: two-day hours plans, cost per mile and fuel surcharge maths, RFP lane scoring, operating ratio, peak plans, hijacked payment emails, fake pickups, jamming patterns, gate logs, the first hour of a theft, risk ratings, custody records and budget cases. Three or four exercises in each.', stat: '57 lessons deepened', cta: 'Start reading', href: '#/lesson/opsexpert/m1/l1', ok: () => LESSON_MAP.has('opsexpert.m1.l1') },
  { icon: 'pin', kind: 'New path', title: 'Track & Trace path', text: 'A new Operations path for tracking desks at brokers, 3PLs and carriers: milestones, check calls that are safe and useful, reading tracking pings and geofences, ETAs inside the hours rules, appointment changes, customer updates, dock times, OS&D and proof of delivery. Advanced adds exception triage, recoveries, breakdowns, dark trucks, fraud and theft, KPIs, claims and running a big board. Every lesson shows the broker desk first and what changes on the carrier side.', stat: '18 new lessons', cta: 'Start the path', href: '#/lesson/tracking/m1/l1', ok: () => LESSON_MAP.has('tracking.m1.l1') },
  { icon: 'rotate', kind: 'Practice', title: 'Only your mistakes come back', text: 'The daily drill and module quizzes no longer repeat questions you answered right. Mistakes return on a 1, 3 and 7-day schedule until they stick. New questions come only from lessons you have finished, and a module quiz opens once its lessons are done. Its questions are all new cases, and a retake asks only what you missed.', stat: 'No repeats', cta: 'Try the daily drill', href: '#/drill', ok: () => true },
  { icon: 'users', kind: 'Lessons', title: 'Hiring drivers: recruit to road', text: 'New Safety modules on the hiring process safety owns: the application and driver rights, MVR and PSP, previous employers and the Clearinghouse, the pre-employment test, road test and release, disqualifications and the yearly checks. Advanced adds hiring decisions, red flags and file audits. Four exercises in each.', stat: '9 new lessons', cta: 'Start reading', href: '#/lesson/safety/m6/l1', ok: () => LESSON_MAP.has('safety.m6.l1') },
  { icon: 'wrench', kind: 'Lessons', title: 'Maintenance Advanced and Expert, rebuilt', text: 'Every second- and third-level maintenance lesson now has worked numbers and real cases: whichever-comes-first PMs, SPN/FMI codes, estimate maths, total-cost vendor choices, ETRs from stages, reorder points, KPIs, root-cause reviews, SBAR escalations and disruption triage. Four exercises in each.', stat: '35 lessons deepened', cta: 'Start reading', href: '#/lesson/advanced/m1/l1', ok: () => LESSON_MAP.has('advanced.m1.l1') },
  { icon: 'moon', kind: 'Lessons', title: 'After-Hours Beginner and Expert, rebuilt', text: 'Night-desk lessons now work through real calls: first questions, case notes that stand on their own, hours after a late repair, repair-or-tow-or-wait decisions, payment-code controls, blameless reviews and desk measures. Four exercises in each.', stat: '12 lessons deepened', cta: 'Start reading', href: '#/lesson/afterhours/m1/l1', ok: () => LESSON_MAP.has('afterhours.m1.l1') },
  { icon: 'wrench', kind: 'Lessons', title: 'Maintenance Beginner, rebuilt', text: 'Every first-level maintenance lesson now walks through real calls and cases: the seven questions, low-air and oil-pressure calls, tire sizes and tread limits, the 12-step workflow, invoices against estimates, DVIRs and roadside inspections. Four exercises in each.', stat: '23 lessons deepened', cta: 'Start reading', href: '#/lesson/beginner/m1/l1', ok: () => LESSON_MAP.has('beginner.m1.l1') },
  { icon: 'shield', kind: 'Lessons', title: 'Every Safety lesson, rebuilt', text: 'All 36 Safety & Compliance lessons and the After-Hours Advanced night cases now have worked examples, real calls and four exercises each: post-accident testing clocks, DataQs, audits, securement math, hazmat checks, theft at night and more.', stat: '33 more lessons deepened', cta: 'Start reading', href: '#/lesson/safadvanced/m1/l1', ok: () => LESSON_MAP.has('safadvanced.m1.l1') },
  { icon: 'shield', kind: 'Lessons', title: 'Deeper Safety and Security lessons', text: 'Hours-of-service days worked hour by hour, crash review boards, return-to-duty after a failed test, record retention, cargo theft planning and complete dispatch messages: worked examples and four exercises in each.', stat: '20 more lessons deepened', cta: 'Start reading', href: '#/lesson/safety/m3/l1', ok: () => LESSON_MAP.has('safety.m3.l1') },
  { icon: 'layers', kind: 'Lessons', title: 'Deeper lessons across six departments', text: 'Detention you actually get paid for, broker updates that keep customers, vendor scorecards, stranded drivers, night coverage and security drills: worked calls and four exercises in each.', stat: '12 lessons deepened', cta: 'Start reading', href: '#/lesson/opsadvanced/m1/l2', ok: () => LESSON_MAP.has('opsadvanced.m1.l2') },
  { icon: 'moon', kind: 'Lessons', title: 'Deeper M&S After-Hours lessons', text: 'Real calls, weak and strong examples side by side, and four exercises in every lesson: from the words on your first call to ranking a night of mixed cases.', stat: '18 lessons rewritten', cta: 'Start reading', href: '#/lesson/msah/m1/l2', ok: () => LESSON_MAP.has('msah.m1.l2') },
  { icon: 'wrench', kind: 'Call Desk', title: 'Maintenance, Safety and night-desk calls', text: 'A shop pushing a $3,840 estimate, an out-of-service inspection, a crash with a refused test, a fake manager asking for fuel codes, two emergencies at once.', stat: () => `${CALLDESK.filter((x) => x.dept && x.dept !== 'msah').length} new calls`, cta: 'Take a call', href: '#/calldesk', ok: () => typeof CALLDESK !== 'undefined' && CALLDESK.some((x) => x.dept === 'safety') },
  { icon: 'phone', kind: 'Call Desk', title: 'Practice calls you can hear', text: 'Stressed drivers, missing facts, blame. Calm the caller, write the report, then handle the vendor and work-order updates as they arrive.', stat: () => `${CALLDESK.length} calls · AI voices`, cta: 'Open the Call Desk', href: '#/calldesk', ok: () => typeof CALLDESK !== 'undefined' && CALLDESK.length > 0 },
  { icon: 'clipboard', kind: 'Lessons', title: 'Report it, then follow it', text: 'The issue report a shop can act on, and what to do when a work order gets an update or a comment.', stat: '2 new lessons', cta: 'Start reading', href: '#/lesson/msah/m6/l1', ok: () => LESSON_MAP.has('msah.m6.l1') },
  { icon: 'message', kind: 'Scenarios', title: 'Winter, deer, tires and warning lights', text: 'Frozen brakes, gelled fuel, chain laws and black ice, plus deer strikes, tires and check-engine lights.', stat: () => `${SCENARIOS.filter((s) => s.id.startsWith('msah-win-')).length} winter cases`, cta: 'Try a scenario', href: '#/scenarios/msah-win-brakes', ok: () => SCENARIOS.some((s) => s.id === 'msah-win-brakes') },
  { icon: 'phone', kind: 'Simulation', title: 'Your first call', text: 'A branching practice call: choose what you say to a driver after a blowout and see what each choice causes.', stat: '1 call', cta: 'Take the call', href: '#welcomeTry', scroll: 'welcomeTry', ok: () => !!SIMS['sim:firstcall'] }
];
const WELCOME_NEW_MAX = 3; // newest first; older items drop off the landing page
function viewWelcome() {
  markWelcomeSeen();
  const demo = demoLesson();
  const demoHref = demo ? lessonHref(demo) : '#/curriculum';
  const stats = [
    [DEPARTMENTS.length, 'departments'],
    [TRACKS.length, 'levels with a certificate'],
    [LESSONS.length, 'lessons'],
    [SCENARIOS.length, 'call scenarios'],
    [GLOSSARY.length, 'glossary terms']
  ];
  const scen = SCENARIOS.find((s) => s.id === 'msah-smoke');
  const hasSim = !!SIMS['sim:firstcall'];
  const steps = [
    ['layers', 'Pick your department and level', 'Beginner for your first weeks, Advanced for the daily cases, Expert for leading the work. New to trucking? Start with ' + esc(DEPARTMENTS[0].short) + '.'],
    ['phone', 'Learn from real calls', 'Plain-language lessons built around the calls, documents and decisions of the job, with what you decide yourself and what you pass on.'],
    ['award', 'Practise, then prove it', 'Every answer is explained. Pass the final assessment of a level for a certificate anyone can check online.']
  ];
  const team = [
    ['users', 'Trainer groups', 'Create a group, share a join code, assign modules with due dates and follow each person\'s progress. Download the group\'s progress as a CSV file.'],
    ['award', 'Certificates anyone can check', 'Each certificate carries a code and a QR code. An employer opens the link and sees that it is genuine.'],
    ['list-check', 'Who decides what', 'An escalation and approval matrix: which decisions a new hire may make, which go up, and who gets the call.'],
    ['monitor', 'On any device', 'Runs in the browser and installs like an app on a phone or computer. Progress syncs when people sign in with a free account.']
  ];
  const tools = [['#/scenarios', 'message', 'Scenario simulator'], ['#/simulations', 'activity', 'Simulations'], ['#/trees', 'branch', 'Decision trees'], ['#/drill', 'zap', 'Daily drill'], ['#/flashcards', 'cards', 'Flashcards'], ['#/tools', 'clipboard', 'Desk tools'], ['#/glossary', 'book', 'Glossary']];
  const html = `<div class="page welcome">
    <section class="hero welcome-hero" aria-labelledby="welcomeTitle">
      <div class="welcome-hero__text">
        <span class="eyebrow">Trucking Academy · Fleet operations training</span>
        <h1 id="welcomeTitle">Be ready for the call before it comes.</h1>
        <p>Hands-on training for the people who keep trucks moving: maintenance, safety, dispatch, after-hours and security. Practise real driver calls, decisions and paperwork, from your first day with no trucking experience to leading the team.</p>
        <div class="welcome-hero__cta">
          ${hasSim ? `<button type="button" class="btn btn--primary btn--lg" data-welcome-scroll="welcomeTry">${icon('phone')} Take a call now</button>` : ''}
          <a class="btn btn--lg welcome-hero__ghost" href="${demoHref}" data-welcome-demo>${icon('play')} Start the free lesson</a>
        </div>
        <p class="welcome-hero__note">Free. No account needed: progress is saved in this browser, and a free account keeps it on every device. <a href="#welcomeTeams" data-welcome-scroll="welcomeTeams">Training a team?</a></p>
      </div>
      ${demo ? `<a class="welcome-demo" href="${demoHref}" aria-label="Free lesson: ${esc(demo.l.title)}">
        <span class="welcome-demo__tag">${icon('play', 'icon--sm')} Free lesson · ~${demo.l.minutes} min</span>
        <span class="track-icon" style="--c:${demo.t.color}">${icon(demo.t.icon)}</span>
        <strong>${esc(demo.l.title)}</strong>
        <span class="welcome-demo__from">${esc(deptOf(demo.t).title)} · ${esc(demo.t.tier)}</span>
        <ul class="welcome-demo__list">${['The shape of every call', 'Five federal rules, in plain words', 'One night, six calls', 'A practice call with feedback'].map((x) => `<li>${icon('check', 'icon--sm')}${x}</li>`).join('')}</ul>
        <span class="welcome-demo__go">Start the lesson ${icon('arrow-r', 'icon--sm')}</span>
      </a>` : ''}
    </section>

    <ul class="welcome-stats mt-6" aria-label="What's inside">${stats.map(([n, l]) => `<li><strong class="num">${n}</strong><span>${l}</span></li>`).join('')}</ul>

    ${(() => { const items = WELCOME_NEW.filter((n) => n.ok()).slice(0, WELCOME_NEW_MAX); return items.length ? `<section class="welcome-sec" aria-labelledby="welcomeNewTitle">
      <div class="welcome-sec__head"><span class="eyebrow">Just added</span><h2 id="welcomeNewTitle" class="welcome-h2">New in Trucking Academy</h2></div>
      <div class="grid grid--3 welcome-new">${items.map((n) => { const v = (x) => (typeof x === 'function' ? x() : x); return `<a class="card welcome-new__item" href="${n.href}"${n.scroll ? ` data-welcome-scroll="${n.scroll}"` : ''}>
        <div class="welcome-new__top"><span class="welcome-new__icon">${icon(n.icon)}</span><span class="welcome-new__kind">${esc(n.kind)}</span><span class="welcome-new__tag">New</span></div>
        <h3>${esc(n.title)}</h3><p>${esc(v(n.text))}</p>
        <div class="welcome-new__foot"><span class="welcome-new__stat">${esc(v(n.stat))}</span><span class="welcome-new__go">${esc(n.cta)} ${icon('arrow-r', 'icon--sm')}</span></div></a>`; }).join('')}</div>
    </section>` : ''; })()}

    ${hasSim ? `<section class="welcome-sec welcome-try" id="welcomeTry" aria-labelledby="welcomeTryTitle" tabindex="-1">
      <div class="welcome-sec__head"><span class="eyebrow">Try it now</span><h2 id="welcomeTryTitle" class="welcome-h2">Take a real call, right here</h2>
      <p class="muted">It's 23:40 and you're the night coordinator. A driver has just had a tire blow out on the highway. Choose what you say. A wrong choice shows what it would cause, and you choose again.</p></div>
      <div class="welcome-try__sim"><div class="widget" data-widget="sim:firstcall"></div></div>
      <p class="small muted">This call comes from the free first lesson, <a href="${demoHref}">${demo ? esc(demo.l.title) : 'the first lesson'}</a>, which teaches why each step matters.</p>
    </section>` : ''}

    <section class="welcome-sec" aria-labelledby="welcomeLookTitle">
      <div class="welcome-sec__head"><span class="eyebrow">How you learn</span><h2 id="welcomeLookTitle" class="welcome-h2">Built from the job, not from slides</h2></div>
      <div class="welcome-feature">
        <div class="welcome-feature__text"><h3>Hear what a good call sounds like</h3><p>Lessons walk through real situations: what the coordinator said, what they wrote down, and why. You see the weak version next to the strong one, so you know what "good" looks like before your first shift.</p>
          <ul class="welcome-ticks">${['Plain words, with every trucking term explained', 'The U.S. rules behind each decision, with the source', 'What you decide, and what you pass on'].map((x) => `<li>${icon('check', 'icon--sm')}${x}</li>`).join('')}</ul></div>
        <div class="welcome-feature__demo prose" aria-label="Example from a lesson">${renderBlocks(WELCOME_CALL)}</div>
      </div>
      ${scen ? `<div class="welcome-feature welcome-feature--flip">
        <div class="welcome-feature__text"><h3>Practise under pressure</h3><p>${SCENARIOS.length} scenarios put a message from a driver, shop or customer in front of you. Pick your answer and see how each option plays out. This one comes from a night shift: try it.</p>
          <a class="btn btn--sm" href="#/scenarios">${icon('message', 'icon--sm')} All scenarios</a></div>
        <div class="welcome-feature__demo"><div class="widget" data-widget="scenario:${scen.id}"></div></div>
      </div>` : ''}
      <div class="welcome-feature">
        <div class="welcome-feature__text"><h3>Prove what you know</h3><p>Each level ends with a final assessment built from realistic cases. Pass it for a certificate with a code and QR that an employer can check online. It's an honest training record, not a licence.</p></div>
        <div class="welcome-feature__demo"><div class="welcome-cert" aria-label="Sample certificate"><span class="welcome-cert__tag">Sample</span>${icon('award', 'icon--lg')}<span class="welcome-cert__eyebrow">Certificate of completion</span><strong>${esc(DEPARTMENTS[0].tracks[0].certTitle || DEPARTMENTS[0].tracks[0].title)}</strong><span class="welcome-cert__name">Your name</span><span class="welcome-cert__meta">${esc(DEPARTMENTS[0].tracks[0].level)} · Check it online with the certificate code</span></div></div>
      </div>
      <div class="welcome-chips" aria-label="Practice tools">${tools.map(([href, ic, t]) => `<a class="welcome-chip" href="${href}">${icon(ic, 'icon--sm')}${t}</a>`).join('')}</div>
    </section>

    <section class="welcome-sec" id="welcomeDepts" aria-labelledby="welcomeDeptsTitle" tabindex="-1">
      <div class="welcome-sec__head"><span class="eyebrow">Six departments</span><h2 id="welcomeDeptsTitle" class="welcome-h2">A path from day one to team lead</h2>
      <p class="muted">Start with the department you work in. New to trucking? Start with ${esc(DEPARTMENTS[0].short)}.</p></div>
      <div class="grid grid--3 stagger">${DEPARTMENTS.map((d) => {
        const n = d.tracks.reduce((a, t) => a + t.modules.reduce((b, m) => b + m.lessons.length, 0), 0);
        return `<a class="card card--hover welcome-dept" href="#/dept/${d.id}" style="--c:${d.color}">
          <div class="welcome-dept__head"><span class="track-icon">${icon(d.icon)}</span>
          <div><h3>${esc(d.title)}</h3><span class="welcome-dept__stats">${n} lessons · ${d.tracks.length} certificate${d.tracks.length === 1 ? '' : 's'}</span></div></div>
          <p>${esc(WELCOME_PITCH[d.id] || firstSentence(d.summary))}</p>
          <ol class="welcome-path" aria-label="Levels">${d.tracks.map((t) => `<li data-tier="${esc(String(t.tier).toLowerCase())}"><span class="welcome-path__tier">${esc(t.tier)}</span><span class="welcome-path__title">${esc(t.title)}</span></li>`).join('')}</ol>
          <span class="welcome-dept__cta">Explore this path ${icon('arrow-r')}</span>
        </a>`; }).join('')}</div>
    </section>

    <section class="welcome-sec" aria-labelledby="welcomeHowTitle">
      <div class="welcome-sec__head"><span class="eyebrow">How it works</span><h2 id="welcomeHowTitle" class="welcome-h2">Three steps</h2></div>
      <ol class="welcome-steps grid grid--3">${steps.map(([ic, t, d], i) => `<li class="card card--pad"><span class="welcome-steps__n">${i + 1}</span><span class="stat__icon">${icon(ic)}</span><h3>${t}</h3><p class="small">${d}</p></li>`).join('')}</ol>
    </section>

    <section class="welcome-sec welcome-teams" id="welcomeTeams" aria-labelledby="welcomeTeamsTitle" tabindex="-1">
      <div class="welcome-sec__head"><span class="eyebrow">For trainers and teams</span><h2 id="welcomeTeamsTitle" class="welcome-h2">Onboard new hires without building a course</h2>
      <p>Give new coordinators, dispatchers and safety staff a structured start, and see who is ready. Use it alongside your own procedures: the course teaches the general job, your company sets the rules.</p></div>
      <div class="grid grid--2 welcome-team">${team.map(([ic, t, d]) => `<div class="welcome-team__item"><span class="stat__icon">${icon(ic)}</span><div><h3>${t}</h3><p class="small">${d}</p></div></div>`).join('')}</div>
      <div class="welcome-hero__cta"><a class="btn btn--primary" href="#/trainer">${icon('users', 'icon--sm')} Set up a trainer group</a><a class="btn" href="#/escalations">${icon('list-check', 'icon--sm')} See the escalation matrix</a></div>
    </section>

    <section class="callout callout--info welcome-sec">${icon('info')}<div><p><strong>About the content.</strong> Lessons teach general U.S. rules and good practice for fleet work. Companies, people and sample documents are fictional. Your company's own policies, permissions and approval limits always come first.</p></div></section>

    <section class="welcome-end welcome-sec">
      <h2>Your first call is the hardest. Practise it here.</h2>
      <p>Start with the free lesson, or open the app and pick your department.</p>
      <div class="welcome-hero__cta"><a class="btn btn--primary btn--lg" href="${demoHref}">${icon('play')} Start the free lesson</a><a class="btn btn--lg" href="#/dashboard">${icon('grid')} Open the app</a></div>
    </section>

    <footer class="welcome-footer" aria-label="Site footer">
      <div class="welcome-footer__top">
        <div class="welcome-footer__brand">
          <a href="#/welcome" class="brand" aria-label="Trucking Academy"><span class="brand__mark" aria-hidden="true"><svg viewBox="0 0 32 32"><defs><linearGradient id="bsf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2d6c9d"/><stop offset="1" stop-color="#1a4670"/></linearGradient></defs><rect class="brand__bg" width="32" height="32" rx="7" style="fill:url(#bsf)"/><path class="brand__s" d="M11.5 5.25 24.5 5.25 24.5 9.75 19 9.75 19 23.5 15.75 26.75 13 26.75 13 9.75 7.5 9.75Z"/></svg></span><span class="brand__text"><strong>Trucking Academy</strong><small>Fleet Operations Training</small></span></a>
          <p>Be ready for the call before it comes. Fleet operations training, from your first night shift to team lead.</p>
          <a class="btn btn--primary btn--sm" href="${demoHref}">${icon('play', 'icon--sm')} Start the free lesson</a>
        </div>
        <nav class="welcome-footer__nav" aria-label="Footer">${[
          ['Learn', [['#/curriculum', 'All departments'], [demoHref, 'Free first lesson'], ['#/glossary', 'Glossary'], ['#/library', 'Equipment library'], ['#/software', 'Software &amp; platforms']]],
          ['Practise', [['#/calldesk', 'Call Desk'], ['#/scenarios', 'Scenario simulator'], ['#/drill', 'Daily drill'], ['#/tools', 'Desk tools'], ['#/flashcards', 'Flashcards']]],
          ['For teams', [['#/trainer', 'Trainer groups'], ['#/escalations', 'Escalation matrix'], ['#/verify', 'Verify a certificate'], ['#/reference', 'Quick reference']]],
          ['About', [['#/contact', 'Contact'], ['#/privacy', 'Privacy'], ['#/terms', 'Terms of use'], ['#/dashboard', 'Open the app'], ['#/profile', 'Your profile']]]
        ].map(([h, links]) => `<div><h2>${h}</h2><ul>${links.map(([href, t]) => `<li><a href="${href}">${t}</a></li>`).join('')}</ul></div>`).join('')}</nav>
      </div>
      <div class="welcome-footer__bottom">
        <p>© ${new Date().getFullYear()} Trucking Academy. Training material only: companies and people in lessons are fictional, U.S. rules are summarised from 49 CFR, and your company's procedures come first.${typeof CALLDESK_VOICE_NOTE !== 'undefined' ? ' ' + esc(CALLDESK_VOICE_NOTE) : ''}</p>
        <button type="button" class="btn btn--ghost btn--sm" data-welcome-top>${icon('chev-u', 'icon--sm')} Back to top</button>
      </div>
    </footer>
  </div>`;
  return {
    html, title: 'Welcome', nav: 'welcome', bottom: 'dashboard', landing: true,
    after(view) {
      const top = $('[data-welcome-top]', view); if (top) top.addEventListener('click', () => { (view.firstElementChild || view).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
      $$('[data-welcome-scroll]', view).forEach((b) => b.addEventListener('click', (e) => {
        e.preventDefault();
        const el = document.getElementById(b.dataset.welcomeScroll);
        if (el) { el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); el.focus({ preventScroll: true }); }
      }));
    }
  };
}
