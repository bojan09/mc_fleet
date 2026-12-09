/* ===========================================================================
   FINAL EXAM VARIANTS — Safety & Compliance (Beginner, Advanced, Expert).
   Picked at random per attempt. Every case has one fictional document step.
   Rules referenced are the US FMCSA rules taught in the lessons (driver
   qualification, post-accident testing, hours of service, record keeping).
   =========================================================================== */
EXAMS.safety.variants = [
  {
    caseTitle: 'The new hire file',
    intro: 'Monday. Operations wants a new driver on the road tomorrow. Check the driver qualification file first. 75% is required to pass.',
    caseFile: [['Driver', 'New hire, Class A CDL'], ['Start wanted', 'Tuesday 06:00'], ['Today', 'Monday, March 10']],
    steps: [
      { label: 'File', title: 'Read the file checklist',
        blocks: [{ doc: { kind: 'Driver qualification file checklist', vendor: 'Safety department', vendorSub: 'Internal form · fictional', no: 'New hire DQ-2291',
          table: { head: ['Item', 'Status', 'Date'], rows: [
            { cells: ['Employment application', 'Received', 'Mar 3'] },
            { cells: ['Motor vehicle record (MVR), each state of license', 'Received', 'Mar 4'] },
            { cells: ['Medical examiner\'s certificate', 'Received', 'Expires Mar 12'] },
            { cells: ['Road test or accepted equivalent', 'Not done', '-'] },
            { cells: ['Clearinghouse full pre-employment query', 'Not run', '-'] },
            { cells: ['Previous employer safety history requests (3 years)', 'Sent', 'Mar 4'] },
            { cells: ['Pre-employment drug test', 'Negative result', 'Mar 6'] }
          ] } } }],
        exercise: { type: 'multi', prompt: 'Which items stop the driver from starting tomorrow? Select all that apply.', options: [
          { text: 'No road test or accepted equivalent', correct: true, why: 'A driver cannot be put to work driving a CMV until the road test or an accepted equivalent is on file.' },
          { text: 'The Clearinghouse pre-employment query has not been run', correct: true, why: 'A full query is required before a new driver performs safety-sensitive work.' },
          { text: 'The medical certificate expires in two days', correct: false, why: 'It is still valid tomorrow, so it does not block day one. Book a new exam now, though: on Mar 12 the driver stops being qualified to drive.' },
          { text: 'Previous employer requests sent but not yet answered', correct: false, why: 'The investigation must be done within 30 days of hire; a sent request is the right step and does not stop day one.' },
          { text: 'The negative pre-employment drug test', correct: false, why: 'That is exactly what is needed before starting.' }
        ] },
        reveal: [['Blockers', 'Road test, Clearinghouse query'], ['Due soon', 'Medical certificate, Mar 12']] },
      { label: 'Ops', title: 'Answer operations',
        blocks: [{ p: 'Operations: "Just let the driver run tomorrow, we will finish the paperwork this week."' }],
        exercise: { type: 'choose', prompt: 'What do you say?', options: [
          { text: '"Not tomorrow. I can run the Clearinghouse query today and book the road test and a new medical exam for Tuesday morning; the driver can start Tuesday afternoon if all pass."', correct: true, why: 'A clear no, with a fast plan. Operations gets a real start time instead of a blocked driver.' },
          { text: '"Okay, but only short trips."', correct: false, why: 'Trip length does not change the qualification rules.' },
          { text: '"Fine, I will back-date the road test."', correct: false, why: 'That would be falsifying a record.' },
          { text: '"No." and hang up', correct: false, why: 'Right answer, no help. Give a plan.' }
        ] },
        reveal: [['Plan', 'Query today, road test + medical Tue 08:00']] },
      { label: 'Medical', title: 'Check the new medical card',
        blocks: [{ p: 'Tuesday: the driver passes a new exam. The certificate is dated Mar 11 and valid for 1 year because of a blood pressure reading.' }],
        exercise: { type: 'extract', sourceLabel: 'New medical certificate', source: 'Exam date: March 11\nValid: 1 year\nNote: shorter certificate due to blood pressure',
          fields: [
            { label: 'New expiry date (month and day)', accept: ['march 11', 'mar 11', '3/11', 'march11'] },
            { label: 'Usual maximum validity (months)', accept: ['24'] }
          ] } },
      { label: 'Clearinghouse', title: 'Read the query result',
        blocks: [{ p: 'The full query returns: "No violation records found."' }],
        exercise: { type: 'choose', prompt: 'What else does the Clearinghouse need from now on?', options: [
          { text: 'A limited query at least once a year while the driver works for you', correct: true, why: 'Carriers must query every driver at least annually. A limited query is enough unless it shows information.' },
          { text: 'Nothing; the pre-employment query covers the whole job', correct: false, why: 'The annual query is required.' },
          { text: 'A full query every month', correct: false, why: 'Not required; costly and needs the driver\'s consent each time.' },
          { text: 'Only if the driver has a crash', correct: false, why: 'The annual query is required whatever happens.' }
        ] } },
      { label: 'Track', title: 'Stop it happening again',
        exercise: { type: 'choose', prompt: 'What process change helps most?', options: [
          { text: 'A hire checklist that operations cannot skip: no truck is assigned in the system until safety marks the file complete, with expiry reminders 30 days before each date', correct: true, why: 'Builds the rule into the tool, so pressure cannot bypass it, and catches expiring items early.' },
          { text: 'A reminder email to operations', correct: false, why: 'Easy to ignore under pressure.' },
          { text: 'Hire drivers only on Mondays', correct: false, why: 'Does not fix missing items.' },
          { text: 'Let drivers keep their own files', correct: false, why: 'The carrier must keep the file.' }
        ] } }
    ]
  },
  {
    caseTitle: 'The highway crash',
    intro: 'Thursday, 14:05. One of your trucks is in a crash. Work the safety response. 75% is required to pass.',
    caseFile: [['Unit', 'T-1420'], ['Driver', 'Sam'], ['Location', 'US-30, two-lane highway']],
    steps: [
      { label: 'Report', title: 'Read the first crash report',
        blocks: [{ doc: { kind: 'Crash first report', vendor: 'Safety department', vendorSub: 'Intake form · fictional', no: 'CR-0612',
          meta: [['Time', 'Thursday 13:50'], ['Location', 'US-30 near mile 41'], ['Unit', 'T-1420, loaded']],
          blocks: [
            { t: 'What happened', text: 'A pickup truck pulled out of a side road. Our truck hit its side.' },
            { t: 'Injuries', text: 'Pickup driver taken by ambulance to hospital. Our driver not hurt.' },
            { t: 'Vehicles', text: 'Pickup towed from scene, cannot be driven. Our truck drivable.' },
            { t: 'Police', text: 'State police on scene. Citation: the officer has not decided yet.' }
          ] } }],
        exercise: { type: 'multi', prompt: 'What makes this a DOT-recordable crash? Select all that apply.', options: [
          { text: 'A person was taken away from the scene for medical treatment', correct: true, why: 'An injury treated away from the scene makes a crash recordable.' },
          { text: 'A vehicle was towed away with disabling damage', correct: true, why: 'Disabling damage that needs a tow also makes it recordable.' },
          { text: 'The truck was loaded', correct: false, why: 'Load status does not affect whether a crash is recordable.' },
          { text: 'The other driver caused it', correct: false, why: 'Fault does not decide if a crash is recordable.' }
        ] },
        reveal: [['Recordable', 'Yes: injury away from scene, tow']] },
      { label: 'Testing', title: 'Decide on post-accident testing',
        blocks: [{ p: '14:20: the officer issues the truck driver a citation for an unsafe lane movement.' }],
        exercise: { type: 'choose', prompt: 'Is post-accident testing required?', options: [
          { text: 'Yes: an injury treated away from the scene plus a citation to the truck driver requires alcohol and drug tests', correct: true, why: 'With no fatality, testing is required when there is an injury treated away from the scene or a disabling-damage tow, and the CMV driver gets a citation.' },
          { text: 'No: nobody died', correct: false, why: 'A fatality always requires testing, but injury or tow plus a citation also does.' },
          { text: 'Only if the driver looks impaired', correct: false, why: 'Post-accident testing is based on the event, not on how the driver looks.' },
          { text: 'Only if the other driver was at fault', correct: false, why: 'The citation to your driver is what matters here.' }
        ] },
        reveal: [['Testing', 'Required: alcohol and drug']] },
      { label: 'Clock', title: 'Watch the testing clock',
        exercise: { type: 'extract', sourceLabel: 'Testing time limits', source: 'Crash: 13:50\nAlcohol test: should be done within 2 hours; if not, record why; stop trying after 8 hours\nDrug test: within 32 hours',
          fields: [
            { label: 'Alcohol test should be done by', accept: ['15:50'] },
            { label: 'Stop trying for alcohol after', accept: ['21:50'] },
            { label: 'Drug test deadline (hours after crash)', accept: ['32'] }
          ] },
        reveal: [['Alcohol', 'Collector booked 15:10'], ['Drug', 'Same visit']] },
      { label: 'Records', title: 'Keep the records',
        exercise: { type: 'multi', prompt: 'What do you record? Select all that apply.', options: [
          { text: 'An entry in the accident register', correct: true, why: 'Recordable crashes go on the register, kept for 3 years.' },
          { text: 'The police report number and citation details', correct: true, why: 'Needed for the register, the insurer and testing records.' },
          { text: 'Test times, and any reason a test was late', correct: true, why: 'Shows the testing rules were followed.' },
          { text: 'Your opinion of the driver\'s skill', correct: false, why: 'Keep records factual. Driver review is a separate process.' }
        ] } },
      { label: 'Driver', title: 'Look after the driver',
        exercise: { type: 'choose', prompt: 'Sam is shaken. What do you do?', options: [
          { text: 'Check in with Sam, offer a relief driver for the load and time off if needed, and share the employee support line', correct: true, why: 'Crashes affect people. A shaken driver should not be pushed back on the road; support helps them return safely.' },
          { text: 'Ask Sam to finish the delivery since the truck is drivable', correct: false, why: 'Sam must stay for testing and may be in no state to drive.' },
          { text: 'Suspend Sam until the investigation ends, without talking', correct: false, why: 'Silence and punishment before facts damage trust. Talk first.' },
          { text: 'Tell Sam it was the other driver\'s fault', correct: false, why: 'Fault is still being decided.' }
        ] } }
    ]
  }
];

EXAMS.safadvanced.variants = [
  {
    caseTitle: 'The log audit',
    intro: 'An auditor will sample hours-of-service records next week. You check a sample first. 75% is required to pass.',
    caseFile: [['Sample', '10 drivers, 30 days'], ['Audit', 'In 7 days'], ['Records kept', '6 months']],
    steps: [
      { label: 'Log', title: 'Compare the log to a receipt',
        blocks: [{ doc: { kind: 'Log vs supporting document', vendor: 'Audit worksheet', vendorSub: 'Internal · fictional', no: 'Driver 7, Tue',
          table: { head: ['Source', 'Time', 'Location / status'], rows: [
            { cells: ['ELD log', '18:00-04:00', 'Off duty, at home terminal'] },
            { cells: ['Fuel receipt (company card)', '21:42', 'Truck stop 160 miles away'] },
            { cells: ['ELD', '21:00-22:30', 'Unassigned driving 92 miles on the same truck'] }
          ] } } }],
        exercise: { type: 'choose', prompt: 'What does this show?', options: [
          { text: 'The driver likely drove while logged off duty: a fuel stop 160 miles away and unassigned driving on the same truck during "off duty" time', correct: true, why: 'Supporting documents like fuel receipts are compared to logs to find false entries. Two independent records disagree with the log.' },
          { text: 'Nothing; fuel receipts are not part of an audit', correct: false, why: 'Supporting documents are kept exactly to check logs.' },
          { text: 'A different driver must have used the card', correct: false, why: 'Possible, but you must find out. The unassigned driving on the same truck points the other way.' },
          { text: 'An ELD error', correct: false, why: 'Two separate sources agree on the movement. Check, but do not assume a fault.' }
        ] } },
      { label: 'Sort', title: 'Sort the findings',
        exercise: { type: 'classify', prompt: 'How serious is each finding?', categories: ['Serious: possible false record', 'Hours limit violation', 'Process gap'], items: [
          { text: 'Driver 7: driving while logged off duty', answer: 'Serious: possible false record', why: 'False logs are treated as some of the most serious violations.' },
          { text: 'Driver 3: drove 11.5 hours in one shift', answer: 'Hours limit violation', why: 'Over the 11-hour driving limit.' },
          { text: 'Driver 5: no 30-minute break after 8 hours driving', answer: 'Hours limit violation', why: 'The break is required after 8 hours of driving time.' },
          { text: 'Unassigned driving events not reviewed for 3 weeks', answer: 'Process gap', why: 'The carrier must review unassigned driving and assign or explain it.' }
        ] } },
      { label: 'Act', title: 'Act before the audit',
        exercise: { type: 'choose', prompt: 'What do you do with the findings?', options: [
          { text: 'Interview drivers 3, 5 and 7, correct what can be honestly corrected with notes, start coaching and discipline per policy, and fix the unassigned-driving review; do not hide anything from the auditor', correct: true, why: 'Showing the auditor that you found problems and acted is far better than hiding them. Edits must be honest and annotated.' },
          { text: 'Edit driver 7\'s log to match the receipt and say nothing', correct: false, why: 'An unexplained edit to cover a false log is another false record.' },
          { text: 'Remove driver 7 from the sample', correct: false, why: 'The auditor chooses the sample. Hiding records is serious.' },
          { text: 'Wait for the auditor to find them', correct: false, why: 'Loses the chance to show a working safety process.' }
        ] } },
      { label: 'Root', title: 'Find out why',
        blocks: [{ p: 'Driver 7 explains: "Dispatch needed the truck at the other terminal and said to log it later."' }],
        exercise: { type: 'choose', prompt: 'What does this change?', options: [
          { text: 'It may be coercion by dispatch: investigate the dispatcher\'s instructions too, and treat the case as a company problem, not only a driver problem', correct: true, why: 'Carriers must not pressure drivers to break hours rules. Fixing only the driver leaves the cause in place.' },
          { text: 'Nothing; the driver is responsible for the log', correct: false, why: 'The driver is responsible, and so is anyone who pressured them.' },
          { text: 'Fire the driver for lying now', correct: false, why: 'The driver just told the truth about the cause. Punishing that stops honest reports.' },
          { text: 'Ask dispatch to keep it quiet', correct: false, why: 'Covering up makes it worse.' }
        ] } },
      { label: 'Monitor', title: 'Keep it fixed',
        exercise: { type: 'choose', prompt: 'Which ongoing check helps most?', options: [
          { text: 'Weekly: compare fuel and toll records to logs for a sample of drivers, review all unassigned driving, and report findings to the safety manager', correct: true, why: 'Regular checks catch problems while they are small and show the auditor an ongoing process.' },
          { text: 'Check logs once a year before audits', correct: false, why: 'Too late to correct habits.' },
          { text: 'Only check drivers you suspect', correct: false, why: 'Biased and misses others.' },
          { text: 'Trust the ELD; it cannot be wrong', correct: false, why: 'The ELD records what drivers enter for status. Supporting documents catch false status.' }
        ] } }
    ]
  },
  {
    caseTitle: 'The vehicle files',
    intro: 'The audit will also look at maintenance records. Check three truck files before the auditor does. 75% is required to pass.',
    caseFile: [['Units sampled', 'T-1501, T-1502, T-1503'], ['Audit', 'In 7 days'], ['Shop', 'In-house plus vendors']],
    steps: [
      { label: 'Files', title: 'Read the file review',
        blocks: [{ doc: { kind: 'Vehicle file review', vendor: 'Safety department', vendorSub: 'Internal worksheet · fictional', no: 'Audit prep',
          table: { head: ['Unit', 'Annual inspection', 'DVIRs kept', 'Repairs for reported defects'], rows: [
            { cells: ['T-1501', 'Done 11 months ago', 'Last 3 months', 'All signed off'] },
            { cells: ['T-1502', 'Done 13 months ago', 'Last 3 months', 'One defect, no repair record'] },
            { cells: ['T-1503', 'Done 5 months ago', 'Only last 2 weeks', 'All signed off'] }
          ] } } }],
        exercise: { type: 'classify', prompt: 'Sort each file.', categories: ['Problem to fix now', 'OK'], items: [
          { text: 'T-1501', answer: 'OK', why: 'Inspection within 12 months, DVIRs for 3 months, repairs signed off.' },
          { text: 'T-1502: inspection 13 months ago', answer: 'Problem to fix now', why: 'The periodic inspection is due every 12 months. The truck should not run until inspected.' },
          { text: 'T-1502: defect with no repair record', answer: 'Problem to fix now', why: 'A reported safety defect needs a record that it was repaired, or that repair was not needed, before the truck runs again.' },
          { text: 'T-1503: DVIRs only for 2 weeks', answer: 'Problem to fix now', why: 'DVIRs, with the repair certifications, must be kept for 3 months.' }
        ] } },
      { label: 'T-1502', title: 'Handle T-1502',
        exercise: { type: 'choose', prompt: 'T-1502 is out on a load. What do you do?', options: [
          { text: 'Ask dispatch to bring it in after this delivery for an annual inspection and the open defect check before any new load', correct: true, why: 'It is overdue. Inspect and fix it before its next dispatch, with records.' },
          { text: 'Write an inspection date of last month on the file', correct: false, why: 'Falsifying a record.' },
          { text: 'Leave it until after the audit', correct: false, why: 'Running past the inspection date is a violation every day.' },
          { text: 'Ask the driver to do the annual inspection on the road', correct: false, why: 'Annual inspections must be done by a qualified inspector.' }
        ] } },
      { label: 'DVIR', title: 'Find the missing DVIRs',
        exercise: { type: 'multi', prompt: 'Where do you look for T-1503\'s missing DVIRs? Select all that apply.', options: [
          { text: 'The ELD or electronic DVIR system history', correct: true, why: 'Electronic DVIRs are often stored in the app longer than the paper files.' },
          { text: 'The shop\'s repair records for those weeks', correct: true, why: 'Repairs made against DVIRs may have the reports attached.' },
          { text: 'The driver\'s truck, in case paper copies are in the cab', correct: true, why: 'Paper reports are often left in the cab.' },
          { text: 'Make new ones from memory', correct: false, why: 'That would be falsification.' }
        ] } },
      { label: 'Explain', title: 'Prepare for the auditor',
        exercise: { type: 'choose', prompt: 'If two weeks of DVIRs cannot be found, what do you tell the auditor?', options: [
          { text: 'The truth: which records are missing, what you found, why it happened and the process fix already in place', correct: true, why: 'Auditors see gaps often. Honesty and a working fix carry far more weight than excuses.' },
          { text: 'That the truck was parked those weeks', correct: false, why: 'Untrue statements to an auditor are serious.' },
          { text: 'Nothing; hope they do not check T-1503', correct: false, why: 'If found, the missing records plus silence look worse.' },
          { text: 'Blame the driver', correct: false, why: 'The carrier must keep the records.' }
        ] } },
      { label: 'Fix', title: 'Fix the process',
        exercise: { type: 'choose', prompt: 'Which change prevents repeats?', options: [
          { text: 'Move to electronic DVIRs stored centrally for at least 3 months, with automatic reminders 30 days before each annual inspection', correct: true, why: 'Storage and reminders become automatic, so no one has to remember.' },
          { text: 'Tell drivers to keep DVIRs longer', correct: false, why: 'The carrier must keep them, not the driver.' },
          { text: 'Check files once a year', correct: false, why: 'Too late to catch overdue inspections.' },
          { text: 'Only inspect trucks when they break', correct: false, why: 'Periodic inspection is required regardless.' }
        ] } }
    ]
  }
];

EXAMS.safexpert.variants = [
  {
    caseTitle: 'The warning letter',
    intro: 'Your carrier receives a warning letter about its safety measurement scores. Build the response plan. 75% is required to pass.',
    caseFile: [['Fleet', '150 trucks'], ['Letter', 'Received Monday'], ['Plan due', 'In 30 days (internal goal)']],
    steps: [
      { label: 'Scores', title: 'Read the score summary',
        blocks: [{ doc: { kind: 'Safety measurement summary', vendor: 'Carrier score summary', vendorSub: 'Printed for the review · fictional', no: '24-month window',
          table: { head: ['Category', 'Status', 'Top violations'], rows: [
            { cells: ['Unsafe Driving', 'Alert', 'Speeding 6-10 mph over, phone use'] },
            { cells: ['Hours-of-Service Compliance', 'Alert', 'False log, 11-hour rule'] },
            { cells: ['Vehicle Maintenance', 'No alert, rising', 'Lights, tires'] },
            { cells: ['Driver Fitness', 'No alert', '-'] },
            { cells: ['Crash Indicator', 'Not public', '-'] }
          ] } } }],
        exercise: { type: 'classify', prompt: 'Where do you focus?', categories: ['Act now', 'Watch and prevent', 'Keep as is'], items: [
          { text: 'Unsafe Driving: alert', answer: 'Act now', why: 'An alert means the score is past the intervention level. Speeding and phone use also cause crashes.' },
          { text: 'Hours of Service: alert', answer: 'Act now', why: 'Alert plus false logs, which are among the most serious violations.' },
          { text: 'Vehicle Maintenance: rising', answer: 'Watch and prevent', why: 'No alert yet, but the trend is up. Cheap fixes like light and tire checks stop it early.' },
          { text: 'Driver Fitness: no alert', answer: 'Keep as is', why: 'No issue shown. Keep the current file process.' }
        ] } },
      { label: 'Causes', title: 'Find the causes',
        exercise: { type: 'multi', prompt: 'Which root causes do you check? Select all that apply.', options: [
          { text: 'Are planned trip times realistic, or do dispatch plans need speeding to make appointments?', correct: true, why: 'Tight plans push both speeding and false logs.' },
          { text: 'Are a few drivers responsible for most violations?', correct: true, why: 'Often a small group drives the score; targeted coaching works best.' },
          { text: 'Do phone rules and hands-free equipment exist in every truck?', correct: true, why: 'Hand-held phone use is banned for CMV drivers; equipment and clear rules help.' },
          { text: 'Is the safety measurement system unfair?', correct: false, why: 'You can challenge wrong data, but complaining does not fix driving behavior.' }
        ] } },
      { label: 'Plan', title: 'Build the plan',
        exercise: { type: 'order', prompt: 'Put the plan steps in order.', items: [
          'Check each violation is correct and challenge any wrong ones through the official data review process',
          'Find the drivers and lanes behind most violations',
          'Fix dispatch planning so trips fit legal speeds and hours',
          'Coach the drivers involved, with clear follow-up',
          'Track monthly and report progress to leadership'
        ] } },
      { label: 'Tech', title: 'Choose the tool',
        blocks: [{ p: 'Options: (A) speed limiters set at 65 mph, (B) camera with in-cab alerts for phone use, (C) both, (D) none.' }],
        exercise: { type: 'choose', prompt: 'Which do you recommend first, and how?', options: [
          { text: 'C, with drivers told first about what is recorded, who sees it and how it is used for coaching, not only for punishment', correct: true, why: 'Both target your top violations. Clear, fair rules about the footage build trust and make the program work.' },
          { text: 'A only: cameras upset drivers', correct: false, why: 'Speed is half the problem; phone use is the other half.' },
          { text: 'B, installed quietly without telling drivers', correct: false, why: 'Secret monitoring destroys trust and may break rules on employee notice.' },
          { text: 'D: tools do not change behavior', correct: false, why: 'Evidence shows in-cab feedback and limiters reduce speeding and distraction.' }
        ] } },
      { label: 'Measure', title: 'Report the plan',
        exercise: { type: 'choose', prompt: 'Which goal do you report to leadership?', options: [
          { text: 'Cut speeding and phone events per 1,000 miles by half in 6 months, zero false-log findings in monthly audits, with monthly reports', correct: true, why: 'Specific, measurable and tied to the alerts. Rates per mile allow fair comparison.' },
          { text: 'Get the scores down', correct: false, why: 'Too vague, and scores lag months behind behavior.' },
          { text: 'No violations ever', correct: false, why: 'Not realistic; it makes the plan easy to dismiss.' },
          { text: 'Fewer complaints from drivers', correct: false, why: 'Not tied to the safety problem.' }
        ] } }
    ]
  },
  {
    caseTitle: 'The near misses',
    intro: 'Telematics shows a rise in harsh braking on one route. No crash yet. Decide what to do before one happens. 75% is required to pass.',
    caseFile: [['Route', 'Regional, city deliveries'], ['Drivers', '12'], ['Period', 'Last 60 days']],
    steps: [
      { label: 'Data', title: 'Read the event report',
        blocks: [{ doc: { kind: 'Telematics event report', vendor: 'Fleet safety dashboard', vendorSub: 'Export · fictional', no: 'Route 9, 60 days',
          table: { head: ['Event', 'Count', 'Where most happen', 'Time of day'], rows: [
            { cells: ['Harsh braking', '84', 'One downtown street with a new bike lane', '15:00-18:00'] },
            { cells: ['Speeding over 10 mph', '6', 'Spread out', 'Mixed'] },
            { cells: ['Following too close', '31', 'Same downtown street', '15:00-18:00'] }
          ] } } }],
        exercise: { type: 'choose', prompt: 'What does the data point to?', options: [
          { text: 'A location problem: one busy street after a layout change, at rush hour, rather than one bad driver', correct: true, why: 'Most events share a place and time. That points to the route and schedule, not to individuals.' },
          { text: 'All 12 drivers are unsafe', correct: false, why: 'The pattern is about place and time, not every driver.' },
          { text: 'The telematics system is broken', correct: false, why: 'Events are clustered in a logical place and time.' },
          { text: 'Speeding is the main issue', correct: false, why: 'Only 6 speeding events compared with 84 harsh braking.' }
        ] } },
      { label: 'Options', title: 'Pick responses',
        exercise: { type: 'multi', prompt: 'Which responses fit? Select all that apply.', options: [
          { text: 'Ask dispatch if deliveries on that street can move outside 15:00-18:00', correct: true, why: 'Avoids the worst time on the riskiest street.' },
          { text: 'Brief drivers on the new bike lane layout with a short video or map', correct: true, why: 'A layout change is new for everyone; awareness helps.' },
          { text: 'Talk with drivers about where they stop and turn on that street', correct: true, why: 'Drivers know the real problems, like where trucks must stop.' },
          { text: 'Discipline the drivers with the most events', correct: false, why: 'Those drivers may simply run that street most. Punishing them misses the cause.' }
        ] } },
      { label: 'Ask', title: 'Hear from the drivers',
        blocks: [{ p: 'Drivers say the receiver\'s dock is only reachable by crossing the bike lane, and cyclists come fast from behind.' }],
        exercise: { type: 'choose', prompt: 'What do you do with this?', options: [
          { text: 'Ask the receiver for a different entrance or delivery window, and report the street layout risk to the city traffic department', correct: true, why: 'Fixes the cause at the source and helps everyone using that street.' },
          { text: 'Tell drivers to be more careful', correct: false, why: 'They already are; the design is the issue.' },
          { text: 'Stop serving the receiver', correct: false, why: 'Too extreme before trying simple changes.' },
          { text: 'Ignore it until a crash', correct: false, why: 'Near misses are the warning. Acting now prevents the crash.' }
        ] } },
      { label: 'Result', title: 'Check the result',
        blocks: [{ p: 'After 30 days with a new 10:00-12:00 window and a side entrance: harsh braking on that street fell from 84 (60 days) to 6 (30 days).' }],
        exercise: { type: 'extract', sourceLabel: 'Before and after', source: 'Before: 84 events in 60 days\nAfter: 6 events in 30 days',
          fields: [
            { label: 'Events per 30 days before', accept: ['42'] },
            { label: 'Drop in % (per 30 days)', accept: ['85.7', '86'] }
          ] } },
      { label: 'Share', title: 'Share the lesson',
        exercise: { type: 'choose', prompt: 'How do you share it?', options: [
          { text: 'A short story to all drivers and dispatch: what the data showed, what drivers told us, what changed and the result, thanking the drivers who spoke up', correct: true, why: 'Shows that reporting works and that safety data is used to help, which brings more reports.' },
          { text: 'A note only to management', correct: false, why: 'Drivers who helped never hear the result.' },
          { text: 'Nothing; it is fixed', correct: false, why: 'Misses the chance to build a reporting culture.' },
          { text: 'A ranking of drivers by events', correct: false, why: 'Shifts focus back to blame.' }
        ] } }
    ]
  }
];
