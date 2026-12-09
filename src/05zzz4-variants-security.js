/* ===========================================================================
   FINAL EXAM VARIANTS — Security Operations (Beginner, Advanced, Expert).
   Picked at random per attempt. Every case has one fictional document step.
   Companies, carriers, people, numbers and email addresses are invented;
   the .example domain is reserved for documentation and never resolves.
   =========================================================================== */
EXAMS.security.variants = [
  {
    caseTitle: 'The new bank details',
    intro: 'Tuesday afternoon. A repair vendor you pay every month emails new bank details just before a big payment run. Work it from the inbox to the report. 75% is required to pass.',
    caseFile: [['Desk', 'Accounts payable support'], ['Vendor', 'Copperline Truck Repair (fictional)'], ['Payment run', 'Today 16:00']],
    steps: [
      { label: 'Email', title: 'Read the message',
        blocks: [{ doc: { kind: 'Email', vendor: 'From: billing@copperline-repairs.example', vendorSub: 'Received 13:52 · fictional', no: 'Subject: URGENT bank update before today\'s payment',
          blocks: [
            { t: 'Message', text: 'Hello, our bank has changed due to an audit. Please send today\'s payment of $18,640 to the new account below, not the old one. This must be done before 4 PM or we will put your trucks on hold. Do not call our office, the lines are down today. Thanks, Dana, Billing.' },
            { t: 'Usual sender', text: 'Your vendor file shows billing@copperlinerepair.example' }
          ],
          table: { head: ['New details', 'Value'], rows: [
            { cells: ['Bank', 'A different bank in another state'] },
            { cells: ['Account', 'Ending 4471'] }
          ] } } }],
        exercise: { type: 'multi', prompt: 'Which signs point to fraud? Select all that apply.', options: [
          { text: 'The sender address is slightly different from the one in the vendor file', correct: true, why: '"copperline-repairs" is not "copperlinerepair". Look-alike domains are the classic sign of business email compromise.' },
          { text: 'Urgency and a threat: pay before 4 PM or trucks go on hold', correct: true, why: 'Pressure is used to stop you from checking.' },
          { text: '"Do not call our office"', correct: true, why: 'A request to skip the call-back is a big red flag. Real vendors expect you to verify.' },
          { text: 'The email is polite and signed by a name', correct: false, why: 'Fraud emails are often polite and signed. A name proves nothing.' },
          { text: 'It mentions the amount you really owe', correct: false, why: 'A hacked or watched mailbox can know real amounts. Correct details do not make it safe.' }
        ] },
        reveal: [['Status', 'Suspected fraud, payment on hold']] },
      { label: 'Verify', title: 'Verify the request',
        exercise: { type: 'choose', prompt: 'How do you check if the change is real?', options: [
          { text: 'Call the vendor on the phone number already in your vendor file, not any number in the email, and ask', correct: true, why: 'A known number reaches the real vendor. Anything in the email may lead to the fraudster.' },
          { text: 'Reply to the email and ask them to confirm', correct: false, why: 'You would be asking the fraudster to confirm their own story.' },
          { text: 'Call the number in the email signature', correct: false, why: 'The fraudster controls that number.' },
          { text: 'Pay half to the new account to be safe', correct: false, why: 'Half of $18,640 is still lost money if it is fraud.' }
        ] },
        reveal: [['Call-back', 'Vendor confirms no bank change']] },
      { label: 'Data', title: 'Sort the information',
        exercise: { type: 'classify', prompt: 'How sensitive is each item?', categories: ['Restricted', 'Internal', 'Public'], items: [
          { text: 'The vendor\'s bank account number', answer: 'Restricted', why: 'Payment data. If it leaks, money can be stolen.' },
          { text: 'This month\'s payment run list', answer: 'Internal', why: 'Business information for staff who need it; not secret like bank numbers, but not for outsiders.' },
          { text: 'The vendor\'s shop address on its website', answer: 'Public', why: 'Already published by the vendor.' }
        ] } },
      { label: 'Report', title: 'Report it',
        exercise: { type: 'multi', prompt: 'Who do you tell? Select all that apply.', options: [
          { text: 'Your security or IT team, forwarding the email as an attachment', correct: true, why: 'They can block the domain, warn others and check whether any mailbox was hacked.' },
          { text: 'Your manager and accounts payable lead', correct: true, why: 'Other staff may get the same email; the payment run must use the old details.' },
          { text: 'The real vendor, so they can check their own mail system', correct: true, why: 'The fraudster may have watched their mailbox to learn your invoices.' },
          { text: 'Everyone in the company by reply-all with the email attached', correct: false, why: 'Spreads a possibly dangerous email. Security sends warnings.' }
        ] } },
      { label: 'If paid', title: 'If money had gone out',
        exercise: { type: 'order', prompt: 'If a colleague had already paid the new account, put the steps in order.', items: [
          'Call your bank right away and ask them to recall or freeze the payment',
          'Tell security and management',
          'Report it to law enforcement (in the US, the FBI internet crime center)',
          'Keep every email and record for the investigation',
          'Review how the change got through and fix the process'
        ] } }
    ]
  },
  {
    caseTitle: 'The wrong truck',
    intro: 'Friday, 15:30. A truck arrives at your warehouse to pick up a load of electronics. Something does not match. 75% is required to pass.',
    caseFile: [['Site', 'Your warehouse dock 4'], ['Load', '#WH-2290, laptops'], ['Booked carrier', 'Stonebridge Freight (fictional)']],
    steps: [
      { label: 'Compare', title: 'Compare the booking to the truck',
        blocks: [{ doc: { kind: 'Pickup authorization', vendor: 'Your warehouse', vendorSub: 'Load release sheet · fictional', no: 'WH-2290',
          meta: [['Carrier booked', 'Stonebridge Freight, MC 900111'], ['Truck booked', 'Unit 47, plate ending 2KD'], ['Driver booked', 'Name sent by broker'], ['Pickup no.', 'PU-55810']],
          table: { head: ['Arrived at the gate', 'Value'], rows: [
            { cells: ['Carrier on door', 'Stone Bridge Transport, MC 900877'] },
            { cells: ['Truck plate', 'Ending 7LM'] },
            { cells: ['Pickup no. given', 'PU-55810'] }
          ] } } }],
        exercise: { type: 'extract', sourceLabel: 'Release sheet vs gate', source: 'Booked: Stonebridge Freight, MC 900111, plate ending 2KD\nArrived: Stone Bridge Transport, MC 900877, plate ending 7LM\nPickup number given: PU-55810 (correct)',
          fields: [
            { label: 'MC number booked', accept: ['900111'] },
            { label: 'MC number on the truck', accept: ['900877'] },
            { label: 'Does the plate match? (yes/no)', accept: ['no'] }
          ] },
        reveal: [['Mismatch', 'Carrier name, MC and plate']] },
      { label: 'Decide', title: 'Decide what happens at the dock',
        exercise: { type: 'choose', prompt: 'The driver has the right pickup number. What do you do?', options: [
          { text: 'Do not load. Call the broker on the number in your system to confirm who they booked, and keep the driver waiting outside the gate', correct: true, why: 'A pickup number can be stolen or passed on. Different MC and plate are the signs of a fictitious pickup. Confirm before releasing anything.' },
          { text: 'Load it; the pickup number is correct', correct: false, why: 'The number alone proves little. Thieves get pickup numbers by hacking emails or posing as carriers.' },
          { text: 'Ask the driver to call their dispatcher and put you on speaker', correct: false, why: 'If this is a thief, the "dispatcher" is part of it.' },
          { text: 'Confront the driver and make a theft accusation', correct: false, why: 'Unsafe and may be wrong. Verify calmly; let police handle anything criminal.' }
        ] },
        reveal: [['Broker', 'Booked Stonebridge, not this truck']] },
      { label: 'Act', title: 'The broker says it is not their truck',
        exercise: { type: 'multi', prompt: 'What do you do now? Select all that apply.', options: [
          { text: 'Keep the freight inside and refuse release', correct: true, why: 'The load stays safe whatever happens next.' },
          { text: 'Write down the plate, truck description and driver details without any confrontation', correct: true, why: 'Facts for the police and the broker.' },
          { text: 'Call the police if the driver stays or acts suspiciously, and tell security', correct: true, why: 'Fictitious pickups are cargo theft attempts, a crime.' },
          { text: 'Block the truck in with a forklift', correct: false, why: 'Physical confrontation risks injury. Leave stopping people to police.' }
        ] } },
      { label: 'Seal', title: 'When the right truck arrives',
        exercise: { type: 'order', prompt: 'The real Stonebridge truck arrives at 17:00. Put the release steps in order.', items: [
          'Check MC, plate and driver against the booking',
          'Load the trailer and count the pieces',
          'Apply a high-security seal and write its number on the BOL',
          'Photograph the seal and the closed doors',
          'Release the truck and send the seal number to the broker'
        ] } },
      { label: 'Report', title: 'Write it up',
        exercise: { type: 'choose', prompt: 'Which report do you file?', options: [
          { text: '"15:30 truck arrived for WH-2290 with correct pickup no. but wrong carrier (MC 900877 vs 900111) and plate. Broker confirmed not booked. Freight not released. Driver left 15:50, plate ending 7LM. Police report #. Real carrier loaded 17:00, seal applied."', correct: true, why: 'Times, the mismatches, who confirmed, the outcome and the plate. Useful for police, insurers and the broker.' },
          { text: '"A suspicious truck came. We did not load it."', correct: false, why: 'No details anyone can use.' },
          { text: '"The broker leaked our pickup number again."', correct: false, why: 'A guess, not a fact. The leak could be anywhere.' },
          { text: 'No report, nothing was stolen', correct: false, why: 'Attempts show your site is targeted. Reports help stop the next one.' }
        ] } }
    ]
  }
];

EXAMS.secadvanced.variants = [
  {
    caseTitle: 'The empty drop yard',
    intro: 'Saturday, 06:10. A loaded trailer is missing from a drop yard. Lead the response as the security coordinator. 75% is required to pass.',
    caseFile: [['Trailer', 'TR-9014, loaded with tools'], ['Value', 'about $310,000'], ['Yard', 'Third-party drop lot, fenced']],
    steps: [
      { label: 'Gate log', title: 'Read the gate log',
        blocks: [{ doc: { kind: 'Gate log', vendor: 'Drop lot gate', vendorSub: 'Printed log · fictional', no: 'Lot 3, Friday night',
          table: { head: ['Time', 'Direction', 'Truck plate', 'Trailer', 'Guard note'], rows: [
            { cells: ['Fri 19:40', 'In', 'Your T-912', 'TR-9014', 'Dropped, sealed'] },
            { cells: ['Sat 02:15', 'Out', 'Plate ending 88R', 'TR-9014', 'Driver showed paperwork'] },
            { cells: ['Sat 05:50', 'In', 'Your T-930', '-', 'Came to pick up TR-9014'] }
          ] } } }],
        exercise: { type: 'choose', prompt: 'What does the log tell you?', options: [
          { text: 'An unknown truck took TR-9014 at 02:15 with paperwork; your own driver arrived at 05:50 to find it gone', correct: true, why: 'The trailer left with a plate that is not yours, about four hours before your pickup. That is the time and vehicle police need.' },
          { text: 'T-912 took the trailer back out at 02:15', correct: false, why: 'T-912 dropped it at 19:40. The 02:15 truck had a different plate.' },
          { text: 'The trailer is still in the yard', correct: false, why: 'The log shows it leaving at 02:15.' },
          { text: 'Nothing can be learned from the log', correct: false, why: 'It gives the time, direction and plate of the truck that took it.' }
        ] },
        reveal: [['Taken', 'Sat 02:15, plate ending 88R']] },
      { label: 'Calls', title: 'Make the first calls',
        exercise: { type: 'order', prompt: 'Put these calls in order.', items: [
          'Police: report the theft with the trailer and the 02:15 truck details',
          'Check the trailer GPS tracker and share the live position with police',
          'Your manager and the on-call security lead',
          'The customer and your cargo insurer',
          'The drop lot operator for camera footage and their guard\'s report'
        ] } },
      { label: 'Facts', title: 'Give police the right facts',
        exercise: { type: 'multi', prompt: 'What do you give the police? Select all that apply.', options: [
          { text: 'Trailer number, plate, VIN and color', correct: true, why: 'Lets officers spot and confirm the trailer.' },
          { text: 'Seal number and what the load is', correct: true, why: 'Helps confirm the cargo if found and lets police warn likely buyers.' },
          { text: 'The latest GPS position and a contact who can share updates', correct: true, why: 'Live location is the fastest way to recover a trailer.' },
          { text: 'Your guess about which employee helped the thieves', correct: false, why: 'Speculation can harm an innocent person. Share facts; police investigate.' }
        ] } },
      { label: 'GPS', title: 'The tracker shows the trailer',
        blocks: [{ p: 'GPS shows TR-9014 parked behind a closed warehouse 40 miles away. A colleague says: "Let us drive there and get it back before it is unloaded."' }],
        exercise: { type: 'choose', prompt: 'What do you do?', options: [
          { text: 'Give the location to police and keep watching the GPS; do not send staff', correct: true, why: 'Thieves may be armed. Recovery is a police job; your job is accurate, live information.' },
          { text: 'Send two staff to watch from a distance', correct: false, why: 'Still puts people near criminals and can tip them off.' },
          { text: 'Send a driver to hook it and bring it back', correct: false, why: 'Very dangerous, and evidence could be lost.' },
          { text: 'Wait until Monday to decide', correct: false, why: 'Stolen loads are often unloaded within hours.' }
        ] },
        reveal: [['Recovered', '07:20 by police, seal broken, 60% of load still on']] },
      { label: 'Prevent', title: 'Close the gap',
        exercise: { type: 'choose', prompt: 'Which change fixes the gap that let it happen?', options: [
          { text: 'Agree with the lot that trailers leave only with a release code you send for each pickup, and add kingpin locks on high-value trailers', correct: true, why: 'The guard let a stranger leave with "paperwork". A one-time code from you plus a physical lock means paperwork alone is not enough.' },
          { text: 'Ask the guards to be more careful', correct: false, why: 'Vague. Nothing changes in what the guard checks.' },
          { text: 'Stop using drop yards', correct: false, why: 'Drop yards are needed for many operations. Fix the release process.' },
          { text: 'Put a sign on the fence', correct: false, why: 'Does not stop anyone with fake paperwork.' }
        ] } }
    ]
  },
  {
    caseTitle: 'The re-brokered load',
    intro: 'Wednesday. A load you gave to a carrier shows signs of being passed to someone else without your OK. Work it as the security coordinator. 75% is required to pass.',
    caseFile: [['Load', '#L-90455, frozen meat'], ['Booked carrier', 'Kestrel Haulers, MC 700222 (fictional)'], ['Value', 'about $95,000']],
    steps: [
      { label: 'Document', title: 'Read what the shipper sent',
        blocks: [{ p: 'The shipper forwards the pickup paperwork. The signed BOL shows a different carrier from the one you booked.' },
          { doc: { kind: 'Bill of lading (signed at pickup)', vendor: 'Prairie Cold Storage', vendorSub: 'Shipper · fictional', no: 'BOL 33-8810',
            meta: [['Carrier signed', 'Redhaw Express, MC 811450'], ['Truck plate', 'Ending 3QF'], ['Seal', 'PC 551203'], ['Pickup', 'Wed 09:10']] } }],
        exercise: { type: 'multi', prompt: 'What are the warning signs? Select all that apply.', options: [
          { text: 'The carrier on the BOL is not the carrier you booked', correct: true, why: 'Your contract was with Kestrel. Someone else picked up.' },
          { text: 'You never approved a change of carrier', correct: true, why: 'Re-brokering without permission (double brokering) breaks most carrier agreements and is a common fraud.' },
          { text: 'The load is high-value frozen meat', correct: true, why: 'Food loads are frequent theft targets and easy to resell.' },
          { text: 'There is a seal number on the BOL', correct: false, why: 'A seal is normal and good. It does not show fraud.' }
        ] } },
      { label: 'Verify', title: 'Verify both carriers',
        exercise: { type: 'choose', prompt: 'What do you do first?', options: [
          { text: 'Call Kestrel on the number in your carrier file and ask who has the load; check Redhaw\'s authority on the public FMCSA records', correct: true, why: 'Known contacts and public records show whether Kestrel passed the load on and whether Redhaw is a real, active carrier.' },
          { text: 'Email the address Kestrel used last time', correct: false, why: 'If Kestrel\'s email was hacked, that is where the fraudster sits.' },
          { text: 'Wait for the delivery; maybe it is fine', correct: false, why: 'If it is theft, every hour lets the load get further away.' },
          { text: 'Call Redhaw on the number they gave the shipper', correct: false, why: 'That number may belong to the people who took the load.' }
        ] },
        reveal: [['Kestrel', 'Says they never booked the load: email account was hacked']] },
      { label: 'Act', title: 'Act on the result',
        exercise: { type: 'order', prompt: 'Kestrel did not book it. Put your actions in order.', items: [
          'Call police with the BOL, plate, seal and pickup time',
          'Ask the shipper and receiver to report any contact from the truck',
          'Tell the customer and your cargo insurer',
          'Hold all payments on the load',
          'Report the hacked email and the fraud to the broker industry watch lists your company uses'
        ] } },
      { label: 'Pay', title: 'Handle the invoice that arrives',
        blocks: [{ p: 'Two days later an invoice for the load arrives from "Kestrel" asking for quick pay to a new account.' }],
        exercise: { type: 'choose', prompt: 'What do you do?', options: [
          { text: 'Do not pay; send it to security and police as evidence, and confirm with Kestrel by phone that it is not theirs', correct: true, why: 'Fraudsters often try to collect payment too. The invoice is evidence, not a bill.' },
          { text: 'Pay it; the paperwork looks right', correct: false, why: 'You would pay the thieves.' },
          { text: 'Pay half and wait', correct: false, why: 'Half is still money to criminals.' },
          { text: 'Delete it', correct: false, why: 'It is evidence. Keep and report it.' }
        ] } },
      { label: 'Prevent', title: 'Tighten carrier vetting',
        exercise: { type: 'choose', prompt: 'Which control helps most next time?', options: [
          { text: 'Confirm the driver name, truck and plate with the booked carrier by phone before pickup, and have the shipper check them at the gate', correct: true, why: 'A mismatch at the gate stops the load before it leaves. That is where this fraud could have been caught.' },
          { text: 'Only use carriers you have used before', correct: false, why: 'Kestrel was a known carrier. Their email was hacked.' },
          { text: 'Ask carriers to promise not to re-broker', correct: false, why: 'A promise does not stop a fraudster using a hacked email.' },
          { text: 'Stop hauling frozen meat', correct: false, why: 'Gives up freight instead of fixing the gap.' }
        ] } }
    ]
  }
];

EXAMS.secexpert.variants = [
  {
    caseTitle: 'The theft trend',
    intro: 'Quarterly review. Cargo theft is rising in your network. Build the response with evidence and a budget. 75% is required to pass.',
    caseFile: [['Fleet', '180 trucks, 400 trailers'], ['Quarter', 'Q2'], ['Budget', '$60,000']],
    steps: [
      { label: 'Data', title: 'Read the incident log',
        blocks: [{ doc: { kind: 'Quarterly incident log', vendor: 'Security department', vendorSub: 'Internal report · fictional', no: 'Q2',
          table: { head: ['Type', 'Count', 'Where', 'Average loss'], rows: [
            { cells: ['Full trailer stolen', '4', 'Unsecured truck stops within 150 mi of pickup', '$180,000'] },
            { cells: ['Fictitious pickup attempt', '6', 'Shipper docks', '$0 (stopped)'] },
            { cells: ['Fuel card skimming', '11', 'Two fuel stations', '$900'] },
            { cells: ['Seal tampering, pilferage', '3', 'Drop yards', '$12,000'] }
          ] } } }],
        exercise: { type: 'classify', prompt: 'Rank each risk by impact.', categories: ['Highest priority', 'Medium', 'Lower'], items: [
          { text: 'Full trailer theft near pickup', answer: 'Highest priority', why: '4 x $180,000 = $720,000. By far the largest loss.' },
          { text: 'Seal tampering in drop yards', answer: 'Medium', why: '3 x $12,000 = $36,000, and it hurts customer trust.' },
          { text: 'Fuel card skimming', answer: 'Lower', why: '11 x $900 = about $9,900. Frequent but small; easy fixes exist.' },
          { text: 'Fictitious pickup attempts', answer: 'Medium', why: 'All six were stopped, so the current control works. Keep it strong; any miss would be a full load.' }
        ] } },
      { label: 'Controls', title: 'Pick controls for trailer theft',
        exercise: { type: 'multi', prompt: 'Which controls fit the trailer-theft pattern? Select all that apply.', options: [
          { text: 'A "red zone" rule: no stops within the first 200 miles of a high-value pickup unless at an approved secure lot', correct: true, why: 'The thefts happen at unsecured stops near pickup, where thieves follow loads from the shipper.' },
          { text: 'Kingpin and glad-hand locks on high-value loads', correct: true, why: 'Slows thieves who try to hook and go.' },
          { text: 'Covert GPS trackers with geofence alerts on high-value trailers', correct: true, why: 'Speeds recovery when a trailer moves without a planned dispatch.' },
          { text: 'Ask drivers to sleep in the truck with the doors locked', correct: false, why: 'Drivers already do. The thefts happen when trucks are left unattended, and drivers should not face thieves.' }
        ] } },
      { label: 'Budget', title: 'Spend the budget',
        blocks: [{ p: 'Prices (fictional): kingpin locks $150 each for 60 high-value trailers; covert trackers $300 each plus $15/month for 60 trailers; secure-lot parking $40 a night for about 300 nights a year; skimmer-proof card readers are free from the fuel card provider.' }],
        exercise: { type: 'choose', prompt: 'Which plan fits $60,000 for the first year and targets the risk best?', options: [
          { text: 'Locks $9,000 + trackers $18,000 + $10,800 monitoring + secure parking $12,000 = $49,800, plus the free card readers; keep $10,200 for training and audits', correct: true, why: 'Covers the biggest risk with layered controls, uses the free fuel fix and stays inside budget with room for training.' },
          { text: 'Spend it all on cameras at your own yard', correct: false, why: 'The thefts are at truck stops near pickup, not at your yard.' },
          { text: 'Spend it all on trackers for every trailer: 400 x $300', correct: false, why: '$120,000 before monitoring; over budget and spread on low-value trailers.' },
          { text: 'Keep the money; insurance pays losses', correct: false, why: 'Losses raise premiums and hurt customers. $720,000 in a quarter is not sustainable.' }
        ] } },
      { label: 'Measure', title: 'Set the measures',
        exercise: { type: 'choose', prompt: 'How do you measure if it works?', options: [
          { text: 'Track thefts and losses per quarter, red-zone rule compliance from GPS, and time from alert to police contact', correct: true, why: 'Measures both results (losses) and whether people follow the controls (compliance, response speed).' },
          { text: 'Count how many locks were bought', correct: false, why: 'Measures spending, not protection.' },
          { text: 'Ask drivers if they feel safer', correct: false, why: 'Useful feedback but not a measure of theft.' },
          { text: 'Wait a year and see', correct: false, why: 'Too slow to adjust a failing control.' }
        ] } },
      { label: 'Present', title: 'Present to leadership',
        exercise: { type: 'choose', prompt: 'Which summary do you lead with?', options: [
          { text: '"Q2 theft losses: $765,900, 94% from 4 trailer thefts near pickup. Plan: red-zone rule, locks, trackers and secure parking for $49,800. Target: half the losses next quarter. Measures monthly."', correct: true, why: 'The size of the problem, where it comes from, the plan, its cost and the target, in four lines.' },
          { text: '"Theft is up. We need more security."', correct: false, why: 'No numbers, no plan.' },
          { text: 'The full incident log', correct: false, why: 'Data without a recommendation.' },
          { text: '"Drivers keep leaving trucks unattended."', correct: false, why: 'Blames people and ignores the real need to stop for rest and fuel.' }
        ] } }
    ]
  },
  {
    caseTitle: 'The locked screens',
    intro: 'Monday, 05:30. Dispatch screens show a ransom note and the transport management system is down. Lead the response. 75% is required to pass.',
    caseFile: [['Systems down', 'TMS, file server'], ['Still working', 'ELDs on trucks, phones, email in the cloud'], ['Trucks on the road', '140']],
    steps: [
      { label: 'Timeline', title: 'Read the incident timeline',
        blocks: [{ doc: { kind: 'IT incident timeline', vendor: 'IT on-call notes', vendorSub: 'Internal · fictional', no: 'INC-0417',
          table: { head: ['Time', 'Event'], rows: [
            { cells: ['Fri 17:12', 'A staff member opened an invoice attachment from an unknown sender'] },
            { cells: ['Sat-Sun', 'Unusual logins to the file server at night'] },
            { cells: ['Mon 04:50', 'Files renamed with a new extension; ransom note on screens'] },
            { cells: ['Mon 05:10', 'Backups: last good offline copy Sunday 23:00'] }
          ] } } }],
        exercise: { type: 'choose', prompt: 'What is the most likely way in?', options: [
          { text: 'The invoice attachment opened on Friday, followed by attackers moving around over the weekend', correct: true, why: 'A malicious attachment, then quiet night logins, then encryption: a common ransomware pattern.' },
          { text: 'A driver\'s ELD', correct: false, why: 'Nothing in the timeline points at ELDs, and they are still working.' },
          { text: 'A power cut', correct: false, why: 'Renamed files and a ransom note are signs of an attack, not a power problem.' },
          { text: 'It cannot be known yet, so do not look', correct: false, why: 'The timeline already points at a likely start. Investigators confirm it.' }
        ] } },
      { label: 'First', title: 'First hour actions',
        exercise: { type: 'order', prompt: 'Put these in order.', items: [
          'Disconnect affected systems from the network (do not switch them off)',
          'Call your incident response contact and cyber insurer',
          'Switch dispatch to the paper or phone fallback plan',
          'Tell leadership and set a regular update time',
          'Report to law enforcement'
        ] } },
      { label: 'Trucks', title: 'Keep trucks moving safely',
        exercise: { type: 'multi', prompt: 'How do you keep operations going? Select all that apply.', options: [
          { text: 'Use the printed load list and phones to confirm each driver\'s next stop', correct: true, why: 'A paper fallback keeps freight moving while systems are down.' },
          { text: 'Keep using ELDs; they are separate and still working', correct: true, why: 'Hours logging must continue, and the ELDs were not affected.' },
          { text: 'Tell customers there may be delays in updates, from a known-clean email account', correct: true, why: 'Customers plan around you; honest updates keep trust.' },
          { text: 'Ask drivers to stop logging hours until the TMS is back', correct: false, why: 'Hours rules do not pause for IT problems.' }
        ] } },
      { label: 'Ransom', title: 'The ransom question',
        exercise: { type: 'choose', prompt: 'A manager asks: "Should we just pay?"', options: [
          { text: 'Not yet and not alone: restore from the clean Sunday backup first; any payment decision goes through leadership, legal, the insurer and law enforcement advice', correct: true, why: 'A clean backup may make payment unnecessary. Paying gives no guarantee and can have legal issues, so it is a leadership decision with expert advice.' },
          { text: 'Yes, pay quickly to get running', correct: false, why: 'No guarantee the key works, and it funds more attacks.' },
          { text: 'Never discuss it', correct: false, why: 'It is a real business decision that leadership must make with advice.' },
          { text: 'Let IT decide alone', correct: false, why: 'Too big for one team; it involves legal, insurance and leadership.' }
        ] } },
      { label: 'After', title: 'Learn from it',
        exercise: { type: 'choose', prompt: 'Which fix matters most after recovery?', options: [
          { text: 'Multi-factor login for remote and admin access, attachment filtering, offline backups tested monthly and staff phishing training', correct: true, why: 'Targets each step of the attack: the way in, the spread and the recovery.' },
          { text: 'Fire the staff member who opened the attachment', correct: false, why: 'Anyone can be fooled. Blame makes people hide mistakes; controls stop the next attack.' },
          { text: 'Buy a new TMS', correct: false, why: 'The TMS was not the cause.' },
          { text: 'Stop using email attachments', correct: false, why: 'Not realistic in a business that runs on invoices and BOLs.' }
        ] } }
    ]
  }
];
