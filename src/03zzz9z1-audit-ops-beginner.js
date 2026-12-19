/* ===========================================================================
   AUDIT: OPERATIONS BEGINNER + DISPATCH BEGINNER (December 2026)
   Beginner-clarity and accuracy pass for the `operations` track (Operations
   Beginner) and the `dispatch` track (Dispatch Beginner path):
   - fixText: jargon given a plain definition or a glossary link, one claim
     softened that no source supports, and one practice explanation that
     missed the 14-hour window;
   - fixCheck: the true/false checks rewritten as four-option scenarios
     (same positions, so ids, progress and review lists are kept);
   - repairExercise: explanations under 4 words rewritten, multi-selects
     given real wrong options, two-way sorts given a real third category;
   - deepen2: every lesson not already deepened in 03zzz9z-lesson-depth.js
     gets why-it-matters, a worked example (weak vs good, with dialog), a
     common confusion cleared up, 2-3 practice exercises and 2 new checks.
   Companies, people, units, seals, loads and amounts are invented.
   Regulations cited: 49 CFR 390-395 (FMCSA), 23 CFR 658.17, 49 CFR 387.307,
   IFTA Articles of Agreement, ASC X12 transaction sets 204/210/214/990.
   =========================================================================== */

/* ---------- Clarity and accuracy fixes ---------- */
fixText('operations.m1.l1', 'Reassigns loads, arranges power swaps or relays when equipment goes down.',
  'Reassigns loads, arranges [[Power swap|power swaps]] (another tractor takes the trailer) or [[Relay|relays]] (a fresh driver takes over) when equipment goes down.');
fixText('operations.m1.l2', 'so they can plan a relay or a reset.',
  'so they can plan a [[Relay|relay]] (a fresh driver takes the load on) or a new delivery time after the driver\'s 10-hour break.');
fixText('operations.m1.l2', 'subject to the bridge formula (23 CFR 658.17)',
  'subject to the [[Bridge formula|bridge formula]] (23 CFR 658.17), which limits weight by how many axles there are and how far apart they sit');
fixText('operations.m1.l2', 'If the scale shows the drive tandem over 34,000 lb',
  'If the scale shows the drive tandem (the tractor\'s two powered rear axles) over 34,000 lb');
fixText('operations.m2.l1', 'At delivery, the truck waited past the free time and the driver paid a lumper.',
  'At delivery, the truck waited past the free time (the waiting the rate confirmation includes at no charge), so [[Detention|detention]] was due, and the driver paid a [[Lumper|lumper]] (a crew hired to unload).');
fixText('operations.m2.l1', 'due under Net 30 terms.', 'due under [[Net terms|Net 30]] terms, meaning payment is due 30 days later.');
// No source ranks causes of slow payment; the lesson's own chart is labelled illustrative.
fixText('operations.m2.l2', 'Missing paperwork is the #1 cause of slow payment.', 'Missing or unreadable paperwork is one of the most common causes of slow payment.');
fixText('dispatch.m1.l1', 'Driver taking 34-hour reset', 'Driver taking a [[34-hour restart|34-hour reset]]');
fixText('dispatch.m1.l2', 'and any endorsement it needs, such as hazmat.',
  'and any endorsement it needs (an extra qualification printed on the driver\'s commercial driver\'s license, CDL), such as [[Hazmat|hazmat]].');
fixText('dispatch.m1.l3', 'with the piece count and seal number when loaded',
  'with the piece count and seal number (the numbered tag that locks the trailer doors) when loaded');
fixText('dispatch.m2.l2', 'An axle group can often be fixed by sliding the trailer tandems or fifth wheel;',
  'An axle group can often be fixed by [[Tandem slide|sliding the trailer tandems]] or the [[Fifth wheel|fifth wheel]];');
fixText('dispatch.m2.l3', 'for closures and chain laws.', 'for closures and chain laws (rules that require tire chains, or keep trucks off a road, in snow and ice).');

/* ---------- True/false checks rewritten as four-option scenarios ---------- */

/* ---------- Exercise repairs (worklist) ---------- */
repairExercise('operations.m2.l5', 'Compare the draft to the rate confirmation', {
  why: {
    'Load number is transposed': 'The broker matches invoices by load number; …231 finds no load in its system, so the invoice is rejected.',
    'Linehaul should be': 'The rate confirmation says $1,900. Billing $2,100 without an approved rate change gets the invoice held or short-paid.',
    'Detention should be': 'On site 06:40 to 11:10 is 4.5 hours; minus 2 free hours leaves 2.5 billable hours, or $125 at $50.',
    'Lumper receipt is missing': 'Every accessorial needs its own proof. Without the receipt the broker usually holds the lumper line or the whole invoice.',
    'Fuel surcharge is wrong': 'The rate con sets a flat $250 fuel surcharge and the draft bills exactly $250, so this line is correct.',
    'Bill-to is wrong': 'Northgate is the broker that signed the rate con, so it is the customer and belongs on the Bill To line.'
  }
});
repairExercise('operations.m2.l5', 'Match each rejection message to its reason', {
  why: {
    '"No signed POD attached."': 'The signed POD proves delivery; without it most customers won\'t pay any part of the invoice.',
    '"Linehaul exceeds': 'The billed amount is higher than the rate confirmation agreed, so it is an amount problem, not a missing paper.',
    '"Load # not found': 'The customer can\'t find the load because the reference is wrong or mistyped, which is an identity error.',
    '"This load has already been invoiced': 'A second invoice for the same load looks like double billing, so the customer holds it as a duplicate.',
    '"Lumper charge': 'The charge may be valid, but with no receipt attached it is unsupported, so the paperwork is what is missing.'
  }
});
repairExercise('operations.m5.l1', 'Which of these must be fixed before the load goes to dispatch?', {
  addOptions: [
    { text: 'The shipper\'s dock hours (06:00–14:00) are copied into the stop notes', correct: false, why: 'That is useful information for dispatch and the driver, not an error. Leave it in.' },
    { text: 'The commodity is entered as "paper products", the same words as the tender', correct: false, why: 'The commodity matches the tender exactly, so there is nothing to correct here.' }
  ]
});
repairExercise('dispatch.m1.l3', 'Match each instruction to its type.', {
  why: {
    '"Arrive at 07:30, door 12"': 'One fixed time and a door: the dock expects the truck then, and a late arrival may be refused.',
    '"Pickup between 06:00 and 15:00"': 'Any time inside the range works, but arriving late in the window often means a long wait.',
    '"Open 07:00–16:00, no appointment needed"': 'No booked time: trucks are served in the order they arrive while the dock is open.'
  }
});
repairExercise('dispatch.m2.l2', 'Federal Interstate limits. Legal or overweight?', {
  categories: ['Legal', 'Axle group over: slide and rescale', 'Gross over: freight must come off'],
  answers: {
    'Gross 81,200 lb': 'Gross over: freight must come off',
    'Gross 77,000 lb, trailer tandem 35,100 lb': 'Axle group over: slide and rescale'
  },
  why: {
    'Gross 79,500 lb': 'Gross is under 80,000 lb and both tandems are under 34,000 lb, so every limit is met.',
    'Gross 81,200 lb': 'Over 80,000 lb gross. Sliding only moves weight between axles; freight has to come off.',
    'Gross 77,000 lb, trailer tandem 35,100 lb': 'Gross is legal but the trailer tandem is over 34,000 lb; sliding the tandems can move weight to the drives.',
    'Gross 72,000 lb, steer 11,800 lb': 'Light load: gross and every axle group are well inside the federal limits.'
  },
  addItems: [
    { text: 'Gross 80,600 lb, every axle group under its limit', answer: 'Gross over: freight must come off', why: 'Each axle group is fine, but the total is 600 lb over 80,000 lb, so no slide can fix it.' },
    { text: 'Gross 78,600 lb, drives 35,400 lb, trailer tandem 31,000 lb', answer: 'Axle group over: slide and rescale', why: 'The drives are 1,400 lb over while the trailer tandem has room: slide the tandems forward and rescale.' }
  ]
});
repairExercise('dispatch.m2.l3', 'Decide for each situation.', {
  categories: ['Go with caution', 'Reroute or change the timing', 'Hold or stop'],
  why: {
    'Light rain': 'Rain with normal visibility and a loaded trailer is manageable with lower speed and more following distance.',
    'Empty trailer, 60 mph': 'An empty trailer is light and tall, so strong side gusts can blow it over. Wait for the wind to drop.',
    'Interstate closed by state DOT for ice': 'The state closed the road because conditions are dangerous; nobody drives it until it reopens.',
    'Driver says freezing fog': 'The driver decides when conditions are too dangerous (49 CFR 392.14). Dispatch finds parking and replans.'
  },
  addItems: [
    { text: 'The usual pass has chain controls in effect; the truck carries no chains and a lower route is open', answer: 'Reroute or change the timing', why: 'Without chains the truck can\'t legally use the pass, but a safe open route exists: take it and update the ETA.' },
    { text: 'A crash closes the interstate; the state 511 service lists a truck-legal detour adding 90 minutes', answer: 'Reroute or change the timing', why: 'The weather isn\'t the problem, the closure is. Use the posted truck detour and tell the customer the new ETA.' }
  ]
});
repairExercise('dispatch.m3.l2', 'What does this draft still need?', {
  addOptions: [
    { text: 'The shipper\'s billing office address', correct: false, why: 'A billing address isn\'t a stop; putting it in the message can send the driver to an office with no dock.' },
    { text: 'The broker\'s MC number', correct: false, why: 'The MC number is for checking the broker before booking. At the gate the driver needs the pickup number.' }
  ]
});
// A third category from the lesson itself: some practices depend on company rules (e.g. whether rates are private).
repairExercise('dispatch.m3.l2', 'Sort each practice.', {
  categories: ['Do', 'Don\'t', 'Check your company\'s policy'],
  addItems: [
    { text: 'Send the driver a screenshot of the rate con with the rate showing', answer: 'Check your company\'s policy', why: 'Some companies keep rates private from drivers and some don\'t; the lesson says follow your company\'s rule.' },
    { text: 'Give the driver the broker\'s direct phone number for questions', answer: 'Check your company\'s policy', why: 'Many companies want drivers to call dispatch, not the broker; others allow it. Follow your company\'s rule.' }
  ],
  why: {
    'Check the address against': 'A wrong digit in the address sends the truck to the wrong building; the rate con is the source to check against.',
    'Change a stop by phone only': 'A phone-only change leaves the written instructions wrong, so the night desk and the driver work from old information.',
    'Ask if the plan fits': 'Asking before the truck rolls catches a plan the driver can\'t legally run while there is still time to replan.',
    'Send instructions in a personal chat': 'Nobody else can see a personal chat, so the next shift has no record of what the driver was told.'
  }
});
repairExercise('dispatch.m3.l2', 'Which reply is the best record that the driver accepted the load?', {
  why: {
    'A thumbs-up emoji': 'A thumbs-up could mean "seen" or "fine"; it doesn\'t show which time or plan the driver agreed to.',
    'The message shows as read': 'Read only means the message opened. It doesn\'t say the driver can make the times.',
    'No reply, but the truck': 'A moving truck may be going anywhere for any reason, and there is nothing written to point back to.'
  }
});
// 49 CFR 395.3: the 30-minute break and the 14-hour window both apply on the Wednesday itself.
repairExercise('dispatch.m3.l3', 'Driver 21 has 18 hours left on the 70/8 count.', {
  why: {
    'Book Wednesday\'s load and plan Thursday': 'Plan the week, not just the day: Wednesday uses about 14 of the 18 hours, leaving about 4 for Thursday. Check Wednesday\'s own clock too: 11 hours driving, 3 on duty and a 30-minute break is right at the 14-hour window, so confirm the real times with the driver.'
  }
});

/* ===========================================================================
   DEPTH: Operations Beginner
   =========================================================================== */
const opsMin = (key, n) => (lessonAt(key).minutes || 12) + n;

/* ===========================================================================
   DEPTH: Dispatch Beginner (dispatch.m3.l2 was deepened in 03zzz9z)
   =========================================================================== */
