/* ===========================================================================
   FINAL EXAM VARIANTS — After-Hours (Beginner, Advanced, Expert).
   Picked at random per attempt. Every case has one fictional document step.
   Fleets, vendors, people and numbers are invented for training.
   =========================================================================== */
EXAMS.afterhours.variants = [
  {
    caseTitle: 'The parking lot crash',
    intro: 'Saturday, 23:20. A driver calls after backing into a parked car at a truck stop. Work the call. 75% is required to pass.',
    caseFile: [['Case', '#AH-6120'], ['Received', '23:20'], ['Channel', 'Driver phone call']],
    steps: [
      { label: 'First', title: 'Ask the first questions',
        blocks: [{ dialog: [['Driver', 'It\'s Tomas in nine-oh-four. I backed into a parked car at the truck stop. Nobody was in it. My heart is pounding.']] }],
        exercise: { type: 'multi', prompt: 'What do you ask first? Select all that apply.', options: [
          { text: 'Are you hurt? Is anyone else hurt?', correct: true, why: 'People first, even in a low-speed crash.' },
          { text: 'Is the truck parked safely now, with the brakes set and hazards on?', correct: true, why: 'Prevents a second incident while the driver deals with the first.' },
          { text: 'Is anything leaking from either vehicle?', correct: true, why: 'Fuel or fluid leaks are a fire and slip risk and change who needs to come.' },
          { text: 'Can you just leave a note and keep going?', correct: false, why: 'Leaving a note may be allowed in some places, but company policy and the law usually need a police report or the property owner informed. Get the facts first.' },
          { text: 'Whose fault was it?', correct: false, why: 'Fault is decided later. Drivers should not admit or argue fault at the scene.' }
        ] },
        reveal: [['Injuries', 'None'], ['Leaks', 'None'], ['Unit', 'T-904, parked']] },
      { label: 'Scene', title: 'Guide the driver at the scene',
        exercise: { type: 'choose', prompt: 'What do you tell the driver to do next?', options: [
          { text: 'Take photos of both vehicles and the area, find the car owner through the truck stop staff, call local police for a report, and do not discuss fault', correct: true, why: 'Photos and a police report protect everyone. Staff can page the owner. Fault talk at the scene can hurt the company in a claim.' },
          { text: 'Pull forward and leave before anyone notices', correct: false, why: 'Leaving the scene of a crash with damage can be a crime.' },
          { text: 'Offer the owner cash to settle it', correct: false, why: 'Private deals undo the insurance process and can be seen as admitting fault.' },
          { text: 'Wait in the cab and do nothing until morning', correct: false, why: 'The car owner and police need to be contacted while everyone is there.' }
        ] },
        reveal: [['Police', 'Called 23:31'], ['Photos', '12 sent']] },
      { label: 'Form', title: 'Fill the case from the exchange form',
        blocks: [{ p: 'The officer gives the driver an information exchange slip. The driver sends a photo.' },
          { doc: { kind: 'Information exchange', vendor: 'Local police department (sample)', vendorSub: 'Driver exchange slip · fictional', no: 'Incident 24-118803',
            meta: [['Date / time', 'Saturday 23:15'], ['Location', 'Truck stop lot, I-70 exit 104'], ['Officer', 'Badge 2271']],
            table: { head: ['Party', 'Vehicle', 'Insurance'], rows: [
              { cells: ['Your driver', 'T-904, tractor', 'Fleet policy on file'] },
              { cells: ['Car owner', 'Gray sedan, plate ending 6TR', 'Policy ending 0912'] }
            ] },
            blocks: [{ t: 'Officer note', text: 'Property damage only. No injuries. No citation issued.' }] } }],
        exercise: { type: 'extract', sourceLabel: 'Exchange slip', source: 'Incident: 24-118803\nTime: Sat 23:15\nLocation: truck stop lot, I-70 exit 104\nOther vehicle: gray sedan, plate ending 6TR\nNote: property damage only, no injuries, no citation',
          fields: [
            { label: 'Police incident number', accept: ['24-118803', '24118803'] },
            { label: 'Other vehicle plate (ending)', accept: ['6tr'] },
            { label: 'Injuries? (yes/no)', accept: ['no'] },
            { label: 'Citation issued? (yes/no)', accept: ['no'] }
          ] },
        reveal: [['Police no.', '24-118803'], ['Type', 'Property damage only']] },
      { label: 'Tell', title: 'Decide who to wake up',
        exercise: { type: 'choose', prompt: 'Who do you notify tonight?', options: [
          { text: 'The on-call safety contact now with the facts, and leave a full note for the day team and insurance in the morning', correct: true, why: 'Safety needs to know about any crash quickly and decides on testing and claims. Property-only damage with no injuries does not need everyone woken up.' },
          { text: 'The company owner at home', correct: false, why: 'Skips the escalation path. Safety on call handles crashes.' },
          { text: 'Nobody; it was minor', correct: false, why: 'All crashes must be reported. Small ones still become claims.' },
          { text: 'The customer on tomorrow\'s load', correct: false, why: 'Only needed if the load is delayed, and that is not known yet.' }
        ] },
        reveal: [['Safety on call', 'Informed 23:48']] },
      { label: 'Hand-off', title: 'Write the hand-off note',
        exercise: { type: 'choose', prompt: 'Which hand-off note is best?', options: [
          { text: '"23:15 T-904 (Tomas) backed into parked sedan, truck stop I-70 exit 104. No injuries, no leaks, no citation. Police incident 24-118803. 12 photos in case. Owner contacted via store staff. Safety on call informed 23:48. Day team: open insurance claim; check T-904 for damage before next dispatch."', correct: true, why: 'All the facts in time order, with the open actions for the day team. Nothing to chase.' },
          { text: '"Tomas hit a car. Police came. Call Tomas tomorrow."', correct: false, why: 'Missing the incident number, location, photos, who was told and what to do next.' },
          { text: '"Tomas needs more backing training."', correct: false, why: 'Maybe later, after review. It is not the hand-off.' },
          { text: '"See photos."', correct: false, why: 'Photos do not tell the day team what happened or what is left to do.' }
        ] } }
    ]
  },
  {
    caseTitle: 'The reefer alarm',
    intro: 'Sunday, 02:05. The trailer tracking system flags a reefer alarm on a loaded trailer of ice cream. Work it. 75% is required to pass.',
    caseFile: [['Case', '#AH-6188'], ['Trailer', 'RF-340, ice cream, set -10°F'], ['Delivery', 'Sunday 08:00']],
    steps: [
      { label: 'Alarm', title: 'Read the reefer alert',
        blocks: [{ doc: { kind: 'Reefer alert', vendor: 'Trailer tracking portal', vendorSub: 'Alert detail · fictional', no: 'RF-340',
          meta: [['Set point', '-10°F'], ['Return air', '2°F'], ['Unit status', 'Shut down'], ['Fuel level', '3%']],
          table: { head: ['Time', 'Return air', 'Event'], rows: [
            { cells: ['00:30', '-10°F', 'Running'] },
            { cells: ['01:15', '-9°F', 'Low fuel warning'] },
            { cells: ['01:40', '-6°F', 'Unit shut down: low fuel'] },
            { cells: ['02:05', '2°F', 'High temp alarm'] }
          ] } } }],
        exercise: { type: 'extract', sourceLabel: 'RF-340 alert', source: 'Set point: -10°F\nNow: 2°F\nUnit: shut down at 01:40, low fuel\nFuel: 3%',
          fields: [
            { label: 'Why did the unit stop?', accept: ['fuel'] },
            { label: 'Degrees above set point now', accept: ['12'] },
            { label: 'Time the unit shut down', accept: ['01:40', '1:40'] }
          ] },
        reveal: [['Cause', 'Reefer out of fuel'], ['Temp', '2°F, rising']] },
      { label: 'Driver', title: 'Call the driver',
        blocks: [{ dialog: [['Driver', 'I\'m asleep at a rest area. The reefer stopped? I fueled the truck but forgot the reefer tank.']] }],
        exercise: { type: 'choose', prompt: 'What do you ask the driver to do?', options: [
          { text: 'If your hours allow, drive to the nearest open truck stop with diesel (8 miles), fuel the reefer tank, restart the unit and confirm it is cooling, then go back to rest', correct: true, why: 'The fastest fix, and every minute the box warms risks the load. Driving counts against the driver\'s hours and breaks their rest period, so check the hours first and tell dispatch the restart time may move.' },
          { text: 'Go back to sleep and fuel it in the morning', correct: false, why: 'Ice cream warming for six hours will be rejected or ruined.' },
          { text: 'Open the doors to check the product', correct: false, why: 'Lets cold out and warm in. The temperature reading is enough for now.' },
          { text: 'Call a mobile fuel service and wait for it at the rest area', correct: false, why: 'Usually slower and more expensive than an 8-mile drive. It is the fallback if the driver has no driving hours left.' }
        ] },
        reveal: [['Driver', 'Fueling, ETA 02:25']] },
      { label: 'Check', title: 'Check the recovery',
        blocks: [{ p: '02:40: unit running, return air 0°F and dropping.' }],
        exercise: { type: 'choose', prompt: 'What else do you do?', options: [
          { text: 'Keep watching the temperature until it is back near -10°F, and tell the on-call operations contact so the customer can be told before delivery if needed', correct: true, why: 'The customer may check the download at the dock. Telling them first, with the full record, keeps trust and avoids a surprise rejection.' },
          { text: 'Close the case; it is running', correct: false, why: 'The box is still far from set point, and the customer may need to know about the excursion.' },
          { text: 'Ask the driver to set it colder to catch up faster', correct: false, why: 'Changing the set point does not cool faster and can freeze-damage some products. Keep the set point the shipper gave.' },
          { text: 'Delete the alert so it does not show up', correct: false, why: 'Hiding a temperature record is dishonest and can turn a small issue into a big claim.' }
        ] } },
      { label: 'Record', title: 'Record the facts',
        exercise: { type: 'multi', prompt: 'What goes in the case note? Select all that apply.', options: [
          { text: 'Times: low fuel warning, shutdown, restart', correct: true, why: 'Shows how long the product was without cooling.' },
          { text: 'Highest temperature reached and when it returned to range', correct: true, why: 'The customer and claims team will ask for both.' },
          { text: 'Who was told and when', correct: true, why: 'Shows the issue was handled and escalated properly.' },
          { text: 'That the driver is careless', correct: false, why: 'An opinion. Record the fact: the reefer tank was not fueled.' }
        ] } },
      { label: 'Fix', title: 'Suggest a fix',
        exercise: { type: 'choose', prompt: 'What would prevent this best?', options: [
          { text: 'Set a low-fuel alert on reefers at 25% that goes to the driver and the night desk, and add "reefer tank" to the fueling checklist', correct: true, why: 'This alarm only came at 3%. An earlier alert gives hours to fix it instead of minutes.' },
          { text: 'Fuel every reefer at the terminal only', correct: false, why: 'Trucks are on the road for days. Not practical.' },
          { text: 'Tell drivers to try harder', correct: false, why: 'Not a system change. People forget; alerts help.' },
          { text: 'Stop hauling frozen loads', correct: false, why: 'Gives up the business instead of fixing a simple gap.' }
        ] } }
    ]
  }
];

EXAMS.afhadvanced.variants = [
  {
    caseTitle: 'The ice night',
    intro: 'Tuesday night. Freezing rain moves across your network. Roads close and drivers need decisions. Run the night desk. 75% is required to pass.',
    caseFile: [['Desk', 'Night operations'], ['Trucks moving', '22'], ['Weather', 'Freezing rain warning']],
    steps: [
      { label: 'Board', title: 'Read the road status board',
        blocks: [{ doc: { kind: 'Road status board', vendor: 'Night desk board', vendorSub: 'Built from state travel sites · fictional', no: '22:00',
          table: { head: ['Truck', 'Road', 'State status', 'Driver hours left'], rows: [
            { cells: ['T-1102', 'I-40 near mile 280', 'Closed both ways', '5 h'] },
            { cells: ['T-1110', 'US-412', 'Ice, no closure', '1.5 h'] },
            { cells: ['T-1125', 'I-44', 'Open, wet', '8 h'] },
            { cells: ['T-1131', 'Mountain pass, SR-9', 'Chains required', '6 h'] }
          ] } } }],
        exercise: { type: 'classify', prompt: 'What do you tell each driver?', categories: ['Park now in a safe place', 'Continue with care and check in'], items: [
          { text: 'T-1102: road closed', answer: 'Park now in a safe place', why: 'A closure means no way through. Find safe parking off the highway.' },
          { text: 'T-1110: ice and only 1.5 h left', answer: 'Park now in a safe place', why: 'Ice plus little time left means a rushed search for parking later. Stop early while spots exist.' },
          { text: 'T-1125: road open and wet', answer: 'Continue with care and check in', why: 'Open road, plenty of hours. Slower speed and a check-in plan.' },
          { text: 'T-1131: chains required on the pass, truck has no chains', answer: 'Park now in a safe place', why: 'Without chains the truck cannot legally or safely go over. Wait or re-route.' }
        ] } },
      { label: 'Cold', title: 'Keep parked drivers safe',
        exercise: { type: 'multi', prompt: 'What do you remind drivers parked in snow and ice? Select all that apply.', options: [
          { text: 'If idling for heat, keep snow clear of the exhaust so fumes do not enter the cab', correct: true, why: 'Blocked exhaust can push carbon monoxide into the sleeper. It is deadly and has no smell.' },
          { text: 'Keep water, food and a charged phone ready', correct: true, why: 'Closures can last many hours.' },
          { text: 'Check in with the desk at set times', correct: true, why: 'If a driver goes quiet, you know quickly to check on them.' },
          { text: 'Leave the truck running in gear to stay ready', correct: false, why: 'Unsafe. Parking brake set, out of gear.' }
        ] } },
      { label: 'Customers', title: 'Tell customers',
        exercise: { type: 'choose', prompt: 'Four loads will be late. What do you do tonight?', options: [
          { text: 'Email each customer the reason, the truck\'s safe position and a new ETA window, and flag the list for the day team to call at 07:00', correct: true, why: 'Customers plan their docks. An honest early notice tonight, followed by a call, saves appointments and trust.' },
          { text: 'Wait until morning; maybe the roads open', correct: false, why: 'Customers lose time to plan. Updates can be changed if roads open.' },
          { text: 'Promise the original times', correct: false, why: 'You cannot control the weather. False promises hurt more later.' },
          { text: 'Tell drivers to push through to stay on time', correct: false, why: 'Never trade safety for a delivery time.' }
        ] } },
      { label: 'Slide', title: 'A truck slides off',
        blocks: [{ dialog: [['T-1125 driver', 'I slid into the ditch at low speed. I\'m okay. Truck is upright, nobody else involved. Still on I-44.']] }],
        exercise: { type: 'order', prompt: 'Put your steps in order.', items: [
          'Confirm the driver is not hurt and is safe from traffic',
          'Ask the driver to put out warning devices if safe and call police if the truck blocks traffic',
          'Call a heavy recovery service that can work in the ice',
          'Tell the on-call safety contact',
          'Update the customer and the board'
        ] } },
      { label: 'Hand-off', title: 'Hand off to the day team',
        exercise: { type: 'choose', prompt: 'What goes at the top of your morning hand-off?', options: [
          { text: 'Open safety items first (T-1125 in a ditch, recovery ETA), then trucks still parked and why, then late loads with customer notices sent', correct: true, why: 'The day team needs the most urgent items first, then the work they must pick up.' },
          { text: 'A list of all 22 trucks in number order', correct: false, why: 'Buries the urgent items.' },
          { text: 'How hard the night was', correct: false, why: 'Feelings matter, but the hand-off is for action.' },
          { text: 'Only the trucks that are moving', correct: false, why: 'Misses the problems the day team must solve.' }
        ] } }
    ]
  },
  {
    caseTitle: 'The dock injury',
    intro: 'Friday, 01:30. A driver slips on ice at a customer dock and hurts a wrist. Run the night desk response. 75% is required to pass.',
    caseFile: [['Case', '#AH-7044'], ['Driver', 'Rae, T-1208'], ['Load', 'Delivered, trailer empty']],
    steps: [
      { label: 'Care', title: 'Care first',
        blocks: [{ dialog: [['Rae', 'I slipped by the dock stairs. My wrist hurts a lot and it\'s swelling. I can walk.']] }],
        exercise: { type: 'choose', prompt: 'What do you do first?', options: [
          { text: 'Tell Rae not to drive, and arrange medical care: urgent care or ER nearby, by taxi or ambulance if needed', correct: true, why: 'A possibly broken wrist makes driving a truck unsafe. Care comes before any load or paperwork.' },
          { text: 'Ask Rae to drive to the next stop and see a doctor there', correct: false, why: 'Driving a heavy truck one-handed with a possible fracture is unsafe.' },
          { text: 'Ask for a written statement first', correct: false, why: 'Statements can wait. Care cannot.' },
          { text: 'Tell Rae to rest in the truck and see how it feels in the morning', correct: false, why: 'Swelling and strong pain need a medical check now.' }
        ] },
        reveal: [['Care', 'Taxi to urgent care, 01:50']] },
      { label: 'Report', title: 'Read the incident form',
        blocks: [{ p: 'Rae fills in the company incident form from urgent care.' },
          { doc: { kind: 'Employee incident report', vendor: 'Your fleet', vendorSub: 'Internal form · fictional', no: 'IR-3391',
            meta: [['Employee', 'Rae, driver, T-1208'], ['Date / time', 'Friday 01:25'], ['Location', 'Customer dock 7, Granite Foods DC']],
            blocks: [
              { t: 'What happened', text: 'Walking down dock stairs to the yard. Ice on the bottom step, no salt. Slipped and landed on left wrist.' },
              { t: 'Witnesses', text: 'Customer dock worker, first name Lee.' },
              { t: 'Treatment', text: 'Urgent care: X-ray, sprain, splint, no driving for 3 days.' }
            ] } }],
        exercise: { type: 'extract', sourceLabel: 'IR-3391', source: 'Time: 01:25 Friday\nLocation: Granite Foods DC, dock 7\nCause: ice on bottom step, no salt\nTreatment: sprain, splint, no driving 3 days\nWitness: dock worker Lee',
          fields: [
            { label: 'Where it happened', accept: ['dock 7', 'granite'] },
            { label: 'Hazard that caused it', accept: ['ice'] },
            { label: 'Days off driving', accept: ['3'] }
          ] },
        reveal: [['Injury', 'Wrist sprain, 3 days no driving']] },
      { label: 'Notify', title: 'Notify the right people',
        exercise: { type: 'multi', prompt: 'Who do you tell tonight or first thing? Select all that apply.', options: [
          { text: 'On-call safety: an injury on duty', correct: true, why: 'Safety owns injury cases and the workers\' compensation report.' },
          { text: 'The customer site contact about the icy stairs', correct: true, why: 'Their hazard could hurt the next person. They also need to record it.' },
          { text: 'Dispatch, so Rae\'s next loads are covered', correct: true, why: 'Rae cannot drive for 3 days; loads need another driver.' },
          { text: 'Rae\'s family, without asking Rae', correct: false, why: 'Rae is an adult who can decide who to tell. Respect privacy.' }
        ] } },
      { label: 'Truck', title: 'Handle the truck',
        exercise: { type: 'choose', prompt: 'T-1208 is at the customer yard with an empty trailer. What do you do?', options: [
          { text: 'Ask the customer if it can stay until a relief driver collects it tomorrow, and arrange the relief driver plus a ride home or hotel for Rae', correct: true, why: 'Keeps the truck safe, keeps Rae off the road and gets the equipment moving again.' },
          { text: 'Ask Rae to drive it back carefully', correct: false, why: 'Medical advice says no driving for 3 days.' },
          { text: 'Leave it and sort it out next week', correct: false, why: 'The customer needs the space, and the truck has work to do.' },
          { text: 'Ask the dock worker to move it', correct: false, why: 'They are not your driver and may not be qualified or insured.' }
        ] } },
      { label: 'Note', title: 'Write the night note',
        exercise: { type: 'choose', prompt: 'Which note do you leave?', options: [
          { text: '"01:25 Rae (T-1208) slipped on ice, dock 7 stairs, Granite Foods. Wrist sprain, splint, no driving 3 days (urgent care). Incident report IR-3391, witness Lee. Safety on call told 02:10, customer told about ice 02:15. T-1208 parked at customer, relief driver needed Fri. Rae at hotel nearby."', correct: true, why: 'Everything the day team needs: what, when, care, documents, who was told and open actions.' },
          { text: '"Rae hurt, at hotel."', correct: false, why: 'No facts for safety, dispatch or the claim.' },
          { text: '"Customer\'s fault, icy stairs."', correct: false, why: 'Fault is decided later. Record the facts.' },
          { text: 'No note; safety will call Rae', correct: false, why: 'The day team will not know the truck and loads need help.' }
        ] } }
    ]
  }
];

EXAMS.afhexpert.variants = [
  {
    caseTitle: 'The 50-minute wait',
    intro: 'Monday review. A critical call waited 50 minutes on Saturday night before anyone acted. Lead the review and fix the process. 75% is required to pass.',
    caseFile: [['Night team', '3 coordinators'], ['Event', 'Saturday 03:10'], ['Outcome', 'Driver safe, but waited 50 min']],
    steps: [
      { label: 'Log', title: 'Read the call log',
        blocks: [{ doc: { kind: 'Night desk call log', vendor: 'Phone system export', vendorSub: 'Saturday · fictional', no: 'Queue: after-hours',
          table: { head: ['Time', 'Caller', 'Handled by', 'Note'], rows: [
            { cells: ['02:58', 'Driver T-1302', 'Coordinator A', 'Fuel card declined, 25 min call'] },
            { cells: ['03:10', 'Driver T-1340', 'Voicemail', '"Smoke from wheel, on shoulder"'] },
            { cells: ['03:12', 'Customer', 'Coordinator B', 'Appointment question, 18 min'] },
            { cells: ['03:45', 'Coordinator C', 'Back from break', 'Hears voicemail'] },
            { cells: ['04:00', 'Driver T-1340', 'Coordinator C', 'Calls back, road service sent'] }
          ] } } }],
        exercise: { type: 'choose', prompt: 'What was the main failure?', options: [
          { text: 'An emergency went to voicemail while all lines were busy with routine calls, and nothing flagged it', correct: true, why: 'The calls ahead of it were not urgent. The system treated a wheel fire risk the same as an appointment question.' },
          { text: 'Coordinator C took a break', correct: false, why: 'Breaks are needed. The process should cover them.' },
          { text: 'The driver should have called 911 instead', correct: false, why: 'If there were flames, yes, but the desk still failed to answer an emergency call.' },
          { text: 'Fuel card calls take too long', correct: false, why: 'Part of the problem, but the core issue is no priority for emergencies.' }
        ] } },
      { label: 'Cause', title: 'Find the causes',
        exercise: { type: 'multi', prompt: 'Which causes do you confirm? Select all that apply.', options: [
          { text: 'No emergency option in the phone menu to jump the queue', correct: true, why: 'An "emergency, press 1" option puts safety calls first.' },
          { text: 'Voicemail was not checked or alerted in real time', correct: true, why: 'A voicemail on a night line must trigger an alert, not wait.' },
          { text: 'Long routine calls had no time limit or call-back option', correct: true, why: 'A 25-minute fuel card call blocks a line. Offering a call-back frees it.' },
          { text: 'The coordinators do not care', correct: false, why: 'No evidence; the system design caused the wait.' }
        ] } },
      { label: 'Fix', title: 'Put the fixes in priority order',
        exercise: { type: 'order', prompt: 'Order the fixes from most to least urgent.', items: [
          'Add an emergency option that rings all coordinators and the on-call manager',
          'Send every after-hours voicemail as an instant alert to all coordinators',
          'Stagger breaks so at least two coordinators are always on the phones',
          'Set a call-back process for routine calls longer than 10 minutes',
          'Review the change after 30 days with the call data'
        ] } },
      { label: 'Measure', title: 'Set the measures',
        exercise: { type: 'choose', prompt: 'Which measure shows the fix works?', options: [
          { text: 'Time from an emergency call to a person answering, every week, with any over 2 minutes reviewed', correct: true, why: 'Directly measures what failed, with a clear limit and a check of every miss.' },
          { text: 'Total calls per night', correct: false, why: 'Measures load, not how fast emergencies are answered.' },
          { text: 'Average length of all calls', correct: false, why: 'Mixes routine and emergency calls; hides the problem.' },
          { text: 'Coordinator happiness survey', correct: false, why: 'Useful, but not a measure of emergency response.' }
        ] } },
      { label: 'Tell', title: 'Tell the team',
        exercise: { type: 'choose', prompt: 'How do you share the review with the night team?', options: [
          { text: 'A short meeting: what happened, that the system failed not the people, the new emergency option and alert, and ask for their ideas', correct: true, why: 'Blame-free reviews get honest reports. The team knows the work best and will spot other gaps.' },
          { text: 'An email naming who was on break', correct: false, why: 'Blame makes people hide problems next time.' },
          { text: 'Say nothing and just change the phone menu', correct: false, why: 'The team needs to know why and how to use it.' },
          { text: 'A written warning to everyone on shift', correct: false, why: 'Punishes people for a design gap.' }
        ] } }
    ]
  },
  {
    caseTitle: 'The on-call roster',
    intro: 'You are asked to fix the after-hours on-call roster. Managers are tired and some calls reach nobody. Build a better plan. 75% is required to pass.',
    caseFile: [['On-call managers', '4'], ['Missed escalations', '6 last month'], ['Complaints', 'Same manager on call 3 weekends in a row']],
    steps: [
      { label: 'Matrix', title: 'Read the escalation sheet',
        blocks: [{ doc: { kind: 'Escalation sheet', vendor: 'After-hours desk', vendorSub: 'Current version · fictional', no: 'Rev 2 (14 months old)',
          table: { head: ['Problem', 'Call', 'Backup'], rows: [
            { cells: ['Crash with injury', 'Safety manager (left the company)', 'None'] },
            { cells: ['Breakdown over $2,500', 'Maintenance manager', 'Fleet manager'] },
            { cells: ['Cargo theft', 'Security lead', 'None'] },
            { cells: ['Customer complaint', 'Operations manager', 'Operations manager'] }
          ] } } }],
        exercise: { type: 'multi', prompt: 'What is wrong with this sheet? Select all that apply.', options: [
          { text: 'It lists a manager who has left the company', correct: true, why: 'Calls for injury crashes go to nobody. The most serious event has the weakest path.' },
          { text: 'Two problems have no backup', correct: true, why: 'If the first person does not answer, the coordinator is stuck.' },
          { text: 'The backup for customer complaints is the same person', correct: true, why: 'That is not a backup.' },
          { text: 'It has a dollar limit for breakdowns', correct: false, why: 'A clear limit is good; it tells coordinators when to escalate.' }
        ] } },
      { label: 'Fix', title: 'Fix the sheet',
        exercise: { type: 'choose', prompt: 'What do you do with the sheet?', options: [
          { text: 'Name a role-based contact and a different backup for every line, use the on-call phone numbers instead of personal ones, and review it monthly', correct: true, why: 'Roles and on-call numbers survive staff changes. A monthly review stops it going stale again.' },
          { text: 'Replace the old name with the new safety manager', correct: false, why: 'Fixes one line, but the same problem will come back next time someone leaves.' },
          { text: 'Tell coordinators to call the owner for anything serious', correct: false, why: 'Overloads one person and skips the experts.' },
          { text: 'Remove the backups; they cause confusion', correct: false, why: 'Without backups, calls reach nobody when the first person is unavailable.' }
        ] } },
      { label: 'Roster', title: 'Build the rotation',
        exercise: { type: 'choose', prompt: 'Four managers share on-call. Which rotation is fairest and safest?', options: [
          { text: 'One week each in turn, so each manager is on call one week in four, with swaps allowed if logged', correct: true, why: 'Spreads the load evenly, gives three weeks off between turns and keeps a clear record of who is on.' },
          { text: 'Whoever volunteers', correct: false, why: 'Leads to the same willing person doing most weekends, which is what happened.' },
          { text: 'The newest manager takes all weekends', correct: false, why: 'Unfair and burns people out.' },
          { text: 'Everyone on call all the time', correct: false, why: 'Means nobody is clearly responsible and nobody gets rest.' }
        ] } },
      { label: 'Rest', title: 'Protect rest',
        exercise: { type: 'choose', prompt: 'A manager is woken three times on a Sunday night. What does the plan say?', options: [
          { text: 'They may start late on Monday, and the week\'s calls are reviewed to find which could have been handled by the desk', correct: true, why: 'Tired managers make poor decisions. Reviewing calls also cuts future wake-ups.' },
          { text: 'Nothing; it is part of the job', correct: false, why: 'Repeated broken sleep leads to mistakes and people leaving.' },
          { text: 'Pay extra and expect a full Monday', correct: false, why: 'Money does not fix fatigue.' },
          { text: 'Turn off the on-call phone after midnight', correct: false, why: 'Emergencies happen at night; that is why on-call exists.' }
        ] } },
      { label: 'Measure', title: 'Measure it',
        exercise: { type: 'choose', prompt: 'Which measures do you report each month?', options: [
          { text: 'Missed escalations, time to reach the on-call manager, calls per on-call night, and how many could have been solved at the desk', correct: true, why: 'Shows if people are reached, how heavy the load is, and where training can reduce wake-ups.' },
          { text: 'Number of managers', correct: false, why: 'Does not show if the roster works.' },
          { text: 'Only the number of calls', correct: false, why: 'Misses whether calls reached someone.' },
          { text: 'Nothing; no complaints means it works', correct: false, why: 'Silence can hide missed calls.' }
        ] } }
    ]
  }
];
