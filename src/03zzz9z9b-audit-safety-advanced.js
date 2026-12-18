/* ===========================================================================
   AUDIT: SAFETY & COMPLIANCE ADVANCED (December 2026)
   Accuracy, beginner-clarity and exercise repairs for the `safadvanced`
   track, checked against the current eCFR text and FMCSA pages (December
   2026). Runs after the lesson depth module and before the final
   plain-language pass, so the text matched here has no abbreviation links yet.

   - Facts: refusal decisions (40.355), who reports to the Clearinghouse
     (382.705), CDL medical certification on the CDLIS MVR since June 2025
     (391.51), the MCS-150 schedule (390.19), the 2026 DataQs rules (phased
     in by the states), upgrade and review timing (385.15, 385.17).
   - Clarity: MVR and PSP defined where hiring starts; checks reworded where
     the question or its explanation was vague.
   - Exercises: short explanations rewritten, plausible wrong options added,
     third categories where a real middle case exists.
   - Duplicate takeaways, tips and mistakes added by the depth module removed.
   =========================================================================== */
(function auditSafetyAdvanced() {
  const T = 'safadvanced';
  const k = (key) => `${T}.${key}`;
  // Two exercises in one lesson can share a prompt; repair the nth (0-based).
  const repairNth = (key, prompt, n, spec) => {
    const hits = auditExercises(lessonAt(k(key))).filter((x) => x.prompt === prompt);
    if (!hits[n]) throw new Error(`repairNth ${key}: no exercise #${n} with prompt "${prompt}"`);
    const ex = hits[n];
    ex.prompt = `\u0000${prompt}`;
    try { repairExercise(k(key), ex.prompt, spec); } finally { ex.prompt = prompt; }
  };
  const fix = (key, prompt, spec) => repairExercise(k(key), prompt, spec);
  // Replace one table row in the lesson body, found by its first cell.
  const setRow = (key, first, row) => {
    const rows = [];
    const walk = (x) => {
      if (Array.isArray(x)) { x.forEach(walk); return; }
      if (!x || typeof x !== 'object') return;
      if (x.table && Array.isArray(x.table.rows)) x.table.rows.forEach((r) => { if (r[0] === first) rows.push(r); });
      Object.values(x).forEach(walk);
    };
    walk(lessonAt(k(key)).body);
    if (rows.length !== 1) throw new Error(`setRow ${key}: ${rows.length} rows start "${first}"`);
    rows[0].splice(0, rows[0].length, ...row);
  };
  // Remove a repeated line (the last copy when it is an exact duplicate).
  const drop = (key, field, text) => {
    const list = lessonAt(k(key))[field] || [];
    const i = list.lastIndexOf(text);
    if (i < 0) throw new Error(`drop ${key}.${field}: "${text}" not found`);
    list.splice(i, 1);
  };

  /* ---------- Facts and clarity in text and checks ---------- */
  fixText(k('m2.l1'), 'In November, only 30% of the drug rate is done. You:',
    'It is November, and random drug tests so far cover only 30% of the average pool, against the 50% minimum. You:');
  fixText(k('m2.l2'), '382.603: a trained supervisor, based on specific, contemporaneous observations.',
    'Only a supervisor with the 60 + 60 minutes of training may decide, based on specific signs seen now (382.307 and 382.603). A coworker, a dispatcher who only hears a voice, or a doctor doesn\'t qualify.');
  fixText(k('m2.l2'), 'The MRO or collector determines most refusals, including medical explanations.',
    'Don\'t call it a refusal on the spot. The DER sends the driver to a doctor acceptable to the MRO, and the MRO decides whether there is a real medical reason. Letting them leave or accepting the reason skips that step.');
  fixText(k('m3.l2'), 'How many review stages does every state use for DataQs since 2026?',
    'Under FMCSA\'s 2026 rules, how many review stages must a state offer a DataQs request?');
  fixText(k('m3.l2'), 'Since 2026, every state uses a three-stage review for DataQs.',
    'FMCSA\'s April 2026 rules require three stages: an initial review, a reconsideration by independent experts, and a final review by a senior official or panel. States are phasing them in as a condition of their safety grants.');
  setRow('m3.l3', 'Ask for an upgrade', ['Ask for an upgrade', 'Any time; FMCSA decides within 45 days', 'Any time; FMCSA decides within 30 days']);
  setRow('m3.l3', 'Ask for administrative review (error)', ['Ask for administrative review (error)', 'Within 90 days; within 15 days to be decided before day 61', 'Within 90 days; within 15 days to be decided before day 46']);
  fixCheck(k('m3.l3'), 3, 'A hazmat carrier gets a proposed Unsatisfactory', {
    q: 'A hazmat carrier gets a proposed Unsatisfactory rating and believes FMCSA counted one violation twice. When should it ask for administrative review?',
    o: ['Within 15 days, so FMCSA can decide in time', 'By day 90, since that is the outer limit', 'Only after the rating becomes final', 'After an upgrade request is turned down'],
    a: 0,
    e: 'Administrative review is for an error in the rating, and the rule allows 90 days (385.15). After a proposed Unsatisfactory, ask within 15 days so FMCSA can decide before the ban starts on day 46 for a hazmat carrier. Waiting for the final rating or for an upgrade refusal loses that time.'
  });
  fixText(k('m4.l1'), 'A new property carrier got its USDOT number in March 2026. It last updated its MCS-150 in March 2026.',
    'A new property carrier got a USDOT number ending in 43 and began operating in March 2026, filing its first MCS-150 that month.');
  fixText(k('m4.l1'), 'Update every 24 months and whenever key information, such as power units, changes.',
    'Going from 10 to 25 trucks is key information: update now instead of waiting for the 24-month date, because FMCSA\'s safety scores use the number of power units and mileage.');
  fixText(k('m4.l1'), 'The MCS-150 is updated every 24 months, and whenever the information changes (390.19).',
    'The MCS-150 is updated every 24 months, in a month set by the USDOT number (390.19), and FMCSA asks for an update whenever key information changes.');
  fixText(k('m1.l2'), 'Testing records are confidential and kept separately under Part 382.',
    'Part 382 requires testing records to be kept in a secure place with controlled access (382.401), apart from other files.');
  fixText(k('m5.l2'), 'Endorsement, papers with emergency number, placards, ERG info, route rules.',
    'Endorsement, papers with emergency number, placards, emergency response information, route rules.');
  fixText(k('m6.l1'), 'The job is to apply them the same way to every applicant.',
    'The job is to apply them the same way to every applicant. Three records are read together: the **[[MVR]]** (each state\'s driving record), the **[[PSP]]** (FMCSA\'s report of the last 5 years of crashes and 3 years of roadside inspections) and the replies from previous employers.');
  fixText(k('m6.l3'), 'Certificate and Registry check',
    'CDL driver: medical status on the CDLIS MVR (since June 2025). Non-CDL: certificate and Registry check');
  fixText(k('m6.l3'), 'Medical + Registry: March 28.', 'Medical status on CDLIS MVR: March 28.');

  /* ---------- Duplicate lines from the depth module ---------- */
  [
    ['m1.l1', 'takeaways', 'Fatality: always. Injury or tow: only with a citation to our driver.'],
    ['m1.l1', 'takeaways', 'Alcohol within 2 h, stop at 8; drugs stop at 32.'],
    ['m1.l1', 'takeaways', 'Record times, the decision, who made it and any delay.'],
    ['m1.l2', 'takeaways', 'The register is the minimum: date, place, driver, injuries, hazmat; 3 years.'],
    ['m1.l2', 'takeaways', 'A crash file holds evidence collected the same day.'],
    ['m1.l3', 'takeaways', 'Internal review drives coaching; CPDP affects FMCSA data.'],
    ['m1.l3', 'takeaways', 'Check eligibility, then file with evidence.'],
    ['m1.l3', 'mistakes', 'Filing without evidence.'],
    ['m2.l1', 'takeaways', '2026: 50% drugs, 10% alcohol of the average pool.'],
    ['m2.l1', 'takeaways', 'Spread through the year; equal chance; straight to the site.'],
    ['m2.l1', 'tips', 'Check the running rate every quarter.'],
    ['m2.l2', 'takeaways', 'Reasonable suspicion: trained supervisor, specific observations, now.'],
    ['m2.l2', 'takeaways', 'Refusals are violations; impaired drivers never drive.'],
    ['m2.l2', 'tips', 'Keep a list of trained supervisors per terminal.'],
    ['m2.l2', 'mistakes', 'Testing on a rumor.'],
    ['m2.l3', 'takeaways', 'Remove at once, give a SAP list, report to the Clearinghouse.'],
    ['m2.l3', 'takeaways', 'Rehiring is company policy.'],
    ['m2.l3', 'mistakes', 'Letting a driver finish a load after a verified positive.'],
    ['m3.l1', 'takeaways', 'Seven BASICs, 24 months of data, recent and severe weigh more.'],
    ['m3.l1', 'takeaways', 'The SMS redesign is approved but not live: check FMCSA.'],
    ['m3.l1', 'mistakes', 'Trusting vendor claims about SMS changes.'],
    ['m3.l2', 'takeaways', 'Review the profile monthly; match to your records.'],
    ['m3.l2', 'takeaways', 'DataQs fixes errors, not real violations.'],
    ['m3.l2', 'takeaways', 'Short, documented requests succeed.'],
    ['m3.l2', 'tips', 'Log every request and decision date.'],
    ['m3.l2', 'mistakes', 'Filing to remove real violations.'],
    ['m3.l3', 'takeaways', 'Interventions: warning letter, offsite, onsite.'],
    ['m3.l3', 'takeaways', 'Acute counts once; critical counts in a pattern.'],
    ['m3.l3', 'takeaways', 'Unsatisfactory: prohibited from day 61 (46 hazmat/passenger); upgrade any time; review within 90 days.'],
    ['m4.l1', 'takeaways', 'DQ, D&A, HOS, maintenance, register, insurance.'],
    ['m4.l1', 'takeaways', 'New entrants: 18 months, audit within 12; some failures are automatic.'],
    ['m4.l1', 'takeaways', 'Update the MCS-150 every 24 months.'],
    ['m4.l2', 'takeaways', 'DQ: employment + 3 years. RODS: 6 months. DVIR: 3 months.'],
    ['m4.l2', 'takeaways', 'A legal hold overrides every period.'],
    ['m4.l2', 'tips', 'Review the map every January.'],
    ['m4.l2', 'mistakes', 'Destroying records tied to an open claim.'],
    ['m5.l1', 'takeaways', 'Total WLL at least half the cargo weight.'],
    ['m5.l1', 'takeaways', 'Count tie-downs by length and weight; some cargo has its own rules.'],
    ['m5.l1', 'takeaways', 'Check within 50 miles, then every 3 h/150 mi or duty change.'],
    ['m5.l2', 'takeaways', 'Hazmat employees train within 90 days and every 3 years.'],
    ['m5.l2', 'takeaways', 'The shipper classifies; the carrier checks.'],
    ['m5.l2', 'mistakes', 'Forgetting office staff who prepare papers.'],
    ['m5.l3', 'takeaways', 'Coercion: FMCSA within 90 days. Retaliation: OSHA (STAA) within 180 days.'],
    ['m5.l3', 'takeaways', 'Inside: thank, record, investigate, fix, protect.'],
    ['m5.l3', 'takeaways', 'Watch for retaliation after every report.'],
    ['m5.l3', 'tips', 'Compare a reporter\'s loads and miles before and after.']
  ].forEach(([key, field, text]) => drop(key, field, text));

  /* ---------- Exercise repairs ---------- */
  // m1.l1 Post-accident testing
  repairNth('m1.l1', 'Is a post-accident test required?', 0, {
    categories: ['Alcohol and drug test', 'Drug test only', 'No test'],
    answers: { 'A pedestrian died': 'Alcohol and drug test', 'Car towed; our driver cited': 'Alcohol and drug test' },
    why: {
      'A pedestrian died': 'A death always requires both tests, whether or not our driver was cited, done inside the time limits.',
      'Car towed; our driver cited': 'A vehicle towed away plus a citation to our driver for a moving violation requires both tests.',
      'Car driver treated at hospital': 'An injury treated away from the scene needs a citation to our driver; here the other driver was cited.',
      'Our truck towed after hitting ice': 'A tow without a citation to our driver doesn\'t require a test; record the decision anyway.'
    },
    addItems: [
      { text: 'Injury crash; our driver cited 14 hours later', answer: 'Drug test only', why: 'The 8-hour alcohol limit has passed but the 32-hour drug limit hasn\'t: drug test, and record why no alcohol test.' },
      { text: 'Fatal crash reported to safety 10 hours late', answer: 'Drug test only', why: 'Too late for alcohol after 8 hours, still inside 32 hours for drugs. Record why alcohol wasn\'t tested.' }
    ]
  });
  repairNth('m1.l1', 'Is a post-accident test required?', 1, {
    categories: ['Required', 'Not required: no citation', 'Not a DOT accident'],
    answers: { 'Injury treated away, no citation': 'Not required: no citation', 'Tow for disabling damage, other driver cited': 'Not required: no citation' },
    why: {
      'A death, no citation': 'A death always requires post-accident testing, whatever the citation or fault looks like.',
      'Injury treated away, our driver cited': 'An injury treated away from the scene plus a citation to our driver requires the tests.',
      'Injury treated away, no citation': 'Without a citation to our driver, an injury crash doesn\'t require a test; record the decision.',
      'Tow for disabling damage, our driver cited': 'A vehicle towed for disabling damage plus a citation to our driver requires the tests.',
      'Tow for disabling damage, other driver cited': 'Only a citation to our driver counts; a citation to the other driver doesn\'t trigger our test.'
    },
    addItems: [
      { text: 'Bumpers scraped, both cars driven away, our driver cited', answer: 'Not a DOT accident', why: 'Nobody hurt and no tow means it isn\'t a DOT accident, so the citation alone requires no test.' },
      { text: 'Mirror clipped at a dock, nobody hurt, no tow', answer: 'Not a DOT accident', why: 'No death, injury or tow, so it isn\'t a DOT accident; log it in the company\'s own crash log.' }
    ]
  });
  fix('m1.l1', 'What goes in the decision record?', {
    why: {
      'Time of the crash': 'The crash time starts the 2-hour, 8-hour and 32-hour clocks, so every deadline is measured from it.',
      'What was known when you decided': 'Shows the basis for the decision, such as whether a citation had been issued at that time.',
      'Who decided and when': 'Names the person accountable, so an auditor can see the call was made on time.',
      'Why a test was late or not done': 'The rule requires a written reason when an alcohol test is past 2 hours or a test isn\'t done.',
      'Your guess at who caused the crash': 'Fault doesn\'t decide testing; the triggers do, so a guess about blame doesn\'t belong here.'
    },
    addOptions: [
      { text: 'The driver\'s full medical history', correct: false, why: 'Medical history isn\'t part of a testing decision and is private, so keep it out of the record.' },
      { text: 'The insurer\'s estimate of the damage cost', correct: false, why: 'Damage cost doesn\'t decide testing; only a death, an injury, a tow and a citation do.' }
    ]
  });
  fix('m1.l1', 'Police did a breath test at the scene.', {
    why: {
      'Get the results': 'Police tests at the scene can stand in for ours when they meet the rule (382.303(i)), so get the results.',
      'Ignore them': 'Police alcohol or drug tests can substitute when they meet the rule, so don\'t ignore them.',
      'Skip all testing': 'Don\'t skip yet: first get the results and check they meet the rule; otherwise test as normal.',
      'Ask the driver': 'The driver\'s word isn\'t a record; get the actual results from the police agency.'
    }
  });

  // m1.l2 Accident register and crash files
  fix('m1.l2', 'Which belong in the crash file?', {
    why: {
      'Dash camera clip': 'Key evidence of what happened; save it the same day, before the camera system overwrites it.',
      'Driver statement written': 'Memory fades fast, so a same-day statement in the driver\'s own words is the most reliable.',
      'Maintenance records': 'They show the truck\'s condition before the crash, such as recent brake work or open defects.'
    },
    addOptions: [
      { text: 'Only the clips that show our driver in a good light', correct: false, why: 'Keeping only helpful evidence looks like hiding the rest; save every clip, good or bad.' },
      { text: 'The truck\'s fuel receipts from last year', correct: false, why: 'Year-old fuel receipts say nothing about how this crash happened, so they don\'t belong in the file.' }
    ]
  });
  fix('m1.l2', 'Where does each go?', {
    categories: ['Accident register', 'Crash file only', 'Kept separately (confidential)'],
    why: {
      'Number of injuries': 'The register must record the number of injuries and deaths for each accident (390.15).',
      'Dash camera video': 'Video is evidence for the crash file; the register holds only the facts the rule lists.',
      'Date, city and state': 'The date and the place, city and state, are required fields in the accident register (390.15).',
      'Driver statement': 'A statement is evidence kept in the crash file; the register holds only the listed facts.',
      'Hazmat released': 'A hazmat release, other than fuel from the truck\'s own tanks, is a register field (390.15).'
    },
    addItems: [
      { text: 'Post-accident drug test result', answer: 'Kept separately (confidential)', why: 'Testing records stay in the secure drug and alcohol file, never in the register or the crash file.' },
      { text: 'Post-accident alcohol test result', answer: 'Kept separately (confidential)', why: 'Alcohol results are testing records too, so they go in the confidential file with limited access.' }
    ]
  });
  fix('m1.l2', 'What must happen the same day?', {
    why: {
      'Save the camera clip': 'Camera systems often overwrite video after a few days, so save the clip the same day.',
      'Driver statement in their own words': 'Memory fades fast; a same-day statement in the driver\'s own words is the best record.',
      'Download ELD data': 'Download the ELD data the same day so the hours and driving record around the crash are kept.',
      'Decide who pays': 'Who pays is for insurers and lawyers later; it isn\'t same-day evidence work.'
    },
    addOptions: [
      { text: 'Wait for the police report before saving anything', correct: false, why: 'The police report can take weeks; video and data may be gone by then, so save them now.' },
      { text: 'Decide whether to discipline the driver', correct: false, why: 'Discipline comes after the facts and the preventability review, not on the day of the crash.' }
    ]
  });
  fix('m1.l2', 'A lawsuit is likely. Maintenance wants to scrap', {
    why: {
      'Keep it, tagged': 'The damaged part is evidence; tag and store it so nothing is destroyed while a lawsuit is likely.',
      'Scrap it after photos': 'Photos don\'t replace the part; experts may need to examine it, so keep it.',
      'Let maintenance decide': 'When a lawsuit is likely, a legal hold covers the part; safety keeps it, not maintenance.',
      'Sell it for scrap': 'Selling evidence destroys it; with a lawsuit likely, the bumper must be kept and tagged.'
    }
  });

  // m1.l3 Preventability and CPDP
  fix('m1.l3', 'Which question does each belong to?', {
    categories: ['Internal review', 'FMCSA CPDP', 'Neither: other rules decide'],
    why: {
      'Could our driver': 'The internal review asks whether our driver could reasonably have prevented it, which drives coaching.',
      'Should it count': 'Whether a crash counts in the Crash Indicator is FMCSA\'s CPDP decision, not an internal one.',
      'Was following distance': 'Following distance is a reasonable-driver question for the internal review and coaching.',
      'Is the crash type eligible': 'CPDP accepts only its 21 eligible crash types, so eligibility is a CPDP question.'
    },
    addItems: [
      { text: 'Is a post-accident drug test required?', answer: 'Neither: other rules decide', why: 'Testing depends on a death, injury, tow and citation (382.303), not on any preventability review.' },
      { text: 'Does the crash go in the accident register?', answer: 'Neither: other rules decide', why: 'The register follows the DOT accident definition, whatever either review decides about preventability.' }
    ]
  });
  fix('m1.l3', 'What makes a CPDP request strong?', {
    why: {
      'Police report': 'Required for a CPDP request, and it gives independent facts about how the crash happened.',
      'Video': 'Video shows directly what happened and is often the strongest evidence in a request.',
      'Photos': 'Photos show the damage and the scene, which supports the crash type and how it happened.',
      'A letter about': 'Experience isn\'t evidence about this crash; reviewers decide on what happened, not on the driver\'s record.'
    },
    addOptions: [
      { text: 'Our safety analyst\'s opinion that it wasn\'t preventable', correct: false, why: 'An opinion without documents adds little; reviewers decide on the police report, photos and video.' },
      { text: 'Filing the same request twice to be noticed', correct: false, why: 'Duplicate requests don\'t help; one complete request with documents is what gets decided.' }
    ]
  });
  fix('m1.l3', 'FMCSA finds a crash not preventable.', {
    why: {
      'Noted on the record': 'The crash stays listed, is marked not preventable, and is removed from the Crash Indicator calculation.',
      'The crash is erased': 'It isn\'t erased: the crash stays on the record, noted as not preventable.',
      'The insurer must pay': 'CPDP only changes FMCSA\'s data; who pays a claim is decided by insurers and courts.',
      'The police report is changed': 'FMCSA can\'t change a police report; the CPDP finding is added to FMCSA\'s own record.'
    }
  });

  // m2.l1 Random selection
  fix('m2.l1', 'Correct practice or a problem?', {
    categories: ['Correct', 'Problem: not random', 'Problem: not sent right away'],
    answers: { 'Dispatch picks drivers': 'Problem: not random', 'A selected driver is told to report': 'Problem: not sent right away' },
    addItems: [
      { text: 'The safety manager leaves out drivers they think are clean', answer: 'Problem: not random', why: 'Choosing who to leave out by opinion breaks the equal chance every driver must have each time.' },
      { text: 'A driver notified at 09:00 is allowed to go after lunch', answer: 'Problem: not sent right away', why: 'Once notified, the driver goes straight to the site; a delay of hours gives time to prepare.' }
    ]
  });
  fix('m2.l1', 'Is each a valid reason to skip a selected driver?', {
    categories: ['Valid skip, documented', 'Test on return, same period', 'Not valid'],
    answers: { 'On long-term medical leave': 'Valid skip, documented', 'No longer employed': 'Valid skip, documented' },
    why: {
      'On long-term medical leave': 'A driver away for the whole selection period can be skipped, with the reason documented.',
      'No longer employed': 'A driver who has left the company is no longer in the pool; document the reason.',
      'On a load': 'Being on a load isn\'t a reason; plan the load around the test and send the driver.',
      'Tested last month': 'Every driver has an equal chance at every selection, even if tested recently.'
    },
    addItems: [
      { text: 'On vacation until Thursday; the period ends next month', answer: 'Test on return, same period', why: 'A driver away for only part of the period is tested on return, inside the same selection period.' },
      { text: 'Off sick for two days this week', answer: 'Test on return, same period', why: 'A short absence isn\'t a skip; test the driver when they\'re back, before the period ends.' }
    ]
  });
  fix('m2.l1', 'Which keep random testing valid?', {
    why: {
      'Selections spread': 'Spreading tests through the year keeps them unpredictable, so drivers can\'t guess when they\'re next.',
      'Equal chance': 'Every driver has the same chance at each selection, even if tested before.',
      'Straight to the site': 'Going straight to the site once notified keeps the test unannounced and fair.',
      'Supervisor picks': 'A person choosing breaks randomness; selection must be scientifically valid, such as a random-number generator.'
    },
    addOptions: [
      { text: 'Removing drivers already tested this year from the pool', correct: false, why: 'Tested drivers stay in the pool; removing them breaks the equal chance at every selection.' },
      { text: 'Announcing the test week so drivers can plan', correct: false, why: 'Announced tests aren\'t random; drivers learn of a selection only when they must go.' }
    ]
  });
  fix('m2.l1', 'What records prove the program?', {
    why: {
      'Pool lists': 'Pool lists show which drivers were covered and the average pool size that sets the rate.',
      'Selection lists': 'Selection lists show who was picked each time, proving the selections were made.',
      'Reasons any selected': 'Each skipped driver needs a documented, legitimate reason, such as long-term leave or leaving the company.',
      'The rate calculation': 'The calculation shows the tests done met 50% for drugs and 10% for alcohol of the average pool.',
      'Driver home addresses': 'Home addresses say nothing about selection or testing, so they don\'t prove the program.'
    },
    addOptions: [
      { text: 'Dispatch notes on which drivers were easiest to spare', correct: false, why: 'Notes on who could be spared suggest selection wasn\'t random; they hurt the program\'s case.' },
      { text: 'Each driver\'s annual performance review', correct: false, why: 'Performance reviews aren\'t testing records and say nothing about random selection or rates.' }
    ]
  });

  // m2.l2 Reasonable suspicion and refusals
  fix('m2.l2', 'Reasonable suspicion or not?', {
    categories: ['Reasonable suspicion', 'Not enough', 'A different test applies'],
    why: {
      'A trained supervisor sees slurred': 'A trained supervisor saw specific signs now: slurred speech and the smell of alcohol.',
      'An anonymous caller': 'A call isn\'t a trained supervisor\'s own observation; it can prompt a supervisor to look, nothing more.',
      'The driver had a crash last month': 'Past history isn\'t a present observation, so it can\'t support reasonable suspicion.',
      'A trained supervisor sees dilated': 'Specific, present signs seen by a trained supervisor are a valid basis for testing.'
    },
    addItems: [
      { text: 'The driver was in a fatal crash an hour ago', answer: 'A different test applies', why: 'A fatal crash calls for a post-accident test under its own rule, not reasonable suspicion.' },
      { text: 'The driver\'s name came up in today\'s random draw', answer: 'A different test applies', why: 'A random selection is tested under the random program, with no suspicion needed.' }
    ]
  });
  fix('m2.l2', 'Is each a basis for reasonable suspicion?', {
    categories: ['Basis', 'Not enough: rumor or tip', 'Not enough: observer not trained'],
    answers: { 'Anonymous tip': 'Not enough: rumor or tip', 'Rumor from another driver': 'Not enough: rumor or tip' },
    why: {
      'Trained supervisor sees unsteady': 'Specific, present signs seen by a trained supervisor: a valid basis for a test.',
      'Anonymous tip': 'A text tip isn\'t an observation; a trained supervisor would have to see signs first.',
      'Rumor from another driver': 'A rumor isn\'t a present, specific observation by a trained supervisor.',
      'Trained supervisor hears slurred': 'Slurred speech heard in person by a trained supervisor is a specific, present observation.'
    },
    addItems: [
      { text: 'Untrained dispatcher smells alcohol on the driver', answer: 'Not enough: observer not trained', why: 'The observer must be a trained supervisor; the dispatcher should get one to observe the driver now.' },
      { text: 'Coworker sees the driver stumble in the yard', answer: 'Not enough: observer not trained', why: 'A coworker isn\'t a trained supervisor; ask a trained supervisor to observe the driver.' }
    ]
  });
  fix('m2.l2', 'Is each a refusal?', {
    categories: ['Refusal: employer decides', 'Refusal: MRO verifies', 'Not a refusal'],
    answers: { 'Leaves before': 'Refusal: employer decides', 'Substitutes a sample': 'Refusal: MRO verifies', 'Doesn\'t show up': 'Refusal: employer decides' },
    why: {
      'Leaves before': 'Leaving before the test is complete is a refusal (40.191); the employer\'s DER makes that call.',
      'Substitutes a sample': 'A substituted sample is a refusal, and the MRO verifies it from the lab result.',
      'Can\'t give a sample': 'When the MRO finds a real medical reason, the shortfall isn\'t a refusal.',
      'Doesn\'t show up': 'Not showing up in a reasonable time after being told is a refusal; the employer decides it.'
    },
    addItems: [
      { text: 'Lab finds the sample adulterated', answer: 'Refusal: MRO verifies', why: 'An adulterated (tampered) sample is a refusal, verified by the MRO from the lab\'s findings.' },
      { text: 'Collector cancels the test over their own paperwork error', answer: 'Not a refusal', why: 'A collector\'s mistake isn\'t the driver\'s refusal; the test is cancelled and done again if needed.' }
    ]
  });
  fix('m2.l2', 'How does a driver who seems impaired get to the site?', {
    why: {
      'Someone else drives them': 'A driver who may be impaired must never drive; someone else takes them to the site.',
      'They drive themselves slowly': 'Driving slowly is still driving; a possibly impaired driver must not drive at all.',
      'They wait an hour': 'Waiting doesn\'t prove they\'re fit and delays the test; someone else drives them now.',
      'They drive the company pickup': 'Any vehicle counts: a possibly impaired driver mustn\'t drive a pickup either.'
    }
  });

  // m2.l3 Violations and return-to-duty
  fix('m2.l3', 'Does each start the return-to-duty process?', {
    categories: ['Violation', 'Off duty 24 h, not a violation', 'Not a violation'],
    why: {
      'Verified positive': 'A positive verified by the MRO is a violation that starts return-to-duty.',
      'Alcohol result of 0.04': 'An alcohol result of 0.04 or more is a violation that starts return-to-duty.',
      'Refusal to test': 'A refusal is treated as a violation, just like a positive result.',
      'Negative drug test': 'A negative result is no violation, and the driver goes on working as normal.'
    },
    addItems: [
      { text: 'Alcohol result of 0.03', answer: 'Off duty 24 h, not a violation', why: '0.02 to 0.039 isn\'t a violation, but keeps the driver off safety-sensitive work for at least 24 hours.' },
      { text: 'Alcohol result of 0.02', answer: 'Off duty 24 h, not a violation', why: '0.02 is the bottom of that range: no return-to-duty, but at least 24 hours off safety-sensitive work.' }
    ]
  });
  fix('m2.l3', 'A driver completed return-to-duty and asks to come back.', {
    why: {
      'No; rehiring is company policy': 'The rules don\'t require rehiring; it is the carrier\'s own policy decision after return-to-duty.',
      'Yes; the rules require it': 'No rule requires rehiring a driver who completed return-to-duty; it is company policy.',
      'Yes, after a 30-day wait': 'There is no 30-day rule; whether to rehire is up to company policy.',
      'No; they can never drive again': 'They can drive again once return-to-duty is done, for any carrier willing to hire them.'
    }
  });

  // m3.l1 BASICs
  fix('m3.l1', 'Which BASIC does the violation feed?', {
    why: {
      'Speeding': 'Speeding is a driving behavior, so it feeds the Unsafe Driving BASIC.',
      'Driving past the 14-hour': 'Driving past the 14-hour window is an hours-of-service violation, so it feeds HOS Compliance.',
      'Brake out of adjustment': 'A brake out of adjustment is a vehicle defect, so it feeds Vehicle Maintenance.',
      'Expired medical': 'An expired medical certificate is a driver qualification problem, so it feeds Driver Fitness.'
    }
  });
  fix('m3.l1', 'Which BASIC does each feed?', {
    why: {
      'Hand-held phone': 'Using a hand-held phone while driving is a driving behavior, so it feeds Unsafe Driving.',
      'False log': 'A false log is an hours and logs problem, so it feeds HOS Compliance.',
      'Tire tread': 'Worn tire tread is a vehicle defect, so it feeds Vehicle Maintenance.',
      'No valid CDL': 'Driving without a valid CDL for the vehicle is a licensing problem, so it feeds Driver Fitness.',
      'No seat belt': 'Not wearing a seat belt is listed under Unsafe Driving, though it may look like a fitness issue.'
    }
  });
  fix('m3.l1', 'Two brake violations:', {
    why: {
      'The one 2 months ago': 'The SMS weighs recent events more heavily, so the violation from 2 months ago counts more.',
      'The one 20 months ago': 'Older violations weigh less and drop out of the measure after 24 months.',
      'They weigh the same': 'The SMS applies time weighting, so the same violation counts less as it gets older.',
      'Neither counts': 'The SMS uses 24 months of data, so both still count, the older one less.'
    }
  });
  fix('m3.l1', 'Which help lower a BASIC measure over time?', {
    why: {
      'Clean inspections': 'Clean inspections count in the calculation, so they lower the measure in inspection-based BASICs.',
      'Old violations aging out': 'Violations leave the measure after 24 months, so old ones stop counting over time.',
      'Fixing the cause': 'Fixing why violations repeat means fewer new ones, the most lasting way to lower a measure.',
      'Telling drivers to avoid scales': 'Avoiding required scales is illegal, and it also loses the clean inspections that help the score.'
    },
    addOptions: [
      { text: 'Filing DataQs requests on real violations', correct: false, why: 'DataQs only corrects errors; requests on real violations fail and fix nothing.' },
      { text: 'Asking drivers to refuse roadside inspections', correct: false, why: 'Drivers can\'t refuse a lawful inspection, and clean inspections are what help the measure.' }
    ]
  });
  fix('m3.l1', 'A vendor says the new SMS replaced the BASICs', {
    why: {
      'Check csa.fmcsa.dot.gov': 'FMCSA\'s own CSA site gives the official status; as of late 2026 the redesign hadn\'t launched.',
      'Believe the vendor': 'Vendors can be wrong or early; check the official FMCSA source before changing anything.',
      'Stop watching the BASICs': 'The BASICs are still in use, so stopping would leave real problems unseen.',
      'Ask a driver': 'A driver\'s opinion isn\'t an official source; check FMCSA\'s CSA site.'
    }
  });

  // m3.l2 Profile and DataQs
  repairNth('m3.l2', 'DataQs request or fix it internally?', 0, {
    categories: ['DataQs request', 'Fix internally', 'Wait for the court result'],
    why: {
      'A speeding citation dismissed': 'A dismissed citation is an error to correct: file DataQs with the court disposition attached.',
      'Five real lighting': 'Real violations aren\'t data errors; fix the cause with better pre-trips and repairs.',
      'An inspection listing a VIN': 'A VIN you never had shows the inspection was put on the wrong carrier, so file DataQs.',
      'A real HOS violation': 'Without evidence there is nothing to correct; coach the driver and audit the logs.'
    },
    addItems: [
      { text: 'A speeding citation with a court date next month', answer: 'Wait for the court result', why: 'Until the court decides there is no error to prove; file once you have the disposition.' },
      { text: 'A driver plans to fight a ticket but hasn\'t been to court', answer: 'Wait for the court result', why: 'Wait for the outcome; a DataQs request on a citation needs the court disposition as proof.' }
    ]
  });
  repairNth('m3.l2', 'DataQs request or fix it internally?', 1, {
    categories: ['DataQs: data error', 'DataQs: crash review (CPDP)', 'Fix internally'],
    answers: { 'Crash on a unit': 'DataQs: data error', 'Violation for an air brake': 'DataQs: data error' },
    why: {
      'Crash on a unit': 'A crash on a truck you never owned is a wrong-carrier error; prove it with the fleet list.',
      'Real tire violations': 'Real violations need a real fix, such as tire checks and replacement, not a DataQs request.',
      'Violation for an air brake': 'A violation for equipment the truck doesn\'t have is a data error; prove it with photos or registration.',
      'Real brake violations': 'Real brake problems need fixing at the cause, such as adjustment checks and repairs.'
    },
    addItems: [
      { text: 'Our truck rear-ended while stopped at a light', answer: 'DataQs: crash review (CPDP)', why: 'Being struck in the rear is an eligible CPDP crash type, filed in DataQs with the police report.' },
      { text: 'Our truck hit while legally parked', answer: 'DataQs: crash review (CPDP)', why: 'Struck while legally parked is an eligible CPDP type; file it in DataQs with documents.' }
    ]
  });
  fix('m3.l2', 'Which document proves each request?', {
    why: {
      'Citation dismissed': 'The court disposition, the court\'s record of the outcome, proves the citation was dismissed.',
      'Inspection on a unit sold': 'A fleet list or bill of sale shows you no longer owned the unit on that date.',
      'Violation for equipment': 'Photos or registration show the truck doesn\'t have the equipment named in the violation.'
    }
  });
  fix('m3.l2', 'A DataQs decision leaves the data unchanged.', {
    why: {
      'The evidence reviewed': 'FMCSA\'s 2026 rules require a decision that changes nothing to explain the evidence reviewed and next steps.',
      'Nothing; it is final': 'Under the 2026 rules an unchanged decision must explain itself and give the next steps.',
      'An apology letter': 'No apology is required; the decision must explain the evidence reviewed and the next steps.',
      'A fine notice': 'DataQs corrects data and doesn\'t issue fines; the decision explains the evidence and next steps.'
    }
  });

  // m3.l3 Interventions and ratings (acute/critical stay two categories:
  // Part 385, Appendix B sorts each listed regulation into one or the other.)
  fix('m3.l3', 'How would an investigator classify it?', {
    why: {
      'No drug and alcohol testing program': 'Having no testing program is an acute violation: one instance is enough (Part 385, Appendix B).',
      'A driver used with no valid CDL': 'Letting a driver drive without a valid CDL is acute: a single instance counts.',
      'A pattern of missing annual inspections': 'Missing annual inspections is a critical violation, counted when found in a pattern.'
    }
  });
  fix('m3.l3', 'Is each an acute or critical violation?', {
    why: {
      'Letting a driver drive': 'Acute: a single instance of letting a driver drive without a valid CDL counts.',
      'No drug and alcohol program': 'Acute: one instance of having no testing program is enough to count.',
      'False logs found in a pattern': 'Critical: false logs count when they show a pattern, a breakdown in the carrier\'s controls.'
    }
  });
  fix('m3.l3', 'Match each meaning to the rating.', {
    why: {
      'Adequate safety': 'Satisfactory means the carrier has adequate safety management controls in place.',
      'Controls don\'t fully': 'Conditional is the middle rating: controls fall short, but the carrier may keep operating.',
      'Inadequate controls': 'Unsatisfactory is the lowest: the carrier is prohibited from operating unless it improves in time.'
    }
  });
  fix('m3.l3', 'A carrier fixed the problems behind a Conditional rating.', {
    why: {
      'Ask for an upgrade': 'Under 385.17 a carrier can ask for an upgrade at any time, with evidence of the fixes.',
      'Wait 3 years': 'There is no need to wait; an upgrade request can be made at any time.',
      'File a DataQs request': 'DataQs corrects inspection and crash data; rating upgrades go through 385.17.',
      'Nothing; ratings are permanent': 'Ratings aren\'t permanent; an upgrade request with evidence can change one.'
    }
  });

  // m4.l1 Audit readiness
  fix('m4.l1', 'Which belong in the audit binder?', {
    why: {
      'Random selection lists': 'Selection lists and a results summary show the random program runs and meets its rates.',
      'Accident register': 'Auditors almost always ask for the accident register to review crashes in the last 3 years.',
      'Annual inspection reports': 'Annual inspection reports show Part 396 compliance for each truck and trailer.'
    },
    addOptions: [
      { text: 'Truck lease payment schedules', correct: false, why: 'Lease payments are a finance matter; auditors look at safety records, not what the trucks cost.' },
      { text: 'Customer rate confirmations for the year', correct: false, why: 'Rate confirmations are commercial papers, not safety records, so they stay out of the binder.' }
    ]
  });
  fix('m4.l1', 'What do auditors usually ask for?', {
    why: {
      'DQ files': 'Auditors check a sample of driver qualification files for licenses, MVRs and medical certification.',
      'Drug and alcohol program records': 'They check the drug and alcohol program: pool, selections, results and Clearinghouse queries.',
      'HOS records': 'They check hours records and the supporting documents used to verify them.',
      'The accident register': 'The accident register lists the carrier\'s recordable crashes for the last 3 years.',
      'Customer rate sheets': 'Rate sheets are commercial, not safety records, so auditors don\'t usually ask for them.'
    },
    addOptions: [
      { text: 'Fuel price contracts', correct: false, why: 'Fuel prices are a business matter, not a safety record, so an audit doesn\'t cover them.' }
    ]
  });
  fix('m4.l1', 'Would each cause a new entrant to fail automatically?', {
    categories: ['Automatic fail', 'Fails if in 51%+ of records', 'Not automatic'],
    why: {
      'No drug and alcohol testing program': 'Having no testing program is on the list of violations that fail a new entrant automatically.',
      'Using a driver without a valid CDL': 'Knowingly using a driver without a valid CDL fails the audit automatically.',
      'One DVIR with a late signature': 'A single late DVIR signature is a finding to fix, not an automatic failure.'
    },
    addItems: [
      { text: 'Not requiring drivers to keep hours records', answer: 'Fails if in 51%+ of records', why: 'This fails the audit only when found in 51% or more of the records checked (385.321).' },
      { text: 'Trucks that missed their annual inspection', answer: 'Fails if in 51%+ of records', why: 'Missing annual inspections fail the audit when found in 51% or more of the vehicles checked.' }
    ]
  });
  fix('m4.l1', 'A DQ file is missing a record.', {
    why: {
      'Do it now': 'Doing the check now, dated today with a note, is honest and closes the gap.',
      'Date it to the hire date': 'Back-dating creates a false record, which is far worse than the gap itself.',
      'Remove the file': 'Hiding a file from the sample is concealment; fix the gap openly instead.',
      'Leave it': 'Every required record counts; fix the gap now rather than hoping it isn\'t noticed.'
    }
  });

  // m4.l2 Retention
  fix('m4.l2', 'How long is it kept?', {
    why: {
      'A DVIR with a repair': 'A DVIR with its repair certification is kept 3 months from the date of the report (396.11).',
      'Logs and fuel receipts': 'Hours records and supporting documents such as fuel receipts are kept 6 months (395.8(k)).',
      'Annual inspection report': 'An annual inspection report is kept 14 months from the inspection date (396.21).',
      'Accident register': 'Each accident register entry is kept 3 years from the date of the accident (390.15).'
    }
  });
  fix('m4.l2', 'How long is each kept?', {
    why: {
      'DVIRs': 'Driver vehicle inspection reports are kept 3 months from the report date (396.11).',
      'Hours of service records': 'Hours records and their supporting documents are kept 6 months (395.8(k)).',
      'Negative drug test results': 'Negative and cancelled drug test results are kept 1 year (382.401).',
      'Verified positive results': 'Verified positive drug results are violations, so they are kept 5 years (382.401).',
      'Refusal records': 'Refusals count as violations, so their records are kept 5 years (382.401).'
    }
  });
  fix('m4.l2', 'It is January 2027. Keep or destroy?', {
    categories: ['Keep: still in its period', 'Keep: legal hold', 'Destroy'],
    answers: { 'Hours records tied': 'Keep: legal hold', 'Qualification file': 'Keep: still in its period', 'Accident register entry': 'Keep: still in its period' },
    why: {
      'DVIR from August 2026': 'DVIRs are kept 3 months; August 2026 passed that in November, so destroy it securely.',
      'Hours records tied': 'The 6 months have passed, but a legal hold keeps them until the case ends.',
      'Qualification file': 'A DQ file is kept 3 years after the driver leaves, so a 2025 leaver\'s file stays until 2028.',
      'Accident register entry': 'Register entries are kept 3 years from the accident, so a 2025 entry stays until 2028.'
    },
    addItems: [
      { text: 'Dash camera clip from a 2024 crash now in court', answer: 'Keep: legal hold', why: 'The case in court puts the clip under a legal hold, whatever its usual keeping period is.' },
      { text: 'Negative drug test result from October 2025', answer: 'Destroy', why: 'Negative results are kept 1 year; October 2025 passed that in October 2026.' }
    ]
  });
  fix('m4.l2', 'Where are drug and alcohol records kept?', {
    why: {
      'Separately and securely': 'Testing records go in a secure place with controlled access, apart from other files (382.401).',
      'In the driver\'s qualification file': 'The DQ file is seen by more people, so testing records stay out of it.',
      'In the shared dispatch folder': 'A shared folder lets far too many people see private test results.',
      'With the driver\'s payroll file': 'Payroll staff don\'t need test results; they belong in a secure, limited-access file.'
    }
  });

  // m5.l1 Cargo securement
  fix('m5.l1', 'How many tie-downs at minimum', {
    why: {
      '5 ft article, 1,000 lb': 'An article 5 feet or shorter and 1,100 lb or lighter needs only 1 tie-down.',
      '5 ft article, 1,500 lb': 'An article 5 feet or shorter but over 1,100 lb needs 2 tie-downs.',
      '9 ft article, 800 lb': 'An article longer than 5 feet, up to 10 feet, needs 2 tie-downs, whatever it weighs.',
      '18 ft article': '2 tie-downs for the first 10 feet, plus 1 for the next 8 feet, makes 3.'
    }
  });
  fix('m5.l1', 'Who owns each?', {
    why: {
      'Securing and checking': 'The driver secures the load and checks it before leaving and on the road.',
      'Answering rule questions': 'Safety answers rule questions and keeps the policy, such as the commodity-specific rules.',
      'Enough straps': 'Operations supplies enough straps, chains and edge protectors for the loads it books.'
    }
  });

  // m5.l2 Hazmat
  fix('m5.l2', 'A placarded load is about to leave.', {
    why: {
      'The driver has a hazmat endorsement': 'A placarded load needs a driver whose CDL carries the hazmat (H) endorsement.',
      'Shipping papers have an emergency': 'Shipping papers must show an emergency response telephone number (172.604).',
      'The load is cheaper': 'The value of the load has nothing to do with hazmat rules; the material does.'
    },
    addOptions: [
      { text: 'The receiver has confirmed the delivery time', correct: false, why: 'A delivery appointment is planning, not a hazmat requirement; the load can leave without it.' },
      { text: 'The load has been weighed at a public scale', correct: false, why: 'Weighing isn\'t a hazmat requirement; the endorsement, papers and placards must be in order.' }
    ]
  });
  fix('m5.l2', 'Is each person a hazmat employee who needs training?', {
    categories: ['Needs training', 'New: train within 90 days', 'Doesn\'t'],
    why: {
      'Dock worker who loads': 'Loading hazmat is a hazmat function, so the dock worker needs training.',
      'Dispatcher who prepares': 'Preparing hazmat shipping papers is a hazmat function, so the dispatcher needs training.',
      'Driver who transports': 'Transporting placarded hazmat makes the driver a hazmat employee who needs training.',
      'Payroll clerk': 'A payroll clerk has no hazmat function, so hazmat training isn\'t required.'
    },
    addItems: [
      { text: 'Dock worker hired last week to load hazmat', answer: 'New: train within 90 days', why: 'A new hazmat employee is trained within 90 days and works only under a trained employee until then.' },
      { text: 'Clerk who started preparing hazmat papers this month', answer: 'New: train within 90 days', why: 'Starting a hazmat job opens the 90-day window; until trained, a trained employee supervises the work.' }
    ]
  });
  fix('m5.l2', 'Which problems make the load wait?', {
    why: {
      'No emergency response number': 'Without the emergency number the papers are incomplete (172.604); the shipper fixes them first.',
      'Placards don\'t match': 'Placards must match the papers; the shipper fixes the mismatch before the load moves.',
      'Driver has no hazmat endorsement': 'A driver without the hazmat endorsement can\'t drive a placarded load; assign another driver.',
      'Driver prefers a different route': 'A route preference isn\'t a problem; plan the route under the Part 397 rules and go.'
    },
    addOptions: [
      { text: 'The receiver moved the appointment by an hour', correct: false, why: 'A new appointment time is planning, not a hazmat problem; the load can still leave.' },
      { text: 'The shipper\'s papers are printed, not handwritten', correct: false, why: 'Printed papers are fine; what matters is the required information, such as the emergency number.' }
    ]
  });
  fix('m5.l2', 'Who classifies the hazardous material?', {
    why: {
      'The shipper; the carrier checks': 'The shipper classifies the material; the carrier checks papers and placards but doesn\'t reclassify.',
      'The carrier\'s safety team': 'Safety checks that the papers match the load but doesn\'t classify the material.',
      'The driver at pickup': 'The driver checks papers and placards at pickup but doesn\'t classify the material.',
      'The receiver': 'The receiver gets the load at the end; classifying it is the shipper\'s job.'
    }
  });

  // m5.l3 Coercion and whistleblowers
  fix('m5.l3', 'Which outside route fits?', {
    categories: ['FMCSA coercion', 'OSHA whistleblower', 'Neither yet: handle inside'],
    addItems: [
      { text: 'A dispatcher asks if a driver can make it in time, with no threat', answer: 'Neither yet: handle inside', why: 'A question without a threat isn\'t coercion; handle any concern inside and record it.' },
      { text: 'A driver reports a coworker speeding; nothing has happened to the reporter', answer: 'Neither yet: handle inside', why: 'No retaliation has happened, so investigate the speeding inside and protect the reporter.' }
    ]
  });
  fix('m5.l3', 'Which route fits each?', {
    categories: ['FMCSA coercion (90 days)', 'OSHA STAA (180 days)', 'Neither: handle inside'],
    why: {
      'Broker threatened': 'A broker threatening loads unless the driver breaks hours rules is coercion under 390.6.',
      'Driver fired after refusing': 'Firing a driver for refusing an illegal load is retaliation; file with OSHA under STAA.',
      'Shipper pushed driver': 'Shippers can coerce too: pressure to break a rule, backed by a threat, is covered by 390.6.',
      'Miles cut after reporting': 'Cutting miles after a safety report is retaliation, a complaint for OSHA under STAA.'
    },
    addItems: [
      { text: 'A customer politely asks if delivery could be earlier', answer: 'Neither: handle inside', why: 'A polite request with no threat isn\'t coercion; plan the trip within the rules.' },
      { text: 'A fatigue concern is handled by moving the load to a rested driver', answer: 'Neither: handle inside', why: 'The concern was handled legally and nobody was punished, so no outside complaint applies.' }
    ]
  });
  fix('m5.l3', 'Which could be retaliation after a report?', {
    why: {
      'Fewer miles': 'Cutting a reporter\'s miles is worse treatment that can be retaliation.',
      'Worse loads': 'Giving the reporter worse loads after a report is a common sign of retaliation.',
      'Schedule changed': 'A worse schedule after a report can be retaliation; compare before and after.',
      'Same loads and miles': 'No change in loads or miles isn\'t worse treatment, so it isn\'t retaliation.'
    },
    addOptions: [
      { text: 'A pay rise given to every driver', correct: false, why: 'A raise for everyone isn\'t worse treatment of the reporter, so it isn\'t retaliation.' },
      { text: 'Fewer miles for all drivers in a fleet-wide freight drop', correct: false, why: 'A drop that hits every driver the same has a fair business reason; record it.' }
    ]
  });

  // m6 Hiring (the fair/not appropriate sort stays two categories: that is the lesson's test.)
  fix('m6.l1', 'Which kind of finding is each?', {
    why: {
      'License currently suspended': 'A suspended license disqualifies the driver under 391.15; no judgment is involved.',
      'Four moving violations': 'The written company standard allows two, so the standard decides: four fails it.',
      'A crash the previous employer': 'Weigh the explanation against the records, decide, and document why.',
      'Clearinghouse violation': 'With return-to-duty not finished, the driver is prohibited from safety-sensitive work.',
      'Gap of 5 months': 'A reasonable explanation for a gap is a judgment call; record what was said.'
    }
  });
  fix('m6.l1', 'What belongs in a hiring decision note?', {
    why: {
      'What the records showed': 'The note records the facts from the MVR, PSP and history behind the decision.',
      'Which written standard': 'Naming the standard shows every applicant is judged the same way.',
      'Who decided and when': 'Names the person accountable for the decision and the date it was made.',
      'The recruiter\'s opinion': 'Opinions about personality aren\'t safety facts and weaken a defensible decision.',
      'How urgently operations': 'The need for drivers doesn\'t change the standard, so it doesn\'t belong in the note.'
    }
  });
  fix('m6.l3', 'An annual review note is missing', {
    why: {
      'Write a note dated': 'Back-dating a review note is falsification, far worse than a late review.',
      'Review it today': 'Do the review now, date it today, and note when the gap was found and why.',
      'Wait for next year': 'Waiting leaves the file without a review for another 9 months.',
      'Take the file out': 'Hiding a file from the sample is worse than the gap itself.'
    }
  });
})();
