/* ===========================================================================
   Decision trees for Safety, After-Hours and Track & Trace, and practice
   scenarios for Track & Trace. Every rule and number here is one the
   matching track teaches:
   - Safety: 911 first, 390.5 accident definition, tell safety at once,
     post-accident testing time limits (382.303: alcohol within 2 hours,
     attempts stop at 8; drug attempts stop at 32), facts not fault.
   - After-Hours: "what happens if nobody acts until working hours?", loaded
     reefer facts, approval by the after-hours team leader or the maintenance
     team leader, case notes and the morning handoff.
   - Track & Trace: compare with the plan first, the example dark-truck
     ladder (shorter for high-value freight), ETAs with time zone, 392.80,
     POD, fictitious pickup and double-brokering signs, Carmack timelines.
   All companies, people, units and loads are fictional.
   =========================================================================== */
Object.assign(TREES, {
  'saf-crash': { id: 'saf-crash', dept: 'safety', title: 'A crash call at 23:00', level: 'Beginner', intro: 'A driver calls the night line after a crash. Work through what safety needs, in order.', start: 'n1', nodes: {
    n1: { text: 'Driver T-418: "A car hit my trailer at a light. The other driver says their neck hurts." What first?', choices: [
      { label: 'Is anyone hurt badly? Make sure 911 is called, then flashers and warning devices out', next: 'n2' },
      { label: 'Ask who was at fault so you can write it down', next: 'x1' }
    ] },
    x1: { end: true, outcome: 'bad', title: 'Wrong first question', text: 'People come first: 911 when anyone may be hurt. Fault is for the police and insurers, and guessing it in writing can hurt the claim later.' },
    n2: { text: 'Police and an ambulance are on the way. The car will need a tow. Is this an accident under 390.5?', choices: [
      { label: 'Yes: a tow for disabling damage is enough, and a treated injury would count too', next: 'n3' },
      { label: 'No: nobody died, so it is only an incident', next: 'x2' }
    ] },
    x2: { end: true, outcome: 'bad', title: 'Missed a recordable crash', text: '390.5 counts a fatality, an injury treated away from the scene, or disabling damage that needs a tow. Any one of the three is enough.' },
    n3: { text: 'The officer issues the truck driver a citation. When does the safety on-call hear about it?', choices: [
      { label: 'Now, by phone: post-accident tests have time limits and safety decides what applies', next: 'n4' },
      { label: 'In the morning report, so you don\'t wake anyone', next: 'x3' }
    ] },
    x3: { end: true, outcome: 'bad', title: 'Test window lost', text: 'Alcohol tests should be done within 2 hours and attempts stop at 8; drug tests stop at 32. A morning call can miss all of it.' },
    n4: { text: 'Safety says a test is needed and arranges the collection site. What do you record while you wait?', choices: [
      { label: 'Times, location, police report number, names, photos taken and who you called, without opinions', next: 'g1' },
      { label: 'Your view of who caused it, so the morning team has the full picture', next: 'w1' }
    ] },
    g1: { end: true, outcome: 'good', title: 'Handled right', text: 'People safe, crash recognized, safety told at once, and a factual record that supports the register, the test and any claim.' },
    w1: { end: true, outcome: 'warn', title: 'Right steps, risky note', text: 'Everything happened in time, but opinions about fault in a case note can be used against the company. Record facts only.' }
  } },
  'ah-reefer': { id: 'ah-reefer', dept: 'afterhours', title: 'A loaded reefer alarms at 01:10', level: 'Beginner', intro: 'A reefer alarm comes in on the night desk. Decide whether it can wait, and who decides.', start: 'n1', nodes: {
    n1: { text: 'Driver T-330: "Reefer\'s beeping, says alarm." What do you ask first?', choices: [
      { label: 'Is the trailer loaded? Set point, box temperature now, is the unit running, any code, reefer fuel', next: 'n2' },
      { label: 'Which vendor they would like you to send', next: 'x1' }
    ] },
    x1: { end: true, outcome: 'bad', title: 'Vendor before facts', text: 'Without the reefer facts you can\'t tell whether this can wait, and the leader can\'t decide on a vendor or a cost.' },
    n2: { text: 'Loaded frozen, set 0°F, box 12°F and rising, unit shut down with a code. Fuel tank is half full. Can it wait?', choices: [
      { label: 'No: a loaded reefer that has shut down and is warming won\'t wait until morning', next: 'n3' },
      { label: 'Yes: put it in the morning handoff for the shop', next: 'x2' }
    ] },
    x2: { end: true, outcome: 'bad', title: 'The load is at risk', text: 'Ask what happens if nobody acts until working hours. Here the freight keeps warming. An empty reefer could wait; this one can\'t.' },
    n3: { text: 'A reefer vendor can be there at 02:30 for about $380. Who approves it?', choices: [
      { label: 'Call the after-hours team leader with unit, problem, vendor, cost and the decision needed', next: 'n4' },
      { label: 'Approve it yourself, since the load is at risk', next: 'x3' }
    ] },
    x3: { end: true, outcome: 'bad', title: 'Outside your authority', text: 'Agents gather facts and escalate. Spending is approved by the after-hours team leader, or the maintenance team leader if they can\'t be reached.' },
    n4: { text: 'The after-hours team leader doesn\'t answer after two tries. Now?', choices: [
      { label: 'Call the maintenance team leader with the same summary, and note both attempts with times', next: 'n5' },
      { label: 'Wait 30 minutes and try the after-hours leader again', next: 'w1' }
    ] },
    w1: { end: true, outcome: 'warn', title: 'Lost time', text: 'The box keeps warming while you wait. The chain exists so a missed call goes to the next person straight away.' },
    n5: { text: 'Approved. The vendor restarts the unit at 02:50; the box is back to 4°F and falling. What is left?', choices: [
      { label: 'Case note with times and temperatures, and a top-of-handoff entry for the 09:00 delivery', next: 'g1' },
      { label: 'Nothing: it\'s fixed, so close the case', next: 'w2' }
    ] },
    g1: { end: true, outcome: 'good', title: 'Load protected', text: 'Facts first, the right call on urgency, approval through the chain, and a handoff that lets the day team check the freight before 09:00.' },
    w2: { end: true, outcome: 'warn', title: 'Fixed, but invisible', text: 'Without a note and a handoff entry, nobody checks the temperature record or warns the receiver. A unit that failed once can fail again.' }
  } },
  'tt-dark': { id: 'tt-dark', dept: 'operations', title: 'A high-value truck goes dark', level: 'Advanced', intro: 'A tracker goes quiet on a load of electronics. Work the ladder without panic and without waiting.', start: 'n1', nodes: {
    n1: { text: 'Load 60412, electronics, picked up 11:20. No ping since 12:05. It is 12:40. What first?', choices: [
      { label: 'Compare with the plan: should the truck be moving now? Check the last ping\'s place and time', next: 'n2' },
      { label: 'Call the police right away: high-value freight', next: 'x1' }
    ] },
    x1: { end: true, outcome: 'bad', title: 'Too fast, wrong door', text: 'Most dark trucks are a dead phone or a closed app. Check the plan and try the driver and carrier first; a law enforcement report goes through the company\'s security process.' },
    n2: { text: 'The truck should be rolling. Last ping: on the interstate, 40 miles from pickup, inside the red zone. Next?', choices: [
      { label: 'Call and message the driver, then the carrier\'s dispatcher for their own ELD position', next: 'n3' },
      { label: 'Wait for the 2-hour mark before doing anything', next: 'x2' }
    ] },
    x2: { end: true, outcome: 'bad', title: 'Ladder skipped', text: 'Each step has a time and an owner. For high-value freight in the red zone, companies often shorten the ladder, not stretch it.' },
    n3: { text: 'No answer from the driver. The carrier\'s dispatcher says the ELD shows the truck stopped at a fuel stop 5 minutes ago. What now?', choices: [
      { label: 'Ask the carrier to reach the driver and confirm, note it, and set a time for the next check', next: 'n4' },
      { label: 'Close the exception: the truck has been found', next: 'w1' }
    ] },
    w1: { end: true, outcome: 'warn', title: 'Found, not confirmed', text: 'An ELD position says where the truck is, not that the driver and freight are fine. Confirm, and keep the next check on the clock.' },
    n4: { text: 'An hour later the carrier still can\'t reach the driver, and the ELD now shows the truck off route. What now?', choices: [
      { label: 'Tell your lead and security, try every contact on file, and follow the security process', next: 'g1' },
      { label: 'Keep calling the driver yourself until they answer', next: 'w2' }
    ] },
    g1: { end: true, outcome: 'good', title: 'Ladder worked', text: 'Plan checked, each step timed and owned, and a deviation plus silence escalated to the people who decide on a theft report.' },
    w2: { end: true, outcome: 'warn', title: 'Stuck on one rung', text: 'Silence plus an off-route truck is a sign of theft. That is a step up the ladder, not more of the same calls.' }
  } }
});

SCENARIOS.push(
  { id: 'tt-eta-zone', dept: 'operations', title: 'Whose 14:00?', cat: 'Track & Trace', level: 'Beginner', from: 'Customer · Harbor Foods receiving', message: 'Your driver told our guard "about 14:00". Our dock closes at 14:30. Will they make it?', ctx: ['Driver is in Chicago (Central time)', 'Receiver is in Ohio (Eastern time)', 'Driver\'s ETA note: "14:00"'],
    options: [
      { text: 'Let me confirm the time zone with the driver and come back in ten minutes with an ETA in your local time.', grade: 'best', fb: 'A driver\'s 14:00 Central is 15:00 Eastern, after the dock closes. Every ETA carries a time zone; confirm before you promise.' },
      { text: 'Yes, 14:00, so they have half an hour to spare.', grade: 'poor', fb: 'An ETA without a zone can be an hour off. Here it would be after the dock closes.' },
      { text: 'Probably, but traffic can always change things, so no promises.', grade: 'ok', fb: 'Honest about uncertainty, but it leaves the real problem, the time zone, unchecked.' },
      { text: 'Ask the driver yourself; here is their cell number.', grade: 'poor', fb: 'Updating the customer is the tracking desk\'s job, and driver numbers aren\'t shared.' }
    ] },
  { id: 'tt-driving-text', dept: 'operations', title: 'A reply from behind the wheel', cat: 'Track & Trace', level: 'Beginner', from: 'Driver · T-5120 (text)', message: 'driving rn whats up', ctx: ['Load 71880, on plan', 'You sent a routine check-call text 2 minutes ago'],
    options: [
      { text: 'Nothing urgent. Please call or reply when you\'re parked. Drive safe.', grade: 'best', fb: 'Texting while driving is banned for CMV drivers (49 CFR 392.80). A routine check can wait until they stop.' },
      { text: 'Quick one: send me your ETA and location.', grade: 'poor', fb: 'Asking for more texts invites the driver to keep typing while driving.' },
      { text: 'Ok, can you call me on speaker instead?', grade: 'ok', fb: 'Hands-free use can be allowed, but a routine check doesn\'t need it. Let them call when parked.' },
      { text: 'Don\'t reply. Tracking shows you\'re on plan anyway.', grade: 'ok', fb: 'Good instinct to stop the texting, but a short "call when parked" closes the loop.' }
    ] },
  { id: 'tt-no-pod', dept: 'operations', title: 'Delivered, but no POD', cat: 'Track & Trace', level: 'Beginner', from: 'Billing · team chat', message: 'Load 70933 shows delivered yesterday 16:00 but there\'s no POD in the file. Can\'t invoice. Can you chase it?', ctx: ['Carrier: Pine Hollow Freight', 'Driver is on a new load today'],
    options: [
      { text: 'Ask the carrier today for a clear photo of the signed POD, check it for exceptions, and file it to the load.', grade: 'best', fb: 'No POD, no invoice. A clear, signed copy with any exceptions noted closes the load and keeps billing moving.' },
      { text: 'Mark it delivered in the TMS; billing can invoice without it.', grade: 'poor', fb: 'The POD is the proof the customer pays against. Without it the invoice will be disputed.' },
      { text: 'Wait for the driver to mail the paper copy next week.', grade: 'ok', fb: 'The paper copy may still be needed, but a photo today stops billing from waiting a week.' },
      { text: 'Tell billing it\'s the carrier\'s problem, not tracking\'s.', grade: 'poor', fb: 'Collecting paperwork is part of closing the load on the tracking desk.' }
    ] },
  { id: 'tt-dark-hv', dept: 'operations', title: 'Quiet on a high-value load', cat: 'Track & Trace', level: 'Advanced', from: 'Tracking alert', message: 'No ping for 45 minutes. Load 60755 (pharmaceuticals). Last position: interstate, 30 miles from pickup.', ctx: ['Truck should be moving', 'Driver not answering one call', 'Company ladder: 30 minutes for high-value loads'],
    options: [
      { text: 'Message the driver, call the carrier\'s dispatcher for their ELD position, and tell my lead it\'s past the high-value mark.', grade: 'best', fb: 'It should be moving, it\'s high value, and it\'s past the shortened ladder. Work the next steps and bring in the lead.' },
      { text: 'Give it until the 2-hour mark; phones die all the time.', grade: 'poor', fb: 'Dead phones are common, but the ladder for this load is already past its first step.' },
      { text: 'Report it to the police as stolen now.', grade: 'poor', fb: 'Nothing yet points to theft. Driver and carrier come first, and a police report goes through the security process.' },
      { text: 'Call the driver a few more times before telling anyone.', grade: 'ok', fb: 'Calling the driver is right, but the carrier and your lead should hear now, not after more calls.' }
    ] },
  { id: 'tt-driver-swap', dept: 'operations', title: 'A new driver an hour before pickup', cat: 'Track & Trace', level: 'Advanced', from: 'Email · dispatch@pinehol1owfreight.com', message: 'Change of plan, new driver Dale for load 61208, truck 88. Please update the shipper and send the pickup number to this address.', ctx: ['Pickup 10:00, now 09:05', 'Carrier\'s real domain: pinehollowfreight.com', 'Load: televisions'],
    options: [
      { text: 'Call Pine Hollow on the number we had before this email, and tell the shipper to hold release until it checks out.', grade: 'best', fb: 'A last-minute driver change from a look-alike domain is a fictitious-pickup sign. Confirm on a number you trusted before the change.' },
      { text: 'Reply to the email asking them to confirm the change.', grade: 'poor', fb: 'Replying goes to the impostor, who will happily confirm.' },
      { text: 'Update the shipper; carriers change drivers all the time.', grade: 'poor', fb: 'Changes do happen, but this one came from a domain with a 1 in place of an l.' },
      { text: 'Ask the new driver to send a photo of their license.', grade: 'ok', fb: 'A photo can help at pickup, but it doesn\'t prove the email is real. Verify with the carrier first.' }
    ] },
  { id: 'tt-concealed', dept: 'operations', title: 'Damage found after delivery', cat: 'Track & Trace', level: 'Advanced', from: 'Customer · Lakeview Supply', message: 'We opened the pallets today. Six cartons are crushed inside the shrink wrap. The POD was signed clean on Monday. What now?', ctx: ['Delivered Monday, today is Wednesday', 'Carrier: Ridgeback Transport'],
    options: [
      { text: 'Keep the packaging and photos, send the carrier written notice today, and file the claim in writing.', grade: 'best', fb: 'Concealed damage claims are stronger when reported quickly with packaging kept. Claims go in writing; carriers may not set less than 9 months to file.' },
      { text: 'A clean POD means there is nothing you can do.', grade: 'poor', fb: 'A clean POD makes concealed damage harder to prove, not impossible to claim.' },
      { text: 'Throw out the damaged cartons and send us a credit note.', grade: 'poor', fb: 'Discarding the evidence weakens the claim. Keep the packaging until the carrier has inspected or released it.' },
      { text: 'Call the carrier and ask them to sort it out by phone.', grade: 'ok', fb: 'A call is a good start, but notice and the claim itself need to be in writing.' }
    ] }
);
