/* ===========================================================================
   CALL DESK — Operations and Security desk cases.
   Same flow as the calls in 05j6-calldesk.js: calm the caller, spot what is
   missing, hear the answers, type the report, decide, then handle updates.
   Rules cited: 49 CFR 395.3 (no driving after the 14th hour on duty; 10 hours
   off before the limits reset), 392.80 and 392.82 (no texting or holding a
   phone while driving). Detention terms, approval rules and the security
   procedure belong to the fictional practice company. Units, people, loads,
   shippers, carriers and the company are fictional.
   =========================================================================== */
CALLDESK.push(
  {
    id: 'ops-hours', dept: 'operations', title: 'Held at the shipper, out of hours', cat: 'Hours and delays', level: 'Beginner', time: '15:20',
    start: '15:20  T-2217, load 70415. Driver calling from the shipper after a long wait.',
    brief: 'Day shift, dispatch desk, 15:20. The rate con for load 70415 pays detention after 2 free hours at $50 an hour, and asks you to notify the customer when it starts.',
    call: { id: 'ops-hours-1', voice: 'a', who: 'Driver · T-2217', lines: [
      'Yeah, it\'s T-2217. I\'m finally out of this place.',
      'Seven hours! Seven hours they had me sitting at that dock. I was on time. I was early!',
      'And now everybody\'s gonna want me in Joliet tonight like nothing happened.',
      'I\'m telling you, I\'m not killing myself for these people.'
    ] },
    calm: { ask: 'The driver is angry and tired. What do you say?', choices: [
      { t: 'Seven hours is rough, and you did your part by being early. Let\'s get your times and hours straight first, and then I\'ll sort out the delivery with the customer. Are you parked right now?', best: true, fb: 'You agree with what is true, check they are not driving while on the phone, and take the planning off their shoulders.' },
      { t: 'Can you still make Joliet tonight if you hurry?', fb: 'Asking a tired driver to hurry pushes them toward breaking the hours rules. Get the facts first.' },
      { t: 'Shippers are like that. Nothing we can do.', fb: 'There is plenty you can do: detention, a new appointment and an honest ETA all start with this call.' }
    ], reply: 'Yeah, I\'m parked. Still at the gate.', note: 'Driver T-2217 out of the shipper after about 7 h at the dock; arrived early. Parked at the shipper gate. Upset about the wait and worried about tonight\'s delivery.' },
    missing: { ask: 'What do you need from the driver before you call the customer? Select all that apply.', options: [
      { t: 'Check-in and out times, and whether they are on the BOL', correct: true, why: 'They prove detention and start the free-time clock.' },
      { t: 'What time the driver came on duty today', correct: true, why: 'It tells you when the 14-hour window ends.' },
      { t: 'How much driving they have done today', correct: true, why: 'Driving time left decides what is possible tonight.' },
      { t: 'Where they can park safely for a break', correct: true, why: 'If they can\'t deliver tonight, they need a safe place to rest.' },
      { t: 'What the driver thinks of the shipper', correct: false, why: 'Understandable, but it doesn\'t change the plan.' },
      { t: 'The driver\'s home address', correct: false, why: 'Personal, and not needed for this load.' }
    ] },
    answer: { id: 'ops-hours-2', voice: 'a', who: 'Driver · T-2217', lines: [
      'Load is seven oh four one five. I checked in at six fifty. Appointment was seven.',
      'They let me out at one fifty. And yeah, they wrote both times on the bill. I made sure.',
      'I came on duty at five thirty this morning. Drove about an hour and a half to get here.',
      'There\'s a truck stop with parking, twenty miles up the road. Joliet\'s about four and a half hours from here.'
    ] },
    report: [
      { label: 'Load number', need: [['70415']], show: '70415' },
      { label: 'Checked in', need: [['650', '0650']], show: '06:50 (appointment 07:00)' },
      { label: 'Out', need: [['150', '1350']], show: '13:50, times on the BOL' },
      { label: 'Came on duty', need: [['530', '0530']], show: '05:30' },
      { label: 'Drive to receiver', need: [['4']], show: 'About 4.5 hours' }
    ],
    decide: { context: 'The driver\'s 14-hour window ends at 19:30. It is now 15:20 and Joliet is about 4.5 hours away, so the truck can\'t legally get there today. Detention: free time ended at 08:50; out at 13:50 is 5 hours at $50.', ask: 'What do you do?', choices: [
      { t: 'Have the driver take the 10-hour break at the truck stop 20 miles ahead, call the customer now with an honest ETA for tomorrow morning and ask for a new appointment, and send the detention notice with the BOL times.', best: true, fb: 'Legal, honest and early. The customer hears it at 15:30, not at 21:00, and detention is claimed while the proof is fresh.' },
      { t: 'Ask the driver to push on to Joliet; it\'s only about 20 minutes past the window.', fb: 'No driving after the 14th hour (49 CFR 395.3). Twenty minutes over is still a violation, and a tired driver is a safety risk.' },
      { t: 'Wait to tell the customer until the driver is closer, in case traffic is light.', fb: 'Light traffic doesn\'t create legal hours. Late news is what customers don\'t forgive.' }
    ], note: 'Window ends 19:30; Joliet 4.5 h away, so no legal delivery today. Driver taking 10-h break at truck stop 20 mi ahead. Customer called 15:30 for a new appointment tomorrow. Detention notice sent: 5 h (08:50–13:50) at $50 = $250, BOL times attached.' },
    updates: [
      { kind: 'call', time: '16:05', clip: { id: 'ops-hours-3', voice: 'c', who: 'Customer · receiving coordinator', lines: [
        'Hi, it\'s receiving, about load seven oh four one five.',
        'We can take it tomorrow at eight. Appointment number five five two one oh.',
        'And for the record, the shipper says the detention isn\'t their problem. So, you know.'
      ] }, ask: 'What do you do?', choices: [
        { t: 'Confirm 08:00 and appointment 55210, send them to the driver in a message to read once parked, update the load notes, and leave the detention claim with the customer under the rate con terms, with the BOL times.', best: true, fb: 'The appointment reaches the driver in writing, safely, and the detention claim rests on the rate con and the proof, not on who says what on the phone.' },
        { t: 'Call the driver now and read out the new number while they head to the truck stop.', fb: 'Holding a phone conversation to copy a number while driving is how mistakes and violations happen (49 CFR 392.80, 392.82). Send it to read when parked.' },
        { t: 'Agree to drop the detention to keep the customer happy.', fb: 'The rate con sets detention, and dropping it isn\'t your decision. Send the claim with proof; your lead or billing handles any dispute.' }
      ], note: '16:05 Receiver confirmed tomorrow 08:00, appt 55210. Sent to driver in writing to read when parked. Detention claim stays with the customer per rate con; shipper disputes it, BOL times attached.' },
      { kind: 'wo', time: '09:15', who: 'Load note · Billing', text: 'Load 70415 delivered 08:40, POD clean. Detention line $250 is on hold: the BOL image is cut off and the in and out times can\'t be read.', ask: 'What do you do?', choices: [
        { t: 'Ask the driver today for a clear, full photo of the signed BOL, send it to billing, and note the request in the load.', best: true, fb: 'Same-day fix while the driver still has the paper. The times are the whole claim.' },
        { t: 'Type the times into the invoice from your notes instead.', fb: 'Your notes aren\'t the signed document. The customer will ask for the BOL.' },
        { t: 'Drop the detention line; it\'s only $250.', fb: 'The proof exists and the money is owed. A clear photo takes the driver a minute.' }
      ], note: '09:15 Billing: detention held, BOL image cut off. Asked the driver for a clear full photo of the signed BOL today; sent to billing on arrival.' }
    ]
  },
  {
    id: 'ops-wrong-door', dept: 'operations', title: 'The wrong name on the truck door', cat: 'Carrier fraud', level: 'Advanced', time: '10:30',
    start: '10:30  Load 88905, electronics, booked with Crestline Freight. Call from the shipper\'s dock.',
    brief: 'Day shift, track and trace desk, 10:30. Crestline\'s verified phone number is in the load file from booking. Load 88905 is high value.',
    call: { id: 'ops-wrong-door-1', voice: 'c', who: 'Shipping clerk · Lakeview Paper', lines: [
      'Hi, this is shipping at Lakeview Paper. Your truck is here for eight eight nine oh five.',
      'Thing is, the door says Kestrel Lines. Your paperwork says Crestline.',
      'Driver says he\'s subbing for them. He\'s in a hurry, he\'s got another pickup.',
      'So, should I start loading him? I\'ve got the forklift waiting.'
    ] },
    calm: { ask: 'The clerk wants a quick answer. What do you say?', choices: [
      { t: 'Thank you for calling, that\'s exactly right to check. Please don\'t load or release anything yet. I\'ll verify with the carrier and call you back within fifteen minutes. What\'s your direct line?', best: true, fb: 'You stop the freight from leaving without accusing anyone, and give the clerk a time so they can hold the driver politely.' },
      { t: 'Go ahead, carriers sub loads out all the time.', fb: 'Giving a load to another carrier without permission is double brokering, and a different name on the door is a classic sign of it, or of a fake pickup.' },
      { t: 'Check his license, and if it looks real, load him.', fb: 'A real license proves who the driver is, not that Crestline sent him. Verify with the carrier first.' }
    ], reply: 'OK, I\'ll hold him. He won\'t be happy, but OK.', note: 'Shipper (Lakeview Paper shipping) reports the truck for 88905 has "Kestrel Lines" on the door; driver says he is subbing for Crestline. Asked shipper to hold loading; callback within 15 min.' },
    missing: { ask: 'What do you need from the clerk while you verify? Select all that apply.', options: [
      { t: 'Truck and trailer numbers', correct: true, why: 'They identify the equipment for the carrier and for security.' },
      { t: 'The DOT number on the door', correct: true, why: 'It identifies the company that really owns the truck.' },
      { t: 'Who the driver says gave him the load, and how', correct: true, why: 'It shows how the load was taken or passed on.' },
      { t: 'Whether the driver had the pickup number', correct: true, why: 'A thief with the pickup number points to a stolen email or account.' },
      { t: 'What the clerk thinks of the driver', correct: false, why: 'Facts help more than impressions here.' },
      { t: 'The driver\'s home address', correct: false, why: 'Not needed, and not the clerk\'s to give.' }
    ] },
    answer: { id: 'ops-wrong-door-2', voice: 'c', who: 'Shipping clerk · Lakeview Paper', lines: [
      'Truck number on the door is K fourteen. Trailer is five three one two.',
      'DOT number on the door, let me read it. Seven seven two oh four one.',
      'He says Crestline gave him the load. He got it in an email this morning.',
      'And yes, he had our pickup number. That\'s why I almost loaded him.'
    ] },
    report: [
      { label: 'Truck number', need: [['k14']], show: 'K14' },
      { label: 'Trailer number', need: [['5312']], show: '5312' },
      { label: 'DOT number on the door', need: [['772041']], show: '772041' },
      { label: 'Who the driver says sent him', need: [['crestline']], show: 'Crestline, by email' }
    ],
    decide: { context: 'You call Crestline on the verified number from booking. Their dispatcher says they have no truck at Lakeview Paper; the driver they assigned is in Ohio, two hours away.', ask: 'What do you do?', choices: [
      { t: 'Tell the shipper not to release the freight to Kestrel, escalate to your lead and security now, and keep the door details, the pickup number and how it was obtained for the report.', best: true, fb: 'The freight stays safe, the right people own the next steps, and the evidence is kept while it is fresh.' },
      { t: 'Let Kestrel take it, since he had the pickup number and the load is late.', fb: 'Having the pickup number is exactly how fake pickups work. Crestline has just told you he isn\'t theirs.' },
      { t: 'Reply to the email that sent the driver the load to ask who wrote it.', fb: 'That email may be in the thief\'s hands. Use the numbers you verified before the load, and let security follow up.' }
    ], note: 'Crestline (verified number) has no truck at Lakeview; their driver is in Ohio. Shipper told not to release to Kestrel (K14 / trailer 5312 / DOT 772041). Lead and security informed. Pickup number came by email to the driver.' },
    updates: [
      { kind: 'call', time: '11:05', clip: { id: 'ops-wrong-door-3', voice: 'a', who: 'Crestline dispatcher', lines: [
        'Hi, it\'s Crestline dispatch again. I talked to my boss.',
        'We think somebody got into our email last week. We\'ve had two strange calls about loads we never booked.',
        'What… what do we do now? Do you still want us on your loads?'
      ] }, ask: 'What do you do?', choices: [
        { t: 'Put them in touch with your security team, note the suspected email takeover on the carrier file, and agree that any change to this or future loads is confirmed only by phone on the verified number.', best: true, fb: 'Security owns the investigation; the carrier file warns your colleagues; the phone rule closes the hole the thief used.' },
        { t: 'Rebook 88905 with them by email straight away so the load moves.', fb: 'Their email may still be compromised. Rebooking needs a phone check and your lead\'s say.' },
        { t: 'Tell them it\'s their problem and hang up.', fb: 'They are a victim too, and their information helps security. Pass them on calmly.' }
      ], note: '11:05 Crestline suspects their email was taken over last week. Passed to security; carrier file noted; any change confirmed only by phone on the verified number.' },
      { kind: 'wo', time: '12:10', who: 'Load note · Security', text: 'Shipper held the freight; Kestrel truck left without loading. Police report filed with the truck and DOT details. Load 88905 needs a new carrier today.', ask: 'What do you do?', choices: [
        { t: 'Ask the carrier team to rebook with a vetted carrier, tell the customer the new pickup time and that the freight is safe at the shipper, and record the timeline in the load notes.', best: true, fb: 'The load moves again through the normal vetting, the customer hears it from you, and the notes tell the whole story with times.' },
        { t: 'Rebook with Kestrel, since their truck already knows the way.', fb: 'Kestrel tried to take a load that wasn\'t theirs. They are part of the police report, not a carrier option.' },
        { t: 'Cancel the load and close it without notes; security has it.', fb: 'The customer still needs the freight moved, and the load file must show what happened.' }
      ], note: '12:10 Security: police report filed; freight held safely at shipper. Carrier team rebooking with a vetted carrier; customer told new pickup time. Timeline recorded in load notes.' }
    ]
  },
  {
    id: 'sec-trailer-location', dept: 'security', title: '"My phone died. Where\'s my trailer?"', cat: 'Social engineering', level: 'Beginner', time: '19:40',
    start: '19:40  Caller says they are the driver of T-2140 and need a trailer location and gate code.',
    brief: 'Evening, dispatch desk, 19:40. Company procedure: trailer locations, gate codes and load details go only to verified people, and you verify by calling back on the number in the driver file.',
    call: { id: 'sec-trailer-location-1', voice: 'a', who: 'Caller · says "driver of T-2140"', lines: [
      'Hey, hey, it\'s Marcus. I drive for you guys, truck T-2140.',
      'My phone died, I\'m on my buddy\'s phone. Listen, I need the address of the yard where trailer fifty-five twenty-one is parked.',
      'And the gate code. Dispatch told me to grab it tonight, and I\'m already late.',
      'Can you just text it to this number? Five five five, oh one eight seven. Real quick.'
    ] },
    calm: { ask: 'The caller sounds friendly and rushed. What do you say?', choices: [
      { t: 'I want to help you get going. For trailer locations I have to verify first, so I\'m going to call back on the number we have on file for the driver of T-2140. Give me two minutes.', best: true, fb: 'Polite and firm. A real driver understands; a thief usually pushes back or hangs up.' },
      { t: 'Sure, it\'s at the north yard. I\'ll text the code to that number now.', fb: 'Location and gate code to an unverified number is exactly what cargo thieves call for. "My phone died" is the most common opener.' },
      { t: 'I don\'t believe you. Don\'t call here again.', fb: 'It could be the real driver. Verify by callback instead of accusing.' }
    ], reply: 'Man, seriously? OK, OK. Whatever, just hurry.', note: '19:40 Caller says he is Marcus, driver of T-2140, phone dead, calling from 555-0187. Asked for yard address of TR-5521 and gate code, to be texted. Told him I would verify by calling back on the file number.' },
    missing: { ask: 'What do you check before sharing anything? Select all that apply.', options: [
      { t: 'Call the driver back on the number in the driver file', correct: true, why: 'The file number reaches the real driver, not the caller.' },
      { t: 'Whether dispatch really assigned that trailer pickup', correct: true, why: 'A real pickup has a dispatch record behind it.' },
      { t: 'That the unit and driver name match the file', correct: true, why: 'Mismatches are an early warning sign.' },
      { t: 'The name of the caller\'s friend who owns the phone', correct: false, why: 'Anyone can make up a name; it proves nothing.' },
      { t: 'What color the trailer is', correct: false, why: 'Doesn\'t verify the caller at all.' }
    ] },
    answer: { id: 'sec-trailer-location-2', voice: 'c', who: 'Driver Marcus · file number', lines: [
      'Hello? Yeah, this is Marcus.',
      'No, I didn\'t call you. My phone\'s right here, it\'s fine.',
      'I\'m off duty, I\'m at home in Dayton. Nobody asked me to pick up any trailer tonight.',
      'Somebody\'s using my name? That\'s… that\'s not good.'
    ] },
    report: [
      { label: 'Unit the caller named', need: [['2140']], show: 'T-2140' },
      { label: 'Trailer asked about', need: [['5521']], show: 'TR-5521' },
      { label: 'Number the caller gave', need: [['5550187', '0187']], show: '555-0187' },
      { label: 'Real driver on the file number', need: [['not', 'didn', 'never', 'no']], show: 'Did not call; off duty at home' }
    ],
    decide: { context: 'Dispatch confirms no pickup of TR-5521 was assigned tonight. The trailer is loaded and parked at the north yard.', ask: 'What do you do?', choices: [
      { t: 'Share nothing more, report to security now with the time, the number used and exactly what was asked, and warn the north yard to watch TR-5521 and release nothing without paperwork.', best: true, fb: 'Security gets facts while they are fresh, and the yard is warned before anyone turns up.' },
      { t: 'Call the 555-0187 number back to find out who they are.', fb: 'Engaging the caller can tip them off and isn\'t your job. Give the number to security.' },
      { t: 'Move on; you didn\'t give anything away.', fb: 'Someone knows the unit, the driver\'s name and the trailer number. Failed attempts show security what is being tried.' }
    ], note: 'Real driver (file number) did not call; off duty at home. No pickup of TR-5521 assigned. Security told 19:52 with caller number 555-0187 and what was asked. North yard warned to watch TR-5521 and release nothing without paperwork.' },
    updates: [
      { kind: 'call', time: '20:30', clip: { id: 'sec-trailer-location-3', voice: 'c', who: 'North yard gate guard', lines: [
        'Hi, it\'s the north yard gate. There\'s a guy here in a pickup truck.',
        'Says he\'s here for trailer fifty-five twenty-one. Says dispatch sent him.',
        'He\'s got no paperwork. He\'s getting kind of pushy.'
      ] }, ask: 'What do you do?', choices: [
        { t: 'Don\'t release it. Ask the guard to note the plate and description from a safe distance, follow the yard procedure and call police if he won\'t leave, and tell security now.', best: true, fb: 'Nothing leaves, the guard stays safe, and the details reach the people who act on them.' },
        { t: 'Release it if he shows a valid CDL.', fb: 'A CDL doesn\'t make him the assigned driver. No pickup was dispatched.' },
        { t: 'Tell the guard to stop him leaving until police come.', fb: 'Physically holding someone puts the guard at risk. Note details, keep distance, follow procedure.' }
      ], note: '20:30 Gate: man in pickup asked for TR-5521, no paperwork. Not released. Guard noting plate and description, yard procedure followed. Security informed.' },
      { kind: 'wo', time: '21:15', who: 'Incident note · Security', text: 'Police attended at the north yard. The vehicle left before they arrived; plate recorded by the guard. TR-5521 secure. Thanks for the early warning.', ask: 'What goes in your shift handover?', choices: [
        { t: 'Facts with times: the 19:40 call and number, the callback to the real driver, the 20:30 gate visit, and that security has the incident and TR-5521 is secure.', best: true, fb: 'The day team can act on it without calling anyone, and nothing is guessed.' },
        { t: 'Name the real driver as a possible suspect so the day team watches him.', fb: 'Nothing points to him; his name was used by someone else. Write facts, not suspicion.' },
        { t: 'Leave it out; security already has it.', fb: 'Dispatch and the yard still need to know, especially if the caller tries again.' }
      ], note: '21:15 Security: police attended, vehicle gone, plate recorded, TR-5521 secure. Handover: full timeline with times; security owns the incident.' }
    ]
  },
  {
    id: 'sec-seal-mismatch', dept: 'security', title: 'The seal number doesn\'t match', cat: 'Seals', level: 'Advanced', time: '06:20',
    start: '06:20  T-3318 at FreshMart DC, Joliet. Receiver says the trailer seal doesn\'t match the bill of lading.',
    brief: 'Early shift, security desk, 06:20. Company procedure: a seal discrepancy goes to security and the customer; the customer decides whether the trailer is opened, with a witness and photos. Delivery appointment 07:00.',
    call: { id: 'sec-seal-mismatch-1', voice: 'a', who: 'Driver · T-3318', lines: [
      'This is T-3318, I\'m at FreshMart in Joliet.',
      'Receiver says the seal number\'s wrong. It doesn\'t match the bill. They want me to cut it so they can count.',
      'I didn\'t touch that seal. I didn\'t touch anything, I swear!',
      'And I\'ve got a seven o\'clock appointment. What am I supposed to do?'
    ] },
    calm: { ask: 'The driver is worried they\'ll be blamed. What do you say?', choices: [
      { t: 'You did the right thing calling before anything was cut. Nobody\'s blaming you. Don\'t cut or open anything yet. Are you parked safely? Read me both numbers, slowly.', best: true, fb: 'You calm the driver, protect the seal as evidence, and start collecting the exact facts.' },
      { t: 'Just cut it so they can unload, we\'ll sort it out later.', fb: 'Once the seal is cut, the evidence is gone. A discrepancy is treated as possible tampering until it is cleared.' },
      { t: 'Did you stop anywhere you weren\'t supposed to?', fb: 'It sounds like an accusation and the driver will shut down. Ask about stops later, as a plain fact question.' }
    ], reply: 'OK. OK. I\'m parked by the guard shack. Let me look.', note: 'Driver T-3318 at FreshMart DC Joliet: receiver says door seal doesn\'t match the BOL. Driver says they didn\'t touch it. Told not to cut or open anything. Appointment 07:00.' },
    missing: { ask: 'What do you need before you call security and the customer? Select all that apply.', options: [
      { t: 'Both seal numbers, read exactly', correct: true, why: 'Small differences, like two swapped digits, matter.' },
      { t: 'Photos of the seal and the trailer doors', correct: true, why: 'They show the condition before anything changes.' },
      { t: 'Where and when the truck stopped on the way', correct: true, why: 'Stops are where tampering usually happens.' },
      { t: 'Whether the doors or lock show any damage', correct: true, why: 'Damage points to tampering; none points toward a paperwork error.' },
      { t: 'What the driver thinks of the receiver', correct: false, why: 'Not useful for the seal question.' },
      { t: 'The driver\'s pay for the trip', correct: false, why: 'Not relevant.' }
    ] },
    answer: { id: 'sec-seal-mismatch-2', voice: 'a', who: 'Driver · T-3318', lines: [
      'OK, the bill says eight eight one two seven four.',
      'The seal on the door is… eight eight one two four seven.',
      'I stopped once. Truck stop at exit ninety-seven, about eleven last night, for my break. Six hours.',
      'Doors look fine. Lock\'s fine. I\'m sending you pictures now.'
    ] },
    report: [
      { label: 'Seal number on the BOL', need: [['881274']], show: '881274' },
      { label: 'Seal number on the door', need: [['881247']], show: '881247' },
      { label: 'Overnight stop', need: [['97']], show: 'Truck stop, exit 97' },
      { label: 'Stop started', need: [['11', '23']], show: 'About 23:00, 6 hours' }
    ],
    decide: { context: 'The numbers differ only in the last two digits, swapped. Photos show an intact seal and undamaged doors. The customer hasn\'t been told yet.', ask: 'What do you do?', choices: [
      { t: 'Send security and the customer both numbers and the photos now, ask the shipper whether the seal number was written wrong, and let the customer decide on opening with a witness and photos.', best: true, fb: 'Swapped digits look like a paperwork slip, but that is for the shipper to confirm and the customer to decide. The procedure holds either way.' },
      { t: 'Tell the driver to cut it; two swapped digits is obviously a typo.', fb: 'Probably, yes, but "probably" isn\'t proof, and once it\'s cut the evidence is gone. A quick call to the shipper settles it.' },
      { t: 'Tell the receiver to refuse the whole load right away.', fb: 'Refusing is the customer\'s call, and nothing yet shows the freight was touched.' }
    ], note: 'BOL seal 881274; door seal 881247 (last two digits swapped). Photos: seal intact, doors undamaged. One stop: exit 97, ~23:00 for 6 h. Security and customer sent numbers and photos 06:35; shipper asked to check the seal record.' },
    updates: [
      { kind: 'call', time: '06:55', clip: { id: 'sec-seal-mismatch-3', voice: 'c', who: 'Shipper · night shipping lead', lines: [
        'Hi, it\'s shipping at Harbor Foods, about the seal on T-3318.',
        'I checked our log. Our clerk swapped two digits on the bill. The seal we put on is eight eight one two four seven.',
        'I\'ll email a corrected bill and a copy of the seal log in a few minutes.'
      ] }, ask: 'What do you do?', choices: [
        { t: 'Get the correction and the seal log in writing, send them to the customer and security, and record both numbers and the explanation in the case.', best: true, fb: 'A phone call explains it; the written seal log proves it. Now the customer can decide with evidence.' },
        { t: 'Tell the driver to cut the seal now; the shipper explained it.', fb: 'The customer decides on opening, and the written correction is on its way in minutes.' },
        { t: 'Close the case without writing anything, since it was only a typo.', fb: 'Without the record, the next person sees a seal mismatch with no explanation.' }
      ], note: '06:55 Harbor Foods shipping: clerk swapped digits on the BOL; applied seal is 881247. Corrected BOL and seal log requested in writing; sent to customer and security on arrival.' },
      { kind: 'wo', time: '07:40', who: 'Load note · Receiver', text: 'Customer approved opening at 07:30. Seal cut with a witness, photos taken. 24 of 24 pallets, no damage. Unloading now.', ask: 'What do you do?', choices: [
        { t: 'Record the result, attach the photos, the corrected BOL and the seal log, note the 30-minute delay and its cause, and close the exception.', best: true, fb: 'Complete file: anyone can see what happened, why, and that the freight arrived intact.' },
        { t: 'Delete the seal notes, since it turned out to be clerical.', fb: 'The notes are the record of a check done properly. Deleting them hides why the delivery was late.' },
        { t: 'Bill the shipper for the delay caused by the swap.', fb: 'Charges follow the rate con and your billing team, not a desk decision on the spot.' }
      ], note: '07:40 Opened 07:30 with customer approval, witness and photos: 24/24 pallets, no damage. Corrected BOL and seal log attached. 30-min delay due to the seal check. Exception closed.' }
    ]
  }
);
