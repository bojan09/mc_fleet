/* ===========================================================================
   BEFORE / AFTER CHECKS — #/pretest/<track> and #/posttest/<track>
   Eight new questions per maintenance track, aligned to the track outcomes
   and not used anywhere else, so the "after" score measures learning rather
   than memory of a lesson check. The same eight are used before and after
   (options shuffled). The "before" check shows only the score, so it doesn't
   teach the answers; the "after" check shows the answers and the change.
   Results: state.prepost[track] = { pre: {score, total, at}, post: {...} };
   each answer is also recorded as an attempt (context "pre" / "post").
   =========================================================================== */
// Rewritten to the question standard in the README (Writing questions): wrong options are real mistakes,
// options are close in length, no answer cues. Nobody had taken a before/after check when they changed.
const PREPOST_SINCE = '2026-12-07T08:30:00Z';
const PREPOST = {
  beginner: [
    { t: 'mc', q: 'A driver calls: "Truck\'s making a weird noise. I\'m still rolling." What do you establish first?', o: ['Unit, location, and whether it is safe to keep going', 'Noise type, when it started, and whether it is worse', 'Unit, location, and the nearest shop on their route', 'Noise type and whether any warning lamps are on'], a: 0, e: 'Unit, location and safety come first. Noise details and lamps come next; a shop only once you know the urgency.' },
    { t: 'mc', q: 'T-114\'s driver, pulling TR-532, says the trailer\'s left marker lights are out. The tractor\'s lights all work. Which unit gets the case?', o: ['TR-532, under its own unit number', 'T-114, since it powers the trailer lights', 'Both units, under one shared case number', 'T-114 first, moved to TR-532 if needed'], a: 0, e: 'Tractor and trailer have separate records. The defect is on the trailer, so the case is too.' },
    { t: 'mc', q: 'Which report means the truck should stop safely now?', o: ['Low-air warning and a steady hiss near the trailer', 'Amber check-engine lamp, power and temp normal', 'Low DEF warning, truck still driving normally', 'Trailer door seal torn, doors latch and lock fine'], a: 0, e: 'A low-air warning with a hiss is brake-system air loss. The others can be scheduled or fixed at the next stop.' },
    { t: 'mc', q: 'A post-trip DVIR lists a cracked mirror. What must happen before the truck is dispatched again?', o: ['It is repaired, or certified as not needing repair', 'The next driver checks it and decides at pre-trip', 'Dispatch notes it on the load so the driver knows', 'It is booked for the next PM, since it is not brakes'], a: 0, e: 'A reported defect is repaired or certified as not needing repair before the vehicle runs again (49 CFR 396.11). Leaving it to the next driver, a note on the load or the next PM all let the truck run with a reported defect.' },
    { t: 'mc', q: 'Which update helps dispatch most?', o: ['"T-120 at shop: alternator, ETR 15:00, next update 13:00"', '"T-120 at shop: alternator, ETR 15:00, I\'ll keep you posted"', '"T-120 at shop: alternator, should be done this afternoon"', '"T-120 at shop: diagnosis pending, next update when I hear"'], a: 0, e: 'Unit, cause, ETR and a specific next-update time let dispatch plan. Each other version drops one of them.' },
    { t: 'mc', q: 'Which note belongs in the case record?', o: ['"08:40 driver reports coolant leak, T-114, I-40 mile 142"', '"08:40 driver says T-114\'s water pump has failed again"', '"Morning: T-114 coolant leak, driver on I-40 somewhere"', '"08:40 T-114 coolant leak, same old problem as before"'], a: 0, e: 'Records are factual: time, unit, what was reported and exactly where. A driver\'s diagnosis is an opinion, not a fact. Writing "water pump has failed" records the driver\'s guess as fact, "morning" has no time, and "same old problem" is an opinion.' },
    { t: 'mc', q: 'A steer tire and a drive tire each measure 3/32 in. Which meet the U.S. minimum?', o: ['The drive only; steers need at least 4/32', 'Both; the minimum is 2/32 on every tire', 'Neither; the minimum is 4/32 on every tire', 'The steer only; drives need at least 4/32'], a: 0, e: 'Under 49 CFR 393.75, steer tires need at least 4/32 in of tread and other positions need 2/32 in. At 3/32 in, the drive tire passes and the steer tire fails. The trap is using one minimum for every position.' },
    { t: 'mc', q: 'The shop calls: "T-126 is done." What comes before closing the case?', o: ['Confirm with the driver the problem is gone, then document', 'Close it now, since the shop\'s RO confirms the repair', 'Wait for the invoice, then close once it has been paid', 'Ask dispatch to confirm the truck has left the shop'], a: 0, e: 'Confirm the fix with the driver, then document and close. Leaving the shop doesn\'t prove the complaint is resolved. The RO, the invoice or the truck leaving the shop show work was done, not that the complaint is gone.' }
  ],
  advanced: [
    { t: 'mc', q: 'PM-A is due every 25,000 mi or 90 days, whichever comes first. T-140 has run 9,000 mi in 85 days. When is PM-A due?', o: ['In 5 days, at 90 days', 'In 16,000 mi, at 25,000', 'When both limits are hit', 'At the annual inspection'], a: 0, e: '"Whichever comes first" means the PM is due at the first limit reached. At 85 of 90 days, the time limit arrives in 5 days, long before the remaining 16,000 miles. Waiting for both limits misses the PM. The annual inspection is a separate requirement, not this PM\'s due point.' },
    { t: 'mc', q: 'A coolant temperature fault shows FMI 0. What does that suggest?', o: ['The temperature really is above normal', 'The sensor wiring is shorted to ground', 'The sensor signal is missing entirely', 'The code is stored from a past repair'], a: 0, e: 'FMI 0: data valid but above the normal range. The condition is real, so treat it as overheating. A shorted sensor or a missing signal gets a different FMI, and FMI doesn\'t mark a code as stored from the past.' },
    { t: 'mc', q: 'An estimate is $3,900, your approval limit is $2,500, and the truck is down. You:', o: ['Send it to your manager now with a short summary', 'Approve it, since downtime costs more than the gap', 'Ask the shop to split it into two bills under $2,500', 'Approve $2,500 now and send the rest for approval'], a: 0, e: 'Route it within your authority, quickly, with the facts. Splitting bills or approvals dodges the limit. Approving it because downtime costs more, or approving $2,500 of it, is still spending past your limit.' },
    { t: 'mc', q: 'A reman starter costs $310 plus a $90 core charge. What is the final cost once the old starter is returned and accepted?', o: ['$310', '$400', '$220', '$490'], a: 0, e: 'You pay $310 plus a $90 core deposit = $400. When the old starter is returned and accepted, the $90 is refunded, so the final cost is $310. $400 forgets the refund, and $220 wrongly takes the core off the part price itself.' },
    { t: 'mc', q: 'Diagnosis is due by 11:00. Dispatch wants an ETR now. You say:', o: ['No ETR yet; diagnosis is due 11:00, I\'ll update you then', 'ETR 14:00 for now; I\'ll adjust it after the diagnosis', 'Should be ready today; I\'ll confirm it once I hear more', 'No ETR yet; I\'ll let you know as soon as it\'s repaired'], a: 0, e: 'Say what is known and when you will know more. A placeholder ETR gets planned around as if it were real. A hopeful "ready today" or "as soon as it\'s repaired" gives dispatch no time to plan around.' },
    { t: 'mc', q: 'A driver waited 3 hours at a shop after driving 6 hours. Is a 30-minute break still due before driving on?', o: ['No: the shop wait counts as the break', 'Yes, after 2 more hours of driving', 'Yes, before driving any further', 'Yes, unless the wait was logged off duty'], a: 0, e: 'No. Since 2020, any 30 straight minutes not driving counts as the break, on duty or off duty (49 CFR 395.3). The 3-hour wait at the shop already covers it, so the 8-hour driving count starts over.' },
    { t: 'mc', q: 'A unit cost $9,000 in maintenance over 75,000 miles. What is its cost per mile?', o: ['$0.12', '$0.08', '$0.83', '$1.20'], a: 0, e: 'Cost per mile = cost ÷ miles: $9,000 ÷ 75,000 = $0.12. The other answers come from slips: dividing the wrong way round or moving the decimal. Always put cost on top and check the answer is cents, not dollars.' },
    { t: 'mc', q: 'A water pump fails 6 months after a shop replaced it under a 12-month warranty. What first?', o: ['Call the shop that did it, with the RO and dates', 'Send it to the nearest shop, then file a claim', 'Buy a new pump now and claim the cost later', 'Send it to the dealer, since warranty is theirs'], a: 0, e: 'Start with the shop that did the work, before anyone else repairs it: another shop\'s repair can void the claim. Taking it to the nearest shop, buying a pump first or going to the dealer can all void the shop\'s warranty.' }
  ],
  expert: [
    { t: 'mc', q: 'T-120\'s alternator failed; belt checks were never on its PM checklist. Which is the root cause?', o: ['Belt checks missing from the PM list', 'The alternator stopped charging', 'The battery light came on at night', 'The truck would not restart at 06:00'], a: 0, e: 'A root cause explains why the failure happened and can be fixed in the process. The others are the failure and its symptoms.' },
    { t: 'mc', q: '50 units over 30 days had 1,800 downtime hours in total. What is fleet availability?', o: ['95%', '90%', '64%', '98%'], a: 0, e: 'Available hours = 50 units × 30 days × 24 h = 36,000 h. Minus 1,800 h down = 34,200 h. 34,200 ÷ 36,000 = 95%. 90% doubles the downtime by mistake. 64% and 98% don\'t come from these hours.' },
    { t: 'mc', q: 'A truck has its third DPF derate in 60 days. What is the best next step?', o: ['Root-cause diagnosis with the full repair history', 'Release it after a parked regen, like last time', 'Move it to a new shop for a fresh look at it', 'Replace the DPF now, since it keeps failing'], a: 0, e: 'Repeats need the history and a root cause, plus a warranty check. A new shop without the history starts from zero. Another parked regen or a new DPF repeats the same fix without asking why it keeps loading.' },
    { t: 'mc', q: 'Three calls at once: a driver stranded on a shoulder at −10°F, a reefer drifting slowly, a yard no-start. Who gets the first mobile truck?', o: ['The stranded driver on the shoulder', 'The reefer, before the cargo is lost', 'The yard no-start, since it is closest', 'Whoever called in first this morning'], a: 0, e: 'Life safety comes first: a driver stranded on a shoulder at −10°F is in danger from cold and traffic. Protect the reefer load at the same time by other means (another vendor, a transfer plan). A yard no-start is safe and can wait. Call order and distance don\'t set priority.' },
    { t: 'mc', q: 'What belongs in a leadership update during a disruption?', o: ['Units down, risks, actions, asks, next update', 'Every message received so far, in time order', 'Units fixed today and units still at the shop', 'Units down, vendor contacts and shop addresses'], a: 0, e: 'A leadership update should be ready for decisions: units down, risks, actions under way, what you need from them, and when the next update comes. A full message log or a list of shop addresses makes them dig for the point.' },
    { t: 'mc', q: 'Why must "repeat repair" have a written definition?', o: ['So the number means the same thing every month', 'So shops accept it as proof in warranty claims', 'So technicians can be ranked by comeback count', 'So fleet totals match the vendors\' own totals'], a: 0, e: 'If "repeat repair" can mean 30 days one month and 90 the next, the number changes because the definition changed, not the fleet. A written definition keeps the KPI comparable over time and between staff. Warranty proof, technician rankings and matching vendor totals aren\'t the reason for the definition.' },
    { t: 'mc', q: 'Vendor A is fastest but has a 12% comeback rate; Vendor B is slower with 2%. Why can B win on a scorecard?', o: ['Comebacks add downtime and repeat cost', 'B is cheaper per hour of shop labor', 'Speed doesn\'t count on a scorecard', 'B has more shop locations to use'], a: 0, e: 'A comeback is a second breakdown: another tow, another invoice and more downtime. At 12% comebacks, Vendor A\'s speed is lost on the repairs that fail again. Speed counts, but total downtime and repeat cost count more.' },
    { t: 'mc', q: 'How does a forecast differ from a budget?', o: ['It updates with actual results and known events', 'It is set at the start of the year and stays fixed', 'It copies last year\'s spend, adjusted for prices', 'It covers parts, while the budget covers labor'], a: 0, e: 'A budget is set at the start of the year as the plan. A forecast updates it with actual results and known events, so it shows where the year will really end. A forecast isn\'t fixed, and it isn\'t just last year\'s spend copied over.' }
  ]
};
Object.values(PREPOST).forEach((qs) => qs.forEach((q) => { q.since = PREPOST_SINCE; }));

function viewPrePost(kind, tid) {
  const t = TRACK_BY_ID[tid]; const qs = PREPOST[tid];
  if (!t || !qs || !['pre', 'post'].includes(kind)) return viewNotFound();
  const prev = (state.prepost[tid] || {})[kind];
  const pre = (state.prepost[tid] || {}).pre;
  const order = qs.map((q) => shuffle(q.o.map((_, i) => i)));
  const html = `<div class="page page--narrow pp">
    ${pageHead({ eyebrow: `${icon(t.icon, 'icon--sm')} ${esc(t.level)} track`, title: kind === 'pre' ? 'Before you start' : 'After the track', text: kind === 'pre'
      ? `Eight questions, about 5 minutes. It isn't graded and doesn't affect anything: it shows where you start, so you can see what you learn. Answer what you can; guessing is fine.`
      : `The same eight questions as the before check. Your result shows how much you have learned${pre ? `, compared with your before score of ${pre.score}/${pre.total}` : ''}.` })}
    ${prev ? `<p class="callout callout--info small" role="note"><span class="callout__icon">${icon('info')}</span><span>You took this ${kind === 'pre' ? 'before check' : 'after check'} on ${new Date(prev.at).toLocaleDateString()} and scored ${prev.score}/${prev.total}. Taking it again ${kind === 'pre' ? 'won\'t change your before score.' : 'replaces your after score.'}</span></p>` : ''}
    <form class="pp-form" novalidate>
      ${qs.map((q, i) => `<div class="q card card--pad" data-qi="${i}">${questionHTML(q, `pp-${tid}-${i}`, order[i])}</div>`).join('')}
      <div class="q__actions"><button type="submit" class="btn btn--primary">${icon('check')} ${kind === 'pre' ? 'See my starting score' : 'See my result'}</button><span class="small muted" data-pp-status role="status"></span></div>
    </form>
    <div data-pp-result aria-live="polite"></div>
  </div>`;
  return {
    html, title: `${kind === 'pre' ? 'Before' : 'After'} check · ${t.level}`, nav: `track-${t.id}`, bottom: 'curriculum',
    crumbs: [['Curriculum', '#/curriculum'], [t.level, `#/track/${t.id}`], [kind === 'pre' ? 'Before check' : 'After check']],
    after: (v) => {
      const form = $('.pp-form', v);
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const qels = $$('.q', form);
        if (qels.some((el) => !$('input:checked', el))) { $('[data-pp-status]', v).textContent = 'Answer every question first. Guessing is fine.'; return; }
        let ok = 0;
        qels.forEach((el, i) => {
          const q = qs[i]; const sel = $('input:checked', el); const chosen = +sel.value; const good = chosen === q.a; if (good) ok++;
          recordAttempt(`pp.${tid}#${i}`, chosen, good, null, kind); // answers are submitted together: no per-question time
          $$('input', el).forEach((x) => { x.disabled = true; });
          if (kind === 'post') $$('.opt', el).forEach((o) => { const oi = +o.dataset.oi; if (oi === q.a) o.classList.add('is-correct'); else if (oi === chosen) o.classList.add('is-wrong'); });
        });
        const res = { score: ok, total: qs.length, at: Date.now() };
        state.prepost[tid] = Object.assign({}, state.prepost[tid]);
        if (kind === 'post' || !state.prepost[tid].pre) state.prepost[tid][kind] = res;
        touch('pp:' + tid); save();
        $('.q__actions', form).remove();
        const gain = kind === 'post' && pre ? ok - pre.score : null;
        $('[data-pp-result]', v).innerHTML = `<div class="card card--pad pp-result mt-4"><h2>${ok}/${qs.length}</h2>
          <p>${kind === 'pre' ? 'That is your starting point. Work through the track, then take the after check to see the difference.' : gain == null ? 'Take the before check next time you start a track, to see the change.' : gain > 0 ? `Up ${gain} from your before score of ${pre.score}/${pre.total}.` : gain === 0 ? `The same as your before score. Review the lessons on the questions you missed.` : `Down ${-gain} from your before score. Review the lessons on the questions you missed.`}</p>
          <div class="row row--wrap mt-3"><a class="btn btn--primary" href="#/track/${t.id}">Back to the ${esc(t.level)} track</a></div></div>`;
      });
    }
  };
}
/* Card on each track page that has a before/after check. */
function prePostCardHTML(t) {
  if (!PREPOST[t.id]) return '';
  const r = state.prepost[t.id] || {};
  const cell = (kind, label) => { const x = r[kind]; return `<a class="pp-card__cell ${x ? 'is-done' : ''}" href="#/${kind}test/${t.id}"><span class="small muted">${label}</span><strong>${x ? `${x.score}/${x.total}` : 'Start'}</strong></a>`; };
  const gain = r.pre && r.post ? r.post.score - r.pre.score : null;
  return `<section class="card card--pad mb-6 pp-card"><div class="grow"><span class="eyebrow">Before and after check · 8 questions · ~5 min</span>
      <p class="small mt-2">Take it before you start and again when you finish, to see what you learned${gain != null ? `: <strong>${gain >= 0 ? '+' : ''}${gain}</strong> so far` : ''}.</p></div>
    <div class="pp-card__cells">${cell('pre', 'Before')}${cell('post', 'After')}</div></section>`;
}
