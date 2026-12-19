/* ===========================================================================
   AUDIT — OPERATIONS ADVANCED (opsadvanced), December 2026
   Beginner-clarity and accuracy pass over "Dispatch and Load Management".
   - Fact fixes that are not plain literals (fixText / fixCheck).
   - Exercise repairs: explanations of four words or more, multi-selects with
     at least two wrong options, classify exercises with three categories.
   - Depth for the fifteen lessons src/03zzz9z-lesson-depth.js did not reach:
     why it matters, the core idea in plain words, a worked example (weak and
     good versions side by side), a common confusion cleared up, a visual,
     two or three practice exercises and two scenario checks each.
   Regulatory numbers are from eCFR / FMCSA / CBP / CBSA (sources listed in
   the audit report). Companies, people, units, seals, load numbers and
   amounts are invented for training.
   =========================================================================== */

/* ---------- Clarity and accuracy fixes in lessons deepened earlier ---------- */
fixText('opsadvanced.m1.l2', 'Free time on this rate con is 2 hours, so it starts at 10:00.', 'Free time on this rate con is 2 hours, so detention starts at 10:00.');
fixText('opsadvanced.m1.l3', 'do they ship eye to the side or eye up?', 'do they ship eye to the side (the hole through the coil faces the trailer\'s sides) or eye to the sky (hole facing up)?');

// The old check keyed "a clean BOL at pickup" as the carrier's protection and called a clean
// delivery receipt harmful. A clean pickup BOL is the shipper's evidence that the freight left in
// good order; what limits a claim is an accurate, counted exception and photos at delivery.
fixCheck('opsadvanced.m2.l1', 0, 'A shipper files a claim for two crushed pallets', {
  t: 'scenario',
  q: 'A week after delivery the shipper claims six crushed pallets. Your driver says only two were damaged. What settles it best?',
  o: ['The delivery receipt noting "2 pallets crushed"', 'A statement the driver writes up back at the terminal', 'The carrier\'s cargo insurance certificate on file', 'The rate con showing the agreed price for the load'],
  a: 0,
  e: 'An exception written and counted on the delivery receipt at the time, backed by photos, shows exactly what was damaged when the freight was handed over. A statement written later is weaker evidence, an insurance certificate says nothing about what happened, and the rate con only shows the price.'
});

/* ---------- Exercise repairs: lessons deepened earlier ---------- */
repairExercise('opsadvanced.m1.l2', 'Which accessorial applies?', { why: {
  'Waited 3.5 hours': 'Waiting at the dock past the agreed free time is detention, billed by the hour.',
  'Broker cancels the load': 'The truck was dispatched and then not used: that is a TONU (truck ordered, not used).',
  'Receiver says come back tomorrow': 'The truck is held overnight for the same load, which is a layover.',
  'A crew at the warehouse': 'A third-party crew paid to unload is a lumper; keep the receipt to be reimbursed.',
  'Truck arrives and the shipper': 'The truck was ordered and showed up, but there was no freight for it: TONU.'
} });
repairExercise('opsadvanced.m1.l2', 'You will bill detention for a long wait.', {
  why: {
    'In and out times signed': 'Signed times are the core proof of how long the truck actually waited.',
    'Your written notice to the broker': 'Many rate cons pay detention only if notice came before free time ended.'
  },
  addOptions: [
    { text: 'The appointment confirmation alone, with no in or out times', correct: false, why: 'An appointment time shows when the truck was due, not how long it waited at the dock.' },
    { text: 'A note of the times the driver writes up the next day', correct: false, why: 'Times written later and unsigned are easy for the broker to dispute; get them signed on the day.' }
  ]
});
repairExercise('opsadvanced.m1.l3', 'Is each decision for dispatch, or one to escalate?', {
  categories: ['Dispatch checks it', 'Escalate to safety', 'Ask the shipper'],
  answers: {
    'A load turns out to be placarded hazmat': 'Escalate to safety',
    'Whether to run produce in cycle mode': 'Ask the shipper',
    'An oversize load that may need permits': 'Escalate to safety'
  },
  why: {
    'Whether the driver has enough straps': 'Dispatch confirms the driver carries the right gear before the load is booked.',
    'A load turns out to be placarded hazmat': 'Placarded loads need an endorsed driver, papers and routing that safety confirms.',
    'Whether to run produce in cycle mode': 'The shipper set the mode in the instructions; only the shipper can change it, in writing.',
    'Pre-cool time needed before pickup': 'Pre-cool takes time, so dispatch builds it into the pickup schedule.',
    'An oversize load that may need permits': 'Permits, routes and escorts belong to safety or the permits team, not dispatch.'
  },
  addItems: [
    { text: 'The BOL says 30°F but the rate con says 34°F', answer: 'Ask the shipper', why: 'Two different setpoints: get the shipper to confirm the right one in writing before loading.' },
    { text: 'Pulp temperatures read 39°F and the instructions give no loading limit', answer: 'Ask the shipper', why: 'Whether to load warm product is the shipper\'s decision; record the reading and ask.' },
    { text: 'A machine with no tie-down points and an unusual shape', answer: 'Escalate to safety', why: 'Safety decides how unusual cargo is secured under the federal securement rules.' }
  ]
});
repairExercise('opsadvanced.m1.l3', 'A broker offers a flatbed load. What do you ask', {
  why: {
    'Commodity, weight and how many pieces': 'Weight, length and piece count decide how many tie-downs the load needs.',
    'Tarp required?': 'A tarp load needs tarps on the truck, or the driver can be turned away.',
    'Dimensions: any width': 'Anything over legal width or height needs permits before it can move.',
    'The driver\'s favorite route': 'Routing is planned after booking; it doesn\'t decide whether you can haul it.',
    'Loading by crane or forklift': 'How it loads affects the timing and which trailer type you send.'
  },
  addOptions: [
    { text: 'Whether the shipper can lend tarps, so the driver needn\'t carry any', correct: false, why: 'Spare tarps at the shipper can\'t be counted on; the driver brings the gear the load needs.' },
    { text: 'Only the rate; the driver sorts out the securement at the dock', correct: false, why: 'Securement gear has to be confirmed before booking, or the truck arrives unable to load.' }
  ]
});
repairExercise('opsadvanced.m2.l2', 'A receiver counts 2 cartons short.', { addOptions: [
  { text: 'A promise that your company will pay for the missing cartons', correct: false, why: 'Liability is decided later by claims, on the records; don\'t accept it in an update.' },
  { text: 'The driver\'s cell number so the broker can sort it out with them', correct: false, why: 'Dispatch owns the communication; the driver should stay at the dock, not negotiate.' }
] });

/* ---------- Operations Advanced: Hazmat Basics for Dispatch ---------- */
repairExercise('opsadvanced.m4.l3', 'A placarded hazmat load. Which must be in place', {
  why: {
    'Driver with a hazmat endorsement': 'A load that needs placards needs a CDL driver with the hazmat (H or X) endorsement.',
    'Shipping papers within the driver\'s reach': 'The papers must be within reach in the cab so responders can find them (49 CFR 177.817).',
    'A route checked for hazmat restrictions': 'Some tunnels, bridges and city areas ban or restrict hazmat; check before dispatch.'
  },
  addOptions: [
    { text: 'A tanker endorsement, because the load is liquid in 55-gallon drums', correct: false, why: 'Drums under 119 gallons each don\'t make the truck a tank vehicle; the hazmat endorsement is what\'s needed.' },
    { text: 'The broker\'s OK to leave placards off for a short trip', correct: false, why: 'Nobody can waive placards: the rules depend on the material and quantity, not the trip length.' }
  ]
});

/* ---------- Operations Advanced: Oversize and Overweight Permits ---------- */
repairExercise('opsadvanced.m4.l4', 'Does the load need an oversize or overweight permit?', {
  categories: ['Oversize permit', 'Overweight permit', 'Legal: no permit'],
  answers: {
    'A 10-foot-wide machine': 'Oversize permit',
    'Palletized freight, 44,000 lb': 'Legal: no permit',
    'A one-piece 52,000 lb transformer': 'Overweight permit'
  },
  why: {
    'A 10-foot-wide machine': 'Ten feet is wider than the 8 ft 6 in federal limit, so every state needs an oversize permit.',
    'Palletized freight, 44,000 lb': 'Within width, height and weight limits; a normal van load needs no permit.',
    'A one-piece 52,000 lb transformer': 'Over 80,000 lb gross, and the load can\'t be split, so it needs an overweight permit.'
  },
  addItems: [
    { text: 'A 12-foot-wide modular building section', answer: 'Oversize permit', why: 'Far over 8 ft 6 in wide; expect escort and travel-time rules on the permit too.' },
    { text: 'A one-piece press that puts a lowboy at 98,000 lb gross, 8 ft wide', answer: 'Overweight permit', why: 'Within width but over 80,000 lb gross with a load that can\'t be divided.' },
    { text: 'Steel coils, 78,500 lb gross, every axle group within its limit', answer: 'Legal: no permit', why: 'Under 80,000 lb gross with axles in limits and nothing over-dimension.' }
  ]
});

/* ---------- Operations Advanced: Cross-Border Loads ---------- */
repairExercise('opsadvanced.m5.l1', 'Who handles each task?', {
  categories: ['Dispatch', 'Customs broker', 'Compliance'],
  answers: {
    'Deciding the tariff classification': 'Customs broker',
    'Confirming whether a driver may legally cross': 'Compliance'
  },
  why: {
    'Confirming documents reached the customs broker': 'Dispatch coordinates this before the truck leaves, so the entry can be ready in time.',
    'Deciding the tariff classification': 'Classifying goods for duty is licensed specialist work done by the customs broker for the importer.',
    'Planning extra time for the border crossing': 'Border waits are part of a realistic ETA, and planning the ETA is dispatch work.',
    'Confirming whether a driver may legally cross': 'Driver eligibility, documents and border programs are checked by compliance, not decided at the desk.'
  },
  addItems: [
    { text: 'Filing the import entry for the importer', answer: 'Customs broker', why: 'The importer\'s customs broker files the entry; dispatch only confirms that it is ready.' },
    { text: 'Checking whether a Canadian driver may haul a load between two U.S. cities', answer: 'Compliance', why: 'That move raises cabotage limits on foreign drivers and trucks, which compliance must check.' }
  ]
});

/* ---------- Operations Advanced: Communication at Scale ---------- */
repairExercise('opsadvanced.m6.l3', 'How fast does each message need you?', {
  why: {
    '"Tire blew': 'A driver on the shoulder is at risk from passing traffic; call at once and get help moving.',
    '"Receiver says': 'Time-critical: the dock may close or give the slot away while you wait.',
    '"Loaded, leaving': 'Routine news: acknowledge it and update the board so the record stays current.',
    '"Question about last week': 'Not urgent: route it to payroll or answer it at your set admin time.'
  }
});
