/* ---------------------------------------------------------------------------
   CONTENT — Line-art infographics for lessons that had no visual.
   Each one restates the lesson's own points as a diagram (steps, owners,
   order of priority or an example form). No photos, no screenshots; example
   forms are labeled "Example" by the renderer.
   --------------------------------------------------------------------------- */

/* ---------- Operations ---------- */
enrich('operations.m5.l2', { add: [
  { ig: 'process', icon: 'message', title: 'An exception message in four parts', items: [
    { icon: 'alert', t: 'What happened', d: 'Facts and time, no guesses' }, { icon: 'clock', t: 'Impact', d: 'New ETA, what it affects' },
    { icon: 'route', t: 'Plan', d: 'What you are doing about it' }, { icon: 'phone', t: 'Next update', d: 'A time, then keep it' }
  ], note: 'Send it before the customer has to ask, and only promise what you control.' }
] });
enrich('operations.m6.l1', { add: [
  { ig: 'process', icon: 'users', title: 'A complete hand-off', items: [
    { icon: 'info', t: 'What', d: 'The issue in one line' }, { icon: 'truck', t: 'Which', d: 'Load, unit, driver' },
    { icon: 'check', t: 'Done', d: 'What you already did' }, { icon: 'flag', t: 'Needed', d: 'The decision or action, and by when' }
  ], note: 'Use the escalation matrix to find the owner, and close the loop with billing on accessorials.' }
] });
enrich('operations.m6.l2', { add: [
  { ig: 'process', icon: 'bar', title: 'From report line to action', items: [
    { icon: 'list-check', t: 'Read the report', d: 'Know what each one shows' }, { icon: 'alert', t: 'Spot the risk', d: 'Late ETAs, uncovered or unbilled loads' },
    { icon: 'user', t: 'Name an owner', d: 'One person per action' }, { icon: 'clock', t: 'Set a time', d: 'When it will be done' }
  ] }
] });

/* ---------- Operations Advanced ---------- */
enrich('opsadvanced.m1.l2', { add: [
  { ig: 'process', icon: 'clock', title: 'Detention that gets paid', items: [
    { icon: 'file', t: 'Read the rate con', d: 'Free time, rate, how to claim' }, { icon: 'pin', t: 'Record arrival', d: 'Exact in and out times' },
    { icon: 'phone', t: 'Notify early', d: 'Before free time ends' }, { icon: 'clipboard', t: 'Get times signed', d: 'On the BOL or a form' },
    { icon: 'dollar', t: 'Bill with the invoice', d: 'Not weeks later' }
  ], note: 'Other accessorials (layover, TONU, lumper, driver assist, extra stops) follow the same pattern: terms first, proof, then bill.' }
] });
enrich('opsadvanced.m1.l3', { add: [
  { ig: 'versus', watchLabel: 'Watch for', icon: 'truck', title: 'Reefer vs flatbed: what dispatch checks', items: [
    { t: 'Reefer', sub: 'Temperature-controlled freight.', facts: [['Set by', 'The shipper: setpoint, mode, pre-cool'], ['Urgent', 'Any reefer alarm']], watch: 'Never change the setpoint on your own.' },
    { t: 'Flatbed / open deck', sub: 'Freight tied down in the open.', facts: [['Rules', 'Federal cargo securement rules'], ['Check', 'The driver has the straps, chains and tarps']], watch: 'Hazmat and oversize go to safety.' }
  ], key: 'Dispatch confirms and escalates; it doesn\'t decide equipment settings or special permits.' }
] });
enrich('opsadvanced.m2.l1', { add: [
  { ig: 'process', icon: 'alert', title: 'A refused or damaged load at the dock', items: [
    { icon: 'phone', t: 'Driver calls in', d: 'And stays at the dock' }, { icon: 'file', t: 'Note it on the BOL', d: 'Exactly what is wrong' },
    { icon: 'image', t: 'Photos', d: 'Damage, load, seal, paperwork' }, { icon: 'users', t: 'Disposition', d: 'Broker or shipper decides' },
    { icon: 'clipboard', t: 'Records the same day', d: 'Claims depend on them' }
  ] }
] });
enrich('opsadvanced.m2.l2', { add: [
  { ig: 'card', icon: 'message', title: 'A useful update to a broker', form: 'Load update · example', rows: [
    ['Load', 'Load 48213 · Columbus to Atlanta'], ['Status', 'Delayed: shipper loaded 3 h late'], ['Times', 'Departed 14:10; new ETA tomorrow 09:30'],
    ['Plan', 'Driver has hours; running straight through'], ['Next update', 'Tomorrow 06:00 or sooner if anything changes']
  ], note: 'Early, specific, with a plan, through the required channel. Follow up when things change.' }
] });
enrich('opsadvanced.m2.l3', { add: [
  { ig: 'process', icon: 'file', title: 'Checking a rate confirmation', items: [
    { icon: 'dollar', t: 'Rate', d: 'Matches what was agreed' }, { icon: 'plus', t: 'Accessorials', d: 'Detention, layover, TONU terms' },
    { icon: 'list-check', t: 'Requirements', d: 'Equipment, times, tracking' }, { icon: 'alert', t: 'Penalties', d: 'Late fees, fines' },
    { icon: 'clock', t: 'Payment', d: 'Terms and how to bill' }
  ], note: 'Compare offers on all-in rate per total mile, including the empty miles. Changes go on a revised rate con first.' }
] });
enrich('opsadvanced.m3.l1', { add: [
  { ig: 'hub', icon: 'bar', title: 'The dispatch metrics', center: { icon: 'trend', t: 'Trends by lane, customer, driver' }, items: [
    { icon: 'clock', t: 'On-time', d: 'Pickups and deliveries' }, { icon: 'route', t: 'Empty mile %', d: 'Deadhead share' },
    { icon: 'dollar', t: 'Revenue per mile', d: 'All miles counted' }, { icon: 'truck', t: 'Revenue per truck', d: 'Per week or month' },
    { icon: 'gauge', t: 'Utilization', d: 'Trucks working vs available' }
  ], note: 'Fix plans before blaming people, and share downtime data with maintenance.' }
] });
enrich('opsadvanced.m6.l1', { add: [
  { ig: 'card', icon: 'grid', title: 'What one board row shows', form: 'Board row · example', rows: [
    ['Unit / driver', 'T-127 · driver ID 2214'], ['Status / ETA', 'Loaded, ETA 16:30 at receiver'], ['Hours', '4 h 20 m driving left'],
    ['Next load', 'Pickup tomorrow 07:00, Dayton'], ['Home time', 'Promised Friday evening'], ['Open issue', 'Reefer alarm cleared, watching']
  ], note: 'Sort so exceptions rise to the top, protect planning time, and hand off promises with the truck.' }
] });
enrich('opsadvanced.m6.l2', { add: [
  { ig: 'process', icon: 'route', title: 'Choosing the next load', items: [
    { icon: 'calc', t: 'All miles', d: 'Revenue per total mile, empty included' }, { icon: 'pin', t: 'Where it ends', d: 'Freight, home or a dead zone?' },
    { icon: 'rotate', t: 'Backhaul?', d: 'Brings the truck back toward freight or home' }, { icon: 'user', t: 'The driver', d: 'Hours and home time come first' }
  ] }
] });
enrich('opsadvanced.m6.l3', { add: [
  { ig: 'scale', icon: 'mail', title: 'Triage the inbox', stops: [
    { t: 'Safety', d: 'Handle now', tone: 'critical' }, { t: 'Time-critical', d: 'Appointments, hours, alarms', tone: 'warning' },
    { t: 'Routine', d: 'Updates and changes', tone: 'info' }, { t: 'Admin', d: 'When the board is quiet', tone: 'success' }
  ], note: 'Use templates, keep one record others can follow, and write for drivers to read when stopped.' }
] });

/* ---------- Operations Expert ---------- */
enrich('opsexpert.m1.l1', { add: [
  { ig: 'versus', watchLabel: 'Watch for', icon: 'dollar', title: 'Fixed vs variable costs', items: [
    { t: 'Fixed costs', sub: 'Paid whether the truck moves or not.', facts: [['Examples', 'Truck payment, insurance, permits'], ['Per mile', 'Rise when miles fall']], watch: 'An idle truck still costs money.' },
    { t: 'Variable costs', sub: 'Paid when the truck runs.', facts: [['Examples', 'Fuel, tires, maintenance, tolls'], ['Per mile', 'Roughly steady']], watch: 'Fuel price changes move these.' }
  ], key: 'Cost per mile = total costs ÷ total miles. Benchmark with ATRI; price on your own numbers.' }
] });
enrich('opsexpert.m1.l2', { add: [
  { ig: 'formulas', icon: 'calc', title: 'Pricing a lane', items: [
    { t: 'Lane price', f: '(loaded + empty miles) × cost per mile + margin', d: 'Count the empty miles the lane creates.' },
    { t: 'Fuel surcharge', f: 'follows a diesel index, usually EIA weekly', d: 'Set the base and step in the contract.' }
  ], note: 'Contract rates for core lanes; spot for gaps and backhauls. Check prices against the market.' }
] });
enrich('opsexpert.m1.l3', { add: [
  { ig: 'versus', watchLabel: 'Watch for', icon: 'route', title: 'Headhaul vs backhaul', items: [
    { t: 'Headhaul', sub: 'The strong direction: more freight than trucks.', facts: [['Rates', 'Higher'], ['Plan', 'Core contract lanes']], watch: 'Trucks pile up at the far end.' },
    { t: 'Backhaul', sub: 'The weak direction home.', facts: [['Rates', 'Lower'], ['Plan', 'Partners, triangles, spot']], watch: 'Empty returns show where the network needs customers.' }
  ], key: 'Balance the network, and plan home time into it.' }
] });
enrich('opsexpert.m2.l1', { add: [
  { ig: 'process', icon: 'clock', title: 'Getting ready for a peak', items: [
    { icon: 'bar', t: 'Know the peaks', d: 'Seasonal and event' }, { icon: 'wrench', t: 'Move PMs out', d: 'With maintenance' },
    { icon: 'users', t: 'Plan time off', d: 'With drivers, early' }, { icon: 'briefcase', t: 'Line up partners', d: 'And customer priorities' },
    { icon: 'alert', t: 'Disruption plans', d: 'Weather and system outages' }
  ] }
] });
enrich('opsexpert.m2.l2', { add: [
  { ig: 'process', icon: 'home', title: 'What dispatch can do for retention', items: [
    { icon: 'home', t: 'Plan home time in', d: 'And keep the promise' }, { icon: 'message', t: 'Be honest', d: 'Bad news early' },
    { icon: 'wrench', t: 'Act on problems', d: 'Fix what drivers raise' }, { icon: 'bar', t: 'Track turnover', d: 'Patterns and exit reasons' }
  ], note: 'Many reasons drivers leave are operational, so dispatch can change them.' }
] });
enrich('opsexpert.m2.l3', { add: [
  { ig: 'scale', icon: 'shield', title: 'Fraud patterns to know', stops: [
    { t: 'Fake broker', d: 'A name and number that aren\'t real', tone: 'warning' }, { t: 'Double brokering', d: 'Load re-brokered without permission', tone: 'warning' },
    { t: 'Identity theft', d: 'A real company\'s name, someone else\'s phone', tone: 'critical' }, { t: 'Payment diversion', d: '"New bank details" on an invoice', tone: 'critical' }
  ], note: 'New partners and payment changes need checks and a second approver. Work with security on vetting.' }
] });
enrich('opsexpert.m3.l1', { add: [
  { ig: 'formulas', icon: 'bar', title: 'Operating ratio', items: [
    { t: 'Operating ratio', f: 'operating expenses ÷ operating revenue', d: 'Lower is better: 92% means 8 cents of each dollar is left.' }
  ], note: 'Keep a small KPI set with owners and targets, report trends and actions, and share downtime KPIs with maintenance.' }
] });
enrich('opsexpert.m3.l2', { add: [
  { ig: 'hub', icon: 'monitor', title: 'Which system owns which data', center: { icon: 'route', t: 'Operations' }, items: [
    { icon: 'file', t: 'TMS', d: 'Loads, rates, billing' }, { icon: 'pin', t: 'ELD and telematics', d: 'Hours and location' },
    { icon: 'wrench', t: 'Maintenance software', d: 'Trucks, PMs, repairs' }, { icon: 'user', t: 'Data owner', d: 'Fixes the process that creates errors' }
  ], note: 'Share availability between maintenance and planning, and use automatic stop times where possible.' }
] });
enrich('opsexpert.m5.l1', { add: [
  { ig: 'pipeline', icon: 'shield', title: 'Where CSA data comes from', items: [
    { t: 'Roadside inspections' }, { t: 'Crash reports' }, { t: 'Investigations' }, { t: 'Seven BASICs, which FMCSA uses to prioritize' }
  ] }
] });
enrich('opsexpert.m5.l3', { add: [
  { ig: 'scale', icon: 'shield', title: 'When safety and service clash', stops: [
    { t: 'Driver says too tired', d: 'Stop. Replan the load.', tone: 'critical' }, { t: 'Load will be late', d: 'Tell the customer early.', tone: 'warning' },
    { t: 'Dispatcher refused to push', d: 'Back them up.', tone: 'success' }
  ], note: 'Leaders set the example: a late load costs less than a crash, and pressure to break rules is coercion.' }
] });
enrich('opsexpert.m5.l4', { add: [
  { ig: 'process', icon: 'monitor', title: 'Evaluating new software', items: [
    { icon: 'list-check', t: 'Your problem first', d: 'What must it fix?' }, { icon: 'file', t: 'Your real scenarios', d: 'Including the awkward ones' },
    { icon: 'users', t: 'Users try it', d: 'Dispatchers, not just managers' }, { icon: 'check-circle', t: 'Decide on results', d: 'Not on the sales demo' }
  ] }
] });

/* ---------- Security ---------- */
enrich('secadvanced.m2.l2', { add: [
  { ig: 'process', icon: 'search', title: 'Is it really missing?', items: [
    { icon: 'pin', t: 'GPS', d: 'Last ping and trail' }, { icon: 'route', t: 'Dispatch history', d: 'Where it was sent' },
    { icon: 'briefcase', t: 'Last customer', d: 'Still at their dock?' }, { icon: 'home', t: 'Other yards', d: 'Moved by another team?' },
    { icon: 'user', t: 'Last driver', d: 'Where they left it' }
  ], note: 'Then gather VIN, plates, description, last location and cargo for security. Never go to recover a unit yourself.' }
] });
enrich('secadvanced.m3.l2', { add: [
  { ig: 'hub', icon: 'users', title: 'One incident, many parts', center: { icon: 'shield', t: 'Security owns the incident' }, items: [
    { icon: 'route', t: 'Dispatch', d: 'Driver and load plan' }, { icon: 'wrench', t: 'Maintenance', d: 'Unit, repair holds' },
    { icon: 'alert', t: 'Safety', d: 'People and compliance' }, { icon: 'briefcase', t: 'Management', d: 'Decisions and approvals' },
    { icon: 'monitor', t: 'IT', d: 'Systems and logins' }
  ], note: 'Know what you decide and what you escalate. Hand off with facts, what\'s done and what\'s not.' }
] });
enrich('secadvanced.m3.l3', { add: [
  { ig: 'versus', watchLabel: 'Watch for', icon: 'shield', title: 'Reporting vs investigating', items: [
    { t: 'Do', sub: 'Your part.', facts: [['Notice', 'Patterns: load questions, shared logins, after-hours access, missing stock, odd invoices'], ['Record', 'Facts, dates, times']], watch: 'Report through the proper channel.' },
    { t: 'Don\'t', sub: 'Not your part.', facts: [['Investigate', 'Security does that'], ['Confront or gossip', 'It warns the person and harms the innocent']], watch: 'Reporting is not accusing.' }
  ] }
] });
enrich('secexpert.m1.l1', { add: [
  { ig: 'matrix', icon: 'target', title: 'Rating a security risk', y: 'Impact', x: 'Likelihood', q: [
    { t: 'Plan for it', tone: 'warning', items: ['High-value load, low-theft lane', 'Write a response plan'] },
    { t: 'Strongest controls', tone: 'critical', items: ['High-value, hot lane, weekend drop', 'Team, no stops, or decline'] },
    { t: 'Normal controls', tone: 'success', items: ['Low value, low-theft lane', 'Standard procedures'] },
    { t: 'Reduce the chance', tone: 'warning', items: ['Low value, frequent attempts', 'Secure parking, seals, checks'] }
  ], note: 'Commodity, value, lane, timing, location, process and people all affect the rating. Write it down and review it when things change.' }
] });
enrich('secexpert.m1.l3', { add: [
  { ig: 'process', icon: 'search', title: 'Vetting a carrier or broker', items: [
    { icon: 'file', t: 'FMCSA records', d: 'Authority, history, contacts' }, { icon: 'phone', t: 'Call the number on record', d: 'Not the one in the email' },
    { icon: 'shield', t: 'Verify insurance', d: 'With the insurer, not a PDF' }, { icon: 'lock', t: 'Agree release rules', d: 'For vendors that hold your units' }
  ] }
] });
enrich('secexpert.m2.l1', { add: [
  { ig: 'process', icon: 'lock', title: 'Access through a job', items: [
    { icon: 'user', t: 'Joiner', d: 'Only what the job needs' }, { icon: 'rotate', t: 'Mover', d: 'Remove old access, add new' },
    { icon: 'x-circle', t: 'Leaver', d: 'Removed the same day' }, { icon: 'list-check', t: 'Regular review', d: 'Sensitive access checked' }
  ], note: 'Individual logins only, and separate ordering, approving and paying.' }
] });
enrich('secexpert.m2.l2', { add: [
  { ig: 'hub', icon: 'users', title: 'One owner, one voice', center: { icon: 'shield', t: 'Incident owner' }, items: [
    { icon: 'alert', t: 'Police', d: 'VIN, plates, live tracking' }, { icon: 'briefcase', t: 'Insurer', d: 'Within the deadline' },
    { icon: 'users', t: 'Customer', d: 'Facts, no speculation' }, { icon: 'activity', t: 'Reporting networks', d: 'CargoNet, NICB' }
  ] }
] });
enrich('secexpert.m3.l1', { add: [
  { ig: 'card', icon: 'file', title: 'A procedure someone can follow at 02:00', form: 'Procedure · example', rows: [
    ['Trigger', 'Door-open alert on a loaded trailer outside a customer site'], ['Owner', 'Overnight security desk'],
    ['Steps', '1 Check GPS  2 Call driver  3 If no answer, call police and security on-call'], ['Time limits', 'Driver call within 5 min; police within 15 min'],
    ['Contacts', 'On-call list with backups'], ['Records', 'Times, readings, who was told']
  ], note: 'Keep the contact tree current, run drills that include the night shift, and update after every exercise.' }
] });
enrich('secexpert.m3.l2', { add: [
  { ig: 'versus', watchLabel: 'Watch for', icon: 'bar', title: 'Lagging vs leading indicators', items: [
    { t: 'Lagging', sub: 'Outcomes: what already happened.', facts: [['Examples', 'Thefts, losses, recoveries']], watch: 'Count attempts and near misses too.' },
    { t: 'Leading', sub: 'Controls: what prevents it.', facts: [['Examples', 'Vetting done, seals checked, access reviews']], watch: 'Reward reporting; don\'t hide problems.' }
  ], key: 'Report monthly on one page with trends and the decisions needed.' }
] });

/* ---------- After-Hours ---------- */
enrich('afterhours.m1.l2', { add: [
  { ig: 'process', icon: 'phone', title: 'When nobody answers', items: [
    { icon: 'phone', t: 'Call', d: 'The first contact on the list' }, { icon: 'message', t: 'Voicemail', d: 'Who, where, what, decision' },
    { icon: 'mail', t: 'Written summary', d: 'So they can act on it' }, { icon: 'clock', t: 'Wait the set time', d: 'Per procedure' },
    { icon: 'arrow-r', t: 'Next person', d: 'Up the chain' }
  ], note: 'If a life is at risk, 911 comes first, before anyone on the list.' }
] });
enrich('afterhours.m2.l2', { add: [
  { ig: 'card', icon: 'pin', title: 'Everything from the first call', form: 'First call · example', rows: [
    ['Unit / driver', 'T-212 · driver ID 3307'], ['Location', 'I-71 northbound, mile marker 94'], ['Problem', 'Low air warning, parked on the shoulder'],
    ['Safety', 'Driver OK, flashers and triangles out'], ['Load', 'Loaded dry van, delivery 08:00'], ['Read back', 'Unit, mile marker and call-back number']
  ], note: 'Unit and driver IDs, not personal data. Read back every number.' }
] });
enrich('afterhours.m3.l1', { add: [
  { ig: 'scale', icon: 'clock', title: 'Can it wait until morning?', stops: [
    { t: 'Can wait', d: 'Goes in the morning handoff', tone: 'success' }, { t: 'Loaded reefer at risk', d: 'Escalate', tone: 'warning' },
    { t: 'Stop-now warning', d: 'Red stop-engine, low air, high temperature: stop and usually escalate', tone: 'critical' }
  ], note: 'Ask: what happens if nobody acts until working hours? Write the decision and the reason.' }
] });
enrich('afterhours.m4.l1', { add: [
  { ig: 'card', icon: 'thermo', title: 'The reefer facts to collect', form: 'Reefer call · example', rows: [
    ['Set point', '34°F'], ['Actual', '41°F'], ['Trend', 'Rising for 40 minutes'], ['Unit status', 'Running, alarm on the display'], ['Fuel', 'Quarter tank'], ['Load', 'Loaded, produce, sealed']
  ], note: 'Check fuel and the switch before calling a vendor. Loaded and not holding temperature: escalate. Don\'t open sealed loads on your own decision.' }
] });
enrich('afterhours.m4.l2', { add: [
  { ig: 'stats', icon: 'clock', title: 'The hours every plan must fit', items: [
    { v: '11 h', l: 'Driving, after 10 hours off duty' }, { v: '14 h', l: 'Window, from coming on duty' }, { v: '30 min', l: 'Break, after 8 hours of driving' }
  ], note: 'Get the hours from the driver and the ELD. Never pressure a driver to break rules or drive unsafe.' }
] });
enrich('afterhours.m5.l1', { add: [
  { ig: 'process', icon: 'clipboard', title: 'A case note that stands on its own', items: [
    { icon: 'file', t: 'Header', d: 'Unit, location, time' }, { icon: 'info', t: 'Facts', d: 'With times; label judgment' },
    { icon: 'activity', t: 'Actions', d: 'What was done' }, { icon: 'branch', t: 'Decisions', d: 'And the reason' },
    { icon: 'list-check', t: 'Open items', d: 'What is still waiting' }, { icon: 'clock', t: 'Next update', d: 'When and by whom' }
  ], note: 'No codes, passwords or personal data in notes.' }
] });
enrich('afterhours.m5.l2', { add: [
  { ig: 'scale', icon: 'list-check', title: 'Order of the morning handoff', stops: [
    { t: 'Urgent', d: 'Needs action at start of day', tone: 'critical' }, { t: 'Deadline', d: 'Appointments, expiring approvals', tone: 'warning' },
    { t: 'Needs EFS approval', d: 'Vendor and estimate stated', tone: 'info' }, { t: 'Routine', d: 'Repairs that waited', tone: 'success' }
  ], note: 'Every case that waited goes in, one block per case, each with a named role or team to pick it up.' }
] });
enrich('afhadvanced.m1.l1', { add: [
  { ig: 'scale', icon: 'alert', title: 'What gets worse fastest', stops: [
    { t: 'People', d: 'Injury, danger, welfare', tone: 'critical' }, { t: 'Vehicle', d: 'Unsafe truck', tone: 'warning' },
    { t: 'Cargo', d: 'Reefer, theft risk', tone: 'warning' }, { t: 'Service', d: 'Late deliveries', tone: 'info' }, { t: 'Can wait', d: 'Handoff', tone: 'success' }
  ], note: 'Keep a running board with check times, give honest callback times, and ask for help before the desk is overloaded.' }
] });
enrich('afhadvanced.m1.l2', { add: [
  { ig: 'versus', watchLabel: 'Watch for', icon: 'wrench', title: 'Briefing a vendor at night', items: [
    { t: 'What you give', sub: 'So the right truck comes.', facts: [['Equipment', 'Tractor or trailer, type'], ['Where', 'Exact location and meeting point'], ['Problem', 'Symptoms and size']], watch: 'Approved vendors and networks first.' },
    { t: 'What you get back', sub: 'So the morning team can check it.', facts: [['ETA', 'A time'], ['Estimate', 'Written, and what it includes']], watch: 'Confirm unknown vendors through your own lookup.' }
  ] }
] });
enrich('afhadvanced.m2.l2', { add: [
  { ig: 'card', icon: 'truck', title: 'A decision-ready tow request', form: 'Tow request · example', rows: [
    ['Why', 'Steer tire blowout, rim damaged; mobile service can\'t fix it'], ['Who', 'Approved tow vendor, ETA 50 min'], ['Estimate', '$1,450 written, includes hook-up and 22 miles'],
    ['Destination', 'Approved shop, opens 06:00'], ['Load plan', 'Dispatch arranging a relay at 07:00'], ['For the tow company', 'Weight, position, damage, load and destination']
  ], note: 'If police order the tow, record the company, yard and release contact and tell your leader at once. Verify unexpected payment demands.' }
] });
enrich('afhadvanced.m3.l1', { add: [
  { ig: 'process', icon: 'alert', title: 'Weather on the route', items: [
    { icon: 'activity', t: 'Official sources', d: '511, DOT maps, Weather Service' }, { icon: 'user', t: 'Driver decides', d: 'Slow down, stop if dangerous' },
    { icon: 'list-check', t: 'Chain rules', d: 'Vary by state: check' }, { icon: 'route', t: 'Tell dispatch', d: 'As soon as a delivery moves' }
  ] }
] });
enrich('afhadvanced.m3.l2', { add: [
  { ig: 'process', icon: 'home', title: 'A stranded driver', items: [
    { icon: 'shield', t: 'Check safety', d: 'Place, temperature, health' }, { icon: 'user', t: 'Needs and hours', d: 'Food, rest, hours left' },
    { icon: 'dollar', t: 'Options with prices', d: 'Your leader approves' }, { icon: 'phone', t: 'Check-in times', d: 'Agree them and keep them' }
  ], note: 'A driver without a safe place to rest is a priority.' }
] });
enrich('afhadvanced.m4.l1', { add: [
  { ig: 'process', icon: 'lock', title: 'The callback rule', items: [
    { icon: 'phone', t: 'Caller asks', d: 'Release, code or change' }, { icon: 'x', t: 'Hang up politely', d: 'No action on that call' },
    { icon: 'file', t: 'Number on file', d: 'Your own records' }, { icon: 'check', t: 'Call back and verify', d: 'Plus authority to approve' },
    { icon: 'shield', t: 'Report it', d: 'Every attempt goes to security' }
  ] }
] });
enrich('afhadvanced.m4.l2', { add: [
  { ig: 'process', icon: 'alert', title: 'Possible theft at night', items: [
    { icon: 'phone', t: '911', d: 'If anyone is in danger' }, { icon: 'shield', t: 'Security on-call', d: 'Then them' },
    { icon: 'user', t: 'Team leader', d: 'Then your leader' }, { icon: 'clipboard', t: 'Record', d: 'Times and readings' }
  ], note: 'Signs: movement without a tractor, off-route stops, dark trackers, a driver under duress. Never chase or confront.' }
] });
enrich('afhexpert.m1.l1', { add: [
  { ig: 'versus', watchLabel: 'Watch for', icon: 'dollar', title: 'Cost of acting vs cost of waiting', items: [
    { t: 'Act now', sub: 'Repair, tow, swap or relay.', facts: [['Costs', 'Estimate, after-hours rates'], ['Gains', 'Load delivered, penalties avoided']] },
    { t: 'Wait', sub: 'Until working hours.', facts: [['Costs', 'Late fees, load value at risk, driver hours'], ['Gains', 'Normal rates, more vendor choice']] }
  ], key: 'Safety first, then compare with real numbers, and record the decision and the reasoning.' }
] });
enrich('afhexpert.m1.l2', { add: [
  { ig: 'process', icon: 'lock', title: 'Controls around a payment code', items: [
    { icon: 'check', t: 'Approved', d: 'Amount and job are set' }, { icon: 'phone', t: 'Vendor confirmed', d: 'By you, from your records' },
    { icon: 'message', t: 'Read it out', d: 'Never in chats or emails' }, { icon: 'clipboard', t: 'Record', d: 'Issuer, time, payee, amount; not the code' },
    { icon: 'users', t: 'Reconcile', d: 'Next day, checked by someone else' }
  ] }
] });
enrich('afhexpert.m2.l1', { add: [
  { ig: 'process', icon: 'users', title: 'Before every weekend and holiday', items: [
    { icon: 'user', t: 'Named agent + backup', d: 'For every closed hour' }, { icon: 'list-check', t: 'Check the chain', d: 'Who is on call' },
    { icon: 'phone', t: 'Test numbers', d: 'And call forwarding' }, { icon: 'clock', t: 'Plan for fatigue', d: 'Build the handoff during the night' }
  ] }
] });
enrich('afhexpert.m2.l2', { add: [
  { ig: 'card', icon: 'file', title: 'One page per situation', form: 'Desk procedure · example', rows: [
    ['Situation', 'Truck stopped on the shoulder, red stop-engine lamp'], ['Safety first', 'Driver safe? Flashers and triangles out?'],
    ['You may', 'Call an approved mobile vendor for diagnosis'], ['Escalate to', 'Team leader for any repair or tow'], ['Example', 'Last month\'s I-70 case, step by step']
  ], note: 'Make authority and the chain explicit. Train by shadowing and check notes weekly.' }
] });
enrich('afhexpert.m3.l2', { add: [
  { ig: 'process', icon: 'bar', title: 'Measuring the desk', items: [
    { icon: 'target', t: 'Few measures', d: 'Things agents can influence' }, { icon: 'file', t: 'Define first', d: 'Before tracking' },
    { icon: 'trend', t: 'Watch trends', d: 'Not single nights' }, { icon: 'wrench', t: 'Act', d: 'Procedure, training or staffing' }
  ], note: 'Never punish an escalation made in doubt.' }
] });

/* ---------- Dispatch ---------- */
enrich('dispatch.m3.l1', { add: [
  { ig: 'process', icon: 'search', title: 'Before you book a load', items: [
    { icon: 'truck', t: 'Equipment and weight', d: 'Right trailer, legal weight' }, { icon: 'clock', t: 'Hours and timing', d: 'Driver can make it legally' },
    { icon: 'user', t: 'Driver', d: 'Endorsements, home time' }, { icon: 'dollar', t: 'Money', d: 'Rate vs market' },
    { icon: 'shield', t: 'Who you book with', d: 'Verify via official records' }, { icon: 'file', t: 'In writing', d: 'Matching rate con only' }
  ], note: 'A rate far above the market is a warning sign.' }
] });
enrich('dispatch.m3.l3', { add: [
  { ig: 'stats', icon: 'clock', title: 'Weekly limits', items: [
    { v: '60 h', l: 'In 7 days (carrier not operating every day)' }, { v: '70 h', l: 'In 8 days (carrier operating every day)' }, { v: '34 h', l: 'Restart: resets the weekly count' }
  ], note: 'On-duty time counts, not just driving. Plan the week backwards from home time, and confirm exact hours with the driver and the ELD.' }
] });
enrich('dspexpert.m1.l1', { add: [
  { ig: 'versus', watchLabel: 'Watch for', icon: 'grid', title: 'Two ways to organize boards', items: [
    { t: 'Driver manager', sub: 'One person owns a group of drivers end to end.', facts: [['Strength', 'Drivers have one contact'], ['Risk', 'Big boards overload one person']] },
    { t: 'Planner + driver manager', sub: 'Planning and driver contact split.', facts: [['Strength', 'Better load planning'], ['Risk', 'Hand-offs between two people']] }
  ], key: 'Customer desks are a third option. Size boards by workload, name backups, and ask dispatchers and drivers before changing.' }
] });
enrich('dspexpert.m1.l2', { add: [
  { ig: 'table', icon: 'users', title: 'Who owns which decision', head: ['Decision', 'Owner'], rows: [
    ['Is it safe to drive?', 'The driver, with safety'], ['Which load next?', 'Dispatch'], ['Repair or tow?', 'Maintenance'], ['Exception to a rule', 'Safety or management']
  ], note: 'Write the owners down. Escalate with facts and a recommendation, and never punish an escalation made in doubt.' }
] });
enrich('dspexpert.m2.l1', { add: [
  { ig: 'process', icon: 'users', title: 'Handling a driver dispute', items: [
    { icon: 'message', t: 'Listen', d: 'The full complaint' }, { icon: 'search', t: 'Check facts', d: 'Board, loads, records' },
    { icon: 'branch', t: 'Decide or escalate', d: 'Within your authority' }, { icon: 'info', t: 'Explain', d: 'Show the evidence' },
    { icon: 'clipboard', t: 'Record', d: 'What was decided and why' }
  ], note: 'Fair rules, records and checks across drivers. Coercion is prohibited: stop it and report it.' }
] });
enrich('dspexpert.m2.l2', { add: [
  { ig: 'scale', icon: 'alert', title: 'Priority on a disruption day', stops: [
    { t: 'Safety', d: 'Drivers and trucks first', tone: 'critical' }, { t: 'Time-critical and temperature', d: 'Reefers, hard appointments', tone: 'warning' },
    { t: 'Key customers', d: 'Agreed priorities', tone: 'info' }, { t: 'The rest', d: 'Rebooked in order', tone: 'success' }
  ], note: 'One person in charge, one disruption board, a set update rhythm, a tested fallback for outages, and a review afterwards.' }
] });
enrich('dspexpert.m3.l2', { add: [
  { ig: 'ladder', icon: 'grad', title: 'Onboarding a dispatcher in steps', levels: [
    { t: 'Shadow', d: 'Watch a full board' }, { t: 'Assist', d: 'Check calls and updates' }, { t: 'Small board', d: 'With a coach' }, { t: 'Full board', d: 'When ready, not by date' }
  ], note: 'Standardize templates, checklists, the board and decisions; date and own every standard.' }
] });

/* ---------- Safety & Compliance ---------- */
enrich('safety.m1.l2', { add: [
  { ig: 'table', icon: 'book', title: 'The parts you will hear most (49 CFR)', head: ['Part', 'Covers'], rows: [
    ['382', 'Drug and alcohol testing'], ['391', 'Driver qualification'], ['395', 'Hours of service'], ['396', 'Inspection, repair and maintenance']
  ], note: 'Read the current rule on eCFR.gov. Summaries simplify; ask safety when it matters.' }
] });
enrich('safety.m2.l3', { add: [
  { ig: 'pipeline', icon: 'flask', title: 'Drug and alcohol test types', items: [
    { t: 'Pre-employment' }, { t: 'Random' }, { t: 'Post-accident' }, { t: 'Reasonable suspicion' }, { t: 'Return-to-duty' }, { t: 'Follow-up' }
  ], note: '2026 random minimums: 50% drug, 10% alcohol. Full Clearinghouse query before hire, at least an annual query after. Results stay confidential.' }
] });
enrich('safety.m3.l1', { add: [
  { ig: 'stats', icon: 'clock', title: 'Hours of service at a glance (property carriers)', items: [
    { v: '11 h', l: 'Driving' }, { v: '14 h', l: 'Window' }, { v: '30 min', l: 'Break after 8 h driving' }, { v: '60/70 h', l: 'Weekly, 34 h restart' }
  ], note: 'Safety audits, dispatch plans, and the driver decides on fatigue. Unassigned driving gets assigned or explained.' }
] });
enrich('safety.m3.l2', { add: [
  { ig: 'process', icon: 'monitor', title: 'When the ELD fails', items: [
    { icon: 'alert', t: 'Driver notes it', d: 'And tells the carrier' }, { icon: 'file', t: 'Paper logs', d: 'Rebuild the current period' },
    { icon: 'wrench', t: 'Fix it', d: 'Within 8 days' }, { icon: 'clipboard', t: 'Keep records', d: 'RODS and supporting docs: 6 months' }
  ], note: 'The driver certifies; the carrier only proposes edits. ELD tampering puts the driver out of service.' }
] });
enrich('safety.m4.l2', { add: [
  { ig: 'ladder', icon: 'clipboard', title: 'Roadside inspection levels', levels: [
    { t: 'Level V', d: 'Vehicle only, no driver' }, { t: 'Level III', d: 'Driver and paperwork' }, { t: 'Level II', d: 'Walk-around' }, { t: 'Level I', d: 'Full inspection' }
  ], note: 'Out of service: no movement until fixed. Certify corrections within 15 days; return the report only if the state asks. Dispute real errors through DataQs.' }
] });
enrich('safety.m5.l2', { add: [
  { ig: 'process', icon: 'shield', title: 'Speaking up', items: [
    { icon: 'alert', t: 'See a problem', d: 'Anyone can say stop' }, { icon: 'message', t: 'Report it', d: 'Through the proper channel' },
    { icon: 'file', t: 'Records stay true', d: 'Dated corrections, never changes' }, { icon: 'shield', t: 'Protected', d: 'Reporting and refusing unsafe work (STAA)' }
  ] }
] });
enrich('safadvanced.m1.l2', { add: [
  { ig: 'versus', watchLabel: 'Watch for', icon: 'file', title: 'Accident register vs crash file', items: [
    { t: 'Accident register', sub: 'One line per recordable crash.', facts: [['Contents', 'Date, place, driver, injuries, deaths, hazmat release'], ['Keep', '3 years']] },
    { t: 'Crash file', sub: 'Everything about one crash.', facts: [['Contents', 'Photos, statements, data, video, records'], ['Keep', 'Preserve everything if a claim is possible']], watch: 'Test results stay confidential and separate.' }
  ] }
] });
enrich('safadvanced.m1.l3', { add: [
  { ig: 'versus', watchLabel: 'Watch for', icon: 'search', title: 'Two different questions', items: [
    { t: 'Internal preventability review', sub: 'Could our driver have prevented it?', facts: [['Used for', 'Coaching and training']] },
    { t: 'FMCSA CPDP', sub: 'Should FMCSA count it against us?', facts: [['Eligible', '21 crash types since December 2024'], ['How', 'File with evidence after checking eligibility']] }
  ] }
] });
enrich('safadvanced.m2.l1', { add: [
  { ig: 'process', icon: 'flask', title: 'Running random selection', items: [
    { icon: 'users', t: 'Pool', d: 'Average size sets the rate' }, { icon: 'target', t: 'Rates', d: '2026: 50% drugs, 10% alcohol' },
    { icon: 'clock', t: 'Spread out', d: 'Through the year, equal chance each time' }, { icon: 'arrow-r', t: 'Notified', d: 'Straight to the site' },
    { icon: 'clipboard', t: 'Records', d: 'Pool, selection, rates' }
  ] }
] });
enrich('safadvanced.m2.l2', { add: [
  { ig: 'process', icon: 'search', title: 'Reasonable suspicion', items: [
    { icon: 'user', t: 'Trained supervisor', d: '60 min drugs + 60 min alcohol' }, { icon: 'info', t: 'Specific observations', d: 'Present now, not rumors' },
    { icon: 'flask', t: 'Test', d: 'Driver doesn\'t drive' }, { icon: 'file', t: 'Document', d: 'The same day' }
  ], note: 'A refusal counts as a violation.' }
] });
enrich('safadvanced.m3.l1', { add: [
  { ig: 'hub', icon: 'shield', title: 'The seven BASICs', center: { icon: 'bar', t: '24 months of data' }, items: [
    { icon: 'alert', t: 'Unsafe Driving', d: '' }, { icon: 'clock', t: 'HOS Compliance', d: '' }, { icon: 'wrench', t: 'Vehicle Maintenance', d: '' },
    { icon: 'flask', t: 'Controlled Substances/Alcohol', d: '' }, { icon: 'flag', t: 'Hazmat Compliance', d: '' }, { icon: 'user', t: 'Driver Fitness', d: '' },
    { icon: 'truck', t: 'Crash Indicator', d: '' }
  ], note: 'Recent and severe events weigh more. The SMS redesign is approved but not live: check FMCSA for current status.' }
] });
enrich('safadvanced.m3.l3', { add: [
  { ig: 'ladder', icon: 'alert', title: 'FMCSA interventions', levels: [
    { t: 'Warning letter', d: 'First step' }, { t: 'Offsite investigation', d: 'Records sent in' }, { t: 'Onsite focused', d: 'One problem area' }, { t: 'Onsite comprehensive', d: 'Everything; can lead to a rating' }
  ], note: 'Acute: one instance; critical: a pattern. Unsatisfactory carriers are prohibited from operating from day 46 (hazmat and passenger) or day 61 (others).' }
] });
enrich('safadvanced.m4.l1', { add: [
  { ig: 'hub', icon: 'clipboard', title: 'Files an auditor asks for', center: { icon: 'file', t: 'Audit ready' }, items: [
    { icon: 'user', t: 'Driver qualification', d: '' }, { icon: 'flask', t: 'Drug and alcohol', d: '' }, { icon: 'clock', t: 'Hours of service', d: '' },
    { icon: 'wrench', t: 'Maintenance', d: '' }, { icon: 'list-check', t: 'Accident register', d: '' }, { icon: 'shield', t: 'Insurance', d: '' }
  ], note: 'New entrants: audit within 12 months, monitored for 18. Update the MCS-150 every 24 months.' }
] });
enrich('safadvanced.m4.l2', { add: [
  { ig: 'table', icon: 'file', title: 'How long to keep it', head: ['Record', 'Keep'], rows: [
    ['Driver qualification file', 'Employment + 3 years'], ['Records of duty status', '6 months'], ['DVIR', '3 months'], ['Annual inspection', '14 months'],
    ['Accident register', '3 years'], ['D&A violations / negatives', '5 years / 1 year']
  ], note: 'A legal hold overrides every period on this list.' }
] });
enrich('safadvanced.m5.l1', { add: [
  { ig: 'process', icon: 'truck', title: 'When the driver checks the load', items: [
    { icon: 'check', t: 'Before leaving', d: 'Securement in place' }, { icon: 'route', t: 'Within 50 miles', d: 'First check' },
    { icon: 'rotate', t: 'Every 3 h or 150 mi', d: 'Or at a change of duty' }
  ], note: 'Total working load limit at least half the cargo weight; tie-down count by length and weight; some commodities have their own rules.' }
] });
enrich('safadvanced.m5.l2', { add: [
  { ig: 'process', icon: 'flag', title: 'On every placarded load', items: [
    { icon: 'user', t: 'Endorsement', d: 'Hazmat (H) on the CDL' }, { icon: 'file', t: 'Papers', d: 'From the shipper, in reach' },
    { icon: 'phone', t: 'Emergency number', d: 'On the papers' }, { icon: 'alert', t: 'Placards', d: 'Right ones, on all sides' }
  ], note: 'The shipper classifies; the carrier checks. Hazmat employees train within 90 days of hire and every 3 years.' }
] });
enrich('safadvanced.m5.l3', { add: [
  { ig: 'versus', watchLabel: 'Watch for', icon: 'shield', title: 'Two kinds of complaint', items: [
    { t: 'Coercion', sub: 'Pressure to break safety rules.', facts: [['Filed with', 'FMCSA'], ['Deadline', 'Within 90 days']] },
    { t: 'Retaliation', sub: 'Punished for reporting or refusing.', facts: [['Filed with', 'OSHA, under STAA'], ['Deadline', 'Within 180 days']] }
  ], key: 'Inside the company: investigate, fix, protect the reporter, and watch for retaliation.' }
] });
enrich('safexpert.m1.l1', { add: [
  { ig: 'cycle', icon: 'rotate', title: 'The safety management cycle', items: [
    { t: 'Policies' }, { t: 'Roles' }, { t: 'Qualification' }, { t: 'Training' }, { t: 'Monitoring' }, { t: 'Meaningful action' }
  ], note: 'Ask which process failed, not only who failed. A fix is real when the finding stops recurring.' }
] });
enrich('safexpert.m2.l1', { add: [
  { ig: 'versus', watchLabel: 'Watch for', icon: 'bar', title: 'Lagging vs leading', items: [
    { t: 'Lagging', sub: 'Harm, counted after it happens.', facts: [['Examples', 'Crashes, injuries, OOS orders']] },
    { t: 'Leading', sub: 'Behaviors and checks before harm.', facts: [['Examples', 'Coaching done, inspections passed, log audits']] }
  ], key: 'Divide by miles or inspections before comparing, keep the set small, and give each measure an owner.' }
] });
enrich('safexpert.m3.l1', { add: [
  { ig: 'process', icon: 'users', title: 'A crash review board', items: [
    { icon: 'users', t: 'Neutral members', d: 'Not the driver\'s manager alone' }, { icon: 'info', t: 'Facts first', d: 'Data, video, statements' },
    { icon: 'target', t: 'Same standard', d: 'For every driver' }, { icon: 'list-check', t: 'Actions', d: 'Recorded and followed up' }
  ], note: 'The internal review and the FMCSA CPDP are separate decisions.' }
] });
enrich('safexpert.m5.l1', { add: [
  { ig: 'process', icon: 'grad', title: 'Building training from your data', items: [
    { icon: 'bar', t: 'Your losses', d: 'What actually goes wrong' }, { icon: 'book', t: 'Training', d: 'Required first, then chosen' },
    { icon: 'activity', t: 'Check results', d: 'In the data afterwards' }, { icon: 'clipboard', t: 'Keep records', d: 'Who, what, when' }
  ], note: 'ELDT, hazmat and supervisor training are required; most other training is the carrier\'s choice.' }
] });
enrich('safexpert.m5.l3', { add: [
  { ig: 'card', icon: 'briefcase', title: 'Reporting losses up', form: 'Monthly loss summary · example', rows: [
    ['Trend', 'Backing claims up 3 quarters in a row'], ['Top risk', 'Tight customer docks, night deliveries'], ['Actions', 'Backing course for 40 drivers; dock survey'],
    ['Open claims', '6, two over $50,000'], ['Ask', 'Approve camera kits for the night fleet']
  ], note: 'Read loss runs for patterns, size and open claims, and don\'t promise insurance outcomes.' }
] });

/* ---------- Maintenance & Safety After-Hours ---------- */
enrich('msah.m1.l2', { add: [
  { ig: 'card', icon: 'pin', title: 'Words that pinpoint a truck', form: 'Call words · example', rows: [
    ['Unit number', 'T-212 (always get it)'], ['Highway', 'I-80'], ['Direction', 'Westbound'], ['Mile marker or exit', 'Mile marker 163'],
    ['Lamp', 'Red usually means stop safely; amber means get it checked']
  ], note: 'Ask when you don\'t understand a word. Guessing on a night call costs more than asking.' }
] });
enrich('msah.m3.l1', { add: [
  { ig: 'process', icon: 'clock', title: 'Starting the shift', items: [
    { icon: 'file', t: 'Read the handover', d: 'Open cases, promised call-backs' }, { icon: 'message', t: 'Ask now', d: 'Before the other person leaves' },
    { icon: 'users', t: 'Check contacts', d: 'Who is on call tonight' }, { icon: 'activity', t: 'Check weather', d: 'Along your routes' },
    { icon: 'lock', t: 'Test logins', d: 'Before the first call' }
  ] }
] });
enrich('msah.m3.l2', { add: [
  { ig: 'process', icon: 'clock', title: 'Using a quiet hour', items: [
    { icon: 'phone', t: 'Follow-ups', d: 'Promised call-backs' }, { icon: 'message', t: 'Updates', d: 'Before people have to ask' },
    { icon: 'clipboard', t: 'Notes', d: 'Finish and tidy them' }, { icon: 'moon', t: 'Protect rest', d: 'Don\'t wake resting drivers without need' }
  ] }
] });
enrich('msah.m4.l1', { add: [
  { ig: 'hub', icon: 'monitor', title: 'Kinds of systems on your desk', center: { icon: 'user', t: 'Your own login' }, items: [
    { icon: 'pin', t: 'Telematics', d: 'Where the truck is' }, { icon: 'wrench', t: 'Maintenance', d: 'Repairs and history' },
    { icon: 'route', t: 'TMS', d: 'Loads and appointments' }, { icon: 'dollar', t: 'Payments', d: 'Approved codes' },
    { icon: 'phone', t: 'Phones and tickets', d: 'Calls and cases' }
  ], note: 'Your company teaches its own screens. Ask for the access you need; never borrow a login.' }
] });
enrich('msah.m4.l2', { add: [
  { ig: 'versus', watchLabel: 'Watch for', icon: 'lock', title: 'What goes in a note', items: [
    { t: 'Write', sub: 'So others can act.', facts: [['IDs', 'Unit and driver IDs'], ['Payments', 'That a code was issued, amount, payee']] },
    { t: 'Never write', sub: 'It can be misused.', facts: [['Personal data', 'Home address, health details'], ['Secrets', 'Payment codes, passwords']], watch: 'Verify callers before acting.' }
  ] }
] });
enrich('msah.m5.l1', { add: [
  { ig: 'ladder', icon: 'grad', title: 'A 30-day learning plan', levels: [
    { t: 'Week 1', d: 'Shadow' }, { t: 'Week 2', d: 'Take simple calls' }, { t: 'Week 3', d: 'Take most calls' }, { t: 'Week 4', d: 'Coach on call' }
  ], note: 'Use the linked lessons each week. Your team leader signs you off when you are ready, not just when the month ends.' }
] });
enrich('msahadvanced.m1.l1', { add: [
  { ig: 'hub', icon: 'alert', title: 'Safety families that can stop a truck', center: { icon: 'truck', t: 'Safe and legal to drive?' }, items: [
    { icon: 'gauge', t: 'Brakes', d: '' }, { icon: 'target', t: 'Tires', d: '' }, { icon: 'route', t: 'Steering', d: '' },
    { icon: 'bulb', t: 'Lights', d: '' }, { icon: 'layers', t: 'Coupling', d: '' }, { icon: 'alert', t: 'Leaks', d: '' }
  ], note: 'When unsure: parked safely, then escalate.' }
] });
enrich('msahadvanced.m2.l1', { add: [
  { ig: 'hub', icon: 'user', title: 'Who handles what with the driver', center: { icon: 'user', t: 'The driver' }, items: [
    { icon: 'phone', t: '911', d: 'Medical signs' }, { icon: 'shield', t: 'Safety', d: 'Hours and log questions' },
    { icon: 'route', t: 'Dispatch', d: 'Delivery plans' }, { icon: 'wrench', t: 'You', d: 'The repair plan' }
  ], note: 'A fixed truck doesn\'t make a fit driver.' }
] });
enrich('msahadvanced.m3.l1', { add: [
  { ig: 'card', icon: 'alert', title: 'The questions that matter after a "scratch"', form: 'Damage call · example', rows: [
    ['Anyone hurt?', 'No'], ['Hospital?', 'No'], ['Any vehicle towed?', 'No'], ['Police?', 'Yes, report number taken'],
    ['Citation?', 'None'], ['Exact time', '21:42'], ['Photos', 'Requested from the driver']
  ], note: 'Testing time limits start at the crash. You gather the facts; safety decides.' }
] });
enrich('msahadvanced.m3.l2', { add: [
  { ig: 'hub', icon: 'file', title: 'One incident, three readers', center: { icon: 'clipboard', t: 'One note, in sections' }, items: [
    { icon: 'shield', t: 'Safety', d: 'People, police, testing' }, { icon: 'wrench', t: 'Maintenance', d: 'Damage, repair, unit' }, { icon: 'route', t: 'Dispatch', d: 'Load, ETA, driver plan' }
  ], note: 'Facts, not opinions, and record who was told and when.' }
] });
enrich('msahadvanced.m4.l1', { add: [
  { ig: 'scale', icon: 'clipboard', title: 'Three inspection outcomes', stops: [
    { t: 'Clean', d: 'Get a photo of the report; carry on', tone: 'success' }, { t: 'Violations', d: 'Photos of every page to safety', tone: 'warning' },
    { t: 'Out of service', d: 'Safety now; the truck doesn\'t move', tone: 'critical' }
  ], note: 'Disputes go to safety, not the roadside.' }
] });
enrich('msahadvanced.m5.l1', { add: [
  { ig: 'scale', icon: 'list-check', title: 'Ranking a mixed queue', stops: [
    { t: 'Danger', d: 'People at risk', tone: 'critical' }, { t: 'Legal clocks', d: 'Testing windows, OOS', tone: 'critical' },
    { t: 'Unsafe trucks', d: 'Can\'t be driven', tone: 'warning' }, { t: 'Loads', d: 'Deliveries at risk', tone: 'info' }, { t: 'Cost', d: 'Can wait', tone: 'success' }
  ], note: 'When you escalate, give your ranking first.' }
] });
enrich('msahadvanced.m5.l2', { add: [
  { ig: 'process', icon: 'search', title: 'Reviewing your own cases each week', items: [
    { icon: 'alert', t: 'Danger', d: 'Spotted and handled?' }, { icon: 'info', t: 'Facts', d: 'Complete and timed?' },
    { icon: 'users', t: 'Owners', d: 'Right people told?' }, { icon: 'clock', t: 'Clocks', d: 'Deadlines met?' }, { icon: 'rotate', t: 'Loop', d: 'Closed with everyone?' }
  ], note: 'Don\'t invent rules on live calls; suggest fixes afterwards. Never edit old records to hide mistakes.' }
] });
