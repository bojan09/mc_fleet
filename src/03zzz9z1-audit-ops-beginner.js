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
fixCheck('operations.m5.l1', 3, 'The rate in the TMS should match', {
  t: 'scenario',
  q: 'Load 61840: the TMS shows $1,950, but the signed rate confirmation says $2,150. What do you do before handing it to dispatch?',
  o: ['Correct the TMS to $2,150 to match the rate con', 'Leave $1,950; billing fixes rates at invoice time', 'Ask dispatch which of the two rates to use', 'Keep $1,950 and note the gap for the customer'],
  a: 0,
  e: 'The rate in the TMS becomes the invoice, and every amount on the invoice must trace back to the signed rate confirmation, so fix it at entry. Leaving it for billing means a wrong invoice goes out, dispatch doesn\'t own the rate, and a note doesn\'t stop the wrong amount being billed.'
});
fixCheck('operations.m5.l2', 2, 'Customers should hear about a delay', {
  t: 'scenario',
  q: 'At 10:40 you learn load 61022 will miss its 14:00 delivery by about two hours. The customer hasn\'t called. When do you tell them?',
  o: ['Now, with the new ETA and a next update', 'At 14:00, once the delay is certain', 'After the shop gives you an exact repair time', 'When the customer calls to ask about it'],
  a: 0,
  e: 'Customers leave when they find out late, from someone else, without a plan. Telling them now, with a new ETA and a time for the next update, lets the receiver move the slot. Waiting for 14:00, an exact repair time or their call takes away the hours they needed to replan.'
});
fixCheck('operations.m6.l1', 2, 'Hours-of-service questions from drivers', {
  t: 'scenario',
  q: 'A driver asks you, in customer service, whether three hours waiting at the dock count against their 14-hour window. Who answers?',
  o: ['Safety or compliance, who own the hours rules', 'You, from the hours rules you learned in training', 'Dispatch, since it plans around the hours', 'Billing, since the wait may be detention'],
  a: 0,
  e: 'Safety and compliance own the hours rules, so they give the ruling. A half-remembered rule from training can put a driver in violation, dispatch plans around hours but doesn\'t rule on them, and billing only needs the times for detention.'
});
fixCheck('operations.m6.l2', 2, 'A load with no update for hours', {
  t: 'scenario',
  q: 'At 13:00 the at-risk report shows load 9105 with ETA 16:00 against a 17:00 appointment. The last update was at 07:00. What do you do?',
  o: ['Confirm the real ETA with the driver now', 'Leave it: the ETA beats the appointment', 'Ask the receiver if the truck has arrived', 'Recheck it in tomorrow\'s morning report'],
  a: 0,
  e: 'An ETA is only as good as its last update: six hours of silence can hide a breakdown. Confirm with the driver (through dispatch) now. The screen\'s ETA proves nothing, the receiver can\'t know where the truck is, and tomorrow\'s report comes after the appointment.'
});
fixCheck('dispatch.m3.l1', 3, 'Checking whether the driver can reach', {
  t: 'scenario',
  q: 'A broker offers a 520-mile load picking up in 3 hours. Your nearest driver is 150 miles from the shipper with 6 hours of driving left today. What do you check first?',
  o: ['Whether the hours cover pickup and the delivery time', 'Whether the rate per mile beats the board average', 'Whether the broker has worked with you before', 'Whether the trailer was washed after the last load'],
  a: 0,
  e: 'About 3 hours to reach the shipper leaves about 3 hours of driving, so the 520 miles need a 10-hour break on the way: check that the delivery time still works before anything else. Rate, broker history and trailer condition matter only for a load the driver can legally run.'
});
fixCheck('dispatch.m3.l3', 3, 'A plan that only works if the driver exceeds', {
  t: 'scenario',
  q: 'Driver 34 says: "I\'ll run Thursday\'s load even though it puts me 2 hours over my 70. I don\'t mind." What do you do?',
  o: ['Decline and replan the load another way', 'Book it, since the driver offered and agreed', 'Book it and note the driver\'s consent in the file', 'Ask safety to approve 2 extra hours this week'],
  a: 0,
  e: 'A plan that needs a driver to break the hours rules may not be booked, even if the driver agrees: consent doesn\'t change the limit, and a note in the file only records the violation. Safety can\'t approve extra weekly hours; a restart or older days dropping off are the legal ways to get hours back.'
});
fixCheck('dispatch.m3.l2', 2, 'A driver\'s reply confirming they can make', {
  t: 'scenario',
  q: 'T-512\'s driver replied "Got it, can make 07:00 at Joliet." Next morning the truck misses the appointment and the broker asks what happened. How does that reply help?',
  o: ['It shows the driver read and accepted the plan', 'It proves the shipper caused the late arrival', 'It moves the blame for the delay to the broker', 'It replaces the need for a check call that day'],
  a: 0,
  e: 'The reply is the acceptance record: the driver had the instructions and said the time worked, so the cause lies somewhere after that and can be found. It proves nothing about the shipper or the broker, and check calls are still needed while the load moves.'
});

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

/* ---------- The Freight Market ---------- */
deepen2('operations.m1.l1', {
  minutes: opsMin('operations.m1.l1', 8),
  body: [
    { h: 'Why the freight side matters on a repair call' },
    `A broken truck is never only a repair. It is a load that may miss its pickup or delivery, a customer or broker who has to replan, and a driver whose hours keep running. When a coordinator knows whose truck it is and whose load is on it, the right people hear about the problem in minutes instead of hours. When they don't, the carrier can lose the load, pay a vendor for a repair it doesn't owe, or hear about the delay from an angry broker first.`,
    { h: 'Three questions on every unit call' },
    { tiles: [
      { icon: 'truck', title: '1. Whose truck?', text: 'Company unit, or an owner-operator leased on? The answer decides who approves and pays for the repair.' },
      { icon: 'file', title: '2. Whose load?', text: 'Loaded or empty? A direct customer or a broker? Which pickup or delivery time is at risk?' },
      { icon: 'phone', title: '3. Who needs to know?', text: 'Dispatch, always. Dispatch updates the customer or broker, following company procedure.' }
    ] },
    `Two numbers come up when you check who a company is. The **USDOT number** identifies a company that runs commercial vehicles, for safety records. The **MC number** shows **operating authority**: permission from FMCSA to haul other companies' freight for pay across state lines, or to act as a broker. A private fleet hauling its own goods needs a USDOT number but no for-hire authority.`,
    { h: 'Worked example: a breakdown on a brokered load' },
    `T-212, a company tractor, loses an air line at 10:20 with a Northgate Freight Brokerage load due at 15:00. Compare two coordinators.`,
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Coordinator', 'Road service is on the way for T-212.'], ['Dispatcher', 'How long? It has a 15:00 delivery for Northgate.'], ['Coordinator', 'No idea yet. Maybe the broker can push it?'], ['Dispatcher', 'I need a time before I call them. Call me back when you know.']] },
        { ul: ['No estimate and no confidence level, so dispatch can\'t plan.', 'Suggests dispatch call the broker without facts to give.'] }
      ] },
      { label: 'Good', body: [
        { dialog: [['Coordinator', 'T-212 has a broken air line on I-20 at mile 112. Road service arrives about 11:15; they quote a 45-minute fix. ETR 12:00, fairly confident.'], ['Dispatcher', 'Delivery is 15:00, 140 miles out. That still works.'], ['Coordinator', 'If road service finds anything more, I\'ll call you by 11:45 so you can warn Northgate.'], ['Dispatcher', 'Good. I\'ll tell Northgate there\'s a minor delay and no change to the ETA for now.']] },
        { ul: ['Location, cause, ETR and how sure it is.', 'A set time for the next update, so dispatch can protect the load.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: who is the customer?', text: 'On a brokered load, the **broker** is the carrier\'s customer: it signed the rate confirmation and pays the carrier. The **shipper** owns the freight and is the broker\'s customer. The broker never owns the truck, so repairs stay with the carrier (or the owner-operator, if the lease says so).' } }
  ],
  practiceTitle: 'Follow the load',
  practice: [
    { h: '1. Put the life of a load in order' },
    { exercise: { type: 'order', prompt: 'Put the life of a brokered load in order, from first contact to cash.', items: ['Load found on a load board or offered by a broker', 'Rate confirmation signed', 'Driver, tractor and trailer assigned', 'Picked up: BOL signed and seal number noted', 'In transit with tracking and check calls', 'Delivered: receiver signs the POD', 'Invoiced with documents, then paid'] } },
    { h: '2. Where would you look?' },
    { exercise: { type: 'classify', prompt: 'Which place answers each question?', categories: ['Load board', 'Rate confirmation', 'Dispatch board or TMS'], items: [
      { text: 'Which brokers are posting van loads out of Dallas tomorrow?', answer: 'Load board', why: 'A load board is the marketplace where brokers and shippers post loads before anyone books them.' },
      { text: 'What detention rate did Northgate agree to on load NFB-448213?', answer: 'Rate confirmation', why: 'The rate con is the written agreement for one load, including accessorial terms such as detention.' },
      { text: 'Which driver and trailer are on load 50218 right now?', answer: 'Dispatch board or TMS', why: 'Assignments are recorded on the carrier\'s own dispatch board or TMS, not on the posting or the rate con.' },
      { text: 'What rate is a shipper offering for a Memphis reefer load not yet booked?', answer: 'Load board', why: 'An unbooked load with a posted rate is still an offer on the marketplace; no rate con exists yet.' },
      { text: 'Is load 61022 picked up yet, and when was the last check call?', answer: 'Dispatch board or TMS', why: 'Live status and check calls are tracked in the carrier\'s own system while the load moves.' },
      { text: 'Which reference number does the broker want on the invoice?', answer: 'Rate confirmation', why: 'The broker\'s load number is on the rate con, and the invoice must copy it exactly.' }
    ] } },
    { h: '3. The shop wants approval' },
    { exercise: { type: 'choose', prompt: 'A shop calls for approval on a $1,450 brake job on T-415. Your fleet list shows T-415 is an owner-operator\'s tractor leased on, and the lease says the owner-operator pays their own repairs. What do you do?', options: [
      { text: 'Tell the shop the owner-operator approves and pays, connect them, and give dispatch the ETR', correct: true, why: 'The lease decides who pays. You still help the repair happen and keep dispatch informed about the load.' },
      { text: 'Approve it on the company account to save time, and sort it out with the driver later', correct: false, why: 'Approving on a unit your company doesn\'t own commits company money the lease says it doesn\'t owe.' },
      { text: 'Tell the shop it isn\'t your truck and end the call', correct: false, why: 'The truck may be carrying your company\'s load. Connect the right decision-maker and keep dispatch informed.' },
      { text: 'Ask the broker to approve it, since the broker booked the load', correct: false, why: 'Brokers arrange loads; they don\'t own trucks or pay for their repairs.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A Northgate broker rep phones you, the maintenance coordinator, asking when T-212 will be fixed. Company procedure routes broker updates through dispatch. What do you do?', o: ['Pass the ETR to dispatch so they update the broker', 'Give the broker the ETR yourself, since you know it', 'Tell the broker to call the repair shop directly', 'Send the broker a copy of the shop\'s repair estimate'], a: 0, e: 'Dispatch owns the customer and broker relationship and may be juggling a relay or a new appointment, so the update goes through them. Answering yourself can contradict dispatch\'s plan, sending the broker to the shop skips the carrier entirely, and a repair estimate is internal cost information.' },
    { t: 'scenario', q: 'Dispatch asks: "Is T-305 going to be down long? It has a 06:00 pickup tomorrow." What do they need from you?', o: ['A realistic ETR, how sure you are, and a call if it changes', 'The shop\'s name and number so they can call for updates', 'A copy of the full work order with the parts list on it', 'A promise that T-305 will be ready for the 06:00 pickup'], a: 0, e: 'Dispatch needs status, a realistic ETR with a confidence level, and early warning if it changes. Sending them to the shop makes them do your job, a parts list doesn\'t answer "when", and a promise you can\'t control breaks their plan when it slips.' }
  ],
  takeaways: ['On every unit call ask: whose truck, whose load, who needs to know?', 'USDOT number = safety identity; MC number = for-hire operating authority.'],
  tips: ['Give dispatch an ETR with a confidence level and a time for your next update.'],
  mistakes: ['Telling dispatch "no idea yet" with no time for the next update.']
});

/* ---------- Hours of Service, Route Planning and Fuel ---------- */
deepen2('operations.m1.l2', {
  minutes: opsMin('operations.m1.l2', 8),
  body: [
    { h: 'Why the clock matters more than the repair' },
    `A truck that is fixed at 17:00 is only useful if its driver can still drive. The two limits that catch new coordinators are the **11 hours of driving** and the **14-hour window**. They measure different things: the 11 counts hours behind the wheel; the 14 is wall-clock time from when the driver came on duty. Off-duty time during the day, such as a two-hour lunch, does **not** stop or extend the 14-hour window (49 CFR 395.3(a)(2)); only the sleeper-berth split, which compliance staff apply, changes that.`,
    { h: 'Reading a driver\'s clock, step by step' },
    { table: { head: ['Step', 'Example: T-130 at a shop', 'Result'], rows: [
      ['1. When did the driver come on duty?', '06:00', 'Window ends 06:00 + 14 h = **20:00**'],
      ['2. How much driving is used?', '5 hours driven before the breakdown', '11 − 5 = **6 h** of driving left'],
      ['3. When will the truck be ready?', 'ETR 15:00', '20:00 − 15:00 = **5 h** of window left'],
      ['4. Which limit is tighter?', '6 h of driving vs 5 h of window', 'The window: **5 h** of driving possible'],
      ['5. Does the run fit?', 'Delivery is 4.5 h of driving away', 'Yes, with 30 minutes to spare: tell dispatch now']
    ] } },
    { callout: { kind: 'tip', title: 'The break is often already taken', text: 'Since 2020 the 30-minute break can be any 30 straight minutes not driving, including on-duty time waiting at a shop (49 CFR 395.3(a)(3)(ii)). A driver who waited an hour for road service has usually met it.' } },
    { h: 'Worked example: the call that saved the delivery' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Coordinator (17:05)', 'T-130 is fixed and ready to roll.'], ['Dispatcher', 'The driver came on at 06:00. That leaves under three hours, and delivery is four and a half away.'], ['Coordinator', 'The shop finished late, it took two hours longer than quoted.'], ['Dispatcher', 'If you\'d told me at 15:00 I could have sent a relay driver. Now it delivers tomorrow.']] }
      ] },
      { label: 'Good', body: [
        { dialog: [['Coordinator (13:10)', 'The shop just found a second part is needed on T-130. ETR moves from 15:00 to about 17:00.'], ['Dispatcher', 'Then the driver only has three hours of window left. Delivery is four and a half.'], ['Coordinator', 'Right. Do you want me to hold the shop to 17:00 while you line up a relay?'], ['Dispatcher', 'Yes. I\'ll have a relay driver there by 17:00 and keep the delivery.']] }
      ] }
    ] },
    { h: 'Routing a truck to a shop' },
    { tiles: [
      { icon: 'alert', title: 'Clearance', text: 'Many trailers are about 13 ft 6 in tall. A low bridge on the way rules a shop out, however close it is.' },
      { icon: 'gauge', title: 'Weight limits', text: 'A posted bridge or road limit (for example 10 tons) is far below a loaded tractor-trailer.' },
      { icon: 'route', title: 'Truck routes', text: 'Some streets ban trucks. Ask the shop how trucks usually reach it.' },
      { icon: 'wrench', title: 'Fit and parts', text: 'Can the shop take a tractor and trailer in its yard, and does it work on this make?' }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: IFTA miles', text: 'IFTA counts **all** miles a qualified vehicle drives in each state or province, paid or not: miles to a shop, empty miles and test drives included. That is why the odometer reading on each work order matters, even though tax staff file the return.' } }
  ],
  practiceTitle: 'Clock, fuel and weight',
  practice: [
    { h: '1. Work out the driver\'s clock' },
    { exercise: { type: 'extract', sourceLabel: 'Breakdown call, T-144', source: 'Driver came on duty 07:00. Driven 4 h 30 min before the breakdown.\nShop ETR 13:30 (the driver has waited at the shop since 11:30).\nDelivery is 5 hours of driving from the shop.', fields: [
      { label: '14-hour window ends at (hh:mm)', accept: ['21:00', '2100', '21', '9:00 pm', '9 pm', '9pm'] },
      { label: 'Driving hours left under the 11-hour limit', accept: ['6.5', '6,5', '6 h 30', '6h30', '6:30'] },
      { label: 'Earliest arrival if the truck leaves at 13:30 (hh:mm)', accept: ['18:30', '1830', '6:30 pm', '6:30pm'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '07:00 + 14 h = 21:00. Driving left: 11 − 4.5 = 6.5 h. At 13:30 the window has 7.5 h left and the run needs 5 h, so both limits fit. The two hours waiting at the shop already count as the 30-minute break. 13:30 + 5 h = 18:30.' }] },
    { h: '2. What does the fuel data say?' },
    { exercise: { type: 'classify', prompt: 'Sort each fuel-data pattern by your first step.', categories: ['Book an inspection', 'Check the records first', 'Ask the driver'], items: [
      { text: 'One unit\'s MPG fell 12% over three weeks on the same lanes and loads', answer: 'Book an inspection', why: 'A steady drop on one truck points to tires, brakes or the engine. A technician should look at it.' },
      { text: 'DEF use is three times normal and the unit logged an SCR fault', answer: 'Book an inspection', why: 'Unusual DEF use with a matching fault code points to the aftertreatment system, which needs a technician.' },
      { text: 'Fuel was bought on a day the unit drove no miles', answer: 'Check the records first', why: 'The unit may have been in the shop, fueling a reefer, or the data may be wrong. Confirm before assuming anything.' },
      { text: 'Two fuel purchases on one card, 400 miles apart within the same hour', answer: 'Check the records first', why: 'That can\'t be one truck. Check the card records and tell security if they don\'t explain it.' },
      { text: 'Idle time doubled on a unit whose APU and HVAC both test fine', answer: 'Ask the driver', why: 'The equipment works, so the cause is likely habit or comfort. Start with a conversation, not a repair.' },
      { text: 'Idle time jumped during a week of very cold nights on a sleeper unit', answer: 'Ask the driver', why: 'Running the engine for heat is a likely reason. Ask whether the APU or heater was used before calling it a problem.' }
    ] } },
    { h: '3. Read the scale ticket' },
    { exercise: { type: 'choose', prompt: 'Scale ticket: steer 11,600 lb, drives 34,900 lb, trailer tandem 31,800 lb, gross 78,300 lb. What is the usual fix?', options: [
      { text: 'Slide the trailer tandems forward and rescale', correct: true, why: 'The drives are 900 lb over 34,000 lb and the trailer tandem has room. Sliding forward moves weight onto the trailer axles.' },
      { text: 'Slide the trailer tandems backward and rescale', correct: false, why: 'Sliding backward moves more weight onto the drives, which are already over.' },
      { text: 'Nothing: the gross is under 80,000 lb', correct: false, why: 'Each axle group has its own limit. A legal gross doesn\'t make an overloaded tandem legal.' },
      { text: 'Ask the shipper to take freight off', correct: false, why: 'The total is legal, so the weight only needs moving between axles, not removing.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A driver came on duty at 06:00 and took a two-hour off-duty lunch at 11:00. When does their 14-hour window end?', o: ['20:00: off-duty time doesn\'t extend it', '22:00: the 2 hours off pause the window', '17:00: 11 hours counted from 06:00', '21:00: a lunch break adds one hour'], a: 0, e: 'The 14-hour window is wall-clock time from coming on duty: 06:00 + 14 h = 20:00, and an off-duty lunch doesn\'t pause it. 22:00 treats the window like a stopwatch, 17:00 confuses it with the 11-hour driving limit, and no rule adds an hour for a break.' },
    { t: 'scenario', q: 'Loaded T-140 drives 40 miles out of route to a shop in the next state and back. How do those miles count for IFTA?', o: ['In the state where they were driven, like any miles', 'They are left out, because they earned no revenue', 'They count, but only because the truck was loaded', 'They are reported in the base state, where it is plated'], a: 0, e: 'IFTA reports every mile a qualified vehicle drives, by the state or province where it was driven, whether it earned money or not and whether loaded or empty. Leaving shop miles out or putting them all in the base state makes the return wrong.' }
  ],
  takeaways: ['The 11 counts driving; the 14 is wall-clock time from coming on duty, and lunch doesn\'t pause it.', 'IFTA counts every mile, including trips to shops.'],
  tips: ['Work the driver\'s clock in five steps: on-duty start, driving used, ETR, tighter limit, run time.'],
  mistakes: ['Thinking an off-duty lunch stops the 14-hour window.', 'Leaving shop trips out of the odometer record.']
});

/* ---------- What Is a Trucking Invoice? ---------- */
deepen2('operations.m2.l1', {
  minutes: opsMin('operations.m2.l1', 8),
  body: [
    { h: 'Why the invoice is where the money is won or lost' },
    `A carrier pays for fuel, drivers and repairs every week, but gets paid only when a customer approves its invoice. Each invoice that comes back for a fix costs time: if the terms run from receipt of a complete invoice, a rejection on day 20 can mean the payment clock starts again when the corrected one arrives. Getting it right the first time is the cheapest money a carrier ever makes.`,
    { h: 'Two deals on every brokered load' },
    `A brokered load has two separate agreements. The **shipper** pays the **broker** under their deal, and the **broker** pays the **carrier** under the rate confirmation. The carrier invoices only the broker, for the amounts on the rate con, and usually never sees what the shipper pays the broker.`,
    { ig: 'process', icon: 'dollar', title: 'Follow the money on a brokered load', items: [
      { icon: 'layers', t: 'Shipper pays broker', d: 'Under the shipper\'s own deal with the broker' },
      { icon: 'file', t: 'Carrier invoices broker', d: 'Amounts from the rate con, with proof' },
      { icon: 'check-circle', t: 'Broker approves', d: 'Matches invoice to rate con and POD' },
      { icon: 'dollar', t: 'Broker pays carrier', d: 'Or pays the factoring company, if the invoice was sold' }
    ], note: 'On a direct load there is no broker: the carrier invoices the shipper.' },
    { h: 'Worked example: building the lines' },
    `Load NFB-448213 from the lesson's example. Every line on the invoice points to a document that proves it.`,
    { table: { head: ['Invoice line', 'Amount', 'Proof'], rows: [
      ['Linehaul, Dallas TX to Atlanta GA', '$1,900.00', 'Rate confirmation'],
      ['Fuel surcharge (flat)', '$250.00', 'Rate confirmation'],
      ['Detention: in 06:40, out 11:10, 2 h free, 2.5 h × $50', '$125.00', 'In/out times on the signed BOL'],
      ['Lumper reimbursement', '$185.00', 'Lumper receipt'],
      ['**Total due, Net 30**', '**$2,460.00**', 'All of the above, with the signed POD']
    ] } },
    { tabs: [
      { label: 'Weak invoice', body: [
        { ul: ['Bill to: Harbor Foods Co. (the shipper)', 'Reference: "Dallas load, June"', 'One line: "Freight charges $2,460"'] },
        { dialog: [['Broker AP', 'We can\'t find this. Which load number? And it\'s billed to our customer, not to us.'], ['Carrier', 'It\'s the Dallas to Atlanta run on the 12th.'], ['Broker AP', 'Please reissue it to Northgate with our load number and the charges itemized.']] }
      ] },
      { label: 'Good invoice', body: [
        { ul: ['Bill to: Northgate Freight Brokerage', 'Invoice CFL-1045, dated 06/14, Net 30', 'Load NFB-448213, exactly as on the rate con', 'Four itemized lines, each with its proof attached'] },
        { dialog: [['Broker AP', 'Load number matches, lines match the rate con, POD and receipts attached. Approved for the next payment run.']] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: three documents, three jobs', text: 'The **rate confirmation** is the agreement made before pickup. The **BOL** describes the freight and travels with it. The **invoice** is the bill sent after delivery. Each is a different paper; the invoice is built from the other two.' } }
  ],
  practiceTitle: 'Build the invoice lines',
  practice: [
    { h: '1. Name each line' },
    { exercise: { type: 'classify', prompt: 'Which kind of invoice line is each charge?', categories: ['Linehaul', 'Fuel surcharge', 'Accessorial'], items: [
      { text: '$1,900 for moving the load from Dallas to Atlanta', answer: 'Linehaul', why: 'The base price for the move from pickup to delivery is the linehaul.' },
      { text: '$250 flat to cover diesel cost on the trip', answer: 'Fuel surcharge', why: 'A fuel surcharge adjusts for fuel prices; here it is a flat amount set on the rate con.' },
      { text: '$125 for 2.5 hours waiting past free time', answer: 'Accessorial', why: 'Detention is an extra service beyond the basic move, so it is an accessorial charge.' },
      { text: '$185 reimbursed for the crew that unloaded the trailer', answer: 'Accessorial', why: 'A lumper reimbursement is an extra beyond the move and needs its own receipt.' },
      { text: '$0.42 per mile, tied to the weekly diesel price', answer: 'Fuel surcharge', why: 'A per-mile amount that follows diesel prices is a fuel surcharge.' },
      { text: '$2,300 for a direct move from Fresno to Phoenix', answer: 'Linehaul', why: 'This is the price for the move itself, with no extra service named.' }
    ] } },
    { h: '2. Add it up' },
    { exercise: { type: 'extract', sourceLabel: 'Rate con and delivery, load RL-30517', source: 'Linehaul: $2,050.00\nFuel surcharge: $0.42 per mile · 600 miles\nLumper: $150.00, receipt attached\nNo detention (truck unloaded within free time)', fields: [
      { label: 'Fuel surcharge ($)', accept: ['252', '252.00', '$252', '$252.00'] },
      { label: 'Invoice total ($)', accept: ['2452', '2,452', '2452.00', '2,452.00', '$2,452', '$2,452.00'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Fuel surcharge: 600 × $0.42 = $252. Total: $2,050 + $252 + $150 = $2,452. No detention line, because the truck left within free time.' }] },
    { h: '3. Which invoice gets matched fastest?' },
    { exercise: { type: 'choose', prompt: 'Northgate\'s accounts payable team matches each invoice to a load before paying. Which reference line helps them most?', options: [
      { text: '"Load NFB-448213 · Invoice CFL-1045"', correct: true, why: 'The broker\'s own load number lets their system find the rate con and POD at once.' },
      { text: '"Dallas to Atlanta, June 12"', correct: false, why: 'A broker moves many loads on that lane; a city pair and a date don\'t identify one.' },
      { text: '"Driver: Sam, truck T-212"', correct: false, why: 'Your driver and truck mean nothing in the broker\'s system.' },
      { text: '"Invoice CFL-1045" alone', correct: false, why: 'Your invoice number is needed, but without their load number they have to search by hand.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Why does Northgate want its own load number, NFB-448213, on Crestline\'s invoice?', o: ['So it can match the bill to its load and rate con', 'Because FMCSA requires a broker number on invoices', 'So the shipper can track the truck on the map', 'Because it replaces Crestline\'s own invoice number'], a: 0, e: 'The broker\'s accounts payable team finds the load, the rate con and the POD by that number. No federal rule requires it, it has nothing to do with tracking, and the carrier still needs its own unique invoice number as well.' },
    { t: 'scenario', q: 'Harbor Foods shipped through Northgate. Harbor Foods\' accounts payable emails Crestline asking for the invoice for load NFB-448213. What does Crestline do?', o: ['Explain politely that it bills Northgate, its customer', 'Send the invoice to Harbor Foods so it gets paid sooner', 'Send one invoice to each of them to be safe', 'Ask Northgate whether to bill Harbor Foods instead'], a: 0, e: 'On a brokered load the carrier\'s customer is the broker, so Crestline invoices Northgate and Harbor Foods pays Northgate under their own deal. Billing the shipper or both creates a duplicate claim, and the rate con already settles who pays.' }
  ],
  takeaways: ['A brokered load has two deals: shipper to broker, broker to carrier. The carrier bills the broker.', 'Every invoice line points to a document that proves it.'],
  tips: ['Itemize: linehaul, fuel and each accessorial on its own line.'],
  mistakes: ['One lump "freight charges" line with no breakdown.']
});

/* ---------- The Documents Behind Every Invoice ---------- */
deepen2('operations.m2.l2', {
  minutes: opsMin('operations.m2.l2', 8),
  body: [
    { h: 'Why one missing paper holds the money' },
    `A customer's accounts payable team checks your invoice against the paperwork before it pays. If a line has no proof, they either hold that line, as in the lumper example, or hold the whole invoice until you send it. Either way the work is done and paid for by the carrier, but the money waits. Documents are cheapest to get at the dock and most expensive to get two weeks later.`,
    { h: 'Read a POD in 30 seconds' },
    { ol: [
      '**Signature and printed name** of the receiver: a scribble with no name is hard to prove.',
      '**Date and time** of delivery, plus in and out times if you will bill detention.',
      '**Count**: pieces or pallets received match the BOL.',
      '**Exceptions**: any OS&D note (overage, shortage, damage). "No exceptions" or no note is a clean POD.',
      '**Seal**: the seal number matches the BOL and was intact when the receiver cut it.'
    ] },
    { callout: { kind: 'info', title: 'Common confusion: BOL or POD?', text: 'They are often the **same paper at two moments**. At pickup the shipper and driver sign the BOL. At delivery the receiver signs it too, noting any problems, and that signed copy becomes the proof of delivery. An unsigned BOL is not a POD.' } },
    { h: 'Worked example: at the dock, before the driver leaves' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Driver', 'Unloaded, heading out. Paid the lumper $185 cash.'], ['Dispatcher', 'Okay, drive safe.']] },
        { ul: ['No photo of the signed BOL, the in/out times or the lumper receipt.', 'A week later the receipt is lost and the detention times can\'t be shown.'] }
      ] },
      { label: 'Good', body: [
        { dialog: [['Driver', 'Unloaded, heading out. Paid the lumper $185 cash.'], ['Dispatcher', 'Before you go: photo of the signed BOL with the in and out times, and the lumper receipt, please.'], ['Driver', 'Sent. The receiver wrote "1 carton crushed" on it.'], ['Dispatcher', 'Good catch. Photo the carton too. I\'ll tell billing about the exception.']] },
        { ul: ['Every document captured before the truck leaves.', 'The exception is known before the invoice goes, not after.'] }
      ] }
    ] }
  ],
  practiceTitle: 'Check the paper trail',
  practice: [
    { h: '1. What should you check on this POD?' },
    { exercise: { type: 'multi', prompt: 'A driver sends a photo of the signed BOL for load NFB-448213. Which details do you check before billing? Select all that apply.', options: [
      { text: 'The receiver\'s signature and printed name', correct: true, why: 'This is what makes the BOL a proof of delivery the customer will accept.' },
      { text: 'Pallet count against the BOL\'s pickup count', correct: true, why: 'A lower count at delivery means a shortage the customer may deduct.' },
      { text: 'Any exception note such as "damaged" or "short"', correct: true, why: 'Exceptions can change what is paid, so billing must know before submitting.' },
      { text: 'In and out times at the receiver', correct: true, why: 'They prove detention; without them the detention line can be refused.' },
      { text: 'The driver\'s fuel receipt from that morning', correct: false, why: 'Fuel receipts aren\'t part of the delivery proof; the fuel surcharge comes from the rate con.' },
      { text: 'The broker\'s MC number', correct: false, why: 'That belongs on the rate con and was checked at booking; it proves nothing about delivery.' }
    ] } },
    { h: '2. The paper trail in time order' },
    { exercise: { type: 'order', prompt: 'Put the documents of one load in the order they come into existence.', items: ['Rate confirmation signed', 'BOL signed at pickup, seal number written on it', 'In and out times recorded at delivery', 'Receiver signs the BOL as the POD', 'Lumper receipt handed to the driver', 'Invoice packet assembled with all of it'] } },
    { h: '3. The amounts don\'t match' },
    { exercise: { type: 'choose', prompt: 'The lumper receipt shows $210. The driver\'s text said $185. What do you bill?', options: [
      { text: 'Check with the driver, then bill what the receipt proves', correct: true, why: 'The receipt is the proof the customer will check. A quick check with the driver explains the gap first.' },
      { text: '$185, because the driver said so first', correct: false, why: 'The customer reimburses what the receipt shows, not what was texted.' },
      { text: '$210 plus $25 for the confusion', correct: false, why: 'There is no charge for confusion. Bill only what is agreed and proven.' },
      { text: 'Leave the lumper off to avoid a question', correct: false, why: 'That gives away money the carrier really paid and can prove.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'At the receiver, the clerk writes "1 pallet damaged" on the BOL and hands it to your driver to sign. The driver calls you. What do you say?', o: ['Sign it with the note and photo the pallet and BOL', 'Refuse to sign until the clerk removes the note', 'Sign a clean copy and keep the noted one for us', 'Leave without signing and let billing sort it out'], a: 0, e: 'The note records what the receiver saw; signing it with photos protects everyone and lets billing know before the invoice goes. Refusing or leaving unsigned leaves no POD at all, and signing a separate clean copy hides the exception, which turns into a dispute later.' },
    { t: 'scenario', q: 'Northgate paid the linehaul on CFL-1045 but held the $185 lumper line. What is the most likely reason?', o: ['The lumper receipt wasn\'t in the packet', 'Lumper charges are paid in a separate month', 'The POD was signed by the receiver, not the shipper', 'Fuel receipts weren\'t attached to the invoice'], a: 0, e: 'Each accessorial needs its own proof, and a lumper line needs the lumper receipt. Holding one line while paying the rest is exactly what the lesson\'s example shows. A POD should be signed by the receiver, and fuel receipts don\'t support any line here.' }
  ],
  takeaways: ['Read every POD for signature, count, exceptions and times before billing.', 'Capture documents at the dock, before the truck leaves.'],
  tips: ['Ask drivers for photos of the signed BOL and any receipt before they pull out.'],
  mistakes: ['Finding out about a damage note after the invoice was sent.']
});

/* ---------- The Invoicing Workflow and How to Submit ---------- */
deepen2('operations.m2.l3', {
  minutes: opsMin('operations.m2.l3', 8),
  body: [
    { h: 'Why speed and order matter' },
    `Payment terms usually start when the customer receives a complete invoice. A load delivered on the 1st and invoiced on the 11th is paid ten days later than one invoiced on the 2nd. Across a fleet that moves hundreds of loads a month, that delay is real money the carrier has already spent on fuel and wages.`,
    { h: 'Where the paperwork lives: the TMS' },
    `A **TMS (transportation management system)** is the software a carrier uses to enter loads, dispatch drivers, store documents such as rate cons and PODs, and create invoices. When billing says "pull it from the TMS", it means the load record where everything for that load is kept.`,
    { h: 'How invoices reach the customer' },
    { table: { head: ['Method', 'How it works', 'Watch for'], rows: [
      ['Email', 'Invoice and documents as PDFs to the customer\'s billing address', 'The right address (not a general inbox) and the load number in the subject'],
      ['Customer portal', 'Upload into the broker\'s or shipper\'s website, filling its required fields', 'Every required field filled; all documents uploaded together'],
      ['EDI', 'Computer-to-computer messages; the freight invoice is the X12 "210" message', 'Set up between both companies\' systems; documents may still be sent separately'],
      ['Factoring company', 'The carrier sends the invoice to its factor, which bills the customer', 'The customer must be told to pay the factor, not the carrier']
    ] } },
    { callout: { kind: 'info', title: 'Common confusion: submitted, approved, paid', text: 'Three different moments. **Submitted**: the customer has it. **Approved**: they checked it and scheduled payment. **Paid**: the money arrived and was applied to the invoice. A portal status of "received" is not approval, and approval is not cash.' } },
    { h: 'Worked example: the same-day invoice' },
    { tabs: [
      { label: 'Month-end batch', body: [
        { dialog: [['Billing clerk (30th)', 'Building this month\'s invoices. Where\'s the POD for the load delivered on the 3rd?'], ['Dispatcher', 'That driver has run five loads since. I\'ll ask the driver to dig through the cab.'], ['Billing clerk', 'And the broker\'s portal now wants a delivery-appointment number too.']] },
        { ul: ['27 days of unbilled work.', 'Documents harder to find, and the customer\'s rules may have changed.'] }
      ] },
      { label: 'Same day', body: [
        { dialog: [['Driver (16:10)', 'Delivered. Signed BOL photo and lumper receipt sent in the app.'], ['Billing clerk (16:40)', 'Got them. Signature readable, times on the BOL. Invoice CFL-1045 is in Northgate\'s portal.']] },
        { ul: ['Invoice out the day the POD arrived.', 'Any gap is found while the driver still remembers the stop.'] }
      ] }
    ] }
  ],
  practiceTitle: 'Run the workflow',
  practice: [
    { h: '1. Where should it have been caught?' },
    { exercise: { type: 'classify', prompt: 'Each problem reached billing. At which step should it have been caught?', categories: ['At booking (rate con)', 'At the dock (driver)', 'At billing (before submitting)'], items: [
      { text: 'The rate con has no detention terms, though detention was agreed by phone', answer: 'At booking (rate con)', why: 'Missing terms are fixed by asking for a corrected rate con before pickup.' },
      { text: 'The rate con shows $200 less than the rate agreed by phone', answer: 'At booking (rate con)', why: 'Rate differences must be fixed in writing before the truck rolls.' },
      { text: 'No in and out times were written on the BOL', answer: 'At the dock (driver)', why: 'Only the driver at the facility can get the times recorded and signed.' },
      { text: 'The receiver signed but didn\'t print a name', answer: 'At the dock (driver)', why: 'The driver can ask for a printed name on the spot; a week later it is hard.' },
      { text: 'The invoice shows load NFB-448231 instead of NFB-448213', answer: 'At billing (before submitting)', why: 'A typo made while preparing the invoice is caught by the pre-submission check.' },
      { text: 'The invoice was emailed although the broker requires its portal', answer: 'At billing (before submitting)', why: 'The submission method is checked when sending, against the customer\'s rules.' }
    ] } },
    { h: '2. Put the steps in order' },
    { exercise: { type: 'order', prompt: 'Put the billing steps for one load in order.', items: ['Collect the signed POD and receipts', 'Prepare the invoice from the rate con', 'Run the pre-submission checklist', 'Submit by the customer\'s required method', 'Log the submission date and due date', 'Apply the payment when it arrives'] } },
    { h: '3. When should it go out?' },
    { exercise: { type: 'choose', prompt: 'Load 61022 delivered Tuesday. A readable signed BOL and the lumper receipt arrived in the app Tuesday evening. When do you invoice?', options: [
      { text: 'Wednesday morning, once the checklist passes', correct: true, why: 'Invoice as soon as the packet is complete: every day of delay is a day later the carrier is paid.' },
      { text: 'At month-end, with the other loads', correct: false, why: 'Batching delays payment by weeks and makes missing documents harder to find.' },
      { text: 'After the customer asks for it', correct: false, why: 'Customers rarely ask; an invoice not sent is simply not paid.' },
      { text: 'Once the original paper BOL is mailed in', correct: false, why: 'Most customers accept a clear scan or photo. Check their rules, but don\'t wait by default.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Ten days after you submitted CFL-1045, Northgate\'s portal shows "Received, under review." What does that tell you?', o: ['They have it, but it isn\'t approved or paid yet', 'It is approved and payment is already on the way', 'It was rejected and needs to be sent again', 'Payment has been made and applied to the load'], a: 0, e: 'Received means submitted, not approved, and approved is not paid. There is nothing to fix yet: track the due date and follow up if it passes. Resending would create a duplicate.' },
    { t: 'scenario', q: 'A broker\'s portal requires "Carrier invoice #" and "Load #" fields. To save time you leave them blank and upload the PDF. What is the likely result?', o: ['The invoice is held until the fields are filled', 'It is paid normally, since the PDF shows both', 'It is paid early, because the upload was quick', 'It goes through, and the fields are filled for you'], a: 0, e: 'Portals use their required fields to match and route invoices. Missing fields usually hold the invoice, as the lesson\'s portal example shows; the PDF alone doesn\'t replace the fields.' }
  ],
  takeaways: ['Submitted, approved and paid are three different moments.', 'Invoice the day the complete packet arrives.'],
  tips: ['Check each customer\'s submission rules once and save them in the customer record.'],
  mistakes: ['Treating a portal\'s "received" status as approval.']
});

/* ---------- Accessorials, Payment Terms and Factoring ---------- */
deepen2('operations.m2.l4', {
  minutes: opsMin('operations.m2.l4', 8),
  body: [
    { h: 'Why accessorials leak money' },
    `An accessorial is earned when the event happens, but it is only paid when three things line up: the rate con (or a written approval) allows it, the right notice was given at the right time, and the proof is in the packet. Miss any one and the carrier usually does the work for free. Detention is the most common leak: the driver waits for hours, nobody records the times, and the charge can't be billed.`,
    { h: 'Detention, step by step' },
    { ol: [
      '**Start time.** Read the rate con: many start the clock at the appointment time or at arrival, whichever is later. Arriving early doesn\'t start it sooner.',
      '**End time.** When the truck left (the out time on the BOL or time sheet).',
      '**Subtract the free time** (often 2 hours).',
      '**Round as the agreement says.** Some pay per full hour, some per quarter hour.',
      '**Multiply by the rate**, and check that notice was given if the rate con requires it.'
    ] },
    { h: 'Worked example: notice at the two-hour mark' },
    { tabs: [
      { label: 'Late notice', body: [
        { dialog: [['Dispatcher (13:40)', 'Our truck on NFB-450122 waited from 08:00 to 13:30 at the receiver. We\'ll bill 3.5 hours of detention.'], ['Broker', 'Our rate con requires notice before free time ends. This is the first we\'ve heard of it. Detention is declined.']] },
        { ul: ['Five and a half hours of waiting, $0 recovered.'] }
      ] },
      { label: 'Notice on time', body: [
        { dialog: [['Dispatcher (09:50)', 'NFB-450122: checked in 07:45 for the 08:00 appointment, still not unloaded. Free time ends 10:00. Receiver says about two more hours.'], ['Broker', 'Noted. Send the in and out times with the invoice.'], ['Dispatcher (13:35)', 'Out at 13:30, times on the signed BOL. Billing 3.5 hours.']] },
        { ul: ['Notice before free time ended, times on the BOL: 3.5 h × $50 = $175 recovered.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusions', text: '**Detention vs layover**: detention is waiting at a stop measured in hours; layover is a driver held overnight or for a day. **Detention vs TONU**: detention is paid for waiting on a load that moves; TONU is paid when the load is cancelled after the truck was dispatched. **Net 30** counts calendar days, not business days, from the date the agreement names.' } },
    { h: 'Recourse or non-recourse factoring' },
    `With **recourse** factoring, if the customer never pays, the factoring company can charge the invoice back to the carrier, who then owes the advance. **Non-recourse** usually protects the carrier only when the customer can't pay because of its own financial failure (for example, bankruptcy), not when it refuses to pay because of a dispute over the load. Read the agreement; terms differ.`
  ],
  practiceTitle: 'Bill the extras',
  practice: [
    { h: '1. Name the accessorial' },
    { exercise: { type: 'classify', prompt: 'Which accessorial fits each event?', categories: ['Detention', 'Layover', 'TONU', 'Lumper'], items: [
      { text: 'Truck waited 5 hours at the receiver, then unloaded', answer: 'Detention', why: 'Waiting past free time at a stop on a load that moves is detention.' },
      { text: 'Shipper loaded the truck 3 hours after free time ended', answer: 'Detention', why: 'Detention applies at pickup too, if the rate con allows it.' },
      { text: 'Receiver couldn\'t take the load until the next morning; the driver held overnight', answer: 'Layover', why: 'A driver held overnight or for a day is layover, not hourly detention.' },
      { text: 'Broker cancelled after the truck arrived at the shipper', answer: 'TONU', why: 'The truck was ordered and dispatched but never used: truck ordered not used.' },
      { text: 'Load cancelled after the truck drove 90 empty miles to the pickup', answer: 'TONU', why: 'Dispatched and cancelled before loading is TONU, with proof of dispatch.' },
      { text: 'A third-party crew unloaded the trailer and the driver paid $165', answer: 'Lumper', why: 'Paying an unloading crew, then being reimbursed with the receipt, is a lumper charge.' }
    ] } },
    { h: '2. Count the detention' },
    { exercise: { type: 'extract', sourceLabel: 'Rate con terms and BOL times, load NFB-450340', source: 'Appointment: 09:00. Arrived: 08:30. Out: 13:15.\nDetention: clock starts at the appointment or arrival, whichever is later.\n2 hours free, then $60 per hour, billed in quarter hours.', fields: [
      { label: 'Billable hours', accept: ['2.25', '2,25', '2 h 15', '2h15', '2:15'] },
      { label: 'Detention ($)', accept: ['135', '135.00', '$135', '$135.00'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Start at the later time: 09:00 (arriving at 08:30 doesn\'t start it). 09:00 to 13:15 = 4.25 h. Minus 2 free hours = 2.25 h. 2.25 × $60 = $135.' }] },
    { h: '3. The factored invoice that wasn\'t paid' },
    { exercise: { type: 'choose', prompt: 'Crestline factored a $2,460 invoice under a recourse agreement. Ninety days later the broker still hasn\'t paid and won\'t answer. What usually happens?', options: [
      { text: 'The factor can charge the unpaid invoice back to Crestline', correct: true, why: 'Recourse means the carrier carries the risk of non-payment and may have to repay the advance.' },
      { text: 'The factor absorbs the loss, since it bought the invoice', correct: false, why: 'That describes non-recourse, and even then usually only for a customer that can\'t pay.' },
      { text: 'FMCSA pays Crestline from the broker\'s bond automatically', correct: false, why: 'A claim on a broker\'s bond has to be filed; nothing is paid automatically.' },
      { text: 'Crestline re-invoices the shipper, Harbor Foods, directly', correct: false, why: 'The shipper isn\'t Crestline\'s customer and has its own deal with the broker.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Northgate received the complete CFL-1047 packet on 09/20. Terms: Net 30 from receipt of a complete invoice. When is it due?', o: ['10/20, thirty calendar days after receipt', '10/30, thirty days after the end of September', '11/01, thirty business days after receipt', '10/18, thirty days after the delivery date'], a: 0, e: 'Net 30 counts calendar days from the date the terms name, here the receipt of the complete invoice: 09/20 + 30 days = 10/20. Counting from month-end, in business days, or from delivery uses a start the agreement doesn\'t name.' },
    { t: 'scenario', q: 'The receiver can\'t unload until tomorrow, so your driver waits overnight. The rate con says "Layover $250/day with broker approval." What do you need to bill it?', o: ['The broker\'s approval, plus the dates and reason', 'In and out times only, as for detention', 'A lumper receipt from the receiver\'s dock', 'Nothing more: the rate con already allows it'], a: 0, e: 'This rate con pays layover only with the broker\'s approval, so get it in writing, with the dates and the reason. Detention times alone don\'t prove an approved layover, a lumper receipt is for unloading, and "allowed with approval" still needs the approval.' }
  ],
  takeaways: ['An accessorial is paid when the terms, the notice and the proof all line up.', 'Detention starts at the time the rate con names, often the later of arrival and appointment.'],
  tips: ['Set a reminder at the end of free time on every stop that runs long.'],
  mistakes: ['Starting the detention clock at an early arrival.', 'Assuming non-recourse factoring covers a disputed load.']
});

/* ---------- Invoice Errors, Rejections and Building an Invoice ---------- */
deepen2('operations.m2.l5', {
  minutes: opsMin('operations.m2.l5', 6),
  body: [
    { h: 'Why a fix needs a note' },
    `The person who rejected an invoice sees dozens a day. A corrected invoice with no explanation looks like the same one sent again and can be rejected again, or flagged as a duplicate. A short note ("Corrected load # to NFB-448213 per rate con") lets them approve it in seconds.`,
    { h: 'Short pay: paid, but less' },
    `A **short pay** is a payment for less than the invoice total, often with no message. Before you argue, find out which line was cut and why: compare the payment with each line. Then send the proof for that line, or accept the cut if your own invoice was wrong.`,
    { table: { head: ['Amount missing', 'Most likely line', 'What to send'], rows: [
      ['$185', 'The lumper reimbursement', 'The lumper receipt'],
      ['$125', 'Detention', 'Signed in/out times and the notice email'],
      ['$200', 'Linehaul billed above the rate con', 'Nothing, if the rate con says less: correct the invoice']
    ] } },
    { h: 'Worked example: fixing a rejection' },
    { tabs: [
      { label: 'Resent unchanged', body: [
        { dialog: [['Carrier', 'Resending CFL-1046, please process.'], ['Broker AP', 'Same load number as before, NFB-448231. Still not in our system. Rejected again.']] }
      ] },
      { label: 'Fixed with a note', body: [
        { dialog: [['Carrier', 'CFL-1046 corrected: load # changed to NFB-448213 per your rate con, linehaul to $1,900, detention to 2.5 h ($125), lumper receipt attached. New total $2,460.'], ['Broker AP', 'Matches the rate con now. Approved.']] }
      ] }
    ] },
    { callout: { kind: 'tip', title: 'Common confusion: correct or reissue?', text: 'Follow your accounting process and the customer\'s rules. If you must issue a new invoice number, void the old one and say so in the note ("Replaces CFL-1046, voided"). Two open invoices for one load look like double billing.' } }
  ],
  practiceTitle: 'Fix it once',
  practice: [
    { h: '1. Work a rejection' },
    { exercise: { type: 'order', prompt: 'Put the steps for handling a rejected invoice in order.', items: ['Read the rejection reason exactly', 'Find the document or line it points to', 'Fix only that problem', 'Add a note saying what changed', 'Resubmit by the customer\'s required method', 'Log the rejection reason for your weekly review'] } },
    { h: '2. Find the short pay' },
    { exercise: { type: 'choose', prompt: 'Invoice CFL-1045 was $2,460 (linehaul $1,900, fuel $250, detention $125, lumper $185). Northgate paid $2,275 with no note. What do you check first?', options: [
      { text: 'Whether the lumper receipt was in the packet', correct: true, why: '$2,460 − $2,275 = $185, exactly the lumper line, so that line\'s proof is the first thing to check.' },
      { text: 'Whether the fuel surcharge matched the rate con', correct: false, why: 'The fuel line is $250, not $185. The missing amount points to the lumper.' },
      { text: 'Whether the detention times were on the BOL', correct: false, why: 'Detention is $125; the missing $185 doesn\'t match it.' },
      { text: 'Whether to send a second invoice for $185', correct: false, why: 'A second invoice looks like a duplicate. Find out why the line was cut first.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Your rejection log shows 9 of this month\'s 14 rejections say "POD unreadable." What is the best fix?', o: ['Drivers check each POD photo is readable at the dock', 'Resend each rejected invoice faster when it comes back', 'Switch those brokers from the portal to email', 'Ask brokers to accept unreadable PODs from you'], a: 0, e: 'A pattern in the log points to a process to fix at its source: the photo taken at the dock. Resending faster still loses days, changing the submission method doesn\'t make a photo readable, and customers need proof they can read.' },
    { t: 'scenario', q: 'You must reissue a corrected invoice under a new number, CFL-1052, for load NFB-448213. What else do you do?', o: ['Void CFL-1046 and note that CFL-1052 replaces it', 'Leave CFL-1046 open in case the new one is lost', 'Send CFL-1052 without a note, since it is new', 'Ask the broker to delete CFL-1046 from its system'], a: 0, e: 'Two open invoices for one load look like double billing and get held. Void the old one in your own system and say in the note which invoice the new one replaces. The broker can\'t clean up your records for you.' }
  ],
  takeaways: ['A correction without a note looks like the same invoice sent again.', 'On a short pay, find the missing line before you argue.'],
  tips: ['Match the missing amount to a line: it usually points straight at the missing proof.'],
  mistakes: ['Leaving the old invoice open after reissuing under a new number.']
});

/* ---------- Order Entry: From Tender to Load ---------- */
deepen2('operations.m5.l1', {
  minutes: opsMin('operations.m5.l1', 8),
  body: [
    { h: 'What a tender is' },
    `A **tender** is a customer's or broker's offer of a load: pickup and delivery, times, equipment, rate and rules. It arrives by email, through a portal, or by EDI (the X12 "204" load tender message, answered with a "990" accept or decline). The customer usually gives a deadline to accept. Once accepted, order entry turns it into a load in the TMS that dispatch and billing both work from.`,
    { h: 'Why one wrong field costs so much' },
    { ig: 'process', icon: 'alert', title: 'How one entry mistake travels', items: [
      { icon: 'file', t: 'Wrong appointment entered', d: '07:00 typed as 17:00' },
      { icon: 'route', t: 'Dispatch plans to it', d: 'Driver booked on another load first' },
      { icon: 'clock', t: 'Pickup missed', d: 'Shipper reworks or cancels the slot' },
      { icon: 'dollar', t: 'Costs land', d: 'Lost load, unhappy customer, wasted miles' }
    ], note: 'The cheapest place to fix a mistake is before you accept the tender.' },
    { h: 'Four numbers that look alike' },
    { table: { head: ['Number', 'Whose it is', 'What it is for'], rows: [
      ['Load number', 'The broker or customer', 'Identifies the shipment; copied exactly onto the invoice'],
      ['Pickup number', 'The shipper', 'The driver gives it at the gate or dock so the freight is released'],
      ['PO number', 'The buyer (often the receiver)', 'Purchase order the receiver checks the freight against'],
      ['BOL number', 'The shipper\'s shipping paper', 'Identifies the bill of lading for that shipment']
    ] } },
    { callout: { kind: 'warning', title: 'Common confusion: a temperature with no unit', text: 'A reefer set-point of "-18" means very different things: **-18 °C is about 0 °F**, while **-18 °F is about -28 °C**. Never guess the unit. Ask, and record it with the unit (for example "-10 °F continuous").' } },
    { h: 'Worked example: one question before accepting' },
    { tabs: [
      { label: 'Guessed', body: [
        { dialog: [['Order entry', '(types "-18" into the set-point field and accepts)'], ['Driver at shipper, next day', 'Trailer is at -18 °F. The shipper\'s paperwork says 0 °F for this ice cream.'], ['Shipper', 'That\'s colder than our spec. Fix the setting before we load.']] }
      ] },
      { label: 'Asked', body: [
        { dialog: [['Order entry', 'Load RL-30910 shows set-point -18 with no unit. Is that Celsius or Fahrenheit?'], ['Broker', 'Celsius. Their spec is 0 °F. I\'ll send a corrected tender.'], ['Order entry', 'Thanks. Accepting once the corrected tender arrives.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Enter it right',
  practice: [
    { h: '1. Pull the key fields from a tender' },
    { exercise: { type: 'extract', sourceLabel: 'Tender RL-30910 (Ridgeway Logistics, fictional)', source: 'Pickup: Joliet IL DC · Thu 07:00 Central · Pickup # 55120\nDelivery: Indianapolis IN store DC · Thu 13:00 Eastern · PO 4471-88\nEquipment: 53 ft reefer · 34 °F continuous\nRate: $1,180 all-in · Detention $50/h after 2 h free', fields: [
      { label: 'Pickup number', accept: ['55120'] },
      { label: 'Delivery PO number', accept: ['4471-88', '447188', '4471 88'] },
      { label: 'Time zone of the delivery appointment', accept: ['eastern', 'et', 'est', 'edt', 'eastern time'] }
    ] } },
    { h: '2. Which number is it?' },
    { exercise: { type: 'classify', prompt: 'Sort each description by the number it describes.', categories: ['Load number', 'Pickup number', 'PO number'], items: [
      { text: 'The broker\'s ID for the shipment, copied onto your invoice', answer: 'Load number', why: 'The load number identifies the shipment in the broker\'s system and must match on the invoice.' },
      { text: 'RL-30910, printed at the top of the rate confirmation', answer: 'Load number', why: 'The header of the rate con carries the broker\'s load number.' },
      { text: 'The number the guard asks for before letting the driver load', answer: 'Pickup number', why: 'The shipper releases freight against its pickup number; without it the driver may wait at the gate.' },
      { text: '"Release # 55120 required at the shipping office"', answer: 'Pickup number', why: 'A release number at the shipper is a pickup number by another name.' },
      { text: 'The buyer\'s order number the receiver checks the pallets against', answer: 'PO number', why: 'A purchase order is the buyer\'s order; the receiver matches the delivery to it.' },
      { text: 'Receiver\'s rule: "No PO on the paperwork, no unload"', answer: 'PO number', why: 'Receivers often refuse freight they can\'t match to a purchase order.' }
    ] } },
    { h: '3. Will it make the appointment?' },
    { exercise: { type: 'choose', prompt: 'Load RL-30910 leaves the Joliet DC at 09:00 Central. The run to Indianapolis takes about 3.5 hours. The delivery appointment is 13:00 Eastern. What do you tell dispatch?', options: [
      { text: 'It arrives about 13:30 Eastern, 30 minutes late: ask for a later slot now', correct: true, why: '09:00 Central + 3.5 h = 12:30 Central, which is 13:30 Eastern. Asking now gives the receiver time to move it.' },
      { text: 'It arrives about 12:30, half an hour early', correct: false, why: 'That forgets the clocks: Indianapolis is an hour ahead of Joliet.' },
      { text: 'It arrives right on 13:00', correct: false, why: 'Neither clock gives 13:00: it is 12:30 Central, 13:30 Eastern.' },
      { text: 'It arrives about 11:30 Eastern, with time to spare', correct: false, why: 'That subtracts the hour instead of adding it. Eastern is ahead of Central.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A tender for frozen desserts lists the reefer set-point as "-18" with no unit. What do you do before accepting?', o: ['Ask the broker to confirm the unit, in writing', 'Enter -18 °F, since US loads use Fahrenheit', 'Enter -18 °C and let the driver convert it', 'Enter -18 and let the shipper set the unit'], a: 0, e: '-18 °C is about 0 °F, while -18 °F is about -28 °C, so the unit changes the load completely. Ask, and record the answer with its unit. Assuming Fahrenheit, passing the conversion to the driver, or leaving it to the shipper all risk a trailer at the wrong temperature.' },
    { t: 'scenario', q: 'A tender arrived at 09:05: "Accept by 10:00." At 09:50 you see that the delivery window is missing. What do you do?', o: ['Ask for the window now; accept once it\'s in writing', 'Accept it now and fill in a typical window, 08:00 to 16:00', 'Accept it and leave the window blank for dispatch to decide', 'Let the deadline pass, since the tender was incomplete'], a: 0, e: 'Ask before you accept: a two-minute question is cheaper than a missed delivery, and most brokers answer quickly near a deadline. A guessed window or a blank passes the problem to dispatch, and letting the tender lapse loses a load one question could save.' }
  ],
  takeaways: ['A tender is an offer; read it fully before you accept.', 'Load, pickup, PO and BOL numbers each have a different job.'],
  tips: ['Write every reefer temperature with its unit.'],
  mistakes: ['Guessing the unit of a temperature.', 'Mixing up the pickup number and the load number.']
});

/* ---------- Customer Updates and Exceptions ---------- */
deepen2('operations.m5.l2', {
  minutes: opsMin('operations.m5.l2', 8),
  body: [
    { h: 'Why early beats perfect' },
    `A receiver plans dock doors and unloading crews hours ahead. Told at 10:40 that a truck will be two hours late, they can move the slot. Told at 14:05, they may have to send the truck to the back of the line or to tomorrow. An early update with an honest estimate is worth more than a perfect one that comes too late to use.`,
    { h: 'Facts, not guesses' },
    `Share what you know and where it came from ("the driver reports a tire failure"). Leave out what you are guessing at ("probably the brakes again"), blame ("the shipper's fault"), and anything only someone else can decide (refunds, claims, exact repair times). A guess said to a customer becomes a promise.`,
    { h: 'Keep the update you promised' },
    `If you said "next update by 12:30", send one at 12:30 even if nothing changed: "No change yet: road service still on site, delivery ETA still 16:30, next update 13:30." Silence after a promised update feels like bad news.`,
    { h: 'Worked example: the phone call' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Customer', 'Where\'s my Joliet delivery?'], ['You', 'Oh, the truck broke down, I think. Maybe the brakes. Should be there this afternoon sometime.'], ['Customer', 'Sometime? I have a crew waiting at 14:00.']] }
      ] },
      { label: 'Good', body: [
        { dialog: [['You (10:30, before they ask)', 'Calling about load 61022 to Joliet. Our truck had a tire failure near Peoria at 10:15. The driver is safe and road service is on site, finishing around 12:00.'], ['You', 'That moves delivery from 14:00 to about 16:30. Can your dock take us at 16:30, or should we book tomorrow at 06:00?'], ['Customer', '16:30 works. I\'ll move the crew.'], ['You', 'Thanks. I\'ll update you by 12:30 either way.']] }
      ] }
    ] },
    { tiles: [
      { icon: 'check-circle', title: 'Share', text: 'What happened, when, the new ETA, what you are doing, the next update time.' },
      { icon: 'x-circle', title: 'Leave out', text: 'Guesses about the cause, blame, other customers\' details.' },
      { icon: 'users', title: 'Pass on', text: 'Refunds, claims, rate questions: to the person who owns them, with a time you\'ll reply.' }
    ] }
  ],
  practiceTitle: 'Say it well',
  practice: [
    { h: '1. Share, leave out or pass on?' },
    { exercise: { type: 'classify', prompt: 'You are updating a customer about a late load. Sort each item.', categories: ['Share it', 'Leave it out', 'Pass it to the owner'], items: [
      { text: 'The truck had a tire failure at 10:15; the driver is safe', answer: 'Share it', why: 'A plain fact the driver reported, which explains the delay without guessing.' },
      { text: 'New delivery ETA 16:30 instead of 14:00', answer: 'Share it', why: 'The impact is what the customer needs most to replan the dock.' },
      { text: '"It\'s probably the brakes again, that truck is always in the shop"', answer: 'Leave it out', why: 'A guess about the cause, and a remark that damages trust in the fleet.' },
      { text: '"The shipper loaded us late, it\'s their fault"', answer: 'Leave it out', why: 'Blame doesn\'t help the customer plan; give the facts and the new time.' },
      { text: 'The customer asks for a credit for the delay', answer: 'Pass it to the owner', why: 'Credits and refunds belong to the account manager or billing, not to you.' },
      { text: 'The customer reports two damaged cartons from last week', answer: 'Pass it to the owner', why: 'Damage goes to claims, following company procedure.' }
    ] } },
    { h: '2. Build the message' },
    { exercise: { type: 'order', prompt: 'Put the parts of an exception message in order.', items: ['What happened, in one sentence', 'The impact: the new ETA', 'The plan: what you are doing', 'What you need from the customer, if anything', 'When the next update will come'] } },
    { h: '3. Nothing new at update time' },
    { exercise: { type: 'choose', prompt: 'You promised the customer an update by 12:30. At 12:25 the shop still has no repair time. What do you send?', options: [
      { text: '"No repair time yet; road service still working. ETA unchanged at 16:30 for now. Next update 13:30."', correct: true, why: 'Keeps the promise, says plainly what is unknown, and sets the next time.' },
      { text: 'Nothing until the shop gives you a time', correct: false, why: 'Silence after a promised update makes the customer assume the worst and call you.' },
      { text: '"Should be fixed soon, don\'t worry."', correct: false, why: '"Soon" is a guess with no time; the customer can\'t plan around it.' },
      { text: '"Delivery will be 16:30, guaranteed."', correct: false, why: 'You don\'t control the repair time, so you can\'t guarantee the delivery.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'The customer asks what broke on the truck carrying load 61022. The driver reported a blown tire; the shop hasn\'t looked at anything else. What do you say?', o: ['"The driver reports a tire failure; road service is on it"', '"It\'s the tire, and maybe the brakes too, we\'ll see"', '"I can\'t share any details about our equipment, sorry"', '"Probably the brakes; that tractor has had issues lately"'], a: 0, e: 'Share the fact and its source, and leave guesses out. Adding a possible brake problem or blaming the tractor\'s history are guesses that become promises or worries, and refusing to say anything leaves the customer with nothing to plan around.' },
    { t: 'scenario', q: 'At 11:50 road service says the repair will take until 15:00 instead of 12:00. You promised the customer an update by 12:30. When do you call?', o: ['Now, with the new ETA, rather than at 12:30', 'At 12:30, the time you promised to call them', 'At 15:00, once the repair is actually finished', 'After dispatch confirms a new delivery slot'], a: 0, e: 'The promised time is the latest you call, not the earliest. Real news that changes the ETA goes out at once, so the receiver has more time to replan. Waiting for the repair or for a new slot throws that time away; dispatch can work on the slot while you warn the customer.' }
  ],
  takeaways: ['An early honest estimate beats a late perfect one.', 'Share facts and their source; leave guesses and blame out.'],
  tips: ['Send the promised update on time even when the news is "no change".'],
  mistakes: ['Guessing at the cause of a breakdown to a customer.']
});

/* ---------- Who Owns What ---------- */
deepen2('operations.m6.l1', {
  minutes: opsMin('operations.m6.l1', 8),
  body: [
    { h: 'Why handoffs are where work gets lost' },
    `Inside one team, people see each other's work. Between teams, a problem only moves if someone passes it on and someone else picks it up. The detention in this lesson's example wasn't lost because anyone was careless: dispatch thought billing would see it, and billing never knew. Every handoff needs a sender who makes it complete and a receiver who confirms they have it.`,
    { h: 'One owner, others informed' },
    `For each issue there is **one owner**: the team that decides and acts. Other teams may need to be **informed**. A breakdown is owned by maintenance (the repair) and dispatch (the load); customer service is informed so it can update the customer, and billing is informed if a tow or repower becomes a charge. When you are unsure who owns something, the escalation matrix or your trainer is the answer, not a guess.`,
    { table: { head: ['Situation', 'Owner', 'Informed'], rows: [
      ['Brake warning lamp on a loaded truck', 'Maintenance (repair), dispatch (load)', 'Customer service, if the delivery moves'],
      ['Customer moves the delivery appointment', 'Dispatch (driver\'s plan)', 'Customer service, billing if a fee applies'],
      ['Driver asks whether dock time counts toward hours', 'Safety or compliance', 'Dispatch, for planning'],
      ['Cargo missing from a trailer overnight', 'Security, plus police', 'Dispatch, customer service, claims'],
      ['Lumper paid at the receiver', 'Billing (reimbursement)', 'Dispatch, which collects the receipt']
    ] } },
    { callout: { kind: 'info', title: 'Common confusion: telling is not handing off', text: 'Sending a message isn\'t the same as handing off. Until the owner confirms they have it, it is still yours. At the end of a shift, an unconfirmed handoff goes to the after-hours desk, not into an inbox nobody reads until morning.' } },
    { h: 'Worked example: the 16:50 brake lamp' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['You (16:50, email)', 'FYI T-118 has a brake light on.']] },
        { ul: ['No reply: maintenance left at 17:00 without reading it.', 'The truck kept rolling until a roadside inspection found the problem at 21:00.'] }
      ] },
      { label: 'Good', body: [
        { dialog: [['You (16:50, phone)', 'Maintenance, T-118 has an ABS lamp on, loaded, I-55 northbound near mile 210. Driver says brakes feel normal. Delivery is 07:00 tomorrow. Can you decide tonight whether it rolls?'], ['Maintenance', 'Got it. Tell the driver to stop at the next safe place; I\'ll call them in five minutes.'], ['You', 'Thanks. I\'ve noted it on the load and told dispatch.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Hand it off',
  practice: [
    { h: '1. Who owns it?' },
    { exercise: { type: 'classify', prompt: 'Which team owns each issue first?', categories: ['Dispatch', 'Maintenance', 'Billing', 'Security'], items: [
      { text: 'Receiver can\'t take the load until tomorrow morning', answer: 'Dispatch', why: 'The driver\'s plan and the delivery time change, which is dispatch\'s to replan.' },
      { text: 'Driver reports a reefer unit alarm on a loaded trailer', answer: 'Maintenance', why: 'Equipment faults and repairs belong to maintenance; dispatch is told because the load is at risk.' },
      { text: 'Broker short-paid an invoice by $185', answer: 'Billing', why: 'Payments and invoice disputes are billing\'s; they need the missing line\'s proof.' },
      { text: 'Driver finds the trailer seal number doesn\'t match the BOL', answer: 'Security', why: 'A seal mismatch can mean tampering or theft, which security handles under company procedure.' },
      { text: 'Driver says a stranger at the truck stop asked about the load', answer: 'Security', why: 'Questions about a load from unknown people are a theft warning sign for security.' },
      { text: 'Tow bill arrives for last week\'s breakdown on a brokered load', answer: 'Billing', why: 'Billing decides whether the cost is recoverable and invoices or records it.' }
    ] } },
    { h: '2. Which handoff is complete?' },
    { exercise: { type: 'choose', prompt: 'Which message to billing is a complete handoff?', options: [
      { text: '"Load 61022: driver waited 4 h at receiver (in 08:00, out 12:00, signed BOL attached). Rate con allows detention after 2 h. Please bill 2 h. Ask me if anything is missing."', correct: true, why: 'What, which load, what was done (times, signature) and what is needed, with the proof.' },
      { text: '"FYI, 61022 waited a long time today."', correct: false, why: 'No times, no proof and no request: billing has to chase every detail.' },
      { text: '"Detention on 61022, see the driver."', correct: false, why: 'Sends billing to find the facts instead of giving them.' },
      { text: '"Please bill detention on today\'s loads."', correct: false, why: 'Which loads, how long, with what proof? Billing can\'t act on it.' }
    ] } },
    { h: '3. The steps of a handoff' },
    { exercise: { type: 'order', prompt: 'Put the steps of a handoff in order.', items: ['Find the owner in the escalation matrix', 'Send what, which, done and needed', 'Get the owner\'s confirmation', 'Note the handoff on the load record'] } }
  ],
  checks: [
    { t: 'scenario', q: 'At 16:50 you emailed maintenance about T-118\'s brake lamp. No reply, and the office closes at 17:00. What do you do?', o: ['Phone the after-hours desk and confirm they have it', 'Wait for maintenance to read the email tomorrow', 'Tell the driver to decide whether the truck is safe', 'Forward the email to every manager on the list'], a: 0, e: 'An unconfirmed handoff is still yours. When the office closes, the after-hours desk owns repairs, so call and get a confirmation. Waiting until morning leaves a loaded truck rolling with a brake lamp, the driver shouldn\'t be left alone with the decision, and a mass forward usually means nobody owns it.' },
    { t: 'scenario', q: 'Dispatch knows a driver waited 4 hours at a receiver. Whose job is it to get the times and signature to billing?', o: ['Dispatch, with a complete handoff to billing', 'Billing, by checking every load each night', 'The driver, by calling billing after the stop', 'The broker, by adding detention to its payment'], a: 0, e: 'The team that knows passes it on: dispatch sends billing the times, the signed paperwork and the request. Billing can\'t know what nobody told it, drivers shouldn\'t be routing billing work while driving, and the broker pays only what is invoiced.' }
  ],
  takeaways: ['Every issue has one owner; others are informed.', 'A handoff isn\'t done until the owner confirms it.'],
  tips: ['Phone for anything urgent near the end of a shift; email can wait overnight unread.'],
  mistakes: ['Leaving an urgent handoff in an email at 16:50.']
});

/* ---------- Reading the Daily Operations Reports ---------- */
deepen2('operations.m6.l2', {
  minutes: opsMin('operations.m6.l2', 8),
  body: [
    { h: 'Why the first hour decides the day' },
    `A late load found at 07:30 can still be saved: there is time to call the receiver, move an appointment or send a relay. Found at 13:30, the same load has already missed. Reading the reports first, before the inbox, is how a team works on tomorrow's problems while they are still small.`,
    { h: 'Reading one at-risk line' },
    { table: { head: ['Column', 'Example', 'What it tells you'], rows: [
      ['Load and unit', '70415 · T-512', 'What to look up and who to call'],
      ['Appointment', '14:00', 'The promise'],
      ['ETA', '15:40', '100 minutes after the appointment: late'],
      ['Last update', '4 hours ago', 'The ETA may be older than it looks'],
      ['Action', 'Dispatch: confirm ETA by 09:30 · CS: call receiver by 10:00', 'Owners and times, written down']
    ] } },
    { h: 'Which line first?' },
    `Use the same order as the dispatch desk: **safety**, then **legal limits**, then **service** (loads about to miss), then **cost** (detention, empty trucks), then **paperwork** (unbilled loads). A load at risk today comes before an uncovered load for tomorrow; both come before last week's unbilled loads, which still get worked the same day.`,
    { callout: { kind: 'info', title: 'Common confusions', text: '**At risk vs uncovered**: an at-risk load has a truck but may be late; an uncovered load has no truck at all. **Delivered, not billed vs unpaid**: the first is an invoice that was never sent (your problem); the second is an invoice the customer hasn\'t paid yet (a follow-up once it is past due).' } },
    { h: 'Worked example: the morning huddle' },
    { tabs: [
      { label: 'Reading aloud', body: [
        { dialog: [['Lead', 'At-risk report: 70415 is showing late, 61022 is late too. Uncovered: three for tomorrow. Six delivered not billed.'], ['Team', '(nods)'], ['Lead', 'Okay, let\'s get to it.']] },
        { ul: ['Everyone heard the problems; nobody owns one.'] }
      ] },
      { label: 'Owners and times', body: [
        { dialog: [['Lead', '70415: ETA 15:40 for a 14:00, last update 4 hours ago. Priya, confirm with the driver by 09:30. Ken, call the receiver by 10:00 for a later slot.'], ['Lead', 'Three uncovered for tomorrow: Ana, a truck on each by noon.'], ['Lead', 'Six unbilled, four missing BOLs: Ken, driver photos by 11:00.'], ['Priya', 'On it. I\'ll post the real ETA in the channel.']] },
        { ul: ['Each line: one owner, one action, one time.'] }
      ] }
    ] }
  ],
  practiceTitle: 'Work the reports',
  practice: [
    { h: '1. Which report shows it?' },
    { exercise: { type: 'classify', prompt: 'Which daily report would show each line?', categories: ['At risk', 'Uncovered', 'Out of service', 'Delivered, not billed'], items: [
      { text: 'Load 70415: ETA 15:40, appointment 14:00', answer: 'At risk', why: 'A moving load whose ETA is past its appointment is an at-risk line.' },
      { text: 'Load 61022: no update for 6 hours, still in transit', answer: 'At risk', why: 'A load that has gone quiet may be late even if the old ETA looks fine.' },
      { text: 'Tomorrow 06:00 pickup in Dallas, no truck assigned', answer: 'Uncovered', why: 'An order with no truck yet is uncovered.' },
      { text: 'Trailer 6620 in the shop, needed for Thursday\'s load', answer: 'Out of service', why: 'Units in the shop that planned loads depend on are on the out-of-service report.' },
      { text: 'Load 59870 delivered 3 days ago, no invoice, POD missing', answer: 'Delivered, not billed', why: 'Delivered loads without an invoice, often waiting for documents, sit on this report.' },
      { text: 'Load 59902 delivered yesterday, lumper receipt not yet received', answer: 'Delivered, not billed', why: 'The invoice waits for the missing receipt, so the load sits unbilled.' }
    ] } },
    { h: '2. Read the line' },
    { exercise: { type: 'extract', sourceLabel: 'At-risk report, 07:30', source: 'Load 70415 · T-512 · Appointment 14:00 · ETA 15:40 · Last update 03:30', fields: [
      { label: 'Minutes late against the appointment', accept: ['100', '100 min', '1 h 40', '1h40'] },
      { label: 'Hours since the last update', accept: ['4', '4 h', '4 hours'] },
      { label: 'Team that confirms the real ETA with the driver', accept: ['dispatch', 'dispatcher', 'the dispatcher'] }
    ] } },
    { h: '3. Which line first?' },
    { exercise: { type: 'order', prompt: 'Four lines on the 07:30 reports. Put them in the order you work them.', items: ['Driver on load 61044 reported smoke from the brakes, no update since', 'Load 70415 will miss today\'s 14:00 appointment', 'Tomorrow\'s 06:00 Dallas pickup has no truck', 'Load 59870 delivered 3 days ago, still not billed'] } }
  ],
  checks: [
    { t: 'scenario', q: 'At 07:30 the reports show: load 70415 late for today\'s 14:00, two uncovered pickups for tomorrow, and six loads delivered but unbilled. Which do you work first?', o: ['Load 70415, while the receiver can still move the slot', 'The uncovered pickups, because they have no truck at all', 'The six unbilled loads, because they hold up the money', 'Whichever line appears first on the printed report'], a: 0, e: 'Service at risk today comes before tomorrow\'s coverage and before paperwork: there is still time to call the receiver and move the slot. Tomorrow\'s pickups and the unbilled loads still get owners the same morning, and report order doesn\'t set priority.' },
    { t: 'scenario', q: 'In the huddle the lead says: "70415 is late, someone should look at it." What is missing?', o: ['A named owner and a time for the action', 'The load\'s rate and the customer\'s name', 'A printed copy of the at-risk report', 'The driver\'s home terminal and phone'], a: 0, e: 'A report line turns into action only when one person owns it by a set time. "Someone" means nobody. The rate, a printout or the driver\'s details don\'t make anything happen on their own.' }
  ],
  takeaways: ['Read the reports before the inbox, while problems are still small.', 'At risk means a truck that may be late; uncovered means no truck yet.'],
  tips: ['Write each action as "who does what by when" in the team channel.'],
  mistakes: ['Saying "someone should look at it" instead of naming an owner.']
});

/* ===========================================================================
   DEPTH: Dispatch Beginner (dispatch.m3.l2 was deepened in 03zzz9z)
   =========================================================================== */

/* ---------- A Day on the Dispatch Desk ---------- */
deepen2('dispatch.m1.l1', {
  minutes: opsMin('dispatch.m1.l1', 8),
  body: [
    { h: 'Why order matters more than speed' },
    `On a busy morning a dispatcher may have twenty things waiting: texts, emails, calls and alerts. Working them in the order they arrived means a paperwork question can sit in front of a driver stranded on a shoulder. Sorting first, then working, is what keeps drivers safe and promises kept.`,
    { h: 'Sort what just landed' },
    { table: { head: ['Ask', 'If yes, it is', 'Example'], rows: [
      ['Is anyone in danger right now?', '1. Safety', 'Crash, smoke, a driver on a narrow shoulder, a driver who feels unwell'],
      ['Will a legal limit be broken?', '2. Legal limits', 'A driver about to run out of hours, an overweight scale ticket'],
      ['Will a promise to a customer be missed?', '3. Service', 'A load that will miss its appointment'],
      ['Is money being lost?', '4. Cost', 'Detention building, a truck sitting empty'],
      ['None of the above', '5. Paperwork', 'A missing POD from yesterday, a rate con to file']
    ] } },
    { callout: { kind: 'info', title: 'Common confusion: urgent or just loud?', text: 'The angriest caller isn\'t automatically the top priority. A broker shouting about a late load is service; a quiet text saying "brakes smoking, I pulled over" is safety. Answer the broker politely with a time you will call back, and deal with the driver first.' } },
    { h: 'Worked example: the shift handover' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Day dispatcher', 'Pretty quiet. T-410 might be tight tomorrow. Have a good night.'], ['Night dispatcher (02:00, to the broker)', 'Sorry, I don\'t know anything about a new delivery time for T-410.']] },
        { ul: ['The broker had been asked for a later slot, but nobody wrote it down.'] }
      ] },
      { label: 'Good', body: [
        { dialog: [['Day dispatcher', 'T-410, load 61500: the driver runs out of hours 30 miles before tomorrow\'s 07:00 delivery. I asked Northgate at 16:30 for 09:00; no answer yet. Email is on the load.'], ['Night dispatcher', 'So I chase Northgate if nothing by 20:00?'], ['Day dispatcher', 'Yes. If they say no, the 10:00 relay option is in the note too.'], ['Night dispatcher (02:00, to the broker)', 'Yes, we asked for 09:00 at 16:30. Here\'s the email.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Sort the desk',
  practice: [
    { h: '1. Sort by priority' },
    { exercise: { type: 'classify', prompt: 'Which priority level is each item?', categories: ['Safety', 'Legal limits', 'Service', 'Cost', 'Paperwork'], items: [
      { text: 'Driver texts: "hit a deer, I\'m okay, stopped on the shoulder"', answer: 'Safety', why: 'A damaged truck on a shoulder is a danger to the driver and to traffic; check safety first.' },
      { text: 'Driver has 25 minutes of driving left and is 45 minutes from parking', answer: 'Legal limits', why: 'The hours limit will be broken unless you replan now, for example with closer parking.' },
      { text: 'Scale ticket shows the drive tandem at 35,200 lb', answer: 'Legal limits', why: 'An axle group over 34,000 lb is a legal problem to fix before the truck leaves.' },
      { text: 'Load 61080 will arrive 90 minutes after its appointment', answer: 'Service', why: 'A promise to a customer is about to be missed; call the receiver early.' },
      { text: 'Truck has waited 3 hours at a shipper with 2 hours free', answer: 'Cost', why: 'Detention is building; notice to the broker protects the money.' },
      { text: 'Rate con for yesterday\'s load isn\'t filed in the TMS', answer: 'Paperwork', why: 'It matters for billing but can wait an hour behind the others.' }
    ] } },
    { h: '2. What goes in the handover?' },
    { exercise: { type: 'multi', prompt: 'Your shift ends in 15 minutes. What goes in the handover note? Select all that apply.', options: [
      { text: 'Loads with open problems and what was already done', correct: true, why: 'The next shift needs to know what is broken and what you already tried.' },
      { text: 'Promises made: to whom, what, and by when', correct: true, why: 'A promise nobody wrote down gets broken by the next shift.' },
      { text: 'Drivers who are short on hours tomorrow', correct: true, why: 'Hours limits shape tomorrow\'s plan; the next shift must not book over them.' },
      { text: 'Customer agreements attached to the load record', correct: true, why: 'An attached email ends an argument in seconds, as in the lesson\'s example.' },
      { text: 'Every load that ran fine today, in detail', correct: false, why: 'Loads with no open issue add noise; the next shift reads the board for those.' },
      { text: 'Your opinion of a difficult broker', correct: false, why: 'Stick to facts and actions; opinions don\'t help the next shift act.' }
    ] } },
    { h: '3. Two calls at once' },
    { exercise: { type: 'choose', prompt: '10:05. A broker is on the phone, upset that load 61080 is late. A text arrives from another driver: "brakes smoking, pulled over." What do you do?', options: [
      { text: 'Tell the broker you\'ll call back by 10:20, then check on the driver', correct: true, why: 'Safety comes first; a short, polite promise keeps the broker\'s call from being lost.' },
      { text: 'Finish the broker call first, since they were first', correct: false, why: 'Arrival order doesn\'t set priority. Smoking brakes are a safety problem now.' },
      { text: 'Text the driver "ok" and keep talking to the broker', correct: false, why: 'An "ok" doesn\'t check the driver is safe or get maintenance involved.' },
      { text: 'Hang up on the broker without a word', correct: false, why: 'You can put service second without damaging the relationship: give a callback time.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: '09:40: a broker calls, upset that load 61080 is late. At the same moment a driver texts: "Hit a deer. I\'m okay, truck damaged, on the shoulder." Which first?', o: ['The driver: check they and the scene are safe', 'The broker: they called first and are upset', 'The broker: the late load is costing money now', 'Both by text, so neither has to wait for you'], a: 0, e: 'Safety comes before service: a damaged truck on a shoulder puts the driver and traffic at risk, so check hazards, triangles and injuries first. The broker gets a callback time. Who called first doesn\'t set priority, and a text to both does neither job properly.' },
    { t: 'scenario', q: 'Your shift ends at 18:00. You asked a broker at 16:30 to move T-410\'s 07:00 delivery to 09:00 and have no answer yet. What goes in the handover?', o: ['The request, its time, and when to chase it', 'A note that T-410 might be late tomorrow', 'Nothing until the broker gives an answer', 'The broker\'s phone number to call in the morning'], a: 0, e: 'The next shift needs the open request, when it was made and when to follow up, so they can answer the broker and act if it is refused. "Might be late" or a phone number leaves them guessing, and waiting for the answer means the night shift never hears about it.' }
  ],
  takeaways: ['Sort before you work: safety, legal limits, service, cost, paperwork.', 'The loudest call isn\'t always the most urgent.'],
  tips: ['Give a waiting caller a callback time instead of making them hold.'],
  mistakes: ['Handing over "might be late" without the request already made and the next step.']
});

/* ---------- Reading a Rate Confirmation and Load Tender ---------- */
deepen2('dispatch.m1.l2', {
  minutes: opsMin('dispatch.m1.l2', 8),
  body: [
    { h: 'Why the rate con is the contract' },
    `Once a carrier accepts a rate confirmation, it is the agreement for that load. If the truck waits, the rate con says whether detention is paid. If a stop is added, the rate con says whether it is paid. Anything agreed by phone but missing from the paper is hard to bill and hard to defend later.`,
    { h: 'A rate con, section by section' },
    { ig: 'card', icon: 'file', title: 'Sample rate confirmation (fictional)', form: 'Rate confirmation · NFB-452010', rows: [
      ['Broker', 'Northgate Freight Brokerage · MC 000000 (fictional)'],
      ['Pickup', 'Garden Row Foods, Fresno CA · Tue 08:00 appt · PU# 88102'],
      ['Delivery', 'Sunvale Market DC, Phoenix AZ · Wed 14:00 appt · PO 3391'],
      ['Equipment', '53 ft reefer · 34 °F continuous · 2 load bars'],
      ['Commodity / weight', 'Packaged produce · 38,500 lb · not hazmat'],
      ['Rate', 'Linehaul $2,050 + fuel $250 = $2,300 total'],
      ['Accessorials', 'Detention $50/h after 2 h free (notify before free time ends) · Lumper with receipt · TONU $150'],
      ['Special terms', 'Tracking app required · Net 30 with signed POD']
    ], note: 'Every rate con looks different. Find each section on the ones your brokers send.' },
    { callout: { kind: 'info', title: 'Common confusion: all-in or linehaul plus fuel?', text: 'An **all-in** rate includes fuel. If you agreed "$2,300 all-in" and the rate con shows "linehaul $2,050 + fuel $250", it matches: the total is the same. If it shows "linehaul $2,300 + fuel $250", the broker is paying more than agreed and the rate con, not your memory, is what will be paid. Compare totals, then lines.' } },
    { h: 'Worked example: getting the correction' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Dispatcher', '(signs the rate con without reading the accessorials)'], ['Dispatcher, next day', 'We waited 4 hours at the receiver. We agreed detention on the phone.'], ['Broker', 'Your signed rate con has no detention terms. We can\'t pay it.']] }
      ] },
      { label: 'Good', body: [
        { dialog: [['Dispatcher', 'Rate con NFB-452010 is missing the detention terms we agreed: $50 an hour after 2 free hours. Can you send a corrected one before pickup?'], ['Broker', 'My mistake. Revised copy in five minutes.'], ['Dispatcher', 'Thanks. I\'ll sign the revised one and save it to the load.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Read the rate con',
  practice: [
    { h: '1. Pull the key terms' },
    { exercise: { type: 'extract', sourceLabel: 'Rate con NFB-452010 (above)', source: 'Pickup: Garden Row Foods, Fresno CA · Tue 08:00 · PU# 88102\nEquipment: 53 ft reefer · 34 °F continuous\nRate: linehaul $2,050 + fuel $250\nDetention: $50/h after 2 h free, notify before free time ends', fields: [
      { label: 'Total rate ($)', accept: ['2300', '2,300', '2300.00', '$2,300'] },
      { label: 'Pickup number', accept: ['88102'] },
      { label: 'Reefer setting (°F)', accept: ['34', '34f', '34 f', '34°f', '34 °f'] },
      { label: 'Free hours before detention', accept: ['2', '2 h', '2 hours'] }
    ] } },
    { h: '2. Fix, escalate or fine?' },
    { exercise: { type: 'classify', prompt: 'You compare a rate con with what you agreed. What do you do about each point?', categories: ['Ask the broker to fix it', 'Escalate to your manager', 'Fine as written'], items: [
      { text: 'The rate is $200 below what you agreed by phone', answer: 'Ask the broker to fix it', why: 'A difference from the agreed rate is corrected in writing before pickup.' },
      { text: 'The second stop you agreed is missing', answer: 'Ask the broker to fix it', why: 'Without the stop on paper, the extra work is hard to bill.' },
      { text: 'A $250 fine for any late arrival, never mentioned before', answer: 'Escalate to your manager', why: 'Fines and unusual liability terms are a manager\'s decision, not a dispatcher\'s.' },
      { text: 'The broker\'s MC number shows no active authority in FMCSA records', answer: 'Escalate to your manager', why: 'A broker you can\'t verify goes to your manager and security before anything is signed.' },
      { text: '"$2,050 linehaul + $250 fuel" against an agreed $2,300 all-in', answer: 'Fine as written', why: 'The total is the agreed $2,300; all-in simply includes the fuel.' },
      { text: 'Reefer 34 °F continuous, as agreed', answer: 'Fine as written', why: 'The setting matches the agreement, so there is nothing to change.' }
    ] } },
    { h: '3. Does the driver fit?' },
    { exercise: { type: 'choose', prompt: 'A rate con says "placarded hazmat, Class 3". The only free driver has a CDL without the hazmat (H) endorsement. What do you do?', options: [
      { text: 'Assign a driver with the H endorsement, or turn the load down', correct: true, why: 'A placarded hazmat load needs a driver whose CDL carries the hazmat endorsement.' },
      { text: 'Send the free driver; the shipper handles the hazmat paperwork', correct: false, why: 'The endorsement is the driver\'s qualification; the shipper\'s papers don\'t replace it.' },
      { text: 'Send the free driver if the trip is under 100 miles', correct: false, why: 'Trip length doesn\'t change the rule: a placarded load needs the endorsement.' },
      { text: 'Ask the broker to remove the placards', correct: false, why: 'Placards are required by the hazmat rules for the freight, not chosen by the broker.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'You agreed by phone: detention $50 an hour after 2 hours free. The rate con says $40 an hour after 3 hours free. Pickup is in 4 hours. What do you do?', o: ['Ask the broker for a corrected rate con before pickup', 'Sign it and bill $50 an hour if the truck waits', 'Sign it; detention rarely happens on this lane', 'Cross out the terms by hand and send the rate con back signed'], a: 0, e: 'The signed rate con is what will be paid, so get the agreed terms on it before pickup. Billing different terms later starts a dispute you will lose, "rarely" isn\'t a plan, and handwritten changes the broker never accepted don\'t bind anyone.' },
    { t: 'scenario', q: 'You agreed "$2,300 all-in." The rate con shows "Linehaul $2,050 · Fuel surcharge $250." Does it match?', o: ['Yes: $2,050 plus $250 is the agreed $2,300', 'No: the linehaul should be $2,300 by itself', 'No: an all-in rate can\'t show a fuel line', 'Yes, but fuel must be billed again on top'], a: 0, e: 'All-in means the total includes fuel, so splitting it into linehaul and fuel changes nothing: $2,050 + $250 = $2,300. Expecting $2,300 plus fuel, or billing fuel twice, asks for more than was agreed.' }
  ],
  takeaways: ['The signed rate con is the contract for that load.', 'All-in includes fuel: compare totals, then lines.'],
  tips: ['Read the accessorials section before signing, every time.'],
  mistakes: ['Signing a rate con without checking detention terms.']
});

/* ---------- Appointments and Check Calls ---------- */
deepen2('dispatch.m1.l3', {
  minutes: opsMin('dispatch.m1.l3', 8),
  body: [
    { h: 'Why the stop type changes your plan' },
    `A dock has a fixed number of doors and people. Miss a set appointment and the receiver may refuse the truck, charge a fee to rework it, or push it to the next day. Arrive late in a window and the truck may wait for hours behind others. Knowing the stop type before you plan the ETA is what decides when the driver must leave.`,
    { table: { head: ['Stop type', 'Plan the arrival', 'Watch for'], rows: [
      ['Appointment', 'Arrive a little before the set time to check in', 'A late arrival can be refused or moved to tomorrow'],
      ['Window', 'Aim for the early part of the window', 'Late in the window means a line and less time to fix problems'],
      ['FCFS', 'Arrive early in the open hours; ask the shipper when it is busiest', 'Close to closing time, the truck may not be served that day']
    ] } },
    { h: 'What a seal proves' },
    `A **seal** is a numbered tag, often plastic or a steel bolt, locked through the trailer door handles after loading. The number is written on the BOL. If the receiver finds the same seal, unbroken, the trailer wasn't opened on the way. That is why the seal number belongs on the "loaded" check call, and why a seal number that doesn't match is reported at once.`,
    { callout: { kind: 'info', title: 'Common confusion: a check call is more than a location', text: 'GPS can show where a truck is. Only the driver can tell you the piece count, the seal number, that the shipper loaded 3 hours late, or that a pallet looked damaged. A check call that only says "rolling" misses the facts that protect the carrier later.' } },
    { h: 'Worked example: the "loaded" call' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Driver', 'Loaded, rolling.'], ['Dispatcher', 'Great, thanks.']] },
        { ul: ['No count, no seal, no times. When the receiver reports 2 pallets short, the carrier has nothing to show.'] }
      ] },
      { label: 'Good', body: [
        { dialog: [['Driver', 'Loaded at Garden Row. Out at 11:10.'], ['Dispatcher', 'Thanks. Pallet count and seal number?'], ['Driver', '24 pallets, seal CB 0081774, both on the BOL. Shipper load and count.'], ['Dispatcher', 'Got it. You were in at 07:45, so I\'ll note the detention times too. ETA to Phoenix?'], ['Driver', 'Tomorrow about 13:00, after my break.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Plan the stop, run the call',
  practice: [
    { h: '1. What belongs on the loaded call?' },
    { exercise: { type: 'multi', prompt: 'The driver just finished loading. Which details do you record on the "loaded" check call? Select all that apply.', options: [
      { text: 'Piece or pallet count, matching the BOL', correct: true, why: 'Shows what was loaded, which matters if the receiver later reports a shortage.' },
      { text: 'Seal number, matching the BOL', correct: true, why: 'Proves the trailer stayed closed when the receiver finds the same seal intact.' },
      { text: 'In and out times at the shipper', correct: true, why: 'Support detention if loading ran past the free time.' },
      { text: 'Any damage or problem seen while loading', correct: true, why: 'A problem recorded at pickup isn\'t blamed on the trip.' },
      { text: 'The rate the broker is paying', correct: false, why: 'The driver doesn\'t need it, and it isn\'t a status fact.' },
      { text: 'The shipping clerk\'s home phone number', correct: false, why: 'Not needed and private; the shipper\'s office number is in the load record.' }
    ] } },
    { h: '2. Read the call log' },
    { exercise: { type: 'extract', sourceLabel: 'Check call log, load 61340', source: '05:30 Driver: departed truck stop, 210 miles to receiver.\n07:50 Driver: loaded leg on schedule. Seal 4471902 intact.\n08:20 Driver: traffic stopped I-40 eastbound, crash ahead. New ETA 11:30.\nAppointment at receiver: 10:00 (set appointment).', fields: [
      { label: 'Seal number', accept: ['4471902'] },
      { label: 'Minutes late against the appointment at the new ETA', accept: ['90', '90 min', '1 h 30', '1h30', '1.5 h'] },
      { label: 'Stop type at the receiver', accept: ['appointment', 'set appointment', 'appt'] }
    ] } },
    { h: '3. When should the truck arrive?' },
    { exercise: { type: 'choose', prompt: 'A shipper is FCFS, open 07:00–16:00, and the shipper says afternoons are busiest. Your driver can be there at 07:30 or at 14:30. Which do you plan?', options: [
      { text: '07:30, early in the open hours and before the busy time', correct: true, why: 'FCFS serves trucks in arrival order; early and off-peak means the shortest line.' },
      { text: '14:30, so the driver can sleep in', correct: false, why: 'Arriving at the busiest time risks a long wait and not being loaded before 16:00.' },
      { text: 'Either: FCFS means any time is the same', correct: false, why: 'Any time is allowed, but waits vary a lot with the time of day.' },
      { text: '15:45, just before closing, when the line is gone', correct: false, why: 'Too close to closing: the truck may not be loaded at all that day.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'At delivery, the receiver reads the seal as 4471920. The BOL and the loaded call both say 4471902. What do you do?', o: ['Have the driver note it on the BOL, photo it, and tell security', 'Assume the receiver misread it and deliver as normal', 'Have the driver cut the seal and check the load before saying anything', 'Change the number on the BOL to match the seal on the door'], a: 0, e: 'A seal that doesn\'t match the BOL can mean the trailer was opened, so it is recorded on the paperwork, photographed and reported to security under company procedure. Assuming a misread, cutting it first, or changing the BOL all destroy the evidence.' },
    { t: 'scenario', q: 'The broker requires a "loaded" call. Your driver finished loading two hours ago and you have heard nothing. What do you do?', o: ['Ask the driver to call when stopped, then tell the broker', 'Phone the driver now and keep calling until they answer', 'Tell the broker the truck is loaded and on schedule', 'Wait for the driver\'s next stop to get the details'], a: 0, e: 'Ask for the facts in a way the driver can answer safely, then pass them on. Calling again and again while the driver is moving is a distraction, telling the broker "on schedule" without facts is a guess, and waiting leaves the broker\'s required call missed.' }
  ],
  takeaways: ['The stop type decides when the driver should arrive.', 'Seal number and count on the loaded call protect the carrier.'],
  tips: ['Note each regular customer\'s busy hours in the customer record.'],
  mistakes: ['Accepting "loaded, rolling" with no count or seal.']
});

/* ---------- Tracking Loads and Updating ETAs ---------- */
deepen2('dispatch.m1.l4', {
  minutes: opsMin('dispatch.m1.l4', 8),
  body: [
    { h: 'Why a bad ETA does more harm than a late truck' },
    `A receiver plans labor around your ETA. Promise 17:00 when the truck can't arrive before the next morning, and the receiver keeps a crew waiting for nothing, the broker loses trust, and the next load from that broker may go to another carrier. A realistic ETA, given early, lets everyone plan.`,
    { h: 'Worked example: an ETA that needs a 10-hour break' },
    `A driver with a full day starts at 06:00 for an 820-mile delivery. Assume 50 mph on average.`,
    { table: { head: ['Time', 'What happens', 'Running total'], rows: [
      ['06:00–14:00', 'Drive 8 h (400 miles)', '8 h driving'],
      ['14:00–14:30', '30-minute break, with fuel', 'Break done'],
      ['14:30–17:30', 'Drive 3 h (150 miles)', '11 h driving: daily limit reached, 270 miles left'],
      ['17:30–03:30', '10 consecutive hours off duty', 'New day: 11 h driving and a new 14-hour window'],
      ['03:30–09:00', 'Drive about 5.4 h (270 miles)', '**ETA about 09:00** next day, before any delays']
    ] } },
    `Miles ÷ 60 would have said "about 14 hours, 20:00 tonight", eleven hours wrong. Tell the broker the morning ETA at 06:30, not when the truck stops at 17:30.`,
    { callout: { kind: 'info', title: 'Common confusions', text: '**How old is the ping?** A position from three hours ago could be 150 miles behind the truck, or the truck may have stopped. **ETA vs appointment**: the appointment is the receiver\'s slot; the ETA is your estimate. They are different numbers, and the gap between them is the risk. **Time zones**: give an ETA in the receiver\'s local time.' } },
    { h: 'Worked example: the broker asks for an ETA' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Broker', 'ETA on load 61340?'], ['Dispatcher', '(looks at the map) It\'s 120 miles out, so about two hours.'], ['Broker (3 hours later)', 'Receiver says nobody showed. Where is it?'], ['Dispatcher', 'The ping was three hours old. The driver had parked for a 10-hour break.']] }
      ] },
      { label: 'Good', body: [
        { dialog: [['Broker', 'ETA on load 61340?'], ['Dispatcher', 'The last ping is three hours old. I\'ll confirm with the driver and call you back by 15:30.'], ['Driver (when stopped)', 'I\'m on my 10-hour break; I can roll at 02:00.'], ['Dispatcher', 'Load 61340: driver on a required break, rolling at 02:00, ETA 05:00 tomorrow against your 08:00 appointment. Next update at 02:30.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Build the ETA',
  practice: [
    { h: '1. Work out the ETA' },
    { exercise: { type: 'extract', sourceLabel: 'Trip plan, T-720', source: 'Driver has a full day: 11 h of driving and a fresh 14-hour window.\nLeaves at 07:00. Trip: 600 miles. Average 50 mph.\nTake the 30-minute break after 8 hours of driving; ignore fuel stops.', fields: [
      { label: 'Total driving hours needed', accept: ['12', '12 h', '12 hours'] },
      { label: 'Miles left when the driver reaches the 11-hour limit', accept: ['50', '50 miles', '50 mi'] },
      { label: 'Arrival time next day after a 10-hour break (hh:mm)', accept: ['05:30', '5:30', '0530'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '600 ÷ 50 = 12 h of driving: more than 11. Drive 07:00–15:00 (400 miles), break 15:00–15:30, drive 15:30–18:30 (150 miles): 11 h, 550 miles, 50 left. 10 hours off: 18:30–04:30. Drive 1 h: arrive about 05:30.' }] },
    { h: '2. Where does the answer come from?' },
    { exercise: { type: 'classify', prompt: 'Which source answers each question best?', categories: ['GPS tracking', 'ELD hours', 'Ask the driver'], items: [
      { text: 'Where was the truck at its last ping?', answer: 'GPS tracking', why: 'Position is what tracking shows; check the time of the ping too.' },
      { text: 'Is the truck moving or parked right now?', answer: 'GPS tracking', why: 'Recent pings show speed and movement, as long as they are fresh.' },
      { text: 'How many driving hours are left today?', answer: 'ELD hours', why: 'The ELD records duty status and shows the hours available.' },
      { text: 'When does the driver\'s 14-hour window end?', answer: 'ELD hours', why: 'The ELD shows when the driver came on duty, which sets the window.' },
      { text: 'Is the receiver\'s line backed up?', answer: 'Ask the driver', why: 'Only someone at the dock can see the line; tracking can\'t.' },
      { text: 'Is the road icy enough to slow down?', answer: 'Ask the driver', why: 'The driver sees the conditions and decides about safety.' }
    ] } },
    { h: '3. Update the ETA' },
    { exercise: { type: 'order', prompt: 'A driver reports a 90-minute delay. Put your steps in order.', items: ['Confirm the delay and the driver\'s hours left', 'Work out the new ETA in the receiver\'s local time', 'Tell the broker or customer, with the next update time', 'Update the ETA in the TMS', 'Note who was told and when'] } }
  ],
  checks: [
    { t: 'scenario', q: 'T-720 leaves at 06:00 with a full day for an 820-mile delivery. At 50 mph, when is a realistic arrival?', o: ['About 09:00 the next day, after a 10-hour break', 'About 22:30 tonight, with breaks and a fuel stop', 'About 19:40 tonight, at 60 mph with no stops', 'About 16:00 tonight, if the driver skips the break'], a: 0, e: '820 ÷ 50 = 16.4 h of driving, more than the 11-hour limit, so a 10-hour break is needed: 11 h driving with a 30-minute break ends about 17:30, then 10 h off, then about 5.4 h more. Tonight\'s times all ignore the 11-hour limit, and skipping the break is never a plan.' },
    { t: 'scenario', q: 'The map shows T-301 parked 40 miles from the receiver. The ping is 10 minutes old. The broker asks if it can deliver by 16:00. It is 14:30. What do you check before answering?', o: ['The driver\'s hours left and the reason for stopping', 'Nothing more: 40 miles is under an hour away', 'The receiver\'s address on the rate confirmation', 'Whether the ping came from the truck or the trailer tracker'], a: 0, e: 'A fresh ping shows where the truck is, not whether it can go: the driver may be out of hours, on a required break, or dealing with a problem. 40 miles looks easy on a map, and the address and tracker source don\'t answer whether the driver can drive.' }
  ],
  takeaways: ['When the trip is longer than the hours left, the ETA includes a 10-hour break.', 'Check the age of every ping before you quote an ETA.'],
  tips: ['Give ETAs in the receiver\'s local time.'],
  mistakes: ['Quoting an ETA from an old ping.']
});

/* ---------- Working with Drivers ---------- */
deepen2('dispatch.m2.l1', {
  minutes: opsMin('dispatch.m2.l1', 8),
  body: [
    { h: 'Why trust is a safety system' },
    `A driver who trusts dispatch reports a soft brake pedal at 14:00, when it is a shop visit. A driver who expects pressure keeps quiet until the brakes fail. Drivers also leave dispatchers who push them, and every driver who quits takes a truck off the road until someone is hired and trained. How you talk to drivers decides what you hear from them.`,
    { h: 'Where the line is' },
    `**Coercion** under 49 CFR 390.5 and 390.6 means threatening a driver's job, loads or pay to make them break a safety rule, such as driving past their hours, while ill or fatigued, or in an unsafe truck. Separately, 49 CFR 392.3 says a carrier must not require or **permit** a driver to drive while too tired or ill to drive safely, even with no threat at all. Legal hours left don't make a tired driver fit to drive.`,
    { table: { head: ['Fine', 'Crosses the line'], rows: [
      ['"Customer needs it by 07:00. Can you make it legally?"', '"Make 07:00 or I give your loads to someone else."'],
      ['"If you need to stop, tell me and I\'ll move the appointment."', '"You\'ve got hours left, so you\'re not tired."'],
      ['"Truck safe to drive? If not, I\'ll call maintenance."', '"Just limp it there, we\'ll fix it after delivery."'],
      ['"Your hours are tight; let\'s plan a relay."', '"Log the loading as off duty and you\'ll make it."']
    ] } },
    { callout: { kind: 'info', title: 'Common confusion: "I wasn\'t threatening, just asking"', text: 'Words like "just this once" or "the customer will be really upset" still push a driver toward a choice they have already said is unsafe. Once a driver says stop, stop asking and start replanning.' } },
    { h: 'Worked example: the tired driver' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Driver (15:00)', 'I\'m wiped out after last night. I want to shut down.'], ['Dispatcher', 'You\'ve still got five hours. The broker will be furious.'], ['Driver', 'Fine. I\'ll try.']] },
        { ul: ['The driver gives in to pressure and keeps driving while fatigued.', 'Next time, they may not mention a problem at all.'] }
      ] },
      { label: 'Good', body: [
        { dialog: [['Driver (15:00)', 'I\'m wiped out after last night. I want to shut down.'], ['Dispatcher', 'Thanks for telling me. There\'s safe parking at exit 88, 12 miles ahead. Can you make that?'], ['Driver', 'Yes.'], ['Dispatcher', 'I\'ll move the delivery to tomorrow morning and text you the new time. Get some sleep.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Talk with drivers',
  practice: [
    { h: '1. Fine, coercion, or wrong timing?' },
    { exercise: { type: 'classify', prompt: 'Sort each message from dispatch to a driver.', categories: ['Fine to send', 'Coercion', 'Wrong timing or channel'], items: [
      { text: '"Delivery moved to 17:00, conf R-883. Can you make it?" (in the app)', answer: 'Fine to send', why: 'Complete, written, and asks the driver to confirm.' },
      { text: '"If you need to stop for weather, tell me and I\'ll handle the customer."', answer: 'Fine to send', why: 'Supports the driver\'s safety call and takes the customer pressure off them.' },
      { text: '"Push past your hours tonight or you lose this lane."', answer: 'Coercion', why: 'Threatening work to force an hours violation is coercion under 49 CFR 390.6.' },
      { text: '"Drive it in with the brake light on, or no loads next week."', answer: 'Coercion', why: 'A threat to make a driver run an unsafe truck is coercion.' },
      { text: 'A 10-minute call to read a new address while the truck is on the interstate', answer: 'Wrong timing or channel', why: 'Long calls while driving distract the driver; send it in writing to read when stopped.' },
      { text: 'Load changes sent only in a personal chat nobody else can see', answer: 'Wrong timing or channel', why: 'The next shift has no record of what the driver was told.' }
    ] } },
    { h: '2. When a driver says stop' },
    { exercise: { type: 'order', prompt: 'A driver says they are too tired to continue. Put your steps in order.', items: ['Thank them and accept the decision', 'Help find safe parking nearby', 'Replan the delivery and tell the broker or customer', 'Send the driver the new plan in writing', 'Note what happened on the load record'] } },
    { h: '3. The bonus offer' },
    { exercise: { type: 'choose', prompt: 'A broker offers your fleet $200 extra if the driver "pushes through tonight." The driver has told you they are fatigued. What do you do?', options: [
      { text: 'Decline: a fatigued driver must not drive, whatever it pays', correct: true, why: 'Under 49 CFR 392.3 a carrier must not permit a fatigued driver to drive, with or without a threat.' },
      { text: 'Pass the offer on and let the driver decide', correct: false, why: 'Putting money in front of a driver who said they are fatigued is pressure, not a free choice.' },
      { text: 'Accept if the driver still has legal hours left', correct: false, why: 'Hours left don\'t make a fatigued driver fit to drive.' },
      { text: 'Accept and split the $200 with the driver', correct: false, why: 'Sharing the money doesn\'t change the safety rule.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A driver with 6 legal hours left says the freezing rain is too dangerous and wants to stop. The load is due in 3 hours. What do you say?', o: ['"Okay, find safe parking. I\'ll update the customer."', '"You have 6 hours left, so take it slow and keep going."', '"Can you make it to the receiver first, then stop there?"', '"The customer really needs it; just this once, please."'], a: 0, e: 'The driver decides about safety in hazardous conditions (49 CFR 392.14), and dispatch replans. Hours left don\'t make the road safe, asking them to push on to the receiver keeps them on the dangerous road, and "just this once" is pressure.' },
    { t: 'scenario', q: 'A driver asks for no calls while driving. Their load gets a new delivery door. How do you send it?', o: ['In writing in the app, asking them to confirm when stopped', 'A quick call now, since a door change is short', 'A text marked urgent so they read it right away', 'Tell them at the gate once they arrive at the receiver\'s yard'], a: 0, e: 'Written, complete and confirmed, read when safely stopped. A call or an "urgent" text pulls attention from the road, and waiting for the gate risks a wrong turn in a busy yard.' }
  ],
  takeaways: ['Coercion is threatening work or pay to force a safety violation.', 'A carrier must not permit a fatigued driver to drive, threat or no threat (49 CFR 392.3).'],
  tips: ['When a driver says stop, your next sentence is about parking, not the customer.'],
  mistakes: ['"You still have hours" as an answer to a tired driver.']
});

/* ---------- Weight Limits and Load Securement Basics ---------- */
deepen2('dispatch.m2.l2', {
  minutes: opsMin('dispatch.m2.l2', 8),
  body: [
    { h: 'Why weight is checked before pickup' },
    `An overweight truck can be fined and held at a scale until the weight is fixed, the load comes back to the shipper to be reworked, and the appointment is missed. Heavy axles also wear brakes and tires faster. Asking the weight when you book, and having the driver scale near the shipper, costs minutes instead of a day.`,
    { h: 'The three axle groups on a tractor-trailer' },
    { tiles: [
      { icon: 'truck', title: 'Steer axle', text: 'The front axle under the engine. A single axle: up to 20,000 lb federally, often less by tire rating.' },
      { icon: 'gauge', title: 'Drive tandem', text: 'The tractor\'s two powered rear axles. Together up to 34,000 lb.' },
      { icon: 'layers', title: 'Trailer tandem', text: 'The two axles under the back of the trailer. Together up to 34,000 lb, and they can slide.' }
    ] },
    `A truck scale weighs each group in turn and prints a **scale ticket**. The gross is the three groups added together and must be 80,000 lb or less on the Interstate system.`,
    { h: 'Worked example: reading a scale ticket' },
    { table: { head: ['Group', 'Weight', 'Limit', 'Result'], rows: [
      ['Steer', '11,800 lb', '20,000 lb', 'Fine'],
      ['Drive tandem', '34,600 lb', '34,000 lb', '**600 lb over**'],
      ['Trailer tandem', '32,900 lb', '34,000 lb', '1,100 lb of room'],
      ['Gross', '79,300 lb', '80,000 lb', 'Fine']
    ] } },
    `The gross is legal and the trailer tandem has room, so the fix is to slide the trailer tandems **forward**, which moves weight off the drives and onto the trailer axles, then rescale. A gross over 80,000 lb can't be fixed by sliding: freight must come off.`,
    { callout: { kind: 'info', title: 'Common confusions', text: '**Gross vs axle**: a legal gross can hide an overweight axle group, so read every line of the ticket. **Which way to slide**: tandems forward moves weight to the trailer axles; tandems back moves it to the drives. **Federal vs state**: the federal numbers apply on Interstates; states set limits on other roads and issue overweight permits, and some limit how far tandems may slide.' } },
    { h: 'Worked example: the call from the scale' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Driver', 'Scaled at 79,300 gross but the drives are 34,600.'], ['Dispatcher', 'Gross is under 80, you\'re fine. Go.']] },
        { ul: ['The drives are 600 lb over: a ticket at the first open scale, and a delay while the weight is fixed.'] }
      ] },
      { label: 'Good', body: [
        { dialog: [['Driver', 'Scaled at 79,300 gross but the drives are 34,600.'], ['Dispatcher', 'Trailer tandem has 1,100 lb of room. Slide the tandems forward a couple of holes and rescale.'], ['Driver (20 minutes later)', 'Drives 33,800, trailer 33,700. All legal.'], ['Dispatcher', 'Great. Photo of the ticket to the app, please.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Weigh it up',
  practice: [
    { h: '1. Read the ticket' },
    { exercise: { type: 'extract', sourceLabel: 'Scale ticket, T-512', source: 'Steer: 11,800 lb\nDrive tandem: 34,600 lb\nTrailer tandem: 32,900 lb', fields: [
      { label: 'Gross weight (lb)', accept: ['79300', '79,300', '79300 lb', '79,300 lb'] },
      { label: 'Which axle group is over?', accept: ['drive', 'drives', 'drive tandem', 'drive axles'] },
      { label: 'By how many pounds?', accept: ['600', '600 lb'] }
    ] } },
    { h: '2. Fix it in order' },
    { exercise: { type: 'order', prompt: 'The drive tandem is over and the trailer tandem has room. Put the steps in order.', items: ['Read every line of the scale ticket', 'Confirm the gross is 80,000 lb or less', 'Slide the trailer tandems forward', 'Rescale the truck', 'Send a photo of the legal ticket'] } },
    { h: '3. Book it or not?' },
    { exercise: { type: 'choose', prompt: 'A shipper offers 46,500 lb of canned goods. Your tractor and empty trailer weigh 34,200 lb together. What do you tell the broker?', options: [
      { text: 'It would gross 80,700 lb: you can haul up to about 45,800 lb', correct: true, why: '34,200 + 46,500 = 80,700, over the 80,000 lb federal gross limit. The most it can take is 80,000 − 34,200 = 45,800 lb.' },
      { text: 'Fine: the cargo weight is under 48,000 lb', correct: false, why: 'The limit is on the whole truck plus cargo, not on cargo alone.' },
      { text: 'Fine, as long as the tandems are slid back', correct: false, why: 'Sliding moves weight between axles; it can\'t lower the gross.' },
      { text: 'Fine if the driver scales it after loading', correct: false, why: 'Scaling would only confirm the problem; the freight is too heavy before it is loaded.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Scale ticket: steer 11,400 lb, drives 33,900 lb, trailer tandem 35,200 lb, gross 80,500 lb. What is needed?', o: ['Take freight off: the gross is 500 lb over 80,000', 'Slide the trailer tandems back and rescale', 'Slide the trailer tandems forward and rescale', 'Nothing: the drives are under their own limit of 34,000'], a: 0, e: 'The gross of 80,500 lb is over the federal limit, and sliding only moves weight between axles; freight has to come off, which also helps the heavy trailer tandem. Sliding either way leaves the gross over, and a legal drive tandem doesn\'t fix the rest.' },
    { t: 'scenario', q: 'A flatbed driver checked the straps 40 miles after pickup, then drove 3 hours (150 miles) without a duty-status change. What is due now?', o: ['Another check of the cargo and straps', 'Nothing until the next change of duty status', 'A check only if the load is visibly shifting', 'A new scale ticket at the next truck scale'], a: 0, e: 'After the first check within 50 miles, 49 CFR 392.9 requires another whenever duty status changes or after 3 hours or 150 miles of driving, whichever comes first, so it is due. Waiting for a duty change or a visible shift is too late, and a scale ticket doesn\'t check securement.' }
  ],
  takeaways: ['Read every line of a scale ticket: steer, drives, trailer tandem and gross.', 'Tandems forward moves weight to the trailer; a gross overweight needs freight off.'],
  tips: ['When booking, subtract your truck\'s empty weight from 80,000 lb to know the most cargo it can take.'],
  mistakes: ['Sliding tandems the wrong way.', 'Booking heavy freight without checking your empty weight.']
});

/* ---------- Weather, Road Closures and Safety Decisions ---------- */
deepen2('dispatch.m2.l3', {
  minutes: opsMin('dispatch.m2.l3', 8),
  body: [
    { h: 'Why a few hours of waiting is the cheap option' },
    `A late load costs a phone call and maybe a new appointment. A truck caught on a closed interstate can sit for many hours with a driver in danger, and a crash or a blown-over trailer costs far more: injuries, a ruined load, a damaged truck, a claim. Waiting out weather is almost always cheaper than driving into it.`,
    { h: 'Three things that change the plan' },
    { tiles: [
      { icon: 'sun', title: 'Wind', text: 'Empty or light trailers are tall and light, so strong side gusts can tip them. States post high-wind warnings for these vehicles.' },
      { icon: 'alert', title: 'Chain laws', text: 'In snow and ice, some states require trucks to carry or fit tire chains on certain roads, or close those roads to trucks. Rules differ by state; check the state 511 service.' },
      { icon: 'route', title: 'Closures', text: 'A closed road is closed. Reroute only on a truck-legal detour the state posts, or wait for it to reopen.' }
    ] },
    { callout: { kind: 'info', title: 'Common confusions', text: '**Open isn\'t the same as safe**: a road can be open while ice or fog makes it too dangerous to drive, and the driver can still stop (49 CFR 392.14). **Clear at both ends** says nothing about the mountain pass in between. **Beating the storm** is a gamble: closures often come earlier than forecast.' } },
    { h: 'Worked example: the storm warning' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Dispatcher (13:00)', 'Storm hits I-80 at Rawlins around 20:00. You can beat it if you leave now.'], ['Driver', 'Okay.'], ['Driver (18:30)', 'They closed the road ahead early. I\'m stuck in a line of trucks, snow coming down.']] }
      ] },
      { label: 'Good', body: [
        { dialog: [['Dispatcher (13:00)', 'Storm hits I-80 at Rawlins around 20:00. Closures often come early. I\'d rather you stay at the Cheyenne yard tonight.'], ['Driver', 'Fine by me.'], ['Dispatcher (to the broker, 13:10)', 'Load 61720: holding the truck in Cheyenne for the I-80 storm. New ETA Thursday 15:00 instead of Wednesday 18:00. I\'ll confirm once the road reopens.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Plan around the weather',
  practice: [
    { h: '1. Before dispatching into winter' },
    { exercise: { type: 'order', prompt: 'Put your pre-dispatch weather checks in order for a winter run over a mountain pass.', items: ['Check the forecast along the whole route, not just the ends', 'Check the state 511 services for closures and chain rules', 'Ask the driver whether they carry chains and how they feel about the route', 'Decide: go, reroute or hold', 'Tell the customer early if the ETA moves'] } },
    { h: '2. Chains required on the pass' },
    { exercise: { type: 'choose', prompt: 'The state 511 service shows chain controls in effect on the pass. Your driver carries no chains. A lower route, 70 miles longer, is open and dry. What do you do?', options: [
      { text: 'Reroute on the lower route and update the ETA', correct: true, why: 'Without chains the truck can\'t legally or safely use the pass, and a safe route exists.' },
      { text: 'Take the pass slowly; chains are only for cars', correct: false, why: 'Chain controls often apply to trucks specifically. Driving without them risks a fine and a crash.' },
      { text: 'Take the pass and buy chains at the top', correct: false, why: 'The controls apply on the way up; the truck would already be breaking them.' },
      { text: 'Wait at the bottom with no time limit', correct: false, why: 'Waiting is an option, but an open, dry route that adds 70 miles is usually faster and just as safe.' }
    ] } },
    { h: '3. What does the customer need?' },
    { exercise: { type: 'multi', prompt: 'You are holding a truck for a storm. What goes in the message to the customer? Select all that apply.', options: [
      { text: 'Which load, and that the truck is held for weather', correct: true, why: 'Tells them what happened in plain words.' },
      { text: 'The new ETA', correct: true, why: 'The impact is what they need to replan the dock.' },
      { text: 'When you will update them next', correct: true, why: 'Weather plans change; a set update time keeps them informed.' },
      { text: 'A promise to deliver tomorrow no matter what', correct: false, why: 'You don\'t control when the road reopens. Promise the next update instead.' },
      { text: 'The driver\'s personal phone number', correct: false, why: 'Customers go through dispatch; the driver should be resting, not taking calls.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A storm is forecast to close I-80 at 20:00. Your loaded truck could pass through by 18:00 if it leaves now. The load isn\'t urgent. What do you do?', o: ['Hold the truck and tell the customer the new ETA', 'Send it now: two hours ahead is a safe margin', 'Send it and have the driver call if it worsens', 'Send it and check the road cameras at 17:00'], a: 0, e: 'Closures often come early, and a truck caught in the storm is stuck in danger. For a load that isn\'t urgent, a later delivery is a phone call. A two-hour margin is a guess, and a call or a camera check at 17:00 comes after the truck is already committed to the road.' },
    { t: 'scenario', q: 'The state 511 shows I-25 open, but your driver reports freezing fog and almost no visibility and wants to stop. The broker asks you to keep the truck moving. What do you do?', o: ['Back the driver\'s stop and give the broker a new ETA', 'Keep the truck moving, since the state left the road open', 'Ask the driver to go on slowly to the next big town', 'Let the broker call the driver to agree a plan together'], a: 0, e: 'An open road can still be too dangerous: 49 CFR 392.14 has the driver slow down and stop when conditions are dangerous, and dispatch supports that and handles the customer. The state leaving the road open, "slowly to the next town", or putting the broker on the phone with the driver all push against the driver\'s safety call.' },
  ],
  takeaways: ['A road that is open can still be too dangerous; the driver may stop.', 'Check chain rules and closures on the state 511 service before a winter run.'],
  tips: ['Hold the truck where there is safe parking, before the weather arrives.'],
  mistakes: ['Planning to "beat" a storm.']
});

/* ---------- Breakdowns from the Dispatch Seat ---------- */
deepen2('dispatch.m2.l4', {
  minutes: opsMin('dispatch.m2.l4', 8),
  body: [
    { h: 'Why the first ten minutes matter' },
    `A truck stopped on a shoulder is one of the most dangerous places a driver can be: other vehicles pass a few feet away, often at highway speed. Getting the driver safe, hazard lights on and triangles out comes before any question about the load. After that, the facts you collect decide how fast maintenance can send the right help.`,
    { h: 'Wait, repower or transfer?' },
    { table: { head: ['Option', 'Choose it when', 'Watch for'], rows: [
      ['Wait for the repair', 'The repair is short and the delivery has time to spare', 'A reefer load\'s temperature while the truck sits'],
      ['Repower', 'The tractor is down for long, the trailer is fine, and another tractor with hours is near', 'The new driver\'s hours to reach the trailer and deliver'],
      ['Transfer the freight', 'The trailer itself can\'t move, or its reefer can\'t hold temperature', 'Security and the customer on high-value loads; time to unload and reload']
    ] } },
    { callout: { kind: 'info', title: 'Common confusion: who decides what', text: 'Maintenance decides **how** the truck is fixed and approves the cost within its limits. Dispatch decides **what happens to the load**: wait, repower or transfer, and what the customer is told. A dispatcher who approves repairs, or a coordinator who promises the customer a delivery time, is doing the other team\'s job.' } },
    { h: 'Worked example: the first call' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Driver', 'Truck died. I\'m on the shoulder.'], ['Dispatcher', 'Which load is that? The 07:00 Phoenix one? Can you get it running?'], ['Driver', 'I don\'t know, something with the engine.']] },
        { ul: ['No safety check, no location, no symptoms for maintenance.'] }
      ] },
      { label: 'Good', body: [
        { dialog: [['Driver', 'Truck died. I\'m on the shoulder.'], ['Dispatcher', 'Are you safe and out of the truck\'s traffic side? Hazards on, triangles out?'], ['Driver', 'Yes, triangles out. Nobody hurt, no smoke.'], ['Dispatcher', 'Where exactly?'], ['Driver', 'I-10 westbound, mile marker 141, wide shoulder.'], ['Dispatcher', 'What happened just before it died, and any warning lights?'], ['Driver', 'Lost power, then the check engine and low coolant lights came on.'], ['Dispatcher', 'Thanks. I\'m sending this to maintenance now and I\'ll call you back within 10 minutes.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Run the breakdown',
  practice: [
    { h: '1. Wait, repower or transfer?' },
    { exercise: { type: 'classify', prompt: 'Choose the plan for each breakdown.', categories: ['Wait for the repair', 'Repower', 'Transfer the freight'], items: [
      { text: 'Road service can fix a fuel line in 90 minutes; the load isn\'t due until tomorrow afternoon', answer: 'Wait for the repair', why: 'A short repair with plenty of time before delivery needs no extra truck.' },
      { text: 'A tire change on site, done in an hour; the delivery window is open all day', answer: 'Wait for the repair', why: 'The repair fits easily inside the window, so the load stays on its truck.' },
      { text: 'The tractor needs two days of engine work; an empty tractor with hours is 50 miles away', answer: 'Repower', why: 'The trailer is fine, so another tractor can hook it and deliver.' },
      { text: 'The tractor is towed to a shop; the trailer sits in the shop yard, an empty tractor 40 miles off', answer: 'Repower', why: 'Same idea: a working tractor takes the healthy trailer from the yard.' },
      { text: 'The reefer unit failed and can\'t hold 34 °F; another reefer trailer can arrive in 3 hours', answer: 'Transfer the freight', why: 'The trailer can\'t protect the load, so the freight moves to one that can.' },
      { text: 'The trailer has a cracked frame and can\'t be moved; the freight is undamaged', answer: 'Transfer the freight', why: 'The trailer itself is out of service, so the freight must go into another trailer.' }
    ] } },
    { h: '2. What maintenance needs' },
    { exercise: { type: 'multi', prompt: 'Which facts do you pass to maintenance for a breakdown? Select all that apply.', options: [
      { text: 'Tractor and trailer unit numbers', correct: true, why: 'Maintenance looks up the truck\'s history and warranty by unit number.' },
      { text: 'Exact location: road, direction, mile marker', correct: true, why: 'Road service can\'t find the truck without it.' },
      { text: 'Symptoms in the driver\'s words and any warning lights', correct: true, why: 'They point to the likely fault and the right parts and vendor.' },
      { text: 'Load type, reefer setting and delivery time', correct: true, why: 'They tell maintenance how urgent the repair is.' },
      { text: 'The broker\'s rate for the load', correct: false, why: 'The rate doesn\'t change how the truck is fixed.' },
      { text: 'Your guess at what part failed', correct: false, why: 'Pass on what the driver saw; maintenance diagnoses the fault.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'T-260\'s reefer unit has failed and can\'t hold 34 °F; the tractor runs fine. A spare reefer trailer can reach it in 2 hours. What is the plan?', o: ['Transfer the freight into the spare reefer trailer', 'Repower: send another tractor to pull the same trailer', 'Wait on the shoulder for the reefer to be repaired', 'Run to the receiver and explain the warm load on arrival'], a: 0, e: 'The trailer is what failed, so the freight has to move into one that can hold temperature, with security and the customer involved if it is high value. A new tractor pulls the same broken reefer, an open-ended wait lets the load warm, and delivering it warm risks a rejected load and a claim.' },
    { t: 'scenario', q: 'T-233 will wait 4 hours for road service with a reefer load set at 34 °F. The reefer runs on its own fuel tank. What do you keep watching?', o: ['The reefer\'s fuel level and temperature readings', 'The tractor\'s engine hours while it sits there', 'The driver\'s timing for the next 34-hour restart', 'The broker\'s detention terms for the delay'], a: 0, e: 'While the truck sits, the load is only safe if the reefer keeps running at its set temperature, so watch its fuel and temperature and tell maintenance at once if either drifts. Engine hours, restart timing and detention terms don\'t protect the freight.' },
  ],
  takeaways: ['Safety first, then location, then symptoms, then the load.', 'Wait, repower or transfer depends on what is broken and how much time there is.'],
  tips: ['Promise the driver a callback time and keep it.'],
  mistakes: ['Asking about the load before asking whether the driver is safe.']
});

/* ---------- Finding and Booking Loads ---------- */
deepen2('dispatch.m3.l1', {
  minutes: opsMin('dispatch.m3.l1', 8),
  body: [
    { h: 'Count every mile, not just the paid ones' },
    `A rate per mile on a load board counts only the **loaded** miles. The truck also drives empty miles ([[Deadhead|deadhead]]) to reach the pickup, and those cost fuel, wear and driver time too. Compare loads by **revenue per total mile**: the pay divided by loaded plus empty miles.`,
    { table: { head: ['', 'Load A', 'Load B'], rows: [
      ['Pays', '$2,030', '$1,650'],
      ['Loaded miles', '700', '600'],
      ['Empty miles to pickup', '140', '20'],
      ['Per loaded mile', '$2.90', '$2.75'],
      ['**Per total mile**', '**$2,030 ÷ 840 = $2.42**', '**$1,650 ÷ 620 = $2.66**']
    ] } },
    `Load A looks better on the board, but Load B earns more for every mile the truck actually drives. Where each load ends matters too: a delivery where freight is easy to find beats one where the truck sits.`,
    { h: 'How freight fraud usually looks' },
    `Two common schemes: **[[Double brokering|double brokering]]**, where someone books a load and secretly hands it to another carrier, who may never be paid; and **[[Fictitious pickup|fictitious pickups]]**, where criminals pose as a real broker or carrier to get a truck to collect freight they then steal. Both depend on borrowed names and fake contact details, which is why you verify through official records.`,
    { callout: { kind: 'info', title: 'Common confusion: an active MC number isn\'t proof', text: 'Fraudsters often use the name and MC number of a real broker with good records. Active authority tells you the company exists, not that the person emailing you works there. Call the company on the number in FMCSA\'s records (a [[Callback verification|callback]]) and confirm the load is real.' } },
    { h: 'Worked example: checking a new broker' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['"Broker" (email)', 'Urgent load, $3.40 a mile, need a truck in 2 hours. Send your driver\'s cell.'], ['Dispatcher', 'Sure, here\'s the number. Sending the truck now.'], ['(Next day)', 'The real broker has no record of the load. The freight is gone.']] }
      ] },
      { label: 'Good', body: [
        { dialog: [['"Broker" (email)', 'Urgent load, $3.40 a mile, need a truck in 2 hours. Send your driver\'s cell.'], ['Dispatcher', '(looks up the MC number in FMCSA\'s records and calls the phone number listed there)'], ['Real broker', 'That email address isn\'t ours, and we have no such load.'], ['Dispatcher', 'Thanks. I\'m reporting it to my lead and security.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Book it safely',
  practice: [
    { h: '1. Compare two loads' },
    { exercise: { type: 'extract', sourceLabel: 'Two loads for T-415', source: 'Load A: pays $2,030 · 700 loaded miles · 140 empty miles to pickup\nLoad B: pays $1,650 · 600 loaded miles · 20 empty miles to pickup', fields: [
      { label: 'Load A per loaded mile ($)', accept: ['2.90', '2.9', '$2.90'] },
      { label: 'Load A per total mile ($)', accept: ['2.42', '2.41', '$2.42'] },
      { label: 'Load B per total mile ($)', accept: ['2.66', '2.67', '$2.66'] }
    ] } },
    { h: '2. Normal, verify, or stop?' },
    { exercise: { type: 'classify', prompt: 'Sort each situation when booking.', categories: ['Normal: carry on', 'Verify first', 'Stop and tell security'], items: [
      { text: 'A broker you use every week, same contacts, a fair rate', answer: 'Normal: carry on', why: 'A known broker with matching details needs only your usual checks.' },
      { text: 'A rate a little above recent loads on the lane in a busy week', answer: 'Normal: carry on', why: 'Rates move with demand; a small rise isn\'t a red flag on its own.' },
      { text: 'A new broker you have never used, with a fair rate', answer: 'Verify first', why: 'Any new broker gets the vetting steps: authority, bond and official contact details.' },
      { text: 'The phone number in the load post differs from the FMCSA record', answer: 'Verify first', why: 'Call the number in the official record to confirm the load before going further.' },
      { text: 'After booking, the "broker" texts a new pickup address at a different warehouse', answer: 'Stop and tell security', why: 'A changed pickup after booking is a classic sign of a fictitious pickup.' },
      { text: 'The caller wants your driver\'s cell number before sending a rate con', answer: 'Stop and tell security', why: 'Going around dispatch to reach the driver directly is a common theft tactic.' }
    ] } },
    { h: '3. Which load?' },
    { exercise: { type: 'choose', prompt: 'Using revenue per total mile, which load earns more for T-415?', options: [
      { text: 'Load B: about $2.66 against $2.42 per total mile', correct: true, why: 'Counting empty miles, Load B pays more for every mile the truck drives.' },
      { text: 'Load A: $2.90 against $2.75 per loaded mile', correct: false, why: 'That ignores the 140 empty miles Load A needs to reach its pickup.' },
      { text: 'Load A: it pays $380 more in total', correct: false, why: 'It also takes 220 more miles of driving, fuel and hours.' },
      { text: 'Both pay the same per mile once fuel is counted', correct: false, why: 'They don\'t: $2.42 and $2.66 per total mile are clearly different.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A rate con arrives from "Northgate Freight" with the right MC number, but from northgate-freights.example.net instead of the usual northgate.example. What do you do?', o: ['Call Northgate on its number in FMCSA\'s records', 'Book it, because the MC number is active and correct', 'Reply to the email and ask if the address is real', 'Book it, then confirm with Northgate after pickup'], a: 0, e: 'A look-alike email domain is a sign someone is posing as the real broker. Confirm through the phone number in FMCSA\'s records. An active MC number can be borrowed, asking the sender only reaches the fraudster, and confirming after pickup is too late.' },
    { t: 'scenario', q: 'Load C pays $2,400 for 800 loaded miles plus 200 empty miles. What is its revenue per total mile?', o: ['$2.40', '$3.00', '$2.00', '$2.20'], a: 0, e: 'Total miles are 800 + 200 = 1,000, so $2,400 ÷ 1,000 = $2.40. $3.00 divides by loaded miles only, and $2.00 or $2.20 come from wrong mile totals.' }
  ],
  takeaways: ['Compare loads by revenue per total mile: loaded plus empty.', 'An active MC number can be borrowed; confirm through the official phone number.'],
  tips: ['Look up the phone number yourself; never use the one in the email to verify.'],
  mistakes: ['Choosing a load by loaded rate per mile alone.']
});

/* ---------- Planning a Driver's Week ---------- */
deepen2('dispatch.m3.l3', {
  minutes: opsMin('dispatch.m3.l3', 8),
  body: [
    { h: 'Why the week is planned on Monday' },
    `Daily limits reset after each 10-hour break; the weekly limit doesn't. A driver can have a full 11 hours of driving for the day and still be unable to drive because the 70-hour count is used up. Finding that out on Thursday means a stranded load or a broken home-time promise. Finding it on Monday means a plan.`,
    { h: 'How hours drop off' },
    `The 70-hour count looks back over the **last 8 days**, including today, and rolls forward one day at a time. It isn't a calendar week. Each new day, the oldest day falls out of the count, and its hours come back.`,
    { table: { head: ['Day', 'On duty'], rows: [
      ['Last Thursday', '9 h'], ['Friday', '11 h'], ['Saturday', '10 h'], ['Sunday', '0 h'],
      ['Monday', '11 h'], ['Tuesday', '12 h'], ['Wednesday', '11 h'],
      ['**Thursday (today)**', '**70 − 64 = 6 h available**']
    ] } },
    `If the driver works 6 hours today, tomorrow last Thursday's 9 hours drop off: Friday's count covers last Friday to this Friday, so 70 − (11 + 10 + 0 + 11 + 12 + 11 + 6) = **9 hours** available.`,
    { callout: { kind: 'info', title: 'Common confusions', text: '**The 10-hour break doesn\'t reset the week.** Only 34 or more consecutive hours off duty restarts the 60/70 count. **A restart broken early doesn\'t count**: 33 hours is just a long break. **Off duty means off duty**: time waiting at a dock while on duty still counts.' } },
    { h: 'Worked example: Monday planning call' },
    { tabs: [
      { label: 'Day by day', body: [
        { dialog: [['Dispatcher (Monday)', 'I\'ve got a two-day run to Atlanta for you.'], ['Dispatcher (Wednesday)', 'You\'re out of hours? But you\'re due home Friday.'], ['Driver', 'I told you I was at 58 on Monday.']] }
      ] },
      { label: 'Backwards from home', body: [
        { dialog: [['Dispatcher (Monday)', 'You\'re at 58 of 70 and home Friday at 18:00. If you restart Tuesday night to Thursday morning at the yard near Macon, you get the full 70 back.'], ['Driver', 'Works for me, there\'s a shower there.'], ['Dispatcher', 'Then Monday a short local load, Thursday a load that delivers 60 miles from home Friday noon. I\'ll send it in writing.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Plan the week',
  practice: [
    { h: '1. Count the rolling hours' },
    { exercise: { type: 'extract', sourceLabel: 'ELD recap, driver 40 (70 h / 8 days)', source: 'Last Thursday 9 · Friday 11 · Saturday 10 · Sunday 0 · Monday 11 · Tuesday 12 · Wednesday 11\nToday is Thursday.', fields: [
      { label: 'On-duty hours in the last 7 days', accept: ['64', '64 h'] },
      { label: 'Hours available today', accept: ['6', '6 h'] },
      { label: 'Hours available tomorrow if the driver works 6 today', accept: ['9', '9 h'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '9 + 11 + 10 + 0 + 11 + 12 + 11 = 64, so 70 − 64 = 6 today. Tomorrow last Thursday\'s 9 h drop out: 11 + 10 + 0 + 11 + 12 + 11 + 6 = 61, so 70 − 61 = 9.' }] },
    { h: '2. Plan backwards' },
    { exercise: { type: 'order', prompt: 'Put the steps of planning a driver\'s week in order.', items: ['Write down the promised home time', 'Read the driver\'s hours used and what drops off each day', 'Pick the last load so it delivers near home in time', 'Fit a restart where it costs least, if needed', 'Fill the earlier days with loads that fit the hours left', 'Send the plan to the driver and confirm it'] } },
    { h: '3. Where to restart?' },
    { exercise: { type: 'choose', prompt: 'A driver at 66 of 70 hours on Monday needs a restart this week. Where is the best place for it?', options: [
      { text: 'Over a quiet time near the next pickup, so no load waits on it', correct: true, why: 'A restart costs 34 hours of the truck not moving with that driver; put it where it delays the least.' },
      { text: 'In the middle of a loaded trip, wherever the hours run out', correct: false, why: 'That strands a loaded trailer for 34 hours and usually misses a delivery.' },
      { text: 'Nowhere: split it into two short breaks instead', correct: false, why: 'Only 34 or more consecutive hours off duty restarts the count.' },
      { text: 'After Friday\'s delivery, even though home time is Friday night', correct: false, why: 'The driver has only 4 hours left on Monday; waiting until Friday leaves the week without hours.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A driver has used 69 hours of 70 in the last 8 days and just finished a 10-hour break. How much can they drive today?', o: ['About 1 hour: the 70-hour count still binds', '11 hours: the 10-hour break gives a full day', '10 hours: one less than the daily maximum', '8 hours: up to the 30-minute break, then stop'], a: 0, e: 'The 10-hour break resets the daily limits, not the weekly count. With 69 of 70 used, only about 1 hour of on-duty time is left, unless older days drop off or the driver takes a 34-hour restart.' },
    { t: 'scenario', q: 'A driver went off duty Saturday at 08:00 for a 34-hour restart. The planner wants them rolling Sunday at 17:00. What do you say?', o: ['Too early: the restart ends Sunday 18:00', 'Fine: 33 hours off is close enough', 'Fine: the restart ends Sunday 08:00', 'Too early: a restart needs a full 48 hours'], a: 0, e: '08:00 Saturday + 34 hours = 18:00 Sunday. Ending at 17:00 makes it 33 hours, which is just a long break and doesn\'t restart the count. A restart isn\'t 24 or 48 hours: it is 34 consecutive hours off duty.' }
  ],
  takeaways: ['The 70-hour count rolls over the last 8 days; old days drop off.', 'Only 34 or more consecutive hours off duty restarts it.'],
  tips: ['Every Monday, list each driver\'s hours and what drops off each day.'],
  mistakes: ['Thinking a 10-hour break gives back weekly hours.']
});
