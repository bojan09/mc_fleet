/* ---------------------------------------------------------------------------
   CONTENT — SECURITY ADVANCED, modules 4–5: fraud and theft tactics, and
   response on the ground. Sources (public, general): FBI IC3 business email
   compromise guidance; FCC enforcement advisories on signal jammers (illegal
   to use in the U.S.); FMCSA fraud alerts; Truckers Against Trafficking and
   the National Human Trafficking Hotline (1-888-373-7888). People, units
   and amounts are fictional.
   --------------------------------------------------------------------------- */
SECURITY_ADV.modules.push(
  {
    id: 'm4', title: 'Fraud and Theft Tactics', summary: 'Payment fraud, fictitious pickups, double brokering and tracker tampering.',
    lessons: [
      {
        id: 'l1', title: 'Responding to Payment and Email Fraud', minutes: 15,
        objectives: ['Recognize business email compromise in carrier and vendor payments', 'Act in the first hours after a fraudulent payment', 'Put controls in place that stop it next time'],
        body: [
          `**Business email compromise (BEC)** is fraud where a criminal impersonates, or takes over, a real email account (a vendor, broker, customer or manager) to redirect a payment. It causes some of the largest losses in any industry.`,
          { h: 'Patterns' },
          { ul: ['"Our bank details changed": a vendor or carrier asks for payment to a new account.', 'A broker\'s "accounting" asks to resend a payment that "failed".', 'A manager asks urgently for a wire or gift cards, by email only.', 'A real thread is hijacked: the reply comes from a lookalike address in the middle of a genuine conversation.'] },
          { h: 'If money went out' },
          { ol: ['Tell accounts payable and your manager immediately; minutes count.', 'The company contacts its bank to try to stop or recall the payment.', 'Report to the FBI\'s Internet Crime Complaint Center (IC3) per company procedure.', 'IT checks whether a company mailbox was compromised.', 'Keep all emails as evidence; don\'t delete or forward them outside the company.'] },
          { h: 'Controls that work' },
          { ul: ['Verify every bank change by phone, on a number already on file, never one in the email.', 'Two people approve bank changes and large payments.', 'Hold new payment details for a set period before the first payment.', 'Two-step sign-in on email.'] },
          { compare: {
            yes: { title: 'You can do', items: ['Spot and report payment change requests', 'Verify by calling a known number', 'Report fast if a payment went out'] },
            no: { title: 'Escalate, don\'t decide', items: ['Changing payee details (accounts payable)', 'Contacting banks and law enforcement (finance, security)', 'Suspected mailbox compromise (IT)'] }
          } }
        ],
        example: { title: 'The reply in the middle of the thread', text: 'A carrier and a fleet have emailed about invoices for months. One day a reply in the same thread says "please use our new account for invoice 7721". The address has one letter swapped. AP calls the carrier on the number on file; the carrier\'s email had been hacked. No money moved, and the carrier warned its other customers.' },
        practical: { title: 'First hour', exercise: { type: 'order', prompt: 'A $48,000 payment went to a fraudulent account an hour ago. Order the response.', items: ['Tell accounts payable and your manager now', 'The company contacts its bank to recall the payment', 'Report to IC3 per procedure', 'IT checks for a compromised mailbox', 'Review and tighten payment controls'] } },
        check: [
          { t: 'mc', q: 'What is business email compromise?', o: ['A spam newsletter campaign that fills up company inboxes', 'Impersonating or taking over an email account to redirect payments', 'An email server outage that blocks messages for a day', 'A virus that deletes attachments from the mail server'], a: 1, e: 'BEC targets payments through trusted email.' },
          { t: 'mc', q: 'How should a bank detail change be verified?', o: ['Reply to the email asking for confirmation', 'Call the vendor on a number already on file', 'Call the number in the email signature', 'Check that the email looks professional'], a: 1, e: 'Use a channel you already trust.' },
          { t: 'tf', q: 'If a fraudulent payment went out, speed matters for recovery.', a: true, e: 'Banks can sometimes stop or recall payments if told quickly.' }
        ],
        takeaways: ['Bank changes and urgent payment requests are red flags.', 'Verify on a known number, with two approvers.', 'If money left: report within minutes, keep the evidence.'],
        tips: ['Flag external emails visibly in your mail system.', 'Train AP and dispatch together; both see payment requests.'],
        mistakes: ['Verifying with the number in the suspicious email.', 'Deleting the fraudulent emails.']
      },
      {
        id: 'l2', title: 'Fictitious Pickups and Strategic Theft', minutes: 15,
        objectives: ['Explain how fictitious pickups and strategic theft work', 'Verify carriers and drivers at pickup', 'Escalate suspected strategic theft quickly'],
        body: [
          `**Strategic theft** uses deception instead of force: thieves pose as a legitimate carrier or broker to be given the load. A **fictitious pickup** is one form: a fake truck arrives at the shipper with convincing paperwork and drives away with real freight.`,
          { h: 'How it works' },
          { ul: ['The thief books the load as a carrier, often using a stolen or newly bought carrier identity.', 'Or the thief intercepts a real booking by hacking an email or posing as the assigned carrier.', 'A driver shows up with matching paperwork. The freight disappears.'] },
          { h: 'Pickup verification' },
          { table: { head: ['Check', 'Why'], rows: [
            ['Carrier and truck match the booking (company name, number, unit numbers)', 'Imposters often get one detail wrong'],
            ['Driver identity matches what the carrier sent', 'Confirms the right person'],
            ['Pickup number or PIN given only to the real carrier', 'Hard for a thief to know'],
            ['Last-minute changes confirmed by phone on a known number', 'Intercepts often come as "new driver" or "new truck" emails']
          ] } },
          { callout: { kind: 'warning', title: 'Don\'t let it leave', text: 'If something doesn\'t match, the shipper should hold the freight until it\'s confirmed. A delayed load is fixable; a stolen one usually isn\'t.' } },
          { compare: {
            yes: { title: 'You can do', items: ['Give shippers pickup numbers and driver details', 'Confirm changes by phone on known numbers', 'Ask the shipper to hold if details don\'t match'] },
            no: { title: 'Escalate, don\'t decide', items: ['Suspected strategic theft (security, now)', 'Contacting police (security)', 'Telling the customer about a possible theft (manager, security)'] }
          } }
        ],
        example: { title: 'The new driver email', text: 'Two hours before pickup, an email "from the carrier" says a different driver and truck will come. The dispatcher calls the carrier on the number in its file: they sent no such email. The shipper is told to release only to the original driver. The imposter truck arrives, is refused, and leaves before police arrive. The intercepted email is handed to security.' },
        practical: { title: 'Release or hold?', exercise: { type: 'classify', prompt: 'The shipper calls you about each driver. Release or hold?', categories: ['Release', 'Hold and verify'], items: [
          { text: 'Driver, truck and pickup number all match the booking', answer: 'Release', why: 'Everything matches, so release.' },
          { text: 'Pickup number matches, but the truck shows a different company name', answer: 'Hold and verify', why: 'A company mismatch needs checking before release.' },
          { text: 'Driver says "dispatch changed the truck" and shows an email you didn\'t send', answer: 'Hold and verify', why: 'A fake change email is classic load interception.' },
          { text: 'Driver arrives early with matching details', answer: 'Release', why: 'Early isn\'t a red flag by itself.' }
        ] } },
        check: [
          { t: 'mc', q: 'What is a fictitious pickup?', o: ['A pickup booked twice by mistake in the TMS', 'A fake carrier collects real freight using convincing paperwork', 'A pickup made without an appointment at the dock', 'A pickup done by a team of two drivers'], a: 1, e: 'Deception, not force.' },
          { t: 'mc', q: 'An email says a different truck will collect the load. You:', o: ['Update the shipper with the new truck', 'Call the carrier on a number already on file to confirm', 'Reply to the email to confirm', 'Ignore it'], a: 1, e: 'Last-minute changes are a common interception tactic.' },
          { t: 'tf', q: 'If pickup details don\'t match, the shipper should hold the freight until it\'s confirmed.', a: true, e: 'A delay is fixable; a theft usually isn\'t.' }
        ],
        takeaways: ['Strategic theft uses deception: fake carriers and intercepted bookings.', 'Match carrier, truck, driver and pickup number.', 'Confirm last-minute changes by phone on known numbers.', 'Hold when in doubt.'],
        tips: ['Use pickup PINs that only the real carrier receives.', 'Share driver and truck details with the shipper ahead of time.'],
        mistakes: ['Accepting "new driver" emails without a call.', 'Pressure to release because the dock is busy.']
      },
      {
        id: 'l3', title: 'Double Brokering and Carrier Identity Theft', minutes: 14,
        objectives: ['Explain double brokering and why it\'s a security problem', 'Spot warning signs during booking and transit', 'Act when a load has been re-brokered without consent'],
        body: [
          `**Double brokering** happens when a carrier accepts a load and then, without permission, re-brokers it to another carrier. It's often combined with **identity theft**: criminals use the name and authority number of a real, good carrier. The original carrier gets paid and disappears; the real hauler isn't paid; and nobody knows who actually has the freight.`,
          { h: 'Warning signs' },
          { ul: ['Contact details (email domain, phone) don\'t match the carrier\'s official records (its FMCSA Company Snapshot on SAFER)', 'The truck that arrives has a different company name than the one booked', 'Tracking is refused or shows a different truck', 'The carrier\'s authority is brand new, recently reactivated, or recently changed owner', 'Requests to pay a different company or factoring firm than expected'] },
          { h: 'If it happens' },
          { ol: ['Find out who physically has the freight now.', 'Tell security and the customer per procedure.', 'Preserve emails, rate cons and tracking data.', 'Do not pay anyone until it\'s sorted out.', 'Report to FMCSA (its National Consumer Complaint Database) per company procedure.'] },
          { compare: {
            yes: { title: 'You can do', items: ['Check carrier contacts against official records', 'Demand tracking and matching trucks', 'Flag mismatches immediately'] },
            no: { title: 'Escalate, don\'t decide', items: ['Payments on disputed loads (billing, manager)', 'Reports to FMCSA or police (security, compliance)', 'Telling the customer (manager)'] }
          } }
        ],
        example: { title: 'The wrong name on the door', text: 'A broker books "Ridgeline Freight" for a load. The truck that arrives says "TNM Haulers". The driver says Ridgeline gave him the load. The shipper calls the broker before releasing; the broker calls Ridgeline on the number from its official record, and Ridgeline has never heard of the load. Its identity was stolen. The load is held, and the broker and the real Ridgeline both report the fraud.' },
        practical: { title: 'Red flags', exercise: { type: 'multi', prompt: 'Which are warning signs of double brokering or identity theft? Select all that apply.', options: [
          { text: 'Carrier email uses a free email domain unlike its official records', correct: true, why: 'A contact mismatch can mean identity theft.' },
          { text: 'Truck at pickup shows a different company name', correct: true, why: 'Someone else is hauling.' },
          { text: 'Carrier shares live tracking as agreed', correct: false, why: 'Sharing tracking as agreed is normal.' },
          { text: 'Payment request to an unexpected company', correct: true, why: 'Paying an unexpected company can divert money.' },
          { text: 'Carrier\'s MC number matches FMCSA and insurance is confirmed', correct: false, why: 'Matching records and confirmed insurance are normal checks passing.' }
        ] } },
        check: [
          { t: 'mc', q: 'What is double brokering?', o: ['A broker using two dispatchers on one load', 'A carrier re-brokering a load without permission', 'A load with two pickup stops', 'A shipper booking two trucks for one load'], a: 1, e: 'Unauthorized re-brokering.' },
          { t: 'mc', q: 'Where should you check a carrier\'s contact details?', o: ['The email signature on their latest message', 'Official records and the number already on file', 'The business card the driver hands over', 'The contact line in their load board posting'], a: 1, e: 'Use independent, official sources.' },
          { t: 'tf', q: 'If double brokering is suspected, payment should be held until it\'s resolved.', a: true, e: 'Paying the wrong party makes the loss worse.' }
        ],
        takeaways: ['Double brokering hides who has the freight.', 'Identity theft uses real carriers\' names.', 'Check contacts against official records; match trucks to bookings.', 'Find the freight, preserve evidence, hold payment.'],
        tips: ['Compare the email domain with the carrier\'s official records every time.', 'Require tracking on high-value loads.'],
        mistakes: ['Trusting the authority number alone.', 'Paying before the dispute is resolved.']
      },
      {
        id: 'l4', title: 'Tracker Tampering and GPS Jamming', minutes: 13,
        objectives: ['Recognize signs of tracker tampering or jamming', 'Respond to a tracker that goes dark on a loaded unit', 'Know which actions are illegal or not yours to take'],
        body: [
          `Professional thieves know trucks are tracked. They may unplug the device, cut its power, wrap it, or use a **jammer** that blocks GPS and cellular signals. Using, selling or advertising a jammer is a federal crime in the United States (FCC rules; there is no exception for use inside a vehicle), but criminals use them anyway.`,
          { table: { head: ['Sign', 'Could mean'], rows: [
            ['Tracker stops reporting suddenly while the truck was moving', 'Power cut, removal or jamming'],
            ['Several devices on the same truck go dark at once (tractor, trailer, ELD)', 'Likely jamming'],
            ['Tracker reports again later far away from the last point', 'Truck moved while dark'],
            ['Device shows "power disconnected" or tamper alerts', 'Someone unplugged it']
          ] } },
          { note: 'Dead zones and device faults also cause gaps. Context decides: a loaded high-value trailer going dark at night near the shipper is very different from an empty truck in the mountains.' },
          { h: 'Response' },
          { ol: ['Call the driver right away (watch for duress signs).', 'Check other data: the ELD, the trailer tracker, the last known location and speed.', 'If you can\'t reach the driver or the context is suspicious, escalate to security now.', 'Record times and data for the incident report.'] },
          { compare: {
            yes: { title: 'You can do', items: ['Call the driver and check other devices', 'Escalate a dark loaded unit quickly', 'Record the timeline'] },
            no: { title: 'Escalate, don\'t decide', items: ['Contacting police (security)', 'Using any signal-blocking device (illegal)', 'Remote immobilization, if your fleet has it (security, per policy)'] }
          } }
        ],
        example: { title: 'Three devices, one minute', text: 'At 02:14, a loaded trailer\'s tracker, the tractor\'s gateway and the ELD all stop reporting within the same minute, in an industrial area 40 miles from the shipper. The driver doesn\'t answer. The overnight dispatcher calls security at 02:20 with the last location and speed. Police find the tractor and trailer at a nearby warehouse with a jammer plugged into the cab.' },
        practical: { title: 'Dead zone or danger?', exercise: { type: 'classify', prompt: 'How do you treat each gap?', categories: ['Monitor', 'Escalate now'], items: [
          { text: 'Empty truck goes dark in a known mountain dead zone, reappears 20 minutes later on route', answer: 'Monitor', why: 'Known dead zone, expected path.' },
          { text: 'Loaded electronics trailer and tractor go dark together at night, driver not answering', answer: 'Escalate now', why: 'Both units going dark together is a classic jamming pattern.' },
          { text: 'Trailer tracker reports "power disconnected" at a drop yard after hours', answer: 'Escalate now', why: 'Tamper signal at a high-risk time.' },
          { text: 'One trailer tracker has had weak signal for a week and the trailer is parked at the terminal', answer: 'Monitor', why: 'Likely a device fault; book a repair.' }
        ] } },
        check: [
          { t: 'mc', q: 'A loaded truck\'s tractor and trailer devices go dark at the same moment, on a route with good coverage. What should you suspect first?', o: ['A software update on the devices', 'Jamming', 'A low fuel level', 'The driver going off duty'], a: 1, e: 'Separate devices failing together where coverage is normally good points to jamming. In a known dead zone, wait for them to reappear on route.' },
          { t: 'tf', q: 'Using a GPS jammer is legal if it\'s for privacy.', a: false, e: 'Operating jammers is illegal in the U.S.' },
          { t: 'mc', q: 'A loaded unit goes dark and the driver doesn\'t answer. You:', o: ['Wait an hour for the signal to come back', 'Escalate to security now with the last known data', 'Email the driver and wait for a reply', 'Mark the load as delivered in the TMS'], a: 1, e: 'Minutes matter in an active theft.' }
        ],
        takeaways: ['Thieves cut, remove or jam trackers.', 'Several devices going dark at once is a strong warning sign.', 'Context matters: loaded, high value, night, near the shipper.', 'Call the driver, check other data, escalate fast.'],
        tips: ['Use more than one tracking device on high-value loads.', 'Know your dead zones so you can tell them apart.'],
        mistakes: ['Assuming every gap is a dead zone.', 'Waiting for the device to come back.']
      }
    ]
  },
  {
    id: 'm5', title: 'Response on the Ground', summary: 'Yards and gates, theft of fuel and parts, the first hour of a theft, and human trafficking awareness.',
    lessons: [
      {
        id: 'l1', title: 'Yard and Gate Operations', minutes: 14,
        objectives: ['Control what enters and leaves a yard', 'Run gate checks that catch mistakes and theft', 'Keep yard records that match reality'],
        body: [
          `The gate is where the yard's paperwork meets the real world. A good gate check stops trailers leaving with the wrong driver, and catches what's missing.`,
          { h: 'Inbound and outbound checks' },
          { table: { head: ['Check', 'Inbound', 'Outbound'], rows: [
            ['Driver identity and company', 'Yes', 'Yes'],
            ['Tractor and trailer numbers', 'Record', 'Must match the release or dispatch'],
            ['Seal number', 'Record; check against paperwork', 'Record'],
            ['Loaded or empty', 'Record', 'Record'],
            ['Condition and damage', 'Note and photo', 'Note']
          ] } },
          { h: 'Yard records' },
          `Yard checks (walking or scanning the yard) should match the yard system. Differences, such as trailers in the yard that the system doesn't show or vice versa, are investigated the same day.`,
          { callout: { kind: 'tip', title: 'No release, no exit', text: 'A trailer leaves only with a dispatch or release that matches the driver and truck. "My dispatcher will call you" is not a release.' } },
          { compare: {
            yes: { title: 'You can do', items: ['Check and record every movement', 'Refuse exit without a matching release', 'Report yard count differences'] },
            no: { title: 'Escalate, don\'t decide', items: ['Releases without paperwork (supervisor)', 'Confrontation at the gate (security, police)', 'Missing trailers (security)'] }
          } }
        ],
        example: { title: '"My dispatcher will call you"', text: 'At 22:00, a driver arrives to take a loaded trailer from the yard. He has no release and says his dispatcher will call. The guard records his details, refuses exit and calls the on-call manager. No such dispatch exists. The driver leaves before police arrive, but the trailer stays.' },
        practical: { title: 'Gate decision', exercise: { type: 'choose', prompt: 'Driver, truck and trailer match the release, but the seal number on the trailer is different from the release. You:', options: [
          { text: 'Let it go; everything else matches', correct: false, why: 'A seal mismatch can mean tampering.' },
          { text: 'Hold the trailer, record both numbers and photos, and call the supervisor and security', correct: true, why: 'A seal mismatch must be investigated before release.' },
          { text: 'Put a new seal on and let it go', correct: false, why: 'That hides the evidence.' }
        ] } },
        check: [
          { t: 'mc', q: 'What must match before a trailer leaves the yard?', o: ['The driver\'s favorite route', 'The release, driver, truck and trailer', 'The color of the tractor', 'The weather forecast'], a: 1, e: 'No matching release, no exit.' },
          { t: 'mc', q: 'A yard check finds a trailer the system doesn\'t show. You:', o: ['Ignore it', 'Investigate the same day', 'Add it to the system without asking', 'Move it outside the gate'], a: 1, e: 'Differences may mean errors or theft.' },
          { t: 'tf', q: 'Seal numbers should be recorded both inbound and outbound.', a: true, e: 'They prove whether a load was opened.' }
        ],
        takeaways: ['Check identity, units, seals and condition both ways.', 'No release, no exit.', 'Yard checks must match the system; investigate gaps the same day.'],
        tips: ['Photograph seals and damage at the gate.', 'Keep the on-call contact list at the gate.'],
        mistakes: ['Releasing on a promise of a phone call.', 'Resealing over a mismatch.']
      },
      {
        id: 'l2', title: 'Theft of Fuel, Parts and Tires', minutes: 13,
        objectives: ['Recognize common theft of fuel, parts, tires and batteries', 'Apply simple controls in yards and shops', 'Report losses with useful detail'],
        body: [
          `Not all theft is cargo. Diesel, batteries, catalytic converters and aftertreatment parts, tires and wheels, and shop tools are easy to sell. Losses add up quietly, and a stolen part can strand a truck.`,
          { table: { head: ['Target', 'Signs', 'Controls'], rows: [
            ['Diesel', 'Fuel levels drop overnight; damaged tank caps', 'Locking caps, lighting, cameras, fuel level alerts'],
            ['Batteries', 'Trucks that won\'t start; cut cables', 'Battery box locks, parking against walls'],
            ['Aftertreatment parts', 'Sudden fault codes after parking', 'Secure, lit parking; cameras'],
            ['Tires and wheels', 'Missing wheels, swapped worn tires', 'Lug nut locks, tire records'],
            ['Parts and tools', 'Inventory doesn\'t match usage', 'Locked storage, sign-out, inventory counts']
          ] } },
          { h: 'Inside the company' },
          `Some losses are internal: parts that disappear from the shop or fuel bought for personal use. Follow the facts and report them; don't investigate colleagues yourself.`,
          { compare: {
            yes: { title: 'You can do', items: ['Lock up parts and tools', 'Run inventory counts', 'Report losses with dates and amounts'] },
            no: { title: 'Escalate, don\'t decide', items: ['Suspected internal theft (security, HR)', 'Police reports (security, manager)', 'Insurance claims (manager)'] }
          } }
        ],
        example: { title: 'The Monday batteries', text: 'Three Mondays in a row, trucks parked along the back fence won\'t start: batteries stolen over the weekend. The fleet installs battery box locks, adds lighting and a camera on that fence, and parks trucks with battery boxes facing each other. The thefts stop.' },
        practical: { title: 'Match the control', exercise: { type: 'classify', prompt: 'Which control fits each problem?', categories: ['Physical lock', 'Records and counts'], items: [
          { text: 'Batteries stolen from parked trucks', answer: 'Physical lock', why: 'Battery box locks physically stop the theft.' },
          { text: 'Brake parts used don\'t match work orders', answer: 'Records and counts', why: 'Inventory counts and sign-out catch the gap.' },
          { text: 'Fuel siphoned overnight', answer: 'Physical lock', why: 'Locking fuel caps physically stop siphoning.' },
          { text: 'New tires swapped for worn ones', answer: 'Records and counts', why: 'Tire records by position and serial number.' }
        ] } },
        check: [
          { t: 'mc', q: 'Which item is a common theft target in yards?', o: ['Mud flaps', 'Batteries', 'Seat covers', 'Window decals'], a: 1, e: 'Batteries are easy to remove and sell.' },
          { t: 'mc', q: 'Parts used in the shop don\'t match work orders. What control helps?', o: ['Inventory counts and sign-out', 'Longer shifts for the parts staff', 'Removing locks to save time', 'Fewer work orders for small jobs'], a: 0, e: 'Records reveal where parts go.' },
          { t: 'tf', q: 'If you suspect a colleague of theft, you should investigate them yourself first.', a: false, e: 'Report facts to security or HR.' }
        ],
        takeaways: ['Fuel, batteries, parts and tires are frequent targets.', 'Use locks, lighting, cameras and counts.', 'Report facts; don\'t investigate colleagues.'],
        tips: ['Track tire serial numbers by position.', 'Check fuel levels at the start of each week.'],
        mistakes: ['Writing off losses as "shrinkage".', 'Leaving parts rooms unlocked during shifts.']
      },
      {
        id: 'l3', title: 'The First Hour of an Active Theft', minutes: 15,
        objectives: ['Run the first-hour steps of an active cargo theft', 'Give police and security the information they need', 'Avoid actions that put people at risk or damage evidence'],
        body: [
          `When a load is being stolen or has just been stolen, the first hour decides most outcomes. Clear roles and a short checklist beat improvising.`,
          { ol: ['**Life safety**: is the driver safe? If anyone is in danger, call 911 first.', '**Escalate**: call security (or the on-call manager) immediately.', '**Locate**: last known positions for tractor, trailer and any [[Covert tracker|covert tracker]] (a hidden backup device in the trailer or load); speed and direction.', '**Describe**: unit numbers, plates, trailer description, seal, cargo type and value.', '**Report**: security or the company contacts police in the area; give them the description and location.', '**Record**: keep a timeline of every call and data point.', '**Notify**: customer, insurer and reporting networks, as the company procedure says, usually through security.'] },
          { callout: { kind: 'warning', title: 'Never chase', text: 'Nobody from the company follows, blocks or confronts thieves. Police handle recovery. Drivers and staff stay safe.' } },
          { table: { head: ['Have ready for police', 'Example'], rows: [
            ['Units and plates', 'Tractor T-318, trailer TR-722, plates (from the file)'],
            ['Description', 'White 53\' dry van, company logo on the sides'],
            ['Cargo', 'Networking equipment, about $410,000'],
            ['Last location and time', 'I-22 eastbound, mile 87, 23:58, heading east at 55 mph'],
            ['Seal number', 'HS 5510347']
          ] } },
          { compare: {
            yes: { title: 'You can do', items: ['Call 911 if life is in danger', 'Escalate to security at once', 'Gather location and unit details', 'Keep the timeline'] },
            no: { title: 'Escalate, don\'t decide', items: ['Talking to the media (manager, security)', 'Telling the customer before security agrees (security)', 'Remote immobilization (security, per policy)', 'Chasing or confronting (never)'] }
          } }
        ],
        example: { title: 'Twelve minutes', text: 'A covert tracker inside a pallet alerts that a trailer is moving from a drop yard at 03:10. The overnight dispatcher calls security at 03:12, sends the tracker link, plates and description at 03:15, and keeps updating the location. Police stop the truck at 03:22 on the highway. The load is recovered intact because the description and location reached police within minutes.' },
        practical: { title: 'First-hour steps', exercise: { type: 'order', prompt: 'Order the first-hour response.', items: ['Make sure people are safe; call 911 if anyone is in danger', 'Escalate to security', 'Gather locations, unit numbers and description', 'Police are given the details', 'Keep the timeline and notify per procedure'] } },
        check: [
          { t: 'mc', q: 'What comes first in an active theft?', o: ['Calling the customer', 'Life safety', 'Filing the insurance claim', 'Updating the TMS'], a: 1, e: 'People before cargo.' },
          { t: 'tf', q: 'A dispatcher may ask a nearby driver to follow the stolen truck.', a: false, e: 'Never chase. Police handle recovery.' },
          { t: 'mc', q: 'What helps police most in the first minutes?', o: ['The invoice amount for the stolen load', 'Units, plates, description and the latest location', 'The driver\'s pay history and start date', 'The broker\'s rate confirmation and terms'], a: 1, e: 'They need to find and identify the truck.' }
        ],
        takeaways: ['Life safety, escalate, locate, describe, report, record, notify.', 'Never chase or confront.', 'Have unit details ready; minutes matter.'],
        tips: ['Keep a one-page theft response card at every desk.', 'Store plates and trailer descriptions where the overnight desk can find them.'],
        mistakes: ['Losing time looking up plates.', 'Sending staff to "check it out".']
      },
      {
        id: 'l4', title: 'Human Trafficking Awareness', minutes: 13,
        objectives: ['Recognize possible signs of human trafficking around trucking', 'Report safely through the right channels', 'Support drivers who report what they see'],
        body: [
          `Truck stops, rest areas and motels along freight routes can be places where human trafficking happens. Drivers and dispatchers see a lot, and organizations such as Truckers Against Trafficking train the industry to recognize and report it.`,
          { h: 'Possible signs' },
          { ul: ['Someone who seems controlled by another person, or isn\'t allowed to speak for themselves', 'A young person who seems out of place, or with an older adult who controls them', 'Knocking on truck doors at stops, or ads offering "company" on CB radio or apps', 'Signs of fear, injuries, or not knowing where they are'] },
          { note: 'Signs aren\'t proof. You don\'t have to be sure to report; trained people assess it.' },
          { h: 'How to report' },
          { ul: ['**Immediate danger**: call 911.', '**Otherwise**: call the National Human Trafficking Hotline (1-888-373-7888) or text 233733 in the U.S.', 'Note details: time, place, descriptions, vehicles and plates.', 'Don\'t confront anyone or try to rescue someone yourself.'] },
          { compare: {
            yes: { title: 'You can do', items: ['Report to 911 or the hotline', 'Support drivers who report', 'Tell security so the company is aware'] },
            no: { title: 'Escalate, don\'t decide', items: ['Confronting suspected traffickers (never)', 'Investigating yourself (never)', 'Talking to media (manager)'] }
          } }
        ],
        example: { title: 'The call from the fuel island', text: 'A driver calls dispatch late at night: a young girl is going truck to truck while a man watches from a car. The dispatcher tells the driver to stay in his cab, call 911 and describe the car and plate. He does. The dispatcher logs the call and tells security in the morning. Weeks later, the company learns that the tip helped police.' },
        practical: { title: 'What to do', exercise: { type: 'choose', prompt: 'A driver reports a teenager who seems scared, being moved between trucks by an adult. What do you advise?', options: [
          { text: 'Go talk to the adult and ask what\'s going on', correct: false, why: 'Confrontation can endanger the driver and the victim.' },
          { text: 'Stay safe, call 911 with descriptions and plates', correct: true, why: 'Possible immediate danger: 911.' },
          { text: 'Ignore it; it\'s not company business', correct: false, why: 'Reporting can save a life.' }
        ] } },
        check: [
          { t: 'mc', q: 'Which could be a sign of trafficking?', o: ['A driver paying for fuel at the counter', 'A person who seems controlled and can\'t speak for themselves', 'A family eating together at a truck stop diner', 'A mechanic working on a truck in the service bay'], a: 1, e: 'Control by another person is a key sign.' },
          { t: 'mc', q: 'What number is the U.S. National Human Trafficking Hotline?', o: ['1-888-373-7888', '911 only', '1-800-555-0100', 'There is no hotline'], a: 0, e: 'Call 1-888-373-7888 or text 233733; use 911 in an emergency.' },
          { t: 'tf', q: 'You must be sure it\'s trafficking before reporting.', a: false, e: 'Report what you see; trained people assess it.' }
        ],
        takeaways: ['Trucking sees trafficking; learn the signs.', '911 for danger, the hotline otherwise.', 'Note details; never confront.'],
        tips: ['Put the hotline number on the dispatch board and in the driver handbook.', 'Encourage drivers to take free industry awareness training.'],
        mistakes: ['Waiting to be sure before reporting.', 'Trying to intervene personally.']
      }
    ]
  }
);
SECURITY_ADV.outcomes.push('Recognize and respond to payment fraud, fictitious pickups, double brokering and tracker tampering', 'Run gate checks, control theft of fuel and parts, lead the first hour of a theft, and report suspected trafficking');
