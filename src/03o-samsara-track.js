/* ---------------------------------------------------------------------------
   CONTENT — SAMSARA ACADEMY (department): Beginner, Advanced and Expert.
   Task-based lessons for office staff who use the company's Samsara account.
   Rules for this content:
   - No invented screens, menu names or click paths. Each task shows a
     screenshot slot ({ shot }) that stays "Awaiting verified screenshot"
     until a trainer uploads a real, redacted screen from the company's own
     account (src/05t-screenshots.js). Slots are registered in 05u.
   - Every lesson separates what an employee may do from what to escalate,
     and says that roles differ: not everyone sees the same options.
   - Product facts come from the Samsara sources already listed on the
     Samsara platform page (03l-software.js). Regulations: 49 CFR 396.11
     (DVIR), 395.30 (ELD record edits), 395.34 (ELD malfunctions).
   - Units, people and events are fictional.
   --------------------------------------------------------------------------- */
const roleNote = (app) => ({ callout: { kind: 'info', title: 'Your screen depends on your role', text: `Each company sets up its own ${app} account. Administrators decide which roles exist and what each role can see and change, so your menus may not match a colleague's or the screenshot. If a task needs an option you don't have, ask your supervisor or administrator. Never use someone else's login to get around it.` } });
const howNote = (app) => ({ note: `Click-by-click steps are added only from verified screenshots of your company's own ${app} account. Until your trainer adds one, ask them to show you the screen, or use ${app}'s official help center.` });

const SAMSARA = {
  id: 'samsara', dept: 'samsara', tier: 'Beginner',
  level: 'Samsara Beginner', title: 'Samsara Essentials', short: 'Sam. Beginner',
  icon: 'activity', color: 'var(--track-samsara)', certTitle: 'Samsara Essentials Certified',
  summary: 'The everyday Samsara tasks for coordinators and office staff: use your account safely, find a vehicle and judge how current its data is, review DVIR defects, and triage an engine fault alert, knowing what is yours to do and what to escalate.',
  outcomes: ['Use your Samsara login safely and work within your role', 'Find a vehicle and judge whether its location and status are current', 'Review a DVIR defect and know who may sign off the repair', 'Triage an engine fault alert with the driver and hand it off cleanly'],
  modules: [
    {
      id: 'm1', title: 'Getting Started', summary: 'Your account, your role, and reading a vehicle\'s status.',
      lessons: [
        {
          id: 'l1', title: 'Your Samsara Account, Role and Safe Use', minutes: 12,
          objectives: ['Describe what each office team uses Samsara for', 'Explain why your role limits what you can see and change', 'Protect your login and the data you can see'],
          body: [
            `Samsara is the company's **[[Telematics|telematics]]** platform. Devices in each truck send location, engine data, safety events and Hours of Service records to Samsara's cloud. The office works with them in a web dashboard, and drivers use the Samsara Driver App.`,
            { table: { head: ['Team', 'Uses Samsara for', 'Usually owns'], rows: [
              ['Maintenance', 'Engine fault alerts, DVIR defects, meters, location for roadside service', 'Repairs and maintenance records'],
              ['Dispatch', 'Where trucks are, ETAs, which truck is closest', 'Loads and driver plans'],
              ['Safety and compliance', 'Safety events, dash-cam video, coaching, Hours of Service', 'Driver behavior and log compliance'],
              ['Fleet management', 'Fuel, idle time, utilization, reports', 'Costs and decisions'],
              ['Administrators', 'Users, roles, alert rules, settings', 'Who can do what in the account']
            ] } },
            { shot: 'samsara.home' },
            { h: 'Your role decides your screen' },
            `Samsara accounts are set up per company. An administrator gives each user a role, and may limit which vehicles, drivers or features that user can see. Two coordinators at the same company can see different menus. That is deliberate: driver locations, video and logs are personal data, and not every job needs them.`,
            roleNote('Samsara'),
            { h: 'Protect the account' },
            { ul: [
              'Use only your own login. Shared logins hide who did what and break the audit trail.',
              'Use the sign-in protection your company requires, such as a second sign-in step.',
              'Lock your screen when you step away. The dashboard shows live locations.',
              'Never send a login code or password to anyone, including "Samsara support" or IT by phone.',
              'Use what you see only for your job. Don\'t look up drivers out of curiosity or share locations outside the company.'
            ] },
            { compare: {
              yes: { title: 'You can do', items: ['Use the features your role shows you', 'Ask your trainer for a walkthrough', 'Report a screen or option you think you should have', 'Report a lost device or suspicious login right away'] },
              no: { title: 'Escalate, don\'t decide', items: ['Getting access to features or vehicles outside your role (administrator)', 'Changing settings, alert rules or users (administrator)', 'Sharing a driver\'s location or video outside the company (supervisor, security)', 'Any request for your login or code (security)'] }
            } },
            howNote('Samsara')
          ],
          example: { title: 'The missing safety tab', text: 'A new coordinator follows a colleague\'s screen during training and notices that their own account doesn\'t show dash-cam video. The colleague offers to log them in with their account "just for today". The coordinator declines and asks the supervisor instead. The supervisor explains that video access is limited to safety staff. If maintenance needs a clip for a damage repair, safety sends the relevant still or summary.' },
          practical: { title: 'Mine, or ask first?', exercise: { type: 'classify', prompt: 'Sort each task for a maintenance coordinator.', categories: ['Mine to do', 'Ask first'], items: [
            { text: 'Look up where T-412 is to send a mobile mechanic', answer: 'Mine to do', why: 'Location for roadside service is part of the job.' },
            { text: 'Change who receives engine fault alerts', answer: 'Ask first', why: 'Alert rules are administrator settings.' },
            { text: 'Give a broker access to the live map for a load', answer: 'Ask first', why: 'Sharing location outside the company needs approval.' },
            { text: 'Read the DVIR defects reported on your units today', answer: 'Mine to do', why: 'Reviewing defects is core maintenance work.' },
            { text: 'Log in with a manager\'s account to see a report you lack', answer: 'Ask first', why: 'Never use another person\'s login. Ask for access.' }
          ] } },
          check: [
            { t: 'mc', q: 'Which team usually owns dash-cam safety events and coaching?', o: ['Maintenance', 'Safety and compliance', 'Dispatch', 'Accounts payable'], a: 1, e: 'Safety owns events and coaching. Maintenance acts when an event points to a mechanical cause.' },
            { t: 'tf', q: 'If your screen lacks an option a colleague has, your account is probably broken.', a: false, e: 'Roles differ on purpose. Ask your supervisor or administrator whether you need that access.' },
            { t: 'wwyd', q: 'A caller says they are from Samsara support and asks for the code your sign-in just sent you. You:', o: ['Read it out, since support needs it to help', 'Refuse, end the call and report it to security', 'Send it by email instead of phone', 'Ask them to call back later for it'], a: 1, e: 'Nobody legitimate asks for a sign-in code. Report the attempt.' }
          ],
          takeaways: ['Samsara serves several teams; each owns different signals.', 'Your role decides what you see and change, and that is deliberate.', 'Use only your own login and protect sign-in codes.', 'Ask for access; never borrow it.'],
          tips: ['Keep a short list of who owns what: alerts, users, video, logs.', 'When the screen differs from training, tell your trainer so the screenshot can be updated.'],
          mistakes: ['Sharing a login "just for today".', 'Changing a setting because the option was visible, without asking who owns it.']
        },
        {
          id: 'l2', title: 'Finding a Vehicle and Reading Its Status', minutes: 13,
          objectives: ['Find a vehicle\'s location and check how recent it is', 'Read a vehicle\'s status before calling the driver', 'Use location data only for the job in front of you'],
          body: [
            `The most common Samsara task in maintenance is simple: *where is the truck, and what is it doing?* You need it to send roadside service, choose a shop, or plan a repair around a load.`,
            { shot: 'samsara.fleet-map' },
            { h: 'Check how fresh the data is' },
            `Every location comes with a time. A location from two minutes ago is useful; one from three hours ago may be badly wrong. Before you act, check when the vehicle last reported.`,
            { table: { head: ['What you see', 'Likely meaning', 'What to do'], rows: [
              ['Recent update, moving', 'Truck is driving', 'Plan around the route; call only when safe for the driver'],
              ['Recent update, stopped with engine running', 'Idling: a break, a dock, or a problem', 'Compare with the plan; ask dispatch before calling'],
              ['Recent update, engine off', 'Parked', 'Normal at a stop or a shop'],
              ['No update for a long time', 'Truck off, poor signal, device unplugged or damaged', 'Don\'t assume. Confirm with the driver or dispatch; tell security if it\'s unexpected']
            ] } },
            { shot: 'samsara.vehicle' },
            `A vehicle's page usually brings together its location, recent trips, assigned driver, any active engine faults and recent inspections. Exactly what you see depends on your company's setup and your role.`,
            { callout: { kind: 'warning', title: 'Location is sensitive', text: 'A live location tells a thief where a loaded trailer sits. Share it only with verified people who need it for this job, such as the roadside vendor you dispatched. The Security Academy lesson "Verify Before You Share" covers how.' } },
            { compare: {
              yes: { title: 'You can do', items: ['Look up units you\'re working on', 'Give a dispatched vendor the meeting point', 'Ask the driver to confirm the exact spot', 'Note the last update time in the case'] },
              no: { title: 'Escalate, don\'t decide', items: ['A unit that stopped reporting unexpectedly (dispatch, security)', 'Location requests from people you can\'t verify (security)', 'Tracking a driver off duty or for non-work reasons (not allowed)'] }
            } },
            howNote('Samsara')
          ],
          example: { title: 'The three-hour-old dot', text: 'A driver calls about a flat tire on T-427. The map shows the truck at a rest area, so the coordinator starts booking a tire vendor there. Then they notice the last update was three hours ago. The driver confirms they are 90 miles further east: the gateway lost power after a wiring repair last week. The coordinator books the right vendor, and opens a work order to check the gateway wiring.' },
          practical: { title: 'Read the status', exercise: { type: 'choose', prompt: 'T-433 shows "stopped" at a truck stop. Last update: 4 h 10 min ago. Dispatch expected it to be moving. What do you do first?', options: [
            { text: 'Send roadside service to the truck stop shown on the map', correct: false, why: 'The location is over four hours old and may be wrong.' },
            { text: 'Contact the driver and dispatch to confirm where the truck is, and flag the reporting gap', correct: true, why: 'Old data plus an unexpected status needs confirming. A silent unit can also be a security issue.' },
            { text: 'Assume the truck is parked and check again tomorrow', correct: false, why: 'An unexpected silent unit needs action today.' }
          ] } },
          check: [
            { t: 'mc', q: 'Before sending roadside help to a location, what should you check?', o: ['When the vehicle last reported its position', 'The truck\'s paint color in the vehicle file', 'The driver\'s home terminal on file', 'The fuel card limit on the unit'], a: 0, e: 'An old position can be miles from the truck. Confirm with the driver.' },
            { t: 'mc', q: 'A loaded unit stops reporting unexpectedly. Who should you involve?', o: ['Nobody, since it will reconnect', 'Dispatch, and security if it can\'t be explained', 'The customer who owns the freight', 'The tire vendor on the account'], a: 1, e: 'A silent loaded unit can mean a device fault or tampering. Dispatch confirms; security handles a possible theft.' },
            { t: 'tf', q: 'It\'s fine to give a truck\'s live location to a caller who knows the unit number.', a: false, e: 'Knowing a unit number proves nothing. Verify the person and share only what the job needs.' }
          ],
          takeaways: ['Always check how old a location is.', 'Read the vehicle\'s status before you call the driver.', 'A unit that goes silent unexpectedly needs dispatch, and maybe security.', 'Location is sensitive: share the minimum with verified people.'],
          tips: ['Write the last update time into your case notes with the location.', 'Ask the driver for a landmark or mile marker to confirm the map.'],
          mistakes: ['Dispatching a vendor to an hours-old position.', 'Assuming a silent unit is "just a dead zone" without checking.']
        }
      ]
    },
    {
      id: 'm2', title: 'Daily Maintenance Tasks', summary: 'DVIR defects and engine fault alerts.',
      lessons: [
        {
          id: 'l1', title: 'Reviewing a DVIR Defect', minutes: 15,
          objectives: ['Explain what the DVIR rule requires of the carrier', 'Decide whether a reported defect must be fixed before the next trip', 'Know who may sign off a repair in Samsara'],
          body: [
            `Drivers complete their [[DVIR]] in the Samsara Driver App. When a driver reports a defect, it reaches the office, and the company now has a legal duty to act on it.`,
            { h: 'What the rule requires' },
            `Under 49 CFR 396.11, a driver must report any defect or deficiency they find that would affect safe operation or cause a breakdown. Before the vehicle is driven again, the carrier must **repair** the defect or **certify that repair is not needed**. The next driver reviews that certification. Your company decides who may make that certification.`,
            { flow: ['Driver reports defect', 'Office reviews it', 'Repair or certify not needed', 'Sign-off recorded', 'Next driver reviews'] },
            { shot: 'samsara.dvir-list' },
            { h: 'Sort the defect' },
            { table: { head: ['Defect', 'Typical decision', 'Why'], rows: [
              ['Brake air leak, flat or damaged tire, inoperative lights', 'Repair before the next trip', 'Safety items; often out-of-service conditions at roadside inspection'],
              ['Cracked windshield in the driver\'s view', 'Repair or get a qualified decision before the trip', 'Vision rules apply; size and position matter'],
              ['Torn seat cover, broken cup holder', 'Schedule the repair', 'Not a safety item, but still record and fix it'],
              ['"Check engine lamp on"', 'Look up active faults, then decide', 'Could be minor or serious; see the next lesson']
            ] } },
            { shot: 'samsara.dvir-detail' },
            { h: 'Who signs off' },
            `Samsara can record a mechanic's review of a DVIR, but whether *you* may do it depends on your role and company policy. Often only a qualified mechanic or an authorized maintenance lead may mark a defect as corrected or not needing repair. Never sign off a repair you haven't confirmed was done.`,
            { compare: {
              yes: { title: 'You can do', items: ['Review new defects on your units', 'Call the driver for details and photos', 'Open a work order and book the repair', 'Tell dispatch the unit can\'t go until it\'s fixed'] },
              no: { title: 'Escalate, don\'t decide', items: ['Certifying a repair is not needed, unless you are authorized (maintenance lead)', 'Signing off work you haven\'t confirmed (never)', 'Pressure to dispatch a unit with an open safety defect (supervisor, safety)'] }
            } },
            roleNote('Samsara'),
            howNote('Samsara')
          ],
          example: { title: 'The sign-off that wasn\'t', text: 'A post-trip DVIR on T-418 reports "right rear marker lamp out". Dispatch needs the truck at 05:00. A coordinator is tempted to mark the defect corrected, since "it\'s just a lamp". Instead they call the night shop, which replaces the bulb in ten minutes. The technician records the repair and signs off. The 05:00 driver reviews the sign-off and leaves on time, with a record that would stand up at a roadside inspection.' },
          practical: { title: 'Before the next trip?', exercise: { type: 'classify', prompt: 'Sort each reported defect.', categories: ['Fix before next trip', 'Schedule repair'], items: [
            { text: 'Audible air leak at the trailer glad hand', answer: 'Fix before next trip', why: 'Brake system safety item.' },
            { text: 'Driver seat armrest loose', answer: 'Schedule repair', why: 'Comfort item; record and schedule.' },
            { text: 'Left headlamp out', answer: 'Fix before next trip', why: 'Required lighting.' },
            { text: 'Sleeper curtain rail bent', answer: 'Schedule repair', why: 'Not a safety item.' },
            { text: 'Tire tread showing cords', answer: 'Fix before next trip', why: 'Tire failure risk; out-of-service condition.' }
          ] } },
          check: [
            { t: 'mc', q: 'After a driver reports a safety defect, what must happen before the vehicle is driven again?', o: ['The driver signs the same report again before leaving', 'The defect is repaired, or certified as not needing repair', 'Dispatch approves the next load assigned to the unit', 'The DVIR is archived in the app after one business day'], a: 1, e: '49 CFR 396.11 requires repair or certification that repair is unnecessary before the vehicle is operated.' },
            { t: 'mc', q: 'Which reported defect can usually be scheduled rather than fixed before the next trip?', o: ['A brake air leak', 'A tire with cords showing', 'A torn seat cover', 'A headlamp that is out'], a: 2, e: 'A torn seat cover doesn\'t affect safe operation. Record and schedule it.' },
            { t: 'tf', q: 'If Samsara lets you mark a defect corrected, you may do it whenever dispatch needs the truck.', a: false, e: 'Only sign off a repair you have confirmed, and only if your role and company policy authorize you.' }
          ],
          takeaways: ['A reported defect creates a legal duty to repair or certify before the next trip.', 'Sort defects: safety items first, comfort items scheduled.', 'Sign-off authority is set by company policy and role.', 'Never sign off work you haven\'t confirmed.'],
          tips: ['Ask the driver for a photo of every defect.', 'Link the DVIR defect to the work order so the history connects.'],
          mistakes: ['Marking a defect corrected to release a truck faster.', 'Ignoring "minor" defects until they pile up.']
        },
        {
          id: 'l2', title: 'Triaging an Engine Fault Alert', minutes: 14,
          objectives: ['Read the key facts in an engine fault alert', 'Decide urgency together with the driver', 'Record the fault and hand it off cleanly'],
          body: [
            `Samsara reads the fault codes ([[DTC]]) that the truck's own computers store and can send an alert when one appears. The alert tells you that something was detected. It doesn't tell you what the repair is.`,
            { shot: 'samsara.fault' },
            { h: 'Read the alert' },
            { ul: ['**Which unit**, and where it is now', '**Which fault**, and its description', '**Active or not**: is it still present?', '**History**: has this fault appeared on this unit before?', '**Driver and hours**: who is driving and how much time they have left'] },
            { h: 'Decide urgency with the driver' },
            { table: { head: ['Driver reports', 'Urgency', 'Action'], rows: [
              ['Red stop lamp, loss of power, overheating, low air, smoke', 'Stop now', 'Driver pulls over safely; arrange roadside service; tell dispatch'],
              ['Amber lamp, runs normally, derate warning', 'Repair today', 'Book a shop on or near the route'],
              ['No lamp, fault inactive, no symptoms', 'Schedule', 'Add to the next shop visit; watch for repeats']
            ] } },
            { callout: { kind: 'warning', title: 'Safety first', text: 'Never ask a driver to keep going with a red stop lamp, low air pressure or overheating to protect a delivery time. If you\'re unsure, the safe choice is to stop.' } },
            { h: 'Record and hand off' },
            `Open or update the work order in your maintenance system, whether that's Samsara's own maintenance tools or a connected system such as Fleetio. Note the code, time, location, driver's symptoms and your decision. Tell dispatch about any delay.`,
            { compare: {
              yes: { title: 'You can do', items: ['Call the driver and ask about symptoms', 'Tell the driver to stop safely if symptoms are serious', 'Book diagnosis per your approval limits', 'Record the fault and decision'] },
              no: { title: 'Escalate, don\'t decide', items: ['Repairs above your approval limit (supervisor)', 'Clearing or ignoring a repeating fault (maintenance lead)', 'A fault after a crash or with injuries (safety, emergency services)'] }
            } },
            howNote('Samsara')
          ],
          example: { title: 'The same fault, third time', text: 'An aftertreatment fault alert arrives on T-405. The driver reports an amber lamp and normal power. Before booking, the coordinator checks the unit\'s history: the same fault appeared twice this month, and both times it went inactive before anyone looked. This time the coordinator books a diagnosis for that afternoon and notes the repeat pattern for the technician.' },
          practical: { title: 'Set the urgency', exercise: { type: 'classify', prompt: 'Choose the urgency for each report.', categories: ['Stop now', 'Repair today', 'Schedule'], items: [
            { text: 'Fault alert; driver says the red stop lamp is on and power dropped', answer: 'Stop now', why: 'Red lamp plus power loss means stop safely.' },
            { text: 'Fault alert; amber lamp, truck runs normally, 5 h left on the route', answer: 'Repair today', why: 'Get it checked before it gets worse.' },
            { text: 'Fault went inactive within a minute, no lamp, first time seen', answer: 'Schedule', why: 'Watch it and check at the next visit.' },
            { text: 'Driver smells coolant and the temperature gauge is climbing', answer: 'Stop now', why: 'Overheating can destroy the engine; stop safely.' }
          ] } },
          check: [
            { t: 'mc', q: 'What does an engine fault alert tell you?', o: ['Exactly which part to replace', 'That the truck\'s computer detected a problem', 'That the driver caused the problem', 'That the warranty covers the repair'], a: 1, e: 'A code shows what was detected. A technician diagnoses the cause.' },
            { t: 'wwyd', q: 'The driver reports a red stop lamp and low power, 40 minutes from delivery. You:', o: ['Ask them to finish the delivery first', 'Have them stop safely and arrange roadside service', 'Tell them to switch the engine off and on again', 'Wait to see if the fault clears itself'], a: 1, e: 'Red lamp and power loss mean stop. The delivery comes second.' },
            { t: 'mc', q: 'What belongs in the record after triage?', o: ['Only the fault code and the unit number', 'Code, time, location, symptoms and your decision', 'The driver\'s home address and phone number', 'Nothing, since Samsara already keeps the alert'], a: 1, e: 'A complete record lets the next person and the technician pick it up.' }
          ],
          takeaways: ['A fault alert says something was detected, not what to fix.', 'Talk to the driver: symptoms decide urgency.', 'Stop now, repair today, or schedule.', 'Record the fault and decision, and tell dispatch.'],
          tips: ['Check the unit\'s fault history before booking.', 'Save the alert time with the work order to measure response time.'],
          mistakes: ['Booking a repair from the code alone without talking to the driver.', 'Letting a repeating "inactive" fault slide.']
        }
      ]
    }
  ],
  final: { id: 'samsara-final', kind: 'exam', title: 'Samsara Essentials Final: Monday Morning Desk', minutes: 20 }
};

const SAMSARA_ADV = {
  id: 'samadvanced', dept: 'samsara', tier: 'Advanced',
  level: 'Samsara Advanced', title: 'Samsara Workflows', short: 'Sam. Advanced',
  icon: 'activity', color: 'var(--track-samsara)', certTitle: 'Samsara Workflows Certified',
  summary: 'The compliance and safety workflows around Samsara: plan around Hours of Service without touching logs you don\'t own, handle unassigned driving from shop moves and ELD malfunctions, treat dash-cam video as evidence, and respond to alerts routed to you.',
  outcomes: ['Use Hours of Service data to plan repairs, and leave log edits to their owners', 'Prevent and report unassigned driving from shop and yard moves', 'Respond correctly to an ELD malfunction report', 'Handle safety events and video as sensitive evidence', 'Act on alerts routed to you and request rule changes properly'],
  modules: [
    {
      id: 'm1', title: 'Compliance and Safety Support', summary: 'Hours of Service data, ELD malfunctions, and safety events.',
      lessons: [
        {
          id: 'l1', title: 'Hours of Service Data: Read It, Don\'t Rewrite It', minutes: 15,
          objectives: ['Use a driver\'s remaining hours to plan repair timing', 'Explain the rules for log edits and unassigned driving', 'Respond to a driver\'s ELD malfunction report'],
          body: [
            `Samsara records drivers' [[HOS|Hours of Service]] through its [[ELD]]. Maintenance uses that data constantly (*can this driver reach the shop today?*) but rarely owns it. Logs are legal records.`,
            { shot: 'samsara.hos' },
            { h: 'Edits need the driver' },
            `Under 49 CFR 395.30, the carrier may propose an edit to a driver's log, but the driver must review and accept it, and the original record is kept. In most fleets only safety or compliance staff propose edits. A coordinator who spots an error tells them; they don't change it.`,
            { h: 'Unassigned driving: a maintenance problem' },
            `When a truck moves and no driver is logged in, the ELD records **unassigned driving**. The carrier must review it and either assign it to the right driver or explain it. Shop road tests, yard moves and vendor pick-ups are a common source. Before a technician or vendor moves a unit, make sure the move is logged according to company procedure. Afterwards, tell compliance who moved it, when and why.`,
            { h: 'ELD malfunctions' },
            { table: { head: ['Step', 'Who', 'Rule (49 CFR 395.34)'], rows: [
              ['Note the malfunction and tell the carrier', 'Driver', 'Within 24 hours'],
              ['Keep paper logs and rebuild the current period', 'Driver', 'Until the ELD is fixed'],
              ['Repair or replace the device', 'Carrier', 'Within 8 days of learning about it, unless FMCSA grants more time'],
              ['Book the repair and track the deadline', 'Usually maintenance or compliance', 'Company procedure']
            ] } },
            { compare: {
              yes: { title: 'You can do', items: ['Read remaining hours to plan repairs', 'Report a log error you notice to compliance', 'Record who moved a unit during a repair', 'Book an ELD device repair and track the 8-day limit'] },
              no: { title: 'Escalate, don\'t decide', items: ['Proposing or making log edits (compliance)', 'Assigning unassigned driving to a driver (compliance)', 'Asking a driver to drive beyond legal hours (never)', 'Extensions for an ELD repair (compliance)'] }
            } },
            roleNote('Samsara'),
            howNote('Samsara')
          ],
          example: { title: 'The road test nobody logged', text: 'After a brake repair, a technician road-tests T-421 for 12 miles without logging in. Next morning, compliance finds 25 minutes of unassigned driving on the unit. Because the coordinator noted "road test by shop technician, 14:10–14:35" in the work order, compliance can explain the segment within minutes instead of chasing three drivers.' },
          practical: { title: 'Whose move?', exercise: { type: 'classify', prompt: 'Who acts on each item?', categories: ['Coordinator', 'Compliance or safety'], items: [
            { text: 'Recording that a vendor towed T-408 to the shop', answer: 'Coordinator', why: 'You know about the move; write it down and pass it on.' },
            { text: 'Assigning a 25-minute unassigned segment to a driver', answer: 'Compliance or safety', why: 'Log records belong to compliance and the driver.' },
            { text: 'Booking a replacement for a failed ELD device', answer: 'Coordinator', why: 'It\'s a repair with an 8-day limit.' },
            { text: 'Correcting a driver\'s duty status from the office', answer: 'Compliance or safety', why: 'Edits are proposed by authorized staff and accepted by the driver.' }
          ] } },
          check: [
            { t: 'mc', q: 'What happens to a carrier-proposed edit to a driver\'s log?', o: ['It applies immediately and replaces the original', 'The driver must accept it, and the original is kept', 'It needs approval from the shop that did the repair', 'It is sent to the customer for review'], a: 1, e: '49 CFR 395.30: the driver reviews and accepts or rejects edits; the original stays on record.' },
            { t: 'mc', q: 'A shop road test is a common source of what?', o: ['Unassigned driving', 'Fuel card fraud', 'Harsh-braking events', 'DVIR defects'], a: 0, e: 'Movement with no driver logged in is recorded as unassigned driving.' },
            { t: 'mc', q: 'Within how many days must the carrier repair or replace a malfunctioning ELD, unless FMCSA grants more time?', o: ['2 days', '8 days', '30 days', '90 days'], a: 1, e: '49 CFR 395.34 gives the carrier 8 days. Meanwhile the driver keeps paper logs.' }
          ],
          takeaways: ['Logs are legal records; maintenance reads them, compliance edits them.', 'Edits need the driver\'s acceptance, and the original is kept.', 'Record every shop and yard move so unassigned driving can be explained.', 'An ELD malfunction starts an 8-day repair clock.'],
          tips: ['Add "who moved it" to every work order that involves a road test or tow.', 'Keep a list of units with failed ELD devices and their deadlines.'],
          mistakes: ['Fixing a driver\'s log "to help" from the office.', 'Forgetting to tell compliance about a shop road test.']
        },
        {
          id: 'l2', title: 'Safety Events and Dash-Cam Video', minutes: 14,
          objectives: ['Know who owns safety events and coaching', 'Handle dash-cam video as sensitive evidence', 'Turn a mechanical cause into a maintenance job'],
          body: [
            `Samsara's dash cams record **safety events**, such as harsh braking, a collision, or behaviors like tailgating or phone use, often with a short video. Safety staff review them and coach drivers. Maintenance gets involved when the cause may be mechanical, or when there is damage to repair.`,
            { shot: 'samsara.safety-event' },
            { h: 'Video is evidence' },
            { ul: [
              'Video can be used in claims, lawsuits and discipline. It must not be changed, cropped, deleted or shared casually.',
              'Don\'t record it on your phone or forward it to chats. Ask safety for what you need.',
              'Treat drivers fairly: an event is a starting point for a conversation, not a verdict.'
            ] },
            { h: 'When it becomes maintenance' },
            { table: { head: ['Event plus driver report', 'Maintenance action'], rows: [
              ['Harsh braking; driver says the truck pulls to one side', 'Inspect brakes before the next trip'],
              ['Repeated harsh-braking events on one unit, different drivers', 'Check brakes and sensors; it may be the truck'],
              ['Collision with damage', 'Safety leads the incident; you arrange damage inspection and repair'],
              ['Camera blocked, dirty or offline', 'Book a camera check; tell safety']
            ] } },
            { compare: {
              yes: { title: 'You can do', items: ['Act on mechanical causes safety passes to you', 'Book damage and camera repairs', 'Ask safety for the details a repair needs'] },
              no: { title: 'Escalate, don\'t decide', items: ['Coaching or disciplining a driver (safety, manager)', 'Downloading or sharing video (safety, with approval)', 'Deleting or dismissing events (safety)', 'Talking to insurers or lawyers about an event (safety, claims)'] }
            } },
            roleNote('Samsara')
          ],
          example: { title: 'Three drivers, one truck', text: 'Safety notices that T-416 has eight harsh-braking events in two weeks, spread across three different drivers who rarely have events on other trucks. They pass it to maintenance. The shop finds a sticking brake valve. After the repair, the events stop. Coaching the drivers would have fixed nothing.' },
          practical: { title: 'Event or repair?', exercise: { type: 'choose', prompt: 'A harsh-braking event on T-411 comes with a note from the driver: "Brakes grabbed hard on the right, no reason." What should maintenance do?', options: [
            { text: 'Nothing; harsh braking is a coaching matter for safety', correct: false, why: 'The driver reports a mechanical symptom. That\'s maintenance work.' },
            { text: 'Book a brake inspection before the next trip and tell safety', correct: true, why: 'A possible brake fault is a safety item; safety still owns the event.' },
            { text: 'Download the video and send it to the shop by text', correct: false, why: 'Video stays with safety. Describe the symptom to the shop.' }
          ] } },
          check: [
            { t: 'mc', q: 'Who usually coaches a driver after a safety event?', o: ['The maintenance coordinator', 'Safety staff or the driver\'s manager', 'The repair shop that serviced the truck', 'Dispatch on the next load'], a: 1, e: 'Safety owns events and coaching.' },
            { t: 'tf', q: 'A coordinator may save a dash-cam clip to their phone to show the shop.', a: false, e: 'Video is evidence and personal data. Ask safety; describe symptoms to the shop.' },
            { t: 'mc', q: 'Many harsh-braking events on one truck, across different drivers, suggest:', o: ['All the drivers need coaching', 'A possible mechanical problem on that truck', 'The camera should be removed', 'The events should be deleted'], a: 1, e: 'A pattern on one unit across drivers points to the truck.' }
          ],
          takeaways: ['Safety owns events, video and coaching.', 'Video is evidence: no copying, editing or casual sharing.', 'A mechanical cause turns an event into a maintenance job.', 'Patterns on one truck across drivers point to the truck.'],
          tips: ['Ask safety to tag events where a driver reports a mechanical cause.', 'Add camera checks to PM visits.'],
          mistakes: ['Sharing clips in group chats.', 'Assuming every event is driver behavior.']
        }
      ]
    },
    {
      id: 'm2', title: 'Alerts and Assets', summary: 'Acting on alerts routed to you, and getting rules changed properly.',
      lessons: [
        {
          id: 'l1', title: 'Responding to Alerts and Geofences', minutes: 14,
          objectives: ['Respond to an alert routed to you within the expected time', 'Hand off alerts that belong to another team', 'Request a change to an alert rule properly'],
          body: [
            `Samsara alerts are rules: *when this happens, notify these people*. Common examples are an engine fault, a vehicle entering or leaving a [[Geofence|geofence]], unexpected movement, long idling, or a device going offline. Administrators create the rules. Your job is to act on the ones that reach you.`,
            { shot: 'samsara.alerts' },
            { h: 'Every alert needs an owner and an action' },
            { table: { head: ['Alert', 'Usual owner', 'Your first action if it reaches you'], rows: [
              ['Engine fault', 'Maintenance', 'Triage with the driver'],
              ['Vehicle leaves the shop geofence', 'Maintenance', 'Confirm the repair is complete and released'],
              ['Movement outside working hours', 'Security, dispatch', 'Confirm with dispatch; escalate if unexplained'],
              ['Device offline', 'Maintenance or IT', 'Confirm with the driver; book a check'],
              ['Speeding or harsh events', 'Safety', 'Pass to safety if it reaches you by mistake']
            ] } },
            { h: 'Getting a rule changed' },
            `If alerts reach the wrong person, fire too often, or miss events, don't silence them yourself or create filters that hide them. Note examples (time, unit, why it was wrong) and ask the administrator. A missed alert can mean a missed theft or breakdown.`,
            { compare: {
              yes: { title: 'You can do', items: ['Act on alerts you own', 'Hand off alerts that reached you by mistake', 'Collect examples of noisy or missing alerts', 'Ask for a rule change'] },
              no: { title: 'Escalate, don\'t decide', items: ['Creating, changing or deleting alert rules (administrator)', 'Muting alerts or filtering them out of your inbox (ask first)', 'An unexplained movement after hours (security, dispatch)'] }
            } },
            roleNote('Samsara'),
            howNote('Samsara')
          ],
          example: { title: 'The inbox rule', text: 'A coordinator got tired of "vehicle left geofence" emails and set an email filter to archive them. Two weeks later, a trailer left a vendor\'s yard at 02:00 without a release. The alert fired, but went straight to the archive. After the review, the alert was routed to the overnight desk, and the coordinator\'s noise problem was fixed properly: by changing which geofences sent alerts to maintenance.' },
          practical: { title: 'Route the alert', exercise: { type: 'classify', prompt: 'Each alert reached the maintenance inbox. What do you do?', categories: ['Act on it', 'Hand it off'], items: [
            { text: 'Active engine fault on T-430', answer: 'Act on it', why: 'Maintenance owns fault triage.' },
            { text: 'Speeding event on T-402', answer: 'Hand it off', why: 'Safety owns driver behavior.' },
            { text: 'T-417 left the shop geofence with its work order still open', answer: 'Act on it', why: 'Confirm the repair and release status.' },
            { text: 'Trailer moving at 03:00 from a closed drop yard', answer: 'Hand it off', why: 'Possible theft: security and dispatch, immediately.' }
          ] } },
          check: [
            { t: 'mc', q: 'Who usually creates and changes alert rules?', o: ['Any user who receives the alerts', 'An administrator', 'The driver of the vehicle', 'The repair vendor'], a: 1, e: 'Alert rules are account settings, owned by administrators.' },
            { t: 'wwyd', q: 'A speeding alert lands in the maintenance inbox. You:', o: ['Call the driver and warn them yourself', 'Pass it to safety and note it reached the wrong team', 'Delete it because it isn\'t yours', 'Change the speed limit in the rule'], a: 1, e: 'Hand off to the owner, and get the routing fixed.' },
            { t: 'tf', q: 'If an alert is noisy, it\'s fine to filter it out of your inbox without telling anyone.', a: false, e: 'Hidden alerts get missed. Collect examples and ask the administrator to change the rule.' }
          ],
          takeaways: ['Alerts are rules; administrators own them.', 'Act on yours, hand off the rest.', 'Fix noise by changing the rule, not by hiding alerts.', 'Unexplained after-hours movement goes to security and dispatch.'],
          tips: ['Keep a simple log of alerts you hand off, to show routing problems.', 'Agree response times for each alert type with your manager.'],
          mistakes: ['Inbox filters that bury alerts.', 'Acting on safety alerts yourself instead of handing them off.']
        }
      ]
    }
  ],
  final: { id: 'samadvanced-final', kind: 'exam', title: 'Samsara Workflows Final: The Overnight Shop', minutes: 25 }
};

const SAMSARA_EXP = {
  id: 'samexpert', dept: 'samsara', tier: 'Expert',
  level: 'Samsara Expert', title: 'Samsara Administration and Data', short: 'Sam. Expert',
  icon: 'activity', color: 'var(--track-samsara)', certTitle: 'Samsara Administration Certified',
  summary: 'For administrators, fleet managers and team leads: give people the least access their job needs, remove it on time, design alerts that people act on, and keep the data and reports trustworthy.',
  outcomes: ['Set up roles on least privilege and review them regularly', 'Offboard users and protect integration credentials', 'Design alert rules with an owner, a threshold and an escalation path', 'Keep telematics data accurate and report on it responsibly'],
  modules: [
    {
      id: 'm1', title: 'Administration', summary: 'Roles, access reviews, offboarding and alert design.',
      lessons: [
        {
          id: 'l1', title: 'Roles, Access and Offboarding', minutes: 15,
          objectives: ['Assign access on the principle of least privilege', 'Run a regular access review', 'Offboard users and protect integration credentials'],
          body: [
            `An administrator decides what every user can see and change. A Samsara account holds live locations, video, driver logs and personal data. Too much access creates privacy risk, security risk and accidental changes.`,
            { shot: 'samsara.users' },
            { h: 'Least privilege' },
            { table: { head: ['Job', 'Typically needs', 'Typically doesn\'t need'], rows: [
              ['Maintenance coordinator', 'Vehicles, faults, DVIRs, maintenance records, location', 'Video, log editing, user management'],
              ['Dispatcher', 'Location, routes, driver hours', 'Video review, settings'],
              ['Safety staff', 'Safety events, video, coaching, logs', 'Settings outside safety'],
              ['Administrator', 'Users, roles, settings, alert rules', 'Should still use a normal account for daily work, if your setup allows it']
            ] } },
            { note: 'Use the roles and permission options your Samsara account actually offers. Compare them with this table; don\'t assume names or options that your screen doesn\'t show.' },
            { h: 'Review and offboard' },
            { ul: [
              '**Review access** on a schedule, such as every quarter: is everyone still employed, in the same job, with the right role?',
              '**Offboard on the last day**, including drivers and contractors. Departed users with access are a top risk.',
              '**No shared accounts.** Each person gets their own login, so the audit trail means something.',
              '**Integration credentials** (such as API tokens connecting Samsara to other systems) are as powerful as passwords. Keep them in a password manager, limit their scope, and revoke them when a system or vendor is retired.'
            ] },
            { compare: {
              yes: { title: 'Administrator decides', items: ['Roles and their scope, per company policy', 'Access changes requested by managers', 'Quarterly access reviews', 'Removal of leavers'] },
              no: { title: 'Escalate, don\'t decide alone', items: ['Granting video or log access outside safety (safety lead, policy)', 'New integrations sharing data with outside companies (management, legal or IT)', 'Suspected account compromise (security, Samsara support through official channels)'] }
            } }
          ],
          example: { title: 'The contractor who left', text: 'An access review finds a login belonging to a mobile mechanic whose contract ended five months earlier. The account still had live-map access to every unit. The administrator removes it, checks recent activity with IT, and adds "remove access" to the contractor offboarding checklist, owned by the manager who requested the account.' },
          practical: { title: 'Fix the access', exercise: { type: 'multi', prompt: 'An access review finds these. Which need action? Select all that apply.', options: [
            { text: 'A dispatcher with video review access', correct: true, why: 'Not needed for dispatch; remove unless policy says otherwise.' },
            { text: 'A shared "shop" login used by three technicians', correct: true, why: 'Shared logins break the audit trail. Give each person their own.' },
            { text: 'A coordinator with access to vehicle faults and DVIRs', correct: false, why: 'Fits the job.' },
            { text: 'An API token for a telematics integration retired last year', correct: true, why: 'Revoke unused credentials.' },
            { text: 'A driver who left last month still listed as active', correct: true, why: 'Deactivate leavers on time.' }
          ] } },
          check: [
            { t: 'mc', q: 'What does "least privilege" mean?', o: ['Everyone in the company gets the same access', 'Each user gets only the access their job needs', 'Managers log in and staff work from printouts', 'Access is granted fully, then trimmed once a year'], a: 1, e: 'Give the minimum access needed, reviewed regularly.' },
            { t: 'mc', q: 'How often should access be reviewed?', o: ['After a breach has been reported', 'On a regular schedule, such as quarterly', 'When the Samsara contract renews', 'When a user asks for more access'], a: 1, e: 'People change jobs and leave; regular reviews catch drift.' },
            { t: 'tf', q: 'An API token for an integration should be treated like a password.', a: true, e: 'It grants access to data. Store it safely, limit it, and revoke it when unused.' }
          ],
          takeaways: ['Least privilege: access matches the job.', 'Review access on a schedule.', 'Offboard on the last day, contractors and drivers included.', 'Protect and revoke integration credentials.'],
          tips: ['Tie access requests to a manager\'s approval.', 'Keep a list of integrations, their owners and their credentials\' locations.'],
          mistakes: ['Giving everyone administrator rights "to save time".', 'Forgetting contractors and drivers in offboarding.']
        },
        {
          id: 'l2', title: 'Designing Alerts People Act On', minutes: 14,
          objectives: ['Give every alert an owner, a purpose and a response time', 'Set thresholds that avoid alert fatigue', 'Build escalation for alerts that go unanswered'],
          body: [
            `An alert nobody acts on is worse than no alert: it creates a false sense of safety. Good alert design starts with the decision the alert should trigger.`,
            { h: 'The alert card' },
            { table: { head: ['Question', 'Example: engine fault alert'], rows: [
              ['What decision does it trigger?', 'Triage: stop now, repair today, or schedule'],
              ['Who owns it?', 'Maintenance desk during hours; on-call after hours'],
              ['How fast must they act?', 'Within 15 minutes for active faults'],
              ['What if nobody acts?', 'Escalate to the maintenance lead after 30 minutes'],
              ['How do we know it works?', 'Monthly: count of alerts, response time, false alarms']
            ] } },
            { h: 'Thresholds and noise' },
            { ul: ['Alert on what needs action, not on everything that can be measured.', 'Route by owner: safety events to safety, faults to maintenance.', 'Review volume monthly. If people ignore an alert, fix or remove it.', 'Test new rules with a small group before rolling them out.'] },
            { compare: {
              yes: { title: 'Good practice', items: ['One owner per alert', 'Written response times', 'Escalation after hours', 'Monthly review'] },
              no: { title: 'Avoid', items: ['Alerts to shared inboxes nobody watches', 'Every alert to every manager', 'Rules nobody can explain', 'Changing rules without telling the owners'] }
            } },
            roleNote('Samsara')
          ],
          example: { title: 'From 900 alerts to 40', text: 'A fleet sent every idling, speeding and fault alert to all supervisors: about 900 a week. Nobody read them. The admin team rebuilt the rules around decisions: faults to maintenance, speeding to safety, after-hours movement to the overnight desk, idling to a weekly report instead of an alert. Volume dropped to about 40 actionable alerts a week, and response times fell from hours to minutes.' },
          practical: { title: 'Alert or report?', exercise: { type: 'classify', prompt: 'Should each item be a real-time alert or a weekly report?', categories: ['Real-time alert', 'Weekly report'], items: [
            { text: 'Trailer moving from a closed yard at night', answer: 'Real-time alert', why: 'Needs action now: possible theft.' },
            { text: 'Average idle time by unit', answer: 'Weekly report', why: 'A trend to manage, not an emergency.' },
            { text: 'Active engine fault with a stop-now severity', answer: 'Real-time alert', why: 'Driver safety and engine damage.' },
            { text: 'Fuel economy by driver', answer: 'Weekly report', why: 'Coaching trend, not urgent.' }
          ] } },
          check: [
            { t: 'mc', q: 'What should an alert design start from?', o: ['Everything the device can measure', 'The decision the alert should trigger', 'The number of users in the account', 'The vendor\'s default settings'], a: 1, e: 'If no decision follows, it probably shouldn\'t be an alert.' },
            { t: 'mc', q: 'An alert goes unanswered for 30 minutes after hours. A good design:', o: ['Does nothing further', 'Escalates to a named backup', 'Deletes the alert automatically', 'Sends it to all drivers'], a: 1, e: 'Escalation makes sure someone acts.' },
            { t: 'tf', q: 'Sending every alert to every manager makes sure nothing is missed.', a: false, e: 'It creates alert fatigue, so things get missed. Route by owner.' }
          ],
          takeaways: ['Start from the decision.', 'One owner, a response time, and escalation.', 'Trends belong in reports, not alerts.', 'Review alert volume and response monthly.'],
          tips: ['Write an "alert card" for each rule and keep it with the admin notes.', 'Ask owners which alerts they ignore; that\'s where to start.'],
          mistakes: ['Shared inboxes with no owner.', 'Adding alerts without ever removing any.']
        }
      ]
    },
    {
      id: 'm2', title: 'Data and Decisions', summary: 'Data quality, integrations and reporting.',
      lessons: [
        {
          id: 'l1', title: 'Data Quality, Integrations and Reporting', minutes: 15,
          objectives: ['Spot telematics data that can\'t be trusted', 'Keep integrations with maintenance systems accurate', 'Report on driver and vehicle data responsibly'],
          body: [
            `Managers make decisions from Samsara data: which trucks to replace, which lanes idle most, how fast faults get fixed. If the data is wrong, the decision is wrong.`,
            { h: 'Common data problems' },
            { table: { head: ['Problem', 'Sign', 'Fix'], rows: [
              ['Device moved between trucks', 'A unit\'s history suddenly jumps', 'Record device swaps; correct the vehicle assignment'],
              ['Wrong odometer source', 'Miles differ from the dashboard or the maintenance system', 'Agree on one source of truth for meters'],
              ['Unassigned driving piling up', 'Many unassigned segments', 'Fix login habits; review shop and yard moves'],
              ['Offline devices', 'Units with no recent data', 'Report on offline units weekly; repair']
            ] } },
            { h: 'Integrations' },
            `Samsara can send meters, faults and DVIR defects to maintenance systems such as Fleetio. When it works, PM reminders update themselves. When it breaks, reminders go stale quietly. Assign an owner to each integration, check a few units against the source each month, and know who to call when the sync fails.`,
            { shot: 'samsara.reports' },
            { h: 'Reporting responsibly' },
            { ul: ['Use data for the purpose drivers were told about, under company policy and local law.', 'Report trends to improve the operation; handle individual cases through the proper owner (safety, HR).', 'Share the minimum: aggregated numbers for wide audiences, details only to those who need them.'] },
            { compare: {
              yes: { title: 'Data owner does', items: ['Monthly spot checks against the source', 'Owner and contact for each integration', 'Weekly offline-device report', 'Explain how each report is calculated'] },
              no: { title: 'Escalate, don\'t decide alone', items: ['New uses of driver data, such as pay or discipline (HR, legal, policy)', 'Sharing data with customers or vendors (management, contracts)', 'Deleting historical data (compliance; legal holds may apply)'] }
            } }
          ],
          example: { title: 'The PM that never came due', text: 'A fleet manager noticed that T-409 had not had a PM in 40,000 miles. The integration that sent Samsara odometer readings to the maintenance system had stopped for that unit after a gateway was replaced. The maintenance system still showed the old reading, so the reminder never fired. The fix: a monthly check of five random units, and a step in the device-swap procedure to re-link the vehicle.' },
          practical: { title: 'Trust the number?', exercise: { type: 'choose', prompt: 'A monthly report shows T-414 drove 0 miles in May, but dispatch says it ran every week. What is the most likely explanation to check first?', options: [
            { text: 'The truck really didn\'t move', correct: false, why: 'Dispatch records say otherwise.' },
            { text: 'The device was offline or moved to another vehicle', correct: true, why: 'A data gap is the usual cause. Check device status and assignment.' },
            { text: 'The report tool is broken for all units', correct: false, why: 'Check the specific unit first; other units look normal.' }
          ] } },
          check: [
            { t: 'mc', q: 'An integration that sends meters to the maintenance system silently stops. What is the risk?', o: ['Faster PMs on that unit', 'PM reminders stop updating and services are missed', 'Duplicate fuel entries in the system', 'More dash-cam events on the unit'], a: 1, e: 'Reminders depend on meters. A stale meter means missed PMs.' },
            { t: 'mc', q: 'How do you catch broken data early?', o: ['Wait for a driver or manager to complain', 'Spot-check a few units against the source each month', 'Reinstall every device in the fleet yearly', 'Turn off the integrations and enter data by hand'], a: 1, e: 'Regular spot checks find drift before it causes harm.' },
            { t: 'tf', q: 'Using driver location data for a new purpose, like pay decisions, should be cleared with HR or legal first.', a: true, e: 'New uses of personal data need policy and legal review.' }
          ],
          takeaways: ['Decisions are only as good as the data.', 'Know the common problems: device swaps, meter sources, offline units.', 'Give every integration an owner and a monthly check.', 'Use driver data only for agreed purposes.'],
          tips: ['Add "re-link vehicle" to the device swap checklist.', 'Show how each KPI is calculated next to the number.'],
          mistakes: ['Trusting a report without checking its inputs.', 'Sharing driver-level data with wide audiences.']
        }
      ]
    }
  ],
  final: { id: 'samexpert-final', kind: 'exam', title: 'Samsara Expert Final: The Account Review', minutes: 25 }
};

TRACKS.push(SAMSARA, SAMSARA_ADV, SAMSARA_EXP);
