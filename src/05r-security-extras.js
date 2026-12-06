/* Security Operations Academy: final exam, scenarios and glossary terms.
   All companies, people, units and numbers are fictional. */
EXAMS.secadvanced = {
  passing: 0.75,
  intro: 'Friday, 21:30. You\'re covering the overnight desk. A high-value load left the shipper an hour ago, and the phone starts ringing. Handle the night from the first suspicious call to the handoff report. Each step is scored; 75% is required to pass.',
  caseFile: [['Load', 'Networking equipment, est. $410k (fictional)'], ['Units', 'T-318 / TR-722, sealed HS 5510347'], ['Driver', 'D. Moreno'], ['Lane', 'Memphis, TN → Atlanta, GA']],
  steps: [
    { label: 'Call', title: 'A caller asks for the load',
      blocks: [{ dialog: [['Caller', 'Hey, it\'s Moreno in 318. Phone\'s dead, I\'m on a buddy\'s phone. What\'s the seal number on 722 again, and the delivery address? I lost the paperwork.']] }],
      exercise: { type: 'choose', prompt: 'What do you do?', options: [
        { text: 'Give the seal number only, since it\'s not the address.', correct: false, why: 'A seal number is sensitive; thieves use it to swap seals undetected.' },
        { text: 'Say you\'ll call right back, then call Moreno on the number in the driver file.', correct: true, why: 'The callback to the number on file is the baseline check. A new phone is a classic impersonation opener.' },
        { text: 'Ask the caller a few questions about the load to verify him.', correct: false, why: 'Load details can be learned elsewhere. Questions are a weak check on their own.' },
        { text: 'Text the details to the number he\'s calling from.', correct: false, why: 'That number is unverified, so you would be sending sensitive details to an unknown person.' }
      ] },
      reveal: [['21:34', 'Unverified caller asked for seal and delivery address'], ['21:35', 'Callback to number on file']] },
    { label: 'Verify', title: 'The callback',
      blocks: [{ msg: { kind: 'note', title: 'Callback result', text: 'Moreno answers on his own phone, driving T-318 eastbound on I-22. He did not call you and his phone works.' } }],
      exercise: { type: 'multi', prompt: 'What do you do now? Select all that apply.', options: [
        { text: 'Log the call: time, caller number and exact words', correct: true, why: 'Security needs the facts and the caller\'s number.' },
        { text: 'Tell security and dispatch about the impersonation attempt', correct: true, why: 'Someone knows about this load. That raises the risk for the whole trip.' },
        { text: 'Warn Moreno not to share load details with anyone who calls him', correct: true, why: 'The attacker may try the driver next.' },
        { text: 'Call the number back and confront the caller', correct: false, why: 'Don\'t engage. It tips them off and achieves nothing.' },
        { text: 'Keep it to yourself because nothing was lost', correct: false, why: 'Report every attempt; this one targets a live, high-value load.' }
      ] },
      reveal: [['21:41', 'Security and dispatch notified'], ['Risk', 'Load targeted: raised']] },
    { label: 'Stop', title: 'An unplanned stop',
      blocks: [{ msg: { kind: 'note', title: 'Telematics · 23:52', text: 'T-318 stopped 18 min · industrial park, 4 mi off route, 140 mi from shipper\nLast GPS update 23:55, then no updates\nDriver on duty 3h 40m · no stop planned before mile 260' } }],
      exercise: { type: 'classify', prompt: 'Sort each fact: normal, or a warning sign tonight?', categories: ['Normal', 'Warning sign'], items: [
        { text: 'Stopped 140 miles from the shipper', answer: 'Warning sign', why: 'Inside the red zone, where thieves wait for the first stop.' },
        { text: 'Off route, in an industrial park', answer: 'Warning sign', why: 'No load, fuel stop or shop explains it.' },
        { text: 'GPS stopped updating after the stop', answer: 'Warning sign', why: 'A sudden blackout can mean the device was unplugged or jammed.' },
        { text: 'Driver has been on duty 3h 40m', answer: 'Normal', why: 'Well within hours, so a break isn\'t required.' }
      ] },
      reveal: [['23:58', 'Off-route stop, GPS dark']] },
    { label: 'Contact', title: 'Calling the driver',
      blocks: [{ dialog: [['You', 'Hey, how\'s it going? Where are you stopped?'], ['Moreno', 'Yes sir. All normal, sir. Unit 813. Just a quick break.']] }],
      exercise: { type: 'choose', prompt: 'Moreno usually jokes on calls and drives T-318. What do you do?', options: [
        { text: 'Ask him directly: "Are you being robbed?"', correct: false, why: 'Anyone listening hears it, and the driver could be put at risk.' },
        { text: 'Reply normally, end the call, then call 911 with the location and call security.', correct: true, why: 'Formal tone and a wrong unit number are duress signs. Keep the call normal, then escalate at once.' },
        { text: 'Tell him to drive to the nearest police station.', correct: false, why: 'He may not be free to do so, and saying it can tip off whoever is with him.' },
        { text: 'Wait 30 minutes and call again.', correct: false, why: 'Duress signs on a targeted load need action now.' }
      ] },
      reveal: [['00:03', '911 called with last location'], ['00:04', 'Security notified']] },
    { label: 'Who', title: 'Who does what now',
      exercise: { type: 'classify', prompt: 'Police are on the way. Who handles each action?', categories: ['You (overnight desk)', 'Security', 'Management'], items: [
        { text: 'Pull VIN, plates and unit description for T-318 and TR-722', answer: 'You (overnight desk)', why: 'The desk gathers details for security and police.' },
        { text: 'Notify the insurer and the broker', answer: 'Security', why: 'Security owns outside notifications in a theft.' },
        { text: 'Ask an authorized person to save camera footage and GPS history', answer: 'You (overnight desk)', why: 'Footage is overwritten. Request the save right away.' },
        { text: 'Respond to a local news reporter', answer: 'Management', why: 'Only management speaks to the media.' }
      ] },
      reveal: [['00:20', 'Footage and GPS save requested']] },
    { label: 'Report', title: 'Write the handoff',
      blocks: [{ msg: { kind: 'note', title: 'Outcome', text: '00:31 Police on scene. Moreno safe. Two men fled in a pickup when police arrived. TR-722 seal HS 5510347 intact. Moreno says one man unplugged the tracking unit.' } }],
      exercise: { type: 'choose', prompt: 'Which incident note is best?', options: [
        { text: '"Probably the same gang that called earlier. Driver should have stopped somewhere safer."', correct: false, why: 'Guesses and blame. Reports record facts.' },
        { text: '"Attempted theft, all fine now, driver OK."', correct: false, why: 'No times, no actions, no evidence. Nobody can act on this.' },
        { text: '"21:34 unverified caller asked for TR-722 seal and address (number logged); 23:52 T-318 stopped off route, GPS dark 23:55; 00:01 duress signs on call; 00:03 911; 00:04 security; 00:31 police on scene, driver safe, seal HS 5510347 intact; driver reports tracker unplugged. Footage and GPS save requested 00:20. Not done: insurer, broker (security)."', correct: true, why: 'Facts, times, actions, evidence, and what is left for the owner.' }
      ] },
      reveal: [['Status', 'Handed to security 00:45']] }
  ]
};

EXAMS.security = {
  passing: 0.75,
  intro: 'Tuesday, 14:00. You\'re on the maintenance desk and the messages keep coming. Decide what to share, what to refuse and what to escalate. Each step is scored; 75% is required to pass.',
  caseFile: [['Desk', 'Maintenance coordination'], ['Units', 'T-127, T-305, TR-540 (fictional)'], ['Security on-call', 'In the contact list']],
  steps: [
    { label: 'Sensitivity', title: 'What can you share?',
      exercise: { type: 'classify', prompt: 'Sort each item by who it may go to.', categories: ['Anyone', 'Verified person who needs it', 'Never share'], items: [
        { text: 'The company\'s main office number', answer: 'Anyone', why: 'Public information.' },
        { text: 'TR-540\'s live location and seal number', answer: 'Verified person who needs it', why: 'Sensitive: thieves use it to find and open loads.' },
        { text: 'The one-time code your login app just sent you', answer: 'Never share', why: 'Nobody legitimate asks for login codes.' },
        { text: 'A driver\'s phone number for a shop on a repair', answer: 'Verified person who needs it', why: 'Only when the job needs it; a three-way call is better.' }
      ] } },
    { label: 'WhatsApp', title: 'A message from a "driver"',
      blocks: [{ msg: { kind: 'message', title: 'WhatsApp · unknown number', text: 'Hi it\'s Carlos (T-305). New phone. Dispatch said ask you for the gate code at the drop yard, I\'m outside now' } }],
      exercise: { type: 'choose', prompt: 'What do you do?', options: [
        { text: 'Send the code, since he\'s waiting outside.', correct: false, why: 'Unknown number, new channel, and a request for access. Verify first.' },
        { text: 'Call Carlos on the number in his driver file, and report the message to security if he didn\'t send it.', correct: true, why: 'Verify through a channel you already trust, and report attempts.' },
        { text: 'Reply asking him to prove who he is.', correct: false, why: 'An impostor can answer questions. Use the number on file.' }
      ] } },
    { label: 'Invoice', title: 'A vendor\'s new bank account',
      blocks: [{ msg: { kind: 'note', title: 'Email · tire vendor', text: 'Our bank has changed. Please pay invoice 4471 to the new account below. Urgent, the old account closes Friday.' } }],
      exercise: { type: 'choose', prompt: 'What do you do?', options: [
        { text: 'Forward it to accounts payable, flagged to verify by phone on the number in the vendor file.', correct: true, why: 'Changed payment details plus urgency is the business email compromise pattern.' },
        { text: 'Update the vendor record; it\'s a vendor you know.', correct: false, why: 'Attackers imitate or take over real vendors\' email.' },
        { text: 'Call the number in the email to check.', correct: false, why: 'That number may belong to the attacker.' }
      ] } },
    { label: 'Seal', title: 'A seal that doesn\'t match',
      blocks: [{ msg: { kind: 'note', title: 'Driver · T-127', text: 'Back from the fuel stop. Seal on TR-540 says 0417321, BOL says 0417382. Want me to open it?' } }],
      exercise: { type: 'order', prompt: 'Put your steps in order.', items: [
        'Tell the driver not to open the doors and to stay safe',
        'Get photos of the seal, door hardware and BOL',
        'Log the time, location and both numbers in the case',
        'Notify security and dispatch'
      ] } },
    { label: 'Emergency', title: 'A driver in danger',
      blocks: [{ dialog: [['Driver', 'Two guys are at the back of my trailer with bolt cutters. I\'m in the cab.']] }],
      exercise: { type: 'choose', prompt: 'What do you say first?', options: [
        { text: '"What\'s in the trailer? Let me check the value."', correct: false, why: 'Cargo comes last. Life safety first.' },
        { text: '"Stay in the cab with the doors locked. Can you call 911, or should I?"', correct: true, why: 'Keep the driver safe and get emergency help.' },
        { text: '"Get out and take photos of them for the police."', correct: false, why: 'Never ask a driver to confront or approach.' }
      ] } }
  ]
};

EXAMS.secexpert = {
  passing: 0.75,
  intro: 'Monday, 09:00. Last month a loaded electronics trailer was stolen from a drop yard. Management wants a review and a plan. Work through the risk, the controls, a new carrier, the root cause and the report. Each step is scored; 75% is required to pass.',
  caseFile: [['Incident', 'TR-604 stolen, drop yard, Sat 23:52 (fictional)'], ['Loss', 'Electronics, est. $480k'], ['Customer', 'Requires TAPA-aligned controls']],
  steps: [
    { label: 'Risk', title: 'Rate the risk factors',
      blocks: [{ msg: { kind: 'note', title: 'Incident timeline', text: 'Fri 18:00 picked up, Dallas · Fri 20:10 dropped at unfenced drop yard 60 mi from shipper (driver out of hours) · Sat 23:52 last GPS · Mon 07:00 found missing in yard check' } }],
      exercise: { type: 'classify', prompt: 'Which facts raised the risk?', categories: ['Raised the risk', 'Not a factor'], items: [
        { text: 'Electronics worth $480k', answer: 'Raised the risk', why: 'High value, easy to resell.' },
        { text: 'Dropped at an unfenced yard over the weekend', answer: 'Raised the risk', why: 'Poor location and long unattended time.' },
        { text: 'Driver ran out of hours 60 miles from the shipper', answer: 'Raised the risk', why: 'Forced a stop inside the red zone.' },
        { text: 'Trailer was a 2022 model', answer: 'Not a factor', why: 'Trailer age doesn\'t drive theft risk here.' }
      ] } },
    { label: 'Controls', title: 'Choose the protocol controls',
      exercise: { type: 'multi', prompt: 'Which controls should the high-value protocol require? Select all that apply.', options: [
        { text: 'Driver with enough hours to clear the red zone, checked at booking', correct: true, why: 'Fixes the cause of the forced stop.' },
        { text: 'Approved secure parking only; no unfenced drop yards', correct: true, why: 'Removes the location risk.' },
        { text: 'Trailer tracking with alerts to the overnight desk and a time limit to escalate', correct: true, why: 'Theft would have been seen Saturday night, not Monday.' },
        { text: 'Post load details in the drivers\' group so everyone can keep an eye out', correct: false, why: 'Spreads load details; need-to-know instead.' },
        { text: 'Kingpin or glad-hand lock whenever the trailer is parked', correct: true, why: 'Slows hook-and-go theft.' }
      ] } },
    { label: 'Carrier', title: 'Vet a new carrier',
      exercise: { type: 'extract', sourceLabel: 'Carrier vetting notes', source: 'Carrier: Ridgeline Haulers LLC (fictional)\nUSDOT 0000000  MC 0000000\nFMCSA record phone: (555) 010-2280\nPhone in booking email: (555) 010-4471\nRecord contact email changed: 2 days ago\nAuthority active since: 2017\nInsurance: certificate PDF received, not yet confirmed',
        fields: [
          { label: 'Phone number to call for verification', accept: ['(555) 010-2280', '555-010-2280', '5550102280', '555 010 2280', '010-2280'] },
          { label: 'Days since the contact email changed', accept: ['2', 'two'] }
        ] } },
    { label: 'Cause', title: 'Find the root cause',
      exercise: { type: 'choose', prompt: 'Which root cause should the review fix first?', options: [
        { text: 'The driver should not have run out of hours.', correct: false, why: 'A symptom. The driver was given a load they couldn\'t run safely.' },
        { text: 'High-value loads were booked without checking the driver could clear the red zone, and no rule banned unfenced drop yards.', correct: true, why: 'System gaps the company can close for every load.' },
        { text: 'The thieves were professionals.', correct: false, why: 'True but outside your control.' }
      ] } },
    { label: 'Report', title: 'Report to management',
      exercise: { type: 'choose', prompt: 'Which monthly report helps management decide best?', options: [
        { text: 'Losses only: "One theft, $480k."', correct: false, why: 'Shows the outcome but not whether controls are working.' },
        { text: 'Losses and attempts, leading indicators (protocol compliance, yard checks, alert-to-escalation time), open review actions, and a costed request.', correct: true, why: 'Shows outcomes, control health and the decision needed.' },
        { text: '"No further incidents this month, all good."', correct: false, why: 'A quiet month may be luck; leading indicators show the truth.' }
      ] } }
  ]
};

SCENARIOS.push(
  { id: 'sec-new-phone', title: 'Driver on a "friend\'s phone"', cat: 'Security', level: 'Advanced', from: 'Unknown number', message: 'This is Mike in T-214, my phone died. Dispatch changed my pickup, can you text me the new address and the seal number for TR-618?', ctx: ['Saturday 21:40', 'TR-618 loaded', 'Drop yard'],
    options: [
      { text: 'I\'ll call you right back. (Then call Mike on the number in his driver file.)', grade: 'best', fb: 'Callback to the number on file is the baseline check. If the real Mike didn\'t call, log it and tell security.' },
      { text: 'Sure, what number should I text it to?', grade: 'poor', fb: 'The number is unverified. Sending a pickup address and seal number to it could hand the load to thieves.' },
      { text: 'What was your last load number? If you know it, I\'ll send it.', grade: 'ok', fb: 'Better than nothing, but past load details can be learned. A callback to the number on file is stronger.' },
      { text: 'I can\'t help you, call dispatch.', grade: 'ok', fb: 'Safe, but unhelpful, and the attempt goes unreported. Verify and report instead.' }
    ] },
  { id: 'sec-bank-change', title: 'Vendor changes bank details', cat: 'Security', level: 'Advanced', from: 'Email · tire vendor', message: 'Hi, our bank has changed. Please use the new account below for invoice 4471 and future payments. Thanks!', ctx: ['Invoice due Friday', 'Regular vendor'],
    options: [
      { text: 'Forward it to accounts payable and note that the change must be verified by phone on the number in the vendor file.', grade: 'best', fb: 'Changed payment details are a common fraud pattern. Verify on a known number, and let AP own payments.' },
      { text: 'Reply to confirm the change is real.', grade: 'poor', fb: 'If the email account is compromised or spoofed, the attacker answers the reply.' },
      { text: 'Update the vendor record since it\'s our regular vendor.', grade: 'poor', fb: 'Attackers imitate or take over real vendors\' email. Never act on payment changes from a message.' },
      { text: 'Call the phone number in the email signature.', grade: 'ok', fb: 'A phone call helps, but the number in the message may belong to the attacker. Use the number on file.' }
    ] },
  { id: 'sec-seal-mismatch', title: 'Seal number doesn\'t match', cat: 'Security', level: 'Advanced', from: 'Driver · T-315', message: 'Just got back from the fuel stop. Seal on the trailer says 0417321, BOL says 0417382. Want me to open it and check the load?', ctx: ['Loaded', 'Inland Truck Plaza, Ontario CA', '02:40'],
    options: [
      { text: 'Don\'t open the doors. Take photos of the seal, door hardware and BOL, stay with the truck if it\'s safe, and I\'ll get security on it now.', grade: 'best', fb: 'Opening the doors destroys evidence. Photograph, stay safe, escalate.' },
      { text: 'Yes, open it and tell me if anything\'s missing.', grade: 'poor', fb: 'That breaks the evidence chain and can complicate the claim and police report.' },
      { text: 'Put a spare seal on and keep going.', grade: 'poor', fb: 'Hiding a discrepancy turns a possible theft into a cover-up.' },
      { text: 'Keep driving, the receiver can sort it out.', grade: 'ok', fb: 'The doors stay closed, but security needs to know now, while evidence and the location are fresh.' }
    ] },
  { id: 'sec-shop-release', title: 'Different driver at the shop', cat: 'Security', level: 'Advanced', from: 'Shop · service writer', message: 'There\'s a driver here for TR-733. He knows the unit number and the shipper, but he\'s not J. Patel and he doesn\'t have the release code. Says Patel got sick.', ctx: ['06:30', 'TR-733 loaded', 'Repaired overnight'],
    options: [
      { text: 'Please don\'t release it. I\'ll check with dispatch and Patel. Can you note his name and his vehicle\'s plate?', grade: 'best', fb: 'A change of driver is confirmed through you. Knowing the unit number proves nothing.' },
      { text: 'He knows the unit and shipper, go ahead.', grade: 'poor', fb: 'Those details leak easily. This is how fictitious pickups at shops work.' },
      { text: 'Check his license and release it if it looks real.', grade: 'ok', fb: 'An ID shows who he is, not that he\'s authorized. Confirm the change first.' },
      { text: 'Tell him to leave and hang up.', grade: 'ok', fb: 'The trailer is safe, but you lose the details security needs. Ask the shop to note them.' }
    ] },
  { id: 'sec-gps-dark', title: 'High-value load goes dark', cat: 'Security', level: 'Expert', from: 'Telematics alert', message: 'T-301 stopped 22 min in an industrial park 40 mi from the shipper, off route. No GPS updates since 02:14. Driver not answering phone or ELD message.', ctx: ['02:20', 'Computer memory', 'Red zone'],
    options: [
      { text: 'Call security now with the unit, trailer, load, last location, times and contact attempts.', grade: 'best', fb: 'Red-zone stop, off route, GPS blackout and no contact on a high-value load: escalate immediately.' },
      { text: 'Wait until morning; GPS often drops out.', grade: 'poor', fb: 'A blackout after a suspicious stop is a serious signal. Hours of delay make recovery far less likely.' },
      { text: 'Ask the nearest company driver to go and look.', grade: 'poor', fb: 'Never send people to confront possible thieves. Security decides whether police go.' },
      { text: 'Keep calling the driver every 15 minutes.', grade: 'ok', fb: 'Keep trying, but escalate at the same time. Security can act while you keep calling.' }
    ] },
  { id: 'sec-it-code', title: '"IT" asks for your code', cat: 'Security', level: 'Beginner', from: 'Phone · "IT help desk"', message: 'Hi, this is IT. We\'re fixing your telematics login. You just got a six-digit code by text. Read it to me so I can finish the reset.', ctx: ['Mid-shift', 'Unknown caller'],
    options: [
      { text: 'I don\'t share login codes. I\'ll contact IT myself through the help desk number in the directory.', grade: 'best', fb: 'Nobody legitimate asks for a login code. Then report the call.' },
      { text: 'Read the code so the reset can finish.', grade: 'poor', fb: 'The code lets the caller into your account. Tell IT at once if you already shared it.' },
      { text: 'Ask for their name and employee number first.', grade: 'ok', fb: 'Names and numbers can be invented. Don\'t share the code whatever they say.' },
      { text: 'Hang up and forget about it.', grade: 'ok', fb: 'The code stays safe, but report the attempt: the attacker will try your coworkers next.' }
    ] }
);

GLOSSARY.push(
  { term: 'Social engineering', full: 'Social engineering', cat: 'Security', def: 'Manipulating a person, rather than breaking a system, to get information, access, goods or money. Common forms are impersonation by phone, phishing email and fake text or WhatsApp messages.', simple: 'Tricking people into handing things over.', example: 'A caller posing as a driver asks for a seal number and pickup address.', related: ['Spoofing', 'Fictitious pickup'] },
  { term: 'Spoofing', full: 'Caller ID or sender spoofing', cat: 'Security', def: 'Faking the phone number, name or email address that a message appears to come from.', simple: 'Making a call or email look like it\'s from someone else.', example: 'Caller ID shows a driver\'s name, but the real driver never called.', related: ['Social engineering'] },
  { term: 'Fictitious pickup', full: 'Fictitious pickup', cat: 'Security', def: 'Cargo theft in which criminals pose as a legitimate carrier or driver and collect freight from a shipper, yard or shop.', simple: 'Thieves pretend to be the trucker and the load is handed to them.', example: 'A man who knows the unit number tries to collect a repaired trailer from a shop without the release code.', related: ['Double brokering', 'Social engineering'] },
  { term: 'Double brokering', full: 'Double brokering', cat: 'Security', def: 'Re-brokering a load to another carrier without the shipper\'s or original broker\'s knowledge or permission, often using a stolen carrier identity. It can lead to unpaid carriers and lost freight.', simple: 'Someone takes a load and secretly passes it on, often under a stolen name.', example: 'FMCSA warns carriers and brokers to check contact details against its SAFER records.', related: ['Fictitious pickup', 'Freight broker'] },
  { term: 'Red zone', full: 'Red zone (cargo security)', cat: 'Security', def: 'The first part of a trip after pickup, often given as about 200 miles (some fleets use 250), where many full-truckload thefts happen because thieves follow trucks from the shipper to the first stop.', simple: 'The risky first stretch after pickup. Don\'t stop in it.', example: 'Fuel before pickup and plan the first stop beyond 200 miles in a secure lot.', related: ['Fictitious pickup'] },
  { term: 'Duress code', full: 'Duress code or word', cat: 'Security', def: 'A pre-agreed word or phrase a driver uses to signal they are under threat without alerting the people around them. Some companies also use a check word that a driver gets wrong on purpose.', simple: 'A secret phrase that means "I\'m in danger."', example: 'A driver who gives the wrong unit number on a routine call may be signaling duress.', related: ['Chain of custody'] },
  { term: 'High-security seal', full: 'High-security seal (ISO 17712 "H")', cat: 'Security', def: 'A trailer or container seal, usually a bolt seal, that meets the ISO 17712 high-security classification, marked "H". It shows tampering; it is not a lock. Its number is recorded on the bill of lading.', simple: 'A strong numbered seal that shows if the doors were opened.', example: 'Check it with View, Verify, Tug, Twist before signing the BOL.', related: ['BOL'] },
  { term: 'Chain of custody', full: 'Chain of custody', cat: 'Security', def: 'A record of who held each piece of evidence, from when and to when, so it can be relied on by police, insurers or courts.', simple: 'A log of who handled the evidence and when.', example: 'The saved camera clip, the photos of the cut lock and who received them are all noted with times.', related: ['Duress code'] },
  { term: 'Geofence', full: 'Geofence', cat: 'Security', def: 'A virtual boundary drawn around a place in a telematics system. The system can alert when a vehicle or trailer enters or leaves it, or moves outside set hours.', simple: 'An invisible fence on the map that triggers alerts.', example: 'An alert fires when a trailer leaves the drop yard on a Sunday.', related: ['Telematics'] }
);
