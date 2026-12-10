/* ===========================================================================
   CALL DESK — After-Hours Academy cases (the general night desk).
   Topics the M&S After-Hours calls don't cover: reefer problems, unverified
   callers asking for codes and address changes, several incidents at once,
   and a stranded driver. Same flow as 05j6-calldesk.js.
   Rules cited (eCFR text checked 2026-12-10): 49 CFR 390.5 (accident
   definition), 395.3 (no driving after the 14-hour period or past 11 hours of
   driving). Everything else follows the practice company's procedure: the
   $500 limit, how callers are verified, where codes may go. Units, people,
   vendors, customers and the company are fictional.
   =========================================================================== */
CALLDESK.push(
  {
    id: 'ah-reefer', dept: 'afterhours', title: 'The reefer is alarming', cat: 'Reefer', level: 'Beginner', time: '00:40',
    start: '00:40  T-2564 / TR-8813. Driver reported a reefer alarm and rising box temperature on a produce load.',
    brief: 'Night desk, 00:40. You may approve up to $500. Your procedure: never tell a driver to open the doors on a temperature problem unless the reefer vendor or the customer asks.',
    call: { id: 'ah-reefer-1', voice: 'a', who: 'Driver · T-2564', lines: [
      'Yeah, the reefer\'s beeping at me. It\'s been beeping for, like, twenty minutes.',
      'The temp\'s going up. It was thirty-four, now it\'s… forty-one. Forty-one!',
      'I bet the yard didn\'t pre-cool it right. They never do. And now it\'s my problem.',
      'This is produce. Lettuce. They\'re going to reject it. They\'re going to reject it and blame me!'
    ] },
    calm: { ask: 'The driver is worried about a rejected load. What do you say?', choices: [
      { t: 'Let\'s save the load together. Is the reefer still running, and are you parked somewhere safe? Don\'t open the doors yet. I\'ll get a reefer tech moving.', best: true, fb: 'Focus on the cargo, not the blame. Opening the doors lets cold air out and adds a question about the seal; your procedure keeps them shut until someone qualified asks.' },
      { t: 'Open the doors and check if the load is warm.', fb: 'Warm air in, cold air out, and a broken seal to explain at delivery. Not without the vendor or customer asking.' },
      { t: 'If the yard pre-cooled it wrong, that\'s on them. Keep driving.', fb: 'Maybe, but the temperature is rising now. The cause can wait; the load can\'t.' }
    ], reply: 'Yeah, it\'s running. I\'m at a rest area. Doors are shut.', note: 'Reefer alarm about 20 min; box temp up from 34°F to 41°F; produce (lettuce). Driver says: "The yard didn\'t pre-cool it right." Parked at a rest area; doors kept shut.' },
    missing: { ask: 'What does the reefer tech need? Select all that apply.', options: [
      { t: 'The alarm code on the reefer display', correct: true, why: 'Tells the tech what failed before they leave.' },
      { t: 'The set point and the current temperature', correct: true, why: 'How far off it is, and how fast.' },
      { t: 'The reefer\'s own fuel level', correct: true, why: 'A reefer out of fuel is the simplest fix of all.' },
      { t: 'Where the truck is', correct: true, why: 'For the tech.' },
      { t: 'Who pre-cooled the trailer at the yard', correct: false, why: 'For the day team, if anyone.' },
      { t: 'The driver\'s favourite truck stop', correct: false, why: 'Not relevant.' }
    ] },
    answer: { id: 'ah-reefer-2', voice: 'a', who: 'Driver · T-2564', lines: [
      'The display says… alarm code 10. And something about high discharge.',
      'Set point is thirty-four. It\'s reading forty-one, forty-two now.',
      'Reefer fuel\'s at about half.',
      'I\'m at the rest area on I-5 south, mile marker 288.'
    ] },
    report: [
      { label: 'Alarm code', need: [['10']], show: 'Alarm 10, high discharge message' },
      { label: 'Set point (°F)', need: [['34']], show: '34°F' },
      { label: 'Current temperature (°F)', need: [['41', '42']], show: '41 to 42°F and rising' },
      { label: 'Location', need: [['5'], ['288']], show: 'I-5 southbound rest area, mile marker 288' }
    ],
    decide: { context: 'A mobile reefer tech from the vendor list can be there in 50 minutes; call-out and first hour $290.', ask: 'What do you do?', choices: [
      { t: 'Approve the reefer tech, tell dispatch the load is at risk so they can warn the customer per procedure, and ask the driver to note the temperature every 15 minutes.', best: true, fb: 'Inside your limit. Dispatch gets time to manage the customer, and a temperature log is the evidence any claim will need.' },
      { t: 'Wait an hour to see if it recovers on its own.', fb: 'Produce warming 7°F in 20 minutes won\'t wait an hour.' },
      { t: 'Call the customer yourself and tell them the load is probably ruined.', fb: 'You don\'t know that, and customer contact goes through dispatch per procedure.' }
    ], note: 'Mobile reefer tech approved by me, $290, about 50 min. Dispatch told the load is at risk. Driver logging box temperature every 15 min.' },
    updates: [
      { kind: 'call', time: '01:50', clip: { id: 'ah-reefer-3', voice: 'c', who: 'Reefer tech', lines: [
        'Reefer tech here. Condenser fan belt was broken. I replaced it, unit\'s running fine.',
        'Box is back down to thirty-six and dropping.',
        'Bill\'s two ninety, like we said. And the driver wants to know if they should open the doors to check the product.'
      ] }, ask: 'What do you say?', choices: [
        { t: 'Keep the doors shut. Let the box pull down to set point, and I\'ll ask dispatch whether the customer wants a temperature download at delivery.', best: true, fb: 'The unit is fixed and cooling. The customer decides how they want to check the product, usually from the reefer\'s recorded temperatures.' },
        { t: 'Yes, open them and check the lettuce.', fb: 'More warm air for no gain. The recorded data tells the story better than a look.' },
        { t: 'Ask the tech to clear the alarm history so the customer doesn\'t see it.', fb: 'That destroys the evidence and could turn a claim into a fraud problem.' }
      ], note: '01:50 Condenser fan belt replaced, $290 as approved. Box back to 36°F and dropping. Doors kept shut; dispatch asked whether the customer wants a temperature download.' },
      { kind: 'wo', time: '06:30', who: 'Dispatch note', text: 'Receiver asks for the reefer temperature download before accepting the load. Delivery 07:00.', ask: 'What do you do?', choices: [
        { t: 'Ask the driver to print or send the reefer download per procedure, attach it with the repair invoice and the driver\'s temperature log, and put it all in the handover.', best: true, fb: 'Honest records protect everyone: they show when it warmed, how fast it was fixed and that it came back to set point.' },
        { t: 'Tell the receiver the load was never above 34°F.', fb: 'False, and the download will show it.' },
        { t: 'Leave it for the day team.', fb: 'Delivery is at 07:00. The receiver needs it now.' }
      ], note: '06:30 Receiver asked for the reefer download before accepting. Driver sending the download; attached with the repair invoice and the temperature log. In the handover.' }
    ]
  },
  {
    id: 'ah-unverified', dept: 'afterhours', title: 'The caller says they\'re the new manager', cat: 'Unverified caller', level: 'Advanced', time: '02:15',
    start: '02:15  Unknown caller claiming to be a new operations manager asked for a fuel code and an address change.',
    brief: 'Night desk, 02:15. Your procedure: verify anyone who asks for codes, money, or changes to a load by calling them back on a number from the company directory, never one they give you.',
    call: { id: 'ah-unverified-1', voice: 'c', who: 'Caller · unknown number', lines: [
      'Hi, it\'s Jordan, I\'m the new operations manager. Started this week.',
      'I need you to send a fuel code to one of our drivers, unit T-2733. Their card isn\'t working.',
      'And the delivery address on that load changed. I\'ll give you the new one. The customer moved docks.',
      'I\'m in a hurry, so can we do this quickly?'
    ] },
    calm: { ask: 'The caller is polite and in a hurry. What do you say?', choices: [
      { t: 'Happy to help. For any code or load change, I call back on the number in our company directory. What\'s your full name and department so I can find you?', best: true, fb: 'Friendly and firm. A real manager understands a callback; a fraudster usually pushes harder or hangs up.' },
      { t: 'Sure, what\'s the driver\'s number? I\'ll send the code now.', fb: 'Codes and address changes are exactly what thieves ask for. Never on an unverified call.' },
      { t: 'You sound like a scammer. I\'m hanging up.', fb: 'It might be a real new manager. Follow the verification step, politely, every time.' }
    ], reply: 'I don\'t have time for this. I\'m the manager.', note: 'Caller "Jordan", says new operations manager, asked for a fuel code for T-2733 and a delivery address change. Told I verify by calling back on the directory number.' },
    missing: { ask: 'What do you record and check before anything else? Select all that apply.', options: [
      { t: 'The caller\'s full name and the number they called from', correct: true, why: 'Evidence if it is fraud, and needed to verify if it isn\'t.' },
      { t: 'Exactly what they asked for', correct: true, why: 'Codes, address changes and unit numbers show what a thief is after.' },
      { t: 'Whether the name is in the company directory', correct: true, why: 'The first and fastest check.' },
      { t: 'Whether the driver of T-2733 actually reported a card problem', correct: true, why: 'A real problem is usually reported by the driver first.' },
      { t: 'The caller\'s home address', correct: false, why: 'Not yours to ask, and no help verifying.' },
      { t: 'The new address, so you can update the load now', correct: false, why: 'Note it as evidence, but don\'t act on it.' }
    ] },
    answer: { id: 'ah-unverified-2', voice: 'c', who: 'Caller · unknown number', lines: [
      'Look. It\'s Jordan Price. Operations. I\'m not in the directory yet, I just started.',
      'Call me on this number: five five five, oh one nine eight. That\'s my cell.',
      'The new address is a warehouse on Industrial Drive. Just update it and send the code. Please.'
    ] },
    report: [
      { label: 'Name given', need: [['jordan']], show: 'Jordan Price (says operations, not in directory)' },
      { label: 'Number given', need: [['0198']], show: '555-0198 (caller\'s own number, not verified)' },
      { label: 'Requests', need: [['code', 'fuel'], ['address']], show: 'Fuel code for T-2733; delivery address change' },
      { label: 'Unit named', need: [['2733']], show: 'T-2733' }
    ],
    decide: { context: 'Jordan Price is not in the directory. The driver of T-2733 has not reported a card problem.', ask: 'What do you do?', choices: [
      { t: 'Send nothing and change nothing. Call the on-call manager from the directory to verify, and report the call to security per procedure.', best: true, fb: 'Two red flags: not in the directory, and no report from the driver. The on-call manager can confirm in one call; security wants to know either way.' },
      { t: 'Call the number the caller gave you to verify.', fb: 'That number belongs to the caller. A fraudster will happily answer it.' },
      { t: 'Send the code but not the address change, to be safe.', fb: 'Half a scam is still a loss. Codes are cash.' }
    ], note: 'Caller not in the directory; T-2733 driver had not reported a card problem. Nothing sent or changed. On-call manager called via the directory; security told.' },
    updates: [
      { kind: 'call', time: '02:30', clip: { id: 'ah-unverified-3', voice: 'a', who: 'On-call manager', lines: [
        'No. There\'s no Jordan. Nobody new started this week.',
        'Good catch. Don\'t send anything.',
        'Can you warn the driver of twenty-seven thirty-three? They might call the driver next.'
      ] }, ask: 'What do you do?', choices: [
        { t: 'Call the driver of T-2733 on the number in your system: someone may call pretending to be the company; don\'t change the delivery or give out codes without checking with the desk.', best: true, fb: 'Fraudsters often try the driver next. A quick warning closes that door.' },
        { t: 'Text the driver the caller\'s number so they can call them back.', fb: 'That sends your driver straight to the fraudster.' },
        { t: 'Do nothing more. It\'s handled.', fb: 'The driver is the next target and doesn\'t know.' }
      ], note: '02:30 On-call manager: no Jordan, nobody new. Driver of T-2733 warned (number from our system): no changes or codes without checking with the desk.' },
      { kind: 'wo', time: '03:05', who: 'Driver message · T-2733', text: 'Someone just called me saying they\'re dispatch. Wanted me to go to a warehouse on Industrial Drive instead. I said I\'d check with you first.', ask: 'What do you do?', choices: [
        { t: 'Thank the driver, confirm the original delivery address from the load in your system, and add the second attempt, with times, to the security report.', best: true, fb: 'The warning worked. The original load record is the only source of truth for where it goes, and security needs the whole pattern.' },
        { t: 'Tell the driver to go and see what\'s at the warehouse.', fb: 'That\'s how loads are stolen, and it puts the driver at risk.' },
        { t: 'Ask the driver to call the number back and ask who it is.', fb: 'Engaging only helps the fraudster. Report it and move on.' }
      ], note: '03:05 Driver of T-2733 got a call from someone posing as dispatch asking to divert to Industrial Drive; driver checked with the desk. Original address confirmed from the load record. Second attempt added to the security report.' }
    ]
  },
  {
    id: 'ah-multi', dept: 'afterhours', title: 'Two calls at once', cat: 'Several incidents', level: 'Advanced', time: '03:20',
    start: '03:20  T-1189 reported a flat tire at a truck stop. While handling it, T-2902 reported a crash.',
    brief: 'Night desk, 03:20. You are alone on the desk. You may approve up to $500.',
    call: { id: 'ah-multi-1', voice: 'c', who: 'Driver · T-1189', lines: [
      'Hey, it\'s T-1189. I\'ve got a flat on the trailer. Inside dual, right side.',
      'I\'m parked at the truck stop at exit 62. It\'s safe, I\'m not on the road.',
      'Kind of annoyed, honestly. I just had tires done.',
      'No rush, I guess. I\'ve got eight hours left.'
    ] },
    calm: { ask: 'A calm driver, safe, with time. What do you say?', choices: [
      { t: 'Thanks for calling it in. You\'re safe, so let\'s get a tire vendor out. Can you send a photo of the tire and the sidewall size?', best: true, fb: 'A safe, calm call is a chance to get everything right quickly. A photo saves a second trip.' },
      { t: 'Just drive on it to your delivery; it\'s an inside dual.', fb: 'A flat tire may not be driven on (49 CFR 393.75(a)), inside dual or not. It overheats and takes the other tire with it.' },
      { t: 'The tire shop must have done a bad job. I\'ll complain in the morning.', fb: 'You don\'t know that yet. Record the driver\'s comment and let the day team check.' }
    ], reply: 'Sure, sending a photo now.', note: 'Trailer flat, inside dual, right side. Parked safely at the truck stop, exit 62. Driver says: "I just had tires done." 8 h left.' },
    missing: { ask: 'What do you still need for the tire vendor? Select all that apply.', options: [
      { t: 'The trailer number', correct: true, why: 'For the vendor and the work order.' },
      { t: 'Which road the exit is on', correct: true, why: 'Exit 62 exists on many roads.' },
      { t: 'The tire size', correct: true, why: 'The right tire on the first trip.' },
      { t: 'Loaded or empty', correct: true, why: 'Affects the lift.' },
      { t: 'Which shop did the last tires', correct: false, why: 'For the morning.' },
      { t: 'The driver\'s next vacation', correct: false, why: 'Not relevant.' }
    ] },
    answer: { id: 'ah-multi-2', voice: 'c', who: 'Driver · T-1189', lines: [
      'Trailer\'s TR-4471. I-81 north, exit 62.',
      ['Size is 11R22.5.', 'Size is eleven R twenty-two point five.'],
      'I\'m loaded. Canned goods. Heavy.'
    ] },
    report: [
      { label: 'Trailer number', need: [['4471']], show: 'TR-4471' },
      { label: 'Road and exit', need: [['81'], ['62']], show: 'I-81 northbound, exit 62, truck stop' },
      { label: 'Tire size', need: [['11r225', '11r22']], show: '11R22.5' },
      { label: 'Load', need: [['canned', 'loaded']], show: 'Loaded, canned goods' }
    ],
    decide: { context: 'A tire vendor quotes $360, arriving in about 70 minutes.', ask: 'What do you do?', choices: [
      { t: 'Approve it, tell the driver the arrival time and when you\'ll check in.', best: true, fb: 'Inside your limit, simple and done. That leaves you free for whatever comes next.' },
      { t: 'Wait for the morning shop.', fb: 'A loaded truck loses a night for a $360 fix within your authority.' },
      { t: 'Ask the on-call manager to approve the $360.', fb: 'It\'s your call. Save the manager\'s phone for what\'s above your limit.' }
    ], note: 'Tire vendor approved by me, $360, about 70 min. Check-in set with the driver.' },
    updates: [
      { kind: 'call', time: '03:34', clip: { id: 'ah-multi-3', voice: 'a', who: 'Driver · T-2902', lines: [
        'Oh God. Oh God. I just… I hit a car. It pulled out right in front of me!',
        'It\'s on its side. The car\'s on its side. There\'s someone inside.',
        'I\'m on Route 9, by the gas station. What do I do? What do I do?'
      ] }, ask: 'A second driver, a serious crash. Your first move:', choices: [
        { t: 'Call 911 now, or I will. Stay on the line with me. Are you hurt? Don\'t go near traffic. Flashers on.', best: true, fb: 'Life first, every time. Nothing on the desk outranks a person trapped in a car. The tire can wait; the T-1189 driver is safe.' },
        { t: 'Hold on, let me finish the tire job first.', fb: 'A safe flat tire never outranks a crash with someone trapped.' },
        { t: 'Take photos of the scene for the insurance.', fb: 'Photos come after 911 and after the driver is safe.' }
      ], note: '03:34 T-2902: crash on Route 9 by a gas station; car on its side with someone inside. 911 called. Driver told to stay safe and away from traffic. Tire job for T-1189 on hold (driver safe at truck stop).' },
      { kind: 'call', time: '03:48', clip: { id: 'ah-multi-4', voice: 'c', who: 'Tire vendor', lines: [
        'Tire service here, about the trailer at exit sixty-two.',
        'Just confirming. It\'s a three sixty job. Do you want me to roll?',
        'I need a yes in five minutes or I take the next call.'
      ] }, ask: 'You\'re still on with T-2902 and the safety manager. What do you do?', choices: [
        { t: 'Yes, roll: it\'s approved at $360. Then straight back to the crash and the safety manager.', best: true, fb: 'Ten seconds closes the easy job. Juggling well means finishing small things quickly so the big one gets all your attention.' },
        { t: 'Let the vendor go; you can find another later.', fb: 'You\'d lose the truck a slot for no reason. A ten-second yes is cheaper.' },
        { t: 'Put the crash on hold to deal with the vendor properly.', fb: 'Never put a life-safety call on hold for a routine one.' }
      ], note: '03:48 Tire vendor confirmed, $360, rolling. Back to T-2902 crash: safety manager informed (possible accident, injured person, 49 CFR 390.5).' }
    ]
  },
  {
    id: 'ah-stranded', dept: 'afterhours', title: 'Stranded at a closed customer', cat: 'Stranded driver', level: 'Beginner', time: '01:55',
    start: '01:55  T-1846. Driver arrived at a closed receiver; nowhere to park; hours running out.',
    brief: 'Night desk, 01:55. Your procedure: never tell a driver to park on a ramp or a road shoulder to wait.',
    call: { id: 'ah-stranded-1', voice: 'a', who: 'Driver · T-1846', lines: [
      'I\'m at the customer. The gate\'s locked. Nobody here. Nobody!',
      'Dispatch said two a.m. I drove all night for this.',
      'There\'s no parking. I\'m sitting on the street in front of the gate. This neighborhood\'s… not great.',
      'And I\'m almost out of hours. Like, forty minutes. What am I supposed to do?'
    ] },
    calm: { ask: 'The driver is angry and stuck. What do you say?', choices: [
      { t: 'That\'s frustrating, and we\'ll sort out the appointment time later. Right now, are you safe, and how far can you drive in 40 minutes? Let\'s find you a safe place to park.', best: true, fb: 'The appointment mix-up can wait. The driver\'s safety and hours come first.' },
      { t: 'Just park on the street and sleep. The gate opens in the morning.', fb: 'A truck parked on a street in a rough area is a target, and may be illegal. Your procedure says no.' },
      { t: 'You should have checked the receiving hours yourself.', fb: 'Blame doesn\'t find a parking spot. The appointment problem goes to dispatch, later.' }
    ], reply: 'I\'m OK for now. Doors are locked.', note: 'Driver at receiver, gate locked, nobody on site. Dispatch had said 02:00. No parking; truck on the street. About 40 min of hours left.' },
    missing: { ask: 'What do you need to find safe parking? Select all that apply.', options: [
      { t: 'The receiver\'s exact address', correct: true, why: 'To search for parking around it.' },
      { t: 'How many driving minutes are left, exactly', correct: true, why: 'Sets how far the driver may go (49 CFR 395.3).' },
      { t: 'Loaded or empty, and what the load is', correct: true, why: 'A loaded trailer on a dark street is a theft risk.' },
      { t: 'The confirmed appointment time on the load', correct: true, why: 'Shows whether the 02:00 was a mistake.' },
      { t: 'Who at dispatch made the mistake', correct: false, why: 'For the morning, as a process question.' },
      { t: 'The driver\'s home address', correct: false, why: 'Not needed.' }
    ] },
    answer: { id: 'ah-stranded-2', voice: 'a', who: 'Driver · T-1846', lines: [
      'It\'s 4100 Harbor Road. Harbor Road.',
      'I\'ve got… thirty-eight minutes of driving. Thirty-eight.',
      'Loaded. Electronics. TVs. Yeah, I know.',
      'The paperwork says… wait. It says six a.m. Not two. Six!'
    ] },
    report: [
      { label: 'Receiver address', need: [['4100'], ['harbor']], show: '4100 Harbor Road' },
      { label: 'Driving time left (minutes)', need: [['38']], show: '38 minutes' },
      { label: 'Load', need: [['electronic', 'tv']], show: 'Loaded, electronics (TVs): high theft risk' },
      { label: 'Appointment on paperwork', need: [['6', '0600']], show: '06:00 (driver was told 02:00)' }
    ],
    decide: { context: 'Your map shows a truck stop with secure parking 9 miles away, about 15 minutes. The driver has 38 minutes of driving left.', ask: 'What do you do?', choices: [
      { t: 'Send the driver to the truck stop now, inside the hours left; confirm when parked; tell dispatch about the 06:00 appointment and the 02:00 mix-up.', best: true, fb: 'Safe parking within the hours, with time to spare. The high-value load is off a dark street.' },
      { t: 'Have the driver wait on the street until 06:00.', fb: 'A loaded electronics trailer on a dark street for four hours is a theft invitation.' },
      { t: 'Send the driver to a bigger truck stop 40 miles away.', fb: 'That\'s past the hours left (49 CFR 395.3). Choose the safe place they can legally reach.' }
    ], note: 'Driver sent to the truck stop with secure parking, 9 miles, about 15 min, inside the 38 min left. Dispatch told: appointment is 06:00, driver was told 02:00.' },
    updates: [
      { kind: 'call', time: '02:05', clip: { id: 'ah-stranded-3', voice: 'a', who: 'Driver · T-1846', lines: [
        'Hey. Hey, a guy just walked up and knocked on my window.',
        'Asked what I\'m hauling. And if I\'m staying the night.',
        'I didn\'t open the door. I\'m… I\'m kind of freaked out.'
      ] }, ask: 'What do you say?', choices: [
        { t: 'Good, keep the door locked and don\'t say what you\'re hauling. Drive to the truck stop now. If anyone blocks you or threatens you, call 911. I\'ll stay on the line.', best: true, fb: 'Questions about the load and the night plan are a classic theft scout. Leave, don\'t talk, and stay connected.' },
        { t: 'Ask the man what he wants.', fb: 'Engaging only gives him information.' },
        { t: 'Stay put so you don\'t use up your hours.', fb: 'The drive to safety fits in the hours left. Staying put next to a scout is the real risk.' }
      ], note: '02:05 Stranger knocked on the window asking about the load and overnight plans. Driver did not engage; told to leave for the truck stop now; 911 if threatened. Stayed on the line until parked.' },
      { kind: 'wo', time: '02:25', who: 'Driver message · T-1846', text: 'Parked at the truck stop, secure lot. Out of hours now. Will deliver at 06:00 after my break.', ask: 'What goes in your handover?', choices: [
        { t: 'The facts and times: 02:00 instruction vs 06:00 appointment, the stranger at 02:05, safe parking at 02:25, delivery at 06:00. Flag the appointment mix-up to dispatch and the stranger to security, per procedure.', best: true, fb: 'Two process problems (a wrong appointment time and a possible theft scout) go to the people who can fix them, with times.' },
        { t: '"Driver had a rough night." Nothing else.', fb: 'Loses the mix-up and the security event.' },
        { t: 'Blame dispatch in the note.', fb: 'State what happened; let dispatch find out why.' }
      ], note: '02:25 Driver parked in a secure lot, out of hours; delivery 06:00 after the break. Appointment mix-up (told 02:00, actual 06:00) flagged to dispatch; stranger at the gate flagged to security.' }
    ]
  }
);
