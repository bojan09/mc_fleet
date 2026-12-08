/* Operations paths: Dispatch finals, glossary terms and flashcards.
   All companies, people, loads and amounts are fictional. */
EXAMS.dispatch = {
  passing: 0.75,
  intro: 'Monday, 07:00. You run the dispatch desk for eight trucks this week. Book and assign loads, keep drivers safe and inside their hours, and keep promises to customers and drivers. Each step is scored; 75% is required to pass.',
  caseFile: [['Week', 'Mon – Fri'], ['Desk', '8 trucks, 70-hour / 8-day schedule'], ['Drivers', 'Driver 21, Driver 34, Driver 52 (fictional)']],
  steps: [
    { label: 'Booking', title: 'A load on the board',
      blocks: [{ msg: { kind: 'note', title: 'Load board · 07:20', text: 'Salina KS → Joliet IL, 53\' dry van, 41,000 lb, PU Tue 08:00, DEL Wed 06:00. $3.45/mi. Broker: "Prairie Line Logistics", MC listed. Contact by free email address only. "Book now, other carriers waiting."' } }],
      exercise: { type: 'choose', prompt: 'The lane usually pays about $2.30 a mile. What do you do?', options: [
        { text: 'Book it: the rate is excellent', correct: false, why: 'A rate far above the market plus pressure is a red flag.' },
        { text: 'Check the MC number in FMCSA records and call the company through the official number before booking', correct: true, why: 'Verify through official records, not the post.' },
        { text: 'Book it and send the driver\'s phone number so they can coordinate', correct: false, why: 'Don\'t share driver details before the broker is verified.' },
        { text: 'Ask the poster to confirm by email that they are real', correct: false, why: 'The person who contacted you can\'t verify themselves.' }
      ] } },
    { label: 'Fit', title: 'Does the load fit?',
      exercise: { type: 'multi', prompt: 'A verified broker offers Salina → Joliet for Driver 21. What do you check before booking? Select all that apply.', options: [
        { text: 'Driver 21\'s hours to reach pickup and delivery, with breaks', correct: true, why: 'Hours decide whether the load is possible.' },
        { text: 'Trailer type, length and load bars', correct: true, why: 'Equipment must match.' },
        { text: 'The weight against what the truck can legally carry', correct: true, why: 'Overweight loads are refused or fined.' },
        { text: 'Whether the receiver is a big company', correct: false, why: 'Size doesn\'t decide fit.' },
        { text: 'Detention terms and the rate on the written confirmation', correct: true, why: 'Written terms protect the money.' }
      ] } },
    { label: 'Assign', title: 'Dispatch instructions',
      exercise: { type: 'choose', prompt: 'Which dispatch message is best?', options: [
        { text: '"Salina Tue morning, Joliet Wed. Call me."', correct: false, why: 'No addresses, numbers or instructions.' },
        { text: '"PU Grainfield Foods, 1400 Mill Rd, Salina KS, appt Tue 08:00, PU# 77410, 2 load bars, seal # on BOL. DEL Lakeview DC, 9 Harbor Ave, Joliet IL, Wed 06:00, gate 3. BOL signed, photo to app. Check in after loading and 18:00."', correct: true, why: 'Complete, in a set order, with references and check-ins.' },
        { text: 'A screenshot of the rate confirmation only', correct: false, why: 'May hide special instructions and show rates you keep private.' },
        { text: '"Same as last week."', correct: false, why: 'Never assume; give full instructions every time.' }
      ] } },
    { label: 'Hours', title: 'The weekly limit',
      blocks: [{ msg: { kind: 'note', title: 'ELD · Monday', text: 'Driver 34: 63 hours on duty in the last 8 days. Home time promised Friday evening.' } }],
      exercise: { type: 'choose', prompt: 'A 2-day load needs about 20 hours on duty. What is the best plan?', options: [
        { text: 'Book it: the daily limits fit each day', correct: false, why: '63 + 20 is over 70: the weekly limit stops it.' },
        { text: 'Plan a short load or a 34-hour restart first, then loads that deliver near home by Friday', correct: true, why: 'Plan the week and keep the home time promise.' },
        { text: 'Book it and ask the driver to log loading as off duty', correct: false, why: 'Falsifying logs is illegal.' },
        { text: 'Book it and send the driver home on Saturday instead', correct: false, why: 'Still over the hours, and it breaks the promise.' }
      ] } },
    { label: 'Check call', title: 'Running late',
      blocks: [{ dialog: [['Driver 21', 'Shipper had me in the door at 10:30, loaded at 13:10. I\'m leaving now.']] }],
      exercise: { type: 'multi', prompt: 'Appointment was 08:00, the driver arrived 07:40. What do you do now? Select all that apply.', options: [
        { text: 'Record arrival, in-door and out times for detention', correct: true, why: 'Detention is billed on documented times.' },
        { text: 'Recalculate the ETA with driving limits and breaks', correct: true, why: 'The old ETA is no longer true.' },
        { text: 'Tell the broker or customer the new ETA and ask about the delivery appointment', correct: true, why: 'Early updates keep trust.' },
        { text: 'Ask the driver to skip the 30-minute break to catch up', correct: false, why: 'Never ask a driver to break the rules.' }
      ] } },
    { label: 'Weather', title: 'Ice on the route',
      blocks: [{ dialog: [['Driver 52', 'Freezing rain ahead on I-80. I want to stop at the next truck stop until the roads are treated.']] }],
      exercise: { type: 'choose', prompt: 'What do you say?', options: [
        { text: '"Good call. Stop safely; I\'ll update the customer and replan."', correct: true, why: 'In hazardous conditions the driver decides to stop (49 CFR 392.14).' },
        { text: '"Try to push through, the customer is strict."', correct: false, why: 'Pressure to drive in unsafe conditions is coercion (49 CFR 390.6).' },
        { text: '"Slow down but keep going."', correct: false, why: 'The driver has made a safety call; support it.' },
        { text: '"Your call, but you\'ll be paid less if late."', correct: false, why: 'Threatening pay is coercion.' }
      ] } },
    { label: 'Breakdown', title: 'A warning lamp',
      blocks: [{ msg: { kind: 'note', title: 'Driver 21 · 15:20', text: 'Low air warning came on, I pulled onto the shoulder, I-55 NB mile 210. Hazards on.' } }],
      exercise: { type: 'order', prompt: 'Put your first actions in order.', items: [
        'Confirm the driver is safe and warning devices are out',
        'Hand the repair to maintenance with unit, location and the problem in the driver\'s words',
        'Update the ETA and tell the customer',
        'Record the times and actions in the load notes'
      ] } },
    { label: 'Home', title: 'Keeping the promise',
      exercise: { type: 'choose', prompt: 'On Thursday a delay puts Driver 34\'s Friday home time at risk. What do you do?', options: [
        { text: 'Say nothing until Friday afternoon', correct: false, why: 'Late bad news is worse news.' },
        { text: 'Tell the driver now and offer options: a relay, a shorter load, or another delivery near home', correct: true, why: 'Home time is a promise: be honest early and offer choices.' },
        { text: 'Ask the driver to drive overnight to make it', correct: false, why: 'Not if it breaks hours or safety.' },
        { text: 'Cancel the driver\'s home time without asking', correct: false, why: 'Drivers plan their lives around it.' }
      ] } }
  ]
};

/* ---------- Dispatch Expert final: The Storm Week ---------- */
EXAMS.dspexpert = {
  passing: 0.75,
  intro: 'Monday, 06:00. You lead a dispatch floor of five dispatchers and 110 trucks. A winter storm arrives Tuesday, a new dispatcher starts Wednesday, and two drivers have complaints waiting. Lead the floor through the week. Each step is scored; 75% is required to pass.',
  caseFile: [['Floor', '5 dispatchers, 110 trucks (fictional)'], ['Week', 'Storm Tue–Wed; new hire Wed'], ['Role', 'Dispatch lead']],
  steps: [
    { label: 'Boards', title: 'Uneven workload',
      blocks: [{ msg: { kind: 'note', title: 'Last week', text: 'Desk A: 22 trucks, short regional runs, 41 late check calls. Desk B: 22 trucks, long one-stop loads, 6 late check calls.' } }],
      exercise: { type: 'choose', prompt: 'What do you change?', options: [
        { text: 'Size boards by workload: fewer regional trucks on Desk A, more long-haul trucks on Desk B', correct: true, why: 'Board size depends on the freight, not a fixed number.' },
        { text: 'Tell Desk A to work faster', correct: false, why: 'A person fix for a design problem.' },
        { text: 'Give both desks 25 trucks', correct: false, why: 'Equal counts ignore the work.' },
        { text: 'Remove check calls on regional runs', correct: false, why: 'Removes the warning signs, not the workload.' }
      ] } },
    { label: 'Rights', title: 'The below-minimum rate',
      blocks: [{ dialog: [['Dispatcher', 'Broker offers $1.65 a mile on our weak lane. Minimum is $1.90. Truck is empty there tomorrow. Should I just book it?']] }],
      exercise: { type: 'choose', prompt: 'What is the right response under a clear decision list?', options: [
        { text: '"Book it, any load beats none."', correct: false, why: 'Rates below minimum are the lead\'s or pricing\'s call, with a reason.' },
        { text: '"Thanks for escalating. Show me the alternatives and empty miles; I\'ll decide and we\'ll record the reason."', correct: true, why: 'Escalation is welcomed and the decision is owned and recorded.' },
        { text: '"Don\'t bother me with rates."', correct: false, why: 'Discourages escalation.' },
        { text: '"Let the driver decide."', correct: false, why: 'Rates are not the driver\'s decision.' }
      ] } },
    { label: 'Storm', title: 'Setting up the floor',
      exercise: { type: 'multi', prompt: 'The storm hits Tuesday. What do you set up Monday? Select all that apply.', options: [
        { text: 'One person in charge of the floor during the storm', correct: true, why: 'Prevents conflicting decisions.' },
        { text: 'A priority rule: safety, time-critical and temperature, key customers, the rest', correct: true, why: 'Everyone triages the same way.' },
        { text: 'An update rhythm for customers and management', correct: true, why: 'Fewer interruptions, better trust.' },
        { text: 'A target that every truck must keep moving', correct: false, why: 'Drivers decide to stop in hazardous conditions.' },
        { text: 'Early messages to customers whose loads cross the storm', correct: true, why: 'Tell customers early.' }
      ] } },
    { label: 'Pressure', title: 'What you overhear',
      blocks: [{ dialog: [['Dispatcher', 'Look, if you park now, you can forget about the good runs next week.']] }],
      exercise: { type: 'choose', prompt: 'What do you do?', options: [
        { text: 'Step in now: the driver may stop safely, replan the load, and report it as policy requires', correct: true, why: 'Coercion (49 CFR 390.6): stop it, fix the plan, record it.' },
        { text: 'Let it go: the load is important', correct: false, why: 'Never allowed, whatever the load.' },
        { text: 'Mention it in the dispatcher\'s annual review', correct: false, why: 'Far too late; act now.' },
        { text: 'Call the driver later to see if they felt pressured', correct: false, why: 'Act on what you heard now.' }
      ] } },
    { label: 'Outage', title: 'The TMS goes down',
      exercise: { type: 'order', prompt: 'The TMS goes down mid-storm. Put the steps in order.', items: [
        'Take charge and switch to the tested fallback: last board export and phone lists',
        'Give each dispatcher their trucks on paper with check-call times',
        'Log every action and time on paper',
        'Enter the paper logs when the system returns'
      ] } },
    { label: 'Dispute', title: '"Favorites"',
      blocks: [{ msg: { kind: 'note', title: 'Driver complaint', text: 'Driver 77: "Same drivers get home every Friday. I\'ve missed two of the last four."' } }],
      exercise: { type: 'choose', prompt: 'What do you do first?', options: [
        { text: 'Tell the driver everyone is treated the same', correct: false, why: 'Claims without evidence don\'t build trust.' },
        { text: 'Check the records: home time planned and kept, loads and reasons, then explain to the driver with the facts', correct: true, why: 'Facts first, then explain and fix.' },
        { text: 'Move the driver to another dispatcher at once', correct: false, why: 'You don\'t know the cause yet.' },
        { text: 'Promise home every Friday from now on', correct: false, why: 'Don\'t promise what the plan may not allow.' }
      ] } },
    { label: 'Review', title: 'Thursday load review',
      blocks: [{ msg: { kind: 'note', title: 'Failed loads this week', text: 'Two loads arrived at the wrong gate at the same receiver. The gate instructions were in an email, not in the dispatch template.' } }],
      exercise: { type: 'classify', prompt: 'Strong or weak fix?', categories: ['Strong (system)', 'Weak (person)'], items: [
        { text: 'Add check-in instructions to the dispatch template', answer: 'Strong (system)', why: 'Every dispatcher gets it.' },
        { text: 'Remind dispatchers to read emails', answer: 'Weak (person)', why: 'Reminders fade.' },
        { text: 'Store the receiver\'s rules in the customer record', answer: 'Strong (system)', why: 'Findable by all.' },
        { text: 'Warn the two dispatchers involved', answer: 'Weak (person)', why: 'Doesn\'t change the system.' }
      ] } },
    { label: 'Onboard', title: 'The new dispatcher',
      exercise: { type: 'choose', prompt: 'The new dispatcher starts Wednesday, during the storm. What is the best plan?', options: [
        { text: 'Give them a full board at once: experience is the best teacher', correct: false, why: 'A full board on a storm day sets them up to fail.' },
        { text: 'Start them shadowing an experienced dispatcher, then a small board with a mentor once things settle', correct: true, why: 'Ramp up in steps, moving on readiness.' },
        { text: 'Send them home until the storm passes', correct: false, why: 'Shadowing a disruption day is valuable learning.' },
        { text: 'Let them handle customer calls alone', correct: false, why: 'Not before they know the floor and the standards.' }
      ] } }
  ]
};

GLOSSARY.push(
  { term: '34-hour restart', full: '34-hour restart', cat: 'Regulatory', def: 'Under 49 CFR 395.3, a property-carrying driver may restart the 60-hour/7-day or 70-hour/8-day count by taking 34 or more consecutive hours off duty.', simple: '34 hours off in a row resets the weekly hours.', related: ['HOS'] },
  { term: 'Driver manager', full: 'Driver manager', cat: 'Operations', def: 'A dispatcher who owns a group of drivers end to end: their loads, hours, home time and issues. Some companies split this from load planning.', simple: 'The dispatcher who looks after your drivers.', related: [] },
  { term: 'Revenue per total mile', full: 'Revenue per total mile', cat: 'Finance', def: 'What a load pays divided by all the miles it takes, loaded and empty, including the empty miles to reach the pickup.', simple: 'Pay divided by every mile driven for the load.', related: ['Deadhead'] }
);
Object.assign(GLOSSARY_DEPTS, { '34-hour restart': 'OA', 'Driver manager': 'O', 'Revenue per total mile': 'O' });

FLASHCARDS.push(...[
  ['Dispatch', 'Weekly hours limit', '60 hours on duty in 7 days, or 70 in 8 days (49 CFR 395.3). On-duty time counts, not only driving.'],
  ['Dispatch', '34-hour restart', '34 or more consecutive hours off duty restarts the 7/8-day count.'],
  ['Dispatch', 'Before booking with a new broker', 'Check the authority and MC number in FMCSA records, contact details against official records, and get a matching written rate confirmation.'],
  ['Dispatch', 'Broker financial security', '$75,000 bond or trust fund on file with FMCSA (49 CFR 387.307).'],
  ['Dispatch', 'Revenue per total mile', 'Pay divided by loaded plus empty miles. Compare loads on this, not only the loaded rate.'],
  ['Dispatch', 'Inbox triage', 'Safety at once, time-critical within minutes, routine acknowledged, admin batched.'],
  ['Dispatch', 'Disruption day', 'One person in charge, one board, a priority rule, an update rhythm, a tested fallback.'],
  ['Dispatch', 'Driver stops for weather', 'The driver decides (49 CFR 392.14). Support it, replan and tell the customer.']
].map(([deck, front, back]) => ({ deck, front, back, dept: 'operations' })));
