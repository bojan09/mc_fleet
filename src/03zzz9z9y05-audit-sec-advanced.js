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
