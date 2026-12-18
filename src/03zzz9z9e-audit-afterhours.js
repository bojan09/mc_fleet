/* ===========================================================================
   AUDIT — After-Hours (Beginner, Advanced, Expert), December 2026
   Beginner-clarity and accuracy pass over the three After-Hours levels:
   - fixText: real truck-stop chains and a real store replaced with fictional
     or generic places, a broken Desk Tools link (#/desk -> #/tools/messages),
     and short plain explanations where a beginner would meet jargon cold
     (defrost cycle, PM, DVIR).
   - repairExercise: every practice exercise that failed the quality bar gets
     explanations that say why (8-25 words), multi-selects get realistic
     wrong options, and two-way sorts get a real third category.
   Runs after the lesson depth module (03zzz9z) and the audit helpers
   (03zzz9z0), before the final plain-language pass (03zzz9zz).
   Companies, people, units and numbers are invented for training.
   =========================================================================== */

/* ---------- Text fixes ---------- */
// Real truck-stop chains and a real store named in scenarios -> fictional or generic places.
fixText('afterhours.m2.l2', 'Pilot, exit 87 off I-65, parked in row C', 'Crossroads Travel Center, exit 87 off I-65, parked in row C');
fixText('afterhours.m2.l2', '1450 Industrial Pkwy, Dalton GA, at the back gate', 'Northgate Foods DC, Dalton GA, door 14 at the back gate');
fixText('afterhours.m2.l2', 'Love\'s at exit 74 off I-10, back row', 'Crossroads Travel Center at exit 74 off I-10, back row');
fixText('afterhours.m3.l1', 'Parked at Love\'s exit 74,', 'Parked at a truck stop, I-40 exit 74,');
fixText('afterhours.m5.l2', 'T-305 · Love\'s, exit 88 ·', 'T-305 · Truck stop, I-80 exit 88 ·');
fixText('afhadvanced.m2.l1', 'US-287 north at the light by the Walmart in Decatur.', 'US-287 north at the light by the big hardware store in Decatur.');
fixText('afhadvanced.m2.l1', 'US-287 N at the light by the Walmart, Decatur TX', 'US-287 N at the light by the hardware store, Decatur TX');
// Broken link: Desk Tools live at #/tools; the Message builder is #/tools/messages.
fixText('afterhours.m5.l2', '[Message builder](#/desk)', '[Message builder](#/tools/messages)');
// Jargon a beginner meets with no explanation.
fixText('afterhours.m5.l2', 'booked for PM next week', 'booked for preventive maintenance (PM) next week');
fixText('afterhours.m5.l2', 'cracked left mirror at 02:10 DVIR;', 'cracked left mirror on the 02:10 inspection report (DVIR);');
fixText('afterhours.m4.l1', 'One reading of 37°F could be a defrost cycle.', 'One reading of 37°F could be a [[Defrost|defrost cycle]]: the unit briefly warms its own coils to melt ice, and the box reading rises for a short while.');

/* ---------- Beginner: The Night Desk ---------- */
repairExercise('afterhours.m1.l1', 'Does the agent do it, or escalate?', {
  why: {
    'Gather facts': 'Gathering the facts and writing the case note is the agent\'s core job on every call.',
    'Approve a repair': 'Approving spending belongs to the team leaders; the agent passes the estimate up with the facts.',
    'Tell the driver to put out': 'Safety guidance is the agent\'s job on the call: the driver needs it now, not after an approval.',
    'Issue a payment code': 'An EFS code is a payment, so only someone with approval authority issues it, never the agent.'
  },
  categories: ['Agent does it', 'Escalate to team leader', 'Call 911 first'],
  answers: { 'Approve a repair': 'Escalate to team leader', 'Issue a payment code': 'Escalate to team leader' },
  addItems: [
    { text: 'Flames under the trailer while the driver is on the phone', answer: 'Call 911 first', why: 'Fire puts lives at risk: the driver gets clear and 911 is called before any escalation call.' },
    { text: 'Driver says a passer-by was hit and is lying on the shoulder', answer: 'Call 911 first', why: 'Someone is hurt: emergency services come first, then your team leader and safety.' }
  ]
});
repairExercise('afterhours.m1.l1', 'Sort each night call.', {
  why: {
    'Seat broken': 'Nothing is lost by waiting: the truck is parked and the driver is off until morning.',
    'Loaded reefer warming': 'A loaded reefer that is warming can spoil the cargo within hours, so it can\'t wait.',
    'Amber lamp, parked': 'An amber lamp on a parked truck gets no worse overnight, so it goes in the morning handoff.',
    'Truck stuck in a travel lane': 'A truck blocking a lane can be hit at any moment: 911 first, then your team leader.'
  },
  categories: ['Waits for working hours', 'Escalate now', 'Call 911 first'],
  answers: { 'Truck stuck in a travel lane': 'Call 911 first' },
  addItems: [
    { text: 'Driver sees flames near the fuel tank', answer: 'Call 911 first', why: 'Fire endangers lives: the driver gets well away from the truck and 911 is called before anything else.' },
    { text: 'Driver of a parked truck says the cab heater failed at 20°F', answer: 'Escalate now', why: 'A driver without a warm, safe place to rest is a welfare case your team leader decides on tonight.' }
  ]
});
repairExercise('afterhours.m1.l1', 'The team leader doesn\'t answer about spending.', {
  why: {
    'Follow the escalation chain': 'If the after-hours team leader doesn\'t answer, the next step is the maintenance team leader; approval never moves to you.',
    'Approve it to avoid delay': 'Agents have no approval authority at any amount, even when a delay costs money.',
    'Tell the shop to go ahead': 'Telling the shop to start is approving the spend in all but name, and nobody signed it off.',
    'Close the case': 'The problem hasn\'t gone away: keep working the escalation chain and record each attempt.'
  }
});

// "Who do you contact first?" appears twice in this lesson (03x and lesson depth), so
// repairExercise can't single it out; the depth copy's one-word whys are fixed by text.
fixText('afterhours.m1.l2', 'Fire.', 'Fire can spread to the fuel or the load in minutes: 911 comes before any other call.');
fixText('afterhours.m1.l2', 'Decides spending.', 'Only the team leader can approve spending on a repair that can\'t wait for working hours.');
fixText('afterhours.m1.l2', 'Possible theft.', 'A pickup nobody can verify may be cargo theft, which security on-call handles straight away.');
fixText('afterhours.m1.l2', 'Appointments.', 'Dispatch on-call owns appointments and tells the customer, so they hear about the delay first.');
repairExercise('afterhours.m1.l2', 'What goes in an escalation voicemail?', {
  why: {
    'Unit': 'The unit number tells the leader which truck and which records to look up.',
    'The problem': 'One line on what happened lets the leader judge the urgency before calling back.',
    'The decision you need': 'Saying the decision you need lets the leader answer in one call instead of asking questions.',
    'Your callback number': 'The leader needs a number to reach you; nobody should have to look it up at 03:00.',
    'A complaint about the shift': 'A complaint buries the facts and wastes the leader\'s time; raise it later in the right place.'
  },
  addOptions: [
    { text: 'The driver\'s whole story, word for word', correct: false, why: 'A long story hides the ask; give unit, problem and decision, and put the details in the written summary.' },
    { text: 'The EFS code the vendor asked for', correct: false, why: 'Payment codes never go in voicemails, notes or messages: anyone who hears one can spend it.' }
  ]
});
repairExercise('afterhours.m1.l2', 'What do you write for each escalation attempt?', {
  why: {
    'Who, when, how': 'Every attempt with its time shows the morning team exactly what was tried, and when.',
    'Only successful calls': 'Failed attempts matter too: they show you followed the chain and how long it took.',
    'Nothing; the phone log': 'The day team reads the case, not the phone log, so the attempts belong in the case note.',
    'Only the final decision': 'Without the attempts, nobody can see why the decision took as long as it did.'
  }
});

repairExercise('afterhours.m2.l1', 'Which instruction fits?', {
  why: {
    'Truck stopped in the left lane': 'A truck in a lane can be hit at any moment: the driver waits clear of traffic, behind a barrier, and 911 is called.',
    'Truck on a wide shoulder': 'On the shoulder, flashers go on at once and warning devices go out within 10 minutes (49 CFR 392.22).',
    'Smoke from the engine bay': 'Smoke can turn into fire fast: the driver gets well away from the truck and calls 911.'
  }
});
repairExercise('afterhours.m2.l1', 'When do you call 911 (or have the driver call)?', {
  why: {
    'Someone is hurt': 'An injury needs medical help fast, so 911 comes before anything else.',
    'Fire or smoke': 'Fire spreads in minutes and can reach the fuel tanks or the load.',
    'Truck blocking a travel lane': 'A stopped truck in a lane is a crash waiting to happen; police protect the scene.',
    'Amber lamp at a truck stop': 'An amber lamp on a parked truck is a repair question for the morning, not an emergency.'
  },
  addOptions: [
    { text: 'Driver is out of driving hours at a truck stop', correct: false, why: 'Running out of hours is a planning problem for dispatch, not an emergency for 911.' },
    { text: 'Loaded reefer warming while the truck is parked safely', correct: false, why: 'A warming reefer risks cargo, not lives: escalate it to your team leader, not 911.' }
  ]
});
repairExercise('afterhours.m2.l1', 'What do you write about the scene?', {
  why: {
    'Flashers on and warning devices out': 'Recording what was done and when proves the scene was protected, which safety may need later.',
    'Nothing; the driver knows': 'Drivers forget under stress: confirm flashers and warning devices, then write them down.',
    'Only the vendor\'s ETA': 'The ETA matters later; first the note must show the scene was made safe.',
    'The driver\'s mood': 'A mood is an opinion; the note needs facts about the scene, with times.'
  }
});

repairExercise('afterhours.m2.l2', 'Could a vendor drive straight to each location?', {
  why: {
    'I-40 westbound, mile 287': 'Road, direction and mile marker let a vendor drive to the spot without calling back.',
    'Near Amarillo': 'A city covers many miles of road: ask for the highway, the direction and the nearest mile marker.',
    'Crossroads Travel Center at exit 74': 'The business name, the exit and where in the lot lead the vendor straight to the truck.',
    'On the highway going home': 'No road name and no direction: ask which highway, which way, and the nearest mile marker.'
  },
  categories: ['Findable: on the highway', 'Findable: off the highway', 'Ask more'],
  answers: { 'I-40 westbound, mile 287': 'Findable: on the highway', 'Crossroads Travel Center at exit 74': 'Findable: off the highway' },
  addItems: [
    { text: 'US-287 northbound, mile 61, right shoulder', answer: 'Findable: on the highway', why: 'Road, direction, mile marker and the side of the road: a vendor can drive straight there.' },
    { text: 'Northgate Foods DC in Dalton, door 14 at the back gate', answer: 'Findable: off the highway', why: 'Off the highway, the business, the town and the exact door take a vendor right to the truck.' }
  ]
});
repairExercise('afterhours.m2.l2', 'What does this note still need?', {
  why: {
    'Set point and actual box temperature': 'The gap between the set point and the box temperature shows how urgent the reefer problem is.',
    'Is the reefer running?': 'A unit that has shut down is more urgent than one still running with a warning.',
    'Delivery appointment': 'The delivery time tells you how long you have before the load is late.',
    'Driver\'s home address': 'Private and not needed: the vendor needs the truck\'s location, not the driver\'s home.',
    'Driver\'s hours left': 'Hours left decide whether the driver can carry on after the repair, or needs rest first.'
  },
  addOptions: [
    { text: 'Driver\'s personal cell number', correct: false, why: 'Use the driver ID and the work callback on file; personal numbers stay out of notes.' },
    { text: 'Your guess at which part failed', correct: false, why: 'A guess written as a fact misleads the vendor; record what the driver reports instead.' }
  ]
});

repairExercise('afterhours.m3.l1', 'Can it wait for working hours?', {
  categories: ['Call 911 first', 'Escalate now', 'Can wait'],
  addItems: [
    { text: 'Driver reports flames from the engine on the shoulder', answer: 'Call 911 first', why: 'Fire is a danger to life: the driver gets away from the truck and 911 is called before anything else.' },
    { text: 'Driver hit a deer and has a cut on the head', answer: 'Call 911 first', why: 'Someone is hurt, so medical help comes first; your team leader and safety hear right after.' }
  ]
});
repairExercise('afterhours.m3.l1', 'Sort each case.', {
  why: {
    'Empty trailer, reefer fault': 'With no cargo inside nothing can spoil, so the repair can be booked in working hours.',
    'Loaded reefer not holding': 'Cargo can spoil within hours, so a loaded reefer that isn\'t holding temperature can\'t wait.',
    'Driver at a safe truck stop': 'A safe place with food and restrooms means the driver can rest until morning.',
    'Driver stranded with no safe place': 'A driver with no safe place to rest is a welfare case that can\'t wait for morning.',
    'Red low-air warning': 'Low air means the brakes may not work: the driver stops safely first, then you escalate.'
  },
  categories: ['Can wait', 'Escalate now', 'Stop driving, then escalate'],
  answers: { 'Red low-air warning': 'Stop driving, then escalate' },
  addItems: [
    { text: 'Coolant temperature gauge in the red while driving', answer: 'Stop driving, then escalate', why: 'An overheating engine can be destroyed in minutes: the driver stops safely, then you escalate.' }
  ]
});
repairExercise('afterhours.m3.l1', 'Which warnings mean "don\'t keep driving"?', {
  why: {
    'Red stop-engine lamp': 'Red means stop: the engine can be badly damaged if it keeps running.',
    'Low-air warning': 'Air brakes need air pressure; low air means the brakes may fail or lock up.',
    'High coolant temperature': 'An overheating engine can seize within minutes if the driver keeps going.',
    'Green cruise control lamp': 'A green lamp only shows a feature is switched on; it is information, not a warning.'
  },
  addOptions: [
    { text: 'Amber check-engine lamp, power and temperature normal', correct: false, why: 'Amber means get it checked soon; with nothing else changed it can usually wait for working hours.' },
    { text: 'Service-due reminder on the dash', correct: false, why: 'A routine service reminder is a planning item for the day team, not a reason to stop.' }
  ]
});
repairExercise('afterhours.m3.l1', 'Which note explains a "wait" decision best?', {
  why: {
    '"Amber, no change': 'It gives the facts, the decision, the reason and the next step, so the morning team can act on it.',
    '"Will wait."': 'A decision with no reason can\'t be checked or defended in the morning.',
    '"Not urgent I think."': 'No facts and no clear decision: the reader can\'t tell what you saw or decided.',
    '"Driver fine."': 'It says the driver is fine but not what was decided about the truck, or why.'
  }
});
repairExercise('afterhours.m3.l1', 'You can\'t tell whether a case can wait.', {
  why: {
    'Escalate with the facts': '"Not sure" is an answer: give the team leader the facts and let them decide.',
    'Decide it can wait': 'Guessing "wait" to avoid a call risks a lost load or an unsafe truck by morning.',
    'Approve a repair': 'Agents never approve spending, even to be on the safe side.',
    'Ask the driver to decide': 'The driver gives you the facts; the decision belongs to your team leader.'
  }
});

repairExercise('afterhours.m3.l2', 'What should you have before calling the team leader?', {
  why: {
    'Unit, location, what happened': 'The leader needs to know which truck, where it is and what went wrong.',
    'Why it can\'t wait': 'The reason is what justifies spending tonight instead of waiting for the morning.',
    'Vendor, service, estimate': 'With the vendor, price and ETA in hand, the leader can decide in one call.',
    'Other options and the load impact': 'A tow, a swap or waiting gives the leader something to compare the repair against.',
    'An EFS code already issued': 'Codes come only after approval, and only from the team leader, never before the call.'
  },
  addOptions: [
    { text: 'The vendor\'s go-ahead to start work now', correct: false, why: 'Work must not start before approval; ask the vendor only for the estimate and the ETA.' },
    { text: 'A promise to the driver that the repair is approved', correct: false, why: 'Promising an approval you can\'t give sets up a bill that nobody signed off.' }
  ]
});
repairExercise('afterhours.m3.l2', 'May this go in a case note?', {
  why: {
    '"Approved 02:05': 'Who approved, when and how much is the decision record the morning team checks the invoice against.',
    'The EFS code': 'A payment code works like cash: anyone who reads the note could spend it.',
    '"Payment arranged by team leader"': 'It shows payment was handled without exposing the code itself.',
    'A card PIN': 'A PIN unlocks a card; it never goes in notes, chats or texts.'
  },
  categories: ['Okay', 'Never: payment detail', 'Leave out: private data'],
  answers: { 'The EFS code': 'Never: payment detail', 'A card PIN': 'Never: payment detail' },
  addItems: [
    { text: 'The driver\'s home address', answer: 'Leave out: private data', why: 'The case doesn\'t need it and it is private; the driver ID is enough to identify the driver.' },
    { text: 'The driver\'s personal cell number', answer: 'Leave out: private data', why: 'Personal numbers stay out of notes; use the work callback number on file.' }
  ]
});
repairExercise('afterhours.m3.l2', 'Who may approve after-hours service that can\'t wait?', {
  why: {
    'The after-hours team leader': 'After hours, the after-hours team leader approves, or the maintenance team leader if the first can\'t be reached.',
    'The agent': 'The agent gathers facts and gets estimates but never approves spending.',
    'The vendor': 'A vendor approving its own job would decide its own bill; approval stays with your company.',
    'The driver': 'Drivers report the problem; they don\'t approve company spending.'
  }
});

repairExercise('afterhours.m4.l1', 'Decide for each reefer problem.', {
  categories: ['Escalate now', 'Driver checks fuel and switch first', 'Can wait for working hours'],
  addItems: [
    { text: 'Loaded produce, unit stopped, reefer fuel gauge reads empty', answer: 'Driver checks fuel and switch first', why: 'An empty reefer tank is a common, easy cause: fuel and restart before paying for a vendor, and tell your team leader.' },
    { text: 'Display dark after the driver bumped the reefer control panel', answer: 'Driver checks fuel and switch first', why: 'A unit switched off by accident may only need turning back on in the right mode.' }
  ]
});

repairExercise('afterhours.m4.l2', 'Which hours rule applies?', {
  why: {
    'Waiting for road service': 'The 14-hour window keeps running from when the driver came on duty, even while they wait.',
    'Driver has driven 8 hours': 'After 8 hours of driving, a 30-minute break is needed before driving any more.',
    'Total driving after 10 hours off': 'After 10 hours off duty, the driver may drive up to 11 hours in total.'
  }
});
repairExercise('afterhours.m4.l2', 'Is each okay to say?', {
  why: {
    '"How many hours': 'Asking for the hours is how every plan starts, and it puts no pressure on the driver.',
    '"Push through': 'Pressuring a driver to keep going against the rules is coercion, banned by 49 CFR 390.6.',
    '"If you\'re too tired': 'It supports a safe choice and puts the replanning on the desk, not the driver.',
    '"Just log it as off duty."': 'Asking a driver to log work as off duty is asking them to falsify their log.'
  },
  categories: ['Okay', 'Never', 'Leave to safety or compliance'],
  addItems: [
    { text: '"I\'ll sort out the error in your log tonight."', answer: 'Leave to safety or compliance', why: 'The night desk doesn\'t touch logs; log questions and edits go to safety or compliance.' },
    { text: '"You can use the 2-hour bad-weather extension tonight."', answer: 'Leave to safety or compliance', why: 'The adverse driving extension has conditions; the driver and safety decide, not the desk.' }
  ]
});
repairExercise('afterhours.m4.l2', 'Where do you get the driver\'s exact hours left?', {
  why: {
    'The driver and their ELD': 'The driver and the ELD have the real hours used and the hours left.',
    'Your estimate from the trip': 'A guess from the trip can be hours off and lead to a plan that breaks the rules.',
    'Dispatch\'s plan': 'The plan may be out of date after the breakdown and the wait for road service.',
    'The vendor': 'The vendor knows the repair, not how long the driver has been on duty.'
  }
});

repairExercise('afterhours.m5.l1', 'Is each line a fact or a guess?', {
  categories: ['Fact', 'Guess (label it or leave it out)', 'Labelled judgment'],
  answers: { 'Probably the turbo again': 'Guess (label it or leave it out)', 'Vendor will likely be late': 'Guess (label it or leave it out)' },
  addItems: [
    { text: 'Agent\'s note: likely the same fault as case 4410', answer: 'Labelled judgment', why: 'Marked as the agent\'s view, so readers know it is a judgment and not a fact.' },
    { text: 'Agent\'s note: may need a new belt; technician to confirm', answer: 'Labelled judgment', why: 'A judgment that is labelled and says who will confirm it is fine in a note.' }
  ]
});
repairExercise('afterhours.m5.l1', 'Which part of the note is each line?', {
  why: {
    'Driver: "air line burst"': 'What the driver reported is a fact, kept in their own words.',
    '02:00 called Delta Mobile': 'Something you did, with its time, belongs under actions.',
    '02:05 team leader approved': 'Who decided what, and when, belongs under decisions.',
    'Invoice to check': 'It still has to be done, so it is an open item for the day team.'
  }
});
repairExercise('afterhours.m5.l1', 'What never goes in a case note?', {
  why: {
    'EFS or payment codes': 'Payment codes work like cash: anyone who reads the note could spend them.',
    'Passwords': 'A password in a note lets anyone with access to the case into that system.',
    'Driver\'s home address or license number': 'Private details the case doesn\'t need, and useful for identity theft.',
    'Opinions about people': 'Opinions are unfair to the people involved and aren\'t facts anyone can act on.',
    'Vendor name and ETA': 'The vendor and the ETA are exactly what the next person needs to follow up.'
  },
  addOptions: [
    { text: 'Who approved the repair, and when', correct: false, why: 'The approval record belongs in the note: the invoice is checked against it.' },
    { text: 'Box temperature readings with their times', correct: false, why: 'Readings with times are facts the morning team needs to judge the reefer.' }
  ]
});
repairExercise('afterhours.m5.l1', 'Sort each line.', {
  why: {
    '"Driver says the fuel gauge': 'The driver\'s report, written as theirs, is a fact you can record.',
    '"Driver ran out of fuel on purpose."': 'An accusation about a person is an opinion, not a fact: leave it out of the note.',
    '"Box 38°F at 02:10."': 'A reading with its time is a fact anyone can check later.',
    '"Probably the compressor."': 'A diagnosis guess: label it as your view or leave the diagnosis to the technician.'
  },
  categories: ['Fact', 'Guess', 'Leave out: opinion about a person'],
  answers: { '"Driver ran out of fuel on purpose."': 'Leave out: opinion about a person' },
  addItems: [
    { text: '"Driver is useless with reefers."', answer: 'Leave out: opinion about a person', why: 'An insult is not a fact and never belongs in a case note others will read.' }
  ]
});
repairExercise('afterhours.m5.l1', 'When do you write the note?', {
  why: {
    'As the call happens': 'Writing during the call keeps the times and the details exact.',
    'At the end of the shift': 'By the end of the shift, memory has lost the times and the numbers.',
    'Only if the case is closed': 'Open cases need notes most, because someone else must pick them up.',
    'The next day': 'By then the day team has already started without your facts.'
  }
});

repairExercise('afterhours.m5.l2', 'What does this block still need?', {
  addOptions: [
    { text: 'The night agent\'s personal cell number', correct: false, why: 'Name a role or team to pick it up; personal numbers stay out and go stale when people are off.' },
    { text: 'A line on how busy the night was', correct: false, why: 'How the night felt doesn\'t help the day team act on this case.' }
  ]
});
repairExercise('afterhours.m5.l2', 'Is each "who picks it up" line good or weak?', {
  why: {
    'Who: Maintenance desk': 'A named team that is staffed in the morning can pick the case up at once.',
    'Who: call Dave': 'It ties the case to one person\'s personal phone, and Dave may be off today.',
    'Who: Dispatch (load': 'A role plus the load it concerns, so the right dispatcher acts on it.',
    'Who: someone in the morning': '"Someone" means nobody owns it, so it gets forgotten.'
  },
  categories: ['Good', 'Weak: vague or personal', 'Wrong owner'],
  answers: { 'Who: call Dave': 'Weak: vague or personal', 'Who: someone in the morning': 'Weak: vague or personal' },
  addItems: [
    { text: 'Who: Midway Truck Glass', answer: 'Wrong owner', why: 'A vendor quotes and repairs; it can\'t approve or follow up the case for your company.' },
    { text: 'Who: the driver, after their 10-hour break', answer: 'Wrong owner', why: 'Drivers report problems; following up and approving belongs to a company role or team.' }
  ]
});

/* ---------- Advanced: Night Desk Operations ---------- */
repairExercise('afhadvanced.m1.l1', 'Which priority level is each?', {
  why: {
    'Hazmat leak': 'A hazmat leak can hurt people within minutes: 911 first, then the escalation chain.',
    'High-value load parked': 'Theft risk grows the longer the load sits there, but nobody is in danger yet.',
    'Amber warning lamp': 'Nothing gets worse while the truck is parked, so it goes in the morning handoff.',
    'Driver says they feel chest pain': 'Chest pain may be a heart attack, where minutes matter: 911 first.'
  }
});
repairExercise('afhadvanced.m1.l1', 'What goes on each running board line?', {
  why: {
    'Unit and problem': 'One short line saying which truck and what is wrong.',
    'Priority': 'The priority sets the order you work the cases in.',
    'What you are waiting for': 'It shows what is holding the case up: a vendor, police or the driver.',
    'Next check time': 'A check time stops a case being forgotten on a busy night.',
    'The driver\'s home phone': 'Private and not needed on a board other people may see.'
  },
  addOptions: [
    { text: 'The full notes from each call', correct: false, why: 'One line per case keeps the board readable at a glance; details go in the case note.' },
    { text: 'The order the calls came in', correct: false, why: 'Arrival order doesn\'t set priority; the board is sorted by what gets worse fastest.' }
  ]
});
repairExercise('afhadvanced.m1.l1', 'You have three priority 1–3 cases and a fourth arrives.', {
  why: {
    'Call your team leader': 'Asking early lets your leader take cases before anything slips.',
    'Wait until something slips': 'By the time something slips, a driver or a load may already be at risk.'
  }
});
repairExercise('afhadvanced.m1.l2', 'Which details belong in your briefing to the vendor?', {
  addOptions: [
    { text: 'The driver\'s personal cell number for updates', correct: false, why: 'Updates go through the desk that owns the case; the driver\'s personal phone stays private.' },
    { text: 'The EFS code, so they can start at once', correct: false, why: 'Payment is arranged by the team leader after approval, never sent with the briefing.' }
  ]
});
repairExercise('afhadvanced.m1.l2', 'Is each situation fine or a warning sign?', {
  categories: ['Fine', 'Warning sign', 'Ask your team leader first'],
  addItems: [
    { text: 'Every approved vendor is closed; a shop you found online can come', answer: 'Ask your team leader first', why: 'A new vendor needs your team leader\'s yes, and you confirm it through your own lookup.' },
    { text: 'A vendor not on your list, confirmed on a number you looked up', answer: 'Ask your team leader first', why: 'Confirmed is good, but using a vendor outside the list is still your team leader\'s decision.' }
  ]
});

repairExercise('afhadvanced.m2.l1', 'What do you tell the driver?', {
  why: {
    'Cooperate with police': 'Cooperating with police is required, and it protects the driver and the company.',
    'Argue about who caused it': 'Arguing or admitting fault at the scene can hurt the claim; fault is decided later.',
    'Post about it on social media': 'Posts can be used in a claim and may share details safety hasn\'t seen.',
    'Take photos when it\'s safe': 'Photos are evidence safety and the insurer will need, if it is safe to take them.',
    'Leave before police allow it': 'Leaving the scene of a crash before police allow it can be a crime.'
  },
  categories: ['Do', 'Don\'t', 'Only once police allow it'],
  addItems: [
    { text: 'Move the truck out of the lane', answer: 'Only once police allow it', why: 'Police decide when the truck can be moved; moving it early can disturb the scene.' },
    { text: 'Continue the trip to the delivery', answer: 'Only once police allow it', why: 'The driver stays until police release them, and safety may still need to decide on testing.' }
  ]
});
repairExercise('afhadvanced.m2.l1', 'Does this crash need a post-accident test?', {
  why: {
    'Safety decides': 'Safety applies the testing rules, which have strict time limits, so they must hear at once.',
    'Yes, you book a test': 'Arranging tests is safety\'s job; your part is making sure they know fast.',
    'No, only if the driver was cited': 'Not quite: a crash with a death needs a test even without a citation. Safety applies the rules.',
    'Ask the driver if they want one': 'Testing isn\'t the driver\'s choice; the rules and safety decide.'
  }
});

repairExercise('afhadvanced.m2.l2', 'What does the tow company need?', {
  why: {
    'Loaded or empty': 'The weight decides the size of wrecker they must send.',
    'Exact position': 'A truck in a ditch or on its side needs different gear and traffic control.',
    'Whether the truck rolls': 'If it won\'t roll, they need a lift, dollies, or to remove the drive shaft.',
    'Any spill or hazmat': 'A spill or hazmat needs cleanup crews and may need permits.',
    'The driver\'s pay rate': 'Pay has nothing to do with the tow, and it is private.'
  },
  addOptions: [
    { text: 'The dollar value of the load', correct: false, why: 'Value doesn\'t change the equipment and is risky to share; give the load type and weight instead.' },
    { text: 'The EFS code for the job', correct: false, why: 'Payment comes only after your team leader approves, never in the briefing.' }
  ]
});
repairExercise('afhadvanced.m2.l2', 'What does each situation most likely need?', {
  why: {
    'Flat trailer tire': 'A tire can be changed where the truck sits, so no tow is needed.',
    'Front axle bent': 'A bent axle can\'t be fixed on the roadside, and the truck can\'t roll safely.',
    'Engine failure with metal': 'Metal in the oil means internal damage that needs a shop, not a roadside fix.',
    'Dead batteries': 'A jump start or new batteries can be done where the truck is.'
  },
  categories: ['Road service on site', 'Tow', 'Police order the tow'],
  addItems: [
    { text: 'Crash blocks two lanes; police call the tow on their rotation list', answer: 'Police order the tow', why: 'Police choose the tow to clear the road; you record the company, the yard and the release contact.' },
    { text: 'Rollover on a ramp; the trooper has already called a heavy wrecker', answer: 'Police order the tow', why: 'The tow is already ordered by police; tell your team leader and track where the truck and load go.' }
  ]
});
repairExercise('afhadvanced.m2.l2', 'A caller says they have "your truck on the hook"', {
  why: {
    'Tell them to call the driver': 'Passing them to the driver doesn\'t prove who the caller is, and gives them a new target.'
  }
});

repairExercise('afhadvanced.m3.l1', 'Which source answers each question best?', {
  why: {
    'Is the interstate closed': 'State 511 services and DOT maps post official closures as they happen.',
    'Is a blizzard warning': 'The National Weather Service issues the official warnings for the route.',
    'Which of our trucks': 'Telematics shows where each of your trucks is right now.',
    'What does the road look like': 'Only the driver can see what the road actually looks like this minute.'
  }
});
repairExercise('afhadvanced.m3.l1', 'Sort what an agent might say.', {
  why: {
    '"Find a safe place': 'It backs the driver\'s call; in hazardous conditions the driver decides whether to stop.',
    '"Other trucks are getting through': 'Comparing with other trucks pushes the driver to keep going against their own judgment.',
    '"The truck stop at exit 290': 'Useful facts help the driver choose a safe place to stop.',
    '"This delivery can\'t be late': 'Putting the delivery before safety is pressure, which 49 CFR 390.6 forbids.'
  },
  categories: ['Supports', 'Pressure', 'Message for dispatch'],
  addItems: [
    { text: '"T-447 is stopping at exit 290 for weather; the 10:00 delivery is at risk."', answer: 'Message for dispatch', why: 'Dispatch needs the stop and the risk early so the customer can be told.' },
    { text: '"Restart after the road reopens; next check 06:00."', answer: 'Message for dispatch', why: 'A restart estimate lets dispatch move the appointment while there is still time.' }
  ]
});
repairExercise('afhadvanced.m3.l1', 'A driver stops for weather at 23:30.', {
  why: {
    'Unit and exact location': 'Dispatch needs to know which truck and exactly where it stopped.',
    'Reason: weather': 'The reason is what dispatch passes on to the customer.',
    'Expected restart': 'A restart or check time lets dispatch move the appointment.',
    'Your opinion of the driver': 'Not relevant and unfair: the driver made a safe call.'
  },
  addOptions: [
    { text: 'A request that dispatch call the driver to keep going', correct: false, why: 'The driver decides to stop in hazardous conditions; dispatch shouldn\'t pressure them to continue.' },
    { text: 'The full weather forecast for the week', correct: false, why: 'Too much detail: dispatch needs the stop, the reason and the restart time.' }
  ]
});
repairExercise('afhadvanced.m3.l1', 'A driver asks if chains are required on the pass ahead.', {
  why: {
    'Check the state\'s official source': 'Chain rules differ by state and change with conditions, so check the official source.',
    'Say yes, chains are always required': 'Not every state requires chains, and the rules change with conditions.',
    'Say no, chains are only for passenger cars': 'Wrong: states with chain rules apply them to trucks too, often more strictly.',
    'Tell them to ask another driver': 'Another driver\'s memory isn\'t an official source; check the state\'s own.'
  }
});

repairExercise('afhadvanced.m3.l2', 'Is the driver\'s situation a priority case tonight?', {
  categories: ['Call 911 now', 'Priority now', 'Can wait for morning'],
  addItems: [
    { text: 'In 104°F heat, the driver is confused and stops making sense', answer: 'Call 911 now', why: 'Confusion in extreme heat can be heat stroke, a medical emergency: 911 first.' },
    { text: 'In a freezing cab, the driver says they have chest pain', answer: 'Call 911 now', why: 'Chest pain may be a heart attack, where minutes matter: 911 before anything else.' }
  ]
});
repairExercise('afhadvanced.m3.l2', 'Which questions belong in your first call?', {
  why: {
    'Where are you parked': 'Safety comes first: a shoulder or a dark, closed lot needs action tonight.',
    'How are you feeling?': 'Illness or cold injury may need medical help, even 911.',
    'Do you have water': 'Basic needs tell you how long the driver can safely wait.',
    'How many hours': 'Hours left decide tomorrow\'s plan: continue, wait or relay.',
    'Why didn\'t you check the heater': 'Blaming the driver doesn\'t help tonight and makes them less open with you.'
  },
  addOptions: [
    { text: 'Which hotel would you like me to book?', correct: false, why: 'Offering a booking skips approval; bring priced options to your team leader first.' },
    { text: 'Can you keep trying to start the truck?', correct: false, why: 'Keeping a cold driver busy with the truck delays getting them somewhere warm.' }
  ]
});
repairExercise('afhadvanced.m3.l2', 'Which message to your team leader is ready for a decision?', {
  why: {
    '"I booked Lakeview': 'Booking before approval is spending money that isn\'t yours to approve.'
  }
});

repairExercise('afhadvanced.m4.l1', 'How do you handle each request at night?', {
  why: {
    'Where a loaded trailer': 'Share it only with a verified person who needs it for this job.',
    'Change a vendor\'s bank details': 'Payment changes are a classic fraud step; the record owner handles them in working hours.',
    'Gate code for the yard': 'A code opens the yard to anyone: verify by callback before sharing it.',
    'A driver\'s login password': 'Passwords are never shared with anyone, whoever they say they are.',
    'Seal number for a load': 'A seal number can help a thief fake a load: verify, then share only what is needed.'
  },
  categories: ['Verify first', 'Never at night: escalate', 'Never, to anyone'],
  answers: { 'Change a vendor\'s bank details': 'Never at night: escalate', 'A driver\'s login password': 'Never, to anyone' },
  addItems: [
    { text: 'Change a driver\'s phone number on file', answer: 'Never at night: escalate', why: 'Contact changes can divert loads and payments; the record owner makes them in working hours.' },
    { text: 'A one-time login code sent to the driver\'s phone', answer: 'Never, to anyone', why: 'A login code gives access to an account; nobody legitimate ever needs it from you.' }
  ]
});
repairExercise('afhadvanced.m4.l1', 'Which are warning signs in a night call?', {
  why: {
    '"My phone died': 'The most common impersonation opener: it explains away a number you don\'t know.',
    'Pushback against a callback': 'A real caller can wait a few minutes for a callback; an impostor can\'t.',
    'Strong urgency': 'Urgency is used to rush you past your checks.'
  },
  addOptions: [
    { text: 'Caller agrees to wait for a callback on the number on file', correct: false, why: 'Accepting the callback is what a genuine caller does; it is a good sign, not a warning.' },
    { text: 'Caller gives a dispatch reference you can check in the system', correct: false, why: 'Something you can check yourself helps verification; it isn\'t a warning sign on its own.' }
  ]
});

repairExercise('afhadvanced.m4.l2', 'Normal tonight, or a warning sign?', {
  why: {
    'Truck stopped at a planned fuel stop': 'A planned stop of normal length matches the trip plan.',
    'Dropped trailer moving': 'A dropped trailer moving with no tractor assigned suggests someone hooked it and drove off.',
    'Driver texts that they are starting': 'A 10-hour break at a truck stop on the route is expected rest.'
  },
  categories: ['Normal', 'Warning sign', 'Possible duress'],
  addItems: [
    { text: 'Driver calls you "sir" for the first time and gives the wrong unit number', answer: 'Possible duress', why: 'Odd formality and a wrong detail can be a signal: keep the call normal, then escalate at once.' },
    { text: 'Driver uses the company duress code word in a routine check call', answer: 'Possible duress', why: 'A duress code means the driver may be under threat: end the call normally, then call security on-call, and 911 if anyone may be in danger.' }
  ]
});
repairExercise('afhadvanced.m4.l2', 'Sort each event.', {
  why: {
    'Loaded trailer moving': 'A loaded trailer moving with no tractor assigned points to hook-and-go theft.',
    'Tracker goes dark': 'A tracker going dark after an off-route stop suggests it was unplugged or jammed.',
    'Truck parked at its planned': 'Parked where the plan says, for the rest the rules require.',
    'Seal number differs': 'A seal that doesn\'t match the paperwork may mean the load was opened.'
  },
  categories: ['Call 911 first', 'Warning sign', 'Normal'],
  addItems: [
    { text: 'Driver says two men are trying to open the trailer doors', answer: 'Call 911 first', why: 'People may be in danger: 911 with the location, then security on-call. Nobody confronts them.' },
    { text: 'Driver reports someone with a weapon near the truck', answer: 'Call 911 first', why: 'A weapon means danger to life: the driver stays locked in or leaves, and 911 is called.' }
  ]
});
repairExercise('afhadvanced.m4.l2', 'Which should nobody do?', {
  why: {
    'Have a nearby driver follow': 'Following thieves can turn violent or cause a crash; police handle recovery.',
    'Block the thieves': 'Confronting thieves puts lives at risk for the sake of freight.',
    'Post about the theft': 'Details spread, and an insider could warn the thieves.'
  },
  addOptions: [
    { text: 'Record times, positions and every call', correct: false, why: 'A precise timeline is what security and police need; everyone on the response should keep it.' },
    { text: 'Call 911 if anyone may be in danger', correct: false, why: 'Calling 911 when someone may be in danger is always right, before anything else.' }
  ]
});
repairExercise('afhadvanced.m4.l2', 'A driver sounds oddly formal and gives a wrong unit number.', {
  why: {
    'End the call normally': 'A normal tone avoids alerting anyone listening, and escalating at once gets help moving.',
    'Correct the unit number': 'The wrong number may be a deliberate signal; treat it as one.',
    'Wait until they call again': 'If it is duress, every minute counts, so act now.'
  }
});

/* ---------- Expert: Leading After-Hours ---------- */
repairExercise('afhexpert.m1.l1', 'Empty dry van, tractor won\'t start', {
  why: {
    'Tow to the shop tonight': 'A tow tonight costs more than waiting and moves a truck nobody needs until Monday.',
    'Send a relay driver': 'A relay moves a load, but this trailer is empty and nothing needs to move.'
  }
});
repairExercise('afhexpert.m1.l1', 'What should the decision record include?', {
  why: {
    'The options you considered': 'Listing the options shows the decision was weighed, not guessed.',
    'The time of the decision': 'The time shows what was known when, which the review needs.',
    'The decision itself': 'The choice itself, so nobody has to guess what was approved.'
  },
  addOptions: [
    { text: 'Your view of the vendor\'s attitude', correct: false, why: 'Opinions about people aren\'t evidence; record the options and the numbers.' },
    { text: 'The driver\'s home address for the file', correct: false, why: 'Private and irrelevant to the spending decision.' }
  ]
});
repairExercise('afhexpert.m1.l2', 'Good control, or a problem?', {
  why: {
    'Morning check: invoice $380': 'Reconciling code, estimate and invoice catches errors and misuse the next day.'
  },
  categories: ['Good control', 'Problem: fix the process', 'Report at once'],
  answers: {
    'Code posted in the night team group chat': 'Report at once',
    'Amount raised after a text': 'Problem: fix the process'
  },
  addItems: [
    { text: 'The same person issues the code and checks it the next morning', answer: 'Problem: fix the process', why: 'No separation of duties: nobody independent checks the issuer\'s work.' },
    { text: 'A code was read out to the wrong vendor by mistake', answer: 'Report at once', why: 'Tell the account owner now so the code can be cancelled before anyone uses it.' }
  ]
});
repairExercise('afhexpert.m1.l2', 'Sort each request.', {
  why: {
    'Vendor asks for a code before arriving': 'Asking for payment before arriving is a listed red flag for fraud.',
    'Payee differs': 'A different payee may mean the payment is being diverted.',
    'Request by text to raise': 'A text can come from anyone: verify by phone and get a written estimate.',
    'Confirmed vendor, approved amount': 'Every control was followed, so this is the normal case.'
  },
  categories: ['Red flag', 'Normal', 'Needs a new approval'],
  addItems: [
    { text: 'Vendor calls from its listed number: job is bigger, revised estimate emailed', answer: 'Needs a new approval', why: 'A genuine change still needs the approver to decide on the new amount and record it.' },
    { text: 'Tow needs an extra hour on scene beyond the quote', answer: 'Needs a new approval', why: 'Extra time means extra cost; get it in writing and have the approver decide before it is paid.' }
  ]
});
repairExercise('afhexpert.m1.l2', 'What goes in the note about a code?', {
  why: {
    'Who issued it': 'It shows who issued the code, so questions go to the right person.',
    'When': 'The time links the code to the case timeline.'
  },
  addOptions: [
    { text: 'The vendor\'s bank account details', correct: false, why: 'Bank details aren\'t needed and are sensitive; the payee and amount are enough.' },
    { text: 'The card PIN that was used', correct: false, why: 'A PIN unlocks payment and never goes in a note.' }
  ]
});
repairExercise('afhexpert.m1.l2', 'You realise a code was posted in a group chat.', {
  why: {
    'Follow procedure now': 'Reporting it at once lets the account owner cancel the code before anyone uses it.',
    'Ask the chat members': 'Asking who copied it doesn\'t stop anyone spending it.'
  }
});
repairExercise('afhexpert.m1.l2', 'Why does someone other than the issuer check the reconciliation?', {
  why: {
    'Because the issuer is off shift': 'Shift times aren\'t the point; an independent check is, even if the issuer were there.',
    'Because the vendor asks': 'Vendors don\'t set your internal controls; separation of duties is your company\'s check.',
    'To share the workload': 'Sharing work may happen, but the point is an independent check on the issuer.'
  }
});
repairExercise('afhexpert.m2.l1', 'Which problems must be fixed before the holiday?', {
  addOptions: [
    { text: 'The roster uses initials instead of full names', correct: false, why: 'Initials are fine if everyone knows who they are; it isn\'t a coverage gap.' },
    { text: 'The vendor list was updated on Monday', correct: false, why: 'A recent update is good news, not a problem to fix.' }
  ]
});
repairExercise('afhexpert.m2.l2', 'Which belong in a one-page after-hours procedure?', {
  why: {
    'The record or template': 'A template line makes every agent\'s notes complete and consistent.'
  },
  addOptions: [
    { text: 'Every past incident, in full detail', correct: false, why: 'Full histories bury the steps; keep one short example from your own fleet.' },
    { text: 'General advice to use good judgment', correct: false, why: '"Use judgment" with no examples doesn\'t help a tired agent decide.' }
  ]
});
repairExercise('afhexpert.m2.l2', 'Does it belong on a one-page procedure?', {
  why: {
    'Safety questions first': 'Every procedure starts with safety, before any other step.',
    'What the agent may do': 'It says plainly what the agent may do alone, so nobody waits or overreaches.',
    'Escalation chain and wait time': 'Who to call next, and when, removes guesswork when nobody answers.',
    'Company history of the fleet': 'Nobody needs company history on a call at 03:00.'
  },
  categories: ['On the page', 'Leave off', 'Teach in training instead'],
  addItems: [
    { text: 'How a reefer unit works inside', answer: 'Teach in training instead', why: 'Useful background, but it belongs in training, not on a checklist used at 03:00.' },
    { text: 'A long walk-through of last month\'s hardest case', answer: 'Teach in training instead', why: 'Talk it through in training; the page keeps only a one-line example.' }
  ]
});
repairExercise('afhexpert.m2.l2', 'Agents keep escalating the same unclear case.', {
  why: {
    'Add an example': 'An example from your own fleet answers the exact case agents keep asking about.',
    'Make the procedure longer': 'Length isn\'t clarity; more general rules leave the unclear case unclear.',
    'Leave it, since leaders': 'Leaders keep getting woken for a question the guide could answer.'
  }
});
repairExercise('afhexpert.m3.l1', 'Is each action a weak or a strong fix?', {
  why: {
    'Send a reminder email': 'Reminders fade within days; nothing about the work itself changes.'
  },
  categories: ['Weak (person-level)', 'Strong (system-level)', 'Not a fix: blame'],
  addItems: [
    { text: 'Put a written warning in the agent\'s file', answer: 'Not a fix: blame', why: 'Punishment makes people hide mistakes and changes nothing for the next agent.' },
    { text: 'Name the agent in an email to the whole team', answer: 'Not a fix: blame', why: 'Public blame stops people reporting problems, so the next one stays hidden.' }
  ]
});
repairExercise('afhexpert.m3.l1', 'Sort each fix.', {
  why: {
    'Reefer guide with temperature': 'A guide with thresholds helps every agent on every shift, not just one.'
  },
  categories: ['Weak (person)', 'Strong (system)', 'Follow-up check'],
  addItems: [
    { text: 'Check the next 20 reefer cases against the new guide', answer: 'Follow-up check', why: 'Shows whether the change actually worked, which is the last step of the review.' },
    { text: 'Compare missed callbacks before and after the change', answer: 'Follow-up check', why: 'Before-and-after numbers show whether the fix solved the problem.' }
  ]
});
repairExercise('afhexpert.m3.l1', 'Sort each line for the "What happened" step.', {
  why: {
    '"Handoff at 06:50': 'Taken from the handoff record, so anyone can check it.',
    '"The agent didn\'t care."': 'It blames a person\'s attitude, which makes people hide mistakes.',
    '"Leader\'s phone': 'Phone records show the missed calls and their times.',
    '"The night was badly run."': 'An overall opinion with no facts anyone can check.'
  },
  categories: ['Fact', 'Judgment', 'Blame (leave out)'],
  answers: { '"The agent didn\'t care."': 'Blame (leave out)' },
  addItems: [
    { text: '"The leader ignored us."', answer: 'Blame (leave out)', why: 'Blames a person; the fact is the missed calls, which the phone records show.' },
    { text: '"The vendor was probably slow."', answer: 'Judgment', why: 'A guess; the record should show the vendor\'s ETA and arrival time instead.' }
  ]
});
repairExercise('afhexpert.m3.l1', 'What is worth reviewing?', {
  why: {
    'Incidents that went wrong': 'Finding the system cause stops the same failure happening again.',
    'Good calls': 'Good calls show what works, so it can be taught to every shift.',
    'Rumours about who was to blame': 'Rumours aren\'t facts and turn a review into blame.'
  },
  addOptions: [
    { text: 'Which agent to discipline for the loss', correct: false, why: 'A blameless review looks for system causes, not someone to punish.' },
    { text: 'The agents\' personal phone records', correct: false, why: 'Private and not needed; the desk\'s own phone records give the timeline.' }
  ]
});
repairExercise('afhexpert.m3.l2', 'What does each measure show?', {
  why: {
    'Time from first call': 'Time to first action shows how fast the desk responds.',
    'Share of cases with a complete note': 'Complete notes show the quality of the information passed on.',
    'Spend later judged avoidable': 'Avoidable spend shows how well night spending is controlled.',
    'Promised callbacks kept': 'Kept callbacks show drivers can rely on the desk.'
  }
});
repairExercise('afhexpert.m3.l2', 'Sort each pattern.', {
  why: {
    'Notes incomplete for three months': 'Three months of the same gap is a pattern: fix the procedure or the training.',
    'One expensive tow': 'A single costly night gets a case review, not a new rule.',
    'Callbacks missed most weekends': 'A weekend pattern points to staffing or workload on those nights.',
    'One late handoff': 'One late handoff is reviewed on its own; one night isn\'t a trend.'
  },
  categories: ['Trend', 'One night', 'Not a useful measure'],
  addItems: [
    { text: 'Average number of words per case note', answer: 'Not a useful measure', why: 'Length isn\'t completeness; a long note can still miss key fields.' },
    { text: 'Agents ranked by how few escalations they made', answer: 'Not a useful measure', why: 'It rewards holding back calls, including the ones that should go up.' }
  ]
});
repairExercise('afhexpert.m3.l2', 'You want to track "complete notes".', {
  why: {
    'Define which key fields': 'Agree which fields make a note complete before counting anything.',
    'Start counting and define it later': 'Counting before defining makes the numbers impossible to compare.',
    'Ask agents to rate their own notes': 'Self-ratings without a definition vary by agent and mean little.',
    'Count the words': 'A long note can still miss key fields; length isn\'t completeness.'
  }
});
repairExercise('afhexpert.m3.l2', 'Monthly results are in.', {
  why: {
    'Keep them with managers': 'Agents can\'t improve what they never see; share the results.',
    'Rank agents by number of escalations': 'Ranking by escalations punishes the calls that should go up.',
    'Wait a full year': 'A year is too long; look monthly so trends are caught early.'
  }
});
