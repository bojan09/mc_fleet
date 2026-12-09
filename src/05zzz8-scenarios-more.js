/* ===========================================================================
   MORE SCENARIOS — every department now has at least 5 message scenarios.
   Safety & Compliance, Maintenance & Safety After-Hours and Dispatch had
   none; After-Hours had two. Senders, fleets and numbers are fictional.
   One option per scenario is 'best'; the order is shuffled on screen.
   =========================================================================== */
SCENARIOS.push(
  /* ---------- Safety & Compliance ---------- */
  { id: 'saf-early-start', dept: 'safety', title: 'Start the new driver today?', cat: 'Driver files', level: 'Beginner', from: 'Operations manager', message: 'The new driver is here. Road test is booked for Thursday but I need this driver on a load today. Can you OK it?', ctx: ['DQ file: road test missing', 'Clearinghouse query: done, clear', 'Medical card: valid'],
    options: [
      { text: 'Not today. A road test or an accepted equivalent has to be on file before the first load. Can the trainer do it this morning? Then the driver can leave after lunch.', grade: 'best', fb: 'A clear no with a fast fix. The rule is simple: no CMV driving until the road test or accepted equivalent is on file (49 CFR 391.31).' },
      { text: 'OK, as long as the road test happens Thursday.', grade: 'poor', fb: 'The driver would be unqualified until Thursday. Every load before that is a violation.' },
      { text: 'Only if a trainer rides along today.', grade: 'ok', fb: 'Closer, and a trainer helps, but the road test still has to be done and recorded before the driver drives.' },
      { text: 'Send me the paperwork and I\'ll date the road test today.', grade: 'poor', fb: 'Dating a test that did not happen is falsifying a record.' }
    ] },
  { id: 'saf-post-test', dept: 'safety', title: 'Test the driver after the crash?', cat: 'Drug & alcohol', level: 'Advanced', from: 'Night desk', message: 'T-1810 rear-ended a car at a light, 18:40. Car towed away, nobody hurt. Police gave our driver a ticket. Do we need a test?', ctx: ['18:40 crash', 'Tow: disabling damage', 'Citation: our driver', 'Now: 19:05'],
    options: [
      { text: 'Yes. A disabling-damage tow plus a citation to our driver means alcohol and drug tests. Book the collector now: alcohol within 2 hours (by 20:40), drug within 32 hours.', grade: 'best', fb: 'Without a fatality, testing is required when there is a disabling-damage tow or an injury treated away from the scene, and the CMV driver got a citation (49 CFR 382.303).' },
      { text: 'No, nobody was hurt.', grade: 'poor', fb: 'Injury is only one trigger. The tow plus the citation is enough.' },
      { text: 'Yes, but tomorrow morning is fine.', grade: 'ok', fb: 'Right decision, wrong timing. The alcohol test should be done within 2 hours; after 8 hours it can no longer be done.' },
      { text: 'Only if the driver seems impaired.', grade: 'poor', fb: 'Post-accident testing is based on the event, not on how the driver looks. Reasonable suspicion is a different rule.' }
    ] },
  { id: 'saf-hos-edit', dept: 'safety', title: 'Fix my log for me', cat: 'Hours of service', level: 'Beginner', from: 'Driver · T-1822', message: 'My ELD says I drove 11.5 hours yesterday but I was stuck in traffic the last part. Can you edit it to 11 so I don\'t get a violation?', ctx: ['ELD shows 11.5 h driving', 'Traffic delay on I-20'],
    options: [
      { text: 'I can\'t change driving time that happened. Add a note explaining the traffic, and I\'ll check if the adverse driving conditions rule applies to your trip.', grade: 'best', fb: 'Driving time recorded by the ELD stays. Unexpected adverse conditions can allow up to 2 extra hours if the rule\'s conditions are met, so check it honestly; do not edit it away.' },
      { text: 'Sure, half an hour is nothing.', grade: 'poor', fb: 'Editing real driving time to hide a violation is falsification.' },
      { text: 'Nothing can be done, you have a violation.', grade: 'ok', fb: 'Maybe, but the adverse conditions exception might apply. Check before closing it.' },
      { text: 'Log the last 30 minutes as yard moves.', grade: 'poor', fb: 'Yard moves are for private property moves. Using them to hide road driving is falsification.' }
    ] },
  { id: 'saf-csa-dispute', dept: 'safety', title: 'A violation that is not ours', cat: 'CSA', level: 'Expert', from: 'Safety analyst', message: 'Our inspection list shows a speeding violation on T-1840 in a state where we never ran that truck. It\'s hurting our Unsafe Driving score.', ctx: ['Inspection date: Mar 3', 'T-1840 on Mar 3: in the shop, work order on file'],
    options: [
      { text: 'Request a data review through the official FMCSA data challenge system, with the shop work order and ELD records proving where T-1840 was that day.', grade: 'best', fb: 'Wrong data can be challenged through the official data review process. Evidence like the work order and ELD history is what gets it corrected.' },
      { text: 'Leave it; it will drop off in two years.', grade: 'poor', fb: 'A wrong violation keeps hurting the score for its whole life. Fix it now.' },
      { text: 'Call the state police and complain.', grade: 'ok', fb: 'The state may need to correct it, but the official data review request is the right route and tracks the result.' },
      { text: 'Tell customers our score is wrong.', grade: 'poor', fb: 'Fix the data first. Talking about it without fixing it helps nobody.' }
    ] },
  { id: 'saf-near-miss', dept: 'safety', title: 'A near miss report', cat: 'Safety culture', level: 'Advanced', from: 'Driver · T-1855', message: 'Almost hit a worker in the customer yard. They walked out behind my trailer while I was backing. No one hurt. Do I need to report it?', ctx: ['Customer: Delta Paper DC (fictional)', 'No injury, no damage'],
    options: [
      { text: 'Yes, and thank you for telling me. I\'ll log it as a near miss and ask the customer about their yard walkways and backing rules.', grade: 'best', fb: 'Near misses show where the next crash will happen. Thanking the driver keeps reports coming, and the customer can fix the yard.' },
      { text: 'No, nothing happened.', grade: 'poor', fb: 'Near misses are the cheapest lessons. Ignoring them wastes the warning.' },
      { text: 'Yes, and you need backing training.', grade: 'ok', fb: 'The report is right, but jumping to blame discourages future reports. Look at the yard first.' },
      { text: 'Only if the customer complains.', grade: 'poor', fb: 'Safety reporting should not depend on who complains.' }
    ] },

  /* ---------- Maintenance & Safety After-Hours ---------- */
  { id: 'msah-dvir-go', dept: 'msah', title: 'Can I go with this defect?', cat: 'DVIR', level: 'Beginner', from: 'Driver · T-1901', message: 'Pre-trip: one of the trailer brake lights is out. My load is due at 07:00. Can I just go and fix it later?', ctx: ['04:10', 'Night shop: 1 tech on site'],
    options: [
      { text: 'No, a brake light is a safety item. Bring it to the shop door; the tech can swap the bulb in a few minutes. I\'ll tell dispatch you might be 15 minutes late.', grade: 'best', fb: 'Required lights must work before the truck leaves, and a bulb is a quick fix. Dispatch can manage a short delay.' },
      { text: 'Yes, fix it at the first stop.', grade: 'poor', fb: 'Driving with a reported safety defect is not allowed, and other drivers cannot see the truck braking.' },
      { text: 'Write it on the DVIR and go.', grade: 'poor', fb: 'Writing it down does not make it safe. It must be repaired and certified.' },
      { text: 'Ask the day shop in the morning.', grade: 'ok', fb: 'The day shop is too late for a 07:00 delivery, and the night tech can fix it now.' }
    ] },
  { id: 'msah-tire-call', dept: 'msah', title: 'A tire at 02:00', cat: 'Road service', level: 'Beginner', from: 'Driver · T-1915', message: 'Front tire on the tractor is low and losing air. I\'m at a truck stop. Should I keep going slowly?', ctx: ['Steer tire', 'Truck stop with tire shop: closed until 06:00', 'Load: dry, due 14:00'],
    options: [
      { text: 'Stay parked. A steer tire losing air is a safety risk. I\'ll call a 24-hour road service to fix it there and update dispatch.', grade: 'best', fb: 'A steer tire failure can cause loss of control. Parked safely, a road service can fix it, and the 14:00 load has time.' },
      { text: 'Go slowly, it\'s only a little low.', grade: 'poor', fb: 'A leaking steer tire can fail suddenly, at any speed.' },
      { text: 'Wait until the shop opens at 06:00.', grade: 'ok', fb: 'Safe, and maybe cheaper, but a road service now protects the schedule. Check the cost with the approver if needed.' },
      { text: 'Air it up and keep going.', grade: 'poor', fb: 'The tire is losing air. It will be low again soon, on the highway.' }
    ] },
  { id: 'msah-smoke', dept: 'msah', title: 'Smoke from the wheel', cat: 'Emergency', level: 'Beginner', from: 'Driver · T-1922', message: 'There\'s smoke coming from my trailer wheel and a burning smell. I\'m on the shoulder.', ctx: ['22:50', 'Loaded with paper products'],
    options: [
      { text: 'Get out on the side away from traffic and move away from the trailer. If you see flames, call 911 now. Don\'t touch the wheel. I\'ll send road service.', grade: 'best', fb: 'A hot wheel end can catch fire, and paper burns fast. Driver safety first, 911 for any flames, then the repair.' },
      { text: 'Pour water on it and keep going.', grade: 'poor', fb: 'Water on a very hot hub can be dangerous, and the cause is still there.' },
      { text: 'Drive to the next exit and check it there.', grade: 'poor', fb: 'Driving keeps heating the wheel end and can start a fire.' },
      { text: 'Wait 30 minutes for it to cool, then call me back.', grade: 'ok', fb: 'Waiting away from the trailer is sensible, but road service should be on the way now, and 911 if there are flames.' }
    ] },
  { id: 'msah-hours-repair', dept: 'msah', title: 'Repair finished, hours nearly gone', cat: 'Hours of service', level: 'Advanced', from: 'Driver · T-1930', message: 'They fixed the air line. I have 50 minutes of driving left and the delivery is 70 minutes away. I\'ll just push it.', ctx: ['01:20', 'Delivery: 06:00'],
    options: [
      { text: 'Please don\'t. Drive to a safe parking spot within your hours or rest there, and I\'ll tell dispatch now so the delivery can move or a relief driver can go.', grade: 'best', fb: 'Driving past the limit is a violation, and pushing a driver to do it is coercion. Dispatch handles the delivery.' },
      { text: 'OK, it\'s only 20 minutes over.', grade: 'poor', fb: 'Any time over is a violation, and fatigue is real at 01:00.' },
      { text: 'Log some of the shop wait as off duty.', grade: 'poor', fb: 'Waiting at a shop is usually on-duty time unless the driver is truly relieved of all duty. Changing it to fit is falsification.' },
      { text: 'Your choice.', grade: 'ok', fb: 'Leaves the driver alone with the pressure. Say clearly not to drive over, and handle the delivery.' }
    ] },
  { id: 'msah-injury-yard', dept: 'msah', title: 'A cut hand in the yard', cat: 'Injury', level: 'Advanced', from: 'Yard driver', message: 'Cut my hand on a trailer door latch. It\'s bleeding a fair bit. I wrapped it. Can I finish my shift?', ctx: ['03:40', 'Your yard', 'No supervisor on site'],
    options: [
      { text: 'Stop work and press on the wound. If the bleeding doesn\'t slow, call 911. Otherwise I\'ll get you to urgent care. I\'ll fill in the incident report and tell the on-call manager.', grade: 'best', fb: 'Care first. A deep cut may need stitches. Then the report and the manager, as the injury process requires.' },
      { text: 'Finish the shift and see a doctor tomorrow.', grade: 'poor', fb: 'An untreated deep cut can get infected or need stitches that cannot wait.' },
      { text: 'Use the first aid kit and carry on.', grade: 'ok', fb: 'Fine for a small cut, but this one is bleeding a fair bit. Check it properly first.' },
      { text: 'Don\'t report it, it\'s minor.', grade: 'poor', fb: 'All work injuries should be reported. Small ones can become claims later.' }
    ] },

  /* ---------- Dispatch (Operations department) ---------- */
  { id: 'dsp-load-fit', dept: 'operations', title: 'The load that does not fit', cat: 'Dispatch', level: 'Beginner', from: 'Sales rep', message: 'Customer needs a pickup at 16:00 today, 600 miles to deliver tomorrow 08:00. Put Lina on it, Lina is free.', ctx: ['Lina: 6 h driving left today', 'Trip: ~10.5 h driving'],
    options: [
      { text: 'Lina can\'t cover it alone by 08:00. Options: a team, or a later delivery around 14:00. Which should I offer the customer?', grade: 'best', fb: '10.5 hours of driving with 6 left today and a 10-hour break means arriving around midday. Give sales the facts and real options.' },
      { text: 'Sure, she\'ll make it.', grade: 'poor', fb: 'Lina cannot, legally. Promising it sets up a violation or a failed delivery.' },
      { text: 'No, we can\'t do it.', grade: 'ok', fb: 'Honest, but there may be a way: a team or a later appointment.' },
      { text: 'She can drive tonight and log it tomorrow.', grade: 'poor', fb: 'Falsification, and coercion if you suggest it.' }
    ] },
  { id: 'dsp-weather-stop', dept: 'operations', title: 'The driver stops for snow', cat: 'Dispatch', level: 'Beginner', from: 'Driver · T-2005', message: 'Snow is heavy and trucks are in the ditch. I\'m parking at the next exit.', ctx: ['Load due 09:00', '110 miles left'],
    options: [
      { text: 'Good call. Stay safe. I\'ll tell the customer now and we\'ll set a new time once the roads clear.', grade: 'best', fb: 'The driver decides when it is unsafe to drive (49 CFR 392.14). Your job is the customer and the plan.' },
      { text: 'Can you try to get a bit further?', grade: 'poor', fb: 'Pressuring a driver to keep going in hazardous conditions is coercion.' },
      { text: 'OK, but call me every hour.', grade: 'ok', fb: 'Support is right; hourly calls wake a resting driver. Agree on a check-in time instead.' },
      { text: 'The customer will be angry.', grade: 'poor', fb: 'Adds pressure. The customer is your problem, not the driver\'s.' }
    ] },
  { id: 'dsp-detention', dept: 'operations', title: 'Stuck at the shipper', cat: 'Dispatch', level: 'Advanced', from: 'Driver · T-2018', message: 'Checked in at 07:50 for an 08:00 appointment. It\'s 09:55 and they haven\'t started loading.', ctx: ['Rate con: detention after 2 free hours, notice before free time ends'],
    options: [
      { text: 'Thanks. I\'m emailing the broker now before 10:00 with your check-in time. Please make sure in and out times are on the BOL.', grade: 'best', fb: 'Notice before free time ends and times on the BOL protect the detention claim, as the rate confirmation requires.' },
      { text: 'Just wait, they\'ll load you eventually.', grade: 'ok', fb: 'True, but without notice the detention claim can be refused.' },
      { text: 'Leave and go to the next load.', grade: 'poor', fb: 'Leaving without approval can cost the load and a cancellation dispute.' },
      { text: 'Go tell the dock manager to hurry up.', grade: 'poor', fb: 'Arguing at the dock helps nobody. Work through the broker.' }
    ] },
  { id: 'dsp-home-time', dept: 'operations', title: 'Home time or the big load?', cat: 'Dispatch', level: 'Advanced', from: 'Fleet manager', message: 'Great paying load for Raj tomorrow, but it goes the wrong way from home. Home time was promised for Friday. Your call.', ctx: ['Raj: 12 days out', 'Promised home Friday'],
    options: [
      { text: 'Keep the promise. I\'ll look for a load heading toward Raj\'s home for tomorrow and give the big load to another driver or a partner carrier.', grade: 'best', fb: 'Broken home-time promises are a top reason drivers leave. A replacement driver costs far more than one good load.' },
      { text: 'Give Raj the load and promise next week.', grade: 'poor', fb: 'Breaks trust. Drivers remember who keeps their word.' },
      { text: 'Ask Raj, and mention how much the company needs it.', grade: 'ok', fb: 'Asking is fair, but adding pressure makes it not a real choice.' },
      { text: 'Turn down the load entirely.', grade: 'ok', fb: 'Keeps the promise, but another driver or a partner might have covered it.' }
    ] },
  { id: 'dsp-eld-down', dept: 'operations', title: 'The ELD stopped working', cat: 'Dispatch', level: 'Expert', from: 'Driver · T-2040', message: 'My ELD screen is dead. Can I keep driving?', ctx: ['Mid-trip', '2 days from home'],
    options: [
      { text: 'Yes, on paper logs for now. Note the malfunction, rebuild your logs on paper (today, plus the past 7 days if the device can\'t show them), and I\'ll report it and get it fixed within 8 days.', grade: 'best', fb: 'When an ELD malfunctions, the driver keeps paper records, notes the malfunction, and the carrier must fix or replace it within 8 days unless an extension is granted.' },
      { text: 'Stop until it\'s fixed.', grade: 'ok', fb: 'Safe but unnecessary. Paper logs are allowed while it is repaired.' },
      { text: 'Drive and don\'t log anything until it\'s fixed.', grade: 'poor', fb: 'Hours must be recorded at all times. No log is a serious violation.' },
      { text: 'Use your phone\'s notes app.', grade: 'poor', fb: 'Not a proper record of duty status. Use paper logs in the required format.' }
    ] },

  /* ---------- After-Hours ---------- */
  { id: 'ah-lost-driver', dept: 'afterhours', title: 'The driver who went quiet', cat: 'After-Hours', level: 'Beginner', from: 'Tracking system', message: 'T-2101 has not moved for 3 hours at a rest area. Driver missed the 01:00 check-in and isn\'t answering.', ctx: ['04:00', 'Driver on a 10-hour break? Plan says no'],
    options: [
      { text: 'Call twice more, then ask local police or the rest area for a welfare check at the GPS location, and tell the on-call manager.', grade: 'best', fb: 'A silent driver off plan can mean a medical problem. A welfare check is the right step after a few tries.' },
      { text: 'Assume they\'re asleep and check in the morning.', grade: 'poor', fb: 'If it is a medical emergency, hours matter.' },
      { text: 'Text and wait for a reply.', grade: 'ok', fb: 'Worth a try, but with a missed check-in, do not wait long before escalating.' },
      { text: 'Send another driver to wake them.', grade: 'poor', fb: 'Slow and puts another driver on the road at night. Use a welfare check.' }
    ] },
  { id: 'ah-fuel-card', dept: 'afterhours', title: 'Fuel card declined at night', cat: 'After-Hours', level: 'Beginner', from: 'Driver · T-2114', message: 'Card declined at the pump, I\'m almost empty. Can you give me the card number of someone else\'s card?', ctx: ['23:30', 'Fuel: about 20 miles left'],
    options: [
      { text: 'Never share card numbers. I\'ll check why yours declined (limit, location, PIN) and fix it with the card provider\'s 24-hour line, or get an approved one-time code from the on-call approver.', grade: 'best', fb: 'Card numbers are like cash. The usual reasons are limits or blocks that the provider can clear at night.' },
      { text: 'Use mine, here\'s the number.', grade: 'poor', fb: 'Sharing card numbers breaks security rules and creates fraud risk.' },
      { text: 'Pay yourself and claim it back.', grade: 'ok', fb: 'Works in a pinch if policy allows, but fix the card first; drivers should not carry company costs.' },
      { text: 'Wait until morning.', grade: 'poor', fb: 'Leaves a driver nearly empty all night when the provider can help now.' }
    ] },
  { id: 'ah-angry-customer', dept: 'afterhours', title: 'An angry receiver at 05:00', cat: 'After-Hours', level: 'Advanced', from: 'Receiver · night dock', message: 'Your driver is 2 hours late and we close the dock at 06:00. If the truck is not here we refuse the load!', ctx: ['Truck ETA: 05:40', 'Delay: earlier breakdown, repaired'],
    options: [
      { text: 'I\'m sorry. The truck had a breakdown and is now 40 minutes away, arriving 05:40. Can you keep a door open for the truck until 06:00? If not, what is the first slot tomorrow?', grade: 'best', fb: 'Apologize, give the facts and a real ETA, and ask for options. Calm and specific works best.' },
      { text: 'Tell the driver to speed up, we\'re close.', grade: 'poor', fb: 'Never trade safety for a dock time.' },
      { text: 'That\'s not our fault, the truck broke.', grade: 'ok', fb: 'True, but defensive. Focus on the solution.' },
      { text: 'Hang up and call the customer service team in the morning.', grade: 'poor', fb: 'The decision happens in the next hour; act now.' }
    ] }
);
