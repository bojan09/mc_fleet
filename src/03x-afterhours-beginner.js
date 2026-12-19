/* ---------------------------------------------------------------------------
   CONTENT — AFTER-HOURT ACADEMY: Beginner, "The Night Desk".
   For agents who cover evenings, nights, weekends and holidays. The company
   rule this department teaches (given by the company, not invented here):
   - The after-hours agent gathers as much information as possible and sends
     it to the right people. The agent does not approve spending.
   - Approvals depend on the time. In working hours, payment goes through EFS
     the normal way. Outside working hours, service usually waits for the next
     day, or the next working day at a weekend.
   - When it can't wait, the after-hours team leader decides; if they can't
     be reached, the maintenance team leader. Depending on the situation they
     may approve with an EFS code.
   Public rules cited (checked December 2026): 49 CFR 392.22 (hazard flashers
   at once, warning devices within 10 minutes); 49 CFR 172.604 (emergency
   response telephone number on hazmat shipping papers); 49 CFR 395.3 (Hours
   of Service for property-carrying drivers); 49 CFR 390.6 (coercion of
   drivers prohibited). All units, people and companies are fictional.
   --------------------------------------------------------------------------- */
const AFTERHOURS = {
  id: 'afterhours', dept: 'afterhours', tier: 'Beginner',
  level: 'After-Hours Beginner', title: 'The Night Desk', short: 'AH Beginner',
  icon: 'moon', color: 'var(--track-afterhours)', certTitle: 'Night Desk Certified',
  summary: 'Cover the desk when the office is closed: take a call safety first, gather everything the next person needs, decide whether it can wait for working hours, escalate the right way when it can\'t, and hand off a clean case in the morning.',
  outcomes: [
    'Explain what the after-hours agent does and what must be escalated',
    'Take a breakdown or emergency call safety first',
    'Gather complete, accurate information in one call',
    'Decide whether a problem can wait for working hours',
    'Escalate to the after-hours team leader, or the maintenance team leader, with what they need to decide',
    'Write case notes and a morning handoff that stand on their own'
  ],
  modules: [
    /* ---------------- M1 ---------------- */
    {
      id: 'm1', title: 'The After-Hours Role', summary: 'What the night desk is for, what you may do, what you escalate, and who you call.',
      lessons: [
        {
          id: 'l1', title: 'What the Night Desk Does', minutes: 12,
          objectives: ['Describe the purpose of the after-hours desk', 'Tell what an after-hours agent may do from what must be escalated', 'Explain why approvals depend on the time of day'],
          body: [
            `When the office closes, trucks keep moving. Drivers break down at 02:00, reefers alarm on a Sunday, a shop calls with an estimate on a holiday. The after-hours desk is the company's voice and memory while most people are asleep. It doesn't fix the truck and it doesn't approve the bill. It makes sure the right people know the right facts at the right time, and that nobody has to start from zero in the morning.`,
            { h: 'The rule of the desk' },
            { ig: 'process', icon: 'clipboard', title: 'Gather, decide, send', items: [
              { icon: 'shield', t: 'Safety first', d: 'Is anyone hurt, is the truck in a safe place?' },
              { icon: 'clipboard', t: 'Gather', d: 'Everything the next person needs, in one call' },
              { icon: 'clock', t: 'Can it wait?', d: 'Until working hours, or not?' },
              { icon: 'phone', t: 'Escalate', d: 'If it can\'t wait: your team leader decides' },
              { icon: 'file', t: 'Record', d: 'A case note that stands on its own' }
            ], note: 'You gather and send. People with approval authority decide on spending.' },
            { h: 'Why approvals depend on the time' },
            `In working hours, repairs and road service are approved and paid through EFS the normal way, by people whose job is to approve them. After hours, those people aren't at their desks. So most service **waits for the next day**, or for the **next working day** if it's a weekend or holiday. That is normal, not a failure: a truck parked safely with a non-urgent problem is a morning job.`,
            `Some problems can't wait: someone is hurt, the truck is unsafe where it is, a loaded reefer is warming up, or a delivery would fail with real cost or safety impact. Then you escalate to the **after-hours team leader**. If you can't reach them, you go to the **maintenance team leader**. Depending on the situation, they may approve the service with an **EFS code**. You don't approve it yourself.`,
            { compare: {
              yes: { title: 'You can do', items: ['Take the call and keep the driver safe', 'Ask every question the case needs', 'Contact road service vendors to get availability, an estimate and an ETA', 'Decide whether to escalate, using the rules in this course', 'Write the case note and the morning handoff'] },
              no: { title: 'Escalate, don\'t decide', items: ['Approving any spending, at any amount', 'Giving out or using an EFS code yourself', 'Sending a tow or major repair without approval', 'Telling a driver to keep driving with a stop-now warning', 'Anything outside the after-hours procedure'] }
            } },
            { callout: { kind: 'warning', title: 'Permissions differ', text: 'Not every agent has the same system access or authority. Follow what your company has given your role, and ask your team leader when you are unsure. "I didn\'t know if I could" is always a good reason to escalate.' } }
          ],
          example: { title: 'Two calls, two answers', text: 'Saturday 23:10: T-118 is parked at a truck stop with a cracked mirror; the driver is off duty until 09:00. Nothing is unsafe and nothing will be lost by waiting, so the agent records it and puts it in the Monday handoff. Saturday 23:40: T-205, loaded with frozen food, reports the reefer showing an alarm and the box at 18°F against a 0°F set point. That can\'t wait until Monday, so the agent gathers the details and calls the after-hours team leader.' },
          practical: { title: 'Say what you will do', blocks: [
            { dialog: [
              ['Driver', 'The shop says they can fix my air leak tonight for $380. Can you approve it?'],
              ['You', 'I can\'t approve spending, but I\'ll get it to the person who can. Is the truck parked somewhere safe? And can it run safely until the morning?'],
              ['Driver', 'It\'s safe in their lot. The leak is slow, the gauges hold.'],
              ['You', 'Thanks. Send me a photo of the written estimate. I\'ll check with my team leader whether it needs to be done tonight and call you back by 22:30.'],
              ['note', 'Honest about authority, clear about the next step and the callback time.']
            ] }
          ] },
          check: [
            { t: 'mc', q: 'What is the main job of the after-hours agent?', o: ['Approve urgent repairs so trucks keep moving', 'Gather complete information and get it to the people who decide', 'Repair simple faults over the phone', 'Wait until morning before acting on any call'], a: 1, e: 'The agent gathers, records and escalates. Approval stays with people who have that authority. Approving repairs, fixing faults by phone or holding every call until morning are all outside the agent\'s role.' },
            { t: 'mc', q: 'A non-urgent repair is reported at 23:00 on Saturday. What usually happens?', o: ['The agent approves it with an EFS code', 'It waits for the next working day and goes in the handoff', 'The driver pays and claims it back', 'The shop starts work and bills later'], a: 1, e: 'After hours is for work that can\'t wait. A repair that can wait until morning goes in the handoff for the day team. The agent doesn\'t approve spending, and letting a shop start without approval leaves a bill nobody signed off.' },
            { t: 'tf', q: 'If the after-hours team leader can\'t be reached, the agent may approve the spending to avoid delay.', a: false, e: 'False. If the after-hours team leader can\'t be reached, the next step is the maintenance team leader. Agents never approve spending, even to save time; a delay is better than an unapproved repair.' }
          ],
          takeaways: ['You gather and send; people with authority decide on spending.', 'Approvals depend on the time: in working hours EFS as usual, after hours most service waits.', 'If it can\'t wait: after-hours team leader, then maintenance team leader.', 'Not every agent has the same permissions. When unsure, escalate.'],
          tips: ['Keep your contact list and escalation order where you can see it all shift.', 'Say what you will do and when you will call back, then do it.'],
          mistakes: ['Promising a driver a repair you can\'t approve.', 'Treating every call as an emergency, or none of them.']
        },
        {
          id: 'l2', title: 'Your Contacts and the Escalation Chain', minutes: 11,
          objectives: ['Name who to call for each kind of problem after hours', 'Follow the escalation order when the first person doesn\'t answer', 'Hand over a call so the other person can act at once'],
          body: [
            `At night you are rarely the one who decides, so knowing who decides is half the job. Every company writes its own contact list; learn yours before your first shift. The pattern below is the one this academy uses.`,
            { table: { head: ['Situation', 'Who', 'First'], rows: [
              ['Someone hurt, fire, crash with injuries, hazmat leak', '911 (driver or you)', 'Then your team leader and safety'],
              ['Repair or road service that can\'t wait', 'After-hours team leader', 'If unreachable: maintenance team leader'],
              ['Crash, injury or anything that may need a report', 'Safety on-call', 'Right after 911 and your team leader'],
              ['Suspected theft, unverified pickup, threat', 'Security on-call', 'Police first if people are in danger'],
              ['Late delivery, appointment, load swap', 'Dispatch on-call', 'With the new ETA and the reason'],
              ['Anything you can\'t place', 'After-hours team leader', 'Don\'t sit on it']
            ] } },
            { h: 'When nobody answers' },
            { ol: ['Call the first person. If no answer, leave a short voicemail: unit, problem, what you need, your callback number.', 'Send the written summary by the channel your company uses (message or email).', 'Wait the time your procedure allows, then go to the next person in the chain.', 'Write each attempt in the case: who, when, how, and the result.'] },
            { callout: { kind: 'safety', title: 'Never wait for a decision when life is at risk', text: 'Injury, fire, a truck stuck in a travel lane or a hazmat leak: the driver or you call 911 first. Escalation comes after, not instead.' } },
            { h: 'Hand over so they can act' },
            `Team leaders are often woken up. Make the first 30 seconds count: who, where, what, what you need from them, and what happens if nobody acts. Then stop and answer their questions.`,
            { msg: { kind: 'good', title: 'Call opener', text: 'Hi, it\'s the night desk. T-205, loaded frozen, I-80 westbound mile 312. Reefer alarm, box 18°F against 0°F set. Driver safe at a truck stop. Reefer service can be there in 90 minutes, estimate $420. I need a decision on whether to send them tonight.' } }
          ],
          example: { title: 'The voicemail that worked', text: 'At 03:05 the after-hours team leader doesn\'t answer. The agent leaves a 20-second voicemail with the unit, the problem and the decision needed, sends the same summary in writing, waits 10 minutes per procedure, then calls the maintenance team leader. Each attempt goes in the case with the time. In the morning nobody has to ask what was tried.' },
          practical: { title: 'Sort the calls', blocks: [
            { exercise: { type: 'classify', prompt: 'Who do you contact first?', categories: ['911', 'After-hours team leader', 'Security on-call', 'Dispatch on-call'], items: [
              { text: 'Driver says the cab is filling with smoke', answer: '911', why: 'Fire risk: emergency services first, then your leader and safety.' },
              { text: 'Reefer down on a loaded frozen trailer', answer: 'After-hours team leader', why: 'A repair decision that may not wait.' },
              { text: 'Unknown caller asks where TR-610 is parked', answer: 'Security on-call', why: 'An unverified request for location is a security matter.' },
              { text: 'Truck will make delivery 3 hours late after a safe repair', answer: 'Dispatch on-call', why: 'Dispatch owns the appointment and the customer.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'The after-hours team leader doesn\'t answer about a repair that can\'t wait. What do you do?', o: ['Approve it yourself, then tell the team leader in the morning handoff', 'Leave a message, wait the set time, then call the maintenance team leader', 'Keep calling the after-hours team leader until they answer, however long', 'Ask the vendor to start and settle the approval when someone answers'], a: 1, e: 'Follow the chain: after-hours team leader, then maintenance team leader. Record each attempt.' },
            { t: 'mc', q: 'A driver reports flames under the trailer. Who is contacted first?', o: ['The after-hours team leader', 'Safety on-call', '911', 'The maintenance team leader'], a: 2, e: 'Life safety first. Escalation follows the emergency call.' },
            { t: 'tf', q: 'A good escalation call starts with the unit, the problem and the decision you need.', a: true, e: 'True. Leaders act faster when the first sentence says what you need: unit, problem, decision. Starting with the whole story makes them guess what\'s being asked, and that wastes time on a night call.' }
          ],
          takeaways: ['Learn your contact list and order before your first shift.', 'No answer: voicemail, written summary, wait the set time, next person.', '911 first whenever life is at risk.', 'Open with who, where, what, and the decision you need.'],
          tips: ['Write every contact attempt with its time.', 'Read your summary aloud once before you call.'],
          mistakes: ['Calling the next person without telling the first that the case moved on.', 'Long stories before saying what you need.']
        }
      ]
    },
    /* ---------------- M2 ---------------- */
    {
      id: 'm2', title: 'Taking the Call', summary: 'Safety first, then everything the next person needs, gathered in one call.',
      lessons: [
        {
          id: 'l1', title: 'Safety First on Every Call', minutes: 13,
          objectives: ['Ask the safety questions before anything else', 'Give the right instruction for a truck stopped in or near traffic', 'Recognize when to call 911 and when to involve safety'],
          body: [
            `The first minute of a call sets everything else. Before the unit number, before the load, ask two questions: **Is anyone hurt?** and **Where exactly is the truck, and is it safe there?** A driver who is shaken or in danger needs a calm voice and a clear instruction, not a form.`,
            { ig: 'process', icon: 'alert', title: 'The first minute', items: [
              { icon: 'users', t: 'Anyone hurt?', d: 'If yes: 911 first' },
              { icon: 'pin', t: 'Where, and safe?', d: 'Lane, shoulder or off the road' },
              { icon: 'alert', t: 'Hazards?', d: 'Smoke, fire, leak, traffic' },
              { icon: 'shield', t: 'Protect the scene', d: 'Flashers, warning devices' },
              { icon: 'clipboard', t: 'Then the details', d: 'Unit, problem, load' }
            ] },
            { h: 'Stopped on the road or shoulder' },
            `Federal rules require a stopped commercial vehicle on the traveled lane or shoulder to turn on its **hazard warning flashers at once** and to place **warning devices within 10 minutes** (49 CFR 392.22). Confirm both with the driver and write it down. If the truck is in a travel lane or blocking traffic and can't move, the driver or you call 911.`,
            { table: { head: ['Driver reports', 'Your instruction'], rows: [
              ['Stopped in a travel lane', 'Hazards on now. If it\'s safe to leave the cab, wait away from traffic, behind a barrier if there is one. Call 911.'],
              ['On the shoulder', 'Hazards on, warning devices out within 10 minutes. Stay off the traffic side.'],
              ['Smoke or fire', 'Get away from the vehicle and call 911. Nobody goes back for the load or belongings.'],
              ['Fuel or fluid leak', 'Engine off if safe, no smoking, keep people away. Hazmat load: see below.'],
              ['Hazmat load with a leak or fire', 'Keep people away and call 911. The shipping papers carry an emergency response phone number (49 CFR 172.604); give it to responders.']
            ] } },
            { callout: { kind: 'safety', title: 'Don\'t ask anyone to move an unsafe truck', text: 'If someone is hurt or the truck may be unsafe to move, don\'t ask the driver to move it "just to the exit." Emergency services and your team leader decide that.' } },
            { h: 'Who else needs to know' },
            `After 911, tell your **after-hours team leader** and **safety** about any injury, crash, fire or hazmat event. Safety decides what reports and tests are required, and some have strict time limits, so they need to hear quickly, not in the morning handoff.`,
            { note: 'The Call intake tool in Desk Tools asks the safety questions first and shows these prompts as you type.' }
          ],
          example: { title: 'Calm and in order', text: 'At 01:20 a driver calls: "I hit something, the truck is pulling hard." The agent asks: anyone hurt? No. Where are you? "Right lane, I-35 south, near mile 88, I can\'t get it over." The agent tells him: hazards on, if safe leave the cab and wait behind the guardrail, I am calling 911. Then the agent calls 911, then the team leader and safety, and only then collects the unit and load details.' },
          practical: { title: 'Put the first minute in order', blocks: [
            { exercise: { type: 'order', prompt: 'Order your first questions on a breakdown call.', items: ['Is anyone hurt?', 'Where exactly are you, and are you in a safe place?', 'Any smoke, fire, leak or traffic danger?', 'Are hazards on and warning devices out?', 'Which unit and trailer, and what happened?'] } }
          ] },
          check: [
            { t: 'mc', q: 'What do you ask first on a breakdown call?', o: ['The unit number', 'Whether anyone is hurt', 'What the load is', 'Whether the driver has photos'], a: 1, e: 'Safety comes before details.' },
            { t: 'mc', q: 'Within how long must warning devices be placed for a truck stopped on the shoulder?', o: ['Within 10 minutes', 'Within 30 minutes', 'Within 1 hour', 'Only if it stays overnight'], a: 0, e: 'Under 49 CFR 392.22, hazard flashers go on at once and warning devices (triangles) must be placed within 10 minutes. Waiting 30 minutes or longer leaves the truck unprotected on the shoulder when crashes are most likely.' },
            { t: 'tf', q: 'After an injury crash, safety should hear about it in the morning handoff.', a: false, e: 'False. Tell safety right away. Post-accident drug and alcohol tests have strict time limits (an alcohol test is due within 2 hours and can\'t be done after 8; a drug test within 32 hours), and some reports are due quickly. Morning is too late for tests that had to start overnight.' }
          ],
          takeaways: ['First: is anyone hurt, and is the truck in a safe place?', 'Lane or shoulder: flashers at once, warning devices within 10 minutes.', 'Injury, fire, in a lane, hazmat leak: 911 first.', 'Tell your team leader and safety at once about injuries and crashes.'],
          tips: ['Keep your voice slow and plain; a calm agent calms the driver.', 'Write the time of each instruction you gave.'],
          mistakes: ['Starting with the unit number while the driver is in danger.', 'Asking the driver to move an unsafe truck.']
        },
        {
          id: 'l2', title: 'Gathering Everything in One Call', minutes: 14,
          objectives: ['Collect the details a vendor and a team leader need', 'Record an exact location that someone else can find', 'Check details by reading them back'],
          body: [
            `Every call you make back to a driver at 03:00 costs them sleep and costs you time. Aim to get everything in the first call. The next person, whether a vendor, your team leader or the day shift, should be able to act on your note without calling anyone.`,
            { table: { head: ['Area', 'Ask for', 'Why'], rows: [
              ['Unit', 'Truck and trailer numbers, load or trip number', 'Finds the right records and the load'],
              ['Caller', 'Name or driver ID, work callback number, verified?', 'You can call back, and you know who you talked to'],
              ['Location', 'Road, direction, mile marker or exit, or full address; landmark', 'A vendor can drive straight there'],
              ['Problem', 'In the driver\'s words; when it started; warning lamps', 'Lets the vendor bring the right parts'],
              ['Can it move', 'Can it be driven safely, and how far?', 'Decides between repair on site, tow, or waiting'],
              ['Load', 'Loaded or empty; type; delivery appointment', 'Sets how urgent it is'],
              ['Reefer', 'Set point, actual temperature, unit running?', 'Cargo can be lost within hours'],
              ['Driver', 'Hours left to drive; OK or needs rest or help', 'Whether they can continue after the repair'],
              ['Photos', 'Damage, dash lamps, tire, estimate', 'Shows what words miss']
            ] } },
            { h: 'A location someone else can find' },
            `"Near Dallas" isn't a location. Ask for the highway, the direction of travel and the nearest mile marker or exit. Off the highway, get a full street address or the business name. If your [[Telematics|telematics]] (the GPS tracking on the truck) shows where the truck is, compare: a mismatch is worth a question.`,
            { h: 'Read it back' },
            `Read back numbers: unit, trailer, mile marker, callback number. Say letters with the phonetic alphabet ("T as in Tango"). Most wrong addresses and unit numbers are caught in this ten-second step.`,
            { callout: { kind: 'tip', title: 'Use the tool', text: 'The Call intake tool in Desk Tools lists what is still missing and builds the case note as you type. The Spell it helper reads numbers back in the phonetic alphabet.' } },
            { callout: { kind: 'warning', title: 'Keep personal data out', text: 'Use unit and driver ID numbers. Don\'t record a driver\'s home address, personal phone or license number in a case note or message, and never write payment codes.' } }
          ],
          example: { title: 'One good call', text: 'At 02:14 driver 52 calls: T-114 with TR-532, I-40 eastbound at mile 142, on the shoulder past the weigh station. Lost power going uphill, amber check-engine lamp, no smoke. Can move but not sure it\'s safe. Loaded, refrigerated, set 34°F, actual 36°F, unit running. Delivery 08:00 Central. 4 h 10 min of driving left. The agent reads back the unit and mile marker, asks for a photo of the dash, and has everything the vendor and the team leader will ask for.' },
          practical: { title: 'Find the gaps', blocks: [
            { msg: { kind: 'bad', title: 'Weak note', text: 'Driver called, truck broke down near Amarillo, says engine problem. Will call back.' } },
            { msg: { kind: 'good', title: 'Strong note', text: 'T-221 / TR-610, I-40 WB mile 74, shoulder. Driver ID 88, callback on file, verified. Loss of power, red stop-engine lamp at 01:52, no smoke. Not safe to drive. Loaded dry, delivery Tue 10:00. Driver OK, 6 h left. Hazards on, triangles out 01:58. Next update 02:30.' } }
          ] },
          check: [
            { t: 'mc', q: 'Which location lets a vendor drive straight to the truck?', o: ['Near Amarillo, on the interstate, about an hour out', 'I-40 westbound, mile marker 74, on the shoulder', 'On I-40 west of Amarillo, past the big truck stop', 'Westbound shoulder, roughly an hour from the yard'], a: 1, e: 'Road, direction and mile marker, or a full address.' },
            { t: 'mc', q: 'Why read back the unit and the mile marker?', o: ['To fill time while the system loads', 'To catch errors before anyone acts on them', 'Because the driver asked for it', 'To let the driver change the facts later'], a: 1, e: 'A ten-second read-back catches most wrong numbers.' },
            { t: 'tf', q: 'A driver\'s home address belongs in the case note so road service can reach them.', a: false, e: 'Road service needs the truck\'s location, not personal data.' }
          ],
          takeaways: ['Get it all in the first call.', 'Location: road, direction, mile marker or exit, or a full address.', 'Read back every number.', 'Unit and driver IDs, not personal data.'],
          tips: ['Ask for photos while you still have the driver on the line.', 'Compare the reported location with telematics.'],
          mistakes: ['"Near [city]" as a location.', 'Hanging up before asking about the load and the hours left.']
        }
      ]
    },
    /* ---------------- M3 ---------------- */
    {
      id: 'm3', title: 'Can It Wait?', summary: 'Decide what waits for working hours and what goes to your team leader now.',
      lessons: [
        {
          id: 'l1', title: 'Deciding What Can Wait', minutes: 14,
          objectives: ['Sort problems into "waits for working hours" and "escalate now"', 'Recognize stop-now warnings', 'Explain the decision in the case note'],
          body: [
            `Most night problems can wait. A clear decision protects both the driver and the company's money: escalate what truly can't wait, and put the rest in a clean handoff. The question is not "is something wrong?" but "**what happens if nobody acts until working hours?**"`,
            { table: { head: ['Usually can\'t wait', 'Usually can wait'], rows: [
              ['Anyone hurt, fire, crash, hazmat leak', 'Cosmetic damage that doesn\'t affect safe operation'],
              ['Truck in a lane or an unsafe place', 'Truck parked safely and the driver off duty until morning'],
              ['Red stop-engine, low-air or high-temperature warning', 'Amber lamp with no change in power, temperature or sound, and the truck parked'],
              ['Loaded reefer not holding temperature', 'Empty trailer with a reefer fault'],
              ['A delivery that will fail with real cost, and a repair that would save it', 'A repair that can be done before the next planned trip'],
              ['Driver stranded without a safe place to rest', 'Driver at a safe truck stop with facilities']
            ] } },
            { h: 'Stop-now warnings' },
            `A **red stop-engine** lamp, a **low-air** warning or **high coolant temperature** means stop safely and don\'t keep driving. Air brakes depend on air pressure, and an engine run hot or without oil can be destroyed within minutes. These almost always go to your team leader now.`,
            { callout: { kind: 'warning', title: 'When unsure, ask', text: '"Not sure" is an answer. If you can\'t decide whether it can wait, escalate with the facts. Your team leader would rather hear about it than find a lost load in the morning.' } },
            { h: 'Write the decision' },
            `Whatever you decide, write it and the reason: "Can wait for working hours: parked safely, driver off duty until 09:00, amber lamp only." Or: "Can\'t wait: loaded frozen, box 18°F vs 0°F set, rising." Your reason is what the morning team and your leader will judge the decision by.`
          ],
          example: { title: 'Same lamp, different answers', text: 'Two trucks report an amber check-engine lamp. T-140 is parked for the night with the driver off duty, power and temperature normal: it waits for the morning, with photos of the dash in the handoff. T-162 has the same lamp, plus losing power, and has to make a 06:00 delivery of loaded frozen freight: the agent escalates to the after-hours team leader with a vendor\'s availability ready.' },
          practical: { title: 'Sort the night', blocks: [
            { exercise: { type: 'classify', prompt: 'Can it wait for working hours?', categories: ['Escalate now', 'Can wait'], items: [
              { text: 'Low-air warning, truck on the shoulder', answer: 'Escalate now', why: 'Air brakes need air: a stop-now warning on the roadside.' },
              { text: 'Cracked mirror glass, truck parked, driver off until 08:00', answer: 'Can wait', why: 'Safe, parked, nothing lost by waiting.' },
              { text: 'Loaded fresh produce, reefer shut down', answer: 'Escalate now', why: 'Cargo can be lost within hours.' },
              { text: 'Empty trailer, reefer fault code', answer: 'Can wait', why: 'No cargo at risk; plan the repair for working hours.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'What is the key question for "can it wait"?', o: ['Is anything wrong with the truck?', 'What happens if nobody acts until working hours?', 'Is the driver upset?', 'Is a vendor open tonight?'], a: 1, e: 'Judge the consequence of waiting, not just the fault.' },
            { t: 'mc', q: 'Which warning means the truck shouldn\'t keep driving?', o: ['Amber check-engine with normal power', 'Low-air warning', 'A light out on the trailer side in daylight', 'A message that service is due soon'], a: 1, e: 'Low air, red stop-engine and high temperature are stop-now warnings.' },
            { t: 'tf', q: 'If you are not sure whether it can wait, escalate with the facts.', a: true, e: 'Your team leader decides; your job is to make sure they know.' }
          ],
          takeaways: ['Ask: what happens if nobody acts until working hours?', 'Red stop-engine, low air, high temperature: stop, and usually escalate.', 'Loaded reefer at risk: escalate.', 'Write the decision and the reason.'],
          tips: ['Get a vendor\'s availability before you call your leader, so they can decide in one call.', 'Photos of the dash help the morning team.'],
          mistakes: ['Escalating every amber lamp at 03:00.', 'Letting a loaded reefer problem wait for the morning.']
        },
        {
          id: 'l2', title: 'Road Service Requests and Approvals', minutes: 14,
          objectives: ['Prepare a road service request a team leader can approve in one call', 'Follow the after-hours approval rule, including EFS codes', 'Keep payment details out of messages and notes'],
          body: [
            `When a repair can't wait, your job is to put a complete, decision-ready request in front of your team leader. That means you have already talked to a vendor and know what they will do, when, and for roughly how much.`,
            { ig: 'process', icon: 'phone', title: 'From breakdown to approved service', items: [
              { icon: 'clipboard', t: 'Facts', d: 'From the intake call' },
              { icon: 'search', t: 'Vendor', d: 'Availability, ETA, estimate' },
              { icon: 'phone', t: 'Team leader', d: 'Decision-ready request' },
              { icon: 'check-circle', t: 'Approved?', d: 'They decide; may use an EFS code' },
              { icon: 'file', t: 'Record', d: 'Who approved, when, how much' }
            ] },
            { h: 'What the team leader needs' },
            { ul: ['Unit, location and what happened', 'Why it can\'t wait', 'Vendor name, the service, the estimate and the ETA', 'Other options: tow, wait until morning, another vendor', 'What happens to the load and the delivery'] },
            { h: 'EFS and the time of day' },
            `In working hours, service is approved and paid through EFS the usual way. After hours, approval comes from the **after-hours team leader**, or the **maintenance team leader** if they can't be reached. Depending on the situation, they may approve with an **EFS code**. How the code reaches the vendor or driver is their decision and your company's procedure.`,
            { callout: { kind: 'safety', title: 'Payment codes are like cash', text: 'Never write an EFS code in a case note, chat, email or text, and never read one out on a call where you aren\'t sure who is listening. Record that a code was issued, by whom and for how much, not the code itself.' } },
            { compare: {
              yes: { title: 'You can do', items: ['Ask vendors for availability, an ETA and an estimate', 'Ask for the estimate in writing (photo or email)', 'Present the options to your team leader', 'Record the decision, the approver and the amount'] },
              no: { title: 'Escalate, don\'t decide', items: ['Telling a vendor to start work before approval', 'Approving any amount yourself', 'Issuing or sharing an EFS code', 'Changing the approved amount after the fact'] }
            } }
          ],
          example: { title: 'Decision in one call', text: 'At 00:40 a loaded reefer trailer is warming. The agent has already called a reefer service vendor: technician in 75 minutes, estimate $420 for a call-out and the likely belt. The agent calls the after-hours team leader with all of it, plus the option of a trailer swap at 06:00. The leader approves the service and handles payment. The case note says: "Approved by AH team leader 00:46, estimate $420, payment arranged by team leader." No code anywhere in the note.' },
          practical: { title: 'Write the record', blocks: [
            { msg: { kind: 'good', title: 'Case note line', text: 'Road service approved 00:46 by after-hours team leader. Vendor: reefer service (fictional), estimate $420, ETA 01:55. Payment arranged by team leader.' } },
            { msg: { kind: 'bad', title: 'Never like this', text: 'Approved, EFS code 4417-xxxx given to tech by phone.' } }
          ] },
          check: [
            { t: 'mc', q: 'What should you have before calling your team leader about road service?', o: ['Only the driver\'s description', 'The vendor, the service, the estimate and the ETA', 'An EFS code ready to give out', 'The vendor\'s invoice for the finished work'], a: 1, e: 'A decision-ready request lets the leader decide in one call.' },
            { t: 'mc', q: 'Who may approve after-hours service that can\'t wait?', o: ['The agent, for amounts below a limit set by the company', 'The after-hours team leader, or the maintenance team leader if unreachable', 'The vendor\'s technician, once the fault has been confirmed on site', 'The dispatcher, because the delivery time is at stake'], a: 1, e: 'That is the company\'s after-hours chain.' },
            { t: 'tf', q: 'It is fine to write the EFS code in the case note so the morning team can see it.', a: false, e: 'False. An EFS code is a payment credential: anyone who sees it can spend it. Note that a code was issued, for what and how much, but never the code itself.' }
          ],
          takeaways: ['Call the vendor first, then your leader with a decision-ready request.', 'After hours: the after-hours team leader, or the maintenance team leader, decides and may use an EFS code.', 'Never write or share EFS codes.', 'Record approver, time and amount.'],
          tips: ['Ask for the estimate in writing, even a photo.', 'Offer the alternatives: tow, swap, wait.'],
          mistakes: ['Letting a vendor start "because it\'s urgent" before approval.', 'Codes in chats or emails.']
        }
      ]
    },
    /* ---------------- M4 ---------------- */
    {
      id: 'm4', title: 'Loads, Reefers and Drivers', summary: 'Protect temperature-controlled freight, and look after the driver at night.',
      lessons: [
        {
          id: 'l1', title: 'Reefer Problems at Night', minutes: 13,
          objectives: ['Collect the reefer facts that decide urgency', 'Tell a reefer emergency from a reefer fault that can wait', 'Escalate a reefer problem with what the team leader needs'],
          body: [
            `A refrigerated trailer ("reefer") carries freight that spoils or gets rejected if its temperature drifts. At night nobody at the customer is watching; you may be the only person who can save the load.`,
            { h: 'The reefer facts' },
            { table: { head: ['Ask', 'Why'], rows: [
              ['Set point (what the reefer should hold)', 'The target for this load'],
              ['Actual box temperature (or [[Return air|return-air]] temperature: the air coming back from the cargo)', 'How far off it is, and in which direction'],
              ['Is the unit running? Any alarm code or message?', 'Shut down is worse than a warning'],
              ['Fuel level on the reefer tank', 'An empty tank is a common, easy cause'],
              ['What the load is, and the delivery time', 'Frozen, fresh or pharma tolerate different drifts'],
              ['Has the temperature been rising, and how fast?', 'Trend matters more than one reading']
            ] } },
            { h: 'Can it wait?' },
            `An **empty** reefer with a fault can usually wait for working hours. A **loaded** reefer that is shut down, not holding its set point, or drifting toward the limit on the bill of lading usually can't. Escalate with the facts and with a reefer service vendor's availability ready.`,
            { callout: { kind: 'tip', title: 'Simple checks first', text: 'Ask the driver to check the reefer fuel level and whether the unit is switched on and in the right mode. Some faults are a full tank away from fixed. Don\'t ask the driver to open the doors on a sealed load; that is the customer\'s and your team leader\'s decision.' } },
            { callout: { kind: 'warning', title: 'Units matter', text: 'Most US reefers show °F. If you need °C, use the Unit converter in Desk Tools and write both in the note.' } }
          ],
          example: { title: 'The empty tank', text: 'At 04:10 a driver reports the reefer stopped, set 34°F, box 39°F, loaded with produce. The agent asks about the reefer fuel: the gauge is near empty. The driver is 6 miles from a truck stop with diesel. The agent checks the driver has driving hours left and tells the team leader, who agrees the driver fuels and restarts. By 04:50 the unit is running and pulling down. All of it goes in the note with the temperatures and times.' },
          practical: { title: 'Reefer note', blocks: [
            { msg: { kind: 'good', title: 'Escalation summary', text: 'TR-702 loaded frozen, set 0°F, box 18°F at 23:40, was 9°F at 23:10. Unit shut down, alarm on display. Fuel 3/4. Delivery 07:00. Reefer vendor available, ETA 80 min, estimate $380. Need decision: service tonight or swap trailer at 05:00.' } }
          ] },
          check: [
            { t: 'mc', q: 'Which reefer problem usually can\'t wait?', o: ['Empty trailer with a fault code', 'Loaded frozen trailer, unit shut down and box warming', 'Reefer due for routine service next week', 'Display light out, unit holding temperature'], a: 1, e: 'Loaded, shut down and warming: cargo at risk.' },
            { t: 'mc', q: 'Which reading tells you most about urgency?', o: ['The reefer unit\'s model year and its last service date', 'The trend: how fast the box temperature is moving from the set point', 'One box temperature reading taken when the driver called', 'How far the truck is from the delivery address'], a: 1, e: 'A rising trend shows how much time you have.' },
            { t: 'tf', q: 'To check the cargo, tell the driver to open the doors on a sealed load.', a: false, e: 'Opening a sealed load is a customer and team leader decision.' }
          ],
          takeaways: ['Get the set point, actual temperature, trend, unit status and fuel.', 'Loaded and not holding temperature: escalate.', 'Check fuel and the switch before calling a vendor.', 'Don\'t open sealed loads on your own decision.'],
          tips: ['Take a second reading 15–30 minutes later to see the trend.', 'Write temperatures with their times.'],
          mistakes: ['Writing "reefer issue" with no numbers.', 'Waiting until morning on a loaded reefer that is warming.']
        },
        {
          id: 'l2', title: 'The Driver at Night: Hours and Welfare', minutes: 13,
          objectives: ['Take a driver\'s remaining hours into account in every plan', 'Recognize when a driver needs rest or help', 'Avoid pressuring a driver to break safety rules'],
          body: [
            `A repair at 02:00 is only half a plan if the driver has no hours left to drive afterward, or is too tired to drive safely. Plans after hours must fit the driver, not the other way round.`,
            { h: 'Hours of Service in one table' },
            { table: { head: ['Rule (property-carrying drivers)', 'What it means at night'], rows: [
              ['11 hours of driving after 10 consecutive hours off duty', 'A repair that eats hours may end the driver\'s day'],
              ['No driving after the 14th hour since coming on duty', 'Waiting for road service still uses the 14-hour window'],
              ['30-minute break after 8 hours of driving', 'Plan it into the route after the repair'],
              ['Adverse driving conditions can extend the limits by up to 2 hours', 'Only for conditions not known at the start; the driver and safety decide']
            ] } },
            `**On duty** means working: driving, but also fueling, inspecting the truck or staying with a broken-down truck for road service. **Off duty** means free of all work. The 14-hour window starts when the driver first comes on duty and keeps running through waits and breaks; only 10 hours off duty in a row starts a new one (split sleeper-berth rest is a special case for safety to judge).`,
            `The driver and their electronic logging device (ELD) show the exact hours left. Ask for them; don't guess. Log questions and edits belong to safety or compliance, not to the night desk.`,
            { callout: { kind: 'safety', title: 'No pressure to break the rules', text: 'Federal rules prohibit coercing a driver to operate in violation of the safety regulations, including Hours of Service (49 CFR 390.6). Never suggest a driver "push through" on hours or drive a truck they say is unsafe. If a plan only works by breaking a rule, the plan is wrong: escalate.' } },
            { h: 'Welfare' },
            { ul: ['Is the driver somewhere safe, with food, water and a restroom?', 'Do they sound unwell, confused or very tired? Ask directly and kindly.', 'In extreme heat or cold with a dead truck, a hotel or a ride may be needed: your team leader decides on the cost.', 'If the driver may be in danger, call 911 first.'] }
          ],
          example: { title: 'The repair that didn\'t fit', text: 'A shop can finish a repair at 04:30. The driver came on duty at 15:00, so their 14-hour window ends at 05:00: they could drive only 30 minutes after the repair. The agent tells the team leader and dispatch: the driver rests after the repair and dispatch moves the delivery, or a [[Relay|relay]] driver (a fresh driver who takes the truck on) is found. Nobody suggests pushing on.' },
          practical: { title: 'What would you say?', blocks: [
            { dialog: [
              ['Driver', 'I\'m beat, but if you need me to I\'ll keep going after they fix it.'],
              ['You', 'Thank you, but if you\'re tired you rest. How many hours do you have left, and is there somewhere safe to park near the shop?'],
              ['Driver', 'About two. There\'s a truck stop across the road.'],
              ['You', 'Rest there after the repair. I\'ll tell dispatch so they can move the delivery.'],
              ['note', 'Safety over the schedule, and dispatch is told so the customer hears in time.']
            ] }
          ] },
          check: [
            { t: 'mc', q: 'A repair will finish at 04:30 and the driver\'s 14-hour window ends at 05:00. What is the right plan?', o: ['Driver keeps going to make delivery, and safety reviews it later', 'Driver rests after the repair; dispatch adjusts the delivery or finds a relay', 'Driver takes a 30-minute break, which resets the 14-hour window', 'Driver switches to off-duty in the ELD while waiting at the shop'], a: 1, e: 'Plans must fit the hours. Log edits belong to safety or compliance.' },
            { t: 'mc', q: 'Where do you get the driver\'s exact hours left?', o: ['From a guess based on the trip', 'From the driver and their ELD', 'From the vendor', 'From the delivery appointment'], a: 1, e: 'The ELD and the driver have the real numbers.' },
            { t: 'tf', q: 'Suggesting that a tired driver "push through" to meet a delivery is acceptable if the customer is important.', a: false, e: 'False. Pressuring a driver to keep going while fatigued is dangerous, and pressuring them to break safety rules is prohibited under 49 CFR 390.6. No customer, however important, changes that.' }
          ],
          takeaways: ['Every plan must fit the driver\'s hours: 11 driving, 14-hour window, 30-minute break.', 'Ask for the hours from the driver and the ELD.', 'Never pressure a driver to break rules or drive unsafe.', 'Check welfare: safe place, food, rest, health.'],
          tips: ['Tell dispatch early when hours will move a delivery.', 'Write the hours left in the case note with the time you asked.'],
          mistakes: ['Planning a repair without asking about hours.', 'Treating a tired driver\'s offer to push on as a solution.']
        }
      ]
    },
    /* ---------------- M5 ---------------- */
    {
      id: 'm5', title: 'Records and the Morning Handoff', summary: 'Case notes that stand on their own, and a handoff that lets the day shift start at once.',
      lessons: [
        {
          id: 'l1', title: 'Case Notes That Stand on Their Own', minutes: 12,
          objectives: ['Write a case note anyone can act on without calling you', 'Separate facts, decisions and next steps', 'Time-stamp what was done and by whom'],
          body: [
            `At 07:00 you are gone and the day shift has only your notes. A good note answers: what happened, what was done, what was decided and by whom, what is still open, and when the next step is due.`,
            { table: { head: ['Part', 'Example'], rows: [
              ['Header', 'Unit, trailer, load, location, time of first call'],
              ['Facts', 'Driver\'s words in quotes; readings with times; photos received'],
              ['Actions', '02:20 called road service, ETA 03:40, estimate $350'],
              ['Decisions', '02:31 AH team leader approved service; payment arranged by team leader'],
              ['Open items', 'Invoice to check against estimate; delivery moved to 13:00, dispatch informed'],
              ['Next update', '03:45: confirm technician on site']
            ] } },
            { h: 'Facts, not guesses' },
            `Write what you were told and what you saw: "Driver says smoke from the engine bay; photo shows no flames." Not "engine on fire" or "probably the turbo." If you do add your judgment, label it: "Agent\'s note: likely the same fault as last week\'s case."`,
            { callout: { kind: 'tip', title: 'Build it as you go', text: 'Add lines while the call happens, with the time. A note written at the end of the shift from memory misses the details that matter.' } },
            { callout: { kind: 'warning', title: 'What never goes in a note', text: 'EFS or other payment codes, passwords, a driver\'s personal phone, home address or license number, and opinions about people.' } }
          ],
          example: { title: 'Read it cold', text: 'The day coordinator opens case 4471 at 07:05. The note says: T-114 on shoulder I-40 EB mile 142 since 02:14; road service approved 02:31 by the after-hours team leader, $350 estimate; technician fixed a fuel line at 04:05; driver rested, back on duty 07:00; invoice expected today; delivery moved to 13:00, customer told by dispatch at 03:10. The coordinator checks the invoice when it comes in and calls nobody.' },
          practical: { title: 'Facts or guesses?', blocks: [
            { exercise: { type: 'classify', prompt: 'Is each line a fact or a guess?', categories: ['Fact', 'Guess'], items: [
              { text: 'Driver says the truck lost power going uphill at 01:52', answer: 'Fact', why: 'What the driver reported, with a time.' },
              { text: 'Probably the turbo again', answer: 'Guess', why: 'Label it as your judgment or leave it out.' },
              { text: 'Box temperature 18°F at 23:40, set point 0°F', answer: 'Fact', why: 'A reading with a time.' },
              { text: 'Vendor will likely be late', answer: 'Guess', why: 'Write the ETA they gave you and check at that time.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'What must a case note let the next person do?', o: ['Read your opinion of the driver', 'Act without calling you', 'Find the EFS code', 'See every call you took that night'], a: 1, e: 'A note should stand on its own.' },
            { t: 'mc', q: 'Which line is written as a fact?', o: ['Engine probably blown, like the one on T-140 last month', 'Driver says smoke from the engine bay at 01:20; photo shows no flames', 'Engine bay fire, driver panicking, likely a turbo failure', 'Smoke from the engine, shop will likely find a big repair'], a: 1, e: 'What was said and seen, with a time.' },
            { t: 'tf', q: 'It is better to write the note at the end of the shift, all at once.', a: false, e: 'Notes written during the call, with times, keep the details.' }
          ],
          takeaways: ['Header, facts, actions, decisions, open items, next update.', 'Facts with times; label any judgment.', 'Build the note during the call.', 'No codes, passwords or personal data.'],
          tips: ['Use the Call intake tool to start the note.', 'Quote the driver\'s words when they matter.'],
          mistakes: ['"Called driver, will follow up" with no times.', 'Mixing guesses with facts.']
        },
        {
          id: 'l2', title: 'The Morning Handoff', minutes: 12,
          objectives: ['Write a morning handoff that lists every open case', 'Make clear what needs EFS approval in working hours', 'Name who picks up each item'],
          body: [
            `The handoff is where the night's work turns into the day's work. Everything that waited for working hours must be in it, or it will be forgotten.`,
            { h: 'One block per case' },
            { ul: ['**Unit, location, status now**: where the truck is and whether it can move', '**What happened overnight**: in two or three lines', '**Waiting for**: shop opening, a part, an estimate, EFS approval', '**Needs EFS approval**: vendor, service and estimate, if any', '**Who picks it up**: a role or team, not a personal phone', '**Deadlines**: delivery appointments, reefer loads, driver hours'] },
            { h: 'Order matters' },
            `Put the most urgent first: anything with a deadline before 10:00, any load at risk, any driver stranded. Then the rest. Close with a line for cases that were closed overnight, so nobody reopens them by mistake.`,
            { callout: { kind: 'tip', title: 'Use the tool', text: 'The Message builder in Desk Tools has a Morning handoff template and can fill it from your call intake.' } },
            { callout: { kind: 'info', title: 'Hand off in person when it matters', text: 'If a case is complex or urgent, call or talk to the day lead as well as sending the written handoff. The written version is still the record.' } }
          ],
          example: { title: 'Monday 06:45', text: 'The weekend agent\'s handoff lists four cases. First: TR-702 loaded frozen, reefer serviced Sunday 01:30 (approved by the after-hours team leader), holding 0°F, delivery 09:00 at risk if the unit fails again; dispatch watching. Second: T-118 cracked mirror, parked at the yard, needs EFS approval for $140 at the shop opening 08:00; maintenance coordinator. Third and fourth: closed overnight, no action.' },
          practical: { title: 'A handoff block', blocks: [
            { msg: { kind: 'good', title: 'Morning handoff', text: 'T-118 | Yard, parked | Cracked driver mirror, reported Sat 23:10 | Waits for: shop opening 08:00 | Needs EFS approval: mirror glass, estimate $140 (photo in case) | Picks it up: day maintenance coordinator | Next trip Mon 14:00' } }
          ] },
          check: [
            { t: 'mc', q: 'What goes first in a morning handoff?', o: ['Cases closed overnight', 'Cases with the earliest deadline or a load at risk', 'Cases in alphabetical order by unit', 'The longest case'], a: 1, e: 'Urgent and deadline-driven cases first.' },
            { t: 'mc', q: 'How should "who picks it up" be written?', o: ['The night agent\'s name and personal phone number', 'A role or team, such as the day maintenance coordinator', 'Whoever on the day shift reads the handoff first', 'The vendor who quoted the repair overnight'], a: 1, e: 'A role or team, so it doesn\'t depend on one person.' },
            { t: 'tf', q: 'Repairs that waited for working hours and need EFS approval must be listed with the vendor and estimate.', a: true, e: 'That lets the day team approve through EFS without calling anyone.' }
          ],
          takeaways: ['Every case that waited goes in the handoff.', 'Urgent and deadline cases first.', 'State what needs EFS approval, with vendor and estimate.', 'Name a role or team to pick it up.'],
          tips: ['Send the handoff at a fixed time so the day shift knows when to look.', 'Mark closed cases so nobody reopens them.'],
          mistakes: ['Leaving a waiting repair out because "it\'s in the system."', 'Writing "follow up" without saying who.']
        }
      ]
    }
  ],
  final: { id: 'afterhours-final', kind: 'exam', title: 'Night Desk Final: Saturday Night', minutes: 20 }
};
TRACKS.push(AFTERHOURS);
