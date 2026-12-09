/* ===========================================================================
   FINAL EXAM VARIANTS — Dispatch (Beginner, Expert).
   Picked at random per attempt. Every case has one fictional document step.
   Hours-of-service numbers follow the US property-carrying rules (11 hours
   driving, 14-hour window, 30-minute break after 8 hours driving, 60/70 hours).
   =========================================================================== */
EXAMS.dispatch.variants = [
  {
    caseTitle: 'The Monday plan',
    intro: 'Monday, 06:00. Two loads need a driver and one driver is nearly out of weekly hours. Plan the day. 75% is required to pass.',
    caseFile: [['Desk', 'Southeast board'], ['Driver', 'Ana, T-720'], ['Cycle', '70 hours / 8 days']],
    steps: [
      { label: 'Hours', title: 'Read the driver\'s hours',
        blocks: [{ doc: { kind: 'Driver hours summary', vendor: 'ELD recap for T-720', vendorSub: 'Printed recap · fictional', no: 'Driver: Ana',
          table: { head: ['Day', 'On duty (h)'], rows: [
            { cells: ['7 days ago', '10'] }, { cells: ['6 days ago', '11'] }, { cells: ['5 days ago', '9.5'] },
            { cells: ['4 days ago', '0'] }, { cells: ['3 days ago', '10'] }, { cells: ['2 days ago', '11'] }, { cells: ['Yesterday', '10'] }
          ] },
          totals: [['Total last 7 days', '61.5 h'], ['Cycle', '70 h in 8 days']],
          foot: [['Last 10-hour break ended', 'Today 05:30']] } }],
        exercise: { type: 'extract', sourceLabel: 'ELD recap', source: 'On duty last 7 days: 61.5 h\nCycle limit: 70 h in 8 days\nFresh 10-hour break ended 05:30 today',
          fields: [
            { label: 'Hours left in the cycle today', accept: ['8.5'] },
            { label: 'Driving hours allowed today by the 11-hour rule', accept: ['11'] }
          ] },
        reveal: [['Cycle left', '8.5 h today']] },
      { label: 'Assign', title: 'Pick the load that fits',
        blocks: [{ p: '**Load A**: 7 hours driving plus 1 hour unloading. **Load B**: 9 hours driving plus 1.5 hours loading and unloading.' }],
        exercise: { type: 'choose', prompt: 'Which load do you give Ana?', options: [
          { text: 'Load A: 8 hours on duty fits inside Ana\'s 8.5 hours left', correct: true, why: 'The 70-hour cycle is the tightest limit today. Load B needs 10.5 hours on duty, which would put Ana over 70.' },
          { text: 'Load B: Ana has 11 hours of driving available today', correct: false, why: 'The 11-hour limit is not the only rule. Ana\'s 70-hour cycle leaves only 8.5 hours of any on-duty time.' },
          { text: 'Either load; the 70-hour rule only counts driving', correct: false, why: 'The 60/70-hour limits count all on-duty time, loading and unloading included.' },
          { text: 'Load B, and Ana can log the unloading as off duty', correct: false, why: 'That would be a false log. Unloading is on duty.' }
        ] },
        reveal: [['T-720', 'Load A']] },
      { label: 'Break', title: 'Plan the break',
        exercise: { type: 'choose', prompt: 'Ana starts driving at 06:30. Road work adds about 2 hours, so the trip now needs 9 hours of driving. When is the 30-minute break due?', options: [
          { text: 'Before 8 hours of driving add up, so by about 14:30 if Ana drives without stopping', correct: true, why: 'The break is required once 8 hours of driving time have built up without a 30-minute interruption. With 9 hours of driving it can no longer be skipped, so plan where to stop before 14:30.' },
          { text: 'After 8 hours on duty, counting from 05:30', correct: false, why: 'The break rule counts driving time, not on-duty time.' },
          { text: 'Not needed, because the load was planned as a 7-hour drive', correct: false, why: 'The rule counts the driving that really happens, not the plan. With 9 hours of driving the break is required.' },
          { text: 'Every 4 hours', correct: false, why: 'That is not the US rule for property carriers.' }
        ] } },
      { label: 'Check call', title: 'Make a useful check call',
        exercise: { type: 'multi', prompt: 'What do you confirm on the midday check call? Select all that apply.', options: [
          { text: 'Current location and ETA to the receiver', correct: true, why: 'Lets you warn the receiver early if the truck is running late.' },
          { text: 'Hours left on the driver\'s clock', correct: true, why: 'With only 8.5 hours in the cycle, delays at the receiver could push the driver over.' },
          { text: 'Any truck or trailer problems', correct: true, why: 'Small problems reported early get fixed before they become breakdowns.' },
          { text: 'Whether Ana can take one more load tonight', correct: false, why: 'There are no cycle hours left for it today. Asking adds pressure for no reason.' }
        ] } },
      { label: 'Late', title: 'Handle a late delivery',
        blocks: [{ dialog: [['Ana', 'Wreck on I-85, traffic stopped. I will be about 90 minutes late for the 13:00 appointment.']] }],
        exercise: { type: 'choose', prompt: 'What do you do first?', options: [
          { text: 'Call the receiver now with the new ETA and ask if they can still take her today; tell the customer too', correct: true, why: 'Receivers plan dock labor. A call before the appointment time often saves the slot; silence often loses it.' },
          { text: 'Tell Ana to make up time once traffic clears', correct: false, why: 'Pressing a driver to speed is unsafe and can count as coercion.' },
          { text: 'Wait to see if she makes it', correct: false, why: 'Once the appointment is missed, the receiver may send her to the back of the line or to tomorrow.' },
          { text: 'Cancel the load', correct: false, why: 'A 90-minute delay is a normal problem to manage, not a reason to cancel.' }
        ] } }
    ]
  },
  {
    caseTitle: 'The wind warning',
    intro: 'Thursday. A new load tender arrives, the weather turns and a truck breaks down. Work the desk. 75% is required to pass.',
    caseFile: [['Desk', 'Mountain board'], ['Trucks', 'T-731, T-744, T-752'], ['Weather', 'High wind watch']],
    steps: [
      { label: 'Tender', title: 'Read the load tender',
        blocks: [{ doc: { kind: 'Load tender', vendor: 'Basin Supply Co.', vendorSub: 'Shipper · fictional', no: 'Tender 5531',
          meta: [['Pickup', 'Thursday 10:00, Salt Lake City UT'], ['Delivery', 'Friday 08:00, Boise ID'], ['Equipment', '53 ft dry van']],
          table: { head: ['Commodity', 'Weight', 'Notes'], rows: [
            { cells: ['Pool chemicals (Class 5.1 oxidizer), placarded', '38,000 lb', 'Hazmat, placards required'] }
          ] } } }],
        exercise: { type: 'extract', sourceLabel: 'Tender 5531', source: 'Pickup: Thu 10:00 Salt Lake City\nDelivery: Fri 08:00 Boise\nCommodity: pool chemicals, Class 5.1 oxidizer, placarded\nWeight: 38,000 lb',
          fields: [
            { label: 'Hazard class', accept: ['5.1'] },
            { label: 'Delivery city', accept: ['boise'] },
            { label: 'Weight (lb)', accept: ['38000'] }
          ] },
        reveal: [['Load', 'Placarded hazmat, 5.1']] },
      { label: 'Fit', title: 'Check the driver fits the load',
        blocks: [{ p: 'T-731: driver has a CDL with no hazmat (H) endorsement. T-744: driver has the H endorsement and 9 hours of driving left. T-752: driver has the H endorsement but is on a 34-hour restart until Friday.' }],
        exercise: { type: 'choose', prompt: 'Who takes the load?', options: [
          { text: 'T-744: has the hazmat endorsement and enough hours', correct: true, why: 'A placarded hazmat load needs a driver with the H endorsement. T-744 is the only one who has it and is available.' },
          { text: 'T-731: closest to the shipper', correct: false, why: 'Without the H endorsement the driver cannot legally haul placarded hazmat.' },
          { text: 'T-752: ask the driver to cut the restart short', correct: false, why: 'A restart broken early does not count, and pressing a driver to skip rest is coercion.' },
          { text: 'Any of them; the shipper handles hazmat rules', correct: false, why: 'The carrier and driver carry their own hazmat duties, including endorsements and placards.' }
        ] },
        reveal: [['Assigned', 'T-744']] },
      { label: 'Wind', title: 'Respond to the wind warning',
        blocks: [{ p: 'The state posts a high wind warning on the I-84 corridor: gusts to 65 mph, light and empty high-profile vehicles warned off. T-731 is running empty on that road.' }],
        exercise: { type: 'choose', prompt: 'What do you tell T-731?', options: [
          { text: 'Park at the next safe place until the warning drops, and update the next customer on the delay', correct: true, why: 'Empty trailers are the most likely to blow over in strong side winds. A few hours parked is far cheaper than a rollover.' },
          { text: 'Keep going but slow down', correct: false, why: 'Speed helps a little, but an empty high-profile trailer can still blow over at 65 mph gusts.' },
          { text: 'Let the driver decide and do not mention the warning', correct: false, why: 'Drivers decide when to stop for safety, but dispatch must share warnings they know about.' },
          { text: 'Take a shortcut on a mountain pass to avoid the corridor', correct: false, why: 'Passes are often windier and have their own warnings. Check, do not guess.' }
        ] },
        reveal: [['T-731', 'Parked at rest area, delay 4 h']] },
      { label: 'Breakdown', title: 'A breakdown on the road',
        blocks: [{ dialog: [['T-752 driver', 'Restart is done Friday morning, but the truck will not start. Battery light and nothing.']] }],
        exercise: { type: 'order', prompt: 'Put your steps in order.', items: [
          'Confirm the driver is safe and where the truck is',
          'Open a breakdown case with maintenance or road service',
          'Check which loads T-752 was planned for',
          'Tell those customers about any delay, or swap in another truck',
          'Update the board with the new ETA'
        ] } },
      { label: 'Home', title: 'Keep a home-time promise',
        blocks: [{ p: 'T-744 was promised home time Saturday. The Boise delivery is Friday 08:00, and a broker offers a high-paying Friday load going away from home.' }],
        exercise: { type: 'choose', prompt: 'What do you do?', options: [
          { text: 'Find a load heading toward home for Friday, or bring T-744 home empty if none pays enough; keep the Saturday promise', correct: true, why: 'Broken home-time promises are a top reason drivers quit. Replacing a driver costs far more than one good load.' },
          { text: 'Take the high-paying load and promise home time next week', correct: false, why: 'Moving the promise breaks trust. Drivers remember who keeps their word.' },
          { text: 'Ask the driver, but make it clear the company needs the load', correct: false, why: 'That pressures the driver while pretending to give a choice.' },
          { text: 'Let the driver get home on their own from Boise', correct: false, why: 'The company promised home time; getting the driver there is dispatch\'s job.' }
        ] } }
    ]
  }
];

EXAMS.dspexpert.variants = [
  {
    caseTitle: 'The log review',
    intro: 'As the dispatch lead you review the week\'s logs and coach a new dispatcher. Each step is scored; 75% is required to pass.',
    caseFile: [['Team', '6 dispatchers, 70 trucks'], ['New dispatcher', 'Jordan, 3 weeks in'], ['Week', '41']],
    steps: [
      { label: 'ELD', title: 'Read the unassigned driving report',
        blocks: [{ doc: { kind: 'Unassigned driving report', vendor: 'ELD system export', vendorSub: 'Weekly report · fictional', no: 'Week 41',
          table: { head: ['Unit', 'Date', 'Time', 'Miles', 'Status'], rows: [
            { cells: ['T-801', 'Mon', '02:10-02:24', '0.4', 'Unassigned'] },
            { cells: ['T-815', 'Tue', '13:00-16:05', '182', 'Unassigned'] },
            { cells: ['T-822', 'Thu', '07:40-07:44', '0.1', 'Unassigned'] }
          ] } } }],
        exercise: { type: 'classify', prompt: 'How do you handle each event?', categories: ['Likely a yard move; confirm and annotate', 'Must be assigned to the driver who drove'], items: [
          { text: 'T-801: 0.4 miles at 02:10', answer: 'Likely a yard move; confirm and annotate', why: 'A short move in the yard. Confirm with the shop or yard team, then annotate who moved it and why.' },
          { text: 'T-815: 182 miles over 3 hours', answer: 'Must be assigned to the driver who drove', why: '182 miles is a real trip. Someone drove it, and that time must be on their log. Leaving it unassigned hides hours.' },
          { text: 'T-822: 0.1 miles at 07:40', answer: 'Likely a yard move; confirm and annotate', why: 'Tiny distance, likely a move at the fuel island or shop. Confirm and annotate.' }
        ] },
        reveal: [['T-815', 'Driver drove without logging in']] },
      { label: 'Talk', title: 'Address the T-815 driving',
        blocks: [{ p: 'The T-815 driver says Jordan said: "Just drive, do not log in, you are close to your 11 hours."' }],
        exercise: { type: 'choose', prompt: 'What do you do?', options: [
          { text: 'Have the driver accept the 3 hours onto their log, check if it caused an hours violation, and meet Jordan the same day: asking a driver to drive off the log is coercion and is not allowed', correct: true, why: 'The record must be corrected, and the cause fixed. Federal rules ban carriers and their staff from pressing drivers to break hours rules.' },
          { text: 'Delete the event so it does not show in an audit', correct: false, why: 'Hiding driving time is falsifying records. It turns a coaching issue into a serious violation.' },
          { text: 'Warn the driver for not logging in', correct: false, why: 'The driver should have logged in, but did not because the dispatcher asked. Fix the cause first.' },
          { text: 'Let it go; Jordan is new', correct: false, why: 'New people learn from what is allowed. Letting it go teaches that hiding hours is fine.' }
        ] },
        reveal: [['Correction', 'Hours added, 1 violation found and reported to safety']] },
      { label: 'Coach', title: 'Coach the new dispatcher',
        exercise: { type: 'multi', prompt: 'What goes into Jordan\'s coaching? Select all that apply.', options: [
          { text: 'How to read each driver\'s hours before offering a load', correct: true, why: 'The problem started with a load planned for a driver without enough hours.' },
          { text: 'What to say when a load cannot fit: tell the customer early and offer options', correct: true, why: 'Jordan felt trapped. Giving them words and options takes the pressure away.' },
          { text: 'That coercion can cost the company fines and the dispatcher their job', correct: true, why: 'Clear consequences help people take a rule seriously.' },
          { text: 'A tip to text drivers instead of calling so nothing is on record', correct: false, why: 'Texts are records too, and hiding instructions is exactly the wrong lesson.' }
        ] } },
      { label: 'Board', title: 'Fix the board process',
        exercise: { type: 'choose', prompt: 'Which process change helps most?', options: [
          { text: 'Show each driver\'s hours left on the dispatch board next to each load offer, and flag any load that does not fit', correct: true, why: 'Puts the right fact in front of the dispatcher at the moment of the decision. Mistakes become hard to make.' },
          { text: 'A monthly reminder email about hours rules', correct: false, why: 'Easy to ignore and arrives long after decisions are made.' },
          { text: 'Ban all loads over 8 hours of driving', correct: false, why: 'Turns away good freight that fits most drivers fine.' },
          { text: 'Let drivers pick their own loads', correct: false, why: 'Interesting idea, but it does not solve hours checks and breaks customer planning.' }
        ] } },
      { label: 'Report', title: 'Report to leadership',
        exercise: { type: 'choose', prompt: 'What do you send the director?', options: [
          { text: 'Facts: one unassigned 182-mile trip, caused by a dispatcher request; log corrected; one violation reported to safety; coaching done; hours now shown on the board', correct: true, why: 'Honest, short, and shows the fix. Leaders need to know about coercion risk even when it is handled.' },
          { text: 'Nothing; it is handled', correct: false, why: 'Coercion and a violation are risks leadership must know about.' },
          { text: 'A note blaming the new dispatcher', correct: false, why: 'The report should show cause and fix, not blame.' },
          { text: 'Only the yard moves, since those were easy', correct: false, why: 'Leaves out the event that matters.' }
        ] } }
    ]
  },
  {
    caseTitle: 'Peak week',
    intro: 'The week before a holiday. More loads than trucks, tired drivers and pushy customers. Lead the desk. 75% is required to pass.',
    caseFile: [['Fleet', '70 trucks, 66 drivers available'], ['Tendered', '410 loads this week'], ['Capacity', 'about 360 loads']],
    steps: [
      { label: 'Tenders', title: 'Choose which loads to accept',
        blocks: [{ doc: { kind: 'Weekly tender summary', vendor: 'Customer tenders', vendorSub: 'Internal board · fictional', no: 'Week 47',
          table: { head: ['Customer', 'Loads', 'Contract', 'Rate vs normal'], rows: [
            { cells: ['A: grocery, dedicated contract', '120', 'Yes, 95% acceptance promised', 'Normal'] },
            { cells: ['B: retail, regular customer', '150', 'Yes, 85% acceptance promised', 'Normal'] },
            { cells: ['C: spot broker loads', '90', 'No', '+40%'] },
            { cells: ['D: new customer trial', '50', 'No', '+10%'] }
          ] } } }],
        exercise: { type: 'classify', prompt: 'How do you treat each customer this week?', categories: ['Cover first', 'Cover what is left', 'Decline most'], items: [
          { text: 'A: grocery, dedicated contract, 95% promised', answer: 'Cover first', why: 'A contract promise. Breaking it risks the whole account.' },
          { text: 'B: retail, regular, 85% promised', answer: 'Cover first', why: 'Also a contract promise; meet the 85% at least.' },
          { text: 'C: spot loads at +40%', answer: 'Cover what is left', why: 'Profitable, but only after promises are kept.' },
          { text: 'D: new trial customer', answer: 'Decline most', why: 'A poor first experience from an overloaded week hurts more than a polite "not this week, next week yes".' }
        ] } },
      { label: 'Math', title: 'Check the plan fits',
        blocks: [{ p: 'Capacity about 360. Customer A: 120 x 95% = 114. Customer B: 150 x 85% = 128 (rounded up).' }],
        exercise: { type: 'extract', sourceLabel: 'Capacity plan', source: 'Capacity: 360 loads\nA promised: 114\nB promised: 128',
          fields: [
            { label: 'Loads left for spot (C) after A and B', accept: ['118'] }
          ] } },
      { label: 'Fatigue', title: 'Handle a tired driver',
        blocks: [{ dialog: [['Driver', 'I have 3 hours left on my clock but I am really tired. I need to stop now.']] }],
        exercise: { type: 'choose', prompt: 'What do you say?', options: [
          { text: '"Stop now. Thanks for telling me. I will move your delivery." Then re-plan the load', correct: true, why: 'Driving while too tired is unsafe and banned, whatever the clock says. Supporting the driver keeps everyone safe and builds trust.' },
          { text: '"You have 3 hours, push through, it is peak week"', correct: false, why: 'Pressing a fatigued driver to drive is dangerous and against federal rules.' },
          { text: '"Drink a coffee and take 15 minutes"', correct: false, why: 'Coffee does not fix real fatigue. The driver asked to stop.' },
          { text: '"Your call, but the customer will be upset"', correct: false, why: 'Adds pressure while pretending to give a choice.' }
        ] } },
      { label: 'Customer', title: 'Push back on a customer',
        blocks: [{ p: 'Customer B calls: "We need 20 more loads this week or we go to another carrier."' }],
        exercise: { type: 'choose', prompt: 'How do you answer?', options: [
          { text: 'Explain you will meet the 85% promised and can add 5 more by moving spot loads; offer the other 15 early next week with a date', correct: true, why: 'Honest, keeps the promise and offers real options. Over-promising would break more loads later.' },
          { text: 'Promise all 20 and figure it out later', correct: false, why: 'You do not have the trucks. Broken promises in peak week hurt the account more than a clear no.' },
          { text: 'Tell them it is not your problem', correct: false, why: 'Rude and risks the account.' },
          { text: 'Ask drivers to skip their breaks to make room', correct: false, why: 'Unsafe and illegal.' }
        ] } },
      { label: 'After', title: 'Review the week',
        exercise: { type: 'choose', prompt: 'What do you do after the peak?', options: [
          { text: 'Measure promises kept per customer, driver hours and fatigue calls, and spot revenue; set next year\'s peak plan from the data', correct: true, why: 'Turns a hard week into better planning, with numbers to back requests for more trucks or drivers.' },
          { text: 'Nothing; peak is over', correct: false, why: 'The same week comes back next year.' },
          { text: 'Reward the dispatcher who moved the most loads', correct: false, why: 'Rewards volume alone and can encourage pressure on drivers.' },
          { text: 'Plan to accept every load next year', correct: false, why: 'Capacity limits did not change.' }
        ] } }
    ]
  }
];
