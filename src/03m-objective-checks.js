/* ---------------------------------------------------------------------------
   OBJECTIVE CHECKS — every lesson objective gets at least one question
   Lessons listed below had fewer knowledge-check questions than learning
   objectives. Each question here targets an objective the existing checks
   did not test. tools/check.mjs fails the build if a lesson again has fewer
   questions than objectives. Facts come from the lesson's own body text.
   --------------------------------------------------------------------------- */
const OBJECTIVE_CHECKS = {
  /* ---------------- Beginner ---------------- */
  'beginner.m1.l1': [
    { t: 'mc', q: 'Besides the fleet\'s own unit number, what uniquely identifies a vehicle?', o: ['The state on its license plate', 'Its 17-character VIN', 'The assigned driver\'s employee ID', 'The seal number on the trailer doors'], a: 1, e: 'Unit numbers are how the fleet talks about equipment day to day. The 17-character VIN identifies the vehicle itself. Plates, drivers and seals change.' }
  ],
  'beginner.m1.l2': [
    { t: 'mc', q: 'What does the parts department most need from you to source a part?', o: ['The driver\'s own guess at what failed', 'The repair shop\'s posted hourly labor rate', 'VIN or part number, quantity and where it\'s needed', 'The customer\'s delivery appointment time'], a: 2, e: 'Parts needs the VIN or part number, the quantity, the location and the timing. Each department needs different facts from maintenance.' }
  ],
  'beginner.m1.l3': [
    { t: 'mc', q: 'What makes a load LTL rather than FTL?', o: ['It always weighs more than 40,000 lb', 'It moves only inside a single state', 'The trailer is a refrigerated reefer', 'Freight from many shippers shares the trailer'], a: 3, e: 'FTL is one shipper\'s freight. LTL combines freight from many shippers and moves through terminals. Weight, state lines and trailer type don\'t decide it.' },
    { t: 'scenario', q: 'Two units break down at the same time with similar repairs. Which load usually raises the urgency most?', o: ['An empty dry van going back to the yard', 'A loaded reefer of temperature-sensitive food', 'A flatbed of lumber due next week', 'A drop trailer waiting at a customer'], a: 1, e: 'Cargo type changes urgency. A loaded reefer can lose the whole load if the temperature isn\'t held, so it moves up the list and narrows which vendors can help.' }
  ],
  'beginner.m2.l1': [
    { t: 'mc', q: 'Which is part of how a coordinator monitors the fleet during the day?', o: ['Reviewing telematics alerts and DVIRs', 'Road-testing each unit personally', 'Rebuilding failed parts in the shop', 'Setting freight rates with brokers'], a: 0, e: 'Requests come from many channels: drivers, DVIRs, telematics and dispatch. Watching those channels is how a coordinator spots problems early.' }
  ],
  'beginner.m2.l2': [
    { t: 'mc', q: 'When does downtime tracking start?', o: ['When the shop opens the work order', 'When the technician starts diagnosis', 'The moment the unit goes down', 'When the invoice arrives'], a: 2, e: 'Downtime runs from unit down to returned to service. Starting the clock later hides travel, waiting and approval time, which are the stages you can shorten.' }
  ],
  'beginner.m3.l1': [
    { t: 'mc', q: 'Which set of parts makes up the powertrain?', o: ['Radiator, fan, water pump and thermostat', 'DPF, SCR catalyst, DEF tank and EGR valve', 'Engine, transmission, driveshaft and differential', 'Alternator, batteries, starter and fuses'], a: 2, e: 'The powertrain makes and delivers power: engine, transmission, driveshaft and differential. The other sets are cooling, aftertreatment and electrical.' },
    { t: 'mc', q: 'A driver reports the coolant temperature climbing and steam from the hood. Which system is involved?', o: ['Fuel system', 'Cooling system', 'Exhaust aftertreatment', 'Electrical charging'], a: 1, e: 'Rising coolant temperature and steam point to the cooling system. Overheating can damage the engine, so the driver should stop safely.' }
  ],
  'beginner.m3.l2': [
    { t: 'mc', q: 'Which trailer part locks into the tractor\'s fifth wheel?', o: ['Landing gear', 'Glad hands', 'Kingpin', 'Slack adjuster'], a: 2, e: 'The kingpin under the trailer\'s front locks into the fifth wheel. Glad hands connect the air lines; landing gear holds the trailer up when uncoupled.' },
    { t: 'mc', q: 'A driver says the truck wanders and the steering wheel has extra play. Which system should the case name?', o: ['Suspension air bags', 'Charging system', 'Trailer ABS', 'Steering'], a: 3, e: 'Wandering and free play are steering symptoms. Steering problems are safety-critical: the truck should not run until a technician checks it.' }
  ],
  'beginner.m3.l3': [
    { t: 'wwyd', q: 'A driver reports a red STOP ENGINE lamp and oil pressure falling. You:', o: ['Ask them to keep going to the next shop exit', 'Have them stop safely and shut the engine down', 'Note it and schedule the check for the next PM', 'Have them clear the code and watch if it returns'], a: 1, e: 'Low oil pressure with a red lamp is a "stop now" reading. Running on can destroy the engine in minutes. Get the driver stopped safely, then arrange help.' }
  ],
  'beginner.m3.l5': [
    { t: 'mc', q: 'Which tread pattern is usually on drive-axle tires?', o: ['Rib', 'Free-rolling', 'Lug', 'Slick'], a: 2, e: 'Drive tires use a lug pattern for traction. Steer tires use rib tread; trailer tires use free-rolling tread.' }
  ],
  'beginner.m4.l1': [
    { t: 'mc', q: 'Which is the clearest complaint description to send a shop?', o: ['Truck is making a weird noise again, please check it out soon', 'Driver thinks the turbo is going bad, replace it if needed', 'Loud whistle from engine under acceleration since 09:30, no lamps', 'Engine problem on the highway, urgent, call driver for details'], a: 2, e: 'A clear description gives the symptom, where, when and the lamps, as facts. Opinions like "the turbo is bad" are labeled as the driver\'s opinion, not sent as orders.' }
  ],
  'beginner.m4.l2': [
    { t: 'mc', q: 'Which five facts should every call capture?', o: ['Unit, location, mileage, symptom and time', 'Driver name, load rate, fuel level, weather, route', 'Shop name, labor rate, part number, PO, invoice', 'Customer, broker, appointment, BOL and seal'], a: 0, e: 'Unit, location, mileage, symptom and time are the core case data. Everything else in the case builds on them.' }
  ],
  'beginner.m5.l1': [
    { t: 'mc', q: 'Which defect is safety-critical?', o: ['A cracked sleeper cabinet door', 'A broken dash clock', 'A torn seat cover', 'A steer tire with exposed cords'], a: 3, e: 'Brakes, steering, tires, lighting, overheating and coupling are safety-critical. A steer tire with cords showing can fail suddenly.' }
  ],
  'beginner.m5.l2': [
    { t: 'mc', q: 'A trailer tire is flat and the truck is safely parked off the road. Which help fits best?', o: ['Heavy-duty tow', 'Mobile tire service', 'Mobile mechanic for engine work', 'Wait for the next PM'], a: 1, e: 'Match the vendor to the problem. A flat on a safely parked unit is a mobile tire service job; a tow adds cost and time for no reason.' }
  ],
  'beginner.m5.l3': [
    { t: 'tf', q: 'If a driver is stopped on a narrow shoulder with traffic close by, finishing the fault details comes before getting them to safety.', a: false, e: 'Safe, visible, then informed. Get the driver out of danger, with emergency services if anyone is at risk, before technical questions.' }
  ],
  'beginner.m6.l1': [
    { t: 'mc', q: 'At the "obtain diagnosis" step, who provides the diagnosis?', o: ['The driver', 'The dispatcher', 'The coordinator', 'The technician'], a: 3, e: 'Technicians diagnose. The coordinator gets the diagnosis, the estimate and the ETR, and passes the impact on.' }
  ],
  'beginner.m6.l2': [
    { t: 'mc', q: 'In the TR-518 case, why could the repair be approved in five minutes?', o: ['The driver approved it at the customer', 'It was within the coordinator\'s limit', 'Dispatch pre-approved every repair that day', 'Mobile vendors never need an approval'], a: 1, e: 'The estimate was within the coordinator\'s approval limit, so it was approved at once and a PO issued. Above the limit, the case would wait for the approver.' }
  ],
  'beginner.m7.l1': [
    { t: 'mc', q: 'What should every call with a stranded driver end with?', o: ['A reminder that the delivery must still be on time', 'A clear next step and a check-back time', 'The estimated repair cost from the shop', 'The name of the shop\'s service manager'], a: 1, e: 'Drivers need to know what happens next and when you\'ll call back. It keeps them calm and stops repeat calls.' }
  ],
  'beginner.m7.l2': [
    { t: 'mc', q: 'Which details does a parts inquiry need?', o: ['The driver\'s phone number and fuel level', 'VIN or part number, quantity, location and timing', 'The load number, customer and delivery time', 'The last PM date and the shop\'s labor rate'], a: 1, e: 'A parts vendor needs to identify the exact part (VIN or part number), how many, where, and how soon.' }
  ],
  'beginner.m8.l2': [
    { t: 'wwyd', q: 'The final invoice is $240 higher than the approved estimate. You:', o: ['Pay it, since the invoice is the final word', 'Compare it line by line and ask the vendor why', 'Reject the whole invoice and refuse payment', 'Change the approved amount to match it'], a: 1, e: 'Compare invoices to approved estimates. Ask about the difference and record the answer. A higher total may be fine, but it needs an approval on record.' }
  ],
  'beginner.m9.l1': [
    { t: 'mc', q: 'A post-trip DVIR lists a cracked air line. What is the coordinator\'s part?', o: ['Sign off the repair as a mechanic', 'Open a case and get it repaired before dispatch', 'Tell the next driver to keep an eye on it', 'Remove the defect if the truck drives fine'], a: 1, e: 'The coordinator turns the DVIR defect into a case and gets it repaired and certified before the unit is dispatched. A mechanic certifies the repair.' }
  ],

  /* ---------------- Advanced ---------------- */
  'advanced.m1.l2': [
    { t: 'mc', q: 'Besides what is due, what can a unit\'s service history show you?', o: ['Fuel prices along the unit\'s usual route', 'Repeat repairs and parts still under warranty', 'The driver\'s remaining hours of service', 'The customer\'s freight rate for the load'], a: 1, e: 'Service history shows what is due, what keeps failing, and what is still under warranty. All three change how you plan the next visit.' }
  ],
  'advanced.m2.l1': [
    { t: 'mc', q: 'Besides the code itself, what should you collect from the driver or telematics?', o: ['Only the code number, since that is the diagnosis', 'The driver\'s guess at which part has failed', 'Active or inactive, lamps on, any derate, and when', 'Nothing; the shop will read every code anyway'], a: 2, e: 'Active or inactive status, which lamps are on, any derate and the timing tell you how urgent it is and help the shop.' }
  ],
  'advanced.m2.l2': [
    { t: 'mc', q: 'The T-120 report says "If pressure remains high, remove DPF for cleaning." What does that tell you?', o: ['The DPF has already been taken off for cleaning', 'The ETR depends on whether the regen works', 'The sensor was tested and is working correctly', 'The whole repair is covered under warranty'], a: 1, e: 'It is plan B. The 17:00 ETR holds only if the regen succeeds, so tell dispatch the ETR is conditional.' }
  ],
  'advanced.m2.l3': [
    { t: 'mc', q: 'In which order does exhaust flow through the aftertreatment system?', o: ['Engine → SCR → DEF dosing → DPF → DOC', 'Engine → DPF → SCR → DOC → DEF dosing', 'Engine → DOC → DPF → DEF dosing → SCR', 'Engine → DEF dosing → DOC → SCR → DPF'], a: 2, e: 'Engine → DOC → DPF → DEF dosing → SCR → stack. Knowing the path helps you follow the shop\'s findings.' },
    { t: 'mc', q: 'What is a parked regeneration?', o: ['Soot burns off on its own during highway driving', 'The driver or a tech starts a regen while parked', 'The DPF is taken off and baked clean in a shop', 'DEF is added to the tank while the truck is parked'], a: 1, e: 'In a parked (stationary) regen, the driver or a technician starts the regen with the truck parked, per the manufacturer\'s procedure. Ignoring a request can lead to a derate.' }
  ],
  'advanced.m3.l1': [
    { t: 'mc', q: 'Which list covers the usual parts of a repair estimate?', o: ['Fuel, tolls, lumper fees, detention and scale tickets', 'Line-haul rate, deadhead miles and fuel surcharge', 'Diagnostics, labor, parts, cores, supplies, fees, tax', 'Driver pay, per diem, safety bonus and layover pay'], a: 2, e: 'An estimate breaks into diagnostics, labor, parts, cores, shop supplies, fees and taxes. Check each line.' }
  ],
  'advanced.m3.l2': [
    { t: 'wwyd', q: 'During a brake job the shop adds "replace all four shocks, $1,150" with no photos. You:', o: ['Approve it now to save a second shop visit', 'Ask for evidence and whether it affects safety', 'Decline it and every other extra the shop finds', 'Let the shop do it and sort out approval later'], a: 1, e: 'Sort additions: safety-critical, related, recommended or questionable. Ask for evidence on large or unrelated items, then approve within your limits.' }
  ],
  'advanced.m4.l1': [
    { t: 'mc', q: 'Before sending a tractor to a shop, which question best checks availability?', o: ['How many years has the shop been in business?', 'Does the shop also sell diesel fuel on site?', 'Which brand of hand tools do the techs use?', 'When can a technician actually start on it?'], a: 3, e: 'A nearby shop that can\'t start for two days may be slower than a farther one that starts today. Ask when work will actually begin.' }
  ],
  'advanced.m4.l2': [
    { t: 'tf', q: 'The best time to find vendors along a lane is after a truck breaks down there.', a: false, e: 'Build lists of tire, mobile, tow and shop vendors along your regular lanes before you need them. At 2 a.m. there is no time to research.' }
  ],
  'advanced.m5.l1': [
    { t: 'mc', q: 'To measure downtime the same way on every case, the clock runs from unit down until:', o: ['repair work starts', 'it is returned to service', 'the invoice is paid', 'the shop opens a work order'], a: 1, e: 'Measure from down to returned to service, every time. Different start and stop points make cases impossible to compare.' }
  ],
  'advanced.m5.l2': [
    { t: 'mc', q: 'Diagnosis will take 3 hours and one part is very likely needed. Which tactic shortens downtime?', o: ['Wait for the full diagnosis before calling parts', 'Check stock and order the likely part now', 'Move the unit to a cheaper shop across town', 'Ask the shop to start the job tomorrow instead'], a: 1, e: 'Work in parallel: line up likely parts while diagnosis runs. Agree with the shop first; return or restock it if it isn\'t needed.' }
  ],
  'advanced.m6.l1': [
    { t: 'scenario', q: 'A tractor due at a 07:00 pickup gets an ETR of 10:00. Why tell dispatch now rather than at 10:00?', o: ['So they can tell the shop to stop the repair', 'So they can reschedule or cover the pickup', 'So billing can send the invoice a day early', 'So safety can review the driver\'s logbook'], a: 1, e: 'Early facts give dispatch options: move the appointment, send another truck, or warn the customer.' }
  ],
  'advanced.m6.l2': [
    { t: 'mc', q: 'Dispatch chooses a power swap for a broken tractor. What must you still arrange?', o: ['Nothing; the swap ends the maintenance case', 'A repair plan for the broken tractor left behind', 'A new trailer for the load as well', 'A replacement driver for the swapped tractor'], a: 1, e: 'The load moves on, but the broken tractor still needs a repair path, a location and a return plan. Keep its case open.' }
  ],
  'advanced.m7.l1': [
    { t: 'mc', q: 'Which decision does PM due-date data support?', o: ['Choosing the cheapest fuel stops on each lane', 'Booking units for service before they go overdue', 'Setting freight rates for next quarter\'s loads', 'Deciding how many new drivers to hire'], a: 1, e: 'Each data point supports a decision. PM due dates tell you which units to book with dispatch before they go overdue.' }
  ],
  'advanced.m7.l2': [
    { t: 'mc', q: 'The board shows a unit overdue for PM with no open case. What is the right action?', o: ['Leave it until the next monthly review', 'Clear the overdue flag so the board looks clean', 'Open a case and book the PM with dispatch', 'Text the driver and wait for a reply'], a: 2, e: 'Board data is only useful when it becomes an action with an owner: open the case and agree a PM slot.' }
  ],
  'advanced.m8.l1': [
    { t: 'mc', q: 'In the one-year tractor comparison, which cost shows up only when maintenance is reactive?', o: ['PM services and oil changes', 'Tire replacement at wear-out', 'Road calls and tow bills', 'Planned repairs at the shop'], a: 2, e: 'Road calls, tows and downtime only appear on the reactive side. They are why reactive repairs cost more than the invoice alone.' }
  ],
  'advanced.m8.l2': [
    { t: 'mc', q: 'Downtime costs $900 a day. Shop A: $2,000, ready in 1 day. Shop B: $1,600, ready in 3 days. Which is cheaper in total?', o: ['Shop A, $2,900', 'Shop B, $4,300', 'Shop B, $1,600', 'Shop A, $2,000'], a: 0, e: 'Shop A: $2,000 + $900 = $2,900. Shop B: $1,600 + 3 × $900 = $4,300. The lower repair price costs $1,400 more in total.' }
  ],
  'advanced.m9.l1': [
    { t: 'mc', q: 'Before approving an aftermarket part on a truck still under warranty, ask:', o: ['Is it the same color as the original part?', 'Does the shop like that brand better?', 'Will it affect the truck\'s warranty coverage?', 'Can the driver install it on the road?'], a: 2, e: 'Check vehicle warranty before choosing a non-OEM part. Then weigh price, availability, quality and the part\'s own warranty.' }
  ],
  'advanced.m9.l2': [
    { t: 'tf', q: 'An unreturned core means paying full price for a reman part.', a: true, e: 'The core deposit is refunded only when the old part goes back. Track every core from removal to return.' }
  ],

  /* ---------------- Expert ---------------- */
  'expert.m1.l1': [
    { t: 'mc', q: 'Brakes and tires have a high failure consequence. Which strategy fits them in a maintenance plan?', o: ['Run them to failure to save labor', 'Inspect often and measure wear', 'Replace by calendar date only', 'Rely on fault codes alone'], a: 1, e: 'High-consequence items are inspected often and measured. Plans mix strategies by consequence and predictability; safety items never run to failure.' }
  ],
  'expert.m1.l2': [
    { t: 'mc', q: 'Which data most helps a vehicle replacement decision?', o: ['Which units the drivers like driving the most', 'Clean cost and downtime history for each unit', 'Paint and interior condition from photos', 'The unit\'s original purchase color and trim'], a: 1, e: 'Replacement weighs rising maintenance cost and downtime against falling value. That needs clean cost and downtime data per unit.' }
  ],
  'expert.m1.l3': [
    { t: 'mc', q: 'Planned miles are 1,200,000 at $0.17 a mile, plus a known $24,000 engine overhaul. What is the adjusted forecast?', o: ['$204,000', '$180,000', '$24,170', '$228,000'], a: 3, e: 'Baseline: 1,200,000 × $0.17 = $204,000. Add the known repair: $204,000 + $24,000 = $228,000.' }
  ],
  'expert.m2.l1': [
    { t: 'mc', q: 'Repeat-repair rate rose from 4% to 11% this quarter. What does it most likely tell you?', o: ['The fleet simply drove more miles this quarter', 'PM compliance improved across the whole fleet', 'Repairs are not fixing the problem the first time', 'Parts prices rose faster than the budget'], a: 2, e: 'Each KPI answers a different question. Repeat rate measures repair quality: more repeats mean fixes aren\'t holding.' }
  ],
  'expert.m2.l2': [
    { t: 'mc', q: 'A fleet had 1,000 available hours and 60 downtime hours. What is its availability?', o: ['6%', '60%', '94%', '106%'], a: 2, e: '(1,000 − 60) ÷ 1,000 × 100 = 94%.' }
  ],
  'expert.m3.l1': [
    { t: 'mc', q: 'What keeps a 5 Whys analysis honest?', o: ['Stopping at the first answer that sounds right', 'Backing each answer with evidence', 'Always asking exactly five times, no more', 'Naming the person at fault in each step'], a: 1, e: 'Each "why" must be grounded in evidence: repair history, driver reports, parts data, trends. Five is a guide, not a rule.' }
  ],
  'expert.m3.l2': [
    { t: 'mc', q: 'Which corrective action addresses a contributing factor in T-120\'s repeat derates?', o: ['Clean the DPF again at the next derate', 'Work with operations to cut T-120\'s idling', 'Clear the codes so it can finish the week', 'Use a fourth vendor to get a fresh opinion'], a: 1, e: 'Heavy idling kept exhaust too cool for passive regen. Cutting idle time addresses a cause; cleaning or clearing codes only treats the failure.' }
  ],
  'expert.m4.l1': [
    { t: 'mc', q: 'In a complex breakdown, which question keeps decisions in order?', o: ['Who is to blame for this breakdown happening?', 'What will the final invoice total come to?', 'What is the next decision, and who makes it?', 'When is this unit\'s next scheduled PM due?'], a: 2, e: 'Always ask what the next decision is. It keeps six workstreams moving without losing track.' }
  ],
  'expert.m4.l2': [
    { t: 'mc', q: 'A tractor breaks down mid-load and ETR confidence is low. When should recovery options go to dispatch?', o: ['Once the diagnosis is final', 'Now, alongside the repair plan', 'Only after the delivery is missed', 'Only if dispatch asks for them'], a: 1, e: 'Low confidence means start recovery planning early. Waiting for a final diagnosis can use up the time dispatch needed.' }
  ],
  'expert.m5.l1': [
    { t: 'mc', q: 'Vendor A did 40 jobs with 4 comebacks. Vendor B did 5 jobs with 1. What is a fair comparison?', o: ['B is better because it had fewer comebacks', 'Rates: A 10%, B 20%, but B has few jobs', 'A is worse because it had more comebacks', 'They are equal since both had comebacks'], a: 1, e: 'Compare rates, not counts: 4 ÷ 40 = 10%, 1 ÷ 5 = 20%. Five jobs is a small sample, so watch B before judging.' }
  ],
  'expert.m5.l2': [
    { t: 'mc', q: 'A vendor\'s ETRs slipped on 5 of the last 8 jobs. What is the first step?', o: ['Stop sending them work without telling them why', 'Share the data and agree a fix and a review date', 'Complain to their other customers about it', 'Say nothing and pad their ETRs by two hours'], a: 1, e: 'Address issues with specific facts and an agreed action. Measure again at the review date, then decide.' }
  ],
  'expert.m6.l2': [
    { t: 'mc', q: 'A warranty claim is approved for $1,340. What should the case record?', o: ['Nothing; the vendor keeps the warranty record', 'Claim number, amount recovered and the date', 'Just a note that says "warranty handled"', 'The name of the driver who first reported it'], a: 1, e: 'Record the claim number, the amount recovered and the date. That record feeds the warranty recovery KPI.' }
  ],
  'expert.m7.l1': [
    { t: 'mc', q: 'In a difficult conversation with an upset dispatcher, which order works best?', o: ['Limits, then who is to blame, then facts', 'Facts, empathy, limits, then options', 'Agree to every request to calm things down', 'Options first, facts only if they ask'], a: 1, e: 'Facts, empathy, limits, options. Safety limits stay firm; options give the other person a way forward.' }
  ],
  'expert.m7.l2': [
    { t: 'mc', q: 'A unit-down update matters to dispatch now; a cost trend matters to the fleet manager this month. This shows you should:', o: ['Copy everyone on every message to be safe', 'Send everything by email so there is a record', 'Pick the right audience and channel for each', 'Save all updates for the monthly meeting'], a: 2, e: 'Communicate with impact: the right audience, through the right channel, at the right time.' }
  ],
  'expert.m8.l1': [
    { t: 'mc', q: 'Three calls: a driver stranded on a narrow shoulder at night, a loaded reefer losing temperature, an empty trailer with a lamp out. What comes first?', o: ['The reefer losing temperature', 'The driver on the shoulder', 'The empty trailer with a lamp out', 'Whichever called in first'], a: 1, e: 'Triage: life safety, then safety-critical, then time-critical cargo, then revenue, then routine.' }
  ],
  'expert.m8.l2': [
    { t: 'mc', q: 'Two shop bays are free and four units are down. Which job should go to mobile service instead of a bay?', o: ['The tractor needing full engine diagnostics', 'The trailer needing one lamp replaced', 'The tractor whose transmission must come out', 'The tractor needing a DPF removed and cleaned'], a: 1, e: 'Save scarce bays for jobs that need them. A lamp swap is light on-site work that mobile service handles well.' }
  ],
  'expert.m8.l3': [
    { t: 'mc', q: 'Which statement belongs under "why it happened" rather than "what happened"?', o: ['The tow truck arrived three hours after the call', 'The unit broke down at 02:10 on I-40 westbound', 'No one had checked that lane\'s tow list in a year', 'Dispatch got the first update at 02:40 that night'], a: 2, e: 'What happened is the timeline. Why it happened is the cause behind it, such as an out-of-date tow list. Causes lead to process changes.' }
  ],
  'expert.m9.l1': [
    { t: 'mc', q: 'Telematics shows an aftertreatment fault with a derate. How does that help routing?', o: ['Send it to the nearest shop of any kind', 'Pick a shop able to do aftertreatment work', 'Book the closest tire shop on the route', 'Wait until the driver calls about the lamp'], a: 1, e: 'Remote diagnostics tell you what kind of shop and parts the job needs before the truck arrives. Technicians still confirm.' }
  ],
  'expert.m9.l2': [
    { t: 'mc', q: 'What does a CMMS bring together?', o: ['Driver payroll and hours of service', 'Freight rates and load board postings', 'Cases, work orders, parts and costs', 'Fuel tax returns and IFTA filings'], a: 2, e: 'A maintenance management system ties cases, work orders, parts and costs to each unit so the data can be analyzed.' }
  ],

  /* ---------------- Operations ---------------- */
  'operations.m1.l1': [
    { t: 'mc', q: 'A load has just been delivered. What is the next step in its life?', o: ['The load is dispatched', 'The rate is confirmed', 'The freight is picked up', 'The load is invoiced'], a: 3, e: 'Booked → rate confirmed → dispatched → picked up → delivered → invoiced → paid.' }
  ],
  'operations.m1.l2': [
    { t: 'mc', q: 'When choosing a shop for a loaded tractor, why check the route to it?', o: ['Drivers prefer shops near their favorite stops', 'The shop must be reachable on truck-legal roads', 'Fuel is always cheaper near repair shops', 'The customer picks which shop is used'], a: 1, e: 'A shop only helps if the truck can legally reach it: low bridges, weight limits and truck restrictions can rule it out.' }
  ],
  'operations.m2.l2': [
    { t: 'mc', q: 'An invoice bills a $150 lumper fee. Which document supports that charge?', o: ['The fuel receipt', 'The signed BOL', 'The lumper receipt', 'The rate con by itself'], a: 2, e: 'Every accessorial needs its own support. A lumper charge needs the lumper receipt.' }
  ],
  'operations.m2.l3': [
    { t: 'tf', q: 'The pre-submission check is only needed for a new customer.', a: false, e: 'Run the pre-submission checklist on every invoice. One missing document puts any invoice on hold.' }
  ],
  'operations.m2.l5': [
    { t: 'mc', q: 'What should every invoice line be traced to?', o: ['What the driver remembers about the load', 'Last month\'s invoice for the same lane', 'The rate con or an approved extra', 'The broker\'s general rate page online'], a: 2, e: 'Build every invoice from the rate con and delivery documents. Lines with no support get disputed.' }
  ]
};
Object.entries(OBJECTIVE_CHECKS).forEach(([key, qs]) => lessonAt(key).check.push(...qs));
