/* ===========================================================================
   FINAL EXAM VARIANTS — Track & Trace (Beginner).
   Picked at random per attempt. Every case has one fictional document step.
   Hours-of-service numbers follow the US property-carrying rules (11 hours
   driving, 14-hour window, 30-minute break after 8 hours driving).
   =========================================================================== */
EXAMS.tracking.variants = [
  {
    caseTitle: 'The reefer to Atlanta',
    intro: 'Wednesday, 06:30. A refrigerated load of produce runs from Salinas CA to a distribution center near Atlanta GA with a team of two drivers. Track it to delivery. 75% is required to pass.',
    caseFile: [['Load', '89012, reefer set 34°F continuous'], ['Carrier', 'High Desert Haulers (fictional), team drivers'], ['Delivery', 'Fri 06:00 ET, appt # 41177']],
    steps: [
      { label: 'Rate con', title: 'Read the confirmation',
        blocks: [{ doc: { kind: 'Rate confirmation', vendor: 'Northbeam Logistics', vendorSub: 'Broker · fictional', no: 'Load 89012',
          meta: [['Pickup', 'Green Valley Packing, Salinas CA · Wed 08:00 PT'], ['Delivery', 'Peach State DC, Forest Park GA · Fri 06:00 ET, appt # 41177'], ['Equipment', '53\' reefer, 34°F continuous, pre-cool required']],
          blocks: [{ t: 'Tracking', text: 'Tracking link must be accepted before pickup. Check call each morning by 08:00 local.' }, { t: 'Detention', text: '2 hours free, then $50/hour. Notify broker when detention starts.' }] } }],
        exercise: { type: 'extract', sourceLabel: 'Rate confirmation 89012', source: 'Reefer: 34°F continuous, pre-cool required\nDelivery: Fri 06:00 ET, appt # 41177\nDetention: 2 hours free, then $50/hour',
          fields: [
            { label: 'Set temperature (°F)', accept: ['34', '34°F', '34 F'] },
            { label: 'Delivery appointment number', accept: ['41177', '# 41177'] },
            { label: 'Free hours before detention', accept: ['2', '2 hours', '2 h'] }
          ] } },
      { label: 'Pickup', title: 'Pre-cool',
        blocks: [{ dialog: [['Driver (team)', 'At the shipper. Trailer reads 52°F, I just turned the unit on.']] }],
        exercise: { type: 'choose', prompt: 'The rate confirmation requires pre-cooling. What do you do?', options: [
          { text: 'Let them load now; the unit will catch up', correct: false, why: 'Warm trailers warm the produce; pre-cool is required for that reason.' },
          { text: 'Ask the driver to tell the shipper and pre-cool to 34°F before loading, and update the customer if it delays pickup', correct: true, why: 'The requirement protects the freight; a short delay is better than a rejected load.' },
          { text: 'Ask the driver to set 28°F so it cools faster', correct: false, why: 'Setting below the required temperature can freeze produce.' },
          { text: 'Cancel the load', correct: false, why: 'Pre-cooling fixes the problem; cancelling is out of proportion.' }
        ] } },
      { label: 'ETA', title: 'A team ETA',
        exercise: { type: 'choose', prompt: 'About 2,450 miles remain. The team plans about 1,000 miles a day. Which ETA fits the Friday 06:00 ET appointment?', options: [
          { text: 'Thursday night or early Friday ET, with the team taking turns', correct: true, why: 'Two and a half days of team driving from Wednesday morning lands around early Friday.' },
          { text: 'Thursday 12:00 ET, if one driver does most of the driving', correct: false, why: 'One driver can\'t legally drive that much; the team is what makes the run possible.' },
          { text: 'Monday, because each driver needs 10 hours off a day', correct: false, why: 'Teams split driving and rest, so the truck keeps moving while one driver rests.' },
          { text: 'Friday 18:00 ET, to be extra safe', correct: false, why: 'A padded ETA past the appointment would make you reschedule for no reason.' }
        ] } },
      { label: 'Temperature', title: 'An alarm',
        blocks: [{ msg: { kind: 'note', title: 'Reefer alert · Thu 02:10 CT', text: 'Return air 41°F for 25 minutes. Set point 34°F. Unit running.' } }],
        exercise: { type: 'multi', prompt: 'What do you do? Select all that apply.', options: [
          { text: 'Contact the team when it is safe and ask them to check the unit and the doors', correct: true, why: 'A door ajar or a defrost cycle can explain it; the drivers can check.' },
          { text: 'Phone the customer if it doesn\'t recover quickly, and record the readings', correct: true, why: 'Temperature problems are urgent news, and the readings matter for any claim.' },
          { text: 'Ask the carrier whether the unit\'s temperature record can be downloaded at delivery', correct: true, why: 'The record shows what the freight actually saw.' },
          { text: 'Tell the team to turn the unit off and on until the alarm clears', correct: false, why: 'Cycling the unit blindly can make it worse; check the cause.' },
          { text: 'Delete the alert so the customer doesn\'t see it', correct: false, why: 'Hiding a temperature event can turn a small issue into a fraud.' }
        ] } },
      { label: 'Delivery', title: 'Receiver checks',
        blocks: [{ dialog: [['Driver (team)', 'Receiver took pulp temps: 35 to 36°F. They accepted it all. Unloaded 07:20, out 07:40.']] }],
        exercise: { type: 'choose', prompt: 'What do you send the customer?', options: [
          { text: '"Delivered."', correct: false, why: 'No times, no temperatures, no POD.' },
          { text: '"Load 89012 delivered, unloaded 07:20, out 07:40 ET, accepted in full with pulp temps 35–36°F. POD to follow today."', correct: true, why: 'Facts, times, the temperature result and when the POD arrives.' },
          { text: '"Delivered, there was a temperature alarm on Thursday but it\'s fine."', correct: false, why: 'Mention the alarm with its facts and the recovery, not as an aside.' },
          { text: '"Delivered on time, driver did great."', correct: false, why: 'Nice, but the customer needs the facts and the POD.' }
        ] } },
      { label: 'Close', title: 'Close the file',
        exercise: { type: 'order', prompt: 'Put the closing steps in order.', items: [
          'Receive and check the POD',
          'Attach the temperature record and the alarm notes',
          'Tell the customer it delivered and send the POD',
          'Stop tracking and match the carrier invoice to the rate confirmation'
        ] } }
    ]
  },
  {
    caseTitle: 'The short-notice reschedule',
    intro: 'Monday, 09:00. A dry van load of paper goods is on its way from Green Bay WI to a retailer\'s distribution center in Indianapolis IN, which charges suppliers for late trucks. Track it to delivery. 75% is required to pass.',
    caseFile: [['Load', '89140, 26 pallets'], ['Carrier', 'Lakeshore Freight (fictional), driver Robin'], ['Delivery', 'Mon 15:00 ET, appt # 66025']],
    steps: [
      { label: 'Times', title: 'Read the shipper\'s paperwork',
        blocks: [{ doc: { kind: 'Bill of lading', vendor: 'North Woods Paper Co.', vendorSub: 'Shipper · fictional', no: 'BOL 70218',
          meta: [['Consignee', 'Hoosier Retail DC, Indianapolis IN'], ['Seal', '552390']],
          table: { head: ['Item', 'Pieces', 'Weight (lb)'], rows: [{ cells: ['Paper towels, palletized', '26', '18,200'] }] },
          foot: [['Arrived', '06:05 CT'], ['In door', '08:40 CT'], ['Out', '09:20 CT'], ['Note', 'Shipper load and count']] } }],
        exercise: { type: 'extract', sourceLabel: 'BOL 70218', source: 'Seal 552390 · 26 pallets · 18,200 lb\nArrived 06:05 CT · In door 08:40 CT · Out 09:20 CT · Shipper load and count',
          fields: [
            { label: 'Seal number', accept: ['552390'] },
            { label: 'Pallets', accept: ['26'] },
            { label: 'Time out (CT)', accept: ['09:20', '9:20'] }
          ] } },
      { label: 'ETA', title: 'Will it make 15:00 ET?',
        exercise: { type: 'choose', prompt: 'It is about 330 miles to Indianapolis. The driver left at 09:20 CT with plenty of hours. Indianapolis is on Eastern time. At 50 mph, plus a 30-minute break, when can the truck arrive?', options: [
          { text: 'About 17:30 ET: 09:20 CT is 10:20 ET, plus 6.6 hours driving and the break', correct: true, why: '330 miles at 50 mph is 6.6 hours; with the 30-minute break that is 7.1 hours from 10:20 ET, about 17:25 ET.' },
          { text: 'About 15:00 ET, right on time', correct: false, why: 'It ignores the break and the hour lost to the time zone.' },
          { text: 'About 16:30 ET, adding 7.1 hours to 09:20', correct: false, why: '09:20 is Central time. Adding to it as if it were Eastern loses an hour.' },
          { text: 'Tomorrow, because of the 10-hour break', correct: false, why: 'The driver has plenty of hours; no 10-hour break is needed on the way.' }
        ] } },
      { label: 'Reschedule', title: 'Ask early',
        exercise: { type: 'order', prompt: 'The 15:00 ET appointment can\'t be met. Put your steps in order.', items: [
          'Tell the customer now, with the new ETA',
          'Ask for a new appointment through whoever books the retailer\'s dock',
          'Get the new time and appointment number in writing',
          'Send the new details to the carrier and update the TMS'
        ] } },
      { label: 'Dock', title: 'The count',
        blocks: [{ dialog: [['Robin (driver)', 'Receiver counted 25. Seal 552390 was intact when they cut it.']] }],
        exercise: { type: 'choose', prompt: 'What do you ask for before Robin signs?', options: [
          { text: '"Sign it clean, it\'s only one pallet."', correct: false, why: 'A clean signature says all 26 arrived.' },
          { text: '"Make sure the receiver notes 25 received, seal intact, and send me a photo of the BOL and seal."', correct: true, why: 'The intact seal and the shipper-load-and-count note point the shortage back to loading; both must be on record.' },
          { text: '"Refuse the whole load."', correct: false, why: 'One short pallet doesn\'t justify refusing 25 good ones.' },
          { text: '"Tell them you counted 26 at the shipper."', correct: false, why: 'The BOL says shipper load and count: the driver didn\'t count.' }
        ] } },
      { label: 'Customer', title: 'Report it',
        exercise: { type: 'choose', prompt: 'Which message do you send the customer?', options: [
          { text: '"Delivered 25 of 26, seal 552390 intact, BOL marked shipper load and count. Please check with the shipper for the missing pallet. POD attached."', correct: true, why: 'Facts that point the customer to where the pallet most likely is.' },
          { text: '"Delivered, all good."', correct: false, why: 'It hides a shortage the customer will find on the invoice.' },
          { text: '"The driver lost a pallet."', correct: false, why: 'The intact seal says otherwise, and blame isn\'t a fact.' },
          { text: '"Short one pallet, we\'ll find out why next week."', correct: false, why: 'The shipper can check its dock today.' }
        ] } }
    ]
  }
];

/* Track & Trace Advanced */
EXAMS.ttadvanced.variants = [
  {
    caseTitle: 'The night the carrier vanished',
    intro: 'Thursday, 18:00. You run the evening tracking desk. A load of phones is quiet, a carrier email looks wrong, and a reefer is drifting. Work the night. 75% is required to pass.',
    caseFile: [['Desk', 'Evening shift, 40 loads'], ['Key load', '91020, smartphones, $600,000 (fictional)'], ['Role', 'Senior tracking agent']],
    steps: [
      { label: 'Email', title: 'A last-minute change',
        blocks: [{ doc: { kind: 'Email', vendor: 'dispatch@granite-ridgefreight.com', vendorSub: 'Received 17:42 · fictional', no: 'Re: Load 91020',
          blocks: [{ t: 'Message', text: 'Hi, our driver got sick. New driver is Kim, truck 8812, trailer 5530. Please update the shipper ASAP, pickup is 18:30. Thanks!' }],
          foot: [['Carrier on rate confirmation', 'Granite Ridge Freight · graniteridgefreight.com'], ['Booked driver', 'Lee · truck 4410 · trailer 2207']] } }],
        exercise: { type: 'choose', prompt: 'What do you do?', options: [
          { text: 'Update the shipper: drivers get sick', correct: false, why: 'The sender\'s domain has an extra hyphen. It isn\'t the carrier\'s.' },
          { text: 'Hold the change, call Granite Ridge on its known number, and tell security', correct: true, why: 'A look-alike domain, a last-minute change and urgency are classic fictitious-pickup signs.' },
          { text: 'Reply asking them to confirm the new driver', correct: false, why: 'The sender controls the reply.' },
          { text: 'Tell the shipper to load whichever driver arrives', correct: false, why: 'That removes the last check before a $600,000 load leaves.' }
        ] } },
      { label: 'Verify', title: 'What the real carrier says',
        blocks: [{ dialog: [['Granite Ridge owner (known number)', 'We sent no email. Lee is on the way with truck 4410, should be there at 18:20.']] }],
        exercise: { type: 'multi', prompt: 'What do you do now? Select all that apply.', options: [
          { text: 'Tell the shipper to release only to Lee, truck 4410, trailer 2207', correct: true, why: 'The shipper needs the verified details to compare.' },
          { text: 'Warn the shipper that someone may arrive claiming the load', correct: true, why: 'A fake driver may still turn up.' },
          { text: 'Pass the email and its headers to security', correct: true, why: 'It is evidence of an attempted theft.' },
          { text: 'Reply to the fake email to tell them they were caught', correct: false, why: 'It tips them off and gains nothing.' },
          { text: 'Delete the email to keep the inbox clean', correct: false, why: 'Evidence must be kept.' }
        ] } },
      { label: 'Dark', title: 'Quiet after pickup',
        blocks: [{ msg: { kind: 'note', title: 'Tracking · 19:35', text: 'Load 91020 picked up 18:50 by Lee. Last ping 19:05, 18 miles from the shipper, off the planned route. Driver not answering.' } }],
        exercise: { type: 'choose', prompt: 'What do you do?', options: [
          { text: 'Wait 60 minutes as the standard ladder says', correct: false, why: 'High-value freight, red zone, off route and no answer: skip the slow steps.' },
          { text: 'Call the carrier now and bring in security at once', correct: true, why: 'Several theft signs together mean escalation now.' },
          { text: 'Tell the customer the load is stolen', correct: false, why: 'You don\'t know that yet; security decides what is said and when.' },
          { text: 'Ask the shipper to drive out and look', correct: false, why: 'That puts the shipper\'s staff at risk.' }
        ] } },
      { label: 'Found', title: 'The explanation',
        blocks: [{ dialog: [['Granite Ridge owner', 'Lee\'s fine. Road closure, police diverted him, phone died. He\'s back on route, charging now.']] }],
        exercise: { type: 'choose', prompt: 'What do you record and do?', options: [
          { text: 'Close it: all good', correct: false, why: 'Record what happened and confirm the truck is back on tracking.' },
          { text: 'Note the times, the cause and who confirmed it; confirm pings resume; tell security it is resolved', correct: true, why: 'A complete record and a closed loop with security.' },
          { text: 'Mark the carrier as unreliable', correct: false, why: 'A diversion and dead phone, handled fast, isn\'t unreliability.' },
          { text: 'Ask Lee to stop for a full report now', correct: false, why: 'A stop in the red zone with this load adds risk.' }
        ] } },
      { label: 'Reefer', title: 'Drift',
        exercise: { type: 'order', prompt: 'A reefer of ice cream reads 8°F against a -10°F set point. Put your steps in order.', items: [
          'Contact the driver when safe to check the unit and doors',
          'Phone the customer with the readings and the plan',
          'Agree a decision time to transfer the load if it doesn\'t recover',
          'Record readings and ask for the unit\'s download at delivery'
        ] } }
    ]
  },
  {
    caseTitle: 'Month-end review',
    intro: 'Last day of the month, 09:00. Your manager wants the tracking desk\'s numbers, a fair carrier review and the open claims sorted before the customer meeting. 75% is required to pass.',
    caseFile: [['Desk', '620 loads this month'], ['Meeting', 'Customer review at 15:00'], ['Role', 'Tracking desk lead']],
    steps: [
      { label: 'KPIs', title: 'The month in numbers',
        blocks: [{ doc: { kind: 'Monthly desk report', vendor: 'Northbeam Logistics', vendorSub: 'Tracking desk · fictional', no: 'Month 11',
          table: { head: ['Measure', 'Count'], rows: [{ cells: ['Loads delivered', '620'] }, { cells: ['Delivered on time', '558'] }, { cells: ['Tracked pickup to delivery', '527'] }, { cells: ['PODs within 24 hours', '589'] }] } } }],
        exercise: { type: 'extract', sourceLabel: 'Month 11 report', source: 'Loads delivered: 620\nOn time: 558\nTracked pickup to delivery: 527\nPODs within 24 hours: 589',
          fields: [
            { label: 'On-time delivery (%)', accept: ['90', '90%'] },
            { label: 'Tracking compliance (%)', accept: ['85', '85%'] },
            { label: 'POD within 24 hours (%)', accept: ['95', '95%'] }
          ] } },
      { label: 'Gap', title: 'The weak number',
        exercise: { type: 'multi', prompt: 'Tracking compliance is the weakest number. What do you check? Select all that apply.', options: [
          { text: 'Whether untracked loads cluster on a few carriers', correct: true, why: 'A few carriers may need help.' },
          { text: 'Whether the desk sent every link before pickup', correct: true, why: 'The desk\'s own misses count.' },
          { text: 'Whether a lane has poor coverage', correct: true, why: 'Some gaps are geography.' },
          { text: 'How to redefine compliance so the number rises', correct: false, why: 'That hides the problem from the customer and from you.' },
          { text: 'Which drivers to fine', correct: false, why: 'Fines before facts; the cause may be the desk.' }
        ] } },
      { label: 'Scorecard', title: 'The carrier at the bottom',
        blocks: [{ msg: { kind: 'note', title: 'Carrier review', text: 'Mesa Line: 18 exceptions in 50 loads, all reported within 15 minutes; 11 were shipper delays. 2 late deliveries.' } }],
        exercise: { type: 'choose', prompt: 'How do you score Mesa Line?', options: [
          { text: 'Bottom of the list: most exceptions', correct: false, why: 'Exception count rewards hiding problems.' },
          { text: 'On late deliveries and how early problems were reported, with shipper delays recorded against the shipper', correct: true, why: 'Score outcomes and honesty, and put causes where they belong.' },
          { text: 'Remove them from the carrier list', correct: false, why: 'The record shows a reliable, honest carrier.' },
          { text: 'Ask them to report fewer exceptions next month', correct: false, why: 'That teaches hiding problems.' }
        ] } },
      { label: 'Claims', title: 'The claims list',
        exercise: { type: 'classify', prompt: 'What does each open claim need next?', categories: ['Chase the carrier', 'Collect evidence', 'Advise the customer on timing'], items: [
          { text: 'Claim filed 40 days ago, no acknowledgement', answer: 'Chase the carrier', why: 'Acknowledgement was due within 30 days (49 CFR 370.5).' },
          { text: 'Concealed damage reported yesterday, no photos yet', answer: 'Collect evidence', why: 'Photos and kept packaging come first.' },
          { text: 'Customer asks if a 3-month-old shortage can still be filed', answer: 'Advise the customer on timing', why: 'The carrier can\'t set less than 9 months; file now.' },
          { text: 'Claim filed 5 months ago, acknowledged, no decision', answer: 'Chase the carrier', why: 'Past 120 days the carrier owes a decision or a status update.' },
          { text: 'Reefer claim missing the temperature download', answer: 'Collect evidence', why: 'The download shows what the freight experienced.' },
          { text: 'Customer asks how long they have after a written decline', answer: 'Advise the customer on timing', why: 'At least 2 years from the decline to sue.' }
        ] } },
      { label: 'Meeting', title: 'What you tell the customer',
        exercise: { type: 'choose', prompt: 'Which summary do you open the customer meeting with?', options: [
          { text: '"Everything is great this month."', correct: false, why: 'Customers trust numbers, not adjectives.' },
          { text: '"90% on time, 85% tracked, 95% PODs in 24 hours. Tracking is our gap; here is what we found and what we are changing."', correct: true, why: 'Honest numbers, the weak spot, and a plan.' },
          { text: '"Our carriers let us down on tracking."', correct: false, why: 'Blame without facts, and part of the gap may be the desk.' },
          { text: '"We changed how we count tracking, so it is fine now."', correct: false, why: 'Redefining a measure hides the problem.' }
        ] } }
    ]
  }
];
