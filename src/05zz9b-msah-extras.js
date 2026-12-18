/* Maintenance & Safety After-Hours department: final exams and flashcards.
   All companies, people, units and numbers are fictional. */
EXAMS.msah = {
  passing: 0.75,
  intro: 'Your first night working alone. Each step is a moment from the shift, from handover to handover. Each step is scored; 75% is required to pass.',
  caseFile: [['Shift', '22:00 to 06:00'], ['Your role', 'Night coordinator (maintenance and safety after-hours)'], ['On call tonight', 'Maintenance team leader; safety on-call'], ['Units', 'T-118, T-214, T-309, TR-610 (fictional)']],
  steps: [
    { label: '22:00', title: 'The handover',
      blocks: [{ msg: { kind: 'note', title: 'Handover', text: 'TR-610: tire service ordered 20:40, ETA 22:00, driver 52 waiting on the shoulder. T-221: at a shop, part due tomorrow 10:00. Call driver 88 at 23:30 with the shop\'s answer.' } }],
      exercise: { type: 'choose', prompt: 'It is 22:05. What do you do first?', options: [
        { text: 'Check whether the TR-610 tire service has arrived', correct: true, why: 'A driver is waiting on a shoulder and the ETA has passed.' },
        { text: 'Call the shop about the T-221 part for tomorrow', correct: false, why: 'Nothing changes on T-221 tonight.' },
        { text: 'Call driver 88 now, so the 23:30 call is out of the way', correct: false, why: 'The shop hasn\'t answered yet; keep the promise at 23:30.' },
        { text: 'Read the full case history of each truck in the fleet', correct: false, why: 'Start with what is happening now.' }
      ] } },
    { label: '22:40', title: 'A new word',
      blocks: [{ dialog: [['Driver', 'T-309 here, empty reefer, I-40 eastbound, mile 142. Got an amber light on the dash.']] }],
      exercise: { type: 'choose', prompt: 'What has the driver told you?', options: [
        { text: 'His refrigerated trailer has no freight; a yellow warning light is on', correct: true, why: 'Reefer = refrigerated trailer; empty = no load; amber = yellow.' },
        { text: 'His trailer\'s cooling unit has run out of fuel near mile 142', correct: false, why: '"Empty" refers to the freight, not fuel.' },
        { text: 'His truck has stopped and a red stop light is on the dashboard', correct: false, why: 'Amber is yellow, and he didn\'t say he stopped.' },
        { text: 'He has dropped his trailer at a customer on I-40 eastbound', correct: false, why: 'He is pulling the trailer, with no freight in it.' }
      ] } },
    { label: '23:10', title: 'Smoke',
      blocks: [{ dialog: [['Driver', 'There\'s smoke coming from under the hood! I\'m going to miss my 06:00 delivery, can you call the customer?']] }],
      exercise: { type: 'choose', prompt: 'What do you say first?', options: [
        { text: 'Are you out of the cab and away from the truck and traffic?', correct: true, why: 'Danger first; the delivery can be replanned.' },
        { text: 'Don\'t worry, I\'ll call the customer about the delivery now', correct: false, why: 'The delivery comes after everyone is safe.' },
        { text: 'What color is the smoke, and which warning lights are on?', correct: false, why: 'Useful, but only once he is safe.' },
        { text: 'Which tractor and trailer numbers are you running tonight?', correct: false, why: 'Details come after safety.' }
      ] } },
    { label: '23:30', title: 'Who to call',
      blocks: [{ msg: { kind: 'note', title: 'Driver call', text: 'Driver of T-118 says a state inspector has just put his truck out of service for a brake problem at a weigh station.' } }],
      exercise: { type: 'choose', prompt: 'Who needs this first?', options: [
        { text: 'The safety on-call contact', correct: true, why: 'Out-of-service orders belong to safety; they will bring in maintenance.' },
        { text: 'The driver\'s dispatcher, to replan his load', correct: false, why: 'Dispatch will need to know, but safety owns the order.' },
        { text: 'The nearest road service, to fix the brakes', correct: false, why: 'The repair follows safety\'s and maintenance\'s decision.' },
        { text: 'Nobody tonight; it can wait for the office', correct: false, why: 'Out-of-service orders need action and reporting now.' }
      ] } },
    { label: '01:15', title: 'A quiet hour',
      blocks: [{ msg: { kind: 'note', title: 'Your list', text: 'Road service for T-214: ETA 01:00, not arrived. Driver 77: off duty and asleep since 23:00; his repair is booked for 09:00. Two case notes half written.' } }],
      exercise: { type: 'choose', prompt: 'What is the best use of the next 20 minutes?', options: [
        { text: 'Call the T-214 vendor, update the driver, then finish notes', correct: true, why: 'Late ETA first, then records while details are fresh.' },
        { text: 'Call driver 77 to confirm his 09:00 repair booking', correct: false, why: 'Let him rest; send a message instead.' },
        { text: 'Leave the notes for the last 15 minutes of the shift', correct: false, why: 'Notes get rushed and facts get lost.' },
        { text: 'Wait for the T-214 driver to call you with news', correct: false, why: 'Update people before they have to ask.' }
      ] } },
    { label: '03:10', title: 'The payment code',
      blocks: [{ dialog: [['Caller', 'This is Valley Tire, we\'re working on T-214. I need the payment code now or we stop.']] }],
      exercise: { type: 'choose', prompt: 'T-214 is waiting for road service, not a tire shop. You:', options: [
        { text: 'Call Valley Tire back on the vendor list number', correct: true, why: 'Verify before sharing anything; this looks like a scam.' },
        { text: 'Give the code so the driver isn\'t left waiting', correct: false, why: 'Codes go out only after verification and approval.' },
        { text: 'Ask the caller to read out his phone number to you', correct: false, why: 'A scammer can give any number.' },
        { text: 'Give part of the code now and the rest after the work', correct: false, why: 'Any part of a code can be misused.' }
      ] } },
    { label: '04:30', title: 'Access',
      blocks: [{ dialog: [['Colleague (chat)', 'Your login can\'t see driver hours? Just use mine tonight, it\'s fine.']] }],
      exercise: { type: 'choose', prompt: 'Your answer:', options: [
        { text: 'Thanks, but I\'ll ask the team leader about my access', correct: true, why: 'Use only your own access.' },
        { text: 'Thanks, I\'ll use it just for tonight', correct: false, why: 'Sharing logins breaks access rules.' },
        { text: 'Thanks, I\'ll ask drivers to read their hours to me', correct: false, why: 'Get proper access instead of working around it.' },
        { text: 'Thanks, send me the password on the chat', correct: false, why: 'Never share passwords.' }
      ] } },
    { label: '05:45', title: 'The handover',
      blocks: [{ msg: { kind: 'note', title: 'T-118', text: 'Out of service for brakes at 23:30. Safety on-call told at 23:34. Smith Diesel booked for a mobile repair at 07:00.' } }],
      exercise: { type: 'choose', prompt: 'Which handover line is ready to send?', options: [
        { text: 'T-118: OOS brakes 23:30, safety on-call told, repair by Smith Diesel at 07:00', correct: true, why: 'Unit, problem, who was told, next step and time.' },
        { text: 'Truck at the weigh station is out of service, safety knows about it', correct: false, why: 'No unit number and no next step.' },
        { text: 'T-118 brakes, sorted tonight, see the earlier messages for the details', correct: false, why: 'Not sorted, and the next person shouldn\'t have to search.' },
        { text: 'Driver of T-118 called about his brakes; will need a call back later', correct: false, why: 'Missing the order, the decision and the time.' }
      ] } }
  ]
};

FLASHCARDS.push(...[
  ['Night coordinator', 'The three questions', '1. Is anyone in danger? 2. Can the truck safely go on? 3. Can it wait for morning? Always in that order.'],
  ['Night coordinator', 'Unit number', 'The company\'s own number for each tractor (T-214) or trailer (TR-518). Always ask for it.'],
  ['Night coordinator', 'Reefer', 'A refrigerated trailer with its own cooling unit.'],
  ['Night coordinator', 'Out of service (OOS)', 'An order that a truck or driver may not move until a problem is fixed. Goes to safety.'],
  ['Night coordinator', 'Who to call', 'Maintenance on-call: repairs, tows, money. Safety on-call: crashes, inspections, driver fitness. 911 first in an emergency.'],
  ['Night coordinator', 'Start of shift', 'Handover, open cases, promised call-backs, on-call contacts, weather, logins.'],
  ['Night coordinator', 'End of shift', 'Every case closed or handed over with a next step; every promise and decision written down.']
].map(([deck, front, back]) => ({ deck, front, back, dept: 'msah' })));

EXAMS.msahadvanced = {
  passing: 0.75,
  intro: 'A busy night where maintenance and safety keep overlapping. Each step is a decision from the shift. Each step is scored; 75% is required to pass.',
  caseFile: [['Shift', '22:00 to 06:00'], ['Your role', 'Night coordinator (maintenance and safety after-hours)'], ['On call tonight', 'Maintenance team leader; safety on-call; dispatch lead'], ['Units', 'T-118, T-214, T-309, T-404, TR-733 (fictional)']],
  steps: [
    { label: '22:20', title: 'A light at night',
      blocks: [{ dialog: [['Driver', 'T-404, my left headlight just went out. I\'ve got 180 miles to go tonight. I\'ll be fine, right?']] }],
      exercise: { type: 'choose', prompt: 'What do you do?', options: [
        { text: 'Keep him parked safely and get a decision on the repair', correct: true, why: 'Lights are a safety family; a guess isn\'t a decision.' },
        { text: 'Tell him to drive on with his high beams switched on', correct: false, why: 'That doesn\'t fix a required light and dazzles others.' },
        { text: 'Tell him to carry on and book the bulb for the morning', correct: false, why: 'Driving at night with a headlight out is unsafe.' },
        { text: 'Let him decide, since he can see the road from the cab', correct: false, why: 'Safety defects need a proper decision, not the driver\'s guess.' }
      ] } },
    { label: '23:05', title: 'Closing a repair',
      blocks: [{ msg: { kind: 'note', title: 'Vendor', text: 'Road service replaced the brake chamber on T-118 at the scale where it was put out of service at 21:40. The mechanic is packing up.' } }],
      exercise: { type: 'choose', prompt: 'Before the mechanic leaves, you:', options: [
        { text: 'Get the invoice number and a photo; flag it for safety', correct: true, why: 'Safety must certify OOS repairs on the report within 15 days of the inspection.' },
        { text: 'Thank him and let him email the paperwork next week', correct: false, why: 'Safety will need proof well before then.' },
        { text: 'Close the case as fixed and move on to the next call', correct: false, why: 'No proof, and safety isn\'t told.' },
        { text: 'Ask the driver to keep the invoice in his cab for now', correct: false, why: 'The case should hold the proof.' }
      ] } },
    { label: '00:30', title: 'A tired driver',
      blocks: [{ dialog: [['Driver', 'T-214 is fixed after a six-hour wait. I\'m pretty wiped, but dispatch wants me rolling. Can I log the wait as off duty?']] }],
      exercise: { type: 'choose', prompt: 'Your answer:', options: [
        { text: 'Rest if tired; I\'ll ask safety about the log', correct: true, why: 'Fatigue stops driving; log questions go to safety.' },
        { text: 'Yes, log it off duty and start driving now', correct: false, why: 'You can\'t answer log questions, and he is tired.' },
        { text: 'Drive the first hour, then decide whether to stop', correct: false, why: 'A tired driver shouldn\'t start driving.' },
        { text: 'Ask dispatch whether you can take a rest first', correct: false, why: 'Rest when fatigued isn\'t dispatch\'s decision.' }
      ] } },
    { label: '01:10', title: 'Pressure',
      blocks: [{ msg: { kind: 'note', title: 'Dispatcher message', text: '"Tell 309 to keep rolling. The air leak can wait until after the delivery."' } }],
      exercise: { type: 'choose', prompt: 'T-309\'s driver reported brake pressure dropping. You:', options: [
        { text: 'Keep 309 parked, call the maintenance team leader, record it', correct: true, why: 'Neutral, safe, escalated and recorded.' },
        { text: 'Pass the dispatcher\'s message on to the driver word for word', correct: false, why: 'An unsafe instruction isn\'t passed on.' },
        { text: 'Tell the dispatcher you are reporting him for coercion', correct: false, why: 'Stay neutral; escalate facts.' },
        { text: 'Let the driver and the dispatcher work it out between them', correct: false, why: 'An unsafe truck may move.' }
      ] } },
    { label: '01:45', title: '"Just a scratch"',
      blocks: [{ dialog: [['Driver', 'T-214 again. Tapped a car at a light. Small dent. The other guy said his neck hurts and went to get checked. Cop gave me a ticket. No big deal.']] }],
      exercise: { type: 'choose', prompt: 'What do you do?', options: [
        { text: 'Record the exact time and call safety on-call now', correct: true, why: 'Possible injury plus a citation: testing clocks are running.' },
        { text: 'Note it for the morning handover; nobody was badly hurt', correct: false, why: 'Testing time limits may run out by morning.' },
        { text: 'Tell him it doesn\'t count because the damage is small', correct: false, why: 'You don\'t decide; the facts suggest it may count.' },
        { text: 'Ask him for photos first and decide what to do after', correct: false, why: 'Photos help, but safety needs the facts now.' }
      ] } },
    { label: '02:30', title: 'An inspection',
      blocks: [{ msg: { kind: 'note', title: 'Driver call', text: 'TR-733 put out of service at a scale for a cracked brake drum. Nearest shop 3 miles away. Driver thinks the inspector is wrong.' } }],
      exercise: { type: 'choose', prompt: 'What do you do?', options: [
        { text: 'Call safety on-call, book repair at the scale, note his view', correct: true, why: 'OOS: no moving; disputes go to safety.' },
        { text: 'Tell him to drive slowly to the shop 3 miles away', correct: false, why: 'An OOS vehicle doesn\'t move until fixed, unless allowed.' },
        { text: 'Coach him on how to argue the result with the inspector', correct: false, why: 'Arguing at the roadside doesn\'t help.' },
        { text: 'Wait until the inspector leaves, then move the trailer', correct: false, why: 'The order stands either way.' }
      ] } },
    { label: '03:00', title: 'The queue',
      blocks: [{ msg: { kind: 'note', title: 'Waiting', text: 'A: reefer 6°F above set point, loaded. B: driver says he feels dizzy. C: quote for a mirror. D: tire bulge, driver wants to continue.' } }],
      exercise: { type: 'choose', prompt: 'Which order?', options: [
        { text: 'B, D, A, C', correct: true, why: 'People, unsafe truck, load at risk, cost.' },
        { text: 'A, B, D, C', correct: false, why: 'The driver\'s health comes before the load.' },
        { text: 'D, B, A, C', correct: false, why: 'A possible medical issue comes first.' },
        { text: 'B, A, D, C', correct: false, why: 'An unsafe truck someone may drive comes before the load.' }
      ] } },
    { label: '05:30', title: 'The note',
      exercise: { type: 'choose', prompt: 'Which line belongs in the SAFETY section of the T-214 crash note?', options: [
        { text: 'Other driver to hospital; our driver cited; safety told 01:50', correct: true, why: 'Facts safety needs, with time.' },
        { text: 'Driver seemed careless and should have braked much earlier', correct: false, why: 'An opinion; leave it out.' },
        { text: 'Rear bumper dented; body shop quote needed this week', correct: false, why: 'That belongs in the maintenance section.' },
        { text: 'Load delivered late; customer was told by dispatch', correct: false, why: 'That belongs in the dispatch section.' }
      ],
      },
      blocks: [{ msg: { kind: 'note', title: 'Case', text: 'T-214 crash at 01:40: other driver went to hospital, our driver cited, safety on-call told at 01:50, bumper dented, load delayed.' } }] }
  ]
};

FLASHCARDS.push(...[
  ['Night coordinator', 'Safety defect families', 'Brakes, tires and wheels, steering, lights, coupling, fuel or air leaks.'],
  ['Night coordinator', 'Closing a road repair', 'What was done, invoice number, photo, DVIR record, tell safety if OOS or crash.'],
  ['Night coordinator', 'Damage call questions', 'Hurt? Hospital? Towed? Police and citation? Exact time? Photos?'],
  ['Night coordinator', 'Ranking a mixed queue', 'Danger to people, legal clocks, unsafe trucks, loads at risk, cost.']
].map(([deck, front, back]) => ({ deck, front, back, dept: 'msah' })));
