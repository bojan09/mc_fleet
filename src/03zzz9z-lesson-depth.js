/* ===========================================================================
   LESSON DEPTH — the thinnest lessons outside M&S After-Hours, made deeper
   tools/depth-audit.mjs ranked every lesson by words taught, exercises,
   checks and worked examples. The weakest twelve get, here: worked calls
   and before/after comparisons, three or four practice exercises, more
   knowledge checks, and more takeaways, tips and mistakes.
   Existing text and questions are kept in place (new questions are added at
   the end), so question ids, progress and review lists stay as they are.
   Companies, people, units and numbers are invented for training.
   =========================================================================== */
const LESSON_DEPTH_SINCE = '2026-12-10T21:00:00Z';
function deepen(key, { minutes, body = [], practiceTitle, practice = [], checks = [], takeaways = [], tips = [], mistakes = [] }) {
  const l = lessonAt(key);
  if (minutes) l.minutes = minutes;
  l.body.push(...body);
  if (practice.length) {
    l.practical = l.practical || { title: 'Practice', blocks: [] };
    if (practiceTitle && !l.practical.exercise) l.practical.title = practiceTitle; // an exercise title also names it on the Exercises page
    (l.practical.blocks = l.practical.blocks || []).push(...practice);
  }
  l.check.push(...checks.map((c) => Object.assign({ since: LESSON_DEPTH_SINCE }, c)));
  l.takeaways = [...(l.takeaways || []), ...takeaways];
  l.tips = [...(l.tips || []), ...tips];
  l.mistakes = [...(l.mistakes || []), ...mistakes];
}

/* ---------- Operations Advanced: Dispatch Metrics ---------- */
deepen('opsadvanced.m3.l1', {
  minutes: 20,
  body: [
    { h: 'One number, three questions' },
    `A metric on its own says little. Before acting on any number, ask three questions: **compared with what** (last month, the fleet average, the target)? **Over how long** (one bad week or a trend over eight)? **Split by what** (lane, customer, driver, day of the week)? The split usually shows the cause.`,
    { accordion: [
      { title: 'On-time is down', text: 'Split it by **cause**: plan (appointment too tight), breakdown, facility (dock delays), weather, driver. If most late stops share one customer or lane, it is a planning problem. If they share one tractor, talk to maintenance.' },
      { title: 'Empty mile % is up', text: 'Split it by **lane and day**. Empty miles usually cluster where trucks deliver and nothing reloads, often on Fridays when freight dries up. The fix is a backhaul customer, a triangle, or pricing the empty leg into the outbound rate.' },
      { title: 'Revenue per total mile is down', text: 'Check the two parts: **rate** (did the lanes or customers change?) and **empty miles** (more miles with no revenue). The same rate with more deadhead lowers revenue per total mile.' },
      { title: 'Revenue per truck is down', text: 'Check **utilization** first: trucks sitting without drivers, in the shop, or waiting for loads earn nothing. Downtime from repairs shows up here, which is why maintenance should see this number.' }
    ] },
    { h: 'Talking about the numbers' },
    `Metrics meetings go wrong when the numbers become a verdict on people. Compare these two ways of raising the same number with a dispatcher.`,
    { tabs: [
      { label: 'Blame', body: [
        { dialog: [['Manager', 'Your on-time is 84%. Everyone else is above 90. What is going on with your drivers?'], ['Dispatcher', 'My drivers are fine. I get the worst customers.'], ['Manager', 'Well, fix it.']] },
        { ul: ['No split, no cause, no plan.', 'The dispatcher defends instead of looking at the data.'] }
      ] },
      { label: 'Problem-solving', body: [
        { dialog: [['Manager', 'Your board\'s on-time is 84% against 91% for the fleet. 70% of your late stops are the two Memphis grocery receivers. What do you see on those?'], ['Dispatcher', 'They book us 06:00 appointments and the drivers lose an hour at the gate.'], ['Manager', 'So the plan, not the drivers. Let\'s move pickups earlier and ask the broker for 07:00 slots. We\'ll check again in three weeks.']] },
        { ul: ['Compared, split and specific.', 'Ends with an action and a date to check it.'] }
      ] }
    ] }
  ],
  practiceTitle: 'Calculate and diagnose',
  practice: [
    { h: '1. Work out the numbers' },
    { exercise: { type: 'extract', sourceLabel: 'Week 41, truck T-214', source: 'Loaded miles 2,100. Empty miles 300. Revenue $6,240. Stops 12, of which 9 on time.', fields: [
      { label: 'Total miles', accept: ['2400', '2,400'] },
      { label: 'Empty mile %', accept: ['12.5', '12.5%'] },
      { label: 'Revenue per total mile ($)', accept: ['2.60', '2.6', '$2.60'] },
      { label: 'On-time %', accept: ['75', '75%'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Total miles 2,100 + 300 = 2,400. Empty % = 300 ÷ 2,400 = 12.5%. Revenue per total mile = $6,240 ÷ 2,400 = $2.60. On-time = 9 ÷ 12 = 75%.' }] },
    { h: '2. What moves this number?' },
    { exercise: { type: 'classify', prompt: 'Which metric does each event hurt most directly?', categories: ['On-time', 'Empty mile %', 'Utilization'], items: [
      { text: 'A tractor sits three days waiting for a part', answer: 'Utilization', why: 'The truck is available on paper but not working.' },
      { text: 'Trucks deliver in Phoenix and run back to Dallas without a load', answer: 'Empty mile %', why: 'Miles with no freight.' },
      { text: 'A receiver keeps trucks at the gate for an hour before a 06:00 appointment', answer: 'On-time', why: 'Delays at the facility make stops late.' },
      { text: 'Three trucks have no driver this week', answer: 'Utilization', why: 'Trucks with no driver earn nothing.' },
      { text: 'Appointments booked with 45-minute buffers on a congested route', answer: 'On-time', why: 'The plan builds lateness in.' },
      { text: 'A truck repositions 250 miles empty to reach a well-paying load', answer: 'Empty mile %', why: 'Deadhead to reach freight.' }
    ] } },
    { h: '3. Read the split' },
    { exercise: { type: 'choose', prompt: 'On-time is 88% this month. Late stops by cause: plan 52%, facility 21%, breakdown 17%, weather 10%. Where do you start?', options: [
      { text: 'Review how appointments and transit times are planned', correct: true, why: 'Half of the late stops come from the plan. That is the biggest lever.' },
      { text: 'Talk to the drivers with the most late stops', correct: false, why: 'Driver is not even a listed cause. The plan is.' },
      { text: 'Ask maintenance to cut breakdowns', correct: false, why: 'Worth doing, but breakdowns are 17%. Start with the 52%.' },
      { text: 'Wait for a better month before acting', correct: false, why: 'A cause split this clear is a trend, not noise.' }
    ] } },
    { h: '4. Plan the review' },
    { exercise: { type: 'order', prompt: 'Put a weekly metrics review in a useful order.', items: ['Look at this week against the 8-week trend and the target', 'Split the worst metric by lane, customer, driver and cause', 'Agree one or two actions with an owner and a date', 'Check last week\'s actions: did the number move?'] } }
  ],
  checks: [
    { t: 'scenario', q: 'Empty mile % rose from 11% to 16% in a month. What is the most useful first step?', o: ['Split the empty miles by lane and day', 'Tell dispatchers to book fewer loads', 'Raise every rate to cover the gap', 'Wait to see if next month improves'], a: 0, e: 'Splitting by lane and day shows where trucks deliver and nothing reloads. Booking fewer loads makes it worse, raising every rate ignores the cause, and waiting lets a real trend run on.' },
    { t: 'scenario', q: 'Revenue per truck per week fell, but rates and empty miles are unchanged. What do you check next?', o: ['Utilization: trucks idle or in the shop', 'On-time, since late loads often pay less', 'Fuel surcharge tables on the main lanes', 'How many brokers the fleet works with'], a: 0, e: 'With the same rates and empty miles, revenue per truck falls when trucks work fewer days: repairs, no driver, or waiting for loads. That is utilization.' },
    { t: 'wwyd', q: 'One dispatcher\'s on-time is 84% against 91% for the fleet. In the weekly meeting you:', o: ['Show the split by customer and ask why', 'Ask why their drivers are late so often', 'Compare them to the best dispatcher by name', 'Leave it out to avoid an awkward talk'], a: 0, e: 'The split points to the cause, and asking what they see brings their knowledge in. Blaming drivers or ranking people makes them defend; skipping it lets the problem run.' }
  ],
  takeaways: ['Ask: compared with what, over how long, split by what?', 'The split by cause, lane or customer usually shows the fix.', 'End every metrics review with an action, an owner and a date.'],
  tips: ['Keep an 8-week trend next to every weekly number.', 'Start each review by checking whether last week\'s actions moved the number.'],
  mistakes: ['Acting on a whole-fleet number without splitting it.', 'Turning a metric into a verdict on a person.']
});

/* ---------- Operations Advanced: Broker and Customer Communication ---------- */
deepen('opsadvanced.m2.l2', {
  minutes: 18,
  body: [
    { h: 'The parts of a good update' },
    `Every exception update answers five things, in this order: **which load** (the broker's load number, not only yours), **what happened** (one plain sentence), **the new time** (an ETA, not "later"), **the plan or options** (what you will do, or a choice for them), and **when you will update again**.`,
    { compare: {
      yes: { title: 'Answers all five', items: ['"Load NFB-611204: tractor lost a fan belt at I-81 exit 150. Road service on site, repair ETA 15:30. New delivery ETA 21:00, appointment 18:00. Can the receiver take us at 21:00, or shall we book 06:00 tomorrow? Next update at 15:45."'] },
      no: { title: 'Leaves them guessing', items: ['"Truck had a problem, running late, will update."'] }
    } },
    { h: 'A call that keeps the customer' },
    `Bad news by phone works best when you lead with the facts and an option. Follow the call with a written summary so there is a record.`,
    { dialog: [
      ['You', 'Hi Dana, it\'s Sam at Ridgeline Freight about load NFB-611204 to Harrisonburg. The tractor lost a fan belt; road service is on it now. Delivery moves from 18:00 to about 21:00.'],
      ['Broker', 'The receiver closes at 20:00.'],
      ['You', 'Understood. Two options: I can book 06:00 tomorrow, or I have a second truck 40 miles away that can recover the load and deliver by 19:30. Which works for your customer?'],
      ['Broker', 'Let me check with them. Recovery sounds better.'],
      ['You', 'I\'ll hold the second truck for 20 minutes. I\'m emailing you this now so it\'s on the load.']
    ] },
    { callout: { kind: 'tip', title: 'Put it in writing', text: 'After any phone update, send a short email or app note with the same facts and times. Detention, TONU and claim disputes are settled with written records.' } }
  ],
  practiceTitle: 'Write and judge updates',
  practice: [
    { h: '1. Which update is ready to send?' },
    { exercise: { type: 'choose', prompt: 'The shipper loaded 3 hours late. Delivery is tomorrow 08:00. The driver has the hours to make it by 09:30. Which update do you send the broker?', options: [
      { text: '"Load 48213: shipper loaded 3 h late, departed 14:10. New ETA tomorrow 09:30 vs 08:00 appt. Can we move to 09:30? Next update 06:00."', correct: true, why: 'Load, cause, new time, a question they can answer, and the next update.' },
      { text: '"Shipper was slow, we\'ll try to make it."', correct: false, why: 'No load number, no ETA, no plan.' },
      { text: '"We may be late tomorrow, sorry for the trouble."', correct: false, why: 'An apology is not information. When? Why? What do you need?' },
      { text: 'Wait until the morning in case the driver makes up time', correct: false, why: 'At 06:00 the receiver may have no slots left. Tell them now.' }
    ] } },
    { h: '2. What belongs in the update?' },
    { exercise: { type: 'multi', prompt: 'A receiver counts 2 cartons short. What goes in your message to the broker? Select all that apply.', options: [
      { text: 'The load number', correct: true, why: 'So they find it at once.' },
      { text: 'The count: 18 of 20 cartons received', correct: true, why: 'Facts, exactly as counted.' },
      { text: 'That it is noted on the BOL, with photos attached', correct: true, why: 'Proof for the claim.' },
      { text: 'A question: how do they want the shortage handled?', correct: true, why: 'The broker or shipper decides disposition.' },
      { text: 'Your guess that the shipper miscounted', correct: false, why: 'A guess in writing can be used against you. State facts.' },
      { text: 'A demand that the broker pay for the shortage today', correct: false, why: 'Disposition comes first; demands harm the claim and the relationship.' }
    ] } },
    { h: '3. Put the call in order' },
    { exercise: { type: 'order', prompt: 'You must call a broker about a missed appointment. Put the call in order.', items: ['Give the load number and what happened in one sentence', 'Give the new ETA', 'Offer options: new slot, recovery truck', 'Agree the next update time', 'Send a written summary of the call'] } },
    { h: '4. Fix the message' },
    { msg: { kind: 'bad', title: 'Before', text: 'driver at receiver they say no appt' } },
    { exercise: { type: 'choose', prompt: 'Which rewrite is best?', options: [
      { text: '"Load 51877: driver checked in 07:50 at Acme DC for 08:00 appt (conf. #A-2291 on rate con). Receiver has no record. Can you confirm with them? Driver waiting at door 3."', correct: true, why: 'Facts, the confirmation number, and a clear ask.' },
      { text: '"Receiver messed up the appointment again."', correct: false, why: 'Blame without facts or a request.' },
      { text: '"Driver is at the receiver, there is an issue, please call."', correct: false, why: 'Which load? What issue? The broker has to chase you.' },
      { text: '"Send us a new appointment for tomorrow."', correct: false, why: 'Gives up on today without trying to fix the record.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Which order of details makes an exception update easiest to act on?', o: ['Load, what happened, new time, options, next update', 'Apology, cause, driver name, then the load number', 'Cause in detail, then the repair cost, then the ETA', 'New time only, since that is what the broker needs'], a: 0, e: 'Load first so they find it, then one line on what happened, the new time, options and when they\'ll hear next. A long cause, costs or a bare time leave them chasing you.' },
    { t: 'wwyd', q: 'You gave a broker a delay update by phone. Afterwards you:', o: ['Send a written summary to the load record', 'Ask the driver to text the broker the same news', 'Note it in your own notebook for reference', 'Write it up once the load has delivered'], a: 0, e: 'A written summary is the record that settles later disputes about detention or claims. The driver\'s texts or your own notes are not the load record, and waiting loses the timing.' },
    { t: 'scenario', q: 'A load will miss its appointment. A second truck nearby could recover it on time. How do you raise it?', o: ['Offer it as an option, with its delivery time', 'Send the second truck, then tell the broker', 'Keep it back unless the broker asks for it', 'Mention it only if the receiver refuses us'], a: 0, e: 'Offer it as an option with a time so the broker and customer can choose. Acting first can create extra costs or confusion, and keeping it back wastes the chance to save the appointment.' }
  ],
  takeaways: ['Every update: load, what happened, new time, options, next update.', 'Bad news with an option keeps customers.', 'Confirm phone calls in writing.'],
  tips: ['Use the broker\'s load number first, then yours.', 'Save message templates for breakdowns, shortages and missed appointments.'],
  mistakes: ['Putting guesses or blame in writing.', 'Waiting to be sure before telling the broker.']
});

/* ---------- Operations Advanced: Detention, Layovers and Accessorials ---------- */
deepen('opsadvanced.m1.l2', {
  minutes: 19,
  body: [
    { h: 'Working the clock' },
    `Detention is won or lost during the wait, not at billing. A dispatcher who watches the clock sends the notice on time and gets the proof.`,
    { dialog: [
      ['Driver', 'Checked in at 08:00 at the DC. They say an hour, maybe two.'],
      ['You', 'Thanks. Free time on this rate con is 2 hours, so it starts at 10:00. Please write your check-in time on the BOL now, and ask them to sign your out-time when you leave.'],
      ['You (to broker, 09:40)', 'Load 72190: driver checked in 08:00 at Bellview DC for 08:00 appt, still waiting for a door. Free time ends 10:00; detention will apply per the rate con from then. Will update when unloading starts.'],
      ['Broker', 'Noted, thanks.'],
      ['Driver (12:55)', 'Empty, leaving now. They signed 12:50 out.']
    ] },
    `Billable time: 08:00 to 12:50 is 4 h 50 min. Minus 2 h free is 2 h 50 min. Under this rate con ($60/hr, 15-minute steps) that is 2.75 hours (rounded down to the last full 15 minutes) = **$165**. Rate cons differ on rounding: check yours.`,
    { h: 'Which accessorial is it?' },
    { accordion: [
      { title: 'Load cancelled after the truck was dispatched', text: '**TONU** (truck ordered, not used). Keep the dispatch time and the cancellation message.' },
      { title: 'Receiver can\'t unload today; driver must wait until tomorrow', text: '**Layover**. Usually needs approval from the broker or customer in advance.' },
      { title: 'Receiver requires a third-party crew to unload', text: '**Lumper**. Get the lumper receipt; the rate con says who pays and how it is reimbursed.' },
      { title: 'Shipper adds a second pickup on the way', text: '**Extra stop**. Agree the charge before the driver goes.' },
      { title: 'Driver must unload by hand', text: '**Driver assist / unload**, if the rate con allows it. Get a signed note.' }
    ] }
  ],
  practiceTitle: 'Bill what you earned',
  practice: [
    { h: '1. Name the charge' },
    { exercise: { type: 'classify', prompt: 'Which accessorial applies?', categories: ['Detention', 'TONU', 'Layover', 'Lumper'], items: [
      { text: 'Waited 3.5 hours past the 2-hour free time at the shipper', answer: 'Detention', why: 'Waiting past free time.' },
      { text: 'Broker cancels the load while the truck is 20 miles from the shipper', answer: 'TONU', why: 'Truck ordered, not used.' },
      { text: 'Receiver says come back tomorrow at 07:00', answer: 'Layover', why: 'The truck is held overnight.' },
      { text: 'A crew at the warehouse charges $250 to unload', answer: 'Lumper', why: 'A third-party unloading fee is a lumper charge.' },
      { text: 'Truck arrives and the shipper says the freight was sent with another carrier', answer: 'TONU', why: 'Dispatched truck, no load.' }
    ] } },
    { h: '2. Work it out' },
    { exercise: { type: 'extract', sourceLabel: 'Rate con and BOL', source: 'Rate con: detention $50/hr after 2 hours free, 15-minute increments, notice required. BOL: in 13:15, out 17:45. Broker notified at 15:00.', fields: [
      { label: 'Time at the dock (h:mm)', accept: ['4:30', '4h30', '4.5'] },
      { label: 'Billable hours (decimal)', accept: ['2.5', '2.50'] },
      { label: 'Detention ($)', accept: ['125', '$125', '125.00'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '13:15 to 17:45 is 4 h 30 min. Minus 2 h free = 2.5 h × $50 = $125. Notice at 15:00 was before free time ended at 15:15.' }] },
    { h: '3. What proof do you need?' },
    { exercise: { type: 'multi', prompt: 'You will bill detention for a long wait. What should you have? Select all that apply.', options: [
      { text: 'In and out times signed on the BOL, or a record the rate con accepts', correct: true, why: 'Signed times are the core proof of the wait.' },
      { text: 'Your written notice to the broker before free time ended', correct: true, why: 'Many rate cons require it.' },
      { text: 'The rate con terms: free time, rate and increments', correct: true, why: 'So the amount matches what was agreed.' },
      { text: 'The driver\'s opinion of the receiver', correct: false, why: 'Not proof of anything.' },
      { text: 'Telematics arrival and departure times, as backup', correct: true, why: 'Supports the claim if the broker accepts it.' },
      { text: 'The receiver\'s verbal promise to sign later', correct: false, why: 'A promise isn\'t proof until the times are signed.' }
    ] } },
    { h: '4. Fix the timing' },
    { exercise: { type: 'order', prompt: 'Put detention handling in order.', items: ['Read free time and notice terms on the rate con', 'Record check-in time when the driver arrives', 'Notify the broker in writing before free time ends', 'Get out-time signed when the driver leaves', 'Bill detention with the invoice'] } }
  ],
  checks: [
    { t: 'scenario', q: 'Checked in 07:30, out 11:15, 2 hours free, $60/hr in 15-minute steps. What is the detention?', o: ['$105', '$225', '$120', '$60'], a: 0, e: '07:30 to 11:15 is 3 h 45 min. Minus 2 h free is 1 h 45 min = 1.75 h × $60 = $105. $225 forgets the free time, $120 rounds up to 2 hours, and $60 counts only one hour.' },
    { t: 'scenario', q: 'The receiver can\'t unload today and tells the driver to return at 07:00 tomorrow. What do you ask the broker for?', o: ['Approval for layover', 'A TONU payment', 'A lumper receipt', 'A new rate con for a new load'], a: 0, e: 'A truck held overnight is a layover, and most rate cons need it approved in advance. TONU is for a cancelled load, a lumper is a third-party unloading crew, and it is still the same load.' },
    { t: 'wwyd', q: 'At 09:45 your driver is still waiting; free time ends at 10:00. You:', o: ['Send the broker a written notice now', 'Wait to see if they unload by 10:00', 'Tell the driver to leave and try later', 'Bill detention later without notice'], a: 0, e: 'Notice before free time ends protects the claim. Waiting risks missing the deadline, leaving the dock can lose the appointment, and billing without notice is often denied.' }
  ],
  takeaways: ['Detention is won during the wait: notice and signed times.', 'Name the charge: detention, TONU, layover, lumper, extra stop.', 'Check the rate con for free time, rate, steps and proof.'],
  tips: ['Set a reminder 20 minutes before free time ends on every long wait.', 'Ask drivers to write their check-in time on the BOL on arrival.'],
  mistakes: ['Counting from when the driver reached the door instead of check-in.', 'Billing accessorials weeks after the invoice.']
});

/* ---------- Operations Expert: Network and Lane Planning ---------- */
deepen('opsexpert.m1.l3', {
  minutes: 19,
  body: [
    { h: 'Reading a lane map' },
    `Start with a simple table: for each market, how many loads go **out** and how many come **in** each week. Where outbound is much higher than inbound, trucks pile up at the far end and come back empty. Where inbound is higher, you lack trucks to haul the freight out.`,
    { table: { head: ['Market', 'Loads out / week', 'Loads in / week', 'What it means'], rows: [
      ['Atlanta (home)', '40', '18', 'Trucks leave loaded but half come back empty'],
      ['Chicago', '12', '30', 'Trucks arrive full; few loads to bring them back'],
      ['Nashville', '10', '8', 'Fairly balanced'],
      ['Charlotte', '6', '14', 'More loads in than out']
    ] } },
    `Atlanta sends 40 loads out but only gets 18 back. The 22-load gap is empty miles home, mostly from Chicago. The fix is freight that leaves Chicago (or a market near it) toward Atlanta.`,
    { h: 'Ways to fix a weak lane' },
    { accordion: [
      { title: 'Find a customer in the weak direction', text: 'Sales targets shippers in Chicago with freight to the Southeast. Contract freight there is worth more than its rate suggests: it replaces empty miles.' },
      { title: 'Triangle through another market', text: 'Chicago → Nashville → Atlanta runs loaded on every leg if Nashville has freight to Atlanta.' },
      { title: 'Use brokers or the spot market', text: 'Good for filling gaps, but rates vary week to week.' },
      { title: 'Price the empty leg into the headhaul', text: 'If the return will be empty, the outbound rate must cover the round trip. Customers in strong outbound markets often accept this.' },
      { title: 'Reposition on purpose', text: 'Sometimes running empty to a strong market is cheaper than waiting. Decide it with the numbers, not by habit.' }
    ] },
    { callout: { kind: 'info', title: 'Home time is part of the network', text: 'A lane plan that keeps trucks loaded but keeps drivers out for three weeks will lose drivers. Plan loops that bring drivers through home on a known schedule.' } }
  ],
  practiceTitle: 'Plan the network',
  practice: [
    { h: '1. Find the gap' },
    { exercise: { type: 'choose', prompt: 'Using the lane table above, which market most needs a new customer shipping toward Atlanta?', options: [
      { text: 'Chicago: 30 loads in, only 12 out', correct: true, why: 'Trucks arrive full and have little to bring back.' },
      { text: 'Nashville: 10 out, 8 in', correct: false, why: 'Close to balanced, so it needs new freight less.' },
      { text: 'Atlanta: 40 out', correct: false, why: 'Atlanta has plenty of outbound freight already.' },
      { text: 'Charlotte: 6 out, 14 in', correct: false, why: 'A gap, but smaller than Chicago\'s.' }
    ] } },
    { h: '2. Name the term' },
    { exercise: { type: 'classify', prompt: 'Match each description to its term.', categories: ['Headhaul', 'Backhaul', 'Triangle'], items: [
      { text: 'Atlanta to Chicago, the busy outbound lane with better rates', answer: 'Headhaul', why: 'The strong direction with better rates is the headhaul.' },
      { text: 'Chicago back to Atlanta, with few loads', answer: 'Backhaul', why: 'The weak return direction.' },
      { text: 'Atlanta → Chicago → Nashville → Atlanta, loaded on every leg', answer: 'Triangle', why: 'A loop through a third market.' },
      { text: 'Phoenix back to Dallas, often empty', answer: 'Backhaul', why: 'The return leg with less freight.' }
    ] } },
    { h: '3. Choose the model' },
    { exercise: { type: 'choose', prompt: 'A fleet keeps losing drivers who want to be home every weekend. Freight is mostly within 400 miles of the terminal. Which change fits?', options: [
      { text: 'Build regional loops that return through the terminal by Friday', correct: true, why: 'Short lanes and a planned loop give predictable home time.' },
      { text: 'Move all trucks to long-haul to raise miles', correct: false, why: 'More miles, less home time: the opposite of what drivers want.' },
      { text: 'Book spot loads wherever rates are highest', correct: false, why: 'Spot freight takes trucks wherever it goes.' },
      { text: 'Add more trucks to the network', correct: false, why: 'More trucks don\'t change where they go.' }
    ] } },
    { h: '4. Plan the review' },
    { exercise: { type: 'order', prompt: 'Put a quarterly network review in order.', items: ['Tally loads in and out by market', 'Find markets with the biggest gaps', 'List options: customers, triangles, pricing, repositioning', 'Check driver home time on each option', 'Agree changes and re-check next quarter'] } }
  ],
  checks: [
    { t: 'scenario', q: 'A market sends out 12 loads a week and receives 30. What happens to your trucks there?', o: ['Many arrive full and leave empty', 'Many wait for drivers to arrive', 'Most leave loaded in both directions', 'Rates going in are lower than out'], a: 0, e: 'More loads in than out means trucks arrive full but find little to haul away, so many leave empty or reposition.' },
    { t: 'scenario', q: 'The return lane will almost certainly run empty. How should the outbound rate reflect it?', o: ['It should cover the round trip', 'It should match the spot rate that day', 'It should be lower to win more loads', 'It should match the backhaul rate'], a: 0, e: 'If the truck comes back empty, the outbound load pays for both legs. Matching spot, cutting the rate or pricing it like the backhaul loses money on every round trip.' },
    { t: 'wwyd', q: 'A new lane plan cuts empty miles 15% but keeps drivers out 3 weeks at a time. You:', o: ['Rework it so loops pass home on a schedule', 'Approve it, since empty miles cost money', 'Approve it and add a bonus for long trips', 'Drop the plan and keep the old network'], a: 0, e: 'A network that drivers quit doesn\'t save money. Rework the loops to bring drivers home predictably, keeping as much of the empty-mile gain as you can.' }
  ],
  takeaways: ['Tally loads in and out by market to find the gaps.', 'Fix weak lanes with customers, triangles, pricing or planned repositioning.', 'Plan home time into the network.'],
  tips: ['Give sales the list of weak-direction markets every quarter.', 'Test every lane plan against driver home time before approving it.'],
  mistakes: ['Pricing the headhaul as if the backhaul were loaded.', 'Fixing empty miles in a way that drivers quit over.']
});

/* ---------- After-Hours Expert: Coverage, Contact Lists and Fatigue ---------- */
deepen('afhexpert.m2.l1', {
  minutes: 18,
  body: [
    { h: 'How coverage fails' },
    `After-hours coverage rarely fails in a dramatic way. It fails on one small, untested detail, found at 02:00 by an agent with a stranded driver on the line.`,
    { accordion: [
      { title: 'The forwarded number', text: 'The desk number forwards to a mobile that was replaced last month. Calls ring out. **Prevent it:** test forwarding after any phone change and before every holiday.' },
      { title: 'The on-call leader on leave', text: 'The roster says Jordan is on call; Jordan is on a plane. **Prevent it:** check the roster against leave before weekends and holidays, and name a backup for every slot.' },
      { title: 'The vendor list from last year', text: 'The tire vendor on the list closed in the spring. **Prevent it:** review vendors monthly and after every bad experience, and remove the ones that failed.' },
      { title: 'The agent alone with no backup', text: 'The only agent is sick at 21:00 and nobody knows who covers. **Prevent it:** every closed hour has a named agent and a named backup who knows they are the backup.' }
    ] },
    { h: 'The Friday check, as a call' },
    `Testing a number means calling it, not reading it. A good test call is short and confirms three things: the right person answers, they know they are on call, and they have what they need.`,
    { dialog: [
      ['Leader', 'Hi Priya, it\'s Lee from the after-hours desk, a quick on-call test. You\'re maintenance on-call from 18:00 tonight to Monday 06:00, right?'],
      ['Priya', 'That\'s right.'],
      ['Leader', 'Great. Is this the number you\'ll answer all weekend, and do you have access to the vendor list and approval limits from home?'],
      ['Priya', 'Yes, and I\'m logged in on my laptop.'],
      ['Leader', 'Thanks. Your backup is Marco. I\'ll note the test at 15:10.']
    ] },
    { h: 'Fatigue on night shifts' },
    `Night agents make more mistakes in the small hours. Leaders reduce the risk by design, not by asking people to try harder.`,
    { compare: {
      yes: { title: 'Designed for the night', items: ['Breaks protected and covered', 'Handoff built during the night, case by case', 'Hard checks (approvals, amounts) done with a second look', 'Rotations that give recovery days'] },
      no: { title: 'Left to chance', items: ['Breaks skipped when it is busy', 'Handoff written at 05:55 from memory', 'Big decisions made alone at 04:00', 'Back-to-back night weeks with no recovery'] }
    } }
  ],
  practiceTitle: 'Run the checks',
  practice: [
    { h: '1. How often?' },
    { exercise: { type: 'classify', prompt: 'How often should each be checked?', categories: ['Before every weekend and holiday', 'Monthly', 'Quarterly'], items: [
      { text: 'The escalation chain: who is on call, in order', answer: 'Before every weekend and holiday', why: 'Rosters change every week.' },
      { text: 'Approved road service vendors by region', answer: 'Monthly', why: 'And after any bad experience.' },
      { text: 'Hotels and ride services near main lanes', answer: 'Quarterly', why: 'Changes slowly; check every few months.' },
      { text: 'Phone forwarding for the desk number', answer: 'Before every weekend and holiday', why: 'And after any phone change.' }
    ] } },
    { h: '2. Spot the gaps' },
    { msg: { kind: 'note', title: 'Thanksgiving roster (draft)', text: 'Wed night: agent A. Ruiz, backup —\nThu night: agent J. Park, backup A. Ruiz\nMaint. on-call Thu–Sun: T. Moss (on leave Thu–Fri per HR calendar)\nSafety on-call: S. Kim, number not tested since August' } },
    { exercise: { type: 'multi', prompt: 'Which problems must be fixed before the holiday? Select all that apply.', options: [
      { text: 'Wednesday night has no backup agent', correct: true, why: 'Every closed hour needs a named backup.' },
      { text: 'The maintenance on-call is on leave Thursday and Friday', correct: true, why: 'Find a replacement and update the chain.' },
      { text: 'The safety on-call number has not been tested since August', correct: true, why: 'Test it before the weekend.' },
      { text: 'J. Park and A. Ruiz both work in the same week', correct: false, why: 'Not a gap, as long as shifts allow rest.' },
      { text: 'Thursday night has a named backup agent', correct: false, why: 'A. Ruiz backs up Thursday, so that night is covered.' }
    ] } },
    { h: '3. Order the Friday check' },
    { exercise: { type: 'order', prompt: 'Put the pre-weekend check in order.', items: ['Compare the on-call roster with the leave calendar', 'Fill any gap with a named replacement or backup', 'Call each on-call number and confirm who answers', 'Test the desk phone forwarding', 'Update and share the escalation chain with the agents'] } },
    { h: '4. Plan for fatigue' },
    { exercise: { type: 'choose', prompt: 'Handoffs from the night desk often miss cases. Which change helps most?', options: [
      { text: 'Agents add each case to the handoff when they work it, not at the end', correct: true, why: 'Built during the night, when details are fresh.' },
      { text: 'Remind agents to concentrate harder at the end of the shift', correct: false, why: 'Fatigue isn\'t solved by asking people to try harder.' },
      { text: 'Move the handoff deadline to 05:00', correct: false, why: 'Still written from memory, just earlier.' },
      { text: 'Have the day team call every driver to check', correct: false, why: 'Expensive, and it hides the problem.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'The on-call roster for the long weekend names one maintenance leader with no backup. What is the risk?', o: ['One missed call leaves nobody to escalate to', 'The leader may approve too many repairs alone', 'Vendors may send invoices to the wrong person', 'Agents may escalate cases the leader can\'t fix'], a: 0, e: 'Without a backup, one missed call, flat battery or emergency leaves the agent with no decision-maker. Name a backup for every slot.' },
    { t: 'wwyd', q: 'Before a holiday you find the desk number forwards to a phone that was replaced. You:', o: ['Fix the forwarding and test it with a call', 'Email the team the new number to use now', 'Note it for the next quarterly phone review', 'Ask agents to check their phones more often'], a: 0, e: 'Fix it and test it with a real call. An email doesn\'t reach drivers who call the old number, and waiting leaves the holiday exposed.' },
    { t: 'scenario', q: 'What is the best way to reduce mistakes from fatigue on a night desk?', o: ['Design shifts: breaks, handoff as you go', 'Pay a bonus for error-free night shifts', 'Hire agents who say they prefer nights', 'Ask agents to double-check their own work'], a: 0, e: 'Fatigue is managed by design: protected breaks, work spread through the night, and second looks on big decisions. Bonuses and self-checks don\'t remove tiredness.' }
  ],
  takeaways: ['Coverage fails on small, untested details.', 'Test numbers by calling them; check rosters against leave.', 'Design night shifts for fatigue: breaks, handoff built as you go, second looks.'],
  tips: ['Keep a one-page Friday checklist and sign it off.', 'Log every test call with the time and who answered.'],
  mistakes: ['Trusting a contact list nobody has called.', 'Treating fatigue as a personal problem instead of a design problem.']
});

/* ---------- After-Hours Beginner: The Morning Handoff ---------- */
deepen('afterhours.m5.l2', {
  minutes: 17,
  body: [
    { h: 'One block, start to finish' },
    `A good block lets the day team act without calling you. Compare a weak and a strong block for the same case.`,
    { tabs: [
      { label: 'Weak', body: [
        { msg: { kind: 'bad', title: 'Handoff', text: 'T-118 mirror broken, need to get it fixed. Driver ok.' } },
        { ul: ['Where is the truck? Can it move?', 'Which shop, what price, who approves?', 'Who picks it up, and by when?'] }
      ] },
      { label: 'Strong', body: [
        { msg: { kind: 'good', title: 'Handoff', text: 'T-118 · Yard, Columbus · PARKED (can\'t dispatch until fixed)\nOvernight: driver reported cracked left mirror at 02:10 DVIR; photo in case.\nWaiting for: shop opening 07:00.\nNeeds EFS approval: Midway Truck Glass, mirror + install, est. $140.\nWho: Maintenance desk.\nDeadline: load 51990 picks up 11:00; dispatch aware.' } },
        { ul: ['Status first: the truck can\'t be dispatched.', 'Vendor, service and estimate for approval.', 'A role picks it up, and the deadline is clear.'] }
      ] }
    ] },
    { h: 'Talking it through' },
    `When a case is urgent, call the day lead as well as sending the written handoff. Keep the call short and point to the written record.`,
    { dialog: [
      ['You', 'Morning Chris, three cases in the handoff. One is urgent: TR-702, loaded frozen, reefer serviced at 01:30, holding 0°F, delivery 09:00. If it alarms again the load is at risk.'],
      ['Day lead', 'Who\'s watching it?'],
      ['You', 'Dispatch has the temp alerts. I\'ve put the reefer vendor\'s number and the service note in the case. The other two can wait for the shops to open.'],
      ['Day lead', 'Got it, I\'ll take TR-702.'],
      ['You', 'Thanks. I\'ll note in the case that you have it.']
    ] },
    { callout: { kind: 'info', title: 'Closed cases count too', text: 'End the handoff with one line per case closed overnight ("T-221 flat tire, repaired 03:40, invoice #8812, closed"). It stops the day team reopening or re-calling them.' } }
  ],
  practiceTitle: 'Build the handoff',
  practice: [
    { h: '1. Put the cases in order' },
    { exercise: { type: 'order', prompt: 'Order these cases for the morning handoff, most urgent first.', items: ['Loaded reefer, unit serviced overnight, delivery 09:00', 'Driver stranded at a hotel, needs a ride to the shop at 08:00', 'Cracked mirror, parked at the yard, needs EFS approval for $140', 'Cab heater weak, truck running, booked for PM next week'] } },
    { h: '2. What is missing?' },
    { msg: { kind: 'note', title: 'Handoff block', text: 'T-305 · Love\'s, exit 88 · Tire replaced 04:20 by roadside vendor, invoice to follow.\nWho: Maintenance.' } },
    { exercise: { type: 'multi', prompt: 'What does this block still need? Select all that apply.', options: [
      { text: 'Status now: can the truck move, and has it left?', correct: true, why: 'The day team needs to know where it stands.' },
      { text: 'Vendor name and the estimate or amount', correct: true, why: 'Needed to match the invoice and for approval.' },
      { text: 'Any deadline, such as the delivery time', correct: true, why: 'Tells them how fast to act.' },
      { text: 'The driver\'s home address', correct: false, why: 'Private and not needed.' },
      { text: 'Who approved the repair overnight', correct: true, why: 'So the invoice can be checked against the approval.' },
      { text: 'Every message with the driver, word for word', correct: false, why: 'A full transcript buries the key points; summarise.' }
    ] } },
    { h: '3. Write "who" the right way' },
    { exercise: { type: 'classify', prompt: 'Is each "who picks it up" line good or weak?', categories: ['Good', 'Weak'], items: [
      { text: 'Who: Maintenance desk', answer: 'Good', why: 'A team that is staffed in the morning.' },
      { text: 'Who: call Dave on his cell', answer: 'Weak', why: 'A personal phone; Dave may be off today.' },
      { text: 'Who: Dispatch (load 51990 owner)', answer: 'Good', why: 'A role, with the load it concerns.' },
      { text: 'Who: someone in the morning', answer: 'Weak', why: 'Nobody owns it, so it may get missed.' }
    ] } },
    { h: '4. Use Desk Tools' },
    `Open the [Message builder](#/desk) and choose **Morning handoff**. Fill one block from the strong example above and compare your result.`
  ],
  checks: [
    { t: 'scenario', q: 'A truck was repaired overnight and is back on the road. Where does it go in the handoff?', o: ['In the closed-overnight lines at the end', 'At the top, as the first case of the day', 'Nowhere, since the case is finished', 'In a separate email to the vendor'], a: 0, e: 'Closed cases get one line at the end so the day team doesn\'t reopen or re-call them. They don\'t need top billing, but leaving them out causes duplicate work.' },
    { t: 'wwyd', q: 'One case is urgent: a loaded reefer that may fail again before a 09:00 delivery. Besides the written handoff, you:', o: ['Call the day lead, then point to the record', 'Text the driver to call the day team at 07:00', 'Mark it urgent in capital letters at the top', 'Wait for the day lead to read the handoff'], a: 0, e: 'Urgent cases get a short call as well; the written handoff stays the record. Capital letters and waiting rely on someone reading in time.' },
    { t: 'scenario', q: 'Which block gives the day team what they need to approve a repair?', o: ['Vendor, service, estimate and who approves', 'Driver\'s name, phone and home terminal', 'Time of the call and the agent\'s full name', 'Truck make, model, engine type and mileage'], a: 0, e: 'To approve, the day team needs the vendor, the service and the estimate, and to know whose approval is needed. The other details don\'t decide an approval.' }
  ],
  takeaways: ['Each block: status, overnight, waiting for, EFS approval, who, deadline.', 'Call the day lead about urgent cases; the written handoff stays the record.', 'List closed cases at the end so nobody reopens them.'],
  tips: ['Add each case to the handoff when you work it, not at 05:55.', 'Name a role or team, never a personal phone.'],
  mistakes: ['Writing "need to get it fixed" with no vendor or estimate.', 'Leaving out cases closed overnight.']
});

/* ---------- After-Hours Advanced: The Stranded Driver ---------- */
deepen('afhadvanced.m3.l2', {
  minutes: 18,
  body: [
    { h: 'The first call' },
    `Start with safety and needs before the truck. Short, direct questions get you what your team leader will ask for.`,
    { dialog: [
      ['Driver', 'Heater\'s gone. It\'s minus fifteen out here and the shop\'s closed till seven.'],
      ['You', 'Okay. First, are you somewhere safe right now? Where exactly are you parked?'],
      ['Driver', 'Shop lot off Route 12, gate\'s locked, no lights. Nobody around.'],
      ['You', 'How are you feeling? Any dizziness, numbness, anything like that?'],
      ['Driver', 'Just cold. Hands are cold.'],
      ['You', 'Do you have water, food, any medication you need, and how much phone battery?'],
      ['Driver', 'Water yes, phone at 30%.'],
      ['You', 'Thanks. I\'m getting options for a warm place now. Keep the phone for calls with me, and I\'ll call you back by 01:20. If you start to feel unwell, call 911 first.']
    ] },
    { h: 'Bring options, not the problem' },
    `Your team leader decides, but they decide faster when you bring two or three priced options.`,
    { compare: {
      yes: { title: 'Ready to approve', items: ['"T-412, driver stranded at a closed shop lot, −15°F, no heat. Options: Road Inn 4 miles, $119, room available; Lakeview Hotel 7 miles, $145; ride service ~$22 each way. Shop opens 07:00. Recommend Road Inn and a ride back at 06:45. Truck locked, trailer empty."'] },
      no: { title: 'Hard to approve', items: ['"Driver has no heat, what should we do?"'] }
    } },
    { h: 'If the driver goes quiet' },
    `Agreed check-ins matter because you can't see the driver. If a check-in is missed:`,
    { ol: ['Call again straight away, then text.', 'Try any other contact your procedure allows (the hotel, the ride service).', 'Tell your team leader, with the time of the last contact and the location.', 'Follow your procedure for an unanswered driver; in a real emergency, call 911 with the exact location.'] }
  ],
  practiceTitle: 'Handle the night',
  practice: [
    { h: '1. Priority or not?' },
    { exercise: { type: 'classify', prompt: 'Is the driver\'s situation a priority case tonight?', categories: ['Priority now', 'Can wait for morning'], items: [
      { text: 'No heat, −15°F, truck at a closed, unlit shop lot', answer: 'Priority now', why: 'Extreme cold and an unsafe place.' },
      { text: 'Truck at a staffed truck stop, cab heater working, repair tomorrow', answer: 'Can wait for morning', why: 'Safe, warm, with food nearby.' },
      { text: 'No cooling, 104°F, driver feels dizzy', answer: 'Priority now', why: 'A health risk; 911 if symptoms are serious.' },
      { text: 'Truck parked on a highway shoulder overnight, waiting for a tow', answer: 'Priority now', why: 'A shoulder is not a safe place to rest.' }
    ] } },
    { h: '2. Ask the right questions' },
    { exercise: { type: 'multi', prompt: 'Which questions belong in your first call? Select all that apply.', options: [
      { text: 'Where are you parked, and is it safe?', correct: true, why: 'Driver safety always comes first.' },
      { text: 'How are you feeling?', correct: true, why: 'Illness may need medical help.' },
      { text: 'Do you have water, food, medication and phone battery?', correct: true, why: 'Basic needs for the night.' },
      { text: 'How many hours do you have left?', correct: true, why: 'Hours decide tomorrow\'s plan.' },
      { text: 'Why didn\'t you check the heater before leaving?', correct: false, why: 'Blame doesn\'t help tonight.' },
      { text: 'What load are you taking next week?', correct: false, why: 'Next week can wait; tonight\'s safety comes first.' }
    ] } },
    { h: '3. Pick the request' },
    { exercise: { type: 'choose', prompt: 'Which message to your team leader is ready for a decision?', options: [
      { text: '"T-412 stranded, −15°F, no heat. Road Inn 4 mi $119 or Lakeview 7 mi $145; ride ~$22. Shop opens 07:00. Recommend Road Inn."', correct: true, why: 'Situation, priced options, and a recommendation.' },
      { text: '"Driver is cold, can we get a hotel?"', correct: false, why: 'No location, prices or options.' },
      { text: '"I booked Lakeview, the driver is on the way."', correct: false, why: 'Booking first is spending without approval.' },
      { text: '"Driver wants to go home, what do I say?"', correct: false, why: 'Not the question tonight.' }
    ] } },
    { h: '4. A missed check-in' },
    { exercise: { type: 'order', prompt: 'The driver misses the 03:00 check-in. Put your steps in order.', items: ['Call again, then text', 'Try other contacts your procedure allows', 'Tell your team leader: last contact time and location', 'Follow the unanswered-driver procedure'] } }
  ],
  checks: [
    { t: 'scenario', q: 'In your first call with a stranded driver, what do you ask first?', o: ['Where they are parked, and if it is safe', 'What exactly is wrong with the truck', 'Whether the load is due tomorrow morning', 'Which hotel they would like to stay in'], a: 0, e: 'Safety first: where they are and whether it is safe. The truck, the load and the hotel come after.' },
    { t: 'wwyd', q: 'You found two hotels and a ride service for a stranded driver. Next you:', o: ['Call your leader with prices and a pick', 'Book the cheaper hotel to save time', 'Let the driver choose and book it', 'Wait until morning to ask about costs'], a: 0, e: 'Your team leader approves the spend; bring priced options and your pick (a recommendation). Booking yourself or letting the driver choose skips approval, and waiting leaves the driver in the cold.' },
    { t: 'scenario', q: 'A loaded trailer will be left unattended while the driver goes to a hotel. Who else should know?', o: ['Security', 'The receiver', 'The driver\'s family', 'The road service vendor'], a: 0, e: 'An unattended loaded trailer is a theft risk, so security should know where it is. The receiver, family and vendor don\'t protect the load.' }
  ],
  takeaways: ['Ask about place, safety, health, needs and hours before the truck.', 'Bring priced options and a recommendation; your leader approves.', 'Missed check-in: call, text, other contacts, then your leader.'],
  tips: ['Keep a short list of 24-hour hotels and ride services near main lanes.', 'Ask the driver to save battery for calls with you.'],
  mistakes: ['Asking about the truck before the driver.', 'Booking a hotel without approval.']
});

/* ---------- After-Hours Advanced: Finding and Briefing a Vendor ---------- */
deepen('afhadvanced.m1.l2', {
  minutes: 18,
  body: [
    { h: 'A briefing call' },
    `A good briefing gets the right truck with the right parts the first time.`,
    { dialog: [
      ['You', 'Hi, this is the after-hours desk at Ridgeline Freight. I need a tire service call for a tractor-trailer.'],
      ['Vendor', 'Where\'s the truck?'],
      ['You', 'I-65 northbound, mile marker 214, on the right shoulder, hazards on. Loaded dry van. Right rear outside drive tire is flat, size 11R22.5.'],
      ['Vendor', 'We can be there in about 50 minutes.'],
      ['You', 'Thanks. What will the estimate be, and what does it include?'],
      ['Vendor', '$95 call-out, $60 labor, tire $420, plus $3 a mile over 25 miles.'],
      ['You', 'Can you send that in writing to our desk email? I\'ll get approval and confirm in ten minutes. Please call this desk number, not the driver, if anything changes.']
    ] },
    { callout: { kind: 'tip', title: 'Read back the key facts', text: 'Before you hang up, read back the location, the tire size and the ETA. Most wasted trips come from one wrong number.' } },
    { h: 'A vendor you don\'t know' },
    { tabs: [
      { label: 'Risky', body: [
        { msg: { kind: 'bad', title: 'Text from unknown number', text: 'Hi this is Fast Roadside, we heard your truck is down on I-65. We can be there in 20 min, just send the load details and card number to book.' } },
        { ul: ['They contacted you first.', 'They ask for load details and payment.', 'You can\'t confirm who they are.'] }
      ] },
      { label: 'Checked', body: [
        { ul: ['Look up the business yourself: its website or a directory, not the number in the text.', 'Call that number and confirm they sent the message.', 'Ask your team leader before using a new vendor.', 'Never send load details or payment details to an unconfirmed vendor; tell security about suspicious offers.'] }
      ] }
    ] }
  ],
  practiceTitle: 'Find, brief and confirm',
  practice: [
    { h: '1. Where do you look first?' },
    { exercise: { type: 'order', prompt: 'Your usual vendor is closed. Put your search in order.', items: ['Your company\'s approved vendor list for the area', 'The road service network or national account', 'Ask your team leader about a new vendor', 'Confirm a new vendor through your own lookup'] } },
    { h: '2. Take it from the call' },
    { exercise: { type: 'extract', sourceLabel: 'What the vendor said', source: 'Okay, so we\'re about 45 minutes out. It\'ll be a hundred and ten for the call-out, labor\'s seventy-five, and the tire\'s four-fifty. Ticket number for this one is RS-3307.', fields: [
      { label: 'ETA (minutes)', accept: ['45'] },
      { label: 'Call-out ($)', accept: ['110'] },
      { label: 'Tire ($)', accept: ['450'] },
      { label: 'Job number', accept: ['RS-3307', 'rs3307', '3307'] }
    ] } },
    { h: '3. Brief or not?' },
    { exercise: { type: 'multi', prompt: 'Which details belong in your briefing to the vendor? Select all that apply.', options: [
      { text: 'Exact location and which side of the road', correct: true, why: 'So they find the truck.' },
      { text: 'Tire size and position', correct: true, why: 'So they bring the right tire.' },
      { text: 'Whether the trailer is loaded', correct: true, why: 'Affects the equipment they need.' },
      { text: 'Your desk number for updates', correct: true, why: 'Not the driver\'s personal phone.' },
      { text: 'What the load is worth', correct: false, why: 'Not needed, and risky to share.' },
      { text: 'The customer\'s name and delivery address', correct: false, why: 'The vendor needs the truck\'s location, not the customer\'s.' }
    ] } },
    { h: '4. Suspicious or fine?' },
    { exercise: { type: 'classify', prompt: 'Is each situation fine or a warning sign?', categories: ['Fine', 'Warning sign'], items: [
      { text: 'A vendor from your approved list asks for the unit number', answer: 'Fine', why: 'Normal for the job.' },
      { text: 'An unknown number texts offering service before you called anyone', answer: 'Warning sign', why: 'How did they know?' },
      { text: 'A caller asks for the card number to "reserve" a tow', answer: 'Warning sign', why: 'Payment goes through your team leader.' },
      { text: 'A network vendor sends a written estimate to your desk email', answer: 'Fine', why: 'Exactly what you asked for.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A vendor quotes "about $600". What else do you need before asking for approval?', o: ['What it includes, in writing if possible', 'The technician\'s name and age', 'How long the vendor has been in business', 'A discount for paying tonight'], a: 0, e: 'Know what the estimate covers (call-out, labor, parts, mileage), in writing if possible, so your team leader approves the right amount and the invoice can be checked.' },
    { t: 'wwyd', q: 'A text from an unknown number offers road service for your stranded truck and asks for the load details. You:', o: ['Share nothing; tell your leader and security', 'Reply with the details, since time matters', 'Ask them to call the driver directly instead', 'Send only the location, not the load details'], a: 0, e: 'An unsolicited offer asking for load details is a warning sign. Share nothing and report it. Even the location helps a thief.' },
    { t: 'scenario', q: 'Why give the vendor your desk number instead of the driver\'s personal phone?', o: ['So changes reach the desk that owns the case', 'So the driver can sleep without any calls', 'Because drivers may not answer late at night', 'Because vendors prefer calling office lines'], a: 0, e: 'The desk owns the case: changes to the ETA or price must reach the person who updates the case and the team leader.' }
  ],
  takeaways: ['Approved vendors and networks first; new vendors need your leader.', 'Read back location, size and ETA before hanging up.', 'Never share load or payment details with an unconfirmed vendor.'],
  tips: ['Keep the tire size and unit details in the case before you call vendors.', 'Ask every vendor for a job or ticket number.'],
  mistakes: ['Accepting a verbal "about $600" without what it includes.', 'Trusting a vendor because they contacted you first.']
});

/* ---------- Maintenance Expert: Vendor Scorecards ---------- */
deepen('expert.m5.l1', {
  minutes: 20,
  body: [
    { h: 'Working a weighted score by hand' },
    `Rate each vendor 1 to 5 on each criterion, multiply by the weight, and add. The weights add up to 100%.`,
    { table: { head: ['Criterion', 'Weight', 'Vendor A rating', 'A points', 'Vendor B rating', 'B points'], rows: [
      ['Repair time', '30%', '5', '1.5', '3', '0.9'],
      ['Cost', '25%', '2', '0.5', '5', '1.25'],
      ['Quality (comebacks)', '30%', '4', '1.2', '2', '0.6'],
      ['Communication', '15%', '4', '0.6', '3', '0.45'],
      ['**Total**', '100%', '', '**3.8**', '', '**3.2**']
    ] } },
    `Vendor B is cheaper, but Vendor A wins because this fleet weights time and quality. Change the weights to cost 50% and the result can flip. That is why the weights must come from **your** fleet's priorities, agreed before you score anyone.`,
    { h: 'Fair comparisons' },
    { accordion: [
      { title: 'Small numbers mislead', text: 'One comeback in 5 jobs is 20%; four in 40 is 10%. With 5 jobs, one bad day decides the score. Note the job count beside every rate, and wait for enough jobs before deciding.' },
      { title: 'Same kind of work', text: 'A shop that does mostly tires and one that does engine work won\'t have the same repair times. Compare like with like, or score by job type.' },
      { title: 'Same period', text: 'Compare the same months. A vendor scored only in winter will look slower.' },
      { title: 'Comebacks that aren\'t theirs', text: 'A repeat failure caused by a driver or a different part isn\'t the vendor\'s comeback. Read the repair history before counting it.' }
    ] },
    { h: 'Sharing the scorecard with a vendor' },
    `A scorecard is most useful when the vendor sees it. Present the data, not a verdict.`,
    { dialog: [
      ['You', 'Thanks for meeting. This quarter you did 38 jobs for us. Repair time is your strength: 4.1 hours average against 6.0 for the network.'],
      ['Vendor', 'Good to hear.'],
      ['You', 'The concern is comebacks: 5 of 38, about 13%, and three were brake adjustments on trailers. Network average is 6%.'],
      ['Vendor', 'We had a new tech on trailers this spring.'],
      ['You', 'That helps. Could you review those three and tell us what changes? We\'ll compare again next quarter.']
    ] }
  ],
  practiceTitle: 'Score and decide',
  practice: [
    { h: '1. Work the score' },
    { exercise: { type: 'extract', sourceLabel: 'Vendor C ratings', source: 'Weights: repair time 40%, cost 20%, quality 40%. Vendor C ratings: repair time 3, cost 5, quality 4.', fields: [
      { label: 'Repair time points', accept: ['1.2'] },
      { label: 'Cost points', accept: ['1', '1.0'] },
      { label: 'Quality points', accept: ['1.6'] },
      { label: 'Weighted score', accept: ['3.8'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '3 × 0.4 = 1.2; 5 × 0.2 = 1.0; 4 × 0.4 = 1.6. Total 3.8.' }] },
    { h: '2. Which criterion?' },
    { exercise: { type: 'classify', prompt: 'Which criterion does each piece of data measure?', categories: ['Repair time', 'Quality', 'Communication', 'Cost'], items: [
      { text: 'Same brake issue back within 30 days', answer: 'Quality', why: 'A repair that comes back is a quality problem.' },
      { text: 'Average 5.2 hours from arrival to release', answer: 'Repair time', why: 'Time to get the unit back.' },
      { text: 'Diagnosis call came 6 hours after the promised time', answer: 'Communication', why: 'Late updates are a communication failure.' },
      { text: 'Invoices average 18% above the approved estimate', answer: 'Cost', why: 'Invoices above estimate show cost control problems.' }
    ] } },
    { h: '3. Fair or not?' },
    { exercise: { type: 'multi', prompt: 'Which make a vendor comparison fair? Select all that apply.', options: [
      { text: 'The same time period for each vendor', correct: true, why: 'Seasons change repair times.' },
      { text: 'The number of jobs beside each rate', correct: true, why: 'A rate from three jobs can mislead; show the count.' },
      { text: 'Comparing similar types of work', correct: true, why: 'Tire jobs and engine jobs differ.' },
      { text: 'Weights chosen after you see which vendor you like', correct: false, why: 'Weights come from priorities, agreed first.' },
      { text: 'Checking that each comeback was really the vendor\'s', correct: true, why: 'Read the history before counting it.' },
      { text: 'Counting only each vendor\'s slowest jobs', correct: false, why: 'Picking only the worst jobs makes the comparison unfair.' }
    ] } },
    { h: '4. Use the scorecard' },
    { exercise: { type: 'choose', prompt: 'Vendor B is cheapest but has a 13% comeback rate on 38 jobs. What do you do?', options: [
      { text: 'Share the data with them and agree a review of the comebacks', correct: true, why: 'Gives them a chance to fix it, with a date to check.' },
      { text: 'Drop them at once', correct: false, why: 'They may fix it, and you may need their coverage.' },
      { text: 'Keep sending them everything because they are cheap', correct: false, why: 'Comebacks cause second downtime.' },
      { text: 'Ignore it: 13% could be bad luck', correct: false, why: 'On 38 jobs, it is a pattern worth discussing.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Weights: time 50%, cost 50%. Vendor D rates 4 on time and 2 on cost. What is its score?', o: ['3.0', '6.0', '2.0', '4.0'], a: 0, e: '4 × 0.5 + 2 × 0.5 = 2 + 1 = 3.0. 6.0 forgets the weights, and 2.0 or 4.0 use only one criterion.' },
    { t: 'wwyd', q: 'A vendor\'s scorecard shows many comebacks. Before the review meeting you:', o: ['Check each comeback was really theirs', 'Send them the score with no comment', 'Lower their rating further to be safe', 'Cancel their open jobs this week'], a: 0, e: 'Read the repair history: a repeat caused by a driver or a different part isn\'t the vendor\'s comeback. Then share accurate data.' },
    { t: 'scenario', q: 'When should a fleet agree the scorecard weights?', o: ['Before scoring, from the fleet\'s priorities', 'After scoring, to match the favorite vendor', 'Each month, based on which vendor is busiest', 'Never: every criterion should count equally'], a: 0, e: 'Weights come from what matters to the fleet, agreed before anyone is scored. Choosing them afterwards bends the result.' }
  ],
  takeaways: ['Weighted score = Σ rating × weight; weights add to 100%.', 'Compare the same period and type of work, with job counts.', 'Share the data with the vendor and agree what changes.'],
  tips: ['Review scorecards quarterly with each main vendor.', 'Write the job count next to every rate.'],
  mistakes: ['Choosing weights after seeing the results.', 'Counting every repeat failure against the vendor without checking.']
});

/* ---------- Maintenance Expert: Complex Breakdown Decisions ---------- */
deepen('expert.m4.l2', {
  minutes: 20,
  body: [
    { h: 'Two workstreams from the start' },
    `When an ETR is uncertain, run two things at once: the **repair** (diagnosis, parts, shop) and the **recovery plan** (swap tractor, relay, reschedule). You don't have to use the recovery plan. You have it ready when the repair news is bad.`,
    { table: { head: ['Time', 'Repair', 'Recovery plan'], rows: [
      ['10:15', 'Driver reports loss of power, coolant warning; safe at a truck stop', 'Note load: due tomorrow 08:00, 410 miles'],
      ['10:40', 'Mobile tech booked, ETA 11:30', 'Ask dispatch which tractors are within 100 miles'],
      ['12:10', 'Tech: water pump failed. Shop has no pump; dealer says 2 days', 'Spare tractor T-233 at the Nashville yard, 85 miles; driver available at 14:00'],
      ['12:20', 'Approve tow to dealer for the repair', 'Recommend swap to dispatch: T-233 hooks the trailer by 16:00, delivers on time'],
      ['12:30', 'Update case: tow, parts ETA', 'Dispatch approves; broker told new driver and same ETA']
    ] } },
    `The coordinator who started the recovery plan at 10:40 had a swap ready the moment the parts news came in. Waiting for the diagnosis to start it would have cost two hours.`,
    { h: 'Holding the line under pressure' },
    { tabs: [
      { label: 'Giving in', body: [
        { dialog: [['Dispatcher', 'It\'s just 40 miles to the customer. The brake light came on, but it\'s stopping fine.'], ['You', 'Well… if the driver feels okay with it, go slow.']] },
        { ul: ['A possible brake defect now drives loaded on public roads.', 'The coordinator has made a safety decision they can\'t make.'] }
      ] },
      { label: 'Holding with options', body: [
        { dialog: [['Dispatcher', 'It\'s just 40 miles to the customer. The brake light came on, but it\'s stopping fine.'], ['You', 'A brake warning stays parked until a tech checks it. The mobile tech is 35 minutes out. If it\'s a sensor, we lose an hour. If not, I have T-233 ready for a swap. I\'ll update you at 14:00.'], ['Dispatcher', 'Okay. Tell me as soon as the tech calls.']] },
        { ul: ['Safety held, without a fight.', 'Dispatch gets two real options and a time.'] }
      ] }
    ] }
  ],
  practiceTitle: 'Make the calls',
  practice: [
    { h: '1. Start the recovery plan' },
    { exercise: { type: 'choose', prompt: 'A loaded tractor is down, diagnosis not done, ETR unknown, delivery tomorrow 08:00. When do you start the recovery plan?', options: [
      { text: 'Now, alongside the repair', correct: true, why: 'Low confidence in the ETR means you build options early.' },
      { text: 'When the tech gives a diagnosis', correct: false, why: 'Loses hours if the news is bad.' },
      { text: 'Only if the repair takes over a day', correct: false, why: 'By then the load may be lost.' },
      { text: 'When dispatch asks for it', correct: false, why: 'Your job is to bring it before they ask.' }
    ] } },
    { h: '2. Repair or recovery?' },
    { exercise: { type: 'classify', prompt: 'Which workstream does each task belong to?', categories: ['Repair', 'Recovery plan'], items: [
      { text: 'Book a mobile tech for diagnosis', answer: 'Repair', why: 'Finding the fault is part of the repair workstream.' },
      { text: 'Find a spare tractor within 100 miles', answer: 'Recovery plan', why: 'Option to save the load.' },
      { text: 'Check parts availability at three dealers', answer: 'Repair', why: 'Getting the truck fixed.' },
      { text: 'Ask the broker if delivery can move to the afternoon', answer: 'Recovery plan', why: 'Option on the delivery side.' },
      { text: 'Approve the tow to the dealer', answer: 'Repair', why: 'Moves the repair forward.' }
    ] } },
    { h: '3. Order the response' },
    { exercise: { type: 'order', prompt: 'A tractor breaks down loaded with a 2-day part delay. Put your steps in order.', items: ['Confirm the driver and truck are safe', 'Get a diagnosis and parts ETA', 'Bring dispatch the recovery options with times', 'Agree the plan and update the broker through dispatch', 'Document every decision and time in the case'] } },
    { h: '4. What does dispatch need?' },
    { exercise: { type: 'multi', prompt: 'What should your update to dispatch include? Select all that apply.', options: [
      { text: 'Unit, location and status', correct: true, why: 'Dispatch needs to know where things stand right now.' },
      { text: 'Repair ETR and how confident you are', correct: true, why: 'Low confidence changes their plan.' },
      { text: 'Recovery options with times', correct: true, why: 'So they can choose.' },
      { text: 'The full diagnostic codes list', correct: false, why: 'Useful to maintenance, not to dispatch.' },
      { text: 'When you will update next', correct: true, why: 'So they don\'t have to chase you.' },
      { text: 'The shop\'s hourly labor rate', correct: false, why: 'Cost is maintenance\'s concern; dispatch needs timing and options.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'What is the main reason to start a recovery plan before the diagnosis?', o: ['It is ready if the repair news is bad', 'Dispatch prefers to swap tractors', 'Recovery plans are cheaper than repairs', 'It lets you skip the diagnosis'], a: 0, e: 'Running both at once means a swap or relay is ready the moment you learn the repair will be long. You may not use it, but you don\'t lose hours building it.' },
    { t: 'wwyd', q: 'Dispatch asks to run a truck with a brake warning "just 40 miles". You:', o: ['Keep it parked; offer the tech ETA and a swap', 'Agree if the driver feels it stops fine', 'Let dispatch decide, since it is their load', 'Approve it at a lower speed on side roads'], a: 0, e: 'A brake warning stays parked until a tech checks it. Hold the line with options: tech ETA and a swap, plus a time for the next update.' },
    { t: 'scenario', q: 'The ETR is "maybe tonight, maybe 2 days". How do you describe it to dispatch?', o: ['Give both times and say confidence is low', 'Give tonight, since it is the best case', 'Give 2 days to be safe', 'Wait until it is certain'], a: 0, e: 'State the range and the low confidence so dispatch plans for both. Picking one hides the risk, and waiting loses time.' }
  ],
  takeaways: ['Run the repair and the recovery plan side by side.', 'Hold safety calls with options and a time, not a fight.', 'Tell dispatch the ETR and how confident you are.'],
  tips: ['Ask dispatch for nearby spare tractors at the first call on any loaded breakdown.', 'Keep a timeline in the case: time, decision, who.'],
  mistakes: ['Waiting for the diagnosis to start thinking about recovery.', 'Giving the best-case ETR as if it were certain.']
});

/* ---------- Maintenance Advanced: The Fleet Board ---------- */
deepen('advanced.m7.l2', {
  minutes: 18,
  body: [
    { h: 'From view to to-do list' },
    `Each view on a fleet board answers one question. Write the answer down as an action.`,
    { table: { head: ['View', 'Question it answers', 'Action it creates'], rows: [
      ['Status: not Active', 'Which units can\'t work today?', 'Chase ETRs; update dispatch'],
      ['PM status: Overdue', 'Which units are past their service?', 'Book them; hold any with an inspection overdue'],
      ['PM status: Due soon', 'Which units need booking this week?', 'Plan around their loads'],
      ['Sort: repeat failures', 'Which units keep failing the same way?', 'Open a root-cause review'],
      ['Sort: downtime', 'Which in-shop units cost the most availability?', 'Push the slowest cases']
    ] } },
    { h: 'A morning review, out loud' },
    { dialog: [
      ['Coordinator', 'Three units down. T-120 at the dealer, ETR was yesterday 16:00, no update. I\'ll call them first.'],
      ['Lead', 'And PMs?'],
      ['Coordinator', 'Two overdue: TR-415 and T-133. TR-415 has no open case, and its annual inspection is due this week too. I\'ll book both today and tell dispatch TR-415 can\'t go out after Friday without it.'],
      ['Lead', 'Repeats?'],
      ['Coordinator', 'T-120 again: fourth aftertreatment failure in 90 days. I\'ll open a root-cause review with the dealer while it\'s there.']
    ] },
    { callout: { kind: 'tip', title: 'Status needs a date', text: 'A unit marked "In shop" with an ETR that has passed is a case nobody is chasing. Sort by ETR and call the oldest first.' } }
  ],
  practiceTitle: 'Read the board',
  practice: [
    { h: '1. Which view?' },
    { exercise: { type: 'classify', prompt: 'Which view answers each question fastest?', categories: ['Filter by status', 'Filter by PM status', 'Sort by repeat failures'], items: [
      { text: 'Which units are in the shop right now?', answer: 'Filter by status', why: 'Status shows down and in-shop units.' },
      { text: 'Which units missed their service?', answer: 'Filter by PM status', why: 'Filtering by PM status shows overdue units.' },
      { text: 'Which unit keeps having the same fault?', answer: 'Sort by repeat failures', why: 'Repeats at the top.' },
      { text: 'Which units need booking this week?', answer: 'Filter by PM status', why: 'Filtering by PM status shows units due soon.' }
    ] } },
    { h: '2. Order the morning' },
    { exercise: { type: 'order', prompt: 'Put the morning review in order.', items: ['Units down: status and ETRs', 'Overdue and due-soon PMs', 'Repeat-failure flags', 'Plan today\'s follow-ups and tell dispatch'] } },
    { h: '3. Spot the actions' },
    { msg: { kind: 'note', title: 'Board extract, 07:05', text: 'T-120 · In shop · ETR yesterday 16:00 · Repeats 4 (aftertreatment)\nTR-415 · Active · PM overdue 9 days · no open case\nT-140 · Active · PM due in 600 miles\nT-133 · Down · ETR today 12:00 · Repeats 0' } },
    { exercise: { type: 'multi', prompt: 'Which actions come from this extract? Select all that apply.', options: [
      { text: 'Call the shop about T-120\'s passed ETR', correct: true, why: 'The ETR is a day old.' },
      { text: 'Book TR-415\'s overdue PM', correct: true, why: 'Overdue with no case open.' },
      { text: 'Open a root-cause review on T-120', correct: true, why: 'Four repeats of the same system.' },
      { text: 'Pull T-133 off the road', correct: false, why: 'It is already down with an ETR today.' },
      { text: 'Plan T-140\'s PM around its loads', correct: true, why: 'Due soon; book it now.' },
      { text: 'Open a root-cause review on T-133', correct: false, why: 'T-133 has no repeats, so there is no pattern to review.' }
    ] } },
    { h: '4. Try it' },
    `Go back to the fleet board in this lesson. Filter PM status to **Overdue**, then sort by **repeat failures**. Write down one action for each unit you find.`
  ],
  checks: [
    { t: 'scenario', q: 'A unit shows "In shop" with an ETR that passed yesterday. What does that tell you?', o: ['Nobody has updated it; call the shop', 'The repair is finished and it can go', 'The ETR was a guess and can be ignored', 'The unit should be marked Active now'], a: 0, e: 'A passed ETR with no update means the case isn\'t being chased. Call the shop for a new ETR and update dispatch.' },
    { t: 'wwyd', q: 'A trailer is overdue for PM and its annual inspection is due this week. You:', o: ['Book it and warn dispatch of the inspection date', 'Book the PM and leave the inspection for later', 'Let it run until the next quiet week arrives', 'Mark it out of service at once, before the PM'], a: 0, e: 'Book it now and warn dispatch: once the annual inspection lapses the trailer can\'t be used. Leaving it risks a unit stuck at a customer.' },
    { t: 'scenario', q: 'Why sort the board by repeat failures?', o: ['To find units needing a root-cause review', 'To find the oldest units in the whole fleet', 'To see which shops charge the least for work', 'To plan the drivers\' schedules for the week'], a: 0, e: 'Repeats of the same fault point to a cause that hasn\'t been fixed. That calls for a root-cause review, not another quick repair.' }
  ],
  takeaways: ['Each board view answers one question and creates actions.', 'A passed ETR is a case nobody is chasing.', 'Repeat failures call for a root-cause review.'],
  tips: ['Sort in-shop units by ETR and call the oldest first.', 'Write the morning review as a list of actions, not notes.'],
  mistakes: ['Reading the board without turning it into actions.', 'Missing an annual inspection hidden behind an overdue PM.']
});

/* ---------- Security Expert: Procedures, Contact Trees and Drills ---------- */
deepen('secexpert.m3.l1', {
  minutes: 20,
  body: [
    { h: 'Rewrite a procedure for 3 a.m.' },
    `Procedures fail at night when they are long, vague or depend on one person. Compare two versions of the same step.`,
    { compare: {
      yes: { title: 'Usable at 03:00', items: ['"3. No GPS ping for 30 minutes on a loaded trailer in a high-risk area: call the driver. No answer in 5 minutes: call security on-call (list, line 1; backup line 2). Log each call and time in the case."'] },
      no: { title: 'Hard to follow', items: ['"Use judgment on GPS gaps and contact the appropriate people as needed."'] }
    } },
    { ul: ['**Numbers, not judgment words**: "30 minutes", not "a while".', '**Names by role, with a backup**: "security on-call, then backup".', '**One action per step**, in the order they happen.', '**Where to record it**: the case, with times.'] },
    { h: 'Running a tabletop' },
    `A tabletop takes about an hour. A facilitator reads the scenario in stages and the team says what they would do. Nothing is done for real.`,
    { dialog: [
      ['Facilitator', 'It\'s 02:10. T-301, loaded with electronics, stops pinging in a high-risk area. What do you do?'],
      ['Night agent', 'Check the last position and speed, then call the driver.'],
      ['Facilitator', 'The driver doesn\'t answer. 02:20.'],
      ['Night agent', 'I call the security on-call… I\'m not sure who that is this week.'],
      ['Facilitator', 'Good, that\'s a gap. Where should that be?'],
      ['Security lead', 'On the desk sheet. We\'ll add a weekly on-call line and test it Fridays.']
    ] },
    `The gap found here cost nothing. The same gap found during a real theft costs time you don't have.`,
    { h: 'After the exercise' },
    { ol: ['Write down every gap: missing contact, unclear step, slow handoff.', 'Give each gap an owner and a date.', 'Update the procedure and the contact tree.', 'Record who took part, for training records.', 'Retest the changed steps in the next drill.'] }
  ],
  practiceTitle: 'Write, test and fix',
  practice: [
    { h: '1. Usable or not?' },
    { exercise: { type: 'classify', prompt: 'Is each procedure step usable at 3 a.m.?', categories: ['Usable', 'Needs rewriting'], items: [
      { text: 'Call the driver; if no answer in 5 minutes, call security on-call', answer: 'Usable', why: 'Clear action, time limit and next step.' },
      { text: 'Escalate as appropriate', answer: 'Needs rewriting', why: 'It doesn\'t say to whom or when.' },
      { text: 'Contact Mike if anything looks wrong', answer: 'Needs rewriting', why: 'One person, no backup, no trigger.' },
      { text: 'Save camera footage for the yard gate from 1 hour before to 1 hour after', answer: 'Usable', why: 'The step is specific and doable at 3 a.m.' },
      { text: 'Use common sense about police', answer: 'Needs rewriting', why: 'No trigger or time limit.' }
    ] } },
    { h: '2. Parts of a procedure' },
    { exercise: { type: 'extract', sourceLabel: 'Procedure: door-open alert', source: 'Trigger: door-open alert on a loaded trailer away from a customer site. Owner: overnight security desk. Steps: check GPS, call driver, if no answer call police and security on-call. Time limits: driver call within 5 minutes; police within 15. Records: calls and times in the case.', fields: [
      { label: 'Who owns it', accept: ['overnight security desk', 'security desk'] },
      { label: 'Minutes to call the driver', accept: ['5'] },
      { label: 'Minutes to call police', accept: ['15'] }
    ] } },
    { h: '3. Tabletop or live drill?' },
    { exercise: { type: 'classify', prompt: 'Which kind of exercise is each?', categories: ['Tabletop', 'Live drill'], items: [
      { text: 'The team talks through a trailer theft scenario around a table', answer: 'Tabletop', why: 'Discussion, nothing done for real.' },
      { text: 'At 02:00 the night agent calls the security on-call number to test it', answer: 'Live drill', why: 'A real step, tested.' },
      { text: 'The team practices saving camera footage from the yard system', answer: 'Live drill', why: 'Doing the real task.' },
      { text: 'A facilitator reads a cargo-fraud email scenario in stages', answer: 'Tabletop', why: 'A staged walk-through is a tabletop exercise.' }
    ] } },
    { h: '4. After the tabletop' },
    { exercise: { type: 'order', prompt: 'Put the follow-up in order.', items: ['List every gap the exercise found', 'Give each gap an owner and a date', 'Update the procedure and the contact tree', 'Record attendance for training records', 'Retest the changed steps in the next drill'] } }
  ],
  checks: [
    { t: 'scenario', q: 'Which procedure step is easiest to follow at 3 a.m.?', o: ['"No answer in 5 min: call security on-call"', '"Escalate to the right people if it is needed"', '"Use your judgment on any unusual GPS gaps"', '"Contact Mike at once if anything looks wrong"'], a: 0, e: 'It has a trigger, a time limit and a named role (with a backup listed on the sheet). The others leave the agent to guess who, when or whether.' },
    { t: 'wwyd', q: 'A tabletop shows nobody on the night shift knows who is security on-call. You:', o: ['Put the on-call on the desk sheet, tested weekly', 'Remind agents to ask around the office next time', 'Note it and wait for the yearly procedure review', 'Give agents the security manager\'s personal cell'], a: 0, e: 'Fix it in the procedure: a named on-call with a backup on the desk sheet, tested on a schedule. A personal cell has no backup.' },
    { t: 'scenario', q: 'What is the main benefit of a tabletop exercise?', o: ['It finds gaps without real risk', 'It replaces written procedures', 'It shows who is to blame for mistakes', 'It tests the cameras and alarms'], a: 0, e: 'A tabletop walks through a scenario so gaps show up when they cost nothing. It doesn\'t replace procedures, blame people, or test equipment (a live drill does that).' }
  ],
  takeaways: ['Write steps with numbers, roles, one action each, and where to record.', 'Tabletops find gaps without risk; live drills test real steps.', 'Every gap gets an owner and a date, then a retest.'],
  tips: ['Ask a new agent to follow the procedure cold: where they stop is where it is unclear.', 'Put the on-call line and backup on the desk sheet, updated weekly.'],
  mistakes: ['Procedures that depend on one person\'s phone.', 'Running a tabletop and never updating the procedure.']
});

/* ===================== Round 2: the next twenty ===================== */

/* ---------- After-Hours Beginner: Reefer Problems at Night ---------- */
deepen('afterhours.m4.l1', {
  minutes: 18,
  body: [
    { h: 'The reefer call' },
    { dialog: [
      ['Driver', 'Reefer\'s beeping, there\'s an alarm on the screen.'],
      ['You', 'Thanks for calling. Is the truck parked safely? Then read me the alarm code and the two temperatures on the display: set point and box.'],
      ['Driver', 'Alarm 63. Set point 34, box says 41.'],
      ['You', 'Is the unit running, and what does the reefer fuel gauge show?'],
      ['Driver', 'It shut down. Fuel\'s about a quarter.'],
      ['You', 'And the load is fresh produce, delivery 06:00, right? When did you last see it at 34?'],
      ['Driver', 'Around 23:00.'],
      ['You', 'So it\'s risen 7 degrees in about an hour and a half. I\'m getting a reefer vendor and calling the team leader now. Please don\'t open the doors. I\'ll call you back by 00:50.']
    ] },
    `The agent now has what decides urgency: **loaded, shut down, 7°F above set point and rising, delivery in 5 hours**. That is an escalation now, not in the morning.`,
    { h: 'Reading the trend' },
    { table: { head: ['Time', 'Set point', 'Box temp', 'What it tells you'], rows: [
      ['23:00', '34°F', '34°F', 'Holding'],
      ['23:45', '34°F', '37°F', 'Starting to drift'],
      ['00:30', '34°F', '41°F', 'Rising about 4°F every 45 minutes: urgent']
    ] } },
    `One reading of 37°F could be a defrost cycle. Three readings climbing is a trend. Ask for the readings again at each check-in and write them in the case with times.`,
    { compare: {
      yes: { title: 'Ready for your team leader', items: ['"TR-881 loaded produce, set 34°F, box 41°F and rising ~4°F per 45 min, unit shut down with alarm 63, reefer fuel 1/4. Delivery 06:00. ColdFix can be there 01:30, call-out $185. Doors sealed and closed."'] },
      no: { title: 'Hard to decide', items: ['"Reefer alarm on TR-881, driver says it\'s warm."'] }
    } }
  ],
  practiceTitle: 'Work the reefer call',
  practice: [
    { h: '1. Can it wait?' },
    { exercise: { type: 'classify', prompt: 'Decide for each reefer problem.', categories: ['Escalate now', 'Can wait for working hours'], items: [
      { text: 'Empty trailer, reefer won\'t start, next load in two days', answer: 'Can wait for working hours', why: 'No cargo at risk.' },
      { text: 'Loaded frozen, unit shut down, box rising', answer: 'Escalate now', why: 'Loaded, not running, temperature moving.' },
      { text: 'Loaded fresh, small warning light, holding set point', answer: 'Can wait for working hours', why: 'Holding temperature; note it and watch.' },
      { text: 'Loaded pharma, box 3°F outside the range on the BOL', answer: 'Escalate now', why: 'Out of range on a sensitive load.' }
    ] } },
    { h: '2. Take the facts' },
    { exercise: { type: 'extract', sourceLabel: 'What the driver said', source: 'Okay, display says set point minus ten, box is at plus two. It\'s running but there\'s a code 17 flashing. Load\'s ice cream, I deliver at seven.', fields: [
      { label: 'Set point (°F)', accept: ['-10', 'minus 10'] },
      { label: 'Box temperature (°F)', accept: ['2', '+2'] },
      { label: 'Alarm code', accept: ['17'] },
      { label: 'Load', accept: ['ice cream'] }
    ] } },
    { h: '3. Ask first' },
    { exercise: { type: 'order', prompt: 'Put your reefer questions in order.', items: ['Is the truck parked safely?', 'Set point and box temperature', 'Is the unit running, and any alarm code?', 'Reefer fuel level', 'What the load is and when it delivers'] } },
    { h: '4. What do you tell the driver?' },
    { exercise: { type: 'choose', prompt: 'The driver offers to open the sealed doors to "feel if it\'s cold". You say:', options: [
      { text: '"Please keep the doors closed. Opening the seal is a customer and team leader decision."', correct: true, why: 'A broken seal can make the load rejected.' },
      { text: '"Good idea, quickly check and close them."', correct: false, why: 'Breaks the seal without approval.' },
      { text: '"Only if the box is above 40°F."', correct: false, why: 'Temperature doesn\'t make it your call.' },
      { text: '"Open them to let cold air circulate."', correct: false, why: 'Lets warm air in and breaks the seal.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Box temps at three check-ins: 34°F, 37°F, 41°F, set point 34°F. What does this show?', o: ['A rising trend that needs action now', 'A defrost cycle that will settle soon', 'A faulty display, since reefers are steady', 'Normal drift for a fresh load overnight'], a: 0, e: 'One high reading can be a defrost cycle; three readings climbing is a trend. Escalate with the readings and times.' },
    { t: 'wwyd', q: 'A loaded reefer has shut down with an alarm. Before calling your team leader you:', o: ['Find a reefer vendor\'s availability and cost', 'Tell the driver to restart it until it holds', 'Wait an hour to see whether it recovers', 'Email the customer that the load is lost'], a: 0, e: 'Bring the facts and a vendor option so your team leader can decide fast. Repeated restarts, waiting and telling the customer the load is lost are not your calls.' },
    { t: 'scenario', q: 'Why ask for the reefer fuel level on an alarm call?', o: ['An empty tank is a common, easy cause', 'Vendors charge by the gallon used', 'The BOL needs the fuel level noted', 'Low fuel changes the set point'], a: 0, e: 'Reefers run on their own fuel tank; running dry shuts the unit down. Fuel is a quick check before sending a vendor.' }
  ],
  takeaways: ['Set point, box temp, running, alarm, fuel, load and delivery time.', 'Three readings tell a trend; one reading may not.', 'Escalate loaded reefers that are shut down or drifting, with a vendor ready.'],
  tips: ['Write each temperature reading in the case with its time.', 'Ask for the readings again at every check-in.'],
  mistakes: ['Treating one high reading as an emergency without a second.', 'Letting the driver open a sealed load.']
});

/* ---------- Security Advanced: Insider Risk ---------- */
deepen('secadvanced.m3.l3', {
  minutes: 18,
  body: [
    { h: 'Facts, not conclusions' },
    `A report is useful when it gives security facts they can check. Compare two notes about the same thing.`,
    { compare: {
      yes: { title: 'Facts', items: ['"On 3, 5 and 9 Dec, between 22:00 and 23:30, the parts room log shows the same user ID issuing tires to unit T-990. T-990 was sold in October. Parts order PO-4471 for 8 tires has no matching case."'] },
      no: { title: 'Conclusions', items: ['"I think Dave is stealing tires, he\'s always here late and he\'s been weird lately."'] }
    } },
    { h: 'When someone asks' },
    { dialog: [
      ['Coworker', 'Hey, what\'s going out tonight? Anything good, electronics, that kind of thing?'],
      ['You', 'Sorry, I can only share load details with the people working those loads.'],
      ['Coworker', 'Come on, I\'m just curious.'],
      ['You', 'I get it, it\'s policy. If you need it for a job, your lead can get it from dispatch.']
    ] },
    `Stay polite and neutral. Don\'t accuse. Afterwards, write down what was asked, when and by whom, and report it per policy if it is part of a pattern.`,
    { h: 'What not to do' },
    { accordion: [
      { title: 'Investigate yourself', text: 'Searching records you don\'t normally use, following someone or checking their desk can break policy and spoil a real investigation.' },
      { title: 'Tip the person off', text: 'Mentioning your concern to them or to coworkers gives a guilty person time to cover up, and harms an innocent one.' },
      { title: 'Confront', text: 'Leave it to security, HR or management. Confrontation can be unsafe.' },
      { title: 'Ignore an improper request', text: 'If you are asked to do something wrong (share a login, skip a check), say no and report it.' }
    ] }
  ],
  practiceTitle: 'Notice and report well',
  practice: [
    { h: '1. Pattern or normal?' },
    { exercise: { type: 'classify', prompt: 'Is each worth noting and reporting, or normal work?', categories: ['Note and report', 'Normal work'], items: [
      { text: 'A yard worker asks which trailers hold electronics tonight; they don\'t handle loads', answer: 'Note and report', why: 'Asking for load details outside their role.' },
      { text: 'A dispatcher asks you for the ETA on their own load', answer: 'Normal work', why: 'Asking about their own load is part of their job.' },
      { text: 'Fuel card used for 300 gallons on a truck with a 150-gallon tank', answer: 'Note and report', why: 'Doesn\'t fit the truck.' },
      { text: 'A coworker asks to use your login "just for five minutes"', answer: 'Note and report', why: 'Hides who did what; say no.' },
      { text: 'The night shift lead checks yard cameras during a round', answer: 'Normal work', why: 'Part of their role.' }
    ] } },
    { h: '2. Write the report' },
    { exercise: { type: 'multi', prompt: 'Which belong in your written report? Select all that apply.', options: [
      { text: 'Dates and times of what you saw', correct: true, why: 'Lets security check records.' },
      { text: 'Record numbers: PO, case, unit', correct: true, why: 'Record numbers are specific and checkable.' },
      { text: 'Your opinion of the person\'s character', correct: false, why: 'An opinion isn\'t a fact.' },
      { text: 'Exactly what was asked or done', correct: true, why: 'Facts in plain words.' },
      { text: 'What coworkers have said about them', correct: false, why: 'Secondhand talk is rumor, not evidence.' }
    ] } },
    { h: '3. Order the response' },
    { exercise: { type: 'order', prompt: 'You notice a repeated pattern. Put your steps in order.', items: ['Write down the facts with dates and times', 'Report to security, your manager or the ethics line', 'Keep it confidential', 'Carry on normally and report anything new'] } },
    { h: '4. The login request' },
    { exercise: { type: 'choose', prompt: 'A senior coworker asks for your password to "fix something quickly" while you are on break. You:', options: [
      { text: 'Say no politely and report the request', correct: true, why: 'Shared logins hide who did what.' },
      { text: 'Give it, then change it afterwards', correct: false, why: 'Actions are recorded as yours meanwhile.' },
      { text: 'Log in for them and watch the screen', correct: false, why: 'Still your login, their actions.' },
      { text: 'Give it because they are senior', correct: false, why: 'Rank doesn\'t change the rule.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Which report gives security the most to work with?', o: ['Dates, times and record numbers you saw', 'Your feeling that a person seems dishonest', 'What other coworkers say about the person', 'A summary of the person\'s recent behavior'], a: 0, e: 'Facts with dates, times and record numbers can be checked. Feelings, rumor and general behavior can\'t.' },
    { t: 'wwyd', q: 'You suspect a pattern in tire orders. A colleague asks what you think is going on. You:', o: ['Keep it confidential and say nothing', 'Share your concern so they can watch too', 'Ask them to check the records with you', 'Tell them who you suspect, in confidence'], a: 0, e: 'Discussing it can tip someone off or harm an innocent person. Report to security and keep it confidential.' },
    { t: 'scenario', q: 'Why shouldn\'t you search records you don\'t normally use to confirm a concern?', o: ['It can break policy and spoil an inquiry', 'Security prefers fewer records to review', 'Records are often wrong and can mislead', 'It takes too long during a busy shift'], a: 0, e: 'Investigating yourself can break access rules and damage the evidence or the case. Report and let security investigate.' }
  ],
  takeaways: ['Report facts, dates, times and record numbers, not conclusions.', 'Decline load-detail requests politely; note them.', 'Don\'t investigate, tip off or confront.'],
  tips: ['Keep a short dated note when something odd happens, in case it becomes a pattern.', 'Know where your company\'s ethics line or security contact is listed.'],
  mistakes: ['Writing opinions about a person instead of what you saw.', 'Talking about a concern with coworkers.']
});

/* ---------- Operations Advanced: Reefer, Flatbed and Special Loads ---------- */
deepen('opsadvanced.m1.l3', {
  minutes: 18,
  body: [
    { h: 'Read the instructions before the truck leaves' },
    { msg: { kind: 'note', title: 'Rate con instructions (example)', text: 'Commodity: fresh strawberries. Temp: 34°F CONTINUOUS. Pre-cool trailer to 34°F before arrival. Driver to record pulp temps on BOL. Download reefer data at delivery if requested.' } },
    { accordion: [
      { title: '34°F continuous', text: 'The unit holds 34°F with the fan running all the time. The driver doesn\'t switch to cycle to save fuel.' },
      { title: 'Pre-cool', text: 'The trailer must be at 34°F when it arrives, which takes time. Plan it into the pickup schedule.' },
      { title: 'Pulp temps on the BOL', text: 'The product temperature at loading. If strawberries load warm, the record shows the problem started at the shipper.' },
      { title: 'Reefer data download', text: 'Proof the unit held temperature. Claims and rejections are settled with it.' }
    ] },
    { h: 'A flatbed booking call' },
    { dialog: [
      ['Broker', 'I\'ve got 44,000 lb of steel coils, Gary to Louisville, tomorrow 07:00.'],
      ['You', 'Thanks. How many coils, and do they ship eye to the side or eye up? Any tarp requirement?'],
      ['Broker', 'Four coils, eye to the side, no tarp.'],
      ['You', 'Good. I\'ll confirm the driver has a coil rack setup and enough chains and binders for coils, then confirm within the hour.']
    ] },
    `Dispatch doesn\'t do the securement, but it checks the driver and trailer are set up for the commodity before saying yes. Coils, lumber and machinery have specific rules in 49 CFR 393 subpart I.`
  ],
  practiceTitle: 'Check before you book',
  practice: [
    { h: '1. Read the instruction' },
    { exercise: { type: 'extract', sourceLabel: 'Load instructions', source: 'Frozen chicken. Set point -10°F continuous. Pre-cool required. Seal number SL-55821 to be recorded on BOL. Delivery appt 05:30.', fields: [
      { label: 'Set point (°F)', accept: ['-10'] },
      { label: 'Mode', accept: ['continuous'] },
      { label: 'Seal number', accept: ['SL-55821', 'sl55821', '55821'] },
      { label: 'Delivery time', accept: ['05:30', '5:30', '0530'] }
    ] } },
    { h: '2. Who decides?' },
    { exercise: { type: 'classify', prompt: 'Is each decision for dispatch, or one to escalate?', categories: ['Dispatch checks it', 'Escalate to safety or the shipper'], items: [
      { text: 'Whether the driver has enough straps and edge protectors', answer: 'Dispatch checks it', why: 'Confirm equipment before booking.' },
      { text: 'A load turns out to be placarded hazmat', answer: 'Escalate to safety or the shipper', why: 'Endorsements and rules need safety.' },
      { text: 'Whether to run produce in cycle mode instead of continuous', answer: 'Escalate to safety or the shipper', why: 'The shipper set the mode; only they change it.' },
      { text: 'Pre-cool time needed before pickup', answer: 'Dispatch checks it', why: 'Plan it into the schedule.' },
      { text: 'An oversize load that may need permits', answer: 'Escalate to safety or the shipper', why: 'Permits and routes need specialists.' }
    ] } },
    { h: '3. Booking questions' },
    { exercise: { type: 'multi', prompt: 'A broker offers a flatbed load. What do you ask before accepting? Select all that apply.', options: [
      { text: 'Commodity, weight and how many pieces', correct: true, why: 'These decide the securement plan.' },
      { text: 'Tarp required?', correct: true, why: 'Needs tarps on the truck.' },
      { text: 'Dimensions: any width or height over legal limits?', correct: true, why: 'Oversize loads need permits before they move.' },
      { text: 'The driver\'s favorite route', correct: false, why: 'Not a booking question.' },
      { text: 'Loading by crane or forklift, and at what times', correct: true, why: 'Affects timing and trailer type.' },
      { text: 'The broker\'s office location', correct: false, why: 'Where the broker sits doesn\'t change securement or equipment.' }
    ] } },
    { h: '4. The mode change' },
    { exercise: { type: 'choose', prompt: 'A driver wants to switch a "continuous" produce load to cycle mode to save fuel. You:', options: [
      { text: 'Keep it on continuous as the instructions say', correct: true, why: 'The shipper set it; a change risks the load and a claim.' },
      { text: 'Allow it at night when it is cooler', correct: false, why: 'Still against the instructions.' },
      { text: 'Allow it if fuel is below half', correct: false, why: 'Fuel level doesn\'t change the instruction.' },
      { text: 'Let the driver decide', correct: false, why: 'The driver doesn\'t change shipper settings.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Why record pulp temperatures on the BOL at loading?', o: ['They show if product loaded warm', 'Receivers need them to book the dock', 'They replace the reefer data download', 'They decide the reefer\'s set point'], a: 0, e: 'Pulp temps show the product\'s temperature at loading. If it loaded warm, the record protects the carrier.' },
    { t: 'wwyd', q: 'A broker offers 4 steel coils on a flatbed. Before accepting you:', o: ['Confirm the driver\'s coil securement equipment', 'Accept, since the driver handles securement', 'Ask the broker to secure the load', 'Book a tarp to cover the coils'], a: 0, e: 'Dispatch confirms the truck is set up for coils before saying yes. Securement is done by the driver to federal rules.' },
    { t: 'scenario', q: 'What does "pre-cool" on a reefer load mean for dispatch?', o: ['Time to cool the trailer before pickup', 'The driver cools the load after loading', 'The shipper cools the dock before loading', 'A note that the load can be colder'], a: 0, e: 'The trailer must reach the set point before arrival, which takes time to plan.' }
  ],
  takeaways: ['Read set point, mode, pre-cool and records before dispatch.', 'Confirm flatbed equipment for the commodity before booking.', 'Escalate hazmat, oversize and instruction changes.'],
  tips: ['Paste the load instructions into the driver\'s dispatch message word for word.', 'Ask for seal numbers on every reefer load.'],
  mistakes: ['Letting a driver switch modes to save fuel.', 'Booking a flatbed load before checking equipment.']
});

/* ---------- After-Hours Advanced: Tows ---------- */
deepen('afhadvanced.m2.l2', {
  minutes: 18,
  body: [
    { h: 'The tow call' },
    { dialog: [
      ['You', 'Hi, this is the after-hours desk at Ridgeline Freight. We need a heavy-duty tow.'],
      ['Tow company', 'What\'s the unit and where?'],
      ['You', 'Day cab tractor with a loaded 53-foot dry van, about 70,000 lb total. I-40 westbound, mile 287, right shoulder, upright. Front axle damage: the truck won\'t roll on its front wheels.'],
      ['Tow company', 'We\'ll need an under-lift heavy wrecker. Destination?'],
      ['You', 'To be confirmed with my team leader. Likely Midway Truck Center, 22 miles. What\'s your estimate, and what does it include?'],
      ['Tow company', '$650 hook-up, $9 a loaded mile, plus $175 an hour on scene after the first hour.'],
      ['You', 'Thanks. Please send that in writing; I\'ll call back in 15 minutes with approval.']
    ] },
    { h: 'The request your leader approves' },
    { compare: {
      yes: { title: 'Ready to approve', items: ['"T-640 loaded dry van, front axle damage after a pothole, won\'t roll: road service can\'t fix it on site. Big Rig Towing, heavy wrecker, ETA 50 min. $650 hook + $9/mi × 22 mi ≈ $850 + scene time. To Midway Truck Center. Load: recover to TR-212 at Midway tomorrow 08:00; broker to be told by dispatch."'] },
      no: { title: 'Not ready', items: ['"T-640 needs a tow, they quoted around $900, OK?"'] }
    } },
    { h: 'Police-ordered tows' },
    { ul: ['Record: the agency, the tow company, where the truck and load go, the release contact.', 'Tell your team leader at once: storage fees grow daily.', 'Verify any payment demand through the police agency or a number you looked up yourself.'] }
  ],
  practiceTitle: 'Order the right tow',
  practice: [
    { h: '1. Brief the tow company' },
    { exercise: { type: 'multi', prompt: 'What does the tow company need? Select all that apply.', options: [
      { text: 'Loaded or empty, and approximate weight', correct: true, why: 'Decides the wrecker size.' },
      { text: 'Exact position: shoulder, lane, ditch, rollover', correct: true, why: 'Equipment and traffic control.' },
      { text: 'Whether the truck rolls', correct: true, why: 'Lift, dolly or drive-shaft removal.' },
      { text: 'Any spill or hazmat', correct: true, why: 'Spills change the cleanup and permits needed.' },
      { text: 'The driver\'s pay rate', correct: false, why: 'Pay has nothing to do with the tow.' },
      { text: 'The load\'s destination customer', correct: false, why: 'The tow company needs scene facts, not the customer.' }
    ] } },
    { h: '2. Tow or repair on site?' },
    { exercise: { type: 'classify', prompt: 'What does each situation most likely need?', categories: ['Road service on site', 'Tow'], items: [
      { text: 'Flat trailer tire on the shoulder', answer: 'Road service on site', why: 'Changed where it sits.' },
      { text: 'Front axle bent, truck won\'t roll', answer: 'Tow', why: 'Can\'t be fixed on the roadside.' },
      { text: 'Engine failure with metal in the oil', answer: 'Tow', why: 'Internal engine damage needs a shop, so tow.' },
      { text: 'Dead batteries in the cold', answer: 'Road service on site', why: 'A jump or new batteries.' }
    ] } },
    { h: '3. Take the estimate' },
    { exercise: { type: 'extract', sourceLabel: 'What the tow company said', source: 'Hook-up is seven hundred, then eight dollars a mile, it\'s thirty miles to the shop. First hour on scene included. Job number BT-9082.', fields: [
      { label: 'Hook-up ($)', accept: ['700'] },
      { label: 'Mileage charge ($)', accept: ['240'] },
      { label: 'Total before extra time ($)', accept: ['940'] },
      { label: 'Job number', accept: ['BT-9082', 'bt9082', '9082'] }
    ] } },
    { h: '4. The suspicious caller' },
    { exercise: { type: 'choose', prompt: 'A caller says they have "your truck on the hook" and need a card payment now to release it. You:', options: [
      { text: 'Verify through the police agency or a number you looked up', correct: true, why: 'Payment demands can be scams.' },
      { text: 'Pay now to avoid storage fees', correct: false, why: 'You don\'t authorize payments, and it may be a scam.' },
      { text: 'Give them the load details to confirm it\'s yours', correct: false, why: 'Never share load details with an unverified caller.' },
      { text: 'Tell them to call the driver', correct: false, why: 'Sending them to the driver verifies nothing.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Hook-up $650, $9 per loaded mile, 22 miles. What is the tow before scene time?', o: ['$848', '$650', '$198', '$1,048'], a: 0, e: '$650 + 22 × $9 ($198) = $848. $650 and $198 are each one part only; $1,048 adds an extra $200.' },
    { t: 'wwyd', q: 'After a crash, police called their own tow. You:', o: ['Record the tow details and tell your leader', 'Call your preferred tow company to take over', 'Wait until morning, since police handle it', 'Pay the tow company to release the truck'], a: 0, e: 'You may not choose a police rotation tow. Record the company, destination and release contact and tell your team leader: fees grow daily and the load needs protecting.' },
    { t: 'scenario', q: 'What must a tow request include about the load?', o: ['What happens to it: recovery or transfer', 'The load\'s value, for the tow company', 'Only the trailer number', 'Nothing: the load is dispatch\'s job'], a: 0, e: 'Your team leader needs the plan for the load as well as the truck: recovery, transfer and who tells the customer.' }
  ],
  takeaways: ['Brief weight, position, damage, rolling and spills.', 'Request: why tow, company, estimate, destination, load plan.', 'Police tows: record and tell your leader; verify payment demands.'],
  tips: ['Ask for the estimate in writing, with what it includes.', 'Check the destination shop can take the truck before the tow leaves.'],
  mistakes: ['Approving a tow yourself when the leader doesn\'t answer.', 'Paying a caller who claims to hold the truck.']
});

/* ---------- Maintenance Expert: Warranty Claims ---------- */
deepen('expert.m6.l2', {
  minutes: 18,
  body: [
    { h: 'Spotting a warranty case' },
    `Every repair over your threshold gets one question before you approve it: **was this part or system repaired recently?** Check the unit's history for the same system in the last 12 months or so, then compare with the warranty terms.`,
    { table: { head: ['Unit', 'Repair now', 'History', 'Warranty?'], rows: [
      ['T-126', 'Starter, no-start', 'Starter replaced 4 months / 13,700 mi ago (RO 7731)', 'Likely: ask the shop'],
      ['T-140', 'Brake pads', 'Pads replaced 2 years ago', 'Unlikely: normal wear'],
      ['T-133', 'Water pump leak', 'New truck, 60,000 mi, base warranty', 'Likely: manufacturer warranty'],
      ['TR-415', 'Damaged door after a dock hit', 'None', 'No: damage, not a defect']
    ] } },
    { h: 'The call to the shop' },
    { dialog: [
      ['You', 'Hi Mike, T-126 is back with a no-start. Your RO 7731 replaced the starter on Feb 14 at 388,400 miles; it\'s at 402,100 now.'],
      ['Shop', 'Let me pull it up. Yes, that\'s our part, 12 months parts and labor.'],
      ['You', 'Great. Please diagnose under warranty and confirm coverage before any other work, and keep the failed part.'],
      ['Shop', 'Will do. I\'ll call with the diagnosis.']
    ] },
    { callout: { kind: 'info', title: 'Record the outcome', text: 'Approved, partly approved or denied, the amount recovered and the reason. Denials teach you which vendors or parts fail and why.' } }
  ],
  practiceTitle: 'Claim it and track it',
  practice: [
    { h: '1. Warranty or not?' },
    { exercise: { type: 'classify', prompt: 'Is each repair worth a warranty check?', categories: ['Check warranty', 'Not a warranty case'], items: [
      { text: 'Alternator fails 5 months after a shop replaced it', answer: 'Check warranty', why: 'Recent repair of the same part.' },
      { text: 'Mirror broken by a driver backing into a pole', answer: 'Not a warranty case', why: 'Damage, not a defect.' },
      { text: 'Turbo fails on a 9-month-old truck', answer: 'Check warranty', why: 'Likely under manufacturer warranty.' },
      { text: 'Tires worn after 120,000 miles', answer: 'Not a warranty case', why: 'Tread worn out after long service is normal wear, not a defect.' }
    ] } },
    { h: '2. Build the packet' },
    { exercise: { type: 'multi', prompt: 'What goes in the claim packet? Select all that apply.', options: [
      { text: 'VIN and mileage at failure', correct: true, why: 'Proves timing and identity.' },
      { text: 'The original repair order', correct: true, why: 'Shows the earlier repair.' },
      { text: 'Technician diagnosis and fault codes', correct: true, why: 'What failed and why.' },
      { text: 'The failed part, if requested', correct: true, why: 'Many claims need it.' },
      { text: 'The driver\'s opinion of the shop', correct: false, why: 'Opinions aren\'t evidence for a claim.' },
      { text: 'The shop\'s rate card for other jobs', correct: false, why: 'Other jobs don\'t support a claim about this failure.' }
    ] } },
    { h: '3. Work out the gap' },
    { exercise: { type: 'extract', sourceLabel: 'Repair history', source: 'Original repair: RO 5521, 03/02, 211,500 mi, water pump. Failure now: 08/02, 236,300 mi.', fields: [
      { label: 'Months since repair', accept: ['5'] },
      { label: 'Miles since repair', accept: ['24800', '24,800'] }
    ] } },
    { h: '4. Order the claim' },
    { exercise: { type: 'order', prompt: 'Put the warranty steps in order.', items: ['Check the unit\'s history for the same part', 'Tell the shop the original RO and ask for warranty diagnosis', 'Ask them to keep the failed part', 'Record the outcome and amount recovered'] } }
  ],
  checks: [
    { t: 'scenario', q: 'Which repair is most likely a warranty case?', o: ['An alternator failing 5 months after a swap', 'Brake pads worn out after two years of use', 'A trailer door bent in a dock collision', 'Drive tires worn down at 120,000 miles'], a: 0, e: 'A recently replaced part failing early is the classic warranty case. Wear and damage usually aren\'t covered.' },
    { t: 'wwyd', q: 'A shop plans to scrap a failed part from a possible warranty repair. You:', o: ['Ask them to keep it until the claim is decided', 'Let them scrap it, since photos are enough', 'Ask the driver to take it home', 'Have it shipped to the dispatcher'], a: 0, e: 'Many claims need the failed part. Ask the shop up front to keep it.' },
    { t: 'scenario', q: 'Why record denied warranty claims as well as approved ones?', o: ['Denials show which parts or vendors fail and why', 'Denied claims can be resubmitted every month', 'Insurance requires a list of denials', 'They lower the fleet\'s repair costs'], a: 0, e: 'The reasons for denials teach you which terms, vendors and parts to watch.' }
  ],
  takeaways: ['Before approving a repair, check for a recent repair of the same part.', 'Give the shop the original RO and ask to keep the failed part.', 'Record every outcome and amount recovered.'],
  tips: ['Set a dollar threshold above which every repair gets a warranty check.', 'Keep warranty terms for your main vendors in one place.'],
  mistakes: ['Approving a repeat repair without checking history.', 'Letting the failed part be scrapped before the claim is settled.']
});

/* ---------- Security Advanced: Parked Trailers and Yard Checks ---------- */
deepen('secadvanced.m2.l1', {
  minutes: 18,
  body: [
    { h: 'Running a yard check' },
    `A yard check compares two lists: what the system says is in the yard, and what is physically there. The differences are your to-do list.`,
    { table: { head: ['System says', 'Yard check finds', 'What it means'], rows: [
      ['TR-118 in yard, loaded, seal 44120', 'Not found', 'Missing: start the missing-asset checks now'],
      ['TR-205 in yard, empty', 'Here, empty', 'Matches'],
      ['TR-310 at Midway shop', 'Here in the yard', 'Missed move or record error: fix the system'],
      ['—', 'Unknown trailer, no company markings', 'Report to security: possible stolen or staged unit'],
      ['TR-402 loaded, seal 55381', 'Here, seal 55318', 'Seal number mismatch: possible tampering']
    ] } },
    { h: 'Releasing a unit at a vendor' },
    `Thieves use vendor pickups: they call a shop, say they are "picking up for the company", and drive away with a repaired truck. Releases go only to the driver your company named, checked against what you sent.`,
    { dialog: [
      ['Shop', 'There\'s a driver here for T-640. Says the original guy got sick.'],
      ['You', 'Thanks for checking. Please don\'t release it yet. What name and company does he give, and is he driving one of our trucks?'],
      ['Shop', 'Says he\'s Ray from a contract carrier. Came in a pickup.'],
      ['You', 'That\'s not who we sent. Please keep the truck and keys. I\'ll confirm with dispatch through our own system and call you back within 15 minutes.']
    ] },
    { callout: { kind: 'warning', title: 'Change of driver = re-verify', text: 'Any change to who collects a unit is checked again through your own records, not through the person who showed up or a number they give.' } }
  ],
  practiceTitle: 'Check the yard',
  practice: [
    { h: '1. What does each finding mean?' },
    { exercise: { type: 'classify', prompt: 'Classify each yard check finding.', categories: ['Matches', 'Fix the record', 'Report to security'], items: [
      { text: 'Trailer the system lists here is here, empty as recorded', answer: 'Matches', why: 'Record and yard match, so no action is needed.' },
      { text: 'Trailer the system lists at a shop is in the yard', answer: 'Fix the record', why: 'A missed move in the system; fix the record.' },
      { text: 'Unknown tractor with no plates parked at the back', answer: 'Report to security', why: 'An unknown unit on site goes to security.' },
      { text: 'Seal number on a loaded trailer differs from the BOL', answer: 'Report to security', why: 'A seal mismatch can mean tampering.' },
      { text: 'Loaded trailer listed here is not found', answer: 'Report to security', why: 'Possibly stolen after quick checks.' }
    ] } },
    { h: '2. Lock it right' },
    { exercise: { type: 'multi', prompt: 'A loaded trailer is dropped in an open lot for the weekend. Which measures help? Select all that apply.', options: [
      { text: 'Kingpin lock', correct: true, why: 'Stops a tractor coupling.' },
      { text: 'Glad-hand lock', correct: true, why: 'Brakes can\'t be released.' },
      { text: 'Doors backed against a wall or another trailer', correct: true, why: 'Doors that can\'t open protect the load.' },
      { text: 'A note on the windshield saying it\'s locked', correct: false, why: 'A note gives no protection.' },
      { text: 'Recorded seal number checked on Monday', correct: true, why: 'Checking the seal shows any tampering.' },
      { text: 'Parked under a light with the doors facing the road', correct: false, why: 'Doors facing out are easier to open; back them against something.' }
    ] } },
    { h: '3. Release steps' },
    { exercise: { type: 'order', prompt: 'A shop says a driver is there to collect your truck. Put your steps in order.', items: ['Ask the shop to hold the truck and keys', 'Get the name, company and vehicle of the person there', 'Compare with the release you sent, using your own records', 'Confirm or refuse the release to the shop', 'Record the result in the case'] } },
    { h: '4. The sick driver story' },
    { exercise: { type: 'choose', prompt: 'A caller says the assigned driver is sick and gives a new name for the pickup. You:', options: [
      { text: 'Check the change with dispatch through your own system', correct: true, why: 'Any change is re-verified independently.' },
      { text: 'Update the release with the new name', correct: false, why: 'You haven\'t verified who is calling.' },
      { text: 'Call the number the caller gives to confirm', correct: false, why: 'That number may be the thief\'s.' },
      { text: 'Release if the new driver has a CDL', correct: false, why: 'A CDL doesn\'t prove they were sent.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A yard check finds a loaded trailer whose seal number differs from the BOL. What does it suggest?', o: ['Possible tampering: report to security', 'A clerical typo that can wait a week', 'The receiver changed the seal on delivery', 'The trailer is ready for its next load'], a: 0, e: 'A mismatch can mean the trailer was opened and resealed. Report it so security can check before it moves.' },
    { t: 'wwyd', q: 'A shop says a different driver has come for your repaired truck. You:', o: ['Ask them to hold it while you verify', 'Approve, since the shop knows the truck', 'Ask the driver for their CDL number', 'Release it and tell dispatch afterwards'], a: 0, e: 'Hold the unit and verify through your own records. A changed driver is a known theft method.' },
    { t: 'scenario', q: 'Why run yard checks after weekends and holidays?', o: ['Units sit unwatched longest then', 'Drivers prefer Monday morning pickups', 'Insurance only covers checked trailers', 'Seals expire after two days'], a: 0, e: 'Long periods without activity give thieves time. Checking right after finds losses early.' }
  ],
  takeaways: ['A yard check compares system and yard; differences are the to-do list.', 'Unknown units and seal mismatches go to security.', 'Any change of who collects a unit is re-verified through your own records.'],
  tips: ['Print the system list before the walk and mark each unit.', 'Record seal numbers on every loaded trailer you drop.'],
  mistakes: ['Fixing a missing trailer in the system instead of finding it.', 'Accepting a new pickup name from the person asking for the unit.']
});

/* ---------- Security Advanced: A Missing or Stolen Unit ---------- */
deepen('secadvanced.m2.l2', {
  minutes: 18,
  body: [
    { h: 'The first 30 minutes' },
    { table: { head: ['Time', 'Check', 'Result'], rows: [
      ['07:05', 'Yard check: TR-118 not found', 'Start checks'],
      ['07:08', 'Tracking: last ping 02:14 Sat, I-55 exit 12, 40 miles away', 'Moved while yard was closed'],
      ['07:12', 'Dispatch history: last drop Friday 18:30 here, no load since', 'Nobody planned a move'],
      ['07:18', 'Called the other terminal and the shop: not there', 'Not misplaced'],
      ['07:25', 'Last driver: dropped it Friday, locked, seal 44120', 'Confirms it was here'],
      ['07:30', 'Escalate to security as possibly stolen, with the details pack', 'Security calls police']
    ] } },
    `Quick, organized checks within your procedure's time limit, then escalation. Every hour lost makes recovery harder.`,
    { h: 'The report call' },
    { dialog: [
      ['You', 'Security, this is the yard desk. TR-118, a loaded 53-foot dry van, is missing from the Memphis yard. Last tracking ping Saturday 02:14 at I-55 exit 12. Load is 22 pallets of small appliances, value about $180,000, seal 44120, BOL 99820.'],
      ['Security', 'VIN and plate?'],
      ['You', 'VIN ending 4471, Tennessee plate on the asset record. I\'ve put the full details pack in case 31877.'],
      ['Security', 'Good. I\'m calling the police now. Don\'t send anyone to the location.']
    ] },
    { callout: { kind: 'safety', title: 'Never self-recover', text: 'Tracking may show a stolen trailer nearby. Don\'t send a driver to fetch it: thieves may be present, and police need to handle the scene.' } }
  ],
  practiceTitle: 'Confirm and report',
  practice: [
    { h: '1. Checks first' },
    { exercise: { type: 'order', prompt: 'A trailer is missing from the yard check. Put the checks in order.', items: ['Check tracking: last location and time', 'Check dispatch history: last load and drop', 'Call the last customer, yard or vendor', 'Ask the last driver', 'Escalate to security if not found in the time limit'] } },
    { h: '2. Build the details pack' },
    { exercise: { type: 'multi', prompt: 'Which belong in the details pack for police and insurers? Select all that apply.', options: [
      { text: 'VIN and license plate', correct: true, why: 'Go into the national stolen-vehicle database.' },
      { text: 'Last known location and time', correct: true, why: 'Where to start looking.' },
      { text: 'Cargo, quantity, value, seal and BOL', correct: true, why: 'Insurers and police need them.' },
      { text: 'Who last had it and when', correct: true, why: 'It builds the timeline for police.' },
      { text: 'The driver\'s guess about who took it', correct: false, why: 'Guesses are speculation, not evidence.' },
      { text: 'The driver\'s salary', correct: false, why: 'Pay has nothing to do with finding the trailer.' }
    ] } },
    { h: '3. Where does each detail come from?' },
    { exercise: { type: 'classify', prompt: 'Where do you find each detail?', categories: ['Asset record', 'Telematics', 'Dispatch and shipping papers'], items: [
      { text: 'VIN, make and year', answer: 'Asset record', why: 'Maintenance or asset system.' },
      { text: 'Last ping location and time', answer: 'Telematics', why: 'Telematics records the last position.' },
      { text: 'Seal number and BOL', answer: 'Dispatch and shipping papers', why: 'They come from the load\'s shipping papers.' },
      { text: 'Cargo value and quantity', answer: 'Dispatch and shipping papers', why: 'From the BOL and invoice.' }
    ] } },
    { h: '4. The tempting offer' },
    { exercise: { type: 'choose', prompt: 'Tracking shows the stolen trailer in a lot 20 minutes away. A driver offers to go and get it. You:', options: [
      { text: 'Give the location to security and police; nobody goes', correct: true, why: 'Recovery is for police.' },
      { text: 'Let the driver go with a colleague', correct: false, why: 'Two people are still unsafe; leave recovery to police.' },
      { text: 'Let the driver watch from a distance', correct: false, why: 'Still puts them at risk.' },
      { text: 'Wait to see if it moves again', correct: false, why: 'Pass it on now.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A trailer isn\'t in the yard. Tracking shows it moved at 02:14 Saturday with no planned load. What next?', o: ['Finish quick checks, then escalate', 'Fix the record to show it at a customer', 'Wait until Monday for the last driver', 'Send a driver to the last ping location'], a: 0, e: 'An unplanned move while the yard was closed is a strong warning. Finish the quick checks within the time limit and escalate.' },
    { t: 'wwyd', q: 'Security asks for the stolen trailer\'s details. You give:', o: ['VIN, plate, last location, cargo, seal', 'The trailer number and its last driver', 'The driver\'s phone number and address', 'A photo of a similar trailer in the yard'], a: 0, e: 'VIN and plate go into the national database; location, cargo and seal help police and insurers.' },
    { t: 'scenario', q: 'You can see a stolen trailer on tracking. Why do police recover it, rather than your driver?', o: ['Thieves may be there; police handle it', 'Drivers aren\'t insured for recoveries', 'The trailer may be evidence-locked', 'Tracking is often wrong by miles'], a: 0, e: 'It can be dangerous, and police need to handle the scene. Give them the live location.' }
  ],
  takeaways: ['Check tracking, dispatch history, last vendor and driver quickly.', 'Escalate within your time limit with a full details pack.', 'Never send anyone to recover a stolen unit.'],
  tips: ['Keep a details-pack template with VIN, plate, cargo and seal fields.', 'Log every check with its time in the case.'],
  mistakes: ['Waiting days to see if a trailer turns up.', 'Sending a driver to the tracking location.']
});

/* ---------- Safety Expert: Reading Trends ---------- */
deepen('safexpert.m2.l2', {
  minutes: 18,
  body: [
    { h: 'Normalize before you compare' },
    `Counts grow when the fleet grows. Compare **rates**, usually incidents per million miles, so a bigger year doesn\'t look worse just because trucks drove more.`,
    { table: { head: ['Year', 'Crashes', 'Miles', 'Per million miles'], rows: [
      ['Last year', '12', '6.0 million', '2.0'],
      ['This year', '15', '9.0 million', '1.7']
    ] } },
    `More crashes, but a lower rate: the fleet drove 50% more miles. The honest summary is "slightly better", not "25% worse".`,
    { h: 'Presenting it to leadership' },
    { tabs: [
      { label: 'Alarm', body: [
        { dialog: [['Safety lead', 'Crashes are up 25%. We have a serious problem.'], ['Ops director', 'So what do we cut?']] },
        { ul: ['Count without miles.', 'No cause, no plan.'] }
      ] },
      { label: 'Evidence', body: [
        { dialog: [['Safety lead', 'Crash count rose from 12 to 15, but miles rose 50%, so the rate per million miles fell from 2.0 to 1.7. The biggest cost is rear-ends: 48% of claims from 6 crashes. I propose following-distance coaching for the drivers with the most forward-collision alerts, and we review in six months.'], ['Ops director', 'Makes sense. What do you need?']] },
        { ul: ['Normalized, ranked, with a plan and a review date.'] }
      ] }
    ] }
  ],
  practiceTitle: 'Read the numbers',
  practice: [
    { h: '1. Work the rate' },
    { exercise: { type: 'extract', sourceLabel: 'Fleet data', source: 'This year: 8 preventable crashes in 4.0 million miles. Last year: 6 in 2.5 million miles.', fields: [
      { label: 'This year per million miles', accept: ['2', '2.0'] },
      { label: 'Last year per million miles', accept: ['2.4'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '8 ÷ 4.0 = 2.0 per million miles; 6 ÷ 2.5 = 2.4. More crashes this year, but a lower rate.' }] },
    { h: '2. Trend or noise?' },
    { exercise: { type: 'classify', prompt: 'Is each a trend worth acting on, or too little data?', categories: ['Act on it', 'Too little data yet'], items: [
      { text: '2 crashes this month after 0 last month, 30-truck fleet', answer: 'Too little data yet', why: 'Small numbers swing a lot in a small fleet.' },
      { text: 'Backing incidents up in 9 of the last 12 months', answer: 'Act on it', why: 'A sustained pattern over a year is worth acting on.' },
      { text: 'One driver with 3 hard-braking events in a day', answer: 'Too little data yet', why: 'Coach, but not a fleet trend.' },
      { text: 'Rear-ends cause half of claim cost over 12 months', answer: 'Act on it', why: 'A clear cost concentration over a year shows where to act.' }
    ] } },
    { h: '3. Plan steps' },
    { exercise: { type: 'order', prompt: 'Put the trend-to-plan steps in order.', items: ['Check the data: enough points, normalized, same definitions', 'Rank by severity and frequency', 'Choose controls for the top items', 'Set a review date and a measure'] } },
    { h: '4. Pick the control' },
    { exercise: { type: 'choose', prompt: 'Most backing incidents happen at two customer docks at night. Which control fits best?', options: [
      { text: 'Get-out-and-look rule at those docks, plus asking about lighting', correct: true, why: 'Targets where and when it happens.' },
      { text: 'Fleet-wide backing video for all drivers', correct: false, why: 'Broad; misses the location cause.' },
      { text: 'Disciplining any driver who backs into something', correct: false, why: 'Punishes without fixing the cause.' },
      { text: 'Stop serving those customers', correct: false, why: 'Too drastic before trying controls.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Crashes rose from 12 to 15, while miles rose from 6 to 9 million. What happened to the rate?', o: ['It fell, from 2.0 to 1.7 per million', 'It rose 25%, matching the count', 'It stayed the same at 2.0 per million', 'It can\'t be worked out from this'], a: 0, e: '12 ÷ 6 = 2.0; 15 ÷ 9 ≈ 1.7. The count rose, but the rate per million miles fell.' },
    { t: 'wwyd', q: 'Leadership asks if safety is getting worse. You present:', o: ['Rates, top causes and a dated plan', 'The raw count of crashes this year', 'A list of drivers involved in crashes', 'Industry averages from a news article'], a: 0, e: 'Normalized rates, ranked causes and a plan let leadership decide. Raw counts mislead and names don\'t explain causes.' },
    { t: 'scenario', q: 'Why compare incidents per million miles instead of counts?', o: ['Counts rise as the fleet drives more', 'Insurers only accept per-mile figures', 'It makes the numbers look smaller', 'Counts can\'t be split by type'], a: 0, e: 'Normalizing removes the effect of fleet size and miles driven, so years can be compared fairly.' }
  ],
  takeaways: ['Compare rates per million miles, not raw counts.', 'Small numbers swing: use rolling 12 months.', 'Present rate, top causes, plan and review date.'],
  tips: ['Keep the same incident definitions year to year.', 'Show frequency and cost side by side when ranking.'],
  mistakes: ['Calling a trend from one or two months.', 'Comparing counts across years with different miles.']
});

/* ---------- Security Expert: Vetting Carriers, Brokers and Vendors ---------- */
deepen('secexpert.m1.l3', {
  minutes: 19,
  body: [
    { h: 'A vetting call' },
    { dialog: [
      ['Caller', 'Hi, Kestrel Freight Lines here, MC 0774512. We\'d like to take your Atlanta load tonight.'],
      ['You', 'Thanks. I\'ll run our checks. What email and phone will you use?'],
      ['Caller', 'dispatch.kestrelfreight@freemail.example, 404-555-0182.'],
      ['You (checking FMCSA)', 'The record for MC 0774512 shows a different phone number and a company domain. Contact details changed six days ago.'],
      ['You', 'I\'ll call you back on the number on your FMCSA registration before we go further.']
    ] },
    `Three red flags in one call: a free email address, a phone that doesn\'t match the record, and a very recent contact change. Calling the number on the record reaches the real company, who may not know anything about this call.`,
    { h: 'Red flags by weight' },
    { accordion: [
      { title: 'Stop and verify', text: 'Contact details that don\'t match FMCSA; recent change of contact or address; insurance you can\'t confirm with the agent; requests to change pickup arrangements at the last minute.' },
      { title: 'Look closer', text: 'Very new authority; free or lookalike email domains; unusually low rates on high-value freight; pressure to skip steps.' },
      { title: 'Normal', text: 'An established carrier whose details match, insurance confirmed with the agent, and no changes.' }
    ] },
    { callout: { kind: 'info', title: 'Record the vetting', text: 'Write what you checked, the result, the date and who checked. If something goes wrong later, it shows the steps were followed.' } }
  ],
  practiceTitle: 'Vet before you book',
  practice: [
    { h: '1. How serious?' },
    { exercise: { type: 'classify', prompt: 'Sort each finding.', categories: ['Stop and verify', 'Look closer', 'Normal'], items: [
      { text: 'Phone in the email differs from the FMCSA record', answer: 'Stop and verify', why: 'A contact that differs from FMCSA\'s record is a classic identity-theft sign.' },
      { text: 'Authority granted 5 weeks ago', answer: 'Look closer', why: 'New isn\'t bad, but check more.' },
      { text: 'Ten-year carrier, details match, insurance confirmed', answer: 'Normal', why: 'All checks pass, so proceed normally.' },
      { text: 'Contact email changed on the record 3 days ago', answer: 'Stop and verify', why: 'Hijacks often start with contact changes.' },
      { text: 'Lookalike domain: kestrel-frieght.example (the real one is kestrelfreight.example)', answer: 'Look closer', why: 'Compare with the real domain.' }
    ] } },
    { h: '2. Verify insurance' },
    { exercise: { type: 'choose', prompt: 'A new carrier sends a PDF insurance certificate. How do you verify it?', options: [
      { text: 'Call the agent listed, using a number you look up yourself', correct: true, why: 'A number you find yourself gives independent confirmation.' },
      { text: 'Check the PDF looks professional', correct: false, why: 'PDFs are easy to fake.' },
      { text: 'Call the number printed on the certificate', correct: false, why: 'It may be fake too.' },
      { text: 'Ask the carrier to confirm by email', correct: false, why: 'The carrier confirming itself proves nothing.' }
    ] } },
    { h: '3. Vetting steps' },
    { exercise: { type: 'order', prompt: 'Put the vetting steps in order.', items: ['Look up the USDOT/MC number on FMCSA records', 'Compare the contact details you were given', 'Call the number on the record', 'Verify insurance with the agent', 'Record what you checked and the result'] } },
    { h: '4. Vendors too' },
    { exercise: { type: 'multi', prompt: 'A new repair vendor will hold your loaded trailers overnight. What do you check? Select all that apply.', options: [
      { text: 'The business is real: looked up independently', correct: true, why: 'Not from their own message.' },
      { text: 'Secure parking: fenced, lit, cameras', correct: true, why: 'Your freight sits there.' },
      { text: 'How they release units to drivers', correct: true, why: 'A common theft route.' },
      { text: 'How many social media followers they have', correct: false, why: 'Says nothing about security.' },
      { text: 'Their lowest hourly labor rate', correct: false, why: 'Price says nothing about how safe your freight is there.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A carrier\'s MC number is valid, but the phone and email don\'t match the record. What is the risk?', o: ['Someone may be using its identity', 'The company forgot to update its website', 'The authority is about to expire soon', 'FMCSA records are usually out of date'], a: 0, e: 'Valid number, wrong contacts is the classic identity-theft pattern. Call the number on the record.' },
    { t: 'wwyd', q: 'A long-trusted carrier changed its phone and email on its record last week. Before the next load you:', o: ['Re-verify through the old known contact', 'Book as usual, since you know them well', 'Book them, but only on a lower-value load', 'Remove them from your carrier list now'], a: 0, e: 'Recent contact changes are how hijacks start. Re-verify with someone you know at the company before booking.' },
    { t: 'scenario', q: 'Why record each vetting check?', o: ['It shows the steps were followed', 'FMCSA requires a copy within 24 hours', 'It speeds up the next load booking', 'Insurers ask for it on every load'], a: 0, e: 'A record of what was checked, when and by whom protects you if something goes wrong.' }
  ],
  takeaways: ['Check FMCSA, compare contacts, call the number on the record.', 'Verify insurance with the agent, not a PDF.', 'Recent contact changes call for re-verification.'],
  tips: ['Save known-good contacts for regular carriers outside email.', 'Use a short vetting checklist and attach it to the load.'],
  mistakes: ['Calling the number in the email to "verify".', 'Skipping checks for a familiar name.']
});

/* ---------- Maintenance Expert: Vendor Relationships ---------- */
deepen('expert.m5.l2', {
  minutes: 18,
  body: [
    { h: 'The performance conversation' },
    { dialog: [
      ['You', 'Thanks for taking the call, Dana. First, your turnaround this quarter is the best in our network, 4.1 hours average.'],
      ['Shop manager', 'Appreciate it.'],
      ['You', 'One concern: three of our last nine repairs came back within 30 days, T-120, T-126 and TR-540. I sent the case details yesterday.'],
      ['Shop manager', 'I looked. Two were the same brake adjustment issue on trailers; we\'ve retrained that tech.'],
      ['You', 'That helps. Can we agree you\'ll call us before closing any brake job on a trailer, and we review the comeback rate in 60 days?'],
      ['Shop manager', 'Deal.']
    ] },
    `Specific cases, the data shared beforehand, an agreed action and a review date. No threats, no vague complaints.`,
    { h: 'What partners owe each other' },
    { compare: {
      yes: { title: 'You give the vendor', items: ['Clear approval rules and limits', 'Fast decisions on estimates', 'Payment on agreed terms', 'Honest feedback, good and bad'] },
      no: { title: 'The vendor gives you', items: ['Diagnosis and estimate on time', 'Updates before the ETR passes', 'Complaint, cause, correction on every invoice', 'Fixes that stay fixed'] }
    } }
  ],
  practiceTitle: 'Manage the relationship',
  practice: [
    { h: '1. Which step on the ladder?' },
    { exercise: { type: 'classify', prompt: 'Which step fits each situation?', categories: ['Direct feedback', 'Improvement plan', 'Reduced volume'], items: [
      { text: 'One late diagnosis call this week', answer: 'Direct feedback', why: 'Specific case, same week.' },
      { text: 'Comebacks at 13% for a quarter after feedback', answer: 'Improvement plan', why: 'Agreed actions and a review date.' },
      { text: 'The improvement plan missed every target for 3 months', answer: 'Reduced volume', why: 'Fewer referrals until results improve.' }
    ] } },
    { h: '2. Write the message' },
    { exercise: { type: 'choose', prompt: 'Which message to a shop works best?', options: [
      { text: '"3 of our last 9 repairs came back within 30 days (T-120, T-126, TR-540). Can we review them together this week?"', correct: true, why: 'Specific, with a clear next step.' },
      { text: '"Your work has been bad lately, fix it."', correct: false, why: 'No examples and a hostile tone give the shop nothing to act on.' },
      { text: '"We\'re thinking of moving our work elsewhere."', correct: false, why: 'A threat with no data.' },
      { text: '"Some repairs had issues, FYI."', correct: false, why: 'No cases, no ask.' }
    ] } },
    { h: '3. Your side' },
    { exercise: { type: 'multi', prompt: 'What does the fleet owe a good vendor? Select all that apply.', options: [
      { text: 'Quick decisions on estimates', correct: true, why: 'Slow approvals look like slow repairs.' },
      { text: 'Payment on agreed terms', correct: true, why: 'Late payment damages priority.' },
      { text: 'Clear approval rules', correct: true, why: 'Clear rules mean no surprise work and no disputes later.' },
      { text: 'Unlimited approval for any repair', correct: false, why: 'Approvals stay controlled even for trusted vendors.' },
      { text: 'Every job sent to them without checking prices', correct: false, why: 'Even good vendors should stay competitive, so keep comparing.' }
    ] } },
    { h: '4. The review' },
    { exercise: { type: 'order', prompt: 'Put the quarterly vendor review in order.', items: ['Pull the scorecard data', 'Send it to the vendor before the meeting', 'Meet: strengths first, then concerns with cases', 'Agree actions and a review date', 'Record the outcome'] } }
  ],
  checks: [
    { t: 'scenario', q: 'What makes a performance conversation with a shop most likely to work?', o: ['Specific cases, data and a review date', 'A firm warning that work may move away', 'A long list of every past complaint', 'Waiting until the yearly contract talk'], a: 0, e: 'Specifics and data give the shop something to fix; a review date checks it worked.' },
    { t: 'wwyd', q: 'A shop fixed its comeback problem after an improvement plan. You:', o: ['Tell them, and keep sending work', 'Say nothing, since it\'s their job', 'Reduce their volume anyway', 'Ask for a discount as a reward'], a: 0, e: 'Recognizing improvement builds the relationship. Good and bad feedback both matter.' },
    { t: 'scenario', q: 'Approvals at the fleet take a day; the shop\'s repair takes two hours. How does it look on the scorecard?', o: ['As slow repair time, unless you split it', 'As fast service, since the work was quick', 'As a communication problem at the shop', 'It doesn\'t affect the scorecard'], a: 0, e: 'Arrival-to-release time includes your approval delay. Split waiting-for-approval out, or fix your side.' }
  ],
  takeaways: ['Bring specific cases, shared data, an action and a review date.', 'Climb the ladder only as far as needed.', 'Your side matters: fast approvals and payment on terms.'],
  tips: ['Start every review with what the vendor does well.', 'Track approval wait time separately from repair time.'],
  mistakes: ['Threatening to move work without data.', 'Blaming a shop for delays caused by slow approvals.']
});

/* ---------- After-Hours Beginner: Getting It All in the First Call ---------- */
deepen('afterhours.m2.l2', {
  minutes: 17,
  body: [
    { h: 'A complete first call' },
    { dialog: [
      ['Driver', 'Yeah, I got a flat on the trailer.'],
      ['You', 'Okay, let\'s get you sorted. Are you safely off the road? Truck and trailer numbers?'],
      ['Driver', 'On the shoulder, flashers on. T-512, trailer 5340.'],
      ['You', 'Which highway, which direction, and the nearest mile marker or exit?'],
      ['Driver', 'I-20 eastbound, just past mile 412.'],
      ['You', 'Which tire, and is it flat or shredded? Do you know the size?'],
      ['Driver', 'Right side, rear axle, outside. Shredded. 11R22.5 I think.'],
      ['You', 'Loaded or empty, and when\'s the delivery?'],
      ['Driver', 'Loaded, paper goods, 08:00 in Atlanta.'],
      ['You', 'Hours left today?'],
      ['Driver', 'About six.'],
      ['You', 'Let me read it back: T-512, trailer 5340, I-20 eastbound past mile 412, right rear outside trailer tire, shredded, 11R22.5, loaded, delivery 08:00, six hours left. Right?'],
      ['Driver', 'That\'s it.']
    ] },
    `One call, every field filled, read back. A vendor can drive straight there with the right tire.`,
    { h: 'Locations that work' },
    { compare: {
      yes: { title: 'Findable', items: ['I-20 eastbound, mile 412', 'Pilot, exit 87 off I-65, parked in row C', '1450 Industrial Pkwy, Dalton GA, at the back gate'] },
      no: { title: 'Not findable', items: ['Near Dallas', 'At a truck stop on I-65', 'Behind the warehouse'] }
    } }
  ],
  practiceTitle: 'Take the call',
  practice: [
    { h: '1. Take the details' },
    { exercise: { type: 'extract', sourceLabel: 'What the driver said', source: 'This is Marcus, truck 2207, pulling trailer 8814. I\'m on I-75 southbound around mile marker 186. Air leak, I can hear it hissing at the back. I\'m loaded, deliver at six.', fields: [
      { label: 'Truck', accept: ['2207'] },
      { label: 'Trailer', accept: ['8814'] },
      { label: 'Highway and direction', accept: ['I-75 southbound', 'i75 south', 'I-75 S'] },
      { label: 'Mile marker', accept: ['186'] }
    ] } },
    { h: '2. Findable?' },
    { exercise: { type: 'classify', prompt: 'Could a vendor drive straight to each location?', categories: ['Findable', 'Ask more'], items: [
      { text: 'I-40 westbound, mile 287, right shoulder', answer: 'Findable', why: 'Road, direction, mile marker.' },
      { text: 'Near Amarillo', answer: 'Ask more', why: 'A city, not a spot.' },
      { text: 'Love\'s at exit 74 off I-10, back row', answer: 'Findable', why: 'Business, exit and where in the lot.' },
      { text: 'On the highway going home', answer: 'Ask more', why: 'Which highway? Which direction?' }
    ] } },
    { h: '3. Fill the gaps' },
    { msg: { kind: 'note', title: 'Case note', text: 'T-618 · I-55 north mile 92 · reefer alarm · loaded' } },
    { exercise: { type: 'multi', prompt: 'What does this note still need? Select all that apply.', options: [
      { text: 'Set point and actual box temperature', correct: true, why: 'The gap between them shows how urgent the reefer is.' },
      { text: 'Is the reefer running?', correct: true, why: 'Shut down is worse.' },
      { text: 'Delivery appointment', correct: true, why: 'The appointment sets how urgent the repair is.' },
      { text: 'Driver\'s home address', correct: false, why: 'Private and not needed.' },
      { text: 'Driver\'s hours left', correct: true, why: 'Hours decide whether the driver can continue.' },
      { text: 'The customer\'s annual shipping volume', correct: false, why: 'It doesn\'t change tonight\'s decision about the reefer.' }
    ] } },
    { h: '4. Read it back' },
    { exercise: { type: 'choose', prompt: 'When do you read the details back?', options: [
      { text: 'Before ending the call, so mistakes are caught', correct: true, why: 'One wrong digit sends a vendor to the wrong place.' },
      { text: 'Only if the line is noisy', correct: false, why: 'Mistakes happen on clear lines too.' },
      { text: 'After you\'ve called the vendor', correct: false, why: 'Too late if a detail was wrong.' },
      { text: 'Never: it wastes the driver\'s time', correct: false, why: 'A callback wastes more.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A driver says they\'re "at a truck stop on I-65". What do you ask?', o: ['Exit, business name and spot in the lot', 'Whether the truck stop sells the right tires', 'How long they plan to stay there', 'What city they are closest to'], a: 0, e: 'Exit, business name and where in the lot let a vendor find the truck. The nearest city is too vague.' },
    { t: 'wwyd', q: 'You finish taking a flat tire call. Before hanging up you:', o: ['Read back unit, location and tire details', 'Ask the driver to text a summary', 'Tell them you\'ll call back for the rest', 'Hang up to call the vendor faster'], a: 0, e: 'A read-back catches wrong numbers before a vendor drives to the wrong place. It saves a callback at 03:00.' },
    { t: 'scenario', q: 'Why ask for hours left on a breakdown call?', o: ['It decides if they can continue after repair', 'Vendors charge more when drivers are tired', 'Hours set the delivery appointment time', 'It\'s needed for the fuel card'], a: 0, e: 'After the repair, the driver may need rest before driving on, which changes the plan for the load.' }
  ],
  takeaways: ['Unit, caller, location, problem, can it move, load, driver, photos.', 'Road, direction and mile marker or exit, or a full address.', 'Read back before you hang up.'],
  tips: ['Use the call intake form in Desk Tools so no field is skipped.', 'Ask for a photo of the dash or tire when words aren\'t enough.'],
  mistakes: ['Writing "near" a city as a location.', 'Ending the call before reading back.']
});

/* ---------- Security Beginner: Cargo Theft Basics ---------- */
deepen('security.m2.l1', {
  minutes: 18,
  body: [
    { h: 'Planning around the red zone' },
    `The first stretch after pickup is where thieves who followed the truck from the shipper wait for it to stop. Plan so the driver can leave with enough fuel and hours to get well clear before stopping, and so the first stop is a secure, busy location.`,
    { tabs: [
      { label: 'Risky plan', body: [
        { msg: { kind: 'bad', title: 'Dispatch plan', text: 'Pickup electronics Fri 16:00. Driver 4.5 h left, fuel 30%. Fuel stop at the truck stop 60 miles out, then park for the night.' } },
        { ul: ['High-value load, Friday evening.', 'Low fuel forces a stop inside the red zone.', 'An unattended overnight park close to the shipper.'] }
      ] },
      { label: 'Safer plan', body: [
        { msg: { kind: 'good', title: 'Dispatch plan', text: 'Fuel before pickup. Pickup Fri 16:00 with a fresh driver (10+ h). Run 250+ miles to a secure, lit, gated lot. Tracking on, check-in calls at departure and arrival.' } },
        { ul: ['Leaves full and rested.', 'First stop well past the red zone, at a secure lot.'] }
      ] }
    ] },
    { h: 'Which type is it?' },
    { accordion: [
      { title: 'A truck arrives at the shipper using your company name, but you never dispatched it', text: '**Fictitious pickup.** Tell the shipper not to load, and call security.' },
      { title: 'Pallets are missing at delivery; the seal number differs', text: '**Pilferage**, possibly during a stop. Note it on the BOL and report.' },
      { title: 'A loaded trailer vanishes from a drop lot over the weekend', text: '**Straight theft.** Start the missing-unit checks and escalate.' },
      { title: 'A "carrier" takes your broker\'s load and sends it elsewhere', text: '**Identity theft / double brokering.** Vetting failed somewhere.' }
    ] }
  ],
  practiceTitle: 'Spot the risk',
  practice: [
    { h: '1. Name the theft' },
    { exercise: { type: 'classify', prompt: 'Which type of theft is each?', categories: ['Straight theft', 'Pilferage', 'Fictitious pickup'], items: [
      { text: 'Loaded trailer taken from an unsecured lot', answer: 'Straight theft', why: 'The whole unit is taken.' },
      { text: '6 of 24 pallets missing at delivery', answer: 'Pilferage', why: 'Part of the load.' },
      { text: 'Someone using a fake carrier identity collects the load from the shipper', answer: 'Fictitious pickup', why: 'Posing as the carrier.' },
      { text: 'Tractor and trailer taken while the driver eats', answer: 'Straight theft', why: 'The unit is stolen.' }
    ] } },
    { h: '2. Rank the risk' },
    { exercise: { type: 'order', prompt: 'Rank these loads from highest to lowest theft risk.', items: ['Electronics, parked overnight Saturday in an open lot', 'Food and beverage, Friday evening pickup, first stop 60 miles out', 'Paper goods, Tuesday, secure terminal', 'Empty trailer at a gated yard'] } },
    { h: '3. Plan the stop' },
    { exercise: { type: 'multi', prompt: 'A high-value load picks up Friday afternoon. What should dispatch plan? Select all that apply.', options: [
      { text: 'Driver leaves with full fuel and enough hours', correct: true, why: 'No forced stop in the red zone.' },
      { text: 'First stop at a secure, lit lot well past the red zone', correct: true, why: 'Thieves target the first 200 miles, so stop later in a secure lot.' },
      { text: 'Check-in calls at set points', correct: true, why: 'Problems are noticed early.' },
      { text: 'Share the route on social media for transparency', correct: false, why: 'Never share load or route details.' },
      { text: 'A stop at a busy truck stop within the first hour', correct: false, why: 'Early stops in the red zone are when loads get stolen.' }
    ] } },
    { h: '4. The surprise truck' },
    { exercise: { type: 'choose', prompt: 'A shipper calls: a driver from "your company" is there for a load you never dispatched. You:', options: [
      { text: 'Ask them not to load and call security', correct: true, why: 'Fictitious pickup until proven otherwise.' },
      { text: 'Tell them to load it; maybe dispatch forgot', correct: false, why: 'Verify first; an undispatched driver may be a thief.' },
      { text: 'Ask the driver for their company ID', correct: false, why: 'IDs can be faked.' },
      { text: 'Call the number the driver gives', correct: false, why: 'Use your own records.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Why plan a high-value load to leave the shipper with full fuel?', o: ['So the first stop is well past the red zone', 'Because fuel prices are cheaper near shippers', 'So the driver can skip all breaks', 'Because receivers check fuel levels'], a: 0, e: 'Thieves often follow trucks from the shipper and wait for the first stop. Full fuel avoids a forced stop close by.' },
    { t: 'wwyd', q: 'Pallets are missing at delivery and the seal number differs from the BOL. You:', o: ['Note it on the BOL, photograph it and report', 'Accept the load and sort it out later', 'Ask the driver to pay for the shortage', 'Tell the receiver to recount it tomorrow morning'], a: 0, e: 'Document the shortage and seal mismatch at delivery and report it. Possible pilferage needs a record now.' },
    { t: 'scenario', q: 'When are unattended loads at the highest risk?', o: ['Weekends and holidays', 'Weekday mornings', 'Right after a PM service', 'During loading at the shipper'], a: 0, e: 'Over weekends and holidays loads sit unwatched and thefts are found later.' }
  ],
  takeaways: ['Know the types: straight theft, pilferage, fictitious pickup, identity theft.', 'Plan high-value loads to clear the red zone before the first stop.', 'An undispatched truck at the shipper is a fictitious pickup until checked.'],
  tips: ['Fuel before pickup on high-value loads.', 'Keep a list of secure, gated lots on your main lanes.'],
  mistakes: ['Planning the first stop close to the shipper.', 'Trusting an ID shown by an unexpected driver.']
});

/* ---------- Safety Beginner: Hours of Service ---------- */
deepen('safety.m3.l1', {
  minutes: 18,
  body: [
    { h: 'Working the clocks' },
    `Two clocks run at once. The **14-hour window** starts when the driver comes on duty and doesn\'t stop for waiting or breaks. The **11-hour driving limit** counts only driving time inside that window.`,
    { table: { head: ['Time', 'Activity', '14-hour window', 'Driving used'], rows: [
      ['05:00', 'On duty, pre-trip', 'Starts: ends 19:00', '0 h'],
      ['05:30–09:30', 'Driving', '', '4 h'],
      ['09:30–12:30', 'Waiting at shipper (on duty)', 'Still running', '4 h'],
      ['12:30–16:30', 'Driving', '', '8 h: 30-min break needed before more driving'],
      ['16:30–17:00', 'Break', 'Still running', '8 h'],
      ['17:00–19:00', 'Driving', 'Ends at 19:00', '10 h']
    ] } },
    `At 19:00 the window closes with 1 hour of the 11 unused. The driver can\'t drive again until they have had 10 consecutive hours off duty. The three-hour wait cost three hours of window.`,
    { h: 'When dispatch pushes' },
    { dialog: [
      ['Dispatcher', 'Can you make the hours work for the Chicago load? He\'s only 40 minutes short.'],
      ['You', 'I can\'t change the logs. The 14-hour window ends at 19:00 for him. Options: a relay driver at the Gary yard, or a 06:00 delivery tomorrow after his 10 hours off.'],
      ['Dispatcher', 'Let me ask the broker about 06:00.']
    ] }
  ],
  practiceTitle: 'Count the hours',
  practice: [
    { h: '1. When does the window end?' },
    { exercise: { type: 'extract', sourceLabel: 'Driver\'s day', source: 'On duty 06:30. Drove 06:45–10:45. Waited 10:45–13:45. Drove 13:45–17:45.', fields: [
      { label: '14-hour window ends', accept: ['20:30', '2030'] },
      { label: 'Driving hours used', accept: ['8'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'On duty 06:30 + 14 hours = 20:30. Driving: 4 h + 4 h = 8 h. After 8 hours of driving, a 30-minute break is needed before driving again.' }] },
    { h: '2. Violation or not?' },
    { exercise: { type: 'classify', prompt: 'Is each a violation?', categories: ['Violation', 'Within the rules'], items: [
      { text: 'Driving at hour 15 after coming on duty', answer: 'Violation', why: 'Past the 14-hour window.' },
      { text: '30-minute break after 7 hours of driving', answer: 'Within the rules', why: 'Before the 8-hour mark.' },
      { text: '9 hours of driving with no break', answer: 'Violation', why: 'Break needed after 8 hours of driving.' },
      { text: 'Driving 2 hours logged as off duty', answer: 'Violation', why: 'Logging driving as off duty is a falsified record.' },
      { text: '11 hours of driving within a 14-hour window, after 10 hours off', answer: 'Within the rules', why: 'At the limits, not over.' }
    ] } },
    { h: '3. Who decides?' },
    { exercise: { type: 'classify', prompt: 'Who decides each?', categories: ['Driver', 'Dispatch', 'Safety'], items: [
      { text: 'Whether they are too tired to drive', answer: 'Driver', why: 'Only the driver knows.' },
      { text: 'Replanning a load that won\'t fit the hours', answer: 'Dispatch', why: 'Planning is dispatch\'s job.' },
      { text: 'Whether an exception in the rules applies', answer: 'Safety', why: 'Rule questions go to safety.' }
    ] } },
    { h: '4. Unassigned driving' },
    { exercise: { type: 'choose', prompt: 'A log audit shows 2 hours of driving on a truck with nobody logged in. What happens?', options: [
      { text: 'It is assigned to the driver who drove, or explained in writing', correct: true, why: 'Unassigned driving must be resolved.' },
      { text: 'It is deleted as a system error', correct: false, why: 'Unassigned driving must be checked, not deleted.' },
      { text: 'It is ignored if under 3 hours', correct: false, why: 'There is no such exemption.' },
      { text: 'The truck goes out of service', correct: false, why: 'The record needs fixing, not the truck.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A driver came on duty at 05:00 and waited 3 hours at a shipper. When must they stop driving?', o: ['19:00, when the 14-hour window ends', '22:00, since waiting doesn\'t count', 'After 11 hours of driving, whenever', 'At midnight, the end of the day'], a: 0, e: 'The 14-hour window runs from coming on duty and isn\'t paused by waiting. 05:00 + 14 = 19:00.' },
    { t: 'scenario', q: 'After how much driving is a 30-minute break required?', o: ['8 cumulative hours of driving', '11 hours of driving in the day', '14 hours on duty since starting', '4 hours of continuous driving'], a: 0, e: '49 CFR 395.3 requires a 30-minute break after 8 cumulative hours of driving.' }
  ],
  takeaways: ['The 14-hour window runs from on duty and doesn\'t pause for waiting.', '11 hours driving, 30-min break after 8 hours driving, 60/70 weekly.', 'Offer relays or new times; never adjust logs.'],
  tips: ['Ask for the driver\'s on-duty time, not just hours left.', 'Count waiting at shippers against the window when planning.'],
  mistakes: ['Thinking a break or a wait extends the 14-hour window.', 'Deleting unassigned driving without checking.']
});

/* ---------- Safety Expert: Root Causes and Corrective Actions ---------- */
deepen('safexpert.m3.l2', {
  minutes: 18,
  body: [
    { h: 'A review meeting' },
    { dialog: [
      ['Ops manager', 'The driver backed into a pole. Driver error, write him up.'],
      ['Safety lead', 'Maybe. Why did he hit it?'],
      ['Ops manager', 'Didn\'t see it.'],
      ['Safety lead', 'Why not? The camera shows it was 22:00 and the dock lot is unlit at the back.'],
      ['Ops manager', 'That\'s the customer\'s lot.'],
      ['Safety lead', 'Right. It\'s the third backing incident there this year. We can ask the customer about lighting, set a get-out-and-look rule for that site, and coach the driver. Which do we own by Friday?']
    ] },
    `"Driver error" was true but not useful. Asking why reached causes the company can change: the site, the rule, the coaching.`,
    { h: 'The hierarchy of fixes' },
    { table: { head: ['Strength', 'Type', 'Example'], rows: [
      ['Strongest', 'Remove the risk', 'Stop scheduling deliveries to the unlit dock at night'],
      ['Strong', 'Equipment or design', 'Backup cameras; better lighting'],
      ['Medium', 'Process with a check', 'Get-out-and-look rule, audited monthly'],
      ['Weaker', 'Training and coaching', 'Backing refresher for drivers'],
      ['Weakest', 'Reminders', 'Newsletter item, poster']
    ] } },
    { callout: { kind: 'info', title: 'Close with evidence', text: 'An action is closed when it is done **and** checked: the light is installed, the rule is audited, the measure moved. "Email sent" is not closed.' } }
  ],
  practiceTitle: 'Dig and fix',
  practice: [
    { h: '1. Rank the fixes' },
    { exercise: { type: 'order', prompt: 'Rank these fixes for repeated dock backing incidents, strongest first.', items: ['Stop night deliveries to the unlit dock', 'Install a backup camera on the tractors', 'Get-out-and-look rule with monthly audits', 'Backing refresher training', 'Poster in the break room'] } },
    { h: '2. Root cause or symptom?' },
    { exercise: { type: 'classify', prompt: 'Is each a root cause the company can change, or a symptom?', categories: ['Root cause we control', 'Symptom'], items: [
      { text: 'Driver followed too closely', answer: 'Symptom', why: 'This is what happened; ask why it happened.' },
      { text: 'No rule to replan after late pickups', answer: 'Root cause we control', why: 'A process the company owns.' },
      { text: 'Driver was rushing', answer: 'Symptom', why: 'Why was there pressure?' },
      { text: 'Appointments booked with no slack on a congested route', answer: 'Root cause we control', why: 'Planning is a process the company can change.' }
    ] } },
    { h: '3. Write the action' },
    { exercise: { type: 'choose', prompt: 'Which corrective action is written well?', options: [
      { text: '"Add replan rule for pickups >2 h late. Owner: ops manager. Due 15 Jan. Check: audit 20 late pickups in Feb."', correct: true, why: 'What, who, when and how it is checked.' },
      { text: '"Drivers to be more careful."', correct: false, why: 'No owner, date or check.' },
      { text: '"Look into planning issues."', correct: false, why: 'Too vague: no owner, date or check.' },
      { text: '"Remind dispatch about safety."', correct: false, why: 'A reminder is a weak action with no check.' }
    ] } },
    { h: '4. Closed?' },
    { exercise: { type: 'multi', prompt: 'Which show a corrective action is truly closed? Select all that apply.', options: [
      { text: 'The change is in place', correct: true, why: 'First, the change must actually be done.' },
      { text: 'A check confirmed it works as intended', correct: true, why: 'A check verifies it works as intended.' },
      { text: 'The measure it targeted has moved', correct: true, why: 'The target measure moving shows it was effective.' },
      { text: 'An email announced it', correct: false, why: 'Announcing a change isn\'t doing it.' },
      { text: 'The owner says it\'s done', correct: false, why: 'A claim without a check doesn\'t prove the fix works.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A crash review says "driver followed too closely". What next?', o: ['Ask why, until reaching a cause you control', 'Close the review with coaching only', 'Close the review with coaching for the driver', 'Send a fleet-wide reminder email'], a: 0, e: 'Following too closely is a symptom. Ask why: pressure, planning, equipment. Then fix what the company controls, alongside coaching.' },
    { t: 'wwyd', q: 'Two rear-ends link to late pickups and rushed drivers. The strongest fix is:', o: ['A replan rule for late pickups, audited', 'A newsletter item on safe following distance', 'A poster in the driver lounge', 'A one-off talk at the next meeting'], a: 0, e: 'Changing the process removes the pressure; an audit checks it. Reminders and one-off talks are weaker.' },
  ],
  takeaways: ['"Driver error" starts a review; ask why until you reach a cause you control.', 'Prefer removing the risk and equipment over reminders.', 'Close actions only when done and checked.'],
  tips: ['Write every action with an owner, a date and a check.', 'Look for the same site or lane across incidents.'],
  mistakes: ['Stopping at the first answer.', 'Counting an announcement as a completed action.']
});

/* ---------- Safety Expert: Leading and Lagging Indicators ---------- */
deepen('safexpert.m2.l1', {
  minutes: 17,
  body: [
    { h: 'A small dashboard that drives action' },
    { table: { head: ['Measure', 'Type', 'Owner', 'Response when it moves'], rows: [
      ['Preventable crashes per million miles', 'Lagging', 'Safety manager', 'Review causes; update plan'],
      ['Speeding events per 1,000 miles', 'Leading', 'Driver coaches', 'Coach top 10% within a week'],
      ['Coaching done within 7 days', 'Leading', 'Safety manager', 'Clear backlog; add coach time'],
      ['DVIR defects repaired before dispatch', 'Leading', 'Maintenance lead', 'Check open defects daily'],
      ['Unassigned driving reviewed within a week', 'Leading', 'Log auditor', 'Assign or explain backlog']
    ] } },
    `Five measures, each with an owner and a response. A number nobody owns is decoration.`,
    { h: 'Why leading indicators matter' },
    { dialog: [
      ['CEO', 'Crashes were down this quarter. Are we safe?'],
      ['Safety lead', 'Fewer crashes is good, but with our numbers one quarter can be luck. The leading signs are mixed: speeding events per 1,000 miles rose 20%, and coaching within 7 days fell to 60%.'],
      ['CEO', 'So the risk is building.'],
      ['Safety lead', 'Yes. I\'d like to clear the coaching backlog this month. If speeding comes back down, we\'re in better shape than the crash count alone says.']
    ] }
  ],
  practiceTitle: 'Choose the measures',
  practice: [
    { h: '1. Leading or lagging?' },
    { exercise: { type: 'classify', prompt: 'Sort each measure.', categories: ['Leading', 'Lagging'], items: [
      { text: 'Injuries this quarter', answer: 'Lagging', why: 'Harm after it happens.' },
      { text: 'Hard-braking events per 1,000 miles', answer: 'Leading', why: 'It measures behavior before harm, so it\'s leading.' },
      { text: 'Out-of-service orders at roadside', answer: 'Lagging', why: 'An OOS order is a result after the fact, so it\'s lagging.' },
      { text: 'Coaching sessions done on time', answer: 'Leading', why: 'Activity that prevents harm.' },
      { text: 'Pre-trip defects reported and repaired', answer: 'Leading', why: 'Checks done before harm are a leading measure.' }
    ] } },
    { h: '2. Normalize it' },
    { exercise: { type: 'extract', sourceLabel: 'Inspection data', source: 'Q1: 6 OOS orders in 40 inspections. Q2: 8 OOS orders in 80 inspections.', fields: [
      { label: 'Q1 OOS rate (%)', accept: ['15', '15%'] },
      { label: 'Q2 OOS rate (%)', accept: ['10', '10%'] }
    ] } },
    { h: '3. Build the dashboard' },
    { exercise: { type: 'multi', prompt: 'What does each dashboard measure need? Select all that apply.', options: [
      { text: 'An owner', correct: true, why: 'Someone acts on it.' },
      { text: 'A response when it moves', correct: true, why: 'Without a planned response, nothing changes when it moves.' },
      { text: 'Normalized by miles or inspections where it makes sense', correct: true, why: 'Per-mile or per-inspection rates allow fair comparison.' },
      { text: 'As many measures as the system can produce', correct: false, why: 'Fewer, owned measures get acted on; too many get ignored.' },
      { text: 'A target set once and never reviewed', correct: false, why: 'Targets need review as the fleet changes.' }
    ] } },
    { h: '4. Read the mix' },
    { exercise: { type: 'choose', prompt: 'Crashes fell this quarter, but speeding events rose and coaching fell behind. What do you tell leadership?', options: [
      { text: 'Good result, but risk is building; act on coaching', correct: true, why: 'Leading measures warn early.' },
      { text: 'Safety is improving; no action needed', correct: false, why: 'Ignores the warning signs.' },
      { text: 'Crashes will certainly rise next quarter', correct: false, why: 'Leading measures warn of risk; they can\'t promise an outcome.' },
      { text: 'The data is too mixed to say anything', correct: false, why: 'It says something useful.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Why track leading indicators as well as crashes?', o: ['They warn before harm happens', 'They are easier to make look good', 'FMCSA requires them of every carrier', 'They replace the need for crash data'], a: 0, e: 'Leading indicators show behaviors and checks that come before harm, so you can act before crashes rise.' },
    { t: 'wwyd', q: 'Leadership wants a dashboard with 30 measures. You suggest:', o: ['About five, each with an owner and response', 'The full set of 30, so gaps can\'t hide', 'Crash counts by themselves, to keep it simple', 'A new measure each month to keep it fresh'], a: 0, e: 'A few measures with owners and responses drive action; thirty nobody reads don\'t.' },
    { t: 'scenario', q: 'Q1: 6 OOS in 40 inspections. Q2: 8 OOS in 80 inspections. What happened?', o: ['The OOS rate fell from 15% to 10%', 'OOS got worse: 8 is more than 6', 'Nothing: the numbers are too small', 'The OOS rate rose from 10% to 15%'], a: 0, e: '6 ÷ 40 = 15%; 8 ÷ 80 = 10%. More orders, but a lower rate per inspection.' }
  ],
  takeaways: ['Lagging counts harm; leading shows what comes before it.', 'Normalize by miles or inspections.', 'Keep a few measures, each with an owner and a response.'],
  tips: ['Pair each lagging measure with one leading measure.', 'Review the dashboard monthly with the owners present.'],
  mistakes: ['Reading one good quarter as proof of safety.', 'Building dashboards nobody owns.']
});

/* ---------- Safety Expert: Crash Review Boards ---------- */
deepen('safexpert.m3.l1', {
  minutes: 18,
  body: [
    { h: 'A board meeting, start to finish' },
    { dialog: [
      ['Chair', 'Crash 24-031. Our standard: did our driver do everything reasonable to avoid it? Facts first.'],
      ['Safety analyst', 'Police report lists both drivers. Forward video shows a car merging from the on-ramp at 52 mph into our lane, 40 feet ahead. Our truck was at 61 in a 65, following distance 5 seconds before the merge. Braking began 0.8 seconds after the cut-in.'],
      ['Chair', 'Driver\'s account?'],
      ['Driver', 'I saw him on the ramp. I expected him to yield. When he came over I braked hard.'],
      ['Board member', 'Could a lane change left have given him space earlier?'],
      ['Safety analyst', 'The left lane was occupied in the video until two seconds before the merge.'],
      ['Chair', 'Then by our standard: not preventable. Action: add merge-zone scanning to the defensive driving refresher. Follow up in 60 days. Video eligible for a CPDP request.']
    ] },
    `The board used the same standard it uses for everyone, looked at evidence before opinions, heard the driver, and still found something to improve.`,
    { h: 'Internal finding vs CPDP' },
    { compare: {
      yes: { title: 'Internal board decides', items: ['Coaching for the driver', 'Policy, route or equipment changes', 'Whether the company counts it as preventable'] },
      no: { title: 'It does not decide', items: ['How FMCSA shows the crash in its data', 'Police fault or tickets', 'Insurance liability'] }
    } }
  ],
  practiceTitle: 'Run the board',
  practice: [
    { h: '1. Gather the facts' },
    { exercise: { type: 'multi', prompt: 'What should the board have before deciding? Select all that apply.', options: [
      { text: 'Police report and photos', correct: true, why: 'They give independent facts about the crash.' },
      { text: 'Video and ELD or telematics data', correct: true, why: 'They show speed, time and braking.' },
      { text: 'The driver\'s account', correct: true, why: 'Hearing the driver gives fairness and context.' },
      { text: 'The driver\'s manager\'s opinion of their attitude', correct: false, why: 'Opinion, not evidence of the crash.' },
      { text: 'The insurer\'s reserve amount', correct: false, why: 'Claim cost doesn\'t show how the crash happened.' }
    ] } },
    { h: '2. Order the meeting' },
    { exercise: { type: 'order', prompt: 'Put the board steps in order.', items: ['State the written standard', 'Review the facts and video', 'Hear the driver\'s account', 'Decide the outcome by the standard', 'Record coaching and system fixes with a follow-up date'] } },
    { h: '3. Fair or not?' },
    { exercise: { type: 'classify', prompt: 'Does each practice keep the board fair and consistent?', categories: ['Fair', 'Unfair'], items: [
      { text: 'Same written standard for every driver', answer: 'Fair', why: 'The same standard keeps outcomes consistent.' },
      { text: 'The driver\'s manager decides alone', answer: 'Unfair', why: 'Use members not directly involved.' },
      { text: 'Outcome depends on the driver\'s tenure', answer: 'Unfair', why: 'Decide on facts, not seniority.' },
      { text: 'Driver can give their account', answer: 'Fair', why: 'The driver is heard before the decision.' }
    ] } },
    { h: '4. What does it change?' },
    { exercise: { type: 'choose', prompt: 'The board finds a crash not preventable. What changes in FMCSA\'s data?', options: [
      { text: 'Nothing, unless a CPDP request is accepted', correct: true, why: 'The decisions are separate.' },
      { text: 'The crash is removed from FMCSA\'s data', correct: false, why: 'Only CPDP affects that.' },
      { text: 'The police report is amended', correct: false, why: 'Not the board\'s role.' },
      { text: 'The insurer must close the claim', correct: false, why: 'Insurance liability is separate from the board\'s decision.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Video shows a car cut in and braked hard in front of your truck. What does the board do first?', o: ['Check the facts against its written standard', 'Find the driver at fault to be consistent', 'Wait for FMCSA to decide preventability', 'Close it, since the video settles it'], a: 0, e: 'The board applies its written standard to all the facts. Video is strong evidence, but the board still decides and looks for improvements.' },
    { t: 'wwyd', q: 'A board member wants a harsher outcome because the driver "has an attitude". You:', o: ['Keep to the facts and the standard', 'Agree, since attitude predicts crashes', 'Let the driver\'s manager settle it alone', 'Defer the case until the mood improves'], a: 0, e: 'The same written standard and facts for every driver keep outcomes consistent and fair.' },
    { t: 'scenario', q: 'The board rules a crash non-preventable. Should it still record actions?', o: ['Yes, if it found something to improve', 'No, actions are for preventable crashes', 'No, it would be unfair to the driver', 'Yes, a written warning for the driver'], a: 0, e: 'The board looks for what the company can change. A not-preventable crash can still show a training or system fix.' }
  ],
  takeaways: ['One written standard, facts first, neutral members.', 'The board decides coaching and fixes; CPDP decides FMCSA data.', 'Every outcome has actions and a follow-up date.'],
  tips: ['Preserve video and ELD data as soon as a crash is reported.', 'Keep a record of each decision against the standard.'],
  mistakes: ['Letting the driver\'s manager decide alone.', 'Treating the board as a trial.']
});

/* ---------- Safety Expert: Training Programs ---------- */
deepen('safexpert.m5.l1', {
  minutes: 18,
  body: [
    { h: 'From data to a training module' },
    { tabs: [
      { label: '1. Data', body: [
        { table: { head: ['Loss type (last 12 months)', 'Count', 'Cost'], rows: [
          ['Backing incidents at docks', '14', '$38,000'],
          ['Rear-end, our truck striking', '3', '$210,000'],
          ['Cargo damage, load shift', '9', '$27,000']
        ] } }
      ] },
      { label: '2. Behavior', body: [
        { ul: ['Backing: get out and look before every backing move at a dock.', 'Rear-end: keep 7+ seconds of following distance above 50 mph.', 'Load shift: check securement after the first 50 miles.'] }
      ] },
      { label: '3. Train', body: [
        { ul: ['10-minute dock walk with a trainer at the terminal.', 'Video review of following distance with each driver flagged.', 'In-cab checklist card for securement checks.'] }
      ] },
      { label: '4. Check and record', body: [
        { ul: ['Backing incidents 6 months later vs before.', 'Following-distance events per 1,000 miles.', 'Sign-in sheet with date, trainer, module version.'] }
      ] }
    ] },
    { h: 'A training record that holds up' },
    { table: { head: ['Field', 'Example'], rows: [
      ['Driver', 'Driver 4471'],
      ['Training', 'Load securement refresher, version 3'],
      ['Date and length', '12 March, 45 minutes'],
      ['Trainer', 'Terminal safety coordinator'],
      ['Result', 'Practical check passed'],
      ['Signature', 'Driver and trainer']
    ] } }
  ],
  practiceTitle: 'Build the program',
  practice: [
    { h: '1. Required or chosen?' },
    { exercise: { type: 'classify', prompt: 'Is each training required by rule or the carrier\'s choice?', categories: ['Required', 'Company choice'], items: [
      { text: 'Entry-level driver training before a first Class A CDL', answer: 'Required', why: '49 CFR 380 subpart F.' },
      { text: 'Hazmat employee training', answer: 'Required', why: '49 CFR 172.704, at least every 3 years.' },
      { text: 'Reasonable suspicion training for supervisors', answer: 'Required', why: '49 CFR 382.603 requires it for supervisors.' },
      { text: 'Defensive driving refresher', answer: 'Company choice', why: 'Chosen from your risks.' },
      { text: 'Dock backing walk-through', answer: 'Company choice', why: 'Chosen from your data.' }
    ] } },
    { h: '2. Observable behavior' },
    { exercise: { type: 'choose', prompt: 'Which training goal is written as observable behavior?', options: [
      { text: 'Get out and look before every backing move at a dock', correct: true, why: 'Can be seen and checked.' },
      { text: 'Be more aware when backing', correct: false, why: 'Awareness can\'t be observed or checked.' },
      { text: 'Have a better safety attitude', correct: false, why: 'An attitude is too vague to observe.' },
      { text: 'Understand the importance of backing safely', correct: false, why: 'Understanding isn\'t a behavior you can see.' }
    ] } },
    { h: '3. Order the steps' },
    { exercise: { type: 'order', prompt: 'Put the training cycle in order.', items: ['Find your top loss types', 'Write the behavior that should change', 'Train it short and practical', 'Check the data afterwards', 'Record who, what, when and by whom'] } },
    { h: '4. Prove it' },
    { exercise: { type: 'multi', prompt: 'An investigator asks for proof of a securement refresher. What helps? Select all that apply.', options: [
      { text: 'Signed sign-in records with dates', correct: true, why: 'They show who attended and when.' },
      { text: 'The content version used', correct: true, why: 'Shows what was taught.' },
      { text: 'Results of a practical check', correct: true, why: 'Shows it was learned.' },
      { text: 'A manager\'s statement that it was done', correct: false, why: 'A statement isn\'t a training record.' },
      { text: 'The email invite to the session', correct: false, why: 'An invite doesn\'t show anyone attended.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Backing incidents are your most frequent loss. What goes into the training?', o: ['A behavior like get out and look, practiced', 'A memo reminding drivers to be careful', 'A long video on general road safety', 'Discipline for any further backing incident'], a: 0, e: 'Training should target the behavior behind your losses, short and practical, then be checked in the data.' },
    { t: 'wwyd', q: 'Six months after backing training, backing incidents haven\'t dropped. You:', o: ['Look at why and change the training', 'Repeat the same training more often', 'Stop measuring backing incidents', 'Mark the training as a success anyway'], a: 0, e: 'Checking the data tells you whether the training worked. If not, find why and change the approach.' },
    { t: 'scenario', q: 'Which training must come from a provider on FMCSA\'s Training Provider Registry?', o: ['Entry-level driver training', 'Defensive driving refreshers', 'Company onboarding sessions', 'Dock backing walk-throughs'], a: 0, e: 'Since February 7, 2022, entry-level driver training must come from a registered provider (49 CFR 380 subpart F).' }
  ],
  takeaways: ['Required: ELDT, hazmat, reasonable suspicion; the rest is chosen from data.', 'Write training goals as observable behavior.', 'Check results in the data and keep records.'],
  tips: ['Version your training content so records show exactly what was taught.', 'Train in the cab or at the dock where possible.'],
  mistakes: ['Choosing training topics without looking at losses.', 'Running training without keeping records.']
});

/* ---------- Safety Advanced: Return to Duty ---------- */
deepen('safadvanced.m2.l3', {
  minutes: 18,
  body: [
    { h: 'The first hour after a violation' },
    { dialog: [
      ['MRO', 'This is the medical review officer. Driver 2290\'s test from Tuesday is verified positive.'],
      ['Safety', 'Understood. Where is the driver now?'],
      ['Dispatcher', 'On a load, about 90 miles out.'],
      ['Safety', 'Have him pull over safely at the next safe place and stop driving. We\'ll recover the load with another driver.'],
      ['Safety', '(to driver) Your test is verified positive. You\'re removed from safety-sensitive duties now. I\'m sending you a list of substance abuse professionals. Here\'s what happens next.']
    ] },
    `Then the violation is reported to the Clearinghouse, and the file is kept separately and securely.`,
    { h: 'What the carrier decides and what it doesn\'t' },
    { compare: {
      yes: { title: 'Carrier decides', items: ['Whether to rehire or keep the driver', 'When to schedule unannounced follow-up tests (within the SAP plan)'] },
      no: { title: 'Carrier doesn\'t decide', items: ['Whether the driver needs SAP evaluation', 'The number of follow-up tests', 'Letting the driver work before return-to-duty is done'] }
    } },
    { accordion: [
      { title: 'Driver changes carriers during follow-up', text: 'The follow-up plan goes with them. The new carrier\'s full Clearinghouse query shows it, and the new carrier continues the tests.' },
      { title: 'Driver says they\'ll quit instead', text: 'The violation is still reported. Their Clearinghouse status stays prohibited until they complete return-to-duty, wherever they apply next.' }
    ] }
  ],
  practiceTitle: 'Handle the violation',
  practice: [
    { h: '1. Order the steps' },
    { exercise: { type: 'order', prompt: 'Put the steps after a violation in order.', items: ['Remove from safety-sensitive work', 'Give the driver a list of SAPs', 'SAP evaluation and treatment or education', 'Observed return-to-duty test, negative', 'Follow-up tests per the SAP plan'] } },
    { h: '2. Is it a violation?' },
    { exercise: { type: 'classify', prompt: 'Does each start the return-to-duty process?', categories: ['Violation', 'Not a violation'], items: [
      { text: 'Verified positive drug test', answer: 'Violation', why: 'Verified by the MRO.' },
      { text: 'Alcohol result of 0.04', answer: 'Violation', why: '0.04 or more is a violation that starts return-to-duty.' },
      { text: 'Refusal to test', answer: 'Violation', why: 'A refusal counts as a violation.' },
      { text: 'Negative drug test', answer: 'Not a violation', why: 'A negative result is not a violation.' }
    ] } },
    { h: '3. Follow-up' },
    { exercise: { type: 'extract', sourceLabel: 'SAP plan', source: 'Driver 158: follow-up testing, 6 tests in the first 12 months, then 2 per year for the next 2 years. Return to duty: May 2026.', fields: [
      { label: 'Tests in first 12 months', accept: ['6'] },
      { label: 'Total follow-up tests', accept: ['10'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '6 in the first year + 2 × 2 later years = 10 tests. The SAP sets the plan, which can last up to 5 years; 6 in 12 months is the minimum.' }] },
    { h: '4. Rehire' },
    { exercise: { type: 'choose', prompt: 'A driver completed return-to-duty and asks to come back. Must you rehire them?', options: [
      { text: 'No; rehiring is company policy', correct: true, why: 'The rules allow a return; whether to rehire is the company\'s choice.' },
      { text: 'Yes; the rules require it', correct: false, why: 'Rehire is not required.' },
      { text: 'Yes, after a 30-day wait', correct: false, why: 'No such waiting period exists in the rules.' },
      { text: 'No; they can never drive again', correct: false, why: 'They can, once return-to-duty is done.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A driver is on a load when you learn of a verified positive. What first?', o: ['Have them stop driving at the next safe place', 'Let them finish the load, then remove them', 'Wait for the Clearinghouse to update', 'Ask them to retest at the next clinic'], a: 0, e: 'Removal from safety-sensitive work is immediate. Recover the load with another driver.' },
    { t: 'wwyd', q: 'A driver with a violation quits before seeing a SAP. You:', o: ['Still report the violation to the Clearinghouse', 'Skip reporting, since they left', 'Report it when they ask for a reference later', 'Hold the report until they reapply'], a: 0, e: 'The violation is reported whatever happens next. Their status stays prohibited until return-to-duty is complete.' },
    { t: 'scenario', q: 'Who sets the number of follow-up tests?', o: ['The substance abuse professional', 'The carrier\'s safety manager', 'The driver\'s state licensing office', 'The collection site'], a: 0, e: 'The SAP sets the follow-up plan: at least 6 tests in the first 12 months, and it can last up to 5 years.' }
  ],
  takeaways: ['Remove at once, give a SAP list, report to the Clearinghouse.', 'The SAP sets follow-up; at least 6 tests in 12 months.', 'Rehire is company policy; no safety work until return-to-duty is done.'],
  tips: ['Schedule follow-up tests unannounced and spread across the year.', 'Run a full Clearinghouse query on every new hire.'],
  mistakes: ['Letting a driver finish a load after a verified positive.', 'Skipping the report because the driver quit.']
});

/* ---------- Dispatch Beginner: Dispatch Instructions ---------- */
deepen('dispatch.m3.l2', {
  minutes: 17,
  body: [
    { h: 'A complete dispatch message' },
    { msg: { kind: 'good', title: 'Load 40218 · Truck 3102', text: 'Ref: 40218 · Cust PO 77-1190 · Pickup #PU5521\n1) PICKUP: Granite Foods DC, 2200 Mill Rd, Joliet IL · Appt Tue 07:00 · Dock office, ext 14\n2) DELIVERY: Lakeside Market DC, 80 Harbor Dr, Toledo OH · Appt Tue 15:00 · Receiving desk\nTrailer: reefer 5310, set 34°F continuous · Seal at pickup, write # on BOL\nSpecial: check in at guard shack, hi-vis vest, lumper paid by receiver\nPaperwork: signed BOL photo to the app within 1 h of delivery\nCheck-in: loaded call, then if late by 30+ min. Questions: night desk 24/7' } },
    { msg: { kind: 'bad', title: 'Load 40218', text: 'Joliet → Toledo tomorrow morning, cold load. Call if any issues.' } },
    `The second message forces at least three calls: which address, what time, what temperature.`,
    { h: 'When something changes' },
    { dialog: [
      ['Receiver', 'We need to push delivery to 17:00.'],
      ['You', 'Okay, 17:00 Tuesday. Can I get your name and a confirmation number?'],
      ['Receiver', 'Dana, confirmation R-883.'],
      ['You', '(message to driver) UPDATE Load 40218: delivery now Tue 17:00, conf R-883 (Dana). Other details unchanged. Can you make it?'],
      ['Driver', 'Got it, can make 17:00.']
    ] },
    `The change is in writing, the driver confirmed, and the TMS is updated so the night desk sees it.`
  ],
  practiceTitle: 'Send the load',
  practice: [
    { h: '1. What\'s missing?' },
    { msg: { kind: 'note', title: 'Draft', text: 'Load 51022 · Pickup Acme Paper, 15 Dock St, Macon GA · Delivery 900 Ridge Rd, Columbia SC · dry van' } },
    { exercise: { type: 'multi', prompt: 'What does this draft still need? Select all that apply.', options: [
      { text: 'Appointment times for both stops', correct: true, why: 'The driver needs times.' },
      { text: 'Pickup number and references', correct: true, why: 'Needed at the shipper.' },
      { text: 'Delivery business name and contact', correct: true, why: 'Who to ask for.' },
      { text: 'The rate paid to the carrier', correct: false, why: 'Not needed by the driver, and may be private.' },
      { text: 'The driver\'s home address', correct: false, why: 'The driver doesn\'t need their own address on a load sheet.' }
    ] } },
    { h: '2. Order the message' },
    { exercise: { type: 'order', prompt: 'Put the parts of a dispatch message in the usual order.', items: ['Load and reference numbers', 'Stops in order with times and contacts', 'Equipment and loading', 'Special instructions', 'Paperwork and check-in'] } },
    { h: '3. Do or don\'t' },
    { exercise: { type: 'classify', prompt: 'Sort each practice.', categories: ['Do', 'Don\'t'], items: [
      { text: 'Check the address against the rate confirmation', answer: 'Do', why: 'Checking catches address errors early.' },
      { text: 'Change a stop by phone only', answer: 'Don\'t', why: 'Update the written instructions.' },
      { text: 'Ask if the plan fits the driver\'s hours', answer: 'Do', why: 'Checking hours avoids violations.' },
      { text: 'Send instructions in a personal chat', answer: 'Don\'t', why: 'Others can\'t see them.' }
    ] } },
    { h: '4. Acceptance' },
    { exercise: { type: 'choose', prompt: 'Which reply is the best record that the driver accepted the load?', options: [
      { text: '"Got it, can make 07:00 at Joliet."', correct: true, why: 'Confirms they read it and can make the time.' },
      { text: 'A thumbs-up emoji', correct: false, why: 'Unclear what was accepted.' },
      { text: 'The message shows as read', correct: false, why: 'Read doesn\'t mean accepted.' },
      { text: 'No reply, but the truck starts moving', correct: false, why: 'Moving isn\'t a written record of acceptance.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Why use the same order in every dispatch message?', o: ['Drivers know where to look for each detail', 'It makes the message shorter to send', 'The TMS rejects messages in other orders', 'Receivers ask for it at the gate'], a: 0, e: 'A consistent order means the driver finds times, addresses and references quickly without calling back.' },
    { t: 'wwyd', q: 'A driver replies "can\'t make 07:00, I\'m out of hours until 09:00". You:', o: ['Replan: new appointment or another driver', 'Ask them to run anyway and log it later', 'Leave it and hope the shipper is late', 'Remove the appointment from the message'], a: 0, e: 'Don\'t push a plan that doesn\'t fit the driver\'s hours. Reschedule or reassign.' },
  ],
  takeaways: ['One complete written message, same order every time.', 'Confirm the driver read it and can make the times.', 'Changes go in writing and in the TMS.'],
  tips: ['Use a template so no field is missed.', 'Mark updates clearly with "UPDATE" and the load number.'],
  mistakes: ['Sending a one-line message with no times or references.', 'Changing plans by phone without updating the record.']
});

/* ---------- Safety Advanced: Record Retention ---------- */
deepen('safadvanced.m4.l2', {
  minutes: 18,
  body: [
    { h: 'Shredding day, worked through' },
    `Each January the safety team reviews the retention map before anything is destroyed. Here is part of their list for January 2027.`,
    { table: { head: ['Record', 'Date', 'Rule', 'Decision'], rows: [
      ['DVIR, truck 211', 'Sept 2026', '3 months', 'Destroy'],
      ['Hours records, driver 330', 'March 2026', '6 months', 'Destroy'],
      ['Hours records, driver 418', 'May 2026', '6 months; crash claim open', 'Keep: legal hold'],
      ['Annual inspection, truck 107', 'Dec 2025', '14 months', 'Keep until Feb 2027'],
      ['Negative drug test, driver 502', 'Nov 2025', '1 year', 'Destroy'],
      ['Refusal record, driver 158', 'March 2023', '5 years', 'Keep until March 2028']
    ] } },
    { callout: { kind: 'safety', title: 'Destroy securely', text: 'Shred paper and wipe digital copies, including backups and email attachments, so private driver data can\'t be read.' } },
    { h: 'Questions that come up' },
    { accordion: [
      { title: 'A driver left 2 years ago. Can we destroy the qualification file?', text: 'No. Keep it for 3 years after employment ends.' },
      { title: 'A truck was sold last month. What about its maintenance records?', text: 'Keep them for 6 months after the truck leaves your control.' },
      { title: 'Can drug test results sit in the driver\'s qualification file?', text: 'No. Drug and alcohol records are kept separately and securely, with limited access.' }
    ] }
  ],
  practiceTitle: 'Keep or destroy',
  practice: [
    { h: '1. Match the period' },
    { exercise: { type: 'classify', prompt: 'How long is each kept?', categories: ['3 months', '6 months', '1 year', '5 years'], items: [
      { text: 'DVIRs', answer: '3 months', why: '49 CFR 396.11 keeps DVIRs for 3 months.' },
      { text: 'Hours of service records', answer: '6 months', why: '395.8(k) keeps hours records for 6 months.' },
      { text: 'Negative drug test results', answer: '1 year', why: '382.401 keeps negative results for 1 year.' },
      { text: 'Verified positive results', answer: '5 years', why: '382.401 keeps verified positives for 5 years.' },
      { text: 'Refusal records', answer: '5 years', why: '382.401 keeps refusals for 5 years.' }
    ] } },
    { h: '2. Keep or destroy?' },
    { exercise: { type: 'classify', prompt: 'It is January 2027. Keep or destroy?', categories: ['Keep', 'Destroy'], items: [
      { text: 'DVIR from August 2026', answer: 'Destroy', why: 'More than 3 months old, so it can be destroyed.' },
      { text: 'Hours records tied to an open lawsuit', answer: 'Keep', why: 'A legal hold overrides normal retention.' },
      { text: 'Qualification file, driver left in 2025', answer: 'Keep', why: 'Employment + 3 years.' },
      { text: 'Accident register entry from 2025', answer: 'Keep', why: 'The register is kept 3 years, so 2025 entries stay.' }
    ] } },
    { h: '3. Work out the date' },
    { exercise: { type: 'extract', sourceLabel: 'Record', source: 'Driver 640 left the company on 30 June 2026. Truck 715 was sold on 15 January 2027.', fields: [
      { label: 'Keep DQ file until (year)', accept: ['2029'] },
      { label: 'Keep truck 715 maintenance records until (month)', accept: ['July', 'July 2027', 'Jul'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'DQ file: employment end June 2026 + 3 years = June 2029. Maintenance: 6 months after the truck leaves your control, 15 January + 6 months = 15 July 2027.' }] },
    { h: '4. Store it right' },
    { exercise: { type: 'choose', prompt: 'Where are drug and alcohol records kept?', options: [
      { text: 'Separately and securely, with limited access', correct: true, why: 'Drug and alcohol records are confidential and kept apart.' },
      { text: 'In the driver\'s qualification file', correct: false, why: 'They must be kept separate from the DQ file.' },
      { text: 'In the shared dispatch folder', correct: false, why: 'Too many people can see it.' },
      { text: 'With the driver\'s payroll file', correct: false, why: 'Not secure for this.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A driver left in March 2025. When can their qualification file be destroyed?', o: ['After March 2028, without a legal hold', 'Right away, as they no longer work here', 'After 6 months, like hours records', 'Never; these files are kept forever'], a: 0, e: 'Driver qualification files are kept for employment + 3 years (391.51), unless a legal hold applies.' },
    { t: 'wwyd', q: 'Records are due for shredding, but a crash claim involving them is likely. You:', o: ['Place them on hold and keep them', 'Shred them on schedule as the map says', 'Shred only the paper copies', 'Ask the driver whether to keep them'], a: 0, e: 'A legal hold overrides every retention period when a claim, lawsuit or investigation is open or likely.' },
    { t: 'scenario', q: 'What is the risk of keeping every record forever?', o: ['It costs money and creates legal risk', 'FMCSA fines carriers that keep records', 'Old records become legally invalid', 'Insurers refuse to cover old records'], a: 0, e: 'Keeping everything costs storage and keeps private data exposed for longer. Use the map.' }
  ],
  takeaways: ['Use a retention map: DQ employment + 3 years, HOS 6 months, DVIR 3 months.', 'A legal hold overrides every period.', 'Keep drug and alcohol records separate; destroy securely.'],
  tips: ['Review the map every January before destroying anything.', 'Record what was destroyed and when.'],
  mistakes: ['Destroying records tied to an open claim.', 'Filing drug test results in the DQ file.']
});

/* ===================== Round 3: Safety and After-Hours Advanced ===================== */

/* ---------- After-Hours Advanced: Weather and Road Conditions ---------- */
deepen('afhadvanced.m3.l1', {
  minutes: 18,
  body: [
    { h: 'A snow night, call by call' },
    { dialog: [
      ['Driver', 'Snow\'s getting heavy on I-80 west of Laramie. I can barely see the lines.'],
      ['You', 'Okay. Your call on stopping is the right one to make. What do you see ahead?'],
      ['Driver', 'Trucks pulling over. I\'m doing 30.'],
      ['You', 'The state road map shows I-80 westbound closed at the next exit for a crash. There\'s a truck stop at exit 290, about 4 miles. Can you get there safely?'],
      ['Driver', 'Yeah, I\'ll take it.'],
      ['You', 'Good. Call me when you\'re parked. I\'ll tell dispatch now so the receiver hears tonight, not at 08:00.'],
      ['You', '(to dispatch) T-447 stopping at exit 290 for weather and closure. Earliest restart after the road reopens; check 06:00. Delivery tomorrow 10:00 is at risk.']
    ] },
    `You gave facts from an official source, backed the driver\'s judgment and told dispatch while there was time to move the appointment.`,
    { h: 'Words that help and words that push' },
    { compare: {
      yes: { title: 'Supports the decision', items: ['"Your call. What are you seeing?"', '"The 511 map shows a closure at exit 290."', '"Stop where it\'s safe; I\'ll handle dispatch."'] },
      no: { title: 'Pressure (never)', items: ['"Everybody else is getting through."', '"The customer will cancel us if you stop."', '"Just push through to the next state."'] }
    } }
  ],
  practiceTitle: 'Work the weather',
  practice: [
    { h: '1. Pick the source' },
    { exercise: { type: 'classify', prompt: 'Which source answers each question best?', categories: ['511 / DOT map', 'Weather Service', 'Telematics', 'The driver'], items: [
      { text: 'Is the interstate closed ahead?', answer: '511 / DOT map', why: '511 and DOT maps show official closures.' },
      { text: 'Is a blizzard warning issued for tonight?', answer: 'Weather Service', why: 'The Weather Service issues official warnings.' },
      { text: 'Which of our trucks are near the storm?', answer: 'Telematics', why: 'Telematics shows where trucks are now.' },
      { text: 'What does the road look like right now?', answer: 'The driver', why: 'Eyes on the road.' }
    ] } },
    { h: '2. Support or pressure?' },
    { exercise: { type: 'classify', prompt: 'Sort what an agent might say.', categories: ['Supports', 'Pressure'], items: [
      { text: '"Find a safe place and stop if you need to."', answer: 'Supports', why: 'It leaves the decision with the driver.' },
      { text: '"Other trucks are getting through fine."', answer: 'Pressure', why: 'Pushes the driver on.' },
      { text: '"The truck stop at exit 290 is 4 miles ahead."', answer: 'Supports', why: 'Useful facts help the driver decide.' },
      { text: '"This delivery can\'t be late, keep going."', answer: 'Pressure', why: 'Pressure to keep driving in danger is coercion under 390.6.' }
    ] } },
    { h: '3. Tell dispatch' },
    { exercise: { type: 'multi', prompt: 'A driver stops for weather at 23:30. What goes in your message to dispatch? Select all that apply.', options: [
      { text: 'Unit and exact location', correct: true, why: 'Where the truck is.' },
      { text: 'Reason: weather and any closure', correct: true, why: 'Dispatch needs the reason to update the customer.' },
      { text: 'Expected restart or next check time', correct: true, why: 'So appointments can move.' },
      { text: 'Your opinion of the driver\'s skill in snow', correct: false, why: 'Opinions aren\'t relevant to the plan.' },
      { text: 'A full weather forecast for the whole state', correct: false, why: 'Give the closure and restart time; dispatch can check the rest.' }
    ] } },
    { h: '4. Chains' },
    { exercise: { type: 'choose', prompt: 'A driver asks if chains are required on the pass ahead. You:', options: [
      { text: 'Check the state\'s official source and company procedure', correct: true, why: 'Chain rules vary by state.' },
      { text: 'Say yes, chains are always required in snow', correct: false, why: 'Chain rules vary by state and road; check official sources.' },
      { text: 'Say no, chains are only for passenger cars', correct: false, why: 'Wrong: many states require chains on trucks.' },
      { text: 'Tell them to ask another driver at the truck stop', correct: false, why: 'Use official state sources, not hearsay.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'A driver says fog is so thick they can\'t see 50 feet. Dispatch wants the load on time. You:', o: ['Back the driver\'s decision to stop safely', 'Ask them to try for another 30 minutes', 'Tell them to follow a truck ahead closely', 'Pass dispatch\'s number so they can decide'], a: 0, e: 'In dangerous conditions the driver decides and must stop until it is safe (392.14). Never pressure them (390.6).' },
    { t: 'scenario', q: 'A driver stops for weather at night. Why tell dispatch right away, rather than at the morning handoff?', o: ['The customer and appointments can move in time', 'Dispatch must approve each weather stop first', 'The driver can\'t restart without dispatch', 'Night stops are billed at a higher rate'], a: 0, e: 'Early notice lets dispatch tell the customer and move appointments while there is still time.' },
  ],
  takeaways: ['The driver decides to stop; never pressure them.', 'Use 511, DOT maps, Weather Service alerts and telematics.', 'Tell dispatch early with location and restart time.'],
  tips: ['Keep the 511 links for your main lanes bookmarked.', 'Suggest a specific safe place to stop, from the map.'],
  mistakes: ['Repeating dispatch\'s pressure to the driver.', 'Guessing chain rules instead of checking.']
});

/* ---------- After-Hours Advanced: Night Verification ---------- */
deepen('afhadvanced.m4.l1', {
  minutes: 18,
  body: [
    { h: 'An impersonation call' },
    { dialog: [
      ['Caller', 'Hey, this is Mike from the Dallas terminal. My phone died, I\'m on a friend\'s phone. Where\'s trailer 6612 parked? The driver needs it and he\'s not answering.'],
      ['You', 'I can help. I\'ll call you back on the terminal number in our directory.'],
      ['Caller', 'No, the terminal line is off at night, just tell me the lot.'],
      ['You', 'I\'m not able to share locations on an unverified call. I\'ll reach the driver myself and have them call the terminal.'],
      ['Caller', 'This is ridiculous.'],
      ['You', 'I understand. That\'s the procedure. Have a good night.']
    ] },
    `Three warning signs: a new phone, urgency, and pushback against the callback. Then you log it and tell security, because someone is interested in trailer 6612 tonight.`,
    { h: 'Polite refusals that work' },
    { table: { head: ['Request', 'What you say'], rows: [
      ['Location of a trailer', '"I\'ll call you back on the number in our file."'],
      ['Gate code', '"I can\'t share codes on this call. I\'ll contact the yard to let the driver in."'],
      ['Change a phone number', '"Changes are done in office hours by the owner of the record."'],
      ['Release a unit', '"I need the documented authorization. I\'ll escalate to my team leader."']
    ] } }
  ],
  practiceTitle: 'Verify at night',
  practice: [
    { h: '1. Share, verify or never?' },
    { exercise: { type: 'classify', prompt: 'How do you handle each request at night?', categories: ['Verify first', 'Never at night'], items: [
      { text: 'Where a loaded trailer is parked', answer: 'Verify first', why: 'Only to a verified person who needs it.' },
      { text: 'Change a vendor\'s bank details', answer: 'Never at night', why: 'Escalate to the owner in working hours.' },
      { text: 'Gate code for the yard', answer: 'Verify first', why: 'Give it only after verifying the caller.' },
      { text: 'A driver\'s login password', answer: 'Never at night', why: 'Passwords are never shared, with anyone.' },
      { text: 'Seal number for a load', answer: 'Verify first', why: 'Only what is needed.' }
    ] } },
    { h: '2. Spot the signs' },
    { exercise: { type: 'multi', prompt: 'Which are warning signs in a night call? Select all that apply.', options: [
      { text: '"My phone died, I\'m on a friend\'s phone"', correct: true, why: 'It\'s a common impersonation opener, so verify.' },
      { text: 'Pushback against a callback', correct: true, why: 'A real caller can wait.' },
      { text: 'Strong urgency', correct: true, why: 'Used to rush you.' },
      { text: 'Caller gives a unit number that matches the file', correct: false, why: 'Not a warning by itself, but not proof either.' },
      { text: 'Caller asks you to call back on the number in the file', correct: false, why: 'Offering a callback on a known number is a good sign.' }
    ] } },
    { h: '3. Report it' },
    { exercise: { type: 'extract', sourceLabel: 'Call', source: 'At 01:12 a caller from 555-0147 asked where trailer 6612 was parked and refused a callback.', fields: [
      { label: 'Time', accept: ['01:12', '0112'] },
      { label: 'Number', accept: ['555-0147', '5550147'] },
      { label: 'Trailer asked about', accept: ['6612'] }
    ] } },
    { h: '4. Nothing shared' },
    { exercise: { type: 'choose', prompt: 'You refused the caller and shared nothing. Do you report it?', options: [
      { text: 'Yes: time, number, exact words, to security', correct: true, why: 'The load may be at risk tonight.' },
      { text: 'No, since nothing was shared', correct: false, why: 'The attempt still matters.' },
      { text: 'Only if they call a second time', correct: false, why: 'Report the first one.' },
      { text: 'Only in the morning handoff', correct: false, why: 'The risk is tonight.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'A caller says they\'re a manager and gives a new number to call back on. You:', o: ['Call back on the number in your directory', 'Call the number they gave, since it\'s new', 'Share the info, since managers are trusted', 'Ask for their employee ID and then share'], a: 0, e: 'Call back on the number in the file, never on one the caller gives.' },
    { t: 'scenario', q: 'Why are night calls about load locations higher risk?', o: ['The office is thin and thieves know it', 'Night calls are recorded less often', 'Drivers lose their phones more at night', 'Locations change more often at night'], a: 0, e: 'Criminals target the hours when fewer people can check a story.' },
    { t: 'scenario', q: 'At 02:00 a vendor asks to update their payment details. What happens?', o: ['Escalate to the owner for working hours', 'Update it if they give the invoice number', 'Update it after a callback on their number', 'Update it and email the vendor to confirm'], a: 0, e: 'Payment, phone and email changes are never done at night. Escalate to the owner in working hours.' }
  ],
  takeaways: ['Call back on the number on file, never one the caller gives.', 'Some things are never done at night: payment changes, passwords.', 'Report every attempt, even if nothing was shared.'],
  tips: ['Keep a few polite refusal lines ready.', 'Note exact words: they help security spot patterns.'],
  mistakes: ['Trusting a caller because they know a unit number.', 'Not reporting an attempt because it failed.']
});

/* ---------- After-Hours Advanced: Theft at Night ---------- */
deepen('afhadvanced.m4.l2', {
  minutes: 18,
  body: [
    { h: 'Reading the screen' },
    { tabs: [
      { label: '01:40', body: [{ msg: { kind: 'note', title: 'Telematics', text: 'Trailer 8830 (loaded, electronics) · dropped at Lot B since 18:00 · status: MOVING 22 mph · no tractor assigned' } }] },
      { label: '01:42', body: [{ ul: ['Check: is any driver dispatched to 8830? No.', 'Call security on-call: answered. Gave trailer, location, speed, heading.', 'Security calls police with live location.'] }] },
      { label: '01:55', body: [{ msg: { kind: 'note', title: 'Telematics', text: 'Trailer 8830 · tracker last report 01:51 · signal lost' } }, { ul: ['Record the last position and time.', 'Tell security the signal dropped.'] }] },
      { label: '02:30', body: [{ msg: { kind: 'good', title: 'Your log', text: '01:40 8830 moving no tractor · 01:42 security on-call (J.) · 01:51 last ping I-35 N mi 214 · 01:55 told security signal lost · 02:30 police located trailer per security.' } }] }
    ] },
    { h: 'A driver under duress' },
    { dialog: [
      ['Driver', 'Good evening, sir. This is unit 4117. Everything is fine.'],
      ['You', '(the driver is T-1417 and never calls you sir) Okay, thanks for checking in. Talk later.'],
      ['You', '(to security on-call) Possible duress: T-1417 driver called using the wrong unit number and an unusual tone. Last position I-10 E mile 612 at 03:04.']
    ] },
    `You kept your tone normal so nobody near the driver noticed, then escalated straight away.`
  ],
  practiceTitle: 'Spot and respond',
  practice: [
    { h: '1. Is it a warning sign?' },
    { exercise: { type: 'classify', prompt: 'Sort each event.', categories: ['Warning sign', 'Normal'], items: [
      { text: 'Loaded trailer moving, no tractor assigned', answer: 'Warning sign', why: 'It may be hook-and-go theft.' },
      { text: 'Tracker goes dark right after a stop off route', answer: 'Warning sign', why: 'Devices can be unplugged.' },
      { text: 'Truck parked at its planned 10-hour stop', answer: 'Normal', why: 'It\'s where the plan says it should be.' },
      { text: 'Seal number differs from the paperwork', answer: 'Warning sign', why: 'A seal mismatch can mean tampering.' }
    ] } },
    { h: '2. Order the response' },
    { exercise: { type: 'order', prompt: 'A loaded trailer is moving with no tractor. Put your steps in order.', items: ['Check whether anyone is dispatched to it', 'Call security on-call with location and heading', 'If unreachable, call your after-hours team leader', 'Record times, positions and calls'] } },
    { h: '3. Never' },
    { exercise: { type: 'multi', prompt: 'Which should nobody do? Select all that apply.', options: [
      { text: 'Have a nearby driver follow the trailer', correct: true, why: 'Never chase; it puts people in danger.' },
      { text: 'Block the thieves at the gate', correct: true, why: 'Never confront thieves; call police.' },
      { text: 'Post about the theft in a drivers\' group chat', correct: true, why: 'Don\'t share outside the response.' },
      { text: 'Give police the live location through security', correct: false, why: 'That is the right move.' },
      { text: 'Tell security the trailer number and last seal', correct: false, why: 'That helps the response, so it\'s the right thing to do.' }
    ] } },
    { h: '4. Duress' },
    { exercise: { type: 'choose', prompt: 'A driver sounds oddly formal and gives a wrong unit number. You:', options: [
      { text: 'End the call normally, then escalate at once', correct: true, why: 'Don\'t alert anyone nearby.' },
      { text: 'Ask "Are you being forced to say this?"', correct: false, why: 'Could put the driver in danger.' },
      { text: 'Correct the unit number and carry on', correct: false, why: 'It may be a signal.' },
      { text: 'Wait until they call again', correct: false, why: 'Act now while the trail is fresh.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'A tracker goes dark 20 minutes after a high-value pickup, at an off-route stop. You:', o: ['Record the last position and call security', 'Wait an hour for the tracker to come back', 'Ask a nearby driver to drive past it', 'Email the morning team to check it'], a: 0, e: 'An off-route stop near pickup plus a dark tracker is a theft warning. Record the last position and escalate now.' },
    { t: 'scenario', q: 'Who handles recovering a stolen trailer?', o: ['Police, with information from security', 'The nearest company driver on the route', 'The after-hours agent on the desk', 'The customer who owns the freight'], a: 0, e: 'Nobody chases or confronts. Police handle recovery.' },
    { t: 'scenario', q: 'Why record times and readings during a possible theft?', o: ['Security and police need an accurate timeline', 'The log is used to bill the customer later', 'It proves the agent was awake on shift', 'Trackers delete their data after an hour'], a: 0, e: 'A precise timeline of positions and calls helps security and police act.' }
  ],
  takeaways: ['Watch for movement without a tractor, dark trackers, off-route stops and duress.', '911 if anyone is in danger; then security on-call, then your leader.', 'Never chase or confront; record everything.'],
  tips: ['Know who is dispatched to each loaded trailer before you escalate.', 'Keep your voice normal on a possible duress call.'],
  mistakes: ['Asking a driver to follow a stolen trailer.', 'Waiting to see if a dark tracker comes back.']
});

/* ---------- After-Hours Advanced: Busy Night Triage ---------- */
deepen('afhadvanced.m1.l1', {
  minutes: 18,
  body: [
    { h: 'Ten minutes, three calls' },
    { table: { head: ['Time', 'Call', 'Priority', 'First action'], rows: [
      ['02:10', 'T-305 flat tire, parked at a truck stop, delivery 09:00', '4', 'Note it; vendor after the others'],
      ['02:14', 'TR-918 reefer alarm, box 41°F vs 34°F, loaded produce', '3', 'Driver checks unit; call reefer vendor'],
      ['02:17', 'T-122 crash, driver says the other driver is hurt', '1', '911 confirmed; team leader and safety now']
    ] } },
    `Arrival order was 305, 918, 122. Work order: 122, 918, 305. The tire waits because it gets no worse while parked.`,
    { msg: { kind: 'note', title: 'Running board · 02:30', text: '1 T-122 crash, injury · 911, police on scene · safety told 02:19 · check 02:45\n2 TR-918 reefer 41°F · vendor ETA 03:30 · driver restarting unit · check 02:50\n3 T-305 flat, parked safe · vendor called 02:28 ETA 04:00 · check 04:00' } },
    { h: 'Asking for help' },
    { dialog: [
      ['You', 'It\'s Priya on the desk. I\'ve got a crash with an injury, a warm reefer and a flat. A fourth just came in: a truck stuck in a lane. I need help.'],
      ['Team leader', 'Okay. I\'ll take the reefer and the flat. You keep the crash and the stuck truck.']
    ] }
  ],
  practiceTitle: 'Run the board',
  practice: [
    { h: '1. Prioritize' },
    { exercise: { type: 'order', prompt: 'Rank these open cases, highest priority first.', items: ['Driver reports smoke from the engine in a travel lane', 'Truck stopped on a narrow shoulder with a stop-now warning', 'Loaded reefer warming 3°F an hour', 'Driver stranded but safe, delivery at risk', 'Mirror cracked, truck parked for the night'] } },
    { h: '2. Which level?' },
    { exercise: { type: 'classify', prompt: 'Which priority level is each?', categories: ['Life and safety', 'Cargo at risk', 'Can wait'], items: [
      { text: 'Hazmat leak reported at a fuel stop', answer: 'Life and safety', why: 'A hazmat leak puts lives at risk; minutes matter.' },
      { text: 'High-value load parked in an unlit, empty lot', answer: 'Cargo at risk', why: 'Loss grows over time.' },
      { text: 'Amber warning lamp, truck parked for 10-hour break', answer: 'Can wait', why: 'Parked for a break with an amber lamp, it waits for the morning handoff.' },
      { text: 'Driver says they feel chest pain', answer: 'Life and safety', why: 'Chest pain is a 911 call first.' }
    ] } },
    { h: '3. Write the board line' },
    { exercise: { type: 'multi', prompt: 'What goes on each running board line? Select all that apply.', options: [
      { text: 'Unit and problem', correct: true, why: 'What the case is.' },
      { text: 'Priority', correct: true, why: 'So you know the order.' },
      { text: 'What you are waiting for', correct: true, why: 'Name the vendor, police or driver you\'re waiting on.' },
      { text: 'Next check time', correct: true, why: 'So nothing is forgotten.' },
      { text: 'The driver\'s home phone and address', correct: false, why: 'Private and not needed.' },
      { text: 'The full text of every call', correct: false, why: 'The board is one line per case; details go in the note.' }
    ] } },
    { h: '4. When to call for help' },
    { exercise: { type: 'choose', prompt: 'You have three priority 1–3 cases and a fourth arrives. You:', options: [
      { text: 'Call your team leader for help now', correct: true, why: 'Ask for help early, before cases slip.' },
      { text: 'Work them one by one in arrival order', correct: false, why: 'Order by risk, and get help.' },
      { text: 'Put the newest case on hold until morning', correct: false, why: 'It may be the most urgent.' },
      { text: 'Wait until something slips, then call', correct: false, why: 'Once something slips, it\'s too late to prevent it.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A flat tire at a truck stop came in before a reefer alarm on a loaded produce trailer. Which first?', o: ['The reefer: losses grow by the hour', 'The tire: it arrived first', 'Both together on one vendor call', 'Neither until the morning shift'], a: 0, e: 'Work by what gets worse fastest. A parked flat doesn\'t get worse; warming produce does.' },
    { t: 'wwyd', q: 'A vendor gives a 03:40 ETA for a reefer tech. What do you write on the board?', o: ['A check time of 03:40 for that case', 'Nothing, the vendor will call you', 'A note to check at the morning handoff', 'Case closed, since a vendor is booked'], a: 0, e: 'Write the check time and keep it, so the case isn\'t forgotten if the vendor is late.' },
    { t: 'scenario', q: 'When should you re-sort the running board?', o: ['After every call or update', 'Once an hour, on the hour', 'At the start of the shift', 'Only when a case is closed'], a: 0, e: 'Priorities change with each call. Re-sort after every call.' }
  ],
  takeaways: ['Work by what gets worse fastest, not arrival order.', 'Keep a running board with check times; re-sort after every call.', 'Call your team leader before the desk is overloaded.'],
  tips: ['Write the check time the moment a vendor gives an ETA.', 'Say the number of open priority cases when you ask for help.'],
  mistakes: ['Working calls in the order they arrived.', 'Waiting until something slips before asking for help.']
});

/* ---------- After-Hours Advanced: Crash Calls ---------- */
deepen('afhadvanced.m2.l1', {
  minutes: 18,
  body: [
    { h: 'The first five minutes' },
    { dialog: [
      ['Driver', '(shaken) I hit a car. It pulled out in front of me.'],
      ['You', 'Okay, I\'m here. Is anyone hurt? Are you hurt?'],
      ['Driver', 'The other driver\'s holding his arm. I\'m okay.'],
      ['You', 'Has 911 been called?'],
      ['Driver', 'Somebody\'s calling now.'],
      ['You', 'Good. Are your flashers on? Can you put out your triangles safely and stay away from traffic?'],
      ['Driver', 'Yeah.'],
      ['You', 'Where are you exactly?'],
      ['Driver', 'US-287 north at the light by the Walmart in Decatur.'],
      ['You', 'I\'m letting my team leader and safety know now. Stay with police, take photos when it\'s safe, and don\'t argue about who caused it. I\'ll call you back in ten minutes.']
    ] },
    `People, scene, notify, facts, evidence: in that order, and calm all the way through.`,
    { h: 'The note safety receives' },
    { msg: { kind: 'good', title: 'Crash notice · 21:48', text: 'T-260 · US-287 N at the light by the Walmart, Decatur TX · 21:41 · car pulled out, our truck struck it · other driver arm injury, 911 called, EMS en route · our driver OK · police on scene (Decatur PD), report # pending · truck drivable, car needs tow · load: dry, no hazmat · photos to follow · safety told 21:46' } }
  ],
  practiceTitle: 'Take the crash call',
  practice: [
    { h: '1. Order the steps' },
    { exercise: { type: 'order', prompt: 'Put the crash call steps in order.', items: ['Anyone hurt? 911 called?', 'Make the scene safe: flashers, triangles, away from traffic', 'Notify team leader and safety', 'Collect the facts', 'Photos, if safe'] } },
    { h: '2. Tell the driver' },
    { exercise: { type: 'classify', prompt: 'What do you tell the driver?', categories: ['Do', 'Don\'t'], items: [
      { text: 'Cooperate with police', answer: 'Do', why: 'Cooperating with police is required and right.' },
      { text: 'Argue about who caused it', answer: 'Don\'t', why: 'Never admit or argue fault.' },
      { text: 'Post about it on social media', answer: 'Don\'t', why: 'Posting can harm the driver and the company; never do it.' },
      { text: 'Take photos when it\'s safe', answer: 'Do', why: 'Photos are evidence for safety and insurance.' },
      { text: 'Leave before police allow it', answer: 'Don\'t', why: 'The driver stays until police release them.' }
    ] } },
    { h: '3. Collect the facts' },
    { exercise: { type: 'extract', sourceLabel: 'Driver says', source: 'It\'s T-260 on US-287 north in Decatur. Happened at 21:41. One car, the guy hurt his arm. Decatur PD is here.', fields: [
      { label: 'Unit', accept: ['T-260', 't260', '260'] },
      { label: 'Time', accept: ['21:41', '2141'] },
      { label: 'Police agency', accept: ['Decatur PD', 'Decatur police', 'Decatur'] }
    ] } },
    { h: '4. Testing' },
    { exercise: { type: 'choose', prompt: 'Does this crash need a post-accident test?', options: [
      { text: 'Safety decides; you tell them now', correct: true, why: 'Strict time limits apply.' },
      { text: 'Yes, you book a test right away', correct: false, why: 'Safety decides post-accident testing, not the agent.' },
      { text: 'No, only if the driver was cited', correct: false, why: 'The testing decision belongs to safety.' },
      { text: 'Ask the driver if they want one', correct: false, why: 'Testing isn\'t optional; safety decides.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'What is your first question on a crash call?', o: ['Is anyone hurt, and has 911 been called?', 'Who caused the crash, and was anyone cited?', 'Is the truck still drivable after the crash?', 'What is the load\'s delivery appointment?'], a: 0, e: 'People first. Then the scene, notify, facts and evidence.' },
    { t: 'scenario', q: 'The other driver demands our driver sign a statement. What do you advise?', o: ['Don\'t sign; cooperate with police', 'Sign it to calm the situation', 'Sign it if police are watching', 'Rewrite it first, then sign'], a: 0, e: 'The driver cooperates with police but doesn\'t sign statements or admit fault at the scene.' }
  ],
  takeaways: ['People, scene, notify, facts, evidence.', 'Safety hears at once and decides on reports and testing.', 'Drivers cooperate with police and don\'t argue fault or sign statements.'],
  tips: ['Keep your voice slow and steady; it calms the driver.', 'Set a callback time before you hang up.'],
  mistakes: ['Saving the crash for the morning handoff.', 'Asking about delivery before asking about injuries.']
});

/* ---------- Safety Beginner: What the Safety Team Does ---------- */
deepen('safety.m1.l1', {
  minutes: 17,
  body: [
    { h: 'A day on the safety desk' },
    { table: { head: ['Time', 'What comes in', 'Safety\'s part'], rows: [
      ['07:30', 'Expiry list: 3 medical certificates due in 30 days', 'Qualify: tell dispatch to plan exams into home time'],
      ['09:10', 'Random selection list for this quarter', 'Test: notify selected drivers to go for testing right away'],
      ['11:00', 'Roadside inspection: truck out of service for brakes', 'Inspect: confirm repair before the truck moves'],
      ['14:20', 'Speeding alerts from telematics', 'Monitor: coach the top drivers'],
      ['16:45', 'Crash call from the field', 'Respond: decide on reports and testing']
    ] } },
    { h: 'Bringing something to safety' },
    { dialog: [
      ['Dispatcher', 'Quick one: driver 412 told me his license got suspended last week. He\'s due out tomorrow.'],
      ['Safety specialist', 'Thanks for telling me straight away. I\'ll pull his driving record now. Until I confirm, don\'t dispatch him.'],
      ['Dispatcher', 'Okay. I\'ll find another driver for the load.']
    ] },
    `The dispatcher brought the fact quickly and acted on safety\'s decision. Safety decided whether the driver was qualified.`
  ],
  practiceTitle: 'Who owns it?',
  practice: [
    { h: '1. Who sets the rule?' },
    { exercise: { type: 'classify', prompt: 'Who is behind each?', categories: ['FMCSA', 'State', 'CVSA', 'PHMSA'], items: [
      { text: 'Writes the federal motor carrier safety regulations', answer: 'FMCSA', why: 'FMCSA writes the FMCSRs in 49 CFR Parts 350–399.' },
      { text: 'Issues CDLs', answer: 'State', why: 'States issue CDLs, following federal Part 383 rules.' },
      { text: 'Out-of-service criteria for inspectors', answer: 'CVSA', why: 'CVSA publishes the out-of-service criteria inspectors use.' },
      { text: 'Hazardous materials rules', answer: 'PHMSA', why: 'PHMSA writes the hazmat rules in 49 CFR Parts 171–180.' }
    ] } },
    { h: '2. Which safety job?' },
    { exercise: { type: 'classify', prompt: 'Which part of safety\'s work is each?', categories: ['Qualify', 'Test', 'Monitor', 'Respond'], items: [
      { text: 'Checking a new driver\'s medical status', answer: 'Qualify', why: 'Medical status is part of driver qualification.' },
      { text: 'Random drug test selection', answer: 'Test', why: 'Drug and alcohol program.' },
      { text: 'Reviewing hours-of-service logs', answer: 'Monitor', why: 'Log reviews are how safety monitors hours.' },
      { text: 'Handling an audit notice', answer: 'Respond', why: 'Audits are something safety responds to.' }
    ] } },
    { h: '3. Your part' },
    { exercise: { type: 'multi', prompt: 'What does every department owe safety? Select all that apply.', options: [
      { text: 'Follow the rules for its own work', correct: true, why: 'Every department follows the rules for its own work.' },
      { text: 'Pass safety facts on quickly and accurately', correct: true, why: 'Safety acts on them.' },
      { text: 'Stop work that looks unsafe and ask', correct: true, why: 'Anyone can stop and ask when work looks unsafe.' },
      { text: 'Decide whether a driver is qualified', correct: false, why: 'Only safety decides qualification.' },
      { text: 'Set the company\'s safety policy', correct: false, why: 'Safety and leadership set policy; other departments follow it.' }
    ] } },
    { h: '4. Quick fact' },
    { exercise: { type: 'choose', prompt: 'A dispatcher hears a driver\'s license was suspended. What first?', options: [
      { text: 'Tell safety now; don\'t dispatch until they confirm', correct: true, why: 'Safety checks qualification before the driver runs.' },
      { text: 'Dispatch the load; check later', correct: false, why: 'Could put an unqualified driver on the road.' },
      { text: 'Ask the driver to show their license', correct: false, why: 'Safety checks the record.' },
      { text: 'Wait for the annual review', correct: false, why: 'A suspended driver can\'t drive today; waiting is too late.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Who writes the conditions inspectors use to put a truck out of service?', o: ['CVSA', 'FMCSA', 'The state DMV', 'The carrier'], a: 0, e: 'CVSA sets the inspection procedures and out-of-service criteria used across North America.' },
    { t: 'wwyd', q: 'A driver mentions to you they started a new medication. You:', o: ['Tell safety so they can check qualification', 'Ask the driver what the medication is for', 'Wait to see if it affects their driving first', 'Tell dispatch to take them off the board'], a: 0, e: 'Pass safety facts on quickly. Safety decides what it means for qualification.' },
    { t: 'scenario', q: 'Who owns the safety program at a carrier?', o: ['The safety manager', 'Each driver for themselves', 'The dispatch supervisor', 'The insurance company'], a: 0, e: 'Tasks are shared differently at each company, but the safety manager owns the program.' }
  ],
  takeaways: ['Safety qualifies, tests, monitors, inspects and responds.', 'FMCSA, states, CVSA and PHMSA set and enforce the rules.', 'Bring facts to safety quickly; safety decides.'],
  tips: ['Learn who covers safety after hours at your company.', 'When in doubt, ask safety before acting.'],
  mistakes: ['Deciding a driver is fine to drive without asking safety.', 'Sitting on a safety fact until the next meeting.']
});

/* ---------- Safety Beginner: Finding the Rule ---------- */
deepen('safety.m1.l2', {
  minutes: 17,
  body: [
    { h: 'From a question to the part' },
    { dialog: [
      ['Coordinator', 'A driver wants to know if he can do a 34-hour restart this weekend. Who do I ask?'],
      ['Safety specialist', 'That\'s hours of service, Part 395. I can answer it. What were his last 8 days?'],
      ['Coordinator', 'And another one: the shop asks how long to keep DVIRs.'],
      ['Safety specialist', 'That\'s Part 396. Three months. You can read 396.11 on eCFR.gov if you want the exact words.']
    ] },
    { h: 'Reading eCFR' },
    { ol: ['Go to eCFR.gov and choose Title 49.', 'Open the part (for example 396), then the section (396.11).', 'Read the whole section, including exceptions.', 'Check FMCSA guidance for common questions.', 'If the decision matters, confirm with your safety manager.'] },
    { callout: { kind: 'info', title: 'Summaries simplify', text: 'Training, posters and online posts leave out exceptions. The rule text and official guidance are the authority.' } }
  ],
  practiceTitle: 'Find the part',
  practice: [
    { h: '1. Match the question' },
    { exercise: { type: 'classify', prompt: 'Which part covers each question?', categories: ['382', '391', '393', '395', '396'], items: [
      { text: 'When is a random drug test due?', answer: '382', why: 'Drug and alcohol testing.' },
      { text: 'What goes in a driver qualification file?', answer: '391', why: 'Part 391 covers driver qualification files.' },
      { text: 'How many tie-downs does this load need?', answer: '393', why: 'Part 393 covers cargo securement.' },
      { text: 'Can the driver use personal conveyance?', answer: '395', why: 'Part 395 covers hours of service, including personal conveyance.' },
      { text: 'When is the annual inspection due?', answer: '396', why: 'Part 396 covers inspection and maintenance.' }
    ] } },
    { h: '2. More parts' },
    { exercise: { type: 'classify', prompt: 'Which part covers each?', categories: ['383', '387', '390', '392'], items: [
      { text: 'CDL classes and endorsements', answer: '383', why: 'Part 383 covers CDLs, classes and endorsements.' },
      { text: 'Minimum insurance', answer: '387', why: 'Part 387 sets minimum financial responsibility.' },
      { text: 'Definition of an "accident"', answer: '390', why: 'General rules and definitions.' },
      { text: 'Rules on distracted driving', answer: '392', why: 'Part 392 covers driving rules, including phones.' }
    ] } },
    { h: '3. Where to read' },
    { exercise: { type: 'choose', prompt: 'Where do you read the current text of 49 CFR 395.3?', options: [
      { text: 'eCFR.gov', correct: true, why: 'The current official text, free.' },
      { text: 'A trucking forum thread', correct: false, why: 'Forums aren\'t authoritative; read eCFR.' },
      { text: 'Last year\'s training slides', correct: false, why: 'May be out of date.' },
      { text: 'A driver\'s memory of the rule', correct: false, why: 'Memory isn\'t reliable for exact rule text.' }
    ] } },
    { h: '4. Ask well' },
    { exercise: { type: 'choose', prompt: 'Which question gets the fastest answer from safety?', options: [
      { text: '"A 395 question: can driver 214 restart after 34 hours off?"', correct: true, why: 'Names the part and the facts.' },
      { text: '"Quick question about a driver."', correct: false, why: 'No part or facts, so safety must ask follow-ups.' },
      { text: '"Is this legal?"', correct: false, why: 'Too vague to answer without the facts.' },
      { text: '"Can you call me?"', correct: false, why: 'No facts, so safety can\'t start on the answer.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'The shop asks how long DVIRs are kept. Which part?', o: ['Part 396', 'Part 395', 'Part 391', 'Part 382'], a: 0, e: 'Part 396 covers inspection, repair and maintenance, including DVIRs (396.11).' },
    { t: 'scenario', q: 'Which part covers cargo securement?', o: ['Part 393', 'Part 392', 'Part 390', 'Part 387'], a: 0, e: 'Part 393, parts and accessories, includes cargo securement.' },
    { t: 'wwyd', q: 'A training summary and the rule text on eCFR seem to differ. You:', o: ['Follow the rule text and ask safety', 'Follow the training summary instead', 'Use whichever answer is stricter', 'Ask a senior driver which one is right'], a: 0, e: 'Summaries simplify. The rule text is the authority; confirm with your safety manager.' }
  ],
  takeaways: ['382 testing, 391 qualification, 393 securement, 395 hours, 396 maintenance.', 'eCFR.gov has the current text; FMCSA guidance answers common questions.', 'Name the part when you ask safety.'],
  tips: ['Bookmark eCFR Title 49 Parts 382–396.', 'Keep a one-page part list at your desk.'],
  mistakes: ['Relying on a forum post for a rule.', 'Asking safety a vague question without facts.']
});

/* ---------- Safety Beginner: Driver Qualification File ---------- */
deepen('safety.m2.l1', {
  minutes: 18,
  body: [
    { h: 'A DQ file audit' },
    { table: { head: ['Item', 'Driver 318 (hired March 2025)', 'OK?'], rows: [
      ['Employment application', 'Signed 3 March 2025', 'Yes'],
      ['MVR at hire, each state in past 3 years', 'Texas only; driver lived in Oklahoma until 2024', 'Missing Oklahoma'],
      ['Safety performance history', 'Two previous employers, both answered', 'Yes'],
      ['Road test or CDL equivalent', 'Copy of valid Class A CDL', 'Yes'],
      ['Medical status', 'State record checked, valid to Aug 2026', 'Yes'],
      ['Annual review', 'Due March 2026: not done', 'Overdue']
    ] } },
    `Two gaps: the Oklahoma driving record and the annual review. Both are fixed now and noted, so an auditor sees the gap was found and closed.`,
    { h: 'When the previous employer doesn\'t answer' },
    { dialog: [
      ['Coordinator', 'One previous employer hasn\'t replied about driver 318.'],
      ['Safety specialist', 'They must respond within 30 days. Record every attempt with dates. If they still don\'t, we document our good-faith effort in the file.']
    ] }
  ],
  practiceTitle: 'Check the file',
  practice: [
    { h: '1. In the file or not?' },
    { exercise: { type: 'classify', prompt: 'Does each go in the DQ file?', categories: ['DQ file', 'Kept elsewhere'], items: [
      { text: 'Employment application', answer: 'DQ file', why: '391.21 puts the application in the DQ file.' },
      { text: 'Annual driving record review', answer: 'DQ file', why: '391.25 puts the annual review in the DQ file.' },
      { text: 'Drug test results', answer: 'Kept elsewhere', why: 'Kept separately under Part 382.' },
      { text: 'Road test certificate or CDL copy', answer: 'DQ file', why: '391.31 and 391.33 put it in the DQ file.' }
    ] } },
    { h: '2. Order the checks' },
    { exercise: { type: 'order', prompt: 'Put the qualification steps in order.', items: ['Employment application', 'Driving records, past employers, Clearinghouse', 'Medical and road test or CDL', 'New driving record and review every 12 months'] } },
    { h: '3. Work out the date' },
    { exercise: { type: 'extract', sourceLabel: 'Driver record', source: 'Driver 520 was hired on 10 April 2025 and still drives for you. Driver 521 left the company on 31 January 2026.', fields: [
      { label: 'Driver 520 first annual review due (month and year)', accept: ['April 2026', 'Apr 2026'] },
      { label: 'Keep driver 521\'s DQ file until (year)', accept: ['2029'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Driver 520: a new driving record and review every 12 months from hire, so April 2026. Driver 521: the file is kept for 3 years after leaving, so January 2029.' }] },
    { h: '4. Find the gap' },
    { exercise: { type: 'choose', prompt: 'A driver lived in two states in the past 3 years. At hire, how many driving record checks are needed?', options: [
      { text: 'One from each state', correct: true, why: 'Each state with a license in the past 3 years.' },
      { text: 'Only the current state', correct: false, why: 'All states in the past 3 years.' },
      { text: 'None if they have a valid CDL', correct: false, why: 'Records are still checked.' },
      { text: 'Only if they had a violation', correct: false, why: 'The check is required for every hire.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'You find a DQ file missing a driving record from a prior state. You:', o: ['Order it now and note the gap was fixed', 'Leave it, since the driver is already hired', 'Back-date a note saying it was done', 'Remove the driver\'s file from the audit'], a: 0, e: 'Fix the gap and record it honestly. Never back-date records.' },
    { t: 'scenario', q: 'How often is a driver\'s record reviewed after hire?', o: ['Every 12 months', 'Every 24 months', 'Only after a crash', 'Every 6 months'], a: 0, e: '391.25 requires a new driving record and review every 12 months.' }
  ],
  takeaways: ['Application, records, history, road test or CDL, medical, annual review.', 'Keep the file during employment and 3 years after.', 'Fix gaps honestly and record the fix.'],
  tips: ['Run a monthly report of annual reviews due.', 'Log every attempt to reach a previous employer.'],
  mistakes: ['Checking only the current state\'s driving record.', 'Filing drug test results in the DQ file.']
});

/* ---------- Safety Beginner: Medical Qualification ---------- */
deepen('safety.m2.l2', {
  minutes: 17,
  body: [
    { h: 'Planning an exam' },
    { dialog: [
      ['Safety specialist', 'Driver 117\'s medical expires on the 14th. Can you build the exam into his home time?'],
      ['Dispatcher', 'He\'s home the 9th and 10th. I\'ll route him back by the 8th.'],
      ['Safety specialist', 'Good. I\'ll book a registry examiner near him for the 9th and check the state record after.'],
      ['Dispatcher', 'And if the exam gives him a shorter card?'],
      ['Safety specialist', 'Then I\'ll update the expiry list and tell you the new date.']
    ] },
    { h: 'Expiry list' },
    { table: { head: ['Driver', 'Certificate expires', 'Status', 'Action'], rows: [
      ['117', '14 May', '30 days', 'Exam booked in home time 9 May'],
      ['204', '2 May', '18 days', 'Not booked: plan this week'],
      ['331', '20 April', 'Expired', 'Off the board until new exam'],
      ['415', '30 June', '12-month card for blood pressure', 'Watch list']
    ] } }
  ],
  practiceTitle: 'Keep drivers qualified',
  practice: [
    { h: '1. Who decides?' },
    { exercise: { type: 'classify', prompt: 'Who is responsible for each?', categories: ['Dispatch', 'Safety', 'Medical examiner'], items: [
      { text: 'Planning the exam into home time', answer: 'Dispatch', why: 'Planning time for the exam is dispatch\'s job.' },
      { text: 'Deciding if the driver is physically qualified', answer: 'Medical examiner', why: 'Only the medical examiner decides fitness.' },
      { text: 'Deciding when the driver returns to the board', answer: 'Safety', why: 'Safety confirms the new certificate before the driver returns.' },
      { text: 'Setting a shorter certificate period', answer: 'Medical examiner', why: 'To monitor a condition.' }
    ] } },
    { h: '2. Read the list' },
    { exercise: { type: 'multi', prompt: 'Which of these drivers need action this week? Select all that apply.', options: [
      { text: 'Driver 204: 18 days, not booked', correct: true, why: 'Plan the exam now.' },
      { text: 'Driver 331: expired', correct: true, why: 'Off the board until a new exam.' },
      { text: 'Driver 117: booked for 9 May', correct: false, why: 'The exam is already booked, so no action is needed.' },
      { text: 'Driver 415: valid to 30 June', correct: false, why: 'Watch, no action yet.' }
    ] } },
    { h: '3. Where to check' },
    { exercise: { type: 'choose', prompt: 'Since June 23, 2025, where does a carrier check a CDL driver\'s medical status?', options: [
      { text: 'The state driving record', correct: true, why: 'Results go electronically through FMCSA to the state.' },
      { text: 'A paper card the driver brings in', correct: false, why: 'No longer the main source.' },
      { text: 'The driver\'s doctor', correct: false, why: 'Not the official record.' },
      { text: 'The Clearinghouse', correct: false, why: 'That is for drug and alcohol.' }
    ] } },
    { h: '4. Variance' },
    { exercise: { type: 'choose', prompt: 'A driver has a vision exemption. What must they carry?', options: [
      { text: 'The variance document', correct: true, why: 'Variances must still be carried.' },
      { text: 'Nothing; it\'s all on the state record', correct: false, why: 'The variance is still carried.' },
      { text: 'Their eye doctor\'s phone number', correct: false, why: 'A phone number isn\'t required; the variance document is.' },
      { text: 'A copy of the DQ file', correct: false, why: 'The DQ file stays with the carrier, not in the truck.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'How long can a medical certificate be valid at most?', o: ['24 months', '12 months', '36 months', '6 months'], a: 0, e: 'Up to 24 months. The examiner may set a shorter period to monitor a condition.' },
    { t: 'scenario', q: 'A driver mentions a new heart condition. What do you do?', o: ['Tell safety at once', 'Note it for their next medical exam', 'Ask them to see a doctor next year', 'Take them off the board yourself'], a: 0, e: 'Tell safety at once; safety decides what it means for qualification.' }
  ],
  takeaways: ['A registry examiner certifies for up to 24 months.', 'Medical status is on the state driving record for CDL drivers.', 'Expired means off the board; plan exams into home time.'],
  tips: ['Work the expiry list 30 days ahead.', 'Book exams near the driver\'s home.'],
  mistakes: ['Letting a driver run on an expired certificate.', 'Waiting until expiry week to plan the exam.']
});

/* ---------- Safety Beginner: Drug and Alcohol Basics ---------- */
deepen('safety.m2.l3', {
  minutes: 18,
  body: [
    { h: 'Random selection, handled right' },
    { dialog: [
      ['DER', 'Driver 309 was selected for a random drug test. Where is he?'],
      ['Dispatcher', 'About 40 minutes from the yard, empty.'],
      ['DER', 'Please have him come straight in; there\'s a collection site near the yard. Just tell him he\'s needed for a test, no detail on the radio.'],
      ['Dispatcher', 'Okay. And his next load?'],
      ['DER', 'Plan it for after the collection. I\'ll tell you if anything changes, but not why.']
    ] },
    `Once notified, the driver goes to the collection site straight away. Dispatch learns only whether the driver is available.`,
    { h: 'Clearinghouse queries' },
    { table: { head: ['Query', 'When', 'If a record shows'], rows: [
      ['Full', 'Before a driver starts; driver consents in the Clearinghouse', 'Driver can\'t perform safety-sensitive work'],
      ['Limited', 'At least once a year for every driver', 'Full query within 24 hours, or driver comes off safety-sensitive work']
    ] } }
  ],
  practiceTitle: 'Run the program',
  practice: [
    { h: '1. Which test?' },
    { exercise: { type: 'classify', prompt: 'Which test type fits each?', categories: ['Pre-employment', 'Random', 'Reasonable suspicion', 'Follow-up'], items: [
      { text: 'New hire before their first load', answer: 'Pre-employment', why: 'A negative result is needed before the first load.' },
      { text: 'Unannounced selection from the pool', answer: 'Random', why: 'Random tests are unannounced and spread through the year.' },
      { text: 'Supervisor observes slurred speech and smell of alcohol', answer: 'Reasonable suspicion', why: 'Trained supervisor, specific signs.' },
      { text: 'Driver returned after a violation and SAP program', answer: 'Follow-up', why: 'Set by the SAP.' }
    ] } },
    { h: '2. Confidential?' },
    { exercise: { type: 'classify', prompt: 'Who may know each?', categories: ['Dispatch may know', 'DER only'], items: [
      { text: 'Driver 309 is unavailable today', answer: 'Dispatch may know', why: 'Dispatch needs to know availability to plan.' },
      { text: 'Driver 309\'s test result', answer: 'DER only', why: 'Test results are confidential to the DER.' },
      { text: 'Driver 309 is available again', answer: 'Dispatch may know', why: 'Dispatch needs to know availability to plan.' },
      { text: 'Why driver 309 was removed', answer: 'DER only', why: 'The reason is confidential to the DER.' }
    ] } },
    { h: '3. Work out the numbers' },
    { exercise: { type: 'extract', sourceLabel: 'Testing pool', source: 'The carrier has 200 drivers in its 2026 random pool. Minimum rates: 50% drugs, 10% alcohol.', fields: [
      { label: 'Minimum drug tests in 2026', accept: ['100'] },
      { label: 'Minimum alcohol tests in 2026', accept: ['20'] }
    ] } },
    { h: '4. Limited query hit' },
    { exercise: { type: 'choose', prompt: 'A limited annual query shows a record for a driver. What must happen?', options: [
      { text: 'Full query within 24 hours, or driver comes off', correct: true, why: '382.701 requires a full query within 24 hours, or the driver stops.' },
      { text: 'Nothing until next year\'s query', correct: false, why: 'Must act within 24 hours.' },
      { text: 'Fire the driver immediately', correct: false, why: 'Run the full query first.' },
      { text: 'Ask the driver what the record is', correct: false, why: 'Run the full query.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Since November 18, 2024, what happens to a driver in prohibited status?', o: ['The state removes CDL privileges', 'The carrier pays a fine for them', 'They may drive only intrastate', 'Nothing until their next medical'], a: 0, e: 'States remove CDL privileges until the driver completes return-to-duty.' }
  ],
  takeaways: ['Test types: pre-employment, random, post-accident, reasonable suspicion, return-to-duty, follow-up.', 'Full query before hire; at least a limited query yearly.', 'Results go to the DER; dispatch learns availability only.'],
  tips: ['Notify random selections when the driver can go straight to a site.', 'Keep the DER\'s number in the dispatch contact list.'],
  mistakes: ['Telling a driver why on an open radio channel.', 'Sharing test reasons with coworkers.']
});

/* ---------- Safety Beginner: ELD Records and Coercion ---------- */
deepen('safety.m3.l2', {
  minutes: 18,
  body: [
    { h: 'Correcting a log the right way' },
    { dialog: [
      ['Log auditor', 'Driver 207\'s ELD shows him on duty not driving at the Dalton shipper from 14:00 to 16:00, but the bill of lading says he loaded and left at 14:40.'],
      ['Log auditor', 'I\'ll propose an edit: driving from 14:40, with the note "per BOL 55821, departed 14:40".'],
      ['Driver', '(next morning) I see the proposed edit. Yeah, that\'s right, I forgot to change status.'],
      ['Log auditor', 'Thanks. Once you accept it, it\'s in the record with the note.']
    ] },
    `The carrier proposed; the driver accepted and certified. The note explains why, and the supporting document backs it up.`,
    { h: 'Question or coercion?' },
    { compare: {
      yes: { title: 'A fair question', items: ['"Can you make 08:00 legally, or should I move it?"', '"Your clock ends at 19:00. Want me to set up a relay?"', '"Tell me if you\'re too tired, and I\'ll replan."'] },
      no: { title: 'Possible coercion (390.6)', items: ['"Make it or you\'re off next week\'s loads."', '"Log it as off duty and keep going."', '"Other drivers don\'t complain about hours."'] }
    } }
  ],
  practiceTitle: 'Keep logs true',
  practice: [
    { h: '1. Who does what?' },
    { exercise: { type: 'classify', prompt: 'Who does each?', categories: ['Driver', 'Carrier'], items: [
      { text: 'Certifies the day\'s log', answer: 'Driver', why: 'Drivers certify their own logs.' },
      { text: 'Proposes an edit with a note', answer: 'Carrier', why: 'The carrier proposes edits with a note explaining why.' },
      { text: 'Accepts or rejects a proposed edit', answer: 'Driver', why: 'Takes effect only if accepted.' },
      { text: 'Gets a broken ELD fixed within 8 days', answer: 'Carrier', why: '395.34 gives the carrier 8 days to fix a broken ELD.' }
    ] } },
    { h: '2. ELD down' },
    { exercise: { type: 'order', prompt: 'An ELD fails on the road. Put the steps in order.', items: ['Driver notes the malfunction and tells the carrier', 'Driver rebuilds the current day and previous 7 days on paper', 'Driver keeps paper logs going', 'Carrier repairs or replaces the ELD within 8 days'] } },
    { h: '3. Spot coercion' },
    { exercise: { type: 'classify', prompt: 'Is each message a fair question or possible coercion?', categories: ['Fair question', 'Possible coercion'], items: [
      { text: '"Can you make it legally?"', answer: 'Fair question', why: 'It asks without threatening.' },
      { text: '"Run it or lose your truck."', answer: 'Possible coercion', why: 'Threat of loss of work.' },
      { text: '"Do you want a relay at Gary?"', answer: 'Fair question', why: 'Offers a legal option.' },
      { text: '"Change your status to off duty while waiting."', answer: 'Possible coercion', why: 'Asking for a false status is pressure to falsify.' }
    ] } },
    { h: '4. Supporting documents' },
    { exercise: { type: 'multi', prompt: 'Which help audit a log? Select all that apply.', options: [
      { text: 'Fuel receipts', correct: true, why: 'Receipts show time and place to check against the log.' },
      { text: 'Bills of lading', correct: true, why: 'Pickup and delivery times.' },
      { text: 'Toll records', correct: true, why: 'Toll records show time and place to check against the log.' },
      { text: 'The driver\'s pay rate', correct: false, why: 'Not evidence of duty status.' },
      { text: 'The driver\'s annual MVR', correct: false, why: 'A driving record doesn\'t show duty-status times.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'An ELD fails on Monday. By when must the carrier repair or replace it?', o: ['Within 8 days, unless FMCSA extends it', 'Within 24 hours of the malfunction', 'At the truck\'s next annual inspection', 'Within 30 days of the driver\'s report'], a: 0, e: '395.34: within 8 days, or the carrier asks FMCSA for more time.' },
    { t: 'wwyd', q: 'A manager asks you to change a driver\'s log to hide a violation. You:', o: ['Refuse and tell the safety manager', 'Change it, since it\'s the manager\'s call', 'Change it and add a note explaining why', 'Ask the driver to change it themselves'], a: 0, e: 'Nobody may change records to hide a violation. Since April 1, 2026, ELD tampering is an OOS violation.' },
    { t: 'scenario', q: 'How long are records of duty status and supporting documents kept?', o: ['6 months', '3 months', '1 year', '3 years'], a: 0, e: '395.8(k): 6 months.' }
  ],
  takeaways: ['Drivers certify; carriers propose edits with notes.', 'ELD down: paper logs, rebuild 7 days, fix within 8 days.', 'Ask, don\'t threaten: coercion is prohibited (390.6).'],
  tips: ['Check logs against fuel and BOL times.', 'Offer a legal option whenever you ask about hours.'],
  mistakes: ['Editing a log without the driver\'s acceptance.', 'Threatening loads or pay over hours.']
});

/* ---------- Safety Beginner: DVIRs and Annual Inspections ---------- */
deepen('safety.m4.l1', {
  minutes: 17,
  body: [
    { h: 'One defect, start to finish' },
    { table: { head: ['Step', 'Who', 'Record'], rows: [
      ['18:10: "left brake chamber leaking" on DVIR', 'Driver', 'DVIR, signed'],
      ['18:30: truck tagged, no dispatch', 'Maintenance', 'Hold in the system'],
      ['07:15: chamber replaced', 'Technician', 'Work order 33127'],
      ['07:40: repair certified on the DVIR', 'Maintenance', 'Signature and date'],
      ['08:05: next driver reviews and signs', 'Driver', 'Signature on the DVIR']
    ] } },
    `The loop is only closed when all five lines are there. A repaired truck with no certification looks, to an auditor, like a truck that ran with a defect.`,
    { h: 'Annual inspection dates' },
    { dialog: [
      ['Safety', 'Trailer 5521\'s annual was done on 12 March 2025. When\'s it due?'],
      ['Maintenance', 'By 12 March 2026. It\'s on the 30-day warning list now.'],
      ['Safety', 'And the report?'],
      ['Maintenance', 'Kept until May 2026: 14 months. The decal\'s on the trailer.']
    ] }
  ],
  practiceTitle: 'Close the loop',
  practice: [
    { h: '1. Order the DVIR loop' },
    { exercise: { type: 'order', prompt: 'Put the DVIR steps in order.', items: ['Driver reports the defect on the DVIR', 'Repair, or certify none is needed', 'Carrier certifies the fix', 'Next driver reviews and signs'] } },
    { h: '2. DVIR needed?' },
    { exercise: { type: 'classify', prompt: 'For a property carrier, is a written DVIR needed?', categories: ['DVIR needed', 'Not needed'], items: [
      { text: 'Driver finds a cracked windshield at end of day', answer: 'DVIR needed', why: 'A safety defect found means a written DVIR is required.' },
      { text: 'No defects found or reported', answer: 'Not needed', why: 'Property carriers: only with defects.' },
      { text: 'Another driver tells them the brake light is out', answer: 'DVIR needed', why: 'Told of a defect.' }
    ] } },
    { h: '3. Work out the dates' },
    { exercise: { type: 'extract', sourceLabel: 'Inspection', source: 'Truck 811 annual inspection completed 20 June 2025.', fields: [
      { label: 'Next annual due by (month and year)', accept: ['June 2026', 'Jun 2026'] },
      { label: 'Keep the report until (month and year)', accept: ['August 2026', 'Aug 2026'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Annual at least every 12 months: June 2026. Report kept 14 months: June 2025 + 14 = August 2026.' }] },
    { h: '4. Who owns it?' },
    { exercise: { type: 'classify', prompt: 'Who owns each?', categories: ['Maintenance', 'Safety'], items: [
      { text: 'Repairing and certifying DVIR defects', answer: 'Maintenance', why: 'Maintenance repairs and certifies defects.' },
      { text: 'Auditing that every defect was closed before the unit ran', answer: 'Safety', why: 'Safety audits that defects were closed.' },
      { text: 'Scheduling annual inspections', answer: 'Maintenance', why: 'Maintenance schedules the work.' },
      { text: 'Checking no annual is overdue', answer: 'Safety', why: 'Safety audits that annuals are current.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'A truck was repaired but nobody signed the DVIR certification. You:', o: ['Get the repair certified before it runs', 'Let it run, since the repair was done', 'Sign it yourself with the driver\'s name', 'Throw the DVIR away and start fresh'], a: 0, e: 'The loop closes with the carrier\'s certification and the next driver\'s review. Never sign for someone else.' },
    { t: 'scenario', q: 'How long is an annual inspection report kept?', o: ['14 months', '12 months', '3 months', '3 years'], a: 0, e: '396.21: 14 months.' },
    { t: 'scenario', q: 'A trailer\'s last annual was 13 months ago. What is it?', o: ['A violation on the carrier\'s record', 'Fine until the report\'s 14-month mark', 'Fine if the decal is still on', 'Only a problem for hazmat loads'], a: 0, e: 'Annual inspections are due at least every 12 months (396.17).' }
  ],
  takeaways: ['Report, repair, certify, next driver signs.', 'Annual at least every 12 months; keep the report 14 months.', 'DVIRs and certifications are kept 3 months.'],
  tips: ['Give maintenance a 30-day warning on annual due dates.', 'Hold units with open DVIR defects in the system.'],
  mistakes: ['Running a repaired truck without the certification.', 'Counting the decal as proof the annual isn\'t overdue.']
});

/* ---------- Safety Beginner: Roadside Inspections ---------- */
deepen('safety.m4.l2', {
  minutes: 18,
  body: [
    { h: 'An out-of-service call' },
    { dialog: [
      ['Driver', 'Got a Level I at the scale. They put me out of service for a brake out of adjustment.'],
      ['You', 'Okay. You\'re safe and parked at the scale?'],
      ['Driver', 'Yeah. The shop is only 5 miles away. Dispatch says just run it there.'],
      ['You', 'No. Out of service means it doesn\'t move until it\'s fixed, unless the inspector allows it. I\'ll get a mobile tech to you. Send me a photo of the report.'],
      ['You', '(to maintenance) T-602 OOS at the Ehrenberg scale, brake adjustment. Mobile repair needed. Report photo attached.'],
      ['You', '(to safety) T-602 Level I, OOS brakes. Report in the folder; 15-day return due.']
    ] },
    { h: 'After the inspection' },
    { table: { head: ['Step', 'Who', 'When'], rows: [
      ['Send the report to the carrier', 'Driver', 'Same day'],
      ['Repair vehicle violations', 'Maintenance', 'Before it moves (OOS) or promptly'],
      ['Handle driver violations', 'Safety', 'Promptly'],
      ['Certify corrections and return the report', 'Carrier', 'Within 15 days (396.9)'],
      ['Check the record; challenge real errors in DataQs', 'Safety', 'When it posts']
    ] } }
  ],
  practiceTitle: 'After the inspection',
  practice: [
    { h: '1. Which level?' },
    { exercise: { type: 'classify', prompt: 'Which inspection level is each?', categories: ['Level I', 'Level II', 'Level III', 'Level V'], items: [
      { text: 'Driver documents and the vehicle, including underneath', answer: 'Level I', why: 'Level I is the full inspection.' },
      { text: 'Walk-around of driver and vehicle, no crawling under', answer: 'Level II', why: 'Level II is a walk-around without going underneath.' },
      { text: 'License, medical, hours and records only', answer: 'Level III', why: 'Level III checks the driver only.' },
      { text: 'Vehicle only, at the carrier\'s terminal', answer: 'Level V', why: 'Level V is vehicle-only, done at the carrier\'s location.' }
    ] } },
    { h: '2. Order the follow-up' },
    { exercise: { type: 'order', prompt: 'Put the steps after an inspection with violations in order.', items: ['Driver sends the report the same day', 'Maintenance repairs vehicle violations', 'Carrier certifies corrections and returns the report', 'Safety checks the record when it posts'] } },
    { h: '3. OOS or not?' },
    { exercise: { type: 'choose', prompt: 'A truck is OOS for brakes 5 miles from your shop. What is allowed?', options: [
      { text: 'Repair on site or tow, unless the inspector allows a move', correct: true, why: 'OOS means it doesn\'t move.' },
      { text: 'Drive slowly to the shop with flashers on', correct: false, why: 'Moving an OOS vehicle without permission is a serious violation.' },
      { text: 'Wait 10 hours and then drive it', correct: false, why: 'Time only applies to some driver OOS.' },
      { text: 'Send another driver to move it', correct: false, why: 'The vehicle is OOS, whoever drives it.' }
    ] } },
    { h: '4. Challenge it?' },
    { exercise: { type: 'choose', prompt: 'A report lists a violation for a part your truck doesn\'t have. Safety:', options: [
      { text: 'Files a DataQs request with evidence', correct: true, why: 'Real errors are challenged there.' },
      { text: 'Ignores it; it will fall off', correct: false, why: 'It affects your record.' },
      { text: 'Calls the inspector to argue', correct: false, why: 'Report errors are fixed through DataQs.' },
      { text: 'Deletes it from the carrier\'s copy', correct: false, why: 'Never alter records; challenge errors through DataQs.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'When are CVSA\'s out-of-service criteria updated?', o: ['Every April 1', 'Every January 1', 'Every 5 years', 'When FMCSA writes a new part'], a: 0, e: 'The OOS criteria are updated each April 1. The 2026 edition added ELD tampering.' },
    { t: 'wwyd', q: 'Dispatch wants an OOS truck "just driven to the shop". You:', o: ['Say no and arrange repair on site or a tow', 'Agree if it\'s under 10 miles', 'Agree if the driver feels it\'s safe', 'Agree at night when fewer police are out'], a: 0, e: 'Moving an OOS vehicle before the condition is fixed is a serious violation, unless the inspector allows it.' },
    { t: 'scenario', q: 'Within how many days is a corrected inspection report returned?', o: ['15 days', '30 days', '7 days', '90 days'], a: 0, e: '396.9: the carrier certifies corrections and returns the report as the form directs within 15 days.' }
  ],
  takeaways: ['Level I full, II walk-around, III driver, V vehicle.', 'OOS means stop until fixed.', 'Report same day; return certified within 15 days; challenge real errors in DataQs.'],
  tips: ['Keep a folder for inspection reports with a 15-day tracker.', 'Ask the driver for a photo of the report straight away.'],
  mistakes: ['Driving an OOS vehicle "just to the shop".', 'Forgetting to return the corrected report.']
});

/* ---------- Safety Beginner: Crash First Steps ---------- */
deepen('safety.m5.l1', {
  minutes: 18,
  body: [
    { h: 'Recordable or not?' },
    { table: { head: ['Crash', 'Fatality?', 'Injury treated away from scene?', 'Tow for disabling damage?', 'Accident under 390.5?'], rows: [
      ['Truck clips a mirror in a parking lot', 'No', 'No', 'No', 'No'],
      ['Car rear-ends trailer, car towed', 'No', 'No', 'Yes', 'Yes'],
      ['Driver of car taken to hospital', 'No', 'Yes', 'No', 'Yes'],
      ['Truck backs into a pole at a private dock', 'No', 'No', 'No', 'No (and not on a public road)']
    ] } },
    { h: 'The clock' },
    { table: { head: ['Test', 'Should be done', 'Attempts stop'], rows: [
      ['Post-accident alcohol', 'Within 2 hours', '8 hours'],
      ['Post-accident drug', 'As soon as possible', '32 hours']
    ] } },
    `A crash at 23:00 that waits until 08:00 is already past the 8-hour alcohol limit. That is why safety must hear at once.`,
    { dialog: [
      ['Agent', 'Safety on-call isn\'t answering. Crash with a tow at 23:05.'],
      ['Team leader', 'Use the backup on the call list. Keep trying both, and log every attempt with the time.']
    ] }
  ],
  practiceTitle: 'First steps',
  practice: [
    { h: '1. Order the steps' },
    { exercise: { type: 'order', prompt: 'Put the crash call steps in order.', items: ['Injuries? 911 first', 'Protect the scene: flashers, warning devices', 'Record: photos, names, police report number', 'Tell safety at once'] } },
    { h: '2. Accident or not?' },
    { exercise: { type: 'classify', prompt: 'Does each meet the 390.5 accident definition?', categories: ['Accident', 'Not an accident'], items: [
      { text: 'Car driver taken to hospital for treatment', answer: 'Accident', why: 'Injury treated away from the scene.' },
      { text: 'Minor scrape, both drive away', answer: 'Not an accident', why: 'No fatality, treated injury or tow.' },
      { text: 'Pickup truck towed with a broken axle', answer: 'Accident', why: 'Disabling damage that needs a tow meets 390.5.' },
      { text: 'Bandage given at the scene, no hospital', answer: 'Not an accident', why: 'Treated at the scene only.' }
    ] } },
    { h: '3. The clock' },
    { exercise: { type: 'extract', sourceLabel: 'Crash', source: 'The crash happened at 22:30.', fields: [
      { label: 'Alcohol test attempts stop at', accept: ['06:30', '0630'] },
      { label: 'Drug test attempts stop at (time)', accept: ['06:30', '0630'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Alcohol: 22:30 + 8 hours = 06:30 the next morning. Drug: 22:30 + 32 hours = 06:30 the day after next.' }] },
    { h: '4. Facts, not fault' },
    { exercise: { type: 'choose', prompt: 'How do you record what happened?', options: [
      { text: 'In the driver\'s words, with facts and times', correct: true, why: 'Fault is for others.' },
      { text: 'With your view of who caused it', correct: false, why: 'Leave fault to safety and insurers.' },
      { text: 'Only after the police report arrives', correct: false, why: 'Record the driver\'s account now, while it\'s fresh.' },
      { text: 'In a group chat for speed', correct: false, why: 'Use the proper record.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A towed-vehicle crash goes in the accident register. How long is the register kept?', o: ['3 years', '1 year', '6 months', '5 years'], a: 0, e: '390.15: 3 years.' },
    { t: 'wwyd', q: 'You have called the safety on-call twice and reached voicemail both times. What next?', o: ['Call the backup and log every attempt', 'Leave a voicemail and wait until morning', 'Email safety for the morning', 'Decide on testing yourself'], a: 0, e: 'Testing time limits are short. Use the backup on the call list and keep trying.' },
    { t: 'scenario', q: 'When do post-accident alcohol test attempts stop?', o: ['8 hours after the crash', '2 hours after the crash', '32 hours after the crash', '24 hours after the crash'], a: 0, e: 'Alcohol tests should be done within 2 hours; attempts stop at 8 hours (382.303).' }
  ],
  takeaways: ['People first, then scene, record, safety.', 'Accident = fatality, injury treated away, or tow for disabling damage.', 'Alcohol test by 8 hours, drug by 32: safety hears at once.'],
  tips: ['Keep the safety on-call list with a backup at the desk.', 'Write down times as they happen.'],
  mistakes: ['Holding a night crash for the morning.', 'Recording your own opinion of fault.']
});

/* ---------- Safety Beginner: Everyone's Part ---------- */
deepen('safety.m5.l2', {
  minutes: 17,
  body: [
    { h: 'A refusal handled well' },
    { dialog: [
      ['Driver', 'I can\'t take the Memphis load. I\'d run out of hours two hours short.'],
      ['Dispatcher', 'Thanks for saying so. I\'ll find another driver. Is there anything legal you can take today?'],
      ['Driver', 'Something under 300 miles.'],
      ['Dispatcher', 'I\'ve got Little Rock. I\'ll send it.']
    ] },
    `The driver refused a load that would break the hours rules. That refusal is protected under 49 U.S.C. 31105. The dispatcher replanned without pressure.`,
    { h: 'Wrong record, right fix' },
    { compare: {
      yes: { title: 'Right', items: ['Add a dated correction through the proper process', 'Note who corrected it and why', 'Keep the original visible'] },
      no: { title: 'Wrong', items: ['White-out or overwrite the date', 'Back-date a new copy', 'Delete the record and start again'] }
    } }
  ],
  practiceTitle: 'Your part',
  practice: [
    { h: '1. Decide or bring to safety?' },
    { exercise: { type: 'classify', prompt: 'For a dispatcher, is each theirs to decide or to bring to safety?', categories: ['Dispatcher decides', 'Bring to safety'], items: [
      { text: 'Replanning a load for a tired driver', answer: 'Dispatcher decides', why: 'Planning is dispatch\'s job.' },
      { text: 'A doubt about whether hours are legal', answer: 'Bring to safety', why: 'Rule questions go to safety.' },
      { text: 'A crash call', answer: 'Bring to safety', why: 'Safety decides reports and tests.' },
      { text: 'A plan that fits the hours', answer: 'Dispatcher decides', why: 'Building a legal plan is dispatch\'s work.' }
    ] } },
    { h: '2. Who brings what?' },
    { exercise: { type: 'classify', prompt: 'Who usually brings each to safety?', categories: ['Maintenance coordinator', 'After-hours agent', 'Manager'], items: [
      { text: 'A recurring brake defect on several trucks', answer: 'Maintenance coordinator', why: 'Recurring defects come from maintenance.' },
      { text: 'A crash with an injury at 01:00', answer: 'After-hours agent', why: 'Night crashes come in through the after-hours desk.' },
      { text: 'A target that would need bending a rule', answer: 'Manager', why: 'Managers own priorities and resources.' }
    ] } },
    { h: '3. Fix the record' },
    { exercise: { type: 'choose', prompt: 'A DVIR has the wrong date. What is right?', options: [
      { text: 'A dated correction through the proper process', correct: true, why: 'A dated correction keeps records true.' },
      { text: 'Overwrite the date', correct: false, why: 'Overwriting hides the original record.' },
      { text: 'Make a new copy with the right date', correct: false, why: 'A new copy with a changed date is back-dating.' },
      { text: 'Delete it', correct: false, why: 'Deleting records is never allowed.' }
    ] } },
    { h: '4. Speaking up' },
    { exercise: { type: 'multi', prompt: 'Which are protected? Select all that apply.', options: [
      { text: 'Reporting a safety violation to the safety manager', correct: true, why: 'STAA protects reporting safety violations.' },
      { text: 'Refusing to drive in violation of safety rules', correct: true, why: 'STAA protects refusing to break safety rules.' },
      { text: 'A good-faith safety stop', correct: true, why: 'Nobody is punished for it.' },
      { text: 'Skipping a load because it is inconvenient', correct: false, why: 'Not a safety reason.' },
      { text: 'Refusing a legal load because the driver dislikes the customer', correct: false, why: 'Disliking a customer isn\'t a safety reason.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'You see a truck about to leave with a flat steer tire. You:', o: ['Say stop and bring in safety', 'Mention it at the next team meeting', 'Leave it to the driver to notice', 'Email maintenance for tomorrow'], a: 0, e: 'Anyone can say stop. Nobody is punished for a good-faith safety stop.' },
    { t: 'scenario', q: 'Who decides resources and priorities on safety?', o: ['Managers', 'Dispatchers', 'After-hours agents', 'Drivers'], a: 0, e: 'Managers decide resources and priorities, and bring anything that would bend a rule to safety.' }
  ],
  takeaways: ['Each department owns part of compliance and brings facts to safety.', 'Records stay true: dated corrections, never overwrite.', 'Speaking up and safety stops are protected.'],
  tips: ['Know your company\'s anonymous reporting line.', 'Thank people who speak up; it keeps them doing it.'],
  mistakes: ['Overwriting a wrong date on a record.', 'Pressuring a driver who refused a load for hours.']
});

/* ---------- Safety Advanced: Post-Accident Testing ---------- */
deepen('safadvanced.m1.l1', {
  minutes: 18,
  body: [
    { h: 'Deciding on the phone' },
    { dialog: [
      ['After-hours agent', 'Crash at 20:15. Car rear-ended by our truck. Car towed. Nobody hurt. Our driver got a ticket for following too closely.'],
      ['Safety on-call', 'Towed with disabling damage, and our driver was cited. That\'s a required test. Where is he?'],
      ['After-hours agent', 'Still at the scene. Police are finishing up.'],
      ['Safety on-call', 'Tell him no alcohol for 8 hours or until tested. I\'ll send a mobile collector. Write down: crash 20:15, decision 20:31 by me.'],
      ['Safety on-call', '(22:40) Alcohol done at 22:25, two hours ten minutes after. I\'m noting why: the collector came from 60 miles away.']
    ] },
    { h: 'Decision log' },
    { msg: { kind: 'good', title: 'Post-accident decision', text: 'Crash 20:15 · Towed (disabling) · Citation to our driver: yes (following too closely) · Test required: yes · Decided 20:31 by safety on-call (R.) · Alcohol 22:25: over 2 h; reason: nearest collector 60 mi · Drug collected 22:40' } }
  ],
  practiceTitle: 'Test or not?',
  practice: [
    { h: '1. Required?' },
    { exercise: { type: 'classify', prompt: 'Is a post-accident test required?', categories: ['Required', 'Not required'], items: [
      { text: 'A death, no citation', answer: 'Required', why: 'Always after a fatality.' },
      { text: 'Injury treated away, our driver cited', answer: 'Required', why: 'Injury treated away from the scene plus a citation to our driver requires a test.' },
      { text: 'Injury treated away, no citation', answer: 'Not required', why: 'Without a citation to our driver, an injury alone doesn\'t require a test.' },
      { text: 'Tow for disabling damage, our driver cited', answer: 'Required', why: 'A disabling-damage tow plus a citation to our driver requires a test.' },
      { text: 'Tow for disabling damage, other driver cited', answer: 'Not required', why: 'Our driver wasn\'t cited.' }
    ] } },
    { h: '2. The clock' },
    { exercise: { type: 'extract', sourceLabel: 'Crash', source: 'Crash at 21:00. Our driver is cited at 11:00 the next day. The crash involved an injury treated at a hospital.', fields: [
      { label: 'Hours from crash to citation', accept: ['14'] },
      { label: 'Test still possible (alcohol or drug)', accept: ['drug', 'drug test'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '21:00 to 11:00 = 14 hours. Past the 8-hour alcohol limit, inside the 32-hour drug limit: do the drug test and record why alcohol wasn\'t done.' }] },
    { h: '3. Write it down' },
    { exercise: { type: 'multi', prompt: 'What goes in the decision record? Select all that apply.', options: [
      { text: 'Time of the crash', correct: true, why: 'The crash time starts the 8-hour and 32-hour testing clocks.' },
      { text: 'What was known when you decided', correct: true, why: 'It shows the decision fit the facts available at the time.' },
      { text: 'Who decided and when', correct: true, why: 'Names the person accountable for the testing decision.' },
      { text: 'Why a test was late or not done', correct: true, why: 'The rules require a written reason when a test is late or not done.' },
      { text: 'Your guess at who caused the crash', correct: false, why: 'Not part of the decision.' },
      { text: 'The driver\'s work history before hiring', correct: false, why: 'It isn\'t part of the post-accident testing decision.' }
    ] } },
    { h: '4. Police tests' },
    { exercise: { type: 'choose', prompt: 'Police did a breath test at the scene. What do you do?', options: [
      { text: 'Get the results; they may substitute if they meet the rule', correct: true, why: 'Police tests can substitute.' },
      { text: 'Ignore them; only DOT tests count', correct: false, why: 'Police tests can stand in if they meet the rule, so get them.' },
      { text: 'Skip all testing since police tested', correct: false, why: 'Check they meet the rule.' },
      { text: 'Ask the driver what the result was', correct: false, why: 'Get the actual results.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'An injury crash, no citation at the scene. A citation arrives 20 hours later. What now?', o: ['Drug test now; record why alcohol wasn\'t done', 'Both tests now, since a citation has arrived', 'No test: the citation came in too late to count', 'Alcohol test only, as it\'s quicker'], a: 0, e: 'At 20 hours, drug testing (32 h) is still possible; alcohol (8 h) is not. Record why.' },
    { t: 'wwyd', q: 'Night staff didn\'t tell safety about a fatal crash until morning, 10 hours later. You:', o: ['Drug test now and record why alcohol wasn\'t done', 'Skip testing, since the night team failed to call', 'Alcohol test now, it\'s within a day', 'Wait for the police report first'], a: 0, e: '"We weren\'t told" must be recorded, not used as an excuse. The drug test is still possible.' },
    { t: 'scenario', q: 'After a crash that may need testing, how long must the driver avoid alcohol?', o: ['8 hours or until tested', '2 hours or until tested', '24 hours', '32 hours'], a: 0, e: 'No alcohol for 8 hours after the crash, or until the alcohol test is done.' }
  ],
  takeaways: ['Fatality: always. Injury or tow: only with a citation to our driver.', 'Alcohol within 2 h, stop at 8; drugs stop at 32.', 'Record times, the decision, who made it and any delay.'],
  tips: ['Keep a mobile collector list for your main lanes.', 'Ask police about citations before they leave the scene.'],
  mistakes: ['Testing every crash "to be safe" without a decision record.', 'Using a late notice as a reason not to test.']
});

/* ---------- Safety Advanced: Accident Register and Crash File ---------- */
deepen('safadvanced.m1.l2', {
  minutes: 18,
  body: [
    { h: 'One register line, one crash file' },
    { table: { head: ['Register field', 'Entry'], rows: [
      ['Date', '14 Feb 2026'],
      ['City and state', 'Joplin, MO'],
      ['Driver', 'Driver 330'],
      ['Injuries / deaths', '1 / 0'],
      ['Hazmat released (other than fuel)', 'No'],
      ['Reports required by state or insurer', 'Copy attached']
    ] } },
    { tabs: [
      { label: 'Same day', body: [{ ul: ['Save dash camera clip before it overwrites', 'Download ELD and telematics data', 'Driver statement in their own words', 'Photos of scene, vehicles, road and signs'] }] },
      { label: 'Week 1', body: [{ ul: ['Police report requested and filed', 'Unit\'s inspection and maintenance records copied', 'Insurer and broker notifications logged with times'] }] },
      { label: 'If a claim is likely', body: [{ ul: ['Legal hold: nothing is deleted', 'Damaged parts kept, tagged', 'Messages with the driver preserved'] }] }
    ] }
  ],
  practiceTitle: 'Build the file',
  practice: [
    { h: '1. Register or crash file?' },
    { exercise: { type: 'classify', prompt: 'Where does each go?', categories: ['Accident register', 'Crash file only'], items: [
      { text: 'Number of injuries and deaths', answer: 'Accident register', why: 'Injuries and deaths are required fields in the accident register (390.15).' },
      { text: 'Dash camera video', answer: 'Crash file only', why: 'Video is evidence for the crash file, not a register field.' },
      { text: 'Date, city and state', answer: 'Accident register', why: 'Date and location are required register fields (390.15).' },
      { text: 'Driver statement', answer: 'Crash file only', why: 'A statement is evidence for the crash file, not a register field.' },
      { text: 'Hazmat released other than fuel', answer: 'Accident register', why: 'A hazmat release is a required register field (390.15).' }
    ] } },
    { h: '2. Same day' },
    { exercise: { type: 'multi', prompt: 'What must happen the same day? Select all that apply.', options: [
      { text: 'Save the camera clip', correct: true, why: 'Systems overwrite after days.' },
      { text: 'Driver statement in their own words', correct: true, why: 'Memory fades fast, so capture it the same day.' },
      { text: 'Download ELD data', correct: true, why: 'ELD data can be overwritten; download it the same day.' },
      { text: 'Decide who pays for the damage', correct: false, why: 'Liability is settled later, not on the day of the crash.' },
      { text: 'Settle the claim with the other driver', correct: false, why: 'Liability and settlement come later, through insurance.' }
    ] } },
    { h: '3. Legal hold' },
    { exercise: { type: 'choose', prompt: 'A lawsuit is likely. Maintenance wants to scrap the damaged bumper. You:', options: [
      { text: 'Keep it, tagged; nothing is destroyed', correct: true, why: 'With a lawsuit likely, damaged parts are evidence under legal hold.' },
      { text: 'Scrap it after photos', correct: false, why: 'Photos don\'t replace the part itself as evidence.' },
      { text: 'Let maintenance decide', correct: false, why: 'A legal hold overrides maintenance\'s normal disposal.' },
      { text: 'Sell it for scrap value', correct: false, why: 'Selling evidence can count as destroying it.' }
    ] } },
    { h: '4. Retention' },
    { exercise: { type: 'extract', sourceLabel: 'Register', source: 'Crash on 14 February 2026 entered in the accident register.', fields: [
      { label: 'Keep the entry until (year)', accept: ['2029'] }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'A non-recordable scrape happens at a dock. You:', o: ['Log it in the company\'s own crash log', 'Skip it, since it isn\'t recordable', 'Enter it in the DOT accident register', 'Wait to see if a claim arrives'], a: 0, e: 'Small crashes show patterns. Log them internally, outside the DOT register.' },
    { t: 'scenario', q: 'Why save camera video the same day?', o: ['Systems often overwrite it after days', 'Insurers need it within an hour', 'FMCSA deletes it after a day', 'Drivers can delete it from the cab'], a: 0, e: 'Many camera systems overwrite after a few days. Save the clip the same day.' }
  ],
  takeaways: ['The register is the minimum: date, place, driver, injuries, hazmat; 3 years.', 'A crash file holds evidence collected the same day.', 'Under a legal hold nothing is deleted.'],
  tips: ['Use a same-day checklist for every crash.', 'Tag and store damaged parts when a claim is possible.'],
  mistakes: ['Letting camera video overwrite.', 'Putting test results in the general crash file.']
});

/* ---------- Safety Advanced: Preventability and CPDP ---------- */
deepen('safadvanced.m1.l3', {
  minutes: 18,
  body: [
    { h: 'Two questions, one crash' },
    { dialog: [
      ['Safety manager', 'Truck 418 was stopped at a red light and got rear-ended. Video shows the car never braked.'],
      ['Analyst', 'Internally: not preventable. Our driver had a cushion and was legally stopped. Lesson: nothing to coach, good video habits.'],
      ['Safety manager', 'And FMCSA?'],
      ['Analyst', 'Struck in the rear is an eligible CPDP type. I\'ll file in DataQs with the police report, photos and the video.']
    ] },
    { compare: {
      yes: { title: 'Strong CPDP request', items: ['Eligible crash type checked first', 'Police report attached', 'Video showing the crash', 'Photos of vehicles and scene'] },
      no: { title: 'Weak request (closed)', items: ['"Our driver is very experienced"', 'No documents attached', 'Crash type not on the eligible list'] }
    } }
  ],
  practiceTitle: 'Review and file',
  practice: [
    { h: '1. Which question?' },
    { exercise: { type: 'classify', prompt: 'Which question does each belong to?', categories: ['Internal review', 'FMCSA CPDP'], items: [
      { text: 'Could our driver reasonably have prevented it?', answer: 'Internal review', why: 'Your own preventability review drives coaching.' },
      { text: 'Should it count in our Crash Indicator?', answer: 'FMCSA CPDP', why: 'FMCSA\'s CPDP decides what counts in the Crash Indicator.' },
      { text: 'Was following distance enough?', answer: 'Internal review', why: 'A reasonable-driver question for your internal review.' },
      { text: 'Is the crash type eligible?', answer: 'FMCSA CPDP', why: 'CPDP accepts only listed crash types, so check eligibility first.' }
    ] } },
    { h: '2. Evidence' },
    { exercise: { type: 'multi', prompt: 'What makes a CPDP request strong? Select all that apply.', options: [
      { text: 'Police report', correct: true, why: 'An independent account of how the crash happened.' },
      { text: 'Video', correct: true, why: 'Video shows exactly what happened.' },
      { text: 'Photos', correct: true, why: 'Photos show the damage and scene layout.' },
      { text: 'A letter about the driver\'s years of service', correct: false, why: 'Not evidence of this crash.' },
      { text: 'Your internal preventability score', correct: false, why: 'CPDP looks at documents showing what happened, not your own rating.' }
    ] } },
    { h: '3. Order it' },
    { exercise: { type: 'order', prompt: 'Put the CPDP steps in order.', items: ['Check the crash type is eligible', 'Gather police report, photos and video', 'File in DataQs', 'Track the decision on the record'] } },
    { h: '4. Result' },
    { exercise: { type: 'choose', prompt: 'FMCSA finds a crash not preventable. What happens?', options: [
      { text: 'Noted on the record and removed from the Crash Indicator calculation', correct: true, why: 'That is the CPDP effect.' },
      { text: 'The crash is erased from all records', correct: false, why: 'It stays, noted as not preventable.' },
      { text: 'The insurer must pay the claim', correct: false, why: 'Insurance claims are a separate process from CPDP.' },
      { text: 'The police report is changed', correct: false, why: 'FMCSA can\'t change a police report.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'From what date do the 21 eligible CPDP crash types apply?', o: ['Crashes on or after December 1, 2024', 'Crashes on or after January 1, 2020', 'Crashes on or after April 1, 2026', 'Any crash, with no date limit'], a: 0, e: 'For crashes on or after December 1, 2024, FMCSA lists 21 eligible crash types.' },
    { t: 'wwyd', q: 'A crash isn\'t on the eligible list, but you think it wasn\'t preventable. You:', o: ['Use it in the internal review and don\'t file', 'File anyway; it might get through', 'File several times to improve the odds of approval', 'Change the crash type in the request'], a: 0, e: 'Requests for ineligible types are closed. The internal review still decides coaching.' },
    { t: 'scenario', q: 'What drives coaching after a crash?', o: ['The internal preventability review', 'The CPDP decision from FMCSA reviewers', 'The insurer\'s finding', 'The police citation'], a: 0, e: 'The internal review asks what a reasonable professional driver could have done.' }
  ],
  takeaways: ['Internal review drives coaching; CPDP affects FMCSA data.', 'Check eligibility, then file with evidence.', 'A not-preventable finding stays on the record but leaves the Crash Indicator.'],
  tips: ['Save video for every crash, whatever the fault looks like.', 'Track open DataQs requests on a list.'],
  mistakes: ['Filing without evidence.', 'Skipping lessons because a crash wasn\'t preventable.']
});

/* ---------- Safety Advanced: Random Testing ---------- */
deepen('safadvanced.m2.l1', {
  minutes: 18,
  body: [
    { h: 'A quarter\'s selection' },
    { table: { head: ['Quarter', 'Average pool', 'Drug selections', 'Alcohol selections'], rows: [
      ['Q1', '120', '15', '3'],
      ['Q2', '124', '16', '3'],
      ['Q3', '118', '15', '3'],
      ['Q4', '122', '15', '3'],
      ['Year', '121 avg', '61 (needs 60.5 → 61)', '12 (needs 12.1 → 13)']
    ] } },
    `The drug count meets 50%; alcohol falls one short of 10%. Spread evenly, the gap shows up in Q4 planning, not after the year ends.`,
    { h: 'When dispatch wants to delay' },
    { dialog: [
      ['Dispatcher', 'Driver 512 got selected but he\'s mid-load. Can we do it Friday?'],
      ['DER', 'No. Once notified he goes straight to the site. Is he notified yet?'],
      ['Dispatcher', 'Not yet.'],
      ['DER', 'Then notify him when he can go straight there: after this delivery, today. Plan his next pickup around it.']
    ] }
  ],
  practiceTitle: 'Run the pool',
  practice: [
    { h: '1. Work out the minimum' },
    { exercise: { type: 'extract', sourceLabel: 'Pool', source: 'A carrier\'s random pool averaged 80 drivers in 2026.', fields: [
      { label: 'Minimum drug tests', accept: ['40'] },
      { label: 'Minimum alcohol tests', accept: ['8'] }
    ] } },
    { h: '2. Valid skip?' },
    { exercise: { type: 'classify', prompt: 'Is each a valid reason to skip a selected driver?', categories: ['Valid, documented', 'Not valid'], items: [
      { text: 'On long-term medical leave', answer: 'Valid, documented', why: 'A driver on documented leave isn\'t performing safety-sensitive work.' },
      { text: 'No longer employed', answer: 'Valid, documented', why: 'A driver who has left can\'t be tested; record why.' },
      { text: 'On a load', answer: 'Not valid', why: 'Plan the load around it.' },
      { text: 'Tested last month', answer: 'Not valid', why: 'Equal chance every time.' }
    ] } },
    { h: '3. Rules of random' },
    { exercise: { type: 'multi', prompt: 'Which keep random testing valid? Select all that apply.', options: [
      { text: 'Selections spread through the year', correct: true, why: 'Spread selections keep tests unpredictable.' },
      { text: 'Equal chance each selection', correct: true, why: 'Even if tested before.' },
      { text: 'Straight to the site once notified', correct: true, why: 'Going straight away keeps the test unannounced.' },
      { text: 'Supervisor picks who to test', correct: false, why: 'Must be scientifically valid.' },
      { text: 'Testing the same drivers each quarter to be sure', correct: false, why: 'Selection must be random, giving every driver an equal chance.' }
    ] } },
    { h: '4. Records' },
    { exercise: { type: 'multi', prompt: 'What records prove the program? Select all that apply.', options: [
      { text: 'Pool lists', correct: true, why: 'They show which drivers were covered.' },
      { text: 'Selection lists', correct: true, why: 'They show who was picked and when.' },
      { text: 'Reasons any selected driver wasn\'t tested', correct: true, why: 'Documented reasons show each skip was valid.' },
      { text: 'The rate calculation', correct: true, why: 'Shows the rate was met.' },
      { text: 'Driver home addresses', correct: false, why: 'Addresses don\'t prove anything about the program.' },
      { text: 'Drivers\' pay stubs', correct: false, why: 'Pay stubs don\'t show anything about the testing program.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'In November, only 30% of the drug rate is done. You:', o: ['Add valid selections and fix the process', 'Test every driver in the pool in December', 'Accept the gap and note it', 'Count pre-employment tests toward it'], a: 0, e: 'Catch up with valid selections and fix why it fell behind. Pre-employment tests don\'t count toward the random rate.' },
    { t: 'scenario', q: 'When can a random alcohol test be done?', o: ['Just before, during or after safety-sensitive work', 'At any time, including on the driver\'s days off', 'At the start of each work week, before driving', 'After a crash, as part of post-accident testing'], a: 0, e: 'Alcohol random tests are done just before, during or just after safety-sensitive work.' }
  ],
  takeaways: ['2026: 50% drugs, 10% alcohol of the average pool.', 'Spread through the year; equal chance; straight to the site.', 'Document every skip and the rate calculation.'],
  tips: ['Check the running rate every quarter.', 'Notify when the driver can go straight to a site.'],
  mistakes: ['Skipping a selected driver because they are on a load.', 'Rushing all tests into December.']
});

/* ---------- Safety Advanced: Reasonable Suspicion and Refusals ---------- */
deepen('safadvanced.m2.l2', {
  minutes: 18,
  body: [
    { h: 'A supervisor\'s note that holds up' },
    { msg: { kind: 'good', title: 'Reasonable suspicion record', text: '06:40, Terminal 2 fuel island. Driver 233: unsteady walk, caught himself on the pump twice. Strong smell of alcohol at 1 m. Slurred speech when asked about his load. Eyes red. Observed by J. Ortiz (RS trained 2025). Driver taken out of service; driven to site by J. Ortiz. Signed 07:30.' } },
    { msg: { kind: 'bad', title: 'Weak record', text: 'Heard he\'s been partying. Seemed off. Sent for test.' } },
    { h: 'Is it a refusal?' },
    { dialog: [
      ['Collector', 'Driver 410 left the site before giving a sample.'],
      ['DER', 'Did he say why?'],
      ['Collector', 'Said he had to get to a pickup.'],
      ['DER', 'That\'s a refusal. I\'ll remove him from safety-sensitive work now and start the violation process.']
    ] }
  ],
  practiceTitle: 'Order and record',
  practice: [
    { h: '1. Enough for a test?' },
    { exercise: { type: 'classify', prompt: 'Is each a basis for reasonable suspicion?', categories: ['Basis', 'Not enough'], items: [
      { text: 'Trained supervisor sees unsteady walk and smells alcohol now', answer: 'Basis', why: 'Specific signs seen now by a trained supervisor are a valid basis.' },
      { text: 'Anonymous tip by text', answer: 'Not enough', why: 'A tip isn\'t a trained supervisor\'s own observation.' },
      { text: 'Rumor from another driver', answer: 'Not enough', why: 'Hearsay isn\'t a trained supervisor\'s own observation.' },
      { text: 'Trained supervisor hears slurred speech in person', answer: 'Basis', why: 'A trained supervisor\'s own observation, made now, is a valid basis.' }
    ] } },
    { h: '2. Refusal or not?' },
    { exercise: { type: 'classify', prompt: 'Is each a refusal?', categories: ['Refusal', 'Not a refusal'], items: [
      { text: 'Leaves before the test is done', answer: 'Refusal', why: 'Leaving the site before the test is finished is a refusal (40.191).' },
      { text: 'Substitutes a sample', answer: 'Refusal', why: 'Substituting a sample is a refusal (40.191).' },
      { text: 'Can\'t give a sample, with a verified medical reason', answer: 'Not a refusal', why: 'A verified medical explanation means it isn\'t a refusal.' },
      { text: 'Doesn\'t show up in a reasonable time', answer: 'Refusal', why: 'Not reporting for the test in time is a refusal (40.191).' }
    ] } },
    { h: '3. The deadline' },
    { exercise: { type: 'extract', sourceLabel: 'Observation', source: 'Supervisor observed signs at 06:40 on Tuesday. Drug results will be released Thursday at 09:00.', fields: [
      { label: 'Sign the record by (day and time)', accept: ['Wednesday 06:40', 'Wed 06:40'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Within 24 hours of the observation (Wednesday 06:40) or before results are released (Thursday 09:00), whichever is earlier: Wednesday 06:40.' }] },
    { h: '4. Getting there' },
    { exercise: { type: 'choose', prompt: 'How does a driver who seems impaired get to the site?', options: [
      { text: 'Someone else drives them', correct: true, why: 'Never let them drive.' },
      { text: 'They drive themselves slowly', correct: false, why: 'A driver who seems impaired must not drive any vehicle.' },
      { text: 'They wait an hour, then drive', correct: false, why: 'Waiting doesn\'t prove they are fit to drive.' },
      { text: 'They drive the company pickup, not the truck', correct: false, why: 'Any vehicle is unsafe if the driver seems impaired.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Who may order a reasonable suspicion test?', o: ['A supervisor with the required training', 'Any coworker who smells alcohol on the driver', 'A dispatcher who hears the driver on the phone', 'The driver\'s doctor'], a: 0, e: '382.603: a trained supervisor, based on specific, contemporaneous observations.' },
    { t: 'wwyd', q: 'A driver can\'t give a sample and says they have a medical condition. You:', o: ['Let the MRO decide whether it is a refusal', 'Record it as a refusal on the spot right away', 'Let them leave and retest next month', 'Accept the reason and close it'], a: 0, e: 'The MRO or collector determines most refusals, including medical explanations.' },
    { t: 'scenario', q: 'How is a refusal treated?', o: ['As a violation, like a positive', 'As a warning on first offence', 'As a missed test to reschedule', 'As a medical issue'], a: 0, e: 'A refusal is a violation, with the same consequences as a positive.' }
  ],
  takeaways: ['Reasonable suspicion: trained supervisor, specific observations, now.', 'Sign the record within 24 h or before results, whichever is earlier.', 'Refusals are violations; impaired drivers never drive.'],
  tips: ['Use a form that prompts appearance, behavior, speech and odor.', 'Keep a list of trained supervisors per terminal.'],
  mistakes: ['Testing on a rumor.', 'Letting a possibly impaired driver drive to the site.']
});

/* ---------- Safety Advanced: SMS and the BASICs ---------- */
deepen('safadvanced.m3.l1', {
  minutes: 18,
  body: [
    { h: 'Reading an inspection into the BASICs' },
    { table: { head: ['Violation on report', 'BASIC'], rows: [
      ['Speeding 11–14 mph over', 'Unsafe Driving'],
      ['Driving beyond 11 hours', 'HOS Compliance'],
      ['Brake out of adjustment', 'Vehicle Maintenance'],
      ['Expired medical certificate', 'Driver Fitness'],
      ['Placard missing on hazmat load', 'Hazardous Materials Compliance']
    ] } },
    { h: 'Talking to leadership' },
    { dialog: [
      ['CEO', 'A broker says our Vehicle Maintenance score is high. What does that mean?'],
      ['Safety manager', 'Our measure is above FMCSA\'s threshold, mostly from lights and brakes in the last 24 months. Recent ones weigh more.'],
      ['CEO', 'What fixes it?'],
      ['Safety manager', 'Better pre-trips and repairs, so new inspections come back clean. Clean inspections count too, and old violations age out.']
    ] }
  ],
  practiceTitle: 'Read the BASICs',
  practice: [
    { h: '1. Which BASIC?' },
    { exercise: { type: 'classify', prompt: 'Which BASIC does each feed?', categories: ['Unsafe Driving', 'HOS Compliance', 'Vehicle Maintenance', 'Driver Fitness'], items: [
      { text: 'Hand-held phone while driving', answer: 'Unsafe Driving', why: 'Phone use while driving is a behavior: Unsafe Driving.' },
      { text: 'False log', answer: 'HOS Compliance', why: 'Log violations feed HOS Compliance.' },
      { text: 'Tire tread below minimum', answer: 'Vehicle Maintenance', why: 'A tire defect feeds Vehicle Maintenance.' },
      { text: 'No valid CDL for the vehicle', answer: 'Driver Fitness', why: 'License problems feed Driver Fitness.' },
      { text: 'No seat belt', answer: 'Unsafe Driving', why: 'Listed under Unsafe Driving.' }
    ] } },
    { h: '2. Weighting' },
    { exercise: { type: 'choose', prompt: 'Two brake violations: one 2 months ago, one 20 months ago. Which weighs more?', options: [
      { text: 'The one 2 months ago', correct: true, why: 'Recent events weigh more.' },
      { text: 'The one 20 months ago', correct: false, why: 'Older violations carry less weight in the measure.' },
      { text: 'They weigh the same', correct: false, why: 'SMS weights violations by age, so they don\'t.' },
      { text: 'Neither counts after 12 months', correct: false, why: '24 months of data.' }
    ] } },
    { h: '3. What lowers a measure?' },
    { exercise: { type: 'multi', prompt: 'Which help lower a BASIC measure over time? Select all that apply.', options: [
      { text: 'Clean inspections', correct: true, why: 'They count in the calculation.' },
      { text: 'Old violations aging out', correct: true, why: 'Violations leave the measure after 24 months.' },
      { text: 'Fixing the cause of repeated violations', correct: true, why: 'Fewer new violations lowers the measure over time.' },
      { text: 'Telling drivers to avoid scales', correct: false, why: 'Unsafe and illegal where required.' },
      { text: 'Paying citations quickly', correct: false, why: 'Paying a citation doesn\'t remove the inspection violation from SMS.' }
    ] } },
    { h: '4. Check the status' },
    { exercise: { type: 'choose', prompt: 'A vendor says the new SMS replaced the BASICs in 2026. You:', options: [
      { text: 'Check csa.fmcsa.dot.gov for the status', correct: true, why: 'As of late 2026 it has not launched.' },
      { text: 'Believe the vendor', correct: false, why: 'Check the official source.' },
      { text: 'Stop watching the BASICs', correct: false, why: 'BASICs are still in use until FMCSA says otherwise.' },
      { text: 'Ask a driver', correct: false, why: 'Check the official source.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'What feeds the Crash Indicator BASIC?', o: ['Recordable crashes', 'Speeding tickets from roadside stops', 'Brake violations', 'Log violations'], a: 0, e: 'The Crash Indicator uses recordable crashes.' },
    { t: 'wwyd', q: 'Drivers ask whether to avoid inspections to protect the score. You:', o: ['Accept inspections; clean ones help', 'Avoid scales where possible', 'Only accept Level III inspections', 'Ask for inspections in another state'], a: 0, e: 'Clean inspections count and lower measures. Encourage drivers to accept inspections and send every report.' },
    { t: 'scenario', q: 'Why are intervention thresholds lower for some BASICs?', o: ['They are most linked to crashes', 'They have fewer violations listed', 'They were added most recently', 'They only apply to hazmat carriers'], a: 0, e: 'Thresholds are lower for the BASICs most linked to crashes.' }
  ],
  takeaways: ['Seven BASICs, 24 months of data, recent and severe weigh more.', 'Clean inspections help; violations age out.', 'The redesigned SMS hadn\'t launched as of late 2026: check csa.fmcsa.dot.gov.'],
  tips: ['Review new inspections weekly by BASIC.', 'Fix the cause behind repeat violations.'],
  mistakes: ['Telling drivers to avoid inspections.', 'Trusting vendor claims about SMS changes.']
});

/* ---------- Safety Advanced: SMS Profile and DataQs ---------- */
deepen('safadvanced.m3.l2', {
  minutes: 18,
  body: [
    { h: 'A monthly profile check' },
    { table: { head: ['On FMCSA profile', 'Our records', 'Action'], rows: [
      ['Inspection 3 Mar, unit 2211, driver 412', 'Unit 2211 sold in January', 'DataQs: wrong carrier/unit, attach bill of sale'],
      ['Speeding citation 18 Mar, driver 305', 'Court dismissed it 2 May', 'DataQs: attach court disposition'],
      ['Lights violation 20 Mar, trailer 5340', 'Real; repaired same day', 'No request; coach pre-trip'],
      ['Crash 25 Mar, unit 7701', 'We have no unit 7701', 'DataQs: fleet list + police report DOT number']
    ] } },
    { h: 'Writing the request' },
    { compare: {
      yes: { title: 'Gets results', items: ['"Citation 4471-B was dismissed on 2 May; disposition attached. Please remove the violation."', 'One error per request, with proof'] },
      no: { title: 'Gets closed', items: ['"This inspection was unfair, the officer was rude."', 'No documents', 'Refiling the same request with nothing new'] }
    } }
  ],
  practiceTitle: 'Check the profile',
  practice: [
    { h: '1. File or fix?' },
    { exercise: { type: 'classify', prompt: 'DataQs request or fix it internally?', categories: ['DataQs request', 'Fix internally'], items: [
      { text: 'Crash on a unit we never owned', answer: 'DataQs request', why: 'Wrong carrier assignment can be corrected through DataQs.' },
      { text: 'Real tire violations on three trucks', answer: 'Fix internally', why: 'Real violations need a real fix, not a data challenge.' },
      { text: 'Violation for an air brake on a hydraulic-brake truck', answer: 'DataQs request', why: 'Equipment it doesn\'t have.' },
      { text: 'Real brake violations on two trucks last month', answer: 'Fix internally', why: 'Real problem: fix the cause.' }
    ] } },
    { h: '2. Attach the proof' },
    { exercise: { type: 'classify', prompt: 'Which document proves each request?', categories: ['Court disposition', 'Fleet list / bill of sale', 'Photos or registration'], items: [
      { text: 'Citation dismissed', answer: 'Court disposition', why: 'The court disposition proves the outcome.' },
      { text: 'Inspection on a unit sold before the date', answer: 'Fleet list / bill of sale', why: 'A fleet list or bill of sale proves who owned it.' },
      { text: 'Violation for equipment the truck doesn\'t have', answer: 'Photos or registration', why: 'Photos or registration prove what equipment the truck has.' }
    ] } },
    { h: '3. Order the review' },
    { exercise: { type: 'order', prompt: 'Put the monthly review in order.', items: ['Log in to the SMS profile', 'Match each inspection and crash to your records', 'Fix real problems internally', 'File DataQs for real errors with proof', 'Track decisions'] } },
    { h: '4. Unchanged decision' },
    { exercise: { type: 'choose', prompt: 'A DataQs decision leaves the data unchanged. What must it include since 2026?', options: [
      { text: 'The evidence reviewed and the next steps', correct: true, why: 'Required in the three-stage review.' },
      { text: 'Nothing; it is final', correct: false, why: 'Since 2026, a decision must explain the evidence and next steps.' },
      { text: 'An apology letter', correct: false, why: 'The rule requires reasons and next steps, not an apology.' },
      { text: 'A fine notice', correct: false, why: 'DataQs decisions don\'t issue fines.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'Five real lighting violations show on the profile. You:', o: ['Fix the cause: pre-trips and repairs', 'File DataQs requests to remove the five', 'File one request covering the five together', 'Wait for them to age out of the 24 months'], a: 0, e: 'Real violations are fixed internally. DataQs is for errors.' },
    { t: 'scenario', q: 'A crash appears for a truck you never owned. What proves it?', o: ['Fleet list and the police report DOT number', 'A signed letter from your safety manager', 'Your own driver\'s written statement on it', 'Your current insurance certificate copy'], a: 0, e: 'Documents showing the truck and the other carrier\'s DOT number move the crash to the right carrier.' },
    { t: 'scenario', q: 'How many review stages does every state use for DataQs since 2026?', o: ['Three stages', 'One stage', 'Two stages', 'Four stages'], a: 0, e: 'Since 2026, every state uses a three-stage review for DataQs.' }
  ],
  takeaways: ['Review the profile monthly; match to your records.', 'DataQs for real errors, with proof; fix real problems internally.', 'Short, documented requests succeed.'],
  tips: ['Keep court dispositions in the driver\'s violation folder.', 'Log every request and decision date.'],
  mistakes: ['Filing to remove real violations.', 'Refiling with nothing new.']
});

/* ---------- Safety Advanced: Interventions and Ratings ---------- */
deepen('safadvanced.m3.l3', {
  minutes: 18,
  body: [
    { h: 'From letter to rating' },
    { tabs: [
      { label: 'Warning letter', body: [{ ul: ['Received: HOS Compliance above threshold.', 'Response: log audit, coaching for top 10 drivers, dispatch planning rule.', 'Watch the measure monthly.'] }] },
      { label: 'Offsite investigation', body: [{ ul: ['FMCSA asks for documents by a date.', 'Send them organized, on time, with a short cover letter.', 'Answer questions in writing.'] }] },
      { label: 'Onsite investigation', body: [{ ul: ['Investigator at the terminal; focused or comprehensive.', 'Have DQ files, logs, maintenance files and the D&A program ready.', 'One contact person; answer what is asked.'] }] }
    ] },
    { h: 'The deadlines' },
    { table: { head: ['After a proposed Unsatisfactory', 'Property carrier', 'Hazmat or passenger carrier'], rows: [
      ['Prohibited from operating from', 'Day 61', 'Day 46'],
      ['Ask for an upgrade', 'Any time; FMCSA decides within 45 days', 'Any time'],
      ['Ask for administrative review (error)', 'Within 90 days', 'Within 90 days']
    ] } },
    { callout: { kind: 'warning', title: 'Rules may change', text: 'FMCSA has proposed changing how safety fitness is decided. Check the current rule before relying on these numbers.' } }
  ],
  practiceTitle: 'Respond to FMCSA',
  practice: [
    { h: '1. Acute or critical?' },
    { exercise: { type: 'classify', prompt: 'Is each an acute or critical violation?', categories: ['Acute', 'Critical'], items: [
      { text: 'Letting a driver drive with no valid CDL', answer: 'Acute', why: 'One instance is enough for an acute violation.' },
      { text: 'No drug and alcohol program', answer: 'Acute', why: 'One instance is enough for an acute violation.' },
      { text: 'False logs found in a pattern', answer: 'Critical', why: 'Shows a breakdown in controls.' }
    ] } },
    { h: '2. What the rating means' },
    { exercise: { type: 'classify', prompt: 'Match each meaning to the rating.', categories: ['Satisfactory', 'Conditional', 'Unsatisfactory'], items: [
      { text: 'Adequate safety management controls', answer: 'Satisfactory', why: 'Controls meet the standard: Satisfactory.' },
      { text: 'Controls don\'t fully meet the standard; may operate', answer: 'Conditional', why: 'The middle rating, Conditional, still allows operating.' },
      { text: 'Inadequate controls; prohibited unless it improves', answer: 'Unsatisfactory', why: 'Unsatisfactory: the carrier must improve or stop operating.' }
    ] } },
    { h: '3. Count the days' },
    { exercise: { type: 'extract', sourceLabel: 'Notice', source: 'A property carrier receives a proposed Unsatisfactory rating dated 1 March.', fields: [
      { label: 'Prohibited from operating from day', accept: ['61'] },
      { label: 'Last day for administrative review request (day)', accept: ['90'] }
    ] } },
    { h: '4. Fixed it' },
    { exercise: { type: 'choose', prompt: 'A carrier fixed the problems behind a Conditional rating. What can it do?', options: [
      { text: 'Ask for an upgrade with evidence', correct: true, why: '385.17, at any time.' },
      { text: 'Wait 3 years for it to drop off', correct: false, why: 'Can ask any time.' },
      { text: 'File a DataQs request', correct: false, why: 'Upgrades aren\'t done in DataQs.' },
      { text: 'Nothing; ratings are permanent', correct: false, why: 'A carrier can ask for an upgrade at any time under 385.17.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A carrier hauling placarded hazmat is told its rating will be Unsatisfactory. From which day must it stop running if nothing changes?', o: ['From day 46', 'From day 61', 'From day 90', 'From day 30'], a: 0, e: 'Hazmat and passenger carriers: from day 46. Others: from day 61.' },
    { t: 'wwyd', q: 'You believe FMCSA made a factual error in your rating. You:', o: ['Ask for administrative review within 90 days', 'Wait and raise it at the next investigation', 'File a DataQs request to correct the rating', 'Ask for an upgrade, since nothing needs fixing'], a: 0, e: '385.15: administrative review within 90 days.' },
    { t: 'scenario', q: 'What can cause FMCSA to go straight to an onsite investigation?', o: ['Serious problems, such as a serious crash', 'A single clean roadside inspection report', 'Filing a routine MCS-150 update on time', 'Changing to a new insurance company'], a: 0, e: 'Serious problems or complaints can lead straight to an onsite investigation.' }
  ],
  takeaways: ['Interventions: warning letter, offsite, onsite.', 'Acute counts once; critical counts in a pattern.', 'Unsatisfactory: prohibited from day 61 (46 hazmat/passenger); upgrade any time; review within 90 days.'],
  tips: ['Diary every deadline from the date on the notice.', 'Answer FMCSA in writing, on time.'],
  mistakes: ['Ignoring a warning letter.', 'Missing the 61-day deadline.']
});

/* ---------- Safety Advanced: Audit Readiness ---------- */
deepen('safadvanced.m4.l1', {
  minutes: 18,
  body: [
    { h: 'A quarterly mock audit' },
    { table: { head: ['Pulled at random', 'Found', 'Fix'], rows: [
      ['5 DQ files', 'One missing previous employer response', 'Request now, date today, note the gap'],
      ['1 month of logs, 6 drivers', 'Two unassigned driving events not reviewed', 'Assign or explain this week'],
      ['5 maintenance files', 'One annual due in 20 days', 'Schedule now'],
      ['Random testing records', 'On track for 50% / 10%', 'None'],
      ['MCS-150', 'Last updated 23 months ago', 'Update this month']
    ] } },
    { h: 'Don\'t back-date' },
    { dialog: [
      ['Coordinator', 'The DQ file is missing the previous employer check. Should I date it from when he was hired?'],
      ['Safety manager', 'No. Do the check today, date it today, and add a note: "Gap found in mock audit on 3 June; request sent today." A back-dated record is a false record.']
    ] }
  ],
  practiceTitle: 'Be audit ready',
  practice: [
    { h: '1. What will they ask?' },
    { exercise: { type: 'multi', prompt: 'What do auditors usually ask for? Select all that apply.', options: [
      { text: 'DQ files for a sample of drivers', correct: true, why: 'Auditors check driver qualification on a sample.' },
      { text: 'Drug and alcohol program records', correct: true, why: 'They show the testing program is working.' },
      { text: 'HOS records and supporting documents', correct: true, why: 'Logs and receipts show hours compliance.' },
      { text: 'The accident register', correct: true, why: 'It lists recordable crashes for the review.' },
      { text: 'Customer rate sheets', correct: false, why: 'Not a safety record.' },
      { text: 'Sales forecasts', correct: false, why: 'Sales plans aren\'t a safety record.' }
    ] } },
    { h: '2. Automatic fail?' },
    { exercise: { type: 'classify', prompt: 'Would each cause a new entrant to fail automatically?', categories: ['Automatic fail', 'Not automatic'], items: [
      { text: 'No drug and alcohol testing program', answer: 'Automatic fail', why: 'Having no testing program is an automatic failure for a new entrant.' },
      { text: 'Using a driver without a valid CDL', answer: 'Automatic fail', why: 'Using an unlicensed driver is an automatic failure.' },
      { text: 'One DVIR with a late signature', answer: 'Not automatic', why: 'Fix it, but not automatic.' }
    ] } },
    { h: '3. Dates' },
    { exercise: { type: 'extract', sourceLabel: 'Carrier', source: 'A new property carrier got its USDOT number in March 2026. It last updated its MCS-150 in March 2026.', fields: [
      { label: 'Safety audit by (month and year)', accept: ['March 2027', 'Mar 2027'] },
      { label: 'Next MCS-150 update by (month and year)', accept: ['March 2028', 'Mar 2028'] }
    ] } },
    { h: '4. Fix the gap' },
    { exercise: { type: 'choose', prompt: 'A DQ file is missing a record. What do you do?', options: [
      { text: 'Do it now, date it today, add a note', correct: true, why: 'An honest, dated fix with a note is the only defensible fix.' },
      { text: 'Date it to the hire date', correct: false, why: 'Back-dating creates a false record.' },
      { text: 'Remove the file from the sample', correct: false, why: 'Hiding a file from auditors is worse than the gap.' },
      { text: 'Leave it; one gap is fine', correct: false, why: 'Every missing record must be fixed.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'How long is a new carrier monitored as a new entrant?', o: ['18 months', '12 months', '24 months', '6 months'], a: 0, e: 'New entrants are monitored for 18 months; the safety audit is within 12 months for property carriers.' },
    { t: 'wwyd', q: 'The fleet grew from 10 to 25 trucks. Registration last updated a year ago. You:', o: ['Update the MCS-150 now', 'Wait for the 24-month update', 'Update it at the next audit', 'Tell the insurer instead'], a: 0, e: 'Update every 24 months and whenever key information, such as power units, changes.' },
    { t: 'scenario', q: 'Why run a quarterly mock audit?', o: ['To find and fix gaps before an auditor does', 'Because FMCSA requires it quarterly', 'To replace the annual review of drivers', 'To lower insurance premiums automatically'], a: 0, e: 'Checking a sample the way an auditor would finds gaps early.' }
  ],
  takeaways: ['Keep DQ, D&A, HOS, maintenance, accident register and insurance ready.', 'New entrants: 18 months, audit within 12; some failures are automatic.', 'MCS-150 every 24 months and on change; never back-date.'],
  tips: ['Organize files by driver and unit.', 'Diary the MCS-150 date.'],
  mistakes: ['Back-dating a missing record.', 'Forgetting the MCS-150 after fleet changes.']
});

/* ---------- Safety Advanced: Cargo Securement ---------- */
deepen('safadvanced.m5.l1', {
  minutes: 18,
  body: [
    { h: 'Working it out on a load' },
    { table: { head: ['Article', 'Length', 'Weight', 'Tie-downs (not blocked at front)'], rows: [
      ['Crate', '4 ft', '900 lb', '1'],
      ['Crate', '4 ft', '2,000 lb', '2'],
      ['Machine skid', '8 ft', '6,000 lb', '2'],
      ['Steel beam bundle', '24 ft', '12,000 lb', '4 (2 for the first 10 ft + 1 per extra 10 ft or part)']
    ] } },
    `Then the WLL check: the beam bundle weighs 12,000 lb, so the tie-downs need at least 6,000 lb of total working load limit. Four straps rated 1,500 lb each = 6,000 lb, just enough.`,
    { h: 'Who answers what' },
    { dialog: [
      ['Driver', 'How many chains for a steel coil?'],
      ['Dispatcher', 'That\'s a specific-commodity rule. Let me get safety.'],
      ['Safety', 'Coils have their own rules in Part 393. Tell me the weight and whether it\'s eye vertical or crosswise, and I\'ll walk you through it.']
    ] }
  ],
  practiceTitle: 'Secure the load',
  practice: [
    { h: '1. Count the tie-downs' },
    { exercise: { type: 'classify', prompt: 'How many tie-downs at minimum (not blocked at the front)?', categories: ['1', '2', '3'], items: [
      { text: '5 ft article, 1,000 lb', answer: '1', why: '≤5 ft and ≤1,100 lb.' },
      { text: '5 ft article, 1,500 lb', answer: '2', why: '≤5 ft, over 1,100 lb.' },
      { text: '9 ft article, 800 lb', answer: '2', why: 'Articles over 5 ft up to 10 ft need at least 2 tie-downs.' },
      { text: '18 ft article', answer: '3', why: '2 + 1 for the extra 8 ft.' }
    ] } },
    { h: '2. Working load limit' },
    { exercise: { type: 'extract', sourceLabel: 'Load', source: 'Cargo weighs 16,000 lb. Straps are rated 2,000 lb WLL each.', fields: [
      { label: 'Minimum total WLL (lb)', accept: ['8000', '8,000'] },
      { label: 'Minimum straps for WLL', accept: ['4'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Half of 16,000 = 8,000 lb. 8,000 ÷ 2,000 = 4 straps. Also check the tie-down count rule; use whichever needs more.' }] },
    { h: '3. When to check' },
    { exercise: { type: 'order', prompt: 'Put the driver\'s checks in order.', items: ['Before leaving: securement in place', 'Within the first 50 miles', 'At a change of duty status, or every 3 hours or 150 miles'] } },
    { h: '4. Who owns it?' },
    { exercise: { type: 'classify', prompt: 'Who owns each?', categories: ['Driver', 'Safety', 'Operations'], items: [
      { text: 'Securing and checking the load', answer: 'Driver', why: 'The driver secures the load and checks it on the trip.' },
      { text: 'Answering rule questions', answer: 'Safety', why: 'Safety owns policy and rule interpretation.' },
      { text: 'Enough straps and edge protectors', answer: 'Operations', why: 'Operations supplies the equipment drivers need.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'A flatbed driver says they\'ll check straps at their 10-hour break, 400 miles away. You:', o: ['Remind them: within 50 miles, then 3 h or 150 mi', 'Agree, since one check per shift is plenty here', 'Agree if the load looked tight when they left', 'Tell them a check at delivery covers the trip'], a: 0, e: '392.9: first check within 50 miles, then at duty changes or every 3 hours or 150 miles.' },
    { t: 'scenario', q: 'Which load is an exception to the driver\'s in-transit checks?', o: ['A sealed load the driver can\'t access', 'Any dry van load with the doors closed', 'Any load weighing under 5,000 lb total', 'A load secured with brand-new straps'], a: 0, e: 'Sealed loads the driver can\'t access are an exception.' }
  ],
  takeaways: ['Total WLL at least half the cargo weight.', 'Count tie-downs by length and weight; some cargo has its own rules.', 'Check within 50 miles, then every 3 h/150 mi or duty change.'],
  tips: ['Keep a WLL chart for your straps and chains.', 'Send commodity-specific questions to safety.'],
  mistakes: ['Counting straps without checking WLL.', 'Skipping the 50-mile check.']
});

/* ---------- Safety Advanced: Hazmat ---------- */
deepen('safadvanced.m5.l2', {
  minutes: 18,
  body: [
    { h: 'A placarded load at the gate' },
    { dialog: [
      ['Driver', 'I\'m at the shipper. Placards say 3 (flammable liquid), but the papers have no emergency number.'],
      ['You', 'Thanks for checking. The load waits until the shipper fixes the papers. I\'ll call them.'],
      ['Shipper', 'Our system dropped the number. I\'ll print a corrected copy.'],
      ['Driver', 'Corrected papers have the number now. Endorsement\'s on my CDL, papers are in reach.'],
      ['You', 'Good. Roll when ready, and follow the route plan.']
    ] },
    { h: 'Pre-departure check' },
    { table: { head: ['Check', 'Who confirms'], rows: [
      ['Hazmat endorsement on the CDL', 'Safety (file) and driver'],
      ['Shipping papers within reach, with emergency number', 'Driver'],
      ['Correct placards, all sides', 'Driver and shipper'],
      ['Emergency response information with the papers', 'Driver'],
      ['Route and parking rules (Part 397)', 'Dispatch and driver']
    ] } }
  ],
  practiceTitle: 'Check the hazmat load',
  practice: [
    { h: '1. Hazmat employee?' },
    { exercise: { type: 'classify', prompt: 'Is each person a hazmat employee who needs training?', categories: ['Needs training', 'Doesn\'t'], items: [
      { text: 'Dock worker who loads hazmat', answer: 'Needs training', why: 'Loading hazmat makes them a hazmat employee.' },
      { text: 'Dispatcher who prepares hazmat shipping papers', answer: 'Needs training', why: 'Preparing hazmat papers makes them a hazmat employee.' },
      { text: 'Driver who transports placarded loads', answer: 'Needs training', why: 'Transporting hazmat makes them a hazmat employee.' },
      { text: 'Payroll clerk', answer: 'Doesn\'t', why: 'No hazmat function, so no hazmat training needed.' }
    ] } },
    { h: '2. Training dates' },
    { exercise: { type: 'extract', sourceLabel: 'Records', source: 'Dock worker trained 10 May 2023. A new hire started 1 June 2026.', fields: [
      { label: 'Dock worker retrain by (month and year)', accept: ['May 2026'] },
      { label: 'New hire trained within (days)', accept: ['90'] }
    ] } },
    { h: '3. Load waits?' },
    { exercise: { type: 'multi', prompt: 'Which problems make the load wait? Select all that apply.', options: [
      { text: 'No emergency response number on the papers', correct: true, why: '172.604 requires it before the load moves.' },
      { text: 'Placards don\'t match the papers', correct: true, why: 'Mismatched placards must be fixed by the shipper first.' },
      { text: 'Driver has no hazmat endorsement', correct: true, why: 'Placarded loads need a driver with a hazmat endorsement.' },
      { text: 'Driver prefers a different route', correct: false, why: 'Plan it per Part 397.' },
      { text: 'Driver has 6 hours of driving left for a 4-hour trip', correct: false, why: 'Enough hours for the trip, so it\'s no reason to wait.' }
    ] } },
    { h: '4. Who classifies?' },
    { exercise: { type: 'choose', prompt: 'Who classifies the hazardous material?', options: [
      { text: 'The shipper; the carrier checks', correct: true, why: 'The shipper classifies; the carrier checks the papers and placards.' },
      { text: 'The carrier\'s safety team', correct: false, why: 'Safety checks the shipper\'s work but doesn\'t classify.' },
      { text: 'The driver at pickup', correct: false, why: 'The driver checks papers and placards; the shipper classifies.' },
      { text: 'The receiver', correct: false, why: 'The receiver gets the load; classification is the shipper\'s duty.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'How often must hazmat employees be trained?', o: ['At least every 3 years', 'Every year, on the hire date', 'Every 5 years, at CDL renewal', 'Once, within 90 days of hire'], a: 0, e: '172.704: within 90 days of starting and at least every 3 years.' },
    { t: 'wwyd', q: 'An audit finds two dock workers trained 4 years ago. You:', o: ['Retrain them now and fix the tracking', 'Wait for the next scheduled class in spring', 'Keep them loading until retrained', 'Note it and move on'], a: 0, e: 'Training is overdue. Retrain now and add training dates to a tracker.' },
    { t: 'scenario', q: 'How long are hazmat training records kept after an employee leaves?', o: ['90 days', '3 years', '1 year', '6 months'], a: 0, e: 'Records cover current training and are kept 90 days after the employee leaves.' }
  ],
  takeaways: ['Hazmat employees train within 90 days and every 3 years.', 'Endorsement, papers with emergency number, placards, ERG info, route rules.', 'The shipper classifies; the carrier checks and waits for fixes.'],
  tips: ['Track hazmat training dates with a 60-day warning.', 'Ask drivers to photo the papers at pickup.'],
  mistakes: ['Moving a load with papers missing the emergency number.', 'Forgetting office staff who prepare hazmat papers.']
});

/* ---------- Safety Advanced: Coercion and Whistleblowers ---------- */
deepen('safadvanced.m5.l3', {
  minutes: 18,
  body: [
    { h: 'Handling a report inside the company' },
    { dialog: [
      ['Driver', 'My dispatcher told me to skip my 30-minute break or lose tomorrow\'s load.'],
      ['Safety manager', 'Thank you for telling me. When was this, and how?'],
      ['Driver', 'Tuesday, by text around 14:00.'],
      ['Safety manager', 'Can you forward the text? I\'ll look at the logs and messages, and I\'ll check your loads and miles over the next months so nothing changes for the worse.'],
      ['Safety manager', '(a week later) The text confirmed it. The dispatcher has been coached and warned, and dispatch planning now includes breaks.']
    ] },
    { h: 'Watching for retaliation' },
    { table: { head: ['Driver 640', 'Before report', 'After report'], rows: [
      ['Average weekly miles', '2,450', '1,600'],
      ['Short loads per week', '1', '4'],
      ['Home time requests approved', '4 of 4', '1 of 4']
    ] } },
    `A drop like this after a report needs explaining. If there is no fair business reason, it may be retaliation.`
  ],
  practiceTitle: 'Protect the reporter',
  practice: [
    { h: '1. Which complaint?' },
    { exercise: { type: 'classify', prompt: 'Which route fits each?', categories: ['FMCSA coercion (90 days)', 'OSHA STAA (180 days)'], items: [
      { text: 'Broker threatened to cut loads unless driver ran over hours', answer: 'FMCSA coercion (90 days)', why: 'Pressure to break the rules is coercion under 390.6; file within 90 days.' },
      { text: 'Driver fired after refusing an over-hours load', answer: 'OSHA STAA (180 days)', why: 'Punishment for refusing is retaliation under STAA; file within 180 days.' },
      { text: 'Shipper pushed driver to leave with an overweight load or lose the account', answer: 'FMCSA coercion (90 days)', why: 'Shippers can be guilty of coercion under 390.6 too.' },
      { text: 'Miles cut after reporting a safety violation', answer: 'OSHA STAA (180 days)', why: 'Worse treatment after a report is STAA retaliation.' }
    ] } },
    { h: '2. Order the response' },
    { exercise: { type: 'order', prompt: 'Put the internal steps in order.', items: ['Thank the person and take it seriously', 'Record facts, dates and people', 'Investigate logs, messages and calls', 'Fix the problem and coach or discipline', 'Protect the reporter and watch for retaliation'] } },
    { h: '3. Deadline' },
    { exercise: { type: 'extract', sourceLabel: 'Case', source: 'A driver was fired 60 days ago after refusing an over-hours load.', fields: [
      { label: 'OSHA filing window (days)', accept: ['180'] },
      { label: 'Days left to file', accept: ['120'] }
    ] } },
    { h: '4. Retaliation?' },
    { exercise: { type: 'multi', prompt: 'Which could be retaliation after a report? Select all that apply.', options: [
      { text: 'Fewer miles', correct: true, why: 'Cutting miles after a report is worse treatment.' },
      { text: 'Worse loads', correct: true, why: 'Giving worse loads after a report is worse treatment.' },
      { text: 'Schedule changed for the worse', correct: true, why: 'A worse schedule after a report is worse treatment.' },
      { text: 'Same loads and miles as before', correct: false, why: 'Nothing changed, so there is no sign of retaliation.' },
      { text: 'Coaching for a speeding event from before the report, done as for others', correct: false, why: 'The same response others get is consistent, not retaliation.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'A month after reporting a supervisor, a driver\'s miles drop sharply. You:', o: ['Look into why and fix it if unfair', 'Leave it, since miles vary', 'Tell the driver to raise it with OSHA', 'Ask the supervisor if it\'s fair'], a: 0, e: 'Managers must check nothing changes for the worse after a report. Investigate and fix.' },
    { t: 'scenario', q: 'How long does a driver have to file a coercion complaint with FMCSA?', o: ['Within 90 days', 'Within 180 days', 'Within 30 days', 'Within 1 year'], a: 0, e: 'Coercion complaints to FMCSA: within 90 days. STAA complaints to OSHA: within 180 days.' }
  ],
  takeaways: ['Coercion: FMCSA within 90 days. Retaliation: OSHA (STAA) within 180 days.', 'Inside: thank, record, investigate, fix, protect.', 'Retaliation is a second violation; watch miles, loads and schedules.'],
  tips: ['Compare a reporter\'s loads and miles before and after.', 'Keep reports confidential to those who need to know.'],
  mistakes: ['Letting the reported person check their own conduct.', 'Ignoring a drop in miles after a report.']
});

/* ---------- Safety Expert: The Safety Management Cycle ---------- */
deepen('safexpert.m1.l1', {
  minutes: 18,
  body: [
    { h: 'Tracing a symptom through the cycle' },
    { dialog: [
      ['Safety lead', 'Three expired medical cards in the audit. Let\'s walk the cycle.'],
      ['Coordinator', 'Policy: we have one, it says "keep medicals current".'],
      ['Safety lead', 'Roles: who tracks expiry dates?'],
      ['Coordinator', 'It was Dana, but she moved to billing in March.'],
      ['Safety lead', 'So nobody since March. Monitoring: is there a report?'],
      ['Coordinator', 'Only if someone runs it.'],
      ['Safety lead', 'Then the fix is a named owner and backup, a weekly expiry report, and a check in the monthly review. Coaching the three drivers alone won\'t stop the next ones.']
    ] },
    { h: 'Event fix vs system fix' },
    { compare: {
      yes: { title: 'System fix', items: ['Named owner and backup for expiry tracking', 'Weekly report sent automatically', 'Monthly review checks the report was worked'] },
      no: { title: 'Event fix only', items: ['Send the three drivers for exams', 'Email everyone to "keep medicals current"', 'Close the finding'] }
    } }
  ],
  practiceTitle: 'Find the weak process',
  practice: [
    { h: '1. Match the process' },
    { exercise: { type: 'classify', prompt: 'Which process is weakest in each case?', categories: ['Roles', 'Training', 'Monitoring', 'Meaningful action'], items: [
      { text: 'Nobody owns expiry tracking after a staff change', answer: 'Roles', why: 'No one owns the task anymore, so it\'s a roles gap.' },
      { text: 'Drivers never shown how to log yard moves', answer: 'Training', why: 'Drivers were never taught, so it\'s a training gap.' },
      { text: 'Speeding events never reviewed', answer: 'Monitoring', why: 'Data exists but nobody looks at it: a monitoring gap.' },
      { text: 'Same driver speeds monthly; nothing follows', answer: 'Meaningful action', why: 'Repeats with no consequence mean the action step is missing.' }
    ] } },
    { h: '2. Order the cycle' },
    { exercise: { type: 'order', prompt: 'Put the six processes in the cycle\'s order.', items: ['Policies and procedures', 'Roles and responsibilities', 'Qualification and hiring', 'Training and communication', 'Monitoring and tracking', 'Meaningful action'] } },
    { h: '3. Stronger fix' },
    { exercise: { type: 'choose', prompt: 'Repeated form-and-manner log violations. Which fix is strongest?', options: [
      { text: 'Train drivers on logs and audit logs monthly', correct: true, why: 'Fixes training and monitoring.' },
      { text: 'Warn the drivers involved', correct: false, why: 'Warning a few drivers fixes the event, not the process.' },
      { text: 'Post a reminder in the break room', correct: false, why: 'A poster is a weak control that fades fast.' },
      { text: 'Wait for the next roadside inspection', correct: false, why: 'Waiting means no action while violations continue.' }
    ] } },
    { h: '4. Hiring gap' },
    { exercise: { type: 'multi', prompt: 'New hires keep arriving with poor records. Which processes do you check? Select all that apply.', options: [
      { text: 'Policies: what the hiring standard says', correct: true, why: 'Is there a standard?' },
      { text: 'Qualification: how records are checked', correct: true, why: 'A standard only works if the record checks apply it.' },
      { text: 'Roles: who approves exceptions', correct: true, why: 'Who lets them through?' },
      { text: 'The drivers\' home terminals', correct: false, why: 'Not a cycle process.' },
      { text: 'The brand of trucks new hires will drive', correct: false, why: 'Truck brand isn\'t part of the hiring process.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A gap in one process of the cycle shows up later as:', o: ['Violations, crashes or audit findings', 'Higher fuel and repair costs next quarter', 'Fewer driver applications each month', 'A lower credit rating from the bank'], a: 0, e: 'Gaps in any process surface later as violations, crashes or audit findings.' },
  ],
  takeaways: ['Six processes: policies, roles, qualification, training, monitoring, action.', 'Trace a symptom to the weak process.', 'Fix the system, not only the event.'],
  tips: ['Ask "who owns this?" first after a staff change.', 'Write the weak process into each corrective action.'],
  mistakes: ['Closing a finding after fixing only the cases found.', 'Writing policies with no owner.']
});

/* ---------- Safety Expert: Policies and Decision Rights ---------- */
deepen('safexpert.m1.l2', {
  minutes: 18,
  body: [
    { h: 'A one-page policy' },
    { msg: { kind: 'good', title: 'Qualification exceptions · v2 · owner: safety lead · review: Jan 2027', text: 'What: no driver runs without valid medical, license and Clearinghouse status. No exceptions.\nWho decides: safety lead (backup: safety specialist).\nWho is told: dispatch and driver manager, same day.\nIf it can\'t be followed: stop the load, call safety on-call, replan.\nAfter hours: safety on-call list in Desk Tools.' } },
    { msg: { kind: 'bad', title: 'Driver policy', text: 'Drivers must be qualified at all times. Managers should use judgment.' } },
    { h: 'Protecting a stop' },
    { dialog: [
      ['Customer', 'Why isn\'t my load moving? Your coordinator held it!'],
      ['Safety lead', 'She stopped it for a brake concern. That was the right call. Maintenance is checking now; I\'ll give you a time within the hour.'],
      ['Safety lead', '(to coordinator) Thank you for stopping it. Let\'s look at the facts together once the truck is checked.']
    ] }
  ],
  practiceTitle: 'Write it so it works',
  practice: [
    { h: '1. Works or fails?' },
    { exercise: { type: 'classify', prompt: 'Does each feature make a policy work or fail?', categories: ['Works', 'Fails'], items: [
      { text: 'Names the owner and the backup', answer: 'Works', why: 'Someone is accountable, even when the owner is away.' },
      { text: '"Drivers should drive safely"', answer: 'Fails', why: 'Too vague to follow or check.' },
      { text: 'Has a review date', answer: 'Works', why: 'A review date keeps the policy current.' },
      { text: 'Conflicts with what dispatch is told', answer: 'Fails', why: 'When rules conflict, people follow dispatch\'s instructions.' },
      { text: 'Says what to do when it can\'t be followed', answer: 'Works', why: 'Covers the hard case.' }
    ] } },
    { h: '2. Who decides?' },
    { exercise: { type: 'classify', prompt: 'Who typically decides each?', categories: ['Safety', 'Maintenance and safety', 'Named senior manager'], items: [
      { text: 'Driver is not qualified', answer: 'Safety', why: 'Qualification decisions belong to safety.' },
      { text: 'Truck is out of service', answer: 'Maintenance and safety', why: 'Vehicle condition is decided by maintenance with safety.' },
      { text: 'Exception to a safety policy', answer: 'Named senior manager', why: 'Exceptions need a named senior manager, in writing.' }
    ] } },
    { h: '3. Exception request' },
    { exercise: { type: 'choose', prompt: 'A driver manager wants an expired-medical driver to run "one more load". You:', options: [
      { text: 'No: qualification has no exceptions', correct: true, why: 'Not qualified means no driving.' },
      { text: 'Yes, if the exam is booked', correct: false, why: 'A booked exam doesn\'t make the driver qualified today.' },
      { text: 'Yes, with the manager\'s approval', correct: false, why: 'No one can approve this.' },
      { text: 'Yes, for a short local load', correct: false, why: 'Load length doesn\'t matter; the driver is still unqualified.' }
    ] } },
    { h: '4. After a stop' },
    { exercise: { type: 'order', prompt: 'A coordinator stops a load for safety. Put the leader\'s steps in order.', items: ['Back the person who stopped it', 'Handle the customer with a time for an update', 'Check the facts', 'Review together and improve the process'] } }
  ],
  checks: [
    { t: 'scenario', q: 'Who approves an exception to a safety policy?', o: ['A named senior manager, in writing', 'Any driver manager who is on shift', 'The driver involved, after a briefing', 'The customer\'s on-site representative'], a: 0, e: 'Exceptions need a named senior manager, in writing, and some rules (like qualification) have none.' }
  ],
  takeaways: ['Policies are short, specific and owned, with a review date.', 'Write who decides and who is told.', 'Protect stop-work authority, then review the facts.'],
  tips: ['Test a policy by asking a night-shift coordinator to use it.', 'Put the on-call list in the policy.'],
  mistakes: ['Policies with no owner after staff changes.', 'Letting managers approve qualification exceptions.']
});

/* ---------- Safety Expert: Camera and Telematics Coaching ---------- */
deepen('safexpert.m4.l1', {
  minutes: 18,
  body: [
    { h: 'A coaching session' },
    { dialog: [
      ['Coach', 'Thanks for making time. I\'d like to look at three clips with you. What\'s happening here?'],
      ['Driver', 'I\'m close behind that van. I was trying to make the Dallas appointment.'],
      ['Coach', 'All three are on the Dallas leg. Is that leg always tight?'],
      ['Driver', 'Every week. Pickup runs late and the delivery won\'t move.'],
      ['Coach', 'Let\'s agree: 7 seconds behind, even when late. I\'ll raise the Dallas schedule with operations. I\'ll check your events again in two weeks.']
    ] },
    `Private, specific, within days, with a target and a follow-up. The coach also found a system cause to pass on.`,
    { h: 'Footage policy' },
    { table: { head: ['Question', 'Policy answer'], rows: [
      ['What is recorded?', 'Forward road video; events trigger a clip'],
      ['Who may view?', 'Named, trained coaches and safety staff'],
      ['Why?', 'Coaching, crash review, claims'],
      ['How long kept?', 'Per retention policy; longer under legal hold'],
      ['Inward camera or audio?', 'Only after checking state law and legal advice']
    ] } }
  ],
  practiceTitle: 'Coach the event',
  practice: [
    { h: '1. Order it' },
    { exercise: { type: 'order', prompt: 'Put the event-to-change steps in order.', items: ['Device flags the event', 'Trained reviewer checks context', 'Coach the driver: short, private, specific', 'Follow up: did it change?'] } },
    { h: '2. Coach or not?' },
    { exercise: { type: 'classify', prompt: 'After review, what fits each clip?', categories: ['Coach', 'No coaching needed', 'Recognize'], items: [
      { text: 'Hard brake: a car cut in, driver had a good gap', answer: 'Recognize', why: 'Good space management avoided a crash; recognize it.' },
      { text: 'Following distance 2 seconds at 65 mph, repeated', answer: 'Coach', why: 'A repeated short gap at speed is a risky pattern.' },
      { text: 'Hard brake on a pothole, nothing risky', answer: 'No coaching needed', why: 'Nothing risky happened, so no coaching is needed.' },
      { text: 'Phone in hand while moving', answer: 'Coach', why: 'Hand-held phone use while moving is risky and illegal for CMV drivers.' }
    ] } },
    { h: '3. Mounting' },
    { exercise: { type: 'choose', prompt: 'Where may a camera be mounted on the windshield (393.60(e))?', options: [
      { text: 'Up to 8.5 in below the top of the wiper sweep, out of sight lines', correct: true, why: 'Or 7 in above the bottom.' },
      { text: 'Anywhere the driver prefers', correct: false, why: '393.60(e) sets limits on where devices can go.' },
      { text: 'In the center of the windshield', correct: false, why: 'The center blocks the driver\'s sight lines.' },
      { text: 'Only on the dashboard', correct: false, why: 'Windshield mounting is allowed within limits.' }
    ] } },
    { h: '4. Footage rules' },
    { exercise: { type: 'multi', prompt: 'What belongs in a footage policy? Select all that apply.', options: [
      { text: 'What is recorded', correct: true, why: 'Drivers need to know what the camera records.' },
      { text: 'Who may view it and why', correct: true, why: 'Limiting viewers protects driver privacy.' },
      { text: 'How long it is kept', correct: true, why: 'A retention period tells everyone when footage is deleted.' },
      { text: 'Permission for any manager to browse clips', correct: false, why: 'Named, trained roles only.' },
      { text: 'Using clips in public marketing without consent', correct: false, why: 'It isn\'t a policy safeguard, and it breaks drivers\' trust.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Why coach within days of an event?', o: ['The driver remembers it and can change', 'The video is deleted after about a week', 'FMCSA requires coaching within 3 days', 'Insurers check coaching dates'], a: 0, e: 'Quick, specific feedback is what changes behavior.' },
    { t: 'scenario', q: 'A driver\'s events dropped from 8 to 1 after coaching. What next?', o: ['Keep checking and recognize the change', 'Stop monitoring that driver from now on', 'Coach them again on the same clips anyway', 'Remove the camera from their truck'], a: 0, e: 'Follow up continues; recognize improvement.' }
  ],
  takeaways: ['Event, review, coach, follow up.', 'Written footage rules; named, trained viewers.', 'Check law before inward cameras or audio; mount within 393.60(e).'],
  tips: ['Look for system causes, like tight schedules, in clips.', 'Show good-catch clips in meetings.'],
  mistakes: ['Coaching without reviewing context.', 'Letting anyone browse footage.']
});

/* ---------- Safety Expert: Fair and Consistent Responses ---------- */
deepen('safexpert.m4.l2', {
  minutes: 18,
  body: [
    { h: 'Three cases, one matrix' },
    { table: { head: ['Case', 'Behavior', 'Response'], rows: [
      ['Driver backs into the wrong door; dock numbers faded', 'Honest error', 'Console; repaint dock numbers'],
      ['Driver skips walk-arounds for months: "nothing happens"', 'At-risk choice', 'Coach; check why walk-arounds feel pointless'],
      ['Driver unplugs the camera to avoid events', 'Reckless choice', 'Discipline per policy'],
      ['Driver tests positive (verified)', 'Rule-set outcome', 'Removal from safety-sensitive work']
    ] } },
    { h: 'Talking it through' },
    { dialog: [
      ['Operations manager', 'Driver A damaged the landing gear. Write him up. Driver B did the same check skip but nothing broke.'],
      ['Safety lead', 'Same choice, same response. Both get coached. And both skipped at the same spot: the yard lights are out there.'],
      ['Operations manager', 'Fair. I\'ll get the lights fixed this week.']
    ] }
  ],
  practiceTitle: 'Respond fairly',
  practice: [
    { h: '1. Which behavior?' },
    { exercise: { type: 'classify', prompt: 'Sort each behavior.', categories: ['Honest error', 'At-risk choice', 'Reckless choice'], items: [
      { text: 'Misread a confusing sign at a new yard', answer: 'Honest error', why: 'An unintended mistake is an honest error.' },
      { text: 'Stopped using a checklist because it never finds anything', answer: 'At-risk choice', why: 'A shortcut that drifted in over time is an at-risk choice.' },
      { text: 'Driving after drinking', answer: 'Reckless choice', why: 'Conscious disregard of a known risk is reckless.' },
      { text: 'Disabling the camera', answer: 'Reckless choice', why: 'A deliberate act to avoid a control is reckless.' }
    ] } },
    { h: '2. Consistent?' },
    { exercise: { type: 'classify', prompt: 'Is each practice consistent?', categories: ['Consistent', 'Inconsistent'], items: [
      { text: 'Same behavior, same response', answer: 'Consistent', why: 'Matching responses to behavior is fair.' },
      { text: 'Response depends on whether there was a crash', answer: 'Inconsistent', why: 'Outcome shouldn\'t decide alone.' },
      { text: 'Written matrix used by HR and safety', answer: 'Consistent', why: 'A shared written standard keeps responses consistent.' },
      { text: 'Favorite drivers get warnings, others get fired', answer: 'Inconsistent', why: 'Different outcomes for the same behavior is unfair.' }
    ] } },
    { h: '3. Match the response' },
    { exercise: { type: 'choose', prompt: 'A driver stopped doing walk-arounds because "nothing ever happens". Best response?', options: [
      { text: 'Coach and remove the reasons for the shortcut', correct: true, why: 'It\'s an at-risk choice, so coach and fix the reason.' },
      { text: 'Fire the driver', correct: false, why: 'Firing is disproportionate for an at-risk choice.' },
      { text: 'Console and move on', correct: false, why: 'Not an honest error.' },
      { text: 'Wait for a crash', correct: false, why: 'Act now, before the shortcut causes harm.' }
    ] } },
    { h: '4. Keep reports coming' },
    { exercise: { type: 'multi', prompt: 'What keeps people reporting problems? Select all that apply.', options: [
      { text: 'Fair, predictable responses', correct: true, why: 'Predictable responses build trust to report.' },
      { text: 'Recognition for good catches', correct: true, why: 'Recognition makes reporting positive.' },
      { text: 'Fixing the system causes they report', correct: true, why: 'Fixing what they report shows it matters.' },
      { text: 'Punishing every reported mistake', correct: false, why: 'Punishment teaches people to stop reporting.' },
      { text: 'Reporting only through the driver\'s own manager', correct: false, why: 'A single channel through the boss discourages reports.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'What fits an honest error at a confusing yard?', o: ['Console and fix what confused them', 'A written warning in the driver\'s file', 'Suspension without pay for a day', 'Retraining on all safety policies'], a: 0, e: 'Honest errors call for consoling and fixing the system.' }
  ],
  takeaways: ['Honest error: console and fix. At-risk: coach. Reckless: discipline.', 'Same choice, same response, whatever the outcome.', 'Regulation still sets some outcomes.'],
  tips: ['Write the response matrix and share it with HR.', 'Look for the system cause in every case.'],
  mistakes: ['Letting the outcome decide the response.', 'Treating favorites differently.']
});

/* ---------- Safety Expert: Mock Audits and Upgrades ---------- */
deepen('safexpert.m5.l2', {
  minutes: 18,
  body: [
    { h: 'Grading the findings' },
    { table: { head: ['Finding', 'Grade', 'Order'], rows: [
      ['No random testing program in place', 'Acute', '1: fix today'],
      ['False logs on 4 of 10 drivers sampled', 'Critical (pattern)', '2'],
      ['6 trailers with no annual inspection', 'Critical (pattern)', '3'],
      ['One log with a typo in the location', 'Minor', '4']
    ] } },
    { h: 'An upgrade package' },
    { tabs: [
      { label: 'Plan', body: [{ ul: ['HOS: monthly log audit by named auditor; dispatch planning rule.', 'Maintenance: annual inspection tracker with 30-day warnings; owner named.'] }] },
      { label: 'Proof', body: [{ ul: ['Two months of log audit results and coaching records.', 'Annual reports for every trailer; tracker screenshot.', 'Discipline records where falsification was found.'] }] },
      { label: 'Request', body: [{ ul: ['Letter under 385.17 listing each finding, action and proof.', 'FMCSA decides within 45 days for property carriers.'] }] }
    ] }
  ],
  practiceTitle: 'Run the mock audit',
  practice: [
    { h: '1. Order the steps' },
    { exercise: { type: 'order', prompt: 'Put the mock audit steps in order.', items: ['Sample drivers and units, plus known problem areas', 'Check DQ, D&A, HOS, maintenance, crash register, hazmat', 'Grade: acute and critical first', 'Corrective action plan: owner, date, proof', 'Recheck with a new sample'] } },
    { h: '2. Grade it' },
    { exercise: { type: 'classify', prompt: 'Grade each finding.', categories: ['Acute', 'Critical', 'Minor'], items: [
      { text: 'Driver used without a valid CDL', answer: 'Acute', why: 'One instance is enough for an acute violation.' },
      { text: 'Missing pre-employment queries in many files', answer: 'Critical', why: 'A pattern across many files makes it critical.' },
      { text: 'One DVIR signed in the wrong box', answer: 'Minor', why: 'Fix, not a pattern.' }
    ] } },
    { h: '3. Strong or weak?' },
    { exercise: { type: 'classify', prompt: 'Is each response strong or weak in an upgrade request?', categories: ['Strong', 'Weak'], items: [
      { text: '"Drivers were told"', answer: 'Weak', why: 'There\'s no proof drivers were told.' },
      { text: 'Monthly log audit results and discipline records', answer: 'Strong', why: 'Records are evidence the fix is working.' },
      { text: '"Inspections done"', answer: 'Weak', why: 'A claim without the reports proves nothing.' },
      { text: 'Reports for every unit plus a tracker and owner', answer: 'Strong', why: 'Evidence plus a system shows it will last.' }
    ] } },
    { h: '4. Old gap' },
    { exercise: { type: 'choose', prompt: 'A mock audit finds a missing 2023 road test record. You:', options: [
      { text: 'Fix it now, date it today, explain the gap', correct: true, why: 'An honest, dated correction is the only defensible fix.' },
      { text: 'Create a record dated 2023', correct: false, why: 'Back-dating creates a false record.' },
      { text: 'Remove the driver from the sample', correct: false, why: 'Hiding a file from auditors is worse than the gap.' },
      { text: 'Leave it; it\'s old', correct: false, why: 'Old gaps still need to be fixed.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'When does FMCSA decide an upgrade request for a property carrier?', o: ['Within 45 days', 'Within 90 days', 'Within 30 days', 'Within 1 year'], a: 0, e: 'For property carriers, FMCSA decides within 45 days.' }
  ],
  takeaways: ['Mock audit: sample, check, grade, fix, recheck.', 'Acute and critical first.', 'Upgrade with a plan and proof; never back-date.'],
  tips: ['Include known problem areas in every sample.', 'Keep proof in one folder per finding.'],
  mistakes: ['Fixing minor items before acute ones.', 'Sending an upgrade request without proof.']
});

/* ---------- Safety Expert: Loss Runs and Reporting Up ---------- */
deepen('safexpert.m5.l3', {
  minutes: 18,
  body: [
    { h: 'Reading a loss run' },
    { table: { head: ['Year', 'Claims', 'Miles (millions)', 'Claims per million miles', 'Largest open reserve'], rows: [
      ['2024', '42', '12.0', '3.5', '$40,000'],
      ['2025', '45', '15.0', '3.0', '$95,000'],
      ['2026 (to Sept)', '38', '10.0', '3.8', '$180,000']
    ] } },
    `More miles hid a rising rate: 3.0 in 2025, 3.8 so far in 2026. One open claim\'s reserve keeps growing. Two things to raise: the frequency trend and the large open claim.`,
    { h: 'The ask' },
    { dialog: [
      ['CFO', 'Will this cut our premium?'],
      ['Safety lead', 'I can\'t promise that; it depends on the insurer and the market. What I can show: backing claims are up three quarters in a row, mostly night deliveries at tight docks.'],
      ['CFO', 'And the ask?'],
      ['Safety lead', 'Camera kits for the 20 night trucks: $28,000. Backing claims cost us $61,000 last year. Doing nothing keeps that trend.']
    ] }
  ],
  practiceTitle: 'Report the risk',
  practice: [
    { h: '1. Normalize' },
    { exercise: { type: 'extract', sourceLabel: 'Loss run', source: '2025: 45 claims in 15 million miles. 2026 so far: 38 claims in 10 million miles.', fields: [
      { label: '2025 claims per million miles', accept: ['3', '3.0'] },
      { label: '2026 claims per million miles', accept: ['3.8'] }
    ] } },
    { h: '2. What to look for' },
    { exercise: { type: 'multi', prompt: 'What do you look for in a loss run? Select all that apply.', options: [
      { text: 'Clusters by type, terminal or season', correct: true, why: 'Clusters show patterns to target.' },
      { text: 'A few large claims vs many small ones', correct: true, why: 'The size mix shows whether frequency or severity drives cost.' },
      { text: 'Old open claims with growing reserves', correct: true, why: 'Growing reserves show rising cost risk.' },
      { text: 'The insurer\'s office address', correct: false, why: 'The address doesn\'t tell you anything about losses.' },
      { text: 'The total premium paid', correct: false, why: 'Premium doesn\'t show where the losses come from.' }
    ] } },
    { h: '3. One-page report' },
    { exercise: { type: 'classify', prompt: 'Does each belong in a one-page report to leadership?', categories: ['Belongs', 'Leave out'], items: [
      { text: '3 to 5 measures with trends', answer: 'Belongs', why: 'A few measures with trends give a clear picture.' },
      { text: 'The biggest risk now and why', answer: 'Belongs', why: 'Naming one risk focuses leadership.' },
      { text: 'Your ask, with the cost of doing nothing', answer: 'Belongs', why: 'An ask with costs leads to a decision.' },
      { text: 'Every claim detail for the year', answer: 'Leave out', why: 'Too much detail hides the message.' },
      { text: 'A promised premium cut', answer: 'Leave out', why: 'Premiums depend on the insurer, so don\'t promise a cut.' }
    ] } },
    { h: '4. Link the ask' },
    { exercise: { type: 'choose', prompt: 'How do you frame an ask for camera kits?', options: [
      { text: 'Cost of kits vs cost of the loss trend', correct: true, why: 'Leadership decides on cost and risk.' },
      { text: 'Every other carrier has them', correct: false, why: 'What others do isn\'t a cost-and-risk argument.' },
      { text: 'Drivers would like them', correct: false, why: 'Not a business case.' },
      { text: 'It will certainly cut the premium', correct: false, why: 'Premiums depend on the insurer, so don\'t promise a cut.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Claims rose from 42 to 45 while miles rose from 12M to 15M. The rate:', o: ['Fell from 3.5 to 3.0 per million', 'Rose with the number of claims', 'Stayed the same', 'Can\'t be worked out'], a: 0, e: '42 ÷ 12 = 3.5; 45 ÷ 15 = 3.0. Normalize by miles.' },
    { t: 'scenario', q: 'An old claim\'s reserve keeps growing. Why flag it?', o: ['It can become a large loss', 'Reserves are always paid in full', 'It lowers the claim count', 'Insurers close them automatically'], a: 0, e: 'Growing reserves on old open claims signal a possible large loss.' }
  ],
  takeaways: ['Read loss runs for patterns, size, open claims and rate per mile.', 'Don\'t promise insurance outcomes.', 'One page: measures, top risk, actions, ask with cost of doing nothing.'],
  tips: ['Normalize claims by miles before comparing years.', 'Link every ask to cost, risk or customers.'],
  mistakes: ['Reading raw claim counts without miles.', 'Promising a premium cut.']
});

/* ===================== Round 4: Maintenance Beginner ===================== */

/* ---------- Beginner: How a Trucking Company Works ---------- */
deepen('beginner.m1.l1', {
  minutes: 17,
  body: [
    { h: 'What one day of downtime costs' },
    { table: { head: ['Item', 'Example figure'], rows: [
      ['Revenue per mile', '$2.40'],
      ['Miles a day when running', '500'],
      ['Revenue lost per day down', '$1,200'],
      ['Repair cost (a sensor)', '$310'],
      ['Total cost of a 2-day wait for that sensor', '$2,710']
    ] } },
    `The figures are an example, but the point holds everywhere: the time a truck sits often costs more than the repair. That is why speed and clear updates matter in your job.`,
    { h: 'Which unit is it?' },
    { dialog: [
      ['Driver', 'Hi, it\'s Reyes. Low tire on the trailer.'],
      ['You', 'Thanks. You\'re in T-114, pulling TR-532?'],
      ['Driver', 'Right.'],
      ['You', 'Which side and axle on TR-532?'],
      ['Driver', 'Driver side, rear axle, outside.'],
      ['You', 'Got it. I\'m opening the case on TR-532.']
    ] },
    `The problem is on the trailer, so the case goes on the trailer\'s unit number, not the tractor\'s.`
  ],
  practiceTitle: 'Know the fleet',
  practice: [
    { h: '1. Tractor or trailer?' },
    { exercise: { type: 'classify', prompt: 'Is each part of the tractor or the trailer?', categories: ['Tractor', 'Trailer'], items: [
      { text: 'Engine', answer: 'Tractor', why: 'The engine is the tractor\'s power unit; the trailer has none.' },
      { text: 'Reefer unit cooling the freight', answer: 'Trailer', why: 'Mounted on the trailer.' },
      { text: 'Sleeper bunk', answer: 'Tractor', why: 'The sleeper is part of the tractor cab, where the driver rests.' },
      { text: 'Landing gear', answer: 'Trailer', why: 'Holds the trailer up when unhooked.' },
      { text: 'Drive axles', answer: 'Tractor', why: 'Power goes to them.' }
    ] } },
    { h: '2. Trailer types' },
    { exercise: { type: 'classify', prompt: 'Which trailer type fits each load?', categories: ['Dry van', 'Reefer', 'Flatbed', 'Tanker'], items: [
      { text: 'Frozen chicken', answer: 'Reefer', why: 'Frozen food must stay cold, so it needs a refrigerated trailer.' },
      { text: 'Boxed paper towels', answer: 'Dry van', why: 'Dry boxed goods need cover from weather but no cooling.' },
      { text: 'Steel beams', answer: 'Flatbed', why: 'Loaded from the side or top.' },
      { text: 'Liquid fuel', answer: 'Tanker', why: 'Liquids in bulk ride in a sealed tank, not on pallets.' }
    ] } },
    { h: '3. Downtime math' },
    { exercise: { type: 'extract', sourceLabel: 'Example', source: 'A truck earns $1,200 a day when running. It waits 3 days for a part that costs $400.', fields: [
      { label: 'Lost revenue ($)', accept: ['3600', '3,600'] },
      { label: 'Total cost ($)', accept: ['4000', '4,000'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '3 days × $1,200 = $3,600 lost. Add the $400 part: $4,000. The wait cost nine times the part.' }] },
    { h: '4. The right ID' },
    { exercise: { type: 'choose', prompt: 'A dealer needs to confirm the exact vehicle for a warranty claim. What do you give them?', options: [
      { text: 'The 17-character VIN', correct: true, why: 'Unique to that vehicle.' },
      { text: 'The unit number only', correct: false, why: 'Internal to your company.' },
      { text: 'The driver\'s name', correct: false, why: 'Drivers change trucks, so a name doesn\'t identify the vehicle.' },
      { text: 'The license plate only', correct: false, why: 'Plates can be moved or renewed; the VIN never changes.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A driver in T-220 pulling TR-718 reports a broken trailer door. Which unit gets the case?', o: ['TR-718', 'T-220', 'Both units', 'The driver'], a: 0, e: 'Open the case on the unit with the problem: the trailer, TR-718.' },
    { t: 'wwyd', q: 'A shop says a cheap part will take 3 days to arrive. What do you consider?', o: ['The cost of 3 days of downtime too', 'Only the part price, since it\'s cheap', 'Waiting, since cheap parts aren\'t urgent', 'Telling dispatch nothing until it arrives'], a: 0, e: 'Downtime often costs more than the part. Look for faster options and tell dispatch.' },
    { t: 'scenario', q: 'Which trailer type carries frozen food?', o: ['Reefer', 'Dry van', 'Flatbed', 'Tanker'], a: 0, e: 'A reefer is a refrigerated trailer.' }
  ],
  takeaways: ['Carriers earn when trucks run; downtime costs money.', 'Unit numbers name tractors and trailers; the VIN is unique.', 'Open the case on the unit that has the problem.'],
  tips: ['Always confirm both the tractor and trailer numbers on a call.', 'Learn your fleet\'s unit numbering pattern.'],
  mistakes: ['Opening a trailer problem on the tractor\'s case.', 'Judging urgency by the part price alone.']
});

/* ---------- Beginner: Who's Who ---------- */
deepen('beginner.m1.l2', {
  minutes: 17,
  body: [
    { h: 'A breakdown, around the loop' },
    { table: { head: ['Time', 'Who', 'What happens'], rows: [
      ['08:10', 'Driver → you', 'T-120 won\'t build air pressure'],
      ['08:15', 'You → dispatch', 'T-120 down near Abilene; load at risk; update by 09:00'],
      ['08:25', 'You → vendor', 'Mobile service booked, ETA 09:30'],
      ['10:15', 'Technician → you', 'Air compressor failed; 6 hours with part'],
      ['10:20', 'You → fleet manager', 'Estimate $2,150, over your limit: approval needed'],
      ['10:40', 'Parts → you', 'Compressor in stock at a dealer 20 miles away'],
      ['10:45', 'You → dispatch', 'Ready about 17:00; please re-power the load']
    ] } },
    { h: 'Who decides?' },
    { dialog: [
      ['Driver', 'It\'s the alternator, I know it.'],
      ['Dispatcher', 'Can\'t we just swap it?'],
      ['You', 'I\'ll have the technician test it. If it\'s the batteries, a swap won\'t fix it. I\'ll update you both after the test.']
    ] },
    `The technician decides what is wrong. You make sure they get the facts and everyone hears the result.`
  ],
  practiceTitle: 'Know who to call',
  practice: [
    { h: '1. Who does it?' },
    { exercise: { type: 'classify', prompt: 'Who does each?', categories: ['Driver', 'Dispatcher', 'Technician', 'Fleet manager'], items: [
      { text: 'Reports a defect after a pre-trip', answer: 'Driver', why: 'Eyes on the truck.' },
      { text: 'Reassigns a load to another truck', answer: 'Dispatcher', why: 'Dispatch plans loads and drivers, so moving a load is their call.' },
      { text: 'Decides what is mechanically wrong', answer: 'Technician', why: 'Only a qualified technician can diagnose; others report symptoms.' },
      { text: 'Approves a large repair', answer: 'Fleet manager', why: 'Big spend needs someone with budget authority to sign it off.' }
    ] } },
    { h: '2. What do they need?' },
    { exercise: { type: 'classify', prompt: 'What does each person most need from you?', categories: ['Dispatch', 'Shop', 'Parts'], items: [
      { text: 'When the truck can move again', answer: 'Dispatch', why: 'Dispatch needs the ready time to plan or move the load.' },
      { text: 'The driver\'s complaint in detail', answer: 'Shop', why: 'The shop diagnoses faster from exact symptoms than from a guess.' },
      { text: 'Unit, VIN and part needed', answer: 'Parts', why: 'Right part first time.' },
      { text: 'Updates when the ETA changes', answer: 'Dispatch', why: 'A changed ETA means dispatch may need to replan the load.' }
    ] } },
    { h: '3. Order the loop' },
    { exercise: { type: 'order', prompt: 'Put a typical breakdown loop in order.', items: ['Driver reports the problem', 'You open the case and tell dispatch', 'You book a vendor', 'Technician diagnoses', 'You get approval and update dispatch with the ETA'] } },
    { h: '4. The parts request' },
    { exercise: { type: 'choose', prompt: 'Which parts request gets the right part the first time?', options: [
      { text: '"Water pump for T-114, VIN 1XKYD49X8MJ441234, to Lone Star Dallas by 13:00"', correct: true, why: 'Unit, VIN, where and when.' },
      { text: '"Need a water pump ASAP"', correct: false, why: 'No unit or VIN, so the parts desk can\'t tell which pump fits.' },
      { text: '"Water pump for a Kenworth"', correct: false, why: 'One make has many engines and pumps; the VIN narrows it down.' },
      { text: '"Same pump as last time"', correct: false, why: 'Nobody knows which truck or order \'last time\' means.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Who knows part lead times and alternatives?', o: ['The parts department', 'The dispatcher on shift', 'The safety and compliance team', 'The driver who reported it'], a: 0, e: 'Parts sources, stocks and tracks parts.' }
  ],
  takeaways: ['You sit in the middle: driver, dispatch, shop, parts, managers.', 'Technicians decide what\'s wrong; managers approve large spend.', 'Give each person what they need: dispatch gets times, shops get details.'],
  tips: ['Keep a contact list for each department.', 'Include the VIN in every parts request.'],
  mistakes: ['Letting a driver or dispatcher decide the diagnosis.', 'Updating the customer before dispatch.']
});

/* ---------- Beginner: A Coordinator's Day ---------- */
deepen('beginner.m2.l1', {
  minutes: 17,
  body: [
    { h: 'The 07:00 fleet review' },
    { msg: { kind: 'note', title: 'Fleet review · 07:00', text: 'DOWN: T-108 at Lone Star (diag promised Mon, nothing since) · T-131 at mobile vendor, ETA 10:00\nALERTS: T-140 fault code overnight (coolant level) · T-152 DEF level low\nDVIRs: TR-610 brake light out · T-118 cracked mirror\nPM DUE: T-102, T-119 this week' } },
    { ol: ['Call Lone Star about T-108: it has had no next step since Monday.', 'Call T-140\'s driver about coolant before they leave.', 'Open cases for the DVIR defects.', 'Book PMs into home time with dispatch.'] },
    { h: 'Turning a vague report into a case' },
    { dialog: [
      ['Driver', 'Truck\'s acting weird.'],
      ['You', 'Okay. What does it do?'],
      ['Driver', 'Loses power going uphill.'],
      ['You', 'Any warning lights or messages?'],
      ['Driver', 'Yellow engine light.'],
      ['You', 'Where are you, and how many miles on the truck?'],
      ['Driver', 'I-10 east, mile 612. About 412,000 miles.']
    ] }
  ],
  practiceTitle: 'Run the morning',
  practice: [
    { h: '1. Where do requests come from?' },
    { exercise: { type: 'multi', prompt: 'Where can today\'s first case come from before anyone calls? Select all that apply.', options: [
      { text: 'Overnight telematics fault alerts', correct: true, why: 'Alerts arrive any time.' },
      { text: 'DVIRs from yesterday\'s post-trips', correct: true, why: 'Drivers write up defects after their shift; each one needs a case.' },
      { text: 'Open cases with no update', correct: true, why: 'Need a next step.' },
      { text: 'The weather forecast for next month', correct: false, why: 'A forecast isn\'t a defect or a repair, so it isn\'t a case.' },
      { text: 'Trucks that finished a PM yesterday with no findings', correct: false, why: 'A clean PM has nothing left to fix, so it doesn\'t open a case.' }
    ] } },
    { h: '2. Order the morning' },
    { exercise: { type: 'order', prompt: 'Put the 07:00 review in a sensible order.', items: ['Units that are down', 'Overnight fault alerts', 'New DVIR defects', 'PMs due this week'] } },
    { h: '3. Fill the case' },
    { exercise: { type: 'extract', sourceLabel: 'Driver says', source: 'T-140 here. Coolant light came on at 05:40. I\'m at the truck stop at exit 87 off I-65. Truck has 388,200 miles.', fields: [
      { label: 'Unit', accept: ['T-140', 't140', '140'] },
      { label: 'Complaint', accept: ['coolant light', 'coolant'] },
      { label: 'Mileage', accept: ['388200', '388,200'] }
    ] } },
    { h: '4. Owning it' },
    { exercise: { type: 'choose', prompt: 'You opened a case Monday. It\'s Wednesday and nothing has moved. Whose job was it to notice?', options: [
      { text: 'Yours: you own the case until it closes', correct: true, why: 'The case owner follows up; nobody else is watching it.' },
      { text: 'The shop\'s', correct: false, why: 'The shop works the repair, but the coordinator chases updates.' },
      { text: 'The driver\'s', correct: false, why: 'The driver reported it; following the case is your job.' },
      { text: 'Dispatch\'s', correct: false, why: 'Dispatch plans loads; the open case is yours to track.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'What goes in a new maintenance case?', o: ['Unit, complaint, location, mileage, time, urgency', 'Unit and the driver\'s phone number, nothing else', 'The vendor\'s invoice, payment terms and tax ID', 'The driver\'s opinion of how to fix the truck'], a: 0, e: 'Those fields let anyone pick up the case and act.' },
    { t: 'wwyd', q: 'A driver says "the truck\'s acting weird". You:', o: ['Ask what it does, lights, location, miles', 'Send it to the nearest shop right away', 'Tell them to call back when they know more', 'Open a case with "acting weird"'], a: 0, e: 'Structured questions turn a vague report into a clear complaint.' },
    { t: 'scenario', q: 'What are you measured on?', o: ['Return to service, and keeping people informed', 'How many calls you answer every single day', 'How low you keep each individual repair bill', 'How few new cases you open each week'], a: 0, e: 'Return to service, correctness and keeping everyone informed.' }
  ],
  takeaways: ['Start with a fleet review: down units, alerts, DVIRs, PMs.', 'Ask structured questions to build a clear case.', 'You own each case until it closes.'],
  tips: ['Give every open case a next step and a time.', 'Check overnight alerts before drivers leave.'],
  mistakes: ['Writing vague complaints like "acting weird".', 'Waiting for the shop to call you.']
});

/* ---------- Beginner: Follow-up and Downtime ---------- */
deepen('beginner.m2.l2', {
  minutes: 17,
  body: [
    { h: 'A case timeline' },
    { table: { head: ['Event', 'Time', 'Hours since down'], rows: [
      ['Lost power on the road (down)', '06:20', '0'],
      ['Towed in to shop', '09:00', '2.7'],
      ['Diagnosed', '11:30', '5.2'],
      ['Repaired and released', '17:10', '10.8']
    ] } },
    `Downtime starts when the unit went down (06:20), not when it reached the shop. This truck was down 10 hours 50 minutes.`,
    { h: 'A follow-up call' },
    { dialog: [
      ['You', 'Hi, it\'s the maintenance desk about T-131. You expected the diagnosis by 14:00. Any update?'],
      ['Service writer', 'Tech got pulled onto another job. He\'s on it now.'],
      ['You', 'Thanks. When can I expect it?'],
      ['Service writer', 'By 15:30.'],
      ['You', 'Great. I\'ll check back at 15:30 and let dispatch know.']
    ] },
    { msg: { kind: 'note', title: 'Case note', text: '14:50 called Lone Star (Jen) re T-131 diag: tech delayed, new ETA 15:30. Dispatch told 14:52. Next check 15:30.' } }
  ],
  practiceTitle: 'Keep it moving',
  practice: [
    { h: '1. Does or doesn\'t?' },
    { exercise: { type: 'classify', prompt: 'Does a coordinator do each?', categories: ['Does', 'Does not'], items: [
      { text: 'Route an estimate for approval', answer: 'Does', why: 'Sending estimates to the right approver is a core coordinator task.' },
      { text: 'Tell a technician how to repair the truck', answer: 'Does not', why: 'Technicians decide the repair; coordinators don\'t diagnose.' },
      { text: 'Track downtime', answer: 'Does', why: 'Knowing how long each unit is down is central to the job.' },
      { text: 'Approve spend over their limit', answer: 'Does not', why: 'Spend above your limit goes to someone with that authority.' },
      { text: 'Tell a driver to keep driving with a safety defect', answer: 'Does not', why: 'A safety defect means the truck stops until it is repaired.' }
    ] } },
    { h: '2. Downtime' },
    { exercise: { type: 'extract', sourceLabel: 'Case', source: 'T-126 broke down at 05:00. Towed in at 07:30. Released at 15:00.', fields: [
      { label: 'Downtime start', accept: ['05:00', '0500'] },
      { label: 'Hours down', accept: ['10'] }
    ] } },
    { h: '3. Close it?' },
    { exercise: { type: 'multi', prompt: 'Before closing a case, confirm: Select all that apply.', options: [
      { text: 'The repair is complete', correct: true, why: 'A case can\'t close while work is still open.' },
      { text: 'The driver has the unit', correct: true, why: 'The truck is only back in service once the driver has it.' },
      { text: 'The complaint is resolved', correct: true, why: 'Fixed what was reported.' },
      { text: 'The invoice is paid', correct: false, why: 'Billing can follow separately.' },
      { text: 'The shop has sent its estimate', correct: false, why: 'An estimate comes before the repair; it doesn\'t show the work is done.' }
    ] } },
    { h: '4. The shop\'s question' },
    { exercise: { type: 'choose', prompt: 'Shop: "Driver says it\'s the turbo. Want us to just replace it?" You:', options: [
      { text: '"Please diagnose first and send the estimate."', correct: true, why: 'A diagnosis shows the real cause before money goes on parts.' },
      { text: '"Yes, the driver knows the truck."', correct: false, why: 'Guess, not a diagnosis.' },
      { text: '"Replace it and anything else you find."', correct: false, why: 'That is a blank check with no estimate or approval.' },
      { text: '"Ask the dispatcher."', correct: false, why: 'Dispatch doesn\'t approve repairs; that is your procedure.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'A diagnosis promised by 14:00 hasn\'t come by 14:45. You:', o: ['Call the shop, get a new time, update dispatch', 'Wait, since the shop is busy and will call', 'Move the truck to another shop right away', 'Email the shop and wait until tomorrow morning'], a: 0, e: 'A polite, timely follow-up keeps the unit moving. Record it and tell dispatch.' },
    { t: 'scenario', q: 'Why is downtime one of the most watched fleet numbers?', o: ['A truck earns nothing while down', 'It sets the driver\'s pay rate for the week', 'FMCSA publishes it each month', 'It decides the fuel budget'], a: 0, e: 'Down trucks can\'t earn, and loads must be moved.' },
    { t: 'scenario', q: 'What should every open case have?', o: ['A next action and a follow-up time', 'A vendor invoice attached to the record', 'A manager\'s written approval to stay open', 'A photo of the problem from the driver'], a: 0, e: 'Never let a case sit without a next step.' }
  ],
  takeaways: ['Downtime starts when the unit goes down.', 'Every case has a follow-up time; follow up without being asked.', 'Diagnose first; never override safety or your authority.'],
  tips: ['Write who you spoke to and the new time in every note.', 'Tell dispatch each time an ETA changes.'],
  mistakes: ['Starting downtime at shop arrival.', 'Letting a shop replace parts on a guess.']
});

/* ---------- Beginner: Powertrain Basics ---------- */
deepen('beginner.m3.l1', {
  minutes: 17,
  body: [
    { h: 'Symptom to system' },
    { table: { head: ['Driver says', 'Likely system', 'Ask next'], rows: [
      ['"Sweet smell, temperature climbing, steam"', 'Cooling', 'Pull over safely and shut down? Coolant level?'],
      ['"Won\'t go over 5 mph, DEF message"', 'Aftertreatment (SCR/DEF)', 'DEF level? Any other lights? Exact message?'],
      ['"Clunk on take-off behind the transmission"', 'Driveshaft / U-joint', 'Vibration? Leaks? Any noise when turning?'],
      ['"Hard to start, loses power, just fueled"', 'Fuel', 'Where fueled? Water in fuel light?'],
      ['"Stuck in gear, warning on dash"', 'Transmission', 'Exact message? Can it shift into neutral?']
    ] } },
    { callout: { kind: 'safety', title: 'Overheating', text: 'If the temperature is climbing and there is steam, the driver should pull over safely and shut down. Driving on can badly damage the engine.' } },
    { h: 'Understanding the technician' },
    { dialog: [
      ['Technician', 'DPF differential pressure is high. It couldn\'t complete a regen.'],
      ['You', 'So the filter is clogged with soot and couldn\'t burn it off?'],
      ['Technician', 'Right. We\'ll try a parked regen first. If that fails, the filter needs cleaning.'],
      ['You', 'How long for each option?']
    ] }
  ],
  practiceTitle: 'Name the system',
  practice: [
    { h: '1. Which system?' },
    { exercise: { type: 'classify', prompt: 'Which system is each part in?', categories: ['Cooling', 'Fuel', 'Aftertreatment', 'Drivetrain'], items: [
      { text: 'Water pump', answer: 'Cooling', why: 'The water pump moves coolant through the engine and radiator.' },
      { text: 'Injectors', answer: 'Fuel', why: 'Injectors spray fuel into the cylinders.' },
      { text: 'DPF', answer: 'Aftertreatment', why: 'The diesel particulate filter traps soot in the exhaust.' },
      { text: 'Differential', answer: 'Drivetrain', why: 'Lets wheels turn at different speeds.' },
      { text: 'DEF tank', answer: 'Aftertreatment', why: 'DEF feeds the SCR, which cleans the exhaust.' }
    ] } },
    { h: '2. Symptoms' },
    { exercise: { type: 'classify', prompt: 'Which system does each symptom point to?', categories: ['Cooling', 'Aftertreatment', 'Transmission'], items: [
      { text: 'Temperature gauge climbing', answer: 'Cooling', why: 'A rising temperature points to the cooling system.' },
      { text: 'Derate with a DEF message', answer: 'Aftertreatment', why: 'DEF and SCR faults cut power to protect emissions.' },
      { text: 'Won\'t shift out of 3rd', answer: 'Transmission', why: 'Gear selection problems sit in the transmission.' },
      { text: 'Regen won\'t complete', answer: 'Aftertreatment', why: 'A regen burns soot in the DPF, part of aftertreatment.' }
    ] } },
    { h: '3. Ask the right questions' },
    { exercise: { type: 'multi', prompt: 'Driver: "Truck won\'t go over 5 mph, DEF message." What do you ask? Select all that apply.', options: [
      { text: 'What is the DEF level?', correct: true, why: 'Low DEF causes derates.' },
      { text: 'What exactly does the message say?', correct: true, why: 'The exact wording helps the technician find the fault.' },
      { text: 'Any other warning lights?', correct: true, why: 'Other lamps give more clues to the cause.' },
      { text: 'What did you have for lunch?', correct: false, why: 'It has nothing to do with the fault.' },
      { text: 'Can you clear it by turning the key off and on?', correct: false, why: 'Clearing the message hides the fault; the derate comes back if the cause stays.' }
    ] } },
    { h: '4. Safe first' },
    { exercise: { type: 'choose', prompt: 'Driver: "Steam from the hood and the temperature is in the red." First?', options: [
      { text: 'Pull over safely and shut down', correct: true, why: 'Protects the driver and engine.' },
      { text: 'Keep driving to the next exit 20 miles on', correct: false, why: 'Running an overheating engine for 20 miles can destroy it.' },
      { text: 'Add water while the engine is hot', correct: false, why: 'A hot cooling system is under pressure and can scald.' },
      { text: 'Turn up the AC to cool it', correct: false, why: 'The AC cools the cab, not the engine; it adds load.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'What does a DPF do?', o: ['Traps soot from the exhaust', 'Cools the engine coolant', 'Filters fuel before injection', 'Shifts the transmission'], a: 0, e: 'The diesel particulate filter traps soot and burns it off in regens.' },
    { t: 'wwyd', q: 'A technician uses a term you don\'t know. You:', o: ['Ask them to explain in plain words', 'Nod along and look it up after the call', 'Guess the meaning and tell dispatch', 'Ask the driver what the word means'], a: 0, e: 'You need to understand to update others correctly. Asking is part of the job.' },
    { t: 'scenario', q: 'Faults in which system commonly cause engine derates?', o: ['Exhaust aftertreatment', 'Cab heating and air', 'Trailer marker lights', 'Fifth wheel coupling'], a: 0, e: 'DPF, SCR/DEF and EGR faults commonly cause derates.' }
  ],
  takeaways: ['Know the systems: engine, transmission, drivetrain, cooling, fuel, aftertreatment.', 'Match symptoms to systems to ask good questions.', 'Overheating: pull over and shut down.'],
  tips: ['Keep a symptom-to-system cheat sheet.', 'Ask technicians for time estimates for each option.'],
  mistakes: ['Pretending to understand a technician.', 'Letting a driver drive on while overheating.']
});

/* ---------- Beginner: Loads and Weights ---------- */
deepen('beginner.m1.l3', {
  minutes: 17,
  body: [
    { h: 'Reading a scale ticket' },
    { table: { head: ['Axle group', 'Weight', 'Federal Interstate limit', 'OK?'], rows: [
      ['Steer', '11,800 lb', '(set by tire and axle ratings; states vary)', 'Check ratings'],
      ['Drive tandem', '35,200 lb', '34,000 lb', 'Over by 1,200'],
      ['Trailer tandem', '32,400 lb', '34,000 lb', 'OK'],
      ['Gross', '79,400 lb', '80,000 lb', 'OK']
    ] } },
    `The gross is legal, but the drive tandem is over. The fix is usually sliding the trailer tandem or the fifth wheel to move weight, not unloading. Gross alone doesn\'t tell you a truck is legal.`,
    { h: 'Load type changes the urgency' },
    { dialog: [
      ['Dispatcher', 'TR-410 broke down between terminals. It\'s the 22:00 linehaul.'],
      ['You', 'LTL, so dozens of shipments are on it and it\'ll miss its departure. I\'ll get the nearest mobile service and ask if we can swap tractors.'],
      ['Dispatcher', 'And T-205 with the dropped trailer at the DC?'],
      ['You', 'Drop and hook: the trailer\'s already at the customer, so that one can wait for the morning.']
    ] }
  ],
  practiceTitle: 'Read the load',
  practice: [
    { h: '1. FTL, LTL or partial?' },
    { exercise: { type: 'classify', prompt: 'Which load type is each?', categories: ['FTL', 'LTL', 'Partial'], items: [
      { text: 'One shipper fills the trailer, direct to one receiver', answer: 'FTL', why: 'One shipper\'s freight fills the trailer: a full truckload.' },
      { text: 'Freight from 30 shippers moving through terminals', answer: 'LTL', why: 'Many small shipments share trailers and pass through terminals: LTL.' },
      { text: 'Two large shipments sharing a trailer, few stops', answer: 'Partial', why: 'A few big shipments share space without terminal handling: a partial.' }
    ] } },
    { h: '2. Legal?' },
    { exercise: { type: 'classify', prompt: 'On the Interstate, is each axle group within the federal limit?', categories: ['Within limit', 'Over'], items: [
      { text: 'Tandem at 33,600 lb', answer: 'Within limit', why: 'Below the 34,000 lb federal tandem limit.' },
      { text: 'Tandem at 34,800 lb', answer: 'Over', why: 'Above the 34,000 lb federal tandem limit.' },
      { text: 'Gross at 80,400 lb', answer: 'Over', why: 'Above the 80,000 lb federal gross limit on the Interstate.' },
      { text: 'Single axle at 19,500 lb', answer: 'Within limit', why: 'Below the 20,000 lb federal single-axle limit.' }
    ] } },
    { h: '3. Which first?' },
    { exercise: { type: 'order', prompt: 'Three tractors lose an alternator the same morning. Rank who needs a mobile tech first.', items: ['Loaded reefer with produce, delivery in 4 hours', 'LTL linehaul due to depart tonight at 22:00', 'Empty truck heading to a drop-and-hook pickup tomorrow'] } },
    { h: '4. Drop and hook' },
    { exercise: { type: 'choose', prompt: 'A customer switches from live loading to drop and hook. What does maintenance plan for?', options: [
      { text: 'More trailers in the pool, with PMs and checks', correct: true, why: 'Trailers sit at customers.' },
      { text: 'Fewer trailers overall', correct: false, why: 'Drop and hook usually needs more trailers, since some wait at customers.' },
      { text: 'Longer driver waits at docks', correct: false, why: 'Drop and hook cuts waits.' },
      { text: 'Nothing changes', correct: false, why: 'More trailers sit at customers, so the pool and its PMs change.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'An LTL linehaul trailer breaks down. Why is it urgent?', o: ['Many shipments miss their schedule', 'LTL freight is usually hazmat freight', 'LTL trailers can\'t legally be towed', 'The driver is paid by the hour'], a: 0, e: 'A late linehaul can miss its departure and delay every shipment on it.' },
    { t: 'scenario', q: 'What is the federal Interstate limit for a tandem axle group?', o: ['34,000 lb', '20,000 lb', '40,000 lb', '80,000 lb'], a: 0, e: '34,000 lb tandem, 20,000 lb single, 80,000 lb gross, on the Interstate.' }
  ],
  takeaways: ['FTL, LTL and partial affect how many customers a breakdown hits.', 'Drop and hook needs a bigger trailer pool.', 'Check each axle group, not just gross.'],
  tips: ['Ask "loaded or empty, and what?" on every breakdown call.', 'Ask for axle weights, not only gross.'],
  mistakes: ['Assuming legal gross means legal axles.', 'Treating an LTL linehaul like a single delivery.']
});

/* ---------- Beginner: Brakes, Tires and Trailer Parts ---------- */
deepen('beginner.m3.l2', {
  minutes: 17,
  body: [
    { h: 'A low-air call' },
    { dialog: [
      ['Driver', 'Low-air buzzer\'s going and the gauge drops when I brake.'],
      ['You', 'Find the first safe place to pull off and stop now. Are you able to?'],
      ['Driver', 'Shoulder, half a mile ahead.'],
      ['You', 'Okay. Set the parking brake, flashers on, triangles out. I\'ll get a mobile tech. Can you hear a leak anywhere?'],
      ['Driver', 'Hissing near the rear drive axle.']
    ] },
    `Low air is a stop-now call: if pressure falls far enough the spring brakes apply on their own, maybe in traffic.`,
    { h: 'Stop now or plan it?' },
    { compare: {
      yes: { title: 'Stop safely now', items: ['Low-air warning, gauge falling', 'Brakes pull hard or won\'t release', 'Loose steering, wheel wandering', 'Damaged kingpin or fifth wheel'] },
      no: { title: 'Plan a repair soon', items: ['Marker light out (fix before the next trip)', 'Small cab trim damage', 'Mudflap missing', 'Seat adjuster stiff'] }
    } }
  ],
  practiceTitle: 'Know the parts',
  practice: [
    { h: '1. Which part?' },
    { exercise: { type: 'classify', prompt: 'Which system is each part in?', categories: ['Brakes', 'Steering', 'Coupling', 'Trailer'], items: [
      { text: 'Slack adjuster', answer: 'Brakes', why: 'Keeps drum brakes adjusted.' },
      { text: 'Tie rod', answer: 'Steering', why: 'Connects the steer wheels.' },
      { text: 'Fifth wheel', answer: 'Coupling', why: 'On the tractor; holds the kingpin.' },
      { text: 'Landing gear', answer: 'Trailer', why: 'Supports the trailer when dropped.' },
      { text: 'Brake chamber', answer: 'Brakes', why: 'Turns air into braking force.' }
    ] } },
    { h: '2. Urgency' },
    { exercise: { type: 'classify', prompt: 'Sort each complaint.', categories: ['Stop now', 'Plan soon'], items: [
      { text: 'Gauge drops each time the driver brakes', answer: 'Stop now', why: 'Falling air with each brake use means a leak in the brake system.' },
      { text: 'Extra play in the steering wheel', answer: 'Stop now', why: 'Loose steering can mean losing control; stop and inspect.' },
      { text: 'Cracked mirror housing, mirror still usable', answer: 'Plan soon', why: 'The driver can still see, so it can wait for a planned repair.' },
      { text: 'Brakes won\'t release on one axle', answer: 'Stop now', why: 'Dragging brakes overheat and can catch fire.' }
    ] } },
    { h: '3. Drum or disc?' },
    { exercise: { type: 'choose', prompt: 'A shop quotes "pads and rotors" for a trailer you thought had drum brakes. You:', options: [
      { text: 'Confirm the brake type before approving', correct: true, why: 'Disc and drum brakes use different parts; check before paying.' },
      { text: 'Approve; pads and shoes are the same', correct: false, why: 'Pads are for disc brakes and shoes for drums; they aren\'t the same.' },
      { text: 'Order shoes as well, to be safe', correct: false, why: 'Ordering both wastes money; confirm the brake type first.' },
      { text: 'Ask the driver to check', correct: false, why: 'The shop can confirm.' }
    ] } },
    { h: '4. The damaged pin' },
    { exercise: { type: 'choose', prompt: '"The trailer won\'t couple; the pin under its nose is damaged." Which unit gets the case?', options: [
      { text: 'The trailer: the kingpin is on the trailer', correct: true, why: 'Kingpin is trailer equipment.' },
      { text: 'The tractor: it does the coupling', correct: false, why: 'The fifth wheel is on the tractor, the pin isn\'t.' },
      { text: 'Both units', correct: false, why: 'Problem is on the trailer.' },
      { text: 'The yard', correct: false, why: 'The yard is a place; the case belongs to the damaged equipment.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Why are low-air warnings a stop-now call?', o: ['Spring brakes can apply on their own', 'The air conditioning will stop working', 'The engine will shut off at once', 'The ELD will stop recording'], a: 0, e: 'If pressure drops too low, spring brakes apply, possibly in traffic.' },
    { t: 'scenario', q: 'What does ABS prevent?', o: ['Wheel lock-up in hard braking', 'Air leaks at the chambers', 'Brakes drifting out of adjustment', 'Tire blowouts at speed'], a: 0, e: 'ABS prevents wheels locking under hard braking.' }
  ],
  takeaways: ['Air brakes: low air means stop now.', 'Brakes, steering and coupling defects are safety-critical.', 'Confirm drum or disc before approving brake parts.'],
  tips: ['Ask where the driver hears a leak.', 'Open coupling problems on the unit that has the damaged part.'],
  mistakes: ['Letting a truck with steering play keep running.', 'Assuming every trailer has drum brakes.']
});

/* ---------- Beginner: Gauges and Warning Lamps ---------- */
deepen('beginner.m3.l3', {
  minutes: 17,
  body: [
    { h: 'Three calls, three colors' },
    { table: { head: ['Call', 'Color', 'Your response'], rows: [
      ['"HEST lamp on, idling, no other lamps, power normal"', 'Info', 'Normal during regen; make sure nothing flammable is near the exhaust'],
      ['"Amber check engine, power is fine"', 'Amber', 'Note the message; book a diagnosis soon; call back if anything changes'],
      ['"Amber lamp and the truck won\'t pull over 45"', 'Amber + power loss', 'Get to a safe place; arrange prompt diagnosis'],
      ['"Red STOP ENGINE, oil pressure falling"', 'Red', 'Stop safely now and shut down; tow if needed']
    ] } },
    { h: 'Even if the shop is close' },
    { dialog: [
      ['Driver', 'Red stop engine light, oil pressure dropping. The shop is 8 miles ahead, I can make it.'],
      ['You', 'Please pull over safely now and shut it down. Eight miles with low oil pressure can destroy the engine. I\'ll arrange a tow to the shop.'],
      ['Driver', 'Okay, pulling onto the shoulder.']
    ] }
  ],
  practiceTitle: 'Read the dash',
  practice: [
    { h: '1. What does the color mean?' },
    { exercise: { type: 'classify', prompt: 'Sort each lamp.', categories: ['Information', 'Attention soon', 'Stop safely'], items: [
      { text: 'Green cruise control lamp', answer: 'Information', why: 'Green lamps only show a system is switched on.' },
      { text: 'Amber check engine, power normal', answer: 'Attention soon', why: 'Amber means book a diagnosis soon; the truck still runs normally.' },
      { text: 'Red STOP ENGINE', answer: 'Stop safely', why: 'Red means stop safely now to avoid damage or danger.' },
      { text: 'Low-air warning', answer: 'Stop safely', why: 'Low air affects the brakes, so the truck must stop safely.' }
    ] } },
    { h: '2. Ask about any lamp' },
    { exercise: { type: 'multi', prompt: 'What do you ask about any warning? Select all that apply.', options: [
      { text: 'What exactly does it say, and what color?', correct: true, why: 'Symbols vary by make; the words and color tell you how urgent it is.' },
      { text: 'Is the reading steady, climbing or falling?', correct: true, why: 'A falling or climbing reading is more urgent than a steady one.' },
      { text: 'Did anything else change: power, noise, smoke?', correct: true, why: 'Other changes help the technician narrow down the cause.' },
      { text: 'Has it happened before?', correct: true, why: 'A repeat problem means the last repair may have missed the cause.' },
      { text: 'Can you cover it with tape?', correct: false, why: 'Hiding a warning hides the fault; it doesn\'t fix it.' },
      { text: 'Which shop would you like to use?', correct: false, why: 'Shop choice comes later; first describe the warning itself.' }
    ] } },
    { h: '3. Two gauges' },
    { exercise: { type: 'choose', prompt: '"One air gauge reads normal, the other keeps dropping." What does it tell you?', options: [
      { text: 'One air system is leaking: stop safely', correct: true, why: 'Air loss in one circuit.' },
      { text: 'The gauge is broken; carry on', correct: false, why: 'Assuming a broken gauge can leave a real air leak on the road.' },
      { text: 'Normal: the gauges always differ', correct: false, why: 'Not a falling reading.' },
      { text: 'Fuel is low', correct: false, why: 'Air gauges read brake air pressure, not fuel.' }
    ] } },
    { h: '4. HEST' },
    { exercise: { type: 'choose', prompt: 'Driver idling at a truck stop: "HEST lamp on. No other lamps, power normal." Best response?', options: [
      { text: 'Normal during regen; keep the exhaust area clear', correct: true, why: 'High exhaust temperature during regen.' },
      { text: 'Shut down at once and call a tow', correct: false, why: 'Not a fault by itself.' },
      { text: 'Book an engine replacement', correct: false, why: 'A HEST lamp alone during regen isn\'t a fault.' },
      { text: 'Pour water on the exhaust', correct: false, why: 'Cold water on a hot exhaust can crack parts and burn the driver.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'What is the most reliable first clue from a warning lamp?', o: ['Its color', 'Its shape', 'Its brightness', 'Its position'], a: 0, e: 'Symbols vary by maker; color is the most reliable first clue. Then ask the exact message.' },
    { t: 'scenario', q: 'An amber lamp plus power loss usually means:', o: ['A derate: get safe, diagnose promptly', 'A regen in progress, so keep driving on', 'A low-fuel warning from the fuel sensor', 'The ELD needs a restart to clear the lamp'], a: 0, e: 'Amber with power loss is likely a derate.' }
  ],
  takeaways: ['Green/blue info, amber soon, red stop safely.', 'Oil pressure, temperature and air come first.', 'Always ask the exact message and whether it is changing.'],
  tips: ['Ask the driver to read the message word for word.', 'Ask for a photo of the dash when unsure.'],
  mistakes: ['Letting a truck drive on with falling oil pressure.', 'Treating a HEST lamp as a breakdown.']
});

/* ---------- Beginner: Equipment Types ---------- */
deepen('beginner.m3.l4', {
  minutes: 17,
  body: [
    { h: 'Matching the vendor to the equipment' },
    { table: { head: ['Equipment', 'Example problem', 'Vendor to ask for'], rows: [
      ['Reefer trailer', 'Unit won\'t hold set point', 'Reefer (refrigeration) service, not a truck shop'],
      ['Straight truck with liftgate', 'Liftgate won\'t lower', 'Liftgate-capable shop or mobile'],
      ['Day cab, local work', 'Clutch slipping', 'Truck shop; heavy stop-start wear'],
      ['Flatbed / step deck', 'Broken deck board', 'Trailer shop'],
      ['Yard tractor', 'Hydraulic fifth wheel won\'t lift', 'Yard equipment service']
    ] } },
    { h: 'Hours, not miles' },
    { dialog: [
      ['Technician', 'Reefer on TR-612 is at 3,100 hours. PM is every 3,000 hours.'],
      ['You', 'And the trailer itself is at 41,000 miles since its last PM, with a 50,000-mile interval.'],
      ['Technician', 'Right, the refrigeration unit runs on hours. It\'s due now even though the trailer isn\'t.']
    ] }
  ],
  practiceTitle: 'Name the equipment',
  practice: [
    { h: '1. Day cab or sleeper?' },
    { exercise: { type: 'classify', prompt: 'Which power unit fits each job?', categories: ['Day cab', 'Sleeper', 'Straight truck', 'Yard tractor'], items: [
      { text: 'Five-day run from Texas to Oregon', answer: 'Sleeper', why: 'Driver sleeps on the road.' },
      { text: 'Local deliveries with a box body and liftgate', answer: 'Straight truck', why: 'Body on one chassis.' },
      { text: 'Moving trailers around a warehouse yard', answer: 'Yard tractor', why: 'A yard tractor (spotter) moves trailers short distances in a yard.' },
      { text: 'Regional runs, home every night', answer: 'Day cab', why: 'No nights on the road means no sleeper is needed.' }
    ] } },
    { h: '2. Which trailer?' },
    { exercise: { type: 'classify', prompt: 'Which trailer fits each load?', categories: ['Flatbed', 'Step deck', 'Reefer', 'Dry van'], items: [
      { text: 'Machinery too tall for a flatbed under the height limit', answer: 'Step deck', why: 'The step deck\'s lower deck keeps tall loads under the height limit.' },
      { text: 'Lumber, loaded from the side', answer: 'Flatbed', why: 'An open flatbed deck lets a forklift load from the side.' },
      { text: 'Ice cream', answer: 'Reefer', why: 'Frozen freight needs a refrigerated trailer.' },
      { text: 'Boxed electronics', answer: 'Dry van', why: 'Valuable boxed goods need an enclosed trailer, no cooling.' }
    ] } },
    { h: '3. Traction' },
    { exercise: { type: 'choose', prompt: 'A 6x2 tractor spins its wheels on an icy ramp. Most likely reason?', options: [
      { text: 'Only one drive axle is powered', correct: true, why: 'Less traction than a 6x4.' },
      { text: 'The trailer brakes are off', correct: false, why: 'Not a traction cause.' },
      { text: 'Wrong fuel', correct: false, why: 'Fuel doesn\'t change how many axles drive the wheels.' },
      { text: 'Reefer is running', correct: false, why: 'The reefer cools the trailer; it doesn\'t affect traction.' }
    ] } },
    { h: '4. Which reading?' },
    { exercise: { type: 'choose', prompt: 'Reefer trailer: 41,000 miles since PM; refrigeration unit 3,100 hours (interval 3,000). Which drives the reefer PM?', options: [
      { text: 'Engine hours on the refrigeration unit', correct: true, why: 'Reefer units run on hours.' },
      { text: 'Trailer miles', correct: false, why: 'Trailer PM is separate.' },
      { text: 'Calendar days only', correct: false, why: 'Reefer units are serviced by engine hours, which are already past due.' },
      { text: 'The driver\'s opinion', correct: false, why: 'Use the hour meter reading, not a feeling.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A reefer won\'t hold temperature. Who do you call?', o: ['A refrigeration service vendor', 'A tire service vendor nearby', 'A general truck and body shop', 'A towing company to the yard first'], a: 0, e: 'Reefer units need refrigeration specialists.' },
    { t: 'scenario', q: 'What license does a straight truck of 26,001 lb GVWR or more need?', o: ['Class B CDL', 'Class A CDL', 'No CDL', 'Class C CDL'], a: 0, e: 'A straight truck with GVWR of 26,001 lb or more needs a Class B CDL.' },
    { t: 'wwyd', q: 'A shop asks "is it a 6x4 or 6x2?" and you don\'t know. You:', o: ['Check the unit record or ask the driver', 'Guess 6x4, since most trucks are', 'Tell the shop it doesn\'t really matter', 'Ask the dispatcher on shift to decide'], a: 0, e: 'Axle configuration affects parts and traction. Check the record.' }
  ],
  takeaways: ['Day cab, sleeper, straight truck and yard tractor do different work.', 'Trailer type sets the vendor: reefer, flatbed, van.', 'Reefer units run on engine hours.'],
  tips: ['Keep equipment type in every case note.', 'Track reefer hours separately from trailer miles.'],
  mistakes: ['Sending a truck shop to fix a reefer unit.', 'Using trailer miles for reefer PMs.']
});

/* ---------- Beginner: Tires ---------- */
deepen('beginner.m3.l5', {
  minutes: 17,
  body: [
    { h: 'A tire call done right' },
    { dialog: [
      ['Driver', 'Flat tire on the tractor\'s rear.'],
      ['You', 'Which axle, the front drive or rear drive? Which side, inside or outside?'],
      ['Driver', 'Rear drive, passenger side, outside.'],
      ['You', 'Can you read the size on the sidewall?'],
      ['Driver', '11R22.5.'],
      ['You', 'Got it: drive tire, rear drive axle, passenger side, outside dual, 11R22.5. I\'ll send a road service truck.']
    ] },
    { h: 'Reading a sidewall' },
    { table: { head: ['Marking', 'Means'], rows: [
      ['11R22.5', '11 in wide, radial, fits a 22.5 in wheel'],
      ['445/50R22.5', 'Wide-base single: 445 mm wide, 50% profile, 22.5 in wheel'],
      ['Load range H', 'How much load the tire can carry'],
      ['Tread depth 3/32', 'Legal on drive or trailer (2/32 min), not on steer (4/32 min)']
    ] } }
  ],
  practiceTitle: 'Get the right tire',
  practice: [
    { h: '1. Legal tread?' },
    { exercise: { type: 'classify', prompt: 'Is each tire at or above the U.S. minimum?', categories: ['Legal', 'Below minimum'], items: [
      { text: 'Steer at 5/32', answer: 'Legal', why: 'Above the 4/32 steer minimum.' },
      { text: 'Steer at 3/32', answer: 'Below minimum', why: 'Below the 4/32 steer minimum, so it must be replaced.' },
      { text: 'Drive at 2/32', answer: 'Legal', why: 'Exactly at the 2/32 minimum for drive tires, so still legal.' },
      { text: 'Trailer at 1/32', answer: 'Below minimum', why: 'Below the 2/32 minimum for trailer tires.' }
    ] } },
    { h: '2. Which position?' },
    { exercise: { type: 'classify', prompt: 'Which position does each tread suggest?', categories: ['Steer', 'Drive', 'Trailer'], items: [
      { text: 'Deep blocky lugs, on the tractor\'s rear axles', answer: 'Drive', why: 'Deep lugs give the traction drive tires need.' },
      { text: 'Rib tread, front axle of the tractor', answer: 'Steer', why: 'Rib tread steers smoothly, which suits the steer axle.' },
      { text: 'Rib tread, free-rolling axle at the back of the trailer', answer: 'Trailer', why: 'Trailer tires only carry load, so a rib tread is enough.' }
    ] } },
    { h: '3. Record it' },
    { exercise: { type: 'extract', sourceLabel: 'Driver says', source: 'Trailer TR-532, rear axle, driver side, inside dual is flat. Size says 295/75R22.5.', fields: [
      { label: 'Unit', accept: ['TR-532', 'tr532', '532'] },
      { label: 'Axle (front or rear)', accept: ['rear'] },
      { label: 'Side (driver or passenger)', accept: ['driver', 'left'] },
      { label: 'Inside or outside dual', accept: ['inside', 'inner'] },
      { label: 'Size', accept: ['295/75R22.5', '295/75r22.5'] }
    ] } },
    { h: '4. Wrong tire' },
    { exercise: { type: 'choose', prompt: 'A vendor arrives with an 11R22.5 for a trailer running 445/50R22.5. What went wrong?', options: [
      { text: 'The size wasn\'t confirmed: it\'s a wide-base single', correct: true, why: 'Different tire and wheel.' },
      { text: 'Nothing; the sizes are interchangeable', correct: false, why: 'A wide-base single and a dual tire need different wheels.' },
      { text: 'The vendor should carry every size', correct: false, why: 'No vendor carries everything; give the exact size when ordering.' },
      { text: 'The trailer has the wrong tires', correct: false, why: 'The order was wrong.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'What is the U.S. minimum tread depth on a steer tire?', o: ['4/32 in', '2/32 in', '6/32 in', '1/32 in'], a: 0, e: 'Steer tires need 4/32 in; drive and trailer tires need 2/32 in.' },
    { t: 'scenario', q: 'Regrooved tires are banned on which wheels of heavy trucks and tractors?', o: ['The front (steer) wheels', 'The trailer axle wheels', 'The rear drive axle wheels', 'The inside dual wheels'], a: 0, e: '393.75: regrooved tires aren\'t allowed on the front wheels of heavy trucks and tractors.' },
    { t: 'wwyd', q: 'A driver can\'t read the tire size at night. You:', o: ['Check the unit record for the size', 'Send the most common size', 'Wait until morning to send help', 'Ask the vendor to guess'], a: 0, e: 'Unit records often list tire sizes. Confirm before sending.' }
  ],
  takeaways: ['Steer 4/32, drive and trailer 2/32 minimum.', 'Record position: axle, side, inside or outside.', 'Confirm the size before the vendor leaves.'],
  tips: ['Keep tire sizes in each unit record.', 'Ask for a sidewall photo.'],
  mistakes: ['Not confirming wide-base vs dual sizes.', 'Writing "rear tire" without the axle and side.']
});

/* ---------- Beginner: The Seven Questions ---------- */
deepen('beginner.m4.l1', {
  minutes: 17,
  body: [
    { h: 'From "weird noise" to a clear complaint' },
    { dialog: [
      ['Driver', 'Truck\'s making a grinding noise.'],
      ['You', 'Are you safe, and can you steer and stop normally?'],
      ['Driver', 'Yeah, I\'m parked at a fuel stop.'],
      ['You', 'Where does the noise come from?'],
      ['Driver', 'Front, driver side, I think.'],
      ['You', 'When does it happen?'],
      ['Driver', 'Only when I brake. Started this morning, getting louder.'],
      ['You', 'Any lights on the dash?'],
      ['Driver', 'No. I think the pads are gone.']
    ] },
    { msg: { kind: 'good', title: 'Complaint sent to the shop', text: 'T-144: grinding noise from front left (steer axle, driver side) when braking only. Started this morning, getting louder. No warning lamps. Driver thinks brake pads are worn (driver\'s opinion).' } },
    { msg: { kind: 'bad', title: 'Complaint sent to the shop', text: 'T-144 needs new brake pads.' } },
    `The good version describes symptoms and labels the guess as the driver\'s opinion. The shop diagnoses.`
  ],
  practiceTitle: 'Ask the seven',
  practice: [
    { h: '1. Which question?' },
    { exercise: { type: 'classify', prompt: 'Which of the seven questions does each answer?', categories: ['What happened', 'When', 'Where', 'Getting worse'], items: [
      { text: '"Grinding noise when I brake"', answer: 'What happened', why: 'It says what the driver noticed: the symptom.' },
      { text: '"Started after I fueled this morning"', answer: 'When', why: 'It says when the problem began.' },
      { text: '"Front, driver side"', answer: 'Where', why: 'Location on the truck.' },
      { text: '"Louder every mile"', answer: 'Getting worse', why: 'It says the problem is getting worse.' }
    ] } },
    { h: '2. Fact or guess?' },
    { exercise: { type: 'classify', prompt: 'Sort each statement.', categories: ['Fact (symptom)', 'Guess (opinion)'], items: [
      { text: '"I hear hissing near the rear axle"', answer: 'Fact (symptom)', why: 'The driver heard it: a fact you can pass on.' },
      { text: '"It\'s probably the turbo"', answer: 'Guess (opinion)', why: 'Nobody has tested it yet, so it is a guess.' },
      { text: '"Amber light says Check Engine"', answer: 'Fact (symptom)', why: 'The driver can see the lamp: a fact.' },
      { text: '"Must be bad fuel"', answer: 'Guess (opinion)', why: 'A guess about the cause, not something observed.' }
    ] } },
    { h: '3. Safety first' },
    { exercise: { type: 'choose', prompt: 'Which of the seven questions can change everything in one answer?', options: [
      { text: 'Is the vehicle safe?', correct: true, why: 'If not, stop now.' },
      { text: 'When did it start?', correct: false, why: 'Timing helps the diagnosis but doesn\'t stop the truck by itself.' },
      { text: 'Is performance affected?', correct: false, why: 'Helpful, but safety decides whether the truck moves.' },
      { text: 'Where is it?', correct: false, why: 'Location helps, but an unsafe truck stops wherever it is.' }
    ] } },
    { h: '4. Write it' },
    { exercise: { type: 'choose', prompt: 'Which description should you send the shop?', options: [
      { text: '"Vibration in steering wheel above 55 mph since hitting a pothole 1 h ago; no lamps"', correct: true, why: 'Symptom, when, where, lamps.' },
      { text: '"Needs alignment"', correct: false, why: 'A guess, no symptoms.' },
      { text: '"Driver says it feels bad"', correct: false, why: 'No symptom, place or time for the shop to work with.' },
      { text: '"Same issue as last month"', correct: false, why: 'The shop may not have last month\'s notes; describe it again.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Why ask whether a problem is getting worse?', o: ['It changes the urgency', 'It sets the repair price', 'It decides the vendor\'s pay', 'It is needed for the ELD'], a: 0, e: 'A worsening problem may need help now rather than later.' }
  ],
  takeaways: ['What, when, where, worse, safe, lights, performance.', 'Facts as the complaint; guesses labelled as opinion.', 'Safety answers can change urgency at once.'],
  tips: ['Write while the driver talks.', 'Read the complaint back before you send it.'],
  mistakes: ['Sending the driver\'s guess as the complaint.', 'Skipping the safety question.']
});

/* ---------- Beginner: Real Calls ---------- */
deepen('beginner.m4.l2', {
  minutes: 18,
  body: [
    { h: 'When an answer changes everything' },
    { dialog: [
      ['Driver', 'Got a hissing sound near the drive axles. I\'m at Plains Fuel Center, I-40 exit 76.'],
      ['You', 'Okay. Unit number?'],
      ['Driver', 'T-127.'],
      ['You', 'Any warning lights or buzzer?'],
      ['Driver', 'Hang on... there\'s smoke coming from the wheel now.'],
      ['You', 'Get away from the truck and keep others back. If there\'s any flame, call 911. I\'m calling for help now.']
    ] },
    `Smoke from a wheel can mean a dragging brake or a hot hub, with fire risk. One answer turned a routine leak call into an emergency.`,
    { h: 'Building the case log' },
    { table: { head: ['Field', 'Call 1 (vibration)', 'Call 2 (amber lamp)'], rows: [
      ['Unit', 'T-133', 'T-109'],
      ['Location', 'I-20 W mile 88', 'Truck stop, exit 112 off I-35'],
      ['Symptom', 'Steering wheel vibration above 55 after pothole', 'Amber Check Engine, normal driving'],
      ['Safe?', 'Inspect before continuing at speed', 'Yes'],
      ['Urgency', 'Now', 'Schedule a diagnosis soon']
    ] } }
  ],
  practiceTitle: 'Take the calls',
  practice: [
    { h: '1. Urgency' },
    { exercise: { type: 'classify', prompt: 'Sort each call.', categories: ['Act now', 'Schedule soon'], items: [
      { text: 'Steering wheel shakes above 55 after hitting a pothole', answer: 'Act now', why: 'Shaking after an impact can mean steer tire or front-end damage.' },
      { text: 'Amber Check Engine, driving normally', answer: 'Schedule soon', why: 'Amber with normal driving can be diagnosed soon, not now.' },
      { text: 'Smoke from a wheel', answer: 'Act now', why: 'Smoke from a wheel end can become a fire.' },
      { text: 'Driver seat won\'t recline', answer: 'Schedule soon', why: 'Comfort issue; book it for the next shop visit.' }
    ] } },
    { h: '2. Missing fact' },
    { exercise: { type: 'extract', sourceLabel: 'Call log', source: 'T-127, Plains Fuel Center I-40 exit 76, hissing near drive axles, 09:42.', fields: [
      { label: 'Missing core fact', accept: ['warning lights', 'lights', 'is it safe', 'safety', 'warning lamps', 'mileage', 'odometer', 'miles'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Unit, location, symptom and time are there. Missing: whether there are warning lamps or a low-air buzzer, and whether the vehicle is safe. Either answer can change the urgency. The mileage (odometer reading) is missing too; the shop and the warranty record need it.' }] },
    { h: '3. Plan the amber lamp' },
    { exercise: { type: 'choose', prompt: 'Amber check engine, driving normally, load due tonight. Your plan?', options: [
      { text: 'Let them deliver; book a diagnosis after; call back if anything changes', correct: true, why: 'Amber with normal driving allows the load to finish, with a diagnosis booked.' },
      { text: 'Stop now and tow', correct: false, why: 'Over-reaction for amber with normal driving.' },
      { text: 'Ignore it until the next PM', correct: false, why: 'An amber lamp still needs a diagnosis soon.' },
      { text: 'Tell the driver to clear the code', correct: false, why: 'Clearing a code hides the fault from the technician.' }
    ] } },
    { h: '4. Stay calm' },
    { exercise: { type: 'multi', prompt: 'What helps on a messy call? Select all that apply.', options: [
      { text: 'Short questions, one at a time', correct: true, why: 'A stressed driver can answer one simple question at a time.' },
      { text: 'Writing while you listen', correct: true, why: 'Notes taken live keep details from getting lost.' },
      { text: 'Reading back the key facts', correct: true, why: 'The driver can correct a wrong unit or location straight away.' },
      { text: 'Talking over a stressed driver', correct: false, why: 'It adds stress and you miss what they say.' },
      { text: 'Asking every question on the form, even ones already answered', correct: false, why: 'Repeating answered questions frustrates the driver and wastes time.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Steering wheel vibration after hitting a pothole points to:', o: ['Steer tires, wheels or front end', 'The reefer unit on the trailer', 'The fuel system', 'The trailer landing gear'], a: 0, e: 'Inspect the steer tires and front end before continuing at speed.' },
    { t: 'scenario', q: 'What turns an amber lamp call into an urgent one?', o: ['Power loss, smoke or temperature rising', 'The lamp has been on for more than an hour', 'The truck is still under its warranty', 'The driver is new to the company'], a: 0, e: 'A change in power, smoke or temperature raises urgency.' }
  ],
  takeaways: ['Stay calm: short questions, write as you listen.', 'One answer can change urgency.', 'Log unit, location, symptom, safety, lamps and time.'],
  tips: ['Keep a call template open during every call.', 'Ask the safety question again if the situation changes.'],
  mistakes: ['Missing the lamp question.', 'Letting a smoke report wait while you finish the form.']
});

/* ---------- Beginner: Breakdown or Maintenance? ---------- */
deepen('beginner.m5.l1', {
  minutes: 17,
  body: [
    { h: 'A DVIR with four items' },
    { table: { head: ['Item', 'Category', 'Decision'], rows: [
      ['Brake light out on trailer', 'Lighting (safety-critical)', 'Hold until repaired'],
      ['Cab dome light out', 'Interior', 'Schedule'],
      ['Small chip in windshield, not in view', 'Glass', 'Schedule; watch it'],
      ['Mudflap bracket loose', 'Body', 'Schedule']
    ] } },
    { h: 'Holding the line' },
    { dialog: [
      ['Dispatcher', 'Brakes feel soft, the driver says, but he\'s 3 hours from delivery. Can he finish?'],
      ['You', 'No. Soft brakes are safety-critical. He stops safely and a tech checks them. I\'ll get you a time within the hour.'],
      ['Dispatcher', 'Okay. I\'ll warn the customer.']
    ] }
  ],
  practiceTitle: 'Sort the defects',
  practice: [
    { h: '1. Breakdown or maintenance?' },
    { exercise: { type: 'classify', prompt: 'Sort each case.', categories: ['Breakdown', 'Maintenance issue'], items: [
      { text: 'Engine won\'t start', answer: 'Breakdown', why: 'The truck can\'t continue its trip: a breakdown.' },
      { text: 'Blowout on a steer tire', answer: 'Breakdown', why: 'The truck can\'t safely continue: a breakdown.' },
      { text: 'Amber lamp, normal operation', answer: 'Maintenance issue', why: 'The truck still runs normally, so schedule a diagnosis.' },
      { text: 'PM due next week', answer: 'Maintenance issue', why: 'Planned service is maintenance, not a breakdown.' }
    ] } },
    { h: '2. Safety-critical?' },
    { exercise: { type: 'classify', prompt: 'Which category is each?', categories: ['Brakes', 'Steering', 'Tires & wheels', 'Lighting'], items: [
      { text: 'Missing lug nuts', answer: 'Tires & wheels', why: 'Wheel can come off.' },
      { text: 'Turn signal out', answer: 'Lighting', why: 'Lights let other drivers see and read the truck\'s moves.' },
      { text: 'Truck pulls hard to one side', answer: 'Steering', why: 'Pulling affects how the driver controls the truck.' },
      { text: 'Brakes dragging', answer: 'Brakes', why: 'Dragging brakes affect stopping and can overheat.' }
    ] } },
    { h: '3. Hold or schedule?' },
    { exercise: { type: 'multi', prompt: 'Which defects hold the unit until repaired? Select all that apply.', options: [
      { text: 'Headlight out', correct: true, why: 'Required lighting must work before the truck runs.' },
      { text: 'Bulge on a tire sidewall', correct: true, why: 'A bulge means the tire can fail at any time.' },
      { text: 'Fifth wheel jaw not locking', correct: true, why: 'The trailer could separate from the tractor.' },
      { text: 'Radio not working', correct: false, why: 'A radio isn\'t safety equipment, so it can wait.' },
      { text: 'Torn driver seat cover', correct: false, why: 'A torn cover is a comfort issue, so the truck can run until the next visit.' }
    ] } },
    { h: '4. Pressure' },
    { exercise: { type: 'choose', prompt: 'Dispatch wants a truck with a brake warning light to finish a run. You:', options: [
      { text: 'Hold it for inspection and replan the load', correct: true, why: 'A brake warning means inspect first; the load can be replanned.' },
      { text: 'Let it finish if the driver agrees', correct: false, why: 'Not their decision alone.' },
      { text: 'Let it finish at a lower speed', correct: false, why: 'Slower doesn\'t fix a brake fault; it still needs inspection.' },
      { text: 'Clear the light and continue', correct: false, why: 'Clearing the warning hides the fault; the brake problem stays.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Safety-critical defects affect the ability to:', o: ['Steer, stop or be seen, or risk fire', 'Keep the cab warm and comfortable', 'Play the radio or use the CB', 'Track fuel use accurately per trip'], a: 0, e: 'Steer, stop, be seen, fire risk and coupling or cargo securement.' }
  ],
  takeaways: ['Breakdown: can\'t or shouldn\'t continue. Maintenance: can schedule.', 'Brakes, steering, tires, lights, fire risk and coupling are safety-critical.', 'Schedule pressure never overrides safety.'],
  tips: ['Sort DVIR items into hold and schedule straight away.', 'Give dispatch a time when you hold a unit.'],
  mistakes: ['Letting a run finish with brake problems.', 'Treating a lighting defect as cosmetic.']
});

/* ---------- Beginner: Common Roadside Events ---------- */
deepen('beginner.m5.l2', {
  minutes: 17,
  body: [
    { h: 'Match the help to the problem' },
    { table: { head: ['Problem', 'Help that fits'], rows: [
      ['Flat or blown tire', 'Mobile tire service'],
      ['Air leak, low air', 'Mobile brake service, or tow to a capable shop'],
      ['Engine knocked and shut down, won\'t restart', 'Tow to a shop that can diagnose engines'],
      ['Reefer unit stopped cooling, tractor fine', 'Reefer service vendor (mobile)'],
      ['Overheating, steam', 'Stop, cool down; mobile tech or tow']
    ] } },
    { h: 'Safety guidance without a diagnosis' },
    { dialog: [
      ['Driver', 'Steam from the hood, temp rising. Shop\'s 10 miles ahead.'],
      ['You', 'Please stop safely now and shut the engine off. Don\'t open the radiator cap while it\'s hot. I\'ll get a tech to you.'],
      ['Driver', 'Should I add water?'],
      ['You', 'Let the tech decide that once it has cooled. Stay clear of the hot engine.']
    ] }
  ],
  practiceTitle: 'Get the right help',
  practice: [
    { h: '1. Which help?' },
    { exercise: { type: 'classify', prompt: 'Which help fits each problem?', categories: ['Mobile tire', 'Mobile mechanic', 'Tow', 'Reefer service'], items: [
      { text: 'Flat drive tire on the shoulder', answer: 'Mobile tire', why: 'A mobile tire service can change it at the roadside.' },
      { text: 'Reefer unit shut down, tractor fine', answer: 'Reefer service', why: 'Only the refrigeration unit needs a specialist.' },
      { text: 'Engine knocked and won\'t restart', answer: 'Tow', why: 'Internal engine damage needs a shop, so tow it.' },
      { text: 'Small air line leak, repairable on site', answer: 'Mobile mechanic', why: 'A mobile mechanic can fix a small leak at the roadside.' }
    ] } },
    { h: '2. Order the pattern' },
    { exercise: { type: 'order', prompt: 'Put the roadside pattern in order.', items: ['Make it safe', 'Gather facts', 'Get the right help', 'Communicate'] } },
    { h: '3. What you may say' },
    { exercise: { type: 'classify', prompt: 'Is each okay for a coordinator to tell the driver?', categories: ['Safety guidance (okay)', 'Mechanical decision (no)'], items: [
      { text: '"Stop safely and shut down."', answer: 'Safety guidance (okay)', why: 'Telling a driver to stop safely is safety guidance, which you may give.' },
      { text: '"Don\'t open a hot radiator cap."', answer: 'Safety guidance (okay)', why: 'Warning about a burn hazard is safety guidance.' },
      { text: '"It\'s the water pump; replace it."', answer: 'Mechanical decision (no)', why: 'Naming the faulty part is a diagnosis; the technician decides.' },
      { text: '"Bypass the sensor and drive on."', answer: 'Mechanical decision (no)', why: 'Bypassing a sensor is a mechanical decision and can hide a danger.' }
    ] } },
    { h: '4. Reefer down' },
    { exercise: { type: 'choose', prompt: 'T-230\'s reefer stops cooling with ice cream aboard; the tractor runs fine. Which help?', options: [
      { text: 'A mobile reefer service vendor, fast', correct: true, why: 'Cargo at risk; refrigeration specialists.' },
      { text: 'A tow for the whole truck', correct: false, why: 'The tractor runs fine; only the reefer needs help.' },
      { text: 'A tire service', correct: false, why: 'A tire vendor can\'t repair a refrigeration unit.' },
      { text: 'Wait until delivery', correct: false, why: 'Without cooling the ice cream melts before delivery.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'What may a coordinator give a driver at the roadside?', o: ['Safety guidance, not repair decisions', 'Step-by-step repair instructions', 'Permission to bypass faulty sensors', 'A diagnosis from the symptoms'], a: 0, e: 'You guide on safety; technicians make mechanical decisions.' }
  ],
  takeaways: ['Safe, facts, help, communicate.', 'Match the vendor to the problem.', 'Give safety guidance; leave mechanical decisions to technicians.'],
  tips: ['Keep a vendor list sorted by type and area.', 'Tell the vendor the cargo if it is at risk.'],
  mistakes: ['Telling a driver to open a hot radiator cap.', 'Sending a truck shop for a reefer fault.']
});

/* ---------- Beginner: The First Ten Minutes ---------- */
deepen('beginner.m5.l3', {
  minutes: 17,
  body: [
    { h: 'A night shoulder stop' },
    { dialog: [
      ['Driver', 'Blew a drive tire on I-35 north, I\'m on the shoulder.'],
      ['You', 'Are you okay? Flashers on?'],
      ['Driver', 'I\'m fine. Turning them on now.'],
      ['You', 'Good. Put your triangles out within 10 minutes, behind the truck, and wear your vest. Stay away from the traffic side.'],
      ['Driver', 'Okay. Mile marker 241.'],
      ['You', 'Got it. I\'m sending tire service. Call me when the triangles are out.']
    ] },
    { h: 'Order matters' },
    { table: { head: ['Step', 'When'], rows: [
      ['Pull off as far from traffic as possible', 'First'],
      ['Hazard flashers on', 'Immediately'],
      ['Warning devices out', 'Within 10 minutes (392.22)'],
      ['Call the coordinator with location and facts', 'Once safe'],
      ['Help requested', 'After the facts']
    ] } },
    { callout: { kind: 'safety', title: 'Someone hurt?', text: 'If anyone is injured, 911 comes before anything else.' } }
  ],
  practiceTitle: 'The first ten minutes',
  practice: [
    { h: '1. Order it' },
    { exercise: { type: 'order', prompt: 'Put the first steps in order.', items: ['Pull off safely', 'Hazard flashers on', 'Warning devices out', 'Call with location and facts', 'Help requested'] } },
    { h: '2. Work out the time' },
    { exercise: { type: 'extract', sourceLabel: 'Stop', source: 'A driver stopped on the I-35 shoulder at 23:40 with a blown tire.', fields: [
      { label: 'Triangles out by', accept: ['23:50', '2350'] }
    ] } },
    { h: '3. Numbers to know' },
    { exercise: { type: 'classify', prompt: 'Match each number.', categories: ['18', '4/32', '10'], items: [
      { text: 'Tires on a standard five-axle tractor-trailer', answer: '18', why: 'Ten on the tractor and eight on the trailer: 18 wheels.' },
      { text: 'Minimum steer tread depth (in)', answer: '4/32', why: '49 CFR 393.75 sets 4/32 inch for steer tires.' },
      { text: 'Minutes to place warning devices', answer: '10', why: '49 CFR 392.22 gives 10 minutes to put out triangles.' }
    ] } },
    { h: '4. Flashers first' },
    { exercise: { type: 'choose', prompt: 'A driver calls from the shoulder without flashers on. You:', options: [
      { text: 'Ask them to turn the flashers on now, then continue', correct: true, why: 'Hazard flashers go on right away when a truck stops on the shoulder.' },
      { text: 'Finish the questions first', correct: false, why: 'Being seen on the shoulder comes before your questions.' },
      { text: 'Tell them to wait for the vendor', correct: false, why: 'The flashers should be on now, not when help arrives.' },
      { text: 'Ask them to put triangles out first', correct: false, why: 'Flashers go on at once; triangles follow within 10 minutes.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'When must warning devices be out after a stop on a highway shoulder?', o: ['Within 10 minutes', 'Within 30 minutes', 'Within 1 hour', 'Only at night'], a: 0, e: '392.22: hazard flashers immediately, warning devices within 10 minutes.' },
    { t: 'scenario', q: 'Why do the first ten minutes matter?', o: ['They decide if it becomes a safety incident', 'Vendors charge more after ten minutes', 'The ELD records the stop at that point', 'Dispatch closes the load after ten minutes'], a: 0, e: 'Good first steps keep a breakdown from becoming a crash.' }
  ],
  takeaways: ['Pull off, flashers, triangles within 10 minutes, then call.', '911 first if anyone is hurt.', 'Support the driver calmly, in order.'],
  tips: ['Ask "flashers on?" in the first seconds.', 'Ask the driver to call back once triangles are out.'],
  mistakes: ['Asking for details before the scene is safe.', 'Forgetting the 10-minute triangle rule at night.']
});

/* ---------- Beginner: The 12-Step Workflow ---------- */
deepen('beginner.m6.l1', {
  minutes: 17,
  body: [
    { h: 'One case through the steps' },
    { table: { head: ['Step', 'T-126 (air leak)'], rows: [
      ['1. Driver reports issue', '09:10 hissing near rear drive; case 44813 opened at once'],
      ['2. Gather information', 'Unit, location, no lamps, gauge steady'],
      ['3. Determine urgency', 'Brakes: repair before it moves'],
      ['4. Find appropriate vendor', 'Mobile mechanic, 40 min away'],
      ['5. Coordinate arrival', 'Complaint and location sent; on site 10:05'],
      ['6. Obtain diagnosis', 'Cause: cracked air line; $280; ETR 11:00'],
      ['7. Coordinate repair per procedure', 'Within your limit; approved 10:20'],
      ['8. Track progress', 'Checked with the mechanic at 10:50'],
      ['9. Communicate ETA', 'Dispatch told 09:20, updated 10:20: rolling about 11:15'],
      ['10. Confirm repair', 'Driver: no hiss, gauge holds'],
      ['11. Document', 'Invoice, parts, labor, downtime 2 h'],
      ['12. Close case', 'Closed 11:20']
    ] } },
    { h: 'Confirming the repair' },
    { dialog: [
      ['Shop', 'T-126 is done, driver can pick it up.'],
      ['You', 'Thanks. Driver, before you leave: any hissing, and does the air hold?'],
      ['Driver', 'Quiet, and it holds at 120.'],
      ['You', 'Great. I\'ll close the case with the invoice and times.']
    ] }
  ],
  practiceTitle: 'Run the workflow',
  practice: [
    { h: '1. Order the steps' },
    { exercise: { type: 'order', prompt: 'Put these workflow steps in order.', items: ['Gather facts', 'Set urgency', 'Find a vendor', 'Coordinate arrival', 'Obtain diagnosis', 'Confirm repair', 'Record and close'] } },
    { h: '2. The diagnosis call' },
    { exercise: { type: 'multi', prompt: 'What do you need from the diagnosis call? Select all that apply.', options: [
      { text: 'The cause', correct: true, why: 'The cause goes in the record and shows if it\'s a repeat.' },
      { text: 'The estimate', correct: true, why: 'To approve or send up.' },
      { text: 'The ETR (estimated time of repair)', correct: true, why: 'Dispatch plans loads around when the truck will be ready.' },
      { text: 'The technician\'s home address', correct: false, why: 'Personal details have nothing to do with the repair.' },
      { text: 'The shop\'s full schedule for the week', correct: false, why: 'You need this unit\'s ETR, not the shop\'s whole week.' }
    ] } },
    { h: '3. What goes wrong?' },
    { exercise: { type: 'classify', prompt: 'Which skipped step causes each problem?', categories: ['Set urgency', 'Confirm repair', 'Record'], items: [
      { text: 'A brake issue treated like a light bulb', answer: 'Set urgency', why: 'Skipping urgency let a safety problem wait like a minor one.' },
      { text: 'The problem returns 50 miles later', answer: 'Confirm repair', why: 'Nobody confirmed the repair fixed the complaint.' },
      { text: 'Nobody knows the part was already replaced', answer: 'Record', why: 'The repair wasn\'t recorded, so history is lost.' }
    ] } },
    { h: '4. Next step' },
    { exercise: { type: 'choose', prompt: 'You have unit, location, symptoms and lamps. Next step?', options: [
      { text: 'Set urgency', correct: true, why: 'Comes after gathering facts.' },
      { text: 'Close the case', correct: false, why: 'Nothing has been repaired yet, so it can\'t close.' },
      { text: 'Pay the vendor', correct: false, why: 'No vendor has been chosen or done any work.' },
      { text: 'Confirm the repair', correct: false, why: 'There is no repair yet to confirm.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'The shop says T-126 is done. Before closing you:', o: ['Have the driver confirm the complaint is gone', 'Pay the invoice and close the case at once', 'Ask dispatch if they\'re happy with it', 'Wait a week to see if it returns'], a: 0, e: 'The driver confirms the complaint is resolved, then you record and close.' },
    { t: 'wwyd', q: 'Your company\'s approval limit differs from a colleague\'s old company. You follow:', o: ['Your company\'s procedure', 'Your colleague\'s old limit', 'Whichever is higher', 'The vendor\'s suggestion'], a: 0, e: 'The workflow stays the same; details follow your company\'s procedure.' },
    { t: 'scenario', q: 'What is the ETR used for?', o: ['Telling dispatch when the unit is ready', 'Approving the repair cost on the estimate', 'Setting the driver\'s pay for the downtime', 'Choosing which vendor gets the next job'], a: 0, e: 'The estimated time of repair lets dispatch plan.' }
  ],
  takeaways: ['Every case follows the same 12 steps.', 'Diagnosis gives cause, estimate and ETR.', 'Confirm with the driver before closing.'],
  tips: ['Use the workflow as a checklist on busy days.', 'Record downtime when you close.'],
  mistakes: ['Closing a case on the shop\'s word alone.', 'Skipping the urgency step.']
});

/* ---------- Beginner: A Full Case ---------- */
deepen('beginner.m6.l2', {
  minutes: 17,
  body: [
    { h: 'Decision points in the TR-518 case' },
    { table: { head: ['Moment', 'Decision', 'Why'], rows: [
      ['10:05', 'Case on TR-518, not T-133', 'The ABS lamp is for the trailer'],
      ['10:08', 'Urgent: inspect before long distance', 'Brake-system warning'],
      ['10:15', 'Mobile tech with trailer ABS tools', 'Right skills, close by'],
      ['11:25', 'Approve within limit', 'Estimate inside your authority'],
      ['11:40', 'Extra work recommended: send to manager', 'Above your limit']
    ] } },
    { h: 'When the shop recommends more' },
    { dialog: [
      ['Shop', 'Connector\'s fixed. We\'d also recommend replacing all six brake chambers: $2,900.'],
      ['You', 'Thanks. Is anything wrong with them now, or is it preventive?'],
      ['Shop', 'Preventive. They\'re older but working.'],
      ['You', 'That\'s above my limit. Please release TR-518 with the approved repair, and send the chamber quote in writing. I\'ll pass it to the fleet manager.']
    ] }
  ],
  practiceTitle: 'Follow the case',
  practice: [
    { h: '1. Who\'s involved?' },
    { exercise: { type: 'classify', prompt: 'Who acts at each step?', categories: ['Driver', 'Coordinator', 'Technician'], items: [
      { text: 'Reports the ABS lamp after coupling', answer: 'Driver', why: 'The driver sees the lamp first and reports it.' },
      { text: 'Sets urgency and finds the vendor', answer: 'Coordinator', why: 'Urgency and vendor choice are the coordinator\'s steps.' },
      { text: 'Finds a damaged sensor connector', answer: 'Technician', why: 'Finding the cause is the technician\'s diagnosis.' },
      { text: 'Confirms the lamp is off after repair', answer: 'Driver', why: 'The driver checks the fix before driving away.' }
    ] } },
    { h: '2. Downtime' },
    { exercise: { type: 'extract', sourceLabel: 'Case log', source: 'TR-518: reported 10:02. Released 12:10.', fields: [
      { label: 'Downtime (minutes)', accept: ['128'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '10:02 to 12:02 = 120 minutes, plus 8 minutes to 12:10 = 128 minutes (2 h 8 min). The answer comes from your time-stamped case log.' }] },
    { h: '3. Extra work' },
    { exercise: { type: 'choose', prompt: 'The shop recommends $2,900 of preventive work above your limit. You:', options: [
      { text: 'Release with the approved fix; send the quote to the manager', correct: true, why: 'Within authority; manager decides the rest.' },
      { text: 'Approve it; it\'s preventive', correct: false, why: 'Preventive or not, $2,900 is above your approval limit.' },
      { text: 'Hold the trailer until the manager decides', correct: false, why: 'The approved repair is done.' },
      { text: 'Decline it permanently', correct: false, why: 'The manager decides on work above your limit.' }
    ] } },
    { h: '4. Order the case' },
    { exercise: { type: 'order', prompt: 'Put the TR-518 case in order.', items: ['Driver reports ABS lamp', 'Case opened on TR-518; urgency set', 'Mobile tech on site', 'Diagnosis and approval', 'Driver confirms lamp off; case closed'] } }
  ],
  checks: [
    { t: 'wwyd', q: 'A shop recommends extra work above your limit. You:', o: ['Send it to the manager with the quote', 'Approve it since it\'s preventive', 'Ask the driver whether it\'s needed', 'Split it into smaller approvals'], a: 0, e: 'Stay within your authority. Never split work to get under a limit.' }
  ],
  takeaways: ['Each step has a decision; log it with a time.', 'Open the case on the unit with the problem.', 'Extra work above your limit goes to the manager.'],
  tips: ['Ask whether recommended work is needed now or preventive.', 'Get extra quotes in writing.'],
  mistakes: ['Approving recommended work above your limit.', 'Splitting a job to stay under a limit.']
});

/* ---------- Beginner: Talking to Drivers and Dispatch ---------- */
deepen('beginner.m7.l1', {
  minutes: 17,
  body: [
    { h: 'A complete dispatch update' },
    { msg: { kind: 'good', title: 'To dispatch · 10:40', text: 'T-214 · DOWN at Lone Star Dallas · coolant leak, pressure test due 11:30 · ETR unknown until then · load 88102 (16:00 pickup) at risk · next update 11:35' } },
    { msg: { kind: 'bad', title: 'To dispatch', text: 'Truck\'s at the shop, should be soon.' } },
    { h: 'Ending a call well' },
    { dialog: [
      ['Driver', 'So what now? I\'ve been sitting here an hour.'],
      ['You', 'I know, it\'s frustrating. Southwest Tire is on the way, ETA 3:30. The tech is Luis; he\'ll call when he\'s close. Stay safe off the road. If I haven\'t heard from you by 3:30, I\'ll call you.'],
      ['Driver', 'Okay. Thanks.']
    ] }
  ],
  practiceTitle: 'Say it clearly',
  practice: [
    { h: '1. Which principle?' },
    { exercise: { type: 'classify', prompt: 'Which principle does each follow?', categories: ['Specific', 'Timely', 'Honest', 'Respectful'], items: [
      { text: '"T-214 at Lone Star Dallas, ETR 15:00"', answer: 'Specific', why: 'It names the unit, place and time: specific.' },
      { text: 'Updating dispatch the moment the ETA slips', answer: 'Timely', why: 'Sharing the change at once, before anyone asks: timely.' },
      { text: '"I don\'t know yet; I\'ll know by 11:30"', answer: 'Honest', why: 'It admits what you don\'t know and says when you will: honest.' },
      { text: '"I know it\'s frustrating; here\'s the plan"', answer: 'Respectful', why: 'It recognizes the driver\'s situation: respectful.' }
    ] } },
    { h: '2. The dispatch update' },
    { exercise: { type: 'multi', prompt: 'What goes in every dispatch update? Select all that apply.', options: [
      { text: 'Unit', correct: true, why: 'Dispatch needs to know which truck the update is about.' },
      { text: 'Status and short cause', correct: true, why: 'What is happening and why, in a few words.' },
      { text: 'ETR', correct: true, why: 'When the truck will be ready is what dispatch plans around.' },
      { text: 'Impact on the load', correct: true, why: 'Dispatch must know if the delivery is at risk.' },
      { text: 'The technician\'s life story', correct: false, why: 'Extra detail buries the facts dispatch needs.' },
      { text: 'The full list of fault codes', correct: false, why: 'Codes stay with maintenance; dispatch needs status, ETR and impact.' }
    ] } },
    { h: '3. Unknown ETR' },
    { exercise: { type: 'choose', prompt: 'The pressure test is due 11:30. Dispatch needs an answer for a 16:00 load. You send:', options: [
      { text: '"ETR unknown until 11:30; I\'ll update at 11:35. Consider a backup."', correct: true, why: 'It says what is known, when you\'ll update and offers a backup.' },
      { text: '"Should be fine."', correct: false, why: 'A guess that dispatch can\'t plan a load on.' },
      { text: '"It\'ll be ready at noon."', correct: false, why: 'Nobody knows the result yet, so the time is made up.' },
      { text: 'Nothing until the test is done', correct: false, why: 'Dispatch needs to plan.' }
    ] } },
    { h: '4. Driver message' },
    { exercise: { type: 'choose', prompt: 'Which message to a stranded driver is best?', options: [
      { text: '"Tire tech Luis from Southwest Tire, ETA 3:30. He\'ll call when close. I\'ll check at 3:30."', correct: true, why: 'Who, when, next contact.' },
      { text: '"Someone is coming."', correct: false, why: 'No name, company or arrival time for the driver.' },
      { text: '"Help is on the way, be patient."', correct: false, why: 'No time, so the driver can\'t plan.' },
      { text: '"Call the vendor yourself."', correct: false, why: 'Arranging help is the coordinator\'s job, not the driver\'s.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'You don\'t know when the truck will be ready. You tell dispatch:', o: ['That you don\'t know yet and when you will', 'A rough guess so they can keep planning', 'Nothing at all until you know for sure', 'To call the shop themselves for the time'], a: 0, e: 'Honest: say you don\'t know and when you will.' },
  ],
  takeaways: ['Specific, timely, honest, respectful.', 'Dispatch: unit, status, cause, ETR, impact, next update.', 'Drivers: who\'s coming, when, and when you\'ll call.'],
  tips: ['Use a dispatch update template.', 'Set the next update time in every message.'],
  mistakes: ['Saying "soon".', 'Guessing an ETR to sound helpful.']
});

/* ---------- Beginner: Shops, Parts and Managers ---------- */
deepen('beginner.m7.l2', {
  minutes: 17,
  body: [
    { h: 'One case, three audiences' },
    { tabs: [
      { label: 'To the shop', body: [{ msg: { kind: 'good', title: 'Repair request', text: 'T-114 (VIN ending 48213) · 512,340 mi · Coolant leak front of engine; temp reached warning before driver stopped · No codes · Water pump replaced 14 months ago (warranty?) · Call with diagnosis and estimate before work beyond diagnosis · PO on approval' } }] },
      { label: 'To parts', body: [{ msg: { kind: 'good', title: 'Parts inquiry', text: 'Water pump, VIN attached, qty 1, deliver to Lone Star Dallas by 13:00. Please confirm price, core charge, availability and lead time.' } }] },
      { label: 'To the manager', body: [{ msg: { kind: 'good', title: 'Approval request', text: 'Approval needed: T-114 water pump, $1,475 (parts $620, labor 4.5 h × $190). Down since 08:10. Prior pump 14 months: checking warranty. ETR 16:00 if approved by 11:00.' } }] }
    ] },
    { h: 'Lead with the ask' },
    { dialog: [
      ['Fleet manager', 'What\'s going on with T-114?'],
      ['You', 'I need your approval for $1,475 on a water pump by 11:00 to make a 16:00 ETR. It may be under warranty; I\'m checking with the dealer.']
    ] }
  ],
  practiceTitle: 'Write for the reader',
  practice: [
    { h: '1. Who needs it?' },
    { exercise: { type: 'classify', prompt: 'Who needs each detail most?', categories: ['Shop', 'Parts vendor', 'Fleet manager'], items: [
      { text: 'Complaint, codes and history', answer: 'Shop', why: 'The shop needs these to diagnose the truck.' },
      { text: 'VIN, quantity, needed-by time and delivery place', answer: 'Parts vendor', why: 'Right part, right place.' },
      { text: 'Decision, cost and risk', answer: 'Fleet manager', why: 'The manager needs these to approve or decline.' },
      { text: '"Call before work beyond diagnosis"', answer: 'Shop', why: 'This rule tells the shop to stop and ask before spending more.' }
    ] } },
    { h: '2. Before ordering' },
    { exercise: { type: 'multi', prompt: 'A parts vendor quotes a pump. What do you ask before ordering? Select all that apply.', options: [
      { text: 'Core charge', correct: true, why: 'Added cost unless the old part is returned.' },
      { text: 'Availability and lead time', correct: true, why: 'A part that isn\'t in stock pushes back the ETR.' },
      { text: 'Does it match the VIN?', correct: true, why: 'Checking the VIN avoids ordering the wrong part.' },
      { text: 'Their favorite sports team', correct: false, why: 'Small talk doesn\'t affect the order.' },
      { text: 'How many they sold last month', correct: false, why: 'Sales volume doesn\'t tell you if the part fits or when it arrives.' }
    ] } },
    { h: '3. Authorization line' },
    { exercise: { type: 'choose', prompt: 'Which authorization line belongs in a repair request?', options: [
      { text: '"Call with diagnosis and estimate before work beyond diagnosis."', correct: true, why: 'It keeps spend under control: nothing beyond diagnosis without approval.' },
      { text: '"Fix whatever you find."', correct: false, why: 'It lets the shop spend any amount without approval.' },
      { text: '"No need to call, just bill us."', correct: false, why: 'You lose control of the cost and the work done.' },
      { text: '"Do the cheapest fix."', correct: false, why: 'The cheapest fix may not fix the cause; diagnose first.' }
    ] } },
    { h: '4. Manager message' },
    { exercise: { type: 'choose', prompt: 'The manager asks "What\'s going on with T-114?" Lead with:', options: [
      { text: 'The approval you need, the cost and the deadline', correct: true, why: 'Lead with the ask.' },
      { text: 'The driver\'s full call transcript', correct: false, why: 'Too much detail; the manager needs the decision first.' },
      { text: 'The shop\'s history', correct: false, why: 'Background can follow; lead with what you need.' },
      { text: '"It\'s complicated."', correct: false, why: 'It gives the manager nothing to decide on.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Why mention a part replaced 14 months ago in a repair request?', o: ['The new failure may be under warranty', 'The shop charges less for repeat parts', 'It proves the driver caused the failure', 'The manager needs it for payroll'], a: 0, e: 'Recent repairs may be covered by warranty.' },
    { t: 'wwyd', q: 'A vendor quotes a part but doesn\'t mention a core charge. You:', o: ['Ask about the core charge before ordering', 'Order now and sort out any charges later', 'Assume there isn\'t a core charge on it', 'Ask the shop to pay any core charge'], a: 0, e: 'Core charges add to the cost unless the old part is returned.' },
    { t: 'scenario', q: 'What do fleet managers want first?', o: ['The decision, the cost and the risk', 'Every call detail in time order', 'The vendor\'s full price list', 'The driver\'s opinion of the shop'], a: 0, e: 'Lead with the ask.' }
  ],
  takeaways: ['Shops get complaint, codes, history and authorization rules.', 'Parts get VIN, quantity, place and time; ask about cores.', 'Managers get the ask first: decision, cost, risk.'],
  tips: ['Keep templates for each audience.', 'Mention possible warranty every time.'],
  mistakes: ['Telling a shop to "fix whatever you find".', 'Burying the ask at the end.']
});

/* ---------- Beginner: Records and Repair Orders ---------- */
deepen('beginner.m8.l1', {
  minutes: 17,
  body: [
    { h: 'Reading a repair order' },
    { table: { head: ['Field', 'RO 88213'], rows: [
      ['Complaint', 'Coolant leak front of engine'],
      ['Cause', 'Water pump seal failure'],
      ['Correction', 'Replaced water pump; pressure tested cooling system'],
      ['Odometer', '512,340'],
      ['Engine hours', '18,902'],
      ['Parts / labor', '$620 / 4.5 h']
    ] } },
    `All three Cs are there. If the cause were missing, nobody could tell later whether a repeat failure was the same problem.`,
    { h: 'A handover note' },
    { msg: { kind: 'good', title: 'Handover · 17:00', text: 'T-114: released 15:58, closed. T-131: at Lone Star, diag due 08:00, call Jen if not by 08:15. TR-610: brake light; parts arrive 09:00; driver waiting at yard. T-140: coolant level alert; driver checking at 06:00 pre-trip.' } }
  ],
  practiceTitle: 'Keep the record',
  practice: [
    { h: '1. Which C?' },
    { exercise: { type: 'classify', prompt: 'Which of the three Cs is each line?', categories: ['Complaint', 'Cause', 'Correction'], items: [
      { text: '"Driver reports grinding when braking"', answer: 'Complaint', why: 'It is what the driver reported: the complaint.' },
      { text: '"Brake linings worn to metal"', answer: 'Cause', why: 'It is what the technician found: the cause.' },
      { text: '"Replaced linings and drums, both sides"', answer: 'Correction', why: 'It is what was done: the correction.' }
    ] } },
    { h: '2. Miles or hours?' },
    { exercise: { type: 'classify', prompt: 'Which reading should drive each unit\'s PM?', categories: ['Miles', 'Engine hours'], items: [
      { text: 'Long-haul sleeper, 2,500 miles a week', answer: 'Miles', why: 'Highway trucks build miles fast, so PM runs on miles.' },
      { text: 'Yard tractor, 9,000 miles and 6,500 hours', answer: 'Engine hours', why: 'Idles and moves slowly.' },
      { text: 'Reefer unit on a trailer', answer: 'Engine hours', why: 'Unit runs on hours.' }
    ] } },
    { h: '3. Handover' },
    { exercise: { type: 'multi', prompt: 'What does the next shift need from your handover? Select all that apply.', options: [
      { text: 'Each open case and its next step', correct: true, why: 'The next shift can carry on without starting over.' },
      { text: 'Times and who to call', correct: true, why: 'Contacts and times let them act without calling you.' },
      { text: 'Anything waiting on parts or drivers', correct: true, why: 'Pending items need someone to follow up.' },
      { text: 'Closed cases from last month', correct: false, why: 'Closed cases need no action from the next shift.' },
      { text: 'Your full call log in time order', correct: false, why: 'A raw log buries the open cases; give each case and its next step.' }
    ] } },
    { h: '4. Missing C' },
    { exercise: { type: 'choose', prompt: 'An RO reads: "Complaint: coolant leak. Correction: replaced water pump." What is missing?', options: [
      { text: 'The cause', correct: true, why: 'What the technician found.' },
      { text: 'The complaint', correct: false, why: 'The complaint is already on the RO: coolant leak.' },
      { text: 'The correction', correct: false, why: 'The correction is there: water pump replaced.' },
      { text: 'Nothing', correct: false, why: 'The cause line is missing from the RO.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Why record mileage at every repair?', o: ['For PM intervals and warranty', 'To work out the driver\'s pay', 'For the fuel tax report only', 'Because shops won\'t work without it'], a: 0, e: 'Mileage drives PMs and warranty coverage.' },
    { t: 'wwyd', q: 'A shop\'s RO has no cause listed. You:', o: ['Ask the shop to add the cause', 'File it as it is', 'Write in a cause you guess', 'Ask the driver what the cause was'], a: 0, e: 'Ask the shop for all three Cs.' },
    { t: 'scenario', q: '"If it isn\'t documented..." finish the rule.', o: ['...it didn\'t happen', '...it was not important', '...the shop will remember it', '...dispatch will know'], a: 0, e: 'Records are how the company knows what was done.' }
  ],
  takeaways: ['Complaint, cause, correction on every RO.', 'Record miles and engine hours.', 'Handover notes: each open case, next step, time, contact.'],
  tips: ['Check every RO for the three Cs before filing.', 'Use hours for units that idle a lot.'],
  mistakes: ['Filing ROs without a cause.', 'Handover notes that say "all good".']
});

/* ---------- Beginner: Costs and Downtime ---------- */
deepen('beginner.m8.l2', {
  minutes: 17,
  body: [
    { h: 'Checking an invoice' },
    { table: { head: ['Line', 'Approved estimate', 'Invoice'], rows: [
      ['Parts', '$620', '$620'],
      ['Labor', '4.5 h × $190 = $855', '6 h × $190 = $1,140'],
      ['Shop supplies', '$0', '$45'],
      ['Total', '$1,475', '$1,805']
    ] } },
    `The invoice is $330 over. Labor is 1.5 hours higher and supplies were added. Ask the shop to explain before it is paid.`,
    { h: 'The call' },
    { dialog: [
      ['You', 'Hi, about RO 88213. We approved 4.5 hours; the invoice shows 6. What happened?'],
      ['Service writer', 'A seized bolt on the pump. Took extra time.'],
      ['You', 'Okay. Our procedure is to call for approval before going over the estimate. I\'ll send this to my manager with your explanation.']
    ] }
  ],
  practiceTitle: 'Get the numbers right',
  practice: [
    { h: '1. Downtime' },
    { exercise: { type: 'extract', sourceLabel: 'Case', source: 'Unit down at 21:40 Tuesday. Released at 04:15 Wednesday.', fields: [
      { label: 'Hours', accept: ['6'] },
      { label: 'Minutes', accept: ['35'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '21:40 to 04:40 is 7 hours; 04:15 is 25 minutes earlier: 6 h 35 min.' }] },
    { h: '2. What to record' },
    { exercise: { type: 'classify', prompt: 'Where does each detail belong?', categories: ['Parts', 'Labor', 'Invoice'], items: [
      { text: 'Core charge', answer: 'Parts', why: 'A core charge is part of the part\'s price until the old part is returned.' },
      { text: 'Hours billed and rate', answer: 'Labor', why: 'Hours and rate make up the labor cost.' },
      { text: 'PO number and total', answer: 'Invoice', why: 'These belong on the invoice so accounting can match it.' },
      { text: 'Warranty status of the part', answer: 'Parts', why: 'Warranty belongs to the part record, for future claims.' }
    ] } },
    { h: '3. Invoice gap' },
    { exercise: { type: 'extract', sourceLabel: 'Invoice', source: 'Approved $1,475. Invoice $1,805.', fields: [
      { label: 'Over by ($)', accept: ['330'] }
    ] } },
    { h: '4. Over the estimate' },
    { exercise: { type: 'choose', prompt: 'The final invoice is $240 over the approved estimate. You:', options: [
      { text: 'Ask the shop why and route it per procedure', correct: true, why: 'Don\'t pay unexplained extras.' },
      { text: 'Pay it; small differences are normal', correct: false, why: 'Any amount over the estimate needs an explanation first.' },
      { text: 'Refuse to pay anything', correct: false, why: 'The approved work was done; ask about the extra amount.' },
      { text: 'Change the estimate to match', correct: false, why: 'Changing an approved estimate after the fact is falsifying a record.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'Your note says "truck fixed, sent back out". A manager asks what was done. You:', o: ['Rebuild it from the RO and write full notes', 'Say it was fixed and the case is closed', 'Ask the driver what the shop did to it', 'Fill in the details from memory as best you can'], a: 0, e: 'Good notes include cause, correction, costs, approval and downtime.' },
    { t: 'scenario', q: 'Why does accurate documentation matter?', o: ['Warranty, costs, repeats and audits', 'It makes every case take a bit longer', 'Shops require it before they get paid', 'It is mainly a training aid for new staff'], a: 0, e: 'Accurate records support warranty claims, cost control and audits.' }
  ],
  takeaways: ['Record parts, labor, invoice and PO.', 'Downtime runs from down to returned to service.', 'Compare invoices with approvals; ask about gaps.'],
  tips: ['Note who approved and when.', 'Check labor hours against the estimate.'],
  mistakes: ['Paying an over-estimate invoice without asking.', 'Notes too short to rebuild the case.']
});

/* ---------- Beginner: DVIRs ---------- */
deepen('beginner.m9.l1', {
  minutes: 17,
  body: [
    { h: 'The overnight DVIR pile' },
    { table: { head: ['DVIR item', 'Safety-related?', 'Before 06:00 dispatch'], rows: [
      ['Cracked windshield in the driver\'s view', 'Yes', 'Repair or hold the unit'],
      ['Broken cup holder', 'No', 'Schedule'],
      ['Flickering sleeper light', 'No', 'Schedule'],
      ['Left marker light out (bulb replaced, not certified)', 'Yes', 'Certify the repair; next driver reviews']
    ] } },
    { h: 'Certify before it leaves' },
    { dialog: [
      ['Night tech', 'Replaced the marker bulb on TR-610.'],
      ['You', 'Thanks. Can you sign the repair certification on the DVIR?'],
      ['Night tech', 'Done.'],
      ['You', '(06:00, to the driver) Please review the DVIR and sign it before you leave.']
    ] }
  ],
  practiceTitle: 'Close the loop',
  practice: [
    { h: '1. Order the loop' },
    { exercise: { type: 'order', prompt: 'Put the DVIR loop in order.', items: ['Driver inspects', 'Defect reported on the DVIR', 'Repair', 'Repair certified', 'Next driver reviews and signs'] } },
    { h: '2. What drivers check' },
    { exercise: { type: 'multi', prompt: 'Which do drivers check on inspections? Select all that apply.', options: [
      { text: 'Brakes and air system', correct: true, why: 'Brakes and air lines are on the driver inspection list (396.11).' },
      { text: 'Lighting and reflectors', correct: true, why: 'Lamps and reflectors are on the driver inspection list.' },
      { text: 'Tires, wheels and rims', correct: true, why: 'Tires, wheels and rims are on the driver inspection list.' },
      { text: 'Coupling devices', correct: true, why: 'The fifth wheel and coupling are on the driver inspection list.' },
      { text: 'The radio presets', correct: false, why: 'Not a safety item.' },
      { text: 'Engine oil analysis results', correct: false, why: 'Oil analysis is a lab test, not part of the driver inspection.' }
    ] } },
    { h: '3. Hold or schedule?' },
    { exercise: { type: 'classify', prompt: 'Before dispatch, hold the unit or schedule?', categories: ['Hold until repaired', 'Schedule'], items: [
      { text: 'Cracked air line', answer: 'Hold until repaired', why: 'A cracked air line affects the brakes; repair before dispatch.' },
      { text: 'Torn seat cover', answer: 'Schedule', why: 'Not a safety item, so it can be scheduled.' },
      { text: 'Brake light out', answer: 'Hold until repaired', why: 'Brake lights are required lighting; repair before dispatch.' },
      { text: 'Broken cup holder', answer: 'Schedule', why: 'Not a safety item, so it can be scheduled.' }
    ] } },
    { h: '4. Who does what?' },
    { exercise: { type: 'classify', prompt: 'Cracked air line on a post-trip DVIR. Who does each?', categories: ['Driver', 'Coordinator', 'Technician'], items: [
      { text: 'Reports it on the DVIR', answer: 'Driver', why: 'The driver writes up the defect on the inspection report.' },
      { text: 'Opens a case and arranges the repair', answer: 'Coordinator', why: 'Arranging the repair is the coordinator\'s step.' },
      { text: 'Repairs and certifies', answer: 'Technician', why: 'A technician repairs and certifies the defect is fixed.' },
      { text: 'Reviews and signs before driving', answer: 'Driver', why: 'The next driver checks the repair is certified before driving.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Where do many of your cases start?', o: ['On a DVIR', 'In the fuel report', 'On the payroll system', 'In the customer contract'], a: 0, e: 'DVIRs report defects found on inspections.' },
    { t: 'scenario', q: 'A cracked windshield in the driver\'s view is on a DVIR. Before dispatch:', o: ['Repair or hold the unit', 'Dispatch; it\'s just glass', 'Schedule it for next month', 'Ask the driver to tape it'], a: 0, e: 'Vision is safety-related. Repair or hold.' }
  ],
  takeaways: ['Inspect, report, repair, certify, next driver reviews.', 'Safety-related defects are fixed before the unit runs.', 'Check overnight DVIRs before morning dispatch.'],
  tips: ['Sort DVIR items into hold and schedule first thing.', 'Ask night techs to certify as they finish.'],
  mistakes: ['Letting a repaired unit leave without certification.', 'Treating vision defects as cosmetic.']
});

/* ---------- Beginner: Records and Roadside Inspections ---------- */
deepen('beginner.m9.l2', {
  minutes: 17,
  body: [
    { h: 'After a roadside inspection' },
    { dialog: [
      ['Driver', 'Level II at the scale. They wrote up a trailer stop lamp and a loose mudflap. Not out of service.'],
      ['You', 'Thanks. Please send me a photo of the report now.'],
      ['You', '(to maintenance) TR-540: stop lamp and mudflap from today\'s inspection. Fix at the next stop today.'],
      ['You', '(to safety) Inspection report for TR-540 in the folder. Corrections to be certified within 15 days; we return the signed copy only if the State asks.']
    ] },
    { h: 'Out of service means stop' },
    { compare: {
      yes: { title: 'Allowed', items: ['Mobile repair at the scale', 'Tow to the shop', 'A move the inspector allows'] },
      no: { title: 'Not allowed', items: ['"Creep" 3 miles to the shop', 'Drive it after dark when fewer officers are out', 'Swap drivers and carry on'] }
    } }
  ],
  practiceTitle: 'Keep it on record',
  practice: [
    { h: '1. How long?' },
    { exercise: { type: 'classify', prompt: 'How long is each record kept?', categories: ['3 months', '14 months', '1 year + 6 months after it leaves'], items: [
      { text: 'DVIR with repair certification', answer: '3 months', why: '49 CFR 396.11 keeps DVIRs for 3 months.' },
      { text: 'Annual inspection report', answer: '14 months', why: '49 CFR 396.21 keeps the annual report for 14 months.' },
      { text: 'Vehicle maintenance file', answer: '1 year + 6 months after it leaves', why: '49 CFR 396.3 keeps it 1 year, plus 6 months after the unit leaves.' }
    ] } },
    { h: '2. Which level?' },
    { exercise: { type: 'classify', prompt: 'Which inspection level is each?', categories: ['Level I', 'Level II', 'Level III'], items: [
      { text: 'Full inspection including under the truck', answer: 'Level I', why: 'Level I is the full North American Standard Inspection.' },
      { text: 'Walk-around without going underneath', answer: 'Level II', why: 'Level II is a walk-around inspection.' },
      { text: 'Driver documents only', answer: 'Level III', why: 'Level III checks the driver\'s papers only.' }
    ] } },
    { h: '3. Which BASIC?' },
    { exercise: { type: 'choose', prompt: 'A trailer stop lamp is written up at a Level II. Which BASIC takes the hit?', options: [
      { text: 'Vehicle Maintenance', correct: true, why: 'A broken stop lamp is an equipment defect, so it scores under Vehicle Maintenance.' },
      { text: 'Unsafe Driving', correct: false, why: 'Unsafe Driving covers how the truck is driven, not equipment.' },
      { text: 'HOS Compliance', correct: false, why: 'HOS Compliance covers driving hours and logs.' },
      { text: 'Driver Fitness', correct: false, why: 'Driver Fitness covers licenses and medical cards.' }
    ] } },
    { h: '4. Creep to the shop?' },
    { exercise: { type: 'choose', prompt: 'A trailer brake is OOS at the scale; the shop is 3 miles away. Dispatch asks if the driver can creep there. You:', options: [
      { text: 'No: mobile repair or tow, unless the inspector allows a move', correct: true, why: 'An out-of-service vehicle can\'t move until repaired or the inspector allows it.' },
      { text: 'Yes, at walking speed', correct: false, why: 'Still moving an OOS vehicle.' },
      { text: 'Yes, with flashers on', correct: false, why: 'Flashers don\'t change an out-of-service order.' },
      { text: 'Yes, after dark', correct: false, why: 'The time of day doesn\'t change an out-of-service order.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'A roadside report lists two vehicle violations, neither OOS. You:', o: ['Fix them and certify the corrections within 15 days', 'File the report, since nothing was OOS', 'Fix them at the next annual inspection', 'Wait for FMCSA to ask about the report'], a: 0, e: 'Repair each violation and certify the corrections on the report within 15 days; send it back only if the issuing state asks, and keep a copy 12 months (396.9, as amended July 2026).' },
    { t: 'scenario', q: 'Why do inspection results matter to the company?', o: ['They follow the company in its safety record', 'They set the driver\'s pay rate for the year', 'They decide the fuel prices the fleet pays', 'They stay private to the driver involved'], a: 0, e: 'Inspection results feed the company\'s CSA data.' }
  ],
  takeaways: ['Maintenance file, annual report (14 months), DVIRs (3 months).', 'Levels I, II, III; OOS means stop.', 'Certify corrected reports within 15 days; return them only if the State asks.'],
  tips: ['Ask drivers to photo every inspection report.', 'Share clean inspections too: they help the record.'],
  mistakes: ['Letting an OOS truck creep to a shop.', 'Missing the 15-day deadline to certify the corrections.']
});

/* ===================== Round 4b: After-Hours Beginner and Expert ===================== */

/* ---------- After-Hours Beginner: The Night Desk ---------- */
deepen('afterhours.m1.l1', {
  minutes: 17,
  body: [
    { h: 'Three calls, one rule' },
    { table: { head: ['Call', 'Can it wait?', 'What you do'], rows: [
      ['23:10 Sat: cracked mirror, truck parked at a truck stop, driver off until 07:00', 'Yes: next working day', 'Case note, morning handoff'],
      ['01:30: loaded reefer at 45°F, set point 34°F', 'No', 'Escalate to your team leader with the facts'],
      ['03:00: shop calls with a $2,400 estimate', 'Depends: team leader decides', 'Gather the estimate in writing; escalate if the truck must move tonight']
    ] } },
    { h: 'You gather; others approve' },
    { dialog: [
      ['Shop', 'We need approval for $2,400 to start the repair.'],
      ['You', 'I can\'t approve spending. Can you email the estimate? I\'ll get it to my team leader now, since this truck has a delivery at 08:00.'],
      ['Shop', 'Sending it.'],
      ['You', 'Thanks. I\'ll call you back within 20 minutes with an answer or a time.']
    ] }
  ],
  practiceTitle: 'Know the desk',
  practice: [
    { h: '1. Agent or escalate?' },
    { exercise: { type: 'classify', prompt: 'Does the agent do it, or escalate?', categories: ['Agent does it', 'Escalate'], items: [
      { text: 'Gather facts and write the case note', answer: 'Agent does it', why: 'Gathering facts and writing the note is the agent\'s core job.' },
      { text: 'Approve a repair estimate', answer: 'Escalate', why: 'Approvers decide spending; the agent brings them the facts.' },
      { text: 'Tell the driver to put out warning devices', answer: 'Agent does it', why: 'Safety guidance to the driver is part of the agent\'s job.' },
      { text: 'Issue a payment code for a repair', answer: 'Escalate', why: 'Payment codes need approval first, so escalate.' }
    ] } },
    { h: '2. The rule of the desk' },
    { exercise: { type: 'order', prompt: 'Put the desk rule in order.', items: ['Safety first', 'Gather', 'Can it wait?', 'Escalate if it can\'t', 'Record'] } },
    { h: '3. Can it wait?' },
    { exercise: { type: 'classify', prompt: 'Sort each night call.', categories: ['Waits for working hours', 'Escalate now'], items: [
      { text: 'Seat broken, truck parked, driver off until morning', answer: 'Waits for working hours', why: 'Nothing lost by waiting.' },
      { text: 'Loaded reefer warming', answer: 'Escalate now', why: 'The cargo is at risk now, so it can\'t wait.' },
      { text: 'Amber lamp, parked for the night', answer: 'Waits for working hours', why: 'Parked safely with an amber lamp, it waits for a morning handoff.' },
      { text: 'Truck stuck in a travel lane', answer: 'Escalate now', why: 'A truck in a live lane is a safety risk now.' }
    ] } },
    { h: '4. Nobody answers' },
    { exercise: { type: 'choose', prompt: 'The team leader doesn\'t answer about spending. You:', options: [
      { text: 'Follow the escalation chain; don\'t approve it yourself', correct: true, why: 'Approval isn\'t the agent\'s to give, so keep escalating.' },
      { text: 'Approve it to avoid delay', correct: false, why: 'Spending approval isn\'t the agent\'s authority.' },
      { text: 'Tell the shop to go ahead', correct: false, why: 'Telling the shop to go ahead is approving it.' },
      { text: 'Close the case', correct: false, why: 'The issue is still open, so keep escalating.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'A shop wants verbal approval for $2,400 at 03:00. You:', o: ['Get it in writing and escalate', 'Approve it, since it\'s urgent', 'Tell them to start and bill later', 'Refuse and hang up'], a: 0, e: 'You gather and send; people with authority approve.' },
    { t: 'scenario', q: 'What makes a good night case note?', o: ['It stands on its own for the morning', 'It is short enough to fit on one line', 'It records the final decision and nothing else', 'It lists the driver\'s name and the unit'], a: 0, e: 'Nobody should start from zero in the morning.' }
  ],
  takeaways: ['Safety, gather, can it wait, escalate, record.', 'You gather and send; approvers decide spending.', 'Most non-urgent service waits for working hours.'],
  tips: ['Ask for every estimate in writing.', 'Tell the caller when you will call back.'],
  mistakes: ['Approving spending to avoid a delay.', 'Writing notes only you can understand.']
});

/* ---------- After-Hours Beginner: Who to Call ---------- */
deepen('afterhours.m1.l2', {
  minutes: 17,
  body: [
    { h: 'A voicemail that works' },
    { msg: { kind: 'good', title: 'Voicemail to team leader · 02:14', text: 'Hi, it\'s Sam on the night desk. T-318, loaded reefer, box 44°F, set 34°F, unit restarting and failing. Produce delivers 07:00. I need a decision on a mobile reefer tech, about $650. Call me on 555-0100. Summary sent by message.' } },
    { msg: { kind: 'bad', title: 'Voicemail', text: 'Hey, call me back when you can.' } },
    { h: 'Working the chain' },
    { table: { head: ['Time', 'Attempt', 'Result'], rows: [
      ['02:14', 'Team leader: call + voicemail + message', 'No answer'],
      ['02:29', 'Team leader: second call (15-minute wait per procedure)', 'No answer'],
      ['02:30', 'Maintenance team leader: call', 'Answered; approved $650'],
      ['02:32', 'Case note updated with each attempt', '—']
    ] } }
  ],
  practiceTitle: 'Call the right person',
  practice: [
    { h: '1. Who first?' },
    { exercise: { type: 'classify', prompt: 'Who do you contact first?', categories: ['911', 'Team leader', 'Security on-call', 'Dispatch on-call'], items: [
      { text: 'Flames under the trailer', answer: '911', why: 'Fire is a 911 call first.' },
      { text: 'Repair that can\'t wait', answer: 'Team leader', why: 'The team leader decides spending.' },
      { text: 'Unverified pickup at a customer', answer: 'Security on-call', why: 'A possible theft goes to security on-call.' },
      { text: 'Delivery will be 3 hours late', answer: 'Dispatch on-call', why: 'Dispatch on-call handles appointments.' }
    ] } },
    { h: '2. Good voicemail' },
    { exercise: { type: 'multi', prompt: 'What goes in an escalation voicemail? Select all that apply.', options: [
      { text: 'Unit', correct: true, why: 'Dispatch needs to know which truck the update is about.' },
      { text: 'The problem', correct: true, why: 'Say what happened in one line.' },
      { text: 'The decision you need', correct: true, why: 'State the ask so they can act fast.' },
      { text: 'Your callback number', correct: true, why: 'How to reach you.' },
      { text: 'A complaint about the shift', correct: false, why: 'It isn\'t relevant to the case.' },
      { text: 'The full call history from tonight', correct: false, why: 'A voicemail needs the one-line problem; the history goes in the note.' }
    ] } },
    { h: '3. Order the chain' },
    { exercise: { type: 'order', prompt: 'Nobody answers. Put your steps in order.', items: ['Call the first person', 'Leave a short voicemail', 'Send the written summary', 'Wait the time your procedure allows', 'Go to the next person in the chain'] } },
    { h: '4. Write it down' },
    { exercise: { type: 'choose', prompt: 'What do you write for each escalation attempt?', options: [
      { text: 'Who, when, how and the result', correct: true, why: 'Recording every detail gives a full record.' },
      { text: 'Only successful calls', correct: false, why: 'Record every attempt, including no answers.' },
      { text: 'Nothing; the phone log has it', correct: false, why: 'Put it in the case.' },
      { text: 'Only the final decision', correct: false, why: 'Record every attempt, not only the decision.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Where do you send a problem you can\'t place?', o: ['Your after-hours team leader', 'The morning handoff only', 'The driver to sort out', 'Nowhere until you are sure'], a: 0, e: 'Don\'t sit on it. Your team leader takes anything you can\'t place.' }
  ],
  takeaways: ['Know your contact list before your first shift.', 'Voicemail: unit, problem, decision needed, callback number.', 'Follow the chain and record every attempt.'],
  tips: ['Keep the chain and wait times on one card.', 'Send the written summary with every voicemail.'],
  mistakes: ['Leaving a "call me back" voicemail.', 'Waiting on one person all night.']
});

/* ---------- After-Hours Beginner: The First Minute ---------- */
deepen('afterhours.m2.l1', {
  minutes: 17,
  body: [
    { h: 'A lane stop at night' },
    { dialog: [
      ['Driver', 'Truck died, I\'m stopped in the right lane on I-70.'],
      ['You', 'Are you hurt?'],
      ['Driver', 'No.'],
      ['You', 'Hazards on now. If it\'s safe to get out, go to the passenger side and wait away from traffic, behind the guardrail if there is one. I\'m calling 911 for the lane block.'],
      ['Driver', 'Okay, I\'m out, behind the rail.'],
      ['You', 'Good. Stay there. Where are you exactly?'],
      ['Driver', 'Westbound, mile 216.']
    ] },
    { h: 'Instruction by situation' },
    { table: { head: ['Driver reports', 'First instruction'], rows: [
      ['Stopped in a travel lane', 'Hazards on; wait away from traffic behind a barrier; 911'],
      ['On the shoulder', 'Hazards on; warning devices within 10 minutes; stay off the traffic side'],
      ['Smoke or fire', 'Get away from the truck; 911'],
      ['Someone hurt', '911 first; then your team leader and safety']
    ] } }
  ],
  practiceTitle: 'Handle the first minute',
  practice: [
    { h: '1. Order the first minute' },
    { exercise: { type: 'order', prompt: 'Put the first-minute questions in order.', items: ['Anyone hurt?', 'Where, and is it safe?', 'Any hazards: smoke, fire, leak, traffic?', 'Protect the scene', 'Then the details: unit, problem, load'] } },
    { h: '2. Which instruction?' },
    { exercise: { type: 'classify', prompt: 'Which instruction fits?', categories: ['Wait behind a barrier + 911', 'Warning devices within 10 min', 'Get away + 911'], items: [
      { text: 'Truck stopped in the left lane', answer: 'Wait behind a barrier + 911', why: 'In a live lane, the driver waits behind a barrier and calls 911.' },
      { text: 'Truck on a wide shoulder, no hazards', answer: 'Warning devices within 10 min', why: '392.22 requires warning devices within 10 minutes.' },
      { text: 'Smoke from the engine bay', answer: 'Get away + 911', why: 'Smoke means fire risk: get away and call 911.' }
    ] } },
    { h: '3. When to call 911' },
    { exercise: { type: 'multi', prompt: 'When do you call 911 (or have the driver call)? Select all that apply.', options: [
      { text: 'Someone is hurt', correct: true, why: 'An injury is a 911 call.' },
      { text: 'Fire or smoke', correct: true, why: 'Fire or smoke is a 911 call.' },
      { text: 'Truck blocking a travel lane and can\'t move', correct: true, why: 'A stuck truck in a lane is a traffic danger.' },
      { text: 'Amber lamp at a truck stop', correct: false, why: 'An amber lamp at a safe stop isn\'t an emergency.' },
      { text: 'Driver is out of hours at a rest area', correct: false, why: 'Being out of hours is a planning issue, not an emergency.' }
    ] } },
    { h: '4. Record it' },
    { exercise: { type: 'choose', prompt: 'What do you write about the scene?', options: [
      { text: 'Flashers on and warning devices out, with times', correct: true, why: 'Confirm the scene is protected and record when.' },
      { text: 'Nothing; the driver knows the rules', correct: false, why: 'Confirm and record it; don\'t assume.' },
      { text: 'Only the vendor\'s ETA', correct: false, why: 'Record scene safety first.' },
      { text: 'The driver\'s mood', correct: false, why: 'Mood isn\'t a fact about scene safety.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'A driver is stopped in a travel lane and can\'t move. You:', o: ['Hazards on, wait behind a barrier, call 911', 'Ask them to try to roll it onto the shoulder', 'Book a tow and wait in the cab for it to arrive', 'Ask for the unit number first'], a: 0, e: 'A truck blocking a lane is a danger. 911 and get the driver clear.' },
  ],
  takeaways: ['Anyone hurt? Where, and safe? Then details.', 'Lane stop: hazards, get clear behind a barrier, 911.', 'Shoulder: hazards at once, devices within 10 minutes.'],
  tips: ['Keep your voice slow and calm.', 'Write the time flashers and devices were confirmed.'],
  mistakes: ['Asking for the unit before safety.', 'Leaving a driver in the cab of a truck stopped in a lane.']
});

/* ---------- After-Hours Beginner: Can It Wait? ---------- */
deepen('afterhours.m3.l1', {
  minutes: 17,
  body: [
    { h: 'Explaining the decision' },
    { msg: { kind: 'good', title: 'Case note · 00:40', text: 'T-205 amber check engine, no change in power/temp/sound. Parked at Love\'s exit 74, driver off duty until 07:00. Decision: waits for working hours; nothing lost by waiting. Morning: book diagnosis before 08:30 departure. Driver told to call if anything changes.' } },
    { msg: { kind: 'good', title: 'Case note · 01:15', text: 'TR-702 loaded produce, box 41°F vs set 34°F and rising. Decision: can\'t wait; cargo at risk. Escalated to team leader 01:17.' } },
    { h: 'Not sure? Ask' },
    { dialog: [
      ['You', 'I\'m not sure if this one can wait. T-410, amber lamp, driver says a slight vibration started an hour ago. Parked now. Delivery 09:00.'],
      ['Team leader', 'Good call asking. Have him not drive until a tech looks. I\'ll approve a mobile check at 06:00.']
    ] }
  ],
  practiceTitle: 'Decide and explain',
  practice: [
    { h: '1. Wait or escalate?' },
    { exercise: { type: 'classify', prompt: 'Sort each case.', categories: ['Can wait', 'Escalate now'], items: [
      { text: 'Empty trailer, reefer fault', answer: 'Can wait', why: 'No cargo at risk.' },
      { text: 'Loaded reefer not holding temperature', answer: 'Escalate now', why: 'Cargo is at risk, so escalate now.' },
      { text: 'Driver at a safe truck stop with facilities', answer: 'Can wait', why: 'The driver is safe, so the case can wait.' },
      { text: 'Driver stranded with no safe place to rest', answer: 'Escalate now', why: 'Driver welfare can\'t wait.' },
      { text: 'Red low-air warning', answer: 'Escalate now', why: 'Red low air is a stop-now warning.' }
    ] } },
    { h: '2. Stop-now warnings' },
    { exercise: { type: 'multi', prompt: 'Which warnings mean "don\'t keep driving"? Select all that apply.', options: [
      { text: 'Red stop-engine lamp', correct: true, why: 'Red stop-engine means the engine is at risk.' },
      { text: 'Low-air warning', correct: true, why: 'Low air affects the brakes, so the truck must stop safely.' },
      { text: 'High coolant temperature', correct: true, why: 'Driving on can cause engine damage.' },
      { text: 'Green cruise control lamp', correct: false, why: 'Green lamps are information, not warnings.' },
      { text: 'Amber maintenance reminder lamp', correct: false, why: 'A service reminder means book it soon, not stop now.' }
    ] } },
    { h: '3. Write the reason' },
    { exercise: { type: 'choose', prompt: 'Which note explains a "wait" decision best?', options: [
      { text: '"Amber, no change, parked safely, driver off until 07:00: waits; book diag before 08:30."', correct: true, why: 'Facts, decision, reason, next step.' },
      { text: '"Will wait."', correct: false, why: 'No reason is given for the decision.' },
      { text: '"Not urgent I think."', correct: false, why: 'No facts back the decision.' },
      { text: '"Driver fine."', correct: false, why: 'No decision or next step is recorded.' }
    ] } },
    { h: '4. Unsure' },
    { exercise: { type: 'choose', prompt: 'You can\'t tell whether a case can wait. You:', options: [
      { text: 'Escalate with the facts and ask', correct: true, why: '"Not sure" is an answer.' },
      { text: 'Decide it can wait to avoid bothering anyone', correct: false, why: 'Guessing to avoid a call is risky.' },
      { text: 'Approve a repair to be safe', correct: false, why: 'Approving a repair isn\'t the agent\'s authority.' },
      { text: 'Ask the driver to decide', correct: false, why: 'The decision isn\'t the driver\'s; escalate.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'An amber lamp, but the driver now reports a new vibration. You:', o: ['Escalate: something changed', 'Wait, since amber means attention', 'Tell them to drive to the next city', 'Note it for the morning handoff'], a: 0, e: 'A change in power, sound or feel raises urgency.' },
    { t: 'scenario', q: 'An empty trailer has a reefer fault at night. Usually:', o: ['It can wait for working hours', 'Escalate now, like a loaded reefer', 'Call 911 for the reefer', 'Tow the trailer tonight'], a: 0, e: 'No cargo at risk: it can usually wait.' }
  ],
  takeaways: ['Ask: what happens if nobody acts until morning?', 'Red stop-engine, low air and high temperature mean stop.', 'Write the decision and the reason; unsure means ask.'],
  tips: ['Ask "has anything changed?" on every callback.', 'Put the next step in every "wait" note.'],
  mistakes: ['Letting a changed symptom wait.', 'Writing "will wait" with no reason.']
});

/* ---------- After-Hours Beginner: Road Service Requests ---------- */
deepen('afterhours.m3.l2', {
  minutes: 17,
  body: [
    { h: 'A decision-ready call' },
    { dialog: [
      ['You', 'T-318, I-40 east mile 142, on the shoulder. Air line burst, truck can\'t build air. Loaded dry van, delivery 08:00 in Memphis.'],
      ['You', 'Why it can\'t wait: the truck is on a shoulder, not a safe lot, and the delivery fails without a repair tonight.'],
      ['You', 'I spoke to Delta Mobile: on site 02:40, estimate about $350. Other options: tow to Memphis about $900, or wait until 07:00 and miss the delivery.'],
      ['Team leader', 'Approve Delta. I\'ll arrange payment with them directly.'],
      ['You', 'Thanks. Recording: approved 02:05 by you, $350 estimate, payment arranged by you.']
    ] },
    { h: 'What goes in the note' },
    { compare: {
      yes: { title: 'Write this', items: ['Who approved, when, how much', '"Payment arranged by team leader"', 'Vendor name and ETA'] },
      no: { title: 'Never write this', items: ['The EFS code itself', 'Card numbers or PINs', 'Payment details in chat or text'] }
    } }
  ],
  practiceTitle: 'Get it approved',
  practice: [
    { h: '1. Before you call' },
    { exercise: { type: 'multi', prompt: 'What should you have before calling the team leader? Select all that apply.', options: [
      { text: 'Unit, location, what happened', correct: true, why: 'The facts come first.' },
      { text: 'Why it can\'t wait', correct: true, why: 'The reason is what the team leader weighs.' },
      { text: 'Vendor, service, estimate and ETA', correct: true, why: 'With these, the team leader can decide on the call.' },
      { text: 'Other options and the load impact', correct: true, why: 'Options let the team leader choose.' },
      { text: 'An EFS code already issued', correct: false, why: 'The team leader decides.' },
      { text: 'The vendor\'s full company history', correct: false, why: 'The team leader needs facts for this decision, not the vendor\'s history.' }
    ] } },
    { h: '2. Order it' },
    { exercise: { type: 'order', prompt: 'Put the road service steps in order.', items: ['Facts from the intake call', 'Vendor: availability, ETA, estimate', 'Decision-ready request to the team leader', 'Team leader decides', 'Record who approved, when, how much'] } },
    { h: '3. Safe to write?' },
    { exercise: { type: 'classify', prompt: 'May this go in a case note?', categories: ['Okay', 'Never'], items: [
      { text: '"Approved 02:05 by team leader, $350"', answer: 'Okay', why: 'It records who decided, when and how much.' },
      { text: 'The EFS code', answer: 'Never', why: 'Payment codes are like cash.' },
      { text: '"Payment arranged by team leader"', answer: 'Okay', why: 'It records the action without the code.' },
      { text: 'A card PIN', answer: 'Never', why: 'Payment details never go in a note.' }
    ] } },
    { h: '4. Who approves?' },
    { exercise: { type: 'choose', prompt: 'Who may approve after-hours service that can\'t wait?', options: [
      { text: 'The after-hours team leader, or the maintenance team leader', correct: true, why: 'They are the approval chain.' },
      { text: 'The agent', correct: false, why: 'The agent gathers facts but doesn\'t approve.' },
      { text: 'The vendor', correct: false, why: 'The vendor can\'t approve its own work.' },
      { text: 'The driver', correct: false, why: 'Approval isn\'t the driver\'s decision.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'The team leader reads you an EFS code for the vendor. Your note says:', o: ['"Payment arranged by team leader"', 'The code, so the morning team has it', 'The code, in the team chat', 'The code and the vendor\'s card details'], a: 0, e: 'Payment codes are like cash. Never write them in notes, chats, emails or texts.' },
    { t: 'scenario', q: 'Why talk to a vendor before calling the team leader?', o: ['So they can decide in one call', 'Because vendors approve their own jobs', 'To get the EFS code from the vendor', 'Because the team leader can\'t call vendors'], a: 0, e: 'A decision-ready request has vendor, service, estimate and ETA.' },
    { t: 'scenario', q: 'In working hours, how is road service usually approved?', o: ['Through EFS the usual way, by approvers', 'By the after-hours agent who took the call', 'By the driver on the spot, then claimed back', 'By the vendor, after the job is finished'], a: 0, e: 'In working hours, the normal approvers use EFS the usual way.' }
  ],
  takeaways: ['Bring a decision-ready request: facts, reason, vendor, options, load.', 'Team leaders approve; they may use an EFS code.', 'Never write payment codes anywhere.'],
  tips: ['Get two vendor options when you can.', 'Record the approval time and amount straight away.'],
  mistakes: ['Calling the team leader before talking to a vendor.', 'Writing an EFS code in a note.']
});

/* ---------- After-Hours Beginner: Driver Hours and Welfare ---------- */
deepen('afterhours.m4.l2', {
  minutes: 17,
  body: [
    { h: 'Does the plan fit the driver?' },
    { table: { head: ['Item', 'T-318 tonight'], rows: [
      ['Came on duty', '15:00'],
      ['14-hour window ends', '05:00'],
      ['Repair finishes', '04:30'],
      ['Drive to delivery', '3 hours'],
      ['Plan works?', 'No: the window ends at 05:00']
    ] } },
    `The repair works; the plan doesn\'t. The driver rests 10 hours after the window ends, or dispatch arranges another driver. You raise it; you don\'t push the driver.`,
    { h: 'A tired driver' },
    { dialog: [
      ['Driver', 'Repair\'s done, but honestly I\'m wiped out.'],
      ['You', 'Thanks for telling me. Don\'t drive tired. Can you rest where you are safely?'],
      ['Driver', 'Yeah, there\'s a truck stop right here.'],
      ['You', 'Good. Rest, and I\'ll tell dispatch the load needs a new plan. Call me when you\'re up.']
    ] }
  ],
  practiceTitle: 'Plan around the driver',
  practice: [
    { h: '1. Does it fit?' },
    { exercise: { type: 'extract', sourceLabel: 'Driver', source: 'On duty at 17:00. Waiting for road service since 01:00. Repair done at 05:30.', fields: [
      { label: '14-hour window ends', accept: ['07:00', '0700'] },
      { label: 'Hours left in window after repair', accept: ['1.5', '1:30'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '17:00 + 14 = 07:00. Waiting doesn\'t stop the window. 05:30 to 07:00 = 1.5 hours.' }] },
    { h: '2. Which rule?' },
    { exercise: { type: 'classify', prompt: 'Which hours rule applies?', categories: ['11-hour driving', '14-hour window', '30-minute break'], items: [
      { text: 'Waiting for road service still counts', answer: '14-hour window', why: 'Runs from on duty.' },
      { text: 'Driver has driven 8 hours and needs to continue', answer: '30-minute break', why: 'After 8 hours of driving.' },
      { text: 'Total driving after 10 hours off', answer: '11-hour driving', why: 'That\'s the 11-hour driving limit.' }
    ] } },
    { h: '3. Pressure?' },
    { exercise: { type: 'classify', prompt: 'Is each okay to say?', categories: ['Okay', 'Never'], items: [
      { text: '"How many hours do you have left?"', answer: 'Okay', why: 'It asks without pressure.' },
      { text: '"Push through, the customer is important."', answer: 'Never', why: 'Pressure to break the rules is coercion under 390.6.' },
      { text: '"If you\'re too tired, rest; I\'ll replan."', answer: 'Okay', why: 'It supports the driver\'s choice to rest.' },
      { text: '"Just log it as off duty."', answer: 'Never', why: 'Asking for a false log is falsification.' }
    ] } },
    { h: '4. Where do hours come from?' },
    { exercise: { type: 'choose', prompt: 'Where do you get the driver\'s exact hours left?', options: [
      { text: 'The driver and their ELD', correct: true, why: 'The ELD shows the exact hours, so don\'t guess.' },
      { text: 'Your estimate from the trip', correct: false, why: 'An estimate can be wrong; check the ELD.' },
      { text: 'Dispatch\'s plan', correct: false, why: 'May be out of date.' },
      { text: 'The vendor', correct: false, why: 'The vendor can\'t approve its own work.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'A driver says they are too tired after a late repair. You:', o: ['Tell them to rest safely; replan the load', 'Ask them to try driving for another hour', 'Suggest coffee and a short stop, then go', 'Tell dispatch they refused the load'], a: 0, e: 'Never pressure a tired driver.' },
    { t: 'scenario', q: 'Who handles log edits and hours questions?', o: ['Safety or compliance', 'The night desk agent', 'The repair vendor', 'The customer'], a: 0, e: 'Log questions and edits belong to safety or compliance.' }
  ],
  takeaways: ['A repair plan must fit the driver\'s hours.', 'Get exact hours from the driver and ELD.', 'Never push a driver to break rules or drive tired.'],
  tips: ['Ask for hours left on every repair call.', 'Tell dispatch early when hours won\'t fit.'],
  mistakes: ['Planning a repair without checking hours.', 'Suggesting a tired driver push through.']
});

/* ---------- After-Hours Beginner: Case Notes ---------- */
deepen('afterhours.m5.l1', {
  minutes: 17,
  body: [
    { h: 'A full note' },
    { msg: { kind: 'good', title: 'T-318 / TR-5340 · load 88102 · I-40 E mile 142 · first call 01:52', text: 'FACTS: Driver: "air line burst, can\'t build air." Photo 01:58 shows split line at rear drive.\nACTIONS: 02:00 Delta Mobile, ETA 02:40, est $350.\nDECISIONS: 02:05 AH team leader approved; payment arranged by team leader.\nOPEN: Invoice vs estimate. Delivery moved to 11:00; dispatch told 02:10.\nNEXT: 02:45 confirm tech on site.' } },
    { h: 'Fact or guess?' },
    { compare: {
      yes: { title: 'Facts', items: ['"Driver says smoke from the engine bay; photo shows no flames."', '"Box 41°F at 01:15, 43°F at 01:45."', '"Tech on site 02:44."'] },
      no: { title: 'Guesses (label or leave out)', items: ['"Engine on fire."', '"Probably the turbo."', '"Driver seemed lazy."'] }
    } }
  ],
  practiceTitle: 'Write the note',
  practice: [
    { h: '1. Which part?' },
    { exercise: { type: 'classify', prompt: 'Which part of the note is each line?', categories: ['Facts', 'Actions', 'Decisions', 'Open items'], items: [
      { text: 'Driver: "air line burst"', answer: 'Facts', why: 'What the driver reported is a fact.' },
      { text: '02:00 called Delta Mobile, ETA 02:40', answer: 'Actions', why: 'It records what the agent did.' },
      { text: '02:05 team leader approved', answer: 'Decisions', why: 'It records who decided.' },
      { text: 'Invoice to check against estimate', answer: 'Open items', why: 'Still to do, so it\'s an open item.' }
    ] } },
    { h: '2. Never in a note' },
    { exercise: { type: 'multi', prompt: 'What never goes in a case note? Select all that apply.', options: [
      { text: 'EFS or payment codes', correct: true, why: 'Payment codes work like cash.' },
      { text: 'Passwords', correct: true, why: 'Passwords in notes are a security risk.' },
      { text: 'Driver\'s home address or license number', correct: true, why: 'Private data doesn\'t belong in a case note.' },
      { text: 'Opinions about people', correct: true, why: 'Opinions are unfair and aren\'t facts.' },
      { text: 'Vendor name and ETA', correct: false, why: 'Belongs in the note.' },
      { text: 'Time of each call and who you spoke to', correct: false, why: 'Times and contacts belong in the note.' }
    ] } },
    { h: '3. Fact or guess?' },
    { exercise: { type: 'classify', prompt: 'Sort each line.', categories: ['Fact', 'Guess'], items: [
      { text: '"Driver says the fuel gauge reads empty."', answer: 'Fact', why: 'It reports what the driver said.' },
      { text: '"Driver ran out of fuel on purpose."', answer: 'Guess', why: 'It\'s an opinion about intent.' },
      { text: '"Box 38°F at 02:10."', answer: 'Fact', why: 'A timed reading is a fact.' },
      { text: '"Probably the compressor."', answer: 'Guess', why: 'It\'s a diagnosis guess; leave diagnosis to the technician.' }
    ] } },
    { h: '4. When to write' },
    { exercise: { type: 'choose', prompt: 'When do you write the note?', options: [
      { text: 'As the call happens, with times', correct: true, why: 'Writing as you go keeps details from being lost.' },
      { text: 'At the end of the shift', correct: false, why: 'Memory fades over a shift.' },
      { text: 'Only if the case is closed', correct: false, why: 'Open cases need notes most.' },
      { text: 'The next day', correct: false, why: 'Too late; the morning team needs it now.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'You think the fault is the same as last week\'s case. You write:', o: ['"Agent\'s note: likely same fault as last week"', '"Same fault as last week", written as a fact', 'Nothing at all, since it is only a guess', '"Shop messed up the repair last week"'], a: 0, e: 'Judgments are fine if labelled.' },
  ],
  takeaways: ['Header, facts, actions, decisions, open items, next update.', 'Facts in quotes and readings; label judgments.', 'Write as you go; never payment codes or private details.'],
  tips: ['Use the same section order every time.', 'Put the next update time at the end.'],
  mistakes: ['Writing the note from memory at 06:55.', 'Recording guesses as facts.']
});

/* ---------- After-Hours Expert: Decisions and Money ---------- */
deepen('afhexpert.m1.l1', {
  minutes: 18,
  body: [
    { h: 'Two calls, two answers' },
    { dialog: [
      ['Driver', 'Reefer unit stopped. Box reads 36°F and climbing. Load is frozen product.'],
      ['Agent', 'Are you parked safely? I\'ll get an approved mobile tech out now and tell the team leader.'],
      ['Driver', 'Different truck, different night: the dash lamp came on, but the truck runs fine and I\'m parked at home.'],
      ['Agent', 'Nothing is lost by waiting. I\'ll note it and put it in the morning handoff for the shop.']
    ] },
    { h: 'The same frame, different numbers' },
    { table: { head: ['Case', 'Cost of acting tonight', 'Cost of waiting', 'Choice'], rows: [
      ['Frozen load warming', 'Night call-out rate', 'Cargo rejected; customer lost', 'Repair on site tonight'],
      ['Tractor fails, trailer fine, freight urgent', 'Second tractor and driver', 'Missed delivery penalty', 'Swap'],
      ['Truck fine, driver out of hours', 'Relay driver cost', 'Hours lost, late load', 'Relay'],
      ['Lamp on, truck parked at home', 'Weekend rate for a guess', 'Little or nothing', 'Wait'],
      ['Can\'t be fixed on site, unsafe to drive', 'Tow and storage', 'Truck unsafe where it is', 'Tow']
    ] } },
    { compare: {
      yes: { title: 'Defensible in the morning', items: ['"Options: repair $650 tonight vs wait. Load value and contract penalty above that. Chose repair, 02:10."', 'Safety handled first, before any numbers', 'Real figures: the estimate, the load, the penalty'] },
      no: { title: 'Hard to defend', items: ['"Fixed it." with no options or numbers', 'Weighing cost while a driver is unsafe', 'Paying night rates when nothing was at risk'] }
    } }
  ],
  practiceTitle: 'Make the call',
  practice: [
    { h: '1. Which option?' },
    { exercise: { type: 'classify', prompt: 'Match each situation to the best option.', categories: ['Repair tonight', 'Tow', 'Swap', 'Relay', 'Wait'], items: [
      { text: 'Clear fault, reliable vendor, time-critical load', answer: 'Repair tonight', why: 'Fastest when the fault is clear.' },
      { text: 'Can\'t be fixed on site and unsafe to drive', answer: 'Tow', why: 'Move it to a shop.' },
      { text: 'Tractor dead, freight must move', answer: 'Swap', why: 'Keep the load moving.' },
      { text: 'Truck fine, driver out of hours', answer: 'Relay', why: 'New driver, same truck.' },
      { text: 'Nothing lost; morning gives a better price', answer: 'Wait', why: 'No cost to waiting.' }
    ] } },
    { h: '2. What goes in the record?' },
    { exercise: { type: 'multi', prompt: 'What should the decision record include? Select all that apply.', options: [
      { text: 'The options you considered', correct: true, why: 'Options show the reasoning behind the choice.' },
      { text: 'The numbers you used', correct: true, why: 'Estimate, load value, penalty.' },
      { text: 'The time of the decision', correct: true, why: 'The time lets reviewers rebuild the night.' },
      { text: 'The decision itself', correct: true, why: 'Record what was chosen.' },
      { text: 'The EFS code you issued', correct: false, why: 'Codes never go in notes.' },
      { text: 'Your opinion of the vendor\'s staff', correct: false, why: 'Opinions aren\'t part of the decision.' }
    ] } },
    { h: '3. Where safety sits' },
    { exercise: { type: 'choose', prompt: 'A driver is stopped on a narrow shoulder at night. The tow costs more than waiting. You:', options: [
      { text: 'Act on safety first; the cost comparison comes after', correct: true, why: 'Safety is not part of the trade-off.' },
      { text: 'Wait for morning rates since the tow is expensive', correct: false, why: 'People at risk come first.' },
      { text: 'Ask the driver to judge whether the spot is risky', correct: false, why: 'You still act on the risk.' },
      { text: 'Compare the tow with the load value before acting', correct: false, why: 'Safety comes before numbers.' }
    ] } },
    { h: '4. Put the steps in order' },
    { exercise: { type: 'order', prompt: 'Order the steps of a night decision.', items: ['Check people and the public are safe', 'List the options', 'Compare the cost of acting and of waiting', 'Decide', 'Record options, numbers and time'] } }
  ],
  checks: [
    { t: 'scenario', q: 'A tow costs more than the load value, and the driver is safe at a truck stop. What should the decision record show?', o: ['The options, the numbers and the time', 'Just the final choice that was made', 'The vendor\'s full payment code for audit', 'The driver\'s opinion of the night vendor'], a: 0, e: 'Options, numbers and time make the decision reviewable.' },
    { t: 'wwyd', q: 'The tractor fails but the trailer is fine and the freight is time-critical. You lean toward:', o: ['A swap, so the freight keeps moving', 'Waiting until the shop opens in the morning', 'A relay driver to take over the same tractor', 'A tow for both tractor and loaded trailer'], a: 0, e: 'A swap moves the freight when the tractor is the problem.' },
    { t: 'scenario', q: 'The driver is fine but out of hours, and the truck runs well. The best option is usually:', o: ['A relay driver', 'An on-site repair', 'A tow to the nearest shop', 'A trailer swap at the next yard'], a: 0, e: 'Relay fits when the truck is fine but the driver can\'t drive.' }
  ],
  takeaways: ['Safety first; then compare the cost of acting and of waiting.', 'Pick repair, tow, swap, relay or wait to fit the case.', 'Record options, numbers and time so the call can be reviewed.'],
  tips: ['Use real numbers: estimate, load value, contract penalty.', 'Write the record as you decide, not after.'],
  mistakes: ['Weighing cost while someone is unsafe.', 'Paying night rates when waiting costs nothing.']
});

deepen('afhexpert.m1.l2', {
  minutes: 18,
  body: [
    { h: 'A pressure call' },
    { dialog: [
      ['Caller', 'This is the tow company. Send the code now or we leave the truck.'],
      ['Agent', 'I\'ll call you back on the number we have on file for your company.'],
      ['Caller', 'No time. Text it to this number and add $200 for the wait.'],
      ['Agent', 'I can\'t do that. I\'m verifying first and telling the team leader.']
    ] },
    { msg: { kind: 'bad', title: 'Red flags in that call', text: 'Pressure to "send it now or we leave", a code requested before verification, a request to raise the amount by text, and a contact number you did not look up yourself.' } },
    { h: 'The controls in action' },
    { tabs: [
      { label: 'Before', body: ['Approved amount and a specific job. Vendor confirmed through a number you looked up yourself.'] },
      { label: 'Issue', body: ['Give the code directly to the confirmed vendor, by the channel your procedure sets. Not in chats or emails.'] },
      { label: 'Record', body: ['Who issued it, when, for whom and how much. Never the code itself.'] },
      { label: 'Morning', body: ['Reconcile: code, invoice and estimate must match. Someone other than the issuer checks.'] }
    ] },
    { msg: { kind: 'good', title: 'Case note line', text: '02:20 Payment code issued by AH team leader to Delta Mobile (confirmed on our listed number), $350 for air line repair, T-318.' } }
  ],
  practiceTitle: 'Protect the code',
  practice: [
    { h: '1. Red flag or normal?' },
    { exercise: { type: 'classify', prompt: 'Sort each request.', categories: ['Red flag', 'Normal'], items: [
      { text: 'Vendor asks for a code before arriving', answer: 'Red flag', why: 'A code request before arrival is a listed red flag.' },
      { text: 'Payee differs from the one quoted', answer: 'Red flag', why: 'A changed payee is a sign of possible fraud.' },
      { text: 'Request by text to raise the amount', answer: 'Red flag', why: 'Stop and verify before changing any amount.' },
      { text: 'Confirmed vendor, approved amount, job done', answer: 'Normal', why: 'Every control was followed.' }
    ] } },
    { h: '2. Record the code' },
    { exercise: { type: 'multi', prompt: 'What goes in the note about a code? Select all that apply.', options: [
      { text: 'Who issued it', correct: true, why: 'Naming the issuer makes the code traceable.' },
      { text: 'When', correct: true, why: 'The time makes the code traceable.' },
      { text: 'For whom and how much', correct: true, why: 'Matches the invoice later.' },
      { text: 'The code itself', correct: false, why: 'Codes can be reused or stolen.' },
      { text: 'The card PIN', correct: false, why: 'A PIN never goes in a note; it works like a password.' }
    ] } },
    { h: '3. Something went wrong' },
    { exercise: { type: 'choose', prompt: 'You realise a code was posted in a group chat. First step?', options: [
      { text: 'Follow procedure now: tell the account owner so it can be cancelled or reviewed', correct: true, why: 'Act at once so the code can be stopped.' },
      { text: 'Delete the chat message and carry on with the shift', correct: false, why: 'It may already be copied.' },
      { text: 'Wait for the morning reconciliation to see if it was used', correct: false, why: 'Too late to stop misuse.' },
      { text: 'Ask the chat members whether anyone copied it down', correct: false, why: 'Asking around doesn\'t stop the code being used.' }
    ] } },
    { h: '4. Why a second person?' },
    { exercise: { type: 'choose', prompt: 'Why does someone other than the issuer check the reconciliation?', options: [
      { text: 'Separation of duties catches errors and misuse', correct: true, why: 'One person can\'t check themselves.' },
      { text: 'Because the issuer is off shift by the morning', correct: false, why: 'The point is independence, not shift times.' },
      { text: 'Because the vendor asks for a second signature', correct: false, why: 'The check is an internal control, not a vendor request.' },
      { text: 'To share the workload of the night team evenly', correct: false, why: 'The point is independence, not workload.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'A caller says they are the tow company and want the code texted now. You:', o: ['Verify on a number you looked up yourself', 'Text it, since the truck is waiting on the road', 'Send it by email so there is a written record', 'Give half the code now and the rest on arrival'], a: 0, e: 'Confirm the vendor first; pressure is a red flag.' },
    { t: 'scenario', q: 'In the morning, how is a code checked against the work done?', o: ['Code, invoice and estimate must match', 'The vendor confirms the job was finished', 'The driver signs to say they were happy', 'The issuer reviews their own night notes'], a: 0, e: 'Reconciliation compares code, invoice and estimate.' },
    { t: 'scenario', q: 'A code is issued for an amount that is the approved estimate. What limits the loss if things go wrong?', o: ['The approved amount and a specific job', 'A friendly relationship with the vendor', 'Sending the code by a quick group chat', 'Recording the code in the case note'], a: 0, e: 'Approved amount and specific job limit the loss.' }
  ],
  takeaways: ['Codes only for approved amounts and specific jobs.', 'Verify the vendor on a number you found yourself.', 'Record who, when, for whom and how much; never the code.'],
  tips: ['Treat pressure to send now as a reason to slow down.', 'Reconcile every code the next working day.'],
  mistakes: ['Texting a code to an unverified number.', 'Writing the code in the case note.']
});

/* ---------- After-Hours Expert: Procedures and Review ---------- */
deepen('afhexpert.m2.l2', {
  minutes: 17,
  body: [
    { h: 'Written for 03:00' },
    { compare: {
      yes: { title: 'Usable', items: ['One page per situation', 'Safety first, then the questions to ask', 'Clear: what the agent may do, what goes to the leader', 'Escalation chain with wait times', 'A template line for the record'] },
      no: { title: 'Not used', items: ['A 40-page document', 'Safety buried on page 12', '"Use judgment" with no examples', 'No names or wait times', 'No guide to the record'] }
    } },
    { h: 'Decision guide: can it wait?' },
    { table: { head: ['Example', 'Guide answer', 'Why'], rows: [
      ['Red stop-engine lamp on the shoulder', 'Act now', 'Safety, then escalate'],
      ['Frozen load, box temperature rising', 'Act now', 'Cargo at risk'],
      ['Minor lamp, truck parked at home', 'Wait', 'Nothing lost'],
      ['Unsure', 'Escalate', 'Doubt goes to the leader']
    ] } },
    { dialog: [
      ['Trainer', 'Which case was hardest last month?'],
      ['Agent', 'A reefer at 33°F with a dry load. The guide didn\'t say.'],
      ['Trainer', 'Good. Let\'s add a line on dry loads in reefers.']
    ] },
    { msg: { kind: 'note', title: 'Train and check', text: 'Shadow, then work with a leader on call, then alone. Check a few notes and handoffs each week. Say what was good, not only what was missing.' } }
  ],
  practiceTitle: 'Write the procedure',
  practice: [
    { h: '1. In or out of the page?' },
    { exercise: { type: 'classify', prompt: 'Does it belong on a one-page procedure?', categories: ['On the page', 'Leave off'], items: [
      { text: 'Safety questions first', answer: 'On the page', why: 'The page starts with safety.' },
      { text: 'What the agent may do', answer: 'On the page', why: 'It makes the agent\'s authority clear.' },
      { text: 'Escalation chain and wait time', answer: 'On the page', why: 'Who next, and when.' },
      { text: 'Company history of the fleet', answer: 'Leave off', why: 'Not used at 03:00.' }
    ] } },
    { h: '2. Order the page' },
    { exercise: { type: 'order', prompt: 'Order a one-page procedure.', items: ['Situation', 'Safety first', 'Questions to ask', 'You may / escalate to', 'Record to write'] } },
    { h: '3. Improve the guide' },
    { exercise: { type: 'choose', prompt: 'Agents keep escalating the same unclear case. Best fix?', options: [
      { text: 'Add an example of that case to the decision guide', correct: true, why: 'Examples from your fleet.' },
      { text: 'Tell agents to stop escalating unclear cases', correct: false, why: 'Doubt should go up.' },
      { text: 'Make the procedure longer with more general rules', correct: false, why: 'Length isn\'t clarity; add a clear rule for the case.' },
      { text: 'Leave it, since leaders can handle the calls', correct: false, why: 'Fix the guide so agents can decide.' }
    ] } },
    { h: '4. Training path' },
    { exercise: { type: 'order', prompt: 'Order the training path for a new agent.', items: ['Shadow an agent', 'Work with a leader on call', 'Work alone', 'Weekly check of notes and handoffs'] } }
  ],
  checks: [
    { t: 'scenario', q: 'Who should review a draft decision guide?', o: ['The agents who use it', 'The vendors on the list', 'The customers of the fleet', 'A lawyer, before anyone else'], a: 0, e: 'Agents know the hard cases.' },
    { t: 'scenario', q: 'A procedure says "use judgment" for warm reefers. The gap is:', o: ['No examples from your own fleet', 'It isn\'t at least ten pages long', 'It doesn\'t name the reefer brand', 'It isn\'t written in legal terms'], a: 0, e: 'Decision guides need real examples.' },
    { t: 'wwyd', q: 'A weekly check shows a good, complete handoff. You:', o: ['Tell the agent what was good', 'Say nothing, since nothing was wrong', 'Look harder for a small mistake to fix', 'Save the praise for the yearly review'], a: 0, e: 'Feedback includes what was good.' }
  ],
  takeaways: ['One page per situation, safety first.', 'Decision guides with your own examples.', 'Shadow, supervised, alone; check weekly.'],
  tips: ['Review guides with agents.', 'Confirm the After-Hours rows in the escalation matrix.'],
  mistakes: ['Long documents nobody opens at night.', '"Use judgment" with no examples.']
});

deepen('afhexpert.m3.l1', {
  minutes: 18,
  body: [
    { h: 'The missed reefer: asking why' },
    { ol: [
      'Why was the load rejected? The box warmed over the weekend.',
      'Why wasn\'t it acted on? It went in the handoff, not to a leader.',
      'Why? The agent followed the procedure.',
      'Why did the procedure allow it? It didn\'t mention loaded reefers.',
      'Fix: update the procedure and add the case to training.'
    ] },
    { compare: {
      yes: { title: 'Blameless language', items: ['"The procedure didn\'t cover loaded reefers."', '"The leader\'s phone had no backup."', '"Timeline: 01:15 box 41°F; 01:45 43°F."'] },
      no: { title: 'Blame language', items: ['"The agent was careless."', '"The leader ignored us."', '"Someone messed up."'] }
    } },
    { h: 'Action list' },
    { table: { head: ['Action', 'Owner', 'Date'], rows: [
      ['Update procedure for loaded reefers', 'AH team leader', '1 week'],
      ['Add case to agent training', 'Trainer', '2 weeks'],
      ['Check the change worked', 'AH team leader', 'Next review']
    ] } }
  ],
  practiceTitle: 'Run the review',
  practice: [
    { h: '1. Person or system?' },
    { exercise: { type: 'classify', prompt: 'Sort each fix.', categories: ['Weak (person)', 'Strong (system)'], items: [
      { text: 'Tell the agent to be careful', answer: 'Weak (person)', why: 'Doesn\'t change the system.' },
      { text: 'Reefer guide with temperature thresholds', answer: 'Strong (system)', why: 'A guide helps every agent, every night.' },
      { text: 'Remind leaders to answer', answer: 'Weak (person)', why: 'Hope, not a change.' },
      { text: 'Tested backup chain with a set wait time', answer: 'Strong (system)', why: 'Works when a leader doesn\'t answer.' }
    ] } },
    { h: '2. Order the review' },
    { exercise: { type: 'order', prompt: 'Order the five review steps.', items: ['Timeline', 'What happened', 'Why', 'Actions', 'Follow-up'] } },
    { h: '3. Fact or judgment?' },
    { exercise: { type: 'classify', prompt: 'Sort each line for the "What happened" step.', categories: ['Fact', 'Judgment'], items: [
      { text: '"Handoff at 06:50 listed the reefer."', answer: 'Fact', why: 'It comes from the record.' },
      { text: '"The agent didn\'t care."', answer: 'Judgment', why: 'It\'s blame, not a fact.' },
      { text: '"Leader\'s phone: 2 missed calls at 02:10."', answer: 'Fact', why: 'It comes from phone records.' },
      { text: '"The night was badly run."', answer: 'Judgment', why: 'It\'s an opinion, not a fact.' }
    ] } },
    { h: '4. What to review' },
    { exercise: { type: 'multi', prompt: 'What is worth reviewing? Select all that apply.', options: [
      { text: 'Incidents that went wrong', correct: true, why: 'Reviews help stop repeats.' },
      { text: 'Near misses', correct: true, why: 'Easier to talk about.' },
      { text: 'Good calls', correct: true, why: 'Good calls show what works.' },
      { text: 'Rumours about who was to blame', correct: false, why: 'Rumours aren\'t facts, so they don\'t help the review.' },
      { text: 'Who was on shift, to rank the agents', correct: false, why: 'Reviews look at the system, not at ranking people.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'An agent followed an outdated procedure and a load was lost. The review should mainly:', o: ['Update the procedure and training', 'Warn the agent and close the case', 'Find the person who wrote the procedure', 'Record the loss and move on quickly'], a: 0, e: 'Fix the system so it can\'t happen again.' },
    { t: 'scenario', q: 'Where does the review timeline come from?', o: ['Case notes and phone records', 'What people remember a week later', 'The customer\'s complaint email', 'The vendor\'s account of the night'], a: 0, e: 'Records, not memory.' },
    { t: 'wwyd', q: 'A month after a change, nobody has checked it. You:', o: ['Do the follow-up: did the change work?', 'Assume it worked since no one complained', 'Start a new review of a different case', 'Close the action list as fully complete'], a: 0, e: 'Follow-up is the last step.' }
  ],
  takeaways: ['Blameless: facts, not judgments.', 'Ask why until you reach the system.', 'Actions need owners, dates and a follow-up.'],
  tips: ['Build the timeline from records.', 'Review near misses and good calls too.'],
  mistakes: ['Stopping at "the agent made a mistake".', 'Actions with no owner or date.']
});

deepen('afhexpert.m3.l2', {
  minutes: 17,
  body: [
    { h: 'Reading the numbers' },
    { table: { head: ['Measure', 'Looks good if…', 'But check…'], rows: [
      ['Time to first action', 'Falling', 'Fast but wrong is worse'],
      ['Complete notes', 'Rising', 'Sample notes; "complete" is defined'],
      ['Handoff on time', 'Rising', 'Missing cases matter more than format'],
      ['Escalations not needed', 'Falling', 'Never punish one made in doubt'],
      ['Avoidable spend', 'Falling', 'Compare with cost prevented']
    ] } },
    { msg: { kind: 'bad', title: 'A target that backfires', text: '"Cut escalations by 30%." Agents escalate less, including when they should. A missed escalation costs far more than an extra call.' } },
    { msg: { kind: 'good', title: 'A better target', text: '"Every case note complete, every promised callback kept." Rewards good judgment and complete information.' } },
    { h: 'Trend or one night?' },
    { compare: {
      yes: { title: 'Trend (procedure, training or staffing)', items: ['Callbacks missed on most weekends', 'Notes incomplete for three months', 'Spend rising each month'] },
      no: { title: 'One night (a review)', items: ['One missed callback in a storm', 'One late handoff', 'One expensive tow'] }
    } }
  ],
  practiceTitle: 'Use the measures',
  practice: [
    { h: '1. Match the measure' },
    { exercise: { type: 'classify', prompt: 'What does each measure show?', categories: ['Speed', 'Quality', 'Cost', 'Reliability'], items: [
      { text: 'Time from first call to first action', answer: 'Speed', why: 'It measures response speed.' },
      { text: 'Share of cases with a complete note', answer: 'Quality', why: 'It measures note quality.' },
      { text: 'Spend later judged avoidable', answer: 'Cost', why: 'It measures cost control.' },
      { text: 'Promised callbacks kept', answer: 'Reliability', why: 'It measures reliability for drivers.' }
    ] } },
    { h: '2. Trend or one night?' },
    { exercise: { type: 'classify', prompt: 'Sort each pattern.', categories: ['Trend', 'One night'], items: [
      { text: 'Notes incomplete for three months', answer: 'Trend', why: 'A lasting trend points to procedure or training.' },
      { text: 'One expensive tow in a storm', answer: 'One night', why: 'A single night; review it, but it isn\'t a trend.' },
      { text: 'Callbacks missed most weekends', answer: 'Trend', why: 'A weekend trend raises a staffing question.' },
      { text: 'One late handoff', answer: 'One night', why: 'A single night; review it.' }
    ] } },
    { h: '3. Before you track' },
    { exercise: { type: 'choose', prompt: 'You want to track "complete notes". First step?', options: [
      { text: 'Define which key fields make a note complete', correct: true, why: 'Define the measure before counting.' },
      { text: 'Start counting and define it later if needed', correct: false, why: 'Numbers mean nothing without a definition.' },
      { text: 'Ask agents to rate their own notes each night', correct: false, why: 'Self-ratings aren\'t a defined measure.' },
      { text: 'Count the words in each note as a measure', correct: false, why: 'A long note can still miss key fields.' }
    ] } },
    { h: '4. Share the results' },
    { exercise: { type: 'choose', prompt: 'Monthly results are in. What next?', options: [
      { text: 'Share with the team and ask what would help', correct: true, why: 'They know the causes.' },
      { text: 'Keep them with managers to avoid worrying agents', correct: false, why: 'Share results so agents can improve.' },
      { text: 'Rank agents by number of escalations made', correct: false, why: 'Ranking by escalations punishes escalating.' },
      { text: 'Wait a full year before looking at the trend', correct: false, why: 'Look monthly so problems are caught early.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Time to first action fell, but more repairs were wrong. The reading?', o: ['Fast but wrong is worse', 'The desk improved overall', 'Speed matters more than repairs', 'The measure should be removed'], a: 0, e: 'Read speed together with quality.' },
    { t: 'wwyd', q: 'A manager wants to cut escalations by 30%. You suggest:', o: ['Reward complete notes and kept callbacks', 'Lower escalations by stricter rules first', 'Ask agents to escalate after a longer wait', 'Count escalations per agent each week'], a: 0, e: 'Measures change behaviour; reward good judgment.' },
    { t: 'scenario', q: 'Avoidable spend went up. What should you compare it with?', o: ['The cost of what was prevented', 'Last year\'s total fuel spend', 'The vendor\'s average invoice', 'The number of agents on shift'], a: 0, e: 'Spend means more beside what it prevented.' }
  ],
  takeaways: ['Few measures, defined first, that agents influence.', 'Never punish an escalation made in doubt.', 'Look monthly; act on trends, review single nights.'],
  tips: ['Pair speed with quality.', 'Share results and ask the team.'],
  mistakes: ['Targets on fewer escalations.', 'Tracking measures nobody defined.']
});

/* ===================== Round 4c: Maintenance Advanced and Expert ===================== */
/* ---------- Advanced: Preventive Maintenance ---------- */
deepen('advanced.m1.l1', {
  minutes: 17,
  body: [
    { h: 'Whichever comes first, worked' },
    { table: { head: ['Unit', 'Interval', 'Since last PM', 'Due?'], rows: [
      ['T-140 (long haul)', '25,000 mi or 6 months', '14,000 mi, 6 months', 'Yes: time limit reached'],
      ['T-152 (long haul)', '25,000 mi or 6 months', '25,300 mi, 4 months', 'Yes: mileage reached'],
      ['RF-08 reefer unit', 'Engine hours', 'Hours at the limit', 'Yes: hours, not miles'],
      ['TR-702 trailer', 'Annual inspection', '13 months', 'Overdue: compliance issue']
    ] } },
    { compare: {
      yes: { title: 'Interval fits the duty cycle', items: ['Heavy idling or PTO work: engine hours', 'Steady over-the-road miles: mileage', 'Low-mileage units and trailers: time', 'Set from manufacturer advice, duty cycle and oil analysis'] },
      no: { title: 'Interval copied blindly', items: ['Long-haul miles on short-haul, idling trucks', 'Mileage only on a trailer that barely moves', 'Another fleet\'s schedule with no review'] }
    } },
    { tabs: [
      { label: 'PM A', body: ['Oil and filter, lube, safety inspection of brakes, tires, lights.'] },
      { label: 'PM B', body: ['PM A plus additional filters (fuel, air) and more detailed inspections.'] },
      { label: 'PM C', body: ['Comprehensive: may include coolant or transmission fluids, valve adjustment, per manufacturer schedule.'] }
    ] }
  ],
  practiceTitle: 'Plan the PM',
  practice: [
    { h: '1. Which trigger fits?' },
    { exercise: { type: 'classify', prompt: 'Match each unit to the best PM trigger.', categories: ['Mileage', 'Time', 'Engine hours'], items: [
      { text: 'Over-the-road tractor running steady miles', answer: 'Mileage', why: 'Steady highway miles are what wear the engine and brakes, so PM runs on miles.' },
      { text: 'Trailer that sits at a drop yard', answer: 'Time', why: 'It barely moves, so a calendar trigger keeps it from going years without service.' },
      { text: 'Reefer unit', answer: 'Engine hours', why: 'The refrigeration unit runs while parked, so its hour meter shows the real wear.' },
      { text: 'Truck running PTO equipment', answer: 'Engine hours', why: 'The engine works hard while parked, so hours show wear that miles miss.' }
    ] } },
    { h: '2. Which PM level?' },
    { exercise: { type: 'classify', prompt: 'Which PM level usually includes each item?', categories: ['PM A', 'PM B', 'PM C'], items: [
      { text: 'Oil and filter, lube, brake and tire check', answer: 'PM A', why: 'These basics happen at every PM A, the shortest interval.' },
      { text: 'Fuel and air filters added', answer: 'PM B', why: 'PM A plus filters.' },
      { text: 'Valve adjustment per manufacturer schedule', answer: 'PM C', why: 'Major, less frequent work like valves sits in the deepest service, PM C.' }
    ] } },
    { h: '3. Due or not?' },
    { exercise: { type: 'extract', prompt: 'Read the record and answer.', sourceLabel: 'PM record', source: 'T-161 PM A: every 15,000 miles or 4 months, whichever comes first.\nLast PM A: 4 months ago.\nMiles since: 9,800.', fields: [
      { label: 'Is it due? (yes/no)', accept: ['yes', 'y'] },
      { label: 'Which limit was reached? (miles/time)', accept: ['time', 'months', 'the time limit'] }
    ] } },
    { h: '4. Why PM?' },
    { exercise: { type: 'choose', prompt: 'Why does a planned PM usually cost less than a reactive repair?', options: [
      { text: 'Failures come at a worse time, place and price', correct: true, why: 'Reactive repairs cost more.' },
      { text: 'Shops give large discounts on planned work', correct: false, why: 'Not the reason given.' },
      { text: 'PMs remove the need for annual inspections', correct: false, why: 'The annual inspection is a separate legal requirement; PMs don\'t replace it.' },
      { text: 'Drivers prefer planned stops to breakdowns', correct: false, why: 'True, but not the cost reason.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'T-152\'s PM B is 25,000 miles or 6 months. It has run 25,300 miles in 4 months. Is it due?', o: ['Yes, the mileage limit came first', 'No, six months haven\'t passed yet', 'Only once both limits are reached', 'No, a 300-mile margin is allowed'], a: 0, e: 'Whichever comes first: the mileage limit.' },
    { t: 'scenario', q: 'A reefer unit\'s PM is best triggered by:', o: ['Engine hours', 'Trailer miles', 'Calendar year end', 'Driver request'], a: 0, e: 'Reefer units run while the trailer is parked.' },
    { t: 'wwyd', q: 'Where should a fleet\'s PM intervals come from?', o: ['Manufacturer advice, duty cycle and oil analysis', 'A long-haul fleet\'s published schedule, as is', 'The shop that charges the lowest rate', 'What the drivers think feels about right'], a: 0, e: 'Intervals vary by fleet; set them from evidence.' }
  ],
  takeaways: ['PM is planned service before failure; reactive costs more.', 'Mileage, time or engine hours, whichever comes first.', 'An expired annual inspection is a compliance issue.'],
  tips: ['Match the trigger to the duty cycle.', 'Check trailers and low-mileage units by date.'],
  mistakes: ['Copying another fleet\'s intervals.', 'Tracking only miles on units that idle.']
});

deepen('advanced.m1.l2', {
  minutes: 17,
  body: [
    { h: 'Work the board right to left' },
    { table: { head: ['Unit', 'Status', 'Issue', 'Action'], rows: [
      ['TR-415', 'Overdue', 'Annual inspection expired yesterday', 'First: may not be permitted to operate'],
      ['T-109', 'Overdue', 'Oil change 3,000 mi over', 'Next: cost risk, schedule now'],
      ['T-122', 'Due', 'PM A at interval', 'Schedule this week'],
      ['T-130', 'Due soon', 'PM in ~2,000 mi', 'Plan around loads and home time']
    ] } },
    { dialog: [
      ['Coordinator', 'T-109 is 4,000 miles overdue. It keeps getting long runs.'],
      ['Dispatcher', 'It\'s my best truck for those lanes.'],
      ['Coordinator', 'Can we route its next load past the shop, or swap it for a run that ends near home time? I\'ll book the bay.']
    ] },
    { compare: {
      yes: { title: 'Find why it\'s overdue', items: ['Dispatch couldn\'t release it: plan with dispatch', 'Shop had no capacity: book another slot or shop', 'Driver never came in: confirm with the driver'] },
      no: { title: 'Just chase it', items: ['"Bring it in" with no plan', 'Same reminder every week', 'Escalating without knowing the cause'] }
    } },
    { msg: { kind: 'note', title: 'History pays', text: 'T-133 needs a starter; history shows one fitted 9 months ago. Repeat failure, possibly under parts warranty. Check before approving.' } }
  ],
  practiceTitle: 'Run the PM board',
  practice: [
    { h: '1. Status' },
    { exercise: { type: 'classify', prompt: 'Which status fits?', categories: ['OK', 'Due soon', 'Due', 'Overdue'], items: [
      { text: 'Not due for months', answer: 'OK', why: 'Nothing to book yet; just keep watching the reading.' },
      { text: 'Within the next 2,000 mi or 2 weeks', answer: 'Due soon', why: 'Close enough to book a slot with dispatch now.' },
      { text: 'At interval now', answer: 'Due', why: 'It has reached the interval, so schedule it this week.' },
      { text: 'Past interval', answer: 'Overdue', why: 'It has run past the interval; book it before other planned work.' }
    ] } },
    { h: '2. Order the board' },
    { exercise: { type: 'order', prompt: 'Order these units by priority.', items: ['Expired annual inspection', 'Oil change 3,000 mi overdue', 'PM due this week', 'PM due soon'] } },
    { h: '3. Fix the cause' },
    { exercise: { type: 'classify', prompt: 'Match the reason a unit is overdue to the fix.', categories: ['Plan with dispatch', 'Find shop capacity', 'Confirm with the driver'], items: [
      { text: 'Truck kept on long runs', answer: 'Plan with dispatch', why: 'Dispatch must release the truck, so plan the stop with them.' },
      { text: 'Shop fully booked', answer: 'Find shop capacity', why: 'Another slot or shop.' },
      { text: 'Driver missed the appointment', answer: 'Confirm with the driver', why: 'Ask the driver why before rebooking, or it will happen again.' }
    ] } },
    { h: '4. Use the history' },
    { exercise: { type: 'multi', prompt: 'What can service history tell you? Select all that apply.', options: [
      { text: 'What is coming due', correct: true, why: 'Past services show when the next ones fall due.' },
      { text: 'What keeps failing', correct: true, why: 'The same repair showing up again points to a root cause.' },
      { text: 'What might be under warranty', correct: true, why: 'Recently replaced parts may still be covered.' },
      { text: 'Which driver caused a failure', correct: false, why: 'Not what history shows.' },
      { text: 'Which vendor will quote lowest next time', correct: false, why: 'History shows past repairs and costs, not future quotes.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Why does an expired annual inspection outrank a late oil change?', o: ['It is a compliance issue; the unit may not run', 'Inspections cost more than oil changes do, by far', 'Oil changes can wait as long as needed', 'The safety team sets the PM board order'], a: 0, e: 'Late oil is cost risk; expired inspection is compliance.' },
    { t: 'wwyd', q: 'A unit is overdue because the shop had no capacity. You:', o: ['Book another slot or another shop', 'Ask dispatch to stop giving it loads', 'Remind the driver to come in sooner', 'Mark it OK until the shop is free'], a: 0, e: 'Fix depends on the cause.' },
    { t: 'scenario', q: 'In a typical example, "due soon" means within the next:', o: ['2,000 miles or 2 weeks', '200 miles or 2 days', '20,000 miles or a year', 'Shift, before the driver leaves'], a: 0, e: 'A planning window to fit around loads.' }
  ],
  takeaways: ['Work the board: overdue, due, then due soon.', 'Overdue inspections are compliance; late oil is cost.', 'Find why a unit is overdue; fix that.'],
  tips: ['Plan due-soon units into next week\'s loads.', 'Check history for repeat parts before approving.'],
  mistakes: ['Sending the same reminder each week.', 'Ignoring a part fitted months ago.']
});

/* ---------- Advanced: Diagnostics ---------- */
deepen('advanced.m2.l1', {
  minutes: 17,
  body: [
    { h: 'A code call, done well' },
    { dialog: [
      ['Driver', 'Amber lamp just came on. Says DPF something.'],
      ['Coordinator', 'Can you read me the full code text? Is it active?'],
      ['Driver', 'SPN 3251, FMI 0. Active. No speed limit yet.'],
      ['Coordinator', 'When did it start, and what were you doing?'],
      ['Driver', 'About ten minutes ago, climbing a grade.'],
      ['Coordinator', 'Thanks. I\'ll pull the telematics snapshot and call the shop.']
    ] },
    { table: { head: ['Part', 'Means', 'Example'], rows: [
      ['SPN', 'What is affected', '3251'],
      ['FMI', 'How it is out of range', '0'],
      ['Active / inactive', 'Happening now, or stored from before', 'Active'],
      ['Lamp colour', 'Urgency', 'Amber: diagnose soon']
    ] } },
    { compare: {
      yes: { title: 'Code as a clue', items: ['"Code points to the DPF sensor area; please test before replacing."', 'Collect code, status, lamp, derate, timing and snapshot'] },
      no: { title: 'Code as a diagnosis', items: ['"Code says sensor, fit a new sensor."', 'Ordering parts before anyone tests'] }
    } }
  ],
  practiceTitle: 'Read the lamp and code',
  practice: [
    { h: '1. Lamp colours' },
    { exercise: { type: 'classify', prompt: 'How urgent is each lamp?', categories: ['Red', 'Amber', 'Green / blue'], items: [
      { text: 'STOP ENGINE', answer: 'Red', why: 'Stop safely as soon as possible.' },
      { text: 'CHECK ENGINE', answer: 'Amber', why: 'Amber means book a diagnosis soon; the truck can usually keep running.' },
      { text: 'DEF warning', answer: 'Amber', why: 'An amber DEF warning needs attention before it becomes a derate.' },
      { text: 'A system is on or active', answer: 'Green / blue', why: 'Green and blue lamps only show something is switched on.' }
    ] } },
    { h: '2. Collect the facts' },
    { exercise: { type: 'multi', prompt: 'What do you collect with a code? Select all that apply.', options: [
      { text: 'Exact SPN and FMI', correct: true, why: 'SPN says what is affected and FMI how; together they are the code.' },
      { text: 'Active or inactive', correct: true, why: 'Active means it\'s happening now; inactive is history.' },
      { text: 'Derate or speed limit', correct: true, why: 'A derate changes whether and how far the truck can run.' },
      { text: 'When it started and what the driver was doing', correct: true, why: 'Conditions at the time help the technician reproduce the fault.' },
      { text: 'The driver\'s guess at the part to replace', correct: false, why: 'Write it down as an opinion; only testing confirms the part.' },
      { text: 'The code\'s text description instead of the numbers', correct: false, why: 'Descriptions vary by make; SPN and FMI identify the fault exactly.' }
    ] } },
    { h: '3. Read the code' },
    { exercise: { type: 'extract', prompt: 'Read the telematics line.', sourceLabel: 'Telematics alert', source: 'T-120 · SPN 3251 · FMI 0 · ACTIVE · amber lamp · no derate', fields: [
      { label: 'SPN', accept: ['3251'] },
      { label: 'FMI', accept: ['0'] },
      { label: 'Active or inactive?', accept: ['active'] }
    ] } },
    { h: '4. The vendor\'s offer' },
    { exercise: { type: 'choose', prompt: 'The vendor wants to fit a new sensor based on the code alone. You:', options: [
      { text: 'Ask them to test first; a code is a clue', correct: true, why: 'Wiring or connectors can cause it.' },
      { text: 'Approve it, since the code names the sensor', correct: false, why: 'Code isn\'t a diagnosis.' },
      { text: 'Clear the code and send the truck on its way', correct: false, why: 'Clearing hides the code; the fault is still there.' },
      { text: 'Order two sensors to be safe on stock levels', correct: false, why: 'Buying parts before testing wastes money if the cause is wiring.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'In a fault code reading, which question does the SPN number answer?', o: ['What is affected', 'How it is out of range', 'How urgent the lamp is', 'Which shop must repair it'], a: 0, e: 'The SPN names what is affected; the FMI says how it is out of range.' },
    { t: 'scenario', q: 'An inactive code means:', o: ['It was stored earlier, not happening now', 'The engine control module itself has failed', 'The truck must stop immediately', 'The repair was already completed'], a: 0, e: 'Inactive codes are historical.' },
    { t: 'wwyd', q: 'A red STOP ENGINE lamp comes on. You tell the driver:', o: ['Stop safely as soon as possible', 'Drive to the next shop on the list', 'Read the code and keep driving', 'Wait for the lamp to turn amber'], a: 0, e: 'Red is serious.' }
  ],
  takeaways: ['Lamp colour is the first clue to urgency.', 'SPN is what; FMI is how.', 'A code is a clue, not a diagnosis.'],
  tips: ['Ask for the code text exactly as shown.', 'Pull the telematics snapshot before calling the shop.'],
  mistakes: ['Approving parts from a code alone.', 'Forgetting to ask about derate.']
});

deepen('advanced.m2.l2', {
  minutes: 17,
  body: [
    { h: 'Symptom to cause' },
    { table: { head: ['Layer', 'T-120 example', 'Who confirms'], rows: [
      ['Symptom', 'Low power, amber DPF lamp', 'Driver'],
      ['Code', 'SPN 3251 FMI 0, high DPF pressure', 'Telematics / ECM'],
      ['Finding', 'DPF heavily loaded', 'Technician'],
      ['Cause', 'Failed regens due to faulty sensor', 'Technician, after tests']
    ] } },
    { h: 'Turning the report into an update' },
    { compare: {
      yes: { title: 'Strong dispatch update', items: ['"Two cases: if the regen works, ready 17:00 today. If not, the DPF comes off for cleaning and I\'ll get a new ETR."'] },
      no: { title: 'Weak dispatch update', items: ['"Ready 17:00." (drops plan B)', '"Shop is working on it." (no ETR)'] }
    } },
    { dialog: [
      ['Coordinator', 'Is the sensor confirmed, or still being tested?'],
      ['Technician', 'Confirmed failed. The DPF load is the result.'],
      ['Coordinator', 'Parts in stock? And any other findings before release?'],
      ['Technician', 'Sensor\'s here. Nothing else so far.']
    ] }
  ],
  practiceTitle: 'Read the report',
  practice: [
    { h: '1. Symptom or cause?' },
    { exercise: { type: 'classify', prompt: 'Sort each item.', categories: ['Symptom', 'Cause'], items: [
      { text: 'Low power', answer: 'Symptom', why: 'Low power is what the driver feels: a symptom.' },
      { text: 'Failed outlet temperature sensor', answer: 'Cause', why: 'A failed part that produced the problem is a cause.' },
      { text: 'Amber DPF lamp', answer: 'Symptom', why: 'A lamp is something you see: a symptom.' },
      { text: 'Cracked hose', answer: 'Cause', why: 'A damaged part found during repair is a cause.' }
    ] } },
    { h: '2. Pull from the report' },
    { exercise: { type: 'extract', prompt: 'Read the report and answer.', sourceLabel: 'Diagnostic report T-120', source: 'Findings: DPF outlet temperature sensor failed. DPF loaded.\nRecommendation: Replace sensor, perform parked regen. If pressure remains high, remove DPF for cleaning.\nEst.: 3.2 h labor + sensor. ETR: today 17:00 (if regen successful).', fields: [
      { label: 'Labor hours estimated', accept: ['3.2', '3.2 h', '3.2 hours'] },
      { label: 'ETR if the regen works', accept: ['17:00', '17:00 today', 'today 17:00', '5 pm', '5pm'] },
      { label: 'Plan B part removed for cleaning', accept: ['dpf', 'the dpf'] }
    ] } },
    { h: '3. Your role' },
    { exercise: { type: 'classify', prompt: 'Is each question yours to ask?', categories: ['Coordinator question', 'Technician\'s job'], items: [
      { text: 'What is confirmed versus still being tested?', answer: 'Coordinator question', why: 'It tells you how solid the ETR is.' },
      { text: 'Are parts in stock?', answer: 'Coordinator question', why: 'Parts availability often decides the ETR.' },
      { text: 'How exactly will you test the sensor?', answer: 'Technician\'s job', why: 'Stay in your lane.' },
      { text: 'Is this related to a prior repair?', answer: 'Coordinator question', why: 'A link to a past repair can mean warranty or a missed cause.' }
    ] } },
    { h: '4. Safe to release?' },
    { exercise: { type: 'choose', prompt: 'Before release, which question still matters most?', options: [
      { text: 'Are there other findings that affect safety?', correct: true, why: 'Safe to operate after repair.' },
      { text: 'Which brand of sensor did you choose to fit?', correct: false, why: 'Brand choice is the shop\'s, within your approved part type.' },
      { text: 'Could you test the sensor a different way?', correct: false, why: 'Test methods are the technician\'s expertise.' },
      { text: 'Can the invoice be split into two parts?', correct: false, why: 'Splitting invoices doesn\'t affect whether the truck is safe.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'One symptom, low power, can have:', o: ['Many different causes', 'One cause, the DPF', 'No cause unless coded', 'A cause the driver names'], a: 0, e: 'Same symptom, many causes.' },
    { t: 'wwyd', q: 'The report has a plan A and a plan B. Your dispatch update gives:', o: ['Both ETRs, with the condition', 'Plan A\'s ETR as if it were certain', 'No ETR until the job is finished', 'Plan B\'s ETR, since it is safer'], a: 0, e: 'Share both cases.' },
    { t: 'scenario', q: 'Why ask whether a repair relates to prior work?', o: ['Possible warranty or repeat failure', 'To decide which technician to blame', 'To make the invoice look smaller', 'So the shop can skip diagnostics'], a: 0, e: 'Repeats and warranty change the decision.' }
  ],
  takeaways: ['Symptom is observed; cause produced it.', 'Read reports for confirmed vs tested, plan B and ETR.', 'Ask coordinator questions; leave testing to technicians.'],
  tips: ['Give dispatch both ETRs when there is a plan B.', 'Ask about other findings before release.'],
  mistakes: ['Passing plan A\'s ETR as certain.', 'Telling technicians how to test.']
});

deepen('advanced.m2.l3', {
  minutes: 17,
  body: [
    { h: 'Which units load their DPF?' },
    { compare: {
      yes: { title: 'Helps passive regen', items: ['Long, steady highway runs', 'Hot exhaust for long periods'] },
      no: { title: 'Works against it', items: ['Heavy idling', 'Short hauls and stop-start work'] }
    } },
    { h: 'Three calls, three answers' },
    { table: { head: ['Call', 'Likely meaning', 'Your answer'], rows: [
      ['Regen or HEST lamp while driving', 'Active regen, usually normal', 'Reassure; note it'],
      ['Dash asks for a parked regen', 'Stationary regen requested', 'Do it; ignoring can lead to a derate'],
      ['DEF warning and low power at 5°F after start-up', 'Possible frozen DEF; tanks and lines are heated', 'Ask about warm-up time and coordinate with the shop'],
      ['DEF put in the fuel tank', 'Contamination', 'Do not run it; costly repair']
    ] } },
    { dialog: [
      ['Driver', 'Dash wants a parked regen. I\'ve got an appointment in two hours.'],
      ['Coordinator', 'Please do the regen now. If it\'s ignored, a derate can follow and you\'ll miss the appointment anyway. I\'ll tell dispatch.']
    ] },
    { msg: { kind: 'bad', title: 'Cleared, not fixed', text: 'Third forced regen this month on T-120. If the DPF keeps loading, something upstream is wrong: a sensor, an injector, EGR or the duty cycle.' } }
  ],
  practiceTitle: 'Aftertreatment calls',
  practice: [
    { h: '1. Which regen?' },
    { exercise: { type: 'classify', prompt: 'Match each description.', categories: ['Passive', 'Active', 'Parked'], items: [
      { text: 'Soot burns off on a steady highway run', answer: 'Passive', why: 'Hot exhaust from steady driving burns soot without help: passive.' },
      { text: 'System raises exhaust temperature while driving', answer: 'Active', why: 'Regen lamp may show.' },
      { text: 'Started while the truck is stationary', answer: 'Parked', why: 'A parked regen runs with the truck stopped and takes time.' }
    ] } },
    { h: '2. DEF facts' },
    { exercise: { type: 'extract', prompt: 'Fill in the DEF facts.', sourceLabel: 'DEF card', source: 'DEF is 32.5% urea; the rest is deionized water. It freezes at about 12°F (−11°C). Tanks and lines are heated.', fields: [
      { label: 'Urea percentage', accept: ['32.5', '32.5%'] },
      { label: 'Freezing point in °F', accept: ['12', '12°f', '12 f', 'about 12'] }
    ] } },
    { h: '3. Repeat loading' },
    { exercise: { type: 'multi', prompt: 'A DPF keeps loading after regens. What could be upstream? Select all that apply.', options: [
      { text: 'A sensor', correct: true, why: 'A bad sensor can upset the regen and let soot build up.' },
      { text: 'An injector', correct: true, why: 'A leaking injector makes extra soot that loads the DPF.' },
      { text: 'An EGR problem', correct: true, why: 'EGR faults raise soot going into the exhaust.' },
      { text: 'The duty cycle', correct: true, why: 'Idling and short hauls keep the exhaust too cool to burn soot.' },
      { text: 'The colour of the DEF cap', correct: false, why: 'Cap colour has nothing to do with soot loading.' },
      { text: 'Low trailer tire pressure', correct: false, why: 'Tire pressure doesn\'t change how much soot the engine makes.' }
    ] } },
    { h: '4. Driver wants to skip' },
    { exercise: { type: 'choose', prompt: 'The driver wants to skip a requested parked regen. You say:', options: [
      { text: 'Do it now; ignoring it can lead to a derate', correct: true, why: 'Skipping a requested regen leads to a derate and a longer stop later.' },
      { text: 'Keep driving; a highway run will clear it', correct: false, why: 'A parked regen was requested.' },
      { text: 'Clear the code at the next truck stop instead', correct: false, why: 'Clearing a code doesn\'t burn any soot.' },
      { text: 'Skip it this once and report it next week', correct: false, why: 'Soot keeps building, and a derate can hit mid-trip.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A regen lamp shows while driving and the truck runs normally. Usually:', o: ['Active regen, normal', 'A failing DPF, stop now', 'Frozen DEF in the tank', 'An expired inspection'], a: 0, e: 'Active regen can show a lamp; usually normal.' },
    { t: 'wwyd', q: 'A driver says they put DEF in the fuel tank. You:', o: ['Tell them not to run it; call the shop', 'Tell them to top up with diesel and go', 'Ask them to drive to a shop to drain it', 'Have them run a parked regen to clear it'], a: 0, e: 'Contamination is a costly repair; don\'t make it worse.' },
    { t: 'scenario', q: 'A third forced regen in a month tells you:', o: ['Something upstream may still be wrong', 'The regens are fixing the problem well', 'The DEF has frozen in the lines', 'The driver must stop idling'], a: 0, e: 'Clearing codes isn\'t a repair.' }
  ],
  takeaways: ['Highway runs help; idling and short hauls load the DPF.', 'A requested parked regen should be done.', 'Repeat loading means look upstream.'],
  tips: ['Know DEF freezes around 12°F.', 'Track repeat regens per unit.'],
  mistakes: ['Treating a cleared code as a repair.', 'Letting a driver skip a requested regen.']
});

/* ---------- Advanced: Estimates and Approvals ---------- */
deepen('advanced.m3.l1', {
  minutes: 18,
  body: [
    { h: 'Check the maths' },
    { table: { head: ['Line', 'Shown', 'Check', 'Result'], rows: [
      ['Labor: 3.5 h @ $185', '$647.50', '3.5 × 185 = 647.50', 'Correct'],
      ['Labor: 3.5 h @ $185 (other estimate)', '$740.00', '3.5 × 185 = 647.50', 'Error: ask'],
      ['Core charge', '$75.00', 'Refund when old pump returned', 'Track the return'],
      ['Diagnostics at Shop B', '2.0 h', 'Shop A already diagnosed', 'Question it']
    ] } },
    { compare: {
      yes: { title: 'Fair', items: ['Diagnostic time billed once, reasonable', 'Book time for a standard job', 'Core charge refunded when the part goes back', 'Shop supplies capped'] },
      no: { title: 'Question it', items: ['Diagnostics repeated after another shop\'s diagnosis', 'Line totals that don\'t match hours × rate', 'Cores never returned', 'Part prices far from typical'] }
    } },
    { dialog: [
      ['Coordinator', 'Is the water pump new, remanufactured or used? And what warranty comes with it?'],
      ['Shop', 'Remanufactured, 12-month warranty.'],
      ['Coordinator', 'Thanks. I\'ll note it, and make sure the old pump goes back for the core.']
    ] }
  ],
  practiceTitle: 'Read the estimate',
  practice: [
    { h: '1. Which line?' },
    { exercise: { type: 'classify', prompt: 'Sort each item.', categories: ['Labor', 'Parts', 'Core charge', 'Fees'], items: [
      { text: '3.5 h @ $185/h', answer: 'Labor', why: 'Hours times rate is the labor charge.' },
      { text: 'Water pump assembly', answer: 'Parts', why: 'The pump is a part on the parts line.' },
      { text: 'Refundable when old pump is returned', answer: 'Core charge', why: 'A core charge is a deposit you get back for the old part.' },
      { text: 'Fluid disposal', answer: 'Fees', why: 'Disposal is an environmental fee, not labor or parts.' }
    ] } },
    { h: '2. Do the maths' },
    { exercise: { type: 'extract', prompt: 'Check the labor line.', sourceLabel: 'Estimate line', source: 'Replace water pump: 4.0 h @ $185/h. Line total: $740.00', fields: [
      { label: 'Correct labor total ($)', accept: ['740', '740.00', '$740', '$740.00'] },
      { label: 'Is the line right? (yes/no)', accept: ['yes', 'y'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '4.0 × 185 = 740.00. The line matches. On the other estimate, 3.5 h × $185 = $647.50, so $740 was wrong.' }] },
    { h: '3. Questions on parts' },
    { exercise: { type: 'multi', prompt: 'What do you ask about parts? Select all that apply.', options: [
      { text: 'New, remanufactured or used?', correct: true, why: 'Affects price and life.' },
      { text: 'What warranty comes with it?', correct: true, why: 'The warranty decides who pays if the part fails early.' },
      { text: 'Is the price close to typical?', correct: true, why: 'Comparing with typical prices catches overcharges.' },
      { text: 'Which technician will fit it?', correct: false, why: 'Staffing is the shop\'s decision, not a parts question.' },
      { text: 'Which brand the driver prefers', correct: false, why: 'Driver preference doesn\'t decide fit, price or warranty.' }
    ] } },
    { h: '4. Repeated diagnostics' },
    { exercise: { type: 'choose', prompt: 'Shop B bills 2.0 h of diagnostics on a truck Shop A already diagnosed. You:', options: [
      { text: 'Ask why; share Shop A\'s diagnosis', correct: true, why: 'Diagnostics shouldn\'t be duplicated.' },
      { text: 'Approve it, since diagnostic time is legitimate', correct: false, why: 'Diagnostic time is fair once, not twice for the same fault.' },
      { text: 'Refuse to pay Shop A for its diagnosis instead', correct: false, why: 'Shop A did the work.' },
      { text: 'Pay half, as a compromise with Shop B', correct: false, why: 'Ask why first; splitting the difference isn\'t a review.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'How is a labor line calculated?', o: ['Hours × shop rate', 'Parts × shop rate', 'Hours × parts cost', 'A flat fee per job'], a: 0, e: 'Labor = hours × rate.' },
    { t: 'scenario', q: 'Why make sure cores are returned?', o: ['Unreturned cores are lost money', 'The shop needs them for its records', 'Cores must be kept for one year', 'The driver gets the refund money'], a: 0, e: 'The deposit is refunded only when returned.' },
    { t: 'wwyd', q: 'Roadside work comes with a higher rate than the local shop. This is:', o: ['Common; check it is reasonable', 'Fraud; refuse to pay it at once', 'Not allowed under fleet rules', 'A core charge under a new name'], a: 0, e: 'Roadside and after-hours often carry premiums.' }
  ],
  takeaways: ['Check hours × rate on every labor line.', 'Diagnostics: legitimate, reasonable, not duplicated.', 'Return cores to get the deposit back.'],
  tips: ['Ask new, reman or used, and the warranty.', 'Compare part prices with typical pricing.'],
  mistakes: ['Approving totals without checking the maths.', 'Forgetting to return cores.']
});

deepen('advanced.m3.l2', {
  minutes: 18,
  body: [
    { h: 'Sort the findings' },
    { table: { head: ['Finding on T-150 brake job', 'Type', 'Handling'], rows: [
      ['Lining below minimum', 'Safety-critical', 'Fix before release; route approval fast'],
      ['Leaking air chamber', 'Safety-critical', 'Fix before release'],
      ['Wiper blades worn', 'Recommended', 'Defer to next PM if safe; document'],
      ['"Replace all four shocks, $1,150", no photos', 'Questionable', 'Ask for photos or measurements']
    ] } },
    { dialog: [
      ['Shop', 'Total is $3,900. We can split it into two invoices under your limit.'],
      ['Coordinator', 'No. My limit is $2,500, so this goes to the fleet manager. I\'ll send it now.']
    ] },
    { compare: {
      yes: { title: 'Warranty, checked early', items: ['Before work starts: age, mileage, component terms', 'Recent parts: possible parts or labor warranty', 'Authorized dealer if the warranty requires it'] },
      no: { title: 'Warranty, too late', items: ['Found after the repair is paid', 'Work at a non-authorized shop that could void it'] }
    } },
    { msg: { kind: 'good', title: 'Approval record', text: 'Who: fleet manager. When: 10:42. How much: $3,900. PO issued.' } }
  ],
  practiceTitle: 'Approve it right',
  practice: [
    { h: '1. Finding type' },
    { exercise: { type: 'classify', prompt: 'Sort each finding.', categories: ['Safety-critical', 'Related / required', 'Recommended', 'Questionable'], items: [
      { text: 'Brake lining below minimum', answer: 'Safety-critical', why: 'Below-minimum brakes make the truck unsafe; fix before release.' },
      { text: 'Hose damaged while replacing water pump', answer: 'Related / required', why: 'Approve with main repair.' },
      { text: 'Minor oil seep', answer: 'Recommended', why: 'A small seep can be deferred if it is safe and monitored.' },
      { text: 'All belts "while we\'re in there" at low mileage', answer: 'Questionable', why: 'Low-mileage parts don\'t usually need replacing; ask for evidence.' }
    ] } },
    { h: '2. Record the approval' },
    { exercise: { type: 'multi', prompt: 'What does every approval record show? Select all that apply.', options: [
      { text: 'Who approved', correct: true, why: 'Names the person accountable for the spend.' },
      { text: 'When', correct: true, why: 'The time shows the approval came before the work.' },
      { text: 'How much', correct: true, why: 'The approved amount is checked against the invoice.' },
      { text: 'The shop\'s opinion of the driver', correct: false, why: 'It has nothing to do with the approval.' },
      { text: 'The driver\'s signature', correct: false, why: 'Drivers don\'t approve spending, so their signature isn\'t the approval.' }
    ] } },
    { h: '3. Check warranty' },
    { exercise: { type: 'multi', prompt: 'Before approving, what do you check for warranty? Select all that apply.', options: [
      { text: 'Vehicle age and mileage', correct: true, why: 'Age and mileage decide if base warranty still applies.' },
      { text: 'Component warranty terms', correct: true, why: 'Engines and other components can have longer coverage.' },
      { text: 'Whether the part was replaced recently', correct: true, why: 'A recently fitted part may have its own parts warranty.' },
      { text: 'The shop\'s hourly rate', correct: false, why: 'The rate matters for cost, not for warranty coverage.' },
      { text: 'How long the driver has worked for you', correct: false, why: 'Warranty follows the vehicle and the part, not the driver.' }
    ] } },
    { h: '4. Over the limit' },
    { exercise: { type: 'choose', prompt: 'A repair is over your approval limit. You:', options: [
      { text: 'Send it to the manager who can approve it', correct: true, why: 'Over your limit means the next approver decides, quickly.' },
      { text: 'Ask the shop to split it into two invoices', correct: false, why: 'Gets around the control.' },
      { text: 'Approve it and tell the manager afterwards', correct: false, why: 'Approving above your limit is outside your authority.' },
      { text: 'Hold it until the manager asks about it', correct: false, why: 'Waiting adds downtime; send it up now.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Worn wiper blades found during a PM, truck otherwise safe. Typical handling:', o: ['Defer to next PM; document', 'Hold the truck until fixed', 'Approve with no record at all', 'Ask for photos and measurements'], a: 0, e: 'Recommended items can wait if safe.' },
    { t: 'scenario', q: 'Why identify warranty before the repair?', o: ['Claims are easier; some need authorized dealers', 'The shop will charge less for the labor hours', 'Warranty only applies to new vehicles', 'It lets you skip the approval limit'], a: 0, e: 'A non-authorized shop could void it.' },
    { t: 'wwyd', q: 'A hose was damaged while replacing the water pump. You usually:', o: ['Approve it with the main repair', 'Defer it to the next PM visit', 'Ask for photos before deciding', 'Refuse, since it wasn\'t the complaint'], a: 0, e: 'Related or required work goes with the main repair.' }
  ],
  takeaways: ['Sort findings: safety, related, recommended, questionable.', 'Respect approval limits; never split invoices.', 'Check warranty before work starts.'],
  tips: ['Ask for photos or measurements on doubtful items.', 'Record who, when and how much on every approval.'],
  mistakes: ['Splitting an invoice to stay under a limit.', 'Finding warranty after paying.']
});

/* ---------- Advanced: Vendors and Tires ---------- */
deepen('advanced.m4.l1', {
  minutes: 17,
  body: [
    { h: 'Closest isn\'t fastest' },
    { table: { head: ['Shop', 'Distance', 'Can start', 'Note'], rows: [
      ['Shop A', '8 mi', 'Tomorrow afternoon', 'Close, but a long wait'],
      ['Shop B', '35 mi', 'In an hour', 'Add tow cost; compare total downtime'],
      ['Dealer', '20 mi', 'Tomorrow', 'Warranty authority for engine emissions repair']
    ] } },
    { dialog: [
      ['Shop', 'Sure, bring it in, we work on those all the time.'],
      ['Coordinator', 'When can you look at it, and how many units are ahead of it?'],
      ['Shop', 'Three ahead. Maybe Thursday.'],
      ['Coordinator', 'Do you have the diagnostic software for this engine? And who will call me with the diagnosis?']
    ] },
    { compare: {
      yes: { title: 'Pick by the job', items: ['Warranty repair: dealer', 'General repair, fast start: independent', 'Tire or minor fix at the unit: mobile', 'Own terminal nearby: in-house'] },
      no: { title: 'Pick by habit', items: ['Nearest shop every time', 'Independent for a warranty repair', 'Mobile service for work needing a lift'] }
    } }
  ],
  practiceTitle: 'Choose the vendor',
  practice: [
    { h: '1. Vendor type' },
    { exercise: { type: 'classify', prompt: 'Which vendor type fits?', categories: ['In-house', 'Dealer', 'Independent', 'Mobile'], items: [
      { text: 'Company terminal shop, lowest cost', answer: 'In-house', why: 'Your own shop: lowest cost and full control of priorities.' },
      { text: 'Warranty authority, factory tools', answer: 'Dealer', why: 'Dealers can do warranty work with brand tools and software.' },
      { text: 'Often faster and cheaper for general repairs', answer: 'Independent', why: 'Independents suit general work; check their capabilities first.' },
      { text: 'Comes to the unit, no lift', answer: 'Mobile', why: 'Mobile service fixes small jobs where the truck sits.' }
    ] } },
    { h: '2. Five questions' },
    { exercise: { type: 'classify', prompt: 'Which area does each question check?', categories: ['Capability', 'Availability', 'Parts', 'Pricing', 'Communication'], items: [
      { text: 'Do you have the diagnostic software?', answer: 'Capability', why: 'Can they do it?' },
      { text: 'How many units are ahead?', answer: 'Availability', why: 'The queue tells you when they can start.' },
      { text: 'Can you get the likely parts quickly?', answer: 'Parts', why: 'Parts access decides how long the truck waits.' },
      { text: 'After-hours premium?', answer: 'Pricing', why: 'Night and weekend premiums change the cost.' },
      { text: 'When will I hear the diagnosis?', answer: 'Communication', why: 'A promised call time keeps updates flowing.' }
    ] } },
    { h: '3. Compare downtime' },
    { exercise: { type: 'choose', prompt: 'Shop A is 10 mi with a 3-day backlog; Shop B is 45 mi and can start today. Both can do it. You:', options: [
      { text: 'Compare total downtime, including the tow', correct: true, why: 'The nearest shop isn\'t fastest if it can\'t start for 3 days.' },
      { text: 'Choose Shop A because the tow is shortest', correct: false, why: 'A short tow saves little against three days waiting.' },
      { text: 'Wait for Shop A to free up an earlier slot', correct: false, why: 'Hope isn\'t a plan.' },
      { text: 'Choose by which shop answers the phone first', correct: false, why: 'Answering first says nothing about cost or speed.' }
    ] } },
    { h: '4. Warranty work' },
    { exercise: { type: 'choose', prompt: 'An emissions repair is covered by engine warranty. Independent starts today, dealer tomorrow.', options: [
      { text: 'Dealer, to keep the warranty claim', correct: true, why: 'Warranty work done elsewhere may not be paid by the maker.' },
      { text: 'Independent, since speed always wins', correct: false, why: 'Could void the warranty.' },
      { text: 'Mobile service, to save the tow cost', correct: false, why: 'Emissions repairs usually need shop equipment.' },
      { text: 'Whichever shop quotes the lower labor rate', correct: false, why: 'Under warranty, the labor rate isn\'t yours to pay.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Which vendor type holds warranty authority?', o: ['Dealer', 'Independent shop', 'Mobile service', 'Tire network'], a: 0, e: 'Dealers have brand tools and warranty authority.' },
    { t: 'wwyd', q: 'A shop says "we work on those all the time." You still ask:', o: ['When can you start, and how many are ahead?', 'Could you lower your labor rate this time?', 'Would you send a mobile truck out instead?', 'Can you skip the diagnosis to save time?'], a: 0, e: 'Availability matters as much as capability.' },
    { t: 'scenario', q: 'What limits mobile service?', o: ['No lift or heavy equipment', 'It can\'t work at night', 'It can\'t change tires', 'It is the slowest option'], a: 0, e: 'Mobile is for work done at the unit.' }
  ],
  takeaways: ['Match vendor type to the job.', 'Ask capability, availability, parts, pricing, communication.', 'Compare total downtime, not distance.'],
  tips: ['Ask how many units are ahead.', 'Send warranty work to an authorized dealer.'],
  mistakes: ['Choosing the nearest shop by habit.', 'Sending warranty work to an independent.']
});

deepen('advanced.m4.l2', {
  minutes: 17,
  body: [
    { h: 'Mobile or shop?' },
    { compare: {
      yes: { title: 'Mobile works', items: ['Tire replacement', 'Lights, connectors, minor air leaks', 'Batteries and jump starts', 'Some laptop diagnostics', 'Minor fluid leaks and hoses'] },
      no: { title: 'Needs a shop', items: ['Major engine or transmission work', 'Work needing a lift or heavy tools', 'Complex electrical or aftertreatment repairs', 'Anything unsafe on a roadside'] }
    } },
    { h: 'Ordering the tow' },
    { msg: { kind: 'good', title: 'Tow request', text: 'Location: I-30 WB, mile 118, right shoulder.\nUnit: tractor + loaded 53\' dry van, ~72,000 lb gross.\nProblem: brakes won\'t release after air loss.\nDestination: confirmed shop.\nBilling: per company procedure.' } },
    { msg: { kind: 'bad', title: 'Tow request', text: '"Truck broke down on I-30, need a tow ASAP."' } },
    { table: { head: ['Option', 'Repair saving', 'Tow billing', 'Decision'], rows: [
      ['Preferred shop, 140 mi', '$300 cheaper', 'Hookup + 140 mi + hours', 'Compare total cost'],
      ['Local shop, 10 mi', '—', 'Hookup + 10 mi', 'Often cheaper overall']
    ] } }
  ],
  practiceTitle: 'Mobile, tow and network',
  practice: [
    { h: '1. Mobile or shop?' },
    { exercise: { type: 'classify', prompt: 'Sort each job.', categories: ['Mobile', 'Shop'], items: [
      { text: 'Flat steer tire', answer: 'Mobile', why: 'A tire service can change it at the roadside.' },
      { text: 'Transmission failure', answer: 'Shop', why: 'Major drivetrain work needs a lift and a shop.' },
      { text: 'Dead battery', answer: 'Mobile', why: 'A mobile tech can jump or replace a battery on site.' },
      { text: 'Complex aftertreatment repair', answer: 'Shop', why: 'It needs shop tools, software and time.' }
    ] } },
    { h: '2. Tow request' },
    { exercise: { type: 'multi', prompt: 'What does the tow company need? Select all that apply.', options: [
      { text: 'Exact location and direction of travel', correct: true, why: 'The wrecker must find the unit safely.' },
      { text: 'Tractor only or with loaded trailer', correct: true, why: 'Decides the wrecker size and equipment.' },
      { text: 'Approximate weight', correct: true, why: 'Heavier loads need a bigger wrecker.' },
      { text: 'What\'s wrong', correct: true, why: 'E.g. brakes that won\'t release change how it is towed.' },
      { text: 'The driver\'s home address', correct: false, why: 'Not relevant, and personal details shouldn\'t be shared.' },
      { text: 'Destination and billing', correct: true, why: 'Where it goes and who pays, so the tow isn\'t held up.' },
      { text: 'The load\'s delivery appointment time', correct: false, why: 'Dispatch needs that; the tow company doesn\'t.' }
    ] } },
    { h: '3. Total cost' },
    { exercise: { type: 'choose', prompt: 'The preferred shop is 140 miles away and $300 cheaper. You:', options: [
      { text: 'Compare tow cost plus repair at both shops', correct: true, why: 'A long tow can cost more.' },
      { text: 'Go to the preferred shop, since it is cheaper', correct: false, why: 'A 140-mile tow can cost more than the $300 saved.' },
      { text: 'Go local without checking any of the costs', correct: false, why: 'Compare tow plus repair at both before deciding.' },
      { text: 'Ask the driver which shop they would prefer', correct: false, why: 'Vendor choice is the coordinator\'s decision.' }
    ] } },
    { h: '4. Build the network' },
    { exercise: { type: 'multi', prompt: 'What goes in a lane vendor list? Select all that apply.', options: [
      { text: 'Shops, tire services, mobile mechanics, towers', correct: true, why: 'Each lane needs every type of help, not just shops.' },
      { text: 'Hours', correct: true, why: 'Opening hours matter most for night and weekend calls.' },
      { text: 'Capabilities', correct: true, why: 'Capabilities show which vendor can do which job.' },
      { text: 'Contacts', correct: true, why: 'Names and numbers save time when a truck is down.' },
      { text: 'Drivers\' home addresses', correct: false, why: 'Private; not vendor data.' },
      { text: 'Each vendor\'s annual revenue', correct: false, why: 'Company size doesn\'t tell you hours, capabilities or who to call.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'How is towing often billed?', o: ['Hookup, mileage and hourly time', 'A flat fee per tow, any distance', 'By the weight of the cargo only', 'By the value of the repair job'], a: 0, e: 'Long tows add up.' },
    { t: 'scenario', q: 'Loaded tractor-trailer combinations need:', o: ['Heavy-duty wreckers, maybe special gear', 'A light-duty tow truck and a wheel dolly', 'A mobile mechanic instead of a tow', 'A trailer swap before any tow'], a: 0, e: 'Heavy-duty wreckers are needed for tractors.' }
  ],
  takeaways: ['Mobile for minor work at the unit; shop for the rest.', 'A complete tow request gets the right wrecker.', 'Build vendor lists along lanes before you need them.'],
  tips: ['Give weight and loaded status on every tow.', 'Compare tow plus repair, not repair alone.'],
  mistakes: ['Vague tow requests.', 'Long tows to save a small repair difference.']
});

deepen('advanced.m4.l3', {
  minutes: 18,
  body: [
    { h: 'Tread limits' },
    { table: { head: ['Position', 'Minimum tread', 'T-140 reading', 'Result'], rows: [
      ['Steer', '4/32 in', '3/32 in', 'Replace'],
      ['Trailer', '2/32 in', '3/32 in', 'Legal; plan replacement'],
      ['Drive', '2/32 in', '5/32 in', 'Legal']
    ] } },
    { h: 'Wear tells a story' },
    { compare: {
      yes: { title: 'Ask about', items: ['Both shoulders worn: inflation (under)', 'Centre wear: inflation (over)', 'Feathered: alignment', 'Cupping: suspension, balance, bearings', 'Flat spot: brake lock-up or skid'] },
      no: { title: 'Don\'t stop at', items: ['"Just replace the tire"', 'Ignoring the cost still waiting: alignment, suspension, inflation'] }
    } },
    { dialog: [
      ['Driver', 'Tire looks low, right side, drive axle 2.'],
      ['Coordinator', 'Inside or outside dual? And what\'s the tire size on the sidewall?'],
      ['Driver', 'Outside. 295/75R22.5.'],
      ['Coordinator', 'Thanks. Sending the tire vendor now with that position.']
    ] }
  ],
  practiceTitle: 'Tires on the desk',
  practice: [
    { h: '1. Wear patterns' },
    { exercise: { type: 'classify', prompt: 'What does each pattern often suggest?', categories: ['Inflation', 'Alignment', 'Suspension / balance', 'Brake lock-up'], items: [
      { text: 'Both shoulders worn', answer: 'Inflation', why: 'Wear on both edges usually means the tire is under-inflated.' },
      { text: 'Centre wear', answer: 'Inflation', why: 'Wear down the middle usually means over-inflation.' },
      { text: 'Feathered, one side', answer: 'Alignment', why: 'Feathering points to alignment: toe or camber.' },
      { text: 'Cupping', answer: 'Suspension / balance', why: 'Scalloped cups point to suspension, balance or bearings.' },
      { text: 'Flat spot', answer: 'Brake lock-up', why: 'A flat spot comes from a locked brake or a skid.' }
    ] } },
    { h: '2. Legal or not?' },
    { exercise: { type: 'classify', prompt: 'Is each tire below the minimum?', categories: ['Replace', 'Legal'], items: [
      { text: 'Steer at 3/32 in', answer: 'Replace', why: 'Below the 4/32 steer minimum, so replace it.' },
      { text: 'Trailer at 3/32 in', answer: 'Legal', why: 'Above the 2/32 trailer minimum, so still legal.' },
      { text: 'Drive at 1/32 in', answer: 'Replace', why: 'Below the 2/32 drive minimum, so replace it.' },
      { text: 'Steer at 5/32 in', answer: 'Legal', why: 'Above the 4/32 steer minimum, so still legal.' }
    ] } },
    { h: '3. Read the DOT date' },
    { exercise: { type: 'extract', prompt: 'Read the DOT code ending.', sourceLabel: 'Sidewall', source: 'DOT … 1523', fields: [
      { label: 'Week of manufacture', accept: ['15', 'week 15'] },
      { label: 'Year of manufacture', accept: ['2023', '23'] }
    ] } },
    { h: '4. Bulge' },
    { exercise: { type: 'choose', prompt: 'A driver sees a bulge with cords showing on a trailer tire. You:', options: [
      { text: 'Treat it as a replacement; blowout risk', correct: true, why: 'Showing cords means internal damage and blowout risk.' },
      { text: 'Let it run to the next PM and check it there', correct: false, why: 'A damaged tire can blow out long before the PM.' },
      { text: 'Have the driver add air and keep watching it', correct: false, why: 'Air doesn\'t repair broken cords.' },
      { text: 'Swap it to a steer position to even the wear', correct: false, why: 'A damaged tire on the steer axle is even more dangerous.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'How many tires are on a standard five-axle tractor-trailer?', o: ['18', '10', '22', '14'], a: 0, e: 'Eighteen.' },
    { t: 'wwyd', q: 'A tire wore out early. Beyond the tire, you ask about:', o: ['Alignment, suspension or inflation', 'A cheaper brand for the next one', 'Whether the driver was speeding', 'Moving it to a different axle'], a: 0, e: 'Early wear means another cost is waiting.' },
    { t: 'scenario', q: 'Who is the authority on how tread rules apply to your fleet?', o: ['Your safety department', 'The tire vendor on the call', 'The driver at the roadside', 'The shop doing the work'], a: 0, e: 'Safety is the authority.' }
  ],
  takeaways: ['Steer 4/32 in; other positions 2/32 in.', 'Wear patterns are clues for a technician.', 'Give axle, side and inside/outside dual.'],
  tips: ['Ask for the tire size from the sidewall.', 'Read the DOT code: week then year.'],
  mistakes: ['Replacing tires without fixing the cause.', 'Sending a vendor without exact position.']
});

/* ---------- Advanced: Downtime and ETRs ---------- */
deepen('advanced.m5.l1', {
  minutes: 18,
  body: [
    { h: 'Where did 31 hours go?' },
    { table: { head: ['Stage', 'Hours', 'In your control?'], rows: [
      ['Waiting for the shop', '9', 'Partly: choose shops by availability'],
      ['Waiting overnight for approval', '11', 'Yes: route and escalate'],
      ['Repair', '4', 'Little'],
      ['Waiting for a driver', '2', 'Yes: plan pickup with dispatch'],
      ['Other stages', '5', 'Varies']
    ] } },
    { msg: { kind: 'bad', title: 'Downtime report', text: 'T-120: 4 hours (repair time only).' } },
    { msg: { kind: 'good', title: 'Downtime report', text: 'T-120: down 08:00, back in service 20:00. 12 hours total; 4 h repair, 8 h other stages.' } },
    { compare: {
      yes: { title: 'Standard measure', items: ['Unit down → back in service', 'Every timestamp on every case', 'Gaps compared across vendors, terminals, months'] },
      no: { title: 'Misleading measure', items: ['Repair time only', 'Clock stops at "repair complete"', 'Missing timestamps filled from memory'] }
    } }
  ],
  practiceTitle: 'Measure downtime',
  practice: [
    { h: '1. Lever for each stage' },
    { exercise: { type: 'classify', prompt: 'Match the stage to your lever.', categories: ['Prepared vendor list', 'Route approvals fast', 'Source parts', 'Plan pickup'], items: [
      { text: 'Breakdown to vendor arrival', answer: 'Prepared vendor list', why: 'A ready vendor list cuts the time to get help moving.' },
      { text: 'Approval wait', answer: 'Route approvals fast', why: 'Knowing limits and escalating fast shortens this stage.' },
      { text: 'Parts delay', answer: 'Source parts', why: 'Finding alternatives or expediting shortens parts waits.' },
      { text: 'Waiting for pickup', answer: 'Plan pickup', why: 'Telling dispatch before release means a driver is ready.' }
    ] } },
    { h: '2. Order the timestamps' },
    { exercise: { type: 'order', prompt: 'Order the timestamps.', items: ['Unit down', 'Vendor contacted', 'Unit at shop', 'Diagnosed', 'Work approved', 'Parts in hand', 'Repair complete', 'Back in service'] } },
    { h: '3. Calculate' },
    { exercise: { type: 'extract', prompt: 'Read the case and answer.', sourceLabel: 'Case T-127', source: 'Unit down 06:00. Repair complete 15:00. Back in service 18:00. Repair took 3 h.', fields: [
      { label: 'Total downtime (hours)', accept: ['12', '12 h', '12 hours'] },
      { label: 'Hours after repair complete', accept: ['3', '3 h', '3 hours'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '06:00 to 18:00 = 12 h total. 15:00 to 18:00 = 3 h waiting after the repair: a pickup stage you can plan away.' }] },
    { h: '4. Invisible downtime' },
    { exercise: { type: 'multi', prompt: 'Which stages are fully in the coordinator\'s control? Select all that apply.', options: [
      { text: 'Approval waits', correct: true, why: 'Routing and escalating approvals is your work.' },
      { text: 'Pickup waits', correct: true, why: 'Planning pickup with dispatch is in your hands.' },
      { text: 'Repair time', correct: false, why: 'The shop controls repair time; you can only check progress.' },
      { text: 'Shipping time on parts', correct: false, why: 'You can look for alternatives, but shipping isn\'t yours to control.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Downtime is measured from unit down until:', o: ['Back in service', 'Repair complete', 'Parts in hand', 'Work approved'], a: 0, e: 'The standard stops when the unit returns to work.' },
    { t: 'wwyd', q: 'An approval waited overnight for 11 hours. Next time you:', o: ['Route at once and escalate if stuck', 'Wait for the manager to check emails', 'Ask the shop to start without approval', 'Leave it for the next day\'s shift'], a: 0, e: 'Approval waits are in your control.' },
    { t: 'scenario', q: 'Why record every timestamp?', o: ['Each gap is a stage you can measure', 'The shop asks for them on invoices', 'Drivers are paid from these times', 'Timestamps replace the case note'], a: 0, e: 'Compare stages across vendors and months.' }
  ],
  takeaways: ['Downtime runs from unit down to back in service.', 'Each stage has its own lever.', 'Approval and pickup waits are yours to remove.'],
  tips: ['Record every timestamp as it happens.', 'Compare stages across vendors and months.'],
  mistakes: ['Reporting repair time as downtime.', 'Leaving approvals overnight.']
});

deepen('advanced.m5.l2', {
  minutes: 18,
  body: [
    { h: 'Build the ETR from stages' },
    { table: { head: ['Stage', 'Start', 'End'], rows: [
      ['Diagnosis', '08:00', '10:00'],
      ['Approval (parallel)', '10:00', '10:30'],
      ['Part in transit (critical path)', '10:00', '13:00'],
      ['Repair', '13:00', '16:00'],
      ['Road test', '16:00', '16:30'],
      ['ETR', '', '16:30']
    ] } },
    { h: 'Say it with confidence' },
    { tabs: [
      { label: 'High', body: ['Parts on hand, repair underway: "ETR 15:00, confirmed with the tech."'] },
      { label: 'Medium', body: ['Parts in transit, tracking available: "ETR tomorrow 10:00 if the part arrives on the 07:00 delivery."'] },
      { label: 'Low', body: ['Diagnosis not complete: "No ETR until diagnosis, expected by 13:00. Plan for at least tomorrow."'] }
    ] },
    { compare: {
      yes: { title: 'Shortens downtime', items: ['Order likely parts during diagnosis', 'Alternate supplier with a courier', 'Pickup arranged for release time', 'Defer safe, non-critical repairs to PM'] },
      no: { title: 'Adds downtime', items: ['Ordering parts after diagnosis ends', 'Waiting two days for the usual supplier', 'Looking for a driver after release'] }
    } }
  ],
  practiceTitle: 'Build the ETR',
  practice: [
    { h: '1. Confidence' },
    { exercise: { type: 'classify', prompt: 'How confident is each ETR?', categories: ['High', 'Medium', 'Low'], items: [
      { text: 'Parts on hand, repair underway', answer: 'High', why: 'The work has started with the parts there, so the time is firm.' },
      { text: 'Part in transit with tracking', answer: 'Medium', why: 'It depends on the delivery arriving as tracked.' },
      { text: 'Diagnosis not complete', answer: 'Low', why: 'Without a cause, give a range, not a time.' }
    ] } },
    { h: '2. Order the stages' },
    { exercise: { type: 'order', prompt: 'Order the ETR stages.', items: ['Diagnosis', 'Approval', 'Parts ETA', 'Repair hours', 'Road test'] } },
    { h: '3. Calculate the ETR' },
    { exercise: { type: 'extract', prompt: 'Build the ETR.', sourceLabel: 'T-135 plan', source: 'Diagnosis done 09:00. Part arrives 12:00 (approval done 09:30). Repair 2 h. Road test 30 min.', fields: [
      { label: 'Repair ends', accept: ['14:00', '2 pm', '2pm'] },
      { label: 'ETR', accept: ['14:30', '2:30 pm', '2:30pm'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'The part sets the critical path: repair starts 12:00, ends 14:00; road test to 14:30.' }] },
    { h: '4. Two-day part' },
    { exercise: { type: 'choose', prompt: 'Usual supplier: 2 days. Another 60 miles away has it; courier $140. You:', options: [
      { text: 'Weigh $140 against two days of downtime', correct: true, why: 'Alternate supplier shortens downtime.' },
      { text: 'Wait the two days to avoid any extra cost', correct: false, why: 'Two days of downtime usually costs more than $140.' },
      { text: 'Ask the shop to repair it without the part', correct: false, why: 'The repair needs the part.' },
      { text: 'Give dispatch the two-day ETR and move on', correct: false, why: 'Check for a faster source before setting the ETR.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A part is very likely needed and diagnosis takes 3 hours. Best step?', o: ['Ask the shop to order it during diagnosis', 'Wait for the full diagnosis to be written', 'Approve the repair before any diagnosis', 'Ask dispatch to find a different truck'], a: 0, e: 'Parallel steps shorten downtime.' },
    { t: 'scenario', q: 'Approval runs alongside shipping. What sets the ETR?', o: ['The part, on the critical path', 'The approval, since it comes first', 'The road test at the very end', 'The diagnosis start time'], a: 0, e: 'The longest chain sets the ETR.' }
  ],
  takeaways: ['Build ETRs from stages, not hope.', 'State confidence: high, medium or low.', 'Run steps in parallel to shorten downtime.'],
  tips: ['Name the condition in a medium-confidence ETR.', 'Arrange the pickup before release.'],
  mistakes: ['Giving a time before diagnosis.', 'Ordering parts only after diagnosis ends.']
});

/* ---------- Advanced: Maintenance and Operations ---------- */
deepen('advanced.m6.l1', {
  minutes: 18,
  body: [
    { h: 'The 14-hour trap' },
    { table: { head: ['Time', 'Event', 'Window left'], rows: [
      ['06:00', 'Driver starts; 14-hour window opens', 'Ends 20:00'],
      ['11:00', 'Breakdown after 5 h driving', '9 h'],
      ['16:30', 'Repair ends', '3.5 h'],
      ['—', 'Delivery is 5 h away', 'Can\'t finish legally']
    ] } },
    { dialog: [
      ['Coordinator', 'ETR on T-131 moved to 10:00. It was due at a 07:00 pickup.'],
      ['Dispatcher', 'It\'s 05:30, good that you called now. I\'ll move the pickup or send another truck.']
    ] },
    { compare: {
      yes: { title: 'Ask dispatch first', items: ['"What matters most for this load: time, location or driver hours?"', 'Share the ETR as soon as it changes'] },
      no: { title: 'Decide alone', items: ['Picking the nearest shop without asking', 'Telling dispatch after the appointment is missed'] }
    } },
    { msg: { kind: 'note', title: 'Deadhead', text: 'T-140 runs 50 miles empty to recover a trailer. Those are deadhead miles: no revenue.' } }
  ],
  practiceTitle: 'Think like operations',
  practice: [
    { h: '1. What\'s affected' },
    { exercise: { type: 'classify', prompt: 'Which impact is each?', categories: ['Loads', 'Appointments', 'Driver schedules', 'Deadhead'], items: [
      { text: 'Loaded trailer stuck with a broken tractor', answer: 'Loads', why: 'Freight is stuck, so the load itself is affected.' },
      { text: 'Delivery window missed', answer: 'Appointments', why: 'A missed window brings fees and costs customer trust.' },
      { text: 'Driver loses a home-time day', answer: 'Driver schedules', why: 'It changes the driver\'s hours and personal plans.' },
      { text: 'Truck driven empty to a shop', answer: 'Deadhead', why: 'Miles with no load earn nothing: deadhead.' }
    ] } },
    { h: '2. Hours left' },
    { exercise: { type: 'extract', prompt: 'Work out the hours.', sourceLabel: 'Driver day', source: 'On duty from 07:00 after 10 hours off. 14-hour window. Repair ends 17:30. Delivery is 4 h away.', fields: [
      { label: 'Window ends at', accept: ['21:00', '9 pm', '9pm'] },
      { label: 'Can the driver finish legally? (yes/no)', accept: ['no'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '07:00 + 14 h = 21:00. 17:30 + 4 h = 21:30, which is past the window: the driver may not drive after 21:00. Plan a rest stop, a relay driver or a new delivery time with dispatch, and let safety confirm. A plan that only fits to the minute is a warning sign too, since any delay breaks it.' }] },
    { h: '3. Tell dispatch when?' },
    { exercise: { type: 'choose', prompt: 'At 05:30, a tractor due at 07:00 gets an ETR of 10:00. You tell dispatch:', options: [
      { text: 'Now, so they can move the load', correct: true, why: 'Early warning keeps options open.' },
      { text: 'At 07:00, when the pickup is missed', correct: false, why: 'By then dispatch has no time left to move the load.' },
      { text: 'Once the repair is complete at 10:00', correct: false, why: 'Three hours too late to plan around.' },
      { text: 'Only if the customer phones to complain', correct: false, why: 'Dispatch should hear from you before the customer calls.' }
    ] } },
    { h: '4. Who owns HOS?' },
    { exercise: { type: 'choose', prompt: 'Who manages hours of service?', options: [
      { text: 'Dispatch and safety, using your ETRs', correct: true, why: 'Your ETRs feed their plan.' },
      { text: 'The maintenance coordinator directly', correct: false, why: 'You give ETRs; dispatch and safety manage the hours.' },
      { text: 'The shop doing the repair work', correct: false, why: 'The shop repairs trucks; it doesn\'t manage driver hours.' },
      { text: 'The customer receiving the load', correct: false, why: 'Customers don\'t manage the carrier\'s driver hours.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'The HOS example limit is 11 hours driving within:', o: ['A 14-hour window after 10 hours off', 'A 24-hour day after 8 hours off', 'A 12-hour window after 6 hours off', 'Any period, once rested'], a: 0, e: 'As described in the lesson; safety owns the detail.' },
    { t: 'wwyd', q: 'Fast-but-far shop or slow-but-near shop? First you:', o: ['Ask dispatch what matters most for this load', 'Pick the faster one, as speed helps most', 'Pick the nearer one to avoid deadhead', 'Ask the driver which shop they prefer'], a: 0, e: 'Time, location or hours: dispatch knows.' },
    { t: 'scenario', q: 'Time waiting at a shop can:', o: ['Count against the on-duty window', 'Reset the driver\'s 14-hour window', 'Be logged as driving time', 'Add hours to the driving limit'], a: 0, e: 'The 14-hour window runs on through a shop wait however the wait is logged, because off-duty time does not extend it. A wait never resets the window, and it is not driving time, so it adds no driving hours.' }
  ],
  takeaways: ['Every maintenance decision is an operations decision.', 'A long repair can leave a driver unable to finish legally.', 'Tell dispatch about ETR changes at once.'],
  tips: ['Ask what matters most: time, location or hours.', 'Count deadhead in recovery plans.'],
  mistakes: ['Telling dispatch after an appointment is missed.', 'Ignoring the driver\'s window.']
});

deepen('advanced.m6.l2', {
  minutes: 18,
  body: [
    { h: 'Power swap in Little Rock' },
    { dialog: [
      ['Coordinator', 'T-118 ETR is tomorrow afternoon, low confidence. Load is time-sensitive.'],
      ['Dispatcher', 'T-140 is empty 50 miles away. I\'ll send it for the trailer.'],
      ['Coordinator', 'I\'ll arrange where they meet, the keys and paperwork, and T-118\'s path to the shop.']
    ] },
    { table: { head: ['Situation', 'Option', 'Trade-off'], rows: [
      ['Short ETR, flexible delivery', 'Wait', 'Lowest cost; risk if ETR slips'],
      ['Tractor down, trailer fine', 'Power swap', 'Deadhead; needs a driver'],
      ['Trailer can\'t move, cargo intact', 'Trailer swap / transload', 'Labor and time'],
      ['Long repair, no spare', 'Rental / loaner', 'Rental cost; setup'],
      ['Customer allows', 'Reschedule', 'Relationship impact']
    ] } },
    { compare: {
      yes: { title: 'Decide early', items: ['Low confidence ETR: raise recovery now', 'Facts to dispatch: ETR, confidence, location, trailer mobile?'] },
      no: { title: 'Decide late', items: ['Waiting to see if the ETR holds', 'Fewer options left by morning'] }
    } }
  ],
  practiceTitle: 'Recover the load',
  practice: [
    { h: '1. Choose the option' },
    { exercise: { type: 'classify', prompt: 'Which recovery option fits?', categories: ['Wait', 'Power swap', 'Trailer swap', 'Rental'], items: [
      { text: 'ETR in 2 h, delivery flexible', answer: 'Wait', why: 'A short wait with a flexible delivery costs least.' },
      { text: 'Tractor down, trailer fine, freight urgent', answer: 'Power swap', why: 'Another tractor can hook the trailer and go.' },
      { text: 'Trailer axle damaged, cargo intact', answer: 'Trailer swap', why: 'Move the freight to a good trailer.' },
      { text: 'Week-long repair, no spare units', answer: 'Rental', why: 'A rental fills the gap for a long repair.' }
    ] } },
    { h: '2. Four questions' },
    { exercise: { type: 'order', prompt: 'Order the recovery decision.', items: ['ETR confidence?', 'Load deadline?', 'Spare equipment?', 'Choose'] } },
    { h: '3. Swap logistics' },
    { exercise: { type: 'multi', prompt: 'For a power swap, what do you still arrange? Select all that apply.', options: [
      { text: 'Where the swap happens', correct: true, why: 'Both drivers need a safe, agreed meeting point.' },
      { text: 'Keys and paperwork', correct: true, why: 'The new driver needs keys, permits and load papers.' },
      { text: 'The broken unit\'s path to repair', correct: true, why: 'The broken tractor still needs a repair plan.' },
      { text: 'The new load\'s rate with the customer', correct: false, why: 'Rates are dispatch\'s and sales\' work.' },
      { text: 'The broken tractor\'s next PM date', correct: false, why: 'The PM can be planned later; the swap needs a place, keys and papers.' }
    ] } },
    { h: '4. Facts for dispatch' },
    { exercise: { type: 'multi', prompt: 'What facts do you give dispatch? Select all that apply.', options: [
      { text: 'ETR', correct: true, why: 'When the unit will be ready is the base of the plan.' },
      { text: 'Confidence', correct: true, why: 'How firm the ETR is tells dispatch how much to rely on it.' },
      { text: 'Location', correct: true, why: 'Location decides if a swap or pickup is possible.' },
      { text: 'Whether the trailer is mobile', correct: true, why: 'A mobile trailer can leave with another tractor.' },
      { text: 'Your guess at the customer\'s reaction', correct: false, why: 'Dispatch handles the customer; give facts instead.' },
      { text: 'The parts\' list price', correct: false, why: 'Cost is maintenance\'s concern; dispatch plans on timing and location.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Why raise recovery early when ETR confidence is low?', o: ['Fewer options remain later', 'Dispatch prefers early calls', 'The shop works faster then', 'Rentals are cheaper at night'], a: 0, e: 'Decide early.' },
    { t: 'wwyd', q: 'Who chooses the recovery option?', o: ['Dispatch, from your facts', 'The shop, from its ETR', 'The driver, on the spot', 'The tow company, on arrival'], a: 0, e: 'You give facts; dispatch chooses.' },
    { t: 'scenario', q: 'A power swap costs:', o: ['Deadhead miles and a driver', 'Labor to transfer the cargo', 'A rental agreement and setup', 'A new delivery appointment'], a: 0, e: 'Another tractor drives to the trailer.' }
  ],
  takeaways: ['Wait, swap, rent or reschedule: match the facts.', 'Give dispatch ETR, confidence, location, trailer status.', 'Decide early; options shrink.'],
  tips: ['Arrange keys, paperwork and meeting point.', 'Plan the broken unit\'s path to repair.'],
  mistakes: ['Waiting to see if a low-confidence ETR holds.', 'Forgetting the broken unit after the swap.']
});

/* ---------- Advanced: Fleet Data, Cost and Parts ---------- */
deepen('advanced.m7.l1', {
  minutes: 17,
  body: [
    { h: 'Reading the warning signs' },
    { table: { head: ['Pattern', 'What it may mean', 'First look'], rows: [
      ['Same unit, same complaint twice in 30 days', 'Root cause not fixed', 'Repeat-failure review; warranty'],
      ['A vendor\'s repairs keep coming back', 'Quality problem', 'Comebacks by vendor'],
      ['PM compliance dropping', 'Failures ahead', 'Why units miss PMs'],
      ['Downtime up 30%, repair count flat', 'Process problem', 'Stage timestamps: approvals, parts, pickup']
    ] } },
    { compare: {
      yes: { title: 'Data that drives a decision', items: ['PM due report: book shop slots, plan with dispatch', 'Downtime by system: find the few units driving a big bar', 'Repeat failures: root cause and warranty'] },
      no: { title: 'Data for its own sake', items: ['Reports nobody acts on', 'Totals without units or dates', 'One bad week read as a trend'] }
    } },
    { msg: { kind: 'note', title: 'One bar dominates', text: 'Aftertreatment is the biggest downtime bar this month. One tractor logged 64 h of it. Start there.' } }
  ],
  practiceTitle: 'Read the fleet data',
  practice: [
    { h: '1. What each data point supports' },
    { exercise: { type: 'classify', prompt: 'Match the data to the decision it supports.', categories: ['PM scheduling', 'Root cause', 'Vendor choice', 'Availability'], items: [
      { text: 'Mileage and engine hours', answer: 'PM scheduling', why: 'Readings tell you when each PM is due.' },
      { text: 'Repeat failures', answer: 'Root cause', why: 'The same fault again points to a root cause or warranty.' },
      { text: 'Vendor activity', answer: 'Vendor choice', why: 'Cost, speed and comebacks by vendor guide the choice.' },
      { text: 'Truck status and location', answer: 'Availability', why: 'What\'s up and what\'s down.' }
    ] } },
    { h: '2. Warning sign or normal?' },
    { exercise: { type: 'classify', prompt: 'Sort each pattern.', categories: ['Warning sign', 'Normal'], items: [
      { text: 'T-120 back for the same DPF fault in 3 weeks', answer: 'Warning sign', why: 'Repeat in 30 days.' },
      { text: 'Six units due for PM in two weeks', answer: 'Normal', why: 'Normal planning: book the slots.' },
      { text: 'Downtime rising, repairs flat', answer: 'Warning sign', why: 'Same work but longer downtime points to waits in the process.' },
      { text: 'One tire replaced at end of tread life', answer: 'Normal', why: 'A worn-out tire is normal wear.' }
    ] } },
    { h: '3. Downtime up, repairs flat' },
    { exercise: { type: 'choose', prompt: 'Downtime rose 30% in three months; repairs stayed flat. First look?', options: [
      { text: 'The stages: approvals, parts and pickup waits', correct: true, why: 'With repairs flat, the extra time sits in the waits.' },
      { text: 'The technicians\' repair speed at each shop', correct: false, why: 'Repair count flat; look at waits.' },
      { text: 'The drivers who reported the most breakdowns', correct: false, why: 'Not a process view.' },
      { text: 'The tire budget for the coming quarter', correct: false, why: 'Tire spend doesn\'t explain longer downtime.' }
    ] } },
    { h: '4. Use the PM report' },
    { exercise: { type: 'choose', prompt: 'Six units are due in two weeks. The report supports:', options: [
      { text: 'Booking shop slots and planning with dispatch', correct: true, why: 'The report shows what\'s due, so plan the slots.' },
      { text: 'Choosing a new telematics platform for the fleet', correct: false, why: 'A due-list doesn\'t tell you about telematics vendors.' },
      { text: 'Ranking drivers by their PM compliance record', correct: false, why: 'PM timing is set by maintenance and dispatch, not drivers.' },
      { text: 'Writing off the units as too costly to keep', correct: false, why: 'Being due for PM says nothing about cost to keep.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'One tractor logged 64 h of aftertreatment downtime this month. You:', o: ['Start the review with that unit', 'Average it across the fleet', 'Wait for next month\'s data', 'Change every unit\'s PM interval'], a: 0, e: 'A few units often drive a dominant bar.' },
    { t: 'wwyd', q: 'A vendor\'s repairs keep coming back. You:', o: ['Track comebacks by vendor and raise it', 'Keep using them, since they are cheap', 'Ask drivers to avoid the area', 'Wait for a big failure to act'], a: 0, e: 'Comebacks are a quality signal.' },
    { t: 'scenario', q: 'Why track open repairs?', o: ['To manage follow-ups and ETRs', 'To rank technicians by speed', 'To choose tire sizes each year', 'To decide drivers\' home time'], a: 0, e: 'Open repairs need follow-up.' }
  ],
  takeaways: ['Each data point supports a decision.', 'Repeats, comebacks, falling PM compliance: act early.', 'Downtime up with repairs flat means a process problem.'],
  tips: ['Look for the few units behind a big bar.', 'Review warning signs monthly.'],
  mistakes: ['Reports nobody acts on.', 'Blaming repair speed when waits grew.']
});

deepen('advanced.m8.l1', {
  minutes: 18,
  body: [
    { h: 'Two tractors, same model' },
    { table: { head: ['Unit', 'Cost', 'Miles', 'CPM'], rows: [
      ['T-114', '$9,800', '120,000', '$0.082/mi'],
      ['T-120', '$18,600', '110,000', '$0.169/mi']
    ] } },
    { msg: { kind: 'note', title: 'Where CPM points', text: 'T-120 costs about twice as much per mile. Its history shows repeated aftertreatment repairs. CPM shows where to look, not what is wrong.' } },
    { h: 'The hidden multiplier' },
    { compare: {
      yes: { title: '$240 belt found at PM', items: ['Planned time and place', 'Negotiated or in-house rate', 'No tow, no roadside premium', 'No missed load'] },
      no: { title: '$240 belt fails on the road', items: ['Tow', 'Roadside or after-hours premium', 'Downtime and recovery', 'Possible overheating damage', 'Customer impact'] }
    } }
  ],
  practiceTitle: 'Cost per mile',
  practice: [
    { h: '1. Calculate CPM' },
    { exercise: { type: 'extract', prompt: 'Calculate the CPM.', sourceLabel: 'T-133 · 12 months', source: 'Maintenance cost: $12,000\nMiles: 100,000', fields: [
      { label: 'CPM ($/mi)', accept: ['0.12', '$0.12', '.12', '0.120', '12 cents'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '$12,000 ÷ 100,000 = $0.12 per mile.' }] },
    { h: '2. Which side?' },
    { exercise: { type: 'classify', prompt: 'Which cost belongs where?', categories: ['Preventive', 'Reactive'], items: [
      { text: 'Planned timing and location', answer: 'Preventive', why: 'You choose when and where, so it costs less.' },
      { text: 'Roadside premium', answer: 'Reactive', why: 'Roadside service charges extra because it is unplanned.' },
      { text: 'Tow cost', answer: 'Reactive', why: 'Tows only happen after breakdowns.' },
      { text: 'Negotiated or in-house rate', answer: 'Preventive', why: 'Planned work goes to your cheaper agreed shops.' }
    ] } },
    { h: '3. Belt failure' },
    { exercise: { type: 'multi', prompt: 'A $240 belt fails on the road. Which costs come with it? Select all that apply.', options: [
      { text: 'Tow', correct: true, why: 'The failure on the road adds a tow.' },
      { text: 'Roadside premium', correct: true, why: 'Roadside service charges extra because it is unplanned.' },
      { text: 'Downtime and recovery', correct: true, why: 'The truck stops earning and the load must be recovered.' },
      { text: 'Possible secondary damage', correct: true, why: 'A broken belt can cause overheating and more damage.' },
      { text: 'A lower parts price', correct: false, why: 'A failure doesn\'t make the part cheaper.' },
      { text: 'A higher annual inspection fee', correct: false, why: 'The annual inspection costs the same whether or not a belt failed.' }
    ] } },
    { h: '4. Use CPM' },
    { exercise: { type: 'choose', prompt: 'What does CPM do for you?', options: [
      { text: 'Lets you compare units fairly by miles', correct: true, why: 'Cost per mile puts high- and low-mileage units on the same scale.' },
      { text: 'Tells the technician which part failed', correct: false, why: 'It points where to look.' },
      { text: 'Replaces the PM schedule for the fleet', correct: false, why: 'CPM measures cost; the PM schedule is still needed.' },
      { text: 'Sets the shop\'s labor rate for next year', correct: false, why: 'Shops set their own rates.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'CPM is calculated as:', o: ['Maintenance cost ÷ miles', 'Miles ÷ maintenance cost', 'Repairs ÷ units in fleet', 'Labor hours ÷ miles'], a: 0, e: 'Cost divided by miles.' },
    { t: 'wwyd', q: 'T-120\'s CPM is twice T-114\'s. Next step?', o: ['Check its history for repeat repairs', 'Sell it at once to cut the fleet cost', 'Lower its PM interval by half', 'Ask the driver to drive less'], a: 0, e: 'CPM points you where to look.' },
    { t: 'scenario', q: 'Why is PM compliance a strong cost-control tool?', o: ['Reactive repairs carry hidden costs', 'Shops give discounts on PM visits', 'PM removes the need for tires', 'It lowers the CPM formula itself'], a: 0, e: 'Tows, premiums, downtime, recovery.' }
  ],
  takeaways: ['CPM = maintenance cost ÷ miles.', 'Reactive repairs carry a hidden multiplier.', 'High CPM shows where to look.'],
  tips: ['Compare same-model units by CPM.', 'Check history behind a high CPM.'],
  mistakes: ['Comparing total cost across units with different miles.', 'Counting only the part price of a road failure.']
});

deepen('advanced.m8.l2', {
  minutes: 18,
  body: [
    { h: 'The cheap shop that wasn\'t' },
    { table: { head: ['', 'Shop A', 'Shop B'], rows: [
      ['Invoice', '$1,200', '$1,550'],
      ['Days down', '3', '0'],
      ['Downtime at $800/day', '$2,400', '$0'],
      ['Total', '$3,600', '$1,550']
    ] } },
    { compare: {
      yes: { title: 'Total cost', items: ['Labor rate × realistic hours', 'Parts, fees, tow distance', 'Expected downtime', 'Comeback record'] },
      no: { title: 'Invoice only', items: ['Lowest hourly rate wins', 'Days in the shop ignored', 'Comebacks ignored'] }
    } },
    { msg: { kind: 'bad', title: 'A comeback', text: 'Water pump fitted last month by Shop C fails again: second repair, second downtime, maybe another tow, and lost confidence.' } }
  ],
  practiceTitle: 'Total cost',
  practice: [
    { h: '1. Calculate' },
    { exercise: { type: 'extract', prompt: 'Downtime costs $900/day.', sourceLabel: 'Quotes', source: 'Vendor A: $2,000, done in 1 day.\nVendor B: $1,500, done in 3 days.', fields: [
      { label: 'Vendor A total ($)', accept: ['2900', '2,900', '$2,900', '$2900'] },
      { label: 'Vendor B total ($)', accept: ['4200', '4,200', '$4,200', '$4200'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'A: $2,000 + 1 × $900 = $2,900. B: $1,500 + 3 × $900 = $4,200. A is $1,300 cheaper.' }] },
    { h: '2. Repeat costs' },
    { exercise: { type: 'multi', prompt: 'A repair fails again. What does it cost? Select all that apply.', options: [
      { text: 'The second repair', correct: true, why: 'You pay for the same job twice unless it is under warranty.' },
      { text: 'A second round of downtime', correct: true, why: 'The truck earns nothing while it is down again.' },
      { text: 'A lower fuel price next month', correct: false, why: 'Fuel prices have nothing to do with a comeback.' },
      { text: 'Possibly another tow', correct: true, why: 'If it fails on the road, the tow is paid again.' },
      { text: 'A shorter PM interval for the whole fleet', correct: false, why: 'One comeback doesn\'t change fleet PM intervals.' },
      { text: 'Lost confidence', correct: true, why: 'In the vendor and in the unit, which shapes later choices.' }
    ] } },
    { h: '3. Protect against comebacks' },
    { exercise: { type: 'multi', prompt: 'How do you reduce comeback cost? Select all that apply.', options: [
      { text: 'Ask for parts and labor warranties', correct: true, why: 'Warranties make the shop pay if the repair fails again.' },
      { text: 'Track comebacks by vendor', correct: true, why: 'Comeback rates show which vendors do lasting repairs.' },
      { text: 'Pick the lowest rate every time', correct: false, why: 'Cheap repairs that come back cost more overall.' },
      { text: 'Skip test drives to save labor time', correct: false, why: 'Test drives catch repairs that didn\'t work before the truck leaves.' }
    ] } },
    { h: '4. Higher rate, faster' },
    { exercise: { type: 'choose', prompt: 'Shop A $165/h, 3 days. Shop B $195/h, today, fewer comebacks. You:', options: [
      { text: 'Compare total cost with downtime and comebacks', correct: true, why: 'Higher rate can win.' },
      { text: 'Pick Shop A because its rate is $30 lower', correct: false, why: 'Rate isn\'t total cost.' },
      { text: 'Split the job between the two shops', correct: false, why: 'One repair can\'t sensibly be shared between shops.' },
      { text: 'Ask Shop B to match Shop A\'s labor rate', correct: false, why: 'Compare total cost first; the rate is only part of it.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'The cheapest invoice is:', o: ['Not always the cheapest repair', 'The cheapest repair in total', 'The best sign of quality work', 'The one with the lowest rate'], a: 0, e: 'Add downtime and comeback risk.' },
    { t: 'wwyd', q: 'Downtime $800/day. A: $1,200, 3 days. B: $1,550, today. You pick:', o: ['B: $1,550 vs $3,600 in total', 'A: the invoice is $350 lower', 'A: three days is still fast', 'Either: the totals are equal'], a: 0, e: 'Count downtime.' },
    { t: 'scenario', q: 'What should vendor comparisons include?', o: ['Rate × hours, parts, fees, tow, downtime', 'The labor rate on its own', 'The number of bays and techs at each shop', 'The shop\'s distance from the office'], a: 0, e: 'Total cost.' }
  ],
  takeaways: ['Total cost = invoice + downtime + comeback risk.', 'A higher rate with faster turnaround often wins.', 'Ask for warranties; track comebacks by vendor.'],
  tips: ['Put a daily downtime value on every comparison.', 'Keep a comeback count per vendor.'],
  mistakes: ['Choosing by hourly rate alone.', 'Paying twice for the same repair without a warranty claim.']
});

deepen('advanced.m9.l1', {
  minutes: 17,
  body: [
    { h: 'Four kinds of part' },
    { table: { head: ['Type', 'Strength', 'Watch for'], rows: [
      ['OEM', 'Best fit; often required for warranty', 'Highest price'],
      ['Aftermarket', 'Price; availability', 'Quality varies; use trusted suppliers'],
      ['Reman', 'Rebuilt to spec, often warranty', 'Core charge; return the old part'],
      ['Used / salvage', 'Hard-to-find, older units', 'Little or no warranty; get approval']
    ] } },
    { dialog: [
      ['Shop', 'OEM injector is two days out. I can fit aftermarket today.'],
      ['Coordinator', 'T-150 is still under engine warranty. Would an aftermarket injector affect the claim?'],
      ['Shop', 'It could. The dealer would want OEM.'],
      ['Coordinator', 'Then let\'s check with the warranty provider before deciding, and look for OEM stock elsewhere.']
    ] },
    { msg: { kind: 'good', title: 'Parts request', text: 'T-120 · VIN …31207 · Turbo actuator, OEM # from dealer · engine serial · qty 1 · needed today 16:00 · deliver to Lone Star Truck Center, Amarillo · ask price, core charge, warranty.' } }
  ],
  practiceTitle: 'Source the part',
  practice: [
    { h: '1. Part type' },
    { exercise: { type: 'classify', prompt: 'Which part type is described?', categories: ['OEM', 'Aftermarket', 'Reman', 'Used'], items: [
      { text: 'Made by or for the manufacturer', answer: 'OEM', why: 'OEM parts match the original exactly.' },
      { text: 'Made by others to fit; quality varies', answer: 'Aftermarket', why: 'Aftermarket quality varies, so buy from trusted suppliers.' },
      { text: 'Turbo with a core charge and 12-month warranty', answer: 'Reman', why: 'A rebuilt core with a warranty is a reman part.' },
      { text: 'From a salvage yard, no warranty', answer: 'Used', why: 'Used parts carry no warranty, so get approval first.' }
    ] } },
    { h: '2. Parts request' },
    { exercise: { type: 'multi', prompt: 'What goes in a parts request? Select all that apply.', options: [
      { text: 'VIN or unit', correct: true, why: 'The VIN makes sure the part fits that truck.' },
      { text: 'Part name or number', correct: true, why: 'It says exactly what to supply.' },
      { text: 'Engine serial when needed', correct: true, why: 'Many engine parts depend on the engine serial, not just the VIN.' },
      { text: 'Quantity, needed by, deliver to', correct: true, why: 'How many, when and where, so it arrives in time.' },
      { text: 'The driver\'s phone number', correct: false, why: 'The parts supplier doesn\'t need it.' },
      { text: 'The shop\'s labor rate', correct: false, why: 'The parts supplier doesn\'t need the labor rate to supply the part.' }
    ] } },
    { h: '3. Common reman parts' },
    { exercise: { type: 'multi', prompt: 'Which parts are commonly remanufactured? Select all that apply.', options: [
      { text: 'Starters', correct: true, why: 'Starters are often rebuilt and sold as reman.' },
      { text: 'Alternators', correct: true, why: 'Alternators are often rebuilt and sold as reman.' },
      { text: 'Turbos', correct: true, why: 'Turbos are often remanufactured, with a core charge.' },
      { text: 'Injectors and ECMs', correct: true, why: 'Injectors and ECMs are often remanufactured.' },
      { text: 'Wiper blades', correct: false, why: 'Cheap wear items are replaced new, not rebuilt.' },
      { text: 'Air filters', correct: false, why: 'Filters are cheap wear items, so they are replaced new.' }
    ] } },
    { h: '4. Warranty unit' },
    { exercise: { type: 'choose', prompt: 'The unit is under engine warranty and OEM is 2 days away. First question:', options: [
      { text: 'Would a non-OEM part affect the warranty?', correct: true, why: 'The warranty may require OEM parts, so ask before choosing.' },
      { text: 'Which aftermarket brand is the cheapest?', correct: false, why: 'Check warranty rules before looking at price.' },
      { text: 'Can the driver wait two days in a hotel?', correct: false, why: 'Driver plans come after the parts decision.' },
      { text: 'Could a used injector be fitted instead?', correct: false, why: 'A used part could void the warranty; ask about that first.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'A used part is the only one available today. You:', o: ['Confirm condition and get approval', 'Fit it now and tell nobody about it', 'Refuse used parts on principle', 'Order it without any checks'], a: 0, e: 'Limited warranty; approve first.' },
    { t: 'scenario', q: 'A reman part usually comes with:', o: ['A core charge', 'No warranty', 'OEM pricing', 'A salvage tag'], a: 0, e: 'Return the old part for the deposit.' }
  ],
  takeaways: ['OEM, aftermarket, reman, used: weigh price, availability, quality, warranty.', 'Check warranty before fitting non-OEM parts.', 'A complete parts request gets the right part first time.'],
  tips: ['Include the engine serial for engine parts.', 'Ask about price, core and warranty every time.'],
  mistakes: ['Fitting non-OEM on a warranty unit without checking.', 'Ordering without the VIN.']
});

deepen('advanced.m9.l2', {
  minutes: 18,
  body: [
    { h: 'Reorder point, worked' },
    { table: { head: ['Part', 'Daily use', 'Lead time', 'Safety stock', 'Reorder point'], rows: [
      ['Brake chambers (terminal)', '0.5', '4 days', '2', '4'],
      ['Brake chambers (shop)', '1', '2 days', '2', '4'],
      ['PM filter kits', '2', '3 days', '4', '10']
    ] } },
    { compare: {
      yes: { title: 'Stock', items: ['PM kits: filters, belts, fluids', 'Brake chambers, slack adjusters, lamps, air fittings, glad-hand seals', 'Fast-moving tires in your sizes', 'Batteries before winter'] },
      no: { title: 'Order as needed', items: ['Slow C items', 'Parts for units you no longer run', 'One-off large parts'] }
    } },
    { msg: { kind: 'bad', title: 'Cores on the shelf', text: 'Three old starters from reman jobs sit unreturned. Each is a core deposit the fleet has paid and not recovered.' } }
  ],
  practiceTitle: 'Stock the shelf',
  practice: [
    { h: '1. Reorder point' },
    { exercise: { type: 'extract', prompt: 'Calculate.', sourceLabel: 'Slack adjusters', source: 'Daily usage: 1.5. Lead time: 2 days. Safety stock: 3.', fields: [
      { label: 'Reorder point', accept: ['6'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '1.5 × 2 = 3, plus 3 safety stock = 6.' }] },
    { h: '2. ABC' },
    { exercise: { type: 'classify', prompt: 'How do you handle each class?', categories: ['A items', 'C items'], items: [
      { text: '15% of part numbers, most of the usage value', answer: 'A items', why: 'Stock carefully, review often.' },
      { text: '55% of part numbers, little usage value', answer: 'C items', why: 'Low-value items can be ordered as needed.' }
    ] } },
    { h: '3. Formulas' },
    { exercise: { type: 'classify', prompt: 'Which measure is each formula?', categories: ['Inventory turns', 'Fill rate', 'Reorder point'], items: [
      { text: 'Annual parts used ÷ average inventory value', answer: 'Inventory turns', why: 'Turns show how fast stock is used; higher is leaner.' },
      { text: 'Requests filled from stock ÷ total requests', answer: 'Fill rate', why: 'Higher = fewer delays.' },
      { text: 'Daily usage × lead time + safety stock', answer: 'Reorder point', why: 'This is when to reorder before running out.' }
    ] } },
    { h: '4. Stocking candidates' },
    { exercise: { type: 'multi', prompt: 'Which are good stocking candidates? Select all that apply.', options: [
      { text: 'PM kits', correct: true, why: 'PM kits are used on a schedule, so use is predictable.' },
      { text: 'Glad-hand seals and lamps', correct: true, why: 'They fail often, so having them on hand saves downtime.' },
      { text: 'Batteries before winter', correct: true, why: 'Cold weather raises battery failures, so stock up first.' },
      { text: 'Parts for a model you sold off', correct: false, why: 'No trucks left to use them, so they are dead stock.' },
      { text: 'A spare transmission for a failure seen once in five years', correct: false, why: 'Expensive, rarely used stock ties up cash on the shelf.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Use 1 a day, lead time 2 days, safety stock 2. Reorder point?', o: ['4', '2', '3', '6'], a: 0, e: '1 × 2 + 2 = 4.' },
    { t: 'wwyd', q: 'Unreturned cores are on the shelf. You:', o: ['Return them to recover the deposits', 'Keep them as spares for later use', 'Scrap them to clear the shelf space', 'Wait for the supplier to ask for them'], a: 0, e: 'Unreturned cores are lost money.' },
    { t: 'scenario', q: 'What is safety stock for?', o: ['Busy weeks and late deliveries', 'Parts nobody has used for years', 'Returning cores to the supplier', 'Raising the inventory value'], a: 0, e: 'A buffer against stockouts.' }
  ],
  takeaways: ['Reorder point = daily use × lead time + safety stock.', 'Stock A items carefully; order C items as needed.', 'Return cores; clear obsolete stock.'],
  tips: ['Stock batteries before winter.', 'Watch fill rate for delays.'],
  mistakes: ['Shelves of parts for units you no longer run.', 'Leaving cores unreturned.']
});

/* ---------- Expert: Strategy, Lifecycle and Budget ---------- */
deepen('expert.m1.l1', {
  minutes: 18,
  body: [
    { h: 'A plan is a mix' },
    { table: { head: ['Item', 'Strategy', 'Why'], rows: [
      ['Fluids and inspections', 'Interval-based', 'Simple, predictable'],
      ['Brakes and tires', 'Condition-based', 'Measurements show actual wear'],
      ['Aftertreatment and engine', 'Predictive', 'Fault trends anticipate failures'],
      ['Low-cost, non-critical items', 'Run-to-failure', 'Avoids unnecessary work'],
      ['Safety systems', 'Never run-to-failure', 'Consequence too high']
    ] } },
    { dialog: [
      ['Manager', 'Let\'s run more items to failure to cut PM cost.'],
      ['Coordinator', 'Fine for low-cost, non-critical items. Brakes, steering and lights stay on a plan: safety systems are never run until they fail.']
    ] },
    { compare: {
      yes: { title: 'Availability thinking', items: ['Planned downtime counts too', 'Schedule PMs to fit loads and home time', 'No breakdowns but long PMs still lowers availability'] },
      no: { title: 'Reliability only', items: ['"No breakdowns, so we\'re fine"', 'Ignoring hours lost in the shop'] }
    } }
  ],
  practiceTitle: 'Choose the strategy',
  practice: [
    { h: '1. Which strategy?' },
    { exercise: { type: 'classify', prompt: 'Match the approach.', categories: ['Interval-based', 'Condition-based', 'Predictive', 'Run-to-failure'], items: [
      { text: 'Oil every fixed mileage', answer: 'Interval-based', why: 'A fixed mileage, whatever the oil\'s condition, is interval-based.' },
      { text: 'Brake linings replaced when measurement shows wear', answer: 'Condition-based', why: 'Replacing on measured wear is condition-based.' },
      { text: 'Fault trends flag a failing DPF early', answer: 'Predictive', why: 'Using data trends to see a failure coming is predictive.' },
      { text: 'Interior light bulb replaced when it fails', answer: 'Run-to-failure', why: 'A failed cab bulb is cheap and harmless, so run it to failure.' }
    ] } },
    { h: '2. Three goals' },
    { exercise: { type: 'classify', prompt: 'Which goal does each measure?', categories: ['Reliability', 'Availability', 'Cost'], items: [
      { text: 'Breakdown frequency, MTBF', answer: 'Reliability', why: 'How rarely it fails.' },
      { text: 'Share of time ready to work', answer: 'Availability', why: 'Availability is the share of time a unit can work, not sitting in a shop.' },
      { text: 'Cost per mile, hidden failure costs', answer: 'Cost', why: 'These show what the fleet spends to keep running.' }
    ] } },
    { h: '3. Limits of each' },
    { exercise: { type: 'classify', prompt: 'Match the limitation.', categories: ['Interval-based', 'Condition-based', 'Predictive'], items: [
      { text: 'May service too early or too late', answer: 'Interval-based', why: 'Fixed timing ignores how hard each unit actually works.' },
      { text: 'Needs good data and discipline', answer: 'Condition-based', why: 'It only works if measurements are taken and recorded every time.' },
      { text: 'Requires data systems and analysis', answer: 'Predictive', why: 'Predicting failures needs telematics data and someone to read it.' }
    ] } },
    { h: '4. Run-to-failure' },
    { exercise: { type: 'choose', prompt: 'When is run-to-failure acceptable?', options: [
      { text: 'For non-critical, low-cost items', correct: true, why: 'When failure is cheap and harmless, planned work costs more than it saves.' },
      { text: 'For brakes, when the budget is tight this year', correct: false, why: 'Brakes are safety-critical; budget doesn\'t change that.' },
      { text: 'For any item the driver can easily check', correct: false, why: 'Easy to check isn\'t the test; the consequence of failure is.' },
      { text: 'For engines nearing the end of their life', correct: false, why: 'An engine failure is costly and strands the truck.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'Brake linings are changed on a fixed schedule regardless of wear. You propose:', o: ['Replacing them based on measured wear', 'Running them until they fail instead', 'A longer fixed interval for all units', 'Leaving the schedule as it stands'], a: 0, e: 'Condition-based: measurements for brakes.' },
    { t: 'scenario', q: 'Strong fleets use:', o: ['A mix of strategies by item', 'One strategy across the fleet', 'Predictive for each system', 'Run-to-failure to save cost'], a: 0, e: 'A plan is a set of choices.' }
  ],
  takeaways: ['Balance reliability, availability and cost.', 'Mix interval, condition, predictive and run-to-failure.', 'Safety systems are never run to failure.'],
  tips: ['Choose by consequence and predictability.', 'Count planned downtime in availability.'],
  mistakes: ['One strategy for everything.', 'Run-to-failure on safety items.']
});

deepen('expert.m1.l2', {
  minutes: 18,
  body: [
    { h: 'The expensive old unit' },
    { table: { head: ['', 'T-101 (8 yrs, 890,000 mi)', 'Newer units (avg)'], rows: [
      ['Maintenance last year', '$31,000', '$11,000'],
      ['Downtime', '41 days', '6 days'],
      ['Trend', 'CPM rising; value falling', 'Stable']
    ] } },
    { compare: {
      yes: { title: 'What the coordinator brings', items: ['Clean cost and downtime history per unit', 'Repeat and major-component failures', 'Upcoming major repairs', 'Which specs perform best'] },
      no: { title: 'Not the coordinator\'s call', items: ['The final keep-or-replace decision', 'Financing and purchase choices'] }
    } },
    { h: 'Trends across the fleet' },
    { table: { head: ['Pattern', 'Likely systemic issue'], rows: [
      ['Same component fails across a model year', 'Design or spec issue'],
      ['A vendor\'s repairs don\'t hold', 'Vendor quality'],
      ['A route wears tires fast', 'Route conditions']
    ] } }
  ],
  practiceTitle: 'Lifecycle and replacement',
  practice: [
    { h: '1. Order the process' },
    { exercise: { type: 'order', prompt: 'Order the path to a replacement decision.', items: ['Clean history', 'Trend CPM and downtime by age', 'Forecast upcoming major repairs', 'Business case: keep vs replace', 'Leadership and finance decide'] } },
    { h: '2. Your contribution' },
    { exercise: { type: 'multi', prompt: 'What do you bring to a replacement review? Select all that apply.', options: [
      { text: 'CPM trend', correct: true, why: 'A rising cost per mile shows the unit getting more expensive to run.' },
      { text: 'Downtime per unit', correct: true, why: 'Downtime shows how much work the unit loses.' },
      { text: 'Major repairs, past and upcoming', correct: true, why: 'Big repairs ahead can tip the decision to replace.' },
      { text: 'The final decision', correct: false, why: 'Leadership and finance decide.' },
      { text: 'Only this month\'s repair bill', correct: false, why: 'One month doesn\'t show the trend over the unit\'s life.' }
    ] } },
    { h: '3. Read the gap' },
    { exercise: { type: 'extract', prompt: 'Compare T-101 to newer units.', sourceLabel: 'Annual review', source: 'T-101: $31,000 maintenance, 41 days down.\nNewer units average: $11,000, 6 days down.', fields: [
      { label: 'Extra cost vs average ($)', accept: ['20000', '20,000', '$20,000', '$20000'] },
      { label: 'Extra days down', accept: ['35', '35 days'] }
    ] } },
    { h: '4. Spot the trend' },
    { exercise: { type: 'classify', prompt: 'What does each pattern point to?', categories: ['Model year', 'Vendor', 'Route'], items: [
      { text: 'EGR coolers failing on most 2019 units', answer: 'Model year', why: 'Same component, same year.' },
      { text: 'Shop D\'s brake jobs come back', answer: 'Vendor', why: 'One shop\'s repairs failing points to the vendor.' },
      { text: 'Tires wear early on one lane', answer: 'Route', why: 'Wear tied to one lane points to road or route conditions.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'As a unit ages, generally:', o: ['CPM rises while value falls', 'CPM falls while value rises', 'Both CPM and value rise', 'Both stay roughly flat'], a: 0, e: 'At some point, replacing costs less than keeping.' },
    { t: 'scenario', q: 'Why does clean data win replacement debates?', o: ['It makes the business case sound', 'It removes the need for finance', 'It decides the purchase price', 'It replaces the yearly budget'], a: 0, e: 'Data wins.' }
  ],
  takeaways: ['CPM rises with age while value falls.', 'Bring clean cost, downtime and repair history.', 'Leadership and finance decide.'],
  tips: ['Flag units with rising CPM early.', 'Look for model-year, vendor and route patterns.'],
  mistakes: ['Opinions instead of data in replacement talks.', 'Missing upcoming major repairs in the case.']
});

deepen('expert.m1.l3', {
  minutes: 18,
  body: [
    { h: 'Forecast, worked' },
    { table: { head: ['Step', 'Calculation', 'Result'], rows: [
      ['Baseline', '1,200,000 mi × $0.17', '$204,000'],
      ['Known major repairs', '+ engine overhaul', '+$24,000'],
      ['Adjusted forecast', '', '$228,000']
    ] } },
    { h: 'Variance, worked' },
    { table: { head: ['Month', 'Budget', 'Actual', 'Variance', '%'], rows: [
      ['February', '$56,000', '$63,900', '+$7,900', '+14.1%']
    ] } },
    { compare: {
      yes: { title: 'Explained variance', items: ['"Two engine repairs ($11,800) caused the overrun."', '"One is a warranty claim in progress."', '"Without them, CPM was 3% under plan."'] },
      no: { title: 'Number only', items: ['"We were 14% over."', 'No cause, no plan'] }
    } }
  ],
  practiceTitle: 'Budget and forecast',
  practice: [
    { h: '1. Calculate a forecast' },
    { exercise: { type: 'extract', prompt: 'Build the forecast.', sourceLabel: 'Next quarter', source: 'Planned miles: 300,000. CPM: $0.20. Known repair: $8,000 transmission.', fields: [
      { label: 'Baseline ($)', accept: ['60000', '60,000', '$60,000', '$60000'] },
      { label: 'Adjusted forecast ($)', accept: ['68000', '68,000', '$68,000', '$68000'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '300,000 × 0.20 = $60,000. Plus $8,000 = $68,000.' }] },
    { h: '2. Variance' },
    { exercise: { type: 'extract', prompt: 'Calculate the variance.', sourceLabel: 'April', source: 'Budget: $50,000. Actual: $46,000.', fields: [
      { label: 'Variance ($)', accept: ['-4000', '-4,000', '−4,000', '-$4,000', '−$4,000'] },
      { label: 'Variance %', accept: ['-8', '-8%', '−8%', '−8'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '46,000 − 50,000 = −4,000. −4,000 ÷ 50,000 × 100 = −8%: under budget.' }] },
    { h: '3. Budget or forecast?' },
    { exercise: { type: 'classify', prompt: 'Sort each statement.', categories: ['Budget', 'Forecast'], items: [
      { text: 'Set at the start of the year', answer: 'Budget', why: 'The budget is the plan fixed at the start of the year.' },
      { text: 'Updated with what is actually happening', answer: 'Forecast', why: 'A forecast is the plan updated with actual results.' },
      { text: 'Adds a newly known overhaul', answer: 'Forecast', why: 'Adding a newly known cost updates the forecast, not the budget.' }
    ] } },
    { h: '4. Explain it' },
    { exercise: { type: 'multi', prompt: 'What makes a variance explanation useful? Select all that apply.', options: [
      { text: 'The specific events that caused it', correct: true, why: 'Named events show exactly where the money went.' },
      { text: 'Any recoveries in progress, like warranty', correct: true, why: 'Expected recoveries show part of the overrun may come back.' },
      { text: 'The underlying trend without one-offs', correct: true, why: 'Removing one-offs shows whether spending is really rising.' },
      { text: 'A general apology for the overrun', correct: false, why: 'An apology explains nothing about the numbers.' },
      { text: 'A promise that it won\'t happen again', correct: false, why: 'A promise without causes or a plan explains nothing.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A positive variance means:', o: ['Over budget', 'Under budget', 'On budget', 'Budget not set'], a: 0, e: 'Variance = actual − budget.' },
    { t: 'wwyd', q: 'You\'re 14% over budget from two engine repairs. You report:', o: ['The cause, recoveries and trend without them', 'The 14% figure, with no more detail', 'A request to raise next year\'s budget', 'That the shop overcharged on the repairs'], a: 0, e: 'Explain, not just report.' }
  ],
  takeaways: ['Forecast = planned miles × CPM + known major repairs.', 'Variance = actual − budget; % = ÷ budget × 100.', 'Explain variance with causes, not just numbers.'],
  tips: ['Separate one-off events from the trend.', 'Update the forecast monthly.'],
  mistakes: ['Reporting a variance with no cause.', 'Leaving known overhauls out of the forecast.']
});

/* ---------- Expert: KPIs ---------- */
deepen('expert.m2.l1', {
  minutes: 18,
  body: [
    { h: 'PM compliance, worked' },
    { table: { head: ['Item', 'Count'], rows: [
      ['PMs due', '40'],
      ['Done on time', '34'],
      ['Done late', '4'],
      ['Not done', '2'],
      ['PM compliance', '34 ÷ 40 = 85%']
    ] } },
    { msg: { kind: 'note', title: 'Late isn\'t on time', text: 'The 4 late PMs were done, but they don\'t count toward compliance. Compliance measures discipline: on time.' } },
    { compare: {
      yes: { title: 'Defined first', items: ['"Repeat = same system within 30 days."', '"Downtime includes PMs."', '"On time = within the due window."'] },
      no: { title: 'Undefined', items: ['One coordinator uses 30 days, another 90', 'Downtime sometimes includes PMs', 'Results not comparable'] }
    } },
    { msg: { kind: 'bad', title: 'Repeat rate up, breakdowns flat', text: 'Repeat-repair rate 4% → 11% with breakdown frequency flat. Points to diagnosis or repair quality, not reliability in service.' } }
  ],
  practiceTitle: 'Calculate the KPIs',
  practice: [
    { h: '1. Downtime %' },
    { exercise: { type: 'extract', prompt: 'Calculate.', sourceLabel: 'Month', source: 'Available hours: 20,000. Downtime hours: 1,000.', fields: [
      { label: 'Downtime %', accept: ['5', '5%'] }
    ] } },
    { h: '2. Breakdown frequency' },
    { exercise: { type: 'extract', prompt: 'Road calls per 100,000 miles.', sourceLabel: 'Quarter', source: 'Road calls: 12. Miles: 400,000.', fields: [
      { label: 'Per 100,000 mi', accept: ['3', '3.0'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Downtime: 1,000 ÷ 20,000 × 100 = 5%. Breakdowns: 12 ÷ 400,000 × 100,000 = 3.' }] },
    { h: '3. What it tells you' },
    { exercise: { type: 'classify', prompt: 'Match KPI to what it shows.', categories: ['Spend efficiency', 'PM discipline', 'Repair quality', 'In-service reliability'], items: [
      { text: 'Cost per mile', answer: 'Spend efficiency', why: 'Spend divided by miles lets you compare units fairly.' },
      { text: 'PM compliance', answer: 'PM discipline', why: 'The share of PMs done on time shows schedule discipline.' },
      { text: 'Repeat repair rate', answer: 'Repair quality', why: 'Repairs that come back show diagnosis or repair quality.' },
      { text: 'Breakdown frequency', answer: 'In-service reliability', why: 'Road calls show how reliable units are on the road.' }
    ] } },
    { h: '4. Define first' },
    { exercise: { type: 'multi', prompt: 'What must be defined before measuring? Select all that apply.', options: [
      { text: 'Whether downtime includes PMs', correct: true, why: 'Counting PMs or not changes the number; define it first.' },
      { text: 'The repeat window', correct: true, why: 'A fixed window, e.g. 30 days, decides what counts as a repeat.' },
      { text: 'What "on time" means for a PM', correct: true, why: 'Without a set tolerance, compliance means different things.' },
      { text: 'The colour of the dashboard', correct: false, why: 'Display choices don\'t change what is measured.' },
      { text: 'Which vendor to blame for downtime', correct: false, why: 'Blame isn\'t a definition; agree what counts before measuring.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: '40 PMs due; 34 on time, 4 late. PM compliance?', o: ['85%', '95%', '90%', '80%'], a: 0, e: '34 ÷ 40 × 100 = 85%. Late ones don\'t count.' },
    { t: 'wwyd', q: 'Two coordinators use different repeat windows. You:', o: ['Agree one definition before comparing', 'Average their two repeat rates together', 'Use whichever rate looks lower to leaders', 'Drop the repeat KPI altogether'], a: 0, e: 'Inconsistent definitions make KPIs meaningless.' },
    { t: 'scenario', q: 'Repeat rate 4% → 11%, breakdowns flat. Most likely:', o: ['Diagnosis or repair quality slipped', 'Units are failing more on the road', 'PM compliance improved this quarter', 'Cost per mile fell across the fleet'], a: 0, e: 'Repeats measure repair quality.' }
  ],
  takeaways: ['Know each KPI\'s formula and what it shows.', 'Define terms before you measure.', 'Read KPIs together, not alone.'],
  tips: ['Count late PMs separately from on-time.', 'Write definitions on the dashboard.'],
  mistakes: ['Comparing KPIs with different definitions.', 'Counting late PMs as compliant.']
});

deepen('expert.m2.l2', {
  minutes: 18,
  body: [
    { h: 'Two problems, two fixes' },
    { table: { head: ['Change', 'KPI', 'Before', 'After'], rows: [
      ['Fixed recurring aftertreatment issue', 'MTBF', '3,100 h', '3,900 h'],
      ['Approvals moved to 24/7 on-call', 'MTTR', '26 h', '18 h']
    ] } },
    { h: 'Worked numbers' },
    { tabs: [
      { label: 'MTBF', body: ['60,000 operating hours ÷ 20 failures = 3,000 h. Higher is better.'] },
      { label: 'MTTR', body: ['Total repair hours ÷ number of repairs. Lower is better.'] },
      { label: 'Availability', body: ['(1,000 − 60) ÷ 1,000 × 100 = 94%. Higher is better.'] }
    ] },
    { compare: {
      yes: { title: 'Vendor performance', items: ['Turnaround time', 'Cost vs estimate', 'Comeback rate', 'Communication'] },
      no: { title: 'Not enough alone', items: ['Labor rate only', 'Distance only'] }
    } }
  ],
  practiceTitle: 'Read the dashboard',
  practice: [
    { h: '1. Which KPI moves?' },
    { exercise: { type: 'classify', prompt: 'Which KPI does each improvement most directly affect?', categories: ['MTBF', 'MTTR', 'PM compliance'], items: [
      { text: 'Pre-approving common repairs up to a limit', answer: 'MTTR', why: 'Faster approvals cut repair time, so MTTR drops.' },
      { text: 'Eliminating a recurring sensor failure', answer: 'MTBF', why: 'Fewer failures mean longer time between them: MTBF rises.' },
      { text: 'Scheduling PMs during home time', answer: 'PM compliance', why: 'PMs at home time are more likely done on time.' },
      { text: 'Stocking common parts at terminals', answer: 'MTTR', why: 'Less waiting for parts cuts repair time (MTTR).' }
    ] } },
    { h: '2. MTBF' },
    { exercise: { type: 'extract', prompt: 'Calculate MTBF.', sourceLabel: 'Quarter', source: 'Operating hours: 45,000. Failures: 15.', fields: [
      { label: 'MTBF (hours)', accept: ['3000', '3,000'] }
    ] } },
    { h: '3. MTTR' },
    { exercise: { type: 'extract', prompt: 'Calculate MTTR.', sourceLabel: 'Quarter', source: 'Repair hours: 360. Repairs: 18.', fields: [
      { label: 'MTTR (hours)', accept: ['20'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'MTBF: 45,000 ÷ 15 = 3,000 h. MTTR: 360 ÷ 18 = 20 h.' }] },
    { h: '4. Vendor scorecard' },
    { exercise: { type: 'multi', prompt: 'What belongs on a vendor scorecard? Select all that apply.', options: [
      { text: 'Turnaround time', correct: true, why: 'How fast the vendor returns units to service.' },
      { text: 'Cost vs estimate', correct: true, why: 'Shows whether invoices match what was approved.' },
      { text: 'Comeback rate', correct: true, why: 'Repairs that fail again show the vendor\'s quality.' },
      { text: 'Communication', correct: true, why: 'Timely updates let you plan around the repair.' },
      { text: 'Owner\'s favourite truck brand', correct: false, why: 'Personal taste says nothing about vendor performance.' },
      { text: 'Number of bays the shop has', correct: false, why: 'Capacity alone doesn\'t show how well or how fast they repair.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: '1,000 available hours, 60 downtime hours. Availability?', o: ['94%', '96%', '60%', '6%'], a: 0, e: '(1,000 − 60) ÷ 1,000.' },
    { t: 'wwyd', q: 'MTTR is high but MTBF is fine. You look first at:', o: ['Approvals, parts and shop waits', 'The recurring failures on units', 'The PM intervals for the fleet', 'Replacing the oldest units'], a: 0, e: 'MTTR is about repair speed.' }
  ],
  takeaways: ['MTBF: fewer failures. MTTR: faster repairs.', 'Availability = (available − downtime) ÷ available.', 'Match the fix to the KPI that moved.'],
  tips: ['Track vendors on turnaround, accuracy, comebacks, communication.', 'Read MTBF and MTTR together.'],
  mistakes: ['Fixing failures when the problem is repair speed.', 'Judging vendors on rate alone.']
});

/* ---------- Expert: Root Cause ---------- */
deepen('expert.m3.l1', {
  minutes: 18,
  body: [
    { h: 'Three levels' },
    { table: { head: ['Level', 'Belt case', 'Fix'], rows: [
      ['Symptom', 'Warning lamp, squeal', 'Observed'],
      ['Failure', 'Belt broke', 'New belt: returns truck to service'],
      ['Root cause', 'Misaligned pulley wearing the belt', 'Fix alignment: prevents repeat']
    ] } },
    { compare: {
      yes: { title: 'Evidence', items: ['"Coolant tests showed contamination and wrong mix."', '"Repair history: three turbos, three shops."', '"Telematics: idle 40% of engine hours."'] },
      no: { title: 'Assumption', items: ['"The driver must have been abusing it."', '"That shop is useless."', '"Bad luck."'] }
    } },
    { msg: { kind: 'good', title: 'Root cause and fix', text: 'No top-off standard. Fix: approved coolant in trucks, driver guidance, coolant testing at PM.' } }
  ],
  practiceTitle: 'Find the root cause',
  practice: [
    { h: '1. Which level?' },
    { exercise: { type: 'classify', prompt: 'Sort each finding.', categories: ['Symptom', 'Failure', 'Root cause'], items: [
      { text: 'Truck overheating', answer: 'Symptom', why: 'Overheating is what the driver sees: the symptom.' },
      { text: 'Water pump leaking', answer: 'Failure', why: 'The leaking pump is the part that failed.' },
      { text: 'Wrong coolant mix degrading seals', answer: 'Root cause', why: 'The wrong coolant explains why the seal failed: root cause.' },
      { text: 'Drivers had no approved coolant', answer: 'Root cause', why: 'Fixing coolant supply stops it happening again: the actionable root cause.' }
    ] } },
    { h: '2. Order the 5 Whys' },
    { exercise: { type: 'order', prompt: 'Order the T-114 chain.', items: ['Truck overheated', 'Water pump leaked', 'Seal failed early', 'Coolant contaminated and mixed', 'No top-off standard'] } },
    { h: '3. Data sources' },
    { exercise: { type: 'multi', prompt: 'Where do you get evidence? Select all that apply.', options: [
      { text: 'Repair history', correct: true, why: 'Dates, miles and vendors show patterns across repairs.' },
      { text: 'Driver reports and DVIRs', correct: true, why: 'Drivers\' observations show when and how it started.' },
      { text: 'Returned parts', correct: true, why: 'The failed part itself shows how it failed.' },
      { text: 'Fault code history', correct: true, why: 'Telematics codes show what happened before the failure.' },
      { text: 'A supervisor\'s hunch', correct: false, why: 'A hunch is an assumption, not evidence.' },
      { text: 'What another fleet said on a forum', correct: false, why: 'Hearsay about other trucks isn\'t evidence about your unit.' }
    ] } },
    { h: '4. Keep it honest' },
    { exercise: { type: 'choose', prompt: 'Someone says "the driver must have abused it." You:', options: [
      { text: 'Ask what evidence shows that', correct: true, why: 'Blame without evidence stops the search for the real cause.' },
      { text: 'Accept it and close the review today', correct: false, why: 'Closing on an unproven claim leaves the real cause in place.' },
      { text: 'Add it as the root cause for now', correct: false, why: 'Recording an unproven cause misleads later reviews.' },
      { text: 'Change the driver and move on', correct: false, why: 'If the cause is elsewhere, the failure will come back.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'What does fixing the root cause do that fixing the failure doesn\'t?', o: ['Prevents recurrence across the fleet', 'Returns this truck to service faster', 'Lowers this month\'s invoice total', 'Removes the need for PM inspections'], a: 0, e: 'Failure fix returns the truck; root-cause fix keeps it running.' },
    { t: 'wwyd', q: 'T-114 had three turbos at three shops. Next step?', o: ['Review the full history for a root cause', 'Send it to a fourth shop for another', 'Fit a new OEM turbo and release it again', 'Clear the codes and release the unit'], a: 0, e: 'Repeat failures across shops point to an unfound cause.' },
    { t: 'scenario', q: 'When do you stop asking why?', o: ['At a cause you can act on', 'After exactly five questions', 'When someone gets blamed', 'When the truck is running'], a: 0, e: 'Five is a guide; stop at an actionable cause.' }
  ],
  takeaways: ['Symptom, failure, root cause are different.', 'Ask why until you reach something you can fix.', 'Ground each answer in evidence.'],
  tips: ['Send returned parts for inspection.', 'Use repair history across vendors.'],
  mistakes: ['Stopping at the failed part.', 'Accepting blame without evidence.']
});

deepen('expert.m3.l2', {
  minutes: 18,
  body: [
    { h: 'T-120: three vendors, one story' },
    { table: { head: ['Date', 'Vendor', 'What they saw', 'What they missed'], rows: [
      ['04/02', 'Mobile A', 'Derate; ran parked regen', 'Why the DPF loaded'],
      ['04/28', 'Shop B', 'Loaded DPF; cleaned it', 'Earlier regen and codes'],
      ['05/30', 'Dealer C', 'Failed outlet sensor', 'Idle profile'],
      ['06/05', 'Driver report', 'Excess idling', '—']
    ] } },
    { compare: {
      yes: { title: 'Corrective actions', items: ['Monitor regen data to verify the repair holds', 'Idling guidance with operations and drivers', 'Send full history with every repair', 'Check warranty on April/May work', 'Review units with similar idle profiles'] },
      no: { title: 'Not corrective', items: ['Clear codes and release again', 'Another DPF cleaning without asking why', 'New vendor with no history'] }
    } },
    { dialog: [
      ['Shop', 'We\'ll clear the codes and send it out.'],
      ['Coordinator', 'This is the third derate in 60 days. Here\'s the full history: please check the sensor and regen data before release.']
    ] }
  ],
  practiceTitle: 'Run the RCA',
  practice: [
    { h: '1. Contributing factors' },
    { exercise: { type: 'multi', prompt: 'Which were contributing factors for T-120? Select all that apply.', options: [
      { text: 'High idle time limiting passive regen', correct: true, why: 'Idling keeps exhaust too cool to burn off soot.' },
      { text: 'Clearing codes without finding the cause', correct: true, why: 'It hid the problem and let it come back.' },
      { text: 'A failing sensor since April', correct: true, why: 'The first derate points to a sensor problem from the start.' },
      { text: 'The color of the tractor', correct: false, why: 'Paint has nothing to do with aftertreatment faults.' },
      { text: 'Three vendors, no shared history', correct: true, why: 'Nobody saw the whole pattern of repeat derates.' },
      { text: 'The driver using cruise control on the highway', correct: false, why: 'Steady highway running helps regen; it isn\'t a cause.' }
    ] } },
    { h: '2. Read the pattern' },
    { exercise: { type: 'extract', prompt: 'Read the history.', sourceLabel: 'T-120', source: '04/02 · 401,220 mi · derate\n04/28 · 407,900 mi · derate\n05/30 · 415,300 mi · derate', fields: [
      { label: 'Number of derates', accept: ['3', 'three'] },
      { label: 'Roughly how many miles apart?', accept: ['7000', '7,000', 'about 7,000', '~7,000', '7000 miles'] }
    ] } },
    { h: '3. Action type' },
    { exercise: { type: 'classify', prompt: 'What does each action address?', categories: ['Verify the fix', 'Contributing factor', 'Recover cost', 'Prevent elsewhere'], items: [
      { text: 'Monitor regen data', answer: 'Verify the fix', why: 'Watching regens afterwards shows whether the fix held.' },
      { text: 'Idling guidance', answer: 'Contributing factor', why: 'Less idling lets exhaust get hot enough to regenerate.' },
      { text: 'Check warranty on April/May work', answer: 'Recover cost', why: 'Earlier repairs of the same fault may be claimed back.' },
      { text: 'Review similar idle profiles', answer: 'Prevent elsewhere', why: 'Other units idling the same way may be heading for the same fault.' }
    ] } },
    { h: '4. Send the history' },
    { exercise: { type: 'choose', prompt: 'Why do repeat failures persist across vendors?', options: [
      { text: 'Each shop sees only today\'s complaint', correct: true, why: 'Without the history, each shop fixes the symptom again.' },
      { text: 'Vendors don\'t know how to clean a DPF', correct: false, why: 'The shops can do the work; they lack the history.' },
      { text: 'Drivers report faults too late each time', correct: false, why: 'The pattern comes from shops not sharing history.' },
      { text: 'Codes can\'t be read by most shops', correct: false, why: 'Most shops read codes; the missing piece is history.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Why did T-120\'s repairs keep failing?', o: ['They fixed the loaded DPF, not why it loaded', 'The DPF cleaning was done poorly each time', 'The driver ignored the regen requests', 'The dealer fitted the wrong sensor'], a: 0, e: 'Each fixed the immediate failure.' },
  ],
  takeaways: ['Read history across vendors for the pattern.', 'Name contributing factors, then the probable root cause.', 'Actions: verify, fix factors, recover cost, prevent elsewhere.'],
  tips: ['Send relevant history with every repair.', 'Check similar units for the same factor.'],
  mistakes: ['Clearing codes on a repeat failure.', 'Changing vendors without sharing history.']
});

/* ---------- Expert: Complex Breakdowns, Warranty, Leadership ---------- */
deepen('expert.m4.l1', {
  minutes: 18,
  body: [
    { h: '05:30, loaded reefer, brake failure' },
    { table: { head: ['Workstream', 'First action', 'Owner'], rows: [
      ['Safety', 'Driver and truck secure; brake defect means no driving', 'You, first'],
      ['Repair', 'Vendor, diagnosis, parts, ETR', 'You + vendor'],
      ['Load', 'Recovery or reschedule for 10:00 delivery', 'Dispatch, with your facts'],
      ['People', 'Driver care, hours', 'Dispatch, you support'],
      ['Cost', 'Approval, warranty check', 'You, within limits'],
      ['Record', 'Time-stamped log', 'You, throughout']
    ] } },
    { msg: { kind: 'good', title: 'Cadence message', text: '06:00: T-150 brake failure, driver safe at truck stop. Mobile tech ETA 06:40. Reefer holding 34°F. Swap option ready if ETR passes 08:00. Next update 07:00 or at diagnosis.' } },
    { compare: {
      yes: { title: 'Run it in parallel', items: ['Repair and load tracks start together', '"What is the next decision, who makes it, what do they need?"', 'Updates on a fixed rhythm'] },
      no: { title: 'One call at a time', items: ['Load plan starts after diagnosis', 'Answering each caller as they ring', 'No log until the end'] }
    } }
  ],
  practiceTitle: 'Run the workstreams',
  practice: [
    { h: '1. Which workstream?' },
    { exercise: { type: 'classify', prompt: 'Which workstream is each task?', categories: ['Safety', 'Repair', 'Load', 'People', 'Cost'], items: [
      { text: 'Driver off the shoulder, triangles out', answer: 'Safety', why: 'Making the scene safe comes first.' },
      { text: 'Parts ETA from the vendor', answer: 'Repair', why: 'The parts ETA drives when the truck is fixed.' },
      { text: 'Swap plan with dispatch', answer: 'Load', why: 'A swap plan protects the freight and delivery.' },
      { text: 'Hotel and hours for the driver', answer: 'People', why: 'Rest and lodging look after the driver.' },
      { text: 'Approval above your limit', answer: 'Cost', why: 'Spending above your limit is a cost decision.' }
    ] } },
    { h: '2. Order the first moves' },
    { exercise: { type: 'order', prompt: 'Order the first moves.', items: ['Driver and vehicle safe', 'Start repair and load tracks', 'Set the update cadence', 'Log every step with times'] } },
    { h: '3. The next decision' },
    { exercise: { type: 'multi', prompt: 'At any moment you ask: Select all that apply.', options: [
      { text: 'What is the next decision?', correct: true, why: 'Naming the next decision keeps the incident moving in order.' },
      { text: 'Who makes it?', correct: true, why: 'Every decision needs a named owner.' },
      { text: 'What information do they need?', correct: true, why: 'Then you know what to gather for them.' },
      { text: 'Who caused the breakdown?', correct: false, why: 'Blame can wait for the review; act on the incident now.' },
      { text: 'How will this look in the monthly report?', correct: false, why: 'Reporting comes later; keep the incident moving now.' }
    ] } },
    { h: '4. Too many calls' },
    { exercise: { type: 'choose', prompt: 'Dispatch, the customer\'s contact and your manager each call every ten minutes. Best fix?', options: [
      { text: 'A fixed update rhythm to all of them', correct: true, why: 'Regular updates at set times stop the status calls.' },
      { text: 'Answer each call as it comes in, in order', correct: false, why: 'Constant calls leave no time to work the case.' },
      { text: 'Stop answering until the truck is fixed', correct: false, why: 'People left without updates make worse decisions.' },
      { text: 'Ask your manager to take over the case', correct: false, why: 'A handover doesn\'t solve the call pressure.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Why a running time-stamped log?', o: ['It holds every decision for later review', 'It replaces the need for regular updates', 'The vendor asks to see it before paying', 'It lowers the repair cost later on'], a: 0, e: 'The record workstream.' },
    { t: 'wwyd', q: 'When should the load track start?', o: ['Alongside the repair track', 'After diagnosis is complete', 'Once the ETR has slipped', 'When dispatch asks for it'], a: 0, e: 'Parallel workstreams.' }
  ],
  takeaways: ['Six workstreams, safety first.', 'Ask: next decision, who, what they need.', 'Set an update cadence.'],
  tips: ['Start the load track early.', 'Keep a time-stamped log from the first call.'],
  mistakes: ['Handling one call at a time.', 'No update rhythm.']
});

deepen('expert.m6.l1', {
  minutes: 18,
  body: [
    { h: 'Four kinds of cover' },
    { table: { head: ['Case', 'Coverage to check', 'Evidence'], rows: [
      ['Turbo fails 11 months after a shop replaced it', 'Shop parts & labor warranty', 'Prior RO date, mileage, vendor'],
      ['Engine fault on a 14-month-old truck', 'Base or component warranty', 'In-service date, mileage, serial'],
      ['Failure under a purchased plan', 'Extended warranty', 'Contract terms, deductible'],
      ['Brake valve with an open safety recall', 'Recall', 'VIN check']
    ] } },
    { msg: { kind: 'note', title: 'Overlapping windows', text: 'At month 30 the base warranty may have expired, but a shop\'s 12-month repair warranty from a recent repair may still apply. Illustrative; real terms vary.' } },
    { dialog: [
      ['Warrantor', 'Before we approve the engine claim, send T-118\'s PM history.'],
      ['Coordinator', 'Pulling it now from the maintenance system: dates, mileage and oil services.']
    ] }
  ],
  practiceTitle: 'Find and file the claim',
  practice: [
    { h: '1. Which coverage?' },
    { exercise: { type: 'classify', prompt: 'Match each coverage.', categories: ['Base vehicle', 'Component', 'Extended', 'Parts & labor'], items: [
      { text: 'New vehicle defects for a set time or mileage', answer: 'Base vehicle', why: 'Base warranty covers the new vehicle from its in-service date.' },
      { text: 'Engine or transmission terms differing from base', answer: 'Component', why: 'Components can carry their own terms, tracked by serial number.' },
      { text: 'Purchased coverage beyond base', answer: 'Extended', why: 'Extended coverage is bought under a contract.' },
      { text: 'A shop\'s repair, months or miles', answer: 'Parts & labor', why: 'A shop warranty covers its own repair; keep the prior RO.' }
    ] } },
    { h: '2. Claim information' },
    { exercise: { type: 'multi', prompt: 'What does a claim need? Select all that apply.', options: [
      { text: 'VIN and component serials', correct: true, why: 'They identify the exact unit and part under warranty.' },
      { text: 'In-service date and mileage or hours', correct: true, why: 'They show the failure is within the warranty terms.' },
      { text: 'The driver\'s personal phone number', correct: false, why: 'Not part of a claim; keep personal details out.' },
      { text: 'Complaint, cause, correction', correct: true, why: 'The failure description the warranty team reviews.' },
      { text: 'Prior ROs if a repeat', correct: true, why: 'Proof the same failure was already repaired.' },
      { text: 'A quote from a competing dealer', correct: false, why: 'Price shopping doesn\'t support a warranty claim.' },
      { text: 'Maintenance records if asked', correct: true, why: 'E.g. PM compliance, to show the unit was looked after.' }
    ] } },
    { h: '3. Recall first' },
    { exercise: { type: 'choose', prompt: 'T-122 needs a brake valve. The VIN shows an open recall on it. Best move?', options: [
      { text: 'Have the recall done, usually by an authorized dealer', correct: true, why: 'Recall work is done free by authorized dealers.' },
      { text: 'Replace it at the usual shop to save time', correct: false, why: 'Fleet pays for recall work.' },
      { text: 'Ignore the recall, since the valve is failing', correct: false, why: 'The recall still applies and may fix the failure for free.' },
      { text: 'Wait until the next PM to deal with the recall', correct: false, why: 'A brake safety recall shouldn\'t wait.' }
    ] } },
    { h: '4. When to check' },
    { exercise: { type: 'choose', prompt: 'When do you check warranty?', options: [
      { text: 'Before approving the repair', correct: true, why: 'Checking first keeps the claim valid and easier to file.' },
      { text: 'When the invoice is paid at month end', correct: false, why: 'After payment, the claim is harder or too late.' },
      { text: 'Only for trucks under one year old', correct: false, why: 'Shop warranties apply too.' },
      { text: 'When the shop suggests it', correct: false, why: 'Checking warranty is your job, not the shop\'s.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'A warrantor asks for PM history. You:', o: ['Send the PM records with dates and mileage', 'Refuse, since maintenance records are internal', 'Send only the latest invoice copy', 'Ask the shop to reply for you'], a: 0, e: 'Warrantors can ask for PM compliance.' },
    { t: 'scenario', q: 'Why is missed warranty "lost money"?', o: ['The fleet pays for covered repairs', 'Warrantors charge a late fee on claims', 'Shops add premiums to warranty work', 'Recalls cost more each year'], a: 0, e: 'Nobody checked, so the fleet paid.' }
  ],
  takeaways: ['Base, component, extended, parts & labor, recall.', 'Check warranty before approving.', 'Keep VIN, serials, dates, ROs and PM records ready.'],
  tips: ['Check recalls by VIN.', 'Track repair dates for shop warranties.'],
  mistakes: ['Paying for a repeat within a shop warranty.', 'Missing PM records when a warrantor asks.']
});

deepen('expert.m7.l1', {
  minutes: 18,
  body: [
    { h: 'SBAR, worked' },
    { msg: { kind: 'good', title: 'Escalation to fleet manager', text: 'S: T-120 down again, third aftertreatment derate in 60 days.\nB: Repairs 04/02, 04/28, 05/30 at three vendors. Dealer found failed sensor 05/30.\nA: Likely unresolved root cause plus heavy idling. Warranty may cover 05/30 work.\nR: Approve dealer diagnosis today ($450) with full history. Need approval by 11:00.' } },
    { msg: { kind: 'bad', title: 'Escalation with no ask', text: '"T-120 is down again. It\'s had lots of problems. Not sure what to do."' } },
    { h: 'When to escalate' },
    { table: { head: ['Trigger', 'Example'], rows: [
      ['Safety not resolved', 'Brake defect, pressure to release'],
      ['Above your authority', 'Estimate over your limit'],
      ['Customer commitment at risk', 'Downtime threatens a delivery'],
      ['Vendor dispute', 'Invoice far above estimate'],
      ['Policy or budget needed', 'Repeat failures'],
      ['Department conflict', 'Ops and shop disagree']
    ] } },
    { dialog: [
      ['Dispatcher', 'Where is that truck?! The customer is screaming!'],
      ['Coordinator', 'I hear you, this one hurts. Facts: ETR 15:00, parts on site. I can\'t make it sooner, but I can line up a swap by 12:00 if you want it.']
    ] }
  ],
  practiceTitle: 'Escalate well',
  practice: [
    { h: '1. SBAR parts' },
    { exercise: { type: 'classify', prompt: 'Which SBAR part is each line?', categories: ['Situation', 'Background', 'Assessment', 'Recommendation'], items: [
      { text: 'T-120 down, third derate in 60 days', answer: 'Situation', why: 'What is happening now: situation.' },
      { text: 'Repairs at three vendors since April', answer: 'Background', why: 'The history behind it: background.' },
      { text: 'Likely root cause unresolved', answer: 'Assessment', why: 'Your analysis of the problem: assessment.' },
      { text: 'Approve $450 diagnosis by 11:00', answer: 'Recommendation', why: 'A clear ask with a deadline: recommendation.' }
    ] } },
    { h: '2. Escalate or not?' },
    { exercise: { type: 'classify', prompt: 'Escalate, or handle within your role?', categories: ['Escalate', 'Handle'], items: [
      { text: 'Estimate above your approval limit', answer: 'Escalate', why: 'Above your limit needs someone with authority.' },
      { text: 'Routine PM booking', answer: 'Handle', why: 'Booking PMs is part of your job.' },
      { text: 'Manager asks to release a truck with a brake defect', answer: 'Escalate', why: 'A safety defect can\'t be overruled; escalate it.' },
      { text: 'Vendor ETR update to dispatch', answer: 'Handle', why: 'Passing ETRs to dispatch is your job.' }
    ] } },
    { h: '3. Difficult conversation order' },
    { exercise: { type: 'order', prompt: 'Order your reply to an upset dispatcher.', items: ['Acknowledge the pressure', 'Give the facts', 'Say what you can and can\'t do', 'Offer options'] } },
    { h: '4. Customers' },
    { exercise: { type: 'choose', prompt: 'A customer wants a direct update from maintenance. Usually you:', options: [
      { text: 'Coordinate through operations or customer service', correct: true, why: 'Unless your role says otherwise.' },
      { text: 'Call the customer directly with the full repair history', correct: false, why: 'Not usually your role.' },
      { text: 'Ignore the request until the truck is fixed', correct: false, why: 'Route the request; ignoring it upsets the customer.' },
      { text: 'Ask the driver to update the customer for you', correct: false, why: 'Customer updates go through operations, not drivers.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Which makes an escalation easy to act on?', o: ['A clear ask with a deadline', 'A full thread of all emails', 'A summary with no numbers', 'An apology for the trouble'], a: 0, e: 'Recommendation and timing.' }
  ],
  takeaways: ['Escalate on safety, authority, customer risk, disputes, policy, conflict.', 'Use SBAR; end with the ask.', 'Acknowledge, facts, can/can\'t, options.'],
  tips: ['Put the deadline in the ask.', 'Route customers through operations.'],
  mistakes: ['Escalating with no recommendation.', 'Giving way on safety under pressure.']
});

deepen('expert.m7.l2', {
  minutes: 17,
  body: [
    { h: 'Influence without authority' },
    { compare: {
      yes: { title: 'Builds trust', items: ['ETRs that hold', 'Clear, short messages', 'Following up on every commitment', 'Options, not just problems'] },
      no: { title: 'Loses trust', items: ['Optimistic ETRs that slip', 'Long messages with no ask', 'Promises not kept', 'Problems dropped on others'] }
    } },
    { h: 'Right message, right audience' },
    { table: { head: ['Audience', 'What matters', 'When'], rows: [
      ['Dispatch', 'Unit down, ETR, recovery options', 'Now'],
      ['Fleet manager', 'Cost trend, repeat failures, decisions needed', 'This month'],
      ['Shop', 'History, approvals, questions', 'At each step']
    ] } },
    { msg: { kind: 'good', title: 'Leading with the ask', text: '"Need approval by 11:00 for $450 dealer diagnosis on T-120. Third derate in 60 days; history attached. Options: dealer today, or wait for Shop B Thursday."' } }
  ],
  practiceTitle: 'Practice the conversations',
  practice: [
    { h: '1. Trust or not?' },
    { exercise: { type: 'classify', prompt: 'Does each habit build or lose trust?', categories: ['Builds trust', 'Loses trust'], items: [
      { text: 'ETRs that hold', answer: 'Builds trust', why: 'Times that turn out right make your word reliable.' },
      { text: 'Promises not followed up', answer: 'Loses trust', why: 'Missed follow-ups teach people not to rely on you.' },
      { text: 'Bringing options with a problem', answer: 'Builds trust', why: 'Options help others decide quickly.' },
      { text: 'Hopeful ETRs that slip', answer: 'Loses trust', why: 'Optimistic times that slip make every future ETR doubtful.' }
    ] } },
    { h: '2. Audience' },
    { exercise: { type: 'classify', prompt: 'Who needs this message most?', categories: ['Dispatch', 'Fleet manager', 'Shop'], items: [
      { text: 'Unit down, ETR 15:00', answer: 'Dispatch', why: 'Dispatch must plan loads around it now.' },
      { text: 'Repair costs rising on one unit', answer: 'Fleet manager', why: 'Rising costs call for a manager\'s keep-or-replace decision.' },
      { text: 'Full repair history for a repeat', answer: 'Shop', why: 'The shop needs history to find the root cause.' }
    ] } },
    { h: '3. What to bring' },
    { exercise: { type: 'multi', prompt: 'Taking a rising-cost unit to the fleet manager, you bring: Select all that apply.', options: [
      { text: 'The numbers and trend', correct: true, why: 'Data shows the cost rise is real.' },
      { text: 'Options with costs', correct: true, why: 'Options let the manager choose.' },
      { text: 'Your recommendation', correct: true, why: 'Lead with what you think should happen.' },
      { text: 'A complaint about the shop', correct: false, why: 'Complaints alone don\'t help the decision.' },
      { text: 'Every invoice from the past three years, unsorted', correct: false, why: 'Raw paperwork hides the trend; bring a summary.' }
    ] } },
    { h: '4. Self-check' },
    { exercise: { type: 'multi', prompt: 'Which belong on your self-check? Select all that apply.', options: [
      { text: 'Do I lead escalations with the ask?', correct: true, why: 'Starting with the ask gets faster decisions.' },
      { text: 'Do I present options, not just problems?', correct: true, why: 'Options make you useful, not just a messenger.' },
      { text: 'Do I follow up on commitments?', correct: true, why: 'Following up is what builds trust.' },
      { text: 'Do I avoid escalating to look capable?', correct: false, why: 'Escalating when needed is part of doing the job well.' },
      { text: 'Do I wait to be asked before giving updates?', correct: false, why: 'Updating before people ask is what builds trust.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'What makes an escalation lead with impact?', o: ['The ask comes first', 'The history comes first', 'An apology comes first', 'The vendor\'s view comes first'], a: 0, e: 'Lead with the ask.' }
  ],
  takeaways: ['Influence comes from reliability.', 'Match message to audience and timing.', 'Lead with the ask; bring options.'],
  tips: ['Keep ETRs honest.', 'Close every loop you open.'],
  mistakes: ['Optimistic ETRs.', 'Problems without options.']
});

/* ---------- Expert: Disruptions ---------- */
deepen('expert.m8.l1', {
  minutes: 18,
  body: [
    { h: 'Cold snap: who goes first?' },
    { table: { head: ['Unit', 'Situation', 'Triage level'], rows: [
      ['T-108', 'Driver stranded on a narrow shoulder at night', '1. Life safety'],
      ['T-122', 'Brake defect at a truck stop', '2. Safety-critical defect'],
      ['T-131', 'Loaded reefer losing temperature', '3. Time-critical cargo'],
      ['T-140', 'Loaded dry van, no-start', '4. Revenue impact'],
      ['TR-512', 'Empty trailer, lamp out', '5. Routine']
    ] } },
    { compare: {
      yes: { title: 'One picture', items: ['Single status list', 'Leadership updates on a fixed cadence', 'One consolidated view for dispatch'] },
      no: { title: 'Many pictures', items: ['Three people, three lists', 'Updates when someone asks', 'Dozens of separate calls'] }
    } },
    { msg: { kind: 'note', title: 'Capacity', text: 'Bays to the highest safety and operational impact. Mobile for jobs without a bay. Overflow vendor at a higher rate when downtime cost justifies it.' } }
  ],
  practiceTitle: 'Triage the surge',
  practice: [
    { h: '1. Triage order' },
    { exercise: { type: 'order', prompt: 'Order the triage levels.', items: ['Life safety', 'Safety-critical defects', 'Time-critical cargo', 'Revenue impact', 'Routine'] } },
    { h: '2. Classify' },
    { exercise: { type: 'classify', prompt: 'Which level is each?', categories: ['Life safety', 'Safety-critical', 'Time-critical', 'Routine'], items: [
      { text: 'Driver in dangerous weather', answer: 'Life safety', why: 'A person at risk always comes first.' },
      { text: 'Steering fault', answer: 'Safety-critical', why: 'A steering defect is safety-critical: the truck can\'t run.' },
      { text: 'Reefer load with hard deadline', answer: 'Time-critical', why: 'Cargo and a deadline at risk make it time-critical.' },
      { text: 'Wiper blade on a parked empty unit', answer: 'Routine', why: 'A parked empty unit can wait: routine.' }
    ] } },
    { h: '3. Capacity' },
    { exercise: { type: 'multi', prompt: 'How do you stretch limited capacity? Select all that apply.', options: [
      { text: 'Bays to highest combined impact', correct: true, why: 'Give bays to the jobs with the most safety and cost impact.' },
      { text: 'Mobile service for jobs that need no bay', correct: true, why: 'Small jobs done outside free bays for heavy work.' },
      { text: 'Overflow vendor when downtime cost justifies it', correct: true, why: 'Higher rate can pay.' },
      { text: 'First come, first served', correct: false, why: 'Order of calls ignores which jobs matter most.' },
      { text: 'Unlimited overtime every night', correct: false, why: 'Tired technicians make mistakes, and costs climb.' }
    ] } },
    { h: '4. Drivers' },
    { exercise: { type: 'choose', prompt: 'In a disruption, drivers may run out of hours or need lodging. You:', options: [
      { text: 'Coordinate with dispatch and safety; welfare stays a priority', correct: true, why: 'Driver safety and welfare.' },
      { text: 'Leave drivers to sort out lodging on their own', correct: false, why: 'Welfare is a priority.' },
      { text: 'Ask drivers to keep going until the surge ends', correct: false, why: 'Hours rules and safety still apply in a surge.' },
      { text: 'Handle hours questions yourself without dispatch', correct: false, why: 'Dispatch and safety own it.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Stranded driver on a narrow shoulder, warming reefer, trailer lamp out. First?', o: ['The stranded driver', 'The warming reefer', 'The trailer lamp', 'The one called first'], a: 0, e: 'Life safety first.' },
    { t: 'scenario', q: 'When is an overflow vendor at a higher rate worth it?', o: ['When downtime cost justifies it', 'Whenever the usual shop is busy', 'For routine work during a surge', 'When it is closer to the office'], a: 0, e: 'Compare total cost.' }
  ],
  takeaways: ['Triage: life, safety defects, cargo, revenue, routine.', 'Allocate bays by impact; mobile for light work.', 'One status list, fixed update cadence.'],
  tips: ['Keep overflow vendors on file.', 'Give dispatch one consolidated picture.'],
  mistakes: ['First come, first served in a surge.', 'Multiple competing status lists.']
});

deepen('expert.m8.l2', {
  minutes: 17,
  body: [
    { h: 'Bay or mobile?' },
    { table: { head: ['Job', 'Where', 'Why'], rows: [
      ['Brake repair', 'Bay', 'Heavy tools, lift'],
      ['Derate diagnosis', 'Bay', 'Long labor, equipment'],
      ['Lamp out', 'Mobile', 'Light job on site'],
      ['Tire', 'Mobile', 'Roadside service'],
      ['Air line', 'Mobile', 'Light job on site']
    ] } },
    { h: 'Leadership update' },
    { msg: { kind: 'good', title: '07:00 update', text: '9 units down (7% of fleet). 2 drivers in unsafe locations: tows en route, ETA 30 min. 1 reefer at risk: mobile reefer tech ETA 45 min. 4 loaded units: 2 recovered by swaps, 2 late (ops notifying customers). Need: approval for overflow shop at +$25/h. Next update 08:00.' } },
    { msg: { kind: 'bad', title: 'Update', text: '"It\'s bad out there, we\'re handling it."' } }
  ],
  practiceTitle: 'Work the live board',
  practice: [
    { h: '1. Bay or mobile' },
    { exercise: { type: 'classify', prompt: 'Where does each job go?', categories: ['Bay', 'Mobile'], items: [
      { text: 'Engine diagnosis with derate', answer: 'Bay', why: 'Engine work needs a bay, lift and tools.' },
      { text: 'Lamp out on a trailer', answer: 'Mobile', why: 'A mobile tech can change a lamp anywhere.' },
      { text: 'Brake chamber and linings', answer: 'Bay', why: 'Brake work needs a bay and lift.' },
      { text: 'Flat tire', answer: 'Mobile', why: 'A mobile tire service can fix it on site.' }
    ] } },
    { h: '2. Update parts' },
    { exercise: { type: 'multi', prompt: 'What does leadership need in an update? Select all that apply.', options: [
      { text: 'How many units are down', correct: true, why: 'Shows the scale of the problem at a glance.' },
      { text: 'The full repair history of each down unit', correct: false, why: 'Too much detail; it belongs in the shop log, not the update.' },
      { text: 'Loads at risk', correct: true, why: 'Shows the customer and revenue impact.' },
      { text: 'What you\'re doing', correct: true, why: 'Shows the actions already under way.' },
      { text: 'Which technician caused each delay', correct: false, why: 'Blame doesn\'t help a decision; give facts and next steps.' },
      { text: 'What you need from them', correct: true, why: 'The ask: a decision, money or people.' },
      { text: 'When the next update comes', correct: true, why: 'Sets the cadence so nobody has to chase you.' }
    ] } },
    { h: '3. Read the update' },
    { exercise: { type: 'extract', prompt: 'Read the 07:00 update above.', sourceLabel: '07:00 update', source: '9 units down (7% of fleet). 2 drivers in unsafe locations. 4 loaded units: 2 recovered by swaps, 2 late. Need: approval for overflow shop at +$25/h. Next update 08:00.', fields: [
      { label: 'Units down', accept: ['9', 'nine'] },
      { label: 'The ask', accept: ['overflow shop', 'approval for overflow shop', 'overflow shop approval', 'approval for overflow shop at +$25/h'] },
      { label: 'Next update', accept: ['08:00', '8:00', '8 am', '8am'] }
    ] } },
    { h: '4. Dispatch pressure' },
    { exercise: { type: 'choose', prompt: 'Dispatch wants an empty trailer\'s lamp fixed first. A driver is stuck somewhere unsafe. You:', options: [
      { text: 'Driver first, then plan the lamp with mobile', correct: true, why: 'Life safety comes before any equipment job.' },
      { text: 'Fix the lamp first, since dispatch needs the trailer', correct: false, why: 'An empty trailer\'s lamp can wait; a driver at risk can\'t.' },
      { text: 'Send both jobs to the same bay in order of calls', correct: false, why: 'Order of calls ignores the danger to the driver.' },
      { text: 'Ask dispatch to decide who goes first', correct: false, why: 'Life safety isn\'t up for negotiation.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'In a surge, the scarce resource is:', o: ['Shop bays', 'Phone lines', 'Fuel cards', 'Trailers'], a: 0, e: 'Keep bays for heavy work.' },
    { t: 'scenario', q: 'Which job goes to mobile instead of a bay?', o: ['A tire on a loaded unit', 'A derate diagnosis job', 'A full brake repair', 'An engine fault check'], a: 0, e: 'Light jobs go mobile.' }
  ],
  takeaways: ['Bays for heavy work; mobile for light work.', 'Updates: numbers, risks, actions, ask, next time.', 'Triage holds under pressure.'],
  tips: ['Put the ask in every leadership update.', 'State the next update time.'],
  mistakes: ['Forwarding raw threads.', 'Using bays for lamp jobs in a surge.']
});

deepen('expert.m8.l3', {
  minutes: 17,
  body: [
    { h: 'AAR: cold snap 01/14' },
    { table: { head: ['Question', 'Answer'], rows: [
      ['What was planned?', 'Winter PM with fuel additive and battery tests by 12/01'],
      ['What happened?', '4 units missed winter PM; 6 gelled-fuel no-starts'],
      ['Why the difference?', 'PM slots lost to a shop closure in November; no escalation'],
      ['What changes?', 'Winter-prep tracker, weekly review. Owner: J. Taylor. Due 10/15']
    ] } },
    { compare: {
      yes: { title: 'Specific action', items: ['"Winter-prep tracker with weekly review, owner J. Taylor, due 10/15."', '"Check each lane\'s tow list every quarter, owner and date."'] },
      no: { title: 'Weak action', items: ['"We should prepare better for winter."', '"Be more careful."'] }
    } },
    { msg: { kind: 'note', title: 'Blame-free, not accountability-free', text: 'Look at process and decisions, not personalities. Every action still has a named owner and a due date.' } }
  ],
  practiceTitle: 'Run the AAR',
  practice: [
    { h: '1. Order the questions' },
    { exercise: { type: 'order', prompt: 'Order the four AAR questions.', items: ['What was planned?', 'What happened?', 'Why the difference?', 'What changes?'] } },
    { h: '2. What or why?' },
    { exercise: { type: 'classify', prompt: 'Sort each statement.', categories: ['What happened', 'Why'], items: [
      { text: 'The tow took four hours', answer: 'What happened', why: 'A fact on the timeline: what happened.' },
      { text: 'Nobody had checked that lane\'s tow list in a year', answer: 'Why', why: 'An out-of-date tow list explains the delay: why.' },
      { text: 'Two loads missed appointments', answer: 'What happened', why: 'A fact about the outcome: what happened.' },
      { text: 'PM slots were lost to a shop closure', answer: 'Why', why: 'The shop closure explains the missed PMs: why.' }
    ] } },
    { h: '3. Strong action' },
    { exercise: { type: 'choose', prompt: 'Which is a strong AAR action?', options: [
      { text: 'Winter-prep tracker, weekly review, owner and due date', correct: true, why: 'An action with an owner and date actually gets done.' },
      { text: 'Everyone should prepare better for next winter', correct: false, why: 'No owner, no date.' },
      { text: 'Remind the team to be careful in cold weather', correct: false, why: 'Not a process change.' },
      { text: 'Note that the cold snap was unusually severe', correct: false, why: 'Describing the weather changes nothing next time.' }
    ] } },
    { h: '4. What worked' },
    { exercise: { type: 'multi', prompt: 'What belongs under "worked well"? Select all that apply.', options: [
      { text: 'Triage by life safety', correct: true, why: 'It protected drivers first, so keep doing it.' },
      { text: 'Hourly leadership updates', correct: true, why: 'Regular updates stopped status calls, so keep them.' },
      { text: 'Gelled-fuel no-starts', correct: false, why: 'That was a problem, not something that worked well.' },
      { text: 'The tow that took four hours', correct: false, why: 'The slow tow was a problem to fix, not something that worked.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Main goal of an after-action review?', o: ['Improve the process', 'Find who to blame', 'Close the incident file', 'Report costs to finance'], a: 0, e: 'Blame-free, process-focused.' },
    { t: 'scenario', q: 'When should the AAR happen?', o: ['Soon after, before lessons are forgotten', 'Only if leadership asks for one', 'At the end of the year with the other reviews', 'Before the disruption fully ends'], a: 0, e: 'Capture lessons while attention lasts.' }
  ],
  takeaways: ['Planned, happened, why, what changes.', 'Separate the timeline from the cause.', 'Every action: owner and due date.'],
  tips: ['Record what worked as well.', 'Hold the AAR soon after the event.'],
  mistakes: ['Vague actions.', 'Mixing blame into the review.']
});

/* ---------- Expert: Telematics and Data ---------- */
deepen('expert.m9.l1', {
  minutes: 18,
  body: [
    { h: 'Tier the alerts' },
    { table: { head: ['Tier', 'Examples', 'Response'], rows: [
      ['Act now', 'Stop-engine, low oil pressure, high coolant temp, air/brake faults', 'Contact driver at once'],
      ['Act today', 'Aftertreatment, DEF, repeated active codes', 'Plan a shop visit today'],
      ['Plan it', 'Codes that can wait for the next PM', 'Add to the PM'],
      ['Watch', 'Inactive or one-time codes', 'Trend them']
    ] } },
    { msg: { kind: 'bad', title: 'Alert fatigue', text: '400 alerts a day, all treated the same. A low oil pressure alert was missed.' } },
    { dialog: [
      ['Coordinator', 'Telematics shows an active NOx sensor code on T-140. Any warning lamps or loss of power?'],
      ['Driver', 'Amber lamp, runs fine.'],
      ['Coordinator', 'Thanks. I\'ll plan a shop visit with the code and snapshot, so they start with the right information.']
    ] }
  ],
  practiceTitle: 'Triage the alerts',
  practice: [
    { h: '1. Tier' },
    { exercise: { type: 'classify', prompt: 'Which tier?', categories: ['Act now', 'Act today', 'Plan it', 'Watch'], items: [
      { text: 'Low oil pressure', answer: 'Act now', why: 'Running without oil pressure can wreck the engine within minutes.' },
      { text: 'DEF fault, derate risk', answer: 'Act today', why: 'A derate is coming, so fix it today.' },
      { text: 'Minor code fixable at next PM', answer: 'Plan it', why: 'Low impact, so combine it with the next visit.' },
      { text: 'Inactive one-time code', answer: 'Watch', why: 'Not active now; watch for it coming back.' }
    ] } },
    { h: '2. Order the flow' },
    { exercise: { type: 'order', prompt: 'Order fault code to action.', items: ['Fault occurs', 'Telematics alert', 'Tier it', 'Contact driver', 'Route to shop'] } },
    { h: '3. Routing' },
    { exercise: { type: 'choose', prompt: 'An aftertreatment fault with derate shows in telematics. How does it help routing?', options: [
      { text: 'Send the unit to a shop that can do aftertreatment work, with codes', correct: true, why: 'Right shop first time.' },
      { text: 'Send it to the nearest shop whatever its capability', correct: false, why: 'A shop without aftertreatment tools wastes the trip.' },
      { text: 'Wait for the driver to call it in before acting', correct: false, why: 'Act before they call.' },
      { text: 'Clear the code remotely and keep running', correct: false, why: 'Clearing a code isn\'t a repair; the derate returns.' }
    ] } },
    { h: '4. A rising row' },
    { exercise: { type: 'choose', prompt: 'T-120\'s active alerts rise week after week. You:', options: [
      { text: 'Plan a proactive dealer visit', correct: true, why: 'Heading for roadside failure.' },
      { text: 'Mute T-120\'s alerts to cut the noise', correct: false, why: 'Muting hides the very trend that warns of a failure.' },
      { text: 'Wait for a stop-engine alert to appear', correct: false, why: 'By then the truck may already be stranded.' },
      { text: 'Ask the driver to ignore the amber lamp', correct: false, why: 'Ignoring warnings lets the fault get worse.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'An active NOx sensor code appears. Next step?', o: ['Confirm symptoms with the driver; plan visit', 'Order a new NOx sensor to fit right away', 'Clear the code remotely and wait a day', 'Stop the truck where it is parked at once'], a: 0, e: 'Confirm, then route with codes and history.' },
    { t: 'scenario', q: 'What should you do with inactive one-time codes?', o: ['Trend them over time', 'Act on them at once', 'Delete them from the log', 'Send the unit to a shop'], a: 0, e: 'Watch tier.' }
  ],
  takeaways: ['Tier alerts: act now, today, plan, watch.', 'Confirm with the driver; route with codes and history.', 'Rising alert trends predict roadside failures.'],
  tips: ['Send snapshot data to the shop.', 'Review alert trends weekly.'],
  mistakes: ['Treating every alert the same.', 'Ordering parts from a code alone.']
});

deepen('expert.m9.l2', {
  minutes: 18,
  body: [
    { h: 'Data quality, worked' },
    { compare: {
      yes: { title: 'Usable work order', items: ['System code: aftertreatment', 'Meter: 415,300 mi', 'Complaint: derate, DPF lamp', 'Cause: failed outlet temp sensor', 'Correction: sensor replaced, parked regen', 'Vendor and invoice linked; down and released times'] },
      no: { title: 'Unusable work order', items: ['"Fixed truck."', 'No meter, no system code', 'No vendor or invoice link'] }
    } },
    { h: 'Leading vs lagging' },
    { table: { head: ['Leading (predict)', 'Lagging (report)'], rows: [
      ['PM compliance', 'Road calls'],
      ['Open DVIR defects', 'Downtime'],
      ['Active fault-code trends', 'Cost per mile'],
      ['Overdue inspections', 'Repeat repairs']
    ] } },
    { msg: { kind: 'note', title: 'Before a CMMS', text: 'Cases in email, costs in a spreadsheet, PMs on a whiteboard. A CMMS brings cases, work orders, PM schedules, parts and costs into one place.' } }
  ],
  practiceTitle: 'Make the data work',
  practice: [
    { h: '1. Rule and reason' },
    { exercise: { type: 'classify', prompt: 'Which decision does each rule enable?', categories: ['Trends by system', 'PM and MTBF', 'RCA and repeats', 'Downtime KPIs'], items: [
      { text: 'Standard system codes on every work order', answer: 'Trends by system', why: 'Codes let you group repairs by system to spot trends.' },
      { text: 'Meter reading on every event', answer: 'PM and MTBF', why: 'Readings let you schedule PMs and calculate MTBF.' },
      { text: 'Complaint, cause, correction required', answer: 'RCA and repeats', why: 'These details let you trace root causes and repeats.' },
      { text: 'Down and released timestamps', answer: 'Downtime KPIs', why: 'Exact times let you measure downtime and availability.' }
    ] } },
    { h: '2. Leading or lagging?' },
    { exercise: { type: 'classify', prompt: 'Sort each indicator.', categories: ['Leading', 'Lagging'], items: [
      { text: 'Open DVIR defects', answer: 'Leading', why: 'Defects still open predict problems: leading.' },
      { text: 'Road calls', answer: 'Lagging', why: 'Road calls report failures that already happened: lagging.' },
      { text: 'Overdue inspections', answer: 'Leading', why: 'Missed inspections predict risk: leading.' },
      { text: 'Cost per mile', answer: 'Lagging', why: 'Spend divided by miles lets you compare units fairly.' }
    ] } },
    { h: '3. The cycle' },
    { exercise: { type: 'order', prompt: 'Order the data-to-decision cycle.', items: ['Capture', 'Clean', 'Analyze', 'Act', 'Measure'] } },
    { h: '4. What feeds the system' },
    { exercise: { type: 'multi', prompt: 'What feeds a maintenance system? Select all that apply.', options: [
      { text: 'Telematics', correct: true, why: 'Codes, meter readings and idle time come in automatically.' },
      { text: 'DVIRs', correct: true, why: 'Drivers report defects the system must track.' },
      { text: 'Work orders and invoices', correct: true, why: 'Repairs and costs build the unit\'s history.' },
      { text: 'Inspections', correct: true, why: 'Annual and roadside results show condition and compliance.' },
      { text: 'Drivers\' personal messages', correct: false, why: 'Private messages don\'t belong in the maintenance system.' },
      { text: 'Driver payroll', correct: false, why: 'Pay records aren\'t maintenance data.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Years of work orders say "fixed truck." What would have shown road calls by system?', o: ['Standard system codes on each work order', 'More detailed invoices from vendors', 'A bigger budget for the maintenance team', 'Longer case notes written by drivers'], a: 0, e: 'Codes make trends possible.' },
    { t: 'scenario', q: 'Why require a meter reading on every event?', o: ['PM, warranty and MTBF depend on it', 'The shop needs it to set its rates', 'It replaces the need for timestamps', 'Drivers are paid by those readings'], a: 0, e: 'Mileage drives many decisions.' }
  ],
  takeaways: ['A CMMS brings cases, work orders, PMs, parts and costs together.', 'Data rules: codes, meters, complaint-cause-correction, links, times.', 'Leading indicators predict; lagging report.'],
  tips: ['Require complaint, cause, correction.', 'Watch open DVIR defects weekly.'],
  mistakes: ['"Fixed truck" work orders.', 'Steering only by lagging numbers.']
});
