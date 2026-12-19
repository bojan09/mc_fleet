/* After-Hours Academy: final exams and glossary terms.
   All companies, people, units and numbers are fictional. */
EXAMS.afterhours = {
  passing: 0.75,
  intro: 'Saturday, 22:00. You have the night desk until 06:00. The office is closed until Monday. Take each call, decide what can wait, escalate what can\'t, and leave a clean handoff. Each step is scored; 75% is required to pass.',
  caseFile: [['Shift', 'Sat 22:00 – Sun 06:00'], ['Escalation', 'After-hours team leader, then maintenance team leader'], ['Units', 'T-114, T-205 / TR-702, T-118 (fictional)']],
  steps: [
    { label: 'First call', title: 'A driver on the interstate',
      blocks: [{ dialog: [['Driver', 'It\'s driver 52 in T-114. Lost power going uphill, I\'m stopped. Check-engine light is on.']] }],
      exercise: { type: 'choose', prompt: 'What do you ask first?', options: [
        { text: '"Which trailer are you pulling, and what\'s the load number?"', correct: false, why: 'Details come after safety.' },
        { text: '"Is anyone hurt, and where exactly are you stopped: lane, shoulder or off the road?"', correct: true, why: 'Safety and location first, every call.' },
        { text: '"Can you send me a photo of the dash?"', correct: false, why: 'Useful later. First make sure the driver is safe.' },
        { text: '"Which shop do you want me to call?"', correct: false, why: 'You don\'t know yet whether it is safe or urgent.' }
      ] } },
    { label: 'Scene', title: 'On the shoulder',
      blocks: [{ msg: { kind: 'note', title: 'Driver', text: 'Nobody hurt. I\'m on the right shoulder, I-40 eastbound, mile 142. Hazards are on.' } }],
      exercise: { type: 'choose', prompt: 'What else does the driver need to do now?', options: [
        { text: 'Place warning devices within 10 minutes', correct: true, why: '49 CFR 392.22: hazard flashers at once, warning devices within 10 minutes.' },
        { text: 'Drive to the next exit to be safer', correct: false, why: 'Not before you know it is safe to move.' },
        { text: 'Open the hood and look for the fault', correct: false, why: 'Not your call to ask; safety and location come first.' },
        { text: 'Nothing until road service arrives', correct: false, why: 'Warning devices are required within 10 minutes.' }
      ] } },
    { label: 'Gather', title: 'What the vendor and your leader need',
      exercise: { type: 'multi', prompt: 'Which details do you collect before calling road service? Select all that apply.', options: [
        { text: 'Unit and trailer numbers', correct: true, why: 'Finds the right records.' },
        { text: 'Exact location: road, direction, mile marker', correct: true, why: 'The vendor must find the truck.' },
        { text: 'The problem in the driver\'s words, with warning lamps', correct: true, why: 'So the technician brings the right parts.' },
        { text: 'Loaded or empty, load type and delivery time', correct: true, why: 'Sets the urgency.' },
        { text: 'The driver\'s home address', correct: false, why: 'Personal data doesn\'t belong in the case.' }
      ] } },
    { label: 'Reefer', title: 'A second call',
      blocks: [{ msg: { kind: 'note', title: 'Driver · T-205 / TR-702 · 23:40', text: 'Loaded frozen, set 0°F. Reefer shut down with an alarm. Box 18°F, was 9°F half an hour ago. Fuel 3/4. Delivery Monday 07:00. I\'m parked at a truck stop.' } }],
      exercise: { type: 'choose', prompt: 'Can it wait until Monday?', options: [
        { text: 'Yes: the truck is parked safely.', correct: false, why: 'The truck is safe, but the cargo isn\'t. The box is warming fast.' },
        { text: 'No: get a reefer vendor\'s availability and estimate, then call the after-hours team leader.', correct: true, why: 'Loaded and warming: escalate with a decision-ready request.' },
        { text: 'No: tell the vendor to start work and approve it yourself.', correct: false, why: 'Agents don\'t approve spending.' },
        { text: 'Ask the driver to open the doors and check the freight.', correct: false, why: 'Opening a sealed load is not your decision.' }
      ] } },
    { label: 'Chain', title: 'No answer',
      blocks: [{ msg: { kind: 'note', title: '23:58', text: 'The after-hours team leader doesn\'t answer. Vendor is ready: ETA 80 min, estimate $380.' } }],
      exercise: { type: 'order', prompt: 'Put your next steps in order.', items: [
        'Leave a short voicemail with the unit, the problem and the decision needed',
        'Send the same summary in writing',
        'Wait the time your procedure allows',
        'Call the maintenance team leader',
        'Record each attempt with its time in the case'
      ] } },
    { label: 'Record', title: 'Approved',
      blocks: [{ msg: { kind: 'note', title: '00:14', text: 'The maintenance team leader approves the reefer service and says they will handle payment with an EFS code.' } }],
      exercise: { type: 'choose', prompt: 'Which case note line is correct?', options: [
        { text: 'Approved 00:14 by maintenance team leader, estimate $380, payment arranged by team leader.', correct: true, why: 'Who, when, how much, and no payment code.' },
        { text: 'Approved, EFS code given to tech, see code above.', correct: false, why: 'Never write payment codes in notes.' },
        { text: 'Sorted.', correct: false, why: 'Nobody can act on it.' },
        { text: 'Approved by me because the team leader was asleep.', correct: false, why: 'Agents don\'t approve spending.' }
      ] } },
    { label: 'Wait', title: 'A mirror',
      blocks: [{ msg: { kind: 'note', title: 'Driver · T-118 · 01:30', text: 'Cracked driver mirror glass. Parked at the yard, I\'m off until Monday.' } }],
      exercise: { type: 'classify', prompt: 'Sort the night\'s cases.', categories: ['Escalated tonight', 'Waits for working hours'], items: [
        { text: 'T-205 loaded frozen, reefer down', answer: 'Escalated tonight', why: 'Cargo at risk.' },
        { text: 'T-118 cracked mirror, parked, driver off', answer: 'Waits for working hours', why: 'Safe and nothing lost by waiting.' },
        { text: 'T-114 loss of power on the shoulder, not sure it\'s safe to drive', answer: 'Escalated tonight', why: 'Truck on the roadside and possibly unsafe.' }
      ] } },
    { label: 'Handoff', title: 'Monday morning',
      exercise: { type: 'extract', sourceLabel: 'Your handoff draft', source: 'T-118 | Yard | Cracked driver mirror, reported Sat 01:30 | Waits for: shop opening 08:00 | Needs EFS approval: mirror glass, estimate $140 | Picks it up: day maintenance coordinator',
        fields: [
          { label: 'Estimate that needs EFS approval', accept: ['$140', '140', '140.00', '$140.00'] },
          { label: 'Who picks it up', accept: ['day maintenance coordinator', 'Day maintenance coordinator', 'maintenance coordinator'] }
        ] } }
  ]
};

GLOSSARY.push(
  { term: 'After hours', full: 'After hours', cat: 'Operations', def: 'Evenings, nights, weekends and holidays when the office is closed and a small team covers calls.', simple: 'When the office is closed.', related: ['Morning handoff'] },
  { term: 'Morning handoff', full: 'Morning handoff', cat: 'Operations', def: 'The written summary of every open case left by the after-hours shift for the day team: status, what it waits for, approvals needed and who picks it up.', simple: 'The night shift\'s list for the day shift.', related: ['After hours'] },
  { term: 'EFS code', full: 'EFS payment code', cat: 'Finance', def: 'A payment code issued from the company\'s EFS account by someone with approval authority, used to pay a vendor for approved service. Treat it like cash: never write it in notes, chats or emails.', simple: 'A code that pays a vendor. Keep it secret.', related: ['After hours'] },
  { term: 'Stop-now warning', full: 'Stop-now warning', cat: 'Diagnostics', def: 'A dash warning that means the driver should stop safely and not keep driving, such as a red stop-engine lamp, low air pressure or high coolant temperature.', simple: 'A warning that means stop driving.', related: [] }
);
Object.assign(GLOSSARY_DEPTS, { 'After hours': 'A', 'Morning handoff': 'A', 'EFS code': 'AM', 'Stop-now warning': 'AM' });

/* ---------- Scenarios ---------- */
SCENARIOS.push(
  { id: 'ah-shop-estimate', dept: 'afterhours', title: 'The shop wants a yes tonight', cat: 'After-Hours', level: 'Beginner', from: 'Shop · night service desk', message: 'We can replace the air dryer on your T-131 tonight, $610. Need your OK now or the tech goes home at 23:00.', ctx: ['Friday 22:15', 'T-131 parked in the shop lot', 'Driver off duty until 07:00', 'Next load Monday 10:00'],
    options: [
      { text: 'Thanks. The truck is parked and its next load is Monday, so this can wait for working hours. Please email the written estimate and we\'ll approve it Monday morning.', grade: 'best', fb: 'Parked, driver off, next trip Monday: nothing is lost by waiting. The estimate goes in the handoff for EFS approval in working hours.' },
      { text: 'OK, go ahead.', grade: 'poor', fb: 'Agents don\'t approve spending, and this didn\'t need to be done tonight.' },
      { text: 'Let me wake the after-hours team leader for a decision.', grade: 'ok', fb: 'Escalating is never wrong when unsure, but here the facts show it can wait. Save the leader\'s night for what can\'t.' },
      { text: 'Do it, and bill it to the account.', grade: 'poor', fb: 'Approving work and payment is outside the agent\'s authority.' }
    ] },
  { id: 'ah-push-on', dept: 'afterhours', title: 'A tired driver offers to push on', cat: 'After-Hours', level: 'Beginner', from: 'Driver · T-209', message: 'Shop\'s done at 04:20. My 14 is up at 05:00 but I can make the 07:00 delivery if I don\'t stop. Want me to?', ctx: ['Delivery 07:00, 140 miles', 'Driver came on duty 15:00'],
    options: [
      { text: 'No, thank you. Rest after the repair. I\'ll tell dispatch now so they can move the delivery or send a relay.', grade: 'best', fb: 'The plan doesn\'t fit the hours. Never ask or allow a driver to break the rules (49 CFR 390.6); escalate so the delivery is handled.' },
      { text: 'If you feel OK, go for it.', grade: 'poor', fb: 'Driving after the 14-hour window is a violation, and encouraging it is coercion.' },
      { text: 'Drive as far as you legally can, then stop.', grade: 'ok', fb: 'Legal, but it leaves a loaded truck short of the delivery without telling dispatch. Tell dispatch now.' },
      { text: 'Log some of the waiting as off duty so the hours work.', grade: 'poor', fb: 'Falsifying logs is illegal. Log questions go to safety or compliance.' }
    ] }
);

/* ---------- Flashcards ---------- */
FLASHCARDS.push(...[
  ['The night desk', 'The agent\'s job', 'Gather complete information and get it to the people who decide. The agent doesn\'t approve spending.'],
  ['The night desk', 'Can it wait?', 'Ask: what happens if nobody acts until working hours?'],
  ['The night desk', 'After-hours approval chain', 'After-hours team leader; if unreachable, the maintenance team leader. They may approve with an EFS code.'],
  ['The night desk', 'Working hours vs after hours', 'Working hours: approve and pay through EFS as usual. After hours: most service waits for the next working day.'],
  ['The night desk', 'EFS codes', 'Like cash. Never in notes, chats or emails. Record who approved, when and how much.'],
  ['Safety at night', 'First two questions', 'Is anyone hurt? Where exactly is the truck, and is it safe there?'],
  ['Safety at night', 'Stopped on lane or shoulder', 'Hazard flashers at once, warning devices within 10 minutes (49 CFR 392.22).'],
  ['Safety at night', 'Stop-now warnings', 'Red stop-engine, low air, high coolant temperature: stop safely, don\'t keep driving.'],
  ['Safety at night', 'Hours of Service basics', '11 h driving after 10 h off; no driving after the 14th hour on duty; 30-min break after 8 h driving.'],
  ['Records', 'Morning handoff block', 'Unit, location, status; what happened; waits for; EFS approval needed; who picks it up; deadlines.'],
  ['Records', 'A good case note answers', 'What happened, what was done, what was decided and by whom, what is still open, when the next step is due.'],
  ['Records', 'Facts, not guesses', 'Write the driver\'s words in quotes and readings with times. Label any judgment: "Agent\'s note: …"'],
  ['Records', 'Never in a note', 'EFS or payment codes, passwords, a driver\'s personal phone, home address or license number.'],
  ['Records', 'Handoff order', 'Most urgent first: deadlines before 10:00, loads at risk, stranded drivers. Close with cases closed overnight.'],
  ['Safety at night', 'Crash call order', 'Anyone hurt and 911 called? Flashers and warning devices? Then team leader and safety at once, not in the handoff.'],
  ['Safety at night', 'Loaded reefer at night', 'Shut down, off set point or drifting toward the BOL limit: usually can\'t wait. Ask fuel level and mode first; doors stay shut.'],
  ['The night desk', 'Callback rule', 'Call back on the number in the driver or vendor file, never on a number the caller gives.'],
  ['The night desk', 'Never at night', 'Changes to a phone number, email or payment details: escalate to the owner in working hours.'],
  ['The night desk', 'Tow requests', 'Agents don\'t authorize tows. Give the team leader why, company, estimate, destination and the plan for the load.']
].map(([deck, front, back]) => ({ deck, front, back, dept: 'afterhours' })));

/* ---------- After-Hours Advanced final: The Storm Night ---------- */
EXAMS.afhadvanced = {
  passing: 0.75,
  intro: 'Tuesday, 21:00. A winter storm crosses two of your main lanes tonight. You have the night desk until 06:00 with the after-hours team leader on call. Keep drivers safe, keep the running board honest and leave a clean handoff. Each step is scored; 75% is required to pass.',
  caseFile: [['Shift', 'Tue 21:00 – Wed 06:00'], ['Weather', 'Snow and ice on I-80 and I-90 after 23:00'], ['Escalation', 'After-hours team leader, then maintenance team leader'], ['Units', 'T-310, T-322 / TR-815, T-338, TR-840 (fictional)']],
  steps: [
    { label: 'Weather', title: 'The driver wants to stop',
      blocks: [{ dialog: [['Driver', 'Driver 18, T-310. I-80 is glazed, trucks are sliding. There\'s a truck stop at the next exit. I want to park until it\'s plowed, but my load is due 08:00.']] }],
      exercise: { type: 'choose', prompt: 'What do you say?', options: [
        { text: '"Good call. Park safely, and I\'ll tell dispatch about the delivery now."', correct: true, why: 'In hazardous conditions the driver decides to stop (49 CFR 392.14). You handle the delivery side.' },
        { text: '"Try to make the next 40 miles first, the customer is strict."', correct: false, why: 'Pressuring a driver to keep going in unsafe conditions is coercion (49 CFR 390.6).' },
        { text: '"Slow down and keep going; you have hours left."', correct: false, why: 'Hours are not the question. Safety is, and the driver has made the call.' },
        { text: '"Ask your team leader in the morning."', correct: false, why: 'The driver needs an answer now, and the delivery needs action tonight.' }
      ] } },
    { label: 'Board', title: 'Three open cases',
      blocks: [{ msg: { kind: 'note', title: 'Running board · 23:50', text: '1 T-310 parked for weather, dispatch told 23:20\n2 T-322 / TR-815 loaded frozen, reefer alarm, box 6°F vs 0°F\n3 T-338 truck stopped in the right lane after a crash, driver on the phone' } }],
      exercise: { type: 'choose', prompt: 'Which case gets your attention first?', options: [
        { text: 'T-338: a truck stopped in a live lane after a crash', correct: true, why: 'People at risk come first, every time.' },
        { text: 'T-322: the frozen load is worth the most', correct: false, why: 'Cargo matters, but not ahead of people in a live lane.' },
        { text: 'T-310: it was the first call', correct: false, why: 'Order of arrival doesn\'t set priority. Risk does.' },
        { text: 'Whichever driver calls back first', correct: false, why: 'Triage by risk, not by who is loudest.' }
      ] } },
    { label: 'Crash', title: 'The first hour',
      blocks: [{ msg: { kind: 'note', title: 'Driver · T-338 · 23:52', text: 'Slid into a pickup. The other driver says his neck hurts. I\'m OK. Truck is half in the right lane. Hazards on.' } }],
      exercise: { type: 'order', prompt: 'Put the first actions in order.', items: [
        'Make sure 911 is called for the injured person and police',
        'Driver stays safe, away from traffic; warning devices out when safe',
        'Tell safety at once',
        'Tell the after-hours team leader and dispatch',
        'Record the facts in the case note'
      ] } },
    { label: 'Crash', title: 'What the driver says',
      exercise: { type: 'classify', prompt: 'What should you tell the driver to do, and not to do?', categories: ['Do', 'Don\'t'], items: [
        { text: 'Cooperate with police', answer: 'Do', why: 'Always.' },
        { text: 'Apologize and say it was his fault', answer: 'Don\'t', why: 'Never admit fault or argue blame at the scene.' },
        { text: 'Take photos when it is safe', answer: 'Do', why: 'Evidence helps safety and claims.' },
        { text: 'Post about it to warn other drivers', answer: 'Don\'t', why: 'No social media about crashes.' },
        { text: 'Move the truck before police allow it', answer: 'Don\'t', why: 'Stay until police allow it.' }
      ] } },
    { label: 'Tow', title: 'The tow call',
      blocks: [{ dialog: [['Caller', 'Hi, we\'ve got your T-338 on the hook. We need $2,400 by card now or the truck goes to our yard and storage starts tonight.']] }],
      exercise: { type: 'choose', prompt: 'What do you do?', options: [
        { text: 'Pay now to avoid storage fees', correct: false, why: 'Agents don\'t approve spending, and the caller isn\'t verified.' },
        { text: 'Verify through the police agency or a number you looked up, then take the request to the team leader', correct: true, why: 'Unverified tow calls can be scams. Verified requests go to the leader with the facts.' },
        { text: 'Give the caller the EFS code from the case notes', correct: false, why: 'Codes are never shared this way, and agents don\'t issue them.' },
        { text: 'Hang up and ignore further calls', correct: false, why: 'It may be real. Verify it.' }
      ] } },
    { label: 'Reefer', title: 'Vendor brief',
      exercise: { type: 'multi', prompt: 'The team leader approved a reefer call-out for TR-815. What goes in the vendor brief? Select all that apply.', options: [
        { text: 'Trailer number, reefer alarm and the set-point vs box temperature', correct: true, why: 'So the tech brings the right parts.' },
        { text: 'Exact location and how to reach the driver', correct: true, why: 'The tech must find the trailer.' },
        { text: 'The load\'s value and the customer\'s name', correct: false, why: 'Vendors don\'t need load details. Share only what the job needs.' },
        { text: 'The approved amount and that changes need a new approval', correct: true, why: 'Keeps cost under control.' }
      ] } },
    { label: 'Stranded', title: 'Stuck overnight',
      blocks: [{ msg: { kind: 'note', title: 'Driver · T-310 · 02:30', text: 'Interstate is now closed ahead. Truck stop is full, I\'m on the ramp shoulder. Heater is fine. Food is running low.' } }],
      exercise: { type: 'choose', prompt: 'What do you bring to the team leader?', options: [
        { text: '"Driver 18 is stuck."', correct: false, why: 'A problem without options slows the decision.' },
        { text: 'The situation plus options: nearest safe parking, hotels and cost, and whether the driver can reach them legally and safely', correct: true, why: 'Options, not just problems. The leader decides fast.' },
        { text: 'Nothing: the driver is warm', correct: false, why: 'A ramp shoulder in a closure isn\'t a safe place to stay. Act.' },
        { text: 'Tell the driver to drive around the closure', correct: false, why: 'Closures are not to be bypassed, and the driver decides on safety.' }
      ] } },
    { label: 'Security', title: 'A yard request',
      blocks: [{ dialog: [['Caller', 'Hey, I\'m with the plow contractor at your Lakeside yard. Dispatch said you\'d give me the gate code so I can clear the lot.']] }],
      exercise: { type: 'choose', prompt: 'What do you do?', options: [
        { text: 'Give the code: the lot needs clearing', correct: false, why: 'Never share access details with an unverified caller.' },
        { text: 'Say you can\'t share it, offer to check through a known contact, and record the call', correct: true, why: 'Verify first, through a number you looked up. Note the request for security.' },
        { text: 'Ask the caller for their company\'s number and call it back', correct: false, why: 'A number the caller gives you proves nothing.' },
        { text: 'Hang up without a note', correct: false, why: 'Suspicious requests are recorded for security.' }
      ] } },
    { label: 'Handoff', title: 'Morning',
      exercise: { type: 'multi', prompt: 'What belongs in the 06:00 handoff? Select all that apply.', options: [
        { text: 'T-338 crash: injury reported, safety told at 23:58, tow verified with police, truck location', correct: true, why: 'Open and serious: the day team needs every fact.' },
        { text: 'TR-815: approved amount, who approved, repair result and the box temperature now', correct: true, why: 'Lets the day team reconcile and check the load.' },
        { text: 'T-310: parked for closure, delivery moved by dispatch, driver\'s hours', correct: true, why: 'Shows what is still open.' },
        { text: 'Gate code request logged for security', correct: true, why: 'Security follows up in working hours.' },
        { text: 'Your opinion of the T-338 driver\'s skill', correct: false, why: 'Facts only. Opinions don\'t belong in the handoff.' }
      ] } }
  ]
};

/* ---------- After-Hours Expert final: The Monday Review ---------- */
EXAMS.afhexpert = {
  passing: 0.75,
  intro: 'Monday, 09:00. You lead the after-hours team. The weekend had a lost frozen load, an overpaid tow and an on-call number that didn\'t work. Review the weekend, make the right decisions and leave the operation stronger. Each step is scored; 75% is required to pass.',
  caseFile: [['Period', 'Fri 18:00 – Mon 06:00'], ['Role', 'After-hours team leader'], ['Units', 'T-402 / TR-910, T-415, T-421 (fictional)']],
  steps: [
    { label: 'Decision', title: 'Saturday 01:30',
      blocks: [{ msg: { kind: 'note', title: 'Agent request · 01:30', text: 'T-402 / TR-910 loaded frozen, tractor won\'t start at a truck stop. Box holding at 0°F, reefer has its own fuel at 1/2. Mobile repair $1,450, ETA 3 h. Spare tractor 35 miles away, relay driver available 03:00. Delivery Sat 10:00.' } }],
      exercise: { type: 'choose', prompt: 'What do you decide?', options: [
        { text: 'Approve the $1,450 repair: fastest to say yes', correct: false, why: 'Uncertain fix, higher night rate, and a better option exists.' },
        { text: 'Swap: relay driver with the spare tractor keeps the delivery; repair T-402 in working hours', correct: true, why: 'Keeps the load moving and the repair at a better rate. Record both options with numbers.' },
        { text: 'Wait until Monday: the box is holding', correct: false, why: 'A Saturday delivery would be missed and the reefer fuel won\'t last.' },
        { text: 'Tow the loaded trailer to the shop', correct: false, why: 'The trailer isn\'t the problem.' }
      ] } },
    { label: 'Record', title: 'Writing the decision down',
      exercise: { type: 'choose', prompt: 'Which case note is best?', options: [
        { text: '"Handled T-402."', correct: false, why: 'No options, numbers or reasons.' },
        { text: '"Swap approved 01:42 by AH team leader: repair $1,450 / 3 h uncertain vs spare tractor + relay 03:00 keeps 10:00 delivery. T-402 repair to handoff."', correct: true, why: 'Decision, options, numbers and time: defensible and reviewable.' },
        { text: '"Swap approved, code 48213-77 given to relay driver."', correct: false, why: 'Never write the code in a note. And the relay driver doesn\'t need a payment code.' },
        { text: '"Agent asked again and again so I approved the swap."', correct: false, why: 'Record facts and reasons, not frustration.' }
      ] } },
    { label: 'Codes', title: 'The overpaid tow',
      blocks: [{ msg: { kind: 'note', title: 'Reconciliation · Mon 08:30', text: 'T-415 tow: estimate $850, code issued for $850 Sat 03:10. Invoice $1,320. Note says "vendor texted, needed more, OK". No revised estimate on file.' } }],
      exercise: { type: 'multi', prompt: 'What went wrong, and what controls fix it? Select all that apply.', options: [
        { text: 'The amount was raised by text without verifying the vendor through a known number', correct: true, why: 'Changes need verification.' },
        { text: 'No revised written estimate before the higher amount', correct: true, why: 'Codes only for written, approved amounts.' },
        { text: 'The reconciliation should be checked by someone other than the issuer', correct: true, why: 'Separation of duties.' },
        { text: 'The fix is to stop doing night tows', correct: false, why: 'Tows are sometimes necessary. Fix the controls.' }
      ] } },
    { label: 'Coverage', title: 'The number that didn\'t work',
      blocks: [{ msg: { kind: 'note', title: 'Case note · Sun 02:15', text: 'Called maintenance team leader backup at the listed number: "not in service". Waited 20 min. Escalated to operations manager at 02:40.' } }],
      exercise: { type: 'choose', prompt: 'What is the strongest fix?', options: [
        { text: 'Remind the backup leader to update their number', correct: false, why: 'Person-level, and it doesn\'t catch the next change.' },
        { text: 'Test on-call numbers before every weekend and holiday, and keep a change log for the list', correct: true, why: 'A tested list prevents the gap for everyone.' },
        { text: 'Tell agents to skip the backup in future', correct: false, why: 'Removes a layer of the chain instead of fixing it.' },
        { text: 'Nothing: the agent escalated in the end', correct: false, why: 'Twenty-five minutes lost is a finding worth fixing.' }
      ] } },
    { label: 'Review', title: 'The lost load',
      blocks: [{ msg: { kind: 'note', title: 'Facts', text: 'T-421 frozen load rejected Monday. Saturday 23:00 the reefer alarmed, box 12°F vs 0°F. The agent put it in the handoff. Procedure says "reefer faults: handoff unless the driver reports smoke or fire".' } }],
      exercise: { type: 'classify', prompt: 'Weak or strong action?', categories: ['Weak (person-level)', 'Strong (system-level)'], items: [
        { text: 'Formal warning for the agent', answer: 'Weak (person-level)', why: 'The agent followed the procedure. The procedure was wrong.' },
        { text: 'Rewrite the reefer procedure: loaded and not holding temperature means escalate', answer: 'Strong (system-level)', why: 'Fixes the cause for every agent.' },
        { text: 'Add the case to agent training, owner and date set', answer: 'Strong (system-level)', why: 'Spreads the lesson with accountability.' },
        { text: 'Email everyone to "be careful with reefers"', answer: 'Weak (person-level)', why: 'Reminders fade.' }
      ] } },
    { label: 'Procedure', title: 'Rewrite',
      exercise: { type: 'multi', prompt: 'What does the new one-page reefer procedure need? Select all that apply.', options: [
        { text: 'Safety questions first', correct: true, why: 'Every procedure starts with safety.' },
        { text: 'The reefer facts to collect: set-point, box temperature, trend, alarm, fuel, delivery time', correct: true, why: 'Decision-ready information.' },
        { text: 'Clear rule: loaded and not holding goes to the team leader; empty goes to the handoff', correct: true, why: 'Explicit authority and threshold.' },
        { text: 'The full history of the reefer vendor contract', correct: false, why: 'Not needed at 03:00.' }
      ] } },
    { label: 'Measures', title: 'What to track',
      blocks: [{ msg: { kind: 'note', title: 'Proposal from finance', text: 'Target: fewer than 4 escalations per night. Fewer calls to leaders saves money.' } }],
      exercise: { type: 'choose', prompt: 'How do you respond?', options: [
        { text: 'Accept it: escalations cost money', correct: false, why: 'Agents would escalate less, even when they should. The T-421 loss shows the cost.' },
        { text: 'Decline the target; track escalation quality in reviews, callbacks kept and after-hours spend judged avoidable', correct: true, why: 'Reward good judgment, not low numbers.' },
        { text: 'Accept it but don\'t tell agents', correct: false, why: 'Hidden targets still shape decisions and erode trust.' },
        { text: 'Set the target at 6 instead', correct: false, why: 'Same incentive problem, different number.' }
      ] } },
    { label: 'Follow-up', title: 'Closing the review',
      exercise: { type: 'choose', prompt: 'How do you make sure the actions work?', options: [
        { text: 'Trust that people read the review', correct: false, why: 'Actions without follow-up rarely happen.' },
        { text: 'Each action has an owner and a date; check the next reefer cases and the weekend tests in a month', correct: true, why: 'Owners, dates and a check that the change worked.' },
        { text: 'Repeat the review next year', correct: false, why: 'Too late to know if anything changed.' },
        { text: 'Ask the agents if they feel better', correct: false, why: 'Useful feedback, but not proof the fix works.' }
      ] } }
  ]
};
