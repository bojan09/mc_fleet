/* ---------------------------------------------------------------------------
   CONTENT — OPERATIONS DEPARTMENT: Advanced and Expert levels.
   Beginner is OPERATIONS (03h). Sources (public): FMCSA Hours of Service
   rules (49 CFR 395) and coercion rule (49 CFR 390.6); 49 U.S.C. § 14706
   (Carmack: carrier liability and claim periods); cargo securement (49 CFR
   393 subpart I); U.S. EIA weekly diesel price survey; ATRI's annual
   Operational Costs of Trucking; CVSA International Roadcheck. Companies,
   loads and numbers in examples are fictional.
   --------------------------------------------------------------------------- */
const OPS_ADV = {
  id: 'opsadvanced', dept: 'operations', tier: 'Advanced',
  level: 'Operations Advanced', title: 'Dispatch and Load Management', short: 'Ops. Advanced',
  icon: 'route', color: 'var(--track-operations)', certTitle: 'Dispatch and Load Management Certified',
  summary: 'The daily work of moving freight well: plan loads around appointments and Hours of Service, manage detention and accessorials, handle reefer and flatbed basics, deal with refused, short and damaged freight, communicate with brokers and customers, and measure dispatch performance.',
  outcomes: ['Plan a load that fits the appointment and the driver\'s hours', 'Document and bill detention, layover and other accessorials', 'Handle refused loads, shortages and damage, and support a freight claim', 'Give brokers and customers early, useful updates', 'Read a rate confirmation and negotiate its terms', 'Track dispatch performance and stay compliant from the dispatch seat'],
  modules: [
    /* ---------------- Advanced M1 ---------------- */
    {
      id: 'm1', title: 'Planning Loads', summary: 'Appointments and Hours of Service, detention and accessorials, and reefer and flatbed basics.',
      lessons: [
        {
          id: 'l1', title: 'Appointments, Load Planning and Hours', minutes: 15,
          objectives: ['Check a load plan against the Hours of Service limits', 'Build realistic transit time with breaks and buffers', 'Decide when to re-plan, relay or reschedule'],
          body: [
            `A load plan is only good if the driver can legally and safely run it. Most late deliveries trace back to a plan that never fit the driver's hours.`,
            { h: 'The limits you plan around (property-carrying drivers)' },
            { table: { head: ['Rule', 'Limit'], rows: [
              ['Driving limit', '11 hours of driving after 10 consecutive hours off duty'],
              ['Duty window', 'No driving after the 14th hour since coming on duty'],
              ['Break', 'A 30-minute break after 8 cumulative hours of driving'],
              ['Weekly limit', '60 hours on duty in 7 days or 70 hours in 8 days (per the carrier\'s schedule)'],
              ['Restart', '34 consecutive hours off duty resets the 7/8-day period']
            ] } },
            { callout: { kind: 'info', title: 'Check the details', text: 'Hours of Service rules (49 CFR 395) include exceptions such as adverse driving conditions, short-haul and the sleeper berth provision. Your safety department decides how your company applies them. Plan with the basic limits unless safety confirms an exception applies.' } },
            { h: 'Realistic transit time' },
            { ul: ['Average speed, not the speed limit: many fleets plan 50 mph or lower for long runs, less in cities and mountains.', 'Add the 30-minute break, fuel stops and the time at the shipper.', 'Add a buffer for traffic, weather and the dock.', 'Check the driver\'s remaining hours and window at pickup, not this morning\'s numbers.'] },
            { h: 'When the plan doesn\'t fit' },
            { table: { head: ['Option', 'Use when'], rows: [
              ['Reschedule the appointment', 'The receiver can move it and the load isn\'t time-critical'],
              ['Relay or swap drivers', 'Another driver with hours can meet the truck'],
              ['Team drivers', 'Long, time-critical runs'],
              ['Re-plan the driver\'s week', 'Weekly hours, not daily, are the problem']
            ] } },
            { compare: {
              yes: { title: 'Plan honestly', items: ['Tell the broker early when the appointment won\'t work', 'Give the driver a plan that includes rest and fuel', 'Re-check hours after every delay'] },
              no: { title: 'Never', items: ['Ask a driver to "make it work" past their hours', 'Suggest editing or not logging time', 'Build a plan with no buffer at all'] }
            } }
          ],
          example: { title: 'The 600-mile promise', text: `A broker asks for a 600-mile run picked up at 08:00 and delivered at 20:00 the same day. At 50 mph that's 12 hours of driving: more than the 11-hour limit, before the break or the time at the shipper. The dispatcher declines the same-day appointment and offers a next-morning delivery, or a team for a higher rate. The broker moves the appointment.` },
          practical: { title: 'Does it fit?', blocks: [
            { msg: { kind: 'note', title: 'Load plan', text: 'Driver on duty 06:00. Pickup 07:00, loading 2 h. Run: 470 mi at ~50 mph ≈ 9.4 h driving + 30-min break + fuel 20 min. Delivery appointment 19:00.' } },
            `Departure 09:00. Driving 9.4 hours plus 50 minutes of stops: arrival about 19:15. That's 15 minutes late, and inside the 14-hour window (it ends at 20:00) with little to spare. Ask the receiver for 20:00 or plan an early pickup now, not at 18:30.`
          ] },
          check: [
            { t: 'mc', q: 'A driver came on duty at 05:00. When does the 14-hour driving window end?', o: ['17:00', '19:00', '21:00', '05:00 the next day'], a: 1, e: 'The window ends 14 hours after coming on duty: 05:00 + 14 h = 19:00.' },
            { t: 'mc', q: 'When is the 30-minute break required?', o: ['After 8 cumulative hours of driving', 'After 4 hours on duty', 'Before every delivery', 'After 11 hours of driving'], a: 0, e: 'Property-carrying drivers need a 30-minute break after 8 cumulative hours of driving.' },
            { t: 'wwyd', q: 'A plan runs 30 minutes past the driver\'s 14-hour window. You:', o: ['Tell the driver to push through', 'Re-plan now: reschedule, relay or adjust the pickup', 'Wait and see how the day goes', 'Ask the driver to log the time as off duty'], a: 1, e: 'Fix the plan early. Pushing past limits or falsifying logs is illegal.' }
          ],
          takeaways: ['Plan around 11 hours driving, the 14-hour window, the 30-minute break and weekly hours.', 'Use realistic average speeds, stops and buffers.', 'Re-check hours after every delay.', 'Reschedule, relay or use teams when it doesn\'t fit.'],
          tips: ['Check the driver\'s available hours in the ELD before accepting a tight load.', 'Keep a list of receivers who will move appointments, and who won\'t.'],
          mistakes: ['Planning with the speed limit instead of real average speed.', 'Telling the broker about a missed appointment after it\'s missed.']
        },
        {
          id: 'l2', title: 'Detention, Layovers and Accessorials', minutes: 14,
          objectives: ['Document detention so it can be billed', 'Notify the broker or customer at the right time', 'Recognize the common accessorial charges'],
          body: [
            `Accessorials are charges beyond the linehaul rate for extra work or time. They are earned money that carriers often lose through poor records or late notice.`,
            { table: { head: ['Accessorial', 'What it pays for', 'Usually needs'], rows: [
              ['Detention', 'Waiting past the free time at shipper or receiver', 'In/out times, often signed on the BOL; notice before or when it starts'],
              ['Layover', 'A truck held overnight or a full day', 'Advance approval from broker or customer'],
              ['TONU (truck ordered, not used)', 'Load cancelled after the truck was dispatched', 'Proof of dispatch and the cancellation'],
              ['Lumper', 'Third-party unloading', 'Lumper receipt'],
              ['Driver assist or unload', 'Driver loads or unloads', 'Agreement in the rate con; signed note'],
              ['Extra stop', 'An added pickup or delivery', 'Agreement and stop details']
            ] } },
            { h: 'Detention that gets paid' },
            { ol: ['Read the rate con: free time, rate, increments, and what proof it requires.', 'Record arrival time at check-in, not when the driver got to the door.', 'Notify the broker before free time runs out, in writing, per the rate con.', 'Get in/out times signed on the BOL, or a timestamped record the rate con accepts.', 'Bill it with the invoice, not weeks later.'] },
            { callout: { kind: 'tip', title: 'Telematics as backup', text: 'Geofence arrival and departure times from your telematics system support a detention claim when paperwork is thin. Check whether your brokers accept them.' } }
          ],
          example: { title: 'Four hours, no pay', text: `A truck waited 4 hours at a receiver with 2 hours free and $50/hour detention. The driver didn't get out-time signed and nobody notified the broker. The broker denied detention: no notice, no proof. Next time, the dispatcher messaged the broker at hour 1:45 and the driver got times signed. The $100 was paid with the invoice.` },
          practical: { title: 'Work out detention', blocks: [
            { msg: { kind: 'note', title: 'Rate con terms', text: 'Detention: $60/hr after 2 hours free, billed in 15-minute increments. Notice required before free time ends. In/out times signed on BOL.' } },
            `Checked in 08:00, out 12:45: 4 h 45 min at the dock, minus 2 h free = 2 h 45 min = 2.75 h × $60 = **$165**, provided the broker got notice before 10:00 and the BOL has signed times.`
          ] },
          check: [
            { t: 'mc', q: 'What most often causes a detention claim to be denied?', o: ['No notice to the broker and no signed in/out times', 'The truck was a day cab, not a sleeper', 'The load was refrigerated, not dry van', 'The load was run by team drivers'], a: 0, e: 'Most rate cons require notice and proof. Without them, detention is often denied.' },
            { t: 'mc', q: 'What is a TONU charge for?', o: ['Waiting at the dock past the free time', 'A load cancelled after the truck was dispatched', 'Paying a third party to unload the trailer', 'Adding an extra delivery stop on the way'], a: 1, e: 'Truck ordered, not used: payment when a load is cancelled after dispatch.' },
            { t: 'tf', q: 'Layover charges usually need advance approval from the broker or customer.', a: true, e: 'Most agreements require approval before a layover is billable.' }
          ],
          takeaways: ['Accessorials are earned money: detention, layover, TONU, lumper, driver assist, extra stops.', 'Read the rate con terms before the truck arrives.', 'Notify before free time ends; get times signed.', 'Bill accessorials with the invoice.'],
          tips: ['Set a reminder at the 1:45 mark of free time on every stop.', 'Keep lumper receipts with the load paperwork the same day.'],
          mistakes: ['Notifying the broker after detention is over.', 'Recording arrival at the door instead of at check-in.']
        },
        {
          id: 'l3', title: 'Reefer and Flatbed Basics for Dispatch', minutes: 13,
          objectives: ['Read reefer load instructions correctly', 'Recognize when a load needs special securement or equipment', 'Know which issues to escalate to safety or the shipper'],
          body: [
            `Specialized freight adds rules that dispatch must get right before the truck leaves.`,
            { h: 'Reefer loads' },
            { table: { head: ['Instruction', 'Meaning for dispatch'], rows: [
              ['Setpoint', 'The temperature the unit must hold, from the shipper\'s instructions. The driver doesn\'t change it.'],
              ['Continuous or cycle (start/stop)', 'Continuous runs the fan all the time; cycle saves fuel. Many produce loads need continuous.'],
              ['Pre-cool', 'Bring the trailer to temperature before loading; check with the shipper.'],
              ['Pulp temperature', 'Product temperature checked at loading; note it on the BOL if the shipper allows.'],
              ['Temperature records', 'Download or keep the unit\'s records; receivers and claims may need them.']
            ] } },
            { callout: { kind: 'warning', title: 'Reefer alarms are urgent', text: 'An alarm or a temperature drifting from setpoint can ruin a load within hours. Get the driver to report the alarm code, contact the reefer service provider, and tell the broker or shipper per your procedure.' } },
            { h: 'Flatbed and open-deck loads' },
            `Cargo securement is governed by federal rules (49 CFR 393, subpart I): the number and strength of tie-downs depends on the cargo's weight and length, with specific rules for some commodities such as steel coils, lumber and machinery. Dispatch doesn't secure the load, but should confirm the driver has the right straps, chains, edge protectors and tarps before accepting it.`,
            { h: 'Escalate, don\'t decide' },
            { ul: ['Hazardous materials: the driver needs the hazmat endorsement and the load needs correct papers and placards. Safety confirms.', 'Oversize or overweight loads: need permits per state.', 'A shipper asking for a setpoint or securement method you\'re unsure of: confirm with safety or the shipper in writing.'] }
          ],
          example: { title: 'Cycle mode on produce', text: `A produce load was set to cycle mode to save fuel. The receiver rejected it for warm pulp temperatures. The load instructions said "continuous." The cost of the claim was many times the fuel saved. Dispatch now reads the mode back to the driver at pickup.` },
          practical: { title: 'Read the instructions', blocks: [
            { msg: { kind: 'note', title: 'Load instructions (fictional)', text: 'Commodity: fresh berries · Setpoint 34°F · Continuous · Pre-cool required · Do not load above 36°F pulp' } },
            `The driver pre-cools the trailer, sets 34°F continuous, and checks pulp temperatures at loading. If the product is above 36°F, the driver notes it and calls before signing.`
          ] },
          check: [
            { t: 'mc', q: 'Who decides a reefer load\'s setpoint?', o: ['The shipper\'s load instructions', 'The driver, based on the weather', 'The reefer service shop', 'The dispatcher, to save fuel'], a: 0, e: 'The setpoint comes from the shipper. The driver and dispatch don\'t change it.' },
            { t: 'mc', q: 'What sets the number of tie-downs on a flatbed load?', o: ['The driver\'s preference and experience', 'Cargo weight and length, under federal rules', 'The trailer\'s age and deck condition', 'The broker\'s rate confirmation terms'], a: 1, e: 'Federal securement rules base tie-down requirements on cargo weight and length, with special rules for some commodities.' },
            { t: 'tf', q: 'A driver without a hazmat endorsement can haul a placarded hazmat load if dispatch approves.', a: false, e: 'Placarded hazmat requires the endorsement. Dispatch can\'t waive it.' }
          ],
          takeaways: ['Reefer: setpoint, mode and pre-cool come from the shipper.', 'Reefer alarms are urgent.', 'Flatbed securement follows federal rules; confirm the driver has the gear.', 'Hazmat and oversize go to safety.'],
          tips: ['Read reefer instructions back to the driver at pickup.', 'Keep a list of drivers with hazmat endorsements and flatbed experience.'],
          mistakes: ['Switching a reefer to cycle mode to save fuel without checking.', 'Accepting a flatbed load without checking the driver has tarps.']
        }
      ]
    },
    /* ---------------- Advanced M2 ---------------- */
    {
      id: 'm2', title: 'Exceptions and Communication', summary: 'Refused, short and damaged freight, claims, customer updates and rate confirmations.',
      lessons: [
        {
          id: 'l1', title: 'Refused Loads, OS&D and Claims', minutes: 15,
          objectives: ['Handle a refused or partly refused load', 'Document overages, shortages and damage (OS&D) at delivery', 'Support a freight claim with the right records'],
          body: [
            `Things go wrong at delivery: the receiver refuses the load, counts short, or finds damage. What the driver and dispatcher do in the next hour decides how the claim goes.`,
            { h: 'At the dock' },
            { ol: ['The driver doesn\'t argue or leave. They call dispatch.', 'The receiver notes the exception on the BOL: what, how many, why. The driver checks it\'s accurate before signing.', 'The driver photographs the damage, the load, the seal and the BOL.', 'Dispatch tells the broker or shipper right away and asks for [[Disposition|disposition]] instructions (what to do with the freight).', 'For refused freight, the driver waits for instructions: return, deliver elsewhere, or salvage. Nobody dumps or sells it.'] },
            { table: { head: ['Exception', 'Write on the BOL'], rows: [
              ['Shortage', '"Short 2 cartons, 18 of 20 received"'],
              ['Damage', '"3 cartons crushed, contents visible damage"'],
              ['Overage', '"1 extra pallet, not on BOL"'],
              ['Refusal', '"Refused: temperature 41°F, setpoint 34°F" or the receiver\'s stated reason']
            ] } },
            { h: 'Claims' },
            `Under the Carmack Amendment (49 U.S.C. § 14706), carriers are generally liable for loss or damage to freight in interstate transport, with some defenses and limits set by contract and tariff (the carrier's published rules and rates). Carriers can't set a claim-filing deadline shorter than 9 months. Claims are won or lost on records: what the BOL said at pickup (a clean BOL says the freight left in good order, so any damage or a "shipper load and count" note goes on it before the driver signs), seal numbers, temperature records, photos and the exceptions noted at delivery.`,
            { callout: { kind: 'info', title: 'Who handles claims', text: 'Claims usually go to a claims or safety person, and the insurer for large ones. Dispatch\'s job is to get the facts and records the same day.' } }
          ],
          example: { title: 'The vague exception', text: `A driver delivered a load with two crushed pallets. The receiver was busy and wrote only "damaged" on the BOL, with no count, and the driver signed without checking it or taking photos. A week later the shipper filed a claim for six damaged pallets. With no count on the delivery receipt and no photos, the carrier had nothing to show that only two were damaged, and paid for six.` },
          practical: { title: 'Order the steps', blocks: [
            { exercise: { type: 'order', prompt: 'The receiver refuses part of a load for damage. Put the steps in order.', items: [
              'Driver calls dispatch and stays at the dock',
              'Exception written on the BOL and checked by the driver',
              'Photos of the damage, load, seal and BOL',
              'Dispatch notifies the broker and asks for disposition',
              'Driver follows the disposition instructions'
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'What protects the carrier most in a damage claim?', o: ['A clean BOL at pickup, photos and exceptions noted at delivery', 'A friendly relationship with the receiver\'s staff', 'Delivering ahead of the appointment', 'A newer trailer with fewer miles'], a: 0, e: 'Claims are decided on records: condition at pickup and exceptions at delivery.' },
            { t: 'mc', q: 'A receiver refuses a load. What does the driver do with the freight?', o: ['Wait for disposition instructions from dispatch', 'Return it to the shipper right away', 'Leave it at the receiver\'s gate', 'Sell it to cover costs'], a: 0, e: 'The owner of the freight decides disposition. The driver waits for instructions.' },
            { t: 'tf', q: 'Carriers can\'t set a claim-filing deadline shorter than 9 months for interstate freight under Carmack.', a: true, e: '49 U.S.C. § 14706 sets a minimum of 9 months to file a claim.' }
          ],
          takeaways: ['Driver calls in and stays; exceptions go on the BOL accurately.', 'Photos of damage, load, seal and paperwork.', 'Broker or shipper decides disposition of refused freight.', 'Claims depend on records collected the same day.'],
          tips: ['Ask drivers to photograph every load at pickup and delivery.', 'Keep reefer temperature downloads with the load paperwork.'],
          mistakes: ['Signing a clean BOL to save time.', 'Moving refused freight without instructions.']
        },
        {
          id: 'l2', title: 'Broker and Customer Communication', minutes: 12,
          objectives: ['Give status updates that are early, specific and useful', 'Report an exception with a plan, not just a problem', 'Keep communication records that support billing and claims'],
          body: [
            `Brokers and customers judge carriers on communication as much as on delivery. A late load with an early warning and a plan keeps the customer. A surprise loses them.`,
            { h: 'A useful update' },
            { table: { head: ['Weak', 'Useful'], rows: [
              ['"Running a bit behind."', '"Load NFB-452907: truck delayed by a closed I-40 ramp. New ETA 14:30, appointment 13:00. Can the receiver take us at 14:30, or should we book tomorrow 07:00?"'],
              ['"Driver\'s there."', '"Checked in at 07:52 for 08:00 appointment, door 14."'],
              ['"There\'s a problem with the load."', '"Receiver counts 2 cartons short of 20. Noted on BOL, photos attached. Please advise disposition."']
            ] } },
            { ul: ['Include the load number, the facts, the new time and a proposed solution.', 'Send it as soon as you know, not when you\'re sure.', 'Use the channel the rate con or customer requires (often email or the broker\'s app) so there\'s a record.', 'Follow up when things change again.'] },
            { callout: { kind: 'info', title: 'Tracking apps', text: 'Many brokers require location sharing through their tracking app for the length of the load. Agree it at booking, and tell the driver what it involves.' } }
          ],
          example: { title: 'The 06:00 email', text: `A truck broke down overnight. At 06:00 the dispatcher emailed the broker: unit, location, repair ETR, new delivery ETA, and an offer to recover the load with another truck by 11:00. The broker updated the receiver and kept the appointment. The broker gave the carrier its next three loads.` },
          practical: { title: 'Rewrite the update', blocks: [
            { msg: { kind: 'bad', title: 'Before', text: 'truck broke down will let u know' } },
            { msg: { kind: 'good', title: 'After', text: 'Load CFL-2207 / NFB-452907: tractor down with an electrical fault at I-40 exit 216. Shop ETR 13:00. New delivery ETA tomorrow 07:00 (appt today 16:00). Option: recovery truck can deliver today at 18:30. Which do you prefer?' } }
          ] },
          check: [
            { t: 'mc', q: 'Which update is most useful to a broker?', o: ['"Running a bit behind, will keep you posted."', 'Load number, cause, new ETA and a proposed solution', '"Will update you later when we know more."', '"The driver is doing the best he can."'], a: 1, e: 'Facts, times and options let the broker act.' },
            { t: 'mc', q: 'When should you tell a broker about a likely delay?', o: ['As soon as you know it\'s likely', 'After the appointment is missed', 'Only if they ask', 'At the end of the day'], a: 0, e: 'Early notice gives everyone time to adjust.' },
            { t: 'tf', q: 'Sending updates in writing helps when billing detention or handling claims later.', a: true, e: 'Written updates are records that support accessorials and claims.' }
          ],
          takeaways: ['Updates are early, specific and include a plan.', 'Always include the load number and times.', 'Use the required channel and keep records.', 'Follow up when things change.'],
          tips: ['Keep a few update templates for delays, breakdowns and exceptions.', 'Copy your own team on broker emails about exceptions.'],
          mistakes: ['Waiting until you\'re sure before warning anyone.', 'Phone-only updates with no written record.']
        },
        {
          id: 'l3', title: 'Rate Confirmations and Negotiation', minutes: 13,
          objectives: ['Check a rate confirmation for the terms that cost money', 'Compare offers on all-in rate per mile including empty miles', 'Negotiate accessorials and terms, not just the rate'],
          body: [
            `The rate confirmation is the contract for the load. Reading it before accepting saves arguments later.`,
            { h: 'What to check' },
            { ul: ['Load number, pickup and delivery locations, dates and appointment times.', '[[Linehaul]] and [[Fuel surcharge|fuel surcharge]], or an [[All-in rate|all-in rate]].', 'Detention, layover and TONU terms, including notice and proof rules.', 'Equipment and special requirements (tracking app, temperature, tarps, team).', 'Payment terms and the documents required.', 'Penalties: late fees, tracking non-compliance fines.'] },
            { h: 'Compare offers properly' },
            `A higher rate isn't always the better load. Count the empty miles (deadhead) to the pickup, and where the delivery leaves the truck for its next load.`,
            { table: { head: ['', 'Load A', 'Load B'], rows: [
              ['Rate', '$1,800', '$2,000'],
              ['Loaded miles', '600', '620'],
              ['Deadhead to pickup', '20 mi', '180 mi'],
              ['All-in rate per total mile', '$1,800 / 620 = $2.90', '$2,000 / 800 = $2.50'],
              ['Delivery area', 'Strong outbound freight', 'Weak outbound freight']
            ] } },
            { h: 'Negotiate the terms' },
            { ul: ['Ask for detention terms that match the facility (some are known for long waits).', 'Ask for TONU if the load is likely to cancel.', 'Get any changes (extra stop, new appointment) added to a revised rate con before the driver acts on them.', 'Be ready to decline. A load that loses money keeps a truck busy without paying.'] }
          ],
          example: { title: 'The extra stop', text: `A broker called the driver directly to add a second delivery 40 miles away. The driver did it. The carrier invoiced $150 for the stop; the broker refused because the rate con showed one stop. The dispatcher now tells drivers: no changes without a revised rate con from dispatch.` },
          practical: { title: 'Pick the better load', blocks: [
            { exercise: { type: 'choose', prompt: 'Both loads run Tuesday. Which is better for the truck?', options: [
              { text: 'Load A: $1,800, 600 loaded miles, 20 mi empty, delivers into a strong freight market', correct: true, why: 'Higher all-in rate per mile and a good place to find the next load.' },
              { text: 'Load B: $2,000, 620 loaded miles, 180 mi empty, delivers into a weak market', correct: false, why: 'The headline rate is higher but the all-in rate per mile is lower, and the next load is harder to find.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'What should be added before a driver does an extra stop a broker asked for?', o: ['A revised rate confirmation', 'A phone call from the driver', 'A note in the driver\'s log', 'Nothing, it can be billed later'], a: 0, e: 'Changes belong on a revised rate con, or the charge may be refused.' },
            { t: 'mc', q: 'Load A pays $1,800 for 620 total miles; Load B pays $2,000 for 800 total miles. Which pays more per total mile?', o: ['Load A, about $2.90', 'Load B, about $2.50', 'They are equal', 'Load B, about $3.20'], a: 0, e: '$1,800 / 620 ≈ $2.90; $2,000 / 800 = $2.50.' },
            { t: 'tf', q: 'Detention and TONU terms are negotiable before you accept a load.', a: true, e: 'Terms are part of the deal. Negotiate them before accepting.' }
          ],
          takeaways: ['Read the rate con before accepting: rate, accessorials, requirements, penalties, payment.', 'Compare loads on all-in rate per total mile, and where they end.', 'Changes go on a revised rate con first.', 'Declining a bad load is a valid choice.'],
          tips: ['Keep notes on facilities with long waits and price them in.', 'Save every rate con with the load file.'],
          mistakes: ['Comparing loads by headline rate only.', 'Letting drivers accept changes directly from brokers.']
        }
      ]
    },
    /* ---------------- Advanced M3 ---------------- */
    {
      id: 'm3', title: 'Performance and Compliance', summary: 'Dispatch metrics, and staying compliant from the dispatch seat.',
      lessons: [
        {
          id: 'l1', title: 'Dispatch Metrics', minutes: 12,
          objectives: ['Calculate the core dispatch metrics', 'Explain what drives each metric', 'Use metrics to improve plans, not to blame drivers'],
          body: [
            `A few numbers show whether dispatch is working: are trucks on time, loaded and earning?`,
            { table: { head: ['Metric', 'Formula', 'What moves it'], rows: [
              ['On-time pickup and delivery', 'On-time stops ÷ all stops', 'Realistic plans, early warnings, breakdowns'],
              ['Empty mile %', 'Empty miles ÷ total miles', 'Load selection, lane balance, backhauls'],
              ['Revenue per total mile', 'Revenue ÷ all miles (loaded + empty)', 'Rates and empty miles'],
              ['Revenue per truck per week', 'Revenue ÷ trucks ÷ weeks', 'Utilization, rates, downtime'],
              ['Utilization', 'Miles or hours used ÷ available', 'Planning, driver availability, maintenance downtime']
            ] } },
            `Look at trends over weeks, and by lane, customer and driver. A single bad week is noise; a customer whose loads are always late is a planning problem.`,
            { callout: { kind: 'info', title: 'Maintenance matters', text: 'Breakdowns and unplanned downtime hit on-time and utilization directly. Sharing these metrics with maintenance helps both teams plan PMs around loads.' } }
          ],
          example: { title: 'The late customer', text: `On-time delivery was 91% overall but 68% for one grocery customer. The loads weren't late because of drivers: the appointments were booked with 45-minute transit buffers on a congested route. Re-planning with 90 minutes lifted that customer to 94%.` },
          practical: { title: 'Calculate', blocks: [
            { msg: { kind: 'note', title: 'Week 23, truck T-127', text: 'Loaded miles 2,350 · Empty miles 410 · Revenue $7,452' } },
            `Total miles 2,760. Empty mile % = 410 ÷ 2,760 ≈ **14.9%**. Revenue per total mile = $7,452 ÷ 2,760 = **$2.70**.`
          ] },
          check: [
            { t: 'mc', q: 'A truck ran 2,000 loaded and 500 empty miles. What is its empty mile percentage?', o: ['20%', '25%', '33%', '50%'], a: 0, e: '500 ÷ 2,500 total miles = 20%.' },
            { t: 'mc', q: 'Which metric shows whether trucks are earning across all the miles they run?', o: ['Revenue per total mile', 'Number of loads booked', 'Average driver age', 'Fuel card count'], a: 0, e: 'Revenue per total mile includes empty miles.' },
            { t: 'tf', q: 'A customer whose loads are often late may point to a planning problem rather than driver problems.', a: true, e: 'Patterns by customer or lane usually show planning issues.' }
          ],
          takeaways: ['Track on-time, empty mile %, revenue per mile, revenue per truck and utilization.', 'Look at trends by lane, customer and driver.', 'Fix plans before blaming people.', 'Share downtime data with maintenance.'],
          tips: ['Review metrics weekly in a short meeting.', 'Break on-time down by cause: plan, breakdown, facility, weather.'],
          mistakes: ['Reacting to one bad week.', 'Using metrics to blame drivers for planning problems.']
        },
        {
          id: 'l2', title: 'Compliance from the Dispatch Seat', minutes: 13,
          objectives: ['Recognize driver coercion and avoid it', 'Handle unassigned driving, personal conveyance and yard moves by policy', 'Know which dispatch decisions affect the carrier\'s safety record'],
          body: [
            `Dispatch decisions show up in the carrier's safety record. Hours of Service violations count in FMCSA's [[CSA]] system (the safety scores roadside inspections feed), and pressure on drivers can be illegal.`,
            { h: 'Coercion' },
            `FMCSA's coercion rule (49 CFR 390.6) prohibits carriers, shippers, receivers and brokers from coercing drivers to operate in violation of safety rules, including Hours of Service. Threatening a driver's job or loads because they refuse to drive past their hours, or while too ill or fatigued, can be coercion. Drivers can report it to FMCSA.`,
            { compare: {
              yes: { title: 'OK', items: ['"Can you make the 19:00 appointment within your hours?"', '"If not, I\'ll ask the receiver to move it."', 'Asking a driver to confirm hours in the ELD'] },
              no: { title: 'Not OK', items: ['"Make it on time or you\'re off the next load."', '"Just don\'t log the last hour."', 'Pressuring a driver who says they\'re too tired'] }
            } },
            { h: 'ELD situations that need a policy' },
            { table: { head: ['Situation', 'Dispatch should'], rows: [
              ['Unassigned driving events', 'Make sure they\'re assigned to the right driver or explained (for example, a shop road test), per company procedure'],
              ['Personal conveyance', 'Follow company policy and FMCSA guidance; it can\'t be used to move a load forward for the company'],
              ['Yard moves', 'Only on private property such as a terminal or customer yard that company policy approves; ask safety before treating any public-road move as a yard move. Yard moves are on-duty time'],
              ['Edits to logs', 'Only the driver edits and certifies their own logs; no pressure to edit']
            ] } },
            { callout: { kind: 'info', title: 'Ask safety', text: 'When you\'re unsure whether something is allowed (exceptions, personal conveyance, adverse conditions), ask the safety department before the driver acts.' } }
          ],
          example: { title: 'The threat that cost more', text: `A dispatcher told a fatigued driver to keep going or lose next week's loads. The driver parked and reported it. The carrier faced an FMCSA investigation. The company retrained dispatchers: hours and fatigue are the driver's call; dispatch re-plans.` },
          practical: { title: 'Choose the response', blocks: [
            { exercise: { type: 'choose', prompt: 'A driver says: "I\'m wiped out, I need to stop now, I\'ll be 3 hours late." You:', options: [
              { text: '"Stop and rest. I\'ll update the broker and the receiver."', correct: true, why: 'Fatigue is a safety issue. Re-plan around it.' },
              { text: '"Just push the last 2 hours, you\'ll be fine."', correct: false, why: 'Pressuring a fatigued driver to keep driving can be coercion and is dangerous.' },
              { text: '"If you stop, I\'ll have to give your next load to someone else."', correct: false, why: 'That threat is the kind of pressure the coercion rule prohibits.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'Which statement could be coercion under FMCSA rules?', o: ['"Make it on time or you\'re off the next load."', '"Can you make it within your hours?"', '"I\'ll ask the receiver to move the appointment."', '"Check your hours in the ELD."'], a: 0, e: 'Threatening loads or jobs to push a driver past safety rules can be coercion.' },
            { t: 'mc', q: 'Who edits and certifies a driver\'s ELD logs?', o: ['The driver', 'The dispatcher', 'The broker', 'The shop'], a: 0, e: 'Drivers edit and certify their own logs; carriers may propose edits the driver must accept.' },
            { t: 'tf', q: 'Personal conveyance can be used to move a load closer to delivery for the company.', a: false, e: 'Personal conveyance is personal use, not to advance a load for the company.' }
          ],
          takeaways: ['Coercing drivers to break safety rules is prohibited (49 CFR 390.6).', 'Hours and fatigue are the driver\'s call; dispatch re-plans.', 'Unassigned driving, personal conveyance and yard moves follow policy.', 'Ask safety when unsure.'],
          tips: ['Ask "can you within your hours?", never "you have to".', 'Review unassigned driving events daily with safety.'],
          mistakes: ['Joking about "fixing" logs.', 'Ignoring unassigned driving events from shop road tests.']
        }
      ]
    }
  ],
  final: { id: 'opsadvanced-final', kind: 'exam', title: 'Operations Advanced Final: A Week on the Board', minutes: 25 }
};

const OPS_EXP = {
  id: 'opsexpert', dept: 'operations', tier: 'Expert',
  level: 'Operations Expert', title: 'Operations Management', short: 'Ops. Expert',
  icon: 'route', color: 'var(--track-operations)', certTitle: 'Operations Management Certified',
  summary: 'For operations managers and senior planners: know your cost per mile, price lanes, design a balanced network, plan capacity for peaks, keep drivers, choose partners safely, and run operations on KPIs and good data.',
  outcomes: ['Build a cost per mile from fixed and variable costs', 'Price a lane with fuel surcharge and empty miles', 'Plan a balanced lane network', 'Plan capacity for seasonal peaks and disruptions', 'Improve driver retention through planning and communication', 'Run operations on KPIs and clean system data'],
  modules: [
    /* ---------------- Expert M1 ---------------- */
    {
      id: 'm1', title: 'Operations Economics', summary: 'Cost per mile, pricing lanes, and designing the network.',
      lessons: [
        {
          id: 'l1', title: 'Cost per Mile', minutes: 15,
          objectives: ['Separate fixed costs from variable costs', 'Calculate cost per mile for a truck or fleet', 'Use cost per mile to judge loads and lanes'],
          body: [
            `You can't price freight or judge a load without knowing what a mile costs you. Cost per mile is the floor under every rate decision.`,
            { table: { head: ['Type', 'Examples', 'Behaves'], rows: [
              ['Variable (per mile)', 'Fuel, driver mileage pay, tires, maintenance and repair, tolls', 'Rises with miles driven'],
              ['Fixed (per period)', 'Truck and trailer payments or depreciation, insurance, permits, licenses, office and dispatch staff, software', 'Same whether the truck runs or not']
            ] } },
            { h: 'The calculation' },
            `Cost per mile = (fixed costs for the period + variable costs for the period) ÷ total miles in the period, loaded and empty. Fixed costs per mile fall as miles rise, which is why idle trucks are expensive.`,
            { msg: { kind: 'note', title: 'One truck, one month (fictional)', text: 'Fixed: payment $2,400 + insurance $1,300 + overhead share $1,500 = $5,200\nVariable: fuel $0.62/mi, driver $0.65/mi, maintenance + tires $0.20/mi = $1.47/mi\nMiles: 9,000\nCost per mile = $5,200 / 9,000 + $1.47 = $0.58 + $1.47 = $2.05' } },
            { callout: { kind: 'info', title: 'Benchmarks', text: 'The American Transportation Research Institute (ATRI) publishes an annual "Operational Costs of Trucking" report with industry average costs per mile. Use it to sanity-check your numbers, but price on your own costs.' } }
          ],
          example: { title: 'Fewer miles, higher cost', text: `In a slow month the same truck ran 6,000 miles instead of 9,000. Fixed cost per mile rose from $0.58 to $0.87, so the cost per mile went from $2.05 to $2.34. Loads that were profitable at 9,000 miles a month were losing money at 6,000.` },
          practical: { title: 'Calculate', blocks: [
            { exercise: { type: 'choose', prompt: 'Fixed costs $6,000 a month, variable costs $1.50 a mile, 10,000 miles. What is the cost per mile?', options: [
              { text: '$2.10', correct: true, why: '$6,000 / 10,000 = $0.60 fixed + $1.50 variable = $2.10.' },
              { text: '$1.50', correct: false, why: 'Leaves out fixed costs.' },
              { text: '$7.50', correct: false, why: 'Adds the totals instead of dividing fixed costs by miles.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'Which is a fixed cost?', o: ['Insurance', 'Fuel', 'Driver mileage pay', 'Tires'], a: 0, e: 'Insurance is paid whether the truck runs or not.' },
            { t: 'mc', q: 'What happens to cost per mile when a truck runs fewer miles?', o: ['It rises, because fixed costs are spread over fewer miles', 'It falls, because less fuel is used overall', 'It stays the same, since rates don\'t change', 'It depends only on the price of diesel'], a: 0, e: 'Fixed costs per mile rise when miles fall.' },
            { t: 'tf', q: 'Cost per mile should be calculated on total miles, including empty miles.', a: true, e: 'Empty miles cost money too.' }
          ],
          takeaways: ['Know fixed versus variable costs.', 'Cost per mile = total costs ÷ total miles.', 'Idle trucks raise cost per mile.', 'Benchmark with ATRI; price on your own numbers.'],
          tips: ['Recalculate monthly; fuel and insurance change.', 'Track cost per mile by truck to find outliers.'],
          mistakes: ['Pricing loads on fuel cost alone.', 'Using loaded miles only.']
        },
        {
          id: 'l2', title: 'Pricing Lanes and Fuel Surcharge', minutes: 14,
          objectives: ['Build a lane price from cost, empty miles and margin', 'Explain how a fuel surcharge tied to a diesel index works', 'Choose between contract and spot freight for a lane'],
          body: [
            `A lane price has to cover the loaded miles, the empty miles that come with the lane, and a margin.`,
            { h: 'A simple lane price' },
            { ol: ['Loaded miles + expected empty miles = total miles for the lane.', 'Total miles × cost per mile = cost of the lane.', 'Add margin.', 'Check against the market: spot rates and what customers pay.'] },
            { h: 'Fuel surcharge' },
            `Many contracts pay a base rate plus a fuel surcharge (FSC) that moves with diesel prices. The FSC usually uses the U.S. Energy Information Administration's (EIA) weekly on-highway diesel price as its index: when the index is above an agreed base price, the carrier is paid extra per mile, often calculated by dividing the difference by an assumed fuel economy.`,
            { msg: { kind: 'note', title: 'Example FSC (fictional terms)', text: 'Base price $1.25/gal · assumed 6.0 mpg\nEIA weekly diesel this week: $3.85/gal\nFSC = ($3.85 − $1.25) / 6.0 = $0.433 per mile' } },
            { h: 'Contract or spot' },
            { table: { head: ['', 'Contract', 'Spot'], rows: [
              ['Rates', 'Agreed for a period (often a year)', 'Set load by load at market'],
              ['Volume', 'More predictable', 'Varies'],
              ['Risk', 'Locked in if the market rises', 'Exposed if the market falls'],
              ['Use for', 'Core lanes and reliable customers', 'Filling gaps and backhauls']
            ] } }
          ],
          example: { title: 'The one-way lane', text: `A carrier priced a Chicago–Miami contract lane on loaded miles only. Freight out of Miami was weak, so trucks ran 300 empty miles to reload. Re-priced with the empty miles included, the lane needed a higher rate, or a contracted backhaul out of Florida.` },
          practical: { title: 'Price the lane', blocks: [
            { exercise: { type: 'choose', prompt: '800 loaded miles, about 200 empty miles to reload, cost per mile $2.10, target markup 10% on cost. Roughly what should the load pay (before fuel surcharge)?', options: [
              { text: 'About $2,310', correct: true, why: '1,000 miles × $2.10 = $2,100; plus a 10% markup = $2,310. (A true 10% margin would be $2,100 ÷ 0.9 ≈ $2,333.)' },
              { text: 'About $1,850', correct: false, why: 'Loaded miles only: 800 × $2.10 × 1.1. Leaves out the empty miles.' },
              { text: 'About $2,100', correct: false, why: 'Covers cost with no margin.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'What index do fuel surcharge programs commonly use?', o: ['The EIA weekly on-highway diesel price', 'The price at the nearest truck stop', 'The broker\'s estimate', 'The driver\'s fuel receipts'], a: 0, e: 'The EIA weekly diesel price is the common, public index.' },
            { t: 'mc', q: 'Why include empty miles in a lane price?', o: ['They are part of the cost of serving the lane', 'Brokers require it under federal law', 'They raise the fuel surcharge paid', 'They reduce the truck\'s insurance costs'], a: 0, e: 'If the lane forces empty miles, the price must pay for them.' },
            { t: 'tf', q: 'Spot freight is often used to fill gaps and backhauls around contract lanes.', a: true, e: 'Contract freight covers core lanes; spot fills the rest.' }
          ],
          takeaways: ['Lane price = (loaded + empty miles) × cost per mile + margin.', 'Fuel surcharge usually follows the EIA weekly diesel index.', 'Contract for core lanes; spot for gaps and backhauls.', 'Check prices against the market.'],
          tips: ['Keep empty mile history by lane to price accurately.', 'Review contract lanes when costs change sharply.'],
          mistakes: ['Pricing on loaded miles only.', 'Signing a contract lane without a fuel surcharge.']
        },
        {
          id: 'l3', title: 'Network and Lane Planning', minutes: 13,
          objectives: ['Describe headhaul, backhaul and lane balance', 'Design a network that keeps trucks loaded and drivers home', 'Choose between dedicated, regional and long-haul operations'],
          body: [
            `A network is the set of lanes your trucks run. A good network keeps trucks loaded in both directions and gets drivers home on time.`,
            { table: { head: ['Term', 'Meaning'], rows: [
              ['Headhaul', 'The direction with more freight and better rates'],
              ['Backhaul', 'The return direction, usually with less freight and lower rates'],
              ['Lane balance', 'How evenly freight flows both ways'],
              ['Freight density', 'How much freight is available in an area'],
              ['Triangle routing', 'Three lanes in a loop that return the truck home loaded']
            ] } },
            { h: 'Design choices' },
            { table: { head: ['Model', 'Strength', 'Watch for'], rows: [
              ['Dedicated (one customer, set routes)', 'Predictable volume and home time', 'Depends on one customer'],
              ['Regional', 'Drivers home more often; good density', 'Shorter loads, more stops'],
              ['Long-haul (OTR, "over the road")', 'High miles per truck', 'Harder home time; more empty miles to reposition']
            ] } },
            { ul: ['Map where your trucks deliver and where they reload; the gaps are your empty miles.', 'Find customers or backhaul partners in the weak direction.', 'Plan home time into the network, not as an exception.', 'Review the network quarterly as customers change.'] }
          ],
          example: { title: 'The triangle', text: `A fleet ran Atlanta–Chicago loaded and Chicago–Atlanta mostly empty. It added a contract Chicago–Nashville load and a Nashville–Atlanta load. The three-lane loop ran loaded on every leg, and drivers still got home every week.` },
          practical: { title: 'Spot the weak lane', blocks: [
            { msg: { kind: 'note', title: 'Lane summary (last quarter)', text: 'Dallas → Phoenix: 42 loads · Phoenix → Dallas: 9 loads, 31 trucks returned empty or repositioned\nDallas → Houston: 30 loads · Houston → Dallas: 28 loads' } },
            `Phoenix → Dallas is the problem: 31 empty returns. Options: find a Phoenix-area customer, triangle through another market, or price the empty miles into the Dallas → Phoenix rate. Dallas–Houston is well balanced.`
          ] },
          check: [
            { t: 'mc', q: 'What is a backhaul?', o: ['The return direction, usually with less freight', 'The busiest lane in the whole network', 'A load moved part of the way by rail', 'An extra delivery stop added to a load'], a: 0, e: 'Backhaul is the return direction, typically weaker freight.' },
            { t: 'mc', q: 'Which model usually gives the most predictable home time?', o: ['Dedicated routes for one customer', 'Long-haul spot freight', 'Random load board freight', 'Brokered one-way loads'], a: 0, e: 'Dedicated routes repeat, so home time is predictable.' },
            { t: 'tf', q: 'Triangle routing can turn an empty return into loaded miles.', a: true, e: 'A third lane can bring the truck home loaded.' }
          ],
          takeaways: ['Know your headhauls, backhauls and lane balance.', 'Empty returns show where the network needs customers.', 'Triangles and backhaul partners fill gaps.', 'Plan home time into the network.'],
          tips: ['Map last quarter\'s deliveries and reloads on one page.', 'Ask sales to target customers in weak directions.'],
          mistakes: ['Adding headhaul customers without fixing the backhaul.', 'Treating home time as an afterthought.']
        }
      ]
    },
    /* ---------------- Expert M2 ---------------- */
    {
      id: 'm2', title: 'Capacity and People', summary: 'Seasonal peaks and disruptions, driver retention, and choosing freight partners safely.',
      lessons: [
        {
          id: 'l1', title: 'Capacity Planning, Peaks and Disruptions', minutes: 14,
          objectives: ['Anticipate seasonal and event-driven changes in freight', 'Plan trucks, drivers and maintenance around peaks', 'Prepare for disruptions such as weather and enforcement events'],
          body: [
            `Freight isn't steady. Planning ahead for known peaks and likely disruptions keeps service up and costs down.`,
            { table: { head: ['Event', 'Typical effect'], rows: [
              ['Produce seasons', 'High reefer demand in growing regions, shifting through the year'],
              ['Retail peak (late summer to the holidays)', 'Higher dry van volumes, tighter capacity'],
              ['Month-end and quarter-end', 'Shippers push volume out; rates can rise'],
              ['CVSA International Roadcheck (usually in May)', 'Many drivers avoid the road during the inspection blitz, so capacity tightens'],
              ['Hurricanes and winter storms', 'Closures, relief freight, sudden rate spikes'],
              ['Holidays', 'Driver time off; receivers closed']
            ] } },
            { h: 'Plan ahead' },
            { ul: ['Use last year\'s volumes by customer and lane as the starting forecast, adjusted for what customers tell you.', 'Schedule [[PM|PMs]] (preventive maintenance) and planned repairs before the peak, not during it. Agree this with maintenance.', 'Plan driver time off with drivers early, so peak coverage is known.', 'Line up partner carriers before the peak for overflow.', 'Agree with customers which loads have priority if capacity runs short.'] },
            { h: 'Disruption plans' },
            { ul: ['Weather: a stop-driving rule for severe conditions, safe parking options, and a way to tell customers fast.', 'A system outage (ELD, TMS, telematics): paper backup procedures and who has authority.', 'A key customer\'s facility closing: who reroutes and who calls.'] }
          ],
          example: { title: 'PMs in October', text: `A fleet always found its trucks in the shop during November peak. Working with maintenance, operations moved PMs and planned repairs into September and October. In peak, unplanned downtime fell and the fleet took more holiday freight.` },
          practical: { title: 'Peak plan', blocks: [
            { exercise: { type: 'multi', prompt: 'It\'s August. Which steps prepare for retail peak? Select all that apply.', options: [
              { text: 'Bring forward PMs and planned repairs into September and October', correct: true, why: 'Keeps trucks available during peak.' },
              { text: 'Agree driver time-off plans now', correct: true, why: 'Peak coverage is known early.' },
              { text: 'Line up partner carriers for overflow', correct: true, why: 'Capacity is hard to find once peak starts.' },
              { text: 'Wait to see how busy November gets', correct: false, why: 'Too late to add capacity or move maintenance.' },
              { text: 'Sell spare trailers in September to cut costs', correct: false, why: 'Peak needs more capacity, not less.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'Why does capacity often tighten during CVSA International Roadcheck?', o: ['Some drivers avoid the road during the inspection blitz', 'Diesel prices are frozen for the week', 'Brokers close their offices for the week', 'Manufacturers recall trucks for inspection'], a: 0, e: 'Many drivers stay off the road during the 72-hour blitz.' },
            { t: 'mc', q: 'When should PMs be scheduled relative to a known peak?', o: ['Before the peak', 'During the peak', 'Only after a breakdown', 'Whenever the shop has time'], a: 0, e: 'Planned maintenance before peak keeps trucks available.' },
            { t: 'tf', q: 'Last year\'s volumes by customer and lane are a reasonable starting point for a peak forecast.', a: true, e: 'Start from history, then adjust for what customers tell you.' }
          ],
          takeaways: ['Know your seasonal and event peaks.', 'Move PMs and time off out of peaks, with maintenance and drivers.', 'Line up partners and customer priorities early.', 'Have plans for weather and system outages.'],
          tips: ['Keep a yearly calendar of peaks and enforcement events.', 'Review last year\'s peak problems in August.'],
          mistakes: ['Planning peak in November.', 'Scheduling PMs without talking to operations.']
        },
        {
          id: 'l2', title: 'Driver Retention and Home Time', minutes: 13,
          objectives: ['Identify the operational causes of driver turnover', 'Plan home time and miles drivers can rely on', 'Build a working relationship between dispatch and drivers'],
          body: [
            `Replacing a driver costs recruiting, training and lost revenue from an empty truck. Pay matters, but many of the reasons drivers leave are operational: unpredictable home time, waiting at docks, poor communication and feeling disrespected.`,
            { table: { head: ['Driver complaint', 'Operations fix'], rows: [
              ['"I never know when I\'ll get home."', 'Plan home time into the network and keep the promise'],
              ['"I sit at docks for free."', 'Bill and pass on detention; avoid or price slow facilities'],
              ['"Dispatch doesn\'t listen."', 'Regular check-ins; act on problems drivers raise'],
              ['"My miles are all over the place."', 'More consistent lanes; explain slow weeks early'],
              ['"My truck is always broken."', 'Work with maintenance on repeat failures and PM timing']
            ] } },
            { h: 'The dispatcher\'s role' },
            { ul: ['Be honest about loads, delays and home time.', 'Treat hours, fatigue and safety calls as the driver\'s decision.', 'Fix the problems drivers raise, or explain why not.', 'Recognize good work.'] },
            { callout: { kind: 'tip', title: 'Measure it', text: 'Track turnover by dispatcher, terminal and fleet type, and ask leaving drivers why. Patterns show where operations can help.' } }
          ],
          example: { title: 'Home on Friday', text: `A regional fleet promised drivers home every Friday but missed it about one week in three. Planning started from Friday home time and worked backward through the week's loads. Missed home times fell sharply, and so did turnover in the next six months.` },
          practical: { title: 'Choose the response', blocks: [
            { exercise: { type: 'choose', prompt: 'A good driver says they\'re quitting because home time keeps slipping. What do you do first?', options: [
              { text: 'Find out what happened each time, fix the planning cause, and commit to a date you can keep', correct: true, why: 'Addresses the reason and rebuilds trust.' },
              { text: 'Offer a one-time bonus and change nothing', correct: false, why: 'The cause stays; the driver will leave later.' },
              { text: 'Tell them all drivers have the same problem', correct: false, why: 'Dismissive, and confirms the complaint.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'Which is an operational cause of driver turnover?', o: ['Unpredictable home time', 'The color of the truck', 'The company logo', 'The office location'], a: 0, e: 'Home time, waiting and communication are common operational causes.' },
            { t: 'mc', q: 'Who makes the call on fatigue and hours?', o: ['The driver', 'The broker', 'The customer', 'Sales'], a: 0, e: 'Safety decisions are the driver\'s, and dispatch re-plans.' },
            { t: 'tf', q: 'Tracking turnover by dispatcher can show where operations can help.', a: true, e: 'Patterns by dispatcher or terminal point to fixable causes.' }
          ],
          takeaways: ['Many reasons drivers leave are operational.', 'Plan home time in and keep the promise.', 'Honest communication and acting on problems build trust.', 'Track turnover patterns and exit reasons.'],
          tips: ['Start weekly planning from drivers\' home days.', 'Share driver feedback on trucks with maintenance.'],
          mistakes: ['Treating retention as an HR problem only.', 'Promising home time you can\'t plan for.']
        },
        {
          id: 'l3', title: 'Freight Partners and Fraud', minutes: 13,
          objectives: ['Choose brokers and partner carriers with care', 'Recognize freight fraud patterns that hit operations', 'Set approval rules for new partners'],
          body: [
            `Operations works with brokers, customers and sometimes partner carriers for overflow. Each relationship carries payment, service and fraud risk.`,
            { h: 'Choosing partners' },
            { ul: ['Brokers: check FMCSA broker authority and bond, payment history (credit tools or industry references), and how they handle detention and claims.', 'Partner carriers: authority, insurance confirmed with the insurer, safety record, and contact details that match FMCSA records.', 'Customers: credit check before extending payment terms.'] },
            { h: 'Fraud patterns' },
            { table: { head: ['Pattern', 'Warning signs'], rows: [
              ['Fake broker', 'Contact details don\'t match FMCSA; rates well above market; pressure to move fast'],
              ['Double brokering', 'Your load appears with another carrier; the "carrier" you booked asks to change pickup arrangements'],
              ['Identity theft of a real carrier', 'Familiar name, new phone or email; recently changed FMCSA contact details'],
              ['Payment diversion', 'Request to change where you send money, or where you\'ll be paid']
            ] } },
            { h: 'Approval rules' },
            `Set a rule that new brokers, partner carriers and payment changes need checks and a second approver. Fraud usually succeeds when one person, under time pressure, can say yes alone.`,
            { callout: { kind: 'info', title: 'Security department', text: 'The Security Academy\'s Expert level covers vetting carriers and vendors in more depth.' } }
          ],
          example: { title: 'Too good a rate', text: `A new "broker" offered a load at $1.00 a mile over market with immediate pickup. Its phone didn't match the FMCSA record for the company name it used. The real broker confirmed it had no such load. Declining cost nothing; accepting could have meant hauling stolen freight unpaid.` },
          practical: { title: 'Approve or check?', blocks: [
            { exercise: { type: 'classify', prompt: 'Sort each request.', categories: ['Proceed normally', 'Check and second approver'], items: [
              { text: 'Regular broker sends a load through its usual system and contacts', answer: 'Proceed normally', why: 'Known partner, known channel.' },
              { text: 'New broker, rate well above market, wants pickup in one hour', answer: 'Check and second approver', why: 'A new broker, a high rate and a rush are classic fraud signs.' },
              { text: 'Partner carrier asks to be paid to a new bank account', answer: 'Check and second approver', why: 'A bank change request is the payment diversion pattern.' },
              { text: 'A carrier you use often, but with a new email domain', answer: 'Check and second approver', why: 'A new domain can mean someone is impersonating the carrier.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'What is a common sign of a fake broker?', o: ['Contact details that don\'t match FMCSA records', 'A long payment history', 'A signed broker-carrier agreement', 'Rates close to market'], a: 0, e: 'Mismatched contact details are a key warning sign.' },
            { t: 'mc', q: 'What reduces fraud when approving new partners?', o: ['A second approver after checks', 'Faster approvals', 'Approving by phone only', 'Letting drivers approve'], a: 0, e: 'Two people and set checks make fraud harder under time pressure.' },
            { t: 'tf', q: 'A rate well above market with pressure to move fast is a warning sign.', a: true, e: 'Fraudsters use high rates and urgency.' }
          ],
          takeaways: ['Check brokers, carriers and customers before trusting them.', 'Know the fraud patterns: fake brokers, double brokering, identity theft, payment diversion.', 'New partners and payment changes need checks and a second approver.', 'Work with security on vetting.'],
          tips: ['Keep an approved partner list and review it.', 'Share fraud attempts with your team the same day.'],
          mistakes: ['Chasing a high rate without checking the broker.', 'One person approving new partners alone.']
        }
      ]
    },
    /* ---------------- Expert M3 ---------------- */
    {
      id: 'm3', title: 'Running Operations', summary: 'KPIs and operating ratio, and the systems that run operations.',
      lessons: [
        {
          id: 'l1', title: 'KPIs and Operating Ratio', minutes: 13,
          objectives: ['Calculate operating ratio and explain what it shows', 'Choose a small set of KPIs for operations', 'Report performance with trends and actions'],
          body: [
            `Managers need a small set of numbers, called **KPIs** (key performance indicators), that show whether the operation is healthy, and the discipline to act on them.`,
            { h: 'Operating ratio' },
            `Operating ratio = operating expenses ÷ operating revenue. An operating ratio of 0.92 (92%) means 92 cents of every revenue dollar goes to costs, leaving 8 cents of operating profit. Lower is better; above 100% means the operation loses money.`,
            { table: { head: ['KPI', 'Why it matters'], rows: [
              ['Operating ratio', 'Overall profitability of operations'],
              ['Revenue and cost per mile', 'Margin per mile; pricing health'],
              ['Empty mile %', 'Network efficiency'],
              ['On-time pickup and delivery', 'Service quality'],
              ['Revenue per truck per week', 'Utilization of the fleet'],
              ['Driver turnover', 'Stability and hidden cost'],
              ['Safety events and HOS violations', 'Risk and compliance']
            ] } },
            { h: 'Reporting' },
            { ul: ['One page, weekly or monthly, with trends.', 'Each KPI has an owner and a target.', 'Explain the biggest movements and what you\'ll do.', 'Share maintenance-related KPIs (downtime, breakdowns) with maintenance.'] }
          ],
          example: { title: 'Profitable miles, unprofitable month', text: `Revenue per mile looked strong, but the operating ratio rose to 101% in a quarter. The cause was utilization: 14 trucks sat without drivers. The fix was recruiting and parking two trucks, not chasing higher rates.` },
          practical: { title: 'Calculate', blocks: [
            { exercise: { type: 'choose', prompt: 'Operating revenue $2,400,000; operating expenses $2,256,000. What is the operating ratio?', options: [
              { text: '94%', correct: true, why: '$2,256,000 ÷ $2,400,000 = 0.94.' },
              { text: '6%', correct: false, why: 'That is the operating margin, not the ratio.' },
              { text: '106%', correct: false, why: 'Revenue divided by expenses, upside down.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'An operating ratio of 103% means:', o: ['Operating costs exceed revenue', 'A 3% operating profit', 'Revenue grew 3% this year', 'Costs fell by 3% overall'], a: 0, e: 'Above 100%, expenses are greater than revenue.' },
            { t: 'mc', q: 'Trucks without drivers mainly hurt which KPI?', o: ['Revenue per truck per week', 'The fuel surcharge per mile', 'The detention rate per hour', 'Seal compliance at pickup'], a: 0, e: 'Idle trucks earn nothing but still carry fixed costs.' },
            { t: 'tf', q: 'For operating ratio, lower is better.', a: true, e: 'A lower ratio means a smaller share of revenue goes to costs.' }
          ],
          takeaways: ['Operating ratio = operating expenses ÷ operating revenue; lower is better.', 'Keep a small KPI set with owners and targets.', 'Report trends and actions.', 'Share downtime KPIs with maintenance.'],
          tips: ['Put the operating ratio at the top of the monthly report.', 'Ask "what will we do?" for every KPI that moved.'],
          mistakes: ['Watching revenue per mile and ignoring utilization.', 'Too many KPIs with no owners.']
        },
        {
          id: 'l2', title: 'Operations Systems and Data', minutes: 12,
          objectives: ['Describe what a transportation management system (TMS) does', 'Connect TMS, ELD, telematics and maintenance data', 'Keep operational data clean enough to trust'],
          body: [
            `Operations runs on systems: a **transportation management system (TMS)** for loads, rates and billing; ELD and telematics for hours and location; and maintenance software for the trucks. Decisions are only as good as the data in them.`,
            { table: { head: ['System', 'Holds', 'Feeds'], rows: [
              ['TMS', 'Customers, loads, rates, stops, documents, invoices', 'Billing, KPIs, customer updates'],
              ['ELD and telematics', 'Hours of Service, location, engine data, events', 'Planning, ETAs, safety, maintenance alerts'],
              ['Maintenance system', 'Units, [[PM|PMs]], work orders, costs', 'Truck availability, cost per mile']
            ] } },
            { h: 'Make them work together' },
            { ul: ['Use the same unit numbers in every system.', 'Feed truck availability (PM due, in shop) from maintenance into planning.', 'Capture stop times automatically where possible (geofences) to support detention and on-time KPIs.', 'Close loads completely: documents scanned, accessorials entered, before billing.'] },
            { h: 'Data quality' },
            `Small errors add up: a wrong unit number, a missing stop time, an accessorial never entered. Set owners for data, check exceptions weekly, and fix the process that created the error.`,
            { callout: { kind: 'info', title: 'Software & Platforms', text: 'The Software & Platforms section of this academy describes common telematics and maintenance platforms and what each is used for.' } }
          ],
          example: { title: 'Two unit numbers', text: `Maintenance called a truck "1127" and the TMS called it "T-127". Planning kept booking it on loads while it was in the shop for a PM. Matching unit numbers across systems and sharing the shop schedule ended the double-booking.` },
          practical: { title: 'Find the data problems', blocks: [
            { exercise: { type: 'multi', prompt: 'Which of these will cause bad decisions? Select all that apply.', options: [
              { text: 'Different unit numbers for the same truck in TMS and maintenance', correct: true, why: 'Systems can\'t match availability to planning.' },
              { text: 'Stop times missing on a third of loads', correct: true, why: 'Detention and on-time KPIs become unreliable.' },
              { text: 'Accessorials entered after invoices are sent', correct: true, why: 'Revenue is lost or invoices are rejected.' },
              { text: 'Geofence arrival times captured automatically', correct: false, why: 'That improves data quality.' },
              { text: 'Loads entered with the correct reference numbers', correct: false, why: 'Correct references help decisions; they don\'t cause bad ones.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'What does a TMS mainly manage?', o: ['Loads, rates, stops, documents and invoices', 'Engine fault codes and derates', 'Driver medical cards and licenses', 'Tire tread depths and pressures'], a: 0, e: 'A TMS runs the freight side: loads through billing.' },
            { t: 'mc', q: 'Why feed maintenance data into planning?', o: ['So trucks due for PM or in the shop aren\'t booked on loads', 'So brokers can see each truck\'s repair costs', 'So sales can raise freight rates on old trucks', 'So the TMS can replace the ELD for hours'], a: 0, e: 'Planning needs to know which trucks are actually available.' },
            { t: 'tf', q: 'Using the same unit numbers in every system helps them work together.', a: true, e: 'Matching identifiers lets data connect.' }
          ],
          takeaways: ['TMS for loads and billing; ELD and telematics for hours and location; maintenance software for trucks.', 'Share availability between maintenance and planning.', 'Use automatic stop times where possible.', 'Give data an owner and fix the processes that create errors.'],
          tips: ['Run a weekly exceptions report: missing documents, stop times, accessorials.', 'Agree unit numbering rules across departments.'],
          mistakes: ['Different names for the same truck in different systems.', 'Billing before the load file is complete.']
        }
      ]
    }
  ],
  final: { id: 'opsexpert-final', kind: 'exam', title: 'Operations Expert Final: The Quarterly Review', minutes: 30 }
};
TRACKS.push(OPS_ADV, OPS_EXP);
