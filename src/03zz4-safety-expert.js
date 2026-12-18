/* ---------------------------------------------------------------------------
   CONTENT — SAFETY & COMPLIANCE ACADEMY: Expert, "Leading Safety".
   For safety leads and managers who own the program. Roles are generic; each
   carrier sets its own owners, policies and approval limits.
   Public rules and sources cited (checked December 2026):
   - FMCSA CSA Safety Management Cycle: six processes (Policies and
     Procedures, Roles and Responsibilities, Qualification and Hiring,
     Training and Communication, Monitoring and Tracking, Meaningful Action).
   - 49 CFR 391.25 (annual driving record inquiry and review, at least every
     12 months, with a note of who reviewed it and when).
   - 49 CFR 393.60(e) (windshield-mounted safety technology: up to 8.5 in
     below the top of the wiper sweep or 7 in above the bottom, outside the
     driver's sight lines; amended 2022).
   - 49 CFR 380 subpart F (entry-level driver training from a provider on
     FMCSA's Training Provider Registry, since February 7, 2022).
   - 49 CFR 385.17 (rating upgrade requests; 385.17(e): for a proposed or
     final Unsatisfactory rating FMCSA reviews within 45 days, 30 days for
     passenger and placardable hazmat carriers), Part 385 Appendix B (acute and
     critical violations; a pattern is more than one violation and at least
     10% of records examined), 390.6 (coercion).
   - FMCSA CPDP: requests filed in DataQs; 21 eligible crash types for crashes
     on or after Dec 1, 2024, including any crash where video shows the
     sequence of events (checked December 2026).
   Industry practice (crash review boards, leading/lagging indicators, loss
   runs, coaching programs) is described generically; no vendor, insurer or
   benchmark figures are given because they vary by carrier.
   All units, people and companies are fictional.
   --------------------------------------------------------------------------- */
const SAFETY_EXP = {
  id: 'safexpert', dept: 'safety', tier: 'Expert',
  level: 'Safety Expert', title: 'Leading Safety', short: 'Safety Expert',
  icon: 'clipboard', color: 'var(--track-safety)', certTitle: 'Safety Leader',
  summary: 'Own the safety program: build it around the Safety Management Cycle, measure it with the right numbers, run crash reviews that change things, coach with cameras and telematics fairly, design training, prepare for ratings and report risk to leadership.',
  outcomes: [
    'Build a safety program with clear policies, owners and follow-through',
    'Choose leading and lagging measures and read trends honestly',
    'Run a crash review board and corrective actions that stick',
    'Coach from camera and telematics events fairly and consistently',
    'Design training and run mock audits before FMCSA does',
    'Report losses and risk to leadership with a clear ask'
  ],
  modules: [
    /* ---------------- M1 ---------------- */
    {
      id: 'm1', title: 'Building the Safety Program', summary: 'The Safety Management Cycle, policies and who decides what.',
      lessons: [
        {
          id: 'l1', title: 'The Safety Management Cycle', minutes: 13,
          objectives: ['Name the six processes of FMCSA\'s Safety Management Cycle', 'Use the cycle to find where a problem starts', 'Fix the process, not only the single event'],
          body: [
            `FMCSA investigators use the **Safety Management Cycle** to find *why* a carrier has a problem, not just *what* the problem is. A safety lead can use the same tool first.`,
            { table: { head: ['#', 'Process', 'What it covers'], rows: [
              ['1', 'Policies and procedures', 'Written rules for how the work is done'],
              ['2', 'Roles and responsibilities', 'Who owns each task and decision'],
              ['3', 'Qualification and hiring', 'Who may drive, and how you check'],
              ['4', 'Training and communication', 'How people learn the rules and changes'],
              ['5', 'Monitoring and tracking', 'How you see what is really happening'],
              ['6', 'Meaningful action', 'What follows when something is wrong']
            ] } },
            `A gap in any one process shows up later as violations, crashes or audit findings.`,
            { h: 'From symptom to cause' },
            { table: { head: ['Symptom', 'Questions to ask', 'Likely weak process'], rows: [
              ['Repeated form-and-manner log violations', 'Were drivers shown how? Does anyone check logs?', 'Training; monitoring'],
              ['Same driver keeps speeding', 'Were events reviewed? Did anything follow?', 'Meaningful action'],
              ['Expired medical cards found in audit', 'Who tracks expiry dates? Is it written down?', 'Roles; monitoring'],
              ['New hires with poor records', 'What does the hiring standard say?', 'Policies; qualification']
            ] } },
            { callout: { kind: 'tip', title: 'Fix the system', text: 'Coaching one driver fixes one event. Asking which process let it happen stops the next ten.' } }
          ],
          example: { title: 'The missing annual reviews', text: 'A mock audit found 9 driver files without an annual driving record review. The lead didn\'t just do the 9 reviews. She asked who owned the task (nobody, since the coordinator left), wrote it into a role, added a monthly expiry report and checked it for three months. The finding never came back.' },
          practical: { title: 'Which process failed?', blocks: [
            { exercise: { type: 'classify', prompt: 'Match each finding to the process most likely at fault.', categories: ['Training and communication', 'Monitoring and tracking', 'Meaningful action'], items: [
              { text: 'Drivers say nobody told them about the new securement policy', answer: 'Training and communication', why: 'The policy exists but never reached them.' },
              { text: 'Unassigned driving events pile up for weeks unreviewed', answer: 'Monitoring and tracking', why: 'Nobody looks at the data.' },
              { text: 'A driver with five hard-braking events was never coached', answer: 'Meaningful action', why: 'The data was seen, but nothing followed.' },
              { text: 'Nobody checks whether DVIR defects get repaired', answer: 'Monitoring and tracking', why: 'No one watches the loop close.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'Speeding events keep recurring for the same drivers. Which process do you look at first?', o: ['Meaningful action', 'Qualification and hiring', 'Policies and procedures', 'Training and communication'], a: 0, e: 'Events are seen, but nothing changes: meaningful action.' },
            { t: 'scenario', q: 'An audit finds expired medical cards. What is the stronger fix?', o: ['Assign an owner and an expiry report', 'Renew the cards that were found', 'Remind drivers in the next newsletter', 'Ask dispatch to check cards at random'], a: 0, e: 'Renewing fixes today; an owner and a report stop the repeat.' },
            { t: 'scenario', q: 'Why do FMCSA investigators use the Safety Management Cycle?', o: ['To find the cause behind violations', 'To set the carrier\'s insurance premium', 'To pick drivers for random drug testing', 'To calculate BASIC percentiles'], a: 0, e: 'It links violations to weak processes.' }
          ],
          takeaways: ['Six processes: policies, roles, qualification, training, monitoring, meaningful action.', 'Ask which process failed, not only who failed.', 'A fix is real when the finding stops recurring.'],
          tips: ['When you close a finding, write which process changed and how you\'ll check it.'],
          mistakes: ['Treating every violation as one driver\'s problem.']
        },
        {
          id: 'l2', title: 'Policies, Roles and Authority', minutes: 12,
          objectives: ['Write a safety policy people can follow', 'Set who decides what, and who is told', 'Protect the authority to stop unsafe work'],
          body: [
            `A policy nobody can find or follow is not a policy. Good safety policies are **short, specific and owned**.`,
            { compare: {
              yes: { title: 'Policy that works', items: ['Says what, who and when', 'Names the owner and the backup', 'Says what to do when it can\'t be followed', 'Has a review date'] },
              no: { title: 'Policy that fails', items: ['"Drivers should drive safely"', 'No owner after a staff change', 'Nobody knows the latest version', 'Conflicts with what dispatch is told'] }
            } },
            { h: 'Who decides' },
            { table: { head: ['Decision', 'Typical owner', 'Told'], rows: [
              ['Driver is not qualified (medical, license, Clearinghouse)', 'Safety', 'Dispatch, driver manager'],
              ['Truck is out of service', 'Maintenance and safety', 'Dispatch'],
              ['Hire or keep a driver with a poor record', 'Safety lead, per written standard', 'Operations manager'],
              ['Exception to a safety policy', 'Named senior manager, in writing', 'Safety lead']
            ] } },
            `Your carrier sets the real owners and limits. Write them down so a night-shift coordinator knows who to call.`,
            { callout: { kind: 'warning', title: 'Stop-work authority', text: 'Anyone should be able to stop a load for a safety reason without fear. Pressuring a driver to run anyway can be [[Coercion|coercion]] under 49 CFR 390.6. Leaders protect the person who stopped it, then review the facts.' } }
          ],
          example: { title: 'The exception nobody approved', text: 'A driver manager let a driver with an expired medical card run "just one more load" because the exam was booked. No policy said who could approve exceptions, so he assumed he could. The lead wrote a one-page rule: qualification has no exceptions; other policy exceptions need a named senior manager, in writing, logged by safety.' },
          practical: { title: 'Rewrite the policy', blocks: [
            { exercise: { type: 'choose', prompt: 'Which version of the fatigue policy is strongest?', options: [
              { text: 'Tired drivers stop, dispatch replans, no penalty; safety reviews weekly', correct: true, why: 'Clear action, owner, protection and follow-up.' },
              { text: 'Drivers are expected to use good judgment about fatigue', correct: false, why: 'Says nothing about what happens or who acts.' },
              { text: 'Tired drivers call dispatch, who decides whether the load can wait', correct: false, why: 'Puts the safety call with the person under delivery pressure.' },
              { text: 'Fatigue is the driver\'s own responsibility under the HOS rules', correct: false, why: 'HOS limits don\'t remove the carrier\'s duty to act on illness or fatigue.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'A dispatcher wants to let an unqualified driver run once. Who can approve?', o: ['Nobody: qualification has no exceptions', 'The dispatcher, if the load is urgent', 'The driver manager, if it is in writing', 'Safety, if the driver agrees to the risk'], a: 0, e: 'A driver who is not qualified may not drive a CMV.' },
            { t: 'scenario', q: 'What makes a safety policy usable on the night shift?', o: ['It names the owner and the backup', 'It is long and covers each possible case', 'It was signed by the drivers at hire', 'It is kept in the safety lead\'s office'], a: 0, e: 'People need to know who decides when the owner is away.' },
            { t: 'scenario', q: 'A coordinator stopped a load over a brake concern. The customer is angry. What do you do?', o: ['Back the stop, then review the facts', 'Overrule it to keep the customer', 'Discipline the coordinator for the delay', 'Ask the driver to decide alone'], a: 0, e: 'Protect stop-work authority; review afterwards.' }
          ],
          takeaways: ['Policies say what, who, when, and what if.', 'Write down who decides and who is told.', 'Qualification has no exceptions.', 'Protect people who stop unsafe work.'],
          tips: ['Test a policy by asking a new hire to explain it back to you.'],
          mistakes: ['Letting exceptions happen by habit instead of by a named approver.']
        }
      ]
    },
    /* ---------------- M2 ---------------- */
    {
      id: 'm2', title: 'Measuring Safety', summary: 'Leading and lagging measures and reading trends honestly.',
      lessons: [
        {
          id: 'l1', title: 'Leading and Lagging Indicators', minutes: 12,
          objectives: ['Tell leading from lagging indicators', 'Normalize measures so fleets and months compare fairly', 'Pick a small set of measures that drive action'],
          body: [
            `**[[Lagging indicator|Lagging indicators]]** count harm after it happens. **[[Leading indicator|Leading indicators]]** show the behaviors and checks that come before harm.`,
            { table: { head: ['Lagging (results)', 'Leading (activity and behavior)'], rows: [
              ['Recordable crashes', 'Coaching sessions done on time'],
              ['Injuries and claims', 'Speeding and hard-braking events per 1,000 miles'],
              ['Out-of-service orders', 'Pre-trip defects reported and repaired'],
              ['HOS violations at roadside', 'Unassigned driving reviewed within a week']
            ] } },
            { h: 'Normalize' },
            `Raw counts mislead when the fleet grows or shrinks. Divide by exposure: **crashes per million miles**, **violations per inspection**, **events per 1,000 miles**.`,
            { table: { head: ['Month', 'Crashes', 'Miles', 'Per million miles'], rows: [
              ['March', '3', '1,500,000', '2.0'],
              ['April', '4', '2,500,000', '1.6']
            ] } },
            `April had more crashes but a lower rate. Report both, and say which one you are using.`,
            { callout: { kind: 'tip', title: 'Fewer, better numbers', text: 'Five measures that each have an owner and a response beat thirty nobody reads.' } }
          ],
          example: { title: 'The rising crash count', text: 'The CEO saw crashes up from 11 to 14 year on year and asked what went wrong. The lead showed the fleet had grown by 40% in miles: the rate per million miles had fallen. She also showed that following-distance events were rising, a leading sign to act on now.' },
          practical: { title: 'Leading or lagging?', blocks: [
            { exercise: { type: 'classify', prompt: 'Sort each measure.', categories: ['Leading', 'Lagging'], items: [
              { text: 'Cargo claims paid this quarter', answer: 'Lagging', why: 'Counts losses after they happen.' },
              { text: 'Percent of camera events coached within 7 days', answer: 'Leading', why: 'Measures action before harm.' },
              { text: 'Out-of-service orders at roadside', answer: 'Lagging', why: 'Result of conditions already present.' },
              { text: 'Drivers with a current annual record review', answer: 'Leading', why: 'A control that prevents problems.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'Crashes rose from 5 to 6, but miles doubled. What do you report?', o: ['The rate per million miles fell', 'Safety got worse this year', 'Nothing changed in practice', 'The numbers are too small to use'], a: 0, e: 'Normalize by exposure.' },
            { t: 'scenario', q: 'Which is a leading indicator?', o: ['Coaching sessions done on time', 'Number of injury claims paid this year', 'Out-of-service orders received', 'Recordable crashes this year'], a: 0, e: 'Leading measures come before the harm.' },
            { t: 'scenario', q: 'Leadership wants a safety dashboard. What do you build first?', o: ['A few measures, each with an owner', 'Each number the systems can export', 'Raw crash counts, month by month', 'A ranking of drivers by name and score'], a: 0, e: 'Measures need owners and responses.' }
          ],
          takeaways: ['Lagging = harm counted; leading = behaviors and checks.', 'Divide by miles or inspections before comparing.', 'Keep the set small; give each measure an owner.'],
          tips: ['Show the count and the rate side by side so nobody argues about which is hidden.'],
          mistakes: ['Celebrating a quiet month with no crashes while leading signs worsen.']
        },
        {
          id: 'l2', title: 'Reading Trends and Setting Priorities', minutes: 12,
          objectives: ['Avoid overreacting to small numbers', 'Find the few causes behind most losses', 'Turn a trend into a ranked plan'],
          body: [
            `Small fleets have small numbers. One crash can double a monthly rate. Look at **rolling 12 months** and at least a few data points before calling a trend.`,
            { h: 'The few that matter' },
            `Sort incidents by type and cost. Often a few types cause most of the loss. Work on those first.`,
            { table: { head: ['Incident type (12 months)', 'Count', 'Cost share'], rows: [
              ['Rear-end, our truck striking', '6', '48%'],
              ['Backing in yards and docks', '19', '14%'],
              ['Lane change / side swipe', '5', '22%'],
              ['Other', '11', '16%']
            ] } },
            `Backing is the most frequent; rear-ends cost the most. A plan can target both, but the cost case points at following distance first.`,
            { ig: 'process', icon: 'route', title: 'From trend to plan', items: [
              { icon: 'search', t: 'Check the data', d: 'Enough points? Normalized? Same definitions?' },
              { icon: 'alert', t: 'Rank by risk', d: 'Severity and frequency together' },
              { icon: 'wrench', t: 'Pick controls', d: 'Training, coaching, equipment, scheduling' },
              { icon: 'clock', t: 'Set a review date', d: 'Check whether the measure moved' }
            ] }
          ],
          example: { title: 'The backing program', text: 'Nineteen backing incidents in a year, mostly at two customer docks. The lead added a get-out-and-look rule at those docks, coached the drivers involved and asked the customers about lighting. Six months later backing incidents had halved. Rear-ends were next on the plan.' },
          practical: { title: 'Rank the risks', blocks: [
            { exercise: { type: 'order', prompt: 'Order these from first to act on to last, given severity and frequency.', items: ['Rear-ends: few, very costly', 'Side swipes: some, costly', 'Backing: many, low cost each', 'Mirror strikes: few, low cost'] } }
          ] },
          check: [
            { t: 'scenario', q: 'A 30-truck fleet had 2 crashes this month after 0 last month. What do you say?', o: ['Too few to call; watch the 12-month rate', 'Crash risk has doubled; act on it at once', 'Last month proves the program works', 'Stop reporting the monthly numbers'], a: 0, e: 'Small numbers swing; use a rolling view.' },
            { t: 'scenario', q: 'Backing is frequent but cheap; rear-ends are rare but costly. How do you rank?', o: ['Weigh severity with frequency', 'Backing first: it happens most', 'Rear-ends first: each one costs most', 'Whichever had the latest event'], a: 0, e: 'Risk is severity and frequency together.' },
            { t: 'scenario', q: 'What closes a priority on the plan?', o: ['The measure improved by the review date', 'The training was scheduled for the drivers', 'The new policy was emailed to everyone', 'The month ended with no incidents'], a: 0, e: 'Close on results, not on activity.' }
          ],
          takeaways: ['Use rolling 12 months for small fleets.', 'Rank by severity and frequency.', 'Each priority gets controls, an owner and a review date.'],
          tips: ['Keep incident definitions the same year to year, or trends mean nothing.'],
          mistakes: ['Launching a new program every time one month looks bad.']
        }
      ]
    },
    /* ---------------- M3 ---------------- */
    {
      id: 'm3', title: 'Crash Review and Learning', summary: 'Review boards, root cause and corrective action.',
      lessons: [
        {
          id: 'l1', title: 'Running a Crash Review Board', minutes: 13,
          objectives: ['Set up a fair, consistent crash review', 'Separate the internal review from FMCSA\'s CPDP', 'Decide outcomes from facts and a written standard'],
          body: [
            `A **[[Crash review board|crash review board]]** decides, for internal purposes, whether our driver could reasonably have prevented a crash, and what we change. It is separate from FMCSA\'s Crash Preventability Determination Program (CPDP).`,
            { table: { head: ['', 'Internal review board', 'FMCSA CPDP'], rows: [
              ['Purpose', 'Coaching, policy and equipment changes', 'How a crash shows in FMCSA data'],
              ['Decided by', 'Carrier\'s board, per its standard', 'FMCSA reviewers'],
              ['How it starts', 'The carrier calls a board meeting', 'A request filed in [[DataQs|DataQs]], with the police report (and video or photos if you have them)'],
              ['Covers', 'Any crash or incident the carrier chooses', 'Eligible crash types only: 21 types for crashes since Dec 1, 2024, including any crash where video shows how it happened']
            ] } },
            { h: 'How a good board works' },
            { ol: ['Same written standard every time (for example: did our driver do everything reasonable to avoid it?)', 'Facts first: police report, video, ELD data, photos, statements', 'Board members not directly involved with the driver', 'The driver can give their account', 'Outcome, coaching and system fixes recorded', 'Follow-up date set'] },
            { callout: { kind: 'warning', title: 'Not a trial', text: 'The board looks for what we can change. If it becomes a hunt for blame, drivers stop reporting and video stops being shared.' } }
          ],
          example: { title: 'Video changes the story', text: 'A car cut in and braked; our truck struck it. The police report was unclear. Forward video showed our driver at a safe following distance and braking within a second. The board found the crash not preventable, coached nothing, and filed a CPDP request with the video because the crash type was eligible.' },
          practical: { title: 'Board ready?', blocks: [
            { exercise: { type: 'classify', prompt: 'Does each practice help or hurt a fair review?', categories: ['Helps', 'Hurts'], items: [
              { text: 'Reviewing forward and inward video before deciding', answer: 'Helps', why: 'Getting the facts first makes the review fair.' },
              { text: 'The driver\'s own manager chairs the board', answer: 'Hurts', why: 'Too close to the driver to look neutral.' },
              { text: 'Using the same written standard for every crash', answer: 'Helps', why: 'One standard gives consistent outcomes.' },
              { text: 'Deciding before the police report arrives', answer: 'Hurts', why: 'Deciding early means missing key facts.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'Your board finds a crash preventable. Does that change FMCSA\'s data?', o: ['No: CPDP is a separate process', 'Yes: FMCSA copies the board\'s result', 'Yes, once the insurer agrees with it', 'Yes, if you report it through DataQs'], a: 0, e: 'Internal and CPDP findings are separate.' },
            { t: 'scenario', q: 'What keeps board decisions consistent?', o: ['One written standard, applied each time', 'A different chair for each crash reviewed', 'Letting the driver\'s manager decide', 'Deciding from the first phone call'], a: 0, e: 'Same standard, same facts, every time.' },
            { t: 'scenario', q: 'What should every board outcome include?', o: ['Actions, owners and a follow-up date', 'A penalty for the driver who was involved', 'A copy sent to each driver in the fleet', 'A press statement for customers'], a: 0, e: 'The point is change, tracked to completion.' }
          ],
          takeaways: ['Internal review and CPDP are separate.', 'Same standard, facts first, neutral members.', 'Record actions and follow up.'],
          tips: ['Save video and ELD data the day of the crash; review later.'],
          mistakes: ['Letting the board become a disciplinary hearing.']
        },
        {
          id: 'l2', title: 'Root Cause and Corrective Action', minutes: 12,
          objectives: ['Ask "why" until you reach something you can change', 'Prefer stronger controls over reminders', 'Track corrective actions to completion'],
          body: [
            `"Driver error" is where a review starts, not where it ends. Ask **why** until you reach a cause the company controls.`,
            { ig: 'process', icon: 'search', title: 'Five whys: a rear-end crash', items: [
              { icon: 'alert', t: 'Why did he hit the car?', d: 'He was following too closely' },
              { icon: 'clock', t: 'Why so close?', d: 'He was rushing to make a delivery window' },
              { icon: 'route', t: 'Why rushing?', d: 'The load was planned with no slack after a late pickup' },
              { icon: 'users', t: 'Why no slack?', d: 'Dispatch had no rule to replan after late pickups' },
              { icon: 'file', t: 'Root cause', d: 'Planning process, not only driving' }
            ] },
            { h: 'Stronger and weaker controls' },
            { table: { head: ['Stronger', 'Weaker'], rows: [
              ['Change the plan or schedule so the risk isn\'t there', 'Remind drivers in a newsletter'],
              ['Equipment (collision mitigation, better mirrors)', 'Sign posted in the break room'],
              ['Process with a check (replan rule plus audit)', 'One-off talk with no follow-up']
            ] } },
            `Training and coaching matter, but they work best alongside a change in how the work is set up.`
          ],
          example: { title: 'Fixing the plan, not just the driver', text: 'After two rear-ends linked to late pickups, the lead and the operations manager added a rule: a pickup more than 2 hours late triggers a replan and a customer call. Safety checked 20 late pickups a month for compliance. The coaching continued, but the pressure behind it was gone.' },
          practical: { title: 'Pick the stronger fix', blocks: [
            { exercise: { type: 'choose', prompt: 'Drivers keep missing post-trip defect write-ups on one terminal. Which fix is strongest?', options: [
              { text: 'Add a DVIR check to the yard exit and review misses weekly', correct: true, why: 'A process with a built-in check.' },
              { text: 'Send all drivers a reminder about DVIR rules', correct: false, why: 'Reminders fade fast and add no check.' },
              { text: 'Post a sign about DVIRs in the drivers\' lounge', correct: false, why: 'A sign is a weak, passive control.' },
              { text: 'Discipline the next driver who is caught missing a DVIR', correct: false, why: 'Reacts to one person; the gap stays.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'A review ends at "driver error". What do you ask?', o: ['Why did that error happen here?', 'What penalty fits this kind of error?', 'Was the driver new to the company?', 'Did the insurer agree with it?'], a: 0, e: 'Keep asking why until you reach a cause you control.' },
            { t: 'scenario', q: 'Which control is strongest?', o: ['Change the schedule so no rush is needed', 'A newsletter item on following distance', 'A poster in the drivers\' lounge', 'A verbal reminder at the next meeting'], a: 0, e: 'Remove the risk where you can.' },
            { t: 'scenario', q: 'When is a corrective action closed?', o: ['When it is done and checked', 'When an owner is assigned', 'When the review meeting ends', 'When the driver signs a form'], a: 0, e: 'Closed means done and verified.' }
          ],
          takeaways: ['Ask why until you reach something you control.', 'Change the work before relying on reminders.', 'Close actions only when done and checked.'],
          tips: ['Bring operations into root cause reviews; many causes sit in planning.'],
          mistakes: ['Closing a review with "driver counselled" and nothing else.']
        }
      ]
    },
    /* ---------------- M4 ---------------- */
    {
      id: 'm4', title: 'Technology and Coaching', summary: 'Cameras, telematics and fair, consistent responses.',
      lessons: [
        {
          id: 'l1', title: 'Camera and Telematics Coaching', minutes: 13,
          objectives: ['Turn events into coaching that changes behavior', 'Set rules for who reviews footage and why', 'Mount and use devices within the rules'],
          body: [
            `Cameras and telematics produce **events**: hard braking, speeding, following distance, phone use. Events are only useful if someone reviews them and the driver hears about it soon.`,
            { ig: 'process', icon: 'rotate', title: 'Event to change', items: [
              { icon: 'alert', t: 'Event', d: 'Device flags a clip or data point' },
              { icon: 'search', t: 'Review', d: 'Trained reviewer checks context: was it real, was it risky?' },
              { icon: 'user', t: 'Coach', d: 'Short, private, specific; within days' },
              { icon: 'check-circle', t: 'Follow up', d: 'Did the behavior change in the next weeks?' }
            ] },
            { h: 'Rules for footage' },
            { ul: ['Written policy: what is recorded, who may view it, why, how long it is kept', 'Viewing limited to trained, named roles', 'Inward-facing cameras and audio: check state privacy and consent laws and the carrier\'s legal advice', 'Positive events (good catches) are recognized too'] },
            { callout: { kind: 'info', title: 'Mounting', text: '49 CFR 393.60(e) allows vehicle safety technology, such as a road-facing camera or a collision-warning sensor, on the windshield up to 8.5 inches below the top of the wiper sweep or up to 7 inches above the bottom of it, outside the driver\'s sight lines to the road and signs. Other devices, like antennas and toll transponders, must sit within 6 inches of the top of the windshield and outside the wiper sweep.' } },
            `Data vendors change features often. Use your system\'s own help for menu names; this lesson covers the program, not the software.`
          ],
          example: { title: 'Coaching that worked', text: 'A driver had eight following-distance events in two weeks. The coach watched three clips with him, asked what was happening (late on every leg), agreed a target, and checked again in two weeks: one event. The coach also passed the scheduling issue to operations.' },
          practical: { title: 'Good coaching?', blocks: [
            { exercise: { type: 'classify', prompt: 'Is each practice good or poor coaching?', categories: ['Good', 'Poor'], items: [
              { text: 'Coaching within a few days, privately, with the clip', answer: 'Good', why: 'It\'s timely, specific and respectful.' },
              { text: 'Posting a driver\'s clip in a group chat as a warning', answer: 'Poor', why: 'Shames the driver and breaks viewing rules.' },
              { text: 'Reviewing context before coaching a hard-brake event', answer: 'Good', why: 'Some hard brakes avoid crashes.' },
              { text: 'Saving up events for the annual review', answer: 'Poor', why: 'Too late to change behavior.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'A hard-brake clip shows a car cutting in. What do you do?', o: ['Recognize the good reaction', 'Coach the driver for hard braking', 'Count it against the driver\'s score', 'Delete the clip as a false alarm'], a: 0, e: 'Context first; good avoidance gets recognition.' },
            { t: 'scenario', q: 'A driver manager wants to browse cab video for fun. What applies?', o: ['Viewing is for named roles and reasons', 'Anyone in the office may view it', 'It is allowed outside working hours', 'It is fine as long as the driver isn\'t told'], a: 0, e: 'Footage access follows written policy.' },
            { t: 'scenario', q: 'Your carrier plans inward-facing cameras with audio. What do you check first?', o: ['State privacy laws and legal advice', 'Which vendor offers the lowest price', 'Whether drivers will notice the cameras', 'The camera\'s video resolution'], a: 0, e: 'Consent and privacy rules vary by state.' }
          ],
          takeaways: ['Events are useful only when reviewed and coached quickly.', 'Context before coaching; recognize good catches.', 'Written rules on who views footage.', 'Mount devices within 393.60(e).'],
          tips: ['Track time from event to coaching; it is one of the best leading indicators.'],
          mistakes: ['Buying cameras without a review and coaching plan.']
        },
        {
          id: 'l2', title: 'Fair, Consistent Responses', minutes: 12,
          objectives: ['Tell an honest error from at-risk and reckless behavior', 'Respond in proportion and consistently', 'Keep people reporting problems'],
          body: [
            `People report problems when they trust the response will be fair. A consistent response separates **what happened** from **how the person chose**.`,
            { table: { head: ['Behavior', 'Example', 'Typical response'], rows: [
              ['Honest error', 'Misread a dock number and backed into the wrong door', 'Console, fix the system that confused them'],
              ['At-risk choice', 'Stopped doing walk-arounds because "nothing ever happens"', 'Coach; remove the reasons for the shortcut'],
              ['Reckless choice', 'Driving after drinking; disabling the camera', 'Discipline per policy; may end employment']
            ] } },
            `The outcome (crash or no crash) shouldn\'t decide the response alone. Two drivers taking the same shortcut get the same coaching, whether one got lucky or not.`,
            { compare: {
              yes: { title: 'Consistent', items: ['Same behavior, same response', 'Written matrix applied by HR and safety', 'Recognition for good catches'] },
              no: { title: 'Inconsistent', items: ['Favorite drivers get warnings, others get fired', 'Response depends on the outcome', 'Only bad news is ever mentioned'] }
            } },
            { callout: { kind: 'info', title: 'Rules still apply', text: 'Some outcomes are set by regulation, not judgment: a verified positive drug test means removal from safety-sensitive work, whatever the culture model says.' } }
          ],
          example: { title: 'Same shortcut, same coaching', text: 'Two drivers skipped a trailer check. One drove away with the landing gear down and damaged it; the other was lucky. The lead coached both the same way and found the yard lights were out at that spot. The lights were fixed the same week.' },
          practical: { title: 'Which kind of behavior?', blocks: [
            { exercise: { type: 'classify', prompt: 'Classify each case.', categories: ['Honest error', 'At-risk choice', 'Reckless choice'], items: [
              { text: 'Typed the wrong trailer number on a DVIR', answer: 'Honest error', why: 'A slip, not a choice.' },
              { text: 'Uses a phone on speaker but picks it up at lights', answer: 'At-risk choice', why: 'A drifting habit; handheld use breaks the rule.' },
              { text: 'Covers the camera lens to avoid being recorded', answer: 'Reckless choice', why: 'Deliberately defeating a safety control.' },
              { text: 'Skips the walk-around on short local runs', answer: 'At-risk choice', why: 'A shortcut that feels safe.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'Two drivers made the same unsafe choice; one crashed. How do you respond?', o: ['The same way for both, on the choice', 'Harder on the one who crashed', 'Warn the lucky one in passing', 'Act on the driver who crashed, not the other'], a: 0, e: 'Respond to the behavior, not the luck.' },
            { t: 'scenario', q: 'A driver honestly misread a sign at a confusing yard. What fits?', o: ['Console and fix what confused them', 'A written warning in the driver file', 'Suspend the driver for a week', 'Send the clip to the other drivers'], a: 0, e: 'Honest errors point to the system.' },
            { t: 'scenario', q: 'A driver\'s drug test is verified positive. Does a fair-culture approach change removal?', o: ['No: removal is set by regulation', 'Yes, if it was an honest mistake', 'Yes, for drivers with clean records', 'It depends on the review board\'s vote'], a: 0, e: 'Regulatory outcomes are not up for judgment.' }
          ],
          takeaways: ['Honest error, at-risk choice, reckless choice: different responses.', 'Respond to the behavior, not the outcome.', 'Regulatory consequences still apply.'],
          tips: ['Write a response matrix with HR so safety and managers give the same answer.'],
          mistakes: ['Punishing the person who reported a near miss.']
        }
      ]
    },
    /* ---------------- M5 ---------------- */
    {
      id: 'm5', title: 'Training, Audits and Risk', summary: 'Training design, mock audits and reporting losses to leadership.',
      lessons: [
        {
          id: 'l1', title: 'Designing Driver Training', minutes: 12,
          objectives: ['Know which training the rules require and which is company choice', 'Build onboarding and refresher training from your data', 'Keep training records that prove it happened'],
          body: [
            `Some training is required by rule; most of a good program is the carrier\'s own choice, aimed at its own risks.`,
            { table: { head: ['Training', 'Required?', 'Source'], rows: [
              ['Entry-level driver training (ELDT) before a first Class A or B CDL, an upgrade from B to A, or a first passenger, school bus or hazmat endorsement', 'Yes, from a provider on FMCSA\'s Training Provider Registry', '49 CFR 380 subpart F (since Feb 7, 2022)'],
              ['Hazmat employee training', 'Yes, at least every 3 years', '49 CFR 172.704'],
              ['Reasonable suspicion training for supervisors', 'Yes, 60 min drugs + 60 min alcohol', '49 CFR 382.603'],
              ['Company onboarding, defensive driving, securement refreshers', 'Company choice', 'Your risk data']
            ] } },
            { h: 'Build from your data' },
            { ol: ['Find your top loss types (from the trend lesson)', 'Write what drivers should do differently, as observable behavior', 'Train it short and practical (in the cab, at the dock)', 'Check it in data: did the events drop?', 'Record who was trained, on what, when, by whom'] },
            { callout: { kind: 'tip', title: 'Records', text: 'Training you can\'t prove didn\'t happen, as far as an investigator or a court is concerned. Keep sign-in records, content versions and results.' } }
          ],
          example: { title: 'Securement refresher that paid off', text: 'Cargo claims on flatbed loads came mostly from shifted coils. The lead ran a 30-minute hands-on refresher at the yard with a real coil, recorded attendance and content, and tracked claims for six months. Coil claims fell to one.' },
          practical: { title: 'Required or company choice?', blocks: [
            { exercise: { type: 'classify', prompt: 'Sort each training.', categories: ['Required by rule', 'Company choice'], items: [
              { text: 'Hazmat training for a dock worker who loads placarded freight', answer: 'Required by rule', why: '49 CFR 172.704 requires training for hazmat employees.' },
              { text: 'Winter driving refresher every November', answer: 'Company choice', why: 'Good practice, not a federal rule.' },
              { text: 'ELDT for a new student going for a Class A CDL', answer: 'Required by rule', why: 'Part 380 subpart F.' },
              { text: 'Backing course for drivers with backing incidents', answer: 'Company choice', why: 'Aimed at your own losses.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'Where must entry-level driver training come from?', o: ['A provider on FMCSA\'s Training Provider Registry', 'An experienced driver at the carrier, as mentor', 'An online course of the driver\'s choice', 'The state\'s licensing office'], a: 0, e: 'Part 380 subpart F requires a registered provider.' },
            { t: 'scenario', q: 'How do you choose refresher topics?', o: ['From your own loss and event data', 'From last year\'s training plan', 'From the shortest courses available', 'From what drivers ask for most'], a: 0, e: 'Aim training at your real risks.' },
            { t: 'scenario', q: 'An investigator asks for proof of a securement refresher. What do you show?', o: ['Attendance, content version and date', 'An email saying the session was planned', 'The trainer\'s word that it ran', 'A photo of the yard that day'], a: 0, e: 'Records prove training happened.' }
          ],
          takeaways: ['ELDT, hazmat and supervisor training are required; most else is choice.', 'Build training from your losses.', 'Check results in data; keep records.'],
          tips: ['Keep each course\'s content versioned so you can show what was taught on a date.'],
          mistakes: ['Long classroom sessions nobody can apply in the cab.']
        },
        {
          id: 'l2', title: 'Mock Audits and Rating Upgrades', minutes: 13,
          objectives: ['Run a mock audit that finds problems first', 'Prioritize acute and critical gaps', 'Build an upgrade request with evidence'],
          body: [
            `A **mock audit** is your own investigation, run before FMCSA\'s. It uses the same records and the same idea of acute and critical violations (Part 385, Appendix B). An **acute** violation is so serious that even one case must be fixed at once, for example letting a driver with no valid CDL drive. A **critical** violation shows a breakdown in how the carrier manages safety, for example false logs or trucks never given their annual inspection; it counts when there is a pattern: more than one violation, and at least 10% of the records checked.`,
            { ig: 'process', icon: 'clipboard', title: 'Mock audit steps', items: [
              { icon: 'search', t: 'Sample', d: 'Pick drivers and units at random, plus known problem areas' },
              { icon: 'file', t: 'Check', d: 'DQ files, drug and alcohol (D&A) testing program, HOS, maintenance, crash register, hazmat' },
              { icon: 'alert', t: 'Grade', d: 'Mark acute and critical gaps first' },
              { icon: 'wrench', t: 'Fix', d: 'Corrective action plan: owner, date, proof' },
              { icon: 'check-circle', t: 'Recheck', d: 'Sample again after the fixes' }
            ] },
            { h: 'After a poor rating' },
            `FMCSA gives carriers one of three [[Safety rating|safety ratings]] after an investigation: Satisfactory, Conditional or Unsatisfactory. A carrier rated Conditional or Unsatisfactory (proposed or final) can ask FMCSA for an upgrade under 49 CFR 385.17 once it has fixed the problems. The request needs **evidence**: the corrective action plan and proof each action is in place.`,
            { table: { head: ['Finding', 'Weak response', 'Strong response'], rows: [
              ['False logs', '"Drivers were told"', 'New log audit process, monthly results, discipline records'],
              ['No annual inspections on 6 trailers', '"Inspections done"', 'Reports for every unit, plus an expiry tracker and owner'],
              ['Missing pre-employment queries', '"We\'ll do them now"', 'Queries completed, hiring checklist changed, file audit results']
            ] } },
            { callout: { kind: 'warning', title: 'Honesty', text: 'Never create or back-date records to pass an audit. Corrections are dated today and explained.' } }
          ],
          example: { title: 'Upgrade in 45 days', text: 'A dry-van carrier (no hazmat, no passengers) got a proposed Unsatisfactory rating for HOS and maintenance findings. The lead submitted a corrective action plan with 2 months of log audit results, annual inspection reports for every unit and a new expiry tracker. For an Unsatisfactory rating, FMCSA must review the request within 45 days for a carrier like this (30 days for passenger and placardable hazmat carriers). It reviewed the evidence and upgraded the rating.' },
          practical: { title: 'Mock audit order', blocks: [
            { exercise: { type: 'order', prompt: 'Order the mock audit steps.', items: ['Pick a sample of drivers and units', 'Check records against the rules', 'Grade acute and critical gaps first', 'Write the corrective action plan', 'Re-sample after the fixes'] } }
          ] },
          check: [
            { t: 'scenario', q: 'Your mock audit finds both a typo on one log and no random testing program. What comes first?', o: ['The missing random testing program', 'The typo on the log, as it is quickest', 'Both get the same priority', 'Neither, until FMCSA asks about them'], a: 0, e: 'Acute and critical gaps come first.' },
            { t: 'scenario', q: 'What makes an upgrade request strong?', o: ['Proof each corrective action is in place', 'A letter explaining the carrier\'s history', 'A promise to do better next year', 'Statements from customers and brokers'], a: 0, e: '385.17 requests need evidence of corrective action.' },
            { t: 'scenario', q: 'A mock audit finds a missing road test record from 2023. What do you do?', o: ['Document the gap and correct it today', 'Create a 2023-dated record now', 'Remove that file from the audit sample', 'Leave it for the real auditor'], a: 0, e: 'Honest, dated corrections only.' }
          ],
          takeaways: ['Run your own audit before FMCSA does.', 'Fix acute and critical gaps first.', 'Upgrade requests need proof, not promises.', 'Never back-date records.'],
          tips: ['Use a different person to audit than the one who keeps the files.'],
          mistakes: ['Fixing only the sampled files and leaving the rest.']
        },
        {
          id: 'l3', title: 'Losses, Insurance and Reporting Up', minutes: 12,
          objectives: ['Read a loss run for patterns', 'Explain how safety results connect to insurance', 'Report risk to leadership with a clear ask'],
          body: [
            `Insurers look at a carrier\'s **[[Loss run|loss runs]]** (its history of claims) and its safety data when they set terms. A safety lead should read the loss run as carefully as the CSA profile. Each claim shows what has been **paid** and what is **reserved**: the money the insurer sets aside for what an open claim is still expected to cost.`,
            { table: { head: ['Loss run field', 'What to look for'], rows: [
              ['Date and type of loss', 'Clusters by type, terminal, season or driver tenure'],
              ['Paid and reserved amounts', 'A few large claims vs many small ones'],
              ['Open claims', 'Old claims still open; reserves that keep growing'],
              ['Frequency over years', 'Is the count per mile rising or falling?']
            ] } },
            `Terms, premiums and deductibles depend on the insurer and the market. Don\'t promise leadership a premium cut; show the risk trend and what you are doing about it.`,
            { h: 'Reporting up' },
            { ol: ['One page: the 3 to 5 measures, with trends', 'The biggest risk now and why', 'What you have done and what it changed', 'Your ask: money, people, a policy decision, with the cost of doing nothing'] },
            { callout: { kind: 'tip', title: 'Speak their language', text: 'Leadership decides on cost, risk and customers. Link each ask to one of them, in plain words.' } }
          ],
          example: { title: 'The camera budget', text: 'Rear-end crashes were 48% of claim costs over 12 months. The lead asked for forward cameras with following-distance alerts on 40 trucks, showed the claim costs, the plan for review and coaching, and a 6-month check on following-distance events and rear-ends. Leadership approved a pilot on 15 trucks first.' },
          practical: { title: 'Build the ask', blocks: [
            { exercise: { type: 'choose', prompt: 'Which ask to leadership is strongest?', options: [
              { text: 'Rear-ends: 48% of claim cost. 15-truck camera pilot, 6-month check', correct: true, why: 'Data, a specific ask, and a way to measure it.' },
              { text: 'We need cameras because most other fleets our size have them', correct: false, why: 'No link to your risk or a measure.' },
              { text: 'Cameras will cut our premiums next year', correct: false, why: 'You can\'t promise insurer decisions.' },
              { text: 'Safety would like more budget for technology this year', correct: false, why: 'Vague; nothing to decide on.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'A loss run shows many small claims and two very large ones. What do you look at?', o: ['Both: large-claim causes, small-claim patterns', 'The small claims, because they are most frequent', 'The large claims: they are most costly', 'Neither: the insurer handles claims'], a: 0, e: 'Severity and frequency both matter.' },
            { t: 'scenario', q: 'Leadership asks if better safety will cut the premium. What do you say?', o: ['It can help; the insurer and market decide', 'Yes, by a set percent at the next renewal', 'No, safety results don\'t affect insurance', 'Insurers look at CSA scores and nothing else'], a: 0, e: 'Safety results are one factor; don\'t promise outcomes.' },
            { t: 'scenario', q: 'What belongs in a one-page safety report to leadership?', o: ['Trends, top risk, actions and one clear ask', 'Each incident this quarter, in full detail', 'Driver names ranked by event count', 'The full text of new regulations'], a: 0, e: 'Short, trend-based, with a decision to make.' }
          ],
          takeaways: ['Read loss runs for patterns, size and open claims.', 'Don\'t promise insurance outcomes.', 'Report trends, top risk, actions and a clear ask.'],
          tips: ['Ask your insurer\'s loss control team what they see in your data; it is often included in the policy.'],
          mistakes: ['Bringing leadership problems with no ask, or asks with no data.']
        }
      ]
    }
  ],
  final: { id: 'safexpert-final', kind: 'exam', title: 'Safety Expert Final: The Safety Plan', minutes: 20 }
};
TRACKS.push(SAFETY_EXP);
