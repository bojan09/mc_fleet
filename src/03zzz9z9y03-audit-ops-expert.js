/* ===========================================================================
   AUDIT: OPERATIONS EXPERT AND DISPATCH EXPERT (December 2026)
   Beginner-clarity, accuracy and depth pass over the Operations Management
   (opsexpert) and Leading the Dispatch Floor (dspexpert) tracks. Runs after
   the lesson depth module and uses the helpers in 03zzz9z9y00-audit-helpers.js:
   - deepen2: why it matters, a worked example with real numbers, a weak vs
     good conversation, a common confusion, new practice and two new
     scenario checks per lesson (opsexpert.m1.l3 was deepened earlier, so it
     only gets repairs here);
   - repairExercise: explanations of 4+ words, multi-selects with 2+ wrong
     options, classify exercises with 3+ categories;
   - fixCheck: the six true/false checks in Dispatch Expert become scenario
     questions at the same position.
   Regulatory facts added here are cited in the audit report (49 CFR 385.13,
   387.307, 390.6, 392.3, 392.14; 49 U.S.C. 14706(e); DOE idling estimate;
   ATRI 2026 cost report; CVSA Roadcheck). Companies, people, units, loads and
   amounts in examples are fictional.
   =========================================================================== */

/* ---------- Operations Expert: Network and Lane Planning (repairs only) ---------- */
repairExercise('opsexpert.m1.l3', 'Using the lane table above', { why: {
  'Nashville: 10 out': 'Nashville ships 10 and receives 8, close to balanced, so trucks there already find loads home.'
} });
repairExercise('opsexpert.m1.l3', 'Match each description to its term.', { why: {
  'Atlanta to Chicago': 'This is the strong direction: more freight than trucks, so rates are better.'
} });

/* ---------- Operations Expert: Capacity Planning, Peaks and Disruptions ---------- */
repairExercise('opsexpert.m2.l1', 'It\'s August. Which steps prepare for retail peak?', { addOptions: [
  { text: 'Keep November PMs on their due dates so nothing runs early', correct: false, why: 'PMs can be done early with maintenance; leaving them in November takes trucks off the road at peak.' },
  { text: 'Promise new customers extra peak loads now to win their business', correct: false, why: 'Promising loads before you know your capacity sets up dropped tenders and angry customers in November.' }
] });

/* ---------- Operations Expert: Freight Partners and Fraud ---------- */
repairExercise('opsexpert.m2.l3', 'Sort each request.', {
  why: {
    'Regular broker sends': 'A known partner using its usual system and contacts is normal business, so no extra checks are needed.',
    'New broker, rate well above': 'A new name, a rate far above market and a rush are classic fraud signs, so check first.',
    'Partner carrier asks to be paid': 'Bank changes are how payment diversion works; confirm by the phone number on file and get a second approver.',
    'A carrier you use often': 'A familiar name on a new email domain can be identity theft, so verify on the number you already have.'
  },
  categories: ['Proceed normally', 'Check and second approver', 'Stop and alert security'],
  addItems: [
    { text: 'Your booked carrier says another company\'s truck will pick up and asks you to give it the pickup number', answer: 'Stop and alert security', why: 'Handing your load to an unknown truck is how double brokering and cargo theft happen; hold the pickup.' },
    { text: 'FMCSA shows the broker\'s authority was revoked last month, but it still offers you loads', answer: 'Stop and alert security', why: 'A company without active broker authority may not broker freight; decline and report the contact.' }
  ]
});

/* ---------- Operations Expert: Operations Systems and Data ---------- */
repairExercise('opsexpert.m3.l2', 'Which of these will cause bad decisions?', { addOptions: [
  { text: 'A weekly exceptions report checked by the data owner', correct: false, why: 'This control finds bad data early; it prevents bad decisions instead of causing them.' },
  { text: 'One unit number format agreed for every system', correct: false, why: 'Shared unit numbers let systems match records, so this removes a cause of bad decisions.' }
] });

/* ---------- Operations Expert: Customer Contracts, RFPs and Bids ---------- */
repairExercise('opsexpert.m4.l1', 'Should the fleet bid on each lane?', {
  why: {
    'Lane fits existing reloads': 'It reloads trucks you already run and covers cost plus margin, so it strengthens the network.',
    'Volume needs 15 more trucks': 'Bid the share your seated trucks can cover; promising volume you can\'t haul loses the customer.'
  },
  categories: ['Bid', 'Bid part, or with conditions', 'Pass or price higher'],
  answers: { 'Volume needs 15 more trucks': 'Bid part, or with conditions' },
  addItems: [
    { text: 'A good lane at a fair rate, but the RFP asks for net 90 payment', answer: 'Bid part, or with conditions', why: 'The lane fits, so bid, but price the slow payment or ask for shorter terms in the cover note.' },
    { text: 'A good lane, but every load more than 30 minutes late carries a $250 fine', answer: 'Bid part, or with conditions', why: 'Bid with a price that covers spare capacity, or ask to replace the fine with a scorecard.' }
  ]
});

/* ---------- Operations Expert: Business Models ---------- */
repairExercise('opsexpert.m4.l2', 'Which model fits each customer need?', { why: {
  'Daily store deliveries': 'The same stops every day suit trucks and drivers assigned to one customer.',
  'Occasional loads': 'Loads to changing places fit a one-way network that goes where the freight goes.',
  'A surge of loads': 'Loads beyond your own trucks can move on partner carriers that you arrange as a broker.'
} });

/* ---------- Operations Expert: Insurance, Claims and Risk Strategy ---------- */
repairExercise('opsexpert.m4.l3', 'Which documents help defend a cargo claim?', { addOptions: [
  { text: 'The rate confirmation showing what the load paid', correct: false, why: 'The rate shows the price, not the freight\'s condition, so it doesn\'t defend a damage claim.' },
  { text: 'The tractor\'s last annual inspection report', correct: false, why: 'It shows the truck passed inspection, not how the cargo was loaded or delivered.' }
] });

/* ---------- Operations Expert: CSA, Safety Ratings and Operations ---------- */
repairExercise('opsexpert.m5.l1', 'Which BASIC does each violation affect?', { why: {
  'Driving beyond the 11-hour limit': 'Driving past the 11-hour limit breaks the hours rules, so it counts in HOS Compliance.',
  'Inoperative brake lamp': 'A broken lamp is an equipment defect found at roadside, which counts in Vehicle Maintenance.',
  'Speeding 15 mph': 'Speeding is a driving behavior, so it counts in Unsafe Driving.'
} });

/* ---------- Operations Expert: Equipment Strategy and Utilization ---------- */
repairExercise('opsexpert.m5.l2', 'A fleet has 200 tractors and 560 trailers.', { why: {
  '2.8 to 1': 'Divide trailers by tractors: 560 ÷ 200 = 2.8 trailers for each tractor.',
  '0.36 to 1': 'That divides tractors by trailers (200 ÷ 560), which turns the ratio upside down.',
  '3.6 to 1': 'No step of 560 ÷ 200 gives 3.6; redo the division, which gives 2.8.'
} });

/* ---------- Operations Expert: Leading Dispatch Teams ---------- */
repairExercise('opsexpert.m5.l3', 'Which measures fit a dispatcher scorecard?', {
  why: {
    'On-time pickup and delivery': 'On-time service is a result customers feel, so it belongs on the scorecard.',
    'Driver home time kept': 'Home time kept is a result drivers feel and a main reason they stay.',
    'Hours violations on their board': 'Violations show whether the board\'s plans fit legal hours, a safety result.',
    'Number of phone calls made': 'Calls count effort, not results; a dispatcher fixing their own mistakes makes many.'
  },
  addOptions: [
    { text: 'Hours logged in to the TMS each shift', correct: false, why: 'Time at the screen shows effort, not whether loads, drivers and customers were served well.' },
    { text: 'Total loads booked, whatever the rate', correct: false, why: 'Booking volume without margin rewards cheap loads and can hurt the fleet\'s profit.' }
  ]
});

/* ---------- Operations Expert: Fuel Efficiency Programs ---------- */
repairExercise('opsexpert.m5.l5', 'Driver A averages 6.1 MPG', { why: {
  'Coach driver B': 'B\'s lower MPG comes from mountains and heavy loads; nothing yet shows a driving habit.',
  'Compare each driver': 'Comparing drivers on similar lanes and loads separates driving habits from terrain and weight.',
  'Give driver A a bonus': 'A\'s light, flat lanes make high MPG easier; a bonus now rewards the lane, not the driving.'
} });

/* ===========================================================================
   DISPATCH EXPERT: Leading the Dispatch Floor
   =========================================================================== */

/* ---------- Decision Rights and Escalations ---------- */
repairExercise('dspexpert.m1.l2', 'Who owns each decision?', { why: {
  'Which of two on-plan loads': 'Choosing between loads that both fit the plan is everyday dispatch work.',
  'A rate below the lane minimum': 'Going below the lane minimum is a pricing decision above the dispatcher\'s authority.',
  'Stopping because of black ice': 'The driver decides to stop in hazardous conditions; the floor supports it and replans.',
  'Approving a $1,200 repair': 'Repair spending belongs to maintenance, even when the driver is waiting.'
} });

/* ---------- Load Reviews: Learning From Failed Loads ---------- */
repairExercise('dspexpert.m3.l1', 'Is each action a strong or weak fix?', {
  why: {
    'Add check-in instructions': 'A field in the template helps every dispatcher on every future load, not just this one.',
    'Tell the dispatcher to read': 'It relies on one person remembering and doesn\'t change what the next person faces.',
    'Store receiver rules': 'Rules kept in the customer record are findable by everyone who books that receiver.',
    'Send a reminder': 'Reminders fade within weeks, and nothing in the process changes.'
  },
  categories: ['Strong (system)', 'Weak (person)', 'Follow-up check'],
  addItems: [
    { text: 'Count missed appointments at that receiver again next month', answer: 'Follow-up check', why: 'It doesn\'t fix anything itself; it checks whether the fix you made worked.' },
    { text: 'At the next review, ask whether the new template field is being filled in', answer: 'Follow-up check', why: 'It checks the system fix is actually used, so it doesn\'t fade unnoticed.' }
  ]
});
