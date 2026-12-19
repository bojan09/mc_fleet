/* ===========================================================================
   AUDIT: SECURITY BEGINNER (Security Fundamentals), December 2026
   Beginner-clarity, accuracy and depth pass over the fourteen Security
   Fundamentals lessons. Runs after the lesson depth module and uses the
   audit helpers (src/03zzz9z9y00-audit-helpers.js):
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
