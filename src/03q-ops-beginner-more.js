/* ---------------------------------------------------------------------------
   CONTENT — OPERATIONS BEGINNER, modules 3–4: the daily dispatch desk and
   the road. Regulations cited by section (49 CFR): 395.3 (driving limits),
   390.6 (driver coercion), 392.9 (cargo securement checks), 392.14
   (hazardous conditions), 392.22 (warning devices), 658.17 / 23 U.S.C. 127
   (federal weight limits). States and companies may set stricter or
   different rules; lessons say so. Loads, people and amounts are fictional.
   --------------------------------------------------------------------------- */
OPERATIONS.modules.push(
  {
    id: 'm3', title: 'The Dispatch Desk', summary: 'The daily rhythm, rate confirmations, appointments, check calls and ETAs.',
    lessons: [
      {
        id: 'l1', title: 'A Day on the Dispatch Desk', minutes: 12,
        objectives: ['Describe the daily rhythm of a dispatch desk', 'Prioritize competing tasks by safety, service and cost', 'Hand over the desk so nothing is lost'],
        body: [
          `A dispatcher's day is a loop: **plan** tomorrow's loads, **watch** today's loads, **fix** what goes wrong, and **record** what happened so billing and the next shift can rely on it.`,
          { timeline: [
            { title: 'Start of shift', text: 'Read the handover notes. Check which loads are in transit, late, or at risk, and which drivers are short on hours.', owner: 'Dispatcher' },
            { title: 'Morning', text: 'Confirm pickups and appointments, answer driver check-ins, update customers on anything late.', owner: 'Dispatcher' },
            { title: 'Midday', text: 'Plan the next loads for drivers who will be empty soon. Book or accept loads within your authority.', owner: 'Dispatcher, planner' },
            { title: 'Afternoon', text: 'Chase delivery paperwork, deal with exceptions such as detention or breakdowns, update the TMS.', owner: 'Dispatcher' },
            { title: 'Handover', text: 'Write what is open, what is promised to whom, and what the next shift must watch.', owner: 'Dispatcher' }
          ] },
          { h: 'Priorities when everything happens at once' },
          { ol: ['**Safety**: a driver in danger, a crash, a breakdown on the shoulder.', '**Legal limits**: a driver about to run out of hours, an overweight load.', '**Service**: a load that will miss its appointment.', '**Cost**: detention, empty miles, a better-paying reload.', '**Paperwork**: important, but it can wait an hour.'] },
          { compare: {
            yes: { title: 'You can do', items: ['Plan and assign loads within your authority', 'Update customers and brokers on status', 'Change a stop time with the customer\'s agreement', 'Write clear handover notes'] },
            no: { title: 'Escalate, don\'t decide', items: ['Accepting loads below the minimum rate (manager)', 'Anything that needs a driver to break hours rules (never)', 'Crashes, injuries and police involvement (safety)', 'Disputes with a customer about who pays (manager, billing)'] }
          } }
        ],
        example: { title: 'The note that saved Monday', text: 'At 18:00 Friday, a dispatcher writes in the handover: "Load 50218, T-212: receiver closed Saturday, delivery moved to Monday 07:00, broker agreed by email (attached). Driver taking 34-hour reset at the receiver\'s lot." On Saturday, the weekend dispatcher gets an angry call from the broker\'s night desk. Instead of guessing, they read the note and forward the email. Problem closed in two minutes.' },
        practical: { title: 'First things first', exercise: { type: 'order', prompt: 'Four things land at 09:10. Put them in priority order.', items: ['Driver reports smoke from the brakes on the shoulder', 'Driver has 40 minutes of driving left and is 70 minutes from the receiver', 'A load will miss its 11:00 appointment by an hour', 'Yesterday\'s proof of delivery is missing from the TMS'] } },
        check: [
          { t: 'mc', q: 'What comes first when several problems arrive together?', o: ['Missing paperwork for billing', 'A driver\'s safety on the road', 'A better-paying reload offer', 'Updating the TMS status codes'], a: 1, e: 'Safety first, then legal limits, service, cost and paperwork.' },
          { t: 'mc', q: 'What belongs in a handover note?', o: ['Only the loads delivered today', 'Open items, promises made, and what to watch', 'The dispatcher\'s personal opinions', 'Nothing, since the TMS shows everything'], a: 1, e: 'The TMS shows status, not promises and context. Write them down.' },
          { t: 'tf', q: 'Paperwork can usually wait an hour when a load is about to miss its appointment.', a: true, e: 'Service comes before paperwork, but don\'t let paperwork wait for days.' }
        ],
        takeaways: ['Plan, watch, fix, record.', 'Priorities: safety, legal limits, service, cost, paperwork.', 'Write handovers that the next shift can act on.'],
        tips: ['Start every shift with the at-risk list, not the inbox.', 'Attach customer agreements to the load record.'],
        mistakes: ['Working the inbox in order instead of by priority.', 'Promises made by phone that nobody wrote down.']
      },
      {
        id: 'l2', title: 'Reading a Rate Confirmation and Load Tender', minutes: 14,
        objectives: ['Find the key terms on a rate confirmation', 'Check that the load fits your equipment, driver and hours', 'Resolve differences before the truck rolls'],
        body: [
          `A **load tender** is an offer of a load. A **rate confirmation** ("rate con") is the agreement for one load between broker and carrier. Whatever the rate con says is what you will be held to, and what billing will invoice against. Read it before the truck rolls, not after.`,
          { table: { head: ['Section', 'Check'], rows: [
            ['Parties', 'Broker name and authority number match who you spoke to'],
            ['Pickup and delivery', 'Addresses, dates, appointment times or windows, reference numbers'],
            ['Equipment', 'Trailer type and length, reefer temperature, straps or tarps for flatbed'],
            ['Commodity and weight', 'What it is, how heavy, whether it\'s hazmat or high value'],
            ['Rate', 'Line haul, fuel, total; matches what was agreed'],
            ['Accessorials', 'Detention (free time and hourly rate), layover, lumper, TONU'],
            ['Special terms', 'Tracking requirements, fines, payment terms, paperwork rules']
          ] } },
          { h: 'Does it fit?' },
          `Check the load against reality: right trailer, a driver with enough hours to make the appointments, weight within legal limits, and any endorsement it needs, such as hazmat. A load that doesn't fit is better turned down than failed.`,
          { callout: { kind: 'warning', title: 'Fix it in writing, before pickup', text: 'If the rate con differs from what was agreed (a lower rate, a missing stop, no detention terms), ask the broker for a corrected rate con before the truck goes. A promise by phone is hard to bill.' } },
          { compare: {
            yes: { title: 'You can do', items: ['Read and check every rate con', 'Ask the broker to correct errors', 'Decline loads that don\'t fit your equipment or hours'] },
            no: { title: 'Escalate, don\'t decide', items: ['Signing terms with fines or unusual liability (manager)', 'Rates below your minimum (manager)', 'Brokers you can\'t verify (manager, security)'] }
          } }
        ],
        example: { title: 'The missing second stop', text: 'A dispatcher agreed by phone on a two-stop load at $2,400. The rate con arrived with one stop at $2,100. They asked for a corrected rate con before pickup and got it within the hour. When the second stop took three hours, the detention terms were in writing too.' },
        practical: { title: 'Check the rate con', exercise: { type: 'multi', prompt: 'Agreed by phone: 53\' reefer at 34°F, two stops, $3,150 all-in, detention $50/h after 2 h. The rate con says: 53\' reefer at 34°F, one stop, $3,150, no detention terms. What do you ask the broker to fix? Select all that apply.', options: [
          { text: 'Add the second stop', correct: true, why: 'Missing stops mean unpaid work.' },
          { text: 'Add the detention terms', correct: true, why: 'Without them, detention is hard to bill.' },
          { text: 'Change the temperature setting', correct: false, why: 'It matches what was agreed.' },
          { text: 'Change the rate', correct: false, why: 'The total matches the agreement.' }
        ] } },
        check: [
          { t: 'mc', q: 'What is a rate confirmation?', o: ['The driver\'s weekly pay statement from payroll', 'The agreement for one load between broker and carrier', 'A state permit for an oversize or overweight load', 'The receiver\'s signed receipt for the delivered freight'], a: 1, e: 'The rate con sets the terms for that load.' },
          { t: 'mc', q: 'The rate con is missing the detention terms you agreed. When should you fix it?', o: ['After delivery, on the invoice', 'Before the truck picks up', 'Only if detention happens', 'At the end of the month'], a: 1, e: 'Get a corrected rate con before pickup.' },
          { t: 'tf', q: 'If a load needs equipment you don\'t have, it\'s better to decline it than to fail it.', a: true, e: 'Failed loads cost money and reputation.' }
        ],
        takeaways: ['The rate con is what you\'ll be held to and billed against.', 'Check parties, stops, equipment, rate, accessorials and terms.', 'Fix differences in writing before pickup.'],
        tips: ['Keep a checklist next to your screen until it\'s automatic.', 'Save the corrected rate con to the load record.'],
        mistakes: ['Dispatching on a phone promise.', 'Missing a reefer temperature or a tarp requirement.']
      },
      {
        id: 'l3', title: 'Appointments and Check Calls', minutes: 13,
        objectives: ['Tell appointment, window and first-come first-served pickups apart', 'Run check calls that capture what matters', 'Warn the customer early when a stop is at risk'],
        body: [
          `Shippers and receivers run docks with limited doors and staff. How they schedule decides when your driver must be there.`,
          { table: { head: ['Type', 'Meaning', 'Risk'], rows: [
            ['Appointment', 'A set time, for example 08:00', 'Late arrival may be refused or reworked'],
            ['Window', 'Any time within a range, for example 06:00–14:00', 'Arriving late in the window means a long wait'],
            ['First come, first served (FCFS)', 'No appointment; served in order of arrival during open hours', 'Long waits at busy times']
          ] } },
          { h: 'Check calls' },
          `A check call is a status update from the driver, by phone, app or tracking. Many brokers require them at set points: loaded, departed, daily, arrived, empty. Capture the facts each time:`,
          { ul: ['Where the truck is, and when', 'Loaded or empty, with the piece count and seal number when loaded', 'Any problem: delay, damage, short count, breakdown', 'New ETA if it changed'] },
          { callout: { kind: 'tip', title: 'Bad news early', text: 'Tell the broker or customer as soon as you know a stop is at risk, with a new ETA. Early warning lets them move the appointment; a surprise usually costs a rework fee or the load.' } },
          { compare: {
            yes: { title: 'You can do', items: ['Request and confirm appointments', 'Run check calls and record them', 'Warn customers of delays with a new ETA'] },
            no: { title: 'Escalate, don\'t decide', items: ['Agreeing to pay a rework or late fee (manager)', 'Refused loads (manager, customer service)', 'Sharing load details with anyone you can\'t verify (security)'] }
          } }
        ],
        example: { title: 'Two hours of warning', text: 'At 05:30, a driver reports a closed highway and a 90-minute detour. The dispatcher calls the broker at 05:40, before the 08:00 appointment. The receiver moves it to 10:30. A second carrier who called at 08:15 was rescheduled to the next day.' },
        practical: { title: 'Which pickup type?', exercise: { type: 'classify', prompt: 'Match each instruction to its type.', categories: ['Appointment', 'Window', 'FCFS'], items: [
          { text: '"Arrive at 07:30, door 12"', answer: 'Appointment', why: 'A set time and door is an appointment.' },
          { text: '"Pickup between 06:00 and 15:00"', answer: 'Window', why: 'Any time within a range.' },
          { text: '"Open 07:00–16:00, no appointment needed"', answer: 'FCFS', why: 'Served in order of arrival.' }
        ] } },
        check: [
          { t: 'mc', q: 'What is FCFS?', o: ['A set appointment time at the dock', 'Served in order of arrival during open hours', 'A fee for a late delivery', 'A form of payment term'], a: 1, e: 'First come, first served.' },
          { t: 'mc', q: 'Which detail matters most on a "loaded" check call?', o: ['The weather at the dock', 'Piece count and seal number', 'The driver\'s favorite route', 'The name of the forklift driver'], a: 1, e: 'They protect you if the receiver reports a shortage.' },
          { t: 'wwyd', q: 'At 06:00 you learn a truck will miss its 09:00 appointment. You:', o: ['Wait to see if it catches up', 'Tell the broker now with a new ETA', 'Tell the driver to speed up', 'Cancel the load'], a: 1, e: 'Early warning lets the customer reschedule.' }
        ],
        takeaways: ['Know whether each stop is an appointment, a window or FCFS.', 'Check calls: location, status, count, seal, problems, ETA.', 'Bad news early.'],
        tips: ['Note dock hours and appointment rules for regular customers.', 'Ask for appointment confirmations in writing.'],
        mistakes: ['Calling about a missed appointment after it was missed.', 'Check calls with no seal number or count.']
      },
      {
        id: 'l4', title: 'Tracking Loads and Updating ETAs', minutes: 14,
        objectives: ['Estimate an ETA that includes driving limits and breaks', 'Use tracking data without over-trusting it', 'Update ETAs when the plan changes'],
        body: [
          `An ETA is a promise. A good one is based on distance, realistic speed, the driver's legal hours and planned stops, not on miles divided by the speed limit.`,
          { h: 'The hours that shape an ETA' },
          { table: { head: ['Property-carrying rule (49 CFR 395.3)', 'Limit'], rows: [
            ['Driving time', 'Up to 11 hours after 10 consecutive hours off duty'],
            ['On-duty window', 'No driving after the 14th hour since coming on duty'],
            ['Break', '30 minutes off driving after 8 hours of driving'],
            ['Weekly', '60 hours in 7 days or 70 hours in 8 days, depending on the carrier\'s schedule']
          ] } },
          { note: 'There are exceptions, such as adverse driving conditions and the short-haul exception. Compliance or safety decides when they apply; dispatch doesn\'t plan on them.' },
          { h: 'A simple ETA' },
          { ul: ['Miles ÷ realistic average speed (often 50–55 mph for long hauls with traffic and fuel stops)', '+ the 30-minute break, fuel stops and known delays', '+ a 10-hour break if the trip is longer than the driver\'s remaining hours', '= ETA, checked against the appointment'] },
          { h: 'Tracking' },
          `GPS tracking shows where the truck is, but check how old the position is. Tracking can't tell you whether the driver has hours left or whether the dock is backed up. Combine it with the driver's update.`,
          { compare: {
            yes: { title: 'You can do', items: ['Calculate and share ETAs', 'Update customers when ETAs change', 'Ask the driver about hours and conditions'] },
            no: { title: 'Escalate, don\'t decide', items: ['Using an hours exception (compliance)', 'Any ETA that needs the driver to exceed hours (never)', 'Customer penalties for late delivery (manager)'] }
          } }
        ],
        example: { title: '600 miles is not 11 hours', text: 'A new dispatcher promises a 600-mile delivery for 17:00, starting at 06:00, because "600 ÷ 60 = 10 hours". At a realistic 52 mph, the driving alone takes about 11.5 hours, beyond the 11-hour limit, plus a 30-minute break and fuel. The real ETA is the next morning after a 10-hour break. The broker is told at 06:30, not at 16:30.' },
        practical: { title: 'Estimate the ETA', exercise: { type: 'choose', prompt: 'A driver with a full 11 hours of driving available leaves at 07:00 for a 450-mile trip. Assume 50 mph average, a 30-minute break and a 30-minute fuel stop. Earliest realistic arrival?', options: [
          { text: 'About 14:30', correct: false, why: 'That\'s 450 ÷ 60 with no stops.' },
          { text: 'About 17:00', correct: true, why: '9 h driving + 1 h of stops = 10 h after 07:00.' },
          { text: 'Next morning', correct: false, why: 'Nine hours of driving fits within 11 hours.' }
        ] } },
        check: [
          { t: 'mc', q: 'How many hours may a property-carrying driver drive after 10 consecutive hours off duty?', o: ['8 hours', '11 hours', '14 hours', '16 hours'], a: 1, e: '49 CFR 395.3: 11 hours of driving.' },
          { t: 'mc', q: 'A 30-minute break is required after how much driving?', o: ['4 hours', '6 hours', '8 hours', '10 hours'], a: 2, e: '30 minutes off driving after 8 hours of driving.' },
          { t: 'tf', q: 'GPS tracking tells you how many legal driving hours a driver has left.', a: false, e: 'Tracking shows position. Hours come from the ELD and the driver.' }
        ],
        takeaways: ['ETAs include realistic speed, breaks, fuel and hours.', 'Know the 11-hour, 14-hour and 30-minute rules.', 'Check how old tracking data is.', 'Update customers as soon as the ETA changes.'],
        tips: ['Use 50 mph for long-haul estimates unless you know the lane is faster.', 'Ask the driver for hours left before promising anything.'],
        mistakes: ['Miles ÷ 60 ETAs.', 'Planning on an hours exception.']
      }
    ]
  },
  {
    id: 'm4', title: 'On the Road', summary: 'Drivers, weight and securement, weather, and breakdowns from the dispatch seat.',
    lessons: [
      {
        id: 'l1', title: 'Working with Drivers', minutes: 13,
        objectives: ['Communicate clearly and respectfully with drivers', 'Recognize and avoid driver coercion', 'Respect the driver\'s safety decisions'],
        body: [
          `Drivers do the work dispatch plans. Trust between them decides whether problems get reported early, whether good drivers stay, and whether loads move safely.`,
          { h: 'Clear instructions' },
          { ul: ['Give one complete instruction: address, appointment, reference numbers, special requirements.', 'Put it in writing as well, through the company\'s messaging or app.', 'Ask the driver to confirm, and to say if anything won\'t work.', 'Call at safe times: avoid long calls while the truck is moving.'] },
          { h: 'No coercion' },
          `Under 49 CFR 390.6, a carrier, shipper, receiver or broker must not coerce a driver to operate in violation of safety rules, such as driving beyond hours, while ill or fatigued, or with an unsafe vehicle. Threatening loss of work or pay to force it is coercion. Drivers can report it to FMCSA.`,
          { callout: { kind: 'warning', title: 'The driver decides about safety', text: 'If a driver says they are too tired to drive, the weather is too dangerous, or the truck isn\'t safe, accept it and work on the solution. Never pressure them to continue.' } },
          { compare: {
            yes: { title: 'You can do', items: ['Plan loads and explain the plan', 'Ask about hours and conditions', 'Accept a driver\'s safety call and replan', 'Tell your manager about repeated problems'] },
            no: { title: 'Escalate, don\'t decide', items: ['Discipline or pay disputes (manager, HR)', 'A driver who seems impaired (safety, immediately)', 'A customer pressuring a driver (manager)'] }
          } }
        ],
        example: { title: '"I\'m done for today"', text: 'At 15:00, a driver says he\'s exhausted after a bad night and wants to stop, though he has hours left. The dispatcher thanks him, finds secure parking nearby, and tells the broker the delivery moves to the next morning. The broker grumbles but agrees. A month later, the same driver calls early about a brake problem other drivers might have ignored, because he trusts dispatch to back him.' },
        practical: { title: 'What would you say?', exercise: { type: 'choose', prompt: 'A driver says freezing rain is making the road too slick and wants to stop. The load is due in three hours. You say:', options: [
          { text: '"The customer needs it today. Keep going slowly."', correct: false, why: 'That pressures the driver against their safety call.' },
          { text: '"Okay, find a safe place to stop. I\'ll update the customer. Let me know when conditions improve."', correct: true, why: 'Accept the safety call and handle the customer.' },
          { text: '"If you stop, I can\'t give you loads next week."', correct: false, why: 'Threatening work to force driving is coercion under 49 CFR 390.6.' }
        ] } },
        check: [
          { t: 'mc', q: 'Which statement is driver coercion?', o: ['"Tell me if anything won\'t work."', '"Drive past your hours or you lose this lane."', '"Call me when you\'re loaded."', '"Here\'s the appointment time."'], a: 1, e: 'Threatening work to force a violation is coercion.' },
          { t: 'tf', q: 'If a driver says the weather is too dangerous, dispatch should accept the call and replan.', a: true, e: 'The driver has the final say on safety.' },
          { t: 'mc', q: 'How should important instructions be given?', o: ['By phone, while the driver is on the road', 'Complete, in writing as well, and confirmed', 'Passed along through other drivers on the lane', 'When the driver asks for them, not before'], a: 1, e: 'Written, complete and confirmed instructions avoid errors.' }
        ],
        takeaways: ['Clear, complete, written instructions.', 'Coercing a driver to break safety rules is prohibited.', 'The driver decides about safety; dispatch replans.'],
        tips: ['Ask "what could go wrong with this plan?"', 'Thank drivers who report problems early.'],
        mistakes: ['Long calls while the driver is driving.', '"Just this once" pressure to stretch hours.']
      },
      {
        id: 'l2', title: 'Weight Limits and Load Securement Basics', minutes: 15,
        objectives: ['State the main federal weight limits', 'Know when cargo securement must be checked', 'Act on an overweight or shifted load'],
        body: [
          `Overweight trucks damage roads and brakes, and get fined and put out of service. Shifted cargo causes rollovers and damage claims. Dispatch can prevent both by asking the right questions before pickup.`,
          { h: 'Federal weight limits (Interstate highways)' },
          { table: { head: ['Limit', 'Weight'], rows: [
            ['Gross vehicle weight', '80,000 lb'],
            ['Single axle', '20,000 lb'],
            ['Tandem axle', '34,000 lb'],
            ['Spacing', 'The federal bridge formula limits weight by axle count and spacing']
          ] } },
          { note: 'States set limits on other roads, and some allow more with permits. A load can be under 80,000 lb gross and still overweight on one axle group.' },
          { h: 'Before pickup' },
          { ul: ['Know the load weight from the rate con, and your truck\'s empty weight.', 'Ask the driver to scale the loaded truck when weight is close to limits.', 'An axle group can often be fixed by sliding the trailer tandems or fifth wheel; a gross overweight needs the shipper to remove freight.'] },
          { h: 'Securement' },
          `Cargo must be secured under 49 CFR 393 Subpart I. The driver must inspect cargo and securement within the first 50 miles, and then again at each change of duty status, or every 3 hours or 150 miles, whichever comes first (49 CFR 392.9). Sealed trailers the driver can't open are an exception.`,
          { compare: {
            yes: { title: 'You can do', items: ['Ask for weights before pickup', 'Have the driver scale and adjust', 'Ask the shipper to rework an overweight load', 'Allow time for securement checks'] },
            no: { title: 'Escalate, don\'t decide', items: ['Running overweight "just this once" (never)', 'Oversize or overweight permits (permits team, manager)', 'Damage claims from shifted cargo (claims)'] }
          } }
        ],
        example: { title: 'Under 80,000 but still overweight', text: 'A loaded truck scales at 78,600 lb gross, under the limit, but the drive tandem shows 35,400 lb. The driver slides the trailer tandems forward, which moves weight from the drives to the trailer axles, rescales, and gets 33,900 lb on the drives with the trailer tandem still under 34,000 lb. No ticket, no shipper rework. (Sliding the fifth wheel moves weight between the steer and drive axles instead, and some states limit how far the tandems can go.)' },
        practical: { title: 'Legal or not?', exercise: { type: 'classify', prompt: 'Federal Interstate limits. Legal or overweight?', categories: ['Legal', 'Overweight'], items: [
          { text: 'Gross 79,500 lb, drives 33,800 lb, trailer tandem 33,900 lb', answer: 'Legal', why: 'All are under 80,000 lb gross and 34,000 lb per tandem.' },
          { text: 'Gross 81,200 lb', answer: 'Overweight', why: 'Above 80,000 lb gross.' },
          { text: 'Gross 77,000 lb, trailer tandem 35,100 lb', answer: 'Overweight', why: 'Tandem above 34,000 lb.' },
          { text: 'Gross 72,000 lb, steer 11,800 lb, drives 30,100 lb', answer: 'Legal', why: 'All are within the federal limits.' }
        ] } },
        check: [
          { t: 'mc', q: 'What is the federal gross weight limit on the Interstate?', o: ['60,000 lb', '80,000 lb', '100,000 lb', '120,000 lb'], a: 1, e: '80,000 lb gross, plus axle limits.' },
          { t: 'mc', q: 'What is the federal tandem axle limit?', o: ['20,000 lb', '34,000 lb', '40,000 lb', '50,000 lb'], a: 1, e: '34,000 lb per tandem group.' },
          { t: 'mc', q: 'When must the driver first check cargo securement after loading?', o: ['Within the first 50 miles', 'At the end of the trip', 'Only if the cargo shifts', 'Once a week'], a: 0, e: '49 CFR 392.9: within the first 50 miles, then at intervals.' }
        ],
        takeaways: ['80,000 gross; 20,000 single axle; 34,000 tandem.', 'A load can be legal gross and overweight on an axle.', 'Securement checks: first 50 miles, then every 3 h or 150 miles.'],
        tips: ['Ask the shipper for weight per pallet on dense freight.', 'Plan time for scaling near the shipper.'],
        mistakes: ['Checking only gross weight.', 'Rushing drivers past securement checks.']
      },
      {
        id: 'l3', title: 'Weather, Road Closures and Safety Decisions', minutes: 13,
        objectives: ['Check weather and road conditions before dispatching', 'Apply the hazardous-conditions rule', 'Replan and communicate when conditions change'],
        body: [
          `Weather causes more delays than almost anything else, and some of the worst crashes. Dispatch can't control it, but can plan for it.`,
          { h: 'Before dispatch' },
          { ul: ['Check the forecast along the route, not just at the ends.', 'Check state road condition services (most states run a 511 service) for closures and chain laws.', 'Watch for high wind with empty or light trailers, which can blow over.', 'Build extra time into the ETA, and tell the customer early.'] },
          { h: 'The rule' },
          `Under 49 CFR 392.14, drivers must use extreme caution in hazardous conditions such as snow, ice, fog, rain or smoke, reduce speed, and stop driving if conditions become sufficiently dangerous. Dispatch supports that decision.`,
          { compare: {
            yes: { title: 'You can do', items: ['Check conditions and plan around them', 'Hold a load until conditions improve', 'Find safe parking for a stopped driver', 'Update customers with new ETAs'] },
            no: { title: 'Escalate, don\'t decide', items: ['Pressuring a driver to continue (never)', 'Closing operations in a region (manager)', 'Customer penalties for weather delays (manager)'] }
          } }
        ],
        example: { title: 'The empty trailer and the wind', text: 'A forecast shows 55 mph gusts across a stretch of open highway. Two trucks are due to cross it empty after deliveries. The dispatcher holds both at the receiver\'s lot for six hours and tells the next shippers. That afternoon, three empty trailers blow over on the same stretch.' },
        practical: { title: 'Hold or go?', exercise: { type: 'classify', prompt: 'Decide for each situation.', categories: ['Go with caution', 'Hold or stop'], items: [
          { text: 'Light rain, normal visibility, loaded trailer', answer: 'Go with caution', why: 'Manageable with lower speed.' },
          { text: 'Empty trailer, 60 mph crosswind gusts forecast', answer: 'Hold or stop', why: 'An empty trailer in strong gusts can blow over.' },
          { text: 'Interstate closed by state DOT for ice', answer: 'Hold or stop', why: 'A closed road is closed; hold the load.' },
          { text: 'Driver says freezing fog makes it unsafe', answer: 'Hold or stop', why: 'The driver\'s safety call.' }
        ] } },
        check: [
          { t: 'mc', q: 'What does 49 CFR 392.14 require in hazardous conditions?', o: ['Keep normal speed to get through the area quickly', 'Extreme caution, lower speed, and stopping if it\'s too dangerous', 'Calling the customer for approval before slowing down', 'Nothing specific, since weather is a driver\'s own concern'], a: 1, e: 'Caution, reduced speed, and stopping if sufficiently dangerous.' },
          { t: 'mc', q: 'Which trailer is most at risk in high wind?', o: ['A fully loaded dry van', 'An empty or lightly loaded trailer', 'A loaded tanker', 'A loaded flatbed with steel'], a: 1, e: 'Empty trailers can blow over.' },
          { t: 'tf', q: 'Checking the forecast only at pickup and delivery is enough.', a: false, e: 'Check along the route; mountain passes and open stretches differ.' }
        ],
        takeaways: ['Check weather and closures along the route.', 'Drivers must slow down or stop in dangerous conditions.', 'Empty trailers and high wind don\'t mix.', 'Tell customers early.'],
        tips: ['Keep a list of state 511 services for your lanes.', 'Plan secure parking before a storm, not during it.'],
        mistakes: ['Dispatching into a storm to save one day.', 'Waiting for the driver to report the weather.']
      },
      {
        id: 'l4', title: 'Breakdowns from the Dispatch Seat', minutes: 14,
        objectives: ['Make sure the driver and the public are safe first', 'Hand the repair to maintenance with complete facts', 'Protect the load and the customer while the truck is down'],
        body: [
          `When a truck breaks down, maintenance owns the repair. Dispatch owns the load, the customer and the plan. Both start with the driver's safety.`,
          { h: 'First minutes' },
          { ol: ['Is the driver safe and off the travel lanes as far as possible?', 'Hazard lights on, and warning triangles placed within 10 minutes of stopping (49 CFR 392.22).', 'Exact location: road, direction, mile marker or exit.', 'Any injuries, fire, smoke or leaks? Call 911 first.'] },
          { h: 'Hand off to maintenance' },
          { ul: ['Unit numbers (tractor and trailer)', 'Location and how the truck is positioned', 'Symptoms in the driver\'s words, and warning lamps', 'Load: type, value, reefer temperature, appointment'] },
          { h: 'Protect the load' },
          `While maintenance arranges the repair, decide: wait for the repair, repower (another truck takes the trailer), or transfer the freight. Tell the customer early with a realistic plan. For reefer loads, watch the temperature; for high-value loads, involve security if the trailer will sit.`,
          { compare: {
            yes: { title: 'You can do', items: ['Check the driver is safe and warning devices are out', 'Give maintenance complete facts', 'Plan a repower and update the customer', 'Find the driver safe lodging if needed'] },
            no: { title: 'Escalate, don\'t decide', items: ['Approving repair costs (maintenance, per limits)', 'Towing a loaded trailer (maintenance, manager)', 'Freight transfers on high-value loads (security, customer)'] }
          } }
        ],
        example: { title: 'Repower in four hours', text: 'T-233 loses its turbo 180 miles from a 07:00 reefer delivery. Maintenance finds a shop that can repair it the next afternoon. Dispatch sees that T-241 is empty 60 miles away with 7 hours left. T-241 picks up the trailer, the reefer keeps running, and the load arrives at 09:30. The broker agreed to the new time at 01:30, so there\'s no penalty.' },
        practical: { title: 'Breakdown steps', exercise: { type: 'order', prompt: 'Put the dispatcher\'s steps in order.', items: ['Make sure the driver is safe and warning devices are out', 'Get the exact location and symptoms', 'Hand the repair to maintenance with the facts', 'Decide on wait, repower or transfer', 'Update the customer with a realistic plan'] } },
        check: [
          { t: 'mc', q: 'Within how long must warning devices be placed after a truck stops on the road?', o: ['10 minutes', '30 minutes', '1 hour', 'Only at night'], a: 0, e: '49 CFR 392.22: within 10 minutes.' },
          { t: 'mc', q: 'Who owns the repair decision on a breakdown?', o: ['Dispatch', 'Maintenance', 'The customer', 'The broker'], a: 1, e: 'Maintenance owns the repair; dispatch owns the load and customer.' },
          { t: 'mc', q: 'What is a repower?', o: ['Replacing the tractor\'s engine at the shop', 'Another truck takes the trailer to finish the trip', 'Recharging the reefer unit\'s battery on site', 'A heavy tow of the tractor to the nearest shop'], a: 1, e: 'A different tractor completes the load.' }
        ],
        takeaways: ['Driver and public safety first: hazards on, triangles within 10 minutes.', 'Maintenance owns the repair; dispatch owns the load.', 'Wait, repower or transfer, and tell the customer early.'],
        tips: ['Keep a map of which empty trucks are near each lane.', 'Ask maintenance for a realistic repair time before promising anything.'],
        mistakes: ['Talking about the load before checking the driver is safe.', 'Promising the customer a time before maintenance has a plan.']
      }
    ]
  }
);
OPERATIONS.outcomes.push('Run the daily dispatch desk: rate confirmations, appointments, check calls and realistic ETAs', 'Support drivers safely: no coercion, weight and securement, weather and breakdowns');
