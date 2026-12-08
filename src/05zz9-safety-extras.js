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
        { text: 'Keep him off CMV work until a new certificate is on record; tell dispatch to replan', correct: true, why: 'An expired certificate means not medically qualified.' },
        { text: 'Let him run today and book the exam for tomorrow', correct: false, why: 'He may not drive a CMV until re-certified.' },
        { text: 'Let him drive if the exam is booked for this week', correct: false, why: 'A booking doesn\'t qualify a driver.' },
        { text: 'Let him run local loads only until the exam', correct: false, why: 'Medical qualification applies to all CMV driving.' }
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
        { text: 'A full query within 24 hours with his consent, or he comes off safety-sensitive work', correct: true, why: '382.701: limited query hit → full query within 24 hours.' },
        { text: 'Nothing until next year\'s annual query', correct: false, why: 'A record found must be followed up within 24 hours.' },
        { text: 'Dismiss him at once', correct: false, why: 'First find out what the record is with a full query.' },
        { text: 'Ask him what the record is and decide from his answer', correct: false, why: 'The full query, not the driver\'s account, is the source.' }
      ] } },
    { label: 'Tuesday 15:00', title: 'Hours on the edge',
      blocks: [{ dialog: [['Dispatcher', 'Driver 214 came on at 05:00, waited three hours at the shipper. Can he drive till 21:00 to make the delivery?']] }],
      exercise: { type: 'choose', prompt: 'Your answer:', options: [
        { text: 'No: his 14-hour window ends at 19:00; let\'s move the delivery', correct: true, why: 'The window runs from coming on duty; waiting doesn\'t stop it.' },
        { text: 'Yes, because the wait was not driving time', correct: false, why: 'The 14-hour window counts all time after coming on duty.' },
        { text: 'Yes, if he logs the wait as off duty', correct: false, why: 'That would falsify the log.' },
        { text: 'Yes, if he takes a 30-minute break first', correct: false, why: 'Breaks don\'t extend the 14-hour window.' }
      ] } },
    { label: 'Wednesday', title: 'Out of service',
      blocks: [{ msg: { kind: 'note', title: 'Driver', text: 'T-422 got a Level I. Brakes out of service. I\'m 6 miles from our shop. Dispatch says drive it in slowly.' } }],
      exercise: { type: 'choose', prompt: 'What do you tell him?', options: [
        { text: 'Don\'t move it: we\'ll send mobile repair or a tow', correct: true, why: 'An OOS vehicle may not move until the condition is fixed.' },
        { text: 'Drive it in slowly with flashers on', correct: false, why: 'Moving an OOS vehicle is a serious violation.' },
        { text: 'Drive it in if the inspector has left', correct: false, why: 'The order stands whether the inspector is there or not.' },
        { text: 'Wait an hour, then drive it in', correct: false, why: 'Only fixing the condition clears it.' }
      ] } },
    { label: 'Wednesday 16:00', title: 'The paperwork',
      blocks: [{ msg: { kind: 'note', title: 'Maintenance', text: 'T-422 brakes repaired by mobile service at 14:20. Invoice attached.' } }],
      exercise: { type: 'choose', prompt: 'What is left to do with the inspection report?', options: [
        { text: 'Certify the correction and return it as directed within 15 days', correct: true, why: '49 CFR 396.9.' },
        { text: 'Nothing: the repair closes it', correct: false, why: 'The carrier must certify and return the report.' },
        { text: 'Challenge it in DataQs', correct: false, why: 'DataQs is for errors. This violation was real.' },
        { text: 'File it until the annual audit', correct: false, why: 'There is a 15-day deadline.' }
      ] } },
    { label: 'Thursday 23:10', title: 'A crash call',
      blocks: [{ msg: { kind: 'note', title: 'After-hours desk', text: 'T-214 rear-ended at a light. The car was towed. Nobody hurt. Police report number taken.' } }],
      exercise: { type: 'choose', prompt: 'What do you do now?', options: [
        { text: 'Treat it as recordable, enter it in the register, and decide on testing now', correct: true, why: 'A tow for disabling damage makes it a 390.5 accident; testing depends on the rule\'s criteria and time limits run now.' },
        { text: 'Wait until morning: nobody was hurt', correct: false, why: 'A tow makes it recordable, and testing time limits run from the crash.' },
        { text: 'Record it as not recordable because our driver wasn\'t at fault', correct: false, why: 'Fault doesn\'t decide whether a crash is recordable.' },
        { text: 'Ask the driver to send a statement next week', correct: false, why: 'Facts and decisions are needed tonight.' }
      ] } },
    { label: 'Friday', title: 'A quiet report',
      blocks: [{ msg: { kind: 'note', title: 'Coordinator', text: 'A supervisor has been telling drivers to log shipper waiting time as off duty. I have dates.' } }],
      exercise: { type: 'choose', prompt: 'How do you respond?', options: [
        { text: 'Thank her, take the dates, audit the logs and protect her from retaliation', correct: true, why: 'Reports are protected; facts get checked.' },
        { text: 'Tell the supervisor who reported him', correct: false, why: 'That risks retaliation, which the STAA prohibits.' },
        { text: 'Ignore it unless drivers complain', correct: false, why: 'False logs are a serious violation.' },
        { text: 'Edit the logs yourself to fix them', correct: false, why: 'The carrier proposes edits; drivers accept them.' }
      ] } }
  ]
};

GLOSSARY.push(
  { term: 'Driver qualification file', def: 'The file a motor carrier keeps for each driver to prove they are qualified: application, driving records, previous employer history, road test or equivalent, medical proof and annual reviews (49 CFR 391.51). Kept while employed and three years after.', simple: 'The folder that proves a driver may drive for you.', related: ['FMCSA'] },
  { term: 'Medical examiner\'s certificate', def: 'Proof that a driver is physically qualified, issued by an examiner on FMCSA\'s National Registry for up to 24 months. Since June 2025, results for CDL holders go electronically to the state driving record.', simple: 'The driver\'s DOT medical card.', related: ['Driver qualification file'] },
  { term: 'Clearinghouse', def: 'FMCSA\'s Drug and Alcohol Clearinghouse: a database of CDL drivers\' drug and alcohol program violations. Carriers run a full query before hire and at least an annual query. Drivers in "prohibited" status lose CDL privileges until return-to-duty is complete.', simple: 'The national database of drug and alcohol violations.', related: ['DER'] },
  { term: 'DER', def: 'Designated employer representative: the person a carrier names to receive drug and alcohol test results, remove drivers from safety-sensitive work and make program decisions.', simple: 'The person who handles drug and alcohol test results.', related: ['Clearinghouse'] },
  { term: 'Recordable accident', def: 'A crash involving a CMV on a public road that results in a death, an injury treated away from the scene, or disabling damage needing a tow (49 CFR 390.5). Recorded in the accident register for three years.', simple: 'A crash serious enough to go on the carrier\'s record.', related: ['Accident register'] },
  { term: 'Accident register', def: 'The carrier\'s list of recordable accidents with date, place, driver, injuries and deaths, plus required accident reports, kept for three years after each accident (49 CFR 390.15).', simple: 'The carrier\'s list of reportable crashes.', related: ['Recordable accident'] },
  { term: 'Annual inspection', def: 'The periodic inspection every CMV needs at least every 12 months by a qualified inspector (49 CFR 396.17). The report is kept for 14 months and proof travels with the vehicle.', simple: 'The yearly DOT inspection of each truck and trailer.', related: ['DVIR'] },
  { term: 'Unassigned driving', def: 'Driving time an ELD records when no driver is logged in. The carrier must assign it to the right driver or note why it isn\'t driving time.', simple: 'ELD driving that nobody was logged in for.', related: ['ELD'] }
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
  ['Safety', 'Roadside report', 'Certify corrections and return within 15 days (396.9). Dispute real errors through DataQs.']
].map(([deck, front, back]) => ({ deck, front, back, dept: 'safety' })));
