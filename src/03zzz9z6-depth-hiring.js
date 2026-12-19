/* ===========================================================================
   LESSON DEPTH — Safety hiring (Beginner m6 and Advanced m6).
   Worked hiring files, an extra exercise and three new checks per lesson.
   Facts stay within what the lessons already cite (49 CFR 382.301, 391.11,
   391.15, 391.21, 391.23, 391.25, 391.31, 391.33 and the Clearinghouse
   query rules). Existing questions keep their positions, so saved progress
   and review ids stay valid. Uses deepen() from 03zzz9z-lesson-depth.js.
   All companies, people and drivers are fictional.
   =========================================================================== */
deepen('safety.m6.l1', {
  minutes: 18,
  body: [
    { h: 'Worked case: the Tuesday hire' },
    { table: { head: ['Day', 'Team', 'Step', 'Status'], rows: [
      ['Mon', 'Recruiting', 'Interview; signed application and consents', 'Handed to safety'],
      ['Mon', 'Safety', 'MVRs, PSP, previous employers, Clearinghouse ordered', 'Waiting on results'],
      ['Tue', 'Safety', 'Drug test verified negative; medical and road test on file', 'Signed off: qualified'],
      ['Tue', 'Operations', 'Orientation, truck assigned', 'On the board Wednesday'],
      ['Tue', 'HR', 'Payroll and benefits set up', 'Runs alongside, not a gate']
    ] } },
    `Recruiting wanted driver 412 on a load Tuesday morning. The board stayed empty until safety signed off Tuesday afternoon. That wait is the system working.`
  ],
  practiceTitle: 'Who owns it?',
  practice: [
    { exercise: { type: 'order', prompt: 'Put the hand-offs in order.', items: [
      'Recruiting gets the signed application and consents',
      'Safety runs the qualification checks',
      'Safety signs off that the driver is qualified',
      'Operations runs orientation and assigns a truck',
      'Dispatch gives the driver a first load'
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What does safety\'s sign-off tell operations?', o: ['The driver meets every qualification and may drive', 'Payroll and benefits are set up for the driver', 'The driver has passed the company orientation', 'Recruiting has collected the application form'], a: 0, e: 'Only safety\'s sign-off releases a driver to the board.' },
    { t: 'scenario', q: 'A recruiter wants to skip the road test for a driver with 15 years of experience. Which answer fits the rules?', o: ['A road test or an accepted equivalent is still needed', 'Fifteen years of experience replaces the road test', 'The recruiter may waive it with a manager\'s note', 'It can wait until after the first few loads'], a: 0, e: '391.11 requires a road test or an accepted equivalent (391.31, 391.33).' },
    { t: 'mc', q: 'Which item on the 391.11 list is about talking with officials?', o: ['English good enough for the public, signs and records', 'Being at least 21 years old for interstate driving', 'Holding one valid commercial license from a state', 'Having the training for that type of vehicle'], a: 0, e: 'The English item covers talking with the public, reading signs and answering officials.' }
  ],
  tips: ['Keep one shared checklist so every team sees which step a new driver is on.']
});

deepen('safety.m6.l2', {
  minutes: 18,
  body: [
    { h: 'Worked case: checking an application' },
    { table: { head: ['Section', 'What driver 418 wrote', 'Verdict'], rows: [
      ['Addresses', 'Two addresses, covering 3 years', 'Complete'],
      ['Licenses', 'One CDL, state, number and expiry', 'Complete'],
      ['Accidents', '"None"', 'Compare with the PSP later'],
      ['Employers', '4 years listed', 'Missing: CDL drivers list CMV employers for 10 years'],
      ['Reason for leaving', 'Blank for two employers', 'Missing: send back to complete'],
      ['Certification', 'Signed, not dated', 'Missing: needs the date']
    ] } },
    { msg: { kind: 'note', title: 'Note to recruiting', text: 'Application for driver 418 returned: add CMV employers back to 10 years in total, reasons for leaving for two employers, and the date on the certification. Checks start once it is complete.' } }
  ],
  practiceTitle: 'Check the application',
  practice: [
    { exercise: { type: 'classify', prompt: 'How far back does each section go?', categories: ['Past 3 years', '10 years in total', 'Current only'], items: [
      { text: 'Every address the driver lived at', answer: 'Past 3 years', why: 'Addresses cover the past 3 years.' },
      { text: 'Employers where a CDL driver drove a CMV', answer: '10 years in total', why: 'CDL drivers add 7 more years of CMV employers.' },
      { text: 'Each commercial license held now', answer: 'Current only', why: 'The form lists each license the driver holds.' },
      { text: 'Accidents and what happened in each', answer: 'Past 3 years', why: 'Accidents cover the past 3 years.' },
      { text: 'Traffic convictions, not parking', answer: 'Past 3 years', why: 'Convictions also cover 3 years.' },
      { text: 'CMV jobs from 8 years ago, for a CDL driver', answer: '10 years in total', why: 'They fall inside the 10-year CMV history.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Who decides what extra questions go on the application?', o: ['The carrier, as long as nothing required is left out', 'FMCSA, which issues one standard national form', 'The driver, who chooses which sections to fill in', 'The previous employer, who reviews the form first'], a: 0, e: 'The form is the carrier\'s own; it may ask for more, never less.' },
    { t: 'scenario', q: 'An application is signed but the certification has no date. What do you do?', o: ['Return it to be dated before any checks start', 'Write today\'s date on it yourself to save time', 'Accept it, since the signature is what counts', 'Date it with the interview day from your notes'], a: 0, e: 'The driver signs and dates the certification; you don\'t fill it in for them.' },
    { t: 'mc', q: 'Why compare the accidents on the application with the PSP?', o: ['A crash missing from the form needs a conversation', 'The PSP replaces the accident section completely', 'Accidents on the form are sent to the state', 'It sets the driver\'s starting pay rate'], a: 0, e: 'Mismatches between the records are what you ask the driver about.' }
  ],
  mistakes: ['Filling in or dating parts of the application for the driver.']
});

deepen('safety.m6.l3', {
  minutes: 19,
  body: [
    { h: 'Worked case: two records, one driver' },
    { table: { head: ['Record', 'Shows for driver 425', 'What safety does'], rows: [
      ['MVR, Ohio (current)', 'One speeding conviction, 2 years ago', 'Note it; compare with company standard'],
      ['MVR, Indiana (licensed there 2 years ago)', 'Clean', 'File it; both states covered'],
      ['CDLIS MVR', 'Interstate, medical certification on record', 'Check before the first drive'],
      ['PSP', '12 inspections in 3 years, one crash 4 years ago', 'Ask about the crash'],
      ['Application', 'Lists no crashes', 'Mismatch: talk to the driver']
    ] } },
    { dialog: [
      ['Safety analyst', 'Your PSP shows a crash four years ago. The application lists none. Tell me about it.'],
      ['Driver 425', 'Another truck backed into me at a dock. I thought it didn\'t count.'],
      ['Safety analyst', 'Thanks. I\'ll note your explanation and ask that employer for their record.']
    ] }
  ],
  practiceTitle: 'Use the right record',
  practice: [
    { exercise: { type: 'choose', prompt: 'Driver 427 held licenses in Texas and then Oklahoma in the past 3 years. Which MVRs do you order at hire?', options: [
      { text: 'One from Texas and one from Oklahoma', correct: true, why: 'You need an MVR from each state where they held a license in 3 years.' },
      { text: 'Only Oklahoma, the current license state', correct: false, why: 'Texas was also a licensing state in the period.' },
      { text: 'Only the PSP, which covers every state', correct: false, why: 'The PSP doesn\'t replace the state MVRs.' },
      { text: 'Texas only, because it was the longest', correct: false, why: 'Each licensing state in 3 years is needed.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'At the yearly MVR review, what goes in the file with the MVR?', o: ['A note with the reviewer\'s name and the date', 'The driver\'s complete pay history for the year', 'A new PSP report from FMCSA', 'A copy of the original application'], a: 0, e: '391.25 asks for the review note with name and date.' },
    { t: 'scenario', q: 'A state hasn\'t answered your MVR request after weeks. What protects the carrier?', o: ['Documenting the good-faith effort to get it', 'Leaving that state out and saying nothing', 'Using the PSP report in its place quietly', 'Asking the driver to describe their record'], a: 0, e: 'If a state doesn\'t answer, document your good-faith effort.' },
    { t: 'mc', q: 'The paper medical card and FMCSA\'s electronic medical data disagree. Which do you go by?', o: ['The electronic data', 'The paper card, since the driver carries it', 'Whichever has the later expiry date', 'The medical examiner\'s phone message'], a: 0, e: 'The electronic data wins over paper.' }
  ],
  tips: ['Make a list of every licensing state from the application before ordering MVRs.']
});

deepen('safety.m6.l4', {
  minutes: 19,
  body: [
    { h: 'Worked case: the history log' },
    { table: { head: ['Employer', 'Type', 'Route', 'Result by day 30'], rows: [
      ['Ridgeway Haulers', 'FMCSA carrier', 'Safety history request; Clearinghouse for D&A', 'Reply: no accidents; Clearinghouse: no record'],
      ['Bluefin Transit', 'FTA bus company', 'Ask the employer directly for D&A history', 'Reply received'],
      ['Corner Market', 'Grocery store, no driving', 'No DOT check needed', 'Noted in file'],
      ['Lakeshore Freight', 'FMCSA carrier', 'Three emails and two calls logged', 'No answer: good-faith log filed, reported to FMCSA']
    ] } }
  ],
  practiceTitle: 'Run the history',
  practice: [
    { exercise: { type: 'extract', prompt: 'Work out the deadline.', sourceLabel: 'New-hire record', source: 'Driver 432 start of employment: March 3\nPrevious-employer requests sent: March 1\nDeadline for replies or good-faith log in the file: 30 days after start', fields: [
      { label: 'File deadline (Month day)', accept: ['April 2', 'Apr 2', '4/2', '04/02', 'April 2nd'] }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What does a limited Clearinghouse query tell you?', o: ['Whether a record exists, without the details', 'The details of each violation and every test result', 'The driver\'s past employers for 10 years', 'The results of negative tests taken'], a: 0, e: 'A limited query only says whether a record exists.' },
    { t: 'scenario', q: 'A limited query shows a record exists for a current driver. What happens next?', o: ['Run a full query within 24 hours, with consent', 'Fire the driver on the spot without more checks', 'Wait until next year\'s query to look again', 'Ask other drivers whether they knew about it'], a: 0, e: 'A full query must follow within 24 hours.' },
    { t: 'mc', q: 'A driver had no DOT-regulated jobs in the past 3 years. What goes in the file?', o: ['A note that no investigation was possible', 'Nothing, the file section is left empty', 'Requests sent to non-DOT employers anyway', 'A statement written by the driver alone'], a: 0, e: 'Write down that no investigation was possible.' }
  ],
  tips: ['Log every contact attempt the day you make it, not from memory later.']
});

deepen('safety.m6.l5', {
  minutes: 19,
  body: [
    { h: 'Worked case: release or hold?' },
    { table: { head: ['Item', 'Driver 438 status', 'Blocks the first drive?'], rows: [
      ['Drug test', 'Collected Monday; MRO result pending', 'Yes: needs a verified negative'],
      ['Clearinghouse full query', 'Done, no record', 'No'],
      ['Medical certificate', 'On file, examiner on the National Registry', 'No'],
      ['Road test', 'Passed, certificate on file', 'No'],
      ['MVRs', 'One of two returned', 'No: due within 30 days of start'],
      ['Previous employers', 'Two of three replied', 'No: due within 30 days of start']
    ] } },
    { msg: { kind: 'bad', title: 'Hold', text: 'Driver 438 is not released. Waiting on the verified negative drug test from the MRO. Everything else needed before the first drive is done.' } }
  ],
  practiceTitle: 'Release or hold?',
  practice: [
    { exercise: { type: 'multi', prompt: 'Which skills appear on the 391.31 road test? Select all that apply.', options: [
      { text: 'Pre-trip inspection', correct: true, why: 'The road test starts with the pre-trip.' },
      { text: 'Coupling and uncoupling for combination units', correct: true, why: 'It is tested on combination vehicles.' },
      { text: 'Backing and parking', correct: true, why: 'Backing and parking are on the form.' },
      { text: 'Filling in the logbook for a week', correct: false, why: 'Hours records are not a road test skill.' },
      { text: 'Loading freight onto the trailer', correct: false, why: 'Loading is not one of the tested skills.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Pre-employment alcohol testing is optional. If a carrier chooses it, who must be tested?', o: ['Everyone in safety-sensitive jobs, after an offer', 'Drivers who seem tired or unsteady at their interview', 'Drivers with a past DUI on the MVR', 'Office staff in the safety department'], a: 0, e: 'A carrier that does it must test everyone in safety-sensitive jobs.' },
    { t: 'scenario', q: 'A medical certificate is on file, but nobody checked the examiner. What is missing?', o: ['Proof the examiner is on the National Registry', 'A second medical exam carried out by another doctor', 'The driver\'s full medical history', 'A copy of the clinic\'s business license'], a: 0, e: 'The file needs proof the examiner was on the National Registry.' },
    { t: 'mc', q: 'Why do most carriers test rather than use the drug test exception?', o: ['The exception needs many checks and records', 'The exception is banned for drivers who hold a CDL', 'Testing is free for every carrier', 'The MRO refuses to verify exceptions'], a: 0, e: 'Every condition must be verified and kept, so most carriers test.' }
  ],
  mistakes: ['Releasing a driver on a collected sample before the MRO verifies it.']
});

deepen('safety.m6.l6', {
  minutes: 18,
  body: [
    { h: 'Worked case: the yearly calendar' },
    { table: { head: ['Driver', 'MVR review due', 'Medical expires', 'Action this month'], rows: [
      ['451', 'Jan 14', 'Aug 2', 'Order MVRs now (30-day warning)'],
      ['456', 'Mar 3', 'Jan 20', 'Tell dispatch: medical expires next month'],
      ['460', 'Jun 9', 'Nov 30', 'Suspension notice reported Friday: check license'],
      ['463', 'Dec 28', 'Oct 15', 'Review done Dec 5; name and date in file']
    ] } }
  ],
  practiceTitle: 'Qualified today?',
  practice: [
    { exercise: { type: 'choose', prompt: 'Driver 466 had a CMV disqualification for leaving the scene 2 years ago. It happens again. How long is the new disqualification?', options: [
      { text: '3 years', correct: true, why: 'A second offense within 3 years is 3 years.' },
      { text: '1 year', correct: false, why: 'One year applies to a first offense.' },
      { text: '90 days', correct: false, why: '90 days is part of the out-of-service order range.' },
      { text: 'Until the license is restored', correct: false, why: 'That applies to a suspended license.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'By when must a driver tell the carrier about a license suspension notice?', o: ['Before the end of the next business day', 'Within 30 days of the date on the notice', 'At the next yearly MVR review', 'Within a week, by letter to safety'], a: 0, e: '391.15(b)(2): before the end of the next business day.' },
    { t: 'scenario', q: 'A driver\'s medical certificate expires next week. Who else should know now?', o: ['Dispatch, so loads aren\'t planned past the date', 'Billing, so they can hold the driver\'s pay', 'The broker on the driver\'s current load', 'The previous employer listed on the application'], a: 0, e: 'Sharing medical expiry dates with dispatch prevents expired drivers being booked.' },
    { t: 'mc', q: 'A driver is charged with a CMV offense but has no conviction yet. What is the safe next step?', o: ['Ask safety to review it against company policy', 'Treat it as a conviction and disqualify the driver at once', 'Leave it alone until the yearly MVR shows it', 'Tell dispatch the driver is out for a year'], a: 0, e: 'Disqualification follows a conviction; a charge goes to safety to review.' }
  ],
  tips: ['Set a 30-day warning on every MVR review and medical expiry date.']
});

deepen('safadvanced.m6.l1', {
  minutes: 18,
  body: [
    { h: 'Worked decision note' },
    { table: { head: ['Field', 'Driver 474'], rows: [
      ['Findings', 'MVR: two speeding convictions in 3 years. PSP: one crash, previous employer says preventable. Clearinghouse: no record.'],
      ['Standard applied', 'Up to two minor moving violations in 3 years; no preventable crashes in 3 years'],
      ['Decision', 'Not hired: preventable crash within 3 years'],
      ['Decided by / date', 'R. Okafor, safety manager, Nov 12'],
      ['Notes', 'Driver given the chance to explain; explanation did not change the previous employer\'s finding']
    ] } }
  ],
  practiceTitle: 'Decide and record',
  practice: [
    { exercise: { type: 'multi', prompt: 'Which belong in a hiring decision note? Select all that apply.', options: [
      { text: 'What was found in each record', correct: true, why: 'The note shows what the decision was based on.' },
      { text: 'Which written standard was applied', correct: true, why: 'It shows the same rule is used for everyone.' },
      { text: 'Who decided and when', correct: true, why: 'It makes the decision traceable.' },
      { text: 'Whether the recruiter liked the driver', correct: false, why: 'Personal impressions are not a standard.' },
      { text: 'How urgently dispatch needs drivers', correct: false, why: 'Staffing pressure must not change the standard.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Dispatch is short of drivers and asks safety to "be flexible" with the written standard this week. What do you do?', o: ['Apply the standard the same way to every applicant', 'Relax it this week and tighten it again next month', 'Hire the driver and leave the standard out of the note', 'Let dispatch decide which findings to count'], a: 0, e: 'Consistent standards keep decisions fair and defensible.' },
    { t: 'mc', q: 'Which finding leaves no room for judgment?', o: ['A license that is currently suspended', 'A crash the previous employer called non-preventable', 'One speeding ticket two years ago', 'Several short jobs in three years'], a: 0, e: 'A suspended license is disqualifying under the rules.' },
    { t: 'mc', q: 'Why record the driver\'s explanation for an unusual finding?', o: ['It shows why the decision was made if questioned', 'It replaces the need to check the driver\'s other records', 'It lets the driver change the record', 'It is sent to FMCSA with the PSP'], a: 0, e: 'A recorded explanation makes the decision defensible.' }
  ],
  tips: ['Write the decision note the same day, while the reasons are fresh.']
});

deepen('safadvanced.m6.l2', {
  minutes: 18,
  body: [
    { h: 'Worked case: driver 481' },
    { compare: {
      yes: { title: 'Asked fairly', items: ['"Your PSP shows inspections under Pinecrest Freight. It isn\'t on the application. Tell me about that job."', '"What were you doing from May to November 2024?"', 'Wrote down the answers and the follow-up checks'] },
      no: { title: 'Handled badly', items: ['Rejected the driver without asking about the gap', 'Asked about family plans and health history', 'Let the mismatch go because the driver was needed'] }
    } },
    `Driver 481 explained a 6-month job at Pinecrest Freight they had forgotten. Safety added it to the application with the driver, sent Pinecrest a history request and ran the Clearinghouse check as normal.`
  ],
  practiceTitle: 'Work the gaps',
  practice: [
    { exercise: { type: 'order', prompt: 'Order the steps for an unlisted employer found on the PSP.', items: [
      'Ask the driver about the job, in a fair way',
      'Have the driver add the employer to the application',
      'Send that employer a safety history request',
      'Log every attempt and reply in the investigation file',
      'Decide using the written standard'
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'An employer never answers, and your attempts are logged. Does that block the hire on its own?', o: ['No, unless company policy requires the reply', 'Yes, every reply is required before hiring', 'Yes, until FMCSA answers for the employer', 'No, and the attempts needn\'t be kept'], a: 0, e: 'Documented good-faith efforts are enough under the rules; policy may ask for more.' },
    { t: 'scenario', q: 'An applicant has five jobs in two years. What do you ask about?', o: ['The reasons for leaving each job', 'Their plans to have children', 'Their religion and weekend activities', 'Whether they own their home'], a: 0, e: 'Ask job-related questions only: reasons for leaving fit.' },
    { t: 'mc', q: 'Clearinghouse shows a violation and return-to-duty still unfinished. What can the driver do?', o: ['No safety-sensitive work until it is completed', 'Drive with a supervisor riding along in the cab', 'Drive local loads but not long-haul', 'Drive once they pass one negative test'], a: 0, e: 'Without return-to-duty, the driver is prohibited from safety-sensitive work.' }
  ],
  mistakes: ['Rejecting an applicant over a gap without asking about it.']
});

deepen('safadvanced.m6.l3', {
  minutes: 18,
  body: [
    { h: 'Worked audit: driver 492' },
    { table: { head: ['Item', 'Date found in file', 'Deadline', 'Finding'], rows: [
      ['Started work', 'May 6', '—', '—'],
      ['Clearinghouse full query', 'May 6, 08:10', 'Before first drive (May 6, 10:00)', 'OK'],
      ['Drug test verified negative', 'May 5', 'Before first drive', 'OK'],
      ['MVRs from each state', 'June 12', 'Within 30 days (June 5)', 'Late: finding'],
      ['Previous-employer replies', 'May 30', 'Within 30 days (June 5)', 'OK'],
      ['Annual review', 'Not yet due', 'Every 12 months', 'Set reminder']
    ] } },
    { msg: { kind: 'good', title: 'Corrective note', text: 'MVRs for driver 492 were filed June 12, a week after the 30-day deadline. Found in internal audit on July 2. Cause: requests sent late. Fix: MVR requests now go out the day the application is accepted.' } }
  ],
  practiceTitle: 'Audit the files',
  practice: [
    { exercise: { type: 'extract', prompt: 'Read the audit dates.', sourceLabel: 'File · driver 495', source: 'Start of employment: Aug 10\nMVRs filed: Sept 14\nPrevious-employer log filed: Sept 2', fields: [
      { label: 'MVR deadline (Month day)', accept: ['Sept 9', 'Sep 9', 'September 9', '9/9', '09/09'] },
      { label: 'Days late for the MVRs', accept: ['5', '5 days', 'five'] }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Where do pre-employment drug test results belong?', o: ['In the separate confidential drug and alcohol file', 'In the DQ file with the road test', 'In the driver investigation history file', 'In the driver\'s personnel file with pay records'], a: 0, e: 'Drug and alcohol records stay in their own confidential file.' },
    { t: 'scenario', q: 'An internal audit finds an annual MVR review was missed last year. What is the right fix?', o: ['Do the review now, dated today; fix the reminder', 'Date a new review note to last year\'s due date', 'Mark it done, since the driver had no tickets', 'Remove that file from the audit sample'], a: 0, e: 'A late check dated honestly is a finding; back-dating is falsification.' },
    { t: 'mc', q: 'Why run internal audits on new-hire files?', o: ['To find and fix gaps before an auditor does', 'To replace the yearly MVR review for each driver', 'To decide drivers\' pay rises', 'To clear old records out of the files'], a: 0, e: 'Auditors sample files; a good internal audit finds the same gaps first.' }
  ],
  tips: ['Audit a few new-hire files every month instead of all of them once a year.']
});
