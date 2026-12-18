/* ===========================================================================
   FINAL EXAM VARIANTS — Maintenance Coordination (Beginner, Advanced, Expert).
   Each final now has extra cases; the engine picks one at random per attempt
   and never repeats the case started last time. Every case has one
   document step built on a fictional sample (work order, invoice, report).
   Fleets, vendors, people and numbers are invented for training.
   =========================================================================== */
EXAMS.beginner.variants = [
  {
    caseTitle: 'The trailer tire',
    intro: 'Thursday, 14:12. A driver calls from the shoulder of a highway. Work the call from first question to final note. Each step is scored; 75% is required to pass.',
    caseFile: [['Case', '#MC-31407'], ['Received', '14:12'], ['Channel', 'Driver phone call']],
    steps: [
      { label: 'Safety', title: 'Make the scene safe first',
        blocks: [{ dialog: [['Driver', `It's Luis in two-oh-eight. I heard a bang and the trailer started shaking. I'm on the shoulder of I-35 southbound, mile marker 212. Traffic is flying past.`]] }],
        exercise: { type: 'multi', prompt: 'What do you confirm or tell the driver before anything else? Select all that apply.', options: [
          { text: 'Is anyone hurt, and are you fully off the travel lane?', correct: true, why: 'People first. A truck partly in the lane is the biggest danger on a shoulder.' },
          { text: 'Hazard lights on and warning triangles out, if it is safe to walk back', correct: true, why: 'Federal rules require warning devices within 10 minutes of stopping on the shoulder; they protect the driver and other road users.' },
          { text: 'Stay off the traffic side of the truck while you look', correct: true, why: 'Drivers get hit while inspecting on the lane side. Looking from the shoulder side is safer.' },
          { text: 'Can you drive slowly to the next exit so the tow is easier?', correct: false, why: 'Running on a blown tire can damage the wheel end, start a fire or throw rubber at other vehicles. Stay put until it is checked.' },
          { text: 'What brand of tire was it?', correct: false, why: 'Useful later for the tire record, but it does nothing for safety right now.' }
        ] },
        reveal: [['Unit', 'T-208 + trailer TR-1142'], ['Location', 'I-35 SB, MM 212, shoulder'], ['Driver', 'Luis, not hurt']] },
      { label: 'Gather', title: 'Get the facts a tire vendor needs',
        blocks: [{ dialog: [['Driver', `Triangles are out. It's the trailer, right side, rear axle, outside tire. Shredded. The inside tire next to it looks okay but I can't tell. Tire size on the good one says 295/75R22.5. I'm loaded, 38,000 pounds of paper, due in Laredo at 09:00 tomorrow.`]] }],
        exercise: { type: 'extract', sourceLabel: 'From the call', source: 'Unit: T-208 pulling trailer TR-1142\nLocation: I-35 southbound, mile marker 212\nPosition: trailer, rear axle, right side, outside tire\nTire size: 295/75R22.5\nLoad: 38,000 lb paper, due Laredo 09:00 tomorrow',
          fields: [
            { label: 'Trailer number', accept: ['tr-1142', 'tr1142', '1142'] },
            { label: 'Tire position', accept: ['rear', 'right', 'outside', 'outer'] },
            { label: 'Tire size', accept: ['295/75r22.5', '295/75', '29575'] },
            { label: 'Mile marker', accept: ['212'] }
          ] },
        reveal: [['Position', 'Trailer rear axle, right outside'], ['Size', '295/75R22.5'], ['Load', 'Laredo, 09:00 tomorrow']] },
      { label: 'Vendor', title: 'Choose the fix',
        blocks: [{ p: 'Two road service vendors answer. **Vendor A**: 50 minutes away, has the right size new tire on the truck, will also check the inside tire and the wheel. **Vendor B**: 25 minutes away, only has a used tire in a different size.' }],
        exercise: { type: 'choose', prompt: 'Which vendor do you dispatch?', options: [
          { text: 'Vendor A: right size, new tire, and they will inspect the inside tire and wheel', correct: true, why: 'Dual tires should match in size so they share the load. The inside tire ran alone under load and needs checking too. 25 extra minutes is a small price.' },
          { text: 'Vendor B: faster is always better on a highway shoulder', correct: false, why: 'A mismatched size on a dual set overloads one tire and can cause a second failure. Speed does not help if the fix is wrong.' },
          { text: 'Neither: have the driver remove the shredded tire and continue on the inside tire', correct: false, why: 'Drivers should not do roadside tire work on a highway, and running one tire where two belong overloads it.' },
          { text: 'Neither: order a tow to the nearest shop', correct: false, why: 'A tire swap is a normal road service job. A tow costs far more and loses hours for no reason.' }
        ] },
        reveal: [['Vendor', 'Road service A'], ['ETA', '15:05']] },
      { label: 'Invoice', title: 'Check the road service invoice',
        blocks: [{ p: 'The repair is done at 15:50. Next morning this invoice arrives. Your approved quote was: new tire $520, service call $175, labor 1.0 h at $125.' },
          { doc: { kind: 'Road service invoice', vendor: 'Prairie Line Road Service', vendorSub: 'Mobile tire and truck repair · fictional', no: 'INV 55120',
            meta: [['Unit', 'TR-1142 (trailer)'], ['Location', 'I-35 SB MM 212'], ['Date', 'Thursday'], ['PO', 'MC-31407']],
            table: { head: ['Item', 'Qty', 'Price', 'Total'], rows: [
              { cells: ['295/75R22.5 tire, new', '1', '$520.00', '$520.00'] },
              { cells: ['Service call', '1', '$175.00', '$175.00'] },
              { cells: ['Labor', '2.5 h', '$125.00', '$312.50'] },
              { cells: ['295/75R22.5 tire, new (inside position)', '1', '$520.00', '$520.00'] },
              { cells: ['Road hazard fee', '1', '$60.00', '$60.00'] }
            ] },
            totals: [['Total due', '$1,587.50']],
            blocks: [{ t: 'Technician notes', text: 'Replaced right outer. Inside tire checked: pressure and tread OK, no damage. Lug nuts torqued.' }] } }],
        exercise: { type: 'multi', prompt: 'Which lines do you question before approving? Select all that apply.', options: [
          { text: 'The second tire for the inside position', correct: true, why: 'The technician wrote that the inside tire was OK. You cannot be billed for a tire the notes say was not replaced.' },
          { text: 'Labor 2.5 h instead of the quoted 1.0 h', correct: true, why: 'The quote was 1.0 h. Any extra time needs a reason; the notes show a single tire swap.' },
          { text: 'The road hazard fee that was not on the quote', correct: true, why: 'Charges that were not quoted or approved need a reason before you pay them.' },
          { text: 'The service call at $175', correct: false, why: 'It matches the quote exactly.' },
          { text: 'The first new tire at $520', correct: false, why: 'It matches the quote and the work that was done.' }
        ] },
        reveal: [['Invoice', 'On hold: 3 lines queried']] },
      { label: 'Note', title: 'Write the case note',
        exercise: { type: 'choose', prompt: 'Which case note do you save?', options: [
          { text: '"14:12 T-208/TR-1142 trailer RR outer tire blowout, I-35 SB MM 212. Driver safe, triangles out. 14:30 Prairie Line dispatched, ETA 15:05. 15:50 tire replaced, inside tire inspected OK. Load on time for Laredo. Invoice 55120 on hold: extra tire, labor and fee queried."', correct: true, why: 'Times, unit, position, location, safety, vendor, result, load impact and the open invoice question are all there. Anyone can pick this up tomorrow.' },
          { text: '"Tire blew on 208, fixed by road service. Invoice looks high."', correct: false, why: 'No times, no position, no location, and "looks high" does not say which lines are wrong.' },
          { text: '"Driver had tire problem. Vendor came. All good."', correct: false, why: 'Nobody could follow up from this. It has no facts.' },
          { text: '"Driver Luis should have checked the tires better at pre-trip."', correct: false, why: 'Blame is not a fact. Notes record what happened; root cause comes from inspection, not guesses.' }
        ] } }
    ]
  },
  {
    caseTitle: 'The red engine light',
    intro: 'Monday, 05:40. A driver calls with a warning light and a hot engine. Work the call from the first answer to the hand-off. Each step is scored; 75% is required to pass.',
    caseFile: [['Case', '#MC-31522'], ['Received', '05:40'], ['Channel', 'Driver phone call']],
    steps: [
      { label: 'Assess', title: 'Decide what the driver does right now',
        blocks: [{ dialog: [['Driver', `This is Priya in one-seventy-one. A red STOP ENGINE light just came on and the temperature gauge is way up. There's a little steam from the front. I'm still rolling at 50 on US-287.`]] }],
        exercise: { type: 'choose', prompt: 'What do you tell the driver first?', options: [
          { text: 'Pull over as soon as it is safe, stop, and shut the engine down', correct: true, why: 'A red stop lamp with high temperature means continuing can destroy the engine within minutes. Safe stop first, then gather facts.' },
          { text: 'Keep going to the next truck stop, about 20 miles, so you are somewhere safer', correct: false, why: 'Twenty more miles with an overheating engine can seize it. A wide shoulder or ramp is safe enough.' },
          { text: 'Open the radiator cap to see how much coolant is left', correct: false, why: 'A hot cooling system is under pressure. Opening the cap can spray boiling coolant and burn the driver.' },
          { text: 'Turn the heater on full and keep driving slowly', correct: false, why: 'An old trick that buys seconds at best. It does not make it safe to keep running a red-lamp engine.' }
        ] },
        reveal: [['Unit', 'T-171'], ['Lamp', 'Red STOP ENGINE, high temp'], ['Status', 'Pulling over']] },
      { label: 'Ask', title: 'Ask questions that help the technician',
        blocks: [{ dialog: [['Driver', `Okay, I'm stopped on a wide shoulder near mile 96, engine off.`]] }],
        exercise: { type: 'multi', prompt: 'Which questions help the technician most? Select all that apply.', options: [
          { text: 'Can you see coolant on the ground or dripping from the front, and what color is it?', correct: true, why: 'A visible leak and its location point the tech to a hose, radiator or pump, and tells them what parts to bring.' },
          { text: 'When you walk around, is the fan belt still there?', correct: true, why: 'A broken belt stops the water pump or fan on many engines. It is quick to check from outside and changes the parts list.' },
          { text: 'What did the gauge read, and how long since the light came on?', correct: true, why: 'How hot and for how long helps the tech judge possible engine damage.' },
          { text: 'Is the engine still making noise even though it is off?', correct: false, why: 'Nothing useful to learn here; the engine is off.' },
          { text: 'Can you top it up with water from your bottle and try again?', correct: false, why: 'Adding cold liquid to a very hot engine can crack parts, and restarting before diagnosis risks more damage.' }
        ] },
        reveal: [['Leak', 'Green coolant, under front'], ['Belt', 'Present'], ['Location', 'US-287 MM 96, shoulder']] },
      { label: 'Steps', title: 'Put your next actions in order',
        exercise: { type: 'order', prompt: 'Put these actions in the order you take them.', items: [
          'Confirm the driver is safe, stopped and the engine is off',
          'Open the case with unit, location and symptoms',
          'Call a mobile mechanic or tow, sharing the leak details',
          'Tell dispatch the truck is down and give the ETA',
          'Update the case with the repair result and costs'
        ] },
        reveal: [['Vendor', 'Mobile mechanic, ETA 06:45'], ['Dispatch', 'Informed 05:58']] },
      { label: 'Work order', title: 'Read the work order',
        blocks: [{ p: 'The mechanic sends this work order. Fill in the case record from it.' },
          { doc: { kind: 'Work order', vendor: 'High Plains Mobile Diesel', vendorSub: 'Roadside repair · fictional', no: 'WO 7719',
            meta: [['Unit', 'T-171'], ['Odometer', '412,630'], ['Location', 'US-287 MM 96'], ['Date', 'Monday']],
            blocks: [
              { t: 'Complaint', text: 'Red stop engine lamp, high coolant temperature, steam from front.' },
              { t: 'Cause', text: 'Lower radiator hose split at clamp. Coolant loss.' },
              { t: 'Correction', text: 'Replaced lower radiator hose and clamp. Refilled with 9 gal coolant. Pressure tested OK. Ran 20 min, temp normal, no leaks.' }
            ],
            totals: [['Parts', '$146.00'], ['Labor 2.0 h', '$270.00'], ['Total', '$416.00']] } }],
        exercise: { type: 'extract', sourceLabel: 'Work order WO 7719', source: 'Complaint: red stop engine lamp, high coolant temp, steam\nCause: lower radiator hose split at clamp\nCorrection: replaced hose and clamp, 9 gal coolant, pressure tested, 20 min run OK\nTotal: $416.00',
          fields: [
            { label: 'Cause (what failed)', accept: ['hose', 'radiator hose'] },
            { label: 'Coolant added (gallons)', accept: ['9'] },
            { label: 'Total cost ($)', accept: ['416', '416.00'] },
            { label: 'Odometer', accept: ['412630'] }
          ] },
        reveal: [['Repair', 'Lower radiator hose replaced'], ['Cost', '$416.00']] },
      { label: 'Hand-off', title: 'Decide what happens next',
        blocks: [{ p: 'The truck runs normally after the repair. The day shift lead asks what else needs to happen.' }],
        exercise: { type: 'choose', prompt: 'What is the right follow-up?', options: [
          { text: 'Flag T-171 for the shop to check the other hoses and the coolant level at its next stop, and note that the engine ran hot in case codes show up later', correct: true, why: 'Old hoses often fail in groups, and an overheat can cause problems that show up days later. A short follow-up catches both early.' },
          { text: 'Close the case. The hose is fixed, so nothing else can be wrong', correct: false, why: 'One failed hose on an older truck is a warning about the others, and an overheat can leave hidden damage.' },
          { text: 'Pull the truck from service for an engine rebuild to be safe', correct: false, why: 'Nothing points to engine damage: it ran 20 minutes at normal temperature. A rebuild would be a huge cost with no evidence.' },
          { text: 'Ask the driver to inspect every hose in detail each morning from now on', correct: false, why: 'Drivers do a pre-trip check, but a proper hose inspection belongs to the shop.' }
        ] } }
    ]
  }
];

EXAMS.advanced.variants = [
  {
    caseTitle: 'The roadside inspection',
    intro: 'Wednesday, 10:05. A state inspector has put one of your trucks out of service at a weigh station, and the day is filling up. Work it as the maintenance coordinator. 75% is required to pass.',
    caseFile: [['Case', '#MC-40211'], ['Unit', 'T-305 + TR-2260'], ['Site', 'Weigh station, I-10 WB']],
    steps: [
      { label: 'Report', title: 'Read the inspection report',
        blocks: [{ p: 'The driver photographs the inspection report and sends it in.' },
          { doc: { kind: 'Driver/vehicle examination report', vendor: 'State roadside inspection (sample)', vendorSub: 'Level 1 inspection · fictional layout', no: 'Report TX-SAMPLE-0418',
            meta: [['Carrier', 'Your fleet'], ['Power unit', 'T-305'], ['Trailer', 'TR-2260'], ['Time', '09:48']],
            table: { head: ['Violation', 'Unit', 'OOS'], rows: [
              { cells: ['Brake out of adjustment, axle 3 right', 'Tractor', 'No'] },
              { cells: ['Brake out of adjustment, axles 4 and 5, both sides', 'Trailer', 'Yes'] },
              { cells: ['Tire tread depth below 2/32 inch, steer, left', 'Tractor', 'Yes'] },
              { cells: ['Inoperative clearance lamp, trailer rear', 'Trailer', 'No'] }
            ] },
            blocks: [{ t: 'Inspector note', text: 'Vehicle may not move until out-of-service defects are repaired on site or the vehicle is towed.' }] } }],
        exercise: { type: 'classify', prompt: 'Sort each defect.', categories: ['Must be fixed before the truck moves', 'Fix soon, does not stop the truck'], items: [
          { text: 'Trailer brakes out of adjustment, axles 4 and 5', answer: 'Must be fixed before the truck moves', why: 'Marked out of service. The truck cannot move until it is repaired.' },
          { text: 'Steer tire, tread under 2/32 inch', answer: 'Must be fixed before the truck moves', why: 'Under 2/32 on a steer tire is out of service at roadside (under 4/32 is already a violation). Steer tire failures cause loss of control.' },
          { text: 'Tractor brake, axle 3 right', answer: 'Fix soon, does not stop the truck', why: 'Recorded but not out of service. Fix it with the others while the tech is there.' },
          { text: 'Trailer clearance lamp', answer: 'Fix soon, does not stop the truck', why: 'A violation that still counts on the record, but not out of service. Cheap to fix on site.' }
        ] },
        reveal: [['OOS items', 'Trailer brakes ax 4-5, LF steer tire'], ['Status', 'Out of service']] },
      { label: 'Plan', title: 'Plan the repair',
        blocks: [{ p: 'A mobile vendor can come to the weigh station in 60 minutes with a steer tire and can adjust brakes. The trailer has manual slack adjusters on axles 4 and 5.' }],
        exercise: { type: 'choose', prompt: 'What do you ask the vendor to do?', options: [
          { text: 'Fix all four items on site, and check why the trailer brakes went out of adjustment instead of only adjusting them', correct: true, why: 'Fixing every item clears the record of open defects. Brakes that drift out of adjustment can mean worn parts, so checking the cause prevents a repeat.' },
          { text: 'Fix only the two out-of-service items so the truck can move; leave the rest for the next PM', correct: false, why: 'Legal to move, but you leave known defects on a truck the tech is already standing next to. The next inspection can catch them again.' },
          { text: 'Tow the whole unit 140 miles to your terminal shop', correct: false, why: 'Every item can be fixed on site. A long tow costs more and loses the day.' },
          { text: 'Ask the driver to adjust the brakes so the vendor only brings a tire', correct: false, why: 'Brake adjustment must be done by someone qualified, and it does not explain why they drifted.' }
        ] },
        reveal: [['Vendor', 'Mobile, ETA 11:10'], ['Scope', 'All 4 items + brake check']] },
      { label: 'People', title: 'Tell the right people',
        exercise: { type: 'multi', prompt: 'Who needs to hear from you now? Select all that apply.', options: [
          { text: 'Dispatch: the truck is stopped, with the repair ETA, so the load can be re-planned if needed', correct: true, why: 'Dispatch owns the customer promise and may need to adjust the delivery or find another truck.' },
          { text: 'The safety department: a roadside inspection with out-of-service items affects the carrier safety record', correct: true, why: 'Inspection results feed the carrier safety scores. Safety needs the report and the repair proof.' },
          { text: 'The PM planner: the steer tire and brakes should have been caught at the last PM', correct: true, why: 'Two out-of-service items on one truck point at a PM gap that needs a look, not blame.' },
          { text: 'The customer directly, before dispatch knows', correct: false, why: 'Dispatch speaks to the customer. Going around them causes mixed messages.' }
        ] },
        reveal: [['Dispatch', 'Informed 10:20'], ['Safety', 'Report sent 10:22']] },
      { label: 'Repair proof', title: 'Close the loop with proof',
        blocks: [{ p: 'Repairs are finished at 13:05. The truck is back on the road.' }],
        exercise: { type: 'choose', prompt: 'What do you file?', options: [
          { text: 'The inspection report signed off with the repairs made, plus the vendor work order, sent to safety to return to the state within its deadline', correct: true, why: 'An inspection report has to be signed by the carrier to certify the violations were fixed and returned on time. The work order is the proof.' },
          { text: 'Just the vendor invoice for accounting', correct: false, why: 'Accounting needs it, but the inspection report itself also has to be certified and returned.' },
          { text: 'Nothing. The inspector saw the truck leave, so the state knows it was fixed', correct: false, why: 'The inspector does not track your repairs. The carrier must certify them on the report.' },
          { text: 'A note in the driver file saying the driver failed the inspection', correct: false, why: 'Equipment defects are a maintenance and PM issue; this is not about the driver.' }
        ] },
        reveal: [['Repair', 'Complete 13:05'], ['Report', 'Signed, sent to safety']] },
      { label: 'Prevent', title: 'Stop it happening again',
        blocks: [{ p: 'The vendor found the trailer slack adjusters were worn and could not hold adjustment. The last trailer PM was 70 days ago; your interval is 90 days.' }],
        exercise: { type: 'choose', prompt: 'What is the best next step?', options: [
          { text: 'Replace the worn manual slack adjusters with automatic ones on TR-2260, and check the other trailers from the same batch at their next PM', correct: true, why: 'Automatic slack adjusters have been required on new trailers for years and keep brakes in adjustment between PMs. A batch check finds the same problem on sister units.' },
          { text: 'Shorten the PM interval for the whole fleet to 30 days', correct: false, why: 'Expensive and aimed at the wrong problem. One part type on one batch is the issue.' },
          { text: 'Write a warning to the vendor that did the last PM', correct: false, why: 'Without evidence they missed it, this is blame. Worn adjusters can pass a PM and fail weeks later.' },
          { text: 'Nothing more. The truck passed after the repair', correct: false, why: 'The root cause stays in place, and sister trailers likely have the same wear.' }
        ] } }
    ]
  },
  {
    caseTitle: 'The month-end estimate',
    intro: 'Friday, 09:00. The month is closing, budget is tight and three repairs need decisions. Work it as the maintenance coordinator. 75% is required to pass.',
    caseFile: [['Case', 'Weekly board'], ['Budget left', '$9,400'], ['Your approval limit', '$3,000 per job']],
    steps: [
      { label: 'Priority', title: 'Rank the open jobs',
        exercise: { type: 'order', prompt: 'Put these jobs in the order you work them, highest priority first.', items: [
          'T-412: driver reports a soft brake pedal, unit parked at the yard',
          'TR-3301 reefer: unit fails pre-trip, loaded with frozen food in 6 hours',
          'T-388: PM B overdue by 2,000 miles',
          'T-450: cracked mirror glass, driver can still see',
          'T-399: paint chips on the hood'
        ] },
        reveal: [['First', 'T-412 brakes'], ['Second', 'TR-3301 reefer']] },
      { label: 'Estimate', title: 'Review the dealer estimate',
        blocks: [{ p: 'The dealer sends an estimate for T-412.' },
          { doc: { kind: 'Repair estimate', vendor: 'Gulf Coast Truck Center', vendorSub: 'Dealer service · fictional', no: 'EST 20-9935',
            meta: [['Unit', 'T-412'], ['Odometer', '498,210'], ['Complaint', 'Soft brake pedal'], ['Warranty', 'Brake valve replaced here 40 days ago']],
            table: { head: ['Item', 'Hours', 'Parts', 'Total'], rows: [
              { cells: ['Diagnose soft pedal', '1.0', '$0', '$165'] },
              { cells: ['Replace foot brake valve', '2.5', '$610', '$1,022'] },
              { cells: ['Replace all brake chambers (recommended)', '4.0', '$1,140', '$1,800'] },
              { cells: ['Full detail and wash', '1.5', '$40', '$287'] }
            ] },
            totals: [['Estimate total', '$3,274']] } }],
        exercise: { type: 'multi', prompt: 'What do you do with this estimate? Select all that apply.', options: [
          { text: 'Ask if the brake valve is covered under the warranty from the repair 40 days ago', correct: true, why: 'The same part was replaced at this dealer 40 days ago. A repeat failure that soon is a warranty question before it is a cost.' },
          { text: 'Ask for evidence (test readings or photos) before approving the "recommended" brake chambers', correct: true, why: '"Recommended" without findings is a sales line. Ask what test showed the chambers are bad.' },
          { text: 'Decline the detail and wash', correct: true, why: 'Not a repair, not requested, and not needed for a safe truck.' },
          { text: 'Approve the full $3,274 now to get the truck back fast', correct: false, why: 'It is over your $3,000 limit and includes items with no evidence and a possible warranty claim.' }
        ] },
        reveal: [['T-412', 'Warranty claim opened, chambers need proof']] },
      { label: 'Approval', title: 'Ask for approval the right way',
        blocks: [{ p: 'The dealer confirms the valve failed again, but warranty only covers parts: $610 parts free, you pay labor. Test readings show two of the six chambers leak. New total: $1,615 for the valve labor plus two chambers. The reefer on TR-3301 needs a $3,400 compressor.' }],
        exercise: { type: 'choose', prompt: 'How do you handle the $3,400 reefer repair?', options: [
          { text: 'Send the fleet manager a short request: what failed, the load at risk in 6 hours, the cost, and the backup option (a spare reefer trailer from the yard)', correct: true, why: 'It is over your limit, so it needs approval. A short, fact-based request with a backup option gets a fast, informed answer.' },
          { text: 'Approve it yourself; it is urgent', correct: false, why: 'Urgency does not raise your limit. Going over it damages trust even when the call is right.' },
          { text: 'Split it into two invoices of $1,700 so each is under your limit', correct: false, why: 'Splitting a job to dodge an approval limit is a control breach and can get you fired.' },
          { text: 'Wait until Monday when the budget resets', correct: false, why: 'Frozen food loads in 6 hours. Waiting risks the load and the customer.' }
        ] },
        reveal: [['TR-3301', 'Approved by manager 09:40; spare reefer swapped in']] },
      { label: 'Backorder', title: 'Handle a parts backorder',
        blocks: [{ p: 'The reefer compressor is backordered 5 days. The spare reefer trailer covered today, but you have no other spare.' }],
        exercise: { type: 'choose', prompt: 'What do you do?', options: [
          { text: 'Ask the dealer for other sources (other branches, a remanufactured unit), get prices and times, and tell dispatch they are one reefer short until then', correct: true, why: 'There is usually more than one source. Checking them and warning dispatch lets operations plan around a known gap.' },
          { text: 'Wait the 5 days; there is nothing else to do', correct: false, why: 'Passive. Other branches or a remanufactured part often cut the wait.' },
          { text: 'Buy the first used compressor you find online', correct: false, why: 'Unknown condition and no warranty on a part that protects food safety.' },
          { text: 'Do not tell dispatch; they will find out when they need it', correct: false, why: 'Surprises break trust and can cost a load.' }
        ] } },
      { label: 'Month-end', title: 'Report the month',
        exercise: { type: 'choose', prompt: 'Which summary do you send to the fleet manager?', options: [
          { text: '"Spent $7,215 of $9,400. Two safety repairs (T-412 brakes, TR-3301 reefer). Saved $610 by warranty and about $600 by testing the chambers. Risk: reefer compressor backordered, one spare short until Wednesday."', correct: true, why: 'Spend, what it bought, savings with reasons, and the open risk. Short and useful for a decision.' },
          { text: '"Busy month. Lots of repairs. Under budget."', correct: false, why: 'No numbers, no risks, nothing to act on.' },
          { text: 'A forward of every invoice from the month', correct: false, why: 'Raw data is not a summary. The manager has to do your job to understand it.' },
          { text: '"The dealer tried to overcharge us again."', correct: false, why: 'An opinion, not a report. Give the facts and the savings.' }
        ] } }
    ]
  }
];

/* Expert simulation: two more operating days. Same metrics and pass rule as the
   main day (75% of points and safety at 70 or above). */
SIM.variants = [
  {
    intro: 'Winter storm day. You are the lead Maintenance Coordinator for a 40-unit fleet in the Upper Midwest. Snow, cold starts and a busy freight week will test your triage, approvals and communication.',
    stages: [
      { clock: '05:15', title: 'Cold morning',
        events: [
          ['critical', 'T-221 (loaded, 140 mi from customer): driver reports the trailer brakes are dragging and smoking after a long downhill. Parked at a rest area.'],
          ['warning', 'Six trucks at the north yard will not start: -18°F overnight.'],
          ['info', 'T-230: fuel gelling suspected, engine stalls at idle.']
        ],
        prompt: 'Where do you start?',
        options: [
          { text: 'T-221: tell the driver to stay off the trailer brakes, let them cool and keep away from the smoke; dispatch a mobile brake tech. In parallel, book a jump-start service for the north yard.', pts: 3, fx: { trust: 5 }, result: 'The driver confirms no fire; brakes cool. Tech ETA 50 min. The jump-start truck is at the north yard by 06:20.' },
          { text: 'The north yard first: six trucks is the bigger number.', pts: 1, fx: { safety: -15, downtime: 2 }, result: 'Twenty minutes pass before anyone calls T-221 back. The brakes cool on their own, but the driver was alone with a possible fire risk.' },
          { text: 'Tell T-221 to keep going slowly; the brakes will cool while driving.', pts: 0, fx: { safety: -40, trust: -20, cost: 3800, downtime: 8 }, result: 'Twelve miles later a trailer tire catches fire from the dragging brake. The driver gets off safely, but the tire, wheel and part of the load are lost.' }
        ] },
      { clock: '06:40', title: 'What the tech found',
        events: [
          ['info', 'Tech at T-221: a trailer brake chamber spring is stuck, holding one axle partly applied. Repair on site: $640, about 90 minutes.'],
          ['info', 'Customer delivery for T-221 is at 11:00, 140 miles away.']
        ],
        prompt: 'What do you approve?',
        options: [
          { text: 'Approve the on-site repair, ask the tech to check the other wheel ends for heat damage, and tell dispatch the new ETA so they can warn the customer.', pts: 3, fx: { cost: 640, downtime: 2, trust: 5 }, result: 'Fixed by 08:15. The check finds a hub seal that leaked from the heat and replaces it while there. Delivery is 40 minutes late but the customer was told early.' },
          { text: 'Approve the repair only; no need to check anything else.', pts: 2, fx: { cost: 640, downtime: 2, service: -5 }, result: 'Fixed by 08:10. Two days later the heat-damaged hub seal leaks and the trailer comes back in.' },
          { text: 'Have the tech cage the stuck brake so the truck can run, and fix it after delivery.', pts: 0, fx: { safety: -30, trust: -15, cost: 900 }, result: 'Running with a caged brake reduces stopping power on a snowy road. An inspection at the next scale puts the unit out of service.' }
        ] },
      { clock: '08:30', title: 'Fuel gelling',
        events: [
          ['warning', 'T-230 gelled at the yard. The fuel supplier says this week\'s delivery to your yard tank was summer blend by mistake.'],
          ['info', 'Eight more trucks fueled from the same tank last night.']
        ],
        prompt: 'What do you do?',
        options: [
          { text: 'Stop fueling from the yard tank, warn the eight drivers, add an approved anti-gel treatment to those trucks, and ask the supplier to pump out and replace the fuel and pay for the cost.', pts: 3, fx: { cost: 350, trust: 5, downtime: 3 }, result: 'Only T-230 gels. The supplier admits the error and credits the fuel and your costs.' },
          { text: 'Fix T-230 and carry on; the others seem fine.', pts: 1, fx: { cost: 2600, downtime: 14, service: -15 }, result: 'Three more trucks gel on the road before noon. Three tows and late loads.' },
          { text: 'Ground all trucks fueled from the tank until the weather warms up.', pts: 1, fx: { downtime: 40, service: -25, trust: -10 }, result: 'Safe, but nine trucks idle for days when a treatment and a fuel swap would have kept them moving.' }
        ] },
      { clock: '11:00', title: 'The pressure call',
        events: [
          ['warning', 'Operations manager: "We are short trucks. T-244 is due for its annual inspection today. Push it one week; nobody will check."'],
          ['info', 'T-244 last annual inspection: exactly 12 months ago today.']
        ],
        prompt: 'How do you answer?',
        options: [
          { text: 'Explain that running past the annual inspection date makes the truck illegal; offer to do the inspection tonight at the yard so T-244 is ready by morning.', pts: 3, fx: { trust: 5, downtime: 1 }, result: 'The manager agrees. Inspection done overnight; one light replaced. T-244 runs tomorrow fully legal.' },
          { text: 'Agree to push it a week; it is only one truck.', pts: 0, fx: { safety: -20, trust: -15, cost: 1500 }, result: 'T-244 gets a roadside inspection three days later. Expired periodic inspection: violation on your record and the truck sits until inspected.' },
          { text: 'Refuse and hang up.', pts: 1, fx: { trust: -10 }, result: 'Right rule, but no plan. The manager escalates and you spend an hour on the call you could have solved in two minutes.' }
        ] },
      { clock: '14:00', title: 'Warranty or not',
        events: [
          ['info', 'Dealer estimate for T-210: turbocharger $5,900. T-210 is at 248,000 miles; the extended engine warranty covers to 250,000 miles.']
        ],
        prompt: 'What do you do with the estimate?',
        options: [
          { text: 'Ask the dealer to file it under the extended warranty with the mileage proof today, and send the fleet manager a note in case any part is denied.', pts: 3, fx: { cost: 300, trust: 5 }, result: 'Warranty approved; you pay a $300 deductible instead of $5,900.' },
          { text: 'Approve the $5,900 repair to get the truck back fast.', pts: 0, fx: { cost: 5900, trust: -15 }, result: 'Over your limit, and the warranty would have covered it. Finance finds it at month end.' },
          { text: 'Wait a few days to think about it.', pts: 1, fx: { downtime: 48, service: -10 }, result: 'T-210 sits two extra days. The warranty still pays, but the lost truck days cost more than the delay saved.' }
        ] },
      { clock: '17:00', title: 'End-of-day report',
        events: [['info', 'Director: "Send me the storm-day picture before 18:00."']],
        prompt: 'What do you send?',
        options: [
          { text: 'A short summary: safety events and status, trucks down and back, the fuel supplier error and credit, the warranty save, costs, and one ask: winter fuel checks on every yard delivery.', pts: 3, fx: { trust: 10 }, result: 'The director approves the fuel-check rule the same night and forwards your summary to the other terminals.' },
          { text: 'A list of every call you made today.', pts: 1, fx: { trust: -5 }, result: 'The director asks for the short version.' },
          { text: 'Nothing; the director was in meetings all day.', pts: 0, fx: { trust: -20 }, result: 'The director learns about the fuel problem from the supplier. Not a good look.' }
        ] }
    ]
  },
  {
    intro: 'Audit week. You are the lead Maintenance Coordinator for a 40-unit fleet. A safety audit starts in two days, a key customer wants extra trucks, and the shop is short one technician.',
    stages: [
      { clock: '07:00', title: 'Files before the audit',
        events: [
          ['warning', 'Safety manager: "The auditor will pull maintenance files for 8 random units. Are we ready?"'],
          ['info', 'Your quick check: 3 units are missing last year\'s annual inspection report in the file. The inspections were done.']
        ],
        prompt: 'What do you do?',
        options: [
          { text: 'Get copies of the three reports from the shop that did them, file them, and check every other unit\'s file the same way today.', pts: 3, fx: { trust: 5 }, result: 'Two copies arrive by noon, one by 15:00. The full check finds one more gap, also fixed. Files complete.' },
          { text: 'Write new inspection reports for those three units with last year\'s dates.', pts: 0, fx: { safety: -30, trust: -30 }, result: 'Back-dated records are falsification. The auditor spots matching handwriting and fresh ink; the audit goes very badly.' },
          { text: 'Hope the auditor does not pick those three.', pts: 1, fx: { trust: -10 }, result: 'The auditor picks one of them. A missing record becomes a finding.' }
        ] },
      { clock: '09:30', title: 'One tech short',
        events: [
          ['info', 'One technician is out sick for the week. This week\'s shop plan: 6 PMs, 2 brake jobs, 1 reefer repair. Capacity now: about 70%.'],
          ['info', 'A trusted outside shop has space for 2 PMs this week.']
        ],
        prompt: 'How do you adjust the plan?',
        options: [
          { text: 'Keep brake jobs and the reefer in-house first, send 2 PMs to the outside shop, and move the PMs that have the most miles left before their due point to next week.', pts: 3, fx: { cost: 600, trust: 5 }, result: 'Nothing goes overdue, safety work is done in-house, and the outside shop work costs $600.' },
          { text: 'Ask the remaining techs to skip parts of each PM to fit them all in.', pts: 0, fx: { safety: -25, trust: -10 }, result: 'Shortened PMs miss a cracked brake drum that shows up at a roadside inspection the next week.' },
          { text: 'Push all PMs to next week.', pts: 1, fx: { safety: -5, downtime: 6 }, result: 'Two trucks go overdue on PM right before the audit.' }
        ] },
      { clock: '11:00', title: 'The customer wants more',
        events: [
          ['warning', 'Sales: "Our biggest customer needs 4 extra trucks Thursday. Can maintenance free them up?"'],
          ['info', 'Two trucks finish PM Wednesday. Two others are waiting on brake parts that arrive Thursday morning.']
        ],
        prompt: 'What do you promise?',
        options: [
          { text: 'Promise 2 trucks for sure, and 2 more by Thursday noon if the brake parts arrive on time; give sales the risk in plain words.', pts: 3, fx: { trust: 10, service: 5 }, result: 'Parts arrive at 08:00. All four trucks roll by 11:30. Sales planned for the risk and the customer is happy.' },
          { text: 'Promise all 4 for Thursday morning.', pts: 1, fx: { trust: -10, service: -10 }, result: 'The parts are late by two hours. Sales has to call the customer with bad news they did not expect.' },
          { text: 'Release the two brake trucks now without parts; they are probably fine for a day.', pts: 0, fx: { safety: -35, trust: -15 }, result: 'One of them has a brake defect found at a scale on Thursday. Out of service in front of the customer.' }
        ] },
      { clock: '13:30', title: 'An invoice with a problem',
        events: [
          ['info', 'Outside shop invoice for 2 PMs: labor 6 h each. Your PM standard is 3.5 h. Both trucks also show "replace air filter" though the filters were changed 5,000 miles ago.']
        ],
        prompt: 'What do you do?',
        options: [
          { text: 'Ask the shop to explain the extra hours and the filters, with photos or readings; pay the agreed PM time now and the rest only if they show a real reason.', pts: 3, fx: { cost: 700, trust: 5 }, result: 'The shop admits a new tech was slow and credits the extra hours. One filter was really clogged by dust; you pay for that one.' },
          { text: 'Pay it; they helped you out this week.', pts: 1, fx: { cost: 1450 }, result: 'You pay $750 more than you should, and the shop learns your invoices are not checked.' },
          { text: 'Refuse to pay anything and stop using the shop.', pts: 1, fx: { trust: -10, cost: 700 }, result: 'You lose a useful backup shop over a fixable dispute, and still owe the agreed PM price.' }
        ] },
      { clock: '15:00', title: 'Repeat failure',
        events: [
          ['warning', 'T-318 is back for the third time in 6 weeks with the same coolant leak at the water pump. Each time it was "fixed" by tightening clamps.']
        ],
        prompt: 'What do you do?',
        options: [
          { text: 'Pull the full repair history, have a senior tech find the root cause this time, and check if the earlier repairs are under parts or labor warranty.', pts: 3, fx: { cost: 520, downtime: 6, trust: 5 }, result: 'The water pump housing is cracked. Replaced under the shop\'s 90-day labor warranty; you pay parts only.' },
          { text: 'Tighten the clamps again; it worked twice.', pts: 0, fx: { cost: 1800, downtime: 16, service: -15 }, result: 'It did not work twice: it failed twice. T-318 overheats on the road a week later.' },
          { text: 'Replace the whole engine cooling system.', pts: 1, fx: { cost: 4200, downtime: 24 }, result: 'Fixed, but most of the new parts were not needed.' }
        ] },
      { clock: '17:30', title: 'Ready for the audit',
        events: [['info', 'Safety manager: "Send me your status for the audit by tomorrow morning."']],
        prompt: 'What do you send?',
        options: [
          { text: 'A one-page status: files checked for all units, the 4 gaps found and fixed (with where the copies came from), PM status, open defects and their repair dates.', pts: 3, fx: { trust: 10 }, result: 'The audit finds zero maintenance file problems. The safety manager asks you to keep the one-page check as a monthly routine.' },
          { text: '"Everything is ready."', pts: 1, fx: { trust: -5 }, result: 'The safety manager has to check every file again.' },
          { text: 'Nothing; the auditor will see the files anyway.', pts: 0, fx: { trust: -15 }, result: 'The safety manager goes into the audit blind.' }
        ] }
    ]
  }
];
