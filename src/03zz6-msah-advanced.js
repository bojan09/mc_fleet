/* ---------------------------------------------------------------------------
   CONTENT — MAINTENANCE & SAFETY AFTER-HOURS: Advanced, "Where Maintenance
   Meets Safety". Night cases that cross departments: defects that are also
   safety problems, drivers who are part of the problem, damage that becomes
   a safety case, inspections at night, and running a mixed queue. It does
   not repeat the standalone academies; each lesson links to the deeper one.
   Public rules referred to (checked December 2026):
   - 49 CFR 396.7 (no vehicle may be operated in a condition likely to cause
     an accident or breakdown), 396.11 (DVIR; defects likely to affect safety
     repaired before the vehicle is operated again; repair certified),
     396.9 (out-of-service; certify and return the report within 15 days).
   - 49 CFR 392.3 (no driving while ability is impaired by fatigue or
     illness), 390.6 (coercion).
   - 49 CFR 390.5 (accident definition), 382.303 (post-accident testing time
     limits: alcohol 8 h, drugs 32 h).
   Roles are generic; each company sets its own owners and limits.
   All units, people and companies are fictional.
   --------------------------------------------------------------------------- */
const MSAH_ADV = {
  id: 'msahadvanced', dept: 'msah', tier: 'Advanced',
  level: 'Night Coordinator Advanced', title: 'Where Maintenance Meets Safety', short: 'MSAH Advanced',
  icon: 'moon', color: 'var(--track-msah)', certTitle: 'Night Coordinator Certified',
  summary: 'Night cases that belong to more than one department: defects that make a truck unsafe or illegal, repairs that need closing on paper, drivers who are tired, unwell or under pressure, damage that turns into a safety case, inspections at night, and running a queue where everything seems urgent.',
  outcomes: [
    'Tell a repair that can wait from a defect that stops the truck',
    'Close the loop on a repair so the next driver and safety can rely on it',
    'Handle a driver who is tired, unwell or pressured during a breakdown',
    'Gather the facts safety needs when damage might be a recordable crash',
    'Support a driver through a roadside inspection at night',
    'Rank a mixed queue by danger, legal deadlines and cost'
  ],
  modules: [
    /* ---------------- M1 ---------------- */
    {
      id: 'm1', title: 'When a Repair Is a Safety Question', summary: 'Defects that stop a truck, and closing the loop after a repair.',
      lessons: [
        {
          id: 'l1', title: 'Can It Be Driven? Defects That Stop a Truck', minutes: 13,
          objectives: ['Separate comfort defects from safety defects', 'Explain why a safety defect is also a legal problem', 'Escalate when you can\'t tell'],
          body: [
            `In maintenance terms a defect is "something broken". In safety terms the question is sharper: **is the truck safe and legal to drive like this?** The rules forbid operating a truck in a condition likely to cause a crash or a breakdown (49 CFR 396.7), and require defects that affect safety to be repaired before the truck is driven again after a driver reports them on the DVIR (396.11).`,
            { table: { head: ['Defect', 'Comfort or safety?', 'Why'], rows: [
              ['Air conditioning not working', 'Comfort (watch for heat risk to the driver)', 'The truck is still safe to drive'],
              ['One headlight out at night', 'Safety', 'Lighting is required; the truck is hard to see and the driver can\'t see well'],
              ['Air leak you can hear, brake pressure dropping', 'Safety', 'Brakes may fail'],
              ['Tire with a bulge in the sidewall', 'Safety', 'It may blow out'],
              ['Cracked mirror, still usable', 'Usually comfort; check your procedure', 'Depends on how much view is lost'],
              ['Driver\'s seat won\'t adjust', 'Comfort, unless the driver can\'t reach the pedals safely', 'Ask the driver']
            ] } },
            `You don't need to know every rule. You need to recognize the **families** that are almost always safety: **brakes, tires and wheels, steering, lights and reflectors, coupling (tractor to trailer), and fuel or air leaks.**`,
            { callout: { kind: 'warning', title: 'Never say "it should be fine"', text: 'If you can\'t tell whether a defect is safe to drive with, the answer is: the truck stays parked safely while you escalate. A guess that turns out wrong becomes a crash and a violation.' } },
            `**Go deeper:** the maintenance view of stop decisions is in [Breakdowns, Safety-Critical Issues and Stop Decisions](#/lesson/beginner/m5/l1); the safety view of DVIRs in [DVIRs and the Annual Inspection](#/lesson/safety/m4/l1).`
          ],
          example: { title: 'The light that mattered', text: 'At 21:30 a driver reports his right headlight is out and asks if he can make his 02:00 delivery, 200 miles away. The night coordinator knows lights are in the safety family: driving at night with a headlight out is unsafe and can be written up at an inspection. She keeps him parked, finds a truck stop with a shop 4 miles ahead that can replace the bulb, and gets the team leader to approve the short move at reduced speed with hazards on, as the procedure allows. The bulb is changed by 22:15.' },
          practical: { title: 'Comfort or safety?', blocks: [
            { exercise: { type: 'classify', prompt: 'For each defect, decide: can the truck carry on (comfort), or is it a safety defect that needs a decision before driving?', categories: ['Comfort: can carry on', 'Safety: decide before driving'], items: [
              { text: 'Radio doesn\'t work', answer: 'Comfort: can carry on', why: 'No effect on safe driving.' },
              { text: 'Trailer brake lights out', answer: 'Safety: decide before driving', why: 'Lighting family; drivers behind can\'t see the truck braking.' },
              { text: 'Steering wheel shakes badly above 50 mph', answer: 'Safety: decide before driving', why: 'Steering and wheels family.' },
              { text: 'Cab heater blows only warm, not hot', answer: 'Comfort: can carry on', why: 'Comfort, unless the cold puts the driver at risk.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'Which defect family is almost always a safety question?', o: ['Brakes, tires, steering and lights', 'Radio, heater and seat comfort items', 'Paint, decals and body panels', 'Cab cleanliness and storage space'], a: 0, e: 'These families affect whether the truck can be driven safely.' },
            { t: 'scenario', q: 'A driver wrote a brake defect on his DVIR. What must happen before the truck is driven again?', o: ['It is repaired, if it affects safety', 'It is noted for the next planned service', 'The next driver decides whether to drive it', 'Dispatch approves the next trip as planned'], a: 0, e: '396.11: safety defects are repaired before the truck is driven again.' },
            { t: 'wwyd', q: 'You can\'t tell whether a defect is safe to drive with. You:', o: ['Keep the truck parked safely and escalate', 'Let the driver judge, since he can see it best', 'Say it should be fine for a short trip', 'Tell him to drive slowly to the next exit'], a: 0, e: 'When unsure, the truck stays parked while someone qualified decides.' }
          ],
          takeaways: ['Ask "safe and legal to drive?", not just "broken?".', 'Brakes, tires, steering, lights, coupling and leaks are safety families.', 'When unsure: parked safely, then escalate.'],
          tips: ['Ask the driver to describe what they see and send a photo before deciding anything.'],
          mistakes: ['Treating a lighting defect as minor because the truck still runs.']
        },
        {
          id: 'l2', title: 'After the Repair: Closing the Loop', minutes: 12,
          objectives: ['Collect proof of what was repaired', 'Make sure the repair is recorded for the DVIR and for safety', 'Know which repairs safety must hear about'],
          body: [
            `A road repair at 03:00 isn't finished when the mechanic drives away. Three people will rely on it later: the **next driver** (is the truck safe?), **maintenance** (what was done, by whom, what did it cost?) and **safety** (is the defect certified as repaired, and was it linked to an inspection?).`,
            { ig: 'process', icon: 'check-circle', title: 'Closing a road repair', items: [
              { icon: 'wrench', t: 'What was done', d: 'Parts, labor, the vendor\'s work order or invoice number' },
              { icon: 'file', t: 'Proof', d: 'Photo of the repair or invoice; vendor\'s name and time' },
              { icon: 'clipboard', t: 'DVIR', d: 'Repair recorded against the reported defect, per procedure' },
              { icon: 'shield', t: 'Safety link', d: 'Was it an out-of-service item or a crash? Tell safety' },
              { icon: 'clock', t: 'Hand over', d: 'Open items: paperwork, payment, follow-up inspection' }
            ] },
            { table: { head: ['Repair was for…', 'Also tell safety?'], rows: [
              ['A defect written on a DVIR', 'Recorded per procedure; safety audits DVIR records'],
              ['A defect from a roadside inspection, out of service', '**Yes, tonight or first thing**: the inspection report must be certified and returned within 15 days (396.9)'],
              ['Damage from a crash or strike', '**Yes**: it is part of the crash file'],
              ['A comfort item (heater, radio)', 'Not normally']
            ] } },
            `**Go deeper:** maintenance records are in [Maintenance Records and Roadside Inspections](#/lesson/beginner/m9/l2); the 15-day return in [Roadside Inspections and Out-of-Service Orders](#/lesson/safety/m4/l2).`
          ],
          example: { title: 'The repair nobody could prove', text: 'A mobile mechanic replaced a brake chamber at a weigh station after an out-of-service order. The night note said only "brakes fixed". Twelve days later safety needed the invoice to certify the inspection report. Nobody had the vendor\'s name. After that, the coordinator asked every vendor for the invoice number and a photo before they left, and wrote "OOS repair: tell safety" at the top of the case.' },
          practical: { title: 'Ready to close?', blocks: [
            { exercise: { type: 'choose', prompt: 'A tire service has replaced a blown trailer tire at 03:40. Which note is ready to close the case?', options: [
              { text: 'TR-610 R rear outer tire replaced, Valley Tire inv. 88214, 03:40, photo saved', correct: true, why: 'What, where, who, proof, time.' },
              { text: 'Tire done, driver happy and back on the road now, all sorted', correct: false, why: 'No unit, no vendor, no proof.' },
              { text: 'Valley Tire came out to the truck and fixed it, invoice will follow', correct: false, why: 'Which tire, which unit, when?' },
              { text: 'TR-610 tire replaced by the vendor; see the driver for the details', correct: false, why: 'The case should hold the details, not the driver.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'Which repair must safety hear about as soon as possible?', o: ['A repair of an out-of-service defect', 'A replaced cab heater fan, done on the road', 'A new radio fitted at the shop', 'A cleaned and resealed cab door'], a: 0, e: 'OOS repairs feed a report with a 15-day deadline.' },
            { t: 'scenario', q: 'What proof should you collect before a road mechanic leaves?', o: ['Invoice or work order number and a photo', 'The mechanic\'s personal phone number', 'The driver\'s signature on the payment', 'A promise to email the full details next week'], a: 0, e: 'Proof is needed for records, payment and safety.' },
            { t: 'wwyd', q: 'A vendor says "I\'ll send the paperwork tomorrow". You:', o: ['Get the invoice number and a photo now', 'Accept it and close the case tonight', 'Refuse to let the vendor leave the site', 'Ask the driver to collect it later'], a: 0, e: 'Get the minimum proof before they go.' }
          ],
          takeaways: ['A repair is done when it is recorded, proven and handed over.', 'OOS and crash repairs go to safety.', 'Get the invoice number and a photo on the spot.'],
          tips: ['Put "OOS repair: tell safety" at the top of any case that started with an inspection.'],
          mistakes: ['Closing a case with "fixed" and no proof.']
        }
      ]
    },
    /* ---------------- M2 ---------------- */
    {
      id: 'm2', title: 'When the Driver Is Part of the Problem', summary: 'Fatigue, illness, hours and pressure during a breakdown.',
      lessons: [
        {
          id: 'l1', title: 'Tired, Unwell or Out of Hours', minutes: 13,
          objectives: ['Recognize when the driver, not the truck, is the risk', 'Know who decides about hours and fitness', 'Plan a repair around the driver\'s rest'],
          body: [
            `A truck can be fixed at 04:00 and the driver still shouldn't drive. The rules forbid driving when a driver's alertness or ability is impaired by fatigue or illness (49 CFR 392.3), and hours of service set limits on driving and work time.`,
            { table: { head: ['What you hear', 'What it may mean', 'Who decides'], rows: [
              ['"I\'ve been waiting six hours, I\'m wiped out."', 'Fatigue', 'The driver may stop; safety and dispatch plan around it'],
              ['"I feel dizzy" / chest pain / confused speech', 'A medical emergency', '911 first, then safety'],
              ['"I\'ve only got 40 minutes of driving left."', 'Hours limit near', 'Dispatch replans; safety answers hours questions'],
              ['"Can I log the wait as off duty?"', 'An hours-of-service question', 'Safety, not you']
            ] } },
            { callout: { kind: 'warning', title: 'Don\'t answer log questions', text: 'How a driver records waiting time depends on the facts and the rules. A wrong answer can falsify a log. Pass it to safety or the procedure\'s contact.' } },
            { h: 'Planning a repair around the driver' },
            { ul: ['Ask when the driver must stop to rest, and when they can drive again', 'If the repair finishes after the driver runs out of hours, tell dispatch early so they can replan', 'Don\'t push a vendor to rush just so a driver can "beat the clock"', 'Let a resting driver sleep; message instead of calling'] },
            `**Go deeper:** hours and welfare at night are in [The Driver at Night: Hours and Welfare](#/lesson/afterhours/m4/l2); the compliance view in [Hours of Service: The Compliance View](#/lesson/safety/m3/l1).`
          ],
          example: { title: 'Fixed truck, tired driver', text: 'A fuel pump was replaced at 04:10 after a six-hour wait. The driver said he could go but sounded slow and confused about the route. The coordinator asked how he felt; he admitted he was exhausted. She told him to rest, informed dispatch that the load would be late, and noted the conversation. Safety later confirmed: stopping was the right call.' },
          practical: { title: 'Who answers this?', blocks: [
            { exercise: { type: 'classify', prompt: 'Who should answer each driver question?', categories: ['I can answer', 'Pass to safety or dispatch'], items: [
              { text: '"When will the mechanic get here?"', answer: 'I can answer', why: 'You manage the vendor and the ETA.' },
              { text: '"Can I log this wait as off duty?"', answer: 'Pass to safety or dispatch', why: 'Log questions go to safety.' },
              { text: '"Will my delivery be moved?"', answer: 'Pass to safety or dispatch', why: 'Delivery plans belong to dispatch.' },
              { text: '"Is it OK if I rest while I wait?"', answer: 'I can answer', why: 'Encourage rest; you\'ll message with updates.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'The truck is fixed but the driver says he is exhausted. What happens?', o: ['He rests; dispatch is told it will be late', 'He drives slowly to the delivery first', 'He drives, since the truck is now fixed', 'He waits for the safety team to call him back'], a: 0, e: 'Fatigue stops driving, whatever the truck\'s state (392.3).' },
            { t: 'scenario', q: 'A driver asks how to log the time waiting for a repair. Who answers?', o: ['Safety, or the procedure\'s contact', 'You, from what seems fair to the driver', 'The road service mechanic on site', 'The customer waiting for the load'], a: 0, e: 'Log questions go to safety.' },
            { t: 'wwyd', q: 'A driver on the phone sounds confused and slurs his words. You:', o: ['Treat it as medical: 911, then safety', 'Ask him to rest for an hour first', 'Tell dispatch the load will be late', 'Ask him to call back when he is better'], a: 0, e: 'Confusion and slurred speech can be a medical emergency.' }
          ],
          takeaways: ['A fixed truck doesn\'t make a fit driver.', 'Hours and log questions go to safety; delivery plans to dispatch.', 'Medical signs: 911 first.'],
          tips: ['Ask "how are you doing?" on long waits; tired drivers rarely volunteer it.'],
          mistakes: ['Rushing a vendor so a tired driver can "beat the clock".']
        },
        {
          id: 'l2', title: 'Pressure From Both Sides', minutes: 12,
          objectives: ['Recognize pressure to drive with a safety problem', 'Stay neutral and record what was said', 'Escalate pressure to the right person'],
          body: [
            `At night you sit between people who want things fast. A driver may want to keep driving with a defect to get home. A dispatcher may want a load moving. Neither can overrule safety. Only the people your procedure names can decide that an unsafe truck may move.`,
            { compare: {
              yes: { title: 'What you say', items: ['"I can\'t clear that; I\'m getting the team leader now."', '"Let\'s keep the truck parked until someone decides."', '"I\'m writing down what was agreed and when."'] },
              no: { title: 'What you avoid', items: ['"Go ahead, I won\'t tell anyone."', '"Just get it to the customer and we\'ll fix it after."', 'Taking sides in an argument between driver and dispatch'] }
            } },
            `Threatening a driver with loss of work or pay to make them break safety rules is **coercion**, and it is prohibited (49 CFR 390.6). If you hear it, you don't argue; you record it and tell safety.`,
            { callout: { kind: 'info', title: 'Pressure goes up, not sideways', text: 'Your job is not to win the argument. It is to make sure the person who is allowed to decide hears the facts, quickly, and that the conversation is recorded.' } },
            `**Go deeper:** speaking up is covered in [Your Part: Decide, Escalate, Speak Up](#/lesson/safety/m5/l2).`
          ],
          example: { title: 'Both sides, one note', text: 'At 02:20 a dispatcher messaged: "Tell 214 to keep rolling, the air leak can wait until delivery." The driver had reported pressure dropping. The coordinator replied that the truck would stay parked until the maintenance team leader decided, called the team leader, and copied the message into the case. The team leader sent road service; the leak was a split air line.' },
          practical: { title: 'Your reply', blocks: [
            { exercise: { type: 'choose', prompt: 'A dispatcher writes: "Just tell him to drive it, the brake light can wait." Your reply:', options: [
              { text: 'He stays parked until the team leader decides; I\'m calling now', correct: true, why: 'Neutral, safe, escalated.' },
              { text: 'OK, I\'ll tell him to drive it carefully and slowly to delivery', correct: false, why: 'Lights are a safety family; dispatch can\'t clear it.' },
              { text: 'That\'s your call to make, so tell him yourself', correct: false, why: 'Avoiding it leaves an unsafe truck moving.' },
              { text: 'No, that\'s coercion and I\'m reporting you right now', correct: false, why: 'Stay neutral; escalate the facts and record them.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'Who can overrule a safety decision about an unsafe truck?', o: ['The people your procedure names', 'The dispatcher who owns the load', 'The driver who knows the truck best', 'The customer waiting for the freight'], a: 0, e: 'Decisions follow the procedure, not pressure.' },
            { t: 'scenario', q: 'A manager tells a driver he\'ll lose his truck unless he drives past his hours. What is that?', o: ['Coercion, which the rules prohibit', 'A normal part of a busy night shift', 'A dispatch decision about the load', 'A matter just for the driver to judge'], a: 0, e: '390.6 prohibits coercion.' },
            { t: 'wwyd', q: 'A driver and a dispatcher are arguing on a call about a defect. You:', o: ['Stay neutral, keep it parked, escalate', 'Side with the driver, who can see the truck', 'Side with dispatch, who owns the load', 'End the call and wait for them to agree'], a: 0, e: 'The person allowed to decide gets the facts.' }
          ],
          takeaways: ['Nobody\'s urgency overrules safety.', 'Stay neutral; escalate; record.', 'Coercion is prohibited; report it to safety.'],
          tips: ['Copy pressure messages into the case word for word, with the time.'],
          mistakes: ['Passing on an unsafe instruction because someone senior sent it.']
        }
      ]
    },
    /* ---------------- M3 ---------------- */
    {
      id: 'm3', title: 'Damage, Crashes and the Morning', summary: 'When damage becomes a safety case, and what each team needs.',
      lessons: [
        {
          id: 'l1', title: '"Just a Scratch": When Damage Is a Safety Case', minutes: 13,
          objectives: ['Ask the facts that decide whether a crash is serious', 'Explain why the clock matters for safety', 'Pass facts to safety without deciding for them'],
          body: [
            `Drivers often call damage "minor". Whether it really is minor isn't your decision, but **your questions give safety the facts** they need, and some of safety's decisions have time limits that start at the crash.`,
            { h: 'The questions that matter' },
            { table: { head: ['Ask', 'Why safety needs it'], rows: [
              ['Was anyone hurt, even slightly? Did anyone go to hospital?', 'Injuries treated away from the scene can make it a recordable crash (390.5)'],
              ['Was any vehicle towed away because it couldn\'t be driven?', 'A tow for disabling damage can also make it recordable'],
              ['Were the police called? Report number? Was anyone given a ticket (citation)?', 'A citation to our driver can require post-accident drug and alcohol tests'],
              ['What time did it happen, exactly?', 'Alcohol tests stop at 8 hours and drug tests at 32 hours after the crash (382.303)'],
              ['Photos of all vehicles, the scene and any damage?', 'Evidence for safety, insurance and repairs']
            ] } },
            { callout: { kind: 'warning', title: 'You gather; safety decides', text: 'Don\'t tell a driver "this doesn\'t count" or "no test needed". Collect the answers and pass them to safety on-call at once. A crash that looks small at 01:00 can be recordable by the time someone checks.' } },
            `**Go deeper:** the first hour of a crash call is in [The First Hour After a Crash](#/lesson/afhadvanced/m2/l1); testing decisions in [Post-Accident Testing Decisions](#/lesson/safadvanced/m1/l1).`
          ],
          example: { title: 'The small dent', text: 'At 00:40 a driver said he had "tapped" a car at a light, small dent, all fine. The coordinator asked her questions: the other driver had gone to the emergency room to be checked, and police had given our driver a ticket for following too closely. She called safety on-call at 00:48 with the time of the crash. Safety arranged post-accident tests well inside the limits.' },
          practical: { title: 'Which facts go to safety now?', blocks: [
            { exercise: { type: 'classify', prompt: 'A driver reports a low-speed crash. Which facts must reach safety tonight?', categories: ['Safety needs it tonight', 'Can wait for the report'], items: [
              { text: 'The other driver went to hospital to be checked', answer: 'Safety needs it tonight', why: 'Possible recordable crash.' },
              { text: 'Our driver got a ticket from the police', answer: 'Safety needs it tonight', why: 'May require post-accident testing within time limits.' },
              { text: 'The exact time of the crash', answer: 'Safety needs it tonight', why: 'Testing time limits run from it.' },
              { text: 'The paint color code for the bumper repair', answer: 'Can wait for the report', why: 'A repair detail for later.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'Why does the exact time of a crash matter to safety?', o: ['Testing time limits start from it', 'It decides who pays for the repair', 'It sets the time of the morning handover', 'It decides which vendor is called'], a: 0, e: 'Alcohol: 8 hours; drugs: 32 hours (382.303).' },
            { t: 'scenario', q: 'Which fact can make a crash recordable?', o: ['A vehicle towed because it can\'t be driven', 'The driver\'s total years of driving experience', 'The weather at the time of the crash', 'The time of the next delivery'], a: 0, e: 'Disabling damage needing a tow is one of the criteria (390.5).' },
            { t: 'wwyd', q: 'A driver says "it\'s just a scratch, no need to tell safety". You:', o: ['Ask the questions; pass the facts to safety', 'Agree, and just note it for the morning handover', 'Tell him it doesn\'t count as a crash', 'Wait for photos before deciding anything'], a: 0, e: 'You gather facts; safety decides.' }
          ],
          takeaways: ['Ask: hurt, hospital, tow, police, citation, exact time, photos.', 'Testing time limits start at the crash.', 'You gather; safety decides.'],
          tips: ['Use the same five questions on every damage call so nothing is missed.'],
          mistakes: ['Telling a driver a crash "doesn\'t count".']
        },
        {
          id: 'l2', title: 'One Incident, Three Readers', minutes: 12,
          objectives: ['Write a case note that serves maintenance, safety and dispatch', 'Separate facts from opinions', 'Flag what each team must do first'],
          body: [
            `One incident at night is read by three teams in the morning, each looking for different things. A note built in sections saves everyone a phone call.`,
            { table: { head: ['Reader', 'Looks for'], rows: [
              ['**Safety**', 'Time, place, people hurt, police report and citation, photos, driver\'s account, who was told and when'],
              ['**Maintenance**', 'Unit numbers, damage, can it be driven, where it is, repairs ordered, vendor and cost'],
              ['**Dispatch**', 'Load status, delivery impact, driver\'s hours and plan']
            ] } },
            { msg: { kind: 'good', title: 'Sectioned note', text: 'WHAT: T-214 struck a parked car backing at customer dock, 00:40 CT, Dallas TX. SAFETY: No injuries. Police not called (private lot). Photos saved (6). Driver statement taken 00:55. Safety on-call told 00:50. MAINTENANCE: Rear bumper bent, lights working, driver checked; safe to drive per team leader 01:05. Body shop quote needed. DISPATCH: Loaded, delivered 00:30 before incident. Driver 52 on rest 01:15-11:15.' } },
            { callout: { kind: 'tip', title: 'Facts, not opinions', text: 'Write "driver says he was looking in the left mirror", not "driver wasn\'t paying attention". Opinions in a case note can be quoted back later.' } },
            `**Go deeper:** case notes in general are taught in [Case Notes That Stand on Their Own](#/lesson/afterhours/m5/l1).`
          ],
          example: { title: 'The note that saved three calls', text: 'Before sectioned notes, every crash at night meant safety, maintenance and dispatch each phoned the night coordinator at home the next morning with their own questions. After the team adopted WHAT / SAFETY / MAINTENANCE / DISPATCH sections, morning calls about night incidents nearly stopped.' },
          practical: { title: 'Fact or opinion?', blocks: [
            { exercise: { type: 'classify', prompt: 'Is each line a fact or an opinion?', categories: ['Fact', 'Opinion'], items: [
              { text: 'Driver says he checked the left mirror before backing', answer: 'Fact', why: 'It reports what the driver said.' },
              { text: 'Driver was careless', answer: 'Opinion', why: 'A judgment; leave it out.' },
              { text: 'Safety on-call told at 00:50', answer: 'Fact', why: 'A time and an action.' },
              { text: 'The other car was parked badly anyway', answer: 'Opinion', why: 'A judgment, not an observation.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'Which team looks first for the police report number and citation?', o: ['Safety', 'Maintenance', 'Dispatch', 'Billing'], a: 0, e: 'Safety needs them for recordability and testing.' },
            { t: 'scenario', q: 'Why write "driver says…" instead of your own view?', o: ['Opinions in notes can be quoted back later', 'It makes the case note shorter and quicker to read', 'Drivers prefer to be quoted in notes', 'Opinions belong in the next handover'], a: 0, e: 'Notes can end up in claims or reviews.' },
            { t: 'wwyd', q: 'Maintenance and safety both need details from your crash note. You:', o: ['Write one note in sections for each team', 'Send each team a different version of events', 'Send safety the note and maintenance a call', 'Leave the details for the morning call'], a: 0, e: 'One sectioned note, one version of the facts.' }
          ],
          takeaways: ['One incident, three readers: safety, maintenance, dispatch.', 'Use sections; record who was told and when.', 'Facts, not opinions.'],
          tips: ['Keep a sectioned note template in your notes app.'],
          mistakes: ['Writing your own view of who was at fault.']
        }
      ]
    },
    /* ---------------- M4 ---------------- */
    {
      id: 'm4', title: 'Inspections at Night', summary: 'Supporting a driver through a roadside inspection.',
      lessons: [
        {
          id: 'l1', title: 'The Driver Calls From an Inspection', minutes: 13,
          objectives: ['Know the three common outcomes of an inspection', 'Respond to each outcome correctly', 'Get the report to safety'],
          body: [
            `Inspections happen day and night, at weigh stations (scales) and on the roadside. A driver often calls you from one. There are three common outcomes.`,
            { table: { head: ['Outcome', 'What it means', 'What you do'], rows: [
              ['**Clean**', 'No violations found', 'Record it; get a photo of the report for safety (clean inspections help the company\'s record)'],
              ['**Violations, not out of service**', 'Problems written up, but the truck and driver may go on', 'Record; photo of the report to safety; book repairs for any defects'],
              ['**Out of service (OOS)**', 'The truck or driver may not move until the problem is fixed', 'Safety on-call now; maintenance arranges repair; dispatch replans']
            ] } },
            { h: 'Helping the driver' },
            { ul: ['Let the driver be polite and cooperative; don\'t coach them to argue with the inspector', 'Ask for a clear photo of every page of the report', 'If the truck is OOS, it doesn\'t move, not even to a nearby shop, unless the inspector or rules allow it', 'If the driver is OOS (for example for hours), safety and dispatch plan what happens next'] },
            { callout: { kind: 'info', title: 'Wrong report?', text: 'If the driver thinks the report is wrong, note why and pass it to safety. Safety can challenge real errors later through FMCSA\'s DataQs system. Arguing at the roadside doesn\'t help.' } },
            `**Go deeper:** [Roadside Inspections and Out-of-Service Orders](#/lesson/safety/m4/l2) and [Maintenance Records and Roadside Inspections](#/lesson/beginner/m9/l2).`
          ],
          example: { title: 'Three inspections in one night', text: 'At 21:10 T-118 passed a scale inspection clean: photo to safety. At 23:30 T-309 got a warning for a marker light: photo to safety, bulb booked for morning. At 02:15 T-214 was put out of service for a brake adjustment: safety on-call called, road service booked to the scale, dispatch told. Each case had a photo of the report attached.' },
          practical: { title: 'Match the response', blocks: [
            { exercise: { type: 'classify', prompt: 'For each inspection result, what is the first thing you do?', categories: ['Record and send the report to safety', 'Call safety on-call now'], items: [
              { text: 'Clean inspection, no violations', answer: 'Record and send the report to safety', why: 'Clean inspections are good news to record.' },
              { text: 'Truck put out of service for brakes', answer: 'Call safety on-call now', why: 'OOS needs action and reporting now.' },
              { text: 'Warning for a dirty license plate', answer: 'Record and send the report to safety', why: 'A violation, not OOS.' },
              { text: 'Driver put out of service for hours', answer: 'Call safety on-call now', why: 'The driver can\'t drive; safety and dispatch plan.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'A truck is put out of service at a scale. The nearest shop is 3 miles away. What happens?', o: ['It stays until fixed, unless rules allow a move', 'The driver drives it slowly to the shop', 'It moves once the inspector has left the scale area', 'It moves once dispatch approves it'], a: 0, e: 'An out-of-service vehicle can\'t move until the condition is fixed, unless the rules allow a specific move (for example, towing it, or an inspector authorizing it). Driving 3 miles, or leaving once the inspector has gone, is a serious violation. Dispatch can\'t override it.' },
            { t: 'scenario', q: 'Why send safety a photo of a clean inspection?', o: ['Clean inspections help the company record', 'Safety must approve each clean result', 'It replaces the truck\'s annual inspection', 'Drivers are paid a bonus for each one'], a: 0, e: 'Clean inspections count in the company\'s favor.' },
            { t: 'wwyd', q: 'The driver thinks the inspector made a mistake. You:', o: ['Note why and pass it to safety', 'Coach him to argue with the inspector', 'Tell him to drive off once it\'s done', 'Tell him the report can\'t be changed'], a: 0, e: 'Safety can challenge real errors later through DataQs.' }
          ],
          takeaways: ['Clean, violations, or out of service: three different responses.', 'Get a photo of every page for safety.', 'OOS: safety now; the truck doesn\'t move.', 'Disputes go to safety, not the roadside.'],
          tips: ['Ask the driver to read the report\'s "out of service" box aloud if the photo is unclear.'],
          mistakes: ['Telling a driver to move an OOS truck "just to the shop".']
        }
      ]
    },
    /* ---------------- M5 ---------------- */
    {
      id: 'm5', title: 'Running the Whole Night', summary: 'Ranking a mixed queue and reviewing your own cases.',
      lessons: [
        {
          id: 'l1', title: 'Ranking a Mixed Queue', minutes: 12,
          objectives: ['Rank cases from different departments', 'Spot hidden deadlines', 'Explain your order to a team leader'],
          body: [
            `On a busy night, calls from maintenance, safety and dispatch arrive together. Rank them in this order, then by cost and delivery.`,
            { ol: ['**Danger to people** (injury, fire, a truck in a lane, a medical problem)', '**Legal clocks** that run out (post-accident testing windows, an OOS truck blocking a scale)', '**Unsafe trucks** that someone may try to drive', '**Loads at risk** (reefer temperature, delivery appointments)', '**Cost and comfort** (repairs that can wait, quotes, paperwork)'] },
            { table: { head: ['Case', 'Rank', 'Why'], rows: [
              ['Crash 30 min ago, other driver to hospital', '1-2', 'Possible injury and a testing clock'],
              ['Air leak, driver wants to keep going', '3', 'Unsafe truck'],
              ['Reefer 6°F above set point, loaded', '4', 'Load at risk'],
              ['Quote for a mirror repair', '5', 'Can wait']
            ] } },
            { callout: { kind: 'tip', title: 'Say your order out loud', text: 'When you call a team leader with several cases, start with your ranking: "Three things, in this order…". It shows your reasoning and lets them change it quickly.' } },
            `**Go deeper:** handling several incidents at once is in [Several Incidents at Once](#/lesson/afhadvanced/m1/l1).`
          ],
          example: { title: 'Four calls in ten minutes', text: 'At 03:00: a reefer alarm, a mirror quote, a driver reporting a brake air leak and wanting to continue, and a crash with a possible injury. The coordinator handled the crash first (safety on-call, time recorded), then told the brake driver to stay parked and called the maintenance team leader with both cases in one call, then the reefer, then the quote.' },
          practical: { title: 'Rank the queue', blocks: [
            { exercise: { type: 'order', prompt: 'Put these cases in order, first to last.', items: ['Driver reports chest pain', 'Crash 20 minutes ago, other car towed', 'Tire bulge, driver wants to keep driving', 'Reefer 5°F above set point, loaded', 'Shop quote for a cab heater'] } }
          ] },
          check: [
            { t: 'scenario', q: 'Which case comes first?', o: ['A driver with chest pain', 'A crash with a towed car', 'A reefer above set point', 'An air leak on a parked truck'], a: 0, e: 'Danger to people first.' },
            { t: 'scenario', q: 'Why does a crash rank above a reefer alarm?', o: ['Testing time limits are running', 'Crashes usually cost more money', 'The reefer can be fixed in the morning', 'Safety calls are shorter to make'], a: 0, e: 'Legal clocks come before loads at risk.' },
            { t: 'wwyd', q: 'You have three cases for the same team leader. You:', o: ['Call once: your ranking, then the details', 'Call three times, one case each time', 'Send three messages and wait for the replies', 'Pick the easiest case and start with that'], a: 0, e: 'One call with your ranking saves time and shows reasoning.' }
          ],
          takeaways: ['Danger, legal clocks, unsafe trucks, loads, then cost.', 'Hidden deadlines: testing windows and OOS.', 'Give your ranking first when escalating.'],
          tips: ['Keep the five-step ranking next to your shift list.'],
          mistakes: ['Working cases in the order the phone rang.']
        },
        {
          id: 'l2', title: 'Reviewing Your Own Cases', minutes: 11,
          objectives: ['Review your cases against a simple checklist', 'Spot gaps in your procedure', 'Suggest improvements the right way'],
          body: [
            `The best night coordinators review a few of their own cases each week. It takes ten minutes and catches habits before they become problems.`,
            { table: { head: ['Check', 'Question'], rows: [
              ['Danger', 'Did I check safety first on every call?'],
              ['Facts', 'Could someone act on my note without calling me?'],
              ['Owners', 'Did each decision go to the person allowed to make it?'],
              ['Clocks', 'Did I spot every time limit (tests, OOS, ETAs, promises)?'],
              ['Loop', 'Was every repair proven and every case closed or handed over?']
            ] } },
            { h: 'When the procedure has a gap' },
            `Sometimes the procedure doesn't cover a case, or makes a case harder. Don't invent a new rule on a live call. Handle the case safely, escalate, and afterwards write a short suggestion for your team leader: what happened, what the gap was, what might help.`,
            { callout: { kind: 'info', title: 'Learning, not blame', text: 'A case review looks for what to do better next time. Share what you find, including your own mistakes: that is how the procedure improves for everyone.' } },
            `**Go deeper:** quality on the night desk at team level is in the After-Hours Expert level.`
          ],
          example: { title: 'A gap found', text: 'Reviewing her week, a coordinator saw that two damage calls had no exact crash time. Her procedure\'s damage questions didn\'t ask for it. She sent her team leader a three-line note; the question was added to the procedure the next week.' },
          practical: { title: 'What would you change?', blocks: [
            { exercise: { type: 'choose', prompt: 'Reviewing a case, you see you sent a tow without checking if the truck could be fixed on the spot. The tow was approved. What do you do?', options: [
              { text: 'Note it and ask "can it be fixed here?" before every tow', correct: true, why: 'Turn the finding into a habit.' },
              { text: 'Nothing; the tow was approved, so it was fine', correct: false, why: 'Approved isn\'t the same as the best option.' },
              { text: 'Ask the team leader to stop approving tows', correct: false, why: 'The gap was in your questions, not the approval.' },
              { text: 'Remove the tow from the case so it isn\'t reviewed', correct: false, why: 'Records stay as they happened.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'What is the purpose of reviewing your own cases?', o: ['Finding habits to fix before they cause problems', 'Proving you worked hard during the shift', 'Finding the mistakes made by the drivers you helped', 'Deleting notes that are no longer needed'], a: 0, e: 'Review is for learning.' },
            { t: 'scenario', q: 'The procedure doesn\'t cover a case on a live call. What do you do?', o: ['Handle it safely, escalate, suggest a fix later', 'Write a new rule for the case yourself', 'Hand the case over to the next shift to handle', 'Use the procedure from a past job you had'], a: 0, e: 'Safe now, improve afterwards.' },
            { t: 'wwyd', q: 'Your review finds a mistake you made last week. You:', o: ['Tell your team leader and fix the habit', 'Keep it to yourself unless someone asks', 'Change the old case note so it looks correct', 'Wait to see whether anyone notices it'], a: 0, e: 'Sharing improves the procedure; records stay unchanged.' }
          ],
          takeaways: ['Review a few cases each week: danger, facts, owners, clocks, loop.', 'Don\'t invent rules on live calls; suggest fixes afterwards.', 'Share mistakes; never edit old records to hide them.'],
          tips: ['Pick one case from your busiest night each week to review.'],
          mistakes: ['Editing an old case note instead of adding a correction.']
        }
      ]
    }
  ],
  final: { id: 'msahadvanced-final', kind: 'exam', title: 'Advanced Final: A Night Across Departments', minutes: 20 }
};
TRACKS.push(MSAH_ADV);
