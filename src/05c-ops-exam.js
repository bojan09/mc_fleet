
/* Operations final — one brokered load from booking to payment (fictional companies). */
EXAMS.operations = {
  passing: 0.75,
  intro: 'Monday, 07:10. A brokered load is on your board. Follow it from the rate confirmation to a paid invoice: identify the parties, read the rate con, handle a mid-trip delay, gather the documents, build the invoice and fix a rejection. Each step is scored; 75% is required to pass.',
  caseFile: [['Load', 'NFB-452907'], ['Broker', 'Northgate Freight Brokerage (fictional)'], ['Lane', 'Memphis, TN → Charlotte, NC']],
  steps: [
    { label: 'Parties', title: 'Identify who is who',
      exercise: { type: 'classify', prompt: 'Match each company to its role on this load.', categories: ['Shipper', 'Broker', 'Carrier', 'Receiver'],
        items: [
          { text: 'Harbor Foods Co. — owns the freight and needs it moved', answer: 'Shipper', why: 'The shipper owns and tenders the freight.' },
          { text: 'Northgate Freight Brokerage — sent the rate confirmation', answer: 'Broker', why: 'Brokers arrange the move and confirm the rate with the carrier.' },
          { text: 'Crestline Freight Lines — hauls the load and sends the invoice', answer: 'Carrier', why: 'The carrier moves the freight and bills for it.' },
          { text: 'Peach State DC — signs the bill of lading at delivery', answer: 'Receiver', why: 'The receiver (consignee) signs the BOL, creating the proof of delivery.' }
        ] },
      reveal: [['Carrier', 'Crestline Freight Lines (fictional)'], ['Receiver', 'Peach State DC, Charlotte']] },
    { label: 'Rate con', title: 'Read the rate confirmation',
      exercise: { type: 'extract', sourceLabel: 'Rate confirmation',
        source: 'RATE CONFIRMATION — Northgate Freight Brokerage (fictional)\nLoad #: NFB-452907\nPickup: Memphis, TN · 06/16 06:00  |  Delivery: Charlotte, NC · 06/17 07:30 appointment\nEquipment: 53\' dry van · Miles: 623\nLinehaul: $2,150.00   Fuel surcharge: $310.00 flat\nDetention: $50/hr after 2 hours free, billed in 15-minute increments · in/out times required on BOL\nLumper: reimbursed with receipt\nPayment terms: Net 30 from receipt of invoice with signed POD',
        fields: [
          { label: 'Load number', accept: ['nfb-452907', 'nfb452907', '452907'] },
          { label: 'Linehaul ($)', accept: ['2150', '2,150', '2150.00', '2,150.00'] },
          { label: 'Detention rate ($/hr)', accept: ['50'] },
          { label: 'Free time before detention (hours)', accept: ['2'] }
        ] },
      reveal: [['Linehaul', '$2,150.00'], ['FSC', '$310.00'], ['Detention', '$50/hr after 2 h']] },
    { label: 'Delay', title: 'Handle a mid-trip delay',
      blocks: [{ msg: { kind: 'note', title: 'Situation', text: 'The driver started duty at 05:00 and has driven 5 hours. A charging-system fault stopped the tractor; the shop\'s ETR is 13:00. From the shop, the delivery is 7 hours of driving.' } }],
      exercise: { type: 'choose', prompt: 'What do you tell dispatch?', options: [
        { text: '"Truck will be fixed at 13:00, all good."', correct: false, why: 'Fixed isn\'t the same as able to deliver. Check the driver\'s hours.' },
        { text: '"ETR 13:00. At that point the driver has 6 hours of driving left and 6 hours in the 14-hour window (ends 19:00). The run is 7 hours, so today\'s run to Charlotte isn\'t possible with this driver; the broker needs an update on the 07:30 appointment."', correct: true, why: 'Numbers early let dispatch update the broker, protect the appointment or plan a relay.' },
        { text: '"Tell the driver to push the last hour so he makes it."', correct: false, why: 'Driving past the 11-hour limit or the 14-hour window is illegal. Never suggest breaking Hours of Service rules.' }
      ] },
      reveal: [['Delay', 'Tractor repair, ETR 13:00'], ['Broker update', 'Via dispatch, 11:20']] },
    { label: 'Documents', title: 'Gather the invoice documents',
      blocks: [{ msg: { kind: 'note', title: 'Delivery', text: 'Delivered 06/17. Arrived 07:30 on time · departed 12:15 (in/out times signed on the BOL). Lumper paid by driver: $210.00, receipt #L-9024. BOL signed by receiver, no exceptions.' } }],
      exercise: { type: 'multi', prompt: 'Which documents go with the invoice? Select all that apply.', options: [
        { text: 'Rate confirmation', correct: true, why: 'Shows the agreed rate and accessorial terms.' },
        { text: 'Signed BOL (proof of delivery)', correct: true, why: 'Payment terms start from receipt of the invoice with signed POD.' },
        { text: 'Lumper receipt #L-9024', correct: true, why: 'Lumper is reimbursed only with a receipt.' },
        { text: 'In/out times signed on the BOL', correct: true, why: 'The rate con requires them for detention.' },
        { text: 'The shop invoice for the tractor repair', correct: false, why: 'The carrier\'s own repair cost isn\'t billed to the broker.' },
        { text: 'The driver\'s fuel receipts', correct: false, why: 'Fuel is covered by linehaul and the fuel surcharge, not billed with receipts.' }
      ] },
      reveal: [['Documents', 'Rate con, signed BOL, lumper receipt']] },
    { label: 'Invoice', title: 'Build the invoice total',
      exercise: { type: 'choose', prompt: 'Arrived 07:30, departed 12:15; 2 hours free; $50/hr in 15-minute increments. What is the correct invoice total?', options: [
        { text: '$2,807.50 — linehaul $2,150 + FSC $310 + detention $137.50 (2.75 h) + lumper $210', correct: true, why: '4 h 45 min at the dock minus 2 h free = 2.75 billable hours × $50 = $137.50.' },
        { text: '$2,907.50 — detention for all 4.75 hours', correct: false, why: 'The first 2 hours are free time.' },
        { text: '$2,597.50 — lumper left off', correct: false, why: 'The lumper is reimbursable with the receipt.' },
        { text: '$2,460.00 — linehaul and FSC only', correct: false, why: 'Leaves out earned accessorials.' }
      ] },
      reveal: [['Invoice total', '$2,807.50'], ['Status', 'Submitted 06/17']] },
    { label: 'Rejection', title: 'Fix a rejected invoice',
      blocks: [{ msg: { kind: 'note', title: 'Broker AP reply', text: 'Invoice CFL-2207 rejected: detention not approved — in/out times not received.' } }],
      exercise: { type: 'choose', prompt: 'What is the best response?', options: [
        { text: 'Resubmit the same invoice without changes.', correct: false, why: 'The same packet will be rejected again.' },
        { text: 'Send the BOL page with the signed in/out times, reference invoice CFL-2207 and load NFB-452907, and ask AP to confirm the corrected packet is complete.', correct: true, why: 'Supplies the missing support and makes the resubmission easy to match.' },
        { text: 'Remove detention and never mention it again.', correct: false, why: 'The detention was earned and documented — supply the support instead of dropping it.' },
        { text: 'Tell the broker you\'ll stop hauling their loads.', correct: false, why: 'Unprofessional, and it doesn\'t fix the missing document.' }
      ] },
      reveal: [['Resubmitted', 'With signed in/out times'], ['Status', 'Approved for payment']] }
  ]
};

/* Operations Advanced final — a week on the dispatch board (fictional). */
EXAMS.opsadvanced = {
  passing: 0.75,
  intro: 'Monday, 06:30. You run the dispatch board this week. Plan a load around the driver\'s hours, protect detention, handle a short delivery, update the broker and read the week\'s numbers. Each step is scored; 75% is required to pass.',
  caseFile: [['Truck', 'T-127, driver L. Ortiz'], ['Load', 'NFB-460115 (fictional)'], ['Lane', 'Memphis, TN → Columbus, OH']],
  steps: [
    { label: 'Plan', title: 'Does the plan fit?',
      blocks: [{ msg: { kind: 'note', title: 'Load plan', text: 'Ortiz on duty 05:00. Pickup 06:00, loading 2 h. Run 560 mi at ~50 mph ≈ 11.2 h driving + 30-min break + fuel. Delivery appointment 21:00 today.' } }],
      exercise: { type: 'choose', prompt: 'What do you do?', options: [
        { text: 'Accept as planned; Ortiz can push a bit.', correct: false, why: '11.2 hours of driving is over the 11-hour limit, and the 14-hour window ends at 19:00.' },
        { text: 'Ask the broker for a next-morning appointment, or a relay, before pickup.', correct: true, why: 'The run doesn\'t fit the 11-hour limit or the 14-hour window. Fix it now.' },
        { text: 'Have Ortiz log loading time as off duty.', correct: false, why: 'Falsifying logs is illegal.' }
      ] },
      reveal: [['Appointment', 'Moved to Tue 07:00']] },
    { label: 'Detention', title: 'Protect the detention',
      blocks: [{ msg: { kind: 'note', title: 'Rate con terms', text: 'Detention $55/hr after 2 h free, 15-minute increments. Written notice before free time ends. In/out times signed on BOL.' } }],
      exercise: { type: 'multi', prompt: 'Ortiz checked in at 07:00 and is still waiting at 08:40. Select all that apply.', options: [
        { text: 'Email the broker now that free time ends at 09:00', correct: true, why: 'Notice before free time ends is required.' },
        { text: 'Remind Ortiz to get in/out times signed on the BOL', correct: true, why: 'Proof required by the rate con.' },
        { text: 'Wait until the truck leaves, then mention it', correct: false, why: 'Too late: notice must come before free time ends.' },
        { text: 'Note the geofence arrival time from telematics as backup', correct: true, why: 'Supports the claim if paperwork is thin.' }
      ] },
      reveal: [['Notice sent', '08:42'], ['Out', '11:15 (signed)']] },
    { label: 'Bill', title: 'Calculate detention',
      exercise: { type: 'choose', prompt: 'In 07:00, out 11:15, 2 h free, $55/hr in 15-minute increments. How much detention?', options: [
        { text: '$123.75', correct: true, why: '4 h 15 min − 2 h = 2.25 h × $55 = $123.75.' },
        { text: '$233.75', correct: false, why: 'Bills all 4.25 hours, ignoring free time.' },
        { text: '$110.00', correct: false, why: 'Rounds down to 2 hours instead of billing in 15-minute increments.' }
      ] } },
    { label: 'OS&D', title: 'Short at delivery',
      blocks: [{ msg: { kind: 'note', title: 'Driver call', text: 'Receiver counts 22 of 24 pallets. Seal was intact at arrival. They want me to sign.' } }],
      exercise: { type: 'order', prompt: 'Put the steps in order.', items: [
        'Ortiz stays at the dock and doesn\'t sign a clean BOL',
        'Shortage written on the BOL: "Short 2 pallets, 22 of 24 received, seal intact"',
        'Photos of the BOL, seal and load',
        'Notify the broker with the facts and photos',
        'Send pickup BOL, seal record and photos to claims'
      ] } },
    { label: 'Numbers', title: 'Read the week',
      exercise: { type: 'extract', sourceLabel: 'Week summary, T-127', source: 'Loaded miles: 2,400\nEmpty miles: 600\nRevenue: $7,800\nOn-time deliveries: 4 of 5',
        fields: [
          { label: 'Empty mile % (number only)', accept: ['20', '20%', '20.0'] },
          { label: 'Revenue per total mile ($)', accept: ['2.60', '2.6', '$2.60'] }
        ] },
      reveal: [['Empty miles', '20%'], ['Revenue per mile', '$2.60']] }
  ]
};

/* Operations Expert final — a quarterly review (fictional). */
EXAMS.opsexpert = {
  passing: 0.75,
  intro: 'End of Q3. The owner wants a review: what a mile costs, whether a key lane pays, how the network looks, how to get through peak, and what the numbers say. Each step is scored; 75% is required to pass.',
  caseFile: [['Fleet', '40 trucks (fictional)'], ['Quarter', 'Q3'], ['Peak', 'Retail peak ahead']],
  steps: [
    { label: 'Cost', title: 'Cost per mile',
      blocks: [{ msg: { kind: 'note', title: 'Fleet, one month', text: 'Fixed costs: $240,000 · Variable: $1.45/mi · Total miles: 400,000' } }],
      exercise: { type: 'choose', prompt: 'What is the cost per mile?', options: [
        { text: '$2.05', correct: true, why: '$240,000 / 400,000 = $0.60 + $1.45 = $2.05.' },
        { text: '$1.45', correct: false, why: 'Variable costs only.' },
        { text: '$0.60', correct: false, why: 'Fixed costs only.' }
      ] } },
    { label: 'Lane', title: 'Does the lane pay?',
      blocks: [{ msg: { kind: 'note', title: 'Contract lane', text: 'Pays $1,900 per load (before FSC). 800 loaded miles, about 250 empty miles to reload. Cost per mile $2.05.' } }],
      exercise: { type: 'choose', prompt: 'What is the right conclusion?', options: [
        { text: 'It loses money: 1,050 miles × $2.05 = $2,152.50 cost against $1,900 revenue. Re-price or find a backhaul.', correct: true, why: 'Total miles, including empty, set the cost.' },
        { text: 'It pays well: $1,900 / 800 = $2.38 per mile, above cost.', correct: false, why: 'Leaves out the 250 empty miles.' },
        { text: 'It breaks even, so keep it as is.', correct: false, why: 'The numbers show a loss of about $250 a load.' }
      ] } },
    { label: 'Network', title: 'Fix the network',
      exercise: { type: 'multi', prompt: 'Phoenix → Dallas returns empty 31 times a quarter. Which actions help? Select all that apply.', options: [
        { text: 'Target customers shipping out of Phoenix', correct: true, why: 'Fills the weak direction.' },
        { text: 'Build a triangle through another market', correct: true, why: 'Brings trucks home loaded.' },
        { text: 'Price the empty miles into the Dallas → Phoenix rate', correct: true, why: 'Makes the lane pay for its empty return.' },
        { text: 'Add more Dallas → Phoenix headhaul volume only', correct: false, why: 'Makes the imbalance worse.' }
      ] } },
    { label: 'Peak', title: 'Prepare for peak',
      exercise: { type: 'multi', prompt: 'It\'s September. Select the steps for retail peak.', options: [
        { text: 'Move PMs and planned repairs into September and October with maintenance', correct: true, why: 'Keeps trucks available in peak.' },
        { text: 'Agree driver time off now', correct: true, why: 'Peak coverage is known early.' },
        { text: 'Line up partner carriers, checked and approved', correct: true, why: 'Overflow capacity without fraud risk.' },
        { text: 'Accept every spot load in November without checking brokers', correct: false, why: 'Fraud risk rises in tight markets.' }
      ] } },
    { label: 'Report', title: 'Operating ratio',
      exercise: { type: 'extract', sourceLabel: 'Q3 summary', source: 'Operating revenue: $3,000,000\nOperating expenses: $2,850,000',
        fields: [
          { label: 'Operating ratio (%)', accept: ['95', '95%', '95.0'] },
          { label: 'Operating profit ($)', accept: ['150000', '150,000', '$150,000'] }
        ] },
      reveal: [['Operating ratio', '95%'], ['Operating profit', '$150,000']] }
  ]
};
