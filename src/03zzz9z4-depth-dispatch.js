/* ===========================================================================
   LESSON DEPTH — Dispatch Beginner and Expert.
   Adds worked cases, practice and knowledge checks to the thinnest
   dispatch lessons found by tools/depth-audit.mjs. Beginner lessons get
   exercises and short worked cases rather than more reading. Existing
   questions keep their positions, so saved progress and review ids stay
   valid. Uses deepen() from 03zzz9z-lesson-depth.js.
   Regulations cited (49 CFR): 390.6 coercion, 392.14 hazardous
   conditions, 395.3 driving limits.
   All companies, people, loads and amounts are fictional.
   =========================================================================== */
deepen('dspexpert.m1.l1', {
  minutes: 19,
  body: [
    { h: 'Sizing boards from data' },
    { table: { head: ['Board', 'Trucks', 'Messages per truck per day', 'Exceptions per day', 'Trucks empty with no plan at 15:00', 'Read'], rows: [
      ['A: long-haul one-way', '45', '6', '4', '2', 'Healthy'],
      ['B: regional multi-stop', '40', '14', '11', '7', 'Too big for this freight'],
      ['C: dedicated', '30', '5', '2', '0', 'Room to take more']
    ] } },
    `Board B has fewer trucks than A but far more work per truck. Moving 10 of its trucks to C balances the floor without hiring.`,
    { h: 'Cover plan' },
    { table: { head: ['Board', 'Owner', 'Named backup', 'Lunch cover', 'Handover'], rows: [
      ['A', 'J. Ruiz', 'P. Chen', '12:00–12:30 by P. Chen', 'Written, 17:30'],
      ['B', 'M. Osei', 'L. Grant', '12:30–13:00 by L. Grant', 'Written, 17:30']
    ] } }
  ],
  practiceTitle: 'Design the floor',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which board model fits best?', categories: ['Driver manager', 'Planner and driver manager', 'Customer or lane desk'], items: [
      { text: 'Drivers want one person who knows them and their home time', answer: 'Driver manager', why: 'One owner per driver builds the relationship.' },
      { text: 'A large fleet needs specialist planners to cut empty miles', answer: 'Planner and driver manager', why: 'Planners focus on loads; managers on drivers.' },
      { text: 'A big customer wants one contact who knows all its rules', answer: 'Customer or lane desk', why: 'The desk owns the customer end to end.' },
      { text: 'A small fleet with steady drivers and few customers', answer: 'Driver manager', why: 'Simple ownership works well at small scale.' },
      { text: 'Heavy freight on a few lanes with strict appointment rules', answer: 'Customer or lane desk', why: 'Lane knowledge matters most here.' },
      { text: 'Planning errors are high because dispatchers juggle everything', answer: 'Planner and driver manager', why: 'Splitting planning from driver care adds focus.' }
    ] } },
    { exercise: { type: 'extract', prompt: 'Compare workload per board.', sourceLabel: 'Board data', source: 'Board A: 45 trucks × 6 messages a day\nBoard B: 40 trucks × 14 messages a day', fields: [
      { label: 'Messages a day, board A', accept: ['270'] },
      { label: 'Messages a day, board B', accept: ['560'] }
    ] } },
    { exercise: { type: 'choose', prompt: 'One board is behind every afternoon. What do you check first?', options: [
      { text: 'Messages and exceptions per truck on that board', correct: true, why: 'Workload, not truck count, shows whether the board is too big.' },
      { text: 'Whether the dispatcher takes long lunches', correct: false, why: 'Start with the workload data before judging the person.' },
      { text: 'The colour scheme of the board', correct: false, why: 'Layout won\'t explain a constant backlog.' },
      { text: 'Nothing; some boards are always behind', correct: false, why: 'A board that is always behind has a cause.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why can a 40-truck board be harder than a 45-truck board?', o: ['More stops and exceptions per truck', 'Smaller boards earn less revenue', 'Regional drivers call less often', 'Larger boards get better software'], a: 0, e: 'Workload per truck varies with freight; count the work, not the trucks.' },
    { t: 'scenario', q: 'A dispatcher calls in sick at 06:00. What should already exist?', o: ['A named backup who knows the board', 'A rule that the board waits until tomorrow', 'A list of drivers to call the dispatcher', 'A plan to pause all loads on that board'], a: 0, e: 'Planned cover keeps drivers and customers served.' },
    { t: 'mc', q: 'How should you change the board model?', o: ['Ask the team, then change one thing at a time', 'Copy the model a larger fleet nearby already uses', 'Change every board on the same day to save time', 'Let each dispatcher pick the model they like best'], a: 0, e: 'The people doing the work know where it hurts; small changes show what helped.' }
  ],
  takeaways: ['Size boards by workload per truck, not truck count.', 'Every board has a named backup, lunch cover and a written handover.'],
  tips: ['Track messages and exceptions per truck monthly.'],
  mistakes: ['Giving every dispatcher the same number of trucks regardless of freight.']
});

deepen('dspexpert.m1.l2', {
  minutes: 18,
  body: [
    { h: 'An escalation that works' },
    { dialog: [
      ['Dispatcher', 'Lead, quick one. Broker offers $1.65 a mile on Memphis to Dallas. Lane minimum is $1.90. I recommend we pass unless they come up to $1.90.'],
      ['Lead', 'Agreed. Counter at $1.90 and pass if they won\'t move. Thanks for flagging it.'],
      ['Dispatcher', 'Will do. I\'ll note it on the load.']
    ] },
    `Thirty seconds: facts, the rule, a recommendation. The lead answers fast and thanks the dispatcher. That is what makes people escalate next time.`,
    { table: { head: ['Decision', 'Owner', 'Response time'], rows: [
      ['Load assignment inside the plan', 'Dispatcher', 'Now'],
      ['Rate below lane minimum', 'Shift lead', '15 minutes'],
      ['Driver stops for weather or fatigue', 'The driver', 'Final; replan around it'],
      ['Repair approval', 'Maintenance', 'Per maintenance policy'],
      ['Crash, injury or hours question', 'Safety', 'At once']
    ] } }
  ],
  practiceTitle: 'Decide or escalate',
  practice: [
    { exercise: { type: 'classify', prompt: 'Who owns each decision?', categories: ['Dispatcher', 'Shift lead or pricing', 'Driver, safety or maintenance'], items: [
      { text: 'Which of two on-plan loads a truck takes', answer: 'Dispatcher', why: 'Assignment inside the plan is dispatch\'s call.' },
      { text: 'A rate below the lane minimum', answer: 'Shift lead or pricing', why: 'Below-minimum rates always escalate.' },
      { text: 'Stopping because of black ice', answer: 'Driver, safety or maintenance', why: 'The driver decides; dispatch supports it.' },
      { text: 'Approving a $1,200 repair', answer: 'Driver, safety or maintenance', why: 'Maintenance owns repair spending.' },
      { text: 'Swapping two drivers\' loads to protect home time', answer: 'Dispatcher', why: 'Planning within the rules is dispatch work.' },
      { text: 'A new customer asking for 60-day payment terms', answer: 'Shift lead or pricing', why: 'Commercial terms go above the dispatcher.' }
    ] } },
    { exercise: { type: 'order', prompt: 'Put a good escalation in order.', items: [
      'State the load and the facts in one line',
      'Name the rule or limit involved',
      'Give your recommendation',
      'Record the decision on the load'
    ] } },
    { exercise: { type: 'choose', prompt: 'A dispatcher escalated a question that turned out to be within their authority. What should the lead say?', options: [
      { text: '"Thanks for checking. This one is yours to decide next time."', correct: true, why: 'It rewards escalating in doubt and clarifies the rule.' },
      { text: '"Don\'t waste my time with this."', correct: false, why: 'People stop escalating, including when it matters.' },
      { text: '"Escalate everything from now on."', correct: false, why: 'That overloads the lead and slows the floor.' },
      { text: 'Ignore the message', correct: false, why: 'Silence leaves the dispatcher stuck.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What should every escalation include?', o: ['Facts, the rule and a recommendation', 'A full history of each load handled that day', 'The names of every driver who complained', 'An apology for interrupting the lead\'s work'], a: 0, e: 'A short, complete escalation lets the lead decide fast.' },
    { t: 'scenario', q: 'A driver stops for fatigue and a customer complains. What does the lead do?', o: ['Back the driver and replan the delivery', 'Ask the driver to push on to the customer', 'Offer the driver a bonus to keep driving', 'Tell the customer the driver is unreliable'], a: 0, e: 'Fatigue stops are final under 49 CFR 392.3 and 390.6; replan around them.' },
    { t: 'mc', q: 'Why set a response time for escalations?', o: ['So dispatchers aren\'t left waiting', 'So leads can batch questions for the afternoon', 'So drivers can call the lead directly instead', 'So escalations can be counted toward bonus pay'], a: 0, e: 'A known response time keeps the floor moving and escalation trusted.' }
  ],
  takeaways: ['Write down who decides what, with response times.', 'Make escalation fast, simple and thanked.'],
  tips: ['Post the decision list next to every board.'],
  mistakes: ['Punishing escalations that turn out to be unnecessary.']
});

deepen('dspexpert.m2.l1', {
  minutes: 19,
  body: [
    { h: 'Checking a fairness complaint with data' },
    { table: { head: ['Driver group', 'Drivers', 'Avg miles a week', 'Avg pay a week', 'Friday home time kept'], rows: [
      ['Local fleet', '3', '1,400', '$1,350', '100% (home nightly)'],
      ['Regional OTR', '18', '2,250', '$1,480', '83%'],
      ['Regional OTR, driver D. Park', '1', '1,700', '$1,120', '50%']
    ] } },
    `The "favorites" were the local fleet, home every night by design. But the data also shows one regional driver well below their group on miles and home time. The complaint was wrong about the cause and right that something was off.`,
    { h: 'The conversation' },
    { dialog: [
      ['Lead', 'I checked eight weeks of loads. The three drivers you mentioned are on the local fleet, so they\'re home every night. That\'s the job, not favoritism.'],
      ['Lead', 'But your own numbers are low: fewer miles than your group and half your Fridays missed. That\'s on us. From next week, your Friday load is planned by Wednesday and I\'ll check it.'],
      ['Driver', 'Okay. That\'s fair.']
    ] }
  ],
  practiceTitle: 'Keep it fair',
  practice: [
    { exercise: { type: 'order', prompt: 'Put the dispute steps in order.', items: [
      'Listen fully and write down the complaint',
      'Check load history, messages, hours and promises',
      'Decide, or escalate if it is above your authority',
      'Explain the outcome and what changes',
      'Record it'
    ] } },
    { exercise: { type: 'classify', prompt: 'Fair practice, unfair practice, or coercion?', categories: ['Fair practice', 'Unfair practice', 'Coercion'], items: [
      { text: 'Assigning by hours, location, equipment, home time, then rotation', answer: 'Fair practice', why: 'Clear rules applied the same to everyone.' },
      { text: '"No good loads next week if you won\'t drive the extra two hours."', answer: 'Coercion', why: 'A threat for refusing to break hours rules.' },
      { text: 'Giving the best lanes to drivers the dispatcher likes', answer: 'Unfair practice', why: 'Favouritism without a rule damages trust.' },
      { text: 'Recording why a load went to a driver when it isn\'t obvious', answer: 'Fair practice', why: 'Records make decisions explainable.' },
      { text: 'Telling a driver they\'ll lose their job if they stop for weather', answer: 'Coercion', why: 'Threats over a safety stop are prohibited.' },
      { text: 'Never explaining assignment decisions to drivers', answer: 'Unfair practice', why: 'Hidden decisions look like favouritism.' }
    ] } },
    { exercise: { type: 'extract', prompt: 'Compare one driver with their group.', sourceLabel: 'Eight-week averages', source: 'Group average: 2,250 miles a week\nDriver D. Park: 1,700 miles a week', fields: [
      { label: 'Miles a week below the group', accept: ['550'] },
      { label: 'Percent below the group (rounded)', accept: ['24', '24%', '24.4', '24.4%'] }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why compare miles and pay within the same driver type?', o: ['Local and regional jobs differ by design', 'Pay rules are kept confidential between groups', 'Regional drivers file most of the complaints', 'Local drivers are paid by the hour, not the mile'], a: 0, e: 'Comparing like with like separates real gaps from job differences.' },
    { t: 'scenario', q: 'A fairness complaint is wrong about the cause, but the data shows a real gap. What do you do?', o: ['Explain the cause and fix the real gap', 'Close it, since the driver\'s claim was wrong', 'Tell the driver to stop comparing their loads', 'Move the driver to another board without comment'], a: 0, e: 'Address what the data shows, not just the claim.' },
    { t: 'mc', q: 'What must a lead do on seeing coercion?', o: ['Stop it and report it per policy', 'Wait to see if the driver complains', 'Warn the driver to keep quiet', 'Handle it later in a team meeting'], a: 0, e: 'Coercion under 49 CFR 390.6 makes the company responsible; act at once.' }
  ],
  takeaways: ['Clear assignment rules, records and comparisons within groups.', 'Check facts before deciding a dispute; coercion is stopped and reported.'],
  tips: ['Review miles and home time by driver group monthly.'],
  mistakes: ['Dismissing a complaint because its explanation was wrong.']
});

deepen('dspexpert.m2.l2', {
  minutes: 19,
  body: [
    { h: 'Disruption board, worked' },
    { table: { head: ['Priority', 'Unit', 'Situation', 'Action', 'Next update'], rows: [
      ['1', 'T-220', 'Driver in I-80 closure, fuel low', 'Call driver, locate fuel and parking, safety informed', '30 min'],
      ['2', 'T-114', 'Reefer, frozen food, due tomorrow 08:00', 'Hold at secure stop, fuel reefer, tell customer new ETA', '2 h'],
      ['3', 'T-305', 'Key customer dry load, due tomorrow', 'Reschedule appointment, update customer', '3 h'],
      ['4', 'T-409', 'Empty, waiting for next load', 'Park safely; plan after the storm', 'Evening']
    ] } },
    `One list, one order, one person in charge. Everyone on the floor works from the same board.`,
    { h: 'What to stop doing today' },
    `On a disruption day, decide what can wait: next week's planning, non-urgent reports, new broker onboarding. Saying it out loud frees the team to focus.`
  ],
  practiceTitle: 'Run the day',
  practice: [
    { exercise: { type: 'order', prompt: 'A storm day. Put these in priority order.', items: [
      'Driver stranded in a closure, low on fuel',
      'Loaded reefer with frozen food, delivery tomorrow',
      'Key customer\'s dry load, delivery tomorrow',
      'Empty truck waiting for a next load'
    ] } },
    { exercise: { type: 'classify', prompt: 'Do it today, or let it wait?', categories: ['Do today', 'Let it wait', 'Never on a storm day'], items: [
      { text: 'Tell customers early about storm delays', answer: 'Do today', why: 'Early notice lets them plan.' },
      { text: 'Next week\'s planning meeting', answer: 'Let it wait', why: 'It can move a day without harm.' },
      { text: 'Push a driver to keep schedule through the storm', answer: 'Never on a storm day', why: 'Drivers decide to stop in hazardous conditions.' },
      { text: 'Find safe parking for trucks that will stop', answer: 'Do today', why: 'Parking fills fast in storms.' },
      { text: 'Onboarding a new broker', answer: 'Let it wait', why: 'Not urgent while the floor is stretched.' },
      { text: 'Ask drivers to skip their break to save time', answer: 'Never on a storm day', why: 'Breaks and hours rules still apply.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'The TMS goes down at 07:00. What does the lead do first?', options: [
      { text: 'Switch to the tested fallback: offline board, phone lists, paper log', correct: true, why: 'A tested fallback keeps the floor running.' },
      { text: 'Wait for IT before doing anything', correct: false, why: 'Drivers and loads can\'t wait for hours.' },
      { text: 'Send everyone home until it returns', correct: false, why: 'Trucks on the road still need dispatch.' },
      { text: 'Let each dispatcher improvise', correct: false, why: 'Improvising leads to lost information.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why name one person in charge of the floor on a disruption day?', o: ['It stops separate decisions clashing', 'It lets the rest of the team leave the floor early', 'FMCSA requires a named floor lead on storm days', 'It means drivers call only that person all day'], a: 0, e: 'One owner sets priorities and keeps everyone on the same board.' },
    { t: 'scenario', q: 'Systems return at 13:00 after a six-hour outage. What happens to the paper log?', o: ['Its entries are entered into the TMS', 'It is thrown away now systems are back', 'It is filed without being entered', 'It is sent to customers as a record'], a: 0, e: 'Everything done on paper must reach the system for billing and records.' },
    { t: 'mc', q: 'What should happen after a disruption day?', o: ['A short review and thanks to the team', 'A warning to dispatchers who were slow', 'Nothing until the next disruption', 'A new plan written from scratch'], a: 0, e: 'Review what worked and update the plan while it is fresh.' }
  ],
  takeaways: ['One person in charge, one board, one priority order.', 'Decide what to stop doing; test the outage fallback.'],
  tips: ['Print the disruption board template and keep it at the lead\'s desk.'],
  mistakes: ['Letting each dispatcher improvise their own priorities.']
});

deepen('dspexpert.m3.l1', {
  minutes: 18,
  body: [
    { h: 'A 20-minute load review' },
    { table: { head: ['Step', 'Example: three missed 06:00 appointments'], rows: [
      ['Timeline', 'All three drivers arrived 05:40–05:50, each at gate 2'],
      ['Where plan and reality split', 'Receiver checks in trucks at gate 4 only'],
      ['Why?', 'Check-in instructions were in an email, not the dispatch template'],
      ['Action', 'Add "check-in instructions" field to the template (lead, this week); add to customer record (customer service)'],
      ['Check', 'Next month: zero misses at that receiver']
    ] } },
    `The fix was a field in a template. "Be more careful" would have changed nothing.`
  ],
  practiceTitle: 'Review a failed load',
  practice: [
    { exercise: { type: 'classify', prompt: 'Strong fix, weak fix, or not a fix?', categories: ['Strong (system)', 'Weak (person)', 'Not a fix'], items: [
      { text: 'Add check-in instructions to the dispatch template', answer: 'Strong (system)', why: 'It works every time the template is used.' },
      { text: 'Tell the dispatcher to read emails more carefully', answer: 'Weak (person)', why: 'Relies on memory under pressure.' },
      { text: 'Store receiver rules in the customer record', answer: 'Strong (system)', why: 'Everyone sees the rules on every load.' },
      { text: 'Send a reminder to the team', answer: 'Weak (person)', why: 'Reminders fade within days.' },
      { text: '"It was just bad luck."', answer: 'Not a fix', why: 'Nothing changes for the next load.' },
      { text: 'A warning in the driver\'s file with no other change', answer: 'Not a fix', why: 'The cause is untouched.' }
    ] } },
    { exercise: { type: 'order', prompt: 'Put the review steps in order.', items: [
      'Build the timeline from the load record and messages',
      'Find where the plan and reality split',
      'Ask why until you reach a system cause',
      'Agree one or two actions with an owner and date',
      'Check next month whether it worked'
    ] } },
    { exercise: { type: 'multi', prompt: 'Which events are worth a load review? Select all that apply.', options: [
      { text: 'A missed appointment with a customer penalty', correct: true, why: 'Customer impact and cost.' },
      { text: 'Detention not billed', correct: true, why: 'Lost money that can repeat.' },
      { text: 'A great save under pressure', correct: true, why: 'Learn what went right too.' },
      { text: 'A load that delivered on time with no issues', correct: false, why: 'Nothing to learn from an ordinary load.' },
      { text: 'A driver\'s choice of lunch stop', correct: false, why: 'Not a dispatch outcome.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'When do you stop asking "why" in a load review?', o: ['When you reach a cause the system can change', 'When you find out which person made the mistake', 'Once the meeting has run for its full 20 minutes', 'When the customer has stopped complaining about it'], a: 0, e: 'A system cause leads to a fix that holds.' },
    { t: 'scenario', q: 'An action from last month\'s review was never done. What is missing?', o: ['An owner, a date and a follow-up check', 'A longer review meeting with more people next time', 'A bigger team to share the work of the actions', 'A stricter written warning to the dispatchers'], a: 0, e: 'Actions without owners and checks drift.' },
    { t: 'mc', q: 'Why keep load reviews to about 20 minutes?', o: ['Short reviews happen often and stay focused', 'Longer reviews are against most company rules', 'Drivers must be on the call for each review', 'Customers ask for short reports after each one'], a: 0, e: 'A short, regular habit beats rare long sessions.' }
  ],
  takeaways: ['Timeline, split, why, action, check.', 'Strong fixes change templates, records or rules.'],
  tips: ['Review one good save each month alongside failures.'],
  mistakes: ['Ending a review with "be more careful".']
});

deepen('dspexpert.m3.l2', {
  minutes: 18,
  body: [
    { h: 'A standard, one card' },
    { msg: { kind: 'note', title: 'Standard: booking a load · v3 · owner: lead · reviewed 02 Nov', text: '1. Confirm customer and broker are vetted. 2. Check rate against lane minimum. 3. Enter appointment, check-in instructions and reference numbers. 4. Match driver hours and home time. 5. Send dispatch instructions from the template. 6. Set check-call times on the board.' } },
    `Dated, owned, versioned and short enough to fit on a screen. Each line points to a template or rule that already exists.`,
    { table: { head: ['Onboarding step', 'Ready to move on when…'], rows: [
      ['Shadow an experienced dispatcher', 'Can explain each column of the board'],
      ['Run a small board with a mentor', 'Check calls and updates on time for a week'],
      ['Normal board with daily check-ins', 'Few exceptions missed; escalates correctly'],
      ['Work alone, weekly load reviews', 'Reviews show steady, safe decisions']
    ] } }
  ],
  practiceTitle: 'Standardize the work',
  practice: [
    { exercise: { type: 'order', prompt: 'Put the onboarding steps in order.', items: [
      'Shadow an experienced dispatcher',
      'Run a small board with a mentor watching',
      'Take a normal board with daily check-ins',
      'Work alone, with weekly load reviews'
    ] } },
    { exercise: { type: 'classify', prompt: 'What kind of standard is this?', categories: ['Template', 'Checklist', 'Rhythm'], items: [
      { text: 'Dispatch instructions sent to drivers', answer: 'Template', why: 'Same format every load.' },
      { text: 'Steps to vet a new broker', answer: 'Checklist', why: 'A list of checks done in order.' },
      { text: 'Empty-truck review at 15:00 daily', answer: 'Rhythm', why: 'A set time for a recurring task.' },
      { text: 'Customer delay update message', answer: 'Template', why: 'A reusable message format.' },
      { text: 'End-of-shift handover steps', answer: 'Checklist', why: 'Steps that must all be done.' },
      { text: 'Check-call times set on the board', answer: 'Rhythm', why: 'Fixed times for routine calls.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A dispatcher says the booking checklist is out of date. What do you do?', options: [
      { text: 'Ask what changed, update it, bump the version and date', correct: true, why: 'Standards stay useful only if kept current.' },
      { text: 'Tell them to follow it anyway', correct: false, why: 'An outdated standard teaches the wrong steps.' },
      { text: 'Delete the checklist', correct: false, why: 'Losing it removes the agreed best way.' },
      { text: 'Let each dispatcher keep their own version', correct: false, why: 'Many versions means no standard.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What should every written standard show?', o: ['A date, an owner and a version', 'The author\'s years of experience', 'A list of everyone who read it', 'The cost of writing it'], a: 0, e: 'Date, owner and version show whether it is current and who fixes it.' },
    { t: 'scenario', q: 'A new dispatcher meets every check on a small board after two weeks. What next?', o: ['Move them to a normal board with check-ins', 'Keep them on the small board until the planned date', 'Give them the largest board on the floor at once', 'Send them back to shadowing for another month'], a: 0, e: 'Move on when the work shows readiness, not by calendar.' },
    { t: 'mc', q: 'Which task is the best candidate for a written standard?', o: ['Booking a load', 'A one-off rescue of a stranded team in a blizzard', 'A first call with a brand-new type of customer', 'A rare dispute between two senior drivers'], a: 0, e: 'Common, repeated tasks gain most from one agreed way; rare cases need judgement.' }
  ],
  takeaways: ['Standardize templates, checklists, the board, rhythm and decisions.', 'Date and own every standard; move new hires on by readiness.'],
  tips: ['Ask dispatchers quarterly which standard is out of date.'],
  mistakes: ['Keeping standards no one has reviewed in years.']
});

/* ---------- Dispatch Beginner: exercises and short worked cases ---------- */
deepen('dispatch.m1.l1', {
  minutes: 16,
  body: [
    { h: 'Worked morning: what comes first?' },
    { table: { head: ['Time', 'What lands', 'Priority', 'Why'], rows: [
      ['08:02', 'Driver: "brakes smoking, on the shoulder"', '1 Safety', 'A person may be in danger'],
      ['08:03', 'Driver has 30 min of driving left, 50 min from the receiver', '2 Legal limit', 'Can\'t legally finish; replan now'],
      ['08:05', 'Load will be 1 hour late for 10:00 appointment', '3 Service', 'Warn the broker early'],
      ['08:06', 'Better-paying reload offered for tomorrow', '4 Cost', 'Can wait 20 minutes'],
      ['08:07', 'Yesterday\'s POD not uploaded', '5 Paperwork', 'Do it once the rest is handled']
    ] } }
  ],
  practiceTitle: 'Sort the morning',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which priority is each item?', categories: ['Safety or legal limit', 'Service', 'Cost or paperwork'], items: [
      { text: 'A driver is about to run out of driving hours before the receiver', answer: 'Safety or legal limit', why: 'Hours limits are legal limits.' },
      { text: 'A load will miss its appointment by 40 minutes', answer: 'Service', why: 'The customer needs an early warning.' },
      { text: 'A detention invoice needs the out time', answer: 'Cost or paperwork', why: 'Money and records, not urgent safety.' },
      { text: 'A driver reports a tire blowout on the interstate', answer: 'Safety or legal limit', why: 'The driver\'s safety comes first.' },
      { text: 'A customer asks for an updated ETA', answer: 'Service', why: 'It is about keeping the customer informed.' },
      { text: 'Yesterday\'s proof of delivery is missing', answer: 'Cost or paperwork', why: 'Needed for billing, but can wait a little.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'You come on shift. What do you read first?', options: [
      { text: 'The handover notes from the last shift', correct: true, why: 'They tell you what is open and what was promised.' },
      { text: 'Tomorrow\'s load board', correct: false, why: 'Planning comes after today\'s open loads.' },
      { text: 'Last week\'s invoices', correct: false, why: 'Billing history won\'t help today\'s trucks.' },
      { text: 'Your personal email', correct: false, why: 'Start with the trucks and promises in progress.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'What belongs in your end-of-shift handover? Select all that apply.', options: [
      { text: 'Loads that are late or at risk', correct: true, why: 'The next shift must watch them.' },
      { text: 'Promises made to customers, with times', correct: true, why: 'So nobody breaks a promise by not knowing it.' },
      { text: 'Drivers short on hours', correct: true, why: 'They affect tomorrow\'s plan.' },
      { text: 'Gossip about other dispatchers', correct: false, why: 'Not useful and not professional.' },
      { text: 'Loads that delivered cleanly last week', correct: false, why: 'Finished work doesn\'t need handing over.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What are the four parts of a dispatcher\'s daily loop?', o: ['Plan, watch, fix and record', 'Book, bill, call and close', 'Hire, train, coach and review', 'Load, drive, deliver and rest'], a: 0, e: 'Plan tomorrow, watch today, fix problems and record what happened.' },
    { t: 'scenario', q: 'A reload offer and a smoking-brakes call arrive together. Which first?', o: ['The smoking brakes', 'The reload offer', 'Whichever came first', 'Ask your lead to choose'], a: 0, e: 'Safety always comes before cost.' },
    { t: 'mc', q: 'Why record what happened on each load?', o: ['Billing and the next shift rely on it', 'Drivers are paid straight from your notes', 'Your lead uses it to plan staff lunches', 'Brokers read each note you write on the load'], a: 0, e: 'Accurate records let billing invoice and the next shift pick up cleanly.' }
  ],
  takeaways: ['Safety, legal limits, service, cost, paperwork, in that order.', 'Start with the handover; end with one.'],
  tips: ['Keep a short list of open promises beside your screen.'],
  mistakes: ['Handling the easy tasks first while a safety call waits.']
});

deepen('dispatch.m1.l2', {
  minutes: 17,
  body: [
    { h: 'Worked check: phone deal vs rate con' },
    { table: { head: ['Item', 'Agreed by phone', 'Rate con says', 'Action'], rows: [
      ['Equipment', '53\' reefer, 34°F', '53\' reefer, 34°F', 'OK'],
      ['Stops', '2', '1', 'Ask broker to add the second stop'],
      ['Rate', '$3,150 all-in', '$3,150', 'OK'],
      ['Detention', '$50/h after 2 h', 'Not listed', 'Ask broker to add detention terms'],
      ['Broker MC', 'MC 712xxx', 'MC 712xxx', 'Matches']
    ] } },
    `Two items to fix, in writing, before the truck leaves. Billing can only invoice what the rate con says.`
  ],
  practiceTitle: 'Read the rate con',
  practice: [
    { exercise: { type: 'extract', prompt: 'Read the rate confirmation.', sourceLabel: 'Rate confirmation · Load 61840', source: 'Broker: Lakeline Logistics, MC 723118\nPickup: Wed 07:00 appt, Fresno CA, PU# 5521\nDelivery: Thu 14:00 appt, Phoenix AZ\nEquipment: 53\' reefer, set 36°F\nLine haul: $2,450  Fuel: $310\nDetention: $45/h after 2 h free', fields: [
      { label: 'Total pay for the load ($)', accept: ['2760', '2,760', '$2,760', '$2760'] },
      { label: 'Reefer set-point (°F)', accept: ['36', '36°F', '36 F'] }
    ] } },
    { exercise: { type: 'classify', prompt: 'Accept, fix first, or turn down?', categories: ['Accept as written', 'Ask the broker to fix it', 'Turn it down'], items: [
      { text: 'Everything matches what you agreed', answer: 'Accept as written', why: 'Nothing needs to change on it.' },
      { text: 'Rate con shows one stop; you agreed two', answer: 'Ask the broker to fix it', why: 'Get the paperwork to match the deal.' },
      { text: 'Load needs a reefer; your only truck has a dry van', answer: 'Turn it down', why: 'The wrong trailer can\'t do the job.' },
      { text: 'Detention terms are missing', answer: 'Ask the broker to fix it', why: 'Without terms, detention is hard to collect.' },
      { text: 'Broker\'s MC number belongs to a different company', answer: 'Turn it down', why: 'A mismatch is a fraud warning.' },
      { text: 'Rate, stops and dates match; reference numbers listed', answer: 'Accept as written', why: 'The rate con matches the agreement.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'When should you read the rate con closely?', options: [
      { text: 'Before the truck leaves for pickup', correct: true, why: 'Mistakes are easy to fix before the load moves.' },
      { text: 'After delivery, when billing asks', correct: false, why: 'Too late to change terms.' },
      { text: 'Only if the driver has a problem', correct: false, why: 'Problems come from unread terms.' },
      { text: 'Never; the broker checks it', correct: false, why: 'You are held to what it says.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What is a rate confirmation?', o: ['The written agreement for one load', 'A driver\'s pay statement for the week', 'An invoice sent after delivery', 'A permit to carry heavy freight'], a: 0, e: 'It sets the terms between broker and carrier for that load.' },
    { t: 'scenario', q: 'Line haul $1,900 and fuel $260. What is the total on the rate con?', o: ['$2,160', '$1,900', '$1,640', '$2,260'], a: 0, e: '$1,900 + $260 = $2,160.' },
    { t: 'mc', q: 'Why make changes to a rate con in writing?', o: ['Billing invoices from the written terms', 'Phone calls are not allowed with brokers', 'Drivers need a printed copy to drive', 'Written changes cost the broker more'], a: 0, e: 'What is written is what you can bill and prove.' }
  ],
  takeaways: ['Compare the rate con with what you agreed, line by line.', 'Fix differences in writing before pickup.'],
  tips: ['Check stops, equipment, rate and detention every time.'],
  mistakes: ['Reading the rate con only after a problem happens.']
});

deepen('dispatch.m1.l3', {
  minutes: 16,
  body: [
    { h: 'Worked check call' },
    { dialog: [
      ['Dispatcher', 'Hi Sam, how did loading go?'],
      ['Driver', 'Loaded, leaving now. 22 pallets, seal 448210.'],
      ['Dispatcher', 'Thanks. Does 22 match the bill of lading?'],
      ['Driver', 'Yes, BOL says 22, seal matches.'],
      ['Dispatcher', 'Great. Any delay expected? Your appointment is 06:00 tomorrow.'],
      ['Driver', 'No, on track.']
    ] },
    `Four facts captured: loaded, piece count, seal number, ETA on track. If the receiver later claims a shortage, the count and seal at pickup protect you.`
  ],
  practiceTitle: 'Appointments and check calls',
  practice: [
    { exercise: { type: 'classify', prompt: 'Match each instruction to its type.', categories: ['Appointment', 'Window', 'First come, first served'], items: [
      { text: '"Arrive at 07:30, door 12"', answer: 'Appointment', why: 'It gives one set time.' },
      { text: '"Pickup between 06:00 and 15:00"', answer: 'Window', why: 'Any time inside a range.' },
      { text: '"Open 07:00–16:00, no appointment needed"', answer: 'First come, first served', why: 'Served in order of arrival.' },
      { text: '"Deliver Tuesday at 05:00 sharp"', answer: 'Appointment', why: 'It names one exact time.' },
      { text: '"Deliver any time Wednesday 08:00–12:00"', answer: 'Window', why: 'A range of hours.' },
      { text: '"Walk-in, open until 14:00"', answer: 'First come, first served', why: 'There is no booked time.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'What do you capture on the "loaded" check call? Select all that apply.', options: [
      { text: 'Piece count', correct: true, why: 'Protects you if a shortage is claimed.' },
      { text: 'Seal number', correct: true, why: 'Shows the trailer was sealed at pickup.' },
      { text: 'Updated ETA', correct: true, why: 'Lets you warn the customer early if late.' },
      { text: 'What the driver ate for lunch', correct: false, why: 'Not useful for the load.' },
      { text: 'The weather back home', correct: false, why: 'Not part of the load status.' }
    ] } },
    { exercise: { type: 'choose', prompt: '05:40: a closure adds 90 minutes before an 08:00 appointment. What do you do?', options: [
      { text: 'Tell the broker now with a new ETA and ask about the appointment', correct: true, why: 'Early warning lets them move the appointment.' },
      { text: 'Wait to see if the driver makes up time', correct: false, why: 'A late surprise often costs a rework fee.' },
      { text: 'Tell the driver to speed', correct: false, why: 'Speeding is unsafe and illegal.' },
      { text: 'Say nothing until the driver arrives', correct: false, why: 'The customer loses the chance to plan.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What is the main risk of a first come, first served pickup?', o: ['Long waits at busy times', 'Being refused for arriving early', 'Paying a fee to book a time', 'Needing a special trailer'], a: 0, e: 'Trucks are served in order, so busy times mean long waits.' },
    { t: 'scenario', q: 'The driver says 22 pallets but the BOL says 24. What do you do?', o: ['Get it fixed or noted before the truck leaves', 'Let the driver leave now and sort it out later', 'Tell the driver to sign the BOL as it stands', 'Change the BOL to 22 yourself in the system'], a: 0, e: 'Fix or note the count at the shipper so you aren\'t blamed for a shortage.' },
    { t: 'mc', q: 'When should you tell a broker a stop is at risk?', o: ['As soon as you know', 'When the driver arrives late', 'At the end of your shift', 'After the receiver complains'], a: 0, e: 'Early news gives everyone time to adjust.' }
  ],
  takeaways: ['Know the appointment type for every stop.', 'Capture count, seal and ETA; share bad news early.'],
  tips: ['Use the same check-call questions every time.'],
  mistakes: ['Waiting to report a delay until the truck is already late.']
});

deepen('dispatch.m1.l4', {
  minutes: 17,
  body: [
    { h: 'Worked ETA' },
    { table: { head: ['Step', 'Value'], rows: [
      ['Distance', '520 miles'],
      ['Driving at 52 mph average', '10 hours'],
      ['30-minute break (due after 8 hours driving)', '+0.5 h'],
      ['Fuel stop', '+0.5 h'],
      ['Total trip time', '11 hours'],
      ['Leaves 06:00', 'Arrives about 17:00, with 1 hour of driving left']
    ] } },
    `The driver has 11 hours of driving after a 10-hour break, and 10 of them are used. The trip fits today, but only just: a traffic jam would push it into tomorrow.`
  ],
  practiceTitle: 'Build the ETA',
  practice: [
    { exercise: { type: 'extract', prompt: 'Work out the ETA.', sourceLabel: 'Trip', source: 'Distance: 400 miles\nAverage speed: 50 mph\nBreak: 30 min\nFuel stop: 30 min\nDeparts: 07:00', fields: [
      { label: 'Driving hours', accept: ['8', '8 h', '8 hours'] },
      { label: 'Arrival time', accept: ['16:00', '4:00 pm', '4 pm', '1600', '16.00'] }
    ] } },
    { exercise: { type: 'classify', prompt: 'Which hours rule is this?', categories: ['11-hour driving limit', '14-hour window', '30-minute break'], items: [
      { text: 'No more than 11 hours behind the wheel after 10 hours off', answer: '11-hour driving limit', why: 'This caps total driving.' },
      { text: 'No driving after the 14th hour since coming on duty', answer: '14-hour window', why: 'The clock runs from the start of duty.' },
      { text: 'A half-hour off driving after 8 hours of driving', answer: '30-minute break', why: 'Required after 8 driving hours.' },
      { text: 'Came on duty at 05:00, so driving must end by 19:00', answer: '14-hour window', why: '05:00 plus 14 hours is 19:00.' },
      { text: 'Has driven 8 hours straight and must stop briefly', answer: '30-minute break', why: 'Break due after 8 hours driving.' },
      { text: 'Has driven 11 hours today and is 20 miles from home', answer: '11-hour driving limit', why: 'No more driving until a 10-hour break.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'GPS shows the truck parked, but the position is 3 hours old. What do you do?', options: [
      { text: 'Call or message the driver to confirm where they are', correct: true, why: 'An old position can\'t tell you the real status.' },
      { text: 'Tell the customer the truck is parked there', correct: false, why: 'The truck may have moved.' },
      { text: 'Assume the driver is asleep', correct: false, why: 'Guessing can give the customer wrong information.' },
      { text: 'Report the truck stolen', correct: false, why: 'Check the simple reasons first.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A 300-mile trip at 50 mph, plus a 30-minute fuel stop. How long is the trip?', o: ['6.5 hours', '6 hours', '5 hours', '7.5 hours'], a: 0, e: '300 ÷ 50 = 6 hours driving, plus 0.5 hours = 6.5 hours.' },
    { t: 'mc', q: 'Why use 50–55 mph rather than the speed limit for ETAs?', o: ['Stops and traffic lower the average', 'Trucks are not allowed to go above 55 mph', 'Brokers ask carriers for slow estimates', 'It keeps the driver\'s mileage pay lower'], a: 0, e: 'Real average speed is lower than the posted limit.' },
    { t: 'mc', q: 'A driver came on duty at 06:00. When must driving end under the 14-hour rule?', o: ['20:00', '17:00', '18:00', '22:00'], a: 0, e: '06:00 plus 14 hours is 20:00.' }
  ],
  takeaways: ['ETA = miles ÷ real speed + breaks + stops, checked against hours.', 'Check how old a GPS position is.'],
  tips: ['Add buffer when a trip uses nearly all of the driver\'s hours.'],
  mistakes: ['Dividing miles by the speed limit and calling it an ETA.']
});

deepen('dispatch.m2.l1', {
  minutes: 16,
  body: [
    { h: 'Same news, two ways' },
    { compare: {
      yes: { title: 'Builds trust', items: ['"Your delivery moved to 09:00 tomorrow, same address. I\'ve sent it in the app. Does that still work for your hours?"'] },
      no: { title: 'Breaks trust', items: ['"Delivery changed. Figure it out and don\'t be late."'] }
    } },
    `The first message is complete, written and asks whether the plan works. The second leaves the driver guessing and pressured.`
  ],
  practiceTitle: 'Talk with drivers',
  practice: [
    { exercise: { type: 'classify', prompt: 'Good practice, poor practice, or coercion?', categories: ['Good practice', 'Poor practice', 'Coercion'], items: [
      { text: 'Sending the full instructions in writing and asking the driver to confirm', answer: 'Good practice', why: 'It is clear and recorded.' },
      { text: 'A long phone call while the truck is moving in traffic', answer: 'Poor practice', why: 'It distracts the driver.' },
      { text: '"Drive past your hours or you won\'t get loads next week."', answer: 'Coercion', why: 'Threatening work loss to break safety rules.' },
      { text: 'Accepting a driver\'s decision to stop because they\'re tired', answer: 'Good practice', why: 'The driver decides about safety.' },
      { text: 'Giving only half the address and saying "you\'ll find it"', answer: 'Poor practice', why: 'Incomplete instructions cause delays.' },
      { text: '"Skip the brake repair or I\'ll dock your pay."', answer: 'Coercion', why: 'Pressure to drive an unsafe vehicle.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A driver says they are exhausted with 5 hours left and the load due tonight. You say:', options: [
      { text: '"Thanks for telling me. Find a safe place to rest; I\'ll update the customer."', correct: true, why: 'Fatigue stops are the driver\'s call; you handle the customer.' },
      { text: '"Grab a coffee and keep going."', correct: false, why: 'Pushing a tired driver is unsafe and can be coercion.' },
      { text: '"Other drivers manage it."', correct: false, why: 'It pressures instead of supporting.' },
      { text: '"If you stop, I\'ll give this lane to someone else."', correct: false, why: 'That is a threat over a safety decision.' }
    ] } },
    { exercise: { type: 'order', prompt: 'Put a load change in order.', items: [
      'Get the new details in writing from the customer or broker',
      'Send the full change to the driver in writing',
      'Ask the driver to confirm it works for their hours',
      'Record the change and the driver\'s reply on the load'
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'When is the best time to call a driver about a new load?', o: ['When they are stopped, not driving', 'While they are in heavy traffic', 'In the middle of their sleep break', 'Whenever it suits the dispatcher'], a: 0, e: 'Avoid distracting a driver who is driving or resting.' },
    { t: 'scenario', q: 'A driver says the truck feels unsafe after a pothole. What do you do?', o: ['Stop safely and call maintenance', 'Ask them to finish the load first, then check', 'Tell them it is probably fine and to carry on', 'Offer extra pay if they keep driving to the stop'], a: 0, e: 'The driver decides on safety; maintenance checks the truck.' },
    { t: 'mc', q: 'Where can a driver report coercion?', o: ['To FMCSA', 'To the broker only', 'To the receiver', 'Nowhere outside the company'], a: 0, e: 'Drivers can report coercion to FMCSA.' }
  ],
  takeaways: ['Complete, written instructions with a confirmation.', 'Safety decisions belong to the driver; never pressure them.'],
  tips: ['End every change with "does that work for your hours?"'],
  mistakes: ['Hinting at fewer loads when a driver says no.']
});

deepen('dispatch.m2.l2', {
  minutes: 18,
  body: [
    { h: 'Worked scale ticket' },
    { table: { head: ['Axle group', 'Weight', 'Federal limit', 'Result'], rows: [
      ['Steer', '11,900 lb', 'Usually set by tire and axle rating', 'OK'],
      ['Drive tandem', '35,200 lb', '34,000 lb', '1,200 lb over'],
      ['Trailer tandem', '31,800 lb', '34,000 lb', 'OK, 2,200 lb spare'],
      ['Gross', '78,900 lb', '80,000 lb', 'OK']
    ] } },
    `Gross is legal, but the drive tandem is over. Sliding the trailer tandems forward moves weight from the drives to the trailer axles. The driver re-scales to confirm before leaving.`
  ],
  practiceTitle: 'Legal weight and secure loads',
  practice: [
    { exercise: { type: 'classify', prompt: 'Federal interstate limits. What is the result?', categories: ['Legal', 'Axle group over: slide tandems or fifth wheel', 'Gross over: shipper must remove freight'], items: [
      { text: 'Gross 79,500; drives 33,800; trailer 33,900', answer: 'Legal', why: 'Every figure is within its limit.' },
      { text: 'Gross 81,200; every axle group within limits', answer: 'Gross over: shipper must remove freight', why: 'Over 80,000 can\'t be fixed by sliding.' },
      { text: 'Gross 77,000; trailer tandem 35,100', answer: 'Axle group over: slide tandems or fifth wheel', why: 'Shifting weight between axles can fix it.' },
      { text: 'Gross 72,000; drives 30,100', answer: 'Legal', why: 'Well within the limits.' },
      { text: 'Gross 78,600; drives 35,400; trailer under 34,000', answer: 'Axle group over: slide tandems or fifth wheel', why: 'Move weight off the drives.' },
      { text: 'Gross 82,000; drives 34,000; trailer 34,000', answer: 'Gross over: shipper must remove freight', why: 'The whole truck is too heavy.' }
    ] } },
    { exercise: { type: 'extract', prompt: 'Read the scale ticket.', sourceLabel: 'Scale ticket', source: 'Steer: 12,000 lb\nDrives: 34,600 lb\nTrailer: 32,400 lb', fields: [
      { label: 'Gross weight (lb)', accept: ['79000', '79,000'] },
      { label: 'Pounds over on the drives', accept: ['600'] }
    ] } },
    { exercise: { type: 'choose', prompt: 'A flatbed leaves at 08:00. When must the driver first re-check the cargo and straps?', options: [
      { text: 'Within the first 50 miles', correct: true, why: 'The first check is due within 50 miles of the start.' },
      { text: 'At the end of the day', correct: false, why: 'Loose straps can fail long before that.' },
      { text: 'Only if something sounds wrong', correct: false, why: 'Checks are required, not optional.' },
      { text: 'At delivery', correct: false, why: 'Far too late to prevent a shift.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What is the federal gross weight limit on interstates?', o: ['80,000 lb', '34,000 lb', '20,000 lb', '100,000 lb'], a: 0, e: 'Gross vehicle weight is limited to 80,000 lb on the Interstate system, unless permitted.' },
    { t: 'scenario', q: 'The load weight on the rate con is 45,000 lb and the empty truck weighs 34,000 lb. What do you do?', o: ['Turn it down or reduce the load', 'Book it and let the driver scale it', 'Book it; gross limits are guidelines', 'Book it and ask for a lower rate'], a: 0, e: '34,000 + 45,000 = 79,000 lb, close to the limit; real loads vary, so check carefully. Above 80,000 lb it can\'t legally run.' },
    { t: 'mc', q: 'After the first check, how often must the driver re-check securement?', o: ['Every 3 hours or 150 miles', 'Once a week at the terminal', 'Every 500 miles', 'At each fuel purchase'], a: 0, e: 'Under 49 CFR 392.9, re-check at a change of duty status or every 3 hours or 150 miles, whichever comes first.' }
  ],
  takeaways: ['Check gross and each axle group.', 'Slide to fix axle weight; remove freight to fix gross.'],
  tips: ['Ask the driver to scale when the load is close to the limit.'],
  mistakes: ['Assuming a legal gross means every axle is legal.']
});

deepen('dispatch.m2.l3', {
  minutes: 16,
  body: [
    { h: 'Worked route check' },
    { table: { head: ['Point on route', 'Forecast', 'Read'], rows: [
      ['Denver', 'Clear, 40°F', 'OK'],
      ['Vail Pass, I-70', 'Snow, chain law likely', 'Risk: check state 511 before departure'],
      ['Wyoming I-80 alternative', 'Wind gusts 60 mph', 'Risk for empty or light trailers'],
      ['Salt Lake City', 'Clear', 'OK']
    ] } },
    `Clear at both ends, risky in the middle. Check the whole route, add time to the ETA, and warn the customer early.`
  ],
  practiceTitle: 'Plan for weather',
  practice: [
    { exercise: { type: 'classify', prompt: 'Decide for each situation.', categories: ['Go with caution', 'Hold or stop', 'Check before deciding'], items: [
      { text: 'Light rain, normal visibility, loaded trailer', answer: 'Go with caution', why: 'Normal conditions with care.' },
      { text: 'Empty trailer, 60 mph crosswind gusts forecast', answer: 'Hold or stop', why: 'Light trailers can blow over.' },
      { text: 'Interstate closed by the state DOT for ice', answer: 'Hold or stop', why: 'A closed road can\'t be driven.' },
      { text: 'Driver says freezing fog makes it unsafe', answer: 'Hold or stop', why: 'The driver\'s safety call is final.' },
      { text: 'Snow forecast on a mountain pass 300 miles ahead', answer: 'Check before deciding', why: 'Check the state 511 service and chain laws.' },
      { text: 'Clear forecast at both ends of a long route', answer: 'Check before deciding', why: 'Conditions in the middle may differ.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A driver stops for ice and the customer is upset. What do you do?', options: [
      { text: 'Back the driver and give the customer a new ETA', correct: true, why: 'The driver must stop when conditions are too dangerous.' },
      { text: 'Ask the driver to go slowly and keep going', correct: false, why: 'Pushing a driver in ice is unsafe.' },
      { text: 'Tell the customer the driver is being difficult', correct: false, why: 'Blaming the driver is wrong and unprofessional.' },
      { text: 'Find another driver to drive through the ice', correct: false, why: 'The road is just as dangerous for anyone.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'What do you check before sending a truck into winter weather? Select all that apply.', options: [
      { text: 'Forecasts along the whole route', correct: true, why: 'Weather in the middle matters.' },
      { text: 'State 511 road conditions and chain laws', correct: true, why: 'Shows closures and chain rules.' },
      { text: 'Wind, if the trailer is empty or light', correct: true, why: 'Light trailers are at risk in high wind.' },
      { text: 'Only the weather at delivery', correct: false, why: 'One point misses the route.' },
      { text: 'The driver\'s favourite radio station', correct: false, why: 'Not part of a weather check.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Where do most states post road closures and chain laws?', o: ['A state 511 service', 'The broker\'s website', 'The ELD screen', 'The rate confirmation'], a: 0, e: 'Most states run 511 phone and web services for road conditions.' },
    { t: 'scenario', q: 'A storm will add 3 hours to a delivery. When do you tell the customer?', o: ['As soon as you know', 'When the truck arrives late', 'After the storm passes', 'Only if they call you'], a: 0, e: 'Early warning lets them adjust the appointment.' },
    { t: 'mc', q: 'Which truck is most at risk in strong crosswinds?', o: ['An empty or light trailer', 'A fully loaded reefer', 'A loaded tanker', 'A heavy flatbed of steel'], a: 0, e: 'Light trailers catch the wind with little weight to hold them down.' }
  ],
  takeaways: ['Check the whole route, not just the ends.', 'Back the driver\'s stop; update the customer early.'],
  tips: ['Add weather time to the ETA before the truck leaves.'],
  mistakes: ['Planning from the forecast at pickup and delivery only.']
});

deepen('dispatch.m2.l4', {
  minutes: 17,
  body: [
    { h: 'Worked breakdown call' },
    { dialog: [
      ['Driver', 'T-233 lost power, I\'m on the shoulder.'],
      ['Dispatcher', 'Are you safe and off the lanes? Hazards on?'],
      ['Driver', 'Yes, on the shoulder, hazards on. Putting triangles out now.'],
      ['Dispatcher', 'Good. Where exactly?'],
      ['Driver', 'I-40 eastbound, mile marker 212.'],
      ['Dispatcher', 'Any smoke, fire or leaks? What did the dash show?'],
      ['Driver', 'No smoke. Check-engine light, then it lost power.'],
      ['Dispatcher', 'Thanks. I\'m passing this to maintenance now. Your reefer is at 34°F? I\'ll watch it and update the customer.']
    ] }
  ],
  practiceTitle: 'Handle the breakdown',
  practice: [
    { exercise: { type: 'order', prompt: 'Put the dispatcher\'s steps in order.', items: [
      'Make sure the driver is safe and warning devices are out',
      'Get the exact location and symptoms',
      'Hand the repair to maintenance with the facts',
      'Decide on wait, repower or transfer',
      'Update the customer with a realistic plan'
    ] } },
    { exercise: { type: 'classify', prompt: 'Who owns this part of the breakdown?', categories: ['Dispatch', 'Maintenance', 'Call 911 first'], items: [
      { text: 'Deciding to repower the trailer with another truck', answer: 'Dispatch', why: 'Dispatch owns the load plan.' },
      { text: 'Approving the repair and choosing the shop', answer: 'Maintenance', why: 'Maintenance owns all repair work.' },
      { text: 'The driver reports smoke and flames from the engine', answer: 'Call 911 first', why: 'Fire is an emergency.' },
      { text: 'Updating the customer with a new ETA', answer: 'Dispatch', why: 'Dispatch owns the customer contact.' },
      { text: 'Diagnosing a warning light', answer: 'Maintenance', why: 'Technical diagnosis is maintenance work.' },
      { text: 'Someone is hurt in a crash', answer: 'Call 911 first', why: 'Injuries need emergency services.' }
    ] } },
    { exercise: { type: 'extract', prompt: 'Plan the repower.', sourceLabel: 'Repower option', source: 'Broken truck T-233 at mile 212\nEmpty truck T-241 is 60 miles away\nT-241 average speed: 50 mph\nReefer load due at 07:00; now 01:30', fields: [
      { label: 'Hours for T-241 to reach the trailer', accept: ['1.2', '1.2 h', '1.2 hours', '72 minutes', '72 min'] },
      { label: 'Time T-241 arrives at the trailer', accept: ['02:42', '2:42', '0242', '2.42'] }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Within how long must warning triangles be placed after stopping?', o: ['10 minutes', '30 minutes', '1 hour', 'Before the tow arrives'], a: 0, e: '49 CFR 392.22 requires warning devices within 10 minutes of stopping.' },
    { t: 'scenario', q: 'The driver is safe with triangles out. What do you ask for next?', o: ['Exact location and symptoms', 'The name of a nearby repair shop', 'Whether the load can be delivered late', 'How much the repair might cost'], a: 0, e: 'Location and symptoms are what maintenance needs to send help.' },
    { t: 'mc', q: 'What should dispatch watch on a broken-down reefer load?', o: ['The reefer temperature', 'The driver\'s pay rate', 'The fuel price nearby', 'The trailer\'s paint'], a: 0, e: 'Temperature protects the freight while the truck sits.' }
  ],
  takeaways: ['Driver safety first, then location and symptoms.', 'Maintenance owns the repair; dispatch owns the load and customer.'],
  tips: ['Keep a breakdown question list by your phone.'],
  mistakes: ['Approving repairs from the dispatch desk.']
});

deepen('dispatch.m3.l1', {
  minutes: 17,
  body: [
    { h: 'Worked booking check' },
    { table: { head: ['Check', 'Load offer', 'Result'], rows: [
      ['Equipment', 'Dry van 53\'', 'Driver has a 53\' dry van: OK'],
      ['Weight', '42,000 lb', 'Fits truck: OK'],
      ['Hours', 'Pickup 180 miles away at 08:00; driver has 11 h', 'OK'],
      ['Broker', 'MC on rate con matches FMCSA records; phone matches', 'OK'],
      ['Money', '$2.10 a mile loaded, 180 empty miles to pickup', 'Ask: does the rate cover the empty miles?']
    ] } },
    `Four checks pass; one needs a decision. The rate looks good per loaded mile, but 180 empty miles to get there cost money too.`
  ],
  practiceTitle: 'Book the right load',
  practice: [
    { exercise: { type: 'multi', prompt: 'Which checks belong before booking with a new broker? Select all that apply.', options: [
      { text: 'Authority active under the same name and MC number as the paperwork', correct: true, why: 'Stops fake or stolen identities.' },
      { text: 'Contact details match official records', correct: true, why: 'Imposters use their own numbers.' },
      { text: 'A written rate confirmation before dispatch', correct: true, why: 'You need the terms in writing.' },
      { text: 'The load board phone number alone is enough', correct: false, why: 'Anyone can post a number on a load board.' },
      { text: 'A very high rate means the broker is safe', correct: false, why: 'A too-good rate can be a warning sign.' }
    ] } },
    { exercise: { type: 'extract', prompt: 'Work out the real rate.', sourceLabel: 'Load offer', source: 'Loaded miles: 500\nEmpty miles to pickup: 100\nPay: $1,200', fields: [
      { label: 'Rate per loaded mile ($)', accept: ['2.4', '2.40', '$2.40', '$2.4'] },
      { label: 'Rate per total mile ($)', accept: ['2', '2.00', '$2', '$2.00'] }
    ] } },
    { exercise: { type: 'classify', prompt: 'Book, ask first, or pass?', categories: ['Book it', 'Ask or fix first', 'Pass'], items: [
      { text: 'Right trailer, legal weight, fits hours, verified broker', answer: 'Book it', why: 'Every check on the list passes.' },
      { text: 'Needs a hazmat endorsement your driver doesn\'t have', answer: 'Pass', why: 'The driver can\'t legally haul it.' },
      { text: 'Rate is good but detention terms are missing', answer: 'Ask or fix first', why: 'Get detention in writing.' },
      { text: 'Broker emails from a free account with a mismatched MC', answer: 'Pass', why: 'Strong fraud warning signs.' },
      { text: 'Pickup time works only if the driver skips their break', answer: 'Ask or fix first', why: 'Ask to move the appointment.' },
      { text: 'Verified repeat broker, normal rate, everything fits', answer: 'Book it', why: 'A clean, known booking.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why count empty miles when judging a load\'s rate?', o: ['Empty miles cost fuel and time too', 'Brokers pay extra for empty miles', 'Empty miles don\'t count toward hours', 'It makes the rate look higher'], a: 0, e: 'Driving empty to pickup costs money that the load must cover.' },
    { t: 'scenario', q: 'A load needs a hazmat endorsement. Your driver doesn\'t have one. What do you do?', o: ['Pass on the load or assign a qualified driver', 'Book it and swap in a qualified driver later', 'Ask the driver to get it on the way', 'Ask the broker to call it general freight'], a: 0, e: 'A driver without the endorsement can\'t legally haul it.' },
    { t: 'mc', q: 'Where should you check a broker\'s authority?', o: ['FMCSA\'s official records', 'The broker\'s own email', 'A load board comment', 'The driver\'s opinion'], a: 0, e: 'Official records show whether the authority is active and who owns it.' }
  ],
  takeaways: ['Check equipment, weight, hours, timing, driver and money.', 'Verify new brokers on official records before booking.'],
  tips: ['Work out the rate per total mile, not just loaded.'],
  mistakes: ['Booking on a high loaded rate without counting empty miles.']
});

deepen('dispatch.m3.l3', {
  minutes: 17,
  body: [
    { h: 'Worked week plan' },
    { table: { head: ['Day', 'Plan', 'On duty', '70/8 hours left after'], rows: [
      ['Start', 'Driver 21 has used 52 h', '', '18 h'],
      ['Wed', 'Load A: 10 h driving + 3 h loading', '13 h', '5 h'],
      ['Thu', 'Load B needs 9 h on duty', '', 'Doesn\'t fit'],
      ['Fix', '34-hour restart at home Thu–Fri, then Load B Saturday', '', 'Full 70 h again']
    ] } },
    `On-duty time, not just driving, uses the weekly hours. Planning the restart at home costs the least and keeps the promise.`
  ],
  practiceTitle: 'Plan the week',
  practice: [
    { exercise: { type: 'extract', prompt: 'Work out weekly hours left.', sourceLabel: 'Driver hours (70/8)', source: 'On duty last 8 days: 61 hours\nTomorrow\'s load: 7 h driving + 2 h loading', fields: [
      { label: 'Hours left now', accept: ['9', '9 h', '9 hours'] },
      { label: 'Hours left after tomorrow\'s load', accept: ['0', '0 h', '0 hours'] }
    ] } },
    { exercise: { type: 'classify', prompt: 'Does this time count toward the 60/70-hour limit?', categories: ['Counts (on duty or driving)', 'Doesn\'t count (off duty)', 'Depends on how it is logged'], items: [
      { text: 'Driving the truck', answer: 'Counts (on duty or driving)', why: 'Driving time always counts.' },
      { text: 'Waiting at a dock while on duty', answer: 'Counts (on duty or driving)', why: 'On-duty waiting uses hours.' },
      { text: 'A 10-hour break at home', answer: 'Doesn\'t count (off duty)', why: 'Off-duty time doesn\'t use weekly hours.' },
      { text: 'Fueling and the pre-trip inspection', answer: 'Counts (on duty or driving)', why: 'These are on-duty tasks.' },
      { text: 'Sleeping in the berth on a long break', answer: 'Doesn\'t count (off duty)', why: 'Sleeper berth time is not on duty.' },
      { text: 'Waiting at a dock released from all duties', answer: 'Depends on how it is logged', why: 'Off duty only if truly relieved of work, per the rules.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A delay puts a driver\'s promised Friday home time at risk. What do you do?', options: [
      { text: 'Tell the driver early and replan to get them home, or agree a new time', correct: true, why: 'Keeping or honestly resetting promises builds trust.' },
      { text: 'Say nothing and hope it works out', correct: false, why: 'Late surprises break the driver\'s trust.' },
      { text: 'Ask the driver to drive past their hours to make it', correct: false, why: 'Driving past hours is illegal and unsafe.' },
      { text: 'Give the load to another driver without telling them', correct: false, why: 'The driver still needs to know the plan.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'A driver has 18 hours left on the 70/8 count and works a 13-hour on-duty day. How many are left?', o: ['5', '7', '18', '0'], a: 0, e: '18 − 13 = 5 hours; all on-duty time counts, not only driving.' },
    { t: 'scenario', q: 'A driver has 4 hours left on the 70/8 count and tomorrow\'s load needs 9. What do you do?', o: ['Find another load or plan a restart', 'Book it; the daily limit allows 11', 'Book it if the driver agrees', 'Book it and fix the log later'], a: 0, e: 'The weekly limit blocks the load whatever the daily hours show.' },
    { t: 'mc', q: 'Where is the best place for a 34-hour restart?', o: ['At home, often around a weekend', 'At a busy shipper\'s dock', 'In the middle of a hot load', 'Anywhere the truck happens to be'], a: 0, e: 'At home it costs the least and helps retention.' }
  ],
  takeaways: ['On-duty time counts toward 60/70, not just driving.', 'Plan restarts where they cost least, usually at home.'],
  tips: ['Check each driver\'s weekly hours before booking Thursday and Friday loads.'],
  mistakes: ['Planning only from daily hours and running out mid-week.']
});
