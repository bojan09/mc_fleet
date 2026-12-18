/* ===========================================================================
   CALL DESK — Maintenance and Safety desk cases (day shift).
   Same flow as the M&S After-Hours calls in 05j6-calldesk.js. Callers here
   are drivers, shop service writers, dealers and techs; drivers are stressed
   and push back, the others are steady but have their own pressure.
   Rules cited (eCFR text checked 2026-12-10):
   49 CFR 396.7 (no driving a vehicle likely to cause a crash or breakdown),
   396.11(a)(3) (DVIR defects repaired, and the repair certified, before the
   vehicle is driven again), 396.9(c)(2) (no driving or towing an out-of-service
   vehicle, except towing by crane or hoist, until repaired), 396.9(d)(3)
   (corrections certified within 15 days; report returned only if the State asks), 393.75(b)
   (4/32 in minimum on front tires), 391.41 (no driving without a current
   medical certificate), 391.45 (re-examined at least every 24 months),
   390.5 (accident definition), 382.303 (post-accident tests: alcohol within
   8 h, drugs within 32 h, after an injury treated away from the scene plus a
   citation), 382.211 (no refusing a required test; a driver who refuses may
   not keep driving).
   Approval limits belong to the fictional practice company. Units, people,
   shops, dealers and the company are fictional.
   =========================================================================== */
CALLDESK.push(
  {
    id: 'maint-upsell', dept: 'maintenance', title: 'The shop found "a few more things"', cat: 'Shop estimate', level: 'Beginner', time: '10:15',
    start: '10:15  T-1630 at the shop for a PM. Shop called with extra repairs, estimate $3,840.',
    brief: 'Day shift, maintenance desk, 10:15. In this practice company you may approve up to $1,500 per work order; above that goes to the maintenance manager.',
    call: { id: 'maint-upsell-1', voice: 'c', who: 'Shop service writer', lines: [
      'Hi, it\'s the service desk at the shop, about your unit T-1630. It\'s in for the PM.',
      'So, we found a few more things. Front brakes are low, rears too, the drag link has some play, and the batteries tested weak.',
      'All in, we\'re looking at about thirty-eight hundred. I need an answer in, like, twenty minutes or I lose the bay.',
      'Just give me the OK and we\'ll knock it all out today.'
    ] },
    calm: { ask: 'The service writer wants a yes in 20 minutes. What do you say?', choices: [
      { t: 'Thanks for catching these. Before I approve anything, send me the estimate line by line with the measurements and photos, and mark which items are safety items. I\'ll answer within the hour.', best: true, fb: 'You keep the bay in play without signing a blank cheque. Measurements and photos turn "low" and "some play" into facts your manager can approve in a minute.' },
      { t: 'Go ahead, do all of it.', fb: '$3,840 is far over your $1,500 limit, and you haven\'t seen a single measurement. A quick yes to time pressure is how repair costs run away.' },
      { t: 'Just do the PM. Nothing else.', fb: 'Play in the drag link is a steering problem. Turning it down without looking can send an unsafe truck back out (49 CFR 396.7).' }
    ], reply: 'Fine, I\'ll send it over. But the bay won\'t wait forever.', note: 'Shop reports low front and rear brakes, drag link play, weak batteries; estimate about $3,840, wants an answer in 20 min. Asked for a line-by-line estimate with measurements, photos and safety items marked.' },
    missing: { ask: 'What do you need before anyone can approve this? Select all that apply.', options: [
      { t: 'Brake lining measurements, not just "low"', correct: true, why: 'A number shows how urgent it is.' },
      { t: 'Photos of the brakes and the drag link', correct: true, why: 'Your manager can see what the tech saw.' },
      { t: 'Which items affect safety and which can wait', correct: true, why: 'Safety items get done now; the rest can be planned or priced elsewhere.' },
      { t: 'Whether any parts are still under warranty', correct: true, why: 'Batteries and brake parts often are. Money left on the table otherwise.' },
      { t: 'How many years the tech has been working', correct: false, why: 'Not your call to judge. Ask for evidence, not credentials.' },
      { t: 'What the shop thinks of your other trucks', correct: false, why: 'Not relevant to this work order.' }
    ] },
    answer: { id: 'maint-upsell-2', voice: 'c', who: 'Shop service writer', lines: [
      'OK, it\'s sent. Front brake linings are at four thirty-seconds, rears at six. The drag link has about a quarter inch of play. Batteries tested at sixty percent.',
      'Brakes are eleven forty, the drag link is six twenty, batteries five sixty. The rest is labor. The total is thirty-eight forty.',
      'Oh, and the batteries went in fourteen months ago. Might be warranty, I don\'t know.'
    ] },
    report: [
      { label: 'Unit', need: [['1630']], show: 'T-1630' },
      { label: 'Front brake linings', need: [['4']], show: '4/32 in' },
      { label: 'Drag link play', need: [['14', 'quarter', '025']], show: 'About 1/4 in' },
      { label: 'Estimate total ($)', need: [['3840']], show: '$3,840' },
      { label: 'Battery age', need: [['14']], show: '14 months: check warranty' }
    ],
    decide: { context: 'Your limit is $1,500 per work order. The drag link is $620.', ask: 'What do you do?', choices: [
      { t: 'Approve the drag link now as a steering safety repair inside your limit, send the brake and battery lines to the maintenance manager with the measurements, and ask about battery warranty.', best: true, fb: 'The steering fix is yours to approve and shouldn\'t wait. The rest goes to the person allowed to approve it, with the facts that make the decision quick.' },
      { t: 'Approve all $3,840 so the shop doesn\'t lose the bay.', fb: 'More than twice your limit. Losing a bay is an inconvenience; approving above your authority is a trust problem.' },
      { t: 'Decline everything except the PM. The truck ran fine.', fb: '"It ran fine" doesn\'t make a quarter inch of steering play safe (49 CFR 396.7).' }
    ], note: 'Drag link ($620) approved by me as a steering safety repair. Brakes ($1,140) and batteries ($560) sent to the maintenance manager with measurements and photos. Battery warranty to check.' },
    updates: [
      { kind: 'call', time: '11:30', clip: { id: 'maint-upsell-3', voice: 'c', who: 'Shop service writer', lines: [
        'Your manager OK\'d the brakes. Good.',
        'But the parts store says the batteries are only covered if we send the old ones back with the original receipt.',
        'Do you have the receipt? Otherwise we just buy new ones.'
      ] }, ask: 'What do you do?', choices: [
        { t: 'Pull the receipt from the unit\'s service history, send it with the work order number, and ask the shop to keep the old batteries for the warranty claim.', best: true, fb: 'Warranty recovery is part of the job. Five minutes finding a receipt can save $560.' },
        { t: 'Just buy new ones. Warranty is too much hassle.', fb: 'That pays twice for parts that are covered. Small warranty claims add up across a fleet.' },
        { t: 'Tell the shop to scrap the old batteries.', fb: 'Without the old batteries there\'s no claim.' }
      ], note: '11:30 Manager approved brakes. Battery warranty needs old batteries and receipt: receipt sent with the work order number, shop keeping the old batteries.' },
      { kind: 'wo', time: '15:45', who: 'Work order comment · Shop', text: 'All work complete 15:40. Unit road-tested. Batteries replaced under warranty, no charge. Invoice $3,280. Note: steer tires measure 5/32 in.', ask: 'What do you do?', choices: [
        { t: 'Tell dispatch the truck is ready, check the invoice line by line against what was approved, and flag the steer tires for the next service: 5/32 in is close to the 4/32 in minimum.', best: true, fb: 'The invoice check catches extras nobody approved. 5/32 in is legal on a steer tire (49 CFR 393.75(b) sets 4/32 in), but close enough to plan the replacement now.' },
        { t: 'Keep the truck in the shop: the steer tires are below the minimum.', fb: 'The minimum on a front tire is 4/32 in, and 5/32 is above it. Flag it; don\'t hold a legal truck.' },
        { t: 'Close the work order without looking at the invoice.', fb: 'You approved specific lines. An unchecked invoice is where extra charges slip through.' }
      ], note: '15:45 Work complete, batteries under warranty, invoice $3,280 checked against approvals. Dispatch told the truck is ready. Steer tires at 5/32 in flagged for the next service.' }
    ]
  },
  {
    id: 'maint-warranty', dept: 'maintenance', title: 'Dealer says it\'s not covered', cat: 'Warranty', level: 'Advanced', time: '09:05',
    start: '09:05  T-2981 at the dealer for 2 days with a failed turbo. Driver says the dealer denied warranty.',
    brief: 'Day shift, maintenance desk, 09:05. Your limit is $1,500 per work order.',
    call: { id: 'maint-warranty-1', voice: 'a', who: 'Driver · T-2981', lines: [
      'Yeah, it\'s T-2981. I\'ve been sitting at this dealer for two days. Two days!',
      'Now they\'re saying no warranty on the turbo. Because we didn\'t change the oil. That\'s a lie. That\'s a lie! I watched the yard do it.',
      'They want, I don\'t know, thousands, before they touch it.',
      'I\'m living out of a motel here. When… when am I getting home?'
    ] },
    calm: { ask: 'The driver is stuck and angry. What do you say?', choices: [
      { t: 'Two days is too long, I\'m sorry. I\'ll take this up with the dealer myself today. Do you have the repair order number they gave you?', best: true, fb: 'You take the fight off the driver\'s shoulders and go straight for the paperwork that settles warranty disputes.' },
      { t: 'Did you actually see them change the oil?', fb: 'It sounds like you doubt the driver, and it doesn\'t matter: warranty runs on records, not on what anyone remembers.' },
      { t: 'Tell them to fix it and we\'ll pay. I need the truck back.', fb: 'Paying before the warranty question is settled can give up the claim, and the bill is far over your limit.' }
    ], reply: 'Yeah, hold on. I\'ve got the paper here.', note: 'Driver at the dealer 2 days, turbo failed. Driver says the dealer denied warranty for missing oil changes, and: "I watched the yard do it." Driver in a motel, asking when they get home.' },
    missing: { ask: 'What do you need from the driver before you call the dealer? Select all that apply.', options: [
      { t: 'The repair order number', correct: true, why: 'Every dealer conversation starts with it.' },
      { t: 'The reason for the denial, exactly as stated', correct: true, why: 'You answer the reason with records.' },
      { t: 'The truck\'s mileage', correct: true, why: 'Warranty terms run on miles and time.' },
      { t: 'The service advisor\'s name', correct: true, why: 'One contact saves calls.' },
      { t: 'What the driver thinks of the dealer', correct: false, why: 'Understandable, but not useful.' },
      { t: 'How long the driver has worked for you', correct: false, why: 'Not relevant.' }
    ] },
    answer: { id: 'maint-warranty-2', voice: 'a', who: 'Driver · T-2981', lines: [
      'The repair order is… 55-0912. Five five, oh nine one two.',
      'They said… no oil change records after thirty thousand miles. The truck\'s got forty-one thousand on it. Forty-one!',
      'The advisor is Robin. Robin, at the service desk.'
    ] },
    report: [
      { label: 'Repair order number', need: [['550912']], show: '55-0912' },
      { label: 'Denial reason', need: [['oil']], show: 'No oil change records after 30,000 miles' },
      { label: 'Mileage', need: [['41']], show: 'About 41,000' },
      { label: 'Service advisor', need: [['robin']], show: 'Robin' }
    ],
    decide: { context: 'Your maintenance system shows oil changes at 15,200 and 30,100 miles, and one at 38,900 entered without an invoice attached. The dealer quotes $6,900 to repair it without warranty.', ask: 'What do you do?', choices: [
      { t: 'Send the dealer all three service records today, ask your shop for the 38,900 invoice, and ask the dealer to send the claim to the manufacturer\'s warranty rep. No paid repair until your manager decides.', best: true, fb: 'Records answer a records problem. Fixing your own gap (the missing invoice) strengthens the claim, and the $6,900 decision belongs to your manager.' },
      { t: 'Approve the $6,900 now and fight the warranty later.', fb: 'Far over your limit, and paying first usually weakens the claim.' },
      { t: 'Tell the driver to argue with the dealer.', fb: 'The driver has no records and no authority. This is your job.' }
    ], note: 'Records show oil changes at 15,200, 30,100 and 38,900 miles (last one has no invoice attached). All three sent to the dealer; shop asked for the 38,900 invoice; claim to go to the manufacturer\'s rep. $6,900 paid repair not approved.' },
    updates: [
      { kind: 'call', time: '13:20', clip: { id: 'maint-warranty-3', voice: 'c', who: 'Dealer service advisor', lines: [
        'Hi, it\'s Robin at the dealer. Thanks, we got the records.',
        'The manufacturer rep will look at it, but that takes three to five business days.',
        'Or you can pay sixty-nine hundred now and we\'ll try to get it reimbursed after. Your call.'
      ] }, ask: 'What do you do?', choices: [
        { t: 'Take both options to the maintenance manager with the cost of 3 to 5 more days of downtime, ask the dealer about a loaner, and arrange the driver\'s trip home or motel per procedure.', best: true, fb: 'Your manager weighs $6,900 against a week off the road, with the numbers in front of them. The driver shouldn\'t wait in limbo while they decide.' },
        { t: 'Pay the $6,900 yourself to get the truck moving.', fb: 'More than four times your limit.' },
        { t: 'Wait for the rep and don\'t tell anyone yet.', fb: 'Dispatch loses a truck for a week without knowing, and the driver sits in a motel with no plan.' }
      ], note: '13:20 Dealer: manufacturer rep review 3 to 5 business days, or pay $6,900 now and seek reimbursement. Both options sent to the maintenance manager with downtime cost; loaner requested; driver travel arranged per procedure.' },
      { kind: 'wo', time: '16:10', who: 'Work order comment · Dealer', text: 'Update: manufacturer approved warranty on claim WC-77310. Turbo replaced at no charge. $180 diagnostic fee billed (not covered under warranty). Unit ready tomorrow 10:00.', ask: 'What do you do?', choices: [
        { t: 'Check the $180 against what was agreed and approve it if it was, record the claim number, tell dispatch the truck is ready tomorrow at 10:00, and put the missing 38,900 invoice in the handover so the records get fixed.', best: true, fb: 'The claim is won. The record gap that caused the denial still has to be fixed, or the next claim fails the same way.' },
        { t: 'Refuse the $180. Warranty should cover everything.', fb: 'Diagnostic fees are often not covered. Check what was agreed instead of refusing by reflex.' },
        { t: 'Close the case. It\'s fixed.', fb: 'The missing invoice that nearly cost $6,900 stays missing.' }
      ], note: '16:10 Warranty approved (claim WC-77310), turbo at no charge; $180 diagnostic fee checked. Truck ready tomorrow 10:00, dispatch told. Handover: 38,900-mile oil change invoice missing from records.' }
    ]
  },
  {
    id: 'maint-dvir', dept: 'maintenance', title: 'Third day reporting the same leak', cat: 'DVIR defect', level: 'Beginner', time: '08:40',
    start: '08:40  T-2045. Driver reports the same air leak on the DVIR for the third day; low-air warning came on twice today.',
    brief: 'Day shift, maintenance desk, 08:40. Your limit is $1,500 per work order.',
    call: { id: 'maint-dvir-1', voice: 'c', who: 'Driver · T-2045', lines: [
      'It\'s T-2045. I\'ve written up this air leak on my DVIR three days in a row. Three days!',
      'And nobody\'s done anything. Nobody even called me.',
      'This morning the… the low air warning came on. Twice.',
      'If something happens, that\'s on you guys. Not me. I wrote it up!'
    ] },
    calm: { ask: 'The driver is angry that nothing happened. What do you say?', choices: [
      { t: 'You did the right thing writing it up, thank you. With a low-air warning, the truck shouldn\'t move. Where are you right now?', best: true, fb: 'The driver followed the rules and should hear that. A low-air warning means the brakes depend on a leaking system, so the truck stops first.' },
      { t: 'The shop\'s busy this week. Keep driving and we\'ll fit it in Friday.', fb: 'A defect on the DVIR that affects safety must be repaired before the truck is driven again (49 CFR 396.11(a)(3)). Low air is a brake problem.' },
      { t: 'Are you sure it\'s not just a loose glad hand you could fix yourself?', fb: 'It brushes off three days of reports. A reported defect is repaired and certified, not guessed away.' }
    ], reply: 'Finally someone listens.', note: 'Driver reported the air leak on the DVIR 3 days running; no response. Low-air warning came on twice this morning. Driver told the truck should not move.' },
    missing: { ask: 'What do you still need? Select all that apply.', options: [
      { t: 'Where the truck is now', correct: true, why: 'For the tech or tow.' },
      { t: 'Tractor or trailer, and where the leak sounds', correct: true, why: 'Points the tech to the right place.' },
      { t: 'How fast the air drops after parking', correct: true, why: 'Tells the tech how bad the leak is.' },
      { t: 'Loaded or empty, and the next load', correct: true, why: 'Dispatch needs to know what\'s affected.' },
      { t: 'Whether other drivers complain about this truck', correct: false, why: 'Worth a look later, not on this call.' },
      { t: 'The driver\'s terminal manager\'s name', correct: false, why: 'Not needed to fix the truck.' }
    ] },
    answer: { id: 'maint-dvir-2', voice: 'c', who: 'Driver · T-2045', lines: [
      'I\'m at the customer. At the dock in Joliet.',
      'It\'s the tractor. You can hear it by the… by the back of the cab.',
      'It builds air OK, but when I park it drops like twenty pounds in a minute. Twenty!',
      'I\'m empty after this. No load till tomorrow.'
    ] },
    report: [
      { label: 'Where the truck is', need: [['joliet', 'dock', 'customer']], show: 'Customer dock, Joliet' },
      { label: 'Tractor or trailer', need: [['tractor']], show: 'Tractor, leak near the back of the cab' },
      { label: 'Air drop after parking (psi per minute)', need: [['20']], show: 'About 20 psi in a minute' },
      { label: 'Load', need: [['empty']], show: 'Empty after this stop, next load tomorrow' }
    ],
    decide: { context: 'Your maintenance system shows the defect on the DVIR three days in a row, and no work order was ever opened.', ask: 'What do you do?', choices: [
      { t: 'Truck stays put. Send a mobile tech per procedure, open a work order now, and make sure the repair is certified on the DVIR before it moves (49 CFR 396.11(a)(3)).', best: true, fb: 'Repair first, certify the repair, then drive: that is what the rule requires.' },
      { t: 'Let the driver run the 20 miles back to the yard empty, since it builds air.', fb: 'A system losing 20 psi a minute can fail on the road, loaded or empty (49 CFR 396.7).' },
      { t: 'Mark the DVIR "repair unnecessary" so the truck can go.', fb: 'That certifies something false about brakes. It\'s a serious violation and puts the driver at risk.' }
    ], note: 'Truck held at the customer dock. Mobile tech sent; work order opened. Repair to be certified on the DVIR before the truck moves (49 CFR 396.11(a)(3)).' },
    updates: [
      { kind: 'call', time: '10:05', clip: { id: 'maint-dvir-3', voice: 'a', who: 'Mobile tech', lines: [
        'Found it. A cracked air line fitting behind the cab, and the air dryer\'s purge valve is stuck.',
        'I can do both right here. Four eighty for the two.',
        'You want me to do both, or just the fitting?'
      ] }, ask: 'What do you do?', choices: [
        { t: 'Approve both ($480, inside your limit), and ask the tech to write what was repaired on the work order so the DVIR repair can be certified.', best: true, fb: 'Both are part of the air system. The tech\'s written repair is what the certification on the DVIR rests on.' },
        { t: 'Just the fitting, to save money.', fb: 'A stuck purge valve lets water into the air system and causes the next failure. Saving a little now costs more later.' },
        { t: 'Tell the driver to sign off the repair on the DVIR.', fb: 'The carrier or its agent certifies the repair, not the driver (49 CFR 396.11(a)(3)).' }
      ], note: '10:05 Tech found a cracked air fitting and a stuck air dryer purge valve: both approved by me, $480. Tech to document the repair on the work order for DVIR certification.' },
      { kind: 'wo', time: '11:25', who: 'Work order comment · Mobile tech', text: 'Repairs complete 11:20. Air system holds pressure, no leak. Note: DVIR entries from Monday and Tuesday were never turned into work orders.', ask: 'What do you do?', choices: [
        { t: 'Certify the repair on the DVIR per procedure, tell the driver the truck may go, and flag the missed DVIRs to the maintenance manager as a process gap, without naming anyone to blame.', best: true, fb: 'The truck is legal again, and the real problem (DVIRs nobody reads) goes to the person who can fix the process.' },
        { t: 'Find out who missed the DVIRs and write them up.', fb: 'Blame first teaches people to hide mistakes. Fix how DVIRs get read, then look at people if needed.' },
        { t: 'Nothing more. It\'s fixed now.', fb: 'The next DVIR defect will be missed the same way.' }
      ], note: '11:25 Repair complete, air system holds. Repair certified on the DVIR; driver cleared to go. Missed DVIRs (Mon, Tue) flagged to the maintenance manager as a process gap.' }
    ]
  },
  {
    id: 'safety-oos', dept: 'safety', title: 'Out of service at the inspection', cat: 'Roadside inspection', level: 'Beginner', time: '19:20',
    start: '19:20  T-1407. Truck placed out of service at a roadside inspection: brakes out of adjustment.',
    brief: 'Evening, safety desk, 19:20. In this practice company you may approve up to $500 for roadside repairs; above that goes to the safety manager.',
    call: { id: 'safety-oos-1', voice: 'a', who: 'Driver · T-1407', lines: [
      'They put me out of service! At the scale. Out of service!',
      'Brakes out of adjustment. Two of them. That\'s the shop\'s fault, they just did my PM last week!',
      'The officer\'s still here writing it up. I\'ve got frozen chicken on, the reefer\'s running.',
      'Can I just… can I just drive it to a shop down the road? It\'s two miles.'
    ] },
    calm: { ask: 'The driver wants to drive two miles to a shop. What do you say?', choices: [
      { t: 'I get it, this is stressful. Don\'t move the truck: it can\'t be driven until the out-of-service repairs are done. We\'ll bring the repair to you. Are you parked safely at the scale?', best: true, fb: 'A truck marked out of service may not be driven at all, not even two miles, until the repairs are done (49 CFR 396.9(c)(2)).' },
      { t: 'Two miles is fine, just go slowly.', fb: 'Driving an out-of-service truck is a serious violation for the driver and the company (49 CFR 396.9(c)(2)), and the officer may still be watching.' },
      { t: 'What did you do to the brakes?', fb: 'Blame now gets you nothing. Brakes going out of adjustment usually needs a look at the parts, not the driver.' }
    ], reply: 'Yeah, I\'m parked at the scale. The officer says I can\'t move it anyway.', note: 'Truck placed out of service at the scale: brakes out of adjustment. Driver says: "The shop just did my PM last week." Truck parked at the scale; driver told not to move it.' },
    missing: { ask: 'What do you still need? Select all that apply.', options: [
      { t: 'A photo or copy of the inspection report', correct: true, why: 'It lists exactly what must be fixed, and the company must answer it.' },
      { t: 'Which brakes, on which axles', correct: true, why: 'So the tech brings the right parts.' },
      { t: 'Any driver violations on the report', correct: true, why: 'Hours or paperwork problems are a separate safety issue.' },
      { t: 'Which scale, on which road', correct: true, why: 'For the mobile tech.' },
      { t: 'What the officer thinks of your company', correct: false, why: 'Not useful.' },
      { t: 'The driver\'s inspections from years ago', correct: false, why: 'Not needed tonight.' }
    ] },
    answer: { id: 'safety-oos-2', voice: 'a', who: 'Driver · T-1407', lines: [
      'It\'s the eastbound scale on I-80. Mile marker 310.',
      'Axle three. Both sides. Out of adjustment.',
      'No driver violations. Just the brakes. Just the brakes!',
      'I\'m sending you a picture of the report now.'
    ] },
    report: [
      { label: 'Location', need: [['80'], ['310']], show: 'I-80 eastbound scale, mile marker 310' },
      { label: 'Defect', need: [['3']], show: 'Axle 3, both sides, brakes out of adjustment' },
      { label: 'Driver violations', need: [['no', 'none']], show: 'None' },
      { label: 'Load', need: [['chicken', 'frozen', 'reefer']], show: 'Frozen chicken, reefer running' }
    ],
    decide: { context: 'A mobile brake service can come to the scale in about 90 minutes for $390.', ask: 'What do you do?', choices: [
      { t: 'Approve the mobile repair at the scale, tell dispatch about the delay, keep an eye on the reefer, and send the inspection report to the safety team.', best: true, fb: 'Inside your limit, done where the truck stands. The report starts a 15-day clock to certify the repairs and return it (49 CFR 396.9(d)(3)).' },
      { t: 'Send an ordinary tow truck to pull it to a shop on its wheels.', fb: 'Towing counts as operating an out-of-service truck unless it is lifted by a crane or hoist (49 CFR 396.9(c)(2)). A mobile repair is simpler.' },
      { t: 'Leave it until tomorrow; the report can wait.', fb: 'A frozen load sits on a scale overnight, and the 15-day clock is already running.' }
    ], note: 'Mobile brake service approved by me, $390, about 90 min. Dispatch told. Inspection report sent to safety (corrections certified within 15 days, 49 CFR 396.9(d)(3)).' },
    updates: [
      { kind: 'call', time: '21:00', clip: { id: 'safety-oos-3', voice: 'c', who: 'Mobile brake tech', lines: [
        'I adjusted axle three, both sides. They\'re in spec now.',
        'But the right slack adjuster is worn. It\'s why it keeps going out. It should be replaced.',
        'That\'s another two ten, and I\'ve got the part on the truck.'
      ] }, ask: 'The total would be $600. What do you do?', choices: [
        { t: 'Call the safety manager for the extra $210 and recommend yes: a worn automatic slack adjuster will let the brake go out of adjustment again.', best: true, fb: 'Over your limit, so it goes up, with your reason. Adjusting alone treats the symptom; the worn part is the cause.' },
        { t: 'Skip it. The brakes are in spec now.', fb: 'In spec tonight, out of adjustment again next week, maybe at the next inspection.' },
        { t: 'Approve it yourself. It\'s only $100 over.', fb: '"Only a little over" is still over your authority.' }
      ], note: '21:00 Brakes adjusted; right slack adjuster on axle 3 worn. Extra $210 (total $600, over limit): safety manager called, replacement recommended.' },
      { kind: 'wo', time: '22:10', who: 'Work order comment · Mobile brake tech', text: 'Slack adjuster replaced, axle 3 adjusted both sides. Officer re-checked and released the out-of-service order 21:55. Copy of the inspection report and invoice attached.', ask: 'What do you do?', choices: [
        { t: 'Send the report and invoice to safety so the repairs can be certified within 15 days, and ask maintenance to review brake adjustment at the PM done last week.', best: true, fb: 'Certifying the repairs within 15 days closes the inspection properly (49 CFR 396.9(d)(3)); the report goes back only if the state asks. The PM question goes to the people who can check it, as a question, not an accusation.' },
        { t: 'Bin the report now that the truck is released.', fb: 'The company must certify the repairs within 15 days and keep a copy for 12 months. Losing it creates a second violation.' },
        { t: 'Tell the shop the PM was botched and refuse to pay for it.', fb: 'You don\'t know that yet. Ask maintenance to review it, with the report.' }
      ], note: '22:10 Slack adjuster replaced; out-of-service order released 21:55. Report and invoice sent to safety to certify the repairs within 15 days. Maintenance asked to review brake adjustment at last week\'s PM.' }
    ]
  },
  {
    id: 'safety-crash', dept: 'safety', title: 'They cut me off', cat: 'Crash', level: 'Advanced', time: '17:35',
    start: '17:35  T-3320. Driver reported a crash with a car; the other driver was taken to hospital.',
    brief: 'Evening, safety desk, 17:35. You report to the safety manager, who decides on testing and follow-up.',
    call: { id: 'safety-crash-1', voice: 'c', who: 'Driver · T-3320', lines: [
      'I got hit. Well, they hit me. A car cut right in front of me and slammed on the brakes.',
      'Not my fault, I swear. Put that down. Put that down!',
      'The other driver\'s yelling at me. There\'s an ambulance here, they\'re looking at… at the lady in the car.',
      'The cops are here. Do I… do I have to do a drug test? What do I say to the cops?'
    ] },
    calm: { ask: 'The driver is shaken and asking what to say. What do you say?', choices: [
      { t: 'Are you hurt? Stay calm, be polite and answer the police honestly. Don\'t argue about fault with the other driver; I\'ll write down your account. Safety will tell you about any testing.', best: true, fb: 'Injury first, then keep things from getting worse at the scene. Honest answers to police, no arguing fault, and testing questions go to safety, who decide.' },
      { t: 'Don\'t say anything to the police.', fb: 'Telling a driver not to cooperate with police is not your role and can make everything worse.' },
      { t: 'Tell the police it was their fault, so it\'s on record.', fb: 'The driver\'s account matters, but arguing fault at the scene escalates it. Fault is decided later, from evidence.' }
    ], reply: 'I\'m not hurt. OK. OK, I\'ll stay calm.', note: 'Driver unhurt. Car cut in and braked, per the driver: "Not my fault, I swear." Other driver being treated by ambulance crew. Police on scene. Driver told to answer police honestly and not argue fault.' },
    missing: { ask: 'What do you need to know right now? Select all that apply.', options: [
      { t: 'Is the injured person being taken to hospital?', correct: true, why: 'Treatment away from the scene makes it an accident under the rules (49 CFR 390.5) and can trigger testing.' },
      { t: 'Did the driver get a citation?', correct: true, why: 'With an injury treated away from the scene, a citation triggers post-accident testing (49 CFR 382.303).' },
      { t: 'Can the truck be driven, or does it need a tow?', correct: true, why: 'A tow-away also counts toward the accident definition.' },
      { t: 'The exact location', correct: true, why: 'For the report and anyone you send.' },
      { t: 'Who was at fault', correct: false, why: 'Not something to settle on this call. Record the driver\'s account instead.' },
      { t: 'The driver\'s past crashes', correct: false, why: 'Safety can look at the file later.' }
    ] },
    answer: { id: 'safety-crash-2', voice: 'c', who: 'Driver · T-3320', lines: [
      'We\'re on Route 30, westbound, by the… the Pine Street light.',
      'They\'re putting her in the ambulance. Taking her to the hospital.',
      'The cop gave me a ticket. Following too close. That\'s… that\'s not fair!',
      'The truck\'s fine. Bumper\'s scratched. I can drive it.'
    ] },
    report: [
      { label: 'Location', need: [['30']], show: 'Route 30 westbound at Pine Street' },
      { label: 'Injury', need: [['hospital', 'ambulance']], show: 'Other driver taken to hospital by ambulance' },
      { label: 'Citation', need: [['ticket', 'citation', 'follow']], show: 'Citation: following too closely' },
      { label: 'Truck condition', need: [['scratch', 'drivable', 'fine', 'drive']], show: 'Drivable, bumper scratched' }
    ],
    decide: { context: 'Someone was taken for treatment away from the scene, and the driver got a citation for a moving violation.', ask: 'What do you do?', choices: [
      { t: 'Call the safety manager now: this is an accident under 49 CFR 390.5, and with the citation, post-accident alcohol testing is due within 8 hours and drug testing within 32 (49 CFR 382.303).', best: true, fb: 'The clocks started at the crash. Safety arranges the tests and decides when the driver drives again; they can only do that if they hear now.' },
      { t: 'No testing needed: the truck isn\'t even damaged.', fb: 'Testing here is triggered by the injury treated away from the scene plus the citation, not by truck damage (49 CFR 382.303).' },
      { t: 'Wait for the police report next week, then tell safety.', fb: 'The alcohol test window closes 8 hours after the crash.' }
    ], note: 'Accident (49 CFR 390.5): injury treated away from the scene; driver cited for following too closely. Safety manager called at once: post-accident alcohol test within 8 h, drug test within 32 h (49 CFR 382.303).' },
    updates: [
      { kind: 'call', time: '19:10', clip: { id: 'safety-crash-3', voice: 'c', who: 'Driver · T-3320', lines: [
        'Safety says I have to go to a clinic for a test tonight. The clinic\'s an hour away.',
        'I\'m not going. I\'m not going! It wasn\'t my fault!',
        'Why should I get tested when she cut me off?'
      ] }, ask: 'The driver refuses the test. What do you say?', choices: [
        { t: 'I hear you, and your account is in the report. But fault doesn\'t decide testing: the injury and the citation do. Refusing a required test is a violation in itself and takes you off driving. Please go; safety will arrange the ride.', best: true, fb: 'A driver may not refuse a required post-accident test, and a driver who refuses may not keep driving (49 CFR 382.211). Saying it calmly, with the reason, gives the best chance they go.' },
        { t: 'Fine, skip it. I\'ll tell safety you were too upset.', fb: 'Covering a refusal makes it worse for everyone. It\'s still a refusal (49 CFR 382.211).' },
        { t: 'If you don\'t go, you\'re fired.', fb: 'Threats aren\'t yours to make and they push a shaken driver further away. State the rule and the consequence plainly.' }
      ], note: '19:10 Driver initially refused to go for the post-accident test ("It wasn\'t my fault"). Told testing is triggered by the injury and citation, and refusal is a violation (49 CFR 382.211). Safety arranging transport.' },
      { kind: 'wo', time: '21:30', who: 'Safety manager note', text: 'Alcohol and drug tests collected 20:40. Dash camera video saved from 17:20 to 17:45. Police report number 24-118. Driver off duty until safety review tomorrow.', ask: 'What goes in your handover?', choices: [
        { t: 'Facts and times: crash time, the injury, the citation, test collection time, video saved, report number, the driver\'s account in quotes. No judgement on fault.', best: true, fb: 'Times matter in an accident file: they show the test windows were met. The video, not your note, will show what happened.' },
        { t: '"Driver at fault: following too closely."', fb: 'A citation is not a finding of fault, and it\'s not your conclusion to write.' },
        { t: 'Leave out the refusal at first, since the driver went in the end.', fb: 'Safety needs the full picture. Record what happened, plainly.' }
      ], note: '21:30 Tests collected 20:40 (within 8 h). Dash camera video saved 17:20 to 17:45. Police report 24-118. Driver off duty until safety review. Driver\'s account: "A car cut right in front of me and slammed on the brakes."' }
    ]
  },
  {
    id: 'safety-medcard', dept: 'safety', title: 'My medical card expired yesterday', cat: 'Driver qualification', level: 'Beginner', time: '11:10',
    start: '11:10  Driver of T-2257 reported the medical certificate expired yesterday; two deliveries left today.',
    brief: 'Day shift, safety desk, 11:10.',
    call: { id: 'safety-medcard-1', voice: 'a', who: 'Driver · T-2257', lines: [
      'Hey, so… uh, this is kind of a thing.',
      'My medical card expired. Yesterday. I forgot, OK? I\'ve been busy. You guys keep me on the road!',
      'I\'ve got two more drops today. I\'ll do the physical Monday, I promise. Nobody\'s going to check.',
      'Can you just… let it slide? Just this once?'
    ] },
    calm: { ask: 'The driver asks you to let it slide. What do you say?', choices: [
      { t: 'Thanks for telling me straight away, that\'s the right call. I can\'t let it slide: without a current medical certificate you can\'t drive a truck. Let\'s get you sorted. Where are you now?', best: true, fb: 'A driver may not drive a commercial truck without a current medical certificate (49 CFR 391.41). Thanking the driver for owning up makes the next driver call too.' },
      { t: 'Finish the drops. Nobody checks on a weekday afternoon.', fb: 'The company may not permit it, and a crash with an expired card is a disaster for the driver and the company.' },
      { t: 'You should have known. That\'s a write-up.', fb: 'Punishing the honest call teaches drivers to stay quiet next time.' }
    ], reply: 'Yeah. OK. I figured you\'d say that.', note: 'Driver reports the medical certificate expired yesterday. Told they may not drive until re-certified (49 CFR 391.41). Two deliveries left today.' },
    missing: { ask: 'What do you need to solve this today? Select all that apply.', options: [
      { t: 'Where the truck is, and is it parked safely', correct: true, why: 'It isn\'t moving until this is fixed.' },
      { t: 'The two deliveries and their times', correct: true, why: 'Dispatch must move them or send another driver.' },
      { t: 'Whether a clinic nearby does DOT physicals today', correct: true, why: 'The fastest way back on the road.' },
      { t: 'The trailer number', correct: true, why: 'For dispatch if another driver takes the load.' },
      { t: 'How many times the driver forgot before', correct: false, why: 'Not today\'s problem.' },
      { t: 'The driver\'s own doctor\'s name', correct: false, why: 'A DOT physical needs a certified medical examiner, not the family doctor.' }
    ] },
    answer: { id: 'safety-medcard-2', voice: 'a', who: 'Driver · T-2257', lines: [
      'I\'m parked at the shipper in Columbus. It\'s safe.',
      'Two drops. One at two o\'clock, one at four.',
      'There\'s a clinic like ten minutes away that does DOT physicals. Walk-ins, I think. I think.',
      'The trailer is TR-5108.'
    ] },
    report: [
      { label: 'Where the truck is', need: [['columbus', 'shipper']], show: 'Parked at the shipper, Columbus' },
      { label: 'Delivery times', need: [['2', '14'], ['4', '16']], show: '14:00 and 16:00' },
      { label: 'Nearest DOT clinic', need: [['10', 'ten', 'clinic']], show: 'About 10 minutes away, walk-ins' },
      { label: 'Trailer number', need: [['5108']], show: 'TR-5108' }
    ],
    decide: { context: 'The clinic is 10 minutes away by car.', ask: 'What do you do?', choices: [
      { t: 'The truck stays parked. The driver gets to the clinic by taxi or rideshare per procedure; dispatch moves the 14:00 and 16:00 drops or sends another driver; the safety team is told.', best: true, fb: 'Nobody drives the truck until the certificate is current. Dispatch gets the most time possible to save the deliveries.' },
      { t: 'Let the driver take the truck to the clinic, since it\'s close.', fb: 'Driving the truck ten minutes is still driving a commercial vehicle without a current certificate (49 CFR 391.41).' },
      { t: 'Run the drops today and fix the paperwork on Monday.', fb: 'It\'s not paperwork: the driver isn\'t qualified to drive until re-certified.' }
    ], note: 'Truck parked at the shipper. Driver going to the DOT clinic by taxi per procedure. Dispatch told: 14:00 and 16:00 drops need a new time or another driver. Safety team told.' },
    updates: [
      { kind: 'call', time: '13:30', clip: { id: 'safety-medcard-3', voice: 'a', who: 'Driver · T-2257', lines: [
        'OK. Clinic says I passed! They gave me a new card.',
        'So… can I go now? Can I go?',
        'I could still make the four o\'clock.'
      ] }, ask: 'What do you say?', choices: [
        { t: 'Great news. Send me a photo of the new certificate. Once safety confirms it\'s in your file, you can go, and I\'ll call dispatch about the four o\'clock.', best: true, fb: 'The company has to see and file the new certificate before it lets the driver drive. A photo takes a minute.' },
        { t: 'Yes, go now. No need to send anything.', fb: 'Nobody at the company has seen the certificate. Check first, then release.' },
        { t: 'Wait until Monday so we have the original.', fb: 'A copy is enough to check and file the certificate now. Waiting costs a load for nothing.' }
      ], note: '13:30 Driver passed the DOT physical; photo of the new certificate requested for safety to file before release. Dispatch updated about the 16:00 drop.' },
      { kind: 'wo', time: '13:55', who: 'Safety file note', text: 'New medical certificate uploaded 13:50, valid 24 months. Driver released. Note: 6 other drivers\' certificates expire within the next 30 days.', ask: 'What do you do?', choices: [
        { t: 'Confirm the release to the driver and dispatch, and send the list of 6 expiring certificates to the safety manager so reminders go out now.', best: true, fb: 'Medical certificates must be renewed at least every 24 months (49 CFR 391.45). Six reminders today prevent six calls like this one.' },
        { t: 'Leave the list. It\'s not your job.', fb: 'You found the next six problems before they happened. Passing it on is the job.' },
        { t: 'Call the 6 drivers and tell them to stop driving.', fb: 'Their certificates are still valid. They need a reminder, not a stop.' }
      ], note: '13:55 New certificate filed (valid 24 months); driver released. Six certificates expiring within 30 days sent to the safety manager for reminders.' }
    ]
  }
);
