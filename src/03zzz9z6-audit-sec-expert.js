/* ===========================================================================
   AUDIT: SECURITY EXPERT (December 2026 accuracy, clarity and depth pass)
   Runs after the lesson depth module and the audit helpers.
   - Depth: every Security Expert lesson not already deepened gets a "why it
     matters" section, a plain explanation of the core idea, a worked example
     (numbers, a dialog or a weak-versus-strong comparison), a common
     confusion cleared up, two or three new exercises and two new checks.
   - Repairs: short explanations rewritten, multi-selects given real wrong
     options, two-way sorts given a third category.
   - Fixes: two knowledge checks reworded (an option that was also true, and
     two near-identical wrong options); positions kept.
   Companies, people, units, amounts and domains are invented for training.
   Real laws and standards cited: 18 U.S.C. 659, the FCRA, Illinois BIPA,
   New York Civil Rights Law 52-c, NIST CSF 2.0, TAPA FSR/TSR 2023, CTPAT.
   =========================================================================== */

/* ---------- M1 L1 Assessing Security Risk ---------- */
deepen2('secexpert.m1.l1', {
  minutes: 23,
  body: [
    { h: 'What a bad rating costs' },
    `A rating that is wrong in either direction costs money. **Too low**: a $1.2 million load gets the same check calls and parking as a load of paper towels, and thieves who follow loads from the shipper have an easy night. **Too high**: if every load gets team drivers and secure-lot parking, the cost lands on every rate quote, sales starts booking around the protocol, and the loads that really need it slip through with the rest. A good rating spends the effort where the risk is.`,
    { h: 'Turning the matrix into numbers' },
    `Many fleets score each scale from 1 to 3 and multiply. The bands below match the matrix above. Your company sets the exact bands; the point is that two people rating the same load should land on the same answer.`,
    { table: { head: ['Score', 'Likelihood means…', 'Impact means…'], rows: [
      ['1', 'No thefts on this lane or at this site in your records or industry reports for a year', 'Under the company\'s high-value threshold, easy to replace, no penalties'],
      ['2', 'Some thefts reported in the region, or attempts against you', 'Above the threshold, or a customer penalty or late-delivery cost'],
      ['3', 'Repeated thefts on this lane or site, or a commodity thieves are targeting now', 'Far above the threshold, a key customer at stake, or danger to people']
    ] } },
    `**Likelihood × impact**: 1–2 = Low, 3–4 = Medium, 6 = High, 9 = Critical. A load scoring 3 on likelihood and 2 on impact is 6, High.`,
    { h: 'Worked example: three Friday loads' },
    `Company high-value threshold: $100,000. All three loads leave the same terminal on Friday afternoon.`,
    { table: { head: ['Load', 'Likelihood', 'Impact', 'Score and rating', 'Controls'], rows: [
      ['Frozen chicken, $90,000, dropped at an unfenced customer yard for the weekend', '3: food is heavily targeted; two days unattended', '2: under the threshold, but the customer charges for a missed delivery', '6, High', 'Keep it at a fenced lot until Monday, kingpin lock, trailer tracking'],
      ['Copper wire, $180,000, team drivers, terminal to terminal', '2: metals are targeted, but no unattended stop', '3: well above the threshold', '6, High', 'High-value protocol, alerts to the overnight desk'],
      ['Office paper, $25,000, delivered Friday evening', '1: low resale, no sitting time', '1: under the threshold', '1, Low', 'Standard procedures: verification, seals, normal check calls']
    ] } },
    `The chicken is worth half as much as the copper and still rates High: the weekend at an open yard drives up the likelihood. That's the reason to score both scales, not value alone.`,
    { h: 'Changing the risk, not just rating it' },
    `A rating is not fixed. When a load rates Critical, ask what would lower it before adding expensive controls. Here sales and security talk about a booking.`,
    { dialog: [
      ['Sales', 'Customer wants us to pick up 22 pallets of laptops Friday at 18:00 and deliver Monday 08:00.'],
      ['Security', 'Value?'],
      ['Sales', 'About $900,000.'],
      ['Security', 'Picked up Friday night and sitting two days, that\'s a 3 on likelihood and a 3 on impact: Critical. Can they ship Monday morning instead?'],
      ['Sales', 'They might, if we keep the Monday 08:00 delivery.'],
      ['Security', 'A team pickup at 01:00 Monday runs straight through and makes 08:00. No weekend sitting time: likelihood drops to 2, score 6, High. I\'ll write that plan up and the customer confirms it in writing.']
    ] },
    `Changing the pickup day removed the biggest risk for free. Controls are the second tool; changing timing, parking or who knows about the load is often cheaper.`,
    { callout: { kind: 'warning', title: 'Common confusion: high value is not the same as high risk', text: 'Value drives impact, not likelihood. $500,000 of industrial pumps that are hard to resell can rate lower than $60,000 of energy drinks dropped at an open yard on a holiday weekend. And Low risk never means no controls: standard verification, seals and check calls still apply to every load.' } }
  ],
  practice: [
    { h: 'Score the loads' },
    { exercise: { type: 'extract', sourceLabel: 'Rating scale and three loads', source: 'Scale: likelihood 1–3 × impact 1–3. Score 1–2 Low, 3–4 Medium, 6 High, 9 Critical. Load A: likelihood 3, impact 2. Load B: likelihood 1, impact 3. Load C: likelihood 3, impact 3.', fields: [
      { label: 'Load A score', accept: ['6'] },
      { label: 'Load A rating', accept: ['High', 'high'] },
      { label: 'Load B rating', accept: ['Medium', 'medium'] },
      { label: 'Load C rating', accept: ['Critical', 'critical'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Load A: 3 × 2 = 6, High. Load B: 1 × 3 = 3, Medium (high impact, but unlikely). Load C: 3 × 3 = 9, Critical.' }] },
    { h: 'Lower the rating' },
    { exercise: { type: 'multi', prompt: 'A $300,000 load of computer parts rates Critical. Which changes would lower its risk rating? Select all that apply.', options: [
      { text: 'Move the pickup from Friday 18:00 to Tuesday 08:00', correct: true, why: 'Less sitting time over a weekend lowers the chance thieves get an unattended trailer.' },
      { text: 'Park overnight in a fenced, gated, camera-watched lot instead of a drop yard', correct: true, why: 'A secure location makes a theft much harder, which lowers the likelihood score.' },
      { text: 'Take the commodity and value off the shared dispatch board', correct: true, why: 'Fewer people knowing what the trailer holds means fewer chances for the details to leak.' },
      { text: 'Buy extra cargo insurance for this one load', correct: false, why: 'Insurance pays part of a loss afterwards; the load is just as attractive to thieves and the customer still loses freight.' },
      { text: 'Give it to a driver who is new to the lane so the route is less predictable', correct: false, why: 'An unproven driver on an unfamiliar lane is itself a risk factor in the table; unpredictability comes from planning, not inexperience.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Your scale multiplies likelihood (1–3) by impact (1–3), and 6 is High. Baby formula on a hot lane scores likelihood 3, impact 2. Which controls fit?', o: ['High controls: protocol, team or vetted drivers, tracker', 'Standard controls, because impact is just a 2', 'Critical controls: security approval, escort or decline', 'None extra, because formula is under the threshold'], a: 0, e: '3 × 2 = 6, which the scale rates High, so the load gets the High controls on top of the Medium ones. Standard controls ignore the likelihood, Critical controls are for a score of 9, and a value threshold alone misses that formula is heavily targeted.' },
    { t: 'scenario', q: 'Sales books $500,000 of industrial pumps that are hard to resell, weekday, terminal to terminal. A colleague rates it Critical because of the value. What is the better reading?', o: ['High impact but low likelihood: Medium', 'Critical, because any load over $250,000 is', 'Low, because pumps are never targeted by thieves', 'High, because the customer is a new account'], a: 0, e: 'Value sets impact (3), but hard-to-resell freight with no sitting time is unlikely to be targeted (1): 3 × 1 = 3, Medium. Rating on value alone over-protects it; "never targeted" is too strong, and a new customer account doesn\'t change the theft risk.' }
  ],
  takeaways: ['Write the scoring bands down so two people rate the same load the same way.', 'Changing timing, parking or who knows about a load can lower the risk before you add controls.'],
  tips: ['Rate loads at booking, while there is still time to change the pickup day or the parking plan.'],
  mistakes: ['Treating a Low rating as "no controls": standard verification and seals still apply.']
});
repairExercise('secexpert.m1.l1', 'Rate each situation.', {
  categories: ['Low', 'Medium', 'High'],
  why: {
    'Empty trailer parked': 'Nothing to steal inside, a fenced and gated site, and only a short wait: both scales score low.',
    'Loaded electronics trailer': 'Easy-to-resell freight, an open yard and a long holiday weekend: the likelihood and the impact are both high.',
    'Load of building insulation': 'Cheap, bulky freight that is hard to resell, moving in daylight with one stop: little reason for thieves to target it.',
    'Pharmaceutical load': 'Valuable, often-targeted freight with a driver who has never run the lane: both scales go up.'
  },
  addItems: [
    { text: 'Load of tires worth $60,000 parked one night at an approved secure lot', answer: 'Medium', why: 'Tires are a common theft target, but one night at a secure lot keeps the likelihood moderate.' },
    { text: 'Snack foods dropped for 6 hours on a weekday at a customer\'s fenced yard', answer: 'Medium', why: 'Food and beverage is often stolen, but a short drop at a fenced yard limits the chance.' }
  ]
});

/* ---------- M1 L2 High-Value Load Protocols ---------- */
deepen2('secexpert.m1.l2', {
  minutes: 22,
  body: [
    { h: 'Why a written trigger beats judgment' },
    `At 22:00, with a driver waiting at the dock and a customer on the phone, a dispatcher will pick the faster option. Thieves count on that. A written trigger takes the decision away: above the value, or on the commodity list, the protocol applies. If anyone wants to skip a step, a **named approver** says yes or no and the answer is recorded. That protects the dispatcher too: nobody gets blamed for a judgment call they should never have had to make.`,
    { h: 'A protocol in tiers' },
    `Most protocols add controls in steps as value rises. The values below are an example; your company and its cargo insurer set the real ones.`,
    { table: { head: ['Tier', 'Trigger (example)', 'Adds'], rows: [
      ['1', '$100,000–$249,999, or any listed commodity', 'Red-zone rule, approved parking only, trailer tracking with alerts, check calls every 2 hours'],
      ['2', '$250,000–$999,999', 'Plus: vetted or team drivers, high-security seal and door lock, covert tracker, alerts to the overnight desk with a 10-minute limit'],
      ['3', '$1,000,000 and up', 'Plus: security approves the plan before dispatch, no unattended trailer at any point, escort considered']
    ] } },
    { callout: { kind: 'info', title: 'Why track the trailer and the freight', text: 'Tracking the tractor alone is not enough. Thieves often drop the tractor and leave with the trailer, or move the freight into another trailer. That is why higher tiers add trailer tracking and a covert tracker hidden inside the load.' } },
    { h: 'The duress word in practice' },
    `A [[Duress code|duress word]] is a phrase agreed in advance that a driver says if someone is forcing them to talk normally on a check call. The desk must **not** react on the phone, because the people standing next to the driver are listening. It answers calmly and then follows the duress steps. Here a geofence alert fires on a Tier 2 load.`,
    { dialog: [
      ['Overnight desk', 'Unit 418, it\'s the desk. Your tracker shows a stop at mile 142, which wasn\'t planned. All OK?'],
      ['Driver', 'Yeah, all good. Checking a tire. Tell Marcy the coffee\'s cold.'],
      ['Overnight desk', 'Copy, thanks. Call me when you\'re rolling.'],
      ['Overnight desk (after hanging up)', '"Coffee\'s cold" is this month\'s duress phrase. Calling 911 now with the live location, then security on-call.']
    ] },
    `The desk sounded bored on purpose. Asking "are you in danger?" could have put the driver at risk. The call took under a minute, and police had the location within five.`,
    { callout: { kind: 'warning', title: 'Common confusion: "high value" protocols are not only about value', text: 'Commodities that thieves target often, such as electronics, pharmaceuticals, baby formula, alcohol and metals, can trigger the protocol below the value line. A load just under the threshold is not automatically low risk.' } }
  ],
  practice: [
    { h: 'Which tier applies?' },
    { exercise: { type: 'classify', prompt: 'Using the example tiers, which tier applies to each load?', categories: ['Tier 1', 'Tier 2', 'Tier 3'], items: [
      { text: '$180,000 of auto parts', answer: 'Tier 1', why: 'It falls between $100,000 and $249,999, so the first tier of extra controls applies.' },
      { text: '$90,000 of prescription drugs, a listed commodity', answer: 'Tier 1', why: 'Under the value line, but listed commodities trigger the protocol whatever their price.' },
      { text: '$420,000 of laptops', answer: 'Tier 2', why: 'Between $250,000 and $999,999, so vetted drivers, seals and the overnight desk are added.' },
      { text: '$700,000 of copper cathode', answer: 'Tier 2', why: 'Metals are often stolen, and the value puts it in the second tier.' },
      { text: '$1.6 million of graphics cards', answer: 'Tier 3', why: 'Over $1 million, so security approves the plan and the trailer is never left unattended.' },
      { text: '$1.1 million of pharmaceuticals', answer: 'Tier 3', why: 'Above $1 million: the top tier applies, with security approval before dispatch.' }
    ] } },
    { h: 'Answer the alert' },
    { exercise: { type: 'order', prompt: 'An unplanned-stop alert fires on a Tier 2 load. Put the desk\'s steps in order.', items: [
      'Open the alert and the load\'s protocol',
      'Call the driver within the time limit',
      'Listen for the duress word and confirm the reason for the stop',
      'If there is no answer or a duress word: call police with the location, then security on-call',
      'Log each step with its time in the case'
    ] } },
    { h: 'Need to know' },
    { exercise: { type: 'multi', prompt: 'Which of these leak high-value load details? Select all that apply.', options: [
      { text: 'Commodity and value shown on the all-company dispatch board', correct: true, why: 'Everyone with board access, including staff who never touch the load, can see what is worth stealing.' },
      { text: 'Load details texted to a group chat of 40 drivers', correct: true, why: 'A group chat spreads the details to people who don\'t need them and can be forwarded anywhere.' },
      { text: 'Rate confirmation forwarded to a personal email to print at home', correct: true, why: 'Personal email is outside company control, so the details can leak if that account is hacked.' },
      { text: 'Driver given the pickup number and delivery address at dispatch', correct: false, why: 'The driver needs these to do the job, so sharing them is exactly what need to know allows.' },
      { text: 'Overnight desk shown the value so it can set alert priority', correct: false, why: 'The desk needs the value to decide how fast to act, so this is a legitimate need.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A $95,000 load of prescription drugs is booked. Your protocol starts at $100,000 or any listed commodity, and drugs are listed. What applies?', o: ['Tier 1 controls, since the commodity is listed', 'Standard controls, since it is under $100,000', 'The dispatcher\'s call, as they know the load', 'Tier 3, since drug loads get the top tier'], a: 0, e: 'Listed commodities trigger the protocol whatever their value, so Tier 1 applies. Going by value alone misses the commodity list, leaving it to the dispatcher on shift is what the written trigger exists to avoid, and Tier 3 starts at $1 million.' },
    { t: 'scenario', q: 'On a check call, a driver says this month\'s duress phrase but sounds relaxed. What do you do?', o: ['Answer calmly, then follow the duress steps', 'Ask the driver straight out if they are in danger', 'Call back in 10 minutes to see if it happens again', 'Treat it as a slip, since the driver sounds fine'], a: 0, e: 'A duress phrase is said in a normal voice on purpose, because someone may be listening. Stay calm on the line, then call police and security. Asking directly can endanger the driver, and waiting or dismissing it loses the time police need.' }
  ],
  takeaways: ['Track the trailer and the freight, not only the tractor.', 'On a duress word, stay calm on the call, then act.'],
  tips: ['Change the duress phrase on a schedule and when anyone who knew it leaves.'],
  mistakes: ['Reacting on the phone to a duress word, which can put the driver in danger.']
});

/* ---------- M1 L3 Vetting (already deepened): repairs only ---------- */
repairExercise('secexpert.m1.l3', 'Sort each finding.', { why: {
  'Phone in the email': 'A valid company record with different contact details is the classic sign that someone is using that carrier\'s identity.',
  'Authority granted 5 weeks ago': 'New authority isn\'t proof of fraud, but there is no track record yet, so check more before trusting it.',
  'Ten-year carrier': 'Every check passed: details match the record and the insurer confirmed coverage, so normal booking goes ahead.',
  'Contact email changed': 'Identity hijacks often begin by changing the contact details on the FMCSA record, so verify through older known contacts.',
  'Lookalike domain': 'One swapped letter can fool a quick glance; compare it letter by letter with the domain on record before replying.'
} });
repairExercise('secexpert.m1.l3', 'A new carrier sends a PDF insurance certificate.', { why: {
  'Call the agent listed': 'A number you find yourself reaches the real agent, who can confirm the policy is active and covers this carrier.',
  'Check the PDF looks': 'A certificate PDF is easy to edit or copy, so a professional look proves nothing about the policy.',
  'Call the number printed': 'If the certificate is forged, the number printed on it may ring the fraudster, who will happily "confirm" it.',
  'Ask the carrier to confirm': 'The carrier confirming its own certificate is not an independent check; a fraudster would simply say yes.'
} });
repairExercise('secexpert.m1.l3', 'A new repair vendor will hold your loaded trailers overnight.', {
  why: {
    'The business is real': 'Look it up from sources you choose, not from the vendor\'s own message, to be sure it exists at that address.',
    'Secure parking': 'Your loaded trailers sit there overnight, so fences, lights and cameras protect your freight directly.',
    'How they release units': 'Releasing a unit to whoever knows the unit number is a common theft route; agree a named driver with ID or a release code.',
    'How many social media followers': 'Followers can be bought and say nothing about fences, release rules or insurance.'
  },
  addOptions: [
    { text: 'Whether they quote the lowest hourly rate in the area', correct: false, why: 'Price matters to purchasing, but a cheap rate says nothing about whether your loaded trailers are safe there.' },
    { text: 'Whether one of their managers knows someone at your company', correct: false, why: 'A personal connection isn\'t verification; impostors often claim one, and the checks still need doing.' }
  ]
});

/* ---------- M2 L1 Access Control and Insider Risk ---------- */
deepen2('secexpert.m2.l1', {
  minutes: 21,
  body: [
    { h: 'Why insiders matter' },
    `[[Insider risk]] is not only the rare dishonest employee. It also covers honest staff who make mistakes, and staff pressured or paid by outsiders for information such as which trailer holds the laptops and when it leaves. Many cargo thefts need some inside knowledge. Controls that limit and log access cut off that knowledge, and they protect honest staff: when the log shows exactly who did what, suspicion doesn't fall on everyone.`,
    { h: 'Worked example: a quarterly access review' },
    `The security lead exports the user list from the fuel card portal and compares it with HR's staff list.`,
    { table: { head: ['Login', 'Portal role', 'HR says', 'Action'], rows: [
      ['j.ortiz', 'Admin', 'Active, day dispatcher', 'Reduce to standard: dispatchers don\'t raise limits'],
      ['nightdesk', 'Standard', 'Shared login, no person', 'Replace with named logins for each night agent'],
      ['m.chen', 'Admin', 'Left 2 months ago', 'Disable today and check all activity since the leaving date'],
      ['a.patel', 'Admin', 'Active, fuel program manager', 'Keep; the role needs it. Record why'],
      ['vendor-support', 'Admin', 'Vendor contract ended in June', 'Disable and confirm with the vendor']
    ] } },
    `Five logins, four actions. The account of someone who left two months ago is the urgent one: disable it today, then look at what it did after the leaving date, because that is how the example case (the March leaver whose login unlocked cards in June) would have been caught.`,
    { h: 'Separation of duties, weak versus strong' },
    `A vendor's email asks accounts payable to change its bank details before Friday's payment. Compare two setups.`,
    { tabs: [
      { label: 'One person', body: [
        { dialog: [['Email (from the "vendor")', 'Please update our remittance account to the one below before Friday\'s payment.'], ['AP clerk', 'Updating it now so the payment isn\'t late.'], ['AP clerk (Friday)', 'Payment of $41,800 sent.']] },
        { ul: ['One person changed the bank details and released the payment.', 'Nobody checked with the real vendor; the money went to a fraudster.'] }
      ] },
      { label: 'Split duties', body: [
        { dialog: [['AP clerk', 'I\'ve had a bank change request. I\'m calling the vendor on the number in our file, not the one in the email.'], ['Vendor (real)', 'We haven\'t changed banks. That email isn\'t from us.'], ['AP supervisor (second approver)', 'Rejected and logged. I\'ll warn the team and report the email to IT.']] },
        { ul: ['A [[Callback verification|callback]] on the number on file, and a [[Dual approval|second approver]] for any bank change.', 'The fraud needs two people fooled, not one.'] }
      ] }
    ] },
    { callout: { kind: 'warning', title: 'Common confusion: "least privilege means we don\'t trust you"', text: 'Least privilege is about limiting damage, not doubting people. A login with fewer rights does less harm if its password is stolen, and it can\'t be blamed for changes it couldn\'t make. Small fleets that can\'t split every task can still add a check: a manager reviews a monthly report of new vendors, bank changes and payments to them.' } }
  ],
  practice: [
    { h: 'Joiner, mover or leaver?' },
    { exercise: { type: 'classify', prompt: 'Which access event is each?', categories: ['Joiner', 'Mover', 'Leaver'], items: [
      { text: 'Dispatcher moved to billing; still has fuel card admin rights', answer: 'Mover', why: 'A role change: the old access should have gone when the new job started.' },
      { text: 'New night agent asks for the camera footage library as well as the map', answer: 'Joiner', why: 'A new starter gets what the job needs; footage belongs to safety, so the request is declined.' },
      { text: 'Coordinator\'s last day is Friday; telematics, maintenance and fuel portals still active', answer: 'Leaver', why: 'All access must be removed on the last day, in every system, not only email.' },
      { text: 'Company phone and fuel card not yet returned after a resignation', answer: 'Leaver', why: 'Devices and cards are part of the leaver checklist, just like logins.' },
      { text: 'Safety analyst promoted to manager keeps the old access and gets approval rights too', answer: 'Mover', why: 'Old access piling up on a promotion is the typical mover gap.' },
      { text: 'Seasonal temp gets a named login with an end date set on day one', answer: 'Joiner', why: 'A good joiner setup: named, only what the job needs, and ending automatically.' }
    ] } },
    { h: 'Read the pattern' },
    { exercise: { type: 'choose', prompt: 'A monthly report shows one approver signed off all 46 invoices from one tire vendor, each between $4,800 and $4,990. The second-approval limit is $5,000. What do you do?', options: [
      { text: 'Review the invoices and vendor with finance, quietly, before concluding anything', correct: true, why: 'Invoices kept just under a limit can mean split billing to dodge a second approver; check the facts confidentially first.' },
      { text: 'Close it: every invoice was under the limit', correct: false, why: 'Staying under the limit every time is the pattern itself; the limit only works if someone watches for splitting.' },
      { text: 'Raise it with the approver in the next team meeting', correct: false, why: 'Accusing someone in public before the facts are in can harm an innocent person and tip off a guilty one.' },
      { text: 'Raise the limit to $10,000 so approvals go faster', correct: false, why: 'A higher limit removes the second check from even more spending and hides the pattern.' }
    ] } },
    { h: 'Set up a new starter' },
    { exercise: { type: 'multi', prompt: 'A new after-hours coordinator starts Monday. Which access fits the job? Select all that apply.', options: [
      { text: 'Telematics live map for the units the desk monitors', correct: true, why: 'Watching units overnight is the core of the job, so the map is needed.' },
      { text: 'Maintenance system to open work orders within a spending limit', correct: true, why: 'After-hours breakdowns need work orders, and the limit keeps large spends for a manager.' },
      { text: 'Read-only view of the on-call contact list', correct: true, why: 'The desk must reach on-call staff fast but has no reason to edit the list.' },
      { text: 'Fuel card admin to raise limits for drivers', correct: false, why: 'Raising limits belongs to a small named group; the coordinator can request it when a driver needs it.' },
      { text: 'The camera footage library for every terminal', correct: false, why: 'Footage belongs to safety and security; the desk asks them to save or review a clip.' },
      { text: 'The shared night login the last agent used', correct: false, why: 'Shared logins hide who did what and can\'t be removed for one person.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Your quarterly review finds the login of someone who left 2 months ago still active in the fuel card portal. Besides disabling it today, what else?', o: ['Check what that login did since they left', 'Reset the password and keep it for a new hire', 'Email the former employee to ask about it', 'Move the review to weekly from now on'], a: 0, e: 'Disable it, then check its activity after the leaving date: card unlocks or limit changes show whether it was misused. Reusing the account breaks individual logins, asking the leaver relies on their word, and weekly reviews don\'t answer what already happened.' },
    { t: 'scenario', q: 'Invoices from one vendor keep arriving at $4,950, just under the $5,000 second-approval limit, all approved by one person. What does this suggest?', o: ['Invoices may be split to dodge the second approver', 'A vendor that simply prices all its jobs consistently', 'An approver who works quickly and well with vendors', 'A limit set too high for this kind of vendor'], a: 0, e: 'Amounts kept just under a limit, always through one approver, are a classic sign of split invoices to avoid separation of duties. Consistent pricing or a quick approver are possible innocent reasons, which is why you review the facts before concluding, but the pattern needs a look.' }
  ],
  takeaways: ['Compare each system\'s user list with HR\'s staff list; act on leavers first.', 'Bank changes need a callback on the number on file and a second approver.'],
  tips: ['Look for amounts just under approval limits in monthly payment reports.'],
  mistakes: ['Keeping a shared login "for the night shift" because it is convenient.']
});

/* ---------- M2 L2 Working with Police, Insurers and Reporting Networks ---------- */
deepen2('secexpert.m2.l2', {
  minutes: 22,
  body: [
    { h: 'Why the first hour decides the outcome' },
    `A stolen trailer can be unloaded, or its tracker found and thrown away, within hours. Every hour before the VIN and plates are in police stolen-vehicle records is an hour the unit can move without being flagged. The insurer matters too: cargo policies usually require prompt notice, and late notice can give the insurer grounds to question the claim. Speed is not about looking serious; it's about recovery and getting paid.`,
    { h: 'The details pack' },
    `Keep a template so the desk can fill it in five minutes. Police ask for these in roughly this order.`,
    { tiles: [
      { icon: 'truck', title: 'Unit', text: 'Unit number, VIN, plate and state for the tractor and the trailer; make, color and markings.' },
      { icon: 'pin', title: 'Last position', text: 'Last GPS point, time and direction, and the tracker company\'s 24/7 line for police.' },
      { icon: 'file', title: 'Load', text: 'Commodity, value, BOL number and seal numbers.' },
      { icon: 'user', title: 'Driver', text: 'Name and phone, whether they are safe, and where they are now.' }
    ] },
    { h: 'Why the FBI may call' },
    `Under **18 U.S.C. § 659**, stealing goods from an interstate or foreign shipment, or knowingly receiving them, is a federal crime: up to 10 years in prison, or up to 3 years if the goods are worth under $1,000. That's why federal agents may join a large or organized case. State theft laws apply as well, and the **local police where the theft happened still take the first report**.`,
    { h: 'A good report call' },
    { dialog: [
      ['Desk', 'I\'m reporting a stolen loaded trailer. It\'s happening now and we have live tracking.'],
      ['Police dispatcher', 'Where was it taken from, and when?'],
      ['Desk', 'An unfenced lot by the interstate at mile marker 37, between 01:10 and 01:35. The driver is safe, inside the truck stop.'],
      ['Police dispatcher', 'Plate and VIN?'],
      ['Desk', 'Trailer plate 7 Alpha Kilo 4 4 2, VIN ending 1 8 3 3 7. White 53-foot van, our logo on both sides. Cargo: televisions, about $410,000. Seal number 0 4 4 1 9 2.'],
      ['Police dispatcher', 'Where is it now?'],
      ['Desk', 'Eastbound at 62 miles an hour, mile marker 51. Our tracker company can give your officers live pings; their 24/7 line is ready to read out. I\'m the single contact for this case.']
    ] },
    `Facts in order, a single contact, and live data handed over. The desk does not suggest how to recover the unit; that is the police's call.`,
    { callout: { kind: 'warning', title: 'Common confusion: "notify the insurer once we know more"', text: 'Notify within the policy\'s deadline with what you know, then update. A short first notice with the police report number is better than a full report three days late. And reporting networks such as CargoNet help others spot the load and the pattern, but they do not replace a police report.' } }
  ],
  practice: [
    { h: 'Build the details pack' },
    { exercise: { type: 'multi', prompt: 'Police ask for details of a stolen loaded trailer. What goes in the first call? Select all that apply.', options: [
      { text: 'VIN, plate and state of the tractor and trailer', correct: true, why: 'Police need these to enter the units in stolen-vehicle records so any officer can flag them.' },
      { text: 'Last GPS position, time and direction', correct: true, why: 'Live or recent location gives police a real chance of recovery while the trail is fresh.' },
      { text: 'Trailer description and seal numbers', correct: true, why: 'A description helps officers spot it; seal numbers show later whether the load was opened.' },
      { text: 'Your guess about which employee tipped off the thieves', correct: false, why: 'Speculation can harm an innocent person and the case; give facts and let investigators follow them.' },
      { text: 'The driver\'s full employment history', correct: false, why: 'Not needed for recovery; if police ask for it later, it goes through the incident owner.' }
    ] } },
    { h: 'The first hour' },
    { exercise: { type: 'order', prompt: 'A loaded trailer is confirmed stolen. Put the first-hour steps in order.', items: [
      'Confirm the driver is safe',
      'Call police with the VIN, plates and live location',
      'Ask for tracking history and camera footage to be saved',
      'Notify the insurer and record the claim number',
      'Alert reporting networks and the customer\'s agreed contact'
    ] } },
    { h: 'Who recovers it?' },
    { exercise: { type: 'choose', prompt: 'Tracking shows the stolen trailer behind a warehouse 20 miles away. The terminal manager wants to drive over with two mechanics and bring it back. You:', options: [
      { text: 'Give police the live location and let them lead the recovery', correct: true, why: 'Police can recover it safely and lawfully, and keep the scene as evidence.' },
      { text: 'Let them go, but tell them to stay in the truck and watch', correct: false, why: 'Staff near armed thieves are still at risk, and their presence can tip the thieves off to move the load.' },
      { text: 'Wait until morning so the recovery happens in daylight', correct: false, why: 'By morning the trailer may be unloaded or moved, and the tracker found.' },
      { text: 'Send the tow vendor to hook it up quietly', correct: false, why: 'It puts the vendor in danger and moves evidence before police have seen it.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Your cargo policy requires notice "as soon as practicable." A trailer was stolen at 02:00 Saturday, and claims wants to wait for Monday\'s full facts. Best move?', o: ['Notify now with what you know; update later', 'Wait until Monday, when the facts are complete', 'Notify only once police recover or close it', 'Let the shipper\'s insurer handle the claim'], a: 0, e: 'Give notice now with the known facts and the police report number, then send updates. Waiting until Monday or until the case closes risks breaking the notice condition, and the shipper\'s insurer doesn\'t replace your own policy\'s notice.' },
    { t: 'scenario', q: 'The FBI calls about your stolen trailer, which was moving from Georgia to Illinois. Why might they be involved?', o: ['Theft from an interstate shipment is a federal crime', 'The FBI takes over every theft above $100,000', 'Local police can\'t work cases that cross state lines', 'Your insurer asked them to run the investigation'], a: 0, e: '18 U.S.C. § 659 makes theft from an interstate shipment a federal crime, so federal agents may join. There is no automatic $100,000 takeover, local police still take the report and work the case, and insurers don\'t direct the FBI.' }
  ],
  takeaways: ['Keep a details pack template: unit, last position, load, driver.', 'Local police take the first report; federal agents may join under 18 U.S.C. § 659.'],
  tips: ['Store the tracker company\'s 24/7 police line in the details pack template.'],
  mistakes: ['Holding the insurer notice until "all the facts" are in.']
});
fixCheck('secexpert.m2.l2', 2, 'A load moving from Texas to Ohio', {
  t: 'scenario',
  q: 'A load of TVs was stolen and will probably be resold. Police have the report. Why also alert a reporting network such as CargoNet?',
  o: ['Others can watch for the load and spot patterns', 'It replaces the police report for the insurer', 'Networks send their own teams to get trailers back', 'It is a legal requirement within 24 hours'],
  a: 0,
  e: 'Reporting networks share theft alerts so carriers, shippers and police can watch for the load, and they collect pattern data across the industry. They don\'t replace the police report, they don\'t recover trailers themselves, and reporting to them is good practice, not a legal deadline.'
});

/* ---------- M2 L3 Post-Incident Review ---------- */
deepen2('secexpert.m2.l3', {
  minutes: 21,
  body: [
    { h: 'Why reviews fail' },
    `Most reviews fail in one of four ways: they hunt for someone to blame, so people stop talking; they rely on memory instead of records; their actions have no owner or date; or nobody checks months later that anything changed. The fix for all four is the same discipline: records, systems, owners, follow-up.`,
    { h: 'Worked example: the timeline from records' },
    `A trailer of TVs was stolen on a Thursday night. The review builds the timeline from records, not from what people remember.`,
    { table: { head: ['Time', 'Event', 'Record'], rows: [
      ['17:05', 'Pickup at the shipper, Tier 2 load', 'Shipper gate log, BOL'],
      ['17:20', 'Driver has 3 hours of driving time left', 'ELD'],
      ['19:40', 'Stop at an unlit lot, mile 118 (inside the red zone)', 'GPS'],
      ['21:02', 'Trailer door alert fires; goes to a shared inbox', 'Alert log'],
      ['21:30', 'Trailer separates from the tractor and moves', 'Trailer tracker'],
      ['06:10', 'Driver reports the trailer missing', 'Call log']
    ] } },
    `Read against the controls: the red-zone rule existed but the driver couldn't obey it with 3 hours left (nobody checked hours at booking); the door alert worked but nobody watched it; the trailer tracker worked and is how the trailer was later found. Two control gaps, one control that held.`,
    { h: 'Blame versus system' },
    { tabs: [
      { label: 'Blame', body: [
        { dialog: [['Manager', 'Why did you stop in the red zone? You know the rule.'], ['Driver', 'I was out of hours. I had to stop somewhere.'], ['Manager', 'Then you should have planned better. Written warning.']] },
        { ul: ['The real gap, a load given to a driver who couldn\'t run it legally, stays open.', 'Other drivers learn to hide stops instead of reporting them.'] }
      ] },
      { label: 'System', body: [
        { dialog: [['Reviewer', 'Walk us through the hours at pickup.'], ['Driver', 'Three hours left. The rule needs 200 miles with no stop, so I knew I\'d be short.'], ['Reviewer', 'So the booking put you in a spot where you couldn\'t follow the rule. Booking should check hours for high-value loads.']] },
        { ul: ['Finds a cause the company can change: a booking check on hours.', 'The driver keeps reporting honestly next time.'] }
      ] }
    ] },
    { ig: 'scale', icon: 'shield', title: 'How strong is the action?', stops: [
      { t: 'Remove the hazard', d: 'The risky step no longer happens', tone: 'success' },
      { t: 'System change', d: 'Booking or alert rules enforce it', tone: 'success' },
      { t: 'Procedure change', d: 'A written step with a time limit', tone: 'warning' },
      { t: 'Reminder or training', d: 'Relies on memory', tone: 'critical' }
    ], note: 'Prefer actions near the top. Training still matters, but on its own it rarely stops the next incident.' },
    { callout: { kind: 'warning', title: 'Common confusion: one root cause', text: 'Most incidents have several causes. Here: a booking with too few hours, an unwatched alert, and no approved lot on the route. Fix each cause the company controls. "Human error" is a finding to explain, not a cause to stop at.' } }
  ],
  practice: [
    { h: 'Run the review' },
    { exercise: { type: 'order', prompt: 'Put the review steps in order.', items: [
      'Collect records: GPS, ELD, alerts, calls, notes',
      'Build a timeline with times',
      'Mark which controls existed, worked or failed',
      'Ask why for each failure until you reach something the company can change',
      'Write actions with an owner and a due date',
      'Check at 30 and 90 days that the actions are done and work'
    ] } },
    { h: 'Strong, weak or not an action?' },
    { exercise: { type: 'classify', prompt: 'Sort each proposed action.', categories: ['Strong (system change)', 'Weak (reminder)', 'Not an action'], items: [
      { text: 'Booking system blocks high-value loads for drivers with under 5 hours of driving left', answer: 'Strong (system change)', why: 'The system enforces it at booking, so nobody has to remember the rule under pressure.' },
      { text: 'High-value alerts go to the overnight desk with a 10-minute limit', answer: 'Strong (system change)', why: 'The routing changes for good, and a named desk must act within a set time.' },
      { text: 'Email drivers about the red-zone rule again', answer: 'Weak (reminder)', why: 'The drivers already knew the rule; a reminder doesn\'t fix a booking that made it impossible.' },
      { text: 'Tell the night team to be more careful with alerts', answer: 'Weak (reminder)', why: '"Be careful" changes nothing about who gets the alert or how fast they must act.' },
      { text: 'The driver should have known better', answer: 'Not an action', why: 'This is blame, not a change; nobody can carry it out and nothing will be different.' },
      { text: 'Theft is up everywhere this year', answer: 'Not an action', why: 'True or not, it describes the world outside; it gives nobody anything to do.' }
    ] } },
    { h: 'Ask why once more' },
    { exercise: { type: 'choose', prompt: 'Finding: yard footage was overwritten before anyone saved it. Why? The desk didn\'t ask for it to be saved. Which next "why" answer reaches something the company can change?', options: [
      { text: 'The incident checklist had no footage step, and the desk had no authority to request a save', correct: true, why: 'A missing step and missing authority are both things the company can add to the checklist.' },
      { text: 'The night agent was tired at the end of the shift', correct: false, why: 'It may be true, but it is about one person; the next agent would face the same missing step.' },
      { text: 'The thieves struck on a busy night', correct: false, why: 'Outside your control; the controls must work on busy nights too.' },
      { text: 'Camera systems always overwrite old video', correct: false, why: 'True of every recorder, which is why the procedure must save footage in time; it isn\'t the gap.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A review action reads "Improve alert monitoring." What does it need before it can be tracked?', o: ['A specific change, an owner and a due date', 'A longer explanation of what went wrong', 'The names of the people on shift that night', 'Sign-off from the customer who lost freight'], a: 0, e: 'An action needs a specific change (for example, route alerts to the overnight desk with a 10-minute limit), an owner and a date, or nobody can do it or check it. A longer story, names for blame or the customer\'s sign-off don\'t make it actionable.' },
    { t: 'scenario', q: 'Ninety days after a review, 3 of 5 actions are marked done. What should the follow-up also check?', o: ['That the done actions actually work', 'That the report was filed with legal', 'Who was slowest to finish their action', 'That the incident cost was booked'], a: 0, e: 'Done is not the same as working: test that the new alert routing reaches the desk, that the booking check blocks a short-hours driver. Filing, ranking people and booking costs don\'t show the risk went down.' }
  ],
  takeaways: ['Build the timeline from records, then mark each control as worked or failed.', 'Prefer removing the hazard or changing the system over reminders.'],
  tips: ['Ask the people involved to walk you through the records; they explain gaps the records can\'t.'],
  mistakes: ['Closing an action as "done" without testing that it works.']
});

/* ---------- M3 L1 Procedures, Contacts and Drills (already deepened): repairs ---------- */
repairExercise('secexpert.m3.l1', 'Is each procedure step usable at 3 a.m.?', {
  categories: ['Usable', 'Needs rewriting', 'Belongs elsewhere'],
  why: {
    'Call the driver; if no answer': 'It says what to do, how long to wait and what comes next, so a night agent can follow it.',
    'Escalate as appropriate': 'It names neither who to escalate to nor when, so the agent has to guess at the worst moment.',
    'Contact Mike if anything': 'One named person with no backup and no clear trigger; if Mike is asleep or has left, the step fails.',
    'Save camera footage for the yard gate': 'It names the camera and the exact time window, so anyone can do it correctly.',
    'Use common sense about police': 'No trigger and no time limit: two agents would call police at very different times.'
  },
  addItems: [
    { text: 'Background: why cargo theft matters to the company', answer: 'Belongs elsewhere', why: 'Useful in training, but at 3 a.m. the agent needs actions, not background reading.' },
    { text: 'The company\'s values statement on safety', answer: 'Belongs elsewhere', why: 'It belongs in policy or onboarding; it tells the agent nothing to do in an incident.' }
  ]
});
repairExercise('secexpert.m3.l1', 'Which kind of exercise is each?', {
  categories: ['Tabletop', 'Live drill', 'Training (not an exercise)'],
  why: {
    'The team talks through': 'The team only discusses what it would do; nothing is done for real, which is what makes it a tabletop.',
    'At 02:00 the night agent calls': 'A real call to the real number tests whether the step works at night: a live drill.',
    'The team practices saving camera': 'Doing the actual task on the real system is a live drill of that step.',
    'A facilitator reads a cargo-fraud': 'A scenario read out in stages and discussed is the classic tabletop format.'
  },
  addItems: [
    { text: 'New agents watch a 20-minute video on the theft procedure', answer: 'Training (not an exercise)', why: 'It teaches the procedure but tests nothing; record it as training, then exercise it later.' },
    { text: 'A short quiz on the contact tree during onboarding', answer: 'Training (not an exercise)', why: 'A quiz checks knowledge, not whether the steps and numbers work in practice.' }
  ]
});

/* ---------- M3 L2 Security Metrics and Reporting ---------- */
deepen2('secexpert.m3.l2', {
  minutes: 20,
  body: [
    { h: 'Why a well-defined metric matters' },
    `A metric nobody has defined gets argued about instead of acted on. "Alert response" could mean the first look, the first call or the police call; each terminal will measure it differently and the numbers won't compare. Write down for each metric what is counted, where the data comes from, the target and who owns it.`,
    { table: { head: ['Metric', 'Counted as', 'Source', 'Target (example)'], rows: [
      ['Alert-to-call time', 'Median minutes from a high-value alert to the desk\'s first call', 'Alert log and call log', '10 minutes or less'],
      ['Yard check compliance', 'Checks done ÷ checks scheduled', 'Yard check log', '95% or more'],
      ['Protocol compliance', 'High-value loads with every step met ÷ all high-value loads', 'GPS and check-call audit', '100%'],
      ['Vetting completion', 'New carriers booked with a recorded vetting ÷ new carriers booked', 'Carrier file', '100%']
    ] } },
    `Activity counts are not measures. "Cameras bought" or "pages in the policy manual" count effort or spending, not whether controls run or losses fall. Leave them off the report.`,
    { h: 'Worked example: two ways to report a quarter' },
    { tabs: [
      { label: 'Weak report', body: [
        { dialog: [['Security lead', 'Good news: zero thefts this quarter.'], ['VP Operations', 'Great. So we can cut the overnight desk back to one person?'], ['Security lead', 'I suppose so.']] },
        { ul: ['Only a lagging number, with no trend and no controls.', 'Leadership draws the wrong conclusion and cuts a control that was working.'] }
      ] },
      { label: 'Strong report', body: [
        { dialog: [['Security lead', 'Zero thefts, and six stopped impersonation calls, up from two. Yard checks hit 96%. But alert-to-call time rose from 8 to 19 minutes since the desk lost one night agent.'], ['VP Operations', 'What do you need?'], ['Security lead', 'Restore the second agent: about $58,000 a year. Two high-value thefts at our average loss would be $360,000. I\'ll report the response time monthly.']] },
        { ul: ['Lagging and leading numbers, a trend, and attempts counted.', 'Ends with a decision, its cost and how success will be measured.'] }
      ] }
    ] },
    { callout: { kind: 'warning', title: 'Common confusion: more reported incidents is bad news', text: 'Not always. When you start rewarding reports, near misses and attempts that used to go unmentioned get logged, so the count rises while losses stay flat. Read incident counts next to losses and next to how easy reporting has become.' } }
  ],
  practice: [
    { h: 'Work out the leading indicators' },
    { exercise: { type: 'extract', sourceLabel: 'March, Terminal 2', source: 'Yard checks scheduled 60, done 51. High-value loads 20, all protocol steps met on 18. Alerts 40; median minutes from alert to first call 14. Target for alert-to-call: 10 minutes or less.', fields: [
      { label: 'Yard check compliance (%)', accept: ['85', '85%'] },
      { label: 'Protocol compliance (%)', accept: ['90', '90%'] },
      { label: 'Alert-to-call target met? (yes or no)', accept: ['no', 'No', 'NO'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Yard checks 51 ÷ 60 = 85%. Protocol 18 ÷ 20 = 90%. Median alert-to-call 14 minutes is above the 10-minute target, so no.' }] },
    { h: 'Put the right thing on the page' },
    { exercise: { type: 'choose', prompt: 'Alert-to-call time rose from 8 to 19 minutes after the night desk lost one agent. What goes on the monthly page?', options: [
      { text: 'The trend, the cause, and a recommendation with its cost and how you\'ll measure it', correct: true, why: 'Leadership can only fund what they can see; a recommendation turns a bad number into a decision.' },
      { text: 'The number alone, without comment', correct: false, why: 'A bare number invites the wrong reading and asks for no decision.' },
      { text: 'Nothing this month, since the number looks bad', correct: false, why: 'Hiding a weak control is how the quiet quarter ended in a theft.' },
      { text: 'A note that the night agents need to work faster', correct: false, why: 'The cause is staffing, not effort; blaming the agents misses the fix and stops them reporting.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Reported incidents rose from 9 to 15 after you began thanking staff who report near misses. Losses stayed flat. How do you read it?', o: ['More reporting, not necessarily more attacks', 'The program is failing and needs replacing', 'Staff are making up incidents for praise', 'Thieves have found a new way into the yard at night'], a: 0, e: 'Thanking reporters brings attempts and near misses into the log, so counts rise while losses stay flat. That is the reporting culture working. Nothing points to a failing program, invented reports or a new route into the yard; check the details, but don\'t panic.' },
    { t: 'scenario', q: 'Which of these is a well-defined leading metric?', o: ['Median alert-to-call minutes, from the alert log', 'How hard the night desk works on its alerts', 'Total cargo value stolen across the fleet', 'New cameras installed at each terminal this year'], a: 0, e: 'It measures a control (how fast alerts get acted on), with a clear count and a data source. "How hard people work" can\'t be counted, stolen value is a lagging outcome, and cameras installed counts spending, not whether security works.' }
  ],
  takeaways: ['Define each metric: what is counted, the source, the target, the owner.', 'Activity counts such as cameras bought are not security measures.'],
  tips: ['Put the decision you need in the first line of the monthly page.'],
  mistakes: ['Reading a rise in reported incidents as failure without checking losses.']
});
repairExercise('secexpert.m3.l2', 'Sort each metric.', {
  categories: ['Leading', 'Lagging', 'Not a useful measure'],
  addItems: [
    { text: 'Number of security cameras bought this year', answer: 'Not a useful measure', why: 'It counts spending, not whether the cameras work, are watched or reduce losses.' },
    { text: 'Pages in the security policy manual', answer: 'Not a useful measure', why: 'A longer manual says nothing about whether anyone follows it.' }
  ]
});

/* ---------- M4 L1 TAPA and CTPAT in Practice ---------- */
deepen2('secexpert.m4.l1', {
  minutes: 23,
  body: [
    { h: 'Why carriers get asked' },
    `A shipper of high-value goods answers to its own insurer and customers, so it wants proof that its carriers protect freight. A TAPA requirement in a contract means no certificate, no freight. CTPAT works through the supply chain: CBP expects its members, such as importers, to check that their business partners, including carriers, meet CTPAT security criteria. A cross-border carrier without its own controls can be asked to prove them, or lose the lane.`,
    { h: 'Reading the levels' },
    `TAPA's Facility Security Requirements (FSR) have levels A, B and C; its Trucking Security Requirements (TSR) have levels 1, 2 and 3. **A and 1 are the strictest**; C and 3 are the entry levels, the only ones that can be self-certified. The higher levels need an audit by an independent, authorized auditor. A customer asking for "TSR 1" is asking for the most controls, not the fewest.`,
    { h: 'Worked example: a gap analysis' },
    `The security lead maps a customer's TSR requirements to the fleet's own controls. Each row ends in either evidence or a gap with an owner and a date.`,
    { table: { head: ['Requirement area', 'Our control', 'Evidence', 'Gap, owner, date'], rows: [
      ['Seal control at pickup and stops', 'High-security seals; seal fields in the driver app', 'Seal entries on 60% of stops', 'Train drivers; fleet trainer; 30 days'],
      ['Parked trailers secured', 'Kingpin locks on high-value trailers', 'No record that locks are used', 'Add lock number to check calls; dispatch manager; 14 days'],
      ['Route and stops', 'Red-zone rule in the protocol', 'GPS audit: 2 of 10 loads broke it', 'Booking check on driver hours; operations; 45 days'],
      ['Personnel screening', 'Background checks for sensitive roles', 'HR file for each hire', 'None']
    ] } },
    `Three of four areas have a control on paper. Only one has evidence an auditor would accept. That is common, and it's why audits are about records, not policies.`,
    { h: 'Audit day, weak versus ready' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Auditor', 'Show me the seal records for your last three high-value loads.'], ['Fleet', 'Our procedure requires seal checks at every stop. Here\'s the signed procedure.'], ['Auditor', 'That shows what should happen. I need to see that it did.']] },
        { ul: ['A procedure is a promise, not evidence.', 'The finding: practice can\'t be shown to match the procedure.'] }
      ] },
      { label: 'Ready', body: [
        { dialog: [['Auditor', 'Show me the seal records for your last three high-value loads.'], ['Fleet', 'Here are the driver-app entries: seal number at pickup, at each stop and at delivery. And here is Dana, who drove one of them.'], ['Driver', 'I check the seal number against the BOL at each stop and enter it before I pull out.']] },
        { ul: ['Records plus a person who can explain their part.', 'Exactly what the audit-readiness list asks for.'] }
      ] }
    ] },
    { callout: { kind: 'warning', title: 'Common confusion: TAPA and CTPAT are the same kind of thing', text: 'They aren\'t. TAPA is an industry association; its certificates come from audits against its standards. CTPAT is a voluntary U.S. government program run by CBP; members are validated by CBP and get trade benefits such as fewer border exams. A carrier can need either, both or neither, depending on its customers and lanes.' } }
  ],
  practice: [
    { h: 'Prepare for the audit' },
    { exercise: { type: 'order', prompt: 'Put audit preparation in order.', items: [
      'Get the current standard and the level the customer requires',
      'Map each requirement to an existing control',
      'Collect evidence: logs, training records, reviews',
      'Fix gaps with owners and dates',
      'Run an internal audit',
      'Hold the external audit'
    ] } },
    { h: 'Read the level' },
    { exercise: { type: 'choose', prompt: 'A customer requires TAPA TSR Level 1 on a lane. You run Level 3 controls today. Which is accurate?', options: [
      { text: 'Level 1 is the strictest tier; it needs more controls and an independent audit', correct: true, why: 'TSR Level 1 is the elevated-security tier, so you must add controls and pass an audit by an authorized auditor.' },
      { text: 'Level 1 is the entry tier, so your Level 3 controls already exceed it', correct: false, why: 'The numbering runs the other way: 3 is the basic level and 1 the strictest.' },
      { text: 'You can self-certify Level 1 to save time and cost', correct: false, why: 'Self-certification is only allowed at the entry levels, FSR C and TSR 3.' },
      { text: 'TSR levels apply only to warehouses, not to trucking', correct: false, why: 'TSR is the trucking standard; warehouses and other sites fall under FSR.' }
    ] } },
    { h: 'What convinces an auditor?' },
    { exercise: { type: 'multi', prompt: 'Which would an auditor accept as evidence that controls run? Select all that apply.', options: [
      { text: 'Seal entries for each stop on recent high-value loads', correct: true, why: 'Records made at the time show the control actually ran, load by load.' },
      { text: 'Training records with names and dates', correct: true, why: 'They show who was trained and when, which audits check against the people doing the work.' },
      { text: 'A driver explaining how they check seals', correct: true, why: 'Staff who can explain their part show the procedure is real practice, not just paper.' },
      { text: 'A signed copy of the procedure on its own', correct: false, why: 'It shows what should happen, not that it did; the example carrier failed with exactly this.' },
      { text: 'A letter from the CEO promising to comply', correct: false, why: 'A promise about the future is not evidence that controls run today.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A customer asks for TAPA FSR Level A at your cross-dock. Where does that level sit?', o: ['The strictest facility level, audited independently', 'The entry facility level, open to self-certification', 'The trucking standard\'s top level for vehicles', 'A CBP level for goods entering the U.S.'], a: 0, e: 'FSR is TAPA\'s facility standard, and Level A is its most demanding level, audited by an independent auditor. Level C is the entry level that can be self-certified, trucking falls under TSR, and CBP runs CTPAT, not TAPA levels.' },
    { t: 'scenario', q: 'Your matrix maps "seal checks at every stop" to the driver app, but only 60% of stops have a seal entry. What goes on the gap list?', o: ['Seal logging, with an owner and a date to fix', 'Nothing, since the control exists in the app', 'Rewriting the procedure to drop stop checks', 'A note asking the auditor to skip that area'], a: 0, e: 'A control that runs on 60% of stops is a gap: list it with an owner and a date, for example driver training. The app alone isn\'t evidence, dropping the requirement fails the standard, and auditors don\'t skip areas.' }
  ],
  takeaways: ['A and 1 are TAPA\'s strictest levels; C and 3 are the entry levels.', 'Every requirement ends in evidence, or a gap with an owner and a date.'],
  tips: ['Ask the customer which standard and level they need, in writing, before you plan.'],
  mistakes: ['Reading "TSR 1" as the easiest level.']
});
repairExercise('secexpert.m4.l1', 'Which control area does each requirement belong to?', {
  why: {
    'Fenced, lit yard': 'Fences, lighting and gates protect the site itself, which is physical security.',
    'Background screening': 'Checking the people who hold sensitive jobs is personnel security, part of People.',
    'Seal logs at pickup': 'A record made at each step shows the procedure was followed, so it sits under procedures and records.',
    'Security awareness training records': 'Training is about the people doing the work; the records prove who was trained and when.'
  },
  addItems: [
    { text: 'Kingpin locks on parked high-value trailers', answer: 'Physical security', why: 'A lock that stops a thief hooking up the trailer protects the asset physically.' },
    { text: 'Incident reports filed and reviewed after each event', answer: 'Procedures and records', why: 'A written report and review show the incident process runs and leads to change.' }
  ]
});

/* ---------- M4 L2 Cyber Risk for Fleets ---------- */
deepen2('secexpert.m4.l2', {
  minutes: 22,
  body: [
    { h: 'Why it matters to operations, not just IT' },
    `When ransomware hits, IT restores systems, but operations decides whether freight keeps moving. A fleet that has never practised dispatching on paper loses days of revenue; one that has, loses a few hours. And many of the costly cyber losses in freight aren't exotic: an email account taken over to redirect a payment, or a load board login used to book and steal loads.`,
    { h: 'The six functions in plain words' },
    { table: { head: ['Function', 'Plain meaning', 'Fleet example'], rows: [
      ['Govern', 'Who owns cyber risk and the rules', 'A named owner; vendors must report breaches; cyber risk on the leadership report'],
      ['Identify', 'Know what you have and what matters', 'A list of systems: TMS, ELD portal, telematics, fuel cards, banking, payroll'],
      ['Protect', 'Make attacks harder', '[[Multi-factor authentication|Two-step sign-in]], updates, least privilege, offline backups'],
      ['Detect', 'Notice attacks quickly', 'Alerts on unusual sign-ins or mass file changes'],
      ['Respond', 'Act when it happens', 'The incident plan: disconnect, call the insurer\'s hotline, manual dispatch'],
      ['Recover', 'Get back to normal', 'Restore from tested backups; review what to change']
    ] } },
    { h: 'Worked example: a payment redirect' },
    `[[Business email compromise]] is when a criminal uses a real or lookalike email account to trick staff into sending money or data. Compare two responses to the same email.`,
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Email from "fuel vendor"', 'Our bank has changed. Please send this month\'s $63,000 invoice to the new account below. Urgent: the old account closes Friday.'], ['AP clerk', 'Updated. Paid Thursday.']] },
        { ul: ['Urgency and a new account, accepted from the email alone.', 'The real vendor calls a week later asking where its payment is.'] }
      ] },
      { label: 'Strong', body: [
        { dialog: [['AP clerk', 'A bank change by email. I\'m calling the vendor on the number in our vendor file.'], ['Vendor (real)', 'No change on our side. Someone must have got into our email.'], ['AP clerk', 'I\'ll report it to IT and warn the team, and we won\'t pay to any new account until you confirm by phone.']] },
        { ul: ['A [[Callback verification|callback]] on a number you already had.', 'The same rule as in the insider-risk lesson: bank changes need verification and a second approver.'] }
      ] }
    ] },
    { callout: { kind: 'warning', title: 'Common confusion: "two-step sign-in stops everything"', text: 'It stops most stolen-password attacks, but attackers adapt. One trick is to send prompt after prompt to a phone until a tired user taps Approve. Teach the rule: never approve a sign-in prompt you didn\'t start yourself, and report it. And backups only count if a restore has been tested and one copy is offline, out of the attacker\'s reach.' } }
  ],
  practice: [
    { h: 'Spot the email fraud' },
    { exercise: { type: 'multi', prompt: 'Which signs point to business email compromise? Select all that apply.', options: [
      { text: 'A vendor email asks to change bank details "effective immediately"', correct: true, why: 'Urgent bank changes by email are the most common payment-redirect trick.' },
      { text: 'The reply-to address differs from the sender\'s usual domain', correct: true, why: 'A different reply-to sends your answer to the criminal, not the real vendor.' },
      { text: 'An urgent request from the CEO while travelling, asking for secrecy', correct: true, why: 'Pressure, authority and secrecy together are how criminals stop staff checking with anyone.' },
      { text: 'An invoice that matches the purchase order and comes through the vendor portal', correct: false, why: 'It arrives through the usual channel and matches what was ordered, so nothing is out of pattern.' },
      { text: 'A rate confirmation from a broker you work with daily, same contacts as always', correct: false, why: 'Routine work from known contacts with no changes is normal business, not a warning sign.' }
    ] } },
    { h: 'Govern, Identify or Respond?' },
    { exercise: { type: 'classify', prompt: 'Which NIST CSF 2.0 function does each activity belong to?', categories: ['Govern', 'Identify', 'Respond'], items: [
      { text: 'Naming who owns cyber risk and reports it to leadership', answer: 'Govern', why: 'Ownership, roles and reporting to leaders are the governance part of the framework.' },
      { text: 'A policy that vendors must report breaches to you quickly', answer: 'Govern', why: 'Setting rules for suppliers is supply-chain risk management, which CSF 2.0 puts under Govern.' },
      { text: 'Keeping a list of every system: TMS, ELD portal, fuel cards, banking', answer: 'Identify', why: 'You can only protect what you know you have, so the inventory is Identify.' },
      { text: 'Finding which systems hold drivers\' personal data', answer: 'Identify', why: 'Knowing where sensitive data lives is part of understanding your assets and risks.' },
      { text: 'Disconnecting infected computers from the network', answer: 'Respond', why: 'Containing an attack once it is found is a response action.' },
      { text: 'Calling the cyber insurer\'s breach hotline', answer: 'Respond', why: 'Getting expert help and meeting policy notice terms is part of responding to the incident.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A driver manager gets six sign-in approval prompts on their phone at 23:00 that they didn\'t start. What should they do?', o: ['Deny them and report it to IT right away', 'Approve one so the prompts stop coming in', 'Turn the phone off until the morning', 'Reset the phone to its factory settings'], a: 0, e: 'Prompts you didn\'t start mean someone has the password and is trying to get past two-step sign-in. Deny and report so IT can reset the password. Approving lets the attacker in, and switching off or resetting the phone leaves the stolen password working.' },
    { t: 'scenario', q: 'An email from your fuel vendor asks you to send this month\'s payment to a new bank account. What verifies it?', o: ['A call to the vendor on a number you already have', 'A reply to the same email asking them to confirm it', 'Checking the email\'s logo and signature match', 'A call to the phone number in the new email'], a: 0, e: 'Call on a number you already had, such as the one in the vendor file. A reply goes to whoever sent the email, logos are easy to copy, and the number in the email may be the criminal\'s.' }
  ],
  takeaways: ['Verify bank changes by calling a number you already have.', 'Never approve a sign-in prompt you didn\'t start.'],
  tips: ['Include operations, not only IT, in the yearly cyber tabletop.'],
  mistakes: ['Paying to a new bank account on the strength of an email.']
});
repairExercise('secexpert.m4.l2', 'Match each control to a function.', {
  why: {
    'Two-step sign-in': 'A second step stops someone with a stolen password getting in, so it protects before an attack.',
    'Alerts on unusual sign-ins': 'Alerts tell you an attack may be under way, which is the job of Detect.',
    'Restoring from offline backups': 'Restoring gets systems and data back after an attack, the core of Recover.'
  },
  addItems: [
    { text: 'Removing accounts of staff who have left', answer: 'Protect', why: 'Old accounts are doors an attacker can use; closing them prevents access.' },
    { text: 'A warning when many files are renamed in minutes', answer: 'Detect', why: 'Mass renaming is a sign of ransomware at work, so the alert detects it early.' },
    { text: 'Running dispatch from the printed board until the TMS is back', answer: 'Recover', why: 'Keeping the business running and returning to normal operations is part of recovery.' }
  ]
});

/* ---------- M4 L3 Vendor and Third-Party Access ---------- */
deepen2('secexpert.m4.l3', {
  minutes: 21,
  body: [
    { h: 'Why vendors are a favourite way in' },
    `Attackers look for the easiest door, and a vendor's login is often it: shared between several technicians, protected by an old password, never switched off when the contract ended. Some of the best-known data breaches began with a contractor's stolen login. Physical access works the same way: a repair vendor's gate code that never changes is a key nobody tracks.`,
    { h: 'Not every vendor needs the same checks' },
    `Sort vendors into tiers so the effort goes where the access is. The tiers below are an example.`,
    { table: { head: ['Tier', 'Means', 'Examples', 'Checks'], rows: [
      ['High', 'Can change your systems, takes custody of units or freight, or holds sensitive data in bulk', 'IT support with remote admin; repair vendor with keys; payroll provider', 'Security questions before signing, contract terms, named accounts with two-step sign-in, quarterly review'],
      ['Medium', 'Sees operational or business data, no admin rights or custody', 'Factoring company; load board integration', 'Contract terms, named accounts, yearly review'],
      ['Low', 'No system access; escorted site visits', 'Uniform supplier; office cleaning by day', 'Visitor log and escort']
    ] } },
    { h: 'Worked example: an admin access request' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['IT vendor', 'To fix the server we\'ll need admin access. Permanent is easiest, so we can help whenever.'], ['Office manager', 'Sure, use the main admin password. It\'s on the sticky note.']] },
        { ul: ['Shared, permanent, unlogged access.', 'Nobody can tell later which technician did what, or switch it off for one person.'] }
      ] },
      { label: 'Strong', body: [
        { dialog: [['IT vendor', 'To fix the server we\'ll need admin access.'], ['IT lead', 'I\'ll create a named account for your technician with two-step sign-in, valid Saturday 08:00 to 18:00, for that server only. Sessions are logged.'], ['IT vendor', 'Works for us. If we need longer, we\'ll ask.']] },
        { ul: ['Minimum access, for the time needed, named and logged.', 'It ends by itself; nobody has to remember to remove it.'] }
      ] }
    ] },
    { callout: { kind: 'warning', title: 'Common confusion: "the contract covers it"', text: 'A breach-notice or data-return clause helps, but a clause doesn\'t turn off a login or change a gate code. Somebody has to own offboarding: disable accounts, remove remote tools, collect badges and keys, and get written confirmation that your data was returned or deleted.' } }
  ],
  practice: [
    { h: 'Tier the vendors' },
    { exercise: { type: 'classify', prompt: 'Using the example tiers, which tier is each vendor?', categories: ['High', 'Medium', 'Low'], items: [
      { text: 'IT support company with remote admin access', answer: 'High', why: 'It can change your systems, so a stolen login there could stop the whole business.' },
      { text: 'Mobile repair vendor with keys and after-hours yard access', answer: 'High', why: 'It takes custody of units, sometimes loaded, so a theft could run through it.' },
      { text: 'Payroll provider holding drivers\' bank details', answer: 'High', why: 'It holds sensitive personal and financial data for every employee.' },
      { text: 'Factoring company that receives invoices and customer details', answer: 'Medium', why: 'It sees business data but has no admin rights or custody of freight.' },
      { text: 'Load board integration that reads load status', answer: 'Medium', why: 'Operational data flows out, but the integration can\'t change your systems.' },
      { text: 'Uniform supplier that delivers to reception', answer: 'Low', why: 'No system access and no reason to go past reception.' }
    ] } },
    { h: 'Offboard a vendor' },
    { exercise: { type: 'order', prompt: 'A vendor contract ends. Put the offboarding steps in order.', items: [
      'Confirm the end date and the access list for that vendor',
      'Disable the vendor\'s named accounts and remote tools',
      'Collect badges and keys; change any codes they knew',
      'Get written confirmation that your data was returned or deleted',
      'Record the offboarding and remove the vendor from the inventory'
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A mobile repair vendor\'s contract ended last week. Their technician still knows the yard gate code. What fixes it?', o: ['Change the gate code and log the offboarding', 'Ask the vendor to have its tech forget the code', 'Keep the code active in case you rehire them', 'Add a camera at the gate and keep the code'], a: 0, e: 'Change the code and record the offboarding, so access ends when the work ends. You can\'t make someone forget a code, keeping it "just in case" leaves a door open, and a camera records a theft without preventing it.' },
    { t: 'scenario', q: 'An IT vendor needs admin access to fix one server on Saturday. What is the best setup?', o: ['A named account for that job, with an end time', 'Your own admin login, shared for the weekend', 'A permanent admin account so next time is faster', 'The in-house IT manager\'s personal password'], a: 0, e: 'A named, time-limited account gives the minimum access for the time needed and logs who did what. Sharing your login or a manager\'s password hides who acted, and a permanent account outlives the job.' }
  ],
  takeaways: ['Tier vendors by what they can reach, and check the high tier hardest.', 'Access should end by itself: set end dates on vendor accounts.'],
  tips: ['Ask high-tier vendors how they protect your data before signing, not after.'],
  mistakes: ['Relying on a contract clause instead of an offboarding owner.']
});
repairExercise('secexpert.m4.l3', 'Which findings need action?', {
  why: {
    'Tow company with a shared login': 'Nobody can tell which tow driver used it, and it probably shows the whole fleet, not only units being recovered.',
    'Former IT provider': 'A remote tool left after the contract is an open door nobody watches; remove access when work ends.',
    'Current repair vendor': 'Named, limited to contracted hours and tied to current work: this is how vendor access should look.',
    'Factoring company contract': 'Without a breach-notice clause you may not hear of a breach of your invoice and customer data; add security terms.'
  },
  addOptions: [
    { text: 'Telematics vendor\'s named support accounts with two-step sign-in, reviewed last quarter', correct: false, why: 'Named, protected and recently reviewed: the vendor access rules are already met here.' },
    { text: 'Tow company that sees a unit\'s location only during an active recovery job', correct: false, why: 'Access limited to the job and the time it needs is least privilege working.' }
  ]
});

/* ---------- M4 L4 Security Training and Awareness Programs ---------- */
deepen2('secexpert.m4.l4', {
  minutes: 21,
  body: [
    { h: 'Why completion rates mislead' },
    `A 100% completion rate tells you everyone clicked through the course. It doesn't tell you whether the gate guard checks the release against the driver's ID, or whether accounts payable calls back before a bank change. People forget much of a one-off course within weeks unless they use it, so a yearly course with nothing in between mostly buys a certificate.`,
    { h: 'A plan built around behavior' },
    `For each role, start with the behavior you want, then choose how to train it and how to measure it.`,
    { table: { head: ['Role', 'Behavior wanted', 'How to train', 'How to measure'], rows: [
      ['Drivers', 'No stops in the red zone; seal checks at each stop', '10-minute module plus a real case at the safety meeting', 'GPS red-zone stops; seal log completion'],
      ['Dispatch and coordinators', 'Call back on the number on record before changing a pickup', 'Practice calls with a script', 'Friendly test calls passed'],
      ['Accounts payable', 'Verify every bank change by phone', 'Walk through a real fraud attempt (anonymized)', 'Bank changes with a recorded callback'],
      ['Gate and yard', 'Match release, driver ID and trailer before letting a unit out', 'On-the-job coaching at the gate', 'Release spot checks'],
      ['Everyone', 'Report suspicious emails', 'Short monthly reminders, phishing tests', 'Report rate']
    ] } },
    { h: 'Worked example: feedback after a phishing test' },
    { tabs: [
      { label: 'Shaming', body: [
        { dialog: [['Manager (team chat)', 'These 14 people clicked the test link. Do better.'], ['Dispatcher (to a colleague)', 'Next time I\'m not reporting anything weird. I\'ll just delete it.']] },
        { ul: ['People learn to hide mistakes, so real attacks go unreported.', 'Clicks may drop on tests while reports drop too.'] }
      ] },
      { label: 'Coaching', body: [
        { dialog: [['Security lead', 'Thanks to the 31 people who reported this month\'s test. The clue was the sender: one letter off our fuel vendor\'s domain.'], ['Dispatcher', 'I clicked it, actually. What do I do?'], ['Security lead', 'Report it straight away, like you just did. That\'s what lets IT act fast.']] },
        { ul: ['Reporting, even after a click, is praised.', 'Each test teaches one clue to look for next time.'] }
      ] }
    ] },
    { callout: { kind: 'warning', title: 'Common confusion: "tests are to catch people out"', text: 'Phishing tests and friendly test calls measure whether the process works, not who to punish. Tell staff that tests happen, keep individual results for coaching, and publish only team trends. A test program people resent stops producing honest results.' } }
  ],
  practice: [
    { h: 'Which measure is it?' },
    { exercise: { type: 'classify', prompt: 'Sort each number.', categories: ['Behavior measure', 'Attendance measure', 'Not a training measure'], items: [
      { text: 'Share of test calls where the agent called back on the number on record', answer: 'Behavior measure', why: 'It shows whether staff actually do the verification step when it matters.' },
      { text: 'Seal log completion on high-value loads', answer: 'Behavior measure', why: 'Completed logs show drivers check seals in real work, not just in a course.' },
      { text: 'Phishing report rate', answer: 'Behavior measure', why: 'Reporting is the behavior that lets the team stop an attack early.' },
      { text: 'Course completions this quarter', answer: 'Attendance measure', why: 'It counts who finished the course, not who changed how they work.' },
      { text: 'Minutes spent in the online module', answer: 'Attendance measure', why: 'Time in a module says nothing about what people do afterwards.' },
      { text: 'Number of cameras at the terminal', answer: 'Not a training measure', why: 'It counts equipment; it tells you nothing about whether people were trained.' }
    ] } },
    { h: 'This month\'s reminder' },
    { exercise: { type: 'choose', prompt: 'Last month two drivers were approached at fuel stops by people asking what they were hauling. What makes the best monthly reminder?', options: [
      { text: 'A two-minute note on what happened (anonymized), why it matters, and the one thing to do: say nothing about the load and report it', correct: true, why: 'Short, real, local and with one clear action: the format that changes behavior.' },
      { text: 'A 40-page policy update for drivers to read', correct: false, why: 'Too long to read on the road; the one action gets lost.' },
      { text: 'A list of the drivers who talked about their loads', correct: false, why: 'Naming people punishes honesty and teaches others not to report approaches.' },
      { text: 'Wait for the yearly course in January', correct: false, why: 'Months later the lesson is stale, and thieves keep asking in the meantime.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A gate guard passed the yearly course but released a trailer on a phone call from someone claiming to be dispatch. What does that show?', o: ['Completion didn\'t change behavior at the gate', 'The yearly course needs a longer, harder final quiz', 'The guard should repeat the same course again', 'Gate staff don\'t need security training'], a: 0, e: 'Passing a course isn\'t the same as doing the check at the gate. Train the release step on the job and measure it with spot checks. A harder quiz or repeating the same course measures attendance again, and gate staff clearly need the training.' },
    { t: 'scenario', q: 'You plan four friendly test calls a month to see whether night agents verify callers. Which design is fair and useful?', o: ['Staff know tests run; results feed coaching', 'Tests are secret; failures are posted by name', 'Only new staff are tested, in their first week', 'Tests run once a year, during the yearly course'], a: 0, e: 'Telling staff that tests happen and using results for coaching keeps the program honest and improves the process. Posting names makes people hide mistakes, testing only new staff misses everyone else, and once a year is too rare to show a trend.' }
  ],
  takeaways: ['Start each role\'s plan from the behavior you want, then pick how to measure it.', 'Praise reporting, even after a click.'],
  tips: ['Use one real, anonymized local case in each monthly reminder.'],
  mistakes: ['Posting test results by name.']
});
repairExercise('secexpert.m4.l4', 'Which group needs this training most?', {
  why: {
    'Verifying bank detail changes': 'Accounts payable sends the money, so a fake bank change succeeds or fails at their desk.',
    'Red zone and safe parking': 'Drivers decide where to stop, and thieves target trucks parked near pickup.',
    'Matching releases to drivers': 'Gate staff are the last check before a unit leaves the yard, so they must match release, ID and trailer.'
  },
  addItems: [
    { text: 'Spotting a fictitious pickup at the gate', answer: 'Gate staff', why: 'A fake driver with a real-looking release is stopped, or not, at the gate.' },
    { text: 'Using the duress word on check calls', answer: 'Drivers', why: 'Only the driver can say it, so drivers must know it and when to use it.' },
    { text: 'Calling back on the number on file before paying a new account', answer: 'Accounts payable', why: 'The callback before payment is the control that stops most payment redirects.' }
  ]
});

/* ---------- M5 L1 Crisis Management and Business Continuity ---------- */
deepen2('secexpert.m5.l1', {
  minutes: 23,
  body: [
    { h: 'Incident or crisis?' },
    `Most events are **incidents**: one stolen trailer, one breakdown, one skimmed fuel card, handled by normal procedures. An event becomes a **crisis** when normal procedures can't handle it: several departments must act at once, people are hurt or at risk, operations stop across sites, or the media and customers are involved. The plan names who declares a crisis (usually an executive) and the triggers, so nobody wastes the first hour debating it.`,
    { h: 'How long can each process stop?' },
    `For each critical process, write down how long it can stop before real harm, and the fallback. That number tells everyone how fast to switch.`,
    { table: { head: ['Process', 'Can stop for', 'Fallback', 'Owner'], rows: [
      ['Dispatch', '2 hours', 'Printed board from last night\'s export, phone list, second terminal', 'Operations'],
      ['Driver contact', '30 minutes', 'Printed driver phone list; ELD messaging if it still works', 'Operations'],
      ['Billing', '3 days', 'Paper log of deliveries; invoice when systems return', 'Finance'],
      ['Payroll', 'Until payday', 'Saved export of hours; the payroll provider runs it', 'Finance and HR']
    ] } },
    { h: 'Worked example: the first crisis call' },
    { dialog: [
      ['Crisis lead (02:40)', 'Fire has closed Riverside terminal. Everyone on site is out and accounted for. I\'m declaring a crisis. Roll call, first actions.'],
      ['Operations', 'Moving dispatch to Eastfield on the offline list. 38 trucks due at Riverside today; rerouting starts at 03:30.'],
      ['Safety / security', 'Fire department has the scene. I\'m securing the yard with the contract guard company and saving gate footage.'],
      ['Communications', 'Holding statement to staff and drivers by 05:00, customers by 07:00.'],
      ['HR', 'Calling the night shift to confirm they\'re home and OK.'],
      ['Legal / finance', 'Insurer notified; I\'ll log costs from now under one claim number.'],
      ['Crisis lead', 'Next call at 05:00.']
    ] },
    `Every role says its first action out loud, and the call ends with the next update time. Nobody waits for the full picture before starting.`,
    { callout: { kind: 'info', title: 'A holding statement', text: '"At about 02:00 today a fire closed our Riverside terminal. Everyone on site is safe. Freight is moving through our Eastfield terminal, and some deliveries may be up to a day late. We will update customers at 12:00." Facts, safety first, what it means for them, when they\'ll hear next. No guesses about the cause.' } },
    { callout: { kind: 'warning', title: 'Common confusion: "wait until we know what happened"', text: 'Waiting for full facts before speaking lets rumour fill the gap; staff and drivers hear it from the news. Say what you know, say what you don\'t know yet, and say when you\'ll update.' } }
  ],
  practice: [
    { h: 'Incident or crisis?' },
    { exercise: { type: 'classify', prompt: 'How should each event be handled?', categories: ['Normal procedure', 'Declare a crisis', 'Watch and prepare'], items: [
      { text: 'One trailer stolen and recovered by police the same night', answer: 'Normal procedure', why: 'One incident handled by the theft procedure; no other departments or sites are disrupted.' },
      { text: 'Ransomware stops dispatch, billing and payroll at every terminal', answer: 'Declare a crisis', why: 'Several critical processes stop at once across the company: beyond normal procedures.' },
      { text: 'A crash with a fatality, and media at the scene', answer: 'Declare a crisis', why: 'Loss of life, police, families and media all need coordinated, senior handling.' },
      { text: 'A fuel card skimmed at one station, $900 lost', answer: 'Normal procedure', why: 'Small and contained: cancel the card and follow the fraud steps.' },
      { text: 'A hurricane forecast to reach two terminals in 72 hours', answer: 'Watch and prepare', why: 'Nothing has happened yet; check fallbacks and contacts so the team can act fast if it hits.' },
      { text: 'A winter storm warning where 30 trucks run tomorrow', answer: 'Watch and prepare', why: 'Plan routes, parking and driver contact now, and escalate if conditions get worse.' }
    ] } },
    { h: 'The first hour' },
    { exercise: { type: 'order', prompt: 'Put the first hour of a crisis in order.', items: [
      'Make sure people are safe and emergency services are called',
      'Declare the crisis per the plan and open the crisis call',
      'Each role confirms its first actions',
      'Switch critical processes to their fallbacks',
      'Send a holding statement to staff and drivers, then customers',
      'Set the next update time'
    ] } },
    { h: 'Write the holding statement' },
    { exercise: { type: 'choose', prompt: 'It is 06:30 after the terminal fire. Which holding statement should go to customers?', options: [
      { text: '"A fire closed our Riverside terminal at about 02:00. Everyone is safe. Freight is moving through Eastfield; some deliveries may be up to a day late. Next update at 12:00."', correct: true, why: 'Facts, safety first, what it means for the customer and when they will hear next.' },
      { text: '"No comment until the investigation is complete."', correct: false, why: 'Silence for days lets rumour fill the gap, and customers can\'t plan their own deliveries.' },
      { text: '"We believe the fire was started by a former employee."', correct: false, why: 'A guess about cause and blame can be wrong, unfair and legally risky; leave causes to investigators.' },
      { text: '"Everything is fine and there will be no delays."', correct: false, why: 'A promise you can\'t keep; when loads arrive late, customers stop trusting your updates.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Which of these events is a crisis rather than a normal incident?', o: ['Ransomware stops dispatch at every terminal', 'One fuel card skimmed at a station overnight', 'A trailer stolen and recovered the same night', 'A tow vendor arriving two hours late'], a: 0, e: 'Ransomware that stops dispatch everywhere goes beyond normal procedures and needs the crisis team. A skimmed card, a theft with a quick recovery and a late tow are incidents with their own procedures.' },
    { t: 'scenario', q: 'The plan says dispatch can stop for at most 2 hours. The TMS has been down 90 minutes. What should already be happening?', o: ['The manual dispatch fallback should be running', 'IT should be reminded that the 2-hour limit is close', 'Drivers should be told to hold where they are', 'Customers should hear that loads are cancelled'], a: 0, e: 'With 30 minutes left, the fallback should already be running so freight keeps moving when the limit hits. Reminding IT doesn\'t move freight, holding drivers stops the business, and cancelling loads is premature.' }
  ],
  takeaways: ['Write how long each critical process can stop, and its fallback.', 'Speak early: what you know, what you don\'t, and when you\'ll update.'],
  tips: ['End every crisis call with the time of the next one.'],
  mistakes: ['Debating whether it is a crisis instead of using the written triggers.']
});
repairExercise('secexpert.m5.l1', 'Which crisis role handles each task?', {
  why: {
    'Move dispatch to the backup site': 'Operations keeps freight moving and drivers safe, so switching dispatch is its job.',
    'Statement to customers and media': 'Communications gives one consistent voice, so customers and media hear the same facts.',
    'Support for staff affected': 'HR looks after people and families, including pay, leave and support after the event.'
  },
  addItems: [
    { text: 'Text drivers where to fuel and park while the terminal is closed', answer: 'Operations', why: 'Routing and parking drivers is part of keeping operations running safely.' },
    { text: 'Call families of staff who were hurt', answer: 'HR', why: 'Contact with families needs care and accurate records, which HR owns.' },
    { text: 'Post the holding statement on the company website', answer: 'Communications', why: 'Public statements come from one owner so they stay consistent.' }
  ]
});

/* ---------- M5 L2 Investigations and the Evidence Chain ---------- */
deepen2('secexpert.m5.l2', {
  minutes: 22,
  body: [
    { h: 'Why care matters' },
    `A rushed investigation can go wrong three ways: an innocent person is accused and the company faces a claim; the guilty person is tipped off and destroys evidence; or the evidence is handled so loosely that police and courts can't use it. Slow, quiet and documented usually wins.`,
    { h: 'Chain of custody, worked through' },
    `Chain of custody is the written history of a piece of evidence: who collected it, when, from where, and every hand it passed through. Digital files are easy to change, so record a **hash** at export too: a short code the export software or IT calculates from the file, like a fingerprint. If the file changes, the code changes.`,
    { table: { head: ['Item', 'Collected by', 'When and from where', 'Notes', 'Transfers'], rows: [
      ['Yard camera 3, 22:00–02:00, original export', 'R. Diaz, security', '14 Mar 08:15, yard recorder', 'Hash recorded at export; working copy made', 'Evidence locker; handed to police 15 Mar 10:00, signed'],
      ['GPS history, unit T-512', 'K. Osei, telematics admin', '14 Mar 08:40, telematics portal export', 'Original file kept unchanged', 'Legal, 14 Mar 11:00, signed']
    ] } },
    `Each line answers the defence's question in advance: "How do we know this file is the one that came off the recorder?"`,
    { h: 'Legal hold and privilege, in plain words' },
    `A **legal hold** is an instruction from legal that nothing related to the case may be deleted, including emails, footage and messages, even if a system would normally delete it. **Privilege** protects some communications with lawyers made to get legal advice. That is one reason legal often directs a sensitive investigation from the start.`,
    { h: 'Interviews, weak versus fair' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Supervisor', 'We know you took the parts. Admit it now and I promise we won\'t call the police.'], ['Employee', 'I didn\'t take anything.']] },
        { ul: ['An accusation before the facts, a threat and a promise the supervisor can\'t keep.', 'An admission obtained this way may be unreliable and can expose the company to a claim.'] }
      ] },
      { label: 'Fair', body: [
        { dialog: [['HR investigator', 'We\'re looking into missing parts from the parts room and speaking with everyone who has access. Can you walk us through your shift on the 14th?'], ['Employee', 'I started at six, did the brake job on T-208, signed out two pads…'], ['HR investigator (to the note taker)', 'Note the time and the parts signed out; we\'ll compare them with the parts log.']] },
        { ul: ['Open questions, two people present, everything documented.', 'Facts first; conclusions later.'] }
      ] }
    ] },
    { callout: { kind: 'warning', title: 'Common confusion: investigation, discipline and prosecution are one decision', text: 'They are three. The investigation finds facts. HR decides discipline. Legal and executives decide on a police referral. Mixing them, such as promising "no police" in an interview, damages all three.' } }
  ],
  practice: [
    { h: 'Handle the evidence' },
    { exercise: { type: 'classify', prompt: 'Sort each action.', categories: ['Preserves evidence', 'Damages evidence', 'Breaks confidentiality'], items: [
      { text: 'Export the original footage the same day and log who exported it', answer: 'Preserves evidence', why: 'The original is saved before overwriting, with a record of who handled it.' },
      { text: 'Record the file\'s hash and time in the evidence log', answer: 'Preserves evidence', why: 'The hash lets anyone check later that the file hasn\'t changed.' },
      { text: 'Trim the clip to the two minutes that matter and delete the rest', answer: 'Damages evidence', why: 'Editing the original removes context and lets the defence claim something was hidden.' },
      { text: 'Play the footage on the recorder until the original is overwritten', answer: 'Damages evidence', why: 'Watching without exporting lets the system delete the only original.' },
      { text: 'Tell the yard team who is suspected', answer: 'Breaks confidentiality', why: 'It can harm an innocent person and warn a guilty one.' },
      { text: 'Discuss the case in the drivers\' group chat', answer: 'Breaks confidentiality', why: 'Investigations are need-to-know; a chat spreads details nobody can pull back.' }
    ] } },
    { h: 'Open the interview' },
    { exercise: { type: 'choose', prompt: 'Which opening fits an investigation interview?', options: [
      { text: '"We\'re looking into missing parts and talking to everyone with access. Can you walk us through your shift?"', correct: true, why: 'Neutral, open and true: it gathers facts without accusing, threatening or promising.' },
      { text: '"We have you on camera, so you may as well admit it."', correct: false, why: 'An accusation, possibly untrue, before the facts are in; it can make any admission unreliable.' },
      { text: '"If you tell us everything, I promise you\'ll keep your job."', correct: false, why: 'A promise nobody in the room can keep, and it pressures the person.' },
      { text: '"Your coworkers already told us what happened, so just confirm it."', correct: false, why: 'Pressure and possibly a lie; it invites the person to agree with a story instead of giving facts.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'The yard camera recorder keeps footage for 14 days. A theft is found 10 days after it happened. What first?', o: ['Export the original now and log the export', 'Review the footage on the recorder this week', 'Ask IT to raise retention to 30 days', 'Film the recorder\'s screen with a phone'], a: 0, e: 'Four days remain before overwriting, so export the original now and start the custody record. Reviewing on the recorder risks losing it, changing retention doesn\'t bring back what is about to be deleted, and a phone recording is a weak copy with no custody.' },
    { t: 'scenario', q: 'Evidence points to a dispatcher in a fuel card fraud. Who decides whether to refer it to police?', o: ['Legal and executives, on the facts gathered', 'The security lead, as soon as suspicion arises', 'The dispatcher\'s supervisor, to act quickly', 'The coworkers who first noticed the fraud'], a: 0, e: 'Police referral is a legal and executive decision made on the facts. Security gathers and reports the facts, the supervisor isn\'t neutral, and coworkers who noticed it are witnesses, not decision makers.' }
  ],
  takeaways: ['Record a hash when you export digital evidence.', 'Investigation, discipline and police referral are separate decisions.'],
  tips: ['Keep an evidence log template ready, with columns for hash and transfers.'],
  mistakes: ['Promising "no police" or "you\'ll keep your job" in an interview.']
});
fixCheck('secexpert.m5.l2', 1, 'An investigation needs to interview an employee', {
  t: 'scenario',
  q: 'An investigation needs to interview an employee about missing parts. Who usually does it?',
  o: ['HR or a trained investigator, with a witness', 'The coordinator who first found the shortage', 'The employee\'s direct supervisor, alone', 'A coworker the employee trusts and talks to'],
  a: 0,
  e: 'HR or trained investigators lead interviews, usually with a second person present and notes kept, and with legal involved. The coordinator who found it and a trusted coworker are witnesses, not neutral interviewers, and a supervisor alone has no witness and may not be neutral.'
});

/* ---------- M5 L3 Legal and Privacy Boundaries ---------- */
deepen2('secexpert.m5.l3', {
  minutes: 22,
  body: [
    { h: 'Why it costs so much to get wrong' },
    `Privacy mistakes are expensive and public. Illinois' Biometric Information Privacy Act (BIPA) lets people sue for $1,000 per negligent violation or $5,000 per intentional or reckless one (a 2024 amendment counts repeated scans of the same person by the same method as one violation). New York, Connecticut and Delaware require employers to give written notice before monitoring employees' phone, email or internet use. Laws differ by state, which is why monitoring decisions go through legal and HR before purchase.`,
    { h: 'A background check, step by step' },
    `Under the Fair Credit Reporting Act (FCRA), a check run by a screening company follows these steps. Driver hiring adds FMCSA's own checks, such as the motor vehicle record and previous employers' safety history (49 CFR Part 391), which HR and safety handle.`,
    { ol: [
      'Give the person a written disclosure, in a document of its own, that a report may be obtained.',
      'Get their written permission.',
      'If the report may lead to a "no": send a pre-adverse action notice with a copy of the report and the summary of their rights.',
      'Give them time to respond or correct errors.',
      'If the decision stands: send the adverse action notice.'
    ] },
    { h: 'Worked example: proposing driver-facing cameras' },
    { dialog: [
      ['Security lead', 'I want driver-facing cameras fleet-wide. Two drivers fell asleep at the wheel last quarter.'],
      ['Legal', 'What exactly is recorded, and when?'],
      ['Security lead', 'Short clips only when the system detects a hard brake, a collision or signs of drowsiness. No continuous recording, no audio.'],
      ['Legal', 'Who sees them, and for how long?'],
      ['Security lead', 'Safety managers for coaching; access logged. Kept 90 days unless tied to a crash or claim.'],
      ['HR', 'Then we write that down, give drivers written notice and talk it through at safety meetings before switch-on.']
    ] },
    `The questions follow the principles: purpose, notice, minimum, access, review. The answers become a one-page purpose statement drivers can read.`,
    { callout: { kind: 'warning', title: 'Common confusion: "it\'s our truck, so anything goes"', text: 'Owning the vehicle or the system doesn\'t remove legal limits on monitoring people, such as notice rules, biometric consent and no cameras in private areas. And a police request for driver data is not automatically a legal order: send it to legal, who checks what the request is and what may be shared.' } }
  ],
  practice: [
    { h: 'FCRA steps' },
    { exercise: { type: 'order', prompt: 'Put the background check steps in order.', items: [
      'Give a written disclosure in a document of its own',
      'Get the candidate\'s written permission',
      'Run the check through the screening company',
      'If it may lead to a no: send the pre-adverse action notice with the report and rights summary',
      'Allow time to respond, then send the adverse action notice if the decision stands'
    ] } },
    { h: 'The purpose statement' },
    { exercise: { type: 'multi', prompt: 'Which belong in a one-page purpose statement for driver-facing cameras? Select all that apply.', options: [
      { text: 'The purpose: crash review and safety coaching', correct: true, why: 'Purpose comes first; it limits what the footage may be used for.' },
      { text: 'What is recorded and when: event clips, no audio', correct: true, why: 'Drivers need to know what is collected; it also keeps collection to the minimum.' },
      { text: 'Who can view clips, and that access is logged', correct: true, why: 'Limiting and logging access protects drivers and the company.' },
      { text: 'How long clips are kept', correct: true, why: 'A retention period stops footage being kept forever "just in case".' },
      { text: 'A promise that footage will never be used in discipline', correct: false, why: 'You can\'t promise that; state the real uses honestly so drivers aren\'t misled.' },
      { text: 'A plan to watch random live feeds for productivity', correct: false, why: 'It is outside the safety purpose and far more intrusive; it would need its own legal review.' }
    ] } },
    { h: 'Which principle is broken?' },
    { exercise: { type: 'classify', prompt: 'Which privacy principle does each proposal break?', categories: ['Purpose', 'Notice', 'Minimum'], items: [
      { text: 'Using safety-camera clips to check how long drivers take for lunch', answer: 'Purpose', why: 'The cameras were justified for safety; using them for something else breaks the stated purpose.' },
      { text: 'Reading drivers\' messages to customers to find who complains about dispatch', answer: 'Purpose', why: 'Messages kept for operations are being used for a different, personal reason.' },
      { text: 'Fitting GPS to company cars without telling the staff who drive them', answer: 'Notice', why: 'People must be told what is collected and why; some states require written notice.' },
      { text: 'Turning on fingerprint scanning at the gate with no written explanation', answer: 'Notice', why: 'Nobody was told what is collected or why, and biometrics can also need written consent.' },
      { text: 'Keeping all driver location history forever, just in case', answer: 'Minimum', why: 'Data should be kept only as long as a clear use needs it.' },
      { text: 'Recording audio in cabs when only video is needed for crash review', answer: 'Minimum', why: 'It collects more than the purpose needs, and audio adds legal risk.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A background check may cost a candidate the job. Under the FCRA, what comes before the final "no"?', o: ['A pre-adverse action notice with the report', 'A call to the candidate\'s former employer', 'A second check from another screening firm', 'Nothing more, since consent was given at the start'], a: 0, e: 'Before a final adverse decision, the FCRA requires a pre-adverse action notice with a copy of the report and a summary of rights, so the person can respond. A call to an old employer or a second check doesn\'t meet that step, and consent at the start doesn\'t replace it.' },
    { t: 'scenario', q: 'Police email asking for one driver\'s GPS history for last month. What do you do?', o: ['Pass it to legal to review before sharing', 'Export it right away, since police asked for it', 'Refuse, because location data is private', 'Ask the driver whether they agree to share it'], a: 0, e: 'Legal checks what the request is (an informal ask, a subpoena or a warrant) and what may be shared. Sending it at once can breach privacy rules, refusing outright can ignore a valid order, and the driver\'s consent isn\'t the deciding factor.' }
  ],
  takeaways: ['FCRA: disclosure, permission, pre-adverse notice, time to respond, final notice.', 'Turn each monitoring tool into a one-page purpose statement.'],
  tips: ['Send any outside request for driver or employee data to legal first.'],
  mistakes: ['Treating company ownership of a truck or system as permission for any monitoring.']
});
repairExercise('secexpert.m5.l3', 'Does it need legal or HR review first?', {
  categories: ['Review first', 'Routine', 'Don\'t do it'],
  why: {
    'Adding driver-facing cameras': 'It starts new monitoring of people, which raises notice and privacy rules that legal and HR must check.',
    'Replacing a broken yard camera': 'Same camera, same place, same purpose: an existing control kept working, nothing new about people.',
    'Starting fingerprint access': 'Fingerprints are biometrics, and some states require specific written consent before collecting them.',
    'Quarterly access review': 'Reviewing who has access is a normal control that collects nothing new about anyone.'
  },
  addItems: [
    { text: 'A camera in the drivers\' restroom to stop thefts', answer: 'Don\'t do it', why: 'Cameras don\'t go in private areas such as restrooms, whatever the reason.' },
    { text: 'A background check on a candidate without telling them', answer: 'Don\'t do it', why: 'The FCRA requires a written disclosure and written permission before a screening company\'s check.' }
  ]
});

/* ---------- M5 L4 Security Budgets and Return on Investment ---------- */
deepen2('secexpert.m5.l4', {
  minutes: 22,
  body: [
    { h: 'Why the numbers matter' },
    `A request with no numbers asks leaders to trust a feeling. A request with inflated numbers works once and then costs you credibility. The goal is an honest estimate leaders can check: what the risk costs today, what the control changes, and what it costs.`,
    { h: 'From expected loss to net benefit' },
    { ol: [
      '**Expected annual loss now** = events per year × average loss per event.',
      '**Expected annual loss after** the control, using a realistic reduction.',
      '**Reduction** = now − after.',
      '**Annual cost** of the control: yearly fees, plus one-time costs spread over the years the equipment lasts.',
      '**Net yearly benefit** = reduction − annual cost. **ROI** = net ÷ annual cost.'
    ] },
    { h: 'Worked example: secure parking and locks' },
    `5 trailer thefts a year at an average of $90,000. Proposal: a secure-parking agreement at $48,000 a year, plus $12,000 of kingpin locks expected to last 3 years. Expected thefts after: 2 a year.`,
    { table: { head: ['Step', 'Calculation', 'Result'], rows: [
      ['Expected loss now', '5 × $90,000', '$450,000'],
      ['Expected loss after', '2 × $90,000', '$180,000'],
      ['Reduction', '$450,000 − $180,000', '$270,000'],
      ['Annual cost', '$48,000 + ($12,000 ÷ 3)', '$52,000'],
      ['Net yearly benefit', '$270,000 − $52,000', '$218,000'],
      ['ROI', '$218,000 ÷ $52,000', 'About 420%']
    ] } },
    `Show a range too: if thefts only fall to 3 a year, the reduction is $180,000 and the net is still $128,000. A case that holds up in the pessimistic version is a strong case.`,
    { h: 'The pitch, weak versus strong' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Security lead', 'We need secure parking and locks. Theft is getting worse.'], ['CFO', 'How much worse, and what does it cost?'], ['Security lead', 'I\'d have to check.']] },
        { ul: ['No loss figure, no option comparison, no measure.', 'The CFO can\'t compare it with a truck or a driver bonus.'] }
      ] },
      { label: 'Strong', body: [
        { dialog: [['Security lead', 'Trailer theft costs us about $450,000 a year. Secure parking and locks cost $52,000 a year and should cut that to around $180,000. Even if they only half work, we\'re $128,000 ahead.'], ['CFO', 'And how will we know?'], ['Security lead', 'Thefts and losses per quarter, and red-zone stops from GPS. I\'ll report at six and twelve months.']] },
        { ul: ['Risk in business terms, the cost, a cautious range and a measure.', 'Leadership can say yes or no on the facts.'] }
      ] }
    ] },
    { callout: { kind: 'warning', title: 'Common confusion: adding up savings from two controls', text: 'Two controls that stop the same theft can\'t each claim the full saving. If a fence alone saves $240,000 and a guard alone saves $300,000 against a $360,000 yearly loss, together they can\'t save $540,000: the most you can ever save is the whole $360,000. Estimate the combination as one option.' } }
  ],
  practice: [
    { h: 'Work it out' },
    { exercise: { type: 'extract', sourceLabel: 'Tracker proposal', source: 'Trailer thefts: 6 a year, average loss $70,000. Proposal: covert trackers at $36,000 a year in fees, plus $15,000 to install, expected to last 3 years. Expected thefts after: 2 a year.', fields: [
      { label: 'Expected annual loss now ($)', accept: ['420000', '420,000', '$420,000'] },
      { label: 'Expected annual loss after ($)', accept: ['140000', '140,000', '$140,000'] },
      { label: 'Annual cost of the control ($)', accept: ['41000', '41,000', '$41,000'] },
      { label: 'Net yearly benefit ($)', accept: ['239000', '239,000', '$239,000'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Now: 6 × $70,000 = $420,000. After: 2 × $70,000 = $140,000. Reduction $280,000. Annual cost: $36,000 + $15,000 ÷ 3 = $41,000. Net: $280,000 − $41,000 = $239,000.' }] },
    { h: 'Don\'t double count' },
    { exercise: { type: 'choose', prompt: 'Yard thefts cost $400,000 a year. Fence and cameras alone would save $300,000; a guard alone would also save $300,000. What can both together realistically save?', options: [
      { text: 'Somewhere between $300,000 and $400,000, never above the total loss', correct: true, why: 'Together they may stop a little more, but you can\'t save more than the whole $400,000 you lose today.' },
      { text: '$600,000, adding the two savings', correct: false, why: 'Both controls stop many of the same thefts, so the savings overlap and can\'t simply be added.' },
      { text: '$150,000, the average of the two', correct: false, why: 'Averaging makes no sense: each control alone already saves $300,000.' },
      { text: '$700,000, both savings plus the current loss', correct: false, why: 'Adding the loss to the savings mixes two different things and gives a figure nobody could achieve.' }
    ] } },
    { h: 'What counts as a cost of theft?' },
    { exercise: { type: 'multi', prompt: 'You\'re estimating the yearly cost of trailer theft. What belongs in it? Select all that apply.', options: [
      { text: 'The increase in the insurance premium after the claims', correct: true, why: 'Claims raise future premiums, a real cost the thefts cause.' },
      { text: 'Customer penalties and the account you lost', correct: true, why: 'Lost business caused by the thefts is part of what they cost you.' },
      { text: 'Staff time spent on police, insurer and customer calls', correct: true, why: 'Hours on each case are paid time taken from other work.' },
      { text: 'The cost of the controls you already run and will keep anyway', correct: false, why: 'Those costs don\'t change with or without the thefts, so they don\'t belong in the loss.' },
      { text: 'Losses from another terminal\'s incidents', correct: false, why: 'Mixing in other sites inflates this case; estimate each site\'s risk on its own data.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A $40,000-a-year control cuts expected loss from $200,000 to $120,000. What is the net yearly benefit?', o: ['$40,000', '$80,000', '$160,000', '$120,000'], a: 0, e: 'The reduction is $200,000 − $120,000 = $80,000, and the net is $80,000 − $40,000 = $40,000. $80,000 forgets the control\'s cost, $160,000 is the expected loss after the control plus its cost, and $120,000 is the expected loss after.' },
    { t: 'scenario', q: 'A budget case shows fence savings of $240,000 and guard savings of $300,000 against a $360,000 yearly loss. The CFO adds them: $540,000. What is wrong?', o: ['Savings can\'t exceed the $360,000 total loss', 'The guard should be dropped, as it costs most', 'Savings should be shown monthly, not yearly', 'Fences don\'t reduce losses as much as guards'], a: 0, e: 'The two controls overlap: together they can save at most the whole $360,000, so estimate the pair as one option. Dropping the guard, monthly figures or comparing fences with guards don\'t fix the double counting.' }
  ],
  takeaways: ['Spread one-time costs over the equipment\'s life to get an annual cost.', 'Never add savings from controls that stop the same losses.'],
  tips: ['Show a cautious case as well as the expected one.'],
  mistakes: ['Claiming savings larger than the total loss.']
});
repairExercise('secexpert.m5.l4', '4 fuel theft events a year', { why: {
  '$10,500': 'Three prevented events save 3 × $6,500 = $19,500; minus the $9,000 cost leaves $10,500 a year.',
  '$26,000': 'That is the whole current loss (4 × $6,500), not the benefit after paying for the caps.',
  '−$2,500': 'That counts only one prevented theft ($6,500 − $9,000); the caps are expected to stop three.'
} });
