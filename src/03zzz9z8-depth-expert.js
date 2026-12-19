/* ===========================================================================
   LESSON DEPTH — the 25 lessons that still scored under 60 on the depth audit
   (mostly Operations Expert, Security Expert and Security Advanced, plus a few
   Operations, Security and Dispatch lessons). Each gets a worked case (a
   dialog or a side-by-side comparison), one more exercise and two new checks.
   Facts and formulas stay within what each lesson already teaches.
   Existing questions keep their positions, so saved progress and review ids
   stay valid. Uses deepen() from 03zzz9z-lesson-depth.js.
   All companies, people, units, loads and amounts are fictional.
   =========================================================================== */

/* ---------- Security Advanced ---------- */
deepen('secadvanced.m1.l2', {
  minutes: 15,
  body: [
    { h: 'Worked case: a truck moving at 00:40' },
    { dialog: [
      ['Coordinator (Rui)', 'T-266 started moving at 00:40 from the Tulsa yard. ELD shows no driver logged in. Is a yard move or shop transfer on tonight?'],
      ['Yard lead', 'Nothing on my sheet. The assigned driver dropped it at 18:00.'],
      ['Coordinator (Rui)', 'Thanks. I\'m calling the assigned driver now. Can you check the gate log for the last 30 minutes?'],
      ['Yard lead', 'Gate log shows a pickup truck in at 00:25, nobody signed in.'],
      ['Coordinator (Rui)', 'Driver says they\'re at home. I\'m escalating to security on-call now with the unit, location trail and gate entry.']
    ] },
    `Rui checked the legitimate explanations first (yard move, shop, assigned driver), but quickly. Once each one failed, the case went to security with the facts.`
  ],
  practiceTitle: 'Explained or not?',
  practice: [
    { exercise: { type: 'classify', prompt: 'What does this movement most likely need?', categories: ['Likely explained: confirm it', 'Unexplained: escalate now', 'Check the vendor first'], items: [
      { text: 'Truck moves 2 miles around a repair shop\'s area after a brake job', answer: 'Check the vendor first', why: 'Shops road-test trucks after repairs. Call the shop.' },
      { text: 'Engine on at 05:30, the next driver\'s scheduled start is 05:45', answer: 'Likely explained: confirm it', why: 'A pre-trip by the next driver fits. Confirm with them.' },
      { text: 'Moving at 02:00, no ELD login, assigned driver at home, no yard move', answer: 'Unexplained: escalate now', why: 'Every legitimate reason has been ruled out.' },
      { text: 'Reefer running on a parked trailer at 03:00', answer: 'Likely explained: confirm it', why: 'Reefers run to hold temperature without anyone driving.' },
      { text: 'Unit at a vendor leaves the vendor\'s lot for a second city', answer: 'Check the vendor first', why: 'Ask the shop before raising an alarm; then escalate if they can\'t explain it.' },
      { text: 'A different driver logged in than the dispatch assignment, and nobody reassigned it', answer: 'Unexplained: escalate now', why: 'An unexplained driver mismatch is a sign of the wrong person driving.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'T-266 moves at 00:40 with no ELD login. The yard lead has no move scheduled. What is your next call?', o: ['The assigned driver, to ask if they are in the truck', 'The police, before checking anything else at all', 'The customer, to warn them the load may be late', 'Nobody yet: wait to see where it stops'], a: 0, e: 'Rule out the quick explanations (yard, shop, assigned driver) before escalating, but do it fast.' },
    { t: 'mc', q: 'Telematics shows T-266 moving, but the ELD login is a different driver from the dispatch assignment. What do you check first?', o: ['Whether it was reassigned or a team driver took over', 'Whether the customer moved the delivery appointment', 'Whether the truck had new tires fitted this week', 'Whether the fuel card was used earlier that day'], a: 0, e: 'Reassignment, a team driver or a shop technician explain most mismatches. Check those, then call the assigned driver.' }
  ],
  tips: ['Keep a list of which vendor has which unit. Most "unknown movement" alarms at shops end with one call.']
});

deepen('secadvanced.m3.l1', {
  minutes: 16,
  body: [
    { h: 'Side by side: two notes on the same incident' },
    { compare: {
      yes: { title: 'Usable later', items: ['"03:05 driver T-140 reported rear lock cut on TR-611, Pilot lot row C, Joliet IL."', '"Driver in the store 02:35–02:58 (driver\'s account)."', '"03:08 told driver not to open doors. 03:11 security on-call notified."', '"Asked site for camera clips 02:00–03:15 at 03:20."'] },
      no: { title: 'Hard to use', items: ['"Driver left the truck alone again, typical."', '"Lock probably cut by the same people as before."', '"Told security at some point."', '"Footage is there if we need it."'] }
    } },
    `The usable note gives times, places, sources and actions. The other one gives opinions and leaves the footage to be overwritten.`
  ],
  practiceTitle: 'Build the report',
  practice: [
    { exercise: { type: 'extract', prompt: 'Pull the report facts from the call.', sourceLabel: 'Driver call, 03:05', source: 'Driver T-140: "I came back from the store at 02:58 and the rear lock on TR-611 is cut. Row C, Pilot in Joliet. I went in at 02:35. Seal 7731450 is still on."', fields: [
      { label: 'Trailer', accept: ['TR-611', 'tr611', 'tr-611'] },
      { label: 'Time the driver left the trailer', accept: ['02:35', '2:35'] },
      { label: 'Seal number', accept: ['7731450'] }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'The driver says "the seal is still on". How should it go in the report?', o: ['As the driver\'s account, with the seal number they read', 'As a confirmed fact that the freight wasn\'t touched', 'Left out until someone else confirms the seal', 'As proof the lock was cut after the stop ended'], a: 0, e: 'Record who said what. "Driver reports seal 7731450 intact" is factual; "freight untouched" is a guess.' },
    { t: 'scenario', q: 'An incident happened at 02:40 at a truck stop with cameras. When do you ask for the clips?', o: ['Now, through an authorized person', 'Next week, once the claim is filed', 'Only if the police ask for them later', 'After the driver writes a statement'], a: 0, e: 'Cameras overwrite footage after a limited time. Ask for the relevant window to be saved right away.' }
  ],
  mistakes: ['Writing "told security" without a time. Every notification in an incident report needs one.']
});

deepen('secadvanced.m5.l2', {
  minutes: 15,
  body: [
    { h: 'Worked case: diesel down every weekend' },
    { dialog: [
      ['Shop lead', 'Three trucks parked by the north fence showed fuel down 40 to 60 gallons on Monday morning. Caps were scratched.'],
      ['Coordinator', 'Same three spots as last month? I\'ll pull the fuel level alerts for Saturday and Sunday nights and the dates.'],
      ['Shop lead', 'Yes. The north fence has no lights.'],
      ['Coordinator', 'I\'ll report it to security with the dates, units and gallons, and suggest locking caps and lighting. Until then, can we park loaded tanks by the gate camera?']
    ] },
    `Facts first (dates, units, amounts), a report to security, and controls matched to the target: locking caps and lighting for diesel.`
  ],
  practiceTitle: 'Report the loss',
  practice: [
    { exercise: { type: 'choose', prompt: 'Brake parts used this month don\'t match work orders: 14 sets used, 9 on work orders. A shop technician is often there late. What do you do?', options: [
      { text: 'Report the counts and dates to security and HR, and tighten sign-out and counts', correct: true, why: 'Suspected internal theft goes to security and HR. You fix the controls you own.' },
      { text: 'Ask the technician directly why parts are missing', correct: false, why: 'Don\'t investigate colleagues yourself; it can harm an innocent person and the case.' },
      { text: 'Ignore it: some parts are always used without paperwork', correct: false, why: 'A gap of 5 sets is a loss worth reporting with the numbers.' },
      { text: 'Call the police yourself with the technician\'s name', correct: false, why: 'Police reports go through security or a manager, and nothing is proven.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Trucks start throwing aftertreatment fault codes after weekends in one lot. What does it point to?', o: ['Theft of aftertreatment parts while parked', 'Drivers forgetting their pre-trip checks', 'A bad batch of diesel exhaust fluid that week', 'Normal wear from a long highway week'], a: 0, e: 'Sudden fault codes after parking are a sign of aftertreatment parts theft. Secure, lit parking and cameras help.' },
    { t: 'scenario', q: 'A driver reports a new set of tires was swapped for worn ones at a truck stop. Which control would have caught it sooner?', o: ['Tire records by unit and position', 'A reminder email about tire theft', 'Moving the truck to a dark lot', 'Battery box locks on that truck'], a: 0, e: 'Tire records show what should be on each wheel position, so a swap shows up at the next check.' }
  ]
});

/* ---------- Security Beginner ---------- */
deepen('security.m1.l3', {
  minutes: 14,
  body: [
    { h: 'Worked call: a tow company asks for more' },
    { dialog: [
      ['Tow dispatcher', 'We\'re heading to your T-418. What\'s on the trailer, and how much is it worth? And give me the driver\'s cell.'],
      ['Coordinator (Ana)', 'The truck is at I-35 mile 212 northbound, on the right shoulder. Left steer tire, can\'t move. I\'ll be your contact on 555-0160.'],
      ['Tow dispatcher', 'And the load value?'],
      ['Coordinator (Ana)', 'You won\'t need that for the tow. The driver will meet you at the truck; I\'ll tell them your ETA.']
    ] },
    `Ana gave exactly what the tow needs (location, unit, problem, a contact) and nothing about the load or the driver's personal number.`
  ],
  practiceTitle: 'Minimum necessary',
  practice: [
    { exercise: { type: 'classify', prompt: 'Does this person need this detail?', categories: ['Share it', 'Don\'t share it', 'Only through dispatch'], items: [
      { text: 'Repair shop asks for the VIN and the complaint', answer: 'Share it', why: 'The shop needs both to do the work.' },
      { text: 'Tow company asks what the load is worth', answer: 'Don\'t share it', why: 'Load value isn\'t needed for a tow and helps thieves.' },
      { text: 'Broker asks for the ETA', answer: 'Only through dispatch', why: 'Status and ETA go to brokers through dispatch.' },
      { text: 'A driver asks where a colleague is parked tonight', answer: 'Don\'t share it', why: 'Another driver\'s location is personal and a safety risk.' },
      { text: 'Mobile tech asks for the exact location', answer: 'Share it', why: 'They need it to find the truck.' },
      { text: 'Customer asks for the driver\'s personal cell', answer: 'Only through dispatch', why: 'Unless policy allows, contact goes through dispatch.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A driver asks you to screenshot the live map so they can see where their teammate is. What do you do?', o: ['Decline: live locations stay inside company systems', 'Send it, since the teammate works for the company', 'Send it, but crop out the other trucks first', 'Post it to the driver group chat for everyone'], a: 0, e: 'Live locations of drivers are protected. Don\'t screenshot or share the map outside company systems.' },
    { t: 'mc', q: 'Why are shared logins a problem even inside a trusted team?', o: ['They hide who did what and can\'t be shut off for one person', 'They make the system slower for everyone using it at once', 'They stop the TMS from saving filters for each user', 'They break two-step login for the whole company'], a: 0, e: 'Use your own login everywhere, so every action is traceable and access can be removed per person.' }
  ]
});

deepen('security.m2.l2', {
  minutes: 15,
  body: [
    { h: 'Worked call: a seal at a truck stop' },
    { dialog: [
      ['Driver (T-327)', 'Back from my break. Seal looks different. The BOL says 4418207, this one says 4418270.'],
      ['Coordinator', 'Thanks for checking. Don\'t open the doors. Can you photograph the seal, the doors and the BOL?'],
      ['Driver (T-327)', 'Sending now. The seal is tight, it won\'t pull apart or turn.'],
      ['Coordinator', 'Good. Stay with the truck. I\'m calling security and dispatch, and I\'ll note the time: 21:14.']
    ] },
    `A seal can be intact and still be the wrong one. The number check (Verify) caught it; the doors stay shut so the receiver and security can see the trailer as found.`
  ],
  practiceTitle: 'View, Verify, Tug, Twist',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which check finds this problem?', categories: ['View', 'Verify', 'Tug or Twist'], items: [
      { text: 'Scratches and fresh tool marks on the door hardware', answer: 'View', why: 'Looking at the seal and hardware finds tampering marks.' },
      { text: 'Seal number 4418270 against BOL 4418207', answer: 'Verify', why: 'Comparing the number character by character finds a swap.' },
      { text: 'The bolt seal comes apart when pulled', answer: 'Tug or Twist', why: 'A seal that separates has been cut and re-joined.' },
      { text: 'The seal unscrews when turned', answer: 'Tug or Twist', why: 'Turning it finds a seal that was opened.' },
      { text: 'A crack in the seal\'s plastic coating', answer: 'View', why: 'Visible damage shows in the first look.' },
      { text: 'One digit missing from the number on the BOL copy', answer: 'Verify', why: 'The match check finds paperwork errors as well as swaps.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'When should a driver check the seal on a loaded trailer they left alone at a truck stop?', o: ['When they get back to it, before driving on', 'At the next fuel stop, whenever that is', 'At delivery, when the receiver checks it', 'If the doors look open from the cab'], a: 0, e: 'Check after every stop where the trailer was left alone, as company procedure says.' },
    { t: 'scenario', q: 'At pickup the shipper writes the seal number on the BOL but the driver can\'t read one digit. What should happen?', o: ['Ask the shipper to correct it before leaving', 'Leave and sort it out with the receiver later', 'Write in the most likely digit and carry on', 'Cut the seal and ask for a new one at the next stop'], a: 0, e: 'The seal number must match the BOL exactly before the truck leaves. Fix the paperwork at pickup.' }
  ]
});

deepen('security.m3.l3', {
  minutes: 14,
  body: [
    { h: 'Side by side: a lost phone' },
    { compare: {
      yes: { title: 'Reported in minutes', items: ['Can\'t find the work phone at 13:10', 'Calls IT at 13:15: "It may be in my car, but I can\'t confirm"', 'IT locks it remotely and resets the email session', 'Phone found in the car at 14:00; IT unlocks it'] },
      no: { title: 'Waited to be sure', items: ['Can\'t find the work phone at 13:10', 'Searches the car, the office and home for a day', 'Reports it the next morning', 'Driver messages and the TMS were open all night'] }
    } },
    `Reporting early costs a short inconvenience. Waiting can expose every system the phone was signed in to.`
  ],
  practiceTitle: 'Device habits',
  practice: [
    { exercise: { type: 'multi', prompt: 'Which habits keep a work phone safe? Select all that apply.', options: [
      { text: 'A PIN or biometric lock that locks quickly', correct: true, why: 'A locked phone protects everything on it if lost.' },
      { text: 'Installing updates when they arrive', correct: true, why: 'Updates fix security holes.' },
      { text: 'Apps only from the official store and on the company list', correct: true, why: 'Unapproved apps can carry malware.' },
      { text: 'Lending it to a family member for a quick game', correct: false, why: 'Work devices aren\'t shared with family or friends.' },
      { text: 'Charging it with a cable found in the parking lot', correct: false, why: 'Unknown cables can carry malware.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'You need to send a load document from an airport with only open public Wi-Fi. What do you do?', o: ['Use the company\'s secure connection, or wait', 'Send it quickly; open Wi-Fi is fine for one file', 'Ask a stranger to send it from their laptop', 'Email it to your personal account first'], a: 0, e: 'Avoid sensitive work on open public Wi-Fi unless the company provides a secure connection.' },
    { t: 'mc', q: 'Who decides whether your personal phone may connect to company systems?', o: ['IT, under the company\'s policy', 'You, if your phone has a screen lock', 'Your team lead, on the day you ask', 'The app store, when it approves the app'], a: 0, e: 'Connecting personal devices is an IT decision under policy. You escalate; you don\'t decide alone.' }
  ]
});

/* ---------- Security Expert ---------- */
deepen('secexpert.m2.l3', {
  minutes: 15,
  body: [
    { h: 'Worked review: asking "why" until it is fixable' },
    { dialog: [
      ['Security lead', 'Finding: the theft alert at 01:12 wasn\'t acted on until 06:30. Why?'],
      ['Night supervisor', 'It went to the day team\'s shared inbox.'],
      ['Security lead', 'Why did it go there?'],
      ['Night supervisor', 'The alert rules were set up before we had a night desk, and nobody changed them.'],
      ['Security lead', 'So the fix is routing, with an owner: high-value alerts to the overnight desk with a 10-minute escalation limit, IT to change it by Friday, and I check it in 30 days.']
    ] },
    `The review stopped at something the company can change (alert routing), gave it an owner and a date, and planned a follow-up to confirm it worked.`
  ],
  practiceTitle: 'Weak or strong action?',
  practice: [
    { exercise: { type: 'classify', prompt: 'How strong is this action?', categories: ['Strong: changes the system', 'Weak: relies on reminders', 'Not an action: blame'], items: [
      { text: 'Booking check: high-value loads need a driver with hours to clear the red zone', answer: 'Strong: changes the system', why: 'It builds the control into booking.' },
      { text: '"Remind the night desk to watch alerts"', answer: 'Weak: relies on reminders', why: 'Reminders fade; nothing in the system changes.' },
      { text: '"The dispatcher was careless"', answer: 'Not an action: blame', why: 'It names a person and changes nothing.' },
      { text: 'Incident checklist step 2: request footage save, with the desk authorized to do it', answer: 'Strong: changes the system', why: 'It gives a step and the authority to act.' },
      { text: '"Everyone should be more careful with releases"', answer: 'Weak: relies on reminders', why: 'No rule, owner or check behind it.' },
      { text: '"The driver should have known better"', answer: 'Not an action: blame', why: 'It stops the review at a person, not a cause.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'A review agrees an action. What makes sure it actually happens?', o: ['An owner, a due date and a follow-up check', 'Writing it in bold in the review summary', 'Sending the review to the whole company', 'Agreeing it out loud at the end of the meeting'], a: 0, e: 'Each action needs an owner and a due date, and someone confirms later that it was done and works.' },
    { t: 'scenario', q: 'A seal mismatch turned out to be a shipper typo. Nothing was lost. Is a short review worth it?', o: ['Yes: it shows which checks held and what failed', 'No: reviews are for losses over a set amount', 'No: the shipper made the error, so it isn\'t ours', 'Only if the customer complains about the delay'], a: 0, e: 'Near misses are free lessons: here the seal check worked and the shipper\'s paperwork step did not.' }
  ]
});

deepen('secexpert.m3.l2', {
  minutes: 14,
  body: [
    { h: 'Side by side: two monthly reports' },
    { compare: {
      yes: { title: 'Shows the controls', items: ['Thefts 0 (3-month trend 1, 0, 0); attempts stopped 4', 'Yard checks on schedule 96%', 'Median alert-to-escalation 7 minutes', 'High-value loads meeting every protocol step 88%; 2 open actions with owners'] },
      no: { title: 'Shows only luck', items: ['Thefts this month: 0', 'Losses this month: $0', '"No issues to report"', 'No trend, no actions, no request'] }
    } },
    `Both reports say "zero thefts". Only the first shows whether the controls that prevent thefts are being used, and what management should decide.`
  ],
  practiceTitle: 'Read the report',
  practice: [
    { exercise: { type: 'choose', prompt: 'Thefts stayed at 0 for six months. Over the same months, yard checks on schedule fell from 95% to 62% and median alert-to-escalation rose from 8 to 41 minutes. What do you tell management?', options: [
      { text: 'Risk is rising: the controls are slipping even though no theft has happened yet', correct: true, why: 'Leading indicators are falling. Zero thefts with skipped checks is luck.' },
      { text: 'Security is excellent: six months with no thefts', correct: false, why: 'A lagging number alone hides the slipping controls.' },
      { text: 'Cut the yard checks, since they don\'t change the theft count', correct: false, why: 'The checks are part of why there have been no thefts.' },
      { text: 'Nothing: wait until there is a theft to report', correct: false, why: 'Reports should show risk before losses happen.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why show security metrics as trends over several months?', o: ['A single month can mislead; trends show direction', 'Trends make the report longer and more complete', 'Management reads charts but skips numbers', 'Monthly numbers are too rough to trust alone'], a: 0, e: 'One number can be noise. Trends show whether things are getting better or worse.' },
    { t: 'scenario', q: 'Stopped impersonation calls rose from 2 to 11 in a month. How should the report treat it?', o: ['As a sign attackers are targeting you', 'As a bad month for the security team', 'As noise to leave out of the report', 'As proof that training has failed'], a: 0, e: 'Attempts count. A rise in stopped attempts means more targeting, even if the controls held.' }
  ]
});

deepen('secexpert.m4.l4', {
  minutes: 15,
  body: [
    { h: 'Worked case: from attendance to behavior' },
    { dialog: [
      ['HR manager', '100% of dispatchers completed the annual security course. Can we call training done?'],
      ['Security lead', 'Completion tells us who sat through it. Last month\'s test calls tell us more: only 4 of 10 dispatchers called back on a known number before sharing a driver\'s location.'],
      ['HR manager', 'What would you change?'],
      ['Security lead', 'Ten-minute monthly sessions using real anonymized calls, then test calls again in 90 days. I\'ll report callbacks done, not attendance.']
    ] },
    `The measure that matters is the behavior the training is for: callbacks done, reports made, seal logs completed.`
  ],
  practiceTitle: 'Measure behavior',
  practice: [
    { exercise: { type: 'classify', prompt: 'Is this a behavior measure or an attendance measure?', categories: ['Behavior', 'Attendance', 'Neither'], items: [
      { text: 'Share of phishing tests that staff reported', answer: 'Behavior', why: 'Reporting is the behavior that catches attacks.' },
      { text: 'Number of people who finished the online course', answer: 'Attendance', why: 'It shows who took part, not what they do.' },
      { text: 'Verification callbacks done on test calls', answer: 'Behavior', why: 'It measures the exact step training teaches.' },
      { text: 'Hours of training delivered this year', answer: 'Attendance', why: 'Time spent isn\'t a change in behavior.' },
      { text: 'Seal log completion rate', answer: 'Behavior', why: 'It shows drivers doing the seal checks.' },
      { text: 'Cost of the training platform licence', answer: 'Neither', why: 'A cost, not a measure of training at all.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A manager wants to post a list of who clicked the last phishing test. What do you recommend?', o: ['Thank people who reported instead of naming clickers', 'Post it, so people feel pressure to do better', 'Post it, but only for repeat clickers in each team', 'Stop running phishing tests to avoid any upset'], a: 0, e: 'Shaming lowers reporting. Recognizing reporters raised reports and cut clicks in the lesson\'s fleet.' },
    { t: 'mc', q: 'Which group most needs training on bank detail change requests?', o: ['Accounts payable', 'Yard and gate staff', 'Drivers on the road', 'The maintenance shop'], a: 0, e: 'Payment fraud and bank changes are the accounts payable focus.' }
  ]
});

deepen('secexpert.m5.l1', {
  minutes: 17,
  body: [
    { h: 'Worked case: the first hour of a ransomware outage' },
    { dialog: [
      ['IT lead', '05:10: the TMS and email are encrypted. We\'ve cut the network off. Restore time unknown.'],
      ['Crisis lead', 'I\'m activating the plan. Operations: move dispatch to the offline board and the phone tree now.'],
      ['Operations', 'Printed board from last night and driver phone list are out. Paper log started at 05:18.'],
      ['Crisis lead', 'Communications: staff and drivers hear from us first, by 06:00. Facts only: systems down, how to reach dispatch, next update at 09:00. No guesses about cause.']
    ] },
    `Each role did its own part from the plan. The offline copies made the fallback possible, and people heard from the company before anyone else.`
  ],
  practiceTitle: 'Continuity plan',
  practice: [
    { exercise: { type: 'order', prompt: 'Put the continuity planning steps in order.', items: [
      'List the critical processes (dispatch, driver contact, billing, payroll)',
      'Decide how long each can stop',
      'Set a fallback for each (manual board, phone tree, backup site)',
      'Keep contacts and plans available offline',
      'Exercise the plan every year'
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'During a crisis a reporter calls the night dispatcher for a comment. What should the dispatcher do?', o: ['Pass it to the one company spokesperson', 'Give the facts they know, but no names', 'Say what they think caused the incident', 'Hang up and not log the call anywhere'], a: 0, e: 'One spokesperson speaks for the company. Others pass media calls on and note them.' },
    { t: 'mc', q: 'Who usually declares a crisis?', o: ['An executive', 'The first person who notices', 'The insurer', 'The night dispatcher'], a: 0, e: 'The security lead maintains the plan, but declaring a crisis is an executive decision.' }
  ]
});

deepen('secexpert.m5.l2', {
  minutes: 17,
  body: [
    { h: 'Side by side: handling one video clip' },
    { compare: {
      yes: { title: 'Custody kept', items: ['Original export saved from the recorder to secure storage', 'Custody log: who exported it, when, from which camera', 'Working copy made for review; original untouched', 'Access to the original logged; handed to legal per procedure'] },
      no: { title: 'Custody broken', items: ['Clip filmed on a phone from the recorder screen', 'Nobody wrote down who had it or when', 'Clip edited to "just the useful part"', 'Original left on the recorder until it was overwritten'] }
    } },
    `The same footage can be strong or useless evidence depending on how it was handled. Custody records show it hasn't been changed.`
  ],
  practiceTitle: 'Who does what?',
  practice: [
    { exercise: { type: 'classify', prompt: 'Who usually owns this step in an internal investigation?', categories: ['Security lead', 'HR', 'Legal'], items: [
      { text: 'Preserve the GPS data and video with custody records', answer: 'Security lead', why: 'Evidence preservation is the security lead\'s job.' },
      { text: 'Interview the employee, with two people present', answer: 'HR', why: 'Interviews are usually done by HR or trained investigators.' },
      { text: 'Issue a hold so nothing is deleted', answer: 'Legal', why: 'Legal holds are a legal decision.' },
      { text: 'Decide on discipline', answer: 'HR', why: 'Discipline belongs to HR.' },
      { text: 'Decide whether to refer the case to police', answer: 'Legal', why: 'Police referral is for legal and executives.' },
      { text: 'Report the facts found to decision makers', answer: 'Security lead', why: 'The security lead reports facts, not conclusions about guilt.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why keep an investigation need-to-know?', o: ['It protects people who may be innocent, and the evidence', 'It makes the investigation finish much sooner than usual', 'It keeps HR from having to take part in it', 'It means fewer records have to be kept'], a: 0, e: 'A sloppy, public investigation can harm innocent people and destroy evidence.' },
    { t: 'scenario', q: 'A manager wants to tell the suspect "admit it and you keep your job". What is the problem?', o: ['Interviewers never threaten or make promises', 'Promises are fine if HR agrees afterwards', 'It is fine as long as it is written down', 'Only the wording "keep your job" is wrong'], a: 0, e: 'Threats and promises taint an interview. Leave interviews to HR or trained investigators.' }
  ]
});

deepen('secexpert.m5.l4', {
  minutes: 16,
  body: [
    { h: 'Worked case: a budget case in three numbers' },
    { dialog: [
      ['Finance director', 'You want $20,000 a year for fuel level alerts and locking caps. Why?'],
      ['Security lead', 'We had 6 diesel thefts a year for three years, about $15,000 each. Expected loss: $90,000 a year.'],
      ['Finance director', 'And with the controls?'],
      ['Security lead', 'My estimate: if we drop to 2 a year, we save $60,000 for $20,000: a net $40,000. I\'ll report thefts and alert response monthly so you can see if it works.']
    ] },
    `Risk in money, the option's cost and expected effect, a recommendation, and how results will be measured. The numbers are estimates and are presented as such.`
  ],
  practiceTitle: 'Compare the options',
  practice: [
    { exercise: { type: 'choose', prompt: 'Expected loss is 5 trailer thefts a year × $80,000 = $400,000. Option A costs $70,000 and is expected to cut thefts to 2. Option B costs $200,000 and is expected to cut them to 1. Which has the higher net benefit?', options: [
      { text: 'Option A: $240,000 saved minus $70,000 = $170,000', correct: true, why: '3 fewer thefts × $80,000 = $240,000, minus $70,000 cost.' },
      { text: 'Option B: $320,000 saved minus $200,000 = $120,000', correct: false, why: 'B saves more but costs more; its net is $50,000 lower than A.' },
      { text: 'They are equal, so choose the cheaper one', correct: false, why: 'The nets differ: $170,000 against $120,000.' },
      { text: 'Option B, because it cuts the most thefts', correct: false, why: 'The case compares net benefit, not reduction alone.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Finance asks who approves a three-year guard contract you recommend. Who does?', o: ['Legal and purchasing, with budget approval from executives', 'You, as the security lead who wrote the business case', 'The guard company, once it signs the contract', 'The terminal manager where the guards will work'], a: 0, e: 'The security lead builds the case; budgets go to executives and finance, and long contracts to legal and purchasing.' },
    { t: 'scenario', q: 'Your proposal was approved. What should you send management in six months?', o: ['Results against the measure you promised', 'A new proposal for a bigger budget', 'Nothing unless there is a new incident', 'A list of every alert the system sent'], a: 0, e: 'Say how you\'ll measure success, then report it. That builds trust for the next request.' }
  ]
});

/* ---------- Operations Beginner and Advanced ---------- */
deepen('operations.m5.l1', {
  minutes: 15,
  body: [
    { h: 'Worked call: two questions before accepting' },
    { dialog: [
      ['Order entry (Jo)', 'Hi, it\'s Jo at Crestline about your tender for PO 44120. The delivery says "Friday AM". Is that a window or an appointment?'],
      ['Customer', 'Appointment, 08:00 Eastern. Sorry, I left that off.'],
      ['Order entry (Jo)', 'Thanks. And the reefer setting says "34" with no unit. Is that 34°F?'],
      ['Customer', 'Yes, 34°F, continuous.'],
      ['Order entry (Jo)', 'Got it. I\'ll enter 08:00 Eastern and 34°F continuous, and send back the load confirmation.']
    ] },
    `Two short questions turned a guess into a correct load: the time with its zone, and the set-point with its unit.`
  ],
  practiceTitle: 'Read the tender',
  practice: [
    { exercise: { type: 'extract', prompt: 'Pull the load fields from the tender.', sourceLabel: 'Tender email', source: 'Pickup: Lakeview Supply, Dock 4, Tue 06:00 CT, PU# 55102. Deliver: Harbor Foods DC, Wed 14:00 ET, PO 77810. 53\' reefer, 36°F continuous. Rate $2,450 all-in.', fields: [
      { label: 'Pickup number', accept: ['55102', 'pu# 55102', 'pu 55102'] },
      { label: 'Delivery PO', accept: ['77810', 'po 77810'] },
      { label: 'Delivery time with zone', accept: ['wed 14:00 et', '14:00 et', '14:00 eastern', 'wednesday 14:00 et'] }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A tender lists the customer\'s billing office as the pickup address. What do you do?', o: ['Ask the customer for the real pickup location', 'Enter it and let the driver work it out on arrival', 'Use the closest warehouse to it on the map', 'Reject the tender without asking why'], a: 0, e: 'A billing address entered as the pickup is a common order-entry mistake. Ask before you accept.' },
    { t: 'mc', q: 'The tender says detention is paid after 2 free hours at $60/hour. Where should that go?', o: ['In the TMS with the load, so billing can charge it', 'In your own notebook for the day, to remember later', 'Nowhere: detention is agreed after delivery', 'In an email to the driver before pickup'], a: 0, e: 'Detention terms not recorded at order entry are often lost at billing.' }
  ]
});

deepen('operations.m6.l2', {
  minutes: 15,
  body: [
    { h: 'Worked case: the 08:30 report review' },
    { dialog: [
      ['Ops lead', 'At-risk report: load 61540, ETA 16:10 for a 15:00 appointment, last update 5 hours ago. Who has it?'],
      ['Dispatcher', 'Mine. I\'ll confirm the ETA with the driver by 09:00.'],
      ['Ops lead', 'Customer service, once dispatch confirms, update the receiver and ask about a later slot by 09:30. Next: the uncovered report shows two pickups tomorrow with no truck.'],
      ['Planner', 'I\'ll cover both or flag them to the customer by 11:00.']
    ] },
    `Every line that needs action leaves the meeting with a person and a time. That is what turns a report into work.`
  ],
  practiceTitle: 'Which report?',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which report shows this first?', categories: ['Loads at risk', 'Uncovered loads', 'Delivered, not billed'], items: [
      { text: 'A load whose ETA is past its appointment', answer: 'Loads at risk', why: 'The at-risk report compares ETA with appointment.' },
      { text: 'A pickup tomorrow with no truck assigned', answer: 'Uncovered loads', why: 'Orders without a truck show on the uncovered report.' },
      { text: 'A load delivered 4 days ago with no invoice', answer: 'Delivered, not billed', why: 'Delivered loads without invoices show here.' },
      { text: 'A moving load with no update for 5 hours', answer: 'Loads at risk', why: 'Long gaps in updates are an at-risk sign.' },
      { text: 'A delivered load missing a signed BOL', answer: 'Delivered, not billed', why: 'Missing documents keep loads from billing.' },
      { text: 'An order for today still waiting for a driver', answer: 'Uncovered loads', why: 'It has no truck yet.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Which action line from a report review is complete?', o: ['"Load 61540: dispatch to confirm ETA by 09:00"', '"Load 61540 is late, someone should look at it"', '"Check the late loads when there is time later"', '"Late loads: everyone keep an eye out"'], a: 0, e: 'A useful action names who does what by when.' },
    { t: 'scenario', q: 'The out-of-service report shows T-219 in the shop. It is planned for a 06:00 pickup tomorrow. What do you do?', o: ['Tell planning now so they can swap the truck or get an ETR', 'Call the shop at 05:00 tomorrow to ask if it is finished', 'Leave it: the driver will find out at 05:30 tomorrow', 'Cancel the 06:00 pickup with the customer straight away'], a: 0, e: 'Units in the shop that are needed for planned loads are what the out-of-service report is for.' }
  ]
});

deepen('opsadvanced.m6.l1', {
  minutes: 16,
  body: [
    { h: 'Side by side: two ways to work a board of 20' },
    { compare: {
      yes: { title: 'Working the exceptions', items: ['Board sorted: breakdowns, late ETAs, low hours, empty with no load', 'On-plan trucks checked at their set times', 'Planning blocks 10:00–10:45 and 14:30–15:15', 'Every open issue has a next check time'] },
      no: { title: 'Working the list', items: ['Calls each truck top to bottom, every hour', 'A late ETA sits halfway down unnoticed', 'Tomorrow\'s loads planned at 17:30 in a rush', 'Open issues kept in memory'] }
    } },
    `The same 20 trucks feel calm when trouble rises to the top and planning time is protected.`
  ],
  practiceTitle: 'Hand off a truck',
  practice: [
    { exercise: { type: 'multi', prompt: 'T-612 moves to another dispatcher. What must go with it? Select all that apply.', options: [
      { text: 'The board line: status, next appointment, hours left', correct: true, why: 'The new dispatcher needs the current picture.' },
      { text: 'Home time promised for Friday', correct: true, why: 'Promises to the driver must be handed over.' },
      { text: 'Open issue: trailer light out, shop booked 07:00', correct: true, why: 'Open issues with their next step travel with the truck.' },
      { text: 'Your opinion of the driver\'s attitude', correct: false, why: 'Opinions aren\'t facts the next dispatcher can act on.' },
      { text: 'Last month\'s fuel receipts', correct: false, why: 'Old records don\'t help run the truck today.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'During your planning block a driver calls about a routine pay question. What do you do?', o: ['Note it and call back after the block', 'Stop planning and sort it out right now', 'Tell the driver to email payroll instead', 'Hand the driver to customer service'], a: 0, e: 'Planning blocks take only urgent calls. A routine question waits for a call back.' },
    { t: 'mc', q: 'Which board column shows whether a truck\'s next load is possible?', o: ['Hours left, for the day and the week', 'The truck\'s model year and engine type', 'The driver\'s hire date with the company', 'The last fuel stop and its price'], a: 0, e: 'Hours left tell you whether the driver can legally run the next load.' }
  ]
});

/* ---------- Operations Expert ---------- */
deepen('opsexpert.m1.l1', {
  minutes: 17,
  body: [
    { h: 'Worked case: the parked truck' },
    { dialog: [
      ['Owner', 'T-150 ran only 6,000 miles this month, not 8,000. Fuel was lower too. Why does it look worse?'],
      ['Ops manager', 'Fixed costs are $4,800 whether it runs or not. At 8,000 miles that\'s $0.60 a mile; at 6,000 it\'s $0.80.'],
      ['Owner', 'And the variable part?'],
      ['Ops manager', 'About $1.40 a mile either way. So cost per mile went from $2.00 to $2.20. The fix is getting the truck seated and moving, not cutting fuel.']
    ] },
    `Fixed cost per mile rises when miles fall. That is why idle trucks are expensive even when they burn no fuel.`
  ],
  practiceTitle: 'Fewer miles',
  practice: [
    { exercise: { type: 'choose', prompt: 'Fixed costs $4,800 a month, variable $1.40 a mile. The truck runs 6,000 miles. What is the cost per mile?', options: [
      { text: '$2.20', correct: true, why: '$4,800 ÷ 6,000 = $0.80, plus $1.40 = $2.20.' },
      { text: '$2.00', correct: false, why: 'That is the cost at 8,000 miles, not 6,000.' },
      { text: '$1.40', correct: false, why: 'That leaves out the fixed costs.' },
      { text: '$2.60', correct: false, why: 'Fixed per mile is $0.80, not $1.20.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Which of these is a variable cost?', o: ['Tires', 'Insurance', 'Permits', 'Truck payment'], a: 0, e: 'Tires wear with miles. Insurance, permits and payments stay the same whether the truck runs or not.' },
    { t: 'scenario', q: 'Your cost per mile is well above the ATRI industry average. What do you price on?', o: ['Your own costs, and look into why they are high', 'The ATRI average, so you match the market', 'The rate the last customer paid on the lane', 'The variable cost alone, to win more loads'], a: 0, e: 'ATRI is a sanity check. Price on your own costs, and investigate the gap.' }
  ]
});

deepen('opsexpert.m1.l2', {
  minutes: 16,
  body: [
    { h: 'Worked case: the FSC question' },
    { dialog: [
      ['Customer', 'Why did your fuel surcharge go up this week?'],
      ['Pricing analyst', 'It follows the EIA weekly on-highway diesel price. Our contract base is $1.20 a gallon at 6.5 MPG.'],
      ['Customer', 'And this week\'s number?'],
      ['Pricing analyst', 'EIA was $3.80. So ($3.80 − $1.20) ÷ 6.5 = $0.40 a mile. On your 900-mile lane that\'s $360 a load, up from $342 last week.']
    ] },
    `The surcharge moves with a public index and terms both sides agreed, so the customer can check the maths.`
  ],
  practiceTitle: 'Work the surcharge',
  practice: [
    { exercise: { type: 'choose', prompt: 'Contract: base $1.20/gal, 6.5 MPG. EIA weekly diesel: $3.80. Lane: 900 miles. What is the FSC for one load?', options: [
      { text: '$360', correct: true, why: '($3.80 − $1.20) ÷ 6.5 = $0.40 a mile × 900 = $360.' },
      { text: '$526', correct: false, why: 'That uses $3.80 without subtracting the $1.20 base.' },
      { text: '$0.40', correct: false, why: 'That is the per-mile surcharge, not the load total.' },
      { text: '$2,340', correct: false, why: 'That multiplies the price difference by miles without dividing by MPG.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'A lane is priced on 600 loaded miles but the truck runs 150 empty to reload. Which miles go in the lane cost?', o: ['750: loaded plus expected empty', '600: just the loaded miles here', '450: loaded minus the empty', '150: just the empty miles'], a: 0, e: 'Lane price covers loaded miles, the empty miles that come with the lane, and a margin.' },
    { t: 'scenario', q: 'The market rises sharply mid-year and your contract lanes now pay below spot. What is the trade-off you accepted?', o: ['Contract rates are locked in when the market rises', 'Spot rates were always going to fall later on', 'Contract freight carries no risk at any time', 'Fuel surcharges stop applying in a rising market'], a: 0, e: 'Contracts give predictable volume but lock in rates if the market rises.' }
  ]
});

deepen('opsexpert.m2.l1', {
  minutes: 16,
  body: [
    { h: 'Worked case: planning for Roadcheck week' },
    { dialog: [
      ['Planner', 'CVSA Roadcheck is the week of May 12. Last year our brokered lanes cost about 15% more that week.'],
      ['Ops manager', 'What do we know about our own trucks?'],
      ['Planner', 'Maintenance can finish all PMs due in May by the 9th. Two drivers have time off that week; we agreed it in March.'],
      ['Ops manager', 'Good. Line up two partner carriers for overflow now, and tell the key customers which loads get priority if we run short.']
    ] },
    `Known event, last year's numbers as the starting point, PMs before the peak, time off agreed early, overflow lined up, priorities agreed.`
  ],
  practiceTitle: 'Which event?',
  practice: [
    { exercise: { type: 'classify', prompt: 'What usually drives this capacity effect?', categories: ['Seasonal demand', 'Inspection blitz', 'Weather'], items: [
      { text: 'Reefer demand moves through growing regions', answer: 'Seasonal demand', why: 'Produce seasons shift through the year.' },
      { text: 'Many drivers stay off the road in May for a few days', answer: 'Inspection blitz', why: 'CVSA International Roadcheck tightens capacity.' },
      { text: 'Highways close and relief freight appears suddenly', answer: 'Weather', why: 'Hurricanes and winter storms do this.' },
      { text: 'Dry van volumes climb from late summer to the holidays', answer: 'Seasonal demand', why: 'That is the retail peak.' },
      { text: 'Rates spike after a hurricane makes landfall', answer: 'Weather', why: 'Storms cause sudden rate spikes.' },
      { text: 'Brokers see fewer trucks posted during the check week', answer: 'Inspection blitz', why: 'Drivers avoid the road during the blitz.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Before a peak, what should you agree with customers if capacity runs short?', o: ['Which of their loads have priority', 'A promise that each load will be covered', 'A rate cut in return for their patience', 'That they book their loads on the spot market'], a: 0, e: 'Agree priorities before the peak, so hard choices aren\'t made in the moment.' },
    { t: 'scenario', q: 'The ELD provider goes down for the whole fleet at 07:00. What should already exist?', o: ['Paper backup steps and named authority', 'A plan to stop the trucks until it returns', 'A vendor promise that it won\'t fail', 'Nothing: outages are too rare to plan for'], a: 0, e: 'Disruption plans include system outages: paper backup procedures and who has authority.' }
  ]
});

deepen('opsexpert.m3.l1', {
  minutes: 15,
  body: [
    { h: 'Worked case: reading a KPI page' },
    { dialog: [
      ['CEO', 'Operating ratio was 97% this quarter. Is that bad?'],
      ['Ops director', 'Revenue was $1.8 million and operating expenses $1.746 million. We kept 3 cents of each dollar. Last year it was 93%.'],
      ['CEO', 'What moved?'],
      ['Ops director', 'Empty miles rose from 12% to 17% after we lost a backhaul customer. Owner: the sales lead, to replace that lane by the end of next quarter. Target: back to 13%.']
    ] },
    `One KPI shows the problem, another shows the cause, and the action has an owner and a target.`
  ],
  practiceTitle: 'Read the numbers',
  practice: [
    { exercise: { type: 'choose', prompt: 'Operating revenue $1,800,000; operating expenses $1,746,000. What is the operating ratio, and what is left of each revenue dollar?', options: [
      { text: '97%, leaving 3 cents of operating profit per dollar', correct: true, why: '$1,746,000 ÷ $1,800,000 = 0.97.' },
      { text: '3%, leaving 97 cents per dollar', correct: false, why: 'The ratio is expenses over revenue, not profit over revenue.' },
      { text: '103%, a loss of 3 cents per dollar', correct: false, why: 'That would need expenses above revenue.' },
      { text: '97%, leaving 97 cents per dollar', correct: false, why: '97 cents goes to costs; 3 cents is left.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Which KPI best shows network efficiency?', o: ['Empty mile percentage', 'Driver turnover rate', 'Revenue per customer', 'Number of trucks owned'], a: 0, e: 'Empty miles earn nothing. Their share shows how well the network fits together.' },
    { t: 'scenario', q: 'Downtime per truck doubled this quarter. Who else should see that KPI?', o: ['Maintenance', 'Each customer', 'The fuel supplier', 'Recruiting alone'], a: 0, e: 'Share maintenance-related KPIs like downtime and breakdowns with maintenance.' }
  ]
});

deepen('opsexpert.m3.l2', {
  minutes: 14,
  body: [
    { h: 'Side by side: one truck, three systems' },
    { compare: {
      yes: { title: 'Systems that agree', items: ['Unit T-127 in TMS, ELD and maintenance', 'Maintenance marks T-127 "in shop, ETR Thu 14:00"; planning sees it', 'Geofence records arrival 09:42 at the shipper', 'Load closed with POD and detention entered before the invoice'] },
      no: { title: 'Systems that don\'t', items: ['T-127 in TMS, 1127 in maintenance, Unit 27 in the ELD', 'Planning books T-127 for Thursday while it\'s in the shop', 'Stop time typed from memory a day later', 'Detention added after the invoice was sent'] }
    } },
    `Most data problems are small and boring. Each one becomes a wrong decision somewhere else.`
  ],
  practiceTitle: 'Which system owns it?',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which system usually holds this?', categories: ['TMS', 'ELD and telematics', 'Maintenance system'], items: [
      { text: 'Rates and invoices', answer: 'TMS', why: 'The TMS handles loads, rates and billing.' },
      { text: 'Hours of Service records', answer: 'ELD and telematics', why: 'The ELD records hours.' },
      { text: 'PM schedules and work orders', answer: 'Maintenance system', why: 'Maintenance software tracks PMs and repairs.' },
      { text: 'Live truck location and engine events', answer: 'ELD and telematics', why: 'Telematics reports location and engine data.' },
      { text: 'Customer stops and documents', answer: 'TMS', why: 'Stops and documents belong to the load.' },
      { text: 'Repair costs per unit', answer: 'Maintenance system', why: 'Costs come from work orders.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A third of loads have no stop times, so detention can\'t be billed. What is the best fix?', o: ['Capture stop times automatically with geofences', 'Ask billing to estimate the times from memory', 'Stop charging detention to save the trouble', 'Have drivers write the times on fuel receipts'], a: 0, e: 'Automatic stop times support detention and on-time KPIs. Then fix the process that caused the gaps.' },
    { t: 'mc', q: 'Who should own data quality for each system?', o: ['A named owner who checks exceptions weekly', 'Whoever happens to notice a problem first', 'The software vendor that sells the system', 'Nobody: small errors cancel out over time'], a: 0, e: 'Set owners for data, check exceptions weekly and fix the process that created the error.' }
  ]
});

deepen('opsexpert.m5.l2', {
  minutes: 16,
  body: [
    { h: 'Worked case: buy trailers or free them?' },
    { dialog: [
      ['Sales lead', 'We keep turning down drop loads. We need 40 more trailers.'],
      ['Ops manager', 'The dwell report shows 52 of our trailers have sat at customers more than 7 days. Most are empty.'],
      ['Sales lead', 'Those customers are important.'],
      ['Ops manager', 'They are. I\'ll ask them to release the empties this week and agree trailer detention terms for long stays. If we still need trailers in a month, I\'ll take the numbers to finance.']
    ] },
    `Before asking finance to buy equipment, check whether the equipment you have is stuck somewhere.`
  ],
  practiceTitle: 'Work the ratio',
  practice: [
    { exercise: { type: 'choose', prompt: 'A fleet has 120 tractors and 300 trailers. What is the trailer-to-tractor ratio?', options: [
      { text: '2.5 to 1', correct: true, why: '300 ÷ 120 = 2.5 trailers per tractor.' },
      { text: '0.4 to 1', correct: false, why: 'That divides tractors by trailers.' },
      { text: '3.0 to 1', correct: false, why: '300 ÷ 100 would be 3.0; there are 120 tractors.' },
      { text: '180 to 1', correct: false, why: 'That subtracts instead of dividing.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Who decides whether the fleet buys or leases new equipment?', o: ['Executives and finance', 'The operations lead alone', 'The maintenance technicians', 'The dispatcher with the most trucks'], a: 0, e: 'Operations gives utilization data and ratio recommendations; buying or leasing is an executive and finance decision.' },
    { t: 'scenario', q: 'Half the fleet was bought in the same year and will age out together. What does the lesson recommend?', o: ['Plan replacement in cycles over several years', 'Replace the whole half together in one year', 'Keep each unit running until it breaks down', 'Sell half now to raise cash for new trucks'], a: 0, e: 'Cycle replacement so the fleet doesn\'t age all at once, with maintenance, finance and drivers involved.' }
  ]
});

deepen('opsexpert.m5.l5', {
  minutes: 15,
  body: [
    { h: 'Side by side: two fuel programs' },
    { compare: {
      yes: { title: 'Coaching with data', items: ['MPG compared within similar lanes, loads and terrain', 'Monthly review with targets', 'Idle time shown per truck, with heaters on the worst units', 'Bonus for improvement that never rewards unsafe driving'] },
      no: { title: 'Ranking with blame', items: ['One MPG league table for every driver', 'Mountain drivers always at the bottom', 'Idle time scolded but no heaters offered', 'Bonus for top MPG; drivers start coasting downhill'] }
    } },
    `Both programs measure MPG. Only one compares like with like and keeps safety first.`
  ],
  practiceTitle: 'Pick the lever',
  practice: [
    { exercise: { type: 'classify', prompt: 'What kind of fuel lever is this?', categories: ['Equipment and maintenance', 'Driving and idling', 'Planning and buying'], items: [
      { text: 'Trailer skirts and gap reducers', answer: 'Equipment and maintenance', why: 'Aerodynamic parts are equipment.' },
      { text: 'Correct tire pressure and alignment', answer: 'Equipment and maintenance', why: 'They cut rolling resistance through maintenance.' },
      { text: 'Steady, lower highway speed', answer: 'Driving and idling', why: 'Fuel use rises quickly at higher speeds.' },
      { text: 'Engine off during long waits', answer: 'Driving and idling', why: 'Idling burns fuel without moving.' },
      { text: 'Fewer empty miles in the network', answer: 'Planning and buying', why: 'Less fuel per loaded mile.' },
      { text: 'Fueling at network discount stops', answer: 'Planning and buying', why: 'Fuel purchasing lowers the price paid.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Who usually decides speed governor settings?', o: ['Safety and executives', 'Each driver for their own truck', 'The fuel card company', 'The dispatcher on shift'], a: 0, e: 'Operations leads fuel targets; speed governor settings are escalated to safety and executives.' },
    { t: 'scenario', q: 'Fuel heaters cost $1,800 each and cut idling on the worst winter units. How do you judge them?', o: ['Compare the fuel saved in a season with the cost', 'Fit them across the fleet without measuring', 'Reject them: drivers should wear warmer clothes', 'Buy them just for drivers who complain the most'], a: 0, e: 'In the lesson\'s fleet the heaters saved more than they cost in one season. Measure savings against cost.' }
  ]
});

/* ---------- Dispatch Expert ---------- */
deepen('dspexpert.m1.l1', {
  minutes: 16,
  body: [
    { h: 'Worked case: a board that is always behind' },
    { dialog: [
      ['Dispatch lead', 'Kai\'s board is behind every afternoon. Same truck count as Rosa\'s.'],
      ['Dispatcher (Kai)', 'Mine are local runs with four stops each. Rosa\'s are one-stop long haul.'],
      ['Dispatch lead', 'Then truck count is the wrong measure. Messages per truck last week: Kai 31, Rosa 9.'],
      ['Dispatcher (Kai)', 'Can we move three of my trucks to Rosa and give me two of hers?'],
      ['Dispatch lead', 'Yes, and we\'ll check exceptions per day in two weeks. Rosa is your named backup too.']
    ] },
    `Board size came from the work, not the truck count. The change will be checked against data, and the board has a named backup.`
  ],
  practiceTitle: 'Model trade-offs',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which board model has this trade-off?', categories: ['Driver manager', 'Planner and driver manager', 'Customer or lane desks'], items: [
      { text: 'Strong driver relationships, but gaps when the dispatcher is out', answer: 'Driver manager', why: 'One person owns the drivers end to end.' },
      { text: 'Specialist planning, but handoffs between two roles', answer: 'Planner and driver manager', why: 'Planners book; driver managers run the trip.' },
      { text: 'Deep customer knowledge, but drivers deal with many dispatchers', answer: 'Customer or lane desks', why: 'Dispatchers own customers or lanes.' },
      { text: 'Uneven workload across dispatchers', answer: 'Driver manager', why: 'Groups of drivers can need very different amounts of work.' },
      { text: 'Information lost when a load passes from planner to manager', answer: 'Planner and driver manager', why: 'Handoffs are its weak point.' },
      { text: 'One customer\'s rules known by heart', answer: 'Customer or lane desks', why: 'Desks build that customer knowledge.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A dispatcher is off sick tomorrow. When should their board be covered?', o: ['Before the day starts, split or given to the backup', 'When the first driver calls in asking for help with a load', 'At lunch, once the morning loads are moving', 'When a load is actually at risk tomorrow'], a: 0, e: 'Absences are planned: the board is split or covered before the day starts.' },
    { t: 'mc', q: 'Who should you ask before changing the board model?', o: ['Dispatchers and drivers', 'Customers only', 'The TMS vendor', 'Nobody: just change it'], a: 0, e: 'Dispatchers and drivers know where the current model hurts. Ask both, then change it.' }
  ]
});

deepen('dspexpert.m2.l2', {
  minutes: 16,
  body: [
    { h: 'Worked case: the TMS goes down at 06:40' },
    { dialog: [
      ['Floor lead', 'TMS is down. I\'m in charge of the floor today. Everyone switch to the printed board from 18:00 last night.'],
      ['Dispatcher', 'I\'ve got the paper log. Driver calls go in with the time, truck and what was agreed.'],
      ['Floor lead', 'Priority: drivers and trucks first, then reefers and hard appointments, then key customers. Customer updates every three hours; management at 10:00 and 15:00.'],
      ['Dispatcher', 'And today\'s non-urgent rebooks?'],
      ['Floor lead', 'Stopped until systems are back. When the TMS returns, we enter everything from the paper log.']
    ] },
    `One person in charge, a tested fallback, an agreed priority rule, a set update rhythm and a decision about what to stop.`
  ],
  practiceTitle: 'Set up the floor',
  practice: [
    { exercise: { type: 'multi', prompt: 'A storm day is forecast. Which steps belong in the morning setup? Select all that apply.', options: [
      { text: 'Name one person in charge of the floor', correct: true, why: 'One owner prevents forty separate decisions.' },
      { text: 'Build one disruption board of affected trucks and loads', correct: true, why: 'Everyone works from the same picture.' },
      { text: 'Tell customers early that trucks may stop', correct: true, why: 'Early notice keeps options open.' },
      { text: 'Push drivers to keep every appointment', correct: false, why: 'Drivers decide to stop in hazardous conditions; never push a schedule.' },
      { text: 'Let each dispatcher set their own priorities', correct: false, why: 'The floor needs one agreed priority rule.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Who decides whether a truck stops in hazardous weather?', o: ['The driver', 'The customer', 'The broker', 'The floor lead'], a: 0, e: 'Drivers decide to stop in hazardous conditions. The floor plans around it.' },
    { t: 'scenario', q: 'The disruption is over. What should happen before everyone goes home tomorrow?', o: ['A short review of what worked and what to change', 'Nothing: disruption days are one-offs', 'A list of who made the most mistakes', 'A new plan written from scratch by one person'], a: 0, e: 'Run a short review, change the plan, and thank the team.' }
  ]
});

deepen('dspexpert.m3.l2', {
  minutes: 15,
  body: [
    { h: 'Side by side: a standard that lives and one that doesn\'t' },
    { compare: {
      yes: { title: 'Kept current', items: ['"Customer delay update" template, dated March, owner: dispatch lead', 'Reviewed after a missed appointment in June; one line added', 'Dispatchers asked each quarter what is out of date', 'New hires use it from their first board'] },
      no: { title: 'Left to rot', items: ['Template from three years ago, no date or owner', 'Still names a customer the company lost', 'Dispatchers quietly use their own versions', 'New hires learn whichever version their mentor uses'] }
    } },
    `A standard is only useful while it matches the work. A date, an owner and reviews keep it that way.`
  ],
  practiceTitle: 'What to standardize',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which kind of standard is this?', categories: ['Template', 'Checklist', 'Board rule'], items: [
      { text: 'Customer delay update with fixed parts', answer: 'Template', why: 'A reusable message format.' },
      { text: 'Steps for vetting a new broker', answer: 'Checklist', why: 'A list of steps to complete.' },
      { text: 'Red means ETA past appointment', answer: 'Board rule', why: 'It defines what counts as an exception on the board.' },
      { text: 'End-of-shift steps', answer: 'Checklist', why: 'A set of steps done every shift.' },
      { text: 'Shift handover note format', answer: 'Template', why: 'A standard layout for the handover.' },
      { text: 'Which columns the board shows', answer: 'Board rule', why: 'It sets the board layout.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A new dispatcher is still missing check calls after the planned four weeks of mentoring. What do you do?', o: ['Keep them at this step until the work shows they\'re ready', 'Move them on anyway, since the four planned weeks have passed', 'Remove them from dispatch after the first miss', 'Give them a bigger board so they learn faster'], a: 0, e: 'Move to the next step when the work shows it is ready, not on a fixed date.' },
    { t: 'mc', q: 'Who usually knows first that a standard is out of date?', o: ['The dispatchers using it', 'The customers on the lane', 'The TMS software vendor', 'The finance team'], a: 0, e: 'Ask dispatchers what is out of date; they will know.' }
  ]
});
