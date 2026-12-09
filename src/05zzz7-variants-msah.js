/* ===========================================================================
   FINAL EXAM VARIANTS — Maintenance & Safety After-Hours (Beginner, Advanced).
   Picked at random per attempt. Every case has one fictional document step.
   Fleets, vendors, people and numbers are invented for training.
   =========================================================================== */
EXAMS.msah.variants = [
  {
    caseTitle: 'The pre-trip defects',
    intro: 'Your second night alone. A driver starting an early run sends a pre-trip report with defects. Work it from the report to the morning hand-off. 75% is required to pass.',
    caseFile: [['Shift', '22:00-06:00'], ['Driver', 'Kai, T-1610'], ['Run', 'Leaves 04:30, grocery store deliveries']],
    steps: [
      { label: 'DVIR', title: 'Read the driver vehicle inspection report',
        blocks: [{ doc: { kind: 'Driver vehicle inspection report (DVIR)', vendor: 'Pre-trip, T-1610 + TR-1677', vendorSub: 'Electronic DVIR · fictional', no: '03:55',
          table: { head: ['Item', 'Driver note'], rows: [
            { cells: ['Lights', 'Left rear turn signal on trailer not working'] },
            { cells: ['Tires', 'Trailer axle 2 right inside tire flat'] },
            { cells: ['Cab', 'Passenger sun visor broken'] },
            { cells: ['Air system', 'Audible air leak at trailer glad hands when connected'] }
          ] },
          foot: [['Driver signature', 'Kai, 03:58'], ['Mechanic certification', 'Not yet']] } }],
        exercise: { type: 'classify', prompt: 'Sort each defect.', categories: ['Must be fixed before the truck leaves', 'Can wait for the day shop'], items: [
          { text: 'Trailer turn signal not working', answer: 'Must be fixed before the truck leaves', why: 'Required lights must work. Other drivers cannot see the turn.' },
          { text: 'Flat inside tire on the trailer', answer: 'Must be fixed before the truck leaves', why: 'A flat tire is an out-of-service condition and overloads the tire beside it.' },
          { text: 'Broken passenger sun visor', answer: 'Can wait for the day shop', why: 'Does not affect safe operation. Record it for normal repair.' },
          { text: 'Air leak at the glad hands', answer: 'Must be fixed before the truck leaves', why: 'Air leaks can reduce brake air. Often a cheap seal, but it must be fixed and checked.' }
        ] },
        reveal: [['Blockers', 'Turn signal, flat tire, air leak']] },
      { label: 'Plan', title: 'Get the truck out on time',
        blocks: [{ p: 'Night shop has one technician until 06:00. A spare trailer, TR-1690, is in the yard, but it is empty.' }],
        exercise: { type: 'choose', prompt: 'The run leaves at 04:30. What do you do?', options: [
          { text: 'Ask the night tech to fix the glad-hand seal and lamp first (quick jobs), and call road service for the tire; tell dispatch the departure may slip about 45 minutes', correct: true, why: 'Quick fixes first, the tire in parallel, and dispatch warned early so stores can be told. The loaded trailer stays with the order.' },
          { text: 'Let Kai go and fix it at the first store', correct: false, why: 'The truck has defects that must be repaired before it runs.' },
          { text: 'Move the load to the empty spare trailer at night', correct: false, why: 'Re-loading a full grocery trailer takes hours and dock staff you do not have at 04:00.' },
          { text: 'Cancel the run', correct: false, why: 'The fixes are small. Cancelling hurts stores for no reason.' }
        ] },
        reveal: [['Repairs', 'Seal + lamp done 04:25, tire done 05:05'], ['Departure', '05:15']] },
      { label: 'Sign', title: 'Close the DVIR properly',
        exercise: { type: 'multi', prompt: 'What must be on record before T-1610 leaves? Select all that apply.', options: [
          { text: 'The tech certifies each safety defect was repaired, with name and time', correct: true, why: 'A defect listed on a DVIR needs a certification that it was fixed (or that no repair was needed) before the vehicle runs again.' },
          { text: 'The driver reviews and signs the repair certification at the next pre-trip', correct: true, why: 'The driver confirms they saw the repairs were done.' },
          { text: 'The sun visor stays on the open list for the day shop', correct: true, why: 'It was reported, so it needs a record of when it is fixed.' },
          { text: 'Delete the defects that were fixed so the report looks clean', correct: false, why: 'The defects and their repairs are the record. Deleting them is falsifying it.' }
        ] } },
      { label: 'Call', title: 'Talk to the driver',
        blocks: [{ dialog: [['Kai', 'Am I in trouble for the late start? I have to be at the first store by 06:00.']] }],
        exercise: { type: 'choose', prompt: 'What do you say?', options: [
          { text: '"No. You did exactly the right thing reporting it. Dispatch is telling the stores. Drive safely and do not rush to make up time."', correct: true, why: 'Thanks the driver for reporting, removes pressure to speed and makes the next report more likely.' },
          { text: '"Try to make up the time on the highway."', correct: false, why: 'Encourages speeding.' },
          { text: '"Next time do the pre-trip earlier."', correct: false, why: 'The pre-trip was on time. Defects were found, which is the point.' },
          { text: '"That is between you and dispatch."', correct: false, why: 'You are the person handling it; support the driver.' }
        ] } },
      { label: 'Hand-off', title: 'Morning hand-off',
        exercise: { type: 'choose', prompt: 'Which note do you leave?', options: [
          { text: '"03:55 T-1610/TR-1677 DVIR: 3 safety defects (trailer LR turn signal, axle 2 R inside flat, glad-hand air leak), 1 non-safety (passenger visor). Night tech fixed seal + lamp 04:25; road service tire 05:05, invoice to follow. DVIR certified. Left 05:15, stores told by dispatch. Open: visor; check why the tire went flat."', correct: true, why: 'All defects, fixes, times, costs coming, and what is still open. The day shop can pick it up in seconds.' },
          { text: '"Kai\'s truck had some problems. Fixed."', correct: false, why: 'No detail for the shop or the record.' },
          { text: '"Truck late again."', correct: false, why: 'No facts; sounds like blame.' },
          { text: '"See DVIR."', correct: false, why: 'The DVIR does not show the vendor, times, departure or open items.' }
        ] } }
    ]
  },
  {
    caseTitle: 'The tow bill',
    intro: 'A truck needs a tow at night and the bill arrives before your shift ends. Handle the night and the invoice. 75% is required to pass.',
    caseFile: [['Shift', '22:00-06:00'], ['Unit', 'T-1622, empty'], ['Location', 'Rural highway, 30 miles from your shop']],
    steps: [
      { label: 'Decide', title: 'Road repair or tow?',
        blocks: [{ dialog: [['Driver', 'Truck stopped running. Engine cranks but won\'t start. I\'m on a wide shoulder, hazards and triangles out. I smelled diesel before it quit.']] }],
        exercise: { type: 'choose', prompt: 'What do you do first?', options: [
          { text: 'Ask a mobile mechanic to check it on site, since a fuel leak may be a simple repair; ask for the tow only if it cannot be fixed there', correct: true, why: 'Cranks but no start with a diesel smell often means a fuel line problem that a mobile mechanic can fix. A tow is the backup.' },
          { text: 'Order the heaviest tow right away', correct: false, why: 'Expensive, and may not be needed.' },
          { text: 'Ask the driver to keep cranking until it starts', correct: false, why: 'Drains the batteries and can damage the starter.' },
          { text: 'Leave it until the day shop opens', correct: false, why: 'A truck on a shoulder at night is a safety risk and loses hours.' }
        ] },
        reveal: [['Mechanic', 'Cracked fuel filter housing; part not on hand']] },
      { label: 'Tow', title: 'Order the tow',
        exercise: { type: 'multi', prompt: 'What do you give the tow company? Select all that apply.', options: [
          { text: 'Unit type and weight: tractor only, empty, no trailer', correct: true, why: 'Lets them send the right size wrecker. Sending one too big costs more.' },
          { text: 'Exact location and which side of the road', correct: true, why: 'Saves time finding the truck at night.' },
          { text: 'Where to tow it: your shop, 30 miles', correct: true, why: 'Sets the distance and price up front.' },
          { text: 'Your company card number in a text', correct: false, why: 'Send payment details only through the agreed, secure process.' }
        ] },
        reveal: [['Tow', 'Medium wrecker, quote $5.50/mile + $250 hook-up']] },
      { label: 'Invoice', title: 'Check the tow invoice',
        blocks: [{ p: 'Quote: $250 hook-up, $5.50 per loaded mile for 30 miles.' },
          { doc: { kind: 'Tow invoice', vendor: 'Crossroads Towing', vendorSub: 'Towing and recovery · fictional', no: 'INV 3318',
            meta: [['Unit', 'T-1622 tractor'], ['From', 'Highway shoulder'], ['To', 'Your shop'], ['Truck', 'Heavy wrecker']],
            table: { head: ['Item', 'Qty', 'Rate', 'Total'], rows: [
              { cells: ['Hook-up', '1', '$250.00', '$250.00'] },
              { cells: ['Loaded miles', '30', '$5.50', '$165.00'] },
              { cells: ['Heavy wrecker surcharge', '1', '$400.00', '$400.00'] },
              { cells: ['Waiting time', '1 h', '$95.00', '$95.00'] },
              { cells: ['Fuel surcharge', '1', '$40.00', '$40.00'] }
            ] },
            totals: [['Total', '$950.00']] } }],
        exercise: { type: 'multi', prompt: 'Which lines do you question? Select all that apply.', options: [
          { text: 'The heavy wrecker surcharge: you ordered a medium wrecker for a tractor only', correct: true, why: 'You gave the right details and were quoted for a medium wrecker. The surcharge needs a reason.' },
          { text: 'Waiting time: who waited, and why?', correct: true, why: 'Not in the quote. Ask what the wait was; if it was their delay, it is not yours to pay.' },
          { text: 'The fuel surcharge that was not quoted', correct: true, why: 'Unquoted charges need an explanation.' },
          { text: 'Loaded miles: 30 x $5.50', correct: false, why: 'Matches the quote and the distance.' },
          { text: 'The $250 hook-up', correct: false, why: 'Matches the quote.' }
        ] },
        reveal: [['Quote total', '$415'], ['Invoice', 'On hold: $535 queried']] },
      { label: 'Math', title: 'Work out the right total',
        exercise: { type: 'extract', sourceLabel: 'Quote', source: 'Hook-up: $250\nLoaded miles: 30 x $5.50',
          fields: [
            { label: 'Quoted total ($)', accept: ['415'] },
            { label: 'Amount queried ($)', accept: ['535'] }
          ] } },
      { label: 'Note', title: 'Write the hand-off',
        exercise: { type: 'choose', prompt: 'Which note do you leave?', options: [
          { text: '"T-1622 no-start, cracked fuel filter housing, part not on hand. Towed to shop by Crossroads, quote $415. Invoice 3318 shows $950: heavy wrecker, waiting time and fuel surcharge queried, on hold. Shop: fuel filter housing needed."', correct: true, why: 'Cause, what happened, the quote, the disputed lines and what the shop must do.' },
          { text: '"Towed T-1622. Bill $950."', correct: false, why: 'Does not show the bill is wrong or what to repair.' },
          { text: '"Tow company is ripping us off."', correct: false, why: 'Opinion. Give the lines and the quote.' },
          { text: '"Paid tow bill."', correct: false, why: 'It should not be paid as billed.' }
        ] } }
    ]
  }
];

EXAMS.msahadvanced.variants = [
  {
    caseTitle: 'The leaking drum',
    intro: 'A placarded load starts to leak at a truck stop at night. Maintenance, safety and operations all need you. 75% is required to pass.',
    caseFile: [['Unit', 'T-1720 + TR-1755'], ['Load', 'Placarded hazmat, drums'], ['Time', 'Wednesday 01:20']],
    steps: [
      { label: 'Papers', title: 'Read the shipping papers',
        blocks: [{ doc: { kind: 'Hazardous materials shipping paper', vendor: 'Brightwater Chemical', vendorSub: 'Shipper · fictional', no: 'BOL HM-44102',
          table: { head: ['Description', 'Qty', 'Weight'], rows: [
            { cells: ['UN1993, Flammable liquid, n.o.s., 3, PG III', '20 drums', '8,400 lb'] }
          ] },
          foot: [['24-hour emergency response phone', '(listed on paper, fictional)'], ['Emergency info', 'Response guide attached']] } }],
        exercise: { type: 'extract', sourceLabel: 'BOL HM-44102', source: 'UN1993, Flammable liquid, n.o.s., Class 3, Packing Group III\n20 drums, 8,400 lb\n24-hour emergency response phone on paper',
          fields: [
            { label: 'UN number', accept: ['un1993', '1993'] },
            { label: 'Hazard class', accept: ['3'] },
            { label: 'Number of drums', accept: ['20'] }
          ] },
        reveal: [['Material', 'UN1993, flammable liquid, class 3']] },
      { label: 'First', title: 'First instructions',
        blocks: [{ dialog: [['Driver', 'There\'s liquid dripping from the trailer doors and a strong fuel smell. I\'m parked at the back of the truck stop.']] }],
        exercise: { type: 'order', prompt: 'Put your instructions in order.', items: [
          'Move away from the trailer, upwind, and keep others away; no smoking or engines near it',
          'Call 911 and give the UN number and that it is a flammable liquid',
          'Call the emergency response number on the shipping papers',
          'Tell the on-call safety contact and the shipper',
          'Keep the shipping papers with you to hand to responders'
        ] } },
      { label: 'Do not', title: 'What not to do',
        exercise: { type: 'multi', prompt: 'Which actions should the driver avoid? Select all that apply.', options: [
          { text: 'Opening the trailer to look at the drums', correct: true, why: 'Vapors inside can be dangerous and flammable. Responders decide when and how to open it.' },
          { text: 'Staying upwind and keeping other people back', correct: false, why: 'That is exactly what the driver should do until responders arrive.' },
          { text: 'Trying to stop the leak with rags', correct: true, why: 'Without training and gear, touching the product risks burns or fumes.' },
          { text: 'Leaving the scene to make the delivery', correct: true, why: 'Leaving with a leaking hazmat load spreads the danger and breaks the rules.' }
        ] } },
      { label: 'Report', title: 'Reporting after the night',
        exercise: { type: 'choose', prompt: 'Responders contain the leak. 2 drums were damaged. No injuries, no evacuation. What reporting follows?', options: [
          { text: 'Safety reviews whether a written hazmat incident report to the federal regulator is due (unintended release in transport usually needs one within 30 days) and keeps all records', correct: true, why: 'Most unintended releases of hazmat in transport need a written incident report within 30 days, even when no phone report was needed. Safety owns that decision.' },
          { text: 'Nothing, because nobody was hurt', correct: false, why: 'Written reporting can be required even with no injuries.' },
          { text: 'Only an internal email', correct: false, why: 'External reporting rules may apply.' },
          { text: 'Only the insurer', correct: false, why: 'The insurer needs to know, but regulators may too.' }
        ] } },
      { label: 'Repair', title: 'Get the trailer back in service',
        exercise: { type: 'choose', prompt: 'The trailer floor was soaked. What does maintenance do?', options: [
          { text: 'Have the trailer cleaned by a qualified hazmat cleanup company, inspect the floor and seals, and record it before any new load', correct: true, why: 'Leftover product can contaminate the next load or create fire risk. Professional cleanup and an inspection make the trailer safe.' },
          { text: 'Hose it out at the wash bay', correct: false, why: 'Sends flammable liquid into drains, and may be illegal.' },
          { text: 'Load it again; it will dry', correct: false, why: 'Residue can damage or contaminate the next load and is a fire risk.' },
          { text: 'Scrap the trailer', correct: false, why: 'Usually not needed; cleaning and inspection come first.' }
        ] } }
    ]
  },
  {
    caseTitle: 'The chest pain call',
    intro: 'A driver calls at night feeling unwell. Health, the load and the truck all need decisions. 75% is required to pass.',
    caseFile: [['Unit', 'T-1735, loaded, reefer'], ['Driver', 'Noor'], ['Time', 'Thursday 00:40']],
    steps: [
      { label: 'Health', title: 'Act on the symptoms',
        blocks: [{ dialog: [['Noor', 'I have pressure in my chest and my left arm feels weird. I pulled into a rest area.']] }],
        exercise: { type: 'choose', prompt: 'What do you do?', options: [
          { text: 'Tell Noor to call 911 now (or you call 911 with the exact location while Noor stays on the line), unlock the cab door and stay seated', correct: true, why: 'Chest pressure with arm symptoms can be a heart attack. Emergency services first; minutes matter.' },
          { text: 'Suggest resting for 30 minutes and calling back', correct: false, why: 'Delay can be deadly with these symptoms.' },
          { text: 'Ask Noor to drive to a hospital', correct: false, why: 'Driving during a possible heart attack endangers Noor and others.' },
          { text: 'Ask if Noor can finish the delivery first', correct: false, why: 'Health always comes first.' }
        ] },
        reveal: [['911', 'Ambulance on the way, ETA 9 min']] },
      { label: 'Notify', title: 'Who to call next',
        exercise: { type: 'multi', prompt: 'After the ambulance is on the way, who do you notify? Select all that apply.', options: [
          { text: 'The on-call safety or operations manager', correct: true, why: 'A driver medical emergency needs a manager to support and decide on next steps.' },
          { text: 'Noor\'s emergency contact on file, as company policy allows', correct: true, why: 'The family should hear quickly and from someone with facts.' },
          { text: 'Dispatch, to plan for the load', correct: true, why: 'The load cannot move until someone takes it.' },
          { text: 'Everyone in the driver group chat', correct: false, why: 'Medical information is private.' }
        ] } },
      { label: 'Relief', title: 'Find a relief driver',
        blocks: [{ p: 'Two drivers can recover the truck in the morning. Here are their hours.' },
          { doc: { kind: 'Driver hours available', vendor: 'ELD summary', vendorSub: 'Night desk view · fictional', no: '01:15',
            table: { head: ['Driver', 'Off duty since', 'Driving left today', 'Cycle hours left', 'Distance to truck'], rows: [
              { cells: ['Driver A', '21:00', '11 h after 10-h break ends', '9 h', '60 miles'] },
              { cells: ['Driver B', '15:00', '11 h now', '30 h', '140 miles'] }
            ] } } }],
        exercise: { type: 'choose', prompt: 'The load has 7 hours of driving left plus 1 hour to deliver, after reaching the truck. Who do you send?', options: [
          { text: 'Driver B: rested since 15:00, has 30 cycle hours, and can leave now; the trip to the truck plus 8 hours of work fits', correct: true, why: 'Driver A would not finish a 10-hour break until 07:00 and has only 9 cycle hours: 1 hour to the truck plus 8 hours of work uses all of them, with no margin for delays.' },
          { text: 'Driver A: closer to the truck', correct: false, why: 'Closer, but still on a required break and with no margin in the cycle.' },
          { text: 'Both, to be safe', correct: false, why: 'One driver is enough; two wastes a driver\'s day.' },
          { text: 'Wait for Noor to recover', correct: false, why: 'Noor\'s health comes first, and the load cannot wait days.' }
        ] },
        reveal: [['Relief', 'Driver B, at truck ~03:45']] },
      { label: 'Reefer', title: 'Protect the load meanwhile',
        exercise: { type: 'choose', prompt: 'The reefer is running and the truck is at the rest area. What do you check?', options: [
          { text: 'Reefer fuel level and temperature on the tracking portal, and that the truck is locked once the ambulance leaves (ask the paramedics or police to help)', correct: true, why: 'The load must stay cold for hours and the truck must be secure while unattended.' },
          { text: 'Nothing until the relief driver arrives', correct: false, why: 'A reefer can run low on fuel or alarm in that time.' },
          { text: 'Ask Noor to set the reefer before leaving in the ambulance', correct: false, why: 'Noor\'s only job is to get medical care.' },
          { text: 'Turn the reefer off to save fuel', correct: false, why: 'The load would warm and be lost.' }
        ] } },
      { label: 'After', title: 'Before Noor drives again',
        exercise: { type: 'choose', prompt: 'Noor is released from hospital two days later. What happens before Noor drives again?', options: [
          { text: 'Safety checks whether the medical certificate is still valid for this condition and arranges a new medical exam if the event affects fitness to drive', correct: true, why: 'A heart event can affect whether a driver meets the physical standards. A medical examiner decides, not the desk.' },
          { text: 'Noor goes back to work the next day', correct: false, why: 'Fitness to drive must be checked first.' },
          { text: 'Noor is let go', correct: false, why: 'Illness is not misconduct, and many drivers return after treatment.' },
          { text: 'The night desk decides from how Noor sounds on the phone', correct: false, why: 'Medical fitness is for a medical examiner.' }
        ] } }
    ]
  }
];
