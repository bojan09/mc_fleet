/* Safety & Compliance Academy: final exams, glossary terms and flashcards.
   Rules cited are U.S. DOT/FMCSA rules checked in December 2026.
   All companies, people, units and numbers are fictional. */
EXAMS.safety = {
  passing: 0.75,
  intro: 'Monday morning. You cover the safety desk for a 60-truck fleet this week. Each step is a real decision from the week. Each step is scored; 75% is required to pass.',
  caseFile: [['Fleet', '60 tractors, property-carrying, interstate'], ['Your role', 'Safety specialist'], ['Units', 'T-214, T-309, T-422, TR-518 (fictional)']],
  steps: [
    { label: 'Monday 07:30', title: 'The expiry list',
      blocks: [{ msg: { kind: 'note', title: 'Report', text: 'Driver 117: medical certificate expired Sunday. Dispatch has him on a 09:00 load.' } }],
      exercise: { type: 'choose', prompt: 'What do you do?', options: [
        { text: 'Pull him from the load until a new certificate is on file', correct: true, why: 'An expired certificate means not medically qualified.' },
        { text: 'Let him run today and book his medical exam for tomorrow', correct: false, why: 'He may not drive a CMV until re-certified.' },
        { text: 'Let him drive if the exam is booked for this week', correct: false, why: 'A booking doesn\'t qualify a driver.' },
        { text: 'Let him run local loads until his exam this week', correct: false, why: 'Medical qualification applies to all CMV driving.' }
      ] } },
    { label: 'Monday 10:00', title: 'Random selection',
      blocks: [{ msg: { kind: 'note', title: 'Selection', text: 'Driver 309 is selected for a random drug test this quarter. He is 20 minutes from the collection site, loaded.' } }],
      exercise: { type: 'choose', prompt: 'How do you handle it?', options: [
        { text: 'Have dispatch route him straight to the site and replan the load', correct: true, why: 'Once notified, the driver goes promptly; the load is replanned around it.' },
        { text: 'Tell him at the end of the week so the load isn\'t delayed', correct: false, why: 'Random tests are unannounced and done promptly after notice.' },
        { text: 'Tell dispatch he was selected for a drug test so they understand', correct: false, why: 'Dispatch needs to know he is unavailable, not why.' },
        { text: 'Pick a different driver who is closer to the site', correct: false, why: 'The random selection must stand.' }
      ] } },
    { label: 'Tuesday', title: 'The annual query',
      blocks: [{ msg: { kind: 'note', title: 'Clearinghouse', text: 'A limited query on driver 422 shows that information exists in the Clearinghouse.' } }],
      exercise: { type: 'choose', prompt: 'What must happen next?', options: [
        { text: 'A full query within 24 hours, or he stops safety-sensitive work', correct: true, why: '382.701: limited query hit → full query within 24 hours.' },
        { text: 'Wait for next year\'s annual query to check again', correct: false, why: 'A record found must be followed up within 24 hours.' },
        { text: 'Dismiss him at once', correct: false, why: 'First find out what the record is with a full query.' },
        { text: 'Ask him what the record says and decide from his explanation', correct: false, why: 'The full query, not the driver\'s account, is the source.' }
      ] } },
    { label: 'Tuesday 15:00', title: 'Hours on the edge',
      blocks: [{ dialog: [['Dispatcher', 'Driver 214 came on at 05:00, waited three hours at the shipper. Can he drive till 21:00 to make the delivery?']] }],
      exercise: { type: 'choose', prompt: 'Your answer:', options: [
        { text: 'No: his 14-hour window closes at 19:00', correct: true, why: 'The window runs from coming on duty; waiting doesn\'t stop it.' },
        { text: 'Yes, because the wait was not driving time', correct: false, why: 'The 14-hour window counts all time after coming on duty.' },
        { text: 'Yes, if he logs the wait as off duty', correct: false, why: 'That would falsify the log.' },
        { text: 'Yes, if he takes a 30-minute break first', correct: false, why: 'Breaks don\'t extend the 14-hour window.' }
      ] } },
    { label: 'Wednesday', title: 'Out of service',
      blocks: [{ msg: { kind: 'note', title: 'Driver', text: 'T-422 got a Level I. Brakes out of service. I\'m 6 miles from our shop. Dispatch says drive it in slowly.' } }],
      exercise: { type: 'choose', prompt: 'What do you tell him?', options: [
        { text: 'Don\'t move it: we\'ll send mobile repair or a tow', correct: true, why: 'An OOS vehicle may not move until the condition is fixed.' },
        { text: 'Drive it in slowly with flashers on', correct: false, why: 'Moving an OOS vehicle is a serious violation.' },
        { text: 'Drive it in once the inspector has left the scene', correct: false, why: 'The order stands whether the inspector is there or not.' },
        { text: 'Wait an hour, then drive it in', correct: false, why: 'Only fixing the condition clears it.' }
      ] } },
    { label: 'Wednesday 16:00', title: 'The paperwork',
      blocks: [{ msg: { kind: 'note', title: 'Maintenance', text: 'T-422 brakes repaired by mobile service at 14:20. Invoice attached.' } }],
      exercise: { type: 'choose', prompt: 'What is left to do with the inspection report?', options: [
        { text: 'Certify the repair on the report within 15 days and keep a copy', correct: true, why: '396.9 gives the carrier 15 days to certify corrections; the report goes back only if the state asks.' },
        { text: 'Nothing more: the repair invoice closes it', correct: false, why: 'The carrier still has to certify the corrections on the report.' },
        { text: 'Challenge the violation through DataQs', correct: false, why: 'DataQs is for errors. This violation was real.' },
        { text: 'File it with the truck records until the annual audit', correct: false, why: 'There is a 15-day deadline.' }
      ] } },
    { label: 'Thursday 23:10', title: 'A crash call',
      blocks: [{ msg: { kind: 'note', title: 'After-hours desk', text: 'T-214 rear-ended at a light. The car was towed. Nobody hurt. Police report number taken.' } }],
      exercise: { type: 'choose', prompt: 'What do you do now?', options: [
        { text: 'Treat it as recordable and decide on testing now', correct: true, why: 'A tow for disabling damage makes it a 390.5 accident; testing depends on the rule\'s criteria and time limits run now.' },
        { text: 'Wait until morning: nobody was hurt', correct: false, why: 'A tow makes it recordable, and testing time limits run from the crash.' },
        { text: 'Record it as not recordable because our driver wasn\'t at fault', correct: false, why: 'Fault doesn\'t decide whether a crash is recordable.' },
        { text: 'Ask the driver to send a statement next week', correct: false, why: 'Facts and decisions are needed tonight.' }
      ] } },
    { label: 'Friday', title: 'A quiet report',
      blocks: [{ msg: { kind: 'note', title: 'Coordinator', text: 'A supervisor has been telling drivers to log shipper waiting time as off duty. I have dates.' } }],
      exercise: { type: 'choose', prompt: 'How do you respond?', options: [
        { text: 'Take the dates, audit the logs, protect her', correct: true, why: 'Reports are protected; facts get checked.' },
        { text: 'Ask the supervisor about it and name who reported him', correct: false, why: 'That risks retaliation, which the STAA prohibits.' },
        { text: 'Wait until drivers complain to you directly', correct: false, why: 'False logs are a serious violation.' },
        { text: 'Edit the logs yourself to fix them', correct: false, why: 'The carrier proposes edits; drivers accept them.' }
      ] } }
  ]
};

GLOSSARY.push(
  { term: 'Driver qualification file', full: 'Driver qualification file (DQ file)', cat: 'Regulatory', def: 'The file a motor carrier keeps for each driver to prove they are qualified: application, driving records, previous employer history, road test or equivalent, medical proof and annual reviews (49 CFR 391.51). Kept while employed and three years after.', simple: 'The folder that proves a driver may drive for you.', related: ['FMCSA'] },
  { term: 'Medical examiner\'s certificate', full: 'Medical examiner\'s certificate (DOT medical card)', cat: 'Regulatory', def: 'Proof that a driver is physically qualified, issued by an examiner on FMCSA\'s National Registry for up to 24 months. Since June 2025, results for CDL holders go electronically to the state driving record.', simple: 'The driver\'s DOT medical card.', related: ['Driver qualification file'] },
  { term: 'Clearinghouse', full: 'FMCSA Drug and Alcohol Clearinghouse', cat: 'Regulatory', def: 'FMCSA\'s Drug and Alcohol Clearinghouse: a database of CDL drivers\' drug and alcohol program violations. Carriers run a full query before hire and at least an annual query. Drivers in "prohibited" status lose CDL privileges until return-to-duty is complete.', simple: 'The national database of drug and alcohol violations.', related: ['DER'] },
  { term: 'DER', full: 'Designated employer representative', cat: 'Regulatory', def: 'Designated employer representative: the person a carrier names to receive drug and alcohol test results, remove drivers from safety-sensitive work and make program decisions.', simple: 'The person who handles drug and alcohol test results.', related: ['Clearinghouse'] },
  { term: 'Recordable accident', full: 'Recordable accident', cat: 'Regulatory', def: 'A crash involving a CMV on a public road that results in a death, an injury treated away from the scene, or disabling damage needing a tow (49 CFR 390.5). Recorded in the accident register for three years.', simple: 'A crash serious enough to go on the carrier\'s record.', related: ['Accident register'] },
  { term: 'Accident register', full: 'Accident register', cat: 'Documentation', def: 'The carrier\'s list of recordable accidents with date, place, driver, injuries and deaths, plus required accident reports, kept for three years after each accident (49 CFR 390.15).', simple: 'The carrier\'s list of reportable crashes.', related: ['Recordable accident'] },
  { term: 'Annual inspection', full: 'Annual inspection (DOT periodic inspection)', cat: 'Regulatory', def: 'The periodic inspection every CMV needs at least every 12 months by a qualified inspector (49 CFR 396.17). The report is kept for 14 months and proof travels with the vehicle.', simple: 'The yearly DOT inspection of each truck and trailer.', related: ['DVIR'] },
  { term: 'Unassigned driving', full: 'Unassigned driving', cat: 'Regulatory', def: 'Driving time an ELD records when no driver is logged in. The carrier must assign it to the right driver or note why it isn\'t driving time.', simple: 'ELD driving that nobody was logged in for.', related: ['ELD'] }
);
Object.assign(GLOSSARY_DEPTS, { 'Driver qualification file': 'C', 'Medical examiner\'s certificate': 'C', 'Clearinghouse': 'C', 'DER': 'C', 'Recordable accident': 'CA', 'Accident register': 'C', 'Annual inspection': 'CM', 'Unassigned driving': 'CO' });

FLASHCARDS.push(...[
  ['Safety', 'DQ file retention', 'While the driver is employed and for three years after (49 CFR 391.51).'],
  ['Safety', 'Medical certificate', 'Up to 24 months from a National Registry examiner; shorter to monitor a condition. Expired = not qualified.'],
  ['Safety', '2026 random testing rates', '50% drugs and 10% alcohol (FMCSA minimum, unchanged since 2020).'],
  ['Safety', 'Clearinghouse queries', 'Full query before hire. At least one query a year (limited is fine). A limited-query hit needs a full query within 24 hours.'],
  ['Safety', 'Recordable crash', 'Death, injury treated away from the scene, or a tow for disabling damage (390.5).'],
  ['Safety', 'Post-accident test limits', 'Alcohol: within 2 hours if possible, stop at 8. Drugs: stop at 32 hours (382.303).'],
  ['Safety', 'Record retention', 'RODS 6 months; DVIRs 3 months; annual inspection 14 months; accident register 3 years.'],
  ['Safety', 'Roadside report', 'Certify corrections within 15 days; return it only if the state asks; keep a copy 12 months (396.9). Dispute real errors through DataQs.']
].map(([deck, front, back]) => ({ deck, front, back, dept: 'safety' })));

EXAMS.safadvanced = {
  passing: 0.75,
  intro: 'A letter arrives: FMCSA will run an offsite investigation of your fleet in three weeks. While you prepare, the normal work keeps coming. Each step is a decision from those weeks. Each step is scored; 75% is required to pass.',
  caseFile: [['Fleet', '85 tractors, property-carrying, interstate; some hazmat loads'], ['Your role', 'Compliance specialist'], ['Notice', 'Offsite investigation: upload records by the date in the letter'], ['Units', 'T-118, T-240, T-377, TR-905 (fictional)']],
  steps: [
    { label: 'Week 1, Monday', title: 'Reading the notice',
      blocks: [{ msg: { kind: 'note', title: 'Letter', text: 'FMCSA lists the records to upload: driver qualification files, hours of service, drug and alcohol program and maintenance files for a sample of drivers and units.' } }],
      exercise: { type: 'choose', prompt: 'What is your first move?', options: [
        { text: 'Tell your manager, then list each record, owner and due date', correct: true, why: 'An investigation is managed: scope, owners, deadlines, and the manager informed.' },
        { text: 'Start fixing the files quietly so nobody is worried yet', correct: false, why: 'Leadership needs to know, and records are never back-filled.' },
        { text: 'Upload everything the company has so nothing is missed', correct: false, why: 'Send what was asked for, organized and checked.' },
        { text: 'Call FMCSA to ask for the investigation to be canceled', correct: false, why: 'The investigation goes ahead; your job is to prepare.' }
      ] } },
    { label: 'Week 1, Tuesday', title: 'A gap in a file',
      blocks: [{ dialog: [['Coordinator', 'Driver 240\'s file is missing his previous employer check from 2024. Should I just print one and date it back then?']] }],
      exercise: { type: 'choose', prompt: 'Your answer:', options: [
        { text: 'No: do the inquiry now, dated today, and note the gap', correct: true, why: 'Back-dating falsifies a record. A dated, honest correction shows control.' },
        { text: 'Yes, as long as the information on it is true', correct: false, why: 'A back-dated document is a false record.' },
        { text: 'Remove his file from the sample', correct: false, why: 'Hiding records from an investigation makes it far worse.' },
        { text: 'Leave it; one gap in one file is unlikely to be noticed', correct: false, why: 'Known gaps are corrected, honestly and on the record.' }
      ] } },
    { label: 'Week 1, Thursday', title: 'A crash on the interstate',
      blocks: [{ msg: { kind: 'note', title: 'Driver call', text: 'T-118 rear-ended a car in slow traffic. Nobody hurt. The car was towed away. Police cited our driver for following too closely. It happened 40 minutes ago.' } }],
      exercise: { type: 'choose', prompt: 'What testing decision do you make?', options: [
        { text: 'Drug and alcohol tests: tow-away plus citation', correct: true, why: 'A disabling tow plus a citation to our driver requires both tests.' },
        { text: 'No test, because nobody was injured', correct: false, why: 'A tow-away plus a citation also requires testing.' },
        { text: 'An alcohol test today and a drug test next week', correct: false, why: 'Drug tests stop at 32 hours.' },
        { text: 'Test when the police request it', correct: false, why: 'The duty is the carrier\'s, under 382.303.' }
      ] } },
    { label: 'Week 2, Monday', title: 'The random numbers',
      blocks: [{ msg: { kind: 'note', title: 'Consortium report', text: 'Average pool this year: 80 drivers. Drug tests done so far: 22. It is the last quarter.' } }],
      exercise: { type: 'choose', prompt: 'What do you check?', options: [
        { text: 'About 40 drug tests are due; push to finish them now', correct: true, why: '2026 minimum: 50% drugs, 10% alcohol of the average pool.' },
        { text: 'Nothing; 22 tests are enough for a fleet this size', correct: false, why: '22 is well short of 50% of 80.' },
        { text: 'Test the next 18 drivers who come to the yard', correct: false, why: 'Tests must stay random, not picked by convenience.' },
        { text: 'Lower the pool count to 44 drivers', correct: false, why: 'The pool lists every covered driver.' }
      ] } },
    { label: 'Week 2, Wednesday', title: 'A supervisor\'s concern',
      blocks: [{ dialog: [['Terminal supervisor', 'Driver 377 just came in. Slurred speech, smelled of alcohol. I trained for reasonable suspicion last year. What now?']] }],
      exercise: { type: 'choose', prompt: 'What do you tell them?', options: [
        { text: 'Keep him off duty, test now, and write up what you saw', correct: true, why: 'A trained supervisor\'s observations support the test; they are documented and signed.' },
        { text: 'Send him home to sleep it off and decide tomorrow', correct: false, why: 'The alcohol test window is closing.' },
        { text: 'Ask another driver to check him first', correct: false, why: 'Trained supervisors make the call.' },
        { text: 'Let him drive a short local run if he says he\'s fine', correct: false, why: 'He stays off safety-sensitive work.' }
      ] } },
    { label: 'Week 2, Friday', title: 'An inspection that\'s wrong',
      blocks: [{ msg: { kind: 'note', title: 'Profile', text: 'Our SMS profile shows a brake violation on TR-905 from a date the trailer was in our shop. The report lists a different VIN.' } }],
      exercise: { type: 'choose', prompt: 'How do you handle it?', options: [
        { text: 'File DataQs with the shop record and VIN mismatch', correct: true, why: 'DataQs is the route for wrong data; evidence makes it work.' },
        { text: 'Mention it to the investigator and hope they ignore it', correct: false, why: 'Data errors are corrected through DataQs.' },
        { text: 'File DataQs saying the violation is unfair, without documents', correct: false, why: 'Requests without evidence are usually denied.' },
        { text: 'Ignore it; the profile updates itself', correct: false, why: 'Wrong data stays until someone challenges it.' }
      ] } },
    { label: 'Week 3, Tuesday', title: 'Hazmat records',
      blocks: [{ msg: { kind: 'note', title: 'File check', text: 'Two drivers who haul hazmat loads were trained in 2022. Another left the company 2 months ago.' } }],
      exercise: { type: 'choose', prompt: 'What do you do?', options: [
        { text: 'Retrain both before hazmat work; keep the leaver\'s file', correct: true, why: 'Training is every 3 years; records stay 90 days after the employee leaves.' },
        { text: 'Delete the leaver\'s training records', correct: false, why: 'Records stay 90 days after employment ends.' },
        { text: 'Let them keep hauling; hazmat training lasts 5 years', correct: false, why: 'Hazmat training repeats at least every 3 years.' },
        { text: 'Retrain both of them once the investigation is over', correct: false, why: 'They need current training before handling hazmat.' }
      ] } },
    { label: 'Week 3, Thursday', title: 'A driver\'s complaint',
      blocks: [{ dialog: [['Driver 240', 'Dispatch told me I\'d lose my truck if I didn\'t run past my hours last week. I want this on record.']] }],
      exercise: { type: 'choose', prompt: 'How do you respond?', options: [
        { text: 'Record it, escalate it, and protect him from retaliation', correct: true, why: 'This is coercion; he can also complain to FMCSA within 90 days.' },
        { text: 'Ask him to raise it again after the investigation is over', correct: false, why: 'A coercion report is handled now.' },
        { text: 'Tell dispatch who complained so they can explain', correct: false, why: 'That invites retaliation.' },
        { text: 'Tell him threats like that are part of the job', correct: false, why: 'Coercion breaks 390.6.' }
      ] } }
  ]
};

GLOSSARY.push(
  { term: 'Reasonable suspicion test', full: 'Reasonable suspicion test', cat: 'Regulatory', def: 'A drug or alcohol test ordered when a trained supervisor sees specific, current signs of use in a driver\'s appearance, behavior, speech or smell (49 CFR 382.307). The observations are written down and signed.', simple: 'A test ordered because a trained supervisor saw signs of use.', related: ['DER', 'Clearinghouse'] },
  { term: 'SAP', full: 'Substance abuse professional', cat: 'Regulatory', def: 'Substance abuse professional: the qualified person who evaluates a driver after a drug or alcohol violation, recommends education or treatment, and sets the follow-up testing plan.', simple: 'The specialist a driver sees after a violation.', related: ['Return-to-duty process', 'Clearinghouse'] },
  { term: 'Return-to-duty process', full: 'Return-to-duty process', cat: 'Regulatory', def: 'The steps after a drug or alcohol violation: SAP evaluation, education or treatment, a follow-up SAP evaluation, a negative return-to-duty test, then at least 6 follow-up tests in the first 12 months (up to 5 years).', simple: 'The path back to driving after a violation.', related: ['SAP'] },
  { term: 'Safety rating', full: 'Safety rating', cat: 'Regulatory', def: 'FMCSA\'s rating of a carrier after an investigation: Satisfactory, Conditional or Unsatisfactory (49 CFR 385). A carrier can ask for an upgrade after fixing the problems.', simple: 'The grade FMCSA gives a carrier after an investigation.', related: ['CSA'] },
  { term: 'Working load limit', full: 'Working load limit (WLL)', cat: 'Cargo', def: 'The most weight a tiedown or its parts may carry in use. The total working load limit of all tiedowns must be at least half the weight of the cargo (49 CFR 393.106).', simple: 'How much a strap or chain is rated to hold.', related: [] }
);
Object.assign(GLOSSARY_DEPTS, { 'Reasonable suspicion test': 'C', 'SAP': 'C', 'Return-to-duty process': 'C', 'Safety rating': 'C', 'Working load limit': 'CO' });

FLASHCARDS.push(...[
  ['Safety', 'Post-accident test triggers', 'Fatality: always. Injury treated away or disabling tow: only if our driver got a citation (382.303).'],
  ['Safety', 'Reasonable suspicion training', 'Supervisors: at least 60 minutes on drugs and 60 on alcohol. Observations written and signed.'],
  ['Safety', 'Return-to-duty', 'SAP evaluation, treatment, negative RTD test, then at least 6 follow-up tests in 12 months.'],
  ['Safety', 'Interventions', 'Warning letter, offsite investigation, onsite focused or comprehensive investigation.'],
  ['Safety', 'Hazmat training', 'Within 90 days of starting, then at least every 3 years. Records kept 90 days after the employee leaves.'],
  ['Safety', 'Cargo securement', 'Total working load limit at least half the cargo weight (393.106).'],
  ['Safety', 'Driver complaints', 'Coercion: FMCSA within 90 days. Retaliation (STAA): OSHA within 180 days.']
].map(([deck, front, back]) => ({ deck, front, back, dept: 'safety' })));

EXAMS.safexpert = {
  passing: 0.75,
  intro: 'You start as safety lead at a 140-truck fleet. The owner wants a safety plan in 90 days. Each step is a decision from those months. Each step is scored; 75% is required to pass.',
  caseFile: [['Fleet', '140 tractors, 3 terminals, property-carrying, interstate'], ['Your role', 'Safety lead, reporting to the operations director'], ['Data', 'CSA profile, 12-month loss run, camera and ELD events'], ['Units', 'T-512, T-640, TR-733 (fictional)']],
  steps: [
    { label: 'Week 1', title: 'Where to start',
      blocks: [{ msg: { kind: 'note', title: 'Handover', text: 'Last year: 14 HOS form-and-manner violations, 9 expired medical cards found late, 31 speeding events never reviewed.' } }],
      exercise: { type: 'choose', prompt: 'How do you approach these findings?', options: [
        { text: 'Ask which process failed for each, and fix those', correct: true, why: 'Training, roles and monitoring gaps sit behind these symptoms.' },
        { text: 'Write up each driver who is named in the findings', correct: false, why: 'Treats system gaps as individual problems.' },
        { text: 'Send the drivers a reminder about the rules', correct: false, why: 'A weak control that leaves the gaps in place.' },
        { text: 'Wait for FMCSA to point out what to fix first', correct: false, why: 'Leads find and fix problems first.' }
      ] } },
    { label: 'Week 3', title: 'The first dashboard',
      blocks: [{ msg: { kind: 'note', title: 'Data', text: 'Recordable crashes: 9 last year, 11 this year. Miles: 9 million last year, 14 million this year.' } }],
      exercise: { type: 'choose', prompt: 'What do you tell the owner?', options: [
        { text: 'The count rose, but the rate per million miles fell', correct: true, why: '1.0 → about 0.79 per million miles.' },
        { text: 'Safety got worse: crashes went up by two this year', correct: false, why: 'Raw counts ignore the extra miles.' },
        { text: 'The numbers are too small to be worth reporting', correct: false, why: 'Report them, normalized and with context.' },
        { text: 'Safety improved, so no plan is needed now', correct: false, why: 'A lower rate still leaves risks to work on.' }
      ] } },
    { label: 'Week 5', title: 'Setting up the review board',
      blocks: [{ dialog: [['Terminal manager', 'I should chair the crash board. I know my drivers best.']] }],
      exercise: { type: 'choose', prompt: 'Your answer:', options: [
        { text: 'You\'ll give input; a neutral member chairs it', correct: true, why: 'Board members shouldn\'t be directly over the driver.' },
        { text: 'Agreed: knowing the drivers makes it fairer', correct: false, why: 'Closeness undermines neutrality.' },
        { text: 'Agreed, as long as he applies the written standard', correct: false, why: 'The standard matters, and so does who applies it.' },
        { text: 'No board is needed; safety decides alone', correct: false, why: 'A board brings balance and buy-in.' }
      ] } },
    { label: 'Week 7', title: 'Two rear-ends',
      blocks: [{ msg: { kind: 'note', title: 'Board', text: 'Both rear-end crashes this quarter followed pickups that were more than 3 hours late. Both drivers were rushing to make delivery windows.' } }],
      exercise: { type: 'choose', prompt: 'What corrective action is strongest?', options: [
        { text: 'A replan rule for late pickups, checked monthly', correct: true, why: 'Removes the pressure behind the crashes, with a check.' },
        { text: 'A following-distance reminder in the newsletter', correct: false, why: 'Leaves the rush in place.' },
        { text: 'Final warnings for both drivers involved', correct: false, why: 'The cause sits in planning.' },
        { text: 'A defensive driving video for the drivers', correct: false, why: 'Training alone won\'t remove the schedule pressure.' }
      ] } },
    { label: 'Week 8', title: 'A camera event',
      blocks: [{ msg: { kind: 'note', title: 'Event', text: 'T-640: hard braking. The clip shows a car cutting in from the right and braking; our driver stops in time.' } }],
      exercise: { type: 'choose', prompt: 'What do you do with it?', options: [
        { text: 'Recognize the driver for a good avoidance', correct: true, why: 'Context first; good catches deserve recognition.' },
        { text: 'Coach the driver on smoother braking', correct: false, why: 'The hard brake avoided a crash.' },
        { text: 'Count it on his monthly event score', correct: false, why: 'Scores without context are unfair.' },
        { text: 'Share the clip with the other drivers by name', correct: false, why: 'Footage use follows the viewing policy.' }
      ] } },
    { label: 'Week 9', title: 'A covered lens',
      blocks: [{ msg: { kind: 'note', title: 'Device alert', text: 'T-512\'s inward camera was covered with tape for four shifts. The driver says he "just wanted some privacy".' } }],
      exercise: { type: 'choose', prompt: 'How do you respond?', options: [
        { text: 'Apply the policy for defeating a safety device', correct: true, why: 'Deliberately disabling a control is a reckless choice under most response matrices.' },
        { text: 'Console him; it was an honest mistake', correct: false, why: 'Taping a lens is a deliberate act.' },
        { text: 'Ignore it unless an incident happens', correct: false, why: 'Respond to the behavior, not the outcome.' },
        { text: 'Remove the inward cameras to avoid any more conflict', correct: false, why: 'Review the policy if needed, but respond to this case.' }
      ] } },
    { label: 'Week 11', title: 'The mock audit',
      blocks: [{ msg: { kind: 'note', title: 'Results', text: 'Findings: one driver used without a pre-employment drug test result; two logs with missing shipping document numbers; one DQ file missing the annual review note.' } }],
      exercise: { type: 'choose', prompt: 'What do you fix first?', options: [
        { text: 'The driver used without a pre-employment result', correct: true, why: 'An acute violation; take him off safety-sensitive work until fixed.' },
        { text: 'The two logs that are missing document numbers', correct: false, why: 'Form-and-manner issues come after acute gaps.' },
        { text: 'The missing annual review note', correct: false, why: 'Needed, but less serious than the testing gap.' },
        { text: 'Whichever finding is quickest to close out', correct: false, why: 'Rank by seriousness, not speed.' }
      ] } },
    { label: 'Week 13', title: 'The plan to the owner',
      blocks: [{ msg: { kind: 'note', title: 'Loss run', text: 'Rear-end crashes: 4 of 37 claims, 51% of claim cost. Backing: 19 claims, 12% of cost.' } }],
      exercise: { type: 'choose', prompt: 'What do you present?', options: [
        { text: 'Rear-ends first: replan rule, camera pilot, 6-month check', correct: true, why: 'Data, a ranked plan and a way to measure it.' },
        { text: 'Backing first, because it is the most frequent', correct: false, why: 'Frequency alone ignores severity.' },
        { text: 'A promise that premiums will drop at the next renewal', correct: false, why: 'Insurers decide terms; don\'t promise outcomes.' },
        { text: 'A full list of this year\'s incidents, in detail', correct: false, why: 'Leaders need trends, priorities and an ask.' }
      ] } }
  ]
};

GLOSSARY.push(
  { term: 'Safety Management Cycle', full: 'Safety Management Cycle', cat: 'Regulatory', def: 'FMCSA\'s tool for finding the cause behind safety problems, built on six processes: policies and procedures, roles and responsibilities, qualification and hiring, training and communication, monitoring and tracking, and meaningful action.', simple: 'Six processes that show why a safety problem keeps happening.', related: ['CSA'] },
  { term: 'Leading indicator', full: 'Leading indicator', cat: 'Operations', def: 'A measure of activity or behavior that comes before harm, such as coaching done on time or events per 1,000 miles. Compare with lagging indicators, which count harm after it happens.', simple: 'A number that warns before something goes wrong.', related: ['Lagging indicator'] },
  { term: 'Lagging indicator', full: 'Lagging indicator', cat: 'Operations', def: 'A measure of results after the fact, such as crashes, injuries, claims or out-of-service orders. Usually normalized by miles or inspections.', simple: 'A number that counts what already went wrong.', related: ['Leading indicator'] },
  { term: 'Crash review board', full: 'Crash review board', cat: 'Operations', def: 'A carrier\'s internal group that reviews crashes against a written standard, decides internal preventability, and sets coaching and system fixes. Separate from FMCSA\'s CPDP.', simple: 'The company\'s own crash review meeting.', related: ['Recordable accident'] },
  { term: 'Loss run', full: 'Loss run', cat: 'Finance', def: 'An insurer\'s report of a carrier\'s claims history: dates, types, amounts paid and reserved, and open claims. Used in renewals and to find loss patterns.', simple: 'The list of insurance claims a carrier has had.', related: [] },
  { term: 'ELDT', full: 'Entry-level driver training', cat: 'Regulatory', def: 'Entry-level driver training: training required before a first Class A or B CDL and some endorsements, given by a provider on FMCSA\'s Training Provider Registry (49 CFR 380 subpart F, since February 7, 2022).', simple: 'Required training for new CDL drivers.', related: ['FMCSA'] }
);
Object.assign(GLOSSARY_DEPTS, { 'Safety Management Cycle': 'C', 'Leading indicator': 'CO', 'Lagging indicator': 'CO', 'Crash review board': 'C', 'Loss run': 'C', 'ELDT': 'C' });

FLASHCARDS.push(...[
  ['Safety', 'Safety Management Cycle', 'Policies and procedures, roles and responsibilities, qualification and hiring, training and communication, monitoring and tracking, meaningful action.'],
  ['Safety', 'Normalize', 'Crashes per million miles; violations per inspection; events per 1,000 miles.'],
  ['Safety', 'Crash review board', 'Written standard, facts first, neutral members, actions with owners and follow-up. Separate from CPDP.'],
  ['Safety', 'Stronger controls', 'Change the work or equipment first; reminders and posters are weakest.'],
  ['Safety', 'Camera mounting', '393.60(e): up to 8.5 in below the top of the wiper sweep or 7 in above the bottom, outside sight lines.'],
  ['Safety', 'Fair responses', 'Honest error: console and fix the system. At-risk: coach. Reckless: discipline per policy.'],
  ['Safety', 'ELDT', 'Before a first Class A/B CDL, from a Training Provider Registry provider (since Feb 7, 2022).']
].map(([deck, front, back]) => ({ deck, front, back, dept: 'safety' })));
