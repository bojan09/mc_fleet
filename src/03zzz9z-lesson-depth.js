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
    if (practiceTitle) l.practical.title = practiceTitle;
    l.practical.blocks.push(...practice);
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
      { text: 'Your guess that the shipper miscounted', correct: false, why: 'A guess in writing can be used against you. State facts.' }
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
      { text: 'A crew at the warehouse charges $250 to unload', answer: 'Lumper', why: 'Third-party unloading.' },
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
      { text: 'In and out times signed on the BOL, or a record the rate con accepts', correct: true, why: 'The core proof.' },
      { text: 'Your written notice to the broker before free time ended', correct: true, why: 'Many rate cons require it.' },
      { text: 'The rate con terms: free time, rate and increments', correct: true, why: 'So the amount matches what was agreed.' },
      { text: 'The driver\'s opinion of the receiver', correct: false, why: 'Not proof of anything.' },
      { text: 'Telematics arrival and departure times, as backup', correct: true, why: 'Supports the claim if the broker accepts it.' }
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
      { text: 'Nashville: 10 out, 8 in', correct: false, why: 'Close to balanced.' },
      { text: 'Atlanta: 40 out', correct: false, why: 'Atlanta has plenty of outbound freight already.' },
      { text: 'Charlotte: 6 out, 14 in', correct: false, why: 'A gap, but smaller than Chicago\'s.' }
    ] } },
    { h: '2. Name the term' },
    { exercise: { type: 'classify', prompt: 'Match each description to its term.', categories: ['Headhaul', 'Backhaul', 'Triangle'], items: [
      { text: 'Atlanta to Chicago, the busy outbound lane with better rates', answer: 'Headhaul', why: 'The strong direction.' },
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
      { text: 'J. Park and A. Ruiz both work in the same week', correct: false, why: 'Not a gap, as long as shifts allow rest.' }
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
      { text: 'Who approved the repair overnight', correct: true, why: 'So the invoice can be checked against the approval.' }
    ] } },
    { h: '3. Write "who" the right way' },
    { exercise: { type: 'classify', prompt: 'Is each "who picks it up" line good or weak?', categories: ['Good', 'Weak'], items: [
      { text: 'Who: Maintenance desk', answer: 'Good', why: 'A team that is staffed in the morning.' },
      { text: 'Who: call Dave on his cell', answer: 'Weak', why: 'A personal phone; Dave may be off today.' },
      { text: 'Who: Dispatch (load 51990 owner)', answer: 'Good', why: 'A role, with the load it concerns.' },
      { text: 'Who: someone in the morning', answer: 'Weak', why: 'Nobody owns it.' }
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
      { text: 'Where are you parked, and is it safe?', correct: true, why: 'Always first.' },
      { text: 'How are you feeling?', correct: true, why: 'Illness may need medical help.' },
      { text: 'Do you have water, food, medication and phone battery?', correct: true, why: 'Basic needs for the night.' },
      { text: 'How many hours do you have left?', correct: true, why: 'Decides tomorrow\'s plan.' },
      { text: 'Why didn\'t you check the heater before leaving?', correct: false, why: 'Blame doesn\'t help tonight.' }
    ] } },
    { h: '3. Pick the request' },
    { exercise: { type: 'choose', prompt: 'Which message to your team leader is ready for a decision?', options: [
      { text: '"T-412 stranded, −15°F, no heat. Road Inn 4 mi $119 or Lakeview 7 mi $145; ride ~$22. Shop opens 07:00. Recommend Road Inn."', correct: true, why: 'Situation, priced options, and a recommendation.' },
      { text: '"Driver is cold, can we get a hotel?"', correct: false, why: 'No location, prices or options.' },
      { text: '"I booked Lakeview, the driver is on the way."', correct: false, why: 'Spending without approval.' },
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
      { text: 'What the load is worth', correct: false, why: 'Not needed, and risky to share.' }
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
      { text: 'Same brake issue back within 30 days', answer: 'Quality', why: 'A comeback.' },
      { text: 'Average 5.2 hours from arrival to release', answer: 'Repair time', why: 'Time to get the unit back.' },
      { text: 'Diagnosis call came 6 hours after the promised time', answer: 'Communication', why: 'Late updates.' },
      { text: 'Invoices average 18% above the approved estimate', answer: 'Cost', why: 'Invoice against estimate.' }
    ] } },
    { h: '3. Fair or not?' },
    { exercise: { type: 'multi', prompt: 'Which make a vendor comparison fair? Select all that apply.', options: [
      { text: 'The same time period for each vendor', correct: true, why: 'Seasons change repair times.' },
      { text: 'The number of jobs beside each rate', correct: true, why: 'Small numbers mislead.' },
      { text: 'Comparing similar types of work', correct: true, why: 'Tire jobs and engine jobs differ.' },
      { text: 'Weights chosen after you see which vendor you like', correct: false, why: 'Weights come from priorities, agreed first.' },
      { text: 'Checking that each comeback was really the vendor\'s', correct: true, why: 'Read the history before counting it.' }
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
      { text: 'Book a mobile tech for diagnosis', answer: 'Repair', why: 'Finding the fault.' },
      { text: 'Find a spare tractor within 100 miles', answer: 'Recovery plan', why: 'Option to save the load.' },
      { text: 'Check parts availability at three dealers', answer: 'Repair', why: 'Getting the truck fixed.' },
      { text: 'Ask the broker if delivery can move to the afternoon', answer: 'Recovery plan', why: 'Option on the delivery side.' },
      { text: 'Approve the tow to the dealer', answer: 'Repair', why: 'Moves the repair forward.' }
    ] } },
    { h: '3. Order the response' },
    { exercise: { type: 'order', prompt: 'A tractor breaks down loaded with a 2-day part delay. Put your steps in order.', items: ['Confirm the driver and truck are safe', 'Get a diagnosis and parts ETA', 'Bring dispatch the recovery options with times', 'Agree the plan and update the broker through dispatch', 'Document every decision and time in the case'] } },
    { h: '4. What does dispatch need?' },
    { exercise: { type: 'multi', prompt: 'What should your update to dispatch include? Select all that apply.', options: [
      { text: 'Unit, location and status', correct: true, why: 'Where things stand.' },
      { text: 'Repair ETR and how confident you are', correct: true, why: 'Low confidence changes their plan.' },
      { text: 'Recovery options with times', correct: true, why: 'So they can choose.' },
      { text: 'The full diagnostic codes list', correct: false, why: 'Useful to maintenance, not to dispatch.' },
      { text: 'When you will update next', correct: true, why: 'So they don\'t have to chase you.' }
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
      { text: 'Which units missed their service?', answer: 'Filter by PM status', why: 'Overdue PMs.' },
      { text: 'Which unit keeps having the same fault?', answer: 'Sort by repeat failures', why: 'Repeats at the top.' },
      { text: 'Which units need booking this week?', answer: 'Filter by PM status', why: 'Due soon.' }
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
      { text: 'Plan T-140\'s PM around its loads', correct: true, why: 'Due soon; book it now.' }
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
      { text: 'Escalate as appropriate', answer: 'Needs rewriting', why: 'To whom? When?' },
      { text: 'Contact Mike if anything looks wrong', answer: 'Needs rewriting', why: 'One person, no backup, no trigger.' },
      { text: 'Save camera footage for the yard gate from 1 hour before to 1 hour after', answer: 'Usable', why: 'Specific and doable.' },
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
      { text: 'A facilitator reads a cargo-fraud email scenario in stages', answer: 'Tabletop', why: 'Walk-through.' }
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
