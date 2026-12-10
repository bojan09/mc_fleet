/* ===========================================================================
   SIMULATION — "Your first call" (Maintenance & Safety After-Hours).
   A branching phone call: each step offers one best move and one or two
   tempting ones. A tempting move shows what it would cause, then the learner
   tries again, so the call always ends complete and the learner sees every
   consequence they chose. The score counts steps answered right first time.
   The case note at the end is built from the facts gathered on the call.
   Rules cited (same wording as the Safety and After-Hours lessons):
   49 CFR 396.7 (unsafe operation forbidden), 392.22 (hazard flashers at once,
   warning devices within 10 minutes). The $500 limit belongs to the fictional
   practice company: real limits come from each company's procedure.
   Units, people, vendors and the company are fictional.
   =========================================================================== */
const FIRSTCALL = {
  steps: [
    {
      skill: 'Danger and place first', time: '23:40', say: 'Hi, this is T-1918. I heard a loud bang and the trailer started pulling right. I\'ve pulled over.',
      ask: 'What do you say first?',
      choices: [
        { t: 'Are you hurt, and where exactly are you stopped: shoulder, ramp or a parking lot?', best: true, fb: 'People first, then place. A truck on a highway shoulder at night is a danger in itself, so where it stopped matters as much as what broke.' },
        { t: 'Which tire is it? I\'ll find you a shop.', fb: 'Too soon. You don\'t know yet whether the driver is hurt or standing next to live traffic. The repair can wait a minute; the danger can\'t.' },
        { t: 'Can you take it slowly to the next exit?', fb: 'A truck in a condition likely to cause a crash or a breakdown must not be driven (49 CFR 396.7). A blown tire can damage the wheel, brake lines or fuel tank. Never be the person who tells a driver to keep going on an unknown problem.' }
      ],
      reply: 'I\'m OK, not hurt. I\'m on the right shoulder. Traffic is flying past.', note: 'Driver unhurt. Stopped on the right shoulder.'
    },
    {
      skill: 'Protect the stopped truck', time: '23:41', ask: 'The truck is on a live shoulder in the dark. What now?',
      choices: [
        { t: 'Hazard flashers on, and put your warning triangles out now. Stay off the traffic side.', best: true, fb: 'Federal rules require hazard flashers at once and warning devices within 10 minutes for a truck stopped on a shoulder (49 CFR 392.22). A shaken driver can forget; saying it out loud helps.' },
        { t: 'Go and look at the tire, then tell me the size.', fb: 'That sends the driver to walk beside traffic before anything warns the drivers coming up behind. Flashers and triangles first, then the tire.' },
        { t: 'Stay in the cab and wait for road service.', fb: 'Waiting may be right, but the truck is still unmarked in the dark. Flashers and triangles come first. Where the driver waits after that is set by your procedure.' }
      ],
      reply: 'Flashers on, triangles out. I\'m somewhere past the big truck stop, going west.', note: 'Flashers on, triangles out.'
    },
    {
      skill: 'Get an exact location', time: '23:44', ask: 'Road service will need to find the truck. You say:',
      choices: [
        { t: 'Can you read me the nearest mile marker, or share your location in the app?', best: true, fb: 'Road, direction and mile marker (or GPS) is the minimum a road-service tech needs to find a truck in the dark. "Past the truck stop" could be any of 20 miles.' },
        { t: 'That\'s fine. I\'ll tell road service "past the truck stop, westbound".', fb: 'Road service would search the wrong stretch while the driver waits on the shoulder. A vague location is one of the commonest reasons help arrives late at night.' }
      ],
      reply: 'Mile marker 212, I-80 westbound. I\'ve sent it in the app too.', note: 'Location: I-80 westbound, mile marker 212 (also sent by the driver in the app).'
    },
    {
      skill: 'Get the truck and load facts', time: '23:46', ask: 'You know the driver is safe and where the truck is. Next:',
      choices: [
        { t: 'Which tire, on which axle and side? Is the wheel damaged? Any smoke, smell or leaks? Are you loaded?', best: true, fb: 'These are the facts a road-service tech needs to bring the right tire and tools, and the facts the day team will need in the morning. Ask them once, in one call.' },
        { t: 'It\'s just a tire. Can you change it yourself so you can get going?', fb: 'Changing a truck tire on a highway shoulder at night is dangerous work that needs a jack, tools and a spare the driver may not have. Whether drivers may do it is set by your procedure, not decided as a quick favour.' }
      ],
      reply: 'Trailer TR-5520, right side, rear axle, outside tire is shredded. The wheel looks OK. No smoke, no smell. I\'m loaded with paper, about 38,000 pounds. Delivery is at 07:00.', note: 'Trailer TR-5520: right side, rear axle, outer tire shredded. Wheel looks undamaged. No smoke, smell or leaks. Loaded (paper, about 38,000 lb), delivery due 07:00.'
    },
    {
      skill: 'Stay inside your spending limit', time: '23:52', context: 'You call a road-service vendor from the company list. The quote is $640 for the call-out and a new tire, arriving in about 75 minutes. In this practice company, you may approve up to $500 on your own.',
      ask: 'What do you do with the quote?',
      choices: [
        { t: 'Call the on-call manager with the quote, the arrival time and the facts, then confirm with the vendor.', best: true, fb: '$640 is over your limit, so the decision goes up. Bring everything the manager needs to say yes in one minute: what broke, where, the price and the arrival time.' },
        { t: 'Approve it. It\'s only $140 over and the driver is waiting.', fb: 'Spending limits exist so someone accountable signs off on money. "Only a little over, just this once" becomes a habit, and it is a common way coordinators lose trust. A one-minute call keeps you inside your authority.' },
        { t: 'Leave the approval until the office opens at 07:00.', fb: 'That leaves a loaded truck on a dark shoulder for seven hours and misses the delivery. Waiting is a decision too: when something is above your limit, escalate it now.' }
      ],
      reply: 'The manager approves at 23:58. You confirm with the vendor: arrival around 01:05. The driver asks: "OK, so what happens now? I\'ve got about 3 hours of driving left."', note: 'Road service: vendor from the company list, quote $640, arrival about 01:05. Over the $500 limit: on-call manager approved at 23:58. Driver has about 3 hours of driving left.'
    },
    {
      skill: 'End with a plan and a check-in', time: '23:59', ask: 'Before you hang up:',
      choices: [
        { t: 'Road service arrives around 01:05. Stay clear of traffic, call me if anything changes, and I\'ll call you at 01:15. I\'ll tell dispatch the delivery may be late.', best: true, fb: 'The driver knows what happens next and when you will call. Dispatch hears about a late delivery before the customer does. The hours left are in your note, because a long repair can run into the driving limits, and that decision belongs to dispatch or the safety team.' },
        { t: 'Road service is coming. Once it\'s fixed, make the 07:00 delivery whatever it takes.', fb: '"Whatever it takes" is pressure to rush or to drive past the hours limits. Managing the delivery time is dispatch\'s job, not the driver\'s to beat.' },
        { t: 'OK, help is coming. Bye.', fb: 'The driver is left alone on a shoulder with no plan and no check-in time. And you would write the note later from memory, which is how details go missing.' }
      ],
      reply: 'Got it, thanks. Talk at 01:15.', note: 'Driver told: arrival about 01:05, stay clear of traffic, call back if anything changes. Check-in call set for 01:15. Dispatch told the 07:00 delivery may be late.'
    }
  ]
};

SIMS['sim:firstcall'] = (el) => {
  const S = FIRSTCALL.steps;
  el.innerHTML = `<div class="sim fc">
    <div class="sim__head"><span class="sim__tag">${icon('phone', 'icon--sm')} Practice</span><h3>Your first call</h3></div>
    <div class="sim__brief"><p><strong>Tuesday, 23:40.</strong> You are the night coordinator for a practice trucking company. Your phone rings. Choose what you say at each step. If you pick something that would go wrong, you'll see what it would cause and can choose again.</p></div>
    ${simLabel('Fictional company, driver and vendor.')}
    <div class="dialog fc__log" role="log" aria-label="The call so far" data-fc-log></div>
    <div data-fc-stage></div>
  </div>`;
  const log = $('[data-fc-log]', el); const stage = $('[data-fc-stage]', el);
  let i; let firstTry; let missed; let notes;
  const bubble = (who, text, k) => log.insertAdjacentHTML('beforeend', `<div class="bubble bubble--${k}">${k !== 'note' ? `<span class="bubble__who">${esc(who)}</span>` : ''}${inline(text)}</div>`);
  const step = () => {
    const s = S[i];
    if (s.say) bubble(`Driver · T-1918 · ${s.time}`, s.say, 'them');
    if (s.context) bubble('', s.context, 'note');
    stage.innerHTML = `<div class="fc__step"><span class="eyebrow">Step ${i + 1} of ${S.length} · ${s.time}</span><p class="fc__ask"><strong>${esc(s.ask)}</strong></p>
      <div class="fc__choices">${shuffle(s.choices.map((c, k) => k)).map((k) => `<button type="button" class="btn btn--outline fc__choice" data-k="${k}">${esc(s.choices[k].t)}</button>`).join('')}</div>
      <div class="fc__fb" aria-live="polite" data-fc-fb></div></div>`;
    let tried = false;
    $$('[data-k]', stage).forEach((b) => b.addEventListener('click', () => {
      const c = s.choices[+b.dataset.k]; const fb = $('[data-fc-fb]', stage);
      if (!c.best) {
        if (!tried) missed.push(i);
        tried = true; b.disabled = true; b.classList.add('is-wrong');
        fb.innerHTML = `<ul class="sim-fbs">${simFb(false, 'What this would cause', c.fb + ' Choose again.')}</ul>`;
        return;
      }
      if (!tried) firstTry++;
      bubble('You', c.t, 'me');
      notes.push(s.note);
      const doneFb = `<ul class="sim-fbs">${simFb(true, tried ? 'That\'s the move' : 'Right first time', c.fb)}</ul>`;
      if (s.reply) bubble(i === 4 ? 'Update' : `Driver · T-1918`, s.reply, i === 4 ? 'note' : 'them');
      i++;
      if (i < S.length) { step(); $('[data-fc-fb]', stage).innerHTML = doneFb; $('.fc__choice', stage).focus({ preventScroll: true }); }
      else finish(doneFb);
    }));
  };
  const finish = (lastFb) => {
    const ok = firstTry === S.length;
    stage.innerHTML = `${lastFb}<div class="sim-result ${ok ? 'is-ok' : ''}" role="status"><strong>${firstTry}/${S.length} right first time</strong>
      <p class="small">${ok ? 'A complete, calm call: the driver is safe, help is coming, money went to the right person and everyone knows what happens next.' : firstTry >= 4 ? 'A good call. Look again at the steps you had to retry: they are the habits to build in your first weeks.' : 'The call ended well because you corrected course. Run it again until each step comes first time; that is what makes real calls feel calm.'}</p>
      ${missed.length ? `<p class="small"><strong>Steps to practise:</strong> ${missed.map((m) => esc(S[m].skill)).join(' · ')}</p>` : ''}</div>
      <div class="msg msg--note msg--good fc__note"><div class="msg__head">${icon('file')}<strong>Your case note, built from the call</strong></div><div class="msg__body">${esc(['23:40  T-1918 / TR-5520. Driver reported a loud bang and the trailer pulling right.', ...notes.map((n) => '- ' + n), 'Next: check-in at 01:15, confirm the repair is done, update dispatch, add to the morning handover.'].join('\n'))}</div></div>
      <p class="small muted">A note like this lets the day team carry on without calling anyone. The Desk Tools call-intake form builds the same kind of note on a real shift.</p>
      <button type="button" class="btn btn--outline btn--sm" data-fc-again>${icon('rotate', 'icon--sm')} Take the call again</button>`;
    $('[data-fc-again]', stage).addEventListener('click', start);
    state.exercises['sim:firstcall'] = 1; save(); checkAchievements();
  };
  const start = () => { i = 0; firstTry = 0; missed = []; notes = []; log.innerHTML = ''; step(); };
  start();
};

SIM_LIST.push(['sim:firstcall', 'Your first call', 'Night desk: a breakdown call, start to finish', { href: '#/lesson/msah/m1/l1', name: 'What a Night Coordinator Does' }, 'msah']);
