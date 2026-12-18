/* ---------------------------------------------------------------------------
   CONTENT — TRACK & TRACE PATH (Operations department), Advanced level.
   Track & Trace Beginner → Track & Trace Advanced → Operations Expert.
   Broker / 3PL desk first, with an "On the carrier side" note in each lesson.
   Law cited: 49 U.S.C. 14706 (Carmack: carrier liability, 9-month minimum
   claim period, 2 years to sue after a written decline); 49 CFR 370.5 and
   370.9 (acknowledge a claim in 30 days, act in 120). Red-zone distance and
   ladder times are examples; companies set their own.
   All companies, people, loads and amounts are fictional.
   --------------------------------------------------------------------------- */
const TTADV_M1 = {
  id: 'm1', title: 'Exceptions', summary: 'Triage the board, recover missed appointments, and handle breakdowns and accidents from the tracking desk.',
  lessons: [
    {
      id: 'l1', title: 'Exception Triage', minutes: 16,
      objectives: ['Rank exceptions by what is at risk: people, freight, service, paperwork', 'Set a first response and an owner for each exception within minutes', 'Keep a running exception log the whole desk can see'],
      body: [
        `An **exception** is anything that moves a load off its plan: a late pickup, a quiet tracker, a reefer alarm, a refused pallet. On a busy desk several arrive at once, and the order you handle them in decides how much they cost.`,
        { h: 'Rank by what is at risk' },
        { table: { head: ['Priority', 'What is at risk', 'Examples', 'First response'], rows: [
          ['1. People', 'Someone\'s safety', 'Accident, a driver feeling unsafe, a medical problem, a threat at a stop', 'Emergency services first if needed; the carrier leads; you support and inform'],
          ['2. Freight at risk', 'The cargo itself', 'Temperature out of range, a possible theft, a broken seal, hazmat issues', 'Act within minutes: contact the driver or carrier, then the customer and security'],
          ['3. Service', 'A promise to the customer', 'Missed appointment, late pickup, long detention', 'New ETA, reschedule, tell the customer early'],
          ['4. Paperwork', 'Money and records', 'Missing POD, missing lumper receipt, a wrong BOL', 'Same-day fix, before it ages']
        ] } },
        `Inside a priority, the exception with the **least time left** goes first: a reefer alarm on a load of ice cream beats one on canned goods, and a missed 08:00 appointment beats a missed 16:00 one at 07:00.`,
        { h: 'The first five minutes' },
        { ol: [
          'Confirm the facts: what happened, when, from which source',
          'Decide the priority and the first action',
          'Name an owner: you, the carrier, security, or a lead',
          'Tell whoever must know now: the customer for urgent service or freight risk, security for theft signs',
          'Log it with a next check time'
        ] },
        { h: 'The exception log' },
        `Keep exceptions in one place the whole desk can see, not in your head or a private notepad. Each line: **load, priority, what happened, owner, next action, next check time, status**. At shift change, the log is the handover.`,
        { table: { head: ['Load', 'Priority', 'What', 'Owner', 'Next check', 'Status'], rows: [
          ['89302', '2 Freight', 'Reefer 44°F, set 34°F', 'Pat with carrier', '10:15', 'Driver checking unit'],
          ['89315', '3 Service', 'Pickup 2 h late, 14:00 delivery at risk', 'Pat', '10:30', 'Reschedule requested'],
          ['89280', '4 Paper', 'POD page 2 missing', 'Jordan', '12:00', 'Driver asked']
        ] } },
        { callout: { kind: 'warning', title: 'Don\'t let noise bury the signal', text: 'Ten small alerts can hide one big one. Scan for priorities 1 and 2 first, every time you look at the board, before you work the oldest item in the list.' } },
        { callout: { kind: 'info', title: 'On the carrier side', text: 'You own the truck and the driver, so you lead on priority 1 and often on priority 2. Your job toward the broker is fast, factual updates; the broker\'s customer will hear about it through them. Agree with each broker how they want exceptions reported, and keep to it.' } }
      ],
      example: { title: 'Three alerts at 09:55', text: 'At 09:55 Pat had three new exceptions: load 89280 was missing a POD page, load 89315\'s pickup was two hours late, and load 89302\'s reefer read 44°F against a 34°F set point on a load of fresh berries. Pat took the reefer first: a call to the carrier, who reached the driver at a fuel stop and found a door seal not closed after a fuel-stop check. The temperature was back to 35°F by 10:20, with readings recorded. Then the late pickup: a new ETA and a reschedule request to the customer by 10:25. The POD page went to Jordan as a same-day fix. Nothing was lost, and the log showed who did what and when.' },
      practical: { title: 'Triage the board', blocks: [
        { exercise: { type: 'classify', prompt: 'What priority is this exception?', categories: ['People', 'Freight at risk', 'Service', 'Paperwork'], items: [
          { text: 'The driver says someone followed them from the shipper and is now parked beside them', answer: 'People', why: 'A possible threat to the driver comes before the freight or the schedule.' },
          { text: 'A reefer on frozen food reads 18°F against a 0°F set point', answer: 'Freight at risk', why: 'The cargo is spoiling now; minutes matter.' },
          { text: 'The truck will miss its 15:00 appointment by 3 hours', answer: 'Service', why: 'The promise is at risk, not the freight or a person.' },
          { text: 'The lumper receipt is missing for a load delivered yesterday', answer: 'Paperwork', why: 'It affects money and records and can be fixed today.' },
          { text: 'The seal number at delivery doesn\'t match the BOL', answer: 'Freight at risk', why: 'A wrong seal can mean tampering or theft.' },
          { text: 'The driver reports chest pain and has pulled over', answer: 'People', why: 'A medical emergency comes first: emergency services, then everything else.' }
        ] } },
        { exercise: { type: 'order', prompt: 'A new exception lands. Put the first five minutes in order.', items: [
          'Confirm the facts and the source',
          'Decide the priority and the first action',
          'Name an owner',
          'Tell whoever must know now',
          'Log it with a next check time'
        ] } },
        { exercise: { type: 'choose', prompt: 'At 07:00 you have two service exceptions: a load late for an 08:00 appointment and a load late for a 16:00 appointment. Which do you work first?', options: [
          { text: 'The 16:00 load: it is further from the receiver', correct: false, why: 'Distance doesn\'t decide it. The 08:00 appointment has one hour left to save.' },
          { text: 'The 08:00 load: it has the least time left to fix', correct: true, why: 'Inside the same priority, the exception with the least time left goes first.' },
          { text: 'Whichever customer complains first', correct: false, why: 'Complaints are a poor guide; time left decides what can still be saved.' },
          { text: 'Both at once, in a single email to both customers', correct: false, why: 'Each customer needs their own update, and the urgent one needs a call.' }
        ] } },
        { exercise: { type: 'multi', prompt: 'What does each line of the exception log need? Select all that apply.', options: [
          { text: 'The priority', correct: true, why: 'So anyone scanning the log sees what matters first.' },
          { text: 'An owner and a next action', correct: true, why: 'Without an owner, everybody assumes someone else is on it.' },
          { text: 'A next check time', correct: true, why: 'It makes sure nothing waits silently.' },
          { text: 'Who is to blame', correct: false, why: 'Blame belongs in a later review, if anywhere, not in a live log.' },
          { text: 'The customer\'s contract rate', correct: false, why: 'Rates don\'t help anyone handle the exception.' }
        ] } }
      ] },
      check: [
        { t: 'mc', q: 'Which exception do you handle first?', o: ['A missing POD from yesterday', 'A driver reporting a threat at a truck stop', 'A load 2 hours late for a window', 'A reefer 3°F above its set point'], a: 1, e: 'People come first. The threat to the driver outranks freight, service and paperwork.' },
        { t: 'mc', q: 'Two reefer loads both read 8°F above set point. Which goes first?', o: ['The one with the longest trip left', 'The one with the most sensitive freight', 'The one whose customer pays most', 'The one that alarmed first'], a: 1, e: 'Same priority, so time left decides: sensitive freight like ice cream spoils far faster.' },
        { t: 'tf', q: 'An exception without a named owner tends to be handled by everyone at once.', a: false, e: 'Without an owner, each person assumes someone else has it, and it waits.' },
        { t: 'scenario', q: 'Your shift ends with four open exceptions. What is the best handover?', o: ['The shared exception log, walked through', 'A long summary email of everything that happened today', 'A note saying "four open, see the TMS for details"', 'Your phone number in case the next person has questions'], a: 0, e: 'The log already has priority, owner, next action and time. Walk through the top items.' }
      ],
      takeaways: ['Rank exceptions: people, freight at risk, service, paperwork.', 'Inside a priority, least time left goes first.', 'Every exception gets an owner, a next action and a next check time in a shared log.'],
      tips: ['Scan for priorities 1 and 2 every time you look at the board.', 'Close exceptions in the log as soon as they are solved, so the list stays honest.'],
      mistakes: ['Working the oldest alert first instead of the most urgent.', 'Keeping exceptions in your head instead of the log.']
    },
    {
      id: 'l2', title: 'Late and Missed Appointments', minutes: 15,
      objectives: ['Choose a recovery option for a load that will miss its appointment', 'Weigh cost, service and hours before you commit', 'Document who caused the delay so the right party pays'],
      body: [
        `Beginner lessons covered how to reschedule. At this level you decide **how to recover**: when a load is late, there is usually more than one way out, and each has a cost.`,
        { h: 'Recovery options' },
        { table: { head: ['Option', 'When it works', 'Cost and risk'], rows: [
          ['Reschedule', 'The customer can take it later; no production depends on it', 'Possible layover or late fee; lowest effort'],
          ['Work-in', 'The receiver will try to fit the truck in today', 'Long, uncertain wait; detention; 14-hour window may run out'],
          ['Team or relay', 'Long trips where one driver\'s hours are the limit', 'Higher rate; needs a carrier that has a team or a relay point'],
          ['[[Repower|Repower]]', 'The truck or driver can\'t continue, but the trailer can', 'A second truck, a meeting point, and a new tracking setup'],
          ['Expedite part of the load', 'The customer needs a few pallets now, the rest can wait', 'A second, often expensive, vehicle; split paperwork']
        ] } },
        { h: 'Ask three questions before you choose' },
        { ol: [
          '**What does the customer actually need?** A line that stops without the parts is different from a warehouse restock.',
          '**What can the driver legally do?** Check hours left and the 14-hour window before you promise any option.',
          '**What does each option cost, and who pays?** Get approval for extra cost before you spend it.'
        ] },
        { h: 'Who caused it' },
        `Delay costs follow cause. A truck that arrives late because the shipper loaded it three hours late is a different bill from a truck that started late because the driver overslept. Record the **cause, the times and the source** while it happens. Detention, layover, late fees and the carrier's scorecard all depend on it.`,
        { table: { head: ['Cause', 'Usually pays', 'Evidence'], rows: [
          ['Shipper loaded late', 'Shipper / customer (detention, sometimes layover)', 'Arrival, in-door and out times on the BOL'],
          ['Carrier started late or broke down', 'Carrier (may lose pay or score)', 'Dispatch time, check calls, breakdown report'],
          ['Receiver couldn\'t take the truck', 'Customer (detention or layover)', 'Check-in time and the receiver\'s refusal'],
          ['Weather or road closure', 'Often nobody: treated as outside anyone\'s control', 'Road closure or weather reports, times']
        ] } },
        `The table shows common practice; the rate confirmation and the customer contract decide.`,
        { callout: { kind: 'info', title: 'On the carrier side', text: 'When the delay is yours, say so early and bring a recovery plan, such as a repower or a team, before the broker has to ask. Carriers who own their misses with a plan keep getting freight; carriers who go quiet lose it.' } }
      ],
      example: { title: 'The line-down load', text: 'Load 89410 carried brackets to an assembly plant for an 06:00 appointment. At 22:00 the driver, out of hours, was 280 miles away: the shipper had loaded three hours late. Rescheduling would stop the plant\'s line at 10:00. Pat asked the customer how many brackets the line needed to run until noon: 2 pallets of 18. Pat had a small expedited truck take 2 pallets from the trailer at the driver\'s overnight stop (the carrier approved it and the customer approved the cost in writing), and the main load arrived at 11:00 after the driver\'s 10-hour break. The shipper\'s late loading was documented with BOL times, so the expedite cost went to the right account.' },
      practical: { title: 'Choose the recovery', blocks: [
        { exercise: { type: 'classify', prompt: 'Which recovery fits best?', categories: ['Reschedule', 'Repower', 'Expedite part of the load'], items: [
          { text: 'A warehouse restock, no urgency, receiver offers tomorrow 07:00', answer: 'Reschedule', why: 'Nothing depends on today, so the cheapest fix is a new time.' },
          { text: 'The tractor has a failed turbo; the loaded trailer is fine at a truck stop', answer: 'Repower', why: 'Another truck can hook the trailer and finish the trip.' },
          { text: 'A plant needs 3 of 20 pallets by 10:00 or its line stops', answer: 'Expedite part of the load', why: 'Move what the customer needs now; the rest can follow.' },
          { text: 'The driver is ill and can\'t continue; the truck is fine', answer: 'Repower', why: 'A new driver, or a new truck and driver, takes over the trailer.' },
          { text: 'A retail DC can\'t take the truck today and the freight is for next week\'s sale', answer: 'Reschedule', why: 'A later slot meets the real need.' },
          { text: 'A hospital needs 1 pallet of supplies tonight; the full load arrives tomorrow', answer: 'Expedite part of the load', why: 'A small fast vehicle covers the urgent part.' }
        ] } },
        { exercise: { type: 'choose', prompt: 'Before offering the customer a work-in today, what must you check first?', options: [
          { text: 'That the customer will pay detention', correct: false, why: 'Cost matters, but it is not the first check.' },
          { text: 'That the driver has enough hours, including the 14-hour window, to wait and unload', correct: true, why: 'A work-in can mean hours of waiting. If the window runs out, the driver can\'t move the empty truck afterwards.' },
          { text: 'That the receiver will give a firm time', correct: false, why: 'A work-in has no firm time by definition.' },
          { text: 'That the driver is willing to skip the break', correct: false, why: 'No option may rely on skipping a required break.' }
        ] } },
        { exercise: { type: 'order', prompt: 'A late load threatens a customer\'s production line. Put your steps in order.', items: [
          'Ask what the customer actually needs, and by when',
          'Check the driver\'s legal hours for each option',
          'Price the options and get written approval for extra cost',
          'Run the chosen recovery and confirm it in writing to all sides',
          'Record the cause and times for billing and the scorecard'
        ] } },
        { exercise: { type: 'multi', prompt: 'The shipper loaded 3 hours late, so the truck missed delivery. What do you record? Select all that apply.', options: [
          { text: 'Arrival, in-door and out times at the shipper', correct: true, why: 'They show where the delay came from.' },
          { text: 'The source of each time: driver call, BOL, or tracking', correct: true, why: 'A source makes the record believable.' },
          { text: 'The customer\'s approval of any extra cost', correct: true, why: 'Approval in writing prevents billing arguments.' },
          { text: 'Your opinion of the shipper\'s staff', correct: false, why: 'Opinions don\'t support a charge and may be read by the customer.' },
          { text: 'A note blaming the carrier, to be safe', correct: false, why: 'Recording the wrong cause sends the cost to the wrong party.' }
        ] } }
      ] },
      check: [
        { t: 'mc', q: 'The driver is out of hours 200 miles from a plant that will stop without one pallet. What is the best recovery?', o: ['Ask the driver to finish the run anyway', 'Expedite the one pallet, with approval', 'Reschedule for next week', 'Cancel the load and rebook'], a: 1, e: 'Move what the customer needs now, legally, and let the main load follow after the driver\'s break.' },
        { t: 'mc', q: 'Why record the cause of a delay while it happens?', o: ['Delay costs and scores follow the cause', 'The ELD needs it to close the trip', 'Drivers are paid by the cause code', 'It removes the need for a POD'], a: 0, e: 'Detention, layover, late fees and the carrier scorecard depend on who caused the delay.' },
        { t: 'tf', q: 'You may spend money on an expedite and ask the customer to approve it afterwards.', a: false, e: 'Get approval for extra cost before you spend it, in writing.' },
        { t: 'scenario', q: 'A carrier calls: "Our driver started 4 hours late. We can put a team on it from Memphis." What does this tell you?', o: ['The carrier owns the miss and brings a plan', 'The carrier is trying to raise the rate', 'You should cancel the carrier at once', 'The customer must pay for the team'], a: 0, e: 'Owning the miss with a recovery plan is what you want from a carrier. Check the cost and who pays, then decide.' }
      ],
      takeaways: ['Recovery options: reschedule, work-in, team or relay, repower, expedite part.', 'Check need, legal hours and cost before you choose.', 'Record cause, times and source so the right party pays.'],
      tips: ['Ask "what do you actually need, and by when?" before offering anything.', 'Keep a short list of carriers who can do expedites and repowers on short notice.'],
      mistakes: ['Promising a work-in without checking the driver\'s 14-hour window.', 'Spending on an expedite before the customer approves it.']
    },
    {
      id: 'l3', title: 'Breakdowns and Accidents in Transit', minutes: 16,
      objectives: ['Support a breakdown or accident without taking over the carrier\'s job', 'Collect the facts the customer and a claim will need', 'Plan the freight\'s recovery: repair, repower or transfer'],
      body: [
        `When a truck breaks down or is in an accident, the carrier leads: it handles the driver, the repair, the police and its insurer. The tracking desk's job is to keep the **freight and the customer** looked after, without getting in the carrier's way.`,
        { h: 'Accident: the first call' },
        { ol: [
          '**Is everyone safe?** If there are injuries and help isn\'t there yet, emergency services come before anything else.',
          '**Where exactly is the truck?** Road, direction, mile marker or exit.',
          '**What happened to the freight?** Intact, damaged, spilled, or unknown.',
          '**Is there hazmat on board?** If so, the carrier follows the emergency response information on the shipping papers; you make sure the customer\'s emergency contact is reached.',
          '**What is the carrier\'s plan, and when is the next update?**'
        ] },
        { callout: { kind: 'warning', title: 'What you never do', text: 'Don\'t ask the driver who was at fault, don\'t guess about fault in writing, and don\'t post or forward photos of the scene beyond the people handling the claim. Statements about fault belong to the carrier, its insurer and the police.' } },
        { h: 'Breakdown: estimate the delay' },
        `For a breakdown, ask the carrier for an **ETR** (estimated time of repair) and whether the repair is roadside or at a shop. Then rebuild the ETA: repair time plus the remaining drive, inside the driver's hours. Waiting for a repair still counts toward the 14-hour window if the driver is on duty.`,
        { h: 'Recovery choices for the freight' },
        { table: { head: ['Choice', 'When', 'Watch for'], rows: [
          ['Wait for repair', 'Short, confident ETR and no time-critical freight', 'ETRs often grow; set a time to switch plans'],
          ['[[Repower|Repower]]', 'The trailer is fine but the tractor or driver can\'t go on', 'New driver details, new tracking, seal checked and recorded at the handoff'],
          ['Transfer the freight', 'The trailer is damaged or the reefer has failed', 'Count, seal and photograph at the transfer; temperature records for reefer loads'],
          ['Return or salvage', 'Freight damaged in an accident', 'Customer decides; nothing is thrown away without their written instruction']
        ] } },
        { h: 'What the customer hears' },
        `Tell the customer quickly and plainly: what happened, whether anyone was hurt (without names or medical details), the state of the freight, the plan and the next update. Keep fault out of it.`,
        { msg: { kind: 'note', title: 'Update · load 89520', text: 'The truck carrying your load was involved in a traffic accident on I-40 eastbound near Jackson TN at 14:10 CT. The driver is not seriously hurt. The trailer is upright; the carrier is checking the freight now. Next update by 15:30 CT with the freight condition and the recovery plan.' } },
        { callout: { kind: 'info', title: 'On the carrier side', text: 'Your safety team handles the accident: drug and alcohol testing where required, the accident register for recordable accidents and your insurer. Give the broker facts and a plan, not fault. If you need a repower, send the new driver and truck details and make sure the broker\'s tracking follows the new truck.' } }
      ],
      example: { title: 'The ETR that kept growing', text: 'Load 89611 broke down at 09:00 with an air leak; the roadside service promised a 2-hour repair. Pat set a decision time: if the truck wasn\'t moving by 12:00, the carrier would repower. At 11:45 the mechanic needed a part from 80 miles away. The carrier sent another tractor, which hooked the trailer at 13:10. The driver photographed the intact seal at the handoff and the new truck\'s tracking was set up before it moved. The load delivered 5 hours late instead of next day, and the customer knew the plan at every step.' },
      practical: { title: 'Work the incident', blocks: [
        { exercise: { type: 'order', prompt: 'The carrier calls: their truck on your load was in an accident. Put your questions in order.', items: [
          'Is everyone safe, and is help on the way if needed?',
          'Where exactly is the truck?',
          'What is the state of the freight?',
          'Is there hazmat on board?',
          'What is the carrier\'s plan and when is the next update?'
        ] } },
        { exercise: { type: 'choose', prompt: 'The roadside mechanic gives a 2-hour ETR. The freight isn\'t time critical. What is your best move?', options: [
          { text: 'Repower now to be safe', correct: false, why: 'A repower costs time and money; a short, confident ETR on non-urgent freight doesn\'t need one yet.' },
          { text: 'Accept the ETR, update the customer and set a time to switch plans if it slips', correct: true, why: 'A decision time stops a 2-hour repair quietly becoming 8.' },
          { text: 'Ask the driver to fix it themselves to save time', correct: false, why: 'Repairs belong to the carrier\'s mechanics, not to a rushed driver at the roadside.' },
          { text: 'Tell the customer the load will be a day late, to be safe', correct: false, why: 'Padding the delay is as inaccurate as hiding it.' }
        ] } },
        { exercise: { type: 'classify', prompt: 'Where does this belong?', categories: ['Customer update', 'Carrier\'s job', 'Claims file only'], items: [
          { text: 'State of the freight and the recovery plan', answer: 'Customer update', why: 'The customer needs it to plan around the delay.' },
          { text: 'Drug and alcohol testing after the accident', answer: 'Carrier\'s job', why: 'Testing rules apply to the carrier and its driver.' },
          { text: 'Photos of the damaged freight and the trailer', answer: 'Claims file only', why: 'Photos support a claim; they are not for wide sharing.' },
          { text: 'Dealing with the police at the scene', answer: 'Carrier\'s job', why: 'The driver and carrier handle the police report.' },
          { text: 'New ETA after the repower', answer: 'Customer update', why: 'It is the number they will plan around.' },
          { text: 'The driver\'s description of how the accident happened', answer: 'Claims file only', why: 'Fault discussions belong to the insurers, not the customer email.' }
        ] } },
        { exercise: { type: 'multi', prompt: 'A reefer load is transferred to another trailer after its unit failed. What must be recorded at the transfer? Select all that apply.', options: [
          { text: 'Piece count before and after', correct: true, why: 'A transfer is a common point for shortages.' },
          { text: 'Seal numbers: the broken original and the new one', correct: true, why: 'They show the chain of custody.' },
          { text: 'Temperature readings and the unit\'s download if available', correct: true, why: 'They show what the freight experienced.' },
          { text: 'Photos of the freight condition', correct: true, why: 'They protect everyone if damage is found later.' },
          { text: 'The second driver\'s personal phone contacts', correct: false, why: 'Personal details aren\'t part of the custody record.' },
          { text: 'Who is to blame for the unit failing', correct: false, why: 'Fault is for the carrier and insurers to work out later.' }
        ] } }
      ] },
      check: [
        { t: 'mc', q: 'After an accident, who leads on the driver, the police and insurance?', o: ['The broker\'s tracking desk', 'The carrier', 'The shipper', 'The receiver'], a: 1, e: 'The carrier leads. The tracking desk looks after the freight and the customer.' },
        { t: 'tf', q: 'It is helpful to tell the customer who was at fault as soon as the driver says.', a: false, e: 'Fault is for the carrier, its insurer and the police. Keep the customer update to facts and the plan.' },
        { t: 'mc', q: 'Why set a decision time when accepting an ETR?', o: ['So a growing repair triggers a switch to plan B', 'Because the law requires one', 'So the driver gets paid for waiting', 'To close the load sooner'], a: 0, e: 'ETRs grow. A decision time turns "still waiting" into a repower or transfer before the delay gets worse.' },
        { t: 'scenario', q: 'A repowered load is moving. What must happen to tracking?', o: ['It should follow the new truck and driver', 'It can stay on the broken-down truck', 'It can stop until delivery', 'It moves to the shipper\'s phone'], a: 0, e: 'Set up tracking for the new truck before it moves, and record the seal at the handoff.' }
      ],
      takeaways: ['The carrier leads incidents; the tracking desk looks after freight and customer.', 'Ask: safe? where? freight? hazmat? plan and next update?', 'Set a decision time on every ETR; record count, seals and temperatures at any handoff.'],
      tips: ['Keep fault out of every written update.', 'Agree the next update time on every incident call.'],
      mistakes: ['Asking the driver at the scene who caused the accident.', 'Letting a "2-hour" repair run all day without switching plans.']
    }
  ]
};
const TTADV_M2 = {
  id: 'm2', title: 'Risk on the Tracking Desk', summary: 'Dark trucks and the escalation ladder, fraud signals, and cargo theft risk in transit.',
  lessons: [
    {
      id: 'l1', title: 'Dark Trucks and the Escalation Ladder', minutes: 15,
      objectives: ['Tell a quiet tracker from a truck that is really missing', 'Climb a time-based escalation ladder without skipping or stalling', 'Know when a dark load becomes a security matter'],
      body: [
        `A **dark truck** is one you can't see and can't reach. Most dark trucks are dull: a dead phone, a closed app, a driver asleep on a 10-hour break. A few are not. The skill is moving fast enough to catch the rare real problem without panicking over every quiet phone.`,
        { h: 'First, compare with the plan' },
        `Before you escalate, ask: **should the truck be moving now?** A quiet tracker at 02:00 at a truck stop, where the driver said they would take their break, fits the plan. A quiet tracker at 14:00 on a load that should be rolling, two hours after pickup of high-value freight, does not.`,
        { h: 'A time-based ladder' },
        { table: { head: ['Time dark (while it should be moving)', 'Step', 'Who'], rows: [
          ['30–60 min', 'Call and message the driver; check the last ping\'s place and time', 'Tracking agent'],
          ['60–90 min', 'Call the carrier\'s dispatcher; ask for their own ELD position', 'Tracking agent'],
          ['90–120 min', 'Tell your lead; try every contact on file, including the carrier\'s after-hours line', 'Tracking agent and lead'],
          ['2–4 hours, no contact', 'Security review: check the carrier, the pickup and the paperwork; tell the customer', 'Lead and security'],
          ['Still dark, or any sign of theft', 'Law enforcement report through the company\'s security process', 'Security']
        ] } },
        `The times are an example ladder; your company sets its own and may shorten it for high-value or high-risk freight. What matters is that each step has a **time** and an **owner**, so nobody waits for someone else to act.`,
        { h: 'Signs it\'s more than a dead phone' },
        { ul: [
          'The carrier\'s dispatcher can\'t reach the driver either, or the carrier itself goes silent',
          'The last ping was off the route, or the truck moved away from the shipper\'s area in an unexpected direction',
          'The seal number, driver name or truck number at pickup didn\'t match what the carrier gave you',
          'The load is high-value or theft-prone (electronics, alcohol, food and beverage, pharmaceuticals) and the stop is in the first stretch after pickup',
          'Someone other than the carrier calls with a story about why the truck is late'
        ] },
        { callout: { kind: 'warning', title: 'Don\'t tip off the wrong people', text: 'If you suspect theft, don\'t tell the "driver" or an unknown caller what you suspect. Follow your security process, and let security decide when to contact the carrier\'s owner and the police.' } },
        { callout: { kind: 'info', title: 'On the carrier side', text: 'A dark truck of your own is first a safety question: is the driver all right? Your ELD and telematics may still show the truck even when the driver\'s phone is off. Use the same ladder with your own times, and include your safety team early if the driver can\'t be reached.' } }
      ],
      example: { title: 'Two dark trucks, one afternoon', text: 'At 15:00 two loads went quiet. Load 89701 had pinged last at a truck stop at 13:40; the driver had said they\'d take a 10-hour break there, so Pat noted it and set a check for 23:45. Load 89715, televisions picked up at 12:30, had pinged last at 13:10 heading away from its route, and neither the driver nor the carrier\'s dispatcher answered. Pat moved straight to the lead at 14:20, and security opened a review at 14:40. The carrier\'s owner, reached on a number from the carrier\'s official records rather than the rate confirmation, said they had never taken that load: someone had used their name. Security reported it to police with the trailer and seal numbers within the hour.' },
      practical: { title: 'Climb the ladder', blocks: [
        { exercise: { type: 'classify', prompt: 'Is this dark truck likely fine, worth working the ladder, or an escalation now?', categories: ['Fits the plan', 'Work the ladder', 'Escalate now'], items: [
          { text: 'Quiet since 22:10 at the truck stop where the driver said they would take a 10-hour break', answer: 'Fits the plan', why: 'A planned rest explains the silence; set a check for when driving should restart.' },
          { text: 'Quiet for 50 minutes on a routine load that should be moving; carrier not yet called', answer: 'Work the ladder', why: 'Call the driver, then the carrier, on the time steps.' },
          { text: 'High-value load quiet 40 minutes after pickup, last ping off route, carrier not answering', answer: 'Escalate now', why: 'Several theft signs together skip the slow steps.' },
          { text: 'Driver app quiet, but the carrier\'s ELD shows the truck moving on route', answer: 'Fits the plan', why: 'Another source confirms the truck; fix the app at the next safe contact.' },
          { text: 'Quiet 70 minutes, the driver doesn\'t answer, the carrier is checking', answer: 'Work the ladder', why: 'You are on the ladder; keep to its next time.' },
          { text: 'Someone who isn\'t the carrier calls to explain the truck is "delayed at a relative\'s place"', answer: 'Escalate now', why: 'Unknown callers with stories are a classic theft sign.' }
        ] } },
        { exercise: { type: 'order', prompt: 'A routine load should be moving and has gone dark. Put the ladder in order.', items: [
          'Call and message the driver; check the last ping',
          'Call the carrier\'s dispatcher and ask for their ELD position',
          'Tell your lead and try every contact on file',
          'Open a security review and tell the customer',
          'Report to law enforcement through the security process'
        ] } },
        { exercise: { type: 'choose', prompt: 'You suspect a dark load has been stolen. A man calls saying he is the driver\'s cousin and the truck will be "a day late". What do you do?', options: [
          { text: 'Thank him and tell him you suspect theft', correct: false, why: 'Telling a possible thief what you suspect gives them time.' },
          { text: 'Note his number and words, say little, and pass everything to security now', correct: true, why: 'Unknown callers are evidence. Security decides who is contacted and when.' },
          { text: 'Ask him for the truck\'s location and go along with it', correct: false, why: 'Acting on information from an unverified caller can mislead the response.' },
          { text: 'Call the number on the rate confirmation to check his story', correct: false, why: 'In a fraud, the paperwork contacts may belong to the thieves. Use official records.' }
        ] } },
        { exercise: { type: 'multi', prompt: 'Which signs suggest a dark truck is more than a dead phone? Select all that apply.', options: [
          { text: 'The carrier can\'t reach the driver either', correct: true, why: 'When the carrier is also blind, the simple explanations get weaker.' },
          { text: 'The last ping was off route, moving away from the plan', correct: true, why: 'Unexpected direction is a key theft sign.' },
          { text: 'The driver name at pickup didn\'t match the carrier\'s details', correct: true, why: 'Mismatches at pickup point to identity fraud.' },
          { text: 'The truck is at its planned rest stop at 02:00', correct: false, why: 'That matches the plan.' },
          { text: 'The driver app is quiet but the ELD shows the truck on route', correct: false, why: 'A second source confirms the truck is fine.' }
        ] } }
      ] },
      check: [
        { t: 'mc', q: 'What is the first question when a tracker goes quiet?', o: ['Should the truck be moving now?', 'Which police force covers the area?', 'Which carrier can replace this one?', 'How much is the load worth?'], a: 0, e: 'Compare with the plan first. A planned rest explains most quiet trackers.' },
        { t: 'mc', q: 'Why does each ladder step need a time and an owner?', o: ['So nobody waits for someone else to act', 'So the driver can be fined', 'Because ELDs require it', 'So the customer pays for the delay'], a: 0, e: 'Time and owner turn "someone should check" into action.' },
        { t: 'tf', q: 'When theft is suspected, call the phone number on the rate confirmation to verify the carrier.', a: false, e: 'Fraudsters control the contacts on fake paperwork. Use official records for the carrier.' },
        { t: 'scenario', q: 'The driver app is dark, but the carrier\'s ELD shows the truck moving on route. What do you do?', o: ['Note it and fix the app at the next safe contact', 'Report the truck stolen', 'Cancel the load', 'Tell the customer tracking is lost'], a: 0, e: 'A second source confirms the truck. Fix the app, no alarm needed.' }
      ],
      takeaways: ['Compare a quiet tracker with the plan before escalating.', 'Climb a ladder with times and owners: driver, carrier, lead, security, police.', 'Several theft signs together skip the slow steps.'],
      tips: ['Shorten the ladder for high-value and theft-prone freight.', 'Keep the carrier\'s official contacts in the file before you need them.'],
      mistakes: ['Waiting hours "to give the driver a chance" on a high-value load.', 'Telling an unknown caller what you suspect.']
    },
    {
      id: 'l2', title: 'Fraud Signals on the Tracking Desk', minutes: 16,
      objectives: ['Recognise signs of double brokering and identity fraud during a load', 'Verify the driver, truck and carrier at pickup', 'Stop a release and escalate when details don\'t match'],
      body: [
        `Carrier vetting happens before booking, usually by the carrier team. But many frauds only show once the load is moving, and the tracking desk sees them first: the wrong name on a truck door, a driver who doesn't know who they work for, a carrier who refuses tracking.`,
        { h: 'Two common frauds' },
        { accordion: [
          { title: 'Double brokering', text: 'The carrier you booked gives the load to another carrier without permission, often under a stolen identity. Signs: the truck or driver at pickup belongs to a different company; the driver has never heard of the carrier on the rate confirmation; the "carrier" refuses tracking or sends a tracking link for a different truck; the BOL comes back with a different company\'s name. The real risk: unpaid carriers, freight held hostage, and no insurance that covers the real hauler.' },
          { title: 'Fictitious pickup', text: 'Thieves pose as a legitimate carrier, often by taking over its email or using look-alike domains, and simply drive away with the freight. Signs: a last-minute change of truck or driver, an email domain that doesn\'t quite match, a request to pick up early, pressure to skip checks, or a driver who arrives without the details the real carrier was given.' }
        ] },
        { h: 'Verify at pickup' },
        `Send the shipper what the real carrier gave you, and ask the shipper to compare before releasing the freight:`,
        { table: { head: ['Check', 'Compare'], rows: [
          ['Carrier name and USDOT/MC number', 'On the truck door and the driver\'s paperwork, against the rate confirmation'],
          ['Driver name', 'Against the driver\'s ID and what the carrier told you'],
          ['Truck and trailer numbers', 'Against what the carrier gave you at dispatch'],
          ['Pickup number', 'The driver should have it from the carrier, not ask the shipper for it'],
          ['Tracking', 'The link accepted by this driver\'s phone, or the feed shows this truck at the shipper']
        ] } },
        { h: 'When details don\'t match' },
        { ol: [
          'Ask the shipper to **hold** the freight; don\'t let it load or leave',
          'Call the carrier on a number from **official records** (the FMCSA registration or a number you have verified before), not the number on the email',
          'Tell your lead and security',
          'Tell the customer the pickup is on hold pending verification',
          'Release only when security clears it, and record what was checked'
        ] },
        { callout: { kind: 'warning', title: 'Changes by email are a red flag', text: 'A late email that changes the driver, the truck or the payment details is a common fraud step. Confirm every such change by phone, on a number you already trusted before the change.' } },
        { callout: { kind: 'info', title: 'On the carrier side', text: 'Your identity is what fraudsters steal. Protect your email accounts, tell brokers how to verify you (a known phone number, a portal), and never hand a broker\'s load to another carrier without written permission: that is double brokering, even when it is meant well.' } }
      ],
      example: { title: 'The driver who didn\'t know the carrier', text: 'Load 89820 was booked with "Granite Ridge Freight". At pickup the shipper\'s clerk read Pat the truck door: "Coyote Run Trucking". The driver said they had been "sent by a dispatcher" and had never heard of Granite Ridge. Pat asked the shipper to hold the load and called Granite Ridge on the number in its FMCSA registration. The owner said they had booked the load and then "given it to a friend" without telling anyone. Security cancelled the booking, the shipper released nothing, and the load went to a vetted carrier two hours later. Pat\'s notes listed exactly what was checked and when.' },
      practical: { title: 'Spot the fraud', blocks: [
        { exercise: { type: 'classify', prompt: 'What does this sign point to?', categories: ['Double brokering', 'Fictitious pickup', 'Normal change, verify it'], items: [
          { text: 'The truck door shows a different carrier than the rate confirmation', answer: 'Double brokering', why: 'Someone other than the booked carrier is hauling.' },
          { text: 'An email from a look-alike domain changes the driver an hour before pickup', answer: 'Fictitious pickup', why: 'A late change from a look-alike address is a classic takeover step.' },
          { text: 'The carrier phones from its known number to say the driver changed because of illness', answer: 'Normal change, verify it', why: 'It came from a trusted contact; still record the new details and pass them to the shipper.' },
          { text: 'The driver has never heard of the carrier on the rate confirmation', answer: 'Double brokering', why: 'The driver works for someone else.' },
          { text: 'A driver arrives early without a pickup number and asks the shipper for it', answer: 'Fictitious pickup', why: 'A real carrier\'s driver comes with the pickup details.' },
          { text: 'The carrier sends a new trailer number through the portal it always uses', answer: 'Normal change, verify it', why: 'A known channel; confirm and update the shipper.' }
        ] } },
        { exercise: { type: 'order', prompt: 'Details at pickup don\'t match. Put the steps in order.', items: [
          'Ask the shipper to hold the freight',
          'Call the carrier on a number from official records',
          'Tell your lead and security',
          'Tell the customer the pickup is on hold',
          'Release only when security clears it, and record the checks'
        ] } },
        { exercise: { type: 'choose', prompt: 'An email 30 minutes before pickup says: "Driver changed, new truck 7741, please update shipper." The sender\'s domain is granite-ridgefreight.com; the carrier always used graniteridgefreight.com. What do you do?', options: [
          { text: 'Update the shipper: carriers change drivers all the time', correct: false, why: 'The domain doesn\'t match. Acting on it could hand the freight to a thief.' },
          { text: 'Call the carrier on its known number before changing anything, and tell security', correct: true, why: 'Changes are confirmed through a channel you already trusted. The look-alike domain is a red flag.' },
          { text: 'Reply to the email asking them to confirm', correct: false, why: 'The sender controls the reply; it proves nothing.' },
          { text: 'Ask the shipper to load whichever truck arrives first', correct: false, why: 'That removes the last check before the freight leaves.' }
        ] } },
        { exercise: { type: 'multi', prompt: 'What do you send the shipper so it can verify the pickup? Select all that apply.', options: [
          { text: 'Carrier name and USDOT or MC number', correct: true, why: 'The shipper can compare them with the truck door and paperwork.' },
          { text: 'Driver name', correct: true, why: 'The shipper can check it against the driver\'s ID.' },
          { text: 'Truck and trailer numbers', correct: true, why: 'They should match what arrives.' },
          { text: 'The rate you pay the carrier', correct: false, why: 'Rates aren\'t needed to verify a pickup and are private.' },
          { text: 'The driver\'s home address', correct: false, why: 'Not needed and private.' }
        ] } }
      ] },
      check: [
        { t: 'mc', q: 'Which sign most points to double brokering?', o: ['A different carrier name on the truck door', 'A driver arriving 10 minutes early', 'A trailer number changed through the usual portal', 'A shipper running behind on loading'], a: 0, e: 'Another company\'s truck means someone other than the booked carrier is hauling.' },
        { t: 'tf', q: 'A change of driver sent by email should be confirmed by phone on a number you trusted before the change.', a: true, e: 'Email takeovers and look-alike domains are common fraud steps.' },
        { t: 'mc', q: 'Details don\'t match at pickup. What is your first step?', o: ['Ask the shipper to hold the freight', 'Cancel the carrier in the TMS', 'Email the carrier for an explanation', 'Let it load and check later'], a: 0, e: 'Holding the freight keeps every option open while you verify.' },
        { t: 'scenario', q: 'A carrier\'s owner says they "gave the load to a friend" without telling you. What is this?', o: ['Double brokering, which needs security\'s review', 'A normal subcontract, so nothing changes', 'Fine if the friend has insurance', 'A billing question only'], a: 0, e: 'Handing a broker\'s load to another carrier without permission is double brokering.' }
      ],
      takeaways: ['Double brokering and fictitious pickups often show during the load, not at booking.', 'Have the shipper verify carrier, driver, truck, trailer and pickup number before release.', 'Mismatch: hold, verify on official contacts, escalate, release only when cleared.'],
      tips: ['Store each carrier\'s verified phone number in the load file at booking.', 'Treat urgency and last-minute changes as reasons to slow down.'],
      mistakes: ['Replying to a suspicious email to "check" it.', 'Letting the shipper release freight while you verify.']
    },
    {
      id: 'l3', title: 'Cargo Theft Risk in Transit', minutes: 15,
      objectives: ['Recognise when and where loads are most at risk of theft', 'Plan tracking and stops for high-risk loads with the carrier', 'Respond to a theft report with the facts police and insurers need'],
      body: [
        `Cargo theft is not random. It clusters around certain freight, places and times, and much of it happens while trucks are parked. The tracking desk can't guard a truck, but it can plan with the carrier and notice early.`,
        { h: 'When and where risk is highest' },
        { ul: [
          '**The [[Red zone|red zone]]**: the first stretch after pickup, often given as about 200 miles. Thieves follow trucks from the shipper to the first stop',
          '**Weekends and holidays**: loaded trailers sit longer, and fewer people are watching',
          '**Unsecured parking**: truck stops, roadsides and empty lots, especially at night',
          '**Theft-prone freight**: electronics, food and beverage, alcohol, pharmaceuticals, household goods'
        ] },
        { h: 'Plan high-risk loads with the carrier' },
        { table: { head: ['Plan point', 'Why'], rows: [
          ['Driver arrives with full hours and fuel', 'No need to stop in the red zone'],
          ['Planned stops in secure, lit, busy locations', 'Unattended trailers in empty lots are easy targets'],
          ['Tracking checked before pickup, shorter escalation ladder', 'You notice a stop or deviation fast'],
          ['High-security seal and lock if the customer requires them', 'Slows opportunistic theft'],
          ['Trailer not dropped loaded over a weekend without approval', 'Longest exposure of all']
        ] } },
        { callout: { kind: 'tip', title: 'Use your company\'s rule', text: 'Security programs set their own red-zone distance, stop rules and approved parking. Learn your company\'s and pass them to the carrier with the load details.' } },
        { h: 'When a theft is reported' },
        { ol: [
          'Make sure the driver is safe; theft is never worth a confrontation',
          'The driver or carrier reports to local police right away',
          'Gather the facts: truck, trailer and seal numbers, VINs or plates if the carrier has them, last known location and time, freight description and value',
          'Tell your lead, security and the customer',
          'Keep tracking data: last pings, geofence events and calls are evidence',
          'Follow security\'s lead on any public or industry theft alert'
        ] },
        { callout: { kind: 'info', title: 'On the carrier side', text: 'Your drivers decide where they actually park, so your stop and parking rules do the heavy lifting. Brief drivers on red-zone and weekend rules, give them approved parking, and report thefts to police and your insurer at once with the trailer and seal numbers.' } }
      ],
      example: { title: 'The Friday-night plan', text: 'Load 89930, laptops worth about $400,000, was due to pick up Friday at 16:00 for Monday delivery. Pat raised it with security and the carrier: the driver would arrive with full hours and fuel, run 300 miles before the first stop, and park overnight in a secured lot security had approved. The ladder for this load was shortened to 30 minutes. At 21:40 the tracker stopped at an unplanned spot 60 miles from the shipper; the driver answered at once: a closed road, waiting for police to reopen it. Pat logged it, checked again at 22:10, and the truck was moving. The plan meant both the stop and the answer took minutes, not hours.' },
      practical: { title: 'Plan the risky load', blocks: [
        { exercise: { type: 'classify', prompt: 'How risky is this situation?', categories: ['High risk', 'Moderate risk', 'Lower risk'], items: [
          { text: 'A loaded trailer of televisions dropped in an open lot from Friday night to Monday', answer: 'High risk', why: 'Theft-prone freight, unattended, over a weekend: the worst combination.' },
          { text: 'A driver plans a meal stop 40 miles after picking up pharmaceuticals', answer: 'High risk', why: 'A stop in the red zone with theft-prone freight.' },
          { text: 'A load of building sand in a staffed customer yard', answer: 'Lower risk', why: 'Low-value freight in a secured, staffed place.' },
          { text: 'Beverages parked overnight at a busy, lit truck stop after 400 miles', answer: 'Moderate risk', why: 'Theft-prone freight, but out of the red zone and in a busy place.' },
          { text: 'Paper goods moving on a weekday, tracking live, first stop 300 miles out', answer: 'Lower risk', why: 'Less targeted freight, a planned first stop and live tracking.' },
          { text: 'Electronics in a secured lot on a weekday with tracking live', answer: 'Moderate risk', why: 'Targeted freight, but parked where security approved.' }
        ] } },
        { exercise: { type: 'choose', prompt: 'The carrier says the driver will pick up a high-value load with 3 hours of driving left. What do you do?', options: [
          { text: 'Accept it: 3 hours is about 150 miles', correct: false, why: 'The driver will have to stop inside or near the red zone with valuable freight.' },
          { text: 'Ask for a driver with full hours, or plan the first stop at a secure location security approves', correct: true, why: 'Avoid a forced stop early in the trip, or make sure it is a safe one.' },
          { text: 'Ask the driver to skip their break to get further', correct: false, why: 'Never ask a driver to break the hours rules, even for security.' },
          { text: 'Tell the customer theft risk is not your concern', correct: false, why: 'Planning with the carrier is part of the tracking desk\'s job.' }
        ] } },
        { exercise: { type: 'order', prompt: 'A driver reports the trailer was stolen from a truck stop. Put the response in order.', items: [
          'Make sure the driver is safe',
          'Driver or carrier reports to local police',
          'Gather truck, trailer, seal, location, time and freight details',
          'Tell your lead, security and the customer',
          'Keep the tracking data and calls as evidence'
        ] } },
        { exercise: { type: 'multi', prompt: 'What do police and insurers usually need after a theft? Select all that apply.', options: [
          { text: 'Trailer and seal numbers', correct: true, why: 'They identify the equipment and show whether the load was opened.' },
          { text: 'Last known location and time', correct: true, why: 'They tell investigators where to start.' },
          { text: 'Freight description and value', correct: true, why: 'Recovery and insurance depend on knowing what was taken.' },
          { text: 'Your opinion on whether the driver was involved', correct: false, why: 'Speculation can mislead an investigation and is unfair to the driver.' },
          { text: 'The broker\'s margin on the load', correct: false, why: 'Not relevant to recovery or the claim.' }
        ] } }
      ] },
      check: [
        { t: 'mc', q: 'What is the "red zone" in cargo security?', o: ['The first stretch after pickup', 'The last mile before delivery', 'Any state with high fuel prices', 'A receiver\'s restricted dock'], a: 0, e: 'Thieves often follow trucks from the shipper to the first stop, so the first stretch is the riskiest.' },
        { t: 'mc', q: 'Which plan best protects a weekend high-value load?', o: ['No loaded drop in an open lot without approval', 'A cheaper carrier to save on the load', 'A longer escalation ladder', 'Turning tracking off for privacy'], a: 0, e: 'Unattended loaded trailers over a weekend are the most exposed; avoid them or secure them.' },
        { t: 'tf', q: 'After a theft, tracking pings and call notes should be kept as evidence.', a: true, e: 'Pings, geofence events and calls help police and insurers reconstruct what happened.' },
        { t: 'scenario', q: 'A driver sees someone breaking into their trailer at a truck stop. What should they do?', o: ['Stay safe and call the police', 'Confront the thief', 'Chase the thief in the truck', 'Wait until morning to report it'], a: 0, e: 'No freight is worth a driver\'s safety. Call the police and report.' }
      ],
      takeaways: ['Risk peaks in the red zone, on weekends, in unsecured parking and with theft-prone freight.', 'Plan high-risk loads with the carrier: full hours, safe stops, shorter ladder.', 'After a theft: driver safe, police, facts, escalate, keep the evidence.'],
      tips: ['Flag high-value loads at booking so the plan starts before pickup.', 'Keep a list of security-approved parking along your common lanes.'],
      mistakes: ['Accepting a driver with too few hours for a high-value pickup.', 'Speculating about the driver in theft reports.']
    }
  ]
};
const TTADV_M3 = {
  id: 'm3', title: 'Running the Desk', summary: 'Tracking KPIs, claims after delivery, and working a big board by exception.',
  lessons: [
    {
      id: 'l1', title: 'Tracking KPIs and Carrier Scorecards', minutes: 15,
      objectives: ['Calculate the common tracking-desk KPIs correctly', 'Read a carrier scorecard and spot what the numbers hide', 'Use KPIs to improve service without punishing honesty'],
      body: [
        `Customers judge a broker by a few numbers, and brokers judge carriers the same way. If you can calculate them, you can see where the desk is slipping before a customer tells you.`,
        { h: 'The common KPIs' },
        { table: { head: ['KPI', 'Formula', 'Watch for'], rows: [
          ['On-time pickup', 'Pickups inside the appointment or window ÷ all pickups', 'Define "on time" once: inside the window, or within a grace period'],
          ['On-time delivery', 'Deliveries on time ÷ all deliveries', 'Count rescheduled loads against the new time only if the customer agreed it in advance'],
          ['Tracking compliance', 'Loads tracked from pickup to delivery ÷ all loads', 'A load tracked for half the trip is not compliant'],
          ['Update timeliness', 'Promised updates sent on time ÷ promised updates', 'Measures the desk, not the carrier'],
          ['POD turnaround', 'PODs received within 24 hours of delivery ÷ deliveries', 'Slow PODs slow cash for everyone'],
          ['Exception rate', 'Loads with an exception ÷ all loads', 'Higher can mean better reporting, not worse service']
        ] } },
        { h: 'Worked example' },
        `Last week the desk ran 200 loads. 184 delivered on time, 170 were tracked from pickup to delivery, and 188 PODs came in within 24 hours.`,
        { ul: ['On-time delivery: 184 ÷ 200 = **92%**', 'Tracking compliance: 170 ÷ 200 = **85%**', 'POD within 24 hours: 188 ÷ 200 = **94%**'] },
        `Tracking compliance is the weak spot. Before blaming carriers, look at the 30 untracked loads: were they the same few carriers, the same lane with poor signal, or loads where the desk never sent the link?`,
        { h: 'Carrier scorecards' },
        `Many brokers score carriers on on-time performance, tracking, updates and paperwork, and use the score to decide who gets loads. Read scorecards with care:`,
        { ul: [
          'Small numbers mislead: 1 late load out of 3 is 67% on time',
          'A carrier blamed for a late delivery may have been held three hours at the shipper; check the cause',
          'A carrier that reports every problem early may show more exceptions than one that hides them'
        ] },
        { callout: { kind: 'warning', title: 'Don\'t punish honesty', text: 'If every reported exception costs a carrier points, carriers learn to stop reporting. Score on outcomes and on how early problems were reported, so early bad news is rewarded, not punished.' } },
        { callout: { kind: 'info', title: 'On the carrier side', text: 'Brokers\' scorecards decide your share of their freight. Ask each broker for your scorecard, check the causes behind your late loads, and dispute errors with times and documents. Accepting tracking and sending PODs fast are the cheapest points to win.' } }
      ],
      example: { title: 'The carrier who looked worst', text: 'Red Mesa Transport ranked last on Northbeam\'s exception rate: 14 exceptions in 60 loads. Pat looked closer. Red Mesa reported every issue within 15 minutes, and 9 of the 14 were shipper delays. Another carrier showed 2 exceptions in 60 loads, but 6 of its loads had arrived late with no warning at all. Northbeam changed its scorecard to measure late deliveries and how early problems were reported. Red Mesa moved to the top third; the quiet carrier moved down.' },
      practical: { title: 'Read the numbers', blocks: [
        { exercise: { type: 'extract', prompt: 'Work out the KPIs.', sourceLabel: 'Desk week 18', source: 'Loads delivered: 250\nOn time: 230\nTracked pickup to delivery: 210\nPODs within 24 hours: 240', fields: [
          { label: 'On-time delivery (%)', accept: ['92', '92%'] },
          { label: 'Tracking compliance (%)', accept: ['84', '84%'] },
          { label: 'POD within 24 hours (%)', accept: ['96', '96%'] }
        ] } },
        { exercise: { type: 'classify', prompt: 'What does this number mainly measure?', categories: ['The carrier', 'The tracking desk', 'The shipper or receiver'], items: [
          { text: 'Promised customer updates sent on time', answer: 'The tracking desk', why: 'Updates are the desk\'s own promise.' },
          { text: 'Trucks arriving at pickup inside the window', answer: 'The carrier', why: 'Arrival on time is the carrier\'s part of the job.' },
          { text: 'Hours trucks wait past free time at a dock', answer: 'The shipper or receiver', why: 'Detention measures how fast facilities load and unload.' },
          { text: 'Tracking links sent to carriers before pickup', answer: 'The tracking desk', why: 'Sending the link is the desk\'s step.' },
          { text: 'Tracking links accepted and kept running by drivers', answer: 'The carrier', why: 'Keeping tracking on is the carrier and driver\'s part.' },
          { text: 'Trucks refused because the dock was full', answer: 'The shipper or receiver', why: 'Dock capacity belongs to the facility.' }
        ] } },
        { exercise: { type: 'choose', prompt: 'A carrier\'s scorecard shows 3 late deliveries out of 4 this month. What do you do first?', options: [
          { text: 'Stop giving them loads', correct: false, why: 'Four loads is a tiny sample, and the causes are unknown.' },
          { text: 'Check the cause and times of each late load before judging', correct: true, why: 'Shipper delays or weather may explain them; small samples mislead.' },
          { text: 'Ask them to report fewer exceptions', correct: false, why: 'That teaches hiding problems.' },
          { text: 'Lower their rate to cover the risk', correct: false, why: 'Rate changes don\'t fix service and the facts aren\'t in yet.' }
        ] } },
        { exercise: { type: 'multi', prompt: 'Tracking compliance dropped to 80%. What do you look at? Select all that apply.', options: [
          { text: 'Whether the untracked loads share a few carriers', correct: true, why: 'A few carriers may need help or a talk.' },
          { text: 'Whether the desk sent every link before pickup', correct: true, why: 'The desk\'s own misses count too.' },
          { text: 'Whether a lane has poor mobile coverage', correct: true, why: 'Some gaps are geography, not behaviour.' },
          { text: 'How to change the formula so the number looks better', correct: false, why: 'Changing the definition hides the problem.' },
          { text: 'Which drivers to fine', correct: false, why: 'Fines come before any facts; the cause may be the desk or the lane.' }
        ] } }
      ] },
      check: [
        { t: 'mc', q: '300 loads, 270 tracked from pickup to delivery. What is tracking compliance?', o: ['90%', '27%', '10%', '97%'], a: 0, e: '270 ÷ 300 = 0.9, so 90%.' },
        { t: 'mc', q: 'Why can a high exception rate be a good sign?', o: ['It can mean problems are reported early', 'It means the carrier is cheaper', 'It means more loads were tracked', 'It means fewer PODs were late'], a: 0, e: 'Carriers that report everything show more exceptions than carriers that hide problems.' },
        { t: 'tf', q: 'One late load out of three is enough to judge a carrier\'s on-time performance.', a: false, e: 'Small samples swing wildly. Check causes and wait for more loads.' },
        { t: 'scenario', q: 'A late delivery was caused by a 3-hour shipper delay. How should it count on the carrier\'s scorecard?', o: ['Recorded with the shipper as the cause', 'As the carrier\'s late delivery', 'Deleted from the records', 'As two late loads'], a: 0, e: 'Record the real cause. Blaming the carrier for a shipper delay makes the scorecard unfair and useless.' }
      ],
      takeaways: ['Know the formulas: on-time, tracking compliance, update timeliness, POD turnaround, exception rate.', 'Check causes and sample size before judging a carrier.', 'Score early reporting so honesty is rewarded.'],
      tips: ['Review the bottom 10 loads each week, not only the averages.', 'Write down each KPI\'s definition so the numbers mean the same every month.'],
      mistakes: ['Judging a carrier on three loads.', 'Counting shipper delays against the carrier.']
    },
    {
      id: 'l2', title: 'Claims and Damage After Delivery', minutes: 15,
      objectives: ['Know the basic timelines for freight claims', 'Build a claim file the carrier and insurer can act on', 'Handle concealed damage found after delivery'],
      body: [
        `When freight arrives short or damaged, the customer usually wants two things: the money back and the next load to go right. The tracking desk's records decide how fast the first happens.`,
        { h: 'Who is liable' },
        `For interstate truck freight, the **[[Carmack Amendment|Carmack Amendment]]** (49 U.S.C. 14706) makes the carrier liable for actual loss or damage it causes, with some limits and exceptions. A broker is usually not the carrier, so on a brokered load the broker's role is normally to help the customer file against the carrier, using the broker's records. Contracts can change who handles what, so check yours.`,
        { h: 'Timelines' },
        { table: { head: ['Step', 'Time limit', 'Source'], rows: [
          ['File a written claim', 'Carriers may not set less than 9 months from delivery', '49 U.S.C. 14706(e)'],
          ['Carrier acknowledges the claim', 'Within 30 days of receiving it', '49 CFR 370.5'],
          ['Carrier pays, declines or offers a settlement', 'Within 120 days, or sends a status update every 60 days after that', '49 CFR 370.9'],
          ['Lawsuit after a decline', 'At least 2 years from the written decline', '49 U.S.C. 14706(e)']
        ] } },
        `These are the outer limits. Customers and contracts often set much shorter internal deadlines, and evidence gets weaker every day, so start the file at once.`,
        { h: 'The claim file' },
        { ul: [
          'The BOL and the POD with the exception notes',
          'Photos: freight, trailer, seal, and the damage up close',
          'Piece counts at pickup and delivery, with the seal numbers',
          'Temperature records for reefer loads',
          'Your load notes: times, calls, who said what',
          'The value of the loss: commercial invoices or price lists',
          'For damaged goods kept by the receiver: what happened to them (repaired, salvaged, destroyed), in writing'
        ] },
        { h: 'Concealed damage' },
        `**Concealed damage** is damage found after a clean delivery, inside packaging that looked fine. It is harder to prove because the POD was signed clean. Ask the receiver to report it as soon as it is found, keep the packaging, photograph everything and allow the carrier to inspect. The quicker the report, the stronger the claim.`,
        { callout: { kind: 'warning', title: 'Don\'t throw anything away', text: 'Damaged freight is evidence until the carrier or insurer has inspected it or agreed in writing that it can be disposed of. A receiver who bins damaged goods on day one can sink the claim.' } },
        { callout: { kind: 'info', title: 'On the carrier side', text: 'Claims are filed against you. Acknowledge them within 30 days, ask for the documents you need, and use your own records: the driver\'s photos, seal numbers, BOL notes and reefer downloads. A driver who notes and photographs at the dock is your best defence against unfair claims.' } }
      ],
      example: { title: 'Concealed damage, done right', text: 'Two days after load 90110 delivered with a clean POD, the receiver opened a carton and found cracked glass panels. They called the customer the same afternoon. Pat asked the receiver to keep the cartons and packaging, photograph them and hold everything for inspection, then sent the carrier a written notice with the BOL, the clean POD, the photos and the invoice value. The carrier\'s insurer inspected within a week and settled part of the claim. A month later a similar case at another receiver, where the cartons had been thrown away, was declined.' },
      practical: { title: 'Build the file', blocks: [
        { exercise: { type: 'order', prompt: 'Damage is found at delivery. Put the claim steps in order.', items: [
          'Note the damage on the BOL and POD before signing',
          'Photograph the freight, the trailer and the seal',
          'Tell the customer and agree what happens to the damaged goods',
          'Collect the documents, counts and value',
          'Send a written claim to the carrier with the file'
        ] } },
        { exercise: { type: 'classify', prompt: 'Does this help or hurt the claim?', categories: ['Strengthens the claim', 'Weakens the claim', 'Not relevant to the claim'], items: [
          { text: 'Photos of the crushed cartons taken at the dock', answer: 'Strengthens the claim', why: 'They show the condition at delivery.' },
          { text: 'A clean POD signed despite visible damage', answer: 'Weakens the claim', why: 'It says the freight arrived in good order.' },
          { text: 'The receiver throws the damaged goods away the same day', answer: 'Weakens the claim', why: 'The carrier can\'t inspect, and the loss is harder to prove.' },
          { text: 'Matching seal numbers at pickup and delivery', answer: 'Strengthens the claim', why: 'They help show when and where the damage could have happened.' },
          { text: 'The driver\'s favourite truck stop', answer: 'Not relevant to the claim', why: 'Nothing to do with the loss.' },
          { text: 'The broker\'s marketing brochure', answer: 'Not relevant to the claim', why: 'It says nothing about the freight.' }
        ] } },
        { exercise: { type: 'choose', prompt: 'A customer asks, "How long do we have to file?" The rate confirmation says nothing special. What do you tell them?', options: [
          { text: 'Thirty days, or the claim is lost', correct: false, why: 'Thirty days is the carrier\'s time to acknowledge a claim, not the filing deadline.' },
          { text: 'The carrier can\'t require less than 9 months from delivery, but file now while the evidence is fresh', correct: true, why: 'Carmack sets the 9-month floor; speed keeps the evidence strong.' },
          { text: 'Two years from delivery', correct: false, why: 'Two years runs from a written decline, for a lawsuit, not for filing.' },
          { text: 'There is no deadline', correct: false, why: 'There is a filing deadline, and waiting weakens the claim.' }
        ] } },
        { exercise: { type: 'multi', prompt: 'Concealed damage is found two days after a clean delivery. What do you ask the receiver to do? Select all that apply.', options: [
          { text: 'Keep the cartons and the packaging', correct: true, why: 'Packaging can show how the damage happened.' },
          { text: 'Photograph everything now', correct: true, why: 'Photos fix the condition before anything is moved.' },
          { text: 'Hold the goods for the carrier to inspect', correct: true, why: 'Inspection is often needed before a claim is paid.' },
          { text: 'Throw the damaged goods away to free space', correct: false, why: 'Destroying evidence can sink the claim.' },
          { text: 'Wait a few weeks to see if more damage turns up', correct: false, why: 'Delays make concealed damage harder to tie to the trip.' }
        ] } }
      ] },
      check: [
        { t: 'mc', q: 'What is the shortest claim-filing period a carrier may set under Carmack?', o: ['9 months from delivery', '30 days from delivery', '120 days from delivery', '2 years from delivery'], a: 0, e: '49 U.S.C. 14706(e) bars carriers from setting less than 9 months to file.' },
        { t: 'mc', q: 'Within how many days must a carrier acknowledge a claim?', o: ['30 days', '9 days', '120 days', '60 days'], a: 0, e: '49 CFR 370.5: acknowledge within 30 days of receiving the claim.' },
        { t: 'tf', q: 'Concealed damage claims are stronger when the receiver reports quickly and keeps the packaging.', a: true, e: 'Speed and evidence are what tie concealed damage to the trip.' },
        { t: 'scenario', q: 'On a brokered load, who usually pays a valid damage claim?', o: ['The carrier, usually through its insurer', 'The broker, from its margin', 'The receiver', 'The shipper\'s own warehouse'], a: 0, e: 'Under Carmack the carrier is liable; the broker helps the customer file with its records.' }
      ],
      takeaways: ['Carmack makes the carrier liable for loss it causes; brokers usually help the customer file.', 'Filing: no less than 9 months; carrier acknowledges in 30 days and acts in 120.', 'Evidence wins claims: notes, photos, seals, counts, temperatures, value.'],
      tips: ['Start the claim file the day the exception happens.', 'Ask receivers to hold damaged goods until disposal is agreed in writing.'],
      mistakes: ['Treating the 9-month limit as the target instead of filing at once.', 'Letting a receiver throw away damaged freight before inspection.']
    },
    {
      id: 'l3', title: 'Working a Big Board', minutes: 15,
      objectives: ['Run a large book of loads by exception rather than by calling every truck', 'Set alert rules that catch problems without drowning the desk', 'Plan the day around the load lifecycle, not the inbox'],
      body: [
        `With 15 loads you can call every driver. With 80 you can't. A big board is run **by exception**: you let tracking data confirm the loads that are on plan, and you spend your time on the ones that aren't.`,
        { h: 'Exception-based tracking' },
        { ol: [
          'Every load has a plan: pickup, expected milestones and an ETA',
          'Tracking data and alerts compare each load against its plan',
          'Loads on plan get no calls, only the routine customer updates',
          'Loads off plan become exceptions, ranked and owned',
          'You check the alert rules themselves each week'
        ] },
        { h: 'Alert rules' },
        { table: { head: ['Rule', 'Example setting', 'Why'], rows: [
          ['No ping while it should be moving', '60 min (30 for high value)', 'Catches dark trucks early'],
          ['ETA past appointment', 'ETA later than appointment minus 30 min', 'Starts a reschedule while there is time'],
          ['Not arrived at pickup', '15 min after appointment', 'Late pickups ripple through the whole trip'],
          ['Off route', 'More than a set distance from the planned route', 'Theft and wrong-address signs'],
          ['Dwell too long', 'At a dock past free time', 'Detention notice and hours check'],
          ['No POD', '24 hours after delivery', 'Keeps billing moving']
        ] } },
        `Settings are examples. Too tight and the desk drowns in alerts and starts ignoring them; too loose and real problems slip through. Review which alerts led to action each week and adjust.`,
        { h: 'Shape your day' },
        { table: { head: ['Time', 'Focus'], rows: [
          ['Start of shift', 'Read the handover and exception log; scan priorities 1 and 2'],
          ['Morning', 'Pickups: confirm arrivals and loading; send loaded updates'],
          ['Midday', 'ETA checks for afternoon and next-morning deliveries; reschedules'],
          ['Afternoon', 'Deliveries and PODs; detention notices'],
          ['End of shift', 'Close delivered loads; handover by risk']
        ] } },
        { callout: { kind: 'tip', title: 'Batch the routine', text: 'Send routine "loaded" and "delivered" updates in batches at set times, from templates. It frees your attention for exceptions, which can\'t be batched.' } },
        { callout: { kind: 'info', title: 'On the carrier side', text: 'Your ELD and telematics can drive the same rules for your own fleet: out-of-route, idle, late-for-appointment and hours alerts. Exception-based dispatch lets each dispatcher run more trucks well, as long as somebody owns every alert that fires.' } }
      ],
      example: { title: 'From 80 calls to 12', text: 'Pat\'s desk grew to 80 loads a day. Calling every driver twice took the whole shift and still missed problems. The team set alert rules: no ping for 60 minutes while moving, ETA past appointment, not arrived 15 minutes after a pickup appointment, and no POD 24 hours after delivery. On a typical day 12 loads raised alerts and got calls; the other 68 ran on data and batched updates. In the first month, alert reviews showed the "off route" rule fired too often on one detour, so it was widened there. Missed appointments fell, and Pat\'s calls went to the loads that needed them.' },
      practical: { title: 'Run the board', blocks: [
        { exercise: { type: 'classify', prompt: 'Which alert rule should catch this?', categories: ['No ping while moving', 'ETA past appointment', 'No POD'], items: [
          { text: 'A truck\'s phone died on the interstate', answer: 'No ping while moving', why: 'The tracker goes quiet while the plan says it should be moving.' },
          { text: 'Traffic pushes a truck\'s ETA 2 hours past its 14:00 appointment', answer: 'ETA past appointment', why: 'The new ETA no longer fits the appointment.' },
          { text: 'A load delivered yesterday at 16:00 has no paperwork in', answer: 'No POD', why: 'The POD is over 24 hours late.' },
          { text: 'A high-value load goes quiet 30 minutes after pickup', answer: 'No ping while moving', why: 'The high-value setting catches it after 30 minutes.' },
          { text: 'A driver\'s long shipper wait means tomorrow\'s 06:00 delivery won\'t be met', answer: 'ETA past appointment', why: 'The plan for the delivery has slipped.' },
          { text: 'The driver forgot to photograph the signed BOL', answer: 'No POD', why: 'Billing can\'t move without it.' }
        ] } },
        { exercise: { type: 'choose', prompt: 'Your desk gets 300 alerts a day and people have started ignoring them. What is the best fix?', options: [
          { text: 'Turn all alerts off and go back to calling every truck', correct: false, why: 'That doesn\'t scale and throws away the data.' },
          { text: 'Review which alerts led to action, then tighten or retire the noisy rules', correct: true, why: 'Alert rules need tuning; noisy rules train people to ignore all of them.' },
          { text: 'Tell the team to read every alert more carefully', correct: false, why: 'People can\'t keep up with noise by trying harder.' },
          { text: 'Add more alert rules to catch what is missed', correct: false, why: 'More noise makes the problem worse.' }
        ] } },
        { exercise: { type: 'order', prompt: 'Put a tracking shift in order.', items: [
          'Read the handover and exception log',
          'Confirm pickups and send loaded updates',
          'Check ETAs for upcoming deliveries and start reschedules',
          'Follow deliveries, PODs and detention notices',
          'Close delivered loads and write the handover'
        ] } },
        { exercise: { type: 'multi', prompt: 'Which work can be batched at set times? Select all that apply.', options: [
          { text: 'Routine "loaded" updates to customers', correct: true, why: 'Templates and set times save attention for exceptions.' },
          { text: 'Routine "delivered" updates with PODs', correct: true, why: 'They follow a set pattern and aren\'t urgent.' },
          { text: 'Closing delivered loads with complete files', correct: true, why: 'Closing in batches is efficient once PODs are in.' },
          { text: 'A reefer temperature alarm', correct: false, why: 'Freight at risk needs action now.' },
          { text: 'A driver reporting a threat at a truck stop', correct: false, why: 'Safety can never wait for a batch.' }
        ] } }
      ] },
      check: [
        { t: 'mc', q: 'What does "by exception" mean on a big board?', o: ['Spend time on loads that are off plan', 'Call each driver twice a day, at set times', 'Track the high-value loads closely, skip the rest', 'Update customers when they ask, not before'], a: 0, e: 'Data confirms loads on plan; your time goes to the ones that aren\'t.' },
        { t: 'mc', q: 'Why review alert rules each week?', o: ['Noisy rules teach people to ignore alerts', 'The law requires weekly changes', 'Customers rewrite them', 'ELDs reset them'], a: 0, e: 'Tuning keeps alerts meaningful; noise buries real problems.' },
        { t: 'tf', q: 'A reefer temperature alarm can wait for the next batch of routine updates.', a: false, e: 'Freight at risk needs action within minutes, never a batch.' },
        { t: 'scenario', q: 'A load is on plan, tracking live, ETA well inside the appointment. What does it need from you?', o: ['Just the routine customer updates', 'A call to the driver every hour', 'A security review before delivery', 'A reschedule request to be safe'], a: 0, e: 'Loads on plan run on data and routine updates, freeing time for exceptions.' }
      ],
      takeaways: ['Big boards run by exception: plan, compare, act on what is off plan.', 'Alert rules need owners and weekly tuning.', 'Shape the day around pickups, ETAs, deliveries and closing; batch the routine.'],
      tips: ['Keep a short list of the week\'s noisiest alerts and fix one rule at a time.', 'Use templates for routine updates and send them at set times.'],
      mistakes: ['Calling every truck on a board too big for it.', 'Adding alert rules without anyone owning them.']
    }
  ]
};
const TTADVANCED = {
  id: 'ttadvanced', dept: 'operations', tier: 'Advanced', label: 'Track & Trace Advanced',
  level: 'Track & Trace Advanced', title: 'Exceptions, Risk and the Big Board', short: 'Track & Trace Advanced',
  icon: 'pin', color: 'var(--track-operations)', certTitle: 'Track & Trace Advanced Certified',
  summary: 'For experienced tracking agents and desk leads: triage exceptions, recover late loads, support breakdowns and accidents, catch dark trucks, fraud and theft early, read KPIs and scorecards, build claim files and run a big board by exception.',
  outcomes: [
    'Rank and own exceptions so the most urgent is handled first',
    'Choose a recovery for a late load and send the cost to the right party',
    'Support breakdowns and accidents without taking over the carrier\'s job',
    'Climb an escalation ladder for dark trucks and stop a suspicious pickup',
    'Plan high-risk loads with the carrier and respond to a theft',
    'Calculate tracking KPIs, read scorecards fairly and build a claim file',
    'Run a large board by exception with tuned alert rules'
  ],
  modules: [TTADV_M1, TTADV_M2, TTADV_M3],
  final: { id: 'ttadvanced-final', kind: 'exam', title: 'Track & Trace Advanced Final: The Holiday Week', minutes: 25 }
};
TRACKS.push(TTADVANCED);
