/* ===========================================================================
   OPTION: BRING BACK THE AUDIT'S DEEPER LESSONS (December 2026)
   The audit (PR #2) wrote deeper versions of 97 Operations, Dispatch and
   Security lessons. Master's depth modules (03zzz9z2 to 03zzz9z5) deepened the
   same lessons, so PR #2 dropped its versions. This module brings the audit's
   version back for the lessons listed in RESTORE_DEPTH_KEYS (those where it
   scores higher on tools/depth-audit.mjs).

   For each listed lesson it takes out what master's depth modules added to
   the body, practice, takeaways, tips and mistakes (recorded by
   03zzz9z1-depth-tracker.js), keeps master's knowledge checks where they are,
   and appends the audit's content and checks after them. Saved progress
   stays valid: no check moves, master's checks keep their ids, and the
   audit's checks get new positions after them. The lesson's main practice
   exercise is not touched.
   =========================================================================== */
const RESTORE_DEPTH_LIST = [
  'dispatch.m1.l1',
  'dispatch.m1.l2',
  'dispatch.m1.l3',
  'dispatch.m1.l4',
  'dispatch.m2.l1',
  'dispatch.m2.l2',
  'dispatch.m2.l3',
  'dispatch.m2.l4',
  'dispatch.m3.l1',
  'dispatch.m3.l3',
  'dspexpert.m1.l1',
  'dspexpert.m1.l2',
  'dspexpert.m2.l1',
  'dspexpert.m2.l2',
  'dspexpert.m3.l1',
  'dspexpert.m3.l2',
  'operations.m1.l1',
  'operations.m1.l2',
  'operations.m2.l1',
  'operations.m2.l2',
  'operations.m2.l3',
  'operations.m2.l4',
  'operations.m2.l5',
  'operations.m5.l1',
  'operations.m5.l2',
  'operations.m6.l1',
  'operations.m6.l2',
  'opsadvanced.m1.l1',
  'opsadvanced.m2.l1',
  'opsadvanced.m2.l3',
  'opsadvanced.m3.l2',
  'opsadvanced.m4.l1',
  'opsadvanced.m4.l2',
  'opsadvanced.m4.l3',
  'opsadvanced.m4.l4',
  'opsadvanced.m5.l1',
  'opsadvanced.m5.l2',
  'opsadvanced.m5.l3',
  'opsadvanced.m5.l4',
  'opsadvanced.m6.l1',
  'opsadvanced.m6.l2',
  'opsadvanced.m6.l3',
  'opsexpert.m1.l1',
  'opsexpert.m1.l2',
  'opsexpert.m2.l1',
  'opsexpert.m2.l2',
  'opsexpert.m2.l3',
  'opsexpert.m3.l1',
  'opsexpert.m3.l2',
  'opsexpert.m4.l1',
  'opsexpert.m4.l2',
  'opsexpert.m4.l3',
  'opsexpert.m4.l4',
  'opsexpert.m5.l1',
  'opsexpert.m5.l2',
  'opsexpert.m5.l3',
  'opsexpert.m5.l4',
  'opsexpert.m5.l5',
  'secadvanced.m1.l1',
  'secadvanced.m1.l2',
  'secadvanced.m3.l1',
  'secadvanced.m3.l2',
  'secadvanced.m4.l1',
  'secadvanced.m4.l2',
  'secadvanced.m4.l3',
  'secadvanced.m4.l4',
  'secadvanced.m5.l1',
  'secadvanced.m5.l2',
  'secadvanced.m5.l3',
  'secadvanced.m5.l4',
  'secexpert.m1.l1',
  'secexpert.m1.l2',
  'secexpert.m2.l1',
  'secexpert.m2.l2',
  'secexpert.m2.l3',
  'secexpert.m4.l1',
  'secexpert.m4.l2',
  'secexpert.m4.l3',
  'secexpert.m5.l1',
  'secexpert.m5.l3',
  'secexpert.m5.l4',
  'security.m1.l1',
  'security.m1.l2',
  'security.m1.l3',
  'security.m2.l2',
  'security.m2.l3',
  'security.m3.l1',
  'security.m3.l2',
  'security.m3.l3',
  'security.m3.l4',
  'security.m4.l1',
  'security.m4.l2',
  'security.m4.l3',
  'security.m4.l4'
];
const RESTORE_DEPTH_KEYS = new Set(RESTORE_DEPTH_LIST);
function restoreDepth(key, spec) {
  if (!RESTORE_DEPTH_KEYS.has(key)) return;
  const l = lessonAt(key);
  (DEPTH_ADDED[key] || []).forEach((s) => {
    const drop = (arr, items) => (items || []).forEach((it) => { const i = arr ? arr.lastIndexOf(it) : -1; if (i >= 0) arr.splice(i, 1); });
    drop(l.body, s.body);
    if (l.practical && l.practical.blocks) drop(l.practical.blocks, s.practice);
    drop(l.takeaways, s.takeaways); drop(l.tips, s.tips); drop(l.mistakes, s.mistakes);
  });
  deepen2(key, spec);
}

/* from 03zzz9z1-audit-ops-beginner.js */
restoreDepth('operations.m1.l1', {
  minutes: opsMin('operations.m1.l1', 8),
  body: [
    { h: 'Why the freight side matters on a repair call' },
    `A broken truck is never only a repair. It is a load that may miss its pickup or delivery, a customer or broker who has to replan, and a driver whose hours keep running. When a coordinator knows whose truck it is and whose load is on it, the right people hear about the problem in minutes instead of hours. When they don't, the carrier can lose the load, pay a vendor for a repair it doesn't owe, or hear about the delay from an angry broker first.`,
    { h: 'Three questions on every unit call' },
    { tiles: [
      { icon: 'truck', title: '1. Whose truck?', text: 'Company unit, or an owner-operator leased on? The answer decides who approves and pays for the repair.' },
      { icon: 'file', title: '2. Whose load?', text: 'Loaded or empty? A direct customer or a broker? Which pickup or delivery time is at risk?' },
      { icon: 'phone', title: '3. Who needs to know?', text: 'Dispatch, always. Dispatch updates the customer or broker, following company procedure.' }
    ] },
    `Two numbers come up when you check who a company is. The **USDOT number** identifies a company that runs commercial vehicles, for safety records. The **MC number** shows **operating authority**: permission from FMCSA to haul other companies' freight for pay across state lines, or to act as a broker. A private fleet hauling its own goods needs a USDOT number but no for-hire authority.`,
    { h: 'Worked example: a breakdown on a brokered load' },
    `T-212, a company tractor, loses an air line at 10:20 with a Northgate Freight Brokerage load due at 15:00. Compare two coordinators.`,
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Coordinator', 'Road service is on the way for T-212.'], ['Dispatcher', 'How long? It has a 15:00 delivery for Northgate.'], ['Coordinator', 'No idea yet. Maybe the broker can push it?'], ['Dispatcher', 'I need a time before I call them. Call me back when you know.']] },
        { ul: ['No estimate and no confidence level, so dispatch can\'t plan.', 'Suggests dispatch call the broker without facts to give.'] }
      ] },
      { label: 'Good', body: [
        { dialog: [['Coordinator', 'T-212 has a broken air line on I-20 at mile 112. Road service arrives about 11:15; they quote a 45-minute fix. ETR 12:00, fairly confident.'], ['Dispatcher', 'Delivery is 15:00, 140 miles out. That still works.'], ['Coordinator', 'If road service finds anything more, I\'ll call you by 11:45 so you can warn Northgate.'], ['Dispatcher', 'Good. I\'ll tell Northgate there\'s a minor delay and no change to the ETA for now.']] },
        { ul: ['Location, cause, ETR and how sure it is.', 'A set time for the next update, so dispatch can protect the load.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: who is the customer?', text: 'On a brokered load, the **broker** is the carrier\'s customer: it signed the rate confirmation and pays the carrier. The **shipper** owns the freight and is the broker\'s customer. The broker never owns the truck, so repairs stay with the carrier (or the owner-operator, if the lease says so).' } }
  ],
  practiceTitle: 'Follow the load',
  practice: [
    { h: '1. Put the life of a load in order' },
    { exercise: { type: 'order', prompt: 'Put the life of a brokered load in order, from first contact to cash.', items: ['Load found on a load board or offered by a broker', 'Rate confirmation signed', 'Driver, tractor and trailer assigned', 'Picked up: BOL signed and seal number noted', 'In transit with tracking and check calls', 'Delivered: receiver signs the POD', 'Invoiced with documents, then paid'] } },
    { h: '2. Where would you look?' },
    { exercise: { type: 'classify', prompt: 'Which place answers each question?', categories: ['Load board', 'Rate confirmation', 'Dispatch board or TMS'], items: [
      { text: 'Which brokers are posting van loads out of Dallas tomorrow?', answer: 'Load board', why: 'A load board is the marketplace where brokers and shippers post loads before anyone books them.' },
      { text: 'What detention rate did Northgate agree to on load NFB-448213?', answer: 'Rate confirmation', why: 'The rate con is the written agreement for one load, including accessorial terms such as detention.' },
      { text: 'Which driver and trailer are on load 50218 right now?', answer: 'Dispatch board or TMS', why: 'Assignments are recorded on the carrier\'s own dispatch board or TMS, not on the posting or the rate con.' },
      { text: 'What rate is a shipper offering for a Memphis reefer load not yet booked?', answer: 'Load board', why: 'An unbooked load with a posted rate is still an offer on the marketplace; no rate con exists yet.' },
      { text: 'Is load 61022 picked up yet, and when was the last check call?', answer: 'Dispatch board or TMS', why: 'Live status and check calls are tracked in the carrier\'s own system while the load moves.' },
      { text: 'Which reference number does the broker want on the invoice?', answer: 'Rate confirmation', why: 'The broker\'s load number is on the rate con, and the invoice must copy it exactly.' }
    ] } },
    { h: '3. The shop wants approval' },
    { exercise: { type: 'choose', prompt: 'A shop calls for approval on a $1,450 brake job on T-415. Your fleet list shows T-415 is an owner-operator\'s tractor leased on, and the lease says the owner-operator pays their own repairs. What do you do?', options: [
      { text: 'Tell the shop the owner-operator approves and pays, connect them, and give dispatch the ETR', correct: true, why: 'The lease decides who pays. You still help the repair happen and keep dispatch informed about the load.' },
      { text: 'Approve it on the company account to save time, and sort it out with the driver later', correct: false, why: 'Approving on a unit your company doesn\'t own commits company money the lease says it doesn\'t owe.' },
      { text: 'Tell the shop it isn\'t your truck and end the call', correct: false, why: 'The truck may be carrying your company\'s load. Connect the right decision-maker and keep dispatch informed.' },
      { text: 'Ask the broker to approve it, since the broker booked the load', correct: false, why: 'Brokers arrange loads; they don\'t own trucks or pay for their repairs.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A Northgate broker rep phones you, the maintenance coordinator, asking when T-212 will be fixed. Company procedure routes broker updates through dispatch. What do you do?', o: ['Pass the ETR to dispatch so they update the broker', 'Give the broker the ETR yourself, since you know it', 'Tell the broker to call the repair shop directly', 'Send the broker a copy of the shop\'s repair estimate'], a: 0, e: 'Dispatch owns the customer and broker relationship and may be juggling a relay or a new appointment, so the update goes through them. Answering yourself can contradict dispatch\'s plan, sending the broker to the shop skips the carrier entirely, and a repair estimate is internal cost information.' },
    { t: 'scenario', q: 'Dispatch asks: "Is T-305 going to be down long? It has a 06:00 pickup tomorrow." What do they need from you?', o: ['A realistic ETR, how sure you are, and a call if it changes', 'The shop\'s name and number so they can call for updates', 'A copy of the full work order with the parts list on it', 'A promise that T-305 will be ready for the 06:00 pickup'], a: 0, e: 'Dispatch needs status, a realistic ETR with a confidence level, and early warning if it changes. Sending them to the shop makes them do your job, a parts list doesn\'t answer "when", and a promise you can\'t control breaks their plan when it slips.' }
  ],
  takeaways: ['On every unit call ask: whose truck, whose load, who needs to know?', 'USDOT number = safety identity; MC number = for-hire operating authority.'],
  tips: ['Give dispatch an ETR with a confidence level and a time for your next update.'],
  mistakes: ['Telling dispatch "no idea yet" with no time for the next update.']
});

/* from 03zzz9z1-audit-ops-beginner.js */
restoreDepth('operations.m1.l2', {
  minutes: opsMin('operations.m1.l2', 8),
  body: [
    { h: 'Why the clock matters more than the repair' },
    `A truck that is fixed at 17:00 is only useful if its driver can still drive. The two limits that catch new coordinators are the **11 hours of driving** and the **14-hour window**. They measure different things: the 11 counts hours behind the wheel; the 14 is wall-clock time from when the driver came on duty. Off-duty time during the day, such as a two-hour lunch, does **not** stop or extend the 14-hour window (49 CFR 395.3(a)(2)); only the sleeper-berth split, which compliance staff apply, changes that.`,
    { h: 'Reading a driver\'s clock, step by step' },
    { table: { head: ['Step', 'Example: T-130 at a shop', 'Result'], rows: [
      ['1. When did the driver come on duty?', '06:00', 'Window ends 06:00 + 14 h = **20:00**'],
      ['2. How much driving is used?', '5 hours driven before the breakdown', '11 − 5 = **6 h** of driving left'],
      ['3. When will the truck be ready?', 'ETR 15:00', '20:00 − 15:00 = **5 h** of window left'],
      ['4. Which limit is tighter?', '6 h of driving vs 5 h of window', 'The window: **5 h** of driving possible'],
      ['5. Does the run fit?', 'Delivery is 4.5 h of driving away', 'Yes, with 30 minutes to spare: tell dispatch now']
    ] } },
    { callout: { kind: 'tip', title: 'The break is often already taken', text: 'Since 2020 the 30-minute break can be any 30 straight minutes not driving, including on-duty time waiting at a shop (49 CFR 395.3(a)(3)(ii)). A driver who waited an hour for road service has usually met it.' } },
    { h: 'Worked example: the call that saved the delivery' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Coordinator (17:05)', 'T-130 is fixed and ready to roll.'], ['Dispatcher', 'The driver came on at 06:00. That leaves under three hours, and delivery is four and a half away.'], ['Coordinator', 'The shop finished late, it took two hours longer than quoted.'], ['Dispatcher', 'If you\'d told me at 15:00 I could have sent a relay driver. Now it delivers tomorrow.']] }
      ] },
      { label: 'Good', body: [
        { dialog: [['Coordinator (13:10)', 'The shop just found a second part is needed on T-130. ETR moves from 15:00 to about 17:00.'], ['Dispatcher', 'Then the driver only has three hours of window left. Delivery is four and a half.'], ['Coordinator', 'Right. Do you want me to hold the shop to 17:00 while you line up a relay?'], ['Dispatcher', 'Yes. I\'ll have a relay driver there by 17:00 and keep the delivery.']] }
      ] }
    ] },
    { h: 'Routing a truck to a shop' },
    { tiles: [
      { icon: 'alert', title: 'Clearance', text: 'Many trailers are about 13 ft 6 in tall. A low bridge on the way rules a shop out, however close it is.' },
      { icon: 'gauge', title: 'Weight limits', text: 'A posted bridge or road limit (for example 10 tons) is far below a loaded tractor-trailer.' },
      { icon: 'route', title: 'Truck routes', text: 'Some streets ban trucks. Ask the shop how trucks usually reach it.' },
      { icon: 'wrench', title: 'Fit and parts', text: 'Can the shop take a tractor and trailer in its yard, and does it work on this make?' }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: IFTA miles', text: 'IFTA counts **all** miles a qualified vehicle drives in each state or province, paid or not: miles to a shop, empty miles and test drives included. That is why the odometer reading on each work order matters, even though tax staff file the return.' } }
  ],
  practiceTitle: 'Clock, fuel and weight',
  practice: [
    { h: '1. Work out the driver\'s clock' },
    { exercise: { type: 'extract', sourceLabel: 'Breakdown call, T-144', source: 'Driver came on duty 07:00. Driven 4 h 30 min before the breakdown.\nShop ETR 13:30 (the driver has waited at the shop since 11:30).\nDelivery is 5 hours of driving from the shop.', fields: [
      { label: '14-hour window ends at (hh:mm)', accept: ['21:00', '2100', '21', '9:00 pm', '9 pm', '9pm'] },
      { label: 'Driving hours left under the 11-hour limit', accept: ['6.5', '6,5', '6 h 30', '6h30', '6:30'] },
      { label: 'Earliest arrival if the truck leaves at 13:30 (hh:mm)', accept: ['18:30', '1830', '6:30 pm', '6:30pm'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '07:00 + 14 h = 21:00. Driving left: 11 − 4.5 = 6.5 h. At 13:30 the window has 7.5 h left and the run needs 5 h, so both limits fit. The two hours waiting at the shop already count as the 30-minute break. 13:30 + 5 h = 18:30.' }] },
    { h: '2. What does the fuel data say?' },
    { exercise: { type: 'classify', prompt: 'Sort each fuel-data pattern by your first step.', categories: ['Book an inspection', 'Check the records first', 'Ask the driver'], items: [
      { text: 'One unit\'s MPG fell 12% over three weeks on the same lanes and loads', answer: 'Book an inspection', why: 'A steady drop on one truck points to tires, brakes or the engine. A technician should look at it.' },
      { text: 'DEF use is three times normal and the unit logged an SCR fault', answer: 'Book an inspection', why: 'Unusual DEF use with a matching fault code points to the aftertreatment system, which needs a technician.' },
      { text: 'Fuel was bought on a day the unit drove no miles', answer: 'Check the records first', why: 'The unit may have been in the shop, fueling a reefer, or the data may be wrong. Confirm before assuming anything.' },
      { text: 'Two fuel purchases on one card, 400 miles apart within the same hour', answer: 'Check the records first', why: 'That can\'t be one truck. Check the card records and tell security if they don\'t explain it.' },
      { text: 'Idle time doubled on a unit whose APU and HVAC both test fine', answer: 'Ask the driver', why: 'The equipment works, so the cause is likely habit or comfort. Start with a conversation, not a repair.' },
      { text: 'Idle time jumped during a week of very cold nights on a sleeper unit', answer: 'Ask the driver', why: 'Running the engine for heat is a likely reason. Ask whether the APU or heater was used before calling it a problem.' }
    ] } },
    { h: '3. Read the scale ticket' },
    { exercise: { type: 'choose', prompt: 'Scale ticket: steer 11,600 lb, drives 34,900 lb, trailer tandem 31,800 lb, gross 78,300 lb. What is the usual fix?', options: [
      { text: 'Slide the trailer tandems forward and rescale', correct: true, why: 'The drives are 900 lb over 34,000 lb and the trailer tandem has room. Sliding forward moves weight onto the trailer axles.' },
      { text: 'Slide the trailer tandems backward and rescale', correct: false, why: 'Sliding backward moves more weight onto the drives, which are already over.' },
      { text: 'Nothing: the gross is under 80,000 lb', correct: false, why: 'Each axle group has its own limit. A legal gross doesn\'t make an overloaded tandem legal.' },
      { text: 'Ask the shipper to take freight off', correct: false, why: 'The total is legal, so the weight only needs moving between axles, not removing.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A driver came on duty at 06:00 and took a two-hour off-duty lunch at 11:00. When does their 14-hour window end?', o: ['20:00: off-duty time doesn\'t extend it', '22:00: the 2 hours off pause the window', '17:00: 11 hours counted from 06:00', '21:00: a lunch break adds one hour'], a: 0, e: 'The 14-hour window is wall-clock time from coming on duty: 06:00 + 14 h = 20:00, and an off-duty lunch doesn\'t pause it. 22:00 treats the window like a stopwatch, 17:00 confuses it with the 11-hour driving limit, and no rule adds an hour for a break.' },
    { t: 'scenario', q: 'Loaded T-140 drives 40 miles out of route to a shop in the next state and back. How do those miles count for IFTA?', o: ['In the state where they were driven, like any miles', 'They are left out, because they earned no revenue', 'They count, but only because the truck was loaded', 'They are reported in the base state, where it is plated'], a: 0, e: 'IFTA reports every mile a qualified vehicle drives, by the state or province where it was driven, whether it earned money or not and whether loaded or empty. Leaving shop miles out or putting them all in the base state makes the return wrong.' }
  ],
  takeaways: ['The 11 counts driving; the 14 is wall-clock time from coming on duty, and lunch doesn\'t pause it.', 'IFTA counts every mile, including trips to shops.'],
  tips: ['Work the driver\'s clock in five steps: on-duty start, driving used, ETR, tighter limit, run time.'],
  mistakes: ['Thinking an off-duty lunch stops the 14-hour window.', 'Leaving shop trips out of the odometer record.']
});

/* from 03zzz9z1-audit-ops-beginner.js */
restoreDepth('operations.m2.l1', {
  minutes: opsMin('operations.m2.l1', 8),
  body: [
    { h: 'Why the invoice is where the money is won or lost' },
    `A carrier pays for fuel, drivers and repairs every week, but gets paid only when a customer approves its invoice. Each invoice that comes back for a fix costs time: if the terms run from receipt of a complete invoice, a rejection on day 20 can mean the payment clock starts again when the corrected one arrives. Getting it right the first time is the cheapest money a carrier ever makes.`,
    { h: 'Two deals on every brokered load' },
    `A brokered load has two separate agreements. The **shipper** pays the **broker** under their deal, and the **broker** pays the **carrier** under the rate confirmation. The carrier invoices only the broker, for the amounts on the rate con, and usually never sees what the shipper pays the broker.`,
    { ig: 'process', icon: 'dollar', title: 'Follow the money on a brokered load', items: [
      { icon: 'layers', t: 'Shipper pays broker', d: 'Under the shipper\'s own deal with the broker' },
      { icon: 'file', t: 'Carrier invoices broker', d: 'Amounts from the rate con, with proof' },
      { icon: 'check-circle', t: 'Broker approves', d: 'Matches invoice to rate con and POD' },
      { icon: 'dollar', t: 'Broker pays carrier', d: 'Or pays the factoring company, if the invoice was sold' }
    ], note: 'On a direct load there is no broker: the carrier invoices the shipper.' },
    { h: 'Worked example: building the lines' },
    `Load NFB-448213 from the lesson's example. Every line on the invoice points to a document that proves it.`,
    { table: { head: ['Invoice line', 'Amount', 'Proof'], rows: [
      ['Linehaul, Dallas TX to Atlanta GA', '$1,900.00', 'Rate confirmation'],
      ['Fuel surcharge (flat)', '$250.00', 'Rate confirmation'],
      ['Detention: in 06:40, out 11:10, 2 h free, 2.5 h × $50', '$125.00', 'In/out times on the signed BOL'],
      ['Lumper reimbursement', '$185.00', 'Lumper receipt'],
      ['**Total due, Net 30**', '**$2,460.00**', 'All of the above, with the signed POD']
    ] } },
    { tabs: [
      { label: 'Weak invoice', body: [
        { ul: ['Bill to: Harbor Foods Co. (the shipper)', 'Reference: "Dallas load, June"', 'One line: "Freight charges $2,460"'] },
        { dialog: [['Broker AP', 'We can\'t find this. Which load number? And it\'s billed to our customer, not to us.'], ['Carrier', 'It\'s the Dallas to Atlanta run on the 12th.'], ['Broker AP', 'Please reissue it to Northgate with our load number and the charges itemized.']] }
      ] },
      { label: 'Good invoice', body: [
        { ul: ['Bill to: Northgate Freight Brokerage', 'Invoice CFL-1045, dated 06/14, Net 30', 'Load NFB-448213, exactly as on the rate con', 'Four itemized lines, each with its proof attached'] },
        { dialog: [['Broker AP', 'Load number matches, lines match the rate con, POD and receipts attached. Approved for the next payment run.']] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: three documents, three jobs', text: 'The **rate confirmation** is the agreement made before pickup. The **BOL** describes the freight and travels with it. The **invoice** is the bill sent after delivery. Each is a different paper; the invoice is built from the other two.' } }
  ],
  practiceTitle: 'Build the invoice lines',
  practice: [
    { h: '1. Name each line' },
    { exercise: { type: 'classify', prompt: 'Which kind of invoice line is each charge?', categories: ['Linehaul', 'Fuel surcharge', 'Accessorial'], items: [
      { text: '$1,900 for moving the load from Dallas to Atlanta', answer: 'Linehaul', why: 'The base price for the move from pickup to delivery is the linehaul.' },
      { text: '$250 flat to cover diesel cost on the trip', answer: 'Fuel surcharge', why: 'A fuel surcharge adjusts for fuel prices; here it is a flat amount set on the rate con.' },
      { text: '$125 for 2.5 hours waiting past free time', answer: 'Accessorial', why: 'Detention is an extra service beyond the basic move, so it is an accessorial charge.' },
      { text: '$185 reimbursed for the crew that unloaded the trailer', answer: 'Accessorial', why: 'A lumper reimbursement is an extra beyond the move and needs its own receipt.' },
      { text: '$0.42 per mile, tied to the weekly diesel price', answer: 'Fuel surcharge', why: 'A per-mile amount that follows diesel prices is a fuel surcharge.' },
      { text: '$2,300 for a direct move from Fresno to Phoenix', answer: 'Linehaul', why: 'This is the price for the move itself, with no extra service named.' }
    ] } },
    { h: '2. Add it up' },
    { exercise: { type: 'extract', sourceLabel: 'Rate con and delivery, load RL-30517', source: 'Linehaul: $2,050.00\nFuel surcharge: $0.42 per mile · 600 miles\nLumper: $150.00, receipt attached\nNo detention (truck unloaded within free time)', fields: [
      { label: 'Fuel surcharge ($)', accept: ['252', '252.00', '$252', '$252.00'] },
      { label: 'Invoice total ($)', accept: ['2452', '2,452', '2452.00', '2,452.00', '$2,452', '$2,452.00'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Fuel surcharge: 600 × $0.42 = $252. Total: $2,050 + $252 + $150 = $2,452. No detention line, because the truck left within free time.' }] },
    { h: '3. Which invoice gets matched fastest?' },
    { exercise: { type: 'choose', prompt: 'Northgate\'s accounts payable team matches each invoice to a load before paying. Which reference line helps them most?', options: [
      { text: '"Load NFB-448213 · Invoice CFL-1045"', correct: true, why: 'The broker\'s own load number lets their system find the rate con and POD at once.' },
      { text: '"Dallas to Atlanta, June 12"', correct: false, why: 'A broker moves many loads on that lane; a city pair and a date don\'t identify one.' },
      { text: '"Driver: Sam, truck T-212"', correct: false, why: 'Your driver and truck mean nothing in the broker\'s system.' },
      { text: '"Invoice CFL-1045" alone', correct: false, why: 'Your invoice number is needed, but without their load number they have to search by hand.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Why does Northgate want its own load number, NFB-448213, on Crestline\'s invoice?', o: ['So it can match the bill to its load and rate con', 'Because FMCSA requires a broker number on invoices', 'So the shipper can track the truck on the map', 'Because it replaces Crestline\'s own invoice number'], a: 0, e: 'The broker\'s accounts payable team finds the load, the rate con and the POD by that number. No federal rule requires it, it has nothing to do with tracking, and the carrier still needs its own unique invoice number as well.' },
    { t: 'scenario', q: 'Harbor Foods shipped through Northgate. Harbor Foods\' accounts payable emails Crestline asking for the invoice for load NFB-448213. What does Crestline do?', o: ['Explain politely that it bills Northgate, its customer', 'Send the invoice to Harbor Foods so it gets paid sooner', 'Send one invoice to each of them to be safe', 'Ask Northgate whether to bill Harbor Foods instead'], a: 0, e: 'On a brokered load the carrier\'s customer is the broker, so Crestline invoices Northgate and Harbor Foods pays Northgate under their own deal. Billing the shipper or both creates a duplicate claim, and the rate con already settles who pays.' }
  ],
  takeaways: ['A brokered load has two deals: shipper to broker, broker to carrier. The carrier bills the broker.', 'Every invoice line points to a document that proves it.'],
  tips: ['Itemize: linehaul, fuel and each accessorial on its own line.'],
  mistakes: ['One lump "freight charges" line with no breakdown.']
});

/* from 03zzz9z1-audit-ops-beginner.js */
restoreDepth('operations.m2.l2', {
  minutes: opsMin('operations.m2.l2', 8),
  body: [
    { h: 'Why one missing paper holds the money' },
    `A customer's accounts payable team checks your invoice against the paperwork before it pays. If a line has no proof, they either hold that line, as in the lumper example, or hold the whole invoice until you send it. Either way the work is done and paid for by the carrier, but the money waits. Documents are cheapest to get at the dock and most expensive to get two weeks later.`,
    { h: 'Read a POD in 30 seconds' },
    { ol: [
      '**Signature and printed name** of the receiver: a scribble with no name is hard to prove.',
      '**Date and time** of delivery, plus in and out times if you will bill detention.',
      '**Count**: pieces or pallets received match the BOL.',
      '**Exceptions**: any OS&D note (overage, shortage, damage). "No exceptions" or no note is a clean POD.',
      '**Seal**: the seal number matches the BOL and was intact when the receiver cut it.'
    ] },
    { callout: { kind: 'info', title: 'Common confusion: BOL or POD?', text: 'They are often the **same paper at two moments**. At pickup the shipper and driver sign the BOL. At delivery the receiver signs it too, noting any problems, and that signed copy becomes the proof of delivery. An unsigned BOL is not a POD.' } },
    { h: 'Worked example: at the dock, before the driver leaves' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Driver', 'Unloaded, heading out. Paid the lumper $185 cash.'], ['Dispatcher', 'Okay, drive safe.']] },
        { ul: ['No photo of the signed BOL, the in/out times or the lumper receipt.', 'A week later the receipt is lost and the detention times can\'t be shown.'] }
      ] },
      { label: 'Good', body: [
        { dialog: [['Driver', 'Unloaded, heading out. Paid the lumper $185 cash.'], ['Dispatcher', 'Before you go: photo of the signed BOL with the in and out times, and the lumper receipt, please.'], ['Driver', 'Sent. The receiver wrote "1 carton crushed" on it.'], ['Dispatcher', 'Good catch. Photo the carton too. I\'ll tell billing about the exception.']] },
        { ul: ['Every document captured before the truck leaves.', 'The exception is known before the invoice goes, not after.'] }
      ] }
    ] }
  ],
  practiceTitle: 'Check the paper trail',
  practice: [
    { h: '1. What should you check on this POD?' },
    { exercise: { type: 'multi', prompt: 'A driver sends a photo of the signed BOL for load NFB-448213. Which details do you check before billing? Select all that apply.', options: [
      { text: 'The receiver\'s signature and printed name', correct: true, why: 'This is what makes the BOL a proof of delivery the customer will accept.' },
      { text: 'Pallet count against the BOL\'s pickup count', correct: true, why: 'A lower count at delivery means a shortage the customer may deduct.' },
      { text: 'Any exception note such as "damaged" or "short"', correct: true, why: 'Exceptions can change what is paid, so billing must know before submitting.' },
      { text: 'In and out times at the receiver', correct: true, why: 'They prove detention; without them the detention line can be refused.' },
      { text: 'The driver\'s fuel receipt from that morning', correct: false, why: 'Fuel receipts aren\'t part of the delivery proof; the fuel surcharge comes from the rate con.' },
      { text: 'The broker\'s MC number', correct: false, why: 'That belongs on the rate con and was checked at booking; it proves nothing about delivery.' }
    ] } },
    { h: '2. The paper trail in time order' },
    { exercise: { type: 'order', prompt: 'Put the documents of one load in the order they come into existence.', items: ['Rate confirmation signed', 'BOL signed at pickup, seal number written on it', 'In and out times recorded at delivery', 'Receiver signs the BOL as the POD', 'Lumper receipt handed to the driver', 'Invoice packet assembled with all of it'] } },
    { h: '3. The amounts don\'t match' },
    { exercise: { type: 'choose', prompt: 'The lumper receipt shows $210. The driver\'s text said $185. What do you bill?', options: [
      { text: 'Check with the driver, then bill what the receipt proves', correct: true, why: 'The receipt is the proof the customer will check. A quick check with the driver explains the gap first.' },
      { text: '$185, because the driver said so first', correct: false, why: 'The customer reimburses what the receipt shows, not what was texted.' },
      { text: '$210 plus $25 for the confusion', correct: false, why: 'There is no charge for confusion. Bill only what is agreed and proven.' },
      { text: 'Leave the lumper off to avoid a question', correct: false, why: 'That gives away money the carrier really paid and can prove.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'At the receiver, the clerk writes "1 pallet damaged" on the BOL and hands it to your driver to sign. The driver calls you. What do you say?', o: ['Sign it with the note and photo the pallet and BOL', 'Refuse to sign until the clerk removes the note', 'Sign a clean copy and keep the noted one for us', 'Leave without signing and let billing sort it out'], a: 0, e: 'The note records what the receiver saw; signing it with photos protects everyone and lets billing know before the invoice goes. Refusing or leaving unsigned leaves no POD at all, and signing a separate clean copy hides the exception, which turns into a dispute later.' },
    { t: 'scenario', q: 'Northgate paid the linehaul on CFL-1045 but held the $185 lumper line. What is the most likely reason?', o: ['The lumper receipt wasn\'t in the packet', 'Lumper charges are paid in a separate month', 'The POD was signed by the receiver, not the shipper', 'Fuel receipts weren\'t attached to the invoice'], a: 0, e: 'Each accessorial needs its own proof, and a lumper line needs the lumper receipt. Holding one line while paying the rest is exactly what the lesson\'s example shows. A POD should be signed by the receiver, and fuel receipts don\'t support any line here.' }
  ],
  takeaways: ['Read every POD for signature, count, exceptions and times before billing.', 'Capture documents at the dock, before the truck leaves.'],
  tips: ['Ask drivers for photos of the signed BOL and any receipt before they pull out.'],
  mistakes: ['Finding out about a damage note after the invoice was sent.']
});

/* from 03zzz9z1-audit-ops-beginner.js */
restoreDepth('operations.m2.l3', {
  minutes: opsMin('operations.m2.l3', 8),
  body: [
    { h: 'Why speed and order matter' },
    `Payment terms usually start when the customer receives a complete invoice. A load delivered on the 1st and invoiced on the 11th is paid ten days later than one invoiced on the 2nd. Across a fleet that moves hundreds of loads a month, that delay is real money the carrier has already spent on fuel and wages.`,
    { h: 'Where the paperwork lives: the TMS' },
    `A **TMS (transportation management system)** is the software a carrier uses to enter loads, dispatch drivers, store documents such as rate cons and PODs, and create invoices. When billing says "pull it from the TMS", it means the load record where everything for that load is kept.`,
    { h: 'How invoices reach the customer' },
    { table: { head: ['Method', 'How it works', 'Watch for'], rows: [
      ['Email', 'Invoice and documents as PDFs to the customer\'s billing address', 'The right address (not a general inbox) and the load number in the subject'],
      ['Customer portal', 'Upload into the broker\'s or shipper\'s website, filling its required fields', 'Every required field filled; all documents uploaded together'],
      ['EDI', 'Computer-to-computer messages; the freight invoice is the X12 "210" message', 'Set up between both companies\' systems; documents may still be sent separately'],
      ['Factoring company', 'The carrier sends the invoice to its factor, which bills the customer', 'The customer must be told to pay the factor, not the carrier']
    ] } },
    { callout: { kind: 'info', title: 'Common confusion: submitted, approved, paid', text: 'Three different moments. **Submitted**: the customer has it. **Approved**: they checked it and scheduled payment. **Paid**: the money arrived and was applied to the invoice. A portal status of "received" is not approval, and approval is not cash.' } },
    { h: 'Worked example: the same-day invoice' },
    { tabs: [
      { label: 'Month-end batch', body: [
        { dialog: [['Billing clerk (30th)', 'Building this month\'s invoices. Where\'s the POD for the load delivered on the 3rd?'], ['Dispatcher', 'That driver has run five loads since. I\'ll ask the driver to dig through the cab.'], ['Billing clerk', 'And the broker\'s portal now wants a delivery-appointment number too.']] },
        { ul: ['27 days of unbilled work.', 'Documents harder to find, and the customer\'s rules may have changed.'] }
      ] },
      { label: 'Same day', body: [
        { dialog: [['Driver (16:10)', 'Delivered. Signed BOL photo and lumper receipt sent in the app.'], ['Billing clerk (16:40)', 'Got them. Signature readable, times on the BOL. Invoice CFL-1045 is in Northgate\'s portal.']] },
        { ul: ['Invoice out the day the POD arrived.', 'Any gap is found while the driver still remembers the stop.'] }
      ] }
    ] }
  ],
  practiceTitle: 'Run the workflow',
  practice: [
    { h: '1. Where should it have been caught?' },
    { exercise: { type: 'classify', prompt: 'Each problem reached billing. At which step should it have been caught?', categories: ['At booking (rate con)', 'At the dock (driver)', 'At billing (before submitting)'], items: [
      { text: 'The rate con has no detention terms, though detention was agreed by phone', answer: 'At booking (rate con)', why: 'Missing terms are fixed by asking for a corrected rate con before pickup.' },
      { text: 'The rate con shows $200 less than the rate agreed by phone', answer: 'At booking (rate con)', why: 'Rate differences must be fixed in writing before the truck rolls.' },
      { text: 'No in and out times were written on the BOL', answer: 'At the dock (driver)', why: 'Only the driver at the facility can get the times recorded and signed.' },
      { text: 'The receiver signed but didn\'t print a name', answer: 'At the dock (driver)', why: 'The driver can ask for a printed name on the spot; a week later it is hard.' },
      { text: 'The invoice shows load NFB-448231 instead of NFB-448213', answer: 'At billing (before submitting)', why: 'A typo made while preparing the invoice is caught by the pre-submission check.' },
      { text: 'The invoice was emailed although the broker requires its portal', answer: 'At billing (before submitting)', why: 'The submission method is checked when sending, against the customer\'s rules.' }
    ] } },
    { h: '2. Put the steps in order' },
    { exercise: { type: 'order', prompt: 'Put the billing steps for one load in order.', items: ['Collect the signed POD and receipts', 'Prepare the invoice from the rate con', 'Run the pre-submission checklist', 'Submit by the customer\'s required method', 'Log the submission date and due date', 'Apply the payment when it arrives'] } },
    { h: '3. When should it go out?' },
    { exercise: { type: 'choose', prompt: 'Load 61022 delivered Tuesday. A readable signed BOL and the lumper receipt arrived in the app Tuesday evening. When do you invoice?', options: [
      { text: 'Wednesday morning, once the checklist passes', correct: true, why: 'Invoice as soon as the packet is complete: every day of delay is a day later the carrier is paid.' },
      { text: 'At month-end, with the other loads', correct: false, why: 'Batching delays payment by weeks and makes missing documents harder to find.' },
      { text: 'After the customer asks for it', correct: false, why: 'Customers rarely ask; an invoice not sent is simply not paid.' },
      { text: 'Once the original paper BOL is mailed in', correct: false, why: 'Most customers accept a clear scan or photo. Check their rules, but don\'t wait by default.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Ten days after you submitted CFL-1045, Northgate\'s portal shows "Received, under review." What does that tell you?', o: ['They have it, but it isn\'t approved or paid yet', 'It is approved and payment is already on the way', 'It was rejected and needs to be sent again', 'Payment has been made and applied to the load'], a: 0, e: 'Received means submitted, not approved, and approved is not paid. There is nothing to fix yet: track the due date and follow up if it passes. Resending would create a duplicate.' },
    { t: 'scenario', q: 'A broker\'s portal requires "Carrier invoice #" and "Load #" fields. To save time you leave them blank and upload the PDF. What is the likely result?', o: ['The invoice is held until the fields are filled', 'It is paid normally, since the PDF shows both', 'It is paid early, because the upload was quick', 'It goes through, and the fields are filled for you'], a: 0, e: 'Portals use their required fields to match and route invoices. Missing fields usually hold the invoice, as the lesson\'s portal example shows; the PDF alone doesn\'t replace the fields.' }
  ],
  takeaways: ['Submitted, approved and paid are three different moments.', 'Invoice the day the complete packet arrives.'],
  tips: ['Check each customer\'s submission rules once and save them in the customer record.'],
  mistakes: ['Treating a portal\'s "received" status as approval.']
});

/* from 03zzz9z1-audit-ops-beginner.js */
restoreDepth('operations.m2.l4', {
  minutes: opsMin('operations.m2.l4', 8),
  body: [
    { h: 'Why accessorials leak money' },
    `An accessorial is earned when the event happens, but it is only paid when three things line up: the rate con (or a written approval) allows it, the right notice was given at the right time, and the proof is in the packet. Miss any one and the carrier usually does the work for free. Detention is the most common leak: the driver waits for hours, nobody records the times, and the charge can't be billed.`,
    { h: 'Detention, step by step' },
    { ol: [
      '**Start time.** Read the rate con: many start the clock at the appointment time or at arrival, whichever is later. Arriving early doesn\'t start it sooner.',
      '**End time.** When the truck left (the out time on the BOL or time sheet).',
      '**Subtract the free time** (often 2 hours).',
      '**Round as the agreement says.** Some pay per full hour, some per quarter hour.',
      '**Multiply by the rate**, and check that notice was given if the rate con requires it.'
    ] },
    { h: 'Worked example: notice at the two-hour mark' },
    { tabs: [
      { label: 'Late notice', body: [
        { dialog: [['Dispatcher (13:40)', 'Our truck on NFB-450122 waited from 08:00 to 13:30 at the receiver. We\'ll bill 3.5 hours of detention.'], ['Broker', 'Our rate con requires notice before free time ends. This is the first we\'ve heard of it. Detention is declined.']] },
        { ul: ['Five and a half hours of waiting, $0 recovered.'] }
      ] },
      { label: 'Notice on time', body: [
        { dialog: [['Dispatcher (09:50)', 'NFB-450122: checked in 07:45 for the 08:00 appointment, still not unloaded. Free time ends 10:00. Receiver says about two more hours.'], ['Broker', 'Noted. Send the in and out times with the invoice.'], ['Dispatcher (13:35)', 'Out at 13:30, times on the signed BOL. Billing 3.5 hours.']] },
        { ul: ['Notice before free time ended, times on the BOL: 3.5 h × $50 = $175 recovered.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusions', text: '**Detention vs layover**: detention is waiting at a stop measured in hours; layover is a driver held overnight or for a day. **Detention vs TONU**: detention is paid for waiting on a load that moves; TONU is paid when the load is cancelled after the truck was dispatched. **Net 30** counts calendar days, not business days, from the date the agreement names.' } },
    { h: 'Recourse or non-recourse factoring' },
    `With **recourse** factoring, if the customer never pays, the factoring company can charge the invoice back to the carrier, who then owes the advance. **Non-recourse** usually protects the carrier only when the customer can't pay because of its own financial failure (for example, bankruptcy), not when it refuses to pay because of a dispute over the load. Read the agreement; terms differ.`
  ],
  practiceTitle: 'Bill the extras',
  practice: [
    { h: '1. Name the accessorial' },
    { exercise: { type: 'classify', prompt: 'Which accessorial fits each event?', categories: ['Detention', 'Layover', 'TONU', 'Lumper'], items: [
      { text: 'Truck waited 5 hours at the receiver, then unloaded', answer: 'Detention', why: 'Waiting past free time at a stop on a load that moves is detention.' },
      { text: 'Shipper loaded the truck 3 hours after free time ended', answer: 'Detention', why: 'Detention applies at pickup too, if the rate con allows it.' },
      { text: 'Receiver couldn\'t take the load until the next morning; the driver held overnight', answer: 'Layover', why: 'A driver held overnight or for a day is layover, not hourly detention.' },
      { text: 'Broker cancelled after the truck arrived at the shipper', answer: 'TONU', why: 'The truck was ordered and dispatched but never used: truck ordered not used.' },
      { text: 'Load cancelled after the truck drove 90 empty miles to the pickup', answer: 'TONU', why: 'Dispatched and cancelled before loading is TONU, with proof of dispatch.' },
      { text: 'A third-party crew unloaded the trailer and the driver paid $165', answer: 'Lumper', why: 'Paying an unloading crew, then being reimbursed with the receipt, is a lumper charge.' }
    ] } },
    { h: '2. Count the detention' },
    { exercise: { type: 'extract', sourceLabel: 'Rate con terms and BOL times, load NFB-450340', source: 'Appointment: 09:00. Arrived: 08:30. Out: 13:15.\nDetention: clock starts at the appointment or arrival, whichever is later.\n2 hours free, then $60 per hour, billed in quarter hours.', fields: [
      { label: 'Billable hours', accept: ['2.25', '2,25', '2 h 15', '2h15', '2:15'] },
      { label: 'Detention ($)', accept: ['135', '135.00', '$135', '$135.00'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Start at the later time: 09:00 (arriving at 08:30 doesn\'t start it). 09:00 to 13:15 = 4.25 h. Minus 2 free hours = 2.25 h. 2.25 × $60 = $135.' }] },
    { h: '3. The factored invoice that wasn\'t paid' },
    { exercise: { type: 'choose', prompt: 'Crestline factored a $2,460 invoice under a recourse agreement. Ninety days later the broker still hasn\'t paid and won\'t answer. What usually happens?', options: [
      { text: 'The factor can charge the unpaid invoice back to Crestline', correct: true, why: 'Recourse means the carrier carries the risk of non-payment and may have to repay the advance.' },
      { text: 'The factor absorbs the loss, since it bought the invoice', correct: false, why: 'That describes non-recourse, and even then usually only for a customer that can\'t pay.' },
      { text: 'FMCSA pays Crestline from the broker\'s bond automatically', correct: false, why: 'A claim on a broker\'s bond has to be filed; nothing is paid automatically.' },
      { text: 'Crestline re-invoices the shipper, Harbor Foods, directly', correct: false, why: 'The shipper isn\'t Crestline\'s customer and has its own deal with the broker.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Northgate received the complete CFL-1047 packet on 09/20. Terms: Net 30 from receipt of a complete invoice. When is it due?', o: ['10/20, thirty calendar days after receipt', '10/30, thirty days after the end of September', '11/01, thirty business days after receipt', '10/18, thirty days after the delivery date'], a: 0, e: 'Net 30 counts calendar days from the date the terms name, here the receipt of the complete invoice: 09/20 + 30 days = 10/20. Counting from month-end, in business days, or from delivery uses a start the agreement doesn\'t name.' },
    { t: 'scenario', q: 'The receiver can\'t unload until tomorrow, so your driver waits overnight. The rate con says "Layover $250/day with broker approval." What do you need to bill it?', o: ['The broker\'s approval, plus the dates and reason', 'In and out times only, as for detention', 'A lumper receipt from the receiver\'s dock', 'Nothing more: the rate con already allows it'], a: 0, e: 'This rate con pays layover only with the broker\'s approval, so get it in writing, with the dates and the reason. Detention times alone don\'t prove an approved layover, a lumper receipt is for unloading, and "allowed with approval" still needs the approval.' }
  ],
  takeaways: ['An accessorial is paid when the terms, the notice and the proof all line up.', 'Detention starts at the time the rate con names, often the later of arrival and appointment.'],
  tips: ['Set a reminder at the end of free time on every stop that runs long.'],
  mistakes: ['Starting the detention clock at an early arrival.', 'Assuming non-recourse factoring covers a disputed load.']
});

/* from 03zzz9z1-audit-ops-beginner.js */
restoreDepth('operations.m2.l5', {
  minutes: opsMin('operations.m2.l5', 6),
  body: [
    { h: 'Why a fix needs a note' },
    `The person who rejected an invoice sees dozens a day. A corrected invoice with no explanation looks like the same one sent again and can be rejected again, or flagged as a duplicate. A short note ("Corrected load # to NFB-448213 per rate con") lets them approve it in seconds.`,
    { h: 'Short pay: paid, but less' },
    `A **short pay** is a payment for less than the invoice total, often with no message. Before you argue, find out which line was cut and why: compare the payment with each line. Then send the proof for that line, or accept the cut if your own invoice was wrong.`,
    { table: { head: ['Amount missing', 'Most likely line', 'What to send'], rows: [
      ['$185', 'The lumper reimbursement', 'The lumper receipt'],
      ['$125', 'Detention', 'Signed in/out times and the notice email'],
      ['$200', 'Linehaul billed above the rate con', 'Nothing, if the rate con says less: correct the invoice']
    ] } },
    { h: 'Worked example: fixing a rejection' },
    { tabs: [
      { label: 'Resent unchanged', body: [
        { dialog: [['Carrier', 'Resending CFL-1046, please process.'], ['Broker AP', 'Same load number as before, NFB-448231. Still not in our system. Rejected again.']] }
      ] },
      { label: 'Fixed with a note', body: [
        { dialog: [['Carrier', 'CFL-1046 corrected: load # changed to NFB-448213 per your rate con, linehaul to $1,900, detention to 2.5 h ($125), lumper receipt attached. New total $2,460.'], ['Broker AP', 'Matches the rate con now. Approved.']] }
      ] }
    ] },
    { callout: { kind: 'tip', title: 'Common confusion: correct or reissue?', text: 'Follow your accounting process and the customer\'s rules. If you must issue a new invoice number, void the old one and say so in the note ("Replaces CFL-1046, voided"). Two open invoices for one load look like double billing.' } }
  ],
  practiceTitle: 'Fix it once',
  practice: [
    { h: '1. Work a rejection' },
    { exercise: { type: 'order', prompt: 'Put the steps for handling a rejected invoice in order.', items: ['Read the rejection reason exactly', 'Find the document or line it points to', 'Fix only that problem', 'Add a note saying what changed', 'Resubmit by the customer\'s required method', 'Log the rejection reason for your weekly review'] } },
    { h: '2. Find the short pay' },
    { exercise: { type: 'choose', prompt: 'Invoice CFL-1045 was $2,460 (linehaul $1,900, fuel $250, detention $125, lumper $185). Northgate paid $2,275 with no note. What do you check first?', options: [
      { text: 'Whether the lumper receipt was in the packet', correct: true, why: '$2,460 − $2,275 = $185, exactly the lumper line, so that line\'s proof is the first thing to check.' },
      { text: 'Whether the fuel surcharge matched the rate con', correct: false, why: 'The fuel line is $250, not $185. The missing amount points to the lumper.' },
      { text: 'Whether the detention times were on the BOL', correct: false, why: 'Detention is $125; the missing $185 doesn\'t match it.' },
      { text: 'Whether to send a second invoice for $185', correct: false, why: 'A second invoice looks like a duplicate. Find out why the line was cut first.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Your rejection log shows 9 of this month\'s 14 rejections say "POD unreadable." What is the best fix?', o: ['Drivers check each POD photo is readable at the dock', 'Resend each rejected invoice faster when it comes back', 'Switch those brokers from the portal to email', 'Ask brokers to accept unreadable PODs from you'], a: 0, e: 'A pattern in the log points to a process to fix at its source: the photo taken at the dock. Resending faster still loses days, changing the submission method doesn\'t make a photo readable, and customers need proof they can read.' },
    { t: 'scenario', q: 'You must reissue a corrected invoice under a new number, CFL-1052, for load NFB-448213. What else do you do?', o: ['Void CFL-1046 and note that CFL-1052 replaces it', 'Leave CFL-1046 open in case the new one is lost', 'Send CFL-1052 without a note, since it is new', 'Ask the broker to delete CFL-1046 from its system'], a: 0, e: 'Two open invoices for one load look like double billing and get held. Void the old one in your own system and say in the note which invoice the new one replaces. The broker can\'t clean up your records for you.' }
  ],
  takeaways: ['A correction without a note looks like the same invoice sent again.', 'On a short pay, find the missing line before you argue.'],
  tips: ['Match the missing amount to a line: it usually points straight at the missing proof.'],
  mistakes: ['Leaving the old invoice open after reissuing under a new number.']
});

/* from 03zzz9z1-audit-ops-beginner.js */
restoreDepth('operations.m5.l1', {
  minutes: opsMin('operations.m5.l1', 8),
  body: [
    { h: 'What a tender is' },
    `A **tender** is a customer's or broker's offer of a load: pickup and delivery, times, equipment, rate and rules. It arrives by email, through a portal, or by EDI (the X12 "204" load tender message, answered with a "990" accept or decline). The customer usually gives a deadline to accept. Once accepted, order entry turns it into a load in the TMS that dispatch and billing both work from.`,
    { h: 'Why one wrong field costs so much' },
    { ig: 'process', icon: 'alert', title: 'How one entry mistake travels', items: [
      { icon: 'file', t: 'Wrong appointment entered', d: '07:00 typed as 17:00' },
      { icon: 'route', t: 'Dispatch plans to it', d: 'Driver booked on another load first' },
      { icon: 'clock', t: 'Pickup missed', d: 'Shipper reworks or cancels the slot' },
      { icon: 'dollar', t: 'Costs land', d: 'Lost load, unhappy customer, wasted miles' }
    ], note: 'The cheapest place to fix a mistake is before you accept the tender.' },
    { h: 'Four numbers that look alike' },
    { table: { head: ['Number', 'Whose it is', 'What it is for'], rows: [
      ['Load number', 'The broker or customer', 'Identifies the shipment; copied exactly onto the invoice'],
      ['Pickup number', 'The shipper', 'The driver gives it at the gate or dock so the freight is released'],
      ['PO number', 'The buyer (often the receiver)', 'Purchase order the receiver checks the freight against'],
      ['BOL number', 'The shipper\'s shipping paper', 'Identifies the bill of lading for that shipment']
    ] } },
    { callout: { kind: 'warning', title: 'Common confusion: a temperature with no unit', text: 'A reefer set-point of "-18" means very different things: **-18 °C is about 0 °F**, while **-18 °F is about -28 °C**. Never guess the unit. Ask, and record it with the unit (for example "-10 °F continuous").' } },
    { h: 'Worked example: one question before accepting' },
    { tabs: [
      { label: 'Guessed', body: [
        { dialog: [['Order entry', '(types "-18" into the set-point field and accepts)'], ['Driver at shipper, next day', 'Trailer is at -18 °F. The shipper\'s paperwork says 0 °F for this ice cream.'], ['Shipper', 'That\'s colder than our spec. Fix the setting before we load.']] }
      ] },
      { label: 'Asked', body: [
        { dialog: [['Order entry', 'Load RL-30910 shows set-point -18 with no unit. Is that Celsius or Fahrenheit?'], ['Broker', 'Celsius. Their spec is 0 °F. I\'ll send a corrected tender.'], ['Order entry', 'Thanks. Accepting once the corrected tender arrives.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Enter it right',
  practice: [
    { h: '1. Pull the key fields from a tender' },
    { exercise: { type: 'extract', sourceLabel: 'Tender RL-30910 (Ridgeway Logistics, fictional)', source: 'Pickup: Joliet IL DC · Thu 07:00 Central · Pickup # 55120\nDelivery: Indianapolis IN store DC · Thu 13:00 Eastern · PO 4471-88\nEquipment: 53 ft reefer · 34 °F continuous\nRate: $1,180 all-in · Detention $50/h after 2 h free', fields: [
      { label: 'Pickup number', accept: ['55120'] },
      { label: 'Delivery PO number', accept: ['4471-88', '447188', '4471 88'] },
      { label: 'Time zone of the delivery appointment', accept: ['eastern', 'et', 'est', 'edt', 'eastern time'] }
    ] } },
    { h: '2. Which number is it?' },
    { exercise: { type: 'classify', prompt: 'Sort each description by the number it describes.', categories: ['Load number', 'Pickup number', 'PO number'], items: [
      { text: 'The broker\'s ID for the shipment, copied onto your invoice', answer: 'Load number', why: 'The load number identifies the shipment in the broker\'s system and must match on the invoice.' },
      { text: 'RL-30910, printed at the top of the rate confirmation', answer: 'Load number', why: 'The header of the rate con carries the broker\'s load number.' },
      { text: 'The number the guard asks for before letting the driver load', answer: 'Pickup number', why: 'The shipper releases freight against its pickup number; without it the driver may wait at the gate.' },
      { text: '"Release # 55120 required at the shipping office"', answer: 'Pickup number', why: 'A release number at the shipper is a pickup number by another name.' },
      { text: 'The buyer\'s order number the receiver checks the pallets against', answer: 'PO number', why: 'A purchase order is the buyer\'s order; the receiver matches the delivery to it.' },
      { text: 'Receiver\'s rule: "No PO on the paperwork, no unload"', answer: 'PO number', why: 'Receivers often refuse freight they can\'t match to a purchase order.' }
    ] } },
    { h: '3. Will it make the appointment?' },
    { exercise: { type: 'choose', prompt: 'Load RL-30910 leaves the Joliet DC at 09:00 Central. The run to Indianapolis takes about 3.5 hours. The delivery appointment is 13:00 Eastern. What do you tell dispatch?', options: [
      { text: 'It arrives about 13:30 Eastern, 30 minutes late: ask for a later slot now', correct: true, why: '09:00 Central + 3.5 h = 12:30 Central, which is 13:30 Eastern. Asking now gives the receiver time to move it.' },
      { text: 'It arrives about 12:30, half an hour early', correct: false, why: 'That forgets the clocks: Indianapolis is an hour ahead of Joliet.' },
      { text: 'It arrives right on 13:00', correct: false, why: 'Neither clock gives 13:00: it is 12:30 Central, 13:30 Eastern.' },
      { text: 'It arrives about 11:30 Eastern, with time to spare', correct: false, why: 'That subtracts the hour instead of adding it. Eastern is ahead of Central.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A tender for frozen desserts lists the reefer set-point as "-18" with no unit. What do you do before accepting?', o: ['Ask the broker to confirm the unit, in writing', 'Enter -18 °F, since US loads use Fahrenheit', 'Enter -18 °C and let the driver convert it', 'Enter -18 and let the shipper set the unit'], a: 0, e: '-18 °C is about 0 °F, while -18 °F is about -28 °C, so the unit changes the load completely. Ask, and record the answer with its unit. Assuming Fahrenheit, passing the conversion to the driver, or leaving it to the shipper all risk a trailer at the wrong temperature.' },
    { t: 'scenario', q: 'A tender arrived at 09:05: "Accept by 10:00." At 09:50 you see that the delivery window is missing. What do you do?', o: ['Ask for the window now; accept once it\'s in writing', 'Accept it now and fill in a typical window, 08:00 to 16:00', 'Accept it and leave the window blank for dispatch to decide', 'Let the deadline pass, since the tender was incomplete'], a: 0, e: 'Ask before you accept: a two-minute question is cheaper than a missed delivery, and most brokers answer quickly near a deadline. A guessed window or a blank passes the problem to dispatch, and letting the tender lapse loses a load one question could save.' }
  ],
  takeaways: ['A tender is an offer; read it fully before you accept.', 'Load, pickup, PO and BOL numbers each have a different job.'],
  tips: ['Write every reefer temperature with its unit.'],
  mistakes: ['Guessing the unit of a temperature.', 'Mixing up the pickup number and the load number.']
});

/* from 03zzz9z1-audit-ops-beginner.js */
restoreDepth('operations.m5.l2', {
  minutes: opsMin('operations.m5.l2', 8),
  body: [
    { h: 'Why early beats perfect' },
    `A receiver plans dock doors and unloading crews hours ahead. Told at 10:40 that a truck will be two hours late, they can move the slot. Told at 14:05, they may have to send the truck to the back of the line or to tomorrow. An early update with an honest estimate is worth more than a perfect one that comes too late to use.`,
    { h: 'Facts, not guesses' },
    `Share what you know and where it came from ("the driver reports a tire failure"). Leave out what you are guessing at ("probably the brakes again"), blame ("the shipper's fault"), and anything only someone else can decide (refunds, claims, exact repair times). A guess said to a customer becomes a promise.`,
    { h: 'Keep the update you promised' },
    `If you said "next update by 12:30", send one at 12:30 even if nothing changed: "No change yet: road service still on site, delivery ETA still 16:30, next update 13:30." Silence after a promised update feels like bad news.`,
    { h: 'Worked example: the phone call' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Customer', 'Where\'s my Joliet delivery?'], ['You', 'Oh, the truck broke down, I think. Maybe the brakes. Should be there this afternoon sometime.'], ['Customer', 'Sometime? I have a crew waiting at 14:00.']] }
      ] },
      { label: 'Good', body: [
        { dialog: [['You (10:30, before they ask)', 'Calling about load 61022 to Joliet. Our truck had a tire failure near Peoria at 10:15. The driver is safe and road service is on site, finishing around 12:00.'], ['You', 'That moves delivery from 14:00 to about 16:30. Can your dock take us at 16:30, or should we book tomorrow at 06:00?'], ['Customer', '16:30 works. I\'ll move the crew.'], ['You', 'Thanks. I\'ll update you by 12:30 either way.']] }
      ] }
    ] },
    { tiles: [
      { icon: 'check-circle', title: 'Share', text: 'What happened, when, the new ETA, what you are doing, the next update time.' },
      { icon: 'x-circle', title: 'Leave out', text: 'Guesses about the cause, blame, other customers\' details.' },
      { icon: 'users', title: 'Pass on', text: 'Refunds, claims, rate questions: to the person who owns them, with a time you\'ll reply.' }
    ] }
  ],
  practiceTitle: 'Say it well',
  practice: [
    { h: '1. Share, leave out or pass on?' },
    { exercise: { type: 'classify', prompt: 'You are updating a customer about a late load. Sort each item.', categories: ['Share it', 'Leave it out', 'Pass it to the owner'], items: [
      { text: 'The truck had a tire failure at 10:15; the driver is safe', answer: 'Share it', why: 'A plain fact the driver reported, which explains the delay without guessing.' },
      { text: 'New delivery ETA 16:30 instead of 14:00', answer: 'Share it', why: 'The impact is what the customer needs most to replan the dock.' },
      { text: '"It\'s probably the brakes again, that truck is always in the shop"', answer: 'Leave it out', why: 'A guess about the cause, and a remark that damages trust in the fleet.' },
      { text: '"The shipper loaded us late, it\'s their fault"', answer: 'Leave it out', why: 'Blame doesn\'t help the customer plan; give the facts and the new time.' },
      { text: 'The customer asks for a credit for the delay', answer: 'Pass it to the owner', why: 'Credits and refunds belong to the account manager or billing, not to you.' },
      { text: 'The customer reports two damaged cartons from last week', answer: 'Pass it to the owner', why: 'Damage goes to claims, following company procedure.' }
    ] } },
    { h: '2. Build the message' },
    { exercise: { type: 'order', prompt: 'Put the parts of an exception message in order.', items: ['What happened, in one sentence', 'The impact: the new ETA', 'The plan: what you are doing', 'What you need from the customer, if anything', 'When the next update will come'] } },
    { h: '3. Nothing new at update time' },
    { exercise: { type: 'choose', prompt: 'You promised the customer an update by 12:30. At 12:25 the shop still has no repair time. What do you send?', options: [
      { text: '"No repair time yet; road service still working. ETA unchanged at 16:30 for now. Next update 13:30."', correct: true, why: 'Keeps the promise, says plainly what is unknown, and sets the next time.' },
      { text: 'Nothing until the shop gives you a time', correct: false, why: 'Silence after a promised update makes the customer assume the worst and call you.' },
      { text: '"Should be fixed soon, don\'t worry."', correct: false, why: '"Soon" is a guess with no time; the customer can\'t plan around it.' },
      { text: '"Delivery will be 16:30, guaranteed."', correct: false, why: 'You don\'t control the repair time, so you can\'t guarantee the delivery.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'The customer asks what broke on the truck carrying load 61022. The driver reported a blown tire; the shop hasn\'t looked at anything else. What do you say?', o: ['"The driver reports a tire failure; road service is on it"', '"It\'s the tire, and maybe the brakes too, we\'ll see"', '"I can\'t share any details about our equipment, sorry"', '"Probably the brakes; that tractor has had issues lately"'], a: 0, e: 'Share the fact and its source, and leave guesses out. Adding a possible brake problem or blaming the tractor\'s history are guesses that become promises or worries, and refusing to say anything leaves the customer with nothing to plan around.' },
    { t: 'scenario', q: 'At 11:50 road service says the repair will take until 15:00 instead of 12:00. You promised the customer an update by 12:30. When do you call?', o: ['Now, with the new ETA, rather than at 12:30', 'At 12:30, the time you promised to call them', 'At 15:00, once the repair is actually finished', 'After dispatch confirms a new delivery slot'], a: 0, e: 'The promised time is the latest you call, not the earliest. Real news that changes the ETA goes out at once, so the receiver has more time to replan. Waiting for the repair or for a new slot throws that time away; dispatch can work on the slot while you warn the customer.' }
  ],
  takeaways: ['An early honest estimate beats a late perfect one.', 'Share facts and their source; leave guesses and blame out.'],
  tips: ['Send the promised update on time even when the news is "no change".'],
  mistakes: ['Guessing at the cause of a breakdown to a customer.']
});

/* from 03zzz9z1-audit-ops-beginner.js */
restoreDepth('operations.m6.l1', {
  minutes: opsMin('operations.m6.l1', 8),
  body: [
    { h: 'Why handoffs are where work gets lost' },
    `Inside one team, people see each other's work. Between teams, a problem only moves if someone passes it on and someone else picks it up. The detention in this lesson's example wasn't lost because anyone was careless: dispatch thought billing would see it, and billing never knew. Every handoff needs a sender who makes it complete and a receiver who confirms they have it.`,
    { h: 'One owner, others informed' },
    `For each issue there is **one owner**: the team that decides and acts. Other teams may need to be **informed**. A breakdown is owned by maintenance (the repair) and dispatch (the load); customer service is informed so it can update the customer, and billing is informed if a tow or repower becomes a charge. When you are unsure who owns something, the escalation matrix or your trainer is the answer, not a guess.`,
    { table: { head: ['Situation', 'Owner', 'Informed'], rows: [
      ['Brake warning lamp on a loaded truck', 'Maintenance (repair), dispatch (load)', 'Customer service, if the delivery moves'],
      ['Customer moves the delivery appointment', 'Dispatch (driver\'s plan)', 'Customer service, billing if a fee applies'],
      ['Driver asks whether dock time counts toward hours', 'Safety or compliance', 'Dispatch, for planning'],
      ['Cargo missing from a trailer overnight', 'Security, plus police', 'Dispatch, customer service, claims'],
      ['Lumper paid at the receiver', 'Billing (reimbursement)', 'Dispatch, which collects the receipt']
    ] } },
    { callout: { kind: 'info', title: 'Common confusion: telling is not handing off', text: 'Sending a message isn\'t the same as handing off. Until the owner confirms they have it, it is still yours. At the end of a shift, an unconfirmed handoff goes to the after-hours desk, not into an inbox nobody reads until morning.' } },
    { h: 'Worked example: the 16:50 brake lamp' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['You (16:50, email)', 'FYI T-118 has a brake light on.']] },
        { ul: ['No reply: maintenance left at 17:00 without reading it.', 'The truck kept rolling until a roadside inspection found the problem at 21:00.'] }
      ] },
      { label: 'Good', body: [
        { dialog: [['You (16:50, phone)', 'Maintenance, T-118 has an ABS lamp on, loaded, I-55 northbound near mile 210. Driver says brakes feel normal. Delivery is 07:00 tomorrow. Can you decide tonight whether it rolls?'], ['Maintenance', 'Got it. Tell the driver to stop at the next safe place; I\'ll call them in five minutes.'], ['You', 'Thanks. I\'ve noted it on the load and told dispatch.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Hand it off',
  practice: [
    { h: '1. Who owns it?' },
    { exercise: { type: 'classify', prompt: 'Which team owns each issue first?', categories: ['Dispatch', 'Maintenance', 'Billing', 'Security'], items: [
      { text: 'Receiver can\'t take the load until tomorrow morning', answer: 'Dispatch', why: 'The driver\'s plan and the delivery time change, which is dispatch\'s to replan.' },
      { text: 'Driver reports a reefer unit alarm on a loaded trailer', answer: 'Maintenance', why: 'Equipment faults and repairs belong to maintenance; dispatch is told because the load is at risk.' },
      { text: 'Broker short-paid an invoice by $185', answer: 'Billing', why: 'Payments and invoice disputes are billing\'s; they need the missing line\'s proof.' },
      { text: 'Driver finds the trailer seal number doesn\'t match the BOL', answer: 'Security', why: 'A seal mismatch can mean tampering or theft, which security handles under company procedure.' },
      { text: 'Driver says a stranger at the truck stop asked about the load', answer: 'Security', why: 'Questions about a load from unknown people are a theft warning sign for security.' },
      { text: 'Tow bill arrives for last week\'s breakdown on a brokered load', answer: 'Billing', why: 'Billing decides whether the cost is recoverable and invoices or records it.' }
    ] } },
    { h: '2. Which handoff is complete?' },
    { exercise: { type: 'choose', prompt: 'Which message to billing is a complete handoff?', options: [
      { text: '"Load 61022: driver waited 4 h at receiver (in 08:00, out 12:00, signed BOL attached). Rate con allows detention after 2 h. Please bill 2 h. Ask me if anything is missing."', correct: true, why: 'What, which load, what was done (times, signature) and what is needed, with the proof.' },
      { text: '"FYI, 61022 waited a long time today."', correct: false, why: 'No times, no proof and no request: billing has to chase every detail.' },
      { text: '"Detention on 61022, see the driver."', correct: false, why: 'Sends billing to find the facts instead of giving them.' },
      { text: '"Please bill detention on today\'s loads."', correct: false, why: 'Which loads, how long, with what proof? Billing can\'t act on it.' }
    ] } },
    { h: '3. The steps of a handoff' },
    { exercise: { type: 'order', prompt: 'Put the steps of a handoff in order.', items: ['Find the owner in the escalation matrix', 'Send what, which, done and needed', 'Get the owner\'s confirmation', 'Note the handoff on the load record'] } }
  ],
  checks: [
    { t: 'scenario', q: 'At 16:50 you emailed maintenance about T-118\'s brake lamp. No reply, and the office closes at 17:00. What do you do?', o: ['Phone the after-hours desk and confirm they have it', 'Wait for maintenance to read the email tomorrow', 'Tell the driver to decide whether the truck is safe', 'Forward the email to every manager on the list'], a: 0, e: 'An unconfirmed handoff is still yours. When the office closes, the after-hours desk owns repairs, so call and get a confirmation. Waiting until morning leaves a loaded truck rolling with a brake lamp, the driver shouldn\'t be left alone with the decision, and a mass forward usually means nobody owns it.' },
    { t: 'scenario', q: 'Dispatch knows a driver waited 4 hours at a receiver. Whose job is it to get the times and signature to billing?', o: ['Dispatch, with a complete handoff to billing', 'Billing, by checking every load each night', 'The driver, by calling billing after the stop', 'The broker, by adding detention to its payment'], a: 0, e: 'The team that knows passes it on: dispatch sends billing the times, the signed paperwork and the request. Billing can\'t know what nobody told it, drivers shouldn\'t be routing billing work while driving, and the broker pays only what is invoiced.' }
  ],
  takeaways: ['Every issue has one owner; others are informed.', 'A handoff isn\'t done until the owner confirms it.'],
  tips: ['Phone for anything urgent near the end of a shift; email can wait overnight unread.'],
  mistakes: ['Leaving an urgent handoff in an email at 16:50.']
});

/* from 03zzz9z1-audit-ops-beginner.js */
restoreDepth('operations.m6.l2', {
  minutes: opsMin('operations.m6.l2', 8),
  body: [
    { h: 'Why the first hour decides the day' },
    `A late load found at 07:30 can still be saved: there is time to call the receiver, move an appointment or send a relay. Found at 13:30, the same load has already missed. Reading the reports first, before the inbox, is how a team works on tomorrow's problems while they are still small.`,
    { h: 'Reading one at-risk line' },
    { table: { head: ['Column', 'Example', 'What it tells you'], rows: [
      ['Load and unit', '70415 · T-512', 'What to look up and who to call'],
      ['Appointment', '14:00', 'The promise'],
      ['ETA', '15:40', '100 minutes after the appointment: late'],
      ['Last update', '4 hours ago', 'The ETA may be older than it looks'],
      ['Action', 'Dispatch: confirm ETA by 09:30 · CS: call receiver by 10:00', 'Owners and times, written down']
    ] } },
    { h: 'Which line first?' },
    `Use the same order as the dispatch desk: **safety**, then **legal limits**, then **service** (loads about to miss), then **cost** (detention, empty trucks), then **paperwork** (unbilled loads). A load at risk today comes before an uncovered load for tomorrow; both come before last week's unbilled loads, which still get worked the same day.`,
    { callout: { kind: 'info', title: 'Common confusions', text: '**At risk vs uncovered**: an at-risk load has a truck but may be late; an uncovered load has no truck at all. **Delivered, not billed vs unpaid**: the first is an invoice that was never sent (your problem); the second is an invoice the customer hasn\'t paid yet (a follow-up once it is past due).' } },
    { h: 'Worked example: the morning huddle' },
    { tabs: [
      { label: 'Reading aloud', body: [
        { dialog: [['Lead', 'At-risk report: 70415 is showing late, 61022 is late too. Uncovered: three for tomorrow. Six delivered not billed.'], ['Team', '(nods)'], ['Lead', 'Okay, let\'s get to it.']] },
        { ul: ['Everyone heard the problems; nobody owns one.'] }
      ] },
      { label: 'Owners and times', body: [
        { dialog: [['Lead', '70415: ETA 15:40 for a 14:00, last update 4 hours ago. Priya, confirm with the driver by 09:30. Ken, call the receiver by 10:00 for a later slot.'], ['Lead', 'Three uncovered for tomorrow: Ana, a truck on each by noon.'], ['Lead', 'Six unbilled, four missing BOLs: Ken, driver photos by 11:00.'], ['Priya', 'On it. I\'ll post the real ETA in the channel.']] },
        { ul: ['Each line: one owner, one action, one time.'] }
      ] }
    ] }
  ],
  practiceTitle: 'Work the reports',
  practice: [
    { h: '1. Which report shows it?' },
    { exercise: { type: 'classify', prompt: 'Which daily report would show each line?', categories: ['At risk', 'Uncovered', 'Out of service', 'Delivered, not billed'], items: [
      { text: 'Load 70415: ETA 15:40, appointment 14:00', answer: 'At risk', why: 'A moving load whose ETA is past its appointment is an at-risk line.' },
      { text: 'Load 61022: no update for 6 hours, still in transit', answer: 'At risk', why: 'A load that has gone quiet may be late even if the old ETA looks fine.' },
      { text: 'Tomorrow 06:00 pickup in Dallas, no truck assigned', answer: 'Uncovered', why: 'An order with no truck yet is uncovered.' },
      { text: 'Trailer 6620 in the shop, needed for Thursday\'s load', answer: 'Out of service', why: 'Units in the shop that planned loads depend on are on the out-of-service report.' },
      { text: 'Load 59870 delivered 3 days ago, no invoice, POD missing', answer: 'Delivered, not billed', why: 'Delivered loads without an invoice, often waiting for documents, sit on this report.' },
      { text: 'Load 59902 delivered yesterday, lumper receipt not yet received', answer: 'Delivered, not billed', why: 'The invoice waits for the missing receipt, so the load sits unbilled.' }
    ] } },
    { h: '2. Read the line' },
    { exercise: { type: 'extract', sourceLabel: 'At-risk report, 07:30', source: 'Load 70415 · T-512 · Appointment 14:00 · ETA 15:40 · Last update 03:30', fields: [
      { label: 'Minutes late against the appointment', accept: ['100', '100 min', '1 h 40', '1h40'] },
      { label: 'Hours since the last update', accept: ['4', '4 h', '4 hours'] },
      { label: 'Team that confirms the real ETA with the driver', accept: ['dispatch', 'dispatcher', 'the dispatcher'] }
    ] } },
    { h: '3. Which line first?' },
    { exercise: { type: 'order', prompt: 'Four lines on the 07:30 reports. Put them in the order you work them.', items: ['Driver on load 61044 reported smoke from the brakes, no update since', 'Load 70415 will miss today\'s 14:00 appointment', 'Tomorrow\'s 06:00 Dallas pickup has no truck', 'Load 59870 delivered 3 days ago, still not billed'] } }
  ],
  checks: [
    { t: 'scenario', q: 'At 07:30 the reports show: load 70415 late for today\'s 14:00, two uncovered pickups for tomorrow, and six loads delivered but unbilled. Which do you work first?', o: ['Load 70415, while the receiver can still move the slot', 'The uncovered pickups, because they have no truck at all', 'The six unbilled loads, because they hold up the money', 'Whichever line appears first on the printed report'], a: 0, e: 'Service at risk today comes before tomorrow\'s coverage and before paperwork: there is still time to call the receiver and move the slot. Tomorrow\'s pickups and the unbilled loads still get owners the same morning, and report order doesn\'t set priority.' },
    { t: 'scenario', q: 'In the huddle the lead says: "70415 is late, someone should look at it." What is missing?', o: ['A named owner and a time for the action', 'The load\'s rate and the customer\'s name', 'A printed copy of the at-risk report', 'The driver\'s home terminal and phone'], a: 0, e: 'A report line turns into action only when one person owns it by a set time. "Someone" means nobody. The rate, a printout or the driver\'s details don\'t make anything happen on their own.' }
  ],
  takeaways: ['Read the reports before the inbox, while problems are still small.', 'At risk means a truck that may be late; uncovered means no truck yet.'],
  tips: ['Write each action as "who does what by when" in the team channel.'],
  mistakes: ['Saying "someone should look at it" instead of naming an owner.']
});

/* from 03zzz9z1-audit-ops-beginner.js */
restoreDepth('dispatch.m1.l1', {
  minutes: opsMin('dispatch.m1.l1', 8),
  body: [
    { h: 'Why order matters more than speed' },
    `On a busy morning a dispatcher may have twenty things waiting: texts, emails, calls and alerts. Working them in the order they arrived means a paperwork question can sit in front of a driver stranded on a shoulder. Sorting first, then working, is what keeps drivers safe and promises kept.`,
    { h: 'Sort what just landed' },
    { table: { head: ['Ask', 'If yes, it is', 'Example'], rows: [
      ['Is anyone in danger right now?', '1. Safety', 'Crash, smoke, a driver on a narrow shoulder, a driver who feels unwell'],
      ['Will a legal limit be broken?', '2. Legal limits', 'A driver about to run out of hours, an overweight scale ticket'],
      ['Will a promise to a customer be missed?', '3. Service', 'A load that will miss its appointment'],
      ['Is money being lost?', '4. Cost', 'Detention building, a truck sitting empty'],
      ['None of the above', '5. Paperwork', 'A missing POD from yesterday, a rate con to file']
    ] } },
    { callout: { kind: 'info', title: 'Common confusion: urgent or just loud?', text: 'The angriest caller isn\'t automatically the top priority. A broker shouting about a late load is service; a quiet text saying "brakes smoking, I pulled over" is safety. Answer the broker politely with a time you will call back, and deal with the driver first.' } },
    { h: 'Worked example: the shift handover' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Day dispatcher', 'Pretty quiet. T-410 might be tight tomorrow. Have a good night.'], ['Night dispatcher (02:00, to the broker)', 'Sorry, I don\'t know anything about a new delivery time for T-410.']] },
        { ul: ['The broker had been asked for a later slot, but nobody wrote it down.'] }
      ] },
      { label: 'Good', body: [
        { dialog: [['Day dispatcher', 'T-410, load 61500: the driver runs out of hours 30 miles before tomorrow\'s 07:00 delivery. I asked Northgate at 16:30 for 09:00; no answer yet. Email is on the load.'], ['Night dispatcher', 'So I chase Northgate if nothing by 20:00?'], ['Day dispatcher', 'Yes. If they say no, the 10:00 relay option is in the note too.'], ['Night dispatcher (02:00, to the broker)', 'Yes, we asked for 09:00 at 16:30. Here\'s the email.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Sort the desk',
  practice: [
    { h: '1. Sort by priority' },
    { exercise: { type: 'classify', prompt: 'Which priority level is each item?', categories: ['Safety', 'Legal limits', 'Service', 'Cost', 'Paperwork'], items: [
      { text: 'Driver texts: "hit a deer, I\'m okay, stopped on the shoulder"', answer: 'Safety', why: 'A damaged truck on a shoulder is a danger to the driver and to traffic; check safety first.' },
      { text: 'Driver has 25 minutes of driving left and is 45 minutes from parking', answer: 'Legal limits', why: 'The hours limit will be broken unless you replan now, for example with closer parking.' },
      { text: 'Scale ticket shows the drive tandem at 35,200 lb', answer: 'Legal limits', why: 'An axle group over 34,000 lb is a legal problem to fix before the truck leaves.' },
      { text: 'Load 61080 will arrive 90 minutes after its appointment', answer: 'Service', why: 'A promise to a customer is about to be missed; call the receiver early.' },
      { text: 'Truck has waited 3 hours at a shipper with 2 hours free', answer: 'Cost', why: 'Detention is building; notice to the broker protects the money.' },
      { text: 'Rate con for yesterday\'s load isn\'t filed in the TMS', answer: 'Paperwork', why: 'It matters for billing but can wait an hour behind the others.' }
    ] } },
    { h: '2. What goes in the handover?' },
    { exercise: { type: 'multi', prompt: 'Your shift ends in 15 minutes. What goes in the handover note? Select all that apply.', options: [
      { text: 'Loads with open problems and what was already done', correct: true, why: 'The next shift needs to know what is broken and what you already tried.' },
      { text: 'Promises made: to whom, what, and by when', correct: true, why: 'A promise nobody wrote down gets broken by the next shift.' },
      { text: 'Drivers who are short on hours tomorrow', correct: true, why: 'Hours limits shape tomorrow\'s plan; the next shift must not book over them.' },
      { text: 'Customer agreements attached to the load record', correct: true, why: 'An attached email ends an argument in seconds, as in the lesson\'s example.' },
      { text: 'Every load that ran fine today, in detail', correct: false, why: 'Loads with no open issue add noise; the next shift reads the board for those.' },
      { text: 'Your opinion of a difficult broker', correct: false, why: 'Stick to facts and actions; opinions don\'t help the next shift act.' }
    ] } },
    { h: '3. Two calls at once' },
    { exercise: { type: 'choose', prompt: '10:05. A broker is on the phone, upset that load 61080 is late. A text arrives from another driver: "brakes smoking, pulled over." What do you do?', options: [
      { text: 'Tell the broker you\'ll call back by 10:20, then check on the driver', correct: true, why: 'Safety comes first; a short, polite promise keeps the broker\'s call from being lost.' },
      { text: 'Finish the broker call first, since they were first', correct: false, why: 'Arrival order doesn\'t set priority. Smoking brakes are a safety problem now.' },
      { text: 'Text the driver "ok" and keep talking to the broker', correct: false, why: 'An "ok" doesn\'t check the driver is safe or get maintenance involved.' },
      { text: 'Hang up on the broker without a word', correct: false, why: 'You can put service second without damaging the relationship: give a callback time.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: '09:40: a broker calls, upset that load 61080 is late. At the same moment a driver texts: "Hit a deer. I\'m okay, truck damaged, on the shoulder." Which first?', o: ['The driver: check they and the scene are safe', 'The broker: they called first and are upset', 'The broker: the late load is costing money now', 'Both by text, so neither has to wait for you'], a: 0, e: 'Safety comes before service: a damaged truck on a shoulder puts the driver and traffic at risk, so check hazards, triangles and injuries first. The broker gets a callback time. Who called first doesn\'t set priority, and a text to both does neither job properly.' },
    { t: 'scenario', q: 'Your shift ends at 18:00. You asked a broker at 16:30 to move T-410\'s 07:00 delivery to 09:00 and have no answer yet. What goes in the handover?', o: ['The request, its time, and when to chase it', 'A note that T-410 might be late tomorrow', 'Nothing until the broker gives an answer', 'The broker\'s phone number to call in the morning'], a: 0, e: 'The next shift needs the open request, when it was made and when to follow up, so they can answer the broker and act if it is refused. "Might be late" or a phone number leaves them guessing, and waiting for the answer means the night shift never hears about it.' }
  ],
  takeaways: ['Sort before you work: safety, legal limits, service, cost, paperwork.', 'The loudest call isn\'t always the most urgent.'],
  tips: ['Give a waiting caller a callback time instead of making them hold.'],
  mistakes: ['Handing over "might be late" without the request already made and the next step.']
});

/* from 03zzz9z1-audit-ops-beginner.js */
restoreDepth('dispatch.m1.l2', {
  minutes: opsMin('dispatch.m1.l2', 8),
  body: [
    { h: 'Why the rate con is the contract' },
    `Once a carrier accepts a rate confirmation, it is the agreement for that load. If the truck waits, the rate con says whether detention is paid. If a stop is added, the rate con says whether it is paid. Anything agreed by phone but missing from the paper is hard to bill and hard to defend later.`,
    { h: 'A rate con, section by section' },
    { ig: 'card', icon: 'file', title: 'Sample rate confirmation (fictional)', form: 'Rate confirmation · NFB-452010', rows: [
      ['Broker', 'Northgate Freight Brokerage · MC 000000 (fictional)'],
      ['Pickup', 'Garden Row Foods, Fresno CA · Tue 08:00 appt · PU# 88102'],
      ['Delivery', 'Sunvale Market DC, Phoenix AZ · Wed 14:00 appt · PO 3391'],
      ['Equipment', '53 ft reefer · 34 °F continuous · 2 load bars'],
      ['Commodity / weight', 'Packaged produce · 38,500 lb · not hazmat'],
      ['Rate', 'Linehaul $2,050 + fuel $250 = $2,300 total'],
      ['Accessorials', 'Detention $50/h after 2 h free (notify before free time ends) · Lumper with receipt · TONU $150'],
      ['Special terms', 'Tracking app required · Net 30 with signed POD']
    ], note: 'Every rate con looks different. Find each section on the ones your brokers send.' },
    { callout: { kind: 'info', title: 'Common confusion: all-in or linehaul plus fuel?', text: 'An **all-in** rate includes fuel. If you agreed "$2,300 all-in" and the rate con shows "linehaul $2,050 + fuel $250", it matches: the total is the same. If it shows "linehaul $2,300 + fuel $250", the broker is paying more than agreed and the rate con, not your memory, is what will be paid. Compare totals, then lines.' } },
    { h: 'Worked example: getting the correction' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Dispatcher', '(signs the rate con without reading the accessorials)'], ['Dispatcher, next day', 'We waited 4 hours at the receiver. We agreed detention on the phone.'], ['Broker', 'Your signed rate con has no detention terms. We can\'t pay it.']] }
      ] },
      { label: 'Good', body: [
        { dialog: [['Dispatcher', 'Rate con NFB-452010 is missing the detention terms we agreed: $50 an hour after 2 free hours. Can you send a corrected one before pickup?'], ['Broker', 'My mistake. Revised copy in five minutes.'], ['Dispatcher', 'Thanks. I\'ll sign the revised one and save it to the load.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Read the rate con',
  practice: [
    { h: '1. Pull the key terms' },
    { exercise: { type: 'extract', sourceLabel: 'Rate con NFB-452010 (above)', source: 'Pickup: Garden Row Foods, Fresno CA · Tue 08:00 · PU# 88102\nEquipment: 53 ft reefer · 34 °F continuous\nRate: linehaul $2,050 + fuel $250\nDetention: $50/h after 2 h free, notify before free time ends', fields: [
      { label: 'Total rate ($)', accept: ['2300', '2,300', '2300.00', '$2,300'] },
      { label: 'Pickup number', accept: ['88102'] },
      { label: 'Reefer setting (°F)', accept: ['34', '34f', '34 f', '34°f', '34 °f'] },
      { label: 'Free hours before detention', accept: ['2', '2 h', '2 hours'] }
    ] } },
    { h: '2. Fix, escalate or fine?' },
    { exercise: { type: 'classify', prompt: 'You compare a rate con with what you agreed. What do you do about each point?', categories: ['Ask the broker to fix it', 'Escalate to your manager', 'Fine as written'], items: [
      { text: 'The rate is $200 below what you agreed by phone', answer: 'Ask the broker to fix it', why: 'A difference from the agreed rate is corrected in writing before pickup.' },
      { text: 'The second stop you agreed is missing', answer: 'Ask the broker to fix it', why: 'Without the stop on paper, the extra work is hard to bill.' },
      { text: 'A $250 fine for any late arrival, never mentioned before', answer: 'Escalate to your manager', why: 'Fines and unusual liability terms are a manager\'s decision, not a dispatcher\'s.' },
      { text: 'The broker\'s MC number shows no active authority in FMCSA records', answer: 'Escalate to your manager', why: 'A broker you can\'t verify goes to your manager and security before anything is signed.' },
      { text: '"$2,050 linehaul + $250 fuel" against an agreed $2,300 all-in', answer: 'Fine as written', why: 'The total is the agreed $2,300; all-in simply includes the fuel.' },
      { text: 'Reefer 34 °F continuous, as agreed', answer: 'Fine as written', why: 'The setting matches the agreement, so there is nothing to change.' }
    ] } },
    { h: '3. Does the driver fit?' },
    { exercise: { type: 'choose', prompt: 'A rate con says "placarded hazmat, Class 3". The only free driver has a CDL without the hazmat (H) endorsement. What do you do?', options: [
      { text: 'Assign a driver with the H endorsement, or turn the load down', correct: true, why: 'A placarded hazmat load needs a driver whose CDL carries the hazmat endorsement.' },
      { text: 'Send the free driver; the shipper handles the hazmat paperwork', correct: false, why: 'The endorsement is the driver\'s qualification; the shipper\'s papers don\'t replace it.' },
      { text: 'Send the free driver if the trip is under 100 miles', correct: false, why: 'Trip length doesn\'t change the rule: a placarded load needs the endorsement.' },
      { text: 'Ask the broker to remove the placards', correct: false, why: 'Placards are required by the hazmat rules for the freight, not chosen by the broker.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'You agreed by phone: detention $50 an hour after 2 hours free. The rate con says $40 an hour after 3 hours free. Pickup is in 4 hours. What do you do?', o: ['Ask the broker for a corrected rate con before pickup', 'Sign it and bill $50 an hour if the truck waits', 'Sign it; detention rarely happens on this lane', 'Cross out the terms by hand and send the rate con back signed'], a: 0, e: 'The signed rate con is what will be paid, so get the agreed terms on it before pickup. Billing different terms later starts a dispute you will lose, "rarely" isn\'t a plan, and handwritten changes the broker never accepted don\'t bind anyone.' },
    { t: 'scenario', q: 'You agreed "$2,300 all-in." The rate con shows "Linehaul $2,050 · Fuel surcharge $250." Does it match?', o: ['Yes: $2,050 plus $250 is the agreed $2,300', 'No: the linehaul should be $2,300 by itself', 'No: an all-in rate can\'t show a fuel line', 'Yes, but fuel must be billed again on top'], a: 0, e: 'All-in means the total includes fuel, so splitting it into linehaul and fuel changes nothing: $2,050 + $250 = $2,300. Expecting $2,300 plus fuel, or billing fuel twice, asks for more than was agreed.' }
  ],
  takeaways: ['The signed rate con is the contract for that load.', 'All-in includes fuel: compare totals, then lines.'],
  tips: ['Read the accessorials section before signing, every time.'],
  mistakes: ['Signing a rate con without checking detention terms.']
});

/* from 03zzz9z1-audit-ops-beginner.js */
restoreDepth('dispatch.m1.l3', {
  minutes: opsMin('dispatch.m1.l3', 8),
  body: [
    { h: 'Why the stop type changes your plan' },
    `A dock has a fixed number of doors and people. Miss a set appointment and the receiver may refuse the truck, charge a fee to rework it, or push it to the next day. Arrive late in a window and the truck may wait for hours behind others. Knowing the stop type before you plan the ETA is what decides when the driver must leave.`,
    { table: { head: ['Stop type', 'Plan the arrival', 'Watch for'], rows: [
      ['Appointment', 'Arrive a little before the set time to check in', 'A late arrival can be refused or moved to tomorrow'],
      ['Window', 'Aim for the early part of the window', 'Late in the window means a line and less time to fix problems'],
      ['FCFS', 'Arrive early in the open hours; ask the shipper when it is busiest', 'Close to closing time, the truck may not be served that day']
    ] } },
    { h: 'What a seal proves' },
    `A **seal** is a numbered tag, often plastic or a steel bolt, locked through the trailer door handles after loading. The number is written on the BOL. If the receiver finds the same seal, unbroken, the trailer wasn't opened on the way. That is why the seal number belongs on the "loaded" check call, and why a seal number that doesn't match is reported at once.`,
    { callout: { kind: 'info', title: 'Common confusion: a check call is more than a location', text: 'GPS can show where a truck is. Only the driver can tell you the piece count, the seal number, that the shipper loaded 3 hours late, or that a pallet looked damaged. A check call that only says "rolling" misses the facts that protect the carrier later.' } },
    { h: 'Worked example: the "loaded" call' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Driver', 'Loaded, rolling.'], ['Dispatcher', 'Great, thanks.']] },
        { ul: ['No count, no seal, no times. When the receiver reports 2 pallets short, the carrier has nothing to show.'] }
      ] },
      { label: 'Good', body: [
        { dialog: [['Driver', 'Loaded at Garden Row. Out at 11:10.'], ['Dispatcher', 'Thanks. Pallet count and seal number?'], ['Driver', '24 pallets, seal CB 0081774, both on the BOL. Shipper load and count.'], ['Dispatcher', 'Got it. You were in at 07:45, so I\'ll note the detention times too. ETA to Phoenix?'], ['Driver', 'Tomorrow about 13:00, after my break.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Plan the stop, run the call',
  practice: [
    { h: '1. What belongs on the loaded call?' },
    { exercise: { type: 'multi', prompt: 'The driver just finished loading. Which details do you record on the "loaded" check call? Select all that apply.', options: [
      { text: 'Piece or pallet count, matching the BOL', correct: true, why: 'Shows what was loaded, which matters if the receiver later reports a shortage.' },
      { text: 'Seal number, matching the BOL', correct: true, why: 'Proves the trailer stayed closed when the receiver finds the same seal intact.' },
      { text: 'In and out times at the shipper', correct: true, why: 'Support detention if loading ran past the free time.' },
      { text: 'Any damage or problem seen while loading', correct: true, why: 'A problem recorded at pickup isn\'t blamed on the trip.' },
      { text: 'The rate the broker is paying', correct: false, why: 'The driver doesn\'t need it, and it isn\'t a status fact.' },
      { text: 'The shipping clerk\'s home phone number', correct: false, why: 'Not needed and private; the shipper\'s office number is in the load record.' }
    ] } },
    { h: '2. Read the call log' },
    { exercise: { type: 'extract', sourceLabel: 'Check call log, load 61340', source: '05:30 Driver: departed truck stop, 210 miles to receiver.\n07:50 Driver: loaded leg on schedule. Seal 4471902 intact.\n08:20 Driver: traffic stopped I-40 eastbound, crash ahead. New ETA 11:30.\nAppointment at receiver: 10:00 (set appointment).', fields: [
      { label: 'Seal number', accept: ['4471902'] },
      { label: 'Minutes late against the appointment at the new ETA', accept: ['90', '90 min', '1 h 30', '1h30', '1.5 h'] },
      { label: 'Stop type at the receiver', accept: ['appointment', 'set appointment', 'appt'] }
    ] } },
    { h: '3. When should the truck arrive?' },
    { exercise: { type: 'choose', prompt: 'A shipper is FCFS, open 07:00–16:00, and the shipper says afternoons are busiest. Your driver can be there at 07:30 or at 14:30. Which do you plan?', options: [
      { text: '07:30, early in the open hours and before the busy time', correct: true, why: 'FCFS serves trucks in arrival order; early and off-peak means the shortest line.' },
      { text: '14:30, so the driver can sleep in', correct: false, why: 'Arriving at the busiest time risks a long wait and not being loaded before 16:00.' },
      { text: 'Either: FCFS means any time is the same', correct: false, why: 'Any time is allowed, but waits vary a lot with the time of day.' },
      { text: '15:45, just before closing, when the line is gone', correct: false, why: 'Too close to closing: the truck may not be loaded at all that day.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'At delivery, the receiver reads the seal as 4471920. The BOL and the loaded call both say 4471902. What do you do?', o: ['Have the driver note it on the BOL, photo it, and tell security', 'Assume the receiver misread it and deliver as normal', 'Have the driver cut the seal and check the load before saying anything', 'Change the number on the BOL to match the seal on the door'], a: 0, e: 'A seal that doesn\'t match the BOL can mean the trailer was opened, so it is recorded on the paperwork, photographed and reported to security under company procedure. Assuming a misread, cutting it first, or changing the BOL all destroy the evidence.' },
    { t: 'scenario', q: 'The broker requires a "loaded" call. Your driver finished loading two hours ago and you have heard nothing. What do you do?', o: ['Ask the driver to call when stopped, then tell the broker', 'Phone the driver now and keep calling until they answer', 'Tell the broker the truck is loaded and on schedule', 'Wait for the driver\'s next stop to get the details'], a: 0, e: 'Ask for the facts in a way the driver can answer safely, then pass them on. Calling again and again while the driver is moving is a distraction, telling the broker "on schedule" without facts is a guess, and waiting leaves the broker\'s required call missed.' }
  ],
  takeaways: ['The stop type decides when the driver should arrive.', 'Seal number and count on the loaded call protect the carrier.'],
  tips: ['Note each regular customer\'s busy hours in the customer record.'],
  mistakes: ['Accepting "loaded, rolling" with no count or seal.']
});

/* from 03zzz9z1-audit-ops-beginner.js */
restoreDepth('dispatch.m1.l4', {
  minutes: opsMin('dispatch.m1.l4', 8),
  body: [
    { h: 'Why a bad ETA does more harm than a late truck' },
    `A receiver plans labor around your ETA. Promise 17:00 when the truck can't arrive before the next morning, and the receiver keeps a crew waiting for nothing, the broker loses trust, and the next load from that broker may go to another carrier. A realistic ETA, given early, lets everyone plan.`,
    { h: 'Worked example: an ETA that needs a 10-hour break' },
    `A driver with a full day starts at 06:00 for an 820-mile delivery. Assume 50 mph on average.`,
    { table: { head: ['Time', 'What happens', 'Running total'], rows: [
      ['06:00–14:00', 'Drive 8 h (400 miles)', '8 h driving'],
      ['14:00–14:30', '30-minute break, with fuel', 'Break done'],
      ['14:30–17:30', 'Drive 3 h (150 miles)', '11 h driving: daily limit reached, 270 miles left'],
      ['17:30–03:30', '10 consecutive hours off duty', 'New day: 11 h driving and a new 14-hour window'],
      ['03:30–09:00', 'Drive about 5.4 h (270 miles)', '**ETA about 09:00** next day, before any delays']
    ] } },
    `Miles ÷ 60 would have said "about 14 hours, 20:00 tonight", eleven hours wrong. Tell the broker the morning ETA at 06:30, not when the truck stops at 17:30.`,
    { callout: { kind: 'info', title: 'Common confusions', text: '**How old is the ping?** A position from three hours ago could be 150 miles behind the truck, or the truck may have stopped. **ETA vs appointment**: the appointment is the receiver\'s slot; the ETA is your estimate. They are different numbers, and the gap between them is the risk. **Time zones**: give an ETA in the receiver\'s local time.' } },
    { h: 'Worked example: the broker asks for an ETA' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Broker', 'ETA on load 61340?'], ['Dispatcher', '(looks at the map) It\'s 120 miles out, so about two hours.'], ['Broker (3 hours later)', 'Receiver says nobody showed. Where is it?'], ['Dispatcher', 'The ping was three hours old. The driver had parked for a 10-hour break.']] }
      ] },
      { label: 'Good', body: [
        { dialog: [['Broker', 'ETA on load 61340?'], ['Dispatcher', 'The last ping is three hours old. I\'ll confirm with the driver and call you back by 15:30.'], ['Driver (when stopped)', 'I\'m on my 10-hour break; I can roll at 02:00.'], ['Dispatcher', 'Load 61340: driver on a required break, rolling at 02:00, ETA 05:00 tomorrow against your 08:00 appointment. Next update at 02:30.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Build the ETA',
  practice: [
    { h: '1. Work out the ETA' },
    { exercise: { type: 'extract', sourceLabel: 'Trip plan, T-720', source: 'Driver has a full day: 11 h of driving and a fresh 14-hour window.\nLeaves at 07:00. Trip: 600 miles. Average 50 mph.\nTake the 30-minute break after 8 hours of driving; ignore fuel stops.', fields: [
      { label: 'Total driving hours needed', accept: ['12', '12 h', '12 hours'] },
      { label: 'Miles left when the driver reaches the 11-hour limit', accept: ['50', '50 miles', '50 mi'] },
      { label: 'Arrival time next day after a 10-hour break (hh:mm)', accept: ['05:30', '5:30', '0530'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '600 ÷ 50 = 12 h of driving: more than 11. Drive 07:00–15:00 (400 miles), break 15:00–15:30, drive 15:30–18:30 (150 miles): 11 h, 550 miles, 50 left. 10 hours off: 18:30–04:30. Drive 1 h: arrive about 05:30.' }] },
    { h: '2. Where does the answer come from?' },
    { exercise: { type: 'classify', prompt: 'Which source answers each question best?', categories: ['GPS tracking', 'ELD hours', 'Ask the driver'], items: [
      { text: 'Where was the truck at its last ping?', answer: 'GPS tracking', why: 'Position is what tracking shows; check the time of the ping too.' },
      { text: 'Is the truck moving or parked right now?', answer: 'GPS tracking', why: 'Recent pings show speed and movement, as long as they are fresh.' },
      { text: 'How many driving hours are left today?', answer: 'ELD hours', why: 'The ELD records duty status and shows the hours available.' },
      { text: 'When does the driver\'s 14-hour window end?', answer: 'ELD hours', why: 'The ELD shows when the driver came on duty, which sets the window.' },
      { text: 'Is the receiver\'s line backed up?', answer: 'Ask the driver', why: 'Only someone at the dock can see the line; tracking can\'t.' },
      { text: 'Is the road icy enough to slow down?', answer: 'Ask the driver', why: 'The driver sees the conditions and decides about safety.' }
    ] } },
    { h: '3. Update the ETA' },
    { exercise: { type: 'order', prompt: 'A driver reports a 90-minute delay. Put your steps in order.', items: ['Confirm the delay and the driver\'s hours left', 'Work out the new ETA in the receiver\'s local time', 'Tell the broker or customer, with the next update time', 'Update the ETA in the TMS', 'Note who was told and when'] } }
  ],
  checks: [
    { t: 'scenario', q: 'T-720 leaves at 06:00 with a full day for an 820-mile delivery. At 50 mph, when is a realistic arrival?', o: ['About 09:00 the next day, after a 10-hour break', 'About 22:30 tonight, with breaks and a fuel stop', 'About 19:40 tonight, at 60 mph with no stops', 'About 16:00 tonight, if the driver skips the break'], a: 0, e: '820 ÷ 50 = 16.4 h of driving, more than the 11-hour limit, so a 10-hour break is needed: 11 h driving with a 30-minute break ends about 17:30, then 10 h off, then about 5.4 h more. Tonight\'s times all ignore the 11-hour limit, and skipping the break is never a plan.' },
    { t: 'scenario', q: 'The map shows T-301 parked 40 miles from the receiver. The ping is 10 minutes old. The broker asks if it can deliver by 16:00. It is 14:30. What do you check before answering?', o: ['The driver\'s hours left and the reason for stopping', 'Nothing more: 40 miles is under an hour away', 'The receiver\'s address on the rate confirmation', 'Whether the ping came from the truck or the trailer tracker'], a: 0, e: 'A fresh ping shows where the truck is, not whether it can go: the driver may be out of hours, on a required break, or dealing with a problem. 40 miles looks easy on a map, and the address and tracker source don\'t answer whether the driver can drive.' }
  ],
  takeaways: ['When the trip is longer than the hours left, the ETA includes a 10-hour break.', 'Check the age of every ping before you quote an ETA.'],
  tips: ['Give ETAs in the receiver\'s local time.'],
  mistakes: ['Quoting an ETA from an old ping.']
});

/* from 03zzz9z1-audit-ops-beginner.js */
restoreDepth('dispatch.m2.l1', {
  minutes: opsMin('dispatch.m2.l1', 8),
  body: [
    { h: 'Why trust is a safety system' },
    `A driver who trusts dispatch reports a soft brake pedal at 14:00, when it is a shop visit. A driver who expects pressure keeps quiet until the brakes fail. Drivers also leave dispatchers who push them, and every driver who quits takes a truck off the road until someone is hired and trained. How you talk to drivers decides what you hear from them.`,
    { h: 'Where the line is' },
    `**Coercion** under 49 CFR 390.5 and 390.6 means threatening a driver's job, loads or pay to make them break a safety rule, such as driving past their hours, while ill or fatigued, or in an unsafe truck. Separately, 49 CFR 392.3 says a carrier must not require or **permit** a driver to drive while too tired or ill to drive safely, even with no threat at all. Legal hours left don't make a tired driver fit to drive.`,
    { table: { head: ['Fine', 'Crosses the line'], rows: [
      ['"Customer needs it by 07:00. Can you make it legally?"', '"Make 07:00 or I give your loads to someone else."'],
      ['"If you need to stop, tell me and I\'ll move the appointment."', '"You\'ve got hours left, so you\'re not tired."'],
      ['"Truck safe to drive? If not, I\'ll call maintenance."', '"Just limp it there, we\'ll fix it after delivery."'],
      ['"Your hours are tight; let\'s plan a relay."', '"Log the loading as off duty and you\'ll make it."']
    ] } },
    { callout: { kind: 'info', title: 'Common confusion: "I wasn\'t threatening, just asking"', text: 'Words like "just this once" or "the customer will be really upset" still push a driver toward a choice they have already said is unsafe. Once a driver says stop, stop asking and start replanning.' } },
    { h: 'Worked example: the tired driver' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Driver (15:00)', 'I\'m wiped out after last night. I want to shut down.'], ['Dispatcher', 'You\'ve still got five hours. The broker will be furious.'], ['Driver', 'Fine. I\'ll try.']] },
        { ul: ['The driver gives in to pressure and keeps driving while fatigued.', 'Next time, they may not mention a problem at all.'] }
      ] },
      { label: 'Good', body: [
        { dialog: [['Driver (15:00)', 'I\'m wiped out after last night. I want to shut down.'], ['Dispatcher', 'Thanks for telling me. There\'s safe parking at exit 88, 12 miles ahead. Can you make that?'], ['Driver', 'Yes.'], ['Dispatcher', 'I\'ll move the delivery to tomorrow morning and text you the new time. Get some sleep.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Talk with drivers',
  practice: [
    { h: '1. Fine, coercion, or wrong timing?' },
    { exercise: { type: 'classify', prompt: 'Sort each message from dispatch to a driver.', categories: ['Fine to send', 'Coercion', 'Wrong timing or channel'], items: [
      { text: '"Delivery moved to 17:00, conf R-883. Can you make it?" (in the app)', answer: 'Fine to send', why: 'Complete, written, and asks the driver to confirm.' },
      { text: '"If you need to stop for weather, tell me and I\'ll handle the customer."', answer: 'Fine to send', why: 'Supports the driver\'s safety call and takes the customer pressure off them.' },
      { text: '"Push past your hours tonight or you lose this lane."', answer: 'Coercion', why: 'Threatening work to force an hours violation is coercion under 49 CFR 390.6.' },
      { text: '"Drive it in with the brake light on, or no loads next week."', answer: 'Coercion', why: 'A threat to make a driver run an unsafe truck is coercion.' },
      { text: 'A 10-minute call to read a new address while the truck is on the interstate', answer: 'Wrong timing or channel', why: 'Long calls while driving distract the driver; send it in writing to read when stopped.' },
      { text: 'Load changes sent only in a personal chat nobody else can see', answer: 'Wrong timing or channel', why: 'The next shift has no record of what the driver was told.' }
    ] } },
    { h: '2. When a driver says stop' },
    { exercise: { type: 'order', prompt: 'A driver says they are too tired to continue. Put your steps in order.', items: ['Thank them and accept the decision', 'Help find safe parking nearby', 'Replan the delivery and tell the broker or customer', 'Send the driver the new plan in writing', 'Note what happened on the load record'] } },
    { h: '3. The bonus offer' },
    { exercise: { type: 'choose', prompt: 'A broker offers your fleet $200 extra if the driver "pushes through tonight." The driver has told you they are fatigued. What do you do?', options: [
      { text: 'Decline: a fatigued driver must not drive, whatever it pays', correct: true, why: 'Under 49 CFR 392.3 a carrier must not permit a fatigued driver to drive, with or without a threat.' },
      { text: 'Pass the offer on and let the driver decide', correct: false, why: 'Putting money in front of a driver who said they are fatigued is pressure, not a free choice.' },
      { text: 'Accept if the driver still has legal hours left', correct: false, why: 'Hours left don\'t make a fatigued driver fit to drive.' },
      { text: 'Accept and split the $200 with the driver', correct: false, why: 'Sharing the money doesn\'t change the safety rule.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A driver with 6 legal hours left says the freezing rain is too dangerous and wants to stop. The load is due in 3 hours. What do you say?', o: ['"Okay, find safe parking. I\'ll update the customer."', '"You have 6 hours left, so take it slow and keep going."', '"Can you make it to the receiver first, then stop there?"', '"The customer really needs it; just this once, please."'], a: 0, e: 'The driver decides about safety in hazardous conditions (49 CFR 392.14), and dispatch replans. Hours left don\'t make the road safe, asking them to push on to the receiver keeps them on the dangerous road, and "just this once" is pressure.' },
    { t: 'scenario', q: 'A driver asks for no calls while driving. Their load gets a new delivery door. How do you send it?', o: ['In writing in the app, asking them to confirm when stopped', 'A quick call now, since a door change is short', 'A text marked urgent so they read it right away', 'Tell them at the gate once they arrive at the receiver\'s yard'], a: 0, e: 'Written, complete and confirmed, read when safely stopped. A call or an "urgent" text pulls attention from the road, and waiting for the gate risks a wrong turn in a busy yard.' }
  ],
  takeaways: ['Coercion is threatening work or pay to force a safety violation.', 'A carrier must not permit a fatigued driver to drive, threat or no threat (49 CFR 392.3).'],
  tips: ['When a driver says stop, your next sentence is about parking, not the customer.'],
  mistakes: ['"You still have hours" as an answer to a tired driver.']
});

/* from 03zzz9z1-audit-ops-beginner.js */
restoreDepth('dispatch.m2.l2', {
  minutes: opsMin('dispatch.m2.l2', 8),
  body: [
    { h: 'Why weight is checked before pickup' },
    `An overweight truck can be fined and held at a scale until the weight is fixed, the load comes back to the shipper to be reworked, and the appointment is missed. Heavy axles also wear brakes and tires faster. Asking the weight when you book, and having the driver scale near the shipper, costs minutes instead of a day.`,
    { h: 'The three axle groups on a tractor-trailer' },
    { tiles: [
      { icon: 'truck', title: 'Steer axle', text: 'The front axle under the engine. A single axle: up to 20,000 lb federally, often less by tire rating.' },
      { icon: 'gauge', title: 'Drive tandem', text: 'The tractor\'s two powered rear axles. Together up to 34,000 lb.' },
      { icon: 'layers', title: 'Trailer tandem', text: 'The two axles under the back of the trailer. Together up to 34,000 lb, and they can slide.' }
    ] },
    `A truck scale weighs each group in turn and prints a **scale ticket**. The gross is the three groups added together and must be 80,000 lb or less on the Interstate system.`,
    { h: 'Worked example: reading a scale ticket' },
    { table: { head: ['Group', 'Weight', 'Limit', 'Result'], rows: [
      ['Steer', '11,800 lb', '20,000 lb', 'Fine'],
      ['Drive tandem', '34,600 lb', '34,000 lb', '**600 lb over**'],
      ['Trailer tandem', '32,900 lb', '34,000 lb', '1,100 lb of room'],
      ['Gross', '79,300 lb', '80,000 lb', 'Fine']
    ] } },
    `The gross is legal and the trailer tandem has room, so the fix is to slide the trailer tandems **forward**, which moves weight off the drives and onto the trailer axles, then rescale. A gross over 80,000 lb can't be fixed by sliding: freight must come off.`,
    { callout: { kind: 'info', title: 'Common confusions', text: '**Gross vs axle**: a legal gross can hide an overweight axle group, so read every line of the ticket. **Which way to slide**: tandems forward moves weight to the trailer axles; tandems back moves it to the drives. **Federal vs state**: the federal numbers apply on Interstates; states set limits on other roads and issue overweight permits, and some limit how far tandems may slide.' } },
    { h: 'Worked example: the call from the scale' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Driver', 'Scaled at 79,300 gross but the drives are 34,600.'], ['Dispatcher', 'Gross is under 80, you\'re fine. Go.']] },
        { ul: ['The drives are 600 lb over: a ticket at the first open scale, and a delay while the weight is fixed.'] }
      ] },
      { label: 'Good', body: [
        { dialog: [['Driver', 'Scaled at 79,300 gross but the drives are 34,600.'], ['Dispatcher', 'Trailer tandem has 1,100 lb of room. Slide the tandems forward a couple of holes and rescale.'], ['Driver (20 minutes later)', 'Drives 33,800, trailer 33,700. All legal.'], ['Dispatcher', 'Great. Photo of the ticket to the app, please.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Weigh it up',
  practice: [
    { h: '1. Read the ticket' },
    { exercise: { type: 'extract', sourceLabel: 'Scale ticket, T-512', source: 'Steer: 11,800 lb\nDrive tandem: 34,600 lb\nTrailer tandem: 32,900 lb', fields: [
      { label: 'Gross weight (lb)', accept: ['79300', '79,300', '79300 lb', '79,300 lb'] },
      { label: 'Which axle group is over?', accept: ['drive', 'drives', 'drive tandem', 'drive axles'] },
      { label: 'By how many pounds?', accept: ['600', '600 lb'] }
    ] } },
    { h: '2. Fix it in order' },
    { exercise: { type: 'order', prompt: 'The drive tandem is over and the trailer tandem has room. Put the steps in order.', items: ['Read every line of the scale ticket', 'Confirm the gross is 80,000 lb or less', 'Slide the trailer tandems forward', 'Rescale the truck', 'Send a photo of the legal ticket'] } },
    { h: '3. Book it or not?' },
    { exercise: { type: 'choose', prompt: 'A shipper offers 46,500 lb of canned goods. Your tractor and empty trailer weigh 34,200 lb together. What do you tell the broker?', options: [
      { text: 'It would gross 80,700 lb: you can haul up to about 45,800 lb', correct: true, why: '34,200 + 46,500 = 80,700, over the 80,000 lb federal gross limit. The most it can take is 80,000 − 34,200 = 45,800 lb.' },
      { text: 'Fine: the cargo weight is under 48,000 lb', correct: false, why: 'The limit is on the whole truck plus cargo, not on cargo alone.' },
      { text: 'Fine, as long as the tandems are slid back', correct: false, why: 'Sliding moves weight between axles; it can\'t lower the gross.' },
      { text: 'Fine if the driver scales it after loading', correct: false, why: 'Scaling would only confirm the problem; the freight is too heavy before it is loaded.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Scale ticket: steer 11,400 lb, drives 33,900 lb, trailer tandem 35,200 lb, gross 80,500 lb. What is needed?', o: ['Take freight off: the gross is 500 lb over 80,000', 'Slide the trailer tandems back and rescale', 'Slide the trailer tandems forward and rescale', 'Nothing: the drives are under their own limit of 34,000'], a: 0, e: 'The gross of 80,500 lb is over the federal limit, and sliding only moves weight between axles; freight has to come off, which also helps the heavy trailer tandem. Sliding either way leaves the gross over, and a legal drive tandem doesn\'t fix the rest.' },
    { t: 'scenario', q: 'A flatbed driver checked the straps 40 miles after pickup, then drove 3 hours (150 miles) without a duty-status change. What is due now?', o: ['Another check of the cargo and straps', 'Nothing until the next change of duty status', 'A check only if the load is visibly shifting', 'A new scale ticket at the next truck scale'], a: 0, e: 'After the first check within 50 miles, 49 CFR 392.9 requires another whenever duty status changes or after 3 hours or 150 miles of driving, whichever comes first, so it is due. Waiting for a duty change or a visible shift is too late, and a scale ticket doesn\'t check securement.' }
  ],
  takeaways: ['Read every line of a scale ticket: steer, drives, trailer tandem and gross.', 'Tandems forward moves weight to the trailer; a gross overweight needs freight off.'],
  tips: ['When booking, subtract your truck\'s empty weight from 80,000 lb to know the most cargo it can take.'],
  mistakes: ['Sliding tandems the wrong way.', 'Booking heavy freight without checking your empty weight.']
});

/* from 03zzz9z1-audit-ops-beginner.js */
restoreDepth('dispatch.m2.l3', {
  minutes: opsMin('dispatch.m2.l3', 8),
  body: [
    { h: 'Why a few hours of waiting is the cheap option' },
    `A late load costs a phone call and maybe a new appointment. A truck caught on a closed interstate can sit for many hours with a driver in danger, and a crash or a blown-over trailer costs far more: injuries, a ruined load, a damaged truck, a claim. Waiting out weather is almost always cheaper than driving into it.`,
    { h: 'Three things that change the plan' },
    { tiles: [
      { icon: 'sun', title: 'Wind', text: 'Empty or light trailers are tall and light, so strong side gusts can tip them. States post high-wind warnings for these vehicles.' },
      { icon: 'alert', title: 'Chain laws', text: 'In snow and ice, some states require trucks to carry or fit tire chains on certain roads, or close those roads to trucks. Rules differ by state; check the state 511 service.' },
      { icon: 'route', title: 'Closures', text: 'A closed road is closed. Reroute only on a truck-legal detour the state posts, or wait for it to reopen.' }
    ] },
    { callout: { kind: 'info', title: 'Common confusions', text: '**Open isn\'t the same as safe**: a road can be open while ice or fog makes it too dangerous to drive, and the driver can still stop (49 CFR 392.14). **Clear at both ends** says nothing about the mountain pass in between. **Beating the storm** is a gamble: closures often come earlier than forecast.' } },
    { h: 'Worked example: the storm warning' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Dispatcher (13:00)', 'Storm hits I-80 at Rawlins around 20:00. You can beat it if you leave now.'], ['Driver', 'Okay.'], ['Driver (18:30)', 'They closed the road ahead early. I\'m stuck in a line of trucks, snow coming down.']] }
      ] },
      { label: 'Good', body: [
        { dialog: [['Dispatcher (13:00)', 'Storm hits I-80 at Rawlins around 20:00. Closures often come early. I\'d rather you stay at the Cheyenne yard tonight.'], ['Driver', 'Fine by me.'], ['Dispatcher (to the broker, 13:10)', 'Load 61720: holding the truck in Cheyenne for the I-80 storm. New ETA Thursday 15:00 instead of Wednesday 18:00. I\'ll confirm once the road reopens.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Plan around the weather',
  practice: [
    { h: '1. Before dispatching into winter' },
    { exercise: { type: 'order', prompt: 'Put your pre-dispatch weather checks in order for a winter run over a mountain pass.', items: ['Check the forecast along the whole route, not just the ends', 'Check the state 511 services for closures and chain rules', 'Ask the driver whether they carry chains and how they feel about the route', 'Decide: go, reroute or hold', 'Tell the customer early if the ETA moves'] } },
    { h: '2. Chains required on the pass' },
    { exercise: { type: 'choose', prompt: 'The state 511 service shows chain controls in effect on the pass. Your driver carries no chains. A lower route, 70 miles longer, is open and dry. What do you do?', options: [
      { text: 'Reroute on the lower route and update the ETA', correct: true, why: 'Without chains the truck can\'t legally or safely use the pass, and a safe route exists.' },
      { text: 'Take the pass slowly; chains are only for cars', correct: false, why: 'Chain controls often apply to trucks specifically. Driving without them risks a fine and a crash.' },
      { text: 'Take the pass and buy chains at the top', correct: false, why: 'The controls apply on the way up; the truck would already be breaking them.' },
      { text: 'Wait at the bottom with no time limit', correct: false, why: 'Waiting is an option, but an open, dry route that adds 70 miles is usually faster and just as safe.' }
    ] } },
    { h: '3. What does the customer need?' },
    { exercise: { type: 'multi', prompt: 'You are holding a truck for a storm. What goes in the message to the customer? Select all that apply.', options: [
      { text: 'Which load, and that the truck is held for weather', correct: true, why: 'Tells them what happened in plain words.' },
      { text: 'The new ETA', correct: true, why: 'The impact is what they need to replan the dock.' },
      { text: 'When you will update them next', correct: true, why: 'Weather plans change; a set update time keeps them informed.' },
      { text: 'A promise to deliver tomorrow no matter what', correct: false, why: 'You don\'t control when the road reopens. Promise the next update instead.' },
      { text: 'The driver\'s personal phone number', correct: false, why: 'Customers go through dispatch; the driver should be resting, not taking calls.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A storm is forecast to close I-80 at 20:00. Your loaded truck could pass through by 18:00 if it leaves now. The load isn\'t urgent. What do you do?', o: ['Hold the truck and tell the customer the new ETA', 'Send it now: two hours ahead is a safe margin', 'Send it and have the driver call if it worsens', 'Send it and check the road cameras at 17:00'], a: 0, e: 'Closures often come early, and a truck caught in the storm is stuck in danger. For a load that isn\'t urgent, a later delivery is a phone call. A two-hour margin is a guess, and a call or a camera check at 17:00 comes after the truck is already committed to the road.' },
    { t: 'scenario', q: 'The state 511 shows I-25 open, but your driver reports freezing fog and almost no visibility and wants to stop. The broker asks you to keep the truck moving. What do you do?', o: ['Back the driver\'s stop and give the broker a new ETA', 'Keep the truck moving, since the state left the road open', 'Ask the driver to go on slowly to the next big town', 'Let the broker call the driver to agree a plan together'], a: 0, e: 'An open road can still be too dangerous: 49 CFR 392.14 has the driver slow down and stop when conditions are dangerous, and dispatch supports that and handles the customer. The state leaving the road open, "slowly to the next town", or putting the broker on the phone with the driver all push against the driver\'s safety call.' },
  ],
  takeaways: ['A road that is open can still be too dangerous; the driver may stop.', 'Check chain rules and closures on the state 511 service before a winter run.'],
  tips: ['Hold the truck where there is safe parking, before the weather arrives.'],
  mistakes: ['Planning to "beat" a storm.']
});

/* from 03zzz9z1-audit-ops-beginner.js */
restoreDepth('dispatch.m2.l4', {
  minutes: opsMin('dispatch.m2.l4', 8),
  body: [
    { h: 'Why the first ten minutes matter' },
    `A truck stopped on a shoulder is one of the most dangerous places a driver can be: other vehicles pass a few feet away, often at highway speed. Getting the driver safe, hazard lights on and triangles out comes before any question about the load. After that, the facts you collect decide how fast maintenance can send the right help.`,
    { h: 'Wait, repower or transfer?' },
    { table: { head: ['Option', 'Choose it when', 'Watch for'], rows: [
      ['Wait for the repair', 'The repair is short and the delivery has time to spare', 'A reefer load\'s temperature while the truck sits'],
      ['Repower', 'The tractor is down for long, the trailer is fine, and another tractor with hours is near', 'The new driver\'s hours to reach the trailer and deliver'],
      ['Transfer the freight', 'The trailer itself can\'t move, or its reefer can\'t hold temperature', 'Security and the customer on high-value loads; time to unload and reload']
    ] } },
    { callout: { kind: 'info', title: 'Common confusion: who decides what', text: 'Maintenance decides **how** the truck is fixed and approves the cost within its limits. Dispatch decides **what happens to the load**: wait, repower or transfer, and what the customer is told. A dispatcher who approves repairs, or a coordinator who promises the customer a delivery time, is doing the other team\'s job.' } },
    { h: 'Worked example: the first call' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Driver', 'Truck died. I\'m on the shoulder.'], ['Dispatcher', 'Which load is that? The 07:00 Phoenix one? Can you get it running?'], ['Driver', 'I don\'t know, something with the engine.']] },
        { ul: ['No safety check, no location, no symptoms for maintenance.'] }
      ] },
      { label: 'Good', body: [
        { dialog: [['Driver', 'Truck died. I\'m on the shoulder.'], ['Dispatcher', 'Are you safe and out of the truck\'s traffic side? Hazards on, triangles out?'], ['Driver', 'Yes, triangles out. Nobody hurt, no smoke.'], ['Dispatcher', 'Where exactly?'], ['Driver', 'I-10 westbound, mile marker 141, wide shoulder.'], ['Dispatcher', 'What happened just before it died, and any warning lights?'], ['Driver', 'Lost power, then the check engine and low coolant lights came on.'], ['Dispatcher', 'Thanks. I\'m sending this to maintenance now and I\'ll call you back within 10 minutes.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Run the breakdown',
  practice: [
    { h: '1. Wait, repower or transfer?' },
    { exercise: { type: 'classify', prompt: 'Choose the plan for each breakdown.', categories: ['Wait for the repair', 'Repower', 'Transfer the freight'], items: [
      { text: 'Road service can fix a fuel line in 90 minutes; the load isn\'t due until tomorrow afternoon', answer: 'Wait for the repair', why: 'A short repair with plenty of time before delivery needs no extra truck.' },
      { text: 'A tire change on site, done in an hour; the delivery window is open all day', answer: 'Wait for the repair', why: 'The repair fits easily inside the window, so the load stays on its truck.' },
      { text: 'The tractor needs two days of engine work; an empty tractor with hours is 50 miles away', answer: 'Repower', why: 'The trailer is fine, so another tractor can hook it and deliver.' },
      { text: 'The tractor is towed to a shop; the trailer sits in the shop yard, an empty tractor 40 miles off', answer: 'Repower', why: 'Same idea: a working tractor takes the healthy trailer from the yard.' },
      { text: 'The reefer unit failed and can\'t hold 34 °F; another reefer trailer can arrive in 3 hours', answer: 'Transfer the freight', why: 'The trailer can\'t protect the load, so the freight moves to one that can.' },
      { text: 'The trailer has a cracked frame and can\'t be moved; the freight is undamaged', answer: 'Transfer the freight', why: 'The trailer itself is out of service, so the freight must go into another trailer.' }
    ] } },
    { h: '2. What maintenance needs' },
    { exercise: { type: 'multi', prompt: 'Which facts do you pass to maintenance for a breakdown? Select all that apply.', options: [
      { text: 'Tractor and trailer unit numbers', correct: true, why: 'Maintenance looks up the truck\'s history and warranty by unit number.' },
      { text: 'Exact location: road, direction, mile marker', correct: true, why: 'Road service can\'t find the truck without it.' },
      { text: 'Symptoms in the driver\'s words and any warning lights', correct: true, why: 'They point to the likely fault and the right parts and vendor.' },
      { text: 'Load type, reefer setting and delivery time', correct: true, why: 'They tell maintenance how urgent the repair is.' },
      { text: 'The broker\'s rate for the load', correct: false, why: 'The rate doesn\'t change how the truck is fixed.' },
      { text: 'Your guess at what part failed', correct: false, why: 'Pass on what the driver saw; maintenance diagnoses the fault.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'T-260\'s reefer unit has failed and can\'t hold 34 °F; the tractor runs fine. A spare reefer trailer can reach it in 2 hours. What is the plan?', o: ['Transfer the freight into the spare reefer trailer', 'Repower: send another tractor to pull the same trailer', 'Wait on the shoulder for the reefer to be repaired', 'Run to the receiver and explain the warm load on arrival'], a: 0, e: 'The trailer is what failed, so the freight has to move into one that can hold temperature, with security and the customer involved if it is high value. A new tractor pulls the same broken reefer, an open-ended wait lets the load warm, and delivering it warm risks a rejected load and a claim.' },
    { t: 'scenario', q: 'T-233 will wait 4 hours for road service with a reefer load set at 34 °F. The reefer runs on its own fuel tank. What do you keep watching?', o: ['The reefer\'s fuel level and temperature readings', 'The tractor\'s engine hours while it sits there', 'The driver\'s timing for the next 34-hour restart', 'The broker\'s detention terms for the delay'], a: 0, e: 'While the truck sits, the load is only safe if the reefer keeps running at its set temperature, so watch its fuel and temperature and tell maintenance at once if either drifts. Engine hours, restart timing and detention terms don\'t protect the freight.' },
  ],
  takeaways: ['Safety first, then location, then symptoms, then the load.', 'Wait, repower or transfer depends on what is broken and how much time there is.'],
  tips: ['Promise the driver a callback time and keep it.'],
  mistakes: ['Asking about the load before asking whether the driver is safe.']
});

/* from 03zzz9z1-audit-ops-beginner.js */
restoreDepth('dispatch.m3.l1', {
  minutes: opsMin('dispatch.m3.l1', 8),
  body: [
    { h: 'Count every mile, not just the paid ones' },
    `A rate per mile on a load board counts only the **loaded** miles. The truck also drives empty miles ([[Deadhead|deadhead]]) to reach the pickup, and those cost fuel, wear and driver time too. Compare loads by **revenue per total mile**: the pay divided by loaded plus empty miles.`,
    { table: { head: ['', 'Load A', 'Load B'], rows: [
      ['Pays', '$2,030', '$1,650'],
      ['Loaded miles', '700', '600'],
      ['Empty miles to pickup', '140', '20'],
      ['Per loaded mile', '$2.90', '$2.75'],
      ['**Per total mile**', '**$2,030 ÷ 840 = $2.42**', '**$1,650 ÷ 620 = $2.66**']
    ] } },
    `Load A looks better on the board, but Load B earns more for every mile the truck actually drives. Where each load ends matters too: a delivery where freight is easy to find beats one where the truck sits.`,
    { h: 'How freight fraud usually looks' },
    `Two common schemes: **[[Double brokering|double brokering]]**, where someone books a load and secretly hands it to another carrier, who may never be paid; and **[[Fictitious pickup|fictitious pickups]]**, where criminals pose as a real broker or carrier to get a truck to collect freight they then steal. Both depend on borrowed names and fake contact details, which is why you verify through official records.`,
    { callout: { kind: 'info', title: 'Common confusion: an active MC number isn\'t proof', text: 'Fraudsters often use the name and MC number of a real broker with good records. Active authority tells you the company exists, not that the person emailing you works there. Call the company on the number in FMCSA\'s records (a [[Callback verification|callback]]) and confirm the load is real.' } },
    { h: 'Worked example: checking a new broker' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['"Broker" (email)', 'Urgent load, $3.40 a mile, need a truck in 2 hours. Send your driver\'s cell.'], ['Dispatcher', 'Sure, here\'s the number. Sending the truck now.'], ['(Next day)', 'The real broker has no record of the load. The freight is gone.']] }
      ] },
      { label: 'Good', body: [
        { dialog: [['"Broker" (email)', 'Urgent load, $3.40 a mile, need a truck in 2 hours. Send your driver\'s cell.'], ['Dispatcher', '(looks up the MC number in FMCSA\'s records and calls the phone number listed there)'], ['Real broker', 'That email address isn\'t ours, and we have no such load.'], ['Dispatcher', 'Thanks. I\'m reporting it to my lead and security.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Book it safely',
  practice: [
    { h: '1. Compare two loads' },
    { exercise: { type: 'extract', sourceLabel: 'Two loads for T-415', source: 'Load A: pays $2,030 · 700 loaded miles · 140 empty miles to pickup\nLoad B: pays $1,650 · 600 loaded miles · 20 empty miles to pickup', fields: [
      { label: 'Load A per loaded mile ($)', accept: ['2.90', '2.9', '$2.90'] },
      { label: 'Load A per total mile ($)', accept: ['2.42', '2.41', '$2.42'] },
      { label: 'Load B per total mile ($)', accept: ['2.66', '2.67', '$2.66'] }
    ] } },
    { h: '2. Normal, verify, or stop?' },
    { exercise: { type: 'classify', prompt: 'Sort each situation when booking.', categories: ['Normal: carry on', 'Verify first', 'Stop and tell security'], items: [
      { text: 'A broker you use every week, same contacts, a fair rate', answer: 'Normal: carry on', why: 'A known broker with matching details needs only your usual checks.' },
      { text: 'A rate a little above recent loads on the lane in a busy week', answer: 'Normal: carry on', why: 'Rates move with demand; a small rise isn\'t a red flag on its own.' },
      { text: 'A new broker you have never used, with a fair rate', answer: 'Verify first', why: 'Any new broker gets the vetting steps: authority, bond and official contact details.' },
      { text: 'The phone number in the load post differs from the FMCSA record', answer: 'Verify first', why: 'Call the number in the official record to confirm the load before going further.' },
      { text: 'After booking, the "broker" texts a new pickup address at a different warehouse', answer: 'Stop and tell security', why: 'A changed pickup after booking is a classic sign of a fictitious pickup.' },
      { text: 'The caller wants your driver\'s cell number before sending a rate con', answer: 'Stop and tell security', why: 'Going around dispatch to reach the driver directly is a common theft tactic.' }
    ] } },
    { h: '3. Which load?' },
    { exercise: { type: 'choose', prompt: 'Using revenue per total mile, which load earns more for T-415?', options: [
      { text: 'Load B: about $2.66 against $2.42 per total mile', correct: true, why: 'Counting empty miles, Load B pays more for every mile the truck drives.' },
      { text: 'Load A: $2.90 against $2.75 per loaded mile', correct: false, why: 'That ignores the 140 empty miles Load A needs to reach its pickup.' },
      { text: 'Load A: it pays $380 more in total', correct: false, why: 'It also takes 220 more miles of driving, fuel and hours.' },
      { text: 'Both pay the same per mile once fuel is counted', correct: false, why: 'They don\'t: $2.42 and $2.66 per total mile are clearly different.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A rate con arrives from "Northgate Freight" with the right MC number, but from northgate-freights.example.net instead of the usual northgate.example. What do you do?', o: ['Call Northgate on its number in FMCSA\'s records', 'Book it, because the MC number is active and correct', 'Reply to the email and ask if the address is real', 'Book it, then confirm with Northgate after pickup'], a: 0, e: 'A look-alike email domain is a sign someone is posing as the real broker. Confirm through the phone number in FMCSA\'s records. An active MC number can be borrowed, asking the sender only reaches the fraudster, and confirming after pickup is too late.' },
    { t: 'scenario', q: 'Load C pays $2,400 for 800 loaded miles plus 200 empty miles. What is its revenue per total mile?', o: ['$2.40', '$3.00', '$2.00', '$2.20'], a: 0, e: 'Total miles are 800 + 200 = 1,000, so $2,400 ÷ 1,000 = $2.40. $3.00 divides by loaded miles only, and $2.00 or $2.20 come from wrong mile totals.' }
  ],
  takeaways: ['Compare loads by revenue per total mile: loaded plus empty.', 'An active MC number can be borrowed; confirm through the official phone number.'],
  tips: ['Look up the phone number yourself; never use the one in the email to verify.'],
  mistakes: ['Choosing a load by loaded rate per mile alone.']
});

/* from 03zzz9z1-audit-ops-beginner.js */
restoreDepth('dispatch.m3.l3', {
  minutes: opsMin('dispatch.m3.l3', 8),
  body: [
    { h: 'Why the week is planned on Monday' },
    `Daily limits reset after each 10-hour break; the weekly limit doesn't. A driver can have a full 11 hours of driving for the day and still be unable to drive because the 70-hour count is used up. Finding that out on Thursday means a stranded load or a broken home-time promise. Finding it on Monday means a plan.`,
    { h: 'How hours drop off' },
    `The 70-hour count looks back over the **last 8 days**, including today, and rolls forward one day at a time. It isn't a calendar week. Each new day, the oldest day falls out of the count, and its hours come back.`,
    { table: { head: ['Day', 'On duty'], rows: [
      ['Last Thursday', '9 h'], ['Friday', '11 h'], ['Saturday', '10 h'], ['Sunday', '0 h'],
      ['Monday', '11 h'], ['Tuesday', '12 h'], ['Wednesday', '11 h'],
      ['**Thursday (today)**', '**70 − 64 = 6 h available**']
    ] } },
    `If the driver works 6 hours today, tomorrow last Thursday's 9 hours drop off: Friday's count covers last Friday to this Friday, so 70 − (11 + 10 + 0 + 11 + 12 + 11 + 6) = **9 hours** available.`,
    { callout: { kind: 'info', title: 'Common confusions', text: '**The 10-hour break doesn\'t reset the week.** Only 34 or more consecutive hours off duty restarts the 60/70 count. **A restart broken early doesn\'t count**: 33 hours is just a long break. **Off duty means off duty**: time waiting at a dock while on duty still counts.' } },
    { h: 'Worked example: Monday planning call' },
    { tabs: [
      { label: 'Day by day', body: [
        { dialog: [['Dispatcher (Monday)', 'I\'ve got a two-day run to Atlanta for you.'], ['Dispatcher (Wednesday)', 'You\'re out of hours? But you\'re due home Friday.'], ['Driver', 'I told you I was at 58 on Monday.']] }
      ] },
      { label: 'Backwards from home', body: [
        { dialog: [['Dispatcher (Monday)', 'You\'re at 58 of 70 and home Friday at 18:00. If you restart Tuesday night to Thursday morning at the yard near Macon, you get the full 70 back.'], ['Driver', 'Works for me, there\'s a shower there.'], ['Dispatcher', 'Then Monday a short local load, Thursday a load that delivers 60 miles from home Friday noon. I\'ll send it in writing.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Plan the week',
  practice: [
    { h: '1. Count the rolling hours' },
    { exercise: { type: 'extract', sourceLabel: 'ELD recap, driver 40 (70 h / 8 days)', source: 'Last Thursday 9 · Friday 11 · Saturday 10 · Sunday 0 · Monday 11 · Tuesday 12 · Wednesday 11\nToday is Thursday.', fields: [
      { label: 'On-duty hours in the last 7 days', accept: ['64', '64 h'] },
      { label: 'Hours available today', accept: ['6', '6 h'] },
      { label: 'Hours available tomorrow if the driver works 6 today', accept: ['9', '9 h'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '9 + 11 + 10 + 0 + 11 + 12 + 11 = 64, so 70 − 64 = 6 today. Tomorrow last Thursday\'s 9 h drop out: 11 + 10 + 0 + 11 + 12 + 11 + 6 = 61, so 70 − 61 = 9.' }] },
    { h: '2. Plan backwards' },
    { exercise: { type: 'order', prompt: 'Put the steps of planning a driver\'s week in order.', items: ['Write down the promised home time', 'Read the driver\'s hours used and what drops off each day', 'Pick the last load so it delivers near home in time', 'Fit a restart where it costs least, if needed', 'Fill the earlier days with loads that fit the hours left', 'Send the plan to the driver and confirm it'] } },
    { h: '3. Where to restart?' },
    { exercise: { type: 'choose', prompt: 'A driver at 66 of 70 hours on Monday needs a restart this week. Where is the best place for it?', options: [
      { text: 'Over a quiet time near the next pickup, so no load waits on it', correct: true, why: 'A restart costs 34 hours of the truck not moving with that driver; put it where it delays the least.' },
      { text: 'In the middle of a loaded trip, wherever the hours run out', correct: false, why: 'That strands a loaded trailer for 34 hours and usually misses a delivery.' },
      { text: 'Nowhere: split it into two short breaks instead', correct: false, why: 'Only 34 or more consecutive hours off duty restarts the count.' },
      { text: 'After Friday\'s delivery, even though home time is Friday night', correct: false, why: 'The driver has only 4 hours left on Monday; waiting until Friday leaves the week without hours.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A driver has used 69 hours of 70 in the last 8 days and just finished a 10-hour break. How much can they drive today?', o: ['About 1 hour: the 70-hour count still binds', '11 hours: the 10-hour break gives a full day', '10 hours: one less than the daily maximum', '8 hours: up to the 30-minute break, then stop'], a: 0, e: 'The 10-hour break resets the daily limits, not the weekly count. With 69 of 70 used, only about 1 hour of on-duty time is left, unless older days drop off or the driver takes a 34-hour restart.' },
    { t: 'scenario', q: 'A driver went off duty Saturday at 08:00 for a 34-hour restart. The planner wants them rolling Sunday at 17:00. What do you say?', o: ['Too early: the restart ends Sunday 18:00', 'Fine: 33 hours off is close enough', 'Fine: the restart ends Sunday 08:00', 'Too early: a restart needs a full 48 hours'], a: 0, e: '08:00 Saturday + 34 hours = 18:00 Sunday. Ending at 17:00 makes it 33 hours, which is just a long break and doesn\'t restart the count. A restart isn\'t 24 or 48 hours: it is 34 consecutive hours off duty.' }
  ],
  takeaways: ['The 70-hour count rolls over the last 8 days; old days drop off.', 'Only 34 or more consecutive hours off duty restarts it.'],
  tips: ['Every Monday, list each driver\'s hours and what drops off each day.'],
  mistakes: ['Thinking a 10-hour break gives back weekly hours.']
});

/* from 03zzz9z2-audit-ops-advanced.js */
restoreDepth('opsadvanced.m1.l1', {
  minutes: 23,
  body: [
    { h: 'Why a plan that doesn\'t fit costs more than a "no"' },
    `When a plan doesn't fit the driver's hours, one of three things happens. The driver runs out of hours short of the receiver, so the load sits, the appointment is missed and a re-delivery or layover follows. Or the driver feels pushed to keep going, which risks a fatigue crash, an hours violation that counts against the carrier's safety scores, and possible coercion. Or the driver "makes it" by skipping the break or fuel. Saying "that won't fit, here's what will" at booking costs one phone call. Finding out at 18:30 costs the appointment and the broker's trust.`,
    { h: 'Two clocks and a counter' },
    `Hours of Service work like two clocks and a counter, all running from the end of the driver's last 10 hours off duty.`,
    { tiles: [
      { icon: 'truck', title: 'The 11-hour driving clock', text: 'Counts **driving time only**. Waiting, loading and fueling don\'t use it.' },
      { icon: 'clock', title: 'The 14-hour window', text: 'A wall clock that starts when the driver comes on duty and **keeps running** through waiting, loading, meals and off-duty breaks. Only a qualifying [[Sleeper berth split|sleeper berth split]] pauses it.' },
      { icon: 'rotate', title: 'The 8-hour break counter', text: 'Counts driving since the last **30 minutes in a row not driving**. Off duty, sleeper berth or on-duty work such as fueling all reset it.' },
      { icon: 'calc', title: 'The 60/70-hour week', text: 'Counts **all on-duty time** over the last 7 or 8 days. A 34-hour restart, if the carrier uses it, sets it back to zero.' }
    ] },
    `The most common planning mistake is forgetting that dock time eats the 14-hour window even though it uses no driving time. A driver with "6 hours of driving left" may have only 4 hours of window left after a long wait at the shipper.`,
    { ig: 'gantt', icon: 'clock', title: 'One driver\'s day against the 14-hour window', from: '06:00', to: '20:00', ticks: ['06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00'], rows: [
      { l: 'Duty window', s: '06:00', e: '20:00', tone: 'neutral', note: '06:00 + 14 h = 20:00' },
      { l: 'Pre-trip, check-in', s: '06:00', e: '07:00', tone: 'info', note: 'On duty' },
      { l: 'Loading', s: '07:00', e: '09:00', tone: 'warning', note: 'Window runs, no driving' },
      { l: 'Drive', s: '09:00', e: '14:30', tone: 'success', note: '5.5 h' },
      { l: 'Break and fuel', s: '14:30', e: '15:20', tone: 'neutral', note: 'Break taken' },
      { l: 'Drive', s: '15:20', e: '19:15', tone: 'success', note: '3.9 h' }
    ], note: 'The plan from "Does it fit?" below: 9.4 hours of driving fits the 11-hour clock, but after the 2-hour load only 45 minutes of window are left at arrival.' },
    { h: 'The same request, two ways' },
    `A broker offers a load at 09:30. Your driver came on duty at 05:00, has driven 3 hours and just finished a delivery. Pickup is 30 miles away at 10:30, a 1.5-hour live load, then 470 miles to the receiver, who wants it by 21:00 tonight.`,
    { tabs: [
      { label: 'Accept and hope', body: [
        { dialog: [['Broker', 'Can you get it there by 21:00 tonight?'], ['You', 'Sure, we\'ll make it work.'], ['Driver (17:10)', 'My window closes at 19:00 and I\'m still about 200 miles out.'], ['You', 'Can you just push through? The receiver is waiting.']] },
        { ul: ['Hours never checked: the window ends at 19:00 (05:00 + 14).', 'The problem surfaces when it can no longer be fixed.', '"Push through" puts the driver in an illegal, unsafe spot and can be coercion.'] }
      ] },
      { label: 'Check, then offer', body: [
        { dialog: [['You', 'Let me check the driver\'s hours first.'], ['You', 'They can be loaded by 12:00, but their window ends at 19:00. That leaves about 7 hours of driving, roughly 350 miles, so 470 won\'t fit today.'], ['You', 'I can deliver 08:00 tomorrow with this driver, or put a fresh driver on it from 13:00 for about 23:00 tonight at a higher rate. Which suits the receiver?'], ['Broker', '08:00 tomorrow is fine. I\'ll update them.']] },
        { ul: ['Finds the limit that binds first: the window, not the driving clock.', 'Offers two workable options with times.', 'The broker can plan with the receiver hours ahead.'] }
      ] }
    ] },
    { h: 'Common confusions' },
    { accordion: [
      { title: '"An off-duty meal stop extends the 14 hours"', text: 'It doesn\'t. Off-duty time inside the window still counts toward the 14 hours. It does reset the 30-minute break counter if it lasts 30 minutes or more.' },
      { title: '"The 30-minute break must be off duty"', text: 'Not since 2020. Any 30 minutes in a row not driving counts: off duty, sleeper berth, or on duty such as fueling or waiting at a dock.' },
      { title: '"A 34-hour restart is required every week"', text: 'It is optional. It lets a driver start a fresh 60/70-hour week; without it, hours from 8 days ago simply drop off each day.' },
      { title: '"Adverse weather means the driver can keep going"', text: 'The adverse driving conditions exception can add up to 2 hours to the 11-hour and 14-hour limits, but only for snow, fog, a crash closure and similar conditions that weren\'t apparent from what the dispatcher knew when the run began. Safety decides whether it applies.' }
    ] }
  ],
  practiceTitle: 'Plan within the hours',
  practice: [
    { h: '1. Work out the limits' },
    { exercise: { type: 'extract', sourceLabel: 'Driver log, today', source: 'On duty 05:30. Drove 2 h to the shipper. Waited and loaded 3 h (on duty, not driving). Drove 4 h with no stop. Now 14:30.', fields: [
      { label: 'Time the 14-hour window ends', accept: ['19:30', '1930', '7:30 pm', '7:30pm'] },
      { label: 'Driving hours left today', accept: ['5', '5 h', '5h', '5:00'] },
      { label: 'Driving hours left before a 30-minute break is due', accept: ['4', '4 h', '4h', '4:00'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Window: 05:30 + 14 h = 19:30. Driving used: 2 + 4 = 6 h, so 5 h are left. Break: the 3-hour wait was more than 30 minutes not driving, so it reset the counter. Only the last 4 hours count, leaving 4 more before a break. At 14:30 there are 5 hours of window left too, so both limits end the day at about the same time.' }] },
    { h: '2. Which clock does it use?' },
    { exercise: { type: 'classify', prompt: 'What does each event use up?', categories: ['Driving clock and window', 'Window only', 'Pauses the window'], items: [
      { text: 'Driving 3 hours to the receiver', answer: 'Driving clock and window', why: 'Driving time counts against both the 11-hour clock and the 14-hour window.' },
      { text: 'Waiting 2 hours at a dock for a door', answer: 'Window only', why: 'On-duty waiting uses no driving time, but the 14-hour wall clock keeps running.' },
      { text: 'A 40-minute meal stop logged off duty', answer: 'Window only', why: 'Off-duty time inside the window still counts toward the 14 hours; it does reset the break counter.' },
      { text: 'Moving the truck 15 miles to a different gate', answer: 'Driving clock and window', why: 'Any driving on public roads is driving time, however short the move.' },
      { text: 'A 7-hour sleeper berth period that is part of a valid split', answer: 'Pauses the window', why: 'Qualifying sleeper berth split periods are not counted against the 14-hour window.' },
      { text: 'A 3-hour off-duty period paired with that 7-hour sleeper period', answer: 'Pauses the window', why: 'When the two periods form a valid split, neither counts against the 14 hours.' }
    ] } },
    { h: '3. Fit the appointment' },
    { exercise: { type: 'choose', prompt: 'At pickup the driver has 6 hours of driving and 7 hours of window left. The delivery is 380 miles away; the lane averages 50 mph. The receiver offers today 18:00 or tomorrow 07:00. What do you book?', options: [
      { text: 'Tomorrow 07:00, with the driver\'s 10 hours off planned on the way', correct: true, why: '380 miles at 50 mph is 7.6 hours of driving, more than the 6 left today.' },
      { text: 'Today 18:00, since 7 hours of window is enough', correct: false, why: 'The window isn\'t the limit here: only 6 hours of driving are left for a 7.6-hour run.' },
      { text: 'Today 18:00, planned at 60 mph to make it fit', correct: false, why: 'Planning a faster speed than the lane really runs just moves the failure to the road.' },
      { text: 'Today 18:00, and ask the driver to shorten the break', correct: false, why: 'The 30-minute break is required, and it wouldn\'t free the 1.6 hours of driving needed.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A driver came on duty at 06:00 and has driven 5 hours with no break yet. At 13:00 they hook a preloaded trailer for a 300-mile run; the lane averages 50 mph. What do you tell the broker?', o: ['It fits, just: about 19:30, with no buffer', 'It does not fit: 300 miles needs over 11 hours', 'It fits easily, with about three hours spare', 'It does not fit: the break counts as driving'], a: 0, e: '300 miles at 50 mph is 6 hours of driving, which uses exactly the 6 left (5 + 6 = 11). The 30-minute break is due after 3 more hours, so arrival is about 19:30, half an hour before the window ends at 20:00. It fits with no room for delay, so say so. The break doesn\'t count as driving, and there are no three spare hours.' },
    { t: 'scenario', q: 'Your driver was held 3 hours at the shipper; the plan allowed 1 hour. What do you do first?', o: ['Keep the plan, since driving hours haven\'t changed', 'Re-check the window and hours, then warn the broker', 'Wait until the driver reports running short of hours', 'Ask the driver to skip the break to win the time back'], a: 1, e: 'The extra 2 hours at the dock came out of the 14-hour window, so the arrival time and the legal stop may have moved. Re-check and warn the broker now. Driving hours are unchanged but the window isn\'t, waiting for the driver loses the time to rebook, and the break can\'t be skipped.' }
  ],
  takeaways: ['Dock time uses the 14-hour window even though it uses no driving time.', 'Any 30 minutes in a row not driving resets the 8-hour break count.', 'Find the limit that binds first: driving left, window left or weekly hours.'],
  tips: ['Write each truck\'s window end time on the board next to its ETA.', 'When you quote an ETA to a broker, know which limit sets it.'],
  mistakes: ['Assuming an off-duty meal stop extends the 14-hour window.', 'Checking driving hours left and forgetting the window.']
});

/* from 03zzz9z2-audit-ops-advanced.js */
restoreDepth('opsadvanced.m2.l1', {
  minutes: 23,
  body: [
    { h: 'Why the paperwork decides who pays' },
    `Under the [[Carmack Amendment]], once a shipper shows the freight was handed to the carrier in good condition and arrived damaged or short, and how much it was worth, the carrier usually pays. The carrier escapes only if it can show it wasn't negligent **and** the loss came from a cause it didn't control. The recognised causes are few: the shipper's own act (poor packing, a load it loaded and sealed itself), an act of God, a public enemy, a public authority, or the nature of the goods themselves (produce ripening, for example).`,
    `So the records made at pickup and delivery are the carrier's whole case. If the BOL was signed clean at pickup, the freight left in good order. If the receiver wrote "2 pallets crushed" and the photos agree, the claim is for two pallets, not six. If the trailer was sealed by the shipper, the seal was intact at delivery and the BOL says **"shipper load and count"**, a shortage points back at the shipper's count.`,
    { h: 'The claim clock' },
    { table: { head: ['Step', 'Time limit', 'Rule'], rows: [
      ['Shipper files a written claim', 'Carrier can\'t allow less than 9 months', '49 U.S.C. § 14706(e)'],
      ['Carrier acknowledges it in writing', 'Within 30 days of receiving it', '49 CFR 370.5'],
      ['Carrier pays, declines or makes a firm offer', 'Within 120 days, then a status letter every 60 days while open', '49 CFR 370.9'],
      ['Shipper sues after a written denial', 'Carrier can\'t allow less than 2 years from the denial', '49 U.S.C. § 14706(e)']
    ] } },
    `A valid claim is in writing, identifies the shipment, says the carrier is liable and asks for a specific amount (49 CFR 370.3). Dispatch rarely handles the claim itself, but every one of those steps is decided by what dispatch and the driver captured on the day.`,
    { h: 'At the dock: two ways' },
    `A receiver opens the trailer and finds a pallet of canned goods tipped over. Compare the two calls.`,
    { tabs: [
      { label: 'Rushed', body: [
        { dialog: [['Driver', 'They say one pallet fell over. They want me to sign so they can close the door.'], ['You', 'Just sign whatever they want, we\'ll sort it out later.'], ['Driver', 'OK. They wrote "damaged".']] },
        { ul: ['No count, no description, no photos.', '"Damaged" can later mean anything from one case to the whole load.', 'Nobody told the broker or asked what to do with the damaged freight.'] }
      ] },
      { label: 'Controlled', body: [
        { dialog: [['Driver', 'One pallet tipped over. They want me to sign.'], ['You', 'Before you sign, ask them to write how many cases are damaged and how many are fine on that pallet. Photograph the pallet, the inside of the trailer, the seal and the BOL.'], ['Driver', 'They wrote: "1 pallet tipped, 14 of 60 cases crushed, 46 OK. Seal SL-40217 intact." Photos sent.'], ['You', 'Good. I\'m telling the broker now and asking whether the receiver keeps the 46 good cases. Stay put until I call back.']] },
        { ul: ['A count anyone can check later.', 'Photos and the seal number tie it to the moment of delivery.', 'The owner decides what happens to the freight, not the driver.'] }
      ] }
    ] },
    { h: 'Common confusions' },
    { accordion: [
      { title: '"An overage is a bonus"', text: 'Extra freight belongs to someone, often another customer of the shipper. Note it on the BOL ("1 extra pallet, not on BOL") and ask the broker where it goes. Keeping it or leaving it on the dock creates a shortage claim somewhere else.' },
      { title: '"Refused means it\'s ours to get rid of"', text: 'Refused freight still belongs to the shipper or its customer. Only the owner, through the broker, decides: return it, deliver elsewhere, or sell it for salvage. Get the [[Disposition|disposition]] in writing before the truck moves.' },
      { title: '"Saying sorry admits fault"', text: 'Being courteous with the receiver is fine. What dispatch avoids is promising payment or guessing at a cause in writing. Who is liable is decided by claims staff, on the records.' }
    ] },
    { ig: 'process', icon: 'clipboard', title: 'What makes a claim file strong', items: [
      { icon: 'file', t: 'Pickup BOL', d: 'Count, condition, seal, any notes' },
      { icon: 'lock', t: 'Seal record', d: 'Number at pickup and at delivery' },
      { icon: 'thermo', t: 'Reefer record', d: 'Temperatures the whole trip' },
      { icon: 'image', t: 'Photos', d: 'Damage, load, seal, paperwork' },
      { icon: 'check', t: 'Counted exception', d: 'What, how many, signed' }
    ], note: 'Each record answers one question a claims adjuster will ask: what left, what arrived, and what happened in between.' }
  ],
  practiceTitle: 'Document the exception',
  practice: [
    { h: '1. Name the exception' },
    { exercise: { type: 'classify', prompt: 'Which exception is it?', categories: ['Overage', 'Shortage', 'Damage', 'Refusal'], items: [
      { text: 'Receiver counts 21 pallets; the BOL says 20', answer: 'Overage', why: 'More freight arrived than the BOL lists; it belongs to someone and must be reported.' },
      { text: 'Six cases on the trailer match no line on the BOL', answer: 'Overage', why: 'Freight that isn\'t on the paperwork is an overage, even when the pallet count matches.' },
      { text: 'Two cartons missing from a trailer whose seal was intact', answer: 'Shortage', why: 'Less arrived than the BOL lists; the intact seal points the question at the shipper\'s count.' },
      { text: 'A forklift tine hole through one pallet\'s wrap and product', answer: 'Damage', why: 'The freight arrived but is harmed; write how many units and photograph it.' },
      { text: 'Receiver won\'t accept the load: pulp 44°F on a 34°F setpoint', answer: 'Refusal', why: 'The receiver rejects the whole load; the reason and temperatures go on the BOL.' }
    ] } },
    { h: '2. Read the delivery note' },
    { exercise: { type: 'extract', sourceLabel: 'Receiver\'s note on the BOL', source: 'Received 18 of 20 cartons. Of those, 2 cartons torn and wet, product inside soaked. Seal SL-40217 intact at arrival.', fields: [
      { label: 'Cartons short', accept: ['2'] },
      { label: 'Cartons damaged', accept: ['2'] },
      { label: 'Cartons received in good condition', accept: ['16'] },
      { label: 'Seal intact at arrival? (yes/no)', accept: ['yes', 'y'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '20 on the BOL, 18 received: 2 short. Of the 18, 2 are damaged, so 16 arrived in good condition. The intact seal matters: the shortage likely happened before the seal was applied, so tell the broker and keep the seal photo.' }] },
    { h: '3. What happens to the freight?' },
    { exercise: { type: 'choose', prompt: 'A receiver refuses a load of frozen chicken because the PO number on the paperwork is wrong. The product is at -10°F as required. The driver asks what to do.', options: [
      { text: 'Stay at the receiver with the unit running while you get disposition from the broker', correct: true, why: 'Freight in good condition may still be delivered once the PO is fixed; the broker decides.' },
      { text: 'Head back toward the shipper right away to save time', correct: false, why: 'Moving without instructions may waste a fixable delivery and run up miles nobody pays.' },
      { text: 'Drop the trailer in the receiver\'s yard and leave for the next load', correct: false, why: 'Dropping without permission leaves frozen freight unattended and unaccounted for.' },
      { text: 'Take it to the terminal and wait there for a call', correct: false, why: 'The paperwork problem may be solved in an hour; leaving the receiver loses that chance.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'The receiver counts 26 cartons against 28 on the BOL. The seal was intact and the pickup BOL is marked "shipper load and count". Why does that matter?', o: ['It points the shortage at the shipper\'s own count', 'It means the receiver now has to accept the shortage', 'It lets the driver skip writing the exception', 'It shortens the claim deadline to 60 days'], a: 0, e: 'With the seal intact and "shipper load and count" on the BOL, the carrier never saw or counted the freight, so a shortage most likely began at loading. The receiver can still note it, the exception still goes on the BOL, and no BOL note can cut the claim period below 9 months.' },
    { t: 'scenario', q: 'A written cargo claim reaches your company on March 3. By when must the carrier acknowledge it in writing?', o: ['Within 9 months of the delivery date', 'Within 120 days of receiving it', 'Within 30 days of receiving it', 'Within 2 years of the date of the denial'], a: 2, e: 'Under 49 CFR 370.5 a carrier acknowledges a claim within 30 days of receiving it, unless it has already paid or declined it. 120 days is the deadline to pay, decline or offer a settlement, 9 months is the shortest time a shipper can be given to file, and 2 years is the shortest time to sue after a denial.' }
  ],
  takeaways: ['A counted, specific exception and photos limit a claim to what really happened.', 'A clean pickup BOL says the freight left in good order: note problems before signing.', 'Claims run on a clock: 9 months to file, 30 days to acknowledge, 120 days to decide.'],
  tips: ['Ask for "shipper load and count" on the BOL when the driver can\'t watch loading.', 'Have drivers photograph the seal at pickup and at delivery, every load.'],
  mistakes: ['Letting a receiver write "damaged" with no count.', 'Treating an overage as free freight.']
});

/* from 03zzz9z2-audit-ops-advanced.js */
restoreDepth('opsadvanced.m2.l3', {
  minutes: 21,
  body: [
    { h: 'Why the rate con matters after the load' },
    `The [[Rate confirmation|rate confirmation]] is what billing invoices from and what the broker pays against. When a dispute comes up weeks later about detention, an extra stop or a late fee, nobody remembers the phone call; they read the rate con. Anything not written on it is a favour, not a term.`,
    { h: 'Reading one line by line' },
    { msg: { kind: 'note', title: 'Rate confirmation (fictional): Northfield Brokerage, load NFB-830114', text: 'Rate: $1,450 linehaul + $320 fuel = $1,770 all-in. Detention: $40/hr after 3 hrs free, max $200, driver must report arrival within 30 min. Late delivery: $150 per occurrence. Tracking: app required pickup to delivery; $100 fine if offline. TONU: $150 if cancelled after dispatch. Payment: 30 days from receipt of signed POD and rate con.' } },
    { accordion: [
      { title: 'Rate: $1,450 + $320 = $1,770', text: 'Linehaul plus fuel surcharge. Compare loads on the **all-in** amount divided by **all** miles, including the empty miles to the pickup.' },
      { title: 'Detention: 3 hours free, capped at $200', text: 'At a dock known for 5-hour waits, 3 free hours and a $200 cap means most of the wait is unpaid. Ask for 2 hours free and no cap before accepting. Note the 30-minute reporting rule: miss it and detention can be refused.' },
      { title: 'Late fee and tracking fine', text: 'Penalties you can only avoid with a realistic plan and a working tracking app. Check the driver\'s phone and the app before pickup, and ask what counts as "offline".' },
      { title: 'TONU $150', text: 'Low if the truck will run 150 empty miles to reach the pickup. Ask for more on loads that often cancel.' },
      { title: 'Payment terms', text: 'The 30 days start when the broker has the signed POD and rate con. A missing document delays your money, it doesn\'t just delay paperwork.' }
    ] },
    { h: 'Negotiating terms, not just the rate' },
    { tabs: [
      { label: 'Rate only', body: [
        { dialog: [['Broker', '$1,770 all-in, Tuesday pickup at Ridge Foods.'], ['You', 'Can you do $1,850?'], ['Broker', 'Best I can do is $1,800.'], ['You', 'Deal, send the rate con.']] },
        { ul: ['Won $30 on the rate.', 'Accepted 3 free hours and a $200 cap at a dock that usually holds trucks 5 hours.', 'One long wait costs more than the $30 gained.'] }
      ] },
      { label: 'Rate and terms', body: [
        { dialog: [['Broker', '$1,770 all-in, Tuesday pickup at Ridge Foods.'], ['You', 'Ridge usually holds us 4 to 5 hours. I can take it at $1,770 if detention starts after 2 hours, with no cap.'], ['Broker', 'I can do 2 hours free, $50 an hour, capped at $300.'], ['You', 'That works. Please put the 2 hours, the $50 and the $300 cap on the rate con, and I\'ll check it before signing.']] },
        { ul: ['Priced the facility\'s real wait into the deal.', 'Every agreed term goes on the rate con.', 'Checks the document against the call before signing.'] }
      ] }
    ] },
    { h: 'Know your floor before you call' },
    `Negotiation is easier with a number in mind. If your fleet needs at least **$2.40 per total mile** on a lane, then for 650 loaded miles plus 150 empty miles the floor is 800 × $2.40 = **$1,920**. An offer of $1,900 looks close, but it is below the floor before any detention risk. Your manager or finance team sets the floor; dispatch uses it.`,
    { callout: { kind: 'info', title: 'Common confusion: "we\'ll take care of you"', text: 'A promise on the phone or in an email is not a term. If it isn\'t on the rate con, or on a revised rate con, billing can\'t invoice it and the broker doesn\'t have to pay it.' } }
  ],
  practiceTitle: 'Read, compare and negotiate',
  practice: [
    { h: '1. Work out what it really pays' },
    { exercise: { type: 'extract', sourceLabel: 'Rate con and trip', source: 'Linehaul $1,450. Fuel surcharge $320. Loaded miles 640. Empty miles to the pickup 80.', fields: [
      { label: 'All-in revenue ($)', accept: ['1770', '1,770', '$1,770'] },
      { label: 'Total miles', accept: ['720'] },
      { label: 'Revenue per total mile ($)', accept: ['2.46', '$2.46'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'All-in: $1,450 + $320 = $1,770. Total miles: 640 + 80 = 720. Revenue per total mile: $1,770 ÷ 720 = $2.458, about $2.46.' }] },
    { h: '2. Spot the terms that cost money' },
    { exercise: { type: 'multi', prompt: 'Which terms on this rate con could cost you money on the load? Select all that apply.', options: [
      { text: 'Detention after 3 hours, capped at $100, at a dock known for 6-hour waits', correct: true, why: 'Most of a long wait would go unpaid; negotiate the free time and cap first.' },
      { text: '$250 fine if the tracking app goes offline for any reason', correct: true, why: 'A dead phone or a dead zone could cost $250; ask what counts and check the app works.' },
      { text: '$100 late fee for every hour past the appointment', correct: true, why: 'A tight plan turns into fees fast; make sure the transit time is realistic.' },
      { text: 'Pickup at 08:00, matching the time agreed on the phone', correct: false, why: 'This matches what was agreed; check it, but it is not a cost risk.' },
      { text: 'Commodity: paper rolls, 38,000 lb, dry van', correct: false, why: 'A normal load description that fits the equipment; nothing here costs extra.' }
    ] } },
    { h: '3. Run the negotiation' },
    { exercise: { type: 'order', prompt: 'Put a load negotiation in a sensible order.', items: ['Check the lane and your floor rate before the call', 'Ask for the rate and the full terms', 'Counter on the rate and on the terms that carry risk', 'Ask for every agreed term on the rate con', 'Read the rate con against the call before signing'] } }
  ],
  checks: [
    { t: 'scenario', q: 'A broker offers $1,900 for 650 loaded miles; the pickup is 150 miles empty. Your floor on this lane is $2.40 per total mile. What do you do?', o: ['Accept: $1,900 is about $2.92 per loaded mile', 'Counter at $1,920 or more, or decline it', 'Accept and bill the empty miles as an extra stop', 'Counter at $1,560, the 650 miles at $2.40'], a: 1, e: 'The floor is 800 total miles × $2.40 = $1,920, so $1,900 is just under it: counter or pass. The loaded-mile rate hides the empty miles, empty miles to a pickup aren\'t an extra stop, and $1,560 forgets the 150 empty miles.' },
    { t: 'scenario', q: 'On the phone the broker agreed to 2 hours free time instead of 4. The rate con arrives still showing 4 hours. What do you do?', o: ['Sign it, since the phone agreement still stands', 'Sign it and note the 2 hours in your own TMS', 'Ask for a corrected rate con before you sign it', 'Sign it and argue the detention later, at invoicing'], a: 2, e: 'The signed rate con is what billing and the broker will go by, so get it corrected before signing. A phone agreement or a note in your own system won\'t override it, and arguing at invoicing is arguing against your own signature.' }
  ],
  takeaways: ['The rate con is the contract: if a term isn\'t on it, it isn\'t agreed.', 'Negotiate the terms that carry risk (free time, caps, fines), not only the rate.', 'Know your floor per total mile before the call.'],
  tips: ['Keep a note of each facility\'s usual wait and use it when you negotiate detention.', 'Read the rate con against your call notes, line by line, before signing.'],
  mistakes: ['Winning $30 on the rate and losing $200 on the detention terms.', 'Signing a rate con that doesn\'t match what was agreed.']
});

/* from 03zzz9z2-audit-ops-advanced.js */
restoreDepth('opsadvanced.m3.l2', {
  minutes: 21,
  body: [
    { h: 'Why dispatch shows up in the safety record' },
    `FMCSA's Safety Measurement System groups roadside violations into categories called BASICs. **Hours-of-Service Compliance** is one of them, and every hours violation a driver gets at a roadside inspection lands there. A carrier whose scores climb gets warning letters, more roadside inspections and investigations. Most hours violations start with a plan: an appointment that didn't fit, a delay nobody re-planned, or pressure to "just make it".`,
    { h: 'Coercion without anyone saying "or else"' },
    `FMCSA describes coercion in three parts. Someone at a carrier, shipper, receiver or broker **asks** a driver to do something that would break a safety rule. The driver **objects** that it would break the rule. The requester then **threatens or takes action** against the driver: firing, cutting pay, or holding back future loads. The threat can be implied, and it doesn't have to be carried out. A driver can file a written complaint with FMCSA within 90 days of the incident.`,
    `FMCSA's own examples include pressuring a driver to log **personal conveyance or off duty to move a load forward**, scheduling a run that could only be made by speeding, and making a driver drive while too ill or fatigued.`,
    { tabs: [
      { label: 'Pressure', body: [
        { dialog: [['Driver', 'I\'ve got 20 minutes of window left and I\'m 45 miles from the receiver.'], ['You', 'Log it as personal conveyance, nobody checks.'], ['Driver', 'That\'s not what PC is for.'], ['You', 'Your call. But I can\'t promise you good loads if you keep coming up short.']] },
        { ul: ['Asks for a false log, then answers the objection with a hint about future loads.', 'That combination is what FMCSA calls coercion.', 'The load is no closer to delivering legally.'] }
      ] },
      { label: 'Re-plan', body: [
        { dialog: [['Driver', 'I\'ve got 20 minutes of window left and I\'m 45 miles from the receiver.'], ['You', 'Thanks for telling me early. Where\'s the nearest safe place to park within 20 minutes?'], ['Driver', 'There\'s truck parking 12 miles ahead.'], ['You', 'Take your 10 there. I\'ll move the delivery to 06:30 tomorrow with the broker and send you the new appointment.']] },
        { ul: ['Plans around the hours instead of around the log.', 'The broker hears it tonight, not at the missed appointment.', 'The driver gets the new plan in writing.'] }
      ] }
    ] },
    { h: 'Personal conveyance: what the guidance allows' },
    { table: { head: ['Usually allowed as personal conveyance', 'Not personal conveyance'], rows: [
      ['After loading or unloading, driving to the nearest reasonable, safe place to rest', 'Driving past open truck parking to get closer to the next pickup or receiver'],
      ['From a hotel or truck stop to a restaurant while off duty', 'Driving back to the company terminal after the last delivery'],
      ['Commuting between home and the terminal, with time left for real rest', 'Any move that makes the carrier more ready for its next load'],
      ['Laden or empty: FMCSA allows both, but the company may forbid laden PC', 'Using PC because the driver ran out of hours on the way to the receiver']
    ] } },
    `FMCSA's guidance sets no mileage limit; companies often set their own, and some ban personal conveyance with a load. When a driver's situation doesn't fit neatly, ask safety before the wheels turn.`,
    { callout: { kind: 'info', title: 'Common confusion: unassigned driving is not just a paperwork chore', text: 'When an ELD records driving with nobody logged in, the carrier must either assign it to the driver who drove or note why it can\'t be assigned (49 CFR 395.32). A shop road test is an innocent reason. Unexplained miles at 03:00 on a parked truck may be unlogged driving or a theft, so they go to safety the same day.' } }
  ],
  practiceTitle: 'Stay inside the rules',
  practice: [
    { h: '1. Personal conveyance or not?' },
    { exercise: { type: 'classify', prompt: 'How should each move be treated?', categories: ['Personal conveyance', 'On-duty driving', 'Ask safety first'], items: [
      { text: 'After unloading at 22:00 and out of hours, the driver goes 4 miles to the nearest truck parking', answer: 'Personal conveyance', why: 'Going to the nearest safe rest spot after unloading is an allowed use in FMCSA guidance.' },
      { text: 'Off duty at a hotel, the driver takes the tractor 3 miles to a restaurant', answer: 'Personal conveyance', why: 'Personal travel while off duty, which doesn\'t move the carrier\'s work forward.' },
      { text: 'Out of hours, the driver passes two open parking areas to get 40 miles closer to tomorrow\'s pickup', answer: 'On-duty driving', why: 'Bypassing rest spots to get closer to the next load helps the carrier, so it is not PC.' },
      { text: 'After the last delivery, the driver runs the empty truck back to the terminal', answer: 'On-duty driving', why: 'FMCSA lists driving to the terminal after unloading as not personal conveyance.' },
      { text: 'The driver asks to take the loaded truck home, 90 miles away, for the weekend', answer: 'Ask safety first', why: 'Company policy on laden PC and distance limits decides this; get an answer before leaving.' },
      { text: 'The receiver orders the driver off the lot at 02:00 and the nearest legal parking is 60 miles away', answer: 'Ask safety first', why: 'Unusual situations need safety\'s decision on how to log it, before the driver moves.' }
    ] } },
    { h: '2. An ELD alert' },
    { exercise: { type: 'choose', prompt: 'The ELD shows 12 miles of unassigned driving on T-218 at 03:00 last night. The truck was parked at the terminal and no road test was booked. What do you do?', options: [
      { text: 'Send it to safety today: it may be unlogged driving or a theft', correct: true, why: 'Unexplained night-time miles need checking at once, not just clearing from a list.' },
      { text: 'Assign it to T-218\'s regular driver to clear the list', correct: false, why: 'That puts hours in a log for driving the driver may never have done.' },
      { text: 'Annotate it as a shop road test, the usual reason', correct: false, why: 'No road test was booked; writing a reason you don\'t know is a false record.' },
      { text: 'Leave it until the month-end review with safety', correct: false, why: 'A possible theft or unlogged driving can\'t wait weeks to be looked at.' }
    ] } },
    { h: '3. When a driver can\'t make it legally' },
    { exercise: { type: 'order', prompt: 'A driver says they can\'t reach the receiver within their hours. Put your steps in order.', items: ['Check the driving and window time the ELD shows', 'Agree a safe, legal place to stop', 'Tell the broker and ask for a new appointment', 'Send the driver the new plan in writing', 'Note the change and the reason in the load record'] } }
  ],
  checks: [
    { t: 'scenario', q: 'A driver unloaded at 23:30 and is out of hours. The receiver makes them leave the lot. The nearest safe parking is 6 miles away. How is the drive logged?', o: ['As personal conveyance, to the nearest safe stop', 'It can\'t be logged; they must stay on the lot', 'As a yard move, since the distance is short', 'As plain off duty, since the load is now delivered'], a: 0, e: 'FMCSA guidance allows personal conveyance to the nearest reasonable, safe place to rest after loading or unloading. Staying isn\'t possible once ordered off, and a trip on public roads isn\'t a yard move. Personal conveyance is off-duty time, but it must be marked as personal conveyance in the ELD; plain off duty with no note hides that the truck moved.' },
    { t: 'scenario', q: 'A driver says they\'re out of hours. The dispatcher replies: "Fine, but don\'t expect a good load next week." Is that coercion?', o: ['No: the dispatcher didn\'t order them to drive', 'It can be: an implied threat after an objection', 'No: coercion needs the threat to actually be carried out', 'Only if the driver then drives over their hours'], a: 1, e: 'FMCSA\'s test is a request, the driver\'s objection and a threat, which can be implied and need not be carried out. Hinting at worse loads after a driver cites their hours fits that pattern, whether or not the driver gives in.' }
  ],
  takeaways: ['Hours violations from bad plans land in the carrier\'s safety scores.', 'Coercion is request, objection, threat; an implied threat counts.', 'Personal conveyance is for personal travel and reaching rest, never for moving a load forward.'],
  tips: ['When a driver is short of hours, ask "where can you safely stop?" first.', 'Send unexplained unassigned driving to safety the day it appears.'],
  mistakes: ['Hinting at fewer loads when a driver cites their hours.', 'Clearing unassigned driving by assigning it to whoever usually drives the truck.']
});

/* from 03zzz9z2-audit-ops-advanced.js */
restoreDepth('opsadvanced.m4.l1', {
  minutes: 22,
  body: [
    { h: 'Why the pickup model is an hours question' },
    `Every hour a driver waits at a dock comes out of their 14-hour window. Take a run with 7 hours of driving. Live loading for 3 hours and live unloading for 3 hours uses **13 hours** of the window, leaving the driver almost nothing for the rest of the day. The same run with drop-and-hook at both ends (about 30 minutes each) uses **8 hours**, and the driver may have time for a short second load. Over a week that difference is a whole extra load per truck.`,
    { table: { head: ['', 'Live load and unload', 'Drop-and-hook both ends'], rows: [
      ['Driving', '7 h', '7 h'],
      ['At the shipper', '3 h', '0.5 h'],
      ['At the receiver', '3 h', '0.5 h'],
      ['Window used', '13 h of 14', '8 h of 14'],
      ['What else fits today', 'Nothing', 'Possibly a short second load']
    ] } },
    `The trade-off is trailers. Drop-and-hook needs a spare trailer waiting at the customer, so the fleet owns more trailers per truck, and someone has to keep track of where they all are.`,
    { h: 'Power-only: someone else\'s trailer, your driver\'s responsibility' },
    `On a [[Power-only|power-only]] load the trailer belongs to the shipper, the broker or a leasing company, but the driver still may not drive it until they are satisfied it is in safe operating condition (49 CFR 396.13). That means a real walk-around: tires, lights, brakes and air lines, landing gear, doors, and the trailer's periodic inspection record or decal, which must show an inspection within the last 12 months (49 CFR 396.17). A defect found after leaving becomes your driver's and your carrier's violation.`,
    { ig: 'process', icon: 'truck', title: 'A clean drop and hook', items: [
      { icon: 'pin', t: 'Check in', d: 'Gate, door or spot number' },
      { icon: 'clipboard', t: 'Drop', d: 'Trailer number, loaded or empty, seal' },
      { icon: 'search', t: 'Inspect', d: 'Walk-around on the trailer to hook' },
      { icon: 'lock', t: 'Match the seal', d: 'Seal on the trailer = seal on the BOL' },
      { icon: 'message', t: 'Report', d: 'Both trailer numbers to dispatch' }
    ], note: 'Two trailer numbers, one seal and a time: recorded at every swap, so the pool count stays true.' },
    { h: 'Recording a pool move: two ways' },
    { tabs: [
      { label: 'From memory', body: [
        { dialog: [['Driver', 'Dropped the loaded one, hooked an empty, heading out.'], ['You', 'Great, thanks.']] },
        { ul: ['Which trailer was dropped? Which was hooked? Which seal?', 'In three weeks nobody can say where TR-5310 went.'] }
      ] },
      { label: 'On the record', body: [
        { dialog: [['Driver', 'At Acme DC. Dropped TR-5308 loaded, seal SL-61144, spot 12. Hooked TR-5321 empty from spot 4. Out at 10:42.'], ['You', 'Got it. TR-5308 at Acme, TR-5321 with you, logged in the TMS. Pool count at Acme stays 12.']] },
        { ul: ['Both trailer numbers, the seal, the spot and the time.', 'The pool count is updated the moment the move happens.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: drop-and-hook still has rules', text: 'Many drop yards still need an appointment or a check-in window, and a preloaded trailer arrives already sealed. Your driver can\'t count freight they didn\'t see loaded, so the BOL should say "shipper load and count", and the seal number must match.' } }
  ],
  practiceTitle: 'Pools, hooks and hours',
  practice: [
    { h: '1. Count the pool' },
    { exercise: { type: 'extract', sourceLabel: 'Monthly pool check, Acme DC (target 12)', source: 'Yard check: 7 trailers on site. GPS: 2 at our terminal, 1 in transit loaded, 1 at another customer\'s yard, 1 with no signal for 9 days.', fields: [
      { label: 'Trailers short at the pool (target minus on site)', accept: ['5'] },
      { label: 'Trailers off site with a known location', accept: ['4'] },
      { label: 'Trailers to report as unlocated', accept: ['1'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '12 − 7 on site = 5 short. Known locations off site: 2 + 1 + 1 = 4. The one with no signal for 9 days has no known location: report it to security and maintenance (a dead tracker or a missing trailer).' }] },
    { h: '2. Before hooking a power-only trailer' },
    { exercise: { type: 'multi', prompt: 'Your driver is about to hook a broker\'s trailer on a power-only load. What must they check? Select all that apply.', options: [
      { text: 'Tires, lights, brakes and air lines in a walk-around', correct: true, why: 'The driver must be satisfied the trailer is safe before driving it (49 CFR 396.13).' },
      { text: 'The annual inspection decal or record, dated within 12 months', correct: true, why: 'A trailer without a current periodic inspection can\'t legally run.' },
      { text: 'That the seal number on the trailer matches the BOL', correct: true, why: 'A mismatch must be fixed at the shipper, or a later shortage lands on your carrier.' },
      { text: 'Nothing beyond hooking up, since the trailer isn\'t ours', correct: false, why: 'Ownership doesn\'t matter; the driver answers for the trailer they pull.' },
      { text: 'A seal mismatch can be ignored if the shipper says it\'s fine', correct: false, why: 'A verbal OK leaves no record; the BOL has to be corrected and signed.' }
    ] } },
    { h: '3. Pick the arrangement' },
    { exercise: { type: 'choose', prompt: 'You deliver to the same receiver daily. Live unloading takes 2 to 4 hours, and the receiver has room for three of your trailers. What do you propose?', options: [
      { text: 'A drop-trailer arrangement: drop loaded, hook empty, with a small pool', correct: true, why: 'Daily volume and yard space make a pool worth it; it saves hours every day.' },
      { text: 'Keep live unloading and bill detention each time', correct: false, why: 'Detention pays some of the wait, but the hours are still lost to the driver.' },
      { text: 'Switch the lane to power-only so the trailer isn\'t yours', correct: false, why: 'Power-only changes who owns the trailer, not how long the unload takes.' },
      { text: 'Ask the receiver to unload faster', correct: false, why: 'Unlikely to change much; a drop arrangement removes the wait for your driver.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A run has 7 hours of driving with a 3-hour live load and a 3-hour live unload. Switched to drop-and-hook at both ends (30 minutes each), how much of the 14-hour window does it use?', o: ['13 hours, since the driving is the same', '7 hours, because only driving time counts', '11 hours, the same as the driving limit', '8 hours, leaving about 6 for other work'], a: 3, e: 'Driving 7 hours plus 30 minutes at each end is 8 hours of the window, against 13 hours with live loading and unloading. Dock time counts against the window even though it isn\'t driving, which is exactly what drop-and-hook saves.' },
    { t: 'scenario', q: 'A loaded pool trailer has sat at a customer for 9 days and nobody knows why. What do you do?', o: ['Check its record and ask the customer about it', 'Leave it, since pool trailers are the customer\'s to manage', 'Send a driver to haul it back to the terminal today', 'Note it for the next monthly yard check'], a: 0, e: 'A loaded trailer sitting 9 days may be a forgotten load or a billing gap. Check the record and ask the customer before moving it. The trailer is still yours to track, hauling it back without asking may take freight the customer needs, and waiting a month lets it sit longer.' }
  ],
  takeaways: ['Dock time comes out of the 14-hour window; drop-and-hook gives it back.', 'On power-only the driver still inspects the trailer, including its annual inspection record.', 'Record both trailer numbers, the seal and the time at every swap.'],
  tips: ['Keep each customer\'s usual live-unload time; it shows where a pool would pay.', 'Ask drivers to send the dropped and hooked trailer numbers in one message.'],
  mistakes: ['Assuming power-only trailers are someone else\'s problem.', 'Hooking a preloaded trailer without matching the seal to the BOL.']
});

/* from 03zzz9z2-audit-ops-advanced.js */
restoreDepth('opsadvanced.m4.l2', {
  minutes: 22,
  body: [
    { h: 'Why the math matters' },
    `A solo driver can drive at most 11 hours a day, and only inside a 14-hour window, so a truck with one driver sits for at least 10 hours of every 24. A [[Team drivers|team]] keeps the truck moving while one driver rests, so a team can cover roughly twice the daily miles. A [[Relay|relay]] does the same with fresh drivers along the lane. Both only work if every driver's own limits fit the plan; a team is two sets of limits, never one 22-hour limit.`,
    { h: 'How the sleeper berth split works for a team' },
    `Each team driver needs 10 hours off duty, but sleeping 10 hours straight while the partner drives doesn't always fit. The [[Sleeper berth split|sleeper berth split]] lets a driver take the 10 hours in two parts: one of **at least 7 hours in the sleeper berth**, and one of **at least 2 hours** (off duty or in the sleeper), together at least 10 hours. When the two parts pair up, neither counts against the 14-hour window. That is how teams swap roughly every 5 to 8 hours and keep both drivers legal.`,
    { table: { head: ['Split', 'Valid?', 'Why'], rows: [
      ['7 h sleeper + 3 h off duty', 'Yes', 'A 7+ hour sleeper period and a 2+ hour period, 10 in total'],
      ['8 h sleeper + 2 h sleeper', 'Yes', 'Both parts may be in the sleeper berth'],
      ['6 h sleeper + 4 h off duty', 'No', 'No period of 7 hours in the sleeper berth'],
      ['7 h sleeper + 1.5 h off duty', 'No', 'The shorter part is under 2 hours and the total is under 10']
    ] } },
    { h: 'A relay on paper' },
    `Driver A leaves at 04:00 and meets driver B at a staffed company yard at 13:30. They check the seal together, swap trailers, and A drives B's trailer home while B takes the load on. Each driver stays inside their own 11 and 14 hours, and both sleep at home.`,
    { ig: 'gantt', icon: 'route', title: 'A relay: two drivers, one load, both home tonight', from: '04:00', to: '23:00', ticks: ['04:00', '08:00', '12:00', '16:00', '20:00', '23:00'], rows: [
      { l: 'Driver A drives', s: '04:00', e: '13:30', tone: 'info', note: '9 h with a break at 09:00' },
      { l: 'Seal check, swap', s: '13:30', e: '14:00', tone: 'warning', note: 'Both drivers' },
      { l: 'A drives home', s: '14:00', e: '16:00', tone: 'info', note: '2 h: 11 in total' },
      { l: 'Driver B drives', s: '14:00', e: '23:00', tone: 'success', note: '8.5 h with a break' }
    ], note: 'Driver A\'s window runs 04:00 to 18:00; B comes on duty at 13:00, so B\'s ends at 03:00.' },
    { h: 'Planning a team load: two ways' },
    { tabs: [
      { label: 'One big clock', body: [
        { dialog: [['Broker', 'Can a team do 2,000 miles in 36 hours?'], ['You', 'Sure, two drivers means 22 hours of driving a day.']] },
        { ul: ['2,000 miles at 50 mph is 40 hours of driving: more than the 36 hours on the clock.', 'Treats the team as one driver with a bigger limit.'] }
      ] },
      { label: 'Each driver\'s hours', body: [
        { dialog: [['Broker', 'Can a team do 2,000 miles in 36 hours?'], ['You', 'At our 50 mph average that\'s 40 hours of driving, so no. Each driver also needs their 10 hours off. Realistically it\'s about 44 to 48 hours.'], ['Broker', 'Then 48 hours it is.']] },
        { ul: ['Runs the numbers before saying yes.', 'Plans from each driver\'s own limits and rest.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: "the co-driver is resting, so they\'re off duty"', text: 'Riding in the passenger seat while the truck moves is on-duty time, with one exception: up to 3 hours right before or after a sleeper berth period of at least 7 hours may be logged off duty (49 CFR 395.2). Resting in the passenger seat isn\'t sleeper berth time. Compliance decides exactly how your fleet logs team time.' } }
  ],
  practiceTitle: 'Plan teams and relays',
  practice: [
    { h: '1. Valid split or not?' },
    { exercise: { type: 'classify', prompt: 'Is each 10-hour split valid under 49 CFR 395.1(g)?', categories: ['Valid split', 'No 7-hour sleeper period', 'Too short in total'], items: [
      { text: '7 h in the sleeper, then 3 h off duty', answer: 'Valid split', why: 'One sleeper period of 7+ hours and one of 2+ hours, 10 hours together.' },
      { text: '8 h in the sleeper, then 2 h in the sleeper', answer: 'Valid split', why: 'Both parts can be in the sleeper berth; 8 + 2 meets every condition.' },
      { text: '7.5 h in the sleeper, then 2.5 h off duty', answer: 'Valid split', why: 'Any split with 7+ in the sleeper and 2+ elsewhere, totalling 10, works.' },
      { text: '6 h in the sleeper, then 4 h off duty', answer: 'No 7-hour sleeper period', why: 'The total is 10, but neither part is 7 hours in the sleeper berth.' },
      { text: '5 h in the sleeper, twice', answer: 'No 7-hour sleeper period', why: 'Two 5-hour periods never include the required 7-hour sleeper period.' },
      { text: '8 h in the sleeper, then 1 h off duty', answer: 'Too short in total', why: 'Only 9 hours, and the shorter part is under the 2-hour minimum.' }
    ] } },
    { h: '2. Can a team do it?' },
    { exercise: { type: 'extract', sourceLabel: 'Expedited request', source: '1,050-mile load. Lane average 50 mph. Each team driver will drive about 10 hours in the next 24.', fields: [
      { label: 'Driving hours the load needs', accept: ['21'] },
      { label: 'Miles the team covers with 20 hours of driving', accept: ['1000', '1,000'] },
      { label: 'Could a solo driver do it within one 14-hour window? (yes/no)', accept: ['no', 'n'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '1,050 ÷ 50 = 21 hours of driving. 20 hours × 50 mph = 1,000 miles, so the team needs a little over a day. A solo driver can drive at most 11 hours in one window, about 550 miles.' }] },
    { h: '3. Choose the swap point' },
    { exercise: { type: 'choose', prompt: 'You are setting up a relay on a 1,100-mile lane. Where should drivers swap trailers?', options: [
      { text: 'A staffed company yard 8 miles off the route near the halfway point', correct: true, why: 'Secure, lit and staffed, so the seal check and swap happen safely and on record.' },
      { text: 'The interstate shoulder at the exact halfway mile marker', correct: false, why: 'A shoulder is for emergencies only and is dangerous for a trailer swap.' },
      { text: 'An unlit lot behind a closed store at the halfway point', correct: false, why: 'Unsecured and unwatched: a cargo theft risk while trailers sit unhooked.' },
      { text: 'Wherever both drivers are when one runs low on hours', correct: false, why: 'Without a planned point the swap is late, unsecured and hard to record.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'In a relay, driver B comes on duty at 12:00, but the inbound trailer arrives 5 hours late, at 17:00. B planned 10 hours of driving. What changes?', o: ['Nothing, as B has used no driving time yet', 'B gets a fresh 14-hour window from 17:00', 'B\'s window ends 02:00: about 8.5 h of driving', 'B can drive 11 hours, then take the break'], a: 2, e: 'B\'s 14-hour window started at 12:00, so it ends at 02:00 whatever time the trailer arrives. From 17:00 that leaves 9 hours, minus a 30-minute break, so about 8.5 hours of driving, not the 10 planned. Re-plan the delivery or the next swap now.' },
    { t: 'scenario', q: 'A broker asks whether a team can run 2,000 miles in 36 hours. Your lane average is 50 mph. What do you answer?', o: ['Yes: two drivers have 44 hours of driving in 36', 'No: it needs about 40 hours of driving alone', 'Yes, as long as each driver splits 7/3', 'No: a team is limited to 11 hours a day in total'], a: 1, e: '2,000 miles at 50 mph is 40 hours of driving, more than the 36 hours available, before anyone rests. Each driver has their own 11-hour limit, so a team isn\'t capped at 11 in total, but the clock still runs out. A sleeper split doesn\'t create extra driving time.' }
  ],
  takeaways: ['A team is two drivers with two sets of limits, not one 22-hour limit.', 'A valid split has 7+ hours in the sleeper berth plus 2+ hours, totalling 10.', 'A late inbound trailer eats the next relay driver\'s window.'],
  tips: ['Convert every expedited request into driving hours before you answer.', 'Pick relay points that are staffed, lit and on your own property where you can.'],
  mistakes: ['Promising team transit times without dividing miles by a real average speed.', 'Forgetting that a relay driver\'s window starts when they come on duty, not when the trailer arrives.']
});

/* from 03zzz9z2-audit-ops-advanced.js */
restoreDepth('opsadvanced.m4.l3', {
  minutes: 23,
  body: [
    { h: 'Why hazmat mistakes are different' },
    `Most dispatch mistakes cost money. A hazmat mistake can also hurt the public: a leaking drum in a tunnel, a fire with no papers telling firefighters what is burning, an untrained driver at a crash. The rules (49 CFR Parts 171 to 180 and 397) exist so that anyone who meets the truck can see what it carries and how to respond. Hazmat violations also count in their own category of the carrier's safety scores.`,
    { h: 'Reading the shipping paper' },
    `The shipper describes each hazardous material on the shipping paper in a set order. Dispatch doesn't have to classify anything, but should be able to read it.`,
    { msg: { kind: 'note', title: 'Shipping paper line (example)', text: 'UN1263, Paint, 3, PG II · 12 drums · 2,400 lb · Emergency contact (24 h): 800-555-0144' } },
    { accordion: [
      { title: 'UN1263', text: 'The **identification number**: four digits that tell responders exactly which material it is. The same number appears on the emergency response guide.' },
      { title: 'Paint', text: 'The **proper shipping name**, the official name of the material in the hazmat table.' },
      { title: '3', text: 'The **hazard class**: 3 is flammable liquid. Class 8 is corrosive, class 2 gases, and so on. The class decides the placard.' },
      { title: 'PG II', text: 'The **packing group**: I is great danger, II medium, III minor. It shows how dangerous this material is within its class.' },
      { title: 'Emergency contact (24 h)', text: 'A number that must be answered around the clock while the material is in transport (49 CFR 172.604). Papers without one aren\'t ready to ship.' }
    ] },
    { h: 'When placards are needed' },
    { table: { head: ['Material', 'Placard when', 'Examples'], rows: [
      ['Table 1 materials', 'Any amount', 'Explosives 1.1 to 1.3, poison gas (2.3), dangerous when wet (4.3), poison inhalation hazard'],
      ['Table 2 materials', '1,001 lb or more in total on the vehicle', 'Flammable liquids (3), corrosives (8), flammable gases (2.1), oxidizers (5.1)'],
      ['Any hazmat in bulk packaging', 'Any amount', 'A tank, or a bulk bin over 450 liters']
    ] } },
    `The 1,001 lb threshold counts **all Table 2 materials together** (49 CFR 172.504). 700 lb of paint plus 400 lb of a corrosive is 1,100 lb, so placards are required even though neither material alone reaches the threshold. A load under the threshold is still hazmat: it still needs shipping papers and emergency response information.`,
    { h: 'Vetting the load: two ways' },
    { tabs: [
      { label: 'Taking it on trust', body: [
        { dialog: [['Broker', '1,200 lb of paint and some cleaner in drums, Tuesday.'], ['You', 'Sounds small, we\'ll send whoever\'s free.']] },
        { ul: ['Never asks for the hazard classes or the total weight.', 'Sends a driver who may have no endorsement or training.', 'Nobody checks the route for tunnel restrictions.'] }
      ] },
      { label: 'Asking the right questions', body: [
        { dialog: [['Broker', '1,200 lb of paint and some cleaner in drums, Tuesday.'], ['You', 'Can you send the shipping paper description? I need the UN numbers, classes and weights.'], ['Broker', 'UN1263 paint, class 3, 800 lb. UN1760 corrosive liquid, class 8, 400 lb.'], ['You', 'That\'s 1,200 lb of Table 2 material, so it needs placards. I\'ll put an endorsed driver on it and check the route. Please confirm the shipper is supplying placards.']] },
        { ul: ['Gets the facts from the shipping paper, not a guess.', 'Adds the Table 2 weights to decide on placards.', 'Matches driver, route and placards before booking.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Who does what if something goes wrong', text: 'Serious incidents need a phone report to the federal authorities as soon as practical, and many incidents need a written report within 30 days (49 CFR 171.15 and 171.16). Safety and compliance own those reports. Dispatch\'s job is the driver\'s safety, 911, and getting safety on the phone straight away.' } },
    `**Driver check.** The hazmat endorsement needs a TSA security threat assessment and expires with it, and the carrier must give hazmat training at least every three years (49 CFR 172.704). Keep a list of endorsed drivers with their expiry dates.`
  ],
  practiceTitle: 'Read the papers, plan the load',
  practice: [
    { h: '1. Read the shipping paper' },
    { exercise: { type: 'extract', sourceLabel: 'Shipping paper', source: 'UN1993, Flammable liquid, n.o.s. (contains xylene), 3, PG III · 8 drums · 3,520 lb · Emergency contact (24 h): 800-555-0182', fields: [
      { label: 'Identification number', accept: ['UN1993', '1993'] },
      { label: 'Hazard class', accept: ['3'] },
      { label: 'Packing group', accept: ['III', '3', 'PG III'] },
      { label: 'Placards needed? (yes/no)', accept: ['yes', 'y'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Class 3 is a Table 2 material, and 3,520 lb is well over 1,001 lb, so placards are required, along with an endorsed driver. PG III means the least dangerous packing group for this class, but it is still hazmat.' }] },
    { h: '2. Add up the load' },
    { exercise: { type: 'choose', prompt: 'One van carries 800 lb of a class 8 corrosive in drums and 300 lb of class 3 paint in cans. Does it need placards?', options: [
      { text: 'Yes: Table 2 materials add up to 1,100 lb, over 1,000', correct: true, why: 'The 1,001 lb threshold counts all Table 2 materials on the vehicle together.' },
      { text: 'No: each class is under 1,001 lb on its own', correct: false, why: 'The threshold is for the total of Table 2 materials, not each class separately.' },
      { text: 'Only for the corrosive, the larger amount', correct: false, why: 'Once the total passes the threshold, both materials are placarded.' },
      { text: 'No: drums and cans are not bulk packaging', correct: false, why: 'The bulk rule is a separate trigger; non-bulk loads still follow the weight threshold.' }
    ] } },
    { h: '3. Who owns each step?' },
    { exercise: { type: 'classify', prompt: 'Who is responsible for each part of a hazmat load?', categories: ['Shipper', 'Dispatch', 'Safety or compliance'], items: [
      { text: 'Classifying the material and writing the shipping paper', answer: 'Shipper', why: 'The shipper knows the product and must classify and describe it.' },
      { text: 'Supplying the placards for the load', answer: 'Shipper', why: 'The shipper provides the required placards when it offers the load (unless the truck already has them).' },
      { text: 'Assigning a driver with a current hazmat endorsement', answer: 'Dispatch', why: 'Dispatch matches the load to a qualified driver before booking.' },
      { text: 'Checking the route for tunnel and city restrictions', answer: 'Dispatch', why: 'Route planning before departure is dispatch work, not something to fix on the road.' },
      { text: 'Filing the incident report after a spill', answer: 'Safety or compliance', why: 'Incident reports have legal deadlines and content; safety or compliance owns them.' },
      { text: 'Deciding whether the carrier needs a hazmat safety permit', answer: 'Safety or compliance', why: 'Permits and insurance levels are compliance decisions for the carrier.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Which of these materials needs placards even if the truck carries only 50 lb of it?', o: ['Class 3 flammable liquid, such as paint', 'Class 8 corrosive, such as a battery acid', 'Division 2.3 poison gas', 'Class 9 miscellaneous, such as dry ice'], a: 2, e: 'Poison gas (2.3) is a Table 1 material, placarded in any amount. Flammable liquids and corrosives are Table 2, placarded from 1,001 lb in total, and class 9 isn\'t placarded on domestic highway loads.' }
  ],
  takeaways: ['Read the shipping paper: ID number, name, class, packing group, emergency number.', 'Table 2 materials need placards at 1,001 lb or more, counted together.', 'Table 1 materials and any bulk hazmat need placards in any amount.'],
  tips: ['Ask brokers for the shipping paper description before you book any hazmat load.', 'Track endorsement and hazmat training expiry dates for every driver.'],
  mistakes: ['Checking each hazard class against 1,001 lb on its own instead of adding them up.', 'Booking a hazmat load from the broker\'s description without seeing the papers.']
});

/* from 03zzz9z2-audit-ops-advanced.js */
restoreDepth('opsadvanced.m4.l4', {
  minutes: 22,
  body: [
    { h: 'Why a permit is a schedule, not a formality' },
    `An [[Oversize load|oversize or overweight]] permit is permission for one load, on one route, on certain days and at certain hours. It can take a day for a routine permit and weeks for a very large "superload" that needs a route survey. If the pickup slips past the permitted days, or the driver needs a different road, the permit usually has to be changed or bought again. That is why dispatch books these loads around the permit, not the other way round.`,
    { h: 'Weight is about axles, not only the total' },
    `On the Interstate the federal limits are **80,000 lb gross**, **20,000 lb on a single axle** and **34,000 lb on a tandem** (two axles close together), and the [[Bridge formula|bridge formula]] can lower the gross for short trucks (23 CFR 658.17). A truck under 80,000 lb gross can still be overweight on one axle group.`,
    { doc: { kind: 'Certified scale ticket', vendor: 'Certified scale', vendorSub: 'Sample ticket · fictional', no: 'Ticket 0051907', table: { head: ['Axle group', 'Weight', 'Limit'], rows: [
      { cells: ['Steer axle', '12,000 lb', '(tire and axle ratings)'] },
      { cells: ['Drive tandem', '35,000 lb', '34,000 lb'] },
      { cells: ['Trailer tandem', '32,500 lb', '34,000 lb'] }
    ] }, totals: [['Gross weight', '79,500 lb']] } },
    `The gross is legal, but the drive tandem is 1,000 lb over. For freight like this (pallets that can be moved), the fix is to slide the trailer tandems or shift the load and reweigh, **not** a permit. Permits for extra weight or size are generally issued only for **non-divisible** loads: ones that would lose their value, stop working, or take more than 8 work hours to take apart if split (23 CFR 658.5).`,
    { h: 'Height depends on the trailer too' },
    `A load's height on the road is the cargo's height **plus the deck height** of the trailer. A machine 9 ft 10 in tall (118 in) on a standard flatbed with a deck about 5 ft (60 in) high stands 178 in, nearly 15 ft. On a [[Step deck|step deck]] with a lower deck about 3 ft 6 in (42 in) high it stands 160 in, under 13 ft 6 in (162 in), the legal height in many states. The right trailer can remove the need for a height permit.`,
    { h: 'Booking an over-dimension load: two ways' },
    { tabs: [
      { label: 'Book first, ask later', body: [
        { dialog: [['Broker', 'Excavator, Friday 15:00 pickup, Ohio to Georgia.'], ['You', 'Sure, we have a flatbed free.'], ['Permits team (Friday 14:00)', 'It\'s 10 ft 4 in wide. Two of the states ban weekend moves. It can\'t leave until Monday morning.']] },
        { ul: ['No dimensions asked, so the permit problem appears a day late.', 'The truck sits loaded all weekend.'] }
      ] },
      { label: 'Dimensions first', body: [
        { dialog: [['Broker', 'Excavator, Friday 15:00 pickup, Ohio to Georgia.'], ['You', 'What are the length, width, height and weight, and do you have a spec sheet?'], ['Broker', '10 ft 4 in wide, 10 ft 2 in tall, 47,000 lb.'], ['You', 'That\'s over-width, and on our flatbed it would be over-height too, so I\'d put it on a step deck. With weekend travel bans on the route, the realistic pickup is Monday 07:00. Shall I get permits started for that?']] },
        { ul: ['Gets exact dimensions before saying yes.', 'Picks a trailer that solves the height problem.', 'Books the pickup around the permitted travel days.'] }
      ] }
    ] }
  ],
  practiceTitle: 'Size, weight and permits',
  practice: [
    { h: '1. Work out the height' },
    { exercise: { type: 'extract', sourceLabel: 'Machine and trailers', source: 'Machine height 118 in. Flatbed deck height 60 in. Step deck lower deck height 42 in. Legal height on the route: 13 ft 6 in (162 in).', fields: [
      { label: 'Total height on the flatbed (in)', accept: ['178'] },
      { label: 'Total height on the step deck (in)', accept: ['160'] },
      { label: 'Which trailer keeps it legal? (flatbed/step deck)', accept: ['step deck', 'stepdeck', 'step-deck'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Flatbed: 118 + 60 = 178 in (14 ft 10 in), over 162. Step deck: 118 + 42 = 160 in (13 ft 4 in), under 162, so no height permit on this route.' }] },
    { h: '2. Read the scale ticket' },
    { exercise: { type: 'choose', prompt: 'A palletized load weighs: steer 11,800 lb, drive tandem 35,600 lb, trailer tandem 31,900 lb, gross 79,300 lb. What do you do?', options: [
      { text: 'Slide the trailer tandems or shift pallets to move weight off the drives, then reweigh', correct: true, why: 'The gross is legal; only the drives are 1,600 lb over, and pallets can be moved.' },
      { text: 'Apply for an overweight permit for the drive axles', correct: false, why: 'Permits are for loads that can\'t be divided; pallets can be moved or removed.' },
      { text: 'Run it, since the gross is under 80,000 lb', correct: false, why: 'Axle limits apply as well as the gross; 35,600 lb on a tandem is over 34,000.' },
      { text: 'Have the driver burn fuel before the first scale', correct: false, why: 'Fuel sits mostly on the drives, but it would take hours of driving overweight to burn off.' }
    ] } },
    { h: '3. Book it in the right order' },
    { exercise: { type: 'order', prompt: 'Put the steps for booking an over-dimension load in order.', items: ['Get exact length, width, height and weight, and the trailer\'s deck height', 'Send them to the permits team or permit service', 'Set the pickup around the permitted travel days and hours', 'Book any escorts the permits require', 'Give the driver the permits and route before departure'] } }
  ],
  checks: [
    { t: 'scenario', q: 'A shipper wants to load 88,000 lb of bagged cement on one truck and asks you to get an overweight permit. What do you say?', o: ['Fine, once each state on the route has issued one', 'Fine, as long as it runs in daylight with escorts', 'A permit is only for loads that can\'t be split', 'Fine, since 88,000 lb is under superload weight'], a: 2, e: 'Bagged cement can be split across two trucks, so it isn\'t a non-divisible load and won\'t get an overweight permit. Daylight, escorts and superload levels are conditions on permits for loads that do qualify.' },
    { t: 'scenario', q: 'A scale ticket reads: steer 12,000, drives 35,000, trailer 32,500, gross 79,500 lb. Is the truck legal on the Interstate?', o: ['Yes: the gross is under 80,000 lb', 'No: the drive tandem is 1,000 lb over 34,000', 'No: the steer axle is over 10,000 lb', 'Yes: axle limits apply only with a permit'], a: 1, e: 'Federal limits cover axle groups as well as the gross: 34,000 lb on a tandem. The drives are 1,000 lb over even though the gross is legal. There is no 10,000 lb steer limit in the federal rules, and axle limits apply to every truck.' }
  ],
  takeaways: ['Legal gross isn\'t enough: single axles 20,000 lb, tandems 34,000 lb.', 'Permits are for non-divisible loads; divisible freight is reloaded or split instead.', 'Height on the road is cargo plus deck height: the right trailer can avoid a permit.'],
  tips: ['Ask for a spec sheet with dimensions and weight for any machine.', 'Know the deck heights of your flatbeds, step decks and lowboys.'],
  mistakes: ['Asking for a permit to cover an overloaded but divisible load.', 'Quoting an over-dimension load before the permits team has seen the dimensions.']
});

/* from 03zzz9z2-audit-ops-advanced.js */
restoreDepth('opsadvanced.m5.l1', {
  minutes: 22,
  body: [
    { h: 'Why the border is a deadline, not a place' },
    `At the border, customs officers decide in minutes whether a truck goes on. They can only do that if the electronic paperwork arrived **before** the truck did. Anything missing at that moment means the truck waits in a lot, burning the driver's 14-hour window while the dock appointment on the other side passes. Most of a cross-border load's risk is decided at the desk, hours before the truck reaches the bridge.`,
    { h: 'Two filings, two different people' },
    { table: { head: ['Filing', 'Who sends it', 'What it tells customs', 'When'], rows: [
      ['Electronic manifest (eManifest in Canada, ACE manifest in the U.S.)', 'The carrier, or a service it hires', 'Which truck, trailer, driver and shipment are coming', 'Before arrival: at least 1 hour for highway carriers entering Canada; 1 hour entering the U.S. (30 minutes for FAST trucks)'],
      ['Import entry (release request)', 'The importer\'s [[Customs broker|customs broker]]', 'What the goods are, their value and duty', 'Before arrival, so customs can match it to the manifest']
    ] } },
    `The two are linked by a shipment number, often printed as a barcode label (PARS for Canada, PAPS for the U.S.) that the driver carries with the papers. The customs broker needs that number and the **commercial invoice** (the seller's invoice showing goods, quantities and value) to file the entry.`,
    { callout: { kind: 'warning', title: 'Customs broker is not freight broker', text: 'A freight broker arranges trucks for a load. A customs broker is a licensed specialist who files the importer\'s customs entry. When someone says "the broker", ask which one.' } },
    { h: 'Checking the load before it leaves: two ways' },
    { tabs: [
      { label: 'Hoping it\'s done', body: [
        { dialog: [['Driver', 'Loaded at the shipper. Heading to the bridge, about 3 hours.'], ['You', 'Great, have a safe trip.'], ['Driver (3 hours later)', 'Customs says there\'s no entry on file. They sent me to the lot.']] },
        { ul: ['Nobody confirmed the customs broker had the invoice.', 'The manifest and entry weren\'t matched before departure.'] }
      ] },
      { label: 'Confirming before departure', body: [
        { dialog: [['Driver', 'Loaded at the shipper. Here\'s the commercial invoice and PARS label.'], ['You', 'Thanks. Hold a few minutes while I confirm the customs broker has the invoice and our manifest is in.'], ['Customs broker', 'Got the invoice, entry filed against that PARS number.'], ['You', 'You\'re good to roll. Manifest is filed for a 15:30 arrival. Call me if the wait at the bridge passes an hour.']] },
        { ul: ['Driver doesn\'t leave until both filings are confirmed.', 'Dispatch knows the expected arrival time the filings were made for.'] }
      ] }
    ] },
    { h: 'Cabotage: who may haul domestic loads' },
    `A foreign driver or truck can deliver a load into the other country and pick up a load going back, but generally can't carry freight between two points inside the other country. That point-to-point domestic move is called [[Cabotage|cabotage]], and the limits apply both ways between the U.S. and Canada. If a plan has a Canadian driver hauling between two U.S. cities, stop and check with compliance first.`
  ],
  practiceTitle: 'Get it filed, get it across',
  practice: [
    { h: '1. Work out the manifest deadline' },
    { exercise: { type: 'extract', sourceLabel: 'Two trucks entering the U.S.', source: 'Truck 1: not a FAST carrier, expected at the port of entry 14:20. Truck 2: FAST carrier and driver, expected at the port 09:45. Highway manifest must arrive at least 1 hour before arrival, or 30 minutes for FAST shipments.', fields: [
      { label: 'Truck 1: manifest filed by', accept: ['13:20', '1320', '1:20 pm', '1:20'] },
      { label: 'Truck 2: manifest filed by', accept: ['09:15', '9:15', '0915', '9:15 am'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Truck 1: 14:20 minus 1 hour = 13:20. Truck 2 uses the FAST rule: 09:45 minus 30 minutes = 09:15. These are the latest times; most carriers file well before.' }] },
    { h: '2. Before the truck rolls' },
    { exercise: { type: 'order', prompt: 'Put the steps for a northbound load into Canada in order.', items: ['Confirm the importer\'s customs broker when the load is booked', 'Get the commercial invoice sent to the customs broker', 'File the carrier\'s eManifest for the expected arrival time', 'Confirm the customs broker has filed the entry', 'Release the driver to the border with the papers and shipment barcode'] } },
    { h: '3. A late invoice' },
    { exercise: { type: 'choose', prompt: 'The truck is loaded, but the shipper says the commercial invoice "will follow tomorrow". The border is 2 hours away. What do you do?', options: [
      { text: 'Hold the truck and tell the customer the entry can\'t be filed without it', correct: true, why: 'Without the invoice the customs broker can\'t file, so the truck would only wait at the border instead.' },
      { text: 'Send the truck; the driver can explain at the booth', correct: false, why: 'Officers release against filings, not explanations; the truck would be sent to wait in the lot.' },
      { text: 'Have the driver write up a list of goods and values', correct: false, why: 'Values and descriptions come from the importer\'s documents, never from the driver.' },
      { text: 'Send the truck and file the manifest without an entry', correct: false, why: 'The manifest alone doesn\'t release goods; customs also needs the entry.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A broker on the phone says "the broker will handle customs". You are booking the truck through a freight broker. What do you ask?', o: ['Nothing; the freight broker files the customs entry', 'Who the importer\'s customs broker is and how to reach them', 'Whether the driver can pay the duty at the border booth', 'Which customs value the freight broker will declare'], a: 1, e: 'Freight brokers arrange trucks; licensed customs brokers file entries for the importer. You need the customs broker\'s name and contact to send papers and confirm the entry. Drivers don\'t settle duty at the booth, and the freight broker doesn\'t declare customs values.' },
    { t: 'scenario', q: 'A Canadian-based driver delivers in Chicago. A shipper offers a load from Chicago to Detroit. What do you do?', o: ['Take it, since the driver is already in the U.S.', 'Take it if the load stays under 500 miles', 'Ask compliance; it may be cabotage and not allowed', 'Take it if a U.S. freight broker books it'], a: 2, e: 'Chicago to Detroit is a domestic U.S. move, and a foreign driver carrying it is cabotage, generally not allowed. Being in the country already, a short distance or who books it doesn\'t change that. Compliance checks before any such plan.' }
  ],
  takeaways: ['Two filings: the carrier\'s manifest and the customs broker\'s entry, both before arrival.', 'No commercial invoice, no entry: confirm it reached the customs broker before the truck leaves.', 'Foreign drivers generally can\'t haul domestic point-to-point loads (cabotage).'],
  tips: ['Record the expected border arrival time the manifest was filed for.', 'Keep each customer\'s customs broker contact in the customer record.'],
  mistakes: ['Confusing the freight broker with the customs broker.', 'Letting a truck leave before the entry is confirmed.']
});

/* from 03zzz9z2-audit-ops-advanced.js */
restoreDepth('opsadvanced.m5.l2', {
  minutes: 22,
  body: [
    { h: 'Why recoveries go wrong' },
    `A recovery is a load in trouble with the clock still running. The pressure is to pick the first option that answers the phone. The costly mistakes come from skipping two checks: whether the plan actually beats the appointment once **everyone's hours** are counted, and whether the freight's [[Chain of custody|chain of custody]] (the record of who had it, when, and sealed with what) survives each handover.`,
    { h: 'Comparing options with real times' },
    `Work out a delivery time for each option, not a feeling. A short repair can lose to a [[Repower|repower]] if the original driver's 14-hour window runs out after the repair; a repower can lose if the relief driver is three hours away.`,
    { ig: 'gantt', icon: 'clock', title: 'Breakdown at 10:00, 200 miles from the receiver', from: '10:00', to: '20:00', ticks: ['10:00', '12:00', '14:00', '16:00', '18:00', '20:00'], rows: [
      { l: 'Repair: shop work', s: '10:00', e: '15:30', tone: 'warning', note: 'Parts arrive 14:00' },
      { l: 'Repair: original driver, out of hours at 17:00', s: '15:30', e: '17:00', tone: 'critical' },
      { l: 'Repower: relief drive in', s: '10:30', e: '12:30', tone: 'neutral', note: 'Relief is 100 mi away' },
      { l: 'Repower: handover', s: '12:30', e: '13:00', tone: 'info', note: 'Seal check, photos' },
      { l: 'Repower: to receiver', s: '13:00', e: '17:00', tone: 'success', note: 'ETA 17:00' }
    ], note: 'The repair looks quicker until the first driver\'s 14-hour window ends at 17:00, with only 1.5 hours of the 4-hour drive done.' },
    { h: 'Handovers: two ways' },
    { tabs: [
      { label: 'Quick swap', body: [
        { dialog: [['Relief driver', 'I\'m hooked to the trailer. Heading out.'], ['You', 'Thanks, go.']] },
        { ul: ['No seal number checked, so nobody can show the trailer was still sealed.', 'If the receiver finds a shortage, both carriers point at each other.'] }
      ] },
      { label: 'Recorded handover', body: [
        { dialog: [['Relief driver', 'I\'m at the trailer.'], ['You', 'Before you hook: photo the seal and read me the number.'], ['Relief driver', 'Seal 4471052, intact.'], ['You', 'Matches the BOL. Note the time and place on your log and send the photo. Then you\'re good to go.']] },
        { ul: ['Seal matches the paperwork at the handover.', 'Time, place, people and photo are in the load record.'] }
      ] }
    ] },
    { callout: { kind: 'warning', title: 'Before any transfer of freight', text: 'Moving freight to another trailer breaks the original seal. Get the customer\'s or broker\'s approval in writing first, and for high-value loads ask security too. Then record the old seal, piece count, photos and the new seal before the doors close.' } }
  ],
  practiceTitle: 'Plan the recovery',
  practice: [
    { h: '1. Compare the options' },
    { exercise: { type: 'extract', sourceLabel: 'Breakdown notes', source: 'Truck broke down 10:00, 200 miles (about 4 h) from the receiver; trailer fine. Repair: shop finishes 15:30; driver\'s 14-hour window ends 17:00. Repower: relief driver reaches the truck 12:30, handover 30 minutes, then 4 h to the receiver. Receiver open until 18:00.', fields: [
      { label: 'Repower ETA at the receiver', accept: ['17:00', '1700', '5:00 pm', '5 pm', '5pm'] },
      { label: 'Can the original driver deliver today after the repair? (yes/no)', accept: ['no', 'n'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Repower: 12:30 + 0:30 handover + 4:00 driving = 17:00, inside the 18:00 close. Repair: ready 15:30, but the window ends 17:00, leaving only 1.5 h for a 4 h drive, so no delivery today.' }] },
    { h: '2. Pick the option' },
    { exercise: { type: 'classify', prompt: 'Which recovery fits each situation?', categories: ['Wait for repair', 'Repower', 'Transfer freight', 'Return to shipper'], items: [
      { text: 'Flat tractor tire, service truck 40 minutes out, delivery is tomorrow', answer: 'Wait for repair', why: 'A short fix with plenty of time; no handover needed.' },
      { text: 'Driver injured, tractor and trailer fine', answer: 'Repower', why: 'The trailer can go on; it needs a new driver, and the driver needs care first.' },
      { text: 'Tractor engine failure, trailer and freight fine', answer: 'Repower', why: 'A new tractor takes the same sealed trailer, keeping the seal intact.' },
      { text: 'Trailer roof torn in a storm, freight still dry', answer: 'Transfer freight', why: 'The trailer can\'t protect the freight; it moves to a sound trailer with approval and records.' },
      { text: 'Receiver refuses the whole load as damaged; shipper wants it back', answer: 'Return to shipper', why: 'The customer\'s instructions decide; the claim follows.' }
    ] } },
    { h: '3. What goes in the handover record?' },
    { exercise: { type: 'multi', prompt: 'A transfer between trailers. Which must you record?', options: [
      { text: 'The old seal number and its condition', correct: true, why: 'Shows the freight was sealed up to the transfer.' },
      { text: 'The new seal number', correct: true, why: 'The receiver will check it against your record.' },
      { text: 'Piece count and photos before and after', correct: true, why: 'Proves how much freight moved and in what condition.' },
      { text: 'Time, place and who was present', correct: true, why: 'Makes the handover traceable if anything is questioned.' },
      { text: 'The broker\'s rate for the load', correct: false, why: 'Billing data, not custody; it proves nothing about the freight.' },
      { text: 'The relief driver\'s home address', correct: false, why: 'Private and not needed; their name and company identify them.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A trailer of laptops needs its freight moved to another trailer after a yard accident. The new trailer is ready. What comes first?', o: ['Start the transfer to save time, then report it', 'Get security\'s and the customer\'s approval', 'Transfer it, as long as the drivers take photos', 'Leave the old seal on the new trailer\'s doors'], a: 1, e: 'High-value freight transfers need security and customer approval before anyone opens the doors. Photos are part of the record, not a substitute for approval, reporting afterwards is too late, and a seal can\'t be moved from one trailer to another: the new trailer gets a new seal.' },
    { t: 'scenario', q: 'A relief driver arrives for a repower. The seal number on the trailer doesn\'t match the BOL. What do you do?', o: ['Have the driver leave, and sort it out at delivery', 'Write the new number on the BOL and continue', 'Stop and photograph it; call the customer and safety', 'Cut the seal and count the freight right away'], a: 2, e: 'A mismatched seal may mean the trailer was opened. Stop, document it, and get instructions from the customer and safety before anyone moves or opens it. Leaving, changing the BOL or cutting the seal on your own destroys the evidence.' }
  ],
  takeaways: ['Compare recovery options by a real ETA that counts everyone\'s hours.', 'Check the seal at every handover; record time, place, people and photos.', 'Freight transfers need written approval first, and security for high-value loads.'],
  tips: ['Keep a recovery checklist with the seal and photo steps on it.', 'Ask the relief driver for their hours before you promise an ETA.'],
  mistakes: ['Choosing a repair without checking the driver\'s window afterwards.', 'Letting a relief driver hook up without checking the seal.']
});

/* from 03zzz9z2-audit-ops-advanced.js */
restoreDepth('opsadvanced.m5.l3', {
  minutes: 21,
  body: [
    { h: 'Why one wrong field costs so much' },
    `Nobody re-types a load from scratch at each stage. Dispatch copies what order entry wrote, the driver works from the dispatch, and billing builds the invoice from all of it. So a mistake made in ten seconds at booking can cost hours weeks later: an invoice the customer rejects, a payment held back, detention that can't be proved. Getting it right once, at the start, is the cheapest fix there is.`,
    { h: 'The reference numbers that tie a load together' },
    { table: { head: ['Number', 'Who issues it', 'Why it matters'], rows: [
      ['Load or order number', 'The broker or customer (on the rate con)', 'The broker pays against it; an invoice without it is often rejected'],
      ['PO (purchase order) number', 'The buyer of the goods', 'The receiver uses it to find the delivery and check the dock appointment'],
      ['Pickup number', 'The shipper', 'The shipper won\'t release the freight without it'],
      ['BOL number', 'The shipper, on the bill of lading', 'Links the freight, the seal and the signed POD']
    ] } },
    `Enter every number exactly as written, in its own field. A PO typed into the pickup number box looks fine until the dock can't find the appointment.`,
    { h: 'An error caught late: two ways' },
    { tabs: [
      { label: 'Fixed on the invoice', body: [
        { dialog: [['Billing', 'The broker rejected the invoice. Their rate con says $1,680; we billed $1,860.'], ['You', 'Just change the invoice and resend it.']] },
        { ul: ['The load record still says $1,860, so revenue reports are wrong.', 'Nobody tells the person who typed it, so it happens again.'] }
      ] },
      { label: 'Fixed at the source', body: [
        { dialog: [['Billing', 'The broker rejected the invoice. Their rate con says $1,680; we billed $1,860.'], ['You', 'The rate con attached to the load agrees with them. I\'ll correct the load record so the invoice rebuilds from it.'], ['You (to the booker)', 'Heads up: load NFB-830114 was entered at $1,860, the rate con says $1,680. Looks like swapped digits. Can you double-check rates against the attached rate con at entry?']] },
        { ul: ['The record, the invoice and the reports now agree.', 'The person who made the entry learns from it.'] }
      ] }
    ] },
    { callout: { kind: 'tip', title: 'Times are evidence', text: 'Arrival and departure times prove detention and show who caused a delay. Use the most reliable source you have: the ELD or GPS arrival record, or the in and out times on the gate or dock paperwork. Record them when they happen, and note it if the driver\'s report differs.' } }
  ],
  practiceTitle: 'Enter it right, bill it right',
  practice: [
    { h: '1. Read the rate con' },
    { exercise: { type: 'extract', sourceLabel: 'Rate confirmation (excerpt)', source: 'Northfield Brokerage (northfield.example) · Load # NFB-830114 · Shipper: Cedar Paper Co., pickup # 4471-22 · Consignee: Lakeview Foods DC, PO 55182, appt 08:00 · Linehaul $1,680 all-in · Detention $50/h after 2 h free, with in/out times on the BOL', fields: [
      { label: 'Broker load number', accept: ['NFB-830114', 'NFB830114', '830114'] },
      { label: 'PO number', accept: ['55182'] },
      { label: 'Pickup number', accept: ['4471-22', '447122'] },
      { label: 'Rate ($)', accept: ['1680', '1,680', '$1,680', '$1680'] }
    ] } },
    { h: '2. Which stage needs it?' },
    { exercise: { type: 'classify', prompt: 'At which stage must each piece of data be entered or checked?', categories: ['Order entry', 'Dispatch', 'Tracking', 'Delivery'], items: [
      { text: 'Rate and accessorials from the rate con', answer: 'Order entry', why: 'Everything later is built on the rate entered at booking.' },
      { text: 'Pickup and PO numbers', answer: 'Order entry', why: 'They come with the order and the driver needs them at both docks.' },
      { text: 'Driver, tractor and trailer numbers', answer: 'Dispatch', why: 'Assigned when the load is planned to a truck.' },
      { text: 'Arrival and departure times at each stop', answer: 'Tracking', why: 'Recorded as they happen; they prove detention.' },
      { text: 'Signed POD with any shortage or damage noted', answer: 'Delivery', why: 'The proof that closes the load and supports the invoice.' }
    ] } },
    { h: '3. A rejected POD' },
    { exercise: { type: 'choose', prompt: 'The broker rejects your invoice: the POD has no receiver signature, only the driver\'s. What do you do?', options: [
      { text: 'Ask the receiver for a signed copy or their delivery record', correct: true, why: 'The broker needs proof from the receiver; their signed copy or receiving record gives it.' },
      { text: 'Have the driver sign the receiver\'s name', correct: false, why: 'That is a false document and can end the customer relationship.' },
      { text: 'Send the GPS track instead of a POD', correct: false, why: 'GPS shows the truck was there, not that the receiver accepted the freight.' },
      { text: 'Resend the same POD with a note', correct: false, why: 'Nothing has changed, so it will be rejected again.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'The driver says they arrived at 14:30. The GPS arrival record shows 13:52. Detention starts 2 hours after the 14:00 appointment. What do you enter?', o: ['14:30, since the driver was there', '13:52, the GPS arrival record', 'The appointment time, 14:00', 'No time until the driver checks'], a: 1, e: 'Use the most reliable source, the GPS arrival record, and note the driver\'s different report. The appointment time isn\'t when the truck arrived, and leaving it blank loses the evidence. A later arrival time could also make a late arrival look on time.' },
    { t: 'scenario', q: 'Three invoices this month were rejected for missing PO numbers, all from loads booked by one person. What is the best fix?', o: ['Have billing add the PO numbers by hand', 'Ask the brokers to stop asking for POs', 'Show the booker; make PO a required field', 'Bill those customers only once a month'], a: 2, e: 'Fix it at the source: show the person who made the entries and make the field required so a load can\'t be saved without it. Fixing invoices by hand repeats the work, brokers won\'t drop the PO, and billing less often doesn\'t fix the data.' }
  ],
  takeaways: ['Load, PO, pickup and BOL numbers each have a job; enter each in its own field.', 'Fix errors in the load record and tell whoever entered them.', 'Times are evidence: use the most reliable source and record them as they happen.'],
  tips: ['Compare the TMS entry to the attached rate con before you dispatch.', 'Scan PODs for a receiver signature before you close the load.'],
  mistakes: ['Putting a reference number in the wrong field.', 'Fixing the invoice and leaving the record wrong.']
});

/* from 03zzz9z2-audit-ops-advanced.js */
restoreDepth('opsadvanced.m5.l4', {
  minutes: 21,
  body: [
    { h: 'Why the first call matters most' },
    `When a load will be late, the customer's own plans break too: a receiving crew waits, a store shelf stays empty. Customers can plan around bad news they get early. What they can't forgive is finding out at the dock. Your first message is usually the moment they decide whether to trust you next time.`,
    { h: 'A recovery message has four parts' },
    { table: { head: ['Part', 'Example'], rows: [
      ['What happened', 'Truck T-611 had a tire failure at 09:40 near mile 212.'],
      ['Impact', 'It will miss the 14:00 appointment.'],
      ['Plan and new time', 'Tire service arrives 10:30; new ETA 16:15. Can you take it at 16:30?'],
      ['Next update', 'I\'ll confirm when the truck is rolling, by 11:30.']
    ] } },
    `If you don't know the new time yet, say so and give the time of your next update. "I'll know by 11:00 and will call you then" is honest and useful; a guess that slips twice is worse than no number.`,
    { h: 'The same news, two ways' },
    { tabs: [
      { label: 'Blame and fog', body: [
        { msg: { kind: 'note', title: 'To: customer', text: 'Driver had some issues, running behind. Will be there ASAP.' } },
        { ul: ['No cause, no time, no plan.', '"Driver issues" blames a person and tells the customer nothing.', 'The customer has to chase you for the next update.'] }
      ] },
      { label: 'Facts and a plan', body: [
        { msg: { kind: 'note', title: 'To: customer', text: 'Load NFB-830114: our truck had a tire failure at 09:40, about 3 hours out. It will miss the 14:00 appointment. Tire service arrives 10:30 and the new ETA is 16:15. Can your dock take it at 16:30? I\'ll confirm when the truck is rolling, by 11:30.' } },
        { ul: ['All four parts, in plain words.', 'Takes ownership: "our truck".', 'Asks for what the plan needs: a new dock time.'] }
      ] }
    ] },
    { h: 'Asking why, with facts at each step' },
    `A [[Root cause|root cause]] is the earliest cause you can actually change. Ask "why?" and answer each time with a fact you can check, not a guess.`,
    { table: { head: ['Why?', 'Answer (with evidence)'], rows: [
      ['Why was the load late?', 'The driver arrived at 16:10 for a 14:00 appointment (GPS record).'],
      ['Why did they arrive at 16:10?', 'They had to take a 10-hour break on the way (ELD).'],
      ['Why a 10-hour break mid-trip?', 'They started the load with 4 hours of driving left (ELD).'],
      ['Why was the load given to a driver with 4 hours left?', 'The appointment was booked without checking the driver\'s hours (load notes).'],
      ['Why weren\'t hours checked?', 'Hours aren\'t a step in the booking checklist.']
    ] } },
    `The fix is a process change: add a "hours checked against ETA" step to booking. "Tell drivers to hurry" would have fixed nothing.`,
    { callout: { kind: 'info', title: 'Watch dwell time too', text: '[[Dwell time|Dwell time]], how long trucks sit at a stop, often shows the real cause of a failure: a dock that always holds trucks four hours breaks every plan that assumes two. Log it by location and raise it with the customer using the numbers.' } }
  ],
  practiceTitle: 'Respond, then find the cause',
  practice: [
    { h: '1. Follow the whys' },
    { exercise: { type: 'order', prompt: 'Put this chain of causes in order, from the failure to the root cause.', items: ['The reefer load was rejected at 41°F; it should have been 34°F', 'The trailer was loaded without being pre-cooled', 'The driver arrived at the shipper with the reefer unit off', 'The dispatch message never said to pre-cool', 'The dispatch template has no field for pre-cool instructions'] } },
    { h: '2. Symptom, root cause or fix?' },
    { exercise: { type: 'classify', prompt: 'Sort each statement.', categories: ['Symptom', 'Root cause', 'Fix'], items: [
      { text: 'Three Monday loads arrived late', answer: 'Symptom', why: 'This is what the customer saw, not why it happened.' },
      { text: 'Monday loads were planned with drivers low on weekly hours', answer: 'Root cause', why: 'A process cause you can change, found by asking why.' },
      { text: 'Check weekly hours left when planning Monday loads', answer: 'Fix', why: 'A process change aimed at the root cause.' },
      { text: 'A receiver turned a load away for no appointment', answer: 'Symptom', why: 'What happened at the dock; the cause is somewhere earlier.' },
      { text: 'Appointments were requested but never confirmed in writing', answer: 'Root cause', why: 'The gap in the process that let the load arrive unbooked.' },
      { text: 'Make "appointment confirmed" a required field before dispatch', answer: 'Fix', why: 'Stops the same gap from happening again.' }
    ] } },
    { h: '3. The first message' },
    { exercise: { type: 'choose', prompt: 'A load will be late and you don\'t yet know by how much. Which message do you send the customer now?', options: [
      { text: 'Late due to a breakdown; I\'ll have a new ETA by 11:00 and call you', correct: true, why: 'Facts now, and a set time for the next update.' },
      { text: 'Running a bit behind, should still be close to on time', correct: false, why: 'Vague and likely wrong; it sets up a second disappointment.' },
      { text: 'Nothing until you have a firm ETA to give them', correct: false, why: 'The customer loses planning time they could have used.' },
      { text: 'The driver had a breakdown, which isn\'t our fault', correct: false, why: 'Blaming doesn\'t help them plan, and "not our fault" isn\'t yours to judge yet.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A late load was traced to "the driver missed the turn". What should you do with that answer?', o: ['Record it as the cause and close the review', 'Ask why again, with the route and dispatch notes', 'Warn the driver and add an hour to future ETAs', 'Assign that lane to a different driver from now on'], a: 1, e: 'A missed turn is a symptom. Asking why again, with evidence, may show a cause you can fix, such as an address that sends trucks to the wrong gate. Closing it, adding buffer or moving the lane leaves the real cause in place.' },
    { t: 'scenario', q: 'Your new ETA has slipped twice. The customer asks for a time you can promise. What do you say?', o: ['The earliest time you can hope for, just to calm them', 'The time the driver thinks they can make', 'A realistic time, with what could still change it', 'That you can\'t give a time until delivery'], a: 2, e: 'Give a realistic time with its risks, so they can plan, and follow up as promised. An optimistic time or the driver\'s guess risks a third slip, and refusing to give any time leaves them unable to plan.' }
  ],
  takeaways: ['A recovery message: what happened, impact, plan with new time, next update.', 'Ask why with evidence at each step until you reach a process you can change.', 'Track dwell time and repeat failures by location, customer and cause.'],
  tips: ['Set a reminder for every "next update" time you promise.', 'Save a recovery message template with the four parts.'],
  mistakes: ['Waiting for a firm ETA before telling the customer anything.', 'Stopping at "driver error" without asking why again.']
});

/* from 03zzz9z2-audit-ops-advanced.js */
restoreDepth('opsadvanced.m6.l1', {
  minutes: 22,
  body: [
    { h: 'Why big boards fail quietly' },
    `On a large board, trouble rarely arrives as a loud emergency. It builds quietly: a truck that will be empty tomorrow with nothing booked, a driver whose hours will run out before the next pickup, a promise of home time nobody wrote down. Each is easy to fix early and expensive to fix late. The skill is seeing them while they are still small.`,
    { h: 'Rank by risk, not by noise' },
    `A useful order: **safety first** (a driver in danger), then **things that will fail soon without you** (a late ETA the customer doesn't know about), then **things that will fail later** (a truck emptying tomorrow with no load), then **trucks on plan**. The driver who calls most often isn't necessarily the one who needs you most.`,
    { h: 'A day with planning protected' },
    { ig: 'gantt', icon: 'clock', title: 'One dispatcher\'s day, 18 trucks', from: '06:00', to: '18:00', ticks: ['06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00'], rows: [
      { l: 'Morning sweep of the board', s: '06:00', e: '06:45', tone: 'info', note: 'ETAs, hours, open issues' },
      { l: 'Calls and exceptions', s: '06:45', e: '10:00', tone: 'neutral', note: 'Live work' },
      { l: 'Planning block 1', s: '10:00', e: '11:00', tone: 'success', note: 'Trucks empty in 24 h' },
      { l: 'Calls and exceptions', s: '11:00', e: '14:30', tone: 'neutral', note: 'Live work' },
      { l: 'Planning block 2', s: '14:30', e: '15:30', tone: 'success', note: 'Tomorrow\'s loads, home time' },
      { l: 'Handoff to night desk', s: '17:30', e: '18:00', tone: 'warning', note: 'Promises and next checks' }
    ], note: 'During planning blocks, only safety and time-critical calls interrupt.' },
    { h: 'Handing a board over: two ways' },
    { tabs: [
      { label: 'Just the board', body: [
        { dialog: [['You', 'Board\'s all yours. Nothing major.'], ['Night dispatcher (at 23:00)', 'T-622 says you promised them home by Friday and they\'re on a load to Denver. What was the plan?']] },
        { ul: ['The promise lived only in your head.', 'The next dispatcher has to call you, or breaks it.'] }
      ] },
      { label: 'Board plus promises', body: [
        { dialog: [['You', 'Three things. T-604 is waiting on a tire; next check 20:00. T-611 is late to Lakeview; customer told, new appointment 07:30. T-622 has home time promised Friday evening: the Denver load reloads toward home on Thursday, booked in the TMS.'], ['Night dispatcher', 'Got it. Anything the drivers asked for?'], ['You', 'T-618 wants calls, not texts, after 22:00. It\'s in the driver notes.']] },
        { ul: ['Open issues come with a next check time.', 'Promises and agreed preferences are handed over and written down.'] }
      ] }
    ] }
  ],
  practiceTitle: 'Run the board',
  practice: [
    { h: '1. Now, planning block or scheduled check?' },
    { exercise: { type: 'classify', prompt: 'When should each item get your attention?', categories: ['Now', 'Next planning block', 'Scheduled check'], items: [
      { text: 'Driver reports smoke from the brakes on a downgrade', answer: 'Now', why: 'Safety comes first; get the driver stopped and safe.' },
      { text: 'ETA 15:40 for a 14:00 appointment, customer not yet told', answer: 'Now', why: 'The customer needs to know before the appointment passes.' },
      { text: 'Truck empties tomorrow at 09:00 with no next load', answer: 'Next planning block', why: 'Needs a plan today, but not in the next ten minutes.' },
      { text: 'Driver\'s home time due Friday; three loads to plan around it', answer: 'Next planning block', why: 'Planning work that needs a quiet hour to do well.' },
      { text: 'Truck on plan, next check call due at 16:00', answer: 'Scheduled check', why: 'Nothing needed until the check; then confirm it\'s still on plan.' }
    ] } },
    { h: '2. Can the truck take the next load?' },
    { exercise: { type: 'extract', sourceLabel: 'Board row', source: 'T-633 · driver came on duty 06:00 · driving so far today 6 h 10 min, with no 30-minute break yet · next pickup 75 miles away', fields: [
      { label: '14-hour window ends at', accept: ['20:00', '2000', '8 pm', '8:00 pm'] },
      { label: 'Driving time left today', accept: ['4:50', '4 h 50', '4h50', '4 h 50 min', '4h 50m'] },
      { label: 'Driving before a 30-minute break is due', accept: ['1:50', '1 h 50', '1h50', '1 h 50 min', '1h 50m'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '06:00 + 14 h = 20:00. 11 h − 6:10 = 4:50 of driving left. The break is due after 8 hours of driving: 8:00 − 6:10 = 1:50. The 75-mile pickup fits before the break.' }] },
    { h: '3. The handoff' },
    { exercise: { type: 'choose', prompt: 'You go off shift in 10 minutes. Which handoff note is best?', options: [
      { text: 'Open issues with next check times, promises made, and driver preferences you agreed', correct: true, why: 'The next dispatcher can keep every promise without calling you.' },
      { text: 'All trucks with their current location and status, in board order', correct: false, why: 'The board already shows this; it misses the promises.' },
      { text: '"Quiet day, nothing major" and your phone number', correct: false, why: 'Leaves the next dispatcher guessing, and relies on calling you.' },
      { text: 'A list of every message you sent today', correct: false, why: 'Too much to read; the important promises get lost in it.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'During your planning block, a driver calls to ask when they will be paid for last week. What do you do?', o: ['Answer it in full, since drivers come first', 'Note it and call back after the block', 'Drop planning for the day to handle pay', 'Tell the driver to call payroll every time'], a: 1, e: 'A pay question isn\'t safety or time-critical, so note it and call back after the block, or route it to payroll. Answering it now gives up the block, dropping planning brings back tomorrow\'s crisis, and a brush-off to payroll every time damages trust.' },
    { t: 'scenario', q: 'Two trucks need you at once: one driver reports a strong fuel smell in the cab, another is 40 minutes late for an appointment. Which first?', o: ['The late truck, since the customer is waiting', 'The fuel smell: get the driver stopped and safe', 'Whichever driver called you first', 'The late truck, then the fuel smell at its next stop'], a: 1, e: 'A fuel smell is a safety issue: the driver should stop safely and get out of the cab while you arrange help. Then tell the customer about the late truck. Order of calls or customer pressure doesn\'t outrank safety.' }
  ],
  takeaways: ['Rank work by risk: safety, fails soon, fails later, on plan.', 'Protect planning blocks; let only safety and time-critical calls interrupt.', 'Hand off open issues with check times, and every promise made.'],
  tips: ['Start each shift with a sweep: late ETAs, low hours, empty soon.', 'Write promises in the TMS driver notes the moment you make them.'],
  mistakes: ['Answering whoever calls loudest first.', 'Handing over the board without the promises.']
});

/* from 03zzz9z2-audit-ops-advanced.js */
restoreDepth('opsadvanced.m6.l2', {
  minutes: 22,
  body: [
    { h: 'Why "best rate" can lose money' },
    `Every mile the truck drives costs money: fuel, wages, tires, maintenance, insurance. Empty miles cost the same as loaded ones but earn nothing. So a load is only worth what it pays **minus** what all its miles cost, and where it leaves the truck decides what the next load costs to reach.`,
    { h: 'From revenue per mile to profit' },
    `Many carriers work out a **cost per mile** for running a truck. With an assumed cost of $1.90 per mile:`,
    { table: { head: ['Load', 'Empty + loaded miles', 'Pay', 'Revenue per total mile', 'Pay minus cost ($1.90 × miles)'], rows: [
      ['E', '40 + 380 = 420', '$1,092', '$2.60', '$1,092 − $798 = $294'],
      ['F', '75 + 160 = 235', '$512.30', '$2.18', '$512.30 − $446.50 = $65.80']
    ] } },
    `Your company's real cost per mile comes from finance; $1.90 here is just for practice. The point stands: a load can look fine on its rate and leave almost nothing once every mile is paid for.`,
    { h: 'Thinking two loads ahead' },
    `When a load delivers into a weak market, the next move matters as much as this one. [[Triangle routing|Triangle routing]] plans three legs, for example from a strong market to a weak one, then to a second strong one, and home, so the truck never drives a long way empty. A [[Deadhead|deadhead]] (empty trip) to a better market can be the right call too, if what it costs is less than what it gains.`,
    { h: 'Booking the next load: two ways' },
    { tabs: [
      { label: 'Highest rate wins', body: [
        { dialog: [['Broker', '$3.40 a mile, 300 miles, delivers Friday afternoon in a small town.'], ['You', 'Great rate, book it.']] },
        { ul: ['Ignores the 90 empty miles to the pickup.', 'Truck sits empty in a weak market for the weekend.', 'Nobody checked the driver\'s home time.'] }
      ] },
      { label: 'Whole-trip view', body: [
        { dialog: [['Broker', '$3.40 a mile, 300 miles, delivers Friday afternoon in a small town.'], ['You', 'It\'s 90 empty miles to you, so that\'s $1,020 over 390 miles, about $2.62. What\'s near delivery for Saturday?'], ['Broker', 'Very little out of there on a weekend.'], ['You', 'Then I\'ll pass. I have one at $2.70 all-in that ends near the driver\'s home Friday night.']] },
        { ul: ['Works out revenue per total mile.', 'Asks where the truck will be after delivery.', 'Weighs the driver\'s home time.'] }
      ] }
    ] }
  ],
  practiceTitle: 'Compare loads properly',
  practice: [
    { h: '1. Work out the numbers' },
    { exercise: { type: 'extract', sourceLabel: 'Two loads', source: 'Load E: 40 empty miles, 380 loaded, pays $1,092. Load F: 75 empty miles, 160 loaded, pays $512.30.', fields: [
      { label: 'Load E total miles', accept: ['420'] },
      { label: 'Load F total miles', accept: ['235'] },
      { label: 'Load E revenue per total mile ($)', accept: ['2.60', '2.6', '$2.60'] },
      { label: 'Load F revenue per total mile ($)', accept: ['2.18', '$2.18'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'E: 40 + 380 = 420 miles; $1,092 ÷ 420 = $2.60. F: 75 + 160 = 235 miles; $512.30 ÷ 235 = $2.18.' }] },
    { h: '2. Before you book' },
    { exercise: { type: 'multi', prompt: 'Which do you check before booking a truck\'s next load?', options: [
      { text: 'Empty miles to the pickup', correct: true, why: 'They cost money and hours and earn nothing.' },
      { text: 'Revenue per total mile', correct: true, why: 'The fair way to compare loads with different empty miles.' },
      { text: 'What freight is near the delivery', correct: true, why: 'A weak delivery market can cost the next load.' },
      { text: 'The driver\'s hours and home time due', correct: true, why: 'A load the driver can\'t legally run or that breaks a promise is a bad load.' },
      { text: 'Only the rate per loaded mile', correct: false, why: 'Ignores empty miles and where the truck ends up.' },
      { text: 'Which broker has paid fastest this year, above all else', correct: false, why: 'Useful, but it doesn\'t outrank miles, hours and home time.' }
    ] } },
    { h: '3. Empty in a weak market' },
    { exercise: { type: 'choose', prompt: 'A truck empties Friday 14:00 in a market with little freight. Option 1: a local load at $1.40 per mile toward nowhere useful. Option 2: drive 110 miles empty to a city with strong Monday freight near the driver\'s home, where the driver takes their weekend off. Which is usually better?', options: [
      { text: 'Option 2: the empty miles set up Monday and the driver\'s home time', correct: true, why: 'A planned deadhead can pay for itself when it sets up good freight and home time.' },
      { text: 'Option 1: any revenue beats driving empty', correct: false, why: 'At $1.40 the load may not cover its cost and still leaves the truck stranded.' },
      { text: 'Keep the truck there all weekend for a better load', correct: false, why: 'Weekend freight in a weak market is scarce, and the driver misses home time.' },
      { text: 'Option 1, then deadhead home afterwards', correct: false, why: 'Adds more empty miles after a load that barely pays.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Load H: 50 empty, 450 loaded, $1,300. Load I: 150 empty, 450 loaded, $1,398. Which pays more per total mile?', o: ['Load I, because it pays $98 more', 'Load H: $2.60 against $2.33', 'They pay the same per loaded mile', 'Load I: $3.11 a loaded mile'], a: 1, e: 'H: $1,300 ÷ 500 = $2.60. I: $1,398 ÷ 600 = $2.33. Load I pays more in total and per loaded mile ($3.11 against $2.89), but its 150 empty miles make it worth less per mile driven.' },
    { t: 'scenario', q: 'Your trucks keep delivering into a market where outbound loads are scarce. What does triangle routing suggest?', o: ['Stop accepting loads into that market', 'Plan a third leg to a strong market before home', 'Deadhead every truck straight back home', 'Take the lowest-paying load out of there each time'], a: 1, e: 'Triangle routing plans the trip as three legs, so a truck leaving a weak market heads to a strong one instead of returning empty or cheaply. Refusing the market can lose good loads, and running empty or taking cheap loads every time is the cost triangles try to avoid.' }
  ],
  takeaways: ['Compare on revenue per total mile, then on pay minus cost per mile.', 'Plan two loads ahead when a delivery market is weak.', 'A planned deadhead can beat a cheap load.'],
  tips: ['Ask finance for the fleet\'s cost per mile and use it when comparing.', 'Ask the broker what freight is near the delivery before you book.'],
  mistakes: ['Comparing loads on loaded miles only.', 'Taking any load out of a weak market just to avoid empty miles.']
});

/* from 03zzz9z2-audit-ops-advanced.js */
restoreDepth('opsadvanced.m6.l3', {
  minutes: 21,
  body: [
    { h: 'Why volume is the danger' },
    `With a hundred messages a day, the risk isn't that you write badly. It's that the one message that matters sits unread under routine ones, or that a driver acts on an old instruction because a change was never seen. Good communication at scale is mostly a system: templates that leave nothing out, a triage order, and a record anyone can follow.`,
    { h: 'What a dispatch template holds' },
    { table: { head: ['Field', 'Example', 'Why it\'s there'], rows: [
      ['Unit and load', 'T-611 · NFB-830114', 'No doubt about which truck and load'],
      ['Where and when', 'Lakeview Foods DC · arrive 13:40 for 14:00 appt', 'Appointment time, with the time zone if it differs'],
      ['References', 'PO 55182 · door 14', 'What the dock will ask for'],
      ['Special instructions', 'Call receiver on arrival; no drop', 'What the driver must do differently'],
      ['Reply needed', 'Reply "OK" when read', 'Proves the message was seen']
    ] } },
    { h: 'Time zones' },
    `Appointments are set in the **local time of the stop**. If your board runs on your office's time, convert every time, and write the zone when a load crosses one. A 08:00 appointment in Denver (Mountain Time) is 09:00 in Chicago (Central Time); misreading it costs an hour you don't have.`,
    { h: 'A change of plan: two ways' },
    { tabs: [
      { label: 'Text and hope', body: [
        { msg: { kind: 'note', title: 'To: T-611 (13:05)', text: 'change of plans go to the other DC' } },
        { dialog: [['Driver (14:20)', 'At Lakeview, they say we\'re not on the list?']] },
        { ul: ['No address, time or reference: "the other DC" means nothing.', 'No reply was asked for, so nobody noticed it was unread.'] }
      ] },
      { label: 'Template, then confirm', body: [
        { msg: { kind: 'note', title: 'To: T-611 (13:05)', text: 'CHANGE · Load NFB-830114: deliver to Lakeview Foods North DC (address in load), arrive 14:30 for 15:00 appt, door 6, PO 55182. Please reply OK when read.' } },
        { dialog: [['You (13:20, no reply yet)', 'Calling the driver.'], ['Driver (parked)', 'Hadn\'t seen it. North DC, door 6, 15:00. Got it.']] },
        { ul: ['Every field the driver needs is there.', 'No reply within 15 minutes means a phone call, not another text.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Driving and phones', text: 'Drivers of commercial trucks may not text or hold a phone while driving (49 CFR 392.80 and 392.82). Expect replies when they are parked, keep calls short, and never ask a driver to answer while moving.' } }
  ],
  practiceTitle: 'Messages that work',
  practice: [
    { h: '1. Read the dispatch' },
    { exercise: { type: 'extract', sourceLabel: 'Dispatch message', source: 'T-611 · Load NFB-830114 · Lakeview Foods DC · arrive 13:40 for 14:00 appt (Central) · door 14 · PO 55182 · call receiver on arrival · reply OK when read', fields: [
      { label: 'Truck', accept: ['T-611', 'T611', '611'] },
      { label: 'Arrival time', accept: ['13:40', '1340', '1:40 pm', '1:40'] },
      { label: 'Door', accept: ['14'] },
      { label: 'Load number', accept: ['NFB-830114', 'NFB830114', '830114'] }
    ] } },
    { h: '2. Sort the inbox' },
    { exercise: { type: 'order', prompt: 'Five messages arrive at once. Put them in the order you handle them.', items: ['"Strong smell of smoke from the trailer"', '"Shipper says load isn\'t ready, I have 3 hours left on my clock"', '"Running 30 minutes behind for the 16:00 appt"', '"Empty at the receiver, ready for next load"', '"Can I get a copy of my last settlement?"'] } },
    { accordion: [{ title: 'Why this order', text: 'Smoke is safety. A driver short on hours at a shipper is time-critical: decide now whether to wait or re-plan. A 30-minute delay needs the customer told before 16:00. An empty truck needs its next load, but it is routine news. A settlement copy is admin.' }] },
    { h: '3. No reply' },
    { exercise: { type: 'choose', prompt: 'You sent a reroute 20 minutes ago and asked for "OK when read". No reply, and the truck is moving toward the old stop. What do you do?', options: [
      { text: 'Call the driver; if they\'re driving, keep it short or wait for them to stop', correct: true, why: 'A change that hasn\'t been seen isn\'t a change; a call reaches them, and safety still limits it.' },
      { text: 'Send the same message again in capitals', correct: false, why: 'A second unread text won\'t help, and it pushes them to read while moving.' },
      { text: 'Assume they read it but didn\'t reply', correct: false, why: 'Without a reply you don\'t know; the truck is still heading the wrong way.' },
      { text: 'Tell the customer the truck will be late', correct: false, why: 'Too early: reach the driver first, then update the customer with facts.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A Denver receiver gives a delivery appointment of 08:00. Your board in Chicago runs on Central Time. What do you enter?', o: ['08:00 CT, as the receiver said', '07:00 CT, one hour earlier', '09:00 CT, noting "08:00 MT"', '10:00 CT, two hours later'], a: 2, e: 'Appointments are in the stop\'s local time. Mountain Time is one hour behind Central, so 08:00 MT is 09:00 CT. Writing the local time in the note too keeps the driver and receiver on the same clock. Entering 08:00 CT would plan the truck an hour early.' },
    { t: 'scenario', q: 'A customer asks why their delivery address changed. The change was agreed in your personal text messages with the driver. What is the problem?', o: ['Nothing, since the driver knew', 'The customer has no reason to ask', 'Nobody else can see what was agreed', 'Texts are too slow for address changes'], a: 2, e: 'Load communication belongs in the load record or company messaging, so others can follow it and billing or claims can prove it. A change kept in personal texts leaves the team, the customer and billing without a record.' }
  ],
  takeaways: ['Templates: unit, load, where and when, references, instructions, reply needed.', 'Convert appointment times to your board\'s zone and write the local time too.', 'No reply to a change within minutes means a call, not another text.'],
  tips: ['Ask for "OK when read" on every change of plan.', 'Put the time zone on any appointment outside your own.'],
  mistakes: ['Sending a change with no address, time or reference.', 'Taking an unread message as a received one.']
});

/* from 03zzz9z3-audit-ops-expert.js */
restoreDepth('opsexpert.m1.l1', {
  minutes: 23,
  body: [
    { h: 'Why it matters' },
    `Every "yes" to a load is a bet that the rate beats what the miles cost. If the fleet thinks a mile costs $1.90 when it really costs $2.20, every load priced between those two numbers looks profitable and loses up to 30 cents a mile. On a truck running 9,000 miles a month that can be $2,700 a month, per truck, that nobody sees until the year-end numbers.`,
    { h: 'Cost per mile and break-even per loaded mile' },
    `Two numbers get mixed up all the time. **Cost per mile** divides total cost by **all** miles, loaded and empty ([[Deadhead|deadhead]]). The **break-even rate per loaded mile** divides the same cost by loaded miles only, because only loaded miles are paid. With 15% empty miles, a $2.05 cost per mile means each loaded mile must bring in about $2.41 just to break even.`,
    { ig: 'formulas', icon: 'calc', title: 'Two numbers, two uses', items: [
      { t: 'Cost per mile', f: 'total cost ÷ total miles', d: 'What each mile you run costs. Use it to compare trucks and months.' },
      { t: 'Break-even per loaded mile', f: 'total cost ÷ loaded miles', d: 'What each paid mile must earn before any profit.' },
      { t: 'Quick conversion', f: 'cost per mile ÷ (1 − empty share)', d: '$2.05 ÷ 0.85 ≈ $2.41 when 15% of miles are empty.' }
    ], note: 'Compare a rate per loaded mile with the break-even per loaded mile, never with cost per total mile.' },
    { h: 'Worked example: one truck, two months' },
    { table: { head: ['', 'Busy month', 'Slow month'], rows: [
      ['Total miles', '9,000', '6,000'],
      ['Fixed cost (payment, insurance, overhead)', '$5,200', '$5,200'],
      ['Variable cost at $1.47 a mile', '$13,230', '$8,820'],
      ['Total cost', '$18,430', '$14,020'],
      ['Cost per mile', '$2.05', '$2.34']
    ] } },
    `Total spending fell by $4,410 in the slow month, yet every mile cost 29 cents more. That is the trap: a quiet month feels cheaper, but the trucks earn less against the same payments and insurance.`,
    { h: 'Talking about cost with a dispatcher' },
    { tabs: [
      { label: 'Fuel-only thinking', body: [
        { dialog: [['Dispatcher', 'This load pays $1.95 a mile. Fuel is about 62 cents a mile, so we make money.'], ['Manager', 'OK, book it.']] },
        { ul: ['Prices the load against fuel alone.', 'Forgets driver pay, maintenance and the fixed costs that run every day.'] }
      ] },
      { label: 'Full-cost thinking', body: [
        { dialog: [['Dispatcher', 'This load pays $1.95 a loaded mile for 500 miles and leaves the truck 120 miles from the next pickup.'], ['Manager', 'Our cost is $2.05 a mile. 620 miles is about $1,271 of cost against $975 of revenue, so about $296 short on its own.'], ['Dispatcher', 'The load out of there pays $2.60 for 700 miles. Together the two loads clear cost.'], ['Manager', 'Then book them as a pair and note why on the load.']] },
        { ul: ['Uses full cost per mile, empty miles included.', 'Judges the pair of loads together, then records the reason.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: your cost versus the benchmark', text: 'ATRI\'s 2026 cost report put the industry-average cost of running a truck in 2025 at about $2.34 a mile. That is an average across many fleets. Your own number can be well above or below it, depending on equipment age, lanes, pay and insurance. Price on your own number; use the benchmark to ask "why are we so different?"' } }
  ],
  practice: [
    { h: 'Work out cost and break-even' },
    { exercise: { type: 'extract', sourceLabel: 'Truck T-318, March (fictional)', source: 'Fixed costs: $5,600\nVariable cost: $1.50 per mile\nLoaded miles: 8,500\nEmpty miles: 1,500', fields: [
      { label: 'Total miles', accept: ['10000', '10,000'] },
      { label: 'Cost per mile ($)', accept: ['2.06', '$2.06'] },
      { label: 'Break-even per loaded mile ($)', accept: ['2.42', '2.424', '2.4235', '$2.42'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Total miles 8,500 + 1,500 = 10,000. Variable cost $1.50 × 10,000 = $15,000; total cost $15,000 + $5,600 = $20,600. Cost per mile $20,600 ÷ 10,000 = $2.06. Break-even per loaded mile $20,600 ÷ 8,500 ≈ $2.42.' }] },
    { h: 'Fixed, variable or both?' },
    { exercise: { type: 'classify', prompt: 'How does each cost behave?', categories: ['Fixed (per month)', 'Variable (per mile)', 'Mixed (part fixed, part per mile)'], items: [
      { text: 'Insurance premium paid monthly', answer: 'Fixed (per month)', why: 'The premium is the same whether the truck runs 2,000 or 12,000 miles.' },
      { text: 'Diesel', answer: 'Variable (per mile)', why: 'Every mile driven burns fuel, so the cost rises with miles.' },
      { text: 'Dispatch and office salaries', answer: 'Fixed (per month)', why: 'Staff are paid the same in a slow month, so their cost per mile rises when miles fall.' },
      { text: 'Tires, replaced by miles run', answer: 'Variable (per mile)', why: 'Tread wears with distance, so tire cost follows the miles.' },
      { text: 'Truck lease: $2,100 a month plus 6 cents a mile over 10,000 miles', answer: 'Mixed (part fixed, part per mile)', why: 'The monthly payment is fixed and the excess-mile charge is variable.' },
      { text: 'Driver pay: a weekly minimum, or mileage pay if that is higher', answer: 'Mixed (part fixed, part per mile)', why: 'In slow weeks the minimum acts like a fixed cost; in busy weeks pay follows the miles.' }
    ] } },
    { h: 'Same lane, two trucks' },
    { exercise: { type: 'choose', prompt: 'Trucks A and B each have $5,600 fixed costs a month and $1.50 variable cost a mile. A runs 10,000 miles a month, B runs 7,000. A lane pays $2.15 per total mile. What is true?', options: [
      { text: 'It covers truck A ($2.06 a mile) but not truck B ($2.30 a mile)', correct: true, why: 'A: $5,600 ÷ 10,000 = $0.56 + $1.50 = $2.06. B: $5,600 ÷ 7,000 = $0.80 + $1.50 = $2.30.' },
      { text: 'It covers both, since variable cost is the same $1.50 for each', correct: false, why: 'Fixed cost per mile differs: B spreads the same $5,600 over fewer miles.' },
      { text: 'It covers neither, since fixed costs are $5,600 a month', correct: false, why: 'Fixed costs must be divided by miles before comparing with a per-mile rate.' },
      { text: 'Truck B is cheaper per mile because it burns less fuel in total', correct: false, why: 'Total fuel is lower, but fuel per mile is the same, and fixed cost per mile is higher.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Your fleet\'s cost is $2.10 a mile and its lanes average 20% empty miles. A broker offers $2.40 per loaded mile. Does that cover cost?', o: ['No: break-even is about $2.63 a loaded mile', 'Yes: $2.40 is 30 cents a mile over the $2.10 cost', 'No: it needs $2.52, which is cost plus 20%', 'Yes, as long as fuel stays under 70 cents a mile'], a: 0, e: 'Only loaded miles are paid, so divide cost per mile by the loaded share: $2.10 ÷ 0.80 ≈ $2.63. Comparing $2.40 with $2.10 mixes a loaded-mile rate with a total-mile cost, adding 20% to $2.10 gives the wrong number, and fuel alone is not the cost.' },
    { t: 'scenario', q: 'In a slow month total costs fell by $40,000, and leadership calls it a good month. What do you point out?', o: ['Cost per mile rose: fixed costs spread over fewer miles', 'Costs fell, so the margin on every load we hauled improved', 'Variable costs per mile rose because the trucks sat idle', 'Nothing changed, since cost per mile is set by the lanes'], a: 0, e: 'Fewer miles cut fuel and wear, but payments, insurance and overhead stay the same, so each mile carries more of them. Margins per load fall, variable cost per mile stays about the same, and cost per mile depends on the fleet\'s own costs and miles.' }
  ],
  takeaways: ['Cost per mile uses all miles; break-even per loaded mile uses paid miles only.', 'A quiet month can cut spending and still raise cost per mile.'],
  tips: ['Show both numbers, cost per mile and break-even per loaded mile, in every lane review.'],
  mistakes: ['Comparing a rate per loaded mile with a cost per total mile.']
});

/* from 03zzz9z3-audit-ops-expert.js */
restoreDepth('opsexpert.m1.l2', {
  minutes: 22,
  body: [
    { h: 'Why it matters' },
    `Diesel can move 50 cents a gallon in a few weeks, and a contract lane usually runs a year. A lane priced in January with no surcharge can turn from profitable to losing by spring. The surcharge exists so that neither side gambles on diesel: the carrier is paid more when diesel rises, and the shipper pays less when it falls.`,
    { h: 'How the surcharge moves, in plain numbers' },
    `Most programs pay per mile: (index price − base price) ÷ assumed MPG. At 6.0 MPG, every 6 cents the index rises adds 1 cent a mile. On a 1,000-mile load, a 30-cent jump in diesel adds about $50 to the surcharge, which is about what a 6 MPG truck's extra fuel costs on that trip.`,
    { table: { head: ['EIA weekly diesel', 'Above the $1.25 base', 'FSC per mile at 6.0 MPG', 'On a 1,000-mile load'], rows: [
      ['$3.55', '$2.30', '$0.383', '$383'],
      ['$3.85', '$2.60', '$0.433', '$433'],
      ['$4.15', '$2.90', '$0.483', '$483']
    ] } },
    `The index is published weekly by the U.S. Energy Information Administration, as a national average and by region. Contracts say which price is used (national or regional), which week's price applies to a load, and the base price and MPG. Read those lines before you quote.`,
    { h: 'Quoting a contract lane' },
    { tabs: [
      { label: 'All-in, today\'s fuel', body: [
        { dialog: [['Customer', 'Can you do Chicago to Miami at $2.60 a mile all-in for the year?'], ['You', 'Diesel is cheap right now, so yes, $2.60 all-in works.']] },
        { ul: ['Locks today\'s fuel price in for twelve months.', 'Prices loaded miles only; nothing about the empty miles out of Miami.'] }
      ] },
      { label: 'Line haul plus a fuel table', body: [
        { dialog: [['Customer', 'Can you do Chicago to Miami at $2.60 a mile all-in for the year?'], ['You', 'We\'d quote $2.35 a mile line haul plus your fuel table, using the EIA national weekly price. Miami has little freight back north, so that rate includes the empty miles to reload.'], ['You', 'If you also ship northbound out of Florida, we can price both lanes together lower.'], ['Customer', 'Send it with the table attached, and I\'ll ask our Florida plant.']] },
        { ul: ['Separates line haul from fuel so diesel moves are shared fairly.', 'Explains the empty miles and offers a way to cut them.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: the surcharge is not a profit line', text: 'A fuel table should roughly cover the extra fuel, no more. If the table\'s MPG is higher than your trucks really get, it pays too little: at $3.85 diesel and a $1.25 base, a 7.0 MPG table pays $0.371 a mile, while trucks getting 6.2 MPG burn $0.419 a mile of extra fuel. That is about 5 cents a mile lost on every loaded mile. Check every table\'s MPG against your fleet\'s real MPG.' } }
  ],
  practice: [
    { h: 'Work out the surcharge' },
    { exercise: { type: 'extract', sourceLabel: 'Fuel table (fictional contract)', source: 'Base price: $1.20 a gallon\nAssumed MPG: 6.5\nEIA weekly diesel this week: $4.05 a gallon\nLoaded miles on the load: 1,300', fields: [
      { label: 'Surcharge per mile ($)', accept: ['0.44', '.44', '0.438', '0.4385', '$0.44'] },
      { label: 'Surcharge for the load ($)', accept: ['570', '570.00', '$570'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '$4.05 − $1.20 = $2.85 above base. $2.85 ÷ 6.5 ≈ $0.438 a mile. × 1,300 miles = $570.' }] },
    { h: 'Contract, spot, or neither?' },
    { exercise: { type: 'classify', prompt: 'How would you handle each piece of freight?', categories: ['Contract', 'Spot', 'Re-price or decline'], items: [
      { text: 'A shipper\'s 8 loads a week on your core southbound lane', answer: 'Contract', why: 'Steady volume on a core lane is worth a rate agreed for the year.' },
      { text: 'Filling a truck stuck in Miami on a Friday', answer: 'Spot', why: 'A one-off gap is what the spot market is for: book the best load available that day.' },
      { text: 'A one-time project load next month', answer: 'Spot', why: 'No repeat volume, so price it at the market for that load.' },
      { text: 'Weekly northbound freight out of Florida for a customer who ships every week', answer: 'Contract', why: 'Repeat backhaul freight fixes a weak lane; lock it in with a contract.' },
      { text: 'A year of loads at a rate below your cost per mile', answer: 'Re-price or decline', why: 'Volume below cost loses more money the more you haul.' },
      { text: 'A two-year flat all-in rate with no fuel surcharge on a long lane', answer: 'Re-price or decline', why: 'Two years of diesel risk with no surcharge can wipe out the margin; ask for a fuel table.' }
    ] } },
    { h: 'Read the change' },
    { exercise: { type: 'choose', prompt: 'Diesel rises from $3.60 to $4.20 over two months. Your lane\'s table uses a $1.25 base and 6.0 MPG. What happens to the surcharge?', options: [
      { text: 'It rises by 10 cents a mile', correct: true, why: 'The 60-cent rise divided by 6.0 MPG is $0.10 more per mile.' },
      { text: 'It rises by 60 cents a mile', correct: false, why: 'That is the change per gallon; divide by MPG to get the change per mile.' },
      { text: 'It stays the same until the contract renews', correct: false, why: 'The table follows the weekly index, so it moves every week.' },
      { text: 'It rises by 6 cents a mile', correct: false, why: 'That divides by 10 instead of the 6.0 MPG in the table.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A customer\'s fuel table assumes 7.0 MPG; your trucks average 6.2. Diesel is $3.85 and the base is $1.25. What does that mean for you?', o: ['You recover about 5 cents a mile less than fuel costs you', 'You recover more than fuel costs, since 7.0 is higher', 'Nothing changes, since the EIA index alone sets the surcharge', 'You lose 80 cents a mile, the 0.8 MPG gap in dollars'], a: 0, e: 'The table pays $2.60 ÷ 7.0 ≈ $0.371 a mile, but your trucks burn $2.60 ÷ 6.2 ≈ $0.419 of extra fuel a mile: about 5 cents short. A higher table MPG pays less, the MPG in the table matters as much as the index, and an MPG gap isn\'t a dollar amount.' },
    { t: 'scenario', q: 'Spot rates jumped 25% this month. Sales wants to move two core contract lanes to spot. What is the main risk?', o: ['Spot can fall again; core freight isn\'t promised', 'Spot loads come without any fuel surcharge', 'Contract customers won\'t let you haul spot loads', 'Spot freight is meant for brokers, not asset fleets'], a: 0, e: 'Contract freight gives steady volume on core lanes; spot rates swing, and when they fall the volume and the rate are gone together. Spot rates are usually all-in rather than surcharge-free, customers don\'t ban spot work, and asset fleets use spot to fill gaps.' }
  ],
  takeaways: ['FSC per mile = (index − base) ÷ MPG; check the table\'s MPG against your own.', 'Quote line haul and fuel separately on contract lanes.'],
  tips: ['Keep a one-line surcharge calculator next to the rate sheet so anyone can check a quote.'],
  mistakes: ['Quoting "all-in" for a year when diesel happens to be cheap.']
});

/* from 03zzz9z3-audit-ops-expert.js */
restoreDepth('opsexpert.m2.l1', {
  minutes: 22,
  body: [
    { h: 'Why it matters' },
    `Peak and disruption weeks are when customers decide which carriers they keep. A carrier that covers its promised loads when trucks are scarce earns next year's contract; one that drops tenders loses it. The costs land fast too: a truck in the shop during peak misses the loads paying well above normal, and a driver on unplanned leave leaves a seated truck idle.`,
    { h: 'Plan in weeks, not days' },
    `Retail peak runs from late summer to the holidays, so the planning starts in August. Each line below is a conversation with someone outside dispatch: maintenance, drivers, partner carriers and customers.`,
    { ig: 'gantt', icon: 'clock', title: 'A retail peak plan (example)', from: 0, to: 22, ticks: [[0, 'Aug'], [4, 'Sep'], [8, 'Oct'], [13, 'Nov'], [17, 'Dec'], [21, 'Jan']], rows: [
      { l: 'Forecast by customer and lane', s: 0, e: 2 },
      { l: 'Agree driver time off', s: 1, e: 4 },
      { l: 'Move PMs and repairs forward', s: 4, e: 12, tone: 'warning' },
      { l: 'Line up partner carriers', s: 4, e: 10 },
      { l: 'Agree customer priorities', s: 8, e: 11 },
      { l: 'Retail peak', s: 12, e: 20, tone: 'critical' },
      { l: 'Review the peak', s: 21, e: 22, tone: 'success' }
    ], note: 'Every bar before the peak is a conversation with someone outside dispatch.' },
    { h: 'Worked example: the November gap' },
    { table: { head: ['', 'Normal week', 'Peak week (forecast)'], rows: [
      ['Loads offered by contract customers', '200', '260'],
      ['Seated trucks', '90', '90'],
      ['Loads per truck per week', '2.2', '2.2'],
      ['Loads the fleet can haul', '198', '198'],
      ['Gap', '2', '62']
    ] } },
    `A gap of 62 loads a week can't be closed by working harder. The levers are: more seated trucks (time off moved, new drivers started early), more loads per truck (PMs out of the way, less waiting at docks), partner carriers for overflow, and an agreed priority list so the loads you can't cover are the ones customers can most easily move.`,
    { h: 'Asking maintenance for help' },
    { tabs: [
      { label: 'A vague ask', body: [
        { dialog: [['Operations', 'Can you do all our PMs before November?'], ['Shop', 'All ninety trucks? We have two bays.'], ['Operations', 'Just do what you can.']] },
        { ul: ['No list, no dates, no priorities.', 'Ends with a hope, not a plan.'] }
      ] },
      { label: 'A plan the shop can check', body: [
        { dialog: [['Operations', '34 trucks have PMs due between November 1 and December 20. Can we pull them forward into September and October, about four a week?'], ['Shop', 'Four a week fits if they come in Mondays and Tuesdays.'], ['Operations', 'Done. I\'ll send the list by unit with drop days, and plan the loads around the days they\'re in.']] },
        { ul: ['A number, a window and a rate the shop can say yes to.', 'Operations plans the downtime instead of finding out about it.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: Roadcheck week is not a road closure', text: 'CVSA\'s International Roadcheck is a 72-hour inspection event held each spring (May 12–14 in 2026; May 11–13 is set for 2027). Highways stay open and trucks keep running; capacity tightens because some drivers and carriers sit the week out. Treat it like a small peak, and fix defects before it, not during it.' } }
  ],
  practice: [
    { h: 'Put the plan in order' },
    { exercise: { type: 'order', prompt: 'Put the August peak plan in a sensible order.', items: ['Forecast peak volume by customer and lane from last year', 'Compare the forecast with seated trucks to size the gap', 'Move PMs and time off out of peak with maintenance and drivers', 'Line up partner carriers for what is still uncovered', 'Agree priorities with customers for loads you can\'t cover'] } },
    { h: 'Size the gap' },
    { exercise: { type: 'extract', sourceLabel: 'Peak forecast (fictional)', source: 'Contract loads forecast for peak week: 240\nSeated trucks: 80\nLoads per truck per week: 2.5\nPartner carrier commitments: 25 loads a week', fields: [
      { label: 'Loads your own trucks can haul', accept: ['200'] },
      { label: 'Gap before partner carriers', accept: ['40'] },
      { label: 'Gap after partner carriers', accept: ['15'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '80 trucks × 2.5 loads = 200. 240 − 200 = 40 loads short. Partners cover 25, so 15 loads a week still need a plan: priorities agreed with customers, or more seated trucks.' }] },
    { h: 'Which plan applies?' },
    { exercise: { type: 'classify', prompt: 'Which disruption plan does each event need?', categories: ['Weather plan', 'System outage plan', 'Customer facility plan'], items: [
      { text: 'Ice storm forecast across two states tomorrow', answer: 'Weather plan', why: 'Plan for trucks stopping, safe parking and early customer messages.' },
      { text: 'The ELD provider\'s service is down for the afternoon', answer: 'System outage plan', why: 'Drivers follow the ELD malfunction rules on paper logs, and dispatch works from the backup board.' },
      { text: 'A key receiver\'s distribution center closes for a fire inspection', answer: 'Customer facility plan', why: 'Someone must reroute or hold the loads and call the customer.' },
      { text: 'A hurricane is forecast to close coastal highways', answer: 'Weather plan', why: 'Move trucks and drivers out of the path early and tell customers what will wait.' },
      { text: 'The TMS won\'t load the board after an update', answer: 'System outage plan', why: 'Switch to the printed or exported board and log every change on paper.' },
      { text: 'A shipper\'s dock workers strike for two days', answer: 'Customer facility plan', why: 'Loads there can\'t move; agree new dates and use the trucks elsewhere.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'It\'s mid-September. Your peak forecast shows 260 loads a week against capacity for 198. Which step closes the most gap with the least risk?', o: ['Book partner overflow now and clear PMs out of peak', 'Accept the full 260 and cover it with overtime in November', 'Raise customer rates until volume drops back to 198', 'Hold off until November tenders, then decide case by case'], a: 0, e: 'Partner capacity is easy to book in September and hard in November, and PMs moved out of peak add truck-days when they matter. Overtime can\'t add 62 loads a week legally, raising rates to push volume away risks contract customers, and waiting until November leaves nothing to book.' },
    { t: 'scenario', q: 'A hurricane is forecast to reach the coast in 3 days. Two of your trucks are booked into the area. What comes first?', o: ['Check on the drivers and plan the loads around the storm', 'Keep the loads as booked, since relief freight pays well', 'Cancel every load in the state without asking customers', 'Let each driver work out alone where to park and when to stop'], a: 0, e: 'Safety first: know where the drivers will be, plan safe parking and re-plan the loads with customers. Keeping the plan as booked ignores the risk, cancelling everything without talking breaks promises that could have been kept, and drivers need the floor\'s help with parking and timing.' }
  ],
  takeaways: ['Size the peak gap with numbers: forecast loads minus what seated trucks can haul.', 'Every peak lever is a conversation with someone outside dispatch.'],
  tips: ['Ask maintenance for a weekly PM pull-forward number, not "as many as you can".'],
  mistakes: ['Treating Roadcheck week or a storm forecast as a surprise.']
});

/* from 03zzz9z3-audit-ops-expert.js */
restoreDepth('opsexpert.m2.l2', {
  minutes: 21,
  body: [
    { h: 'Why it matters' },
    `A truck without a driver still has its payment, insurance and parking, and earns nothing. A driver who quits also takes their knowledge of customers, routes and the truck, and the replacement needs recruiting, orientation and weeks to settle in. The reasons drivers give for leaving often sound like operations problems: home time that slips, unpaid waiting, and dispatchers who don't call back.`,
    { h: 'Worked example: what one quit costs' },
    { table: { head: ['Item (fictional fleet)', 'Cost'], rows: [
      ['Recruiting and advertising for one hire', '$2,500'],
      ['Orientation and training (pay and trainer time)', '$3,000'],
      ['Truck idle 3 weeks until it is seated again ($220 fixed cost a day × 21)', '$4,620'],
      ['Margin lost on loads not hauled (3 weeks × $900)', '$2,700'],
      ['Total', '$12,820']
    ] } },
    `On a 100-truck fleet losing 40 drivers a year, that is over $500,000, before counting the service problems a new driver brings while they learn the customers. Seen that way, a dispatcher who keeps two more drivers a year than average pays for a large part of their own desk.`,
    { h: 'Keeping the home-time promise' },
    { tabs: [
      { label: 'Promise, then surprise', body: [
        { dialog: [['Driver (Monday)', 'Am I still home Friday?'], ['Dispatcher', 'Should be. I\'ll see what comes up.'], ['Dispatcher (Thursday 16:00)', 'Sorry, I need you on one more load. You\'ll be home Saturday night.']] },
        { ul: ['A vague promise, broken at the last minute.', 'The driver hears that the load matters more than their family.'] }
      ] },
      { label: 'Planned backward, told early', body: [
        { dialog: [['Dispatcher (Monday)', 'You\'re home Friday by 15:00. I built the week backward from that: Thursday\'s load delivers 60 miles from home.'], ['Driver', 'Great, thanks.'], ['Dispatcher (Wednesday)', 'Thursday\'s receiver moved us to 14:00, so you\'d be home about 17:00, not 15:00. I can swap you to an 08:00 delivery if you\'d rather. Your choice.']] },
        { ul: ['Plans from the home day backward.', 'Says early when something slips, and offers a choice.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: retention isn\'t only pay', text: 'Pay matters, and operations doesn\'t set it. But a raise doesn\'t fix a promise broken every third Friday. Operations owns the levers it controls: planned home time, honest updates, detention paid through to drivers where the pay plan allows, and trucks fixed when drivers report problems.' } }
  ],
  practice: [
    { h: 'Who can fix it?' },
    { exercise: { type: 'classify', prompt: 'Who can fix each driver complaint most directly?', categories: ['Dispatch and operations', 'Maintenance', 'HR or leadership'], items: [
      { text: '"My home time keeps slipping."', answer: 'Dispatch and operations', why: 'Home time is planned by dispatch, so planning it in and keeping it is an operations fix.' },
      { text: '"I sit at the same receiver for 4 hours every week, unpaid."', answer: 'Dispatch and operations', why: 'Operations can bill detention, change appointments or price the slow customer.' },
      { text: '"My truck has had three air leaks this month."', answer: 'Maintenance', why: 'A repeat failure needs a proper diagnosis and repair, not another quick fix.' },
      { text: '"The health insurance plan costs too much."', answer: 'HR or leadership', why: 'Benefits are set by HR and leadership, not by the dispatch floor.' },
      { text: '"Our per-mile pay is below other fleets in the area."', answer: 'HR or leadership', why: 'Pay scales are a leadership decision; operations can pass on the feedback with data.' },
      { text: '"The APU on my truck fails every winter."', answer: 'Maintenance', why: 'A repeat seasonal failure is an equipment problem for maintenance to fix before winter.' }
    ] } },
    { h: 'Plan the week' },
    { exercise: { type: 'choose', prompt: 'Two loads on Thursday. Driver Lee is promised home Friday 15:00; driver Ortiz is out until Monday. Load A delivers near Lee\'s home Friday 08:00. Load B goes 600 miles the other way. Who takes which?', options: [
      { text: 'Lee takes A, Ortiz takes B', correct: true, why: 'Load A ends Lee\'s week near home in time; Ortiz has days left for a long run.' },
      { text: 'Lee takes B, since it pays more and Lee has more experience', correct: false, why: 'B takes Lee 600 miles from home the day before a promised home time.' },
      { text: 'Ortiz takes A, so Lee gets a short Friday at the terminal', correct: false, why: 'This strands Lee away from home and gives Ortiz a short load with days to spare.' },
      { text: 'Book a partner carrier on A and keep Lee for B', correct: false, why: 'Paying a partner for the load that gets your own driver home wastes the plan.' }
    ] } },
    { h: 'Answer a resignation' },
    { exercise: { type: 'multi', prompt: 'A good driver says they\'re quitting because of missed home time. What belongs in your response? Select all that apply.', options: [
      { text: 'Look up each missed date and why it happened', correct: true, why: 'Facts show whether planning, customers or breakdowns caused the misses.' },
      { text: 'Fix the planning cause you find, and tell the driver what changed', correct: true, why: 'A visible change shows the driver it won\'t keep happening.' },
      { text: 'Commit to the next home date you can actually keep', correct: true, why: 'One kept promise rebuilds more trust than a big one.' },
      { text: 'Offer a one-time bonus and keep the plan the same', correct: false, why: 'The cause stays, so the driver will likely leave later anyway.' },
      { text: 'Tell them every driver has the same problem', correct: false, why: 'Dismissive, and it confirms the complaint instead of answering it.' },
      { text: 'Promise home every Friday from now on, whatever the freight', correct: false, why: 'A promise you can\'t plan for will be broken again.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Driver turnover is 30% on Board A and 70% on Board B. Both boards have the same freight and pay. What do you look at first?', o: ['Home time kept and call-backs on Board B', 'Which recruiting ads brought in Board B\'s drivers', 'The pay scale on Board B compared with Board A', 'Whether Board A\'s drivers are just more loyal'], a: 0, e: 'With the same freight and pay, the difference is likely how the board is run: home time kept and whether the dispatcher calls back. Pay is the same on both boards, ads don\'t explain why drivers leave after joining, and calling it loyalty skips finding the cause.' },
    { t: 'scenario', q: 'On Wednesday you see a driver\'s Friday home time will slip by 3 hours. When do you tell them?', o: ['Now, with the reason and any option to fix it', 'Friday morning, once the delay is certain', 'Thursday night, after trying to fix it quietly', 'When the driver asks about Friday'], a: 0, e: 'Telling early, with the reason and a choice, lets the driver plan and keeps trust. Waiting until Friday or Thursday night turns a small slip into a broken promise, and waiting for the driver to ask means they find out from someone else.' }
  ],
  takeaways: ['A driver quitting costs real money: an idle truck, recruiting, training and lost loads.', 'Plan home time backward from the home day, and say early when it slips.'],
  tips: ['When a plan slips, give the driver a choice, even a small one.'],
  mistakes: ['Hiding a slipping home time until the last day.']
});

/* from 03zzz9z3-audit-ops-expert.js */
restoreDepth('opsexpert.m2.l3', {
  minutes: 21,
  body: [
    { h: 'Why it matters' },
    `Freight fraud rarely looks like a crime at the time. It looks like a good rate, a busy broker or a carrier with a familiar name. When it works, the fleet hauls a load and is never paid, a thief picks up a load using your booking, or a payment goes to a criminal's bank account. Each one costs the full value, and stolen cargo can also cost you the customer.`,
    { h: 'What the records can and can\'t tell you' },
    { table: { head: ['Check', 'Where', 'What it tells you'], rows: [
      ['Broker authority is active', 'FMCSA\'s public registration records', 'The company is registered to broker freight'],
      ['Bond or trust fund in place', 'FMCSA\'s licensing and insurance record', 'Brokers must keep a $75,000 bond or trust fund (49 CFR 387.307); claims can be made against it if the broker doesn\'t pay'],
      ['Phone and email match the record', 'The record, then a call to the number on it', 'You are talking to the real company, not someone using its name'],
      ['Recent changes to contact details', 'The record\'s history', 'A new phone, email or address a few weeks ago is a warning sign'],
      ['Insurance on file', 'A call to the insurer, not only the certificate', 'The certificate is real and the policy is still active']
    ] } },
    { h: 'The verification call' },
    { tabs: [
      { label: 'The caller\'s contacts', body: [
        { dialog: [['Caller', 'This is Ridgeway Freight Brokers. Dallas to Denver, $3.80 a mile, has to roll in an hour.'], ['You', 'Great rate. Send the rate con to this email and we\'ll dispatch.']] },
        { ul: ['Uses the contact details the caller gave.', 'The time pressure decides, not the checks.'] }
      ] },
      { label: 'The record\'s contacts', body: [
        { dialog: [['You', 'Thanks. Before we book, I\'ll call you back on the number in your FMCSA record.'], ['Real broker (number on record)', 'Ridgeway here. We have no Dallas to Denver load today, and that email domain isn\'t ours.'], ['You', 'Thanks. I\'ll send you what we received for your fraud team, and our security team will report it.']] },
        { ul: ['Calls back on the number from the record, not the one given.', 'Makes the rush wait for the checks. A real load survives a ten-minute call.'] }
      ] }
    ] },
    { callout: { kind: 'warning', title: 'Common confusion: a real record doesn\'t prove a real caller', text: 'Identity thieves use the names and [[MC number|MC numbers]] of real, active brokers and carriers. The record can be perfect while the person on the phone is not that company. That is why the call-back goes to the number on the record, and why email domains are compared letter by letter: [[Lookalike domain|look-alike domains]] differ by one character.' } }
  ],
  practice: [
    { h: 'A change of bank details' },
    { exercise: { type: 'multi', prompt: 'A carrier you use often emails: "We changed banks, please update our payment details." Which steps are right? Select all that apply.', options: [
      { text: 'Call the carrier on the phone number you already have on file', correct: true, why: 'A number from your own records reaches the real company, not whoever sent the email.' },
      { text: 'Have a second person approve the change after the call', correct: true, why: 'A second approver stops one person under pressure from changing payments alone.' },
      { text: 'Hold payments to the new account until the change is confirmed', correct: true, why: 'A short delay costs little; a payment to a criminal\'s account is usually gone.' },
      { text: 'Reply to the email asking them to confirm', correct: false, why: 'If the email account is hacked, the reply goes straight to the fraudster.' },
      { text: 'Update it, since the email domain looks right', correct: false, why: 'Domains can be spoofed or copied with one letter changed; a look is not a check.' },
      { text: 'Ask for a voided check by email and treat that as proof', correct: false, why: 'A document sent by the same email channel can be forged as easily as the email.' }
    ] } },
    { h: 'Order the checks' },
    { exercise: { type: 'order', prompt: 'Put the checks on a new broker in order.', items: ['Look up the broker\'s authority and bond in FMCSA records', 'Compare the caller\'s phone and email with the record', 'Call back on the number from the record', 'Check payment history or references', 'Get a second approver before the first load'] } },
    { h: 'A change at pickup' },
    { exercise: { type: 'choose', prompt: 'The carrier you booked calls: "Another truck will pick up instead. Here\'s their driver\'s name; please send them the pickup number." What does this suggest?', options: [
      { text: 'Possible double brokering or theft: hold the pickup and verify', correct: true, why: 'A carrier handing your load to an unknown truck is a classic sign; verify before anything moves.' },
      { text: 'A normal swap: send the number so the load isn\'t late', correct: false, why: 'Sending the number lets an unknown truck collect your customer\'s freight.' },
      { text: 'A billing question for accounting to handle next week', correct: false, why: 'The risk is at pickup today, not in the invoice next week.' },
      { text: 'Nothing unusual, as long as the rate stays the same', correct: false, why: 'The rate isn\'t the risk; who collects the freight is.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A broker\'s FMCSA record shows its phone and email changed 10 days ago. Today it offers you a load well above market. What do you do?', o: ['Treat it as a warning sign and verify before booking', 'Book it, since the authority and bond are both still active', 'Book it, but ask for a shorter payment term', 'Decline any broker whose record has changed'], a: 0, e: 'Recently changed contact details plus a rate far above market match the identity-theft pattern, so verify through an older trusted contact or the company itself before booking. Active authority doesn\'t prove who is calling, shorter terms don\'t stop a fake broker, and many real companies update their records.' },
    { t: 'scenario', q: 'Sales wants a new customer set up today on net-30 terms so a big first load can move. Who approves it?', o: ['Credit checks, then a second approver', 'Sales alone, since they know the customer', 'Dispatch, since it books the load', 'The driver, after meeting the shipper at pickup'], a: 0, e: 'New partners and payment terms need checks and a second approver: fraud works when one person under time pressure can say yes alone. Sales and dispatch both want the load to move, and a driver at the dock can\'t check credit.' }
  ],
  takeaways: ['A real record doesn\'t prove a real caller: call back on the number of record.', 'Brokers must keep a $75,000 bond or trust fund; check it is active.'],
  tips: ['Keep partners\' known contact details on file so any change stands out.'],
  mistakes: ['Verifying a caller with the phone number or email they gave you.']
});

/* from 03zzz9z3-audit-ops-expert.js */
restoreDepth('opsexpert.m3.l1', {
  minutes: 21,
  body: [
    { h: 'Why it matters' },
    `Trucking runs on thin margins. At an [[Operating ratio|operating ratio]] of 95%, a fleet keeps 5 cents of each revenue dollar as operating profit. A cost increase of 2 cents per revenue dollar that nobody notices for a quarter wipes out 40% of that profit. KPIs are how you notice it in week three instead of at year-end.`,
    { h: 'Worked example: two numbers that disagree' },
    { table: { head: ['', 'Last quarter', 'This quarter'], rows: [
      ['Revenue per loaded mile', '$2.50', '$2.65'],
      ['Loaded miles per truck per week', '2,000', '1,700'],
      ['Revenue per truck per week', '$5,000', '$4,505'],
      ['Operating ratio', '94%', '99%']
    ] } },
    `Revenue per mile went up 6%, so the rate story looks good. But each truck ran 300 fewer loaded miles a week, so it earned $495 less a week while its fixed costs stayed the same. The operating ratio caught it; the split shows why: utilization, not price.`,
    { h: 'Presenting the numbers' },
    { tabs: [
      { label: 'A list of numbers', body: [
        { dialog: [['Manager', 'Operating ratio was 99%. Revenue per mile was up. Fuel was up. Empty miles were 14%. Any questions?'], ['Director', 'So is that good or bad? And what are you doing about it?']] },
        { ul: ['Numbers with no trend, cause or action.', 'The director has to do the thinking.'] }
      ] },
      { label: 'Trend, cause, action', body: [
        { dialog: [['Manager', 'Operating ratio rose from 94% to 99%. The cause is utilization: loaded miles per truck fell from 2,000 to 1,700 a week, mainly 9 trucks without drivers and longer waits at two receivers.'], ['Manager', 'Actions: recruiting aims to seat 6 trucks by March 31, and we start charging detention at both receivers next month. I\'ll report miles per truck weekly.'], ['Director', 'Clear. Go ahead.']] },
        { ul: ['Trend, cause, action, owner and date.', 'One number leads to the next until the fix is clear.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: operating ratio versus margin', text: 'They are two views of the same thing. An operating ratio of 92% is an operating margin of 8%. Lower ratio is better; higher margin is better. Mixing them in a report ("our ratio improved to 8%") confuses everyone, so pick one and label it.' } }
  ],
  practice: [
    { h: 'Calculate' },
    { exercise: { type: 'extract', sourceLabel: 'Q2 results (fictional)', source: 'Operating revenue: $3,200,000\nOperating expenses: $3,040,000\nTotal miles: 1,280,000', fields: [
      { label: 'Operating ratio (%)', accept: ['95', '95%'] },
      { label: 'Operating margin (%)', accept: ['5', '5%'] },
      { label: 'Operating profit per total mile ($)', accept: ['0.125', '.125', '0.13', '$0.125'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '$3,040,000 ÷ $3,200,000 = 0.95, so 95%. Margin 100% − 95% = 5%. Operating profit $160,000 ÷ 1,280,000 miles = $0.125 a mile.' }] },
    { h: 'Which number shows it first?' },
    { exercise: { type: 'classify', prompt: 'Which KPI shows each problem first?', categories: ['Operating ratio', 'Empty mile %', 'On-time %', 'Revenue per truck per week'], items: [
      { text: 'Trucks deliver in Phoenix and drive home with nothing', answer: 'Empty mile %', why: 'Miles run with no freight raise the empty share directly.' },
      { text: 'Ten trucks have no drivers for a month', answer: 'Revenue per truck per week', why: 'Unseated trucks earn nothing, so average revenue per truck falls.' },
      { text: 'A receiver\'s new check-in process makes drivers miss appointments', answer: 'On-time %', why: 'Missed appointments show up in on-time before anywhere else.' },
      { text: 'Insurance renewal adds 3 cents per revenue dollar across the business', answer: 'Operating ratio', why: 'A cost rise spread over the whole business moves the ratio of costs to revenue.' },
      { text: 'Trucks wait 5 hours at docks, so each runs fewer loads a week', answer: 'Revenue per truck per week', why: 'Waiting hours cut the loads, and so the revenue, each truck brings in.' },
      { text: 'Fuel surcharge recovery lags a sudden diesel spike', answer: 'Operating ratio', why: 'Costs rise faster than revenue, so the ratio climbs even if miles and rates look normal.' }
    ] } },
    { h: 'Fix the report' },
    { exercise: { type: 'choose', prompt: 'Your KPI report has 28 measures. Leadership reads nothing past the first page. What do you do?', options: [
      { text: 'Keep 6–8 core KPIs with owners and targets up front; move the rest to an appendix', correct: true, why: 'A short set with owners gets read and acted on; detail stays available.' },
      { text: 'Shrink the font so all 28 fit on one page', correct: false, why: 'Still 28 numbers with no story; the problem was too many, not the layout.' },
      { text: 'Send all 28 daily so problems show sooner', correct: false, why: 'More often doesn\'t mean read; it spreads the same noise faster.' },
      { text: 'Drop the operating ratio, since leaders already know it', correct: false, why: 'It is the one number that sums up the operation; keep it at the top.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Operating ratio rose from 93% to 97% while revenue per mile stayed flat. Which split helps most first?', o: ['Cost per mile by line item, and miles per truck', 'Revenue per mile by customer, since rates set it', 'Driver names on the boards with the most late loads', 'The ratio by month for the last five years'], a: 0, e: 'With rates flat, the ratio rose because costs per mile rose or each truck ran fewer miles against fixed costs, so split those. Rates didn\'t move, late loads by driver don\'t explain a cost ratio, and a five-year history shows a trend but not this cause.' },
    { t: 'scenario', q: 'Fleet A has a 91% operating ratio on $10M revenue. Fleet B has 96% on $30M. Which made more operating profit?', o: ['Fleet B: $1.2M against Fleet A\'s $0.9M', 'Fleet A, since a lower ratio always means more profit', 'They made the same, since the ratio evens out size', 'Fleet B, since its ratio is the higher one'], a: 0, e: 'Profit = revenue × (1 − operating ratio): A makes $10M × 9% = $0.9M, B makes $30M × 4% = $1.2M. A is more efficient, but B earns more dollars. The ratio compares efficiency, not size, and a higher ratio is never good in itself.' }
  ],
  takeaways: ['Operating margin = 100% − operating ratio; a lower ratio is better.', 'When the ratio moves, split it: rate, cost per mile, miles per truck.'],
  tips: ['Report each KPI as trend, cause, action, owner and date.'],
  mistakes: ['Celebrating a higher rate per mile while miles per truck fall.']
});

/* from 03zzz9z3-audit-ops-expert.js */
restoreDepth('opsexpert.m3.l2', {
  minutes: 20,
  body: [
    { h: 'Why it matters' },
    `Every report in this course, from cost per mile to on-time, is only as good as the data behind it. Bad data rarely shows as an error. It shows as a confident number that is wrong: an on-time rate that leaves out a third of loads, a truck that looks available while it sits in the shop, detention never billed because nobody recorded the arrival time.`,
    { h: 'Follow one load through the systems' },
    { ig: 'process', icon: 'monitor', title: 'One load, five data handoffs', items: [
      { icon: 'file', t: 'Order in the TMS', d: 'Customer, rate, stops, appointments' },
      { icon: 'truck', t: 'Assign a unit', d: 'Available per the maintenance system' },
      { icon: 'pin', t: 'Arrival and departure', d: 'Geofence times from telematics' },
      { icon: 'clipboard', t: 'Documents', d: 'BOL, POD and receipts scanned' },
      { icon: 'dollar', t: 'Invoice', d: 'Line haul, fuel surcharge, accessorials' }
    ], note: 'A gap at any step shows up later as a wrong KPI or a lost charge.' },
    { h: 'Worked example: the missing stop times' },
    `A fleet's on-time report shows 96%. A data check finds that 30% of loads have no arrival time, and the report quietly leaves them out. When a planner fills the gaps from geofence records, on-time drops to 88%, and 41 loads had waits long enough for detention that was never billed. At $75 an hour for an average of 2 billable hours, that is $6,150 left unbilled in one month.`,
    { tabs: [
      { label: 'A reminder', body: [
        { dialog: [['Planner', 'Stop times are missing on a third of loads again.'], ['Manager', 'Send everyone a reminder to enter them.']] },
        { ul: ['A reminder asks people to remember; next month the gap is back.', 'No cause found, no owner, no check.'] }
      ] },
      { label: 'A process fix', body: [
        { dialog: [['Planner', 'Stop times are missing on a third of loads, mostly drop-and-hook stops where drivers don\'t send an arrival message.'], ['Manager', 'Then let\'s not rely on the message. Can geofences record arrival and departure at those customers?'], ['Planner', 'Yes. 14 sites need a geofence drawn.'], ['Manager', 'You own it: draw them this week, and the weekly exceptions report will show whether the gaps close.']] },
        { ul: ['Finds where the gap starts.', 'Changes the process, names an owner and checks the result.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: "the new system will fix it"', text: 'A new TMS or integration doesn\'t clean data by itself; it copies whatever goes in. Before connecting systems, agree one unit number format, one name per customer account and who owns each field. Then the integration moves good data instead of spreading bad data faster.' } }
  ],
  practice: [
    { h: 'Source of truth' },
    { exercise: { type: 'classify', prompt: 'Which system should be the source of truth for each fact?', categories: ['TMS', 'ELD and telematics', 'Maintenance system'], items: [
      { text: 'The rate agreed for load 51877', answer: 'TMS', why: 'Rates and loads are commercial data, which the TMS owns.' },
      { text: 'When the truck crossed the receiver\'s geofence', answer: 'ELD and telematics', why: 'Location and arrival times come from the truck\'s own devices.' },
      { text: 'Whether unit 4512 is in the shop today', answer: 'Maintenance system', why: 'Shop status lives with maintenance and should feed planning.' },
      { text: 'How many driving hours the driver has left today', answer: 'ELD and telematics', why: 'Hours of service are recorded by the ELD.' },
      { text: 'The detention charge on the invoice', answer: 'TMS', why: 'Charges and invoices are billed from the TMS, using times the devices recorded.' },
      { text: 'The date of unit 3301\'s next PM', answer: 'Maintenance system', why: 'PM schedules are kept by maintenance, by unit.' }
    ] } },
    { h: 'Fix a wrong report' },
    { exercise: { type: 'order', prompt: 'A report shows the wrong on-time rate. Put the data fix in order.', items: ['Find which records are wrong or missing', 'Trace where in the process the gap starts', 'Change the process or capture so it can\'t recur', 'Name an owner and a weekly exceptions check', 'Re-run the report and compare'] } },
    { h: 'Set the billing rule' },
    { exercise: { type: 'choose', prompt: 'Billing wants to invoice at delivery. At that point 20% of loads still lack a POD or lumper receipt. What rule do you set?', options: [
      { text: 'Invoice when the load file is complete, and chase missing papers within 24 hours', correct: true, why: 'Complete files get paid without disputes, and a 24-hour chase keeps cash moving.' },
      { text: 'Invoice at delivery and send the papers when they turn up', correct: false, why: 'Brokers often reject or short-pay invoices without a POD, and receipts get lost.' },
      { text: 'Invoice at the end of the month for every load at once', correct: false, why: 'Waiting a month delays cash without fixing the missing papers.' },
      { text: 'Leave accessorials off invoices to avoid disputes', correct: false, why: 'That gives away detention and lumper money the fleet earned.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Your on-time KPI is 96%, but 30% of loads have no arrival time recorded. What is the honest read?', o: ['The real rate is unknown until the gaps are filled', 'It\'s 96%, since the missing loads were most likely on time', 'It\'s about 67%, counting every missing load as late', 'It\'s fine, since 70% of loads is a large sample'], a: 0, e: 'Loads with no arrival time aren\'t a random sample: they cluster at certain customers and stops, so the real rate can\'t be read from the rest. Assuming they were on time or late are both guesses, and a large sample doesn\'t help when the missing part is different.' },
    { t: 'scenario', q: 'Planning keeps assigning trucks that are in the shop, though both systems now use the same unit numbers. What is the next fix?', o: ['Feed shop status into planning automatically or daily', 'Ask drivers to text dispatch whenever their truck goes in the shop', 'Add a spare truck to every load as a backup', 'Tell planners to call the shop before each load'], a: 0, e: 'Matching unit numbers lets the systems talk; now the shop status must actually reach planning. Driver texts and phone calls depend on someone remembering, and a spare truck on every load hides the gap at a high cost.' }
  ],
  takeaways: ['Bad data shows up as a confident wrong number, not as an error.', 'Fix the capture step, give the field an owner, then check with an exceptions report.'],
  tips: ['Draw geofences for every regular customer so arrival times record themselves.'],
  mistakes: ['Reporting KPIs that silently drop records with missing data.']
});

/* from 03zzz9z3-audit-ops-expert.js */
restoreDepth('opsexpert.m4.l1', {
  minutes: 23,
  body: [
    { h: 'Why it matters' },
    `An RFP award sets a year of work in one afternoon. Bid a lane 10 cents a mile too low on 5 loads a week of 600 miles, and the fleet loses $15,600 over the year on that lane alone, with no chance to reprice until the next RFP. Bid too high everywhere and you win nothing. The skill is knowing your cost on each lane and what each lane does to the rest of the network.`,
    { h: 'Terms that hide cost' },
    { ig: 'table', icon: 'file', title: 'Reading an RFP for hidden cost', head: ['Term', 'Hidden cost', 'What to do'], rows: [
      ['Net 60 payment', 'You pay drivers and fuel two months before you are paid', 'Price it, or ask for shorter terms'],
      ['Accept 95% of tenders', 'Trucks held back for this customer', 'Bid only volume you can cover'],
      ['Drop trailers at the shipper', 'Trailers tied up full time', 'Count and price the trailers'],
      ['Fines for late loads', 'Spare capacity needed', 'Price the buffer or negotiate the fine'],
      ['Detention after 3 hours free', 'Unpaid waiting', 'Ask for 2 hours free and a fair hourly rate']
    ], note: 'A rate that looks fine can lose money once these are counted.' },
    `Payment terms are the easiest to miss. At [[Net terms|net 60]] the fleet pays drivers weekly and buys fuel daily, then waits two months for the money. If borrowing costs 9% a year, waiting 60 days instead of 30 on a $1,000 invoice costs about $7.40, on every load, all year.`,
    { h: 'Worked example: pricing one lane' },
    { table: { head: ['Step', 'Number'], rows: [
      ['Loaded miles per trip', '600'],
      ['Empty miles to the next reload', '90'],
      ['Cost per mile', '$2.10'],
      ['Cost per trip (690 × $2.10)', '$1,449'],
      ['Price for a 12% margin ($1,449 ÷ 0.88)', '$1,647'],
      ['Bid per loaded mile ($1,647 ÷ 600)', 'about $2.74']
    ] } },
    `Then check the market. If the lane usually pays $2.55 to $2.65, a $2.74 bid will likely lose. Either the lane needs a backhaul that cuts the 90 empty miles, or it isn't a lane for this fleet. Bidding $2.60 to win means accepting a margin of about 4%, and that should be a decision, not an accident.`,
    { h: 'Answering the shipper' },
    { tabs: [
      { label: 'Yes to everything', body: [
        { dialog: [['Shipper', 'We\'d like you on all 12 lanes, 40 loads a week.'], ['Sales', 'Yes, we\'ll take them all at your target rates.']] },
        { ul: ['No check of cost, capacity or network fit.', 'A "yes" that turns into rejected tenders by month two.'] }
      ] },
      { label: 'A lane-by-lane answer', body: [
        { dialog: [['Shipper', 'We\'d like you on all 12 lanes, 40 loads a week.'], ['Operations', 'We priced each lane. Seven fit our network, and we can cover 22 loads a week on them at the attached rates. Two more work at your target if you can add the Charlotte backhaul. Three we\'ll pass on; we\'d strand trucks there.'], ['Shipper', 'That\'s clear. Send the lane sheet.']] },
        { ul: ['Bids what the fleet can cover, priced lane by lane.', 'Turns a weak lane into an offer instead of a loss.'] }
      ] }
    ] }
  ],
  practice: [
    { h: 'Price an RFP lane' },
    { exercise: { type: 'extract', sourceLabel: 'RFP lane (fictional)', source: 'Loaded miles: 500\nEmpty miles to reload: 100\nCost per mile: $2.00\nTarget margin: 10% of price', fields: [
      { label: 'Cost per trip ($)', accept: ['1200', '1,200'] },
      { label: 'Price per trip ($)', accept: ['1333', '1,333', '1333.33', '1,333.33'] },
      { label: 'Bid per loaded mile ($)', accept: ['2.67', '2.666', '2.6667'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '600 total miles × $2.00 = $1,200. A 10% margin of price means price = $1,200 ÷ 0.90 ≈ $1,333. Per loaded mile: $1,333 ÷ 500 ≈ $2.67.' }] },
    { h: 'Spot the hidden costs' },
    { exercise: { type: 'multi', prompt: 'Which RFP terms change your cost even when the rate looks fine? Select all that apply.', options: [
      { text: 'Net 75 payment terms', correct: true, why: 'You fund two and a half months of fuel and pay before the money comes in.' },
      { text: 'Carrier keeps 4 empty trailers at the shipper', correct: true, why: 'Four trailers tied up full time are a cost you must price.' },
      { text: 'Fines for any load more than 30 minutes late', correct: true, why: 'Strict service rules need spare trucks, which cost money.' },
      { text: 'Detention free time of 4 hours', correct: true, why: 'Long free time means more unpaid waiting on every load.' },
      { text: 'Rates quoted per loaded mile rather than per load', correct: false, why: 'Just a unit; you convert it and price it directly.' },
      { text: 'A fuel table at a $1.25 base and 6.0 MPG that matches your fleet', correct: false, why: 'A table that matches your real MPG shares fuel risk fairly.' }
    ] } },
    { h: 'Decide' },
    { exercise: { type: 'choose', prompt: 'An RFP lane would likely win at $2.55. Your break-even is $2.62, and the lane strands trucks in a weak market. What do you do?', options: [
      { text: 'Pass, or bid above break-even and ask for a backhaul to pair with it', correct: true, why: 'Below break-even every load loses; a backhaul is the only thing that changes the math.' },
      { text: 'Bid $2.55 to win, then cut costs on the lane later', correct: false, why: 'The empty miles are the cost, and they don\'t go away after the award.' },
      { text: 'Bid $2.55 and plan to raise the rate mid-year', correct: false, why: 'Contract rates are fixed for the term; mid-year increases rarely happen.' },
      { text: 'Bid $3.20 to be safe on cost', correct: false, why: 'Far above market loses the lane and tells the shipper you didn\'t price it.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'An RFP lane is 400 loaded miles plus 100 empty. Your cost is $2.00 a mile and you want a 10% margin on price. What is the bid per loaded mile?', o: ['$2.78', '$2.50', '$2.75', '$2.20'], a: 0, e: 'Cost per trip is 500 × $2.00 = $1,000. A 10% margin on price means $1,000 ÷ 0.90 ≈ $1,111, and $1,111 ÷ 400 ≈ $2.78. $2.50 has no margin, $2.75 adds 10% to cost instead of taking 10% of price, and $2.20 forgets the empty miles.' },
    { t: 'scenario', q: 'A shipper offers 30 loads a week, and you can cover 18. The RFP says carriers must accept 95% of tenders. What is the sound bid?', o: ['Bid 18 loads a week and say so in the bid', 'Bid 30 and hire drivers once the lane is won', 'Bid 30 at a lower rate to make the award likely', 'Skip it, since you can\'t cover the whole lane'], a: 0, e: 'Bid what your seated trucks can cover: under a 95% tender rule, winning 30 you can\'t run means rejected tenders and a lost customer. Hiring takes weeks, a lower rate makes it worse, and shippers routinely split lanes between carriers.' }
  ],
  takeaways: ['Price each RFP lane from its full trip cost, then check it against the market.', 'Payment terms, tender rules, trailer pools and fines are costs: price them.'],
  tips: ['Return a lane sheet: yes, yes with conditions, or no, with a reason for each.'],
  mistakes: ['Bidding every lane at the shipper\'s target rate to win the award.']
});

/* from 03zzz9z3-audit-ops-expert.js */
restoreDepth('opsexpert.m4.l2', {
  minutes: 22,
  body: [
    { h: 'Why it matters' },
    `The model decides who carries the risk when freight changes. In one-way work the fleet carries the risk of empty miles and rate swings. In dedicated work the customer usually pays for the trucks whether it uses them or not, but the fleet carries the risk of losing the whole account at once. In brokerage the fleet owns no trucks for those loads but carries the risk of a partner carrier failing, or being a fraud.`,
    { ig: 'versus', watchLabel: 'Watch for', icon: 'briefcase', title: 'Three models, three risks', items: [
      { t: 'One-way', sub: 'Trucks go where the loads go.', facts: [['Paid', 'Per load or per mile'], ['Empty miles', 'The carrier\'s problem']], watch: 'Rates swing with the market.' },
      { t: 'Dedicated', sub: 'Trucks and drivers assigned to one customer.', facts: [['Paid', 'Often a fixed weekly charge per truck plus a per-mile rate'], ['Empty miles', 'Usually built into the price']], watch: 'Losing the account idles the trucks.' },
      { t: 'Brokerage', sub: 'Another carrier hauls; you earn the difference.', facts: [['Paid', 'Shipper rate minus carrier rate'], ['Needs', 'Broker authority and a $75,000 bond or trust fund']], watch: 'Carrier vetting and service control.' }
    ], key: 'Choose the model by who should carry which risk, then price that risk.' },
    { h: 'Worked example: margin per load, two models' },
    { table: { head: ['', 'Own truck (one-way)', 'Brokered load'], rows: [
      ['Customer pays', '$2,000', '$2,000'],
      ['Direct cost', 'Truck and driver: $1,780', 'Partner carrier: $1,720'],
      ['Margin per load', '$220 (11%)', '$280 (14%)'],
      ['Still to pay from that margin', 'Little: the cost per mile already includes overhead', 'Brokerage staff, carrier vetting, claims, and paying carriers before the shipper pays you']
    ] } },
    `The brokered load shows the bigger margin on paper, but it carries costs the truck doesn't: the people who find and vet carriers, the fraud and claims risk, and cash paid to carriers weeks before the shipper pays. Compare models on the profit left after their own costs, not on the load margin alone.`,
    { h: 'A customer asks for dedicated' },
    { tabs: [
      { label: 'Priced like one-way', body: [
        { dialog: [['Customer', 'We want 10 dedicated trucks for three years.'], ['Sales', 'Great, we\'ll do it at the same per-mile rate we charge on one-way.']] },
        { ul: ['A per-mile price leaves the fleet unpaid in the customer\'s slow weeks.', 'Nothing about what happens when the account ends.'] }
      ] },
      { label: 'Priced as dedicated', body: [
        { dialog: [['Operations', 'For dedicated we price a weekly fixed charge per truck plus a per-mile rate, so the trucks you reserve are paid for in a slow week.'], ['Operations', 'On a three-year term we\'d want notice and a wind-down period if volumes change. This account would be about 25% of our revenue, so we\'ll keep growing our one-way network alongside it.'], ['Customer', 'Fair. Send the proposal.']] },
        { ul: ['Prices the trucks being held for the customer.', 'Plans for the account\'s end on day one.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: power-only is not brokerage', text: 'In [[Power-only|power-only]] work your tractor and driver pull a trailer owned by the customer or a trailer pool. You are still the carrier; you just don\'t supply the trailer. Brokerage means another carrier hauls the load and you arrange it, which needs broker authority of its own.' } }
  ],
  practice: [
    { h: 'Whose risk?' },
    { exercise: { type: 'classify', prompt: 'Which model carries each risk most?', categories: ['One-way', 'Dedicated', 'Brokerage'], items: [
      { text: 'Market rates drop 15% in a soft month', answer: 'One-way', why: 'One-way loads are priced at the market, so falling rates hit revenue directly.' },
      { text: 'The one customer closes its distribution center', answer: 'Dedicated', why: 'All the trucks on the account lose their work at once.' },
      { text: 'A partner carrier never shows up for the pickup', answer: 'Brokerage', why: 'You promised the load but someone else controls the truck.' },
      { text: 'Trucks deliver in a weak market and run 300 miles empty', answer: 'One-way', why: 'Trucks follow the freight, so weak markets mean empty miles you pay for.' },
      { text: 'A partner carrier is using a stolen identity', answer: 'Brokerage', why: 'Vetting carriers is the broker\'s job, and fraud lands on the broker.' },
      { text: 'The customer\'s volume drops but its drivers still expect their routes', answer: 'Dedicated', why: 'Dedicated drivers and trucks sit idle unless the contract pays for them anyway.' }
    ] } },
    { h: 'Concentration' },
    { exercise: { type: 'extract', sourceLabel: 'Revenue by customer (fictional)', source: 'Total revenue: $24,000,000\nLargest customer: $7,200,000\nSecond customer: $3,600,000', fields: [
      { label: 'Largest customer\'s share (%)', accept: ['30', '30%'] },
      { label: 'Top two customers\' share (%)', accept: ['45', '45%'] }
    ] } },
    { h: 'Decide' },
    { exercise: { type: 'choose', prompt: 'Your fleet caps any one customer at 20% of revenue. Your dedicated account is at 28% and asks for 5 more trucks. What do you do?', options: [
      { text: 'Take it to leadership with a plan to grow other accounts or price the extra risk', correct: true, why: 'The cap is a leadership rule; an exception needs their decision and a plan to reduce the risk.' },
      { text: 'Add the trucks, since a bigger account is good news', correct: false, why: 'It deepens the exact risk the cap exists to limit.' },
      { text: 'Refuse and cut the account back to 20% at once', correct: false, why: 'Cutting a large customer suddenly can lose the account and the revenue.' },
      { text: 'Add the trucks quietly so the rule doesn\'t block it', correct: false, why: 'Hiding a breach of a leadership rule removes the check it was meant to give.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A dedicated customer pays $2.40 a mile with no fixed charge. Its volume falls 30% for two months. What happens to the fleet?', o: ['Trucks stay assigned but earn 30% less', 'Nothing, since dedicated revenue is guaranteed', 'The customer pays for the unused trucks anyway', 'Drivers move to one-way loads at once by contract'], a: 0, e: 'With a per-mile price only, fewer miles means less revenue while the trucks and drivers stay reserved. That is why dedicated is usually priced with a weekly fixed charge per truck. Revenue isn\'t guaranteed without it, the customer pays nothing extra, and drivers don\'t move automatically.' },
    { t: 'scenario', q: 'Sales wants to broker overflow loads for a top customer. What must be in place first?', o: ['Broker authority, a $75,000 bond and carrier vetting', 'A spare trailer ready for each brokered load', 'A signed letter from each partner carrier\'s driver', 'Our own insurance extended to cover each partner carrier\'s trucks'], a: 0, e: 'Brokering needs broker registration with FMCSA, a $75,000 bond or trust fund (49 CFR 387.307) and a process to vet carriers. The partner carrier brings its own trailer and insurance, and its drivers don\'t sign anything with you.' }
  ],
  takeaways: ['Each model shifts a different risk: the market, one customer, or a partner.', 'Compare models on profit after their own costs, not on load margin alone.'],
  tips: ['Price dedicated with a fixed weekly charge per truck plus a per-mile rate.'],
  mistakes: ['Pricing dedicated work per mile only, so the customer\'s slow weeks cost you.']
});

/* from 03zzz9z3-audit-ops-expert.js */
restoreDepth('opsexpert.m4.l3', {
  minutes: 23,
  body: [
    { h: 'Why it matters' },
    `Insurers price a fleet on its record: crashes, claims, safety results and how incidents were handled. A few bad years follow the fleet to every renewal through its [[Loss run|loss runs]], the claims history insurers ask to see. Operations writes much of that record: who is dispatched, how tight schedules are, whether seals and photos are checked, and how fast a claim is answered.`,
    { h: 'Cargo claims: the clock and the defenses' },
    { table: { head: ['Point', 'What applies'], rows: [
      ['Time to file a claim', 'A carrier may not set less than 9 months for filing a claim (49 U.S.C. 14706(e))'],
      ['Time to sue after a denial', 'At least 2 years from the carrier\'s written notice that it disallowed the claim (14706(e))'],
      ['Who must prove what', 'The claimant shows the freight was handed over in good condition and arrived damaged or short, and the amount'],
      ['Carrier defenses', 'The damage was caused by the shipper, an act of God, a public enemy, public authority or the nature of the goods; proof comes from documents']
    ] } },
    { h: 'Worked example: the same claim, with and without documents' },
    { tabs: [
      { label: 'No documents', body: [
        { dialog: [['Receiver', 'Four pallets arrived crushed. We\'re claiming $12,400.'], ['Claims', 'Driver, what did the freight look like at pickup?'], ['Driver', 'I didn\'t see it loaded, and I didn\'t take any photos.']] },
        { ul: ['No notes on the BOL, no seal record, no photos.', 'The carrier is likely to pay most or all of the claim.'] }
      ] },
      { label: 'Documents', body: [
        { dialog: [['Receiver', 'Four pallets arrived crushed. We\'re claiming $12,400.'], ['Claims', 'Our BOL says "shipper load and count": the driver never saw the freight loaded. Seal 4471902 was intact at delivery, and your receiving clerk signed for it. The driver photographed the sealed doors at both ends.'], ['Receiver', 'Then we\'ll take it up with the shipper.']] },
        { ul: ['An intact seal and a "shipper load and count" note point back to how the trailer was loaded.', 'A minute of photos and notes saved $12,400.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: a bigger deductible means cheaper insurance?', text: 'A higher deductible or self-insured retention lowers the premium, but the fleet then pays every small claim itself. That only works if operations keeps small claims rare. Leadership and the insurance broker decide coverage; operations brings the claims data that shows what the fleet can carry.' } }
  ],
  practice: [
    { h: 'Which coverage pays?' },
    { exercise: { type: 'classify', prompt: 'Which coverage responds to each event?', categories: ['Auto liability', 'Cargo', 'Physical damage', 'Workers\' compensation'], items: [
      { text: 'Your trailer swings into a parked car and dents it', answer: 'Auto liability', why: 'Damage to someone else\'s property caused by your truck is auto liability.' },
      { text: 'Frozen food spoils when the reefer fails', answer: 'Cargo', why: 'Loss of the freight itself is a cargo claim.' },
      { text: 'Your tractor\'s hood and windshield are damaged by a deer', answer: 'Physical damage', why: 'Damage to your own equipment is covered by physical damage.' },
      { text: 'An employee driver hurts their back unloading', answer: 'Workers\' compensation', why: 'Injuries to your own employees at work fall under workers\' compensation.' },
      { text: 'Your driver rear-ends a pickup and injures its driver', answer: 'Auto liability', why: 'Injury to other people caused by your truck is auto liability.' },
      { text: 'Pallets tip over in transit and boxes are crushed', answer: 'Cargo', why: 'Damaged freight is a cargo claim, defended with loading and securement records.' }
    ] } },
    { h: 'Handle a damage report' },
    { exercise: { type: 'order', prompt: 'A receiver calls: 6 cartons damaged. Put the carrier\'s steps in order.', items: ['Ask the driver to note the damage on the delivery receipt and photograph it', 'Collect the BOL, seal numbers and pickup photos', 'Ask for the claim in writing with the amount', 'Investigate the cause and decide with the claims team', 'Review the cause at the monthly claims meeting'] } },
    { h: 'Find the fix' },
    { exercise: { type: 'choose', prompt: 'Cargo claims rose 40% this year. 70% of them are reefer temperature claims on one customer\'s loads. What is the best operations fix?', options: [
      { text: 'Check the pre-cool and setpoint steps on that customer\'s loads and fix the procedure', correct: true, why: 'A cluster on one customer points to a process gap you can find and close.' },
      { text: 'Raise the cargo deductible to save on the premium', correct: false, why: 'The fleet would pay more of the same claims itself; the cause stays.' },
      { text: 'Stop hauling reefer freight altogether', correct: false, why: 'Gives up the business instead of fixing one customer\'s process.' },
      { text: 'Ask drivers to be more careful with reefers', correct: false, why: 'Vague advice doesn\'t change the steps that cause the claims.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A shipper files a cargo claim 7 months after delivery. Your bill of lading terms say claims must be filed within 60 days. What applies?', o: ['It\'s in time: carriers can\'t set less than 9 months', 'It\'s late: the 60-day term on the bill of lading controls', 'It\'s late: federal law gives 6 months to file', 'It\'s in time: there is no deadline for cargo claims'], a: 0, e: 'Under 49 U.S.C. 14706(e) a carrier may not set less than 9 months for filing a claim, so a 60-day term can\'t cut it shorter. There is no 6-month federal limit, and there is a deadline: the carrier may set one of 9 months or more.' },
    { t: 'scenario', q: 'Premiums rose 18% at renewal. The insurer points to 3 rear-end crashes on one dedicated lane with tight appointments. What does operations do?', o: ['Re-plan that lane\'s schedule with safety', 'Switch insurers to find a lower premium', 'Raise the deductible and keep the lane as is', 'Retrain the three drivers involved'], a: 0, e: 'Crashes clustered on a tight-schedule lane point to the plan pushing drivers. Re-planning with safety fixes the cause. A new insurer sees the same loss runs, a higher deductible leaves the cause in place, and retraining three drivers misses the schedule the next driver gets.' }
  ],
  takeaways: ['Loss runs follow the fleet to every renewal, and operations writes much of them.', 'Carriers can\'t set less than 9 months to file a cargo claim, or less than 2 years to sue after a denial.'],
  tips: ['Photograph the sealed doors and the seal number at pickup and delivery on every load.'],
  mistakes: ['Treating claims as the insurer\'s job instead of a cause to fix.']
});

/* from 03zzz9z3-audit-ops-expert.js */
restoreDepth('opsexpert.m4.l4', {
  minutes: 22,
  body: [
    { h: 'Why it matters' },
    `The budget is the promise operations makes to the rest of the company: this many trucks running, this many miles, this much revenue at this cost. Finance plans cash, loans and hiring on it. A budget built on hopes, with every truck seated and every lane full, looks good in December and becomes a cash problem by March.`,
    { h: 'Worked example: one month, budget against actual' },
    `Budget: 60 seated trucks × 8,000 loaded miles × $2.50 = $1,200,000. Actual: 55 seated trucks ran 7,600 loaded miles each at $2.55 = $1,065,900. Revenue missed by $134,100 (11%).`,
    { ig: 'waterfall', icon: 'bar', title: 'Where the revenue miss came from (example)', fmt: '$', items: [
      { l: 'Budget', v: 1200000, type: 'start' },
      { l: '5 trucks unseated', v: -100000, tone: 'critical' },
      { l: '400 fewer miles per truck', v: -55000, tone: 'critical' },
      { l: 'Better rate', v: 20900, tone: 'success' },
      { l: 'Actual', v: 1065900, type: 'total' }
    ], note: 'Unseated trucks: 5 × 8,000 × $2.50. Fewer miles: 55 × 400 × $2.50. Rate: 418,000 miles × $0.05.' },
    `"Revenue was down 11%" tells leadership nothing to do. The split says: recruit to seat 5 trucks, and find out why each seated truck ran 400 fewer miles (here, waiting at two new customers). Rates actually helped.`,
    { h: 'Forecast a range' },
    { table: { head: ['Case', 'Seated trucks', 'Loaded miles per truck per month', 'Revenue at $2.50'], rows: [
      ['Low', '54', '7,600', '$1,026,000'],
      ['Expected', '57', '7,900', '$1,125,750'],
      ['High', '60', '8,200', '$1,230,000']
    ] } },
    `Each case gets a plan. At the low end: which costs you cut first and which customers get priority. At the high end: where partner carriers or extra hires come from. A single number gives leadership nothing to prepare with.`,
    { h: 'Explaining a variance' },
    { tabs: [
      { label: 'Vague', body: [
        { dialog: [['CFO', 'Why are we $134,000 short this month?'], ['Operations', 'The market was soft and a few things didn\'t go our way.']] },
        { ul: ['No cause anyone can act on.', 'Sounds like nothing can be done.'] }
      ] },
      { label: 'Operational', body: [
        { dialog: [['Operations', 'Three causes. Five trucks had no drivers all month: $100,000. Seated trucks ran 400 fewer loaded miles each, mostly waiting at two new customers: $55,000. Rates beat budget and gave back $20,900.'], ['Operations', 'Recruiting has four drivers starting this month, and we add detention terms at both customers next month.'], ['CFO', 'So the fix is people and waiting time, not price. Send me the seated count weekly.']] },
        { ul: ['Each cause in dollars, each with an action.', 'Leadership knows what to watch.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: budget versus forecast', text: 'The budget is set once and stays as the yardstick for the year. The forecast is updated each month with what you now know. Rewriting the budget to match a bad month hides the variance; keep the budget and update the forecast.' } }
  ],
  practice: [
    { h: 'Build a revenue line' },
    { exercise: { type: 'extract', sourceLabel: 'Budget inputs (fictional)', source: 'Seated trucks: 40\nLoaded miles per truck per week: 2,100\nRate per loaded mile: $2.45\nWeeks in the period: 4', fields: [
      { label: 'Loaded miles for the 4 weeks', accept: ['336000', '336,000'] },
      { label: 'Revenue ($)', accept: ['823200', '823,200', '$823,200'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '40 trucks × 2,100 miles × 4 weeks = 336,000 loaded miles. 336,000 × $2.45 = $823,200.' }] },
    { h: 'Name the variance' },
    { exercise: { type: 'classify', prompt: 'Which kind of variance does each cause create?', categories: ['Volume (trucks or loads)', 'Utilization (miles per truck)', 'Rate', 'Cost per mile'], items: [
      { text: 'Six trucks unseated for the month', answer: 'Volume (trucks or loads)', why: 'Fewer trucks running means fewer loads, whatever each truck does.' },
      { text: 'Average waiting at receivers rose 2 hours a load', answer: 'Utilization (miles per truck)', why: 'Hours at docks cut the miles each seated truck can run.' },
      { text: 'Spot rates fell on backhaul lanes', answer: 'Rate', why: 'The same miles earn less, so the rate line moves.' },
      { text: 'Diesel rose faster than the surcharge recovered it', answer: 'Cost per mile', why: 'Fuel is a per-mile cost; under-recovery raises cost per mile.' },
      { text: 'A key customer cut 20 loads a week', answer: 'Volume (trucks or loads)', why: 'Fewer loads offered is a volume change.' },
      { text: 'Tire prices rose 12%', answer: 'Cost per mile', why: 'Tires wear by the mile, so a price rise lifts cost per mile.' }
    ] } },
    { h: 'Keep the yardstick' },
    { exercise: { type: 'choose', prompt: 'In May revenue is 8% under budget. A manager suggests lowering the budget so the variance goes away. What do you suggest?', options: [
      { text: 'Keep the budget, update the forecast and explain the gap by cause', correct: true, why: 'The budget stays the yardstick; the forecast and the explanation show what changed.' },
      { text: 'Lower the budget to match, since May is already known', correct: false, why: 'Moving the target hides the miss and the lesson in it.' },
      { text: 'Raise next month\'s budget to make up the gap', correct: false, why: 'Adds hope to the plan without a reason to expect more revenue.' },
      { text: 'Stop reporting variances until the year-end', correct: false, why: 'Problems found in May can still be fixed in June; at year-end they can\'t.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Budget: 50 seated trucks × 8,000 loaded miles a month × $2.40. Actual: 46 trucks ran 8,000 miles each at $2.40. What is the variance, and its cause?', o: ['$76,800 short, from 4 unseated trucks', '$76,800 short, from lower rates per mile', '$7,680 short, from 4 unseated trucks', '$96,000 short, from fewer miles per truck'], a: 0, e: 'Budget $960,000; actual 46 × 8,000 × $2.40 = $883,200, so $76,800 short. Miles per truck and the rate matched budget, so the whole gap is the 4 trucks without drivers. $7,680 drops a zero, and $96,000 doesn\'t come from these numbers.' },
    { t: 'scenario', q: 'Leadership asks for next year\'s revenue. Driver hiring is uncertain. What do you hand over?', o: ['Low, expected and high cases with a plan for each', 'The expected case on its own, to keep it simple', 'The high case, to set a stretch goal for the team', 'Last year\'s revenue plus inflation'], a: 0, e: 'With hiring uncertain, a range with plans for each end lets leadership prepare. One number hides the risk, a stretch case invites a cash shortfall, and last year plus inflation ignores how many trucks will actually be seated.' }
  ],
  takeaways: ['Split a revenue miss into trucks, miles per truck and rate.', 'Keep the budget fixed; update the forecast each month.'],
  tips: ['Build the budget from seated trucks and real miles per truck.'],
  mistakes: ['Rewriting the budget to hide a variance.']
});

/* from 03zzz9z3-audit-ops-expert.js */
restoreDepth('opsexpert.m5.l1', {
  minutes: 23,
  body: [
    { h: 'Why it matters' },
    `CSA results decide who looks at your fleet. FMCSA uses them to pick carriers for warning letters and investigations; brokers, shippers and insurers check them before giving you freight or a quote. And an Unsatisfactory safety rating ends the business: once it takes effect, the carrier may not operate, from the 61st day after FMCSA's notice for most carriers and the 46th day for placarded hazmat and passenger carriers (49 CFR 385.13).`,
    { h: 'How a schedule becomes a violation' },
    { ig: 'process', icon: 'shield', title: 'From plan to CSA score', items: [
      { icon: 'clock', t: 'Tight appointment', d: 'The plan leaves no slack' },
      { icon: 'truck', t: 'Driver runs behind', d: 'Speeds or runs short on hours' },
      { icon: 'search', t: 'Roadside inspection', d: 'A violation is written' },
      { icon: 'bar', t: 'BASIC rises', d: 'Weighted by severity and how recent' },
      { icon: 'alert', t: 'Intervention', d: 'Warning letter or investigation' }
    ], note: 'Operations controls the first step, which is the cheapest place to fix it.' },
    { h: 'Worked example: reading your own BASICs' },
    `A regional fleet's monthly review shows 23 [[HOS|hours-of-service]] violations in six months. Sorted by lane, 15 come from two dedicated lanes whose 180-mile runs are planned at 60 mph through city traffic. The trucks really average about 47 mph there, which adds about 50 minutes to each run. Moving the appointments an hour later costs one call to the customer; leaving them means drivers keep running over their hours or speeding to make up time.`,
    { tabs: [
      { label: 'Push the drivers', body: [
        { dialog: [['Operations', 'Drivers, you have to hit those 06:00 appointments. No excuses.'], ['Driver', 'Then I\'m speeding or running out of hours every time.']] },
        { ul: ['Puts the pressure on drivers, who can only speed or break hours rules.', 'Pressing drivers to break the rules can be coercion under 49 CFR 390.6.'] }
      ] },
      { label: 'Change the plan', body: [
        { dialog: [['Operations', 'Our data shows the 06:00 slot needs 60 mph through rush hour on a 180-mile run. Real speed is about 47 mph, so the plan is 50 minutes short. Can we move to 07:00, or load the night before?'], ['Customer', '07:00 works for the dock.']] },
        { ul: ['Uses data to change the plan, not the driver\'s speed.', 'Fixes the cause of the violations.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: DataQs is for wrong records, not unwelcome ones', text: '[[DataQs|DataQs]] corrects records that are wrong: the wrong carrier or unit, a violation that doesn\'t match the facts, or a crash that qualifies for FMCSA\'s crash preventability review. A correct violation stays, however unfair the timing felt. Attach evidence such as ELD records, photos or repair orders; without it the reviewer has nothing to change.' } },
    `FMCSA approved changes to its Safety Measurement System in late 2024, including renaming the BASICs "compliance categories". Check FMCSA's CSA website for which method is in use when you read your scores.`
  ],
  practice: [
    { h: 'Sort the violations' },
    { exercise: { type: 'classify', prompt: 'Which BASIC does each roadside violation count against?', categories: ['Unsafe Driving', 'Hours-of-Service Compliance', 'Vehicle Maintenance', 'Driver Fitness'], items: [
      { text: 'Following too closely', answer: 'Unsafe Driving', why: 'How the vehicle is driven is an Unsafe Driving violation.' },
      { text: 'No record of duty status for the current day', answer: 'Hours-of-Service Compliance', why: 'Missing or false logs count in HOS Compliance.' },
      { text: 'Brake out of adjustment', answer: 'Vehicle Maintenance', why: 'An equipment defect found at roadside counts in Vehicle Maintenance.' },
      { text: 'Driving without a valid medical certificate', answer: 'Driver Fitness', why: 'Licenses, medical cards and qualifications count in Driver Fitness.' },
      { text: 'Using a hand-held phone while driving', answer: 'Unsafe Driving', why: 'Phone use while driving is a driving behavior.' },
      { text: 'Tire tread below the minimum depth', answer: 'Vehicle Maintenance', why: 'Worn tires are an equipment defect.' }
    ] } },
    { h: 'Build the request' },
    { exercise: { type: 'choose', prompt: 'An inspection on your record lists unit 2207, which you sold 8 months earlier. What do you attach to a DataQs request?', options: [
      { text: 'The bill of sale and the date the unit left the fleet', correct: true, why: 'It proves the unit wasn\'t yours on the inspection date.' },
      { text: 'A letter saying the fleet disagrees with the officer', correct: false, why: 'Disagreement isn\'t evidence; the reviewer needs proof.' },
      { text: 'The driver\'s statement that they drive carefully', correct: false, why: 'It says nothing about who owned the unit that day.' },
      { text: 'Nothing, since DataQs checks ownership by itself', correct: false, why: 'DataQs reviews what you send; it doesn\'t look up your sale.' }
    ] } },
    { h: 'Run the monthly review' },
    { exercise: { type: 'order', prompt: 'Put a monthly BASIC review in order.', items: ['Pull last month\'s inspections and violations', 'Sort violations by BASIC, lane, customer and driver', 'Find where operations plans cause a cluster', 'Agree fixes with safety and maintenance, each with an owner', 'Challenge any wrong records through DataQs'] } }
  ],
  checks: [
    { t: 'scenario', q: 'Your Vehicle Maintenance BASIC is rising. 60% of the violations are lighting defects found at roadside. Which fix works best?', o: ['Add a lighting check to every pre-trip and PM', 'Challenge every lighting violation in DataQs', 'Ask drivers to avoid known inspection sites', 'Wait for the violations to age out of the score'], a: 0, e: 'Lighting defects are cheap to find and fix before the truck leaves. DataQs is for wrong records, not correct ones, avoiding inspections doesn\'t fix lamps and can look like evasion, and new violations keep coming while old ones age out.' },
    { t: 'scenario', q: 'FMCSA\'s notice proposes an Unsatisfactory rating for your general-freight fleet. What does that mean for operations?', o: ['You may not operate from day 61 unless it\'s upgraded', 'Trucks keep running; the rating just raises insurance', 'You must park the trucks the day the notice arrives', 'Nothing changes until your next roadside inspection'], a: 0, e: 'Under 49 CFR 385.13, a general-freight carrier rated Unsatisfactory may not operate from the 61st day after the notice (the 46th for placarded hazmat and passenger carriers), unless it shows corrective action and gets an upgrade. It is more than an insurance issue, it isn\'t immediate, and inspections don\'t change it.' }
  ],
  takeaways: ['CSA data decides who FMCSA and customers look at; operations plans drive much of it.', 'An Unsatisfactory rating stops a carrier: day 61 for most, day 46 for hazmat and passenger carriers.'],
  tips: ['Sort violations by lane and customer; clusters point to schedules.'],
  mistakes: ['Telling drivers to hit appointments the data shows can\'t be met legally.']
});

/* from 03zzz9z3-audit-ops-expert.js */
restoreDepth('opsexpert.m5.l2', {
  minutes: 22,
  body: [
    { h: 'Why it matters' },
    `Tractors and trailers are among the biggest purchases a fleet makes. A unit that sits idle ties up money that could pay drivers; a worn-out unit kept too long costs breakdowns, tows and missed loads. Utilization numbers tell you which mistake you are making before finance does.`,
    { h: 'Worked example: the trailer request' },
    { table: { head: ['Question', 'Answer (fictional fleet)'], rows: [
      ['Tractors', '120'],
      ['Trailers', '300 (2.5 per tractor)'],
      ['Trailers at customers for 7+ days', '48'],
      ['Of those, empty and waiting to be collected', '31'],
      ['Trailers in the shop', '14']
    ] } },
    `Operations asked for 40 more trailers. The [[Dwell time|dwell]] report shows 31 empty trailers sitting at customers for more than a week. Collecting them, and charging trailer detention where the contract allows it, covers most of the 40 without spending capital. What remains, about 9 trailers, is now a real number for finance to decide on.`,
    { ig: 'bars', icon: 'wrench', title: 'Maintenance cost per mile by tractor age (example)', unit: '¢/mi', items: [['Year 1', 8], ['Year 2', 11], ['Year 3', 14], ['Year 4', 19], ['Year 5', 26], ['Year 6', 33, 'critical']], note: 'Costs climb with age. Replace when keeping the unit costs more than a newer one, counting downtime and resale.' },
    { h: 'Making the replacement case' },
    { tabs: [
      { label: 'A feeling', body: [
        { dialog: [['Operations', 'Unit 412 broke down again. Drivers hate it. Let\'s replace it.'], ['Finance', 'With what money, and why that truck rather than any other?']] },
        { ul: ['A complaint, not a case.', 'Finance can\'t compare it with anything.'] }
      ] },
      { label: 'A case', body: [
        { dialog: [['Operations', 'Unit 412 cost 33 cents a mile in maintenance last year against 14 cents for our year-3 trucks, and spent 11 days in the shop. At 110,000 miles a year that is about $20,900 more in repairs, before lost loads.'], ['Operations', 'A replacement costs about $27,600 a year in payments, but it gives back the shop days and we can sell 412 now while it still has resale value.'], ['Finance', 'Send it with the resale quote and we\'ll compare.']] },
        { ul: ['Numbers finance can check.', 'Counts downtime and resale, not just repair bills.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: utilization is more than miles', text: 'A tractor can run high miles and still be badly used if a third of them are empty. Read loaded miles per tractor, the share of [[Seated truck|seated]] tractors and trailer dwell together.' } }
  ],
  practice: [
    { h: 'Read the report' },
    { exercise: { type: 'extract', sourceLabel: 'Equipment report (fictional)', source: 'Tractors: 80\nSeated tractors: 72\nTrailers: 208\nTrailers idle at customers 7+ days: 26', fields: [
      { label: 'Trailer-to-tractor ratio (trailers per tractor)', accept: ['2.6', '2.6:1', '2.6 to 1'] },
      { label: 'Seated tractors (%)', accept: ['90', '90%'] },
      { label: 'Trailers idle 7+ days (%)', accept: ['12.5', '12.5%', '13'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '208 ÷ 80 = 2.6. 72 ÷ 80 = 90%. 26 ÷ 208 = 12.5%.' }] },
    { h: 'What does it point to?' },
    { exercise: { type: 'classify', prompt: 'What does each fact point to?', categories: ['Recover or manage what you have', 'Replace the unit', 'Buy more units'], items: [
      { text: 'Trailers sit 9 days on average at two customers', answer: 'Recover or manage what you have', why: 'The trailers exist; they are stuck. Collect them and charge detention.' },
      { text: 'A 7-year-old tractor costs twice the fleet average per mile to maintain', answer: 'Replace the unit', why: 'Keeping it costs more than the newer units around it.' },
      { text: 'Every trailer is in use, dwell is on target, and loads are being turned away', answer: 'Buy more units', why: 'The fleet is using what it has well and still short, so the need is real.' },
      { text: 'Ten tractors have no drivers', answer: 'Recover or manage what you have', why: 'The trucks are there; seat them before buying more.' },
      { text: 'A trailer model with repeated floor failures past its useful life', answer: 'Replace the unit', why: 'Repeat failures on old units cost more than replacing them.' },
      { text: 'A new contract needs 15 drop trailers at the shipper, and none are spare', answer: 'Buy more units', why: 'New committed work with no spare trailers needs more units, priced into the contract.' }
    ] } },
    { h: 'Drop-and-hook' },
    { exercise: { type: 'choose', prompt: 'One customer moves from live loading to [[Drop and hook|drop-and-hook]], 4 loads a day. What equipment change is likely?', options: [
      { text: 'More trailers, so loaded and empty ones can wait at the dock', correct: true, why: 'Drop-and-hook needs trailers waiting at the customer as well as on the road.' },
      { text: 'Fewer trailers, since trucks no longer wait', correct: false, why: 'Tractors wait less, but trailers now wait instead, so you need more of them.' },
      { text: 'More tractors, since each load takes longer', correct: false, why: 'Drop-and-hook is faster for the tractor, not slower.' },
      { text: 'No change, since drop-and-hook only changes paperwork', correct: false, why: 'It changes where trailers sit, so the trailer count must change.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Trailer dwell at customers averages 5 days against a 2-day target. Operations asks for 30 more trailers. What do you ask for first?', o: ['A dwell report by customer and a recovery plan', 'A lease quote for 30 trailers before peak', 'Quotes for 30 new trailers from two dealers', 'Higher rates for every customer that holds trailers'], a: 0, e: 'With dwell at more than twice the target, owned trailers are sitting idle at customers. Find where and get them back first. Leasing or buying covers poor dwell control with capital, and raising rates for everyone punishes customers who return trailers on time.' },
    { t: 'scenario', q: 'Unit 518 costs 30 cents a mile to maintain against a 15-cent fleet average, and runs 100,000 miles a year. What is its extra repair cost a year?', o: ['$15,000', '$30,000', '$1,500', '$45,000'], a: 0, e: 'The extra is 15 cents a mile × 100,000 miles = $15,000. $30,000 is its whole maintenance cost, $1,500 drops a zero, and $45,000 adds the two rates together.' }
  ],
  takeaways: ['Recover idle trailers and seat idle tractors before buying.', 'Replace a unit when keeping it costs more than replacing it, counting downtime and resale.'],
  tips: ['Report trailer dwell by customer every week, with names.'],
  mistakes: ['Replacing units by age alone, without the cost-per-mile numbers.']
});

/* from 03zzz9z3-audit-ops-expert.js */
restoreDepth('opsexpert.m5.l3', {
  minutes: 22,
  body: [
    { h: 'Why it matters' },
    `A dispatcher is the person most drivers talk to most. A burned-out dispatcher with an oversized board stops calling back, plans late and leans on drivers to make up time. Those habits show up months later as driver quits, late loads and hours violations, long after anyone connects them to how the board was run.`,
    { h: 'Worked example: sizing boards from the work' },
    { table: { head: ['Board', 'Trucks', 'Calls and messages per truck per day', 'Contacts per day'], rows: [
      ['Regional, multi-stop', '18', '14', '252'],
      ['Long-haul one-way', '30', '6', '180'],
      ['Dedicated, repeat routes', '35', '4', '140']
    ] } },
    `By truck count the dedicated board is the biggest. By the work, the regional board is almost twice as heavy. If the regional dispatcher is always behind, the fix is a smaller regional board, not a talk about working faster.`,
    { h: 'A coaching conversation' },
    { tabs: [
      { label: 'Pressure', body: [
        { dialog: [['Manager', 'Your on-time is down again. You need to push your drivers harder.'], ['Dispatcher', 'They\'re already running hard.'], ['Manager', 'Then plan better.']] },
        { ul: ['Vague, and it invites pressure on drivers.', 'No real case, no skill to change.'] }
      ] },
      { label: 'Coaching on one load', body: [
        { dialog: [['Manager', 'Let\'s look at Tuesday\'s load 7731. It delivered 3 hours late. Walk me through the plan.'], ['Dispatcher', 'The driver had 9 hours of driving left, and the run was 520 miles. I thought it would fit.'], ['Manager', 'At a 50 mph average that\'s 10.4 hours of driving, more than the 9 left. What could you have done instead?'], ['Dispatcher', 'Relayed it, or asked to move the appointment before I offered the load.'], ['Manager', 'Good. Check hours left against miles before every offer.']] },
        { ul: ['A real case, one skill, and the dispatcher finds the answer.', 'Safety and service improve together.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: busy is not the same as good', text: 'The dispatcher who looks busiest is often fighting fires their own planning lit. Measure outcomes (on-time, home time kept, hours violations, billing accuracy) and listen to what drivers say. Activity counts reward motion, not results.' } }
  ],
  practice: [
    { h: 'Measure the work' },
    { exercise: { type: 'extract', sourceLabel: 'Board workload (fictional)', source: 'Board A: 20 trucks, 12 contacts per truck per day\nBoard B: 32 trucks, 5 contacts per truck per day', fields: [
      { label: 'Board A contacts per day', accept: ['240'] },
      { label: 'Board B contacts per day', accept: ['160'] },
      { label: 'Heavier board (A or B)', accept: ['A', 'a', 'Board A'] }
    ] } },
    { h: 'Ramp up a new dispatcher' },
    { exercise: { type: 'order', prompt: 'Put a new dispatcher\'s first months in order.', items: ['Shadow an experienced dispatcher on a full board', 'Run a small board with a daily review', 'Take a normal board with weekly case reviews', 'Work independently, with a monthly scorecard review'] } },
    { h: 'Back the dispatcher' },
    { exercise: { type: 'choose', prompt: 'A dispatcher refused to ask a driver to skip a break, and a load was 2 hours late. The customer complains to you. What do you tell the dispatcher?', options: [
      { text: 'Thank them, and handle the customer yourself', correct: true, why: 'They protected safety; leaders back that in public and take the customer call.' },
      { text: 'Write them up for the late load', correct: false, why: 'Punishing a safe call teaches every dispatcher to push drivers next time.' },
      { text: 'Ask them to call the customer and apologize for the delay', correct: false, why: 'It makes the dispatcher carry blame for doing the right thing.' },
      { text: 'Agree that next time they should push a little harder', correct: false, why: 'Pressing a driver to skip required rest is unsafe and can be coercion.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Board A has 18 regional trucks at 14 contacts each a day. Board B has 30 long-haul trucks at 6 each. Board A\'s dispatcher is always behind. What do you do?', o: ['Make Board A smaller, since it carries more work', 'Give Board A more trucks to even out the counts', 'Coach Board A\'s dispatcher to work faster', 'Swap the two dispatchers for a month'], a: 0, e: 'Board A has 252 contacts a day against Board B\'s 180, so it is the heavier board despite fewer trucks. Size by the work. More trucks makes it worse, coaching speed ignores the load, and swapping moves the problem to someone else.' },
    { t: 'scenario', q: 'Your best dispatcher by on-time has drivers who say "they never call back." What is the right read?', o: ['Good service, but a retention risk: check board load', 'It\'s fine, since on-time is the best on the floor', 'Drivers complain anyway; on-time is what counts most', 'Move the dispatcher to a smaller desk at once'], a: 0, e: 'Driver feedback is one of the best signals of how a board runs. Strong on-time with no call-backs often means an overloaded board, and those drivers may leave. Ignoring the feedback misses that, and moving the dispatcher before checking skips finding the cause.' }
  ],
  takeaways: ['Size boards by contacts and exceptions, not by truck count.', 'Coach on one real load and one skill at a time.'],
  tips: ['Back dispatchers in public when they put safety first, and handle the customer yourself.'],
  mistakes: ['Telling a struggling dispatcher to "push harder".']
});

/* from 03zzz9z3-audit-ops-expert.js */
restoreDepth('opsexpert.m5.l4', {
  minutes: 22,
  body: [
    { h: 'Why it matters' },
    `Software costs show up twice: the price in the contract, and the months people spend learning it, working around it or quietly going back to spreadsheets. A tool that half the floor doesn't use costs the full license and delivers none of the savings promised in the sales deck.`,
    { h: 'Worked example: comparing two quotes' },
    { table: { head: ['', 'Vendor A', 'Vendor B'], rows: [
      ['License, 3 years', '$54,000', '$36,000'],
      ['Hardware', '$0', '$18,000'],
      ['Connecting it to your TMS', 'Included', '$15,000'],
      ['Training', 'Included', '$6,000'],
      ['Data export if you leave', 'Free, standard format', 'Fee, vendor\'s own format'],
      ['3-year total', '$54,000', '$75,000']
    ] } },
    `Vendor B looked a third cheaper on the license line. Over three years it costs $21,000 more, and leaving is harder. Total cost over the contract, not the headline price, is the number to compare.`,
    { h: 'Reviewing a pilot' },
    { tabs: [
      { label: 'Enthusiasm', body: [
        { dialog: [['Vendor', 'Your pilot team loved it!'], ['Manager', 'Great, let\'s roll it out to everyone on Monday.']] },
        { ul: ['"Loved it" is not a result.', 'No success measure, no fallback, no training plan.'] }
      ] },
      { label: 'Results', body: [
        { dialog: [['Manager', 'Our goal was to halve unbilled detention. In 60 days on the pilot board it fell from 38 loads a month to 15, and dispatchers say automatic arrival times save them 20 minutes a shift.'], ['Manager', 'Two problems: drop-and-hook stops don\'t record, and night shift hasn\'t been trained.'], ['Director', 'Fix those two, then roll out board by board.']] },
        { ul: ['Measured against the goal set before the pilot.', 'Names the gaps and fixes them before rollout.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: security and data aren\'t IT\'s problem alone', text: 'Every system that holds driver, customer or location data is a target for fraud and carries a privacy duty. Before signing, ask who can see the data, how users sign in ([[Multi-factor authentication|multi-factor sign-in]]), where data is stored, how you get it back if you leave, and what happens if the vendor is breached. Bring IT and legal in before the contract, not after.' } }
  ],
  practice: [
    { h: 'Compare the costs' },
    { exercise: { type: 'extract', sourceLabel: 'Two quotes (fictional)', source: 'Tool X: $1,500 a month, nothing else\nTool Y: $1,000 a month, plus $12,000 setup', fields: [
      { label: 'Tool X over 3 years ($)', accept: ['54000', '54,000'] },
      { label: 'Tool Y over 3 years ($)', accept: ['48000', '48,000'] },
      { label: 'Month in which Y\'s total catches up with X\'s', accept: ['24'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'X: $1,500 × 36 = $54,000. Y: $1,000 × 36 + $12,000 = $48,000. Y saves $500 a month, so the $12,000 setup is paid back after 24 months.' }] },
    { h: 'Evaluate before signing' },
    { exercise: { type: 'multi', prompt: 'Which belong in your evaluation before signing? Select all that apply.', options: [
      { text: 'Demos on your own awkward scenarios', correct: true, why: 'Your real freight shows whether the tool fits; the vendor\'s script shows its best case.' },
      { text: 'Reference calls with fleets your size', correct: true, why: 'Similar fleets tell you what went wrong as well as what went right.' },
      { text: 'Total cost over the contract, including exit costs', correct: true, why: 'Setup, training and leaving can cost more than the license.' },
      { text: 'How data is exported if you leave', correct: true, why: 'Without it, your own history stays locked in the vendor\'s system.' },
      { text: 'The list of features you don\'t need yet', correct: false, why: 'Extra features add cost and confusion without solving your problem.' },
      { text: 'A promise to sign before the quarter-end discount ends', correct: false, why: 'A deadline set by the vendor\'s sales calendar rushes you past the checks.' }
    ] } },
    { h: 'Who decides?' },
    { exercise: { type: 'classify', prompt: 'Who leads each part of a technology project?', categories: ['Operations leads', 'IT or legal', 'Executive or finance'], items: [
      { text: 'Writing the success measure for the pilot', answer: 'Operations leads', why: 'Operations knows the problem and what a fix would look like.' },
      { text: 'Data security terms in the contract', answer: 'IT or legal', why: 'Security and data ownership need IT and legal review.' },
      { text: 'Approving the 3-year spend', answer: 'Executive or finance', why: 'Spending decisions belong to leadership and finance.' },
      { text: 'Training dispatchers before go-live', answer: 'Operations leads', why: 'Operations runs the floor and owns adoption.' },
      { text: 'Connecting the tool to the TMS', answer: 'IT or legal', why: 'Integrations between systems are IT work.' },
      { text: 'Signing the contract', answer: 'Executive or finance', why: 'Contracts are signed by people with authority to commit the company.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Vendor A costs $2,000 a month all-in. Vendor B costs $1,400 a month plus $18,000 setup. Over a 2-year contract, which costs less?', o: ['Vendor A, by $3,600', 'Vendor B, by $14,400', 'Vendor B, by $3,600', 'They cost the same'], a: 0, e: 'A: $2,000 × 24 = $48,000. B: $1,400 × 24 + $18,000 = $51,600. A is $3,600 cheaper. $14,400 compares monthly fees and forgets the setup, and the totals aren\'t equal.' },
    { t: 'scenario', q: 'After a 60-day pilot, unbilled detention fell 60% on the pilot board, but night shift wasn\'t trained. What next?', o: ['Train night shift, then roll out board by board', 'Roll out to every board on Monday', 'Extend the pilot another 6 months to be sure', 'Stop: one untrained shift means the tool failed'], a: 0, e: 'The pilot beat its goal, so close the gap it found and roll out in steps. Rolling out at once repeats the untrained-shift problem everywhere, six more months delays a proven saving, and a training gap isn\'t a tool failure.' }
  ],
  takeaways: ['Compare total cost over the contract, including setup, training and exit.', 'Judge a pilot against the success measure set before it started.'],
  tips: ['Keep the old process available until the new one meets its target.'],
  mistakes: ['Rolling out to everyone after a pilot that measured only enthusiasm.']
});

/* from 03zzz9z3-audit-ops-expert.js */
restoreDepth('opsexpert.m5.l5', {
  minutes: 21,
  body: [
    { h: 'Why it matters' },
    `Fuel is one of the biggest lines in cost per mile, so small MPG changes move real money. A 100-truck fleet running 110,000 miles a truck each year at 6.5 MPG burns about 1.69 million gallons. At 6.8 MPG it burns about 1.62 million: roughly 75,000 gallons saved, about $300,000 at $4.00 a gallon.`,
    { h: 'Idling: the easiest gallons' },
    `The U.S. Department of Energy estimates that a heavy-duty truck burns about 0.8 gallon of fuel an hour while idling. A truck that idles 8 hours a night for heat or cooling, 200 nights a year, burns about 1,280 gallons that move nothing: about $5,100 a year at $4.00 a gallon. Cab heaters and [[APU|APUs]] do the same job on a fraction of the fuel.`,
    { ig: 'bars', icon: 'gauge', title: 'Where one fleet\'s yearly fuel savings came from (example)', unit: ' gal', items: [['Idle reduction', 32000, 'success'], ['Lower governed speed', 21000], ['Fewer empty miles', 18000], ['Tire pressure program', 14000]], note: 'Idling and speed are usually the biggest levers; equipment and planning add the rest.' },
    { h: 'Comparing drivers fairly' },
    { tabs: [
      { label: 'Raw MPG', body: [
        { dialog: [['Manager', 'Driver B, your MPG is 5.7. Driver A gets 6.1. You need to do better.'], ['Driver B', 'I haul heavy loads over the mountains. A runs light on flat roads.']] },
        { ul: ['Compares unlike lanes and loads.', 'The driver learns the program is unfair.'] }
      ] },
      { label: 'Like with like', body: [
        { dialog: [['Manager', 'Among drivers on mountain lanes with heavy loads, you\'re at 5.7 MPG against a group average of 5.5, near the top. Your idle time is 22% though; the group\'s is 12%.'], ['Driver B', 'I didn\'t know it was that high. I idle overnight for heat.'], ['Manager', 'Try the cab heater on overnight stops this month and we\'ll compare.']] },
        { ul: ['Compares with drivers on similar lanes and loads.', 'Finds one specific habit to change.'] }
      ] }
    ] },
    { callout: { kind: 'warning', title: 'Common confusion: a fuel bonus can pay for unsafe driving', text: 'A bonus based only on MPG can reward coasting downhill in neutral, or switching off climate control on hot nights and driving tired. Build safety into the program: no bonus in a month with a safety event, and targets set for each lane and load group.' } }
  ],
  practice: [
    { h: 'Put a number on idling' },
    { exercise: { type: 'extract', sourceLabel: 'Idle report (fictional)', source: 'Trucks: 50\nAverage idle hours per truck per week: 18\nIdle fuel use: 0.8 gallon per hour\nDiesel: $4.00 a gallon', fields: [
      { label: 'Idle gallons per truck per week', accept: ['14.4'] },
      { label: 'Fleet idle gallons per week', accept: ['720'] },
      { label: 'Fleet idle cost per week ($)', accept: ['2880', '2,880', '$2,880'] }
    ] } },
    { h: 'Name the lever' },
    { exercise: { type: 'classify', prompt: 'Which lever does each action pull?', categories: ['Driver behavior', 'Equipment', 'Planning and purchasing'], items: [
      { text: 'Coaching drivers to use cruise control on flat highways', answer: 'Driver behavior', why: 'Steady speed is a driving habit that coaching can change.' },
      { text: 'Fitting trailer side skirts', answer: 'Equipment', why: 'Skirts cut air drag at highway speed; it is a change to the trailer.' },
      { text: 'Cutting empty miles with a backhaul customer', answer: 'Planning and purchasing', why: 'Fewer empty miles means fewer gallons per loaded mile, a network decision.' },
      { text: 'Fitting automatic tire inflation systems', answer: 'Equipment', why: 'Keeping pressure right lowers rolling resistance without anyone remembering to check.' },
      { text: 'Buying fuel at stops with network discounts on the route', answer: 'Planning and purchasing', why: 'This lowers the price per gallon, not the gallons used.' },
      { text: 'Shutting the engine off instead of idling at docks', answer: 'Driver behavior', why: 'A driver\'s choice to idle or not, which coaching and data can change.' }
    ] } },
    { h: 'Fix the bonus' },
    { exercise: { type: 'choose', prompt: 'An MPG bonus pays the top 10% of drivers. Drivers on heavy-load mountain lanes never win. What change makes it fair?', options: [
      { text: 'Set targets by lane and load group, and reward improvement', correct: true, why: 'Each driver competes against similar work and is paid for getting better.' },
      { text: 'Remove mountain drivers from the program', correct: false, why: 'They have savings to find too, especially idling; excluding them wastes it.' },
      { text: 'Pay everyone the same bonus regardless of MPG', correct: false, why: 'Then the bonus no longer rewards anything.' },
      { text: 'Give mountain drivers lighter loads so they can compete', correct: false, why: 'Freight goes where customers need it; you can\'t plan loads around a bonus.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A truck idles 10 hours a night, 150 nights a year, at 0.8 gallon an hour. Diesel is $4.00. What does the idling cost a year?', o: ['$4,800', '$6,000', '$1,200', '$3,840'], a: 0, e: '10 × 150 × 0.8 = 1,200 gallons × $4.00 = $4,800. $6,000 treats each idle hour as a full gallon, $1,200 is the gallons read as dollars, and $3,840 applies the 0.8 twice.' },
    { t: 'scenario', q: 'Fleet MPG rose 4% after a fuel bonus started, but hard-braking events rose 30%. What do you do?', o: ['Add a safety gate and coach those drivers', 'Keep it as is, since MPG rose and fuel cost fell', 'End the fuel program and go back to no targets', 'Raise the bonus so more drivers will join in'], a: 0, e: 'A bonus that comes with more hard braking may be rewarding risky habits such as coasting. Gate the bonus on safety and coach the drivers involved. Keeping or raising it rewards the problem, and dropping the program throws away the real savings.' }
  ],
  takeaways: ['Idling burns about 0.8 gallon an hour for nothing; it is the easiest saving.', 'Compare MPG within lane and load groups, never fleet-wide.'],
  tips: ['Put idle percentage next to MPG on the monthly driver scorecard.'],
  mistakes: ['Paying an MPG bonus with no safety condition.']
});

/* from 03zzz9z3-audit-ops-expert.js */
restoreDepth('dspexpert.m1.l1', {
  minutes: 22,
  body: [
    { h: 'Why it matters' },
    `The board design decides who a driver calls at 02:00, who notices a truck going empty, and what happens when a dispatcher is sick. A poor design doesn't fail loudly. It shows up as one person always behind, drivers repeating their story to three people, and loads that fall through the gap between two desks.`,
    { h: 'Worked example: who a driver talks to' },
    { table: { head: ['Event on one load', 'Driver manager', 'Planner + driver manager', 'Customer desks'], rows: [
      ['Load offered', 'Driver manager', 'Planner', 'Desk for customer A'],
      ['Delay at the shipper', 'Driver manager', 'Driver manager', 'Desk for customer A'],
      ['Next load booked', 'Driver manager', 'Planner', 'Desk for customer B'],
      ['Home-time question', 'Driver manager', 'Driver manager', 'Whoever answers']
    ] } },
    `In the [[Driver manager|driver manager]] model the driver has one contact for everything. With planners, the driver still has one contact for the trip, and a specialist plans the loads. With customer desks, a driver may talk to a new person on every load, which is when drivers start saying "nobody here knows me".`,
    { h: 'Handing over a shift' },
    { tabs: [
      { label: 'A loose handover', body: [
        { dialog: [['Day dispatcher', 'Nothing much going on. Unit 214 might be late.'], ['Night dispatcher', 'Late where? Does the customer know?']] },
        { ul: ['No times, no promises, no next step.', 'The night dispatcher starts the shift by phoning around.'] }
      ] },
      { label: 'A written handover', body: [
        { dialog: [['Day dispatcher', 'Three things. Unit 214 is 2 hours behind for a 06:00 delivery; the receiver knows, and the driver has 4 hours of driving left, so check at 23:00.'], ['Day dispatcher', 'Unit 330 is empty in Memphis with no load yet; two options are in the notes. Unit 118\'s driver asked for a home-time call before 21:00.'], ['Night dispatcher', 'Got it. I\'ll call 118 first and check 214 at 23:00.']] },
        { ul: ['Unit, problem, what is done, what is next and when.', 'The night dispatcher can act without calling anyone.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: a bigger board isn\'t more efficient', text: 'Adding trucks to a board that is already behind doesn\'t save a salary; it moves the cost into late loads, missed [[Check call|check calls]] and drivers who quit. Size boards from messages, exceptions and empty trucks per day, and check again when the freight mix changes.' } }
  ],
  practice: [
    { h: 'Measure two boards' },
    { exercise: { type: 'extract', sourceLabel: 'Two boards (fictional)', source: 'Board 1: 22 trucks, 11 messages per truck per day, 7 exceptions a day\nBoard 2: 30 trucks, 5 messages per truck per day, 3 exceptions a day', fields: [
      { label: 'Board 1 messages a day', accept: ['242'] },
      { label: 'Board 2 messages a day', accept: ['150'] },
      { label: 'Board with more work (1 or 2)', accept: ['1', 'Board 1', 'one'] }
    ] } },
    { h: 'Pick the model' },
    { exercise: { type: 'classify', prompt: 'Which model fits each operation best?', categories: ['Driver manager', 'Planner + driver manager', 'Customer desks'], items: [
      { text: 'A 40-truck regional fleet whose drivers value one contact', answer: 'Driver manager', why: 'A small fleet can give each driver one person for everything.' },
      { text: 'A 300-truck one-way fleet where planning across the network matters', answer: 'Planner + driver manager', why: 'Specialist planners match loads across a big network; drivers keep one trip contact.' },
      { text: 'A dedicated operation where each customer has complex rules and daily schedules', answer: 'Customer desks', why: 'Deep knowledge of each customer\'s rules matters more than one contact per driver.' },
      { text: 'A small fleet with five dispatchers and long-serving drivers', answer: 'Driver manager', why: 'Strong long-term relationships suit one owner per group of drivers.' },
      { text: 'A large fleet that needs specialists to book and optimize loads', answer: 'Planner + driver manager', why: 'Separating planning from driver care lets each be done well at scale.' },
      { text: 'Two big shippers with their own portals, appointment systems and daily calls', answer: 'Customer desks', why: 'Each shipper\'s systems and contacts take a dedicated desk to run well.' }
    ] } },
    { h: 'Write the handover' },
    { exercise: { type: 'multi', prompt: 'What belongs in a written shift handover? Select all that apply.', options: [
      { text: 'Loads at risk, with times', correct: true, why: 'The next shift must know what could fail and when to check.' },
      { text: 'Trucks with no next load', correct: true, why: 'An empty truck left unplanned overnight loses a day of revenue.' },
      { text: 'Promises made to drivers or customers', correct: true, why: 'A promise the next shift doesn\'t know about gets broken.' },
      { text: 'What you already did on each open issue', correct: true, why: 'Saves the next shift from repeating calls or undoing your work.' },
      { text: 'A list of every load running normally', correct: false, why: 'Normal loads bury the few that need attention.' },
      { text: 'Your opinion of which drivers are difficult', correct: false, why: 'Opinions about people aren\'t facts the next shift can act on, and they color how drivers are treated.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'One dispatcher\'s board falls behind every Friday, though its truck count matches the others. What do you check first?', o: ['Messages and exceptions by day of week on that board', 'Whether the dispatcher leaves early on Fridays', 'How many trucks the other boards carry on Fridays', 'The dispatcher\'s typing speed and TMS shortcuts'], a: 0, e: 'Size and timing problems show in the work: that board may get its customers\' changes and empty trucks on Fridays. Check the workload by day before looking at the person. Other boards\' counts and typing speed don\'t explain a Friday pattern.' },
    { t: 'scenario', q: 'You\'re moving from driver managers to planners plus driver managers. Drivers worry they\'ll lose their contact. What keeps the change safe?', o: ['Keep one named contact per driver; pilot on one board', 'Switch the boards together in one week to avoid confusion', 'Let drivers call the planner for anything they need', 'Delay it until every driver agrees to the change'], a: 0, e: 'A named driver manager keeps the relationship, and a pilot shows the handoff problems on one board before every board has them. Switching all at once spreads the teething problems, routing drivers to planners undoes the split, and waiting for every driver\'s agreement stalls a decision that is leadership\'s to make.' }
  ],
  takeaways: ['Each board model changes how many people a driver must talk to.', 'Handovers name the unit, the problem, what is done and when to check next.'],
  tips: ['Count messages and exceptions per board for two weeks before resizing.'],
  mistakes: ['Handovers that say "nothing much going on".']
});

/* from 03zzz9z3-audit-ops-expert.js */
restoreDepth('dspexpert.m1.l2', {
  minutes: 21,
  body: [
    { h: 'Why it matters' },
    `Most floor mistakes aren't made by careless people. They come from someone making a decision they didn't know wasn't theirs, or waiting for an answer from someone who didn't know they owned it. A written decision list makes the everyday decisions faster and sends the risky ones to the right person.`,
    { h: 'Put limits on the list' },
    { table: { head: ['Decision', 'Dispatcher alone', 'Shift lead', 'Manager or other owner'], rows: [
      ['Hotel for a stranded driver', 'Up to $150 a night', 'Up to $400', 'Above $400'],
      ['Rate below the lane minimum', 'No', 'Up to 5% below, with a reason', 'More than 5% below'],
      ['Repair or tow', 'No: pass to maintenance', 'No: pass to maintenance', 'Maintenance decides'],
      ['Driver stops for safety', 'Support it', 'Support it', 'Never overridden']
    ] } },
    `These are example limits for a fictional fleet; use your company's own list and the escalation matrix. Limits turn "can I?" into a quick look-up. Without them, one dispatcher approves a $3,000 hotel and rental bill at night while another wakes the manager over $90.`,
    { h: 'Escalating well' },
    { tabs: [
      { label: 'A vague escalation', body: [
        { dialog: [['Dispatcher', 'Hey, there\'s a problem with a load. What should I do?'], ['Lead', 'Which load? What problem?']] },
        { ul: ['The lead has to pull every fact out.', 'Slow, and easy to get wrong.'] }
      ] },
      { label: 'A ready-to-decide escalation', body: [
        { dialog: [['Dispatcher', 'Load 8841, unit 227: the receiver is closed until Monday for a fire inspection. The driver has 6 hours left today.'], ['Dispatcher', 'Options: a layover near the receiver at about $150 a night, which the broker has agreed to pay, or reload here and swap trailers Monday. I recommend the layover. I need your call in 15 minutes.'], ['Lead', 'Go with the layover. Get the broker\'s approval in writing.']] },
        { ul: ['Facts, options, a recommendation and a deadline.', 'The lead can decide in one reply.'] }
      ] }
    ] },
    { callout: { kind: 'safety', title: 'Common confusion: "the driver decides" doesn\'t mean "the driver is on their own"', text: 'The driver owns the call to stop for weather, fatigue or illness. A carrier may not require or permit a driver to drive when fatigue or illness makes it unsafe (49 CFR 392.3), and hazardous conditions call for extreme caution and, when dangerous enough, stopping (392.14). The floor\'s job is to back the decision: find parking, move appointments and tell the customer.' } }
  ],
  practice: [
    { h: 'Use the limits' },
    { exercise: { type: 'classify', prompt: 'Using the example limits above, who decides?', categories: ['Dispatcher alone', 'Shift lead', 'Manager or other owner'], items: [
      { text: 'A $120 hotel for a stranded driver', answer: 'Dispatcher alone', why: 'Under the $150 limit, so the dispatcher books it and notes why.' },
      { text: 'A $320 hotel during a storm', answer: 'Shift lead', why: 'Above the dispatcher\'s $150 but inside the lead\'s $400.' },
      { text: 'A rate 3% below the lane minimum, with a reason', answer: 'Shift lead', why: 'Up to 5% below with a reason is the lead\'s call.' },
      { text: 'A rate 12% below the lane minimum', answer: 'Manager or other owner', why: 'More than 5% below goes to the manager or pricing.' },
      { text: 'A $550 tow for a breakdown', answer: 'Manager or other owner', why: 'Tows and repairs belong to maintenance, the other owner, whatever the amount.' },
      { text: 'A $600 hotel and rental car bill', answer: 'Manager or other owner', why: 'Above the lead\'s $400, so it goes up a level.' }
    ] } },
    { h: 'A driver who sounds wrong' },
    { exercise: { type: 'choose', prompt: 'It\'s 01:30. A dispatcher thinks a driver sounds confused on the phone, though the driver says they\'re fine. What does the dispatcher do?', options: [
      { text: 'Escalate to the shift lead and safety now, with what they heard', correct: true, why: 'Confusion can be fatigue or a medical problem; safety decides with the facts, fast.' },
      { text: 'Accept the driver\'s word, since driving is their decision', correct: false, why: 'The driver decides to stop, but a carrier may not permit an impaired driver to drive; it needs a check.' },
      { text: 'Tell the driver to keep going and check in an hour', correct: false, why: 'An hour of driving impaired is exactly the risk to stop.' },
      { text: 'Leave a note for the morning manager to decide', correct: false, why: 'The risk is happening now, not in the morning.' }
    ] } },
    { h: 'Build the message' },
    { exercise: { type: 'order', prompt: 'Put a good escalation message in order.', items: ['Load and unit', 'What happened, in one line', 'What you already did', 'Options and your recommendation', 'When you need an answer'] } }
  ],
  checks: [
    { t: 'scenario', q: 'A dispatcher messages the lead: "Problem with a load, what do I do?" What should your floor standard ask for instead?', o: ['Load, facts, options, a recommendation and a deadline', 'A call straight to the operations manager, skipping the lead', 'A written report once the load has delivered', 'The driver\'s opinion before any facts'], a: 0, e: 'An escalation with the load, facts, options, a recommendation and a deadline lets the lead decide in one reply. Skipping the lead jams the manager, a report after delivery is too late to decide anything, and opinions without facts slow it down.' },
    { t: 'scenario', q: 'Your fleet lets dispatchers approve hotels up to $150. A driver stranded by a storm needs $210 and the lead isn\'t answering. What does the dispatcher do?', o: ['Call the next person on the list, then book it', 'Leave the driver to pay and claim it back later', 'Book $210 and say nothing, since it\'s close', 'Tell the driver to drive on to a cheaper area'], a: 0, e: 'A decision list should name who to call when the lead doesn\'t answer; the driver needs a safe place to stop tonight. Leaving the driver to pay shifts the company\'s cost onto them, booking silently breaks the limit, and pushing a driver to keep driving in a storm is unsafe.' }
  ],
  takeaways: ['Put dollar and time limits on decisions so "can I?" has a quick answer.', 'Escalate with load, facts, options, a recommendation and a deadline.'],
  tips: ['List the next person to call when the shift lead doesn\'t answer.'],
  mistakes: ['Escalations that start with "there\'s a problem" and no facts.']
});

/* from 03zzz9z3-audit-ops-expert.js */
restoreDepth('dspexpert.m2.l1', {
  minutes: 22,
  body: [
    { h: 'Why it matters' },
    `Drivers compare notes at every fuel island. When a few drivers seem to get the long, well-paid runs and home time on request, the rest stop trusting what dispatch tells them, and trust is what makes a driver accept a bad load when you need them to. A fairness problem nobody checks becomes a retention problem, and sometimes a formal complaint.`,
    { h: 'Worked example: checking the miles' },
    { ig: 'bars', icon: 'users', title: 'Paid miles per week, 8-week average (example)', unit: ' mi', items: [['Driver 1', 2450], ['Driver 2', 2380], ['Driver 3', 2350], ['Driver 4', 2310], ['Driver 5', 1720, 'warning'], ['Driver 6', 2290]], note: 'Same board, same equipment. One driver stands out.' },
    `Five drivers on the same board and equipment run between 2,290 and 2,450 miles a week. Driver 5 runs 1,720. Before anyone calls it unfair, check: did Driver 5 take time off, ask for shorter runs, or have a truck in the shop? If none of those, look at how loads were assigned. Either answer is worth telling the driver.`,
    { h: 'Hearing a dispute' },
    { tabs: [
      { label: 'Defend first', body: [
        { dialog: [['Driver', 'Why does Riley always get the Atlanta runs?'], ['Lead', 'Dispatch decides. That\'s how it works.']] },
        { ul: ['No facts, no reason, no check.', 'The driver leaves sure there are favorites.'] }
      ] },
      { label: 'Check, then explain', body: [
        { dialog: [['Lead', 'Let me check before I answer. I\'ll call you by 16:00.'], ['Lead (15:40)', 'I looked at eight weeks. Riley had 5 of 11 Atlanta runs because Riley lives near Atlanta and those runs end the week there. You had 2, both when your home time fit. There was one week you should have had it and didn\'t; that was our miss.'], ['Lead', 'From next week, Atlanta runs go first to drivers ending their week near there, then by rotation. I\'ve written that rule down.']] },
        { ul: ['Checks the records and keeps the call-back time.', 'Admits the one miss and writes the rule down.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: fair isn\'t the same as equal', text: 'Fair doesn\'t mean every driver gets the same miles. A driver who asks for every weekend at home, or for short runs, will earn less. Fair means the rules are written down, applied the same way to everyone, and the reasons for unusual choices are recorded, so you can show any driver why.' } }
  ],
  practice: [
    { h: 'The assignment rule' },
    { exercise: { type: 'order', prompt: 'Put the assignment checks in the order this lesson gives them.', items: ['Hours available for the load', 'Location: who can get there in time', 'Equipment the load needs', 'Promised home time', 'Rotation among the drivers left'] } },
    { h: 'Fair, recorded or wrong?' },
    { exercise: { type: 'classify', prompt: 'How do you judge each assignment choice?', categories: ['Fair under the rules', 'Fair, but record the reason', 'Not acceptable'], items: [
      { text: 'A driver with hours who is near the shipper gets the load', answer: 'Fair under the rules', why: 'Hours and location come first in the rule, so the choice explains itself.' },
      { text: 'A newer driver gets a long run because the senior driver\'s reefer is in the shop', answer: 'Fair, but record the reason', why: 'Fair, but it looks odd later unless the reason is written down.' },
      { text: 'A driver who refused an illegal schedule yesterday gets only short loads this week', answer: 'Not acceptable', why: 'Punishing a driver for refusing to break the rules is retaliation, which the law protects drivers against.' },
      { text: 'Rotation gives the next driver in line a load that fits their home time', answer: 'Fair under the rules', why: 'This is the rule working as written.' },
      { text: 'A driver gets a run out of turn because the customer needs someone trained on their site', answer: 'Fair, but record the reason', why: 'A real customer requirement, worth noting so other drivers can see why.' },
      { text: 'The dispatcher gives the best loads to drivers who never complain', answer: 'Not acceptable', why: 'It rewards silence, not the rules, and drivers notice quickly.' }
    ] } },
    { h: 'Answer the complaint' },
    { exercise: { type: 'choose', prompt: 'A driver complains: "My home time was missed 3 times this month." Records show 2 misses came from shipper delays and 1 from a planning error. What do you tell the driver?', options: [
      { text: 'All three facts, an apology for the planning miss, and what you changed', correct: true, why: 'Honest about each cause, owns the one that was yours, and shows a fix.' },
      { text: 'That shipper delays happen, so none of it counts', correct: false, why: 'Dismisses a real complaint and hides the planning error.' },
      { text: 'That all three were the shipper\'s fault', correct: false, why: 'Not true: one was your planning, and drivers find out.' },
      { text: 'That you\'ll look into it, with no date to come back', correct: false, why: 'An open promise with no date sounds like a brush-off.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A driver refused to drive past their hours last week and has had only short, low-paid loads since. Records confirm it. What is this?', o: ['Possible retaliation: stop it, fix it, report it', 'Normal rotation, since short loads happen to everyone', 'A pay issue for payroll to settle with the driver', 'The driver\'s choice, since they refused a load'], a: 0, e: 'Worse loads after refusing to break hours rules looks like retaliation, which federal law protects drivers against, and the threat of it is coercion under 49 CFR 390.6. Stop it, put the assignments right and report it. Rotation doesn\'t explain a pattern that started with the refusal, and it isn\'t a pay question.' },
    { t: 'scenario', q: 'Two drivers share a board: one averages 2,400 miles a week, the other 1,700. The lower one says it\'s favoritism. What do you check first?', o: ['Time off, requests and truck downtime, then assignments', 'Which driver has been with the fleet longer', 'Which driver the dispatcher gets on with better', 'Whether the lower-mile driver turned down any loads this year'], a: 0, e: 'Start with the explanations that are fair (time off, requested short runs, a truck in the shop), then check how loads were assigned. Seniority isn\'t in the rule, a dispatcher\'s liking is the problem you\'re testing for, and refused loads are only one of the reasons to check.' }
  ],
  takeaways: ['Fair means written rules applied the same way, with reasons recorded.', 'Punishing a driver for refusing to break the rules is retaliation: stop it and report it.'],
  tips: ['Run a monthly miles and home-time check per board and look at the outliers.'],
  mistakes: ['Answering a fairness complaint before checking the records.']
});

/* from 03zzz9z3-audit-ops-expert.js */
restoreDepth('dspexpert.m2.l2', {
  minutes: 22,
  body: [
    { h: 'Why it matters' },
    `On a normal day, forty small decisions made by different people mostly work out. On a storm or outage day they collide: two dispatchers promise the same spare truck, three customers get three different stories, and nobody knows which drivers have stopped. One plan and one person in charge turn the chaos into a list.`,
    { h: 'The first hour' },
    { ig: 'gantt', icon: 'clock', title: 'The first three hours of a storm day (example)', from: '06:00', to: '09:00', ticks: ['06:00', '06:30', '07:00', '07:30', '08:00', '08:30', '09:00'], rows: [
      { l: 'Name the floor lead', s: '06:00', e: '06:10', tone: 'critical' },
      { l: 'Check on drivers in the storm area', s: '06:10', e: '07:10', tone: 'critical' },
      { l: 'Build the disruption board', s: '06:10', e: '06:40' },
      { l: 'Apply the priority rule', s: '06:40', e: '07:20', tone: 'warning' },
      { l: 'First customer updates', s: '07:20', e: '07:50' },
      { l: 'Update management', s: '07:50', e: '08:00' },
      { l: 'Next round of driver checks', s: '08:40', e: '09:00' }
    ], note: 'Drivers first, then the board, then customers and management on a set rhythm.' },
    { h: 'Worked example: two spare trucks, five problems' },
    { table: { head: ['Item', 'What it is', 'Due', 'Priority'], rows: [
      ['A', 'Driver stranded at a road closure, low on fuel', 'Now', '1: safety'],
      ['B', 'Frozen food in a reefer', 'Tomorrow 06:00', '2: temperature'],
      ['C', 'Hospital supplies', 'Tomorrow 10:00', '2: time-critical'],
      ['D', 'Key customer, dry freight', 'Tomorrow', '3: key customer'],
      ['E', 'Spot load at a high rate', 'Any day this week', '4: the rest']
    ] } },
    `Item A isn't a load; it's a person, so it comes first, whatever it takes. The two spare trucks go to B and C. D and E get early calls with new times. The rule decides, so nobody argues about who shouted loudest.`,
    { h: 'A customer update on a storm day' },
    { tabs: [
      { label: 'Vague', body: [
        { dialog: [['Customer', 'Where\'s my load?'], ['Dispatcher', 'There\'s a storm, everything\'s late. We\'ll let you know.']] },
        { ul: ['No load number, no time, no next update.', 'The customer will call again in an hour.'] }
      ] },
      { label: 'Specific', body: [
        { dialog: [['Dispatcher', 'Load 6620: the driver stopped at 05:40 because the interstate is closed by ice, and the state police expect it to reopen about 14:00.'], ['Dispatcher', 'New ETA is tomorrow 08:00 instead of today 16:00. Can your dock take an 08:00 slot? I\'ll update you at 14:00.'], ['Customer', '08:00 is fine.']] },
        { ul: ['Load, cause, new time, a question, and the next update.', 'Says the driver stopped, and doesn\'t push them to go.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: a fallback nobody has tested', text: 'A fallback plan in a drawer fails on the day you need it: the printer is out of toner, the export is a month old, the phone list has old numbers. Test it: once a quarter, run one hour on the paper board and fix whatever broke.' } }
  ],
  practice: [
    { h: 'Apply the priority rule' },
    { exercise: { type: 'classify', prompt: 'Where does each item go on the priority rule?', categories: ['1: Safety', '2: Time-critical or temperature', '3: Key customers', '4: The rest'], items: [
      { text: 'A driver reports chest pain at a rest area', answer: '1: Safety', why: 'A person in danger comes first: get emergency help to them now, before any freight decision.' },
      { text: 'An insulin shipment in a reefer, due tomorrow', answer: '2: Time-critical or temperature', why: 'Temperature-controlled medicine is harmed by delay or warmth.' },
      { text: 'A dedicated grocery account\'s daily dry load', answer: '3: Key customers', why: 'A key account with agreed priority, but dry freight can wait a little.' },
      { text: 'A spot load with flexible delivery', answer: '4: The rest', why: 'No promise or harm from a delay; rebook it in order.' },
      { text: 'A driver stuck overnight on a closed highway with no food', answer: '1: Safety', why: 'The driver\'s wellbeing comes before every load on the board.' },
      { text: 'Frozen seafood with a reefer alarm', answer: '2: Time-critical or temperature', why: 'An alarm means the product may be warming; act before it spoils.' }
    ] } },
    { h: 'When the TMS goes down' },
    { exercise: { type: 'multi', prompt: 'The TMS goes down at 07:00. Which steps are right? Select all that apply.', options: [
      { text: 'Open the latest board export and the phone list', correct: true, why: 'The tested fallback lets the floor keep working from known data.' },
      { text: 'Log every call, change and time on paper', correct: true, why: 'Billing, claims and the next shift need the record later.' },
      { text: 'Name one person to decide conflicting requests', correct: true, why: 'Stops two desks from promising the same truck.' },
      { text: 'Enter the paper log once systems return', correct: true, why: 'The record isn\'t complete until it is back in the system.' },
      { text: 'Stop dispatching until the TMS is back', correct: false, why: 'Drivers and freight keep moving; stopping strands both.' },
      { text: 'Let each dispatcher keep notes their own way', correct: false, why: 'Mixed notes are hard to enter and easy to lose.' }
    ] } },
    { h: 'What went wrong?' },
    { exercise: { type: 'choose', prompt: 'On a storm day two dispatchers promise the last spare truck to two different customers. What failed?', options: [
      { text: 'There was no single person in charge and no single disruption board', correct: true, why: 'One board shows the truck is taken; one lead settles the conflict.' },
      { text: 'One of the dispatchers didn\'t work fast enough', correct: false, why: 'Speed makes it worse when two people work from different lists.' },
      { text: 'The fleet should have had more spare trucks', correct: false, why: 'More trucks hides the gap; the next conflict happens anyway.' },
      { text: 'The customers called at the same time', correct: false, why: 'Customers will always call together on a storm day; the floor needs one plan.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A storm closes a highway. A key customer demands its load anyway, and the driver has stopped. What do you tell the customer?', o: ['The driver stopped safely; here is a new ETA and update time', 'You\'ll ask the driver to try a back road around the closure', 'The load will still arrive on time if the road reopens soon', 'Another truck will drive through the closure for them'], a: 0, e: 'Drivers decide to stop in hazardous conditions, and the floor backs them: give the customer facts, a new time and the next update. Back roads around a closure and a second truck put drivers at the same risk, and an "if" promise sets up another broken time.' },
    { t: 'scenario', q: 'After a 6-hour TMS outage, what makes the review useful?', o: ['Two or three changes to the plan, each with an owner', 'A list of who made mistakes during the outage', 'A thank-you email and a return to normal', 'Agreement that outages are rare and need no plan'], a: 0, e: 'A review is useful when it changes the plan: a daily export, a better phone list, a clearer lead role, each with an owner. Listing mistakes by person makes people hide them, thanks alone changes nothing, and outages come back.' }
  ],
  takeaways: ['On a disruption day the priority rule decides, not the loudest customer.', 'Test the fallback before you need it.'],
  tips: ['Keep a one-page storm-day message template for customers.'],
  mistakes: ['A fallback plan that has never been tried.']
});

/* from 03zzz9z3-audit-ops-expert.js */
restoreDepth('dspexpert.m3.l1', {
  minutes: 21,
  body: [
    { h: 'Why it matters' },
    `A failed load costs money once: a missed-appointment fee, unbilled detention, a rejected load. The same failure next week costs it again, plus the customer's patience. Reviews are cheap: twenty minutes, a timeline and one or two changes. Skipping them is how a floor keeps paying for the same mistake.`,
    { h: 'Worked example: asking "why" until you reach the system' },
    { ig: 'process', icon: 'search', title: 'Load 4471: from refusal to fix', items: [
      { icon: 'thermo', t: 'Load refused', d: 'Product arrived at 41°F; the shipper set 34°F' },
      { icon: 'rotate', t: 'Why warm?', d: 'The reefer ran in cycle mode, not continuous' },
      { icon: 'user', t: 'Why cycle?', d: 'The driver set the unit from habit; the dispatch had no mode' },
      { icon: 'file', t: 'Why no mode?', d: 'The template has a setpoint field but no mode field' },
      { icon: 'clipboard', t: 'The fix', d: 'Add mode and pre-cool fields to the reefer template, this week' }
    ], note: 'Stop asking "why" when you reach something the floor can change for every future load.' },
    { h: 'Running it without blame' },
    { tabs: [
      { label: 'Looking for a name', body: [
        { dialog: [['Lead', 'Who set the reefer wrong?'], ['Dispatcher', 'Not me, I sent the setpoint.'], ['Lead', 'Well, someone messed up. Everyone be more careful.']] },
        { ul: ['Starts with a name, so people defend themselves.', 'Ends with "be careful", which changes nothing.'] }
      ] },
      { label: 'Looking for the gap', body: [
        { dialog: [['Lead', 'Let\'s build the timeline from the messages. 14:02, dispatch sent setpoint 34°F, no mode. 15:30, the driver pre-cooled and loaded. So the instruction never said continuous. Where else could that happen?'], ['Dispatcher', 'On every reefer load that uses that template.'], ['Lead', 'Then the template is the fix. I\'ll add mode and pre-cool fields today. Can you check last month\'s reefer loads for the same gap?']] },
        { ul: ['Starts from the record, not from a name.', 'Finds the fix that protects every future load.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: blameless doesn\'t mean nobody is accountable', text: 'A blameless review looks for the system cause first because that is what prevents a repeat. It doesn\'t excuse deliberate rule-breaking or coercion; those go to the manager through the normal process. Most failures, though, come from a gap the next person would fall into too.' } }
  ],
  practice: [
    { h: 'Run the review' },
    { exercise: { type: 'order', prompt: 'Put a 20-minute load review in order.', items: ['Build the timeline from the load record and messages', 'Find where the plan and reality split', 'Ask why until you reach a system cause', 'Agree one or two actions with owners and dates', 'Check next month whether the fix worked'] } },
    { h: 'Pick the strongest fix' },
    { exercise: { type: 'choose', prompt: 'A review finds three late loads at one receiver because its check-in moved to a different gate. Which action is strongest?', options: [
      { text: 'Update the customer record and the dispatch template with the new gate', correct: true, why: 'Every future load to that receiver carries the right gate automatically.' },
      { text: 'Tell the three drivers to read their messages more carefully', correct: false, why: 'The gate wasn\'t in the messages; the next driver hits the same problem.' },
      { text: 'Email the team about the new gate', correct: false, why: 'Emails are forgotten and new staff never see them.' },
      { text: 'Note the late loads in the drivers\' files', correct: false, why: 'Punishes people for a gap in the information they were given.' }
    ] } },
    { h: 'Choose what to review' },
    { exercise: { type: 'multi', prompt: 'Which loads belong on this month\'s review list? Select all that apply.', options: [
      { text: 'A refused reefer load', correct: true, why: 'A refusal has a clear customer impact and usually a process cause.' },
      { text: 'Detention that was never billed', correct: true, why: 'Lost money with a cause that will repeat if nothing changes.' },
      { text: 'A clever recovery that saved a hospital delivery', correct: true, why: 'Good saves show what works so it can become standard.' },
      { text: 'A dispatcher pressured to push a tired driver', correct: true, why: 'Safety pressure from the dispatch side always deserves a review.' },
      { text: 'Every load that delivered on time', correct: false, why: 'Too many to review, and most teach nothing new.' },
      { text: 'A load 5 minutes late with no customer impact', correct: false, why: 'Reviews go where the cost or the risk is.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Three loads failed this month at different customers, each because a dispatcher missed an appointment change sent by email. What is the system cause to fix?', o: ['Appointment changes arrive by email, outside the board', 'Three dispatchers who don\'t read their emails carefully enough', 'Customers who change appointments too often', 'Too few dispatchers on the floor that month'], a: 0, e: 'The same miss by three people points to the process: changes arrive in email, where they are easy to miss, instead of on the board. Blaming three people won\'t stop the fourth, customers will keep changing times, and staffing wasn\'t the pattern.' },
    { t: 'scenario', q: 'In a review, the timeline shows a dispatcher told a driver to keep driving past their hours. What happens?', o: ['Refer the coercion to the manager; also check the plan', 'Keep it blameless and fix the template', 'Close the review, since the load was delivered on time', 'Let the driver decide whether to report it'], a: 0, e: 'Blameless reviews don\'t cover coercion: telling a driver to break the hours rules goes to the manager through the normal process (49 CFR 390.6). The review still asks why the plan didn\'t fit the driver\'s hours. A delivered load doesn\'t excuse it, and reporting isn\'t the driver\'s burden.' }
  ],
  takeaways: ['Ask why until you reach something the floor can change.', 'Blameless reviews still send coercion and deliberate rule-breaking to the manager.'],
  tips: ['Start each review from the timeline in the messages, not from a name.'],
  mistakes: ['Ending a review with "be more careful".']
});

/* from 03zzz9z3-audit-ops-expert.js */
restoreDepth('dspexpert.m3.l2', {
  minutes: 21,
  body: [
    { h: 'Why it matters' },
    `Without standards, every dispatcher builds their own way of booking a load, and the floor runs at the level of whoever is on shift. New dispatchers learn whichever version they sit next to, and the same miss, such as a missing appointment number or an unrecorded detention start, repeats across boards.`,
    { h: 'Worked example: a booking checklist' },
    { ig: 'card', icon: 'clipboard', title: 'A one-minute booking checklist', form: 'Booking checklist (example)', rows: [
      ['Customer and load number', 'Both on the dispatch'],
      ['Pickup and delivery appointments', 'Confirmation numbers recorded'],
      ['Driver hours', 'Hours left cover the trip with a margin'],
      ['Equipment', 'Trailer type; reefer setpoint and mode'],
      ['Special instructions', 'Gate, check-in, safety gear, lumper'],
      ['Detention terms', 'Free time and notice rule from the rate con']
    ] },
    `Six lines, one minute. The checklist doesn't decide anything for the dispatcher; it makes sure the facts the decision needs are in front of them, every time.`,
    { h: 'Updating a standard' },
    { tabs: [
      { label: 'Fix it later', body: [
        { dialog: [['Dispatcher', 'The reefer checklist doesn\'t mention continuous mode.'], ['Lead', 'Just remember it. I\'ll fix the document when I get time.']] },
        { ul: ['The gap stays for everyone else.', 'Soon three edited copies sit on different drives.'] }
      ] },
      { label: 'Fix it today', body: [
        { dialog: [['Dispatcher', 'The reefer checklist doesn\'t mention continuous mode.'], ['Lead', 'Good catch, thank you. I own that one. I\'ll update it today, date it and replace the old version in the shared folder.'], ['Lead', 'Can you tell the night shift at handover? I\'ll add a change note at the top.']] },
        { ul: ['One owner, one place, a date and a change note.', 'The person who found the gap is thanked, so they report the next one.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: standard work versus judgment', text: 'Standards handle the parts that should be the same every time: what to record, in what order, in which template. Judgment stays for the parts that differ: which driver, which option, what to tell a worried customer. A floor with no standards spends its judgment on remembering steps.' } }
  ],
  practice: [
    { h: 'Standardize, judge or escalate?' },
    { exercise: { type: 'classify', prompt: 'How should each be handled?', categories: ['Standardize', 'Judgment', 'Escalate'], items: [
      { text: 'The fields on every dispatch instruction', answer: 'Standardize', why: 'The same facts are needed every time, so a template should hold them.' },
      { text: 'Which of two good drivers gets a load', answer: 'Judgment', why: 'The rule narrows it down; the final choice depends on the day.' },
      { text: 'The end-of-shift handover format', answer: 'Standardize', why: 'A fixed format makes sure nothing is left out between shifts.' },
      { text: 'How to calm a customer whose load is late', answer: 'Judgment', why: 'Each customer and situation is different; a template can\'t cover the conversation.' },
      { text: 'A rate below the lane minimum', answer: 'Escalate', why: 'It is above the dispatcher\'s authority under the decision list.' },
      { text: 'A $900 hotel bill at night', answer: 'Escalate', why: 'Above the dispatcher\'s spending limit, so it goes to the lead or manager.' }
    ] } },
    { h: 'Ready for the next step?' },
    { exercise: { type: 'choose', prompt: 'A new dispatcher has run a small board for 3 weeks with no missed check calls, clean handovers and two good escalations. What next?', options: [
      { text: 'Move to a normal board with daily check-ins', correct: true, why: 'The work shows readiness, so move on, still with support.' },
      { text: 'Keep them on the small board for the full 8 weeks the plan lists', correct: false, why: 'Readiness, not a date, decides; holding them back wastes a good start.' },
      { text: 'Put them on nights alone to test them', correct: false, why: 'Skipping steps and support sets them up to fail.' },
      { text: 'Move them to a full board with no check-ins', correct: false, why: 'Still needs daily check-ins on the first normal board.' }
    ] } },
    { h: 'Keep standards current' },
    { exercise: { type: 'multi', prompt: 'What keeps a standard current? Select all that apply.', options: [
      { text: 'A named owner', correct: true, why: 'Someone is responsible for updating it when things change.' },
      { text: 'A date and a change note', correct: true, why: 'People can see if it is current and what changed.' },
      { text: 'One copy in one known place', correct: true, why: 'Nobody works from an old copy by mistake.' },
      { text: 'A review after incidents and customer changes', correct: true, why: 'Changes and failures show where it has gone out of date.' },
      { text: 'Printed copies at every desk', correct: false, why: 'Paper copies go stale and stay on desks after the update.' },
      { text: 'Each dispatcher keeping an edited version', correct: false, why: 'Many versions means nobody knows which is right.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Two dispatchers book reefer loads differently, and one forgets the reefer mode every few weeks. What do you change?', o: ['One reefer checklist with a mode line, owned and dated', 'Ask the forgetful dispatcher to copy the other one', 'Let each keep their own way, since both mostly work', 'Send a monthly reminder about reefer mode to the floor'], a: 0, e: 'One owned, dated checklist with a mode line puts the fact in front of every dispatcher every time. Copying a colleague spreads a habit, not a standard, two ways that "mostly work" still fail on some loads, and reminders fade.' },
    { t: 'scenario', q: 'A new hire with five years of dispatch experience starts Monday. How do you use the onboarding steps?', o: ['Same steps, faster if their work shows it', 'Skip to a full board, since they have experience', 'Hold them on shadowing for the full first month', 'Let them choose which steps they need'], a: 0, e: 'Experience helps, but your customers, systems and rules are new to them, so use the same steps and move on as their work shows readiness. Skipping to a full board is the listed mistake, a fixed month ignores their progress, and choosing their own steps skips the evidence.' }
  ],
  takeaways: ['A short checklist puts the facts a decision needs in front of the dispatcher.', 'Every standard has one owner, one place, a date and a change note.'],
  tips: ['Thank the person who reports an out-of-date standard, then fix it that day.'],
  mistakes: ['Several versions of a checklist on different drives.']
});

/* from 03zzz9z4-audit-sec-beginner.js */
restoreDepth('security.m1.l1', {
  minutes: 22,
  body: [
    { h: 'Why one small detail matters' },
    `A thief rarely gets everything from one person. They collect pieces: a lane and pickup day from a load board, a driver's name and truck photo from social media, a parking spot from a chatty call to a shop, and finally a seal number from the desk. Each piece looks harmless on its own. Together they let someone walk up to the right trailer, swap its seal, or turn up at a shipper looking exactly like your driver. That is why "just the city" or "just the unit number" still counts.`,
    { ig: 'process', icon: 'search', title: 'How a thief builds the picture', items: [
      { icon: 'grid', t: 'Load board', d: 'Lane, pickup day, sometimes your company name' },
      { icon: 'users', t: 'Social media', d: 'Driver name, truck photos, "heading to Memphis!"' },
      { icon: 'phone', t: 'A call to a shop or yard', d: '"Is T-214 still parked out back?"' },
      { icon: 'message', t: 'A call to you', d: 'The last missing piece: a seal number or the exact lot' },
      { icon: 'truck', t: 'The theft', d: 'A swapped seal, a stolen trailer or a fake pickup' }
    ], note: 'Every step depends on someone answering a question without checking who asked.' },
    { h: 'Common confusion: "But they knew everything"' },
    `New coordinators often think a caller who knows the driver's name, the unit, the trailer and the pickup time must be genuine. Knowing details is not proof, because each detail can be collected the way the picture above shows. Proof comes from **a channel you control**: you dial the number in the driver file, or the message comes from the assigned truck's ELD unit. The question is never "do they sound right?" but "did I reach them, or did they reach me?"`,
    { h: 'Worked example: the "receiver" asks where the truck is' },
    { tabs: [
      { label: 'Shares too fast', body: [
        { dialog: [['Caller', 'Hi, this is Dana at Ridgeway Receiving (fictional). Your driver on T-214 is due here at 06:00. Where is the truck right now? We\'re planning the dock.'], ['Coordinator', 'Sure, it\'s parked at the drop yard off exit 12 tonight, trailer TR-618.'], ['note', 'Nobody checked the caller ID against the receiver\'s number on file. The caller now knows the trailer, the lot and the night it sits there.']] }
      ] },
      { label: 'Verifies first', body: [
        { dialog: [['Caller', 'Hi, this is Dana at Ridgeway Receiving. Your driver on T-214 is due here at 06:00. Where is the truck right now?'], ['Coordinator', 'Thanks for calling. I\'ll call you straight back on the receiving number we have on file.'], ['Coordinator', '(after the callback reaches the real Dana) T-214 is on schedule; ETA 05:40.'], ['note', 'Even after verifying, the coordinator gives status, not location. A receiver needs to know when the truck arrives, not where the trailer sleeps.']] }
      ] }
    ] }
  ],
  practiceTitle: 'Sort, verify and share the minimum',
  practice: [
    { h: '1. Sort the information' },
    { exercise: { type: 'classify', prompt: 'Which level is each piece of information?', categories: ['Public', 'Internal', 'Sensitive', 'Never share'], items: [
      { text: 'The company\'s main office phone number', answer: 'Public', why: 'It is printed on the website and the trucks, so sharing it gives nobody an advantage.' },
      { text: 'The name of the shop that services your trailers', answer: 'Internal', why: 'Fine for staff and known partners, but a stranger could use it to pose as that shop.' },
      { text: 'Unit numbers on today\'s dispatch board', answer: 'Internal', why: 'Staff use them all day, but outsiders should not get a list of which trucks are working.' },
      { text: 'Where loaded trailer TR-618 is parked tonight', answer: 'Sensitive', why: 'The live location of a loaded trailer goes only to a verified person who needs it for this job.' },
      { text: 'The seal number on a loaded trailer', answer: 'Sensitive', why: 'With the seal number a thief can fit a matching fake seal, so only verified people who need it get it.' },
      { text: 'A driver\'s fuel card PIN', answer: 'Never share', why: 'A PIN goes to the driver only through the company process, never by phone, text or email.' },
      { text: 'The six-digit sign-in code on your phone', answer: 'Never share', why: 'A sign-in code lets someone into your account; nobody legitimate, not even IT, asks for it.' }
    ] } },
    { h: '2. Put the callback in order' },
    { exercise: { type: 'order', prompt: 'A caller asks where a loaded trailer is parked. Put the callback rule in order.', items: ['Pause and write down the caller\'s number and exact words', 'Look up the driver\'s number in the driver file', 'Call back on the number from the file', 'Have the real driver confirm the request', 'Share only what this job needs'] } },
    { h: '3. Pick the strongest check' },
    { exercise: { type: 'choose', prompt: 'A caller says "It\'s Ana in T-305" and asks where her next pickup is. Which check gives you the most confidence?', options: [
      { text: 'Calling Ana back on the number in her driver file', correct: true, why: 'You chose the number, so you reach the real Ana. This is the strongest of the four checks.' },
      { text: 'An ELD message from T-305 saying "this is Ana"', correct: false, why: 'Good, but it proves the message came from the truck, not who is sitting in it.' },
      { text: 'Ana correctly names her last load number', correct: false, why: 'Medium at best: a load number can be learned from an earlier call or a load board.' },
      { text: 'Caller ID shows "Ana T-305" and her usual number', correct: false, why: 'Weak: caller ID can be spoofed to show any name and number.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A caller says they\'re from the shop booked to fix T-214 tomorrow and asks where TR-618 is parked "to plan the tow". Caller ID doesn\'t match the shop\'s number in your vendor file. You:', o: ['Give the lot, since the booking details they quoted are right', 'Share the city only, since the shop expects the unit anyway', 'Call the shop back on the number in your vendor file', 'Ask them to email the request from the shop\'s address'], a: 2, e: 'A caller who knows the booking is still not verified: details can be collected. Calling back on the number in your file reaches the real shop. The city still narrows a thief\'s search, and an email can come from a look-alike or hacked address.' },
    { t: 'mc', q: 'An unverified caller asks four things. Which one can you answer right away?', o: ['Which trucks are working on today\'s dispatch board', 'The main office number for billing questions', 'Which shop services your trailers', 'What time T-214 usually leaves the yard'], a: 1, e: 'The main office number is public. Unit numbers on the board and your vendors are internal (staff and known partners only), and a truck\'s usual departure time is sensitive: it tells a thief when to be waiting.' }
  ],
  takeaways: ['Thieves build a picture from small pieces; every "harmless" detail counts.', 'Knowing details is not proof. A channel you control is.'],
  tips: ['Give status (on time, ETA) instead of location when status is all the caller needs.'],
  mistakes: ['Treating a caller who knows the unit, trailer and driver name as verified.']
});

/* from 03zzz9z4-audit-sec-beginner.js */
restoreDepth('security.m1.l2', {
  minutes: 22,
  body: [
    { h: 'Why it works on good people' },
    `[[Social engineering]] doesn't target careless people. It targets helpful ones. A coordinator who wants to keep loads moving, please customers and help a driver in trouble is exactly who an impersonator wants on the phone. The attacker's plan is to make checking feel rude or slow: a stressed driver, an angry "manager", a customer about to cancel. When a request makes you feel you must act **right now**, that feeling is the signal to slow down.`,
    { ig: 'scale', icon: 'alert', title: 'How much checking does a request need?', stops: [
      { t: 'Routine', d: 'Expected message, known sender, normal content (an ELD status, a shop estimate you were waiting for).', tone: 'success' },
      { t: 'Check first', d: 'Unknown number or new channel, or it asks for a location, seal number or load details.', tone: 'warning' },
      { t: 'Stop and verify', d: 'Changed details: a new bank account, pickup or delivery address, or phone number.', tone: 'warning' },
      { t: 'Refuse and report', d: 'Asks for a password, sign-in code or PIN, or for gift cards and secrecy.', tone: 'critical' }
    ], note: 'The more a request asks you to change or hand over, the more checking it needs.' },
    { h: 'Worked example: the "manager" on WhatsApp' },
    { dialog: [
      ['WhatsApp, unknown number', 'Hi it\'s Rob Hale (ops manager). In a customer meeting, can\'t talk. Need the pickup number and dock time for the Rivermill load tomorrow, customer is asking. Quick please.'],
      ['Coordinator', '(thinks) Rob is a real manager, but this is a number I don\'t have, a new channel and a rush. Pickup details are sensitive.'],
      ['Coordinator', 'Hi, I\'ll send that to your company email now.'],
      ['note', 'The coordinator emails Rob at the address in the company directory and messages him on the company chat. Rob replies an hour later: he never sent it. The coordinator screenshots the WhatsApp with the number showing and reports it to security, who warn the other dispatchers. A pickup number is what a thief needs for a fictitious pickup.']
    ] },
    { h: 'Common confusion: "It came from their real address"' },
    `A message from a partner's real email address or phone number is not automatically safe. Email accounts get hacked, and a hacked vendor mailbox sends payment changes from the genuine address, often as a reply inside a real invoice thread. That is why the rule for changed details is about **the channel you use to check**, not the channel the request came in on: call a number you already had before the message arrived.`
  ],
  practiceTitle: 'Recognize and respond',
  practice: [
    { h: '1. Name the impersonation' },
    { exercise: { type: 'classify', prompt: 'Which kind of impersonation is each message?', categories: ['Fake driver', 'Fake vendor', 'Fake IT support', 'Fake broker or shipper'], items: [
      { text: '"My phone died, I\'m on a friend\'s phone. What\'s the gate code at the drop yard?"', answer: 'Fake driver', why: 'A borrowed phone plus a request for access is the classic opening of a driver impersonation.' },
      { text: 'Text from "Carlos, T-305": "New number, save it. Send my next pickup address here."', answer: 'Fake driver', why: 'A new number plus a request for load details needs a callback on the number in the driver file.' },
      { text: '"We moved banks. Please pay invoice 5120 to the new account below."', answer: 'Fake vendor', why: 'New payment details on an invoice is business email compromise, aimed at accounts payable.' },
      { text: '"Help desk here. Read me the code that just came to your phone."', answer: 'Fake IT support', why: 'Real IT never needs your sign-in code; asking for it is the giveaway.' },
      { text: '"Your password expires today. Sign in on this page to keep your access."', answer: 'Fake IT support', why: 'A sign-in link posing as IT is fake IT support by email, aiming to steal your password.' },
      { text: '"The receiver moved. Deliver load 7731 to our other warehouse 30 miles away."', answer: 'Fake broker or shipper', why: 'A last-minute delivery change from an unverified "broker" can send the load straight to thieves.' },
      { text: '"Shipper here. Your driver should pick up at our overflow lot instead of the main gate."', answer: 'Fake broker or shipper', why: 'A changed pickup place from an unverified contact can lead a loaded truck to people waiting for it.' }
    ] } },
    { h: '2. Respond in the right order' },
    { exercise: { type: 'order', prompt: 'An email asks you to send a trailer\'s location to a "new dispatcher". Put your response in order.', items: ['Don\'t reply, click or send anything', 'Verify through a channel you already trust, such as the company directory', 'Save the evidence: the email with its full sender address', 'Report it to security the same day'] } },
    { h: '3. Spot the red flags' },
    { exercise: { type: 'multi', prompt: 'A call: "This is Officer Grant, state police. I need T-411\'s exact location right now, and don\'t tell dispatch, it could tip off a suspect." Which red flags are there? Select all that apply.', options: [
      { text: 'Authority used to stop you from checking', correct: true, why: 'A police title is used to make checking feel wrong; real officers expect you to follow your company\'s process.' },
      { text: 'Secrecy: "don\'t tell dispatch"', correct: true, why: 'Being told to keep something from your own team is a classic pressure tactic.' },
      { text: 'Urgency: "right now"', correct: true, why: 'A rush leaves no time for a callback, which is exactly what the caller wants.' },
      { text: 'The caller gave a name and a rank', correct: false, why: 'Real officers give their name too; a name is neither proof nor a red flag on its own.' },
      { text: 'The call came during office hours', correct: false, why: 'The time of day says nothing here; attackers call at any hour, busy or quiet.' }
    ] } },
    { callout: { kind: 'info', title: 'Police requests', text: 'Requests from law enforcement for driver or location data go to management or legal, who can verify them. You can take the caller\'s name, agency and callback number and pass them on.' } }
  ],
  checks: [
    { t: 'scenario', q: 'Your fuel card provider\'s real email address sends "updated remittance details" as a reply in last month\'s invoice thread. What does that tell you?', o: ['It could still be fraud: their mailbox may be hacked', 'It is safe, because the address matches your vendor file', 'It is safe if the invoice number and amount are correct', 'It is fraud for certain, so delete it and move on'], a: 0, e: 'Hacked mailboxes send payment changes from the genuine address, often inside a real thread, so the address and invoice details prove nothing. Pass it to accounts payable to verify on a number you already had. Deleting it destroys evidence and assumes something you haven\'t checked.' },
    { t: 'wwyd', q: 'A WhatsApp from an unknown number: "It\'s Rob, ops manager, in a meeting. Send me tomorrow\'s pickup number for the Rivermill load, quick." You:', o: ['Reply with a question that only the real Rob could answer', 'Send it, since Rob is a real manager at your company', 'Contact Rob through the company directory or chat first', 'Send it, but tell Rob afterwards so he knows you did'], a: 2, e: 'A known name on an unknown number, plus a rush, needs checking through a channel you already trust. Quiz questions can be answered from leaked details, and sending first, even with a note afterwards, hands a pickup number to whoever holds that phone.' }
  ],
  takeaways: ['Helpful people are the target; feeling rushed is the warning sign.', 'A message from a real address can still be fraud. Check on a number you already had.'],
  tips: ['Ask yourself: did this request arrive on a channel I chose, or one the sender chose?'],
  mistakes: ['Asking a "quiz" question instead of calling back on a known number.']
});

/* from 03zzz9z4-audit-sec-beginner.js */
restoreDepth('security.m1.l3', {
  minutes: 20,
  body: [
    { h: 'Why it matters' },
    `A driver's home address in the wrong hands can mean a stranger at their door. A live map posted in a 60-person chat can put a high-value load in front of someone who passes it on. Leaks also cost the company: lost customer trust, cargo claims and, for some personal data, legal duties to notify the people affected. Most leaks are not hacks. They are helpful people sharing a little too much, in a channel that was too wide.`,
    { ig: 'process', icon: 'lock', title: 'Three questions before you share', items: [
      { icon: 'user', t: 'Who?', d: 'Is this person verified and part of this job?' },
      { icon: 'filter', t: 'What?', d: 'The minimum this job needs, nothing extra' },
      { icon: 'message', t: 'Where?', d: 'A company channel with the fewest people who need it' }
    ], note: 'If any answer is "not sure", connect people instead of handing out details, or escalate.' },
    { h: 'Worked example: the tow request, two ways' },
    { tabs: [
      { label: 'Over-shares', body: [
        { msg: { kind: 'bad', title: 'Text to the tow company', text: 'T-411 broke down at mile 212 I-40 EB. Driver Dana, cell 555-0142. Trailer has $380k of phones, next pickup Albuquerque 08:00. Driver lives in Tucumcari if you need a ride home for them.' } },
        { ul: ['Personal cell, home town and cargo value: none of it helps the tow.', 'The next pickup tells a stranger where the driver will be tomorrow.'] }
      ] },
      { label: 'Need to know', body: [
        { msg: { kind: 'good', title: 'Text to the tow company', text: 'T-411, tractor with a loaded 53\' trailer, I-40 eastbound mile 212, right shoulder, hazards on. Driver will meet you at the cab. Call the desk at 555-0100 and I\'ll connect you to the driver. PO to follow.' } },
        { ul: ['Exact location, what to tow, who meets them and how to reach the desk.', 'The tow company can do the whole job with this.'] }
      ] }
    ] },
    { h: 'Common confusion: "It\'s internal, so it\'s fine"' },
    `"Internal" is not the same as "need to know". A company chat with drivers, office staff and shop techs is internal, but most of them have no reason to see where a high-value load is parked tonight. Phones get lost, screenshots get forwarded, and people leave the company. Send sensitive details to the people working the problem, not to everyone who could technically see them.`
  ],
  practiceTitle: 'Share the minimum',
  practice: [
    { h: '1. Brief the tow' },
    { exercise: { type: 'multi', prompt: 'A tow company you dispatched is on the way to T-411. Which details do you give them? Select all that apply.', options: [
      { text: 'Exact location: road, direction and mile marker', correct: true, why: 'The tow can\'t find the truck without it, so the exact location is the core of the job.' },
      { text: 'Unit number and what is wrong with it', correct: true, why: 'They need to know what they are towing and how, for example a loaded tractor with a dead engine.' },
      { text: 'Who will meet them and the desk\'s number', correct: true, why: 'A contact lets them coordinate on arrival without getting the driver\'s personal number.' },
      { text: 'The load\'s value, "for insurance"', correct: false, why: 'Cargo value goes through the company\'s insurer if needed; the tow driver doesn\'t need it.' },
      { text: 'The driver\'s next pickup and delivery times', correct: false, why: 'Future stops tell a stranger where the driver and load will be; they have nothing to do with the tow.' }
    ] } },
    { h: '2. Clean up the group message' },
    { exercise: { type: 'choose', prompt: 'You need help finding a tire for T-208 tonight. Which message do you post in the 40-person shop and vendor group?', options: [
      { text: '"T-208 needs a 295/75R22.5 drive tire near I-70 exit 156 tonight. Who can help? Call the desk."', correct: true, why: 'It says what is needed and the general area, and keeps driver and cargo details out of a wide group.' },
      { text: '"T-208 at the I-70 exit 156 truck stop, driver Luis 555-0177, hauling $250k of TVs, needs a tire."', correct: false, why: 'The driver\'s number and the cargo value help nobody fix a tire and put both at risk in a wide group.' },
      { text: '"Anyone near the driver of T-208? Send me your live location and I\'ll forward theirs."', correct: false, why: 'Swapping live locations in a group spreads the most sensitive detail of all.' },
      { text: '"Need a tire tonight, DM me for details."', correct: false, why: 'Too little: vendors can\'t tell if they can help, so you lose time on a road call.' }
    ] } },
    { h: '3. Night desk logins' },
    { exercise: { type: 'multi', prompt: 'You\'re covering the night desk. Which login habits are right? Select all that apply.', options: [
      { text: 'Sign in to the TMS with your own account', correct: true, why: 'Your own login records what you did and can be switched off for you alone.' },
      { text: 'Lock the screen when you walk to the printer', correct: true, why: 'A live map left open shows every truck to anyone passing the desk.' },
      { text: 'Log out of the shared PC at the end of the shift', correct: true, why: 'The next person should not inherit your access or your open sessions.' },
      { text: 'Use the day dispatcher\'s login because it has the right filters', correct: false, why: 'Shared logins hide who did what; ask IT for the access you need.' },
      { text: 'Keep the fuel card portal password on a note under the keyboard', correct: false, why: 'Anyone who lifts the keyboard gets the password; use the approved password manager.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'A mobile mechanic on the way to T-118 asks for the driver\'s personal cell "so I can call when I\'m close". You:', o: ['Text the mechanic the driver\'s cell number', 'Offer a three-way call, or relay the ETA yourself', 'Give the cell, then tell the driver to expect a call', 'Give the mechanic the driver\'s home town instead'], a: 1, e: 'A three-way call, or you relaying the ETA, connects them without the driver\'s personal number leaving the company. Telling the driver afterwards doesn\'t undo the share, and a home town is personal data the mechanic doesn\'t need at all.' },
    { t: 'scenario', q: 'A coworker wants to post TR-540\'s lot and seal number in the 60-person company chat "so everyone knows". Why is that a problem when the chat is internal?', o: ['Internal chats are slower than email for urgent loads', 'Sensitive details go only to people working the job', 'Seal numbers are public anyway, so posting adds nothing', 'It is only a problem if outside vendors are in the chat'], a: 1, e: '"Internal" is not "need to know". Most of the 60 people don\'t need the lot or the seal, and any lost phone or forwarded screenshot can leak them. Seal numbers are sensitive, not public, and staff alone are still far too wide an audience.' }
  ],
  takeaways: ['Ask who, what and where before you share.', 'Internal is not the same as need to know.'],
  tips: ['When a vendor asks for a driver\'s number, offer to connect them instead.'],
  mistakes: ['Giving cargo value or the next pickup to a vendor who only needs a location.']
});

/* from 03zzz9z4-audit-sec-beginner.js */
restoreDepth('security.m2.l2', {
  minutes: 21,
  body: [
    { h: 'Why the seal number matters' },
    `The seal number is the trailer's proof of custody. When it matches the BOL at delivery, everyone accepts that the doors stayed shut since loading. When it doesn't, the question becomes **where** the doors were opened, and that affects who pays for any shortage. A shortage behind an intact, matching seal usually points back to the count at loading. A shortage behind a broken or different seal points at the trip, and the carrier may end up owning the cargo claim. A record of seal checks at each stop narrows the gap from "somewhere in 900 miles" to "at one lot, between 14:10 and 15:00".`,
    { h: 'Seal types in plain words' },
    { table: { head: ['Seal', 'What it is', 'Typical use'], rows: [
      ['Bolt seal', 'A steel bolt and a locking barrel; it must be cut off with bolt cutters', 'High-value and cross-border loads; many meet ISO 17712 "H"'],
      ['Cable seal', 'A steel cable pulled tight through a locking body', 'Doors where a bolt won\'t fit; some meet ISO 17712'],
      ['Plastic or metal strip seal', 'A numbered strip that tears or snaps when removed', 'Lower-value loads and internal moves; shows tampering but is easy to break']
    ] } },
    { callout: { kind: 'info', title: 'Common confusion: "The seal is fine, so the load is fine"', text: 'An intact seal with the right number means the doors were very likely not opened. It doesn\'t prove the count was right at loading, and it doesn\'t catch doors whose hinges or hardware were removed and refitted. That is why View includes the door hardware, not only the seal.' } },
    { h: 'Worked example: the check after a stop' },
    { dialog: [
      ['Driver', 'Back at the truck after my 30-minute break. Seal check done: it reads HS 2219844, matches the BOL. Tug and twist fine. Hinges look normal.'],
      ['Coordinator', 'Thanks. Logged: 15:02, rest area at mile 118, seal HS 2219844 intact. Safe trip.'],
      ['note', 'Thirty seconds of work. If the receiver later finds a different seal, this log shows the trailer was intact at 15:02, so the search starts after that stop.']
    ] }
  ],
  practiceTitle: 'Check, read and react',
  practice: [
    { h: '1. Which check finds it?' },
    { exercise: { type: 'classify', prompt: 'Which step of View, Verify, Tug, Twist catches each problem?', categories: ['View', 'Verify', 'Tug', 'Twist'], items: [
      { text: 'Fresh scratches and a bent hinge pin on the right-hand door', answer: 'View', why: 'Looking over the seal and the door hardware is what finds damage or signs of refitting.' },
      { text: 'Seal reads 0417321; the BOL says 0417382', answer: 'Verify', why: 'Comparing the number character by character with the BOL catches a swapped seal.' },
      { text: 'The BOL says HS 2219884 but the seal reads HS 2219844', answer: 'Verify', why: 'Two swapped digits are still a mismatch; only a character-by-character check catches it.' },
      { text: 'The bolt slides out of the barrel when pulled', answer: 'Tug', why: 'Pulling the seal shows whether it is really locked or was cut and pushed back together.' },
      { text: 'The barrel turns and starts to come loose', answer: 'Twist', why: 'Turning the seal shows whether its locking parts have been tampered with.' }
    ] } },
    { h: '2. What do you tell the driver?' },
    { exercise: { type: 'multi', prompt: 'At a fuel stop, a driver reports the seal on a loaded trailer is cut. Which instructions are right? Select all that apply.', options: [
      { text: 'Keep the doors shut and stay clear of them', correct: true, why: 'Opening or touching the doors can destroy evidence and could put the driver near whoever cut the seal.' },
      { text: 'Photograph the cut seal, the door hardware and the BOL', correct: true, why: 'Photos record the state before anything changes, for security, the police and the claim.' },
      { text: 'Stay with the truck unless it feels unsafe, and call in', correct: true, why: 'Security decides the next steps; moving only if it is unsafe keeps the scene as it was found.' },
      { text: 'Fit a spare seal so the load is protected for the rest of the trip', correct: false, why: 'A new seal without authorization hides the problem and breaks the record of where it happened.' },
      { text: 'Open the doors and count the pallets so the report is complete', correct: false, why: 'Nobody opens the trailer until security says so; the count can wait.' }
    ] } },
    { h: '3. Read the paperwork' },
    { exercise: { type: 'extract', sourceLabel: 'Pickup BOL and delivery receipt (fictional)', source: 'BOL at pickup: Trailer TR-540, Seal HS 2219844, 22 pallets\nDelivery receipt: Seal found HS 2219804, seal intact, 22 pallets counted\nDriver note: rest stop 14:10-14:40, seal not rechecked', fields: [
      { label: 'Seal number on the BOL', accept: ['HS 2219844', 'HS2219844', '2219844'] },
      { label: 'Seal number found at delivery', accept: ['HS 2219804', 'HS2219804', '2219804'] },
      { label: 'Do the numbers match? (yes/no)', accept: ['no'] }
    ] } },
    { accordion: [{ title: 'Show the answer', text: 'The seal found (HS 2219804) differs from the BOL (HS 2219844) in one digit. Even with all 22 pallets counted, it is a seal discrepancy: report it, keep the photos, and let security decide. Because the seal wasn\'t rechecked after the 14:10 stop, nobody can say where the swap happened.' }] }
  ],
  checks: [
    { t: 'scenario', q: 'At delivery the seal number matches the BOL and the seal is intact, but the receiver counts 2 pallets short. What does the matching seal mostly point to?', o: ['A theft during the trip that the seal check missed', 'A count problem at loading, before the seal went on', 'A receiver miscount, so the carrier can refuse the claim', 'A faulty seal that should be sent back to the maker'], a: 1, e: 'An intact seal with the right number means the doors very likely stayed shut, so the likely gap is the count at loading. It still gets noted on the delivery paperwork and reported. A theft on the trip would usually leave a broken or different seal, and nobody can decide on the spot that the receiver is wrong.' },
    { t: 'wwyd', q: 'A shop must open loaded trailer TR-540 (seal HS 2219844) to fix a reefer duct. Security approved it. What must the case notes show afterwards?', o: ['That the shop opened it, with the driver\'s signature', 'The old and new seal numbers, who approved it and when', 'The new seal number only, since the old one is gone now', 'A photo of the cargo, since seal numbers no longer matter'], a: 1, e: 'The record has to connect the old seal to the new one: both numbers, who approved it and when. With only the new number, the receiver sees a seal that doesn\'t match the BOL and nothing explains why. A signature or a cargo photo doesn\'t replace the seal record.' }
  ],
  takeaways: ['A seal record at each stop shows where a problem happened, which affects who owns the claim.', 'Intact and matching is good news, but it doesn\'t prove the count at loading.'],
  tips: ['Ask drivers to send a quick "seal checked, number matches" after every stop where the trailer was left alone.'],
  mistakes: ['Accepting a seal number that is "close enough": one digit off is a mismatch.']
});

/* from 03zzz9z4-audit-sec-beginner.js */
restoreDepth('security.m2.l3', {
  minutes: 21,
  body: [
    { h: 'Why your first words matter' },
    `In an emergency, the first minute decides a lot. A coordinator who starts with "Is the trailer OK?" tells the driver that the load comes first, and a driver who believes that may get out of the cab to check. Start with the driver: are they safe, where exactly are they, and does someone need to call 911 now? Everything about the truck and the cargo can wait until help is on the way.`,
    { h: 'Getting help to the right place' },
    `A 911 call goes to the dispatch center for the area **you** are calling from, not where the truck is. If you call from an office in Ohio for a truck in Nebraska, say so in your first sentence: "I'm calling for a truck driver in danger in Nebraska." The operator can often transfer you; if not, call the police for the truck's area directly. Have the location ready in this order:`,
    { ig: 'card', icon: 'pin', title: 'Location card for emergency services', form: 'Emergency location · T-410 (fictional)', rows: [
      ['State and road', 'Nebraska, I-80 westbound'], ['Mile marker or exit', 'Mile 301, rest area'], ['Nearest town', 'About 6 miles past the last exit sign the driver read'], ['GPS', 'Coordinates from the telematics map'],
      ['Truck', 'White tractor, T-410 on the doors'], ['Trailer', 'TR-532, 53\' dry van'], ['Driver', 'In the locked cab, phone on'], ['Threat', 'Two men at the rear doors, one with bolt cutters']
    ], note: 'Read it out in this order. The road description and the GPS together get police to the right truck fastest.' },
    { h: 'Worked example: a duress call, two ways' },
    { tabs: [
      { label: 'Gives it away', body: [
        { dialog: [['Driver', 'Yes sir. Everything is normal, dispatch. Unit T-140.'], ['Coordinator', 'T-140? You drive T-410. Are you OK? Is someone there with you?'], ['note', 'If someone is listening, the coordinator has just told them the driver signalled for help.']] }
      ] },
      { label: 'Stays normal', body: [
        { dialog: [['Driver', 'Yes sir. Everything is normal, dispatch. Unit T-140.'], ['Coordinator', 'Great, thanks. Call me when you\'re rolling.'], ['note', 'The call ends normally. Then: GPS check, 911 with the location card, security, and every time logged.']] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: "I\'m not sure it\'s duress"', text: 'You don\'t need to be sure. If the signs are there, escalate to security, and to 911 if anything suggests danger. A false alarm costs an awkward follow-up call; a missed duress call can cost a life.' } }
  ],
  practiceTitle: 'Life safety first',
  practice: [
    { h: '1. Duress sign, normal, or 911 now?' },
    { exercise: { type: 'classify', prompt: 'Sort what you hear on a call with a driver.', categories: ['Possible duress sign', 'Normal on its own', 'Emergency: 911 now'], items: [
      { text: 'A driver who always jokes answers "Yes sir, all fine, sir" and hangs up fast', answer: 'Possible duress sign', why: 'Sudden formality from a chatty driver is one of the listed signs; escalate after the call.' },
      { text: 'The driver gives a wrong unit number that you both know is wrong', answer: 'Possible duress sign', why: 'A false detail can be a deliberate signal; don\'t correct it on the call.' },
      { text: 'The driver sounds tired at 02:00 after a long day', answer: 'Normal on its own', why: 'Tiredness late at night is expected; on its own it is not a sign of duress.' },
      { text: 'The driver asks to call back after finishing a shower', answer: 'Normal on its own', why: 'An ordinary reason to call back later, with nothing else unusual, is not a warning sign.' },
      { text: '"Two men are pulling at my cab door and one has a knife"', answer: 'Emergency: 911 now', why: 'A direct threat to the driver is a 911 call right now, not something to analyse.' },
      { text: '"Someone is banging on my door saying they have a gun"', answer: 'Emergency: 911 now', why: 'A threat of a weapon is danger to life: 911 first, then security.' }
    ] } },
    { h: '2. The first minute, in order' },
    { exercise: { type: 'order', prompt: 'A driver calls: someone is trying to break into the trailer. Put your first steps in order.', items: ['Tell the driver to stay in the locked cab', 'Get 911 called, by the driver or by you', 'Give 911 the exact location, unit and trailer', 'Notify security, safety and dispatch', 'Log every call and its time'] } },
    { h: '3. What do you say first?' },
    { exercise: { type: 'choose', prompt: 'A driver calls from a dark rest area: "A pickup truck has parked behind my trailer twice now. Nobody got out." The driver has hours left to drive. What do you say first?', options: [
      { text: '"Are you safe right now? If you can, drive to a lit, busy stop and call me from there."', correct: true, why: 'Safety first, and moving to a safer place is right when the driver feels unsafe and can drive legally.' },
      { text: '"Go back and check the trailer doors so we know if they took anything."', correct: false, why: 'Getting out puts the driver next to strangers for the sake of cargo.' },
      { text: '"Get their plate number and send me a photo."', correct: false, why: 'Never ask a driver to follow, film or confront; they note details only if it is safe.' },
      { text: '"It\'s probably nothing. Call me if they get out."', correct: false, why: 'Brushing it off leaves the driver where they feel unsafe when they could move.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'You\'re in an office in Ohio. A driver in Nebraska can\'t call 911. When you dial 911, what do you say first?', o: ['That the emergency is in Nebraska, with the truck\'s exact location', 'Your company name and the load number, so 911 can look the truck up', 'The driver\'s name and phone number, so police can call them', 'That you need the Ohio state police to contact the driver'], a: 0, e: '911 reaches the center for where you are calling from, so say first that the emergency is in another state and give the exact location; the operator can often transfer you. A load number means nothing to police, a call to the driver may not be safe, and Ohio police can\'t reach a truck in Nebraska.' },
    { t: 'wwyd', q: 'A driver calls and uses the fleet\'s duress phrase: "Tell Maria the blue folder is ready." You:', o: ['Answer normally, end the call, then call security and 911', 'Ask the driver to repeat the phrase so you are sure', 'Ask, quietly, whether someone is in the cab with them right now', 'Call the driver back in ten minutes to check again'], a: 0, e: 'A duress phrase means the driver can\'t talk freely. Keep the call normal, then escalate at once with the GPS location. Asking them to repeat it or asking questions can tip off whoever is listening, and waiting ten minutes loses time the driver may not have.' }
  ],
  takeaways: ['Ask about the driver before the truck or the load.', '911 reaches the center where you are; give the truck\'s state and exact location first.', 'You don\'t need to be sure it\'s duress to escalate.'],
  tips: ['Keep a location card by the phone: state, road, direction, mile marker, GPS, unit, trailer, threat.'],
  mistakes: ['Correcting a wrong unit number on a call that may be a duress signal.']
});

/* from 03zzz9z4-audit-sec-beginner.js */
restoreDepth('security.m3.l1', {
  minutes: 21,
  body: [
    { h: 'Why trucking gets so much phishing' },
    `Trucking runs on email and texts from people you have never met: new brokers, shippers, vendors and drivers, all day, often in a hurry. Attackers copy that rhythm. A fake rate con or "invoice past due" fits right into a busy inbox. They usually want one of three things: your password (to read your email and learn your loads), malware on your computer, or a payment sent to the wrong account. Phishing by text is called [[Smishing|smishing]] and by phone [[Vishing|vishing]]; the signs are the same.`,
    { h: 'Read the real address' },
    `The display name is whatever the sender typed. The address shows where the mail really came from, and in that address the **end** decides: everything before the last part is a label its owner chose.`,
    { table: { head: ['What you see', 'Real domain', 'Safe?'], rows: [
      ['billing@northgatefreight.example', 'northgatefreight.example', 'Yes, if that is the broker\'s known domain'],
      ['billing@northgate-freight.example', 'northgate-freight.example', 'No: one hyphen makes a different domain'],
      ['billing@northgatefreight.example.secure-pay.example', 'secure-pay.example', 'No: the real name is at the end; the start is a decoy'],
      ['support@northqatefreight.example', 'northqatefreight.example', 'No: a "q" in place of the "g"']
    ] } },
    { callout: { kind: 'tip', title: 'Links follow the same rule', text: 'In https://northgatefreight.example.login-check.example/rates the site is login-check.example, not the broker. Hover over a link (or long-press on a phone) to see it before you click.' } },
    { h: 'Worked example: the "past due" invoice' },
    { dialog: [
      ['Email', 'From "Copperline Truck Repair" <ar@copperline-billing.example>: "Invoice 2291 is 30 days past due. Pay today via the link to avoid a service hold."'],
      ['Dispatcher', '(thinks) We do use Copperline, but the address in our vendor file is copperlinerepair.example. And we pay invoices through accounts payable, not through links.'],
      ['Dispatcher', '(calls Copperline on the number in the vendor file) Hi, did you send us a past-due notice for invoice 2291 today?'],
      ['Copperline', 'No, and we don\'t have an invoice 2291. Two other customers called about the same email this morning.'],
      ['note', 'The dispatcher reports it with the company\'s phishing method and tells accounts payable. Nothing was clicked.']
    ] },
    { callout: { kind: 'info', title: 'Common confusion: "The email knew our real invoice number"', text: 'Real details don\'t make a message safe. If a partner\'s mailbox was hacked, the attacker can see real invoices, loads and names. Judge what the message asks you to do (click a link, sign in, change bank details), not how much the sender seems to know.' } }
  ],
  practiceTitle: 'Read, check and report',
  practice: [
    { h: '1. Find the real domain' },
    { exercise: { type: 'extract', sourceLabel: 'Three addresses (fictional)', source: 'A: billing@northgatefreight.example.pay-now.example\nB: https://login.fuelcard.example.account-review.example/\nC: dispatch@rivermill.example', fields: [
      { label: 'Real domain of A', accept: ['pay-now.example'] },
      { label: 'Real domain of B', accept: ['account-review.example'] },
      { label: 'Real domain of C', accept: ['rivermill.example'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Read from the end. A ends in pay-now.example, so northgatefreight.example is only a label at the start. B ends in account-review.example; "login.fuelcard.example" in front of it is a decoy. C has nothing in front of rivermill.example, so that is its real domain.' }] },
    { h: '2. After a click' },
    { exercise: { type: 'order', prompt: 'You clicked a link and typed your password before noticing the page was fake. Put the next steps in order.', items: ['Stop typing and close the page', 'Call IT or security right away', 'Tell them exactly what you clicked and what you entered', 'Follow IT\'s steps to reset the password and sign out other sessions'] } },
    { h: '3. Warning signs on a rate con' },
    { exercise: { type: 'multi', prompt: 'A "rate con" email arrives. Which details are warning signs? Select all that apply.', options: [
      { text: 'Sent from a free webmail address instead of the broker\'s domain', correct: true, why: 'Brokerages send rate cons from their company domain; a free mailbox is easy for anyone to set up.' },
      { text: 'Attached as a ZIP that needs a password given in the email', correct: true, why: 'Password-protected ZIP files are used to slip malware past the company\'s email scanner.' },
      { text: 'For a load nobody on your desk booked', correct: true, why: 'An unexpected rate con is a reason to call the broker on a number you already have.' },
      { text: 'A PDF from the broker\'s usual address for a load you booked', correct: false, why: 'Expected, known sender, normal format: this is what a real rate con looks like.' },
      { text: 'It shows the broker\'s logo and office address', correct: false, why: 'Logos are easy to copy, so they prove nothing, but they are not a warning sign either.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'An email arrives from "Rivermill Logistics" <dispatch@rivermill.example.loads-portal.example>. What is the real sending domain?', o: ['rivermill.example', 'loads-portal.example', 'dispatch.rivermill.example', 'Rivermill Logistics'], a: 1, e: 'The end of the address decides: everything before loads-portal.example is a label its owner chose. "Rivermill Logistics" is only the display name, which anyone can type, and rivermill.example appears only as a decoy at the start.' },
    { t: 'wwyd', q: 'An email from your regular shop\'s real address mentions the actual repair on T-214 and asks you to "re-confirm your login" through a link. You:', o: ['Click it, since the repair details prove it\'s really the shop', 'Report it, and call the shop on the number in your file', 'Reply asking the shop whether the link is safe to use', 'Forward it to the shop manager\'s personal email to check'], a: 1, e: 'Real details and a real address can come from a hacked mailbox; a request to sign in through a link is the warning sign. Report it and check with the shop on a number you already have. Replying reaches whoever controls the mailbox, and forwarding spreads the link.' }
  ],
  takeaways: ['Judge the request, not how much the sender seems to know.', 'The real domain is at the end of the address or link.'],
  tips: ['When in doubt, type the site\'s address yourself or use your bookmark.'],
  mistakes: ['Trusting a message because it mentions a real load, invoice or repair.']
});

/* from 03zzz9z4-audit-sec-beginner.js */
restoreDepth('security.m3.l2', {
  minutes: 20,
  body: [
    { h: 'Why reuse is the big one' },
    `Websites get breached all the time, and lists of stolen email addresses and passwords are sold and shared. Attackers feed those lists into other sites automatically, trying the same pair everywhere. This is called **credential stuffing**. If your work password is the same as your password for a shopping site that leaked years ago, the attacker doesn't need to guess anything. That is why "unique" matters more than "complex".`,
    { h: 'What a good password looks like' },
    { table: { head: ['Example', 'Verdict', 'Why'], rows: [
      ['Summer2025!', 'Weak', 'Short and a common pattern (season, year, symbol), so it is guessed early'],
      ['Tr@ck1ng#7', 'Weak', 'Looks complex but is short, and swapping letters for symbols is predictable'],
      ['four random words, such as copper kettle midnight radish', 'Strong', 'Long, random, easy to type and hard to guess'],
      ['One strong passphrase for both email and the TMS', 'Risky', 'One leak opens both; every system needs its own']
    ] } },
    `Don't use the examples here. Let the company's password manager create and remember long, unique passwords for you, so you only remember one strong passphrase to open the manager. NIST, the U.S. standards body, recommends length over forced complexity and advises against forcing regular password changes unless there is a sign of compromise. Follow your company's rules where they differ.`,
    { h: 'Not all second steps are equal' },
    { ig: 'scale', icon: 'shield', title: 'Second steps, from weaker to strongest', stops: [
      { t: 'Text message code', d: 'Far better than a password alone, but a code can be phished, or the phone number moved to a thief\'s SIM card.', tone: 'warning' },
      { t: 'Authenticator app code or push', d: 'Better. A push that asks you to type a number shown on screen stops "just tap approve" tricks.', tone: 'info' },
      { t: 'Security key or passkey', d: 'Strongest: it only works on the real website, so a fake page can\'t use it.', tone: 'success' }
    ], note: 'Any second step is far better than none. Use the one your company provides.' },
    { h: 'Worked example: the "help desk" call' },
    { tabs: [
      { label: 'Gives the code', body: [
        { dialog: [['Caller', 'Hi, IT help desk. We\'re moving your fuel card portal account to the new system. You\'ll get a code by text, just read it to me.'], ['Coordinator', 'OK... it\'s 418 227.'], ['note', 'The caller already had the password from a phishing page. The code was the last piece. Within minutes, new cards are ordered in the portal and sent to a different address.']] }
      ] },
      { label: 'Refuses and reports', body: [
        { dialog: [['Caller', 'Hi, IT help desk. You\'ll get a code by text, just read it to me.'], ['Coordinator', 'I don\'t share sign-in codes with anyone. I\'ll call the help desk on the number in the directory.'], ['note', 'The real help desk has no such project. Because a code was sent, someone already had the password, so IT resets it straight away.']] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: "I changed my password, so I\'m fine"', text: 'After a takeover, an attacker may have added an inbox rule, a forwarding address or a second sign-in method. Changing the password doesn\'t remove those. That is why you report to IT, who check the whole account, instead of fixing it alone.' } }
  ],
  practiceTitle: 'Protect the account',
  practice: [
    { h: '1. Pick the password' },
    { exercise: { type: 'choose', prompt: 'You\'re setting a new password for the TMS. Which is best?', options: [
      { text: 'A long passphrase of four random words, used only for the TMS', correct: true, why: 'Long, random and unique: guessing it is impractical and no other leak can expose it.' },
      { text: 'Your email password with "TMS" added at the end', correct: false, why: 'Small changes to one password fall to the same leak; attackers try those variations automatically.' },
      { text: 'A 10-character mix of symbols that you also use for the fuel portal', correct: false, why: 'Complex but reused: one leak at either site opens both systems.' },
      { text: 'Your truck number and birth year, so it is easy to remember', correct: false, why: 'Personal details are the first things attackers try, and they are often public.' }
    ] } },
    { h: '2. Protect the fuel card portal' },
    { exercise: { type: 'multi', prompt: 'Which habits protect the fuel card portal account? Select all that apply.', options: [
      { text: 'A unique passphrase stored in the company password manager', correct: true, why: 'A unique password means a leak elsewhere can\'t open the portal, and the manager keeps it safe.' },
      { text: 'Two-step sign-in with an app or a security key', correct: true, why: 'A second step blocks most attacks that start with a stolen password.' },
      { text: 'Reporting a sign-in alert you don\'t recognize', correct: true, why: 'An alert you didn\'t cause means someone may have your password; IT can act before cards are misused.' },
      { text: 'Writing the password inside the fuel card binder cover', correct: false, why: 'Anyone who opens the binder gets the password along with the card details.' },
      { text: 'Sharing one portal login between the day and night desks', correct: false, why: 'Shared logins hide who did what and can\'t be switched off for one person.' }
    ] } },
    { h: '3. Prompts you didn\'t start' },
    { exercise: { type: 'order', prompt: 'Your phone keeps asking you to approve sign-ins you didn\'t start. Put your steps in order.', items: ['Deny the prompt', 'Call IT or the on-call line right away', 'Change your password the way IT tells you', 'Check with IT that no new devices or inbox rules were added'] } }
  ],
  checks: [
    { t: 'scenario', q: 'An attacker tries leaked email-and-password pairs from a shopping site on your company\'s email. What stops them?', o: ['A password that is long but also used for shopping', 'A unique password plus two-step sign-in', 'Changing the work password once a year on schedule', 'A password with symbols in place of some letters'], a: 1, e: 'Credential stuffing works only when the same password is reused. A unique password means the leaked pair doesn\'t work, and two-step sign-in blocks most of what gets through. Length or symbols don\'t help once the password itself is on the list, and a yearly change may come too late.' },
    { t: 'scenario', q: 'You reported a takeover of your email and changed the password. Why does IT still check your mailbox settings?', o: ['To see if you broke a company rule by being phished', 'Attacker rules and forwards survive a new password', 'To restore the emails the attacker may have deleted', 'Because a new password takes a day to start working'], a: 1, e: 'A password change stops new sign-ins, but an inbox rule or forwarding address the attacker added keeps sending your mail out. IT checks for those. Reporting is not about blame, deleted mail is a side issue, and a new password works at once.' }
  ],
  takeaways: ['Unique matters more than complex: reuse turns one leak into many break-ins.', 'A new password doesn\'t undo what an attacker set up; let IT check the account.'],
  tips: ['Let the password manager create passwords; remember one strong passphrase for the manager itself.'],
  mistakes: ['Making a "new" password by adding a number or a system name to an old one.']
});

/* from 03zzz9z4-audit-sec-beginner.js */
restoreDepth('security.m3.l3', {
  minutes: 20,
  body: [
    { h: 'Why a phone is a master key' },
    `A work phone is often signed in to everything at once: email, the TMS, the telematics app, driver chats and the app that approves your sign-ins. Someone holding an unlocked phone doesn't need your password; they are already in. And because the phone receives your sign-in codes, it can be used to reset passwords for other systems too. That is why you lock it, and why you report a missing phone fast.`,
    { h: 'The settings that matter' },
    { table: { head: ['Setting', 'Good choice', 'Why'], rows: [
      ['Screen lock', 'A 6-digit PIN or longer, plus fingerprint or face', 'Stops anyone who picks it up'],
      ['Auto-lock', '1 to 2 minutes', 'A phone left on a counter locks itself'],
      ['Updates', 'Install within days of release', 'Many updates fix security holes attackers already know about'],
      ['Apps', 'Official store, company-approved apps only', 'Fake apps can read messages and steal logins'],
      ['Find and lock', 'Turned on, or managed by IT', 'Lets IT locate, lock or wipe it if it\'s lost'],
      ['Lock-screen previews', 'Hide message content', 'Sign-in codes and load details shouldn\'t show to passers-by']
    ] } },
    { h: 'Public Wi-Fi and charging' },
    `Truck stop and hotel Wi-Fi is shared with strangers. A fake hotspot with a convincing name, such as "TruckStop_Free_WiFi", can watch what you send or show you a fake sign-in page. For work, use the phone's own mobile data or the company's VPN (a protected connection IT sets up). Charge from a wall outlet with your own charger when you can; the FCC warns that public USB charging ports and found cables can be used to load malware.`,
    { h: 'Worked example: the phone left in a vendor\'s truck' },
    { dialog: [
      ['Coordinator', '(14:05, calling IT) I think I left my work phone in a vendor\'s truck at lunch. It might just be in my car.'],
      ['IT', 'Thanks for calling now. I\'ve locked it, and it\'s showing in a parking lot two miles away. I\'m signing you out of email and the TMS as well.'],
      ['Coordinator', 'The vendor just called: it was on their passenger seat. I\'ll have it back in an hour.'],
      ['IT', 'Good. Bring it to me before you unlock it; I\'ll check it and restore your access.'],
      ['note', 'The cost of reporting early: one call and an hour without the phone. If it had been stolen, nothing on it was usable.']
    ] },
    { callout: { kind: 'info', title: 'Common confusion: "I\'ll look for it first"', text: 'Searching first feels responsible, but the risk is highest in the first minutes. Report, then search. If you find it, IT can usually unlock it and restore access the same day.' } }
  ],
  practiceTitle: 'Keep devices safe',
  practice: [
    { h: '1. Safe, risky, or tell IT?' },
    { exercise: { type: 'classify', prompt: 'Sort each situation with a work phone or tablet.', categories: ['Safe', 'Risky', 'Report to IT'], items: [
      { text: 'Phone auto-locks after 1 minute with a 6-digit PIN', answer: 'Safe', why: 'A quick lock and a real PIN stop anyone who finds the phone from getting in.' },
      { text: 'Installing the company TMS app from the official app store', answer: 'Safe', why: 'Approved apps from the official store are the normal way to set up a work phone.' },
      { text: 'Lending your work tablet to your kid for games at the weekend', answer: 'Risky', why: 'Family use brings in unapproved apps and gives others access to work accounts.' },
      { text: 'Reading load details on truck stop Wi-Fi without the VPN', answer: 'Risky', why: 'Shared Wi-Fi can be watched or faked; use mobile data or the company VPN instead.' },
      { text: 'A charging cable on the dispatch desk that nobody recognizes', answer: 'Report to IT', why: 'An unknown cable can carry malware; IT can check it and find out where it came from.' },
      { text: 'Your phone is missing after a stop at a diner', answer: 'Report to IT', why: 'Report within minutes so IT can lock it and sign you out, then go and search.' }
    ] } },
    { h: '2. Lost phone, in order' },
    { exercise: { type: 'order', prompt: 'You can\'t find your work phone after lunch. Put the steps in order.', items: ['Call IT or your manager right away', 'Tell IT which apps and accounts the phone was signed in to', 'Search the places you\'ve been', 'If you find it, let IT check it before you use it again'] } },
    { h: '3. Pick the connection' },
    { exercise: { type: 'choose', prompt: 'You\'re at a hotel and need to send a driver\'s pickup details. Which connection do you use?', options: [
      { text: 'Your phone\'s mobile data, or the company VPN on the hotel Wi-Fi', correct: true, why: 'Mobile data isn\'t shared with strangers, and the VPN protects what you send over shared Wi-Fi.' },
      { text: 'The hotel Wi-Fi, since it needs a room number to join', correct: false, why: 'A room-number login keeps out non-guests, not the other guests sharing the network.' },
      { text: 'The open network with the strongest signal, "Free_TruckStop_WiFi"', correct: false, why: 'Anyone can name a hotspot; a fake one can watch your traffic or show fake sign-in pages.' },
      { text: 'Your personal laptop on the hotel Wi-Fi, without the VPN', correct: false, why: 'A personal device isn\'t managed by IT, and without the VPN the shared Wi-Fi risk is still there.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Why does IT want a lost work phone reported within minutes, even if it\'s probably in your car?', o: ['Unlocked, it already opens email, the TMS and your codes', 'Phones lose their location signal after the first hour', 'IT has to file a police report on the same day', 'The phone company charges more for late lost-phone reports'], a: 0, e: 'A work phone is signed in to almost everything and receives your sign-in codes, so the first minutes matter. IT can lock it, sign you out and wipe it if needed. Location doesn\'t vanish after an hour, a police report isn\'t the point, and the phone company has nothing to do with it.' },
    { t: 'wwyd', q: 'At a truck stop your phone shows two open networks, "TruckStop_Guest" and "TruckStop_Free_WiFi". You need the TMS. You:', o: ['Pick the one with the stronger signal', 'Use mobile data or the company VPN', 'Ask the cashier which network is real, then use it', 'Use either, since the TMS has its own password'], a: 1, e: 'Anyone can create a hotspot with a convincing name, and even the real one is shared with strangers. Mobile data or the VPN keeps the TMS session private. Signal strength and the cashier\'s answer don\'t make shared Wi-Fi safe, and a password typed on a watched or fake network can be stolen.' }
  ],
  takeaways: ['An unlocked work phone opens everything it is signed in to.', 'Report a missing device first, then search.', 'Use mobile data or the VPN on shared Wi-Fi.'],
  tips: ['Hide message previews on the lock screen so codes and load details don\'t show.', 'Carry your own charger and plug it into a wall outlet.'],
  mistakes: ['Searching for a lost phone for hours before telling IT.']
});

/* from 03zzz9z4-audit-sec-beginner.js */
restoreDepth('security.m3.l4', {
  minutes: 20,
  body: [
    { h: 'Why it matters' },
    `Personal data hurts people when it leaks. A home address can lead an angry ex-partner, a debt collector or a thief to a driver's door. A license number and a date of birth are a good start for identity theft. For the company, a leak can mean complaints, lawsuits and, under U.S. state data breach laws, a duty to notify the people affected when data such as Social Security, driver's license or bank account numbers is exposed. The safest data is data that was never copied to places it didn't need to go.`,
    { h: 'Where personal data hides' },
    { tiles: [
      { icon: 'file', title: 'Paperwork', text: 'Driver applications, medical cards, license copies, pay stubs left on the printer.' },
      { icon: 'monitor', title: 'Exports and spreadsheets', text: 'Driver lists pulled from the TMS "just for today" and saved to a desktop.' },
      { icon: 'message', title: 'Chats and email', text: 'Phone numbers and addresses pasted into group chats or long forwarded threads.' },
      { icon: 'image', title: 'Photos and video', text: 'Dash camera clips, and photos of licenses or accident scenes on personal phones.' }
    ] },
    { h: 'Worked example: the address request' },
    { dialog: [
      ['Caller', 'I\'m with a law firm handling a claim against your driver, Marcus Lee. I need his home address to serve papers.'],
      ['Coordinator', 'I can\'t give out any employee\'s personal information. I\'ll pass your request to our management team. What are your name, firm and number?'],
      ['Caller', 'It\'s a legal matter. You\'re required to tell me.'],
      ['Coordinator', 'I understand. Our legal team handles these requests and will contact you. I\'m passing it on now.'],
      ['note', 'The coordinator doesn\'t confirm anything about the driver, writes down the caller\'s details and sends them to the manager. Real legal requests come through formal channels that the company\'s legal team can check.']
    ] },
    { callout: { kind: 'info', title: 'Common confusion: "They already have it, so it\'s fine"', text: 'A caller who reads out a driver\'s address and asks you to "just confirm it" is still asking for personal data. Confirming is sharing. The same rules apply: verify, need to know, or escalate.' } }
  ],
  practiceTitle: 'Need to know in practice',
  practice: [
    { h: '1. Who needs it?' },
    { exercise: { type: 'classify', prompt: 'Which team usually needs each piece of driver data?', categories: ['Payroll or HR', 'Safety and compliance', 'Dispatch'], items: [
      { text: 'Bank account for direct deposit', answer: 'Payroll or HR', why: 'Pay and bank details stay with payroll; nobody else needs them for daily work.' },
      { text: 'Home address for tax forms', answer: 'Payroll or HR', why: 'Home addresses are kept by HR and payroll and rarely go anywhere else.' },
      { text: 'Expiry date of the driver\'s medical card', answer: 'Safety and compliance', why: 'Safety tracks medical cards so drivers stay qualified to drive.' },
      { text: 'Commercial driver\'s license number and expiry', answer: 'Safety and compliance', why: 'License details belong to safety and compliance, who keep the driver\'s qualification file.' },
      { text: 'Today\'s location history for T-122', answer: 'Dispatch', why: 'Dispatch uses location to plan and support the trip, as the job needs.' },
      { text: 'The driver\'s work phone number for load updates', answer: 'Dispatch', why: 'Dispatch needs a way to reach the driver to run the load; that is a normal job need.' }
    ] } },
    { h: '2. Build the list' },
    { exercise: { type: 'multi', prompt: 'A manager asks for a driver list to plan next week\'s training. Which columns do you include? Select all that apply.', options: [
      { text: 'Driver name', correct: true, why: 'The training plan needs to know who is attending.' },
      { text: 'Home terminal', correct: true, why: 'It shows where each driver can attend, which is what planning needs.' },
      { text: 'Work phone or company email', correct: true, why: 'Needed to send each driver the invitation and any changes.' },
      { text: 'Home address', correct: false, why: 'Planning training doesn\'t need where people live; leave it out.' },
      { text: 'Date of birth', correct: false, why: 'Not needed for scheduling, and useful to identity thieves if the list leaks.' },
      { text: 'Pay rate', correct: false, why: 'Payroll data has no place in a training list.' }
    ] } },
    { h: '3. The spare copy' },
    { exercise: { type: 'choose', prompt: 'You printed a driver\'s license copy for a safety file and have a spare copy left. What do you do with it?', options: [
      { text: 'Put it in the locked shred bin', correct: true, why: 'Shredding destroys the copy, so the license number can\'t be read from the trash.' },
      { text: 'Tear it in half and put it in the recycling', correct: false, why: 'Torn paper is easy to tape back together; license copies need shredding.' },
      { text: 'Keep it in your desk drawer in case it\'s needed', correct: false, why: 'Spare copies multiply the places personal data can leak from.' },
      { text: 'Scan it to your personal email before throwing it out', correct: false, why: 'Personal email is outside company control and creates yet another copy.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'A caller reads out a driver\'s home address and says, "Just confirm it\'s right so I can send a gift." You:', o: ['Confirm it, since they already know the address', 'Say you can\'t confirm it, and offer to pass a message on', 'Give a different address to protect the driver', 'Confirm the street and town, but not the house number itself'], a: 1, e: 'Confirming is sharing: it tells the caller their information is right. Offer to pass a message to the driver instead. Giving a false address still engages with an unverified caller, and part of an address is still personal data.' },
    { t: 'scenario', q: 'You exported a driver list with home addresses to your desktop to make labels. The job is done. What now?', o: ['Keep it in a desktop folder named "do not share"', 'Delete it per company procedure and empty the bin', 'Move it to a USB stick so the desktop stays tidy', 'Email it to yourself so it\'s backed up somewhere'], a: 1, e: 'Store and dispose properly: once the job is done, the copy should go, following company procedure. A folder name protects nothing, and a USB stick or personal email makes another copy outside company control.' }
  ],
  takeaways: ['Confirming personal data is sharing it.', 'Copies are the risk: delete or shred them when the job is done.'],
  tips: ['Before exporting a list, ask which columns the task really needs.'],
  mistakes: ['Keeping spare copies of licenses or driver lists "just in case".']
});

/* from 03zzz9z4-audit-sec-beginner.js */
restoreDepth('security.m4.l1', {
  minutes: 21,
  body: [
    { h: 'Why fuel cards are a target' },
    `Diesel is expensive, bought in big quantities and easy to resell, and a fleet card can buy a hundred gallons or more at a time. Stolen card data turns into cash quickly: thieves fill their own trucks or hidden tanks and sell the fuel. Fraud often shows up first as a pattern in the fuel report, which is why coordinators who read that report are an important early warning.`,
    { h: 'How a pump skimmer works' },
    { ig: 'process', icon: 'dollar', title: 'From skimmer to fraud', items: [
      { icon: 'wrench', t: 'Fitted', d: 'A device is hidden inside the pump or over its card reader' },
      { icon: 'copy', t: 'Copied', d: 'Each card used there is copied, sometimes with the PIN' },
      { icon: 'cards', t: 'Cloned', d: 'The data is written onto fake cards' },
      { icon: 'pin', t: 'Used far away', d: 'Fuel is bought elsewhere, often at night and in big fills' }
    ], note: 'That is why "far from the truck\'s GPS" is such a strong flag: the real card is still with the driver.' },
    { h: 'Reading a fuel report' },
    { table: { head: ['Time', 'Place', 'Gallons', 'Product', 'Truck GPS then'], rows: [
      ['Tue 06:12', 'I-40 exit 76, TX', '148', 'Diesel', 'Same stop'],
      ['Tue 06:15', 'I-40 exit 76, TX', '22', 'Reefer fuel', 'Same stop'],
      ['Tue 21:40', 'Exit 9, OK', '190', 'Diesel', '260 miles away'],
      ['Wed 02:05', 'Exit 9, OK', '185', 'Diesel', '310 miles away']
    ] } },
    `The first two lines are normal: a tractor fill and a separate fill for the reefer (the trailer's refrigeration unit, which has its own tank) at the same stop. The last two are the pattern to flag: big night fills, far from the truck, a few hours apart. Flag them with the lines copied exactly; don't call the driver about it yourself.`,
    { h: 'Worked example: the "card company" text' },
    { dialog: [
      ['Driver', '(text) Got a text from "FleetCard Security": my card is locked, reply with the card number and PIN to unlock it. Is that real?'],
      ['Coordinator', 'Don\'t reply and don\'t click anything. The card company won\'t ask for your PIN. I\'m checking with our card admin now.'],
      ['Card admin', 'The card is fine. I\'ve noted it and I\'ll warn the other drivers.'],
      ['Coordinator', 'Your card is fine, keep using it as normal. Send me a screenshot of that text, then delete it.'],
      ['note', 'The screenshot goes to security with the sending number, so they can warn others and report it.']
    ] },
    { callout: { kind: 'info', title: 'Common confusion: "It\'s a small amount, it can\'t be fraud"', text: 'Thieves often test a stolen card with a small purchase first, and some misuse is many small buys over weeks. Small, repeated odd purchases deserve a flag as much as one big one.' } }
  ],
  practiceTitle: 'Read the report, advise the driver',
  practice: [
    { h: '1. Read the report' },
    { exercise: { type: 'extract', sourceLabel: 'Fuel report, card ending 4417 (fictional)', source: 'Truck T-208, tanks 2 x 100 gal\nMon 07:10, exit 152, 160 gal diesel, GPS: same stop\nMon 22:30, exit 31, 210 gal diesel, GPS: 280 mi away\nTue 01:15, exit 31, 75 gal gasoline, GPS: 280 mi away', fields: [
      { label: 'Total tank capacity (gallons)', accept: ['200'] },
      { label: 'How many purchases should be flagged?', accept: ['2', 'two'] },
      { label: 'How far from the truck were they made? (miles)', accept: ['280'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Two 100-gallon tanks hold 200 gallons. The Monday morning fill matches the GPS and fits the tanks. The two night purchases are 280 miles from the truck; one is more than the tanks hold, and the other is gasoline on a diesel truck. Flag both lines, as copied.' }] },
    { h: '2. Fine, flag, or report now?' },
    { exercise: { type: 'classify', prompt: 'Sort each fuel card event.', categories: ['Fine', 'Flag to manager or security', 'Report the card now'], items: [
      { text: 'A diesel fill and a separate reefer fill at the same stop, minutes apart', answer: 'Fine', why: 'Reefer fuel is bought for the trailer\'s unit, so two lines at one stop are normal.' },
      { text: '120 gallons at the usual stop on the route, matching GPS', answer: 'Fine', why: 'Right amount, right place, right product: nothing points to misuse.' },
      { text: 'Four $25 purchases at 03:00 over two weeks, off the route', answer: 'Flag to manager or security', why: 'Small, repeated buys at odd hours away from the route fit card testing or misuse.' },
      { text: 'A fill 300 miles from where the truck\'s GPS shows it', answer: 'Flag to manager or security', why: 'The card was used where the truck wasn\'t, which points to a cloned card.' },
      { text: 'A driver says the card is missing after a stop', answer: 'Report the card now', why: 'A lost card is reported at once so the card admin can block it before it is used.' },
      { text: 'A driver\'s wallet, with the fuel card in it, was stolen at a rest area', answer: 'Report the card now', why: 'A stolen card can be used within minutes; report it right away, and check the driver is safe.' }
    ] } },
    { h: '3. Advise the driver' },
    { exercise: { type: 'multi', prompt: 'A driver asks how to avoid skimmers. Which tips are right? Select all that apply.', options: [
      { text: 'Use a pump near the building, or pay inside if the reader looks odd', correct: true, why: 'Pumps in view of staff are harder to tamper with, and paying inside avoids the pump reader.' },
      { text: 'Check the reader for loose parts, tape or a reader that sticks out', correct: true, why: 'Many skimmers sit on or in the reader and change how it looks or feels.' },
      { text: 'Cover your hand when you type the PIN', correct: true, why: 'Some skimmers use a hidden camera to record the PIN as you type it.' },
      { text: 'Use the pump farthest from the building because it is less busy', correct: false, why: 'Thieves prefer pumps out of the clerk\'s view, so far pumps carry more risk.' },
      { text: 'Give the card number to a caller from the card company if they know your name', correct: false, why: 'A name is easy to find; card companies don\'t ask for the number or PIN by phone or text.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'The fuel report shows two lines at one stop, minutes apart: 150 gal diesel and 25 gal reefer fuel. The truck has 200-gallon tanks. You:', o: ['Flag it: 175 gallons is close to the tank limit', 'Treat it as normal: one fill is for the reefer unit', 'Flag it: two fills close together is a fraud pattern', 'Ask the driver to send photos of both pump displays'], a: 1, e: 'Reefer fuel goes into the trailer unit\'s own tank, so a tractor fill plus a reefer fill at one stop is normal, and 150 gallons fits the tanks. "Two fills close together" is a flag when both go into the tractor or the stops are far apart. Asking the driver for photos is questioning them about fraud, which isn\'t your role.' },
    { t: 'wwyd', q: 'A driver texts: "Reader on pump 14 was wobbly and had tape on the side. My card already went through." You:', o: ['Tell the driver to pay inside next time and carry on', 'Get the card admin to block or watch the card; report the pump', 'Tell the driver to peel off the tape to check the reader', 'Ask the driver to refuel at a different pump with the same card'], a: 1, e: 'The card may already be copied, so the card admin needs to know now, and the station should know about the pump. Paying inside next time doesn\'t protect a card that is already skimmed, touching the device can destroy evidence, and using another pump doesn\'t deal with the copied card.' }
  ],
  takeaways: ['Big night fills far from the truck\'s GPS are the classic skimmer pattern.', 'A separate reefer fill at the same stop is normal; check before you flag.'],
  tips: ['When you flag, copy the exact report lines: time, place, gallons, product and where GPS put the truck.'],
  mistakes: ['Flagging every reefer fill as an over-tank fill.']
});

/* from 03zzz9z4-audit-sec-beginner.js */
restoreDepth('security.m4.l2', {
  minutes: 19,
  body: [
    { h: 'Why the inside matters' },
    `A thief who gets into the yard or the shop can learn more in ten minutes than in a week of phone calls: which trailers are loaded, where the keys hang, what paperwork is on the desk. Some thefts need nothing more than a set of keys and a tractor nobody is watching. Doors, keys and visitor checks are the cheapest controls a fleet has, and they only work if everyone uses them every day.`,
    { ig: 'process', icon: 'shield', title: 'Layers of a secure terminal', items: [
      { icon: 'flag', t: 'Fence and gate', d: 'One way in, checked by staff or a badge' },
      { icon: 'users', t: 'Front desk', d: 'Visitors sign in, get a badge and wait for an escort' },
      { icon: 'lock', t: 'Doors', d: 'Closed and locked; no propping, no tailgating' },
      { icon: 'clipboard', t: 'Keys and paperwork', d: 'Locked away and signed out; nothing about loads in view' },
      { icon: 'monitor', t: 'Screens', d: 'Locked when you step away' }
    ], note: 'Each layer catches what the one before missed. A propped door lets someone skip the front desk entirely.' },
    { h: 'Worked example: the door, two ways' },
    { tabs: [
      { label: 'Holds the door', body: [
        { dialog: [['Visitor', '(arms full of boxes) Could you get the door? Parts delivery.'], ['Dispatcher', 'Sure, go ahead.'], ['note', 'The "delivery" walks past the key cabinet and the board with tonight\'s loads on it. Nobody knows who it was.']] }
      ] },
      { label: 'Polite and firm', body: [
        { dialog: [['Visitor', '(arms full of boxes) Could you get the door? Parts delivery.'], ['Dispatcher', 'Happy to help. Deliveries go through the front desk so they can sign you in; it\'s just around the corner. I\'ll tell them you\'re coming.'], ['note', 'A real delivery driver is used to this. The dispatcher calls the front desk to say someone is on the way.']] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: "Asking feels rude"', text: 'Checking a visitor isn\'t an accusation; it\'s the process, and real visitors expect it. Say it the same way to everyone, smile, and point to the front desk. If someone gets angry or refuses, don\'t argue: step back and call security or your manager.' } }
  ],
  practiceTitle: 'Doors, keys and visitors',
  practice: [
    { h: '1. The end-of-day walk-round' },
    { exercise: { type: 'multi', prompt: 'It\'s 18:00 and you\'re the last one in the dispatch office. Which should you fix or report before you leave? Select all that apply.', options: [
      { text: 'The side door to the yard is propped open with a chair', correct: true, why: 'Close it and report it: a propped door lets anyone in after you leave.' },
      { text: 'Tonight\'s bills of lading are stacked on the desk by the window', correct: true, why: 'Lock them away: load details in view tell an outsider what is worth stealing.' },
      { text: 'A stack of spare seals left on the front counter', correct: true, why: 'Spare seals let a thief replace a cut seal with a matching one; lock them away.' },
      { text: 'The visitor log shows two vendors signed in and out today', correct: false, why: 'A complete log is what good control looks like; there is nothing to fix.' },
      { text: 'Your screen is locked and you are logged out of the PC', correct: false, why: 'That is exactly right before you leave.' }
    ] } },
    { h: '2. Check the visitor' },
    { exercise: { type: 'order', prompt: 'A man in a work shirt says he\'s a new mechanic from an agency. Put your steps in order.', items: ['Greet him and ask who he is here to see', 'Ask him to wait at the front desk', 'Check the agency schedule or call the shop lead', 'If he is booked, sign him in and give him a badge', 'Escort him to the shop lead'] } },
    { h: '3. Keys after hours' },
    { exercise: { type: 'choose', prompt: 'A driver brings back tractor keys at 23:00 and the key box is locked. What\'s the right move?', options: [
      { text: 'Hand them to the night supervisor, who logs and locks them', correct: true, why: 'The keys stay under control and the log shows who has them.' },
      { text: 'Leave them on the dispatch desk with a sticky note', correct: false, why: 'Keys in the open are exactly what a thief in the office looks for.' },
      { text: 'Keep them in the truck\'s cupholder until morning', correct: false, why: 'Keys left in a truck make it easy to drive away.' },
      { text: 'Hang them on the hook by the door so they\'re easy to find', correct: false, why: 'A hook by the door is a key board in plain view.' }
    ] } }
  ],
  checks: [
    { t: 'wwyd', q: 'A courier with arms full of boxes asks you to hold the badge door: "Parts delivery." You:', o: ['Hold it: delivery drivers can\'t badge in', 'Send them to the front desk to sign in', 'Hold it, and watch where they go inside', 'Ask for their company ID, then hold it'], a: 1, e: 'Holding a badge door for someone is how tailgating works, even when the story fits. The front desk signs real deliveries in. Watching them still lets an unknown person inside, and an ID can be faked; checking belongs to the front desk process.' },
    { t: 'scenario', q: 'On the evening walk-round you find two tractor keys missing from the locked box, with no sign-out entry. Who do you tell?', o: ['Security and maintenance, right away', 'The drivers group chat, to ask who took them', 'Nobody yet: check again in the morning', 'The shop lead tomorrow, at the morning meeting'], a: 0, e: 'Missing keys are escalated to security and maintenance at once: a missing key may mean a truck can be driven away tonight. A group chat spreads the news without control, and waiting until morning gives a thief the whole night.' }
  ],
  takeaways: ['Doors, keys and visitors are the cheapest controls; they only work if everyone uses them.', 'Checking visitors is the process, not an accusation.'],
  tips: ['Do a two-minute walk-round before you leave: doors, keys, seals, paperwork, screens.'],
  mistakes: ['Holding a badge door for someone with a good story.']
});

/* from 03zzz9z4-audit-sec-beginner.js */
restoreDepth('security.m4.l3', {
  minutes: 21,
  body: [
    { h: 'Why parking is where theft happens' },
    `A moving truck is hard to steal. A parked one, with the driver asleep or inside a restaurant, is not. Thieves look for three things: a load worth taking, a trailer they can reach unseen, and enough time before anyone notices. A good parking plan takes away at least one of them: a busy, lit, watched lot takes away "unseen"; backing the doors against a wall takes away easy access; a short, planned stop takes away the time.`,
    { h: 'Parking and the hours rules' },
    `Parking has to fit the federal hours-of-service rules. A property-carrying driver may drive at most 11 hours, may not drive after the 14th hour on duty, and then needs 10 consecutive hours off duty before driving again. A driver who runs out of hours has to stop where they are. So plan the secure stop **before** the pickup, with the hours to reach it, not when the clock is almost out.`,
    { ig: 'scale', icon: 'pin', title: 'Overnight parking, from riskiest to safest', stops: [
      { t: 'Ramp or shoulder', d: 'Exposed and unsafe; for emergencies only.', tone: 'critical' },
      { t: 'Empty lot or industrial street', d: 'No witnesses, no lights, nobody to call.', tone: 'critical' },
      { t: 'Busy truck stop or rest area', d: 'Other trucks and people around; better, but open to anyone.', tone: 'warning' },
      { t: 'Secure, fenced, staffed lot', d: 'Gate, cameras and staff; best for loaded high-value trailers.', tone: 'success' }
    ], note: 'Use your company\'s list of approved secure lots on its main lanes.' },
    { h: 'Worked example: planning the night' },
    { dialog: [
      ['Dispatcher', 'Jamal, your laptops load picks up at 14:00. How many driving hours will you have at pickup?'],
      ['Driver', 'About eight and a half, and I\'ll fuel before I go in.'],
      ['Dispatcher', 'Good, that gets you well past the red zone. The gated lot at exit 220 is 290 miles out, about five hours. Don\'t stop before it unless you have to, and call me when you\'re parked.'],
      ['Driver', 'Got it. Doors to the wall if they have a spot.'],
      ['note', 'Hours, fuel, a named secure lot past the red zone, and a check-in. The plan was made before the pickup, not at 22:00.']
    ] },
    { callout: { kind: 'info', title: 'Common confusion: "Stay with the load and watch it"', text: 'A driver is not a security guard. Asking a driver to watch the load, chase people off or sleep in a risky spot "to protect it" puts a person at risk for freight. Plan a safer place instead; if someone threatens the driver, they stay in the locked cab and call 911.' } }
  ],
  practiceTitle: 'Plan the stop',
  practice: [
    { h: '1. Rank the stops' },
    { exercise: { type: 'order', prompt: 'Rank these overnight spots for a loaded electronics trailer, safest first.', items: ['Fenced, staffed lot with cameras, doors backed to a wall', 'Busy, lit truck stop with other trucks around', 'Quiet rest area with a few lights', 'On-ramp shoulder near the shipper'] } },
    { h: '2. Plan the pickup' },
    { exercise: { type: 'choose', prompt: 'A driver has 4 driving hours left and is offered a high-value pickup 30 miles away at 17:00. The nearest secure lot is 260 miles out. Which plan fits the lesson?', options: [
      { text: 'Book the pickup for after the driver\'s 10-hour break', correct: true, why: 'Starting fresh gives the hours to clear the red zone and reach the secure lot.' },
      { text: 'Load at 17:00 and park at a busy truck stop 60 miles out', correct: false, why: 'That is still inside the red zone, and a busy stop is not a secure lot.' },
      { text: 'Load at 17:00 and drive until the hours run out', correct: false, why: 'The driver must then stop wherever the clock ends, probably still in the red zone.' },
      { text: 'Load at 17:00 and ask the driver to stay awake with it', correct: false, why: 'A driver is not a guard, and a tired driver guarding a load is at risk.' }
    ] } },
    { h: '3. At the stop' },
    { exercise: { type: 'multi', prompt: 'A loaded trailer must stop for the night at a truck stop. Which steps lower the risk? Select all that apply.', options: [
      { text: 'Back the trailer doors against a wall or another trailer', correct: true, why: 'The doors can\'t be opened without moving the trailer first.' },
      { text: 'Park in a lit spot near the building and other trucks', correct: true, why: 'Light and witnesses make thieves look elsewhere.' },
      { text: 'Keep the load details off the CB radio and social media', correct: true, why: 'Nobody nearby learns there is something worth stealing.' },
      { text: 'Uncouple the trailer so the tractor can go for food', correct: false, why: 'A loaded trailer on its own is easy for another tractor to hook up and take.' },
      { text: 'Post a photo of the parked truck in the drivers\' group', correct: false, why: 'A photo shows exactly where the load is; keep locations off chats.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A driver will run out of driving hours at about 21:00 with a loaded high-value trailer. When should the secure stop be chosen?', o: ['At 20:30, when the driver starts looking for parking', 'Before pickup, as part of the load plan', 'When the driver reaches the end of the red zone', 'At 21:00, wherever the clock finally runs out'], a: 1, e: 'A driver out of hours must stop where they are, so the secure stop is planned before pickup, with the hours to reach it. Looking at 20:30 leaves few choices, the end of the red zone is not a parking plan, and stopping wherever the clock runs out is how loads end up on ramps.' },
    { t: 'wwyd', q: 'A driver at a truck stop says, "Someone has been checking the trailer doors. Want me to go out and watch the load?" You:', o: ['Yes, but tell them to keep a safe distance from the person', 'No: stay in the locked cab; call 911 if threatened', 'Yes, and take photos of the person for us', 'No: uncouple the trailer and drive off without it'], a: 1, e: 'A driver is not a guard: they stay in the locked cab and call 911 if threatened, and you can support a move to a safer lot if they can drive. Watching or photographing keeps them close to the person, and dropping the trailer leaves the load to whoever is checking the doors.' }
  ],
  takeaways: ['Plan the secure stop before pickup, with the hours to reach it.', 'A driver is not a security guard.'],
  tips: ['Write the secure lot and the check-in time into the load plan itself.'],
  mistakes: ['Leaving the parking choice until the driver is almost out of hours.']
});

/* from 03zzz9z4-audit-sec-beginner.js */
restoreDepth('security.m4.l4', {
  minutes: 19,
  body: [
    { h: 'Why small reports matter' },
    `Security teams see patterns that no single desk can see. One odd call is a curiosity; four odd calls about Friday's loads to four different dispatchers is a plan. A report also starts the clock: a bank may be able to stop a payment if told quickly, IT can lock an account before the damage spreads, and a loaded trailer can be checked before the weekend. A report that turns out to be nothing costs a few minutes. The one nobody made can cost a load.`,
    { h: 'Facts, not guesses' },
    { table: { head: ['Write this (fact)', 'Not this (guess or opinion)'], rows: [
      ['"Caller at 14:22 from 555-0199 asked for TR-540\'s seal number."', '"Some scammer called about a trailer."'],
      ['"Email came from billing@copperline-repairs.example; our file says copperlinerepair.example."', '"Copperline\'s email got hacked again."'],
      ['"Gate camera shows a silver van at 02:10; plate not readable."', '"Probably the same people as last month."'],
      ['"I gave the caller the city before I got suspicious; nothing else."', '(leaving out what you shared)']
    ] } },
    { ig: 'card', icon: 'clipboard', title: 'A complete report', form: 'Security report (fictional)', rows: [
      ['When', 'Tue 14:22'], ['What happened', 'Caller asked for TR-540\'s seal number and parking lot'], ['Who and how', 'Phone, 555-0199, said "Mike from T-214"'],
      ['What you did', 'Declined; called Mike on the file number: he never called'], ['What was shared', 'Nothing'], ['Evidence', 'Call log entry, notes written during the call']
    ], note: 'The five facts from the lesson, plus what was shared, written while it is fresh.' },
    { h: 'Worked example: reporting your own slip' },
    { dialog: [
      ['Coordinator', '(calling security) I need to report something. At 10:05 a caller said they were T-214\'s driver on a borrowed phone. I told them the trailer was at the east drop yard before I called the driver back. The real driver never called.'],
      ['Security', 'Thanks for telling us right away. What number did they call from, and what exactly did you say?'],
      ['Coordinator', '555-0168. I said "it\'s at the east drop yard." Nothing about the seal or the load.'],
      ['Security', 'Good detail. We\'ll get someone to the yard and move the trailer inside the gate.'],
      ['note', 'The slip took ten seconds. Reporting it within five minutes let security protect the trailer the same day.']
    ] },
    { callout: { kind: 'info', title: 'Common confusion: "I\'ll get in trouble"', text: 'Security teams want slips reported fast, because hiding one is what turns it into a loss. Report what happened, including what you shared, and let security decide what to do.' } }
  ],
  practiceTitle: 'Report it right',
  practice: [
    { h: '1. Pick the channel' },
    { exercise: { type: 'classify', prompt: 'Where does each concern go first?', categories: ['Security contact', '911', 'IT', 'HR or ethics line'], items: [
      { text: 'A caller fished for Friday\'s pickup times', answer: 'Security contact', why: 'Suspicious calls go to security, who can link them with other reports.' },
      { text: 'A stranger is photographing trucks at the gate', answer: 'Security contact', why: 'Possible scouting of the yard is a security report, even if nothing has happened yet.' },
      { text: 'A driver says someone is breaking into the cab right now', answer: '911', why: 'Danger to life goes to 911 first, then to security.' },
      { text: 'You typed your password into a fake sign-in page', answer: 'IT', why: 'IT can reset the account and check for damage; call them at once.' },
      { text: 'Your work laptop shows a message demanding payment to unlock your files', answer: 'IT', why: 'A ransom message means likely malware; stop using the laptop and call IT.' },
      { text: 'A coworker keeps photographing load sheets with a personal phone', answer: 'HR or ethics line', why: 'Concerns about a colleague go to HR or an ethics line, with facts only.' }
    ] } },
    { h: '2. Fact or guess?' },
    { exercise: { type: 'multi', prompt: 'Which lines belong in a report about a suspicious van at the gate? Select all that apply.', options: [
      { text: '"Silver van at the gate 02:10 to 02:25, plate not readable"', correct: true, why: 'Time, place and what you saw: facts security can check against the cameras.' },
      { text: '"Camera clip saved; nobody approached the trailers"', correct: true, why: 'Tells security where the evidence is and what did not happen.' },
      { text: '"I stayed inside and called security at 02:12"', correct: true, why: 'What you did, with the time, is one of the five report facts.' },
      { text: '"Probably the gang that hit the other terminal"', correct: false, why: 'A guess can send security in the wrong direction; give facts and let them link it.' },
      { text: '"The night guard was asleep again, as usual"', correct: false, why: 'An accusation, not an observation; if you saw something specific, write exactly what and when.' }
    ] } },
    { h: '3. Write it up in order' },
    { exercise: { type: 'order', prompt: 'You just declined a suspicious caller. Put your report steps in order.', items: ['Write down the time, number and exact words while you remember them', 'Check what, if anything, you shared', 'Send the report to security the way your company requires', 'Answer security\'s follow-up questions'] } }
  ],
  checks: [
    { t: 'wwyd', q: 'You told a caller which yard TR-540 was in before you checked who they were. Ten minutes later you realize it. You:', o: ['Call the driver first, then report it if they seem worried', 'Report it to security now, including what you shared', 'Leave it out of your report, since nothing has happened', 'Wait to see if the caller rings back, then report it'], a: 1, e: 'Security can protect the trailer only if they know now, and they need to know exactly what you shared. Calling the driver first or waiting delays that, and leaving it out means security plans without the one fact that matters most.' },
    { t: 'mc', q: 'Which line belongs in a security report about a suspicious caller?', o: ['"Probably the same gang as last month"', '"Asked for TR-540\'s seal no. at 14:22 from 555-0199"', '"Sounded like a scammer, very pushy"', '"I think someone in dispatch leaked our load list to them"'], a: 1, e: 'A report gives the time, the number and what was asked: facts security can check and link. Guesses about gangs, impressions of the caller and accusations against colleagues aren\'t facts; concerns about a colleague go to HR or an ethics line, with facts.' }
  ],
  takeaways: ['Report your own slips at once, including what you shared.', 'Write facts security can check, not guesses.'],
  tips: ['Keep the report facts on a card by your phone: when, what, who, what you did, what was shared, evidence.'],
  mistakes: ['Leaving out of a report what you shared by mistake.']
});

/* from 03zzz9z5-audit-sec-advanced.js */
restoreDepth('secadvanced.m1.l1', {
  minutes: 22,
  body: [
    { h: 'Why minutes matter' },
    `Cargo thieves rarely fight drivers. They wait for a truck to stop, often soon after pickup, and take the tractor and trailer, or the trailer alone, while the driver is in the store or asleep. Once a load reaches a warehouse and is split up, it is very hard to find. A fast, calm escalation gives police a live location; a slow one gives them a report to file. The losses are large: Verisk CargoNet estimated about $725 million in cargo stolen in the U.S. and Canada in 2025, an average of roughly $274,000 per theft.`,
    { h: 'Signals add up' },
    `One signal alone usually has an ordinary reason. The risk climbs when signals stack. Read every stop on four things: **place** (on route or off, lit truck stop or empty lot, [[Red zone|red zone]]), **time** (mid-afternoon or 02:00, a short stop or a long one), **load** (paper towels or laptops) and **contact** (the driver answers, or the driver and the devices go quiet).`,
    { table: { head: ['Stop', 'Place', 'Time', 'Load', 'Contact', 'Read'], rows: [
      ['T-118, 38 min', 'Truck stop on route', 'Mid-afternoon', 'Frozen poultry', 'Answers', 'Normal: note it'],
      ['T-204, 55 min', 'Rest area on route', '01:30, 10-hour break logged', 'Paper goods', 'Asleep (in break)', 'Normal: don\'t wake the driver'],
      ['T-377, 25 min', 'Unlit lot 3 miles off route', '22:40', 'TVs, $240,000', 'Two calls unanswered', 'Escalate now'],
      ['T-301, 4 min, then GPS dark', 'Industrial park 40 miles from shipper', '02:10 Saturday', 'Computer memory', 'Driver and GPS silent', 'Escalate at once']
    ] } },
    { h: 'A check call that tells you something' },
    `The point of a check call is to learn what is happening without alarming anyone who may be listening. Compare two calls about the same off-route stop.`,
    { tabs: [
      { label: 'Weak call', body: [
        { dialog: [['You', 'Why are you stopped? You\'re off route.'], ['Driver', 'Uh, it\'s fine, I\'m just... it\'s fine.'], ['You', 'OK, get moving soon.']] },
        { ul: ['The accusing opener puts the driver on the defensive.', 'A vague "it\'s fine" is accepted with no reason, no plan and no time to check again.'] }
      ] },
      { label: 'Good call', body: [
        { dialog: [['You', 'Hi Marco, it\'s Jen at dispatch. How\'s it going? I see you stopped near exit 14.'], ['Driver', 'Ramp\'s closed for a crash, they sent everyone through the industrial park.'], ['You', 'Thanks. About how long until you\'re back on the interstate?'], ['Driver', 'Twenty minutes, maybe.'], ['You', 'Great. I\'ll look at the map again at 02:45. Call me if anything changes.']] },
        { ul: ['An open question, then a specific follow-up.', 'A reason you can check on the traffic map, and a time to look again.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'If the answer sounds wrong', text: 'Short answers, a voice that isn\'t the driver\'s, the wrong check word, or "everything\'s fine" from a driver who normally chats are reasons to escalate. Don\'t ask questions that would alarm someone listening; end the call politely and call security.' } },
    { h: 'Common confusion: stopped or dark?' },
    `A stopped truck still reports its position on its normal schedule, with a speed of zero. A dark truck reports nothing. The first tells you where the truck is; the second means you no longer know. That is why GPS going dark right after an unplanned stop is more serious than a long stop that keeps reporting.`
  ],
  practice: [
    { h: '1. Note, call or escalate?' },
    { exercise: { type: 'classify', prompt: 'Read each stop. What do you do?', categories: ['Note it and carry on', 'Call the driver now', 'Escalate to security now'], items: [
      { text: 'Loaded reefer stopped 35 minutes at a truck stop on route, mid-afternoon, driver 6 hours into the day', answer: 'Note it and carry on', why: 'On route, at a normal place and time, with a break likely due soon: it fits a fuel or rest stop.' },
      { text: 'Truck at a rest area at 02:00; the ELD shows a 10-hour break that started at 23:30', answer: 'Note it and carry on', why: 'The logs explain the stop. The driver is resting and shouldn\'t be woken for a routine check.' },
      { text: 'Truck leaves the planned interstate and runs 12 miles down a county road; the traffic map shows no detour', answer: 'Call the driver now', why: 'An unexplained route change needs the driver\'s reason first; it may be a closed ramp or a wrong turn.' },
      { text: 'Laptop load stopped 50 minutes in a lot 5 miles from the shipper at 21:00', answer: 'Call the driver now', why: 'A long red-zone stop with a high-value load needs a quick check call; no answer within your time limit means escalate.' },
      { text: 'GPS goes dark 3 minutes after an unplanned off-route stop at 01:40; load of phones; driver doesn\'t answer', answer: 'Escalate to security now', why: 'Several signs stack: off route, night, high value, device dark and no contact with the driver.' },
      { text: 'Door sensor opens at 23:10 in a truck stop lot 200 miles from the receiver, engine off', answer: 'Escalate to security now', why: 'Doors opening away from the shipper or receiver at night can mean the cargo is being taken right now.' }
    ] } },
    { h: '2. Pull the facts from the alert' },
    { exercise: { type: 'extract', sourceLabel: 'Board alert · 22:41', source: 'T-377 / TR-905 · Stopped 25 min · unlit lot off County Rd 8, 3 mi from I-40 exit 112 · Load: 52-inch TVs, value $240,000 · Calls at 22:27 and 22:34 unanswered', fields: [
      { label: 'Tractor unit', accept: ['T-377'] },
      { label: 'Minutes stopped', accept: ['25'] },
      { label: 'Load value ($)', accept: ['240000', '240,000', '$240,000'] },
      { label: 'Unanswered calls', accept: ['2', 'two'] }
    ] } },
    { h: '3. Past the time limit' },
    { exercise: { type: 'choose', prompt: 'T-377 (TVs, $240,000) has been stopped 25 minutes in an unlit lot 3 miles off route at 22:40. Two calls went unanswered. Your procedure\'s time limit for a high-value load is 15 minutes. You:', options: [
      { text: 'Escalate to security now with the unit, load, location, times and call attempts', correct: true, why: 'The time limit has passed and several warning signs stack up; security needs the facts now.' },
      { text: 'Send an ELD message and wait another 15 minutes for a reply', correct: false, why: 'The time limit has already passed. Another wait only gives thieves more time.' },
      { text: 'Ask a company driver parked 10 miles away to drive by and look', correct: false, why: 'Never send people toward a possible theft; whether police go is security\'s decision.' },
      { text: 'Call the broker to ask whether the receiver changed the plan', correct: false, why: 'Outside contacts about a suspected theft belong to security, and the call wastes the minutes that matter.' }
    ] } },
    { h: '4. Your steps' },
    { exercise: { type: 'order', prompt: 'An unplanned stop shows on the board. Put your steps in order.', items: ['Check context: logs, plan, load value, time and place', 'Call the driver with an open question', 'Listen for the check word and anything that sounds wrong', 'If there is no answer or it sounds wrong, escalate to security within the time limit', 'Keep watching the location and log every update with times'] } }
  ],
  checks: [
    { t: 'scenario', q: 'At 01:15 a $310,000 load of tablets stops 420 miles from the shipper, on route, at a lit truck stop. The ELD shows the driver went off duty for a 10-hour break at 01:12. What fits best?', o: ['Note it; look at the location again during the break', 'Call the driver now to confirm the stop is planned', 'Escalate to security because the load is high value', 'Ask the driver to keep going to the next company yard'], a: 0, e: 'Place, time and logs all explain the stop: on route, a lit truck stop far past the red zone, and a 10-hour break that has just started. Waking the driver for a routine check isn\'t needed, a high value alone isn\'t a reason to escalate, and asking a driver to keep driving after going off duty for a break is pressure you must not apply. Keep watching for a real change: GPS dark, doors open or movement.' },
    { t: 'scenario', q: 'Two alerts at 23:50: T-118 has been stopped 40 minutes but still reports every few minutes; T-226 stopped 4 minutes ago and has sent nothing since. Both are loaded and off route. Which is more urgent?', o: ['T-226: a stop then silence means you lost the truck', 'T-118: the longer stop has given thieves more time', 'Both the same: every off-route stop is urgent', 'Neither yet: wait for the drivers to call in first'], a: 0, e: 'A stopped truck that still reports tells you where it is; a truck that goes dark right after a stop no longer does, which is the classic sign of unplugging or jamming. T-118 still needs a check call, but it isn\'t the more urgent one. Treating every stop the same buries the real alarm, and waiting for the drivers loses minutes.' }
  ],
  takeaways: ['Read every stop on place, time, load and contact; one signal alone usually has an ordinary reason.', 'A stop followed by silence is more urgent than a long stop that keeps reporting.'],
  tips: ['After a check call, agree a time you will look again and write it in the log.', 'Keep a short check-call script at the desk so the open question comes naturally at 3 a.m.'],
  mistakes: ['Opening a check call with an accusation.', 'Waking a driver in a logged 10-hour break for a routine stop.']
});

/* from 03zzz9z5-audit-sec-advanced.js */
restoreDepth('secadvanced.m1.l2', {
  minutes: 21,
  body: [
    { h: 'Three problems that look the same' },
    `An unexplained movement can be a theft in progress, a driver using the truck without permission, or a record that is simply wrong. Each costs something different. A theft loses the unit and maybe the load. Unauthorized use can put an unqualified or uninsured driver on the road and break hours-of-service rules. A wrong record hides who really drove, and the carrier answers for that in an audit. Your quick checks decide which one you are looking at.`,
    { h: 'What the ELD does when nobody logs in' },
    `If a truck moves and no driver is logged in, the ELD records the driving under an "Unidentified Driver" profile (see [[Unassigned driving]]). Federal rules (49 CFR 395.32) require the carrier to review those records and either assign each one to the driver who drove or note why it isn't a driver's time, for example a shop road test. The records are kept for at least 6 months. So an unidentified-driving alert isn't only a security signal: every one of them has to be explained.`,
    { table: { head: ['What you see', 'Most likely', 'Worrying when'], rows: [
      ['Unidentified driving, 2 miles, during shop hours, at a vendor', 'A road test after a repair', 'The shop says nobody took it out'],
      ['Unidentified driving, 0.3 miles, inside the yard', 'A yard move by a yard driver', 'It leaves through the gate'],
      ['Driver A logged in on driver B\'s truck', 'A swap nobody updated on the board', 'Dispatch and both drivers can\'t explain it'],
      ['Logged as personal conveyance, 15 miles to a restaurant at 20:00', 'Personal use your policy allows', 'It is long, loaded against policy, or heads toward the next load']
    ] } },
    { h: 'Common confusion: personal conveyance' },
    `[[Personal conveyance]] (PC) is moving the truck for personal reasons while off duty, such as driving from a hotel to a restaurant. FMCSA allows it only when the driver has been relieved of all work, and never to move a load forward or reposition the truck for the company. Carriers may ban PC, limit the distance, or forbid it with a load on board. So "it was personal conveyance" isn't automatically fine: check your company's PC policy, and pass doubtful cases to safety, who own hours-of-service questions.`,
    { h: 'The first calls, done well' },
    { dialog: [
      ['You', 'Hi, this is Jen at dispatch. Is this the night guard at the Dallas terminal? T-212 just left the yard heading north. Is a yard move or transfer on your sheet?'],
      ['Guard', 'Nothing on my sheet tonight. I saw a pickup drop somebody at the side gate about 01:10.'],
      ['You', 'Thank you. Please don\'t go after it. Can you write down the time and anything you noticed about the pickup?'],
      ['You (to security)', 'Security, T-212 left the Dallas terminal at 01:20 heading north, no driver logged in. The assigned driver, L. Ortiz, has been off duty since 19:00 and isn\'t answering. The guard saw a pickup drop someone at the side gate at 01:10. I\'m sharing the live location in case 40212.']
    ] }
  ],
  practice: [
    { h: '1. What does each event need?' },
    { exercise: { type: 'classify', prompt: 'What does each ELD or telematics event most likely need?', categories: ['Explain and annotate', 'Check with dispatch or the shop', 'Escalate to security now'], items: [
      { text: 'Unidentified driving of 0.2 miles inside the fenced yard at 14:00', answer: 'Explain and annotate', why: 'A short daytime move inside the yard is a yard move; the record still needs a note saying so.' },
      { text: 'Yesterday\'s unidentified driving at the dealer, matched to a road test on the work order', answer: 'Explain and annotate', why: 'Confirmed by the work order, so annotate the record instead of leaving it unassigned.' },
      { text: 'Unidentified driving of 3 miles from a dealer during business hours, not yet confirmed', answer: 'Check with dispatch or the shop', why: 'Probably a road test, but confirm with the shop before you annotate it.' },
      { text: 'A different driver is logged in on T-450 than the board shows', answer: 'Check with dispatch or the shop', why: 'Likely a swap nobody updated; confirm with dispatch and both drivers.' },
      { text: 'T-212 leaves the terminal at 01:20, no login, assigned driver off duty and not answering, nothing scheduled', answer: 'Escalate to security now', why: 'Every legitimate reason has been ruled out and the truck is moving right now.' },
      { text: 'A unit at a closed dealer is moving on a highway on Sunday; the dealer says it should be in their locked lot', answer: 'Escalate to security now', why: 'The vendor has ruled out a road test, so treat it as theft while it is still moving.' }
    ] } },
    { h: '2. The first few minutes' },
    { exercise: { type: 'multi', prompt: 'T-212 is leaving the terminal at 01:20 with no driver logged in. Which checks are worth doing in the first few minutes? Select all that apply.', options: [
      { text: 'The dispatch board for a planned move or transfer', correct: true, why: 'A scheduled move is the most common innocent reason, and it takes seconds to check.' },
      { text: 'The night guard or yard lead', correct: true, why: 'They know about yard moves and may have seen who got into the truck.' },
      { text: 'A call to the assigned driver', correct: true, why: 'If the assigned driver is in the seat and forgot to log in, the case closes quickly.' },
      { text: 'The truck\'s maintenance history for the last year', correct: false, why: 'Old repairs don\'t explain who is driving the truck tonight.' },
      { text: 'A driver in the yard following it to read the plate', correct: false, why: 'Never send people after a possibly stolen truck; give security the live location instead.' },
      { text: 'Waiting until it stops so you can report one clear address', correct: false, why: 'A moving truck is easiest for police to find while you can still share its live location.' }
    ] } },
    { h: '3. Personal conveyance or not?' },
    { exercise: { type: 'choose', prompt: 'A driver\'s ELD shows personal conveyance: 40 miles, loaded, from the receiver toward the next shipper\'s town at 21:00. Your company allows PC only when empty and up to 15 miles. You:', options: [
      { text: 'Note the facts and pass it to safety under the PC policy', correct: true, why: 'It breaks your policy and looks like moving toward the next load, which FMCSA does not count as personal. Safety owns that call.' },
      { text: 'Accept it: off-duty driving is the driver\'s own business', correct: false, why: 'Personal conveyance is limited by FMCSA guidance and your policy; heading toward the next load is not personal.' },
      { text: 'Edit the driver\'s log to show it as on-duty driving', correct: false, why: 'You don\'t change a driver\'s log yourself; the driver and safety handle corrections.' },
      { text: 'Report the truck as possibly stolen to security', correct: false, why: 'The assigned driver is logged in and driving; this is a policy and hours question, not a theft.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'On Monday you find 6 miles of unidentified driving on T-330 from Saturday, 10:05–10:20, while it was at a tire shop. What is the right next step?', o: ['Confirm with the shop, then assign or annotate it', 'Delete the record, since nobody was really driving', 'Assign it to the last driver who used the truck', 'Leave it, as records made at a shop don\'t count'], a: 0, e: 'The carrier must review unidentified driving and either assign it to the person who drove or note why it isn\'t a driver\'s time, such as a road test (49 CFR 395.32). Deleting it isn\'t allowed, guessing the last driver puts false time on their log, and records made at a shop still count.' },
    { t: 'scenario', q: 'At 20:30 T-415, loaded, shows personal conveyance and is 25 miles past the receiver, heading toward its next pickup town. Your policy allows PC only when empty. Who should look at it?', o: ['Safety, with the facts from the ELD', 'Security, as a possible theft in progress', 'Police, since the truck is being misused', 'Nobody: PC time is the driver\'s own time'], a: 0, e: 'The assigned driver is logged in, so this is a policy and hours-of-service question, which safety owns. Security and police are for theft, and personal conveyance is limited by FMCSA guidance and your company\'s policy, so it isn\'t simply the driver\'s own time.' }
  ],
  takeaways: ['Unidentified driving must be explained: assigned to the driver or annotated with the reason.', 'Personal conveyance is limited by FMCSA guidance and your policy; check both before accepting it.'],
  tips: ['Ask the night guard or yard lead first; they see the gate.', 'Annotate confirmed road tests the same day, while the shop still remembers.'],
  mistakes: ['Deleting or ignoring unidentified driving records.', 'Accepting "it was personal conveyance" without checking the policy.']
});

/* from 03zzz9z5-audit-sec-advanced.js */
restoreDepth('secadvanced.m3.l1', {
  minutes: 22,
  body: [
    { h: 'Why the first record matters most' },
    `The first written record is the one everyone builds on. Security uses it to decide what to do, police use it to open a case, the insurer uses it to decide a claim, and months later a lawyer may read it line by line. A note written at 03:30 while the facts are fresh beats a better-worded one written on Monday from memory. Two things weaken a report most: missing times, and opinions mixed in with facts.`,
    { h: 'Fact, source, time' },
    `Write every line so a stranger could check it: **what** you know, **how** you know it (who told you, which system), and **when**. "Seal 0417321 on the doors, per driver photo received 02:47" can be checked. "Seal was wrong" can't.`,
    { tabs: [
      { label: 'Weak note', body: [
        { msg: { kind: 'bad', title: 'Case note', text: 'Driver said someone messed with the trailer last night, seal looks wrong, think it was at the truck stop. Told security.' } },
        { ul: ['No times, no unit or seal numbers, no source.', '"Think it was at the truck stop" is a guess written as a fact.'] }
      ] },
      { label: 'Strong note', body: [
        { msg: { kind: 'good', title: 'Case note', text: '02:41 Driver R. Kim (T-315/TR-540) called: seal on rear doors reads 0417321; BOL seal 0417382. Driver last checked the doors at 01:55 before going into the store.\n02:44 Told driver not to open the doors.\n02:47 Received 4 photos (seal, doors, both sides).\n02:50 Security (A. Diaz) notified by phone.\n02:58 GPS history 00:00–03:00 exported to the case.' } },
        { ul: ['Every line has a time and a source.', 'Anyone can check each fact later.'] }
      ] }
    ] },
    { h: 'Chain of custody in plain words' },
    `[[Chain of custody]] is a list of everyone who had a piece of evidence, and when. It answers one question later: could anyone have changed this? For a cut lock that means who removed it, where it was kept and who it was given to, with dates and times. For digital evidence it means who exported the clip or GPS file, when, and where it is stored. Keep the originals; work from copies.`,
    { table: { head: ['Item', 'Handled by', 'When', 'Where now'], rows: [
      ['Cut padlock from TR-540', 'Driver R. Kim photographed it, then bagged it', '03:20', 'In the cab, then handed to the shop lead'],
      ['Cut padlock from TR-540', 'Shop lead P. Ng received it', '09:10', 'Locked cabinet, shop office'],
      ['Dash camera clip 02:20–02:50', 'Safety analyst exported it', '03:40', 'Case 31877 folder, read-only']
    ] } },
    { callout: { kind: 'info', title: 'Common confusion: a correction is not tampering', text: 'Fixing a mistake openly keeps the record honest: "Correction 05:10: the stop began at 01:50, not 01:15 (GPS history checked)." Changing the old line so nobody can see it was wrong is what looks like tampering.' } }
  ],
  practice: [
    { h: '1. Keep, rewrite or remove?' },
    { exercise: { type: 'classify', prompt: 'Sort each line from a draft incident report.', categories: ['Keep: checkable fact', 'Rewrite: needs a time or source', 'Remove: opinion or guess'], items: [
      { text: '02:47 Received 4 photos from driver R. Kim', answer: 'Keep: checkable fact', why: 'It has a time, a source and something anyone can check later.' },
      { text: 'GPS shows TR-540 stationary 01:50–02:41', answer: 'Keep: checkable fact', why: 'A system record with exact times is exactly what a report needs.' },
      { text: 'Seal on the doors was different', answer: 'Rewrite: needs a time or source', why: 'Give both seal numbers and how you know them: which photo or who read them, and when.' },
      { text: 'Security notified', answer: 'Rewrite: needs a time or source', why: 'Add the time and who you spoke to, so the notification can be checked.' },
      { text: 'The driver was probably asleep', answer: 'Remove: opinion or guess', why: 'A guess about someone\'s conduct isn\'t a fact and can be unfair to them.' },
      { text: 'This lot is always a problem', answer: 'Remove: opinion or guess', why: 'An opinion about the place adds nothing anyone can check in this case.' }
    ] } },
    { h: '2. Save it tonight' },
    { exercise: { type: 'multi', prompt: 'A driver reports a break-in at 02:40. Which evidence should you ask to be saved tonight, not next week? Select all that apply.', options: [
      { text: 'Dash camera footage around the stop', correct: true, why: 'Many cameras record over old footage after a set time, so it can be gone within days.' },
      { text: 'GPS history for the night', correct: true, why: 'Detailed history may be summarized or expire; export the time window now.' },
      { text: 'The driver\'s photos and the call log', correct: true, why: 'Phones get lost and messages get deleted; save copies to the case.' },
      { text: 'The trailer\'s last annual inspection report', correct: false, why: 'It stays on file anyway and doesn\'t show what happened tonight.' },
      { text: 'The driver\'s hours-of-service logs from last month', correct: false, why: 'Last month\'s logs say nothing about tonight\'s break-in and are kept on file anyway.' }
    ] } },
    { h: '3. The shop wants to fix it' },
    { exercise: { type: 'order', prompt: 'A shop calls: the trailer from last night\'s break-in just arrived and they want to fix the doors. Put your steps in order.', items: ['Ask the shop to hold the repair', 'Ask for photos of the doors, lock and seal before anyone touches them', 'Tell security and ask whether they want to inspect or collect anything', 'Note in the work order that the damage is part of a security incident', 'Release the repair when security agrees, and log the time'] } }
  ],
  checks: [
    { t: 'scenario', q: 'At 10:15 the shop lead hands the cut lock from TR-540 to a security officer. What should be written down?', o: ['Who handed it to whom, when, and where it goes', 'That the lock was cut, which security knows already', 'The shop\'s opinion of who cut it and how', 'Nothing more, since the lock is now with security'], a: 0, e: 'That is chain of custody: each handover with names and times, so nobody can later claim the lock was swapped or changed. Repeating that it was cut adds nothing, the shop\'s opinion is a guess, and the handover itself is exactly what needs recording.' },
    { t: 'scenario', q: 'A driver phones at 02:41 to say the seal number on the doors looks different. Which case note line is best?', o: ['02:41 R. Kim (call): seal 0417321, BOL says 0417382', '02:41 Seal problem on TR-540, driver very upset', 'Seal tampered with at the truck stop, as expected', 'Driver says the seal is wrong; will check tomorrow'], a: 0, e: 'It gives the time, the source (the driver\'s call) and both numbers, so anyone can check it. "Driver very upset" leaves out the facts, "as expected" is an opinion with a guess about where it happened, and putting the check off loses time and evidence.' }
  ],
  takeaways: ['Every line: what you know, how you know it, and when.', 'Record each handover of evidence: who, to whom, when, and where it is kept.'],
  tips: ['Export GPS and camera files to a read-only case folder and work from copies.', 'Write the note during the call; tidy the wording later, never the facts.'],
  mistakes: ['Writing the report days later from memory.', 'Handing evidence over without writing down who took it and when.']
});

/* from 03zzz9z5-audit-sec-advanced.js */
restoreDepth('secadvanced.m3.l2', {
  minutes: 20,
  body: [
    { h: 'Why one owner' },
    `In a theft, the first hour brings calls from drivers, shops, customers, brokers, police and insurers. If four people answer them, four versions of the story go out, two people make the same call and nobody makes the one that matters. One owner, usually security, means one timeline, one voice to the outside, and one person who knows what has been done.`,
    { h: 'The outside reports, in plain words' },
    `The table at the top of this lesson says security decides on police, insurer, NICB and CargoNet reports. Here is what each one is.`,
    { table: { head: ['Report', 'What it is', 'Who usually makes it'], rows: [
      ['Police', 'Opens a criminal case; officers enter the VIN and plate in the national stolen-vehicle database', 'Security; anyone calls 911 if a life is at risk'],
      ['Insurer', 'Starts the cargo or equipment claim; policies usually require prompt notice', 'Security or management'],
      ['NICB', 'The National Insurance Crime Bureau, a not-for-profit that works with insurers and police against insurance crime, including vehicle and cargo theft', 'Security, often through the insurer'],
      ['CargoNet', 'A cargo theft information network (part of Verisk) that shares theft alerts with its members and police', 'Security, if the company is a member']
    ] } },
    { h: 'A handoff, done well' },
    { dialog: [
      ['You', 'Security, this is Jen on the overnight desk with a possible cargo theft. Is now a good time?'],
      ['Security', 'Go ahead.'],
      ['You', 'TR-540, loaded with beverages, about $62,000. Rear lock cut and seal missing, at a truck stop in Ontario, California, row F. Reported at 03:12. Driver R. Kim is safe in the cab.'],
      ['Security', 'What have you done so far?'],
      ['You', 'Told the driver not to open the doors, saved four photos and the GPS history, and asked for the camera clip to be saved at 03:25. Not done: police, shipper, insurer. Those are yours.'],
      ['Security', 'Got it. I\'ll call police now. Keep the driver in the cab and send me any update.'],
      ['You', 'Will do. I\'m logging this handoff at 03:31.']
    ] },
    { callout: { kind: 'tip', title: 'Say "not done" out loud', text: 'The most useful line in a handoff is what you have not done. It stops two people calling the same broker, and it stops everyone assuming someone else called the police.' } },
    { h: 'Common confusion: able is not authorized' },
    `Many coordinators can technically do more than they are allowed to: the telematics screen may show an immobilize button, and the shipper's number is in the load file. Being able to do something is not the same as being authorized. Remote immobilization or speed limiting can create a hazard on the road if done at the wrong moment, and a call to the shipper can start a story the company can't take back. Use the authorization table, and when in doubt, ask the incident owner.`
  ],
  practice: [
    { h: 'Practice: the broker calls you' },
    { exercise: { type: 'choose', prompt: 'At 03:20 a broker calls you: "I heard our load on TR-540 had a problem. Was it stolen?" Security owns the incident and hasn\'t spoken to the broker yet. You say:', options: [
      { text: '"Security is handling an incident on that trailer and will call you. Can I take your number for them?"', correct: true, why: 'Polite and true, and it keeps outside notifications with the incident owner.' },
      { text: '"Yes, the lock was cut and some pallets may be gone."', correct: false, why: 'Unconfirmed details given to an outside party can be wrong and can\'t be taken back.' },
      { text: '"I can\'t tell you anything," and end the call', correct: false, why: 'Too abrupt: the broker has a fair interest and should be passed to the owner.' },
      { text: '"Nothing happened, everything is fine."', correct: false, why: 'False reassurance damages trust when the facts come out.' }
    ] } },
    { h: 'Practice: build the handoff' },
    { exercise: { type: 'multi', prompt: 'Which belong in your handoff to security? Select all that apply.', options: [
      { text: 'What is known, with times', correct: true, why: 'Security decides what to do next from the confirmed facts and their times.' },
      { text: 'The driver\'s condition and where they are', correct: true, why: 'Life safety comes first, so security needs this at once.' },
      { text: 'What you have done and what you have not done', correct: true, why: 'It prevents repeated calls and missed steps.' },
      { text: 'Your theory about who did it', correct: false, why: 'A guess can mislead the investigation and be unfair to someone.' },
      { text: 'The driver\'s full employment history', correct: false, why: 'It isn\'t needed to respond now; security can ask HR later if it matters.' },
      { text: 'Every note from the last week of shift logs', correct: false, why: 'Too much: the owner needs this incident\'s facts, not unrelated history.' }
    ] } },
    { h: 'Practice: decide or escalate?' },
    { exercise: { type: 'classify', prompt: 'Who acts on each item?', categories: ['Do it now yourself', 'Escalate to security', 'Escalate to management'], items: [
      { text: 'Call 911: the driver says a man with a knife is at the cab door', answer: 'Do it now yourself', why: 'A life is at risk, so you call 911 first and tell security right after.' },
      { text: 'Ask the shop to hold a repair on forced doors', answer: 'Do it now yourself', why: 'Holding a repair to keep evidence is within the coordinator\'s role.' },
      { text: 'Report the stolen trailer to police, with no one in danger', answer: 'Escalate to security', why: 'Security owns police contact when no life is at risk.' },
      { text: 'Use the remote immobilizer on a moving stolen truck', answer: 'Escalate to security', why: 'Security decides, with management approval, because stopping a truck can create a hazard.' },
      { text: 'Return a TV station\'s call about the theft', answer: 'Escalate to management', why: 'Only management speaks to the media.' },
      { text: 'Decide whether to keep hauling for a customer after repeated thefts', answer: 'Escalate to management', why: 'A major business decision like this belongs to management.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'The telematics screen shows an "immobilize" button for a stolen truck now moving at 55 mph. Security hasn\'t answered yet. What do you do?', o: ['Keep trying security and share the live location', 'Press it, since stopping the truck ends the theft', 'Press it once the truck slows below 20 mph', 'Ask the driver who reported it whether to press it'], a: 0, e: 'Remote immobilization is a security decision with management approval, because stopping a truck at the wrong moment can create a hazard. Your job is to reach the owner (the next person on the on-call list if security doesn\'t answer) and keep the live location flowing. Pressing it at any speed, or letting the driver decide, takes a decision that isn\'t yours.' },
    { t: 'scenario', q: 'A new coordinator asks who reports a stolen trailer to the insurer and to NICB. In most fleets, who does?', o: ['Security or management, per company practice', 'The coordinator who first found it missing', 'The driver who last had the trailer', 'The shop that last worked on the unit'], a: 0, e: 'Outside reports, to police, the insurer and theft networks such as NICB or CargoNet, are made by the incident owner, usually security or management. The coordinator gathers the details; the driver and the shop give their facts to the owner.' }
  ],
  takeaways: ['Say what is not done in every handoff.', 'Being able to do something on a screen is not the same as being authorized to.'],
  tips: ['Log the time of each handoff and the person you handed off to.', 'Pass outside callers to the incident owner politely, with a promise of a call back.'],
  mistakes: ['Pressing a remote immobilize button without security\'s decision.', 'Giving a broker or shipper unconfirmed details.']
});

/* from 03zzz9z5-audit-sec-advanced.js */
restoreDepth('secadvanced.m4.l1', {
  minutes: 22,
  body: [
    { h: 'Why it matters' },
    `[[Business email compromise]] is one of the costliest frauds there is. In 2024 the FBI's Internet Crime Complaint Center ([[IC3]]) logged 21,442 BEC complaints with reported losses of about $2.77 billion. Trucking is an easy target: carriers, brokers, shops and fuel vendors send invoices and bank details by email every day, and one changed account number can redirect weeks of payments.`,
    { h: 'Why speed decides recovery' },
    `Banks can sometimes freeze money before the criminal moves it on. The FBI's Recovery Asset Team works with banks on this: in 2024 it acted on 3,020 reports of fraudulent transfers totaling about $848 million and froze about $562 million, a 66% success rate. It only works when the report is fast. Once money is split across accounts or sent abroad, it is usually gone. That is why the first step is telling AP and your manager at once, not writing a full report first.`,
    { h: 'Read the address, not the name' },
    `A display name such as "Ridgeline Freight AP" can sit on top of any address. A [[Lookalike domain|lookalike domain]] often differs from the real one by a swapped letter or an added word.`,
    { table: { head: ['Real', 'Fraud', 'What changed'], rows: [
      ['ap@ridgelinefreight.example', 'ap@ridgelinefrieght.example', 'Two letters swapped'],
      ['billing@kestrelhaul.example', 'billing@kestrelhaul-pay.example', 'An extra word in the domain'],
      ['Reply in the usual thread', 'Same thread, but replies go to a different address', 'The conversation was hijacked'],
      ['Account ending 4410 for two years', 'New account ending 9921, "effective today"', 'New account plus urgency']
    ] } },
    { h: 'The callback, done well' },
    `[[Callback verification]] means calling the vendor on a number you already had, from the vendor file or onboarding, never one from the email.`,
    { dialog: [
      ['AP clerk', 'Hi, this is Sam in accounts payable at Harbor Line Logistics. I\'m calling the number we have on file for Ridgeline Freight. We got an email today asking us to change your bank details. Did you send it?'],
      ['Carrier', 'No, we haven\'t changed anything.'],
      ['AP clerk', 'Thanks. Payment stays on the account we already have. Our security team will contact you with the details. You may want your IT to check your email; the message came from inside our invoice thread.']
    ] }
  ],
  practice: [
    { h: 'Practice: the bank change email' },
    { exercise: { type: 'choose', prompt: 'An email in a real invoice thread from Ridgeline Freight says: "Our bank changed, please use the new account for invoice 7721, payment due today." The signature has a new phone number. You are in AP. You:', options: [
      { text: 'Call Ridgeline on the number in the vendor file before changing anything', correct: true, why: 'A callback on a number you already had reaches the real carrier, not whoever sent the email.' },
      { text: 'Call the new number in the signature to confirm', correct: false, why: 'If the email is fake, that number rings the fraudster, who will happily confirm.' },
      { text: 'Reply asking them to confirm the change in writing', correct: false, why: 'A reply goes back into the same thread the fraudster may control.' },
      { text: 'Make the change but pay only half until they confirm', correct: false, why: 'Half a payment to a fraudster is still lost money.' }
    ] } },
    { h: 'Practice: warning signs' },
    { exercise: { type: 'multi', prompt: 'Which are warning signs in a payment email? Select all that apply.', options: [
      { text: 'New bank details "effective today"', correct: true, why: 'Urgency plus a new account is the classic BEC pattern.' },
      { text: 'A sender address one letter off the usual one', correct: true, why: 'A lookalike address is made to pass a quick glance.' },
      { text: 'A request to keep the change quiet "for audit reasons"', correct: true, why: 'Secrecy stops the second person who would catch the fraud.' },
      { text: 'An invoice number that matches your open invoice', correct: false, why: 'That is normal, and fraudsters copy it too, so it is not a warning sign by itself.' },
      { text: 'Payment to the account you have paid for two years', correct: false, why: 'Paying the account already on file is the safe default, not a warning sign.' }
    ] } },
    { h: 'Practice: who does what after the money left' },
    { exercise: { type: 'classify', prompt: 'A payment went to a fraudster\'s account. Who handles each step?', categories: ['You (desk or AP clerk)', 'Finance and security', 'IT'], items: [
      { text: 'Tell AP and your manager the moment you notice', answer: 'You (desk or AP clerk)', why: 'Noticing and telling at once is your part, and speed is everything here.' },
      { text: 'Keep the fraud emails and don\'t delete them', answer: 'You (desk or AP clerk)', why: 'Everyone who received them keeps them; they are evidence for the bank and the FBI.' },
      { text: 'Ask the bank to stop or recall the transfer', answer: 'Finance and security', why: 'Only finance can instruct the company\'s bank, and the bank decides whether funds can be frozen.' },
      { text: 'File the IC3 report', answer: 'Finance and security', why: 'The company\'s procedure names who reports to the FBI; a desk doesn\'t do it alone.' },
      { text: 'Check whether a company mailbox was taken over', answer: 'IT', why: 'Mailbox sign-ins, forwarding rules and logs are IT\'s to examine.' },
      { text: 'Reset passwords and turn on two-step sign-in for the affected mailbox', answer: 'IT', why: 'Locking the attacker out of company systems is an IT job.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'AP gets an email from "Ridgeline Freight AP" asking to update bank details. The display name is right, but the address is ap@ridgelinefreight-billing.example. What does that tell you?', o: ['Treat it as possible BEC and do a callback', 'It\'s safe, since the display name is correct', 'It\'s safe if the logo and signature match', 'Change it, then confirm on the next invoice'], a: 0, e: 'A display name can sit on top of any address, and an added word in the domain is a common lookalike trick, so verify by calling the number on file. Logos and signatures are easy to copy, and confirming after the change can be too late.' },
    { t: 'scenario', q: 'At 10:40 you learn a $26,000 payment went to a fraudster\'s account at 09:15. A colleague wants to write the full incident report first "so the facts are right". Why is that the wrong order?', o: ['Banks can freeze funds only before they move on', 'IC3 accepts reports only on the same day', 'Reports written first can\'t be used as evidence', 'Insurers refuse claims if the report comes first'], a: 0, e: 'Money is recovered mainly when the bank hears fast, before it is split or sent abroad. IC3 has no same-day rule, an early report is fine as evidence, and insurers don\'t refuse claims for that; the report just must not delay the call to AP, your manager and the bank.' }
  ],
  takeaways: ['Read the actual address, not the display name.', 'Speed decides whether a bank can freeze the money.'],
  tips: ['Keep vendor phone numbers from onboarding in the vendor file, never from invoices.', 'Treat "keep this quiet" in a payment request as a reason to tell someone.'],
  mistakes: ['Writing the full report before telling AP and the bank.', 'Trusting a display name or a logo.']
});

/* from 03zzz9z5-audit-sec-advanced.js */
restoreDepth('secadvanced.m4.l2', {
  minutes: 22,
  body: [
    { h: 'Why it is growing' },
    `Deceiving a shipper is easier than breaking into a trailer: there is no lock to cut and no alarm, and the freight leaves on a signed BOL. Verisk CargoNet counted 2,646 confirmed cargo thefts in the U.S. and Canada in 2025, up 18% on 2024, with an average loss of about $274,000, and expects "theft by deception" groups to keep trying to misdirect loads tendered to legitimate carriers. Food and beverage was the most stolen category.`,
    { h: 'Where the deception gets in' },
    { ig: 'process', icon: 'route', title: 'A fictitious pickup, step by step', items: [
      { icon: 'monitor', t: 'Booking', d: 'A fake or hijacked carrier wins the load' },
      { icon: 'mail', t: 'Change', d: '"New driver, new truck" email' },
      { icon: 'truck', t: 'Arrival', d: 'Truck with matching paperwork' },
      { icon: 'file', t: 'Release', d: 'Shipper signs the BOL' },
      { icon: 'alert', t: 'Gone', d: 'Tracking never starts' }
    ], note: 'Every step is a chance to catch it: vet the carrier, call back on changes, match truck and driver at the dock.' },
    { h: 'A dock call, done well' },
    { dialog: [
      ['Shipper', 'Your driver for load 48213 is here. The truck says "Plains Arrow Cartage", plate ending 7KD. He has the pickup number.'],
      ['You', 'Thanks for calling. We booked Kestrel Haulers, unit K-221, driver D. Mensah. Please hold the freight; don\'t load yet.'],
      ['Shipper', 'He says Kestrel passed the load to them this morning.'],
      ['You', 'I\'ll call Kestrel on the number in our carrier file now and call you back within 10 minutes. If he wants to leave, let him go; please note the plate and the time.'],
      ['You (6 minutes later)', 'Kestrel says they never passed the load on. Please don\'t release it. Our security team is calling the police and will contact you.']
    ] },
    { callout: { kind: 'warning', title: 'Common confusion: the pickup number', text: 'A correct pickup number is a good sign, not proof. If the booking or the carrier\'s email was hijacked, the thief has the pickup number too. It has to match together with the carrier, the truck and the driver.' } }
  ],
  practice: [
    { h: 'Practice: a truck that doesn\'t match' },
    { exercise: { type: 'order', prompt: 'A truck at the dock doesn\'t match the booking. Put the steps in order.', items: ['Ask the shipper to hold the freight', 'Get the company name, plate and driver name the shipper sees', 'Call the booked carrier on the number in your file', 'Tell the shipper to release, or keep holding and call security', 'Record the times and details in the case'] } },
    { h: 'Practice: harder to fake' },
    { exercise: { type: 'multi', prompt: 'Which make a pickup harder to fake? Select all that apply.', options: [
      { text: 'A pickup PIN sent only to the booked carrier', correct: true, why: 'The thief would have to steal the PIN as well as the booking.' },
      { text: 'Driver name, truck and plate sent to the shipper before pickup', correct: true, why: 'The dock can compare what arrives with what you expect.' },
      { text: 'Changes accepted only after a callback on a number on file', correct: true, why: 'It stops "new driver, new truck" emails from working.' },
      { text: 'Releasing faster when the dock is busy', correct: false, why: 'Thieves count on pressure; a busy dock is when checks matter most.' },
      { text: 'Posting the pickup number and load value with the load listing', correct: false, why: 'Thieves read load listings; those details should go only to the booked carrier.' }
    ] } },
    { h: 'Practice: a confirmed change' },
    { exercise: { type: 'choose', prompt: 'You called the booked carrier on the number in your file; they confirm they sent a new driver because the first one is ill. The new driver arrives in the booked truck with the right pickup PIN. You:', options: [
      { text: 'Release: the change was confirmed on a number you trust', correct: true, why: 'A change confirmed through your own records, with a matching truck and PIN, is a normal operational change.' },
      { text: 'Hold until the original driver confirms it too', correct: false, why: 'The carrier is the right party to confirm, and you reached it on a number you trust.' },
      { text: 'Refuse, since any change of driver is a red flag', correct: false, why: 'Changes happen every day; the red flag is a change you can\'t confirm independently.' },
      { text: 'Release only if the new driver shows a CDL', correct: false, why: 'A CDL proves the person may drive a truck, not that the carrier sent them. The callback does that.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A driver at the shipper has the correct pickup number, but the truck shows a different company name than the one booked. What does the pickup number prove?', o: ['Little: a hijacked booking leaks it too', 'Enough: only the real carrier receives it', 'Enough, once the driver signs the BOL', 'That the carrier planned a relay'], a: 0, e: 'If the booking or the carrier\'s email was hijacked, the thief has the pickup number too, so it must match along with the carrier, truck and driver. A signature on the BOL proves nothing about who sent the truck, and a planned relay would have been confirmed with you in advance.' },
    { t: 'scenario', q: 'You called the booked carrier on the number in your file; they say they never sent the truck now at the dock. The driver is still there. What next?', o: ['Keep the freight held and call security now', 'Ask the driver to explain who hired them', 'Let them load, then track the truck closely', 'Tell the driver the police are on the way'], a: 0, e: 'With the carrier denying it, this is a suspected fictitious pickup: keep the freight held and call security, who decide on police. Questioning the driver yourself or announcing the police can make the situation unsafe, and letting them load hands over the freight.' }
  ],
  takeaways: ['A correct pickup number is a good sign, not proof.', 'Every step from booking to release is a chance to catch the fraud.'],
  tips: ['Send the shipper the driver, truck and plate before pickup.', 'Call back on your own number, then call the shipper back with a time.'],
  mistakes: ['Releasing because the pickup number matched.', 'Questioning or confronting the driver yourself.']
});

/* from 03zzz9z5-audit-sec-advanced.js */
restoreDepth('secadvanced.m4.l3', {
  minutes: 21,
  body: [
    { h: 'Who gets hurt' },
    `Double brokering looks like a paperwork problem, but everyone loses. The shipper doesn't know who holds its freight, so a theft or a reefer failure has no one accountable. The carrier that actually hauls the load often isn't paid, because the money went to the company that re-brokered it. The real carrier whose name was stolen gets angry calls about a load it never touched. Brokering without broker authority is also against federal law: 49 U.S.C. 14916 sets a civil penalty of up to $10,000 per violation.`,
    { h: 'Where to check a carrier' },
    `FMCSA's public SAFER system has a **Company Snapshot** for every registered carrier: legal name, USDOT and MC numbers, address, phone number and authority status. FMCSA advises comparing the phone number a carrier gives you with the one in SAFER, and calling the SAFER number if they differ. Thieves using a real carrier's identity give you their own phone and email; the public record still shows the real company's.`,
    { table: { head: ['Check', 'Booking contact gave', 'SAFER or your carrier file shows', 'Read'], rows: [
      ['Name and MC (fictional)', 'Ridgeline Freight, MC 700418', 'Ridgeline Freight, MC 700418', 'Match, but a thief copies these'],
      ['Phone', '555-0142 (mobile)', '555-0177', 'Mismatch: call 555-0177'],
      ['Email', 'ridgelinedispatch@freemail.example', 'dispatch@ridgelinefreight.example', 'Mismatch: free email'],
      ['Authority', 'Active', 'Active since 2014', 'Match']
    ] } },
    { h: 'Common confusion: the truck that has the load' },
    `When a double-brokered load turns up, the truck that has it often belongs to a legitimate small carrier that took the load in good faith from someone who wasn't the shipper's broker. Treat them as a possible victim, not a thief: they are your best way to get the freight delivered. FMCSA points out that both sides can be victims, and that holding a load hostage for payment is illegal. Keep facts and payments with security and billing, and don't promise anyone money on the phone.`
  ],
  practice: [
    { h: 'Practice: the free email' },
    { exercise: { type: 'choose', prompt: 'The carrier booked for load 51877 emails from ridgelinedispatch@freemail.example. Your carrier file and SAFER list dispatch@ridgelinefreight.example and phone 555-0177. You:', options: [
      { text: 'Call 555-0177 and ask whether they booked load 51877', correct: true, why: 'The record number reaches the real company, which can say whether the booking is theirs.' },
      { text: 'Reply to the free email and ask for their MC number', correct: false, why: 'Anyone can type a real MC number, and the reply goes to whoever controls that address.' },
      { text: 'Accept it: many small carriers use free email', correct: false, why: 'Some do, but a contact that doesn\'t match the record is exactly what needs a callback.' },
      { text: 'Cancel the load quietly and rebook it with someone else', correct: false, why: 'If the identity is being misused, security and the real carrier need to know.' }
    ] } },
    { h: 'Practice: the response' },
    { exercise: { type: 'order', prompt: 'A load you booked to Ridgeline turns up on a TNM Haulers truck. Put the response in order.', items: ['Find out who physically has the freight now', 'Call Ridgeline on the number in its official record', 'Tell security and preserve emails, rate con and tracking', 'Hold all payments on the load', 'Report per procedure, including to FMCSA\'s complaint database'] } },
    { h: 'Practice: carry on, check or stop?' },
    { exercise: { type: 'classify', prompt: 'What does each situation need?', categories: ['Normal: carry on', 'Check before you go on', 'Stop and tell security'], items: [
      { text: 'The carrier shares live tracking as agreed and the truck matches the booking', answer: 'Normal: carry on', why: 'Everything matches what was booked, so there is nothing to check.' },
      { text: 'The carrier asks for the rate confirmation at the email in your carrier file', answer: 'Normal: carry on', why: 'Using the contact already on file is exactly what you want.' },
      { text: 'The booking contact\'s phone number differs from the SAFER record', answer: 'Check before you go on', why: 'Call the number in the record before anything else happens on the load.' },
      { text: 'The carrier\'s authority was granted last month and it asks a rate well above market', answer: 'Check before you go on', why: 'New authority and an unusual rate are warning signs to verify, not proof of fraud.' },
      { text: 'The real carrier, reached on its record number, never booked the load, and the freight is already picked up', answer: 'Stop and tell security', why: 'The identity was stolen and the freight is moving: this is now an incident.' },
      { text: 'A different company\'s truck has your freight and the booked carrier can\'t explain it', answer: 'Stop and tell security', why: 'Nobody accountable knows who has the freight now.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Your booking contact for Ridgeline Freight calls from 555-0142. Ridgeline\'s SAFER Company Snapshot lists 555-0177. What do you do?', o: ['Call 555-0177 and confirm the booking with them', 'Trust 555-0142, since they know the load details', 'Ask 555-0142 to send their authority letter', 'Note both numbers and confirm after delivery'], a: 0, e: 'FMCSA advises calling the number in SAFER when a contact\'s number doesn\'t match. Knowing load details or sending documents proves nothing, since a thief who intercepted the booking has both, and confirming after delivery is too late.' },
    { t: 'scenario', q: 'A double-brokered load is found on a small carrier\'s truck. Their driver says they were hired by "Ridgeline" and haven\'t been paid. How do you treat them at first?', o: ['As a possible victim; work with them to deliver', 'As the thief; tell them to stop and wait for police', 'As the carrier of record; pay them right away', 'As irrelevant; the dispute is with Ridgeline'], a: 0, e: 'The hauler often took the load in good faith and may also be a victim, and they are the best route to getting the freight delivered. Calling them a thief without facts, paying before the dispute is resolved, or ignoring them all make the outcome worse.' }
  ],
  takeaways: ['Check contacts against FMCSA\'s Company Snapshot, and call the number there when they differ.', 'The truck that hauls a double-brokered load may belong to another victim.'],
  tips: ['Save the SAFER phone number in your carrier file at onboarding.', 'Keep rate cons, emails and tracking in one case folder from the first sign of trouble.'],
  mistakes: ['Verifying a carrier through the phone or email it gave you.', 'Promising payment to anyone before billing and security agree.']
});

/* from 03zzz9z5-audit-sec-advanced.js */
restoreDepth('secadvanced.m4.l4', {
  minutes: 20,
  body: [
    { h: 'Why thieves go after the tracker first' },
    `A tracker is what turns a stolen trailer into a recovered one, so organized thieves deal with it first: they cut its power, pull it out, wrap it, or switch on a jammer for the minutes they need to reach a warehouse. That is why the moment the data stops matters as much as where the truck was. The last good position, its time, and the speed and heading are what police use to start looking.`,
    { h: 'Layers beat a single device' },
    `Fleets protect high-value loads with more than one source of location: the tractor's telematics gateway, the ELD, a trailer tracker and sometimes a [[Covert tracker|covert tracker]] hidden in the load. Each fails in its own way, and the pattern tells you which problem you have.`,
    { table: { head: ['Pattern', 'Dead zone', 'Device fault', 'Tampering or jamming'], rows: [
      ['Which devices go quiet', 'Usually all, along a known stretch', 'One device', 'One (cut or pulled), or all at once (jammer)'],
      ['Alerts before it goes quiet', 'None', 'Weak signal or low battery over days', 'Power disconnected, tamper, door open'],
      ['When it comes back', 'A few miles later, on route', 'After a repair', 'Far away, or not at all'],
      ['Typical context', 'Mountains, remote stretches', 'Parked or any time', 'Loaded, at night, after an unplanned stop']
    ] } },
    { h: 'Common confusion: "it came back, so it\'s fine"' },
    `A tracker that reports again does not close the case. If it reappears far from where it went dark, the truck moved while you couldn't see it. Check where it is now against the plan, call the driver, and look at the door and power alerts from the gap. A device that comes back at an unknown warehouse gives you a location for security, not a reason to relax.`
  ],
  practice: [
    { h: 'Practice: power disconnected' },
    { exercise: { type: 'order', prompt: 'A loaded trailer\'s tracker sends "power disconnected" at 01:05 at a truck stop, then goes quiet. Put your steps in order.', items: ['Note the last position, time, speed and heading', 'Call the driver and listen for duress signs', 'Check the other devices: tractor gateway, ELD, covert tracker', 'Escalate to security unless the driver confirms all is well', 'Log every data point and call with its time'] } },
    { h: 'Practice: fault or threat?' },
    { exercise: { type: 'choose', prompt: 'At 15:20 the tracker on an empty trailer parked at your own terminal shows weak signal for the fourth day running. No tractor is hooked to it. You:', options: [
      { text: 'Book a device repair and note it on the trailer record', correct: true, why: 'An empty, parked trailer with a slow decline over days fits a device fault, not a theft.' },
      { text: 'Escalate to security as tracker tampering', correct: false, why: 'Nothing fits tampering here: no load, no movement and no sudden loss of signal.' },
      { text: 'Call police to check the terminal', correct: false, why: 'There is no sign of a crime to report.' },
      { text: 'Leave it until the tracker stops completely', correct: false, why: 'A failing tracker leaves that trailer unprotected on its next load; fix it now.' }
    ] } },
    { h: 'Practice: it came back' },
    { exercise: { type: 'multi', prompt: 'A loaded truck\'s tracker reappears after 40 minutes dark. Which checks matter now? Select all that apply.', options: [
      { text: 'Where it is now compared with the plan', correct: true, why: 'A position far off the plan means the truck moved while you couldn\'t see it.' },
      { text: 'How far it travelled while dark', correct: true, why: 'Distance covered while silent is a key fact for security.' },
      { text: 'Door-open and power alerts during the gap', correct: true, why: 'They show whether someone opened the trailer or cut a device.' },
      { text: 'A call to the driver', correct: true, why: 'Only the driver can confirm the gap was harmless and all is well.' },
      { text: 'Nothing more: it is reporting again, so close the alert', correct: false, why: 'Coming back online doesn\'t explain what happened during the gap.' },
      { text: 'The device\'s software version', correct: false, why: 'Useful for the vendor later, but it doesn\'t tell you whether the load is safe now.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A loaded trailer comes back online at 03:40 after 50 minutes dark. It went dark on I-10 and reappears at an unmarked warehouse 30 miles off route. The driver doesn\'t answer. What do you do?', o: ['Escalate to security with both locations', 'Close the alert, since the tracker works again', 'Wait for the next ping to see if it moves', 'Call the warehouse and ask about the trailer'], a: 0, e: 'It moved off route while dark and the driver is silent: give security the last position before the gap and the new one now. A working tracker doesn\'t explain the gap, waiting loses time, and calling the warehouse may alert the people who have the trailer.' },
    { t: 'scenario', q: 'Which pattern points most to a device fault rather than tampering?', o: ['One parked trailer\'s tracker weakening over days', 'Every device on a loaded truck dark at once', '"Power disconnected" on a loaded trailer at night', 'A tracker that reappears 60 miles from where it stopped'], a: 0, e: 'A slow decline on one parked device fits a fault: book a repair. Several devices going dark together, a power-disconnected alert on a loaded trailer at night, and reappearing far away are all signs of tampering or jamming.' }
  ],
  takeaways: ['The last good position, its time, speed and heading are where police start.', 'A tracker that comes back far away means the truck moved while you couldn\'t see it.'],
  tips: ['Write the last good position in the log the moment a device goes quiet.', 'Report failing trackers to maintenance before the trailer takes a high-value load.'],
  mistakes: ['Closing the alert because the tracker reports again.', 'Calling a place where the stolen unit may be.']
});

/* from 03zzz9z5-audit-sec-advanced.js */
restoreDepth('secadvanced.m5.l1', {
  minutes: 21,
  body: [
    { h: 'Why the gate matters' },
    `Many yard losses don't involve cutting the fence. A truck drives in, hooks a trailer and drives out through the gate with paperwork that looks fine. A gate that checks the release, the driver, the truck, the trailer and the seal every time turns that into a refused exit and a plate number for police.`,
    { h: 'Checking a seal: View, Verify, Tug, Twist' },
    `U.S. Customs and Border Protection's CTPAT program teaches a four-step seal check called VVTT. **View** the seal and the door locking hardware for damage. **Verify** the seal number against the paperwork, digit by digit. **Tug** the seal to make sure it is locked. **Twist** it to make sure it doesn't turn or come apart. It catches seals that were cut and glued back, or swapped.`,
    { ig: 'process', icon: 'lock', title: 'The seal check at the gate', items: [
      { icon: 'search', t: 'View', d: 'Seal and door hardware' },
      { icon: 'file', t: 'Verify', d: 'Number against the papers' },
      { icon: 'arrow-r', t: 'Tug', d: 'Pull: is it locked?' },
      { icon: 'rotate', t: 'Twist', d: 'Does it turn or separate?' }
    ], note: 'Any mismatch or damage: hold, photograph, escalate. Never reseal over it.' },
    { h: 'A changed truck at the gate, done well' },
    { dialog: [
      ['Driver', 'Here for TR-722, loaded for Columbus.'],
      ['Guard', 'Thanks. Can I see your license and the release? The release says T-318 and driver A. Okafor. You\'re in T-336.'],
      ['Driver', 'Dispatch switched me this morning, just call them.'],
      ['Guard', 'No problem. I\'ll call our dispatch on the number posted here. Please wait in the holding lane until it\'s confirmed.'],
      ['Guard (after the call)', 'Dispatch confirms the change and is sending an updated release. Once it\'s here, I\'ll check the seal and you\'re on your way.']
    ] },
    { h: 'Common confusion: recording is not checking' },
    `Recording a seal number means writing it down; checking it means comparing it with the paperwork and the seal itself. Inbound you do both, so you can prove the seal was right when the trailer arrived. Outbound, the number you write down is the one the next person will check. A number that was only recorded, never compared, protects nobody.`
  ],
  practice: [
    { h: 'Practice: the outbound check' },
    { exercise: { type: 'order', prompt: 'Put the outbound gate check in order.', items: ['Check the driver\'s ID and company', 'Match tractor and trailer numbers to the release', 'View, verify, tug and twist the seal', 'Record the seal, condition and time', 'Open the gate'] } },
    { h: 'Practice: gate decisions' },
    { exercise: { type: 'classify', prompt: 'What is the gate decision?', categories: ['Let it out', 'Hold and verify', 'Refuse exit and call security'], items: [
      { text: 'Release, driver, tractor, trailer and seal all match', answer: 'Let it out', why: 'Every check matches, so the trailer leaves and you record the exit.' },
      { text: 'Empty trailer; driver and release match; no seal expected', answer: 'Let it out', why: 'An empty trailer has no seal to check, and the release and driver match.' },
      { text: 'The release names a different tractor; the driver says dispatch switched it', answer: 'Hold and verify', why: 'Changes happen, but confirm with dispatch on your own number before release.' },
      { text: 'No release yet; the driver says "my dispatcher will call you"', answer: 'Hold and verify', why: 'No release, no exit: the driver waits while you check, and a real release arrives in minutes.' },
      { text: 'The seal is cut and taped back together', answer: 'Refuse exit and call security', why: 'A damaged seal means the trailer may have been opened; keep it and get security.' },
      { text: 'The driver tries to drive past the barrier after being told to wait', answer: 'Refuse exit and call security', why: 'Forcing an exit is a security matter: stay safe, note the plate and call.' }
    ] } },
    { h: 'Practice: read the gate log' },
    { exercise: { type: 'extract', sourceLabel: 'Gate log · Tuesday', source: 'IN 06:10 · TR-722 loaded · seal HS 5510347 · tractor T-318, driver A. Okafor · left marker light broken (photo 1)\nOUT 22:40 · TR-722 · seal HS 5510347 · tractor T-336, driver J. Bell · release R-8812', fields: [
      { label: 'Seal number', accept: ['HS 5510347', 'HS5510347', '5510347'] },
      { label: 'Release number', accept: ['R-8812', 'R8812'] },
      { label: 'Hours in the yard', accept: ['16.5', '16.5 h'] }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'At the inbound gate the seal number on TR-118 matches the BOL, but the seal turns freely when you twist it. What do you do?', o: ['Hold it, photograph the seal and call security', 'Accept it, since the number matches the BOL', 'Put a new seal on and record both numbers', 'Let it in and mention it at shift change'], a: 0, e: 'A seal that turns or comes apart may have been cut and put back, so a matching number isn\'t enough. Hold, photograph and escalate. Resealing destroys the evidence, and waiting until shift change gives anyone involved time.' },
    { t: 'scenario', q: 'A driver arrives for TR-722 in a different tractor than the release names and says dispatch switched trucks this morning. What do you do?', o: ['Hold the exit and call dispatch on your number', 'Let them go, since the trailer number matches', 'Call the number the driver gives for dispatch', 'Refuse them and tell them to come back tomorrow'], a: 0, e: 'Changes are common, but they are confirmed through your own records: call dispatch on the number you have and wait for an updated release. A matching trailer number proves nothing, the driver\'s number may reach an accomplice, and turning away a real change wastes a day.' }
  ],
  takeaways: ['View, verify, tug and twist every seal at the gate.', 'A changed truck or driver is confirmed with dispatch on your own number.'],
  tips: ['Keep the dispatch number posted at the gate, never taken from drivers.', 'Photograph the seal and the trailer number in one shot.'],
  mistakes: ['Checking only the seal number, not the seal itself.', 'Calling the number a driver gives to confirm a release.']
});

/* from 03zzz9z5-audit-sec-advanced.js */
restoreDepth('secadvanced.m5.l2', {
  minutes: 20,
  body: [
    { h: 'What the losses really cost' },
    `The part is often the smaller loss. A stolen battery set means a truck that won't start, a missed pickup and a road service call. A stolen catalytic converter or diesel particulate filter ([[DPF]]) can cost thousands to replace, because the precious metals inside make them worth stealing, and the truck may be out of service until it is fixed. Fuel losses look small per night but add up across a fleet. Counting the downtime is what makes the case for locks, lights and cameras.`,
    { h: 'The numbers show it first' },
    `Many thefts show up in records before anyone sees them. Compare what was bought with what was used.`,
    { table: { head: ['Record', 'Expected', 'Found', 'What to suspect'], rows: [
      ['Fuel card, T-118', 'Tanks hold 150 gallons in total', '210 gallons in one fill', 'Card used for another vehicle or container'],
      ['Fuel levels, yard trucks', 'About the same Monday as Friday', '30–40% lower on three trucks', 'Siphoning over the weekend'],
      ['Brake parts', '40 sets on closed work orders', '52 sets issued', '12 sets with no work order'],
      ['Tires', 'Serial numbers fitted, by position', 'Different, more worn serials', 'New tires swapped for worn ones']
    ] } },
    { h: 'Common confusion: "shrinkage"' },
    `"Shrinkage" means stock that disappears through miscounts, damage and theft together. Calling a repeated shortage shrinkage hides the cause. A one-off difference of a few items may be a miscount; the same shortage month after month, on the same items, is a pattern to report with dates and amounts.`,
    { h: 'Reporting a pattern' },
    { tabs: [
      { label: 'Weak', body: [
        { msg: { kind: 'bad', title: 'Email', text: 'Parts keep going missing from the shop again, someone should look at this.' } },
        { ul: ['No items, dates, amounts or records.', 'Nobody can act on it.'] }
      ] },
      { label: 'Good', body: [
        { msg: { kind: 'good', title: 'Email to security and the fleet manager', text: 'Brake parts: 52 sets issued Oct 1–Nov 30; 40 sets on closed work orders. 12 sets ($2,160) have no work order. Same kind of gap in Aug–Sep (9 sets). Counts and sign-out sheets attached. Key log shows the parts room unlocked during day shifts.' } },
        { ul: ['Numbers, dates and the records behind them.', 'No names and no guesses: security decides what to look at.'] }
      ] }
    ] }
  ],
  practice: [
    { h: 'Practice: count the gap' },
    { exercise: { type: 'extract', sourceLabel: 'Parts count · November', source: 'Brake shoe sets: 30 on the shelf at the start of the month, 24 received, 8 on the shelf at the end. Sets on closed work orders: 38.', fields: [
      { label: 'Sets that left the shelf', accept: ['46'] },
      { label: 'Sets with no work order', accept: ['8'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Left the shelf: 30 + 24 − 8 = 46. On work orders: 38. No work order: 46 − 38 = 8 sets.' }] },
    { h: 'Practice: the Monday fuel levels' },
    { exercise: { type: 'choose', prompt: 'Three Monday mornings in a row, yard trucks show fuel levels 30–40% lower than on Friday evening. You:', options: [
      { text: 'Report the dates and levels, and suggest locking caps and lighting', correct: true, why: 'A repeated weekend pattern points to theft; facts plus a control give security something to act on.' },
      { text: 'Wait in the yard on Saturday night to catch them', correct: false, why: 'Never put yourself near thieves; that is for security and police.' },
      { text: 'Write it off as normal fuel loss', correct: false, why: 'Diesel doesn\'t vanish by a third over a weekend; a pattern needs reporting.' },
      { text: 'Ask the weekend guard whether they are taking it', correct: false, why: 'Asking someone directly is investigating and accusing; report facts and let security look.' }
    ] } },
    { h: 'Practice: secure the parts room' },
    { exercise: { type: 'multi', prompt: 'Which controls fit a parts room that loses brake parts every month? Select all that apply.', options: [
      { text: 'Sign-out against a work order number', correct: true, why: 'Every part leaving the shelf then belongs to a job someone can check.' },
      { text: 'Monthly counts compared with closed work orders', correct: true, why: 'The gap between parts issued and parts used shows up within weeks.' },
      { text: 'A locked room with a key or badge log', correct: true, why: 'It limits who can go in and records who did.' },
      { text: 'Ordering extra stock to cover the losses', correct: false, why: 'It hides the loss and pays for it twice.' },
      { text: 'Searching technicians\' toolboxes yourself', correct: false, why: 'That is investigating colleagues; report the numbers and let security decide.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'This month 46 brake shoe sets left the shelf, but closed work orders show 38. Last month the gap was 7 sets. What is the best next step?', o: ['Report both gaps with the counts to security', 'Write the 8 sets off as normal shrinkage', 'Order 10 extra sets so the shop never runs short', 'Ask the technicians which of them took them'], a: 0, e: 'Two months of similar gaps is a pattern: report the numbers and the records behind them. Writing it off hides it, extra stock pays for the loss twice, and asking the technicians is investigating and accusing.' },
    { t: 'scenario', q: 'Trucks parked in the dark back corner keep losing DPFs and catalytic converters. Which control fits best?', o: ['Park them in a lit, camera-covered area', 'Add a sign-out sheet in the parts room', 'Count tires by serial number each week', 'Fit locking fuel caps on those trucks'], a: 0, e: 'Cutting exhaust parts takes time under the truck, so light, cameras and parking where people can see are the controls that fit. A sign-out sheet, tire counts and fuel caps protect other things.' }
  ],
  takeaways: ['Count the downtime, not just the part, when you report a loss.', 'A repeated shortage is a pattern, not shrinkage.'],
  tips: ['Compare parts issued with closed work orders every month.', 'Report numbers and records, not names.'],
  mistakes: ['Buying extra stock to cover losses.', 'Staking out the yard yourself.']
});

/* from 03zzz9z5-audit-sec-advanced.js */
restoreDepth('secadvanced.m5.l3', {
  minutes: 21,
  body: [
    { h: 'Why the first hour' },
    `Stolen loads are often moved to a warehouse and unloaded or split up within hours, and the tractor may be dumped once the trailer is hidden. While the truck is still moving and tracked, police can stop it on the road. The coordinator's job in that hour is not to recover anything; it is to get accurate, current information to the people who can.`,
    { h: 'A first hour, minute by minute' },
    { table: { head: ['Time', 'What happens', 'Who'], rows: [
      ['23:58', 'Covert tracker alert: TR-722 moving from the drop yard, no tractor assigned', 'Overnight desk sees it'],
      ['23:59', 'Driver of the last move called: at home, safe, hasn\'t touched it', 'Desk'],
      ['00:01', 'Security called with unit, plates, description and live location', 'Desk to security'],
      ['00:04', 'Police called with the description and direction of travel', 'Security'],
      ['00:05–00:40', 'Location updates every few minutes, each one logged', 'Desk to security'],
      ['00:41', 'Police stop the truck on I-22', 'Police'],
      ['01:10', 'Customer and insurer notified', 'Security']
    ] } },
    { h: 'A description police can use' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['You', 'It\'s our trailer, the white one. It\'s on the highway somewhere east.']] },
        { ul: ['Most fleets have white trailers.', '"Somewhere east" can\'t be searched.'] }
      ] },
      { label: 'Good', body: [
        { dialog: [['You', 'Trailer TR-722, white 53-foot dry van, company logo on both sides, plate in the case file. Pulled by an unknown dark-blue tractor. Last ping 00:12, I-22 eastbound just past mile 98, 55 mph. I\'ll update you every two minutes.']] },
        { ul: ['Unit, description, place, time, speed and direction.', 'A promise of regular updates keeps the line useful.'] }
      ] }
    ] },
    { h: 'Common confusion: notify is not "tell everyone now"' },
    `Speed in the first hour is about the people who can act: security and, through them, police. The customer, the broker and the insurer must be told too, but by the incident owner, once the facts are confirmed. A coordinator who spends the first ten minutes on the phone to the customer has spent the minutes the police needed.`
  ],
  practice: [
    { h: 'Practice: what police need' },
    { exercise: { type: 'multi', prompt: 'Security is on the phone with police about TR-722, moving now. What do you give them first? Select all that apply.', options: [
      { text: 'Live location, speed and direction', correct: true, why: 'Police can only stop a truck they can find, and this changes every minute.' },
      { text: 'Trailer number, plate and description', correct: true, why: 'Officers need to recognize the trailer on the road.' },
      { text: 'Seal number and cargo type', correct: true, why: 'It confirms the load if the trailer is found or already unloaded.' },
      { text: 'The rate confirmation and the customer contract', correct: false, why: 'Useful later for the claim, not for finding the truck now.' },
      { text: 'The last driver\'s employment record', correct: false, why: 'It doesn\'t help locate the truck and isn\'t a fact about this theft.' }
    ] } },
    { h: 'Practice: the customer calls' },
    { exercise: { type: 'choose', prompt: 'At 00:20 the customer calls you: "Our tracking shows our load moving at night. What\'s going on?" Security is handling the theft. You say:', options: [
      { text: '"Security is working on an incident with that trailer and will call you as soon as they can."', correct: true, why: 'True and calm, and it keeps outside communication with the owner while police work.' },
      { text: '"Your load has been stolen; we\'re chasing it now."', correct: false, why: 'Unconfirmed and wrong: nobody chases, and the owner tells the customer.' },
      { text: '"Everything is fine, it\'s just a reposition."', correct: false, why: 'False reassurance destroys trust when the facts come out.' },
      { text: '"Please call the police yourselves to report it."', correct: false, why: 'Security is already working with police; a second report can confuse them.' }
    ] } },
    { h: 'Practice: now or later?' },
    { exercise: { type: 'classify', prompt: 'When does each step happen?', categories: ['Now: in the first minutes', 'Within the hour, by the owner', 'Later: after recovery'], items: [
      { text: 'Confirm the driver and anyone nearby is safe', answer: 'Now: in the first minutes', why: 'Life safety always comes first, before any call about the load.' },
      { text: 'Pass the live location to security', answer: 'Now: in the first minutes', why: 'A moving truck can be stopped only while police know where it is.' },
      { text: 'Notify the customer', answer: 'Within the hour, by the owner', why: 'They must hear promptly, from the owner, once the facts are confirmed.' },
      { text: 'Notify the cargo insurer', answer: 'Within the hour, by the owner', why: 'Policies usually require prompt notice, and the owner makes that report.' },
      { text: 'Review why the drop yard let the trailer out', answer: 'Later: after recovery', why: 'A lessons-learned review matters, but not while the truck is still moving.' },
      { text: 'Count which pallets are missing', answer: 'Later: after recovery', why: 'Only possible once police have recovered the trailer and released it.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'At 00:15 a stolen trailer is moving on I-22. A colleague wants to start the full incident report now so nothing is forgotten. What should come first?', o: ['Keep updating the location; log times as you go', 'Write the full report before the details fade', 'Call the customer so they hear it from you first', 'Phone other carriers to watch for the trailer'], a: 0, e: 'While the truck moves, the live location is what police need, and a running log with times is enough to write the report later. Writing the full report, calling the customer or phoning other carriers spends the minutes that matter, and outside contact belongs to the owner.' },
    { t: 'scenario', q: 'Which description helps police most to spot a stolen trailer on the road?', o: ['White 53\' dry van TR-722, logo both sides, I-22 EB', 'Our white trailer, last seen on the highway east', 'A trailer worth about $410,000, loaded with routers', 'The trailer that left the drop yard after midnight'], a: 0, e: 'Unit, description and direction let officers recognize it. "Our white trailer on the highway" fits thousands, the value doesn\'t help anyone spot it, and where it was taken from doesn\'t say where it is now.' }
  ],
  takeaways: ['In the first hour, information to police comes right after life safety.', 'Outside notifications go through the owner, once the facts are confirmed.'],
  tips: ['Update security at a fixed rhythm, such as every two minutes, while the unit moves.', 'Keep a photo and description of each unit in the asset record.'],
  mistakes: ['Calling the customer before security and police have the location.', 'Giving a description that fits any trailer.']
});

/* from 03zzz9z5-audit-sec-advanced.js */
restoreDepth('secadvanced.m5.l4', {
  minutes: 20,
  body: [
    { h: 'What it is, and why trucking matters' },
    `Under U.S. law, human trafficking is using force, fraud or coercion to make someone work or perform commercial sex. Anyone under 18 who is in commercial sex is a trafficking victim even without force. Traffickers use the same roads, truck stops and motels as freight, and drivers are there at all hours. The law takes it seriously for drivers too: since 2019 an FMCSA rule disqualifies for life, from driving a vehicle that needs a CDL, anyone convicted of using a commercial vehicle in a felony involving severe human trafficking.`,
    { h: 'What a useful report contains' },
    `Hotline staff and police act on details, not on certainty. A short, factual report is far more useful than a long story.`,
    { table: { head: ['Detail', 'Example'], rows: [
      ['Where and when', 'Truck stop lot, north row, 01:40'],
      ['Who', 'Girl about 15, red hoodie; man about 40, gray jacket'],
      ['What was seen', 'The man watched from a silver sedan while she knocked on truck doors'],
      ['Vehicles', 'Silver sedan, plate partly seen: begins 7JK'],
      ['Still happening?', 'Yes, as of 01:45']
    ] } },
    { h: 'The dispatcher\'s part, done well' },
    { dialog: [
      ['Driver', 'Dispatch, there\'s a kid going truck to truck here, and a man\'s watching her from a car. I don\'t like it.'],
      ['You', 'Thanks for calling it in. Are you safe in your cab with the doors locked?'],
      ['Driver', 'Yeah.'],
      ['You', 'Stay there. Call 911 now and tell them what you see: where you are, the car and any plate. Don\'t go out to her or to him.'],
      ['Driver', 'OK, calling now.'],
      ['You', 'Call me back after. I\'ll log it and let security know, so the company can support you.']
    ] },
    { h: 'Common confusion: "I\'m not sure, so I shouldn\'t call"' },
    `Nobody needs proof to report. Signs aren't proof, and trained hotline staff and police decide what it is. A report that turns out to be nothing costs a few minutes; a report never made can leave someone in danger. What drivers and staff should not do is confront anyone, follow anyone or try to take a person away: that can put the victim, the driver and others at risk.`
  ],
  practice: [
    { h: 'Practice: 911 or the hotline?' },
    { exercise: { type: 'classify', prompt: 'What fits each situation?', categories: ['Call 911 now', 'Call or text the hotline', 'Not a sign on its own'], items: [
      { text: 'A teenager is being pulled toward a car against their will', answer: 'Call 911 now', why: 'Someone is in danger right now, so 911 comes first.' },
      { text: 'A man hits a young woman who was knocking on truck doors', answer: 'Call 911 now', why: 'Violence happening now is an emergency for 911.' },
      { text: 'Nightly app ads offering "company" at a named truck stop', answer: 'Call or text the hotline', why: 'No one you can see is in immediate danger, but the pattern is worth giving to trained staff.' },
      { text: 'A diner worker seems scared, never speaks for herself, and her boss keeps her ID', answer: 'Call or text the hotline', why: 'These are known signs of control; hotline staff can assess them.' },
      { text: 'Two drivers argue loudly over a parking spot', answer: 'Not a sign on its own', why: 'An everyday dispute isn\'t a sign of trafficking.' },
      { text: 'A family with children eats at the truck stop late at night', answer: 'Not a sign on its own', why: 'Families travel at night too; nothing here suggests control.' }
    ] } },
    { h: 'Practice: your steps' },
    { exercise: { type: 'order', prompt: 'A driver calls about a possible trafficking situation; no one is in immediate danger. Put your steps in order.', items: ['Make sure the driver is safe in the cab', 'Help them note time, place, people and vehicles', 'Have them call or text the hotline (911 if danger appears)', 'Log the call in your case notes', 'Tell security so the company can support the driver'] } },
    { h: 'Practice: a useful report' },
    { exercise: { type: 'multi', prompt: 'Which details make a trafficking report useful? Select all that apply.', options: [
      { text: 'Exact place and time', correct: true, why: 'Responders need to know where to go and how recent it is.' },
      { text: 'Descriptions of the people', correct: true, why: 'Age, clothing and appearance help responders find the right people.' },
      { text: 'The vehicle and plate, even partial', correct: true, why: 'A plate lets police follow up after everyone has left.' },
      { text: 'The driver\'s guess about the person\'s nationality', correct: false, why: 'Guesses about background aren\'t facts and can mislead responders.' },
      { text: 'A photo taken by walking up to the car', correct: false, why: 'Approaching puts the driver and the victim at risk; describe from a safe place.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'At 01:40 a driver sees a man drag a young woman into a car at the fuel island. What should the driver do?', o: ['Call 911 with the place, car and plate', 'Text the hotline and wait for a reply', 'Follow the car to get the full plate number', 'Call dispatch and let dispatch decide'], a: 0, e: 'Someone is in danger right now, so 911 comes first, with the details. The hotline is for situations without immediate danger, following the car puts the driver at risk, and calling dispatch first loses minutes.' },
    { t: 'scenario', q: 'A driver is about to call the hotline about a teenager knocking on truck doors at 01:40. Which details help most?', o: ['The place, time, descriptions and plate', 'The driver\'s name and employee number', 'How long the driver has worked for you', 'The load the driver is hauling tonight'], a: 0, e: 'Hotline staff and police act on where, when, who and which vehicle. The driver\'s employee details, length of service and load don\'t help anyone find the people involved.' }
  ],
  takeaways: ['Report details: where, when, who and which vehicle.', 'Nobody needs proof to report; trained staff assess it.'],
  tips: ['Give drivers a short "who, where, when, vehicle" note template for reports like this.', 'After a call like this, check in with the driver; it can be upsetting.'],
  mistakes: ['Walking up to people to get a better look or a photo.', 'Asking a possible victim questions in front of others.']
});

/* from 03zzz9z6-audit-sec-expert.js */
restoreDepth('secexpert.m1.l1', {
  minutes: 23,
  body: [
    { h: 'What a bad rating costs' },
    `A rating that is wrong in either direction costs money. **Too low**: a $1.2 million load gets the same check calls and parking as a load of paper towels, and thieves who follow loads from the shipper have an easy night. **Too high**: if every load gets team drivers and secure-lot parking, the cost lands on every rate quote, sales starts booking around the protocol, and the loads that really need it slip through with the rest. A good rating spends the effort where the risk is.`,
    { h: 'Turning the matrix into numbers' },
    `Many fleets score each scale from 1 to 3 and multiply. The bands below match the matrix above. Your company sets the exact bands; the point is that two people rating the same load should land on the same answer.`,
    { table: { head: ['Score', 'Likelihood means…', 'Impact means…'], rows: [
      ['1', 'No thefts on this lane or at this site in your records or industry reports for a year', 'Under the company\'s high-value threshold, easy to replace, no penalties'],
      ['2', 'Some thefts reported in the region, or attempts against you', 'Above the threshold, or a customer penalty or late-delivery cost'],
      ['3', 'Repeated thefts on this lane or site, or a commodity thieves are targeting now', 'Far above the threshold, a key customer at stake, or danger to people']
    ] } },
    `**Likelihood × impact**: 1–2 = Low, 3–4 = Medium, 6 = High, 9 = Critical. A load scoring 3 on likelihood and 2 on impact is 6, High.`,
    { h: 'Worked example: three Friday loads' },
    `Company high-value threshold: $100,000. All three loads leave the same terminal on Friday afternoon.`,
    { table: { head: ['Load', 'Likelihood', 'Impact', 'Score and rating', 'Controls'], rows: [
      ['Frozen chicken, $90,000, dropped at an unfenced customer yard for the weekend', '3: food is heavily targeted; two days unattended', '2: under the threshold, but the customer charges for a missed delivery', '6, High', 'Keep it at a fenced lot until Monday, kingpin lock, trailer tracking'],
      ['Copper wire, $180,000, team drivers, terminal to terminal', '2: metals are targeted, but no unattended stop', '3: well above the threshold', '6, High', 'High-value protocol, alerts to the overnight desk'],
      ['Office paper, $25,000, delivered Friday evening', '1: low resale, no sitting time', '1: under the threshold', '1, Low', 'Standard procedures: verification, seals, normal check calls']
    ] } },
    `The chicken is worth half as much as the copper and still rates High: the weekend at an open yard drives up the likelihood. That's the reason to score both scales, not value alone.`,
    { h: 'Changing the risk, not just rating it' },
    `A rating is not fixed. When a load rates Critical, ask what would lower it before adding expensive controls. Here sales and security talk about a booking.`,
    { dialog: [
      ['Sales', 'Customer wants us to pick up 22 pallets of laptops Friday at 18:00 and deliver Monday 08:00.'],
      ['Security', 'Value?'],
      ['Sales', 'About $900,000.'],
      ['Security', 'Picked up Friday night and sitting two days, that\'s a 3 on likelihood and a 3 on impact: Critical. Can they ship Monday morning instead?'],
      ['Sales', 'They might, if we keep the Monday 08:00 delivery.'],
      ['Security', 'A team pickup at 01:00 Monday runs straight through and makes 08:00. No weekend sitting time: likelihood drops to 2, score 6, High. I\'ll write that plan up and the customer confirms it in writing.']
    ] },
    `Changing the pickup day removed the biggest risk for free. Controls are the second tool; changing timing, parking or who knows about the load is often cheaper.`,
    { callout: { kind: 'warning', title: 'Common confusion: high value is not the same as high risk', text: 'Value drives impact, not likelihood. $500,000 of industrial pumps that are hard to resell can rate lower than $60,000 of energy drinks dropped at an open yard on a holiday weekend. And Low risk never means no controls: standard verification, seals and check calls still apply to every load.' } }
  ],
  practice: [
    { h: 'Score the loads' },
    { exercise: { type: 'extract', sourceLabel: 'Rating scale and three loads', source: 'Scale: likelihood 1–3 × impact 1–3. Score 1–2 Low, 3–4 Medium, 6 High, 9 Critical. Load A: likelihood 3, impact 2. Load B: likelihood 1, impact 3. Load C: likelihood 3, impact 3.', fields: [
      { label: 'Load A score', accept: ['6'] },
      { label: 'Load A rating', accept: ['High', 'high'] },
      { label: 'Load B rating', accept: ['Medium', 'medium'] },
      { label: 'Load C rating', accept: ['Critical', 'critical'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Load A: 3 × 2 = 6, High. Load B: 1 × 3 = 3, Medium (high impact, but unlikely). Load C: 3 × 3 = 9, Critical.' }] },
    { h: 'Lower the rating' },
    { exercise: { type: 'multi', prompt: 'A $300,000 load of computer parts rates Critical. Which changes would lower its risk rating? Select all that apply.', options: [
      { text: 'Move the pickup from Friday 18:00 to Tuesday 08:00', correct: true, why: 'Less sitting time over a weekend lowers the chance thieves get an unattended trailer.' },
      { text: 'Park overnight in a fenced, gated, camera-watched lot instead of a drop yard', correct: true, why: 'A secure location makes a theft much harder, which lowers the likelihood score.' },
      { text: 'Take the commodity and value off the shared dispatch board', correct: true, why: 'Fewer people knowing what the trailer holds means fewer chances for the details to leak.' },
      { text: 'Buy extra cargo insurance for this one load', correct: false, why: 'Insurance pays part of a loss afterwards; the load is just as attractive to thieves and the customer still loses freight.' },
      { text: 'Give it to a driver who is new to the lane so the route is less predictable', correct: false, why: 'An unproven driver on an unfamiliar lane is itself a risk factor in the table; unpredictability comes from planning, not inexperience.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Your scale multiplies likelihood (1–3) by impact (1–3), and 6 is High. Baby formula on a hot lane scores likelihood 3, impact 2. Which controls fit?', o: ['High controls: protocol, team or vetted drivers, tracker', 'Standard controls, because impact is just a 2', 'Critical controls: security approval, escort or decline', 'None extra, because formula is under the threshold'], a: 0, e: '3 × 2 = 6, which the scale rates High, so the load gets the High controls on top of the Medium ones. Standard controls ignore the likelihood, Critical controls are for a score of 9, and a value threshold alone misses that formula is heavily targeted.' },
    { t: 'scenario', q: 'Sales books $500,000 of industrial pumps that are hard to resell, weekday, terminal to terminal. A colleague rates it Critical because of the value. What is the better reading?', o: ['High impact but low likelihood: Medium', 'Critical, because any load over $250,000 is', 'Low, because pumps are never targeted by thieves', 'High, because the customer is a new account'], a: 0, e: 'Value sets impact (3), but hard-to-resell freight with no sitting time is unlikely to be targeted (1): 3 × 1 = 3, Medium. Rating on value alone over-protects it; "never targeted" is too strong, and a new customer account doesn\'t change the theft risk.' }
  ],
  takeaways: ['Write the scoring bands down so two people rate the same load the same way.', 'Changing timing, parking or who knows about a load can lower the risk before you add controls.'],
  tips: ['Rate loads at booking, while there is still time to change the pickup day or the parking plan.'],
  mistakes: ['Treating a Low rating as "no controls": standard verification and seals still apply.']
});

/* from 03zzz9z6-audit-sec-expert.js */
restoreDepth('secexpert.m1.l2', {
  minutes: 22,
  body: [
    { h: 'Why a written trigger beats judgment' },
    `At 22:00, with a driver waiting at the dock and a customer on the phone, a dispatcher will pick the faster option. Thieves count on that. A written trigger takes the decision away: above the value, or on the commodity list, the protocol applies. If anyone wants to skip a step, a **named approver** says yes or no and the answer is recorded. That protects the dispatcher too: nobody gets blamed for a judgment call they should never have had to make.`,
    { h: 'A protocol in tiers' },
    `Most protocols add controls in steps as value rises. The values below are an example; your company and its cargo insurer set the real ones.`,
    { table: { head: ['Tier', 'Trigger (example)', 'Adds'], rows: [
      ['1', '$100,000–$249,999, or any listed commodity', 'Red-zone rule, approved parking only, trailer tracking with alerts, check calls every 2 hours'],
      ['2', '$250,000–$999,999', 'Plus: vetted or team drivers, high-security seal and door lock, covert tracker, alerts to the overnight desk with a 10-minute limit'],
      ['3', '$1,000,000 and up', 'Plus: security approves the plan before dispatch, no unattended trailer at any point, escort considered']
    ] } },
    { callout: { kind: 'info', title: 'Why track the trailer and the freight', text: 'Tracking the tractor alone is not enough. Thieves often drop the tractor and leave with the trailer, or move the freight into another trailer. That is why higher tiers add trailer tracking and a covert tracker hidden inside the load.' } },
    { h: 'The duress word in practice' },
    `A [[Duress code|duress word]] is a phrase agreed in advance that a driver says if someone is forcing them to talk normally on a check call. The desk must **not** react on the phone, because the people standing next to the driver are listening. It answers calmly and then follows the duress steps. Here a geofence alert fires on a Tier 2 load.`,
    { dialog: [
      ['Overnight desk', 'Unit 418, it\'s the desk. Your tracker shows a stop at mile 142, which wasn\'t planned. All OK?'],
      ['Driver', 'Yeah, all good. Checking a tire. Tell Marcy the coffee\'s cold.'],
      ['Overnight desk', 'Copy, thanks. Call me when you\'re rolling.'],
      ['Overnight desk (after hanging up)', '"Coffee\'s cold" is this month\'s duress phrase. Calling 911 now with the live location, then security on-call.']
    ] },
    `The desk sounded bored on purpose. Asking "are you in danger?" could have put the driver at risk. The call took under a minute, and police had the location within five.`,
    { callout: { kind: 'warning', title: 'Common confusion: "high value" protocols are not only about value', text: 'Commodities that thieves target often, such as electronics, pharmaceuticals, baby formula, alcohol and metals, can trigger the protocol below the value line. A load just under the threshold is not automatically low risk.' } }
  ],
  practice: [
    { h: 'Which tier applies?' },
    { exercise: { type: 'classify', prompt: 'Using the example tiers, which tier applies to each load?', categories: ['Tier 1', 'Tier 2', 'Tier 3'], items: [
      { text: '$180,000 of auto parts', answer: 'Tier 1', why: 'It falls between $100,000 and $249,999, so the first tier of extra controls applies.' },
      { text: '$90,000 of prescription drugs, a listed commodity', answer: 'Tier 1', why: 'Under the value line, but listed commodities trigger the protocol whatever their price.' },
      { text: '$420,000 of laptops', answer: 'Tier 2', why: 'Between $250,000 and $999,999, so vetted drivers, seals and the overnight desk are added.' },
      { text: '$700,000 of copper cathode', answer: 'Tier 2', why: 'Metals are often stolen, and the value puts it in the second tier.' },
      { text: '$1.6 million of graphics cards', answer: 'Tier 3', why: 'Over $1 million, so security approves the plan and the trailer is never left unattended.' },
      { text: '$1.1 million of pharmaceuticals', answer: 'Tier 3', why: 'Above $1 million: the top tier applies, with security approval before dispatch.' }
    ] } },
    { h: 'Answer the alert' },
    { exercise: { type: 'order', prompt: 'An unplanned-stop alert fires on a Tier 2 load. Put the desk\'s steps in order.', items: [
      'Open the alert and the load\'s protocol',
      'Call the driver within the time limit',
      'Listen for the duress word and confirm the reason for the stop',
      'If there is no answer or a duress word: call police with the location, then security on-call',
      'Log each step with its time in the case'
    ] } },
    { h: 'Need to know' },
    { exercise: { type: 'multi', prompt: 'Which of these leak high-value load details? Select all that apply.', options: [
      { text: 'Commodity and value shown on the all-company dispatch board', correct: true, why: 'Everyone with board access, including staff who never touch the load, can see what is worth stealing.' },
      { text: 'Load details texted to a group chat of 40 drivers', correct: true, why: 'A group chat spreads the details to people who don\'t need them and can be forwarded anywhere.' },
      { text: 'Rate confirmation forwarded to a personal email to print at home', correct: true, why: 'Personal email is outside company control, so the details can leak if that account is hacked.' },
      { text: 'Driver given the pickup number and delivery address at dispatch', correct: false, why: 'The driver needs these to do the job, so sharing them is exactly what need to know allows.' },
      { text: 'Overnight desk shown the value so it can set alert priority', correct: false, why: 'The desk needs the value to decide how fast to act, so this is a legitimate need.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A $95,000 load of prescription drugs is booked. Your protocol starts at $100,000 or any listed commodity, and drugs are listed. What applies?', o: ['Tier 1 controls, since the commodity is listed', 'Standard controls, since it is under $100,000', 'The dispatcher\'s call, as they know the load', 'Tier 3, since drug loads get the top tier'], a: 0, e: 'Listed commodities trigger the protocol whatever their value, so Tier 1 applies. Going by value alone misses the commodity list, leaving it to the dispatcher on shift is what the written trigger exists to avoid, and Tier 3 starts at $1 million.' },
    { t: 'scenario', q: 'On a check call, a driver says this month\'s duress phrase but sounds relaxed. What do you do?', o: ['Answer calmly, then follow the duress steps', 'Ask the driver straight out if they are in danger', 'Call back in 10 minutes to see if it happens again', 'Treat it as a slip, since the driver sounds fine'], a: 0, e: 'A duress phrase is said in a normal voice on purpose, because someone may be listening. Stay calm on the line, then call police and security. Asking directly can endanger the driver, and waiting or dismissing it loses the time police need.' }
  ],
  takeaways: ['Track the trailer and the freight, not only the tractor.', 'On a duress word, stay calm on the call, then act.'],
  tips: ['Change the duress phrase on a schedule and when anyone who knew it leaves.'],
  mistakes: ['Reacting on the phone to a duress word, which can put the driver in danger.']
});

/* from 03zzz9z6-audit-sec-expert.js */
restoreDepth('secexpert.m2.l1', {
  minutes: 21,
  body: [
    { h: 'Why insiders matter' },
    `[[Insider risk]] is not only the rare dishonest employee. It also covers honest staff who make mistakes, and staff pressured or paid by outsiders for information such as which trailer holds the laptops and when it leaves. Many cargo thefts need some inside knowledge. Controls that limit and log access cut off that knowledge, and they protect honest staff: when the log shows exactly who did what, suspicion doesn't fall on everyone.`,
    { h: 'Worked example: a quarterly access review' },
    `The security lead exports the user list from the fuel card portal and compares it with HR's staff list.`,
    { table: { head: ['Login', 'Portal role', 'HR says', 'Action'], rows: [
      ['j.ortiz', 'Admin', 'Active, day dispatcher', 'Reduce to standard: dispatchers don\'t raise limits'],
      ['nightdesk', 'Standard', 'Shared login, no person', 'Replace with named logins for each night agent'],
      ['m.chen', 'Admin', 'Left 2 months ago', 'Disable today and check all activity since the leaving date'],
      ['a.patel', 'Admin', 'Active, fuel program manager', 'Keep; the role needs it. Record why'],
      ['vendor-support', 'Admin', 'Vendor contract ended in June', 'Disable and confirm with the vendor']
    ] } },
    `Five logins, four actions. The account of someone who left two months ago is the urgent one: disable it today, then look at what it did after the leaving date, because that is how the example case (the March leaver whose login unlocked cards in June) would have been caught.`,
    { h: 'Separation of duties, weak versus strong' },
    `A vendor's email asks accounts payable to change its bank details before Friday's payment. Compare two setups.`,
    { tabs: [
      { label: 'One person', body: [
        { dialog: [['Email (from the "vendor")', 'Please update our remittance account to the one below before Friday\'s payment.'], ['AP clerk', 'Updating it now so the payment isn\'t late.'], ['AP clerk (Friday)', 'Payment of $41,800 sent.']] },
        { ul: ['One person changed the bank details and released the payment.', 'Nobody checked with the real vendor; the money went to a fraudster.'] }
      ] },
      { label: 'Split duties', body: [
        { dialog: [['AP clerk', 'I\'ve had a bank change request. I\'m calling the vendor on the number in our file, not the one in the email.'], ['Vendor (real)', 'We haven\'t changed banks. That email isn\'t from us.'], ['AP supervisor (second approver)', 'Rejected and logged. I\'ll warn the team and report the email to IT.']] },
        { ul: ['A [[Callback verification|callback]] on the number on file, and a [[Dual approval|second approver]] for any bank change.', 'The fraud needs two people fooled, not one.'] }
      ] }
    ] },
    { callout: { kind: 'warning', title: 'Common confusion: "least privilege means we don\'t trust you"', text: 'Least privilege is about limiting damage, not doubting people. A login with fewer rights does less harm if its password is stolen, and it can\'t be blamed for changes it couldn\'t make. Small fleets that can\'t split every task can still add a check: a manager reviews a monthly report of new vendors, bank changes and payments to them.' } }
  ],
  practice: [
    { h: 'Joiner, mover or leaver?' },
    { exercise: { type: 'classify', prompt: 'Which access event is each?', categories: ['Joiner', 'Mover', 'Leaver'], items: [
      { text: 'Dispatcher moved to billing; still has fuel card admin rights', answer: 'Mover', why: 'A role change: the old access should have gone when the new job started.' },
      { text: 'New night agent asks for the camera footage library as well as the map', answer: 'Joiner', why: 'A new starter gets what the job needs; footage belongs to safety, so the request is declined.' },
      { text: 'Coordinator\'s last day is Friday; telematics, maintenance and fuel portals still active', answer: 'Leaver', why: 'All access must be removed on the last day, in every system, not only email.' },
      { text: 'Company phone and fuel card not yet returned after a resignation', answer: 'Leaver', why: 'Devices and cards are part of the leaver checklist, just like logins.' },
      { text: 'Safety analyst promoted to manager keeps the old access and gets approval rights too', answer: 'Mover', why: 'Old access piling up on a promotion is the typical mover gap.' },
      { text: 'Seasonal temp gets a named login with an end date set on day one', answer: 'Joiner', why: 'A good joiner setup: named, only what the job needs, and ending automatically.' }
    ] } },
    { h: 'Read the pattern' },
    { exercise: { type: 'choose', prompt: 'A monthly report shows one approver signed off all 46 invoices from one tire vendor, each between $4,800 and $4,990. The second-approval limit is $5,000. What do you do?', options: [
      { text: 'Review the invoices and vendor with finance, quietly, before concluding anything', correct: true, why: 'Invoices kept just under a limit can mean split billing to dodge a second approver; check the facts confidentially first.' },
      { text: 'Close it: every invoice was under the limit', correct: false, why: 'Staying under the limit every time is the pattern itself; the limit only works if someone watches for splitting.' },
      { text: 'Raise it with the approver in the next team meeting', correct: false, why: 'Accusing someone in public before the facts are in can harm an innocent person and tip off a guilty one.' },
      { text: 'Raise the limit to $10,000 so approvals go faster', correct: false, why: 'A higher limit removes the second check from even more spending and hides the pattern.' }
    ] } },
    { h: 'Set up a new starter' },
    { exercise: { type: 'multi', prompt: 'A new after-hours coordinator starts Monday. Which access fits the job? Select all that apply.', options: [
      { text: 'Telematics live map for the units the desk monitors', correct: true, why: 'Watching units overnight is the core of the job, so the map is needed.' },
      { text: 'Maintenance system to open work orders within a spending limit', correct: true, why: 'After-hours breakdowns need work orders, and the limit keeps large spends for a manager.' },
      { text: 'Read-only view of the on-call contact list', correct: true, why: 'The desk must reach on-call staff fast but has no reason to edit the list.' },
      { text: 'Fuel card admin to raise limits for drivers', correct: false, why: 'Raising limits belongs to a small named group; the coordinator can request it when a driver needs it.' },
      { text: 'The camera footage library for every terminal', correct: false, why: 'Footage belongs to safety and security; the desk asks them to save or review a clip.' },
      { text: 'The shared night login the last agent used', correct: false, why: 'Shared logins hide who did what and can\'t be removed for one person.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Your quarterly review finds the login of someone who left 2 months ago still active in the fuel card portal. Besides disabling it today, what else?', o: ['Check what that login did since they left', 'Reset the password and keep it for a new hire', 'Email the former employee to ask about it', 'Move the review to weekly from now on'], a: 0, e: 'Disable it, then check its activity after the leaving date: card unlocks or limit changes show whether it was misused. Reusing the account breaks individual logins, asking the leaver relies on their word, and weekly reviews don\'t answer what already happened.' },
    { t: 'scenario', q: 'Invoices from one vendor keep arriving at $4,950, just under the $5,000 second-approval limit, all approved by one person. What does this suggest?', o: ['Invoices may be split to dodge the second approver', 'A vendor that simply prices all its jobs consistently', 'An approver who works quickly and well with vendors', 'A limit set too high for this kind of vendor'], a: 0, e: 'Amounts kept just under a limit, always through one approver, are a classic sign of split invoices to avoid separation of duties. Consistent pricing or a quick approver are possible innocent reasons, which is why you review the facts before concluding, but the pattern needs a look.' }
  ],
  takeaways: ['Compare each system\'s user list with HR\'s staff list; act on leavers first.', 'Bank changes need a callback on the number on file and a second approver.'],
  tips: ['Look for amounts just under approval limits in monthly payment reports.'],
  mistakes: ['Keeping a shared login "for the night shift" because it is convenient.']
});

/* from 03zzz9z6-audit-sec-expert.js */
restoreDepth('secexpert.m2.l2', {
  minutes: 22,
  body: [
    { h: 'Why the first hour decides the outcome' },
    `A stolen trailer can be unloaded, or its tracker found and thrown away, within hours. Every hour before the VIN and plates are in police stolen-vehicle records is an hour the unit can move without being flagged. The insurer matters too: cargo policies usually require prompt notice, and late notice can give the insurer grounds to question the claim. Speed is not about looking serious; it's about recovery and getting paid.`,
    { h: 'The details pack' },
    `Keep a template so the desk can fill it in five minutes. Police ask for these in roughly this order.`,
    { tiles: [
      { icon: 'truck', title: 'Unit', text: 'Unit number, VIN, plate and state for the tractor and the trailer; make, color and markings.' },
      { icon: 'pin', title: 'Last position', text: 'Last GPS point, time and direction, and the tracker company\'s 24/7 line for police.' },
      { icon: 'file', title: 'Load', text: 'Commodity, value, BOL number and seal numbers.' },
      { icon: 'user', title: 'Driver', text: 'Name and phone, whether they are safe, and where they are now.' }
    ] },
    { h: 'Why the FBI may call' },
    `Under **18 U.S.C. § 659**, stealing goods from an interstate or foreign shipment, or knowingly receiving them, is a federal crime: up to 10 years in prison, or up to 3 years if the goods are worth under $1,000. That's why federal agents may join a large or organized case. State theft laws apply as well, and the **local police where the theft happened still take the first report**.`,
    { h: 'A good report call' },
    { dialog: [
      ['Desk', 'I\'m reporting a stolen loaded trailer. It\'s happening now and we have live tracking.'],
      ['Police dispatcher', 'Where was it taken from, and when?'],
      ['Desk', 'An unfenced lot by the interstate at mile marker 37, between 01:10 and 01:35. The driver is safe, inside the truck stop.'],
      ['Police dispatcher', 'Plate and VIN?'],
      ['Desk', 'Trailer plate 7 Alpha Kilo 4 4 2, VIN ending 1 8 3 3 7. White 53-foot van, our logo on both sides. Cargo: televisions, about $410,000. Seal number 0 4 4 1 9 2.'],
      ['Police dispatcher', 'Where is it now?'],
      ['Desk', 'Eastbound at 62 miles an hour, mile marker 51. Our tracker company can give your officers live pings; their 24/7 line is ready to read out. I\'m the single contact for this case.']
    ] },
    `Facts in order, a single contact, and live data handed over. The desk does not suggest how to recover the unit; that is the police's call.`,
    { callout: { kind: 'warning', title: 'Common confusion: "notify the insurer once we know more"', text: 'Notify within the policy\'s deadline with what you know, then update. A short first notice with the police report number is better than a full report three days late. And reporting networks such as CargoNet help others spot the load and the pattern, but they do not replace a police report.' } }
  ],
  practice: [
    { h: 'Build the details pack' },
    { exercise: { type: 'multi', prompt: 'Police ask for details of a stolen loaded trailer. What goes in the first call? Select all that apply.', options: [
      { text: 'VIN, plate and state of the tractor and trailer', correct: true, why: 'Police need these to enter the units in stolen-vehicle records so any officer can flag them.' },
      { text: 'Last GPS position, time and direction', correct: true, why: 'Live or recent location gives police a real chance of recovery while the trail is fresh.' },
      { text: 'Trailer description and seal numbers', correct: true, why: 'A description helps officers spot it; seal numbers show later whether the load was opened.' },
      { text: 'Your guess about which employee tipped off the thieves', correct: false, why: 'Speculation can harm an innocent person and the case; give facts and let investigators follow them.' },
      { text: 'The driver\'s full employment history', correct: false, why: 'Not needed for recovery; if police ask for it later, it goes through the incident owner.' }
    ] } },
    { h: 'The first hour' },
    { exercise: { type: 'order', prompt: 'A loaded trailer is confirmed stolen. Put the first-hour steps in order.', items: [
      'Confirm the driver is safe',
      'Call police with the VIN, plates and live location',
      'Ask for tracking history and camera footage to be saved',
      'Notify the insurer and record the claim number',
      'Alert reporting networks and the customer\'s agreed contact'
    ] } },
    { h: 'Who recovers it?' },
    { exercise: { type: 'choose', prompt: 'Tracking shows the stolen trailer behind a warehouse 20 miles away. The terminal manager wants to drive over with two mechanics and bring it back. You:', options: [
      { text: 'Give police the live location and let them lead the recovery', correct: true, why: 'Police can recover it safely and lawfully, and keep the scene as evidence.' },
      { text: 'Let them go, but tell them to stay in the truck and watch', correct: false, why: 'Staff near armed thieves are still at risk, and their presence can tip the thieves off to move the load.' },
      { text: 'Wait until morning so the recovery happens in daylight', correct: false, why: 'By morning the trailer may be unloaded or moved, and the tracker found.' },
      { text: 'Send the tow vendor to hook it up quietly', correct: false, why: 'It puts the vendor in danger and moves evidence before police have seen it.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Your cargo policy requires notice "as soon as practicable." A trailer was stolen at 02:00 Saturday, and claims wants to wait for Monday\'s full facts. Best move?', o: ['Notify now with what you know; update later', 'Wait until Monday, when the facts are complete', 'Notify only once police recover or close it', 'Let the shipper\'s insurer handle the claim'], a: 0, e: 'Give notice now with the known facts and the police report number, then send updates. Waiting until Monday or until the case closes risks breaking the notice condition, and the shipper\'s insurer doesn\'t replace your own policy\'s notice.' },
    { t: 'scenario', q: 'The FBI calls about your stolen trailer, which was moving from Georgia to Illinois. Why might they be involved?', o: ['Theft from an interstate shipment is a federal crime', 'The FBI takes over every theft above $100,000', 'Local police can\'t work cases that cross state lines', 'Your insurer asked them to run the investigation'], a: 0, e: '18 U.S.C. § 659 makes theft from an interstate shipment a federal crime, so federal agents may join. There is no automatic $100,000 takeover, local police still take the report and work the case, and insurers don\'t direct the FBI.' }
  ],
  takeaways: ['Keep a details pack template: unit, last position, load, driver.', 'Local police take the first report; federal agents may join under 18 U.S.C. § 659.'],
  tips: ['Store the tracker company\'s 24/7 police line in the details pack template.'],
  mistakes: ['Holding the insurer notice until "all the facts" are in.']
});

/* from 03zzz9z6-audit-sec-expert.js */
restoreDepth('secexpert.m2.l3', {
  minutes: 21,
  body: [
    { h: 'Why reviews fail' },
    `Most reviews fail in one of four ways: they hunt for someone to blame, so people stop talking; they rely on memory instead of records; their actions have no owner or date; or nobody checks months later that anything changed. The fix for all four is the same discipline: records, systems, owners, follow-up.`,
    { h: 'Worked example: the timeline from records' },
    `A trailer of TVs was stolen on a Thursday night. The review builds the timeline from records, not from what people remember.`,
    { table: { head: ['Time', 'Event', 'Record'], rows: [
      ['17:05', 'Pickup at the shipper, Tier 2 load', 'Shipper gate log, BOL'],
      ['17:20', 'Driver has 3 hours of driving time left', 'ELD'],
      ['19:40', 'Stop at an unlit lot, mile 118 (inside the red zone)', 'GPS'],
      ['21:02', 'Trailer door alert fires; goes to a shared inbox', 'Alert log'],
      ['21:30', 'Trailer separates from the tractor and moves', 'Trailer tracker'],
      ['06:10', 'Driver reports the trailer missing', 'Call log']
    ] } },
    `Read against the controls: the red-zone rule existed but the driver couldn't obey it with 3 hours left (nobody checked hours at booking); the door alert worked but nobody watched it; the trailer tracker worked and is how the trailer was later found. Two control gaps, one control that held.`,
    { h: 'Blame versus system' },
    { tabs: [
      { label: 'Blame', body: [
        { dialog: [['Manager', 'Why did you stop in the red zone? You know the rule.'], ['Driver', 'I was out of hours. I had to stop somewhere.'], ['Manager', 'Then you should have planned better. Written warning.']] },
        { ul: ['The real gap, a load given to a driver who couldn\'t run it legally, stays open.', 'Other drivers learn to hide stops instead of reporting them.'] }
      ] },
      { label: 'System', body: [
        { dialog: [['Reviewer', 'Walk us through the hours at pickup.'], ['Driver', 'Three hours left. The rule needs 200 miles with no stop, so I knew I\'d be short.'], ['Reviewer', 'So the booking put you in a spot where you couldn\'t follow the rule. Booking should check hours for high-value loads.']] },
        { ul: ['Finds a cause the company can change: a booking check on hours.', 'The driver keeps reporting honestly next time.'] }
      ] }
    ] },
    { ig: 'scale', icon: 'shield', title: 'How strong is the action?', stops: [
      { t: 'Remove the hazard', d: 'The risky step no longer happens', tone: 'success' },
      { t: 'System change', d: 'Booking or alert rules enforce it', tone: 'success' },
      { t: 'Procedure change', d: 'A written step with a time limit', tone: 'warning' },
      { t: 'Reminder or training', d: 'Relies on memory', tone: 'critical' }
    ], note: 'Prefer actions near the top. Training still matters, but on its own it rarely stops the next incident.' },
    { callout: { kind: 'warning', title: 'Common confusion: one root cause', text: 'Most incidents have several causes. Here: a booking with too few hours, an unwatched alert, and no approved lot on the route. Fix each cause the company controls. "Human error" is a finding to explain, not a cause to stop at.' } }
  ],
  practice: [
    { h: 'Run the review' },
    { exercise: { type: 'order', prompt: 'Put the review steps in order.', items: [
      'Collect records: GPS, ELD, alerts, calls, notes',
      'Build a timeline with times',
      'Mark which controls existed, worked or failed',
      'Ask why for each failure until you reach something the company can change',
      'Write actions with an owner and a due date',
      'Check at 30 and 90 days that the actions are done and work'
    ] } },
    { h: 'Strong, weak or not an action?' },
    { exercise: { type: 'classify', prompt: 'Sort each proposed action.', categories: ['Strong (system change)', 'Weak (reminder)', 'Not an action'], items: [
      { text: 'Booking system blocks high-value loads for drivers with under 5 hours of driving left', answer: 'Strong (system change)', why: 'The system enforces it at booking, so nobody has to remember the rule under pressure.' },
      { text: 'High-value alerts go to the overnight desk with a 10-minute limit', answer: 'Strong (system change)', why: 'The routing changes for good, and a named desk must act within a set time.' },
      { text: 'Email drivers about the red-zone rule again', answer: 'Weak (reminder)', why: 'The drivers already knew the rule; a reminder doesn\'t fix a booking that made it impossible.' },
      { text: 'Tell the night team to be more careful with alerts', answer: 'Weak (reminder)', why: '"Be careful" changes nothing about who gets the alert or how fast they must act.' },
      { text: 'The driver should have known better', answer: 'Not an action', why: 'This is blame, not a change; nobody can carry it out and nothing will be different.' },
      { text: 'Theft is up everywhere this year', answer: 'Not an action', why: 'True or not, it describes the world outside; it gives nobody anything to do.' }
    ] } },
    { h: 'Ask why once more' },
    { exercise: { type: 'choose', prompt: 'Finding: yard footage was overwritten before anyone saved it. Why? The desk didn\'t ask for it to be saved. Which next "why" answer reaches something the company can change?', options: [
      { text: 'The incident checklist had no footage step, and the desk had no authority to request a save', correct: true, why: 'A missing step and missing authority are both things the company can add to the checklist.' },
      { text: 'The night agent was tired at the end of the shift', correct: false, why: 'It may be true, but it is about one person; the next agent would face the same missing step.' },
      { text: 'The thieves struck on a busy night', correct: false, why: 'Outside your control; the controls must work on busy nights too.' },
      { text: 'Camera systems always overwrite old video', correct: false, why: 'True of every recorder, which is why the procedure must save footage in time; it isn\'t the gap.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A review action reads "Improve alert monitoring." What does it need before it can be tracked?', o: ['A specific change, an owner and a due date', 'A longer explanation of what went wrong', 'The names of the people on shift that night', 'Sign-off from the customer who lost freight'], a: 0, e: 'An action needs a specific change (for example, route alerts to the overnight desk with a 10-minute limit), an owner and a date, or nobody can do it or check it. A longer story, names for blame or the customer\'s sign-off don\'t make it actionable.' },
    { t: 'scenario', q: 'Ninety days after a review, 3 of 5 actions are marked done. What should the follow-up also check?', o: ['That the done actions actually work', 'That the report was filed with legal', 'Who was slowest to finish their action', 'That the incident cost was booked'], a: 0, e: 'Done is not the same as working: test that the new alert routing reaches the desk, that the booking check blocks a short-hours driver. Filing, ranking people and booking costs don\'t show the risk went down.' }
  ],
  takeaways: ['Build the timeline from records, then mark each control as worked or failed.', 'Prefer removing the hazard or changing the system over reminders.'],
  tips: ['Ask the people involved to walk you through the records; they explain gaps the records can\'t.'],
  mistakes: ['Closing an action as "done" without testing that it works.']
});

/* from 03zzz9z6-audit-sec-expert.js */
restoreDepth('secexpert.m3.l2', {
  minutes: 20,
  body: [
    { h: 'Why a well-defined metric matters' },
    `A metric nobody has defined gets argued about instead of acted on. "Alert response" could mean the first look, the first call or the police call; each terminal will measure it differently and the numbers won't compare. Write down for each metric what is counted, where the data comes from, the target and who owns it.`,
    { table: { head: ['Metric', 'Counted as', 'Source', 'Target (example)'], rows: [
      ['Alert-to-call time', 'Median minutes from a high-value alert to the desk\'s first call', 'Alert log and call log', '10 minutes or less'],
      ['Yard check compliance', 'Checks done ÷ checks scheduled', 'Yard check log', '95% or more'],
      ['Protocol compliance', 'High-value loads with every step met ÷ all high-value loads', 'GPS and check-call audit', '100%'],
      ['Vetting completion', 'New carriers booked with a recorded vetting ÷ new carriers booked', 'Carrier file', '100%']
    ] } },
    `Activity counts are not measures. "Cameras bought" or "pages in the policy manual" count effort or spending, not whether controls run or losses fall. Leave them off the report.`,
    { h: 'Worked example: two ways to report a quarter' },
    { tabs: [
      { label: 'Weak report', body: [
        { dialog: [['Security lead', 'Good news: zero thefts this quarter.'], ['VP Operations', 'Great. So we can cut the overnight desk back to one person?'], ['Security lead', 'I suppose so.']] },
        { ul: ['Only a lagging number, with no trend and no controls.', 'Leadership draws the wrong conclusion and cuts a control that was working.'] }
      ] },
      { label: 'Strong report', body: [
        { dialog: [['Security lead', 'Zero thefts, and six stopped impersonation calls, up from two. Yard checks hit 96%. But alert-to-call time rose from 8 to 19 minutes since the desk lost one night agent.'], ['VP Operations', 'What do you need?'], ['Security lead', 'Restore the second agent: about $58,000 a year. Two high-value thefts at our average loss would be $360,000. I\'ll report the response time monthly.']] },
        { ul: ['Lagging and leading numbers, a trend, and attempts counted.', 'Ends with a decision, its cost and how success will be measured.'] }
      ] }
    ] },
    { callout: { kind: 'warning', title: 'Common confusion: more reported incidents is bad news', text: 'Not always. When you start rewarding reports, near misses and attempts that used to go unmentioned get logged, so the count rises while losses stay flat. Read incident counts next to losses and next to how easy reporting has become.' } }
  ],
  practice: [
    { h: 'Work out the leading indicators' },
    { exercise: { type: 'extract', sourceLabel: 'March, Terminal 2', source: 'Yard checks scheduled 60, done 51. High-value loads 20, all protocol steps met on 18. Alerts 40; median minutes from alert to first call 14. Target for alert-to-call: 10 minutes or less.', fields: [
      { label: 'Yard check compliance (%)', accept: ['85', '85%'] },
      { label: 'Protocol compliance (%)', accept: ['90', '90%'] },
      { label: 'Alert-to-call target met? (yes or no)', accept: ['no', 'No', 'NO'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Yard checks 51 ÷ 60 = 85%. Protocol 18 ÷ 20 = 90%. Median alert-to-call 14 minutes is above the 10-minute target, so no.' }] },
    { h: 'Put the right thing on the page' },
    { exercise: { type: 'choose', prompt: 'Alert-to-call time rose from 8 to 19 minutes after the night desk lost one agent. What goes on the monthly page?', options: [
      { text: 'The trend, the cause, and a recommendation with its cost and how you\'ll measure it', correct: true, why: 'Leadership can only fund what they can see; a recommendation turns a bad number into a decision.' },
      { text: 'The number alone, without comment', correct: false, why: 'A bare number invites the wrong reading and asks for no decision.' },
      { text: 'Nothing this month, since the number looks bad', correct: false, why: 'Hiding a weak control is how the quiet quarter ended in a theft.' },
      { text: 'A note that the night agents need to work faster', correct: false, why: 'The cause is staffing, not effort; blaming the agents misses the fix and stops them reporting.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Reported incidents rose from 9 to 15 after you began thanking staff who report near misses. Losses stayed flat. How do you read it?', o: ['More reporting, not necessarily more attacks', 'The program is failing and needs replacing', 'Staff are making up incidents for praise', 'Thieves have found a new way into the yard at night'], a: 0, e: 'Thanking reporters brings attempts and near misses into the log, so counts rise while losses stay flat. That is the reporting culture working. Nothing points to a failing program, invented reports or a new route into the yard; check the details, but don\'t panic.' },
    { t: 'scenario', q: 'Which of these is a well-defined leading metric?', o: ['Median alert-to-call minutes, from the alert log', 'How hard the night desk works on its alerts', 'Total cargo value stolen across the fleet', 'New cameras installed at each terminal this year'], a: 0, e: 'It measures a control (how fast alerts get acted on), with a clear count and a data source. "How hard people work" can\'t be counted, stolen value is a lagging outcome, and cameras installed counts spending, not whether security works.' }
  ],
  takeaways: ['Define each metric: what is counted, the source, the target, the owner.', 'Activity counts such as cameras bought are not security measures.'],
  tips: ['Put the decision you need in the first line of the monthly page.'],
  mistakes: ['Reading a rise in reported incidents as failure without checking losses.']
});

/* from 03zzz9z6-audit-sec-expert.js */
restoreDepth('secexpert.m4.l1', {
  minutes: 23,
  body: [
    { h: 'Why carriers get asked' },
    `A shipper of high-value goods answers to its own insurer and customers, so it wants proof that its carriers protect freight. A TAPA requirement in a contract means no certificate, no freight. CTPAT works through the supply chain: CBP expects its members, such as importers, to check that their business partners, including carriers, meet CTPAT security criteria. A cross-border carrier without its own controls can be asked to prove them, or lose the lane.`,
    { h: 'Reading the levels' },
    `TAPA's Facility Security Requirements (FSR) have levels A, B and C; its Trucking Security Requirements (TSR) have levels 1, 2 and 3. **A and 1 are the strictest**; C and 3 are the entry levels, the only ones that can be self-certified. The higher levels need an audit by an independent, authorized auditor. A customer asking for "TSR 1" is asking for the most controls, not the fewest.`,
    { h: 'Worked example: a gap analysis' },
    `The security lead maps a customer's TSR requirements to the fleet's own controls. Each row ends in either evidence or a gap with an owner and a date.`,
    { table: { head: ['Requirement area', 'Our control', 'Evidence', 'Gap, owner, date'], rows: [
      ['Seal control at pickup and stops', 'High-security seals; seal fields in the driver app', 'Seal entries on 60% of stops', 'Train drivers; fleet trainer; 30 days'],
      ['Parked trailers secured', 'Kingpin locks on high-value trailers', 'No record that locks are used', 'Add lock number to check calls; dispatch manager; 14 days'],
      ['Route and stops', 'Red-zone rule in the protocol', 'GPS audit: 2 of 10 loads broke it', 'Booking check on driver hours; operations; 45 days'],
      ['Personnel screening', 'Background checks for sensitive roles', 'HR file for each hire', 'None']
    ] } },
    `Three of four areas have a control on paper. Only one has evidence an auditor would accept. That is common, and it's why audits are about records, not policies.`,
    { h: 'Audit day, weak versus ready' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Auditor', 'Show me the seal records for your last three high-value loads.'], ['Fleet', 'Our procedure requires seal checks at every stop. Here\'s the signed procedure.'], ['Auditor', 'That shows what should happen. I need to see that it did.']] },
        { ul: ['A procedure is a promise, not evidence.', 'The finding: practice can\'t be shown to match the procedure.'] }
      ] },
      { label: 'Ready', body: [
        { dialog: [['Auditor', 'Show me the seal records for your last three high-value loads.'], ['Fleet', 'Here are the driver-app entries: seal number at pickup, at each stop and at delivery. And here is Dana, who drove one of them.'], ['Driver', 'I check the seal number against the BOL at each stop and enter it before I pull out.']] },
        { ul: ['Records plus a person who can explain their part.', 'Exactly what the audit-readiness list asks for.'] }
      ] }
    ] },
    { callout: { kind: 'warning', title: 'Common confusion: TAPA and CTPAT are the same kind of thing', text: 'They aren\'t. TAPA is an industry association; its certificates come from audits against its standards. CTPAT is a voluntary U.S. government program run by CBP; members are validated by CBP and get trade benefits such as fewer border exams. A carrier can need either, both or neither, depending on its customers and lanes.' } }
  ],
  practice: [
    { h: 'Prepare for the audit' },
    { exercise: { type: 'order', prompt: 'Put audit preparation in order.', items: [
      'Get the current standard and the level the customer requires',
      'Map each requirement to an existing control',
      'Collect evidence: logs, training records, reviews',
      'Fix gaps with owners and dates',
      'Run an internal audit',
      'Hold the external audit'
    ] } },
    { h: 'Read the level' },
    { exercise: { type: 'choose', prompt: 'A customer requires TAPA TSR Level 1 on a lane. You run Level 3 controls today. Which is accurate?', options: [
      { text: 'Level 1 is the strictest tier; it needs more controls and an independent audit', correct: true, why: 'TSR Level 1 is the elevated-security tier, so you must add controls and pass an audit by an authorized auditor.' },
      { text: 'Level 1 is the entry tier, so your Level 3 controls already exceed it', correct: false, why: 'The numbering runs the other way: 3 is the basic level and 1 the strictest.' },
      { text: 'You can self-certify Level 1 to save time and cost', correct: false, why: 'Self-certification is only allowed at the entry levels, FSR C and TSR 3.' },
      { text: 'TSR levels apply only to warehouses, not to trucking', correct: false, why: 'TSR is the trucking standard; warehouses and other sites fall under FSR.' }
    ] } },
    { h: 'What convinces an auditor?' },
    { exercise: { type: 'multi', prompt: 'Which would an auditor accept as evidence that controls run? Select all that apply.', options: [
      { text: 'Seal entries for each stop on recent high-value loads', correct: true, why: 'Records made at the time show the control actually ran, load by load.' },
      { text: 'Training records with names and dates', correct: true, why: 'They show who was trained and when, which audits check against the people doing the work.' },
      { text: 'A driver explaining how they check seals', correct: true, why: 'Staff who can explain their part show the procedure is real practice, not just paper.' },
      { text: 'A signed copy of the procedure on its own', correct: false, why: 'It shows what should happen, not that it did; the example carrier failed with exactly this.' },
      { text: 'A letter from the CEO promising to comply', correct: false, why: 'A promise about the future is not evidence that controls run today.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A customer asks for TAPA FSR Level A at your cross-dock. Where does that level sit?', o: ['The strictest facility level, audited independently', 'The entry facility level, open to self-certification', 'The trucking standard\'s top level for vehicles', 'A CBP level for goods entering the U.S.'], a: 0, e: 'FSR is TAPA\'s facility standard, and Level A is its most demanding level, audited by an independent auditor. Level C is the entry level that can be self-certified, trucking falls under TSR, and CBP runs CTPAT, not TAPA levels.' },
    { t: 'scenario', q: 'Your matrix maps "seal checks at every stop" to the driver app, but only 60% of stops have a seal entry. What goes on the gap list?', o: ['Seal logging, with an owner and a date to fix', 'Nothing, since the control exists in the app', 'Rewriting the procedure to drop stop checks', 'A note asking the auditor to skip that area'], a: 0, e: 'A control that runs on 60% of stops is a gap: list it with an owner and a date, for example driver training. The app alone isn\'t evidence, dropping the requirement fails the standard, and auditors don\'t skip areas.' }
  ],
  takeaways: ['A and 1 are TAPA\'s strictest levels; C and 3 are the entry levels.', 'Every requirement ends in evidence, or a gap with an owner and a date.'],
  tips: ['Ask the customer which standard and level they need, in writing, before you plan.'],
  mistakes: ['Reading "TSR 1" as the easiest level.']
});

/* from 03zzz9z6-audit-sec-expert.js */
restoreDepth('secexpert.m4.l2', {
  minutes: 22,
  body: [
    { h: 'Why it matters to operations, not just IT' },
    `When ransomware hits, IT restores systems, but operations decides whether freight keeps moving. A fleet that has never practised dispatching on paper loses days of revenue; one that has, loses a few hours. And many of the costly cyber losses in freight aren't exotic: an email account taken over to redirect a payment, or a load board login used to book and steal loads.`,
    { h: 'The six functions in plain words' },
    { table: { head: ['Function', 'Plain meaning', 'Fleet example'], rows: [
      ['Govern', 'Who owns cyber risk and the rules', 'A named owner; vendors must report breaches; cyber risk on the leadership report'],
      ['Identify', 'Know what you have and what matters', 'A list of systems: TMS, ELD portal, telematics, fuel cards, banking, payroll'],
      ['Protect', 'Make attacks harder', '[[Multi-factor authentication|Two-step sign-in]], updates, least privilege, offline backups'],
      ['Detect', 'Notice attacks quickly', 'Alerts on unusual sign-ins or mass file changes'],
      ['Respond', 'Act when it happens', 'The incident plan: disconnect, call the insurer\'s hotline, manual dispatch'],
      ['Recover', 'Get back to normal', 'Restore from tested backups; review what to change']
    ] } },
    { h: 'Worked example: a payment redirect' },
    `[[Business email compromise]] is when a criminal uses a real or lookalike email account to trick staff into sending money or data. Compare two responses to the same email.`,
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Email from "fuel vendor"', 'Our bank has changed. Please send this month\'s $63,000 invoice to the new account below. Urgent: the old account closes Friday.'], ['AP clerk', 'Updated. Paid Thursday.']] },
        { ul: ['Urgency and a new account, accepted from the email alone.', 'The real vendor calls a week later asking where its payment is.'] }
      ] },
      { label: 'Strong', body: [
        { dialog: [['AP clerk', 'A bank change by email. I\'m calling the vendor on the number in our vendor file.'], ['Vendor (real)', 'No change on our side. Someone must have got into our email.'], ['AP clerk', 'I\'ll report it to IT and warn the team, and we won\'t pay to any new account until you confirm by phone.']] },
        { ul: ['A [[Callback verification|callback]] on a number you already had.', 'The same rule as in the insider-risk lesson: bank changes need verification and a second approver.'] }
      ] }
    ] },
    { callout: { kind: 'warning', title: 'Common confusion: "two-step sign-in stops everything"', text: 'It stops most stolen-password attacks, but attackers adapt. One trick is to send prompt after prompt to a phone until a tired user taps Approve. Teach the rule: never approve a sign-in prompt you didn\'t start yourself, and report it. And backups only count if a restore has been tested and one copy is offline, out of the attacker\'s reach.' } }
  ],
  practice: [
    { h: 'Spot the email fraud' },
    { exercise: { type: 'multi', prompt: 'Which signs point to business email compromise? Select all that apply.', options: [
      { text: 'A vendor email asks to change bank details "effective immediately"', correct: true, why: 'Urgent bank changes by email are the most common payment-redirect trick.' },
      { text: 'The reply-to address differs from the sender\'s usual domain', correct: true, why: 'A different reply-to sends your answer to the criminal, not the real vendor.' },
      { text: 'An urgent request from the CEO while travelling, asking for secrecy', correct: true, why: 'Pressure, authority and secrecy together are how criminals stop staff checking with anyone.' },
      { text: 'An invoice that matches the purchase order and comes through the vendor portal', correct: false, why: 'It arrives through the usual channel and matches what was ordered, so nothing is out of pattern.' },
      { text: 'A rate confirmation from a broker you work with daily, same contacts as always', correct: false, why: 'Routine work from known contacts with no changes is normal business, not a warning sign.' }
    ] } },
    { h: 'Govern, Identify or Respond?' },
    { exercise: { type: 'classify', prompt: 'Which NIST CSF 2.0 function does each activity belong to?', categories: ['Govern', 'Identify', 'Respond'], items: [
      { text: 'Naming who owns cyber risk and reports it to leadership', answer: 'Govern', why: 'Ownership, roles and reporting to leaders are the governance part of the framework.' },
      { text: 'A policy that vendors must report breaches to you quickly', answer: 'Govern', why: 'Setting rules for suppliers is supply-chain risk management, which CSF 2.0 puts under Govern.' },
      { text: 'Keeping a list of every system: TMS, ELD portal, fuel cards, banking', answer: 'Identify', why: 'You can only protect what you know you have, so the inventory is Identify.' },
      { text: 'Finding which systems hold drivers\' personal data', answer: 'Identify', why: 'Knowing where sensitive data lives is part of understanding your assets and risks.' },
      { text: 'Disconnecting infected computers from the network', answer: 'Respond', why: 'Containing an attack once it is found is a response action.' },
      { text: 'Calling the cyber insurer\'s breach hotline', answer: 'Respond', why: 'Getting expert help and meeting policy notice terms is part of responding to the incident.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A driver manager gets six sign-in approval prompts on their phone at 23:00 that they didn\'t start. What should they do?', o: ['Deny them and report it to IT right away', 'Approve one so the prompts stop coming in', 'Turn the phone off until the morning', 'Reset the phone to its factory settings'], a: 0, e: 'Prompts you didn\'t start mean someone has the password and is trying to get past two-step sign-in. Deny and report so IT can reset the password. Approving lets the attacker in, and switching off or resetting the phone leaves the stolen password working.' },
    { t: 'scenario', q: 'An email from your fuel vendor asks you to send this month\'s payment to a new bank account. What verifies it?', o: ['A call to the vendor on a number you already have', 'A reply to the same email asking them to confirm it', 'Checking the email\'s logo and signature match', 'A call to the phone number in the new email'], a: 0, e: 'Call on a number you already had, such as the one in the vendor file. A reply goes to whoever sent the email, logos are easy to copy, and the number in the email may be the criminal\'s.' }
  ],
  takeaways: ['Verify bank changes by calling a number you already have.', 'Never approve a sign-in prompt you didn\'t start.'],
  tips: ['Include operations, not only IT, in the yearly cyber tabletop.'],
  mistakes: ['Paying to a new bank account on the strength of an email.']
});

/* from 03zzz9z6-audit-sec-expert.js */
restoreDepth('secexpert.m4.l3', {
  minutes: 21,
  body: [
    { h: 'Why vendors are a favourite way in' },
    `Attackers look for the easiest door, and a vendor's login is often it: shared between several technicians, protected by an old password, never switched off when the contract ended. Some of the best-known data breaches began with a contractor's stolen login. Physical access works the same way: a repair vendor's gate code that never changes is a key nobody tracks.`,
    { h: 'Not every vendor needs the same checks' },
    `Sort vendors into tiers so the effort goes where the access is. The tiers below are an example.`,
    { table: { head: ['Tier', 'Means', 'Examples', 'Checks'], rows: [
      ['High', 'Can change your systems, takes custody of units or freight, or holds sensitive data in bulk', 'IT support with remote admin; repair vendor with keys; payroll provider', 'Security questions before signing, contract terms, named accounts with two-step sign-in, quarterly review'],
      ['Medium', 'Sees operational or business data, no admin rights or custody', 'Factoring company; load board integration', 'Contract terms, named accounts, yearly review'],
      ['Low', 'No system access; escorted site visits', 'Uniform supplier; office cleaning by day', 'Visitor log and escort']
    ] } },
    { h: 'Worked example: an admin access request' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['IT vendor', 'To fix the server we\'ll need admin access. Permanent is easiest, so we can help whenever.'], ['Office manager', 'Sure, use the main admin password. It\'s on the sticky note.']] },
        { ul: ['Shared, permanent, unlogged access.', 'Nobody can tell later which technician did what, or switch it off for one person.'] }
      ] },
      { label: 'Strong', body: [
        { dialog: [['IT vendor', 'To fix the server we\'ll need admin access.'], ['IT lead', 'I\'ll create a named account for your technician with two-step sign-in, valid Saturday 08:00 to 18:00, for that server only. Sessions are logged.'], ['IT vendor', 'Works for us. If we need longer, we\'ll ask.']] },
        { ul: ['Minimum access, for the time needed, named and logged.', 'It ends by itself; nobody has to remember to remove it.'] }
      ] }
    ] },
    { callout: { kind: 'warning', title: 'Common confusion: "the contract covers it"', text: 'A breach-notice or data-return clause helps, but a clause doesn\'t turn off a login or change a gate code. Somebody has to own offboarding: disable accounts, remove remote tools, collect badges and keys, and get written confirmation that your data was returned or deleted.' } }
  ],
  practice: [
    { h: 'Tier the vendors' },
    { exercise: { type: 'classify', prompt: 'Using the example tiers, which tier is each vendor?', categories: ['High', 'Medium', 'Low'], items: [
      { text: 'IT support company with remote admin access', answer: 'High', why: 'It can change your systems, so a stolen login there could stop the whole business.' },
      { text: 'Mobile repair vendor with keys and after-hours yard access', answer: 'High', why: 'It takes custody of units, sometimes loaded, so a theft could run through it.' },
      { text: 'Payroll provider holding drivers\' bank details', answer: 'High', why: 'It holds sensitive personal and financial data for every employee.' },
      { text: 'Factoring company that receives invoices and customer details', answer: 'Medium', why: 'It sees business data but has no admin rights or custody of freight.' },
      { text: 'Load board integration that reads load status', answer: 'Medium', why: 'Operational data flows out, but the integration can\'t change your systems.' },
      { text: 'Uniform supplier that delivers to reception', answer: 'Low', why: 'No system access and no reason to go past reception.' }
    ] } },
    { h: 'Offboard a vendor' },
    { exercise: { type: 'order', prompt: 'A vendor contract ends. Put the offboarding steps in order.', items: [
      'Confirm the end date and the access list for that vendor',
      'Disable the vendor\'s named accounts and remote tools',
      'Collect badges and keys; change any codes they knew',
      'Get written confirmation that your data was returned or deleted',
      'Record the offboarding and remove the vendor from the inventory'
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A mobile repair vendor\'s contract ended last week. Their technician still knows the yard gate code. What fixes it?', o: ['Change the gate code and log the offboarding', 'Ask the vendor to have its tech forget the code', 'Keep the code active in case you rehire them', 'Add a camera at the gate and keep the code'], a: 0, e: 'Change the code and record the offboarding, so access ends when the work ends. You can\'t make someone forget a code, keeping it "just in case" leaves a door open, and a camera records a theft without preventing it.' },
    { t: 'scenario', q: 'An IT vendor needs admin access to fix one server on Saturday. What is the best setup?', o: ['A named account for that job, with an end time', 'Your own admin login, shared for the weekend', 'A permanent admin account so next time is faster', 'The in-house IT manager\'s personal password'], a: 0, e: 'A named, time-limited account gives the minimum access for the time needed and logs who did what. Sharing your login or a manager\'s password hides who acted, and a permanent account outlives the job.' }
  ],
  takeaways: ['Tier vendors by what they can reach, and check the high tier hardest.', 'Access should end by itself: set end dates on vendor accounts.'],
  tips: ['Ask high-tier vendors how they protect your data before signing, not after.'],
  mistakes: ['Relying on a contract clause instead of an offboarding owner.']
});

/* from 03zzz9z6-audit-sec-expert.js */
restoreDepth('secexpert.m4.l4', {
  minutes: 21,
  body: [
    { h: 'Why completion rates mislead' },
    `A 100% completion rate tells you everyone clicked through the course. It doesn't tell you whether the gate guard checks the release against the driver's ID, or whether accounts payable calls back before a bank change. People forget much of a one-off course within weeks unless they use it, so a yearly course with nothing in between mostly buys a certificate.`,
    { h: 'A plan built around behavior' },
    `For each role, start with the behavior you want, then choose how to train it and how to measure it.`,
    { table: { head: ['Role', 'Behavior wanted', 'How to train', 'How to measure'], rows: [
      ['Drivers', 'No stops in the red zone; seal checks at each stop', '10-minute module plus a real case at the safety meeting', 'GPS red-zone stops; seal log completion'],
      ['Dispatch and coordinators', 'Call back on the number on record before changing a pickup', 'Practice calls with a script', 'Friendly test calls passed'],
      ['Accounts payable', 'Verify every bank change by phone', 'Walk through a real fraud attempt (anonymized)', 'Bank changes with a recorded callback'],
      ['Gate and yard', 'Match release, driver ID and trailer before letting a unit out', 'On-the-job coaching at the gate', 'Release spot checks'],
      ['Everyone', 'Report suspicious emails', 'Short monthly reminders, phishing tests', 'Report rate']
    ] } },
    { h: 'Worked example: feedback after a phishing test' },
    { tabs: [
      { label: 'Shaming', body: [
        { dialog: [['Manager (team chat)', 'These 14 people clicked the test link. Do better.'], ['Dispatcher (to a colleague)', 'Next time I\'m not reporting anything weird. I\'ll just delete it.']] },
        { ul: ['People learn to hide mistakes, so real attacks go unreported.', 'Clicks may drop on tests while reports drop too.'] }
      ] },
      { label: 'Coaching', body: [
        { dialog: [['Security lead', 'Thanks to the 31 people who reported this month\'s test. The clue was the sender: one letter off our fuel vendor\'s domain.'], ['Dispatcher', 'I clicked it, actually. What do I do?'], ['Security lead', 'Report it straight away, like you just did. That\'s what lets IT act fast.']] },
        { ul: ['Reporting, even after a click, is praised.', 'Each test teaches one clue to look for next time.'] }
      ] }
    ] },
    { callout: { kind: 'warning', title: 'Common confusion: "tests are to catch people out"', text: 'Phishing tests and friendly test calls measure whether the process works, not who to punish. Tell staff that tests happen, keep individual results for coaching, and publish only team trends. A test program people resent stops producing honest results.' } }
  ],
  practice: [
    { h: 'Which measure is it?' },
    { exercise: { type: 'classify', prompt: 'Sort each number.', categories: ['Behavior measure', 'Attendance measure', 'Not a training measure'], items: [
      { text: 'Share of test calls where the agent called back on the number on record', answer: 'Behavior measure', why: 'It shows whether staff actually do the verification step when it matters.' },
      { text: 'Seal log completion on high-value loads', answer: 'Behavior measure', why: 'Completed logs show drivers check seals in real work, not just in a course.' },
      { text: 'Phishing report rate', answer: 'Behavior measure', why: 'Reporting is the behavior that lets the team stop an attack early.' },
      { text: 'Course completions this quarter', answer: 'Attendance measure', why: 'It counts who finished the course, not who changed how they work.' },
      { text: 'Minutes spent in the online module', answer: 'Attendance measure', why: 'Time in a module says nothing about what people do afterwards.' },
      { text: 'Number of cameras at the terminal', answer: 'Not a training measure', why: 'It counts equipment; it tells you nothing about whether people were trained.' }
    ] } },
    { h: 'This month\'s reminder' },
    { exercise: { type: 'choose', prompt: 'Last month two drivers were approached at fuel stops by people asking what they were hauling. What makes the best monthly reminder?', options: [
      { text: 'A two-minute note on what happened (anonymized), why it matters, and the one thing to do: say nothing about the load and report it', correct: true, why: 'Short, real, local and with one clear action: the format that changes behavior.' },
      { text: 'A 40-page policy update for drivers to read', correct: false, why: 'Too long to read on the road; the one action gets lost.' },
      { text: 'A list of the drivers who talked about their loads', correct: false, why: 'Naming people punishes honesty and teaches others not to report approaches.' },
      { text: 'Wait for the yearly course in January', correct: false, why: 'Months later the lesson is stale, and thieves keep asking in the meantime.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A gate guard passed the yearly course but released a trailer on a phone call from someone claiming to be dispatch. What does that show?', o: ['Completion didn\'t change behavior at the gate', 'The yearly course needs a longer, harder final quiz', 'The guard should repeat the same course again', 'Gate staff don\'t need security training'], a: 0, e: 'Passing a course isn\'t the same as doing the check at the gate. Train the release step on the job and measure it with spot checks. A harder quiz or repeating the same course measures attendance again, and gate staff clearly need the training.' },
    { t: 'scenario', q: 'You plan four friendly test calls a month to see whether night agents verify callers. Which design is fair and useful?', o: ['Staff know tests run; results feed coaching', 'Tests are secret; failures are posted by name', 'Only new staff are tested, in their first week', 'Tests run once a year, during the yearly course'], a: 0, e: 'Telling staff that tests happen and using results for coaching keeps the program honest and improves the process. Posting names makes people hide mistakes, testing only new staff misses everyone else, and once a year is too rare to show a trend.' }
  ],
  takeaways: ['Start each role\'s plan from the behavior you want, then pick how to measure it.', 'Praise reporting, even after a click.'],
  tips: ['Use one real, anonymized local case in each monthly reminder.'],
  mistakes: ['Posting test results by name.']
});

/* from 03zzz9z6-audit-sec-expert.js */
restoreDepth('secexpert.m5.l1', {
  minutes: 23,
  body: [
    { h: 'Incident or crisis?' },
    `Most events are **incidents**: one stolen trailer, one breakdown, one skimmed fuel card, handled by normal procedures. An event becomes a **crisis** when normal procedures can't handle it: several departments must act at once, people are hurt or at risk, operations stop across sites, or the media and customers are involved. The plan names who declares a crisis (usually an executive) and the triggers, so nobody wastes the first hour debating it.`,
    { h: 'How long can each process stop?' },
    `For each critical process, write down how long it can stop before real harm, and the fallback. That number tells everyone how fast to switch.`,
    { table: { head: ['Process', 'Can stop for', 'Fallback', 'Owner'], rows: [
      ['Dispatch', '2 hours', 'Printed board from last night\'s export, phone list, second terminal', 'Operations'],
      ['Driver contact', '30 minutes', 'Printed driver phone list; ELD messaging if it still works', 'Operations'],
      ['Billing', '3 days', 'Paper log of deliveries; invoice when systems return', 'Finance'],
      ['Payroll', 'Until payday', 'Saved export of hours; the payroll provider runs it', 'Finance and HR']
    ] } },
    { h: 'Worked example: the first crisis call' },
    { dialog: [
      ['Crisis lead (02:40)', 'Fire has closed Riverside terminal. Everyone on site is out and accounted for. I\'m declaring a crisis. Roll call, first actions.'],
      ['Operations', 'Moving dispatch to Eastfield on the offline list. 38 trucks due at Riverside today; rerouting starts at 03:30.'],
      ['Safety / security', 'Fire department has the scene. I\'m securing the yard with the contract guard company and saving gate footage.'],
      ['Communications', 'Holding statement to staff and drivers by 05:00, customers by 07:00.'],
      ['HR', 'Calling the night shift to confirm they\'re home and OK.'],
      ['Legal / finance', 'Insurer notified; I\'ll log costs from now under one claim number.'],
      ['Crisis lead', 'Next call at 05:00.']
    ] },
    `Every role says its first action out loud, and the call ends with the next update time. Nobody waits for the full picture before starting.`,
    { callout: { kind: 'info', title: 'A holding statement', text: '"At about 02:00 today a fire closed our Riverside terminal. Everyone on site is safe. Freight is moving through our Eastfield terminal, and some deliveries may be up to a day late. We will update customers at 12:00." Facts, safety first, what it means for them, when they\'ll hear next. No guesses about the cause.' } },
    { callout: { kind: 'warning', title: 'Common confusion: "wait until we know what happened"', text: 'Waiting for full facts before speaking lets rumour fill the gap; staff and drivers hear it from the news. Say what you know, say what you don\'t know yet, and say when you\'ll update.' } }
  ],
  practice: [
    { h: 'Incident or crisis?' },
    { exercise: { type: 'classify', prompt: 'How should each event be handled?', categories: ['Normal procedure', 'Declare a crisis', 'Watch and prepare'], items: [
      { text: 'One trailer stolen and recovered by police the same night', answer: 'Normal procedure', why: 'One incident handled by the theft procedure; no other departments or sites are disrupted.' },
      { text: 'Ransomware stops dispatch, billing and payroll at every terminal', answer: 'Declare a crisis', why: 'Several critical processes stop at once across the company: beyond normal procedures.' },
      { text: 'A crash with a fatality, and media at the scene', answer: 'Declare a crisis', why: 'Loss of life, police, families and media all need coordinated, senior handling.' },
      { text: 'A fuel card skimmed at one station, $900 lost', answer: 'Normal procedure', why: 'Small and contained: cancel the card and follow the fraud steps.' },
      { text: 'A hurricane forecast to reach two terminals in 72 hours', answer: 'Watch and prepare', why: 'Nothing has happened yet; check fallbacks and contacts so the team can act fast if it hits.' },
      { text: 'A winter storm warning where 30 trucks run tomorrow', answer: 'Watch and prepare', why: 'Plan routes, parking and driver contact now, and escalate if conditions get worse.' }
    ] } },
    { h: 'The first hour' },
    { exercise: { type: 'order', prompt: 'Put the first hour of a crisis in order.', items: [
      'Make sure people are safe and emergency services are called',
      'Declare the crisis per the plan and open the crisis call',
      'Each role confirms its first actions',
      'Switch critical processes to their fallbacks',
      'Send a holding statement to staff and drivers, then customers',
      'Set the next update time'
    ] } },
    { h: 'Write the holding statement' },
    { exercise: { type: 'choose', prompt: 'It is 06:30 after the terminal fire. Which holding statement should go to customers?', options: [
      { text: '"A fire closed our Riverside terminal at about 02:00. Everyone is safe. Freight is moving through Eastfield; some deliveries may be up to a day late. Next update at 12:00."', correct: true, why: 'Facts, safety first, what it means for the customer and when they will hear next.' },
      { text: '"No comment until the investigation is complete."', correct: false, why: 'Silence for days lets rumour fill the gap, and customers can\'t plan their own deliveries.' },
      { text: '"We believe the fire was started by a former employee."', correct: false, why: 'A guess about cause and blame can be wrong, unfair and legally risky; leave causes to investigators.' },
      { text: '"Everything is fine and there will be no delays."', correct: false, why: 'A promise you can\'t keep; when loads arrive late, customers stop trusting your updates.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Which of these events is a crisis rather than a normal incident?', o: ['Ransomware stops dispatch at every terminal', 'One fuel card skimmed at a station overnight', 'A trailer stolen and recovered the same night', 'A tow vendor arriving two hours late'], a: 0, e: 'Ransomware that stops dispatch everywhere goes beyond normal procedures and needs the crisis team. A skimmed card, a theft with a quick recovery and a late tow are incidents with their own procedures.' },
    { t: 'scenario', q: 'The plan says dispatch can stop for at most 2 hours. The TMS has been down 90 minutes. What should already be happening?', o: ['The manual dispatch fallback should be running', 'IT should be reminded that the 2-hour limit is close', 'Drivers should be told to hold where they are', 'Customers should hear that loads are cancelled'], a: 0, e: 'With 30 minutes left, the fallback should already be running so freight keeps moving when the limit hits. Reminding IT doesn\'t move freight, holding drivers stops the business, and cancelling loads is premature.' }
  ],
  takeaways: ['Write how long each critical process can stop, and its fallback.', 'Speak early: what you know, what you don\'t, and when you\'ll update.'],
  tips: ['End every crisis call with the time of the next one.'],
  mistakes: ['Debating whether it is a crisis instead of using the written triggers.']
});

/* from 03zzz9z6-audit-sec-expert.js */
restoreDepth('secexpert.m5.l2', {
  minutes: 22,
  body: [
    { h: 'Why care matters' },
    `A rushed investigation can go wrong three ways: an innocent person is accused and the company faces a claim; the guilty person is tipped off and destroys evidence; or the evidence is handled so loosely that police and courts can't use it. Slow, quiet and documented usually wins.`,
    { h: 'Chain of custody, worked through' },
    `Chain of custody is the written history of a piece of evidence: who collected it, when, from where, and every hand it passed through. Digital files are easy to change, so record a **hash** at export too: a short code the export software or IT calculates from the file, like a fingerprint. If the file changes, the code changes.`,
    { table: { head: ['Item', 'Collected by', 'When and from where', 'Notes', 'Transfers'], rows: [
      ['Yard camera 3, 22:00–02:00, original export', 'R. Diaz, security', '14 Mar 08:15, yard recorder', 'Hash recorded at export; working copy made', 'Evidence locker; handed to police 15 Mar 10:00, signed'],
      ['GPS history, unit T-512', 'K. Osei, telematics admin', '14 Mar 08:40, telematics portal export', 'Original file kept unchanged', 'Legal, 14 Mar 11:00, signed']
    ] } },
    `Each line answers the defence's question in advance: "How do we know this file is the one that came off the recorder?"`,
    { h: 'Legal hold and privilege, in plain words' },
    `A **legal hold** is an instruction from legal that nothing related to the case may be deleted, including emails, footage and messages, even if a system would normally delete it. **Privilege** protects some communications with lawyers made to get legal advice. That is one reason legal often directs a sensitive investigation from the start.`,
    { h: 'Interviews, weak versus fair' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Supervisor', 'We know you took the parts. Admit it now and I promise we won\'t call the police.'], ['Employee', 'I didn\'t take anything.']] },
        { ul: ['An accusation before the facts, a threat and a promise the supervisor can\'t keep.', 'An admission obtained this way may be unreliable and can expose the company to a claim.'] }
      ] },
      { label: 'Fair', body: [
        { dialog: [['HR investigator', 'We\'re looking into missing parts from the parts room and speaking with everyone who has access. Can you walk us through your shift on the 14th?'], ['Employee', 'I started at six, did the brake job on T-208, signed out two pads…'], ['HR investigator (to the note taker)', 'Note the time and the parts signed out; we\'ll compare them with the parts log.']] },
        { ul: ['Open questions, two people present, everything documented.', 'Facts first; conclusions later.'] }
      ] }
    ] },
    { callout: { kind: 'warning', title: 'Common confusion: investigation, discipline and prosecution are one decision', text: 'They are three. The investigation finds facts. HR decides discipline. Legal and executives decide on a police referral. Mixing them, such as promising "no police" in an interview, damages all three.' } }
  ],
  practice: [
    { h: 'Handle the evidence' },
    { exercise: { type: 'classify', prompt: 'Sort each action.', categories: ['Preserves evidence', 'Damages evidence', 'Breaks confidentiality'], items: [
      { text: 'Export the original footage the same day and log who exported it', answer: 'Preserves evidence', why: 'The original is saved before overwriting, with a record of who handled it.' },
      { text: 'Record the file\'s hash and time in the evidence log', answer: 'Preserves evidence', why: 'The hash lets anyone check later that the file hasn\'t changed.' },
      { text: 'Trim the clip to the two minutes that matter and delete the rest', answer: 'Damages evidence', why: 'Editing the original removes context and lets the defence claim something was hidden.' },
      { text: 'Play the footage on the recorder until the original is overwritten', answer: 'Damages evidence', why: 'Watching without exporting lets the system delete the only original.' },
      { text: 'Tell the yard team who is suspected', answer: 'Breaks confidentiality', why: 'It can harm an innocent person and warn a guilty one.' },
      { text: 'Discuss the case in the drivers\' group chat', answer: 'Breaks confidentiality', why: 'Investigations are need-to-know; a chat spreads details nobody can pull back.' }
    ] } },
    { h: 'Open the interview' },
    { exercise: { type: 'choose', prompt: 'Which opening fits an investigation interview?', options: [
      { text: '"We\'re looking into missing parts and talking to everyone with access. Can you walk us through your shift?"', correct: true, why: 'Neutral, open and true: it gathers facts without accusing, threatening or promising.' },
      { text: '"We have you on camera, so you may as well admit it."', correct: false, why: 'An accusation, possibly untrue, before the facts are in; it can make any admission unreliable.' },
      { text: '"If you tell us everything, I promise you\'ll keep your job."', correct: false, why: 'A promise nobody in the room can keep, and it pressures the person.' },
      { text: '"Your coworkers already told us what happened, so just confirm it."', correct: false, why: 'Pressure and possibly a lie; it invites the person to agree with a story instead of giving facts.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'The yard camera recorder keeps footage for 14 days. A theft is found 10 days after it happened. What first?', o: ['Export the original now and log the export', 'Review the footage on the recorder this week', 'Ask IT to raise retention to 30 days', 'Film the recorder\'s screen with a phone'], a: 0, e: 'Four days remain before overwriting, so export the original now and start the custody record. Reviewing on the recorder risks losing it, changing retention doesn\'t bring back what is about to be deleted, and a phone recording is a weak copy with no custody.' },
    { t: 'scenario', q: 'Evidence points to a dispatcher in a fuel card fraud. Who decides whether to refer it to police?', o: ['Legal and executives, on the facts gathered', 'The security lead, as soon as suspicion arises', 'The dispatcher\'s supervisor, to act quickly', 'The coworkers who first noticed the fraud'], a: 0, e: 'Police referral is a legal and executive decision made on the facts. Security gathers and reports the facts, the supervisor isn\'t neutral, and coworkers who noticed it are witnesses, not decision makers.' }
  ],
  takeaways: ['Record a hash when you export digital evidence.', 'Investigation, discipline and police referral are separate decisions.'],
  tips: ['Keep an evidence log template ready, with columns for hash and transfers.'],
  mistakes: ['Promising "no police" or "you\'ll keep your job" in an interview.']
});

/* from 03zzz9z6-audit-sec-expert.js */
restoreDepth('secexpert.m5.l3', {
  minutes: 22,
  body: [
    { h: 'Why it costs so much to get wrong' },
    `Privacy mistakes are expensive and public. Illinois' Biometric Information Privacy Act (BIPA) lets people sue for $1,000 per negligent violation or $5,000 per intentional or reckless one (a 2024 amendment counts repeated scans of the same person by the same method as one violation). New York, Connecticut and Delaware require employers to give written notice before monitoring employees' phone, email or internet use. Laws differ by state, which is why monitoring decisions go through legal and HR before purchase.`,
    { h: 'A background check, step by step' },
    `Under the Fair Credit Reporting Act (FCRA), a check run by a screening company follows these steps. Driver hiring adds FMCSA's own checks, such as the motor vehicle record and previous employers' safety history (49 CFR Part 391), which HR and safety handle.`,
    { ol: [
      'Give the person a written disclosure, in a document of its own, that a report may be obtained.',
      'Get their written permission.',
      'If the report may lead to a "no": send a pre-adverse action notice with a copy of the report and the summary of their rights.',
      'Give them time to respond or correct errors.',
      'If the decision stands: send the adverse action notice.'
    ] },
    { h: 'Worked example: proposing driver-facing cameras' },
    { dialog: [
      ['Security lead', 'I want driver-facing cameras fleet-wide. Two drivers fell asleep at the wheel last quarter.'],
      ['Legal', 'What exactly is recorded, and when?'],
      ['Security lead', 'Short clips only when the system detects a hard brake, a collision or signs of drowsiness. No continuous recording, no audio.'],
      ['Legal', 'Who sees them, and for how long?'],
      ['Security lead', 'Safety managers for coaching; access logged. Kept 90 days unless tied to a crash or claim.'],
      ['HR', 'Then we write that down, give drivers written notice and talk it through at safety meetings before switch-on.']
    ] },
    `The questions follow the principles: purpose, notice, minimum, access, review. The answers become a one-page purpose statement drivers can read.`,
    { callout: { kind: 'warning', title: 'Common confusion: "it\'s our truck, so anything goes"', text: 'Owning the vehicle or the system doesn\'t remove legal limits on monitoring people, such as notice rules, biometric consent and no cameras in private areas. And a police request for driver data is not automatically a legal order: send it to legal, who checks what the request is and what may be shared.' } }
  ],
  practice: [
    { h: 'FCRA steps' },
    { exercise: { type: 'order', prompt: 'Put the background check steps in order.', items: [
      'Give a written disclosure in a document of its own',
      'Get the candidate\'s written permission',
      'Run the check through the screening company',
      'If it may lead to a no: send the pre-adverse action notice with the report and rights summary',
      'Allow time to respond, then send the adverse action notice if the decision stands'
    ] } },
    { h: 'The purpose statement' },
    { exercise: { type: 'multi', prompt: 'Which belong in a one-page purpose statement for driver-facing cameras? Select all that apply.', options: [
      { text: 'The purpose: crash review and safety coaching', correct: true, why: 'Purpose comes first; it limits what the footage may be used for.' },
      { text: 'What is recorded and when: event clips, no audio', correct: true, why: 'Drivers need to know what is collected; it also keeps collection to the minimum.' },
      { text: 'Who can view clips, and that access is logged', correct: true, why: 'Limiting and logging access protects drivers and the company.' },
      { text: 'How long clips are kept', correct: true, why: 'A retention period stops footage being kept forever "just in case".' },
      { text: 'A promise that footage will never be used in discipline', correct: false, why: 'You can\'t promise that; state the real uses honestly so drivers aren\'t misled.' },
      { text: 'A plan to watch random live feeds for productivity', correct: false, why: 'It is outside the safety purpose and far more intrusive; it would need its own legal review.' }
    ] } },
    { h: 'Which principle is broken?' },
    { exercise: { type: 'classify', prompt: 'Which privacy principle does each proposal break?', categories: ['Purpose', 'Notice', 'Minimum'], items: [
      { text: 'Using safety-camera clips to check how long drivers take for lunch', answer: 'Purpose', why: 'The cameras were justified for safety; using them for something else breaks the stated purpose.' },
      { text: 'Reading drivers\' messages to customers to find who complains about dispatch', answer: 'Purpose', why: 'Messages kept for operations are being used for a different, personal reason.' },
      { text: 'Fitting GPS to company cars without telling the staff who drive them', answer: 'Notice', why: 'People must be told what is collected and why; some states require written notice.' },
      { text: 'Turning on fingerprint scanning at the gate with no written explanation', answer: 'Notice', why: 'Nobody was told what is collected or why, and biometrics can also need written consent.' },
      { text: 'Keeping all driver location history forever, just in case', answer: 'Minimum', why: 'Data should be kept only as long as a clear use needs it.' },
      { text: 'Recording audio in cabs when only video is needed for crash review', answer: 'Minimum', why: 'It collects more than the purpose needs, and audio adds legal risk.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A background check may cost a candidate the job. Under the FCRA, what comes before the final "no"?', o: ['A pre-adverse action notice with the report', 'A call to the candidate\'s former employer', 'A second check from another screening firm', 'Nothing more, since consent was given at the start'], a: 0, e: 'Before a final adverse decision, the FCRA requires a pre-adverse action notice with a copy of the report and a summary of rights, so the person can respond. A call to an old employer or a second check doesn\'t meet that step, and consent at the start doesn\'t replace it.' },
    { t: 'scenario', q: 'Police email asking for one driver\'s GPS history for last month. What do you do?', o: ['Pass it to legal to review before sharing', 'Export it right away, since police asked for it', 'Refuse, because location data is private', 'Ask the driver whether they agree to share it'], a: 0, e: 'Legal checks what the request is (an informal ask, a subpoena or a warrant) and what may be shared. Sending it at once can breach privacy rules, refusing outright can ignore a valid order, and the driver\'s consent isn\'t the deciding factor.' }
  ],
  takeaways: ['FCRA: disclosure, permission, pre-adverse notice, time to respond, final notice.', 'Turn each monitoring tool into a one-page purpose statement.'],
  tips: ['Send any outside request for driver or employee data to legal first.'],
  mistakes: ['Treating company ownership of a truck or system as permission for any monitoring.']
});

/* from 03zzz9z6-audit-sec-expert.js */
restoreDepth('secexpert.m5.l4', {
  minutes: 22,
  body: [
    { h: 'Why the numbers matter' },
    `A request with no numbers asks leaders to trust a feeling. A request with inflated numbers works once and then costs you credibility. The goal is an honest estimate leaders can check: what the risk costs today, what the control changes, and what it costs.`,
    { h: 'From expected loss to net benefit' },
    { ol: [
      '**Expected annual loss now** = events per year × average loss per event.',
      '**Expected annual loss after** the control, using a realistic reduction.',
      '**Reduction** = now − after.',
      '**Annual cost** of the control: yearly fees, plus one-time costs spread over the years the equipment lasts.',
      '**Net yearly benefit** = reduction − annual cost. **ROI** = net ÷ annual cost.'
    ] },
    { h: 'Worked example: secure parking and locks' },
    `5 trailer thefts a year at an average of $90,000. Proposal: a secure-parking agreement at $48,000 a year, plus $12,000 of kingpin locks expected to last 3 years. Expected thefts after: 2 a year.`,
    { table: { head: ['Step', 'Calculation', 'Result'], rows: [
      ['Expected loss now', '5 × $90,000', '$450,000'],
      ['Expected loss after', '2 × $90,000', '$180,000'],
      ['Reduction', '$450,000 − $180,000', '$270,000'],
      ['Annual cost', '$48,000 + ($12,000 ÷ 3)', '$52,000'],
      ['Net yearly benefit', '$270,000 − $52,000', '$218,000'],
      ['ROI', '$218,000 ÷ $52,000', 'About 420%']
    ] } },
    `Show a range too: if thefts only fall to 3 a year, the reduction is $180,000 and the net is still $128,000. A case that holds up in the pessimistic version is a strong case.`,
    { h: 'The pitch, weak versus strong' },
    { tabs: [
      { label: 'Weak', body: [
        { dialog: [['Security lead', 'We need secure parking and locks. Theft is getting worse.'], ['CFO', 'How much worse, and what does it cost?'], ['Security lead', 'I\'d have to check.']] },
        { ul: ['No loss figure, no option comparison, no measure.', 'The CFO can\'t compare it with a truck or a driver bonus.'] }
      ] },
      { label: 'Strong', body: [
        { dialog: [['Security lead', 'Trailer theft costs us about $450,000 a year. Secure parking and locks cost $52,000 a year and should cut that to around $180,000. Even if they only half work, we\'re $128,000 ahead.'], ['CFO', 'And how will we know?'], ['Security lead', 'Thefts and losses per quarter, and red-zone stops from GPS. I\'ll report at six and twelve months.']] },
        { ul: ['Risk in business terms, the cost, a cautious range and a measure.', 'Leadership can say yes or no on the facts.'] }
      ] }
    ] },
    { callout: { kind: 'warning', title: 'Common confusion: adding up savings from two controls', text: 'Two controls that stop the same theft can\'t each claim the full saving. If a fence alone saves $240,000 and a guard alone saves $300,000 against a $360,000 yearly loss, together they can\'t save $540,000: the most you can ever save is the whole $360,000. Estimate the combination as one option.' } }
  ],
  practice: [
    { h: 'Work it out' },
    { exercise: { type: 'extract', sourceLabel: 'Tracker proposal', source: 'Trailer thefts: 6 a year, average loss $70,000. Proposal: covert trackers at $36,000 a year in fees, plus $15,000 to install, expected to last 3 years. Expected thefts after: 2 a year.', fields: [
      { label: 'Expected annual loss now ($)', accept: ['420000', '420,000', '$420,000'] },
      { label: 'Expected annual loss after ($)', accept: ['140000', '140,000', '$140,000'] },
      { label: 'Annual cost of the control ($)', accept: ['41000', '41,000', '$41,000'] },
      { label: 'Net yearly benefit ($)', accept: ['239000', '239,000', '$239,000'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Now: 6 × $70,000 = $420,000. After: 2 × $70,000 = $140,000. Reduction $280,000. Annual cost: $36,000 + $15,000 ÷ 3 = $41,000. Net: $280,000 − $41,000 = $239,000.' }] },
    { h: 'Don\'t double count' },
    { exercise: { type: 'choose', prompt: 'Yard thefts cost $400,000 a year. Fence and cameras alone would save $300,000; a guard alone would also save $300,000. What can both together realistically save?', options: [
      { text: 'Somewhere between $300,000 and $400,000, never above the total loss', correct: true, why: 'Together they may stop a little more, but you can\'t save more than the whole $400,000 you lose today.' },
      { text: '$600,000, adding the two savings', correct: false, why: 'Both controls stop many of the same thefts, so the savings overlap and can\'t simply be added.' },
      { text: '$150,000, the average of the two', correct: false, why: 'Averaging makes no sense: each control alone already saves $300,000.' },
      { text: '$700,000, both savings plus the current loss', correct: false, why: 'Adding the loss to the savings mixes two different things and gives a figure nobody could achieve.' }
    ] } },
    { h: 'What counts as a cost of theft?' },
    { exercise: { type: 'multi', prompt: 'You\'re estimating the yearly cost of trailer theft. What belongs in it? Select all that apply.', options: [
      { text: 'The increase in the insurance premium after the claims', correct: true, why: 'Claims raise future premiums, a real cost the thefts cause.' },
      { text: 'Customer penalties and the account you lost', correct: true, why: 'Lost business caused by the thefts is part of what they cost you.' },
      { text: 'Staff time spent on police, insurer and customer calls', correct: true, why: 'Hours on each case are paid time taken from other work.' },
      { text: 'The cost of the controls you already run and will keep anyway', correct: false, why: 'Those costs don\'t change with or without the thefts, so they don\'t belong in the loss.' },
      { text: 'Losses from another terminal\'s incidents', correct: false, why: 'Mixing in other sites inflates this case; estimate each site\'s risk on its own data.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A $40,000-a-year control cuts expected loss from $200,000 to $120,000. What is the net yearly benefit?', o: ['$40,000', '$80,000', '$160,000', '$120,000'], a: 0, e: 'The reduction is $200,000 − $120,000 = $80,000, and the net is $80,000 − $40,000 = $40,000. $80,000 forgets the control\'s cost, $160,000 is the expected loss after the control plus its cost, and $120,000 is the expected loss after.' },
    { t: 'scenario', q: 'A budget case shows fence savings of $240,000 and guard savings of $300,000 against a $360,000 yearly loss. The CFO adds them: $540,000. What is wrong?', o: ['Savings can\'t exceed the $360,000 total loss', 'The guard should be dropped, as it costs most', 'Savings should be shown monthly, not yearly', 'Fences don\'t reduce losses as much as guards'], a: 0, e: 'The two controls overlap: together they can save at most the whole $360,000, so estimate the pair as one option. Dropping the guard, monthly figures or comparing fences with guards don\'t fix the double counting.' }
  ],
  takeaways: ['Spread one-time costs over the equipment\'s life to get an annual cost.', 'Never add savings from controls that stop the same losses.'],
  tips: ['Show a cautious case as well as the expected one.'],
  mistakes: ['Claiming savings larger than the total loss.']
});

