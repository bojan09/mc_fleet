/* ---------------------------------------------------------------------------
   CONTENT — SECURITY OPERATIONS ACADEMY (department)
   Protecting drivers, cargo, vehicles and company information in day-to-day
   trucking work. Written for coordinators, dispatchers and security/safety
   staff. Every lesson separates what the employee may do from what must be
   escalated. Company procedures differ: lessons give a sound default and say
   "follow your company's procedure" where fleets decide differently.
   Sources (public): CargoNet 2025 annual theft analysis; FreightWatch "red
   zone" guidance; CBP CTPAT seal procedures (View, Verify, Tug, Twist; ISO
   17712 high-security seals); FMCSA broker and carrier fraud alert; FBI IC3
   business email compromise guidance; NICB cargo theft reporting guidance.
   --------------------------------------------------------------------------- */
const SECURITY = {
  id: 'security',
  dept: 'security',
  level: 'Security',
  title: 'Security Operations Academy',
  short: 'Security',
  icon: 'shield',
  color: 'var(--track-security)',
  certTitle: 'Security Operations Certified',
  summary: 'Protect drivers, cargo, vehicles and company information in daily trucking work: verify callers before you share anything, spot impersonation and fraud, handle seals, stops and route deviations, respond to missing equipment, and run an incident from first call to report.',
  outcomes: ['Verify who you are talking to before sharing sensitive information', 'Recognize impersonation, fraud and social engineering by phone, text, WhatsApp and email', 'Respond to seal problems, suspicious stops and route deviations', 'Handle unauthorized vehicle use and missing equipment', 'Put life safety first and escalate an incident to the right people', 'Preserve evidence and write a factual incident report'],
  roles: [
    { role: 'Maintenance coordinator', icon: 'wrench', why: 'You know where units are, which shop has them and who may release them. That makes you a target for impersonators.', modules: ['m1', 'm3', 'm4'] },
    { role: 'Dispatcher', icon: 'route', why: 'You hold live load, route and driver details, and you are often the first to see a stop or deviation.', modules: ['m1', 'm2', 'm4'] },
    { role: 'Security or safety staff', icon: 'shield', why: 'You own the response. Take every module, and use the case studies to set your company\'s procedure.', modules: ['m1', 'm2', 'm3', 'm4'] },
    { role: 'Terminal or fleet manager', icon: 'users', why: 'Yards, trailers, vendor custody and internal risks land on your desk.', modules: ['m3', 'm4', 'm2'] }
  ],
  modules: [
    /* ---------------- M1 ---------------- */
    {
      id: 'm1', title: 'Driver Communication Security', summary: 'Verify who is calling, recognize impersonation and pressure tactics, and protect driver and company information.',
      lessons: [
        {
          id: 'l1', title: 'Verify Before You Share', minutes: 14,
          objectives: ['Sort information by how sensitive it is before sharing it', 'Verify a driver\'s identity with a callback to the number on file', 'Respond safely when a caller cannot be verified'],
          body: [
            `Thieves and fraudsters work by phone, text and email. A coordinator or dispatcher knows where trucks are, what they carry, when they stop, which shop has them and who may pick them up. That knowledge is worth money to a criminal, so the people who hold it are targets. The first defense is simple: **verify the person before you share anything sensitive.**`,
            { h: 'Know what is sensitive' },
            { table: { head: ['Level', 'Examples', 'Rule'], rows: [
              ['Public', 'Company name, main office number, general services', 'Fine to share.'],
              ['Internal', 'Unit numbers, vendor names, general schedules', 'Staff and known partners only.'],
              ['Sensitive', 'Live truck or trailer location, route, cargo type and value, seal numbers, pickup and delivery details, driver phone and home address, shop release details', 'Only to a verified person who needs it for this job.'],
              ['Never share', 'Passwords, one-time login codes, fuel card PINs, full license or Social Security numbers', 'No one, ever, by phone, text or email. Not even your manager.']
            ] } },
            { h: 'Verify the person, not the voice' },
            `Caller ID can be faked ("spoofed"), and anyone can put a driver's name and photo on a WhatsApp profile. A familiar name, a confident voice or the right unit number does not prove who is calling. Unit numbers and driver names leak easily from load boards, social media and past calls.`,
            { ig: 'process', icon: 'shield', title: 'The callback rule', items: [
              { icon: 'clock', t: 'Pause', d: 'Urgency is a warning sign, not a reason to skip steps' },
              { icon: 'search', t: 'Look up', d: 'Find the number in the driver file or HR record' },
              { icon: 'phone', t: 'Call back', d: 'On that number, never one the caller gives you' },
              { icon: 'check-circle', t: 'Confirm', d: 'The real driver confirms the request' },
              { icon: 'lock', t: 'Share the minimum', d: 'Only what this job needs' }
            ], note: 'If your company uses a challenge word, an ELD message from the assigned truck or a security app, use that as well. The callback is the baseline.' },
            { table: { head: ['Verification method', 'Strength', 'Watch for'], rows: [
              ['Callback to the number in the driver file', 'Strong', 'The file itself must be current. Changes to it need their own check.'],
              ['Message from the ELD or telematics unit in the assigned truck', 'Good', 'Proves the truck, not the person. Confirm the right driver is logged in.'],
              ['Questions about past work (last load number, shop visited)', 'Medium', 'Can be learned from an earlier phishing call.'],
              ['Caller states name and unit number', 'Weak', 'Easy to learn. Never enough on its own.']
            ] } },
            { compare: {
              yes: { title: 'You can do', items: ['Ask questions and take notes', 'Call back on the number on file', 'Politely decline until verified', 'Share public information', 'Log the contact with time and number'] },
              no: { title: 'Escalate, don\'t decide', items: ['Changing a driver\'s phone, email or bank details on file', 'Resetting any system login', 'Giving location or cargo details to anyone outside the company', 'Any request you still can\'t verify after one callback'] }
            } },
            { callout: { kind: 'warning', title: 'A new number is a red flag', text: '"My phone died, I\'m on a friend\'s phone" is the most common opening for impersonation. Help the person, but verify through the number on file or a supervisor before sharing anything sensitive.' } }
          ],
          example: { title: 'The borrowed phone', text: `Saturday, 21:40. A caller says: "It's Mike in T-214. My phone died, I'm on my buddy's phone. Dispatch moved my pickup and I lost the message. What's the seal number on TR-618 and where is it parked?" The coordinator says they'll call right back and dials Mike's number from the driver file. Mike answers from his sleeper berth: he never called. TR-618 is loaded with laptops and parked at a drop yard. The coordinator logs the call (time, caller number, exact words) and notifies security and dispatch. The yard gets a check that night.` },
          practical: { title: 'What to say when you can\'t verify', blocks: [
            { dialog: [
              ['Caller', 'I need the address for my next pickup right now, I\'m going to be late.'],
              ['Coordinator', 'I can help. Our procedure is to call drivers back on the number in their file. I\'ll call you within two minutes.'],
              ['Caller', 'Just tell me, I don\'t have time for this.'],
              ['Coordinator', 'I understand. I\'ll get you the details as soon as I reach you on your number on file. If that phone isn\'t working, dispatch can confirm another way.'],
              ['note', 'Calm, polite, firm. The real driver loses two minutes; an impersonator loses the load.']
            ] }
          ] },
          check: [
            { t: 'mc', q: 'Which of these may only go to a verified person who needs it for the job?', o: ['The company\'s main office number', 'A trailer\'s live location and seal number', 'The company\'s general list of services', 'The name of the company'], a: 1, e: 'Live locations, cargo details and seal numbers are sensitive. Thieves use them to find and steal loads.' },
            { t: 'tf', q: 'If caller ID shows the driver\'s name and number, you can treat the call as verified.', a: false, e: 'Caller ID can be spoofed. Call back on the number in the driver file before sharing sensitive details.' },
            { t: 'wwyd', q: 'A caller can\'t be reached on the number on file and insists you share a pickup address now. You:', o: ['Share it, since the load is running late', 'Decline for now and escalate to dispatch or security', 'Share half the address as a compromise', 'Send it by text to the number they gave'], a: 1, e: 'If you can\'t verify, don\'t share. Escalate so a supervisor can confirm another way. A delay costs minutes; a stolen load costs far more.' }
          ],
          takeaways: ['Coordinators and dispatchers are targets because they know where loads are.', 'Sort information before sharing: public, internal, sensitive, never share.', 'Caller ID and profile names prove nothing. Call back on the number on file.', 'If you can\'t verify, decline politely and escalate.'],
          tips: ['Keep the driver contact list in one trusted place, and treat changes to it as sensitive requests.', 'Write down the caller\'s number and exact words before you call back.'],
          mistakes: ['Calling back the number the caller gave you.', 'Sharing "just the city" or "just the unit number" to be helpful. Small details add up.']
        },
        {
          id: 'l2', title: 'Impersonation and Social Engineering', minutes: 15,
          objectives: ['Recognize the common impersonation patterns in trucking', 'Spot pressure tactics in calls, texts, WhatsApp and email', 'Respond to and report a suspicious request'],
          body: [
            `**Social engineering** means tricking a person instead of breaking a system. In trucking it usually means someone posing as a driver, dispatcher, broker, vendor, IT support or an official, so you hand over a load, a location, a login or a payment.`,
            { tiles: [
              { icon: 'truck', title: 'Fake driver', text: 'Asks for a pickup address, seal number, trailer location or a fuel card unlock.' },
              { icon: 'users', title: 'Fake manager', text: '"I\'m in a meeting, just do this now." Asks you to skip procedure or send money or data.' },
              { icon: 'route', title: 'Fake broker or shipper', text: 'Changes a pickup location, delivery address or consignee at the last minute.' },
              { icon: 'dollar', title: 'Fake vendor', text: 'Sends an invoice with "new bank details". This is business email compromise.' },
              { icon: 'monitor', title: 'Fake IT support', text: 'Asks for your password or the code a login app just sent you.' },
              { icon: 'shield', title: 'Fake official', text: 'Claims to be police or an inspector and asks for a truck\'s location by phone.' }
            ] },
            { h: 'Pressure tactics to recognize' },
            { table: { head: ['Red flag', 'What it sounds or looks like'], rows: [
              ['Urgency', '"Right now or the load is lost." "The customer will cancel."'],
              ['Secrecy', '"Don\'t bother dispatch with this." "Keep this between us."'],
              ['New channel', 'A WhatsApp or text from an unknown number, or a personal email address.'],
              ['Changed details', 'New bank account, new pickup location, new phone number, new delivery address.'],
              ['Lookalike sender', 'An email from a domain one letter off, such as "rn" in place of "m".'],
              ['Asks for codes', 'Any request for a password, login code or PIN. Real IT and managers never ask.'],
              ['Authority', 'Big titles, police or "the owner" used to stop you from checking.']
            ] } },
            { callout: { kind: 'info', title: 'Changed payment details: verify by phone', text: 'The FBI\'s Internet Crime Complaint Center (IC3) advises verifying any change to payment instructions by calling the business on a number you already have, not one in the message. Accounts payable owns payments; your job is to pass the request on and not act on it.' } },
            { exercise: { type: 'classify', prompt: 'Sort each message: likely legitimate, or suspicious and needing verification?', categories: ['Likely legitimate', 'Suspicious: verify'], items: [
              { text: 'ELD message from T-127\'s unit: "At shipper door 14, loading started 09:10."', answer: 'Likely legitimate', why: 'Comes from the assigned truck through the company system, with routine content.' },
              { text: 'WhatsApp from an unknown number: "This is Sam from dispatch, send me TR-540\'s location, my laptop is down."', answer: 'Suspicious: verify', why: 'Unknown number, new channel, asks for a live location.' },
              { text: 'Email from your regular tire vendor: "Our bank changed, please update before paying invoice 4471."', answer: 'Suspicious: verify', why: 'Changed payment details are the classic business email compromise pattern.' },
              { text: 'Call from someone claiming to be IT: "Read me the six-digit code you just got."', answer: 'Suspicious: verify', why: 'Nobody legitimate asks for a login code.' },
              { text: 'Shop service writer calls from the shop\'s number on file with an estimate on a unit you sent there today.', answer: 'Likely legitimate', why: 'Known contact, known number, expected business.' }
            ] } },
            { h: 'Responding and reporting' },
            { ol: ['Don\'t act on the request, don\'t click links and don\'t reply to the message.', 'Verify through a channel you already trust: the number on file, the company directory, or in person.', 'Save the evidence: screenshot texts and WhatsApp messages showing the number and time; forward suspicious emails to security as an attachment if your company does it that way.', 'Report to security or your supervisor the same day, even if you didn\'t fall for it. Attackers often try several people.', 'If you already shared something, say so at once. Speed matters more than embarrassment.'] }
          ],
          example: { title: 'The last-minute consignee change', text: `An email that looks like it's from a broker you work with says the receiver moved and asks the carrier to deliver to a different warehouse 30 miles away. The sender domain has one extra letter. The dispatcher calls the broker on the number in the rate confirmation; the broker never sent it. Moving the load would have delivered it straight to thieves. FMCSA warns that criminals pose as brokers and carriers, and advises checking contact details against its SAFER records.` },
          practical: { title: 'A suspicious WhatsApp, step by step', blocks: [
            { msg: { kind: 'message', title: 'WhatsApp · unknown number', text: 'Hi it\'s Carlos (T-305). New phone. Dispatch said ask you for the gate code at the Joliet drop yard, I\'m outside now' } },
            `Don't send the code. Call Carlos on the number in his driver file. If he answers and confirms he has a new phone, follow your procedure for updating the number (usually a supervisor or HR approves it). If he doesn't answer, ask dispatch whether T-305 is near Joliet right now. Screenshot the message with the number visible and report it to security.`
          ] },
          check: [
            { t: 'mc', q: 'A vendor emails asking you to update their bank account before paying the next invoice. What is the safest first step?', o: ['Update it, since the email signature looks right', 'Reply to the email to confirm the change', 'Pass it to accounts payable to verify by phone on a known number', 'Call the number in the email to confirm'], a: 2, e: 'Changed payment details are a common fraud. Verify on a number you already have, not one in the message, and let accounts payable own it.' },
            { t: 'mc', q: 'Which request should you always refuse, whoever asks?', o: ['A shop\'s request for the unit\'s VIN', 'A one-time login code that was sent to you', 'Dispatch asking for an ETR', 'A driver asking for a vendor\'s address'], a: 1, e: 'Login codes, passwords and PINs are never shared. Real IT staff and managers don\'t ask for them.' },
            { t: 'tf', q: 'If you refused a suspicious request and nothing was lost, there is no need to report it.', a: false, e: 'Report it anyway. Attackers often try several people in the same company, and security needs the pattern.' }
          ],
          takeaways: ['Social engineering tricks people, not systems.', 'Watch for urgency, secrecy, new channels, changed details and requests for codes.', 'Verify through a channel you already trust, never through the message itself.', 'Report every attempt, including the ones you stopped.'],
          tips: ['Save numbers of real partners from the rate confirmation or vendor file, not from incoming messages.', 'When someone pushes hard to skip a check, slow down. Pressure is part of the attack.'],
          mistakes: ['Clicking a link in a message to "check" it.', 'Keeping quiet after sharing something by mistake.']
        },
        {
          id: 'l3', title: 'Protecting Driver and Company Information', minutes: 12,
          objectives: ['Share driver personal information only when the job needs it', 'Protect logins for telematics, ELD, maintenance and fuel card systems', 'Use approved channels for operational information'],
          body: [
            `Drivers trust the company with their home address, phone number, license details, medical card and pay. Fleets also hold live locations and cargo details for every truck. Protecting that information protects drivers' safety as well as the company.`,
            { h: 'Minimum necessary' },
            `Share only what the other person needs to do their job, and only through company channels. A shop needs the unit, the complaint and a contact. It doesn't need the driver's home address. A tow company needs the location and the unit. It doesn't need the load's value.`,
            { table: { head: ['Who asks', 'What they usually need', 'What they don\'t need'], rows: [
              ['Repair shop', 'Unit, VIN, complaint, authorization limit, a contact number', 'Driver home address, pay, cargo value'],
              ['Tow or mobile service', 'Exact location, unit, what\'s wrong, who meets them', 'Load contents and value, next pickup'],
              ['Broker or customer', 'Status and ETA through dispatch', 'Driver personal phone (unless company policy allows), maintenance history'],
              ['Another driver', 'Usually nothing about a colleague', 'Location, route or personal details of another driver']
            ] } },
            { h: 'Logins and systems' },
            { ul: ['Use your own login for every system. Shared logins hide who did what and can\'t be switched off for one person.', 'Never share passwords or one-time codes, and turn on two-step login where the company supports it.', 'Lock your screen when you step away. A telematics map on an open screen shows where every truck is.', 'Don\'t screenshot live maps or load details into personal chats or social media.', 'Fuel card PINs and driver IDs go to the driver only, through the company\'s process.', 'Report a lost phone or laptop with company access right away, so IT can lock it.'] },
            { compare: {
              yes: { title: 'You can do', items: ['Give a shop or vendor what the job needs', 'Connect a vendor and driver on a conference call instead of handing out numbers', 'Use company phone, email or messaging', 'Lock your screen and log out of shared PCs'] },
              no: { title: 'Escalate, don\'t decide', items: ['Requests for driver personal records (HR or safety owns them)', 'Requests from law enforcement for driver or location data (management or legal handles these)', 'Giving anyone else access to your account', 'Any data request from outside the company you\'re unsure about'] }
            } },
            { callout: { kind: 'info', title: 'Approved channels', text: 'Many fleets use WhatsApp or text with drivers. If yours does, keep it to the company-approved groups and never post live locations, seal numbers or load values there. Your company\'s policy decides which channels are allowed.' } }
          ],
          example: { title: 'The helpful tow driver', text: `A tow operator asks for the driver's personal cell "to coordinate faster" and what's in the trailer "for insurance." The coordinator sets up a three-way call between the tow operator and the driver instead, and tells the tow operator the load details go through the company's insurer if needed. The job gets done without handing out personal or cargo information.` },
          practical: { title: 'Spot the over-share', blocks: [
            { msg: { kind: 'bad', title: 'Message to a shop group chat', text: 'T-411 at Love\'s exit 76 Amarillo, driver Dana 555-0142 (home 12 Elm St), loaded with $380k of phones, needs a tire ASAP' } },
            { msg: { kind: 'good', title: 'Better', text: 'T-411 at Love\'s, I-40 exit 76, Amarillo TX. Left steer tire, sidewall damage, parked safely. Call me at the desk for the driver contact. PO to follow.' } }
          ] },
          check: [
            { t: 'mc', q: 'A repair shop asks for details on a unit you sent there. Which set is appropriate?', o: ['Unit, VIN, complaint and a contact number', 'Driver\'s home address and pay rate', 'Cargo value and next pickup address', 'Your login to the maintenance system'], a: 0, e: 'Share the minimum the job needs. The shop needs the unit, the complaint and a contact, not personal or cargo details.' },
            { t: 'tf', q: 'Sharing a login with a coworker is acceptable if they are covering your shift.', a: false, e: 'Each person uses their own login. Shared logins hide who did what and can\'t be switched off for one person.' },
            { t: 'mc', q: 'Where should live truck locations and seal numbers never be posted?', o: ['In the company\'s case notes', 'In the dispatch system', 'In personal chats or social media', 'In a verified security report'], a: 2, e: 'Live locations and seal numbers in personal chats or social media can reach thieves. Keep them in company systems.' }
          ],
          takeaways: ['Share the minimum the job needs, through company channels.', 'Driver personal records belong to HR or safety.', 'Own login for every system; never share passwords or codes.', 'Lock your screen. A live map is sensitive information.'],
          tips: ['Use three-way calls to connect drivers and vendors without handing out personal numbers.', 'Close telematics maps before screen-sharing in a meeting.'],
          mistakes: ['Posting a driver\'s location and load details in a big group chat.', 'Leaving a shared office PC logged in to the telematics system.']
        }
      ]
    },
    /* ---------------- M2 ---------------- */
    {
      id: 'm2', title: 'Cargo Security', summary: 'How cargo theft happens, seals and discrepancies, and what to do about suspicious stops and route deviations.',
      lessons: [
        {
          id: 'l1', title: 'How Cargo Theft Happens', minutes: 14,
          objectives: ['Describe the main types of cargo theft', 'Recognize high-risk times, places and loads', 'Apply the red-zone rule when planning stops'],
          body: [
            `Cargo theft is big, organized business. CargoNet, which tracks reported incidents in the U.S. and Canada, estimated losses near **$725 million in 2025**, up 60% from 2024. Its average theft was worth about **$274,000**. Thieves have become more selective, going after high-value loads. Food and beverage had the most incidents, and metals thefts such as copper rose sharply.`,
            { tiles: [
              { icon: 'truck', title: 'Straight theft', text: 'A loaded trailer, or tractor and trailer, is taken from a truck stop, yard or unsecured lot.' },
              { icon: 'layers', title: 'Pilferage', text: 'Part of a load is taken, often during a stop. It may not be found until delivery.' },
              { icon: 'file', title: 'Fictitious pickup', text: 'A criminal poses as a legitimate carrier or driver and collects the load from the shipper.' },
              { icon: 'users', title: 'Identity theft and double brokering', text: 'Criminals pose as a real carrier or broker to get loads, then send them where they choose.' },
              { icon: 'alert', title: 'Hijacking or robbery', text: 'Rare and dangerous. The driver is threatened. Life safety comes first.' }
            ] },
            { h: 'When and where risk is highest' },
            { table: { head: ['Risk factor', 'Why'], rows: [
              ['Weekends and holidays', 'Loads sit unattended and thefts are discovered later.'],
              ['Unsecured parking and drop lots', 'Easy access, few witnesses, no gate.'],
              ['The first ~200 miles after pickup', 'Thieves follow trucks from the shipper and wait for the first stop. This is the "red zone".'],
              ['High-value or easy-to-sell loads', 'Electronics, computer parts, food and beverage, metals, alcohol, pharmaceuticals.'],
              ['Predictable routines', 'Same truck stop, same time, every week.']
            ] } },
            { h: 'The red-zone rule' },
            `Cargo security firm FreightWatch described the "red zone" as the first 200 miles from a load's origin, where many full-truckload thefts happen. Some fleets use 250 miles. The rule: leave the shipper with enough fuel and driving hours to get through the red zone before the first stop.`,
            { ul: ['Plan the pickup so the driver has enough hours to drive at least 4 hours without stopping.', 'Fuel up before pickup, not after.', 'If a stop in the red zone can\'t be avoided, use a secure, well-lit lot, keep the tractor attached, and back the trailer doors against a wall or another trailer.', 'Don\'t talk about loads at truck stops, on the CB or on social media.'] },
            { callout: { kind: 'warning', title: 'Maintenance angle: breakdowns with high-value loads', text: 'A breakdown in the red zone is a security event as well as a repair. Prefer a mobile repair to the truck over leaving the trailer at a lot, tell dispatch and security, and don\'t leave a loaded high-value trailer unattended without a plan.' } }
          ],
          example: { title: 'The first stop', text: `A loaded trailer of computer memory leaves a Dallas shipper at 18:00. The driver stops for food 45 minutes later at a busy truck stop and is inside for 25 minutes. The trailer is gone when they return. The driver had only 2 hours left on the clock and had to stop. Under a red-zone rule the load would have been planned for a driver with full hours, fueled beforehand, with the first stop 200+ miles away.` },
          practical: { title: 'Plan a pickup for a high-value load', blocks: [
            { msg: { kind: 'note', title: 'Load plan check', text: 'Load: networking equipment, est. value $410k\nPickup: Fri 16:00, Memphis TN\nDriver hours available at pickup: 4h 30m\nFuel: 30%\nFirst planned stop: TA, 60 mi from pickup' } },
            `Three problems: the driver can't get far past the red zone, the truck needs fuel right away, and the first stop is 60 miles out. Raise it with dispatch: fuel before pickup, a driver with full hours or a later pickup, and a first stop beyond 200 miles in a secure lot. Friday evening into the weekend also raises the risk.`
          ] },
          check: [
            { t: 'mc', q: 'What is a fictitious pickup?', o: ['A pickup that was cancelled by the shipper', 'A criminal posing as a legitimate carrier collects the load', 'A load picked up early by mistake', 'A pickup with no paperwork from the broker'], a: 1, e: 'In a fictitious pickup, thieves pose as a real carrier or driver and the shipper hands them the freight.' },
            { t: 'mc', q: 'Which situation carries the highest theft risk?', o: ['A loaded trailer at a secure terminal on a Tuesday', 'An empty trailer at a customer\'s dock', 'A loaded electronics trailer at an open lot on a holiday weekend', 'A tractor at the shop for a PM'], a: 2, e: 'High-value cargo, an unsecured lot and a holiday weekend combine the main risk factors.' },
            { t: 'tf', q: 'Under the red-zone rule, the driver should fuel up within the first few miles after pickup.', a: false, e: 'Fuel before pickup, then drive through the first ~200 miles without stopping. Thieves often follow trucks from the shipper.' }
          ],
          takeaways: ['Cargo theft is organized and targets high-value loads.', 'Know the types: straight theft, pilferage, fictitious pickup, identity theft, hijacking.', 'Weekends, holidays, unsecured lots and the first ~200 miles are the riskiest.', 'A breakdown with a high-value load is a security event too.'],
          tips: ['Flag high-value loads on the dispatch board so everyone treats them carefully.', 'Keep a list of secure parking options along your main lanes.'],
          mistakes: ['Telling a driver to stop "anywhere close" with a high-value load just after pickup.', 'Posting load details or photos on social media.']
        },
        {
          id: 'l2', title: 'Seals and Discrepancies', minutes: 13,
          objectives: ['Explain why seal numbers are recorded on shipping papers', 'Check a seal with View, Verify, Tug, Twist', 'Report a seal discrepancy without destroying evidence'],
          body: [
            `A trailer seal is tamper evidence, not a lock. It shows whether the doors were opened since loading. The shipper applies it and writes the seal number on the bill of lading ([[BOL]]). The receiver checks the number and breaks the seal. If the number doesn't match or the seal is damaged, someone may have opened the trailer.`,
            `U.S. Customs and Border Protection's CTPAT program expects high-security seals that meet the ISO 17712 standard. These are usually bolt seals marked with an "H". Many domestic shippers use them too.`,
            { ig: 'process', icon: 'lock', title: 'View, Verify, Tug, Twist', items: [
              { icon: 'search', t: 'View', d: 'Look at the seal and door hardware for damage or tampering' },
              { icon: 'file', t: 'Verify', d: 'Seal number matches the BOL exactly' },
              { icon: 'arrow-r', t: 'Tug', d: 'Pull the seal: it must not come apart' },
              { icon: 'rotate', t: 'Twist', d: 'Turn it: it must not unscrew' }
            ], note: 'The CTPAT seal procedure. Some sources list Twist before Tug; doing all four checks is what matters.' },
            { h: 'When to check' },
            { ul: ['At pickup: the driver confirms the seal number on the BOL matches the seal, before leaving.', 'After every stop where the trailer was left alone, as company procedure says.', 'Before handing a trailer to a shop, yard or another driver.', 'At delivery: the receiver checks and breaks the seal, and the number is noted on the delivery paperwork.'] },
            { table: { head: ['Discrepancy', 'Driver does', 'Coordinator or dispatch does'], rows: [
              ['Number doesn\'t match the BOL', 'Doesn\'t open the doors. Photographs the seal and BOL. Calls in.', 'Logs it, notifies security and dispatch, and contacts the shipper or broker per procedure.'],
              ['Seal broken, missing or tampered', 'Stays clear of the doors, photographs, calls in. Moves only if it\'s unsafe to stay.', 'Treats it as possible theft: security decides on police, and nobody opens the trailer until told.'],
              ['Seal intact but door hardware damaged', 'Photographs the hardware, calls in.', 'Same as above. The hardware may have been removed and refitted.']
            ] } },
            { callout: { kind: 'warning', title: 'Maintenance angle: shops and seals', text: 'A loaded trailer at a shop for a reefer or floor repair may need its doors opened. That breaks the seal. Get authorization first (dispatch or security, and the shipper or broker if required), have the shop record the old seal number and apply a new one, and put both numbers in the case notes. An unexplained broken seal at delivery can turn a repair into a cargo claim.' } },
            { exercise: { type: 'order', prompt: 'The driver reports the seal number on a loaded trailer doesn\'t match the BOL after a fuel stop. Put the coordinator\'s steps in order.', items: [
              'Tell the driver not to open the doors and to stay safe',
              'Get photos of the seal, door hardware and BOL',
              'Log the time, location and both numbers in the case',
              'Notify security and dispatch',
              'Follow security\'s direction on the shipper, broker and police'
            ] } }
          ],
          example: { title: 'The swapped seal', text: `At delivery, the receiver finds seal 0417321 on the doors; the BOL says 0417382. The driver had a 40-minute stop at an unsecured lot and didn't recheck the seal afterward. The receiver refuses to break it until the carrier's security team is on the phone. A check after the stop would have shown exactly where the swap happened, which matters for police and for the cargo claim.` },
          practical: { title: 'Read the BOL for the seal', blocks: [
            { msg: { kind: 'note', title: 'Bill of lading (extract)', text: 'Shipper: Harbor Foods Co. (fictional)\nTrailer: TR-540   Seal: HS 2219844\nPieces: 22 pallets   Weight: 38,400 lb\nDriver signature: ________' } },
            `The driver compares "HS 2219844" character by character with the seal on the doors, does the tug and twist, and only then signs. If the shipper sealed the trailer before the driver could watch, the driver notes "shipper load and count" and the seal number as found, per company procedure.`
          ] },
          check: [
            { t: 'mc', q: 'Why is the seal number written on the BOL?', o: ['So the shop can order the same seal type as a spare', 'So the receiver can confirm the trailer wasn\'t opened in transit', 'So the broker can calculate the freight rate', 'So the receiver can identify which driver hauled it'], a: 1, e: 'A matching, intact seal shows the doors weren\'t opened since loading.' },
            { t: 'mc', q: 'In View, Verify, Tug, Twist, what does "Verify" check?', o: ['That the door locks and hinges are undamaged', 'That the seal number matches the shipping papers', 'That the seal turns without coming apart', 'That the driver has signed the BOL copy'], a: 1, e: 'Verify means comparing the seal number with the BOL, character by character.' },
            { t: 'wwyd', q: 'A driver finds a broken seal on a loaded trailer at a truck stop. What do you tell them first?', o: ['Open the doors and check whether anything is missing', 'Don\'t open the doors; take photos and stay safe while we call security', 'Put a new seal on and keep driving', 'Drive to the delivery and let the receiver decide'], a: 1, e: 'Opening the doors or resealing destroys evidence. Photograph, stay safe and escalate to security.' }
          ],
          takeaways: ['A seal is tamper evidence; the number on the BOL is the record.', 'Check with View, Verify, Tug, Twist at pickup, after stops and at handoffs.', 'On a discrepancy: don\'t open, photograph, call in, escalate.', 'Shop work that breaks a seal needs authorization and a new seal number in the notes.'],
          tips: ['Ask drivers to photograph the seal at pickup. It settles disputes later.', 'Keep spare high-security seals in a controlled place with a log of who used which number.'],
          mistakes: ['Letting a shop open a sealed loaded trailer without authorization or a record.', 'Opening the doors "just to check" after finding a broken seal.']
        },
        {
          id: 'l3', title: 'Suspicious Stops and Route Deviations', minutes: 14,
          objectives: ['Tell an expected stop from a suspicious one using trip context', 'Contact the driver safely when a load goes off plan', 'Escalate a possible theft in progress'],
          body: [
            `Most stops and detours have ordinary reasons: a break, fuel, traffic, a closed ramp or a shop visit. The skill is reading the context fast and escalating the few that don't fit.`,
            { table: { head: ['Signal', 'Usually normal when…', 'Suspicious when…'], rows: [
              ['Unplanned stop', 'It fits the driver\'s hours, a fuel stop or a known shop', 'It\'s in the red zone, at an odd location, or long with no explanation'],
              ['Route deviation', 'There\'s a detour, traffic or a planned stop', 'It heads away from the delivery, toward an unusual area, with no contact'],
              ['GPS stops updating', 'Known bad coverage, or the truck is in a shop building', 'It goes dark suddenly, especially just after a stop (unplugged or jammed)'],
              ['Trailer separated from tractor', 'At a drop yard or customer per plan', 'In an unplanned location, or the trailer moves without its assigned tractor'],
              ['Door sensor opens', 'At the shipper or receiver', 'Anywhere else, especially with the engine off at night'],
              ['Driver not answering', 'In their 10-hour break, per the logs', 'Mid-shift, after a suspicious stop, or when they normally answer']
            ] } },
            { h: 'Contacting the driver' },
            { ol: ['Check context first: logs, planned stops, the load\'s value, the time and place.', 'Contact the driver through the approved channel: phone, then ELD message.', 'Ask an open question: "How are things going, where are you stopped?" Don\'t lead them.', 'If your company uses a duress or check word, listen for it. A wrong or missing code means escalate.', 'If there\'s no answer within your procedure\'s time limit (often 10–15 minutes for a high-value load), escalate to security.'] },
            { callout: { kind: 'safety', title: 'Never send people to confront', text: 'Don\'t ask a driver, mechanic or yard worker to go after thieves or check a suspicious truck. Security decides whether police go. The cargo can be replaced; people can\'t.' } },
            { compare: {
              yes: { title: 'You can do', items: ['Check logs, planned stops and history', 'Call and message the driver', 'Tell security and dispatch with the facts', 'Keep watching the location and note every update with times'] },
              no: { title: 'Escalate, don\'t decide', items: ['Calling police for a suspected theft (security decides, unless a life is at risk: then call 911)', 'Disabling or immobilizing a vehicle remotely, where the fleet has that option', 'Contacting the shipper or broker about a suspected theft', 'Sending anyone to the location'] }
            } }
          ],
          example: { title: 'Saturday, 02:10', text: `T-301 picked up a load of computer memory at 23:30 Friday. At 02:10 it stops in an industrial park 40 miles from the shipper, off its route. The last GPS update is 02:14; then nothing. The driver doesn't answer the phone or an ELD message. That's a red-zone stop, an off-route location, a GPS blackout, a high-value load and no contact. The overnight coordinator calls security at 02:22 with the unit, trailer, load, last location, times and attempts made. Security calls police and the tracking provider. Every action goes into the log with times.` },
          practical: { title: 'Read the board', blocks: [
            { msg: { kind: 'note', title: 'Telematics alert · 14:05', text: 'T-118 · Stopped 38 min · Pilot, I-65 exit 91, Elizabethtown KY\nLoad: frozen poultry · Driver on duty 7h 10m · Next planned stop: none' } },
            `Context: a 38-minute stop at a major truck stop, mid-shift, on route, with a 30-minute break due around this point. That's likely a break or fuel. Message the driver for a quick status and note it. No escalation unless the stop drags on with no contact, the reefer temperature alarms, or the truck moves somewhere unexpected.`
          ] },
          check: [
            { t: 'mc', q: 'Which combination is most suspicious?', o: ['A 30-minute stop at a truck stop on route, mid-shift', 'A stop at the receiver\'s gate before the appointment', 'An off-route stop near the shipper, GPS dark, no answer', 'A detour around a reported crash, driver messaged first'], a: 2, e: 'An off-route stop in the red zone, a GPS blackout and no contact together point to a possible theft.' },
            { t: 'mc', q: 'When you call a driver about an unexpected stop, how should you start?', o: ['A direct question: "Are you being robbed right now?"', 'An open question: "How\'s it going, where are you stopped?"', 'A demand: "Say the company code word to me now."', 'A challenge: "Why did you leave the planned route?"'], a: 1, e: 'Open, calm questions don\'t tip off anyone listening and let a driver under duress use a code if your company has one.' },
            { t: 'tf', q: 'If a high-value load may be being stolen, ask a nearby company driver to go and check.', a: false, e: 'Never send people to confront thieves. Escalate to security, who decides whether police go.' }
          ],
          takeaways: ['Read every stop against hours, route, load value, time and place.', 'GPS going dark after a stop is a serious signal.', 'Contact the driver calmly with open questions; listen for a duress code.', 'Escalate to security fast; never send people to confront.'],
          tips: ['Mark high-value loads in the telematics system so their alerts stand out.', 'Note the time of every call attempt; security and police will ask.'],
          mistakes: ['Assuming GPS loss is "just coverage" on a high-value load.', 'Waiting for the morning shift to report a night-time anomaly.']
        }
      ]
    },
    /* ---------------- M3 ---------------- */
    {
      id: 'm3', title: 'Vehicle and Asset Security', summary: 'Unauthorized use, unknown drivers, trailers and yards, units at vendors, and missing or stolen equipment.',
      lessons: [
        {
          id: 'l1', title: 'Unauthorized Use and Unknown Drivers', minutes: 13,
          objectives: ['Spot signs a vehicle is being used without authorization', 'Match the person driving to the assignment', 'Respond to unexpected vehicle movement'],
          body: [
            `A truck that moves when it shouldn't, or with someone who shouldn't be driving it, is a safety, security and compliance problem at once. Most cases turn out to be legitimate: a shop road test, a yard move, a last-minute reassignment. Check those first, quickly.`,
            { table: { head: ['Sign', 'Check first'], rows: [
              ['Moving outside the assigned shift or after hours', 'Dispatch board, shop road test, yard move'],
              ['No driver, or a different driver, logged in to the ELD', 'Reassignment, team driver, shop technician driving'],
              ['At a location no load or shop explains', 'Personal conveyance per policy, fuel, a vendor'],
              ['An unassigned unit leaves the yard', 'Yard jockey, mobile tech, transfer to another terminal'],
              ['Engine started with nobody scheduled', 'Pre-trip by the next driver, a reefer or APU run, shop work']
            ] } },
            { callout: { kind: 'info', title: 'Maintenance angle: units at vendors move', text: 'Shops road-test trucks after repairs and move them around their lots. Before raising an alarm about a unit at a vendor, call the shop. Know which vendor has which unit. That is part of every open case.' } },
            { h: 'Who is driving?' },
            { ul: ['Compare the ELD login with the dispatch assignment.', 'Where the fleet uses driver ID cards, fobs or app login, check that too.', 'Where cameras are installed and you\'re authorized to view them, an authorized person can confirm who is in the seat. Many fleets limit camera access to safety staff.', 'Call the assigned driver: are they in the truck?'] },
            { ig: 'process', icon: 'truck', title: 'Unexpected movement: what to do', items: [
              { icon: 'search', t: 'Check legit reasons', d: 'Dispatch, shop, yard, reassignment' },
              { icon: 'phone', t: 'Call the driver', d: 'And the shop if a vendor has it' },
              { icon: 'pin', t: 'Keep watching', d: 'Note location and time at each update' },
              { icon: 'shield', t: 'Escalate', d: 'Security, with what you checked' }
            ] },
            { compare: {
              yes: { title: 'You can do', items: ['Check the board, ELD and shop status', 'Call the driver and the vendor', 'Watch the live location and log updates', 'Report to security with facts'] },
              no: { title: 'Escalate, don\'t decide', items: ['Remote immobilization or speed limiting, where available', 'Calling police about a possibly stolen unit', 'Disciplinary questions about personal use (HR and safety)', 'Viewing cab camera footage if it isn\'t part of your role'] }
            } }
          ],
          example: { title: 'Sunday road trip', text: `T-509 is in for brakes at a dealer. On Sunday at 11:00 telematics shows it 60 miles from the dealer and moving. No driver is logged in. The coordinator calls the dealer's emergency line: the service manager says T-509 should be in their locked lot. That rules out a road test. The coordinator gives security the unit, VIN, plate, live location and direction, and the dealer's contact. Security calls police with the live location while the truck is still moving.` },
          practical: { title: 'Read the logs', blocks: [
            { msg: { kind: 'note', title: 'Overnight activity', text: 'T-212 · 01:15 engine on · 01:20 moving · ELD: no driver logged in\nAssigned driver: L. Ortiz, off duty since 19:00\nLocation: leaving Dallas terminal yard, heading north' } },
            `Check: is a yard move or shop transfer scheduled? Call the terminal night guard or yard lead. Call Ortiz. If nobody explains it within minutes, escalate to security with the live location and direction. Don't wait for the truck to stop.`
          ] },
          check: [
            { t: 'mc', q: 'A unit at a repair shop shows movement on a weekday afternoon. What should you check first?', o: ['Call the police with the location', 'Call the shop: it may be a road test', 'Disable the truck remotely', 'Ask a driver to follow it'], a: 1, e: 'Shops road-test trucks after repairs. Rule out legitimate reasons quickly, then escalate if it doesn\'t fit.' },
            { t: 'mc', q: 'Which mismatch suggests the wrong person may be driving?', o: ['The ELD login differs from the dispatch assignment', 'The truck stopped for fuel', 'The trailer is a different unit than last week', 'The driver called in a defect'], a: 0, e: 'Compare who is logged in with who is assigned. A mismatch needs a quick call.' },
            { t: 'tf', q: 'If a truck is moving at night with no driver logged in and nobody can explain it, wait until it stops before reporting.', a: false, e: 'Escalate while it\'s moving. Live location and direction help police most.' }
          ],
          takeaways: ['Most unexpected movement has a legitimate reason. Check those first, quickly.', 'Compare ELD login, driver ID and dispatch assignment.', 'Know which vendor has which unit.', 'Escalate a moving, unexplained unit at once with live location.'],
          tips: ['Keep after-hours contacts for every vendor that holds your units.', 'Set up alerts for movement outside hours where your telematics allows.'],
          mistakes: ['Waiting until morning to ask the shop about a night-time movement.', 'Assuming a driver took it home without checking.']
        },
        {
          id: 'l2', title: 'Trailers, Yards and Vendor Custody', minutes: 13,
          objectives: ['Apply basic physical security to parked trailers and tractors', 'Run a trailer accountability check', 'Release units at vendors only to verified drivers'],
          body: [
            `Trailers spend most of their life parked: at drop yards, customers, shops and terminals. Many are never checked until someone needs one.`,
            { h: 'Physical security basics' },
            { tiles: [
              { icon: 'lock', title: 'Kingpin locks', text: 'Stop a tractor from coupling to a parked trailer.' },
              { icon: 'lock', title: 'Glad-hand locks', text: 'Block the air connection so the trailer brakes can\'t be released.' },
              { icon: 'lock', title: 'Door locks and seals', text: 'A padlock slows thieves; a seal shows tampering.' },
              { icon: 'pin', title: 'Parking position', text: 'Back loaded trailers against a wall or another trailer so the doors can\'t open.' },
              { icon: 'activity', title: 'Trailer tracking', text: 'Shows location, and on some systems door and coupling events.' },
              { icon: 'shield', title: 'Secure lots', text: 'Fenced, lit, gated, with cameras or a guard.' }
            ] },
            { h: 'Trailer accountability' },
            `A yard check matches what is physically in the yard against what the system says should be there. Do it on a schedule (daily for busy yards) and after weekends and holidays.`,
            { table: { head: ['Check', 'Why'], rows: [
              ['Every trailer the system places in this yard is here', 'Finds missing trailers early'],
              ['No unknown trailers or tractors', 'Unknown units can be stolen equipment or a staging point'],
              ['Loaded trailers are sealed, with matching numbers', 'Finds tampering'],
              ['Locks fitted where policy requires', 'Prevents easy hook-and-go'],
              ['Units due at shops or customers are actually gone', 'Finds missed moves that strand loads']
            ] } },
            { h: 'Units at vendors' },
            `When a vendor holds your unit, someone will come to collect it. Thieves use that: they turn up at a shop with a plausible story and drive away. Give the shop a release rule for every unit:`,
            { ul: ['Release only to the named driver, who shows ID matching the name you gave.', 'Or use a release code that the coordinator gives the driver, not the shop, and the shop asks for.', 'The shop calls the coordinator on the number on file if anyone else turns up.', 'Note in the case who collected the unit and when.'] },
            { callout: { kind: 'warning', title: 'A change of driver is a change of plan', text: 'If someone calls the shop saying "a different driver will pick it up," the shop should confirm with you on the number on file. Tell your regular vendors this rule once, and remind them on high-value or loaded units.' } }
          ],
          example: { title: 'The early pickup', text: `A man arrives at a tire shop at 06:30 saying he's there for TR-733, loaded and repaired overnight. He knows the unit number and the shipper's name. The coordinator had given the shop a release code and the name "J. Patel." He doesn't know the code and isn't J. Patel. The shop calls the coordinator on the number on file, refuses the release, and notes his vehicle's plate. Security is told; the real driver collects the trailer at 08:00.` },
          practical: { title: 'Write the release instruction', blocks: [
            { msg: { kind: 'good', title: 'To the shop with the PO', text: 'TR-733 (loaded, sealed HS 2219844). Release only to driver J. Patel with photo ID, who will give release code 4-1-7. Anyone else: call me at the desk number on file before releasing. Please note seal number at release.' } }
          ] },
          check: [
            { t: 'mc', q: 'What does a kingpin lock prevent?', o: ['A tractor coupling to the trailer', 'The doors opening', 'The reefer unit shutting off', 'Air leaking from the brakes'], a: 0, e: 'A kingpin lock blocks the kingpin so no tractor can couple to the parked trailer.' },
            { t: 'mc', q: 'What is the main purpose of a yard check?', o: ['To schedule PMs for the trailers in the yard', 'To match trailers physically present with what the system says', 'To count tires in stock', 'To check driver hours'], a: 1, e: 'Yard checks find missing, unknown or tampered equipment early.' },
            { t: 'wwyd', q: 'A shop calls: "A different driver is here for your truck, he says the first one got sick." You:', o: ['Tell the shop to release it, since they know the unit number', 'Check with dispatch and the assigned driver before any release', 'Ask the new driver to describe the truck', 'Tell the shop to release it if he has a license'], a: 1, e: 'A change of driver needs confirmation from your side. Knowing the unit number proves nothing.' }
          ],
          takeaways: ['Lock, seal and position parked trailers; use secure lots.', 'Run yard checks on a schedule and after weekends.', 'Give vendors a release rule: named driver with ID, or a release code.', 'Any change of driver at a vendor is confirmed through you.'],
          tips: ['Keep a list of which units are at which vendor, and review it daily.', 'Tell regular vendors your release rule once, in writing.'],
          mistakes: ['Letting a shop release a unit to anyone who knows the unit number.', 'Skipping yard checks after holiday weekends.']
        },
        {
          id: 'l3', title: 'Missing or Stolen Equipment', minutes: 12,
          objectives: ['Confirm an asset is missing before raising the alarm', 'Gather the details police and insurers need', 'Escalate and report a stolen unit in the right order'],
          body: [
            `"Missing" trailers are often just misplaced: left at a customer, moved to another yard, or at a shop nobody recorded. Check quickly, because a stolen trailer gets harder to recover every hour.`,
            { h: 'Confirm it\'s missing' },
            { ol: ['Check the last known location and last GPS update in telematics.', 'Check the dispatch history: last load, last driver, last drop location.', 'Call the last customer, yard or vendor that had it.', 'Check other terminals and drop yards.', 'Ask the last driver where they left it.'] },
            `If those checks don't find it within your procedure's time limit, treat it as possibly stolen and escalate.`,
            { h: 'Details police and insurers need' },
            { table: { head: ['Detail', 'Where to find it'], rows: [
              ['Unit number, make, model, year, color, markings', 'Asset record in the maintenance system'],
              ['VIN (tractor and trailer)', 'Asset record, registration'],
              ['License plates and states', 'Registration'],
              ['Last known location and time, tracking data', 'Telematics or trailer tracking'],
              ['Cargo: description, quantity, value, seal number, BOL', 'Dispatch and shipping papers'],
              ['Who last had it and when', 'Dispatch history, vendor records']
            ] } },
            `The National Insurance Crime Bureau (NICB) advises reporting suspected cargo theft to local police, the insurer and NICB. Police usually take the report where the theft happened. Quick police reports let the VIN and plates go into the national stolen-vehicle database, which helps recovery.`,
            { table: { head: ['Step', 'Usually done by'], rows: [
              ['Confirm missing, gather details', 'Coordinator or dispatch'],
              ['Report to police where it was taken', 'Security, or a manager'],
              ['Notify the insurer', 'Security, risk or management'],
              ['Notify shipper or broker if loaded', 'Security or management, with dispatch'],
              ['Report to NICB or CargoNet', 'Security, per company practice'],
              ['Preserve tracking data and camera footage', 'Security, with telematics administrators']
            ] } },
            { callout: { kind: 'safety', title: 'Don\'t go looking', text: 'If tracking shows where a stolen unit is, give the location to security and police. Nobody from the company goes there to recover it.' } }
          ],
          example: { title: 'The trailer that wasn\'t stolen', text: `TR-118 doesn't show up in the Monday yard check. The coordinator checks: last GPS update Friday 16:40 at a customer's drop lot, where the last driver confirms he dropped it. The customer's yard confirms it's there, empty, waiting to be collected. Fifteen minutes of checking avoided a false police report. If the customer had said "not here," the coordinator would have escalated at once with the VIN, plates and last ping.` },
          practical: { title: 'Build the report pack', blocks: [
            { msg: { kind: 'note', title: 'Stolen unit summary for security', text: 'Unit: TR-604 (53\' dry van, 2022, white, company logo both sides)\nVIN: 1JJV532D8NL______ (from asset record)\nPlate: TX ____ (from registration)\nLast GPS: Sat 23:52, TA Ontario CA, then no update\nLoaded: yes, sealed HS 3318002, BOL 77104, beverages, ~$62k\nLast driver: R. Kim, dropped Sat 22:30\nChecked: yard, customer, other terminals, Kim. Not found.' } }
          ] },
          check: [
            { t: 'mc', q: 'A trailer is missing from the yard check. What comes first?', o: ['Call the local police and report it stolen', 'Check last GPS, dispatch history and the last customer or vendor', 'Notify the insurer so a claim can be opened', 'Send a driver to search the nearby lots'], a: 1, e: 'Many missing trailers are just misplaced. Confirm quickly, then escalate.' },
            { t: 'mc', q: 'Which details help police enter a stolen trailer into the national database?', o: ['VIN and license plate', 'The trailer\'s PM schedule', 'The driver\'s pay rate', 'The last invoice for tires'], a: 0, e: 'The VIN and plates identify the unit in stolen-vehicle records.' },
            { t: 'tf', q: 'If tracking shows where the stolen trailer is, a company driver should go and bring it back.', a: false, e: 'Give the location to security and police. Nobody from the company goes to recover it.' }
          ],
          takeaways: ['Confirm quickly: GPS, dispatch history, last customer, other yards, last driver.', 'Gather VIN, plates, description, last location and cargo details.', 'Security or management reports to police, insurer, NICB or CargoNet.', 'Never go to recover a stolen unit yourself.'],
          tips: ['Keep VINs, plates and photos of every unit in the asset record.', 'Write down every check you made and when.'],
          mistakes: ['Calling police before a five-minute check that would have found the trailer.', 'Waiting a day "in case it turns up."']
        }
      ]
    },
    /* ---------------- M4 ---------------- */
    {
      id: 'm4', title: 'Operational Security and Incidents', summary: 'Driver emergencies and duress, incident reports and evidence, who does what, and internal risks.',
      lessons: [
        {
          id: 'l1', title: 'Driver Emergencies and Duress', minutes: 13,
          objectives: ['Put life safety first in a driver emergency', 'Recognize signs a driver may be under duress', 'Keep the driver safe while coordinating help'],
          body: [
            `When a driver is in danger, the cargo, the truck and the schedule stop mattering. Your job is to get help to the driver, keep them as safe as possible and pass accurate information to the right people.`,
            { ig: 'process', icon: 'alert', title: 'Driver in danger', items: [
              { icon: 'phone', t: '911 first', d: 'The driver calls, or you call if they can\'t' },
              { icon: 'pin', t: 'Exact location', d: 'Road, direction, mile marker, landmarks, GPS' },
              { icon: 'shield', t: 'Stay safe', d: 'Doors locked, no confrontation, comply with robbers' },
              { icon: 'users', t: 'Notify', d: 'Security, safety, dispatch, a manager' },
              { icon: 'clipboard', t: 'Log', d: 'Every call and time' }
            ] },
            `If the driver can't call 911 themselves, call 911 for them and give the location from telematics. Emergency calls are routed by where you are calling from, so ask the dispatcher to connect you to the area where the truck is, or call that area's police non-emergency number if 911 can't transfer you. Stay on the line with the driver if you can.`,
            { h: 'Signs of duress' },
            { ul: ['The driver uses your company\'s duress word or phrase, or gets the check word wrong.', 'Unusual formality ("Yes sir, everything is fine, sir") or short answers.', 'They say something that isn\'t true and that you both know isn\'t true, such as a wrong unit number.', 'Background voices, or the driver sounds rushed or scared.', 'The truck moves somewhere unplanned during the call.'] },
            `If you suspect duress, stay calm and normal on the phone. Don't say "are you being robbed?" Keep the call short, end it naturally, then escalate immediately to security and 911.`,
            { callout: { kind: 'safety', title: 'Robbery or hijacking', text: 'Drivers should comply, not resist, and note what they can safely notice: people, vehicles, plates, direction. No load is worth a life. Never ask a driver to follow, film or confront.' } },
            { compare: {
              yes: { title: 'You can do', items: ['Call 911 for a driver in danger', 'Give location and unit details to emergency services', 'Keep the driver on the line and calm', 'Notify security, safety and dispatch'] },
              no: { title: 'Escalate, don\'t decide', items: ['Talking to the media or customers about the incident', 'Releasing driver information to anyone outside emergency services', 'Decisions about the cargo and truck after the incident', 'Driver welfare follow-up (safety, HR or management)'] }
            } }
          ],
          example: { title: 'The polite driver', text: `Driver A. Fofana, who usually jokes on calls, answers: "Yes, everything is normal, dispatch. Unit T-140." Fofana drives T-410. The coordinator replies normally, "Thanks, call me when you're rolling," ends the call, checks the GPS (stopped at an unlit rest area), then calls 911 with the location and calls security. Police arrive; two men had approached the cab asking about the load. Nobody was hurt.` },
          practical: { title: 'Driver calls: "Someone is trying to get into the trailer"', blocks: [
            { dialog: [
              ['Driver', 'There are two guys at the back of the trailer with bolt cutters. I\'m in the cab.'],
              ['Coordinator', 'Stay in the cab with the doors locked. Don\'t get out. Can you call 911 now, or should I?'],
              ['Driver', 'You do it, I\'m watching them.'],
              ['Coordinator', 'Calling now. You\'re at the Flying J, I-80 exit 300? If you feel unsafe, drive away when you can do it safely. The load doesn\'t matter.'],
              ['note', 'Then: 911 with location, unit, trailer and description; security notified; every time logged.']
            ] }
          ] },
          check: [
            { t: 'mc', q: 'A driver reports armed men at the truck. What is the first priority?', o: ['Protect the cargo and the trailer seal', 'Get emergency help to the driver and keep them safe', 'Find the seal number for the police report', 'Tell the customer the load will be delayed'], a: 1, e: 'Life safety first, always. Cargo and schedule come later.' },
            { t: 'mc', q: 'You suspect a driver is under duress during a call. What do you do?', o: ['Ask directly whether they are being robbed', 'Stay calm, end the call naturally, then call 911 and security', 'Tell them to drive to the nearest police station', 'Hang up and wait for them to call back'], a: 1, e: 'Asking directly could put the driver at risk. Keep it normal, then escalate at once.' },
            { t: 'tf', q: 'A driver being robbed should resist to protect a high-value load.', a: false, e: 'Drivers should comply and stay safe. No load is worth a life.' }
          ],
          takeaways: ['Life safety first: 911, exact location, keep the driver safe.', 'Call 911 for the driver if they can\'t, using the telematics location.', 'Know the duress signs; stay calm and escalate after the call.', 'Never ask a driver to resist, follow or confront.'],
          tips: ['Keep the telematics map one click away during any emergency call.', 'Ask your company whether it uses a duress word, and learn it.'],
          mistakes: ['Asking about the cargo before asking whether the driver is safe.', 'Saying "are you being robbed?" on a call that might be overheard.']
        },
        {
          id: 'l2', title: 'Incident Reporting and Evidence', minutes: 14,
          objectives: ['Write a factual incident report', 'Preserve digital and physical evidence before it is lost', 'Keep records accurate and unaltered'],
          body: [
            `After an incident, security, police, insurers and sometimes courts will rely on what was recorded. A good report is factual, timed and written soon after. Evidence that isn't saved quickly may be gone.`,
            { h: 'What goes in an incident report' },
            { table: { head: ['Field', 'Example'], rows: [
              ['What happened', 'Driver reported seal on TR-540 broken at TA Ontario CA'],
              ['When (with times)', 'Reported 02:41; driver last at the trailer 01:55'],
              ['Where', 'TA Ontario, 4325 E Guasti Rd, lot row F'],
              ['Who was involved', 'Driver R. Kim (T-315), coordinator J. Lee'],
              ['How you know', 'Driver phone call and photos received 02:47'],
              ['Actions taken, with times', '02:44 told driver not to open doors; 02:50 security notified'],
              ['Who was notified, with times', 'Security 02:50, dispatch 02:52, manager 03:05'],
              ['Evidence saved', 'Photos (4), call log, GPS history 00:00–03:00']
            ] } },
            { compare: {
              yes: { title: 'Write facts', items: ['"Driver said the doors were closed when he left at 01:55."', '"GPS shows the trailer stationary 01:50–02:41."', '"Seal number found: 0417321. BOL seal: 0417382."'] },
              no: { title: 'Avoid opinions and guesses', items: ['"Driver was probably asleep."', '"Must have been the same gang as last month."', '"Shop messed up again."'] }
            } },
            { h: 'Preserve evidence' },
            { table: { head: ['Evidence', 'Risk', 'What to do'], rows: [
              ['Dash camera footage', 'Cameras keep footage for a limited time and overwrite it', 'Ask an authorized person to save the relevant clips right away'],
              ['Telematics and GPS history', 'Detailed history may be summarized or expire', 'Export or save the relevant time window'],
              ['Calls, texts, WhatsApp, emails', 'Messages get deleted; phones get lost', 'Screenshot with number and time showing; forward emails to security'],
              ['Seal, locks, doors, damage', 'Repaired or cleaned before police see them', 'Photos before anyone touches them; hold repairs until security agrees'],
              ['Paperwork (BOL, delivery receipts)', 'Lost or altered', 'Scan or photograph, keep the originals']
            ] } },
            { callout: { kind: 'warning', title: 'Maintenance angle: hold the repair', text: 'After a break-in or tampering, don\'t let a shop replace a damaged lock, door or seal until security says the evidence has been photographed or collected. Note in the work order that the damage is part of a security incident.' } },
            { h: 'Keep the record honest' },
            `Never edit or delete case notes after the fact. If you made a mistake, add a dated correction note. Write down who handled each piece of evidence and when (chain of custody), so it can be relied on later.`
          ],
          example: { title: 'The overwritten clip', text: `A driver reports someone tried the trailer doors at a rest area on Friday night. Nobody asks to save the camera footage until Wednesday. The camera's storage has already recorded over it. A two-minute request on Friday night would have kept the only image of the people involved. Now the coordinator's checklist has "ask for footage to be saved" as step 2.` },
          practical: { title: 'Rewrite the note', blocks: [
            { msg: { kind: 'bad', title: 'Before', text: 'Driver messed up and let someone into the trailer at the truck stop, probably took a few pallets. Shop fixing the lock tomorrow.' } },
            { msg: { kind: 'good', title: 'After', text: '03:12 Driver R. Kim (T-315/TR-540) reported rear door lock cut at TA Ontario CA, row F. Driver was in the store 02:30–02:55. Seal 0417382 missing. Driver told not to open doors (03:14). Photos received 03:20 (4). Security notified 03:22. Lock repair on hold until security approves.' } }
          ] },
          check: [
            { t: 'mc', q: 'Which statement belongs in an incident report?', o: ['"The driver was probably asleep."', '"GPS shows the trailer stationary from 01:50 to 02:41."', '"This is the same gang as last month."', '"The shop messed up again."'], a: 1, e: 'Reports record facts with times. Opinions and guesses go out.' },
            { t: 'mc', q: 'Why ask for camera footage to be saved right away?', o: ['Footage may only legally be kept for 24 hours', 'Cameras keep footage for a limited time and then record over it', 'The driver may delete it from the camera in the cab', 'The insurer requires footage within one hour of an incident'], a: 1, e: 'Storage is limited and older footage is overwritten. Save it fast through an authorized person.' },
            { t: 'tf', q: 'If you find a mistake in your case notes after an incident, edit the original entry so the record is clean.', a: false, e: 'Never edit or delete. Add a dated correction note so the record stays reliable.' }
          ],
          takeaways: ['Reports are factual, timed and written soon.', 'Save camera footage, GPS history and messages quickly.', 'Photograph damage before anyone repairs it; hold the repair.', 'Never edit or delete records; add correction notes.'],
          tips: ['Keep a report template ready so nothing is missed at 3 a.m.', 'Use the 24-hour clock and the time zone in every note.'],
          mistakes: ['Letting a shop fix a cut lock before security sees it.', 'Writing guesses about blame in the case notes.']
        },
        {
          id: 'l3', title: 'Who Does What: Maintenance, Dispatch, Safety and Security', minutes: 12,
          objectives: ['Name each department\'s role in a security incident', 'Decide which actions you are authorized to take', 'Hand off an incident cleanly to its owner'],
          body: [
            `Incidents go wrong when everyone acts, or when everyone assumes someone else did. Each department has a clear part, and one person owns the incident.`,
            { table: { head: ['Department', 'Main role in a security incident'], rows: [
              ['Security (or the safety manager in smaller fleets)', 'Owns the incident: decides on police, insurer, NICB or CargoNet reports, and evidence'],
              ['Dispatch', 'Driver contact, load status, customer and broker updates through the agreed channel, recovery options for the load'],
              ['Maintenance', 'Unit status, vendor custody, repairs (held when evidence is involved), equipment details for reports'],
              ['Safety', 'Driver welfare, hours of service, compliance, post-incident review'],
              ['Management', 'Major decisions, media, legal, customer relationships'],
              ['IT', 'Account lockouts, phishing, lost devices, system access']
            ] } },
            { h: 'Authorization: what you decide vs escalate' },
            { table: { head: ['Action', 'Coordinator or dispatcher', 'Escalate to'], rows: [
              ['Call 911 for a driver in danger', 'Yes, immediately', 'Then notify security'],
              ['Verify a caller and refuse to share', 'Yes', 'Report the attempt'],
              ['Hold a repair to preserve evidence', 'Yes, tell the shop', 'Security confirms'],
              ['Report a theft to police', 'No (unless life is at risk)', 'Security or a manager'],
              ['Remote vehicle immobilization, where available', 'No', 'Security, with management approval'],
              ['Change a driver\'s contact or payment details', 'No', 'HR or payroll, after verification'],
              ['Talk to the customer about a theft', 'No', 'Dispatch lead, security or management'],
              ['Talk to the media', 'No', 'Management']
            ] } },
            { callout: { kind: 'info', title: 'Your company decides the details', text: 'Smaller fleets may have no security department; the safety manager or owner takes that role. Learn who it is at your company, and their after-hours number, before you need it.' } },
            { h: 'A clean handoff' },
            { msg: { kind: 'note', title: 'Handoff to security', text: 'Incident: possible cargo theft, TR-540 (loaded, beverages ~$62k)\nWhat we know: seal missing, rear lock cut, TA Ontario CA row F, reported 03:12\nDriver: R. Kim, safe, in cab, phone 555-0199 (from file)\nDone: driver told not to open doors; 4 photos saved; GPS history saved 00:00–03:30; camera save requested 03:25\nNot done: police, shipper, insurer (yours)\nI\'m staying on until 04:00 and can help with anything.' } }
          ],
          example: { title: 'Two calls to the same shipper', text: `A dispatcher and a coordinator both called the shipper about a suspected theft, with different stories, before security had confirmed anything. The shipper's security team was confused and the broker heard a third version. Afterward the company set one rule: security owns outside notifications in any theft; dispatch only updates ETAs.` },
          practical: { title: 'Sort the actions', blocks: [
            { exercise: { type: 'classify', prompt: 'A loaded trailer is reported stolen from a drop yard. Who does each action?', categories: ['Coordinator or dispatch', 'Security', 'Management'], items: [
              { text: 'Check last GPS, dispatch history and the yard', answer: 'Coordinator or dispatch', why: 'Confirming the asset is missing is the desk\'s job.' },
              { text: 'Report the theft to police', answer: 'Security', why: 'Security owns police contact unless a life is at risk.' },
              { text: 'Notify the insurer and CargoNet', answer: 'Security', why: 'Security owns outside reporting.' },
              { text: 'Answer a reporter\'s call about the theft', answer: 'Management', why: 'Only management speaks to the media.' },
              { text: 'Pull the VIN, plates and unit description', answer: 'Coordinator or dispatch', why: 'The desk gathers the details for security.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'In a suspected theft, who usually decides whether to call police?', o: ['The coordinator who took the first call', 'Security, unless a life is at risk', 'The repair shop that last serviced the unit', 'The dispatcher who planned the load'], a: 1, e: 'Security owns the incident, including police. Anyone calls 911 when a life is at risk.' },
            { t: 'mc', q: 'Which action can a coordinator take on their own?', o: ['Remote immobilization of a moving truck', 'Holding a repair so evidence is preserved', 'Speaking to a reporter', 'Changing a driver\'s bank details'], a: 1, e: 'Telling a shop to hold a repair is within a coordinator\'s role; security confirms.' },
            { t: 'tf', q: 'A good handoff to security says what has been done and what has not.', a: true, e: 'Saying what\'s done and not done prevents duplicate calls and missed steps.' }
          ],
          takeaways: ['One owner per incident: usually security.', 'Each department has a part: dispatch, maintenance, safety, management, IT.', 'Know what you decide and what you escalate.', 'Hand off with facts, what\'s done, and what\'s not.'],
          tips: ['Keep the after-hours security contact pinned at your desk.', 'Agree in advance who talks to customers in a theft.'],
          mistakes: ['Several people calling the shipper or broker with different stories.', 'Assuming security already knows.']
        },
        {
          id: 'l4', title: 'Internal Risks and Suspicious Behavior', minutes: 11,
          objectives: ['Recognize behaviors that may point to an internal risk', 'Report concerns confidentially without investigating yourself', 'Avoid tipping off or accusing anyone'],
          body: [
            `Some thefts and frauds involve someone inside the company or a vendor, who passes on load details, steals parts or fuel, or bills for work that wasn't done. Most coworkers are honest; the point is to notice patterns and report them properly, not to suspect everyone.`,
            { table: { head: ['Pattern', 'Why it matters'], rows: [
              ['Asking about high-value loads, routes or schedules they don\'t handle', 'Load details are what thieves pay for'],
              ['Using another person\'s login, or asking to', 'Hides who accessed what'],
              ['Repeated after-hours access to yards or systems without a reason', 'Possible staging or data theft'],
              ['Parts, cores or tires missing from stock', 'Inventory theft, often small and repeated'],
              ['Fuel card use that doesn\'t match the truck\'s location or tank size', 'Fuel card fraud'],
              ['Invoices for work with no matching case, or one vendor always approved by the same person', 'Billing fraud or kickbacks']
            ] } },
            { h: 'How to report' },
            { ol: ['Write down what you saw: facts, dates and times, not conclusions.', 'Report to security, your manager or HR, or the ethics line if your company has one, per policy.', 'Keep it confidential. Don\'t discuss it with coworkers.', 'Don\'t investigate yourself: no searching records you don\'t normally use, no following people, no confronting.', 'Carry on normally. If you\'re asked to do something improper, say no and report it.'] },
            { callout: { kind: 'warning', title: 'Not an accusation', text: 'Reporting a pattern is not accusing a person. There may be an innocent reason. Let the people trained to look into it do so, and protect the coworker\'s privacy meanwhile.' } }
          ],
          example: { title: 'The tire count', text: `A coordinator notices that the terminal orders far more drive tires than its trucks wear out, and that invoices from one tire vendor are always approved by the same supervisor. The coordinator doesn't confront anyone. They note the order totals, invoice numbers and dates, and send them to the fleet manager under the company's reporting policy. The review finds tires were billed but never fitted.` },
          practical: { title: 'Write a concern report', blocks: [
            { msg: { kind: 'good', title: 'To security (confidential)', text: 'Since 03/01, three requests from an employee in a different department asking which trailers carry electronics this week (03/04, 03/11, 03/18, by phone). Their role doesn\'t involve load planning. I didn\'t share. Reporting per policy. — J. Lee' } }
          ] },
          check: [
            { t: 'mc', q: 'A coworker from another department keeps asking which loads are high-value. What should you do?', o: ['Tell them, since they\'re an employee', 'Don\'t share; note the dates and report it confidentially', 'Confront them in front of the team', 'Look through their emails to find out why'], a: 1, e: 'Share on a need-to-know basis, record facts and report through the proper channel. Don\'t investigate or confront.' },
            { t: 'tf', q: 'Reporting a concern means you are accusing the coworker of a crime.', a: false, e: 'Reporting a pattern lets trained people look into it. There may be an innocent explanation.' },
            { t: 'mc', q: 'Which is NOT something you should do after reporting an internal concern?', o: ['Keep the matter confidential', 'Carry on working normally', 'Tell coworkers to watch the person', 'Refuse any improper request and report it'], a: 2, e: 'Spreading the concern can tip someone off and harm an innocent person. Keep it confidential.' }
          ],
          takeaways: ['Watch for patterns: load questions, shared logins, after-hours access, missing stock, odd invoices.', 'Record facts and report through the proper channel.', 'Don\'t investigate, confront or gossip.', 'Reporting is not accusing.'],
          tips: ['Know your company\'s reporting channel and whether it accepts anonymous reports.', 'Keep parts and cores inventory current. It makes patterns visible.'],
          mistakes: ['Searching through records you don\'t normally use to "prove it."', 'Sharing a concern with coworkers before reporting it.']
        }
      ]
    }
  ],
  final: { id: 'security-final', kind: 'exam', title: 'Security Final: The Friday Night Load', minutes: 30 }
};
TRACKS.push(SECURITY);
