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

/* ---------- Operations Advanced: Appointments, Load Planning and Hours ---------- */
deepen2('opsadvanced.m1.l1', {
  minutes: 23,
  body: [
    { h: 'Why a plan that doesn\'t fit costs more than a "no"' },
    `When a plan doesn't fit the driver's hours, one of three things happens. The driver runs out of hours short of the receiver, so the load sits, the appointment is missed and a re-delivery or layover follows. Or the driver feels pushed to keep going, which risks a fatigue crash, an hours violation that counts against the carrier's safety scores, and possible coercion. Or the driver "makes it" by skipping the break or fuel. Saying "that won't fit, here's what will" at booking costs one phone call. Finding out at 18:30 costs the appointment and the broker's trust.`,
    { h: 'Two clocks and a counter' },
    `Hours of Service work like two clocks and a counter, all running from the end of the driver's last 10 hours off duty.`,
    { tiles: [
      { icon: 'truck', title: 'The 11-hour driving clock', text: 'Counts **driving time only**. Waiting, loading and fueling don\'t use it.' },
      { icon: 'clock', title: 'The 14-hour window', text: 'A wall clock that starts when the driver comes on duty and **keeps running** through waiting, loading, meals and off-duty breaks. Only a qualifying [[Sleeper berth split|sleeper berth split]] pauses it.' },
      { icon: 'rotate', title: 'The 8-hour break counter', text: 'Counts driving since the last **30 minutes in a row not driving**. Off duty, sleeper berth or on-duty work such as fueling all reset it.' },
      { icon: 'calc', title: 'The 60/70-hour week', text: 'Counts **all on-duty time** over the last 7 or 8 days. A 34-hour restart, if the carrier uses it, sets it back to zero.' }
    ] },
    `The most common planning mistake is forgetting that dock time eats the 14-hour window even though it uses no driving time. A driver with "6 hours of driving left" may have only 4 hours of window left after a long wait at the shipper.`,
    { ig: 'gantt', icon: 'clock', title: 'One driver\'s day against the 14-hour window', from: '06:00', to: '20:00', ticks: ['06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00'], rows: [
      { l: 'Duty window', s: '06:00', e: '20:00', tone: 'neutral', note: '06:00 + 14 h = 20:00' },
      { l: 'Pre-trip, check-in', s: '06:00', e: '07:00', tone: 'info', note: 'On duty' },
      { l: 'Loading', s: '07:00', e: '09:00', tone: 'warning', note: 'Window runs, no driving' },
      { l: 'Drive', s: '09:00', e: '14:30', tone: 'success', note: '5.5 h' },
      { l: 'Break and fuel', s: '14:30', e: '15:20', tone: 'neutral', note: 'Break taken' },
      { l: 'Drive', s: '15:20', e: '19:15', tone: 'success', note: '3.9 h' }
    ], note: 'The plan from "Does it fit?" below: 9.4 hours of driving fits the 11-hour clock, but after the 2-hour load only 45 minutes of window are left at arrival.' },
    { h: 'The same request, two ways' },
    `A broker offers a load at 09:30. Your driver came on duty at 05:00, has driven 3 hours and just finished a delivery. Pickup is 30 miles away at 10:30, a 1.5-hour live load, then 470 miles to the receiver, who wants it by 21:00 tonight.`,
    { tabs: [
      { label: 'Accept and hope', body: [
        { dialog: [['Broker', 'Can you get it there by 21:00 tonight?'], ['You', 'Sure, we\'ll make it work.'], ['Driver (17:10)', 'My window closes at 19:00 and I\'m still about 200 miles out.'], ['You', 'Can you just push through? The receiver is waiting.']] },
        { ul: ['Hours never checked: the window ends at 19:00 (05:00 + 14).', 'The problem surfaces when it can no longer be fixed.', '"Push through" puts the driver in an illegal, unsafe spot and can be coercion.'] }
      ] },
      { label: 'Check, then offer', body: [
        { dialog: [['You', 'Let me check the driver\'s hours first.'], ['You', 'They can be loaded by 12:00, but their window ends at 19:00. That leaves about 7 hours of driving, roughly 350 miles, so 470 won\'t fit today.'], ['You', 'I can deliver 08:00 tomorrow with this driver, or put a fresh driver on it from 13:00 for about 23:00 tonight at a higher rate. Which suits the receiver?'], ['Broker', '08:00 tomorrow is fine. I\'ll update them.']] },
        { ul: ['Finds the limit that binds first: the window, not the driving clock.', 'Offers two workable options with times.', 'The broker can plan with the receiver hours ahead.'] }
      ] }
    ] },
    { h: 'Common confusions' },
    { accordion: [
      { title: '"An off-duty meal stop extends the 14 hours"', text: 'It doesn\'t. Off-duty time inside the window still counts toward the 14 hours. It does reset the 30-minute break counter if it lasts 30 minutes or more.' },
      { title: '"The 30-minute break must be off duty"', text: 'Not since 2020. Any 30 minutes in a row not driving counts: off duty, sleeper berth, or on duty such as fueling or waiting at a dock.' },
      { title: '"A 34-hour restart is required every week"', text: 'It is optional. It lets a driver start a fresh 60/70-hour week; without it, hours from 8 days ago simply drop off each day.' },
      { title: '"Adverse weather means the driver can keep going"', text: 'The adverse driving conditions exception can add up to 2 hours to the 11-hour and 14-hour limits, but only for snow, fog, a crash closure and similar conditions that weren\'t apparent from what the dispatcher knew when the run began. Safety decides whether it applies.' }
    ] }
  ],
  practiceTitle: 'Plan within the hours',
  practice: [
    { h: '1. Work out the limits' },
    { exercise: { type: 'extract', sourceLabel: 'Driver log, today', source: 'On duty 05:30. Drove 2 h to the shipper. Waited and loaded 3 h (on duty, not driving). Drove 4 h with no stop. Now 14:30.', fields: [
      { label: 'Time the 14-hour window ends', accept: ['19:30', '1930', '7:30 pm', '7:30pm'] },
      { label: 'Driving hours left today', accept: ['5', '5 h', '5h', '5:00'] },
      { label: 'Driving hours left before a 30-minute break is due', accept: ['4', '4 h', '4h', '4:00'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Window: 05:30 + 14 h = 19:30. Driving used: 2 + 4 = 6 h, so 5 h are left. Break: the 3-hour wait was more than 30 minutes not driving, so it reset the counter. Only the last 4 hours count, leaving 4 more before a break. At 14:30 there are 5 hours of window left too, so both limits end the day at about the same time.' }] },
    { h: '2. Which clock does it use?' },
    { exercise: { type: 'classify', prompt: 'What does each event use up?', categories: ['Driving clock and window', 'Window only', 'Pauses the window'], items: [
      { text: 'Driving 3 hours to the receiver', answer: 'Driving clock and window', why: 'Driving time counts against both the 11-hour clock and the 14-hour window.' },
      { text: 'Waiting 2 hours at a dock for a door', answer: 'Window only', why: 'On-duty waiting uses no driving time, but the 14-hour wall clock keeps running.' },
      { text: 'A 40-minute meal stop logged off duty', answer: 'Window only', why: 'Off-duty time inside the window still counts toward the 14 hours; it does reset the break counter.' },
      { text: 'Moving the truck 15 miles to a different gate', answer: 'Driving clock and window', why: 'Any driving on public roads is driving time, however short the move.' },
      { text: 'A 7-hour sleeper berth period that is part of a valid split', answer: 'Pauses the window', why: 'Qualifying sleeper berth split periods are not counted against the 14-hour window.' },
      { text: 'A 3-hour off-duty period paired with that 7-hour sleeper period', answer: 'Pauses the window', why: 'When the two periods form a valid split, neither counts against the 14 hours.' }
    ] } },
    { h: '3. Fit the appointment' },
    { exercise: { type: 'choose', prompt: 'At pickup the driver has 6 hours of driving and 7 hours of window left. The delivery is 380 miles away; the lane averages 50 mph. The receiver offers today 18:00 or tomorrow 07:00. What do you book?', options: [
      { text: 'Tomorrow 07:00, with the driver\'s 10 hours off planned on the way', correct: true, why: '380 miles at 50 mph is 7.6 hours of driving, more than the 6 left today.' },
      { text: 'Today 18:00, since 7 hours of window is enough', correct: false, why: 'The window isn\'t the limit here: only 6 hours of driving are left for a 7.6-hour run.' },
      { text: 'Today 18:00, planned at 60 mph to make it fit', correct: false, why: 'Planning a faster speed than the lane really runs just moves the failure to the road.' },
      { text: 'Today 18:00, and ask the driver to shorten the break', correct: false, why: 'The 30-minute break is required, and it wouldn\'t free the 1.6 hours of driving needed.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A driver came on duty at 06:00 and has driven 5 hours with no break yet. At 13:00 they hook a preloaded trailer for a 300-mile run; the lane averages 50 mph. What do you tell the broker?', o: ['It fits, just: about 19:30, with no buffer', 'It does not fit: 300 miles needs over 11 hours', 'It fits easily, with about three hours spare', 'It does not fit: the break counts as driving'], a: 0, e: '300 miles at 50 mph is 6 hours of driving, which uses exactly the 6 left (5 + 6 = 11). The 30-minute break is due after 3 more hours, so arrival is about 19:30, half an hour before the window ends at 20:00. It fits with no room for delay, so say so. The break doesn\'t count as driving, and there are no three spare hours.' },
    { t: 'scenario', q: 'Your driver was held 3 hours at the shipper; the plan allowed 1 hour. What do you do first?', o: ['Keep the plan, since driving hours haven\'t changed', 'Re-check the window and hours, then warn the broker', 'Wait until the driver reports running short of hours', 'Ask the driver to skip the break to win the time back'], a: 1, e: 'The extra 2 hours at the dock came out of the 14-hour window, so the arrival time and the legal stop may have moved. Re-check and warn the broker now. Driving hours are unchanged but the window isn\'t, waiting for the driver loses the time to rebook, and the break can\'t be skipped.' }
  ],
  takeaways: ['Dock time uses the 14-hour window even though it uses no driving time.', 'Any 30 minutes in a row not driving resets the 8-hour break count.', 'Find the limit that binds first: driving left, window left or weekly hours.'],
  tips: ['Write each truck\'s window end time on the board next to its ETA.', 'When you quote an ETA to a broker, know which limit sets it.'],
  mistakes: ['Assuming an off-duty meal stop extends the 14-hour window.', 'Checking driving hours left and forgetting the window.']
});

/* ---------- Operations Advanced: Refused Loads, OS&D and Claims ---------- */
deepen2('opsadvanced.m2.l1', {
  minutes: 23,
  body: [
    { h: 'Why the paperwork decides who pays' },
    `Under the [[Carmack Amendment]], once a shipper shows the freight was handed to the carrier in good condition and arrived damaged or short, and how much it was worth, the carrier usually pays. The carrier escapes only if it can show it wasn't negligent **and** the loss came from a cause it didn't control. The recognised causes are few: the shipper's own act (poor packing, a load it loaded and sealed itself), an act of God, a public enemy, a public authority, or the nature of the goods themselves (produce ripening, for example).`,
    `So the records made at pickup and delivery are the carrier's whole case. If the BOL was signed clean at pickup, the freight left in good order. If the receiver wrote "2 pallets crushed" and the photos agree, the claim is for two pallets, not six. If the trailer was sealed by the shipper, the seal was intact at delivery and the BOL says **"shipper load and count"**, a shortage points back at the shipper's count.`,
    { h: 'The claim clock' },
    { table: { head: ['Step', 'Time limit', 'Rule'], rows: [
      ['Shipper files a written claim', 'Carrier can\'t allow less than 9 months', '49 U.S.C. § 14706(e)'],
      ['Carrier acknowledges it in writing', 'Within 30 days of receiving it', '49 CFR 370.5'],
      ['Carrier pays, declines or makes a firm offer', 'Within 120 days, then a status letter every 60 days while open', '49 CFR 370.9'],
      ['Shipper sues after a written denial', 'Carrier can\'t allow less than 2 years from the denial', '49 U.S.C. § 14706(e)']
    ] } },
    `A valid claim is in writing, identifies the shipment, says the carrier is liable and asks for a specific amount (49 CFR 370.3). Dispatch rarely handles the claim itself, but every one of those steps is decided by what dispatch and the driver captured on the day.`,
    { h: 'At the dock: two ways' },
    `A receiver opens the trailer and finds a pallet of canned goods tipped over. Compare the two calls.`,
    { tabs: [
      { label: 'Rushed', body: [
        { dialog: [['Driver', 'They say one pallet fell over. They want me to sign so they can close the door.'], ['You', 'Just sign whatever they want, we\'ll sort it out later.'], ['Driver', 'OK. They wrote "damaged".']] },
        { ul: ['No count, no description, no photos.', '"Damaged" can later mean anything from one case to the whole load.', 'Nobody told the broker or asked what to do with the damaged freight.'] }
      ] },
      { label: 'Controlled', body: [
        { dialog: [['Driver', 'One pallet tipped over. They want me to sign.'], ['You', 'Before you sign, ask them to write how many cases are damaged and how many are fine on that pallet. Photograph the pallet, the inside of the trailer, the seal and the BOL.'], ['Driver', 'They wrote: "1 pallet tipped, 14 of 60 cases crushed, 46 OK. Seal SL-40217 intact." Photos sent.'], ['You', 'Good. I\'m telling the broker now and asking whether the receiver keeps the 46 good cases. Stay put until I call back.']] },
        { ul: ['A count anyone can check later.', 'Photos and the seal number tie it to the moment of delivery.', 'The owner decides what happens to the freight, not the driver.'] }
      ] }
    ] },
    { h: 'Common confusions' },
    { accordion: [
      { title: '"An overage is a bonus"', text: 'Extra freight belongs to someone, often another customer of the shipper. Note it on the BOL ("1 extra pallet, not on BOL") and ask the broker where it goes. Keeping it or leaving it on the dock creates a shortage claim somewhere else.' },
      { title: '"Refused means it\'s ours to get rid of"', text: 'Refused freight still belongs to the shipper or its customer. Only the owner, through the broker, decides: return it, deliver elsewhere, or sell it for salvage. Get the [[Disposition|disposition]] in writing before the truck moves.' },
      { title: '"Saying sorry admits fault"', text: 'Being courteous with the receiver is fine. What dispatch avoids is promising payment or guessing at a cause in writing. Who is liable is decided by claims staff, on the records.' }
    ] },
    { ig: 'process', icon: 'clipboard', title: 'What makes a claim file strong', items: [
      { icon: 'file', t: 'Pickup BOL', d: 'Count, condition, seal, any notes' },
      { icon: 'lock', t: 'Seal record', d: 'Number at pickup and at delivery' },
      { icon: 'thermo', t: 'Reefer record', d: 'Temperatures the whole trip' },
      { icon: 'image', t: 'Photos', d: 'Damage, load, seal, paperwork' },
      { icon: 'check', t: 'Counted exception', d: 'What, how many, signed' }
    ], note: 'Each record answers one question a claims adjuster will ask: what left, what arrived, and what happened in between.' }
  ],
  practiceTitle: 'Document the exception',
  practice: [
    { h: '1. Name the exception' },
    { exercise: { type: 'classify', prompt: 'Which exception is it?', categories: ['Overage', 'Shortage', 'Damage', 'Refusal'], items: [
      { text: 'Receiver counts 21 pallets; the BOL says 20', answer: 'Overage', why: 'More freight arrived than the BOL lists; it belongs to someone and must be reported.' },
      { text: 'Six cases on the trailer match no line on the BOL', answer: 'Overage', why: 'Freight that isn\'t on the paperwork is an overage, even when the pallet count matches.' },
      { text: 'Two cartons missing from a trailer whose seal was intact', answer: 'Shortage', why: 'Less arrived than the BOL lists; the intact seal points the question at the shipper\'s count.' },
      { text: 'A forklift tine hole through one pallet\'s wrap and product', answer: 'Damage', why: 'The freight arrived but is harmed; write how many units and photograph it.' },
      { text: 'Receiver won\'t accept the load: pulp 44°F on a 34°F setpoint', answer: 'Refusal', why: 'The receiver rejects the whole load; the reason and temperatures go on the BOL.' }
    ] } },
    { h: '2. Read the delivery note' },
    { exercise: { type: 'extract', sourceLabel: 'Receiver\'s note on the BOL', source: 'Received 18 of 20 cartons. Of those, 2 cartons torn and wet, product inside soaked. Seal SL-40217 intact at arrival.', fields: [
      { label: 'Cartons short', accept: ['2'] },
      { label: 'Cartons damaged', accept: ['2'] },
      { label: 'Cartons received in good condition', accept: ['16'] },
      { label: 'Seal intact at arrival? (yes/no)', accept: ['yes', 'y'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '20 on the BOL, 18 received: 2 short. Of the 18, 2 are damaged, so 16 arrived in good condition. The intact seal matters: the shortage likely happened before the seal was applied, so tell the broker and keep the seal photo.' }] },
    { h: '3. What happens to the freight?' },
    { exercise: { type: 'choose', prompt: 'A receiver refuses a load of frozen chicken because the PO number on the paperwork is wrong. The product is at -10°F as required. The driver asks what to do.', options: [
      { text: 'Stay at the receiver with the unit running while you get disposition from the broker', correct: true, why: 'Freight in good condition may still be delivered once the PO is fixed; the broker decides.' },
      { text: 'Head back toward the shipper right away to save time', correct: false, why: 'Moving without instructions may waste a fixable delivery and run up miles nobody pays.' },
      { text: 'Drop the trailer in the receiver\'s yard and leave for the next load', correct: false, why: 'Dropping without permission leaves frozen freight unattended and unaccounted for.' },
      { text: 'Take it to the terminal and wait there for a call', correct: false, why: 'The paperwork problem may be solved in an hour; leaving the receiver loses that chance.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'The receiver counts 26 cartons against 28 on the BOL. The seal was intact and the pickup BOL is marked "shipper load and count". Why does that matter?', o: ['It points the shortage at the shipper\'s own count', 'It means the receiver now has to accept the shortage', 'It lets the driver skip writing the exception', 'It shortens the claim deadline to 60 days'], a: 0, e: 'With the seal intact and "shipper load and count" on the BOL, the carrier never saw or counted the freight, so a shortage most likely began at loading. The receiver can still note it, the exception still goes on the BOL, and no BOL note can cut the claim period below 9 months.' },
    { t: 'scenario', q: 'A written cargo claim reaches your company on March 3. By when must the carrier acknowledge it in writing?', o: ['Within 9 months of the delivery date', 'Within 120 days of receiving it', 'Within 30 days of receiving it', 'Within 2 years of the date of the denial'], a: 2, e: 'Under 49 CFR 370.5 a carrier acknowledges a claim within 30 days of receiving it, unless it has already paid or declined it. 120 days is the deadline to pay, decline or offer a settlement, 9 months is the shortest time a shipper can be given to file, and 2 years is the shortest time to sue after a denial.' }
  ],
  takeaways: ['A counted, specific exception and photos limit a claim to what really happened.', 'A clean pickup BOL says the freight left in good order: note problems before signing.', 'Claims run on a clock: 9 months to file, 30 days to acknowledge, 120 days to decide.'],
  tips: ['Ask for "shipper load and count" on the BOL when the driver can\'t watch loading.', 'Have drivers photograph the seal at pickup and at delivery, every load.'],
  mistakes: ['Letting a receiver write "damaged" with no count.', 'Treating an overage as free freight.']
});

/* ---------- Operations Advanced: Rate Confirmations and Negotiation ---------- */
deepen2('opsadvanced.m2.l3', {
  minutes: 21,
  body: [
    { h: 'Why the rate con matters after the load' },
    `The [[Rate confirmation|rate confirmation]] is what billing invoices from and what the broker pays against. When a dispute comes up weeks later about detention, an extra stop or a late fee, nobody remembers the phone call; they read the rate con. Anything not written on it is a favour, not a term.`,
    { h: 'Reading one line by line' },
    { msg: { kind: 'note', title: 'Rate confirmation (fictional): Northfield Brokerage, load NFB-830114', text: 'Rate: $1,450 linehaul + $320 fuel = $1,770 all-in. Detention: $40/hr after 3 hrs free, max $200, driver must report arrival within 30 min. Late delivery: $150 per occurrence. Tracking: app required pickup to delivery; $100 fine if offline. TONU: $150 if cancelled after dispatch. Payment: 30 days from receipt of signed POD and rate con.' } },
    { accordion: [
      { title: 'Rate: $1,450 + $320 = $1,770', text: 'Linehaul plus fuel surcharge. Compare loads on the **all-in** amount divided by **all** miles, including the empty miles to the pickup.' },
      { title: 'Detention: 3 hours free, capped at $200', text: 'At a dock known for 5-hour waits, 3 free hours and a $200 cap means most of the wait is unpaid. Ask for 2 hours free and no cap before accepting. Note the 30-minute reporting rule: miss it and detention can be refused.' },
      { title: 'Late fee and tracking fine', text: 'Penalties you can only avoid with a realistic plan and a working tracking app. Check the driver\'s phone and the app before pickup, and ask what counts as "offline".' },
      { title: 'TONU $150', text: 'Low if the truck will run 150 empty miles to reach the pickup. Ask for more on loads that often cancel.' },
      { title: 'Payment terms', text: 'The 30 days start when the broker has the signed POD and rate con. A missing document delays your money, it doesn\'t just delay paperwork.' }
    ] },
    { h: 'Negotiating terms, not just the rate' },
    { tabs: [
      { label: 'Rate only', body: [
        { dialog: [['Broker', '$1,770 all-in, Tuesday pickup at Ridge Foods.'], ['You', 'Can you do $1,850?'], ['Broker', 'Best I can do is $1,800.'], ['You', 'Deal, send the rate con.']] },
        { ul: ['Won $30 on the rate.', 'Accepted 3 free hours and a $200 cap at a dock that usually holds trucks 5 hours.', 'One long wait costs more than the $30 gained.'] }
      ] },
      { label: 'Rate and terms', body: [
        { dialog: [['Broker', '$1,770 all-in, Tuesday pickup at Ridge Foods.'], ['You', 'Ridge usually holds us 4 to 5 hours. I can take it at $1,770 if detention starts after 2 hours, with no cap.'], ['Broker', 'I can do 2 hours free, $50 an hour, capped at $300.'], ['You', 'That works. Please put the 2 hours, the $50 and the $300 cap on the rate con, and I\'ll check it before signing.']] },
        { ul: ['Priced the facility\'s real wait into the deal.', 'Every agreed term goes on the rate con.', 'Checks the document against the call before signing.'] }
      ] }
    ] },
    { h: 'Know your floor before you call' },
    `Negotiation is easier with a number in mind. If your fleet needs at least **$2.40 per total mile** on a lane, then for 650 loaded miles plus 150 empty miles the floor is 800 × $2.40 = **$1,920**. An offer of $1,900 looks close, but it is below the floor before any detention risk. Your manager or finance team sets the floor; dispatch uses it.`,
    { callout: { kind: 'info', title: 'Common confusion: "we\'ll take care of you"', text: 'A promise on the phone or in an email is not a term. If it isn\'t on the rate con, or on a revised rate con, billing can\'t invoice it and the broker doesn\'t have to pay it.' } }
  ],
  practiceTitle: 'Read, compare and negotiate',
  practice: [
    { h: '1. Work out what it really pays' },
    { exercise: { type: 'extract', sourceLabel: 'Rate con and trip', source: 'Linehaul $1,450. Fuel surcharge $320. Loaded miles 640. Empty miles to the pickup 80.', fields: [
      { label: 'All-in revenue ($)', accept: ['1770', '1,770', '$1,770'] },
      { label: 'Total miles', accept: ['720'] },
      { label: 'Revenue per total mile ($)', accept: ['2.46', '$2.46'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'All-in: $1,450 + $320 = $1,770. Total miles: 640 + 80 = 720. Revenue per total mile: $1,770 ÷ 720 = $2.458, about $2.46.' }] },
    { h: '2. Spot the terms that cost money' },
    { exercise: { type: 'multi', prompt: 'Which terms on this rate con could cost you money on the load? Select all that apply.', options: [
      { text: 'Detention after 3 hours, capped at $100, at a dock known for 6-hour waits', correct: true, why: 'Most of a long wait would go unpaid; negotiate the free time and cap first.' },
      { text: '$250 fine if the tracking app goes offline for any reason', correct: true, why: 'A dead phone or a dead zone could cost $250; ask what counts and check the app works.' },
      { text: '$100 late fee for every hour past the appointment', correct: true, why: 'A tight plan turns into fees fast; make sure the transit time is realistic.' },
      { text: 'Pickup at 08:00, matching the time agreed on the phone', correct: false, why: 'This matches what was agreed; check it, but it is not a cost risk.' },
      { text: 'Commodity: paper rolls, 38,000 lb, dry van', correct: false, why: 'A normal load description that fits the equipment; nothing here costs extra.' }
    ] } },
    { h: '3. Run the negotiation' },
    { exercise: { type: 'order', prompt: 'Put a load negotiation in a sensible order.', items: ['Check the lane and your floor rate before the call', 'Ask for the rate and the full terms', 'Counter on the rate and on the terms that carry risk', 'Ask for every agreed term on the rate con', 'Read the rate con against the call before signing'] } }
  ],
  checks: [
    { t: 'scenario', q: 'A broker offers $1,900 for 650 loaded miles; the pickup is 150 miles empty. Your floor on this lane is $2.40 per total mile. What do you do?', o: ['Accept: $1,900 is about $2.92 per loaded mile', 'Counter at $1,920 or more, or decline it', 'Accept and bill the empty miles as an extra stop', 'Counter at $1,560, the 650 miles at $2.40'], a: 1, e: 'The floor is 800 total miles × $2.40 = $1,920, so $1,900 is just under it: counter or pass. The loaded-mile rate hides the empty miles, empty miles to a pickup aren\'t an extra stop, and $1,560 forgets the 150 empty miles.' },
    { t: 'scenario', q: 'On the phone the broker agreed to 2 hours free time instead of 4. The rate con arrives still showing 4 hours. What do you do?', o: ['Sign it, since the phone agreement still stands', 'Sign it and note the 2 hours in your own TMS', 'Ask for a corrected rate con before you sign it', 'Sign it and argue the detention later, at invoicing'], a: 2, e: 'The signed rate con is what billing and the broker will go by, so get it corrected before signing. A phone agreement or a note in your own system won\'t override it, and arguing at invoicing is arguing against your own signature.' }
  ],
  takeaways: ['The rate con is the contract: if a term isn\'t on it, it isn\'t agreed.', 'Negotiate the terms that carry risk (free time, caps, fines), not only the rate.', 'Know your floor per total mile before the call.'],
  tips: ['Keep a note of each facility\'s usual wait and use it when you negotiate detention.', 'Read the rate con against your call notes, line by line, before signing.'],
  mistakes: ['Winning $30 on the rate and losing $200 on the detention terms.', 'Signing a rate con that doesn\'t match what was agreed.']
});

/* ---------- Operations Advanced: Compliance from the Dispatch Seat ---------- */
deepen2('opsadvanced.m3.l2', {
  minutes: 21,
  body: [
    { h: 'Why dispatch shows up in the safety record' },
    `FMCSA's Safety Measurement System groups roadside violations into categories called BASICs. **Hours-of-Service Compliance** is one of them, and every hours violation a driver gets at a roadside inspection lands there. A carrier whose scores climb gets warning letters, more roadside inspections and investigations. Most hours violations start with a plan: an appointment that didn't fit, a delay nobody re-planned, or pressure to "just make it".`,
    { h: 'Coercion without anyone saying "or else"' },
    `FMCSA describes coercion in three parts. Someone at a carrier, shipper, receiver or broker **asks** a driver to do something that would break a safety rule. The driver **objects** that it would break the rule. The requester then **threatens or takes action** against the driver: firing, cutting pay, or holding back future loads. The threat can be implied, and it doesn't have to be carried out. A driver can file a written complaint with FMCSA within 90 days of the incident.`,
    `FMCSA's own examples include pressuring a driver to log **personal conveyance or off duty to move a load forward**, scheduling a run that could only be made by speeding, and making a driver drive while too ill or fatigued.`,
    { tabs: [
      { label: 'Pressure', body: [
        { dialog: [['Driver', 'I\'ve got 20 minutes of window left and I\'m 45 miles from the receiver.'], ['You', 'Log it as personal conveyance, nobody checks.'], ['Driver', 'That\'s not what PC is for.'], ['You', 'Your call. But I can\'t promise you good loads if you keep coming up short.']] },
        { ul: ['Asks for a false log, then answers the objection with a hint about future loads.', 'That combination is what FMCSA calls coercion.', 'The load is no closer to delivering legally.'] }
      ] },
      { label: 'Re-plan', body: [
        { dialog: [['Driver', 'I\'ve got 20 minutes of window left and I\'m 45 miles from the receiver.'], ['You', 'Thanks for telling me early. Where\'s the nearest safe place to park within 20 minutes?'], ['Driver', 'There\'s truck parking 12 miles ahead.'], ['You', 'Take your 10 there. I\'ll move the delivery to 06:30 tomorrow with the broker and send you the new appointment.']] },
        { ul: ['Plans around the hours instead of around the log.', 'The broker hears it tonight, not at the missed appointment.', 'The driver gets the new plan in writing.'] }
      ] }
    ] },
    { h: 'Personal conveyance: what the guidance allows' },
    { table: { head: ['Usually allowed as personal conveyance', 'Not personal conveyance'], rows: [
      ['After loading or unloading, driving to the nearest reasonable, safe place to rest', 'Driving past open truck parking to get closer to the next pickup or receiver'],
      ['From a hotel or truck stop to a restaurant while off duty', 'Driving back to the company terminal after the last delivery'],
      ['Commuting between home and the terminal, with time left for real rest', 'Any move that makes the carrier more ready for its next load'],
      ['Laden or empty: FMCSA allows both, but the company may forbid laden PC', 'Using PC because the driver ran out of hours on the way to the receiver']
    ] } },
    `FMCSA's guidance sets no mileage limit; companies often set their own, and some ban personal conveyance with a load. When a driver's situation doesn't fit neatly, ask safety before the wheels turn.`,
    { callout: { kind: 'info', title: 'Common confusion: unassigned driving is not just a paperwork chore', text: 'When an ELD records driving with nobody logged in, the carrier must either assign it to the driver who drove or note why it can\'t be assigned (49 CFR 395.32). A shop road test is an innocent reason. Unexplained miles at 03:00 on a parked truck may be unlogged driving or a theft, so they go to safety the same day.' } }
  ],
  practiceTitle: 'Stay inside the rules',
  practice: [
    { h: '1. Personal conveyance or not?' },
    { exercise: { type: 'classify', prompt: 'How should each move be treated?', categories: ['Personal conveyance', 'On-duty driving', 'Ask safety first'], items: [
      { text: 'After unloading at 22:00 and out of hours, the driver goes 4 miles to the nearest truck parking', answer: 'Personal conveyance', why: 'Going to the nearest safe rest spot after unloading is an allowed use in FMCSA guidance.' },
      { text: 'Off duty at a hotel, the driver takes the tractor 3 miles to a restaurant', answer: 'Personal conveyance', why: 'Personal travel while off duty, which doesn\'t move the carrier\'s work forward.' },
      { text: 'Out of hours, the driver passes two open parking areas to get 40 miles closer to tomorrow\'s pickup', answer: 'On-duty driving', why: 'Bypassing rest spots to get closer to the next load helps the carrier, so it is not PC.' },
      { text: 'After the last delivery, the driver runs the empty truck back to the terminal', answer: 'On-duty driving', why: 'FMCSA lists driving to the terminal after unloading as not personal conveyance.' },
      { text: 'The driver asks to take the loaded truck home, 90 miles away, for the weekend', answer: 'Ask safety first', why: 'Company policy on laden PC and distance limits decides this; get an answer before leaving.' },
      { text: 'The receiver orders the driver off the lot at 02:00 and the nearest legal parking is 60 miles away', answer: 'Ask safety first', why: 'Unusual situations need safety\'s decision on how to log it, before the driver moves.' }
    ] } },
    { h: '2. An ELD alert' },
    { exercise: { type: 'choose', prompt: 'The ELD shows 12 miles of unassigned driving on T-218 at 03:00 last night. The truck was parked at the terminal and no road test was booked. What do you do?', options: [
      { text: 'Send it to safety today: it may be unlogged driving or a theft', correct: true, why: 'Unexplained night-time miles need checking at once, not just clearing from a list.' },
      { text: 'Assign it to T-218\'s regular driver to clear the list', correct: false, why: 'That puts hours in a log for driving the driver may never have done.' },
      { text: 'Annotate it as a shop road test, the usual reason', correct: false, why: 'No road test was booked; writing a reason you don\'t know is a false record.' },
      { text: 'Leave it until the month-end review with safety', correct: false, why: 'A possible theft or unlogged driving can\'t wait weeks to be looked at.' }
    ] } },
    { h: '3. When a driver can\'t make it legally' },
    { exercise: { type: 'order', prompt: 'A driver says they can\'t reach the receiver within their hours. Put your steps in order.', items: ['Check the driving and window time the ELD shows', 'Agree a safe, legal place to stop', 'Tell the broker and ask for a new appointment', 'Send the driver the new plan in writing', 'Note the change and the reason in the load record'] } }
  ],
  checks: [
    { t: 'scenario', q: 'A driver unloaded at 23:30 and is out of hours. The receiver makes them leave the lot. The nearest safe parking is 6 miles away. How is the drive logged?', o: ['As personal conveyance, to the nearest safe stop', 'It can\'t be logged; they must stay on the lot', 'As a yard move, since the distance is short', 'As plain off duty, since the load is now delivered'], a: 0, e: 'FMCSA guidance allows personal conveyance to the nearest reasonable, safe place to rest after loading or unloading. Staying isn\'t possible once ordered off, and a trip on public roads isn\'t a yard move. Personal conveyance is off-duty time, but it must be marked as personal conveyance in the ELD; plain off duty with no note hides that the truck moved.' },
    { t: 'scenario', q: 'A driver says they\'re out of hours. The dispatcher replies: "Fine, but don\'t expect a good load next week." Is that coercion?', o: ['No: the dispatcher didn\'t order them to drive', 'It can be: an implied threat after an objection', 'No: coercion needs the threat to actually be carried out', 'Only if the driver then drives over their hours'], a: 1, e: 'FMCSA\'s test is a request, the driver\'s objection and a threat, which can be implied and need not be carried out. Hinting at worse loads after a driver cites their hours fits that pattern, whether or not the driver gives in.' }
  ],
  takeaways: ['Hours violations from bad plans land in the carrier\'s safety scores.', 'Coercion is request, objection, threat; an implied threat counts.', 'Personal conveyance is for personal travel and reaching rest, never for moving a load forward.'],
  tips: ['When a driver is short of hours, ask "where can you safely stop?" first.', 'Send unexplained unassigned driving to safety the day it appears.'],
  mistakes: ['Hinting at fewer loads when a driver cites their hours.', 'Clearing unassigned driving by assigning it to whoever usually drives the truck.']
});

/* ---------- Operations Advanced: Drop-and-Hook, Power-Only and Trailer Pools ---------- */
deepen2('opsadvanced.m4.l1', {
  minutes: 22,
  body: [
    { h: 'Why the pickup model is an hours question' },
    `Every hour a driver waits at a dock comes out of their 14-hour window. Take a run with 7 hours of driving. Live loading for 3 hours and live unloading for 3 hours uses **13 hours** of the window, leaving the driver almost nothing for the rest of the day. The same run with drop-and-hook at both ends (about 30 minutes each) uses **8 hours**, and the driver may have time for a short second load. Over a week that difference is a whole extra load per truck.`,
    { table: { head: ['', 'Live load and unload', 'Drop-and-hook both ends'], rows: [
      ['Driving', '7 h', '7 h'],
      ['At the shipper', '3 h', '0.5 h'],
      ['At the receiver', '3 h', '0.5 h'],
      ['Window used', '13 h of 14', '8 h of 14'],
      ['What else fits today', 'Nothing', 'Possibly a short second load']
    ] } },
    `The trade-off is trailers. Drop-and-hook needs a spare trailer waiting at the customer, so the fleet owns more trailers per truck, and someone has to keep track of where they all are.`,
    { h: 'Power-only: someone else\'s trailer, your driver\'s responsibility' },
    `On a [[Power-only|power-only]] load the trailer belongs to the shipper, the broker or a leasing company, but the driver still may not drive it until they are satisfied it is in safe operating condition (49 CFR 396.13). That means a real walk-around: tires, lights, brakes and air lines, landing gear, doors, and the trailer's periodic inspection record or decal, which must show an inspection within the last 12 months (49 CFR 396.17). A defect found after leaving becomes your driver's and your carrier's violation.`,
    { ig: 'process', icon: 'truck', title: 'A clean drop and hook', items: [
      { icon: 'pin', t: 'Check in', d: 'Gate, door or spot number' },
      { icon: 'clipboard', t: 'Drop', d: 'Trailer number, loaded or empty, seal' },
      { icon: 'search', t: 'Inspect', d: 'Walk-around on the trailer to hook' },
      { icon: 'lock', t: 'Match the seal', d: 'Seal on the trailer = seal on the BOL' },
      { icon: 'message', t: 'Report', d: 'Both trailer numbers to dispatch' }
    ], note: 'Two trailer numbers, one seal and a time: recorded at every swap, so the pool count stays true.' },
    { h: 'Recording a pool move: two ways' },
    { tabs: [
      { label: 'From memory', body: [
        { dialog: [['Driver', 'Dropped the loaded one, hooked an empty, heading out.'], ['You', 'Great, thanks.']] },
        { ul: ['Which trailer was dropped? Which was hooked? Which seal?', 'In three weeks nobody can say where TR-5310 went.'] }
      ] },
      { label: 'On the record', body: [
        { dialog: [['Driver', 'At Acme DC. Dropped TR-5308 loaded, seal SL-61144, spot 12. Hooked TR-5321 empty from spot 4. Out at 10:42.'], ['You', 'Got it. TR-5308 at Acme, TR-5321 with you, logged in the TMS. Pool count at Acme stays 12.']] },
        { ul: ['Both trailer numbers, the seal, the spot and the time.', 'The pool count is updated the moment the move happens.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: drop-and-hook still has rules', text: 'Many drop yards still need an appointment or a check-in window, and a preloaded trailer arrives already sealed. Your driver can\'t count freight they didn\'t see loaded, so the BOL should say "shipper load and count", and the seal number must match.' } }
  ],
  practiceTitle: 'Pools, hooks and hours',
  practice: [
    { h: '1. Count the pool' },
    { exercise: { type: 'extract', sourceLabel: 'Monthly pool check, Acme DC (target 12)', source: 'Yard check: 7 trailers on site. GPS: 2 at our terminal, 1 in transit loaded, 1 at another customer\'s yard, 1 with no signal for 9 days.', fields: [
      { label: 'Trailers short at the pool (target minus on site)', accept: ['5'] },
      { label: 'Trailers off site with a known location', accept: ['4'] },
      { label: 'Trailers to report as unlocated', accept: ['1'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '12 − 7 on site = 5 short. Known locations off site: 2 + 1 + 1 = 4. The one with no signal for 9 days has no known location: report it to security and maintenance (a dead tracker or a missing trailer).' }] },
    { h: '2. Before hooking a power-only trailer' },
    { exercise: { type: 'multi', prompt: 'Your driver is about to hook a broker\'s trailer on a power-only load. What must they check? Select all that apply.', options: [
      { text: 'Tires, lights, brakes and air lines in a walk-around', correct: true, why: 'The driver must be satisfied the trailer is safe before driving it (49 CFR 396.13).' },
      { text: 'The annual inspection decal or record, dated within 12 months', correct: true, why: 'A trailer without a current periodic inspection can\'t legally run.' },
      { text: 'That the seal number on the trailer matches the BOL', correct: true, why: 'A mismatch must be fixed at the shipper, or a later shortage lands on your carrier.' },
      { text: 'Nothing beyond hooking up, since the trailer isn\'t ours', correct: false, why: 'Ownership doesn\'t matter; the driver answers for the trailer they pull.' },
      { text: 'A seal mismatch can be ignored if the shipper says it\'s fine', correct: false, why: 'A verbal OK leaves no record; the BOL has to be corrected and signed.' }
    ] } },
    { h: '3. Pick the arrangement' },
    { exercise: { type: 'choose', prompt: 'You deliver to the same receiver daily. Live unloading takes 2 to 4 hours, and the receiver has room for three of your trailers. What do you propose?', options: [
      { text: 'A drop-trailer arrangement: drop loaded, hook empty, with a small pool', correct: true, why: 'Daily volume and yard space make a pool worth it; it saves hours every day.' },
      { text: 'Keep live unloading and bill detention each time', correct: false, why: 'Detention pays some of the wait, but the hours are still lost to the driver.' },
      { text: 'Switch the lane to power-only so the trailer isn\'t yours', correct: false, why: 'Power-only changes who owns the trailer, not how long the unload takes.' },
      { text: 'Ask the receiver to unload faster', correct: false, why: 'Unlikely to change much; a drop arrangement removes the wait for your driver.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A run has 7 hours of driving with a 3-hour live load and a 3-hour live unload. Switched to drop-and-hook at both ends (30 minutes each), how much of the 14-hour window does it use?', o: ['13 hours, since the driving is the same', '7 hours, because only driving time counts', '11 hours, the same as the driving limit', '8 hours, leaving about 6 for other work'], a: 3, e: 'Driving 7 hours plus 30 minutes at each end is 8 hours of the window, against 13 hours with live loading and unloading. Dock time counts against the window even though it isn\'t driving, which is exactly what drop-and-hook saves.' },
    { t: 'scenario', q: 'A loaded pool trailer has sat at a customer for 9 days and nobody knows why. What do you do?', o: ['Check its record and ask the customer about it', 'Leave it, since pool trailers are the customer\'s to manage', 'Send a driver to haul it back to the terminal today', 'Note it for the next monthly yard check'], a: 0, e: 'A loaded trailer sitting 9 days may be a forgotten load or a billing gap. Check the record and ask the customer before moving it. The trailer is still yours to track, hauling it back without asking may take freight the customer needs, and waiting a month lets it sit longer.' }
  ],
  takeaways: ['Dock time comes out of the 14-hour window; drop-and-hook gives it back.', 'On power-only the driver still inspects the trailer, including its annual inspection record.', 'Record both trailer numbers, the seal and the time at every swap.'],
  tips: ['Keep each customer\'s usual live-unload time; it shows where a pool would pay.', 'Ask drivers to send the dropped and hooked trailer numbers in one message.'],
  mistakes: ['Assuming power-only trailers are someone else\'s problem.', 'Hooking a preloaded trailer without matching the seal to the BOL.']
});

/* ---------- Operations Advanced: Team and Relay Planning ---------- */
deepen2('opsadvanced.m4.l2', {
  minutes: 22,
  body: [
    { h: 'Why the math matters' },
    `A solo driver can drive at most 11 hours a day, and only inside a 14-hour window, so a truck with one driver sits for at least 10 hours of every 24. A [[Team drivers|team]] keeps the truck moving while one driver rests, so a team can cover roughly twice the daily miles. A [[Relay|relay]] does the same with fresh drivers along the lane. Both only work if every driver's own limits fit the plan; a team is two sets of limits, never one 22-hour limit.`,
    { h: 'How the sleeper berth split works for a team' },
    `Each team driver needs 10 hours off duty, but sleeping 10 hours straight while the partner drives doesn't always fit. The [[Sleeper berth split|sleeper berth split]] lets a driver take the 10 hours in two parts: one of **at least 7 hours in the sleeper berth**, and one of **at least 2 hours** (off duty or in the sleeper), together at least 10 hours. When the two parts pair up, neither counts against the 14-hour window. That is how teams swap roughly every 5 to 8 hours and keep both drivers legal.`,
    { table: { head: ['Split', 'Valid?', 'Why'], rows: [
      ['7 h sleeper + 3 h off duty', 'Yes', 'A 7+ hour sleeper period and a 2+ hour period, 10 in total'],
      ['8 h sleeper + 2 h sleeper', 'Yes', 'Both parts may be in the sleeper berth'],
      ['6 h sleeper + 4 h off duty', 'No', 'No period of 7 hours in the sleeper berth'],
      ['7 h sleeper + 1.5 h off duty', 'No', 'The shorter part is under 2 hours and the total is under 10']
    ] } },
    { h: 'A relay on paper' },
    `Driver A leaves at 04:00 and meets driver B at a staffed company yard at 13:30. They check the seal together, swap trailers, and A drives B's trailer home while B takes the load on. Each driver stays inside their own 11 and 14 hours, and both sleep at home.`,
    { ig: 'gantt', icon: 'route', title: 'A relay: two drivers, one load, both home tonight', from: '04:00', to: '23:00', ticks: ['04:00', '08:00', '12:00', '16:00', '20:00', '23:00'], rows: [
      { l: 'Driver A drives', s: '04:00', e: '13:30', tone: 'info', note: '9 h with a break at 09:00' },
      { l: 'Seal check, swap', s: '13:30', e: '14:00', tone: 'warning', note: 'Both drivers' },
      { l: 'A drives home', s: '14:00', e: '16:00', tone: 'info', note: '2 h: 11 in total' },
      { l: 'Driver B drives', s: '14:00', e: '23:00', tone: 'success', note: '8.5 h with a break' }
    ], note: 'Driver A\'s window runs 04:00 to 18:00; B comes on duty at 13:00, so B\'s ends at 03:00.' },
    { h: 'Planning a team load: two ways' },
    { tabs: [
      { label: 'One big clock', body: [
        { dialog: [['Broker', 'Can a team do 2,000 miles in 36 hours?'], ['You', 'Sure, two drivers means 22 hours of driving a day.']] },
        { ul: ['2,000 miles at 50 mph is 40 hours of driving: more than the 36 hours on the clock.', 'Treats the team as one driver with a bigger limit.'] }
      ] },
      { label: 'Each driver\'s hours', body: [
        { dialog: [['Broker', 'Can a team do 2,000 miles in 36 hours?'], ['You', 'At our 50 mph average that\'s 40 hours of driving, so no. Each driver also needs their 10 hours off. Realistically it\'s about 44 to 48 hours.'], ['Broker', 'Then 48 hours it is.']] },
        { ul: ['Runs the numbers before saying yes.', 'Plans from each driver\'s own limits and rest.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: "the co-driver is resting, so they\'re off duty"', text: 'Riding in the passenger seat while the truck moves is on-duty time, with one exception: up to 3 hours right before or after a sleeper berth period of at least 7 hours may be logged off duty (49 CFR 395.2). Resting in the passenger seat isn\'t sleeper berth time. Compliance decides exactly how your fleet logs team time.' } }
  ],
  practiceTitle: 'Plan teams and relays',
  practice: [
    { h: '1. Valid split or not?' },
    { exercise: { type: 'classify', prompt: 'Is each 10-hour split valid under 49 CFR 395.1(g)?', categories: ['Valid split', 'No 7-hour sleeper period', 'Too short in total'], items: [
      { text: '7 h in the sleeper, then 3 h off duty', answer: 'Valid split', why: 'One sleeper period of 7+ hours and one of 2+ hours, 10 hours together.' },
      { text: '8 h in the sleeper, then 2 h in the sleeper', answer: 'Valid split', why: 'Both parts can be in the sleeper berth; 8 + 2 meets every condition.' },
      { text: '7.5 h in the sleeper, then 2.5 h off duty', answer: 'Valid split', why: 'Any split with 7+ in the sleeper and 2+ elsewhere, totalling 10, works.' },
      { text: '6 h in the sleeper, then 4 h off duty', answer: 'No 7-hour sleeper period', why: 'The total is 10, but neither part is 7 hours in the sleeper berth.' },
      { text: '5 h in the sleeper, twice', answer: 'No 7-hour sleeper period', why: 'Two 5-hour periods never include the required 7-hour sleeper period.' },
      { text: '8 h in the sleeper, then 1 h off duty', answer: 'Too short in total', why: 'Only 9 hours, and the shorter part is under the 2-hour minimum.' }
    ] } },
    { h: '2. Can a team do it?' },
    { exercise: { type: 'extract', sourceLabel: 'Expedited request', source: '1,050-mile load. Lane average 50 mph. Each team driver will drive about 10 hours in the next 24.', fields: [
      { label: 'Driving hours the load needs', accept: ['21'] },
      { label: 'Miles the team covers with 20 hours of driving', accept: ['1000', '1,000'] },
      { label: 'Could a solo driver do it within one 14-hour window? (yes/no)', accept: ['no', 'n'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '1,050 ÷ 50 = 21 hours of driving. 20 hours × 50 mph = 1,000 miles, so the team needs a little over a day. A solo driver can drive at most 11 hours in one window, about 550 miles.' }] },
    { h: '3. Choose the swap point' },
    { exercise: { type: 'choose', prompt: 'You are setting up a relay on a 1,100-mile lane. Where should drivers swap trailers?', options: [
      { text: 'A staffed company yard 8 miles off the route near the halfway point', correct: true, why: 'Secure, lit and staffed, so the seal check and swap happen safely and on record.' },
      { text: 'The interstate shoulder at the exact halfway mile marker', correct: false, why: 'A shoulder is for emergencies only and is dangerous for a trailer swap.' },
      { text: 'An unlit lot behind a closed store at the halfway point', correct: false, why: 'Unsecured and unwatched: a cargo theft risk while trailers sit unhooked.' },
      { text: 'Wherever both drivers are when one runs low on hours', correct: false, why: 'Without a planned point the swap is late, unsecured and hard to record.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'In a relay, driver B comes on duty at 12:00, but the inbound trailer arrives 5 hours late, at 17:00. B planned 10 hours of driving. What changes?', o: ['Nothing, as B has used no driving time yet', 'B gets a fresh 14-hour window from 17:00', 'B\'s window ends 02:00: about 8.5 h of driving', 'B can drive 11 hours, then take the break'], a: 2, e: 'B\'s 14-hour window started at 12:00, so it ends at 02:00 whatever time the trailer arrives. From 17:00 that leaves 9 hours, minus a 30-minute break, so about 8.5 hours of driving, not the 10 planned. Re-plan the delivery or the next swap now.' },
    { t: 'scenario', q: 'A broker asks whether a team can run 2,000 miles in 36 hours. Your lane average is 50 mph. What do you answer?', o: ['Yes: two drivers have 44 hours of driving in 36', 'No: it needs about 40 hours of driving alone', 'Yes, as long as each driver splits 7/3', 'No: a team is limited to 11 hours a day in total'], a: 1, e: '2,000 miles at 50 mph is 40 hours of driving, more than the 36 hours available, before anyone rests. Each driver has their own 11-hour limit, so a team isn\'t capped at 11 in total, but the clock still runs out. A sleeper split doesn\'t create extra driving time.' }
  ],
  takeaways: ['A team is two drivers with two sets of limits, not one 22-hour limit.', 'A valid split has 7+ hours in the sleeper berth plus 2+ hours, totalling 10.', 'A late inbound trailer eats the next relay driver\'s window.'],
  tips: ['Convert every expedited request into driving hours before you answer.', 'Pick relay points that are staffed, lit and on your own property where you can.'],
  mistakes: ['Promising team transit times without dividing miles by a real average speed.', 'Forgetting that a relay driver\'s window starts when they come on duty, not when the trailer arrives.']
});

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
deepen2('opsadvanced.m4.l3', {
  minutes: 23,
  body: [
    { h: 'Why hazmat mistakes are different' },
    `Most dispatch mistakes cost money. A hazmat mistake can also hurt the public: a leaking drum in a tunnel, a fire with no papers telling firefighters what is burning, an untrained driver at a crash. The rules (49 CFR Parts 171 to 180 and 397) exist so that anyone who meets the truck can see what it carries and how to respond. Hazmat violations also count in their own category of the carrier's safety scores.`,
    { h: 'Reading the shipping paper' },
    `The shipper describes each hazardous material on the shipping paper in a set order. Dispatch doesn't have to classify anything, but should be able to read it.`,
    { msg: { kind: 'note', title: 'Shipping paper line (example)', text: 'UN1263, Paint, 3, PG II · 12 drums · 2,400 lb · Emergency contact (24 h): 800-555-0144' } },
    { accordion: [
      { title: 'UN1263', text: 'The **identification number**: four digits that tell responders exactly which material it is. The same number appears on the emergency response guide.' },
      { title: 'Paint', text: 'The **proper shipping name**, the official name of the material in the hazmat table.' },
      { title: '3', text: 'The **hazard class**: 3 is flammable liquid. Class 8 is corrosive, class 2 gases, and so on. The class decides the placard.' },
      { title: 'PG II', text: 'The **packing group**: I is great danger, II medium, III minor. It shows how dangerous this material is within its class.' },
      { title: 'Emergency contact (24 h)', text: 'A number that must be answered around the clock while the material is in transport (49 CFR 172.604). Papers without one aren\'t ready to ship.' }
    ] },
    { h: 'When placards are needed' },
    { table: { head: ['Material', 'Placard when', 'Examples'], rows: [
      ['Table 1 materials', 'Any amount', 'Explosives 1.1 to 1.3, poison gas (2.3), dangerous when wet (4.3), poison inhalation hazard'],
      ['Table 2 materials', '1,001 lb or more in total on the vehicle', 'Flammable liquids (3), corrosives (8), flammable gases (2.1), oxidizers (5.1)'],
      ['Any hazmat in bulk packaging', 'Any amount', 'A tank, or a bulk bin over 450 liters']
    ] } },
    `The 1,001 lb threshold counts **all Table 2 materials together** (49 CFR 172.504). 700 lb of paint plus 400 lb of a corrosive is 1,100 lb, so placards are required even though neither material alone reaches the threshold. A load under the threshold is still hazmat: it still needs shipping papers and emergency response information.`,
    { h: 'Vetting the load: two ways' },
    { tabs: [
      { label: 'Taking it on trust', body: [
        { dialog: [['Broker', '1,200 lb of paint and some cleaner in drums, Tuesday.'], ['You', 'Sounds small, we\'ll send whoever\'s free.']] },
        { ul: ['Never asks for the hazard classes or the total weight.', 'Sends a driver who may have no endorsement or training.', 'Nobody checks the route for tunnel restrictions.'] }
      ] },
      { label: 'Asking the right questions', body: [
        { dialog: [['Broker', '1,200 lb of paint and some cleaner in drums, Tuesday.'], ['You', 'Can you send the shipping paper description? I need the UN numbers, classes and weights.'], ['Broker', 'UN1263 paint, class 3, 800 lb. UN1760 corrosive liquid, class 8, 400 lb.'], ['You', 'That\'s 1,200 lb of Table 2 material, so it needs placards. I\'ll put an endorsed driver on it and check the route. Please confirm the shipper is supplying placards.']] },
        { ul: ['Gets the facts from the shipping paper, not a guess.', 'Adds the Table 2 weights to decide on placards.', 'Matches driver, route and placards before booking.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Who does what if something goes wrong', text: 'Serious incidents need a phone report to the federal authorities as soon as practical, and many incidents need a written report within 30 days (49 CFR 171.15 and 171.16). Safety and compliance own those reports. Dispatch\'s job is the driver\'s safety, 911, and getting safety on the phone straight away.' } },
    `**Driver check.** The hazmat endorsement needs a TSA security threat assessment and expires with it, and the carrier must give hazmat training at least every three years (49 CFR 172.704). Keep a list of endorsed drivers with their expiry dates.`
  ],
  practiceTitle: 'Read the papers, plan the load',
  practice: [
    { h: '1. Read the shipping paper' },
    { exercise: { type: 'extract', sourceLabel: 'Shipping paper', source: 'UN1993, Flammable liquid, n.o.s. (contains xylene), 3, PG III · 8 drums · 3,520 lb · Emergency contact (24 h): 800-555-0182', fields: [
      { label: 'Identification number', accept: ['UN1993', '1993'] },
      { label: 'Hazard class', accept: ['3'] },
      { label: 'Packing group', accept: ['III', '3', 'PG III'] },
      { label: 'Placards needed? (yes/no)', accept: ['yes', 'y'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Class 3 is a Table 2 material, and 3,520 lb is well over 1,001 lb, so placards are required, along with an endorsed driver. PG III means the least dangerous packing group for this class, but it is still hazmat.' }] },
    { h: '2. Add up the load' },
    { exercise: { type: 'choose', prompt: 'One van carries 800 lb of a class 8 corrosive in drums and 300 lb of class 3 paint in cans. Does it need placards?', options: [
      { text: 'Yes: Table 2 materials add up to 1,100 lb, over 1,000', correct: true, why: 'The 1,001 lb threshold counts all Table 2 materials on the vehicle together.' },
      { text: 'No: each class is under 1,001 lb on its own', correct: false, why: 'The threshold is for the total of Table 2 materials, not each class separately.' },
      { text: 'Only for the corrosive, the larger amount', correct: false, why: 'Once the total passes the threshold, both materials are placarded.' },
      { text: 'No: drums and cans are not bulk packaging', correct: false, why: 'The bulk rule is a separate trigger; non-bulk loads still follow the weight threshold.' }
    ] } },
    { h: '3. Who owns each step?' },
    { exercise: { type: 'classify', prompt: 'Who is responsible for each part of a hazmat load?', categories: ['Shipper', 'Dispatch', 'Safety or compliance'], items: [
      { text: 'Classifying the material and writing the shipping paper', answer: 'Shipper', why: 'The shipper knows the product and must classify and describe it.' },
      { text: 'Supplying the placards for the load', answer: 'Shipper', why: 'The shipper provides the required placards when it offers the load (unless the truck already has them).' },
      { text: 'Assigning a driver with a current hazmat endorsement', answer: 'Dispatch', why: 'Dispatch matches the load to a qualified driver before booking.' },
      { text: 'Checking the route for tunnel and city restrictions', answer: 'Dispatch', why: 'Route planning before departure is dispatch work, not something to fix on the road.' },
      { text: 'Filing the incident report after a spill', answer: 'Safety or compliance', why: 'Incident reports have legal deadlines and content; safety or compliance owns them.' },
      { text: 'Deciding whether the carrier needs a hazmat safety permit', answer: 'Safety or compliance', why: 'Permits and insurance levels are compliance decisions for the carrier.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'The shipping papers for a placarded load list no emergency response phone number. What do you do?', o: ['Let the driver write in your office number', 'Dispatch it; the number is for bulk loads', 'Dispatch it and get the number by email later today', 'Hold it until the shipper corrects the papers'], a: 3, e: 'Hazmat shipping papers must carry a 24-hour emergency response number, and providing it is the shipper\'s job. Your office number isn\'t a monitored emergency line for that material, the rule isn\'t limited to bulk loads, and a truck shouldn\'t roll on papers that aren\'t complete.' },
    { t: 'scenario', q: 'Which of these materials needs placards even if the truck carries only 50 lb of it?', o: ['Class 3 flammable liquid, such as paint', 'Class 8 corrosive, such as a battery acid', 'Division 2.3 poison gas', 'Class 9 miscellaneous, such as dry ice'], a: 2, e: 'Poison gas (2.3) is a Table 1 material, placarded in any amount. Flammable liquids and corrosives are Table 2, placarded from 1,001 lb in total, and class 9 isn\'t placarded on domestic highway loads.' }
  ],
  takeaways: ['Read the shipping paper: ID number, name, class, packing group, emergency number.', 'Table 2 materials need placards at 1,001 lb or more, counted together.', 'Table 1 materials and any bulk hazmat need placards in any amount.'],
  tips: ['Ask brokers for the shipping paper description before you book any hazmat load.', 'Track endorsement and hazmat training expiry dates for every driver.'],
  mistakes: ['Checking each hazard class against 1,001 lb on its own instead of adding them up.', 'Booking a hazmat load from the broker\'s description without seeing the papers.']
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
deepen2('opsadvanced.m4.l4', {
  minutes: 22,
  body: [
    { h: 'Why a permit is a schedule, not a formality' },
    `An [[Oversize load|oversize or overweight]] permit is permission for one load, on one route, on certain days and at certain hours. It can take a day for a routine permit and weeks for a very large "superload" that needs a route survey. If the pickup slips past the permitted days, or the driver needs a different road, the permit usually has to be changed or bought again. That is why dispatch books these loads around the permit, not the other way round.`,
    { h: 'Weight is about axles, not only the total' },
    `On the Interstate the federal limits are **80,000 lb gross**, **20,000 lb on a single axle** and **34,000 lb on a tandem** (two axles close together), and the [[Bridge formula|bridge formula]] can lower the gross for short trucks (23 CFR 658.17). A truck under 80,000 lb gross can still be overweight on one axle group.`,
    { doc: { kind: 'Certified scale ticket', vendor: 'Certified scale', vendorSub: 'Sample ticket · fictional', no: 'Ticket 0051907', table: { head: ['Axle group', 'Weight', 'Limit'], rows: [
      { cells: ['Steer axle', '12,000 lb', '(tire and axle ratings)'] },
      { cells: ['Drive tandem', '35,000 lb', '34,000 lb'] },
      { cells: ['Trailer tandem', '32,500 lb', '34,000 lb'] }
    ] }, totals: [['Gross weight', '79,500 lb']] } },
    `The gross is legal, but the drive tandem is 1,000 lb over. For freight like this (pallets that can be moved), the fix is to slide the trailer tandems or shift the load and reweigh, **not** a permit. Permits for extra weight or size are generally issued only for **non-divisible** loads: ones that would lose their value, stop working, or take more than 8 work hours to take apart if split (23 CFR 658.5).`,
    { h: 'Height depends on the trailer too' },
    `A load's height on the road is the cargo's height **plus the deck height** of the trailer. A machine 9 ft 10 in tall (118 in) on a standard flatbed with a deck about 5 ft (60 in) high stands 178 in, nearly 15 ft. On a [[Step deck|step deck]] with a lower deck about 3 ft 6 in (42 in) high it stands 160 in, under 13 ft 6 in (162 in), the legal height in many states. The right trailer can remove the need for a height permit.`,
    { h: 'Booking an over-dimension load: two ways' },
    { tabs: [
      { label: 'Book first, ask later', body: [
        { dialog: [['Broker', 'Excavator, Friday 15:00 pickup, Ohio to Georgia.'], ['You', 'Sure, we have a flatbed free.'], ['Permits team (Friday 14:00)', 'It\'s 10 ft 4 in wide. Two of the states ban weekend moves. It can\'t leave until Monday morning.']] },
        { ul: ['No dimensions asked, so the permit problem appears a day late.', 'The truck sits loaded all weekend.'] }
      ] },
      { label: 'Dimensions first', body: [
        { dialog: [['Broker', 'Excavator, Friday 15:00 pickup, Ohio to Georgia.'], ['You', 'What are the length, width, height and weight, and do you have a spec sheet?'], ['Broker', '10 ft 4 in wide, 10 ft 2 in tall, 47,000 lb.'], ['You', 'That\'s over-width, and on our flatbed it would be over-height too, so I\'d put it on a step deck. With weekend travel bans on the route, the realistic pickup is Monday 07:00. Shall I get permits started for that?']] },
        { ul: ['Gets exact dimensions before saying yes.', 'Picks a trailer that solves the height problem.', 'Books the pickup around the permitted travel days.'] }
      ] }
    ] }
  ],
  practiceTitle: 'Size, weight and permits',
  practice: [
    { h: '1. Work out the height' },
    { exercise: { type: 'extract', sourceLabel: 'Machine and trailers', source: 'Machine height 118 in. Flatbed deck height 60 in. Step deck lower deck height 42 in. Legal height on the route: 13 ft 6 in (162 in).', fields: [
      { label: 'Total height on the flatbed (in)', accept: ['178'] },
      { label: 'Total height on the step deck (in)', accept: ['160'] },
      { label: 'Which trailer keeps it legal? (flatbed/step deck)', accept: ['step deck', 'stepdeck', 'step-deck'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Flatbed: 118 + 60 = 178 in (14 ft 10 in), over 162. Step deck: 118 + 42 = 160 in (13 ft 4 in), under 162, so no height permit on this route.' }] },
    { h: '2. Read the scale ticket' },
    { exercise: { type: 'choose', prompt: 'A palletized load weighs: steer 11,800 lb, drive tandem 35,600 lb, trailer tandem 31,900 lb, gross 79,300 lb. What do you do?', options: [
      { text: 'Slide the trailer tandems or shift pallets to move weight off the drives, then reweigh', correct: true, why: 'The gross is legal; only the drives are 1,600 lb over, and pallets can be moved.' },
      { text: 'Apply for an overweight permit for the drive axles', correct: false, why: 'Permits are for loads that can\'t be divided; pallets can be moved or removed.' },
      { text: 'Run it, since the gross is under 80,000 lb', correct: false, why: 'Axle limits apply as well as the gross; 35,600 lb on a tandem is over 34,000.' },
      { text: 'Have the driver burn fuel before the first scale', correct: false, why: 'Fuel sits mostly on the drives, but it would take hours of driving overweight to burn off.' }
    ] } },
    { h: '3. Book it in the right order' },
    { exercise: { type: 'order', prompt: 'Put the steps for booking an over-dimension load in order.', items: ['Get exact length, width, height and weight, and the trailer\'s deck height', 'Send them to the permits team or permit service', 'Set the pickup around the permitted travel days and hours', 'Book any escorts the permits require', 'Give the driver the permits and route before departure'] } }
  ],
  checks: [
    { t: 'scenario', q: 'A shipper wants to load 88,000 lb of bagged cement on one truck and asks you to get an overweight permit. What do you say?', o: ['Fine, once each state on the route has issued one', 'Fine, as long as it runs in daylight with escorts', 'A permit is only for loads that can\'t be split', 'Fine, since 88,000 lb is under superload weight'], a: 2, e: 'Bagged cement can be split across two trucks, so it isn\'t a non-divisible load and won\'t get an overweight permit. Daylight, escorts and superload levels are conditions on permits for loads that do qualify.' },
    { t: 'scenario', q: 'A scale ticket reads: steer 12,000, drives 35,000, trailer 32,500, gross 79,500 lb. Is the truck legal on the Interstate?', o: ['Yes: the gross is under 80,000 lb', 'No: the drive tandem is 1,000 lb over 34,000', 'No: the steer axle is over 10,000 lb', 'Yes: axle limits apply only with a permit'], a: 1, e: 'Federal limits cover axle groups as well as the gross: 34,000 lb on a tandem. The drives are 1,000 lb over even though the gross is legal. There is no 10,000 lb steer limit in the federal rules, and axle limits apply to every truck.' }
  ],
  takeaways: ['Legal gross isn\'t enough: single axles 20,000 lb, tandems 34,000 lb.', 'Permits are for non-divisible loads; divisible freight is reloaded or split instead.', 'Height on the road is cargo plus deck height: the right trailer can avoid a permit.'],
  tips: ['Ask for a spec sheet with dimensions and weight for any machine.', 'Know the deck heights of your flatbeds, step decks and lowboys.'],
  mistakes: ['Asking for a permit to cover an overloaded but divisible load.', 'Quoting an over-dimension load before the permits team has seen the dimensions.']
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
deepen2('opsadvanced.m5.l1', {
  minutes: 22,
  body: [
    { h: 'Why the border is a deadline, not a place' },
    `At the border, customs officers decide in minutes whether a truck goes on. They can only do that if the electronic paperwork arrived **before** the truck did. Anything missing at that moment means the truck waits in a lot, burning the driver's 14-hour window while the dock appointment on the other side passes. Most of a cross-border load's risk is decided at the desk, hours before the truck reaches the bridge.`,
    { h: 'Two filings, two different people' },
    { table: { head: ['Filing', 'Who sends it', 'What it tells customs', 'When'], rows: [
      ['Electronic manifest (eManifest in Canada, ACE manifest in the U.S.)', 'The carrier, or a service it hires', 'Which truck, trailer, driver and shipment are coming', 'Before arrival: at least 1 hour for highway carriers entering Canada; 1 hour entering the U.S. (30 minutes for FAST trucks)'],
      ['Import entry (release request)', 'The importer\'s [[Customs broker|customs broker]]', 'What the goods are, their value and duty', 'Before arrival, so customs can match it to the manifest']
    ] } },
    `The two are linked by a shipment number, often printed as a barcode label (PARS for Canada, PAPS for the U.S.) that the driver carries with the papers. The customs broker needs that number and the **commercial invoice** (the seller's invoice showing goods, quantities and value) to file the entry.`,
    { callout: { kind: 'warning', title: 'Customs broker is not freight broker', text: 'A freight broker arranges trucks for a load. A customs broker is a licensed specialist who files the importer\'s customs entry. When someone says "the broker", ask which one.' } },
    { h: 'Checking the load before it leaves: two ways' },
    { tabs: [
      { label: 'Hoping it\'s done', body: [
        { dialog: [['Driver', 'Loaded at the shipper. Heading to the bridge, about 3 hours.'], ['You', 'Great, have a safe trip.'], ['Driver (3 hours later)', 'Customs says there\'s no entry on file. They sent me to the lot.']] },
        { ul: ['Nobody confirmed the customs broker had the invoice.', 'The manifest and entry weren\'t matched before departure.'] }
      ] },
      { label: 'Confirming before departure', body: [
        { dialog: [['Driver', 'Loaded at the shipper. Here\'s the commercial invoice and PARS label.'], ['You', 'Thanks. Hold a few minutes while I confirm the customs broker has the invoice and our manifest is in.'], ['Customs broker', 'Got the invoice, entry filed against that PARS number.'], ['You', 'You\'re good to roll. Manifest is filed for a 15:30 arrival. Call me if the wait at the bridge passes an hour.']] },
        { ul: ['Driver doesn\'t leave until both filings are confirmed.', 'Dispatch knows the expected arrival time the filings were made for.'] }
      ] }
    ] },
    { h: 'Cabotage: who may haul domestic loads' },
    `A foreign driver or truck can deliver a load into the other country and pick up a load going back, but generally can't carry freight between two points inside the other country. That point-to-point domestic move is called [[Cabotage|cabotage]], and the limits apply both ways between the U.S. and Canada. If a plan has a Canadian driver hauling between two U.S. cities, stop and check with compliance first.`
  ],
  practiceTitle: 'Get it filed, get it across',
  practice: [
    { h: '1. Work out the manifest deadline' },
    { exercise: { type: 'extract', sourceLabel: 'Two trucks entering the U.S.', source: 'Truck 1: not a FAST carrier, expected at the port of entry 14:20. Truck 2: FAST carrier and driver, expected at the port 09:45. Highway manifest must arrive at least 1 hour before arrival, or 30 minutes for FAST shipments.', fields: [
      { label: 'Truck 1: manifest filed by', accept: ['13:20', '1320', '1:20 pm', '1:20'] },
      { label: 'Truck 2: manifest filed by', accept: ['09:15', '9:15', '0915', '9:15 am'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Truck 1: 14:20 minus 1 hour = 13:20. Truck 2 uses the FAST rule: 09:45 minus 30 minutes = 09:15. These are the latest times; most carriers file well before.' }] },
    { h: '2. Before the truck rolls' },
    { exercise: { type: 'order', prompt: 'Put the steps for a northbound load into Canada in order.', items: ['Confirm the importer\'s customs broker when the load is booked', 'Get the commercial invoice sent to the customs broker', 'File the carrier\'s eManifest for the expected arrival time', 'Confirm the customs broker has filed the entry', 'Release the driver to the border with the papers and shipment barcode'] } },
    { h: '3. A late invoice' },
    { exercise: { type: 'choose', prompt: 'The truck is loaded, but the shipper says the commercial invoice "will follow tomorrow". The border is 2 hours away. What do you do?', options: [
      { text: 'Hold the truck and tell the customer the entry can\'t be filed without it', correct: true, why: 'Without the invoice the customs broker can\'t file, so the truck would only wait at the border instead.' },
      { text: 'Send the truck; the driver can explain at the booth', correct: false, why: 'Officers release against filings, not explanations; the truck would be sent to wait in the lot.' },
      { text: 'Have the driver write up a list of goods and values', correct: false, why: 'Values and descriptions come from the importer\'s documents, never from the driver.' },
      { text: 'Send the truck and file the manifest without an entry', correct: false, why: 'The manifest alone doesn\'t release goods; customs also needs the entry.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A broker on the phone says "the broker will handle customs". You are booking the truck through a freight broker. What do you ask?', o: ['Nothing; the freight broker files the customs entry', 'Who the importer\'s customs broker is and how to reach them', 'Whether the driver can pay the duty at the border booth', 'Which customs value the freight broker will declare'], a: 1, e: 'Freight brokers arrange trucks; licensed customs brokers file entries for the importer. You need the customs broker\'s name and contact to send papers and confirm the entry. Drivers don\'t settle duty at the booth, and the freight broker doesn\'t declare customs values.' },
    { t: 'scenario', q: 'A Canadian-based driver delivers in Chicago. A shipper offers a load from Chicago to Detroit. What do you do?', o: ['Take it, since the driver is already in the U.S.', 'Take it if the load stays under 500 miles', 'Ask compliance; it may be cabotage and not allowed', 'Take it if a U.S. freight broker books it'], a: 2, e: 'Chicago to Detroit is a domestic U.S. move, and a foreign driver carrying it is cabotage, generally not allowed. Being in the country already, a short distance or who books it doesn\'t change that. Compliance checks before any such plan.' }
  ],
  takeaways: ['Two filings: the carrier\'s manifest and the customs broker\'s entry, both before arrival.', 'No commercial invoice, no entry: confirm it reached the customs broker before the truck leaves.', 'Foreign drivers generally can\'t haul domestic point-to-point loads (cabotage).'],
  tips: ['Record the expected border arrival time the manifest was filed for.', 'Keep each customer\'s customs broker contact in the customer record.'],
  mistakes: ['Confusing the freight broker with the customs broker.', 'Letting a truck leave before the entry is confirmed.']
});

/* ---------- Operations Advanced: Load Recovery ---------- */
deepen2('opsadvanced.m5.l2', {
  minutes: 22,
  body: [
    { h: 'Why recoveries go wrong' },
    `A recovery is a load in trouble with the clock still running. The pressure is to pick the first option that answers the phone. The costly mistakes come from skipping two checks: whether the plan actually beats the appointment once **everyone's hours** are counted, and whether the freight's [[Chain of custody|chain of custody]] (the record of who had it, when, and sealed with what) survives each handover.`,
    { h: 'Comparing options with real times' },
    `Work out a delivery time for each option, not a feeling. A short repair can lose to a [[Repower|repower]] if the original driver's 14-hour window runs out after the repair; a repower can lose if the relief driver is three hours away.`,
    { ig: 'gantt', icon: 'clock', title: 'Breakdown at 10:00, 200 miles from the receiver', from: '10:00', to: '20:00', ticks: ['10:00', '12:00', '14:00', '16:00', '18:00', '20:00'], rows: [
      { l: 'Repair: shop work', s: '10:00', e: '15:30', tone: 'warning', note: 'Parts arrive 14:00' },
      { l: 'Repair: original driver', s: '15:30', e: '17:00', tone: 'critical', note: 'Hours run out 17:00' },
      { l: 'Repower: relief drive in', s: '10:30', e: '12:30', tone: 'neutral', note: 'Relief is 100 mi away' },
      { l: 'Repower: handover', s: '12:30', e: '13:00', tone: 'info', note: 'Seal check, photos' },
      { l: 'Repower: to receiver', s: '13:00', e: '17:00', tone: 'success', note: 'ETA 17:00' }
    ], note: 'The repair looks quicker until the first driver\'s 14-hour window ends at 17:00, with only 1.5 hours of the 4-hour drive done.' },
    { h: 'Handovers: two ways' },
    { tabs: [
      { label: 'Quick swap', body: [
        { dialog: [['Relief driver', 'I\'m hooked to the trailer. Heading out.'], ['You', 'Thanks, go.']] },
        { ul: ['No seal number checked, so nobody can show the trailer was still sealed.', 'If the receiver finds a shortage, both carriers point at each other.'] }
      ] },
      { label: 'Recorded handover', body: [
        { dialog: [['Relief driver', 'I\'m at the trailer.'], ['You', 'Before you hook: photo the seal and read me the number.'], ['Relief driver', 'Seal 4471052, intact.'], ['You', 'Matches the BOL. Note the time and place on your log and send the photo. Then you\'re good to go.']] },
        { ul: ['Seal matches the paperwork at the handover.', 'Time, place, people and photo are in the load record.'] }
      ] }
    ] },
    { callout: { kind: 'warning', title: 'Before any transfer of freight', text: 'Moving freight to another trailer breaks the original seal. Get the customer\'s or broker\'s approval in writing first, and for high-value loads ask security too. Then record the old seal, piece count, photos and the new seal before the doors close.' } }
  ],
  practiceTitle: 'Plan the recovery',
  practice: [
    { h: '1. Compare the options' },
    { exercise: { type: 'extract', sourceLabel: 'Breakdown notes', source: 'Truck broke down 10:00, 200 miles (about 4 h) from the receiver; trailer fine. Repair: shop finishes 15:30; driver\'s 14-hour window ends 17:00. Repower: relief driver reaches the truck 12:30, handover 30 minutes, then 4 h to the receiver. Receiver open until 18:00.', fields: [
      { label: 'Repower ETA at the receiver', accept: ['17:00', '1700', '5:00 pm', '5 pm', '5pm'] },
      { label: 'Can the original driver deliver today after the repair? (yes/no)', accept: ['no', 'n'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Repower: 12:30 + 0:30 handover + 4:00 driving = 17:00, inside the 18:00 close. Repair: ready 15:30, but the window ends 17:00, leaving only 1.5 h for a 4 h drive, so no delivery today.' }] },
    { h: '2. Pick the option' },
    { exercise: { type: 'classify', prompt: 'Which recovery fits each situation?', categories: ['Wait for repair', 'Repower', 'Transfer freight', 'Return to shipper'], items: [
      { text: 'Flat tractor tire, service truck 40 minutes out, delivery is tomorrow', answer: 'Wait for repair', why: 'A short fix with plenty of time; no handover needed.' },
      { text: 'Driver injured, tractor and trailer fine', answer: 'Repower', why: 'The trailer can go on; it needs a new driver, and the driver needs care first.' },
      { text: 'Tractor engine failure, trailer and freight fine', answer: 'Repower', why: 'A new tractor takes the same sealed trailer, keeping the seal intact.' },
      { text: 'Trailer roof torn in a storm, freight still dry', answer: 'Transfer freight', why: 'The trailer can\'t protect the freight; it moves to a sound trailer with approval and records.' },
      { text: 'Receiver refuses the whole load as damaged; shipper wants it back', answer: 'Return to shipper', why: 'The customer\'s instructions decide; the claim follows.' }
    ] } },
    { h: '3. What goes in the handover record?' },
    { exercise: { type: 'multi', prompt: 'A transfer between trailers. Which must you record?', options: [
      { text: 'The old seal number and its condition', correct: true, why: 'Shows the freight was sealed up to the transfer.' },
      { text: 'The new seal number', correct: true, why: 'The receiver will check it against your record.' },
      { text: 'Piece count and photos before and after', correct: true, why: 'Proves how much freight moved and in what condition.' },
      { text: 'Time, place and who was present', correct: true, why: 'Makes the handover traceable if anything is questioned.' },
      { text: 'The broker\'s rate for the load', correct: false, why: 'Billing data, not custody; it proves nothing about the freight.' },
      { text: 'The relief driver\'s home address', correct: false, why: 'Private and not needed; their name and company identify them.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A trailer of laptops needs its freight moved to another trailer after a yard accident. The new trailer is ready. What comes first?', o: ['Start the transfer to save time, then report it', 'Get security\'s and the customer\'s approval', 'Transfer it, as long as the drivers take photos', 'Leave the old seal on the new trailer\'s doors'], a: 1, e: 'High-value freight transfers need security and customer approval before anyone opens the doors. Photos are part of the record, not a substitute for approval, reporting afterwards is too late, and a seal can\'t be moved from one trailer to another: the new trailer gets a new seal.' },
    { t: 'scenario', q: 'A relief driver arrives for a repower. The seal number on the trailer doesn\'t match the BOL. What do you do?', o: ['Have the driver leave, and sort it out at delivery', 'Write the new number on the BOL and continue', 'Stop and photograph it; call the customer and safety', 'Cut the seal and count the freight right away'], a: 2, e: 'A mismatched seal may mean the trailer was opened. Stop, document it, and get instructions from the customer and safety before anyone moves or opens it. Leaving, changing the BOL or cutting the seal on your own destroys the evidence.' }
  ],
  takeaways: ['Compare recovery options by a real ETA that counts everyone\'s hours.', 'Check the seal at every handover; record time, place, people and photos.', 'Freight transfers need written approval first, and security for high-value loads.'],
  tips: ['Keep a recovery checklist with the seal and photo steps on it.', 'Ask the relief driver for their hours before you promise an ETA.'],
  mistakes: ['Choosing a repair without checking the driver\'s window afterwards.', 'Letting a relief driver hook up without checking the seal.']
});

/* ---------- Operations Advanced: The Load Lifecycle in the TMS ---------- */
deepen2('opsadvanced.m5.l3', {
  minutes: 21,
  body: [
    { h: 'Why one wrong field costs so much' },
    `Nobody re-types a load from scratch at each stage. Dispatch copies what order entry wrote, the driver works from the dispatch, and billing builds the invoice from all of it. So a mistake made in ten seconds at booking can cost hours weeks later: an invoice the customer rejects, a payment held back, detention that can't be proved. Getting it right once, at the start, is the cheapest fix there is.`,
    { h: 'The reference numbers that tie a load together' },
    { table: { head: ['Number', 'Who issues it', 'Why it matters'], rows: [
      ['Load or order number', 'The broker or customer (on the rate con)', 'The broker pays against it; an invoice without it is often rejected'],
      ['PO (purchase order) number', 'The buyer of the goods', 'The receiver uses it to find the delivery and check the dock appointment'],
      ['Pickup number', 'The shipper', 'The shipper won\'t release the freight without it'],
      ['BOL number', 'The shipper, on the bill of lading', 'Links the freight, the seal and the signed POD']
    ] } },
    `Enter every number exactly as written, in its own field. A PO typed into the pickup number box looks fine until the dock can't find the appointment.`,
    { h: 'An error caught late: two ways' },
    { tabs: [
      { label: 'Fixed on the invoice', body: [
        { dialog: [['Billing', 'The broker rejected the invoice. Their rate con says $1,680; we billed $1,860.'], ['You', 'Just change the invoice and resend it.']] },
        { ul: ['The load record still says $1,860, so revenue reports are wrong.', 'Nobody tells the person who typed it, so it happens again.'] }
      ] },
      { label: 'Fixed at the source', body: [
        { dialog: [['Billing', 'The broker rejected the invoice. Their rate con says $1,680; we billed $1,860.'], ['You', 'The rate con attached to the load agrees with them. I\'ll correct the load record so the invoice rebuilds from it.'], ['You (to the booker)', 'Heads up: load NFB-830114 was entered at $1,860, the rate con says $1,680. Looks like swapped digits. Can you double-check rates against the attached rate con at entry?']] },
        { ul: ['The record, the invoice and the reports now agree.', 'The person who made the entry learns from it.'] }
      ] }
    ] },
    { callout: { kind: 'tip', title: 'Times are evidence', text: 'Arrival and departure times prove detention and show who caused a delay. Use the most reliable source you have: the ELD or GPS arrival record, or the in and out times on the gate or dock paperwork. Record them when they happen, and note it if the driver\'s report differs.' } }
  ],
  practiceTitle: 'Enter it right, bill it right',
  practice: [
    { h: '1. Read the rate con' },
    { exercise: { type: 'extract', sourceLabel: 'Rate confirmation (excerpt)', source: 'Northfield Brokerage (northfield.example) · Load # NFB-830114 · Shipper: Cedar Paper Co., pickup # 4471-22 · Consignee: Lakeview Foods DC, PO 55182, appt 08:00 · Linehaul $1,680 all-in · Detention $50/h after 2 h free, with in/out times on the BOL', fields: [
      { label: 'Broker load number', accept: ['NFB-830114', 'NFB830114', '830114'] },
      { label: 'PO number', accept: ['55182'] },
      { label: 'Pickup number', accept: ['4471-22', '447122'] },
      { label: 'Rate ($)', accept: ['1680', '1,680', '$1,680', '$1680'] }
    ] } },
    { h: '2. Which stage needs it?' },
    { exercise: { type: 'classify', prompt: 'At which stage must each piece of data be entered or checked?', categories: ['Order entry', 'Dispatch', 'Tracking', 'Delivery'], items: [
      { text: 'Rate and accessorials from the rate con', answer: 'Order entry', why: 'Everything later is built on the rate entered at booking.' },
      { text: 'Pickup and PO numbers', answer: 'Order entry', why: 'They come with the order and the driver needs them at both docks.' },
      { text: 'Driver, tractor and trailer numbers', answer: 'Dispatch', why: 'Assigned when the load is planned to a truck.' },
      { text: 'Arrival and departure times at each stop', answer: 'Tracking', why: 'Recorded as they happen; they prove detention.' },
      { text: 'Signed POD with any shortage or damage noted', answer: 'Delivery', why: 'The proof that closes the load and supports the invoice.' }
    ] } },
    { h: '3. A rejected POD' },
    { exercise: { type: 'choose', prompt: 'The broker rejects your invoice: the POD has no receiver signature, only the driver\'s. What do you do?', options: [
      { text: 'Ask the receiver for a signed copy or their delivery record', correct: true, why: 'The broker needs proof from the receiver; their signed copy or receiving record gives it.' },
      { text: 'Have the driver sign the receiver\'s name', correct: false, why: 'That is a false document and can end the customer relationship.' },
      { text: 'Send the GPS track instead of a POD', correct: false, why: 'GPS shows the truck was there, not that the receiver accepted the freight.' },
      { text: 'Resend the same POD with a note', correct: false, why: 'Nothing has changed, so it will be rejected again.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'The driver says they arrived at 14:30. The GPS arrival record shows 13:52. Detention starts 2 hours after the 14:00 appointment. What do you enter?', o: ['14:30, since the driver was there', '13:52, the GPS arrival record', 'The appointment time, 14:00', 'No time until the driver checks'], a: 1, e: 'Use the most reliable source, the GPS arrival record, and note the driver\'s different report. The appointment time isn\'t when the truck arrived, and leaving it blank loses the evidence. A later arrival time could also make a late arrival look on time.' },
    { t: 'scenario', q: 'Three invoices this month were rejected for missing PO numbers, all from loads booked by one person. What is the best fix?', o: ['Have billing add the PO numbers by hand', 'Ask the brokers to stop asking for POs', 'Show the booker; make PO a required field', 'Bill those customers only once a month'], a: 2, e: 'Fix it at the source: show the person who made the entries and make the field required so a load can\'t be saved without it. Fixing invoices by hand repeats the work, brokers won\'t drop the PO, and billing less often doesn\'t fix the data.' }
  ],
  takeaways: ['Load, PO, pickup and BOL numbers each have a job; enter each in its own field.', 'Fix errors in the load record and tell whoever entered them.', 'Times are evidence: use the most reliable source and record them as they happen.'],
  tips: ['Compare the TMS entry to the attached rate con before you dispatch.', 'Scan PODs for a receiver signature before you close the load.'],
  mistakes: ['Putting a reference number in the wrong field.', 'Fixing the invoice and leaving the record wrong.']
});

/* ---------- Operations Advanced: Service Failures ---------- */
deepen2('opsadvanced.m5.l4', {
  minutes: 21,
  body: [
    { h: 'Why the first call matters most' },
    `When a load will be late, the customer's own plans break too: a receiving crew waits, a store shelf stays empty. Customers can plan around bad news they get early. What they can't forgive is finding out at the dock. Your first message is usually the moment they decide whether to trust you next time.`,
    { h: 'A recovery message has four parts' },
    { table: { head: ['Part', 'Example'], rows: [
      ['What happened', 'Truck T-611 had a tire failure at 09:40 near mile 212.'],
      ['Impact', 'It will miss the 14:00 appointment.'],
      ['Plan and new time', 'Tire service arrives 10:30; new ETA 16:15. Can you take it at 16:30?'],
      ['Next update', 'I\'ll confirm when the truck is rolling, by 11:30.']
    ] } },
    `If you don't know the new time yet, say so and give the time of your next update. "I'll know by 11:00 and will call you then" is honest and useful; a guess that slips twice is worse than no number.`,
    { h: 'The same news, two ways' },
    { tabs: [
      { label: 'Blame and fog', body: [
        { msg: { kind: 'note', title: 'To: customer', text: 'Driver had some issues, running behind. Will be there ASAP.' } },
        { ul: ['No cause, no time, no plan.', '"Driver issues" blames a person and tells the customer nothing.', 'The customer has to chase you for the next update.'] }
      ] },
      { label: 'Facts and a plan', body: [
        { msg: { kind: 'note', title: 'To: customer', text: 'Load NFB-830114: our truck had a tire failure at 09:40, about 3 hours out. It will miss the 14:00 appointment. Tire service arrives 10:30 and the new ETA is 16:15. Can your dock take it at 16:30? I\'ll confirm when the truck is rolling, by 11:30.' } },
        { ul: ['All four parts, in plain words.', 'Takes ownership: "our truck".', 'Asks for what the plan needs: a new dock time.'] }
      ] }
    ] },
    { h: 'Asking why, with facts at each step' },
    `A [[Root cause|root cause]] is the earliest cause you can actually change. Ask "why?" and answer each time with a fact you can check, not a guess.`,
    { table: { head: ['Why?', 'Answer (with evidence)'], rows: [
      ['Why was the load late?', 'The driver arrived at 16:10 for a 14:00 appointment (GPS record).'],
      ['Why did they arrive at 16:10?', 'They had to take a 10-hour break on the way (ELD).'],
      ['Why a 10-hour break mid-trip?', 'They started the load with 4 hours of driving left (ELD).'],
      ['Why was the load given to a driver with 4 hours left?', 'The appointment was booked without checking the driver\'s hours (load notes).'],
      ['Why weren\'t hours checked?', 'Hours aren\'t a step in the booking checklist.']
    ] } },
    `The fix is a process change: add a "hours checked against ETA" step to booking. "Tell drivers to hurry" would have fixed nothing.`,
    { callout: { kind: 'info', title: 'Watch dwell time too', text: '[[Dwell time|Dwell time]], how long trucks sit at a stop, often shows the real cause of a failure: a dock that always holds trucks four hours breaks every plan that assumes two. Log it by location and raise it with the customer using the numbers.' } }
  ],
  practiceTitle: 'Respond, then find the cause',
  practice: [
    { h: '1. Follow the whys' },
    { exercise: { type: 'order', prompt: 'Put this chain of causes in order, from the failure to the root cause.', items: ['The reefer load was rejected at 41°F; it should have been 34°F', 'The trailer was loaded without being pre-cooled', 'The driver arrived at the shipper with the reefer unit off', 'The dispatch message never said to pre-cool', 'The dispatch template has no field for pre-cool instructions'] } },
    { h: '2. Symptom, root cause or fix?' },
    { exercise: { type: 'classify', prompt: 'Sort each statement.', categories: ['Symptom', 'Root cause', 'Fix'], items: [
      { text: 'Three Monday loads arrived late', answer: 'Symptom', why: 'This is what the customer saw, not why it happened.' },
      { text: 'Monday loads were planned with drivers low on weekly hours', answer: 'Root cause', why: 'A process cause you can change, found by asking why.' },
      { text: 'Check weekly hours left when planning Monday loads', answer: 'Fix', why: 'A process change aimed at the root cause.' },
      { text: 'A receiver turned a load away for no appointment', answer: 'Symptom', why: 'What happened at the dock; the cause is somewhere earlier.' },
      { text: 'Appointments were requested but never confirmed in writing', answer: 'Root cause', why: 'The gap in the process that let the load arrive unbooked.' },
      { text: 'Make "appointment confirmed" a required field before dispatch', answer: 'Fix', why: 'Stops the same gap from happening again.' }
    ] } },
    { h: '3. The first message' },
    { exercise: { type: 'choose', prompt: 'A load will be late and you don\'t yet know by how much. Which message do you send the customer now?', options: [
      { text: 'Late due to a breakdown; I\'ll have a new ETA by 11:00 and call you', correct: true, why: 'Facts now, and a set time for the next update.' },
      { text: 'Running a bit behind, should still be close to on time', correct: false, why: 'Vague and likely wrong; it sets up a second disappointment.' },
      { text: 'Nothing until you have a firm ETA to give them', correct: false, why: 'The customer loses planning time they could have used.' },
      { text: 'The driver had a breakdown, which isn\'t our fault', correct: false, why: 'Blaming doesn\'t help them plan, and "not our fault" isn\'t yours to judge yet.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A late load was traced to "the driver missed the turn". What should you do with that answer?', o: ['Record it as the cause and close the review', 'Ask why again, with the route and dispatch notes', 'Warn the driver and add an hour to future ETAs', 'Assign that lane to a different driver from now on'], a: 1, e: 'A missed turn is a symptom. Asking why again, with evidence, may show a cause you can fix, such as an address that sends trucks to the wrong gate. Closing it, adding buffer or moving the lane leaves the real cause in place.' },
    { t: 'scenario', q: 'Your new ETA has slipped twice. The customer asks for a time you can promise. What do you say?', o: ['The earliest time you can hope for, just to calm them', 'The time the driver thinks they can make', 'A realistic time, with what could still change it', 'That you can\'t give a time until delivery'], a: 2, e: 'Give a realistic time with its risks, so they can plan, and follow up as promised. An optimistic time or the driver\'s guess risks a third slip, and refusing to give any time leaves them unable to plan.' }
  ],
  takeaways: ['A recovery message: what happened, impact, plan with new time, next update.', 'Ask why with evidence at each step until you reach a process you can change.', 'Track dwell time and repeat failures by location, customer and cause.'],
  tips: ['Set a reminder for every "next update" time you promise.', 'Save a recovery message template with the four parts.'],
  mistakes: ['Waiting for a firm ETA before telling the customer anything.', 'Stopping at "driver error" without asking why again.']
});

/* ---------- Operations Advanced: Running a Large Board ---------- */
deepen2('opsadvanced.m6.l1', {
  minutes: 22,
  body: [
    { h: 'Why big boards fail quietly' },
    `On a large board, trouble rarely arrives as a loud emergency. It builds quietly: a truck that will be empty tomorrow with nothing booked, a driver whose hours will run out before the next pickup, a promise of home time nobody wrote down. Each is easy to fix early and expensive to fix late. The skill is seeing them while they are still small.`,
    { h: 'Rank by risk, not by noise' },
    `A useful order: **safety first** (a driver in danger), then **things that will fail soon without you** (a late ETA the customer doesn't know about), then **things that will fail later** (a truck emptying tomorrow with no load), then **trucks on plan**. The driver who calls most often isn't necessarily the one who needs you most.`,
    { h: 'A day with planning protected' },
    { ig: 'gantt', icon: 'clock', title: 'One dispatcher\'s day, 18 trucks', from: '06:00', to: '18:00', ticks: ['06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00'], rows: [
      { l: 'Morning sweep of the board', s: '06:00', e: '06:45', tone: 'info', note: 'ETAs, hours, open issues' },
      { l: 'Calls and exceptions', s: '06:45', e: '10:00', tone: 'neutral', note: 'Live work' },
      { l: 'Planning block 1', s: '10:00', e: '11:00', tone: 'success', note: 'Trucks empty in 24 h' },
      { l: 'Calls and exceptions', s: '11:00', e: '14:30', tone: 'neutral', note: 'Live work' },
      { l: 'Planning block 2', s: '14:30', e: '15:30', tone: 'success', note: 'Tomorrow\'s loads, home time' },
      { l: 'Handoff to night desk', s: '17:30', e: '18:00', tone: 'warning', note: 'Promises and next checks' }
    ], note: 'During planning blocks, only safety and time-critical calls interrupt.' },
    { h: 'Handing a board over: two ways' },
    { tabs: [
      { label: 'Just the board', body: [
        { dialog: [['You', 'Board\'s all yours. Nothing major.'], ['Night dispatcher (at 23:00)', 'T-622 says you promised them home by Friday and they\'re on a load to Denver. What was the plan?']] },
        { ul: ['The promise lived only in your head.', 'The next dispatcher has to call you, or breaks it.'] }
      ] },
      { label: 'Board plus promises', body: [
        { dialog: [['You', 'Three things. T-604 is waiting on a tire; next check 20:00. T-611 is late to Lakeview; customer told, new appointment 07:30. T-622 has home time promised Friday evening: the Denver load reloads toward home on Thursday, booked in the TMS.'], ['Night dispatcher', 'Got it. Anything the drivers asked for?'], ['You', 'T-618 wants calls, not texts, after 22:00. It\'s in the driver notes.']] },
        { ul: ['Open issues come with a next check time.', 'Promises and agreed preferences are handed over and written down.'] }
      ] }
    ] }
  ],
  practiceTitle: 'Run the board',
  practice: [
    { h: '1. Now, planning block or scheduled check?' },
    { exercise: { type: 'classify', prompt: 'When should each item get your attention?', categories: ['Now', 'Next planning block', 'Scheduled check'], items: [
      { text: 'Driver reports smoke from the brakes on a downgrade', answer: 'Now', why: 'Safety comes first; get the driver stopped and safe.' },
      { text: 'ETA 15:40 for a 14:00 appointment, customer not yet told', answer: 'Now', why: 'The customer needs to know before the appointment passes.' },
      { text: 'Truck empties tomorrow at 09:00 with no next load', answer: 'Next planning block', why: 'Needs a plan today, but not in the next ten minutes.' },
      { text: 'Driver\'s home time due Friday; three loads to plan around it', answer: 'Next planning block', why: 'Planning work that needs a quiet hour to do well.' },
      { text: 'Truck on plan, next check call due at 16:00', answer: 'Scheduled check', why: 'Nothing needed until the check; then confirm it\'s still on plan.' }
    ] } },
    { h: '2. Can the truck take the next load?' },
    { exercise: { type: 'extract', sourceLabel: 'Board row', source: 'T-633 · driver came on duty 06:00 · driving so far today 6 h 10 min, with no 30-minute break yet · next pickup 75 miles away', fields: [
      { label: '14-hour window ends at', accept: ['20:00', '2000', '8 pm', '8:00 pm'] },
      { label: 'Driving time left today', accept: ['4:50', '4 h 50', '4h50', '4 h 50 min', '4h 50m'] },
      { label: 'Driving before a 30-minute break is due', accept: ['1:50', '1 h 50', '1h50', '1 h 50 min', '1h 50m'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '06:00 + 14 h = 20:00. 11 h − 6:10 = 4:50 of driving left. The break is due after 8 hours of driving: 8:00 − 6:10 = 1:50. The 75-mile pickup fits before the break.' }] },
    { h: '3. The handoff' },
    { exercise: { type: 'choose', prompt: 'You go off shift in 10 minutes. Which handoff note is best?', options: [
      { text: 'Open issues with next check times, promises made, and driver preferences you agreed', correct: true, why: 'The next dispatcher can keep every promise without calling you.' },
      { text: 'All trucks with their current location and status, in board order', correct: false, why: 'The board already shows this; it misses the promises.' },
      { text: '"Quiet day, nothing major" and your phone number', correct: false, why: 'Leaves the next dispatcher guessing, and relies on calling you.' },
      { text: 'A list of every message you sent today', correct: false, why: 'Too much to read; the important promises get lost in it.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'During your planning block, a driver calls to ask when they will be paid for last week. What do you do?', o: ['Answer it in full, since drivers come first', 'Note it and call back after the block', 'Drop planning for the day to handle pay', 'Tell the driver to call payroll every time'], a: 1, e: 'A pay question isn\'t safety or time-critical, so note it and call back after the block, or route it to payroll. Answering it now gives up the block, dropping planning brings back tomorrow\'s crisis, and a brush-off to payroll every time damages trust.' },
    { t: 'scenario', q: 'Two trucks need you at once: one driver reports a strong fuel smell in the cab, another is 40 minutes late for an appointment. Which first?', o: ['The late truck, since the customer is waiting', 'The fuel smell: get the driver stopped and safe', 'Whichever driver called you first', 'The late truck, then the fuel smell at its next stop'], a: 1, e: 'A fuel smell is a safety issue: the driver should stop safely and get out of the cab while you arrange help. Then tell the customer about the late truck. Order of calls or customer pressure doesn\'t outrank safety.' }
  ],
  takeaways: ['Rank work by risk: safety, fails soon, fails later, on plan.', 'Protect planning blocks; let only safety and time-critical calls interrupt.', 'Hand off open issues with check times, and every promise made.'],
  tips: ['Start each shift with a sweep: late ETAs, low hours, empty soon.', 'Write promises in the TMS driver notes the moment you make them.'],
  mistakes: ['Answering whoever calls loudest first.', 'Handing over the board without the promises.']
});

/* ---------- Operations Advanced: Choosing the Next Load ---------- */
deepen2('opsadvanced.m6.l2', {
  minutes: 22,
  body: [
    { h: 'Why "best rate" can lose money' },
    `Every mile the truck drives costs money: fuel, wages, tires, maintenance, insurance. Empty miles cost the same as loaded ones but earn nothing. So a load is only worth what it pays **minus** what all its miles cost, and where it leaves the truck decides what the next load costs to reach.`,
    { h: 'From revenue per mile to profit' },
    `Many carriers work out a **cost per mile** for running a truck. With an assumed cost of $1.90 per mile:`,
    { table: { head: ['Load', 'Empty + loaded miles', 'Pay', 'Revenue per total mile', 'Pay minus cost ($1.90 × miles)'], rows: [
      ['E', '40 + 380 = 420', '$1,092', '$2.60', '$1,092 − $798 = $294'],
      ['F', '75 + 160 = 235', '$512.30', '$2.18', '$512.30 − $446.50 = $65.80']
    ] } },
    `Your company's real cost per mile comes from finance; $1.90 here is just for practice. The point stands: a load can look fine on its rate and leave almost nothing once every mile is paid for.`,
    { h: 'Thinking two loads ahead' },
    `When a load delivers into a weak market, the next move matters as much as this one. [[Triangle routing|Triangle routing]] plans three legs, for example from a strong market to a weak one, then to a second strong one, and home, so the truck never drives a long way empty. A [[Deadhead|deadhead]] (empty trip) to a better market can be the right call too, if what it costs is less than what it gains.`,
    { h: 'Booking the next load: two ways' },
    { tabs: [
      { label: 'Highest rate wins', body: [
        { dialog: [['Broker', '$3.40 a mile, 300 miles, delivers Friday afternoon in a small town.'], ['You', 'Great rate, book it.']] },
        { ul: ['Ignores the 90 empty miles to the pickup.', 'Truck sits empty in a weak market for the weekend.', 'Nobody checked the driver\'s home time.'] }
      ] },
      { label: 'Whole-trip view', body: [
        { dialog: [['Broker', '$3.40 a mile, 300 miles, delivers Friday afternoon in a small town.'], ['You', 'It\'s 90 empty miles to you, so that\'s $1,020 over 390 miles, about $2.62. What\'s near delivery for Saturday?'], ['Broker', 'Very little out of there on a weekend.'], ['You', 'Then I\'ll pass. I have one at $2.70 all-in that ends near the driver\'s home Friday night.']] },
        { ul: ['Works out revenue per total mile.', 'Asks where the truck will be after delivery.', 'Weighs the driver\'s home time.'] }
      ] }
    ] }
  ],
  practiceTitle: 'Compare loads properly',
  practice: [
    { h: '1. Work out the numbers' },
    { exercise: { type: 'extract', sourceLabel: 'Two loads', source: 'Load E: 40 empty miles, 380 loaded, pays $1,092. Load F: 75 empty miles, 160 loaded, pays $512.30.', fields: [
      { label: 'Load E total miles', accept: ['420'] },
      { label: 'Load F total miles', accept: ['235'] },
      { label: 'Load E revenue per total mile ($)', accept: ['2.60', '2.6', '$2.60'] },
      { label: 'Load F revenue per total mile ($)', accept: ['2.18', '$2.18'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'E: 40 + 380 = 420 miles; $1,092 ÷ 420 = $2.60. F: 75 + 160 = 235 miles; $512.30 ÷ 235 = $2.18.' }] },
    { h: '2. Before you book' },
    { exercise: { type: 'multi', prompt: 'Which do you check before booking a truck\'s next load?', options: [
      { text: 'Empty miles to the pickup', correct: true, why: 'They cost money and hours and earn nothing.' },
      { text: 'Revenue per total mile', correct: true, why: 'The fair way to compare loads with different empty miles.' },
      { text: 'What freight is near the delivery', correct: true, why: 'A weak delivery market can cost the next load.' },
      { text: 'The driver\'s hours and home time due', correct: true, why: 'A load the driver can\'t legally run or that breaks a promise is a bad load.' },
      { text: 'Only the rate per loaded mile', correct: false, why: 'Ignores empty miles and where the truck ends up.' },
      { text: 'Which broker has paid fastest this year, above all else', correct: false, why: 'Useful, but it doesn\'t outrank miles, hours and home time.' }
    ] } },
    { h: '3. Empty in a weak market' },
    { exercise: { type: 'choose', prompt: 'A truck empties Friday 14:00 in a market with little freight. Option 1: a local load at $1.40 per mile toward nowhere useful. Option 2: drive 110 miles empty to a city with strong Monday freight near the driver\'s home, where the driver takes their weekend off. Which is usually better?', options: [
      { text: 'Option 2: the empty miles set up Monday and the driver\'s home time', correct: true, why: 'A planned deadhead can pay for itself when it sets up good freight and home time.' },
      { text: 'Option 1: any revenue beats driving empty', correct: false, why: 'At $1.40 the load may not cover its cost and still leaves the truck stranded.' },
      { text: 'Keep the truck there all weekend for a better load', correct: false, why: 'Weekend freight in a weak market is scarce, and the driver misses home time.' },
      { text: 'Option 1, then deadhead home afterwards', correct: false, why: 'Adds more empty miles after a load that barely pays.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Load H: 50 empty, 450 loaded, $1,300. Load I: 150 empty, 450 loaded, $1,398. Which pays more per total mile?', o: ['Load I, because it pays $98 more', 'Load H: $2.60 against $2.33', 'They pay the same per loaded mile', 'Load I: $3.11 a loaded mile'], a: 1, e: 'H: $1,300 ÷ 500 = $2.60. I: $1,398 ÷ 600 = $2.33. Load I pays more in total and per loaded mile ($3.11 against $2.89), but its 150 empty miles make it worth less per mile driven.' },
    { t: 'scenario', q: 'Your trucks keep delivering into a market where outbound loads are scarce. What does triangle routing suggest?', o: ['Stop accepting loads into that market', 'Plan a third leg to a strong market before home', 'Deadhead every truck straight back home', 'Take the lowest-paying load out of there each time'], a: 1, e: 'Triangle routing plans the trip as three legs, so a truck leaving a weak market heads to a strong one instead of returning empty or cheaply. Refusing the market can lose good loads, and running empty or taking cheap loads every time is the cost triangles try to avoid.' }
  ],
  takeaways: ['Compare on revenue per total mile, then on pay minus cost per mile.', 'Plan two loads ahead when a delivery market is weak.', 'A planned deadhead can beat a cheap load.'],
  tips: ['Ask finance for the fleet\'s cost per mile and use it when comparing.', 'Ask the broker what freight is near the delivery before you book.'],
  mistakes: ['Comparing loads on loaded miles only.', 'Taking any load out of a weak market just to avoid empty miles.']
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
deepen2('opsadvanced.m6.l3', {
  minutes: 21,
  body: [
    { h: 'Why volume is the danger' },
    `With a hundred messages a day, the risk isn't that you write badly. It's that the one message that matters sits unread under routine ones, or that a driver acts on an old instruction because a change was never seen. Good communication at scale is mostly a system: templates that leave nothing out, a triage order, and a record anyone can follow.`,
    { h: 'What a dispatch template holds' },
    { table: { head: ['Field', 'Example', 'Why it\'s there'], rows: [
      ['Unit and load', 'T-611 · NFB-830114', 'No doubt about which truck and load'],
      ['Where and when', 'Lakeview Foods DC · arrive 13:40 for 14:00 appt', 'Appointment time, with the time zone if it differs'],
      ['References', 'PO 55182 · door 14', 'What the dock will ask for'],
      ['Special instructions', 'Call receiver on arrival; no drop', 'What the driver must do differently'],
      ['Reply needed', 'Reply "OK" when read', 'Proves the message was seen']
    ] } },
    { h: 'Time zones' },
    `Appointments are set in the **local time of the stop**. If your board runs on your office's time, convert every time, and write the zone when a load crosses one. A 08:00 appointment in Denver (Mountain Time) is 09:00 in Chicago (Central Time); misreading it costs an hour you don't have.`,
    { h: 'A change of plan: two ways' },
    { tabs: [
      { label: 'Text and hope', body: [
        { msg: { kind: 'note', title: 'To: T-611 (13:05)', text: 'change of plans go to the other DC' } },
        { dialog: [['Driver (14:20)', 'At Lakeview, they say we\'re not on the list?']] },
        { ul: ['No address, time or reference: "the other DC" means nothing.', 'No reply was asked for, so nobody noticed it was unread.'] }
      ] },
      { label: 'Template, then confirm', body: [
        { msg: { kind: 'note', title: 'To: T-611 (13:05)', text: 'CHANGE · Load NFB-830114: deliver to Lakeview Foods North DC (address in load), arrive 14:30 for 15:00 appt, door 6, PO 55182. Please reply OK when read.' } },
        { dialog: [['You (13:20, no reply yet)', 'Calling the driver.'], ['Driver (parked)', 'Hadn\'t seen it. North DC, door 6, 15:00. Got it.']] },
        { ul: ['Every field the driver needs is there.', 'No reply within 15 minutes means a phone call, not another text.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Driving and phones', text: 'Drivers of commercial trucks may not text or hold a phone while driving (49 CFR 392.80 and 392.82). Expect replies when they are parked, keep calls short, and never ask a driver to answer while moving.' } }
  ],
  practiceTitle: 'Messages that work',
  practice: [
    { h: '1. Read the dispatch' },
    { exercise: { type: 'extract', sourceLabel: 'Dispatch message', source: 'T-611 · Load NFB-830114 · Lakeview Foods DC · arrive 13:40 for 14:00 appt (Central) · door 14 · PO 55182 · call receiver on arrival · reply OK when read', fields: [
      { label: 'Truck', accept: ['T-611', 'T611', '611'] },
      { label: 'Arrival time', accept: ['13:40', '1340', '1:40 pm', '1:40'] },
      { label: 'Door', accept: ['14'] },
      { label: 'Load number', accept: ['NFB-830114', 'NFB830114', '830114'] }
    ] } },
    { h: '2. Sort the inbox' },
    { exercise: { type: 'order', prompt: 'Five messages arrive at once. Put them in the order you handle them.', items: ['"Strong smell of smoke from the trailer"', '"Shipper says load isn\'t ready, I have 3 hours left on my clock"', '"Running 30 minutes behind for the 16:00 appt"', '"Empty at the receiver, ready for next load"', '"Can I get a copy of my last settlement?"'] } },
    { accordion: [{ title: 'Why this order', text: 'Smoke is safety. A driver short on hours at a shipper is time-critical: decide now whether to wait or re-plan. A 30-minute delay needs the customer told before 16:00. An empty truck needs its next load, but it is routine news. A settlement copy is admin.' }] },
    { h: '3. No reply' },
    { exercise: { type: 'choose', prompt: 'You sent a reroute 20 minutes ago and asked for "OK when read". No reply, and the truck is moving toward the old stop. What do you do?', options: [
      { text: 'Call the driver; if they\'re driving, keep it short or wait for them to stop', correct: true, why: 'A change that hasn\'t been seen isn\'t a change; a call reaches them, and safety still limits it.' },
      { text: 'Send the same message again in capitals', correct: false, why: 'A second unread text won\'t help, and it pushes them to read while moving.' },
      { text: 'Assume they read it but didn\'t reply', correct: false, why: 'Without a reply you don\'t know; the truck is still heading the wrong way.' },
      { text: 'Tell the customer the truck will be late', correct: false, why: 'Too early: reach the driver first, then update the customer with facts.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A Denver receiver gives a delivery appointment of 08:00. Your board in Chicago runs on Central Time. What do you enter?', o: ['08:00 CT, as the receiver said', '07:00 CT, one hour earlier', '09:00 CT, noting "08:00 MT"', '10:00 CT, two hours later'], a: 2, e: 'Appointments are in the stop\'s local time. Mountain Time is one hour behind Central, so 08:00 MT is 09:00 CT. Writing the local time in the note too keeps the driver and receiver on the same clock. Entering 08:00 CT would plan the truck an hour early.' },
    { t: 'scenario', q: 'A customer asks why their delivery address changed. The change was agreed in your personal text messages with the driver. What is the problem?', o: ['Nothing, since the driver knew', 'The customer has no reason to ask', 'Nobody else can see what was agreed', 'Texts are too slow for address changes'], a: 2, e: 'Load communication belongs in the load record or company messaging, so others can follow it and billing or claims can prove it. A change kept in personal texts leaves the team, the customer and billing without a record.' }
  ],
  takeaways: ['Templates: unit, load, where and when, references, instructions, reply needed.', 'Convert appointment times to your board\'s zone and write the local time too.', 'No reply to a change within minutes means a call, not another text.'],
  tips: ['Ask for "OK when read" on every change of plan.', 'Put the time zone on any appointment outside your own.'],
  mistakes: ['Sending a change with no address, time or reference.', 'Taking an unread message as a received one.']
});
