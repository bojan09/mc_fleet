/* ===========================================================================
   AUDIT — Maintenance Advanced (December 2026 accuracy and clarity pass)
   Runs after the lesson depth module and before the last plain-language
   pass. What it does, lesson by lesson:
   - every practice exercise whose feedback was a two- or three-word note
     now says WHY, in plain words a new coordinator learns from;
   - multi-selects with a single wrong option get realistic wrong options;
   - two-way sorts get a real third category where the lesson teaches one;
   - knowledge checks that repeated an earlier check in the same lesson
     now test a different point the lesson teaches (same position, so ids,
     progress and review lists are kept).
   Fact fixes that are single literals live in the lesson's own source file.
   Units, shops and numbers are invented for training.
   =========================================================================== */

/* ---------- 1.1 PM Schedules and Intervals ---------- */
repairExercise('advanced.m1.l1', 'Match each unit to the best PM trigger.', { why: {
  'Over-the-road tractor': 'Steady highway miles wear the engine evenly, so miles are a fair measure of wear.',
  'Trailer that sits': 'It barely moves, so a mileage trigger could go years; a date keeps it serviced and inspected.',
  'Reefer unit': 'The reefer engine runs while the trailer is parked, so only its own hours show its wear.',
  'Truck running PTO': 'The engine works hard driving the pump or crane while the truck stands still, so miles miss that wear.'
} });
repairExercise('advanced.m1.l1', 'Which PM level usually includes each item?', { why: {
  'Oil and filter, lube': 'This is the basic PM A service every tractor gets most often.',
  'Valve adjustment': 'Valve adjustment is a longer, less frequent job, so it sits in the comprehensive PM C.'
} });
repairExercise('advanced.m1.l1', 'Why does a planned PM usually cost less than a reactive repair?', { why: {
  'Failures come at a worse time': 'A failure adds a tow, roadside premiums, downtime and a late load to the same part price.',
  'Shops give large discounts': 'Planned work may be cheaper to book, but the big saving is avoiding everything around a failure.',
  'PMs remove the need': 'The annual inspection is a separate legal requirement that still applies to every unit.',
  'Drivers prefer planned stops': 'True, but driver preference is not why the cost is lower.'
} });

/* ---------- 1.2 Service History and Overdue Maintenance ---------- */
repairExercise('advanced.m1.l2', 'Which status fits?', { why: {
  'Not due for months': 'Nothing to book yet; keep an eye on it in the weekly review.',
  'Within the next 2,000': 'This is the planning window: fit it around loads and home time now.',
  'At interval now': 'It has reached its interval, so book it in this week before it goes overdue.',
  'Past interval': 'Overdue units go to the top of the board; escalate if something blocks them.'
} });
repairExercise('advanced.m1.l2', 'Match the reason a unit is overdue to the fix.', { why: {
  'Truck kept on long runs': 'Dispatch controls its loads, so only a plan with dispatch frees it for the shop.',
  'Driver missed the appointment': 'Ask the driver what happened before rebooking, or the same miss repeats.'
} });
repairExercise('advanced.m1.l2', 'What can service history tell you?', {
  why: {
    'What is coming due': 'Dates and mileage of past services show when the next one falls due.',
    'What keeps failing': 'The same repair appearing again and again points to a root cause not yet fixed.',
    'What might be under warranty': 'A part fitted recently may still be covered, so check before paying again.',
    'Which driver caused': 'History records what was done to the truck, not who caused a failure.'
  },
  addOptions: [
    { text: 'How long the next repair will take at the shop', correct: false, why: 'History shows past work; the ETR comes from the shop\'s diagnosis and parts.' }
  ]
});
fixCheck('advanced.m1.l2', 3, 'Why does an expired annual inspection outrank', {
  t: 'scenario',
  q: 'T-130\'s PM is due in about 2,000 miles and it is on loads all week. Its driver is home Saturday near the terminal shop. What do you do?',
  o: ['Book the PM for Saturday during home time and tell dispatch now', 'Wait until it reaches the interval, then pull it off a load', 'Leave it: due-soon units need no action until they\'re due', 'Ask the driver to skip home time so the PM can be done'],
  a: 0,
  e: 'Due soon is the planning window: fitting the PM into home time near a shop loses no load. Waiting until it is due forces it off a paying load, doing nothing lets it slip overdue, and taking a driver\'s home time costs goodwill when a free slot already exists.'
});

/* ---------- 2.1 Warning Lights, Messages and DTCs ---------- */
repairExercise('advanced.m2.l1', 'How urgent is each lamp?', { why: {
  'CHECK ENGINE': 'Amber means attention needed: book a diagnosis soon and watch for any change.',
  'DEF warning': 'An amber DEF warning needs action, such as a refill, before the engine limits power.',
  'A system is on': 'Green or blue only tells the driver a system is working, such as cruise control.'
} });
repairExercise('advanced.m2.l1', 'What do you collect with a code?', {
  why: {
    'Exact SPN and FMI': 'The full code tells the shop what is affected and how, not just "a DPF code".',
    'Active or inactive': 'Active means it is happening now; inactive is stored history from earlier.',
    'Derate or speed limit': 'A derate decides whether the truck can keep the load moving at all.',
    'When it started': 'Timing and what the driver was doing help the technician find the cause.',
    'The driver\'s guess': 'A guess at the part is not a diagnosis; the technician tests first.'
  },
  addOptions: [
    { text: 'A cleared code, so the dash is blank for the shop', correct: false, why: 'Never ask a driver to clear codes: the technician needs them to diagnose.' }
  ]
});
repairExercise('advanced.m2.l1', 'The vendor wants to fit a new sensor', { why: {
  'Clear the code': 'Clearing the code hides the problem without testing or fixing anything.',
  'Order two sensors': 'That buys parts before anyone has tested whether the sensor is at fault.'
} });
fixCheck('advanced.m2.l1', 3, 'What does the SPN part of a J1939 code tell you?', {
  t: 'scenario',
  q: 'T-412\'s fault list at 06:40: SPN 100 FMI 1, oil pressure low, red STOP lamp, active; SPN 3251 FMI 0, DPF pressure high, amber, active 4 times; a battery-voltage code, inactive, from 12 days ago. What do you act on first?',
  o: ['The oil pressure code: active with a red lamp, so the truck stops safely now', 'The DPF code: it has come back four times, so it is the bigger problem', 'The battery code: low voltage can set false codes on the other sensors', 'None yet: ask the driver to clear the codes and see which return'],
  a: 0,
  e: 'Lamp and status come first: an active code with a red STOP lamp for low oil pressure can wreck the engine in minutes, so the driver stops safely and you arrange service. The repeating DPF code needs booking soon, but it is amber. The inactive battery code is history for the next PM, and clearing codes destroys what the technician needs.'
});

/* ---------- 2.2 Symptoms, Root Causes and Diagnostic Reports ---------- */
repairExercise('advanced.m2.l2', 'Classify each statement.', {
  categories: ['Symptom', 'Code', 'Cause'],
  addItems: [
    { text: 'SPN 3251 FMI 0, stored as active', answer: 'Code', why: 'A code is the engine computer\'s report: it points where to look, but it is not the cause.' },
    { text: 'Telematics alert: DPF differential pressure high', answer: 'Code', why: 'A reading flagged by the computer is data to test, not a confirmed cause.' }
  ]
});
repairExercise('advanced.m2.l2', 'Sort each item.', {
  why: {
    'Low power': 'The driver notices it; it is the effect, not what produced it.',
    'Failed outlet temperature sensor': 'The failed sensor stopped the regens, which produced the other problems.',
    'Amber DPF lamp': 'A lamp is something the driver sees, so it is a symptom.',
    'Cracked hose': 'A physical fault the technician finds that produces symptoms like low power.'
  },
  categories: ['Symptom', 'Finding', 'Cause'],
  addItems: [
    { text: 'Inspection shows the DPF heavily loaded with soot', answer: 'Finding', why: 'The technician sees it, but it is a result: something else made the DPF load up.' },
    { text: 'Technician confirms the forced regen keeps aborting', answer: 'Finding', why: 'A test result on the way to the cause; why the regen aborts is still the question.' }
  ]
});
repairExercise('advanced.m2.l2', 'Is each question yours to ask?', {
  why: {
    'What is confirmed versus': 'Confirmed versus still tested tells you how firm the plan and the ETR are.',
    'Are parts in stock?': 'Parts on hand or days away is often what sets the ETR.',
    'How exactly will you test': 'Test methods are the technician\'s job and responsibility; stay in your lane.',
    'Is this related to a prior repair?': 'A link to earlier work can mean a repeat failure or a warranty claim.'
  },
  categories: ['Coordinator question', 'Technician\'s job', 'Dispatch\'s decision'],
  addItems: [
    { text: 'Should the load go on another truck if the regen fails?', answer: 'Dispatch\'s decision', why: 'You give dispatch both ETRs; dispatch decides whether to move the load.' },
    { text: 'Should the customer\'s delivery appointment be moved?', answer: 'Dispatch\'s decision', why: 'Dispatch owns the customer promise and plans it from your ETR.' }
  ]
});
repairExercise('advanced.m2.l2', 'Before release, which question still matters most?', { why: {
  'Which brand of sensor': 'The parts brand is the shop\'s call and does not affect whether it is safe.',
  'Could you test the sensor': 'Test methods belong to the technician, not the coordinator.',
  'Can the invoice be split': 'Splitting an invoice has nothing to do with release, and it dodges approval limits.'
} });
fixCheck('advanced.m2.l2', 4, 'The report has a plan A and a plan B.', {
  t: 'scenario',
  q: 'The shop calls: T-120\'s new sensor is fitted, the regen worked, and they want to release it. What do you ask before telling dispatch it is ready?',
  o: ['Are there other findings, and is it safe to operate now?', 'Which brand of sensor did you fit, and why that one?', 'Could the sensor have been tested a different way?', 'Can the invoice be split into two smaller parts?'],
  a: 0,
  e: 'Before release, the coordinator\'s question is whether the unit is safe to operate and whether anything else was found. The sensor brand and the test method are the technician\'s call, and splitting an invoice dodges approval limits rather than telling you anything about release.'
});

/* ---------- 2.3 Aftertreatment Deep Dive ---------- */
repairExercise('advanced.m2.l3', 'Match each description.', { why: {
  'Soot burns off on a steady': 'Long highway runs keep the exhaust hot enough to burn soot without any help.',
  'Started while the truck is stationary': 'A parked regen runs with the truck stopped and takes time out of the driver\'s day.'
} });
repairExercise('advanced.m2.l3', 'A DPF keeps loading after regens.', {
  why: {
    'A sensor': 'A bad sensor can stop regens from running or finishing, so soot builds up.',
    'An injector': 'A leaking or worn injector makes extra soot that the DPF has to catch.',
    'An EGR problem': 'A faulty EGR system changes combustion and can add soot.',
    'The duty cycle': 'Idling and short hauls keep the exhaust too cool to burn soot off.',
    'The colour of the DEF cap': 'The cap colour has nothing to do with how the engine runs.'
  },
  addOptions: [
    { text: 'The DEF tank being only half full', correct: false, why: 'DEF is used by the SCR after the DPF; its level does not add soot.' }
  ]
});
repairExercise('advanced.m2.l3', 'The driver wants to skip a requested parked regen.', { why: {
  'Do it now': 'A short parked regen now protects the trip from a derate later.',
  'Clear the code at the next': 'Clearing a code is not a repair; the DPF is still loaded.',
  'Skip it this once': 'Ignoring a regen request can bring a derate long before next week.'
} });

/* ---------- 3.1 Anatomy of an Estimate ---------- */
repairExercise('advanced.m3.l1', 'Sort each item.', { why: {
  '3.5 h @ $185/h': 'Hours times the shop rate is how every labor line is built.',
  'Water pump assembly': 'The part itself goes on its own parts line, separate from labor.',
  'Refundable when old pump': 'A core charge is a deposit you get back when the old part is returned.',
  'Fluid disposal': 'Disposal is an environmental fee, not a part or labor.'
} });
repairExercise('advanced.m3.l1', 'What do you ask about parts?', {
  why: {
    'What warranty comes with it?': 'The warranty decides who pays if the part fails again.',
    'Is the price close to typical?': 'A price far from normal is worth a polite question before approving.',
    'Which technician will fit it?': 'Who does the work inside the shop is the shop\'s decision, not yours.'
  },
  addOptions: [
    { text: 'Which employee placed the parts order', correct: false, why: 'Who ordered it inside the shop does not change price, life or warranty.' }
  ]
});
repairExercise('advanced.m3.l1', 'Shop B bills 2.0 h of diagnostics', { why: {
  'Approve it, since diagnostic time': 'Diagnostics are legitimate, but paying twice for the same diagnosis is not.',
  'Pay half, as a compromise': 'Ask why first; a short check of Shop A\'s findings may be all that is needed.'
} });

/* ---------- 3.2 Additional Repairs, Approvals and Warranty ---------- */
repairExercise('advanced.m3.l2', 'Sort each finding.', { why: {
  'Brake lining below minimum': 'Worn brakes make the truck unsafe, so it cannot be released until fixed.',
  'Minor oil seep': 'A small seep can wait for the next PM if the shop says it is safe; document it.',
  'All belts "while we\'re in there"': 'Belts at low mileage should still be good, so ask for evidence first.'
} });
repairExercise('advanced.m3.l2', 'What does every approval record show?', {
  why: {
    'Who approved': 'A name shows who took responsibility for the spend.',
    'When': 'The time shows the approval came before the work, not after.',
    'How much': 'The amount lets you check the invoice against what was approved.',
    'The shop\'s opinion of the driver': 'Opinions about people have no place in an approval record.'
  },
  addOptions: [
    { text: 'The technician\'s hourly pay', correct: false, why: 'What the shop pays its staff is the shop\'s business, not part of approval.' }
  ]
});
repairExercise('advanced.m3.l2', 'Before approving, what do you check for warranty?', {
  why: {
    'Vehicle age and mileage': 'Age and miles decide whether the base vehicle warranty still applies.',
    'Component warranty terms': 'Some parts, such as engines, carry their own extended coverage.',
    'Whether the part was replaced recently': 'A recent repair may still be under the shop\'s parts and labor warranty.',
    'The shop\'s hourly rate': 'The rate matters for cost, but it says nothing about warranty.'
  },
  addOptions: [
    { text: 'Which driver usually runs the truck', correct: false, why: 'Warranty depends on the vehicle, the part and its history, not the driver.' }
  ]
});
repairExercise('advanced.m3.l2', 'A repair is over your approval limit.', { why: {
  'Send it to the manager': 'The limit exists so a manager decides larger spends; route it straight away.',
  'Approve it and tell': 'Approving over your limit is acting beyond your authority, even if the call is right.',
  'Hold it until the manager': 'The truck sits idle while the estimate waits; route it now.'
} });

/* ---------- 4.1 Finding and Choosing Repair Facilities ---------- */
repairExercise('advanced.m4.l1', 'Which vendor type fits?', { why: {
  'Company terminal shop': 'Your own shop costs least and you control its schedule, but only at your terminals.',
  'Warranty authority': 'Dealers have factory tools and can do warranty work for their brand.',
  'Often faster and cheaper': 'Independents often start sooner for general work, but check their capabilities.',
  'Comes to the unit': 'Mobile service fixes light jobs on site but has no lift for heavy work.'
} });
repairExercise('advanced.m4.l1', 'Which area does each question check?', { why: {
  'How many units are ahead?': 'The queue tells you when work can actually start.',
  'Can you get the likely parts': 'A shop that starts today but waits days for parts is not fast.',
  'After-hours premium?': 'Night and weekend premiums change the real price of the job.',
  'When will I hear the diagnosis?': 'A named contact and a time keep you from chasing the shop.'
} });
repairExercise('advanced.m4.l1', 'Shop A is 10 mi with a 3-day backlog', { why: {
  'Compare total downtime': 'A longer tow to a shop that starts today usually beats three days waiting nearby.',
  'Choose Shop A because': 'The short tow saves little next to three days of waiting.',
  'Choose by which shop answers': 'Who picks up first says nothing about when the truck is fixed.'
} });
repairExercise('advanced.m4.l1', 'An emissions repair is covered by engine warranty.', { why: {
  'Dealer, to keep': 'Warranty work generally needs an authorized dealer, or the claim can be refused.',
  'Mobile service, to save': 'An emissions repair needs shop tools and warranty authority, not a mobile truck.',
  'Whichever shop quotes': 'Under warranty the maker pays, so the labor rate is not the deciding factor.'
} });
fixCheck('advanced.m4.l1', 4, 'A shop says "we work on those all the time."', {
  t: 'scenario',
  q: 'Shop B can start on T-131 in an hour and has the software for its engine. The likely fix is a turbo actuator. What else do you ask before sending the truck?',
  o: ['Do you stock the actuator, or how fast can you get one?', 'Can you lower your labor rate if we send more work?', 'Can a mobile tech come to the truck instead of a tow?', 'Can you skip the diagnosis since we know the part?'],
  a: 0,
  e: 'Parts is one of the five shop questions: a shop that starts in an hour but waits two days for the part isn\'t fast. Bargaining on rate can come later, a turbo actuator job is shop work rather than mobile work, and skipping the diagnosis means fitting parts on a guess.'
});

/* ---------- 4.2 Mobile Service, Towing and Geographic Coverage ---------- */
repairExercise('advanced.m4.l2', 'Select all the information you should give when ordering a tow.', {
  addOptions: [
    { text: 'The load\'s delivery appointment time', correct: false, why: 'Dispatch needs the appointment; the tow company needs location, weight, problem and billing.' }
  ]
});
repairExercise('advanced.m4.l2', 'Sort each job.', { why: {
  'Flat steer tire': 'A tire change is classic mobile work: done at the truck, no lift needed.',
  'Transmission failure': 'Major drivetrain work needs a lift and heavy tools in a shop.',
  'Dead battery': 'A jump start or a new battery is done on the spot.',
  'Complex aftertreatment repair': 'It needs diagnostic software, a lift and often DPF removal, so it is shop work.'
} });
repairExercise('advanced.m4.l2', 'The preferred shop is 140 miles away', { why: {
  'Go to the preferred shop': 'The $300 saving can vanish in hookup, mileage and hourly tow charges.',
  'Go local without checking': 'Local is often cheaper, but compare the totals before you decide.',
  'Ask the driver which shop': 'Choosing the vendor is your job, based on total cost and downtime.'
} });
repairExercise('advanced.m4.l2', 'What goes in a lane vendor list?', {
  why: {
    'Shops, tire services': 'Every kind of help a truck on that lane might need.',
    'Hours': 'At 02:00 you need to know who is open right now.',
    'Capabilities': 'So you call a vendor who can actually do the job.',
    'Contacts': 'A direct number saves minutes when a truck is stranded.'
  },
  addOptions: [
    { text: 'Last month\'s fuel prices along the lane', correct: false, why: 'Fuel prices help dispatch; they don\'t tell you who can fix a truck at 02:00.' }
  ]
});

/* ---------- 4.3 Tires ---------- */
repairExercise('advanced.m4.l3', 'What does each pattern often suggest?', { why: {
  'Both shoulders worn': 'An under-inflated tire sags and runs on its edges.',
  'Centre wear': 'An over-inflated tire bulges in the middle and wears there.',
  'Feathered, one side': 'Toe or camber out of alignment scrubs the tread sideways.',
  'Cupping': 'Bouncing from worn suspension, imbalance or bad bearings scoops out patches.',
  'Flat spot': 'A wheel that locked and skidded scrubs one spot flat.'
} });
repairExercise('advanced.m4.l3', 'Is each tire below the minimum?', {
  why: {
    'Steer at 3/32 in': 'Steer tires need at least 4/32 in, so 3/32 must be replaced.',
    'Trailer at 3/32 in': 'Legal, since trailer tires need 2/32 in, but only 1/32 in is left: plan the change.',
    'Drive at 1/32 in': 'Drive tires need at least 2/32 in, so 1/32 must be replaced.',
    'Steer at 5/32 in': 'Legal, but only 1/32 in above the steer minimum: plan the change soon.'
  },
  categories: ['Replace now', 'Legal, plan replacement', 'Legal'],
  answers: {
    'Steer at 3/32 in': 'Replace now',
    'Trailer at 3/32 in': 'Legal, plan replacement',
    'Drive at 1/32 in': 'Replace now',
    'Steer at 5/32 in': 'Legal, plan replacement'
  },
  addItems: [
    { text: 'Drive at 12/32 in', answer: 'Legal', why: 'Far above the 2/32 in minimum, with plenty of tread left.' },
    { text: 'Trailer at 10/32 in', answer: 'Legal', why: 'Well above the 2/32 in trailer minimum; nothing to plan yet.' }
  ]
});
repairExercise('advanced.m4.l3', 'A driver sees a bulge with cords showing', { why: {
  'Treat it as a replacement': 'Exposed cords mean internal damage, and the tire can blow out at any time.',
  'Let it run to the next PM': 'A damaged casing can blow out long before the next PM.',
  'Have the driver add air': 'Air does not repair a damaged casing; it can make a blowout more likely.',
  'Swap it to a steer position': 'A blowout on a steer axle can cause loss of control, so this makes it worse.'
} });

/* ---------- 5.1 The Components of Downtime ---------- */
repairExercise('advanced.m5.l1', 'Match the stage to your lever.', { why: {
  'Breakdown to vendor arrival': 'A ready list of vendors on the lane cuts the time to get help moving.',
  'Approval wait': 'Know your limit and route or escalate at once, day or night.',
  'Parts delay': 'Other suppliers, dealers or a courier can beat a slow delivery.',
  'Waiting for pickup': 'Arrange the driver with dispatch before the truck is released.'
} });
repairExercise('advanced.m5.l1', 'Which stages are fully in the coordinator\'s control?', { why: {
  'Approval waits': 'You route approvals and escalate, so these hours are yours to remove.',
  'Pickup waits': 'Planning the pickup with dispatch before release removes the wait.',
  'Repair time': 'The size of the job sets repair time; you can only prioritise and confirm.',
  'Shipping time on parts': 'Only partly yours: you can find alternatives, but you can\'t speed up a carrier.'
} });
fixCheck('advanced.m5.l1', 3, 'Downtime is measured from unit down until', {
  t: 'scenario',
  q: 'Case T-127: unit down 06:00, repair complete 15:00, back in service 18:00. The repair itself took 3 hours. How much downtime came after the repair was done?',
  o: ['3 hours: from 15:00 until the unit went back to work', 'None: downtime stops when the repair is complete', '9 hours: from the unit going down to the repair end', '12 hours: the whole time from down to back in service'],
  a: 0,
  e: 'Repair complete at 15:00 and back in service at 18:00 leaves 3 hours of waiting after the repair, usually a pickup you can plan away. Downtime doesn\'t stop at repair complete; 9 hours is the time up to the repair end, and 12 hours is the total, not the part after the repair.'
});

/* ---------- 5.2 Return-to-Service ETAs ---------- */
repairExercise('advanced.m5.l2', 'Diagnosis done 10:00.', { why: {
  '14:00': '14:00 is one hour after the part arrives, but the repair alone takes 3 hours.'
} });
repairExercise('advanced.m5.l2', 'How confident is each ETR?', { why: {
  'Parts on hand': 'Nothing left to wait for, so the time can be confirmed with the tech.',
  'Part in transit': 'The ETR holds only if the delivery arrives on time, so say that condition.',
  'Diagnosis not complete': 'Nobody knows the repair yet, so give a range and when you\'ll know more.'
} });
repairExercise('advanced.m5.l2', 'Usual supplier: 2 days.', { why: {
  'Wait the two days': 'Two days of a parked truck usually cost far more than a $140 courier.',
  'Ask the shop to repair it': 'The repair can\'t be done without the part, so this only wastes time.',
  'Give dispatch the two-day ETR': 'Look for a faster source before you settle on the slow ETR.'
} });
fixCheck('advanced.m5.l2', 3, 'A part is very likely needed and diagnosis takes 3 hours.', {
  t: 'scenario',
  q: 'T-135\'s part is on a delivery truck with tracking, due at 07:00 tomorrow. The repair takes 3 hours once it arrives. How do you give dispatch the ETR?',
  o: ['"Tomorrow 10:00 if the part arrives on the 07:00 delivery"', '"Tomorrow 10:00, confirmed," since the part is tracked', '"No ETR yet" until the part is actually in the shop', '"Tomorrow 07:00," the time the part is due to arrive'],
  a: 0,
  e: 'A part in transit makes this a medium-confidence ETR, so you give the time and the condition it depends on. Calling it confirmed hides the delivery risk, "no ETR" gives dispatch nothing to plan with, and 07:00 forgets the 3 hours of repair after the part arrives.'
});

/* ---------- 6.1 How Maintenance Affects Loads and Drivers ---------- */
repairExercise('advanced.m6.l1', 'A loaded truck will be down 8 hours.', {
  why: { 'Unit location and whether': 'Location and a movable trailer tell dispatch whether a power swap is possible.' },
  addOptions: [
    { text: 'The part number the shop is fitting', correct: false, why: 'Dispatch plans with time and location; the part number is the shop\'s detail.' }
  ]
});
repairExercise('advanced.m6.l1', 'Which impact is each?', { why: {
  'Loaded trailer stuck': 'The freight can\'t move until the trailer gets new power or the tractor is fixed.',
  'Delivery window missed': 'A missed window can bring fees, a reschedule and a less happy customer.',
  'Driver loses a home-time day': 'A long repair eats into the driver\'s hours and plans at home.',
  'Truck driven empty': 'Empty miles cost fuel and wages but earn nothing.'
} });
repairExercise('advanced.m6.l1', 'At 05:30, a tractor due at 07:00', { why: {
  'At 07:00, when the pickup': 'By then the pickup is missed and dispatch has no time to cover it.',
  'Once the repair is complete': 'Three hours after the pickup is far too late to move the load.',
  'Only if the customer phones': 'The customer should never be the one who tells dispatch.'
} });
repairExercise('advanced.m6.l1', 'Who manages hours of service?', { why: {
  'The maintenance coordinator directly': 'You supply ETRs; dispatch and safety make the hours-of-service calls.',
  'The shop doing the repair': 'The shop fixes the truck and has no say in the driver\'s hours.',
  'The customer receiving': 'The customer sets appointments, not the driver\'s legal hours.'
} });
fixCheck('advanced.m6.l1', 4, 'Fast-but-far shop or slow-but-near shop?', {
  t: 'scenario',
  q: 'T-131 can go to a shop 60 miles away that starts now, or one 8 miles away that starts at 15:00. Before you choose, what do you ask dispatch?',
  o: ['What matters most here: time, location or driver hours?', 'Which of the two shops does dispatch usually like to use?', 'Can the delivery be moved to next week to be safe?', 'Will the customer pay for the tow to the farther shop?'],
  a: 0,
  e: 'The right shop depends on the load: a tight appointment favours the fast shop, a driver short of hours may favour the near one. Dispatch knows which matters. Their favourite shop, moving the delivery a week, or who pays the tow don\'t answer that question.'
});

/* ---------- 6.2 Replacement Equipment and Recovery Plans ---------- */
repairExercise('advanced.m6.l2', 'Which recovery option fits?', { why: {
  'ETR in 2 h': 'A short, firm ETR and a flexible delivery make waiting the cheapest choice.',
  'Tractor down, trailer fine': 'Another tractor hooks the good trailer and keeps the freight moving.',
  'Trailer axle damaged': 'The trailer can\'t roll, so the cargo moves to another trailer.',
  'Week-long repair': 'A rental or loaner covers the gap when you have no spare unit.'
} });
repairExercise('advanced.m6.l2', 'For a power swap, what do you still arrange?', {
  why: {
    'Where the swap happens': 'Both drivers need a safe, agreed meeting point.',
    'Keys and paperwork': 'The load\'s papers and the unit handover must go with the trailer.',
    'The broken unit\'s path': 'The tractor left behind still needs its repair plan.',
    'The new load\'s rate': 'Rates with the customer belong to dispatch and sales, not maintenance.'
  },
  addOptions: [
    { text: 'A tow for the loaded trailer to the swap point', correct: false, why: 'In a power swap the trailer is fine: the new tractor hooks it where it is.' }
  ]
});
repairExercise('advanced.m6.l2', 'What facts do you give dispatch?', {
  why: {
    'ETR': 'The ETR tells dispatch whether waiting can still make the delivery.',
    'Confidence': 'A low-confidence ETR tells dispatch to line up recovery now.',
    'Location': 'Where the unit is decides which spare tractor can reach it.',
    'Whether the trailer is mobile': 'A movable trailer allows a power swap; a stuck one needs a transload.',
    'Your guess at the customer': 'Dispatch owns the customer, so stick to the facts you know.'
  },
  addOptions: [
    { text: 'The shop\'s labor rate', correct: false, why: 'Dispatch chooses recovery from timing and location; cost goes through your approvals.' }
  ]
});

/* ---------- 7.1 What to Track and Why ---------- */
repairExercise('advanced.m7.l1', 'Which of these deserve follow-up?', {
  why: { 'T-120: DPF-related repairs': 'Three repairs of the same system in two months mean the root cause is still there.' },
  addOptions: [
    { text: 'T-140: PM B done on schedule last week', correct: false, why: 'An on-time PM is routine work going to plan, not a warning sign.' }
  ]
});
repairExercise('advanced.m7.l1', 'Match the data to the decision it supports.', { why: {
  'Mileage and engine hours': 'They tell you when PMs fall due and whether a unit is still in warranty.',
  'Repeat failures': 'Repeats point to an unfixed root cause and possible warranty claims.',
  'Vendor activity': 'Cost, speed and comebacks by vendor show whom to keep using.'
} });
repairExercise('advanced.m7.l1', 'Sort each pattern.', {
  why: {
    'Six units due for PM': 'Units coming due is the normal rhythm of a fleet: book them.',
    'Downtime rising, repairs flat': 'Each repair takes longer, so time is lost in waits: a process problem.',
    'One tire replaced at end': 'A tire worn out on schedule is expected wear, planned and normal.'
  },
  categories: ['Warning sign', 'One-off event', 'Normal planned work'],
  answers: {
    'Six units due for PM': 'Normal planned work',
    'One tire replaced at end': 'Normal planned work'
  },
  addItems: [
    { text: 'Mirror broken in a yard collision', answer: 'One-off event', why: 'Damage with a clear outside cause; record it, but it is not a pattern.' },
    { text: 'Tire cut by road debris on T-131', answer: 'One-off event', why: 'Debris damage has an outside cause, so it says nothing about the truck\'s upkeep.' }
  ]
});
repairExercise('advanced.m7.l1', 'Downtime rose 30% in three months', { why: {
  'The stages: approvals': 'Flat repair counts with more downtime mean time is lost in the waits between steps.',
  'The tire budget': 'Tire spending is about cost, not about why trucks sit longer.'
} });
repairExercise('advanced.m7.l1', 'Six units are due in two weeks.', { why: {
  'Booking shop slots': 'A due list answers "when must these come in?", so it drives booking.',
  'Choosing a new telematics': 'A PM due list says nothing about which software to buy.',
  'Ranking drivers': 'PM due dates come from the units\' intervals, not from drivers.',
  'Writing off the units': 'Being due for a PM is normal and says nothing about replacing a truck.'
} });

/* ---------- 7.2 Using the Fleet Dashboard ---------- */
repairExercise('advanced.m7.l2', 'Which view answers each question fastest?', { why: {
  'Which units missed their service?': 'The PM status filter set to Overdue lists exactly these units.',
  'Which units need booking this week?': 'The PM status filter set to Due soon shows what to book next.'
} });
repairExercise('advanced.m7.l2', 'Which actions come from this extract?', {
  addOptions: [
    { text: 'Open a root-cause review on T-133', correct: false, why: 'T-133 shows zero repeats, so there is no pattern to review yet.' }
  ]
});

/* ---------- 8.1 Repair Costs and Cost per Mile ---------- */
repairExercise('advanced.m8.l1', 'Which cost belongs where?', {
  why: {
    'Planned timing and location': 'A PM happens when and where you choose, so nothing is rushed.',
    'Roadside premium': 'Roadside and after-hours rates come only with failures on the road.',
    'Tow cost': 'You pay for a tow only when a truck breaks down.',
    'Negotiated or in-house rate': 'Planned work goes to your own shop or an agreed rate.'
  },
  categories: ['Preventive', 'Reactive', 'Both'],
  addItems: [
    { text: 'PM services', answer: 'Both', why: 'Both tractors still get their PMs; the reactive one adds failures on top.' },
    { text: 'Tires', answer: 'Both', why: 'Tires wear on every truck, so they appear on both sides of the comparison.' }
  ]
});
repairExercise('advanced.m8.l1', 'A $240 belt fails on the road.', {
  why: {
    'Tow': 'A truck stopped on the road may need a tow to a shop.',
    'Roadside premium': 'Roadside and after-hours labor costs more than shop labor.',
    'Downtime and recovery': 'The truck earns nothing, and the load may need another truck.',
    'Possible secondary damage': 'A failed belt can let the engine overheat and damage more parts.',
    'A lower parts price': 'The belt costs the same; a road failure never makes the part cheaper.'
  },
  addOptions: [
    { text: 'Lower fuel use for the rest of the trip', correct: false, why: 'A failed belt brings costs, not savings; the truck is parked.' }
  ]
});
repairExercise('advanced.m8.l1', 'What does CPM do for you?', { why: {
  'Lets you compare units fairly': 'Dividing cost by miles lets units with different mileage be compared.',
  'Replaces the PM schedule': 'CPM shows where money goes; PM intervals still come from duty cycle and maker advice.',
  'Sets the shop\'s labor rate': 'The shop sets its own rate; CPM only measures your spending.'
} });

/* ---------- 8.2 Repeat Repairs, Vendor Pricing and Downtime Cost ---------- */
repairExercise('advanced.m8.l2', 'How do you reduce comeback cost?', {
  why: {
    'Ask for parts and labor warranties': 'A warranty makes the shop pay for its own repair if it fails.',
    'Track comebacks by vendor': 'A count per vendor shows which shops\' repairs don\'t last.',
    'Pick the lowest rate every time': 'The cheapest rate can bring more comebacks and more downtime.'
  },
  addOptions: [
    { text: 'Pay the second invoice quickly to keep the shop happy', correct: false, why: 'Paying twice without a warranty claim is a listed mistake.' }
  ]
});
repairExercise('advanced.m8.l2', 'Shop A $165/h, 3 days.', { why: {
  'Split the job between': 'One repair split across two shops adds towing and confusion.',
  'Ask Shop B to match': 'Compare total cost first; Shop B may already be the cheaper choice.'
} });
fixCheck('advanced.m8.l2', 4, 'Downtime $800/day.', {
  t: 'scenario',
  q: 'Shop C\'s water pump repair on T-152 failed after 3 weeks. Shop C had the cheapest quote. What do you record?',
  o: ['A comeback against Shop C, and claim its repair warranty', 'Nothing: one failure says little about a shop', 'A note to pick the cheapest shop for water pumps', 'A driver complaint, since the pump failed on the road'],
  a: 0,
  e: 'Track comebacks by vendor and use the shop\'s parts and labor warranty: a repair failing in 3 weeks is most likely the same job failing. Recording nothing pays twice, the cheapest quote is exactly what this comeback questions, and nothing points to the driver.'
});

/* ---------- 9.1 Parts Sourcing ---------- */
repairExercise('advanced.m9.l1', 'Which part type is described?', { why: {
  'Made by or for the manufacturer': 'OEM parts fit exactly and are what warranty repairs usually need.',
  'Made by others to fit': 'Aftermarket quality ranges widely, so buy from suppliers the fleet trusts.',
  'Turbo with a core charge': 'A rebuilt unit sold with a warranty and a core deposit is reman.',
  'From a salvage yard': 'Used parts carry little or no warranty, so get approval first.'
} });
repairExercise('advanced.m9.l1', 'What goes in a parts request?', {
  why: {
    'VIN or unit': 'The VIN tells the supplier exactly which build of the truck the part must fit.',
    'Part name or number': 'A part number removes guesswork about what is needed.',
    'Engine serial when needed': 'Many engine parts differ by engine serial, not just truck model.',
    'Quantity, needed by': 'How many, by when and to where gets the part to the right shop in time.',
    'The driver\'s phone number': 'The supplier deals with the shop, not the driver.'
  },
  addOptions: [
    { text: 'The driver\'s home terminal', correct: false, why: 'The part goes to the shop doing the work, not the driver\'s terminal.' }
  ]
});
repairExercise('advanced.m9.l1', 'Which parts are commonly remanufactured?', {
  why: {
    'Starters': 'Starters are rebuilt from returned cores and sold with a warranty.',
    'Alternators': 'Alternators are a classic reman part with a core charge.',
    'Turbos': 'Turbos are often rebuilt, which can save days and money.',
    'Injectors and ECMs': 'Both are commonly rebuilt or reprogrammed and sold as reman.',
    'Wiper blades': 'Wipers are cheap wear items thrown away, not rebuilt.'
  },
  addOptions: [
    { text: 'Air filters', correct: false, why: 'Filters are thrown away and replaced new; nothing is rebuilt.' }
  ]
});
repairExercise('advanced.m9.l1', 'The unit is under engine warranty and OEM is 2 days away.', { why: {
  'Would a non-OEM part': 'Warranty claims often need OEM parts, so a cheap part could cost the claim.',
  'Which aftermarket brand': 'Price only matters once you know the warranty is safe.',
  'Can the driver wait': 'Driver plans matter, but the warranty question comes first.',
  'Could a used injector': 'A used part on a warranty unit is the riskiest choice; ask about warranty first.'
} });

/* ---------- 9.2 Inventory Basics ---------- */
repairExercise('advanced.m9.l2', 'How do you handle each class?', {
  why: { '55% of part numbers': 'Many cheap, slow parts tie up cash on shelves, so order them as needed.' },
  categories: ['A items', 'B items', 'C items'],
  addItems: [
    { text: '30% of part numbers, a middle share of usage value', answer: 'B items', why: 'B items sit between the two: stock them, with regular but less frequent reviews than A items.' },
    { text: 'Counted on a normal schedule, less often than A items', answer: 'B items', why: 'Middle-value parts deserve control, but not the closest watch the A items get.' }
  ]
});
repairExercise('advanced.m9.l2', 'Which measure is each formula?', { why: {
  'Annual parts used': 'Turns show how often stock is used up in a year; higher means less cash on shelves.',
  'Daily usage × lead time': 'This stock level is your signal to place the next order.'
} });
repairExercise('advanced.m9.l2', 'Which are good stocking candidates?', {
  why: {
    'PM kits': 'PMs are planned, so you know how many kits you will need.',
    'Glad-hand seals and lamps': 'Cheap parts that fail often and can stop a truck.',
    'Batteries before winter': 'Cold weather kills weak batteries, so demand rises in winter.',
    'Parts for a model you sold': 'No truck needs them any more, so they are dead money.'
  },
  addOptions: [
    { text: 'Every part used once in the last three years', correct: false, why: 'Slow C items are ordered as needed; stocking them ties up cash.' }
  ]
});
fixCheck('advanced.m9.l2', 3, 'Use 1 a day, lead time 2 days, safety stock 2.', {
  t: 'mc',
  q: 'Last month the terminal shop filled 180 of its 200 parts requests from its own shelves. Which measure is that, and what is it?',
  o: ['Fill rate: 90%', 'Inventory turns: 90%', 'Fill rate: 20%', 'Reorder point: 180'],
  a: 0,
  e: 'Fill rate is requests filled from stock ÷ total requests: 180 ÷ 200 = 90%. Inventory turns compare a year\'s parts used with the average inventory value, 20 is the number of requests not filled from stock, and a reorder point is a stock level, not a share of requests.'
});
