/* ===========================================================================
   AUDIT: SECURITY ADVANCED (December 2026 accuracy, clarity and depth pass)
   Security Operations (secadvanced) was about half as deep as the
   Maintenance and Safety tracks. This module, which runs after the lesson
   depth module and the audit helpers:
   - deepens the twelve lessons not yet deepened in 03zzz9z-lesson-depth.js
     (why it matters, the core idea in plain words, a worked call or
     comparison, a common confusion cleared up, 2–4 practice exercises,
     2 new knowledge checks, more takeaways, tips and mistakes);
   - repairs the exercises that failed the quality bar (explanations under
     4 words, multi-selects with fewer than 2 wrong options, classify
     exercises with only 2 categories).
   Existing text, checks and exercise prompts are kept in place; new checks
   are added at the end, so question ids and progress stay as they are.
   Regulatory and numeric facts were checked in December 2026 against:
   49 CFR 395.3 and 395.32 (eCFR), FMCSA personal conveyance guidance,
   FMCSA "Broker and Carrier Fraud and Identity Theft", 49 U.S.C. 14916,
   the FBI IC3 2024 Internet Crime Report, Verisk CargoNet's 2025 theft
   analysis, CBP CTPAT seal procedures (VVTT), the FCC jammer enforcement
   page, FMCSA's 2019 lifetime CDL disqualification rule for human
   trafficking, and the National Human Trafficking Hotline.
   Companies, people, units, seals, phone numbers (555-01xx), domains
   (.example) and amounts are invented for training.
   =========================================================================== */

/* ---------- Security Advanced M1 L1: Suspicious Stops and Route Deviations ---------- */
deepen2('secadvanced.m1.l1', {
  minutes: 22,
  body: [
    { h: 'Why minutes matter' },
    `Cargo thieves rarely fight drivers. They wait for a truck to stop, often soon after pickup, and take the tractor and trailer, or the trailer alone, while the driver is in the store or asleep. Once a load reaches a warehouse and is split up, it is very hard to find. A fast, calm escalation gives police a live location; a slow one gives them a report to file. The losses are large: Verisk CargoNet estimated about $725 million in cargo stolen in the U.S. and Canada in 2025, an average of roughly $274,000 per theft.`,
    { h: 'Signals add up' },
    `One signal alone usually has an ordinary reason. The risk climbs when signals stack. Read every stop on four things: **place** (on route or off, lit truck stop or empty lot, [[Red zone|red zone]]), **time** (mid-afternoon or 02:00, a short stop or a long one), **load** (paper towels or laptops) and **contact** (the driver answers, or the driver and the devices go quiet).`,
    { table: { head: ['Stop', 'Place', 'Time', 'Load', 'Contact', 'Read'], rows: [
      ['T-118, 38 min', 'Truck stop on route', 'Mid-afternoon', 'Frozen poultry', 'Answers', 'Normal: note it'],
      ['T-204, 55 min', 'Rest area on route', '01:30, 10-hour break logged', 'Paper goods', 'Asleep (in break)', 'Normal: don\'t wake the driver'],
      ['T-377, 25 min', 'Unlit lot 3 miles off route', '22:40', 'TVs, $240,000', 'Two calls unanswered', 'Escalate now'],
      ['T-301, 4 min, then GPS dark', 'Industrial park 40 miles from shipper', '02:10 Saturday', 'Computer memory', 'Driver and GPS silent', 'Escalate at once']
    ] } },
    { h: 'A check call that tells you something' },
    `The point of a check call is to learn what is happening without alarming anyone who may be listening. Compare two calls about the same off-route stop.`,
    { tabs: [
      { label: 'Weak call', body: [
        { dialog: [['You', 'Why are you stopped? You\'re off route.'], ['Driver', 'Uh, it\'s fine, I\'m just... it\'s fine.'], ['You', 'OK, get moving soon.']] },
        { ul: ['The accusing opener puts the driver on the defensive.', 'A vague "it\'s fine" is accepted with no reason, no plan and no time to check again.'] }
      ] },
      { label: 'Good call', body: [
        { dialog: [['You', 'Hi Marco, it\'s Jen at dispatch. How\'s it going? I see you stopped near exit 14.'], ['Driver', 'Ramp\'s closed for a crash, they sent everyone through the industrial park.'], ['You', 'Thanks. About how long until you\'re back on the interstate?'], ['Driver', 'Twenty minutes, maybe.'], ['You', 'Great. I\'ll look at the map again at 02:45. Call me if anything changes.']] },
        { ul: ['An open question, then a specific follow-up.', 'A reason you can check on the traffic map, and a time to look again.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'If the answer sounds wrong', text: 'Short answers, a voice that isn\'t the driver\'s, the wrong check word, or "everything\'s fine" from a driver who normally chats are reasons to escalate. Don\'t ask questions that would alarm someone listening; end the call politely and call security.' } },
    { h: 'Common confusion: stopped or dark?' },
    `A stopped truck still reports its position on its normal schedule, with a speed of zero. A dark truck reports nothing. The first tells you where the truck is; the second means you no longer know. That is why GPS going dark right after an unplanned stop is more serious than a long stop that keeps reporting.`
  ],
  practice: [
    { h: '1. Note, call or escalate?' },
    { exercise: { type: 'classify', prompt: 'Read each stop. What do you do?', categories: ['Note it and carry on', 'Call the driver now', 'Escalate to security now'], items: [
      { text: 'Loaded reefer stopped 35 minutes at a truck stop on route, mid-afternoon, driver 6 hours into the day', answer: 'Note it and carry on', why: 'On route, at a normal place and time, with a break likely due soon: it fits a fuel or rest stop.' },
      { text: 'Truck at a rest area at 02:00; the ELD shows a 10-hour break that started at 23:30', answer: 'Note it and carry on', why: 'The logs explain the stop. The driver is resting and shouldn\'t be woken for a routine check.' },
      { text: 'Truck leaves the planned interstate and runs 12 miles down a county road; the traffic map shows no detour', answer: 'Call the driver now', why: 'An unexplained route change needs the driver\'s reason first; it may be a closed ramp or a wrong turn.' },
      { text: 'Laptop load stopped 50 minutes in a lot 5 miles from the shipper at 21:00', answer: 'Call the driver now', why: 'A long red-zone stop with a high-value load needs a quick check call; no answer within your time limit means escalate.' },
      { text: 'GPS goes dark 3 minutes after an unplanned off-route stop at 01:40; load of phones; driver doesn\'t answer', answer: 'Escalate to security now', why: 'Several signs stack: off route, night, high value, device dark and no contact with the driver.' },
      { text: 'Door sensor opens at 23:10 in a truck stop lot 200 miles from the receiver, engine off', answer: 'Escalate to security now', why: 'Doors opening away from the shipper or receiver at night can mean the cargo is being taken right now.' }
    ] } },
    { h: '2. Pull the facts from the alert' },
    { exercise: { type: 'extract', sourceLabel: 'Board alert · 22:41', source: 'T-377 / TR-905 · Stopped 25 min · unlit lot off County Rd 8, 3 mi from I-40 exit 112 · Load: 52-inch TVs, value $240,000 · Calls at 22:27 and 22:34 unanswered', fields: [
      { label: 'Tractor unit', accept: ['T-377'] },
      { label: 'Minutes stopped', accept: ['25'] },
      { label: 'Load value ($)', accept: ['240000', '240,000', '$240,000'] },
      { label: 'Unanswered calls', accept: ['2', 'two'] }
    ] } },
    { h: '3. Past the time limit' },
    { exercise: { type: 'choose', prompt: 'T-377 (TVs, $240,000) has been stopped 25 minutes in an unlit lot 3 miles off route at 22:40. Two calls went unanswered. Your procedure\'s time limit for a high-value load is 15 minutes. You:', options: [
      { text: 'Escalate to security now with the unit, load, location, times and call attempts', correct: true, why: 'The time limit has passed and several warning signs stack up; security needs the facts now.' },
      { text: 'Send an ELD message and wait another 15 minutes for a reply', correct: false, why: 'The time limit has already passed. Another wait only gives thieves more time.' },
      { text: 'Ask a company driver parked 10 miles away to drive by and look', correct: false, why: 'Never send people toward a possible theft; whether police go is security\'s decision.' },
      { text: 'Call the broker to ask whether the receiver changed the plan', correct: false, why: 'Outside contacts about a suspected theft belong to security, and the call wastes the minutes that matter.' }
    ] } },
    { h: '4. Your steps' },
    { exercise: { type: 'order', prompt: 'An unplanned stop shows on the board. Put your steps in order.', items: ['Check context: logs, plan, load value, time and place', 'Call the driver with an open question', 'Listen for the check word and anything that sounds wrong', 'If there is no answer or it sounds wrong, escalate to security within the time limit', 'Keep watching the location and log every update with times'] } }
  ],
  checks: [
    { t: 'scenario', q: 'At 01:15 a $310,000 load of tablets stops 420 miles from the shipper, on route, at a lit truck stop. The ELD shows the driver went off duty for a 10-hour break at 01:12. What fits best?', o: ['Note it; look at the location again during the break', 'Call the driver now to confirm the stop is planned', 'Escalate to security because the load is high value', 'Ask the driver to keep going to the next company yard'], a: 0, e: 'Place, time and logs all explain the stop: on route, a lit truck stop far past the red zone, and a 10-hour break that has just started. Waking the driver for a routine check isn\'t needed, a high value alone isn\'t a reason to escalate, and asking a driver to keep driving after going off duty for a break is pressure you must not apply. Keep watching for a real change: GPS dark, doors open or movement.' },
    { t: 'scenario', q: 'Two alerts at 23:50: T-118 has been stopped 40 minutes but still reports every few minutes; T-226 stopped 4 minutes ago and has sent nothing since. Both are loaded and off route. Which is more urgent?', o: ['T-226: a stop then silence means you lost the truck', 'T-118: the longer stop has given thieves more time', 'Both the same: every off-route stop is urgent', 'Neither yet: wait for the drivers to call in first'], a: 0, e: 'A stopped truck that still reports tells you where it is; a truck that goes dark right after a stop no longer does, which is the classic sign of unplugging or jamming. T-118 still needs a check call, but it isn\'t the more urgent one. Treating every stop the same buries the real alarm, and waiting for the drivers loses minutes.' }
  ],
  takeaways: ['Read every stop on place, time, load and contact; one signal alone usually has an ordinary reason.', 'A stop followed by silence is more urgent than a long stop that keeps reporting.'],
  tips: ['After a check call, agree a time you will look again and write it in the log.', 'Keep a short check-call script at the desk so the open question comes naturally at 3 a.m.'],
  mistakes: ['Opening a check call with an accusation.', 'Waking a driver in a logged 10-hour break for a routine stop.']
});

/* ---------- Security Advanced M1 L2: Unauthorized Use and Unknown Drivers ---------- */
deepen2('secadvanced.m1.l2', {
  minutes: 21,
  body: [
    { h: 'Three problems that look the same' },
    `An unexplained movement can be a theft in progress, a driver using the truck without permission, or a record that is simply wrong. Each costs something different. A theft loses the unit and maybe the load. Unauthorized use can put an unqualified or uninsured driver on the road and break hours-of-service rules. A wrong record hides who really drove, and the carrier answers for that in an audit. Your quick checks decide which one you are looking at.`,
    { h: 'What the ELD does when nobody logs in' },
    `If a truck moves and no driver is logged in, the ELD records the driving under an "Unidentified Driver" profile (see [[Unassigned driving]]). Federal rules (49 CFR 395.32) require the carrier to review those records and either assign each one to the driver who drove or note why it isn't a driver's time, for example a shop road test. The records are kept for at least 6 months. So an unidentified-driving alert isn't only a security signal: every one of them has to be explained.`,
    { table: { head: ['What you see', 'Most likely', 'Worrying when'], rows: [
      ['Unidentified driving, 2 miles, during shop hours, at a vendor', 'A road test after a repair', 'The shop says nobody took it out'],
      ['Unidentified driving, 0.3 miles, inside the yard', 'A yard move by a yard driver', 'It leaves through the gate'],
      ['Driver A logged in on driver B\'s truck', 'A swap nobody updated on the board', 'Dispatch and both drivers can\'t explain it'],
      ['Logged as personal conveyance, 15 miles to a restaurant at 20:00', 'Personal use your policy allows', 'It is long, loaded against policy, or heads toward the next load']
    ] } },
    { h: 'Common confusion: personal conveyance' },
    `[[Personal conveyance]] (PC) is moving the truck for personal reasons while off duty, such as driving from a hotel to a restaurant. FMCSA allows it only when the driver has been relieved of all work, and never to move a load forward or reposition the truck for the company. Carriers may ban PC, limit the distance, or forbid it with a load on board. So "it was personal conveyance" isn't automatically fine: check your company's PC policy, and pass doubtful cases to safety, who own hours-of-service questions.`,
    { h: 'The first calls, done well' },
    { dialog: [
      ['You', 'Hi, this is Jen at dispatch. Is this the night guard at the Dallas terminal? T-212 just left the yard heading north. Is a yard move or transfer on your sheet?'],
      ['Guard', 'Nothing on my sheet tonight. I saw a pickup drop somebody at the side gate about 01:10.'],
      ['You', 'Thank you. Please don\'t go after it. Can you write down the time and anything you noticed about the pickup?'],
      ['You (to security)', 'Security, T-212 left the Dallas terminal at 01:20 heading north, no driver logged in. The assigned driver, L. Ortiz, has been off duty since 19:00 and isn\'t answering. The guard saw a pickup drop someone at the side gate at 01:10. I\'m sharing the live location in case 40212.']
    ] }
  ],
  practice: [
    { h: '1. What does each event need?' },
    { exercise: { type: 'classify', prompt: 'What does each ELD or telematics event most likely need?', categories: ['Explain and annotate', 'Check with dispatch or the shop', 'Escalate to security now'], items: [
      { text: 'Unidentified driving of 0.2 miles inside the fenced yard at 14:00', answer: 'Explain and annotate', why: 'A short daytime move inside the yard is a yard move; the record still needs a note saying so.' },
      { text: 'Yesterday\'s unidentified driving at the dealer, matched to a road test on the work order', answer: 'Explain and annotate', why: 'Confirmed by the work order, so annotate the record instead of leaving it unassigned.' },
      { text: 'Unidentified driving of 3 miles from a dealer during business hours, not yet confirmed', answer: 'Check with dispatch or the shop', why: 'Probably a road test, but confirm with the shop before you annotate it.' },
      { text: 'A different driver is logged in on T-450 than the board shows', answer: 'Check with dispatch or the shop', why: 'Likely a swap nobody updated; confirm with dispatch and both drivers.' },
      { text: 'T-212 leaves the terminal at 01:20, no login, assigned driver off duty and not answering, nothing scheduled', answer: 'Escalate to security now', why: 'Every legitimate reason has been ruled out and the truck is moving right now.' },
      { text: 'A unit at a closed dealer is moving on a highway on Sunday; the dealer says it should be in their locked lot', answer: 'Escalate to security now', why: 'The vendor has ruled out a road test, so treat it as theft while it is still moving.' }
    ] } },
    { h: '2. The first few minutes' },
    { exercise: { type: 'multi', prompt: 'T-212 is leaving the terminal at 01:20 with no driver logged in. Which checks are worth doing in the first few minutes? Select all that apply.', options: [
      { text: 'The dispatch board for a planned move or transfer', correct: true, why: 'A scheduled move is the most common innocent reason, and it takes seconds to check.' },
      { text: 'The night guard or yard lead', correct: true, why: 'They know about yard moves and may have seen who got into the truck.' },
      { text: 'A call to the assigned driver', correct: true, why: 'If the assigned driver is in the seat and forgot to log in, the case closes quickly.' },
      { text: 'The truck\'s maintenance history for the last year', correct: false, why: 'Old repairs don\'t explain who is driving the truck tonight.' },
      { text: 'A driver in the yard following it to read the plate', correct: false, why: 'Never send people after a possibly stolen truck; give security the live location instead.' },
      { text: 'Waiting until it stops so you can report one clear address', correct: false, why: 'A moving truck is easiest for police to find while you can still share its live location.' }
    ] } },
    { h: '3. Personal conveyance or not?' },
    { exercise: { type: 'choose', prompt: 'A driver\'s ELD shows personal conveyance: 40 miles, loaded, from the receiver toward the next shipper\'s town at 21:00. Your company allows PC only when empty and up to 15 miles. You:', options: [
      { text: 'Note the facts and pass it to safety under the PC policy', correct: true, why: 'It breaks your policy and looks like moving toward the next load, which FMCSA does not count as personal. Safety owns that call.' },
      { text: 'Accept it: off-duty driving is the driver\'s own business', correct: false, why: 'Personal conveyance is limited by FMCSA guidance and your policy; heading toward the next load is not personal.' },
      { text: 'Edit the driver\'s log to show it as on-duty driving', correct: false, why: 'You don\'t change a driver\'s log yourself; the driver and safety handle corrections.' },
      { text: 'Report the truck as possibly stolen to security', correct: false, why: 'The assigned driver is logged in and driving; this is a policy and hours question, not a theft.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'On Monday you find 6 miles of unidentified driving on T-330 from Saturday, 10:05–10:20, while it was at a tire shop. What is the right next step?', o: ['Confirm with the shop, then assign or annotate it', 'Delete the record, since nobody was really driving', 'Assign it to the last driver who used the truck', 'Leave it, as records made at a shop don\'t count'], a: 0, e: 'The carrier must review unidentified driving and either assign it to the person who drove or note why it isn\'t a driver\'s time, such as a road test (49 CFR 395.32). Deleting it isn\'t allowed, guessing the last driver puts false time on their log, and records made at a shop still count.' },
    { t: 'scenario', q: 'At 20:30 T-415, loaded, shows personal conveyance and is 25 miles past the receiver, heading toward its next pickup town. Your policy allows PC only when empty. Who should look at it?', o: ['Safety, with the facts from the ELD', 'Security, as a possible theft in progress', 'Police, since the truck is being misused', 'Nobody: PC time is the driver\'s own time'], a: 0, e: 'The assigned driver is logged in, so this is a policy and hours-of-service question, which safety owns. Security and police are for theft, and personal conveyance is limited by FMCSA guidance and your company\'s policy, so it isn\'t simply the driver\'s own time.' }
  ],
  takeaways: ['Unidentified driving must be explained: assigned to the driver or annotated with the reason.', 'Personal conveyance is limited by FMCSA guidance and your policy; check both before accepting it.'],
  tips: ['Ask the night guard or yard lead first; they see the gate.', 'Annotate confirmed road tests the same day, while the shop still remembers.'],
  mistakes: ['Deleting or ignoring unidentified driving records.', 'Accepting "it was personal conveyance" without checking the policy.']
});

/* ---------- Security Advanced M3 L1: Incident Reporting and Evidence ---------- */
deepen2('secadvanced.m3.l1', {
  minutes: 22,
  body: [
    { h: 'Why the first record matters most' },
    `The first written record is the one everyone builds on. Security uses it to decide what to do, police use it to open a case, the insurer uses it to decide a claim, and months later a lawyer may read it line by line. A note written at 03:30 while the facts are fresh beats a better-worded one written on Monday from memory. Two things weaken a report most: missing times, and opinions mixed in with facts.`,
    { h: 'Fact, source, time' },
    `Write every line so a stranger could check it: **what** you know, **how** you know it (who told you, which system), and **when**. "Seal 0417321 on the doors, per driver photo received 02:47" can be checked. "Seal was wrong" can't.`,
    { tabs: [
      { label: 'Weak note', body: [
        { msg: { kind: 'bad', title: 'Case note', text: 'Driver said someone messed with the trailer last night, seal looks wrong, think it was at the truck stop. Told security.' } },
        { ul: ['No times, no unit or seal numbers, no source.', '"Think it was at the truck stop" is a guess written as a fact.'] }
      ] },
      { label: 'Strong note', body: [
        { msg: { kind: 'good', title: 'Case note', text: '02:41 Driver R. Kim (T-315/TR-540) called: seal on rear doors reads 0417321; BOL seal 0417382. Driver last checked the doors at 01:55 before going into the store.\n02:44 Told driver not to open the doors.\n02:47 Received 4 photos (seal, doors, both sides).\n02:50 Security (A. Diaz) notified by phone.\n02:58 GPS history 00:00–03:00 exported to the case.' } },
        { ul: ['Every line has a time and a source.', 'Anyone can check each fact later.'] }
      ] }
    ] },
    { h: 'Chain of custody in plain words' },
    `[[Chain of custody]] is a list of everyone who had a piece of evidence, and when. It answers one question later: could anyone have changed this? For a cut lock that means who removed it, where it was kept and who it was given to, with dates and times. For digital evidence it means who exported the clip or GPS file, when, and where it is stored. Keep the originals; work from copies.`,
    { table: { head: ['Item', 'Handled by', 'When', 'Where now'], rows: [
      ['Cut padlock from TR-540', 'Driver R. Kim photographed it, then bagged it', '03:20', 'In the cab, then handed to the shop lead'],
      ['Cut padlock from TR-540', 'Shop lead P. Ng received it', '09:10', 'Locked cabinet, shop office'],
      ['Dash camera clip 02:20–02:50', 'Safety analyst exported it', '03:40', 'Case 31877 folder, read-only']
    ] } },
    { callout: { kind: 'info', title: 'Common confusion: a correction is not tampering', text: 'Fixing a mistake openly keeps the record honest: "Correction 05:10: the stop began at 01:50, not 01:15 (GPS history checked)." Changing the old line so nobody can see it was wrong is what looks like tampering.' } }
  ],
  practice: [
    { h: '1. Keep, rewrite or remove?' },
    { exercise: { type: 'classify', prompt: 'Sort each line from a draft incident report.', categories: ['Keep: checkable fact', 'Rewrite: needs a time or source', 'Remove: opinion or guess'], items: [
      { text: '02:47 Received 4 photos from driver R. Kim', answer: 'Keep: checkable fact', why: 'It has a time, a source and something anyone can check later.' },
      { text: 'GPS shows TR-540 stationary 01:50–02:41', answer: 'Keep: checkable fact', why: 'A system record with exact times is exactly what a report needs.' },
      { text: 'Seal on the doors was different', answer: 'Rewrite: needs a time or source', why: 'Give both seal numbers and how you know them: which photo or who read them, and when.' },
      { text: 'Security notified', answer: 'Rewrite: needs a time or source', why: 'Add the time and who you spoke to, so the notification can be checked.' },
      { text: 'The driver was probably asleep', answer: 'Remove: opinion or guess', why: 'A guess about someone\'s conduct isn\'t a fact and can be unfair to them.' },
      { text: 'This lot is always a problem', answer: 'Remove: opinion or guess', why: 'An opinion about the place adds nothing anyone can check in this case.' }
    ] } },
    { h: '2. Save it tonight' },
    { exercise: { type: 'multi', prompt: 'A driver reports a break-in at 02:40. Which evidence should you ask to be saved tonight, not next week? Select all that apply.', options: [
      { text: 'Dash camera footage around the stop', correct: true, why: 'Many cameras record over old footage after a set time, so it can be gone within days.' },
      { text: 'GPS history for the night', correct: true, why: 'Detailed history may be summarized or expire; export the time window now.' },
      { text: 'The driver\'s photos and the call log', correct: true, why: 'Phones get lost and messages get deleted; save copies to the case.' },
      { text: 'The trailer\'s last annual inspection report', correct: false, why: 'It stays on file anyway and doesn\'t show what happened tonight.' },
      { text: 'The driver\'s hours-of-service logs from last month', correct: false, why: 'Last month\'s logs say nothing about tonight\'s break-in and are kept on file anyway.' }
    ] } },
    { h: '3. The shop wants to fix it' },
    { exercise: { type: 'order', prompt: 'A shop calls: the trailer from last night\'s break-in just arrived and they want to fix the doors. Put your steps in order.', items: ['Ask the shop to hold the repair', 'Ask for photos of the doors, lock and seal before anyone touches them', 'Tell security and ask whether they want to inspect or collect anything', 'Note in the work order that the damage is part of a security incident', 'Release the repair when security agrees, and log the time'] } }
  ],
  checks: [
    { t: 'scenario', q: 'At 10:15 the shop lead hands the cut lock from TR-540 to a security officer. What should be written down?', o: ['Who handed it to whom, when, and where it goes', 'That the lock was cut, which security knows already', 'The shop\'s opinion of who cut it and how', 'Nothing more, since the lock is now with security'], a: 0, e: 'That is chain of custody: each handover with names and times, so nobody can later claim the lock was swapped or changed. Repeating that it was cut adds nothing, the shop\'s opinion is a guess, and the handover itself is exactly what needs recording.' },
    { t: 'scenario', q: 'A driver phones at 02:41 to say the seal number on the doors looks different. Which case note line is best?', o: ['02:41 R. Kim (call): seal 0417321, BOL says 0417382', '02:41 Seal problem on TR-540, driver very upset', 'Seal tampered with at the truck stop, as expected', 'Driver says the seal is wrong; will check tomorrow'], a: 0, e: 'It gives the time, the source (the driver\'s call) and both numbers, so anyone can check it. "Driver very upset" leaves out the facts, "as expected" is an opinion with a guess about where it happened, and putting the check off loses time and evidence.' }
  ],
  takeaways: ['Every line: what you know, how you know it, and when.', 'Record each handover of evidence: who, to whom, when, and where it is kept.'],
  tips: ['Export GPS and camera files to a read-only case folder and work from copies.', 'Write the note during the call; tidy the wording later, never the facts.'],
  mistakes: ['Writing the report days later from memory.', 'Handing evidence over without writing down who took it and when.']
});

/* ---------- Security Advanced M3 L2: Who Does What ---------- */
deepen2('secadvanced.m3.l2', {
  minutes: 20,
  body: [
    { h: 'Why one owner' },
    `In a theft, the first hour brings calls from drivers, shops, customers, brokers, police and insurers. If four people answer them, four versions of the story go out, two people make the same call and nobody makes the one that matters. One owner, usually security, means one timeline, one voice to the outside, and one person who knows what has been done.`,
    { h: 'The outside reports, in plain words' },
    `The table at the top of this lesson says security decides on police, insurer, NICB and CargoNet reports. Here is what each one is.`,
    { table: { head: ['Report', 'What it is', 'Who usually makes it'], rows: [
      ['Police', 'Opens a criminal case; officers enter the VIN and plate in the national stolen-vehicle database', 'Security; anyone calls 911 if a life is at risk'],
      ['Insurer', 'Starts the cargo or equipment claim; policies usually require prompt notice', 'Security or management'],
      ['NICB', 'The National Insurance Crime Bureau, a not-for-profit that works with insurers and police against insurance crime, including vehicle and cargo theft', 'Security, often through the insurer'],
      ['CargoNet', 'A cargo theft information network (part of Verisk) that shares theft alerts with its members and police', 'Security, if the company is a member']
    ] } },
    { h: 'A handoff, done well' },
    { dialog: [
      ['You', 'Security, this is Jen on the overnight desk with a possible cargo theft. Is now a good time?'],
      ['Security', 'Go ahead.'],
      ['You', 'TR-540, loaded with beverages, about $62,000. Rear lock cut and seal missing, at a truck stop in Ontario, California, row F. Reported at 03:12. Driver R. Kim is safe in the cab.'],
      ['Security', 'What have you done so far?'],
      ['You', 'Told the driver not to open the doors, saved four photos and the GPS history, and asked for the camera clip to be saved at 03:25. Not done: police, shipper, insurer. Those are yours.'],
      ['Security', 'Got it. I\'ll call police now. Keep the driver in the cab and send me any update.'],
      ['You', 'Will do. I\'m logging this handoff at 03:31.']
    ] },
    { callout: { kind: 'tip', title: 'Say "not done" out loud', text: 'The most useful line in a handoff is what you have not done. It stops two people calling the same broker, and it stops everyone assuming someone else called the police.' } },
    { h: 'Common confusion: able is not authorized' },
    `Many coordinators can technically do more than they are allowed to: the telematics screen may show an immobilize button, and the shipper's number is in the load file. Being able to do something is not the same as being authorized. Remote immobilization or speed limiting can create a hazard on the road if done at the wrong moment, and a call to the shipper can start a story the company can't take back. Use the authorization table, and when in doubt, ask the incident owner.`
  ],
  practice: [
    { h: 'Practice: the broker calls you' },
    { exercise: { type: 'choose', prompt: 'At 03:20 a broker calls you: "I heard our load on TR-540 had a problem. Was it stolen?" Security owns the incident and hasn\'t spoken to the broker yet. You say:', options: [
      { text: '"Security is handling an incident on that trailer and will call you. Can I take your number for them?"', correct: true, why: 'Polite and true, and it keeps outside notifications with the incident owner.' },
      { text: '"Yes, the lock was cut and some pallets may be gone."', correct: false, why: 'Unconfirmed details given to an outside party can be wrong and can\'t be taken back.' },
      { text: '"I can\'t tell you anything," and end the call', correct: false, why: 'Too abrupt: the broker has a fair interest and should be passed to the owner.' },
      { text: '"Nothing happened, everything is fine."', correct: false, why: 'False reassurance damages trust when the facts come out.' }
    ] } },
    { h: 'Practice: build the handoff' },
    { exercise: { type: 'multi', prompt: 'Which belong in your handoff to security? Select all that apply.', options: [
      { text: 'What is known, with times', correct: true, why: 'Security decides what to do next from the confirmed facts and their times.' },
      { text: 'The driver\'s condition and where they are', correct: true, why: 'Life safety comes first, so security needs this at once.' },
      { text: 'What you have done and what you have not done', correct: true, why: 'It prevents repeated calls and missed steps.' },
      { text: 'Your theory about who did it', correct: false, why: 'A guess can mislead the investigation and be unfair to someone.' },
      { text: 'The driver\'s full employment history', correct: false, why: 'It isn\'t needed to respond now; security can ask HR later if it matters.' },
      { text: 'Every note from the last week of shift logs', correct: false, why: 'Too much: the owner needs this incident\'s facts, not unrelated history.' }
    ] } },
    { h: 'Practice: decide or escalate?' },
    { exercise: { type: 'classify', prompt: 'Who acts on each item?', categories: ['Do it now yourself', 'Escalate to security', 'Escalate to management'], items: [
      { text: 'Call 911: the driver says a man with a knife is at the cab door', answer: 'Do it now yourself', why: 'A life is at risk, so you call 911 first and tell security right after.' },
      { text: 'Ask the shop to hold a repair on forced doors', answer: 'Do it now yourself', why: 'Holding a repair to keep evidence is within the coordinator\'s role.' },
      { text: 'Report the stolen trailer to police, with no one in danger', answer: 'Escalate to security', why: 'Security owns police contact when no life is at risk.' },
      { text: 'Use the remote immobilizer on a moving stolen truck', answer: 'Escalate to security', why: 'Security decides, with management approval, because stopping a truck can create a hazard.' },
      { text: 'Return a TV station\'s call about the theft', answer: 'Escalate to management', why: 'Only management speaks to the media.' },
      { text: 'Decide whether to keep hauling for a customer after repeated thefts', answer: 'Escalate to management', why: 'A major business decision like this belongs to management.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'The telematics screen shows an "immobilize" button for a stolen truck now moving at 55 mph. Security hasn\'t answered yet. What do you do?', o: ['Keep trying security and share the live location', 'Press it, since stopping the truck ends the theft', 'Press it once the truck slows below 20 mph', 'Ask the driver who reported it whether to press it'], a: 0, e: 'Remote immobilization is a security decision with management approval, because stopping a truck at the wrong moment can create a hazard. Your job is to reach the owner (the next person on the on-call list if security doesn\'t answer) and keep the live location flowing. Pressing it at any speed, or letting the driver decide, takes a decision that isn\'t yours.' },
    { t: 'scenario', q: 'A new coordinator asks who reports a stolen trailer to the insurer and to NICB. In most fleets, who does?', o: ['Security or management, per company practice', 'The coordinator who first found it missing', 'The driver who last had the trailer', 'The shop that last worked on the unit'], a: 0, e: 'Outside reports, to police, the insurer and theft networks such as NICB or CargoNet, are made by the incident owner, usually security or management. The coordinator gathers the details; the driver and the shop give their facts to the owner.' }
  ],
  takeaways: ['Say what is not done in every handoff.', 'Being able to do something on a screen is not the same as being authorized to.'],
  tips: ['Log the time of each handoff and the person you handed off to.', 'Pass outside callers to the incident owner politely, with a promise of a call back.'],
  mistakes: ['Pressing a remote immobilize button without security\'s decision.', 'Giving a broker or shipper unconfirmed details.']
});

/* ---------- Security Advanced M4 L1: Payment and Email Fraud ---------- */
deepen2('secadvanced.m4.l1', {
  minutes: 22,
  body: [
    { h: 'Why it matters' },
    `[[Business email compromise]] is one of the costliest frauds there is. In 2024 the FBI's Internet Crime Complaint Center ([[IC3]]) logged 21,442 BEC complaints with reported losses of about $2.77 billion. Trucking is an easy target: carriers, brokers, shops and fuel vendors send invoices and bank details by email every day, and one changed account number can redirect weeks of payments.`,
    { h: 'Why speed decides recovery' },
    `Banks can sometimes freeze money before the criminal moves it on. The FBI's Recovery Asset Team works with banks on this: in 2024 it acted on 3,020 reports of fraudulent transfers totaling about $848 million and froze about $562 million, a 66% success rate. It only works when the report is fast. Once money is split across accounts or sent abroad, it is usually gone. That is why the first step is telling AP and your manager at once, not writing a full report first.`,
    { h: 'Read the address, not the name' },
    `A display name such as "Ridgeline Freight AP" can sit on top of any address. A [[Lookalike domain|lookalike domain]] often differs from the real one by a swapped letter or an added word.`,
    { table: { head: ['Real', 'Fraud', 'What changed'], rows: [
      ['ap@ridgelinefreight.example', 'ap@ridgelinefrieght.example', 'Two letters swapped'],
      ['billing@kestrelhaul.example', 'billing@kestrelhaul-pay.example', 'An extra word in the domain'],
      ['Reply in the usual thread', 'Same thread, but replies go to a different address', 'The conversation was hijacked'],
      ['Account ending 4410 for two years', 'New account ending 9921, "effective today"', 'New account plus urgency']
    ] } },
    { h: 'The callback, done well' },
    `[[Callback verification]] means calling the vendor on a number you already had, from the vendor file or onboarding, never one from the email.`,
    { dialog: [
      ['AP clerk', 'Hi, this is Sam in accounts payable at Harbor Line Logistics. I\'m calling the number we have on file for Ridgeline Freight. We got an email today asking us to change your bank details. Did you send it?'],
      ['Carrier', 'No, we haven\'t changed anything.'],
      ['AP clerk', 'Thanks. Payment stays on the account we already have. Our security team will contact you with the details. You may want your IT to check your email; the message came from inside our invoice thread.']
    ] }
  ],
  practice: [
    { h: 'Practice: the bank change email' },
    { exercise: { type: 'choose', prompt: 'An email in a real invoice thread from Ridgeline Freight says: "Our bank changed, please use the new account for invoice 7721, payment due today." The signature has a new phone number. You are in AP. You:', options: [
      { text: 'Call Ridgeline on the number in the vendor file before changing anything', correct: true, why: 'A callback on a number you already had reaches the real carrier, not whoever sent the email.' },
      { text: 'Call the new number in the signature to confirm', correct: false, why: 'If the email is fake, that number rings the fraudster, who will happily confirm.' },
      { text: 'Reply asking them to confirm the change in writing', correct: false, why: 'A reply goes back into the same thread the fraudster may control.' },
      { text: 'Make the change but pay only half until they confirm', correct: false, why: 'Half a payment to a fraudster is still lost money.' }
    ] } },
    { h: 'Practice: warning signs' },
    { exercise: { type: 'multi', prompt: 'Which are warning signs in a payment email? Select all that apply.', options: [
      { text: 'New bank details "effective today"', correct: true, why: 'Urgency plus a new account is the classic BEC pattern.' },
      { text: 'A sender address one letter off the usual one', correct: true, why: 'A lookalike address is made to pass a quick glance.' },
      { text: 'A request to keep the change quiet "for audit reasons"', correct: true, why: 'Secrecy stops the second person who would catch the fraud.' },
      { text: 'An invoice number that matches your open invoice', correct: false, why: 'That is normal, and fraudsters copy it too, so it is not a warning sign by itself.' },
      { text: 'Payment to the account you have paid for two years', correct: false, why: 'Paying the account already on file is the safe default, not a warning sign.' }
    ] } },
    { h: 'Practice: who does what after the money left' },
    { exercise: { type: 'classify', prompt: 'A payment went to a fraudster\'s account. Who handles each step?', categories: ['You (desk or AP clerk)', 'Finance and security', 'IT'], items: [
      { text: 'Tell AP and your manager the moment you notice', answer: 'You (desk or AP clerk)', why: 'Noticing and telling at once is your part, and speed is everything here.' },
      { text: 'Keep the fraud emails and don\'t delete them', answer: 'You (desk or AP clerk)', why: 'Everyone who received them keeps them; they are evidence for the bank and the FBI.' },
      { text: 'Ask the bank to stop or recall the transfer', answer: 'Finance and security', why: 'Only finance can instruct the company\'s bank, and the bank decides whether funds can be frozen.' },
      { text: 'File the IC3 report', answer: 'Finance and security', why: 'The company\'s procedure names who reports to the FBI; a desk doesn\'t do it alone.' },
      { text: 'Check whether a company mailbox was taken over', answer: 'IT', why: 'Mailbox sign-ins, forwarding rules and logs are IT\'s to examine.' },
      { text: 'Reset passwords and turn on two-step sign-in for the affected mailbox', answer: 'IT', why: 'Locking the attacker out of company systems is an IT job.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'AP gets an email from "Ridgeline Freight AP" asking to update bank details. The display name is right, but the address is ap@ridgelinefreight-billing.example. What does that tell you?', o: ['Treat it as possible BEC and do a callback', 'It\'s safe, since the display name is correct', 'It\'s safe if the logo and signature match', 'Change it, then confirm on the next invoice'], a: 0, e: 'A display name can sit on top of any address, and an added word in the domain is a common lookalike trick, so verify by calling the number on file. Logos and signatures are easy to copy, and confirming after the change can be too late.' },
    { t: 'scenario', q: 'At 10:40 you learn a $26,000 payment went to a fraudster\'s account at 09:15. A colleague wants to write the full incident report first "so the facts are right". Why is that the wrong order?', o: ['Banks can freeze funds only before they move on', 'IC3 accepts reports only on the same day', 'Reports written first can\'t be used as evidence', 'Insurers refuse claims if the report comes first'], a: 0, e: 'Money is recovered mainly when the bank hears fast, before it is split or sent abroad. IC3 has no same-day rule, an early report is fine as evidence, and insurers don\'t refuse claims for that; the report just must not delay the call to AP, your manager and the bank.' }
  ],
  takeaways: ['Read the actual address, not the display name.', 'Speed decides whether a bank can freeze the money.'],
  tips: ['Keep vendor phone numbers from onboarding in the vendor file, never from invoices.', 'Treat "keep this quiet" in a payment request as a reason to tell someone.'],
  mistakes: ['Writing the full report before telling AP and the bank.', 'Trusting a display name or a logo.']
});

/* ---------- Security Advanced M4 L2: Fictitious Pickups and Strategic Theft ---------- */
deepen2('secadvanced.m4.l2', {
  minutes: 22,
  body: [
    { h: 'Why it is growing' },
    `Deceiving a shipper is easier than breaking into a trailer: there is no lock to cut and no alarm, and the freight leaves on a signed BOL. Verisk CargoNet counted 2,646 confirmed cargo thefts in the U.S. and Canada in 2025, up 18% on 2024, with an average loss of about $274,000, and expects "theft by deception" groups to keep trying to misdirect loads tendered to legitimate carriers. Food and beverage was the most stolen category.`,
    { h: 'Where the deception gets in' },
    { ig: 'process', icon: 'route', title: 'A fictitious pickup, step by step', items: [
      { icon: 'monitor', t: 'Booking', d: 'A fake or hijacked carrier wins the load' },
      { icon: 'mail', t: 'Change', d: '"New driver, new truck" email' },
      { icon: 'truck', t: 'Arrival', d: 'Truck with matching paperwork' },
      { icon: 'file', t: 'Release', d: 'Shipper signs the BOL' },
      { icon: 'alert', t: 'Gone', d: 'Tracking never starts' }
    ], note: 'Every step is a chance to catch it: vet the carrier, call back on changes, match truck and driver at the dock.' },
    { h: 'A dock call, done well' },
    { dialog: [
      ['Shipper', 'Your driver for load 48213 is here. The truck says "Plains Arrow Cartage", plate ending 7KD. He has the pickup number.'],
      ['You', 'Thanks for calling. We booked Kestrel Haulers, unit K-221, driver D. Mensah. Please hold the freight; don\'t load yet.'],
      ['Shipper', 'He says Kestrel passed the load to them this morning.'],
      ['You', 'I\'ll call Kestrel on the number in our carrier file now and call you back within 10 minutes. If he wants to leave, let him go; please note the plate and the time.'],
      ['You (6 minutes later)', 'Kestrel says they never passed the load on. Please don\'t release it. Our security team is calling the police and will contact you.']
    ] },
    { callout: { kind: 'warning', title: 'Common confusion: the pickup number', text: 'A correct pickup number is a good sign, not proof. If the booking or the carrier\'s email was hijacked, the thief has the pickup number too. It has to match together with the carrier, the truck and the driver.' } }
  ],
  practice: [
    { h: 'Practice: a truck that doesn\'t match' },
    { exercise: { type: 'order', prompt: 'A truck at the dock doesn\'t match the booking. Put the steps in order.', items: ['Ask the shipper to hold the freight', 'Get the company name, plate and driver name the shipper sees', 'Call the booked carrier on the number in your file', 'Tell the shipper to release, or keep holding and call security', 'Record the times and details in the case'] } },
    { h: 'Practice: harder to fake' },
    { exercise: { type: 'multi', prompt: 'Which make a pickup harder to fake? Select all that apply.', options: [
      { text: 'A pickup PIN sent only to the booked carrier', correct: true, why: 'The thief would have to steal the PIN as well as the booking.' },
      { text: 'Driver name, truck and plate sent to the shipper before pickup', correct: true, why: 'The dock can compare what arrives with what you expect.' },
      { text: 'Changes accepted only after a callback on a number on file', correct: true, why: 'It stops "new driver, new truck" emails from working.' },
      { text: 'Releasing faster when the dock is busy', correct: false, why: 'Thieves count on pressure; a busy dock is when checks matter most.' },
      { text: 'Posting the pickup number and load value with the load listing', correct: false, why: 'Thieves read load listings; those details should go only to the booked carrier.' }
    ] } },
    { h: 'Practice: a confirmed change' },
    { exercise: { type: 'choose', prompt: 'You called the booked carrier on the number in your file; they confirm they sent a new driver because the first one is ill. The new driver arrives in the booked truck with the right pickup PIN. You:', options: [
      { text: 'Release: the change was confirmed on a number you trust', correct: true, why: 'A change confirmed through your own records, with a matching truck and PIN, is a normal operational change.' },
      { text: 'Hold until the original driver confirms it too', correct: false, why: 'The carrier is the right party to confirm, and you reached it on a number you trust.' },
      { text: 'Refuse, since any change of driver is a red flag', correct: false, why: 'Changes happen every day; the red flag is a change you can\'t confirm independently.' },
      { text: 'Release only if the new driver shows a CDL', correct: false, why: 'A CDL proves the person may drive a truck, not that the carrier sent them. The callback does that.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A driver at the shipper has the correct pickup number, but the truck shows a different company name than the one booked. What does the pickup number prove?', o: ['Little: a hijacked booking leaks it too', 'Enough: only the real carrier receives it', 'Enough, once the driver signs the BOL', 'That the carrier planned a relay'], a: 0, e: 'If the booking or the carrier\'s email was hijacked, the thief has the pickup number too, so it must match along with the carrier, truck and driver. A signature on the BOL proves nothing about who sent the truck, and a planned relay would have been confirmed with you in advance.' },
    { t: 'scenario', q: 'You called the booked carrier on the number in your file; they say they never sent the truck now at the dock. The driver is still there. What next?', o: ['Keep the freight held and call security now', 'Ask the driver to explain who hired them', 'Let them load, then track the truck closely', 'Tell the driver the police are on the way'], a: 0, e: 'With the carrier denying it, this is a suspected fictitious pickup: keep the freight held and call security, who decide on police. Questioning the driver yourself or announcing the police can make the situation unsafe, and letting them load hands over the freight.' }
  ],
  takeaways: ['A correct pickup number is a good sign, not proof.', 'Every step from booking to release is a chance to catch the fraud.'],
  tips: ['Send the shipper the driver, truck and plate before pickup.', 'Call back on your own number, then call the shipper back with a time.'],
  mistakes: ['Releasing because the pickup number matched.', 'Questioning or confronting the driver yourself.']
});

/* ---------- Security Advanced M4 L3: Double Brokering and Carrier Identity Theft ---------- */
deepen2('secadvanced.m4.l3', {
  minutes: 21,
  body: [
    { h: 'Who gets hurt' },
    `Double brokering looks like a paperwork problem, but everyone loses. The shipper doesn't know who holds its freight, so a theft or a reefer failure has no one accountable. The carrier that actually hauls the load often isn't paid, because the money went to the company that re-brokered it. The real carrier whose name was stolen gets angry calls about a load it never touched. Brokering without broker authority is also against federal law: 49 U.S.C. 14916 sets a civil penalty of up to $10,000 per violation.`,
    { h: 'Where to check a carrier' },
    `FMCSA's public SAFER system has a **Company Snapshot** for every registered carrier: legal name, USDOT and MC numbers, address, phone number and authority status. FMCSA advises comparing the phone number a carrier gives you with the one in SAFER, and calling the SAFER number if they differ. Thieves using a real carrier's identity give you their own phone and email; the public record still shows the real company's.`,
    { table: { head: ['Check', 'Booking contact gave', 'SAFER or your carrier file shows', 'Read'], rows: [
      ['Name and MC (fictional)', 'Ridgeline Freight, MC 700418', 'Ridgeline Freight, MC 700418', 'Match, but a thief copies these'],
      ['Phone', '555-0142 (mobile)', '555-0177', 'Mismatch: call 555-0177'],
      ['Email', 'ridgelinedispatch@freemail.example', 'dispatch@ridgelinefreight.example', 'Mismatch: free email'],
      ['Authority', 'Active', 'Active since 2014', 'Match']
    ] } },
    { h: 'Common confusion: the truck that has the load' },
    `When a double-brokered load turns up, the truck that has it often belongs to a legitimate small carrier that took the load in good faith from someone who wasn't the shipper's broker. Treat them as a possible victim, not a thief: they are your best way to get the freight delivered. FMCSA points out that both sides can be victims, and that holding a load hostage for payment is illegal. Keep facts and payments with security and billing, and don't promise anyone money on the phone.`
  ],
  practice: [
    { h: 'Practice: the free email' },
    { exercise: { type: 'choose', prompt: 'The carrier booked for load 51877 emails from ridgelinedispatch@freemail.example. Your carrier file and SAFER list dispatch@ridgelinefreight.example and phone 555-0177. You:', options: [
      { text: 'Call 555-0177 and ask whether they booked load 51877', correct: true, why: 'The record number reaches the real company, which can say whether the booking is theirs.' },
      { text: 'Reply to the free email and ask for their MC number', correct: false, why: 'Anyone can type a real MC number, and the reply goes to whoever controls that address.' },
      { text: 'Accept it: many small carriers use free email', correct: false, why: 'Some do, but a contact that doesn\'t match the record is exactly what needs a callback.' },
      { text: 'Cancel the load quietly and rebook it with someone else', correct: false, why: 'If the identity is being misused, security and the real carrier need to know.' }
    ] } },
    { h: 'Practice: the response' },
    { exercise: { type: 'order', prompt: 'A load you booked to Ridgeline turns up on a TNM Haulers truck. Put the response in order.', items: ['Find out who physically has the freight now', 'Call Ridgeline on the number in its official record', 'Tell security and preserve emails, rate con and tracking', 'Hold all payments on the load', 'Report per procedure, including to FMCSA\'s complaint database'] } },
    { h: 'Practice: carry on, check or stop?' },
    { exercise: { type: 'classify', prompt: 'What does each situation need?', categories: ['Normal: carry on', 'Check before you go on', 'Stop and tell security'], items: [
      { text: 'The carrier shares live tracking as agreed and the truck matches the booking', answer: 'Normal: carry on', why: 'Everything matches what was booked, so there is nothing to check.' },
      { text: 'The carrier asks for the rate confirmation at the email in your carrier file', answer: 'Normal: carry on', why: 'Using the contact already on file is exactly what you want.' },
      { text: 'The booking contact\'s phone number differs from the SAFER record', answer: 'Check before you go on', why: 'Call the number in the record before anything else happens on the load.' },
      { text: 'The carrier\'s authority was granted last month and it asks a rate well above market', answer: 'Check before you go on', why: 'New authority and an unusual rate are warning signs to verify, not proof of fraud.' },
      { text: 'The real carrier, reached on its record number, never booked the load, and the freight is already picked up', answer: 'Stop and tell security', why: 'The identity was stolen and the freight is moving: this is now an incident.' },
      { text: 'A different company\'s truck has your freight and the booked carrier can\'t explain it', answer: 'Stop and tell security', why: 'Nobody accountable knows who has the freight now.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Your booking contact for Ridgeline Freight calls from 555-0142. Ridgeline\'s SAFER Company Snapshot lists 555-0177. What do you do?', o: ['Call 555-0177 and confirm the booking with them', 'Trust 555-0142, since they know the load details', 'Ask 555-0142 to send their authority letter', 'Note both numbers and confirm after delivery'], a: 0, e: 'FMCSA advises calling the number in SAFER when a contact\'s number doesn\'t match. Knowing load details or sending documents proves nothing, since a thief who intercepted the booking has both, and confirming after delivery is too late.' },
    { t: 'scenario', q: 'A double-brokered load is found on a small carrier\'s truck. Their driver says they were hired by "Ridgeline" and haven\'t been paid. How do you treat them at first?', o: ['As a possible victim; work with them to deliver', 'As the thief; tell them to stop and wait for police', 'As the carrier of record; pay them right away', 'As irrelevant; the dispute is with Ridgeline'], a: 0, e: 'The hauler often took the load in good faith and may also be a victim, and they are the best route to getting the freight delivered. Calling them a thief without facts, paying before the dispute is resolved, or ignoring them all make the outcome worse.' }
  ],
  takeaways: ['Check contacts against FMCSA\'s Company Snapshot, and call the number there when they differ.', 'The truck that hauls a double-brokered load may belong to another victim.'],
  tips: ['Save the SAFER phone number in your carrier file at onboarding.', 'Keep rate cons, emails and tracking in one case folder from the first sign of trouble.'],
  mistakes: ['Verifying a carrier through the phone or email it gave you.', 'Promising payment to anyone before billing and security agree.']
});

/* ---------- Security Advanced M4 L4: Tracker Tampering and GPS Jamming ---------- */
deepen2('secadvanced.m4.l4', {
  minutes: 20,
  body: [
    { h: 'Why thieves go after the tracker first' },
    `A tracker is what turns a stolen trailer into a recovered one, so organized thieves deal with it first: they cut its power, pull it out, wrap it, or switch on a jammer for the minutes they need to reach a warehouse. That is why the moment the data stops matters as much as where the truck was. The last good position, its time, and the speed and heading are what police use to start looking.`,
    { h: 'Layers beat a single device' },
    `Fleets protect high-value loads with more than one source of location: the tractor's telematics gateway, the ELD, a trailer tracker and sometimes a [[Covert tracker|covert tracker]] hidden in the load. Each fails in its own way, and the pattern tells you which problem you have.`,
    { table: { head: ['Pattern', 'Dead zone', 'Device fault', 'Tampering or jamming'], rows: [
      ['Which devices go quiet', 'Usually all, along a known stretch', 'One device', 'One (cut or pulled), or all at once (jammer)'],
      ['Alerts before it goes quiet', 'None', 'Weak signal or low battery over days', 'Power disconnected, tamper, door open'],
      ['When it comes back', 'A few miles later, on route', 'After a repair', 'Far away, or not at all'],
      ['Typical context', 'Mountains, remote stretches', 'Parked or any time', 'Loaded, at night, after an unplanned stop']
    ] } },
    { h: 'Common confusion: "it came back, so it\'s fine"' },
    `A tracker that reports again does not close the case. If it reappears far from where it went dark, the truck moved while you couldn't see it. Check where it is now against the plan, call the driver, and look at the door and power alerts from the gap. A device that comes back at an unknown warehouse gives you a location for security, not a reason to relax.`
  ],
  practice: [
    { h: 'Practice: power disconnected' },
    { exercise: { type: 'order', prompt: 'A loaded trailer\'s tracker sends "power disconnected" at 01:05 at a truck stop, then goes quiet. Put your steps in order.', items: ['Note the last position, time, speed and heading', 'Call the driver and listen for duress signs', 'Check the other devices: tractor gateway, ELD, covert tracker', 'Escalate to security unless the driver confirms all is well', 'Log every data point and call with its time'] } },
    { h: 'Practice: fault or threat?' },
    { exercise: { type: 'choose', prompt: 'At 15:20 the tracker on an empty trailer parked at your own terminal shows weak signal for the fourth day running. No tractor is hooked to it. You:', options: [
      { text: 'Book a device repair and note it on the trailer record', correct: true, why: 'An empty, parked trailer with a slow decline over days fits a device fault, not a theft.' },
      { text: 'Escalate to security as tracker tampering', correct: false, why: 'Nothing fits tampering here: no load, no movement and no sudden loss of signal.' },
      { text: 'Call police to check the terminal', correct: false, why: 'There is no sign of a crime to report.' },
      { text: 'Leave it until the tracker stops completely', correct: false, why: 'A failing tracker leaves that trailer unprotected on its next load; fix it now.' }
    ] } },
    { h: 'Practice: it came back' },
    { exercise: { type: 'multi', prompt: 'A loaded truck\'s tracker reappears after 40 minutes dark. Which checks matter now? Select all that apply.', options: [
      { text: 'Where it is now compared with the plan', correct: true, why: 'A position far off the plan means the truck moved while you couldn\'t see it.' },
      { text: 'How far it travelled while dark', correct: true, why: 'Distance covered while silent is a key fact for security.' },
      { text: 'Door-open and power alerts during the gap', correct: true, why: 'They show whether someone opened the trailer or cut a device.' },
      { text: 'A call to the driver', correct: true, why: 'Only the driver can confirm the gap was harmless and all is well.' },
      { text: 'Nothing more: it is reporting again, so close the alert', correct: false, why: 'Coming back online doesn\'t explain what happened during the gap.' },
      { text: 'The device\'s software version', correct: false, why: 'Useful for the vendor later, but it doesn\'t tell you whether the load is safe now.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A loaded trailer comes back online at 03:40 after 50 minutes dark. It went dark on I-10 and reappears at an unmarked warehouse 30 miles off route. The driver doesn\'t answer. What do you do?', o: ['Escalate to security with both locations', 'Close the alert, since the tracker works again', 'Wait for the next ping to see if it moves', 'Call the warehouse and ask about the trailer'], a: 0, e: 'It moved off route while dark and the driver is silent: give security the last position before the gap and the new one now. A working tracker doesn\'t explain the gap, waiting loses time, and calling the warehouse may alert the people who have the trailer.' },
    { t: 'scenario', q: 'Which pattern points most to a device fault rather than tampering?', o: ['One parked trailer\'s tracker weakening over days', 'Every device on a loaded truck dark at once', '"Power disconnected" on a loaded trailer at night', 'A tracker that reappears 60 miles from where it stopped'], a: 0, e: 'A slow decline on one parked device fits a fault: book a repair. Several devices going dark together, a power-disconnected alert on a loaded trailer at night, and reappearing far away are all signs of tampering or jamming.' }
  ],
  takeaways: ['The last good position, its time, speed and heading are where police start.', 'A tracker that comes back far away means the truck moved while you couldn\'t see it.'],
  tips: ['Write the last good position in the log the moment a device goes quiet.', 'Report failing trackers to maintenance before the trailer takes a high-value load.'],
  mistakes: ['Closing the alert because the tracker reports again.', 'Calling a place where the stolen unit may be.']
});

/* ---------- Security Advanced M5 L1: Yard and Gate Operations ---------- */
deepen2('secadvanced.m5.l1', {
  minutes: 21,
  body: [
    { h: 'Why the gate matters' },
    `Many yard losses don't involve cutting the fence. A truck drives in, hooks a trailer and drives out through the gate with paperwork that looks fine. A gate that checks the release, the driver, the truck, the trailer and the seal every time turns that into a refused exit and a plate number for police.`,
    { h: 'Checking a seal: View, Verify, Tug, Twist' },
    `U.S. Customs and Border Protection's CTPAT program teaches a four-step seal check called VVTT. **View** the seal and the door locking hardware for damage. **Verify** the seal number against the paperwork, digit by digit. **Tug** the seal to make sure it is locked. **Twist** it to make sure it doesn't turn or come apart. It catches seals that were cut and glued back, or swapped.`,
    { ig: 'process', icon: 'lock', title: 'The seal check at the gate', items: [
      { icon: 'search', t: 'View', d: 'Seal and door hardware' },
      { icon: 'file', t: 'Verify', d: 'Number against the papers' },
      { icon: 'arrow-r', t: 'Tug', d: 'Pull: is it locked?' },
      { icon: 'rotate', t: 'Twist', d: 'Does it turn or separate?' }
    ], note: 'Any mismatch or damage: hold, photograph, escalate. Never reseal over it.' },
    { h: 'A changed truck at the gate, done well' },
    { dialog: [
      ['Driver', 'Here for TR-722, loaded for Columbus.'],
      ['Guard', 'Thanks. Can I see your license and the release? The release says T-318 and driver A. Okafor. You\'re in T-336.'],
      ['Driver', 'Dispatch switched me this morning, just call them.'],
      ['Guard', 'No problem. I\'ll call our dispatch on the number posted here. Please wait in the holding lane until it\'s confirmed.'],
      ['Guard (after the call)', 'Dispatch confirms the change and is sending an updated release. Once it\'s here, I\'ll check the seal and you\'re on your way.']
    ] },
    { h: 'Common confusion: recording is not checking' },
    `Recording a seal number means writing it down; checking it means comparing it with the paperwork and the seal itself. Inbound you do both, so you can prove the seal was right when the trailer arrived. Outbound, the number you write down is the one the next person will check. A number that was only recorded, never compared, protects nobody.`
  ],
  practice: [
    { h: 'Practice: the outbound check' },
    { exercise: { type: 'order', prompt: 'Put the outbound gate check in order.', items: ['Check the driver\'s ID and company', 'Match tractor and trailer numbers to the release', 'View, verify, tug and twist the seal', 'Record the seal, condition and time', 'Open the gate'] } },
    { h: 'Practice: gate decisions' },
    { exercise: { type: 'classify', prompt: 'What is the gate decision?', categories: ['Let it out', 'Hold and verify', 'Refuse exit and call security'], items: [
      { text: 'Release, driver, tractor, trailer and seal all match', answer: 'Let it out', why: 'Every check matches, so the trailer leaves and you record the exit.' },
      { text: 'Empty trailer; driver and release match; no seal expected', answer: 'Let it out', why: 'An empty trailer has no seal to check, and the release and driver match.' },
      { text: 'The release names a different tractor; the driver says dispatch switched it', answer: 'Hold and verify', why: 'Changes happen, but confirm with dispatch on your own number before release.' },
      { text: 'No release yet; the driver says "my dispatcher will call you"', answer: 'Hold and verify', why: 'No release, no exit: the driver waits while you check, and a real release arrives in minutes.' },
      { text: 'The seal is cut and taped back together', answer: 'Refuse exit and call security', why: 'A damaged seal means the trailer may have been opened; keep it and get security.' },
      { text: 'The driver tries to drive past the barrier after being told to wait', answer: 'Refuse exit and call security', why: 'Forcing an exit is a security matter: stay safe, note the plate and call.' }
    ] } },
    { h: 'Practice: read the gate log' },
    { exercise: { type: 'extract', sourceLabel: 'Gate log · Tuesday', source: 'IN 06:10 · TR-722 loaded · seal HS 5510347 · tractor T-318, driver A. Okafor · left marker light broken (photo 1)\nOUT 22:40 · TR-722 · seal HS 5510347 · tractor T-336, driver J. Bell · release R-8812', fields: [
      { label: 'Seal number', accept: ['HS 5510347', 'HS5510347', '5510347'] },
      { label: 'Release number', accept: ['R-8812', 'R8812'] },
      { label: 'Hours in the yard', accept: ['16.5', '16.5 h'] }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'At the inbound gate the seal number on TR-118 matches the BOL, but the seal turns freely when you twist it. What do you do?', o: ['Hold it, photograph the seal and call security', 'Accept it, since the number matches the BOL', 'Put a new seal on and record both numbers', 'Let it in and mention it at shift change'], a: 0, e: 'A seal that turns or comes apart may have been cut and put back, so a matching number isn\'t enough. Hold, photograph and escalate. Resealing destroys the evidence, and waiting until shift change gives anyone involved time.' },
    { t: 'scenario', q: 'A driver arrives for TR-722 in a different tractor than the release names and says dispatch switched trucks this morning. What do you do?', o: ['Hold the exit and call dispatch on your number', 'Let them go, since the trailer number matches', 'Call the number the driver gives for dispatch', 'Refuse them and tell them to come back tomorrow'], a: 0, e: 'Changes are common, but they are confirmed through your own records: call dispatch on the number you have and wait for an updated release. A matching trailer number proves nothing, the driver\'s number may reach an accomplice, and turning away a real change wastes a day.' }
  ],
  takeaways: ['View, verify, tug and twist every seal at the gate.', 'A changed truck or driver is confirmed with dispatch on your own number.'],
  tips: ['Keep the dispatch number posted at the gate, never taken from drivers.', 'Photograph the seal and the trailer number in one shot.'],
  mistakes: ['Checking only the seal number, not the seal itself.', 'Calling the number a driver gives to confirm a release.']
});

/* ---------- Security Advanced M5 L2: Theft of Fuel, Parts and Tires ---------- */
deepen2('secadvanced.m5.l2', {
  minutes: 20,
  body: [
    { h: 'What the losses really cost' },
    `The part is often the smaller loss. A stolen battery set means a truck that won't start, a missed pickup and a road service call. A stolen catalytic converter or diesel particulate filter ([[DPF]]) can cost thousands to replace, because the precious metals inside make them worth stealing, and the truck may be out of service until it is fixed. Fuel losses look small per night but add up across a fleet. Counting the downtime is what makes the case for locks, lights and cameras.`,
    { h: 'The numbers show it first' },
    `Many thefts show up in records before anyone sees them. Compare what was bought with what was used.`,
    { table: { head: ['Record', 'Expected', 'Found', 'What to suspect'], rows: [
      ['Fuel card, T-118', 'Tanks hold 150 gallons in total', '210 gallons in one fill', 'Card used for another vehicle or container'],
      ['Fuel levels, yard trucks', 'About the same Monday as Friday', '30–40% lower on three trucks', 'Siphoning over the weekend'],
      ['Brake parts', '40 sets on closed work orders', '52 sets issued', '12 sets with no work order'],
      ['Tires', 'Serial numbers fitted, by position', 'Different, more worn serials', 'New tires swapped for worn ones']
    ] } },
    { h: 'Common confusion: "shrinkage"' },
    `"Shrinkage" means stock that disappears through miscounts, damage and theft together. Calling a repeated shortage shrinkage hides the cause. A one-off difference of a few items may be a miscount; the same shortage month after month, on the same items, is a pattern to report with dates and amounts.`,
    { h: 'Reporting a pattern' },
    { tabs: [
      { label: 'Weak', body: [
        { msg: { kind: 'bad', title: 'Email', text: 'Parts keep going missing from the shop again, someone should look at this.' } },
        { ul: ['No items, dates, amounts or records.', 'Nobody can act on it.'] }
      ] },
      { label: 'Good', body: [
        { msg: { kind: 'good', title: 'Email to security and the fleet manager', text: 'Brake parts: 52 sets issued Oct 1–Nov 30; 40 sets on closed work orders. 12 sets ($2,160) have no work order. Same kind of gap in Aug–Sep (9 sets). Counts and sign-out sheets attached. Key log shows the parts room unlocked during day shifts.' } },
        { ul: ['Numbers, dates and the records behind them.', 'No names and no guesses: security decides what to look at.'] }
      ] }
    ] }
  ],
  practice: [
    { h: 'Practice: count the gap' },
    { exercise: { type: 'extract', sourceLabel: 'Parts count · November', source: 'Brake shoe sets: 30 on the shelf at the start of the month, 24 received, 8 on the shelf at the end. Sets on closed work orders: 38.', fields: [
      { label: 'Sets that left the shelf', accept: ['46'] },
      { label: 'Sets with no work order', accept: ['8'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Left the shelf: 30 + 24 − 8 = 46. On work orders: 38. No work order: 46 − 38 = 8 sets.' }] },
    { h: 'Practice: the Monday fuel levels' },
    { exercise: { type: 'choose', prompt: 'Three Monday mornings in a row, yard trucks show fuel levels 30–40% lower than on Friday evening. You:', options: [
      { text: 'Report the dates and levels, and suggest locking caps and lighting', correct: true, why: 'A repeated weekend pattern points to theft; facts plus a control give security something to act on.' },
      { text: 'Wait in the yard on Saturday night to catch them', correct: false, why: 'Never put yourself near thieves; that is for security and police.' },
      { text: 'Write it off as normal fuel loss', correct: false, why: 'Diesel doesn\'t vanish by a third over a weekend; a pattern needs reporting.' },
      { text: 'Ask the weekend guard whether they are taking it', correct: false, why: 'Asking someone directly is investigating and accusing; report facts and let security look.' }
    ] } },
    { h: 'Practice: secure the parts room' },
    { exercise: { type: 'multi', prompt: 'Which controls fit a parts room that loses brake parts every month? Select all that apply.', options: [
      { text: 'Sign-out against a work order number', correct: true, why: 'Every part leaving the shelf then belongs to a job someone can check.' },
      { text: 'Monthly counts compared with closed work orders', correct: true, why: 'The gap between parts issued and parts used shows up within weeks.' },
      { text: 'A locked room with a key or badge log', correct: true, why: 'It limits who can go in and records who did.' },
      { text: 'Ordering extra stock to cover the losses', correct: false, why: 'It hides the loss and pays for it twice.' },
      { text: 'Searching technicians\' toolboxes yourself', correct: false, why: 'That is investigating colleagues; report the numbers and let security decide.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'This month 46 brake shoe sets left the shelf, but closed work orders show 38. Last month the gap was 7 sets. What is the best next step?', o: ['Report both gaps with the counts to security', 'Write the 8 sets off as normal shrinkage', 'Order 10 extra sets so the shop never runs short', 'Ask the technicians which of them took them'], a: 0, e: 'Two months of similar gaps is a pattern: report the numbers and the records behind them. Writing it off hides it, extra stock pays for the loss twice, and asking the technicians is investigating and accusing.' },
    { t: 'scenario', q: 'Trucks parked in the dark back corner keep losing DPFs and catalytic converters. Which control fits best?', o: ['Park them in a lit, camera-covered area', 'Add a sign-out sheet in the parts room', 'Count tires by serial number each week', 'Fit locking fuel caps on those trucks'], a: 0, e: 'Cutting exhaust parts takes time under the truck, so light, cameras and parking where people can see are the controls that fit. A sign-out sheet, tire counts and fuel caps protect other things.' }
  ],
  takeaways: ['Count the downtime, not just the part, when you report a loss.', 'A repeated shortage is a pattern, not shrinkage.'],
  tips: ['Compare parts issued with closed work orders every month.', 'Report numbers and records, not names.'],
  mistakes: ['Buying extra stock to cover losses.', 'Staking out the yard yourself.']
});

/* ---------- Security Advanced M5 L3: The First Hour of an Active Theft ---------- */
deepen2('secadvanced.m5.l3', {
  minutes: 21,
  body: [
    { h: 'Why the first hour' },
    `Stolen loads are often moved to a warehouse and unloaded or split up within hours, and the tractor may be dumped once the trailer is hidden. While the truck is still moving and tracked, police can stop it on the road. The coordinator's job in that hour is not to recover anything; it is to get accurate, current information to the people who can.`,
    { h: 'A first hour, minute by minute' },
    { table: { head: ['Time', 'What happens', 'Who'], rows: [
      ['23:58', 'Covert tracker alert: TR-722 moving from the drop yard, no tractor assigned', 'Overnight desk sees it'],
      ['23:59', 'Driver of the last move called: at home, safe, hasn\'t touched it', 'Desk'],
      ['00:01', 'Security called with unit, plates, description and live location', 'Desk to security'],
      ['00:04', 'Police called with the description and direction of travel', 'Security'],
      ['00:05–00:40', 'Location updates every few minutes, each one logged', 'Desk to security'],
      ['00:41', 'Police stop the truck on I-22', 'Police'],
      ['01:10', 'Customer and insurer notified', 'Security']
    ] } },
    { h: 'A description police can use' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['You', 'It\'s our trailer, the white one. It\'s on the highway somewhere east.']] },
        { ul: ['Most fleets have white trailers.', '"Somewhere east" can\'t be searched.'] }
      ] },
      { label: 'Good', body: [
        { dialog: [['You', 'Trailer TR-722, white 53-foot dry van, company logo on both sides, plate in the case file. Pulled by an unknown dark-blue tractor. Last ping 00:12, I-22 eastbound just past mile 98, 55 mph. I\'ll update you every two minutes.']] },
        { ul: ['Unit, description, place, time, speed and direction.', 'A promise of regular updates keeps the line useful.'] }
      ] }
    ] },
    { h: 'Common confusion: notify is not "tell everyone now"' },
    `Speed in the first hour is about the people who can act: security and, through them, police. The customer, the broker and the insurer must be told too, but by the incident owner, once the facts are confirmed. A coordinator who spends the first ten minutes on the phone to the customer has spent the minutes the police needed.`
  ],
  practice: [
    { h: 'Practice: what police need' },
    { exercise: { type: 'multi', prompt: 'Security is on the phone with police about TR-722, moving now. What do you give them first? Select all that apply.', options: [
      { text: 'Live location, speed and direction', correct: true, why: 'Police can only stop a truck they can find, and this changes every minute.' },
      { text: 'Trailer number, plate and description', correct: true, why: 'Officers need to recognize the trailer on the road.' },
      { text: 'Seal number and cargo type', correct: true, why: 'It confirms the load if the trailer is found or already unloaded.' },
      { text: 'The rate confirmation and the customer contract', correct: false, why: 'Useful later for the claim, not for finding the truck now.' },
      { text: 'The last driver\'s employment record', correct: false, why: 'It doesn\'t help locate the truck and isn\'t a fact about this theft.' }
    ] } },
    { h: 'Practice: the customer calls' },
    { exercise: { type: 'choose', prompt: 'At 00:20 the customer calls you: "Our tracking shows our load moving at night. What\'s going on?" Security is handling the theft. You say:', options: [
      { text: '"Security is working on an incident with that trailer and will call you as soon as they can."', correct: true, why: 'True and calm, and it keeps outside communication with the owner while police work.' },
      { text: '"Your load has been stolen; we\'re chasing it now."', correct: false, why: 'Unconfirmed and wrong: nobody chases, and the owner tells the customer.' },
      { text: '"Everything is fine, it\'s just a reposition."', correct: false, why: 'False reassurance destroys trust when the facts come out.' },
      { text: '"Please call the police yourselves to report it."', correct: false, why: 'Security is already working with police; a second report can confuse them.' }
    ] } },
    { h: 'Practice: now or later?' },
    { exercise: { type: 'classify', prompt: 'When does each step happen?', categories: ['Now: in the first minutes', 'Within the hour, by the owner', 'Later: after recovery'], items: [
      { text: 'Confirm the driver and anyone nearby is safe', answer: 'Now: in the first minutes', why: 'Life safety always comes first, before any call about the load.' },
      { text: 'Pass the live location to security', answer: 'Now: in the first minutes', why: 'A moving truck can be stopped only while police know where it is.' },
      { text: 'Notify the customer', answer: 'Within the hour, by the owner', why: 'They must hear promptly, from the owner, once the facts are confirmed.' },
      { text: 'Notify the cargo insurer', answer: 'Within the hour, by the owner', why: 'Policies usually require prompt notice, and the owner makes that report.' },
      { text: 'Review why the drop yard let the trailer out', answer: 'Later: after recovery', why: 'A lessons-learned review matters, but not while the truck is still moving.' },
      { text: 'Count which pallets are missing', answer: 'Later: after recovery', why: 'Only possible once police have recovered the trailer and released it.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'At 00:15 a stolen trailer is moving on I-22. A colleague wants to start the full incident report now so nothing is forgotten. What should come first?', o: ['Keep updating the location; log times as you go', 'Write the full report before the details fade', 'Call the customer so they hear it from you first', 'Phone other carriers to watch for the trailer'], a: 0, e: 'While the truck moves, the live location is what police need, and a running log with times is enough to write the report later. Writing the full report, calling the customer or phoning other carriers spends the minutes that matter, and outside contact belongs to the owner.' },
    { t: 'scenario', q: 'Which description helps police most to spot a stolen trailer on the road?', o: ['White 53\' dry van TR-722, logo both sides, I-22 EB', 'Our white trailer, last seen on the highway east', 'A trailer worth about $410,000, loaded with routers', 'The trailer that left the drop yard after midnight'], a: 0, e: 'Unit, description and direction let officers recognize it. "Our white trailer on the highway" fits thousands, the value doesn\'t help anyone spot it, and where it was taken from doesn\'t say where it is now.' }
  ],
  takeaways: ['In the first hour, information to police comes right after life safety.', 'Outside notifications go through the owner, once the facts are confirmed.'],
  tips: ['Update security at a fixed rhythm, such as every two minutes, while the unit moves.', 'Keep a photo and description of each unit in the asset record.'],
  mistakes: ['Calling the customer before security and police have the location.', 'Giving a description that fits any trailer.']
});

/* ---------- Security Advanced M5 L4: Human Trafficking Awareness ---------- */
deepen2('secadvanced.m5.l4', {
  minutes: 20,
  body: [
    { h: 'What it is, and why trucking matters' },
    `Under U.S. law, human trafficking is using force, fraud or coercion to make someone work or perform commercial sex. Anyone under 18 who is in commercial sex is a trafficking victim even without force. Traffickers use the same roads, truck stops and motels as freight, and drivers are there at all hours. The law takes it seriously for drivers too: since 2019 an FMCSA rule disqualifies for life, from driving a vehicle that needs a CDL, anyone convicted of using a commercial vehicle in a felony involving severe human trafficking.`,
    { h: 'What a useful report contains' },
    `Hotline staff and police act on details, not on certainty. A short, factual report is far more useful than a long story.`,
    { table: { head: ['Detail', 'Example'], rows: [
      ['Where and when', 'Truck stop lot, north row, 01:40'],
      ['Who', 'Girl about 15, red hoodie; man about 40, gray jacket'],
      ['What was seen', 'The man watched from a silver sedan while she knocked on truck doors'],
      ['Vehicles', 'Silver sedan, plate partly seen: begins 7JK'],
      ['Still happening?', 'Yes, as of 01:45']
    ] } },
    { h: 'The dispatcher\'s part, done well' },
    { dialog: [
      ['Driver', 'Dispatch, there\'s a kid going truck to truck here, and a man\'s watching her from a car. I don\'t like it.'],
      ['You', 'Thanks for calling it in. Are you safe in your cab with the doors locked?'],
      ['Driver', 'Yeah.'],
      ['You', 'Stay there. Call 911 now and tell them what you see: where you are, the car and any plate. Don\'t go out to her or to him.'],
      ['Driver', 'OK, calling now.'],
      ['You', 'Call me back after. I\'ll log it and let security know, so the company can support you.']
    ] },
    { h: 'Common confusion: "I\'m not sure, so I shouldn\'t call"' },
    `Nobody needs proof to report. Signs aren't proof, and trained hotline staff and police decide what it is. A report that turns out to be nothing costs a few minutes; a report never made can leave someone in danger. What drivers and staff should not do is confront anyone, follow anyone or try to take a person away: that can put the victim, the driver and others at risk.`
  ],
  practice: [
    { h: 'Practice: 911 or the hotline?' },
    { exercise: { type: 'classify', prompt: 'What fits each situation?', categories: ['Call 911 now', 'Call or text the hotline', 'Not a sign on its own'], items: [
      { text: 'A teenager is being pulled toward a car against their will', answer: 'Call 911 now', why: 'Someone is in danger right now, so 911 comes first.' },
      { text: 'A man hits a young woman who was knocking on truck doors', answer: 'Call 911 now', why: 'Violence happening now is an emergency for 911.' },
      { text: 'Nightly app ads offering "company" at a named truck stop', answer: 'Call or text the hotline', why: 'No one you can see is in immediate danger, but the pattern is worth giving to trained staff.' },
      { text: 'A diner worker seems scared, never speaks for herself, and her boss keeps her ID', answer: 'Call or text the hotline', why: 'These are known signs of control; hotline staff can assess them.' },
      { text: 'Two drivers argue loudly over a parking spot', answer: 'Not a sign on its own', why: 'An everyday dispute isn\'t a sign of trafficking.' },
      { text: 'A family with children eats at the truck stop late at night', answer: 'Not a sign on its own', why: 'Families travel at night too; nothing here suggests control.' }
    ] } },
    { h: 'Practice: your steps' },
    { exercise: { type: 'order', prompt: 'A driver calls about a possible trafficking situation; no one is in immediate danger. Put your steps in order.', items: ['Make sure the driver is safe in the cab', 'Help them note time, place, people and vehicles', 'Have them call or text the hotline (911 if danger appears)', 'Log the call in your case notes', 'Tell security so the company can support the driver'] } },
    { h: 'Practice: a useful report' },
    { exercise: { type: 'multi', prompt: 'Which details make a trafficking report useful? Select all that apply.', options: [
      { text: 'Exact place and time', correct: true, why: 'Responders need to know where to go and how recent it is.' },
      { text: 'Descriptions of the people', correct: true, why: 'Age, clothing and appearance help responders find the right people.' },
      { text: 'The vehicle and plate, even partial', correct: true, why: 'A plate lets police follow up after everyone has left.' },
      { text: 'The driver\'s guess about the person\'s nationality', correct: false, why: 'Guesses about background aren\'t facts and can mislead responders.' },
      { text: 'A photo taken by walking up to the car', correct: false, why: 'Approaching puts the driver and the victim at risk; describe from a safe place.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'At 01:40 a driver sees a man drag a young woman into a car at the fuel island. What should the driver do?', o: ['Call 911 with the place, car and plate', 'Text the hotline and wait for a reply', 'Follow the car to get the full plate number', 'Call dispatch and let dispatch decide'], a: 0, e: 'Someone is in danger right now, so 911 comes first, with the details. The hotline is for situations without immediate danger, following the car puts the driver at risk, and calling dispatch first loses minutes.' },
    { t: 'scenario', q: 'A driver is about to call the hotline about a teenager knocking on truck doors at 01:40. Which details help most?', o: ['The place, time, descriptions and plate', 'The driver\'s name and employee number', 'How long the driver has worked for you', 'The load the driver is hauling tonight'], a: 0, e: 'Hotline staff and police act on where, when, who and which vehicle. The driver\'s employee details, length of service and load don\'t help anyone find the people involved.' }
  ],
  takeaways: ['Report details: where, when, who and which vehicle.', 'Nobody needs proof to report; trained staff assess it.'],
  tips: ['Give drivers a short "who, where, when, vehicle" note template for reports like this.', 'After a call like this, check in with the driver; it can be upsetting.'],
  mistakes: ['Walking up to people to get a better look or a photo.', 'Asking a possible victim questions in front of others.']
});

/* ===================== Exercise repairs ===================== */

/* M2 L1: yard check findings (terse explanations) */
repairExercise('secadvanced.m2.l1', 'Classify each yard check finding.', { why: {
  'Trailer the system lists here is here': 'The system and the yard agree, so there is nothing to fix or report.',
  'Trailer the system lists at a shop': 'The trailer is safe but the record is wrong, probably a move nobody logged; correct it.',
  'Unknown tractor with no plates': 'An unidentified unit in your yard may be stolen or staged for a theft; security checks it.',
  'Seal number on a loaded trailer': 'A different seal number can mean the trailer was opened and resealed, so treat it as possible tampering.',
  'Loaded trailer listed here is not found': 'A missing loaded trailer may be stolen; run the quick checks and escalate within your time limit.'
} });

/* M2 L1: weekend drop measures (terse explanations, too few wrong options) */
repairExercise('secadvanced.m2.l1', 'A loaded trailer is dropped in an open lot', {
  why: {
    'Kingpin lock': 'It blocks the kingpin, so no tractor can couple to the trailer and pull it away.',
    'Glad-hand lock': 'It blocks the air connections, so a thief can\'t release the trailer\'s brakes to move it.',
    'Doors backed against': 'With the doors against a wall or another trailer, they can\'t be opened to take cargo.',
    'A note on the windshield': 'A note stops nobody, and it tells a thief which trailer matters.',
    'Recorded seal number checked': 'Comparing the seal on Monday with the recorded number shows whether anyone opened the doors.'
  },
  addOptions: [
    { text: 'Parking it in the darkest back corner, out of sight of the road', correct: false, why: 'Out of sight also means out of sight of guards and cameras; thieves prefer unwatched corners.' },
    { text: 'Posting the trailer number and load in the drivers\' group chat so everyone knows', correct: false, why: 'Load details spread widely are exactly what thieves look for; share them only with people who need them.' }
  ]
});

/* M2 L2: details pack (terse explanations, too few wrong options) */
repairExercise('secadvanced.m2.l2', 'Which belong in the details pack for police and insurers?', {
  why: {
    'Who last had it and when': 'It sets the timeline: the last time anyone saw the trailer where it should be.',
    'The driver\'s guess about who took it': 'A guess is speculation, not a fact, and it can point police at an innocent person.'
  },
  addOptions: [
    { text: 'The trailer\'s full maintenance history for the last five years', correct: false, why: 'Old repairs don\'t help anyone find or identify the trailer now; VIN, plate and description do.' },
    { text: 'The last driver\'s home address and family contacts', correct: false, why: 'Private details about the driver aren\'t needed to find the trailer and shouldn\'t be shared.' }
  ]
});

/* M2 L2: where each detail comes from (terse explanations) */
repairExercise('secadvanced.m2.l2', 'Where do you find each detail?', { why: {
  'VIN, make and year': 'The asset or maintenance system holds each unit\'s fixed details, such as VIN, make and year.',
  'Last ping location and time': 'The telematics system records where the unit last reported and when.',
  'Seal number and BOL': 'The seal number is written on the BOL for that load, so it comes from the shipping papers.'
} });

/* M2 L2: the tempting offer (terse explanation) */
repairExercise('secadvanced.m2.l2', 'Tracking shows the stolen trailer in a lot 20 minutes away.', { why: {
  'Let the driver go with a colleague': 'Two people near armed or watching thieves are two people at risk; recovery is for police.'
} });

/* M3 L3: pattern or normal (terse explanation, only 2 categories) */
repairExercise('secadvanced.m3.l3', 'Is each worth noting and reporting, or normal work?', {
  why: {
    'A dispatcher asks you for the ETA': 'Asking about their own load is part of a dispatcher\'s normal job.',
    'Fuel card used for 300 gallons': 'Twice the tank size can\'t go into that truck, so the card was used for something else.',
    'A coworker asks to use your login': 'Sharing a login hides who did what; refuse on the spot, then report the request.',
    'The night shift lead checks yard cameras': 'Watching the yard cameras is part of the night lead\'s job.'
  },
  categories: ['Note and report', 'Refuse now, then report', 'Normal work'],
  answers: { 'A coworker asks to use your login': 'Refuse now, then report' },
  addItems: [
    { text: 'A driver asks you to log a fuel purchase under a different unit "to keep the numbers tidy"', answer: 'Refuse now, then report', why: 'It would make a false record; say no at once and report the request.' },
    { text: 'A yard worker asks which trailer they should move first this shift', answer: 'Normal work', why: 'Asking for their own work instructions is part of a yard worker\'s job.' }
  ]
});

/* M3 L3: what belongs in the written report (terse explanations) */
repairExercise('secadvanced.m3.l3', 'Which belong in your written report?', { why: {
  'Record numbers: PO, case, unit': 'Record numbers let security pull the exact records and check them.',
  'Your opinion of the person\'s character': 'An opinion of someone\'s character isn\'t a fact, and it can be unfair to them.',
  'What coworkers have said about them': 'Second-hand talk is rumor, not evidence, and it spreads harm to someone who may be innocent.'
} });

/* M4 L2: release or hold (terse explanations, only 2 categories) */
repairExercise('secadvanced.m4.l2', 'The shipper calls you about each driver. Release or hold?', {
  why: {
    'Driver, truck and pickup number all match': 'Carrier, truck, driver and pickup number all match the booking, so the load can go.',
    'Pickup number matches, but the truck': 'A matching number isn\'t enough when the company on the truck is different; confirm with the booked carrier.',
    'Driver says "dispatch changed the truck"': 'An emailed change you didn\'t send is the classic sign of an intercepted booking; hold and call back.'
  },
  categories: ['Release', 'Hold and verify', 'Keep holding and call security'],
  addItems: [
    { text: 'You called the booked carrier on its number on file: it never sent this truck. The driver is still at the dock', answer: 'Keep holding and call security', why: 'The carrier has denied it, so this is a suspected fictitious pickup; security decides on police.' },
    { text: 'The driver refuses to wait for your callback and demands the load right now', answer: 'Keep holding and call security', why: 'Pressure to skip the check is a warning sign; keep the freight and let security handle it.' }
  ]
});

/* M4 L3: red flags (terse explanations, too few wrong options) */
repairExercise('secadvanced.m4.l3', 'Which are warning signs of double brokering or identity theft?', {
  why: {
    'Carrier email uses a free email domain': 'Contact details that differ from the carrier\'s official record suggest someone else is using its name.',
    'Truck at pickup shows a different company name': 'Someone other than the booked carrier is hauling, which is the core of double brokering.',
    'Carrier shares live tracking as agreed': 'Sharing tracking as agreed is what a legitimate carrier does; it is not a warning sign.',
    'Payment request to an unexpected company': 'Asking you to pay a different company is how the money is diverted away from the real hauler.'
  },
  addOptions: [
    { text: 'The dispatcher answers on the phone number listed in FMCSA\'s Company Snapshot', correct: false, why: 'Reaching the carrier on its public record number is the check you want, not a warning sign.' },
    { text: 'The carrier has hauled several loads for you before without problems', correct: false, why: 'A good history isn\'t a warning sign, though you still check any change of contact details.' }
  ]
});

/* M4 L4: dead zone or danger (terse explanation, only 2 categories) */
repairExercise('secadvanced.m4.l4', 'How do you treat each gap?', {
  why: {
    'Loaded electronics trailer and tractor go dark together': 'Several devices going dark at once on a high-value load at night, with a silent driver, is the classic jamming pattern.'
  },
  categories: ['Monitor', 'Check now: call and compare devices', 'Escalate now'],
  addItems: [
    { text: 'Loaded trailer\'s tracker stops at 14:00, but the tractor gateway and ELD still show the truck moving on route', answer: 'Check now: call and compare devices', why: 'One device quiet while the others look normal may be a fault; call the driver and compare before escalating.' },
    { text: 'A loaded truck stops reporting mid-afternoon on a highway with good coverage; no tamper alert', answer: 'Check now: call and compare devices', why: 'Not a known dead zone, so call the driver and check the other devices at once; escalate if it doesn\'t clear.' }
  ]
});

/* M5 L1: seal mismatch at the gate (terse explanation, a third realistic wrong option) */
repairExercise('secadvanced.m5.l1', 'Driver, truck and trailer match the release, but the seal number', {
  why: { 'Hold the trailer, record both numbers': 'The seal is the only sign the load is untouched; find out why it changed before the trailer leaves.' },
  addOptions: [
    { text: 'Let it go, but write the different number in the gate log', correct: false, why: 'Writing it down doesn\'t protect the load; a mismatch has to be checked before release.' }
  ]
});

/* M5 L2: match the control (terse explanations, only 2 categories) */
repairExercise('secadvanced.m5.l2', 'Which control fits each problem?', {
  why: {
    'Batteries stolen from parked trucks': 'Battery box locks stop thieves opening the box and cutting the cables.',
    'Brake parts used don\'t match work orders': 'Counts and sign-out against work orders show where each part went.',
    'Fuel siphoned overnight': 'Locking fuel caps stop a hose going into the tank.',
    'New tires swapped for worn ones': 'Recording tire serial numbers by position shows when a tire was swapped.'
  },
  categories: ['Physical lock', 'Records and counts', 'Lighting, cameras and parking'],
  addItems: [
    { text: 'Catalytic converters cut from trucks parked in an unlit corner', answer: 'Lighting, cameras and parking', why: 'Cutting exhaust parts takes time under the truck, so light, cameras and visible parking deter it.' },
    { text: 'Thieves climb the back fence at night where there is no light', answer: 'Lighting, cameras and parking', why: 'Lighting and a camera on that stretch remove the darkness thieves rely on.' }
  ]
});
