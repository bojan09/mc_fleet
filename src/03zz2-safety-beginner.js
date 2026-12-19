/* ---------------------------------------------------------------------------
   CONTENT — SAFETY & COMPLIANCE ACADEMY: Beginner, "The Safety Desk".
   For new safety and compliance staff, and for dispatchers, maintenance
   coordinators and after-hours agents who need to know what safety owns and
   when to bring it in. Scope: U.S. DOT / FMCSA rules only (no OSHA).
   Company roles are generic ("your safety manager", "the designated employer
   representative"): each carrier sets its own owners and procedures.
   Public rules cited (checked December 2026):
   - 49 CFR 391.21, 391.23, 391.25, 391.31, 391.43, 391.45, 391.51 (driver
     qualification; DQ file kept for employment + 3 years; some items may be
     removed 3 years after they are made).
   - National Registry II: since June 23, 2025 medical results go to the
     state electronically for CDL/CLP holders (FMCSA, NRII driver fact sheet).
   - 49 CFR 382 (testing types; 382.401 retention; 382.701 Clearinghouse
     queries: full query before hire, at least an annual query, limited
     allowed); Clearinghouse-II from November 18, 2024: states remove CDL
     privileges from drivers in "prohibited" status. 2026 minimum random
     rates: 50% drug, 10% alcohol (DOT ODAPC, January 2026).
   - 49 CFR 395.3, 395.8(k) (RODS and supporting documents kept 6 months),
     395.34 (ELD malfunction), 390.6 (coercion).
   - 49 CFR 392.7, 396.11 (DVIR; kept 3 months), 396.17 and 396.21 (annual
     inspection every 12 months; report kept 14 months), 396.9 (roadside
     report: corrections certified within 15 days, the form returned only if
     the issuing state asks since July 22, 2026, a copy kept 12 months).
   - CVSA North American Standard Out-of-Service Criteria, 2026 edition in
     effect April 1, 2026 (adds ELD tampering; English language proficiency
     out-of-service since June 25, 2025).
   - 49 CFR 390.5 (accident definition), 390.15 (accident register, 3 years),
     382.303 (post-accident testing; alcohol 8 h, drugs 32 h limits).
   - 49 U.S.C. 31105 (STAA whistleblower protection).
   All units, people and companies are fictional.
   --------------------------------------------------------------------------- */
const SAFETY = {
  id: 'safety', dept: 'safety', tier: 'Beginner',
  level: 'Safety Beginner', title: 'The Safety Desk', short: 'Safety Beginner',
  icon: 'clipboard', color: 'var(--track-safety)', certTitle: 'Safety Desk Certified',
  summary: 'The DOT rules a carrier lives by and who owns them: qualified drivers, drug and alcohol testing, hours and logs, inspections and out-of-service orders, crashes, and what every department decides itself or brings to safety.',
  outcomes: [
    'Explain what safety and compliance owns and what other departments bring to it',
    'Find which part of the FMCSRs covers a question',
    'Describe what a driver needs to be qualified, medically certified and tested',
    'Spot hours, log and inspection problems and route them to the right owner',
    'Take the first steps after a crash and know why safety must hear at once',
    'Speak up about unsafe pressure without fear of retaliation'
  ],
  modules: [
    /* ---------------- M1 ---------------- */
    {
      id: 'm1', title: 'The Safety & Compliance Role', summary: 'What safety owns, who regulates the carrier, and where the rules live.',
      lessons: [
        {
          id: 'l1', title: 'What Safety & Compliance Does', minutes: 12,
          objectives: ['Describe what a safety and compliance team owns', 'Name the agencies that set and enforce the rules', 'Tell what other departments decide from what they bring to safety'],
          body: [
            `Every truck that leaves the yard carries the company's safety record with it. A **safety and compliance** team makes sure the drivers are qualified, the trucks are inspected, the hours are legal, the tests are done and the records can prove it. When something goes wrong, safety leads the response and learns from it.`,
            { h: 'Who sets the rules' },
            { table: { head: ['Who', 'What they do'], rows: [
              ['**FMCSA** (Federal Motor Carrier Safety Administration)', 'Writes the Federal Motor Carrier Safety Regulations (FMCSRs), audits carriers, keeps safety data and issues ratings.'],
              ['**States**', 'Issue CDLs and medical status on the driving record, run roadside enforcement, and add their own rules.'],
              ['**CVSA** (Commercial Vehicle Safety Alliance)', 'Sets the inspection procedures and the out-of-service criteria that inspectors use across North America.'],
              ['**PHMSA**', 'Writes the hazardous materials rules that safety applies with FMCSA.']
            ] } },
            { h: 'What safety owns' },
            { ig: 'process', icon: 'shield', title: 'The safety desk, day to day', items: [
              { icon: 'user', t: 'Qualify', d: 'Driver files, medical, licenses' },
              { icon: 'clipboard', t: 'Test', d: 'Drug and alcohol program' },
              { icon: 'clock', t: 'Monitor', d: 'Hours, logs, speeding' },
              { icon: 'wrench', t: 'Inspect', d: 'DVIRs, annuals, roadside' },
              { icon: 'alert', t: 'Respond', d: 'Crashes, OOS, audits' }
            ], note: 'Who does each task differs by company. Your safety manager owns the program.' },
            { compare: {
              yes: { title: 'Every department does', items: ['Follow the rules for its own work', 'Pass safety facts on quickly and accurately', 'Stop a truck or driver that is unsafe to go', 'Keep its records complete and unaltered'] },
              no: { title: 'Tell the safety team', items: ['Whether a driver may drive (qualification, medical, testing)', 'Any crash, injury or out-of-service order', 'Log edits, unassigned driving or hours doubts', 'Audit, investigation or letter from FMCSA or a state'] }
            } },
            { callout: { kind: 'warning', title: 'Permissions differ', text: 'Companies split safety work differently: some have a full team, others share it between operations, maintenance and a manager. Follow what your company gives your role, and ask when unsure.' } }
          ],
          example: { title: 'A Monday on the safety desk', text: 'By 09:00 the safety specialist has removed one driver from the board whose medical certificate expired on Sunday, sent a roadside inspection report to maintenance for repair, answered a dispatcher who asked whether a driver could take a load at 13 hours on duty, and reported a weekend crash to the insurer. None of it is dramatic; all of it is what keeps the company allowed to run.' },
          practical: { title: 'Who owns it?', blocks: [
            { exercise: { type: 'classify', prompt: 'You work outside the safety team, for example in dispatch (planning trips), maintenance (repairs) or the night desk. For each situation, choose: can your own team deal with it, or must you tell the safety team?', categories: ['My team deals with it', 'Tell the safety team'], items: [
              { text: 'A driver\'s medical card (the health certificate every truck driver must have) runs out in two days', answer: 'Tell the safety team', why: 'Whether a driver is allowed to drive is decided by safety. An expired medical card means the driver may not drive.' },
              { text: 'A mechanic fixes a problem the driver wrote on the daily inspection form (the DVIR)', answer: 'My team deals with it', why: 'Repairs are maintenance\'s job. Safety only checks the paperwork later.' },
              { text: 'A roadside inspector orders a truck not to move until it is repaired (an "out-of-service" order)', answer: 'Tell the safety team', why: 'Out-of-service orders go on the company\'s safety record and have a deadline for paperwork, so safety must know at once.' },
              { text: 'A dispatcher changes a trip so the driver stays within the legal limit on working hours', answer: 'My team deals with it', why: 'Planning trips inside the hour limits is dispatch\'s normal job.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'A new hire asks what the safety team is for. Which answer fits best?', o: ['Keeping drivers, trucks, hours and records legal', 'Booking loads that keep the trucks moving safely each day', 'Approving repair spending on the trucks', 'Handling payroll for drivers and staff'], a: 0, e: 'Safety owns qualification, testing, hours, inspections, crashes and the records behind them. Booking loads is dispatch, approving repairs is maintenance, and payroll is finance or HR.' },
            { t: 'scenario', q: 'An inspector puts a truck out of service using a set list of conditions. Who writes that list?', o: ['CVSA', 'The carrier', 'The broker', 'The state DMV'], a: 0, e: 'CVSA sets the North American Standard Out-of-Service Criteria.' },
            { t: 'wwyd', q: 'A dispatcher hears that a driver\'s license was suspended last week. You:', o: ['Tell safety now; they decide if he may drive', 'Let the driver finish the week, then tell safety about it', 'Ask the driver if it\'s true and decide yourself', 'Move the driver to local loads in the meantime'], a: 0, e: 'Whether a driver may drive is safety\'s decision.' }
          ],
          takeaways: ['Safety owns qualification, testing, hours, inspections, crashes and records.', 'FMCSA writes the rules; state officers enforce them on the road, using CVSA\'s out-of-service criteria.', 'Every department follows the rules for its own work.', 'Driver eligibility, crashes, OOS and audits go to safety.'],
          tips: ['Keep the safety contact list where you can see it.', 'Pass facts, not guesses.'],
          mistakes: ['Deciding a driver may drive "just this once".', 'Sitting on a roadside report until the week ends.']
        },
        {
          id: 'l2', title: 'The Rules Map: Which Part Covers What', minutes: 11,
          objectives: ['Match common questions to the right part of the FMCSRs', 'Explain why the part number matters when you ask for help', 'Know where to read the current rule'],
          body: [
            `The FMCSRs are in Title 49 of the Code of Federal Regulations (49 CFR), split into numbered **parts**. You don't need to memorise them, but knowing which part covers a question gets you to the right answer, and the right person, much faster.`,
            { table: { head: ['Part', 'Covers'], rows: [
              ['382', 'Drug and alcohol testing, the Clearinghouse'],
              ['383', 'Commercial driver\'s licenses (CDL)'],
              ['387', 'Minimum insurance and financial responsibility'],
              ['390', 'General rules, definitions (such as "accident"), the accident register, coercion'],
              ['391', 'Driver qualification: application, record checks, medical, the DQ file'],
              ['392', 'Driving rules: inspections before driving, stopped vehicles, distractions'],
              ['393', 'Parts and accessories, including cargo securement'],
              ['395', 'Hours of Service and ELDs'],
              ['396', 'Inspection, repair and maintenance: DVIRs, annual inspections'],
              ['171–180', 'Hazardous materials (PHMSA rules)']
            ] } },
            { h: 'Where to read it' },
            `The current text is free at **eCFR.gov**. FMCSA also publishes official **guidance** answering common questions. Training summaries, including this one, simplify; when a decision matters, read the rule itself or ask your safety manager.`,
            { callout: { kind: 'tip', title: 'Ask with the part number', text: '"Is this a 391 question or a 395 question?" helps the safety team answer in minutes instead of hours.' } }
          ],
          example: { title: 'The right part, the right person', text: 'A coordinator asked safety whether a trailer with a missing mudflap could go out. The specialist pointed to Part 393 and to the company\'s maintenance policy, then sent the question to maintenance, which owns repairs. Knowing the part sent the question to the owner on the first try.' },
          practical: { title: 'Match the part', blocks: [
            { exercise: { type: 'classify', prompt: 'Which part covers it?', categories: ['382', '391', '395', '396'], items: [
              { text: 'A random drug test selection', answer: '382', why: 'Part 382 covers testing.' },
              { text: 'A medical examiner\'s certificate', answer: '391', why: 'Medical qualification is in Part 391.' },
              { text: 'A driver at 14 hours on duty asks to drive', answer: '395', why: 'Hours of Service are Part 395.' },
              { text: 'A post-trip inspection report with a defect', answer: '396', why: 'DVIRs are in Part 396.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'A dispatcher asks whether a driver may restart their weekly hours. Which part covers it?', o: ['Part 395', 'Part 391', 'Part 396', 'Part 382'], a: 0, e: 'Hours of Service, including the 34-hour restart, are in Part 395.' },
            { t: 'scenario', q: 'You need the exact wording of the rule on DVIRs. Where do you read it?', o: ['The current text on eCFR.gov', 'A driver forum post on DVIRs', 'Last year\'s printed training handout', 'The truck dealer\'s brochure'], a: 0, e: 'eCFR has the current official text; FMCSA guidance explains it.' },
            { t: 'scenario', q: 'Why does it help to name the part when you ask safety a question?', o: ['It points to the right rule and owner', 'Safety can\'t answer a question without it', 'It proves the answer is yes, in writing', 'It moves the question up the queue'], a: 0, e: 'Naming the part of the rules (for example, Part 395 for hours) points straight to the right rule and the person who owns it. Safety can still answer without it, and it doesn\'t make the answer "yes"; it just makes the answer faster and more exact.' }
          ],
          takeaways: ['The FMCSRs are numbered parts in 49 CFR.', '382 testing, 391 drivers, 395 hours, 396 inspections.', 'Read the current rule on eCFR.gov.', 'Summaries simplify; ask safety when it matters.'],
          tips: ['Bookmark eCFR Title 49, Chapter III.'],
          mistakes: ['Quoting a rule from memory that changed.']
        }
      ]
    },
    /* ---------------- M2 ---------------- */
    {
      id: 'm2', title: 'Qualified to Drive', summary: 'Driver files, medical certificates and the drug and alcohol program.',
      lessons: [
        {
          id: 'l1', title: 'The Driver Qualification File', minutes: 13,
          objectives: ['List what a driver qualification file contains', 'Explain the checks done before and during employment', 'Know how long the file is kept'],
          body: [
            `Before a driver can drive for a carrier, and for as long as they do, the carrier must be able to show the driver is **qualified**. The proof lives in the **driver qualification (DQ) file** (49 CFR 391.51).`,
            { h: 'What goes in it' },
            { ul: ['**Employment application** (391.21)', '**Driving record (MVR) inquiry** to each state where the driver held a license in the past 3 years, at hire (391.23)', '**Safety performance history** from DOT-regulated employers in the past 3 years (391.23). The replies are kept next to the DQ file, in a separate, locked **driver investigation history file** (391.53)', '**Road test** certificate, or an accepted equivalent such as a valid CDL (391.31, 391.33)', '**Medical** proof: the examiner\'s certificate or, for CDL drivers, the state record (391.43, 391.51)', '**Annual review**: a new driving record every 12 months and a review of it (391.25)'] },
            { ig: 'process', icon: 'user', title: 'Hire to annual review', items: [
              { icon: 'file', t: 'Apply', d: 'Application, 3-year history' },
              { icon: 'search', t: 'Check', d: 'MVRs, past employers, Clearinghouse' },
              { icon: 'check-circle', t: 'Qualify', d: 'Medical, road test or CDL' },
              { icon: 'rotate', t: 'Every 12 months', d: 'New MVR and review' }
            ] },
            { h: 'How long it is kept' },
            `The DQ file is kept while the driver works for the carrier **and for three years after** they leave (391.51). Some items, such as old annual MVRs and medical certificates, may be removed three years after they were made. Drug and alcohol records are kept separately under Part 382.`,
            { callout: { kind: 'info', title: 'Previous employers must answer', text: 'A DOT-regulated previous employer must respond to a safety performance history request within 30 days, even if it has nothing to report. Record every attempt.' } }
          ],
          example: { title: 'The missing review', text: 'An audit of 40 DQ files found three drivers whose annual MVR review was 14 months old. Nothing was wrong on the records, but the files couldn\'t prove it. The safety specialist added a 30-day warning to the review calendar.' },
          practical: { title: 'Audit a file', blocks: [
            { exercise: { type: 'multi', prompt: 'Driver 214 was hired 18 months ago. Which items should be in the file?', options: [
              { text: 'Signed employment application', correct: true, why: '391.21 requires it at hire.' },
              { text: 'MVRs from the states licensed in the 3 years before hire', correct: true, why: '391.23 requires them at hire.' },
              { text: 'An annual MVR and review from the last 12 months', correct: true, why: 'The first annual review was due at 12 months.' },
              { text: 'The driver\'s bank details for pay', correct: false, why: 'Payroll records don\'t belong in the DQ file.' },
              { text: 'Drug test results', correct: false, why: 'Drug and alcohol records are kept separately under Part 382.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'An auditor asks for proof that a driver was qualified. Where do you look first?', o: ['The driver qualification file', 'The driver\'s payroll and tax record', 'The truck\'s maintenance file', 'The load\'s rate confirmation'], a: 0, e: 'The DQ file holds the proof (391.51).' },
            { t: 'scenario', q: 'A driver was hired 13 months ago. Which check is now overdue if it hasn\'t been done?', o: ['The annual driving record review', 'A new road test with a supervisor', 'A new employment application', 'A new previous employer inquiry'], a: 0, e: 'A new MVR and review are due every 12 months (391.25).' },
            { t: 'scenario', q: 'A driver left the company in January 2026. Until when is their DQ file kept?', o: ['January 2029', 'January 2027', 'July 2026', 'January 2031'], a: 0, e: 'While employed and for three years after.' }
          ],
          takeaways: ['The DQ file proves a driver is qualified.', 'At hire: application, MVRs, past employers, road test or CDL, medical.', 'Every 12 months: new MVR and review.', 'Keep it for employment plus three years.'],
          tips: ['Run a monthly report of reviews and medicals due in the next 30 days.'],
          mistakes: ['Putting drug test results in the DQ file.', 'Not recording failed attempts to reach a past employer.']
        },
        {
          id: 'l2', title: 'Medical Certification', minutes: 11,
          objectives: ['Explain who may certify a driver medically and for how long', 'Describe how medical status reaches the state record', 'Act when a medical certificate expires'],
          body: [
            `A commercial driver must be physically qualified. A medical examiner listed on FMCSA's **National Registry** examines the driver and decides. The certificate is valid for **up to 24 months**; the examiner may set a shorter period to monitor a condition such as high blood pressure.`,
            { h: 'National Registry II' },
            `Since **June 23, 2025**, examiners send results for CDL and CLP holders electronically to FMCSA, which passes them to the driver's state. The medical status then appears on the **state driving record**, which the carrier checks. Drivers no longer hand paper certificates to the state, but a driver with a **medical variance** (an FMCSA exemption letter, or a Skill Performance Evaluation certificate for a driver who has lost a limb) must still carry it while on duty, because the variance isn\'t on the state record.`,
            { callout: { kind: 'warning', title: 'Expired means not qualified', text: 'When a medical certificate expires, the driver is not medically qualified and must not drive a CMV until a new exam is done. Safety removes them from the board; dispatch replans.' } },
            { h: 'Who does what' },
            { compare: {
              yes: { title: 'Dispatch and coordinators', items: ['Watch the expiry list safety shares', 'Plan exams into home time', 'Tell safety at once if a driver mentions a new condition or medication'] },
              no: { title: 'Safety decides', items: ['Whether a driver is medically qualified', 'What a variance or short certificate means', 'When a driver returns to the board'] }
            } }
          ],
          example: { title: 'Planned, not rushed', text: 'Driver 117\'s certificate expired on a Friday. The safety specialist had flagged it 30 days earlier, and dispatch booked the exam during the driver\'s home time the week before. The new 12-month certificate was on the state record before the old one ran out.' },
          practical: { title: 'Plan around it', blocks: [
            { exercise: { type: 'order', prompt: 'Put these in order for a certificate expiring next month.', items: ['Safety flags it 30 days ahead', 'Dispatch books the exam in home time', 'Driver takes the exam with a registered examiner', 'Safety confirms the new status on the driving record'] } }
          ] },
          check: [
            { t: 'scenario', q: 'An examiner gives a driver with high blood pressure a 12-month certificate. Why 12 rather than 24 months?', o: ['Examiners may set shorter periods to monitor a condition', 'Twelve months is the longest a certificate can last now', 'The carrier asked the examiner for a shorter period', 'The driver failed the exam and got a temporary card'], a: 0, e: 'Up to 24 months; shorter when a condition needs monitoring.' },
            { t: 'scenario', q: 'Since National Registry II, where does a carrier check a CDL driver\'s medical status?', o: ['On the state driving record', 'On a card the driver shows dispatch', 'On the examiner\'s clinic website', 'On the driver\'s ELD profile'], a: 0, e: 'Since National Registry II, medical examiners\' results go electronically from the National Registry to the state, and appear on the driver\'s state record. That record is what the carrier checks. A paper card the driver shows isn\'t the official status anymore.' },
            { t: 'wwyd', q: 'A driver\'s medical certificate expired yesterday. Dispatch has a load for them today. You:', o: ['Keep them off CMV work until re-certified', 'Let them run it and book the exam next week', 'Let them drive if the exam is booked today', 'Let them drive the empty miles to the yard'], a: 0, e: 'Expired means not medically qualified.' }
          ],
          takeaways: ['Only National Registry examiners certify drivers.', 'Certificates last up to 24 months, often less.', 'Medical status now flows to the state record.', 'Expired: off the board until re-certified.'],
          tips: ['Book exams into home time 30 days ahead.'],
          mistakes: ['Letting a driver run "one more load" on an expired certificate.']
        },
        {
          id: 'l3', title: 'Drug and Alcohol Testing Basics', minutes: 14,
          objectives: ['Name the DOT test types and when each is used', 'Explain the Clearinghouse queries a carrier runs', 'Describe who handles testing and why it stays confidential'],
          body: [
            `Drivers who need a CDL are covered by the DOT drug and alcohol program (Part 382). The carrier must test at set times, keep results confidential, and use the FMCSA **Drug and Alcohol Clearinghouse**.`,
            { table: { head: ['Test', 'When'], rows: [
              ['Pre-employment', 'Drug test with a negative result before the first safety-sensitive work'],
              ['Random', 'Unannounced selection through the year. 2026 minimum rates: **50%** of drivers for drugs, **10%** for alcohol'],
              ['Post-accident', 'After crashes that meet the rule\'s criteria (covered in Advanced)'],
              ['Reasonable suspicion', 'When a trained supervisor observes specific signs'],
              ['Return-to-duty and follow-up', 'After a violation, through the substance abuse professional process']
            ] } },
            { h: 'The Clearinghouse' },
            `Before a driver starts, the carrier runs a **full query** with the driver's consent. It must also query every driver **at least once a year**; a **limited query** meets that. If a limited query shows a record, a full query must follow within 24 hours or the driver comes off safety-sensitive work. Since **November 18, 2024**, states remove CDL privileges from drivers in **"prohibited"** status until they complete return-to-duty.`,
            { callout: { kind: 'warning', title: 'Confidential', text: 'Test results go only to the people the rules and company policy allow, usually the designated employer representative (DER). Dispatchers learn that a driver is unavailable, not why.' } },
            { h: 'Your part' },
            `If you are told a driver has been selected for a random test, get them there **promptly**: once notified, they go straight to the collection site. Never warn a driver in advance, and report any sign of impairment to a trained supervisor or safety at once.`
          ],
          example: { title: 'Straight to the clinic', text: 'Safety notifies dispatch at 10:00 that driver 309 was selected. Dispatch tells the driver, who is 40 minutes away, that he is needed for a test and must go straight to the clinic, with no other detail, and replans the afternoon load. Nobody tells dispatch the result; the DER only says when the driver is available again.' },
          practical: { title: 'Which test?', blocks: [
            { exercise: { type: 'classify', prompt: 'Which test applies?', categories: ['Pre-employment', 'Random', 'Reasonable suspicion', 'Return-to-duty'], items: [
              { text: 'A new hire before their first load', answer: 'Pre-employment', why: 'Negative result needed before safety-sensitive work.' },
              { text: 'A driver picked in the quarterly selection', answer: 'Random', why: 'An unannounced selection from the pool is a random test.' },
              { text: 'A trained supervisor smells alcohol and sees slurred speech', answer: 'Reasonable suspicion', why: 'Specific signs observed by a trained supervisor support a reasonable suspicion test.' },
              { text: 'A driver who completed the SAP process', answer: 'Return-to-duty', why: 'Needed before returning to safety-sensitive work.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'What is the 2026 FMCSA minimum random drug testing rate?', o: ['50% of drivers', '25% of drivers', '10% of drivers', '100% of drivers'], a: 0, e: 'DOT kept the 2026 FMCSA rates at 50% drugs, 10% alcohol.' },
            { t: 'scenario', q: 'A limited annual Clearinghouse query shows a record exists for a driver. What must happen?', o: ['A full query in 24 hours, or off safety work', 'Nothing until the next annual query is due', 'The driver is fired on the spot', 'A new pre-employment drug test'], a: 0, e: 'A limited Clearinghouse query only shows that a record exists. The carrier must run a full query within 24 hours, with the driver\'s consent, or take the driver off safety-sensitive work. Firing them on the spot or waiting a year are both wrong.' },
            { t: 'wwyd', q: 'A coworker asks why driver 309 left mid-route for a clinic. You:', o: ['Say it\'s a safety matter; leave it there', 'Explain it was a random test selection', 'Say they probably failed a test', 'Tell them to ask the driver directly'], a: 0, e: 'Testing is confidential; share only what people need.' }
          ],
          takeaways: ['Pre-employment, random, post-accident, reasonable suspicion, return-to-duty, follow-up.', '2026 random minimums: 50% drug, 10% alcohol.', 'Full query before hire; at least an annual query.', 'Prohibited status removes CDL privileges; results stay confidential.'],
          tips: ['Send a selected driver straight to the site; replan the load after.'],
          mistakes: ['Tipping off a driver about a random selection.', 'Discussing results outside the people who need them.']
        }
      ]
    },
    /* ---------------- M3 ---------------- */
    {
      id: 'm3', title: 'Hours and Logs', summary: 'Hours of Service from the compliance side: limits, ELDs, audits and pressure.',
      lessons: [
        {
          id: 'l1', title: 'Hours of Service: The Compliance View', minutes: 12,
          objectives: ['State the main property-carrying hours limits', 'Recognize common hours violations', 'Explain who decides when hours are in doubt'],
          body: [
            `Dispatch plans inside the hours; safety checks that it happened. The main limits for property-carrying drivers (49 CFR 395.3) are below. The [Dispatch lesson on planning a driver's week](#/lesson/dispatch/m3/l3) covers planning.`,
            { table: { head: ['Limit', 'Rule'], rows: [
              ['11 hours', 'Driving after 10 consecutive hours off duty'],
              ['14 hours', 'Driving window after coming on duty; breaks don\'t extend it'],
              ['30 minutes', 'Break required after 8 cumulative hours of driving'],
              ['60/70 hours', 'On duty in 7/8 days; a 34-hour restart resets it']
            ] } },
            { h: 'Violations safety looks for' },
            { ul: ['Driving past 11 or past the 14-hour window', 'Missing 30-minute break', 'Over 60/70 hours', 'Driving time logged as on duty or off duty', '**Unassigned driving** nobody claims', '[[Personal conveyance]] (driving off duty for a personal errand) used to move a load closer to delivery'] },
            { callout: { kind: 'safety', title: 'Doubt goes to safety, not around it', text: 'If a plan only works when the driver runs over their hours, stop. The driver decides on fatigue; dispatch replans; safety answers rule questions.' } }
          ],
          example: { title: 'Fourteen is a clock', text: 'A driver came on duty at 05:00, waited three hours at a shipper and wanted to drive until 21:00. Safety explained that the 14-hour window ended at 19:00 regardless of the wait. Dispatch moved the delivery to the next morning.' },
          practical: { title: 'Legal or not?', blocks: [
            { exercise: { type: 'classify', prompt: 'Within the limits?', categories: ['Legal', 'Violation'], items: [
              { text: 'On duty 06:00, still driving at 20:30', answer: 'Violation', why: 'The 14-hour window ended at 20:00.' },
              { text: '9 hours driving with no break', answer: 'Violation', why: 'A 30-minute break is needed after 8 hours driving.' },
              { text: '68 hours on duty in 8 days, then a 34-hour restart', answer: 'Legal', why: 'Under 70 in 8; the restart resets the count.' },
              { text: '11.5 hours driving after a 10-hour break', answer: 'Violation', why: 'The limit is 11 hours of driving after 10 hours off.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'A driver came on duty at 06:00. When does their 14-hour driving window end?', o: ['20:00', '17:00', '22:00', 'When they reach 11 hours driving'], a: 0, e: 'The window runs 14 hours from coming on duty.' },
            { t: 'scenario', q: 'A log audit shows 2 hours of driving on a truck with no driver logged in. What is this called?', o: ['Unassigned driving', 'Personal conveyance', 'A yard move', 'A split sleeper period'], a: 0, e: 'Unassigned driving must be assigned to a driver or explained.' },
            { t: 'wwyd', q: 'A dispatcher asks you to "make the hours work" for a late load. You:', o: ['The plan must fit the hours; help replan', 'Suggest the driver log the wait as off duty', 'Approve it once, since the load is urgent', 'Tell the driver to decide for themselves'], a: 0, e: 'Plans fit the limits; logs must be true.' }
          ],
          takeaways: ['11 driving, 14-hour window, 30-minute break, 60/70 with 34-hour restart.', 'Safety audits; dispatch plans; the driver decides on fatigue.', 'Unassigned driving gets assigned or explained.'],
          tips: ['Ask "when did they come on duty?" before anything else.'],
          mistakes: ['Thinking a wait at the shipper stops the 14-hour clock.']
        },
        {
          id: 'l2', title: 'ELDs, Log Audits and Pressure', minutes: 12,
          objectives: ['Explain who edits and certifies ELD records', 'Know what to do when an ELD malfunctions', 'Recognize coercion and why it is prohibited'],
          body: [
            `Most drivers record hours on an **electronic logging device (ELD)**. The carrier keeps records of duty status and **supporting documents** (such as fuel receipts and bills of lading) for **6 months** (395.8(k)), and audits them against each other.`,
            { h: 'Edits' },
            `The **driver** certifies their own logs. The carrier may **propose** an edit, with a note, but it only takes effect when the driver accepts it. Nobody may change records to hide a violation. Since April 1, 2026, ELD tampering is an out-of-service violation in the CVSA criteria.`,
            { h: 'When the ELD fails' },
            { ol: ['The driver notes the malfunction and tells the carrier.', 'The driver keeps paper logs (or other approved records) and reconstructs the current day and the previous 7 days.', 'The carrier gets the ELD repaired or replaced within **8 days**, or asks FMCSA for more time (395.34).'] },
            { h: 'Coercion' },
            `Pressuring a driver to break safety rules, such as hours limits, by threatening loss of work or pay is **coercion**, prohibited by 49 CFR 390.6. Drivers can report it to FMCSA.`,
            { callout: { kind: 'safety', title: 'Say it the right way', text: '"Can you make it legally, or should I move the appointment?" is a question. "Make it or you\'re off next week\'s loads" may be coercion.' } }
          ],
          example: { title: 'The fuel receipt', text: 'A log showed a driver off duty in Ohio at 14:00, but a fuel receipt put the truck in Indiana at 14:10. The audit flagged it, the driver explained a wrong status selection, and the carrier proposed a correction the driver accepted. A coaching note went in the file; the record stayed true.' },
          practical: { title: 'ELD down', blocks: [
            { exercise: { type: 'order', prompt: 'A driver\'s ELD stops recording mid-trip. Put the steps in order.', items: ['Driver notes the malfunction', 'Driver tells the carrier', 'Driver keeps paper logs and rebuilds the last 7 days', 'Carrier repairs or replaces the ELD within 8 days'] } }
          ] },
          check: [
            { t: 'scenario', q: 'Safety finds a log error. How is it corrected?', o: ['Carrier proposes an edit; driver accepts it', 'Safety edits the log and certifies it', 'The ELD vendor deletes the wrong entry', 'Dispatch overwrites it from the load record'], a: 0, e: 'The driver certifies their own records.' },
            { t: 'scenario', q: 'A driver\'s ELD malfunctions on Monday. How long does the carrier have to fix it?', o: ['8 days', '24 hours', '30 days', 'Until the next annual'], a: 0, e: '395.34: repair or replace within 8 days, unless FMCSA extends it.' },
            { t: 'scenario', q: 'Which dispatcher message may be coercion?', o: ['"Make it or you\'re off next week\'s loads."', '"Can you make it legally, or should I move it?"', '"Let me know your hours and I\'ll replan."', '"Rest first; I\'ll call the receiver for you."'], a: 0, e: 'Threatening someone\'s work to push them past safety rules is coercion, prohibited under 49 CFR 390.6. Asking whether a load can be done legally, or offering to replan, respects the rules; that\'s normal dispatch work.' }
          ],
          takeaways: ['Keep RODS and supporting documents 6 months.', 'The driver certifies; the carrier proposes edits.', 'ELD malfunction: paper logs; fix within 8 days.', 'Coercion is prohibited; ELD tampering is out of service.'],
          tips: ['Compare fuel and toll records to logs in every audit sample.'],
          mistakes: ['Editing a log "to save the driver a violation".']
        }
      ]
    },
    /* ---------------- M4 ---------------- */
    {
      id: 'm4', title: 'Inspections and Out-of-Service', summary: 'Driver inspections, the annual inspection, and roadside inspections.',
      lessons: [
        {
          id: 'l1', title: 'DVIRs and the Annual Inspection', minutes: 12,
          objectives: ['Describe the pre-trip and post-trip inspection duties', 'Explain how a DVIR defect gets closed', 'Know the annual inspection requirement and records'],
          body: [
            `Drivers inspect before driving (392.7) and at the end of each day's work (396.11). For property carriers, a written **driver vehicle inspection report (DVIR)** is needed when the driver finds or is told of a defect that affects safety.`,
            { ig: 'process', icon: 'clipboard', title: 'Closing the DVIR loop', items: [
              { icon: 'clipboard', t: 'Driver reports', d: 'Defect on the DVIR' },
              { icon: 'wrench', t: 'Repair', d: 'Or certify not needed' },
              { icon: 'check-circle', t: 'Certify', d: 'Carrier signs the fix' },
              { icon: 'user', t: 'Next driver', d: 'Reviews and signs' }
            ], note: 'The carrier keeps the DVIR and certifications for 3 months.' },
            { h: 'Annual inspection' },
            `Every CMV needs a **periodic (annual) inspection** at least every 12 months by a qualified inspector (396.17). Proof travels with the vehicle (the report or a decal), and the carrier keeps the inspection report for **14 months** (396.21).`,
            { callout: { kind: 'info', title: 'Maintenance owns the repair', text: 'Maintenance repairs and certifies; safety audits that every DVIR defect was closed before the unit ran again, and that no annual is overdue.' } },
            `More detail: [Maintenance lesson on the DVIR loop](#/lesson/beginner/m9/l1).`
          ],
          example: { title: 'The overdue decal', text: 'A roadside inspector found a trailer whose last annual inspection was 13 months old. It was a violation on the carrier\'s record. Safety added annual due dates to the yard check list, with a 30-day warning to maintenance.' },
          practical: { title: 'DVIR or not?', blocks: [
            { exercise: { type: 'choose', prompt: 'A driver finishes the day with no defects found on a property-carrying truck. What is required?', options: [
              { text: 'A post-trip inspection, but no written DVIR', correct: true, why: 'Property carriers need a DVIR when a defect is found or reported.' },
              { text: 'A written DVIR marked "no defects"', correct: false, why: 'Not required for property carriers since 2014, though some companies require it.' },
              { text: 'Nothing at all', correct: false, why: 'The inspection is still required.' },
              { text: 'An annual inspection', correct: false, why: 'Annuals are every 12 months, not daily.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'A driver writes "left brake chamber leaking" on a DVIR. What must happen before the truck runs again?', o: ['Repair, or certify a repair isn\'t needed', 'The next driver checks it on the pre-trip', 'Safety files the DVIR for 3 months', 'The driver initials the defect again'], a: 0, e: 'The carrier repairs or certifies before the unit is driven.' },
            { t: 'scenario', q: 'How often does a CMV need a periodic inspection?', o: ['At least every 12 months', 'At least every 24 months, or sooner', 'At every PM service', 'At least every 6 months'], a: 0, e: '396.17: at least every 12 months.' },
            { t: 'scenario', q: 'How long does the carrier keep a DVIR with its repair certification?', o: ['3 months', '14 months', '6 months', '3 years'], a: 0, e: '396.11: three months from the report.' }
          ],
          takeaways: ['Pre-trip before driving; post-trip at day\'s end.', 'DVIR when a defect is found; repair or certify before driving.', 'Annual inspection every 12 months; keep it 14 months.', 'DVIRs kept 3 months.'],
          tips: ['Audit DVIR defects against work orders every month.'],
          mistakes: ['A defect written on a DVIR with no repair record.']
        },
        {
          id: 'l2', title: 'Roadside Inspections and Out-of-Service Orders', minutes: 13,
          objectives: ['Describe the main roadside inspection levels', 'Explain what an out-of-service order means', 'Handle an inspection report after the fact'],
          body: [
            `Inspectors use CVSA's North American Standard inspection procedures. The most common levels:`,
            { table: { head: ['Level', 'What is checked'], rows: [
              ['I', 'Full inspection: driver documents and the vehicle, including under it'],
              ['II', 'Walk-around: driver and vehicle, without getting under it'],
              ['III', 'Driver only: license, medical, hours, records'],
              ['V', 'Vehicle only, often at the carrier\'s site']
            ] } },
            { h: 'Out of service' },
            `If the inspector finds a condition on CVSA's **out-of-service (OOS) criteria**, the driver or vehicle is placed **out of service**: it may not move until the condition is fixed (or, for some driver OOS, until enough off-duty time passes). The criteria are updated every **April 1**. The 2026 edition added ELD tampering; English language proficiency became an OOS condition in June 2025.`,
            { h: 'After the inspection' },
            { ol: ['Driver sends the report to the carrier the same day.', 'Maintenance repairs vehicle violations; safety handles driver violations.', 'Within **15 days** the carrier certifies on the report that every violation was fixed, sends the report back only if the issuing state asks for it, and keeps a copy for 12 months (396.9).', 'Safety checks the record on FMCSA\'s systems and challenges real errors through **[[DataQs]]**, FMCSA\'s online system for asking for a record to be reviewed.'] },
            { callout: { kind: 'warning', title: 'OOS means stop', text: 'Moving a vehicle or driver that is out of service, before the condition is fixed, is a serious violation. Nobody "just drives it to the shop" unless the inspector allows it.' } }
          ],
          example: { title: 'Clean inspections count too', text: 'A Level I inspection with no violations still goes on the record and helps the carrier\'s scores. Safety asks drivers to send every report, clean or not, so the files match FMCSA\'s data.' },
          practical: { title: 'After a roadside', blocks: [
            { exercise: { type: 'order', prompt: 'A truck gets a brake violation at a roadside inspection. Order the steps.', items: ['Driver sends the report the same day', 'Maintenance repairs the brake', 'Carrier certifies the correction on the report', 'Copy filed; report returned if the state asks'] } }
          ] },
          check: [
            { t: 'scenario', q: 'An inspector checks a driver\'s license, medical and hours, and skips the truck. Which level is it?', o: ['Level III', 'Level I', 'Level II', 'Level V'], a: 0, e: 'Level III is driver-only.' },
            { t: 'wwyd', q: 'A truck is placed out of service for brakes 5 miles from your shop. Dispatch wants it driven there. You:', o: ['No: repair on site or tow', 'Yes, slowly, with hazards on the whole way', 'Yes, if the driver agrees', 'Yes, using back roads'], a: 0, e: 'An OOS vehicle may not move until the condition is fixed.' },
            { t: 'scenario', q: 'An inspection report lists a violation for a part your truck doesn\'t have. What can safety do?', o: ['Challenge it in DataQs with evidence', 'Ask the driver to call the inspector', 'Wait for the violation to drop off the record', 'Delete it from the company file'], a: 0, e: 'DataQs is the route for disputing data on FMCSA systems.' }
          ],
          takeaways: ['Level I full, II walk-around, III driver, V vehicle-only.', 'OOS: no movement until fixed.', 'Certify corrections within 15 days; return the report if the state asks.', 'Dispute real errors through DataQs.'],
          tips: ['Collect every inspection report, clean ones too.'],
          mistakes: ['Driving an OOS truck "just to the shop".']
        }
      ]
    },
    /* ---------------- M5 ---------------- */
    {
      id: 'm5', title: 'Crashes and Speaking Up', summary: 'The first steps after a crash, and your part in keeping the company compliant.',
      lessons: [
        {
          id: 'l1', title: 'When a Crash Happens', minutes: 13,
          objectives: ['Take the first steps after a crash call', 'Recognize a DOT-recordable crash', 'Explain why safety must hear at once'],
          body: [
            `Every crash call starts the same way: **is anyone hurt, and is the scene safe?** Then protect the scene, gather facts and tell safety.`,
            { ig: 'process', icon: 'alert', title: 'First steps', items: [
              { icon: 'users', t: 'Injuries?', d: '911 first' },
              { icon: 'shield', t: 'Protect', d: 'Flashers, warning devices' },
              { icon: 'file', t: 'Record', d: 'Photos, names, police report number' },
              { icon: 'phone', t: 'Safety', d: 'At once: time limits apply' }
            ] },
            { h: 'What makes a crash recordable' },
            `Under 49 CFR 390.5, a crash involving a CMV on a public road is an **accident** when it results in a **fatality**, an **injury treated away from the scene**, or **disabling damage that needs a tow**. These go in the carrier's **[[Accident register|accident register]]**, kept for 3 years (390.15). The definition leaves out an injury that happens only while someone gets on or off a parked vehicle, or only while cargo is loaded or unloaded.`,
            { h: 'Why safety must hear now' },
            `Some crashes require **post-accident drug and alcohol tests**: always after a death, and after an injury treated away from the scene or a tow when the police cite our driver (382.303). Alcohol tests should be done within 2 hours, and attempts stop at **8 hours**; drug tests stop at **32 hours**. Safety decides whether a test is required, so a crash call that waits until morning can make a required test impossible.`,
            { callout: { kind: 'warning', title: 'Facts, not fault', text: 'Drivers shouldn\'t argue fault at the scene. Staff shouldn\'t either: record what happened, in the driver\'s words, and leave fault to safety, insurers and investigators.' } }
          ],
          example: { title: 'The call at 02:40', text: 'A driver reports his trailer hit a car while he changed lanes; the car was towed, its driver was taken to hospital, and the officer cited our driver. The after-hours agent confirms nobody else is hurt, gets the police report number and photos, and calls the safety on-call at 02:50. Safety confirms that a tow plus a citation requires a post-accident test and arranges it at 04:10, well inside the limits.' },
          practical: { title: 'Recordable?', blocks: [
            { exercise: { type: 'classify', prompt: 'Is it a DOT-recordable accident?', categories: ['Recordable', 'Not recordable'], items: [
              { text: 'Car towed from the scene after hitting the truck', answer: 'Recordable', why: 'Disabling damage needing a tow.' },
              { text: 'Mirror clipped in a customer\'s private lot, no injuries', answer: 'Not recordable', why: 'No injury, tow or fatality; still report it to safety.' },
              { text: 'Car driver taken to hospital for treatment', answer: 'Recordable', why: 'Injury treated away from the scene.' },
              { text: 'Truck scrapes a pole, drives away, no injuries', answer: 'Not recordable', why: 'No tow, injury or fatality; report it anyway.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'A driver calls: crash on the interstate, the other driver is bleeding. What comes first?', o: ['Make sure 911 is called', 'Get the police report number', 'Ask who caused the crash', 'Call the insurance company'], a: 0, e: 'Life safety first.' },
            { t: 'scenario', q: 'Which crash meets the 390.5 accident definition?', o: ['A car towed with disabling damage', 'A scraped bumper with no injuries', 'A tire blowout with no other damage or injury', 'A trailer door dented at a dock'], a: 0, e: 'Under 49 CFR 390.5, a crash counts as an accident if there is a fatality, an injury treated away from the scene, or a vehicle towed because of disabling damage. A car towed with disabling damage meets that. Scrapes, dents and a blowout alone don\'t.' },
            { t: 'wwyd', q: 'A crash with a tow happens at 23:00. The safety on-call is asleep. You:', o: ['Call them now: test time limits run', 'Email them so they see it first thing in the morning', 'Wait until 06:00 to avoid waking them', 'Put it in the morning handoff for them'], a: 0, e: 'Post-accident tests have hard time limits: alcohol 8 h, drugs 32 h.' }
          ],
          takeaways: ['Injuries and scene safety first.', 'Fatality, injury treated away, or tow: recordable.', 'Accident register kept 3 years.', 'Tell safety at once: test time limits run.'],
          tips: ['Get the police report number on the first call.'],
          mistakes: ['Waiting until morning to tell safety.', 'Arguing fault with the driver on the phone.']
        },
        {
          id: 'l2', title: 'Your Part: Decide, Escalate, Speak Up', minutes: 11,
          objectives: ['Name what each department decides and escalates on safety', 'Explain how records must be kept', 'Describe protection for people who report safety concerns'],
          body: [
            `Compliance isn't only the safety team's job. Each department owns part of it.`,
            { table: { head: ['Role', 'Decides', 'Brings to safety'], rows: [
              ['Dispatcher', 'Plans that fit the hours; replanning when a driver is tired', 'Hours doubts, coercion concerns, crashes'],
              ['Maintenance coordinator', 'Repairs, DVIR certification, annual scheduling', 'OOS orders, inspection reports, recurring defects'],
              ['After-hours agent', 'Gathering facts, keeping the driver safe', 'Crashes, injuries, OOS at night'],
              ['Manager', 'Resources and priorities', 'Anything that would bend a rule to meet a target']
            ] } },
            { h: 'Records stay true' },
            `Logs, DVIRs, test records and inspection reports are evidence. Never change, back-date or delete them. If something is wrong, add a dated correction through the proper process.`,
            { h: 'Speaking up is protected' },
            `Federal law (49 U.S.C. 31105, the STAA) protects drivers and other employees who report safety violations or refuse to drive in violation of safety rules from **retaliation**. Report concerns to your safety manager; your company may also have an anonymous line.`,
            { callout: { kind: 'safety', title: 'Stop-work is everyone\'s right', text: 'If a truck or driver is unsafe to go, anyone can say stop and bring in safety. Nobody is punished for a good-faith safety stop.' } }
          ],
          example: { title: 'The quiet report', text: 'A coordinator noticed a supervisor asking drivers to log waiting time as off duty. She sent the dates to the safety manager. Safety audited the logs, retrained the supervisor and corrected the practice. The coordinator\'s job was never at risk, as the law and the company policy require.' },
          practical: { title: 'Decide or escalate?', blocks: [
            { exercise: { type: 'classify', prompt: 'You are a dispatcher. Decide or bring to safety?', categories: ['Decide', 'Bring to safety'], items: [
              { text: 'Moving an appointment so the driver stays legal', answer: 'Decide', why: 'Planning is dispatch\'s job.' },
              { text: 'A supervisor told a driver to skip the 30-minute break', answer: 'Bring to safety', why: 'Possible coercion and a violation.' },
              { text: 'A driver says he feels too tired to drive', answer: 'Decide', why: 'Support the driver and replan; tell safety if it repeats.' },
              { text: 'A driver mentions a new prescription that makes him drowsy', answer: 'Bring to safety', why: 'Medical qualification is safety\'s decision.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'A coordinator finds a DVIR with the wrong date written on it. What is right?', o: ['Add a dated correction, keep the original', 'Overwrite the date so the record is accurate', 'Shred it and write a new DVIR', 'Leave it, as nobody will notice'], a: 0, e: 'Records are evidence: correct by adding, not changing.' },
            { t: 'scenario', q: 'A driver refuses a load that would break the hours rules. What protects them?', o: ['49 U.S.C. 31105 (STAA)', 'The carrier\'s rate confirmation', 'The CVSA OOS criteria', 'The driver\'s union contract'], a: 0, e: 'The STAA (49 U.S.C. 31105) protects employees who report safety violations or refuse to drive when it would break safety rules. A rate confirmation and the CVSA out-of-service criteria aren\'t whistleblower protections, and a union contract isn\'t federal law.' },
            { t: 'scenario', q: 'A dispatcher decides to replan a load for a tired driver. Is that their call?', o: ['Yes: replanning is dispatch\'s job', 'No: safety must approve each replan first', 'No: the customer must agree first', 'Yes, once the driver has slept first'], a: 0, e: 'Yes. Planning loads within the rules is dispatch\'s job, and replanning for a tired driver is exactly that. Safety doesn\'t approve every replan; repeated fatigue issues with the same driver or lane go to safety.' }
          ],
          takeaways: ['Each department owns part of compliance.', 'Never change records; add dated corrections.', 'Reporting and refusing unsafe work are protected (STAA).', 'Anyone can say stop for safety.'],
          tips: ['Write down dates and facts when you report a concern.'],
          mistakes: ['Keeping quiet because "it\'s not my department".']
        }
      ]
    }
  ],
  final: { id: 'safety-final', kind: 'exam', title: 'Safety Final: A Week on the Safety Desk', minutes: 20 }
};
TRACKS.push(SAFETY);
