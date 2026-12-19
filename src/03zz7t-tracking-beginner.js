/* ---------------------------------------------------------------------------
   CONTENT — TRACK & TRACE PATH (Operations department), Beginner level.
   Track & Trace Beginner → Track & Trace Advanced → Operations Expert.
   Written from the broker / 3PL tracking desk first; every lesson has an
   "On the carrier side" note with what changes when you track your own trucks.
   Regulations cited (49 CFR): 392.80 and 392.82 (texting and hand-held phones
   while driving), 395.3 (11-hour, 14-hour, 30-minute break, 60/70 hours),
   Part 395 Appendix A 4.3.1.6 (ELD location precision about 1 mile while on
   duty) and 4.5.1.2 (location recorded at least every 60 minutes of driving).
   All companies, people, loads and amounts are fictional.
   --------------------------------------------------------------------------- */
const TRACKING_M2 = {
  id: 'm2', title: 'ETAs and Appointments', summary: 'Honest ETAs inside the hours rules, appointment changes in writing, and customer updates that build trust.',
  lessons: [
    {
      id: 'l1', title: 'Building a Realistic ETA', minutes: 16,
      objectives: ['Build an ETA from miles, planning speed, breaks and stops', 'Spot when the hours of service make an ETA impossible', 'Give every ETA with a day, a time zone and what it is based on'],
      body: [
        `An ETA is a promise you pass to the customer, who plans a dock, a crew and sometimes a production line around it. Bad ETAs come from straight-line maths: 500 miles at 60 mph is 8 hours 20 minutes. Real trucks slow down, stop for fuel, take required breaks and run out of legal hours.`,
        { h: 'What goes into an ETA' },
        { table: { head: ['Part', 'How to plan it'], rows: [
          ['Miles left', 'Truck route miles to the receiver, not straight-line distance'],
          ['Planning speed', 'Many desks plan around 50 mph for loaded interstate miles to allow for slowdowns; less in cities and mountains. Use your desk\'s figure'],
          ['30-minute break', 'Required before 8 hours of driving add up without one (49 CFR 395.3)'],
          ['11-hour driving limit', 'No more than 11 hours of driving after 10 hours off duty'],
          ['14-hour window', 'No driving after the 14th hour since the driver came on duty; waiting at docks counts'],
          ['10 hours off', 'Needed before the driving limits reset'],
          ['Stops', 'Fuel, scales, and the receiver\'s check-in process'],
          ['Time zone', 'Appointments are in the receiver\'s local time']
        ] } },
        { h: 'Ask for the hours, don\'t guess them' },
        `A broker can't see the driver's log. Ask the driver or the carrier's dispatcher two questions: **"How many driving hours do you have left today?"** and **"When does your next 10-hour break start?"** You don't need the whole log, only what decides the arrival time.`,
        { h: 'Worked example' },
        { ol: [
          'The driver starts at 06:00 with full hours. 640 miles to go at 50 mph is about 12.8 hours of driving: more than 11, so a 10-hour break is needed on the way.',
          'Drive 8 hours, 400 miles, to 14:00. Take the 30-minute break to 14:30.',
          'Drive 3 more hours, 150 miles, to 17:30. That is 11 hours of driving and 11.5 hours on duty, inside the 14-hour window.',
          '90 miles are left. Ten hours off from 17:30 to 03:30.',
          'Drive 90 miles, about 1.8 hours: arrival about **05:20** the next morning.'
        ] },
        `So "tomorrow about 05:30" is honest. "Tonight at 19:00" is impossible without breaking the rules, whatever the customer hoped.`,
        { h: 'Say it clearly' },
        { compare: { yes: { title: 'Good ETA', items: ['"Wed 05:30 CT, after the driver\'s 10-hour break"', '"14:45 ET, includes a 30-minute break and fuel"', '"16:30 CT, confidence low: storm on I-65, next update 13:00"'] }, no: { title: 'Weak ETA', items: ['"Tomorrow morning"', '"About 3"', '"Should be fine"'] } } },
        { callout: { kind: 'info', title: 'On the carrier side', text: 'You can see the driver\'s hours on your ELD, so your ETA can be exact. Share the arrival time and, if needed, that a 10-hour break is planned. A broker needs the ETA, not a copy of the driver\'s log.' } },
        { callout: { kind: 'warning', title: 'Team drivers change the maths', text: 'Two drivers who take turns can keep a truck moving far longer than one. If a customer needs a load faster than one driver can legally run it, the answer is a team or a later appointment, never a solo driver pushed past the limits.' } }
      ],
      example: { title: 'The customer wants it tonight', text: 'A customer asked Pat to promise the 640-mile load "tonight by 19:00". Pat built the ETA above and replied: "A solo driver can legally arrive about 05:30 tomorrow. If tonight is essential, we can look for a team at a higher rate, or the receiver could take a 06:00 appointment." The customer moved the appointment to 06:00. The truck arrived at 05:25 and nobody waited.' },
      practical: { title: 'Do the maths', blocks: [
        { exercise: { type: 'extract', prompt: 'Work out the numbers for this load.', sourceLabel: 'Load 88410', source: 'Miles to receiver: 450\nPlanning speed: 50 mph\nDriver: 6 driving hours left today, then a 10-hour break', fields: [
          { label: 'Driving hours needed in total', accept: ['9', '9 h', '9 hours'] },
          { label: 'Driving hours still needed after today\'s 6', accept: ['3', '3 h', '3 hours'] }
        ] } },
        { exercise: { type: 'choose', prompt: 'For load 88410, the driver stops at 15:00 for the 10-hour break. When can they arrive?', options: [
          { text: 'About 21:00 today, if they push on for 3 more hours', correct: false, why: 'They have no driving hours left today. Pushing on breaks the 11-hour limit.' },
          { text: 'About 04:00 tomorrow: off until 01:00, then 3 hours of driving', correct: true, why: 'Ten hours off from 15:00 ends at 01:00; 3 more hours of driving gives about 04:00.' },
          { text: 'About 01:00 tomorrow, when the break ends', correct: false, why: 'The break ending is when driving restarts, not when the truck arrives.' },
          { text: 'About 18:00 today, at 50 mph', correct: false, why: 'That ignores the hours limit and the 10-hour break.' }
        ] } },
        { exercise: { type: 'classify', prompt: 'Sort these ETAs.', categories: ['Good ETA', 'Missing day or zone', 'Not legal'], items: [
          { text: '"Wed 06:30 CT, after the 10-hour break"', answer: 'Good ETA', why: 'Day, time, zone and the reason behind it are all there.' },
          { text: '"Tomorrow 06:30"', answer: 'Missing day or zone', why: 'Which time zone? A cross-country load can be an hour or more out.' },
          { text: '"Today 22:00 ET, the driver will skip the 10-hour break"', answer: 'Not legal', why: 'An ETA that depends on breaking the hours rules is not an ETA.' },
          { text: '"14:45 ET, includes the 30-minute break and fuel"', answer: 'Good ETA', why: 'It says what the time is based on.' },
          { text: '"About 3"', answer: 'Missing day or zone', why: 'No day, no zone and no way to check it.' },
          { text: '"Tonight 23:00 CT if the driver runs past 11 hours"', answer: 'Not legal', why: 'Driving past 11 hours is a violation, so the ETA can\'t be promised.' }
        ] } },
        { exercise: { type: 'multi', prompt: 'What do you ask the driver or dispatcher to build an ETA? Select all that apply.', options: [
          { text: 'How many driving hours they have left today', correct: true, why: 'The 11-hour limit decides how far they can go today.' },
          { text: 'When their next 10-hour break starts', correct: true, why: 'The break sets when driving restarts.' },
          { text: 'Where they plan to stop for fuel or the 30-minute break', correct: true, why: 'Stops add time and show the plan is realistic.' },
          { text: 'How fast they can go if they really push it', correct: false, why: 'Planning around speeding invites unsafe driving.' },
          { text: 'Whether they can log the drive as off duty', correct: false, why: 'That is asking them to falsify their log.' }
        ] } }
      ] },
      check: [
        { t: 'mc', q: 'A driver has 2 driving hours left today and is 260 miles from the receiver. Which ETA is honest?', o: ['About 5 hours from now', 'Tomorrow, after a 10-hour break and the rest of the drive', 'About 4 hours from now at 65 mph', 'Today, if the 30-minute break is skipped'], a: 1, e: '260 miles at 50 mph needs about 5.2 hours of driving; with 2 left, a 10-hour break comes first.' },
        { t: 'mc', q: 'Which time counts toward the 14-hour window?', o: ['Driving time, but not time at the dock', 'Driving plus waiting at the dock', 'Loading time, but not time spent driving', 'Time before the 30-minute break, not after it'], a: 1, e: 'The 14-hour window runs from the start of the duty day, so dock waits eat into it.' },
        { t: 'tf', q: 'An ETA should always include the time zone.', a: true, e: 'Loads cross time zones and appointments use the receiver\'s local time.' },
        { t: 'scenario', q: 'A customer needs a 900-mile load delivered in 14 hours. What do you offer?', o: ['A solo driver who promises to hurry', 'A team, or a later appointment', 'A solo driver who logs part of it off duty', 'Nothing: tell them it cannot move'], a: 1, e: 'One driver can\'t legally cover 900 miles in 14 hours. A team or a new time solves it legally.' }
      ],
      takeaways: ['Build ETAs from miles, a planning speed, breaks, stops and hours left.', 'Ask the driver or dispatcher for hours left and the next 10-hour break.', 'Give ETAs with day, time zone and basis; never one that depends on breaking rules.'],
      tips: ['Keep a simple ETA sheet: miles ÷ planning speed, then add breaks and stops.', 'When you say an ETA, say when the next update comes.'],
      mistakes: ['Forgetting the 10-hour break on a long run.', 'Quoting the shipper\'s time zone for the receiver\'s appointment.']
    },
    {
      id: 'l2', title: 'Appointments and Changes', minutes: 15,
      objectives: ['Read the common appointment types and the rules that come with them', 'Handle a reschedule with the right people, in writing', 'Know the cost terms that follow a missed or changed appointment'],
      body: [
        `Most receivers, and many shippers, control their docks with appointments. A truck that turns up late, early or without the right number can be turned away, made to wait for hours, or "worked in" only when a door opens.`,
        { h: 'Appointment types' },
        { table: { head: ['Type', 'Example', 'What it means for you'], rows: [
          ['Fixed appointment', 'Deliver 08:00, appt # 55102', 'Be there and checked in on time; ask how early check-in opens'],
          ['Window', 'Pick up 06:00–14:00', 'Any time inside the window; a late arrival inside it may still wait'],
          ['[[FCFS]]', 'First come, first served 07:00–15:00', 'No booked time; trucks are served in arrival order, so arrive early in the window'],
          ['Work-in', 'Late truck, receiver will "try to fit you in"', 'No promise of a door; expect a long wait or a next-day slot']
        ] } },
        `Read the rate confirmation and the receiver's instructions for: the appointment number, the check-in rules, how early is too early, and what happens if the truck is late.`,
        { h: 'Who can change an appointment' },
        `On the broker side, appointments are usually set by the customer or booked through the receiver's scheduling process. Your job is to ask early, get the new time and number **in writing**, and pass it to the carrier. Don't let the driver and the receiver agree a new time between themselves without you knowing: the customer and billing still work from the old one.`,
        { h: 'Reschedule in seven steps' },
        { ol: [
          'Spot it early: the ETA no longer fits the appointment',
          'Tell the customer: what happened, the new ETA, and that you are asking for a new time',
          'Request the new appointment through whoever owns it (the customer or the receiver\'s booking process)',
          'Get the new time and appointment number in writing',
          'Check that the driver\'s hours fit the new time',
          'Send the new details to the carrier and update the TMS',
          'Note any cost it creates, such as layover or detention, for billing'
        ] },
        { h: 'Cost terms that follow changes' },
        { table: { head: ['Term', 'What it means'], rows: [
          ['[[TONU]] (truck ordered, not used)', 'A fee paid to the carrier when a load is cancelled after the truck was dispatched'],
          ['[[Layover]]', 'Pay to the carrier when the driver has to wait overnight or a day because of the shipper or receiver'],
          ['[[Detention]]', 'Pay for waiting beyond the free time at a dock, by the hour, per the rate confirmation'],
          ['Late or early fees', 'Some large retailers charge suppliers under their own supplier rules for trucks outside the appointment']
        ] } },
        `Who pays depends on the rate confirmation and the customer contract. Your times and notes decide whether the right party pays.`,
        { callout: { kind: 'tip', title: 'Late news early', text: 'Telling the customer at 10:00 that a 16:00 appointment is at risk gives them six hours to move a slot. Telling them at 15:55 gives them nothing. The earlier you ask, the more likely a new appointment is free.' } },
        { callout: { kind: 'info', title: 'On the carrier side', text: 'When you haul direct for a shipper, you may book or change appointments yourself through the receiver\'s booking process. When the load came from a broker, go through the broker unless the rate confirmation says otherwise: a change the broker doesn\'t know about can cost you detention pay or the next load.' } }
      ],
      example: { title: 'Rescheduled before it hurt', text: 'At 09:30 the driver on load 88452 reported a two-hour wait at the shipper. The 15:00 delivery appointment was now impossible. Pat emailed the customer at 09:45 with a new ETA of 17:30 and a request for a new slot. The receiver offered 18:00, appt # 77310. Pat checked the driver had the hours, sent the carrier the new time and number in writing, updated the TMS and noted the two-hour shipper wait for detention. The truck unloaded at 18:20 with no late fee and no argument about who caused the delay.' },
      practical: { title: 'Work the change', blocks: [
        { exercise: { type: 'order', prompt: 'The ETA no longer fits the delivery appointment. Put the steps in order.', items: [
          'Tell the customer what happened and the new ETA',
          'Request a new appointment from whoever owns it',
          'Get the new time and appointment number in writing',
          'Check the driver\'s hours fit the new time',
          'Send the new details to the carrier and update the TMS',
          'Note any layover or detention for billing'
        ] } },
        { exercise: { type: 'classify', prompt: 'Which cost term fits?', categories: ['TONU', 'Layover', 'Detention'], items: [
          { text: 'The shipper cancels after the truck is already on its way to pick up', answer: 'TONU', why: 'The truck was ordered and dispatched, then not used.' },
          { text: 'The receiver can\'t unload until tomorrow, so the driver waits overnight', answer: 'Layover', why: 'An overnight or full-day wait caused by the facility is layover.' },
          { text: 'The driver waits 4 hours at the dock beyond the free time', answer: 'Detention', why: 'Hourly waiting past free time at a dock is detention.' },
          { text: 'The customer finds out the freight isn\'t ready after the driver arrives, and the load is cancelled', answer: 'TONU', why: 'The truck came and the load didn\'t move.' },
          { text: 'Loading starts 3 hours after the appointment, then finishes the same afternoon', answer: 'Detention', why: 'Same-day waiting beyond free time is detention, not layover.' },
          { text: 'The receiver moves the appointment to the next day after the truck arrives', answer: 'Layover', why: 'The driver has to stay overnight because of the receiver.' }
        ] } },
        { exercise: { type: 'choose', prompt: 'The driver calls: "Receiver says they can take me tomorrow at 07:00 instead." What do you do?', options: [
          { text: 'Agree: the driver is there and knows best', correct: false, why: 'The customer and billing still expect today\'s appointment, and the layover question is open.' },
          { text: 'Tell the customer, get the new time and number in writing, then confirm to the carrier', correct: true, why: 'Changes go through the people who own them and are written down, so cost and service are clear.' },
          { text: 'Tell the driver to refuse and wait for a door today', correct: false, why: 'The receiver controls the dock; refusing doesn\'t create a door.' },
          { text: 'Update the TMS to tomorrow and tell nobody', correct: false, why: 'The customer may need the freight today and could arrange another option.' }
        ] } },
        { exercise: { type: 'multi', prompt: 'You are asking the customer for a new delivery appointment. What do you include? Select all that apply.', options: [
          { text: 'The load and PO numbers', correct: true, why: 'They need to find the right order fast.' },
          { text: 'The reason for the delay and the new ETA, with time zone', correct: true, why: 'They need the facts to ask the receiver for a slot.' },
          { text: 'The earliest and latest times the driver can legally make', correct: true, why: 'It stops them booking a slot the driver can\'t reach.' },
          { text: 'The rate the carrier is paid', correct: false, why: 'It has nothing to do with the appointment, and rates are private.' },
          { text: 'Who on the carrier side is to blame', correct: false, why: 'Blame doesn\'t move a dock slot; stick to facts.' }
        ] } }
      ] },
      check: [
        { t: 'mc', q: 'Pickup is "FCFS 07:00–15:00". When should the driver aim to arrive?', o: ['Exactly at 15:00', 'Early in the window', 'Any time the next day', 'After calling for an appointment number'], a: 1, e: 'First come, first served means arrival order; early in the window usually means a shorter wait.' },
        { t: 'mc', q: 'Which change must reach the carrier in writing?', o: ['A new appointment time and number', 'Your own lunch break', 'A thank-you from the customer', 'The customer\'s internal PO approval'], a: 0, e: 'Appointment changes decide where and when the driver goes, and they back up detention or layover claims.' },
        { t: 'tf', q: 'TONU is paid when a driver waits overnight at a receiver.', a: false, e: 'That is layover. TONU is a truck ordered and dispatched for a load that then didn\'t move.' },
        { t: 'scenario', q: 'At 10:00 you see a 16:00 appointment will be missed by 2 hours. When do you tell the customer?', o: ['Now, with a new ETA', 'At 15:45, in case it improves', 'After the truck arrives', 'Only if the receiver complains'], a: 0, e: 'Early notice gives the customer time to move the slot and avoid fees.' }
      ],
      takeaways: ['Know the appointment type and its rules before the truck rolls.', 'Changes go through whoever owns the appointment, and are confirmed in writing.', 'TONU, layover and detention depend on documented times.'],
      tips: ['Put the appointment number in every message to the driver.', 'When an ETA slips past the appointment, start the reschedule within minutes, not hours.'],
      mistakes: ['Letting the driver and receiver agree a new time without telling the customer.', 'Booking a new slot without checking the driver\'s hours.']
    },
    {
      id: 'l3', title: 'Updating the Customer', minutes: 14,
      objectives: ['Write a status update a customer can act on', 'Deliver bad news early, with a plan', 'Choose the right channel for each kind of update'],
      body: [
        `Customers forgive problems far more easily than surprises. A good update tells them what they need to plan their day in a few lines, and a good rhythm means they stop needing to chase you.`,
        { h: 'The status update' },
        `Every update carries the same parts, in the same order: **load and PO number, status, location, ETA with time zone, issues, next update**.`,
        { msg: { kind: 'note', title: 'Update · load 88213 / PO 4410-2', text: 'Status: in transit. Location: Florence KY at 13:20 ET. ETA Nashville receiver 16:30 CT, appointment 17:00 CT. No issues. Next update by 15:30.' } },
        { h: 'Bad news, early, with a plan' },
        { ol: [
          '**What happened**, in one line of fact',
          '**What it means**: the new ETA',
          '**What we are doing** about it',
          '**What we need from you**, if anything',
          '**When you\'ll hear next**'
        ] },
        { msg: { kind: 'note', title: 'Delay · load 88452 / PO 7720', text: 'The truck waited 2 hours at the shipper, so the 15:00 delivery can\'t be met. New ETA 17:30 ET. We have asked the receiver for an 18:00 slot. Can you confirm the receiver can take the freight this evening? Next update by 11:00.' } },
        { h: 'Pick the channel' },
        { table: { head: ['Channel', 'Use it for'], rows: [
          ['Email or portal', 'Routine updates: loaded, on track, delivered with POD'],
          ['Phone first, then email', 'Anything urgent: a missed appointment, a temperature problem, an accident'],
          ['[[EDI]] status messages', 'Customers who want status sent system to system, for example the EDI 214 shipment status message'],
          ['Internal note only', 'Details the customer doesn\'t need, like a changed driver phone number']
        ] } },
        { h: 'Rhythm' },
        `Ask each customer what they want and stick to it. A common minimum: picked up, any change to the ETA, and delivered with the POD. A hot load may get an update every few hours; a routine one may get two messages in total.`,
        { compare: { yes: { title: 'Do', items: ['Facts, numbers and times', 'One message per load, with the load number in the subject', 'The next update time in every message'] }, no: { title: 'Don\'t', items: ['Blame the carrier or the driver to the customer', '"Should be fine" or "running a bit behind"', 'Go quiet after bad news'] } } },
        { callout: { kind: 'info', title: 'On the carrier side', text: 'When the load came from a broker, the broker is your customer: send your updates to them, on their schedule, through the method on their rate confirmation. Many brokers score carriers on update timeliness and tracking, and use those scores to decide who gets the next load.' } }
      ],
      example: { title: 'The update that saved the line', text: 'A manufacturer was waiting for parts on load 88520. At 07:10 the driver reported a closed interstate after a crash. Pat phoned the customer at 07:15: "Interstate closed, detour adds about 2 hours, new ETA 12:30 ET instead of 10:30. Next update at 09:00." The customer moved the line changeover to the afternoon. At 09:00 Pat confirmed 12:20. The customer later said the call was why they kept using Northbeam: not the delay, but knowing at 07:15.' },
      practical: { title: 'Write it', blocks: [
        { exercise: { type: 'choose', prompt: 'Which update is best?', options: [
          { text: '"Running a bit behind, should be there this afternoon."', correct: false, why: 'No load number, no time, no zone and no next update.' },
          { text: '"Load 88213 / PO 4410-2: in transit, Florence KY 13:20 ET, ETA 16:30 CT, no issues. Next update 15:30."', correct: true, why: 'It has every part a customer needs to plan.' },
          { text: '"The carrier\'s driver was slow again, we\'re on it."', correct: false, why: 'Blame without facts doesn\'t help the customer plan.' },
          { text: '"See tracking link."', correct: false, why: 'A link without an ETA or a note leaves the customer to work it out.' }
        ] } },
        { exercise: { type: 'order', prompt: 'Put the parts of a bad-news update in order.', items: [
          'What happened, in one line of fact',
          'What it means: the new ETA',
          'What we are doing about it',
          'What we need from the customer',
          'When they will hear next'
        ] } },
        { exercise: { type: 'classify', prompt: 'How should this news go out?', categories: ['Phone first, then email', 'Email is enough', 'Internal note only'], items: [
          { text: 'The load will miss its delivery appointment by 4 hours', answer: 'Phone first, then email', why: 'The customer may need to act now to move a slot or a crew.' },
          { text: 'Loaded on time, ETA unchanged', answer: 'Email is enough', why: 'Routine good news needs a record, not a call.' },
          { text: 'The driver asked about parking near the receiver', answer: 'Internal note only', why: 'It doesn\'t change anything the customer plans.' },
          { text: 'The reefer shows the temperature outside the set range', answer: 'Phone first, then email', why: 'Temperature problems can ruin the freight; the customer may need to decide fast.' },
          { text: 'POD received and attached', answer: 'Email is enough', why: 'The customer needs the document, not a conversation.' },
          { text: 'The carrier gave you a new phone number for the driver', answer: 'Internal note only', why: 'Update the TMS; driver details don\'t go to the customer.' }
        ] } },
        { exercise: { type: 'multi', prompt: 'What belongs in every status update? Select all that apply.', options: [
          { text: 'Load and PO numbers', correct: true, why: 'The customer can match the update to the order.' },
          { text: 'ETA with time zone', correct: true, why: 'It is the number the customer plans around.' },
          { text: 'When the next update will come', correct: true, why: 'It stops the customer chasing you.' },
          { text: 'The driver\'s phone number', correct: false, why: 'Driver details are private and not for the customer.' },
          { text: 'Your opinion of the carrier', correct: false, why: 'Opinions don\'t belong in customer updates; facts do.' }
        ] } }
      ] },
      check: [
        { t: 'mc', q: 'What should end every customer update?', o: ['When the next update will come', 'A thank-you line', 'The carrier\'s name', 'The driver\'s phone number'], a: 0, e: 'Saying when you will update next stops the customer chasing you and sets the rhythm.' },
        { t: 'scenario', q: 'A load will miss its appointment. What is the best first move?', o: ['Phone the customer, then follow with an email', 'Email the customer at the end of the day', 'Wait to see if the driver makes up time', 'Ask the driver to call the customer'], a: 0, e: 'Urgent news goes by phone so the customer can act now, then email keeps the record.' },
        { t: 'tf', q: 'The EDI 214 is a shipment status message some customers receive system to system.', a: true, e: 'EDI 214 carries shipment status updates between systems.' },
        { t: 'mc', q: 'Which phrase makes an update useless?', o: ['"ETA 16:30 CT"', '"Running a bit behind"', '"Next update 15:30"', '"Loaded 09:05, seal 448812"'], a: 1, e: '"A bit behind" gives no time; the customer can\'t plan around it.' }
      ],
      takeaways: ['Every update: load and PO, status, location, ETA with zone, issues, next update.', 'Bad news goes early, with a plan and a next-update time.', 'Urgent news by phone first; routine news by email or system.'],
      tips: ['Keep message templates for loaded, delay and delivered.', 'Put the load number at the start of the email subject.'],
      mistakes: ['Blaming the driver or carrier in a customer message.', 'Going quiet after sending bad news.']
    }
  ]
};

const TRACKING_M3 = {
  id: 'm3', title: 'Delivery and Paperwork', summary: 'Times at the dock, shortages and damage, proof of delivery, and closing the load cleanly.',
  lessons: [
    {
      id: 'l1', title: 'At the Shipper and Receiver', minutes: 15,
      objectives: ['Record the dock times that decide detention', 'Handle lumper charges and receipts correctly', 'Act on shortages, overages and damage before the driver leaves'],
      body: [
        `Most of the money arguments on a load start at a dock: how long the truck waited, who paid to unload it, and whether everything arrived. The tracking desk is where those facts are collected while they are still easy to prove.`,
        { h: 'The four dock times' },
        { table: { head: ['Time', 'What it proves'], rows: [
          ['Arrived / checked in', 'The truck was there on time; the free-time clock can start'],
          ['In door', 'When the facility was ready for the truck'],
          ['Loaded or unloaded', 'When the work finished'],
          ['Out', 'When the truck was released, with signed paperwork']
        ] } },
        `[[Detention]] is usually paid after a set free time, often 2 hours, at an hourly rate written on the rate confirmation. Many rate confirmations also require you to **notify** the broker or customer when detention starts. Get the times from the driver as they happen, and ask for the in and out times on the signed BOL whenever the facility will write them.`,
        { h: 'Lumpers' },
        `A **[[Lumper|lumper]]** is a worker or service, often hired by the receiver, who unloads the truck for a fee. Before the driver pays anything, check the rate confirmation for who pays and how: some brokers issue a payment code, some carriers pay and are reimbursed. Either way, **no receipt, no reimbursement**: the receipt must show the amount, the date, the facility and the load or PO number.`,
        { h: 'Over, short and damaged' },
        `**[[OS&D]]** means over, short and damaged: freight that doesn't match the paperwork at delivery.`,
        { ol: [
          'The driver and the receiver count and check the freight before signing',
          'Any difference is written on the BOL before signing, with numbers: "2 cartons crushed, 1 pallet short"',
          'The driver takes photos of the damage, the trailer and the seal',
          'The driver calls the tracking desk before leaving the dock',
          'You tell the customer at once and ask what they want done with any refused freight',
          'The driver leaves only with instructions; refused freight is never dumped or taken home'
        ] },
        { h: 'Seals' },
        `The seal number on the trailer door should match the BOL. If the seal is broken, missing or different at delivery, the receiver should note it before opening, and the driver should photograph it. A wrong seal can mean theft or tampering: tell the customer and your security contact.`,
        { callout: { kind: 'info', title: 'Shipper load and count', text: 'When the driver couldn\'t watch the loading, the BOL is often marked "shipper load and count" (SLC). It records that the count came from the shipper, which matters if a shortage is found later inside a sealed trailer.' } },
        { callout: { kind: 'info', title: 'On the carrier side', text: 'Your driver signs the BOL, so your company carries the first claim risk for what they sign for. Train drivers to count, note and photograph before signing, and to call before leaving any dock with a problem. The broker will ask you for the same facts and photos.' } }
      ],
      example: { title: 'Two crushed pallets', text: 'At 11:20 the driver on load 88613 called from the receiver: two pallets of bottled water were crushed. Pat asked the driver to photograph the pallets, the trailer and the intact seal, and to make sure the receiver wrote "2 pallets crushed, refused" on the BOL before signing. Pat phoned the customer, who asked for the two pallets to go back to the shipper. Pat sent the carrier the return instructions in writing. The file had photos, the noted BOL and the times: the claim took a week instead of a month.' },
      practical: { title: 'Work the dock', blocks: [
        { exercise: { type: 'extract', prompt: 'Work out the detention.', sourceLabel: 'Load 88590 · rate confirmation and driver times', source: 'Appointment 08:00. Arrived and checked in 07:45. In door 10:40. Unloaded 11:30. Out 12:00.\nDetention: 2 hours free from the appointment time or arrival, whichever is later, then $50 per hour.', fields: [
          { label: 'Billable detention hours', accept: ['2', '2 h', '2 hours'] },
          { label: 'Detention amount ($)', accept: ['100', '$100', '100.00'] }
        ] } },
        { exercise: { type: 'classify', prompt: 'Over, short or damaged?', categories: ['Over', 'Short', 'Damaged'], items: [
          { text: 'The BOL says 22 pallets; the receiver counts 20', answer: 'Short', why: 'Fewer pieces arrived than the paperwork shows.' },
          { text: 'Three cartons arrive crushed with wet corners', answer: 'Damaged', why: 'The freight arrived in poor condition.' },
          { text: 'The BOL says 18 pallets; 19 come off the trailer', answer: 'Over', why: 'More arrived than the paperwork shows, perhaps another order.' },
          { text: 'One pallet has a broken stretch wrap and loose boxes', answer: 'Damaged', why: 'Condition, not count, is the problem.' },
          { text: 'A case of a different product is found at the back of the trailer', answer: 'Over', why: 'Extra freight that isn\'t on the BOL is an overage.' },
          { text: '40 cartons on the BOL, 36 unloaded', answer: 'Short', why: 'Four cartons are missing against the paperwork.' }
        ] } },
        { exercise: { type: 'choose', prompt: 'The receiver refuses two damaged pallets. The driver asks, "Can I just leave?" What do you say?', options: [
          { text: '"Yes, take the two pallets back to the yard and we\'ll sort it out later."', correct: false, why: 'Refused freight needs instructions from the customer; the yard may be the wrong place.' },
          { text: '"Not yet. Make sure it\'s noted on the BOL with photos, and wait while I get the customer\'s instructions."', correct: true, why: 'Notes, photos and the customer\'s decision protect everyone and decide where the freight goes.' },
          { text: '"Leave the pallets on the dock so the receiver deals with it."', correct: false, why: 'Abandoning refused freight can make the carrier liable for it.' },
          { text: '"Sign a clean BOL so we avoid a claim."', correct: false, why: 'A clean signature on damaged freight is false and destroys the claim.' }
        ] } },
        { exercise: { type: 'multi', prompt: 'What must a lumper receipt show for reimbursement? Select all that apply.', options: [
          { text: 'The amount paid', correct: true, why: 'Without the amount there is nothing to reimburse.' },
          { text: 'The date and the facility', correct: true, why: 'They tie the charge to the delivery.' },
          { text: 'The load or PO number', correct: true, why: 'It ties the charge to the right invoice.' },
          { text: 'The driver\'s home address', correct: false, why: 'Personal details are not needed and shouldn\'t be shared.' },
          { text: 'The carrier\'s rate on the load', correct: false, why: 'The rate has nothing to do with the lumper charge.' }
        ] } }
      ] },
      check: [
        { t: 'mc', q: 'Which dock time decides when the free-time clock starts?', o: ['The out time written on the signed BOL', 'Arrival or check-in, per the rate confirmation', 'The in-door time, when unloading begins', 'The time the POD is emailed to the tracking desk'], a: 1, e: 'Free time usually counts from arrival or the appointment, whichever the rate confirmation names.' },
        { t: 'tf', q: 'If freight is damaged, the driver should sign a clean BOL and report it later by phone.', a: false, e: 'Damage must be noted on the BOL before signing; a clean signature says everything arrived fine.' },
        { t: 'mc', q: 'The seal number at delivery doesn\'t match the BOL. What do you do?', o: ['Tell the customer and your security contact', 'Let the receiver open it and see', 'Change the number on the BOL', 'Tell the driver to fit a new seal'], a: 0, e: 'A wrong seal can mean tampering. Note it, photograph it and escalate before anything else.' },
        { t: 'scenario', q: 'A driver paid a lumper $250 but lost the receipt. What happens?', o: ['Reimbursement is usually refused without proof', 'The broker pays it from the rate anyway', 'The customer always pays lumpers', 'It gets added to detention instead'], a: 0, e: 'No receipt, no reimbursement. Ask the facility for a copy at once.' }
      ],
      takeaways: ['Arrival, in-door, unloaded and out times decide detention.', 'Lumpers are reimbursed only with a receipt that ties to the load.', 'Note OS&D on the BOL before signing, photograph it and call before leaving.'],
      tips: ['Ask drivers to send a photo of the signed BOL before they leave the dock.', 'When detention starts, notify the customer then, not at billing time.'],
      mistakes: ['Learning about damage only when the POD arrives.', 'Letting a driver leave with refused freight and no instructions.']
    },
    {
      id: 'l2', title: 'Proof of Delivery', minutes: 13,
      objectives: ['Know what a complete proof of delivery shows', 'Check a POD before the load is closed', 'Get missing or bad PODs quickly'],
      body: [
        `The **[[POD]]** (proof of delivery) is the signed document that proves the freight arrived: usually the BOL signed by the receiver. No POD, no invoice: customers won't pay without it, and brokers won't pay carriers without it. A missing or unreadable POD can hold a payment for weeks.`,
        { h: 'What a complete POD shows' },
        { ul: [
          'The right load: BOL, PO or load number that matches your file',
          'Every page, readable, not cut off',
          'The receiver\'s signature, printed name, date and time',
          'The piece count received',
          'Any exceptions written on it: shortage, damage, seal notes',
          'In and out times, when the facility writes them'
        ] },
        { h: 'Clean or exception' },
        { table: { head: ['Type', 'What it means', 'What you do'], rows: [
          ['Clean POD', 'Signed with no notes: everything arrived as listed', 'Attach and send to billing'],
          ['Exception POD', 'Signed with notes, such as "2 cartons damaged"', 'Attach, tell the customer, and flag the exception to whoever handles claims'],
          ['Bad POD', 'Unsigned, wrong load, missing pages or unreadable', 'Send back for a fix the same day']
        ] } },
        { h: 'Getting it fast' },
        `Ask for the POD in your after-delivery call. Most drivers can photograph or scan it in an app; some receivers email it. Aim for the same day. If it hasn't arrived by the next morning, chase the carrier, and if the driver has lost it, ask the receiver for their signed copy.`,
        { callout: { kind: 'tip', title: 'Check before you send', text: 'Read the POD before forwarding it. A photo of the wrong page, a missing signature or a damage note you didn\'t know about is far easier to fix the day it happens than a month later when the invoice is disputed.' } },
        { callout: { kind: 'info', title: 'On the carrier side', text: 'Brokers usually start the payment clock when they receive your invoice with a POD they can accept. Quick-pay options often depend on it too. A clear, complete POD sent the same day is money in the bank sooner.' } }
      ],
      example: { title: 'The POD that hid a note', text: 'A driver sent the POD for load 88702 as a photo of the first page only. Pat asked for page 2 before forwarding it. Page 2 had the receiver\'s note: "1 pallet short, subject to count". Pat told the customer that day, and the shipper found the pallet still on its dock. Without page 2, the customer would have short-paid the invoice weeks later and nobody would have known why.' },
      practical: { title: 'Check the POD', blocks: [
        { exercise: { type: 'classify', prompt: 'Is this POD ready for billing?', categories: ['Ready to bill', 'Send back for a fix', 'Exception to report'], items: [
          { text: 'Signed, dated, printed name, matching BOL number, no notes', answer: 'Ready to bill', why: 'A clean POD that matches the file.' },
          { text: 'Signed and dated, but the BOL number belongs to another load', answer: 'Send back for a fix', why: 'The wrong document can\'t support this invoice.' },
          { text: 'Signed, with "3 cartons wet" written by the receiver', answer: 'Exception to report', why: 'Damage notes must reach the customer and the claims process.' },
          { text: 'Clear photo of page 1 of 2, page 2 missing', answer: 'Send back for a fix', why: 'Missing pages can hide notes or signatures.' },
          { text: 'Signed with "seal broken on arrival" noted', answer: 'Exception to report', why: 'A seal note may mean tampering and must be escalated.' },
          { text: 'Readable, signed, dated, piece count matches, in and out times written', answer: 'Ready to bill', why: 'Complete, with times that back up any detention.' }
        ] } },
        { exercise: { type: 'choose', prompt: 'The POD photo is blurry and the signature can\'t be read. What do you do?', options: [
          { text: 'Send it to billing; they can decide', correct: false, why: 'Billing will only send it back, and the payment waits longer.' },
          { text: 'Ask the driver for a clear photo today, or the receiver for their copy', correct: true, why: 'Fixing it the same day is fastest, while the paper is still with the driver.' },
          { text: 'Type the receiver\'s name on it yourself', correct: false, why: 'Editing a POD is falsifying a document.' },
          { text: 'Close the load: the truck delivered', correct: false, why: 'Without a usable POD the load can\'t be billed.' }
        ] } },
        { exercise: { type: 'extract', prompt: 'Read the POD and fill in the fields.', sourceLabel: 'Signed BOL 66120 · page 1 of 1', source: 'Consignee: Lakeview DC, Nashville TN\nReceived 22 pallets in good order except as noted.\nNote: 1 pallet damaged, refused.\nSigned: J. Ortiz   Date: 05/14   Time out: 17:35', fields: [
          { label: 'Pallets refused', accept: ['1', 'one'] },
          { label: 'Name of the person who signed', accept: ['J. Ortiz', 'Ortiz', 'J Ortiz'] },
          { label: 'Time out', accept: ['17:35'] }
        ] } },
        { exercise: { type: 'multi', prompt: 'What do you check before forwarding a POD? Select all that apply.', options: [
          { text: 'The BOL or load number matches your load', correct: true, why: 'The wrong document can\'t support the invoice.' },
          { text: 'All pages are there and readable', correct: true, why: 'Notes often hide on later pages.' },
          { text: 'Signature, printed name and date', correct: true, why: 'They prove who received the freight and when.' },
          { text: 'That the driver looks happy in the photo', correct: false, why: 'Nothing about the driver belongs on a POD check.' },
          { text: 'That the rate is written on it', correct: false, why: 'Rates don\'t appear on a POD and aren\'t needed.' }
        ] } }
      ] },
      check: [
        { t: 'mc', q: 'Why does a missing POD matter so much?', o: ['Without it the load usually can\'t be billed or paid', 'It is only needed for hazmat loads', 'Drivers lose pay points', 'The ELD can\'t close the trip'], a: 0, e: 'The POD proves delivery: customers pay on it, and carriers get paid on it.' },
        { t: 'tf', q: 'A POD with a damage note should be forwarded without telling anyone, since it is signed.', a: false, e: 'An exception POD means the customer and the claims process need to know now.' },
        { t: 'mc', q: 'When should you aim to have the POD?', o: ['The same day as delivery', 'Within a month', 'When billing asks', 'Before pickup'], a: 0, e: 'Same day, while the paper is still with the driver and easy to fix.' },
        { t: 'scenario', q: 'The driver lost the signed BOL. What is your best move?', o: ['Ask the receiver for their signed copy', 'Write a new BOL and sign it yourself', 'Bill without a POD', 'Ask the shipper to sign it'], a: 0, e: 'The receiver usually keeps a signed copy. Never create or sign one yourself.' }
      ],
      takeaways: ['No POD, no invoice, no payment.', 'Check the number, pages, signature, name, date and notes before forwarding.', 'Exceptions go to the customer and claims at once; bad PODs get fixed the same day.'],
      tips: ['Ask for the POD on the after-delivery call, while the driver still has it in hand.', 'Name POD files with the load number so billing finds them.'],
      mistakes: ['Forwarding a POD without reading it.', 'Waiting a week to chase a missing POD.']
    },
    {
      id: 'l3', title: 'Closing the Load and Handover', minutes: 13,
      objectives: ['Close a load with everything billing needs', 'Write load notes that tell the story without a phone call', 'Hand over open loads so nothing is dropped at shift change'],
      body: [
        `A load is finished when someone who never touched it can bill it, pay the carrier and answer a customer question from the file alone.`,
        { h: 'The close checklist' },
        { ul: [
          'POD received, checked and attached',
          'Accessorials documented: detention times, lumper receipts, layover or TONU notes',
          'OS&D reported and a claim started if needed',
          'Customer told: delivered, with the POD',
          'Tracking stopped for the driver',
          'Carrier invoice matches the rate confirmation and any approved extras'
        ] },
        { h: 'Load notes' },
        `Notes are the memory of the load. Write them as facts with a time and a source, short enough to read in a minute. Write as if the customer, the carrier and a claims adjuster will all read them one day, because they might.`,
        { compare: { yes: { title: 'Good note', items: ['"11:20 driver: 2 pallets crushed, noted on BOL, photos received"', '"11:35 customer (Ana): return both to shipper"', '"11:40 carrier dispatch emailed return instructions"'] }, no: { title: 'Weak note', items: ['"Driver messed up again"', '"Damage, sorted"', '"Talked to everyone"'] } } },
        { h: 'Handover at shift change' },
        `List open loads by risk, highest first. For each one write the status, the **next action, by when, and who owns it**. A handover the next person can act on without calling you is the goal.`,
        { msg: { kind: 'note', title: 'Handover · 18:00', text: '1. Load 88452: at receiver for 18:00 appt # 77310. Call driver 18:30 for unload status; detention notified to customer at 17:55.\n2. Load 88520: tracking quiet since 16:40, last at a truck stop, driver on 10-hour break until 03:00. Check ping at 03:30.\n3. Load 88702: delivered, POD page 2 requested from driver. Chase at 08:00 if not in.' } },
        { callout: { kind: 'info', title: 'On the carrier side', text: 'Your close also starts your own invoice. Send the invoice to the broker with the POD and every receipt in one package; missing pieces are the most common reason carrier payments are delayed.' } }
      ],
      example: { title: 'The night nobody called', text: 'Pat finished at 18:00 with three open loads and wrote the handover above. Jordan, on the night desk, worked straight from it: confirmed the 18:00 unload, saw load 88520\'s ping move at 03:10, and chased the missing POD page at 08:00. Nobody phoned Pat at home, and nothing was dropped.' },
      practical: { title: 'Close it out', blocks: [
        { exercise: { type: 'order', prompt: 'Put the closing steps in order.', items: [
          'Receive and check the POD',
          'Document detention, lumper and other extras with receipts',
          'Report any OS&D and start a claim if needed',
          'Tell the customer it delivered and send the POD',
          'Stop tracking and match the carrier invoice to the rate confirmation'
        ] } },
        { exercise: { type: 'classify', prompt: 'Should this note stay as written?', categories: ['Keep as written', 'Rewrite: opinion', 'Rewrite: no time or source'], items: [
          { text: '"11:20 driver: 2 pallets crushed, noted on BOL, photos received"', answer: 'Keep as written', why: 'Fact, time and source, in one line.' },
          { text: '"Driver messed up again"', answer: 'Rewrite: opinion', why: 'Blame without facts helps nobody and may be read by the carrier or a claims adjuster.' },
          { text: '"Damage sorted with customer"', answer: 'Rewrite: no time or source', why: 'Who agreed what, and when? Nobody can check it later.' },
          { text: '"14:05 receiver (gate): truck checked in, door 7"', answer: 'Keep as written', why: 'It names the time, the source and the fact.' },
          { text: '"Carrier is useless, never answers"', answer: 'Rewrite: opinion', why: 'Record the missed calls with times instead.' },
          { text: '"POD received"', answer: 'Rewrite: no time or source', why: 'When, and from whom? Add both.' }
        ] } },
        { exercise: { type: 'choose', prompt: 'Which handover line can the next person act on?', options: [
          { text: '"88520 might be an issue, keep an eye on it."', correct: false, why: 'No status, no action and no time.' },
          { text: '"88520: driver on 10-hour break until 03:00. Check the ping at 03:30; if it hasn\'t moved, call carrier dispatch."', correct: true, why: 'Status, action, time and the next step if it goes wrong.' },
          { text: '"Lots going on tonight, see my emails."', correct: false, why: 'The next person has to dig through your inbox.' },
          { text: '"Call me if anything comes up."', correct: false, why: 'A handover should mean nobody has to call you.' }
        ] } },
        { exercise: { type: 'multi', prompt: 'What must be in the file before the load is closed? Select all that apply.', options: [
          { text: 'A checked POD', correct: true, why: 'Billing can\'t invoice without it.' },
          { text: 'Receipts for lumper or other paid extras', correct: true, why: 'Extras are reimbursed only with proof.' },
          { text: 'Detention times, if detention is billed', correct: true, why: 'Times prove the charge.' },
          { text: 'The driver\'s personal phone history', correct: false, why: 'Not needed and private.' },
          { text: 'Your opinion of the receiver', correct: false, why: 'Opinions don\'t support a bill.' }
        ] } }
      ] },
      check: [
        { t: 'mc', q: 'When is a load really finished?', o: ['When the truck is empty and leaves the dock', 'When billing can invoice it from the file alone', 'When the customer stops calling about it', 'When the driver reaches home or the next load'], a: 1, e: 'Closed means POD, extras and notes are complete enough to bill and pay without asking anyone.' },
        { t: 'mc', q: 'What does every handover line need?', o: ['Status, next action, by when and who', 'The carrier\'s rate', 'The customer\'s mood', 'A list of everything that went well'], a: 0, e: 'The next person needs to know what to do and when.' },
        { t: 'tf', q: 'Load notes may be read by customers, carriers or claims adjusters, so they should be facts with times and sources.', a: true, e: 'Write every note as if someone outside your desk will read it.' }
      ],
      takeaways: ['Closed means billable from the file alone.', 'Notes are facts with a time and a source.', 'Hand over by risk: status, next action, by when, who.'],
      tips: ['Close loads the same day they deliver when you can.', 'Keep a handover template and fill it in through the day, not at 17:59.'],
      mistakes: ['Writing blame into load notes.', 'Handing over "keep an eye on it" instead of a next action.']
    }
  ]
};

const TRACKING = {
  id: 'tracking', dept: 'operations', tier: 'Beginner', label: 'Track & Trace Beginner',
  level: 'Track & Trace Beginner', title: 'The Tracking Desk', short: 'Track & Trace Beginner',
  icon: 'pin', color: 'var(--track-operations)', certTitle: 'Track & Trace Certified',
  summary: 'For new track and trace agents at brokers, 3PLs and carriers: follow every load from dispatch to proof of delivery, run short safe check calls, read tracking data, build honest ETAs, handle appointment changes, keep customers informed and close the load with clean paperwork.',
  outcomes: [
    'Follow a load through every milestone and record each one with a time and a source',
    'Run check calls that are short, safe and useful',
    'Read tracking pings and geofence alerts and know when not to trust them',
    'Build ETAs that respect hours of service, and handle appointment changes in writing',
    'Send customer updates that deliver bad news early, with a plan',
    'Collect and check proof of delivery and hand the load to billing complete'
  ],
  modules: [
    {
      id: 'm1', title: 'The Tracking Desk', summary: 'What track and trace does, check calls that work, and reading tracking data.',
      lessons: [
        {
          id: 'l1', title: 'What the Tracking Desk Does', minutes: 14,
          objectives: ['Explain what track and trace does on the broker side and on the carrier side', 'Name the milestones of a load from dispatch to proof of delivery', 'Know who you talk to on a load and what each of them needs'],
          body: [
            `Every load carries promises: a pickup time, a delivery time, and the right freight arriving in good condition. **Track and trace** (T&T) keeps those promises visible. You know where every load is, you spot trouble before it becomes a missed appointment, you tell the right people, and you collect the paperwork that proves the job was done.`,
            `In most brokers and 3PLs, T&T is its own desk: the sales or carrier team books the load, then hands it to T&T to watch from dispatch to proof of delivery. In many carriers the same work is done by dispatchers or customer service. The skills are the same; what you can see and control is different.`,
            { h: 'Two seats, one job' },
            { table: { head: ['', 'Broker or 3PL tracking desk', 'Carrier tracking desk'], rows: [
              ['Whose truck', 'Another company\'s truck and a driver you have usually never met', 'Your own trucks and drivers'],
              ['How you see it', 'A tracking link the driver accepts, a location feed the carrier shares, and calls', 'Your own ELD and telematics map, plus calls and in-cab messages'],
              ['Who you report to', 'Your customer, the shipper', 'Your customer, or the broker who gave you the load'],
              ['What you control', 'Nothing on the truck directly: you work through the carrier\'s dispatcher', 'Dispatch decisions, inside the hours and safety rules']
            ] } },
            { h: 'The milestones of a load' },
            `A milestone is a point in the load that someone cares about. Each one gets a **time** and a **source** in your notes: "Arrived shipper 07:48 (driver call)" is worth far more later than "arrived".`,
            { ol: [
              '**Dispatched**: rate confirmation signed, driver name, phone, truck and trailer numbers, tracking on',
              '**At pickup**: arrival time at the shipper',
              '**Loaded**: out time, bill of lading (BOL) number, seal number, piece count and weight',
              '**In transit**: location updates and the ETA',
              '**At delivery**: arrival time at the receiver',
              '**Delivered (empty)**: out time and any problems at the dock',
              '**POD received**: signed proof of delivery checked and attached; the load can be closed and billed'
            ] },
            { h: 'Who you talk to' },
            { table: { head: ['Who', 'What they need from you', 'What you need from them'], rows: [
              ['Customer (shipper)', 'Honest ETAs, early warning of problems, the POD', 'Appointment details, PO numbers, site rules'],
              ['Carrier dispatcher', 'Load details and every change, in writing', 'Driver details, locations, problems as they happen'],
              ['Driver', 'Clear instructions and short calls at safe times', 'Times, the BOL and seal numbers, problems at the dock'],
              ['Receiver', 'Notice of a late or early truck', 'Check-in, in-door and out times'],
              ['Billing', 'A complete file: POD, receipts, documented times', 'Questions answered fast so the invoice goes out']
            ] } },
            { callout: { kind: 'info', title: 'On the carrier side', text: 'You see your own trucks on the ELD map, so you call less for location. Customers and brokers still expect the same milestone updates, and the broker on the load may ask your driver to accept its tracking link. Treat the broker\'s tracking rules as part of the job: many brokers score carriers on them when they choose who gets the next load.' } },
            { callout: { kind: 'warning', title: 'What the tracking desk never does', text: 'You don\'t drive the load or plan the driver\'s hours. Never ask a driver to skip a break, to drive faster or to answer messages while driving. If a customer pushes for that, the answer is no, with an honest new ETA.' } }
          ],
          example: { title: 'One load, seven milestones', text: 'Northbeam Logistics, a fictional broker, books a dry van load from Dayton OH to Nashville TN with Red Mesa Transport. Pat on the tracking desk logs: dispatched 06:10 (driver Sam, truck 412, trailer 5309, tracking link accepted); at shipper 07:48; loaded 09:05 (BOL 66120, seal 448812, 22 pallets); ETA 16:30 CT after the driver\'s break; at receiver 16:20; empty 17:35; POD received 17:50. The customer got three short emails: loaded, ETA confirmed at midday, delivered with the POD attached. Nothing surprised anyone.' },
          practical: { title: 'Follow the load', blocks: [
            { exercise: { type: 'order', prompt: 'Put the milestones of a load in order.', items: [
              'Dispatched: driver, truck, trailer and tracking confirmed',
              'Arrived at the shipper',
              'Loaded: out time, BOL, seal and piece count recorded',
              'In transit with ETA updates',
              'Arrived at the receiver',
              'Delivered and empty',
              'POD received, checked and attached'
            ] } },
            { exercise: { type: 'classify', prompt: 'Who needs this first?', categories: ['Customer', 'Carrier dispatcher', 'Billing'], items: [
              { text: 'A new ETA after a late pickup', answer: 'Customer', why: 'The customer plans the receiving dock around your ETA, so they need the change first.' },
              { text: 'A new delivery address the customer just sent', answer: 'Carrier dispatcher', why: 'The carrier has to route the driver to the new address, in writing, before they get there.' },
              { text: 'A signed POD noting 2 hours of detention', answer: 'Billing', why: 'Billing needs the documented times to charge detention and pay the carrier correctly.' },
              { text: 'The delivery appointment number', answer: 'Carrier dispatcher', why: 'The driver needs the number to check in at the receiver, so it goes to the carrier.' },
              { text: 'A lumper receipt from the receiver', answer: 'Billing', why: 'Receipts back up the reimbursement and the charge to the customer.' },
              { text: 'Confirmation the load is picked up, with the seal number', answer: 'Customer', why: 'Customers want to know their freight is moving and sealed as agreed.' }
            ] } },
            { exercise: { type: 'choose', prompt: 'The customer says: "Tell the driver to skip the break so we get it before 15:00." What do you do?', options: [
              { text: 'Pass the request to the carrier\'s dispatcher and let them decide', correct: false, why: 'Passing on a request to break the hours rules still puts pressure on the driver.' },
              { text: 'Explain that the driver must take the break, and give the honest ETA with options', correct: true, why: 'The 30-minute break is required after 8 hours of driving (49 CFR 395.3). Your job is an honest ETA, not a faster driver.' },
              { text: 'Call the driver directly and ask them to keep driving if they feel fine', correct: false, why: 'Asking a driver to skip a required break is coercion, whoever asks.' },
              { text: 'Promise 15:00 now and explain the delay later', correct: false, why: 'A promise you know is false turns a small delay into lost trust.' }
            ] } },
            { exercise: { type: 'multi', prompt: 'The driver calls: "Loaded." What do you record? Select all that apply.', options: [
              { text: 'The time the truck left the shipper', correct: true, why: 'Out times prove detention and start the transit clock.' },
              { text: 'The BOL number and the seal number', correct: true, why: 'Both tie the freight to the paperwork and show whether the load was opened.' },
              { text: 'The piece count and the weight', correct: true, why: 'Counts and weight let you spot shortages at delivery.' },
              { text: 'The driver\'s home address', correct: false, why: 'Personal details have no place in load notes and aren\'t needed.' },
              { text: 'What the carrier is paid for the load', correct: false, why: 'Rates aren\'t a milestone, and notes may be seen by customers.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'Which milestone note is most useful later?', o: ['"Arrived"', '"Arrived shipper 07:48 (driver call)"', '"Driver says they are there now"', '"At pickup, all on time"'], a: 1, e: 'A time and a source let anyone check detention or a dispute weeks later.' },
            { t: 'mc', q: 'On a broker\'s tracking desk, how do you usually see where a truck is?', o: ['Through a link or feed the carrier accepts, plus calls', 'By logging in to the carrier\'s ELD with its password', 'By asking the shipper to watch for the truck', 'Only when the driver sends the POD at the end'], a: 0, e: 'Brokers see what the carrier agrees to share: a tracking link, a location feed, and check calls.' },
            { t: 'tf', q: 'A broker\'s tracking agent may ask a carrier\'s driver to skip a required break if the customer is upset.', a: false, e: 'No one may pressure a driver to break the hours rules. Give the customer an honest ETA instead.' },
            { t: 'scenario', q: 'The load delivered at 15:10, but no POD has come in. Where is the load?', o: ['Closed, because it delivered on time', 'Open until the POD is received and checked', 'With billing, who will ask for the POD later', 'Closed if the driver says the receiver signed'], a: 1, e: 'Delivered is not done. Billing needs a checked POD before the load can be closed.' }
          ],
          takeaways: ['Track and trace keeps every promise on a load visible, from dispatch to the POD.', 'Record each milestone with a time and a source.', 'Brokers work through the carrier; carriers dispatch their own drivers. Neither pressures a driver.'],
          tips: ['Keep a milestone checklist on screen and tick it off for every load.', 'When you take over a load, read the notes from the bottom up: the latest update first.'],
          mistakes: ['Marking a load closed at delivery, before the POD is in.', 'Writing "on time" instead of the actual time.']
        },
        {
          id: 'l2', title: 'Check Calls That Work', minutes: 15,
          objectives: ['Plan check calls around the points of a load that matter', 'Keep calls safe and legal: never while the driver is handling the phone and driving', 'Ask questions that get facts, and record each call so anyone can pick up the load'],
          body: [
            `A **check call** is a short, planned contact with the driver or the carrier's dispatcher to confirm where the load is and whether anything has changed. Tracking apps cut the number of calls, but they don't replace them: a dot on a map can't tell you that the shipper is three pallets short.`,
            { h: 'When to call' },
            { table: { head: ['Moment', 'What you confirm'], rows: [
              ['After dispatch', 'Driver name and phone, truck and trailer numbers, tracking accepted'],
              ['At pickup', 'Arrived, checked in, any wait'],
              ['After loading', 'Out time, BOL and seal numbers, pieces and weight'],
              ['Start of each travel day', 'Where the driver is after their break, plan and ETA for the day'],
              ['Before the delivery appointment', 'On time or not, with enough notice to act'],
              ['After delivery', 'Out time, problems at the dock, POD sent'],
              ['Any time', 'Tracking goes quiet, or the ETA slips past the appointment']
            ] } },
            { h: 'Safety first' },
            { callout: { kind: 'warning', title: 'Phones and driving', text: 'Federal rules ban texting and holding a mobile phone while driving a truck (49 CFR 392.80 and 392.82), and carriers must not allow or require it. Ask the carrier how its drivers like to be reached. If a driver picks up while driving, ask them to call back when they are parked. Never send a message that needs an answer right now.' } },
            { h: 'A good call and a weak call' },
            { tabs: [
              { label: 'Good call', body: [{ dialog: [
                ['Pat (T&T)', 'Hi Sam, Pat with Northbeam on load 88213, Dayton to Nashville. Are you parked?'],
                ['Sam (driver)', 'Yeah, at the fuel island.'],
                ['Pat (T&T)', 'Thanks. Where exactly are you?'],
                ['Sam (driver)', 'Truck stop at Florence, Kentucky.'],
                ['Pat (T&T)', 'What time do you expect to get to the receiver?'],
                ['Sam (driver)', 'I need my 30-minute break here, so about 16:30 Central.'],
                ['Pat (T&T)', 'Anything with the load or the truck I should know about?'],
                ['Sam (driver)', 'Shipper put the seal on after I signed, so I wrote the number on my copy: 448812.'],
                ['Pat (T&T)', 'Matches what I have. Appointment is 17:00, door 12, use gate B. I\'ll check in at 15:00. Safe driving.']
              ] }] },
              { label: 'Weak call', body: [{ dialog: [
                ['T&T', 'Hey, where you at?'],
                ['Driver', 'On 75.'],
                ['T&T', 'Cool, you good?'],
                ['Driver', 'Yep.']
              ] }, { ul: ['No safe-time check: the driver may be driving', 'No exact location and no ETA', '"You good?" invites "yep", not facts', 'No next contact agreed'] }] }
            ] },
            { h: 'Ask questions that get facts' },
            `"Any issues?" gets "no". "What did the shipper say about the pallet count?" gets facts. Ask for numbers, read the important ones back, and agree the next contact before you hang up.`,
            { h: 'Write it down' },
            `Every call becomes a note: **time, who, where, ETA, issues, next contact**. Example: "13:20 call Sam (driver), parked Florence KY, ETA receiver 16:30 CT after 30-min break, seal 448812 confirmed, no issues. Next check 15:00." The next person on the desk can act on it without calling anyone.`,
            { callout: { kind: 'info', title: 'On the carrier side', text: 'Your ELD already shows where your trucks are, so routine "where are you" calls can stop. Keep calls and in-cab messages for the plan, problems and anything the map can\'t show. Drivers should read and answer in-cab messages only when stopped, and your messages should say so by not asking for an instant reply.' } }
          ],
          example: { title: 'The call that found the shortage', text: 'Tracking showed load 88301 leaving the shipper on time, so the map said "all good". Pat still made the after-loading call and asked, "How many pallets did you sign for?" The driver said 20; the order was for 24. Pat called the customer before the truck left town. The shipper had four pallets still on the dock; the driver went back for them and the load delivered complete, one hour later than planned instead of a short delivery and a claim.' },
          practical: { title: 'Run the call', blocks: [
            { exercise: { type: 'choose', prompt: 'You call a driver for an ETA. They answer, and you can hear they are on the highway. What do you do?', options: [
              { text: 'Ask your questions quickly so the call is short', correct: false, why: 'A short call still has the driver handling the phone while driving. Wait until they are parked.' },
              { text: 'Ask them to call back when they are parked, and note the time', correct: true, why: 'Safety and the phone rules (49 CFR 392.80 and 392.82) come before your update.' },
              { text: 'Text the questions instead so they can answer at a red light', correct: false, why: 'Texting while driving is banned, including when stopped in traffic.' },
              { text: 'Ask the dispatcher to message the driver to pull over now', correct: false, why: 'Rushing a driver to pull over for a routine update creates its own risk. Let them stop when it is safe.' }
            ] } },
            { exercise: { type: 'order', prompt: 'Put the parts of a check call in order.', items: [
              'Say who you are and which load, and check it is a safe time',
              'Ask where the driver is now',
              'Ask for the ETA and what it is based on',
              'Ask about the load, the truck and anything that changed',
              'Give any new instructions and read back key numbers',
              'Agree the next contact and write the note'
            ] } },
            { exercise: { type: 'classify', prompt: 'Is this call note ready to file, or what is missing?', categories: ['Ready to file', 'Needs an ETA', 'Needs a location'], items: [
              { text: '14:05 Sam (driver) parked Lexington KY, ETA receiver 16:30 CT, no issues. Next check 15:30.', answer: 'Ready to file', why: 'It has time, who, where, ETA, issues and the next contact.' },
              { text: '14:05 Sam (driver) parked Lexington KY, no issues. Next check 15:30.', answer: 'Needs an ETA', why: 'Without an ETA nobody can tell whether the appointment is safe.' },
              { text: '14:05 Sam (driver), ETA receiver 16:30 CT, no issues. Next check 15:30.', answer: 'Needs a location', why: 'Without a location the ETA can\'t be checked against the map or the miles left.' },
              { text: '09:10 Lee (driver) at shipper door 4, loading started, expects out 10:30. Call after loading.', answer: 'Ready to file', why: 'For a truck at the dock, the expected out time is the ETA that matters, and the next contact is set.' },
              { text: '18:40 Lee (driver), stopping for 10-hour break, ETA receiver tomorrow 07:15 ET. Next check 06:30.', answer: 'Needs a location', why: 'Where the driver parks for the night decides whether 07:15 is realistic.' },
              { text: '11:50 Dana (carrier dispatch) says truck in Ohio, running behind. Next check 13:00.', answer: 'Needs an ETA', why: '"Running behind" is not a time. Ask for the new ETA so the customer can be told.' }
            ] } },
            { exercise: { type: 'multi', prompt: 'Which questions get facts rather than "yes" or "no"? Select all that apply.', options: [
              { text: '"How many pallets did you sign for?"', correct: true, why: 'A number can be checked against the order right away.' },
              { text: '"What time do you expect to arrive, and where will you take your break?"', correct: true, why: 'It gets the ETA and the plan behind it.' },
              { text: '"What seal number did the shipper put on?"', correct: true, why: 'You can compare it with the BOL and the shipper\'s record.' },
              { text: '"Everything good?"', correct: false, why: 'It invites "yep" and hides problems.' },
              { text: '"You\'ll make it on time, right?"', correct: false, why: 'A leading question pushes the driver toward the answer you want.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'Which moment most needs a check call even when the tracking map looks fine?', o: ['Right after loading, to confirm pieces, BOL and seal', 'Every 30 minutes while the truck is moving on the road', 'When the customer phones to ask where the truck is', 'At the end of your shift, to tidy up the notes'], a: 0, e: 'The map shows movement, not what was loaded. The after-loading call catches shortages and seal problems early.' },
            { t: 'tf', q: 'It is fine to text a driver a question that needs an answer right away, as long as the message is short.', a: false, e: 'Texting while driving is banned (49 CFR 392.80). Don\'t send messages that push a driver to answer while driving.' },
            { t: 'mc', q: 'Which call note can the next person act on?', o: ['"Talked to the driver, all fine, will check again later"', '"13:20 Sam, Florence KY, ETA 16:30 CT, next 15:00"', '"Driver somewhere in KY, should be OK for the appointment"', '"Call back later, driver busy, ETA probably unchanged"'], a: 1, e: 'Time, who, where, ETA, issues and next contact: nothing left to guess.' },
            { t: 'scenario', q: 'A driver says "no issues" quickly on every call. What is the better habit?', o: ['Stop calling, since nothing ever goes wrong', 'Ask specific questions about counts, seals and timing', 'Ask the dispatcher to replace the driver', 'Call twice as often to catch them out'], a: 1, e: 'Specific questions get specific answers; "any issues?" invites a reflex "no".' }
          ],
          takeaways: ['Plan calls around the moments that matter: loading, each travel day, before delivery and after.', 'Never make a driver handle a phone while driving.', 'Ask for numbers and read them back; note time, who, where, ETA, issues and next contact.'],
          tips: ['Open every call with the load number and the lanes: drivers carry more than one load a week.', 'Set the next check time before you hang up, and put it in your task list.'],
          mistakes: ['Skipping the after-loading call because tracking shows the truck moving.', 'Ending a call without agreeing when you will talk next.']
        },
        {
          id: 'l3', title: 'Reading Tracking Data', minutes: 15,
          objectives: ['Tell the main tracking sources apart and what each can show', 'Judge how fresh and how exact a location is before you use it', 'Use geofence alerts without trusting them blindly'],
          body: [
            `Most loads today are followed by data as well as calls. Each source shows something different, and each can mislead you if you don't know how it works.`,
            { table: { head: ['Source', 'How it works', 'Watch for'], rows: [
              ['Driver phone app', 'The driver accepts a tracking link for the load; the app reports the phone\'s location', 'Needs the driver\'s consent and a running app; dead batteries, no signal or a closed app stop it'],
              ['ELD or telematics feed', 'The carrier connects its ELD provider to the broker\'s tracking system for the load', 'Shows the truck, not the trailer. The ELD rule only requires location to about a 1-mile radius while on duty and a record at least every 60 minutes of driving; feeds often update more often'],
              ['Trailer tracker', 'A device on the trailer reports its location', 'Shows the trailer, not who is pulling it: useful for drop trailers and yards'],
              ['Check call or message', 'The driver or dispatcher tells you', 'Slow, but the only source that tells you why something is happening']
            ] } },
            { h: 'How old is the dot?' },
            `Every position has a timestamp. A position from three hours ago is a guess, not a location. Check the **ping time** before you quote an ETA or tell a customer where their freight is.`,
            { table: { head: ['Last ping', 'What it usually means', 'What you do'], rows: [
              ['Minutes ago', 'Live data', 'Use it'],
              ['Up to about 2 hours, at a truck stop', 'Often a break or a 10-hour rest the plan expects', 'Check it against the plan; no call needed if it fits'],
              ['Hours ago, with no planned stop', 'Tracking problem, or a truck that isn\'t where it should be', 'Contact the driver or the carrier now']
            ] } },
            { callout: { kind: 'tip', title: 'Your company sets the clock', text: 'The times in the table are examples. Many desks set their own rule, such as "no ping for 60 minutes while the truck should be moving means a call". Learn your desk\'s rule and follow it every time.' } },
            { h: 'Geofences' },
            `A **[[Geofence|geofence]]** is a virtual boundary drawn around a place. When a truck crosses it, the system logs "arrived" or "departed". Geofences save a lot of calls, but they have limits:`,
            { ul: [
              'A truck parked at a truck stop next to the shipper can trigger "arrived" without being checked in',
              'A geofence drawn on the wrong address logs nothing at all',
              '"Departed" means the truck left the area, not that it was loaded correctly',
              'A large geofence makes arrival times early; a small one can miss the truck in a big yard'
            ] },
            `Confirm the milestones that matter for money and claims, **loaded** and **delivered**, with the driver or with documents, not with the geofence alone.`,
            { h: 'Privacy' },
            { callout: { kind: 'warning', title: 'Track the load, not the person', text: 'Driver phone apps ask the driver to agree to tracking, and tracking should end when the load is delivered. Never share a driver\'s live location or phone number with anyone who doesn\'t need it for the load. If a customer asks for live access, share the load status your company allows, not the driver\'s details.' } },
            { callout: { kind: 'info', title: 'On the carrier side', text: 'You own your ELD data and decide what to share. Many carriers share a truck\'s location with a broker only for the length of the load, through an integration. Your ELD also shows the driver\'s hours left, which brokers can\'t see: use it to give ETAs you are sure of, and share the arrival time, not the driver\'s log.' } }
          ],
          example: { title: 'Arrived, but not there', text: 'Load 88240 showed "Arrived receiver 05:52" for an 08:00 appointment. At 08:20 the receiver called: no truck had checked in. The driver was at a truck stop across the road, finishing a 10-hour break that ended at 08:30; the geofence was drawn so wide it covered the truck stop. Pat gave the receiver a real ETA of 08:45, asked whether the appointment could be held, and reported the geofence to the team that maintains locations. From then on Pat checked "arrived" alerts against the plan before telling anyone.' },
          practical: { title: 'Read the screen', blocks: [
            { exercise: { type: 'extract', prompt: 'Read the tracking line and fill in the fields.', sourceLabel: 'Tracking screen · load 88213', source: 'Last ping 13:02 CT · Florence, KY · Speed 0 mph · Source: driver app · Phone battery 14% · Appointment 17:00 CT', fields: [
              { label: 'Time of the last ping', accept: ['13:02', '13:02 CT', '1:02'] },
              { label: 'Source of the location', accept: ['driver app', 'app', 'phone app', 'phone'] },
              { label: 'Speed at the last ping (mph)', accept: ['0', '0 mph'] }
            ] } },
            { exercise: { type: 'choose', prompt: 'On that same screen, the phone battery is at 14% and the truck is stopped. What is the best next step?', options: [
              { text: 'Wait: the truck is stopped, so nothing can go wrong', correct: false, why: 'A dying phone means tracking will stop soon, right when you will need it before delivery.' },
              { text: 'At the next safe contact, ask the driver to charge the phone and confirm the ETA', correct: true, why: 'The driver is parked, so it is a safe moment to fix the tracking before it drops.' },
              { text: 'Mark the load as "tracking lost" and tell the customer', correct: false, why: 'Tracking is still working; alarming the customer now is premature.' },
              { text: 'Switch the load to trailer tracking without telling anyone', correct: false, why: 'You can\'t switch sources the carrier hasn\'t set up, and the team needs to know.' }
            ] } },
            { exercise: { type: 'classify', prompt: 'Which source can tell you this?', categories: ['Driver phone app', 'ELD feed', 'Trailer tracker'], items: [
              { text: 'Where a dropped trailer sits in a customer\'s yard', answer: 'Trailer tracker', why: 'Only a device on the trailer reports it once the truck has left.' },
              { text: 'The truck\'s location even when the driver\'s phone is off', answer: 'ELD feed', why: 'The ELD is wired to the truck, not the phone.' },
              { text: 'The location of the driver\'s phone during the load, after they accept the link', answer: 'Driver phone app', why: 'The app reports the phone, and only with the driver\'s consent.' },
              { text: 'A location that stops when the app is closed or the battery dies', answer: 'Driver phone app', why: 'Phone tracking depends on the phone and the app running.' },
              { text: 'The tractor\'s location as recorded by the device in the cab', answer: 'ELD feed', why: 'That is exactly what the ELD records.' },
              { text: 'Whether a loaded trailer moved overnight with no truck assigned', answer: 'Trailer tracker', why: 'The trailer device keeps reporting when no truck is hooked up.' }
            ] } },
            { exercise: { type: 'multi', prompt: 'A geofence alert says "Arrived receiver". What confirms the truck is really checked in? Select all that apply.', options: [
              { text: 'The driver tells you they are checked in, with a door or a spot number', correct: true, why: 'Check-in details come from the dock, not from the map.' },
              { text: 'The receiver confirms the truck is on its list', correct: true, why: 'The receiver\'s record is what counts for the appointment.' },
              { text: 'The geofence alert on its own', correct: false, why: 'A truck next door can trigger the same alert.' },
              { text: 'The truck\'s speed showing 0 mph', correct: false, why: 'A stopped truck could be anywhere nearby, including a truck stop.' },
              { text: 'The appointment time on the rate confirmation', correct: false, why: 'The plan says when the truck should arrive, not that it did.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'The map shows a truck 40 miles from delivery, but the last ping was 3 hours ago. What do you tell the customer?', o: ['"40 miles out", from the map', 'Nothing until you confirm with the driver', 'Add 3 hours to the old ETA', 'That tracking proves it is nearly there'], a: 1, e: 'A 3-hour-old position is not a location. Confirm before you give an ETA.' },
            { t: 'mc', q: 'Which of these can a trailer tracker show but an ELD feed can\'t?', o: ['The driver\'s hours left in the day and week', 'The trailer\'s location with no truck hooked up', 'The driver\'s phone battery and signal strength', 'The tractor\'s engine fault codes and fuel level'], a: 1, e: 'The ELD follows the truck. A trailer device follows the trailer, even parked in a yard.' },
            { t: 'tf', q: 'A geofence "departed" alert proves the load was loaded correctly.', a: false, e: '"Departed" only means the truck left the area. Confirm the load with the driver and the BOL.' },
            { t: 'scenario', q: 'A customer asks for the driver\'s phone number and live location "to keep an eye on it". What do you do?', o: ['Send both, since it is their freight on the truck', 'Share the load status your company allows, not driver details', 'Refuse to give them any update until delivery', 'Send the driver\'s number, but keep the live location private'], a: 1, e: 'Driver details are private. Share status and ETA through the channels your company allows.' }
          ],
          takeaways: ['Each source shows something different: phone, truck, trailer, or the reason behind it.', 'Check the ping time before you use a position.', 'Geofences save calls but can be wrong; confirm loaded and delivered with people or documents.'],
          tips: ['Sort your board by "time since last ping" at the start of every shift.', 'When a geofence fires early or late, report it so the location can be fixed for everyone.'],
          mistakes: ['Quoting an ETA from a stale position.', 'Sharing a driver\'s phone number with a customer.']
        }
      ]
    },
    TRACKING_M2,
    TRACKING_M3
  ],
  final: { id: 'tracking-final', kind: 'exam', title: 'Track & Trace Beginner Final: A Day on the Tracking Desk', minutes: 25 }
};
TRACKS.push(TRACKING);
