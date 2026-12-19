/* ===========================================================================
   AUDIT: MAINTENANCE & SAFETY AFTER-HOURS (msah, msahadvanced)
   December 2026 beginner-clarity and accuracy pass. Runs after the lesson
   depth module and uses the helpers in 03zzz9z9y00-audit-helpers.js.
   What it does:
   - Exercise repairs from the quality worklist: explanations under four
     words rewritten, multi-selects given two or more plausible wrong
     options, and every two-category classify given a third real category
     the lesson teaches (with at least two items in it).
   Fact corrections and plain-language fixes to literal lesson text were
   made in place in 03zz5-msah-beginner.js, 03zz6-msah-advanced.js,
   03zz9i-bank-msah.js and 05zz9b-msah-extras.js.
   All units, people, companies and amounts are fictional.
   =========================================================================== */

/* ---------- Beginner: Your First Weeks ---------- */

// m1.l1 What a Night Coordinator Does
repairExercise('msah.m1.l1', 'For each task, choose who normally does it', {
  categories: ['I do it', 'I pass it on', '911 first'],
  addItems: [
    { text: 'A driver says flames are coming from under the trailer on the shoulder', answer: '911 first', why: 'Fire is danger to people. The driver moves well away from the truck and calls 911 (or you do), before anything else.' },
    { text: 'A driver says another driver at the truck stop collapsed and is not breathing', answer: '911 first', why: 'Someone who is not breathing needs emergency help within minutes. 911 first; your on-call contacts come after.' }
  ]
});
repairExercise('msah.m1.l1', 'Your shift ends at 06:00. Which of these belong in your handover', {
  addOptions: [
    { text: 'A word-for-word copy of every call you took tonight', correct: false, why: 'A handover is a short list of cases, decisions and next steps. The full details stay in the case notes, where the day team can look them up.' },
    { text: 'The personal phone number of each driver you spoke to, so the day team can call them', correct: false, why: 'Personal data stays out of handovers. Use unit numbers and driver IDs; the day team reaches drivers through the company\'s usual channels.' }
  ]
});

// m1.l2 Words You Will Hear on Every Call
repairExercise('msah.m1.l2', 'Is each word about the truck, the place, or the driver and the rules?', {
  why: { 'Reefer': 'A refrigerated trailer is a piece of equipment, so it belongs with the truck words, not the place or the rules.' }
});

// m2.l1 One Call, Three Questions
repairExercise('msah.m2.l1', 'An amber engine light comes on in a truck parked at a truck stop', {
  addOptions: [
    { text: 'The driver says the same light came on once last month', correct: false, why: 'A repeat is worth writing down for the shop in the morning, but with the truck parked and driving normally it doesn\'t make tonight urgent.' },
    { text: 'The driver asks you to send a message rather than call while they sleep', correct: false, why: 'A fair request about how to reach them. It says nothing new about the truck, the load or the place, so the answer stays the same.' }
  ]
});

// m2.l2 The People Around You
repairExercise('msah.m2.l2', 'Which of these callers should you verify', {
  addOptions: [
    { text: 'The on-call manager returning your call, from the number on tonight\'s contact list', correct: false, why: 'You called them first and the number comes from your own list, so the caller is already checked. Carry on with the case.' },
    { text: 'A listed road-service vendor, on its listed number, giving a new ETA for a job you booked', correct: false, why: 'Nothing sensitive is asked for and the number matches your vendor list. Write the new ETA in the note and update the driver.' }
  ]
});

// m3.l2 Quiet Hours Are Working Hours
repairExercise('msah.m3.l2', 'Is each activity a good use of a quiet hour?', {
  categories: ['Good use', 'Poor use', 'Good idea, but ask first'],
  addItems: [
    { text: 'Calling a second vendor because the first has slipped twice and the driver is on a dark shoulder', answer: 'Good idea, but ask first', why: 'Looking for another option is right here, but your procedure and the on-call manager decide, so you don\'t pay two call-out fees.' },
    { text: 'Booking an early-morning tow for a truck that road service couldn\'t fix', answer: 'Good idea, but ask first', why: 'Setting up the morning is a good use of the time, but a tow is usually costly and needs approval before you book it.' }
  ]
});
repairExercise('msah.m3.l2', 'The driver is off duty and asleep in the cab. Do you call, or send a message?', {
  categories: ['Call now', 'Message for later', 'Not the driver\'s call: contact dispatch or on-call'],
  addItems: [
    { text: 'Dispatch wants the repair ETA so they can update the customer', answer: 'Not the driver\'s call: contact dispatch or on-call', why: 'You have the ETA, and the delivery belongs to dispatch. Answer dispatch yourself; the sleeping driver has nothing to add.' },
    { text: 'The shop wants approval for $700 of extra work, above your $500 limit', answer: 'Not the driver\'s call: contact dispatch or on-call', why: 'Spending above your limit goes to the maintenance on-call. The driver can\'t approve it, so let them sleep.' }
  ]
});

// m3.l3 Ending the Shift
repairExercise('msah.m3.l3', 'At 05:50, is each case closed or does it go in the handover as open?', {
  categories: ['Closed', 'Open: hand it over', 'Open, safety item: top of the handover'],
  answers: { 'Crash reported to safety': 'Open, safety item: top of the handover' },
  addItems: [
    { text: 'Trailer with a hot wheel waiting for a tech; must not move until inspected', answer: 'Open, safety item: top of the handover', why: 'A trailer that must not move is a safety item. It goes at the very top so nobody hooks up to it and drives away.' }
  ]
});

// m4.l1 The Systems on Your Desk
repairExercise('msah.m4.l1', 'Which kind of system would you open first for each question?', {
  why: { 'Where is the truck right now?': 'The GPS or telematics portal shows where the truck is now. Check it against what the driver tells you.' }
});

// m4.l2 Permissions, Privacy and Payment Codes
repairExercise('msah.m4.l2', 'Should this go in a case note?', {
  categories: ['Fine to write', 'Keep it out', 'Tell safety; keep it out of the note'],
  why: { 'The driver\'s drug test result': 'Test results are private by law and belong to safety. They never go in a case note, a handover or a chat.' },
  answers: { 'The driver\'s drug test result': 'Tell safety; keep it out of the note' },
  addItems: [
    { text: 'The name of a medicine the driver says is making them drowsy', answer: 'Tell safety; keep it out of the note', why: 'Tell safety on-call the driver may not be fit to drive. The medical detail itself is private, so it stays out of the case note.' }
  ]
});
repairExercise('msah.m4.l2', 'A caller at 02:40 says they are a dispatcher at your company', {
  addOptions: [
    { text: 'They speak calmly and politely', correct: false, why: 'Tone proves nothing either way: scammers are often polite and real colleagues can be short. Check the request, not the manner.' },
    { text: 'They give their name and say which desk they work on', correct: false, why: 'Any caller does this, so it isn\'t a warning sign on its own. It isn\'t proof either: you still check the directory.' }
  ]
});

// m6.l1 Reporting a Driver Issue: What the Shop Needs
repairExercise('msah.m6.l1', 'For each line, decide whether it belongs in your report as written', {
  categories: ['Fact to report', 'Guess: ask or leave out', 'Decision: write who made it and when'],
  addItems: [
    { text: 'Truck stays parked until a tech diagnoses it, per procedure', answer: 'Decision: write who made it and when', why: 'This is a decision, not something the driver saw or heard. Write who made it and the time, so the shop knows it was decided properly.' },
    { text: 'Mobile tech approved at $185, inside the $500 limit', answer: 'Decision: write who made it and when', why: 'An approval is a decision too. Name who approved it and when, so the day team can trace the money.' }
  ]
});

// m6.l2 When the Work Order Changes: Updates and Comments
repairExercise('msah.m6.l2', 'Your limit is $500. For each work-order update', {
  categories: ['Act tonight', 'Morning handover', 'Within your limit: approve and record'],
  addItems: [
    { text: '"Valve stem leaking too. Extra $60, total $380, tech on site."', answer: 'Within your limit: approve and record', why: 'The new total is still under your $500 limit, so you can approve it. Comment the amount, the time and that you approved it.' },
    { text: '"Need a $45 mud-flap bracket while we\'re here. Total $230."', answer: 'Within your limit: approve and record', why: 'Small and inside your limit: approve it and record it in a comment. Nobody needs to be woken for it.' }
  ]
});

// m5.l1 A 30-Day Learning Plan
repairExercise('msah.m5.l1', 'In which week of the plan does each activity belong?', {
  why: { 'Listening in while an experienced coordinator': 'Shadowing comes first: you watch and listen to real calls before you take any yourself.' }
});

/* ---------- Advanced: Where Maintenance Meets Safety ---------- */

// m1.l1 Can It Be Driven? Defects That Stop a Truck
repairExercise('msahadvanced.m1.l1', 'For each defect, decide: can the truck carry on (comfort)', {
  categories: ['Comfort: can carry on', 'Safety: decide before driving', 'It depends: ask more first'],
  addItems: [
    { text: 'Cracked side mirror; driver says it is still usable', answer: 'It depends: ask more first', why: 'It depends how much of the view is lost. Ask the driver to describe it and send a photo, then check your procedure.' },
    { text: 'Driver\'s seat stuck in one position', answer: 'It depends: ask more first', why: 'Comfort, unless the driver can\'t reach the pedals safely or see properly. Ask the driver before you decide.' }
  ]
});
repairExercise('msahadvanced.m1.l1', 'A driver says "the truck feels off when I brake"', {
  addOptions: [
    { text: 'Can you crawl under the trailer and feel whether a brake drum is hot?', correct: false, why: 'Never ask a driver to crawl under a truck or touch hot parts. Ask them to look from a safe spot, without touching.' },
    { text: 'Will this make your delivery late?', correct: false, why: 'The delivery comes later. These first questions are about what the defect is and whether the truck is somewhere safe.' }
  ]
});

// m2.l1 Tired, Unwell or Out of Hours
repairExercise('msahadvanced.m2.l1', 'Who should answer each driver question?', {
  categories: ['I can answer', 'Pass to safety or dispatch', 'Emergency: 911 first'],
  addItems: [
    { text: '"My chest feels tight and my left arm is numb."', answer: 'Emergency: 911 first', why: 'These can be signs of a heart attack. 911 first, then safety; the repair and the load can wait.' },
    { text: '"I feel dizzy and my words keep coming out wrong."', answer: 'Emergency: 911 first', why: 'Dizziness with confused speech can be a stroke. Have the driver call 911, or call for them, then tell safety.' }
  ]
});
repairExercise('msahadvanced.m2.l1', 'At 04:00, after a long wait, which of these suggest the driver may be too tired', {
  addOptions: [
    { text: 'Asks clear questions about where to fuel and park on the next leg', correct: false, why: 'Clear planning questions are normal. On their own they point to an alert driver rather than a tired one.' },
    { text: 'Is hungry and asks where to get food', correct: false, why: 'Hunger after a long wait is normal. On its own it says nothing about how alert the driver is.' }
  ]
});

// m2.l2 Pressure From Both Sides
repairExercise('msahadvanced.m2.l2', 'Is each message normal pressure (escalate the decision)', {
  categories: ['Pressure: escalate the decision', 'Possible coercion: record and tell safety', 'Unsafe instruction: hold it, record it, tell safety'],
  addItems: [
    { text: '"Tell the driver to run the out-of-service truck to the yard."', answer: 'Unsafe instruction: hold it, record it, tell safety', why: 'There is no threat, but it orders an illegal move. Don\'t pass it on: keep the truck parked, record who sent it, and take it to safety.' },
    { text: '"Tell them to skip the 10-hour break, just this once."', answer: 'Unsafe instruction: hold it, record it, tell safety', why: 'An instruction to break the hours rules. You don\'t pass it on; copy it word for word with the time and tell safety.' }
  ]
});

// m3.l1 "Just a Scratch": When Damage Is a Safety Case
repairExercise('msahadvanced.m3.l1', 'A driver reports a low-speed crash. Which facts must reach safety tonight?', {
  categories: ['Safety needs it tonight', 'Can wait for the report', 'Driver\'s account: write as "driver says"'],
  why: { 'The other driver went to hospital': 'An injury treated away from the scene can make the crash recordable, and safety may need to decide on testing.' },
  addItems: [
    { text: '"It was 100% the other driver\'s fault."', answer: 'Driver\'s account: write as "driver says"', why: 'Fault is the driver\'s view, not a fact you can check. Record it as "driver says" and let safety and the police decide.' },
    { text: '"They cut right in front of me and slammed on the brakes."', answer: 'Driver\'s account: write as "driver says"', why: 'The driver\'s story of how it happened. Write it in their words, labelled as theirs, without agreeing or disagreeing.' }
  ]
});

// m3.l2 One Incident, Three Readers
repairExercise('msahadvanced.m3.l2', 'Is each line a fact or an opinion?', {
  categories: ['Fact', 'Opinion', 'Guess: ask, or write "to follow"'],
  why: { 'Rear bumper bent': 'What was seen on the truck, in plain words, with no guess about the cause or the cost.' },
  answers: { 'Should be a cheap fix': 'Guess: ask, or write "to follow"' },
  addItems: [
    { text: 'Truck will probably be ready by noon', answer: 'Guess: ask, or write "to follow"', why: 'A guess at the repair time. Ask the shop, or write "ETA to follow" until they give one.' }
  ]
});

// m4.l1 The Driver Calls From an Inspection
repairExercise('msahadvanced.m4.l1', 'For each inspection result, what is the first thing you do?', {
  categories: ['Record and send the report to safety', 'Call safety on-call now', 'Record, send to safety, and book the repair'],
  why: { 'Violation for a marker light': 'The truck may go on, but the light is a defect: send the report to safety and book the bulb.' },
  answers: { 'Violation for a marker light': 'Record, send to safety, and book the repair' },
  addItems: [
    { text: 'Violation for a worn trailer tire, may continue', answer: 'Record, send to safety, and book the repair', why: 'Not out of service, but a worn tire is a defect to fix soon, maybe not a morning job. Send the report and book the repair.' }
  ]
});
repairExercise('msahadvanced.m4.l1', 'Is it the truck or the driver that is out of service?', {
  categories: ['Truck OOS', 'Driver OOS', 'Neither: written up, may continue'],
  addItems: [
    { text: 'Marker light out, written up as a violation, truck may continue', answer: 'Neither: written up, may continue', why: 'A violation without an out-of-service order: truck and driver may go on. Send the report to safety and book the bulb.' },
    { text: 'Warning for a dirty license plate', answer: 'Neither: written up, may continue', why: 'A warning, not an out-of-service order. Nothing has to stop; record it and send the report to safety.' }
  ]
});
