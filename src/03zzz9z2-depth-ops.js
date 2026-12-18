/* ===========================================================================
   LESSON DEPTH — Operations Advanced and Expert (dispatch-seat lessons).
   Adds worked cases, practice and knowledge checks to the thinnest lessons
   found by tools/depth-audit.mjs. Existing questions keep their positions,
   so saved progress and review ids stay valid. Uses deepen() from
   03zzz9z-lesson-depth.js.
   Regulations cited (49 CFR): 395.1(g) sleeper-berth split, 395.3 limits,
   395.8(e) false reports, 395.28 personal conveyance and yard moves,
   395.30(c) carrier-proposed edits need the driver's approval, 396.13
   driver satisfied the vehicle is safe, 172.604 emergency response
   telephone number, 397.7 parking placarded vehicles.
   All companies, people, loads and amounts are fictional.
   =========================================================================== */
deepen('opsadvanced.m1.l1', {
  minutes: 22,
  body: [
    { h: 'Worked plan: a two-day run' },
    `The driver comes on duty at 06:00, loads from 06:30 to 08:00, and has **900 miles** to go. At 50 mph that is **18 hours of driving**: more than one day's 11, so the plan needs a 10-hour break.`,
    { table: { head: ['Time', 'Event', 'Running totals'], rows: [
      ['06:00', 'On duty; pre-trip and drive to the shipper dock', '14-hour window ends 20:00'],
      ['08:00', 'Loaded, depart', '0 h driving'],
      ['16:00', 'Stop for the 30-minute break', '8 h driving, 400 mi'],
      ['16:30–19:30', 'Drive', '11 h driving, 550 mi'],
      ['19:30–05:30', '10 hours off duty', 'Limits reset'],
      ['05:30–12:30', 'Drive 350 mi', '7 h driving'],
      ['12:30–13:00', 'Fuel', 'Arrive about 13:00 day 2']
    ] } },
    `A 14:00 appointment on day 2 fits with an hour of buffer. A 10:00 appointment does not, and no amount of hurrying changes that: book a team, a relay, or a later time.`,
    { callout: { kind: 'warning', title: 'Dock time eats the window', text: 'The 14-hour window keeps running while the driver waits at a dock on duty. A 3-hour wait at the shipper can leave a driver with 11 driving hours on paper but only 8 hours of window to use them. Plan with the window, not only the driving hours.' } },
    { callout: { kind: 'info', title: 'The 30-minute break', text: 'Since 2020 the break can be any 30 consecutive minutes not driving: off duty, in the sleeper, or on duty not driving, such as waiting at a dock (49 CFR 395.3). A long, documented dock wait often covers it.' } }
  ],
  practiceTitle: 'Plan the run',
  practice: [
    { exercise: { type: 'extract', prompt: 'Work out the numbers for this plan.', sourceLabel: 'Load plan', source: 'On duty 05:00. Loaded and departing 07:00.\nMiles: 750. Planning speed 50 mph.', fields: [
      { label: 'Driving hours needed', accept: ['15', '15 h', '15 hours'] },
      { label: 'Time the 14-hour window ends on day 1', accept: ['19:00', '7 pm', '7pm'] }
    ] } },
    { exercise: { type: 'classify', prompt: 'Does the plan fit as booked?', categories: ['Fits as booked', 'Needs a later appointment', 'Needs a team or relay'], items: [
      { text: '450 miles, driver with full hours, appointment 11 hours after departure', answer: 'Fits as booked', why: '9 hours of driving plus a break fits inside 11 hours and the window.' },
      { text: '900 miles, solo, appointment 16 hours after departure, freight not time-critical', answer: 'Needs a later appointment', why: '18 hours of driving needs a 10-hour break; moving the time is the cheapest fix.' },
      { text: '1,300 miles, must deliver in 28 hours for a production line', answer: 'Needs a team or relay', why: 'Only drivers taking turns keep the truck moving long enough.' },
      { text: '300 miles, driver has 4 driving hours left today, appointment tonight', answer: 'Needs a later appointment', why: '6 hours of driving won\'t fit in 4; deliver after the break.' },
      { text: '520 miles, full hours, appointment 13 hours after departure, short dock wait expected', answer: 'Fits as booked', why: 'About 10.4 hours of driving plus a break fits.' },
      { text: '2,000 miles coast to coast in 40 hours', answer: 'Needs a team or relay', why: 'A solo driver can\'t legally cover it in that time.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'The driver waited 3 hours at the shipper and now has 8 hours of window but 11 driving hours. The run is 500 miles. What do you plan?', options: [
      { text: '10 hours of driving tonight: the driving limit allows it', correct: false, why: 'The window closes after 8 hours; driving past it is a violation.' },
      { text: 'Drive what fits in the window, take 10 hours off, then finish and reset the ETA now', correct: true, why: 'The window is the tighter limit today; tell the customer the new ETA early.' },
      { text: 'Log the shipper wait as off duty so the window restarts', correct: false, why: 'Waiting on duty at a dock is on duty. Logging it off duty is a false log.' },
      { text: 'Ask the driver to skip the 30-minute break to gain time', correct: false, why: 'The break is required and gains nothing against the window.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'What do you check at pickup before you confirm the delivery ETA? Select all that apply.', options: [
      { text: 'Driving hours left today and when the window ends', correct: true, why: 'They decide how far the truck gets today.' },
      { text: 'Hours left in the 60/70-hour week', correct: true, why: 'A driver near the weekly limit can run out mid-trip.' },
      { text: 'How long loading actually took', correct: true, why: 'Dock time used the window.' },
      { text: 'The speed limit on the fastest road', correct: false, why: 'Plan on average speed, not the limit.' },
      { text: 'This morning\'s hours, so the plan stays stable', correct: false, why: 'Hours change by the hour; use the numbers at pickup.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A 900-mile load departs 08:00 with a solo driver on full hours. When can it realistically arrive?', o: ['About 13:00 the next day, after a 10-hour break', 'About 02:00 the next morning, if the driver keeps going', 'About 20:00 the same evening, at 75 mph on the interstate', 'Late the following night, two full days later'], a: 0, e: '18 hours of driving: 11 on day 1, 10 hours off, then about 7 more plus fuel.' },
    { t: 'mc', q: 'Which time counts against the 14-hour window?', o: ['Waiting at a dock while on duty', 'The 10 hours off before the shift', 'An off-duty 34-hour restart last week', 'Time in the sleeper the night before'], a: 0, e: 'The window runs from the start of the duty day and keeps running through dock waits.' },
    { t: 'mc', q: 'A driver waits 45 minutes at a dock, on duty, with the truck parked. Does that meet the 30-minute break rule?', o: ['Yes: any 30 minutes not driving counts', 'No: the break has to be taken off duty', 'No: it has to be taken in the sleeper berth', 'Yes, but on team trucks alone'], a: 0, e: 'Since 2020, 30 consecutive minutes of non-driving time, on or off duty, meets the break rule.' }
  ],
  takeaways: ['Plan multi-day runs hour by hour: driving, break, window, 10 hours off.', 'The 14-hour window, not the 11 hours, is often the real limit after a dock wait.'],
  tips: ['Ask for hours at pickup and rebuild the ETA if loading ran long.'],
  mistakes: ['Planning with driving hours and forgetting the window.']
});

deepen('opsadvanced.m2.l1', {
  minutes: 21,
  body: [
    { h: 'Disposition: what happens to refused freight' },
    { table: { head: ['Option', 'Who decides', 'What dispatch records'], rows: [
      ['Return to shipper', 'The shipper or the broker, in writing', 'New delivery details, seal number, extra miles for billing'],
      ['Deliver to another location', 'The shipper or the broker, in writing', 'New address and appointment on a revised rate confirmation'],
      ['Hold for inspection', 'The shipper, often with an insurer or surveyor', 'Where the trailer is held, by whom, and the daily cost'],
      ['Salvage or donate', 'The owner of the freight, in writing', 'The written instruction and a receipt from whoever takes it']
    ] } },
    `The carrier never decides on its own what happens to freight it doesn't own. Until instructions arrive, the freight stays secure and the clock is running: record waiting time for detention or storage.`,
    { h: 'A temperature refusal' },
    { dialog: [
      ['Driver', 'Receiver refused the whole load. Their probe says the product is at 41. Unit is set at 34 and reading 34 now.'],
      ['Dispatcher', 'Stay at the dock. Ask them to write the reason and their probe temperatures on the BOL, and photograph the probe readings.'],
      ['Driver', 'They wrote "refused, product 41°F". Probe photos taken.'],
      ['Dispatcher', 'Good. Send me the unit\'s set point and return-air history screen photo too. I\'m calling the broker now for instructions. Don\'t leave until we have them in writing.']
    ] },
    `The unit's download, the pulp temperatures, the set point on the BOL and the times decide whether a temperature claim lands on the carrier. A driver who leaves without them makes the claim almost impossible to defend.`
  ],
  practiceTitle: 'Handle the refusal',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which disposition fits the instruction?', categories: ['Return to shipper', 'Deliver elsewhere', 'Hold for inspection'], items: [
      { text: '"Bring it back to our warehouse in Fresno."', answer: 'Return to shipper', why: 'The freight goes back where it came from.' },
      { text: '"Take it to our second customer in Dallas, appointment tomorrow 09:00."', answer: 'Deliver elsewhere', why: 'A new consignee and appointment, on a revised rate confirmation.' },
      { text: '"Keep the trailer sealed at a secure yard until our surveyor sees it."', answer: 'Hold for inspection', why: 'The owner wants it examined before deciding.' },
      { text: '"Our insurer will inspect it at the receiver\'s yard tomorrow."', answer: 'Hold for inspection', why: 'Nothing moves until the inspection.' },
      { text: '"Return the refused pallets to origin, same seal if you can."', answer: 'Return to shipper', why: 'Back to the shipper.' },
      { text: '"Our other DC in Memphis will take the full load."', answer: 'Deliver elsewhere', why: 'A different delivery point.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A receiver refuses a load. The broker says by phone, "Just dump it, it\'s worthless." What do you do?', options: [
      { text: 'Dump it at the nearest landfill to save time', correct: false, why: 'A phone instruction leaves the carrier exposed if the owner later claims the freight.' },
      { text: 'Ask for the instruction in writing from the freight\'s owner, with who pays for disposal', correct: true, why: 'Disposal must be the owner\'s written decision, with costs agreed.' },
      { text: 'Sell the freight to cover the extra miles', correct: false, why: 'The carrier doesn\'t own the freight.' },
      { text: 'Leave the trailer at the receiver until someone decides', correct: false, why: 'Abandoning it leaves custody and costs unclear.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'A reefer load is refused for temperature. What evidence do you collect before the truck leaves? Select all that apply.', options: [
      { text: 'Receiver\'s probe temperatures written on the BOL', correct: true, why: 'They show what the receiver measured.' },
      { text: 'Photos of the unit\'s set point and current reading', correct: true, why: 'They show the unit was set and running right.' },
      { text: 'A request for the unit\'s temperature download', correct: true, why: 'The history shows what the product experienced over the trip.' },
      { text: 'The driver\'s opinion of the receiver', correct: false, why: 'Opinions don\'t help a claim.' },
      { text: 'A new set point lower than the shipper asked for', correct: false, why: 'Changing the set point now muddies the record.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Refused freight sits on your trailer. Who decides where it goes?', o: ['The freight\'s owner or broker, in writing', 'The driver, who knows the local area best', 'The receiver who refused it, by phone', 'The dispatcher, to save the truck\'s hours'], a: 0, e: 'The carrier doesn\'t own the freight. Written instructions from the owner protect everyone.' },
    { t: 'mc', q: 'Which record best defends a carrier against a temperature claim?', o: ['The reefer unit\'s temperature download', 'The driver\'s memory of the dial', 'A note saying the unit "seemed fine"', 'The receiver\'s verbal comment at the dock'], a: 0, e: 'The download shows the temperature history across the whole trip.' },
    { t: 'mc', q: 'While you wait for disposition, what should be recorded?', o: ['Waiting time and where the freight is held', 'The driver\'s lunch break and fuel stops', 'A guess at the freight\'s resale value', 'The receiver staff\'s names and opinions'], a: 0, e: 'Waiting and storage are billable and custody must be clear.' }
  ],
  takeaways: ['Refused freight moves only on the owner\'s written instructions.', 'Temperature refusals are won or lost on probe readings, set point photos and the unit download.'],
  tips: ['Ask for disposition by email even when the broker calls.'],
  mistakes: ['Dumping or selling refused freight on a phone instruction.']
});

deepen('opsadvanced.m2.l3', {
  minutes: 20,
  body: [
    { h: 'Clauses to read twice' },
    { table: { head: ['Clause', 'What to look for', 'Ask for'], rows: [
      ['Detention', 'Free time, hourly rate, notice rules, proof required', 'A free time that matches the facility; clear notice method'],
      ['TONU', 'Is there one, and how much?', 'A flat TONU for loads likely to cancel'],
      ['Tracking fines', 'Deductions if tracking drops', 'A rule that covers dead zones and app failures'],
      ['Late penalties', 'Fixed fee or open-ended', 'A capped amount, and no penalty for shipper-caused delays'],
      ['Payment terms', 'Days to pay, quick-pay fee, documents', 'Terms that match your cash flow'],
      ['Fuel', 'Included in an all-in rate or separate', 'Know which, so you compare like with like']
    ] } },
    { h: 'A negotiation call' },
    { dialog: [
      ['Broker', 'I can do $1,650 all-in, Joliet to Columbus, pick up tomorrow 08:00.'],
      ['Dispatcher', 'That receiver has averaged four-hour waits for us. Can we get two hours free and $60 an hour after, written in?'],
      ['Broker', 'Two free, $50 after.'],
      ['Dispatcher', 'Done at $50 if the rate goes to $1,700, since we deadhead 80 miles to Joliet.'],
      ['Broker', '$1,700, two free, $50 after. Sending the rate con.'],
      ['Dispatcher', 'Thanks. I\'ll confirm once I\'ve checked it matches.']
    ] },
    `Negotiate with facts: known wait times, empty miles, the market. And read the rate confirmation before the driver rolls; what was said on the phone counts only if it is written.`
  ],
  practiceTitle: 'Read and negotiate',
  practice: [
    { exercise: { type: 'extract', prompt: 'Compare the offer on all miles.', sourceLabel: 'Offer', source: 'Rate: $2,100 all-in\nLoaded miles: 640\nEmpty miles to pickup: 60', fields: [
      { label: 'Total miles', accept: ['700'] },
      { label: 'Revenue per total mile ($)', accept: ['3', '3.00', '$3', '$3.00'] }
    ] } },
    { exercise: { type: 'classify', prompt: 'What do you do with this rate confirmation term?', categories: ['Accept as written', 'Negotiate before signing', 'Decline the load'], items: [
      { text: '2 hours free, $50/hour detention, notice by email', answer: 'Accept as written', why: 'A common, clear detention term.' },
      { text: 'No detention at a receiver known for 5-hour waits', answer: 'Negotiate before signing', why: 'Ask for detention terms that match the facility.' },
      { text: '$250 deduction for any tracking gap, even in dead zones', answer: 'Negotiate before signing', why: 'Ask for a fair tracking rule that covers known coverage gaps.' },
      { text: 'Rate below your cost on a lane with no backhaul, broker won\'t move', answer: 'Decline the load', why: 'A losing load ties up the truck without paying.' },
      { text: 'Payment in 30 days with POD and invoice', answer: 'Accept as written', why: 'Standard terms with clear documents.' },
      { text: 'Requires the driver to load and unload with no pay for it', answer: 'Negotiate before signing', why: 'Driver work at the dock should be paid or removed.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'The broker adds a stop by phone. What must the revised rate confirmation show before the driver goes? Select all that apply.', options: [
      { text: 'The new stop\'s address and time', correct: true, why: 'The driver needs the details in writing.' },
      { text: 'The extra pay for the stop and miles', correct: true, why: 'Unpaid extra stops are a common billing fight.' },
      { text: 'Updated detention terms if the stop has a dock', correct: true, why: 'New dock, new waiting risk.' },
      { text: 'The broker\'s margin on the load', correct: false, why: 'Not on a rate confirmation and not your business.' },
      { text: 'The driver\'s home address', correct: false, why: 'Not needed and private.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'A broker agrees on the phone to $60/hour detention, but the rate confirmation says $40. Which applies?', o: ['The rate confirmation, unless it is revised', 'The phone agreement, since it came first', 'Whichever the driver remembers', 'The average of the two figures'], a: 0, e: 'Get the revision in writing before the driver rolls; the signed document governs.' },
    { t: 'scenario', q: 'An all-in offer of $1,500 for 500 loaded miles needs 100 empty miles. What is it per total mile?', o: ['$2.50', '$3.00', '$2.00', '$3.50'], a: 0, e: '$1,500 ÷ 600 total miles = $2.50.' },
    { t: 'mc', q: 'What gives you the strongest case for better detention terms?', o: ['Your records of past waits at that facility', 'Telling the broker every carrier wants more', 'Saying your drivers dislike that receiver', 'The rate another broker paid last year'], a: 0, e: 'Documented wait times are facts a broker can\'t easily wave away.' }
  ],
  takeaways: ['Read detention, TONU, tracking fines, late fees, payment and fuel terms before you sign.', 'Negotiate with facts: wait history, empty miles, market.'],
  tips: ['Keep a wait-time log by facility to back up detention requests.'],
  mistakes: ['Dispatching on a phone change before the revised rate confirmation arrives.']
});

deepen('opsadvanced.m3.l2', {
  minutes: 20,
  body: [
    { h: 'Personal conveyance, yard moves and edits' },
    { table: { head: ['Situation', 'The rule', 'What dispatch does'], rows: [
      ['Personal conveyance (PC)', 'Moving the truck off duty for personal use, such as from a receiver to the nearest safe rest spot. It can\'t be used to move the load closer to its destination (FMCSA guidance; 49 CFR 395.28)', 'Never suggest PC to "get closer"; follow the company PC policy'],
      ['Yard move', 'On-duty, not-driving movement inside a yard or facility (395.28)', 'Make sure drivers don\'t use yard move on public roads'],
      ['Log edits', 'A carrier can propose edits to a driver\'s ELD record, but the driver must accept or reject them (395.30(c))', 'Never change a log behind the driver\'s back; send edits through the ELD'],
      ['Unassigned driving', 'Driving recorded with no driver logged in', 'Make sure each event is assigned to the right driver or explained'],
      ['False logs', 'Making or causing a false report is a violation (395.8(e))', 'Never ask a driver to log time differently from what happened']
    ] } },
    { callout: { kind: 'warning', title: 'Words that become evidence', text: 'Messages and call recordings are reviewed in audits and lawsuits. "Just make it work" in a message to a driver who said they were out of hours can read as coercion later. Write what you mean: "Stop when your hours run out; I\'ll move the appointment."' } }
  ],
  practiceTitle: 'Stay compliant',
  practice: [
    { exercise: { type: 'classify', prompt: 'Personal conveyance or not?', categories: ['PC can apply', 'Not PC', 'Check with safety first'], items: [
      { text: 'Driver out of hours at a receiver that won\'t let them park, drives 4 miles to the nearest truck stop', answer: 'PC can apply', why: 'Moving to the nearest safe rest spot after being told to leave is a common PC use.' },
      { text: 'Driver out of hours drives 60 miles toward the next pickup "to save time tomorrow"', answer: 'Not PC', why: 'Advancing the load or the next trip is not personal use.' },
      { text: 'Driver uses the empty tractor to go to a restaurant from the truck stop', answer: 'PC can apply', why: 'Personal travel while off duty, if company policy allows it.' },
      { text: 'Driver hauls a loaded trailer home for the weekend, 200 miles off route', answer: 'Check with safety first', why: 'Loaded and far; company policy and the specific facts decide.' },
      { text: 'Driver moves the truck to the delivery dock after hours run out', answer: 'Not PC', why: 'Moving to the delivery is part of the trip.' },
      { text: 'Driver asks to use PC because a storm closed the truck stop they planned to use', answer: 'Check with safety first', why: 'Safety may need to apply the right rule for the situation.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'You notice an ELD record shows "on duty" for a period the driver says was off duty. What do you do?', options: [
      { text: 'Edit the record directly so it matches what the driver says', correct: false, why: 'Carrier edits must be proposed and accepted by the driver; you can\'t change it silently.' },
      { text: 'Propose an edit through the ELD with a note, and let the driver accept or reject it', correct: true, why: 'That is how carrier edits work under 395.30(c), with an audit trail.' },
      { text: 'Tell the driver to log off duty for the same length tomorrow to balance it', correct: false, why: 'That creates a second false record.' },
      { text: 'Leave it: small errors aren\'t worth fixing', correct: false, why: 'Inaccurate logs are violations and distort hours planning.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'Which dispatcher messages could be read as coercion? Select all that apply.', options: [
      { text: '"Make the appointment or you\'re off the good runs."', correct: true, why: 'It threatens the driver\'s loads if they keep to the rules.' },
      { text: '"Don\'t worry about the log for the last hour."', correct: true, why: 'It asks the driver to falsify their record.' },
      { text: '"If you\'re too tired, you lose this load and the next."', correct: true, why: 'It punishes the driver for refusing to drive fatigued.' },
      { text: '"How many hours do you have? I\'ll move the appointment if needed."', correct: false, why: 'It asks for facts and offers a legal fix.' },
      { text: '"Stop safely and rest; I\'ll update the customer."', correct: false, why: 'It supports the driver\'s safety decision.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Who must approve a carrier-proposed edit to a driver\'s ELD record?', o: ['The driver', 'The dispatcher who spotted it', 'The broker on the load', 'Nobody, if it is a small change'], a: 0, e: '49 CFR 395.30(c): edits proposed by the carrier need the driver\'s confirmation.' },
    { t: 'mc', q: 'Which trip can count as personal conveyance under FMCSA guidance?', o: ['Off duty to the nearest safe rest spot after unloading', 'Off duty 60 miles toward tomorrow\'s pickup to save hours', 'Off duty to the receiver\'s dock after hours run out', 'Off duty with a loaded trailer, to the next appointment city'], a: 0, e: 'PC is personal travel; it can\'t be used to advance a load or put the truck closer to the next work.' },
    { t: 'mc', q: 'Which phrase keeps a dispatcher clear of coercion?', o: ['"Stop when your hours run out; I\'ll move the time."', '"Push on tonight and we\'ll sort the log out later."', '"Make it work somehow, the customer won\'t wait."', '"Find a way to get there or I\'ll need someone else."'], a: 0, e: 'Offering a legal fix, not pressure, is the line between planning and coercion.' }
  ],
  takeaways: ['PC is personal travel off duty, never a way to advance the load.', 'Carrier log edits go through the driver; false logs are violations.'],
  tips: ['Write messages you would be happy to see read out in an audit.'],
  mistakes: ['Suggesting personal conveyance to save tomorrow\'s hours.']
});

deepen('opsadvanced.m4.l1', {
  minutes: 21,
  body: [
    { h: 'Records at every drop and hook' },
    { table: { head: ['Field', 'Why'], rows: [
      ['Trailer number and location (yard, spot or door)', 'So the next driver finds the right trailer'],
      ['Loaded or empty, and the seal number', 'Custody and theft checks'],
      ['Date and time', 'Detention and trailer-usage charges'],
      ['Condition: tires, lights, doors, mudflaps, damage photos', 'Proof of the state you received or left it in'],
      ['Reefer: fuel level and set point', 'A trailer left with an empty tank can lose the load']
    ] } },
    `On power-only and pool trailers, the driver must still be satisfied the trailer is safe before driving it (49 CFR 396.13). Someone else's trailer with a soft tire or a dead marker light is now your roadside inspection.`,
    { h: 'A pool audit' },
    `A shipper pool should hold 12 of your trailers. The weekly check shows: 8 on GPS at the shipper, 2 at your yard, 1 at a repair shop and 1 with no ping for 9 days. That missing trailer is either sitting unnoticed at another customer or gone. Find it before the next week's loads count on it, and before the customer counts on a trailer that isn't there.`,
    { callout: { kind: 'info', title: 'Trailer usage charges', text: 'Some contracts charge the customer for keeping pool trailers too long or using them for their own storage. The charge only sticks if your drop and hook records show the dates.' } }
  ],
  practiceTitle: 'Run the pool',
  practice: [
    { exercise: { type: 'extract', prompt: 'Work out the pool count.', sourceLabel: 'Pool audit · Grainfield Foods', source: 'Pool target: 12 trailers\nAt shipper (GPS): 8\nAt our yard: 2\nAt repair shop: 1\nNo ping for 9 days: 1', fields: [
      { label: 'Trailers available to the shipper today', accept: ['8'] },
      { label: 'Trailers short of the target at the shipper', accept: ['4'] }
    ] } },
    { exercise: { type: 'classify', prompt: 'Which model carries this risk most?', categories: ['Live load', 'Drop-and-hook', 'Power-only'], items: [
      { text: 'The driver\'s hours run out waiting at a slow dock', answer: 'Live load', why: 'The driver waits through the loading.' },
      { text: 'A trailer goes missing from a customer\'s yard', answer: 'Drop-and-hook', why: 'Trailers sit unattended at customer sites.' },
      { text: 'Hooking a trailer someone else maintains, with unknown defects', answer: 'Power-only', why: 'The trailer isn\'t yours, so you know less about it.' },
      { text: 'Long detention arguments over who caused the wait', answer: 'Live load', why: 'Waiting time is the core of live loads.' },
      { text: 'A loaded trailer left unsealed overnight in a pool', answer: 'Drop-and-hook', why: 'Dropped loaded trailers need seals and records.' },
      { text: 'Missing interchange paperwork for the trailer owner', answer: 'Power-only', why: 'Power-only moves often need the owner\'s interchange documents.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A pool trailer hasn\'t pinged for 9 days. What do you do first?', options: [
      { text: 'Wait for the weekly audit to find it again', correct: false, why: 'Nine days is already long enough for it to be gone.' },
      { text: 'Check the last drop record and ask the customer and nearby yards to look for it', correct: true, why: 'Records show where it was left; a quick search finds most missing trailers.' },
      { text: 'Report it stolen to the police at once', correct: false, why: 'Most quiet trailers are parked somewhere unexpected; search first.' },
      { text: 'Charge the customer for it now', correct: false, why: 'You don\'t yet know where it is or who had it.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'On a power-only move, whose job is it to be satisfied the trailer is safe before driving?', o: ['The driver who will pull it', 'The broker who booked the load', 'The trailer leasing company alone', 'The shipper who loaded it'], a: 0, e: '49 CFR 396.13: the driver must be satisfied the vehicle is in safe condition before driving.' },
    { t: 'scenario', q: 'A customer disputes trailer-usage charges. What settles it?', o: ['Your dated drop and hook records', 'The driver\'s memory of the yard', 'An estimate from your yard manager', 'The customer\'s own count from memory'], a: 0, e: 'Dated records of each drop and hook are the evidence.' },
    { t: 'mc', q: 'What should be recorded when a reefer trailer is dropped?', o: ['Fuel level and set point', 'The driver\'s favourite parking spot', 'The weather forecast for next week', 'The broker\'s margin on the load'], a: 0, e: 'A reefer left with too little fuel or the wrong set point can lose the load.' }
  ],
  takeaways: ['Record trailer, place, loaded or empty, seal, time and condition at every drop and hook.', 'Audit pools weekly and chase quiet trailers fast.'],
  tips: ['Ask drivers to photograph all four sides of a trailer at hook-up.'],
  mistakes: ['Assuming a pool still holds the trailers the contract says it should.']
});

deepen('opsadvanced.m4.l2', {
  minutes: 20,
  body: [
    { h: 'Worked team plan' },
    `A 2,200-mile load leaves Monday 06:00 and must deliver Wednesday 08:00: 50 hours. At 50 mph that is **44 hours of driving**. One driver can't; a team can, because one drives while the other is in the sleeper berth.`,
    { table: { head: ['Shift', 'Driver A', 'Driver B'], rows: [
      ['Mon 06:00–16:00', 'Drives ~10 h with a 30-min break', 'Sleeper / off duty'],
      ['Mon 16:00–02:00', 'Sleeper', 'Drives ~10 h'],
      ['Tue 02:00–12:00', 'Drives', 'Sleeper'],
      ['Tue 12:00–22:00', 'Sleeper', 'Drives'],
      ['Tue 22:00–Wed 06:00', 'Drives the last stretch', 'Sleeper']
    ] } },
    `Each driver keeps their own log and limits. The plan leaves time for fuel, inspections and slower stretches; a team schedule with no slack is a schedule that fails.`,
    { h: 'Splitting the 10 hours' },
    `Under 49 CFR 395.1(g), a driver can split the 10 hours off into two periods: one of at least **7 hours in the sleeper berth**, and another of at least **2 hours** off duty or in the sleeper, adding up to at least 10. Used correctly, neither period counts against the 14-hour window. Your safety team decides how the fleet uses it.`,
    { callout: { kind: 'info', title: 'Relay handovers', text: 'At each relay swap, both drivers check the seal number against the paperwork, note the time and location, and photograph the seal. Without it, a shortage found at delivery can\'t be traced to a leg.' } }
  ],
  practiceTitle: 'Plan the fast load',
  practice: [
    { exercise: { type: 'extract', prompt: 'Work out the numbers.', sourceLabel: 'Load request', source: 'Miles: 1,800\nPlanning speed: 50 mph\nTime allowed: 40 hours', fields: [
      { label: 'Driving hours needed', accept: ['36', '36 h', '36 hours'] },
      { label: 'Hours left for stops and slack', accept: ['4', '4 h', '4 hours'] }
    ] } },
    { exercise: { type: 'classify', prompt: 'Which setup fits?', categories: ['Solo driver', 'Team', 'Relay'], items: [
      { text: '500 miles, deliver tomorrow afternoon', answer: 'Solo driver', why: 'One driver covers it in a day.' },
      { text: '2,400 miles coast to coast in 52 hours, no relay points on the lane', answer: 'Team', why: 'Only two drivers taking turns keep the truck moving.' },
      { text: 'Daily 900-mile round trip between two terminals with drivers based at each', answer: 'Relay', why: 'Drivers swap at the middle and sleep at home.' },
      { text: '1,500 miles in 30 hours, the carrier has a team free', answer: 'Team', why: 'Too far for one driver; a team fits.' },
      { text: 'Dedicated lane with a secure swap yard halfway', answer: 'Relay', why: 'A swap point makes relays practical.' },
      { text: '300 miles, two stops, same day', answer: 'Solo driver', why: 'Well within one driver\'s day.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'Two relay drivers swap a trailer. What must happen? Select all that apply.', options: [
      { text: 'Both check the seal number against the paperwork', correct: true, why: 'It proves the load wasn\'t opened on the first leg.' },
      { text: 'Time and place of the swap are recorded', correct: true, why: 'Custody is traced leg by leg.' },
      { text: 'Photos of the seal and trailer', correct: true, why: 'Evidence if anything is found wrong later.' },
      { text: 'The second driver takes over the first driver\'s log', correct: false, why: 'Each driver keeps their own log.' },
      { text: 'The seal is cut to check the load', correct: false, why: 'Cutting the seal breaks custody; only with the shipper\'s instruction.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A 1,800-mile load must arrive in 40 hours. Which plan works legally?', o: ['A team, taking turns driving and resting', 'A solo driver using the split sleeper rule', 'A solo driver at 70 mph with short breaks', 'A solo driver who restarts the 14 hours twice'], a: 0, e: '36 hours of driving in 40 is beyond any solo schedule. A team keeps the truck moving.' },
    { t: 'mc', q: 'Which sleeper-berth split meets 49 CFR 395.1(g)?', o: ['7 hours in the sleeper plus 3 hours off duty', '5 hours in the sleeper plus 5 hours off duty', '6 hours in the sleeper plus 4 hours driving', '4 hours in the sleeper twice in one day'], a: 0, e: 'One period of at least 7 hours in the sleeper and another of at least 2, totalling at least 10.' },
    { t: 'mc', q: 'Why build slack into a team schedule?', o: ['Fuel, inspections and slow roads take real time', 'Teams are paid more by most brokers when they arrive late', 'It lets one driver log both shifts on the same ELD', 'Receivers tend to prefer trucks that arrive a little late'], a: 0, e: 'A schedule with no slack fails at the first traffic jam.' }
  ],
  takeaways: ['Teams keep a truck moving; each driver keeps their own log.', 'The split sleeper rule: at least 7 in the sleeper plus at least 2, totalling 10.'],
  tips: ['Plan team shifts on paper before you quote a delivery time.'],
  mistakes: ['Selling a team schedule with no slack for fuel and inspections.']
});

deepen('opsadvanced.m4.l3', {
  minutes: 21,
  body: [
    { h: 'What the shipping paper must show' },
    { table: { head: ['Item', 'Example'], rows: [
      ['Identification number', 'UN1263'],
      ['Proper shipping name', 'Paint related material'],
      ['Hazard class', '3 (flammable liquid)'],
      ['Packing group', 'III'],
      ['Quantity and packages', '20 drums, 4,000 lb'],
      ['Emergency response telephone number', 'A number monitored whenever the material is in transport (49 CFR 172.604)']
    ] } },
    `If the paper is incomplete, the load isn't ready. Send it back to the shipper to fix; dispatch doesn't fill in hazmat details.`,
    { h: 'On the road' },
    { ul: [
      'Shipping papers within the driver\'s reach, or in the holder on the door when the driver is out of the cab',
      'A placarded vehicle must not be parked on or within 5 feet of the traveled part of a road, except briefly when the work requires it (49 CFR 397.7)',
      'Some materials can\'t be left unattended at all; others need attendance in certain places (49 CFR 397.5). Safety tells you which apply',
      'Route restrictions: some tunnels, bridges and city routes ban or limit hazmat; check before dispatch'
    ] },
    { callout: { kind: 'warning', title: 'Mixed loads', text: 'Some hazmat classes can\'t travel together in the same trailer (segregation rules, 49 CFR 177.848). A co-load or extra pickup with hazmat needs safety\'s check before you add it.' } }
  ],
  practiceTitle: 'Dispatch the hazmat load',
  practice: [
    { exercise: { type: 'classify', prompt: 'Whose job is it?', categories: ['Shipper', 'Dispatch', 'Driver'], items: [
      { text: 'Classifying the material and preparing the shipping paper', answer: 'Shipper', why: 'The shipper classifies, packages and describes hazmat.' },
      { text: 'Assigning a driver with a hazmat endorsement when placards are needed', answer: 'Dispatch', why: 'Dispatch matches the load to a qualified driver.' },
      { text: 'Keeping the shipping papers within reach in the cab', answer: 'Driver', why: 'The driver carries and presents the papers.' },
      { text: 'Checking the route for hazmat restrictions', answer: 'Dispatch', why: 'Planning a legal route is part of dispatch.' },
      { text: 'Putting the right placards on the trailer before leaving', answer: 'Driver', why: 'The driver must make sure the placards are displayed; the shipper usually provides them.' },
      { text: 'Giving the emergency response phone number on the papers', answer: 'Shipper', why: 'The shipper provides it on the shipping paper.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A driver hauling a placarded load wants to stop on the shoulder for a nap. What do you say?', options: [
      { text: '"Fine, just put your hazards on."', correct: false, why: 'Placarded vehicles must not park on or within 5 feet of the road except briefly when the work requires it.' },
      { text: '"Please find a proper parking area away from the road; tell me where you stop."', correct: true, why: '49 CFR 397.7 restricts parking placarded vehicles near the road.' },
      { text: '"Keep driving, you\'ll make the delivery sooner."', correct: false, why: 'A tired driver must rest; the fix is a safe parking place.' },
      { text: '"Take the placards off while you sleep."', correct: false, why: 'Removing required placards is a violation.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'What must the shipping paper show? Select all that apply.', options: [
      { text: 'Identification (UN or NA) number', correct: true, why: 'It identifies the material for responders.' },
      { text: 'Proper shipping name and hazard class', correct: true, why: 'Responders need them to act safely.' },
      { text: 'Emergency response telephone number', correct: true, why: 'Required for most hazmat (49 CFR 172.604).' },
      { text: 'The carrier\'s rate for the load', correct: false, why: 'Rates have nothing to do with hazmat safety.' },
      { text: 'The driver\'s years of experience', correct: false, why: 'Not part of a shipping paper.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'A hazmat shipping paper is missing the emergency response phone number. What do you do?', o: ['Hold the load until the shipper fixes the paper', 'Write in your own office number and dispatch', 'Dispatch it; the driver can call the shipper', 'Use the number from last week\'s load'], a: 0, e: 'The shipper must provide a monitored emergency number (172.604). Dispatch doesn\'t fill in hazmat data.' },
    { t: 'scenario', q: 'A customer asks you to add a pickup of a different hazmat class to a hazmat load. What comes first?', o: ['Safety checks the segregation rules', 'The driver decides if it fits', 'The broker approves the extra stop', 'The receiver confirms they can unload it'], a: 0, e: 'Some classes can\'t travel together (177.848). Safety must check before you add it.' },
    { t: 'mc', q: 'Where must the shipping papers be when the driver leaves the cab?', o: ['In the door holder or on the driver\'s seat', 'Locked away in the sleeper berth cabinet', 'With the dispatcher, sent by email', 'Inside the trailer, next to the freight'], a: 0, e: 'Responders look for them in the cab, on the seat or in the door pocket.' }
  ],
  takeaways: ['A hazmat paper needs ID number, shipping name, class, packing group, quantity and an emergency number.', 'Placarded vehicles don\'t park near the road; check routes and segregation before dispatch.'],
  tips: ['Keep safety\'s list of hazmat-qualified drivers on the board.'],
  mistakes: ['Adding a stop to a hazmat load without a segregation check.']
});

deepen('opsadvanced.m4.l4', {
  minutes: 20,
  body: [
    { h: 'Permit checklist' },
    { table: { head: ['Before you quote', 'Why'], rows: [
      ['Exact dimensions and weight of the load and the truck together', 'Permits are issued on the total, not the cargo alone'],
      ['Axle weights and spacing', 'Bridges and roads are rated per axle'],
      ['Every state (and sometimes city or county) on the route', 'Each issues its own permit'],
      ['Travel-time limits in each state', 'Curfews and weekend bans decide the schedule'],
      ['Escort and route survey needs', 'Width, height or weight can trigger pilot cars or a survey'],
      ['Permit lead time', 'Some permits take days; very large loads take longer']
    ] } },
    { h: 'Worked example' },
    `An 11-foot-wide excavator moves from Ohio to Texas through Kentucky, Tennessee and Arkansas. Each state issues a permit with its own route and hours; several ban oversize travel at night and on holiday weekends; some require an escort at that width on two-lane roads. The plan becomes: daylight only, about 450 miles a day, a pilot car where required, and four permits in hand before departure. A three-day trip in a normal truck becomes four or five days, and the quote has to say so.`,
    { callout: { kind: 'warning', title: 'The permit is the route', text: 'An oversize driver who leaves the permitted route, even for a shortcut or a fuel stop off route, is operating without a permit. Detours need the permit office\'s approval.' } }
  ],
  practiceTitle: 'Plan the big load',
  practice: [
    { exercise: { type: 'classify', prompt: 'What does this load need?', categories: ['Legal load', 'Oversize or overweight permit', 'Permit plus escort or survey'], items: [
      { text: 'Palletized freight, 42,000 lb, 53-foot van', answer: 'Legal load', why: 'Within normal size and weight limits.' },
      { text: 'A 10-foot-wide tank on a flatbed', answer: 'Oversize or overweight permit', why: 'Over 8 ft 6 in wide needs a permit.' },
      { text: 'Gross weight 88,000 lb on the interstate', answer: 'Oversize or overweight permit', why: 'Over 80,000 lb gross needs an overweight permit.' },
      { text: 'A 15-foot-tall transformer', answer: 'Permit plus escort or survey', why: 'Very tall loads often need a route survey for bridges and wires.' },
      { text: 'A 14-foot-wide house section on two-lane roads', answer: 'Permit plus escort or survey', why: 'Wide loads on narrow roads usually need escorts.' },
      { text: '45-foot flatbed with steel coils at 78,000 lb gross, axles legal', answer: 'Legal load', why: 'Within gross and axle limits.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A permitted oversize load hits a road closure on its permitted route. What does the driver do?', options: [
      { text: 'Take the shortest detour and explain later', correct: false, why: 'Leaving the permitted route without approval voids the permit for that stretch.' },
      { text: 'Stop safely and have dispatch contact the permit office for an approved detour', correct: true, why: 'Route changes need the issuing state\'s approval.' },
      { text: 'Follow the general traffic detour signs', correct: false, why: 'General detours may have low bridges or weight limits.' },
      { text: 'Wait until night when traffic is lighter', correct: false, why: 'Many permits ban night travel.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'What do you need before quoting a permitted load? Select all that apply.', options: [
      { text: 'Total dimensions and weight, truck and load together', correct: true, why: 'Permits are issued on the total.' },
      { text: 'Axle weights and spacing', correct: true, why: 'Bridge and road limits are per axle.' },
      { text: 'Each state\'s travel-time rules', correct: true, why: 'They set how many days the trip takes.' },
      { text: 'The shipper\'s favourite route', correct: false, why: 'The permit decides the route.' },
      { text: 'The driver\'s preferred fuel stops', correct: false, why: 'Stops must fit the permit; they don\'t decide it.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why can a 3-day trip take 5 days with an oversize permit?', o: ['Daylight-only travel and state curfews', 'Oversize trucks have a lower speed limit everywhere', 'Permits require a team of drivers', 'Escorts can only drive 200 miles a day'], a: 0, e: 'Travel-time limits, weekend bans and escort availability stretch the schedule.' },
    { t: 'scenario', q: 'An oversize load crosses four states. How many permits do you usually need?', o: ['One from each state on the route', 'A single federal permit for the trip', 'One from the state of origin', 'No permit, if the load is under 12 feet wide'], a: 0, e: 'Each state issues its own permit, with its own route and conditions.' },
    { t: 'mc', q: 'What triggers a route survey on many permits?', o: ['Very tall or very heavy loads', 'Any load crossing a state line', 'Loads delivered on a weekday', 'A new driver on the lane'], a: 0, e: 'Height and weight raise bridge and wire clearance questions a survey answers.' }
  ],
  takeaways: ['Permits follow total size and weight, per state, with their own route and hours.', 'The permit is the route: detours need approval.'],
  tips: ['Quote permitted loads in days, not miles: curfews set the pace.'],
  mistakes: ['Quoting an oversize load at normal transit time.']
});

deepen('opsadvanced.m5.l1', {
  minutes: 20,
  body: [
    { h: 'A northbound load, step by step' },
    { ol: [
      'At booking: confirm the importer has a customs broker, and get the broker\'s name and contact',
      'Before pickup: the shipper sends the commercial invoice and any permits to the customs broker',
      'Before arrival: the carrier sends the electronic manifest by the destination country\'s deadline, and gets confirmation',
      'At the shipper: the driver checks the paperwork matches the freight and the seal',
      'At the border: the driver presents the documents; the load is released, or sent for inspection',
      'After release: the customs broker confirms the entry; delivery goes ahead'
    ] },
    `Most border delays trace back to one of three gaps: the customs broker didn't have the documents, the manifest wasn't sent on time, or the paperwork didn't match what was in the trailer.`,
    { callout: { kind: 'info', title: 'Plan for the crossing itself', text: 'Even a clean crossing can take hours at busy ports. Build the wait into the ETA and the driver\'s hours, and know which crossings the shipper and customs broker use. An inspection can add many more hours.' } },
    { callout: { kind: 'warning', title: 'Driver eligibility', text: 'Not every driver can legally take a load across. Citizenship, passports or trusted-traveller cards, and past convictions can all matter. Compliance confirms who can cross before you assign the load.' } }
  ],
  practiceTitle: 'Get it across',
  practice: [
    { exercise: { type: 'order', prompt: 'Put the steps of a northbound crossing in order.', items: [
      'Confirm the importer\'s customs broker at booking',
      'Shipper sends the commercial invoice to the customs broker',
      'Carrier sends the electronic manifest before arrival',
      'Driver presents documents at the border',
      'Customs broker confirms release; delivery goes ahead'
    ] } },
    { exercise: { type: 'choose', prompt: 'The truck is 2 hours from the border and the customs broker still hasn\'t received the commercial invoice. What do you do?', options: [
      { text: 'Send the truck on: the border will sort it out', correct: false, why: 'A truck without a filed entry waits at the border or is turned back.' },
      { text: 'Call the shipper and customs broker now, and hold the truck at a safe place before the border if needed', correct: true, why: 'Fixing documents before arrival is far faster than at the port.' },
      { text: 'Ask the driver to describe the freight at the booth instead', correct: false, why: 'The driver can\'t replace the customs entry.' },
      { text: 'Send the invoice from your own copy without telling anyone', correct: false, why: 'Customs documents must come from the right party through the customs broker.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'What should be confirmed before a cross-border load is dispatched? Select all that apply.', options: [
      { text: 'The importer\'s customs broker and their contact', correct: true, why: 'They file the entry.' },
      { text: 'That the driver is eligible to cross', correct: true, why: 'Not every driver can.' },
      { text: 'Who sends the electronic manifest, and by when', correct: true, why: 'A missing manifest stops the truck.' },
      { text: 'The tariff classification of the goods, decided by dispatch', correct: false, why: 'Classification is for the importer and customs broker.' },
      { text: 'A cash amount for the driver to pay duties at the booth', correct: false, why: 'Duties go through the customs broker, not the driver.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Which gap causes most border delays?', o: ['Documents not with the customs broker in time', 'Trucks arriving at the port late at night', 'Trailers older than five years being checked', 'Drivers crossing without a team partner'], a: 0, e: 'Missing or late paperwork, not the truck, is the usual cause.' },
    { t: 'scenario', q: 'A new driver is assigned a load to Canada. What does compliance confirm first?', o: ['That the driver can legally cross', 'That the driver speaks French', 'That the truck has snow chains', 'That the driver has crossed before'], a: 0, e: 'Eligibility to cross is the first gate; documents and history can matter.' },
    { t: 'mc', q: 'Why build border time into the ETA?', o: ['Crossings and inspections can take hours', 'Borders close on weekends', 'Trucks must stop for 10 hours after crossing', 'Customs requires a 30-minute break'], a: 0, e: 'Busy ports and inspections take real time that the plan and the driver\'s hours must cover.' }
  ],
  takeaways: ['Confirm the customs broker, documents, manifest and driver eligibility before dispatch.', 'Plan the crossing wait into the ETA and the hours.'],
  tips: ['Keep each cross-border customer\'s customs broker contact in the load file.'],
  mistakes: ['Sending a truck to the border before the paperwork is confirmed.']
});

deepen('opsadvanced.m5.l2', {
  minutes: 20,
  body: [
    { h: 'Worked recovery' },
    `T-233 breaks down 220 miles from a reefer delivery due tomorrow 06:00. The shop gives an ETR of "tomorrow afternoon". The trailer and reefer unit are fine.`,
    { table: { head: ['Option', 'Delivery', 'Cost', 'Risk'], rows: [
      ['Wait for repair', 'Tomorrow evening', 'Driver layover; reefer fuel', 'ETR may grow; misses the appointment'],
      ['Repower with T-241 (empty 60 miles away, 9 hours left)', 'Tomorrow about 05:30', '60 deadhead miles, driver time', 'Seal check and reefer settings at handover'],
      ['Transfer to another reefer', 'Tomorrow morning if a trailer is near', 'Second trailer, labour', 'Custody, temperature and counts at transfer']
    ] } },
    `Repower wins: the trailer is fine, a driver with hours is close, and the appointment can still be met. The dispatcher records the old and new seal check, the set point and the handover time, and tells the broker before the new truck moves.`,
    { h: 'Who pays' },
    `Recovery costs follow the contract and the cause. A breakdown on the carrier's truck is usually the carrier's cost; a delay caused by the shipper or receiver may not be. Agree in writing before spending when the cost is large.`
  ],
  practiceTitle: 'Recover the load',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which recovery fits?', categories: ['Wait for repair', 'Repower', 'Transfer the freight'], items: [
      { text: 'Flat tire, roadside service 45 minutes away, delivery flexible', answer: 'Wait for repair', why: 'A short, certain fix on a flexible load.' },
      { text: 'Engine failure, trailer fine, a driver with hours 50 miles away', answer: 'Repower', why: 'Another tractor can take the trailer on.' },
      { text: 'Trailer floor broken, freight shifting', answer: 'Transfer the freight', why: 'The trailer can\'t safely carry the load.' },
      { text: 'Reefer unit dead, can\'t be fixed today, frozen freight', answer: 'Transfer the freight', why: 'Move the product to a working reefer fast.' },
      { text: 'Driver ill, truck fine, delivery tomorrow', answer: 'Repower', why: 'A new driver, or truck and driver, takes over.' },
      { text: 'Minor air leak, shop says 1 hour, appointment in 9 hours', answer: 'Wait for repair', why: 'The repair fits easily inside the time left.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'At a repower handover, what is recorded? Select all that apply.', options: [
      { text: 'The seal number, checked by both drivers', correct: true, why: 'It proves the load wasn\'t opened.' },
      { text: 'Time and place of the handover', correct: true, why: 'Custody moves at that point.' },
      { text: 'Reefer set point and current reading', correct: true, why: 'The new driver must keep the same settings.' },
      { text: 'The first driver\'s pay rate', correct: false, why: 'Not part of the custody record.' },
      { text: 'A new rate for the customer', correct: false, why: 'Pricing isn\'t decided at a roadside handover.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'The shop\'s ETR moves from 2 hours to "tomorrow". The delivery is time-critical. What now?', options: [
      { text: 'Keep waiting; shops usually beat their estimates', correct: false, why: 'A growing ETR on a time-critical load is the signal to switch.' },
      { text: 'Switch to repower or transfer now and tell the broker the new plan', correct: true, why: 'The decision point has arrived; act while the appointment can still be met.' },
      { text: 'Ask the driver to limp the truck to the receiver', correct: false, why: 'Driving a broken truck risks the driver, the public and the load.' },
      { text: 'Cancel the load and let the broker find someone', correct: false, why: 'You can still recover it yourself.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A tractor fails; the trailer is fine; delivery is tomorrow morning and a driver with hours is nearby. Best plan?', o: ['Repower with the nearby driver', 'Transfer the freight to a new trailer', 'Wait for tomorrow afternoon\'s repair', 'Ask the receiver to wait a day'], a: 0, e: 'The trailer can go on behind another tractor and still make the appointment.' },
    { t: 'mc', q: 'Why tell the broker before the new truck moves?', o: ['Tracking and paperwork must follow the new truck', 'Brokers must approve every driver change by law', 'It lets the broker charge the carrier more', 'The receiver needs the old truck\'s VIN'], a: 0, e: 'The broker updates its tracking and customer, and may need the new driver details.' },
    { t: 'mc', q: 'Who usually pays to recover a load after a carrier breakdown?', o: ['The carrier, unless the contract says otherwise', 'The receiver, since it is the one left waiting', 'The shipper, since it owns the freight on board', 'The driver who was assigned to the broken truck'], a: 0, e: 'Breakdowns on the carrier\'s equipment are normally the carrier\'s cost.' }
  ],
  takeaways: ['Compare wait, repower and transfer on delivery time, cost and risk.', 'Record seal, time, place and reefer settings at every handover.'],
  tips: ['Know which trucks are empty near your common lanes, for quick repowers.'],
  mistakes: ['Waiting on a growing ETR for a time-critical load.']
});

deepen('opsadvanced.m5.l3', {
  minutes: 20,
  body: [
    { h: 'How one wrong field travels' },
    { table: { head: ['Stage', 'What went wrong', 'What it cost'], rows: [
      ['Order entry', 'Detention free time entered as 4 hours; the rate con says 2', '—'],
      ['Tracking', 'Arrival 07:40, out 12:10: 4.5 hours', '—'],
      ['Billing', 'TMS bills 0.5 hours of detention instead of 2.5', '$100 lost at $50/hour'],
      ['Next month', 'Same customer, same wrong template, 12 loads', 'About $1,200 lost before anyone noticed']
    ] } },
    `The fix is in the order template, not on one invoice. Find where the wrong number entered, correct it there, and check the other loads it touched.`,
    { h: 'Data that must be right first time' },
    { ul: [
      'Customer and billing reference numbers (PO, load, BOL)',
      'Rate, fuel and every accessorial term from the rate confirmation',
      'Stops, appointment times and time zones',
      'Arrival, in-door and out times, from a named source',
      'Documents attached to the load, not in someone\'s inbox'
    ] },
    { callout: { kind: 'tip', title: 'Look for repeat errors', text: 'If the same kind of error shows up again and again at one stage, the problem is the process at that stage: a missing required field, a confusing screen, or a template. Fix that, not just the invoices.' } }
  ],
  practiceTitle: 'Fix it at the source',
  practice: [
    { exercise: { type: 'classify', prompt: 'At which stage did this error start?', categories: ['Order entry', 'Tracking', 'Billing'], items: [
      { text: 'The wrong customer PO number on the load', answer: 'Order entry', why: 'References are entered when the load is created.' },
      { text: 'No out time recorded at the receiver', answer: 'Tracking', why: 'Times are captured while the load moves.' },
      { text: 'Invoice sent without the POD attached', answer: 'Billing', why: 'Billing assembles the documents.' },
      { text: 'Delivery appointment entered in the wrong time zone', answer: 'Order entry', why: 'Stop times are set at entry.' },
      { text: 'Detention hours calculated from the wrong arrival time', answer: 'Tracking', why: 'The arrival time was recorded wrongly.' },
      { text: 'Lumper charge billed twice on the same invoice', answer: 'Billing', why: 'The invoice was built wrongly.' }
    ] } },
    { exercise: { type: 'extract', prompt: 'Work out what the wrong template cost.', sourceLabel: 'Billing review', source: 'Detention should be billed after 2 hours free; the template used 4.\nRate: $50/hour.\n12 loads each lost 2 billable hours.', fields: [
      { label: 'Hours lost per load', accept: ['2', '2 h', '2 hours'] },
      { label: 'Total lost ($)', accept: ['1200', '1,200', '$1,200', '$1200'] }
    ] } },
    { exercise: { type: 'choose', prompt: 'Billing finds the wrong rate on a load. What is the full fix?', options: [
      { text: 'Correct the invoice and send it', correct: false, why: 'The load record stays wrong, and reports and pay built on it stay wrong too.' },
      { text: 'Correct the load record, rebuild the invoice, and tell whoever entered it', correct: true, why: 'Fixing the source stops the error spreading and repeating.' },
      { text: 'Leave it; the customer will dispute it if it matters', correct: false, why: 'Errors that reach customers cost trust and time.' },
      { text: 'Add a credit note next month', correct: false, why: 'It hides the error without fixing the record.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'A detention charge was underbilled on 12 loads for one customer. Where do you look first?', o: ['The order template for that customer', 'The drivers\' pay records for the month', 'The receiver\'s gate log for those days', 'The fuel card statements for the trucks'], a: 0, e: 'A repeat error on one customer points to the template or entry step.' },
    { t: 'scenario', q: 'The out time at a receiver is missing in the TMS. What is lost?', o: ['The proof needed to bill detention', 'The driver\'s hours of service record', 'The customer\'s PO number', 'The fuel surcharge'], a: 0, e: 'Detention is billed on documented arrival and out times.' },
    { t: 'mc', q: 'Where should load documents live?', o: ['Attached to the load in the TMS', 'In the dispatcher\'s personal inbox', 'On the driver\'s phone only', 'In a shared drive with no load link'], a: 0, e: 'Documents attached to the load are found by billing, claims and audits.' }
  ],
  takeaways: ['An error entered at order entry travels to billing and repeats.', 'Fix errors in the record and the template, not only the invoice.'],
  tips: ['Review one week of billing corrections a month and trace each to its stage.'],
  mistakes: ['Correcting the invoice and leaving the load record wrong.']
});

deepen('opsadvanced.m5.l4', {
  minutes: 19,
  body: [
    { h: 'Five whys, worked' },
    { ol: [
      '**Why was the load late?** The driver arrived 3 hours after the appointment.',
      '**Why?** The driver ran out of hours 150 miles short.',
      '**Why?** The load was planned with 11 hours of driving, but the driver had waited 3 hours at the shipper.',
      '**Why wasn\'t the plan changed?** Nobody rechecked hours after loading.',
      '**Why?** There is no step in the process to recheck hours after a long dock wait.'
    ] },
    `The fix is a process step: "after any dock wait over 2 hours, recheck hours and the ETA". Blaming the driver would have fixed nothing.`,
    { h: 'The recovery message' },
    { msg: { kind: 'note', title: 'To the customer', text: 'Load 7710 delivered at 17:10, 3 hours after the 14:00 appointment. Cause: after a 3-hour wait at the shipper, our plan wasn\'t updated for the driver\'s hours. We have added a required hours check after long dock waits. Detention from the shipper wait has not been billed to you. Our apologies for the disruption.' } },
    `Facts, ownership, the fix and anything you are offering. No excuses, no blame on the driver, no promise you can't keep.`
  ],
  practiceTitle: 'Own the failure',
  practice: [
    { exercise: { type: 'classify', prompt: 'Is this a root cause you can fix?', categories: ['Root cause', 'Symptom', 'Outside your control'], items: [
      { text: 'No step to recheck hours after a long dock wait', answer: 'Root cause', why: 'A process gap you can close.' },
      { text: 'The driver was late', answer: 'Symptom', why: 'It describes what happened, not why.' },
      { text: 'A blizzard closed the interstate', answer: 'Outside your control', why: 'Weather can\'t be fixed; plan around it.' },
      { text: 'The appointment template doesn\'t ask for the time zone', answer: 'Root cause', why: 'A missing field you can add.' },
      { text: 'The customer was upset', answer: 'Symptom', why: 'A result, not a cause.' },
      { text: 'A bridge collapse forced a long detour', answer: 'Outside your control', why: 'An event you respond to, not one you prevent.' }
    ] } },
    { exercise: { type: 'order', prompt: 'Put the recovery steps in order.', items: [
      'Tell the customer as soon as you know, with facts and a new plan',
      'Deliver the recovery and confirm it is done',
      'Find the root cause by asking why until it is fixable',
      'Change the process and share the lesson with the team',
      'Track whether the same failure happens again'
    ] } },
    { exercise: { type: 'choose', prompt: 'Which customer message is best after a late delivery?', options: [
      { text: '"Our driver was slow. It won\'t happen again."', correct: false, why: 'Blame on the driver and a promise without a fix.' },
      { text: '"Delivered 3 hours late because our plan missed the driver\'s hours after a shipper wait. We\'ve added a check to prevent it."', correct: true, why: 'Facts, ownership and a real fix.' },
      { text: '"Traffic was terrible today."', correct: false, why: 'An excuse that hides the real cause.' },
      { text: '"Sorry for any inconvenience."', correct: false, why: 'No facts, no fix.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: '"The driver was late" is the first answer in a review. What next?', o: ['Ask why the driver was late, and keep asking', 'Write up the driver and close the review', 'Move the driver to a slower lane', 'Ask the customer what they think caused it'], a: 0, e: 'Keep asking why until you reach a process you can change.' },
    { t: 'mc', q: 'What should a recovery message to a customer contain?', o: ['Facts, ownership, the fix and any offer', 'A detailed apology for the driver\'s behaviour', 'A list of other carriers who were late too', 'A promise that it won\'t ever happen again'], a: 0, e: 'Customers want the facts and the fix, not blame or impossible promises.' },
    { t: 'mc', q: 'Why track repeat failures by customer, lane and cause?', o: ['Patterns show which fixes are working', 'It lets you bill late fees to drivers', 'Customers ask for it every week', 'It replaces the root-cause review'], a: 0, e: 'Repeats show whether a process change worked or a new one is needed.' }
  ],
  takeaways: ['Ask why until you reach a process you can change.', 'Recovery messages: facts, ownership, fix, offer.'],
  tips: ['Keep a shared log of root causes and fixes so the team learns once.'],
  mistakes: ['Stopping the review at "the driver was late".']
});

deepen('opsadvanced.m6.l1', {
  minutes: 20,
  body: [
    { h: 'Sample board, 08:00' },
    { table: { head: ['Truck', 'Status', 'Next', 'Hours', 'Flag'], rows: [
      ['T-604', 'Shoulder, I-70 mm 212', 'Low-air warning', '6 h', 'Safety'],
      ['T-611', 'Loaded', 'Appt 14:00, ETA 15:40', '9 h', 'Late, customer not told'],
      ['T-618', 'Loaded', 'Empties 09:00 tomorrow', '7 h', 'No next load'],
      ['T-620', 'Loaded', 'Appt 16:00, ETA 15:10', '10 h', 'On plan'],
      ['T-625', 'Empty', 'Home time due Friday', '2 h left this week', 'Weekly hours low']
    ] } },
    `Work it top to bottom by urgency: T-604 first (safety), then T-611 (a late load nobody has told the customer about), then T-618 and T-625 (planning), then T-620 needs nothing but its next check.`,
    { h: 'Protect planning time' },
    `Exceptions fill a day if you let them. Block two short planning windows, for example 10:00 and 15:00, to book tomorrow's loads and check home time. A truck that empties tomorrow with nothing booked is tomorrow's exception, made today.`,
    { callout: { kind: 'info', title: 'Handing a truck over', text: 'When a truck moves to another dispatcher, hand over the promises too: home time, pay questions, a doctor\'s appointment, a preferred lane. Drivers remember broken promises far longer than late loads.' } }
  ],
  practiceTitle: 'Work the board',
  practice: [
    { exercise: { type: 'classify', prompt: 'How soon does this board line need you?', categories: ['Now', 'Within the hour', 'Next planning block'], items: [
      { text: 'Driver reports smoke from the trailer brakes', answer: 'Now', why: 'Safety comes before everything else.' },
      { text: 'ETA 90 minutes past appointment, customer not yet told', answer: 'Within the hour', why: 'Tell the customer and start the reschedule quickly.' },
      { text: 'Truck empties tomorrow afternoon with no next load', answer: 'Next planning block', why: 'Book it in your planning time today.' },
      { text: 'Driver says they feel unwell and want to stop', answer: 'Now', why: 'Support the safety decision at once.' },
      { text: 'Receiver asks to move tomorrow\'s appointment by 2 hours', answer: 'Within the hour', why: 'Confirm it and check the driver\'s plan.' },
      { text: 'Driver\'s home time due in 4 days, no plan yet', answer: 'Next planning block', why: 'Plan the route home before it becomes urgent.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'What should every board line show? Select all that apply.', options: [
      { text: 'Status and next appointment with ETA', correct: true, why: 'Late risk at a glance.' },
      { text: 'Hours left today and this week', correct: true, why: 'Whether the next load is possible.' },
      { text: 'Open issue and next check time', correct: true, why: 'So nothing open is forgotten.' },
      { text: 'The driver\'s full ELD history for the month', correct: false, why: 'Too much detail for a board; keep it on the driver\'s page.' },
      { text: 'Each driver\'s personal phone contacts', correct: false, why: 'Private and not needed.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'It is 15:00 and you have not booked tomorrow\'s loads because exceptions kept coming. What is the best habit to fix this?', options: [
      { text: 'Stay late every day to catch up', correct: false, why: 'It burns you out and still leaves gaps.' },
      { text: 'Block two short planning windows each day and protect them', correct: true, why: 'Planning prevents tomorrow\'s exceptions.' },
      { text: 'Book loads only when trucks are already empty', correct: false, why: 'Empty trucks without loads are lost revenue.' },
      { text: 'Ignore routine messages until planning is done', correct: false, why: 'Routine messages still need a quick acknowledgement.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'On a 20-truck board, which line goes to the top?', o: ['A driver on the shoulder with a warning light', 'A truck on plan with a check call due in 2 hours', 'A truck that empties in two days with no load', 'A driver asking a question about last week\'s pay'], a: 0, e: 'Safety outranks every other line.' },
    { t: 'scenario', q: 'A truck empties tomorrow with no load booked. When should you act?', o: ['In today\'s planning block', 'Tomorrow, once it is empty', 'When the driver calls about it', 'At the end of the week'], a: 0, e: 'Booking ahead keeps the truck earning and avoids an exception tomorrow.' },
    { t: 'mc', q: 'What must move with a truck handed to another dispatcher?', o: ['The promises made to the driver', 'The old dispatcher\'s phone number', 'A new truck number', 'The previous week\'s fuel receipts'], a: 0, e: 'Home time and other promises must survive the handover.' }
  ],
  takeaways: ['Sort the board so safety and late loads rise to the top.', 'Protect planning time; tomorrow\'s exceptions are made today.'],
  tips: ['Colour or sort the board by "needs me now" every hour.'],
  mistakes: ['Letting exceptions crowd out planning for tomorrow.']
});

deepen('opsadvanced.m6.l2', {
  minutes: 20,
  body: [
    { h: 'Weekly view, not load by load' },
    `A truck's week matters more than one load. Compare two plans for a truck starting in Atlanta:`,
    { table: { head: ['Plan', 'Loads', 'Revenue', 'Total miles', 'Per total mile'], rows: [
      ['A: chase the top rate', 'Atlanta→Miami $1,900; Miami deadhead 350 mi; Orlando→Atlanta $1,100', '$3,000', '1,650', '$1.82'],
      ['B: stay in strong freight', 'Atlanta→Charlotte $1,000; Charlotte→Nashville $1,200; Nashville→Atlanta $900', '$3,100', '1,150', '$2.70']
    ] } },
    `Plan A has the best single rate but drags the truck into a weak market. Plan B earns slightly more revenue over far fewer miles, and leaves hours for a fourth load.`,
    { h: 'Backhauls' },
    `A **backhaul** is a load that brings the truck back toward home or a strong market. Even a backhaul below your usual rate can beat driving empty: $700 for 400 loaded miles home is better than $0 for the same 400 miles empty.`,
    { callout: { kind: 'info', title: 'Driver first', text: 'Hours, home time and safety come before revenue. A plan that pays well but breaks a home-time promise costs you the driver, and replacing a driver costs far more than one load.' } }
  ],
  practiceTitle: 'Choose the next load',
  practice: [
    { exercise: { type: 'extract', prompt: 'Compare the two loads.', sourceLabel: 'Two offers', source: 'Load E: $1,800, 120 empty miles, 480 loaded miles\nLoad F: $1,650, 20 empty miles, 530 loaded miles', fields: [
      { label: 'Load E revenue per total mile ($)', accept: ['3', '3.00', '$3', '$3.00'] },
      { label: 'Load F revenue per total mile ($)', accept: ['3', '3.00', '$3', '$3.00'] }
    ] } },
    { exercise: { type: 'choose', prompt: 'Loads E and F both pay $3.00 per total mile. Load E ends in a weak market; Load F ends near the driver\'s home, with home time due. Which?', options: [
      { text: 'Load E: higher total revenue', correct: false, why: 'Same rate per mile, a weak market afterwards and a home-time problem.' },
      { text: 'Load F: same rate per mile, ends near home when home time is due', correct: true, why: 'It keeps the promise and avoids a costly way out of a weak market.' },
      { text: 'Neither: wait for a better load tomorrow', correct: false, why: 'An idle truck earns nothing.' },
      { text: 'Load E, and move the home time to next week', correct: false, why: 'Breaking home time for no gain costs driver trust.' }
    ] } },
    { exercise: { type: 'classify', prompt: 'What matters most in this choice?', categories: ['Revenue per total mile', 'Where the truck ends up', 'Driver hours and home time'], items: [
      { text: 'Two loads, one with 200 empty miles to pickup', answer: 'Revenue per total mile', why: 'Empty miles change the real rate.' },
      { text: 'A good rate into a region with almost no outbound freight', answer: 'Where the truck ends up', why: 'The next load decides whether it was good.' },
      { text: 'A driver with 3 hours left this week is offered a 9-hour load', answer: 'Driver hours and home time', why: 'The load can\'t be legally run.' },
      { text: 'A backhaul toward home at a lower rate than usual', answer: 'Where the truck ends up', why: 'It brings the truck back to strong freight or home.' },
      { text: 'A load that pays $3.10 per loaded mile but needs 150 empty miles', answer: 'Revenue per total mile', why: 'Count all miles to compare.' },
      { text: 'Home time promised Friday 600 miles away', answer: 'Driver hours and home time', why: 'The plan must get the driver home.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Plan A earns $3,000 over 1,650 miles; Plan B earns $3,100 over 1,150 miles. Which is stronger?', o: ['Plan B: more per total mile and hours left', 'Plan A: it includes the best single rate', 'Plan A: more miles means more pay for drivers', 'They are the same, since revenue is close'], a: 0, e: 'B earns about $2.70 per total mile against $1.82, with time for another load.' },
    { t: 'mc', q: 'Why can a below-average backhaul be worth taking?', o: ['It pays for miles you would drive empty', 'Backhauls never need a rate confirmation', 'Brokers must pay backhauls weekly', 'It lets the driver skip the next pre-trip'], a: 0, e: 'Some pay for the trip home beats none.' },
    { t: 'mc', q: 'What comes before revenue when choosing the next load?', o: ['Hours, home time and safety', 'The broker you like best', 'The load with the most stops', 'The longest load available'], a: 0, e: 'A legal, safe plan that keeps promises protects the driver and the business.' }
  ],
  takeaways: ['Plan the truck\'s week, not one load.', 'Backhauls beat empty miles; driver hours and home time come first.'],
  tips: ['Keep a list of strong and weak freight markets on your lanes.'],
  mistakes: ['Chasing the top rate into a market with no way out.']
});

deepen('opsadvanced.m6.l3', {
  minutes: 19,
  body: [
    { h: 'A morning inbox, triaged' },
    { table: { head: ['Message', 'Type', 'Response'], rows: [
      ['"Trailer tire blew, on the shoulder, mile 88"', 'Safety', 'Call now; roadside help; driver safety first'],
      ['"Receiver says we\'re not on today\'s schedule"', 'Time-critical', 'Call the broker within minutes with the appointment number'],
      ['"Loaded, seal 552190, leaving now"', 'Routine', 'Acknowledge, update the board'],
      ['"Can you check my pay from last week?"', 'Admin', 'Acknowledge; batch at 15:00 or route to payroll'],
      ['"Running 20 min late for a FCFS window"', 'Routine', 'Acknowledge; no customer action needed'],
      ['"Where do I park tonight?"', 'Routine', 'Answer in the planning block, before evening']
    ] } },
    { h: 'Message templates' },
    { tabs: [
      { label: 'Dispatch', body: [{ msg: { kind: 'note', title: 'Load 4521', text: 'PU: Grainfield Foods, 1400 Mill Rd, Salina KS. Appt Tue 08:00, PU# 77410.\nDEL: Lakeview DC, 9 Harbor Ave, Joliet IL. Appt Wed 06:00, gate 3.\nNotes: 2 load bars, seal # on BOL, photo of BOL to app. Check in after loading and at 18:00.' } }] },
      { label: 'Change notice', body: [{ msg: { kind: 'note', title: 'CHANGE · Load 4521', text: 'New delivery appointment: Wed 09:00 (was 06:00). Appt # 55102. Everything else unchanged. Reply "OK 4521" when stopped.' } }] },
      { label: 'Customer update', body: [{ msg: { kind: 'note', title: 'Load 4521 / PO 8812', text: 'Loaded 09:20 CT, seal 552190. ETA Joliet Wed 05:40 CT for the 06:00 appointment. Next update Wed 04:30 CT.' } }] }
    ] },
    `Templates in a fixed order mean the driver always finds the appointment number in the same place, and you never forget it.`
  ],
  practiceTitle: 'Handle the volume',
  practice: [
    { exercise: { type: 'choose', prompt: 'A change notice to a driver should end with what?', options: [
      { text: '"Call me right now to confirm."', correct: false, why: 'It pushes the driver to call while driving.' },
      { text: '"Reply OK with the load number when you are stopped."', correct: true, why: 'A clear confirmation, sent safely.' },
      { text: 'Nothing: they will see it eventually', correct: false, why: 'Without a confirmation you don\'t know they saw the change.' },
      { text: '"This is urgent, read it now."', correct: false, why: 'Encourages reading while driving.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'Where should load messages end up? Select all that apply.', options: [
      { text: 'In the load record in the TMS', correct: true, why: 'Anyone who picks up the load sees them.' },
      { text: 'Linked to the truck and driver', correct: true, why: 'So the history follows the people involved.' },
      { text: 'Searchable by load number', correct: true, why: 'Claims and billing find them fast.' },
      { text: 'Only on the dispatcher\'s personal phone', correct: false, why: 'Lost when the dispatcher is off or leaves.' },
      { text: 'In a private chat with no load reference', correct: false, why: 'Nobody else can find it.' }
    ] } },
    { exercise: { type: 'order', prompt: 'Put the parts of a dispatch template in order.', items: [
      'Load number',
      'Pickup: name, address, appointment and pickup number',
      'Delivery: name, address, appointment and gate',
      'Special instructions',
      'Check-in times'
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'A pay question arrives during a busy morning. What do you do?', o: ['Acknowledge it and batch it for a set time', 'Answer it in full before anything else today', 'Delete it, since pay is not a dispatch job', 'Forward it to the customer on the driver\'s load'], a: 0, e: 'Admin is acknowledged and handled in a batch or routed to its owner.' },
    { t: 'scenario', q: 'You must change a delivery time. How do you tell the driver?', o: ['A change notice they confirm when stopped', 'A phone call to them while they are driving', 'A note in the TMS, with no message sent', 'A request for the receiver to tell the driver'], a: 0, e: 'A clear written change with a confirmation, sent safely.' },
    { t: 'mc', q: 'Why keep the same field order in every dispatch message?', o: ['Drivers find key details in the same place', 'It makes messages longer and more formal', 'The ELD requires a fixed order', 'Customers read the dispatch messages'], a: 0, e: 'Consistency speeds reading and stops missed details.' }
  ],
  takeaways: ['Triage: safety now, time-critical in minutes, routine acknowledged, admin batched.', 'Use templates and ask for confirmations when the driver is stopped.'],
  tips: ['Keep templates for dispatch, change notices and customer updates one click away.'],
  mistakes: ['Asking a driver to confirm a change "right now".']
});

/* ---------- Operations Expert ---------- */
deepen('opsexpert.m1.l1', {
  minutes: 21,
  body: [
    { h: 'Worked month: one truck' },
    { table: { head: ['Cost', 'Month', 'Type'], rows: [
      ['Truck payment and trailer share', '$3,200', 'Fixed'],
      ['Insurance', '$1,400', 'Fixed'],
      ['Permits, plates, software, office share', '$1,400', 'Fixed'],
      ['Driver pay at $0.65/mi × 10,000 mi', '$6,500', 'Variable'],
      ['Fuel at $0.60/mi', '$6,000', 'Variable'],
      ['Maintenance and tires at $0.20/mi', '$2,000', 'Variable'],
      ['Total', '$20,500', '÷ 10,000 mi = **$2.05 per mile**']
    ] } },
    `Run the same truck only 7,000 miles and variable costs fall to $9,450, but fixed costs stay $6,000: $15,450 ÷ 7,000 = **$2.21 per mile**. Fewer miles make every mile more expensive.`,
    { callout: { kind: 'warning', title: 'Use all miles', text: 'Divide by total miles, loaded and empty. Dividing by loaded miles only makes your cost look lower than it is, and you will price loads below cost without knowing it.' } }
  ],
  practiceTitle: 'Know your cost',
  practice: [
    { exercise: { type: 'extract', prompt: 'Work out the cost per mile.', sourceLabel: 'Truck T-310 · month', source: 'Fixed costs: $5,400\nVariable costs: $1.40 per mile\nMiles: 9,000 (7,800 loaded)', fields: [
      { label: 'Total cost ($)', accept: ['18000', '18,000', '$18,000', '$18000'] },
      { label: 'Cost per total mile ($)', accept: ['2', '2.00', '$2', '$2.00'] }
    ] } },
    { exercise: { type: 'classify', prompt: 'Fixed, variable, or not a truck operating cost?', categories: ['Fixed', 'Variable', 'Not an operating cost'], items: [
      { text: 'Truck lease payment', answer: 'Fixed', why: 'The same whether the truck runs or not.' },
      { text: 'Diesel', answer: 'Variable', why: 'Rises with miles driven.' },
      { text: 'Cargo insurance premium', answer: 'Fixed', why: 'Paid for the period, not per mile.' },
      { text: 'Driver mileage pay', answer: 'Variable', why: 'Paid per mile driven.' },
      { text: 'Owner\'s dividend', answer: 'Not an operating cost', why: 'A payout of profit, not a cost of running the truck.' },
      { text: 'Tolls on the route', answer: 'Variable', why: 'They follow the miles and routes run.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A truck\'s cost per mile rose from $2.05 to $2.21 with no price changes. What most likely happened?', options: [
      { text: 'Fuel prices fell', correct: false, why: 'Lower fuel would lower the cost.' },
      { text: 'The truck ran fewer miles, spreading fixed costs over less', correct: true, why: 'Fixed costs per mile rise when miles fall.' },
      { text: 'Driver pay per mile dropped', correct: false, why: 'That would lower the cost.' },
      { text: 'The truck ran more loaded miles', correct: false, why: 'More miles lower fixed cost per mile.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Payments and insurance alone come to $6,000 a month. What do they add to each mile at 8,000 miles?', o: ['$0.75', '$1.33', '$0.60', '$7.50'], a: 0, e: '$6,000 ÷ 8,000 = $0.75 of fixed cost on every mile.' },
    { t: 'mc', q: 'Why divide by total miles rather than loaded miles?', o: ['Empty miles cost money too', 'Loaded miles are hard to count', 'Customers ask for it on invoices', 'Fixed costs only apply when empty'], a: 0, e: 'Every mile burns fuel and wears the truck; leaving empty miles out understates cost.' },
    { t: 'mc', q: 'What happens to cost per mile when a truck sits without a driver for a week?', o: ['It rises: fixed costs continue over fewer miles', 'It falls, because no fuel is bought that week', 'It stays the same, because costs pause as well', 'It drops to the variable rate for that month'], a: 0, e: 'Payments and insurance keep running while the miles stop.' }
  ],
  takeaways: ['Cost per mile = (fixed + variable) ÷ total miles.', 'Fewer miles raise cost per mile because fixed costs don\'t shrink.'],
  tips: ['Recalculate cost per mile monthly; fuel and miles change it fast.'],
  mistakes: ['Dividing by loaded miles only.']
});

deepen('opsexpert.m1.l2', {
  minutes: 20,
  body: [
    { h: 'Fuel surcharge, worked' },
    `A common formula: **(index price − base price) ÷ MPG = surcharge per mile**. The index is usually the EIA weekly on-highway diesel price; the base price and MPG are agreed in the contract.`,
    { table: { head: ['Input', 'Value'], rows: [
      ['EIA weekly diesel price', '$3.70 a gallon'],
      ['Contract base price', '$2.50 a gallon'],
      ['Contract MPG', '6.0'],
      ['Surcharge', '($3.70 − $2.50) ÷ 6 = **$0.20 per mile**'],
      ['On a 900-mile load', '$180 fuel surcharge']
    ] } },
    `Check which week's price applies (often the Monday price for that week), whether it applies to loaded miles only or all miles, and the base and MPG your contract actually says.`,
    { h: 'Price the whole lane' },
    `A lane that leaves trucks 250 miles from the next load costs those 250 miles too. Price **loaded miles + expected empty miles**, at your cost per mile, plus margin, and check the result against the market before you quote.`
  ],
  practiceTitle: 'Price it',
  practice: [
    { exercise: { type: 'extract', prompt: 'Work out the fuel surcharge.', sourceLabel: 'Contract and index', source: 'EIA diesel this week: $4.10\nBase price: $2.60\nContract MPG: 6.0\nLoaded miles: 600', fields: [
      { label: 'Surcharge per mile ($)', accept: ['0.25', '$0.25', '.25'] },
      { label: 'Surcharge for the load ($)', accept: ['150', '$150', '150.00'] }
    ] } },
    { exercise: { type: 'choose', prompt: '700 loaded miles, 300 expected empty miles, cost $2.00 a mile, 12% margin on cost. What should the lane pay before fuel surcharge?', options: [
      { text: 'About $1,570, on loaded miles only', correct: false, why: 'It leaves the 300 empty miles unpaid.' },
      { text: 'About $2,240, on all 1,000 miles plus margin', correct: true, why: '1,000 × $2.00 = $2,000; plus 12% = $2,240.' },
      { text: 'About $2,000, at cost', correct: false, why: 'No margin means no profit and no buffer.' },
      { text: 'About $3,000, at a round number', correct: false, why: 'Quotes should come from cost and market, not round numbers.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'What must you know before quoting a lane? Select all that apply.', options: [
      { text: 'Expected empty miles to reload', correct: true, why: 'They are part of the lane\'s cost.' },
      { text: 'Your cost per mile', correct: true, why: 'The floor under any price.' },
      { text: 'The market rate on the lane', correct: true, why: 'A price far above market won\'t win; far below leaves money behind.' },
      { text: 'The customer\'s favourite carrier', correct: false, why: 'It doesn\'t set your cost or price.' },
      { text: 'Last year\'s fuel price only', correct: false, why: 'Fuel moves; the surcharge handles it.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Index $3.50, base $2.30, 6 MPG. What is the surcharge per mile?', o: ['$0.20', '$1.20', '$0.12', '$0.58'], a: 0, e: '($3.50 − $2.30) ÷ 6 = $0.20.' },
    { t: 'scenario', q: 'A lane priced on loaded miles leaves trucks 250 miles empty every trip. What is wrong with the price?', o: ['It leaves the empty miles unpaid', 'It double-counts fuel on the lane', 'It overcharges the customer for stops', 'It ignores the driver\'s home time'], a: 0, e: 'Empty miles cost the same per mile as loaded ones; the lane must cover them.' },
    { t: 'mc', q: 'Why does a fuel surcharge exist?', o: ['It moves pay with diesel prices', 'It replaces the base rate entirely', 'It pays drivers for each gallon used', 'It covers tolls and state permits'], a: 0, e: 'It protects both sides from fuel price swings without renegotiating the rate.' }
  ],
  takeaways: ['FSC = (index − base) ÷ MPG, per the contract.', 'Price loaded plus expected empty miles, then check the market.'],
  tips: ['Keep each customer\'s FSC base, MPG and index week in one place.'],
  mistakes: ['Quoting lanes without their empty miles.']
});

deepen('opsexpert.m2.l1', {
  minutes: 20,
  body: [
    { h: 'A peak plan, built from data' },
    { table: { head: ['Step', 'Example'], rows: [
      ['Last year\'s volume by week and customer', 'Nov weeks ran 30% above the yearly average'],
      ['This year\'s customer forecasts', 'Two customers expect +10%, one expects −5%'],
      ['Capacity you have', '120 seated trucks, 8 in long-term repair'],
      ['Gap', 'About 15 trucks short in the peak weeks'],
      ['How to close it', 'PMs moved to September, partner carriers lined up, time off agreed early, brokerage for overflow']
    ] } },
    `A plan written in August gives you September and October to act. A plan written in November is a list of problems.`,
    { h: 'Disruption playbook' },
    { ul: [
      'Who is in charge, and how the team meets (a short call twice a day)',
      'Which loads come first: safety-critical, perishable, contract freight before spot',
      'Fallback for systems: last board export and phone lists',
      'Partner carriers and their contacts, agreed before the storm',
      'Customer update rhythm, with one message per customer'
    ] }
  ],
  practiceTitle: 'Plan the peak',
  practice: [
    { exercise: { type: 'extract', prompt: 'Size the peak gap.', sourceLabel: 'Peak forecast', source: 'Average week: 500 loads\nPeak weeks: +30%\nOne truck covers 4 loads a week\nTrucks available: 150', fields: [
      { label: 'Peak loads per week', accept: ['650'] },
      { label: 'Trucks needed in peak weeks', accept: ['163', '162.5', '163 trucks'] }
    ] } },
    { exercise: { type: 'classify', prompt: 'When should this happen?', categories: ['Months before the peak', 'The week of the peak', 'After the peak'], items: [
      { text: 'Move PMs and planned repairs earlier', answer: 'Months before the peak', why: 'Trucks must be ready when volume arrives.' },
      { text: 'Hold a twice-daily planning call', answer: 'The week of the peak', why: 'A short call keeps the floor aligned when it is busiest.' },
      { text: 'Review what broke and update the playbook', answer: 'After the peak', why: 'Learn while it is fresh.' },
      { text: 'Agree overflow terms with partner carriers', answer: 'Months before the peak', why: 'Partners are full once the peak starts.' },
      { text: 'Send customers one daily status message', answer: 'The week of the peak', why: 'Customers need a steady rhythm during the rush.' },
      { text: 'Compare forecast to actual by customer', answer: 'After the peak', why: 'It improves next year\'s forecast.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A winter storm will close two interstates tomorrow. What comes first in the playbook?', options: [
      { text: 'Name who is in charge and set the planning rhythm', correct: true, why: 'Clear leadership and rhythm stop people working against each other.' },
      { text: 'Promise every customer on-time delivery', correct: false, why: 'Promises you can\'t keep make the storm worse.' },
      { text: 'Send all trucks out early to beat the storm', correct: false, why: 'Rushing trucks into a storm is a safety risk.' },
      { text: 'Wait and see which roads actually close', correct: false, why: 'The playbook exists so you act before it hits.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What is the best start for a peak forecast?', o: ['Last year\'s volume by week, adjusted by customer forecasts', 'A round growth figure agreed in the weekly management meeting', 'This month\'s volume doubled to allow for the seasonal rush', 'The sales team\'s targets for new customers this year'], a: 0, e: 'History plus customer forecasts gives a base you can defend and adjust.' },
    { t: 'scenario', q: 'In August you forecast 15 trucks short for November. What do you do first?', o: ['Plan how to close the gap: PMs, partners, time off', 'Tell sales to stop taking on any new freight now', 'Hold off until November shows how busy it gets', 'Order 15 new trucks this week to cover the gap'], a: 0, e: 'Early, cheaper levers close most gaps; buying trucks for a few weeks rarely pays.' },
    { t: 'mc', q: 'In a disruption, which loads usually come first?', o: ['Safety-critical and perishable freight', 'The loads with the highest rate', 'The loads booked most recently', 'Spot freight before contract freight'], a: 0, e: 'Protect people and perishable freight first, then contract commitments.' }
  ],
  takeaways: ['Forecast peaks from history and customer forecasts, months ahead.', 'Write the disruption playbook before the disruption.'],
  tips: ['Review the playbook after every major disruption.'],
  mistakes: ['Planning the November peak in November.']
});

deepen('opsexpert.m2.l2', {
  minutes: 19,
  body: [
    { h: 'Find out why drivers leave' },
    { table: { head: ['Signal', 'What it tells you'], rows: [
      ['Exit interviews by reason', 'The top two reasons are usually operational, not pay'],
      ['Turnover by dispatcher or terminal', 'A board with twice the average points to how it is run'],
      ['Home time promised vs kept', 'Broken promises predict resignations'],
      ['Detention hours per driver', 'Unpaid waiting drives drivers away'],
      ['Turnover in the first 90 days', 'Onboarding and first-load experience']
    ] } },
    { h: 'A retention conversation' },
    { dialog: [
      ['Driver', 'Third time this month I didn\'t get home Friday. I\'m looking around.'],
      ['Manager', 'That\'s fair. Let me look at each of those weeks with you and see what went wrong in the plan.'],
      ['Manager', 'All three were loads booked Thursday that ran long. From now on, anything booked for you after Wednesday must end within 100 miles of home. I\'ll check it myself for the next month.'],
      ['Driver', 'If that holds, I\'ll stay.']
    ] },
    `The fix was a planning rule, not a bonus. Promises held for a month rebuild trust that money can't buy back.`
  ],
  practiceTitle: 'Keep the drivers',
  practice: [
    { exercise: { type: 'classify', prompt: 'Who can fix this complaint most directly?', categories: ['Dispatch and planning', 'Maintenance', 'Pay and HR'], items: [
      { text: '"I never know when I\'ll get home."', answer: 'Dispatch and planning', why: 'Home time is planned into loads.' },
      { text: '"My truck is in the shop every other week."', answer: 'Maintenance', why: 'Truck reliability is maintenance\'s job.' },
      { text: '"My pay statement is wrong again."', answer: 'Pay and HR', why: 'Payroll accuracy sits with pay.' },
      { text: '"I sit at docks for hours unpaid."', answer: 'Dispatch and planning', why: 'Planning avoids or prices slow facilities and passes on detention.' },
      { text: '"Nobody answers when I call about my benefits."', answer: 'Pay and HR', why: 'Benefits questions belong to HR.' },
      { text: '"My reefer unit keeps failing."', answer: 'Maintenance', why: 'Equipment repair is maintenance.' }
    ] } },
    { exercise: { type: 'extract', prompt: 'Compare turnover.', sourceLabel: 'Turnover last year', source: 'Fleet: 300 drivers, 150 left\nBoard of dispatcher K: 20 drivers, 18 left', fields: [
      { label: 'Fleet turnover (%)', accept: ['50', '50%'] },
      { label: 'Turnover on dispatcher K\'s board (%)', accept: ['90', '90%'] }
    ] } },
    { exercise: { type: 'choose', prompt: 'Turnover on one board is nearly double the fleet. What do you do first?', options: [
      { text: 'Replace the dispatcher', correct: false, why: 'Find the cause first; it may be the freight or the lanes on that board.' },
      { text: 'Talk to drivers on that board and look at home time kept, miles and detention', correct: true, why: 'Data and driver voices show whether it is the board, the freight or the dispatcher.' },
      { text: 'Give that board\'s drivers a raise', correct: false, why: 'Money won\'t fix a planning problem.' },
      { text: 'Ignore it: turnover is high everywhere', correct: false, why: 'A board far above average has a specific cause.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Which metric best predicts a driver leaving soon?', o: ['Home time promised but not kept', 'Total miles driven over last year', 'The driver\'s age and years of service', 'The model year of their assigned truck'], a: 0, e: 'Broken home-time promises are among the strongest operational reasons drivers leave.' },
    { t: 'scenario', q: 'A good driver says they\'ll quit over home time. What is the strongest response?', o: ['A planning rule you check yourself for a month', 'A one-time bonus with no other change', 'A reminder that every fleet has the same problem', 'A transfer to another dispatcher with no plan'], a: 0, e: 'Fix the planning cause and prove it holds.' },
    { t: 'mc', q: 'Why watch turnover in the first 90 days?', o: ['It shows how onboarding and first loads go', 'New drivers are paid a lower starting rate', 'FMCSA requires a 90-day turnover report', 'It decides the fleet\'s insurance premium'], a: 0, e: 'Early leavers point to hiring, onboarding and first-trip experience.' }
  ],
  takeaways: ['Most reasons drivers leave are operational: home time, waiting, communication.', 'Measure turnover by board and promises kept; fix the planning cause.'],
  tips: ['Track home-time promises like customer appointments.'],
  mistakes: ['Answering a home-time problem with a one-off bonus.']
});

deepen('opsexpert.m2.l3', {
  minutes: 19,
  body: [
    { h: 'Controls that stop most fraud' },
    { table: { head: ['Control', 'Stops'], rows: [
      ['Verify new partners against FMCSA records and call on the listed number', 'Fake brokers and carriers using stolen names'],
      ['Second approver for any change to bank details, confirmed by phone on a known number', 'Payment diversion'],
      ['No release of driver, truck or load details until the partner is verified', 'Fictitious pickups'],
      ['Credit check and limit before payment terms for new customers', 'Customers who never pay'],
      ['A written rule: no re-brokering without permission', 'Double brokering from your own side']
    ] } },
    `The controls work only if nobody can skip them "just this once". Urgency is the fraudster's favourite tool; the rule should be that urgency means slow down.`,
    { callout: { kind: 'warning', title: 'Bank detail changes', text: 'A partner who asks to be paid to a new account by email is the classic payment-diversion step. Always confirm by phone on a number you held before the request, and have a second person approve the change.' } }
  ],
  practiceTitle: 'Run the controls',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which control catches this?', categories: ['Verify on official records', 'Second approver for bank changes', 'Credit check before terms'], items: [
      { text: 'A "broker" whose phone number differs from its FMCSA record', answer: 'Verify on official records', why: 'Official records expose the mismatch.' },
      { text: 'A partner emails new bank details the day before payment', answer: 'Second approver for bank changes', why: 'A second person and a call on a known number stop diversion.' },
      { text: 'A new customer wants 60-day terms for $200,000 of freight', answer: 'Credit check before terms', why: 'Know their payment record before extending credit.' },
      { text: 'A carrier\'s email domain looks almost like the real one', answer: 'Verify on official records', why: 'Look-alike domains fail an official-record check.' },
      { text: 'Payroll for a partner carrier moved to an overseas account', answer: 'Second approver for bank changes', why: 'Any bank change gets the two-person check.' },
      { text: 'A shipper with no history asks to start today on net-30', answer: 'Credit check before terms', why: 'Credit first, terms second.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'Your best partner carrier emails: "New bank, please pay this week\'s invoices there." What do you do?', options: [
      { text: 'Update it: they\'re a trusted partner', correct: false, why: 'Trusted partners\' email accounts are exactly what gets hacked.' },
      { text: 'Call them on the number you already had, and have a second person approve the change', correct: true, why: 'Verification outside email plus two-person approval stops diversion.' },
      { text: 'Reply to the email asking them to confirm', correct: false, why: 'A hacked account will confirm.' },
      { text: 'Pay half to each account to be safe', correct: false, why: 'Half could still go to a fraudster.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'What should you check before onboarding a new partner carrier? Select all that apply.', options: [
      { text: 'Active authority in FMCSA records', correct: true, why: 'No authority, no legal operation.' },
      { text: 'Insurance confirmed with the insurer directly', correct: true, why: 'Certificates can be forged.' },
      { text: 'Contact details matching FMCSA records', correct: true, why: 'Mismatches point to identity theft.' },
      { text: 'How nice their website looks', correct: false, why: 'Anyone can build a website.' },
      { text: 'A rate far below everyone else\'s', correct: false, why: 'A price isn\'t a verification, and too cheap can be a warning sign.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What is the safest way to confirm a bank-detail change?', o: ['A call on a number you had before the request', 'A reply to the same email that asked for the change', 'A call to the phone number printed in the new email', 'A text to the sender\'s mobile number from the email'], a: 0, e: 'Only a channel you trusted before the request can\'t be controlled by the fraudster.' },
    { t: 'scenario', q: 'A dispatcher skips verification "just this once" for an urgent load. What does it show?', o: ['The control needs a rule against exceptions', 'The control is too slow to be worth having', 'Urgent loads are safe to book quickly', 'Verification only matters for new staff'], a: 0, e: 'Urgency is the fraudster\'s tool; the rule must hold when it is inconvenient.' },
    { t: 'mc', q: 'Why confirm insurance directly with the insurer?', o: ['Certificates can be forged or out of date', 'Insurers charge less when you call them', 'FMCSA requires a phone call for every load', 'It speeds up payment to the carrier'], a: 0, e: 'A certificate shows what was true when issued, if it is genuine at all.' }
  ],
  takeaways: ['Verify partners on official records; confirm bank changes by phone with a second approver.', 'Urgency is a reason to slow down.'],
  tips: ['Keep verified contact numbers for every partner in one protected list.'],
  mistakes: ['Changing bank details on an email request.']
});

deepen('opsexpert.m3.l1', {
  minutes: 20,
  body: [
    { h: 'Worked quarter' },
    { table: { head: ['Line', 'Q1', 'Q2'], rows: [
      ['Operating revenue', '$6,000,000', '$6,200,000'],
      ['Operating expenses', '$5,640,000', '$5,952,000'],
      ['Operating ratio', '94%', '96%'],
      ['Empty miles', '12%', '16%'],
      ['Revenue per truck per week', '$4,600', '$4,400']
    ] } },
    `Revenue rose, but the operating ratio got worse. The other KPIs show why: empty miles jumped and each truck earned less per week. The fix is in the network (where trucks end up), not in sales volume.`,
    { h: 'A short KPI set' },
    `Pick a handful of numbers that explain each other: operating ratio, revenue and cost per mile, empty mile %, revenue per truck per week, on-time service and driver turnover. Review them on the same day each week, and for each one that moves, ask "why?" before "who?".`
  ],
  practiceTitle: 'Read the numbers',
  practice: [
    { exercise: { type: 'extract', prompt: 'Work out the operating ratio.', sourceLabel: 'Q3', source: 'Operating revenue: $5,000,000\nOperating expenses: $4,750,000', fields: [
      { label: 'Operating ratio (%)', accept: ['95', '95%'] },
      { label: 'Operating profit ($)', accept: ['250000', '250,000', '$250,000', '$250000'] }
    ] } },
    { exercise: { type: 'classify', prompt: 'Which KPI shows this problem first?', categories: ['Empty mile %', 'Revenue per truck per week', 'Driver turnover'], items: [
      { text: 'Trucks keep ending loads in weak freight markets', answer: 'Empty mile %', why: 'Getting out of weak markets means more empty miles.' },
      { text: 'Twelve trucks sat without drivers for a month', answer: 'Revenue per truck per week', why: 'Parked trucks earn nothing.' },
      { text: 'Drivers quit after broken home-time promises', answer: 'Driver turnover', why: 'Turnover counts the drivers who left.' },
      { text: 'A new lane strands trucks 300 miles from a reload', answer: 'Empty mile %', why: 'Stranded trucks drive empty to reload.' },
      { text: 'Long dock waits cut loads per truck each week', answer: 'Revenue per truck per week', why: 'Fewer loads per truck lowers weekly revenue.' },
      { text: 'New hires leave within 90 days', answer: 'Driver turnover', why: 'Early leavers raise turnover.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'Revenue grew 3% but the operating ratio went from 94% to 96%. What do you look at first?', options: [
      { text: 'Sales volume, to grow faster', correct: false, why: 'More volume at a worse ratio grows the problem.' },
      { text: 'Cost drivers: empty miles, revenue per truck, rates on new freight', correct: true, why: 'The ratio worsened, so costs grew faster than revenue; find where.' },
      { text: 'Nothing: revenue grew', correct: false, why: 'Profit per dollar fell.' },
      { text: 'The office supply budget', correct: false, why: 'Too small to move a ratio by two points.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Revenue $4,000,000, expenses $3,880,000. What is the operating ratio?', o: ['97%', '3%', '103%', '88%'], a: 0, e: '$3,880,000 ÷ $4,000,000 = 0.97.' },
    { t: 'scenario', q: 'Revenue rose but the operating ratio worsened. What does that tell you?', o: ['Costs grew faster than revenue', 'The fleet is now more profitable', 'Rates rose faster than costs', 'Empty miles must have fallen'], a: 0, e: 'A higher ratio means a bigger share of revenue went to costs.' },
    { t: 'mc', q: 'When a KPI moves, what should the first question be?', o: ['Why did it move?', 'Who is to blame?', 'How do we hide it?', 'When is the next meeting?'], a: 0, e: 'Cause first; blame fixes nothing.' }
  ],
  takeaways: ['Operating ratio = expenses ÷ revenue; lower is better.', 'Read KPIs together: they explain each other.'],
  tips: ['Review the same KPIs on the same day each week.'],
  mistakes: ['Celebrating revenue growth while the operating ratio worsens.']
});

deepen('opsexpert.m3.l2', {
  minutes: 19,
  body: [
    { h: 'Data rules that pay off' },
    { table: { head: ['Rule', 'Stops'], rows: [
      ['One unit number per truck in every system', 'Planning booking trucks that are in the shop'],
      ['Required fields for stop times, with a source', 'Detention you can\'t bill'],
      ['Accessorials entered before invoicing', 'Invoices sent short'],
      ['Shop status feeds the TMS automatically', 'Loads booked on unavailable trucks'],
      ['Named owner for each data set', 'Errors nobody fixes']
    ] } },
    { h: 'Check the data monthly' },
    { ul: [
      'Loads with no arrival or out time',
      'Units that appear in one system and not another',
      'Invoices corrected after sending, by reason',
      'Trucks booked while marked in the shop'
    ] },
    `Each check is a short report. The aim is not perfect data, but data good enough to trust for the decisions you make with it.`
  ],
  practiceTitle: 'Fix the data',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which system should own this data?', categories: ['TMS', 'ELD and telematics', 'Maintenance system'], items: [
      { text: 'Customer rates and accessorial terms', answer: 'TMS', why: 'Rates and billing live in the TMS.' },
      { text: 'Driver hours left today', answer: 'ELD and telematics', why: 'Hours are recorded by the ELD.' },
      { text: 'Next PM due date for a truck', answer: 'Maintenance system', why: 'PM schedules live with maintenance.' },
      { text: 'Truck location and engine fault codes', answer: 'ELD and telematics', why: 'Telematics reports location and faults.' },
      { text: 'Invoices and PODs', answer: 'TMS', why: 'Billing documents attach to loads.' },
      { text: 'Work orders and repair costs', answer: 'Maintenance system', why: 'Repairs are maintenance records.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'Planning keeps booking trucks that are in the shop. What is the lasting fix?', options: [
      { text: 'Ask planners to phone the shop before every booking', correct: false, why: 'Manual checks get skipped under pressure.' },
      { text: 'Feed shop status into the TMS so in-shop trucks can\'t be booked', correct: true, why: 'A system rule works every time.' },
      { text: 'Email the shop list once a week', correct: false, why: 'It is out of date by Tuesday.' },
      { text: 'Blame the planners in the team meeting', correct: false, why: 'Blame doesn\'t fix a data gap.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'Which monthly data checks are worth running? Select all that apply.', options: [
      { text: 'Loads missing arrival or out times', correct: true, why: 'They cost detention and service measures.' },
      { text: 'Units in one system but not another', correct: true, why: 'Mismatched units cause booking errors.' },
      { text: 'Invoices corrected after sending, by reason', correct: true, why: 'They show where errors start.' },
      { text: 'Which dispatcher types fastest', correct: false, why: 'Speed isn\'t data quality.' },
      { text: 'The number of emails sent per day', correct: false, why: 'Volume says nothing about accuracy.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Which rule prevents booking trucks that are in the shop?', o: ['Shop status fed into the TMS', 'A weekly email of shop trucks', 'Planners phoning the shop', 'A note on the dispatch board'], a: 0, e: 'An automatic feed keeps availability true in the system planners use.' },
    { t: 'scenario', q: 'A third of loads have no out time at delivery. What is the business cost?', o: ['Detention can\'t be billed or proven', 'Drivers can\'t log their hours of service', 'Fuel surcharges are paid out twice', 'The ELD stops recording the trip'], a: 0, e: 'Missing times mean no evidence for detention and weak service measures.' },
    { t: 'mc', q: 'Why name an owner for each data set?', o: ['So someone is responsible for fixing errors', 'So the data can be sold to other carriers', 'So IT can delete it at the end of each year', 'So customers can edit it in the portal'], a: 0, e: 'Data without an owner stays wrong.' }
  ],
  takeaways: ['One unit number everywhere; required fields with sources; shop status in the TMS.', 'Check data monthly and give each set an owner.'],
  tips: ['Start with the data that drives money: times, rates, accessorials.'],
  mistakes: ['Relying on manual checks where a system rule would work.']
});

deepen('opsexpert.m4.l1', {
  minutes: 21,
  body: [
    { h: 'Scoring an RFP lane' },
    { table: { head: ['Question', 'Lane A: Dallas → Atlanta', 'Lane B: Atlanta → Miami'], rows: [
      ['Volume', '20 loads a week, committed', '15 loads a week, estimated'],
      ['Offered rate per loaded mile', '$2.40', '$2.70'],
      ['Expected empty miles after delivery', '40 (strong reloads in Atlanta)', '320 (weak reloads in Miami)'],
      ['Real cost per loaded mile at $2.00 total-mile cost', 'About $2.10', 'About $2.97'],
      ['Verdict', 'Bid', 'Pass, or bid higher']
    ] } },
    `Lane B pays more per loaded mile and still loses money once the empty miles out of Miami are counted. Lane A pays less and makes money because trucks reload close by.`,
    { h: 'Read the contract terms' },
    { ul: [
      'Is volume committed, or only estimated? Must you accept every tender?',
      'How do fuel surcharge, detention and layover work?',
      'What penalties apply for late or missed service?',
      'What liability and insurance limits does the customer require?',
      'Payment terms: how long until you are paid?'
    ] }
  ],
  practiceTitle: 'Bid smart',
  practice: [
    { exercise: { type: 'extract', prompt: 'Work out the real cost per loaded mile.', sourceLabel: 'Lane C', source: 'Loaded miles: 600\nExpected empty miles: 150\nCost per total mile: $2.00', fields: [
      { label: 'Total miles', accept: ['750'] },
      { label: 'Cost per loaded mile ($)', accept: ['2.5', '2.50', '$2.50', '$2.5'] }
    ] } },
    { exercise: { type: 'classify', prompt: 'What do you do with this lane?', categories: ['Bid', 'Bid higher', 'Pass'], items: [
      { text: 'Fits your network, reloads nearby, rate covers cost plus margin', answer: 'Bid', why: 'It makes money and fits.' },
      { text: 'Good volume, but trucks end 300 miles from reloads at the offered rate', answer: 'Bid higher', why: 'Price in the empty miles or don\'t take it.' },
      { text: 'Needs twice the trucks you have, with heavy penalties for refusals', answer: 'Pass', why: 'You can\'t serve it and would pay penalties.' },
      { text: 'A backhaul for a busy outbound lane, slightly below your usual rate', answer: 'Bid', why: 'It fills empty miles you would drive anyway.' },
      { text: 'Rate below your cost, with no network benefit', answer: 'Pass', why: 'It loses money every load.' },
      { text: 'Strong lane, but detention terms ignore a facility\'s known 5-hour waits', answer: 'Bid higher', why: 'Price the waiting or ask for better terms.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A shipper offers 300 loads a month at a rate just below your lane cost, "to build the relationship". What is sound?', options: [
      { text: 'Accept: volume will make it profitable', correct: false, why: 'More loads below cost means more losses.' },
      { text: 'Decline or counter at a price that covers cost, unless it fills empty miles you already drive', correct: true, why: 'Volume only helps if each load contributes.' },
      { text: 'Accept and raise the rate next year', correct: false, why: 'A year of losses, and the rate may never rise.' },
      { text: 'Accept and cut driver pay to make it work', correct: false, why: 'That shifts the loss onto drivers and raises turnover.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why can a higher rate per loaded mile lose money?', o: ['The lane\'s empty miles cost more than the extra rate', 'Higher rates draw more frequent shipper audits', 'Customers pay invoices on high-rate lanes more slowly', 'Fuel surcharge is reduced on higher-rate lanes'], a: 0, e: 'Empty miles after delivery can wipe out a higher loaded rate.' },
    { t: 'scenario', q: 'An RFP lists its volume as estimated rather than guaranteed. What does that mean for planning?', o: ['The trucks you add may sit idle', 'The volume is promised in writing', 'You will be paid even with no loads', 'You can refuse tenders freely'], a: 0, e: 'Estimated volume can disappear; don\'t buy trucks on it alone.' },
    { t: 'mc', q: 'Which contract term most affects your cash flow?', o: ['Payment terms', 'Load numbering format', 'The customer\'s logo', 'Dock door numbering'], a: 0, e: 'How long until you are paid decides how much cash you need.' }
  ],
  takeaways: ['Score lanes on real cost including empty miles, not the offered rate alone.', 'Read volume commitments, penalties, accessorials, liability and payment terms.'],
  tips: ['Model each RFP lane in your network before pricing it.'],
  mistakes: ['Winning lanes that strand trucks far from reloads.']
});

deepen('opsexpert.m4.l2', {
  minutes: 20,
  body: [
    { h: 'Same truck, three models' },
    { table: { head: ['', 'One-way', 'Dedicated', 'Brokerage'], rows: [
      ['Who owns the truck', 'You', 'You', 'Another carrier'],
      ['Revenue', 'Market rates, week to week', 'Contract rate, often fixed weekly per truck', 'Margin between customer rate and carrier cost'],
      ['Empty miles', 'Your problem', 'Often priced into the contract', 'The carrier\'s problem'],
      ['Driver schedule', 'Varies', 'Predictable', 'Not your drivers'],
      ['Main risk', 'Rate swings, empty miles', 'Losing one big customer', 'Fraud and service control']
    ] } },
    `Dedicated looks safe until one customer is a large share of revenue. Set a limit (many fleets watch any customer above about 20–25% of revenue) and plan what happens if it leaves.`,
    { callout: { kind: 'info', title: 'Brokerage is a separate authority', text: 'Arranging other carriers\' trucks for pay needs broker authority from FMCSA and a financial security filing (49 CFR 387.307), separate from your carrier authority.' } }
  ],
  practiceTitle: 'Pick the model',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which model fits best?', categories: ['Dedicated', 'One-way', 'Brokerage'], items: [
      { text: 'A retailer wants the same 12 trucks running its store routes every day for three years', answer: 'Dedicated', why: 'Fixed trucks for one customer over a long term.' },
      { text: 'A customer\'s overflow on a lane your trucks never run', answer: 'Brokerage', why: 'Serve them with another carrier\'s truck.' },
      { text: 'Spot freight that follows the market from city to city', answer: 'One-way', why: 'Trucks go where the loads go.' },
      { text: 'A busy week when your own trucks are all booked', answer: 'Brokerage', why: 'Partner capacity keeps the customer served.' },
      { text: 'Drivers home every night on a fixed customer schedule', answer: 'Dedicated', why: 'Predictable routes for one customer.' },
      { text: 'Filling a truck\'s trip home with whatever pays best', answer: 'One-way', why: 'Flexible loads on the market.' }
    ] } },
    { exercise: { type: 'extract', prompt: 'Check the customer concentration.', sourceLabel: 'Revenue by customer', source: 'Total revenue: $20,000,000\nCustomer A: $8,000,000\nCustomer B: $3,000,000\nAll others: $9,000,000', fields: [
      { label: 'Customer A share of revenue (%)', accept: ['40', '40%'] },
      { label: 'Customer B share of revenue (%)', accept: ['15', '15%'] }
    ] } },
    { exercise: { type: 'choose', prompt: 'One dedicated customer is now 40% of revenue. What is the sound move?', options: [
      { text: 'Drop the customer to reduce the risk', correct: false, why: 'That cuts 40% of revenue at once.' },
      { text: 'Keep serving them well while growing other customers, and plan for losing them', correct: true, why: 'Reduce the share over time and prepare a plan.' },
      { text: 'Add more trucks to that account', correct: false, why: 'It raises the concentration further.' },
      { text: 'Hide the share from the leadership team', correct: false, why: 'Leaders need to see concentration risk.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Compared with one-way freight, what does a dedicated contract usually give drivers?', o: ['Predictable routes and home time', 'Higher pay on every single load', 'Freedom to choose their own loads', 'Longer trips across more states'], a: 0, e: 'Dedicated trucks run fixed customer schedules, so drivers can plan their week.' },
    { t: 'scenario', q: 'Your trucks are full and a key customer needs five extra loads this week. Which model helps?', o: ['Brokerage through verified partners', 'Dedicated trucks taken from another client', 'Turning the loads down without notice', 'Running drivers past their legal hours'], a: 0, e: 'Brokering to verified carriers serves the customer without breaking commitments or rules.' },
    { t: 'mc', q: 'What does a fleet need before brokering loads to other carriers?', o: ['Broker authority and a financial security filing', 'A fleet of at least fifty of its own trucks', 'A dedicated contract signed with the shipper', 'A signed lease on each partner carrier\'s trucks'], a: 0, e: 'Brokerage is a separate FMCSA authority with its own financial security requirement.' }
  ],
  takeaways: ['One-way, dedicated and brokerage carry different risks.', 'Watch customer concentration and plan for losing a big customer.'],
  tips: ['Write rules for which freight gets which trucks when models mix.'],
  mistakes: ['Letting one customer grow past a safe share of revenue without a plan.']
});

deepen('opsexpert.m4.l3', {
  minutes: 20,
  body: [
    { h: 'Where claims come from' },
    { table: { head: ['Claim cause', 'Operations fix'], rows: [
      ['Rear-end crashes', 'Following-distance coaching, camera review, realistic schedules'],
      ['Backing damage at docks', 'Get out and look, training at new facilities'],
      ['Reefer loads rejected for temperature', 'Pre-cool checks, setpoint verification on the BOL, tracking alerts'],
      ['Shortages with no seal record', 'Seal numbers on BOL and POD, photos at pickup'],
      ['Load shift damage', 'Securement checks and load locks']
    ] } },
    `Each claim raises future premiums. A monthly claims review that groups claims by cause shows which fix saves the most.`,
    { h: 'Deductible choice' },
    `A higher deductible lowers the premium but means you pay more of each claim. It only saves money if claims stay few and small, so it suits fleets with a strong safety record and cash to absorb claims.`
  ],
  practiceTitle: 'Cut claims',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which coverage pays for this?', categories: ['Auto liability', 'Cargo', 'Physical damage'], items: [
      { text: 'Your truck hits another car', answer: 'Auto liability', why: 'Liability covers damage you cause to others.' },
      { text: 'A reefer load spoils after a unit failure', answer: 'Cargo', why: 'Cargo covers loss of the customer\'s freight.' },
      { text: 'Your own trailer is damaged in a crash', answer: 'Physical damage', why: 'Physical damage covers your own equipment.' },
      { text: 'Injury to another driver in a crash', answer: 'Auto liability', why: 'Liability covers injuries you cause to others.' },
      { text: 'Freight stolen from a parked trailer', answer: 'Cargo', why: 'Stolen freight is a cargo loss.' },
      { text: 'Hail damages your tractor', answer: 'Physical damage', why: 'Damage to your own unit is physical damage.' }
    ] } },
    { exercise: { type: 'extract', prompt: 'Find the top cause.', sourceLabel: 'Claims last year', source: 'Backing damage: 22 claims, $88,000\nReefer temperature: 6 claims, $150,000\nShortage: 10 claims, $40,000', fields: [
      { label: 'Cause with most claims', accept: ['backing', 'backing damage', 'Backing damage', 'Backing'] },
      { label: 'Cause with highest cost', accept: ['reefer', 'reefer temperature', 'Reefer temperature', 'Reefer'] }
    ] } },
    { exercise: { type: 'choose', prompt: 'Reefer claims cost the most last year. Which fix comes first?', options: [
      { text: 'Pre-cool and setpoint checks with tracking alerts', correct: true, why: 'They stop temperature problems before freight spoils.' },
      { text: 'Stop hauling reefer freight', correct: false, why: 'It may be a large, profitable part of the business.' },
      { text: 'Raise the cargo deductible', correct: false, why: 'That shifts cost to you without cutting claims.' },
      { text: 'Blame the receiver for rejecting loads', correct: false, why: 'Blame doesn\'t prevent the next claim.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What is the federal minimum liability for general freight interstate carriers?', o: ['$750,000', '$75,000', '$5,000,000', '$1,000,000 for all carriers'], a: 0, e: '49 CFR 387.9 sets $750,000 for general freight; some hazmat needs more.' },
    { t: 'scenario', q: 'Claims review shows most claims are backing damage at docks. What do you do?', o: ['Train and coach backing, especially at new sites', 'Buy more physical damage coverage for trailers', 'Raise the liability deductible to cut premiums', 'Refuse freight at docks with tight yard space'], a: 0, e: 'Fix the cause; coverage changes don\'t stop the claims.' },
    { t: 'mc', q: 'When does a higher deductible make sense?', o: ['Claims are few and you can absorb them', 'Claims are rising every quarter', 'Cash is tight and claims are frequent', 'A new customer needs lower limits'], a: 0, e: 'A higher deductible pays off only when claims stay few and small.' }
  ],
  takeaways: ['Operations decisions drive most claims; group claims by cause monthly.', 'Good documents are the best defense against cargo claims.'],
  tips: ['Share the top three claim causes with dispatch each month.'],
  mistakes: ['Treating insurance as a fixed cost operations can\'t change.']
});

deepen('opsexpert.m4.l4', {
  minutes: 20,
  body: [
    { h: 'Worked budget line' },
    { table: { head: ['Input', 'Value'], rows: [
      ['Seated trucks (average)', '90'],
      ['Miles per truck per week', '2,200, of which 88% loaded'],
      ['Weeks', '50'],
      ['Total miles', '90 × 2,200 × 50 = 9,900,000'],
      ['Loaded miles', '8,712,000'],
      ['Revenue at $2.40 per loaded mile', 'About $20.9 million']
    ] } },
    `Every input is an operations assumption. If seated trucks fall to 85, revenue drops by more than $1 million. That is why the budget's truck number must come from drivers you expect to have, not trucks you own.`,
    { h: 'Explain variance in operational terms' },
    { compare: {
      yes: { title: 'Cause, amount and action', items: ['"Fuel was $60,000 over: empty miles rose 3 points after we lost the Memphis backhaul. We are bidding two lanes out of Memphis to win it back."'] },
      no: { title: 'Says nothing useful', items: ['"Fuel was over budget."'] }
    } }
  ],
  practiceTitle: 'Build and explain',
  practice: [
    { exercise: { type: 'extract', prompt: 'Work out the budget miles.', sourceLabel: 'Budget inputs', source: 'Seated trucks: 50\nMiles per truck per week: 2,000\nWeeks: 50\nLoaded share: 90%', fields: [
      { label: 'Total miles', accept: ['5000000', '5,000,000'] },
      { label: 'Loaded miles', accept: ['4500000', '4,500,000'] }
    ] } },
    { exercise: { type: 'classify', prompt: 'Which budget input does this change?', categories: ['Seated trucks', 'Miles per truck', 'Rate per mile'], items: [
      { text: 'Turnover rises and hiring lags', answer: 'Seated trucks', why: 'Fewer drivers means fewer working trucks.' },
      { text: 'Longer dock waits at a big customer', answer: 'Miles per truck', why: 'Trucks wait instead of driving.' },
      { text: 'A contract renews at 4% lower', answer: 'Rate per mile', why: 'Revenue per mile falls.' },
      { text: 'New drivers join from a strong recruiting month', answer: 'Seated trucks', why: 'More trucks have drivers.' },
      { text: 'A new lane with long, steady runs', answer: 'Miles per truck', why: 'Trucks drive more each week.' },
      { text: 'Market rates fall for spot freight', answer: 'Rate per mile', why: 'Spot revenue per mile drops.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'Which variance explanation is most useful?', options: [
      { text: '"Costs were over budget this month."', correct: false, why: 'It says nothing about why or what to do.' },
      { text: '"Maintenance was $40,000 over: three older tractors needed engine work; we\'ll move them up the replacement list."', correct: true, why: 'It gives the cause, the amount and the action.' },
      { text: '"Finance made the budget too tight."', correct: false, why: 'It assigns blame instead of explaining a cause.' },
      { text: '"It will even out next month."', correct: false, why: 'A hope, not a cause.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why budget on seated trucks rather than owned trucks?', o: ['Trucks without drivers earn nothing', 'Owned trucks are hard to count', 'Seated trucks cost less to insure', 'Finance asks for the lower number'], a: 0, e: 'Revenue comes from trucks with drivers; owned but empty trucks earn nothing.' },
    { t: 'scenario', q: 'Seated trucks fall from 90 to 85 for the year. What happens to the revenue budget?', o: ['It falls by about the same share', 'It stays the same as was planned', 'It rises because costs fall too', 'It moves only when rates change'], a: 0, e: 'Five fewer working trucks cut miles and revenue by about 5.5%.' },
    { t: 'mc', q: 'What should a good forecast give?', o: ['A range with plans for both ends', 'One exact number for each month', 'Last year\'s figures carried over', 'The highest number sales expects'], a: 0, e: 'A range shows the uncertainty and prepares actions for the high and low ends.' }
  ],
  takeaways: ['Every budget input is an operations assumption; use seated trucks.', 'Explain variances with cause, amount and action.'],
  tips: ['Keep a one-page list of budget assumptions and check them monthly.'],
  mistakes: ['Budgeting on owned trucks instead of seated trucks.']
});

deepen('opsexpert.m5.l1', {
  minutes: 21,
  body: [
    { h: 'From roadside to BASIC' },
    { ol: [
      'An officer inspects a truck and records any violations.',
      'Each violation has a severity weight; recent ones count more (time weighting).',
      'Violations feed the BASIC they belong to, for example a speeding ticket in Unsafe Driving.',
      'FMCSA compares carriers with similar exposure; a measure above the threshold can trigger an alert and investigation.'
    ] },
    { table: { head: ['Operations habit', 'BASIC it protects'], rows: [
      ['Plans built within hours, with buffer', 'Hours-of-Service Compliance'],
      ['Realistic transit times, no pressure to speed', 'Unsafe Driving'],
      ['Pre-trip checks and fast defect repair', 'Vehicle Maintenance'],
      ['Current licenses and medical cards checked before dispatch', 'Driver Fitness']
    ] } },
    { callout: { kind: 'info', title: 'Clean inspections help too', text: 'Inspections with no violations count in your favour, adding exposure without adding violations. A fleet that passes inspections cleanly improves its measures over time.' } }
  ],
  practiceTitle: 'Protect the BASICs',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which BASIC does this violation hit?', categories: ['Hours-of-Service Compliance', 'Vehicle Maintenance', 'Unsafe Driving'], items: [
      { text: 'Driving past the 11-hour limit', answer: 'Hours-of-Service Compliance', why: 'Driving past the limit is an hours violation.' },
      { text: 'Brake out of adjustment', answer: 'Vehicle Maintenance', why: 'Brakes are an equipment defect found at roadside.' },
      { text: 'Speeding 15 mph over the limit', answer: 'Unsafe Driving', why: 'Speeding is a driving behaviour violation.' },
      { text: 'Log not current at inspection', answer: 'Hours-of-Service Compliance', why: 'Logs belong to hours of service.' },
      { text: 'Inoperative lamp', answer: 'Vehicle Maintenance', why: 'Lighting is a vehicle defect.' },
      { text: 'Using a hand-held phone while driving', answer: 'Unsafe Driving', why: 'Phone use while driving is unsafe driving behaviour.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'Hours violations jumped on one lane. What is the operations fix?', options: [
      { text: 'Rebuild the lane plan with realistic transit times and hours buffer', correct: true, why: 'Plans that fit legal hours stop the violations.' },
      { text: 'Tell drivers to drive faster on that lane', correct: false, why: 'That swaps hours violations for speeding.' },
      { text: 'Challenge every violation in DataQs', correct: false, why: 'DataQs is for wrong records, not real violations.' },
      { text: 'Keep the plan and accept the violations', correct: false, why: 'They raise the BASIC and invite an investigation.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'Which records can be challenged through DataQs? Select all that apply.', options: [
      { text: 'A violation recorded on the wrong carrier', correct: true, why: 'A violation on the wrong carrier is a data error.' },
      { text: 'A crash that may qualify as not preventable under FMCSA\'s review program', correct: true, why: 'Eligible crash types can be reviewed.' },
      { text: 'An inspection with details that don\'t match your records, with evidence', correct: true, why: 'Wrong data can be corrected with proof.' },
      { text: 'A real speeding violation the driver committed', correct: false, why: 'Accurate records stay on your carrier profile.' },
      { text: 'A violation you simply don\'t like', correct: false, why: 'Challenges need evidence of an error.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Where does most CSA data come from?', o: ['Roadside inspections and crash reports', 'Customer surveys about on-time service', 'Records shared by insurance companies', 'Yearly self-reports filed by carriers'], a: 0, e: 'Inspections, crashes and investigations feed the BASICs.' },
    { t: 'scenario', q: 'A violation was recorded on your carrier for a truck you don\'t own. What do you do?', o: ['Challenge it through DataQs with evidence', 'Accept it as a normal cost of operating', 'Ask the inspected driver to pay the fine', 'Let it age out of the data over two years'], a: 0, e: 'DataQs exists to correct records that are wrong.' },
    { t: 'mc', q: 'Which safety rating can stop a carrier from operating?', o: ['An Unsatisfactory rating', 'A Conditional rating', 'A Satisfactory rating', 'No rating yet (unrated)'], a: 0, e: 'Under 49 CFR 385, an Unsatisfactory rating can lead to an out-of-service order.' }
  ],
  takeaways: ['Operations habits drive BASICs: hours, speed, maintenance, driver fitness.', 'DataQs fixes wrong records, not real violations.'],
  tips: ['Review BASICs monthly with safety and look at the lanes behind them.'],
  mistakes: ['Planning loads that only work if drivers speed or stretch hours.']
});

deepen('opsexpert.m5.l2', {
  minutes: 19,
  body: [
    { h: 'Read the utilization report' },
    { table: { head: ['Measure', 'This month', 'Target', 'Read'], rows: [
      ['Miles per tractor per week', '1,850', '2,100', 'Trucks working less than planned'],
      ['Seated tractors', '86%', '95%', 'One truck in seven has no driver'],
      ['Trailer-to-tractor ratio', '2.8', '2.5', 'More trailers than the network needs'],
      ['Trailers at customers over 7 days', '85', 'Under 20', 'Trailers parked as free storage']
    ] } },
    `Two answers stand out before any purchase: fill seats (recruiting, retention) and pull idle trailers back (charge trailer detention, agree pool sizes). Buying more equipment would make both problems bigger.`,
    { h: 'When to replace' },
    `Plot maintenance cost per mile by unit age. When an older unit's repairs and downtime cost more than the payment on a new one (after resale value), replacement pays. Stagger replacements so the whole fleet doesn't age at once.`
  ],
  practiceTitle: 'Use what you have',
  practice: [
    { exercise: { type: 'extract', prompt: 'Read the fleet numbers.', sourceLabel: 'Fleet status', source: 'Tractors owned: 200\nTractors with drivers: 170\nTrailers: 520', fields: [
      { label: 'Seated tractor percentage', accept: ['85', '85%'] },
      { label: 'Trailer-to-tractor ratio (owned tractors)', accept: ['2.6', '2.6:1', '2.60'] }
    ] } },
    { exercise: { type: 'classify', prompt: 'What does this point to?', categories: ['Fill seats', 'Recover trailers', 'Replace units'], items: [
      { text: '30 tractors parked without drivers', answer: 'Fill seats', why: 'Parked tractors need drivers, not replacements.' },
      { text: 'Trailers sitting 10 days at a customer with no loads in them', answer: 'Recover trailers', why: 'Bring idle trailers back into use.' },
      { text: 'Older tractors costing more in repairs than a new payment', answer: 'Replace units', why: 'Repairs now cost more than replacement.' },
      { text: 'Turnover rising on regional boards', answer: 'Fill seats', why: 'Driver loss empties seats.' },
      { text: 'A pool of 40 trailers at a site that needs 20', answer: 'Recover trailers', why: 'Right-size the pool and reuse the rest.' },
      { text: 'Breakdowns clustering in units over 6 years old', answer: 'Replace units', why: 'Ageing units are failing more often.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'Sales says "we need 60 more trailers". What do you check first?', options: [
      { text: 'Trailer dwell at customers and pool sizes', correct: true, why: 'Idle trailers at customers may cover the need.' },
      { text: 'Which trailer brand is cheapest', correct: false, why: 'Price matters only once you know you need them.' },
      { text: 'Nothing: order them to protect service', correct: false, why: 'You may be buying trailers you already own.' },
      { text: 'Whether drivers prefer new trailers', correct: false, why: 'Preference doesn\'t show the need.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What does a low seated tractor percentage point to?', o: ['A driver shortage, not a truck shortage', 'Too few tractors for the freight on hand', 'Trailers held too long at customer sites', 'Older units that are due for replacement'], a: 0, e: 'Trucks without drivers need drivers; buying trucks adds more empty seats.' },
    { t: 'scenario', q: 'Maintenance cost per mile on 7-year-old tractors now exceeds a new tractor\'s payment. What is sound?', o: ['Plan staged replacement of those units', 'Keep them until each one breaks down', 'Replace the whole fleet this quarter', 'Cut their PMs to lower the costs'], a: 0, e: 'Stagger replacement so cost and fleet age stay balanced.' },
    { t: 'mc', q: 'Why does drop-and-hook freight need a higher trailer ratio?', o: ['Trailers wait at sites while tractors move on', 'Drop-and-hook trailers wear out much faster', 'Customers require two trailers for every load', 'The ratio is set by FMCSA equipment rules'], a: 0, e: 'Pre-loaded and waiting trailers mean more trailers per working tractor.' }
  ],
  takeaways: ['Fill seats and recover idle trailers before buying more.', 'Replace units when keeping them costs more, in staged cycles.'],
  tips: ['Run a weekly dwell report of trailers at customers.'],
  mistakes: ['Buying trailers while dozens sit idle at customers.']
});

deepen('opsexpert.m5.l3', {
  minutes: 19,
  body: [
    { h: 'Coaching a dispatcher' },
    { dialog: [
      ['Manager', 'Let\'s look at yesterday\'s load on truck 412. Walk me through your plan.'],
      ['Dispatcher', 'Pickup at 08:00, 640 miles, delivery 18:00. It looked fine.'],
      ['Manager', 'What did the driver have for hours?'],
      ['Dispatcher', 'About nine. I hoped the dock would be quick.'],
      ['Manager', 'So the plan only worked if nothing went wrong. Next time, check hours against the full trip and dock time, and call the customer early if it doesn\'t fit. You caught the late pickup fast though, that saved the evening.']
    ] },
    `Good coaching uses a real case, asks before telling, names one change and one thing done well.`,
    { h: 'Board size' },
    { table: { head: ['Board type', 'Typical load on the dispatcher'], rows: [
      ['Long-haul one-way', 'More trucks, fewer stops per truck'],
      ['Regional multi-stop', 'Fewer trucks, many stops and calls each'],
      ['Dedicated', 'Steady routes, but customer service duties']
    ] } },
    `Set board size by workload, not a fixed number. Watch calls per truck, stops per day and service failures per board.`
  ],
  practiceTitle: 'Lead the team',
  practice: [
    { exercise: { type: 'classify', prompt: 'Is this good coaching practice?', categories: ['Good practice', 'Poor practice', 'Escalate to HR'], items: [
      { text: 'Reviewing a real load with the dispatcher and asking them to walk through it', answer: 'Good practice', why: 'Real cases with questions build judgement.' },
      { text: 'Criticising a dispatcher in front of the whole floor', answer: 'Poor practice', why: 'Public criticism shuts people down.' },
      { text: 'Repeated pressure on drivers to break hours after coaching', answer: 'Escalate to HR', why: 'Coercion after coaching needs formal action.' },
      { text: 'Naming one change and one thing done well', answer: 'Good practice', why: 'Clear, balanced feedback sticks.' },
      { text: 'Judging dispatchers only on loads moved', answer: 'Poor practice', why: 'It rewards cutting corners on safety and drivers.' },
      { text: 'A dispatcher\'s pay dispute', answer: 'Escalate to HR', why: 'Pay sits with HR and leadership.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'One board has twice the fleet\'s driver turnover and 50 trucks. What do you check first?', options: [
      { text: 'Workload: calls, stops and trucks per dispatcher on that board', correct: true, why: 'An overloaded board often explains high turnover.' },
      { text: 'Whether the dispatcher arrives on time', correct: false, why: 'Attendance is unlikely to explain driver turnover.' },
      { text: 'The colour scheme of the dispatch software', correct: false, why: 'Irrelevant to drivers leaving.' },
      { text: 'Nothing: drivers leave everywhere', correct: false, why: 'Twice the average has a specific cause.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'Which measures belong on a dispatcher scorecard? Select all that apply.', options: [
      { text: 'On-time service', correct: true, why: 'Customers judge the board on it.' },
      { text: 'Driver home time kept', correct: true, why: 'Home time kept is a strong predictor of retention.' },
      { text: 'Hours and safety violations on the board', correct: true, why: 'Safety must count as much as service.' },
      { text: 'Number of phone calls made', correct: false, why: 'Call count says nothing about quality.' },
      { text: 'Loads moved, with no other measure', correct: false, why: 'Volume alone rewards cutting corners.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'How should dispatch board size be set?', o: ['By workload: stops, calls and freight type', 'At a fixed number of trucks for everyone', 'By the dispatcher\'s years of experience', 'By the number of customers on the board'], a: 0, e: 'Regional multi-stop boards need fewer trucks than long-haul boards.' },
    { t: 'scenario', q: 'A dispatcher refuses to push a driver past legal hours and a load runs late. How should the manager respond?', o: ['Back the dispatcher and tell the customer', 'Coach the dispatcher to push harder', 'Dock the dispatcher\'s pay for the miss', 'Ask the driver to finish the load anyway'], a: 0, e: 'Safety beats service; leaders must back the person who held the line.' },
    { t: 'mc', q: 'What is the best source of feedback on how a dispatcher works?', o: ['Drivers on their board', 'The dispatcher\'s own report', 'The number of loads moved', 'Emails sent each day'], a: 0, e: 'Drivers see the dispatcher\'s planning and communication every day.' }
  ],
  takeaways: ['Coach with real cases: ask first, one change, one strength.', 'Set boards by workload; back dispatchers who put safety first.'],
  tips: ['Share driver feedback with each dispatcher monthly.'],
  mistakes: ['Measuring dispatchers on loads moved alone.']
});

deepen('opsexpert.m5.l4', {
  minutes: 19,
  body: [
    { h: 'Score vendors on your scenarios' },
    { table: { head: ['Requirement', 'Weight', 'Vendor A', 'Vendor B'], rows: [
      ['Handles our drop-and-hook pools (tested with our data)', '30%', '2 of 5', '5 of 5'],
      ['Connects to our TMS and ELD', '25%', '5 of 5', '4 of 5'],
      ['Data export if we leave', '15%', '3 of 5', '5 of 5'],
      ['Total 3-year cost', '20%', '5 of 5', '3 of 5'],
      ['Reference fleets like ours', '10%', '2 of 5', '4 of 5'],
      ['Weighted score', '', '3.5', '4.3']
    ] } },
    `Vendor A wins on price and loses on the one thing that made you shop: your own freight. Weight the requirements before the demos, so a polished demo doesn't move the weights.`,
    { h: 'Roll-out plan' },
    { ol: [
      'Pilot with one small team for 4–6 weeks.',
      'Train before go-live, with your own loads.',
      'Keep the old process as a fallback until the pilot passes.',
      'Measure the success target at 90 days and decide: expand, fix or stop.'
    ] }
  ],
  practiceTitle: 'Buy and roll out',
  practice: [
    { exercise: { type: 'classify', prompt: 'When does this step happen?', categories: ['Before buying', 'During evaluation', 'During roll-out'], items: [
      { text: 'Define the problem and the success measure', answer: 'Before buying', why: 'You can\'t judge tools without a target.' },
      { text: 'Run demos with your own real loads', answer: 'During evaluation', why: 'Your scenarios test fit, not the vendor\'s script.' },
      { text: 'Pilot with a small team and keep a fallback', answer: 'During roll-out', why: 'Limits damage if it doesn\'t work.' },
      { text: 'Gather must-haves from dispatchers', answer: 'Before buying', why: 'Users know what the tool must do.' },
      { text: 'Call reference fleets like yours', answer: 'During evaluation', why: 'Peers show real results.' },
      { text: 'Measure the target after 90 days', answer: 'During roll-out', why: 'Proves whether it delivered.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A vendor\'s demo is impressive but uses only their sample data. What do you ask for?', options: [
      { text: 'A demo using your own loads and edge cases', correct: true, why: 'Only your data shows whether it fits your freight.' },
      { text: 'A discount for signing today', correct: false, why: 'Price before fit risks buying the wrong tool.' },
      { text: 'Nothing: the demo was convincing', correct: false, why: 'Sample data hides the awkward cases.' },
      { text: 'A longer version of the same demo', correct: false, why: 'More of the script shows nothing new.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'Which costs belong in total cost of ownership? Select all that apply.', options: [
      { text: 'Licences or subscriptions', correct: true, why: 'The obvious recurring cost.' },
      { text: 'Integration and set-up work', correct: true, why: 'Connecting systems takes time and money.' },
      { text: 'Training and support', correct: true, why: 'People need time to learn the tool.' },
      { text: 'Cost of leaving, including data export', correct: true, why: 'Exit costs can be high.' },
      { text: 'The vendor\'s marketing budget', correct: false, why: 'The vendor\'s marketing is not a cost you pay.' },
      { text: 'Your customers\' software costs', correct: false, why: 'Not part of your purchase.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What should come first when choosing new software?', o: ['The problem and the success measure', 'A shortlist of the most popular vendors', 'The budget for licences and hardware', 'A demo from the market-leading vendor'], a: 0, e: 'Without a defined problem, no demo can show whether a tool fits.' },
    { t: 'scenario', q: 'After 90 days, the new tool hasn\'t met its target and dispatchers avoid it. What do you do?', o: ['Find out why, then fix it or stop it', 'Expand it to every team anyway', 'Order dispatchers to use it more', 'Extend the contract for three years'], a: 0, e: 'The 90-day check is a decision point: expand, fix or stop.' },
    { t: 'mc', q: 'Why check data export terms before signing?', o: ['You may need your data if you leave', 'Export makes the software run faster', 'Vendors give a discount for exports', 'FMCSA requires a monthly export'], a: 0, e: 'Without export rights, leaving can mean losing years of data.' }
  ],
  takeaways: ['Define the problem first; weight requirements before demos.', 'Pilot, train, keep a fallback and measure at 90 days.'],
  tips: ['Bring a dispatcher to every demo.'],
  mistakes: ['Buying after a polished demo on the vendor\'s data.']
});

deepen('opsexpert.m5.l5', {
  minutes: 18,
  body: [
    { h: 'What a little MPG is worth' },
    { table: { head: ['Fleet', 'Value'], rows: [
      ['Trucks', '100'],
      ['Miles per truck per year', '110,000'],
      ['Fleet miles', '11,000,000'],
      ['Gallons at 6.5 MPG', 'About 1,692,000'],
      ['Gallons at 6.8 MPG', 'About 1,618,000'],
      ['Saved at $3.80 a gallon', 'About 74,000 gallons, roughly $281,000 a year']
    ] } },
    `A 0.3 MPG gain is small per truck and large across a fleet. That is why fuel programs focus on the biggest levers: speed, idle and empty miles.`,
    { h: 'Coach fairly' },
    `Compare MPG between drivers on similar lanes, loads and equipment. A driver pulling heavy loads through mountains will never match one running light freight on flat interstates. Reward improvement against their own baseline, and never reward anything that encourages coasting in neutral or skipping safety stops.`
  ],
  practiceTitle: 'Save fuel',
  practice: [
    { exercise: { type: 'extract', prompt: 'Work out the fuel saving.', sourceLabel: 'One truck, one year', source: 'Miles: 100,000\nMPG before: 6.25\nMPG after: 6.5', fields: [
      { label: 'Gallons before', accept: ['16000', '16,000'] },
      { label: 'Gallons saved', accept: ['615', '615.4', '615.38', '~615'] }
    ] } },
    { exercise: { type: 'classify', prompt: 'Which lever is this?', categories: ['Speed', 'Idle', 'Empty miles'], items: [
      { text: 'Lowering governed speed from 70 to 65 mph', answer: 'Speed', why: 'Fuel use rises quickly at higher speeds.' },
      { text: 'Fuel-fired heaters instead of overnight idling', answer: 'Idle', why: 'Heat without running the engine.' },
      { text: 'Adding a backhaul to a lane that ran home empty', answer: 'Empty miles', why: 'Fewer miles without revenue.' },
      { text: 'An APU for cab power during breaks', answer: 'Idle', why: 'Power without idling the main engine.' },
      { text: 'Cruise control at a steady highway speed', answer: 'Speed', why: 'Steady, lower speeds burn less.' },
      { text: 'Planning reloads closer to deliveries', answer: 'Empty miles', why: 'Shorter empty legs save fuel.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'Two drivers\' MPG differ by 0.8. What do you check before coaching?', options: [
      { text: 'Lanes, terrain, load weights and equipment', correct: true, why: 'Compare like with like before judging the driver.' },
      { text: 'Nothing: lower MPG means a worse driver', correct: false, why: 'Mountains and heavy loads lower MPG too.' },
      { text: 'Their years of experience only', correct: false, why: 'Experience doesn\'t explain route and load differences.' },
      { text: 'Which driver complains more', correct: false, why: 'Irrelevant to fuel use.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: '100 trucks each run 110,000 miles. Roughly how many gallons does a fleet save going from 6.5 to 6.8 MPG?', o: ['About 74,000', 'About 7,400', 'About 740,000', 'About 30,000'], a: 0, e: '11,000,000 ÷ 6.5 ≈ 1,692,000; ÷ 6.8 ≈ 1,618,000; difference ≈ 74,000.' },
    { t: 'scenario', q: 'Idle time doubles every winter as drivers run engines for heat. What is the strongest fix?', o: ['Fuel-fired heaters or APUs on the worst units', 'A rule that bans all idling in cold weather', 'A monthly bonus for drivers who idle least', 'Lower cab temperature settings fleet-wide'], a: 0, e: 'Give drivers heat without idling; banning heat in winter is unsafe and unfair.' },
    { t: 'mc', q: 'Why should fuel bonuses avoid rewarding raw MPG alone?', o: ['It can push unsafe habits like coasting', 'Fuel bonuses are not allowed under law', 'MPG can\'t be measured for each driver', 'Drivers prefer bonuses paid on miles'], a: 0, e: 'Programs must reward improvement without encouraging unsafe driving.' }
  ],
  takeaways: ['Small MPG gains are large across a fleet.', 'Coach like with like; reward improvement, never unsafe habits.'],
  tips: ['Report MPG by lane and terrain as well as by driver.'],
  mistakes: ['Ranking drivers by raw MPG across different lanes.']
});
