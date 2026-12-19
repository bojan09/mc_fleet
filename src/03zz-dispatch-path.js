/* ---------------------------------------------------------------------------
   CONTENT — OPERATIONS PATHS. The Operations department offers two paths:
     Dispatch path:   Dispatch Beginner → Operations Advanced → Dispatch Expert
     Operations path: Operations Beginner → Operations Advanced → Operations Expert
   The dispatch-desk modules move from Operations Beginner into Dispatch
   Beginner (LESSON_MOVES keeps saved progress). New modules in Operations
   Beginner use ids that were never used before (m5, m6), so old saved keys
   can never point at new lessons; module numbers come from position.
   Regulations cited (49 CFR): 395.3 (driving limits, 60/70 hours, 34-hour
   restart), 390.6 (coercion), 387.307 (broker financial security).
   All companies, people, loads and amounts are fictional.
   --------------------------------------------------------------------------- */
const DISPATCH_DESK = takeModule('operations', 'm3');
const DISPATCH_ROAD = takeModule('operations', 'm4');
DISPATCH_DESK.id = 'm1';
DISPATCH_ROAD.id = 'm2';
Object.assign(LESSON_MOVES, { 'operations.m3': 'dispatch.m1', 'operations.m4': 'dispatch.m2' });

OPERATIONS.label = 'Operations Beginner';
OPERATIONS.outcomes = OPERATIONS.outcomes.filter((o) => !/^Run the daily dispatch desk|^Support drivers safely/.test(o));
OPERATIONS.outcomes.push('Turn a customer order into a correct load in the TMS', 'Keep customers informed and handle exceptions with a plan', 'Know who owns what across dispatch, maintenance, safety and billing');

const DISPATCH = {
  id: 'dispatch', dept: 'operations', tier: 'Beginner', label: 'Dispatch Beginner',
  level: 'Dispatch Beginner', title: 'The Dispatch Desk', short: 'Dispatch Beginner',
  icon: 'route', color: 'var(--track-operations)', certTitle: 'Dispatch Desk Certified',
  summary: 'For new dispatchers and driver managers: the daily rhythm of the desk, rate confirmations, appointments and check calls, realistic ETAs, working safely with drivers, booking and assigning loads, and planning a driver\'s week inside the hours rules.',
  outcomes: [
    'Run the daily dispatch desk: rate confirmations, appointments, check calls and realistic ETAs',
    'Support drivers safely: no coercion, weight and securement, weather and breakdowns',
    'Find, check and book a load that fits the truck, the driver and the hours',
    'Give a driver complete, clear dispatch instructions',
    'Plan a driver\'s week around the 60/70-hour limits and home time'
  ],
  modules: [
    DISPATCH_DESK,
    DISPATCH_ROAD,
    {
      id: 'm3', title: 'Booking and Planning', summary: 'Find and book the right load, assign it clearly and plan the driver\'s week.',
      lessons: [
        {
          id: 'l1', title: 'Finding and Booking Loads', minutes: 14,
          objectives: ['Match a load to the truck, the driver and the hours before booking', 'Check a broker or new customer before you commit a truck', 'Confirm the agreed terms in writing before the truck rolls'],
          body: [
            `Booking is where most dispatch problems start: the wrong equipment, a pickup the driver can't reach legally, or a broker who never pays. Five minutes of checks before you say yes saves days afterwards.`,
            { h: 'Does it fit?' },
            { table: { head: ['Check', 'Question'], rows: [
              ['Equipment', 'Right trailer type and length, reefer or not, any special gear (straps, load locks, pallet jack)'],
              ['Weight', 'Is the stated weight inside what your truck can legally carry?'],
              ['Hours', 'Can the driver reach pickup and delivery inside the hours they have, with breaks?'],
              ['Timing', 'Appointment or window at each stop, and realistic transit time'],
              ['Driver', 'Endorsements needed (for example hazmat), home time promised, customer rules the driver must know'],
              ['Money', 'Rate, fuel, accessorials, detention terms, and empty miles to reach pickup']
            ] } },
            { h: 'Check who you are booking with' },
            `A load is only worth hauling if you get paid and the freight is real. Before booking with a broker or a customer you haven't used, follow your company's vetting steps. Common checks:`,
            { ul: ['The broker\'s operating authority is active in FMCSA records, under the exact name and MC number on the paperwork', 'Brokers must keep $75,000 in financial security (a bond or trust fund) on file with FMCSA (49 CFR 387.307)', 'Contact details match the official records, not only the email or load board post', 'Your company\'s credit or approval list, if it keeps one'] },
            { callout: { kind: 'warning', title: 'Red flags', text: 'A rate far above the market, pressure to book "right now", an email domain that doesn\'t match the company, a changed pickup address after booking, or a request to send the truck somewhere other than the shipper. Stop and check with your lead or security.' } },
            { h: 'Get it in writing' },
            `Don't dispatch on a phone agreement. Wait for the rate confirmation, and compare it with what you agreed: rate, stops, times, equipment, detention and any special instructions. Fix differences before the truck rolls.`
          ],
          example: { title: 'Too good to be true', text: 'A load board post offers $3.40 a mile on a lane that usually pays about $2.30. The "broker" asks for the driver\'s phone number before sending a rate confirmation, and the email comes from a free email address. The dispatcher checks the MC number: the authority belongs to a company with a different phone number. They call that number; the real broker has no such load. The dispatcher reports it to the lead and security and doesn\'t book.' },
          practical: { title: 'Before you say yes', blocks: [
            { exercise: { type: 'multi', prompt: 'Which checks belong before booking a load with a new broker? Select all that apply.', options: [
              { text: 'Authority active under the same name and MC number as the paperwork', correct: true, why: 'Stops fake or borrowed identities.' },
              { text: 'The load fits the driver\'s hours to pickup and delivery', correct: true, why: 'A load the driver can\'t legally reach is a failed load.' },
              { text: 'The broker\'s phone number from the load board post is enough', correct: false, why: 'Check contact details against official records.' },
              { text: 'A written rate confirmation that matches what was agreed', correct: true, why: 'Dispatch on written terms only.' },
              { text: 'The highest rate on the board means the safest load', correct: false, why: 'A rate far above the market is a red flag.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'A broker\'s email comes from a free email address and the MC number belongs to a company with a different phone number. What do you do?', o: ['Book it: a rate that high covers the risk of a slow payer', 'Call the company through the official number, and don\'t book until it is confirmed', 'Ask the broker to resend the offer from a company email address', 'Book it, but ask the broker for payment before the truck rolls'], a: 1, e: 'A free email address and an MC number whose phone doesn\'t match are signs of identity theft. Call the company on the number from official records (FMCSA), not the one in the email. Asking the same person to resend from another address proves nothing.' },
            { t: 'mc', q: 'How much financial security must a property broker keep on file with FMCSA?', o: ['$10,000', '$75,000', '$250,000', 'None: it depends on the state'], a: 1, e: '49 CFR 387.307: $75,000, as a bond or trust fund.' },
            { t: 'mc', q: 'When should a truck be dispatched on a new load?', o: ['As soon as the rate is agreed by phone with the broker', 'After the written rate confirmation matches what was agreed', 'When the driver confirms the pickup address and the time', 'After the first check call from the driver at the shipper'], a: 1, e: 'Written terms first; fix differences before the truck rolls.' },
            { t: 'tf', q: 'Checking whether the driver can reach pickup and delivery inside their hours is part of booking a load.', a: true, e: 'Hours decide whether a load is possible at all.' }
          ],
          takeaways: ['Check equipment, weight, hours, timing, driver and money before booking.', 'Verify a new broker through official records.', 'A rate far above the market is a warning sign.', 'Dispatch on a matching written rate confirmation only.'],
          tips: ['Keep a short booking checklist next to the load board.', 'Note who you spoke to and when for every booking.'],
          mistakes: ['Booking first and checking hours later.', 'Trusting the contact details in a load post.']
        },
        {
          id: 'l2', title: 'Assigning a Load and Dispatch Instructions', minutes: 12,
          objectives: ['Give the driver complete dispatch instructions in one clear message', 'Confirm the driver has understood and accepted the load', 'Record the assignment so the next person can follow it'],
          body: [
            `A driver should never have to call back to ask where to go. Good instructions are complete, written and in the same order every time, so the driver knows where to look.`,
            { h: 'What the driver needs' },
            { ol: ['Load and reference numbers (yours, the customer\'s, the pickup number)', 'Each stop in order: name, full address, appointment or window, contact', 'Equipment and loading: trailer, temperature set-point for reefers, securement, seal', 'Special instructions: check-in steps, PPE, no-touch freight, lumper, photos to take', 'Paperwork: what to get signed, and how to send it', 'When to check in, and who to call if something changes'] },
            { callout: { kind: 'tip', title: 'One message, then talk', text: 'Send the instructions in writing, then call or message to confirm the driver has read them and can make the times. A short "Got it, can make 08:00" is your acceptance record.' } },
            { h: 'Before you hand it over' },
            { compare: {
              yes: { title: 'Do', items: ['Check the address against the rate confirmation', 'Tell the driver about anything unusual at the stop', 'Ask the driver if the plan works for their hours', 'Record the assignment in the TMS'] },
              no: { title: 'Don\'t', items: ['Send only a screenshot of the rate confirmation with the rate showing, if your company keeps rates private', 'Change stops by phone without updating the written instructions', 'Push the driver to accept a plan that doesn\'t fit their hours', 'Leave instructions in a personal chat that others can\'t see'] }
            } }
          ],
          example: { title: 'The missing pickup number', text: 'A driver arrives at a busy warehouse at 06:00 without the pickup number. The guard won\'t let the truck in, and the shipper\'s office opens at 08:00. The dispatcher had it on the rate confirmation but didn\'t include it. Two hours lost. After that, the dispatcher uses a fixed template that always includes every reference number.' },
          practical: { title: 'Good instructions', blocks: [
            { msg: { kind: 'good', title: 'Dispatch · Load 58213 · T-512', text: 'PU: Grainfield Foods, 1400 Mill Rd, Salina KS. Appt Tue 08:00. PU# 77410. Dry van, 2 load bars, seal at shipper, write seal # on BOL.\nDEL: Lakeview DC, 9 Harbor Ave, Joliet IL. Appt Wed 06:00, check in at gate 3.\nGet BOL signed at DEL, photo to app same day. Check in after loading and at 18:00. Questions: me, ext. 214.' } }
          ] },
          check: [
            { t: 'mc', q: 'What is the best way to give a driver a new load?', o: ['Call with the main details and let the driver write them down while driving to the shipper', 'Written instructions in a set order, then confirm the driver has read them and can make the times', 'Send the rate confirmation as it is and let the driver work out the stops and times', 'Give the pickup details now, and the delivery details later once the truck is loaded'], a: 1, e: 'Written and complete, then confirmed.' },
            { t: 'mc', q: 'The receiver changes the delivery time by phone. What do you do?', o: ['Tell the driver at the next check call', 'Update the written instructions and the TMS, and tell the driver now', 'Leave it: drivers know to call receivers', 'Wait for an email from the receiver before doing anything'], a: 1, e: 'Changes go in writing and to the driver at once.' },
            { t: 'tf', q: 'A driver\'s reply confirming they can make the appointment is a useful record of acceptance.', a: true, e: 'It shows the driver read and accepted the plan.' }
          ],
          takeaways: ['Every load: references, stops in order, equipment, special instructions, paperwork, check-ins.', 'Write first, then confirm with the driver.', 'Update instructions in writing when anything changes.', 'Record the assignment where others can see it.'],
          tips: ['Use the same template for every load.', 'Put the most time-critical item first in a change message.'],
          mistakes: ['Leaving out pickup or reference numbers.', 'Changing stops by phone only.']
        },
        {
          id: 'l3', title: 'Planning a Driver\'s Week', minutes: 14,
          objectives: ['Plan loads around the 60/70-hour limits', 'Know when a 34-hour restart helps and who confirms it', 'Keep the home time you promised'],
          body: [
            `Daily limits decide today's trip. The weekly limit decides whether there is a trip on Thursday. Dispatchers who plan the week keep drivers moving, and keep their promises.`,
            { h: 'The weekly limit' },
            `Under 49 CFR 395.3, a property-carrying driver may not drive after 60 hours on duty in 7 consecutive days, or 70 hours in 8 consecutive days, depending on which schedule the carrier uses. On-duty time counts, not only driving: loading, waiting at a dock while on duty, fueling and inspections all use hours.`,
            { table: { head: ['Driver', 'On duty in the last 8 days (70/8)', 'Hours left before more driving is blocked'], rows: [
              ['Driver 21', '52 h', '18 h'],
              ['Driver 34', '66 h', '4 h'],
              ['Driver 40', '70 h', '0 h until older days drop off or a restart']
            ] } },
            { h: 'The 34-hour restart' },
            `A driver may restart the 7/8-day count by taking 34 or more consecutive hours off duty. A restart can turn a short week into a full one, but it is 34 hours the truck doesn't move with that driver. Plan it where it costs least: often at home, or around a weekend.`,
            { callout: { kind: 'info', title: 'Read the ELD, then ask', text: 'The driver\'s ELD shows available hours. When a plan depends on an exact number or a restart, confirm with the driver and, if in doubt, your safety or compliance team. Never plan a load that only works if the driver breaks a rule (49 CFR 390.6).' } },
            { h: 'Home time is a promise' },
            `Drivers plan their lives around the home time you promised. Plan the week backwards from it: the last load must deliver near home with time to spare. If a delay puts it at risk, tell the driver early and offer options.`
          ],
          example: { title: 'Thursday without hours', text: 'On Monday a dispatcher sees that driver 34 has 66 hours used and a home time promised for Friday. Instead of a 2-day load, they give the driver a short local load Monday, plan a restart at a truck stop near the next pickup Tuesday into Wednesday, then a load that delivers near home Thursday night. The driver gets home on time, legally, with the week planned.' },
          practical: { title: 'Does the week work?', blocks: [
            { exercise: { type: 'choose', prompt: 'Driver 21 has 18 hours left on the 70/8 count. Wednesday\'s load needs about 11 hours driving plus 3 hours loading and unloading on duty. Thursday\'s load needs 9 hours on duty. What do you do?', options: [
              { text: 'Book both: 11 hours driving fits the daily limit', correct: false, why: 'The weekly limit: 14 + 9 = 23 hours, more than the 18 left.' },
              { text: 'Book Wednesday\'s load and plan Thursday around the hours left, older days dropping off, or a restart', correct: true, why: 'Plan the week, not just the day: Wednesday uses 14 of the 18 hours.' },
              { text: 'Book both and ask the driver to log the loading as off duty', correct: false, why: 'Falsifying logs is illegal.' },
              { text: 'Cancel Wednesday\'s load to be safe', correct: false, why: 'Wednesday fits; it is Thursday that needs planning.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'Which time counts toward the 60/70-hour limit?', o: ['Driving time, plus any time spent waiting at a dock', 'All on-duty time, including loading, fueling and inspections', 'Driving time on interstate and state highways', 'Driving and loading time, but not time spent fueling'], a: 1, e: 'On-duty time counts, not only driving.' },
            { t: 'mc', q: 'What does a 34-hour restart do?', o: ['It adds 34 hours of driving time to the driver\'s current week', 'It restarts the 7/8-day count after 34 or more consecutive hours off duty', 'It replaces the daily 10-hour break for the rest of the week', 'It lets the driver skip the 30-minute break for the next 34 hours'], a: 1, e: '34 consecutive hours off duty restarts the weekly count.' },
            { t: 'mc', q: 'A delay puts a driver\'s promised home time at risk. What do you do?', o: ['Say nothing and hope it works out', 'Tell the driver early and offer options', 'Ask the driver to drive faster', 'Wait for the driver to ask'], a: 1, e: 'Home time is a promise: protect it, and be honest early.' },
            { t: 'tf', q: 'A plan that only works if the driver exceeds their hours should be booked if the driver agrees.', a: false, e: 'Never plan loads that require breaking the rules (49 CFR 390.6).' }
          ],
          takeaways: ['60 hours in 7 days or 70 in 8: on-duty time counts.', 'A 34-hour restart resets the weekly count; plan where it costs least.', 'Plan the week backwards from home time.', 'Confirm exact hours with the driver and the ELD; ask safety when in doubt.'],
          tips: ['Look at each driver\'s hours for the whole week every Monday.', 'Write promised home time on your board.'],
          mistakes: ['Planning day by day and running out of hours on Thursday.', 'Forgetting that loading and waiting time count.']
        }
      ]
    }
  ],
  final: { id: 'dispatch-final', kind: 'exam', title: 'Dispatch Beginner Final: A Week on the Desk', minutes: 25 }
};
TRACKS.push(DISPATCH);

/* ---------- Operations Beginner: the business side of the desk ---------- */
OPERATIONS.modules.push(
  {
    id: 'm5', title: 'Orders and Customers', summary: 'From a customer\'s order to a correct load, and keeping customers informed.',
    lessons: [
      {
        id: 'l1', title: 'Order Entry: From Tender to Load', minutes: 13,
        objectives: ['Enter a customer order as a correct load in the TMS', 'Check the tender against the rate confirmation and the customer\'s requirements', 'Catch missing information before dispatch plans the load'],
        body: [
          `Every later step depends on order entry. A wrong appointment time, a missing reference number or the wrong rate becomes a missed pickup, a rejected invoice or an unhappy customer.`,
          { ig: 'process', icon: 'clipboard', title: 'From tender to load', items: [
            { icon: 'file', t: 'Tender received', d: 'Email, EDI or portal' },
            { icon: 'search', t: 'Check', d: 'Stops, times, equipment, rate, references' },
            { icon: 'check-circle', t: 'Accept', d: 'In the time the customer allows' },
            { icon: 'layers', t: 'Enter', d: 'Load in the TMS, documents attached' },
            { icon: 'route', t: 'Hand to dispatch', d: 'Ready to plan' }
          ] },
          { h: 'What to check' },
          { table: { head: ['Field', 'Common mistake'], rows: [
            ['Stops and addresses', 'A billing address entered as the pickup'],
            ['Appointments or windows', 'Time zone not noted for a stop in another zone'],
            ['Reference numbers', 'Pickup, PO or delivery numbers missing; the invoice is rejected later'],
            ['Equipment and temperature', 'Reefer set-point missing or in the wrong unit'],
            ['Rate and accessorials', 'Rate doesn\'t match the rate confirmation; detention terms not recorded'],
            ['Customer rules', 'Special check-in or paperwork steps not passed on']
          ] } },
          { callout: { kind: 'tip', title: 'Ask before you guess', text: 'If something is unclear, ask the customer or broker before you accept. A two-minute question is cheaper than a failed pickup.' } }
        ],
        example: { title: 'The time zone', text: 'A tender lists pickup in El Paso at 07:00 and delivery in Phoenix at 15:00 the same day. The order entry clerk notes that El Paso is on Mountain Time and Phoenix on Arizona time, which doesn\'t change for daylight saving. In summer the clocks are an hour apart; in winter they match. She records each appointment in the stop\'s local time with the zone, so dispatch plans the right transit time.' },
        practical: { title: 'Find the problems', blocks: [
          { exercise: { type: 'multi', prompt: 'Which of these must be fixed before the load goes to dispatch? Select all that apply.', options: [
            { text: 'The delivery PO number from the tender is missing in the TMS', correct: true, why: 'The invoice may be rejected without it.' },
            { text: 'The rate in the TMS is $1,950; the rate confirmation says $2,150', correct: true, why: 'Rates must match the signed terms.' },
            { text: 'The reefer set-point is written as "-18" with no unit', correct: true, why: 'Fahrenheit or Celsius makes a huge difference.' },
            { text: 'The customer\'s contact name is in the notes', correct: false, why: 'That is fine, and useful.' },
            { text: 'The shipper\'s dock hours are in the load notes', correct: false, why: 'That is correct and useful, so nothing needs fixing.' }
          ] } }
        ] },
        check: [
          { t: 'mc', q: 'Why does order entry matter so much?', o: ['It is the first record auditors read when they visit the company', 'Every later step depends on it: dispatch, delivery and billing', 'Customers grade carriers on how fast tenders are accepted', 'It sets the driver\'s pay for the load and the fuel advance'], a: 1, e: 'Mistakes at entry show up later as failures and rejected invoices.' },
          { t: 'mc', q: 'A tender is unclear about the delivery window. What do you do?', o: ['Enter your best guess and fix it later', 'Ask the customer or broker before accepting', 'Leave it blank for dispatch to decide', 'Reject the tender'], a: 1, e: 'Ask before you guess.' },
          { t: 'mc', q: 'Two stops are in different time zones. How should appointments be recorded?', o: ['In the office\'s time zone, so the whole team reads the same clock', 'In each stop\'s local time, with the zone noted', 'In the driver\'s home time zone, which the ELD uses', 'In UTC, converted back by dispatch when planning'], a: 1, e: 'Local time with the zone avoids planning errors.' },
          { t: 'tf', q: 'The rate in the TMS should match the rate confirmation.', a: true, e: 'Otherwise the invoice and the agreed terms disagree.' }
        ],
        takeaways: ['Check stops, times, references, equipment, rate and customer rules.', 'Record appointments in local time with the zone.', 'Ask before you guess.', 'A clean order saves dispatch and billing time.'],
        tips: ['Use the Desk Tools time zone converter for stops in other zones.', 'Keep customer-specific rules in the customer record, not in someone\'s memory.'],
        mistakes: ['Entering a billing address as a stop.', 'Leaving out reference numbers.']
      },
      {
        id: 'l2', title: 'Customer Updates and Exceptions', minutes: 12,
        objectives: ['Give customers updates before they have to ask', 'Report an exception with facts, impact and a plan', 'Know which issues go to dispatch, sales or a manager'],
        body: [
          `Customers rarely leave because of one late load. They leave because they found out late, from someone else, without a plan. Good customer service turns a problem into a sign that you are in control.`,
          { h: 'An exception message' },
          { ol: ['What happened, in one sentence', 'The impact: new ETA, missed appointment, temperature, damage', 'The plan: what you are doing and when the next update comes', 'What you need from the customer, if anything'] },
          { msg: { kind: 'good', title: 'To customer · Load 61022', text: 'Our truck for your Joliet delivery had a tire failure near Peoria at 10:15. Driver safe; road service on site, ETA to finish 12:00. New delivery ETA 16:30 instead of 14:00. Can your dock take us at 16:30, or should we book tomorrow 06:00? Next update by 12:30.' } },
          { msg: { kind: 'bad', title: 'To customer · Load 61022', text: 'Truck broke down, running late, will update.' } },
          { h: 'Who handles what' },
          { table: { head: ['Issue', 'Goes to'], rows: [
            ['Driver, truck or route problem', 'Dispatch'],
            ['Repair or breakdown', 'Maintenance (after hours: the after-hours desk)'],
            ['Rate, contract or new business', 'Sales or the account manager'],
            ['Claim, damage or shortage', 'Claims, following company procedure'],
            ['Complaint you can\'t resolve', 'Your manager']
          ] } },
          { callout: { kind: 'warning', title: 'Don\'t promise what you don\'t control', text: 'Don\'t promise a delivery time, a refund or a claim outcome without the people who own it. Say what you will find out, and when.' } }
        ],
        example: { title: 'The early call', text: 'A reefer load is held at a shipper three hours past the appointment. The customer service rep tells the receiver at once, gives a new ETA, and asks whether the receiver can still take it today. The receiver moves the appointment. The load delivers on the new time and the customer thanks them for the warning.' },
        practical: { title: 'Better message', blocks: [
          { exercise: { type: 'choose', prompt: 'Which update is best for the customer?', options: [
            { text: '"Running late, sorry."', correct: false, why: 'No facts, no ETA, no plan.' },
            { text: '"Held at the shipper 3 hours past appointment; loaded 14:10. New ETA tomorrow 07:30 instead of today 18:00. Can you take us at 07:30? Next update at 20:00."', correct: true, why: 'What happened, impact, plan and a question.' },
            { text: '"The shipper was slow, it\'s their fault, not ours."', correct: false, why: 'Blame doesn\'t help the customer plan.' },
            { text: '"We will be there today no matter what."', correct: false, why: 'Don\'t promise what hours and traffic may not allow.' }
          ] } }
        ] },
        check: [
          { t: 'mc', q: 'What should an exception message include?', o: ['An apology, the driver\'s name and the truck number', 'What happened, the impact, the plan and the next update time', 'The cause of the delay and who was at fault for it', 'The new ETA, and a request to call if it is a problem'], a: 1, e: 'Facts, impact, plan and next update.' },
          { t: 'mc', q: 'A customer asks for a refund for a late load. What do you do?', o: ['Agree to a partial refund to keep the customer happy', 'Say you will pass it to the person who owns it and when you will reply', 'Explain that late loads aren\'t refunded under any contract', 'Note it in the load record and wait for them to ask again'], a: 1, e: 'Don\'t promise what you don\'t control.' },
          { t: 'tf', q: 'Customers should hear about a delay from you before they have to ask.', a: true, e: 'Early updates keep trust.' }
        ],
        takeaways: ['Update before the customer has to ask.', 'Exception: what happened, impact, plan, next update.', 'Send issues to the people who own them.', 'Don\'t promise what you don\'t control.'],
        tips: ['Set a reminder for every promised update.', 'Keep messages in the load record for billing and claims.'],
        mistakes: ['Vague updates without an ETA.', 'Blaming others in customer messages.']
      }
    ]
  },
  {
    id: 'm6', title: 'How the Operation Fits Together', summary: 'Who owns what, and the daily reports that show where the operation stands.',
    lessons: [
      {
        id: 'l1', title: 'Who Owns What', minutes: 11,
        objectives: ['Name the teams that touch a load and what each owns', 'Pass information to the right team the first time', 'Use the escalation matrix to confirm owners'],
        body: [
          `A load passes through many hands. Problems happen at the handoffs: everyone thought someone else had it. Knowing who owns what is the fix.`,
          { table: { head: ['Team', 'Owns', 'Needs from you'], rows: [
            ['Customer service / order entry', 'Orders, customer updates', 'Changes from the customer, quickly'],
            ['Dispatch', 'Booking, assigning, the driver\'s plan', 'Correct orders; customer changes'],
            ['Maintenance', 'Repairs, inspections, units in and out of service', 'Unit, location and the problem in the driver\'s words'],
            ['Safety and compliance', 'Hours, accidents, driver qualification', 'Crashes, injuries and hours questions at once'],
            ['Billing', 'Invoices and documents', 'Signed documents, accessorial proof'],
            ['After-hours desk', 'Calls when the office is closed', 'A clear handoff before the office closes']
          ] } },
          { callout: { kind: 'tip', title: 'Check the escalation matrix', text: 'The academy\'s escalation matrix lists who owns each kind of decision. A trainer can confirm the owners for your company.' } },
          `When you pass something on, make it complete: what, which load or unit, what you already did, and what you need. "FYI" without a request leaves the other team guessing.`
        ],
        example: { title: 'The lost detention', text: 'A driver waited four hours at a receiver. Dispatch knew, but nobody told billing, and the in/out times were not on the signed paperwork. The detention was never billed. After a review, dispatch adds detention to a standard message to billing, with the times and the receiver\'s signature.' },
        practical: { title: 'Who gets it?', blocks: [
          { exercise: { type: 'classify', prompt: 'Which team owns each item?', categories: ['Dispatch', 'Maintenance', 'Safety', 'Billing'], items: [
            { text: 'Driver reports a brake warning lamp', answer: 'Maintenance', why: 'Repairs and units out of service.' },
            { text: 'Customer moves the delivery appointment', answer: 'Dispatch', why: 'The driver\'s plan changes.' },
            { text: 'Driver asks if waiting time counts toward hours', answer: 'Safety', why: 'Hours questions go to safety or compliance.' },
            { text: 'Signed BOL with in/out times for detention', answer: 'Billing', why: 'Billing needs the proof.' }
          ] } }
        ] },
        check: [
          { t: 'mc', q: 'Where do most operational problems happen?', o: ['On the highway', 'At handoffs between teams', 'During order entry only', 'At the end of the month'], a: 1, e: 'Everyone thought someone else had it.' },
          { t: 'mc', q: 'What makes a good handoff to another team?', o: ['A short "FYI" message so the team knows about it', 'What, which load or unit, what you did, and what you need', 'A forward of the whole email thread for them to read', 'A quick phone call, so nothing needs writing down'], a: 1, e: 'Complete and with a clear request.' },
          { t: 'tf', q: 'Hours-of-service questions from drivers go to safety or compliance.', a: true, e: 'They own hours rules.' }
        ],
        takeaways: ['Know the owner of each kind of issue.', 'Hand off completely: what, which, done, needed.', 'Use the escalation matrix.', 'Close the loop with billing on accessorials.'],
        tips: ['Keep a one-page "who owns what" list at your desk.', 'Ask the receiving team if anything is missing.'],
        mistakes: ['"FYI" messages with no request.', 'Assuming another team already knows.']
      },
      {
        id: 'l2', title: 'Reading the Daily Operations Reports', minutes: 12,
        objectives: ['Read the common daily operations reports', 'Spot loads and units at risk early', 'Turn a report line into an action with an owner'],
        body: [
          `Most operations start the day with a few reports. They are only useful if someone reads them and acts.`,
          { table: { head: ['Report', 'Shows', 'Look for'], rows: [
            ['Loads in transit / at risk', 'Every moving load with ETA vs appointment', 'ETAs past the appointment; no update for hours'],
            ['Uncovered loads', 'Orders without a truck', 'Pickups today or tomorrow still uncovered'],
            ['Trucks available', 'Where trucks and drivers will be empty', 'Trucks empty with no next load'],
            ['Out of service units', 'Trucks and trailers in the shop', 'Units needed for planned loads'],
            ['Delivered, not billed', 'Delivered loads without an invoice', 'Missing documents; loads older than a few days']
          ] } },
          { h: 'From line to action' },
          `For every line that needs action, write who does what by when. "Load 61022 late: CS to update customer by 09:30; dispatch to confirm new appointment." A report nobody acts on is just paper.`,
          { callout: { kind: 'info', title: 'Reports differ', text: 'Names and layouts depend on your TMS and company. Learn your own reports; the questions to ask are the same.' } }
        ],
        example: { title: 'Two days unbilled', text: 'The delivered-not-billed report shows six loads older than two days. Four are missing signed BOLs. The billing clerk sends dispatch the list, dispatch asks the drivers to send photos the same morning, and five invoices go out that afternoon. The sixth goes to the customer for a lost BOL copy.' },
        practical: { title: 'Act on it', blocks: [
          { exercise: { type: 'choose', prompt: 'The at-risk report shows Load 70415: ETA 15:40, appointment 14:00, last update 4 hours ago. What is the best action?', options: [
            { text: 'Wait for the next report tomorrow', correct: false, why: 'The appointment is today.' },
            { text: 'Dispatch confirms the real ETA with the driver; customer service updates the receiver and asks about a later slot', correct: true, why: 'Owners and actions, now.' },
            { text: 'Change the appointment in the TMS to 16:00', correct: false, why: 'Only the receiver can move the appointment.' },
            { text: 'Mark the load as delivered late', correct: false, why: 'It hasn\'t delivered, and nobody has acted.' }
          ] } }
        ] },
        check: [
          { t: 'mc', q: 'What makes a daily report useful?', o: ['Printing it and putting a copy on each desk', 'Turning lines that need action into owners and deadlines', 'Sending it to the customers on the report', 'Reading it carefully at the end of the week'], a: 1, e: 'A report nobody acts on is just paper.' },
          { t: 'mc', q: 'Why does the report of delivered loads without an invoice matter?', o: ['It measures how fast drivers deliver', 'Missing documents delay invoices and payment', 'Customers ask to see it every day', 'It shows which trucks are in the shop'], a: 1, e: 'Unbilled loads are cash the company hasn\'t asked for.' },
          { t: 'tf', q: 'A load with no update for hours should be checked even if the ETA still looks fine.', a: true, e: 'An old ETA may not be true any more.' }
        ],
        takeaways: ['Know your daily reports and what each shows.', 'Look for risk: late ETAs, uncovered loads, unbilled loads.', 'Every action has an owner and a time.', 'Learn your own TMS reports.'],
        tips: ['Read the at-risk report first each morning.', 'Agree with dispatch who updates which customers.'],
        mistakes: ['Reading reports without acting.', 'Trusting an ETA that hasn\'t been updated for hours.']
      }
    ]
  }
);

OPERATIONS.summary = 'The freight side of trucking from the ground up: carriers and brokers, Hours of Service, route planning and fuel, turning customer orders into loads, keeping customers informed, how the teams fit together, and how carriers invoice and get paid.';
OPS_EXP.label = 'Operations Expert';

/* ---------- Operations Advanced: running a board of trucks (shared by both paths) ---------- */
OPS_ADV.modules.push({
  id: 'm6', title: 'Running a Board of Trucks', summary: 'Keep many trucks moving at once: the board, the next load, and messages at volume.',
  lessons: [
    {
      id: 'l1', title: 'Managing a Full Board', minutes: 14,
      objectives: ['Organize a board of many trucks so exceptions stand out', 'Plan the day in blocks so planning time is protected', 'Hand off trucks and loads cleanly when the board changes hands'],
      body: [
        `With three trucks you can keep everything in your head. With fifteen or more you can't. The board, in the TMS or on a screen, has to show at a glance which trucks need you now.`,
        { h: 'What a good board shows' },
        { table: { head: ['Column', 'Why it matters'], rows: [
          ['Truck and driver', 'Who you are talking about'],
          ['Status: loaded, empty, at shipper or receiver, off duty', 'Where the truck is in its cycle'],
          ['Next appointment and ETA', 'Late risk at a glance'],
          ['Hours left (day and week)', 'Whether the next load is possible'],
          ['Next load booked?', 'Trucks that will be empty with nothing planned'],
          ['Home time due', 'Promises you must keep'],
          ['Open issue and next check time', 'Nothing forgotten']
        ] } },
        { h: 'Work the exceptions, not the list' },
        `Sort or color the board so trouble rises to the top: late ETAs, trucks empty within 24 hours with no next load, drivers low on hours, open breakdowns. Trucks running on plan need little attention; check them on schedule and move on.`,
        { h: 'Protect planning time' },
        `If you only react, tomorrow's loads never get planned and tomorrow becomes a crisis. Many dispatchers block time for planning, for example mid-morning and mid-afternoon, and handle only urgent calls during it.`,
        { callout: { kind: 'tip', title: 'Hand off a truck like a load', text: 'When a truck moves to another dispatcher, pass the board line plus what was promised: home time, the driver\'s preferences you agreed to, open issues and the next check time.' } }
      ],
      example: { title: 'The empty Friday', text: 'A dispatcher with 18 trucks spends Thursday answering calls. On Friday morning five trucks deliver with nothing booked, on the slowest day for good freight. The next week they add a "next load booked?" column and plan every truck emptying in the next 24 hours during a protected block at 10:00. Empty Fridays become rare.' },
      practical: { title: 'Which truck first?', blocks: [
        { exercise: { type: 'order', prompt: 'Order these board lines by how urgently they need you.', items: [
          'T-604: low-air warning, driver on the shoulder',
          'T-611: ETA 15:40 for a 14:00 appointment, customer not told',
          'T-618: empties tomorrow 09:00, no next load',
          'T-620: on plan, next check call due in 2 hours'
        ] } }
      ] },
      check: [
        { t: 'mc', q: 'A board of 18 trucks: what should rise to the top?', o: ['Trucks in alphabetical order by the driver\'s last name', 'Exceptions: late ETAs, empty trucks with no next load, low hours, open issues', 'The trucks with the highest rate per mile this week', 'Trucks of the drivers who call the most often'], a: 1, e: 'Work the exceptions; on-plan trucks get scheduled checks.' },
        { t: 'mc', q: 'Why block time for planning?', o: ['Because planning is quieter work than taking calls', 'So tomorrow\'s loads get planned instead of becoming tomorrow\'s crisis', 'Because drivers prefer not to be called before 10:00', 'So the dispatcher can take a longer break each day'], a: 1, e: 'A dispatcher who only reacts never gets ahead.' },
        { t: 'tf', q: 'When a truck moves to another dispatcher, promises made to the driver should be handed over too.', a: true, e: 'Home time and agreements are part of the handoff.' }
      ],
      takeaways: ['The board shows status, ETA, hours, next load, home time and open issues.', 'Sort so exceptions rise to the top.', 'Protect planning blocks.', 'Hand off promises with the truck.'],
      tips: ['Review trucks emptying in the next 24 hours twice a day.', 'Keep the board the single source of truth, not your notebook.'],
      mistakes: ['Working the board top to bottom instead of by risk.', 'Leaving Friday\'s loads to Friday.']
    },
    {
      id: 'l2', title: 'Choosing the Next Load: Deadhead, Backhaul and Revenue per Truck', minutes: 14,
      objectives: ['Compare loads by revenue over all miles, including empty miles', 'Think about where a load leaves the truck, not only what it pays', 'Weigh driver home time and hours in the choice'],
      body: [
        `The best-paying load on the board is not always the best load for the truck. What matters is what the truck earns over the whole trip, including the empty miles to reach the pickup, and where it ends up afterwards.`,
        { h: 'Compare on all miles' },
        { table: { head: ['Option', 'Empty miles to pickup', 'Loaded miles', 'Pay', 'Revenue per total mile'], rows: [
          ['Load A', '180', '500', '$1,500', '$1,500 / 680 = $2.21'],
          ['Load B', '20', '450', '$1,170', '$1,170 / 470 = $2.49']
        ] } },
        `Load A pays more per loaded mile ($3.00 against $2.60) but less per total mile. Load B also leaves the driver more hours for the next load.`,
        { h: 'Where does it leave the truck?' },
        `A load that ends in a market with little outbound freight can cost you a long empty trip or a cheap load to get out. A slightly lower-paying load that ends near good freight, or near the driver's home when home time is due, is often worth more. This is the idea behind a **backhaul**: a load that brings the truck back toward where you need it.`,
        { callout: { kind: 'info', title: 'Market knowledge is local', text: 'Which areas are strong or weak for outbound freight changes with season and market. Learn your own lanes, and ask experienced planners; don\'t rely on general rules.' } },
        { h: 'The driver is part of the choice' },
        `Hours left, home time due and what the driver can safely and legally do come before revenue. A plan that looks good on paper and breaks the driver's week is a bad plan.`
      ],
      example: { title: 'The cheaper load that paid more', text: 'A dispatcher can book a truck empty in Dallas on a $2,400 load to a small market far from good freight, or a $2,050 load to Atlanta where the company has steady freight back toward the driver\'s home. They take Atlanta: the next day the truck reloads 15 miles from delivery, and the driver gets home on time. The $2,400 load would have meant 250 empty miles to find the next load.' },
      practical: { title: 'Which load?', blocks: [
        { exercise: { type: 'choose', prompt: 'Truck empty in Columbus. Load C: 60 empty miles, 540 loaded, $1,620. Load D: 10 empty miles, 520 loaded, $1,530. The driver\'s home time is due near Load D\'s delivery city in two days. Which do you choose?', options: [
          { text: 'Load C: it pays $90 more', correct: false, why: 'Per total mile it is $2.70 against $2.89 for D, and D supports the home time.' },
          { text: 'Load D: more per total mile, and it ends near home when home time is due', correct: true, why: '$1,530 / 530 = $2.89 per total mile, against $1,620 / 600 = $2.70.' },
          { text: 'Neither: wait for a better load', correct: false, why: 'Both are reasonable; waiting costs a day.' },
          { text: 'Load C, then deadhead home', correct: false, why: 'Lower revenue per mile plus extra empty miles.' }
        ] } }
      ] },
      check: [
        { t: 'mc', q: 'Why compare loads on revenue per total mile?', o: ['Brokers quote rates that way, so it matches the paperwork', 'Empty miles to the pickup cost fuel, hours and wear but earn nothing', 'It makes the loaded rate per mile look higher in reports', 'Customers ask carriers to report it on each invoice'], a: 1, e: 'All miles cost money; only loaded miles pay.' },
        { t: 'mc', q: 'What is a backhaul?', o: ['A load carried on the trailer\'s rear axle group', 'A load that brings the truck back toward where you need it', 'A load the receiver sends back to the shipper as refused', 'A fee charged when a truck has to return to the shipper'], a: 1, e: 'It reduces empty miles back toward your network or the driver\'s home.' },
        { t: 'mc', q: 'Load A pays $1,500 with 180 empty and 500 loaded miles. What is its revenue per total mile?', o: ['$3.00', '$2.21', '$2.50', '$8.33'], a: 1, e: '$1,500 / (180 + 500) = $2.21.' },
        { t: 'tf', q: 'The driver\'s hours and home time come before revenue when choosing the next load.', a: true, e: 'A plan that breaks the driver\'s week is a bad plan.' }
      ],
      takeaways: ['Compare loads on revenue per total mile.', 'Look at where the load leaves the truck.', 'Backhauls bring trucks back toward your freight or home.', 'Hours and home time come first.'],
      tips: ['Keep notes on which delivery areas reload easily.', 'Use the calculators for revenue per mile when comparing.'],
      mistakes: ['Choosing on loaded rate per mile only.', 'Booking into a weak market on a Friday.']
    },
    {
      id: 'l3', title: 'Communicating at Volume', minutes: 12,
      objectives: ['Keep messages to many drivers and customers consistent with templates', 'Prioritize messages so urgent ones are never buried', 'Keep a record others can follow'],
      body: [
        `A dispatcher with a full board can handle well over a hundred messages and calls a day. Without a system, the urgent one gets lost between twenty routine check-ins.`,
        { h: 'Triage the inbox' },
        { table: { head: ['Type', 'Example', 'Response'], rows: [
          ['Safety', 'Breakdown on a shoulder, crash, unsafe weather', 'At once, by phone'],
          ['Time-critical', 'Late for an appointment, refused at a dock', 'Within minutes'],
          ['Routine', 'Loaded, empty, check-in on plan', 'Acknowledge; update the board'],
          ['Admin', 'Paperwork questions, pay questions', 'Batch at a set time, or route to the owner']
        ] } },
        { h: 'Templates' },
        `Use the same templates for dispatch instructions, change notices and customer updates. Templates make messages faster to write and easier to read, and they stop you forgetting a field. The Desk Tools message builder can help.`,
        { h: 'One record' },
        `Keep load communication in the load record or the company's messaging system, not only in personal texts. When someone else takes over, or billing or claims need proof, it is all there.`,
        { callout: { kind: 'warning', title: 'Drivers read messages only when stopped', text: 'Write messages so drivers can read them when stopped. Drivers must not text while driving; expect replies when they are safely parked, and call for anything urgent.' } }
      ],
      example: { title: 'The buried message', text: 'At 14:10 a driver messages "dock says no appointment, they won\'t unload". It sits under twelve routine check-ins. At 15:30 the dispatcher sees it; the dock has closed. After that, the dispatcher sets the messaging tool to flag words like "refused", "won\'t", "accident" and "broke down", and scans for flags first.' },
      practical: { title: 'Sort the inbox', blocks: [
        { exercise: { type: 'classify', prompt: 'How fast does each message need you?', categories: ['At once', 'Within minutes', 'Acknowledge and update', 'Batch later'], items: [
          { text: '"Tire blew, I\'m on the shoulder"', answer: 'At once', why: 'A driver on the shoulder is a safety issue: answer at once.' },
          { text: '"Receiver says we\'re not on the schedule"', answer: 'Within minutes', why: 'Time-critical: the dock may close.' },
          { text: '"Loaded, leaving shipper now"', answer: 'Acknowledge and update', why: 'Routine; update the board.' },
          { text: '"Question about last week\'s pay"', answer: 'Batch later', why: 'Route to payroll or handle at a set time.' }
        ] } }
      ] },
      check: [
        { t: 'mc', q: 'Why use templates for dispatch messages?', o: ['Customers require a set format in the contract', 'Faster to write, easier to read, and fewer missing fields', 'They replace the need to call drivers at all', 'The TMS can\'t store messages without them'], a: 1, e: 'Consistency saves time and errors.' },
        { t: 'mc', q: 'Where should load communication be kept?', o: ['In the dispatcher\'s personal phone, for quick access', 'In the load record or company messaging system', 'In a notebook on the dispatch desk', 'In the driver\'s own message history'], a: 1, e: 'Others must be able to follow it, and billing and claims may need it.' },
        { t: 'tf', q: 'Drivers should read and answer dispatch messages when safely stopped, not while driving.', a: true, e: 'Call for anything urgent.' }
      ],
      takeaways: ['Triage: safety, time-critical, routine, admin.', 'Templates for instructions, changes and updates.', 'One record others can follow.', 'Write for drivers to read when stopped.'],
      tips: ['Flag words that signal trouble.', 'Batch admin questions at set times.'],
      mistakes: ['Answering in arrival order.', 'Keeping load details only in personal texts.']
    }
  ]
});

/* ---------- Dispatch Expert: leading the dispatch floor ---------- */
const DISPATCH_EXP = {
  id: 'dspexpert', dept: 'operations', tier: 'Expert', label: 'Dispatch Expert',
  level: 'Dispatch Expert', title: 'Leading the Dispatch Floor', short: 'Dispatch Expert',
  icon: 'route', color: 'var(--track-operations)', certTitle: 'Dispatch Floor Leader Certified',
  summary: 'For dispatch leads and supervisors: design how the board is split, set clear decision rights, assign loads fairly, run the floor through a disruption, learn from failed loads and build standard work that new dispatchers can follow.',
  outcomes: [
    'Design how trucks, drivers and customers are split across dispatchers',
    'Set clear decision rights and escalation rules for the floor',
    'Assign loads fairly and handle driver disputes with records',
    'Run the dispatch floor through a major disruption',
    'Review failed loads and turn them into better standard work'
  ],
  modules: [
    {
      id: 'm1', title: 'Running the Floor', summary: 'How the board is split, and who decides what.',
      lessons: [
        {
          id: 'l1', title: 'Designing the Board', minutes: 14,
          objectives: ['Compare common ways of splitting work across dispatchers', 'Set a board size a dispatcher can run well', 'Plan cover for breaks, absences and shift changes'],
          body: [
            `How you split the work decides how well the floor runs. There is no single right model; each has trade-offs.`,
            { table: { head: ['Model', 'How it works', 'Strengths', 'Watch for'], rows: [
              ['Driver manager', 'Each dispatcher owns a group of drivers end to end', 'Strong driver relationships, clear ownership', 'Uneven workload; gaps when the dispatcher is out'],
              ['Planner and driver manager', 'Planners book and plan loads; driver managers handle drivers and the trip', 'Specialists, better planning', 'Handoffs between planner and driver manager'],
              ['Customer or lane desks', 'Dispatchers own customers or lanes', 'Deep customer knowledge', 'Drivers deal with many dispatchers']
            ] } },
            { h: 'Board size' },
            `How many trucks one dispatcher can run depends on the freight: short local runs with many stops need far more attention than long one-stop loads. Set board sizes from your own data: messages per truck, exceptions per day, and how often trucks go empty without a plan. If a dispatcher\'s board is always behind, the board is too big or the work is badly split.`,
            { h: 'Cover' },
            { ul: ['Every board has a named backup who knows it', 'Breaks and lunches are covered, not left to chance', 'Shift changes use a written handover', 'Absences are planned: the board is split or covered before the day starts'] },
            { callout: { kind: 'info', title: 'Ask the team', text: 'Dispatchers and drivers know where the current model hurts. Ask both before changing it, and change one thing at a time.' } }
          ],
          example: { title: 'The overloaded desk', text: 'One dispatcher runs 24 trucks of short regional loads; another runs 24 trucks of long one-stop loads. The first is always behind, the second has spare time. The lead moves to boards sized by workload: 15 regional trucks against 28 long-haul trucks. Late check calls drop and both dispatchers finish their planning blocks.' },
          practical: { title: 'Pick the model', blocks: [
            { exercise: { type: 'choose', prompt: 'Drivers complain they talk to a different dispatcher on every load, and handoffs between dispatchers lose information. Which change addresses this best?', options: [
              { text: 'Move to a driver manager model, or add a named driver manager alongside planners', correct: true, why: 'Gives each driver one owner and reduces handoffs.' },
              { text: 'Add more customer desks', correct: false, why: 'More desks mean more people per driver.' },
              { text: 'Ask drivers to call the main number instead', correct: false, why: 'Makes ownership even less clear.' },
              { text: 'Tell dispatchers to write longer notes', correct: false, why: 'Helps a little, but doesn\'t fix the ownership problem.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'How should board size be set?', o: ['The same number of trucks for every dispatcher on the floor', 'From the work: messages, exceptions and freight type', 'By seniority, with more trucks for longer service', 'By what the TMS screen can display at once'], a: 1, e: 'Workload depends on the freight, not on a fixed number.' },
            { t: 'mc', q: 'What is a main weakness of the driver manager model?', o: ['Drivers can\'t build a relationship with a dispatcher', 'Uneven workload and gaps when the dispatcher is out', 'Customers get too much attention from the floor', 'It needs more trucks than the other models'], a: 1, e: 'Plan cover and balance boards.' },
            { t: 'tf', q: 'Every board should have a named backup who knows it.', a: true, e: 'Cover prevents gaps when a dispatcher is out.' }
          ],
          takeaways: ['Driver manager, planner and driver manager, or customer desks: each has trade-offs.', 'Size boards by workload, using your own data.', 'Named backups and written handovers.', 'Ask dispatchers and drivers before changing the model.'],
          tips: ['Review board sizes when freight mix changes.', 'Keep one page describing each board.'],
          mistakes: ['Equal truck counts for very different freight.', 'Changing the whole model at once.']
        },
        {
          id: 'l2', title: 'Decision Rights and Escalations', minutes: 13,
          objectives: ['Write down which decisions dispatchers, leads and managers own', 'Make safety decisions unambiguous', 'Make escalation fast and safe for dispatchers'],
          body: [
            `When nobody knows who decides, decisions are slow or made by the wrong person. Write down who owns what, and make it easy to escalate.`,
            { table: { head: ['Decision', 'Typical owner', 'Escalate when'], rows: [
              ['Assigning a load inside the plan', 'Dispatcher', 'It breaks home time or a customer rule'],
              ['Accepting a load from a new broker or customer', 'Dispatcher, after company vetting', 'Vetting fails or something looks wrong'],
              ['Rate below the company\'s minimum for the lane', 'Lead or pricing', 'Always'],
              ['Driver stopping for weather or fatigue', 'The driver', 'Never overridden: support it and replan'],
              ['Repair spending', 'Maintenance', 'Always: dispatch doesn\'t approve repairs'],
              ['Crash, injury, hours question', 'Safety', 'At once']
            ] } },
            { callout: { kind: 'safety', title: 'Safety is never a dispatch decision to override', text: 'A driver\'s decision to stop for safety is final. No one on the floor may pressure a driver to drive in unsafe conditions or beyond their hours (49 CFR 390.6, 392.14). Put that in writing for the team.' } },
            { h: 'Make escalation easy' },
            `Escalation should be quick and never punished. Give dispatchers a simple rule ("unsure? escalate with the facts and your recommendation"), a named lead for each shift, and a response time. Thank people for escalating in doubt, even when the answer was "go ahead".`,
            { note: 'Owners differ between companies. Use the escalation matrix to confirm yours.' }
          ],
          example: { title: 'The rate nobody owned', text: 'Dispatchers kept booking loads below cost on a weak lane because "nobody said not to". The lead writes a one-page decision list: rates below the lane minimum go to the lead with a reason. Within a month, below-minimum loads drop and the ones still booked have a written reason.' },
          practical: { title: 'Who decides?', blocks: [
            { exercise: { type: 'classify', prompt: 'Who owns each decision?', categories: ['Dispatcher', 'Lead or pricing', 'The driver', 'Safety or maintenance'], items: [
              { text: 'Which of two on-plan loads a truck takes', answer: 'Dispatcher', why: 'Choosing within the plan is the dispatcher\'s call.' },
              { text: 'A rate below the lane minimum', answer: 'Lead or pricing', why: 'Above the dispatcher\'s authority.' },
              { text: 'Stopping because of black ice', answer: 'The driver', why: 'The driver\'s safety decision.' },
              { text: 'Approving a $1,200 repair', answer: 'Safety or maintenance', why: 'Maintenance owns repair approvals.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'Who decides that a driver should stop for unsafe weather?', o: ['The dispatcher, based on the delivery time', 'The driver; the floor supports it and replans', 'The lead, after checking the forecast for the route', 'The customer, if the load is time-critical'], a: 1, e: 'The driver decides; never pressure a driver to continue.' },
            { t: 'mc', q: 'What makes escalation work on a dispatch floor?', o: ['Escalating once a load has clearly failed, to save the lead\'s time', 'A simple rule, a named lead per shift and no blame for escalating in doubt', 'Sending each question to the operations manager to decide', 'Letting dispatchers decide everything to save time'], a: 1, e: 'Quick, clear and safe to use.' },
            { t: 'tf', q: 'Dispatch may approve repair spending when the driver is waiting.', a: false, e: 'Repairs are maintenance decisions.' }
          ],
          takeaways: ['Write down who owns each decision.', 'Safety decisions belong to the driver and safety.', 'Escalate with facts and a recommendation.', 'Never punish escalation made in doubt.'],
          tips: ['Review the decision list after every incident.', 'Post the shift lead\'s name where everyone sees it.'],
          mistakes: ['"Nobody said not to" decisions.', 'Leads who are hard to reach.']
        }
      ]
    },
    {
      id: 'm2', title: 'Hard Calls', summary: 'Fair load assignment, driver disputes, and running a disruption day.',
      lessons: [
        {
          id: 'l1', title: 'Fair Load Assignment and Driver Disputes', minutes: 14,
          objectives: ['Assign loads in a way drivers can see is fair', 'Handle a driver dispute with facts and records', 'Recognize and stop coercion on the floor'],
          body: [
            `Drivers talk to each other. If they believe the good loads go to favorites, trust and retention suffer fast. Fairness has to be visible, not only intended.`,
            { h: 'Make it fair, and show it' },
            { ul: ['Use clear rules for assigning loads: hours, location, equipment, home time, then rotation', 'Record why a load went to a driver when it isn\'t obvious', 'Watch miles and pay across drivers of the same type; ask why when they differ a lot', 'Explain decisions when drivers ask'] },
            { h: 'Handling a dispute' },
            { ol: ['Listen fully and write down the complaint', 'Check the facts: load history, messages, hours, what was promised', 'Decide, or escalate if it is above your authority (pay, discipline)', 'Explain the outcome and what changes, if anything', 'Record it'] },
            { callout: { kind: 'warning', title: 'Coercion', text: 'Threatening a driver with fewer loads, lost pay or their job for refusing to break the rules is coercion under 49 CFR 390.6, and the company is responsible for it. A lead who sees it must stop it and report it, as company policy requires.' } }
          ],
          example: { title: '"Only the favorites get home"', text: 'A driver says the same three drivers always get loads home on Friday. The lead checks eight weeks of records: those drivers are on a local fleet with home time every night; others were planned home but two missed it because of late loads. The lead shows the driver the data, apologizes for the two misses, and adds a Friday-home check to Thursday planning.' },
          practical: { title: 'What would you do?', blocks: [
            { exercise: { type: 'choose', prompt: 'You overhear a dispatcher tell a driver: "If you won\'t drive the extra two hours, don\'t expect good loads next week." What do you do?', options: [
              { text: 'Nothing: the driver can decide', correct: false, why: 'This is a threat for refusing to break the rules: coercion.' },
              { text: 'Step in, make clear the driver must not exceed hours, replan the load, and report it as policy requires', correct: true, why: 'Stop it, fix the plan and record it.' },
              { text: 'Talk to the dispatcher privately next month', correct: false, why: 'Too late, and the driver is still under pressure.' },
              { text: 'Ask the driver whether they felt pressured', correct: false, why: 'Useful later, but act on what you heard now.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'How do you make load assignment visibly fair?', o: ['Give the best-paying loads to the most experienced drivers first', 'Clear rules, records of non-obvious choices and checking miles and pay across drivers', 'Let drivers pick their own loads from the board, first come first served', 'Rotate loads in a fixed order, whatever each driver\'s hours or location'], a: 1, e: 'Rules plus evidence drivers can see.' },
            { t: 'mc', q: 'A dispatcher threatens a driver with worse loads for refusing to exceed hours. What is this?', o: ['Normal pressure to keep freight moving', 'Coercion, which is prohibited (49 CFR 390.6)', 'Acceptable if the customer needs the load', 'A pay dispute for payroll to handle'], a: 1, e: 'Stop it and report it.' },
            { t: 'tf', q: 'In a driver dispute, check load history, messages and promises before deciding.', a: true, e: 'Facts first.' }
          ],
          takeaways: ['Fair rules, records and checks across drivers.', 'Disputes: listen, check facts, decide or escalate, explain, record.', 'Coercion is prohibited; stop it and report it.', 'Show drivers the evidence.'],
          tips: ['Review miles and home time across drivers monthly.', 'Keep dispute notes factual.'],
          mistakes: ['"Favorites" nobody can explain.', 'Ignoring threats because the load got delivered.']
        },
        {
          id: 'l2', title: 'Running a Disruption Day', minutes: 14,
          objectives: ['Set up the floor for a major disruption: weather, system outage or peak', 'Prioritize loads and customers with a clear rule', 'Keep a communication rhythm with drivers, customers and management'],
          body: [
            `A storm closes highways, the TMS goes down, or a holiday peak doubles the load count. On those days the floor needs a plan, not forty individual decisions.`,
            { h: 'Set up' },
            { ol: ['Name one person in charge of the floor for the day', 'Build a single disruption board: affected trucks, loads, drivers and status', 'Agree the priority rule: safety first, then time-critical and temperature-controlled freight, then key customers, then the rest', 'Set an update rhythm: for example drivers as needed, customers every few hours, management twice a day', 'Decide what you will stop doing today'] },
            { h: 'If systems go down' },
            `Have a fallback you have tested: a printed or offline copy of the board, phone lists, and a paper log for messages and times. Write down everything done on paper so it can be entered when systems return.`,
            { callout: { kind: 'safety', title: 'Weather', text: 'Drivers decide to stop in hazardous conditions. On a storm day, plan for trucks stopping: tell customers early, protect drivers\' hours and parking, and never push to keep a schedule.' } },
            { h: 'Afterwards' },
            `Run a short review: what worked, what didn't, what to change in the plan. Thank the team; disruption days are hard.`
          ],
          example: { title: 'The outage', text: 'The TMS is down from 07:00 to 13:00. The lead takes charge, prints the last board export, assigns each dispatcher their trucks on paper, and sets check calls every two hours. Customer service sends a short message to key customers. When the system returns, the paper logs are entered by 15:00. In the review, the team adds a daily board export to the fallback plan.' },
          practical: { title: 'Priority order', blocks: [
            { exercise: { type: 'order', prompt: 'A storm day. Put these in priority order.', items: [
              'Driver stranded in a closure, low on fuel',
              'Loaded reefer with frozen food, delivery tomorrow',
              'Key customer\'s dry load, delivery tomorrow',
              'Empty truck waiting for a next load'
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'What is the first step in setting up the floor for a disruption?', o: ['Call the customers first, before doing anything else', 'Name one person in charge of the floor for the day', 'Cancel the loads booked for the day', 'Wait for the TMS or the weather to recover'], a: 1, e: 'One person in charge prevents conflicting decisions.' },
            { t: 'mc', q: 'Why write everything down on paper during a systems outage?', o: ['Paper notes are needed for the insurance company', 'So actions and times can be entered when systems return', 'Paper is faster than any computer system', 'So drivers can sign each note at delivery'], a: 1, e: 'Billing, claims and the next shift need the record.' },
            { t: 'tf', q: 'On a storm day the floor should plan for trucks stopping and tell customers early.', a: true, e: 'Drivers decide to stop; plan for it.' }
          ],
          takeaways: ['One person in charge, one disruption board.', 'Priority rule: safety, time-critical and temperature, key customers, the rest.', 'Set an update rhythm.', 'Test a fallback for system outages; review afterwards.'],
          tips: ['Export the board daily so a fallback exists.', 'Keep a disruption checklist in the shared drive and on paper.'],
          mistakes: ['Everyone deciding on their own.', 'No record during an outage.']
        }
      ]
    },
    {
      id: 'm3', title: 'Getting Better', summary: 'Learn from failed loads and build standard work.',
      lessons: [
        {
          id: 'l1', title: 'Load Reviews: Learning From Failed Loads', minutes: 13,
          objectives: ['Choose which loads to review', 'Run a short, blameless load review', 'Turn findings into changes with owners'],
          body: [
            `A missed delivery, a refused load or an unbilled detention costs money once. If nothing changes, it costs again next week.`,
            { h: 'What to review' },
            { ul: ['Missed or late appointments with a customer impact', 'Refused or damaged loads', 'Detention or accessorials not billed', 'Safety-related events from the dispatch side (pressure, hours)', 'A few good saves: what went right'] },
            { h: 'A 20-minute review' },
            { ol: ['Timeline from the load record and messages', 'Where did the plan and reality split?', 'Why: look for the system cause, not just the person', 'One or two actions with an owner and a date', 'Check next month whether it worked'] },
            { compare: {
              yes: { title: 'System fixes', items: ['Add the missing field to the dispatch template', 'Add a "next load booked?" column to the board', 'Change the decision list'] },
              no: { title: 'Weak fixes', items: ['"Be more careful"', 'A reminder email', 'A warning in someone\'s file without a change'] }
            } }
          ],
          example: { title: 'Three missed appointments', text: 'Three loads missed the same receiver\'s 06:00 appointments in a month. Reviews show each driver arrived on time at the wrong gate: the receiver\'s instructions were in an email but not in the dispatch template. Action: add "check-in instructions" to the template (owner: lead, this week) and to the customer record (owner: customer service). No misses the next month.' },
          practical: { title: 'Strong or weak?', blocks: [
            { exercise: { type: 'classify', prompt: 'Is each action a strong or weak fix?', categories: ['Strong (system)', 'Weak (person)'], items: [
              { text: 'Add check-in instructions to the dispatch template', answer: 'Strong (system)', why: 'Every dispatcher gets the help.' },
              { text: 'Tell the dispatcher to read emails more carefully', answer: 'Weak (person)', why: 'Doesn\'t change what the next person faces.' },
              { text: 'Store receiver rules in the customer record', answer: 'Strong (system)', why: 'Rules in the record are findable by everyone.' },
              { text: 'Send a reminder to the team', answer: 'Weak (person)', why: 'Reminders fade and change nothing in the system.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'What is the aim of a load review?', o: ['Decide who pays for the failed load', 'Find the system cause and change it', 'Prepare a report for the customer', 'Grade the dispatcher\'s performance'], a: 1, e: 'Fix causes so it doesn\'t happen again.' },
            { t: 'mc', q: 'Why review some good saves too?', o: ['To balance the number of reviews each month', 'They show what works and are easier to learn from', 'Customers ask to see the good loads', 'To decide on bonuses for dispatchers'], a: 1, e: 'Learning from success spreads good practice.' },
            { t: 'tf', q: 'Each action from a load review needs an owner and a date.', a: true, e: 'Otherwise it doesn\'t happen.' }
          ],
          takeaways: ['Review failed loads and some good saves.', 'Timeline, split point, system cause, actions, follow-up.', 'Prefer system fixes.', 'Owners and dates.'],
          tips: ['Keep reviews short and regular.', 'Share findings with all shifts.'],
          mistakes: ['Reviews that end with "be careful".', 'Never checking whether the fix worked.']
        },
        {
          id: 'l2', title: 'Standard Work for Dispatch', minutes: 13,
          objectives: ['Build the standard work a dispatch floor needs', 'Onboard a new dispatcher with a planned ramp-up', 'Keep standards current'],
          body: [
            `Standard work is the agreed best way to do common tasks. It doesn't make dispatch robotic; it frees attention for the hard parts.`,
            { h: 'What to standardize' },
            { table: { head: ['Item', 'Example'], rows: [
              ['Templates', 'Dispatch instructions, change notices, customer updates, handover'],
              ['Checklists', 'Booking a load, vetting a new broker, end of shift'],
              ['The board', 'Columns, colors and what counts as an exception'],
              ['Rhythm', 'Planning blocks, check-call times, daily review of empty trucks'],
              ['Decision list', 'Who decides what, and how to escalate']
            ] } },
            { h: 'Onboarding a dispatcher' },
            { ol: ['Shadow an experienced dispatcher', 'Run a small board with a mentor watching', 'Take a normal board with daily check-ins', 'Work alone, with weekly reviews of a few loads'] },
            `Move to the next step when the work shows it is ready, not on a fixed date.`,
            { h: 'Keep it current' },
            `Date every standard, name an owner, and review after incidents and changes in customers or systems. Ask dispatchers what is out of date; they will know.`
          ],
          example: { title: 'Two weeks faster', text: 'New dispatchers took about two months to run a normal board. The lead writes the templates, booking checklist and board guide, and sets the four-step ramp-up. The next two hires run a normal board in six weeks, with fewer missed check calls in their first month.' },
          practical: { title: 'Ramp-up', blocks: [
            { exercise: { type: 'order', prompt: 'Put the onboarding steps in order.', items: [
              'Shadow an experienced dispatcher',
              'Run a small board with a mentor watching',
              'Take a normal board with daily check-ins',
              'Work alone, with weekly load reviews'
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'What does standard work do for dispatchers?', o: ['Removes the need for judgment in daily work', 'Frees attention for the hard parts by settling the common tasks', 'Lets the company hire with no training', 'Replaces the TMS for most daily tasks'], a: 1, e: 'Standards for common work, judgment for the rest.' },
            { t: 'mc', q: 'When should a new dispatcher move to the next onboarding step?', o: ['After a fixed number of weeks for everyone', 'When their work shows they are ready', 'When the floor is short of staff', 'When they ask to move up'], a: 1, e: 'Readiness, shown in the work.' },
            { t: 'tf', q: 'Standards should be dated, owned and reviewed after incidents.', a: true, e: 'Otherwise they go out of date.' }
          ],
          takeaways: ['Standardize templates, checklists, the board, rhythm and decisions.', 'Onboard in steps, moving on readiness.', 'Date and own every standard.', 'Ask dispatchers what is out of date.'],
          tips: ['Keep standards where dispatchers work.', 'Use load reviews to update standards.'],
          mistakes: ['Standards nobody can find.', 'Throwing a new dispatcher onto a full board.']
        }
      ]
    }
  ],
  final: { id: 'dspexpert-final', kind: 'exam', title: 'Dispatch Expert Final: The Storm Week', minutes: 25 }
};
TRACKS.push(DISPATCH_EXP);
