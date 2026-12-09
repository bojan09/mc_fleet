/* ===========================================================================
   FINAL EXAM VARIANTS — Operations (Beginner, Advanced, Expert).
   Picked at random per attempt by the engine (see runExam). Every case has
   one fictional document step. Companies, people and numbers are invented;
   rates and terms are examples, real ones come from each contract.
   =========================================================================== */
EXAMS.operations.variants = [
  {
    caseTitle: 'The short count',
    intro: 'A dry van load of bottled water picks up Monday and delivers Wednesday. Follow it from the paperwork to the invoice. 75% is required to pass.',
    caseFile: [['Load', '#L-77310'], ['Equipment', '53 ft dry van'], ['Customer', 'Broker: Ridgeway Logistics (fictional)']],
    steps: [
      { label: 'BOL', title: 'Read the bill of lading',
        blocks: [{ doc: { kind: 'Straight bill of lading', vendor: 'Clearbrook Beverage Co.', vendorSub: 'Shipper · fictional', no: 'BOL 410-2218',
          meta: [['Ship from', 'Clearbrook Beverage, Ocala FL'], ['Ship to', 'Harbor Grocers DC, Savannah GA'], ['Carrier', 'Your fleet, T-512 / TR-6620'], ['Seal', 'CB 0081774']],
          table: { head: ['Description', 'Pieces', 'Weight'], rows: [
            { cells: ['Bottled water, 24-pack cases, on pallets', '24 pallets', '41,280 lb'] }
          ] },
          foot: [['Loaded by', 'Shipper load and count (SLC)'], ['Driver signature', 'Signed, seal applied by shipper']] } }],
        exercise: { type: 'extract', sourceLabel: 'BOL 410-2218', source: 'Shipper: Clearbrook Beverage, Ocala FL\nConsignee: Harbor Grocers DC, Savannah GA\nPieces: 24 pallets, 41,280 lb\nSeal: CB 0081774\nLoaded: shipper load and count',
          fields: [
            { label: 'Consignee (who receives)', accept: ['harbor', 'savannah'] },
            { label: 'Pallet count', accept: ['24'] },
            { label: 'Seal number', accept: ['0081774', 'cb0081774'] },
            { label: 'Weight (lb)', accept: ['41280'] }
          ] },
        reveal: [['Pieces', '24 pallets'], ['Seal', 'CB 0081774'], ['Loading', 'Shipper load and count']] },
      { label: 'Delivery', title: 'The count is short',
        blocks: [{ dialog: [['Driver', `Seal was intact when they cut it, number matched. Now the receiver counted 22 pallets, not 24. They want me to sign the delivery receipt clean so I can go.`]] }],
        exercise: { type: 'choose', prompt: 'What do you tell the driver?', options: [
          { text: 'Do not sign clean. Write the exception on the receipt: "22 of 24 pallets received, seal CB 0081774 intact on arrival, SLC", take photos, and get the receiver to sign it', correct: true, why: 'A clean signature says everything arrived. Noting the shortage and the intact seal protects the carrier: the shipper loaded and counted it, and the seal was never broken.' },
          { text: 'Sign clean; the receiver will sort it out with the shipper', correct: false, why: 'A clean receipt is proof of full delivery. The claim then lands on the carrier with no defense.' },
          { text: 'Refuse to unload until the shipper sends two more pallets', correct: false, why: 'Holding a delivery hostage helps nobody. Record the shortage and deliver what you have.' },
          { text: 'Write "22 pallets" but leave out the seal and SLC details', correct: false, why: 'The intact seal and shipper count are the facts that show the shortage likely happened at loading, not in transit.' }
        ] },
        reveal: [['Delivered', '22 of 24, exception noted'], ['Photos', '6 taken']] },
      { label: 'Tell', title: 'Report the shortage',
        exercise: { type: 'multi', prompt: 'Who do you notify and what do you send? Select all that apply.', options: [
          { text: 'The broker, right away, with the signed receipt and photos', correct: true, why: 'The broker is your customer on this load and must hear about the shortage from you first, with the proof.' },
          { text: 'Your claims or OS&D team with the BOL, seal number and receipt', correct: true, why: 'Over, short and damaged records start with these three documents.' },
          { text: 'The driver log of times on site, in case questions come up', correct: true, why: 'Arrival, seal cut and departure times help show the load was never left open.' },
          { text: 'A post on a load board about the shipper', correct: false, why: 'Public posts about a dispute are unprofessional and can create legal problems.' }
        ] },
        reveal: [['Broker', 'Notified 11:42 with POD + photos']] },
      { label: 'Invoice', title: 'Bill the load',
        blocks: [{ p: 'The rate confirmation pays $1,840 flat. The broker writes: "Receiver claims 2 pallets short, we will deduct $430 from your invoice."' }],
        exercise: { type: 'choose', prompt: 'How do you respond?', options: [
          { text: 'Invoice $1,840 with the POD showing the exception, and reply that the seal was intact and the load was SLC, asking the broker to take the shortage up with the shipper', correct: true, why: 'Your documents show the carrier was not responsible. A polite, fact-based reply keeps the relationship and the money.' },
          { text: 'Accept the $430 deduction to keep the broker happy', correct: false, why: 'Paying for a loss your documents show you did not cause trains the customer to deduct next time too.' },
          { text: 'Invoice $2,270 to cover your trouble', correct: false, why: 'You bill what the rate confirmation says, plus agreed extras. There is no extra here.' },
          { text: 'Hold the invoice until the claim is settled', correct: false, why: 'The delivery is done; bill it now. Delaying hurts your cash flow, not theirs.' }
        ] } },
      { label: 'Lesson', title: 'Learn from it',
        exercise: { type: 'choose', prompt: 'Which habit protects the fleet most on future SLC loads?', options: [
          { text: 'Drivers check the seal number against the BOL at pickup and delivery, and photograph the seal both times', correct: true, why: 'On a sealed, shipper-counted load, a matching intact seal is the carrier\'s strongest evidence. Photos make it hard to argue with.' },
          { text: 'Drivers count every case at pickup on every load', correct: false, why: 'Often impossible on sealed loads, and the shipper does not let drivers in the trailer. SLC exists for this reason.' },
          { text: 'Never accept SLC loads', correct: false, why: 'SLC is normal practice. The fix is documenting the seal, not refusing freight.' },
          { text: 'Ask the receiver to sign clean before counting', correct: false, why: 'That asks the receiver to sign something they have not checked.' }
        ] } }
    ]
  },
  {
    caseTitle: 'The long wait',
    intro: 'A load picks up at a busy food plant. The plant runs late and the driver waits. Work it from the rate confirmation to the invoice. 75% is required to pass.',
    caseFile: [['Load', '#L-77452'], ['Equipment', 'Reefer, 34°F'], ['Customer', 'Broker: Lakeline Freight (fictional)']],
    steps: [
      { label: 'Rate con', title: 'Read the rate confirmation',
        blocks: [{ doc: { kind: 'Rate confirmation', vendor: 'Lakeline Freight', vendorSub: 'Broker · fictional', no: 'RC 66-1904',
          meta: [['Pickup', 'Tuesday 08:00 appt, Garden Row Foods, Fresno CA'], ['Delivery', 'Wednesday 14:00, Sunvale Market DC, Phoenix AZ'], ['Equipment', 'Reefer, continuous 34°F']],
          table: { head: ['Charge', 'Amount'], rows: [
            { cells: ['Line haul (all-in)', '$2,300.00'] }
          ] },
          blocks: [{ t: 'Detention', text: '$50 per hour after 2 free hours, from appointment time or arrival (whichever is later). Carrier must notify broker before free time ends. In and out times must be on the signed BOL.' },
            { t: 'Lumper', text: 'Reimbursed with receipt only.' }] } }],
        exercise: { type: 'extract', sourceLabel: 'RC 66-1904', source: 'Line haul: $2,300 all-in\nDetention: $50/hour after 2 free hours; notify broker before free time ends; in/out times on signed BOL\nReefer: continuous 34°F\nLumper: receipt required',
          fields: [
            { label: 'Line haul ($)', accept: ['2300'] },
            { label: 'Detention rate per hour ($)', accept: ['50'] },
            { label: 'Free hours', accept: ['2'] },
            { label: 'Reefer setting (°F)', accept: ['34'] }
          ] },
        reveal: [['Rate', '$2,300 all-in'], ['Detention', '$50/h after 2 h']] },
      { label: 'Notice', title: 'Protect the detention claim',
        blocks: [{ p: 'The driver checked in at 07:45 for the 08:00 appointment. At 09:40 the plant says "maybe two more hours".' }],
        exercise: { type: 'choose', prompt: 'What do you do now?', options: [
          { text: 'Email the broker now, before 10:00, with the check-in time and the plant\'s estimate, and remind the driver to get in and out times on the BOL', correct: true, why: 'The rate confirmation requires notice before free time ends and times on the BOL. Miss either one and the detention can be refused.' },
          { text: 'Wait until the truck is loaded, then send one email with the total time', correct: false, why: 'Notice after free time has ended breaks the rate confirmation rule. The claim can be denied.' },
          { text: 'Tell the driver to leave empty if not loaded by 10:00', correct: false, why: 'Leaving without the broker agreeing can cost you the load and a cancellation fight.' },
          { text: 'Call the plant manager and complain', correct: false, why: 'Your contract is with the broker. They manage the shipper.' }
        ] },
        reveal: [['Broker notice', 'Sent 09:44']] },
      { label: 'Hours', title: 'Count the detention',
        blocks: [{ p: 'Loading finishes and the driver leaves at 12:30. The BOL shows in 07:45, out 12:30.' }],
        exercise: { type: 'choose', prompt: 'How much detention do you bill?', options: [
          { text: '$125: the clock starts at the 08:00 appointment, free time ends 10:00, and 2.5 hours at $50 follow', correct: true, why: 'The rate confirmation starts the clock at the later of arrival or appointment, so 08:00. Two free hours to 10:00, then 10:00 to 12:30 is 2.5 hours.' },
          { text: '$137.50: from 07:45 arrival, minus 2 hours', correct: false, why: 'Arriving early does not start the clock. The later of the two times counts, which is the 08:00 appointment.' },
          { text: '$225: all 4.5 hours on site', correct: false, why: 'The first two hours are free under the rate confirmation.' },
          { text: '$0: detention only applies at delivery', correct: false, why: 'This rate confirmation pays detention at any stop with the right notice and times.' }
        ] },
        reveal: [['Detention', '2.5 h = $125']] },
      { label: 'Clock', title: 'Mind the driver\'s day',
        blocks: [{ p: 'The driver came on duty at 06:30. Phoenix is about 9 hours of driving away.' }],
        exercise: { type: 'choose', prompt: 'What does the long wait mean for the trip?', options: [
          { text: 'The 14-hour window ends at 20:30, so the driver cannot finish 9 hours of driving today; plan a 10-hour break on the way and check the 14:00 Wednesday delivery still works', correct: true, why: 'Waiting at the shipper is on-duty time and the 14-hour window keeps running. 12:30 plus 9 hours of driving plus a 30-minute break goes past 20:30.' },
          { text: 'Waiting time does not count, so the driver still has the full day', correct: false, why: 'Time waiting at a shipper is on duty. The 14-hour window never stops for it.' },
          { text: 'The driver can log the wait as off duty to save hours', correct: false, why: 'Logging on-duty time as off duty is falsifying a record of duty status.' },
          { text: 'Drive straight through; the delivery is tomorrow', correct: false, why: 'The hours limits apply whatever the delivery time is.' }
        ] },
        reveal: [['Plan', '10-h break near Blythe, deliver Wed on time']] },
      { label: 'Invoice', title: 'Build the invoice package',
        exercise: { type: 'multi', prompt: 'What goes with the invoice? Select all that apply.', options: [
          { text: 'The signed BOL or POD showing in and out times', correct: true, why: 'The rate confirmation makes these times the proof for detention.' },
          { text: 'Your 09:44 email notifying the broker', correct: true, why: 'Shows the notice was sent before free time ended.' },
          { text: 'An invoice for $2,300 line haul plus $125 detention, with the load number', correct: true, why: 'Matches the rate confirmation and makes it easy for the broker to approve.' },
          { text: 'A charge for the driver\'s 10-hour break', correct: false, why: 'Rest breaks are part of running the load, not a billable extra.' },
          { text: 'A lumper charge with no receipt', correct: false, why: 'The rate confirmation pays lumper only with a receipt, and there was no lumper here.' }
        ] } }
    ]
  }
];

EXAMS.opsadvanced.variants = [
  {
    caseTitle: 'The warm reefer',
    intro: 'A reefer load of fresh produce is refused at delivery for temperature. Work the recovery as the operations lead. 75% is required to pass.',
    caseFile: [['Load', '#L-80115'], ['Commodity', 'Fresh berries, set point 34°F'], ['Unit', 'T-640 / RF-221']],
    steps: [
      { label: 'Download', title: 'Read the reefer temperature record',
        blocks: [{ doc: { kind: 'Reefer temperature download', vendor: 'RF-221 unit record', vendorSub: 'Printed summary · fictional', no: 'Trip 80115',
          meta: [['Set point', '34°F'], ['Mode', 'Continuous'], ['Pickup', 'Mon 16:00'], ['Delivery', 'Tue 09:30']],
          table: { head: ['Time', 'Return air', 'Event'], rows: [
            { cells: ['Mon 16:00', '34°F', 'Doors closed, unit on'] },
            { cells: ['Mon 22:10', '35°F', 'Fuel stop'] },
            { cells: ['Tue 01:40', '34°F', 'Mode changed to cycle-sentry'] },
            { cells: ['Tue 05:00', '41°F', 'Unit off between cycles'] },
            { cells: ['Tue 09:30', '43°F', 'Arrival, doors opened'] }
          ] } } }],
        exercise: { type: 'choose', prompt: 'What does the record show?', options: [
          { text: 'The unit was switched from continuous to cycle-sentry at 01:40, and the box warmed after that', correct: true, why: 'The rate confirmation and shipper asked for continuous. Cycle mode lets the box drift between cycles; the warming starts right after the change.' },
          { text: 'The produce was loaded warm at pickup', correct: false, why: 'Return air read 34°F at pickup and stayed there for nine hours.' },
          { text: 'The fuel stop caused the problem', correct: false, why: 'The box was 34-35°F after the fuel stop. The rise starts after 01:40.' },
          { text: 'The reefer unit failed mechanically', correct: false, why: 'The record shows a mode change, not a fault code or shutdown alarm.' }
        ] },
        reveal: [['Cause (likely)', 'Mode changed to cycle-sentry 01:40'], ['Arrival temp', '43°F']] },
      { label: 'First hour', title: 'Put the first actions in order',
        exercise: { type: 'order', prompt: 'Put these steps in order.', items: [
          'Tell the driver to set continuous 34°F now and not leave the receiver yet',
          'Call the broker or customer with the facts and the temperature record',
          'Ask the receiver to write the refusal reason and pulp temperatures on the delivery paper',
          'Agree on where the load goes: another receiver, a salvage buyer or back to the shipper',
          'Open the cargo claim file with all documents'
        ] },
        reveal: [['Refusal', 'In writing, pulp temps 42-44°F']] },
      { label: 'Options', title: 'Decide what happens to the produce',
        blocks: [{ p: 'The customer agrees the load is refused. A produce buyer 40 miles away will take it as "salvage" for $6,200. The full value was $19,500.' }],
        exercise: { type: 'choose', prompt: 'What do you recommend?', options: [
          { text: 'Take the salvage offer with the customer\'s written approval, so the claim drops from $19,500 to about $13,300 plus costs', correct: true, why: 'A carrier must reduce the loss when it reasonably can. Selling refused produce before it spoils cuts the claim, and written approval avoids a later dispute.' },
          { text: 'Haul it back to the shipper 600 miles away', correct: false, why: 'Berries keep losing value every hour. A day of driving likely leaves nothing to sell.' },
          { text: 'Dump it; it is the shipper\'s problem now', correct: false, why: 'The record points at the carrier\'s mode change. Dumping the load throws away $6,200 that would have reduced your own claim.' },
          { text: 'Store it in the trailer until the insurer decides', correct: false, why: 'Produce spoils in days. Waiting turns a partial loss into a total loss.' }
        ] },
        reveal: [['Salvage', '$6,200 agreed, approval in writing']] },
      { label: 'Claim', title: 'Build the claim file',
        exercise: { type: 'multi', prompt: 'Which documents go in the claim file? Select all that apply.', options: [
          { text: 'The full reefer temperature download', correct: true, why: 'The key evidence of what happened and when.' },
          { text: 'BOL with set point, and the rate confirmation instructions', correct: true, why: 'Shows what temperature and mode were required.' },
          { text: 'Refusal paperwork with pulp temperatures and the salvage receipt', correct: true, why: 'Proves the condition at delivery and how much the loss was reduced.' },
          { text: 'A statement that the driver is new and made a mistake', correct: false, why: 'Stick to facts in the claim file. Coaching the driver is a separate, internal matter.' }
        ] } },
      { label: 'Fix', title: 'Stop it happening again',
        exercise: { type: 'choose', prompt: 'What is the best fix?', options: [
          { text: 'Put the mode (continuous or cycle) on every reefer dispatch message, have drivers confirm it at pickup with a photo of the display, and set alerts if the mode changes mid-trip', correct: true, why: 'The failure was a mode change nobody caught. Clear instructions, confirmation and an alert close the gap.' },
          { text: 'Ban cycle-sentry mode on all loads', correct: false, why: 'Cycle mode saves fuel and is fine for many frozen loads. The problem was using it when continuous was required.' },
          { text: 'Fire the driver', correct: false, why: 'Without clear instructions the same mistake can happen with anyone. Fix the process first.' },
          { text: 'Stop hauling produce', correct: false, why: 'Gives up good freight instead of fixing a process gap.' }
        ] } }
    ]
  },
  {
    caseTitle: 'The heavy load',
    intro: 'A loaded truck crosses a certified scale before its first weigh station. The numbers are wrong. Work it as the operations lead. 75% is required to pass.',
    caseFile: [['Load', '#L-80340'], ['Commodity', 'Canned goods, 40 pallets'], ['Unit', 'T-655 / TR-7031, 5 axles']],
    steps: [
      { label: 'Ticket', title: 'Read the scale ticket',
        blocks: [{ doc: { kind: 'Certified scale ticket', vendor: 'Truck stop certified scale', vendorSub: 'Sample ticket · fictional', no: 'Ticket 0044817',
          table: { head: ['Axle group', 'Weight'], rows: [
            { cells: ['Steer axle', '11,900 lb'] },
            { cells: ['Drive tandem', '35,400 lb'] },
            { cells: ['Trailer tandem', '33,700 lb'] }
          ] },
          totals: [['Gross weight', '81,000 lb']] } }],
        exercise: { type: 'extract', sourceLabel: 'Ticket 0044817', source: 'Steer: 11,900 lb\nDrive tandem: 35,400 lb\nTrailer tandem: 33,700 lb\nGross: 81,000 lb\nFederal interstate limits: 80,000 gross, 34,000 per tandem, 20,000 single axle',
          fields: [
            { label: 'Gross over the limit by (lb)', accept: ['1000'] },
            { label: 'Drive tandem over by (lb)', accept: ['1400'] },
            { label: 'Is the trailer tandem legal? (yes/no)', accept: ['yes'] }
          ] },
        reveal: [['Over', 'Gross +1,000 lb, drives +1,400 lb']] },
      { label: 'Fix', title: 'Choose the fix',
        exercise: { type: 'choose', prompt: 'What makes this load legal?', options: [
          { text: 'Go back to the shipper and remove at least 1,000 lb, then reweigh and adjust the trailer tandems so no axle group is over 34,000', correct: true, why: 'Sliding tandems moves weight between axle groups but does not change the gross. Only removing weight fixes the 81,000 lb.' },
          { text: 'Slide the trailer tandems; that fixes both problems', correct: false, why: 'It can move weight off the drives, but the gross stays 81,000 lb, still over 80,000.' },
          { text: 'Run around the weigh stations on back roads', correct: false, why: 'Still overweight and illegal, harder on roads and bridges, and a bigger fine if caught.' },
          { text: 'Burn fuel to get under the limit', correct: false, why: 'Diesel weighs about 7 lb a gallon; burning 1,000 lb takes many hours of illegal driving.' }
        ] },
        reveal: [['Plan', 'Return to shipper, remove 2 pallets']] },
      { label: 'Talk', title: 'Make the calls',
        exercise: { type: 'multi', prompt: 'Who do you contact? Select all that apply.', options: [
          { text: 'The broker or customer, with the scale ticket, before the truck turns around', correct: true, why: 'They need to approve the rework and update the delivery. The ticket is the proof.' },
          { text: 'The shipper, to arrange the rework and a corrected BOL', correct: true, why: 'They must remove the weight and issue paperwork that matches what is on the truck.' },
          { text: 'The receiver, through the broker, with a new delivery time', correct: true, why: 'They plan dock labor around your appointment.' },
          { text: 'Nobody. The driver can sort it out at the shipper', correct: false, why: 'Rework affects the delivery and the bill. The office must manage it.' }
        ] },
        reveal: [['Rework', 'Approved 13:10, corrected BOL 38 pallets']] },
      { label: 'Charges', title: 'Bill the extra time and miles',
        blocks: [{ p: 'The return trip was 22 miles each way and the rework took 2 hours. The rate confirmation has no rework clause.' }],
        exercise: { type: 'choose', prompt: 'How do you handle the extra cost?', options: [
          { text: 'Ask the broker in writing to approve a charge for the miles and time before invoicing, attaching the scale ticket that shows the shipper overloaded the trailer', correct: true, why: 'Extras not on the rate confirmation need agreement. The ticket shows the shipper caused the cost.' },
          { text: 'Add $400 to the invoice and hope it is paid', correct: false, why: 'Unapproved charges get short-paid and slow the whole invoice.' },
          { text: 'Absorb it; asking for money looks bad', correct: false, why: 'Asking with evidence is normal business. Absorbing it hides a shipper problem that will repeat.' },
          { text: 'Charge the driver for not checking the weight', correct: false, why: 'The driver did check it, at the first certified scale. That is how the problem was caught.' }
        ] } },
      { label: 'Prevent', title: 'Prevent the next one',
        exercise: { type: 'choose', prompt: 'What change helps most?', options: [
          { text: 'Ask the shipper for the load weight before pickup and have drivers scale heavy loads near the shipper before the highway', correct: true, why: 'Knowing the weight early and scaling close to the shipper turns an expensive return trip into a quick fix at the dock.' },
          { text: 'Only take light loads from this shipper', correct: false, why: 'Losing freight over a fixable process issue.' },
          { text: 'Trust the BOL weight from now on', correct: false, why: 'The BOL said 40 pallets but the truck was still over. Only a scale tells the truth.' },
          { text: 'Buy lighter trucks', correct: false, why: 'Expensive and slow, and a heavy load can still go over gross.' }
        ] } }
    ]
  }
];

EXAMS.opsexpert.variants = [
  {
    caseTitle: 'The lane that loses money',
    intro: 'Quarterly review. One dedicated lane looks busy but finance says it barely pays. Work it with the numbers. 75% is required to pass.',
    caseFile: [['Lane', 'Dallas TX to Memphis TN'], ['Volume', '5 loads a week'], ['Review', 'Q3']],
    steps: [
      { label: 'Numbers', title: 'Read the lane report',
        blocks: [{ doc: { kind: 'Lane profit report', vendor: 'Fleet finance', vendorSub: 'Internal report · fictional numbers', no: 'Q3 · Lane 14',
          meta: [['Loaded miles', '450 per trip'], ['Empty return', '180 miles'], ['Trip time', '1.5 days']],
          table: { head: ['Item', 'Per trip'], rows: [
            { cells: ['Revenue (line haul + fuel surcharge)', '$1,150.00'] },
            { cells: ['Variable cost: $1.25 x 630 total miles', '$787.50'] },
            { cells: ['Fixed cost: $220 per day x 1.5 days', '$330.00'] }
          ] },
          totals: [['Total cost', '$1,117.50'], ['Margin per trip', '$32.50']] } }],
        exercise: { type: 'extract', sourceLabel: 'Lane 14 report', source: 'Revenue per trip: $1,150\nTotal miles: 630 (450 loaded + 180 empty)\nTotal cost: $1,117.50\nMargin: $32.50',
          fields: [
            { label: 'Empty miles share (%)', accept: ['28.6', '28.57', '29'] },
            { label: 'Revenue per total mile ($)', accept: ['1.83', '1.82', '1.825'] },
            { label: 'Margin as % of revenue', accept: ['2.8', '2.83', '3'] }
          ] },
        reveal: [['Deadhead', '28.6%'], ['Margin', '2.8%']] },
      { label: 'Why', title: 'Find the real problem',
        exercise: { type: 'choose', prompt: 'What hurts this lane most?', options: [
          { text: 'The 180 empty miles back: you pay for 630 miles but are paid for 450', correct: true, why: 'Nearly 29% of the miles earn nothing. Cut the empty miles and the margin changes far more than any small rate move.' },
          { text: 'The fuel surcharge is too low', correct: false, why: 'It may be worth checking, but the report shows the empty return as the biggest cost gap.' },
          { text: 'The drivers are too slow', correct: false, why: '1.5 days for 630 miles is normal. Nothing points at driver speed.' },
          { text: 'Fixed costs are too high', correct: false, why: '$220 a day is spread across all freight. Cutting it is not a lane decision.' }
        ] } },
      { label: 'Options', title: 'Compare the options',
        blocks: [{ p: 'Option A: a Memphis shipper offers a return load to Texarkana: 330 paid miles for $790, then 180 empty miles home to Dallas. Option B: ask the Dallas customer for 8% more. Option C: drop the lane.' }],
        exercise: { type: 'classify', prompt: 'Sort each option.', categories: ['Try first', 'Use as backup', 'Last resort'], items: [
          { text: 'A: add a paid return load from Memphis', answer: 'Try first', why: 'Turns empty miles into paid miles without asking the customer for more money.' },
          { text: 'B: ask the Dallas customer for a rate increase, with the lane data', answer: 'Use as backup', why: 'Reasonable with evidence, but risks the relationship. Better after fixing what you control.' },
          { text: 'C: drop the lane', answer: 'Last resort', why: 'Five loads a week cover fixed costs. Dropping it may make the fleet worse off unless the trucks have better work.' }
        ] } },
      { label: 'Check', title: 'Check the return-load math',
        blocks: [{ p: 'With the return load: revenue $1,150 + $790 = $1,940. Miles: 450 + 330 loaded + 180 empty = 960. Variable cost $1.25 x 960 = $1,200. Trip time 2.5 days, fixed $550.' }],
        exercise: { type: 'choose', prompt: 'What is the new margin per round trip?', options: [
          { text: '$190, about 9.8% of revenue', correct: true, why: '$1,940 minus $1,200 minus $550 is $190. Up from $32.50, even though the trip is a day longer.' },
          { text: '$740, because the return load is almost all profit', correct: false, why: 'That ignores the extra fixed cost of the longer trip and the extra miles.' },
          { text: '$32.50, nothing changes', correct: false, why: 'The return load adds $790 revenue for $412.50 more variable cost and $220 more fixed cost.' },
          { text: 'A loss of $100', correct: false, why: 'Check the sum: $1,940 - $1,200 - $550 = $190 profit.' }
        ] } },
      { label: 'Present', title: 'Present the decision',
        exercise: { type: 'choose', prompt: 'What do you send leadership?', options: [
          { text: 'One page: the lane makes 2.8% because 29% of miles are empty; a Memphis return load lifts the round trip to $190 (9.8%); start it next month and review in 60 days; rate talk with Dallas only if the return load falls through', correct: true, why: 'Problem, cause, numbers, a decision, a check date and a fallback. Leaders can approve it in one read.' },
          { text: 'The full spreadsheet with every load from the quarter', correct: false, why: 'Data without a recommendation pushes the work back to leadership.' },
          { text: '"Lane 14 is bad, we should drop it."', correct: false, why: 'Skips a cheaper fix and gives no numbers.' },
          { text: '"We should ask Dallas for 20% more."', correct: false, why: 'A big ask with no data risks losing five loads a week.' }
        ] } }
    ]
  },
  {
    caseTitle: 'The bid',
    intro: 'A shipper sends a request for proposal (RFP) for a new weekly lane. Price it, check the risks and answer. 75% is required to pass.',
    caseFile: [['Shipper', 'Northfield Paper (fictional)'], ['Lane', 'Atlanta GA to Charlotte NC'], ['Volume', '6 loads a week']],
    steps: [
      { label: 'RFP', title: 'Read the RFP terms',
        blocks: [{ doc: { kind: 'Request for proposal', vendor: 'Northfield Paper', vendorSub: 'Transportation RFP · fictional', no: 'RFP 2027-03',
          meta: [['Lane', 'Atlanta GA to Charlotte NC, 245 miles'], ['Volume', '6 loads per week, 52 weeks'], ['Equipment', '53 ft dry van, drop trailer at shipper']],
          blocks: [
            { t: 'Pricing', text: 'Line haul per load plus fuel surcharge on the shipper\'s table: base diesel $1.25/gal, 6.5 MPG.' },
            { t: 'Payment', text: 'Net 60 days from invoice.' },
            { t: 'Service', text: '98% on-time. Two late loads in a month may lead to removal from the lane.' },
            { t: 'Trailers', text: 'Carrier keeps 3 empty trailers at the shipper at all times.' }
          ] } }],
        exercise: { type: 'multi', prompt: 'Which terms change your cost or risk? Select all that apply.', options: [
          { text: 'Net 60 payment terms', correct: true, why: 'You pay drivers and fuel weekly but get paid two months later. That is working capital you must fund.' },
          { text: '3 empty trailers kept at the shipper', correct: true, why: 'Three trailers tied up full-time cost money and must be priced in.' },
          { text: 'The 98% on-time rule with removal after two late loads', correct: true, why: 'A strict service rule means you need spare capacity, which has a cost.' },
          { text: 'The lane length of 245 miles', correct: false, why: 'Distance sets the cost build, but it is not a hidden risk. You price it directly.' }
        ] } },
      { label: 'Fuel', title: 'Work out the fuel surcharge',
        blocks: [{ p: 'Diesel this week averages $3.85/gal. The shipper table uses (current price - base price) / MPG per mile.' }],
        exercise: { type: 'extract', sourceLabel: 'Fuel surcharge', source: 'Current diesel: $3.85\nBase: $1.25\nMPG: 6.5\nLoaded miles: 245',
          fields: [
            { label: 'Surcharge per mile ($)', accept: ['0.40', '0.4', '.40'] },
            { label: 'Surcharge per load ($)', accept: ['98', '98.00'] }
          ] },
        reveal: [['FSC', '$0.40/mi, $98/load']] },
      { label: 'Price', title: 'Set the line haul',
        blocks: [{ p: 'Your cost per load (without fuel above base): $640 including the empty return and trailer cost. Market line haul on this lane: $680-$760.' }],
        exercise: { type: 'choose', prompt: 'What line haul do you bid?', options: [
          { text: '$735: inside the market, about a 13% margin, enough to cover the net 60 and service risk', correct: true, why: 'Competitive, covers your full cost and leaves room for the slow payment and spare capacity the terms require.' },
          { text: '$650: just above cost, to be sure you win', correct: false, why: 'A 1.5% margin cannot carry net 60 payment and spare trucks. Winning a lane that loses money is losing.' },
          { text: '$900: they can negotiate down', correct: false, why: 'Far above market; the shipper will screen you out in the first round.' },
          { text: 'Bid only the fuel surcharge and no line haul', correct: false, why: 'The surcharge only covers fuel above the base price. It does not pay for the truck or driver.' }
        ] } },
      { label: 'Capacity', title: 'Check you can run it',
        exercise: { type: 'choose', prompt: 'Before you send the bid, what do you check?', options: [
          { text: 'That you have drivers who can make the 490-mile round trip daily within hours rules, plus a backup truck for the on-time rule', correct: true, why: 'A daily round trip is about 8 hours of driving plus loading. Without a backup, one breakdown is a late load.' },
          { text: 'Only that the price is right', correct: false, why: 'Winning a lane you cannot run on time gets you removed and hurts your reputation.' },
          { text: 'Nothing; you can hire after you win', correct: false, why: 'Hiring takes weeks. The first loads start soon after the award.' },
          { text: 'Whether competitors are bidding', correct: false, why: 'You will not know, and it does not change whether you can run it.' }
        ] } },
      { label: 'Answer', title: 'Send the bid',
        exercise: { type: 'choose', prompt: 'Which cover note do you send with the bid?', options: [
          { text: '"Line haul $735 plus your fuel table. We can supply 3 trailers and a backup truck for the 98% target. We ask for net 30 terms; at net 60 our line haul would be $750."', correct: true, why: 'Clear price, shows you read their terms, and puts a fair price on the payment term instead of hiding it.' },
          { text: '"Our best price is $735. Please choose us."', correct: false, why: 'Says nothing about service or terms, which the shipper weighs as much as price.' },
          { text: '"We will beat any other bid by 5%."', correct: false, why: 'A promise you cannot price. You have no idea what others bid.' },
          { text: 'No note, just the price', correct: false, why: 'Misses the chance to show service plans and to negotiate terms.' }
        ] } }
    ]
  }
];
