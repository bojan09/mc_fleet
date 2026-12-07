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
  { term: 'After hours', def: 'Evenings, nights, weekends and holidays when the office is closed and a small team covers calls.', simple: 'When the office is closed.', related: ['Morning handoff'] },
  { term: 'Morning handoff', def: 'The written summary of every open case left by the after-hours shift for the day team: status, what it waits for, approvals needed and who picks it up.', simple: 'The night shift\'s list for the day shift.', related: ['After hours'] },
  { term: 'EFS code', def: 'A payment code issued from the company\'s EFS account by someone with approval authority, used to pay a vendor for approved service. Treat it like cash: never write it in notes, chats or emails.', simple: 'A code that pays a vendor. Keep it secret.', related: ['After hours'] },
  { term: 'Stop-now warning', def: 'A dash warning that means the driver should stop safely and not keep driving, such as a red stop-engine lamp, low air pressure or high coolant temperature.', simple: 'A warning that means stop driving.', related: [] }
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
  ['Records', 'Morning handoff block', 'Unit, location, status; what happened; waits for; EFS approval needed; who picks it up; deadlines.']
].map(([deck, front, back]) => ({ deck, front, back, dept: 'afterhours' })));
