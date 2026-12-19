/* ---------------------------------------------------------------------------
   CONTENT — SECURITY DEPARTMENT: Beginner, Advanced and Expert levels.
   Beginner and Advanced reuse the lessons in SEC_LIB (03n). Expert adds
   program-level lessons for security leads, safety managers and fleet
   managers. Sources (public): FMCSA registration and fraud guidance; 18 U.S.C.
   § 659 (theft from interstate shipment); NICB and CargoNet reporting
   guidance; CBP CTPAT minimum security criteria; TAPA security standards.
   --------------------------------------------------------------------------- */
const SEC_BY_KEY = new Map(SEC_LIB.modules.flatMap((m) => m.lessons.map((l) => [`${m.id}.${l.id}`, l])));
const secLesson = (m, l, id) => Object.assign({}, SEC_BY_KEY.get(`${m}.${l}`), { id });

const SECURITY = {
  id: 'security', dept: 'security', tier: 'Beginner',
  level: 'Security Beginner', title: 'Security Fundamentals', short: 'Sec. Beginner',
  icon: 'shield', color: 'var(--track-security)', certTitle: 'Security Fundamentals Certified',
  summary: 'Front-line security for everyone who talks to drivers, shops and partners: verify callers before you share anything, spot impersonation and fraud, check seals, and put life safety first when a driver is in danger.',
  outcomes: ['Verify who you are talking to before sharing sensitive information', 'Recognize impersonation and fraud by phone, text, WhatsApp and email', 'Protect driver and company information', 'Check a seal and report a discrepancy without destroying evidence', 'Put life safety first in a driver emergency'],
  modules: [
    { id: 'm1', title: 'Driver Communication Security', summary: 'Verify who is calling, recognize impersonation and pressure tactics, and protect driver and company information.',
      lessons: [secLesson('m1', 'l1', 'l1'), secLesson('m1', 'l2', 'l2'), secLesson('m1', 'l3', 'l3')] },
    { id: 'm2', title: 'Cargo and Driver Safety Basics', summary: 'How cargo theft happens, trailer seals, and what to do when a driver is in danger.',
      lessons: [secLesson('m2', 'l1', 'l1'), secLesson('m2', 'l2', 'l2'), secLesson('m4', 'l1', 'l3')] }
  ],
  final: { id: 'security-final', kind: 'exam', title: 'Security Fundamentals Final: A Busy Shift', minutes: 20 }
};

const SECURITY_ADV = {
  id: 'secadvanced', dept: 'security', tier: 'Advanced',
  level: 'Security Advanced', title: 'Security Operations', short: 'Sec. Advanced',
  icon: 'shield', color: 'var(--track-security)', certTitle: 'Security Operations Certified',
  summary: 'Run the response: read stops and route deviations, handle unauthorized use and units in vendor custody, confirm and report missing equipment, preserve evidence, and hand an incident to the right owner.',
  outcomes: ['Tell an expected stop from a suspicious one and escalate a possible theft', 'Respond to unexpected vehicle movement and unknown drivers', 'Keep trailers, yards and vendor releases under control', 'Confirm, gather details for and escalate missing or stolen equipment', 'Write a factual incident report and preserve evidence', 'Hand off an incident cleanly and report internal concerns properly'],
  modules: [
    { id: 'm1', title: 'Monitoring and Response', summary: 'Suspicious stops, route deviations, unauthorized use and unknown drivers.',
      lessons: [secLesson('m2', 'l3', 'l1'), secLesson('m3', 'l1', 'l2')] },
    { id: 'm2', title: 'Assets and Custody', summary: 'Trailers, yards, vendor releases, and missing or stolen equipment.',
      lessons: [secLesson('m3', 'l2', 'l1'), secLesson('m3', 'l3', 'l2')] },
    { id: 'm3', title: 'Incidents and People', summary: 'Incident reports and evidence, who does what, and internal risks.',
      lessons: [secLesson('m4', 'l2', 'l1'), secLesson('m4', 'l3', 'l2'), secLesson('m4', 'l4', 'l3')] }
  ],
  final: { id: 'secadvanced-final', kind: 'exam', title: 'Security Operations Final: The Friday Night Load', minutes: 30 }
};

const SECURITY_EXP = {
  id: 'secexpert', dept: 'security', tier: 'Expert',
  level: 'Security Expert', title: 'Security Program Management', short: 'Sec. Expert',
  icon: 'shield', color: 'var(--track-security)', certTitle: 'Security Program Manager Certified',
  summary: 'For security leads, safety managers and fleet managers: assess risk on lanes and loads, set high-value load rules, vet carriers and vendors, control insider risk, work with police and insurers, review incidents, write procedures and measure whether the program works.',
  outcomes: ['Assess security risk for a lane, load or location and choose proportionate controls', 'Set protocols for high-value loads', 'Vet carriers, brokers and vendors before trusting them with freight or units', 'Reduce insider risk with access control and separation of duties', 'Coordinate with police, insurers and reporting networks', 'Run a post-incident review and turn it into procedure, drills and metrics'],
  modules: [
    /* ---------------- Expert M1 ---------------- */
    {
      id: 'm1', title: 'Risk and Prevention', summary: 'Risk assessment, high-value load protocols, and vetting the companies you trust with freight and units.',
      lessons: [
        {
          id: 'l1', title: 'Assessing Security Risk', minutes: 15,
          objectives: ['Rate a lane, load or location by likelihood and impact', 'Identify the factors that raise cargo and asset risk', 'Match controls to the level of risk'],
          body: [
            `A security program can't protect every load the same way. Doing so wastes money on low-risk freight and leaves high-risk freight under-protected. Risk assessment decides where the effort goes.`,
            { h: 'Likelihood and impact' },
            `Rate each risk on two scales: **how likely** it is to happen, and **how bad** it would be. Likelihood comes from your own incident history, industry theft data (such as CargoNet's reports) and local knowledge. Impact includes cargo value, customer penalties, safety of people and damage to reputation.`,
            { table: { head: ['', 'Low impact', 'Medium impact', 'High impact'], rows: [
              ['High likelihood', 'Medium', 'High', 'Critical'],
              ['Medium likelihood', 'Low', 'Medium', 'High'],
              ['Low likelihood', 'Low', 'Low', 'Medium']
            ] } },
            { h: 'Factors that raise risk' },
            { table: { head: ['Area', 'Higher risk when…'], rows: [
              ['Commodity', 'Easy to resell: electronics, computer parts, food and beverage, alcohol, metals, pharmaceuticals'],
              ['Value', 'Above the company\'s high-value threshold'],
              ['Lane', 'Passes through regions with many reported thefts; long stretches without secure parking'],
              ['Timing', 'Weekends, holidays, overnight sitting time'],
              ['Locations', 'Drop yards and lots without fences, lighting, gates or cameras'],
              ['Process', 'Load details widely shared; pickups not verified; [[Drop and hook|drop-and-hook]] with long unattended time'],
              ['People', 'New drivers, carriers or vendors not yet vetted']
            ] } },
            { h: 'Match controls to risk' },
            { table: { head: ['Risk level', 'Typical controls'], rows: [
              ['Low', 'Standard procedures: verification, seals, normal check calls'],
              ['Medium', 'Plus: [[Red zone|red-zone rule]] (no stops in the first 200 miles or so after pickup), approved parking list, [[Geofence|geofence]] alerts, more frequent [[Check call|check calls]]'],
              ['High', 'Plus: high-value load protocol, vetted or team drivers, [[Covert tracker|covert tracker]] hidden in the freight, no unattended trailers'],
              ['Critical', 'Plus: security approval before dispatch; consider escort, route changes, or declining the load']
            ] } },
            { callout: { kind: 'info', title: 'Write it down', text: 'Keep the assessment short: the lane or site, the risk rating, why, and the controls required. Review it when incidents, commodities, lanes or locations change, and at least once a year.' } }
          ],
          example: { title: 'Two loads, same lane', text: `Two loads leave the same Memphis warehouse on a Friday: paper towels worth $28,000, and graphics cards worth $1.2 million. Same lane, same timing, very different impact. The paper towels get standard procedures. The graphics cards rate Critical: security approves the plan, a team of vetted drivers runs straight through the red zone, a covert tracker goes in the load, and parking is limited to two secure lots on the route.` },
          practical: { title: 'Rate the risk', blocks: [
            { exercise: { type: 'classify', prompt: 'Rate each situation.', categories: ['Low', 'High'], items: [
              { text: 'Empty trailer parked inside a fenced, gated terminal on a weekday', answer: 'Low', why: 'Low value, secure location, short sitting time.' },
              { text: 'Loaded electronics trailer at an unfenced drop yard over a holiday weekend', answer: 'High', why: 'High-value commodity, poor location, long unattended time.' },
              { text: 'Load of building insulation on a daytime run with one planned stop', answer: 'Low', why: 'Low resale value and short exposure.' },
              { text: 'Pharmaceutical load with a new driver, first time on the lane', answer: 'High', why: 'High value plus an unproven driver and unfamiliar route.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'Which two scales are used to rate a security risk?', o: ['Cost and speed of the shipment', 'Likelihood and impact', 'Distance and weight of the load', 'Driver experience and truck age'], a: 1, e: 'Risk combines how likely something is with how bad it would be.' },
            { t: 'mc', q: 'Which factor raises the likelihood of cargo theft most directly?', o: ['The load is easy to resell', 'The trailer was recently washed', 'The receiver has a long dock', 'The invoice is paid by factoring'], a: 0, e: 'Thieves target goods they can sell quickly: electronics, food and beverage, metals and similar.' },
            { t: 'tf', q: 'Every load should get the same security controls, whatever its risk.', a: false, e: 'Controls should match risk. Uniform controls waste effort on low-risk loads and under-protect high-risk ones.' }
          ],
          takeaways: ['Rate risk by likelihood and impact.', 'Commodity, value, lane, timing, location, process and people all matter.', 'Match controls to the risk level, up to declining the load.', 'Write down the assessment and review it when things change.'],
          tips: ['Use your own incident and near-miss history as well as industry data.', 'Ask sales and dispatch to flag high-value loads at booking, not at pickup.'],
          mistakes: ['Rating risk on cargo value alone.', 'Doing an assessment once and never updating it.']
        },
        {
          id: 'l2', title: 'High-Value Load Protocols', minutes: 14,
          objectives: ['Define when a load counts as high value', 'Choose the controls a high-value load protocol should include', 'Restrict load information to people who need it'],
          body: [
            `A high-value load protocol is a written set of extra controls that applies automatically above a threshold. It means nobody has to decide under time pressure whether a load "seems risky."`,
            { h: 'Setting the threshold' },
            `The company sets the threshold, usually by cargo value and commodity, and often with the insurer's input, because cargo policies may require specific controls above certain values. Some commodities are treated as high value whatever their price, because they're targeted so often.`,
            { h: 'Typical controls' },
            { tiles: [
              { icon: 'users', title: 'Vetted drivers', text: 'Experienced company drivers or teams, not a first-time carrier.' },
              { icon: 'route', title: 'Planned route and stops', text: 'Red-zone rule, approved secure parking only, no unplanned stops.' },
              { icon: 'activity', title: 'Tracking', text: 'Tractor and trailer tracking, door sensors where available, covert tracker in the load for the highest values.' },
              { icon: 'pin', title: 'Geofences and alerts', text: 'Alerts for route deviation, unplanned stops and trailer separation, watched by a named person.' },
              { icon: 'phone', title: 'Check calls', text: 'Set times, with a [[Duress code|duress word]] (a code phrase a driver forced to call can say while sounding normal), and a time limit before escalation.' },
              { icon: 'lock', title: 'Physical security', text: '[[High-security seal|High-security seals]], door locks, and [[Kingpin|kingpin]] or [[Glad hands|glad-hand]] locks when parked, so a thief can\'t hook up and drive off with the trailer.' }
            ] },
            { h: 'Need to know' },
            `Fewer people knowing the load means fewer leaks. Limit who sees the commodity and value: don't put them on the general dispatch board or in group chats, and use neutral descriptions where your systems allow.`,
            { callout: { kind: 'info', title: 'Industry standards', text: 'The Transported Asset Protection Association (TAPA) publishes security standards for facilities and trucking that many shippers ask carriers to meet. CBP\'s CTPAT program sets minimum security criteria for its members. If your customers require either, the protocol must cover their requirements.' } },
            { compare: {
              yes: { title: 'Protocol sets', items: ['The threshold and commodity list', 'The required controls at each level', 'Who approves exceptions', 'Who watches alerts and the escalation time limits'] },
              no: { title: 'Avoid', items: ['Leaving it to the dispatcher on the day', 'Exceptions without a named approver', 'Alerts that nobody is assigned to watch', 'Controls written down but never checked'] }
            } }
          ],
          example: { title: 'The alert nobody watched', text: `A fleet installed door sensors and geofences on its high-value trailers. A trailer was opened at an unplanned stop at 01:30 and the alert fired, but it went to a shared inbox that nobody watched at night. The loss was found at delivery. The fix cost nothing: alerts for high-value loads now go to the overnight desk, with a 10-minute escalation limit written into the protocol.` },
          practical: { title: 'Build the protocol', blocks: [
            { exercise: { type: 'choose', prompt: 'A $650,000 electronics load leaves Friday at 17:00. Which plan fits a high-value protocol?', options: [
              { text: 'Any available driver, normal check calls, stop where convenient', correct: false, why: 'No extra controls at all for a high-value load at a high-risk time.' },
              { text: 'Vetted team drivers, fuel before pickup, no stop in the first 200+ miles, approved secure parking only, tracking with alerts to the overnight desk, check calls with a duress word', correct: true, why: 'Covers people, route, tracking, alerts and communication.' },
              { text: 'Normal driver, but post the load details in the drivers\' group chat so everyone can keep an eye out', correct: false, why: 'Spreading load details increases the risk of leaks.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'Why set a written threshold for high-value loads?', o: ['So controls apply automatically, without decisions under time pressure', 'So drivers can be paid a premium on those particular loads', 'So brokers have a reason to raise the freight rate', 'So the load can skip the usual seal check at pickup'], a: 0, e: 'A threshold triggers the protocol consistently, whoever is on shift.' },
            { t: 'mc', q: 'Which is a sound need-to-know practice?', o: ['Posting the commodity on the general dispatch board', 'Limiting who sees the commodity and value', 'Sharing load details in the drivers\' group chat', 'Telling the truck stop what the trailer carries'], a: 1, e: 'Fewer people knowing the details means fewer chances for leaks.' },
            { t: 'tf', q: 'A high-value load alert is only useful if a named person watches it and knows the escalation time limit.', a: true, e: 'An alert that goes to an unwatched inbox protects nothing.' }
          ],
          takeaways: ['A written threshold triggers the protocol automatically.', 'Controls cover people, route, tracking, alerts, check calls and physical security.', 'Limit load details to people who need them.', 'Customer standards (TAPA, CTPAT) may add requirements.'],
          tips: ['Ask your cargo insurer what controls the policy requires above certain values.', 'Test the alert path regularly: does the right person actually get it at 2 a.m.?'],
          mistakes: ['Writing a protocol and never checking it is followed.', 'Assigning alerts to a shared inbox.']
        },
        {
          id: 'l3', title: 'Vetting Carriers, Brokers and Vendors', minutes: 15,
          objectives: ['Verify a carrier\'s or broker\'s identity using FMCSA records', 'Recognize red flags of identity theft and double brokering', 'Vet vendors that will hold your units or freight'],
          body: [
            `Many cargo thefts now start with a fake identity, not a crowbar. Criminals register new authorities, or take over a real company's identity by changing its contact details, then book loads. Vetting checks that the company is real **and** that you're dealing with the real company.`,
            { h: 'Checking a carrier or broker' },
            { ol: [
              'Look up the USDOT or MC number on FMCSA\'s SAFER and registration records. Confirm the operating authority is active and the name matches.',
              'Compare the phone number and email you\'ve been given with the contact details on the FMCSA record. Call the number on the record, not the one in the email.',
              'Verify insurance directly with the insurance agent or company listed, not from a certificate PDF someone sent you.',
              'Check how long the authority has been active and whether contact details or addresses changed recently.',
              'Record what you checked, when, and who did it.'
            ] },
            { table: { head: ['Red flag', 'Why it matters'], rows: [
              ['Contact details don\'t match the FMCSA record', 'Classic sign of identity theft'],
              ['Free email domain or lookalike domain for an established company', 'Real companies usually use their own domain'],
              ['Contact or address changed in FMCSA records very recently', 'Hijacked identities often update contact details first'],
              ['Very new authority offering unusually low rates on high-value freight', 'Common pattern in fictitious pickups'],
              ['Pressure to skip steps or change pickup arrangements', 'Social engineering'],
              ['Rate confirmation or BOL details changed after booking', 'Possible double brokering or diversion']
            ] } },
            { h: 'Vendors that hold your units' },
            `Shops, towing companies, mobile repair and yard operators hold your trucks and trailers, sometimes loaded. Before using one regularly, check that it is a real, insured business at a real address, agree a release rule (named driver with ID, or release code), and keep after-hours contacts on file. Re-check vendors periodically and after any incident.`,
            { callout: { kind: 'info', title: 'FMCSA guidance', text: 'FMCSA warns about broker and carrier fraud and identity theft, and advises checking contact information against its records. It points victims of fraud to report it, including to the FTC.' } }
          ],
          example: { title: 'The changed phone number', text: `A broker gets an email from a carrier it has used for years, offering a truck for a load of TVs. The email domain is right, but the signature phone number is new. The broker calls the number on the FMCSA record; the real carrier says its email account was taken over yesterday and it isn't offering any trucks. The booking is cancelled and the carrier warns its other customers.` },
          practical: { title: 'Read the carrier profile', blocks: [
            { msg: { kind: 'note', title: 'Booking request (fictional)', text: 'Carrier: Ridgeline Haulers LLC  MC 0000000\nContact: dispatch.ridgeline@freemail.example  ph (555) 010-4471\nFMCSA record: authority active 9 years; phone (555) 010-2280; email domain ridgelinehaul.example\nRecord updated: contact email changed 2 days ago' } },
            `Three warnings: the phone doesn't match the record, the email is a free domain, and the record's contact details changed two days ago. Call the phone number on the record (and, given the recent change, any older contact you have on file) before booking anything.`
          ] },
          check: [
            { t: 'mc', q: 'A carrier\'s email gives a phone number that differs from its FMCSA record. What do you do?', o: ['Use the number in the email, since it\'s more recent', 'Call the number on the FMCSA record to confirm', 'Book the load and check later', 'Ask the emailer to confirm by reply'], a: 1, e: 'Mismatched contact details are a classic identity theft sign. Verify through the official record.' },
            { t: 'mc', q: 'How should a carrier\'s insurance be verified?', o: ['By the certificate PDF the carrier emailed', 'Directly with the insurance agent or company listed', 'By asking the driver', 'By the carrier\'s website'], a: 1, e: 'Certificates can be forged. Confirm with the insurer or agent directly.' },
            { t: 'tf', q: 'A recent change of contact details on a long-established carrier\'s record is a reason for extra checks.', a: true, e: 'Hijacked identities often update contact details first.' }
          ],
          takeaways: ['Vet the company and that you\'re dealing with the real company.', 'Check FMCSA records; call the number on the record.', 'Verify insurance with the insurer, not a PDF.', 'Vet vendors that hold units, and agree release rules.'],
          tips: ['Keep a short vetting checklist and record each check.', 'Re-vet partners after incidents and when their details change.'],
          mistakes: ['Trusting a familiar company name in an email without checking contact details.', 'Accepting insurance certificates without confirming them.']
        }
      ]
    },
    /* ---------------- Expert M2 ---------------- */
    {
      id: 'm2', title: 'Insider Risk, Investigations and Partners', summary: 'Access control, working with police, insurers and reporting networks, and reviewing incidents.',
      lessons: [
        {
          id: 'l1', title: 'Access Control and Insider Risk', minutes: 13,
          objectives: ['Apply least privilege to fleet systems', 'Use separation of duties for purchasing and payments', 'Remove access promptly when people change roles or leave'],
          body: [
            `Most staff are honest, but systems should not rely on that. Insider risk is reduced by controls that make misuse hard and visible, which also protects honest staff from suspicion.`,
            { h: 'Least privilege' },
            `Give each person the access their job needs and no more. Not everyone needs to see live locations of every truck, camera footage, cargo values or payment details. Most fleet software (telematics, maintenance, fuel card portals) supports roles or permission levels. Use them.`,
            { table: { head: ['System', 'Typical sensitive access', 'Who usually needs it'], rows: [
              ['Telematics', 'Live map of all units, camera footage, immobilization where available', 'Dispatch and security for the map; safety for footage; security and management for immobilization'],
              ['Maintenance system', 'Approving work orders and vendor invoices', 'Coordinators within limits; managers above'],
              ['Fuel cards', 'Issuing cards, changing limits, unlocking cards', 'A small, named group'],
              ['Vendor and payment records', 'Changing bank details', 'Accounts payable, with verification and a second approver']
            ] } },
            { h: 'Separation of duties' },
            `No single person should be able to order work, approve it and pay for it. Split those steps between people, and review unusual patterns such as one approver always handling one vendor.`,
            { h: 'Joiners, movers and leavers' },
            { ul: ['Use individual logins only, so actions can be traced and removed for one person.', 'Remove access the same day someone leaves, including telematics, maintenance, fuel card and email.', 'Review access when people change roles; old access tends to pile up.', 'Review who has sensitive access at least every few months.', 'Recover company phones, cards and keys at exit.'] },
            { callout: { kind: 'info', title: 'Background checks and monitoring', text: 'Pre-employment checks and employee monitoring are governed by federal and state law. Involve HR and legal before introducing or changing them.' } }
          ],
          example: { title: 'The account that stayed open', text: `A dispatcher left the company in March. In June, fuel card limits were raised and cards unlocked late at night from that dispatcher's login to the fuel card portal. Nobody had removed the account. A same-day leaver checklist and a quarterly access review now cover every fleet system, not just email.` },
          practical: { title: 'Spot the control gap', blocks: [
            { exercise: { type: 'multi', prompt: 'Which of these are control gaps? Select all that apply.', options: [
              { text: 'The shop supervisor orders parts, approves the invoice and enters the payment', correct: true, why: 'No separation of duties.' },
              { text: 'Two dispatchers share one telematics login on the night shift', correct: true, why: 'Shared logins hide who did what.' },
              { text: 'Camera footage access is limited to the safety team', correct: false, why: 'That is least privilege working.' },
              { text: 'A coordinator who moved to billing still has fuel card admin rights', correct: true, why: 'Access wasn\'t reviewed on a role change.' },
              { text: 'Bank detail changes need verification and a second approver', correct: false, why: 'That is a good control.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'What does least privilege mean?', o: ['Most staff get read-only access to each system', 'Each person gets the access their job needs and no more', 'Managers log in to the fleet systems for their teams', 'Each team shares one login for its systems'], a: 1, e: 'Least privilege limits access to what the job requires.' },
            { t: 'mc', q: 'Which setup breaks separation of duties?', o: ['One person orders, approves and pays for the same work', 'A coordinator orders and a manager approves above a limit', 'AP pays after two approvals', 'Security reviews access every quarter'], a: 0, e: 'One person controlling every step makes fraud easy and hard to detect.' },
            { t: 'tf', q: 'A leaver\'s access to fleet systems can wait until their next scheduled access review.', a: false, e: 'Remove access the same day. Old accounts are a common route for misuse.' }
          ],
          takeaways: ['Least privilege: access for the job, no more.', 'Separate ordering, approving and paying.', 'Individual logins; remove access the day someone leaves.', 'Review sensitive access regularly; involve HR and legal on checks and monitoring.'],
          tips: ['Keep one leaver checklist covering every fleet system.', 'Export each system\'s user list quarterly and compare it with the staff list.'],
          mistakes: ['Removing email access but forgetting the telematics or fuel card portal.', 'Letting access pile up as people change roles.']
        },
        {
          id: 'l2', title: 'Working with Police, Insurers and Reporting Networks', minutes: 14,
          objectives: ['Report a cargo or equipment theft to the right partners', 'Give each partner the information it needs', 'Control what the company says and who says it'],
          body: [
            `After a theft the company has several outside partners to deal with, often at once. A named owner (usually security) keeps the information consistent and nothing gets missed.`,
            { table: { head: ['Partner', 'Why', 'What they need'], rows: [
              ['Local police where the theft happened', 'Criminal report; stolen vehicle entry in national databases', 'VIN, plates, description, last known location and time, cargo, tracking data'],
              ['Cargo and equipment insurers', 'Claims; policies set notice deadlines and conditions', 'Police report number, BOL, seal records, value, timeline, controls in place'],
              ['Shipper and broker', 'Their freight; contract obligations', 'Facts and timeline, through the agreed contact'],
              ['Reporting networks (for example CargoNet, a cargo-theft reporting and recovery network, and NICB, the National Insurance Crime Bureau)', 'Theft alerts, recovery help, pattern data', 'Load and equipment details, location, time'],
              ['Federal law enforcement, where relevant', 'Theft from an interstate shipment is a federal crime (18 U.S.C. § 659)', 'Usually coordinated through local police or the insurer']
            ] } },
            { h: 'Make the first hours count' },
            { ol: ['Report to police quickly so the VIN and plates go into stolen vehicle records while tracking is still live.', 'Give police live tracking data through a single contact; let them decide on recovery.', 'Notify the insurer within the policy\'s deadline; keep the claim number with the case.', 'Preserve tracking history, camera footage and messages.', 'Alert reporting networks so others can watch for the load.'] },
            { h: 'One voice' },
            `Customers, media, other carriers and sometimes the thieves themselves will ask questions. Decide who speaks for the company (usually management or a named spokesperson), keep statements factual, and don't speculate about suspects or employees.`,
            { callout: { kind: 'warning', title: 'Don\'t recover it yourselves', text: 'Even when tracking shows exactly where a stolen unit is, company staff don\'t go to recover it. Police lead recovery. Your role is to give them accurate data quickly.' } }
          ],
          example: { title: 'Two hours versus two days', text: `Two fleets lost loaded trailers on the same weekend. The first reported to police within an hour, with live tracking; the trailer was recovered that night, still sealed. The second waited until Monday to "make sure"; by then the tracker had been found in a ditch and the load was gone. Its insurer also questioned the late notice.` },
          practical: { title: 'Who gets what', blocks: [
            { exercise: { type: 'classify', prompt: 'Which partner needs this first?', categories: ['Police', 'Insurer', 'Shipper or broker'], items: [
              { text: 'Live tracking location of the stolen trailer', answer: 'Police', why: 'Police lead recovery while the location is live.' },
              { text: 'Claim notice with the police report number', answer: 'Insurer', why: 'Policies set deadlines and need the report number.' },
              { text: 'Status of their freight and the expected impact on delivery', answer: 'Shipper or broker', why: 'They own or arranged the freight; the agreed contact updates them.' },
              { text: 'VIN and plates for the stolen vehicle entry', answer: 'Police', why: 'Needed to enter the unit in stolen vehicle records.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'Why report a stolen loaded trailer to police quickly?', o: ['So the VIN and plates are entered while tracking is still live', 'Because the insurer pays more for fast reports', 'So the media hears about it first', 'Because police charge less for early reports'], a: 0, e: 'Fast reporting gets the unit into stolen vehicle records while it can still be found.' },
            { t: 'mc', q: 'Who should speak to the media about a theft?', o: ['Whoever answers the phone', 'A named spokesperson or management', 'The driver involved', 'The coordinator on shift'], a: 1, e: 'One named voice keeps statements factual and consistent.' },
            { t: 'tf', q: 'Theft from an interstate shipment can be a federal crime.', a: true, e: '18 U.S.C. § 659 covers theft from interstate or foreign shipments.' }
          ],
          takeaways: ['One owner coordinates police, insurers, customers and networks.', 'Report fast: police with VIN, plates and live tracking; insurer within the deadline.', 'Use reporting networks such as CargoNet and NICB.', 'One voice to the outside; no speculation.'],
          tips: ['Keep a ready list of insurer claim numbers, policy deadlines and network contacts.', 'Agree with key customers in advance how theft notifications will work.'],
          mistakes: ['Waiting to "be sure" before reporting.', 'Several people giving outsiders different versions.']
        },
        {
          id: 'l3', title: 'Post-Incident Review', minutes: 13,
          objectives: ['Reconstruct an incident timeline from records', 'Find the control gaps that allowed it', 'Turn findings into actions with owners and dates'],
          body: [
            `Every incident and near miss is a free lesson, if someone writes it down. A post-incident review asks what happened, why the controls didn't stop it, and what will change. It is about the system, not about blaming a person.`,
            { ig: 'process', icon: 'search', title: 'Review steps', items: [
              { icon: 'clock', t: 'Timeline', d: 'From records: calls, GPS, alerts, notes' },
              { icon: 'list-check', t: 'Controls', d: 'Which existed, which worked, which failed' },
              { icon: 'target', t: 'Root causes', d: 'Why did each failure happen?' },
              { icon: 'clipboard', t: 'Actions', d: 'Owner and due date for each' },
              { icon: 'check-circle', t: 'Follow up', d: 'Confirm actions were done and work' }
            ] },
            { h: 'Finding root causes' },
            `Keep asking "why" until you reach something the company can change. "The driver stopped in the red zone" is a symptom. Why? The load was dispatched with only three hours of driving left. Why? Nobody checked hours against the high-value protocol at booking. That is the fix.`,
            { table: { head: ['Finding', 'Weak action', 'Strong action'], rows: [
              ['Driver stopped in the red zone', '"Remind drivers about the red zone"', 'Booking check: high-value loads need a driver with enough hours to clear 200 miles'],
              ['Alert went to an unwatched inbox', '"Watch alerts more closely"', 'Route high-value alerts to the overnight desk with a 10-minute escalation limit'],
              ['Footage overwritten', '"Save footage faster"', 'Step 2 of the incident checklist: request footage save; desk has the authority']
            ] } },
            { callout: { kind: 'tip', title: 'Review near misses too', text: 'A stopped impersonation call or a seal discrepancy that turned out fine shows where the controls held and where they nearly didn\'t. Near misses are cheaper lessons than losses.' } }
          ],
          example: { title: 'The second review', text: `After a trailer theft, a review produced five actions. Three months later a follow-up found two done, two half done and one forgotten. The company now tracks review actions on the monthly security report until each is closed and checked.` },
          practical: { title: 'Pick the root cause', blocks: [
            { exercise: { type: 'choose', prompt: 'A loaded trailer was released by a shop to an impostor who knew the unit number. Which is the root cause to fix?', options: [
              { text: 'The shop employee was careless', correct: false, why: 'Blames a person; the next employee will face the same gap.' },
              { text: 'The company gave the shop no release rule (named driver with ID, or release code)', correct: true, why: 'A system gap the company can close for every vendor.' },
              { text: 'The impostor was very convincing', correct: false, why: 'True, but outside your control. Controls must work against convincing impostors.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'What is the main purpose of a post-incident review?', o: ['To find someone to blame', 'To find control gaps and fix them', 'To close the insurance claim', 'To update the driver\'s file'], a: 1, e: 'The review improves the system so the incident doesn\'t repeat.' },
            { t: 'mc', q: 'Which is the strongest action after an alert went unwatched?', o: ['Tell staff to watch the alert inbox more closely', 'Route high-value alerts to a named desk with an escalation time limit', 'Turn off the alerts that keep firing at night', 'Send everyone a reminder email about alerts'], a: 1, e: 'Strong actions change the system; reminders fade.' },
            { t: 'tf', q: 'Near misses are worth reviewing even when nothing was lost.', a: true, e: 'They show where controls nearly failed, at no cost.' }
          ],
          takeaways: ['Build the timeline from records.', 'Ask "why" until you reach something the company can change.', 'Prefer system changes over reminders.', 'Give each action an owner and date, then check it was done.'],
          tips: ['Hold the review within a week, while memories are fresh.', 'Share a short, anonymized lesson with the whole team.'],
          mistakes: ['Stopping at "human error."', 'Writing actions with no owner or due date.']
        }
      ]
    },
    /* ---------------- Expert M3 ---------------- */
    {
      id: 'm3', title: 'Running the Program', summary: 'Written procedures, drills, and measuring whether security works.',
      lessons: [
        {
          id: 'l1', title: 'Procedures, Contacts and Drills', minutes: 13,
          objectives: ['Write a security procedure people can follow at 3 a.m.', 'Keep an escalation contact tree current', 'Test procedures with drills and tabletop exercises'],
          body: [
            `A procedure that lives in a manager's head doesn't work on the night shift. Write procedures for the incidents you expect, keep them short, and test them.`,
            { h: 'What a good procedure contains' },
            { table: { head: ['Part', 'Example (missing trailer)'], rows: [
              ['Trigger', 'A trailer is not found in a yard check or at its expected location'],
              ['Owner', 'Overnight desk until handed to security'],
              ['Steps in order', 'Check GPS, dispatch history, last customer or vendor, other yards, last driver'],
              ['Time limits', 'Escalate to security if not found within 30 minutes (60 for empty trailers)'],
              ['Contacts', 'Security on-call, terminal manager, telematics admin'],
              ['Records', 'Checks made and times in the case; details pack for police']
            ] } },
            { h: 'Contact tree' },
            `List who to call for each incident type, in order, with after-hours numbers and backups. Check the numbers on a schedule; a contact tree with one wrong number fails exactly when it's needed.`,
            { h: 'Drills and tabletop exercises' },
            `A **tabletop exercise** walks a team through a realistic scenario around a table: "It's 02:10, T-301 has gone dark in the red zone. What do you do?" It finds gaps without risk. A **live drill** tests a real step, such as calling the security on-call number at night or saving camera footage.`,
            { ul: ['Run a tabletop on each major procedure at least once a year.', 'Include the night shift and new staff.', 'Record what went wrong and update the procedure.', 'Keep training records: who completed which training and drill.'] }
          ],
          example: { title: 'The on-call number', text: `In a tabletop exercise, the overnight coordinator called the security on-call number from the procedure. It belonged to a manager who had left six months earlier. Nobody had noticed because nothing had happened at night since. The contact tree is now checked monthly.` },
          practical: { title: 'Fix the procedure', blocks: [
            { msg: { kind: 'bad', title: 'Before', text: 'If a load is stolen, deal with it appropriately and inform the relevant people.' } },
            { msg: { kind: 'good', title: 'After', text: 'Trigger: possible theft of a loaded unit. Owner: desk until security accepts. 1) Driver safe? If in danger, 911. 2) Request footage save. 3) Gather VIN, plates, cargo, last GPS. 4) Call security on-call (list A, backup list B) within 15 min. 5) Log every step with times.' } }
          ] },
          check: [
            { t: 'mc', q: 'What makes a security procedure usable on the night shift?', o: ['General principles and good judgment on the night', 'A trigger, owner, ordered steps, time limits and contacts', 'A long legal policy covering every situation', 'A list of past incidents and how they ended'], a: 1, e: 'Specific steps, owners, limits and contacts let anyone act without guessing.' },
            { t: 'mc', q: 'What is a tabletop exercise?', o: ['A team walks through a realistic scenario to find gaps', 'An inspection of office furniture', 'A surprise test of drivers on the road', 'A quiz on the glossary'], a: 0, e: 'Tabletops test procedures and people without real risk.' },
            { t: 'tf', q: 'A contact tree only needs checking after an incident.', a: false, e: 'Check it on a schedule. Wrong numbers are found too late otherwise.' }
          ],
          takeaways: ['Procedures need a trigger, owner, steps, time limits, contacts and records.', 'Keep the contact tree current, with backups.', 'Run tabletops and drills; include the night shift.', 'Update procedures after every exercise and incident.'],
          tips: ['Put each procedure on one page.', 'Test one after-hours phone number every month.'],
          mistakes: ['Writing "handle appropriately" instead of steps.', 'Training only the day shift.']
        },
        {
          id: 'l2', title: 'Security Metrics and Reporting', minutes: 12,
          objectives: ['Choose metrics that show whether controls work', 'Tell leading from lagging indicators', 'Report security performance to management'],
          body: [
            `Management funds what it can see. Good security metrics show both what went wrong and whether the controls that prevent problems are actually being used.`,
            { table: { head: ['Type', 'Metric', 'What it tells you'], rows: [
              ['Lagging', 'Incidents by type and location (successful and attempted)', 'Where the problems are'],
              ['Lagging', 'Losses and recovery rate', 'Cost and how well response works'],
              ['Leading', 'Time from alert to escalation', 'Whether monitoring works'],
              ['Leading', 'Yard checks completed on schedule', 'Whether asset control is happening'],
              ['Leading', 'High-value loads that met every protocol step', 'Whether the protocol is followed'],
              ['Leading', 'Staff trained and drills run', 'Readiness'],
              ['Leading', 'Review actions closed on time', 'Whether lessons turn into change']
            ] } },
            `**Lagging** indicators count outcomes after the fact. **Leading** indicators measure the behaviors that prevent incidents. A month with no thefts but skipped yard checks and unwatched alerts is luck, not security.`,
            { h: 'Reporting to management' },
            { ul: ['One page, monthly: incidents and near misses, losses, the leading indicators, and open actions.', 'Show trends over several months, not single numbers.', 'Recommend decisions: what you need, what it costs, what risk it reduces.', 'Count attempted incidents too. A rise in stopped impersonation calls means attackers are targeting you.'] },
            { callout: { kind: 'warning', title: 'Watch for perverse incentives', text: 'If staff are judged on "fewer incidents," they may stop reporting. Reward reporting, especially of near misses, and judge the program on controls and response.' } }
          ],
          example: { title: 'The quiet quarter', text: `A terminal reported zero security incidents for a quarter. The leading indicators told a different story: yard checks done on 40% of days and two of five high-value loads stopping in the red zone. The next quarter it lost a trailer. Leading indicators now go on the report first.` },
          practical: { title: 'Leading or lagging?', blocks: [
            { exercise: { type: 'classify', prompt: 'Sort each metric.', categories: ['Leading', 'Lagging'], items: [
              { text: 'Value of cargo stolen this quarter', answer: 'Lagging', why: 'Counts an outcome after it happened.' },
              { text: 'Percentage of yard checks done on schedule', answer: 'Leading', why: 'Measures a preventive behavior.' },
              { text: 'Median minutes from alert to escalation', answer: 'Leading', why: 'Shows whether monitoring works before a loss.' },
              { text: 'Number of trailers recovered after theft', answer: 'Lagging', why: 'Measures results after incidents.' }
            ] } }
          ] },
          check: [
            { t: 'mc', q: 'Which is a leading indicator?', o: ['Total cargo losses this year', 'Yard checks completed on schedule', 'Number of insurance claims', 'Trailers stolen last quarter'], a: 1, e: 'Leading indicators measure the preventive work, before losses.' },
            { t: 'mc', q: 'Why count attempted incidents as well as successful ones?', o: ['They make the monthly report look more thorough', 'They show how often you are being targeted and whether controls hold', 'Insurers require attempt counts under federal law', 'They replace the need to report losses data'], a: 1, e: 'Attempts show targeting and how well controls are working.' },
            { t: 'tf', q: 'Judging staff on "fewer incidents reported" can lead to under-reporting.', a: true, e: 'Reward reporting, and judge the program on controls and response.' }
          ],
          takeaways: ['Use both lagging (outcomes) and leading (controls) indicators.', 'Count attempts and near misses.', 'Report monthly on one page, with trends and decisions needed.', 'Reward reporting; avoid incentives that hide problems.'],
          tips: ['Pull leading indicators from systems you already have: yard check logs, alert logs, training records.', 'Track open review actions until they are closed.'],
          mistakes: ['Reporting only losses.', 'Celebrating a quiet month without checking the controls.']
        }
      ]
    }
  ],
  final: { id: 'secexpert-final', kind: 'exam', title: 'Security Expert Final: The Program Review', minutes: 30 }
};
TRACKS.push(SECURITY, SECURITY_ADV, SECURITY_EXP);
