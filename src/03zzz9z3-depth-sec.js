/* ===========================================================================
   LESSON DEPTH — Security Advanced and Expert.
   Adds worked cases, practice and knowledge checks to the thinnest
   security lessons found by tools/depth-audit.mjs. Existing questions keep
   their positions, so saved progress and review ids stay valid. Uses
   deepen() from 03zzz9z-lesson-depth.js.
   Sources: FBI IC3 (business email compromise reporting), FCC (signal
   jammers are illegal to operate, market or sell in the US, 47 U.S.C. 302a
   and 333), National Human Trafficking Hotline (1-888-373-7888, text
   233733), FMCSA registration records for carrier verification.
   All companies, people, loads and amounts are fictional.
   =========================================================================== */
deepen('secadvanced.m1.l1', {
  minutes: 20,
  body: [
    { h: 'Worked board: four stops at 02:00' },
    { table: { head: ['Unit', 'What the board shows', 'Read'], rows: [
      ['T-204', 'Stopped 4 h at a truck stop on route; driver logged sleeper berth', 'Normal: a 10-hour break'],
      ['T-311', 'Stopped 25 min at a fuel island, engine on', 'Normal: fuel stop'],
      ['T-118', 'Empty, stopped at the shop yard since 18:00', 'Normal: in for repair'],
      ['T-407', 'Loaded with electronics, stopped 40 min on a dark side road 8 miles off route, door sensor opened, driver on duty', 'Suspicious: call now and escalate if no clear answer']
    ] } },
    `Three of four have an explanation on the board itself. The fourth has three warning signs at once: off route, door open away from a customer, and a high-value load.`,
    { h: 'The call' },
    { dialog: [
      ['Coordinator', 'Hi, it\'s Sam from the night desk. How\'s it going? Where are you stopped?'],
      ['Driver', 'Fine. Just checking my load, a strap came loose.'],
      ['Coordinator', 'Okay. What\'s the check word for tonight?'],
      ['Driver', 'Uh… I forget.'],
      ['Coordinator', 'No problem. Stay safe, I\'ll call you back in five.']
    ] },
    `A missing check word plus an off-route stop and an open door is enough. The coordinator ends the call calmly, without showing alarm, and escalates to security at once with the location, unit and load details.`
  ],
  practiceTitle: 'Read the stop',
  practice: [
    { exercise: { type: 'classify', prompt: 'How do you treat each stop?', categories: ['Normal, keep watching', 'Call the driver', 'Escalate now'], items: [
      { text: '10-hour break at a truck stop on route, logged in sleeper berth', answer: 'Normal, keep watching', why: 'The logs explain the stop.' },
      { text: 'Loaded truck stopped 30 min on a ramp shoulder, no reason on the board', answer: 'Call the driver', why: 'Unexplained but not yet alarming; ask first.' },
      { text: 'Door sensor open at night far from any customer, driver not answering', answer: 'Escalate now', why: 'Several warning signs and no contact.' },
      { text: 'Fuel stop of 20 minutes at a network station', answer: 'Normal, keep watching', why: 'A normal fuel stop on route.' },
      { text: 'Truck 15 miles off route heading away from delivery, no message', answer: 'Call the driver', why: 'There may be a detour; ask an open question.' },
      { text: 'Trailer moving without its tractor from a drop yard at 03:00', answer: 'Escalate now', why: 'A trailer moving alone is a likely theft.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'You call the driver of an off-route truck. Which opening is best?', options: [
      { text: '"Why are you off route?"', correct: false, why: 'It is accusing and leads the answer.' },
      { text: '"How are things going? Where are you stopped?"', correct: true, why: 'An open, calm question lets the driver explain and gives space for a check word.' },
      { text: '"Is someone with you right now?"', correct: false, why: 'If someone is, this could put the driver at risk.' },
      { text: '"You\'re in trouble if you don\'t answer."', correct: false, why: 'Threats help nobody and may endanger the driver.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'Which make an unplanned stop more suspicious? Select all that apply.', options: [
      { text: 'High-value load in a known theft area', correct: true, why: 'Value and place raise the risk.' },
      { text: 'Door sensor opens away from a customer', correct: true, why: 'Doors shouldn\'t open between stops.' },
      { text: 'Driver misses the agreed check word', correct: true, why: 'It can signal duress.' },
      { text: 'The stop matches the driver\'s logged break', correct: false, why: 'Logs explain the stop.' },
      { text: 'The truck is at a fuel island on route', correct: false, why: 'A normal fuel stop.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why ask the driver an open question rather than a leading one?', o: ['It lets them explain and signal trouble', 'It keeps the call short and simple', 'It is required by hours-of-service rules', 'It avoids recording what they say'], a: 0, e: 'Open questions don\'t put words in the driver\'s mouth and leave room for a duress code.' },
    { t: 'scenario', q: 'The driver can\'t give the check word on an off-route stop. What do you do next?', o: ['End calmly and escalate to security now', 'Ask them again until they remember it', 'Tell them you suspect a theft is happening', 'Log it and check again in the morning'], a: 0, e: 'Stay calm on the call so the driver isn\'t endangered, then escalate at once.' },
    { t: 'mc', q: 'A stop matches the driver\'s logged 10-hour break. How do you treat it?', o: ['Normal; keep watching the board', 'Call the driver to wake them up', 'Escalate it to security tonight', 'Ask the shop to check the unit'], a: 0, e: 'The logs explain the stop; waking a resting driver without cause breaks their rest.' }
  ],
  takeaways: ['Most stops are normal; context decides.', 'Several warning signs together, or a missed check word, mean escalate now.'],
  tips: ['Read logs, value, place and sensors before you call.'],
  mistakes: ['Asking leading or alarming questions that put a driver at risk.']
});

deepen('secadvanced.m1.l2', {
  minutes: 18,
  body: [
    { h: 'Worked check: who moved T-212?' },
    { table: { head: ['Time', 'Check', 'Result'], rows: [
      ['01:22', 'Dispatch board', 'No load or move planned for T-212'],
      ['01:24', 'Shop schedule', 'No road test or transfer'],
      ['01:26', 'Terminal night guard', 'Saw T-212 leave; did not see who was driving'],
      ['01:28', 'Call assigned driver L. Ortiz', 'At home, did not move the truck'],
      ['01:30', 'Escalate to security', 'Unit, location, direction, timeline sent']
    ] } },
    `Eight minutes, four quick checks, then escalation. Each check ruled out a normal reason. If any had explained it, the case would have closed there.`,
    { callout: { kind: 'info', title: 'Camera access', text: 'Where cameras are installed, only authorized staff view the footage. Ask them to confirm who is driving; don\'t ask a colleague to "just take a look".' } }
  ],
  practiceTitle: 'Who is driving?',
  practice: [
    { exercise: { type: 'order', prompt: 'A truck is moving at night with no driver logged in. Order your checks.', items: [
      'Check the dispatch board for a planned move',
      'Check the shop and yard for a road test or transfer',
      'Call the assigned driver',
      'Escalate to security with unit, location and timeline'
    ] } },
    { exercise: { type: 'classify', prompt: 'Normal reason or warning sign?', categories: ['Likely normal', 'Warning sign', 'Check with the shop'], items: [
      { text: 'Truck moves inside the yard at shift change', answer: 'Likely normal', why: 'Yard moves are routine.' },
      { text: 'ELD login is a driver who quit last month', answer: 'Warning sign', why: 'A former employee should not be driving.' },
      { text: 'Unit at a repair vendor moves 3 miles on a weekday afternoon', answer: 'Check with the shop', why: 'Shops road-test after repairs.' },
      { text: 'Engine on at 02:00 with nobody scheduled and the unit leaving the yard', answer: 'Warning sign', why: 'Unplanned movement out of the yard.' },
      { text: 'Next driver starts pre-trip 30 minutes early', answer: 'Likely normal', why: 'A pre-trip before a shift is routine.' },
      { text: 'Mobile tech moving a unit at a vendor lot', answer: 'Check with the shop', why: 'The shop knows who moved it.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'The ELD shows driver A logged in, but dispatch assigned driver B. What do you do first?', options: [
      { text: 'Call driver B and ask whether they are in the truck', correct: true, why: 'The assigned driver confirms the quickest.' },
      { text: 'Report driver A for theft', correct: false, why: 'It may be a team driver or reassignment.' },
      { text: 'Ignore it; logins get mixed up', correct: false, why: 'A mismatch can mean the wrong person is driving.' },
      { text: 'Ask a colleague to look at the camera', correct: false, why: 'Only authorized staff should view cameras.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'A truck moves at night with no ELD login. What should you rule out first?', o: ['A yard move, road test or transfer', 'A fault in the ELD hardware', 'A mistake in the dispatch board', 'A driver on personal conveyance'], a: 0, e: 'Planned moves explain most cases; check them fast before escalating.' },
    { t: 'scenario', q: 'All normal reasons are ruled out and the assigned driver is at home. What do you send security?', o: ['Unit, location, direction and timeline', 'A short note that the truck moved', 'The driver\'s home address and phone', 'Your opinion on who is probably driving'], a: 0, e: 'Security needs facts it can act on and pass to police.' },
    { t: 'mc', q: 'Who should view in-cab camera footage to confirm a driver?', o: ['Staff authorized for camera access', 'Any dispatcher on the night shift', 'The customer waiting for the load', 'A colleague who knows the driver'], a: 0, e: 'Camera access is limited to authorized people to protect drivers\' privacy.' }
  ],
  takeaways: ['Rule out planned moves fast, then call the assigned driver.', 'Escalate with unit, location, direction and timeline.'],
  tips: ['Keep a list of which vendor holds which unit.'],
  mistakes: ['Raising an alarm before checking the shop and yard.']
});

deepen('secadvanced.m3.l1', {
  minutes: 19,
  body: [
    { h: 'A timeline that holds up' },
    { table: { head: ['Time', 'Entry', 'Source'], rows: [
      ['01:55', 'Driver last at the trailer; doors closed', 'Driver statement'],
      ['01:50–02:41', 'Trailer stationary, row F', 'GPS history export'],
      ['02:41', 'Driver reports seal broken', 'Call log'],
      ['02:44', 'Driver told not to open the doors', 'Coordinator note'],
      ['02:47', '4 photos of the seal and doors received', 'Message thread'],
      ['02:50', 'Security notified', 'Call log']
    ] } },
    `Each line has a time, a fact and where it came from. Anyone reading it later can check it.`,
    { h: 'Correcting a note' },
    `Don't delete or overwrite a wrong entry. Add a dated correction that says what changed and why, so the record shows both.`
  ],
  practiceTitle: 'Write it right',
  practice: [
    { exercise: { type: 'classify', prompt: 'Fact for the report, or leave it out?', categories: ['Fact with a source', 'Opinion or guess', 'Personal detail not needed'], items: [
      { text: '"GPS shows the trailer stationary 01:50–02:41."', answer: 'Fact with a source', why: 'Timed and from data.' },
      { text: '"Driver was probably asleep."', answer: 'Opinion or guess', why: 'A guess, not a fact.' },
      { text: '"Seal found: 0417321. BOL seal: 0417382."', answer: 'Fact with a source', why: 'Numbers you can check.' },
      { text: '"Same gang as last month."', answer: 'Opinion or guess', why: 'It is speculation with no evidence behind it.' },
      { text: 'The driver\'s medical history', answer: 'Personal detail not needed', why: 'Not relevant to the incident.' },
      { text: 'The driver\'s family situation', answer: 'Personal detail not needed', why: 'Private and not relevant.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'What should you save quickly after a trailer break-in? Select all that apply.', options: [
      { text: 'Dash camera clips, through an authorized person', correct: true, why: 'Footage overwrites after a set time.' },
      { text: 'GPS history for the time window', correct: true, why: 'Detail may expire or be summarised.' },
      { text: 'Calls and messages with the driver', correct: true, why: 'They show who said what and when.' },
      { text: 'Your theory of who did it', correct: false, why: 'A theory is not evidence and can mislead the case.' },
      { text: 'A forwarded copy to your personal email', correct: false, why: 'Keep evidence inside company systems.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'You notice a wrong time in yesterday\'s incident note. What do you do?', options: [
      { text: 'Add a dated correction that explains the change', correct: true, why: 'The record shows both and stays trustworthy.' },
      { text: 'Overwrite the time so it looks right', correct: false, why: 'Silent edits damage trust in the record.' },
      { text: 'Delete the whole note and rewrite it', correct: false, why: 'It removes the original record.' },
      { text: 'Leave it; it is only a few minutes', correct: false, why: 'Times matter to police and insurers.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What makes a timeline entry useful later?', o: ['A time, a fact and its source', 'A summary of what you think happened', 'The names of everyone on shift', 'A note of how serious it felt'], a: 0, e: 'Time, fact and source let others check each entry.' },
    { t: 'scenario', q: 'Police ask for the GPS history a week after a theft. Why should it already be exported?', o: ['Detailed history may have expired by now', 'Police can\'t read data from telematics', 'Exports are required within one hour', 'GPS data is deleted when police ask'], a: 0, e: 'Detail can be summarised or removed; save the window early.' },
    { t: 'mc', q: 'Where should incident evidence be kept?', o: ['In company systems with limited access', 'In your personal email account for safety', 'On a USB stick locked in your own desk', 'In a group chat shared with the drivers'], a: 0, e: 'Keep evidence controlled inside the company.' }
  ],
  takeaways: ['Write time, fact and source for every entry.', 'Save footage and GPS early; correct notes openly.'],
  tips: ['Start the timeline at the first call, not after.'],
  mistakes: ['Overwriting a wrong time instead of adding a correction.']
});

deepen('secadvanced.m3.l2', {
  minutes: 17,
  body: [
    { h: 'One incident, six departments' },
    { table: { head: ['Minute', 'Who', 'Action'], rows: [
      ['0', 'Coordinator', 'Takes the driver\'s call; driver safe; escalates to security'],
      ['5', 'Security', 'Owns the incident; decides on police report'],
      ['10', 'Dispatch', 'Updates the customer through the agreed channel, after security agrees'],
      ['15', 'Maintenance', 'Holds repair of the forced doors to preserve evidence'],
      ['30', 'Safety', 'Checks the driver\'s welfare and hours'],
      ['Next day', 'Management', 'Decides on any media statement and customer meeting']
    ] } },
    `Nobody waits for someone else, and nobody does another department's job. One owner, security, keeps the list of who is doing what.`,
    { h: 'A clean handoff' },
    { msg: { kind: 'note', title: 'Handoff to security · 02:52', text: 'T-315 / TR-540, Inland Truck Plaza, Ontario CA, row F. Seal 0417321 (BOL 0417382). Driver R. Kim safe, in cab, doors not opened. Photos (4) and GPS 00:00–03:00 saved to case 2291. Shop told to hold door repair. Customer not yet told.' } }
  ],
  practiceTitle: 'Who owns it?',
  practice: [
    { exercise: { type: 'classify', prompt: 'Who does this in a theft case?', categories: ['Coordinator or dispatch', 'Security', 'Management'], items: [
      { text: 'Gather last GPS, unit numbers and the timeline', answer: 'Coordinator or dispatch', why: 'The desk has the data first.' },
      { text: 'Decide whether to report to police', answer: 'Security', why: 'Security owns the incident.' },
      { text: 'Answer a reporter\'s call', answer: 'Management', why: 'Media goes through management.' },
      { text: 'Notify the insurer and theft networks', answer: 'Security', why: 'Security handles reports per procedure.' },
      { text: 'Tell the shop to hold a repair', answer: 'Coordinator or dispatch', why: 'Coordinators can hold repairs to preserve evidence.' },
      { text: 'Decide on remote immobilization where available', answer: 'Management', why: 'It needs management approval with security.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A customer calls asking whether their load was stolen. Security hasn\'t agreed what to share. You say:', options: [
      { text: '"Let me get the right person to call you back shortly."', correct: true, why: 'Don\'t guess or share before security agrees.' },
      { text: '"Yes, it was stolen at a truck stop."', correct: false, why: 'Sharing before security agrees can harm the case.' },
      { text: '"No, everything is fine."', correct: false, why: 'False reassurance damages trust.' },
      { text: '"I can\'t talk about it," and hang up', correct: false, why: 'Rude and leaves the customer worried.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'What belongs in a handoff to security? Select all that apply.', options: [
      { text: 'Unit, trailer and location', correct: true, why: 'Security needs to know where and what.' },
      { text: 'Driver\'s safety status', correct: true, why: 'Life safety comes first.' },
      { text: 'Evidence saved and where', correct: true, why: 'So it isn\'t lost or duplicated.' },
      { text: 'Who has and hasn\'t been told', correct: true, why: 'Prevents double or missed calls.' },
      { text: 'Your guess about the thief', correct: false, why: 'Security needs facts, not guesses.' },
      { text: 'Gossip from the drivers\' chat', correct: false, why: 'Chat rumours are not evidence.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Who owns a security incident once it is escalated?', o: ['Security, or the safety manager in small fleets', 'Whoever happened to take the first call that night', 'The dispatcher who runs the driver\'s board', 'The customer whose load has been affected'], a: 0, e: 'One owner coordinates every department and decision.' },
    { t: 'scenario', q: 'A trailer with forced doors arrives at your shop. What does maintenance do first?', o: ['Hold the repair until security says to go', 'Fix the doors so the trailer can run', 'Clean the trailer before photos are taken', 'Send it back out under a new seal'], a: 0, e: 'Repairs can destroy evidence; hold until security confirms.' },
    { t: 'mc', q: 'Why list who has been told in a handoff?', o: ['To avoid double or missed notifications', 'To show how busy the desk was that night', 'To meet a federal incident reporting rule', 'To decide who gets the blame for it later'], a: 0, e: 'The owner needs to know which calls are done and which remain.' }
  ],
  takeaways: ['One owner, clear roles: desk gathers, security decides, management speaks.', 'Hand off with facts, evidence and who has been told.'],
  tips: ['Use the same handoff format every time.'],
  mistakes: ['Telling a customer about a theft before security agrees.']
});

deepen('secadvanced.m4.l1', {
  minutes: 20,
  body: [
    { h: 'Spot the hijacked thread' },
    { msg: { kind: 'email', title: 'From: accounts@ridgel1nefreight.com · Re: Invoice 55812', text: 'Hi, as discussed our bank has changed. Please send this week\'s payment to the new account below. Our old account is frozen for an audit, so please process today. Thanks, Dana – Ridgeline Freight Accounting' } },
    { table: { head: ['Clue', 'Why it matters'], rows: [
      ['"ridgel1ne" with a digit 1', 'A lookalike domain, not the real one'],
      ['Reply inside a real invoice thread', 'The thread was read or copied by a criminal'],
      ['New bank details', 'The classic payment-diversion request'],
      ['"Please process today"', 'Urgency to stop you checking']
    ] } },
    `Any one clue is reason to verify. Together they are a textbook business email compromise attempt.`,
    { h: 'The verification call' },
    { dialog: [
      ['AP clerk', 'Hi, it\'s Jordan from accounts payable. I\'m calling the number we\'ve had on file. Did your company change its bank details this week?'],
      ['Real Ridgeline', 'No, nothing has changed. We didn\'t send that.'],
      ['AP clerk', 'Thanks. I\'ll forward the email to our IT and security team and won\'t change anything.']
    ] }
  ],
  practiceTitle: 'Stop the payment fraud',
  practice: [
    { exercise: { type: 'classify', prompt: 'How do you handle each request?', categories: ['Verify by known phone number', 'Report to IT and security now', 'Normal, process as usual'], items: [
      { text: 'A vendor emails new bank details', answer: 'Verify by known phone number', why: 'Every bank change is verified outside email.' },
      { text: 'Your manager emails asking for gift cards urgently', answer: 'Report to IT and security now', why: 'A classic impersonation pattern.' },
      { text: 'An invoice on the usual account, matching the rate con', answer: 'Normal, process as usual', why: 'Nothing has changed or looks wrong.' },
      { text: 'A reply in a real thread comes from a lookalike domain', answer: 'Report to IT and security now', why: 'The thread may be hijacked.' },
      { text: 'A broker asks to resend a payment that "failed" to a new account', answer: 'Verify by known phone number', why: 'Failed-payment stories are a common lure.' },
      { text: 'A monthly statement from a long-time vendor, no changes', answer: 'Normal, process as usual', why: 'Routine and unchanged details are fine.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'Where do you get the number to call when verifying a bank change?', options: [
      { text: 'From the signature in the email', correct: false, why: 'The fraudster controls the email and its signature.' },
      { text: 'From your vendor records, held before the request', correct: true, why: 'Only a number you already had can be trusted.' },
      { text: 'From a web search of the company name', correct: false, why: 'Fake listings can show up in search results.' },
      { text: 'By replying and asking them to call you', correct: false, why: 'The fraudster will happily call you.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'A payment went to a fraud account an hour ago. What happens now? Select all that apply.', options: [
      { text: 'Tell accounts payable and your manager at once', correct: true, why: 'Minutes count for any recall.' },
      { text: 'The company asks its bank to recall the payment', correct: true, why: 'The bank may stop it if acted on quickly.' },
      { text: 'Report to the FBI\'s IC3 per procedure', correct: true, why: 'IC3 is the federal route for these crimes.' },
      { text: 'Delete the fraudulent emails', correct: false, why: 'They are evidence and must be kept.' },
      { text: 'Wait a day to see if the money comes back', correct: false, why: 'Delay lowers recall chances.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What makes "please process today" a warning sign?', o: ['Urgency is used to stop you checking', 'Payments made the same day cost more', 'Banks refuse same-day transfers', 'It shows the vendor is short of cash'], a: 0, e: 'Fraudsters create urgency so you skip verification.' },
    { t: 'scenario', q: 'Your verification call shows the vendor never changed banks. What do you do with the email?', o: ['Forward it to IT and security and keep it', 'Delete it so nobody acts on it by mistake', 'Reply to warn the sender you know', 'Forward it to the vendor\'s other contacts'], a: 0, e: 'Keep it as evidence; IT checks whether any company mailbox was compromised.' },
    { t: 'mc', q: 'Which control stops a single person changing payee details alone?', o: ['Two-person approval for bank changes', 'A stronger password for that person', 'A monthly review of vendor names', 'Paying vendors by paper check instead'], a: 0, e: 'A second approver catches what one person under pressure misses.' }
  ],
  takeaways: ['Verify every bank change by a number you already had.', 'If money went out, report within minutes and keep the evidence.'],
  tips: ['Hover over or expand the sender address on every payment email.'],
  mistakes: ['Calling the number printed in the suspicious email.']
});

deepen('secadvanced.m4.l2', {
  minutes: 20,
  body: [
    { h: 'Worked case: the new-truck email' },
    { table: { head: ['Time', 'Event', 'Right move'], rows: [
      ['10:00', 'Load booked with Pine Valley Transport; pickup PIN 4471 sent to their dispatcher', 'PIN goes only to the booked carrier'],
      ['12:40', 'Email: "Driver changed, new truck 9821 will collect." Domain looks right', 'Call Pine Valley on the number on file'],
      ['12:45', 'Pine Valley: "We sent no such email. Our truck 512 is on the way."', 'Tell the shipper: release only to truck 512 with PIN 4471'],
      ['14:05', 'Truck 9821 arrives, no PIN, says dispatch changed it', 'Shipper holds the freight and calls you'],
      ['14:08', 'Escalate to security', 'Security decides on police contact']
    ] } },
    `The call at 12:40 decided the outcome. Without it, the shipper would have loaded the wrong truck with matching paperwork.`,
    { callout: { kind: 'tip', title: 'Give the shipper what they need to check', text: 'Send the shipper the carrier name, truck and trailer numbers, driver name and the pickup PIN in advance, so the dock can compare the truck that arrives against the booking.' } }
  ],
  practiceTitle: 'Stop the fake pickup',
  practice: [
    { exercise: { type: 'order', prompt: 'An email says a different truck will collect the load. Order your steps.', items: [
      'Call the booked carrier on the number on file',
      'Confirm which truck and driver are really coming',
      'Tell the shipper exactly who to release to',
      'Escalate to security if the email was fake'
    ] } },
    { exercise: { type: 'classify', prompt: 'Release or hold at the shipper?', categories: ['Release', 'Hold and verify', 'Hold and call security'], items: [
      { text: 'Carrier, truck, driver and PIN all match the booking', answer: 'Release', why: 'Every check matches the booking.' },
      { text: 'PIN matches but the door shows a different company', answer: 'Hold and verify', why: 'One mismatch needs a call to the booked carrier.' },
      { text: 'No PIN, unknown truck, the real carrier says theirs is still en route', answer: 'Hold and call security', why: 'A likely fictitious pickup in progress.' },
      { text: 'Right carrier and truck, driver name differs, carrier confirms a late swap by phone', answer: 'Release', why: 'Confirmed by a known number.' },
      { text: 'Driver shows an email about a truck change you never confirmed', answer: 'Hold and verify', why: 'Emails can be faked; confirm by phone.' },
      { text: 'Driver leaves when asked for ID, booked truck never seen', answer: 'Hold and call security', why: 'It points to attempted theft.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'The shipper says the driver is angry about waiting while you verify. What do you advise?', options: [
      { text: 'Release the load to avoid conflict', correct: false, why: 'A stolen load is far worse than an angry driver.' },
      { text: 'Hold it; a delayed load is fixable, a stolen one usually isn\'t', correct: true, why: 'Verification first, whatever the pressure.' },
      { text: 'Let the driver take half the load', correct: false, why: 'Half a stolen load is still stolen.' },
      { text: 'Ask the driver to sign a promise', correct: false, why: 'A signature from a thief protects nothing.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why send the pickup PIN only to the booked carrier\'s dispatcher?', o: ['A thief is unlikely to know it', 'It speeds up loading at the dock', 'Shippers require it for billing', 'It replaces the bill of lading'], a: 0, e: 'A secret shared only with the real carrier is hard for an imposter to have.' },
    { t: 'scenario', q: 'A carrier confirms a driver swap by phone on the number on file. What do you tell the shipper?', o: ['The new driver\'s name and that it is confirmed', 'To release to any driver from that carrier', 'To hold the load until tomorrow morning', 'To ask the new driver for a cash deposit'], a: 0, e: 'Give the shipper the confirmed details so they can check the driver.' },
    { t: 'mc', q: 'What is strategic cargo theft?', o: ['Theft by deception, not force', 'Theft from a parked trailer at night', 'Theft of fuel from a truck tank', 'Theft by a driver during the trip'], a: 0, e: 'Thieves pose as legitimate carriers or brokers to be handed the freight.' }
  ],
  takeaways: ['Confirm any last-minute change by phone on a known number.', 'Give shippers details to check; mismatches mean hold.'],
  tips: ['Treat "new truck" emails before pickup as a red flag until confirmed.'],
  mistakes: ['Accepting a truck change by email alone.']
});

deepen('secadvanced.m4.l3', {
  minutes: 19,
  body: [
    { h: 'Checking a carrier\'s identity' },
    { table: { head: ['Check', 'Real carrier', 'Imposter'], rows: [
      ['Email domain', 'Matches company website and records', 'Free email or near-match domain'],
      ['Phone', 'Matches FMCSA registration', 'Different from FMCSA records'],
      ['Authority history', 'Active for years', 'Brand new, reactivated or recently changed owner'],
      ['Truck at pickup', 'Shows the booked company name', 'Shows a different company'],
      ['Tracking', 'Shared as agreed', 'Refused or shows another truck'],
      ['Payment', 'To the carrier or its known factoring company', 'To an unexpected third party']
    ] } },
    `Call the phone number listed in FMCSA records, not the one in the email, to ask "did you book this load?". Identity thieves rely on you using the contact details they gave you.`,
    { h: 'If it is happening now' },
    { ol: [
      'Find out who physically has the freight and where.',
      'Tell security and, per procedure, the customer.',
      'Save emails, rate confirmations and tracking.',
      'Hold all payments on the load until it is resolved.'
    ] }
  ],
  practiceTitle: 'Spot the imposter',
  practice: [
    { exercise: { type: 'classify', prompt: 'Normal or a warning sign of identity theft?', categories: ['Normal', 'Check further', 'Warning sign'], items: [
      { text: 'Carrier uses its own company email domain', answer: 'Normal', why: 'It matches the company and its records.' },
      { text: 'Phone number differs from the FMCSA record', answer: 'Warning sign', why: 'Identity thieves give their own numbers.' },
      { text: 'Authority reactivated last week after years dormant', answer: 'Warning sign', why: 'Dormant authorities are bought or hijacked.' },
      { text: 'Payment to a factoring company new to you', answer: 'Check further', why: 'Confirm the change with the carrier on a known number.' },
      { text: 'Truck at pickup shows a different company name', answer: 'Warning sign', why: 'The load may be re-brokered.' },
      { text: 'Live tracking shared as agreed', answer: 'Normal', why: 'Expected behaviour from a real carrier.' },
      { text: 'Clean records, but authority only six months old', answer: 'Check further', why: 'New authorities deserve extra checks before high-value loads.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A load delivered, but two companies now want payment for it. What do you do?', options: [
      { text: 'Pay the first one who asked', correct: false, why: 'You may pay the fraudster.' },
      { text: 'Hold payment and escalate to billing, your manager and security', correct: true, why: 'Disputed loads need investigation before any payment.' },
      { text: 'Pay both to keep everyone happy', correct: false, why: 'Paying twice rewards the fraud.' },
      { text: 'Pay whoever sends the most documents', correct: false, why: 'Documents can be forged.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'Which help prevent double brokering? Select all that apply.', options: [
      { text: 'A no re-brokering clause in the carrier agreement', correct: true, why: 'Makes the rule clear and enforceable.' },
      { text: 'Truck and driver details checked at pickup', correct: true, why: 'Shows who really has the freight.' },
      { text: 'Tracking required as a condition of the load', correct: true, why: 'Shows where the freight goes.' },
      { text: 'Booking the cheapest carrier every time', correct: false, why: 'Very low rates can attract fraud.' },
      { text: 'Skipping checks for urgent loads', correct: false, why: 'Urgent loads are favourite targets.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Which number should you call to confirm a carrier booked a load?', o: ['The one in FMCSA registration records', 'The one in the carrier\'s booking email', 'The one the driver gives at pickup', 'The one on the carrier\'s rate sheet'], a: 0, e: 'Identity thieves control the contact details they send you.' },
    { t: 'scenario', q: 'During a suspected double broker, what comes first?', o: ['Find out who physically has the freight', 'Pay the original carrier to settle it', 'Post the load again on the load board', 'Wait for the delivery to be confirmed'], a: 0, e: 'Locating the freight protects the customer\'s goods first.' },
    { t: 'mc', q: 'Why is a recently reactivated authority a risk?', o: ['Dormant authorities are bought or hijacked', 'It costs more to insure a new carrier', 'Reactivated carriers can\'t haul freight', 'FMCSA records are not updated for it'], a: 0, e: 'Fraudsters use old, clean authorities to look established.' }
  ],
  takeaways: ['Verify carriers using official records, not contacts they send.', 'If double brokering is suspected, find the freight and hold payment.'],
  tips: ['Check authority history, not just active status.'],
  mistakes: ['Paying a disputed load before it is sorted out.']
});

deepen('secadvanced.m4.l4', {
  minutes: 18,
  body: [
    { h: 'Worked case: three devices, one minute' },
    { table: { head: ['Time', 'Data', 'Read'], rows: [
      ['02:13', 'Tractor, trailer tracker and ELD all report; truck parked, loaded electronics', 'Normal'],
      ['02:14', 'All three go dark together; area has good coverage', 'Likely jamming'],
      ['02:15', 'Driver phone rings out', 'No contact'],
      ['02:17', 'Escalate to security with last location, unit and load', 'Right move'],
      ['02:52', 'Trailer tracker reappears 34 miles east', 'Moved while dark; police given the new point']
    ] } },
    `One device going dark is often a fault or dead zone. Several devices on the same unit going dark in the same minute, in good coverage, is a pattern that points to jamming.`,
    { callout: { kind: 'warning', title: 'Jammers are illegal', text: 'The FCC prohibits operating, marketing or selling signal jammers in the United States. A driver who uses one "for privacy" also blocks ELD and safety signals and can interfere with emergency communications. Report it; never use one.' } }
  ],
  practiceTitle: 'Dead zone or danger?',
  practice: [
    { exercise: { type: 'classify', prompt: 'How do you treat each gap?', categories: ['Monitor', 'Call the driver', 'Escalate now'], items: [
      { text: 'Empty truck goes dark in a known mountain dead zone', answer: 'Monitor', why: 'A known coverage gap with low risk.' },
      { text: 'Loaded trailer tracker reports "power disconnected" at a truck stop', answer: 'Call the driver', why: 'May be a fault or tampering; ask first.' },
      { text: 'Tractor, trailer and ELD go dark together at night, driver not answering', answer: 'Escalate now', why: 'Pattern points to jamming with no contact.' },
      { text: 'Tracker misses two pings in a city, then reports on route', answer: 'Monitor', why: 'Short gaps happen in dense areas.' },
      { text: 'Trailer reappears 40 miles away after a dark hour', answer: 'Escalate now', why: 'It moved while no device reported.' },
      { text: 'ELD offline but phone app and trailer still report', answer: 'Call the driver', why: 'Likely a device problem; confirm with the driver.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A driver says he uses a jammer when off duty "for privacy". What do you do?', options: [
      { text: 'Allow it while off duty', correct: false, why: 'Jammers are illegal at any time.' },
      { text: 'Tell him it is illegal and report it to safety and security', correct: true, why: 'Use is a federal violation and blocks safety systems.' },
      { text: 'Ask him to lend it to other drivers', correct: false, why: 'That spreads an illegal device.' },
      { text: 'Ignore it; it\'s his personal business', correct: false, why: 'It affects company systems and the law.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'A loaded unit goes dark. Which data can help? Select all that apply.', options: [
      { text: 'Last known location, speed and direction', correct: true, why: 'Shows where to look and which way.' },
      { text: 'Other devices on the same unit', correct: true, why: 'Shows whether it is one fault or all.' },
      { text: 'Coverage history for that area', correct: true, why: 'Known dead zones explain some gaps.' },
      { text: 'The driver\'s social media', correct: false, why: 'Not a source for live location.' },
      { text: 'Last month\'s fuel invoices', correct: false, why: 'Irrelevant to the current gap.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Which pattern most suggests jamming?', o: ['Several devices dark at once in good coverage', 'One tracker dark for an hour in a mountain pass', 'A tracker set to report every 15 minutes', 'An ELD offline while the truck is in the shop'], a: 0, e: 'Different devices failing together in good coverage points to one cause: a jammer.' },
    { t: 'scenario', q: 'A loaded unit\'s tracker reappears far away after a dark hour. What do you send security?', o: ['Both points, times and the gap between', 'Only the new location of the trailer', 'A note that tracking is working again', 'The tracker vendor\'s support number'], a: 0, e: 'The full timeline shows how far and how fast it moved while dark.' },
    { t: 'mc', q: 'Who controls remote immobilization, where a fleet has it?', o: ['Security, per policy and approval', 'Any coordinator on the night desk', 'The driver from inside the cab', 'The customer who owns the freight'], a: 0, e: 'Stopping a moving truck carries safety risk and needs authorized decisions.' }
  ],
  takeaways: ['Several devices dark together in good coverage suggests jamming.', 'Call, check other data, escalate fast; jammers are illegal.'],
  tips: ['Keep a map of known dead zones on your lanes.'],
  mistakes: ['Treating every dark device as a dead zone.']
});

deepen('secadvanced.m5.l1', {
  minutes: 19,
  body: [
    { h: 'Gate log, worked' },
    { table: { head: ['Time', 'Unit', 'Driver', 'Seal', 'Release', 'Result'], rows: [
      ['18:10', 'T-221 / TR-610 out', 'A. Mendes', '7781203', 'Matches', 'Released'],
      ['19:45', 'TR-502 in, loaded', 'K. Yusuf', '7781455', 'n/a (inbound)', 'Seal recorded, 2 photos'],
      ['21:30', 'TR-502 out', 'Unknown driver', '7781455', 'None', 'Held; supervisor called'],
      ['22:05', 'T-318 / TR-722 out', 'P. Lin', '5510347 (release says 5510374)', 'Seal mismatch', 'Held; security called']
    ] } },
    `The last line looks like a typo, and it might be. The guard still holds the trailer, photographs the seal, and lets the supervisor and security decide. Two digits swapped can also mean the seal was replaced.`,
    { h: 'Yard count' },
    `Walk or scan the yard at set times and compare with the yard system. A trailer the system shows but you can't find, or one you find that the system doesn't show, is checked the same day.`
  ],
  practiceTitle: 'Run the gate',
  practice: [
    { exercise: { type: 'classify', prompt: 'At the outbound gate, what do you do?', categories: ['Release', 'Hold and call the supervisor', 'Hold and call security'], items: [
      { text: 'Driver, tractor, trailer and seal all match the release', answer: 'Release', why: 'Every check matches the paperwork.' },
      { text: 'Driver has no release and says dispatch will call', answer: 'Hold and call the supervisor', why: 'No release means no exit.' },
      { text: 'Seal number on the trailer differs from the release', answer: 'Hold and call security', why: 'A changed seal may mean tampering.' },
      { text: 'Release matches, but the driver\'s ID shows a different name', answer: 'Hold and call the supervisor', why: 'The driver must match the release.' },
      { text: 'Driver tries to drive off when asked to wait', answer: 'Hold and call security', why: 'Don\'t confront; record and let security act.' },
      { text: 'Empty trailer, matching release and driver', answer: 'Release', why: 'Empty and matching is a normal exit.' }
    ] } },
    { exercise: { type: 'extract', prompt: 'Compare the yard count.', sourceLabel: 'Yard check 06:00', source: 'Yard system shows: 84 trailers\nFound on the walk: 81\nFound but not in the system: 2', fields: [
      { label: 'Trailers in the system but not found', accept: ['5'] },
      { label: 'Trailers found but not in the system', accept: ['2'] }
    ] } },
    { exercise: { type: 'choose', prompt: 'A driver at the gate has no release and gets angry. What does the guard do?', options: [
      { text: 'Let him go to avoid a scene', correct: false, why: 'Letting the trailer go is how thefts happen.' },
      { text: 'Keep the trailer, record details calmly, call the on-call manager', correct: true, why: 'Hold the freight without confrontation and escalate.' },
      { text: 'Block his truck with a yard tractor', correct: false, why: 'Physical blocking risks injury.' },
      { text: 'Argue until he shows the release', correct: false, why: 'Arguing escalates the situation.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Which counts as a valid release at the gate?', o: ['A dispatch or release matching driver and units', 'A driver\'s promise that dispatch will call soon', 'A photo of a release on the driver\'s own phone', 'A matching trailer number with no other checks'], a: 0, e: 'Only a release that matches the driver, tractor and trailer allows exit.' },
    { t: 'scenario', q: 'The trailer seal is 5510347 and the release says 5510374. What does the guard do?', o: ['Hold, photograph, and call security', 'Release it; it\'s clearly a typing error', 'Cut the seal and check the load', 'Fit a new seal and update the release'], a: 0, e: 'A mismatch may be a typo or a replaced seal; security decides.' },
    { t: 'mc', q: 'Why photograph damage and seals at the inbound gate?', o: ['It shows the condition when the yard took custody', 'It is needed to work out the driver\'s trip pay', 'It replaces the bill of lading for that trailer', 'It counts toward the guard\'s hours of service'], a: 0, e: 'Photos prove what arrived, protecting the yard if damage or loss is claimed later.' }
  ],
  takeaways: ['No matching release, no exit.', 'Record seals and condition in and out; check yard counts the same day.'],
  tips: ['Read seal numbers digit by digit against the paperwork.'],
  mistakes: ['Releasing a trailer on "my dispatcher will call you".']
});

deepen('secadvanced.m5.l2', {
  minutes: 18,
  body: [
    { h: 'Finding a fuel loss' },
    { table: { head: ['Unit', 'Fuel level at park (Fri 18:00)', 'Fuel level at start (Mon 06:00)', 'Read'], rows: [
      ['T-140', '78%', '77%', 'Normal'],
      ['T-152', '81%', '42%', 'About half the tank gone while parked'],
      ['T-157', '76%', '39%', 'Same pattern, parked next to T-152'],
      ['T-160', '70%', '70%', 'Normal']
    ] } },
    `Two trucks parked side by side at the back fence lost most of a tank over the weekend. That points to siphoning at one spot, not a fault. Fuel-level alerts on parked units would have flagged it on Saturday.`,
    { h: 'Inside the company' },
    `When records suggest a colleague is involved, such as fuel bought on a company card for a non-company vehicle, you report the facts with dates and amounts to security or HR. You don't confront the person or investigate further yourself.`
  ],
  practiceTitle: 'Stop the quiet losses',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which control fits the problem?', categories: ['Physical lock or barrier', 'Records and counts', 'Lighting and cameras'], items: [
      { text: 'Batteries stolen from trucks parked on the fence line', answer: 'Physical lock or barrier', why: 'Battery box locks stop quick theft.' },
      { text: 'Brake parts used don\'t match work orders', answer: 'Records and counts', why: 'Counts show where parts go.' },
      { text: 'A dark corner where tanks are drained at night', answer: 'Lighting and cameras', why: 'Light and cameras deter and record.' },
      { text: 'New tires swapped for worn ones', answer: 'Records and counts', why: 'Tire records by serial show swaps.' },
      { text: 'Tools vanish from the open shop floor', answer: 'Physical lock or barrier', why: 'Locked storage with sign-out stops casual theft.' },
      { text: 'Repeated visits to the back fence after hours', answer: 'Lighting and cameras', why: 'Cameras show who comes and when.' }
    ] } },
    { exercise: { type: 'extract', prompt: 'Work out the loss.', sourceLabel: 'Weekend fuel check', source: 'Tank size: 150 gallons\nLevel Friday: 80%\nLevel Monday: 40%\nDiesel price: $3.90 a gallon', fields: [
      { label: 'Gallons lost', accept: ['60'] },
      { label: 'Value lost ($)', accept: ['234', '$234', '234.00'] }
    ] } },
    { exercise: { type: 'choose', prompt: 'Fuel card records show a colleague buying fuel for a car. What do you do?', options: [
      { text: 'Confront them in the break room', correct: false, why: 'Confrontation can harm the case and cause conflict.' },
      { text: 'Report the facts with dates and amounts to security or HR', correct: true, why: 'Trained people handle internal cases.' },
      { text: 'Follow them to the fuel station', correct: false, why: 'Investigating yourself is not your role.' },
      { text: 'Post a warning in the team chat', correct: false, why: 'It accuses someone publicly without process.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Two parked trucks side by side lose half a tank over a weekend. What does it point to?', o: ['Siphoning at that parking spot', 'A fault in both fuel gauges', 'Normal fuel use by the reefer', 'Evaporation from warm weather'], a: 0, e: 'Same place, same time, same loss: a theft pattern, not a fault.' },
    { t: 'scenario', q: 'A truck won\'t start on Monday and the battery cables are cut. Who do you tell?', o: ['Maintenance and security, with time and place', 'The driver who was assigned to that truck', 'The customer who is waiting for the load', 'The parts supplier who sold the battery'], a: 0, e: 'Maintenance fixes the truck; security tracks the pattern.' },
    { t: 'mc', q: 'Which helps catch swapped tires?', o: ['Tire records by serial number and position', 'A weekly wash of each tractor in the fleet', 'Asking drivers to report any flat tires', 'Buying new tires from a cheaper supplier'], a: 0, e: 'Recorded serials show when a newer tire has been replaced by an older one.' }
  ],
  takeaways: ['Fuel, batteries, parts and tires are theft targets too.', 'Use locks, records and cameras; report internal cases, don\'t investigate.'],
  tips: ['Set fuel-level alerts on parked units over weekends.'],
  mistakes: ['Confronting a colleague instead of reporting facts.']
});

deepen('secadvanced.m5.l3', {
  minutes: 20,
  body: [
    { h: 'Worked first hour' },
    { table: { head: ['Minute', 'Action', 'Who'], rows: [
      ['0', 'Trailer TR-722 moving from drop yard at 03:10 with an unknown tractor', 'Coordinator sees alert'],
      ['1', 'Check: any driver or yard person in danger? None on site', 'Coordinator'],
      ['2', 'Call security on-call', 'Coordinator'],
      ['4', 'Pull last positions, speed, direction; unit numbers, plates, seal, cargo', 'Coordinator'],
      ['8', 'Security reports to police with location and description', 'Security'],
      ['10–60', 'Live location updates to security every few minutes; timeline kept', 'Coordinator'],
      ['After', 'Customer, insurer and theft networks notified per procedure', 'Security']
    ] } },
    `The coordinator never chases, calls the thieves or sends a driver to look. Their job is data: fast, accurate and timed.`,
    { callout: { kind: 'warning', title: 'Never chase', text: 'No one from the company follows, blocks or confronts a stolen truck. A load can be replaced; a person cannot. Police handle recovery.' } }
  ],
  practiceTitle: 'Run the first hour',
  practice: [
    { exercise: { type: 'classify', prompt: 'Do it now, or leave it to someone else?', categories: ['Coordinator does now', 'Security decides', 'Never'], items: [
      { text: 'Gather last location, speed and direction', answer: 'Coordinator does now', why: 'The desk has the data first.' },
      { text: 'Report the theft to police (no one in danger)', answer: 'Security decides', why: 'Security owns police contact.' },
      { text: 'Ask a nearby driver to follow the trailer', answer: 'Never', why: 'Chasing puts people at risk.' },
      { text: 'Keep a timed log of every update', answer: 'Coordinator does now', why: 'The timeline supports police and insurers.' },
      { text: 'Tell the customer about the theft', answer: 'Security decides', why: 'Security agrees what is shared and when.' },
      { text: 'Block the yard exit with a tractor', answer: 'Never', why: 'Blocking risks injury and confrontation.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'What should you have ready for police? Select all that apply.', options: [
      { text: 'Tractor and trailer numbers with plates', correct: true, why: 'Police search by plate and unit.' },
      { text: 'Trailer description, logos and colour', correct: true, why: 'Helps officers spot it on the road.' },
      { text: 'Last location, time, speed and direction', correct: true, why: 'Tells police where to look.' },
      { text: 'Seal number and cargo type', correct: true, why: 'Confirms the load when found.' },
      { text: 'Your guess about who stole it', correct: false, why: 'Facts help police; guesses can mislead.' },
      { text: 'The driver\'s home address and family details', correct: false, why: 'Private details don\'t help find the trailer.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A trailer is being stolen and a yard worker is close by. What comes first?', options: [
      { text: 'Tell the worker to get away safely; 911 if anyone is threatened', correct: true, why: 'Life safety always comes before the load.' },
      { text: 'Ask the worker to read the thief\'s plate up close', correct: false, why: 'Getting close puts the worker in danger.' },
      { text: 'Pull the GPS history first', correct: false, why: 'Data matters, but people come first.' },
      { text: 'Call the customer', correct: false, why: 'Customer updates come later, via security.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What is the coordinator\'s main job during an active theft?', o: ['Fast, accurate, timed data for security', 'Following the stolen truck in a car', 'Calling the thieves\' phone to negotiate', 'Updating the customer minute by minute'], a: 0, e: 'The desk feeds security and police; it never chases or negotiates.' },
    { t: 'scenario', q: 'Ten minutes in, the trailer turns onto a new highway. What do you do?', o: ['Send security the new road, time and direction', 'Wait until the trailer stops before updating', 'Send a driver to the next exit to watch for it', 'Turn off tracking so the thieves aren\'t alerted'], a: 0, e: 'Live, timed updates let police position units.' },
    { t: 'mc', q: 'Why keep a timed log of every call during the theft?', o: ['Police and insurers rely on it later', 'It counts toward the coordinator\'s hours', 'Customers require it on every load', 'It replaces the incident report'], a: 0, e: 'An accurate timeline supports recovery, claims and any prosecution.' }
  ],
  takeaways: ['Life first, then security, then data.', 'Never chase; give police live, timed facts.'],
  tips: ['Keep unit, plate and description sheets ready for high-value loads.'],
  mistakes: ['Sending a driver or worker to follow or block a stolen truck.']
});

deepen('secadvanced.m5.l4', {
  minutes: 18,
  body: [
    { h: 'Taking the call' },
    { dialog: [
      ['Driver', 'There\'s a girl, maybe fifteen, going truck to truck. A guy in a grey sedan is watching her.'],
      ['Dispatcher', 'Thanks for calling. Are you safe in your cab?'],
      ['Driver', 'Yeah, doors locked.'],
      ['Dispatcher', 'Stay there. Call 911 now and give them the place, the car and the plate if you can see it safely. I\'ll stay on the line in a moment if you need me.'],
      ['Driver', 'Okay. Plate is partly visible.'],
      ['Dispatcher', 'Good. Don\'t go closer for it. I\'ll note the time and place and tell security.']
    ] },
    `The dispatcher keeps the driver safe, points them to 911, and records time and place. Nobody goes over to talk, follow or rescue.`,
    { table: { head: ['Situation', 'Who to call'], rows: [
      ['Someone in immediate danger', '911'],
      ['Signs of trafficking, no immediate danger', 'National Human Trafficking Hotline: 1-888-373-7888, or text 233733'],
      ['Either case, afterwards', 'Tell security so the company is aware']
    ] } }
  ],
  practiceTitle: 'Recognize and report',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which call fits?', categories: ['Call 911', 'Call or text the hotline', 'Not a sign on its own'], items: [
      { text: 'A teenager being pushed into a car against their will', answer: 'Call 911', why: 'Someone is in immediate danger.' },
      { text: 'A young person who seems controlled and can\'t speak for themselves, no visible danger right now', answer: 'Call or text the hotline', why: 'Possible signs without immediate danger.' },
      { text: 'A couple buying coffee together', answer: 'Not a sign on its own', why: 'Ordinary behaviour with no warning signs.' },
      { text: 'Someone injured and afraid, saying they can\'t leave', answer: 'Call 911', why: 'Injury and fear mean danger now.' },
      { text: 'CB messages offering "company" at a truck stop', answer: 'Call or text the hotline', why: 'A known pattern worth reporting.' },
      { text: 'A driver\'s family member riding along with permission', answer: 'Not a sign on its own', why: 'An approved passenger is not a warning sign.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A driver wants to go and talk to the man watching from the car. What do you say?', options: [
      { text: '"Good idea, find out what\'s going on."', correct: false, why: 'Confronting can endanger the driver and the victim.' },
      { text: '"Stay in your cab and let 911 handle it."', correct: true, why: 'Trained responders handle it safely.' },
      { text: '"Take a photo of him up close."', correct: false, why: 'Getting close puts the driver at risk.' },
      { text: '"Offer the girl a ride out of there."', correct: false, why: 'A rescue attempt can go badly wrong.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'What details help a report? Select all that apply.', options: [
      { text: 'Time and exact place', correct: true, why: 'Responders need to know where and when.' },
      { text: 'Descriptions of people', correct: true, why: 'Helps responders identify them.' },
      { text: 'Vehicles and plates, if seen safely', correct: true, why: 'Vehicles can be traced.' },
      { text: 'Proof that it is definitely trafficking', correct: false, why: 'You don\'t need proof to report.' },
      { text: 'The names of the people involved', correct: false, why: 'Don\'t approach anyone to find names.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What is the dispatcher\'s first question to a driver reporting possible trafficking?', o: ['Are you safe where you are?', 'Are you sure it is trafficking?', 'Can you get closer to check?', 'Is the load still on time?'], a: 0, e: 'The driver\'s safety comes first; certainty isn\'t needed to report.' },
    { t: 'scenario', q: 'After a driver calls 911 about possible trafficking, what does the dispatcher do?', o: ['Log time and place and tell security', 'Send another driver to watch the area', 'Post the details in the drivers\' chat', 'Ask the driver to wait and follow the car'], a: 0, e: 'A record and security awareness support the driver and any follow-up.' },
    { t: 'mc', q: 'What does the national hotline accept besides phone calls?', o: ['Text messages to 233733', 'Reports sent by mail', 'Reports made in person', 'Messages through the ELD'], a: 0, e: 'The National Human Trafficking Hotline takes calls at 1-888-373-7888 and texts to 233733.' }
  ],
  takeaways: ['Immediate danger: 911. Otherwise: the hotline. Then tell security.', 'Never confront, follow or rescue; signs aren\'t proof and don\'t need to be.'],
  tips: ['Keep the hotline number on the dispatch desk card.'],
  mistakes: ['Encouraging a driver to approach or confront anyone.']
});

/* ---------- Security Expert ---------- */
deepen('secexpert.m1.l1', {
  minutes: 20,
  body: [
    { h: 'Worked assessment: four loads' },
    { table: { head: ['Load', 'Likelihood', 'Impact', 'Rating', 'Controls'], rows: [
      ['Paper towels, $28,000, weekday daytime run', 'Low', 'Low', 'Low', 'Standard procedures'],
      ['Beer, $90,000, Friday departure, one overnight stop', 'Medium', 'Medium', 'Medium', 'Red-zone rule, approved parking list'],
      ['Laptops, $900,000, holiday weekend at a drop yard', 'High', 'High', 'Critical', 'High-value protocol, no unattended drop, covert tracker'],
      ['Pharmaceuticals, $400,000, new carrier', 'Medium', 'High', 'High', 'Vetted carrier only, tracking and check calls']
    ] } },
    `The rating drives the controls. Paper towels don\'t need a covert tracker; laptops sitting at a drop yard over a holiday weekend need more than a seal.`,
    { h: 'Where likelihood comes from' },
    { ul: [
      'Your own incident and near-miss history, by lane and location',
      'Industry theft data, such as reporting network summaries by state and commodity',
      'Local knowledge from drivers, terminals and police contacts',
      'Timing: holidays and weekends see more theft from parked trailers'
    ] }
  ],
  practiceTitle: 'Rate and match',
  practice: [
    { exercise: { type: 'classify', prompt: 'Rate each situation.', categories: ['Low', 'Medium', 'High or critical'], items: [
      { text: 'Empty trailer inside a fenced, gated terminal on a weekday', answer: 'Low', why: 'Little value and a secure location.' },
      { text: 'Loaded electronics trailer at an unfenced drop yard over a holiday', answer: 'High or critical', why: 'Targeted goods, weak site, long sitting time.' },
      { text: 'Building insulation on a daytime run with one planned stop', answer: 'Low', why: 'Hard to resell and little exposure.' },
      { text: 'Food and beverage load with an overnight stop at a public lot', answer: 'Medium', why: 'Often targeted, with some exposure overnight.' },
      { text: 'Pharmaceuticals with a carrier you have never used', answer: 'High or critical', why: 'High value and an unvetted carrier.' },
      { text: 'Tires on a weekend run with secure parking booked', answer: 'Medium', why: 'Resellable, but parking reduces the risk.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A load rates high likelihood, low impact. Where does it land in the matrix?', options: [
      { text: 'Low', correct: false, why: 'High likelihood lifts it above low.' },
      { text: 'Medium', correct: true, why: 'High likelihood and low impact meet at medium.' },
      { text: 'High', correct: false, why: 'Low impact keeps it below high.' },
      { text: 'Critical', correct: false, why: 'Critical needs high likelihood and high impact.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'Which raise a load\'s theft risk? Select all that apply.', options: [
      { text: 'A commodity that is easy to resell', correct: true, why: 'Thieves target what they can sell quickly.' },
      { text: 'A long weekend parked at a drop yard', correct: true, why: 'Long unattended time gives thieves a window.' },
      { text: 'Load details shared widely in group chats', correct: true, why: 'More people knowing means more leaks.' },
      { text: 'A fenced, lit and gated parking site', correct: false, why: 'That lowers the risk.' },
      { text: 'A vetted company driver with a set route', correct: false, why: 'That lowers the risk.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why keep the strongest controls for the riskiest loads?', o: ['Spreading them evenly wastes money on low risk', 'Strong controls slow every driver down too much', 'Customers refuse loads that carry trackers', 'Insurers forbid strong controls on cheap freight'], a: 0, e: 'Effort should follow risk; spreading it evenly under-protects the risky loads.' },
    { t: 'scenario', q: 'Your incident history shows three thefts at one drop yard this year. What does it change?', o: ['Likelihood for loads parked at that yard', 'Impact for every load across the fleet', 'The cargo value of loads on that lane', 'Nothing until a fourth theft happens there'], a: 0, e: 'Local history raises likelihood for that location.' },
    { t: 'mc', q: 'Which factor belongs on the impact scale?', o: ['Customer penalties for a lost load', 'Thefts reported on the lane last year', 'Weekend parking at an open lot', 'A commodity popular with thieves'], a: 0, e: 'Impact is how bad the loss would be; the others make a loss more likely.' }
  ],
  takeaways: ['Rate likelihood and impact; let the rating set the controls.', 'Use your own history, industry data and local knowledge.'],
  tips: ['Review the risk ratings for your top lanes every quarter.'],
  mistakes: ['One set of controls for every load.']
});

deepen('secexpert.m1.l2', {
  minutes: 19,
  body: [
    { h: 'A written protocol, one page' },
    { table: { head: ['Step', 'Rule', 'Owner'], rows: [
      ['Trigger', 'Value over $250,000, or any load of laptops, phones, GPUs or pharmaceuticals', 'Booking system flags it'],
      ['Driver', 'Vetted company driver or team with hours to clear 200+ miles after pickup', 'Dispatch'],
      ['Route', 'Planned stops at approved secure parking only', 'Dispatch'],
      ['Tracking', 'Tractor and trailer tracking, door sensor, covert tracker above $750,000', 'Security'],
      ['Alerts', 'Deviation, stop and door alerts to the overnight desk, 10-minute escalation limit', 'Overnight desk'],
      ['Check calls', 'Every 2 hours with duress word', 'Overnight desk'],
      ['Need to know', 'Commodity and value hidden from the general board', 'Booking system']
    ] } },
    `The thresholds and lists above are examples. Each company sets its own, often with its cargo insurer, and the point is that the decision is made in advance, not at 22:00 on a Friday.`,
    { callout: { kind: 'tip', title: 'Name the person who watches', text: 'An alert sent to a shared inbox is an alert nobody watches. Route each alert to a named role on shift, with a time limit to act.' } }
  ],
  practiceTitle: 'Build the protocol',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which part of the protocol is this?', categories: ['Driver and route', 'Tracking and alerts', 'Need to know'], items: [
      { text: 'No stop in the first 200 miles after pickup', answer: 'Driver and route', why: 'The red-zone rule is a route control.' },
      { text: 'Door sensor alert to the overnight desk', answer: 'Tracking and alerts', why: 'An alert with a named watcher.' },
      { text: 'Commodity hidden on the general dispatch board', answer: 'Need to know', why: 'Fewer people see what is in the trailer.' },
      { text: 'Covert tracker inside the load', answer: 'Tracking and alerts', why: 'A backup if the main trackers are cut.' },
      { text: 'Vetted team drivers for the run', answer: 'Driver and route', why: 'Teams keep the truck moving and attended.' },
      { text: 'Neutral load description in group messages', answer: 'Need to know', why: 'It avoids advertising valuable freight.' }
    ] } },
    { exercise: { type: 'extract', prompt: 'Apply the trigger.', sourceLabel: 'Protocol trigger', source: 'High-value threshold: $250,000\nAlways high value: laptops, phones, GPUs, pharmaceuticals\nLoad A: furniture, $310,000\nLoad B: phones, $180,000\nLoad C: canned food, $60,000', fields: [
      { label: 'Loads under the protocol (letters)', accept: ['A and B', 'A, B', 'AB', 'A B', 'A,B', 'B and A'] },
      { label: 'Load not under the protocol', accept: ['C', 'Load C'] }
    ] } },
    { exercise: { type: 'choose', prompt: 'The only driver free for a high-value load has 4 hours left. What does the protocol say?', options: [
      { text: 'Send them; they can stop after 200 miles', correct: false, why: 'Four hours may not clear the red zone safely with pickup time.' },
      { text: 'Wait for a driver with enough hours or reschedule pickup', correct: true, why: 'The protocol needs hours to clear the red zone.' },
      { text: 'Send them and skip the check calls', correct: false, why: 'That removes another control.' },
      { text: 'Ask them to drive past their limit just this once', correct: false, why: 'Driving past hours limits is illegal and unsafe.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why set the high-value threshold with the cargo insurer?', o: ['Policies may require controls above set values', 'Insurers pay for each covert tracker you fit', 'Insurers choose the drivers for each such load', 'It lowers the federal liability minimum for you'], a: 0, e: 'Cargo policies often set conditions above certain values; the protocol should meet them.' },
    { t: 'scenario', q: 'Phones worth $180,000 fall below the value threshold. Should the protocol apply?', o: ['Yes, if phones are on the high-value commodity list', 'No, the dollar value alone decides the protocol', 'Yes, but just when the customer asks for it', 'Yes, but just on weekends and public holidays'], a: 0, e: 'Heavily targeted commodities can be covered whatever their price.' },
    { t: 'mc', q: 'What is the purpose of a written high-value protocol?', o: ['Decide controls before pressure hits', 'Make each load slower to book on purpose', 'Replace the need for any check calls', 'Shift the theft risk onto the driver'], a: 0, e: 'Rules set in advance remove judgement calls under time pressure.' }
  ],
  takeaways: ['A written protocol triggers automatically above a threshold.', 'Every alert has a named watcher and a time limit.'],
  tips: ['Test the protocol on one load a month to see if every step happened.'],
  mistakes: ['Sending alerts to a shared inbox nobody watches at night.']
});

deepen('secexpert.m2.l1', {
  minutes: 18,
  body: [
    { h: 'Access review, worked' },
    { table: { head: ['Finding', 'Risk', 'Fix'], rows: [
      ['Two night dispatchers share one telematics login', 'Actions can\'t be traced to a person', 'Individual logins'],
      ['Shop supervisor orders, approves and pays parts invoices', 'One person can create and pay fake invoices', 'Split approval and payment'],
      ['Dispatcher who left in March still has fuel portal access', 'Former staff can unlock cards', 'Same-day leaver checklist for every system'],
      ['A coordinator who moved to billing keeps camera access', 'Access grows with every job move', 'Review access on every role change'],
      ['All dispatchers can see cargo values', 'Leaks of high-value load details', 'Limit values to booking and security roles']
    ] } },
    `Run a review like this every quarter: export users from each system and compare with the staff list and roles.`,
    { callout: { kind: 'info', title: 'Controls protect honest staff', text: 'When access is limited and logged, suspicion doesn\'t fall on everyone after a loss. The record shows who could and who did.' } }
  ],
  practiceTitle: 'Close the gaps',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which control fixes this?', categories: ['Least privilege', 'Separation of duties', 'Leaver process'], items: [
      { text: 'New dispatcher asks for fuel portal admin "just in case"', answer: 'Least privilege', why: 'Give only what the job needs.' },
      { text: 'One person approves and pays the same vendor\'s invoices', answer: 'Separation of duties', why: 'Split approval from payment.' },
      { text: 'A former employee\'s telematics login still works', answer: 'Leaver process', why: 'Remove access on the last day.' },
      { text: 'Every coordinator can view all camera footage', answer: 'Least privilege', why: 'Limit footage to the roles that need it.' },
      { text: 'The same clerk adds vendors and enters payments', answer: 'Separation of duties', why: 'Adding and paying vendors must be split.' },
      { text: 'A contractor\'s account is active months after the job ended', answer: 'Leaver process', why: 'Contractors leave too and need removal.' }
    ] } },
    { exercise: { type: 'extract', prompt: 'Compare users with staff.', sourceLabel: 'Quarterly review', source: 'Fuel portal users: 14\nCurrent staff who need fuel portal access: 9\nOf the extra users, former staff: 3\nOf the extra users, staff who changed role: 2', fields: [
      { label: 'Accounts to remove or change', accept: ['5'] },
      { label: 'Accounts belonging to former staff', accept: ['3'] }
    ] } },
    { exercise: { type: 'choose', prompt: 'Two night dispatchers want to keep sharing a login because "it\'s quicker". What do you say?', options: [
      { text: 'Fine, as long as they trust each other', correct: false, why: 'Shared logins make actions untraceable.' },
      { text: 'Each gets their own login so actions can be traced', correct: true, why: 'Individual logins protect both people and the company.' },
      { text: 'They can share but must change the password monthly', correct: false, why: 'Still untraceable to one person.' },
      { text: 'Let one dispatcher use the system for both', correct: false, why: 'That hides who did what.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'How often should access to sensitive systems be reviewed?', o: ['On a regular schedule and on every role change', 'Once, at the time each system is first set up', 'After a theft or fraud has already happened', 'Whenever staff members ask for a review'], a: 0, e: 'Access drifts with job moves; regular reviews catch it before misuse.' },
    { t: 'scenario', q: 'Fuel cards were unlocked from a former dispatcher\'s login. What do you do first?', o: ['Disable the login and lock affected cards', 'Ask the former dispatcher to explain', 'Change the password and share it again', 'Wait for the monthly fuel report'], a: 0, e: 'Stop further misuse first, then investigate through security.' },
    { t: 'mc', q: 'How do access controls help honest staff?', o: ['Logs show who could and who did act', 'They let staff skip training sessions', 'They remove the need for supervisors', 'They make every system easier to use'], a: 0, e: 'Limited, logged access keeps suspicion off people who had no access.' }
  ],
  takeaways: ['Least privilege, separation of duties, individual logins.', 'Remove access the day someone leaves; review on every role change.'],
  tips: ['Keep one leaver checklist listing every system.'],
  mistakes: ['Shared logins on the night shift.']
});

deepen('secexpert.m2.l2', {
  minutes: 19,
  body: [
    { h: 'The first two hours after a theft' },
    { table: { head: ['Time', 'Partner', 'What they get', 'From'], rows: [
      ['0:15', 'Local police', 'VIN, plates, description, last location and time, live tracking contact', 'Security'],
      ['0:30', 'Reporting network', 'Load and equipment details, location, time', 'Security'],
      ['1:00', 'Shipper or broker', 'Facts and expected delivery impact', 'Agreed account contact'],
      ['Within policy deadline', 'Cargo insurer', 'Notice, police report number, BOL, seal record, value', 'Security or claims'],
      ['As needed', 'Media', 'Statement only if management decides', 'Management']
    ] } },
    `One owner keeps a list of every partner, what they were told and when. That keeps facts consistent and nothing missed.`,
    { h: 'Working with police' },
    { ul: [
      'Give one contact who can share live tracking.',
      'Share facts; let police decide on recovery tactics.',
      'Get the report number; insurers and customers will ask for it.',
      'Ask what evidence police want kept, and keep it.'
    ] }
  ],
  practiceTitle: 'Tell the right people',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which partner needs this first?', categories: ['Police', 'Insurer', 'Shipper or broker'], items: [
      { text: 'Live tracking location of the stolen trailer', answer: 'Police', why: 'Police use it for recovery.' },
      { text: 'Claim notice with the police report number', answer: 'Insurer', why: 'Insurers need notice within the policy deadline.' },
      { text: 'Status of their freight and impact on delivery', answer: 'Shipper or broker', why: 'It is their freight and their customer.' },
      { text: 'VIN and plates for the stolen vehicle entry', answer: 'Police', why: 'Police enter them into stolen vehicle records.' },
      { text: 'Seal record and controls in place', answer: 'Insurer', why: 'They assess the claim against policy conditions.' },
      { text: 'Replacement load plan', answer: 'Shipper or broker', why: 'They need to plan for their customer.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'Police ask your coordinator to follow the trailer in a car. What does security say?', options: [
      { text: 'Agree, to help recovery', correct: false, why: 'Staff never chase; it puts people at risk.' },
      { text: 'Decline and keep giving live tracking data', correct: true, why: 'Data helps police without endangering staff.' },
      { text: 'Send a driver instead', correct: false, why: 'Drivers shouldn\'t chase either.' },
      { text: 'Stop sharing tracking data', correct: false, why: 'Police need the live data.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'What does an insurer usually need for a cargo theft claim? Select all that apply.', options: [
      { text: 'Police report number', correct: true, why: 'It confirms the theft was reported.' },
      { text: 'BOL and seal records', correct: true, why: 'They show what was loaded and sealed.' },
      { text: 'Timeline and controls in place', correct: true, why: 'Policies may set required controls.' },
      { text: 'The driver\'s social media history', correct: false, why: 'Not part of a standard claim file.' },
      { text: 'A guess at who did it', correct: false, why: 'Claims rely on documented facts.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why should one person own outside communication after a theft?', o: ['Facts stay consistent and nothing is missed', 'It saves on the company\'s phone and email costs', 'Police will speak with one company contact', 'It is a condition written into cargo policies'], a: 0, e: 'One owner prevents conflicting stories and missed notices.' },
    { t: 'scenario', q: 'The insurer\'s policy requires notice within a set time. When do you send it?', o: ['Within the deadline, even before all facts are in', 'After the trailer has been found or written off', 'Once the police have closed their investigation', 'When the loss turns out to be over the deductible'], a: 0, e: 'Missing the notice deadline can put the claim at risk; update later.' },
    { t: 'mc', q: 'Why alert a theft reporting network?', o: ['Others can watch for the load and trailer', 'It replaces the need for a police report', 'It makes the insurer pay the claim faster', 'It is the way the customer gets told'], a: 0, e: 'Networks spread alerts and help recovery and pattern tracking.' }
  ],
  takeaways: ['Police first, then networks, customer and insurer, through one owner.', 'Get the report number and meet the insurer\'s notice deadline.'],
  tips: ['Keep a partner contact sheet ready before any theft.'],
  mistakes: ['Letting several people tell different stories to partners.']
});

deepen('secexpert.m2.l3', {
  minutes: 18,
  body: [
    { h: 'Worked review: the holiday trailer' },
    { table: { head: ['Control', 'Existed?', 'Worked?', 'Why not?'], rows: [
      ['High-value protocol', 'Yes', 'No', 'Load booked as "general freight"; trigger missed'],
      ['Door alert', 'Yes', 'No', 'Sent to a shared inbox nobody watched on the holiday'],
      ['Yard gate', 'No', '—', 'Drop yard had no gate'],
      ['Seal and BOL', 'Yes', 'Yes', 'Seal records helped the claim']
    ] } },
    { table: { head: ['Action', 'Owner', 'Due'], rows: [
      ['Booking system flags listed commodities automatically', 'IT and security', '30 days'],
      ['High-value alerts routed to the overnight desk, 10-minute limit', 'Security', '7 days'],
      ['No high-value drops at ungated yards', 'Operations', 'Now'],
      ['Check that all three actions work', 'Security', '60 days']
    ] } },
    `Every action changes the system, has an owner and a date, and is checked later.`
  ],
  practiceTitle: 'Find the root cause',
  practice: [
    { exercise: { type: 'classify', prompt: 'Weak or strong action?', categories: ['Weak: relies on reminders', 'Strong: changes the system', 'Not an action'], items: [
      { text: '"Remind drivers about the red zone."', answer: 'Weak: relies on reminders', why: 'Reminders fade quickly and change no process.' },
      { text: 'Booking check: high-value loads need enough driver hours to clear 200 miles', answer: 'Strong: changes the system', why: 'The rule runs every time.' },
      { text: '"The driver should have known better."', answer: 'Not an action', why: 'Blame is not a fix.' },
      { text: 'Route alerts to a named role with a time limit', answer: 'Strong: changes the system', why: 'Someone always owns the alert.' },
      { text: '"Watch alerts more closely."', answer: 'Weak: relies on reminders', why: 'It changes nothing concrete.' },
      { text: '"It was bad luck."', answer: 'Not an action', why: 'Luck explains nothing and fixes nothing.' }
    ] } },
    { exercise: { type: 'order', prompt: 'Order the review steps.', items: [
      'Build the timeline from records',
      'List which controls existed and which worked',
      'Ask why each failure happened',
      'Agree actions with owners and dates',
      'Check later that actions were done and work'
    ] } },
    { exercise: { type: 'choose', prompt: '"The driver stopped in the red zone." Ask why. The load left with 3 hours of driving. Why? Nobody checked hours at booking. What is the fix?', options: [
      { text: 'Discipline the driver', correct: false, why: 'The driver had too few hours to clear the zone.' },
      { text: 'Add an hours check to high-value booking', correct: true, why: 'It fixes the cause the company controls.' },
      { text: 'Tell drivers to drive faster', correct: false, why: 'Speeding to beat the clock is unsafe and illegal.' },
      { text: 'Drop the red-zone rule', correct: false, why: 'The rule is sound; the booking failed it.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'When do you stop asking "why" in a root-cause review?', o: ['When you reach something the company can change', 'When you find the person who made the mistake', 'After exactly three rounds of asking why', 'When the review meeting runs out of time'], a: 0, e: 'The aim is a cause the company can fix, not a name.' },
    { t: 'scenario', q: 'Ninety days after a review, nobody has checked whether the actions worked. What is missing?', o: ['The follow-up check with an owner', 'A second review of the same theft', 'A larger budget for security', 'A new policy document'], a: 0, e: 'Actions need a check that they were done and work.' },
    { t: 'mc', q: 'Why should a review focus on the system rather than blame?', o: ['People report honestly when they aren\'t blamed', 'Company policies forbid naming any person in it', 'People cause very few failures in practice', 'Reviews must be kept short to be useful'], a: 0, e: 'Blame shuts down reporting; system fixes prevent repeats.' }
  ],
  takeaways: ['Timeline, controls, why, actions, follow-up.', 'Strong actions change the system and have owners and dates.'],
  tips: ['Review near misses too; they are cheaper lessons.'],
  mistakes: ['Ending a review with "remind everyone" and no owner.']
});

deepen('secexpert.m3.l2', {
  minutes: 17,
  body: [
    { h: 'A one-page monthly report' },
    { table: { head: ['Metric', 'Jul', 'Aug', 'Sep', 'Read'], rows: [
      ['Thefts (successful)', '0', '0', '1', 'Lagging'],
      ['Attempts stopped', '2', '4', '7', 'Rising: attackers targeting us'],
      ['Median minutes alert → escalation', '8', '14', '26', 'Slipping: monitoring weakening'],
      ['Yard checks on schedule', '98%', '90%', '71%', 'Slipping'],
      ['High-value loads meeting every step', '96%', '92%', '84%', 'Slipping'],
      ['Review actions closed on time', '5 of 5', '3 of 5', '2 of 6', 'Slipping']
    ] } },
    `July and August show no thefts, but every leading indicator was getting worse. September's theft was predictable from them.`,
    { h: 'Recommend a decision' },
    { msg: { kind: 'note', title: 'Recommendation', text: 'Add one overnight monitoring seat (cost about $55,000 a year) to bring alert-to-escalation back under 10 minutes. September\'s single theft cost $310,000 before recovery.' } }
  ],
  practiceTitle: 'Read the metrics',
  practice: [
    { exercise: { type: 'classify', prompt: 'Sort each metric.', categories: ['Leading', 'Lagging', 'Not a useful security metric'], items: [
      { text: 'Value of cargo stolen this quarter', answer: 'Lagging', why: 'It counts losses after they happen.' },
      { text: 'Percentage of yard checks done on schedule', answer: 'Leading', why: 'It measures a preventive habit.' },
      { text: 'Median minutes from alert to escalation', answer: 'Leading', why: 'It shows whether monitoring works.' },
      { text: 'Trailers recovered after theft', answer: 'Lagging', why: 'It measures the outcome of a theft.' },
      { text: 'Number of emails the security team sent', answer: 'Not a useful security metric', why: 'Activity volume says nothing about protection.' },
      { text: 'Size of the security office', answer: 'Not a useful security metric', why: 'Space doesn\'t measure risk or controls.' }
    ] } },
    { exercise: { type: 'extract', prompt: 'Read the trend.', sourceLabel: 'Alert to escalation (median minutes)', source: 'Jul: 8\nAug: 14\nSep: 26\nTarget: 10', fields: [
      { label: 'Minutes over target in September', accept: ['16'] },
      { label: 'First month over target', accept: ['Aug', 'August'] }
    ] } },
    { exercise: { type: 'choose', prompt: 'A manager offers a bonus to the terminal with the fewest incidents reported. What do you suggest instead?', options: [
      { text: 'Reward reporting and leading measures like checks done', correct: true, why: 'It rewards prevention without hiding incidents.' },
      { text: 'Double the bonus to motivate staff', correct: false, why: 'A bigger bonus makes under-reporting worse.' },
      { text: 'Fine terminals with any incident', correct: false, why: 'Fines also drive hiding.' },
      { text: 'Stop measuring incidents', correct: false, why: 'You still need to know what happened.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What makes a security report useful to management?', o: ['Trends, leading measures and a recommended decision', 'A long list of each alert raised over the month', 'The total value of stolen cargo for the month', 'Technical details on each tracker model in use'], a: 0, e: 'Management funds what it can see and decide on.' },
    { t: 'scenario', q: 'Attempts stopped rise from 2 to 7 in three months. What does it suggest?', o: ['Attackers are targeting the company more', 'Security staff have become less careful', 'The controls have stopped working well', 'Attempts that fail no longer matter much'], a: 0, e: 'More stopped attempts show pressure is rising, even if controls are holding.' },
    { t: 'mc', q: 'A quarter shows zero thefts but falling yard checks. How do you read it?', o: ['Risk is rising despite no losses yet', 'Security is working as designed', 'Yard checks are no longer needed', 'Thefts have moved to other fleets'], a: 0, e: 'Weak leading indicators point to future losses.' }
  ],
  takeaways: ['Track leading and lagging metrics together.', 'Report trends and recommend a decision; reward reporting.'],
  tips: ['Keep the monthly report to one page.'],
  mistakes: ['Reading zero thefts as proof the controls work.']
});

deepen('secexpert.m4.l1', {
  minutes: 20,
  body: [
    { h: 'Worked gap analysis' },
    { table: { head: ['Requirement area', 'Our control', 'Evidence', 'Gap', 'Owner / due'], rows: [
      ['Physical security of the yard', 'Fence, lights, gate', 'Site photos, gate logs', 'Camera retention only 7 days', 'Facilities / 60 days'],
      ['Personnel screening', 'Background checks for drivers', 'HR records', 'Not done for gate staff', 'HR / 30 days'],
      ['Seal control', 'Seal log at pickup and delivery', 'Seal logs', 'No check at stops', 'Operations / 30 days'],
      ['Training', 'Annual awareness course', 'Attendance list', 'No role-based content', 'Security / 90 days'],
      ['Incident reporting', 'Incident form', 'Reports', 'No post-incident review records', 'Security / 30 days']
    ] } },
    `The gap list becomes the work plan. Auditors look for written procedures that match practice, records that prove it, and evidence that you learn from incidents.`,
    { callout: { kind: 'info', title: 'Check the current version', text: 'TAPA and CBP update their requirements. Work from the current published standard or CTPAT minimum security criteria, not an old copy.' } }
  ],
  practiceTitle: 'Get audit-ready',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which control area does this requirement belong to?', categories: ['Physical security', 'People', 'Procedures and records'], items: [
      { text: 'Fenced, lit yard with controlled gates', answer: 'Physical security', why: 'It protects the site itself.' },
      { text: 'Background screening for staff in sensitive roles', answer: 'People', why: 'It concerns who is trusted with access.' },
      { text: 'Seal logs at pickup, stops and delivery', answer: 'Procedures and records', why: 'A written process with records.' },
      { text: 'Security awareness training records', answer: 'People', why: 'It shows staff were trained.' },
      { text: 'Camera coverage of trailer parking', answer: 'Physical security', why: 'It protects equipment on site.' },
      { text: 'Post-incident review reports', answer: 'Procedures and records', why: 'They prove the program learns.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'An auditor asks a gate guard how releases are checked. The guard isn\'t sure. What does it show?', options: [
      { text: 'Training gap: the procedure exists but staff can\'t explain it', correct: true, why: 'Auditors expect staff to know their part.' },
      { text: 'Nothing; the written procedure is enough', correct: false, why: 'Paper without practice fails audits.' },
      { text: 'The guard should be dismissed', correct: false, why: 'It points to training, not one person.' },
      { text: 'The auditor asked the wrong person', correct: false, why: 'Gate staff are exactly who should know.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'What evidence helps an audit? Select all that apply.', options: [
      { text: 'Seal logs and gate records', correct: true, why: 'They prove controls run daily.' },
      { text: 'Access review records', correct: true, why: 'They show access is managed.' },
      { text: 'Incident reports with follow-up actions', correct: true, why: 'They show the program improves.' },
      { text: 'A procedure nobody follows', correct: false, why: 'Auditors check practice, not just paper.' },
      { text: 'Marketing brochures about security', correct: false, why: 'Claims are not evidence.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What does CTPAT membership mainly offer a carrier?', o: ['Fewer inspections and faster border processing', 'A federal subsidy for new security equipment', 'Exemption from customs paperwork at the border', 'Lower federal liability minimums for members'], a: 0, e: 'CBP offers members benefits such as fewer inspections and faster processing.' },
    { t: 'scenario', q: 'A gap analysis finds no seal checks at stops. What makes the fix audit-ready?', o: ['A procedure, training, records and an owner', 'A memo telling all drivers to check seals', 'A plan to fix it some time before the audit', 'An exemption request sent to the auditor'], a: 0, e: 'Auditors look for written steps, trained staff and records that prove it runs.' },
    { t: 'mc', q: 'What do TAPA FSR and TSR cover?', o: ['Facility and trucking security for valuable goods', 'Driver hours of service and vehicle inspections', 'Customs filings for goods imported into the US', 'Packaging and labels for hazardous materials'], a: 0, e: 'TAPA\'s FSR covers facilities and TSR covers trucking security.' }
  ],
  takeaways: ['Map each requirement to a control, find gaps, assign owners.', 'Audits check practice and records, not just written procedures.'],
  tips: ['Run a mock audit with staff interviews before the real one.'],
  mistakes: ['Writing procedures that don\'t match what people do.']
});

deepen('secexpert.m4.l2', {
  minutes: 20,
  body: [
    { h: 'Tabletop: ransomware at 04:00' },
    { table: { head: ['Hour', 'Situation', 'Decision'], rows: [
      ['04:00', 'TMS and file server encrypted; ransom note on screens', 'IT isolates systems; crisis lead called'],
      ['04:30', 'Dispatch can\'t see loads', 'Switch to the printed board from last night\'s export and the phone list'],
      ['06:00', 'Drivers starting shifts', 'Loads confirmed by phone; ELDs still work independently'],
      ['08:00', 'Customers asking for updates', 'One message per customer from the account owner'],
      ['Day 2', 'Restore from offline backups tested last quarter', 'Billing catches up from paper records']
    ] } },
    `The fleet survives because the manual fallback existed and the backups were tested. Paying a ransom is a decision for executives with legal and law-enforcement advice, never for the night desk.`,
    { h: 'NIST CSF 2.0 in fleet terms' },
    { table: { head: ['Function', 'Fleet example'], rows: [
      ['Govern', 'Who owns cyber risk; policy and budget'],
      ['Identify', 'List of systems: TMS, ELD, telematics, fuel cards, payroll'],
      ['Protect', 'Two-step sign-in, least privilege, updates'],
      ['Detect', 'Alerts on unusual sign-ins'],
      ['Respond', 'Incident plan, who calls whom'],
      ['Recover', 'Offline backups and manual dispatch']
    ] } }
  ],
  practiceTitle: 'Be ready for the outage',
  practice: [
    { exercise: { type: 'classify', prompt: 'Match each control to a NIST function.', categories: ['Protect', 'Detect', 'Recover'], items: [
      { text: 'Two-step sign-in on the TMS', answer: 'Protect', why: 'It blocks stolen passwords from working.' },
      { text: 'Alerts on unusual sign-ins', answer: 'Detect', why: 'It spots attacks in progress.' },
      { text: 'Restoring from offline backups', answer: 'Recover', why: 'It brings systems back after an attack.' },
      { text: 'Prompt software updates', answer: 'Protect', why: 'It closes known weaknesses.' },
      { text: 'Monitoring for mass file changes', answer: 'Detect', why: 'Ransomware changes many files fast.' },
      { text: 'Manual dispatch board from a nightly export', answer: 'Recover', why: 'It keeps operations running during recovery.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'Which basics give the most protection? Select all that apply.', options: [
      { text: 'Two-step sign-in on email, TMS and banking', correct: true, why: 'Stops most stolen-password attacks.' },
      { text: 'Offline backups tested by restoring', correct: true, why: 'Untested backups often fail when needed.' },
      { text: 'Removing old and unused accounts', correct: true, why: 'Old accounts are easy entry points.' },
      { text: 'One shared admin password for all staff', correct: false, why: 'Shared admin access spreads risk.' },
      { text: 'Backups on the same server as the data', correct: false, why: 'Ransomware encrypts those too.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'The night desk sees a ransom note on the TMS screen. What do they do first?', options: [
      { text: 'Follow the incident plan: call IT and the crisis lead', correct: true, why: 'Fast escalation limits the spread.' },
      { text: 'Pay the ransom from the company card', correct: false, why: 'Ransom decisions sit with executives and legal.' },
      { text: 'Restart every computer to clear it', correct: false, why: 'Restarts can spread damage and destroy evidence.' },
      { text: 'Email the attackers to negotiate', correct: false, why: 'Only authorized people deal with attackers.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why must at least one backup be offline?', o: ['Ransomware can encrypt connected backups', 'Offline backups restore much faster', 'Insurers require paper copies of data', 'Online backups are not legal for fleets'], a: 0, e: 'A backup the attacker can reach can be encrypted too.' },
    { t: 'scenario', q: 'Backups exist but have never been restored. What is the risk?', o: ['They may fail when you need them most', 'They take up too much storage space', 'They break hours-of-service records', 'They slow down the TMS each night'], a: 0, e: 'Only a test restore proves a backup works.' },
    { t: 'mc', q: 'Who decides whether to pay a ransom?', o: ['Executives, with legal and police advice', 'The IT technician who is on call that night', 'The dispatcher who first found the note', 'The vendor of the system that was encrypted'], a: 0, e: 'Paying has legal, financial and ethical consequences; executives decide with advice.' }
  ],
  takeaways: ['Two-step sign-in, tested offline backups, least privilege.', 'Plan manual dispatch and billing before you need them.'],
  tips: ['Run a ransomware tabletop with dispatch once a year.'],
  mistakes: ['Keeping the only backup on the same network.']
});

deepen('secexpert.m4.l3', {
  minutes: 19,
  body: [
    { h: 'Quarterly vendor access review' },
    { table: { head: ['Vendor', 'Finding', 'Action'], rows: [
      ['Tow company', 'Shared login to the telematics map', 'Named accounts for each dispatcher; map limited to assigned units'],
      ['Former IT provider', 'Remote tool still on three servers', 'Remove now; add offboarding checklist'],
      ['Mobile repair vendor', 'Yard badge valid 24/7', 'Limit to contracted hours'],
      ['Factoring company', 'Contract has no breach-notice term', 'Add at renewal; legal to review'],
      ['Telematics provider', 'Access matches contract', 'No change']
    ] } },
    `Every vendor with access has an owner inside the company. The owner starts and ends access, and answers for it in the review.`,
    { h: 'Contract terms that matter' },
    { ul: [
      'Confidentiality of your data and your customers\' data',
      'Breach notice within a set time',
      'Return or deletion of data when the contract ends',
      'Background checks for vendor staff with keys or yard access, where needed',
      'Your right to review their security'
    ] }
  ],
  practiceTitle: 'Control vendor access',
  practice: [
    { exercise: { type: 'classify', prompt: 'What does this finding need?', categories: ['Remove access now', 'Limit the access', 'No change'], items: [
      { text: 'A former IT provider\'s remote tool is still active', answer: 'Remove access now', why: 'The vendor no longer works for you.' },
      { text: 'A repair vendor\'s badge works around the clock', answer: 'Limit the access', why: 'Access should match contracted hours.' },
      { text: 'Current telematics provider with access matching its contract', answer: 'No change', why: 'Access fits the agreed scope.' },
      { text: 'A tow company sees the live map of every truck', answer: 'Limit the access', why: 'Limit to units they are recovering.' },
      { text: 'A contractor\'s login active after the project ended', answer: 'Remove access now', why: 'Work ended, so access should end.' },
      { text: 'Named yard badges for current shop staff during contracted hours', answer: 'No change', why: 'Minimum access for the time needed.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'Your TMS vendor reports a breach. Which contract term helps you most right now?', options: [
      { text: 'Breach notice and cooperation duties', correct: true, why: 'You learn what was exposed and when.' },
      { text: 'The vendor\'s logo usage rights', correct: false, why: 'Branding terms don\'t help in a breach.' },
      { text: 'The monthly invoice due date', correct: false, why: 'Payment terms don\'t address the breach.' },
      { text: 'The training session schedule', correct: false, why: 'Training dates won\'t contain the breach.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'Which belong on a vendor offboarding checklist? Select all that apply.', options: [
      { text: 'Disable accounts and remote tools', correct: true, why: 'Old remote access is a common entry point.' },
      { text: 'Collect keys, badges and fobs', correct: true, why: 'Physical access must end too.' },
      { text: 'Confirm data is returned or deleted', correct: true, why: 'Your data shouldn\'t stay with a former vendor.' },
      { text: 'Keep their access in case they return', correct: false, why: 'Unused access is risk with no benefit.' },
      { text: 'Share their passwords with the new vendor', correct: false, why: 'New vendors need their own named accounts.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What should vendor access be based on?', o: ['The minimum needed, for the time needed', 'The access the vendor requests at signing', 'Full access to avoid delays in support', 'The same access as senior managers'], a: 0, e: 'Minimum access limits the damage if a vendor is breached.' },
    { t: 'scenario', q: 'Nobody can say who owns a vendor\'s access. What do you set up?', o: ['A named internal owner for each vendor', 'A shared inbox for all vendor requests', 'A yearly letter asking vendors to check', 'A rule that vendors manage their access'], a: 0, e: 'An owner starts, reviews and ends access.' },
    { t: 'mc', q: 'Why use named accounts for vendor staff?', o: ['Actions can be traced and removed per person', 'Named accounts cost less to license per seat', 'Vendor staff find one shared name easier', 'It removes the need for quarterly access reviews'], a: 0, e: 'Individual accounts make access traceable and easy to end for one person.' }
  ],
  takeaways: ['Inventory every vendor\'s access with an internal owner.', 'Minimum access, named accounts, quarterly review, clean offboarding.'],
  tips: ['Add vendor offboarding to the contract-end checklist.'],
  mistakes: ['Leaving a former vendor\'s remote tool installed.']
});

deepen('secexpert.m4.l4', {
  minutes: 18,
  body: [
    { h: 'A year of training, planned' },
    { table: { head: ['Month', 'Drivers', 'Dispatch', 'Accounts payable', 'Gate'], rows: [
      ['Jan', 'Red zone and parking (10 min)', 'Caller verification', 'Bank change fraud', 'Release checks'],
      ['Apr', 'Seals and duress words', 'Phishing test + debrief', 'Phishing test + debrief', 'Visitor handling'],
      ['Jul', 'Real case review', 'Fictitious pickup case', 'Fake invoice case', 'Seal mismatch drill'],
      ['Oct', 'Holiday theft season', 'Holiday monitoring plan', 'Year-end payment scams', 'Yard count drill']
    ] } },
    `Short, role-based and repeated beats one long annual course. Each item ties to a behaviour you can measure.`,
    { h: 'Measure behaviour' },
    { table: { head: ['Training', 'Behaviour measure'], rows: [
      ['Phishing awareness', 'Report rate on simulations'],
      ['Caller verification', 'Callbacks done on test calls'],
      ['Seals', 'Seal log completion'],
      ['Incident reporting', 'Time from incident to report']
    ] } }
  ],
  practiceTitle: 'Train what matters',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which group needs this training most?', categories: ['Drivers', 'Accounts payable', 'Gate staff'], items: [
      { text: 'Verifying bank detail changes', answer: 'Accounts payable', why: 'They process payment changes.' },
      { text: 'Red zone and safe parking', answer: 'Drivers', why: 'Drivers choose where to stop.' },
      { text: 'Matching releases to drivers and trailers', answer: 'Gate staff', why: 'The gate is where trailers are released.' },
      { text: 'Duress words on check calls', answer: 'Drivers', why: 'Drivers use them under threat.' },
      { text: 'Spotting lookalike email domains on invoices', answer: 'Accounts payable', why: 'Invoices arrive by email to them.' },
      { text: 'Recording seals on inbound trailers', answer: 'Gate staff', why: 'They log every inbound trailer.' }
    ] } },
    { exercise: { type: 'extract', prompt: 'Read the phishing results.', sourceLabel: 'Simulation, 200 staff', source: 'Clicked the link: 12\nReported the email: 90', fields: [
      { label: 'Click rate (%)', accept: ['6', '6%'] },
      { label: 'Report rate (%)', accept: ['45', '45%'] }
    ] } },
    { exercise: { type: 'choose', prompt: 'A manager wants to publish a list of who clicked the phishing test. What do you suggest?', options: [
      { text: 'Thank reporters and coach clickers privately', correct: true, why: 'Rewarding reports builds the habit you want.' },
      { text: 'Publish the list to shame people', correct: false, why: 'Shaming makes people hide mistakes.' },
      { text: 'Stop phishing tests altogether', correct: false, why: 'Tests build and measure the skill.' },
      { text: 'Fire anyone who clicked twice', correct: false, why: 'Discipline is HR\'s call and rarely the first step.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Which shows security training is working?', o: ['Changed behaviour, such as more reports', 'Full attendance at the annual course', 'The number of slides in each course', 'Staff saying they enjoyed the course'], a: 0, e: 'Behaviour change is the goal; attendance shows only presence.' },
    { t: 'scenario', q: 'Phishing reports rise from 5% to 45% in a year. Why does it matter?', o: ['Attacks are caught earlier by more people', 'Fewer phishing emails reach staff inboxes', 'Staff spend less time reading their email', 'The company email filter needs replacing'], a: 0, e: 'Every report is an early warning that can stop an attack.' },
    { t: 'mc', q: 'Why tailor training by role?', o: ['Each role faces different attacks', 'Shorter courses cost much less', 'Regulators require five separate courses', 'Managers need no training'], a: 0, e: 'AP sees payment fraud, gates see fake releases, drivers see theft at stops.' }
  ],
  takeaways: ['Short, role-based, repeated training.', 'Measure behaviour; reward reporting.'],
  tips: ['Use real, anonymized cases from your own fleet.'],
  mistakes: ['Shaming people who click on phishing tests.']
});

deepen('secexpert.m5.l1', {
  minutes: 20,
  body: [
    { h: 'Continuity table' },
    { table: { head: ['Critical process', 'Can stop for', 'Fallback', 'Owner'], rows: [
      ['Dispatch and driver contact', '1 hour', 'Printed board from nightly export, phone tree, second terminal', 'Operations'],
      ['Tracking', '4 hours', 'Driver check calls every 2 hours', 'Operations'],
      ['Billing', '3 days', 'Paper PODs scanned later', 'Finance'],
      ['Payroll', 'Until payday', 'Previous run repeated, then corrected', 'HR and finance'],
      ['Customer updates', '2 hours', 'Template messages from account owners', 'Communications']
    ] } },
    `The "can stop for" column sets priorities in a crisis. Dispatch comes back first because drivers on the road need contact within the hour.`,
    { h: 'First message to staff' },
    { msg: { kind: 'note', title: 'All staff · 03:10', text: 'A fire has closed the Dallas terminal. Everyone is safe. Dispatch is running from Fort Worth; drivers, call the usual number. Do not go to the Dallas site. Next update 07:00. Media questions go to the communications lead.' } }
  ],
  practiceTitle: 'Run the crisis',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which crisis role handles this?', categories: ['Operations', 'Communications', 'HR'], items: [
      { text: 'Move dispatch to the backup site', answer: 'Operations', why: 'Operations keeps freight moving.' },
      { text: 'Statement to customers and media', answer: 'Communications', why: 'One voice speaks for the company.' },
      { text: 'Support for staff affected by the fire', answer: 'HR', why: 'HR looks after people and families.' },
      { text: 'Reroute drivers away from the closed terminal', answer: 'Operations', why: 'Driver routing is an operations task.' },
      { text: 'Message staff before they hear it on the news', answer: 'Communications', why: 'Staff should hear facts from the company first.' },
      { text: 'Arrange time off and counselling for witnesses', answer: 'HR', why: 'People support sits with HR.' }
    ] } },
    { exercise: { type: 'order', prompt: 'A terminal fire at 02:00. Order the first steps.', items: [
      'Confirm everyone is safe and accounted for',
      'Crisis lead activates the plan',
      'Move dispatch to the backup site with offline lists',
      'Tell staff and drivers what to do',
      'Update customers through one voice'
    ] } },
    { exercise: { type: 'choose', prompt: 'The continuity plan has never been tested. What is the best next step?', options: [
      { text: 'Run a tabletop exercise and fix what fails', correct: true, why: 'Exercises find gaps before a real crisis.' },
      { text: 'Print more copies of the plan', correct: false, why: 'Copies don\'t prove it works.' },
      { text: 'Wait for a real crisis to test it', correct: false, why: 'A real crisis is the costliest test.' },
      { text: 'Rewrite it from scratch every year', correct: false, why: 'Rewriting without testing repeats the gaps.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why list how long each process can stop?', o: ['It sets recovery priorities in a crisis', 'It is used to set staff overtime rates', 'Insurers use it to set premiums', 'It decides who joins the crisis team'], a: 0, e: 'Processes that can stop least come back first.' },
    { t: 'scenario', q: 'Staff are seeing the fire on social media before any company message. What went wrong?', o: ['Staff weren\'t told early by the company', 'The fire spread faster than expected', 'The media were told about the fire first', 'Dispatch moved sites too slowly'], a: 0, e: 'Staff and drivers should hear first, from the company, with facts.' },
    { t: 'mc', q: 'Where should crisis contacts and plans be kept?', o: ['Available offline as well as online', 'On the terminal file server only', 'In one manager\'s desk drawer', 'In the crisis lead\'s memory'], a: 0, e: 'A fire or cyber attack can take out the systems holding the plan.' }
  ],
  takeaways: ['Know which processes come back first and their fallbacks.', 'One voice, staff first, facts only; test the plan yearly.'],
  tips: ['Keep a printed contact sheet at a second site.'],
  mistakes: ['Keeping the only copy of the plan on the server that fails.']
});

deepen('secexpert.m5.l2', {
  minutes: 20,
  body: [
    { h: 'A custody record' },
    { table: { head: ['Item', 'Collected by', 'When', 'From', 'Stored', 'Handed to'], rows: [
      ['Yard camera export, 02:00–04:00, hash recorded', 'R. Diaz (security)', '06 Mar 08:15', 'Recorder, yard north', 'Evidence drive, access logged', 'Legal, 07 Mar 10:00'],
      ['Gate log pages 14–15 (original)', 'R. Diaz', '06 Mar 08:40', 'Gate office', 'Locked cabinet', '—'],
      ['GPS export TR-722, 00:00–06:00', 'K. Moss (ops)', '06 Mar 09:05', 'Telematics portal', 'Evidence drive', 'Police, 06 Mar 15:30']
    ] } },
    `Each item shows who, when, where from, where kept and who received it. Investigators work on copies; originals stay untouched.`,
    { callout: { kind: 'warning', title: 'Don\'t investigate alone', text: 'Interviews, discipline and police referrals go through HR, legal and management. A manager acting alone can ruin a case and expose the company.' } }
  ],
  practiceTitle: 'Protect the evidence',
  practice: [
    { exercise: { type: 'classify', prompt: 'Who usually leads this step?', categories: ['Security', 'HR', 'Legal'], items: [
      { text: 'Preserve camera footage with a custody record', answer: 'Security', why: 'Security collects and protects evidence.' },
      { text: 'Interview an employee about missing parts', answer: 'HR', why: 'HR or trained investigators run interviews.' },
      { text: 'Issue a hold so nothing is deleted', answer: 'Legal', why: 'Legal holds come from legal.' },
      { text: 'Export GPS history for the incident window', answer: 'Security', why: 'Evidence gathering belongs to security.' },
      { text: 'Decide on discipline after the facts are known', answer: 'HR', why: 'Discipline follows HR process.' },
      { text: 'Decide whether to refer the case to police', answer: 'Legal', why: 'Referral is a legal and executive decision.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A manager exported a clip to their phone and the recorder has since overwritten the original. What was missing?', options: [
      { text: 'A preserved original with a custody record', correct: true, why: 'Without it, the copy\'s integrity can be challenged.' },
      { text: 'A higher-resolution phone', correct: false, why: 'Image quality isn\'t the problem.' },
      { text: 'A second clip from another angle', correct: false, why: 'More copies still lack custody records.' },
      { text: 'Nothing; any copy is fine in court', correct: false, why: 'Copies without custody can be challenged.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'Which belong in an investigation plan? Select all that apply.', options: [
      { text: 'The question to answer', correct: true, why: 'It keeps the work focused.' },
      { text: 'Who investigates', correct: true, why: 'Trained people avoid mistakes.' },
      { text: 'Who needs to know', correct: true, why: 'Confidentiality protects people and the case.' },
      { text: 'The suspect\'s name before any facts', correct: false, why: 'Presume nothing; follow the facts.' },
      { text: 'Promises to witnesses about outcomes', correct: false, why: 'Investigators never make promises.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What does a chain of custody show?', o: ['Evidence wasn\'t changed while it was held', 'Who is guilty in the investigation', 'How much the incident cost the company', 'Which staff were working that night'], a: 0, e: 'It records who held the evidence, when and where, proving integrity.' },
    { t: 'scenario', q: 'A manager wants the evidence drive open to the whole terminal team. What is the problem?', o: ['Access must be limited and logged', 'The drive will fill up too quickly', 'Evidence must be printed on paper', 'Only police may open evidence files'], a: 0, e: 'Wide access weakens confidentiality and the custody record.' },
    { t: 'mc', q: 'Why are interviews usually done by two trained people?', o: ['It protects both sides and records it fairly', 'It halves the time that each interview takes', 'It is a federal rule for every US company', 'It lets one of them ask much harder questions'], a: 0, e: 'A second person witnesses and documents, protecting the employee and the company.' }
  ],
  takeaways: ['Preserve originals; record custody; work on copies.', 'HR, legal and trained staff run interviews and decisions.'],
  tips: ['Keep a custody log template ready.'],
  mistakes: ['Exporting evidence to a personal phone.']
});

deepen('secexpert.m5.l3', {
  minutes: 19,
  body: [
    { h: 'New monitoring: questions before launch' },
    { table: { head: ['Question', 'Driver-facing cameras example'], rows: [
      ['Purpose', 'Coach safe driving and review crashes'],
      ['Notice', 'Written policy to drivers before install; signage in cabs'],
      ['Minimum', 'Event-triggered clips, not continuous recording'],
      ['Access', 'Safety team only; access logged'],
      ['Retention', 'Delete after a set period unless held for an incident or legal hold'],
      ['Review', 'HR and legal approve before rollout; check state rules']
    ] } },
    `Answering these six questions before launch prevents most privacy problems later, and makes the system easier for drivers to accept.`,
    { h: 'Background checks under the FCRA' },
    { ol: [
      'Give the candidate a clear written disclosure, in a document on its own.',
      'Get their written authorization.',
      'Before rejecting based on the report, send a pre-adverse action notice with a copy of the report and a summary of their rights.',
      'Wait a reasonable time, then send the adverse action notice if you proceed.'
    ] }
  ],
  practiceTitle: 'Stay within the law',
  practice: [
    { exercise: { type: 'classify', prompt: 'Does it need legal or HR review first?', categories: ['Review first', 'Routine', 'Never acceptable'], items: [
      { text: 'Adding driver-facing cameras fleet-wide', answer: 'Review first', why: 'New monitoring of people needs review.' },
      { text: 'Replacing a broken yard camera with the same model', answer: 'Routine', why: 'Same coverage, nothing new collected.' },
      { text: 'Fingerprint access to the parts room', answer: 'Review first', why: 'Some states require written consent for biometrics.' },
      { text: 'Quarterly access review of the TMS', answer: 'Routine', why: 'A standard control that limits access.' },
      { text: 'A camera in the staff restroom', answer: 'Never acceptable', why: 'Private areas are off limits.' },
      { text: 'Tracking a driver\'s personal phone without consent', answer: 'Never acceptable', why: 'It goes beyond any legitimate purpose.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'Security wants to keep all driver location data forever, "just in case". What do you say?', options: [
      { text: 'Fine; storage is cheap', correct: false, why: 'Cost isn\'t the issue; minimum retention is.' },
      { text: 'Keep it only as long as needed, unless held for a case', correct: true, why: 'Minimum retention limits risk and meets privacy rules.' },
      { text: 'Delete it all every night', correct: false, why: 'You need it for incidents and operations.' },
      { text: 'Share it with customers to justify keeping it', correct: false, why: 'That widens access without purpose.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'Which requests should go to legal? Select all that apply.', options: [
      { text: 'Police ask for a driver\'s location history', correct: true, why: 'Legal checks the request and its scope.' },
      { text: 'A lawyer asks for camera footage', correct: true, why: 'Disclosure has legal consequences.' },
      { text: 'Plans to start collecting biometrics', correct: true, why: 'Consent rules vary by state.' },
      { text: 'A routine yard camera repair', correct: false, why: 'Nothing new is collected.' },
      { text: 'Removing a leaver\'s system access', correct: false, why: 'A standard access task.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Which privacy principle limits how long you keep data?', o: ['Minimum: keep only what is needed', 'Notice: tell people what you collect', 'Purpose: have a clear reason', 'Access: log who sees it'], a: 0, e: 'The minimum principle covers both collecting and keeping data.' },
    { t: 'scenario', q: 'A candidate\'s background report shows a problem. What must happen before rejecting them?', o: ['A pre-adverse action notice with the report', 'A phone call telling them the check result', 'An email saying the job has been filled', 'A second check run by a different vendor'], a: 0, e: 'Under the FCRA, they get a copy of the report and a summary of rights first.' },
    { t: 'mc', q: 'Why involve legal before adding new monitoring?', o: ['Laws differ by state and some need consent', 'Legal pays for the new equipment', 'Monitoring is banned without lawyers present', 'It speeds up the installation'], a: 0, e: 'Rules on cameras, tracking and biometrics vary and can carry penalties.' }
  ],
  takeaways: ['Purpose, notice, minimum, access, retention, review.', 'Follow FCRA steps for background checks; involve legal for new monitoring.'],
  tips: ['Write the purpose of each data set in one sentence.'],
  mistakes: ['Launching new monitoring before legal and HR review.']
});

deepen('secexpert.m5.l4', {
  minutes: 19,
  body: [
    { h: 'Worked case for the board' },
    { table: { head: ['', 'Option A: fence, lights, cameras', 'Option B: 24/7 guard', 'Option C: do nothing'], rows: [
      ['Annual cost', '$60,000', '$220,000', '$0'],
      ['Thefts a year (expected)', '3 → 1', '3 → 0.5', '3'],
      ['Expected loss at $120,000 each', '$120,000', '$60,000', '$360,000'],
      ['Total yearly cost (control + loss)', '$180,000', '$280,000', '$360,000'],
      ['Recommendation', 'Yes', 'Too costly for the gain', 'Highest cost']
    ] } },
    `Option A has the lowest total cost. Option B cuts more thefts, but the extra $160,000 buys only $60,000 less loss. Numbers are illustrative; use your own history.`,
    { h: 'Say how you will measure it' },
    `Commit to a measure: "yard thefts and attempts per quarter, compared with the last two years". Report it after six and twelve months, whatever it shows.`
  ],
  practiceTitle: 'Build the case',
  practice: [
    { exercise: { type: 'extract', prompt: 'Work out expected loss and benefit.', sourceLabel: 'Yard thefts', source: 'Thefts per year: 4\nAverage loss: $25,000\nControl cost: $30,000 a year\nExpected thefts with control: 1', fields: [
      { label: 'Expected annual loss now ($)', accept: ['100000', '100,000', '$100,000', '$100000'] },
      { label: 'Net yearly benefit of the control ($)', accept: ['45000', '45,000', '$45,000', '$45000'] }
    ] } },
    { exercise: { type: 'classify', prompt: 'Does it belong in the loss estimate?', categories: ['Direct loss', 'Hidden cost', 'Not part of the loss'], items: [
      { text: 'Value of stolen cargo not recovered', answer: 'Direct loss', why: 'Unrecovered cargo is the loss itself.' },
      { text: 'Insurance premium increase after claims', answer: 'Hidden cost', why: 'Claims raise future premiums.' },
      { text: 'Staff time spent on each incident', answer: 'Hidden cost', why: 'Investigation takes paid hours.' },
      { text: 'Deductible paid on each claim', answer: 'Direct loss', why: 'Paid out for each event.' },
      { text: 'Last year\'s office party budget', answer: 'Not part of the loss', why: 'Unrelated to security incidents.' },
      { text: 'A competitor\'s theft losses', answer: 'Not part of the loss', why: 'Not your cost, though useful context.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'Your camera request was rejected twice. What should the next request lead with?', options: [
      { text: 'The risk in money terms, options and a recommendation', correct: true, why: 'Decision makers fund clear business cases.' },
      { text: 'A list of camera specifications', correct: false, why: 'Specs don\'t show the business need.' },
      { text: 'A complaint that security is underfunded', correct: false, why: 'Complaints don\'t make a case.' },
      { text: 'The same request, sent again', correct: false, why: 'Nothing has changed to win approval.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Which cost is often left out of a theft loss estimate?', o: ['Higher insurance premiums after claims', 'The value of the cargo that was stolen', 'The deductible paid on the cargo claim', 'The cost of replacing a stolen trailer'], a: 0, e: 'Premium rises come later and are easy to miss, but they are part of what theft costs.' },
    { t: 'scenario', q: 'Option B cuts more thefts than A but costs far more. How do you choose?', o: ['Compare control cost plus expected loss', 'Pick whichever cuts the most thefts', 'Pick whichever costs the least to buy', 'Ask the vendor which is better'], a: 0, e: 'The lowest total of control cost and remaining loss wins, unless safety needs more.' },
    { t: 'mc', q: 'Why commit to a results measure in a budget request?', o: ['It shows whether the money worked', 'Finance requires it by law', 'It guarantees approval next time', 'It replaces the cost estimate'], a: 0, e: 'Measuring results builds trust for future requests.' }
  ],
  takeaways: ['Expected loss = frequency × average loss.', 'Compare total cost of each option; recommend one and measure it.'],
  tips: ['Include hidden costs: premiums, downtime, staff time.'],
  mistakes: ['Asking for equipment without showing the risk in money.']
});
