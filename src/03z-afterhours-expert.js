/* ---------------------------------------------------------------------------
   CONTENT — AFTER-HOURT ACADEMY: Expert, "Leading After-Hours".
   For after-hours team leaders, maintenance team leaders and the managers
   who own the after-hours operation: making the spending decision, controls
   around EFS codes, coverage and procedures, incident review and measuring
   the desk. Measures and controls are offered as sound practice; each
   company sets its own limits and procedures, and the lessons say so.
   All units, people and companies are fictional.
   --------------------------------------------------------------------------- */
const AFTERHOURS_EXP = {
  id: 'afhexpert', dept: 'afterhours', tier: 'Expert',
  level: 'After-Hours Expert', title: 'Leading After-Hours', short: 'AH Expert',
  icon: 'moon', color: 'var(--track-afterhours)', certTitle: 'After-Hours Leader Certified',
  summary: 'For the people who approve, staff and improve the after-hours operation: weigh the cost of acting against the cost of waiting, control payment codes, keep coverage and contact lists reliable, write procedures agents can follow at 03:00, review incidents and measure whether the desk works.',
  outcomes: [
    'Make and document after-hours spending decisions',
    'Control EFS codes so payment is approved, traceable and reconciled',
    'Keep coverage, backup and contact lists reliable',
    'Write after-hours procedures agents can follow under pressure',
    'Run blameless incident reviews that change procedure',
    'Measure the desk and act on the results'
  ],
  modules: [
    /* ---------------- M1 ---------------- */
    {
      id: 'm1', title: 'Approving After Hours', summary: 'The spending decision, and the controls around EFS codes.',
      lessons: [
        {
          id: 'l1', title: 'Making the Spending Decision', minutes: 15,
          objectives: ['Weigh the cost of acting tonight against the cost of waiting', 'Choose between repair, tow, swap and wait', 'Document the decision so it can be reviewed'],
          body: [
            `At 03:00 you decide with half the information and no one to ask. A simple, repeatable way of thinking makes those decisions consistent, and defensible in the morning.`,
            { h: 'Cost of acting vs cost of waiting' },
            { table: { head: ['Cost of acting tonight', 'Cost of waiting until working hours'], rows: [
              ['Night or weekend rates, call-out fees', 'Cargo loss or rejection (reefer, time-critical)'],
              ['Tow and storage', 'Missed delivery: penalties, lost customer trust'],
              ['Risk of an unknown vendor', 'Driver stranded or unsafe; hours lost'],
              ['Paying for a fix that a morning diagnosis would have avoided', 'Truck unsafe where it is; risk grows with time']
            ] } },
            `Safety is not part of the trade-off: if people or the public are at risk, you act. Above that line, compare the two columns with real numbers: the estimate in front of you against the value of the load, the penalty in the contract, and the hours the driver loses.`,
            { h: 'The options' },
            { ul: ['**Repair on site tonight**: fastest when the vendor is reliable and the fault is clear', '**Tow** to a shop: when it can\'t be fixed on site or isn\'t safe to drive', '**Swap** the trailer or the load: when the tractor fails but the freight must move', '**Relay** driver: when the truck is fine but the driver is out of hours', '**Wait**: when nothing is lost and the morning gives a better price or diagnosis'] },
            { h: 'Write it down' },
            `Record the decision, the options you considered, the numbers you used and the time. "Approved $420 reefer call-out: load $38k frozen, box rising 2°F per 10 min, swap not possible before 07:00." That line is your defense in the morning and the raw material for reviews.`,
            { callout: { kind: 'warning', title: 'Stay inside your authority', text: 'Your company sets what each leader may approve and how. If a decision is above your limit or outside policy, escalate it, even at night.' } }
          ],
          example: { title: 'Repair or swap', text: 'A tractor fails at 01:30 with a loaded frozen trailer. Repair on site: $1,600, ETA 3 hours, uncertain fix. Swap: a spare tractor 40 miles away, a relay driver available at 03:00, delivery kept. The leader chooses the swap, records both options with numbers, and leaves the tractor repair for working hours at a lower rate.' },
          practical: { title: 'Pick the option', blocks: [
            { exercise: { type: 'choose', prompt: 'Empty dry van, tractor won\'t start at a secure truck stop at 23:00 Saturday. Driver fine, next load Monday 08:00. Mobile mechanic quotes $780 tonight; the regular shop opens Monday 07:00.', options: [
              { text: 'Approve the mobile repair tonight', correct: false, why: 'Nothing is lost by waiting: no cargo, no delivery until Monday.' },
              { text: 'Wait: handoff for working hours, driver rests safely', correct: true, why: 'Safe, empty and time to spare: waiting gives a better price and diagnosis.' },
              { text: 'Tow to the shop tonight', correct: false, why: 'A tow costs more and gains nothing, since the next load is Monday.' },
              { text: 'Send a relay driver with another tractor', correct: false, why: 'No load needs to move.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'Where does safety sit in the after-hours spending decision?', o: ['It is one cost among the others in the table', 'Above the trade-off: if people are at risk, you act', 'It is considered only when the cost is low', 'It is safety\'s decision in the morning'], a: 1, e: 'Safety isn\'t traded against money.' },
            { t: 'mc', q: 'When is waiting the right decision?', o: ['Whenever the estimate is above a set amount, such as $500', 'When nothing is lost and morning gives a better price or diagnosis', 'When the vendor sounds unsure about the cause of the fault', 'When the driver would rather rest than wait for the vendor'], a: 1, e: 'Waiting is a real option when the cost of waiting is low.' },
            { t: 'tf', q: 'Recording the options and numbers behind a night decision helps defend and review it.', a: true, e: 'It shows the reasoning, not just the outcome.' }
          ],
          takeaways: ['Safety first, then cost of acting vs cost of waiting.', 'Options: repair, tow, swap, relay, wait.', 'Use real numbers: estimate, load value, penalties, hours.', 'Record the decision and the reasoning.'],
          tips: ['Keep load values and penalty terms easy to find for the night team.', 'Ask the agent for options, not only the problem.'],
          mistakes: ['Approving whatever the first vendor quotes.', 'Waiting on a loaded reefer to save a call-out fee.']
        },
        {
          id: 'l2', title: 'Controls Around EFS Codes', minutes: 14,
          objectives: ['Issue payment codes only for approved, specific work', 'Keep codes out of insecure channels', 'Reconcile every code against the invoice in working hours'],
          body: [
            `An EFS code moves money. After hours it is often issued by one person, at night, under pressure: exactly the conditions in which mistakes and fraud happen. Simple controls protect the company and you.`,
            { table: { head: ['Control', 'Why'], rows: [
              ['Issue a code only for an approved amount and a specific job', 'Limits the loss if anything goes wrong'],
              ['Confirm the vendor through a number you looked up yourself', 'Stops payment to impersonators'],
              ['Give the code directly to the confirmed vendor, by the channel your procedure sets', 'Codes in chats and emails can be reused or stolen'],
              ['Record who issued it, when, for whom and how much (not the code)', 'Traceable without exposing the code'],
              ['Reconcile in working hours: code, invoice and estimate must match', 'Catches overcharges and misuse'],
              ['Someone other than the issuer checks the reconciliation', 'Separation of duties']
            ] } },
            { callout: { kind: 'safety', title: 'Red flags', text: 'A vendor asking for a code before arriving, a different payee than the one quoted, pressure to "send it now or we leave", a request to raise the amount by text. Stop and verify.' } },
            { h: 'When something goes wrong' },
            `If a code was sent to the wrong person, posted in a chat or used for more than approved, follow your company's procedure at once: report it to the account owner so it can be cancelled or reviewed, tell security if fraud is possible, and record what happened.`,
            { note: 'EFS system features and limits depend on your company\'s account set-up. This lesson covers controls, not the steps in any screen.' }
          ],
          example: { title: 'The changed amount', text: 'At 02:10 a leader approves a $380 reefer call-out and issues a code for that amount. At 02:50 the vendor texts: "Need $640, belt and compressor clutch." The leader doesn\'t increase anything by text: they call the vendor\'s listed number, get a revised written estimate, decide on the new amount, and record both approvals. The morning reconciliation matches invoice, estimates and codes.' },
          practical: { title: 'Which records are correct?', blocks: [
            { exercise: { type: 'classify', prompt: 'Good control, or a problem?', categories: ['Good control', 'Problem'], items: [
              { text: 'Case note: "Code issued 02:12 by AH team leader to reefer vendor, $380"', answer: 'Good control', why: 'Traceable without exposing the code.' },
              { text: 'Code posted in the night team group chat so everyone can see it', answer: 'Problem', why: 'Codes in chats can be reused or stolen.' },
              { text: 'Morning check: invoice $380 matches estimate and code', answer: 'Good control', why: 'Reconciliation catches errors and misuse.' },
              { text: 'Amount raised after a text from an unknown number', answer: 'Problem', why: 'Verify by a number you looked up, and get a written estimate.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'What should a case note record about an EFS code?', o: ['The code, so the day team can check it', 'Who issued it, when, for whom and how much', 'Only that "payment was handled"', 'The vendor\'s bank details'], a: 1, e: 'Traceable, without exposing the code.' },
            { t: 'mc', q: 'Why should someone other than the issuer check the reconciliation?', o: ['To share the workload evenly', 'Separation of duties catches errors and misuse', 'Because the issuer works nights', 'It is required by the vendor'], a: 1, e: 'One person shouldn\'t both issue and check.' },
            { t: 'tf', q: 'A vendor asking by text to raise the amount should be paid quickly to keep the job moving.', a: false, e: 'Verify by a known number and get a revised written estimate.' }
          ],
          takeaways: ['Codes only for approved amounts and specific jobs.', 'Confirm the vendor yourself; never send codes in chats or emails.', 'Record issuer, time, payee and amount, not the code.', 'Reconcile in working hours, checked by someone else.'],
          tips: ['Agree a standard case-note line for issued codes.', 'Review code use weekly for patterns.'],
          mistakes: ['Raising amounts by text.', 'Leaving codes un-reconciled because "it was a small job."']
        }
      ]
    },
    /* ---------------- M2 ---------------- */
    {
      id: 'm2', title: 'Running the Desk', summary: 'Coverage, backup and procedures agents can follow at 03:00.',
      lessons: [
        {
          id: 'l1', title: 'Coverage, Backup and Contact Lists', minutes: 13,
          objectives: ['Plan coverage so the desk is never unreachable', 'Keep the escalation chain and contact lists current', 'Manage fatigue on night shifts'],
          body: [
            `An after-hours operation fails quietly: a phone forwarded to the wrong number, an on-call leader on holiday, a vendor list from last year. Leaders prevent that with routine checks.`,
            { h: 'Coverage' },
            { ul: ['Every hour the office is closed has a named agent, and a named backup', 'Every agent knows who the after-hours and maintenance team leaders are tonight', 'Holidays and long weekends are planned weeks ahead', 'Phone forwarding and shared inboxes are tested after any change'] },
            { h: 'Contact lists' },
            { table: { head: ['List', 'Check'], rows: [
              ['Escalation chain (who, in order)', 'Before every weekend and holiday'],
              ['Safety, security and dispatch on-call', 'Weekly'],
              ['Approved vendors and road service networks by region', 'Monthly, and after any bad experience'],
              ['Hotels and ride services near main lanes', 'Quarterly']
            ] } },
            { callout: { kind: 'info', title: 'Test, don\'t assume', text: 'Call the on-call numbers in a quiet moment. A list nobody has tested is a guess.' } },
            { h: 'Fatigue' },
            `Night agents make more mistakes in the last hours of a shift. Keep shifts reasonable, protect breaks, and put the hardest administrative work, like the handoff, where agents can do it well: build it during the night, not at 05:55.`
          ],
          example: { title: 'The holiday gap', text: 'A leader checks the Thanksgiving roster two weeks ahead and finds the maintenance team leader backup is on leave. They arrange a replacement, update the escalation chain, and test the forwarded desk number on the Wednesday afternoon. That night the chain works on the first call.' },
          practical: { title: 'Weekend checklist', blocks: [
            { msg: { kind: 'good', title: 'Friday 15:00 check', text: 'Agents: Fri night A. Ruiz, backup J. Park; Sat/Sun as roster. AH team leader: M. Ortiz. Maintenance team leader: K. Lee. Safety on-call and security on-call confirmed by phone 14:40. Desk number forwarding tested 14:45. Vendor list updated Mon.' } }
          ] },
          check: [
            { t: 'mc', q: 'How do you know an on-call number works?', o: ['It was correct when the list was made last year', 'You test it by calling in a quiet moment', 'The person confirmed it by email when hired', 'Nobody has complained about it recently'], a: 1, e: 'Test, don\'t assume.' },
            { t: 'mc', q: 'When should the escalation chain be checked?', o: ['Only when someone leaves the company', 'Before every weekend and holiday', 'Once a year at budget time', 'After a missed escalation'], a: 1, e: 'Rosters change most around weekends and holidays.' },
            { t: 'tf', q: 'A backup agent is only needed on holidays.', a: false, e: 'Every hour of coverage needs a backup.' }
          ],
          takeaways: ['Named agent and backup for every closed hour.', 'Check the chain before weekends and holidays.', 'Test on-call numbers and forwarding.', 'Plan for fatigue: build the handoff during the night.'],
          tips: ['Publish the night\'s chain in one place agents can see.', 'Keep a change log for contact lists.'],
          mistakes: ['Forwarding the desk phone to a former employee.', 'Vendor lists nobody has checked in a year.']
        },
        {
          id: 'l2', title: 'Procedures Agents Can Follow at 03:00', minutes: 13,
          objectives: ['Write after-hours procedures that are short, clear and testable', 'Turn the escalation rule into decision guides', 'Train and check that agents use them'],
          body: [
            `A procedure that lives in a 40-page document is not used at 03:00. Write for a tired person on the phone with a frightened driver.`,
            { h: 'What good looks like' },
            { ul: ['One page per situation: breakdown, reefer, crash, tow, weather, security', 'Starts with safety, then the questions to ask', 'States clearly what the agent may do and what goes to the team leader', 'Names the escalation chain and the wait time before moving on', 'Shows the record to write: a template line or the Desk Tools'] },
            { h: 'Decision guides' },
            `Turn "can it wait?" into a short guide with examples from your own fleet: which lamps, which loads, which delays. Review it with agents; they know the hard cases.`,
            { callout: { kind: 'tip', title: 'Use the escalation matrix', text: 'The academy\'s escalation matrix lets a trainer confirm who owns each decision for their group. Confirm the After-Hours rows so learners see your company\'s version.' } },
            { h: 'Train and check' },
            `New agents should shadow, then work with a leader on call, before working alone. Check a few case notes and handoffs each week against the procedure, and tell agents what was good, not only what was missing.`
          ],
          example: { title: 'From 12 pages to 1', text: 'A company\'s reefer procedure was 12 pages. Agents called the leader for every alarm. The leader rewrote it as one page: safety, the six reefer facts, "loaded and not holding temperature: escalate with a vendor ETA; empty: handoff", and the record line. Leader calls for empty-trailer alarms stopped within two weeks.' },
          practical: { title: 'Good procedure or not?', blocks: [
            { exercise: { type: 'multi', prompt: 'Which belong in a one-page after-hours procedure? Select all that apply.', options: [
              { text: 'The safety questions to ask first', correct: true, why: 'Every procedure starts with safety.' },
              { text: 'What the agent may do and what goes to the team leader', correct: true, why: 'Authority must be explicit.' },
              { text: 'The history of the company\'s vendor contracts', correct: false, why: 'Not needed at 03:00.' },
              { text: 'The escalation chain and how long to wait before moving on', correct: true, why: 'Removes guesswork when nobody answers.' },
              { text: 'The record or template to write', correct: true, why: 'A template makes notes consistent.' },
              { text: 'Every vendor\'s full rate card', correct: false, why: 'Rate cards don\'t fit on one page; link to them instead.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'Who is an after-hours procedure written for?', o: ['Auditors reviewing the company', 'A tired agent on the phone with a driver', 'Vendors who bill the company', 'New managers learning the business'], a: 1, e: 'Write for the person using it under pressure.' },
            { t: 'mc', q: 'How do you know agents follow the procedure?', o: ['Ask them once a year in the annual review', 'Check a few case notes and handoffs each week', 'Count the calls each agent takes per shift', 'Wait for a driver or customer to complain'], a: 1, e: 'Regular, light checks with feedback.' },
            { t: 'tf', q: 'A procedure should state what the agent may do and what must be escalated.', a: true, e: 'Clear authority prevents both delay and overreach.' }
          ],
          takeaways: ['One page per situation, safety first.', 'Make authority and the chain explicit.', 'Build decision guides with your own examples.', 'Train by shadowing; check notes weekly.'],
          tips: ['Keep procedures where agents work, not in a shared drive folder.', 'Date every procedure and review it after incidents.'],
          mistakes: ['Long documents nobody reads at night.', 'Procedures that don\'t say who decides.']
        }
      ]
    },
    /* ---------------- M3 ---------------- */
    {
      id: 'm3', title: 'Quality and Improvement', summary: 'Review incidents without blame, and measure whether the desk works.',
      lessons: [
        {
          id: 'l1', title: 'Reviewing After-Hours Incidents', minutes: 14,
          objectives: ['Run a blameless review of an after-hours incident', 'Find root causes in the system, not only the person', 'Turn findings into procedure changes with owners'],
          body: [
            `When a night goes wrong, a lost load, a missed escalation, an overpaid invoice, the aim is to stop it happening again. Blame makes people hide mistakes; a good review makes them visible.`,
            { ig: 'process', icon: 'search', title: 'Review in five steps', items: [
              { icon: 'clock', t: 'Timeline', d: 'From the case notes and phone records' },
              { icon: 'search', t: 'What happened', d: 'Facts, not judgments' },
              { icon: 'target', t: 'Why', d: 'Ask why until you reach the system' },
              { icon: 'list-check', t: 'Actions', d: 'Specific, with an owner and a date' },
              { icon: 'check-circle', t: 'Follow-up', d: 'Did the change work?' }
            ] },
            { table: { head: ['Finding', 'Person-level fix (weak)', 'System-level fix (strong)'], rows: [
              ['Agent didn\'t escalate a warming reefer', 'Tell the agent to be careful', 'Reefer decision guide with temperature thresholds and examples'],
              ['Leader didn\'t answer', 'Remind leaders to answer', 'Tested backup chain with a set wait time'],
              ['Code issued for more than the estimate', 'Warn the leader', 'Codes only for written estimates; morning reconciliation by someone else']
            ] } },
            { callout: { kind: 'info', title: 'Good catches count too', text: 'Review near misses and good calls as well: they show what is working and are easier to talk about.' } }
          ],
          example: { title: 'The missed reefer', text: 'A frozen load was rejected Monday after a weekend reefer failure was put in the handoff instead of escalated. The review found the agent had followed the old procedure, which didn\'t mention loaded reefers. Actions: update the procedure (owner: AH team leader, 1 week), add the case to agent training (owner: trainer, 2 weeks), check the next 20 reefer cases (owner: maintenance team leader, 1 month).' },
          practical: { title: 'Weak or strong?', blocks: [
            { exercise: { type: 'classify', prompt: 'Is each action a weak or a strong fix?', categories: ['Weak (person-level)', 'Strong (system-level)'], items: [
              { text: 'Tell the agent to pay more attention', answer: 'Weak (person-level)', why: 'Doesn\'t change what the next agent faces.' },
              { text: 'Add loaded reefers to the "can\'t wait" decision guide', answer: 'Strong (system-level)', why: 'Every agent gets the same help.' },
              { text: 'Test the backup chain before each weekend', answer: 'Strong (system-level)', why: 'Prevents the gap from recurring.' },
              { text: 'Send a reminder email to everyone', answer: 'Weak (person-level)', why: 'Reminders fade quickly and change nothing in the system.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'What is the aim of an after-hours incident review?', o: ['Find who to blame for the loss', 'Stop it happening again by fixing the system', 'Calculate the agent\'s bonus', 'Satisfy the customer'], a: 1, e: 'Blameless reviews fix causes.' },
            { t: 'mc', q: 'Which is a strong fix for a missed escalation?', o: ['Telling the agent to be careful', 'A decision guide and a tested backup chain', 'A warning in the agent\'s file', 'A reminder email'], a: 1, e: 'System-level changes help every agent.' },
            { t: 'tf', q: 'Each action from a review needs an owner and a date.', a: true, e: 'Without them, actions don\'t happen.' }
          ],
          takeaways: ['Timeline, what, why, actions, follow-up.', 'Prefer system fixes over person fixes.', 'Every action has an owner and a date.', 'Review good catches and near misses too.'],
          tips: ['Use the case notes and phone records for the timeline.', 'Share lessons learned with all shifts.'],
          mistakes: ['Ending the review with "be more careful".', 'Never checking whether the action worked.']
        },
        {
          id: 'l2', title: 'Measuring the Desk', minutes: 13,
          objectives: ['Choose a few measures that show whether the desk works', 'Read the measures with care, without punishing escalation', 'Act on trends'],
          body: [
            `Measure a few things that matter and that agents can influence. The measures below are suggestions; pick the ones that fit your operation and define them clearly before you start.`,
            { table: { head: ['Measure', 'What it shows', 'Watch for'], rows: [
              ['Time from first call to first action', 'Speed of response', 'Fast but wrong is worse than a little slower and right'],
              ['Share of cases with a complete note (all key fields)', 'Quality of information', 'Define "complete" and check samples'],
              ['Morning handoff complete and on time', 'Whether the day can start at once', 'Missing cases matter more than formatting'],
              ['Escalations that were needed vs not needed (reviewed)', 'Judgment on "can it wait"', 'Never punish an escalation made in doubt'],
              ['After-hours spend, and spend later judged avoidable', 'Cost control', 'Compare with the cost of what was prevented'],
              ['Promised callbacks kept', 'Reliability for drivers', 'Easy to track on the running board']
            ] } },
            { callout: { kind: 'warning', title: 'Measures change behavior', text: 'If agents are judged on fewer escalations, they will escalate less, including when they should. Reward good judgment and complete information, not low numbers.' } },
            { h: 'Act on trends' },
            `Look monthly. One bad night is a review; a trend is a procedure, training or staffing question. Share the results with the team and ask them what would help.`
          ],
          example: { title: 'The callback measure', text: 'A leader starts tracking promised callbacks kept. In the first month it is 78%; most misses happen after 03:00 on nights with more than four open cases. The fix is a running-board timer and a rule to call the leader for help at five open priority cases. Two months later it is 95%.' },
          practical: { title: 'Read the measure', blocks: [
            { exercise: { type: 'choose', prompt: 'Escalations dropped 40% after a new target "fewer than 5 escalations a night". Missed reefer losses rose. What do you do?', options: [
              { text: 'Keep the target: costs are down', correct: false, why: 'Losses rose: the target pushed agents away from needed escalations.' },
              { text: 'Remove the target and measure escalation quality in reviews instead', correct: true, why: 'Reward good judgment, not low numbers.' },
              { text: 'Lower the target to 3 a night', correct: false, why: 'Makes the problem worse.' },
              { text: 'Ask agents to escalate by email instead of phone', correct: false, why: 'Slower and doesn\'t fix the incentive.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'Why should agents NOT be judged on low escalation counts?', o: ['Counting escalations is hard', 'They would escalate less, even when they should', 'Leaders prefer more calls at night', 'Escalations are free'], a: 1, e: 'Measures change behavior.' },
            { t: 'mc', q: 'How often should trends be reviewed?', o: ['After every call, by the agent who took it', 'Regularly, for example monthly', 'After a big loss, when the cause is clear', 'At the yearly budget review with finance'], a: 1, e: 'Regular review turns data into improvement.' },
            { t: 'tf', q: 'A measure should be clearly defined before you start tracking it.', a: true, e: 'Otherwise numbers can\'t be compared.' }
          ],
          takeaways: ['Measure a few things agents can influence.', 'Define each measure before tracking.', 'Never punish escalations made in doubt.', 'Act on trends with procedure, training or staffing.'],
          tips: ['Sample notes rather than reading all of them.', 'Share results with the team.'],
          mistakes: ['Targets that reward fewer escalations.', 'Collecting numbers nobody looks at.']
        }
      ]
    }
  ],
  final: { id: 'afhexpert-final', kind: 'exam', title: 'Leading After-Hours Final: The Monday Review', minutes: 25 }
};
TRACKS.push(AFTERHOURS_EXP);
