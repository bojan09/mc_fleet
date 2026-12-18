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
