/* Track & Trace path: finals, glossary terms and flashcards.
   All companies, people, loads and amounts are fictional. */
EXAMS.tracking = {
  passing: 0.75,
  intro: 'Tuesday, 07:00. You work the tracking desk at Northbeam Logistics, a fictional broker. You have 14 loads moving today. Follow them from dispatch to POD, keep the customers informed and keep the drivers safe. Each step is scored; 75% is required to pass.',
  caseFile: [['Desk', 'Broker tracking desk, 14 loads'], ['Key load', '88810, Columbus OH → Memphis TN, dry van'], ['Carrier', 'Red Mesa Transport (fictional), driver Alex']],
  steps: [
    { label: 'Dispatch', title: 'Before the truck rolls',
      exercise: { type: 'multi', prompt: 'Load 88810 is dispatched. What do you confirm before the truck heads to the shipper? Select all that apply.', options: [
        { text: 'Driver name and phone, truck and trailer numbers', correct: true, why: 'You need to know who and what is on the load before anything else.' },
        { text: 'That the tracking link is accepted or a location feed is set up', correct: true, why: 'Tracking should be working before the first milestone, not after.' },
        { text: 'The pickup and delivery appointment numbers are with the driver', correct: true, why: 'Without the numbers the driver can be refused at the gate.' },
        { text: 'The driver\'s home address for the file', correct: false, why: 'Personal details aren\'t needed to track a load.' },
        { text: 'The carrier\'s rate, to pass to the customer', correct: false, why: 'Rates are private between the broker and each party.' }
      ] } },
    { label: 'Loaded', title: 'The after-loading call',
      blocks: [{ dialog: [['Alex (driver)', 'All loaded, leaving now. 24 pallets on the BOL but I counted 23. Shipper says it\'s fine.']] }],
      exercise: { type: 'choose', prompt: 'What do you do?', options: [
        { text: 'Let the driver go: the shipper says it is fine', correct: false, why: 'A count difference now becomes a shortage claim later if nobody acts.' },
        { text: 'Ask the driver to have it noted on the BOL, and call the customer before the truck leaves', correct: true, why: 'Fixing the count at the shipper is quick; at the receiver it becomes a claim.' },
        { text: 'Tell the driver to change the BOL to 23 themselves', correct: false, why: 'The driver can note a difference but can\'t rewrite the shipper\'s document.' },
        { text: 'Note it in the TMS and deal with it at delivery', correct: false, why: 'By delivery the missing pallet is much harder to find.' }
      ] } },
    { label: 'ETA', title: 'Build the ETA',
      blocks: [{ msg: { kind: 'note', title: 'Alex · 10:00 ET', text: 'Left the shipper at 10:00. 580 miles to Memphis. I have 9 driving hours left today and need my 30-minute break after about 3 more hours.' } }],
      exercise: { type: 'choose', prompt: 'At a 50 mph planning speed, when can the truck legally arrive? Memphis is on Central time.', options: [
        { text: 'About 20:00 CT today: 11.6 hours of driving fits inside today', correct: false, why: 'The driver has only 9 driving hours left today, so 11.6 hours can\'t be done today.' },
        { text: 'Tomorrow morning, after a 10-hour break: 9 hours today, the last 2.6 hours tomorrow', correct: true, why: '580 miles needs about 11.6 hours of driving; 9 today, a 10-hour break, then about 2.6 more.' },
        { text: 'About 18:30 CT today, if the 30-minute break is skipped', correct: false, why: 'The break is required, and the hours still don\'t fit.' },
        { text: 'About 21:30 ET today, at 65 mph', correct: false, why: 'Planning around speeding is unsafe, and the hours still run out.' }
      ] } },
    { label: 'Ping', title: 'Tracking goes quiet',
      blocks: [{ msg: { kind: 'note', title: 'Tracking · 15:40 ET', text: 'Load 88810: last ping 13:55 ET at a truck stop near Cincinnati. Driver app. No planned stop there.' } }],
      exercise: { type: 'choose', prompt: 'Your desk rule is a call after 60 minutes without a ping when the truck should be moving. What do you do?', options: [
        { text: 'Call the driver; if there\'s no answer, call the carrier\'s dispatcher', correct: true, why: 'The rule is met. Start with the driver and go to the carrier if needed.' },
        { text: 'Tell the customer the load may be stolen', correct: false, why: 'A quiet phone is usually a battery or an app; check before raising alarms.' },
        { text: 'Leave it until the next ping arrives on its own', correct: false, why: 'Your desk rule exists so quiet trucks are checked, not left.' },
        { text: 'Book a second truck to protect the delivery', correct: false, why: 'You don\'t know there is a problem yet.' }
      ] } },
    { label: 'Update', title: 'The customer email',
      exercise: { type: 'choose', prompt: 'Alex calls back: phone died, now charging, no problems, ETA tomorrow 07:15 CT after the 10-hour break. The appointment is 08:00 CT. Which update do you send?', options: [
        { text: '"All good, see tracking."', correct: false, why: 'No load number, ETA or next update.' },
        { text: '"Load 88810 / PO 5521: in transit, near Cincinnati 15:50 ET, ETA Memphis tomorrow 07:15 CT for the 08:00 CT appointment. No issues. Next update 07:00 CT."', correct: true, why: 'Every part the customer needs, including the next update time.' },
        { text: '"Driver\'s phone died, we lost the truck for two hours, but it\'s fine now."', correct: false, why: 'It worries the customer without giving the ETA they need.' },
        { text: '"ETA tomorrow morning."', correct: false, why: 'No time, no zone, no load number.' }
      ] } },
    { label: 'Dock', title: 'At the receiver',
      blocks: [{ dialog: [['Alex (driver)', 'Checked in 07:40 for 08:00. Still not in a door at 10:30. They say another hour.']] }],
      exercise: { type: 'multi', prompt: 'Free time is 2 hours from the appointment. What do you do now? Select all that apply.', options: [
        { text: 'Notify the customer that detention has started, with the times', correct: true, why: 'Many rate confirmations require notice when detention starts.' },
        { text: 'Ask the driver for in-door and out times, and for them to be written on the BOL', correct: true, why: 'Documented times are what detention is paid on.' },
        { text: 'Check the driver\'s 14-hour window still allows the next move', correct: true, why: 'Dock waiting counts toward the 14-hour window.' },
        { text: 'Tell the driver to leave and come back tomorrow', correct: false, why: 'Leaving loses the slot and may turn a wait into a layover.' },
        { text: 'Ask the driver to log the wait as off duty to save hours', correct: false, why: 'Waiting at the dock on the clock is on duty; logging it off duty falsifies the log.' }
      ] } },
    { label: 'POD', title: 'The POD arrives',
      blocks: [{ msg: { kind: 'note', title: 'POD · load 88810', text: 'Signed BOL page 1 of 2. Signature, date, 23 pallets received. Page 2 not attached.' } }],
      exercise: { type: 'choose', prompt: 'What do you do with this POD?', options: [
        { text: 'Forward it to billing; the signature is there', correct: false, why: 'Page 2 is missing, and it may hold notes or times.' },
        { text: 'Ask the driver for page 2 today before closing the load', correct: true, why: 'Missing pages can hide notes; fix it while the paper is still with the driver.' },
        { text: 'Close the load: 23 pallets matches the noted count', correct: false, why: 'The file isn\'t complete without the full POD.' },
        { text: 'Ask the receiver to sign a new BOL', correct: false, why: 'You need the original page, not a new document.' }
      ] } },
    { label: 'Handover', title: 'End of shift',
      exercise: { type: 'order', prompt: 'Put your end-of-shift steps in order.', items: [
        'List open loads by risk, highest first',
        'For each, write the status, the next action, by when and who owns it',
        'Check every promised customer update has a time in the handover',
        'Walk the night desk through the top-risk loads'
      ] } }
  ]
};

GLOSSARY.push(
  { term: 'Track and trace', full: 'Track and trace (T&T)', cat: 'Operations', def: 'The work of following loads from dispatch to proof of delivery: recording milestones, watching tracking data, running check calls, updating customers and collecting paperwork. At brokers it is often its own desk; at carriers it is often part of dispatch or customer service.', simple: 'Knowing where every load is and telling the right people.', related: ['Check call', 'POD', 'Geofence'] },
  { term: 'Ping', full: 'Ping (tracking update)', cat: 'Operations', def: 'One location report from a tracking source such as a driver phone app, an ELD feed or a trailer device, with a timestamp. The age of the last ping tells you whether a position is live or out of date.', simple: 'One location report, with the time it was sent.', related: ['Geofence', 'Track and trace'] },
  { term: 'Milestone', full: 'Load milestone', cat: 'Operations', def: 'A point in a load that someone cares about and that is recorded with a time and a source: dispatched, at pickup, loaded, in transit, at delivery, delivered, POD received.', simple: 'A key step of a load, written down with its time.', related: ['Track and trace'] },
  { term: 'Work-in', full: 'Work-in', cat: 'Operations', def: 'When a facility agrees to try to unload or load a truck that missed its appointment when a door becomes free. There is no set time, and the truck may still be moved to another day.', simple: 'The dock will try to fit a late truck in, with no promise.', related: ['Appointment', 'FCFS'] },
  { term: 'Shipper load and count', full: 'Shipper load and count (SLC)', cat: 'Operations', def: 'A note on the bill of lading recording that the shipper loaded and counted the freight and the driver did not. It matters when a shortage is found later inside a sealed trailer.', simple: 'The shipper counted, not the driver.', related: ['BOL', 'OS&D', 'Seal discrepancy'] }
);
Object.assign(GLOSSARY_DEPTS, { 'Track and trace': 'O', Ping: 'O', Milestone: 'O', 'Work-in': 'O', 'Shipper load and count': 'O' });

FLASHCARDS.push(...[
  ['Track & Trace', 'Load milestones', 'Dispatched, at pickup, loaded, in transit, at delivery, delivered, POD received. Each with a time and a source.'],
  ['Track & Trace', 'A good check-call note', 'Time, who, where, ETA (with zone), issues, next contact.'],
  ['Track & Trace', 'Phones and driving', 'No texting and no hand-held phone while driving (49 CFR 392.80, 392.82). Ask drivers to call back when parked.'],
  ['Track & Trace', 'ELD location precision', 'About a 1-mile radius while on duty, recorded at least every 60 minutes of driving (Part 395 Appendix A). Feeds often update more often.'],
  ['Track & Trace', 'Geofence "arrived"', 'The truck crossed a boundary. Confirm check-in with the driver or the receiver.'],
  ['Track & Trace', 'ETA parts', 'Miles ÷ planning speed, plus the 30-minute break, fuel, the 11-hour and 14-hour limits, 10 hours off, and the receiver\'s time zone.'],
  ['Track & Trace', 'Bad-news update', 'What happened, the new ETA, what we are doing, what we need, when you hear next.'],
  ['Track & Trace', 'OS&D at the dock', 'Count, note it on the BOL before signing, photograph, call before leaving, wait for instructions on refused freight.'],
  ['Track & Trace', 'Complete POD', 'Right load number, all pages, signature, printed name, date, piece count and any notes.'],
  ['Track & Trace', 'Handover line', 'Status, next action, by when, who owns it. Highest risk first.']
].map(([deck, front, back]) => ({ deck, front, back, dept: 'operations' })));

/* ---------- Track & Trace Advanced final: The Holiday Week ---------- */
EXAMS.ttadvanced = {
  passing: 0.75,
  intro: 'Wednesday before a holiday weekend, 06:00. You lead the tracking desk at Northbeam Logistics, a fictional broker: 85 loads, two agents, one of them new. Volume is high, docks are full and thieves know it. Each step is scored; 75% is required to pass.',
  caseFile: [['Desk', '85 loads, 3 people'], ['Week', 'Holiday weekend starts Friday'], ['Role', 'Tracking desk lead']],
  steps: [
    { label: 'Triage', title: 'Four alerts at 06:10',
      exercise: { type: 'order', prompt: 'Put these exceptions in the order you handle them.', items: [
        'Driver reports a man trying trailer doors at their truck stop',
        'Reefer of fresh fish reading 46°F, set point 34°F',
        'Load will miss its 08:00 appointment by 90 minutes',
        'POD missing for a load delivered Monday'
      ] } },
    { label: 'Recovery', title: 'The plant that can\'t wait',
      blocks: [{ msg: { kind: 'note', title: 'Load 90301 · 07:00', text: 'Driver out of hours 240 miles from the plant after a 4-hour shipper delay yesterday (BOL times on file). Plant needs 2 of 16 pallets by 11:00 or the line stops.' } }],
      exercise: { type: 'choose', prompt: 'What is the best recovery?', options: [
        { text: 'Ask the driver to finish the run; it\'s an emergency', correct: false, why: 'No emergency allows a driver to drive past the hours limits.' },
        { text: 'Get the customer\'s written approval to expedite 2 pallets; the rest follows after the driver\'s break', correct: true, why: 'It meets the real need legally, with the cost approved first.' },
        { text: 'Reschedule the whole load for next week', correct: false, why: 'The line would stop; the need is 2 pallets by 11:00.' },
        { text: 'Cancel the carrier and rebook the whole load', correct: false, why: 'A new truck can\'t reach the trailer and the plant in time, and the carrier did nothing wrong.' }
      ] } },
    { label: 'Cost', title: 'Who pays',
      exercise: { type: 'choose', prompt: 'Who should the expedite cost go to, under a normal contract?', options: [
        { text: 'The carrier, because its driver ran out of hours', correct: false, why: 'The hours ran out because of the shipper\'s 4-hour delay.' },
        { text: 'The shipper\'s side, backed by the BOL times showing the late loading', correct: true, why: 'Costs follow the documented cause; the contract has the final word.' },
        { text: 'The receiver, because the plant set the deadline', correct: false, why: 'A deadline isn\'t a cause of delay.' },
        { text: 'Nobody: it is a holiday-week cost', correct: false, why: 'Someone pays; the records decide who.' }
      ] } },
    { label: 'Pickup', title: 'A mismatch at the shipper',
      blocks: [{ dialog: [['Shipper clerk', 'Your driver\'s here for the TVs. Door says "Blue Line Carriers". Your paperwork says "Bluestone Freight".']] }],
      exercise: { type: 'order', prompt: 'Put your steps in order.', items: [
        'Ask the shipper to hold the freight',
        'Call Bluestone Freight on the number in its FMCSA registration',
        'Tell security and your lead',
        'Tell the customer the pickup is on hold',
        'Release only if security clears it, and record what was checked'
      ] } },
    { label: 'Weekend', title: 'The holiday drop',
      exercise: { type: 'multi', prompt: 'A carrier wants to drop a loaded trailer of electronics on Friday for Tuesday delivery. What do you require? Select all that apply.', options: [
        { text: 'Security approves the location, a secured and monitored lot', correct: true, why: 'Unattended loaded trailers over a holiday are the highest risk.' },
        { text: 'The trailer tracker is confirmed working before the drop', correct: true, why: 'You need to know if it moves.' },
        { text: 'High-security seal and lock as the customer requires', correct: true, why: 'They slow opportunistic theft.' },
        { text: 'The driver sleeps in the cab all weekend', correct: false, why: 'Drivers need their time off; guarding freight isn\'t their job.' },
        { text: 'Tracking is switched off to save the battery', correct: false, why: 'That blinds you during the riskiest days.' }
      ] } },
    { label: 'Alerts', title: 'The noisy board',
      blocks: [{ msg: { kind: 'note', title: 'Alert summary · Wednesday', text: '410 alerts. 290 "off route" on one interstate detour. 6 led to action.' } }],
      exercise: { type: 'choose', prompt: 'What do you change before the weekend?', options: [
        { text: 'Turn off off-route alerts for the weekend', correct: false, why: 'Holiday weekends are when theft protection matters most.' },
        { text: 'Widen the off-route rule on the known detour only, and check the next day\'s numbers', correct: true, why: 'Tune the noisy rule where it is noisy and keep the protection elsewhere.' },
        { text: 'Ask agents to read every alert more carefully', correct: false, why: 'Noise beats effort; fix the rule.' },
        { text: 'Add a second off-route alert to confirm the first', correct: false, why: 'More alerts mean more noise.' }
      ] } },
    { label: 'Claim', title: 'Concealed damage',
      blocks: [{ msg: { kind: 'note', title: 'Customer · Thursday', text: 'Receiver opened cartons from Tuesday\'s load: 18 lamps broken. POD was clean. They want to throw them out to free space before the weekend.' } }],
      exercise: { type: 'choose', prompt: 'What do you advise?', options: [
        { text: 'Throw them out: the POD was clean, so there is no claim', correct: false, why: 'Concealed damage can still be claimed, but only with evidence.' },
        { text: 'Keep the lamps and packaging, photograph everything, and notify the carrier in writing now', correct: true, why: 'Quick notice and kept evidence are what make concealed damage claims work.' },
        { text: 'Photograph them and throw them out', correct: false, why: 'The carrier or insurer may need to inspect.' },
        { text: 'Wait until after the holiday to decide', correct: false, why: 'Delay weakens a concealed damage claim.' }
      ] } },
    { label: 'Coach', title: 'The new agent',
      exercise: { type: 'choose', prompt: 'Your new agent has called every driver twice a day and is drowning. What do you teach first?', options: [
        { text: 'Work by exception: on-plan loads run on data, calls go to alerts and off-plan loads', correct: true, why: 'It is the only way a big board fits into a shift.' },
        { text: 'Call faster and keep calls under a minute', correct: false, why: 'Faster calls still don\'t scale to 85 loads.' },
        { text: 'Stop calling drivers altogether', correct: false, why: 'Exceptions still need calls.' },
        { text: 'Take only the high-value loads', correct: false, why: 'Ordinary loads still fail and need an owner.' }
      ] } }
  ]
};

GLOSSARY.push(
  { term: 'Dark truck', full: 'Dark truck', cat: 'Operations', def: 'A truck on a load that can\'t be seen on tracking and can\'t be reached by phone. Most are dead phones or planned rests; a few are theft or fraud, so desks follow a time-based escalation ladder.', simple: 'A truck you can\'t see or reach.', related: ['Ping', 'Red zone'] },
  { term: 'Tracking compliance', full: 'Tracking compliance', cat: 'Operations', def: 'The share of loads tracked from pickup to delivery, usually loads tracked end to end divided by all loads. Brokers often score carriers on it.', simple: 'How many loads were tracked all the way.', related: ['Track and trace'] },
  { term: 'Concealed damage', full: 'Concealed damage', cat: 'Operations', def: 'Damage found after a clean delivery, inside packaging that looked fine. Claims are harder to prove, so the receiver should report quickly, keep the packaging and allow an inspection.', simple: 'Damage found only after the boxes are opened.', related: ['OS&D', 'POD'] },
  { term: 'Exception-based tracking', full: 'Exception-based tracking (management by exception)', cat: 'Operations', def: 'Running a large board by letting tracking data confirm the loads on plan and spending people\'s time on loads that are off plan, using alert rules that are tuned regularly.', simple: 'Only chase the loads that are going wrong.', related: ['Track and trace', 'Ping'] }
);
Object.assign(GLOSSARY_DEPTS, { 'Dark truck': 'O', 'Tracking compliance': 'O', 'Concealed damage': 'O', 'Exception-based tracking': 'O' });

FLASHCARDS.push(...[
  ['Track & Trace', 'Exception priority', 'People, then freight at risk, then service, then paperwork. Least time left goes first inside a priority.'],
  ['Track & Trace', 'Dark-truck ladder', 'Driver, carrier, lead, security, police: each step with a time and an owner. Shorter for high-value freight.'],
  ['Track & Trace', 'Verify at pickup', 'Carrier name and USDOT/MC, driver name, truck and trailer numbers, pickup number. Mismatch: hold, verify on official records, escalate.'],
  ['Track & Trace', 'Carmack claim timelines', 'File: carrier can\'t set under 9 months. Acknowledge: 30 days. Pay or decline: 120 days. Sue: 2 years from written decline.'],
  ['Track & Trace', 'Tracking compliance', 'Loads tracked pickup to delivery ÷ all loads.']
].map(([deck, front, back]) => ({ deck, front, back, dept: 'operations' })));
