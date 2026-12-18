/* ===========================================================================
   AUDIT: SECURITY BEGINNER (Security Fundamentals), December 2026
   Beginner-clarity, accuracy and depth pass over the fourteen Security
   Fundamentals lessons. Runs after the lesson depth module and uses the
   audit helpers (src/03zzz9z0-audit-helpers.js):
   - repairExercise: fuller "why" feedback on every short explanation,
     a third real category on two-way sorts, more plausible wrong options
     on multi-selects;
   - fixText: duplicate takeaways and tips in "How Cargo Theft Happens";
   - deepen2: thirteen lessons (all but security.m2.l1, deepened earlier)
     get why-it-matters sections, a worked call or before/after, a visual,
     a common confusion cleared up, three practice exercises, two scenario
     checks, and new takeaways, tips and mistakes.
   Existing questions keep their positions; new checks go at the end.
   Every company, person, unit, seal, phone number, amount and domain
   (.example) is invented for training.
   =========================================================================== */

/* ---------- Exercise repairs ---------- */
repairExercise('security.m1.l2', 'Sort each message: likely legitimate', {
  categories: ['Likely legitimate', 'Suspicious: verify', 'Suspicious: refuse and report'],
  answers: { 'Call from someone claiming to be IT': 'Suspicious: refuse and report' },
  why: {
    'WhatsApp from an unknown number': 'An unknown number on a new channel asking for a live location: check with Sam through the company directory first.',
    'Call from someone claiming to be IT': 'No check makes it OK to read out a sign-in code, so refuse, end the call and report it.',
    'Shop service writer calls': 'A known contact on the number you have on file, about a unit you sent there today: routine business.'
  },
  addItems: [
    { text: 'Text from "the owner": "Buy five $200 gift cards and send me the codes. Keep this between us."', answer: 'Suspicious: refuse and report', why: 'Gift cards plus secrecy is a classic scam; no real owner pays bills this way, so refuse and report it.' },
    { text: 'Caller says they\'re the fuel card company and need a driver\'s PIN to "unlock" the card', answer: 'Suspicious: refuse and report', why: 'A PIN is never given out by phone; refuse, then check the card with your own card admin.' }
  ]
});

repairExercise('security.m2.l1', 'Which type of theft is each?', {
  why: {
    'Loaded trailer taken from an unsecured lot': 'The whole trailer, load and all, is taken from where it was parked.',
    '6 of 24 pallets missing': 'Only part of the load is missing, which is pilferage, often taken during a stop.',
    'Someone using a fake carrier identity': 'Posing as your carrier so the shipper hands over the freight is a fictitious pickup.',
    'Tractor and trailer taken while the driver eats': 'The whole rig is driven away from a stop, which is straight theft.'
  }
});

repairExercise('security.m2.l1', 'A high-value load picks up Friday afternoon', {
  why: {
    'Driver leaves with full fuel and enough hours': 'With full fuel and hours the driver never has to stop inside the red zone, where thieves wait.',
    'First stop at a secure, lit lot': 'A secure, lit lot beyond the red zone puts the first stop where following thieves have usually given up.',
    'Check-in calls at set points': 'Planned check-ins mean a missed call is noticed within the hour, not the next morning.',
    'Share the route on social media': 'Posting the route tells thieves exactly where a high-value load will be, and when.'
  },
  addOptions: [
    { text: 'Fuel at the first truck stop after pickup, where diesel is cheaper', correct: false, why: 'A fuel stop just after pickup is exactly the red-zone stop thieves wait for; fuel before pickup instead.' },
    { text: 'Let the driver rest at a quiet lot near the shipper before the long run', correct: false, why: 'A quiet lot close to the shipper is the riskiest place to park a high-value load.' }
  ]
});

repairExercise('security.m2.l1', 'A shipper calls: a driver from', {
  why: {
    'Ask them not to load and call security': 'An undispatched truck is a fictitious pickup until proven otherwise, so the freight stays put while security checks.',
    'Tell them to load it; maybe dispatch forgot': 'Once loaded, the freight is gone if it is a theft; check your own records before anything moves.',
    'Ask the driver for their company ID': 'An ID card is easy to fake and proves nothing about who dispatched the truck.',
    'Call the number the driver gives': 'A number from the driver may reach an accomplice; use the numbers in your own records.'
  }
});

repairExercise('security.m3.l1', 'Sort each message.', {
  categories: ['Likely phishing', 'Likely fine', 'Check first'],
  why: {
    '"Your fuel card is suspended': 'An unknown sender, a one-hour deadline and a login link together are the classic phishing pattern.',
    'A rate con you asked for': 'You expected it, it comes from the broker\'s usual address, and it is a normal PDF.',
    'An invoice ZIP from a vendor you never use': 'An unexpected ZIP from a company you don\'t deal with is a common way to deliver malware.',
    'A text asking you to buy gift cards': 'Requests to buy gift cards for a boss are a well-known scam; no real CEO pays this way.'
  },
  addItems: [
    { text: 'A rate con from a known broker\'s usual address, for a load nobody on your desk booked', answer: 'Check first', why: 'The sender looks right but the load is unexpected; call the broker on a number you already have.' },
    { text: 'Your fuel card provider\'s usual address says a new statement is ready, with a "view statement" link', answer: 'Check first', why: 'It may be real, but open the portal from your own bookmark instead of the link to be safe.' }
  ]
});

repairExercise('security.m3.l2', 'Good practice or risk?', {
  categories: ['Good practice', 'Risk', 'Takeover sign: tell IT'],
  why: {
    'A different passphrase for email and the TMS': 'Each system has its own long passphrase, kept in the approved manager, so one leak opens nothing else.',
    'Approving a sign-in prompt': 'Approving lets in whoever has your password; deny it and report it instead.',
    'Reading your sign-in code': 'Real IT never asks for your code; reading it out hands over your account.',
    'Turning on two-step sign-in': 'A second step blocks most attacks that use a stolen or leaked password.'
  },
  addItems: [
    { text: 'An inbox rule you didn\'t create, forwarding mail to an outside address', answer: 'Takeover sign: tell IT', why: 'Attackers add forwarding rules to read your mail quietly; tell IT right away.' },
    { text: 'Password reset emails you didn\'t ask for, three times this week', answer: 'Takeover sign: tell IT', why: 'Someone is trying to get into your account; IT can check it and lock it down.' }
  ]
});

repairExercise('security.m3.l4', 'Should you share it?', {
  categories: ['Share (minimum, verified)', 'Don\'t share; escalate', 'Connect them instead'],
  answers: { 'Connecting the shop fixing T-122': 'Connect them instead' },
  why: {
    'Connecting the shop fixing T-122': 'The shop and the driver can talk without the driver\'s personal number leaving the company.',
    'A driver\'s home address to a caller': 'An unverified outsider asking for a home address goes to your manager or legal, not the desk.',
    'A driver\'s pay rate to another driver': 'Pay is payroll data; it is not shared with coworkers, whatever the reason.',
    'A truck\'s location to the verified tow': 'The tow company you dispatched needs the exact location to do the job, so share it.'
  },
  addItems: [
    { text: 'A tire vendor wants the driver\'s cell number to call about arrival time', answer: 'Connect them instead', why: 'Set up a three-way call or relay the time yourself; the vendor doesn\'t need to keep the number.' },
    { text: 'The unit number and complaint to the shop you booked for the repair', answer: 'Share (minimum, verified)', why: 'The booked shop needs the unit and the complaint to do the work.' }
  ]
});

repairExercise('security.m4.l1', 'Which transactions should you flag?', {
  why: {
    '260 gallons on a truck with 200-gallon tanks': 'More fuel than both tanks hold in one fill; unless the receipt shows a separate reefer line, some went elsewhere.',
    'Gasoline purchase on a diesel tractor': 'A diesel tractor never needs gasoline, so the fuel went into some other vehicle.',
    'Purchase 200 miles from where': 'The card was used where the truck wasn\'t, a strong sign the card was copied.'
  },
  addOptions: [
    { text: 'A 140-gallon diesel fill plus 25 gallons of reefer fuel at the same stop', correct: false, why: 'Reefer fuel goes into the trailer unit\'s own tank, so two lines at one stop are normal.' },
    { text: 'Two fills on one day, 450 miles apart, each matching the truck\'s GPS', correct: false, why: 'The truck drove between them and the GPS matches both, so this is a normal long day.' }
  ]
});

repairExercise('security.m4.l2', 'Sort each situation.', {
  categories: ['Secure', 'Fix or report', 'Call security now'],
  why: {
    'Shop side door propped open': 'A propped door lets anyone skip the front desk; close it and report it.',
    'Tractor keys in a locked box': 'Locked away and logged, so you always know who has which key.',
    'Bills of lading for tonight': 'Load details visible from the lobby tell a stranger what is worth stealing tonight.',
    'Vendor technician signed in': 'Signed in, badged and booked: this is how a visitor should look.'
  },
  addItems: [
    { text: 'A person in the yard who won\'t say who they are visiting', answer: 'Call security now', why: 'Don\'t argue or block them; someone who refuses to identify themselves is a job for security.' },
    { text: 'Two tractor keys missing from the locked box, with no sign-out entry', answer: 'Call security now', why: 'Missing keys may mean a truck can be driven away tonight; security and maintenance need to know at once.' }
  ]
});

repairExercise('security.m4.l4', 'Which belong in your report about a suspicious caller?', {
  why: {
    'Time of the call and the caller\'s number': 'Time and number let security match your call with other reports and phone records.',
    'Your guess about which colleague leaked': 'A guess can wrongly accuse someone; report facts, and raise concerns about a colleague with HR or an ethics line.',
    'What you did in response': 'Security needs to know whether you refused, shared anything or called anyone back.'
  },
  addOptions: [
    { text: 'Your guess at which theft gang the caller works for', correct: false, why: 'A guess can send security the wrong way; give the facts and let them link the reports.' },
    { text: 'Only the parts of the call where you followed procedure', correct: false, why: 'Leaving out a slip hides the fact security most needs; include anything you shared.' }
  ]
});

/* ---------- Duplicate takeaway and tip left by the earlier depth pass ---------- */
fixText('security.m2.l1', 'Know the types: straight theft, pilferage, fictitious pickup, identity theft.', 'Thieves look for the easy target: a parked, unwatched, high-value load.');
fixText('security.m2.l1', 'Keep a list of secure, gated lots on your main lanes.', 'Before a holiday weekend, check where every loaded trailer will sit and who can see it.');

/* ---------- Module 1: Verify Before You Share ---------- */
deepen2('security.m1.l1', {
  minutes: 22,
  body: [
    { h: 'Why one small detail matters' },
    `A thief rarely gets everything from one person. They collect pieces: a lane and pickup day from a load board, a driver's name and truck photo from social media, a parking spot from a chatty call to a shop, and finally a seal number from the desk. Each piece looks harmless on its own. Together they let someone walk up to the right trailer, swap its seal, or turn up at a shipper looking exactly like your driver. That is why "just the city" or "just the unit number" still counts.`,
    { ig: 'process', icon: 'search', title: 'How a thief builds the picture', items: [
      { icon: 'grid', t: 'Load board', d: 'Lane, pickup day, sometimes your company name' },
      { icon: 'users', t: 'Social media', d: 'Driver name, truck photos, "heading to Memphis!"' },
      { icon: 'phone', t: 'A call to a shop or yard', d: '"Is T-214 still parked out back?"' },
      { icon: 'message', t: 'A call to you', d: 'The last missing piece: a seal number or the exact lot' },
      { icon: 'truck', t: 'The theft', d: 'A swapped seal, a stolen trailer or a fake pickup' }
    ], note: 'Every step depends on someone answering a question without checking who asked.' },
    { h: 'Common confusion: "But they knew everything"' },
    `New coordinators often think a caller who knows the driver's name, the unit, the trailer and the pickup time must be genuine. Knowing details is not proof, because each detail can be collected the way the picture above shows. Proof comes from **a channel you control**: you dial the number in the driver file, or the message comes from the assigned truck's ELD unit. The question is never "do they sound right?" but "did I reach them, or did they reach me?"`,
    { h: 'Worked example: the "receiver" asks where the truck is' },
    { tabs: [
      { label: 'Shares too fast', body: [
        { dialog: [['Caller', 'Hi, this is Dana at Ridgeway Receiving (fictional). Your driver on T-214 is due here at 06:00. Where is the truck right now? We\'re planning the dock.'], ['Coordinator', 'Sure, it\'s parked at the drop yard off exit 12 tonight, trailer TR-618.'], ['note', 'Nobody checked the caller ID against the receiver\'s number on file. The caller now knows the trailer, the lot and the night it sits there.']] }
      ] },
      { label: 'Verifies first', body: [
        { dialog: [['Caller', 'Hi, this is Dana at Ridgeway Receiving. Your driver on T-214 is due here at 06:00. Where is the truck right now?'], ['Coordinator', 'Thanks for calling. I\'ll call you straight back on the receiving number we have on file.'], ['Coordinator', '(after the callback reaches the real Dana) T-214 is on schedule; ETA 05:40.'], ['note', 'Even after verifying, the coordinator gives status, not location. A receiver needs to know when the truck arrives, not where the trailer sleeps.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Sort, verify and share the minimum',
  practice: [
    { h: '1. Sort the information' },
    { exercise: { type: 'classify', prompt: 'Which level is each piece of information?', categories: ['Public', 'Internal', 'Sensitive', 'Never share'], items: [
      { text: 'The company\'s main office phone number', answer: 'Public', why: 'It is printed on the website and the trucks, so sharing it gives nobody an advantage.' },
      { text: 'The name of the shop that services your trailers', answer: 'Internal', why: 'Fine for staff and known partners, but a stranger could use it to pose as that shop.' },
      { text: 'Unit numbers on today\'s dispatch board', answer: 'Internal', why: 'Staff use them all day, but outsiders should not get a list of which trucks are working.' },
      { text: 'Where loaded trailer TR-618 is parked tonight', answer: 'Sensitive', why: 'The live location of a loaded trailer goes only to a verified person who needs it for this job.' },
      { text: 'The seal number on a loaded trailer', answer: 'Sensitive', why: 'With the seal number a thief can fit a matching fake seal, so only verified people who need it get it.' },
      { text: 'A driver\'s fuel card PIN', answer: 'Never share', why: 'A PIN goes to the driver only through the company process, never by phone, text or email.' },
      { text: 'The six-digit sign-in code on your phone', answer: 'Never share', why: 'A sign-in code lets someone into your account; nobody legitimate, not even IT, asks for it.' }
    ] } },
    { h: '2. Put the callback in order' },
    { exercise: { type: 'order', prompt: 'A caller asks where a loaded trailer is parked. Put the callback rule in order.', items: ['Pause and write down the caller\'s number and exact words', 'Look up the driver\'s number in the driver file', 'Call back on the number from the file', 'Have the real driver confirm the request', 'Share only what this job needs'] } },
    { h: '3. Pick the strongest check' },
    { exercise: { type: 'choose', prompt: 'A caller says "It\'s Ana in T-305" and asks where her next pickup is. Which check gives you the most confidence?', options: [
      { text: 'Calling Ana back on the number in her driver file', correct: true, why: 'You chose the number, so you reach the real Ana. This is the strongest of the four checks.' },
      { text: 'An ELD message from T-305 saying "this is Ana"', correct: false, why: 'Good, but it proves the message came from the truck, not who is sitting in it.' },
      { text: 'Ana correctly names her last load number', correct: false, why: 'Medium at best: a load number can be learned from an earlier call or a load board.' },
      { text: 'Caller ID shows "Ana T-305" and her usual number', correct: false, why: 'Weak: caller ID can be spoofed to show any name and number.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A caller says they\'re from the shop booked to fix T-214 tomorrow and asks where TR-618 is parked "to plan the tow". Caller ID doesn\'t match the shop\'s number in your vendor file. You:', o: ['Give the lot, since the booking details they quoted are right', 'Share the city only, since the shop expects the unit anyway', 'Call the shop back on the number in your vendor file', 'Ask them to email the request from the shop\'s address'], a: 2, e: 'A caller who knows the booking is still not verified: details can be collected. Calling back on the number in your file reaches the real shop. The city still narrows a thief\'s search, and an email can come from a look-alike or hacked address.' },
    { t: 'mc', q: 'An unverified caller asks four things. Which one can you answer right away?', o: ['Which trucks are working on today\'s dispatch board', 'The main office number for billing questions', 'Which shop services your trailers', 'What time T-214 usually leaves the yard'], a: 1, e: 'The main office number is public. Unit numbers on the board and your vendors are internal (staff and known partners only), and a truck\'s usual departure time is sensitive: it tells a thief when to be waiting.' }
  ],
  takeaways: ['Thieves build a picture from small pieces; every "harmless" detail counts.', 'Knowing details is not proof. A channel you control is.'],
  tips: ['Give status (on time, ETA) instead of location when status is all the caller needs.'],
  mistakes: ['Treating a caller who knows the unit, trailer and driver name as verified.']
});

/* ---------- Module 1: Impersonation and Social Engineering ---------- */
deepen2('security.m1.l2', {
  minutes: 22,
  body: [
    { h: 'Why it works on good people' },
    `[[Social engineering]] doesn't target careless people. It targets helpful ones. A coordinator who wants to keep loads moving, please customers and help a driver in trouble is exactly who an impersonator wants on the phone. The attacker's plan is to make checking feel rude or slow: a stressed driver, an angry "manager", a customer about to cancel. When a request makes you feel you must act **right now**, that feeling is the signal to slow down.`,
    { ig: 'scale', icon: 'alert', title: 'How much checking does a request need?', stops: [
      { t: 'Routine', d: 'Expected message, known sender, normal content (an ELD status, a shop estimate you were waiting for).', tone: 'success' },
      { t: 'Check first', d: 'Unknown number or new channel, or it asks for a location, seal number or load details.', tone: 'warning' },
      { t: 'Stop and verify', d: 'Changed details: a new bank account, pickup or delivery address, or phone number.', tone: 'warning' },
      { t: 'Refuse and report', d: 'Asks for a password, sign-in code or PIN, or for gift cards and secrecy.', tone: 'critical' }
    ], note: 'The more a request asks you to change or hand over, the more checking it needs.' },
    { h: 'Worked example: the "manager" on WhatsApp' },
    { dialog: [
      ['WhatsApp, unknown number', 'Hi it\'s Rob Hale (ops manager). In a customer meeting, can\'t talk. Need the pickup number and dock time for the Rivermill load tomorrow, customer is asking. Quick please.'],
      ['Coordinator', '(thinks) Rob is a real manager, but this is a number I don\'t have, a new channel and a rush. Pickup details are sensitive.'],
      ['Coordinator', 'Hi, I\'ll send that to your company email now.'],
      ['note', 'The coordinator emails Rob at the address in the company directory and messages him on the company chat. Rob replies an hour later: he never sent it. The coordinator screenshots the WhatsApp with the number showing and reports it to security, who warn the other dispatchers. A pickup number is what a thief needs for a fictitious pickup.']
    ] },
    { h: 'Common confusion: "It came from their real address"' },
    `A message from a partner's real email address or phone number is not automatically safe. Email accounts get hacked, and a hacked vendor mailbox sends payment changes from the genuine address, often as a reply inside a real invoice thread. That is why the rule for changed details is about **the channel you use to check**, not the channel the request came in on: call a number you already had before the message arrived.`
  ],
  practiceTitle: 'Recognize and respond',
  practice: [
    { h: '1. Name the impersonation' },
    { exercise: { type: 'classify', prompt: 'Which kind of impersonation is each message?', categories: ['Fake driver', 'Fake vendor', 'Fake IT support', 'Fake broker or shipper'], items: [
      { text: '"My phone died, I\'m on a friend\'s phone. What\'s the gate code at the drop yard?"', answer: 'Fake driver', why: 'A borrowed phone plus a request for access is the classic opening of a driver impersonation.' },
      { text: 'Text from "Carlos, T-305": "New number, save it. Send my next pickup address here."', answer: 'Fake driver', why: 'A new number plus a request for load details needs a callback on the number in the driver file.' },
      { text: '"We moved banks. Please pay invoice 5120 to the new account below."', answer: 'Fake vendor', why: 'New payment details on an invoice is business email compromise, aimed at accounts payable.' },
      { text: '"Help desk here. Read me the code that just came to your phone."', answer: 'Fake IT support', why: 'Real IT never needs your sign-in code; asking for it is the giveaway.' },
      { text: '"Your password expires today. Sign in on this page to keep your access."', answer: 'Fake IT support', why: 'A sign-in link posing as IT is fake IT support by email, aiming to steal your password.' },
      { text: '"The receiver moved. Deliver load 7731 to our other warehouse 30 miles away."', answer: 'Fake broker or shipper', why: 'A last-minute delivery change from an unverified "broker" can send the load straight to thieves.' },
      { text: '"Shipper here. Your driver should pick up at our overflow lot instead of the main gate."', answer: 'Fake broker or shipper', why: 'A changed pickup place from an unverified contact can lead a loaded truck to people waiting for it.' }
    ] } },
    { h: '2. Respond in the right order' },
    { exercise: { type: 'order', prompt: 'An email asks you to send a trailer\'s location to a "new dispatcher". Put your response in order.', items: ['Don\'t reply, click or send anything', 'Verify through a channel you already trust, such as the company directory', 'Save the evidence: the email with its full sender address', 'Report it to security the same day'] } },
    { h: '3. Spot the red flags' },
    { exercise: { type: 'multi', prompt: 'A call: "This is Officer Grant, state police. I need T-411\'s exact location right now, and don\'t tell dispatch, it could tip off a suspect." Which red flags are there? Select all that apply.', options: [
      { text: 'Authority used to stop you from checking', correct: true, why: 'A police title is used to make checking feel wrong; real officers expect you to follow your company\'s process.' },
      { text: 'Secrecy: "don\'t tell dispatch"', correct: true, why: 'Being told to keep something from your own team is a classic pressure tactic.' },
      { text: 'Urgency: "right now"', correct: true, why: 'A rush leaves no time for a callback, which is exactly what the caller wants.' },
      { text: 'The caller gave a name and a rank', correct: false, why: 'Real officers give their name too; a name is neither proof nor a red flag on its own.' },
      { text: 'The call came during office hours', correct: false, why: 'The time of day says nothing here; attackers call at any hour, busy or quiet.' }
    ] } },
    { callout: { kind: 'info', title: 'Police requests', text: 'Requests from law enforcement for driver or location data go to management or legal, who can verify them. You can take the caller\'s name, agency and callback number and pass them on.' } }
  ],
  checks: [
    { t: 'scenario', q: 'Your fuel card provider\'s real email address sends "updated remittance details" as a reply in last month\'s invoice thread. What does that tell you?', o: ['It could still be fraud: their mailbox may be hacked', 'It is safe, because the address matches your vendor file', 'It is safe if the invoice number and amount are correct', 'It is fraud for certain, so delete it and move on'], a: 0, e: 'Hacked mailboxes send payment changes from the genuine address, often inside a real thread, so the address and invoice details prove nothing. Pass it to accounts payable to verify on a number you already had. Deleting it destroys evidence and assumes something you haven\'t checked.' },
    { t: 'wwyd', q: 'A WhatsApp from an unknown number: "It\'s Rob, ops manager, in a meeting. Send me tomorrow\'s pickup number for the Rivermill load, quick." You:', o: ['Reply with a question that only the real Rob could answer', 'Send it, since Rob is a real manager at your company', 'Contact Rob through the company directory or chat first', 'Send it, but tell Rob afterwards so he knows you did'], a: 2, e: 'A known name on an unknown number, plus a rush, needs checking through a channel you already trust. Quiz questions can be answered from leaked details, and sending first, even with a note afterwards, hands a pickup number to whoever holds that phone.' }
  ],
  takeaways: ['Helpful people are the target; feeling rushed is the warning sign.', 'A message from a real address can still be fraud. Check on a number you already had.'],
  tips: ['Ask yourself: did this request arrive on a channel I chose, or one the sender chose?'],
  mistakes: ['Asking a "quiz" question instead of calling back on a known number.']
});

/* ---------- Module 1: Protecting Driver and Company Information ---------- */
deepen2('security.m1.l3', {
  minutes: 20,
  body: [
    { h: 'Why it matters' },
    `A driver's home address in the wrong hands can mean a stranger at their door. A live map posted in a 60-person chat can put a high-value load in front of someone who passes it on. Leaks also cost the company: lost customer trust, cargo claims and, for some personal data, legal duties to notify the people affected. Most leaks are not hacks. They are helpful people sharing a little too much, in a channel that was too wide.`,
    { ig: 'process', icon: 'lock', title: 'Three questions before you share', items: [
      { icon: 'user', t: 'Who?', d: 'Is this person verified and part of this job?' },
      { icon: 'filter', t: 'What?', d: 'The minimum this job needs, nothing extra' },
      { icon: 'message', t: 'Where?', d: 'A company channel with the fewest people who need it' }
    ], note: 'If any answer is "not sure", connect people instead of handing out details, or escalate.' },
    { h: 'Worked example: the tow request, two ways' },
    { tabs: [
      { label: 'Over-shares', body: [
        { msg: { kind: 'bad', title: 'Text to the tow company', text: 'T-411 broke down at mile 212 I-40 EB. Driver Dana, cell 555-0142. Trailer has $380k of phones, next pickup Albuquerque 08:00. Driver lives in Tucumcari if you need a ride home for them.' } },
        { ul: ['Personal cell, home town and cargo value: none of it helps the tow.', 'The next pickup tells a stranger where the driver will be tomorrow.'] }
      ] },
      { label: 'Need to know', body: [
        { msg: { kind: 'good', title: 'Text to the tow company', text: 'T-411, tractor with a loaded 53\' trailer, I-40 eastbound mile 212, right shoulder, hazards on. Driver will meet you at the cab. Call the desk at 555-0100 and I\'ll connect you to the driver. PO to follow.' } },
        { ul: ['Exact location, what to tow, who meets them and how to reach the desk.', 'The tow company can do the whole job with this.'] }
      ] }
    ] },
    { h: 'Common confusion: "It\'s internal, so it\'s fine"' },
    `"Internal" is not the same as "need to know". A company chat with drivers, office staff and shop techs is internal, but most of them have no reason to see where a high-value load is parked tonight. Phones get lost, screenshots get forwarded, and people leave the company. Send sensitive details to the people working the problem, not to everyone who could technically see them.`
  ],
  practiceTitle: 'Share the minimum',
  practice: [
    { h: '1. Brief the tow' },
    { exercise: { type: 'multi', prompt: 'A tow company you dispatched is on the way to T-411. Which details do you give them? Select all that apply.', options: [
      { text: 'Exact location: road, direction and mile marker', correct: true, why: 'The tow can\'t find the truck without it, so the exact location is the core of the job.' },
      { text: 'Unit number and what is wrong with it', correct: true, why: 'They need to know what they are towing and how, for example a loaded tractor with a dead engine.' },
      { text: 'Who will meet them and the desk\'s number', correct: true, why: 'A contact lets them coordinate on arrival without getting the driver\'s personal number.' },
      { text: 'The load\'s value, "for insurance"', correct: false, why: 'Cargo value goes through the company\'s insurer if needed; the tow driver doesn\'t need it.' },
      { text: 'The driver\'s next pickup and delivery times', correct: false, why: 'Future stops tell a stranger where the driver and load will be; they have nothing to do with the tow.' }
    ] } },
    { h: '2. Clean up the group message' },
    { exercise: { type: 'choose', prompt: 'You need help finding a tire for T-208 tonight. Which message do you post in the 40-person shop and vendor group?', options: [
      { text: '"T-208 needs a 295/75R22.5 drive tire near I-70 exit 156 tonight. Who can help? Call the desk."', correct: true, why: 'It says what is needed and the general area, and keeps driver and cargo details out of a wide group.' },
      { text: '"T-208 at the I-70 exit 156 truck stop, driver Luis 555-0177, hauling $250k of TVs, needs a tire."', correct: false, why: 'The driver\'s number and the cargo value help nobody fix a tire and put both at risk in a wide group.' },
      { text: '"Anyone near the driver of T-208? Send me your live location and I\'ll forward theirs."', correct: false, why: 'Swapping live locations in a group spreads the most sensitive detail of all.' },
      { text: '"Need a tire tonight, DM me for details."', correct: false, why: 'Too little: vendors can\'t tell if they can help, so you lose time on a road call.' }
    ] } },
    { h: '3. Night desk logins' },
    { exercise: { type: 'multi', prompt: 'You\'re covering the night desk. Which login habits are right? Select all that apply.', options: [
      { text: 'Sign in to the TMS with your own account', correct: true, why: 'Your own login records what you did and can be switched off for you alone.' },
      { text: 'Lock the screen when you walk to the printer', correct: true, why: 'A live map left open shows every truck to anyone passing the desk.' },
      { text: 'Log out of the shared PC at the end of the shift', correct: true, why: 'The next person should not inherit your access or your open sessions.' },
      { text: 'Use the day dispatcher\'s login because it has the right filters', correct: false, why: 'Shared logins hide who did what; ask IT for the access you need.' },
      { text: 'Keep the fuel card portal password on a note under the keyboard', correct: false, why: 'Anyone who lifts the keyboard gets the password; use the approved password manager.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'A mobile mechanic on the way to T-118 asks for the driver\'s personal cell "so I can call when I\'m close". You:', o: ['Text the mechanic the driver\'s cell number', 'Offer a three-way call, or relay the ETA yourself', 'Give the cell, then tell the driver to expect a call', 'Give the mechanic the driver\'s home town instead'], a: 1, e: 'A three-way call, or you relaying the ETA, connects them without the driver\'s personal number leaving the company. Telling the driver afterwards doesn\'t undo the share, and a home town is personal data the mechanic doesn\'t need at all.' },
    { t: 'scenario', q: 'A coworker wants to post TR-540\'s lot and seal number in the 60-person company chat "so everyone knows". Why is that a problem when the chat is internal?', o: ['Internal chats are slower than email for urgent loads', 'Sensitive details go only to people working the job', 'Seal numbers are public anyway, so posting adds nothing', 'It is only a problem if outside vendors are in the chat'], a: 1, e: '"Internal" is not "need to know". Most of the 60 people don\'t need the lot or the seal, and any lost phone or forwarded screenshot can leak them. Seal numbers are sensitive, not public, and staff alone are still far too wide an audience.' }
  ],
  takeaways: ['Ask who, what and where before you share.', 'Internal is not the same as need to know.'],
  tips: ['When a vendor asks for a driver\'s number, offer to connect them instead.'],
  mistakes: ['Giving cargo value or the next pickup to a vendor who only needs a location.']
});

/* ---------- Module 2: Seals and Discrepancies ---------- */
deepen2('security.m2.l2', {
  minutes: 21,
  body: [
    { h: 'Why the seal number matters' },
    `The seal number is the trailer's proof of custody. When it matches the BOL at delivery, everyone accepts that the doors stayed shut since loading. When it doesn't, the question becomes **where** the doors were opened, and that affects who pays for any shortage. A shortage behind an intact, matching seal usually points back to the count at loading. A shortage behind a broken or different seal points at the trip, and the carrier may end up owning the cargo claim. A record of seal checks at each stop narrows the gap from "somewhere in 900 miles" to "at one lot, between 14:10 and 15:00".`,
    { h: 'Seal types in plain words' },
    { table: { head: ['Seal', 'What it is', 'Typical use'], rows: [
      ['Bolt seal', 'A steel bolt and a locking barrel; it must be cut off with bolt cutters', 'High-value and cross-border loads; many meet ISO 17712 "H"'],
      ['Cable seal', 'A steel cable pulled tight through a locking body', 'Doors where a bolt won\'t fit; some meet ISO 17712'],
      ['Plastic or metal strip seal', 'A numbered strip that tears or snaps when removed', 'Lower-value loads and internal moves; shows tampering but is easy to break']
    ] } },
    { callout: { kind: 'info', title: 'Common confusion: "The seal is fine, so the load is fine"', text: 'An intact seal with the right number means the doors were very likely not opened. It doesn\'t prove the count was right at loading, and it doesn\'t catch doors whose hinges or hardware were removed and refitted. That is why View includes the door hardware, not only the seal.' } },
    { h: 'Worked example: the check after a stop' },
    { dialog: [
      ['Driver', 'Back at the truck after my 30-minute break. Seal check done: it reads HS 2219844, matches the BOL. Tug and twist fine. Hinges look normal.'],
      ['Coordinator', 'Thanks. Logged: 15:02, rest area at mile 118, seal HS 2219844 intact. Safe trip.'],
      ['note', 'Thirty seconds of work. If the receiver later finds a different seal, this log shows the trailer was intact at 15:02, so the search starts after that stop.']
    ] }
  ],
  practiceTitle: 'Check, read and react',
  practice: [
    { h: '1. Which check finds it?' },
    { exercise: { type: 'classify', prompt: 'Which step of View, Verify, Tug, Twist catches each problem?', categories: ['View', 'Verify', 'Tug', 'Twist'], items: [
      { text: 'Fresh scratches and a bent hinge pin on the right-hand door', answer: 'View', why: 'Looking over the seal and the door hardware is what finds damage or signs of refitting.' },
      { text: 'Seal reads 0417321; the BOL says 0417382', answer: 'Verify', why: 'Comparing the number character by character with the BOL catches a swapped seal.' },
      { text: 'The BOL says HS 2219884 but the seal reads HS 2219844', answer: 'Verify', why: 'Two swapped digits are still a mismatch; only a character-by-character check catches it.' },
      { text: 'The bolt slides out of the barrel when pulled', answer: 'Tug', why: 'Pulling the seal shows whether it is really locked or was cut and pushed back together.' },
      { text: 'The barrel turns and starts to come loose', answer: 'Twist', why: 'Turning the seal shows whether its locking parts have been tampered with.' }
    ] } },
    { h: '2. What do you tell the driver?' },
    { exercise: { type: 'multi', prompt: 'At a fuel stop, a driver reports the seal on a loaded trailer is cut. Which instructions are right? Select all that apply.', options: [
      { text: 'Keep the doors shut and stay clear of them', correct: true, why: 'Opening or touching the doors can destroy evidence and could put the driver near whoever cut the seal.' },
      { text: 'Photograph the cut seal, the door hardware and the BOL', correct: true, why: 'Photos record the state before anything changes, for security, the police and the claim.' },
      { text: 'Stay with the truck unless it feels unsafe, and call in', correct: true, why: 'Security decides the next steps; moving only if it is unsafe keeps the scene as it was found.' },
      { text: 'Fit a spare seal so the load is protected for the rest of the trip', correct: false, why: 'A new seal without authorization hides the problem and breaks the record of where it happened.' },
      { text: 'Open the doors and count the pallets so the report is complete', correct: false, why: 'Nobody opens the trailer until security says so; the count can wait.' }
    ] } },
    { h: '3. Read the paperwork' },
    { exercise: { type: 'extract', sourceLabel: 'Pickup BOL and delivery receipt (fictional)', source: 'BOL at pickup: Trailer TR-540, Seal HS 2219844, 22 pallets\nDelivery receipt: Seal found HS 2219804, seal intact, 22 pallets counted\nDriver note: rest stop 14:10-14:40, seal not rechecked', fields: [
      { label: 'Seal number on the BOL', accept: ['HS 2219844', 'HS2219844', '2219844'] },
      { label: 'Seal number found at delivery', accept: ['HS 2219804', 'HS2219804', '2219804'] },
      { label: 'Do the numbers match? (yes/no)', accept: ['no'] }
    ] } },
    { accordion: [{ title: 'Show the answer', text: 'The seal found (HS 2219804) differs from the BOL (HS 2219844) in one digit. Even with all 22 pallets counted, it is a seal discrepancy: report it, keep the photos, and let security decide. Because the seal wasn\'t rechecked after the 14:10 stop, nobody can say where the swap happened.' }] }
  ],
  checks: [
    { t: 'scenario', q: 'At delivery the seal number matches the BOL and the seal is intact, but the receiver counts 2 pallets short. What does the matching seal mostly point to?', o: ['A theft during the trip that the seal check missed', 'A count problem at loading, before the seal went on', 'A receiver miscount, so the carrier can refuse the claim', 'A faulty seal that should be sent back to the maker'], a: 1, e: 'An intact seal with the right number means the doors very likely stayed shut, so the likely gap is the count at loading. It still gets noted on the delivery paperwork and reported. A theft on the trip would usually leave a broken or different seal, and nobody can decide on the spot that the receiver is wrong.' },
    { t: 'wwyd', q: 'A shop must open loaded trailer TR-540 (seal HS 2219844) to fix a reefer duct. Security approved it. What must the case notes show afterwards?', o: ['That the shop opened it, with the driver\'s signature', 'The old and new seal numbers, who approved it and when', 'The new seal number only, since the old one is gone now', 'A photo of the cargo, since seal numbers no longer matter'], a: 1, e: 'The record has to connect the old seal to the new one: both numbers, who approved it and when. With only the new number, the receiver sees a seal that doesn\'t match the BOL and nothing explains why. A signature or a cargo photo doesn\'t replace the seal record.' }
  ],
  takeaways: ['A seal record at each stop shows where a problem happened, which affects who owns the claim.', 'Intact and matching is good news, but it doesn\'t prove the count at loading.'],
  tips: ['Ask drivers to send a quick "seal checked, number matches" after every stop where the trailer was left alone.'],
  mistakes: ['Accepting a seal number that is "close enough": one digit off is a mismatch.']
});

/* ---------- Module 2: Driver Emergencies and Duress ---------- */
deepen2('security.m2.l3', {
  minutes: 21,
  body: [
    { h: 'Why your first words matter' },
    `In an emergency, the first minute decides a lot. A coordinator who starts with "Is the trailer OK?" tells the driver that the load comes first, and a driver who believes that may get out of the cab to check. Start with the driver: are they safe, where exactly are they, and does someone need to call 911 now? Everything about the truck and the cargo can wait until help is on the way.`,
    { h: 'Getting help to the right place' },
    `A 911 call goes to the dispatch center for the area **you** are calling from, not where the truck is. If you call from an office in Ohio for a truck in Nebraska, say so in your first sentence: "I'm calling for a truck driver in danger in Nebraska." The operator can often transfer you; if not, call the police for the truck's area directly. Have the location ready in this order:`,
    { ig: 'card', icon: 'pin', title: 'Location card for emergency services', form: 'Emergency location · T-410 (fictional)', rows: [
      ['State and road', 'Nebraska, I-80 westbound'], ['Mile marker or exit', 'Mile 301, rest area'], ['Nearest town', 'About 6 miles past the last exit sign the driver read'], ['GPS', 'Coordinates from the telematics map'],
      ['Truck', 'White tractor, T-410 on the doors'], ['Trailer', 'TR-532, 53\' dry van'], ['Driver', 'In the locked cab, phone on'], ['Threat', 'Two men at the rear doors, one with bolt cutters']
    ], note: 'Read it out in this order. The road description and the GPS together get police to the right truck fastest.' },
    { h: 'Worked example: a duress call, two ways' },
    { tabs: [
      { label: 'Gives it away', body: [
        { dialog: [['Driver', 'Yes sir. Everything is normal, dispatch. Unit T-140.'], ['Coordinator', 'T-140? You drive T-410. Are you OK? Is someone there with you?'], ['note', 'If someone is listening, the coordinator has just told them the driver signalled for help.']] }
      ] },
      { label: 'Stays normal', body: [
        { dialog: [['Driver', 'Yes sir. Everything is normal, dispatch. Unit T-140.'], ['Coordinator', 'Great, thanks. Call me when you\'re rolling.'], ['note', 'The call ends normally. Then: GPS check, 911 with the location card, security, and every time logged.']] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: "I\'m not sure it\'s duress"', text: 'You don\'t need to be sure. If the signs are there, escalate to security, and to 911 if anything suggests danger. A false alarm costs an awkward follow-up call; a missed duress call can cost a life.' } }
  ],
  practiceTitle: 'Life safety first',
  practice: [
    { h: '1. Duress sign, normal, or 911 now?' },
    { exercise: { type: 'classify', prompt: 'Sort what you hear on a call with a driver.', categories: ['Possible duress sign', 'Normal on its own', 'Emergency: 911 now'], items: [
      { text: 'A driver who always jokes answers "Yes sir, all fine, sir" and hangs up fast', answer: 'Possible duress sign', why: 'Sudden formality from a chatty driver is one of the listed signs; escalate after the call.' },
      { text: 'The driver gives a wrong unit number that you both know is wrong', answer: 'Possible duress sign', why: 'A false detail can be a deliberate signal; don\'t correct it on the call.' },
      { text: 'The driver sounds tired at 02:00 after a long day', answer: 'Normal on its own', why: 'Tiredness late at night is expected; on its own it is not a sign of duress.' },
      { text: 'The driver asks to call back after finishing a shower', answer: 'Normal on its own', why: 'An ordinary reason to call back later, with nothing else unusual, is not a warning sign.' },
      { text: '"Two men are pulling at my cab door and one has a knife"', answer: 'Emergency: 911 now', why: 'A direct threat to the driver is a 911 call right now, not something to analyse.' },
      { text: '"Someone is banging on my door saying they have a gun"', answer: 'Emergency: 911 now', why: 'A threat of a weapon is danger to life: 911 first, then security.' }
    ] } },
    { h: '2. The first minute, in order' },
    { exercise: { type: 'order', prompt: 'A driver calls: someone is trying to break into the trailer. Put your first steps in order.', items: ['Tell the driver to stay in the locked cab', 'Get 911 called, by the driver or by you', 'Give 911 the exact location, unit and trailer', 'Notify security, safety and dispatch', 'Log every call and its time'] } },
    { h: '3. What do you say first?' },
    { exercise: { type: 'choose', prompt: 'A driver calls from a dark rest area: "A pickup truck has parked behind my trailer twice now. Nobody got out." The driver has hours left to drive. What do you say first?', options: [
      { text: '"Are you safe right now? If you can, drive to a lit, busy stop and call me from there."', correct: true, why: 'Safety first, and moving to a safer place is right when the driver feels unsafe and can drive legally.' },
      { text: '"Go back and check the trailer doors so we know if they took anything."', correct: false, why: 'Getting out puts the driver next to strangers for the sake of cargo.' },
      { text: '"Get their plate number and send me a photo."', correct: false, why: 'Never ask a driver to follow, film or confront; they note details only if it is safe.' },
      { text: '"It\'s probably nothing. Call me if they get out."', correct: false, why: 'Brushing it off leaves the driver where they feel unsafe when they could move.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'You\'re in an office in Ohio. A driver in Nebraska can\'t call 911. When you dial 911, what do you say first?', o: ['That the emergency is in Nebraska, with the truck\'s exact location', 'Your company name and the load number, so 911 can look the truck up', 'The driver\'s name and phone number, so police can call them', 'That you need the Ohio state police to contact the driver'], a: 0, e: '911 reaches the center for where you are calling from, so say first that the emergency is in another state and give the exact location; the operator can often transfer you. A load number means nothing to police, a call to the driver may not be safe, and Ohio police can\'t reach a truck in Nebraska.' },
    { t: 'wwyd', q: 'A driver calls and uses the fleet\'s duress phrase: "Tell Maria the blue folder is ready." You:', o: ['Answer normally, end the call, then call security and 911', 'Ask the driver to repeat the phrase so you are sure', 'Ask, quietly, whether someone is in the cab with them right now', 'Call the driver back in ten minutes to check again'], a: 0, e: 'A duress phrase means the driver can\'t talk freely. Keep the call normal, then escalate at once with the GPS location. Asking them to repeat it or asking questions can tip off whoever is listening, and waiting ten minutes loses time the driver may not have.' }
  ],
  takeaways: ['Ask about the driver before the truck or the load.', '911 reaches the center where you are; give the truck\'s state and exact location first.', 'You don\'t need to be sure it\'s duress to escalate.'],
  tips: ['Keep a location card by the phone: state, road, direction, mile marker, GPS, unit, trailer, threat.'],
  mistakes: ['Correcting a wrong unit number on a call that may be a duress signal.']
});

/* ---------- Module 3: Spotting Phishing ---------- */
deepen2('security.m3.l1', {
  minutes: 21,
  body: [
    { h: 'Why trucking gets so much phishing' },
    `Trucking runs on email and texts from people you have never met: new brokers, shippers, vendors and drivers, all day, often in a hurry. Attackers copy that rhythm. A fake rate con or "invoice past due" fits right into a busy inbox. They usually want one of three things: your password (to read your email and learn your loads), malware on your computer, or a payment sent to the wrong account. Phishing by text is called [[Smishing|smishing]] and by phone [[Vishing|vishing]]; the signs are the same.`,
    { h: 'Read the real address' },
    `The display name is whatever the sender typed. The address shows where the mail really came from, and in that address the **end** decides: everything before the last part is a label its owner chose.`,
    { table: { head: ['What you see', 'Real domain', 'Safe?'], rows: [
      ['billing@northgatefreight.example', 'northgatefreight.example', 'Yes, if that is the broker\'s known domain'],
      ['billing@northgate-freight.example', 'northgate-freight.example', 'No: one hyphen makes a different domain'],
      ['billing@northgatefreight.example.secure-pay.example', 'secure-pay.example', 'No: the real name is at the end; the start is a decoy'],
      ['support@northqatefreight.example', 'northqatefreight.example', 'No: a "q" in place of the "g"']
    ] } },
    { callout: { kind: 'tip', title: 'Links follow the same rule', text: 'In https://northgatefreight.example.login-check.example/rates the site is login-check.example, not the broker. Hover over a link (or long-press on a phone) to see it before you click.' } },
    { h: 'Worked example: the "past due" invoice' },
    { dialog: [
      ['Email', 'From "Copperline Truck Repair" <ar@copperline-billing.example>: "Invoice 2291 is 30 days past due. Pay today via the link to avoid a service hold."'],
      ['Dispatcher', '(thinks) We do use Copperline, but the address in our vendor file is copperlinerepair.example. And we pay invoices through accounts payable, not through links.'],
      ['Dispatcher', '(calls Copperline on the number in the vendor file) Hi, did you send us a past-due notice for invoice 2291 today?'],
      ['Copperline', 'No, and we don\'t have an invoice 2291. Two other customers called about the same email this morning.'],
      ['note', 'The dispatcher reports it with the company\'s phishing method and tells accounts payable. Nothing was clicked.']
    ] },
    { callout: { kind: 'info', title: 'Common confusion: "The email knew our real invoice number"', text: 'Real details don\'t make a message safe. If a partner\'s mailbox was hacked, the attacker can see real invoices, loads and names. Judge what the message asks you to do (click a link, sign in, change bank details), not how much the sender seems to know.' } }
  ],
  practiceTitle: 'Read, check and report',
  practice: [
    { h: '1. Find the real domain' },
    { exercise: { type: 'extract', sourceLabel: 'Three addresses (fictional)', source: 'A: billing@northgatefreight.example.pay-now.example\nB: https://login.fuelcard.example.account-review.example/\nC: dispatch@rivermill.example', fields: [
      { label: 'Real domain of A', accept: ['pay-now.example'] },
      { label: 'Real domain of B', accept: ['account-review.example'] },
      { label: 'Real domain of C', accept: ['rivermill.example'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Read from the end. A ends in pay-now.example, so northgatefreight.example is only a label at the start. B ends in account-review.example; "login.fuelcard.example" in front of it is a decoy. C has nothing in front of rivermill.example, so that is its real domain.' }] },
    { h: '2. After a click' },
    { exercise: { type: 'order', prompt: 'You clicked a link and typed your password before noticing the page was fake. Put the next steps in order.', items: ['Stop typing and close the page', 'Call IT or security right away', 'Tell them exactly what you clicked and what you entered', 'Follow IT\'s steps to reset the password and sign out other sessions'] } },
    { h: '3. Warning signs on a rate con' },
    { exercise: { type: 'multi', prompt: 'A "rate con" email arrives. Which details are warning signs? Select all that apply.', options: [
      { text: 'Sent from a free webmail address instead of the broker\'s domain', correct: true, why: 'Brokerages send rate cons from their company domain; a free mailbox is easy for anyone to set up.' },
      { text: 'Attached as a ZIP that needs a password given in the email', correct: true, why: 'Password-protected ZIP files are used to slip malware past the company\'s email scanner.' },
      { text: 'For a load nobody on your desk booked', correct: true, why: 'An unexpected rate con is a reason to call the broker on a number you already have.' },
      { text: 'A PDF from the broker\'s usual address for a load you booked', correct: false, why: 'Expected, known sender, normal format: this is what a real rate con looks like.' },
      { text: 'It shows the broker\'s logo and office address', correct: false, why: 'Logos are easy to copy, so they prove nothing, but they are not a warning sign either.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'An email arrives from "Rivermill Logistics" <dispatch@rivermill.example.loads-portal.example>. What is the real sending domain?', o: ['rivermill.example', 'loads-portal.example', 'dispatch.rivermill.example', 'Rivermill Logistics'], a: 1, e: 'The end of the address decides: everything before loads-portal.example is a label its owner chose. "Rivermill Logistics" is only the display name, which anyone can type, and rivermill.example appears only as a decoy at the start.' },
    { t: 'wwyd', q: 'An email from your regular shop\'s real address mentions the actual repair on T-214 and asks you to "re-confirm your login" through a link. You:', o: ['Click it, since the repair details prove it\'s really the shop', 'Report it, and call the shop on the number in your file', 'Reply asking the shop whether the link is safe to use', 'Forward it to the shop manager\'s personal email to check'], a: 1, e: 'Real details and a real address can come from a hacked mailbox; a request to sign in through a link is the warning sign. Report it and check with the shop on a number you already have. Replying reaches whoever controls the mailbox, and forwarding spreads the link.' }
  ],
  takeaways: ['Judge the request, not how much the sender seems to know.', 'The real domain is at the end of the address or link.'],
  tips: ['When in doubt, type the site\'s address yourself or use your bookmark.'],
  mistakes: ['Trusting a message because it mentions a real load, invoice or repair.']
});

/* ---------- Module 3: Passwords, Sign-In Codes and Account Takeover ---------- */
deepen2('security.m3.l2', {
  minutes: 20,
  body: [
    { h: 'Why reuse is the big one' },
    `Websites get breached all the time, and lists of stolen email addresses and passwords are sold and shared. Attackers feed those lists into other sites automatically, trying the same pair everywhere. This is called **credential stuffing**. If your work password is the same as your password for a shopping site that leaked years ago, the attacker doesn't need to guess anything. That is why "unique" matters more than "complex".`,
    { h: 'What a good password looks like' },
    { table: { head: ['Example', 'Verdict', 'Why'], rows: [
      ['Summer2025!', 'Weak', 'Short and a common pattern (season, year, symbol), so it is guessed early'],
      ['Tr@ck1ng#7', 'Weak', 'Looks complex but is short, and swapping letters for symbols is predictable'],
      ['four random words, such as copper kettle midnight radish', 'Strong', 'Long, random, easy to type and hard to guess'],
      ['One strong passphrase for both email and the TMS', 'Risky', 'One leak opens both; every system needs its own']
    ] } },
    `Don't use the examples here. Let the company's password manager create and remember long, unique passwords for you, so you only remember one strong passphrase to open the manager. NIST, the U.S. standards body, recommends length over forced complexity and advises against forcing regular password changes unless there is a sign of compromise. Follow your company's rules where they differ.`,
    { h: 'Not all second steps are equal' },
    { ig: 'scale', icon: 'shield', title: 'Second steps, from weaker to strongest', stops: [
      { t: 'Text message code', d: 'Far better than a password alone, but a code can be phished, or the phone number moved to a thief\'s SIM card.', tone: 'warning' },
      { t: 'Authenticator app code or push', d: 'Better. A push that asks you to type a number shown on screen stops "just tap approve" tricks.', tone: 'info' },
      { t: 'Security key or passkey', d: 'Strongest: it only works on the real website, so a fake page can\'t use it.', tone: 'success' }
    ], note: 'Any second step is far better than none. Use the one your company provides.' },
    { h: 'Worked example: the "help desk" call' },
    { tabs: [
      { label: 'Gives the code', body: [
        { dialog: [['Caller', 'Hi, IT help desk. We\'re moving your fuel card portal account to the new system. You\'ll get a code by text, just read it to me.'], ['Coordinator', 'OK... it\'s 418 227.'], ['note', 'The caller already had the password from a phishing page. The code was the last piece. Within minutes, new cards are ordered in the portal and sent to a different address.']] }
      ] },
      { label: 'Refuses and reports', body: [
        { dialog: [['Caller', 'Hi, IT help desk. You\'ll get a code by text, just read it to me.'], ['Coordinator', 'I don\'t share sign-in codes with anyone. I\'ll call the help desk on the number in the directory.'], ['note', 'The real help desk has no such project. Because a code was sent, someone already had the password, so IT resets it straight away.']] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: "I changed my password, so I\'m fine"', text: 'After a takeover, an attacker may have added an inbox rule, a forwarding address or a second sign-in method. Changing the password doesn\'t remove those. That is why you report to IT, who check the whole account, instead of fixing it alone.' } }
  ],
  practiceTitle: 'Protect the account',
  practice: [
    { h: '1. Pick the password' },
    { exercise: { type: 'choose', prompt: 'You\'re setting a new password for the TMS. Which is best?', options: [
      { text: 'A long passphrase of four random words, used only for the TMS', correct: true, why: 'Long, random and unique: guessing it is impractical and no other leak can expose it.' },
      { text: 'Your email password with "TMS" added at the end', correct: false, why: 'Small changes to one password fall to the same leak; attackers try those variations automatically.' },
      { text: 'A 10-character mix of symbols that you also use for the fuel portal', correct: false, why: 'Complex but reused: one leak at either site opens both systems.' },
      { text: 'Your truck number and birth year, so it is easy to remember', correct: false, why: 'Personal details are the first things attackers try, and they are often public.' }
    ] } },
    { h: '2. Protect the fuel card portal' },
    { exercise: { type: 'multi', prompt: 'Which habits protect the fuel card portal account? Select all that apply.', options: [
      { text: 'A unique passphrase stored in the company password manager', correct: true, why: 'A unique password means a leak elsewhere can\'t open the portal, and the manager keeps it safe.' },
      { text: 'Two-step sign-in with an app or a security key', correct: true, why: 'A second step blocks most attacks that start with a stolen password.' },
      { text: 'Reporting a sign-in alert you don\'t recognize', correct: true, why: 'An alert you didn\'t cause means someone may have your password; IT can act before cards are misused.' },
      { text: 'Writing the password inside the fuel card binder cover', correct: false, why: 'Anyone who opens the binder gets the password along with the card details.' },
      { text: 'Sharing one portal login between the day and night desks', correct: false, why: 'Shared logins hide who did what and can\'t be switched off for one person.' }
    ] } },
    { h: '3. Prompts you didn\'t start' },
    { exercise: { type: 'order', prompt: 'Your phone keeps asking you to approve sign-ins you didn\'t start. Put your steps in order.', items: ['Deny the prompt', 'Call IT or the on-call line right away', 'Change your password the way IT tells you', 'Check with IT that no new devices or inbox rules were added'] } }
  ],
  checks: [
    { t: 'scenario', q: 'An attacker tries leaked email-and-password pairs from a shopping site on your company\'s email. What stops them?', o: ['A password that is long but also used for shopping', 'A unique password plus two-step sign-in', 'Changing the work password once a year on schedule', 'A password with symbols in place of some letters'], a: 1, e: 'Credential stuffing works only when the same password is reused. A unique password means the leaked pair doesn\'t work, and two-step sign-in blocks most of what gets through. Length or symbols don\'t help once the password itself is on the list, and a yearly change may come too late.' },
    { t: 'scenario', q: 'You reported a takeover of your email and changed the password. Why does IT still check your mailbox settings?', o: ['To see if you broke a company rule by being phished', 'Attacker rules and forwards survive a new password', 'To restore the emails the attacker may have deleted', 'Because a new password takes a day to start working'], a: 1, e: 'A password change stops new sign-ins, but an inbox rule or forwarding address the attacker added keeps sending your mail out. IT checks for those. Reporting is not about blame, deleted mail is a side issue, and a new password works at once.' }
  ],
  takeaways: ['Unique matters more than complex: reuse turns one leak into many break-ins.', 'A new password doesn\'t undo what an attacker set up; let IT check the account.'],
  tips: ['Let the password manager create passwords; remember one strong passphrase for the manager itself.'],
  mistakes: ['Making a "new" password by adding a number or a system name to an old one.']
});

/* ---------- Module 3: Phones, Tablets and Devices ---------- */
deepen2('security.m3.l3', {
  minutes: 20,
  body: [
    { h: 'Why a phone is a master key' },
    `A work phone is often signed in to everything at once: email, the TMS, the telematics app, driver chats and the app that approves your sign-ins. Someone holding an unlocked phone doesn't need your password; they are already in. And because the phone receives your sign-in codes, it can be used to reset passwords for other systems too. That is why you lock it, and why you report a missing phone fast.`,
    { h: 'The settings that matter' },
    { table: { head: ['Setting', 'Good choice', 'Why'], rows: [
      ['Screen lock', 'A 6-digit PIN or longer, plus fingerprint or face', 'Stops anyone who picks it up'],
      ['Auto-lock', '1 to 2 minutes', 'A phone left on a counter locks itself'],
      ['Updates', 'Install within days of release', 'Many updates fix security holes attackers already know about'],
      ['Apps', 'Official store, company-approved apps only', 'Fake apps can read messages and steal logins'],
      ['Find and lock', 'Turned on, or managed by IT', 'Lets IT locate, lock or wipe it if it\'s lost'],
      ['Lock-screen previews', 'Hide message content', 'Sign-in codes and load details shouldn\'t show to passers-by']
    ] } },
    { h: 'Public Wi-Fi and charging' },
    `Truck stop and hotel Wi-Fi is shared with strangers. A fake hotspot with a convincing name, such as "TruckStop_Free_WiFi", can watch what you send or show you a fake sign-in page. For work, use the phone's own mobile data or the company's VPN (a protected connection IT sets up). Charge from a wall outlet with your own charger when you can; the FCC warns that public USB charging ports and found cables can be used to load malware.`,
    { h: 'Worked example: the phone left in a vendor\'s truck' },
    { dialog: [
      ['Coordinator', '(14:05, calling IT) I think I left my work phone in a vendor\'s truck at lunch. It might just be in my car.'],
      ['IT', 'Thanks for calling now. I\'ve locked it, and it\'s showing in a parking lot two miles away. I\'m signing you out of email and the TMS as well.'],
      ['Coordinator', 'The vendor just called: it was on their passenger seat. I\'ll have it back in an hour.'],
      ['IT', 'Good. Bring it to me before you unlock it; I\'ll check it and restore your access.'],
      ['note', 'The cost of reporting early: one call and an hour without the phone. If it had been stolen, nothing on it was usable.']
    ] },
    { callout: { kind: 'info', title: 'Common confusion: "I\'ll look for it first"', text: 'Searching first feels responsible, but the risk is highest in the first minutes. Report, then search. If you find it, IT can usually unlock it and restore access the same day.' } }
  ],
  practiceTitle: 'Keep devices safe',
  practice: [
    { h: '1. Safe, risky, or tell IT?' },
    { exercise: { type: 'classify', prompt: 'Sort each situation with a work phone or tablet.', categories: ['Safe', 'Risky', 'Report to IT'], items: [
      { text: 'Phone auto-locks after 1 minute with a 6-digit PIN', answer: 'Safe', why: 'A quick lock and a real PIN stop anyone who finds the phone from getting in.' },
      { text: 'Installing the company TMS app from the official app store', answer: 'Safe', why: 'Approved apps from the official store are the normal way to set up a work phone.' },
      { text: 'Lending your work tablet to your kid for games at the weekend', answer: 'Risky', why: 'Family use brings in unapproved apps and gives others access to work accounts.' },
      { text: 'Reading load details on truck stop Wi-Fi without the VPN', answer: 'Risky', why: 'Shared Wi-Fi can be watched or faked; use mobile data or the company VPN instead.' },
      { text: 'A charging cable on the dispatch desk that nobody recognizes', answer: 'Report to IT', why: 'An unknown cable can carry malware; IT can check it and find out where it came from.' },
      { text: 'Your phone is missing after a stop at a diner', answer: 'Report to IT', why: 'Report within minutes so IT can lock it and sign you out, then go and search.' }
    ] } },
    { h: '2. Lost phone, in order' },
    { exercise: { type: 'order', prompt: 'You can\'t find your work phone after lunch. Put the steps in order.', items: ['Call IT or your manager right away', 'Tell IT which apps and accounts the phone was signed in to', 'Search the places you\'ve been', 'If you find it, let IT check it before you use it again'] } },
    { h: '3. Pick the connection' },
    { exercise: { type: 'choose', prompt: 'You\'re at a hotel and need to send a driver\'s pickup details. Which connection do you use?', options: [
      { text: 'Your phone\'s mobile data, or the company VPN on the hotel Wi-Fi', correct: true, why: 'Mobile data isn\'t shared with strangers, and the VPN protects what you send over shared Wi-Fi.' },
      { text: 'The hotel Wi-Fi, since it needs a room number to join', correct: false, why: 'A room-number login keeps out non-guests, not the other guests sharing the network.' },
      { text: 'The open network with the strongest signal, "Free_TruckStop_WiFi"', correct: false, why: 'Anyone can name a hotspot; a fake one can watch your traffic or show fake sign-in pages.' },
      { text: 'Your personal laptop on the hotel Wi-Fi, without the VPN', correct: false, why: 'A personal device isn\'t managed by IT, and without the VPN the shared Wi-Fi risk is still there.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Why does IT want a lost work phone reported within minutes, even if it\'s probably in your car?', o: ['Unlocked, it already opens email, the TMS and your codes', 'Phones lose their location signal after the first hour', 'IT has to file a police report on the same day', 'The phone company charges more for late lost-phone reports'], a: 0, e: 'A work phone is signed in to almost everything and receives your sign-in codes, so the first minutes matter. IT can lock it, sign you out and wipe it if needed. Location doesn\'t vanish after an hour, a police report isn\'t the point, and the phone company has nothing to do with it.' },
    { t: 'wwyd', q: 'At a truck stop your phone shows two open networks, "TruckStop_Guest" and "TruckStop_Free_WiFi". You need the TMS. You:', o: ['Pick the one with the stronger signal', 'Use mobile data or the company VPN', 'Ask the cashier which network is real, then use it', 'Use either, since the TMS has its own password'], a: 1, e: 'Anyone can create a hotspot with a convincing name, and even the real one is shared with strangers. Mobile data or the VPN keeps the TMS session private. Signal strength and the cashier\'s answer don\'t make shared Wi-Fi safe, and a password typed on a watched or fake network can be stolen.' }
  ],
  takeaways: ['An unlocked work phone opens everything it is signed in to.', 'Report a missing device first, then search.', 'Use mobile data or the VPN on shared Wi-Fi.'],
  tips: ['Hide message previews on the lock screen so codes and load details don\'t show.', 'Carry your own charger and plug it into a wall outlet.'],
  mistakes: ['Searching for a lost phone for hours before telling IT.']
});

/* ---------- Module 3: Personal Data and Privacy Basics ---------- */
deepen2('security.m3.l4', {
  minutes: 20,
  body: [
    { h: 'Why it matters' },
    `Personal data hurts people when it leaks. A home address can lead an angry ex-partner, a debt collector or a thief to a driver's door. A license number and a date of birth are a good start for identity theft. For the company, a leak can mean complaints, lawsuits and, under U.S. state data breach laws, a duty to notify the people affected when data such as Social Security, driver's license or bank account numbers is exposed. The safest data is data that was never copied to places it didn't need to go.`,
    { h: 'Where personal data hides' },
    { tiles: [
      { icon: 'file', title: 'Paperwork', text: 'Driver applications, medical cards, license copies, pay stubs left on the printer.' },
      { icon: 'monitor', title: 'Exports and spreadsheets', text: 'Driver lists pulled from the TMS "just for today" and saved to a desktop.' },
      { icon: 'message', title: 'Chats and email', text: 'Phone numbers and addresses pasted into group chats or long forwarded threads.' },
      { icon: 'image', title: 'Photos and video', text: 'Dash camera clips, and photos of licenses or accident scenes on personal phones.' }
    ] },
    { h: 'Worked example: the address request' },
    { dialog: [
      ['Caller', 'I\'m with a law firm handling a claim against your driver, Marcus Lee. I need his home address to serve papers.'],
      ['Coordinator', 'I can\'t give out any employee\'s personal information. I\'ll pass your request to our management team. What are your name, firm and number?'],
      ['Caller', 'It\'s a legal matter. You\'re required to tell me.'],
      ['Coordinator', 'I understand. Our legal team handles these requests and will contact you. I\'m passing it on now.'],
      ['note', 'The coordinator doesn\'t confirm anything about the driver, writes down the caller\'s details and sends them to the manager. Real legal requests come through formal channels that the company\'s legal team can check.']
    ] },
    { callout: { kind: 'info', title: 'Common confusion: "They already have it, so it\'s fine"', text: 'A caller who reads out a driver\'s address and asks you to "just confirm it" is still asking for personal data. Confirming is sharing. The same rules apply: verify, need to know, or escalate.' } }
  ],
  practiceTitle: 'Need to know in practice',
  practice: [
    { h: '1. Who needs it?' },
    { exercise: { type: 'classify', prompt: 'Which team usually needs each piece of driver data?', categories: ['Payroll or HR', 'Safety and compliance', 'Dispatch'], items: [
      { text: 'Bank account for direct deposit', answer: 'Payroll or HR', why: 'Pay and bank details stay with payroll; nobody else needs them for daily work.' },
      { text: 'Home address for tax forms', answer: 'Payroll or HR', why: 'Home addresses are kept by HR and payroll and rarely go anywhere else.' },
      { text: 'Expiry date of the driver\'s medical card', answer: 'Safety and compliance', why: 'Safety tracks medical cards so drivers stay qualified to drive.' },
      { text: 'Commercial driver\'s license number and expiry', answer: 'Safety and compliance', why: 'License details belong to safety and compliance, who keep the driver\'s qualification file.' },
      { text: 'Today\'s location history for T-122', answer: 'Dispatch', why: 'Dispatch uses location to plan and support the trip, as the job needs.' },
      { text: 'The driver\'s work phone number for load updates', answer: 'Dispatch', why: 'Dispatch needs a way to reach the driver to run the load; that is a normal job need.' }
    ] } },
    { h: '2. Build the list' },
    { exercise: { type: 'multi', prompt: 'A manager asks for a driver list to plan next week\'s training. Which columns do you include? Select all that apply.', options: [
      { text: 'Driver name', correct: true, why: 'The training plan needs to know who is attending.' },
      { text: 'Home terminal', correct: true, why: 'It shows where each driver can attend, which is what planning needs.' },
      { text: 'Work phone or company email', correct: true, why: 'Needed to send each driver the invitation and any changes.' },
      { text: 'Home address', correct: false, why: 'Planning training doesn\'t need where people live; leave it out.' },
      { text: 'Date of birth', correct: false, why: 'Not needed for scheduling, and useful to identity thieves if the list leaks.' },
      { text: 'Pay rate', correct: false, why: 'Payroll data has no place in a training list.' }
    ] } },
    { h: '3. The spare copy' },
    { exercise: { type: 'choose', prompt: 'You printed a driver\'s license copy for a safety file and have a spare copy left. What do you do with it?', options: [
      { text: 'Put it in the locked shred bin', correct: true, why: 'Shredding destroys the copy, so the license number can\'t be read from the trash.' },
      { text: 'Tear it in half and put it in the recycling', correct: false, why: 'Torn paper is easy to tape back together; license copies need shredding.' },
      { text: 'Keep it in your desk drawer in case it\'s needed', correct: false, why: 'Spare copies multiply the places personal data can leak from.' },
      { text: 'Scan it to your personal email before throwing it out', correct: false, why: 'Personal email is outside company control and creates yet another copy.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'A caller reads out a driver\'s home address and says, "Just confirm it\'s right so I can send a gift." You:', o: ['Confirm it, since they already know the address', 'Say you can\'t confirm it, and offer to pass a message on', 'Give a different address to protect the driver', 'Confirm the street and town, but not the house number itself'], a: 1, e: 'Confirming is sharing: it tells the caller their information is right. Offer to pass a message to the driver instead. Giving a false address still engages with an unverified caller, and part of an address is still personal data.' },
    { t: 'scenario', q: 'You exported a driver list with home addresses to your desktop to make labels. The job is done. What now?', o: ['Keep it in a desktop folder named "do not share"', 'Delete it per company procedure and empty the bin', 'Move it to a USB stick so the desktop stays tidy', 'Email it to yourself so it\'s backed up somewhere'], a: 1, e: 'Store and dispose properly: once the job is done, the copy should go, following company procedure. A folder name protects nothing, and a USB stick or personal email makes another copy outside company control.' }
  ],
  takeaways: ['Confirming personal data is sharing it.', 'Copies are the risk: delete or shred them when the job is done.'],
  tips: ['Before exporting a list, ask which columns the task really needs.'],
  mistakes: ['Keeping spare copies of licenses or driver lists "just in case".']
});

/* ---------- Module 4: Fuel Card Fraud and Skimmers ---------- */
deepen2('security.m4.l1', {
  minutes: 21,
  body: [
    { h: 'Why fuel cards are a target' },
    `Diesel is expensive, bought in big quantities and easy to resell, and a fleet card can buy a hundred gallons or more at a time. Stolen card data turns into cash quickly: thieves fill their own trucks or hidden tanks and sell the fuel. Fraud often shows up first as a pattern in the fuel report, which is why coordinators who read that report are an important early warning.`,
    { h: 'How a pump skimmer works' },
    { ig: 'process', icon: 'dollar', title: 'From skimmer to fraud', items: [
      { icon: 'wrench', t: 'Fitted', d: 'A device is hidden inside the pump or over its card reader' },
      { icon: 'copy', t: 'Copied', d: 'Each card used there is copied, sometimes with the PIN' },
      { icon: 'cards', t: 'Cloned', d: 'The data is written onto fake cards' },
      { icon: 'pin', t: 'Used far away', d: 'Fuel is bought elsewhere, often at night and in big fills' }
    ], note: 'That is why "far from the truck\'s GPS" is such a strong flag: the real card is still with the driver.' },
    { h: 'Reading a fuel report' },
    { table: { head: ['Time', 'Place', 'Gallons', 'Product', 'Truck GPS then'], rows: [
      ['Tue 06:12', 'I-40 exit 76, TX', '148', 'Diesel', 'Same stop'],
      ['Tue 06:15', 'I-40 exit 76, TX', '22', 'Reefer fuel', 'Same stop'],
      ['Tue 21:40', 'Exit 9, OK', '190', 'Diesel', '260 miles away'],
      ['Wed 02:05', 'Exit 9, OK', '185', 'Diesel', '310 miles away']
    ] } },
    `The first two lines are normal: a tractor fill and a separate fill for the reefer (the trailer's refrigeration unit, which has its own tank) at the same stop. The last two are the pattern to flag: big night fills, far from the truck, a few hours apart. Flag them with the lines copied exactly; don't call the driver about it yourself.`,
    { h: 'Worked example: the "card company" text' },
    { dialog: [
      ['Driver', '(text) Got a text from "FleetCard Security": my card is locked, reply with the card number and PIN to unlock it. Is that real?'],
      ['Coordinator', 'Don\'t reply and don\'t click anything. The card company won\'t ask for your PIN. I\'m checking with our card admin now.'],
      ['Card admin', 'The card is fine. I\'ve noted it and I\'ll warn the other drivers.'],
      ['Coordinator', 'Your card is fine, keep using it as normal. Send me a screenshot of that text, then delete it.'],
      ['note', 'The screenshot goes to security with the sending number, so they can warn others and report it.']
    ] },
    { callout: { kind: 'info', title: 'Common confusion: "It\'s a small amount, it can\'t be fraud"', text: 'Thieves often test a stolen card with a small purchase first, and some misuse is many small buys over weeks. Small, repeated odd purchases deserve a flag as much as one big one.' } }
  ],
  practiceTitle: 'Read the report, advise the driver',
  practice: [
    { h: '1. Read the report' },
    { exercise: { type: 'extract', sourceLabel: 'Fuel report, card ending 4417 (fictional)', source: 'Truck T-208, tanks 2 x 100 gal\nMon 07:10, exit 152, 160 gal diesel, GPS: same stop\nMon 22:30, exit 31, 210 gal diesel, GPS: 280 mi away\nTue 01:15, exit 31, 75 gal gasoline, GPS: 280 mi away', fields: [
      { label: 'Total tank capacity (gallons)', accept: ['200'] },
      { label: 'How many purchases should be flagged?', accept: ['2', 'two'] },
      { label: 'How far from the truck were they made? (miles)', accept: ['280'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Two 100-gallon tanks hold 200 gallons. The Monday morning fill matches the GPS and fits the tanks. The two night purchases are 280 miles from the truck; one is more than the tanks hold, and the other is gasoline on a diesel truck. Flag both lines, as copied.' }] },
    { h: '2. Fine, flag, or report now?' },
    { exercise: { type: 'classify', prompt: 'Sort each fuel card event.', categories: ['Fine', 'Flag to manager or security', 'Report the card now'], items: [
      { text: 'A diesel fill and a separate reefer fill at the same stop, minutes apart', answer: 'Fine', why: 'Reefer fuel is bought for the trailer\'s unit, so two lines at one stop are normal.' },
      { text: '120 gallons at the usual stop on the route, matching GPS', answer: 'Fine', why: 'Right amount, right place, right product: nothing points to misuse.' },
      { text: 'Four $25 purchases at 03:00 over two weeks, off the route', answer: 'Flag to manager or security', why: 'Small, repeated buys at odd hours away from the route fit card testing or misuse.' },
      { text: 'A fill 300 miles from where the truck\'s GPS shows it', answer: 'Flag to manager or security', why: 'The card was used where the truck wasn\'t, which points to a cloned card.' },
      { text: 'A driver says the card is missing after a stop', answer: 'Report the card now', why: 'A lost card is reported at once so the card admin can block it before it is used.' },
      { text: 'A driver\'s wallet, with the fuel card in it, was stolen at a rest area', answer: 'Report the card now', why: 'A stolen card can be used within minutes; report it right away, and check the driver is safe.' }
    ] } },
    { h: '3. Advise the driver' },
    { exercise: { type: 'multi', prompt: 'A driver asks how to avoid skimmers. Which tips are right? Select all that apply.', options: [
      { text: 'Use a pump near the building, or pay inside if the reader looks odd', correct: true, why: 'Pumps in view of staff are harder to tamper with, and paying inside avoids the pump reader.' },
      { text: 'Check the reader for loose parts, tape or a reader that sticks out', correct: true, why: 'Many skimmers sit on or in the reader and change how it looks or feels.' },
      { text: 'Cover your hand when you type the PIN', correct: true, why: 'Some skimmers use a hidden camera to record the PIN as you type it.' },
      { text: 'Use the pump farthest from the building because it is less busy', correct: false, why: 'Thieves prefer pumps out of the clerk\'s view, so far pumps carry more risk.' },
      { text: 'Give the card number to a caller from the card company if they know your name', correct: false, why: 'A name is easy to find; card companies don\'t ask for the number or PIN by phone or text.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'The fuel report shows two lines at one stop, minutes apart: 150 gal diesel and 25 gal reefer fuel. The truck has 200-gallon tanks. You:', o: ['Flag it: 175 gallons is close to the tank limit', 'Treat it as normal: one fill is for the reefer unit', 'Flag it: two fills close together is a fraud pattern', 'Ask the driver to send photos of both pump displays'], a: 1, e: 'Reefer fuel goes into the trailer unit\'s own tank, so a tractor fill plus a reefer fill at one stop is normal, and 150 gallons fits the tanks. "Two fills close together" is a flag when both go into the tractor or the stops are far apart. Asking the driver for photos is questioning them about fraud, which isn\'t your role.' },
    { t: 'wwyd', q: 'A driver texts: "Reader on pump 14 was wobbly and had tape on the side. My card already went through." You:', o: ['Tell the driver to pay inside next time and carry on', 'Get the card admin to block or watch the card; report the pump', 'Tell the driver to peel off the tape to check the reader', 'Ask the driver to refuel at a different pump with the same card'], a: 1, e: 'The card may already be copied, so the card admin needs to know now, and the station should know about the pump. Paying inside next time doesn\'t protect a card that is already skimmed, touching the device can destroy evidence, and using another pump doesn\'t deal with the copied card.' }
  ],
  takeaways: ['Big night fills far from the truck\'s GPS are the classic skimmer pattern.', 'A separate reefer fill at the same stop is normal; check before you flag.'],
  tips: ['When you flag, copy the exact report lines: time, place, gallons, product and where GPS put the truck.'],
  mistakes: ['Flagging every reefer fill as an over-tank fill.']
});

/* ---------- Module 4: Office and Terminal Physical Security ---------- */
deepen2('security.m4.l2', {
  minutes: 19,
  body: [
    { h: 'Why the inside matters' },
    `A thief who gets into the yard or the shop can learn more in ten minutes than in a week of phone calls: which trailers are loaded, where the keys hang, what paperwork is on the desk. Some thefts need nothing more than a set of keys and a tractor nobody is watching. Doors, keys and visitor checks are the cheapest controls a fleet has, and they only work if everyone uses them every day.`,
    { ig: 'process', icon: 'shield', title: 'Layers of a secure terminal', items: [
      { icon: 'flag', t: 'Fence and gate', d: 'One way in, checked by staff or a badge' },
      { icon: 'users', t: 'Front desk', d: 'Visitors sign in, get a badge and wait for an escort' },
      { icon: 'lock', t: 'Doors', d: 'Closed and locked; no propping, no tailgating' },
      { icon: 'clipboard', t: 'Keys and paperwork', d: 'Locked away and signed out; nothing about loads in view' },
      { icon: 'monitor', t: 'Screens', d: 'Locked when you step away' }
    ], note: 'Each layer catches what the one before missed. A propped door lets someone skip the front desk entirely.' },
    { h: 'Worked example: the door, two ways' },
    { tabs: [
      { label: 'Holds the door', body: [
        { dialog: [['Visitor', '(arms full of boxes) Could you get the door? Parts delivery.'], ['Dispatcher', 'Sure, go ahead.'], ['note', 'The "delivery" walks past the key cabinet and the board with tonight\'s loads on it. Nobody knows who it was.']] }
      ] },
      { label: 'Polite and firm', body: [
        { dialog: [['Visitor', '(arms full of boxes) Could you get the door? Parts delivery.'], ['Dispatcher', 'Happy to help. Deliveries go through the front desk so they can sign you in; it\'s just around the corner. I\'ll tell them you\'re coming.'], ['note', 'A real delivery driver is used to this. The dispatcher calls the front desk to say someone is on the way.']] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: "Asking feels rude"', text: 'Checking a visitor isn\'t an accusation; it\'s the process, and real visitors expect it. Say it the same way to everyone, smile, and point to the front desk. If someone gets angry or refuses, don\'t argue: step back and call security or your manager.' } }
  ],
  practiceTitle: 'Doors, keys and visitors',
  practice: [
    { h: '1. The end-of-day walk-round' },
    { exercise: { type: 'multi', prompt: 'It\'s 18:00 and you\'re the last one in the dispatch office. Which should you fix or report before you leave? Select all that apply.', options: [
      { text: 'The side door to the yard is propped open with a chair', correct: true, why: 'Close it and report it: a propped door lets anyone in after you leave.' },
      { text: 'Tonight\'s bills of lading are stacked on the desk by the window', correct: true, why: 'Lock them away: load details in view tell an outsider what is worth stealing.' },
      { text: 'A stack of spare seals left on the front counter', correct: true, why: 'Spare seals let a thief replace a cut seal with a matching one; lock them away.' },
      { text: 'The visitor log shows two vendors signed in and out today', correct: false, why: 'A complete log is what good control looks like; there is nothing to fix.' },
      { text: 'Your screen is locked and you are logged out of the PC', correct: false, why: 'That is exactly right before you leave.' }
    ] } },
    { h: '2. Check the visitor' },
    { exercise: { type: 'order', prompt: 'A man in a work shirt says he\'s a new mechanic from an agency. Put your steps in order.', items: ['Greet him and ask who he is here to see', 'Ask him to wait at the front desk', 'Check the agency schedule or call the shop lead', 'If he is booked, sign him in and give him a badge', 'Escort him to the shop lead'] } },
    { h: '3. Keys after hours' },
    { exercise: { type: 'choose', prompt: 'A driver brings back tractor keys at 23:00 and the key box is locked. What\'s the right move?', options: [
      { text: 'Hand them to the night supervisor, who logs and locks them', correct: true, why: 'The keys stay under control and the log shows who has them.' },
      { text: 'Leave them on the dispatch desk with a sticky note', correct: false, why: 'Keys in the open are exactly what a thief in the office looks for.' },
      { text: 'Keep them in the truck\'s cupholder until morning', correct: false, why: 'Keys left in a truck make it easy to drive away.' },
      { text: 'Hang them on the hook by the door so they\'re easy to find', correct: false, why: 'A hook by the door is a key board in plain view.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'A courier with arms full of boxes asks you to hold the badge door: "Parts delivery." You:', o: ['Hold it: delivery drivers can\'t badge in', 'Send them to the front desk to sign in', 'Hold it, and watch where they go inside', 'Ask for their company ID, then hold it'], a: 1, e: 'Holding a badge door for someone is how tailgating works, even when the story fits. The front desk signs real deliveries in. Watching them still lets an unknown person inside, and an ID can be faked; checking belongs to the front desk process.' },
    { t: 'scenario', q: 'On the evening walk-round you find two tractor keys missing from the locked box, with no sign-out entry. Who do you tell?', o: ['Security and maintenance, right away', 'The drivers group chat, to ask who took them', 'Nobody yet: check again in the morning', 'The shop lead tomorrow, at the morning meeting'], a: 0, e: 'Missing keys are escalated to security and maintenance at once: a missing key may mean a truck can be driven away tonight. A group chat spreads the news without control, and waiting until morning gives a thief the whole night.' }
  ],
  takeaways: ['Doors, keys and visitors are the cheapest controls; they only work if everyone uses them.', 'Checking visitors is the process, not an accusation.'],
  tips: ['Do a two-minute walk-round before you leave: doors, keys, seals, paperwork, screens.'],
  mistakes: ['Holding a badge door for someone with a good story.']
});

/* ---------- Module 4: Driver Parking and Overnight Safety ---------- */
deepen2('security.m4.l3', {
  minutes: 21,
  body: [
    { h: 'Why parking is where theft happens' },
    `A moving truck is hard to steal. A parked one, with the driver asleep or inside a restaurant, is not. Thieves look for three things: a load worth taking, a trailer they can reach unseen, and enough time before anyone notices. A good parking plan takes away at least one of them: a busy, lit, watched lot takes away "unseen"; backing the doors against a wall takes away easy access; a short, planned stop takes away the time.`,
    { h: 'Parking and the hours rules' },
    `Parking has to fit the federal hours-of-service rules. A property-carrying driver may drive at most 11 hours, may not drive after the 14th hour on duty, and then needs 10 consecutive hours off duty before driving again. A driver who runs out of hours has to stop where they are. So plan the secure stop **before** the pickup, with the hours to reach it, not when the clock is almost out.`,
    { ig: 'scale', icon: 'pin', title: 'Overnight parking, from riskiest to safest', stops: [
      { t: 'Ramp or shoulder', d: 'Exposed and unsafe; for emergencies only.', tone: 'critical' },
      { t: 'Empty lot or industrial street', d: 'No witnesses, no lights, nobody to call.', tone: 'critical' },
      { t: 'Busy truck stop or rest area', d: 'Other trucks and people around; better, but open to anyone.', tone: 'warning' },
      { t: 'Secure, fenced, staffed lot', d: 'Gate, cameras and staff; best for loaded high-value trailers.', tone: 'success' }
    ], note: 'Use your company\'s list of approved secure lots on its main lanes.' },
    { h: 'Worked example: planning the night' },
    { dialog: [
      ['Dispatcher', 'Jamal, your laptops load picks up at 14:00. How many driving hours will you have at pickup?'],
      ['Driver', 'About eight and a half, and I\'ll fuel before I go in.'],
      ['Dispatcher', 'Good, that gets you well past the red zone. The gated lot at exit 220 is 290 miles out, about five hours. Don\'t stop before it unless you have to, and call me when you\'re parked.'],
      ['Driver', 'Got it. Doors to the wall if they have a spot.'],
      ['note', 'Hours, fuel, a named secure lot past the red zone, and a check-in. The plan was made before the pickup, not at 22:00.']
    ] },
    { callout: { kind: 'info', title: 'Common confusion: "Stay with the load and watch it"', text: 'A driver is not a security guard. Asking a driver to watch the load, chase people off or sleep in a risky spot "to protect it" puts a person at risk for freight. Plan a safer place instead; if someone threatens the driver, they stay in the locked cab and call 911.' } }
  ],
  practiceTitle: 'Plan the stop',
  practice: [
    { h: '1. Rank the stops' },
    { exercise: { type: 'order', prompt: 'Rank these overnight spots for a loaded electronics trailer, safest first.', items: ['Fenced, staffed lot with cameras, doors backed to a wall', 'Busy, lit truck stop with other trucks around', 'Quiet rest area with a few lights', 'On-ramp shoulder near the shipper'] } },
    { h: '2. Plan the pickup' },
    { exercise: { type: 'choose', prompt: 'A driver has 4 driving hours left and is offered a high-value pickup 30 miles away at 17:00. The nearest secure lot is 260 miles out. Which plan fits the lesson?', options: [
      { text: 'Book the pickup for after the driver\'s 10-hour break', correct: true, why: 'Starting fresh gives the hours to clear the red zone and reach the secure lot.' },
      { text: 'Load at 17:00 and park at a busy truck stop 60 miles out', correct: false, why: 'That is still inside the red zone, and a busy stop is not a secure lot.' },
      { text: 'Load at 17:00 and drive until the hours run out', correct: false, why: 'The driver must then stop wherever the clock ends, probably still in the red zone.' },
      { text: 'Load at 17:00 and ask the driver to stay awake with it', correct: false, why: 'A driver is not a guard, and a tired driver guarding a load is at risk.' }
    ] } },
    { h: '3. At the stop' },
    { exercise: { type: 'multi', prompt: 'A loaded trailer must stop for the night at a truck stop. Which steps lower the risk? Select all that apply.', options: [
      { text: 'Back the trailer doors against a wall or another trailer', correct: true, why: 'The doors can\'t be opened without moving the trailer first.' },
      { text: 'Park in a lit spot near the building and other trucks', correct: true, why: 'Light and witnesses make thieves look elsewhere.' },
      { text: 'Keep the load details off the CB radio and social media', correct: true, why: 'Nobody nearby learns there is something worth stealing.' },
      { text: 'Uncouple the trailer so the tractor can go for food', correct: false, why: 'A loaded trailer on its own is easy for another tractor to hook up and take.' },
      { text: 'Post a photo of the parked truck in the drivers\' group', correct: false, why: 'A photo shows exactly where the load is; keep locations off chats.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A driver will run out of driving hours at about 21:00 with a loaded high-value trailer. When should the secure stop be chosen?', o: ['At 20:30, when the driver starts looking for parking', 'Before pickup, as part of the load plan', 'When the driver reaches the end of the red zone', 'At 21:00, wherever the clock finally runs out'], a: 1, e: 'A driver out of hours must stop where they are, so the secure stop is planned before pickup, with the hours to reach it. Looking at 20:30 leaves few choices, the end of the red zone is not a parking plan, and stopping wherever the clock runs out is how loads end up on ramps.' },
    { t: 'wwyd', q: 'A driver at a truck stop says, "Someone has been checking the trailer doors. Want me to go out and watch the load?" You:', o: ['Yes, but tell them to keep a safe distance from the person', 'No: stay in the locked cab; call 911 if threatened', 'Yes, and take photos of the person for us', 'No: uncouple the trailer and drive off without it'], a: 1, e: 'A driver is not a guard: they stay in the locked cab and call 911 if threatened, and you can support a move to a safer lot if they can drive. Watching or photographing keeps them close to the person, and dropping the trailer leaves the load to whoever is checking the doors.' }
  ],
  takeaways: ['Plan the secure stop before pickup, with the hours to reach it.', 'A driver is not a security guard.'],
  tips: ['Write the secure lot and the check-in time into the load plan itself.'],
  mistakes: ['Leaving the parking choice until the driver is almost out of hours.']
});

/* ---------- Module 4: How to Report a Security Concern ---------- */
deepen2('security.m4.l4', {
  minutes: 19,
  body: [
    { h: 'Why small reports matter' },
    `Security teams see patterns that no single desk can see. One odd call is a curiosity; four odd calls about Friday's loads to four different dispatchers is a plan. A report also starts the clock: a bank may be able to stop a payment if told quickly, IT can lock an account before the damage spreads, and a loaded trailer can be checked before the weekend. A report that turns out to be nothing costs a few minutes. The one nobody made can cost a load.`,
    { h: 'Facts, not guesses' },
    { table: { head: ['Write this (fact)', 'Not this (guess or opinion)'], rows: [
      ['"Caller at 14:22 from 555-0199 asked for TR-540\'s seal number."', '"Some scammer called about a trailer."'],
      ['"Email came from billing@copperline-repairs.example; our file says copperlinerepair.example."', '"Copperline\'s email got hacked again."'],
      ['"Gate camera shows a silver van at 02:10; plate not readable."', '"Probably the same people as last month."'],
      ['"I gave the caller the city before I got suspicious; nothing else."', '(leaving out what you shared)']
    ] } },
    { ig: 'card', icon: 'clipboard', title: 'A complete report', form: 'Security report (fictional)', rows: [
      ['When', 'Tue 14:22'], ['What happened', 'Caller asked for TR-540\'s seal number and parking lot'], ['Who and how', 'Phone, 555-0199, said "Mike from T-214"'],
      ['What you did', 'Declined; called Mike on the file number: he never called'], ['What was shared', 'Nothing'], ['Evidence', 'Call log entry, notes written during the call']
    ], note: 'The five facts from the lesson, plus what was shared, written while it is fresh.' },
    { h: 'Worked example: reporting your own slip' },
    { dialog: [
      ['Coordinator', '(calling security) I need to report something. At 10:05 a caller said they were T-214\'s driver on a borrowed phone. I told them the trailer was at the east drop yard before I called the driver back. The real driver never called.'],
      ['Security', 'Thanks for telling us right away. What number did they call from, and what exactly did you say?'],
      ['Coordinator', '555-0168. I said "it\'s at the east drop yard." Nothing about the seal or the load.'],
      ['Security', 'Good detail. We\'ll get someone to the yard and move the trailer inside the gate.'],
      ['note', 'The slip took ten seconds. Reporting it within five minutes let security protect the trailer the same day.']
    ] },
    { callout: { kind: 'info', title: 'Common confusion: "I\'ll get in trouble"', text: 'Security teams want slips reported fast, because hiding one is what turns it into a loss. Report what happened, including what you shared, and let security decide what to do.' } }
  ],
  practiceTitle: 'Report it right',
  practice: [
    { h: '1. Pick the channel' },
    { exercise: { type: 'classify', prompt: 'Where does each concern go first?', categories: ['Security contact', '911', 'IT', 'HR or ethics line'], items: [
      { text: 'A caller fished for Friday\'s pickup times', answer: 'Security contact', why: 'Suspicious calls go to security, who can link them with other reports.' },
      { text: 'A stranger is photographing trucks at the gate', answer: 'Security contact', why: 'Possible scouting of the yard is a security report, even if nothing has happened yet.' },
      { text: 'A driver says someone is breaking into the cab right now', answer: '911', why: 'Danger to life goes to 911 first, then to security.' },
      { text: 'You typed your password into a fake sign-in page', answer: 'IT', why: 'IT can reset the account and check for damage; call them at once.' },
      { text: 'Your work laptop shows a message demanding payment to unlock your files', answer: 'IT', why: 'A ransom message means likely malware; stop using the laptop and call IT.' },
      { text: 'A coworker keeps photographing load sheets with a personal phone', answer: 'HR or ethics line', why: 'Concerns about a colleague go to HR or an ethics line, with facts only.' }
    ] } },
    { h: '2. Fact or guess?' },
    { exercise: { type: 'multi', prompt: 'Which lines belong in a report about a suspicious van at the gate? Select all that apply.', options: [
      { text: '"Silver van at the gate 02:10 to 02:25, plate not readable"', correct: true, why: 'Time, place and what you saw: facts security can check against the cameras.' },
      { text: '"Camera clip saved; nobody approached the trailers"', correct: true, why: 'Tells security where the evidence is and what did not happen.' },
      { text: '"I stayed inside and called security at 02:12"', correct: true, why: 'What you did, with the time, is one of the five report facts.' },
      { text: '"Probably the gang that hit the other terminal"', correct: false, why: 'A guess can send security in the wrong direction; give facts and let them link it.' },
      { text: '"The night guard was asleep again, as usual"', correct: false, why: 'An accusation, not an observation; if you saw something specific, write exactly what and when.' }
    ] } },
    { h: '3. Write it up in order' },
    { exercise: { type: 'order', prompt: 'You just declined a suspicious caller. Put your report steps in order.', items: ['Write down the time, number and exact words while you remember them', 'Check what, if anything, you shared', 'Send the report to security the way your company requires', 'Answer security\'s follow-up questions'] } }
  ],
  checks: [
    { t: 'wwyd', q: 'You told a caller which yard TR-540 was in before you checked who they were. Ten minutes later you realize it. You:', o: ['Call the driver first, then report it if they seem worried', 'Report it to security now, including what you shared', 'Leave it out of your report, since nothing has happened', 'Wait to see if the caller rings back, then report it'], a: 1, e: 'Security can protect the trailer only if they know now, and they need to know exactly what you shared. Calling the driver first or waiting delays that, and leaving it out means security plans without the one fact that matters most.' },
    { t: 'mc', q: 'Which line belongs in a security report about a suspicious caller?', o: ['"Probably the same gang as last month"', '"Asked for TR-540\'s seal no. at 14:22 from 555-0199"', '"Sounded like a scammer, very pushy"', '"I think someone in dispatch leaked our load list to them"'], a: 1, e: 'A report gives the time, the number and what was asked: facts security can check and link. Guesses about gangs, impressions of the caller and accusations against colleagues aren\'t facts; concerns about a colleague go to HR or an ethics line, with facts.' }
  ],
  takeaways: ['Report your own slips at once, including what you shared.', 'Write facts security can check, not guesses.'],
  tips: ['Keep the report facts on a card by your phone: when, what, who, what you did, what was shared, evidence.'],
  mistakes: ['Leaving out of a report what you shared by mistake.']
});
