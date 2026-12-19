/* ===========================================================================
   AUDIT — SAFETY EXPERT "Leading Safety" (December 2026)
   Beginner-clarity and accuracy pass over the safexpert track:
   - facts corrected against eCFR and FMCSA (CPDP requests are filed in
     DataQs; an accepted CPDP request leaves the crash listed but outside the
     crash score; 385.17(e) review times apply to Unsatisfactory ratings:
     45 days, or 30 for passenger and placardable hazmat carriers;
     driving-record inquiries are the critical DQ-file rule),
   - near-duplicate knowledge checks reworded in place to test another point
     the lesson teaches (positions kept, so ids and progress are kept),
   - every practice exercise brought to the quality bar: explanations of 4+
     words that say why, multi-selects with 2+ realistic wrong options,
     classify exercises with a real third category where the idea allows,
   - takeaways, tips and mistakes repeated by the depth pass trimmed.
   Sources: ecfr.gov 49 CFR 385.17, 385 Appendix B, 393.60, 382.603,
   172.704; fmcsa.dot.gov/crash-preventability-determination-program.
   All drivers, units and companies are fictional.
   =========================================================================== */

/* ---------- small local helpers ---------- */
// The one exercise in a lesson whose prompt starts with promptStart and that
// has an item or option starting with partStart (two exercises in a lesson
// can share a prompt like "Sort each measure.").
function safxExercise(key, promptStart, partStart) {
  const hits = auditExercises(lessonAt(key)).filter((x) => String(x.prompt || '').startsWith(promptStart)
    && (x.options || x.items || []).some((p) => String(p.text).startsWith(partStart)));
  if (hits.length !== 1) throw new Error(`safexpert audit ${key}: ${hits.length} exercises "${promptStart}" with "${partStart}"`);
  return hits[0];
}
function safxRepairShared(key, promptStart, partStart, { why = {}, categories, answers = {}, addItems = [], addOptions = [] }) {
  const ex = safxExercise(key, promptStart, partStart);
  const parts = ex.options || ex.items;
  const find = (s) => { const m = parts.filter((p) => String(p.text).startsWith(s)); if (m.length !== 1) throw new Error(`safexpert audit ${key}: ${m.length} items "${s}"`); return m[0]; };
  Object.entries(why).forEach(([s, t]) => { find(s).why = t; });
  if (categories) { ex.categories = categories; Object.entries(answers).forEach(([s, c]) => { find(s).answer = c; }); }
  if (addItems.length) ex.items.push(...addItems);
  if (addOptions.length) ex.options.push(...addOptions);
  if (ex.type === 'classify') ex.items.forEach((it) => { if (!ex.categories.includes(it.answer)) throw new Error(`safexpert audit ${key}: "${it.text}" in missing category`); });
}
function safxRenameItem(key, promptStart, partStart, text) {
  const ex = safxExercise(key, promptStart, partStart);
  const m = (ex.options || ex.items).filter((p) => String(p.text).startsWith(partStart));
  if (m.length !== 1) throw new Error(`safexpert audit ${key}: rename "${partStart}"`);
  m[0].text = text;
}
// Remove lines the depth pass repeated (each must be there), then any exact repeat.
function safxTrim(key, field, drop) {
  const l = lessonAt(key);
  drop.forEach((d) => { const i = (l[field] || []).indexOf(d); if (i < 0) throw new Error(`safexpert audit ${key}.${field}: "${d}" not found`); l[field].splice(i, 1); });
  l[field] = l[field].filter((x, i, a) => a.indexOf(x) === i);
}

/* ---------- M1 L1: The Safety Management Cycle ---------- */
repairExercise('safexpert.m1.l1', 'Which process is weakest in each case?', { why: {
  'Nobody owns': 'The task had an owner until a staff change and nobody was named after, so roles is the gap.',
  'Drivers never shown': 'The rule may exist, but nobody taught it, so drivers can\'t follow it: a training gap.',
  'Speeding events never': 'The data is collected but nobody looks at it, so monitoring is the weak process.',
  'Same driver speeds': 'The events are seen, yet nothing follows for that driver, so meaningful action is missing.'
} });
repairExercise('safexpert.m1.l1', 'Repeated form-and-manner log violations', { why: {
  'Warn the drivers': 'A warning deals with these few drivers once; nobody is taught or checked, so new violations follow.',
  'Post a reminder': 'A break-room notice doesn\'t show anyone how to log correctly or check that they do.',
  'Wait for the next': 'Waiting lets violations keep piling up and leaves FMCSA to find the problem instead of you.'
} });
repairExercise('safexpert.m1.l1', 'New hires keep arriving with poor records', {
  why: {
    'Policies:': 'Start with the written hiring standard: if it doesn\'t say what record is too poor, anyone gets through.',
    'Qualification:': 'A good standard still fails if records aren\'t checked against it before the driver is hired.',
    'Roles:': 'If anyone can approve an exception, poor records slip through, so find out who signs off.',
    'The drivers\' home': 'Where drivers live doesn\'t explain why poor records pass the hiring check; it isn\'t a cycle process.'
  },
  addOptions: [
    { text: 'Dispatch: which loads new hires get first', correct: false, why: 'Load assignment happens after hiring, so it can\'t explain how drivers with poor records were hired.' },
    { text: 'Maintenance: which trucks new hires are given', correct: false, why: 'Truck assignment matters, but it comes after the hiring decision that let the poor records in.' }
  ]
});
safxTrim('safexpert.m1.l1', 'takeaways', ['Six processes: policies, roles, qualification, training, monitoring, action.']);

/* ---------- M1 L2: Policies, Roles and Authority ---------- */
repairExercise('safexpert.m1.l2', 'Does each feature make a policy work or fail?', {
  why: {
    'Names the owner': 'Someone is accountable, and the backup covers nights, leave and staff changes.',
    '"Drivers should drive': 'Too vague to act on: it doesn\'t say what to do, who decides or when.',
    'Has a review date': 'A set review keeps the policy current when rules, people or equipment change.',
    'Conflicts with what': 'When the policy and dispatch disagree, people follow dispatch, so the policy loses.',
    'Says what to do when': 'It covers the hard case, like a load that can\'t legally run, so nobody improvises.'
  },
  categories: ['Works', 'Fails', 'Looks official, changes little'],
  addItems: [
    { text: 'Signed by every driver at hire', answer: 'Looks official, changes little', why: 'A signature from years ago proves it was handed out, not that anyone can use it on a night shift.' },
    { text: 'Printed on letterhead with the company logo', answer: 'Looks official, changes little', why: 'Looking official doesn\'t make a policy clear, owned or followed; its content does that.' }
  ]
});
repairExercise('safexpert.m1.l2', 'Who typically decides each?', { why: {
  'Driver is not qualified': 'Qualification (medical, license, Clearinghouse) is safety\'s call; dispatch and the driver manager are told.',
  'Truck is out of service': 'Vehicle condition is decided by maintenance with safety, and dispatch is told the truck can\'t run.',
  'Exception to a safety policy': 'Exceptions need a named senior manager, in writing, so they don\'t happen by habit.'
} });
repairExercise('safexpert.m1.l2', 'A driver manager wants an expired-medical driver', { why: {
  'Yes, if the exam is booked': 'A booked exam isn\'t a valid medical card; until it\'s done the driver is still unqualified.',
  'Yes, with the manager': 'Nobody can approve this: qualification is set by regulation, not by a manager\'s signature.',
  'Yes, for a short local': 'Distance doesn\'t matter: an unqualified driver may not drive a CMV, even across town.'
} });
safxTrim('safexpert.m1.l2', 'takeaways', ['Write who decides and who is told.', 'Protect stop-work authority, then review the facts.']);
safxTrim('safexpert.m1.l2', 'tips', ['Test a policy by asking a night-shift coordinator to use it.']);

/* ---------- M2 L1: Leading and Lagging Indicators ---------- */
fixText('safexpert.m2.l1', 'and the numbers can be used once they\'re rates.', 'and even small numbers are reported as a rate, then watched over a rolling 12 months.');
fixCheck('safexpert.m2.l1', 4, 'Leadership wants a dashboard with 30 measures', {
  t: 'scenario',
  q: 'The fleet added 15 trucks in June, and the monthly count of speeding events on your dashboard rose 20%. What do you change on the dashboard?',
  o: ['Show speeding events per 1,000 miles', 'Coach every driver who had an event', 'Drop speeding from the dashboard', 'Compare June with last June instead'],
  a: 0,
  e: 'More trucks drive more miles, so the raw count rises even if driving is no worse. Show events per 1,000 miles next to the count. Coaching everyone reacts before you know there is a problem, dropping the measure hides it, and last June had a smaller fleet too.'
});
safxRepairShared('safexpert.m2.l1', 'Sort each measure.', 'Injuries this quarter', {
  why: {
    'Injuries this quarter': 'It counts people already hurt, so it reports harm after it happens: lagging.',
    'Hard-braking events': 'Hard braking is behavior that comes before a crash, and per 1,000 miles it compares fairly.',
    'Out-of-service orders': 'An out-of-service order is the result of a problem that was already there: lagging.',
    'Pre-trip defects reported': 'Finding and fixing defects before the trip is a check that prevents harm: leading.'
  },
  categories: ['Leading', 'Lagging', 'Not a safety measure'],
  addItems: [
    { text: 'Fuel cost per mile', answer: 'Not a safety measure', why: 'Useful for operations, but it says nothing about crashes or risky behavior, so keep it off the safety dashboard.' },
    { text: 'Revenue per truck per week', answer: 'Not a safety measure', why: 'A business measure: it says nothing about crashes, injuries or the behaviors that cause them.' }
  ]
});
repairExercise('safexpert.m2.l1', 'What does each dashboard measure need?', {
  why: {
    'An owner': 'A named owner acts when the number moves; without one it is decoration.',
    'A response when it moves': 'Decide ahead what happens when it moves, or nothing changes when it does.',
    'Normalized by miles': 'Dividing by miles or inspections lets fleets and months be compared fairly.',
    'As many measures': 'Thirty measures nobody reads hide the signal; five with owners drive action.'
  },
  addOptions: [
    { text: 'A ranking that names the worst drivers', correct: false, why: 'Naming drivers on a dashboard damages trust and stops reporting; coach individuals privately instead.' },
    { text: 'A new measure added each month to keep it fresh', correct: false, why: 'Changing measures every month means no trend can be seen; keep a steady, small set.' }
  ]
});
repairExercise('safexpert.m2.l1', 'Crashes fell this quarter, but speeding events rose', { why: {
  'Good result, but risk': 'Fewer crashes is good, but the leading measures warn that risk is building, so act on coaching now.',
  'Safety is improving': 'It reads only the lagging number and ignores rising speeding and the coaching backlog.',
  'Crashes will certainly': 'Leading signs raise the risk; they don\'t make a crash certain, and overclaiming costs trust.',
  'The data is too mixed': 'Mixed data still says something useful: results are fine, but behavior is getting worse.'
} });
safxTrim('safexpert.m2.l1', 'takeaways', ['Lagging counts harm; leading shows what comes before it.', 'Normalize by miles or inspections.', 'Keep a few measures, each with an owner and a response.']);

/* ---------- M2 L2: Reading Trends and Setting Priorities ---------- */
repairExercise('safexpert.m2.l2', 'Is each a trend worth acting on, or too little data?', {
  why: {
    '2 crashes this month': 'In a 30-truck fleet one or two crashes swing a month; watch the rolling 12-month rate.',
    'Backing incidents up in 9': 'Nine of twelve months is a sustained pattern, not one bad month, so it is worth a plan.',
    'One driver with 3': 'Three events in one day call for coaching that driver, but one person isn\'t a fleet trend.',
    'Rear-ends cause half': 'Half of claim cost over 12 months is a clear concentration of loss to act on first.'
  },
  categories: ['Act on it', 'Too little data yet', 'Coach the person, not a fleet trend'],
  answers: { 'One driver with 3': 'Coach the person, not a fleet trend' },
  addItems: [
    { text: 'A new driver backs into two poles in the first week', answer: 'Coach the person, not a fleet trend', why: 'Two incidents by one new driver point to coaching and a ride-along for that person, not a fleet program.' }
  ]
});
safxTrim('safexpert.m2.l2', 'takeaways', ['Small numbers swing: use rolling 12 months.']);
safxTrim('safexpert.m2.l2', 'tips', ['Keep the same incident definitions year to year.']);

/* ---------- M3 L1: Running a Crash Review Board ---------- */
// CPDP requests are filed in DataQs (fmcsa.dot.gov/crash-preventability-determination-program).
fixText('safexpert.m3.l1', 'and DataQs isn\'t the route for preventability.', 'and DataQs is where a CPDP request is filed, not where a board\'s own finding is reported.');
repairExercise('safexpert.m3.l1', 'Does each practice help or hurt a fair review?', {
  why: {
    'Reviewing forward': 'Video shows what really happened, so the board decides on facts, not on stories.',
    'Using the same written': 'One standard for every crash keeps outcomes consistent, whoever the driver is.',
    'Deciding before the police': 'Deciding without the police report means deciding with key facts missing.'
  },
  categories: ['Helps', 'Hurts', 'Not the board\'s call'],
  addItems: [
    { text: 'Deciding how the crash shows in FMCSA\'s data', answer: 'Not the board\'s call', why: 'Only FMCSA decides that, through a CPDP request filed in DataQs; the board decides coaching and fixes.' },
    { text: 'Deciding who pays under the insurance claim', answer: 'Not the board\'s call', why: 'Liability is settled by the insurers and, if needed, the courts; the board looks for what the company can change.' }
  ]
});
repairExercise('safexpert.m3.l1', 'What should the board have before deciding?', {
  why: {
    'Police report and photos': 'The police report and photos are independent facts gathered at the scene.',
    'Video and ELD': 'Video and ELD or telematics data show speed, time and braking before the crash.',
    'The driver\'s account': 'Hearing the driver is fair and often explains what the video can\'t show.'
  },
  addOptions: [
    { text: 'The reserve the insurer has set on the claim', correct: false, why: 'A reserve is a money estimate for the claim; it says nothing about what the driver could have done.' },
    { text: 'The driver\'s years of service and past awards', correct: false, why: 'Tenure and awards aren\'t facts about this crash; using them makes outcomes depend on seniority.' }
  ]
});
repairExercise('safexpert.m3.l1', 'Does each practice keep the board fair and consistent?', { why: {
  'Same written standard': 'Every driver is judged against the same written standard, so outcomes are consistent.',
  'Outcome depends on': 'Tenure isn\'t evidence; the same facts should get the same outcome for every driver.',
  'Driver can give': 'The driver is heard before the board decides, which is fair and adds facts.'
} });
repairExercise('safexpert.m3.l1', 'The board finds a crash not preventable', { why: {
  'Nothing, unless': 'The board\'s finding is internal; only an accepted CPDP request changes how FMCSA counts the crash.',
  'The crash is removed': 'Not even CPDP deletes it: a not-preventable crash stays listed but is left out of FMCSA\'s crash score.',
  'The police report is amended': 'The police report belongs to the police; the board can\'t change it.',
  'The insurer must close': 'Insurance liability is a separate question; the board\'s finding doesn\'t bind the insurer.'
} });
safxTrim('safexpert.m3.l1', 'takeaways', ['One written standard, facts first, neutral members.', 'Every outcome has actions and a follow-up date.']);
safxTrim('safexpert.m3.l1', 'tips', ['Preserve video and ELD data as soon as a crash is reported.']);
safxTrim('safexpert.m3.l1', 'mistakes', ['Treating the board as a trial.']);

/* ---------- M3 L2: Root Cause and Corrective Action ---------- */
fixCheck('safexpert.m3.l2', 3, 'A crash review says', {
  t: 'scenario',
  q: 'A crash review says "driver followed too closely". What next?',
  o: ['Ask why, until reaching a cause you control', 'Close the review with coaching for the driver', 'Mark it preventable and close the file', 'Send a fleet-wide reminder email'],
  a: 0,
  e: 'Following too closely is a symptom. Ask why (schedule pressure, planning, equipment) and fix what the company controls, alongside coaching. Coaching alone, a preventable ruling or a reminder email all stop at the symptom, so the cause stays.'
});
repairExercise('safexpert.m3.l2', 'Drivers keep missing post-trip defect write-ups', { why: {
  'Send all drivers': 'A reminder fades within weeks and doesn\'t check whether write-ups are actually done.',
  'Post a sign': 'A sign is the weakest control: passive, easy to ignore, and nobody checks the write-ups.'
} });
repairExercise('safexpert.m3.l2', 'Is each a root cause the company can change', {
  why: {
    'Driver followed too closely': 'Following too closely is what happened, not why; keep asking until you reach a cause.',
    'Driver was rushing': 'Rushing is a symptom too: ask what put the driver under time pressure.',
    'Appointments booked': 'Booking and planning are company processes, so planning can add slack.'
  },
  categories: ['Root cause we control', 'Symptom', 'Condition outside our control'],
  addItems: [
    { text: 'Heavy rain on the afternoon of the crash', answer: 'Condition outside our control', why: 'Nobody can change the weather, but we can plan for it, so ask why the plan ignored it.' },
    { text: 'Rush-hour traffic on the interstate', answer: 'Condition outside our control', why: 'Traffic is a condition we can\'t change; the cause we control is scheduling the trip into it.' }
  ]
});
repairExercise('safexpert.m3.l2', 'Which corrective action is written well?', { why: {
  '"Look into planning': '"Look into" has no owner, no date, no action and no way to check it was done.',
  '"Remind dispatch': 'A reminder is a weak control, and this one has no owner, date or check.'
} });
repairExercise('safexpert.m3.l2', 'Which show a corrective action is truly closed?', {
  why: {
    'The change is in place': 'The change has actually been made, not just planned or announced.',
    'A check confirmed': 'Someone verified it works as intended, for example by auditing a sample.',
    'The measure it targeted': 'The number it was meant to move has moved, so the fix worked.',
    'An email announced it': 'An email shows it was announced, not that anything changed.'
  },
  addOptions: [
    { text: 'The owner says it is nearly finished', correct: false, why: 'Nearly finished still leaves the risk in place; keep it open until it is done and checked.' },
    { text: 'The review meeting agreed on it', correct: false, why: 'Agreeing on an action starts it; nothing in the work itself has changed yet.' }
  ]
});
safxTrim('safexpert.m3.l2', 'takeaways', ['"Driver error" starts a review; ask why until you reach a cause you control.', 'Prefer removing the risk and equipment over reminders.']);

/* ---------- M4 L1: Camera and Telematics Coaching ---------- */
repairExercise('safexpert.m4.l1', 'Is each practice good or poor coaching?', {
  why: {
    'Coaching within a few days': 'Soon, private and with the clip, so the driver remembers it and keeps their dignity.',
    'Saving up events': 'Months later the driver can\'t change what already happened; coach within days.'
  },
  categories: ['Good', 'Poor', 'Recognition'],
  addItems: [
    { text: 'Showing a driver\'s good-catch clip at a meeting, with their OK', answer: 'Recognition', why: 'Sharing a good catch, with the driver\'s agreement, rewards safe driving and shows cameras aren\'t only for blame.' },
    { text: 'Thanking a driver whose hard brake avoided a car that cut in', answer: 'Recognition', why: 'A hard brake that avoided a crash is good driving; recognizing it builds trust in the program.' }
  ]
});
repairExercise('safexpert.m4.l1', 'After review, what fits each clip?', { why: {
  'Hard brake: a car cut in': 'The driver kept a good gap and braked in time when a car cut in: a good catch to recognize.',
  'Following distance 2 seconds': 'Two seconds at 65 mph, again and again, is far too close for a truck: a risky pattern to coach.',
  'Hard brake on a pothole': 'The sensor caught a pothole jolt, not risky driving, so there is nothing to coach.',
  'Phone in hand': 'Holding a phone while driving is banned for CMV drivers and highly risky: coach it now.'
} });
repairExercise('safexpert.m4.l1', 'Where may a camera be mounted on the windshield', { why: {
  'Up to 8.5 in': 'Right for safety technology like cameras: up to 8.5 in below the top of the wiper sweep or 7 in above the bottom.',
  'Anywhere the driver prefers': '393.60(e) sets where devices may go, so the driver\'s preference doesn\'t decide it.',
  'In the center': 'The middle of the windshield is in the driver\'s sight lines to the road and signs.'
} });
repairExercise('safexpert.m4.l1', 'What belongs in a footage policy?', {
  why: {
    'What is recorded': 'Drivers and managers need to know exactly what is recorded, and when.',
    'Who may view it': 'Naming who may view footage, and why, limits access to real needs.',
    'How long it is kept': 'A retention period says when footage is deleted, unless a legal hold applies.',
    'Permission for any manager': 'Viewing is for named, trained roles with a reason, not for any manager.'
  },
  addOptions: [
    { text: 'Posting clips in a group chat as warnings', correct: false, why: 'Shaming drivers in public breaks trust and the viewing rules; coach privately instead.' },
    { text: 'Recording inward audio by default, without a legal check', correct: false, why: 'Audio and inward recording rules vary by state; check the law and get legal advice first.' }
  ]
});
safxTrim('safexpert.m4.l1', 'takeaways', ['Mount devices within 393.60(e).', 'Event, review, coach, follow up.', 'Written footage rules; named, trained viewers.']);

/* ---------- M4 L2: Fair, Consistent Responses ---------- */
// Check 3 repeated check 1 (honest error at a confusing yard); it now tests a reckless choice.
fixCheck('safexpert.m4.l2', 3, 'What fits an honest error at a confusing yard', {
  t: 'scenario',
  q: 'Driver 2207 unplugged the road-facing camera for two weeks so no events would be recorded. No crash, no damage. What fits the response matrix?',
  o: ['Discipline per policy: a reckless choice', 'Coaching only, since nothing was damaged', 'Console the driver and fix the mount', 'Coach it as an at-risk shortcut'],
  a: 0,
  e: 'Disabling a safety control on purpose is a reckless choice, so it gets discipline under the written policy, whatever the outcome. Coaching treats it as a drifting habit, consoling treats it as an honest error, and "nothing was damaged" lets luck decide the response.'
});
repairExercise('safexpert.m4.l2', 'Sort each behavior.', { why: {
  'Misread a confusing sign': 'Nobody meant to do it; a confusing sign caused an honest error.',
  'Stopped using a checklist': 'A shortcut that drifted in because nothing bad happened: an at-risk choice.',
  'Driving after drinking': 'Knowingly taking a serious, obvious risk is a reckless choice.',
  'Disabling the camera': 'Deliberately switching off a safety control is a reckless choice.'
} });
repairExercise('safexpert.m4.l2', 'Is each practice consistent?', {
  why: {
    'Same behavior, same response': 'The same choice gets the same response for everyone, which is fair.',
    'Written matrix': 'HR and safety use one written matrix, so answers match across managers.',
    'Favorite drivers': 'The response depends on the person, not on what they did, which is unfair.'
  },
  categories: ['Consistent', 'Inconsistent', 'Set by regulation'],
  addItems: [
    { text: 'Removing a driver from driving after a verified positive drug test', answer: 'Set by regulation', why: 'Removal from safety-sensitive work is required by the drug and alcohol rules; it isn\'t a judgment call.' },
    { text: 'Taking a driver off the road when the medical card has expired', answer: 'Set by regulation', why: 'A driver without a valid medical certificate isn\'t qualified to drive a CMV, so there is nothing to decide.' }
  ]
});
repairExercise('safexpert.m4.l2', 'A driver stopped doing walk-arounds', { why: {
  'Coach and remove': 'An at-risk choice: coach it and fix whatever made the walk-around feel pointless.',
  'Fire the driver': 'Firing is for reckless choices; it is out of proportion for a drifted shortcut.',
  'Console and move on': 'Consoling fits an honest error; skipping walk-arounds was a choice.',
  'Wait for a crash': 'Waiting lets luck decide; the risky choice is already there to coach now.'
} });
repairExercise('safexpert.m4.l2', 'What keeps people reporting problems?', {
  why: {
    'Fair, predictable': 'People report when they trust the response will be fair and predictable.',
    'Recognition for good': 'Recognizing good catches shows that reporting is valued, not punished.',
    'Fixing the system': 'When reports lead to fixes, people see reporting matters and keep doing it.',
    'Punishing every reported': 'Punishing people who report teaches everyone to stay quiet.'
  },
  addOptions: [
    { text: 'Letting the outcome decide the response', correct: false, why: 'If the same mistake is punished only when it ends badly, people hide their near misses.' },
    { text: 'Talking about mistakes but never good catches', correct: false, why: 'Only bad news makes safety feel like blame; recognition is part of what keeps reports coming.' }
  ]
});
safxTrim('safexpert.m4.l2', 'takeaways', ['Honest error, at-risk choice, reckless choice: different responses.', 'Same choice, same response, whatever the outcome.', 'Regulation still sets some outcomes.']);
safxTrim('safexpert.m4.l2', 'tips', ['Write the response matrix and share it with HR.']);

/* ---------- M5 L1: Designing Driver Training ---------- */
// 382.603: 60 min alcohol + 60 min drugs, recurrent not required. 172.704(c)(2): every 3 years.
fixCheck('safexpert.m5.l1', 5, 'Which training must come from a provider', {
  t: 'scenario',
  q: 'Your new terminal manager will make reasonable-suspicion calls for CDL drivers. What training does 49 CFR 382.603 require first?',
  o: ['60 minutes on alcohol and 60 on drugs', 'A 30-minute drug awareness video', 'Hazmat training, renewed every 3 years', 'Leave it to HR, who makes those calls'],
  a: 0,
  e: 'Supervisors who decide reasonable suspicion need at least 60 minutes on alcohol misuse and 60 minutes on drug use (382.603). A short video is too little, hazmat training is a different rule (172.704), and the call belongs to a trained supervisor, not to HR.'
});
repairExercise('safexpert.m5.l1', 'Sort each training.', { why: {
  'Hazmat training for a dock': 'Loading placarded freight makes the worker a hazmat employee, so 172.704 training is required.',
  'ELDT for a new student': 'A first Class A CDL needs entry-level training from a registered provider (Part 380, subpart F).'
} });
repairExercise('safexpert.m5.l1', 'Is each training required by rule or the carrier', {
  why: {
    'Entry-level driver training': 'Required once, before the first Class A CDL test, from a provider on the Training Provider Registry.',
    'Hazmat employee training': 'Required by 49 CFR 172.704 and repeated at least every 3 years.',
    'Reasonable suspicion': 'Required once by 382.603: 60 minutes on alcohol and 60 on drugs; repeats aren\'t required.',
    'Defensive driving': 'A good choice when your data shows the risk, but no rule requires it.',
    'Dock backing': 'Chosen because your loss data shows backing incidents, not because a rule says so.'
  },
  categories: ['Required once', 'Required every 3 years', 'Company choice'],
  answers: { 'Entry-level driver training': 'Required once', 'Hazmat employee training': 'Required every 3 years', 'Reasonable suspicion': 'Required once' },
  addItems: [
    { text: 'Hazmat training for a dispatcher who prepares shipping papers', answer: 'Required every 3 years', why: 'Preparing hazmat shipping papers makes the dispatcher a hazmat employee, so 172.704 training applies and repeats every 3 years.' }
  ]
});
repairExercise('safexpert.m5.l1', 'Which training goal is written as observable behavior?', { why: {
  'Be more aware': 'Awareness happens in someone\'s head; nobody can watch it or check it.',
  'Have a better safety': '"Attitude" is vague: there is nothing a trainer can see or measure.',
  'Understand the importance': 'Understanding isn\'t a behavior; it doesn\'t say what the driver should do.'
} });
repairExercise('safexpert.m5.l1', 'An investigator asks for proof of a securement refresher', {
  why: {
    'Signed sign-in records': 'Dated, signed records show exactly who attended and when.',
    'The content version': 'The version shows exactly what was taught on that date.',
    'Results of a practical': 'A passed practical check shows the skill was learned, not just heard.',
    'A manager\'s statement': 'A statement after the fact isn\'t a record and doesn\'t prove who was trained.'
  },
  addOptions: [
    { text: 'An email inviting drivers to the session', correct: false, why: 'An invitation shows the session was planned, not who attended or what they learned.' },
    { text: 'A photo of the yard on the training day', correct: false, why: 'A photo doesn\'t show who was trained, on what content, or whether they passed.' }
  ]
});
safxTrim('safexpert.m5.l1', 'takeaways', ['ELDT, hazmat and supervisor training are required; most else is choice.', 'Check results in data; keep records.']);
safxTrim('safexpert.m5.l1', 'tips', ['Version your training content so records show exactly what was taught.']);

/* ---------- M5 L2: Mock Audits and Rating Upgrades ---------- */
// 385.17(e): Unsatisfactory (proposed or final) reviewed within 45 days; 30 for passenger / placardable hazmat.
fixText('safexpert.m5.l2', 'FMCSA decides within 45 days for property carriers.', 'For an Unsatisfactory rating, FMCSA reviews it within 45 days (30 days for passenger and placardable hazmat carriers).');
fixCheck('safexpert.m5.l2', 3, 'When does FMCSA decide an upgrade request', {
  t: 'scenario',
  q: 'A dry-van carrier (no hazmat, no passengers) has a proposed Unsatisfactory rating and sends a 385.17 upgrade request with proof. How soon must FMCSA review it?',
  o: ['Within 45 days', 'Within 30 days', 'Within 90 days', 'Within 1 year'],
  a: 0,
  e: '385.17(e): for a proposed or final Unsatisfactory rating, FMCSA reviews the request within 45 days for most carriers. 30 days applies to passenger and placardable hazmat carriers, which this carrier isn\'t; 90 days and a year aren\'t in the rule.'
});
repairExercise('safexpert.m5.l2', 'Grade each finding.', { why: {
  'Driver used without': 'Letting a driver with no valid CDL drive is acute: even one case must be fixed at once.',
  'Missing pre-employment': 'Keeping driving-record inquiries in the DQ file is a critical rule; missing in many files sampled is a pattern.',
  'One DVIR signed': 'A single paperwork slip is minor: fix it, but it isn\'t a pattern or an acute violation.'
} });
// Part 385 Appendix B lists 391.51(b)(2) (driving-record inquiries in the DQ file) as critical.
safxRenameItem('safexpert.m5.l2', 'Grade each finding.', 'Missing pre-employment', 'Missing pre-employment driving record inquiries in many files');
repairExercise('safexpert.m5.l2', 'Is each response strong or weak in an upgrade request?', {
  why: {
    '"Drivers were told"': 'A claim with no proof: FMCSA needs records showing the change is in place.',
    'Monthly log audit': 'Dated audit results and discipline records are evidence that the HOS controls now work.',
    '"Inspections done"': 'Saying it is done isn\'t proof; send the inspection reports themselves.',
    'Reports for every unit': 'Reports prove the inspections, and the tracker and owner show it won\'t lapse again.'
  },
  categories: ['Strong', 'Weak', 'False: never send'],
  addItems: [
    { text: 'Annual inspection reports written this week but dated last year', answer: 'False: never send', why: 'Back-dated records are falsification; date corrections today and explain the gap.' },
    { text: 'Log audit sheets filled in now for months nobody audited', answer: 'False: never send', why: 'Inventing audit results that never happened is a false record, far worse than the original finding.' }
  ]
});
repairExercise('safexpert.m5.l2', 'A mock audit finds a missing 2023 road test record', { why: {
  'Fix it now': 'Doing it now, dated today, with a note on the gap is an honest correction.',
  'Create a record dated 2023': 'A record made now but dated 2023 is a false record: falsification.',
  'Remove the driver': 'Dropping the file from the sample hides the gap instead of fixing it.',
  'Leave it; it\'s old': 'An old gap is still a gap: the driver still has no road test record on file.'
} });
safxTrim('safexpert.m5.l2', 'takeaways', ['Acute and critical first.', 'Upgrade with a plan and proof; never back-date.']);

/* ---------- M5 L3: Losses, Insurance and Reporting Up ---------- */
repairExercise('safexpert.m5.l3', 'What do you look for in a loss run?', {
  why: {
    'Clusters by type': 'Clusters by type, terminal or season show where losses keep coming from.',
    'A few large claims': 'Size matters: a few large claims need different fixes than many small ones.',
    'Old open claims': 'Old open claims with growing reserves can turn into large losses.',
    'The insurer\'s office': 'Where the insurer\'s office is tells you nothing about your losses.'
  },
  addOptions: [
    { text: 'Raw claim counts compared across years, without miles', correct: false, why: 'Counts rise when the fleet drives more; compare claims per million miles instead.' },
    { text: 'Last year\'s premium, to predict next year\'s', correct: false, why: 'A loss run is a claim history; premiums depend on the insurer and the market.' }
  ]
});
repairExercise('safexpert.m5.l3', 'Does each belong in a one-page report to leadership?', { why: {
  '3 to 5 measures': 'A few measures with trends give leadership a clear picture at a glance.',
  'The biggest risk now': 'Naming the top risk and why focuses the discussion on what matters most.',
  'Your ask, with the cost': 'An ask with the cost of doing nothing gives leadership a decision to make.',
  'Every claim detail': 'A full year of claim detail won\'t fit on a page and buries the point.',
  'A promised premium cut': 'Premiums depend on the insurer and the market, so don\'t promise one.'
} });
repairExercise('safexpert.m5.l3', 'How do you frame an ask for camera kits?', { why: {
  'Cost of kits vs cost': 'Comparing kit cost with the cost of the loss trend speaks leadership\'s language: cost and risk.',
  'Every other carrier': 'What other carriers do doesn\'t show the cost or risk to your company.',
  'Drivers would like them': 'Driver preference isn\'t a business case; leadership decides on cost and risk.',
  'It will certainly cut': 'Premiums are the insurer\'s and the market\'s call, so never promise a cut.'
} });
safxTrim('safexpert.m5.l3', 'takeaways', ['Read loss runs for patterns, size and open claims.', 'Report trends, top risk, actions and a clear ask.']);
