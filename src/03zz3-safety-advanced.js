/* ---------------------------------------------------------------------------
   CONTENT — SAFETY & COMPLIANCE ACADEMY: Advanced, "Running Compliance".
   For safety and compliance staff who run the program day to day. Roles are
   generic; each carrier sets its own owners and procedures.
   Public rules and sources cited (checked December 2026):
   - 49 CFR 382.303 (post-accident testing; alcohol 2 h record / 8 h stop,
     drugs 32 h stop), 382.305 (random), 382.307 and 382.603 (reasonable
     suspicion; supervisor training 60 min drugs + 60 min alcohol), 382.211
     (refusal), 382.401 (retention), 382.701-717 (Clearinghouse), Part 40
     subpart O (SAP, return-to-duty, follow-up: at least 6 tests in the first
     12 months). 2026 FMCSA minimum random rates 50% / 10%.
   - 49 CFR 390.5, 390.15 (accident register, 3 years).
   - FMCSA Crash Preventability Determination Program: 21 eligible crash
     types for crashes on or after December 1, 2024 (FMCSA CPDP fact sheet).
   - CSA/SMS: seven BASICs, SMS methodology v3.21 (updated May 2026);
     redesign approved November 2024, not launched as of late 2026.
   - DataQs: three-stage state review required by FMCSA's April 2026 notice,
     phased in from late 2026 (FMCSA newsroom, 15 April 2026).
   - 49 CFR 385.13, 385.15, 385.17 (ratings; unsatisfactory: hazmat and
     passenger carriers prohibited from day 46, others from day 61; upgrade
     review 30 days hazmat/passenger, 45 days others; administrative review
     within 90 days, within 15 days after a proposed Unsatisfactory), 385.307 (new entrant audit within 12 months, 18-month program),
     Part 385 Appendix B (acute and critical violations), 390.19 (MCS-150
     update every 24 months).
   - 49 CFR 392.9, 393.104-393.110 (securement: aggregate working load
     limit at least half the cargo weight; tie-down count by length/weight;
     driver checks within the first 50 miles, then at a change of duty status,
     every 3 hours or 150 miles).
   - 49 CFR 172.704 (hazmat training every 3 years; records kept for current
     training plus 90 days after employment), 172.604.
   - 49 CFR 390.6 and 386.12(c) (coercion complaint to FMCSA within 90 days);
     49 U.S.C. 31105 (STAA; complaint to OSHA within 180 days).
   All units, people and companies are fictional.
   --------------------------------------------------------------------------- */
const SAFETY_ADV = {
  id: 'safadvanced', dept: 'safety', tier: 'Advanced',
  level: 'Safety Advanced', title: 'Running Compliance', short: 'Safety Advanced',
  icon: 'clipboard', color: 'var(--track-safety)', certTitle: 'Compliance Specialist',
  summary: 'Run the program day to day: post-accident decisions and crash files, the drug and alcohol program in practice, CSA data and DataQs, audits and investigations, record retention, cargo securement, hazmat records and driver complaints.',
  outcomes: [
    'Decide whether a crash needs post-accident testing, within the time limits',
    'Keep the accident register and crash files that hold up later',
    'Run random selection, reasonable suspicion and return-to-duty correctly',
    'Read a CSA profile and challenge real data errors',
    'Prepare for an audit or investigation and keep records for the right time',
    'Handle securement, hazmat records and driver complaints within the rules'
  ],
  modules: [
    /* ---------------- M1 ---------------- */
    {
      id: 'm1', title: 'After a Crash', summary: 'Testing decisions, the accident register and preventability.',
      lessons: [
        {
          id: 'l1', title: 'Post-Accident Testing Decisions', minutes: 13,
          objectives: ['Decide when post-accident testing is required', 'Work within the alcohol and drug time limits', 'Record why a test was late or not done'],
          body: [
            `Post-accident tests under 49 CFR 382.303 depend on **what happened** and whether **our driver got a citation** for a moving violation arising from the crash. A crash with none of the results in the table below (nobody killed, nobody taken for treatment away from the scene, no vehicle towed because it couldn\'t be driven) isn\'t a DOT accident, so there is no post-accident test even if our driver is cited.`,
            { table: { head: ['Crash result', 'Citation to our driver?', 'Test required?'], rows: [
              ['Someone died', 'Yes or no', '**Yes**, always'],
              ['Injury treated away from the scene', 'Yes', '**Yes**'],
              ['Injury treated away from the scene', 'No', 'No'],
              ['Vehicle towed with disabling damage', 'Yes', '**Yes**'],
              ['Vehicle towed with disabling damage', 'No', 'No']
            ] } },
            { h: 'The clock' },
            { ig: 'process', icon: 'clock', title: 'From the crash', items: [
              { icon: 'alert', t: '0 h', d: 'Crash; no alcohol for the driver for 8 h or until tested' },
              { icon: 'clock', t: '2 h', d: 'Alcohol test not done? Write down why' },
              { icon: 'clock', t: '8 h', d: 'Stop trying alcohol; record why' },
              { icon: 'clock', t: '32 h', d: 'Stop trying drugs; record why' }
            ] },
            `A citation often comes hours or days later. If it comes inside the time limits, test then. Tests done by police may substitute if they meet the rule; get the results.`,
            { callout: { kind: 'warning', title: 'Decide fast, decide in writing', text: 'Write down the time of the crash, what you knew, the decision and who made it. "We weren\'t told until morning" is a reason you must record, not an excuse that removes the requirement.' } }
          ],
          example: { title: 'The late citation', text: 'A crash at 21:00 sent a car driver to hospital. No citation at the scene, so no test was needed. At 11:00 the next day the police told the carrier its driver had been cited. That was 14 hours after the crash: too late for alcohol, still inside 32 hours for drugs. Safety sent the driver for a drug test at once and recorded why there was no alcohol test.' },
          practical: { title: 'Test or not?', blocks: [
            { exercise: { type: 'classify', prompt: 'Is a post-accident test required?', categories: ['Test', 'No test'], items: [
              { text: 'A pedestrian died; our driver wasn\'t cited', answer: 'Test', why: 'A fatality always requires a test.' },
              { text: 'Car towed; our driver cited for following too closely', answer: 'Test', why: 'A tow for disabling damage plus a citation to our driver requires a test.' },
              { text: 'Car driver treated at hospital; the other driver was cited', answer: 'No test', why: 'Injury, but no citation to our driver.' },
              { text: 'Our truck towed after hitting ice; no citation', answer: 'No test', why: 'Tow without a citation.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'A car is towed after a crash and our driver is cited at the scene. Is a post-accident test required?', o: ['Yes: a tow plus a citation', 'No: nobody was hurt', 'Just when the police ask for one', 'An alcohol test, but no drug test'], a: 0, e: '382.303: disabling damage with a tow plus a citation to our driver.' },
            { t: 'scenario', q: 'A citation arrives 14 hours after a crash that requires testing. What can still be done?', o: ['A drug test; record why no alcohol test', 'An alcohol and a drug test, both', 'Nothing: the window closed at 8 hours', 'An alcohol test with a note on timing'], a: 0, e: 'Alcohol stops at 8 hours; drugs can be tested up to 32 hours.' },
            { t: 'scenario', q: 'An alcohol test was done 3 hours after a crash. What must the file contain?', o: ['A record of why it took over 2 hours', 'Nothing: it was within the 8 hours', 'A second alcohol test to confirm it', 'The driver\'s signed statement of fault'], a: 0, e: 'Over 2 hours: record the reason.' }
          ],
          takeaways: ['Fatality: always test. Injury or tow: test if our driver is cited.', 'Alcohol: record after 2 h, stop at 8 h. Drugs: stop at 32 h.', 'Late citations can still trigger tests inside the limits.', 'Record every decision and every delay.'],
          tips: ['Ask "was our driver cited?" on every crash call, and again the next day.'],
          mistakes: ['Deciding not to test because "it wasn\'t our fault".']
        },
        {
          id: 'l2', title: 'The Accident Register and Crash Files', minutes: 12,
          objectives: ['Keep an accident register that meets the rule', 'Build a crash file that holds up later', 'Preserve evidence when a claim or lawsuit is possible'],
          body: [
            `Every [[Recordable accident|recordable accident]] (a crash with a death, an injury treated away from the scene, or a vehicle towed because it couldn\'t be driven) goes in the **accident register** (390.15): date, city or town and state, driver, number of injuries and deaths, and whether hazardous materials (other than fuel) were released, with copies of any accident reports required by a state, government or insurer. It is kept for **3 years** after each accident.`,
            { h: 'The crash file' },
            `The register is the minimum. A good **crash file** has everything needed to answer questions months later.`,
            { ul: ['Police report number and, later, the report', 'Photos of the scene, vehicles, road and signs', 'Driver statement in their own words, written the same day', 'ELD and telematics data, dash camera video', 'Post-accident test decision and results (kept separately, confidentially)', 'Inspection and maintenance records for the unit', 'Insurer and broker notifications with times'] },
            { h: 'Preserve it' },
            `When a claim or lawsuit is possible, **nothing gets deleted**: video, ELD data, messages and the vehicle parts. Your company's legal team or insurer may issue a **legal hold**: a written instruction to keep everything related to the case until it is lifted. Camera systems often overwrite after days; save the clip the same day.`,
            { callout: { kind: 'info', title: 'Report everything internally', text: 'Non-recordable crashes go in the company\'s own log too. Small crashes show patterns before big ones happen.' } }
          ],
          example: { title: 'The video that was gone', text: 'A carrier was sued over a lane-change crash. Its dash camera had recorded the other driver drifting into the truck, but the system overwrote it after 14 days and nobody saved the clip. A same-day save step is now on the crash checklist.' },
          practical: { title: 'Crash file checklist', blocks: [
            { exercise: { type: 'multi', prompt: 'Which belong in the crash file?', options: [
              { text: 'Dash camera clip saved the same day', correct: true, why: 'Key evidence; save before it overwrites.' },
              { text: 'Driver statement written the same day', correct: true, why: 'Details fade within hours, so write it down the same day.' },
              { text: 'The driver\'s post-accident test results in the general crash folder', correct: false, why: 'Results are kept confidentially, separate from the general file.' },
              { text: 'Maintenance records for the truck', correct: true, why: 'Shows the unit\'s condition.' },
              { text: 'The dispatcher\'s opinion of who was at fault', correct: false, why: 'An opinion isn\'t evidence of how the crash happened.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'An auditor asks for the accident register. How far back must it go?', o: ['3 years from each accident', '1 year from each accident', '5 years from each accident', '6 months from each accident'], a: 0, e: '390.15: three years after each accident.' },
            { t: 'scenario', q: 'A lawsuit is likely after a crash. What happens to the truck\'s camera video and ELD data?', o: ['Preserve all of it; nothing is deleted', 'Keep the clips that support our driver', 'Keep it for the usual 14 days, then delete', 'Send it to the other driver\'s insurer'], a: 0, e: 'Preserve all evidence; a legal hold may follow.' },
            { t: 'scenario', q: 'Where are post-accident test results kept?', o: ['Separately and confidentially', 'In the crash file with the photos', 'In the driver\'s DQ file', 'In the accident register'], a: 0, e: 'Testing records are confidential and kept under Part 382.' }
          ],
          takeaways: ['Register: date, place, driver, injuries, deaths, hazmat release; 3 years.', 'Crash file: photos, statements, data, video, records.', 'Preserve everything when a claim is possible.', 'Test results stay confidential and separate.'],
          tips: ['Save camera clips the same day.'],
          mistakes: ['Keeping only the evidence that helps.']
        },
        {
          id: 'l3', title: 'Preventability Reviews and the CPDP', minutes: 12,
          objectives: ['Run an internal preventability review', 'Explain what FMCSA\'s Crash Preventability Determination Program does', 'Decide when to file a CPDP request'],
          body: [
            `Two different questions follow a crash. **Internally**: could our driver reasonably have prevented it? That drives coaching. **At FMCSA**: should this crash count against our safety data?`,
            { h: 'Internal review' },
            `A small panel looks at the facts, video and data and asks what a reasonable professional driver could have done: following distance, speed for conditions, mirror checks, space cushion. The result is **preventable** or **not preventable**, with lessons either way.`,
            { h: 'FMCSA CPDP' },
            `Through **DataQs**, a carrier can ask FMCSA to review whether an eligible crash was **not preventable**. For crashes on or after **December 1, 2024**, FMCSA lists **21 eligible crash types**, such as being struck in the rear or hit while legally stopped. A not-preventable finding is shown on the record and the crash is removed from the Crash Indicator calculation (the Crash Indicator is the part of FMCSA\'s safety scores built from crash history; module 3 explains the scores). The police report is required, and FMCSA can\'t review crashes more than 5 years old.`,
            { callout: { kind: 'warning', title: 'Evidence wins', text: 'Requests need documents: police report, photos, video. Requests without evidence, or for crash types that aren\'t eligible, are closed. Check FMCSA\'s eligibility guide first.' } }
          ],
          example: { title: 'The parked truck', text: 'A truck parked legally at a customer\'s curb was hit by a car that ran off the road. Safety filed a CPDP request with the police report and photos. FMCSA found it not preventable; the crash stayed on the record, marked not preventable, and out of the Crash Indicator.' },
          practical: { title: 'File or not?', blocks: [
            { exercise: { type: 'choose', prompt: 'Which crash is the best candidate for a CPDP request?', options: [
              { text: 'Truck struck in the rear while stopped at a red light, with dash video', correct: true, why: 'An eligible type with strong evidence.' },
              { text: 'Truck hit a car while changing lanes; no video', correct: false, why: 'Lane changes by our driver rarely fit, and there is no evidence.' },
              { text: 'A non-recordable mirror strike in a yard', correct: false, why: 'It isn\'t on the record to begin with.' },
              { text: 'A crash with a pending lawsuit and no police report yet', correct: false, why: 'Wait for the documents; evidence is required.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'What does an internal preventability review decide?', o: ['Whether our driver could have prevented it', 'Whether the crash goes in the accident register', 'Whether a post-accident test is required', 'Whether the other driver gets a citation'], a: 0, e: 'An internal preventability review asks whether our driver could have done something to avoid the crash, and the result drives coaching. Whether it goes in the accident register and whether a post-accident test is needed are decided by other rules, not this review.' },
            { t: 'scenario', q: 'Through the CPDP, FMCSA agrees our driver couldn\'t have avoided a crash. What happens?', o: ['It stays listed but leaves the Crash Indicator', 'It is erased from the carrier\'s FMCSA crash records', 'The other driver\'s insurer pays the claim', 'The carrier\'s safety rating is upgraded'], a: 0, e: 'When FMCSA finds a crash not preventable through the CPDP, it stays on the record, marked not preventable, and is left out of the Crash Indicator. It isn\'t erased, it doesn\'t decide who pays the claim, and it doesn\'t change the safety rating by itself.' },
            { t: 'scenario', q: 'What most often decides a CPDP request?', o: ['Evidence: police report, photos, video', 'How long the carrier has been operating', 'The driver\'s years of experience', 'The number of trucks in the fleet'], a: 0, e: 'Evidence wins; check eligibility first.' }
          ],
          takeaways: ['Internal review: could our driver have prevented it?', 'CPDP: should FMCSA count it?', '21 eligible crash types since December 2024.', 'File with evidence; check eligibility first.'],
          tips: ['Run the internal review within a week, while memories are fresh.'],
          mistakes: ['Filing CPDP requests with no documents.']
        }
      ]
    },
    /* ---------------- M2 ---------------- */
    {
      id: 'm2', title: 'The Drug and Alcohol Program in Practice', summary: 'Random selection, reasonable suspicion, refusals and return-to-duty.',
      lessons: [
        {
          id: 'l1', title: 'Running Random Selection', minutes: 12,
          objectives: ['Set up a random pool that meets the rate', 'Keep selection random and unannounced', 'Keep the records that prove it'],
          body: [
            `Random testing only works if drivers can't predict it. The carrier\'s **designated employer representative (DER)**, who runs its testing program, or a consortium/third-party administrator (C/TPA) that runs it for several carriers, makes a **scientifically valid** selection from the pool of covered drivers: a computer random-number generator or a random-number table matched to driver ID numbers, never someone choosing names (382.305).`,
            { ul: ['**Rate**: in 2026, enough drug tests for at least **50%** of the average number of drivers in the pool, and alcohol tests for **10%**.', '**Spread**: selections and tests through the year, not all in one month.', '**Equal chance**: every driver has the same chance each time, even if tested last time.', '**Unannounced**: once notified, the driver goes straight to the site.', '**Alcohol timing**: just before, during or just after safety-sensitive work.'] },
            { h: 'Records' },
            `Keep the pool list, the selection lists, who was tested and why any selected driver was not (on leave, no longer employed), and the calculation showing the rate was met.`,
            { callout: { kind: 'warning', title: 'No swaps', text: 'A selected driver can only be skipped for a legitimate, documented reason, such as long-term leave. "He\'s on a load" isn\'t one: plan the load around the test. A driver away for only part of the selection period, such as a few days\' vacation, is tested when back; only one away for the whole period may be replaced by an alternate.' } }
          ],
          example: { title: 'The December rush', text: 'A carrier\'s C/TPA found in November that random drug tests so far covered only 30% of the average pool, against the 50% minimum. Testing another 20% of drivers in December met the number but looked like what it was: a catch-up, with drivers able to guess they were next. Safety now checks the count every quarter.' },
          practical: { title: 'Is this right?', blocks: [
            { exercise: { type: 'classify', prompt: 'Correct practice or a problem?', categories: ['Correct', 'Problem'], items: [
              { text: 'A driver tested in March is selected again in June', answer: 'Correct', why: 'Every driver has an equal chance every time.' },
              { text: 'Dispatch picks drivers who are near the clinic', answer: 'Problem', why: 'Selection must be random.' },
              { text: 'The count is checked every quarter', answer: 'Correct', why: 'Spread through the year.' },
              { text: 'A selected driver is told to report after finishing his week', answer: 'Problem', why: 'Once notified, he goes right away.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'A pool averaged 120 drivers in 2026. How many random drug tests are needed at minimum?', o: ['60', '12', '120', '30'], a: 0, e: '50% of the average pool for drugs.' },
            { t: 'scenario', q: 'A driver tested in March is selected again in May. What happens?', o: ['He is tested again', 'He is skipped this time', 'Another driver is picked', 'He tests next quarter'], a: 0, e: 'Every driver has the same chance each selection.' },
            { t: 'wwyd', q: 'A selected driver is mid-load 30 minutes from the site. Dispatch asks to wait until Friday. You:', o: ['Send him now and replan the load', 'Wait until Friday to avoid a late load', 'Select a different driver instead', 'Test him at his next home time'], a: 0, e: 'Once notified, the driver goes promptly.' }
          ],
          takeaways: ['2026: 50% drugs, 10% alcohol of the average pool.', 'Random, spread through the year, equal chance each time.', 'Once notified, straight to the site.', 'Keep pool, selection and rate records.'],
          tips: ['Check the year-to-date count each quarter.'],
          mistakes: ['Letting dispatch influence who gets tested.']
        },
        {
          id: 'l2', title: 'Reasonable Suspicion and Refusals', minutes: 12,
          objectives: ['Explain who may order a reasonable suspicion test and on what basis', 'Recognize what counts as a refusal', 'Document both correctly'],
          body: [
            `A **reasonable suspicion** test is based on **specific, contemporaneous** observations of the driver's appearance, behavior, speech or body odour by a supervisor trained under 382.603: at least **60 minutes on drugs and 60 minutes on alcohol**. A rumour, a phone call or an anonymous tip is not enough.`,
            { h: 'Document it' },
            `Write down what was seen and when, and sign it: within **24 hours** of the observation for drugs, or before the results are released, whichever is earlier (382.307). Don't let the driver drive to the site.`,
            { h: 'Refusals' },
            `A **refusal** is treated as a violation, like a positive. Refusals include not showing up in a reasonable time, leaving before the test is done, not giving a sample without a medical reason, failing to cooperate, adulterating or substituting a sample, and admitting adulteration. Deciding that a refusal happened is the **employer\'s** job (the DER\'s), and it can\'t be handed to a collector or a third-party administrator (49 CFR 40.355(i)). Two kinds are decided by the **medical review officer (MRO)**, the doctor who reviews lab results: a sample the lab finds adulterated (tampered with) or substituted (swapped), and a driver who can\'t give enough sample, where the MRO decides whether there is a real medical reason.`,
            { callout: { kind: 'safety', title: 'Never let them drive', text: 'A driver who seems impaired is taken out of service on the spot and driven to the site by someone else.' } }
          ],
          example: { title: 'The supervisor\'s notes', text: 'At 06:40 a trained terminal supervisor saw driver 233 stumbling, smelling of alcohol and slurring. She wrote it down with the times, called safety, and drove him to the clinic. The breath test confirmed it. Her notes, signed at 07:30, held up when the driver disputed the test.' },
          practical: { title: 'Enough for a test?', blocks: [
            { exercise: { type: 'classify', prompt: 'Reasonable suspicion or not?', categories: ['Reasonable suspicion', 'Not enough'], items: [
              { text: 'A trained supervisor sees slurred speech and smells alcohol', answer: 'Reasonable suspicion', why: 'A trained supervisor\'s specific, current observations support a test.' },
              { text: 'An anonymous caller says the driver drinks', answer: 'Not enough', why: 'Not a trained supervisor\'s observation.' },
              { text: 'The driver had a crash last month', answer: 'Not enough', why: 'History isn\'t a present observation.' },
              { text: 'A trained supervisor sees dilated pupils and erratic behavior', answer: 'Reasonable suspicion', why: 'A trained supervisor\'s specific, current observations support a test.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'A dispatcher hears a rumour that a driver uses drugs. Can safety order a reasonable suspicion test?', o: ['No: a trained supervisor must observe signs', 'Yes: any report of drug use is enough', 'Yes, once two other staff repeat the rumour', 'No, a random test must be used instead'], a: 0, e: 'Specific, contemporaneous observations by a trained supervisor.' },
            { t: 'scenario', q: 'A driver leaves the collection site before giving a sample. What is it?', o: ['A refusal, treated as a violation', 'A missed test to reschedule', 'A negative result for the record', 'A matter for the driver to explain'], a: 0, e: 'Leaving before the test is complete is a refusal.' },
            { t: 'scenario', q: 'How much training does a supervisor need to make reasonable suspicion calls?', o: ['60 minutes on drugs and 60 on alcohol', '30 minutes on drugs and alcohol together', 'A yearly online quiz', 'A CDL and two years of driving'], a: 0, e: '382.603.' }
          ],
          takeaways: ['Reasonable suspicion: a trained supervisor\'s specific, present observations.', 'Training: 60 min drugs + 60 min alcohol.', 'Refusals count as violations.', 'Document the same day; never let the driver drive.'],
          tips: ['Keep a list of trained supervisors on each shift.'],
          mistakes: ['Ordering a test on a rumour.']
        },
        {
          id: 'l3', title: 'Violations and Return-to-Duty', minutes: 12,
          objectives: ['Act at once on a violation', 'Explain the return-to-duty process', 'Keep the Clearinghouse up to date'],
          body: [
            `After a violation (a verified positive, an alcohol result of 0.04 or more, or a refusal; a result of 0.02 to 0.039 isn\'t a violation, but keeps the driver off safety-sensitive work for at least 24 hours under 382.505), the driver is removed from safety-sensitive work **immediately** and given a list of **substance abuse professionals (SAPs)**. The violation goes to the **[[Clearinghouse]]**: the MRO reports verified positive, adulterated and substituted drug results; the carrier reports alcohol results of 0.04 or more, refusals the MRO didn\'t decide, and violations it knows of first-hand (382.705).`,
            { ig: 'process', icon: 'rotate', title: 'Return-to-duty', items: [
              { icon: 'alert', t: 'Remove', d: 'Off safety work at once' },
              { icon: 'user', t: 'SAP', d: 'Evaluation and treatment or education' },
              { icon: 'clipboard', t: 'Return-to-duty test', d: 'Directly observed; negative' },
              { icon: 'rotate', t: 'Follow-up', d: 'At least 6 tests in 12 months' }
            ], note: 'The SAP sets the follow-up plan, which can last up to 5 years.' },
            `The carrier is **not required** to rehire or keep a driver who has a violation; that is company policy. But no carrier may let the driver perform safety-sensitive work until the process is complete. Since November 2024, a driver in **prohibited** status (a violation with return-to-duty not yet finished) also loses CDL privileges at the state.`,
            { callout: { kind: 'info', title: 'Follow-up tests go with the driver', text: 'If the driver moves to a new carrier, the follow-up plan continues there. A full Clearinghouse query shows it.' } }
          ],
          example: { title: 'Back on the board', text: 'Driver 158 refused a test in March. He completed the SAP\'s program, passed an observed return-to-duty test in May, and returned with a plan of 6 follow-up tests in 12 months. Safety scheduled them unannounced, spread across the year.' },
          practical: { title: 'Put it in order', blocks: [
            { exercise: { type: 'order', prompt: 'Order the return-to-duty steps.', items: ['Remove from safety-sensitive work', 'SAP evaluation', 'Complete the SAP\'s program', 'Observed return-to-duty test, negative', 'Follow-up testing'] } }
          ] },
          check: [
            { t: 'scenario', q: 'A driver\'s drug test is verified positive. What happens first?', o: ['Remove him from safety work at once', 'Let him finish today\'s load first', 'Wait for the Clearinghouse to update', 'Ask the SAP if he may drive meanwhile'], a: 0, e: 'Immediate removal.' },
            { t: 'scenario', q: 'What is the minimum follow-up testing in the first 12 months after return-to-duty?', o: ['6 tests', '2 tests', '12 tests', '4 tests'], a: 0, e: 'At least 6 in the first 12 months; up to 5 years.' },
            { t: 'scenario', q: 'Must a carrier rehire a driver who completed return-to-duty?', o: ['No: that is company policy', 'Yes: the law requires it', 'Yes, after a year has passed', 'No, he can\'t drive again'], a: 0, e: 'The rules control safety-sensitive work, not hiring decisions.' }
          ],
          takeaways: ['Violation: remove at once, SAP list, Clearinghouse report.', 'RTD: SAP, program, observed negative test.', 'Follow-up: at least 6 in 12 months, up to 5 years.', 'Rehiring is company policy.'],
          tips: ['Put follow-up dates in a confidential calendar only the DER sees.'],
          mistakes: ['Letting a driver finish a load after a verified positive.']
        }
      ]
    },
    /* ---------------- M3 ---------------- */
    {
      id: 'm3', title: 'CSA, Data and Investigations', summary: 'The BASICs, your profile, DataQs and what happens when FMCSA comes.',
      lessons: [
        {
          id: 'l1', title: 'The Seven BASICs', minutes: 12,
          objectives: ['Name the seven BASICs and what feeds them', 'Explain how time and severity weight the data', 'Know what is changing in the SMS'],
          body: [
            `FMCSA's **Safety Measurement System (SMS)** ranks carriers in seven **BASICs** (Behavior Analysis and Safety Improvement Categories) using 24 months of roadside inspection, crash and investigation data. Recent and severe events weigh more.`,
            { table: { head: ['BASIC', 'Fed by'], rows: [
              ['Unsafe Driving', 'Speeding, lane changes, phone use, seat belts'],
              ['Crash Indicator', 'Recordable crashes'],
              ['HOS Compliance', 'Hours and log violations'],
              ['Vehicle Maintenance', 'Brakes, lights, tires and other defects'],
              ['Controlled Substances/Alcohol', 'Drug and alcohol violations'],
              ['Hazardous Materials Compliance', 'Hazmat papers, placards, securement'],
              ['Driver Fitness', 'Licence and medical problems']
            ] } },
            `FMCSA sets **intervention thresholds** for each BASIC; they are lower for those most linked to crashes. Above a threshold, the carrier is prioritized for an intervention. Each BASIC is shown as a **percentile** from 0 to 100 that compares the carrier with carriers that have a similar number of inspections or crashes; higher is worse. A percentile of 68 means the measure is worse than about 68% of those peers. For most property carriers the threshold is 65 for Unsafe Driving, Crash Indicator and HOS Compliance and 80 for the others (lower for passenger and hazmat carriers).`,
            { h: 'What is changing' },
            `FMCSA approved a redesigned SMS in November 2024 (renamed categories, grouped violations, simpler severity weights). As of late 2026 it has **not launched**; carriers are still measured with the current method (version 3.21, updated May 2026). Check **csa.fmcsa.dot.gov** for the status.`,
            { callout: { kind: 'tip', title: 'Clean inspections help', text: 'Inspections with no violations still count in the calculation and lower the measure in the five inspection-based BASICs (all except Unsafe Driving and the Crash Indicator, which are measured against fleet size and miles). Encourage drivers to accept inspections and send every report.' } }
          ],
          example: { title: 'Lights, not brakes', text: 'A carrier\'s Vehicle Maintenance measure kept rising. Sorting the violations showed 60% were lighting, mostly trailer lamps. A pre-trip lighting check and spare bulbs in every cab cut lighting violations by more than half in a year.' },
          practical: { title: 'Which BASIC?', blocks: [
            { exercise: { type: 'classify', prompt: 'Which BASIC does the violation feed?', categories: ['Unsafe Driving', 'HOS Compliance', 'Vehicle Maintenance', 'Driver Fitness'], items: [
              { text: 'Speeding 15 mph over the limit', answer: 'Unsafe Driving', why: 'Speeding is a driving behavior, so it feeds Unsafe Driving.' },
              { text: 'Driving past the 14-hour window', answer: 'HOS Compliance', why: 'Hours violations feed HOS Compliance.' },
              { text: 'Brake out of adjustment', answer: 'Vehicle Maintenance', why: 'A vehicle defect feeds Vehicle Maintenance.' },
              { text: 'Expired medical certificate', answer: 'Driver Fitness', why: 'A qualification problem feeds Driver Fitness.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'An inspection finds a driver using a hand-held phone while driving. Which BASIC does it feed?', o: ['Unsafe Driving', 'Driver Fitness', 'HOS Compliance', 'Crash Indicator'], a: 0, e: 'Phone use is a driving behavior.' },
            { t: 'scenario', q: 'How many months of data does the SMS use?', o: ['24 months', '12 months', '36 months', '6 months'], a: 0, e: 'Two years, with recent events weighted more.' },
            { t: 'scenario', q: 'A vendor says the new SMS categories replaced the BASICs in 2026. What do you check?', o: ['FMCSA\'s CSA site for current status', 'The vendor\'s own blog for the date', 'A driver forum discussion on it', 'Last year\'s compliance training'], a: 0, e: 'Check the source: FMCSA\'s CSA site (csa.fmcsa.dot.gov) shows what is actually live. As of late 2026 the redesign had not launched. Vendor blogs, forums and last year\'s training can be wrong or out of date.' }
          ],
          takeaways: ['Seven BASICs from 24 months of data.', 'Recent and severe events weigh more.', 'Thresholds are lower for crash-linked BASICs.', 'The SMS redesign is approved but not live: check FMCSA.'],
          tips: ['Sort violations by type before planning a fix.'],
          mistakes: ['Trusting a vendor\'s summary over FMCSA\'s site.']
        },
        {
          id: 'l2', title: 'Reading Your Profile and Using DataQs', minutes: 12,
          objectives: ['Review the carrier\'s SMS profile every month', 'Match FMCSA data to company records', 'File DataQs requests that succeed'],
          body: [
            `Log in to the carrier's SMS profile monthly. Match every inspection and crash to your own records: right unit, right driver, right date. Missing or wrong data changes your measures.`,
            { h: 'What DataQs is for' },
            { compare: {
              yes: { title: 'File a request', items: ['A violation for equipment the truck doesn\'t have', 'An inspection or crash assigned to the wrong carrier', 'A citation dismissed or reduced in court', 'An eligible crash for a preventability review'] },
              no: { title: 'Don\'t file', items: ['A real violation you\'d rather not see', 'An inspector you found rude', 'A request with no documents', 'The same request again after a decision, with nothing new'] }
            } },
            `In April 2026 FMCSA made a **three-stage review** a condition of the states\' federal safety grants, phased in from late 2026: an initial review (a denial can\'t rest on the issuing officer alone), a reconsideration by an independent expert, and a final review by a senior official or panel, each with a deadline. Decisions that leave data unchanged must explain the evidence reviewed and the next steps.`,
            { callout: { kind: 'tip', title: 'Short and documented', text: 'State the error, what the record should say, and attach proof: court disposition (the court\'s record of the outcome), photos, registration, the inspection report itself.' } }
          ],
          example: { title: 'The other carrier\'s crash', text: 'A crash appeared on the profile for a truck the carrier didn\'t own. Safety filed a DataQs request with its fleet list and the other carrier\'s DOT number from the police report. The crash was moved to the right carrier within a month.' },
          practical: { title: 'File or fix?', blocks: [
            { exercise: { type: 'classify', prompt: 'DataQs request or fix it internally?', categories: ['DataQs request', 'Fix internally'], items: [
              { text: 'A speeding citation dismissed in court', answer: 'DataQs request', why: 'Upload the court disposition.' },
              { text: 'Five real lighting violations this month', answer: 'Fix internally', why: 'Real violations need a real fix.' },
              { text: 'An inspection listing a VIN not in your fleet', answer: 'DataQs request', why: 'A unit that isn\'t yours was assigned to you: request a correction.' },
              { text: 'A real HOS violation the driver disputes without evidence', answer: 'Fix internally', why: 'Coach and audit; there is nothing to correct.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'A driver\'s citation from an inspection was dismissed in court. What do you do?', o: ['File DataQs with the court record attached', 'Wait for it to update without any action', 'Call the inspector to ask him to remove it', 'Delete it from the company\'s own records'], a: 0, e: 'DataQs with documents is the route.' },
            { t: 'scenario', q: 'How often should safety review the carrier\'s SMS profile?', o: ['Monthly', 'Yearly', 'After audits', 'When asked'], a: 0, e: 'Monthly reviews catch errors and trends early.' },
            { t: 'scenario', q: 'What makes a DataQs request most likely to succeed?', o: ['A clear error and supporting documents', 'A long letter explaining the driver\'s side', 'Filing it several times in one month', 'Asking a state politician to support it'], a: 0, e: 'State the error and attach proof.' }
          ],
          takeaways: ['Review the profile monthly; match it to your records.', 'DataQs fixes errors, not real violations.', 'Attach documents; be short and specific.', 'States are moving to a three-stage review (FMCSA, 2026).'],
          tips: ['Keep a DataQs log with dates and outcomes.'],
          mistakes: ['Filing requests to make real violations go away.']
        },
        {
          id: 'l3', title: 'Interventions, Investigations and Ratings', minutes: 13,
          objectives: ['Describe FMCSA\'s interventions from warning letter to investigation', 'Explain acute and critical violations and safety ratings', 'Know the deadlines after a poor rating'],
          body: [
            `Carriers above a BASIC threshold, or with a serious crash or complaint, may get an **intervention**: a **warning letter**, an **offsite investigation**, or an **onsite investigation** (focused on the problem areas, or comprehensive). Serious problems can go straight to an onsite investigation.`,
            { h: 'Acute and critical violations' },
            `Investigators look for **acute** violations (so serious that one instance counts, such as letting a driver drive with no valid CDL, or having no drug and alcohol program) and **critical** violations (showing a breakdown in management controls when found in a pattern, such as false logs) listed in Part 385, Appendix B.`,
            { h: 'Ratings' },
            { table: { head: ['Rating', 'Meaning'], rows: [
              ['Satisfactory', 'Adequate safety management controls'],
              ['Conditional', 'Controls don\'t fully meet the standard; the carrier may operate'],
              ['Unsatisfactory', 'Inadequate controls; the carrier will be **prohibited from operating** unless it improves: from day 46 for hazmat and passenger carriers, from day 61 for others']
            ] } },
            `A carrier that has fixed the problems can ask for an **upgrade** at any time (385.17; for a carrier rated Unsatisfactory, FMCSA decides within 30 days for hazmat and passenger carriers and 45 days for others). If it thinks FMCSA made an error, it can ask for an **administrative review** within 90 days (385.15); after a proposed Unsatisfactory, ask within **15 days** so FMCSA can decide before the operating ban starts. FMCSA has proposed changing how safety fitness is decided; check the current rule.`,
            { callout: { kind: 'warning', title: 'Answer fast and in writing', text: 'Every deadline counts from the date of the notice. The safety manager and company leadership own the response; bring in legal counsel early.' } }
          ],
          example: { title: 'From Conditional to Satisfactory', text: 'An investigation found false logs and missing annual inspections: Conditional. The carrier added a monthly log audit, put annual due dates in its maintenance system, documented both for three months and asked for an upgrade with the evidence. FMCSA upgraded it to Satisfactory.' },
          practical: { title: 'Acute or critical?', blocks: [
            { exercise: { type: 'classify', prompt: 'How would an investigator classify it?', categories: ['Acute', 'Critical'], items: [
              { text: 'No drug and alcohol testing program', answer: 'Acute', why: 'One instance is enough.' },
              { text: 'A pattern of false logs', answer: 'Critical', why: 'Shows a breakdown in controls when found in a pattern.' },
              { text: 'A driver used with no valid CDL', answer: 'Acute', why: 'One instance is enough.' },
              { text: 'A pattern of missing annual inspections', answer: 'Critical', why: 'Missing inspections count as critical when they form a pattern.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'A property carrier gets a proposed Unsatisfactory rating. When is it prohibited from operating if it doesn\'t improve?', o: ['From day 61 after the notice', 'From day 46 after the notice', 'On the day the notice arrives', 'After the next annual audit'], a: 0, e: 'Day 46 applies to hazmat and passenger carriers; others day 61.' },
            { t: 'scenario', q: 'Investigators find the carrier has no drug and alcohol program. What kind of violation is it?', o: ['Acute', 'Critical', 'Minor', 'Advisory'], a: 0, e: 'Acute: one instance is enough.' },
            { t: 'scenario', q: 'A carrier fixed the problems behind a Conditional rating. What can it do?', o: ['Ask FMCSA for an upgrade with evidence', 'Wait 5 years for the rating to expire', 'File a DataQs request to remove it', 'Wait for the next investigation to review it'], a: 0, e: '385.17: a rating change may be requested at any time.' }
          ],
          takeaways: ['Interventions: warning letter, offsite, onsite focused or comprehensive.', 'Acute: one instance; critical: a pattern.', 'Unsatisfactory: prohibited from day 46 (hazmat/passenger) or 61 (others).', 'Upgrade requests anytime; administrative review within 90 days.'],
          tips: ['Keep a ready list of corrective actions with evidence.'],
          mistakes: ['Missing a deadline counted from the notice date.']
        }
      ]
    },
    /* ---------------- M4 ---------------- */
    {
      id: 'm4', title: 'Audits and Records', summary: 'Being ready for an audit, and keeping each record for the right time.',
      lessons: [
        {
          id: 'l1', title: 'Ready for an Audit', minutes: 12,
          objectives: ['List what auditors and investigators ask for', 'Explain the new entrant program', 'Keep the carrier\'s registration current'],
          body: [
            `Whether it is a new entrant safety audit or an investigation, the requests are similar. Have them ready, organized by driver and unit.`,
            { ul: ['Driver qualification files for a sample of drivers', 'Drug and alcohol program: policy, random selection records, results, Clearinghouse queries', 'Hours of service records and supporting documents for a sample', 'DVIRs, annual inspections and maintenance files', 'The accident register', 'Proof of insurance'] },
            { h: 'New entrants' },
            `A new carrier is monitored for **18 months**. A safety audit is done within **12 months** for property carriers. Some violations cause **automatic failure**, such as having no drug and alcohol testing program or using a driver without a valid CDL. Two fail the audit only when found in 51% or more of the records checked: not requiring drivers to keep hours records, and running trucks that missed their annual inspection (385.321).`,
            { h: 'Keep registration current' },
            `Every carrier updates its USDOT registration (Form MCS-150), including mileage and power units, **every 24 months** on a schedule set by its USDOT number: the last digit sets the month (1 = January through 9 = September, 0 = October) and the next-to-last digit sets the year (odd digit: odd years; even digit: even years) (390.19). Update it when key information such as the number of power units changes too, because FMCSA\'s safety scores use it. In 2026 FMCSA moved registration to a new system and paused deactivating USDOT numbers for missed updates for a time; check its registration page, and file on schedule anyway.`,
            { callout: { kind: 'tip', title: 'Run a mock audit', text: 'Pull five DQ files, a month of logs and five maintenance files at random each quarter, and check them as an auditor would.' } }
          ],
          example: { title: 'Day 300', text: 'A new carrier\'s audit came 10 months after it got its DOT number. Because the owner had run quarterly mock audits, every requested file was ready in a binder by driver. It passed with two minor findings.' },
          practical: { title: 'Audit binder', blocks: [
            { exercise: { type: 'multi', prompt: 'Which belong in the audit binder?', options: [
              { text: 'Random selection lists and results summary', correct: true, why: 'Shows the program works.' },
              { text: 'Accident register', correct: true, why: 'Auditors almost always ask for the accident register.' },
              { text: 'Driver payroll records', correct: false, why: 'Unless asked for HOS supporting documents, payroll isn\'t requested.' },
              { text: 'Annual inspection reports', correct: true, why: 'They show Part 396 inspection compliance.' },
              { text: 'Marketing brochures', correct: false, why: 'Marketing material isn\'t a safety record.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'A new carrier received its DOT number in March. By when should its safety audit happen?', o: ['Within 12 months', 'Within 18 months', 'Within 6 months', 'Within 24 months'], a: 0, e: 'Property carriers: within 12 months; monitoring lasts 18 months.' },
            { t: 'scenario', q: 'Which finding causes a new entrant to fail its audit automatically?', o: ['No drug and alcohol testing program', 'A late DVIR repair certification', 'One annual inspection a week overdue', 'A missing fuel receipt for one trip'], a: 0, e: 'No testing program is an automatic failure.' },
            { t: 'scenario', q: 'How often must a carrier update its MCS-150?', o: ['Every 24 months', 'Every 12 months', 'Every 5 years', 'Only when audited'], a: 0, e: '390.19: every 24 months and when information changes.' }
          ],
          takeaways: ['DQ, D&A, HOS, maintenance, register, insurance.', 'New entrants: audit within 12 months, monitored 18.', 'Some violations fail an audit automatically.', 'Update the MCS-150 every 24 months.'],
          tips: ['Run quarterly mock audits.'],
          mistakes: ['Scrambling for files after the audit notice arrives.']
        },
        {
          id: 'l2', title: 'The Record Retention Map', minutes: 10,
          objectives: ['Know how long each safety record is kept', 'Separate records that must be kept apart', 'Dispose of records safely when the time is up'],
          body: [
            `Keeping records too short fails an audit; keeping everything forever costs money and creates risk. Use a map.`,
            { table: { head: ['Record', 'Keep', 'Rule'], rows: [
              ['Driver qualification file', 'Employment + 3 years', '391.51'],
              ['Hours of service records and supporting documents', '6 months', '395.8(k)'],
              ['DVIRs and repair certifications', '3 months', '396.11'],
              ['Annual inspection report', '14 months', '396.21'],
              ['Maintenance records', '1 year where the vehicle is housed, and 6 months after it leaves the carrier\'s control', '396.3'],
              ['Accident register', '3 years', '390.15'],
              ['Verified positive drug results, alcohol 0.02 or higher, refusals, SAP records', '5 years', '382.401'],
              ['Negative and canceled results, alcohol under 0.02', '1 year', '382.401'],
              ['Hazmat training records', 'Current training (3 years) + 90 days after employment ends', '172.704']
            ] } },
            { callout: { kind: 'warning', title: 'Legal holds come first', text: 'If a claim, lawsuit or investigation is open or likely, nothing related is destroyed, whatever the map says.' } },
            `Drug and alcohol records are kept **separately** and securely, with access limited to authorised people.`
          ],
          example: { title: 'Shredding day', text: 'Each January a carrier reviews the map, pulls records past their time, checks them against open claims and holds, and shreds the rest with a signed log. Nothing on hold is touched.' },
          practical: { title: 'How long?', blocks: [
            { exercise: { type: 'classify', prompt: 'How long is it kept?', categories: ['3 months', '6 months', '14 months', '3 years'], items: [
              { text: 'A DVIR with a repair certification', answer: '3 months', why: '49 CFR 396.11 keeps DVIRs for 3 months.' },
              { text: 'Logs and fuel receipts', answer: '6 months', why: '395.8(k) keeps hours records and receipts for 6 months.' },
              { text: 'Annual inspection report', answer: '14 months', why: '49 CFR 396.21 keeps the annual report for 14 months.' },
              { text: 'Accident register', answer: '3 years', why: 'Auditors almost always ask for the accident register.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'How long is a verified positive drug test record kept?', o: ['5 years', '1 year', '3 years', '6 months'], a: 0, e: '382.401: five years.' },
            { t: 'scenario', q: 'A record is past its retention period but a lawsuit about it is pending. What happens?', o: ['Keep it until the hold is lifted', 'Shred it as the retention map says', 'Give the original to the driver', 'Move it to a manager\'s home office'], a: 0, e: 'Legal holds override retention schedules.' },
            { t: 'scenario', q: 'How long are a truck\'s maintenance records kept after it is sold?', o: ['6 months', '3 months', '3 years', '14 months'], a: 0, e: '49 CFR 396.3 requires maintenance records for as long as the carrier has the vehicle, plus 6 months after it leaves the carrier\'s control. 3 months is too short; 3 years is the retention for other records, not this one.' }
          ],
          takeaways: ['DQ: employment + 3 years. RODS: 6 months. DVIR: 3 months.', 'Annual: 14 months. Register: 3 years.', 'D&A: 5 years for violations, 1 year for negatives.', 'Legal holds override everything.'],
          tips: ['Review the map every January.'],
          mistakes: ['Shredding records tied to an open claim.']
        }
      ]
    },
    /* ---------------- M5 ---------------- */
    {
      id: 'm5', title: 'Cargo, Hazmat and Driver Rights', summary: 'Securement, hazmat records, and handling driver complaints.',
      lessons: [
        {
          id: 'l1', title: 'Cargo Securement for Safety Staff', minutes: 12,
          objectives: ['Apply the working load limit and tie-down count rules', 'Know when drivers must check cargo', 'Route securement questions correctly'],
          body: [
            `Cargo securement (49 CFR 393.100–136) keeps loads from shifting or falling. Two rules cover most general freight.`,
            { ul: ['**[[Working load limit]]** (WLL: the most a strap or chain is rated to hold in use, marked by its maker): the total working load limit of all tie-downs must be at least **half the weight** of the cargo (393.106).', '**Number of tie-downs** (393.110), for articles not blocked at the front (nothing such as a headerboard, bulkhead or other cargo stops them sliding forward): one for an article 5 feet or shorter and 1,100 lb or lighter; two for an article 5 feet or shorter over 1,100 lb, or longer than 5 feet up to 10 feet; then one more for each extra 10 feet or part of it.'] },
            `Some cargo, such as logs, metal coils, heavy machinery and cars, has its own specific rules.`,
            { h: 'When drivers check' },
            `The driver checks the cargo and securement **within the first 50 miles**, then whenever their duty status changes, or every **3 hours or 150 miles**, whichever comes first (392.9). Sealed loads the driver can't access are an exception.`,
            { callout: { kind: 'info', title: 'Who owns it', text: 'The driver secures and checks. Safety trains, sets the policy and answers rule questions. Operations makes sure drivers have enough straps, chains and edge protectors.' } }
          ],
          example: { title: 'Counting straps', text: 'A 24-foot crate weighing 8,000 lb needs straps with a total working load limit of at least 4,000 lb, and at least four tie-downs: two for the first 10 feet, one for the next 10, one for the last 4 feet. A driver with three 5,400-lb straps meets the weight rule but not the count.' },
          practical: { title: 'Count them', blocks: [
            { exercise: { type: 'choose', prompt: 'A 14-foot machine weighs 6,000 lb and isn\'t blocked at the front. What is the minimum?', options: [
              { text: '3 tie-downs, total WLL at least 3,000 lb', correct: true, why: 'Two for up to 10 ft, one more for the next 4 ft; half of 6,000 lb.' },
              { text: '2 tie-downs, total WLL at least 6,000 lb', correct: false, why: 'Too few tie-downs; the WLL rule is half the weight.' },
              { text: '4 tie-downs, total WLL at least 1,500 lb', correct: false, why: 'WLL must be at least half the weight.' },
              { text: '1 tie-down, total WLL at least 3,000 lb', correct: false, why: 'Too few for a 14-foot article.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'Cargo weighs 10,000 lb. What is the minimum total working load limit of the tie-downs?', o: ['5,000 lb', '10,000 lb', '2,500 lb', '20,000 lb'], a: 0, e: 'At least half the cargo weight.' },
            { t: 'scenario', q: 'A flatbed driver left the shipper 40 minutes ago. When is the first securement check due?', o: ['Within the first 50 miles', 'After 3 hours of driving', 'At the next fuel stop', 'At the receiver, before unloading'], a: 0, e: '392.9: within the first 50 miles.' },
            { t: 'scenario', q: 'A driver asks how many chains a steel coil needs. Who answers?', o: ['Safety, from the coil-specific rule', 'Dispatch, from the rate confirmation', 'The shipper\'s forklift operator', 'Maintenance, from the trailer manual'], a: 0, e: 'Some commodities have specific rules; safety answers rule questions.' }
          ],
          takeaways: ['Total WLL at least half the cargo weight.', 'Tie-down count by length and weight.', 'Check within 50 miles, then every 3 hours/150 miles or duty change.', 'Specific commodities have specific rules.'],
          tips: ['Put the tie-down count rule on a card in every flatbed cab.'],
          mistakes: ['Meeting the WLL with too few tie-downs.']
        },
        {
          id: 'l2', title: 'Hazmat Compliance Records', minutes: 11,
          objectives: ['Explain hazmat employee training requirements', 'Check hazmat paperwork and driver qualifications', 'Know what safety audits on hazmat loads'],
          body: [
            `Anyone who loads, prepares, transports or handles hazmat paperwork is a **hazmat employee** and needs training (172.704): general awareness, function-specific, safety and security awareness, within 90 days of starting the job or changing to a hazmat job, and **at least every 3 years**. Until trained, a new hazmat employee works only under the direct supervision of a trained one. Training records cover the current training and are kept for **90 days** after the employee leaves.`,
            { h: 'On every placarded load' },
            { ul: ['Driver has a CDL with a **hazmat endorsement**', 'Shipping papers within the driver\'s reach, with an **emergency response telephone number** (172.604)', 'Correct placards for the material and quantity', 'Emergency response information with the papers', 'Route and parking rules for the material (Part 397)'] },
            { callout: { kind: 'warning', title: 'The shipper classifies; the carrier checks', text: 'Safety doesn\'t reclassify a product. If papers and placards don\'t match, the load waits until the shipper fixes it.' } }
          ],
          example: { title: 'The expired training', text: 'An audit of hazmat training records found two dock workers who had loaded hazmat for four years with training from their first week only. Both were retrained that week, and the training calendar now flags 3-year renewals.' },
          practical: { title: 'Ready to roll?', blocks: [
            { exercise: { type: 'multi', prompt: 'A placarded load is about to leave. What must be true?', options: [
              { text: 'The driver has a hazmat endorsement', correct: true, why: 'Required for placarded loads.' },
              { text: 'Shipping papers have an emergency response number', correct: true, why: '172.604 requires an emergency response number on the papers.' },
              { text: 'The dispatcher has hazmat training if they handle the papers', correct: true, why: 'Handling hazmat paperwork makes them a hazmat employee.' },
              { text: 'The load is cheaper than $10,000', correct: false, why: 'Value has nothing to do with it.' },
              { text: 'The trailer is under five years old', correct: false, why: 'Trailer age isn\'t a hazmat requirement.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'A dock worker was trained on hazmat three and a half years ago. What now?', o: ['Retrain: it\'s due every 3 years', 'Wait for the next audit to flag it', 'Retrain when 5 years have passed', 'Retrain if they move to a new job'], a: 0, e: '172.704: at least every 3 years.' },
            { t: 'scenario', q: 'Shipping papers on a placarded load have no emergency response number. What happens?', o: ['The load waits until the shipper fixes it', 'The driver writes in the company number', 'It goes, and safety tells the shipper later', 'Dispatch adds the 911 number to the papers'], a: 0, e: 'The shipper is responsible for the papers; the load waits.' },
            { t: 'scenario', q: 'A dispatcher prepares hazmat shipping papers for drivers. Do they need hazmat training?', o: ['Yes: they handle hazmat paperwork', 'No: training is for drivers', 'No: training is for warehouse staff', 'Yes, once in their career'], a: 0, e: 'Anyone who prepares hazmat papers is a hazmat employee.' }
          ],
          takeaways: ['Hazmat employees train within 90 days and every 3 years.', 'Placarded: endorsement, papers, emergency number, placards.', 'The shipper classifies; the carrier checks.', 'Keep training records current + 90 days.'],
          tips: ['Keep a list of everyone who touches hazmat papers.'],
          mistakes: ['Forgetting office staff who prepare papers.']
        },
        {
          id: 'l3', title: 'Coercion, Whistleblowers and Driver Complaints', minutes: 12,
          objectives: ['Recognize coercion and the driver\'s right to complain', 'Explain whistleblower protection and its deadlines', 'Handle a complaint inside the company'],
          body: [
            `Drivers have two federal routes when pressured to break safety rules.`,
            { table: { head: ['Route', 'What', 'Deadline'], rows: [
              ['Coercion complaint to **FMCSA**', 'A carrier, shipper, receiver or broker pushed the driver to break safety rules by threatening work or pay (390.6)', 'Within 90 days'],
              ['Whistleblower complaint to **OSHA** under the Surface Transportation Assistance Act (STAA, 49 U.S.C. 31105)', 'Retaliation for reporting a safety violation or refusing to drive in violation of the rules or with a reasonable fear of injury', 'Within 180 days']
            ] } },
            { h: 'Inside the company' },
            { ol: ['Take the concern seriously and thank the person.', 'Record the facts, dates and people.', 'Investigate: logs, messages, call records.', 'Fix the problem and coach or discipline as needed.', 'Protect the reporter from any retaliation, including schedule or load changes.'] },
            { callout: { kind: 'safety', title: 'Retaliation is a second violation', text: 'Giving a reporter worse loads, fewer miles or a cold shoulder can be retaliation. Managers must check that nothing changes for the worse after a report.' } }
          ],
          example: { title: 'The worse loads', text: 'After a driver reported being told to skip breaks, his loads got shorter and his miles fell. Safety noticed in the monthly miles review, investigated, and found his dispatcher had downgraded him. The dispatcher was disciplined and the driver\'s miles restored, before any outside complaint was filed.' },
          practical: { title: 'Which route?', blocks: [
            { exercise: { type: 'classify', prompt: 'Which outside route fits?', categories: ['FMCSA coercion', 'OSHA whistleblower'], items: [
              { text: 'A shipper threatened to cancel future loads unless the driver skipped his break', answer: 'FMCSA coercion', why: 'Pressure to break a rule, with a threat.' },
              { text: 'A driver was fired after reporting a brake defect', answer: 'OSHA whistleblower', why: 'Retaliation for a safety report.' },
              { text: 'A broker said "make it on time or you\'re done with us" knowing it needed over-hours', answer: 'FMCSA coercion', why: 'Coercion can come from a broker too.' },
              { text: 'A driver lost his bonus after refusing to drive when too tired', answer: 'OSHA whistleblower', why: 'Retaliation for a protected refusal.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'A driver was fired 2 months ago after refusing an over-hours load. Where can he complain, and is there time?', o: ['OSHA under STAA; within 180 days', 'FMCSA under coercion; within 30 days', 'His state DMV, at any time', 'The carrier\'s insurer, within a year'], a: 0, e: 'STAA complaints go to OSHA within 180 days.' },
            { t: 'scenario', q: 'Who can be guilty of coercion under 390.6?', o: ['Carriers, shippers, receivers and brokers', 'Carriers, as the employer of the drivers', 'Drivers who pressure each other', 'State inspectors at the roadside'], a: 0, e: 'Section 390.6 applies to carriers, shippers, receivers and transportation intermediaries such as brokers. It isn\'t limited to the employer. Shippers or brokers who threaten to pull business to make a driver break rules can be fined too.' },
            { t: 'scenario', q: 'A driver reported a supervisor. A month later his miles drop. What should safety do?', o: ['Check whether it is retaliation and fix it', 'Leave it, as miles go up and down', 'Ask the supervisor to explain to the driver', 'Tell the driver to file with OSHA'], a: 0, e: 'Protect reporters; check outcomes after a report.' }
          ],
          takeaways: ['Coercion: FMCSA, within 90 days.', 'Retaliation: OSHA under STAA, within 180 days.', 'Investigate inside, fix, and protect the reporter.', 'Watch for retaliation after every report.'],
          tips: ['Review miles and loads for any driver who made a report, for 3 months.'],
          mistakes: ['Telling the accused who reported them.']
        }
      ]
    }
  ],
  final: { id: 'safadvanced-final', kind: 'exam', title: 'Safety Advanced Final: The Audit Notice', minutes: 20 }
};
TRACKS.push(SAFETY_ADV);
