/* ===========================================================================
   LESSON DEPTH — Track & Trace Beginner and Advanced.
   A worked call or side-by-side case, an extra exercise and three new checks
   per lesson. Facts stay within what the lessons already cite (hours rules
   in 49 CFR 395.3, phone rules in 392.80 and 392.82, ELD location rules).
   Existing questions keep their positions, so saved progress and review ids
   stay valid. Uses deepen() from 03zzz9z-lesson-depth.js.
   All companies, people, loads and amounts are fictional.
   =========================================================================== */
deepen('tracking.m1.l1', {
  minutes: 17,
  body: [
    { h: 'Worked case: one load, two desks' },
    { dialog: [
      ['Broker T&T (Mira)', 'Load 88140 is booked with Crestline. I\'ve sent the tracking link; the driver hasn\'t accepted it yet.'],
      ['Carrier dispatch (Crestline)', 'Driver 212 is on it. I\'ll have him accept it at the shipper. Our ELD shows him 20 miles out.'],
      ['Broker T&T (Mira)', 'Thanks. I\'ll note "tracking pending, ELD 20 mi out per carrier, 07:10". Call me when he\'s checked in.'],
      ['Carrier dispatch (Crestline)', 'Will do. ETA to the shipper 07:35.']
    ] },
    `The broker sees the truck through what the carrier shares. The carrier sees it on its own map. Both write the same milestone with a time and a source.`
  ],
  practiceTitle: 'Two seats, one job',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which desk usually has this?', categories: ['Broker T&T desk', 'Carrier T&T desk', 'Both'], items: [
      { text: 'Its own ELD and telematics map', answer: 'Carrier T&T desk', why: 'The carrier owns the trucks and the ELD.' },
      { text: 'A tracking link the driver has to accept', answer: 'Broker T&T desk', why: 'Brokers see another company\'s truck this way.' },
      { text: 'Milestone notes with a time and source', answer: 'Both', why: 'Every desk records milestones the same way.' },
      { text: 'Direct say over the driver\'s plan', answer: 'Carrier T&T desk', why: 'The carrier dispatches its own drivers.' },
      { text: 'Reporting to the shipper as its customer', answer: 'Broker T&T desk', why: 'The shipper is the broker\'s customer.' },
      { text: 'Collecting the POD after delivery', answer: 'Both', why: 'Both need it to bill and get paid.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'At a broker, who usually hands the load to the T&T desk?', o: ['The sales or carrier team that booked it', 'The receiver once the truck is unloaded', 'The driver after accepting the link', 'Billing after the invoice is paid'], a: 0, e: 'The booking team hands the load to T&T to watch from dispatch to POD.' },
    { t: 'scenario', q: 'The driver hasn\'t accepted the tracking link an hour before pickup. What do you do?', o: ['Call the carrier\'s dispatch to get it accepted', 'Mark the load as tracked and check again later', 'Cancel the load and book another carrier', 'Tell the customer the truck is on time anyway'], a: 0, e: 'Fix tracking early through the carrier, before the load moves.' },
    { t: 'mc', q: 'Why does each milestone note need a source?', o: ['So others know how reliable the information is', 'So the note is long enough for the customer', 'So billing can charge per milestone', 'So the driver is paid for each check call'], a: 0, e: '"Per carrier" or "per ELD" tells the reader how far to trust it.' }
  ],
  tips: ['Write the source in every milestone: driver, carrier dispatch, app or ELD.']
});

deepen('tracking.m1.l2', {
  minutes: 18,
  body: [
    { h: 'Worked check call: after loading' },
    { dialog: [
      ['T&T agent', 'Hi, it\'s Sam from Northgate tracking about load 88213. Are you parked, or should I call back?'],
      ['Driver', 'Parked, just finished loading.'],
      ['T&T agent', 'Great. What time did you get out, and can you read me the BOL and seal numbers?'],
      ['Driver', 'Out at 10:40. BOL 70218, seal 552390. 26 pallets, 18,200 pounds.'],
      ['T&T agent', 'Thanks. Any shortage or damage? And what\'s your plan for the drive?'],
      ['Driver', 'All good. I\'ve got about 6 hours left today, so I\'ll stop near Columbus tonight.']
    ] },
    { msg: { kind: 'good', title: 'Call note', text: '10:45 driver: out 10:40, BOL 70218, seal 552390, 26 plt, 18,200 lb, no OS&D. ~6 h drive left today, overnight near Columbus. Next call: start of travel day.' } }
  ],
  practiceTitle: 'Make the call count',
  practice: [
    { exercise: { type: 'extract', prompt: 'Pull the facts from the call.', sourceLabel: 'Check call, after loading', source: 'Driver: "Out at 13:05. BOL 70402, seal 881274. 22 pallets, 39,500 pounds. Shipper was short one pallet, they wrote it on the BOL."', fields: [
      { label: 'Seal number', accept: ['881274'] },
      { label: 'Pallets loaded', accept: ['22', '22 pallets'] },
      { label: 'Exception to report', accept: ['short one pallet', 'one pallet short', 'shortage', 'short 1 pallet', '1 pallet short'] }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why open a check call by asking if the driver is parked?', o: ['Drivers mustn\'t hold a phone while driving a truck', 'Parked drivers are paid for their time on the call', 'It tells you the truck has finished loading', 'The tracking app turns off while the truck moves'], a: 0, e: '392.80 and 392.82 ban texting and holding a phone while driving.' },
    { t: 'scenario', q: 'After loading, the driver mentions the shipper was one pallet short. What do you do?', o: ['Note it, confirm it is on the BOL, tell the customer', 'Leave it, since the receiver will count anyway', 'Ask the driver to make up the count with a spare', 'Wait to see whether the receiver notices'], a: 0, e: 'Shortages found at pickup are reported and written on the BOL.' },
    { t: 'mc', q: 'Which check call confirms the plan for the day?', o: ['The call at the start of each travel day', 'The call right after the load is dispatched', 'The call after delivery', 'The call when tracking is accepted'], a: 0, e: 'The start-of-day call confirms location, plan and ETA after the break.' }
  ],
  mistakes: ['Asking a question that needs an answer while the driver may be driving.']
});

deepen('tracking.m1.l3', {
  minutes: 18,
  body: [
    { h: 'Worked case: how old is the dot?' },
    { compare: {
      yes: { title: 'Reads the data', items: ['Last ping 09:10, now 12:15: position is 3 hours old', 'Calls the carrier for a live location', 'Tells the customer: "Confirming position; update by 12:45"'] },
      no: { title: 'Trusts the map', items: ['Sees the truck 40 miles out and says "nearly there"', 'Doesn\'t check the ping time', 'Customer books a crew for a truck still 200 miles away'] }
    } },
    `The map showed where the truck was at 09:10. At 12:15 the truck could be anywhere within 3 hours of driving.`
  ],
  practiceTitle: 'Read the data',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which source tells you this?', categories: ['ELD feed', 'Trailer tracker', 'Check call'], items: [
      { text: 'Where the tractor is right now', answer: 'ELD feed', why: 'The ELD shows the truck, not the trailer.' },
      { text: 'Where a dropped trailer sits in a yard', answer: 'Trailer tracker', why: 'It reports the trailer\'s own location.' },
      { text: 'Why the truck has stopped for an hour', answer: 'Check call', why: 'Only a person can tell you why.' },
      { text: 'Whether the shipper is short on freight', answer: 'Check call', why: 'Data can\'t see the count.' },
      { text: 'A trailer moved with no tractor assigned', answer: 'Trailer tracker', why: 'It follows the trailer whoever pulls it.' },
      { text: 'The truck\'s position while on duty', answer: 'ELD feed', why: 'ELDs record location while on duty.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What should you look at before quoting a truck\'s location?', o: ['The ping time on the last position', 'The color of the truck on the map', 'How many loads the carrier has run', 'The driver\'s years of experience'], a: 0, e: 'A position from hours ago is a guess, not a location.' },
    { t: 'scenario', q: 'A driver\'s phone app stops reporting during the night. What is the likely first explanation to check?', o: ['A dead battery, no signal or a closed app', 'The truck has been stolen with the freight', 'The carrier has cancelled the load', 'The ELD has deleted the driver\'s records'], a: 0, e: 'Phone apps stop for ordinary reasons first; check before escalating.' },
    { t: 'mc', q: 'Why can\'t an ELD feed alone tell you where a dropped trailer is?', o: ['It shows the tractor, not the trailer', 'It updates too slowly to follow a trailer', 'It switches off when the truck is parked', 'It covers the driver\'s home state alone'], a: 0, e: 'Use a trailer tracker or ask for drop trailers.' }
  ],
  tips: ['Say the ping time out loud when you read a position: "as of 09:10".']
});

deepen('tracking.m2.l1', {
  minutes: 19,
  body: [
    { h: 'Worked ETA' },
    { table: { head: ['Step', 'Working', 'Result'], rows: [
      ['Miles left', 'Route miles to the receiver', '480 mi'],
      ['Driving time', '480 ÷ 50 mph planning speed', '9 h 36 min'],
      ['Driver\'s hours', 'Came on duty 06:00; 4 h driven by 11:00', '7 h driving left; window ends 20:00'],
      ['Break', '30 min before 8 h of driving', 'Already taken at 10:00'],
      ['Today', 'Drive until about 18:00 (7 h)', '350 mi; 130 mi left'],
      ['Tomorrow', '10 h off, then 130 mi ÷ 50', 'ETA about 06:40 receiver time, before a 08:00 appointment']
    ] } },
    { dialog: [
      ['Customer', 'Can it deliver tonight?'],
      ['T&T agent', 'No. The driver can legally drive about 350 of the 480 miles today. With the 10-hour break, the honest ETA is about 06:40 tomorrow, ahead of the 08:00 appointment.']
    ] }
  ],
  practiceTitle: 'Plan it honestly',
  practice: [
    { exercise: { type: 'extract', prompt: 'Work out the driving time.', sourceLabel: 'Load 88300', source: 'Route miles left: 300\nPlanning speed: 50 mph\nDriver has 8 driving hours left and plenty of window', fields: [
      { label: 'Driving time (hours)', accept: ['6', '6 h', '6 hours', '6.0'] },
      { label: 'Can it arrive today without a 10-hour break? (yes/no)', accept: ['yes', 'Yes', 'y'] }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why plan around a speed like 50 mph instead of the speed limit?', o: ['Real trips include slowdowns, fuel and scales', 'Trucks are limited to 50 mph by federal law', 'Customers prefer late arrivals to early ones', 'The ELD records speed in 50 mph steps'], a: 0, e: 'Planning speed allows for real-world slowdowns; use your desk\'s figure.' },
    { t: 'scenario', q: 'You don\'t know how many hours the driver has left. What do you do before giving an ETA?', o: ['Ask the driver or the carrier for the hours', 'Assume a full 11 hours is available', 'Give the customer the fastest possible time', 'Use the hours the driver had on the last load'], a: 0, e: 'A broker can\'t see the log; ask, don\'t guess.' },
    { t: 'mc', q: 'An appointment is "08:00" at a receiver in Chicago. Whose time zone is that?', o: ['The receiver\'s local time', 'The broker\'s office time', 'The driver\'s home time zone', 'The shipper\'s local time'], a: 0, e: 'Appointments are in the receiver\'s local time.' }
  ],
  mistakes: ['Dividing miles by the speed limit and calling it an ETA.']
});

deepen('tracking.m2.l2', {
  minutes: 18,
  body: [
    { h: 'Worked appointment change' },
    { dialog: [
      ['T&T agent', '10:05: the truck lost 2 hours at the shipper. Our 16:00 delivery will be about 18:00.'],
      ['Customer', 'OK. I\'ll ask the receiver for something later.'],
      ['Customer (10:40)', 'Receiver gave us 18:30, appointment number 55188.'],
      ['T&T agent', 'Thanks. I\'m sending 18:30 and 55188 to the carrier in writing now and asking the driver to confirm.']
    ] },
    { msg: { kind: 'message', title: 'To carrier dispatch', text: 'Load 88452: delivery appointment changed from 16:00 to 18:30 CT, new appt # 55188 (old # void). Please confirm the driver has it.' } }
  ],
  practiceTitle: 'Handle the change',
  practice: [
    { exercise: { type: 'choose', prompt: 'Delivery is FCFS 06:00–14:00. The driver can arrive at 06:30 or 12:30. Which do you suggest?', options: [
      { text: '06:30, early in the window', correct: true, why: 'FCFS serves trucks in arrival order.' },
      { text: '12:30, to avoid the morning rush', correct: false, why: 'Late arrivals queue behind earlier trucks and risk the cut-off.' },
      { text: 'Either; FCFS has no order', correct: false, why: 'Arrival order is exactly how FCFS works.' },
      { text: '14:00, right at closing', correct: false, why: 'Arriving at the close risks not being unloaded.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What does a "work-in" usually mean for the driver?', o: ['No promised door, so expect a long wait', 'A booked slot at the next free door', 'Unloading by a lumper at no charge', 'Priority over trucks with appointments'], a: 0, e: 'A work-in is not a promise; it may mean hours or a next-day slot.' },
    { t: 'scenario', q: 'The receiver gives a new appointment number. Who must get it, and how?', o: ['The carrier and driver, in writing', 'Only the customer, by phone', 'Billing, at the end of the week', 'The shipper, by email'], a: 0, e: 'A changed time and number reach the carrier in writing.' },
    { t: 'mc', q: 'Where do you find the receiver\'s check-in rules for a load?', o: ['Rate confirmation and receiver instructions', 'The driver\'s logbook for the week they deliver', 'The carrier\'s insurance certificate', 'The broker\'s invoice to the shipper'], a: 0, e: 'Read the rate con and instructions for check-in rules and numbers.' }
  ],
  tips: ['Mark the old appointment number "void" when you send a new one.']
});

deepen('tracking.m2.l3', {
  minutes: 17,
  body: [
    { h: 'Rewrite a weak update' },
    { compare: {
      yes: { title: 'Useful update', items: ['Load 88310 / PO 5521: in transit, Dayton OH 14:05 ET', 'ETA receiver 19:15 ET, appointment 20:00 ET', 'No issues. Next update by 17:00'] },
      no: { title: 'Useless update', items: ['"Truck is moving, should be fine."', 'No load number, no location, no time zone', 'No next update, so the customer has to chase'] }
    } }
  ],
  practiceTitle: 'Write the update',
  practice: [
    { exercise: { type: 'order', prompt: 'Order the parts of a status update.', items: [
      'Load and PO number',
      'Status',
      'Location with time',
      'ETA with time zone',
      'Issues',
      'Next update'
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A delay message is ready, but it has no new ETA yet. What do you send?', o: ['The facts now, with a time for the ETA update', 'Nothing until the ETA is certain', 'A guessed ETA so the message looks complete', 'A note to call if they have questions'], a: 0, e: 'Send the facts early and promise the next update time.' },
    { t: 'mc', q: 'Which channel suits a routine "loaded, on track" update?', o: ['Email or the customer portal', 'A phone call to the customer\'s manager', 'A text to the receiver\'s dock', 'A message on the driver\'s app'], a: 0, e: 'Routine updates go by email or portal; urgent news by phone.' },
    { t: 'mc', q: 'Why include the time zone in every ETA?', o: ['An hour off can miss the dock', 'Customers are billed according to their time zone', 'The ELD requires it on every message', 'It shows which office sent the update'], a: 0, e: 'An ETA without a zone can be read an hour wrong.' }
  ],
  mistakes: ['Ending an update without saying when the next one comes.']
});

deepen('tracking.m3.l1', {
  minutes: 18,
  body: [
    { h: 'Worked detention' },
    { table: { head: ['Dock time', 'Load 88520', 'Note'], rows: [
      ['Arrived / checked in', '07:50', 'Appointment 08:00: on time'],
      ['In door', '10:30', ''],
      ['Unloaded', '12:10', ''],
      ['Out', '12:40', 'Times written on BOL'],
      ['Free time', '2 hours', 'Ends 09:50'],
      ['Detention', '09:50 to 12:40', '2 h 50 min at the rate on the rate con']
    ] } },
    { dialog: [
      ['T&T agent', '09:50: notifying you that detention has started on load 88520 at the receiver, per the rate con.'],
      ['Customer', 'Noted. Send the times on the signed BOL when it\'s out.']
    ] }
  ],
  practiceTitle: 'Prove what happened',
  practice: [
    { exercise: { type: 'extract', prompt: 'Work out the detention.', sourceLabel: 'Dock times', source: 'Checked in: 06:00 (appointment 06:00)\nOut: 10:30\nFree time: 2 hours\nRate: $60 per hour', fields: [
      { label: 'Billable detention hours', accept: ['2.5', '2.5 h', '2 h 30 min', '2:30'] },
      { label: 'Detention ($)', accept: ['150', '$150'] }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Many rate cons require one step when detention starts. Which?', o: ['Notify the broker or customer', 'Send the driver to another dock', 'Cancel the delivery appointment', 'Ask the receiver for a lumper'], a: 0, e: 'Notification is often a condition of being paid detention.' },
    { t: 'scenario', q: 'Before a driver pays a lumper, what do you check?', o: ['Who pays and how, per the rate confirmation', 'Whether the lumper is faster than the driver', 'The lumper company\'s online reviews', 'Whether the receiver offers a discount'], a: 0, e: 'The rate con says who pays and how; some brokers issue a payment code.' },
    { t: 'mc', q: 'Which dock time shows when the facility was ready for the truck?', o: ['In door', 'Arrived', 'Out', 'Appointment'], a: 0, e: 'The in-door time shows when the facility took the truck.' }
  ],
  tips: ['Ask for in and out times on the signed BOL at every stop.']
});

deepen('tracking.m3.l2', {
  minutes: 16,
  body: [
    { h: 'Worked POD check' },
    { compare: {
      yes: { title: 'Exception POD, handled', items: ['Signed 14:20, printed name, 24 of 24 pallets', 'Note: "2 cartons crushed"', 'Attached, customer told, claims team flagged the same day'] },
      no: { title: 'Bad POD, sent back', items: ['Page 2 cut off in the photo', 'No printed name or date', 'Returned to the driver for a clear copy the same day'] }
    } }
  ],
  practiceTitle: 'Check the POD',
  practice: [
    { exercise: { type: 'classify', prompt: 'Clean, exception or bad?', categories: ['Clean POD', 'Exception POD', 'Bad POD'], items: [
      { text: 'Signed, dated, 20 of 20 pallets, no notes', answer: 'Clean POD', why: 'Everything arrived as listed.' },
      { text: 'Signed with "1 pallet short"', answer: 'Exception POD', why: 'A signed note records a shortage.' },
      { text: 'Unsigned BOL photo', answer: 'Bad POD', why: 'Without a signature it proves nothing.' },
      { text: 'Signed for a different load number', answer: 'Bad POD', why: 'It doesn\'t match your file.' },
      { text: 'Signed with "seal broken on arrival"', answer: 'Exception POD', why: 'A seal note is an exception.' },
      { text: 'All pages readable, signed, in and out times', answer: 'Clean POD', why: 'Complete with no exceptions.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Who needs to know about an exception POD besides billing?', o: ['The customer and whoever handles claims', 'The driver\'s family and the shipper\'s sales rep', 'Only the receiver who signed it', 'The broker\'s marketing team'], a: 0, e: 'Tell the customer and flag the exception for claims.' },
    { t: 'scenario', q: 'The POD photo cuts off the receiver\'s signature. When do you ask for a fix?', o: ['The same day', 'When billing asks for it', 'At the end of the month', 'After the carrier invoices'], a: 0, e: 'Bad PODs go back for a fix the same day.' },
    { t: 'mc', q: 'What must a POD match in your file?', o: ['The BOL, PO or load number', 'The driver\'s license number', 'The truck\'s VIN', 'The broker\'s invoice number'], a: 0, e: 'The right load: matching BOL, PO or load number.' }
  ],
  mistakes: ['Attaching a POD without checking every page is readable.']
});

deepen('tracking.m3.l3', {
  minutes: 16,
  body: [
    { h: 'Worked shift handover' },
    { table: { head: ['Load', 'Status', 'Next action', 'By when', 'Owner'], rows: [
      ['88452', 'Delivery 18:30, truck 40 mi out', 'Confirm arrival and in-door time', '18:45', 'Night T&T'],
      ['88520', 'Delivered, detention 2 h 50 min', 'Send signed BOL times to billing', 'Tomorrow 09:00', 'Day T&T'],
      ['88310', 'In transit, on time', 'Start-of-day check call', '07:00', 'Day T&T'],
      ['88140', 'Closed: POD clean, invoice matched', 'None', '—', '—']
    ] } },
    `Highest risk first. Each open load says what happens next, by when and who owns it. Closed loads are listed so nobody reopens them.`
  ],
  practiceTitle: 'Close it out',
  practice: [
    { exercise: { type: 'multi', prompt: 'Which must be done before a load is closed? Select all that apply.', options: [
      { text: 'POD received, checked and attached', correct: true, why: 'No POD, no invoice.' },
      { text: 'Accessorials documented with proof', correct: true, why: 'Detention and lumper need support.' },
      { text: 'Tracking stopped for the driver', correct: true, why: 'Tracking ends with the load.' },
      { text: 'Driver rated in a group chat', correct: false, why: 'Not part of closing a load.' },
      { text: 'Customer billed before the POD arrives', correct: false, why: 'Billing waits for the POD.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'In what order should open loads appear in a handover?', o: ['Highest risk first', 'By load number', 'By customer name', 'Oldest booking first'], a: 0, e: 'Risk order puts urgent loads where they are seen first.' },
    { t: 'scenario', q: 'A carrier invoices $150 more than the rate con, with no approved extra. Before closing, you:', o: ['Query the difference with the carrier', 'Pay it to keep the carrier happy', 'Close the load and let billing find it', 'Take $150 off the next load quietly'], a: 0, e: 'The invoice must match the rate con and approved extras.' },
    { t: 'mc', q: 'Which note would a claims adjuster find most useful?', o: ['"11:20 driver: 2 pallets crushed, on BOL"', '"Damage happened, it\'s all been sorted now"', '"Driver messed up again on this one"', '"Talked to everyone about it already"'], a: 0, e: 'Facts with a time and source hold up later.' }
  ],
  tips: ['List closed loads at the end of the handover so nobody reopens them.']
});

deepen('ttadvanced.m1.l1', {
  minutes: 18,
  body: [
    { h: 'Worked triage: 14:00, four alerts' },
    { table: { head: ['Alert', 'At risk', 'Rank', 'First response'], rows: [
      ['Driver on 88601 reports a man trying trailer doors at a rest area', 'People', '1', 'Driver safe? 911 if needed; carrier leads'],
      ['Reefer 88610 at 12°F over set point and rising', 'Freight', '2', 'Driver or carrier now; then customer'],
      ['88615 will miss its 16:00 appointment by 90 min', 'Service', '3', 'New ETA; ask customer for a later slot'],
      ['88620 delivered yesterday, no POD', 'Paperwork', '4', 'Same-day request to the carrier']
    ] } },
    { dialog: [
      ['T&T lead', 'Who owns what?'],
      ['T&T agent', 'I have 88601 and 88610. Jo takes 88615. The POD on 88620 goes in my 16:00 list.'],
      ['T&T lead', 'Good. Next update on 88601 and 88610 by 14:20.']
    ] }
  ],
  practiceTitle: 'Rank the exceptions',
  practice: [
    { exercise: { type: 'order', prompt: 'Rank these exceptions, first to last.', items: [
      'Driver reports chest pains at a truck stop',
      'Seal number at delivery doesn\'t match the BOL',
      'Pickup running 2 hours late',
      'Lumper receipt missing from yesterday\'s load'
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why name one owner for each exception?', o: ['So nobody assumes someone else is handling it', 'So the owner can be blamed if it goes wrong', 'So the customer knows whom to complain to', 'So the carrier only calls one person'], a: 0, e: 'Without an owner, everyone or no one acts.' },
    { t: 'scenario', q: 'A late pickup and a possible theft arrive together. Which do you work first?', o: ['The possible theft', 'The late pickup, since it came in first', 'Whichever customer is larger', 'Both by email at the same time'], a: 0, e: 'Freight at risk outranks a service promise.' },
    { t: 'mc', q: 'In the triage order, where does a missing POD sit?', o: ['Last: paperwork, fixed the same day', 'First: no POD means no payment', 'Second: it puts freight at risk', 'Third: it breaks a service promise'], a: 0, e: 'Paperwork matters but comes after people, freight and service.' }
  ],
  tips: ['Say the owner and the next update time out loud for every exception.']
});

deepen('ttadvanced.m1.l2', {
  minutes: 18,
  body: [
    { h: 'Worked recovery choice' },
    { table: { head: ['Option', 'Delivers', 'Cost', 'Verdict'], rows: [
      ['Reschedule to tomorrow 08:00', 'Tomorrow', 'Layover $250', 'Customer says the line stops at 06:00: no'],
      ['Work-in today', 'Maybe tonight', 'Detention; driver\'s window ends 19:00', 'Too uncertain'],
      ['Expedite 2 pallets in a sprinter van', 'Tonight 22:00', '$1,100', 'Keeps the line running'],
      ['Rest of load', 'Tomorrow 08:00', 'Layover $250', 'Fine: not needed until 10:00']
    ] } },
    { dialog: [
      ['T&T agent', 'Two options: reschedule all for $250 and the line stops at 06:00, or expedite the 2 critical pallets tonight for $1,100 and the rest tomorrow. Can you approve the expedite?'],
      ['Customer', 'Approved. Send me the van\'s ETA.']
    ] }
  ],
  practiceTitle: 'Choose the recovery',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which recovery fits?', categories: ['Reschedule', 'Team or relay', 'Expedite part'], items: [
      { text: 'Customer can take it tomorrow; nothing depends on today', answer: 'Reschedule', why: 'Lowest effort and cost.' },
      { text: '1,800-mile load; one driver\'s hours are the limit', answer: 'Team or relay', why: 'Two drivers keep the truck moving.' },
      { text: 'Plant needs 3 pallets tonight; the rest can wait', answer: 'Expedite part', why: 'Send only what is critical.' },
      { text: 'Retail DC happy with a slot next morning', answer: 'Reschedule', why: 'No urgency, so no extra cost.' },
      { text: 'Cross-country rush where a carrier has a relay point', answer: 'Team or relay', why: 'A relay swaps drivers at the point.' },
      { text: 'One missing part will stop a production line', answer: 'Expedite part', why: 'A small vehicle can rush it.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Before choosing a recovery, what do you ask the customer first?', o: ['What depends on the delivery time', 'Which carrier they prefer next time', 'Whether they want a discount', 'How the delay made them feel'], a: 0, e: 'What depends on the time decides how much recovery is worth.' },
    { t: 'scenario', q: 'An expedite costs $1,100 and nobody has approved it. What do you do?', o: ['Get the customer\'s approval before booking it', 'Book it now and send the bill afterwards', 'Split the cost with the carrier without asking', 'Book it and leave it off the load notes'], a: 0, e: 'Extra cost needs approval first.' },
    { t: 'mc', q: 'Which extra steps does a repower need, compared with a reschedule?', o: ['A second truck, a meeting point, new tracking', 'A new rate confirmation signed by the shipper', 'A different receiver for the freight', 'A new seal fitted by the receiver'], a: 0, e: 'Repowering moves the trailer to another truck and driver.' }
  ],
  mistakes: ['Booking a costly recovery before the customer approves it.']
});

deepen('ttadvanced.m1.l3', {
  minutes: 18,
  body: [
    { h: 'Worked breakdown: setting a decision time' },
    { dialog: [
      ['Carrier dispatch', 'Truck 3318 has a blown air line near exit 112. Road service ETR is 2 hours.'],
      ['T&T agent', 'Thanks. Delivery is 17:00; with 2 hours it still makes it. If it\'s not rolling by 13:30, can you repower from your Nashville yard?'],
      ['Carrier dispatch', 'Yes, we have a driver there.'],
      ['T&T agent', 'Then 13:30 is our decision time. I\'ll update the customer now and again at 13:30.']
    ] },
    { msg: { kind: 'message', title: 'To customer', text: 'Load 88702: truck stopped with a mechanical issue near exit 112 at 11:20. Repair expected by 13:20; delivery 17:00 still on plan. If not moving by 13:30, the carrier repowers from Nashville. Next update 13:30.' } }
  ],
  practiceTitle: 'Support the carrier',
  practice: [
    { exercise: { type: 'choose', prompt: 'The driver calls you, not the carrier, after a minor collision. Nobody is hurt. What do you do?', options: [
      { text: 'Make sure the carrier knows and leads; note facts only', correct: true, why: 'The carrier handles the driver, police and insurance.' },
      { text: 'Ask the driver who caused the crash', correct: false, why: 'Fault isn\'t yours to ask or record.' },
      { text: 'Tell the customer the other driver was at fault', correct: false, why: 'Guessing fault in writing creates risk.' },
      { text: 'Post the crash photos in the team chat', correct: false, why: 'Photos aren\'t forwarded or posted.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What does the T&T desk look after during a breakdown?', o: ['The freight and the customer', 'The repair and the driver\'s pay', 'The police report and the insurer', 'The road service invoice'], a: 0, e: 'The carrier leads on the truck; T&T looks after freight and customer.' },
    { t: 'scenario', q: 'The load involved in an accident has hazmat on board. Whose emergency contact do you make sure is reached?', o: ['The customer\'s emergency contact', 'The driver\'s family at their home address', 'The receiver\'s dock manager', 'The broker\'s sales rep'], a: 0, e: 'The carrier follows the papers; you reach the customer\'s contact.' },
    { t: 'mc', q: 'A carrier\'s ETR keeps slipping. What protects the delivery?', o: ['A decision time for a backup plan', 'Waiting for the third ETR before acting', 'Asking the shop to hurry each hour', 'Telling the customer only once it is fixed'], a: 0, e: 'A decision time turns a slipping ETR into a plan.' }
  ],
  tips: ['Agree a decision time and a backup with the carrier on every breakdown.']
});

deepen('ttadvanced.m2.l1', {
  minutes: 18,
  body: [
    { h: 'Worked ladder: load 88801' },
    { table: { head: ['Time', 'Dark for', 'Step taken', 'Result'], rows: [
      ['13:00', '—', 'Last ping 2 h after pickup of electronics', 'Should be moving'],
      ['13:40', '40 min', 'Called and messaged driver', 'No answer'],
      ['14:10', '70 min', 'Called carrier dispatch; asked for ELD position', 'ELD shows truck moving on route, I-65 mile 140'],
      ['14:15', '—', 'Driver\'s phone app had closed', 'Carrier restarts it; tracking back 14:25']
    ] } },
    { compare: {
      yes: { title: 'Fits the plan', items: ['02:00, quiet at the truck stop named in the plan', 'Driver on a 10-hour break', 'Check at the planned restart time'] },
      no: { title: 'Doesn\'t fit', items: ['14:00, quiet 2 hours after a high-value pickup', 'Should be rolling', 'Start the ladder now'] }
    } }
  ],
  practiceTitle: 'Climb the ladder',
  practice: [
    { exercise: { type: 'order', prompt: 'Order the ladder for a truck that should be moving.', items: [
      'Call and message the driver; check the last ping',
      'Call the carrier\'s dispatcher for their ELD position',
      'Tell your lead and try every contact on file',
      'Escalate to security and the customer per procedure'
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What explains most dark trucks?', o: ['A dead phone, closed app or a break', 'Cargo theft by an organized group of criminals', 'A carrier deliberately hiding the load', 'GPS jamming by the shipper'], a: 0, e: 'Most are dull, but the ladder catches the rare real one.' },
    { t: 'scenario', q: 'A high-value load goes quiet. How does the alert timing change?', o: ['It starts sooner, such as 30 minutes', 'It waits longer to avoid false alarms', 'It is the same as any other load', 'It only starts after 4 hours'], a: 0, e: 'High-value loads use shorter thresholds.' },
    { t: 'mc', q: 'Which number do you use to reach a carrier when theft is suspected?', o: ['A number you trusted before the load', 'The number in the latest email from them', 'A number the driver texts you', 'The number on a website ad'], a: 0, e: 'Thieves change contact details; use numbers verified earlier.' }
  ],
  mistakes: ['Escalating a truck that is quiet exactly where its plan says it should be.']
});

deepen('ttadvanced.m2.l2', {
  minutes: 18,
  body: [
    { h: 'Worked case: wrong name on the door' },
    { dialog: [
      ['Shipper', 'Your truck is here, but the door says "Kestrel Lines". Your paperwork says Crestline.'],
      ['T&T agent', 'Please don\'t load it yet. I\'m calling Crestline on the number we verified at booking.'],
      ['Crestline (verified number)', 'We have no truck at that shipper. Our driver is in Ohio.'],
      ['T&T agent', 'Thank you. I\'m telling the shipper not to release the freight and escalating to my lead and security now.']
    ] }
  ],
  practiceTitle: 'Spot the fraud',
  practice: [
    { exercise: { type: 'multi', prompt: 'Which point to double brokering? Select all that apply.', options: [
      { text: 'The driver has never heard of the booked carrier', correct: true, why: 'They work for someone else.' },
      { text: 'The carrier refuses tracking', correct: true, why: 'A common sign of a hidden hauler.' },
      { text: 'The BOL comes back with another company\'s name', correct: true, why: 'Someone else hauled it.' },
      { text: 'The driver arrives 10 minutes early', correct: false, why: 'Being early is normal.' },
      { text: 'The truck has a clean, new trailer', correct: false, why: 'Equipment condition isn\'t a fraud sign.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'How do thieves often pose as a real carrier for a fictitious pickup?', o: ['By taking over its email or using look-alike domains', 'By painting their trucks in the carrier\'s colors only', 'By asking the shipper to load them early', 'By booking loads through the broker\'s website'], a: 0, e: 'Email takeover and look-alike domains are common.' },
    { t: 'scenario', q: 'At pickup, the truck number differs from the rate con. What is the first step?', o: ['Hold loading; verify on a trusted number', 'Let them load and sort it out after delivery', 'Update the rate con to the new truck number', 'Ask the driver whether it is a mistake, then load'], a: 0, e: 'Stop the freight leaving until the carrier is verified.' },
    { t: 'mc', q: 'What is the real risk of double brokering?', o: ['Unpaid carriers, held freight, no insurance', 'A slightly higher fuel surcharge on the load', 'More check calls for the tracking desk', 'A delay of a few minutes at the pickup dock'], a: 0, e: 'The real hauler may be unpaid and uninsured for your load.' }
  ],
  tips: ['Keep the carrier\'s verified phone number on the load from booking day.']
});

deepen('ttadvanced.m2.l3', {
  minutes: 18,
  body: [
    { h: 'Worked plan: Friday electronics load' },
    { table: { head: ['Plan point', 'Load 88905'], rows: [
      ['Pickup', 'Friday 14:00, electronics, high value'],
      ['Driver', 'Arrives with full hours and fuel'],
      ['Red zone', 'No stop in the first 200 miles'],
      ['Overnight', 'Secure, lit lot agreed in advance, 410 miles out'],
      ['Tracking', 'Alert at 30 minutes dark; check-ins at 18:00 and 22:00'],
      ['Delivery', 'Monday 07:00; carrier confirms where the trailer sits over the weekend']
    ] } },
    { compare: {
      yes: { title: 'Planned', items: ['Full hours, no early stop', 'Secure parking booked', 'Short alert time and set check-ins'] },
      no: { title: 'Unplanned', items: ['Driver stops for food 20 miles from the shipper', 'Trailer left in an empty lot all weekend', 'Nobody watching the tracker until Monday'] }
    } }
  ],
  practiceTitle: 'Plan the risky load',
  practice: [
    { exercise: { type: 'classify', prompt: 'How risky is this for theft?', categories: ['Higher risk', 'Lower risk', 'Depends on the plan'], items: [
      { text: 'Stop 15 miles after a high-value pickup', answer: 'Higher risk', why: 'It is inside the red zone.' },
      { text: 'Loaded trailer in a secure, lit, busy lot', answer: 'Lower risk', why: 'Watched, lit places deter thieves.' },
      { text: 'Pharmaceuticals parked on a roadside over a holiday', answer: 'Higher risk', why: 'Theft-prone freight, unsecured, unwatched.' },
      { text: 'Driver starts with full hours and fuel', answer: 'Lower risk', why: 'No need to stop early.' },
      { text: 'Electronics in an empty lot on Saturday night', answer: 'Higher risk', why: 'Weekend, night and unsecured.' },
      { text: 'Check-ins agreed at set times', answer: 'Lower risk', why: 'Problems are noticed sooner.' },
      { text: 'A 10-hour break at a truck stop 300 miles out', answer: 'Depends on the plan', why: 'Safe if the stop is secure, lit and agreed in advance.' },
      { text: 'Weekday delivery a day early to a drop yard', answer: 'Depends on the plan', why: 'Depends on whether the yard is secure and watched.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why are weekends and holidays riskier for loaded trailers?', o: ['Trailers sit longer and fewer people watch', 'Trucks drive faster on quiet weekend roads', 'Police patrol only on weekdays', 'Insurance doesn\'t apply on holidays'], a: 0, e: 'More sitting time and fewer eyes help thieves.' },
    { t: 'scenario', q: 'A driver plans to stop for dinner 30 miles after a high-value pickup. What do you suggest?', o: ['Eat before pickup and drive past the red zone', 'Stop, but park facing the restaurant window', 'Stop anywhere if the stay is short', 'Leave the trailer at the shipper\'s gate'], a: 0, e: 'Avoid stopping in the first stretch after pickup.' },
    { t: 'mc', q: 'Which freight is often listed as theft-prone?', o: ['Electronics, food and drink, pharmaceuticals', 'Empty pallets and scrap cardboard for recycling', 'Gravel and construction sand', 'Used tires for recycling'], a: 0, e: 'Thieves target goods that resell easily.' }
  ],
  mistakes: ['Leaving a high-value trailer unplanned over a weekend.']
});

deepen('ttadvanced.m3.l1', {
  minutes: 18,
  body: [
    { h: 'Worked scorecard: two carriers, one month' },
    { table: { head: ['KPI', 'Carrier A', 'Carrier B'], rows: [
      ['Loads', '40', '12'],
      ['On-time delivery', '36 ÷ 40 = 90%', '11 ÷ 12 = 92%'],
      ['Tracking compliance', '38 ÷ 40 = 95%', '7 ÷ 12 = 58%'],
      ['POD within 24 h', '35 ÷ 40 = 88%', '6 ÷ 12 = 50%'],
      ['Lates caused by shipper', '2 of 4 lates', '0 of 1 late']
    ] } },
    `Carrier B's on-time rate looks best, but on 12 loads, with poor tracking and slow PODs. Excluding the shipper-caused lates, Carrier A ran 36 of 38 on time (95%).`
  ],
  practiceTitle: 'Work the numbers',
  practice: [
    { exercise: { type: 'extract', prompt: 'Calculate the KPIs.', sourceLabel: 'Desk month', source: 'Loads: 200\nTracked pickup to delivery: 184\nPODs within 24 h of delivery: 150', fields: [
      { label: 'Tracking compliance (%)', accept: ['92', '92%'] },
      { label: 'POD turnaround (%)', accept: ['75', '75%'] }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Which KPI measures the desk rather than the carrier?', o: ['Update timeliness', 'On-time delivery', 'Tracking compliance', 'On-time pickup'], a: 0, e: 'Promised updates sent on time are the desk\'s own work.' },
    { t: 'scenario', q: 'A load was tracked for the first half of the trip only. How does it count for tracking compliance?', o: ['As not compliant', 'As half compliant', 'As compliant, since it was tracked', 'It is left out of the count'], a: 0, e: 'Compliance means tracked from pickup to delivery.' },
    { t: 'mc', q: 'Why define "on time" once for every load?', o: ['So the number means the same every month', 'So carriers score higher on average each month', 'So late loads can be hidden', 'So customers stop asking for reports'], a: 0, e: 'A fixed definition keeps the KPI comparable.' }
  ],
  tips: ['Show the load count next to every percentage.']
});

deepen('ttadvanced.m3.l2', {
  minutes: 18,
  body: [
    { h: 'Worked claim timeline' },
    { table: { head: ['Date', 'Event', 'Rule'], rows: [
      ['Mar 4', 'Delivered; POD notes "3 cartons crushed"', 'Exception POD'],
      ['Mar 5', 'Customer sends photos and invoice; broker helps file with the carrier', 'Broker supports, carrier liable'],
      ['Mar 6', 'Written claim sent to carrier', 'Carrier may not set less than 9 months to file'],
      ['Apr 2', 'Carrier acknowledges', 'Within 30 days (49 CFR 370.5)'],
      ['By early July', 'Pay, decline, settle or send status', 'Within 120 days']
    ] } },
    { dialog: [
      ['Customer', 'Will you pay us for the cartons?'],
      ['T&T agent', 'The carrier is liable for damage it causes. We\'ll help you file with them today, with the POD note, photos and our tracking notes.']
    ] }
  ],
  practiceTitle: 'Support the claim',
  practice: [
    { exercise: { type: 'multi', prompt: 'Which records make a damage claim stronger? Select all that apply.', options: [
      { text: 'POD with the damage noted', correct: true, why: 'It shows damage at delivery.' },
      { text: 'Photos of the freight and packaging', correct: true, why: 'They show what was damaged.' },
      { text: 'Tracking notes with times and sources', correct: true, why: 'They show what happened in transit.' },
      { text: 'A clean POD signed with no notes', correct: false, why: 'It suggests everything arrived fine.' },
      { text: 'Packaging thrown away the same day', correct: false, why: 'Lost packaging weakens a claim.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Which law makes interstate carriers liable for loss and damage they cause?', o: ['The Carmack Amendment', 'The ELD rule', 'The hours-of-service rules', 'The Clearinghouse rule'], a: 0, e: 'Carmack (49 U.S.C. 14706) covers carrier liability.' },
    { t: 'scenario', q: 'Within how many days must the carrier pay, decline, settle or send a status?', o: ['120 days', '30 days', '9 months', '60 days'], a: 0, e: 'Within 120 days, or send a status.' },
    { t: 'mc', q: 'On a brokered load, what is the broker\'s usual claims role?', o: ['Help the customer file with the carrier', 'Pay every claim and recover it from the carrier later', 'Decide whether the claim is valid', 'Refuse claims after 30 days'], a: 0, e: 'Brokers usually support the claim; contracts can change roles.' }
  ],
  tips: ['Send the customer your tracking notes as soon as a claim starts.']
});

deepen('ttadvanced.m3.l3', {
  minutes: 18,
  body: [
    { h: 'Worked board: 80 loads at 09:00' },
    { table: { head: ['Group', 'Loads', 'What you do'], rows: [
      ['On plan, tracking live', '68', 'Routine updates only'],
      ['ETA past appointment − 30 min', '5', 'Start reschedules now'],
      ['No ping 60 min while moving', '3', 'Dark-truck ladder'],
      ['Not arrived 15 min after pickup appointment', '2', 'Call carrier'],
      ['Reefer temperature alarm', '1', 'Act within minutes'],
      ['Off route', '1', 'Call driver; check for theft signs']
    ] } },
    { compare: {
      yes: { title: 'By exception', items: ['12 loads worked, 68 left to the data', 'Alerts ranked and owned', 'Alert rules reviewed each week'] },
      no: { title: 'Calling everyone', items: ['80 check calls by noon', 'Reefer alarm found at 11:30', 'Same noisy alerts every day'] }
    } }
  ],
  practiceTitle: 'Run the board',
  practice: [
    { exercise: { type: 'classify', prompt: 'What does this load need?', categories: ['Act now', 'Routine update', 'Review the rule'], items: [
      { text: 'Reefer alarm, temperature rising', answer: 'Act now', why: 'The freight itself is at risk.' },
      { text: 'On plan, tracking live, ETA well inside appointment', answer: 'Routine update', why: 'No call is needed for it.' },
      { text: 'Same "off route" alert daily on a known detour', answer: 'Review the rule', why: 'A noisy rule hides real alerts.' },
      { text: 'No ping for 70 minutes, should be moving', answer: 'Act now', why: 'Start the dark-truck ladder.' },
      { text: 'Delivered, POD received, on time', answer: 'Routine update', why: 'Confirm to the customer.' },
      { text: 'Dark alert fires every night at the driver\'s planned break stop', answer: 'Review the rule', why: 'The rule should follow the plan.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why is an "ETA past appointment minus 30 min" rule useful?', o: ['It starts a reschedule while there is time', 'It shows which of the drivers are the fastest', 'It replaces the customer update', 'It cancels late loads automatically'], a: 0, e: 'Early warning leaves time to reschedule.' },
    { t: 'scenario', q: 'One alert rule fires 40 times a day, almost always for nothing. What do you do?', o: ['Review and tune the rule', 'Keep it and call about every alert as it fires', 'Turn off the alerts until next month', 'Ask carriers to stop sending tracking data'], a: 0, e: 'Noisy rules bury real exceptions; review them weekly.' },
    { t: 'mc', q: 'Which loads get no calls on a board run by exception?', o: ['Loads on plan with live tracking', 'High-value loads in the red zone', 'Loads with reefer alarms', 'Loads that are off route'], a: 0, e: 'Data confirms loads on plan; time goes to exceptions.' }
  ],
  tips: ['Count how many alerts each rule fired last week and why.']
});

/* ---------- M&S After-Hours Beginner: module 6 (reports and work orders) ---------- */
deepen('msah.m6.l1', {
  minutes: 20,
  body: [
    { h: 'Rewrite a vague report' },
    { compare: {
      yes: { title: 'Report a shop can use', items: ['T-1840 / TR-5521, loaded. I-70 eastbound mile 212, right shoulder, flashers and triangles out', 'Driver: "grinding noise when I brake, started 20 minutes ago"', 'No warning lights. No one hurt. Truck parked; driver told not to move it until checked'] },
      no: { title: 'Vague report', items: ['"Truck has a brake problem on the interstate"', 'No unit, no direction, no mile marker', '"Brakes are failing", a guess written as fact'] }
    } }
  ],
  practiceTitle: 'Build a report a shop can use',
  practice: [
    { exercise: { type: 'order', prompt: 'Put the issue report in the usual order.', items: [
      'Units: tractor and trailer numbers',
      'Where: road, direction, mile marker; is it safe?',
      'What the driver reports, in their words',
      'Warning lights, codes and when it started',
      'Loaded or empty, and anything unsafe at the scene'
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why write the driver\'s words in quotes?', o: ['It keeps the symptom separate from guesses', 'It makes the report longer and more formal', 'Shops only accept quoted reports', 'It proves the driver called at that time'], a: 0, e: 'Quoted words let the shop diagnose from the real symptom.' },
    { t: 'scenario', q: 'A road-service tech asks which tire is flat. Your report says "a tire". What went wrong?', o: ['The position was never asked for or recorded', 'The tech should have called the driver at 03:00', 'Tire position only matters to the day team', 'The vendor should bring every tire size'], a: 0, e: 'Ask which position: steer, drive or trailer, and which side.' },
    { t: 'mc', q: 'Who needs to know about injuries or an inspection at once?', o: ['The safety team', 'The shop\'s service writer', 'The parts supplier', 'The customer\'s receiving dock'], a: 0, e: 'Some safety deadlines run from the event, so tell safety at once.' }
  ],
  tips: ['Use the same report order on every call until it is habit.']
});

deepen('msah.m6.l2', {
  minutes: 20,
  body: [
    { h: 'Worked night: three updates on one work order' },
    { table: { head: ['Time', 'Update on WO 7714 (T-1840)', 'Type', 'What you did'], rows: [
      ['00:40', '"Wheel seal leaking too. Adding $380, total $1,020."', 'Price', 'Over your $500 limit: called the on-call manager, approved 00:52'],
      ['02:15', '"Seal kit arrives 07:00, ready about 09:30."', 'Time', 'Told dispatch and the driver; noted new ETR'],
      ['09:40', '"Repair complete, road-tested, OK to release."', 'Status', 'In the handover: confirm with the driver, check the invoice']
    ] } },
    { msg: { kind: 'note', title: 'Work order comment', text: '00:52 Extra $380 for wheel seal (total $1,020) approved by on-call manager J. Rivera by phone. Payment handled by the manager. Next check 02:30.' } }
  ],
  practiceTitle: 'Act on the updates',
  practice: [
    { exercise: { type: 'classify', prompt: 'What kind of change is this update?', categories: ['Price', 'Time', 'Scope or safety'], items: [
      { text: '"Need a second tire, adding $310."', answer: 'Price', why: 'The cost has changed.' },
      { text: '"Part delayed, ready tomorrow noon."', answer: 'Time', why: 'The finish time has moved.' },
      { text: '"Air line chafed through. Unit must not move."', answer: 'Scope or safety', why: 'The truck must stay down.' },
      { text: '"Labor ran over, total now $640."', answer: 'Price', why: 'A new total to check against your limit.' },
      { text: '"Tech arriving 90 minutes late."', answer: 'Time', why: 'It changes when the work starts.' },
      { text: '"Found a cracked brake drum."', answer: 'Scope or safety', why: 'A new safety problem changes the job.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'A time update moves the finish from 03:00 to 09:30. Who do you tell?', o: ['Dispatch and the driver', 'Only the shop that sent it', 'The parts supplier', 'Billing, for the invoice'], a: 0, e: 'Dispatch may move the delivery; the driver plans rest and hours.' },
    { t: 'scenario', q: 'An update says "OK to release" at 05:00. What still needs doing?', o: ['Confirm with the driver; check the invoice', 'Nothing: close the work order straight away', 'Ask the shop to road-test it a second time', 'Tell the customer the truck was never down'], a: 0, e: 'Confirm the fix with the driver; the invoice gets checked against approvals.' },
    { t: 'mc', q: 'What belongs in a comment recording an approval?', o: ['Amount, who approved it, when and how', 'The EFS code used to pay for it', 'The tech\'s personal phone number', 'Your opinion of the vendor\'s price'], a: 0, e: 'Record the approval facts; never payment codes.' }
  ],
  mistakes: ['Approving a new total above your limit because the tech is waiting.']
});
