/* ---------------------------------------------------------------------------
   CONTENT — AFTER-HOURT ACADEMY: Advanced, "Night Desk Operations".
   For experienced after-hours agents: several incidents at once, vendors at
   night, crashes and tows, weather, stranded drivers and security at night.
   Same company rule as the Beginner level: the agent gathers and escalates;
   the after-hours team leader (or the maintenance team leader) decides on
   spending and may approve with an EFS code.
   Public rules cited (checked December 2026): 49 CFR 392.14 (hazardous
   conditions; FMCSA guidance: the driver decides to stop); 49 CFR 392.22;
   49 CFR 390.6. Post-accident reports and testing are owned by safety: the
   lessons say to tell safety at once and do not restate thresholds.
   All units, people and companies are fictional.
   --------------------------------------------------------------------------- */
const AFTERHOURS_ADV = {
  id: 'afhadvanced', dept: 'afterhours', tier: 'Advanced',
  level: 'After-Hours Advanced', title: 'Night Desk Operations', short: 'AH Advanced',
  icon: 'moon', color: 'var(--track-afterhours)', certTitle: 'Night Desk Operations Certified',
  summary: 'Handle the hard nights: several incidents at once, vendors you have never used, crashes and tows, storms and road closures, stranded drivers, and security problems when the office is empty.',
  outcomes: [
    'Prioritize several open incidents and keep each one moving',
    'Find, check and brief a vendor at night',
    'Handle the first hour after a crash and tell safety in time',
    'Prepare a tow request your team leader can approve',
    'Support drivers in bad weather without overriding their judgment',
    'Recognize security problems at night and hand them to security'
  ],
  modules: [
    /* ---------------- M1 ---------------- */
    {
      id: 'm1', title: 'Busy Nights', summary: 'Several calls at once, and working with vendors you have never used.',
      lessons: [
        {
          id: 'l1', title: 'Several Incidents at Once', minutes: 14,
          objectives: ['Rank open incidents by risk to people, cargo and the operation', 'Keep a running board so no case is forgotten', 'Ask for help before the desk is overloaded'],
          body: [
            `Quiet nights are easy. The test is the night when three calls land in ten minutes. You can't work them in the order they arrived; you work them in the order of **what gets worse fastest**.`,
            { table: { head: ['Priority', 'Examples', 'Why'], rows: [
              ['1. Life and safety', 'Injury, fire, truck in a lane, hazmat, driver in danger', 'Minutes matter; 911 first'],
              ['2. Unsafe vehicle or scene', 'Stop-now warning on the roadside, truck on a narrow shoulder', 'Can become priority 1'],
              ['3. Cargo at risk', 'Loaded reefer warming, high-value load stopped somewhere unsafe', 'Losses grow by the hour'],
              ['4. Service failures', 'Delivery at risk, driver stranded but safe', 'Costly, but time to plan'],
              ['5. Can wait', 'Parked, safe, nothing lost by waiting', 'Morning handoff']
            ] } },
            { h: 'Keep a board' },
            `Write each open case on one line: unit, problem, priority, what you are waiting for, and the time you will check again. Re-sort it after every call. When a vendor gives an ETA, write the check time and keep it.`,
            { msg: { kind: 'note', title: 'Running board · 02:40', text: '1 T-221 lane closure, police on scene · waiting tow ETA · check 02:55\n2 TR-702 reefer 14°F vs 0°F · leader approved 02:31 · tech ETA 03:40 · check 03:40\n3 T-140 amber lamp, parked · handoff\n4 T-118 mirror · handoff' } },
            { h: 'Know your limit' },
            `If you have more priority 1–3 cases than you can work properly, call your after-hours team leader for help before something slips. Asking early is part of the job, not a failure.`,
            { callout: { kind: 'tip', title: 'Short holds, honest callbacks', text: 'When you must drop one call for a more urgent one, tell the driver: "I have an emergency on another line. You\'re safe where you are? I\'ll call you back by 02:50." Then do it.' } }
          ],
          example: { title: 'Three calls in ten minutes', text: 'At 01:12 a reefer alarm, at 01:15 a cracked windshield on a parked truck, at 01:19 a truck stopped in a lane after a blowout. The agent tells the reefer driver they\'ll call back by 01:35, leaves the windshield for the handoff, and works the lane stop first: 911, team leader, safety. At 01:31 the agent is back on the reefer with a vendor\'s ETA.' },
          practical: { title: 'Rank the night', blocks: [
            { exercise: { type: 'order', prompt: 'Order these open incidents, most urgent first.', items: ['Driver reports smoke from the trailer brakes, pulled onto the shoulder', 'Loaded frozen reefer warming 2°F every 10 minutes', 'Delivery at 06:00 at risk after a slow repair; driver safe', 'Broken step on a parked truck, driver off duty'] } }
          ] },
          check: [
            { t: 'mc', q: 'Three incidents are open. Which do you work first?', o: ['The one that called first, to be fair', 'The one where people or safety are at risk', 'The one with the most valuable load', 'The one that is quickest to close'], a: 1, e: 'Work what gets worse fastest, starting with life and safety.' },
            { t: 'mc', q: 'What does a running board add?', o: ['A full record of every call taken, kept for payroll and the shift reports', 'One line per case with the next check time, so nothing is forgotten', 'A list of the delays, written for the customer in the morning', 'A shared place to keep vendors\' payment codes for the night'], a: 1, e: 'It keeps every case moving and visible.' },
            { t: 'tf', q: 'Calling your team leader for help on a busy night is a sign you can\'t do the job.', a: false, e: 'Asking early prevents missed cases.' }
          ],
          takeaways: ['Work what gets worse fastest: people, vehicle, cargo, service, then what can wait.', 'Keep a running board with check times.', 'Short holds with honest callback times.', 'Ask for help before the desk is overloaded.'],
          tips: ['Re-sort the board after each call.', 'Set a timer for each check time.'],
          mistakes: ['Working calls in arrival order.', 'Missing a promised callback.']
        },
        {
          id: 'l2', title: 'Working With Vendors at Night', minutes: 13,
          objectives: ['Find a suitable road service vendor when the usual one is unavailable', 'Brief a vendor so they arrive with the right equipment', 'Get an estimate and an ETA you can put in front of your team leader'],
          body: [
            `At night your usual vendors may be closed or busy. Your company may keep an approved vendor list, a road service network or a national account. Use those first: they are already vetted and priced. If none can help, your team leader decides whether to use a new vendor.`,
            { h: 'Brief the vendor' },
            { ul: ['Truck and trailer type, and whether it is loaded', 'Exact location and which side of the road', 'The problem in the driver\'s words, warning lamps, tire size if it\'s a tire', 'Whether the truck is in a lane, on the shoulder or in a lot', 'Who they will meet and how to reach them (your desk, not the driver\'s personal phone)'] },
            { h: 'What to get back' },
            { table: { head: ['Ask for', 'Why'], rows: [
              ['ETA to the truck', 'Plans the driver\'s hours and the delivery'],
              ['Estimate, in writing if possible', 'What your team leader approves; checked against the invoice later'],
              ['What the estimate includes (call-out, labor, parts, mileage)', 'Avoids surprises on the invoice'],
              ['How they expect to be paid', 'Your team leader arranges payment; you don\'t'],
              ['A name and number for this job', 'For the check-in and the handoff']
            ] } },
            { callout: { kind: 'warning', title: 'Check a vendor you don\'t know', text: 'Confirm the business through a number you looked up yourself, not one given in a text. Never send unit locations, load details or payment details to a vendor you haven\'t confirmed. If something feels wrong, tell your team leader and security.' } }
          ],
          example: { title: 'The right truck the first time', text: 'A trailer tire blows on a loaded dry van at 03:00. The agent tells the vendor: 53-foot dry van, loaded, right rear outside tire on the rear axle, size from the photo, truck on the right shoulder of I-70 westbound at mile 211. The vendor brings the right tire and arrives in 70 minutes with a written estimate already sent. The leader approved it on one call.' },
          practical: { title: 'A vendor brief', blocks: [
            { msg: { kind: 'good', title: 'To road service', text: 'Loaded 53\' dry van, right rear outside trailer tire blown, size 295/75R22.5 per photo. I-70 WB mile 211, right shoulder, hazards and triangles out. Driver will meet you; call the night desk on the case number for anything. Please send ETA and written estimate before rolling.' } }
          ] },
          check: [
            { t: 'mc', q: 'Your usual vendor is closed. Where do you look first?', o: ['The top search engine result for repair near the truck', 'Your company\'s approved vendor list or road service network', 'A number the driver found on a sign at the truck stop', 'Whichever vendor answers the phone fastest tonight'], a: 1, e: 'Approved vendors are already vetted and priced.' },
            { t: 'mc', q: 'Why ask what the estimate includes?', o: ['So the vendor works faster', 'To avoid surprises when the invoice arrives', 'Because the driver pays part of it', 'To get a discount on parts'], a: 1, e: 'Knowing what the estimate covers (call-out fee, labor, parts and mileage) lets the morning team check the invoice against it. Without it, extra charges show up later with nothing to compare them to. It doesn\'t speed the vendor up or get a discount.' },
            { t: 'tf', q: 'It is fine to give load details to a vendor who texted you first, if they sound professional.', a: false, e: 'Confirm the business through a number you looked up yourself.' }
          ],
          takeaways: ['Approved vendors and networks first; new vendors need your leader.', 'Brief: equipment, location, problem, size, where they meet.', 'Get ETA, written estimate and what it includes.', 'Confirm unknown vendors through your own lookup.'],
          tips: ['Ask the driver for a photo of the tire sidewall for the size.', 'Note the vendor contact and job number in the case.'],
          mistakes: ['Sending a vendor to "near exit 30".', 'Letting a vendor start without an approved estimate.']
        }
      ]
    },
    /* ---------------- M2 ---------------- */
    {
      id: 'm2', title: 'Crashes and Tows', summary: 'The first hour after a crash, and tow requests your team leader can approve.',
      lessons: [
        {
          id: 'l1', title: 'The First Hour After a Crash', minutes: 15,
          objectives: ['Support the driver in the first minutes after a crash', 'Collect the facts safety will need', 'Notify the right people in the right order'],
          body: [
            `A crash call is stressful for everyone. The driver may be hurt, shaken or facing an angry public. Your steady voice and your order of steps protect them and the company.`,
            { ig: 'process', icon: 'alert', title: 'Crash call order', items: [
              { icon: 'users', t: 'People', d: 'Anyone hurt? 911 called?' },
              { icon: 'shield', t: 'Scene', d: 'Flashers, warning devices, away from traffic' },
              { icon: 'phone', t: 'Notify', d: 'Team leader and safety, now' },
              { icon: 'clipboard', t: 'Facts', d: 'What, where, who, police' },
              { icon: 'image', t: 'Evidence', d: 'Photos, if safe' }
            ] },
            { h: 'What safety will ask' },
            { ul: ['Time and exact location', 'Injuries, and whether anyone was taken to hospital', 'Vehicles involved, and whether any needed a tow', 'Police on scene: agency and report number if given', 'Was the driver cited?', 'Load: type, hazmat, any spill', 'Photos of the scene, vehicles and damage, if it is safe to take them'] },
            { callout: { kind: 'safety', title: 'Tell safety at once', text: 'Some crashes require reports and driver testing with strict time limits. Safety decides what applies; your job is to make sure they know immediately, not in the morning handoff.' } },
            { h: 'What the driver should and shouldn\'t do' },
            { compare: {
              yes: { title: 'Tell the driver', items: ['Stay safe, away from traffic', 'Cooperate with police', 'Exchange the information police ask for', 'Take photos when safe', 'Call the desk back with any change'] },
              no: { title: 'Tell the driver not to', items: ['Admit fault or argue about blame', 'Discuss the crash on social media', 'Leave the scene before police allow it', 'Move the truck if police or safety say no', 'Sign anything except what police require'] }
            } }
          ],
          example: { title: 'A low-speed crash', text: 'At 22:50 a driver reports backing into a car in a truck stop lot. Nobody hurt. The agent tells the driver to stay with the truck and call the police non-emergency line if there are no injuries (per company procedure), then calls the after-hours team leader and safety on-call at 22:55. The agent records the other vehicle\'s plate, the location, photos and the police report number when it comes.' },
          practical: { title: 'Notify in order', blocks: [
            { exercise: { type: 'order', prompt: 'A driver calls after a crash on the interstate. Order your steps.', items: ['Ask if anyone is hurt and confirm 911 has been called', 'Make sure the driver is away from traffic with flashers on and warning devices out', 'Call the after-hours team leader and safety on-call', 'Collect the facts: time, place, vehicles, police agency and report number', 'Ask for photos if it is safe'] } }
          ] },
          check: [
            { t: 'mc', q: 'When should safety hear about a crash with an injury?', o: ['In the morning handoff, with the full report', 'Right away, after 911 and the driver\'s safety', 'Only if police issue a citation', 'Once the tow is arranged'], a: 1, e: 'Reports and testing can have strict time limits.' },
            { t: 'mc', q: 'What should the driver avoid at the scene?', o: ['Cooperating with police', 'Admitting fault or arguing about blame', 'Taking photos when it is safe', 'Calling the desk back with every change as it happens'], a: 1, e: 'Facts to police; fault is decided later.' },
            { t: 'tf', q: 'The agent decides whether a post-accident test is required.', a: false, e: 'Safety decides; the agent makes sure they know at once.' }
          ],
          takeaways: ['People, scene, notify, facts, evidence: in that order.', 'Tell your team leader and safety immediately.', 'Driver: safe, cooperative, no admissions of fault.', 'Collect police agency and report number.'],
          tips: ['Keep a crash checklist at the desk.', 'Write every notification with its time.'],
          mistakes: ['Leaving safety for the morning.', 'Asking the driver to move the truck before police allow it.']
        },
        {
          id: 'l2', title: 'Tow Requests', minutes: 13,
          objectives: ['Gather what a tow company needs to send the right equipment', 'Prepare a tow request your team leader can approve', 'Handle a tow ordered by the police'],
          body: [
            `A tow of a loaded tractor-trailer is one of the most expensive things that happens at night. It needs the right truck, the right destination and your team leader's approval.`,
            { table: { head: ['Tow company needs', 'Why'], rows: [
              ['Tractor and trailer type, loaded or empty, approximate weight', 'Heavy-duty wrecker, or a rotator (a crane-type wrecker that can lift a truck on its side)'],
              ['Exact location and position: lane, shoulder, ditch, rollover', 'Equipment and traffic control'],
              ['What is damaged and whether the truck rolls', 'Lift, dolly or drive-shaft removal'],
              ['Load type, any spill or hazmat', 'Cleanup and permits'],
              ['Destination: which shop or yard', 'Mileage and the next repair']
            ] } },
            { h: 'The decision-ready tow request' },
            `Your team leader needs: why it must be towed (not repaired on site), the tow company, the estimate and what it includes, the destination, and what happens to the load (recovery, transfer to another trailer, customer notice). Agents don't authorize tows.`,
            { h: 'When the police order the tow' },
            `After a crash, police may call a tow from their own rotation list to clear the road. You may not get to choose the company. Record the tow company, where the truck and load are taken, and the contact for release. Tell your team leader at once: storage fees can grow daily, and the load may need protecting.`,
            { callout: { kind: 'warning', title: 'Unverified tow calls', text: 'A caller saying they have "your truck on the hook" and need payment now may be a scam. Verify through the police agency or a number you looked up yourself, and involve security if in doubt.' } }
          ],
          example: { title: 'The rollover', text: 'A loaded van trailer rolls onto its side in a ramp ditch at 04:10. Nobody is hurt. Police call a heavy-duty tow from their rotation. The agent records the tow company, the police report number and the storage yard, and tells the after-hours team leader and safety. The leader arranges a transfer of the load in the morning; the case note lists every contact.' },
          practical: { title: 'Tow request', blocks: [
            { msg: { kind: 'good', title: 'To the after-hours team leader', text: 'T-233 / TR-640 loaded dry, 38,000 lb load. Drive shaft broken, truck can\'t roll. I-80 EB mile 98, right shoulder, safe. Repair on site not possible. Tow: heavy-duty wrecker (fictional company), ETA 60 min, estimate $1,850 incl. drive-shaft removal and 34 miles to our shop. Load stays on the trailer. Need approval.' } }
          ] },
          check: [
            { t: 'mc', q: 'Why tell the tow company the load weight and position?', o: ['So they can quote a lower price for a lighter tow', 'So they send the right equipment, like a heavy-duty wrecker or rotator', 'Because the customer asks for it on every tow', 'So police can decide who was at fault in the crash'], a: 1, e: 'Equipment depends on weight and position.' },
            { t: 'mc', q: 'Police ordered a tow after a crash. What do you record?', o: ['Only the time of the crash and the police report number', 'The tow company, where the truck and load go, and the release contact', 'The driver\'s opinion of the tow company and its prices', 'Nothing: the details arrive with the tow invoice'], a: 1, e: 'You need these to recover the truck and load and limit storage fees.' },
            { t: 'tf', q: 'An agent may authorize a tow when the team leader doesn\'t answer.', a: false, e: 'False. A tow is a spending decision. If the team leader doesn\'t answer, keep following the chain to the maintenance team leader. Agents don\'t authorize tows, even when it\'s slow.' }
          ],
          takeaways: ['Tell the tow company weight, position, damage, load and destination.', 'Give your leader a decision-ready request: why, who, estimate, destination, load plan.', 'Police tows: record company, yard and release contact; tell your leader at once.', 'Verify unexpected tow payment demands.'],
          tips: ['Ask for the storage yard\'s hours and daily fee.', 'Photos before the tow help with damage claims.'],
          mistakes: ['Ordering the wrong class of wrecker.', 'Not knowing where a police-towed truck was taken.']
        }
      ]
    },
    /* ---------------- M3 ---------------- */
    {
      id: 'm3', title: 'Weather and Stranded Drivers', summary: 'Support drivers through storms and closures, and look after a stranded driver.',
      lessons: [
        {
          id: 'l1', title: 'Storms, Closures and the Driver\'s Call', minutes: 13,
          objectives: ['Use official sources for road conditions and closures', 'Support the driver\'s decision to stop in hazardous conditions', 'Tell dispatch early when weather moves a delivery'],
          body: [
            `Weather is a night-desk problem because it changes fast and nobody else is watching. Your job is to give drivers good information and back their decisions, not to push them through.`,
            { h: 'Who decides to stop' },
            `Federal rules require extreme caution when snow, ice, sleet, fog, rain, dust or smoke affect visibility or traction: speed must be reduced, and if conditions become dangerous enough the driver must stop until it is safe (49 CFR 392.14). FMCSA guidance places that decision with the **driver**. Never pressure a driver to continue (49 CFR 390.6).`,
            { h: 'Good sources' },
            { table: { head: ['Source', 'Use for'], rows: [
              ['State 511 services and DOT road-condition maps', 'Closures, chain controls, crashes'],
              ['National Weather Service alerts', 'Warnings for the route and timing'],
              ['Your telematics', 'Where your trucks are relative to the weather'],
              ['The driver', 'What the road actually looks like right now']
            ] } },
            { callout: { kind: 'info', title: 'Chain rules vary by state', text: 'Some states require tire chains on certain routes in winter conditions, with their own rules and signs. Check the state\'s official source and your company\'s procedure; don\'t guess.' } },
            { h: 'Tell dispatch early' },
            `When a driver stops for weather, tell dispatch at once with the location and the expected restart time, so the customer can be told and appointments moved while there is still time.`
          ],
          example: { title: 'Black ice', text: 'At 03:20 a driver calls: trucks sliding on I-90 near mile 30, the driver wants to stop at the next truck stop. The state 511 shows a closure ahead. The agent says: "Good call, stop there." The agent tells dispatch the delivery will move, records the time and the 511 alert, and sets a check for 06:00 conditions.' },
          practical: { title: 'What would you say?', blocks: [
            { dialog: [
              ['Driver', 'Fog is so thick I can barely see the lines. I\'d like to pull off.'],
              ['You', 'Do it. Is there a safe place close by, a rest area or truck stop, not the shoulder?'],
              ['Driver', 'Rest area in 3 miles.'],
              ['You', 'Take it slowly. Call me when you\'re parked and I\'ll let dispatch know.'],
              ['note', 'The driver decides; the desk supports and informs dispatch.']
            ] }
          ] },
          check: [
            { t: 'mc', q: 'Who decides to stop driving because of hazardous conditions?', o: ['The night desk agent', 'The driver', 'The customer', 'Dispatch, based on the appointment'], a: 1, e: 'FMCSA guidance places it with the driver (49 CFR 392.14).' },
            { t: 'mc', q: 'Where do you check for road closures?', o: ['Posts in a driver group chat from earlier today', 'State 511 services and DOT road maps', 'The customer\'s website', 'Last week\'s weather report'], a: 1, e: 'Use official, current sources.' },
            { t: 'tf', q: 'If a delivery is important, the agent may ask a driver to keep going in dangerous fog.', a: false, e: 'Never pressure a driver to continue; the driver decides.' }
          ],
          takeaways: ['Extreme caution, slower speed, and stop if dangerous: the driver decides.', 'Use official sources: 511, DOT maps, Weather Service.', 'Chain rules vary by state: check, don\'t guess.', 'Tell dispatch as soon as weather moves a delivery.'],
          tips: ['Bookmark the 511 pages for your lanes.', 'Write the source and time of each condition you relay.'],
          mistakes: ['Telling a driver the road "should be fine" without checking.', 'Telling dispatch only after the delivery is missed.']
        },
        {
          id: 'l2', title: 'A Stranded Driver', minutes: 12,
          objectives: ['Assess a stranded driver\'s safety and needs', 'Prepare a request for a hotel, ride or relay for your team leader', 'Keep regular contact until the driver is safe'],
          body: [
            `Sometimes the truck can't be fixed tonight and the driver can't stay in it: no heat in freezing weather, no cooling in extreme heat, an unsafe area, or a truck at a shop that closes. A driver without a safe place to rest is a priority case.`,
            { table: { head: ['Check', 'Why'], rows: [
              ['Where are they, and is it safe?', 'Shoulder, closed shop lot and unsafe areas need action'],
              ['Heat or cooling in the cab?', 'Extreme temperatures are a health risk'],
              ['Food, water, medication, phone battery?', 'Basic needs for the night'],
              ['How do they feel?', 'Illness or injury may need medical help: 911 if serious'],
              ['Hours left and plan for tomorrow', 'Whether they continue, wait or need a relay']
            ] } },
            { h: 'Options for your team leader' },
            `A hotel, a ride to a safe place, or staying with the truck at a staffed location. Costs and company rules decide; your team leader approves. Bring options with prices and distances, not just the problem.`,
            { callout: { kind: 'safety', title: 'Driver first, truck second', text: 'If the choice is between leaving the truck and the driver\'s safety, the driver comes first. Secure the truck as well as possible and tell security if a loaded trailer is left unattended.' } },
            { h: 'Stay in touch' },
            `Agree on a check-in time and keep it. If the driver doesn't answer a check-in, try again, then follow your procedure for an unanswered driver; your team leader decides on next steps.`
          ],
          example: { title: 'Minus 15', text: 'At 01:00 a truck loses its heater at −15°F at a closed shop lot. The agent finds two hotels within 5 miles and a ride service, and calls the after-hours team leader with prices. The leader approves a hotel; the agent tells security that a loaded trailer stays at the shop lot overnight with the kingpin lock on (a lock over the trailer\'s [[Kingpin|kingpin]], so no tractor can hook it up), and sets a 07:00 check-in.' },
          practical: { title: 'Options, not just problems', blocks: [
            { msg: { kind: 'good', title: 'To the after-hours team leader', text: 'Driver 31, T-150 at closed shop lot, cab heater failed, −15°F. Driver OK, cold. Options: hotel 3 mi ($119), hotel 5 mi ($95), ride service available. Loaded trailer would stay at the lot, kingpin lock on. Need approval for hotel and ride.' } }
          ] },
          check: [
            { t: 'mc', q: 'What makes a stranded driver a priority case?', o: ['The driver is in a bad mood', 'No safe place to rest, or extreme heat or cold in the cab', 'The truck is in the shop for routine service', 'The driver asks for an earlier load and a different route home'], a: 1, e: 'Safety and health come first.' },
            { t: 'mc', q: 'What do you bring your team leader?', o: ['The problem, so they can find a solution', 'Options with prices and distances', 'A booking already paid for', 'The driver\'s card details'], a: 1, e: 'Decision-ready options; the leader approves.' },
            { t: 'tf', q: 'If the choice is the driver\'s safety or staying with the truck, the truck comes first.', a: false, e: 'Driver first; secure the truck and tell security.' }
          ],
          takeaways: ['A driver without a safe place to rest is a priority.', 'Check safety, temperature, needs, health and hours.', 'Bring options with prices; your leader approves.', 'Agree check-in times and keep them.'],
          tips: ['Keep a list of hotels and ride services near your main lanes.', 'Tell security about loaded trailers left unattended.'],
          mistakes: ['Leaving a driver in a freezing cab while waiting for morning.', 'Booking and paying without approval.']
        }
      ]
    },
    /* ---------------- M4 ---------------- */
    {
      id: 'm4', title: 'Security at Night', summary: 'Unverified callers, pickups and suspicious stops when the office is empty.',
      lessons: [
        {
          id: 'l1', title: 'Unverified Callers and Requests', minutes: 12,
          objectives: ['Verify callers before sharing sensitive information at night', 'Refuse unverified release or location requests politely', 'Report attempts to security'],
          body: [
            `Criminals know the office is thin at night. Calls asking where a trailer is parked, for a gate code, a seal number or to release a unit are more likely after hours, and the caller often sounds urgent and friendly.`,
            { table: { head: ['Request', 'Rule at night'], rows: [
              ['Location of a truck or trailer', 'Only to a verified person who needs it for this job'],
              ['Gate codes, seal numbers, load details', 'Only after verification, and only what is needed'],
              ['Release a unit from a shop or yard', 'Only with the documented authorization your company requires; otherwise escalate'],
              ['Change a phone number, email or payment details', 'Never at night: escalate to the owner in working hours'],
              ['Passwords or login codes', 'Never, to anyone']
            ] } },
            { h: 'Callback rule' },
            `Call back on the number in the driver or vendor file, never on a number the caller gives. "My phone died, I\'m on a friend\'s phone" is the most common opener for impersonation.`,
            { callout: { kind: 'tip', title: 'Learn more', text: 'The Security Academy lesson [Verify Before You Share](#/lesson/security/m1/l1) covers verification in depth.' } },
            { h: 'Report every attempt' },
            `Even if nothing was shared, tell security on-call or put it in the security log per procedure: time, number, exact words. Someone asking about a specific load raises the risk for that load tonight.`
          ],
          example: { title: 'The gate code', text: 'At 02:30 a caller says he is a new driver for a contractor and needs the drop yard gate code; dispatch "said to call you". He isn\'t in the driver file. The agent says they can\'t give access without verification, calls the dispatch on-call (who knows nothing about it), and reports the call to security with the number and time.' },
          practical: { title: 'Say no, nicely', blocks: [
            { dialog: [
              ['Caller', 'I need the gate code now, I\'m sitting outside the yard.'],
              ['You', 'I\'ll help once I can verify. What\'s your company and unit number? I\'ll call you back through dispatch.'],
              ['Caller', 'Forget it, I\'ll figure it out.'],
              ['note', 'A real driver waits a few minutes. The call goes to security either way.']
            ] }
          ] },
          check: [
            { t: 'mc', q: 'A caller at night asks where a loaded trailer is parked. What do you do first?', o: ['Tell them, if they know the unit number', 'Verify by calling back on the number on file', 'Ask a few questions about the load', 'Text the location to the calling number'], a: 1, e: 'Unit numbers are easy to learn; the callback is the baseline.' },
            { t: 'mc', q: 'Someone calls at 01:00 to change a driver\'s phone number on file. What happens?', o: ['Change it if the caller knows the driver ID and home terminal', 'Escalate to the owner in working hours; don\'t change it at night', 'Change it now, then tell security in the morning handoff', 'Ask the caller to email the request, then change it tonight'], a: 1, e: 'Contact and payment changes are classic fraud steps.' },
            { t: 'tf', q: 'If nothing was shared, there is no need to report the attempt.', a: false, e: 'Attempts show a load or unit is being targeted.' }
          ],
          takeaways: ['Night is when impersonators call.', 'Callback to the number on file, every time.', 'No releases, codes or changes without verification and authority.', 'Report every attempt to security.'],
          tips: ['Keep the security on-call number at hand.', 'Write the exact words the caller used.'],
          mistakes: ['Giving a gate code to a "new driver".', 'Changing contact details on a night call.']
        },
        {
          id: 'l2', title: 'Suspicious Stops and Possible Theft', minutes: 13,
          objectives: ['Recognize signs of a possible theft at night', 'Respond without putting anyone in danger', 'Hand the incident to security with the facts'],
          body: [
            `Telematics may show a loaded trailer moving with no tractor assigned, a truck stopped off route in an industrial area, or a tracker going dark. At night you may be the first to see it.`,
            { table: { head: ['Sign', 'Why it matters'], rows: [
              ['Movement with no assigned tractor or driver', 'Possible hook-and-go theft: someone hooks a tractor to a dropped trailer and drives off'],
              ['Stop off route soon after pickup', 'Thieves often strike at the first stop'],
              ['Tracker or ELD suddenly stops reporting', 'Devices can be unplugged or jammed'],
              ['Driver sounds different or uses wrong details', 'Possible duress'],
              ['Seal number doesn\'t match the paperwork', 'Possible tampering']
            ] } },
            { h: 'What you do' },
            { ol: ['If anyone may be in danger, call 911 with the location.', 'Call security on-call; if unreachable, your after-hours team leader.', 'Try to reach the driver in a normal tone; if they sound wrong, end the call normally and escalate.', 'Record times, locations, readings and every call.', 'Don\'t share the situation with anyone outside the response.'] },
            { callout: { kind: 'safety', title: 'Never chase', text: 'Nobody follows, blocks or confronts thieves: not the driver, not another driver, not you. Police handle recovery.' } }
          ],
          example: { title: 'The trailer that moved', text: 'At 00:40 telematics shows TR-604, loaded and dropped at a yard, moving at 45 mph with no tractor assigned. The agent calls security on-call at 00:42, then 911 with the last location at the security lead\'s request, and records each update. Nobody is sent to follow it. By 01:30 police have the trailer.' },
          practical: { title: 'Sort the signs', blocks: [
            { exercise: { type: 'classify', prompt: 'Normal tonight, or a warning sign?', categories: ['Normal', 'Warning sign'], items: [
              { text: 'Truck stopped at a planned fuel stop for 25 minutes', answer: 'Normal', why: 'Planned and consistent with the trip.' },
              { text: 'Dropped trailer moving with no tractor assigned', answer: 'Warning sign', why: 'A trailer moving with no tractor may be hook-and-go theft.' },
              { text: 'GPS stops reporting right after an off-route stop', answer: 'Warning sign', why: 'Devices can be unplugged or jammed.' },
              { text: 'Driver texts that they are starting their 10-hour break at a truck stop on route', answer: 'Normal', why: 'An expected rest stop on the route.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'A dropped, loaded trailer is moving with no tractor assigned. What do you do?', o: ['Wait an hour to see where it goes, then call security', 'Call security on-call and, if asked or in doubt, 911 with the location', 'Send the nearest company driver to follow it at a distance', 'Email the customer that their load may be delayed'], a: 1, e: 'Escalate at once; never send anyone to follow.' },
            { t: 'mc', q: 'A driver sounds unusually formal and gives a wrong unit number. What do you do?', o: ['Ask him directly whether he is being robbed right now', 'Keep the call normal, end it, then escalate to security and 911', 'Ignore it: he is probably tired late in the shift', 'Tell him to drive straight to the nearest company yard'], a: 1, e: 'Possible duress signs. Don\'t tip off anyone listening.' },
            { t: 'tf', q: 'A driver may follow a stolen trailer at a safe distance to help police.', a: false, e: 'Nobody chases. Police handle recovery.' }
          ],
          takeaways: ['Watch for movement without a tractor, off-route stops, dark trackers and duress.', 'Danger: 911. Then security on-call, then your team leader.', 'Never chase or confront.', 'Record times and readings; share only with the response.'],
          tips: ['Know how to see "last reported" time in your telematics.', 'Keep a short theft checklist at the desk.'],
          mistakes: ['Waiting to "see what happens".', 'Telling other drivers on a group chat.']
        }
      ]
    }
  ],
  final: { id: 'afhadvanced-final', kind: 'exam', title: 'Night Desk Operations Final: The Storm Night', minutes: 25 }
};
TRACKS.push(AFTERHOURS_ADV);
