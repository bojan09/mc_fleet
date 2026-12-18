/* ===========================================================================
   AUDIT — SAFETY BEGINNER ("The Safety Desk"), December 2026
   Accuracy and beginner-clarity pass over every lesson of the track, using
   the helpers in 03zzz9z0-audit-helpers.js. Runs after the lesson depth
   module, so it can repair exercises and checks that module added.
   - Facts re-checked against the current 49 CFR text (eCFR / LII mirror),
     FMCSA, DOT ODAPC and CVSA. Changed here: roadside inspection reports
     (396.9 since July 22, 2026: certify within 15 days, return the form
     only if the issuing state asks, keep a copy 12 months); previous-
     employer replies kept in the driver investigation history file
     (391.53), not the DQ file; Clearinghouse full-query results (382.701(d)).
   - Exercise repairs: explanations of 4+ words that say why, a second wrong
     option on every multi-select, a third category on classify exercises.
   - Two near-duplicate checks reworded to test another point the lesson
     teaches (positions, so ids and progress, are kept).
   Every unit, person and company is fictional.
   =========================================================================== */

/* ---------- M1 L1: What Safety & Compliance Does ---------- */
repairExercise('safety.m1.l1', 'You work outside the safety team', {
  categories: ['My team deals with it', 'Tell the safety team', 'Stop it now, then tell safety']
});
repairExercise('safety.m1.l1', 'You work outside the safety team', {
  addItems: [
    { text: 'A driver slurs his words on the phone and says he is leaving the yard now', answer: 'Stop it now, then tell safety', why: 'Possible impairment is a danger right now. Anyone may stop a driver who may be unsafe; safety then decides what happens next.' },
    { text: 'A driver says the brakes feel soft and he is about to pull out with a load', answer: 'Stop it now, then tell safety', why: 'A truck that may be unsafe should not move. Stop it first, then bring in safety and maintenance to decide on the repair.' }
  ]
});
repairExercise('safety.m1.l1', 'Who is behind each?', { why: {
  'Writes the federal': 'FMCSA writes the Federal Motor Carrier Safety Regulations that carriers and drivers must follow.',
  'Issues CDLs': 'Each state licenses its own drivers, so a CDL comes from the driver\'s home state.',
  'Out-of-service criteria': 'CVSA, an alliance of enforcement agencies, writes the out-of-service list every inspector uses.',
  'Hazardous materials rules': 'PHMSA writes the hazmat rules (49 CFR 171–180); FMCSA applies them to trucks.'
} });
repairExercise('safety.m1.l1', 'Which part of safety\'s work is each?', { why: {
  'Checking a new driver': 'Making sure a driver is allowed to drive, medical fitness included, is the Qualify job.',
  'Random drug test selection': 'Picking drivers for unannounced tests is part of the drug and alcohol testing program.',
  'Reviewing hours-of-service logs': 'Watching hours and logs day to day is monitoring, so problems are caught early.',
  'Handling an audit notice': 'An audit, like a crash or an out-of-service order, is an event safety responds to and leads.'
} });
repairExercise('safety.m1.l1', 'What does every department owe safety?', {
  why: {
    'Follow the rules for its own work': 'Every team owns the rules for its own work, such as dispatch planning inside the hours.',
    'Pass safety facts on quickly': 'Safety can only act on facts it hears, so pass them on fast and exactly as told.',
    'Stop work that looks unsafe': 'Anyone may stop unsafe work and ask safety; nobody is punished for a good-faith stop.',
    'Decide whether a driver is qualified': 'Not every department: whether a driver may drive is the safety team\'s decision.'
  },
  addOptions: [
    { text: 'Correct a wrong date on a DVIR by writing over it', correct: false, why: 'Records stay complete and unaltered: a wrong entry gets a dated correction through the proper process, never an overwrite.' },
    { text: 'Decide after a night crash whether the driver needs a test', correct: false, why: 'Post-accident testing is safety\'s call. Your part is to tell safety at once so the test time limits are not missed.' }
  ]
});
repairExercise('safety.m1.l1', 'A dispatcher hears a driver\'s license was suspended. What first?', { why: {
  'Tell safety now': 'Safety checks the driving record and decides; until then the driver stays off loads.',
  'Ask the driver to show': 'A plastic card can still look valid after a suspension; safety checks the state record.',
  'Wait for the annual review': 'Far too late: a suspension stops a driver from driving today, not at review time.'
} });
// Check 4 asked the same thing as check 2 (who writes the OOS criteria).
fixCheck('safety.m1.l1', 3, 'Who writes the conditions inspectors use', {
  q: 'A shipper asks your desk whose rules say how a load of hazardous materials must be placarded. Who writes those rules?',
  o: ['PHMSA', 'FMCSA', 'CVSA', 'The state DMV'],
  a: 0,
  e: 'PHMSA writes the hazardous materials rules (49 CFR 171–180), placards included. FMCSA applies them to trucks alongside its own rules but does not write them, CVSA writes inspection criteria, and the state DMV issues licenses.'
});

/* ---------- M1 L2: The Rules Map ---------- */
repairExercise('safety.m1.l2', 'Which part covers each question?', { why: {
  'When is a random drug test due?': 'Part 382 covers drug and alcohol testing, random selection included.',
  'What goes in a driver qualification file?': 'Part 391 covers driver qualification, including what the file holds.',
  'How many tie-downs': 'Part 393, parts and accessories, includes the cargo securement rules.',
  'Can the driver use personal conveyance?': 'Personal conveyance is an off-duty status in the hours rules, Part 395.',
  'When is the annual inspection due?': 'Part 396 covers inspection, repair and maintenance, the annual included.'
} });
repairExercise('safety.m1.l2', 'Which part covers each?', { why: {
  'CDL classes': 'Part 383 sets the CDL classes, endorsements and testing standards.',
  'Minimum insurance': 'Part 387 sets the minimum insurance a carrier must carry.',
  'Definition of an': 'Part 390 holds the general rules and definitions, "accident" included.',
  'Rules on distracted driving': 'Part 392 covers how to drive, including texting and hand-held phones.'
} });
repairExercise('safety.m1.l2', 'Where do you read the current text of 49 CFR 395.3?', { why: {
  'eCFR.gov': 'eCFR.gov shows the current official text of the rules, free.',
  'A trucking forum thread': 'Anyone can post on a forum; posts can be wrong or out of date.',
  'Last year\'s training slides': 'Slides simplify and can miss a rule change made since.',
  'A driver\'s memory': 'Memory drops exceptions and dates; check the rule text itself.'
} });
repairExercise('safety.m1.l2', 'Which question gets the fastest answer from safety?', { why: {
  '"A 395 question': 'It names the part, the driver and the exact question, so safety can answer at once.',
  '"Quick question': 'No driver, no part, no facts: safety has to call back and ask.',
  '"Is this legal?"': 'Too vague: safety can\'t tell which rule or which driver you mean.',
  '"Can you call me?"': 'It starts a phone chase with no facts; send the question itself.'
} });

/* ---------- M2 L1: The Driver Qualification File ---------- */
// Previous-employer replies are kept in the driver investigation history
// file (391.53); 391.51(b) does not list them for the DQ file.
fixText('safety.m2.l1', 'application, driving records, previous employer checks, road test, medical and annual reviews.',
  'application, driving records, road test, medical and annual reviews. Previous-employer replies sit next to it in the separate investigation history file.');
repairExercise('safety.m2.l1', 'Driver 214 was hired 18 months ago', {
  why: {
    'Signed employment application': 'Every DQ file starts with the signed application from hiring (391.21).',
    'MVRs from the states': 'The driving records pulled at hire stay in the file (391.23).',
    'An annual MVR and review': 'The first annual MVR and review were due at the 12-month mark (391.25).'
  },
  addOptions: [
    { text: 'The pre-employment drug test result', correct: false, why: 'Drug and alcohol records are kept separately and confidentially under Part 382, never in the DQ file.' },
    { text: 'A new road test certificate from this year', correct: false, why: 'The road test is done once, at hire; the rules do not repeat it every year.' }
  ]
});
repairExercise('safety.m2.l1', 'Does each go in the DQ file?', {
  categories: ['DQ file', 'Investigation history file', 'Drug and alcohol records'],
  answers: { 'Drug test results': 'Drug and alcohol records' },
  why: {
    'Employment application': 'The signed application is the first record in the DQ file (391.21).',
    'Annual driving record review': 'The yearly MVR and the review note go in the DQ file (391.25).',
    'Drug test results': 'Test results are kept in separate, confidential drug and alcohol records (Part 382).',
    'Road test certificate': 'Proof of the road test, or the CDL accepted instead, goes in the DQ file (391.31, 391.33).'
  },
  addItems: [
    { text: 'A previous employer\'s reply about the driver\'s crashes', answer: 'Investigation history file', why: 'Previous-employer replies go in the separate, locked investigation history file (391.53).' },
    { text: 'Your log of calls to an employer that never answered', answer: 'Investigation history file', why: 'Good-faith attempts are kept with the replies in the investigation history file.' },
    { text: 'A random alcohol test result', answer: 'Drug and alcohol records', why: 'Every test result, drug or alcohol, stays in the confidential testing records.' }
  ]
});
repairExercise('safety.m2.l1', 'A driver lived in two states in the past 3 years', { why: {
  'One from each state': 'Every state that licensed the driver in the past 3 years must be asked (391.23).',
  'Only the current state': 'The old state may hold tickets or suspensions the new state never recorded.',
  'None if they have a valid CDL': 'A valid CDL says little about tickets or suspensions; records are still checked.',
  'Only if they had a violation': 'You cannot know about a violation until you check, so it is always required.'
} });

/* ---------- M2 L2: Medical Certification ---------- */
repairExercise('safety.m2.l2', 'Who is responsible for each?', { why: {
  'Planning the exam': 'Dispatch plans the driver\'s routes, so it builds the exam into home time.',
  'Deciding if the driver is physically': 'Only a medical examiner on the National Registry can certify a driver.',
  'Deciding when the driver returns': 'Safety confirms the new status on the record, then puts the driver back on the board.',
  'Setting a shorter certificate': 'The examiner may set a shorter period, such as 12 months, to watch a condition.'
} });
repairExercise('safety.m2.l2', 'Which of these drivers need action this week?', { why: {
  'Driver 204': 'Only 18 days left and no exam booked: plan it into home time now.',
  'Driver 331': 'Expired means not qualified: off the board until a new exam is done.',
  'Driver 117': 'Already booked inside home time, so nothing new is needed this week.',
  'Driver 415': 'Valid until 30 June: keep it on the watch list, no action yet.'
} });
repairExercise('safety.m2.l2', 'A driver has a vision exemption', { why: {
  'The variance document': 'A variance (an exemption letter or a Skill Performance Evaluation certificate) is not on the state record, so it is carried on duty.',
  'Nothing; it': 'The state record shows the medical status, not the variance, so the paper is still needed.',
  'Their eye doctor': 'Not what the rule asks for; an inspector needs the variance document itself.',
  'A copy of the DQ file': 'The DQ file stays with the carrier; drivers do not carry it.'
} });

/* ---------- M2 L3: Drug and Alcohol Testing Basics ---------- */
// 382.701(d): a full-query record blocks driving unless it shows the
// return-to-duty process is complete.
fixText('safety.m2.l3', 'Driver can\'t perform safety-sensitive work',
  'A violation without finished return-to-duty: no safety-sensitive work');
repairExercise('safety.m2.l3', 'Which test applies?', { why: {
  'A driver picked in the quarterly': 'Random tests are unannounced picks from the testing pool through the year.',
  'A trained supervisor smells': 'A trained supervisor saw and smelled specific signs, which is what reasonable suspicion needs.',
  'A driver who completed the': 'After a violation and the SAP process, a negative return-to-duty test comes before driving again.'
} });
repairExercise('safety.m2.l3', 'Which test type fits each?', { why: {
  'New hire before their first load': 'A verified negative pre-employment drug test comes before any safety-sensitive work.',
  'Unannounced selection': 'Random picks happen through the year, so nobody knows when a test will come.',
  'Supervisor observes': 'Reasonable suspicion needs a trained supervisor\'s specific, observed signs.',
  'Driver returned after a violation': 'Follow-up tests are set by the SAP and run after the driver is back at work.'
} });
repairExercise('safety.m2.l3', 'Who may know each?', {
  categories: ['Everyone at the company', 'Dispatch may know', 'DER only'],
  why: {
    'Driver 309 is unavailable': 'Dispatch needs to know who can drive today to plan loads, nothing more.',
    'Driver 309\'s test result': 'Results are confidential: only the DER and people the rules allow see them.',
    'Driver 309 is available': 'Dispatch needs this to put the driver back on loads.',
    'Why driver 309 was removed': 'The reason would reveal testing information, so it stays with the DER.'
  },
  addItems: [
    { text: 'The company tests drivers at random all year', answer: 'Everyone at the company', why: 'The program itself is no secret; knowing a test can come any day is what deters use.' },
    { text: 'Who the DER is and how to reach them', answer: 'Everyone at the company', why: 'Everyone should know who to call about a driver who may be impaired.' }
  ]
});
repairExercise('safety.m2.l3', 'A limited annual query shows a record', { why: {
  'Full query within 24 hours': 'A limited query only says a record exists; the full query within 24 hours shows what it is.',
  'Nothing until next year': 'The rule gives 24 hours, not a year; waiting breaks it.',
  'Fire the driver immediately': 'You don\'t know yet what the record says; it may show a finished return-to-duty.',
  'Ask the driver what': 'The driver\'s account doesn\'t replace the full query the rule requires.'
} });

/* ---------- M3 L1: Hours of Service ---------- */
fixText('safety.m3.l1', 'doesn\'t stop for waiting or breaks.',
  'doesn\'t stop for waiting or breaks. (A [[Sleeper berth split|split sleeper-berth]] rest is the main exception, with rules of its own: ask safety.)');
repairExercise('safety.m3.l1', 'Within the limits?', {
  categories: ['Legal', 'Violation', 'Can\'t tell: need the on-duty time'],
  why: {
    'On duty 06:00': 'The 14-hour window ended at 20:00, so driving at 20:30 is past it.',
    '11.5 hours driving': 'Driving is capped at 11 hours after 10 hours off duty.'
  },
  addItems: [
    { text: 'Still driving at 19:30, with 9 hours of driving and a break done', answer: 'Can\'t tell: need the on-duty time', why: 'Legal if the driver came on duty at 06:00, a violation if at 05:00. Ask when the day started.' },
    { text: 'Driver with 2 hours of driving left plans to drive 19:00 to 21:00', answer: 'Can\'t tell: need the on-duty time', why: 'The 14-hour window may close before 21:00. Only the on-duty start time tells you.' }
  ]
});
repairExercise('safety.m3.l1', 'Is each a violation?', {
  categories: ['Hours limit broken', 'False record', 'Within the rules'],
  answers: {
    'Driving at hour 15': 'Hours limit broken',
    '9 hours of driving with no break': 'Hours limit broken',
    'Driving 2 hours logged as off duty': 'False record'
  },
  why: {
    'Driving at hour 15': 'Past the 14-hour window, which counts from coming on duty.',
    '30-minute break after 7': 'Taking the break before the 8-hour mark is fine.',
    '9 hours of driving with no break': 'A 30-minute break is needed after 8 hours of driving.',
    'Driving 2 hours logged as off duty': 'Logging driving as off duty falsifies the record, a serious violation of its own.',
    '11 hours of driving within': 'Right at the limits but not over them, so it is legal.'
  },
  addItems: [
    { text: 'Personal conveyance used to drive a load 80 miles closer to delivery', answer: 'False record', why: 'Personal conveyance is for personal errands. Moving a load forward is driving time logged as off duty.' }
  ]
});
repairExercise('safety.m3.l1', 'Who decides each?', { why: {
  'Whether they are too tired': 'Only the driver can judge their own fatigue, and 392.3 bars driving while too tired.',
  'Replanning a load': 'Planning and replanning loads inside the hours is dispatch\'s job.',
  'Whether an exception in the rules': 'Exceptions are rule questions, and rule questions go to safety.'
} });
repairExercise('safety.m3.l1', 'A log audit shows 2 hours of driving', { why: {
  'It is assigned to the driver': 'Unassigned driving must be assigned to the driver who drove it, or explained in writing.',
  'It is deleted as a system error': 'It may be real driving; never delete it without checking who drove.'
} });

/* ---------- M3 L2: ELDs, Log Audits and Pressure ---------- */
repairExercise('safety.m3.l2', 'Who does each?', {
  categories: ['Driver', 'Carrier', 'Nobody may do this'],
  why: {
    'Certifies the day': 'Drivers certify their own logs as true and complete.',
    'Proposes an edit': 'The carrier may suggest an edit, with a note saying why.',
    'Accepts or rejects': 'An edit only takes effect when the driver accepts it.',
    'Gets a broken ELD': 'The carrier must repair or replace it within 8 days (395.34).'
  },
  addItems: [
    { text: 'Changes a log to hide an hours violation', answer: 'Nobody may do this', why: 'Changing records to hide a violation is falsification, whoever does it.' },
    { text: 'Deletes unassigned driving without checking who drove', answer: 'Nobody may do this', why: 'Unassigned driving must be assigned or explained, never simply deleted.' }
  ]
});
repairExercise('safety.m3.l2', 'Is each message a fair question or possible coercion?', {
  categories: ['Fair question', 'Possible coercion', 'Asks for a false log'],
  answers: { '"Change your status': 'Asks for a false log' },
  why: {
    '"Can you make it legally?"': 'It asks, with no threat, and leaves the answer to the driver.',
    '"Run it or lose your truck."': 'It threatens loss of work to push a driver past the rules (390.6).',
    '"Do you want a relay': 'It offers a legal way to keep the load moving.',
    '"Change your status': 'Waiting at a shipper is usually on duty; logging it as off duty to save the clock is false.'
  },
  addItems: [
    { text: '"Log the extra hour of driving as a yard move."', answer: 'Asks for a false log', why: 'Yard moves are for real driving inside a yard; using one to hide road driving falsifies the log.' },
    { text: '"Other drivers don\'t complain about hours. Just go."', answer: 'Possible coercion', why: 'Pressure to drive past the rules, even without a direct threat, can be coercion.' }
  ]
});
repairExercise('safety.m3.l2', 'Which help audit a log?', {
  why: {
    'Fuel receipts': 'A receipt shows where the truck was and at what time.',
    'Bills of lading': 'They show pickup and delivery times to compare with the log.',
    'Toll records': 'Each toll shows a time and a place on the route.',
    'The driver\'s pay rate': 'A rate alone shows no time or place. (Settlement sheets that list trips can help.)'
  },
  addOptions: [
    { text: 'The driver\'s medical certificate', correct: false, why: 'It shows the driver is fit to drive, not when or where they drove.' },
    { text: 'The truck\'s annual inspection report', correct: false, why: 'It proves the truck was inspected but says nothing about the driver\'s day.' }
  ]
});

/* ---------- M4 L1: DVIRs and the Annual Inspection ---------- */
// "Is a written DVIR needed?" is left with two categories: the rule's
// answer is yes or no by definition.
repairExercise('safety.m4.l1', 'For a property carrier, is a written DVIR needed?', { why: {
  'Driver finds a cracked windshield': 'A defect found at the end of the day must go on a written DVIR.',
  'No defects found or reported': 'Since 2014, property carriers need a written DVIR only when there is a defect.',
  'Another driver tells them': 'Being told of a defect counts the same as finding it, so a DVIR is needed.'
} });
repairExercise('safety.m4.l1', 'Who owns each?', {
  categories: ['Maintenance', 'Safety', 'Driver'],
  why: {
    'Repairing and certifying': 'Maintenance fixes defects and certifies the repair on the DVIR.',
    'Auditing that every defect': 'Safety audits the records to prove no unit ran with an open defect.',
    'Scheduling annual inspections': 'Maintenance books the annual so it is done before 12 months pass.',
    'Checking no annual is overdue': 'Safety audits the due dates as a check on the whole fleet.'
  },
  addItems: [
    { text: 'Inspecting the truck before driving', answer: 'Driver', why: 'Every driver checks the truck before driving it (392.7).' },
    { text: 'Reviewing and signing the last DVIR', answer: 'Driver', why: 'The next driver reviews the last DVIR and signs that the repair was made.' }
  ]
});

/* ---------- M4 L2: Roadside Inspections and OOS ---------- */
// 396.9(d)(3) as amended July 22, 2026 (91 FR 37053): certify within
// 15 days, return the form only if the issuing state asks, keep a copy.
fixText('safety.m4.l2', 'Report in the folder; 15-day return due.', 'Report in the folder; corrections to certify within 15 days.');
fixText('safety.m4.l2', 'Certify corrections and return the report', 'Certify corrections; return the report if the state asks');
fixText('safety.m4.l2', 'Carrier certifies corrections and returns the report', 'Carrier certifies the corrections on the report');
fixText('safety.m4.l2', 'Report same day; return certified within 15 days;', 'Report same day; certify corrections within 15 days;');
fixText('safety.m4.l2', 'Forgetting to return the corrected report.', 'Missing the 15-day deadline to certify the corrections.');
fixCheck('safety.m4.l2', 5, 'Within how many days is a corrected inspection', {
  q: 'T-602\'s brake violation from a Monday roadside inspection was repaired the same day. What does the carrier do with the report?',
  o: ['Certify the fix within 15 days; return it if the state asks', 'Send it back to the state within 30 days, certified or not', 'Nothing, since the truck was repaired the same day', 'Give it to the driver to keep in the truck for a year'],
  a: 0,
  e: 'Within 15 days of the inspection the carrier certifies on the report that each violation was corrected, returns it if the issuing state asks, and keeps a copy for 12 months (396.9). 30 days is the wrong deadline, a same-day repair still needs the certification, and the driver doesn\'t keep it.'
});
repairExercise('safety.m4.l2', 'Which inspection level is each?', { why: {
  'Driver documents and the vehicle': 'Level I is the full inspection: driver papers and the whole vehicle, underneath too.',
  'Walk-around of driver': 'Level II covers driver and vehicle but skips anything under the truck.',
  'License, medical, hours': 'Level III looks only at the driver and the paperwork.',
  'Vehicle only, at the carrier': 'Level V checks only the vehicle, with no driver present.'
} });
repairExercise('safety.m4.l2', 'A truck is OOS for brakes 5 miles', { why: {
  'Repair on site or tow': 'Out of service means it doesn\'t move under its own power until fixed.',
  'Drive slowly': 'Moving an out-of-service truck at any speed is a serious violation.',
  'Send another driver': 'The order is on the truck, so a different driver changes nothing.'
} });
repairExercise('safety.m4.l2', 'A report lists a violation for a part your truck', { why: {
  'Files a DataQs request': 'DataQs is FMCSA\'s route to ask for a wrong record to be reviewed.',
  'Ignores it': 'A wrong violation counts against your scores until it is fixed.',
  'Calls the inspector to argue': 'A phone call does not change FMCSA\'s data; a DataQs request does.',
  'Deletes it from the carrier': 'Altering your copy changes nothing at FMCSA and looks like tampering.'
} });

/* ---------- M5 L1: When a Crash Happens ---------- */
repairExercise('safety.m5.l1', 'Is it a DOT-recordable accident?', {
  categories: ['Recordable', 'Not recordable', 'Need one more fact'],
  addItems: [
    { text: 'Car driver says his neck hurts; nobody knows yet if he went to hospital', answer: 'Need one more fact', why: 'Recordable only if he gets treatment away from the scene. Ask before you decide.' },
    { text: 'A car was damaged; nobody has said yet if it was towed', answer: 'Need one more fact', why: 'A tow for disabling damage makes it recordable; a car driven away does not. Ask.' }
  ]
});
repairExercise('safety.m5.l1', 'Does each meet the 390.5 accident definition?', {
  categories: ['Accident', 'Not an accident', 'Left out by the rule'],
  why: {
    'Car driver taken to hospital': 'An injury treated away from the scene meets the definition.',
    'Minor scrape, both drive away': 'No death, no injury treated away and no tow, so not an accident.',
    'Pickup truck towed': 'Disabling damage that needs a tow meets the definition.',
    'Bandage given at the scene': 'Treatment only at the scene does not count; it must be away from it.'
  },
  addItems: [
    { text: 'A dock worker is hurt while the parked trailer is unloaded and goes to hospital', answer: 'Left out by the rule', why: '390.5 leaves out occurrences that involve only loading or unloading cargo.' },
    { text: 'A driver slips climbing down from the parked cab and is treated at a hospital', answer: 'Left out by the rule', why: 'Getting on or off a parked vehicle is left out of the accident definition.' }
  ]
});
repairExercise('safety.m5.l1', 'How do you record what happened?', { why: {
  'In the driver\'s words': 'Facts and times in the driver\'s words help everyone; fault is decided later by others.',
  'With your view': 'Your opinion of fault can hurt the company in a claim; leave it out.',
  'Only after the police': 'Details fade; record what you know now and add the report number later.',
  'In a group chat': 'A chat is not the record; use the case note or crash report.'
} });
// Check 5 asked the same as check 3 (safety on-call after a night crash).
fixCheck('safety.m5.l1', 4, 'Safety on-call doesn\'t answer after a crash', {
  t: 'scenario',
  q: 'At 23:10 a driver calls: "A car cut in and hit my trailer. Totally his fault." The car was towed. What goes in your case note?',
  o: ['His words, the times, the tow and the police report number', '"Other driver at fault", so the insurer sees it straight away', 'Nothing yet; wait for the police report to say who caused it', 'Your own view of the cause, after a few questions to the driver'],
  a: 0,
  e: 'Record facts: the driver\'s account in his own words, the times, the tow and the police report number. Writing "other driver at fault" or your own view decides fault, which belongs to safety, insurers and investigators. Waiting for the police report loses details you can only get now.'
});

/* ---------- M5 L2: Decide, Escalate, Speak Up ---------- */
repairExercise('safety.m5.l2', 'You are a dispatcher. Decide or bring to safety?', {
  categories: ['Decide', 'Bring to safety', 'Pass to maintenance'],
  addItems: [
    { text: 'A driver writes a leaking air line on the DVIR', answer: 'Pass to maintenance', why: 'Repairs and DVIR certification belong to maintenance, not dispatch.' },
    { text: 'Booking a trailer\'s annual inspection', answer: 'Pass to maintenance', why: 'Maintenance schedules annual inspections; dispatch only plans around them.' }
  ]
});
repairExercise('safety.m5.l2', 'For a dispatcher, is each theirs to decide', {
  categories: ['Dispatcher decides', 'Bring to safety', 'Manager decides'],
  why: {
    'Replanning a load for a tired driver': 'Replanning inside the rules is normal dispatch work.',
    'A doubt about whether hours': 'A doubt about the rules is a rule question for safety.',
    'A crash call': 'Safety decides on reports and post-accident testing.',
    'A plan that fits the hours': 'A legal plan is exactly what dispatch is there to make.'
  },
  addItems: [
    { text: 'Adding a weekend shift so more loads can be covered', answer: 'Manager decides', why: 'Staffing is a resource decision, which belongs to managers.' },
    { text: 'Which big customer gets priority this month', answer: 'Manager decides', why: 'Setting priorities between customers is a manager\'s call.' }
  ]
});
repairExercise('safety.m5.l2', 'Who usually brings each to safety?', { why: {
  'A recurring brake defect': 'Maintenance sees repeat defects first, in its repair records.',
  'A crash with an injury at 01:00': 'The after-hours agent takes night calls and must reach safety at once.',
  'A target that would need': 'Managers set targets, so they flag any that would bend a rule.'
} });
repairExercise('safety.m5.l2', 'A DVIR has the wrong date', { why: {
  'A dated correction': 'A dated correction keeps the original and shows who fixed it and why.',
  'Overwrite the date': 'Overwriting hides the original and looks like tampering.',
  'Make a new copy': 'A new copy with a different date is back-dating.',
  'Delete it': 'Deleting a record destroys evidence the rules require you to keep.'
} });
repairExercise('safety.m5.l2', 'Which are protected?', {
  why: {
    'Reporting a safety violation': 'The STAA protects reporting safety violations from retaliation.',
    'Refusing to drive in violation': 'The STAA protects refusing to drive when it would break safety rules.',
    'A good-faith safety stop': 'Nobody is punished for stopping unsafe work in good faith.',
    'Skipping a load because': 'Inconvenience is not a safety reason, so it is not protected.'
  },
  addOptions: [
    { text: 'Changing a log yourself to fix a violation you noticed', correct: false, why: 'Altering records is falsification; report the violation instead of editing it away.' }
  ]
});

/* ---------- M6 L5: Drug Test, Medical and Road Test ---------- */
repairExercise('safety.m6.l5', 'When must each item be done?', {
  categories: ['Before the first drive', 'Within 30 days of starting', 'Every 12 months after hire'],
  addItems: [
    { text: 'A new MVR and a dated review note', answer: 'Every 12 months after hire', why: '391.25 repeats the driving record check at least every 12 months.' },
    { text: 'A Clearinghouse query (a limited one is enough)', answer: 'Every 12 months after hire', why: '382.701 requires at least one query a year for every driver.' }
  ]
});
repairExercise('safety.m6.l5', 'Which skills must a 391.31 road test cover?', { why: {
  'Pre-trip inspection': 'Pre-trip inspection is the first skill listed in 391.31(c).',
  'Backing and parking': 'Backing and parking is one of the skills listed in 391.31(c).'
} });
