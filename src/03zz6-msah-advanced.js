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
     396.9 (out-of-service; certify the repairs on the report within 15 days of
     the inspection, return it if the state asks, keep a copy 12 months).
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
          id: 'l1', title: 'Can It Be Driven? Defects That Stop a Truck', minutes: 20,
          objectives: ['Separate comfort defects from safety defects, and spot the grey areas', 'Explain why a safety defect is also a legal problem for the company', 'Ask the questions that turn a vague report into a clear defect', 'Escalate a "can it move?" decision with the facts ready, and hold the line under pressure'],
          body: [
            `In maintenance terms a defect is "something broken". In safety terms the question is sharper: **is the truck safe and legal to drive like this?** The rules forbid operating a truck in a condition likely to cause a crash or a breakdown (49 CFR 396.7), and require defects that affect safety to be repaired, and the repair certified, before the truck is driven again after a driver reports them on the DVIR (396.11). A truck driven with a known safety defect is a crash risk and a violation for the company, not only for the driver.`,
            { h: 'The safety families' },
            `You don't need to know every rule. You need to recognise the **families** that are almost always safety. If a defect falls in one of these, it needs a decision before the truck moves.`,
            { tiles: [
              { icon: 'gauge', title: 'Brakes and air', text: 'Air leaks, low-air warnings, soft or pulling brakes, brake lights' },
              { icon: 'truck', title: 'Tires and wheels', text: 'Bulges, cuts to the cord, flats, loose or missing lug nuts, very hot hubs' },
              { icon: 'route', title: 'Steering', text: 'Shaking, pulling, play in the wheel, a steer tire problem' },
              { icon: 'bulb', title: 'Lights and reflectors', text: 'Headlights, brake, turn and marker lights, especially at night' },
              { icon: 'layers', title: 'Coupling', text: '[[Fifth wheel]], [[Kingpin|kingpin]], safety chains, air lines (joined by couplers called [[Glad hands|glad hands]]) and electric lines to the trailer' },
              { icon: 'alert', title: 'Leaks and fire', text: 'Fuel, oil or coolant on the ground; smoke; burning smells' }
            ] },
            { h: 'Comfort, safety, or "it depends"' },
            `Most defects are clearly one or the other. The ones that cause trouble are in between. Open each one.`,
            { accordion: [
              { title: 'Air conditioning not working', text: '**Usually comfort.** The truck is safe to drive. **But:** in extreme heat, a driver without cooling can become ill. Ask how the driver is, and check your procedure.' },
              { title: 'One headlight out at night', text: '**Safety.** Lighting is required; the truck is hard to see and the driver can\'t see well. It doesn\'t drive in the dark until fixed, or until a team leader approves a short, careful move to a repair, if your procedure allows it.' },
              { title: 'Air leak you can hear, brake pressure dropping', text: '**Safety.** Brakes may fail. The truck stays parked; road service comes to it.' },
              { title: 'Tire with a bulge in the sidewall', text: '**Safety.** It may blow out at any moment. On a steer tire it can pull the truck off the road.' },
              { title: 'Cracked mirror, still usable', text: '**Usually comfort, check your procedure.** It depends how much view is lost. Ask the driver to describe it and send a photo.' },
              { title: 'Driver\'s seat won\'t adjust', text: '**Comfort, unless** the driver can\'t reach the pedals safely or see properly. Ask the driver.' },
              { title: 'Wipers not working', text: '**Depends on the weather.** On a dry night, it can wait for a planned repair. In rain or snow, the driver can\'t see: it is a safety defect.' },
              { title: 'Amber engine lamp, truck driving normally', text: '**Usually allowed to run to a planned repair**, per procedure. If power drops, the lamp turns red, or other warnings join it, it becomes a stop.' }
            ] },
            { callout: { kind: 'warning', title: 'Never say "it should be fine"', text: 'If you can\'t tell whether a defect is safe to drive with, the answer is: the truck stays parked safely while you escalate. A guess that turns out wrong becomes a crash and a violation, and your name is in the case note.' } },
            { h: 'Turning a vague report into a defect' },
            `Drivers often describe a feeling, not a defect: "something feels off", "it's pulling a bit". Your questions turn the feeling into something a team leader or tech can decide on.`,
            { dialog: [['Driver', 'It\'s kinda pulling to the right. It\'s probably nothing, I just want to get to the yard.'], ['You', 'Where are you parked right now?'], ['Driver', 'Truck stop, exit 104.'], ['You', 'Good. When does it pull: all the time, or only when you brake?'], ['Driver', 'When I brake. Hard, actually. And there\'s a smell, kind of hot.'], ['You', 'Can you look at the front wheels without touching them? Any smoke, or one hotter than the other?'], ['Driver', 'Right front, there\'s like a haze off it. OK, that\'s not nothing.'], ['note', 'Pulling under braking plus heat at one wheel: a brake problem. The truck stays at the truck stop; the coordinator calls road service and the maintenance on-call with the facts.']] },
            { h: 'Escalating "can it move?"' },
            `When you call the on-call manager about whether a truck can move, give them what they need to decide: **the defect in the driver's words, what the driver sees, where the truck is parked, what the move would be (how far, at what speed, on what roads), and the load and deadline.** Then let them decide.`,
            { compare: {
              yes: { title: 'Ready to decide', items: ['"T-2418, steer tire bulge on the driver side, size of a fist, at a truck stop exit 104. Nearest tire shop is 6 miles on the interstate. Loaded, hot load due 07:00. Road service can come in 90 minutes for $480. I\'m keeping it parked until you decide."'] },
              no: { title: 'Hard to decide', items: ['"Driver says the tire looks a bit weird. Can they drive to the shop?"'] }
            } },
            { h: 'When someone pushes' },
            `A hot load, a driver who wants to get home, a dispatcher with a customer waiting: someone will often push you to say yes. You don't argue and you don't give in. You keep the truck parked and pass the decision to the person allowed to make it, with the facts.`,
            { callout: { kind: 'info', title: 'A short move is still a move', text: '"It\'s only 6 miles to the shop" is the most common push. Six miles on a bulged steer tire can still end in a blowout on the interstate. Whether a short move is allowed is the on-call manager\'s decision under your procedure, not the driver\'s and not yours. **Why a move is ever allowed:** 49 CFR 396.7(b) lets a truck that becomes unsafe on the road go on **only to the nearest place where it can be safely repaired, and only if that is less dangerous to the public than leaving it where it is**. A truck put out of service by an inspector is different: it may not be driven at all until fixed.' } },
            { h: 'Practise with sound' },
            `In the Call Desk, take [a bulge on the steer tire with a hot load](#/calldesk/tire-steer): the driver wants to "just get to the shop". Then [a leak the driver has reported three days running](#/calldesk/maint-dvir). For text practice: [Can I go with this defect?](#/scenarios/msah-dvir-go) and [the tire tread scenario](#/scenarios/msah-tire-tread).`,
            `**Go deeper:** the maintenance view of stop decisions is in [Breakdowns, Safety-Critical Issues and Stop Decisions](#/lesson/beginner/m5/l1); the safety view of DVIRs in [DVIRs and the Annual Inspection](#/lesson/safety/m4/l1).`
          ],
          example: { title: 'The light that mattered', text: 'At 21:30 a driver reports the right headlight is out and asks to make the 02:00 delivery, 200 miles away. The night coordinator knows lights are in the safety family: driving at night with a headlight out is unsafe and can be written up at an inspection. The coordinator keeps the truck parked, finds a truck stop with a shop 4 miles ahead that can replace the bulb, and gets the team leader to approve the short move at reduced speed with hazards on, as the procedure allows. The bulb is changed by 22:15 and dispatch moves the delivery by 30 minutes.' },
          practical: { title: 'Decide what stops', blocks: [
            { h: '1. Comfort or safety?' },
            { exercise: { type: 'classify', prompt: 'For each defect, decide: can the truck carry on (comfort), or is it a safety defect that needs a decision before driving?', categories: ['Comfort: can carry on', 'Safety: decide before driving'], items: [
              { text: 'Radio doesn\'t work', answer: 'Comfort: can carry on', why: 'No effect on safe driving.' },
              { text: 'Trailer brake lights out', answer: 'Safety: decide before driving', why: 'Lighting family; drivers behind can\'t see the truck braking.' },
              { text: 'Steering wheel shakes badly above 50 mph', answer: 'Safety: decide before driving', why: 'Steering and wheels family.' },
              { text: 'Cab heater blows only warm, not hot, on a mild night', answer: 'Comfort: can carry on', why: 'Comfort, unless the cold puts the driver at risk.' },
              { text: 'Wipers dead, and it is snowing', answer: 'Safety: decide before driving', why: 'In snow the driver can\'t see. Weather turns it into a safety defect.' },
              { text: 'Glad-hand seal leaking air between tractor and trailer', answer: 'Safety: decide before driving', why: 'Coupling and air: the trailer\'s brakes depend on it.' },
              { text: 'Bunk curtain torn', answer: 'Comfort: can carry on', why: 'No effect on driving.' },
              { text: 'Two lug nuts missing on a trailer wheel', answer: 'Safety: decide before driving', why: 'Wheels family: a wheel can come off.' }
            ] } },
            { h: '2. Ask the right questions' },
            { exercise: { type: 'multi', prompt: 'A driver says "the truck feels off when I brake". Which questions help turn this into a clear defect? Select all that apply.', options: [
              { text: 'Where are you parked right now, and is it safe?', correct: true, why: 'Always first: is the truck already somewhere safe?' },
              { text: 'Does it pull to one side, and only when braking?', correct: true, why: 'Pull under braking points to a brake problem on one side.' },
              { text: 'Any warning lights or low-air warnings?', correct: true, why: 'A low-air warning makes it an air brake problem.' },
              { text: 'Can you smell anything hot, or see smoke at a wheel?', correct: true, why: 'Heat at one wheel points to a dragging brake or bearing.' },
              { text: 'Do you think you can make it to the yard?', correct: false, why: 'This asks the driver to decide. The question is what the defect is.' },
              { text: 'Which shop do you want to use?', correct: false, why: 'Shop choice comes after you know what the defect is.' }
            ] } },
            { h: '3. The escalation call' },
            { exercise: { type: 'choose', prompt: 'You are calling the on-call manager about a trailer with two missing lug nuts, parked at a rest area. Which opening is best?', options: [
              { text: '"TR-7731, two lug nuts missing on the right rear trailer wheel, parked at the I-70 EB rest area mile 131. Loaded, due 06:00. Road service $280, ETA 45 minutes. Keeping it parked until you decide."', correct: true, why: 'Defect, where, load, the option and its cost, and that the truck is held.' },
              { text: '"Driver says a couple of nuts are loose on a wheel. Can they go slow to the yard?"', correct: false, why: 'Vague, no unit, no place, and it asks for a move before anyone knows the facts.' },
              { text: '"I\'ve sent road service for the lug nuts, just letting you know."', correct: false, why: '$280 may be within your limit, but you called about whether it can move: say that, with the facts.' },
              { text: '"Lug nuts are probably fine for a short trip, right?"', correct: false, why: '"Probably fine" is a guess. A wheel can come off.' }
            ] } },
            { h: '4. Hold the line' },
            { exercise: { type: 'order', prompt: 'A driver with a steer tire bulge insists on driving 6 miles to a shop. Put your steps in order.', items: ['Make sure the truck is parked somewhere safe', 'Get the facts: which tire, how big, photo if possible', 'Tell the driver the truck stays parked until the on-call manager decides', 'Call the on-call manager with the facts and the options', 'Pass the decision to the driver and record who decided, and when'] } }
          ] },
          check: [
            { t: 'scenario', q: 'Which defect family is almost always a safety question?', o: ['Brakes, tires, steering and lights', 'Radio, heater and seat comfort items', 'Paint, decals and body panels', 'Cab cleanliness and storage space'], a: 0, e: 'Brakes, tires, steering and lights decide whether the truck can be driven safely, so they are almost always safety questions. Comfort items, paint and body panels, and cab cleanliness can usually wait for the shop.' },
            { t: 'scenario', q: 'A driver wrote a brake defect on the DVIR. What must happen before the truck is driven again?', o: ['It is repaired, if it affects safety', 'It is noted for the next planned service', 'The next driver decides whether to drive it', 'Dispatch approves the next trip as planned'], a: 0, e: 'Under 396.11, a defect that affects safe operation is repaired, and the repair certified, before the truck is driven again. Waiting for the next service, leaving it to the next driver or letting dispatch approve the trip all skip the repair.' },
            { t: 'wwyd', q: 'You can\'t tell whether a defect is safe to drive with. You:', o: ['Keep the truck parked safely and escalate', 'Let the driver judge, since they can see it best', 'Say it should be fine for a short trip', 'Tell the driver to go slowly to the next exit'], a: 0, e: 'When you aren\'t sure, the truck stays parked safely while someone qualified decides. The driver isn\'t the decision-maker on a defect, "should be fine" is a guess, and driving slowly is still driving it.' },
            { t: 'scenario', q: 'Wipers stop working on a dry night. Two hours later it starts snowing. What changes?', o: ['It becomes a safety defect: the driver can\'t see', 'Nothing, since wipers are a comfort item', 'The delivery time, which dispatch handles', 'The repair cost, which goes up at night'], a: 0, e: 'Some defects depend on conditions. Dead wipers can wait on a dry night, but in snow the driver can\'t see, which makes it a safety defect that needs a decision before driving on.' },
            { t: 'wwyd', q: 'A dispatcher says a truck with a bulged steer tire can "just do the 6 miles" to a shop. You:', o: ['Keep it parked and call the on-call manager', 'Agree, since 6 miles is a short trip', 'Tell the driver to decide for themselves', 'Ask the dispatcher to put it in writing'], a: 0, e: 'A short move is still a move, and a bulged steer tire can blow at any speed. Whether any move is allowed is the on-call manager\'s decision under your procedure, not the dispatcher\'s or the driver\'s. Getting it in writing doesn\'t make it safe.' }
          ],
          takeaways: ['Ask "safe and legal to drive?", not just "broken?".', 'Brakes, tires, steering, lights, coupling and leaks are safety families.', 'Some defects depend on conditions: wipers in snow, A/C in extreme heat.', 'Turn a feeling into a defect with questions; then escalate with the facts.', 'When unsure: parked safely, then escalate. A short move is still a move.'],
          tips: ['Ask the driver to describe what they see and send a photo before deciding anything.', 'Keep the six safety families on your call card.', 'End every "can it move?" escalation with "I\'m keeping it parked until you decide."'],
          mistakes: ['Treating a lighting defect as minor because the truck still runs.', 'Accepting "it\'s probably nothing" without asking a single question.', 'Letting "only a few miles" decide a move on a safety defect.']
        },
        {
          id: 'l2', title: 'After the Repair: Closing the Loop', minutes: 18,
          objectives: ['Collect proof of what was repaired before the vendor leaves', 'Make sure the repair is recorded against the DVIR and for safety', 'Know which repairs safety must hear about, and how fast', 'Spot a repeat repair and flag it'],
          body: [
            `A road repair at 03:00 isn't finished when the mechanic drives away. Three people will rely on it later: the **next driver** (is the truck safe?), **maintenance** (what was done, by whom, what did it cost, is it under warranty?) and **safety** (is the defect certified as repaired, and was it linked to an inspection or a crash?).`,
            { ig: 'process', icon: 'check-circle', title: 'Closing a road repair', items: [
              { icon: 'wrench', t: 'What was done', d: 'Parts, labor, the vendor\'s work order or invoice number' },
              { icon: 'file', t: 'Proof', d: 'Photo of the repair or invoice; vendor\'s name and time' },
              { icon: 'clipboard', t: 'DVIR', d: 'Repair recorded against the reported defect, per procedure' },
              { icon: 'shield', t: 'Safety link', d: 'Was it an out-of-service item or a crash? Tell safety' },
              { icon: 'clock', t: 'Hand over', d: 'Open items: paperwork, payment, follow-up inspection' }
            ] },
            { h: 'Before the vendor leaves' },
            `The moment the vendor drives away, getting proof becomes a phone chase. Get the minimum while they are still at the truck:`,
            { ul: [
              '**Invoice or work order number**, even if the full paperwork comes later.',
              '**What was replaced or repaired**, in the vendor\'s words: "replaced right rear outer trailer tire, 295/75R22.5", not "fixed tire".',
              '**A photo** of the repair, or of the old part, from the driver.',
              '**The time** the work finished.',
              '**Anything the vendor noticed** that wasn\'t fixed: "the next tire is worn too", "brake lining is close to the limit".'
            ] },
            { dialog: [['Vendor', 'All done, tire\'s on. I\'ll email the invoice tomorrow.'], ['You', 'Thanks. Can you give me the invoice number now, so I can close tonight?'], ['Vendor', 'Uh, sure, it\'s 88214.'], ['You', 'And anything else you noticed while you were there?'], ['Vendor', 'The inside tire on that axle is getting low on tread. Not urgent, but get it looked at this week.'], ['note', 'The coordinator writes the invoice number and the vendor\'s note in the case, asks the driver for a photo, and adds "inside tire, low tread: book this week" to the handover for maintenance.']] },
            { h: 'Who else needs to know?' },
            `Open each kind of repair to see who must hear about it.`,
            { accordion: [
              { title: 'A defect written on a DVIR', text: 'Recorded against that DVIR per procedure, so the repair (or "no repair needed") is certified before the truck is driven again (396.11). Safety audits DVIR records.' },
              { title: 'A defect from a roadside inspection, out of service', text: '**Tell safety tonight or first thing.** Within 15 days of the inspection, the company must sign the report to certify the repair was made, send it back if the state asks for it, and keep a copy for 12 months (396.9). Safety needs the invoice and the photo to do it.' },
              { title: 'Damage from a crash or an animal strike', text: '**Tell safety**: the repair is part of the crash file, and insurance may need the invoice and photos.' },
              { title: 'A repair that may be under warranty', text: '**Tell maintenance.** A road repair on a part fixed recently by a dealer can spoil a warranty claim if nobody links them.' },
              { title: 'A comfort item (heater, radio)', text: 'Recorded for maintenance. Safety doesn\'t normally need it.' }
            ] },
            { callout: { kind: 'warning', title: 'The 15-day clock', text: 'The 15 days count from the date of the inspection, not from the repair, so an out-of-service repair at 03:00 lands on a clock that is already running, and the day team will own the paperwork. If the night note doesn\'t say "OOS repair" and hold the invoice number, the day team may not know the clock is running until it has run out.' } },
            { h: 'Spot the repeat' },
            `Before closing, look at the truck's history. The same part failing twice in a month is a signal: a bad repair, a wrong part, a deeper problem, or a warranty claim. Flag it; don't just pay for it again.`,
            { msg: { kind: 'note', title: 'Case note, with the repeat flagged', text: '03:40 TR-610 R rear outer trailer tire replaced, Valley Tire inv. 88214, $385 (within limit). Photo saved. Vendor notes inside tire same axle low tread: book this week.\nREPEAT: same wheel position replaced 2026-11-28 (inv. 81077). Two failures in 12 days: maintenance to check alignment/axle. Not an OOS or crash repair.' } },
            { h: 'Practise with sound' },
            `In the Call Desk, [a dealer says the repair isn't covered](#/calldesk/maint-warranty): the history decides it. And in [the out-of-service call](#/calldesk/safety-oos) the repair starts a paperwork clock. For text practice, try [the tire update scenario](#/scenarios/msah-tire-update) and [the repeat warning light](#/scenarios/msah-cel-repeat).`,
            `**Go deeper:** maintenance records are in [Maintenance Records and Roadside Inspections](#/lesson/beginner/m9/l2); the 15-day sign-off in [Roadside Inspections and Out-of-Service Orders](#/lesson/safety/m4/l2).`
          ],
          example: { title: 'The repair nobody could prove', text: 'A mobile mechanic replaced a brake chamber at a weigh station after an out-of-service order. The night note said only "brakes fixed". Twelve days after the inspection, safety needed the invoice to certify the repair on the inspection report, with three days left on the 15-day clock. Nobody had the vendor\'s name. After that, the coordinator asked every vendor for the invoice number and a photo before they left, and wrote "OOS repair: tell safety" at the top of the case.' },
          practical: { title: 'Close it properly', blocks: [
            { h: '1. Ready to close?' },
            { exercise: { type: 'choose', prompt: 'A tire service has replaced a blown trailer tire at 03:40. Which note is ready to close the case?', options: [
              { text: 'TR-610 R rear outer tire replaced, Valley Tire inv. 88214, 03:40, photo saved', correct: true, why: 'What, where, who, proof, time.' },
              { text: 'Tire done, driver happy and back on the road now, all sorted', correct: false, why: 'No unit, no vendor, no proof.' },
              { text: 'Valley Tire came out to the truck and fixed it, invoice will follow', correct: false, why: 'Which tire, which unit, when?' },
              { text: 'TR-610 tire replaced by the vendor; see the driver for the details', correct: false, why: 'The case should hold the details, not the driver.' }
            ] } },
            { h: '2. Who must hear about it?' },
            { exercise: { type: 'classify', prompt: 'Which team must be told about each repair, beyond recording it?', categories: ['Safety', 'Maintenance', 'Record only'], items: [
              { text: 'Brake adjustment after an out-of-service order at a scale', answer: 'Safety', why: 'Safety must sign the inspection report within 15 days of the inspection to certify the repair, so they need the proof now.' },
              { text: 'Headlight replaced after a deer strike', answer: 'Safety', why: 'Part of the strike\'s crash file.' },
              { text: 'Coolant hose replaced; the same hose was replaced by a dealer last week', answer: 'Maintenance', why: 'A possible warranty claim and a repeat failure.' },
              { text: 'Cab radio fuse replaced', answer: 'Record only', why: 'A comfort repair with no link to safety or warranty.' },
              { text: 'Vendor says the brake linings are near their limit', answer: 'Maintenance', why: 'A repair to plan before it becomes a defect.' }
            ] } },
            { h: '3. Get the proof' },
            { exercise: { type: 'extract', sourceLabel: 'What the vendor said', source: 'Yeah, so we put a new brake chamber on the left rear drive axle, that\'s what the inspector wrote it up for. Work order\'s 5531-B. Finished about ten after four. Oh, and the slack adjuster on the other side was close, I adjusted it but you\'ll want the shop to look at it.', fields: [
              { label: 'Work order number', accept: ['5531-B', '5531b', '5531'] },
              { label: 'What was replaced', accept: ['brake chamber', 'chamber'] },
              { label: 'Time finished', accept: ['04:10', '4:10', '0410'] },
              { label: 'Follow-up for the shop', accept: ['slack adjuster', 'slack'] }
            ] } },
            { h: '4. Closed or not?' },
            { exercise: { type: 'multi', prompt: 'An OOS brake repair finished at 04:10. Which must be true before you close the case? Select all that apply.', options: [
              { text: 'The work order number and a photo are in the case', correct: true, why: 'Safety needs them to sign the inspection report.' },
              { text: 'Safety knows it was an OOS repair', correct: true, why: 'The 15-day sign-off on the inspection report is theirs to complete, and they can only do it if they know.' },
              { text: 'The vendor\'s full emailed invoice has arrived', correct: false, why: 'The invoice number is enough to close tonight; the paperwork can follow.' },
              { text: 'The vendor\'s follow-up note is in the handover for maintenance', correct: true, why: 'A near-limit part becomes tomorrow\'s defect if nobody books it.' },
              { text: 'The driver has called to say the truck feels fine', correct: false, why: 'Nice to know, but not proof of the repair.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'Which repair must safety hear about as soon as possible?', o: ['A repair of an out-of-service defect', 'A replaced cab heater fan, done on the road', 'A new radio fitted at the shop', 'A cleaned and resealed cab door'], a: 0, e: 'Repairs of out-of-service defects feed the roadside report, which the company must sign within 15 days of the inspection to certify the repair (396.9). A heater fan, a radio or a resealed door are ordinary repairs with no deadline.' },
            { t: 'scenario', q: 'What proof should you collect before a road mechanic leaves?', o: ['Invoice or work order number and a photo', 'The mechanic\'s personal phone number', 'The driver\'s signature on the payment', 'A promise to email the full details next week'], a: 0, e: 'Before the mechanic leaves, get the invoice or work order number and a photo of the repair: records, payment and safety all need them. A personal phone number, the driver\'s signature or a promise of email next week aren\'t proof.' },
            { t: 'wwyd', q: 'A vendor says "I\'ll send the paperwork tomorrow". You:', o: ['Get the invoice number and a photo now', 'Accept it and close the case tonight', 'Refuse to let the vendor leave the site', 'Ask the driver to collect it later'], a: 0, e: 'Get the minimum proof now, the invoice number and a photo, then let the paperwork follow. Closing the case without it leaves no record, you can\'t hold a vendor on site, and the driver isn\'t the one to chase paperwork.' },
            { t: 'scenario', q: 'The same trailer tire position failed twice in 12 days. What do you do?', o: ['Flag the repeat for maintenance to check', 'Pay for the repair and close it as usual', 'Ask the vendor to use a cheaper tire', 'Tell the driver to avoid rough roads'], a: 0, e: 'Two failures in the same place point to a deeper cause: alignment, an axle, a wrong part, or a repair under warranty. Flag it for maintenance with both invoice numbers. Paying again without a flag hides the pattern.' },
            { t: 'mc', q: 'Why ask the vendor "anything else you noticed?"', o: ['Near-limit parts can be booked before they fail', 'Vendors are paid more for extra findings', 'It replaces the truck\'s annual inspection', 'The driver needs it for the logbook'], a: 0, e: 'A vendor at the truck often sees the next problem: worn tread, linings near the limit. Booking it this week is cheaper than another 03:00 call. It doesn\'t replace any inspection and isn\'t a log matter.' }
          ],
          takeaways: ['A repair is done when it is recorded, proven and handed over.', 'Get the invoice number, what was done, a photo and the time before the vendor leaves.', 'OOS and crash repairs go to safety; possible warranty repairs to maintenance.', 'Check the history: flag repeat repairs.', 'Ask the vendor what else they noticed.'],
          tips: ['Put "OOS repair: tell safety" at the top of any case that started with an inspection.', 'Write the vendor\'s words for the repair, not your summary.', 'Open the truck\'s history before you close any repair.'],
          mistakes: ['Closing a case with "fixed" and no proof.', 'Waiting for the emailed invoice before recording anything.', 'Paying for the same repair twice without noticing.']
        }
      ]
    },
    /* ---------------- M2 ---------------- */
    {
      id: 'm2', title: 'When the Driver Is Part of the Problem', summary: 'Fatigue, illness, hours and pressure during a breakdown.',
      lessons: [
        {
          id: 'l1', title: 'Tired, Unwell or Out of Hours', minutes: 19,
          objectives: ['Recognise when the driver, not the truck, is the risk', 'Hear the signs of fatigue and illness that drivers don\'t say outright', 'Know who decides about hours, fitness and logs', 'Plan a repair around the driver\'s rest and hours'],
          body: [
            `A truck can be fixed at 04:00 and the driver still shouldn't drive. The rules forbid driving when a driver's alertness or ability is impaired by fatigue or illness (49 CFR 392.3), and hours of service set limits on driving and work time (395.3: up to 11 hours of driving, within a 14-hour window, after 10 hours off duty). A long breakdown eats into all of these.`,
            { h: 'What you hear, and what it may mean' },
            { accordion: [
              { title: '"I\'ve been waiting six hours, I\'m wiped out."', text: '**May mean:** fatigue. **Who decides:** the driver may stop and must not drive impaired; safety and dispatch plan around it. **You:** take it seriously, tell the driver to rest, tell dispatch.' },
              { title: '"I feel dizzy" / chest pain / confused or slurred speech', text: '**May mean:** a medical emergency. **Who decides:** 911 first, then safety. **You:** have the driver call 911, or call for them, and stay on the line if you can.' },
              { title: '"I\'ve only got 40 minutes of driving left."', text: '**May mean:** the hours limit is near. **Who decides:** dispatch replans; safety answers hours questions. **You:** note the time left; never ask anyone to drive past it.' },
              { title: '"Can I log the wait as off duty?"', text: '**May mean:** an hours-of-service question. **Who decides:** safety, not you. **You:** say you\'ll get the answer from safety; don\'t guess.' },
              { title: '"I\'m fine, I\'m fine, just get me going."', text: '**May mean:** fine, or a tired driver under pressure. **You:** listen to how they sound, not only what they say: slow answers, confusion about the route, repeating questions.' }
            ] },
            { callout: { kind: 'warning', title: 'Don\'t answer log questions', text: 'How a driver records waiting time depends on the facts and the rules. A wrong answer can falsify a log. Pass it to safety or the procedure\'s contact.' } },
            { h: 'Listen for it' },
            `Tired drivers rarely say "I'm too tired to drive". They say it in other ways. Here is a driver at 04:15 after a six-hour wait for a fuel pump:`,
            { dialog: [['You', 'The pump\'s done. How are you doing?'], ['Driver', 'Good, good. I\'m good. So I go… which way do I go, back the way I came?'], ['You', 'You\'re heading east to Columbus. How long have you been awake?'], ['Driver', 'Since… yesterday morning, I guess. Six? I napped a bit in the cab.'], ['You', 'That\'s a long day. Honestly, how alert do you feel?'], ['Driver', '…Not great. I keep zoning out.'], ['You', 'Then you don\'t drive now. Take your rest where you are. I\'ll tell dispatch the load will be late, and I\'ll message you instead of calling.'], ['note', 'The coordinator records the conversation in the driver\'s words, tells dispatch and notes it for safety. Confusion about the route was the first sign; asking a direct question got the honest answer.']] },
            { h: 'Who decides what' },
            { compare: {
              yes: { title: 'You can', items: ['Tell a tired or unwell driver not to drive and to rest', 'Call 911 or have the driver call', 'Tell dispatch early that a load will be late', 'Plan vendors and ETAs around the driver\'s rest', 'Record what the driver said, in their words'] },
              no: { title: 'You pass on', items: ['How time is logged (safety)', 'Whether a driver is fit to drive again after an illness (safety)', 'Whether a relief driver goes, or the load is replanned (dispatch)', 'Anything that means driving past the hours limit (nobody can approve it)'] }
            } },
            { h: 'Planning a repair around the driver' },
            { ul: [
              '**Ask early** how many driving hours the driver has, and when the 14-hour window ends. Write both in the note.',
              '**If the repair finishes after the driver runs out of hours**, tell dispatch early so they can replan or send a relief driver.',
              '**Don\'t push a vendor to rush** just so a driver can "beat the clock". A rushed repair and a tired driver is two risks, not one solution.',
              '**Let a resting driver sleep**: message instead of calling, unless the vendor needs them.',
              '**Watch the weather and the place**: a driver resting on a ramp or a shoulder isn\'t safe; find a truck stop for after the repair.'
            ] },
            { callout: { kind: 'info', title: 'Extreme cold and heat', text: 'A driver stuck without a working heater at -18°F, or without cooling in extreme heat, is a welfare and danger case, not only a repair. Get them somewhere warm or cool (a truck stop, a hotel, per procedure) while the truck waits.' } },
            { h: 'Practise with sound' },
            `In the Call Desk, [a driver freezing at -18°F whose earlier call went unanswered](#/calldesk/win-gel) is a welfare case before it is a repair. And [a driver whose medical card expired yesterday](#/calldesk/safety-medcard) shows a driver who can\'t drive even though the truck is fine. Text versions: [repair finished, hours nearly gone](#/scenarios/msah-hours-repair) and [a driver in the cold](#/scenarios/msah-win-cold-driver).`,
            `**Go deeper:** hours and welfare at night are in [The Driver at Night: Hours and Welfare](#/lesson/afterhours/m4/l2); the compliance view in [Hours of Service: The Compliance View](#/lesson/safety/m3/l1).`
          ],
          example: { title: 'Fixed truck, tired driver', text: 'A fuel pump was replaced at 04:10 after a six-hour wait. The driver said they could go but sounded slow and confused about the route. The coordinator asked directly how alert they felt; the driver admitted they kept zoning out. The coordinator told them to rest, informed dispatch that the load would be late, and noted the conversation. Safety later confirmed: stopping was the right call, and dispatch sent a relief driver for the next leg.' },
          practical: { title: 'The driver is the risk', blocks: [
            { h: '1. Who answers this?' },
            { exercise: { type: 'classify', prompt: 'Who should answer each driver question?', categories: ['I can answer', 'Pass to safety or dispatch'], items: [
              { text: '"When will the mechanic get here?"', answer: 'I can answer', why: 'You manage the vendor and the ETA.' },
              { text: '"Can I log this wait as off duty?"', answer: 'Pass to safety or dispatch', why: 'Log questions go to safety.' },
              { text: '"Will my delivery be moved?"', answer: 'Pass to safety or dispatch', why: 'Delivery plans belong to dispatch.' },
              { text: '"Is it OK if I rest while I wait?"', answer: 'I can answer', why: 'Encourage rest; you\'ll message with updates.' },
              { text: '"I took cold medicine, can I still drive?"', answer: 'Pass to safety or dispatch', why: 'Fitness to drive is a safety decision. Meanwhile, the driver doesn\'t drive.' },
              { text: '"Where\'s the nearest truck stop to wait at?"', answer: 'I can answer', why: 'Finding safe parking is part of your job.' }
            ] } },
            { h: '2. Hear the signs' },
            { exercise: { type: 'multi', prompt: 'At 04:00, after a long wait, which of these suggest the driver may be too tired to drive? Select all that apply.', options: [
              { text: 'Asks the same question twice in a minute', correct: true, why: 'Repeating questions is a common sign of fatigue.' },
              { text: 'Is confused about which way the route goes', correct: true, why: 'Confusion about a familiar route is a warning sign.' },
              { text: 'Has been awake since the previous morning', correct: true, why: 'Nearly 24 hours awake impairs driving badly.' },
              { text: 'Is annoyed that the repair took so long', correct: false, why: 'Annoyance is normal; it isn\'t a sign of fatigue on its own.' },
              { text: 'Long pauses before answering simple questions', correct: true, why: 'Slow responses are a sign of reduced alertness.' },
              { text: 'Wants to get moving soon', correct: false, why: 'Wanting to leave is normal; it isn\'t a sign of fatigue.' }
            ] } },
            { h: '3. Plan around the hours' },
            { exercise: { type: 'extract', sourceLabel: 'What the driver said', source: 'I came on at 17:00, drove till about 23:30 when the light came on. So, six and a half hours driving, give or take. The shop says the part will be done by 03:00. The delivery\'s at 06:00 and it\'s two hours from here.', fields: [
              { label: 'Driving hours used so far', accept: ['6.5', '6:30', '6 1/2', 'six and a half'] },
              { label: 'Driving hours left (11-hour limit)', accept: ['4.5', '4:30', '4 1/2', 'four and a half'] },
              { label: 'When the 14-hour window ends', accept: ['07:00', '0700', '7:00'] },
              { label: 'Repair finish time', accept: ['03:00', '0300', '3:00'] }
            ] } },
            { h: '4. Your next step' },
            { exercise: { type: 'choose', prompt: 'In the case above, the repair finishes at 03:00 and the 2-hour trip would end at 05:00, inside both limits. But the driver now says they feel exhausted. What do you do?', options: [
              { text: 'Tell the driver to rest, tell dispatch the load will be late, record it', correct: true, why: 'Being inside the hours limits doesn\'t make a tired driver fit to drive (392.3).' },
              { text: 'Let them drive, since the hours allow it', correct: false, why: 'Hours limits are a maximum, not a promise that the driver is alert.' },
              { text: 'Suggest a coffee and a short break, then drive', correct: false, why: 'A tired driver needs rest, not a push. You can\'t clear fitness to drive.' },
              { text: 'Ask safety to call the driver in the morning', correct: false, why: 'The decision is now: the driver doesn\'t drive tonight. Safety can follow up.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'The truck is fixed but the driver says they are exhausted. What happens?', o: ['The driver rests; dispatch is told it will be late', 'The driver goes slowly to the delivery first', 'The driver goes, since the truck is now fixed', 'The driver waits for the safety team to call'], a: 0, e: 'A driver too tired to drive safely must not drive (392.3), however good the truck is now. The driver rests and dispatch is told the load will be late. Driving slowly is still driving tired, and nobody needs a call from safety to stop.' },
            { t: 'scenario', q: 'A driver asks how to log the time waiting for a repair. Who answers?', o: ['Safety, or the procedure\'s contact', 'You, from what seems fair to the driver', 'The road service mechanic on site', 'The customer waiting for the load'], a: 0, e: 'Hours-of-service log questions go to safety or the contact your procedure names. What seems fair to you, the mechanic\'s view or the customer\'s wishes aren\'t a rule, and a wrong log is the driver\'s and the company\'s problem.' },
            { t: 'wwyd', q: 'A driver on the phone sounds confused and slurs their words. You:', o: ['Treat it as medical: 911, then safety', 'Ask the driver to rest for an hour first', 'Tell dispatch the load will be late', 'Ask the driver to call back later'], a: 0, e: 'Confusion and slurred speech can be a stroke or another medical emergency: call 911 for the driver, or have them call, then tell safety. Resting, waiting for a call back or only telling dispatch can lose the minutes that matter.' },
            { t: 'scenario', q: 'A driver has driving hours left but has been awake for 22 hours. May they drive?', o: ['Not if fatigue impairs their driving', 'Yes, since the hours limits allow it', 'Yes, if dispatch approves the trip', 'Yes, at a reduced speed with hazards'], a: 0, e: 'Hours limits are a maximum, not a guarantee of alertness. 392.3 forbids driving when fatigue impairs ability, whatever the log says. Dispatch can\'t approve around it, and slower driving is still impaired driving.' },
            { t: 'wwyd', q: 'A repair will finish 30 minutes after the driver\'s hours run out. You:', o: ['Tell dispatch now so they can replan', 'Ask the vendor to rush so the driver beats the clock', 'Let the driver decide on the night', 'Wait to see when the repair really ends'], a: 0, e: 'Tell dispatch early: they can arrange a relief driver or move the delivery. Rushing a vendor adds a second risk, and the driver can\'t drive past the limit whatever they decide.' }
          ],
          takeaways: ['A fixed truck doesn\'t make a fit driver.', 'Listen for fatigue: repeated questions, confusion, slow answers, long hours awake.', 'Hours limits are a maximum, not a promise of alertness.', 'Hours and log questions go to safety; delivery plans to dispatch.', 'Medical signs: 911 first. Extreme cold or heat: get the driver somewhere safe.'],
          tips: ['Ask "how are you doing?" on long waits; tired drivers rarely volunteer it.', 'Follow up with a direct question: "Honestly, how alert do you feel?"', 'Write hours left and the end of the 14-hour window in every breakdown note.'],
          mistakes: ['Rushing a vendor so a tired driver can "beat the clock".', 'Taking "I\'m fine" at face value from a driver who sounds confused.', 'Answering a log question to be helpful.']
        },
        {
          id: 'l2', title: 'Pressure From Both Sides', minutes: 18,
          objectives: ['Recognise pressure to drive with a safety problem, from any direction', 'Stay neutral, keep the truck safe and record what was said', 'Escalate pressure to the right person with the facts', 'Recognise coercion and report it'],
          body: [
            `At night you sit between people who want things fast. A driver may want to keep driving with a defect to get home. A dispatcher may want a load moving because a customer is waiting. A vendor may want approval to "do it properly" at three times the price. Neither can overrule safety. Only the people your procedure names can decide that an unsafe truck may move.`,
            { h: 'Where pressure comes from' },
            { accordion: [
              { title: 'The driver', text: '**Sounds like:** "I just want to get home." "It\'s been doing this for weeks, it\'s fine." "If I\'m late again I\'ll lose this lane." **Behind it:** pay, home time, fear of being blamed. **You:** acknowledge it, keep the truck parked, get the decision made fast.' },
              { title: 'Dispatch', text: '**Sounds like:** "Tell 214 to keep rolling, the leak can wait." "The customer will drop us." **Behind it:** a promise to a customer, a missed appointment. **You:** dispatch owns the load, not the safety decision. Pass it up; tell them what you\'re doing.' },
              { title: 'A vendor', text: '**Sounds like:** "I can do it now if you approve the full job." "If you don\'t decide in 10 minutes I\'m going to another call." **Behind it:** their schedule and their sale. **You:** get the quote in writing, check your limit, escalate what is above it.' },
              { title: 'A manager or a customer', text: '**Sounds like:** "I\'m telling you, move it." "Who are you to say no?" **Behind it:** money, deadlines, frustration. **You:** stay calm, state the procedure, record the instruction and who gave it, and take it to safety if it is about moving an unsafe truck or driving past hours.' }
            ] },
            { h: 'What you say, and what you avoid' },
            { compare: {
              yes: { title: 'What you say', items: ['"I can\'t clear that; I\'m getting the team leader now."', '"Let\'s keep the truck parked until someone decides."', '"I\'m writing down what was agreed and when."', '"I understand the customer is waiting. Here\'s what happens next and when."'] },
              no: { title: 'What you avoid', items: ['"Go ahead, I won\'t tell anyone."', '"Just get it to the customer and we\'ll fix it after."', 'Taking sides in an argument between driver and dispatch', 'Accusing anyone on the call: "that\'s illegal and I\'m reporting you"'] }
            } },
            { h: 'Coercion' },
            `Threatening a driver with loss of work, pay or a truck to make them break safety rules (drive an unsafe truck, drive past hours, skip rest) is **coercion**, and it is prohibited (49 CFR 390.6). It can come from a dispatcher, a manager, a customer or a broker. If you hear it, you don't argue; you record it, word for word with the time, and tell safety.`,
            { msg: { kind: 'note', title: 'Message received 02:20, copied into the case', text: 'From dispatcher (load desk): "Tell 214 to keep rolling, the air leak can wait until delivery. If they can\'t get it there tonight we\'ll find someone who can."' } },
            `That last sentence turns pressure into possible coercion. The coordinator doesn't decide whether it is; they keep the truck parked, call the maintenance on-call about the leak, and pass the message to safety.`,
            { h: 'Both sides on one call' },
            { tabs: [
              { label: 'Taking sides', body: [
                { dialog: [['Dispatcher', 'They can make it, it\'s a slow leak, they\'ve driven on worse.'], ['Driver', 'I\'m not driving it, the gauge keeps dropping.'], ['You', 'Well, if it\'s slow… maybe if you check it every hour?'], ['Driver', 'So now you want me to drive it too?']] },
                { ul: ['The coordinator has made a safety call they aren\'t allowed to make.', 'The driver feels pushed by two people now. If the brakes fail, the note will say the desk suggested it.'] }
              ] },
              { label: 'Staying neutral', body: [
                { dialog: [['Dispatcher', 'They can make it, it\'s a slow leak, they\'ve driven on worse.'], ['Driver', 'I\'m not driving it, the gauge keeps dropping.'], ['You', 'I hear you both. An air leak with the gauge dropping is a brake question, so the truck stays parked until the maintenance on-call decides. I\'m calling them now.'], ['Dispatcher', 'The customer is going to drop us.'], ['You', 'Understood. I\'ll call you back within 15 minutes with the plan, so you can talk to the customer with real times.'], ['note', 'The coordinator calls the on-call manager with the facts and records both views and the decision.']] },
                { ul: ['Neutral, safe, escalated, with a time for the call-back.', 'Dispatch gets something useful: a time when they\'ll have the plan.'] }
              ] }
            ] },
            { callout: { kind: 'info', title: 'Pressure goes up, not sideways', text: 'Your job is not to win the argument. It is to make sure the person who is allowed to decide hears the facts, quickly, and that the conversation is recorded.' } },
            { h: 'Practise with sound' },
            `In the Call Desk, [a shop that found "a few more things"](#/calldesk/maint-upsell) pushes for approval on the spot, [a dealer says the repair isn't covered](#/calldesk/maint-warranty) and the driver is caught in the middle, and in [a blowout the driver blames on the shop](#/calldesk/tire-blowout) the driver wants you to take their side. For text practice, try [the shipper pushing about a tire](#/scenarios/msah-tire-shipper).`,
            `**Go deeper:** speaking up is covered in [Your Part: Decide, Escalate, Speak Up](#/lesson/safety/m5/l2).`
          ],
          example: { title: 'Both sides, one note', text: 'At 02:20 a dispatcher messaged: "Tell 214 to keep rolling, the air leak can wait until delivery." The driver had reported pressure dropping. The coordinator replied that the truck would stay parked until the maintenance team leader decided, called the team leader, and copied the message into the case. The team leader sent road service; the leak was a split air line. Safety reviewed the dispatcher\'s message the next morning.' },
          practical: { title: 'Hold steady', blocks: [
            { h: '1. Your reply' },
            { exercise: { type: 'choose', prompt: 'A dispatcher writes: "Just tell the driver to go, the brake light can wait." Your reply:', options: [
              { text: '"The truck stays parked until the team leader decides; I\'m calling now and will update you by 02:45."', correct: true, why: 'Neutral, safe, escalated, with a time for the update.' },
              { text: '"OK, I\'ll tell the driver to go carefully and slowly to delivery."', correct: false, why: 'Lights are a safety family; dispatch can\'t clear it.' },
              { text: '"That\'s your call to make, so tell the driver yourself."', correct: false, why: 'Stepping aside leaves an unsafe truck moving.' },
              { text: '"No, that\'s coercion and I\'m reporting you right now."', correct: false, why: 'Stay neutral; escalate the facts and record them. Safety decides what it is.' }
            ] } },
            { h: '2. Pressure, or coercion?' },
            { exercise: { type: 'classify', prompt: 'Is each message normal pressure (escalate the decision), or possible coercion (record it and tell safety)?', categories: ['Pressure: escalate the decision', 'Possible coercion: record and tell safety'], items: [
              { text: '"The customer really needs this load by 06:00. Anything you can do?"', answer: 'Pressure: escalate the decision', why: 'A real need, with no threat. Get the facts to the decision-maker.' },
              { text: '"If they won\'t drive past their hours, they can find another job."', answer: 'Possible coercion: record and tell safety', why: 'A threat to make a driver break the hours rules.' },
              { text: '"Can the shop do it faster if we pay overtime?"', answer: 'Pressure: escalate the decision', why: 'A fair question about cost and time.' },
              { text: '"Drive it on the leak or you won\'t get loads next week."', answer: 'Possible coercion: record and tell safety', why: 'A threat of lost work to make a driver drive an unsafe truck.' },
              { text: '"I\'m tired of waiting, just let me go."', answer: 'Pressure: escalate the decision', why: 'A frustrated driver; acknowledge it and get the decision made fast.' }
            ] } },
            { h: '3. In what order?' },
            { exercise: { type: 'order', prompt: 'A dispatcher tells you to have a driver keep going on an air leak "or we\'ll give the load to someone else". Put your steps in order.', items: ['Tell the driver the truck stays parked for now', 'Copy the message into the case, word for word, with the time', 'Call the maintenance on-call about the leak', 'Tell dispatch what is happening and when they\'ll hear back', 'Pass the message to safety per procedure'] } },
            { h: '4. Words that keep you neutral' },
            { exercise: { type: 'multi', prompt: 'Which of these keep you neutral when a driver and a dispatcher disagree about a defect? Select all that apply.', options: [
              { text: '"I hear you both."', correct: true, why: 'Acknowledges both people without taking a side.' },
              { text: '"The truck stays parked until the on-call manager decides."', correct: true, why: 'States the procedure, not your opinion.' },
              { text: '"Honestly, I\'d drive it if I were you."', correct: false, why: 'Your opinion on a safety decision you can\'t make.' },
              { text: '"I\'ll call you back by 02:45 with the plan."', correct: true, why: 'Gives dispatch a time to work with.' },
              { text: '"Dispatch is always pushing drivers like this."', correct: false, why: 'Taking sides, and an opinion that can be quoted later.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'Who can overrule a safety decision about an unsafe truck?', o: ['The people your procedure names', 'The dispatcher who owns the load', 'The driver who knows the truck best', 'The customer waiting for the freight'], a: 0, e: 'Only the people your procedure names can decide that an unsafe truck may move. Dispatch owns the load, the driver reports what they see and the customer wants the freight, but none of them can overrule safety under pressure.' },
            { t: 'scenario', q: 'A manager tells a driver they\'ll lose their truck unless they drive past their hours. What is that?', o: ['Coercion, which the rules prohibit', 'A normal part of a busy night shift', 'A dispatch decision about the load', 'A matter just for the driver to judge'], a: 0, e: 'Threatening a driver\'s job or truck to make them break the hours rules is coercion, prohibited by 390.6. It isn\'t normal pressure, a load decision or the driver\'s call to make.' },
            { t: 'wwyd', q: 'A driver and a dispatcher are arguing on a call about a defect. You:', o: ['Stay neutral, keep it parked, escalate', 'Side with the driver, who can see the truck', 'Side with dispatch, who owns the load', 'End the call and wait for them to agree'], a: 0, e: 'Stay neutral, keep the truck parked and escalate with the facts to the person allowed to decide. Taking a side makes you the decision-maker, and ending the call leaves the truck question open.' },
            { t: 'wwyd', q: 'You receive a message that may be coercion. You:', o: ['Copy it word for word and tell safety', 'Delete it so the driver isn\'t worried', 'Reply that the sender is breaking the law', 'Forward it to the driver to decide on'], a: 0, e: 'Record it exactly, with the time, and pass it to safety: they decide whether it is coercion. Deleting it destroys evidence, accusing the sender inflames the night, and forwarding it puts more pressure on the driver.' },
            { t: 'scenario', q: 'Dispatch says the customer will drop the company if the load is late. What do you give dispatch?', o: ['A time when they\'ll have the plan', 'Permission to move the truck now', 'The driver\'s personal phone number', 'Your view on whether it is safe'], a: 0, e: 'Dispatch can\'t change the safety decision, but they can manage the customer if they know when the plan will be ready. A clear call-back time is useful; permission, personal numbers or your opinion aren\'t yours to give.' }
          ],
          takeaways: ['Pressure comes from drivers, dispatch, vendors, managers and customers.', 'Nobody\'s urgency overrules safety.', 'Stay neutral; keep the truck parked; escalate; give a call-back time.', 'Coercion is prohibited (390.6): record it word for word and tell safety.'],
          tips: ['Copy pressure messages into the case word for word, with the time.', 'Keep one neutral line ready: "The truck stays parked until the on-call manager decides."', 'Give the person pushing a time when they\'ll hear back.'],
          mistakes: ['Passing on an unsafe instruction because someone senior sent it.', 'Offering your own opinion on whether the truck is safe.', 'Arguing about coercion on the call instead of recording it.']
        }
      ]
    },
    /* ---------------- M3 ---------------- */
    {
      id: 'm3', title: 'Damage, Crashes and the Morning', summary: 'When damage becomes a safety case, and what each team needs.',
      lessons: [
        {
          id: 'l1', title: '"Just a Scratch": When Damage Is a Safety Case', minutes: 20,
          objectives: ['Ask the facts that decide whether a crash is serious', 'Explain why the clock matters for safety, with the testing time limits', 'Get the facts from a driver who blames someone else or plays it down', 'Pass facts to safety without deciding for them'],
          body: [
            `Drivers often call damage "minor". Whether it really is minor isn't your decision, but **your questions give safety the facts** they need, and some of safety's decisions have time limits that start at the crash. A "scratch" reported at 01:00 can be a crash where an alcohol test, if safety decides one is needed, must be done by 09:00.`,
            { h: 'What makes a crash serious for safety' },
            `In the rules, an "accident" (49 CFR 390.5) is a crash on a public road involving a company truck where **someone dies**, **someone is injured and treated away from the scene**, or **any vehicle is towed away because it can't be driven**. After some of these, the driver must be tested for drugs and alcohol (382.303), for example when someone dies, or when our driver gets a ticket and someone was treated away from the scene or a vehicle was towed. Safety makes those decisions. You make sure they have the facts in time.`,
            { ig: 'process', icon: 'clock', title: 'The testing clock after a crash', items: [
              { icon: 'alert', t: '0 h · The crash', d: 'Both clocks start at the time of the crash, not the time of the call' },
              { icon: 'clock', t: '2 h', d: 'If no alcohol test yet, the company must record why' },
              { icon: 'x-circle', t: '8 h', d: 'No alcohol test may be done after this; the company records why it wasn\'t' },
              { icon: 'x-circle', t: '32 h', d: 'No drug test may be done after this; the company records why it wasn\'t' }
            ], note: 'Rule: 49 CFR 382.303. Safety decides whether a test is needed; your job is to make sure they hear in time.' },
            { h: 'The questions that matter' },
            `Ask these on every damage call, however small the driver says it is.`,
            { accordion: [
              { title: 'Was anyone hurt, even slightly? Did anyone go to hospital or get checked?', text: '**Why:** an injury treated away from the scene can make it a [[Recordable accident|recordable crash]] (390.5): one the company must list in its accident register. "They said they were fine but went to get checked" counts as "treated away" until safety says otherwise.' },
              { title: 'Was any vehicle towed away because it couldn\'t be driven?', text: '**Why:** a tow for disabling damage, ours or theirs, can make it recordable. Ask about the other vehicle too.' },
              { title: 'Were the police called? Report number? Was anyone given a ticket?', text: '**Why:** a ticket (citation) to our driver, together with an injury or a tow, can require post-accident testing.' },
              { title: 'What time did it happen, exactly?', text: '**Why:** alcohol tests can\'t be done after 8 hours and drug tests after 32 hours (382.303). The clock starts at the crash, not at the call.' },
              { title: 'Where exactly, and was it on a public road?', text: '**Why:** the place matters for the report, and private property (a customer\'s yard) can change how the rules apply. Safety decides.' },
              { title: 'Photos of all vehicles, the scene and any damage?', text: '**Why:** evidence for safety, insurance and repairs. Photos taken now can\'t be taken tomorrow.' }
            ] },
            { h: 'The driver who plays it down' },
            `Drivers who have just hit something are shaken, worried about their job, and often sure it was the other driver's fault. They tell you the story, not the facts. Your questions get the facts without arguing about the story.`,
            { dialog: [['Driver', 'It\'s nothing, honestly. This car cut right in front of me and slammed on the brakes. I barely touched it. Total idiot.'], ['You', 'OK. Are you hurt?'], ['Driver', 'No, I\'m fine.'], ['You', 'Is the other driver hurt, or did anyone get checked out?'], ['Driver', 'The other driver says their neck hurts. The ambulance is checking them. They\'re faking, I swear.'], ['You', 'Thanks. What time did it happen?'], ['Driver', 'Like… 17:20? Twenty past five.'], ['You', 'Are the police there?'], ['Driver', 'Yeah. They gave me a ticket, which is crazy, because they cut me off.'], ['You', 'Can their car be driven?'], ['Driver', 'No, front\'s smashed. They\'re towing it.'], ['note', 'Injury possibly treated away from the scene, a tow, and a ticket to our driver: the coordinator calls safety on-call at 17:38 with the facts and the crash time. The driver\'s view of fault goes in the note as "driver says", nothing more.']] },
            { callout: { kind: 'warning', title: 'You gather; safety decides', text: 'Don\'t tell a driver "this doesn\'t count" or "no test needed". Don\'t agree or disagree about fault. Collect the answers and pass them to safety on-call at once. A crash that looks small at 01:00 can be recordable by the time someone checks.' } },
            { h: 'What the driver does at the scene' },
            `Your procedure has the details. In general, the driver:`,
            { ul: [
              'Makes the scene safe: flashers, triangles, away from traffic. 911 if anyone is hurt.',
              'Stays at the scene and cooperates with police.',
              'Doesn\'t argue about fault or admit fault to anyone at the scene.',
              'Takes photos: all vehicles, plates, the road, any damage.',
              'Doesn\'t move the truck if it isn\'t safe to drive, or until police allow it.',
              'Is told that safety will contact them about any testing, and stays reachable.'
            ] },
            { h: 'Practise with sound' },
            `In the Call Desk, take [the crash the driver says wasn't their fault](#/calldesk/safety-crash), and [a deer strike the driver says "came out of nowhere"](#/calldesk/deer). For text practice: [a deer strike with a leak](#/scenarios/msah-deer-leak) and [a deer strike that needs a tow](#/scenarios/msah-deer-tow).`,
            `**Go deeper:** the first hour of a crash call is in [The First Hour After a Crash](#/lesson/afhadvanced/m2/l1); testing decisions in [Post-Accident Testing Decisions](#/lesson/safadvanced/m1/l1).`
          ],
          example: { title: 'The small dent', text: 'At 00:40 a driver said they had "tapped" a car at a light ten minutes earlier, small dent, all fine. The coordinator asked the questions: the other driver had gone to the emergency room to be checked, and police had given our driver a ticket for following too closely. The coordinator called safety on-call at 00:48 with the time of the crash. Safety arranged post-accident tests well inside the limits. Had the call waited for the 08:00 safety shift, the 2-hour mark would have long passed and only half an hour would have been left before the 8-hour alcohol limit at 08:30: too little to reach the driver and get them to a test site.' },
          practical: { title: 'Get the facts in time', blocks: [
            { h: '1. Which facts go to safety now?' },
            { exercise: { type: 'classify', prompt: 'A driver reports a low-speed crash. Which facts must reach safety tonight?', categories: ['Safety needs it tonight', 'Can wait for the report'], items: [
              { text: 'The other driver went to hospital to be checked', answer: 'Safety needs it tonight', why: 'Hospital treatment can make it a recordable crash.' },
              { text: 'Our driver got a ticket from the police', answer: 'Safety needs it tonight', why: 'May require post-accident testing within time limits.' },
              { text: 'The exact time of the crash', answer: 'Safety needs it tonight', why: 'Testing time limits run from it.' },
              { text: 'The paint color code for the bumper repair', answer: 'Can wait for the report', why: 'A repair detail for later.' },
              { text: 'The other car was towed away', answer: 'Safety needs it tonight', why: 'A disabling tow can make it recordable.' },
              { text: 'Which body shop the driver prefers', answer: 'Can wait for the report', why: 'Maintenance decides that later.' }
            ] } },
            { h: '2. Work the clock' },
            { exercise: { type: 'extract', sourceLabel: 'What the driver said', source: 'It happened at, uh, 23:15. I didn\'t call straight away, I was talking to the cops. It\'s 00:05 now. They gave me a ticket for an unsafe lane change, and the lady in the other car went off in the ambulance to get checked.', fields: [
              { label: 'Time of the crash', accept: ['23:15', '2315'] },
              { label: 'Latest time an alcohol test may be done (8 h)', accept: ['07:15', '0715', '7:15'] },
              { label: 'Latest time a drug test may be done (32 h, time of day)', accept: ['07:15', '0715', '7:15'] },
              { label: 'Was a ticket given to our driver? (yes/no)', accept: ['yes', 'y'] }
            ] } },
            { h: '3. Don\'t argue the story' },
            { exercise: { type: 'choose', prompt: 'A driver says: "They slammed their brakes for no reason, it\'s 100% their fault, put that in your report." What do you say?', options: [
              { text: '"I\'ll write that you say they braked suddenly. Was anyone hurt, and what time was it?"', correct: true, why: 'Records the driver\'s account as theirs and moves on to the facts safety needs.' },
              { text: '"Then it\'s their problem, not ours. No need to involve safety."', correct: false, why: 'Fault doesn\'t decide whether safety needs to know. Every crash goes to safety.' },
              { text: '"You should have kept a safer distance."', correct: false, why: 'Your opinion on fault. It doesn\'t help tonight and can be quoted later.' },
              { text: '"I\'ll write that the other driver was at fault."', correct: false, why: 'You weren\'t there. Write what the driver says, as theirs.' }
            ] } },
            { h: '4. In what order?' },
            { exercise: { type: 'order', prompt: 'A driver calls about a crash. Put your steps in order.', items: ['Is anyone hurt? Is the scene safe? 911 if needed', 'What time did it happen, exactly?', 'Any tow, police, ticket, hospital visit?', 'Ask for photos of all vehicles and the scene', 'Call safety on-call with the facts and the crash time', 'Write the note, with the driver\'s account as "driver says"'] } }
          ] },
          check: [
            { t: 'scenario', q: 'Why does the exact time of a crash matter to safety?', o: ['Testing time limits start from it', 'It decides who pays for the repair', 'It sets the time of the morning handover', 'It decides which vendor is called'], a: 0, e: 'Post-accident testing limits run from the crash time: alcohol within 8 hours and drugs within 32 hours (382.303). The time doesn\'t decide who pays, the handover time or the vendor.' },
            { t: 'scenario', q: 'Which fact can make a crash recordable?', o: ['A vehicle towed because it can\'t be driven', 'The driver\'s total years of driving experience', 'The weather at the time of the crash', 'The time of the next delivery'], a: 0, e: 'A crash is recordable if someone dies, someone is treated away from the scene, or a vehicle needs a tow because it can\'t be driven (390.5). Experience, weather and delivery time don\'t change that.' },
            { t: 'wwyd', q: 'A driver says "it\'s just a scratch, no need to tell safety". You:', o: ['Ask the questions; pass the facts to safety', 'Agree, and just note it for the morning handover', 'Tell the driver it doesn\'t count as a crash', 'Wait for photos before deciding anything'], a: 0, e: 'You ask the questions and pass the facts to safety; safety decides whether it counts. A note for the morning loses time, telling the driver it doesn\'t count is a decision you can\'t make, and waiting for photos delays the report.' },
            { t: 'scenario', q: 'A crash happened at 23:15 and the driver calls you at 00:05. When does the alcohol-test window close?', o: ['07:15, 8 hours after the crash', '08:05, 8 hours after the call', '08:00, when the safety team arrives', '23:15 the next night, after 24 hours'], a: 0, e: 'The clock starts at the crash, not at the call: 23:15 plus 8 hours is 07:15 (382.303). That is before the day safety team arrives, which is why the call can\'t wait for morning.' },
            { t: 'wwyd', q: 'The driver insists the other driver was at fault. In your note you write:', o: ['"Driver says the other car braked suddenly"', '"Other driver at fault"', '"Our driver at fault: following too close"', 'Nothing about how it happened'], a: 0, e: 'Record the driver\'s account as theirs. You weren\'t there, so you can\'t decide fault either way, and notes can be read later in claims. Leaving the account out loses information safety needs.' }
          ],
          takeaways: ['Ask on every damage call: hurt, hospital, tow, police, ticket, exact time, photos.', 'Death, injury treated away from the scene, or a disabling tow can make it recordable (390.5).', 'Testing time limits start at the crash: 8 hours for alcohol, 32 for drugs.', 'Get facts, not the story: record the driver\'s account as "driver says".', 'You gather; safety decides, at once.'],
          tips: ['Use the same questions on every damage call so nothing is missed.', 'Write the crash time at the top of the note, with the 8-hour time beside it.', 'Ask about the other vehicle\'s tow and the other people\'s injuries, not only ours.'],
          mistakes: ['Telling a driver a crash "doesn\'t count".', 'Agreeing with the driver about fault.', 'Counting the testing clock from the call instead of the crash.']
        },
        {
          id: 'l2', title: 'One Incident, Three Readers', minutes: 17,
          objectives: ['Write one case note that serves maintenance, safety and dispatch', 'Separate facts from opinions, and quote people as theirs', 'Record who was told what, and when', 'Flag what each team must do first'],
          body: [
            `One incident at night is read by three teams in the morning, each looking for different things. Safety wants the crash facts and the times; maintenance wants the damage and the repair; dispatch wants the load and the driver's plan. A note built in sections gives each team its part in seconds, and keeps one version of the facts.`,
            { h: 'What each reader looks for' },
            { accordion: [
              { title: 'Safety', text: 'Time and place of the incident, people hurt (ours and others), hospital visits, tows, police report number and any ticket, photos, the driver\'s account, and **who was told and when** (especially safety on-call, with the time).' },
              { title: 'Maintenance', text: 'Unit numbers, damage in plain words, whether it can be driven and who decided, where it is now, repairs ordered, vendor, quote and invoice.' },
              { title: 'Dispatch', text: 'Load status (loaded, delivered, empty), delivery impact, the driver\'s hours and rest plan, any relief driver or replan.' }
            ] },
            { h: 'The sectioned note' },
            { msg: { kind: 'good', title: 'Sectioned note', text: 'WHAT: T-214 struck a parked car while backing at customer dock, 00:40 CT, Dallas TX (private lot).\nSAFETY: No injuries, ours or others. Police not called (private lot). Photos saved (6). Driver statement taken 00:55: driver says the parked car was in the blind spot on the right. Safety on-call (R. Kim) told 00:50.\nMAINTENANCE: Rear bumper bent, lights working, driver checked; safe to drive per team leader 01:05. Body shop quote needed.\nDISPATCH: Loaded, delivered 00:30 before incident. Driver 52 on rest 01:15-11:15.\nNEXT: Safety to contact car owner (details in photo 4). Maintenance to book body shop.' } },
            `Notice what isn't there: no opinion on who was at fault, no guess about cost, no personal phone numbers.`,
            { h: 'Facts, not opinions' },
            { tabs: [
              { label: 'Opinions', body: [
                { msg: { kind: 'bad', title: 'Case note', text: 'Driver wasn\'t paying attention again and hit a car. Car was parked badly anyway. Probably cheap to fix. Told safety.' } },
                { ul: ['"Wasn\'t paying attention" is a judgment you can\'t know.', '"Parked badly anyway" takes a side.', '"Probably cheap" is a guess.', '"Told safety": who, when?'] }
              ] },
              { label: 'Facts', body: [
                { msg: { kind: 'good', title: 'Case note', text: 'T-214 struck a parked car while backing, 00:40. Driver says the car was in the right blind spot. Rear bumper bent; quote to follow. Safety on-call (R. Kim) told 00:50.' } },
                { ul: ['What happened, in plain words.', 'The driver\'s account, quoted as theirs.', 'No guess at cost: "quote to follow".', 'Who was told, and when.'] }
              ] }
            ] },
            { callout: { kind: 'tip', title: 'Facts, not opinions', text: 'Write "driver says they were looking in the left mirror", not "driver wasn\'t paying attention". Notes can be read later in claims, reviews and court, and opinions in a case note can be quoted back.' } },
            { h: 'Who was told, and when' },
            `For safety, the most important line is often the one that says who heard what, and at what time. It shows the testing clock was respected and the right people decided. Write it every time:`,
            { ul: ['"Safety on-call (R. Kim) told 00:50; decided no test needed under procedure 00:58."', '"Maintenance on-call (Pat) approved tow up to $900 at 01:12."', '"Dispatch (load desk) told 01:15 that delivery is late."'] },
            { callout: { kind: 'warning', title: 'One note, one version', text: 'Don\'t send safety one story by text and maintenance another by phone. Two versions of a crash become a problem when they disagree. Write one sectioned note and point everyone to it.' } },
            { h: 'Practise' },
            `After [the crash the driver says wasn't their fault](#/calldesk/safety-crash) in the Call Desk, write the sectioned note. Then do the same for [the deer strike that needs a tow](#/scenarios/msah-deer-tow). Draft them in the [call intake and case note](#/tools/intake) desk tool.`,
            `**Go deeper:** case notes in general are taught in [Case Notes That Stand on Their Own](#/lesson/afterhours/m5/l1).`
          ],
          example: { title: 'The note that saved three calls', text: 'Before sectioned notes, every crash at night meant safety, maintenance and dispatch each phoned the night coordinator at home the next morning with their own questions. After the team adopted WHAT / SAFETY / MAINTENANCE / DISPATCH / NEXT sections, morning calls about night incidents nearly stopped, and safety\'s audit found every testing decision had a time recorded.' },
          practical: { title: 'Write for three readers', blocks: [
            { h: '1. Fact or opinion?' },
            { exercise: { type: 'classify', prompt: 'Is each line a fact or an opinion?', categories: ['Fact', 'Opinion'], items: [
              { text: 'Driver says they checked the left mirror before backing', answer: 'Fact', why: 'It reports what the driver said.' },
              { text: 'Driver was careless', answer: 'Opinion', why: 'A judgment; leave it out.' },
              { text: 'Safety on-call told at 00:50', answer: 'Fact', why: 'A time and an action.' },
              { text: 'The other car was parked badly anyway', answer: 'Opinion', why: 'A judgment, not an observation.' },
              { text: 'Rear bumper bent; lights working', answer: 'Fact', why: 'It describes what was seen.' },
              { text: 'Should be a cheap fix', answer: 'Opinion', why: 'A guess; write "quote to follow".' },
              { text: 'Other driver says their neck hurts', answer: 'Fact', why: 'It reports what someone said, as theirs.' }
            ] } },
            { h: '2. Which section?' },
            { exercise: { type: 'classify', prompt: 'Which section of the note does each fact belong in?', categories: ['Safety', 'Maintenance', 'Dispatch'], items: [
              { text: 'Police report number 24-118823', answer: 'Safety', why: 'Safety needs it for the crash file.' },
              { text: 'Truck towed to Valley Body, quote by noon', answer: 'Maintenance', why: 'Where the truck is and the repair.' },
              { text: 'Load still on the trailer, due 09:00', answer: 'Dispatch', why: 'Load and delivery impact.' },
              { text: 'Driver statement taken at 01:05', answer: 'Safety', why: 'Part of the crash record.' },
              { text: 'Driver on rest until 11:00', answer: 'Dispatch', why: 'The driver\'s plan affects the next load.' },
              { text: 'Right headlight broken, truck not to be driven at night', answer: 'Maintenance', why: 'Damage and whether it can be driven.' }
            ] } },
            { h: '3. Fix the note' },
            { exercise: { type: 'choose', prompt: 'Which line best records the safety call?', options: [
              { text: '"Safety on-call (R. Kim) told 00:50: no injuries, no tow, no police. Decided no test needed 00:58."', correct: true, why: 'Who, when, the facts given and the decision with its time.' },
              { text: '"Told safety, they said it\'s fine."', correct: false, why: 'Who? When? What did they decide?' },
              { text: '"Safety informed."', correct: false, why: 'No name, no time, no decision.' },
              { text: '"Will tell safety in the morning."', correct: false, why: 'Too late if testing is needed, and the note has no decision.' }
            ] } },
            { h: '4. What belongs in it?' },
            { exercise: { type: 'multi', prompt: 'Which of these belong in the sectioned note? Select all that apply.', options: [
              { text: 'Time of the incident, with the time zone', correct: true, why: 'Safety\'s clocks start from it, and the day team may be in another zone.' },
              { text: 'The driver\'s account, as "driver says"', correct: true, why: 'Their view, recorded as theirs.' },
              { text: 'Your view of who was at fault', correct: false, why: 'You weren\'t there; opinions can be quoted later.' },
              { text: 'Who was told, and when', correct: true, why: 'Shows the right people decided in time.' },
              { text: 'The other driver\'s home phone number', correct: false, why: 'Personal data: it goes to safety through the crash procedure, not into the note.' },
              { text: 'A NEXT line with what each team must do', correct: true, why: 'Each team knows its first action.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'Which team looks first for the police report number and citation?', o: ['Safety', 'Maintenance', 'Dispatch', 'Billing'], a: 0, e: 'Safety needs the police report number and any citation to decide recordability and testing. Maintenance looks at damage and repairs, dispatch at the load, and billing at costs.' },
            { t: 'scenario', q: 'Why write "driver says…" instead of your own view?', o: ['Opinions in notes can be quoted back later', 'It makes the case note shorter and quicker to read', 'Drivers prefer to be quoted in notes', 'Opinions belong in the next handover'], a: 0, e: 'Case notes can be read later in claims and reviews, so write what people said as theirs, not your opinion. It isn\'t about length, what drivers like, or moving opinions to the handover.' },
            { t: 'wwyd', q: 'Maintenance and safety both need details from your crash note. You:', o: ['Write one note in sections for each team', 'Send each team a different version of events', 'Send safety the note and maintenance a call', 'Leave the details for the morning call'], a: 0, e: 'Write one note with a section for each team, so there is one version of the facts. Different versions for each team contradict each other later, a call leaves no record, and the morning is too late for testing limits.' },
            { t: 'scenario', q: 'Why record the time you told safety on-call?', o: ['It shows the testing clock was respected', 'It sets the time of the next handover', 'It decides which body shop is used', 'It starts the driver\'s rest period'], a: 0, e: 'Safety must show that testing decisions were made within the time limits. A note that says who was told and when proves it. It has nothing to do with handovers, body shops or driver rest.' },
            { t: 'mc', q: 'Which of these lines is a fact?', o: ['Other driver says their neck hurts', 'Other driver is probably faking', 'Our driver was not paying attention', 'Damage should be cheap to repair'], a: 0, e: 'Reporting what someone said, as theirs, is a fact. "Probably faking", "not paying attention" and "should be cheap" are judgments or guesses that don\'t belong in a record.' }
          ],
          takeaways: ['One incident, three readers: safety, maintenance, dispatch.', 'Sections: WHAT, SAFETY, MAINTENANCE, DISPATCH, NEXT.', 'Facts, not opinions: quote people as theirs.', 'Record who was told what, and when.', 'One note, one version of the facts.'],
          tips: ['Keep a sectioned note template ready.', 'Write the time zone with every time when trucks cross zones.', 'Read your note once as each of the three readers before saving.'],
          mistakes: ['Writing your own view of who was at fault.', 'Writing "told safety" with no name or time.', 'Giving different teams different versions of the same incident.']
        }
      ]
    },
    /* ---------------- M4 ---------------- */
    {
      id: 'm4', title: 'Inspections at Night', summary: 'Supporting a driver through a roadside inspection.',
      lessons: [
        {
          id: 'l1', title: 'The Driver Calls From an Inspection', minutes: 19,
          objectives: ['Know the three common outcomes of an inspection and what each means', 'Respond to each outcome correctly, at night', 'Help the driver stay calm and cooperative without coaching them', 'Get the report to safety, and the repair moving, without moving an out-of-service truck'],
          body: [
            `Inspections happen day and night, at weigh stations (scales) and on the roadside. State inspectors check the truck, the load, the driver's license, medical card and hours. A driver often calls you from one: sometimes calm, often stressed, sometimes angry with the inspector. There are three common outcomes.`,
            { h: 'Three outcomes' },
            { accordion: [
              { title: 'Clean: no violations', text: '**What it means:** nothing found. **What you do:** record it and get a photo of the report for safety. Clean inspections count in the company\'s favour in its safety data (FMCSA\'s [[CSA]] scores), so safety wants every one.' },
              { title: 'Violations, not out of service', text: '**What it means:** problems written up, but the truck and driver may go on. **What you do:** record it; photo of every page to safety; book repairs for any defects (a marker light can be a morning job, a worn tire may not be).' },
              { title: 'Out of service (OOS)', text: '**What it means:** the truck or driver may not move until the problem is fixed. **What you do:** safety on-call now; maintenance arranges the repair at the inspection site or a tow; dispatch replans. No motor carrier may let anyone drive an OOS truck until the repair is made (49 CFR 396.9).' }
            ] },
            { callout: { kind: 'warning', title: 'An OOS truck doesn\'t move', text: 'Not to a shop 3 miles away, not once the inspector has left, not because dispatch says so. It moves only when repaired, or when towed, or as the inspector or the rules specifically allow. Driving it is a serious violation for the driver and the company.' } },
            { h: 'Truck out of service, or driver out of service?' },
            { compare: {
              yes: { title: 'Truck OOS', items: ['A defect on the truck or trailer (brakes, tires, lights, coupling)', 'Road service comes to the truck, or it is towed', 'Another driver can\'t drive it either until it is fixed', 'Maintenance arranges the repair; safety gets the report'] },
              no: { title: 'Driver OOS', items: ['A problem with the driver: hours, an expired medical card, license issues', 'The truck may be fine, but this driver can\'t drive it', 'Safety and dispatch plan: rest, a relief driver, documents', 'You don\'t decide when the driver may drive again'] }
            } },
            { h: 'Helping the driver' },
            `A driver at an inspection is under stress: the delivery is slipping, a violation may affect their record, and the inspector is right there. Keep the call short and practical.`,
            { ul: [
              '**Let the driver be polite and cooperative.** Don\'t coach them to argue with the inspector or to refuse anything.',
              '**Ask for a clear photo of every page of the report**, including the out-of-service section.',
              '**Ask exactly what was written up**: the defect, which axle or light, the driver\'s words for it.',
              '**If the truck is OOS, it doesn\'t move.** Find road service that will come to the scale, or a tow, with the on-call manager.',
              '**If the driver is OOS**, safety and dispatch plan what happens next. Make sure the driver has somewhere safe to wait.',
              '**Tell the driver what happens next and when** you will call back.'
            ] },
            { dialog: [['Driver', 'They put me out of service! For a brake! It was fine this morning, this inspector\'s just looking for something.'], ['You', 'OK. I\'m going to get it fixed as fast as we can. Are you parked safely at the scale?'], ['Driver', 'Yeah, they made me pull around back.'], ['You', 'Good. Can you send me a photo of every page of the report? What exactly did they write up?'], ['Driver', 'Left rear drive brake, out of adjustment, it says. And a marker light.'], ['You', 'Thanks. The truck stays where it is until the brake is fixed. I\'m calling safety and getting road service to you. I\'ll call back within 20 minutes with a time.'], ['Driver', 'And if they\'re wrong?'], ['You', 'Then tell me why you think so, and I\'ll pass it to safety. They can challenge a wrong report later. Tonight, stay polite with the inspector.']] },
            { callout: { kind: 'info', title: 'Wrong report?', text: 'If the driver thinks the report is wrong, note why and pass it to safety. Safety can challenge real errors later through FMCSA\'s [[DataQs]] system. Arguing at the roadside doesn\'t help.' } },
            { h: 'After the repair' },
            `An OOS repair isn't finished when the truck rolls. Within 15 days of the inspection, safety must sign the report to certify the repair was made, send it back if the state asks, and keep a copy (396.9), so the night note needs the vendor, the invoice number and a photo of the repair. Put "OOS repair: tell safety" at the top of the case.`,
            { h: 'Practise with sound' },
            `In the Call Desk, take [the driver put out of service at an inspection](#/calldesk/safety-oos), then [a driver whose medical card expired yesterday](#/calldesk/safety-medcard): a driver problem, not a truck problem.`,
            `**Go deeper:** [Roadside Inspections and Out-of-Service Orders](#/lesson/safety/m4/l2) and [Maintenance Records and Roadside Inspections](#/lesson/beginner/m9/l2).`
          ],
          example: { title: 'Three inspections in one night', text: 'At 21:10 T-118 passed a scale inspection clean: photo to safety. At 23:30 T-309 got a warning for a marker light: photo to safety, bulb booked for morning. At 02:15 T-214 was put out of service for a brake adjustment: safety on-call called, road service booked to the scale, dispatch told, and the driver told the truck stays put until the repair. Each case had a photo of the report attached, and the T-214 note started with "OOS repair: tell safety (15-day sign-off)".' },
          practical: { title: 'At the scale', blocks: [
            { h: '1. Match the response' },
            { exercise: { type: 'classify', prompt: 'For each inspection result, what is the first thing you do?', categories: ['Record and send the report to safety', 'Call safety on-call now'], items: [
              { text: 'Clean inspection, no violations', answer: 'Record and send the report to safety', why: 'Clean inspections are good news to record.' },
              { text: 'Truck put out of service for brakes', answer: 'Call safety on-call now', why: 'OOS needs action and reporting now.' },
              { text: 'Warning for a dirty license plate', answer: 'Record and send the report to safety', why: 'A violation, not OOS.' },
              { text: 'Driver put out of service for hours', answer: 'Call safety on-call now', why: 'The driver can\'t drive; safety and dispatch plan.' },
              { text: 'Trailer put out of service for a flat tire', answer: 'Call safety on-call now', why: 'OOS: the trailer doesn\'t move until fixed.' },
              { text: 'Violation for a marker light, may continue', answer: 'Record and send the report to safety', why: 'Record, send, and book the repair.' }
            ] } },
            { h: '2. Truck or driver?' },
            { exercise: { type: 'classify', prompt: 'Is it the truck or the driver that is out of service?', categories: ['Truck OOS', 'Driver OOS'], items: [
              { text: 'Brake out of adjustment', answer: 'Truck OOS', why: 'A defect on the vehicle.' },
              { text: 'Medical card expired', answer: 'Driver OOS', why: 'A driver qualification problem.' },
              { text: 'Over the 11-hour driving limit', answer: 'Driver OOS', why: 'An hours problem with the driver.' },
              { text: 'Cracked brake drum on the trailer', answer: 'Truck OOS', why: 'A defect on the trailer.' },
              { text: 'No record of duty status for the day', answer: 'Driver OOS', why: 'An hours and records problem.' }
            ] } },
            { h: '3. What does the driver do?' },
            { exercise: { type: 'multi', prompt: 'The truck has just been put out of service at a scale. What do you tell the driver? Select all that apply.', options: [
              { text: '"Stay polite and cooperative with the inspector."', correct: true, why: 'Arguing doesn\'t help and can make it worse.' },
              { text: '"Send me a photo of every page of the report."', correct: true, why: 'Safety needs it, and you need the exact defect.' },
              { text: '"Once they leave, you can take it 3 miles to the shop."', correct: false, why: 'An OOS truck doesn\'t move until repaired, towed, or the rules allow it.' },
              { text: '"The truck stays here; road service is coming to you."', correct: true, why: 'The repair comes to the truck.' },
              { text: '"Refuse to sign anything until I call back."', correct: false, why: 'Don\'t coach the driver to refuse. Cooperation, then safety handles disputes.' }
            ] } },
            { h: '4. In what order?' },
            { exercise: { type: 'order', prompt: 'A driver calls: the truck has been put out of service for brakes at 02:15. Put your steps in order.', items: ['Check the driver is parked safely at the scale', 'Get a photo of every page of the report', 'Call safety on-call', 'Arrange road service to the scale with the on-call manager', 'Tell dispatch the delivery is late', 'Record the repair with invoice and photo, flagged for safety'] } }
          ] },
          check: [
            { t: 'scenario', q: 'A truck is put out of service at a scale. The nearest shop is 3 miles away. What happens?', o: ['It stays until fixed, unless rules allow a move', 'The driver drives it slowly to the shop', 'It moves once the inspector has left the scale area', 'It moves once dispatch approves it'], a: 0, e: 'An out-of-service vehicle can\'t move until the condition is fixed, unless the rules allow a specific move (for example, towing it, or an inspector authorizing it). Driving 3 miles, or leaving once the inspector has gone, is a serious violation. Dispatch can\'t override it.' },
            { t: 'scenario', q: 'Why send safety a photo of a clean inspection?', o: ['Clean inspections help the company record', 'Safety must approve each clean result', 'It replaces the truck\'s annual inspection', 'Drivers are paid a bonus for each one'], a: 0, e: 'Inspections with no violations count in the company\'s favor in its safety data, so safety wants the record. Safety doesn\'t approve each result, it doesn\'t replace the annual inspection, and drivers aren\'t paid per clean inspection.' },
            { t: 'wwyd', q: 'The driver thinks the inspector made a mistake. You:', o: ['Note why and pass it to safety', 'Coach the driver to argue with the inspector', 'Tell the driver to leave once it\'s done', 'Tell the driver the report can\'t be changed'], a: 0, e: 'Note why the driver thinks it is wrong and pass it to safety, who can challenge real errors through DataQs later. Arguing at the roadside doesn\'t help, an out-of-service truck may not move, and reports can be corrected.' },
            { t: 'scenario', q: 'A driver is put out of service for an expired medical card. The truck is fine. What happens to the truck?', o: ['Another qualified driver may drive it', 'It is towed to the nearest shop', 'It stays put until the card is renewed', 'The same driver may take it to the yard'], a: 0, e: 'A driver out-of-service order applies to the driver, not the truck. Safety and dispatch can send a qualified relief driver. The truck needs no tow, and the same driver can\'t drive it until safety clears them.' },
            { t: 'mc', q: 'Within how many days of the inspection must the carrier sign the report to certify an OOS repair?', o: ['15 days', '30 days', '7 days', '60 days'], a: 0, e: 'Under 396.9 the carrier signs the report to certify the repair within 15 days of the inspection (and returns it if the state asks). That is why the night note needs the invoice and the photo, and "OOS repair: tell safety" at the top.' }
          ],
          takeaways: ['Clean, violations, or out of service: three different responses.', 'Truck OOS: fix it where it is or tow it. Driver OOS: safety and dispatch plan.', 'Get a photo of every page for safety.', 'An OOS truck doesn\'t move: not to the shop, not when the inspector leaves.', 'Disputes go to safety, not the roadside. OOS repairs need safety\'s sign-off within 15 days of the inspection.'],
          tips: ['Ask the driver to read the report\'s "out of service" box aloud if the photo is unclear.', 'Keep a list of road service vendors that will come to the scales on your main routes.', 'Give the driver a call-back time; inspections feel endless from the cab.'],
          mistakes: ['Telling a driver to move an OOS truck "just to the shop".', 'Coaching a driver to argue with the inspector.', 'Forgetting to flag an OOS repair for safety\'s 15-day sign-off.']
        }
      ]
    },
    /* ---------------- M5 ---------------- */
    {
      id: 'm5', title: 'Running the Whole Night', summary: 'Ranking a mixed queue and reviewing your own cases.',
      lessons: [
        {
          id: 'l1', title: 'Ranking a Mixed Queue', minutes: 18,
          objectives: ['Rank cases from different departments by danger, legal clocks, unsafe trucks, loads and cost', 'Spot hidden deadlines that change a case\'s rank', 'Hold callers who must wait, safely and briefly', 'Explain your order to a team leader in one call'],
          body: [
            `On a busy night, calls from maintenance, safety and dispatch arrive together. The phone rings in one order; the cases need another. Rank them in this order, then by cost and delivery.`,
            { flow: ['Danger to people', 'Legal clocks', 'Unsafe trucks', 'Loads at risk', 'Cost and comfort'], hl: [0] },
            { accordion: [
              { title: '1. Danger to people', text: 'Injury, fire, a truck in a lane, a medical problem, a threat, a driver exposed to extreme cold or heat. **Why first:** minutes matter, and nobody else on the call can fix it.' },
              { title: '2. Legal clocks that run out', text: 'Post-accident testing windows (8 hours for alcohol, 32 for drugs, from the crash), an OOS truck that needs a repair plan, a driver about to run out of hours on a shoulder. **Why second:** a missed clock can\'t be fixed later.' },
              { title: '3. Unsafe trucks someone may try to drive', text: 'A driver with an air leak who wants to keep going, a bulged tire on a truck that is "nearly at the yard". **Why third:** if you don\'t act, the truck may move.' },
              { title: '4. Loads at risk', text: 'Reefer temperature climbing, a delivery appointment that will be missed. **Why fourth:** money and customers, but no one is hurt if it takes 20 minutes.' },
              { title: '5. Cost and comfort', text: 'Repairs that can wait, quotes, paperwork, a cab heater on a mild night. **Why last:** important, but nothing gets worse in the next hour.' }
            ] },
            { h: 'Hidden deadlines' },
            `Some cases look minor until you ask one more question. These move a case up the queue:`,
            { ul: [
              '**"I barely touched it"** becomes a crash with a testing clock if someone went to hospital or a car was towed.',
              '**A reefer alarm** becomes urgent if the reefer\'s own fuel is low or the box is climbing fast with frozen food.',
              '**A tire call** becomes a danger call if the truck is on a narrow shoulder or a bend.',
              '**A driver waiting for a repair** becomes a hours problem if the repair ends after their 14-hour window.',
              '**Weather**: a minor case in clear weather becomes a danger case when snow closes in or temperatures drop far below freezing.'
            ] },
            { h: 'Four calls in ten minutes' },
            { timeline: [
              { title: '03:00 · Reefer alarm, TR-9012', text: 'Box 6°F above set point, loaded with produce, truck stop. **Rank 4**: load at risk, nobody in danger.', owner: 'Loads at risk' },
              { title: '03:02 · Mirror quote, T-404', text: 'Shop wants approval for a $310 mirror. **Rank 5**: can wait.', owner: 'Cost' },
              { title: '03:05 · Air leak, T-1189', text: 'Brake pressure dropping, driver "nearly at the yard" and wants to keep going. **Rank 3**: unsafe truck that may move.', owner: 'Unsafe truck' },
              { title: '03:08 · Crash, T-2902', text: 'Low-speed crash at 02:55, other driver taken to hospital to be checked. **Rank 1-2**: possible injury and a testing clock.', owner: 'Danger and clock' }
            ] },
            `The coordinator took the crash first (safety on-call, time recorded), then told the T-1189 driver to stay parked and called the maintenance on-call with both the air leak and the reefer in one call, then the mirror quote.`,
            { h: 'Holding a caller who must wait' },
            `When you are on a higher-ranked case, the next caller still needs to be safe while they wait. Take 20 seconds: check danger, give one instruction and a call-back time.`,
            { dialog: [['You', 'Night desk. I\'m on an emergency right now. Are you safe, and is anyone hurt?'], ['Driver', 'Yeah, I\'m fine. Reefer\'s alarming, I\'m at the truck stop.'], ['You', 'Thanks. Leave the doors closed and the unit running. I\'ll call you back within 10 minutes. If anything changes, like smoke or the temperature jumping, call straight back.'], ['note', 'The coordinator writes "03:00 TR-9012 reefer alarm, call back 03:10" on the shift list and returns to the crash call.']] },
            { callout: { kind: 'tip', title: 'Say your order out loud', text: 'When you call a team leader with several cases, start with your ranking: "Three things, in this order…". It shows your reasoning and lets them change it quickly.' } },
            { h: 'Practise with sound' },
            `In the Call Desk, take [two calls at once](#/calldesk/ah-multi): a flat tire on the interstate, then a crash, then a vendor, while you are alone on the desk. Then try [the reefer alarm](#/calldesk/ah-reefer) as the call that must wait. For text practice, the [Daily drill](#/drill) mixes cases from every department.`,
            `**Go deeper:** handling several incidents at once is in [Several Incidents at Once](#/lesson/afhadvanced/m1/l1).`
          ],
          example: { title: 'The queue that reordered itself', text: 'At 01:10 a driver called about a dented trailer door after backing into a post: rank 5, a repair for the morning. The coordinator asked one more question, "Is the door still closing?" It wasn\'t, and the load was pharmaceuticals in a reefer. The case jumped to rank 4: load at risk, temperature at stake. One question changed the queue.' },
          practical: { title: 'Rank the queue', blocks: [
            { h: '1. Rank the queue' },
            { exercise: { type: 'order', prompt: 'Put these cases in order, first to last.', items: ['Driver reports chest pain', 'Crash 20 minutes ago, other car towed', 'Tire bulge, driver wants to keep driving', 'Reefer 5°F above set point, loaded', 'Shop quote for a cab heater'] } },
            { h: '2. Which tier?' },
            { exercise: { type: 'classify', prompt: 'Which tier does each case belong to?', categories: ['Danger to people', 'Legal clock', 'Unsafe truck', 'Load or cost'], items: [
              { text: 'Driver stranded at -20°F, heater dead', answer: 'Danger to people', why: 'Exposure to extreme cold is a danger case.' },
              { text: 'Crash 3 hours ago; safety not yet told', answer: 'Legal clock', why: 'The alcohol-test window closes 8 hours after the crash.' },
              { text: 'Driver with a low-air warning "nearly at the yard"', answer: 'Unsafe truck', why: 'A brake problem on a truck the driver may keep driving.' },
              { text: 'Delivery will miss its 06:00 appointment', answer: 'Load or cost', why: 'Dispatch replans; nobody is in danger.' },
              { text: 'Someone is trying the trailer doors at a truck stop', answer: 'Danger to people', why: 'A threat: the driver stays locked in and calls 911.' },
              { text: 'Truck out of service at a scale; no repair arranged yet', answer: 'Legal clock', why: 'An OOS truck needs a repair plan; it can\'t move.' }
            ] } },
            { h: '3. The hidden deadline' },
            { exercise: { type: 'multi', prompt: 'A driver reports "a small bump in a parking lot". Which answers would move this case up the queue? Select all that apply.', options: [
              { text: 'The other driver went to urgent care to get checked', correct: true, why: 'A possible injury treated away from the scene: safety and a testing clock.' },
              { text: 'The other car couldn\'t be driven and was towed', correct: true, why: 'A disabling tow can make it recordable.' },
              { text: 'Our driver got a ticket', correct: true, why: 'With an injury or a tow, a ticket can require testing.' },
              { text: 'The driver is annoyed about the delay', correct: false, why: 'Understandable, but it doesn\'t change the rank.' },
              { text: 'The bumper paint is scratched', correct: false, why: 'A repair detail for later.' }
            ] } },
            { h: '4. Hold the caller' },
            { exercise: { type: 'choose', prompt: 'You are on a crash call. A second driver calls about a reefer alarm. What do you say?', options: [
              { text: '"I\'m on an emergency. Are you safe? Keep the doors closed; I\'ll call back within 10 minutes."', correct: true, why: 'Danger check, one instruction, a call-back time. 20 seconds.' },
              { text: '"Call back later, I\'m busy."', correct: false, why: 'No danger check and no time: the driver doesn\'t know if anyone will help.' },
              { text: 'Put the crash on hold and deal with the reefer first', correct: false, why: 'The crash ranks higher: danger and a legal clock.' },
              { text: 'Let it ring until the crash call ends', correct: false, why: 'The second call could be the emergency. Answer, check danger, then hold.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'Which case comes first?', o: ['A driver with chest pain', 'A crash with a towed car', 'A reefer above set point', 'An air leak on a parked truck'], a: 0, e: 'Danger to people comes first: chest pain is a medical emergency. The crash has testing clocks running, the reefer has cargo at risk and the parked air leak is safe for now, so they follow in that order.' },
            { t: 'scenario', q: 'Why does a crash rank above a reefer alarm?', o: ['Testing time limits are running', 'Crashes usually cost more money', 'The reefer can be fixed in the morning', 'Safety calls are shorter to make'], a: 0, e: 'Legal clocks come before loads at risk: post-accident testing limits are already running. Cost, a morning fix or short calls aren\'t the reason.' },
            { t: 'wwyd', q: 'You have three cases for the same team leader. You:', o: ['Call once: your ranking, then the details', 'Call three times, one case each time', 'Send three messages and wait for the replies', 'Pick the easiest case and start with that'], a: 0, e: 'Call once: give your ranking first, then the details. Three calls or three messages take the team leader longer, and starting with the easiest case puts the most urgent one last.' },
            { t: 'scenario', q: 'An air leak on a truck parked at a truck stop, and an air leak on a truck whose driver wants to keep going. Which ranks higher?', o: ['The one the driver wants to keep driving', 'The one parked at the truck stop', 'They rank the same: both are air leaks', 'Whichever call came in first'], a: 0, e: 'Same defect, different risk: a truck that may move is an unsafe truck in action. The parked one is safe for now. Order of calls doesn\'t decide rank.' },
            { t: 'wwyd', q: 'A second call comes in while you are on a crash call. You:', o: ['Answer, check danger, give a call-back time', 'Let it ring until the crash call ends', 'Put the crash on hold to deal with it fully', 'Ask the crash driver to call back later'], a: 0, e: 'The second call could be the bigger emergency, so answer and check danger in 20 seconds. If it is lower-ranked, give one instruction and a call-back time, then return to the crash.' }
          ],
          takeaways: ['Danger, legal clocks, unsafe trucks, loads, then cost.', 'One more question can reveal a hidden deadline.', 'Hold waiting callers safely: danger check, one instruction, a call-back time.', 'Give your ranking first when escalating several cases.'],
          tips: ['Keep the five-tier ranking next to your shift list.', 'Write every held call on your list with its call-back time.', 'Group cases for the same on-call contact into one call.'],
          mistakes: ['Working cases in the order the phone rang.', 'Letting a second line ring because you\'re busy.', 'Ranking by how loud the caller is.']
        },
        {
          id: 'l2', title: 'Reviewing Your Own Cases', minutes: 16,
          objectives: ['Review your cases against a simple five-point checklist', 'Turn findings into one habit at a time', 'Spot gaps in your procedure and suggest improvements the right way', 'Correct a record without changing what happened'],
          body: [
            `The best night coordinators review a few of their own cases each week. It takes ten minutes and catches habits before they become problems: the question you keep forgetting, the approval you never time-stamp, the vendor who is always late.`,
            { h: 'Five checks' },
            { accordion: [
              { title: 'Danger', text: '**Did I check safety first on every call?** Look for calls where the first question was about the truck or the load, not the driver.' },
              { title: 'Facts', text: '**Could someone act on my note without calling me?** Unit numbers, place, times, vendor, quote, who decided.' },
              { title: 'Owners', text: '**Did each decision go to the person allowed to make it?** Money above my limit, safety decisions, delivery promises.' },
              { title: 'Clocks', text: '**Did I spot every time limit?** Testing windows, OOS repairs, vendor ETAs, promised call-backs, driver hours.' },
              { title: 'Loop', text: '**Was every repair proven and every case closed or handed over?** Invoice numbers, photos, safety told about OOS and crash repairs.' }
            ] },
            { h: 'A review, worked through' },
            `Here is a real-looking case note from a coordinator's week, and what the review found.`,
            { msg: { kind: 'note', title: 'Case note under review', text: '02:40 T-1752 deer strike I-80 EB. Driver OK. Headlight broken, some coolant on the ground. Towed to Valley Body, $850, approved. Safety told. Dispatch told load late.' } },
            { table: { head: ['Check', 'Finding'], rows: [
              ['**Danger**', 'Good: "Driver OK" first. Missing: flashers, triangles, where the truck stopped'],
              ['**Facts**', 'No mile marker, no trailer number, no time of the strike'],
              ['**Owners**', '"$850, approved": by whom? Over the $500 limit, so it must name the on-call manager'],
              ['**Clocks**', '"Safety told": when? A strike with a tow may be recordable'],
              ['**Loop**', 'No invoice number from the tow; not flagged for safety as crash damage']
            ] } },
            `The coordinator didn't rewrite the old note. They added a dated correction with the missing facts they could still find, and chose **one** habit for the next week: write "approved by (name) at (time)" on every approval.`,
            { h: 'One habit at a time' },
            `A review that finds five problems and tries to fix all five fixes none. Pick the one that matters most, practise it for a week, then review again.`,
            { callout: { kind: 'info', title: 'Learning, not blame', text: 'A case review looks for what to do better next time. Share what you find, including your own mistakes: that is how the procedure improves for everyone.' } },
            { h: 'Correcting a record' },
            { compare: {
              yes: { title: 'Correct it', items: ['Add a dated correction: "Correction 2026-12-09: tow approved by Pat (maint on-call) at 02:52, per call log."', 'Keep the original text as it was', 'Say where the new fact came from'] },
              no: { title: 'Never', items: ['Edit the old note so it looks right', 'Delete a note that shows a mistake', 'Add facts you don\'t actually know'] }
            } },
            { h: 'When the procedure has a gap' },
            `Sometimes the procedure doesn't cover a case, or makes a case harder. Don't invent a new rule on a live call. Handle the case safely, escalate, and afterwards write a short suggestion for your team leader: **what happened, what the gap was, what might help.**`,
            { msg: { kind: 'good', title: 'Suggestion to the team leader', text: 'What happened: two damage calls this week had no exact time of the incident.\nThe gap: the damage questions in our procedure don\'t ask for it, and post-accident testing limits run from that time.\nWhat might help: add "What time did it happen, exactly?" as the second question on the damage checklist.' } },
            { h: 'Practise' },
            `Take three Call Desk calls you've done, open your end-of-call score and the case note in the [call intake](#/tools/intake) tool, and run the five checks on each. The [Call Desk](#/calldesk) shows what you missed on every call: that is a review in itself.`,
            `**Go deeper:** quality on the night desk at team level is in the After-Hours Expert level.`
          ],
          example: { title: 'A gap found', text: 'Reviewing their week, a coordinator saw that two damage calls had no exact crash time. The procedure\'s damage questions didn\'t ask for it. They sent the team leader a three-line note; the question was added to the procedure the next week, and the coordinator\'s next review found the time on every damage call.' },
          practical: { title: 'Review it', blocks: [
            { h: '1. What would you change?' },
            { exercise: { type: 'choose', prompt: 'Reviewing a case, you see you sent a tow without checking if the truck could be fixed on the spot. The tow was approved. What do you do?', options: [
              { text: 'Note it and ask "can it be fixed here?" before every tow', correct: true, why: 'Turn the finding into a habit.' },
              { text: 'Nothing; the tow was approved, so it was fine', correct: false, why: 'Approved isn\'t the same as the best option.' },
              { text: 'Ask the team leader to stop approving tows', correct: false, why: 'The gap was in your questions, not the approval.' },
              { text: 'Remove the tow from the case so it isn\'t reviewed', correct: false, why: 'Records stay as they happened.' }
            ] } },
            { h: '2. Which check caught it?' },
            { exercise: { type: 'classify', prompt: 'Each finding comes from one of the five checks. Which one?', categories: ['Danger', 'Facts', 'Owners', 'Clocks', 'Loop'], items: [
              { text: 'First question on the call was "is the load OK?"', answer: 'Danger', why: 'Safety should come first.' },
              { text: 'Note says "the truck on 80" with no unit number', answer: 'Facts', why: 'The next person can\'t act on it.' },
              { text: 'You approved $900 with a $500 limit', answer: 'Owners', why: 'Money above your limit belongs to someone else.' },
              { text: 'Safety was told about a tow-away crash 9 hours later', answer: 'Clocks', why: 'The alcohol-test window had closed.' },
              { text: 'OOS repair closed with no invoice number', answer: 'Loop', why: 'Safety can\'t sign the report without proof.' }
            ] } },
            { h: '3. Correct the record' },
            { exercise: { type: 'choose', prompt: 'Your review finds a note that says "approved" with no name. The call log shows Pat approved it at 02:52. What do you do?', options: [
              { text: 'Add a dated correction naming Pat and 02:52, citing the call log', correct: true, why: 'The original stays; the new fact and its source are added.' },
              { text: 'Edit the old note to add "by Pat at 02:52"', correct: false, why: 'Editing an old note changes the record. Add a correction instead.' },
              { text: 'Leave it, since the approval happened', correct: false, why: 'An approval nobody can trace is a gap auditors will find.' },
              { text: 'Delete the note and write a new one', correct: false, why: 'Deleting records hides what happened.' }
            ] } },
            { h: '4. A good suggestion' },
            { exercise: { type: 'multi', prompt: 'You found a gap in the procedure. Which belong in your suggestion to the team leader? Select all that apply.', options: [
              { text: 'What happened, briefly', correct: true, why: 'The team leader needs the case.' },
              { text: 'What the gap in the procedure was', correct: true, why: 'The specific missing step.' },
              { text: 'What might help', correct: true, why: 'A concrete idea makes it easy to act on.' },
              { text: 'Who else on the team makes the same mistake', correct: false, why: 'Suggestions improve the procedure, not point at colleagues.' },
              { text: 'A new rule you started using on live calls', correct: false, why: 'Don\'t invent rules on calls; suggest, then follow the updated procedure.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'What is the purpose of reviewing your own cases?', o: ['Finding habits to fix before they cause problems', 'Proving you worked hard during the shift', 'Finding the mistakes made by the drivers you helped', 'Deleting notes that are no longer needed'], a: 0, e: 'Review is for learning: find your own habits to fix before they cause a problem. It isn\'t to prove effort, to blame drivers or to delete notes.' },
            { t: 'scenario', q: 'The procedure doesn\'t cover a case on a live call. What do you do?', o: ['Handle it safely, escalate, suggest a fix later', 'Write a new rule for the case yourself', 'Hand the case over to the next shift to handle', 'Use the procedure from a past job you had'], a: 0, e: 'Handle it safely now, escalate to your team leader, and suggest a fix to the procedure afterwards. You can\'t write your own rule, the next shift needs it handled now, and an old job\'s procedure doesn\'t apply here.' },
            { t: 'wwyd', q: 'Your review finds a mistake you made last week. You:', o: ['Tell your team leader and fix the habit', 'Keep it to yourself unless someone asks', 'Change the old case note so it looks correct', 'Wait to see whether anyone notices it'], a: 0, e: 'Tell your team leader and fix the habit: sharing it improves the procedure. Keeping quiet or waiting to be found out repeats the mistake, and changing an old note to look correct falsifies the record.' },
            { t: 'scenario', q: 'Your review finds five problems. What is the best next step?', o: ['Pick the one that matters most and practise it', 'Fix all five at once on the next shift', 'Wait until the next review to decide', 'Ask a colleague to fix them for you'], a: 0, e: 'One habit at a time sticks; five at once usually means none. Pick the most important, practise it for a week, then review again. Waiting or handing it to someone else changes nothing.' },
            { t: 'mc', q: 'How do you add a missing fact to an old case note?', o: ['A dated correction, keeping the original', 'Edit the original text so it reads well', 'Delete the old note and write a new one', 'Tell the team verbally, not in writing'], a: 0, e: 'Add a dated correction with the new fact and its source, and leave the original as it was. Editing or deleting changes the record; a verbal note leaves no trace.' }
          ],
          takeaways: ['Review a few cases each week: danger, facts, owners, clocks, loop.', 'Fix one habit at a time.', 'Correct records with dated additions; never edit or delete the original.', 'Don\'t invent rules on live calls; suggest fixes afterwards: what happened, the gap, what might help.', 'Share mistakes: that is how the procedure improves.'],
          tips: ['Pick one case from your busiest night each week to review.', 'Keep a list of the habits you\'re working on, one per week.', 'Use the Call Desk score as a quick review of practice calls.'],
          mistakes: ['Editing an old case note instead of adding a correction.', 'Trying to fix every finding at once.', 'Inventing a new rule mid-call instead of escalating.']
        }
      ]
    }
  ],
  final: { id: 'msahadvanced-final', kind: 'exam', title: 'Advanced Final: A Night Across Departments', minutes: 20 }
};
TRACKS.push(MSAH_ADV);
