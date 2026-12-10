/* ---------------------------------------------------------------------------
   CONTENT — MAINTENANCE & SAFETY AFTER-HOURS: Beginner, "Your First Weeks".
   The starting department. Written for people with no trucking experience:
   what the job is, the words you will hear, how maintenance, safety and
   after-hours fit together, a shift hour by hour, the tools and permissions,
   and a 30-day learning plan. It does not repeat the standalone academies;
   each lesson points to the lesson that goes deeper.
   Rules mentioned only by name (details live in the standalone academies):
   49 CFR 396.11 (DVIR), 396.7 (unsafe operation forbidden), 395 (hours of
   service), 390.5 (accident), 382 (drug and alcohol testing).
   All units, people and companies are fictional. Systems are described
   generically: each company uses its own software and gives each role its
   own access.
   --------------------------------------------------------------------------- */
const MSAH = {
  id: 'msah', dept: 'msah', tier: 'Beginner',
  level: 'Night Coordinator Beginner', title: 'Your First Weeks', short: 'MSAH Beginner',
  icon: 'moon', color: 'var(--track-msah)', certTitle: 'Night Coordinator Ready',
  summary: 'Start here if trucking is new to you. What a maintenance and safety after-hours coordinator does, the words you will hear on every call, how maintenance, safety and the night desk fit together, a shift hour by hour, your tools and permissions, and a plan for your first 30 days.',
  outcomes: [
    'Explain the job in plain words: who you help, what you decide, what you pass on',
    'Understand the trucking words used on every call',
    'Ask the three questions behind every call: danger, truck, timing',
    'Know who you work with and what each person decides',
    'Follow the shape of a shift from handover to handover',
    'Use your systems within your permissions, and plan your first 30 days'
  ],
  modules: [
    /* ---------------- M1 ---------------- */
    {
      id: 'm1', title: 'Welcome to the Job', summary: 'What the job is, and the words you will hear on every call.',
      lessons: [
        {
          id: 'l1', title: 'What a Night Coordinator Does', minutes: 20,
          objectives: ['Describe the job in two sentences', 'Name the three areas the job covers', 'Tell what you decide from what you pass on', 'Know the five federal rules behind night calls, in plain words', 'Handle a first breakdown call from hello to case note'],
          body: [
            `A trucking company runs day and night, but most of its office staff work days. A **maintenance and safety after-hours coordinator** (in this course, the **night coordinator**) looks after the company's trucks and drivers while the office is closed.`,
            `Your job in two sentences: **when a driver or a truck has a problem at night, you make sure everyone is safe, gather the facts, get help moving, and pass anything you can't decide to the right person.** In the morning, the day team picks up exactly where you left off.`,
            { h: 'Why the night desk matters' },
            `At 02:00 you may be the only person at the company who is awake and reachable. A driver stopped on a dark shoulder can't walk into an office for help, and a repair shop can't start work until someone confirms who pays. If the night desk is slow or vague, three things go wrong:`,
            { ul: [
              '**People stay in danger longer.** A truck on a highway shoulder is a crash risk for the driver and for every car that passes.',
              '**Trucks stand still.** A truck waiting for a decision earns nothing, and the load on it may miss its delivery, or spoil if it needs cooling.',
              '**Deadlines in the rules pass.** Some steps after a crash must happen within hours, not "first thing tomorrow" (more on that below).'
            ] },
            `None of this needs you to be a mechanic or a lawyer. It needs you to be calm, ask the right questions in the right order, write things down, and know who decides what.`,
            { h: 'Three areas, one desk' },
            { table: { head: ['Area', 'What it means at night', 'Example call'], rows: [
              ['**Maintenance**', 'Keeping trucks and trailers working: breakdowns, warning lights, tires, repairs on the road', '"My truck lost power on the highway."'],
              ['**Safety**', 'Keeping people safe and the company within the law: crashes, injuries, unsafe trucks, inspections, driver hours', '"I just backed into a pole."'],
              ['**After-hours**', 'Covering the desk when the office is closed: calls, decisions about what can wait, escalation, the morning handoff', '"Who do I call? Nobody is answering."']
            ] } },
            `Most calls touch all three. A flat tire (maintenance) on a dark highway shoulder (safety) at 02:00 (after-hours) is one call, not three.`,
            { h: 'The shape of every call' },
            `Every call, from a warning light to a crash, follows the same order. Learn the order before you learn the details: it keeps you calm when the caller isn't.`,
            { flow: ['Is anyone in danger?', 'Where exactly?', 'What happened to the truck?', 'Who decides?', 'What happens next?', 'Write it down'], hl: [0] },
            { ol: [
              '**Danger first.** Is anyone hurt? Is the truck in traffic, on fire, smoking or leaking? If yes: 911 first, everything else after.',
              '**Place.** Road, direction and mile marker, or an address, or a GPS pin. "Near the truck stop" is not a place.',
              '**The truck and the load.** Unit numbers, what the driver sees, hears and smells, loaded or empty, and when the delivery is due.',
              '**Who decides.** Is this inside your procedure and your limits, or does it go to a manager or the safety team?',
              '**Next steps.** Tell the driver what happens next and when you will call back.',
              '**Record.** Write the case note while the call is fresh, so the next person can act without calling anyone.'
            ] },
            { h: 'Five rules behind night calls' },
            `Trucking in the U.S. is regulated by the Federal Motor Carrier Safety Administration (FMCSA). You don't apply these rules alone (your safety team does), but you will hear about them from your first night, and each one changes what you say on a call. Open each rule to see what it means on the phone.`,
            { accordion: [
              { title: '49 CFR 396.7: Unsafe operation', text: '**In plain words:** A truck in a condition likely to cause a crash or a breakdown must not be driven. **On your calls:** Never tell a driver to "just keep going" on an unknown problem. If in doubt, it stops and the decision goes up.' },
              { title: '49 CFR 392.22: Stopped on the road', text: '**In plain words:** A truck stopped on the road or shoulder turns its hazard flashers on at once and puts out warning devices (triangles) within 10 minutes. **On your calls:** On a breakdown call, ask about flashers and triangles straight after "are you hurt?"' },
              { title: '49 CFR 395.3: Driving hours', text: '**In plain words:** A truck driver may drive up to 11 hours, within a 14-hour window, after 10 hours off duty, with a 30-minute break after 8 hours of driving. **On your calls:** Always note how many driving hours the driver has left. A long repair can use them up, and you can\'t ask anyone to drive past them.' },
              { title: '49 CFR 390.5: What counts as an accident', text: '**In plain words:** A crash is an "accident" when someone dies, someone is injured and treated away from the scene, or a vehicle is towed away because it can\'t be driven. **On your calls:** These crashes are reported to the safety team at once, whatever the hour, per your procedure.' },
              { title: '49 CFR 382.303: Testing after a crash', text: '**In plain words:** After some accidents the driver must be tested for alcohol and drugs. Alcohol testing stops after 8 hours and drug testing after 32 hours. **On your calls:** The safety team decides whether a test is needed, so a crash call that waits until morning can make a required test impossible.' }
            ] },
            { note: 'Rules summarized from Title 49 of the Code of Federal Regulations. Your safety department decides how they apply. Go deeper: [DVIRs and the Annual Inspection](#/lesson/safety/m4/l1), [Safety First on Every Call](#/lesson/afterhours/m2/l1), [Hours of Service: The Compliance View](#/lesson/safety/m3/l1) and [When a Crash Happens](#/lesson/safety/m5/l1).' },
            { h: 'What you decide, and what you pass on' },
            { compare: {
              yes: { title: 'You do', items: ['Answer, calm the caller, check everyone is safe', 'Ask the questions and write everything down', 'Find help (repair shops, road service) and get prices and times', 'Decide what can wait until morning, using your company\'s rules', 'Approve costs up to the limit your procedure gives you, if it gives you one', 'Call the right manager when a decision is above you', 'Hand over a clear written record'] },
              no: { title: 'You pass on', items: ['Approving money above your limit, or any money if you have no limit', 'Deciding whether a driver may legally drive (that\'s safety)', 'Telling anyone to drive a truck that may be unsafe', 'Deciding whether a drug or alcohol test is needed after a crash', 'Promising a customer a delivery time (that\'s dispatch)', 'Anything your written procedure doesn\'t cover'] }
            } },
            { callout: { kind: 'tip', title: 'Passing on is not failing', text: 'New coordinators often feel they should solve everything themselves. The job is the opposite: solve what is yours quickly, and hand the rest up quickly, with the facts ready. A manager woken at 03:00 with a clear two-line summary will thank you; one woken with "I don\'t know, the driver said something about a tire" won\'t.' } },
            { h: 'One night, six calls' },
            `Here is a realistic shift, shortened. Open each call to see what the coordinator did and why.`,
            { timeline: [
              { title: '22:05 · Warning light on T-1402', text: 'Amber engine light, truck driving normally, no change in power or temperature. The coordinator records the unit, the light, any message on the dash and the location, and checks the procedure: it can wait for the shop in the morning. The driver is told to call back if anything changes.', owner: 'You handle · Maintenance' },
              { title: '23:40 · Trailer tire blowout on I-80', text: 'Driver unhurt, on the shoulder. Flashers and triangles first, then the exact mile marker, then the tire details. Road service quotes $640, over the coordinator\'s $500 limit, so the on-call manager approves it. You will take this call yourself in the simulation below.', owner: 'You handle, manager approves · All three' },
              { title: '01:20 · Yard bump at a customer', text: 'A driver backed into a post at a customer\'s dock. Nobody hurt, the truck drives normally, a dented bumper. Not an "accident" under 390.5 (no injury, no tow), but company procedure still wants it reported. The coordinator takes photos from the driver, writes the note and flags it for safety in the morning.', owner: 'You record, safety reviews · Safety' },
              { title: '02:45 · Repair done, hours nearly gone', text: 'A driver\'s repair finished, but the delivery is 70 minutes away and only 50 minutes of driving time are left. The driver wants to "just push it". The coordinator doesn\'t decide the hours question: the case goes to the on-call dispatcher and the driver is told not to drive past the limit.', owner: 'You pass on · Safety and dispatch' },
              { title: '04:10 · Smoke from a trailer wheel', text: 'Smoke and a burning smell from a trailer wheel on the shoulder. Danger first: the driver moves away from the truck, and the coordinator tells the driver to call 911 if there are flames or the smoke grows. Then road service, and a note that the trailer must not move until it is inspected (396.7).', owner: 'You handle, emergency first · Safety and maintenance' },
              { title: '05:40 · The morning handover', text: 'The coordinator writes the handover: open cases first (the tire on I-80 is fixed and the truck is rolling; the trailer with the hot wheel is waiting for a tech), then decisions waiting for the day team, then closed cases. The day team starts work without calling anyone.', owner: 'You handle · After-hours' }
            ] },
            { h: 'The same call, done two ways' },
            `Both coordinators below got the same call. Only one of them left the driver safe and the day team able to act.`,
            { tabs: [
              { label: 'Weak call', body: [
                { dialog: [['Driver', 'My trailer tire just blew.'], ['You', 'OK, where are you?'], ['Driver', 'Past the big truck stop on 80.'], ['You', 'I\'ll get someone out. Can you limp it to the next exit?'], ['Driver', 'I guess…'], ['note', 'The coordinator approves the first quote, $640, without calling anyone.']] },
                { msg: { kind: 'bad', title: 'Case note', text: 'Tire blew on 80. Sent road service.' } },
                { ul: ['Never asked if the driver was hurt, or about flashers and triangles.', 'Told the driver to drive on a blown tire (396.7).', 'No mile marker, so road service had to search.', 'Approved money above the limit.', 'The note has no unit, no time, no price and no next step.'] }
              ] },
              { label: 'Strong call', body: [
                { dialog: [['Driver', 'My trailer tire just blew.'], ['You', 'Are you hurt, and where are you stopped?'], ['Driver', 'I\'m fine. Right shoulder, I-80 west.'], ['You', 'Flashers on and triangles out, please, and stay off the traffic side. What\'s the nearest mile marker?'], ['Driver', '212. Triangles are out.'], ['You', 'Which tire, any smoke or leaks, and are you loaded?'], ['note', 'The coordinator gets a quote, calls the on-call manager because it is over the limit, then tells the driver the arrival time and a check-in time.']] },
                { msg: { kind: 'good', title: 'Case note', text: '23:40 T-1918 / TR-5520. Trailer tire blowout. Driver unhurt, right shoulder I-80 WB MM 212, flashers on, triangles out. Right rear outer trailer tire shredded, wheel OK, no smoke or leaks. Loaded, paper, due 07:00. Road service $640, ETA 01:05; over $500 limit, approved by on-call manager 23:58. Driver has about 3 h driving left. Check-in 01:15. Dispatch told the delivery may be late.' } }
              ] }
            ] },
            { h: 'Take the call yourself' },
            `Now it's your turn. This is the 23:40 call from the night above. Choose what you say at each step; if a choice would go wrong, you'll see what it would cause and can choose again.`,
            { widget: 'sim:firstcall' },
            { callout: { kind: 'warning', title: 'Every company is different', text: 'Who decides what, spending limits, and what you can see in each system are set by your company and your role. When this course and your company\'s procedure differ, follow your procedure and ask your team leader.' } },
            `**This department is your starting point.** It shows how the job fits together. Each lesson ends with links to the standalone academies (Maintenance, Safety, After-Hours) where each topic goes deeper. To keep practising, try the night-desk calls in the [Scenario Simulator](#/scenarios/msah-tire-call), and use the [call intake and case note](#/tools/intake) desk tool on real shifts.`
          ],
          example: { title: 'Your first hour, seen from above', text: 'At 22:00 you read the evening handover: two trucks are in repair shops, one driver is waiting for a tire. At 22:40 a driver calls: a warning light came on. You check the driver is parked safely, write down the truck number, the light and where the truck is, and look up what your procedure says. It can wait for morning, so you record it and tell the driver what happens next. Nothing dramatic, and that is the point: calm, complete, recorded.' },
          practical: { title: 'Practise the basics', blocks: [
            { h: '1. You do it, or you pass it on?' },
            { exercise: { type: 'classify', prompt: 'For each task, choose who normally does it: you, the night coordinator, or someone you pass it to (a manager, dispatch or the safety team). In this practice company your spending limit is $500.', categories: ['I do it', 'I pass it on'], items: [
              { text: 'Ask a driver where exactly the truck is parked', answer: 'I do it', why: 'Gathering facts is the core of your job.' },
              { text: 'Approve a $1,800 tow when your procedure gives you no spending limit', answer: 'I pass it on', why: 'Money decisions go to whoever your procedure names.' },
              { text: 'Call three repair shops to ask who can come tonight and at what price', answer: 'I do it', why: 'Finding options and prices is your work; approving them may not be.' },
              { text: 'Decide whether a driver who failed a drug test may drive tomorrow', answer: 'I pass it on', why: 'Whether a driver may drive is a safety decision.' },
              { text: 'Approve a $320 road-service call under your $500 limit', answer: 'I do it', why: 'It is inside the limit your procedure gives you. Record the approval in the case note.' },
              { text: 'After a crash where a car was towed away, decide whether the driver needs a drug and alcohol test', answer: 'I pass it on', why: 'The safety team decides on testing. Your job is to tell them at once, because the time limits (8 hours for alcohol, 32 for drugs) are already running.' },
              { text: 'Remind a driver stopped on a shoulder to put out warning triangles', answer: 'I do it', why: 'Checking the driver is protected is part of "danger first". The rule gives 10 minutes.' },
              { text: 'Tell a customer the load will arrive by 09:00 for sure', answer: 'I pass it on', why: 'Delivery promises belong to dispatch or customer service. You tell them what you know.' },
              { text: 'Decide that a truck whose brakes feel soft may be driven slowly to the shop', answer: 'I pass it on', why: 'A truck likely to be unsafe must not be driven (396.7). Whether it may move is never a quick yes from the night desk: it stops, and the decision goes up.' },
              { text: 'Write the morning handover', answer: 'I do it', why: 'The handover is your last and most-read piece of work each shift.' }
            ] } },
            { h: '2. Five calls at once' },
            { exercise: { type: 'order', prompt: 'Five calls come in within ten minutes. Put them in the order you deal with them, most urgent first: people in danger, then deadlines that are already running, then the rest.', items: ['Smoke coming from a trailer wheel on the shoulder', 'A truck stopped on a shoulder after a tire blowout, driver unhurt', 'A crash where a car was towed away, nobody hurt: safety must be told', 'A repair is finished and the driver wants to know the next step', 'An amber warning light, truck driving normally'] } },
            { h: '3. Hear the facts in a messy call' },
            { exercise: { type: 'extract', sourceLabel: 'What the driver said', source: 'Yeah hi, it\'s, uh, Marco, truck T-1918, sorry it\'s loud here. So I\'m on 80, going west, I just passed mile marker 212. The trailer, that\'s TR-5520, the right side back tire just went, it\'s all shredded. I\'m fine, I\'m on the shoulder, I put the triangles out. I\'ve got paper on, due at 07:00, and I think I\'ve got about three hours left on my clock.', fields: [
              { label: 'Tractor unit number', accept: ['T-1918', 't1918', 'T1918', '1918'] },
              { label: 'Trailer unit number', accept: ['TR-5520', 'tr5520', 'TR5520', '5520'] },
              { label: 'Mile marker', accept: ['212', 'mm 212', 'MM212', 'mile marker 212'] },
              { label: 'Driving hours left (number)', accept: ['3', 'three', '3 hours', 'about 3'] },
              { label: 'Delivery time', accept: ['07:00', '7:00', '0700', '7', '7am', '7 am', '07:00 am'] }
            ] } },
            { h: '4. The morning handover' },
            { exercise: { type: 'multi', prompt: 'Your shift ends at 06:00. Which of these belong in your handover to the day team? Select all that apply.', options: [
              { text: 'Trailer TR-5520 still waiting for a tech after a hot wheel, must not move until inspected', correct: true, why: 'An open case with a safety condition: the first thing the day team needs.' },
              { text: 'The yard bump at the customer: photos taken, flagged for safety review', correct: true, why: 'A decision waiting for the day team, with the evidence ready.' },
              { text: 'The tire on I-80: fixed at 01:30, truck rolling, $640 approved by the on-call manager', correct: true, why: 'Closed cases still go in, briefly, with who approved what money.' },
              { text: 'That the night was tiring and the coffee machine is broken', correct: false, why: 'Useful in a chat, not in a handover. Keep it to cases, decisions and actions.' },
              { text: 'The driver who wanted to drive past the hours limit, and that dispatch took the decision', correct: true, why: 'Hours issues go to the day team so safety can follow up.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'A friend asks what your new job is. Which answer is closest?', o: ['I keep trucks and drivers safe at night and hand over cleanly', 'I repair trucks at night in the company\'s own workshop', 'I plan which loads each driver takes on the following day', 'I check new drivers\' paperwork before they are hired'], a: 0, e: 'You keep things safe and moving at night, and you hand over cleanly.' },
            { t: 'scenario', q: 'A flat tire on a highway shoulder at 02:00 touches which areas?', o: ['All three: maintenance, safety, after-hours', 'Maintenance alone, since the problem is a tire', 'Safety alone, since the truck is on a highway', 'After-hours alone, since it happens at night'], a: 0, e: 'Most calls touch all three areas at once.' },
            { t: 'wwyd', q: 'Your company\'s procedure says something different from this course. You:', o: ['Follow the procedure and ask your team leader', 'Follow the course, since it was written for training', 'Do whichever one seems faster on the night', 'Leave the case until the office opens again'], a: 0, e: 'Your company\'s procedure and your team leader come first.' },
            { t: 'mc', q: 'A driver stops on a highway shoulder at night. Within how long must warning triangles be out?', o: ['Within 10 minutes', 'Within 30 minutes', 'Within 1 hour', 'Only once road service arrives'], a: 0, e: 'Hazard flashers go on at once, and warning devices must be placed within 10 minutes (49 CFR 392.22). That is why flashers and triangles come straight after "are you hurt?" on a breakdown call.' },
            { t: 'scenario', q: 'At 01:00 a driver crashes and the other car is towed away. Nobody is hurt. Why can\'t this wait for the safety team at 08:00?', o: ['Testing deadlines may already be running', 'The insurer closes the claim at 08:00', 'Police reports are only kept for one night', 'The driver must be fired before morning'], a: 0, e: 'A tow-away crash can be an accident under 49 CFR 390.5, and the safety team may need a drug and alcohol test. Alcohol testing stops at 8 hours and drug testing at 32 (382.303), so 08:00 could be too late for alcohol. Your job is to tell safety now; they decide on testing.' }
          ],
          takeaways: ['You keep trucks and drivers safe and moving while the office is closed.', 'Every call runs in the same order: danger, place, truck, who decides, next steps, record.', 'Five rules shape night calls: unsafe trucks don\'t move, flashers and triangles, driving hours, what counts as an accident, and testing deadlines.', 'You gather facts and find help; money above your limit, driver eligibility and testing go up, quickly and with the facts ready.', 'Your company\'s procedure beats this course.'],
          tips: ['Keep your procedure and contact list open at the start of every shift.', 'Write the call order (danger, place, truck, who decides, next, record) on a card next to your phone for your first month.', 'Ask for the mile marker on every road call, even when the driver sounds sure of the place.'],
          mistakes: ['Thinking a quiet night means nothing to do: follow-ups and records are work too.', 'Jumping to the repair before checking the driver is safe and the truck is protected.', 'Telling a driver to "just make it to the exit" on an unknown problem.', 'Approving money "just a little" over your limit instead of making a one-minute call.', 'Leaving a crash report until morning, when testing deadlines may already be running.']
        },
        {
          id: 'l2', title: 'Words You Will Hear on Every Call', minutes: 18,
          objectives: ['Understand the words used most on night calls: the truck, the place, the problem, the rules', 'Turn a fast, messy driver call into plain facts', 'Spot the words that change what you must do next', 'Ask a caller to explain a word without losing control of the call'],
          body: [
            `Drivers, mechanics and team leaders talk fast and use short words. A stressed driver on a loud shoulder will say "my reefer's screaming, I'm on the 80 at the 212, got paper on, I'm on my last two hours" and expect you to understand. You don't need every word on day one, but the ones in this lesson come up on almost every call, and a few of them change what you must do.`,
            { h: 'The truck' },
            { table: { head: ['Word', 'What it means'], rows: [
              ['**Tractor** (or **truck**, **power unit**)', 'The front part with the engine and the cab where the driver sits'],
              ['**Trailer**', 'The box or platform the tractor pulls. Often written **TR** before its number'],
              ['**Unit number**', 'The company\'s own number painted on each tractor and trailer, for example T-214 or TR-518. Always ask for both'],
              ['**Reefer**', 'A refrigerated trailer with its own cooling unit and fuel tank, used for food and medicine'],
              ['**Dry van**', 'An ordinary closed trailer with no cooling'],
              ['**Flatbed**', 'An open trailer with no walls; the load is strapped or chained down'],
              ['**Steer tire**', 'One of the two front tires on the tractor. A steer tire failure can pull the truck off the road, so it is treated as more urgent than other tires'],
              ['**Drive tires** / **trailer tires**', 'The tires under the back of the tractor (they push the truck) and under the trailer'],
              ['**Fifth wheel**', 'The round plate on the back of the tractor where the trailer locks on']
            ] } },
            { h: 'The place' },
            `A truck is only easy to find if you get the place in the right words. Road service can't come to "near the truck stop".`,
            { table: { head: ['Word', 'What it means'], rows: [
              ['**Mile marker** (MM, "the 212")', 'The small numbered signs along U.S. highways. With the highway and direction, they pinpoint a truck to within a mile'],
              ['**Direction** (EB, WB, NB, SB)', 'Eastbound, westbound, northbound, southbound. I-80 westbound MM 212 and eastbound MM 212 are on opposite sides of the road'],
              ['**Shoulder**', 'The strip beside the traffic lanes. A truck on the shoulder is stopped, not safe: traffic passes a few feet away'],
              ['**Ramp** / **exit**', 'The road on or off a highway, usually numbered. Parking on a ramp is dangerous and often not allowed'],
              ['**Truck stop** / **rest area**', 'Places built for trucks to park. Always ask for the name and the exit number'],
              ['**GPS pin** / **location share**', 'A map position from the truck\'s tracking unit or the driver\'s phone. Check it against what the driver says']
            ] } },
            { h: 'The problem' },
            { table: { head: ['Word', 'What it means'], rows: [
              ['**Blowout**', 'A tire that burst while driving. The truck usually stops on the shoulder with rubber pieces on the road'],
              ['**Warning light** (lamp, "check engine")', 'A symbol on the dashboard. Red usually means stop safely; amber/yellow usually means get it checked soon'],
              ['**Derate** ("it\'s in limp mode")', 'The engine cuts its own power to protect itself, often to a low speed. The truck can\'t keep up with traffic'],
              ['**DEF**', 'Diesel exhaust fluid, a liquid the exhaust system needs. Running out or bad DEF can cause a warning light and then a derate'],
              ['**Regen**', 'The truck burning off soot in its exhaust filter. Normal, but a failed regen can bring warning lights'],
              ['**Air leak** / **low air**', 'Truck brakes work on compressed air. A hissing sound or a low-air warning is a brake problem until a tech says otherwise'],
              ['**Reefer alarm**', 'The trailer\'s cooling unit has a fault or the box temperature is off. The load may spoil']
            ] } },
            { h: 'The driver and the rules' },
            { table: { head: ['Word', 'What it means'], rows: [
              ['**CDL**', 'Commercial driver\'s license: the special license needed to drive a big truck'],
              ['**DOT** and **FMCSA**', 'The U.S. Department of Transportation and its truck safety agency, which writes the rules for trucks and drivers'],
              ['**Hours** or **HOS**', 'Hours of Service: legal limits on how long a driver may drive and work before resting'],
              ['**"On my 10"** / **"on my 34"**', 'The driver is taking the 10-hour rest needed before driving again, or a 34-hour reset of the weekly hours. Don\'t wake them for small things'],
              ['**ELD**', 'Electronic logging device: the in-cab device that records the driver\'s hours'],
              ['**DVIR**', 'Driver vehicle inspection report: the form where the driver writes down problems found when checking the truck'],
              ['**Out of service (OOS)**', 'An order, usually from a roadside inspector, that a truck or driver may not move until a problem is fixed'],
              ['**Roadside inspection**', 'A check of the truck and driver by state police or inspectors, at a scale or on the road']
            ] } },
            { h: 'The call' },
            { table: { head: ['Word', 'What it means'], rows: [
              ['**Road service**', 'A mechanic who comes to the truck wherever it is'],
              ['**Tow**', 'A tow truck takes the truck or trailer to a shop. Usually costly and usually needs approval'],
              ['**Load** / **loaded** / **empty**', 'The freight in the trailer. A loaded truck often has a delivery time to meet'],
              ['**"Got paper on"**, **"hot load"**', 'Driver words for "I\'m loaded with paper" and "this delivery is urgent". Urgent never means the truck may skip a safety check'],
              ['**Appointment** / **delivery window**', 'The time the customer expects the load. Dispatch owns it; you pass on any delay'],
              ['**ETA**', 'Estimated time of arrival: when a mechanic, a tow or a truck is expected'],
              ['**Escalate**', 'Pass a decision to the person above you who is allowed to make it']
            ] } },
            { h: 'Words that change what you do' },
            `Most words just help you write a clear note. A few change the next thing you do, so learn them first. Open each one.`,
            { accordion: [
              { title: '"Out of service"', text: 'The truck or the driver may not move until the problem is fixed. **You:** don\'t suggest moving it; record who put it out of service and why; tell the safety on-call contact, per procedure.' },
              { title: '"Hit", "backed into", "clipped", "touched"', text: 'Drivers rarely say "crash". Any of these words means contact with something, so it\'s a crash report. **You:** ask if anyone is hurt and whether anything was towed, then follow your crash procedure, however small it sounds.' },
              { title: '"Red light", "STOP light", "low air", "smoke"', text: 'These are stop-now words. **You:** the driver parks somewhere safe and the truck does not move until a qualified tech has looked (49 CFR 396.7: a truck likely to cause a crash or breakdown must not be driven).' },
              { title: '"Steer tire"', text: 'A front tire problem is more urgent than a trailer tire. **You:** the truck stays parked; road service comes to it.' },
              { title: '"I\'m out of hours" / "I\'ve got 40 minutes left"', text: 'Driving time limits the plan. **You:** write the time left in the note; never ask anyone to drive past it; tell dispatch if the delivery is at risk.' },
              { title: '"Derate" / "limp mode"', text: 'The truck can\'t hold highway speed. **You:** treat it like a breakdown on the road: where is it, is it off the traffic lanes, and what does your procedure say about driving to a shop?' }
            ] },
            { h: 'Hear it, then translate it' },
            `Real calls are noisy and out of order. Here is a real-sounding call, then the plain-words case note a coordinator wrote from it.`,
            { dialog: [['Driver', 'Yeah, it\'s 2-3-0-4. I\'m on the 40, eastbound, just past the 142. Got a reefer on, it\'s loaded, meat, due at six.'], ['You', 'Are you hurt, and are you off the road?'], ['Driver', 'I\'m fine, I\'m on the shoulder. Flashers are on. The thing is, I got the check engine light, it went amber and now it\'s derating, I can\'t do more than like 45.'], ['You', 'Any other lights, or smoke, or smells?'], ['Driver', 'No. Just the amber. I filled DEF at the last stop, maybe it\'s that. I\'m on my last three hours.'], ['You', 'Thanks. What\'s the trailer number?'], ['Driver', 'TR-5108.']] },
            { msg: { kind: 'good', title: 'Case note', text: '23:52 T-2304 / TR-5108, reefer, loaded (meat), due 06:00. I-40 EB MM 142, right shoulder, flashers on. Driver unhurt. Amber engine light, truck derated to about 45 mph; no other lamps, no smoke or smells. DEF filled at last stop. Driver has about 3 h driving left. Next: procedure check on derate, road service options.' } },
            { callout: { kind: 'tip', title: 'Ask, don\'t guess', text: '"Sorry, what does that mean?" is a professional question. Guessing what a driver meant is how wrong parts and wrong trucks get sent. Keep it short and keep the call moving: "Derate, so it won\'t go above 45? Got it."' } },
            { h: 'Practise with sound' },
            `Hearing the words at speed is different from reading them. Take these calls in the [Call Desk](#/calldesk): [a blowout the driver blames on the shop](#/calldesk/tire-blowout) and [a warning light after a DEF fill](#/calldesk/cel-def). Listen for the unit numbers, the mile marker and the words that change what you do. For text practice, try [the amber light scenario](#/scenarios/msah-cel-amber).`,
            `**Go deeper:** the glossary (top bar search) explains every word in this course. The truck's parts are covered in [Powertrain and Engine Systems](#/lesson/beginner/m3/l1) and the dashboard in [Reading the Dashboard](#/lesson/beginner/m3/l3).`
          ],
          example: { title: 'Translating a call', text: 'A driver says: "T-309, empty reefer, I-40 eastbound mile 142, amber light, I got four hours left." In plain words: tractor number T-309, pulling a refrigerated trailer with no freight in it, on Interstate 40 heading east near the sign for mile 142, a yellow warning light is on, and the driver may legally drive for four more hours. Missing: the trailer number, whether the truck is off the road, and whether power or temperature has changed. Those are your next three questions.' },
          practical: { title: 'Use the words', blocks: [
            { h: '1. Sort the words' },
            { exercise: { type: 'classify', prompt: 'Is each word about the truck, the place, or the driver and the rules?', categories: ['The truck', 'The place', 'The driver and the rules'], items: [
              { text: 'Reefer', answer: 'The truck', why: 'A refrigerated trailer.' },
              { text: 'Hours of Service', answer: 'The driver and the rules', why: 'Limits on driving and work time.' },
              { text: 'Mile marker', answer: 'The place', why: 'The numbered highway signs that pinpoint a truck.' },
              { text: 'Unit number', answer: 'The truck', why: 'The company\'s number for each tractor or trailer.' },
              { text: 'CDL', answer: 'The driver and the rules', why: 'The driver\'s commercial license.' },
              { text: 'Westbound', answer: 'The place', why: 'The direction of travel: it tells road service which side of the highway.' },
              { text: 'Steer tire', answer: 'The truck', why: 'A front tire on the tractor; the most urgent tire problem.' },
              { text: '"On my 10"', answer: 'The driver and the rules', why: 'The driver is on the 10-hour rest before driving again.' }
            ] } },
            { h: '2. Translate a messy call' },
            { exercise: { type: 'extract', sourceLabel: 'What the driver said', source: 'Hey, it\'s, uh, 1-7-5-2. I\'m southbound on 35, just passed the 88, I\'m on the shoulder. Pulling 6-6-1-0, it\'s a dry van, empty. Steer tire on the driver side is going flat, I can hear it hissing. I\'ve got like five hours left.', fields: [
              { label: 'Tractor unit number', accept: ['T-1752', '1752', 'T1752'] },
              { label: 'Trailer unit number', accept: ['TR-6610', '6610', 'TR6610'] },
              { label: 'Highway and direction', accept: ['I-35 SB', 'I-35 southbound', '35 southbound', '35 SB', 'I35 SB', 'southbound 35', 'SB 35', 'southbound I-35', 'SB I-35'] },
              { label: 'Mile marker', accept: ['88', 'MM 88', 'mm88'] },
              { label: 'Which tire', accept: ['steer', 'front left', 'front driver'] }
            ] } },
            { h: '3. Which words mean "stop"?' },
            { exercise: { type: 'multi', prompt: 'Which of these, said by a driver, mean the truck should stay parked until someone qualified has looked? Select all that apply.', options: [
              { text: '"The red STOP light just came on."', correct: true, why: 'A red stop lamp means stop safely and don\'t drive on.' },
              { text: '"I\'ve got a low-air warning and I can hear hissing."', correct: true, why: 'Air is the brakes. A truck with a possible brake problem must not be driven (396.7).' },
              { text: '"The inspector put me out of service."', correct: true, why: 'An out-of-service order means no moving until the problem is fixed.' },
              { text: '"My steer tire is going flat."', correct: true, why: 'A failing front tire can pull the truck off the road. It stays put; road service comes to it.' },
              { text: '"The cab heater is blowing cold air."', correct: false, why: 'Uncomfortable, and worth recording, but not a reason to stop the truck on its own. In extreme cold, check the driver is safe.' },
              { text: '"I\'m on my 10 at the truck stop."', correct: false, why: 'The driver is resting, not reporting a problem.' }
            ] } },
            { h: '4. The word you don\'t know' },
            { exercise: { type: 'choose', prompt: 'A driver says: "My fifth wheel\'s acting up, the jaws won\'t lock." You don\'t know what that means. What do you say?', options: [
              { text: '"Sorry, what does the fifth wheel do, and is the trailer connected right now?"', correct: true, why: 'You ask, and you also learn whether the trailer could come loose: the fact that matters for safety.' },
              { text: '"OK, can you drive it to the next shop?"', correct: false, why: 'You don\'t know what is wrong yet. A trailer that isn\'t locked on can separate from the truck.' },
              { text: '"I\'ll look it up after the call."', correct: false, why: 'Too late: you need the meaning to decide what happens now.' },
              { text: '"Got it" (and write "fifth wheel" in the note)', correct: false, why: 'Pretending to understand is how wrong decisions get made.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'A driver says they are "pulling an empty reefer". What does that mean?', o: ['The refrigerated trailer has no freight in it', 'The trailer\'s cooling unit has stopped working', 'The cooling unit has run out of fuel', 'The trailer has been dropped at a customer'], a: 0, e: 'A reefer is a refrigerated trailer, and "empty" means no freight in it. A broken or out-of-fuel cooling unit would be a reefer problem, not an empty reefer, and a trailer left at a customer is a dropped trailer. An empty reefer with a fault is less urgent than a loaded one, because nothing can spoil.' },
            { t: 'scenario', q: 'What does "the truck is out of service" usually mean?', o: ['An inspector ordered it not to move until fixed', 'The truck is parked for the driver\'s rest break', 'The truck is waiting at the yard for its next load', 'The truck is booked in for a routine service'], a: 0, e: 'Out of service (OOS) is an order from an inspector: the truck may not move until the problem is fixed. A rest break, waiting for a load or a booked service are normal parked time, not an order. OOS calls go to the safety on-call contact.' },
            { t: 'wwyd', q: 'A driver uses a word you don\'t know. You:', o: ['Ask them to explain it, then write it down', 'Guess the meaning from the rest of the call', 'Skip it and ask your team leader later', 'Look it up once the call has ended'], a: 0, e: 'Ask them to explain it while they are on the line and write it down. A guess can send the wrong part or the wrong vendor, and asking later or looking it up after the call is too late for the decision you make now.' },
            { t: 'scenario', q: 'A driver says: "I clipped a pole backing in, it\'s nothing." What kind of call is this?', o: ['A crash report: follow the crash procedure', 'A maintenance call about a dented bumper', 'Nothing to record, since the driver says so', 'A dispatch matter about the delivery time'], a: 0, e: 'Drivers rarely say "crash". Clipped, hit, touched, backed into: all mean contact, so the crash procedure applies however small it sounds. Safety decides what follows.' },
            { t: 'mc', q: 'A driver gives you I-80 and mile marker 212. What else do you need to pinpoint the truck?', o: ['The direction of travel', 'The name of the nearest town', 'The truck\'s speed before it stopped', 'The colour of the trailer'], a: 0, e: 'I-80 westbound MM 212 and eastbound MM 212 are on opposite sides of the highway. Highway, direction and mile marker together pinpoint a truck.' }
          ],
          takeaways: ['Always get both unit numbers: tractor and trailer.', 'Highway, direction and mile marker pinpoint a truck; a shoulder is stopped, not safe.', 'Red lamp, low air, smoke, steer tire and out of service mean the truck stays put.', 'Hit, clipped, touched and backed into all mean a crash report.', 'Ask when you don\'t understand: short and professional.'],
          tips: ['Keep a page of new words from your first calls and look each one up after the shift.', 'Repeat the key facts back to the driver in plain words: "So, T-1752, I-35 southbound, mile 88, steer tire, right?"', 'Listen for the stop words first, then fill in the rest.'],
          mistakes: ['Writing "the truck" in a note instead of its unit number.', 'Taking a mile marker without the direction.', 'Treating "I just touched a pole" as a maintenance call instead of a crash report.', 'Nodding along to a word you don\'t understand.']
        }
      ]
    },
    /* ---------------- M2 ---------------- */
    {
      id: 'm2', title: 'How the Pieces Fit', summary: 'The three questions behind every call, and the people you work with.',
      lessons: [
        {
          id: 'l1', title: 'One Call, Three Questions', minutes: 18,
          objectives: ['Ask the three questions in the right order, even when the caller wants a different order', 'Know what counts as danger, and what makes a truck unsafe to drive', 'Work out what "can it wait?" depends on', 'Tell a repair that can wait from a report that can\'t'],
          body: [
            `Every call, however strange, can be sorted with three questions, always in this order. They are the short form of the call order from lesson 1: danger, the truck, the timing.`,
            { ig: 'process', icon: 'route', title: 'The three questions', items: [
              { icon: 'alert', t: '1. Is anyone in danger?', d: 'Injury, fire, a truck in a traffic lane, a threat. If yes: 911 first' },
              { icon: 'wrench', t: '2. Can the truck safely go on?', d: 'What is wrong, and is it safe to drive?' },
              { icon: 'clock', t: '3. Can it wait for morning?', d: 'What happens if nothing is done until the office opens?' }
            ], note: 'Question 1 is the safety side, question 2 the maintenance side, question 3 the after-hours side.' },
            { h: 'Why the order matters' },
            `Callers rarely start with question 1. A driver with a smoking engine wants to talk about the delivery time; a driver who hit a deer wants to tell you whose fault it was. You still start with question 1: is the driver out of the cab and away from traffic? The delivery can be replanned. People can't.`,
            { tabs: [
              { label: 'Caller sets the order', body: [
                { dialog: [['Driver', 'I\'m gonna be late, I\'m gonna be late, the customer\'s gonna kill me. There\'s smoke coming out from under the hood.'], ['You', 'What time is the delivery?'], ['Driver', 'Six. Can you call them?'], ['You', 'Sure. Where are you?'], ['Driver', 'On the 70… hang on, it\'s getting worse.']] },
                { ul: ['Four turns in, nobody knows whether the driver is still in the cab next to a fire.', 'The coordinator is solving the delivery, which can wait, before the smoke, which can\'t.'] }
              ] },
              { label: 'You set the order', body: [
                { dialog: [['Driver', 'I\'m gonna be late, the customer\'s gonna kill me. There\'s smoke coming out from under the hood.'], ['You', 'The delivery can wait. Are you out of the truck?'], ['Driver', 'No, I\'m… OK, I\'m getting out.'], ['You', 'Good. Go to the side away from traffic and stand well back. Any flames?'], ['Driver', 'No flames, just smoke. It\'s slowing down.'], ['You', 'If you see flames, call 911 straight away. Where are you: highway, direction, mile marker?'], ['note', 'Only once the driver is safe and the place is known does the coordinator ask about the engine, then about the load and the delivery.']] },
                { ul: ['Danger first, in a calm, short sentence: "The delivery can wait."', 'The driver gets one clear instruction at a time.'] }
              ] }
            ] },
            { h: 'Question 1: what counts as danger' },
            `"Is anyone in danger?" is about people, including people who aren't on the call. Any of these is a yes:`,
            { ul: [
              '**Injury or illness**: the driver or anyone else is hurt, dizzy, confused, short of breath or bleeding.',
              '**Fire, smoke or a smell of burning**, from the engine, a wheel or the load.',
              '**The truck is in a traffic lane**, on a bend or a hill crest, or blocking a ramp, where other drivers can\'t see it in time.',
              '**A spill or leak** of fuel or of a dangerous load.',
              '**A threat**: someone is trying to get into the truck, a fight, a person acting strangely nearby.',
              '**Exposure**: a driver stuck in extreme cold or heat without a working cab heater or air conditioning.'
            ] },
            `If the answer is yes, the driver calls 911 (or you do, if the driver can't), then you carry on with the call. A truck stopped on a shoulder is a yes until the flashers are on and the triangles are out (49 CFR 392.22 gives 10 minutes for the triangles).`,
            { h: 'Question 2: can the truck safely go on?' },
            `You are not the mechanic, so you don't decide that a truck is safe. What you do decide is whether it **stops** while someone qualified looks. The rule behind this is 49 CFR 396.7: a truck in a condition likely to cause a crash or a breakdown must not be driven. Signs that mean it stays parked:`,
            { tiles: [
              { icon: 'alert', title: 'Red lamp', text: 'A red STOP or engine lamp, or a warning the driver has never seen before' },
              { icon: 'gauge', title: 'Brakes or air', text: 'Low-air warning, hissing, soft or pulling brakes' },
              { icon: 'truck', title: 'Steer tire', text: 'Any front tire damage, bulge or leak' },
              { icon: 'thermo', title: 'Heat or smoke', text: 'Smoke, a burning smell, a very hot wheel' },
              { icon: 'alert', title: 'Leaks', text: 'Fuel, oil or coolant on the ground' },
              { icon: 'layers', title: 'The load', text: 'Load shifted, straps broken, doors open' }
            ] },
            `An amber lamp with the truck driving normally is a different case: your procedure usually lets it run to a planned repair. When you are not sure, the truck stays put and the question goes up.`,
            { h: 'Question 3: can it wait for morning?' },
            `"Can it wait?" isn't a feeling. It depends on facts you can ask for:`,
            { accordion: [
              { title: 'Is it loaded, and with what?', text: 'An empty trailer can sit. A loaded reefer full of food can spoil in hours if its cooling fails. Hazardous loads have their own rules and contacts.' },
              { title: 'When is the delivery due?', text: 'A load due at 06:00 needs help tonight; a load due in three days may not. Dispatch decides what happens to the delivery; you tell them early.' },
              { title: 'Where is the truck parked?', text: 'At a truck stop, it can wait. On a shoulder or a ramp, it can\'t: every hour there is a crash risk.' },
              { title: 'How many driving hours are left?', text: 'A repair that takes four hours may use up the driver\'s day. Write the time left in the note.' },
              { title: 'Will waiting make it worse?', text: 'A slow leak becomes a flat; a battery drains in the cold; weather closes a road. If waiting adds risk or cost, act now.' }
            ] },
            { callout: { kind: 'info', title: 'Two different "waits"', text: 'A repair may wait for morning while the report may not. Many companies want crashes, injuries and inspections reported to safety the same night, even when nothing else can be done until morning. A crash where someone is hurt or a vehicle is towed may need a drug and alcohol test, and the time limits for testing start at the crash.' } },
            { h: 'Four calls, three questions' },
            `Open each call to see how the three questions sort it.`,
            { accordion: [
              { title: 'Cracked side mirror, parked at a truck stop for the night', text: '**Danger?** No. **Truck?** Needs a repair; safe to stay parked. **Wait?** Yes: record it and book a repair for the morning. Check that the driver can see well enough before driving on.' },
              { title: 'Air pressure warning, brakes feel soft, on the highway', text: '**Danger?** Possible: brakes. Driver parks as soon as it is safe, flashers and triangles. **Truck?** Not safe to drive. **Wait?** No: road service now.' },
              { title: 'Small dent from backing, no one hurt, at a customer', text: '**Danger?** No. **Truck?** Probably fine; ask the driver to check lights and doors. **Wait?** The repair can wait; **report it to safety tonight** per procedure.' },
              { title: 'Driver feels dizzy and unwell', text: '**Danger?** Yes: medical. 911 if serious, and the driver does not drive. **Truck?** Not the issue tonight. **Wait?** No: tell your team leader and safety per procedure.' }
            ] },
            { h: 'Practise with sound' },
            `Two Call Desk calls where the driver starts in the wrong place: [a deer strike the driver says "came out of nowhere"](#/calldesk/deer), and [a truck that slid off an icy ramp](#/calldesk/win-ditch). Keep to the three questions while the driver talks about something else. Text versions: [smoke from a trailer wheel](#/scenarios/msah-smoke) and [a deer strike with a leak](#/scenarios/msah-deer-leak).`,
            `**Go deeper:** the first minute of a call is taught in [Safety First on Every Call](#/lesson/afterhours/m2/l1); deciding what waits in [Deciding What Can Wait](#/lesson/afterhours/m3/l1).`
          ],
          example: { title: 'Three questions in 40 seconds', text: 'A driver calls: "My trailer tire blew, I\'m on the shoulder." You ask: "Are you hurt? Are you fully off the road with hazards on and triangles out?" (danger: no, once the triangles are out). "Which tire, and can you see the wheel?" (truck: outer tire on the trailer\'s rear axle, rim looks fine, not safe to drive on). "Are you loaded, and when is delivery?" (wait: loaded, delivery 08:00, parked on a shoulder, so road service tonight). The rest of the call is filling in details.' },
          practical: { title: 'Use the three questions', blocks: [
            { h: '1. Put the questions in order' },
            { exercise: { type: 'order', prompt: 'A driver calls about smoke from under the hood. Put your questions in order.', items: ['Are you and anyone else safe and away from the truck?', 'Where exactly are you, and is the truck clear of traffic?', 'What do you see: smoke color, warning lights, smells?', 'Are you loaded, and when is the delivery due?'] } },
            { h: '2. Which question does it answer?' },
            { exercise: { type: 'classify', prompt: 'A driver tells you each of these. Which of the three questions does it help you answer?', categories: ['1. Danger', '2. The truck', '3. Can it wait'], items: [
              { text: '"I\'m out of the cab, standing behind the guardrail."', answer: '1. Danger', why: 'It tells you the driver is away from traffic.' },
              { text: '"The brake pedal goes nearly to the floor."', answer: '2. The truck', why: 'A brake problem: the truck must not be driven.' },
              { text: '"I\'m empty, next load isn\'t until Thursday."', answer: '3. Can it wait', why: 'No freight and no deadline: the repair can probably wait.' },
              { text: '"There\'s a guy trying the trailer doors."', answer: '1. Danger', why: 'A threat. The driver stays locked in and calls 911.' },
              { text: '"Amber light, but it\'s driving normal."', answer: '2. The truck', why: 'Usually allowed to run to a planned repair, per procedure.' },
              { text: '"I\'m parked on the off-ramp, there\'s nowhere else."', answer: '1. Danger', why: 'A truck on a ramp is a crash risk: flashers, triangles, and help soon.' },
              { text: '"It\'s a reefer full of ice cream and the unit just died."', answer: '3. Can it wait', why: 'The load can spoil within hours. It can\'t wait for morning.' }
            ] } },
            { h: '3. What changes the "can it wait?" answer?' },
            { exercise: { type: 'multi', prompt: 'An amber engine light comes on in a truck parked at a truck stop. The repair could wait until morning. Which of these new facts would change that? Select all that apply.', options: [
              { text: 'The load is due at 05:00, 200 miles away', correct: true, why: 'A deadline before the shop opens means help is needed tonight, or dispatch needs to know now.' },
              { text: 'The truck has now lost power and won\'t go over 40', correct: true, why: 'A power loss changes the truck question too: most procedures keep it parked until a tech diagnoses it.' },
              { text: 'The trailer is a reefer and its fuel is low', correct: true, why: 'If the reefer runs out of fuel the load warms up. It can\'t wait.' },
              { text: 'The driver would prefer a different shop in the morning', correct: false, why: 'Worth recording, but it doesn\'t make tonight urgent.' },
              { text: 'It is -20°F and the truck won\'t restart', correct: true, why: 'Now it is a danger question: a driver without heat in extreme cold.' }
            ] } },
            { h: '4. The repair or the report?' },
            { exercise: { type: 'choose', prompt: 'At 01:30 a driver backs into a customer\'s gate post. Nobody hurt, the truck drives fine, a dented bumper. What happens tonight?', options: [
              { text: 'Record it, get photos, and report it to safety tonight; the bumper repair waits', correct: true, why: 'The repair can wait; the report can\'t. Safety wants the details while they are fresh.' },
              { text: 'Book a body shop for tonight so the dent is fixed before delivery', correct: false, why: 'A dented bumper doesn\'t need a night repair. The report is what matters tonight.' },
              { text: 'Nothing until morning: nobody was hurt and the truck drives', correct: false, why: 'The repair can wait, but contact with a customer\'s property is a report, per procedure.' },
              { text: 'Ask the driver to call the customer to apologise', correct: false, why: 'Safety decides who contacts the customer and how.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'Which question always comes first?', o: ['Is anyone in danger?', 'Is the truck loaded?', 'Which shop is closest?', 'When is the delivery due?'], a: 0, e: 'People first, then the truck, then the timing. Whether it is loaded, which shop is closest and the delivery time all matter, but only after you know nobody is in danger. A late delivery can be replanned; an injury or a fire can\'t.' },
            { t: 'scenario', q: 'A driver backed into a pole at a customer. Nobody hurt; the repair can wait. What still needs doing tonight?', o: ['Reporting it to safety, per procedure', 'Ordering the replacement parts tonight', 'Booking the truck into a shop tonight', 'Calling the customer\'s insurer tonight'], a: 0, e: 'The repair can wait, but the damage report shouldn\'t. Many companies want any damage, even minor, reported to safety the same night, while the details are fresh and the customer site is known. Parts and shop bookings can wait until morning. The customer\'s insurer isn\'t the agent\'s call to make; safety decides who is contacted.' },
            { t: 'wwyd', q: 'A driver with a smoking engine only wants to talk about the delivery time. You:', o: ['Check the driver is safe and away from traffic', 'Help work out the new delivery time first', 'Transfer the call to dispatch about the delivery', 'Ask the driver to call back once the smoke stops'], a: 0, e: 'A smoking engine can be a fire. Check the driver is safe and away from traffic first; the delivery time can be replanned later. Working out the time, transferring the call or asking for a call-back all leave the danger unchecked. A short "The delivery can wait. Are you out of the truck?" takes the call back.' },
            { t: 'scenario', q: 'An amber light is on, the truck drives normally, and it is empty with no load until Thursday. What is the usual answer to "can it wait?"', o: ['Yes: record it and plan a repair', 'No: road service must come tonight', 'No: the truck must be towed tonight', 'Yes: no record is needed until it gets worse'], a: 0, e: 'No danger, a truck driving normally, no freight and no deadline: most procedures let it wait for a planned repair. It still goes in the case note, with a call-back if anything changes.' },
            { t: 'mc', q: 'Which of these keeps a truck parked until a qualified tech has looked?', o: ['A low-air warning with hissing', 'An amber light with normal driving', 'A cracked mirror at a truck stop', 'A cold cab heater on a mild night'], a: 0, e: 'Air is the brakes. A truck likely to cause a crash or breakdown must not be driven (49 CFR 396.7). The other three can usually wait for a planned repair.' }
          ],
          takeaways: ['Danger, truck, timing: always in that order, whatever the caller starts with.', 'Danger includes injury, fire, a truck in traffic, leaks, threats and extreme cold or heat.', 'You don\'t declare a truck safe; you decide it stops while someone qualified looks.', '"Can it wait?" depends on the load, the deadline, the place, the hours and whether waiting makes it worse.', 'A repair can wait while the report doesn\'t.'],
          tips: ['Write the three questions on a card next to your phone for your first month.', 'Use one calm sentence to take the call back: "The delivery can wait. Are you out of the truck?"', 'For "can it wait?", ask: loaded? due when? parked where? hours left?'],
          mistakes: ['Letting the caller\'s worry (often the delivery) set the order of the call.', 'Saying a truck is "probably fine to drive" before anyone qualified has looked.', 'Deciding a crash report can wait because the repair can.']
        },
        {
          id: 'l2', title: 'The People Around You', minutes: 18,
          objectives: ['Name the people you deal with at night and what each one decides', 'Choose the right contact first time for each kind of problem', 'Give an on-call contact a two-line summary they can decide on', 'Know what to do when nobody answers, and when a caller is not who they say'],
          body: [
            `You are rarely alone on a case. A single blowout can involve the driver, a road service vendor, the maintenance on-call manager and the driver's dispatcher. Knowing who decides what saves time and stops you from promising things you can't deliver.`,
            { h: 'Who\'s who' },
            `Titles differ between companies; the roles below are common. Open each one.`,
            { accordion: [
              { title: 'Driver', text: '**Who:** drives the truck; your eyes on the scene. **Decides:** whether they feel safe and fit to drive; describes the problem. **Watch for:** stress, blame and guessing. Drivers are often tired, worried about pay or the delivery, and sure the problem is someone else\'s fault. Take the facts, not the verdict.' },
              { title: 'Dispatcher / driver manager', text: '**Who:** plans the loads and looks after a group of drivers. **Decides:** load plans, delivery times, relief drivers, customer updates. **From you:** early warning that a delivery is at risk, with the facts (where the truck is, the ETA of the repair, hours left).' },
              { title: 'Maintenance on-call (team leader or manager)', text: '**Who:** the senior maintenance person on call at night. **Decides:** repairs and tows above your limit, whether a truck is replaced, extra work a shop wants to do. **From you:** the quote, the vendor, the ETA and why the work is needed.' },
              { title: 'Safety on-call', text: '**Who:** owns crashes, injuries, inspections and driver rules. **Decides:** whether a driver may drive, how a crash is handled, whether a drug and alcohol test is needed. **From you:** crashes and injuries at once, whatever the hour, per procedure.' },
              { title: 'Vendor', text: '**Who:** an outside business: repair shop, road service, tow company, tire service. **Decides:** whether and when they can come, and their price. **Watch for:** extra work added on site ("while we\'re here…"). Get any extra approved before it is done.' },
              { title: 'Customer', text: '**Who:** the business shipping or receiving the freight. **Decides:** appointment times and whether a late truck can still unload. **Usually:** contacted by dispatch, not you.' },
              { title: '911 and police', text: '**Who:** emergency services. **When:** injury, fire, a truck stuck in a traffic lane, a spill of dangerous goods, a threat. The driver or you call first; your on-call contacts come after.' }
            ] },
            `Your contact list says who is on call tonight and how to reach them. Check it at the start of every shift: on-call people change.`,
            { h: 'Who to contact for what' },
            { compare: {
              yes: { title: 'Maintenance on-call', items: ['A repair or tow above your limit', 'A truck that can\'t be fixed tonight', 'A vendor who wants approval to do more work', 'A repeat failure on the same truck'] },
              no: { title: 'Safety on-call', items: ['Any crash or injury', 'A roadside inspection or out-of-service order', 'A driver who seems unfit to drive', 'Questions about a driver\'s hours'] }
            } },
            `Some calls need both. A crash that leaves a truck unable to drive goes to safety first (the crash) and then to maintenance (the tow and the repair). Dispatch hears about it too, because the delivery won't happen.`,
            { callout: { kind: 'warning', title: 'Emergencies', text: 'For injury, fire, a truck stuck in a traffic lane or a spill of dangerous goods, the driver or you call 911 first. Then your on-call contacts.' } },
            { h: 'What to say when you call' },
            `An on-call manager woken at 03:00 needs to decide in under a minute. Give them a two-line summary: **who and where, what happened, what you need from them.** Then stop and let them ask.`,
            { tabs: [
              { label: 'Hard to decide on', body: [
                { msg: { kind: 'bad', title: 'Call to maintenance on-call', text: 'Hi, sorry to wake you. So I\'ve got a driver, I think it\'s Marco, he\'s somewhere on 80, and the tire went, and the road service guy said something about the rim, and it\'s kind of expensive, so I didn\'t know what to do.' } },
                { ul: ['No unit number, no exact place, no price.', 'The manager has to ask five questions before deciding anything.'] }
              ] },
              { label: 'Easy to decide on', body: [
                { msg: { kind: 'good', title: 'Call to maintenance on-call', text: 'T-1918, I-80 westbound mile 212, trailer tire blowout, driver unhurt, triangles out, loaded, due 07:00. Road service quotes $640 including a new rim, ETA 01:05. That\'s over my $500 limit: can I approve it?' } },
                { ul: ['Unit, place, problem, safety status, load, price, ETA and the exact question.', 'The manager can say yes or no in one reply.'] }
              ] }
            ] },
            { h: 'When nobody answers' },
            `On-call people sleep through rings, lose signal or are on another call. Your procedure says what to do; it usually looks like this:`,
            { flow: ['Call, then text', 'Wait the set time', 'Call the backup', 'Go up the chain', 'Record every try'], hl: [4] },
            { ol: [
              '**Call, then leave a short message and text** with the two-line summary, so they can act the moment they see it.',
              '**Wait the time your procedure sets** (often 10 to 15 minutes), while you keep the driver safe and gather quotes.',
              '**Call the backup contact** on your list.',
              '**Go up the chain** to the next manager if nobody answers. A safety-critical decision never waits for morning because a phone was off.',
              '**Record every try** with times: "02:14 called J. Ortiz, no answer, text sent; 02:27 called backup R. Kim, approved."'
            ] },
            { callout: { kind: 'tip', title: 'Waiting is not deciding', text: 'If nobody answers, you still don\'t approve money above your limit or send a doubtful truck down the road. Keep the driver safe, keep trying, and record it. The driver hears a check-in time, not silence.' } },
            { h: 'When a caller is not who they say' },
            `Thieves call trucking companies pretending to be drivers, managers, shops or police, to get load locations, payment codes or a load sent somewhere else. A new voice asking for codes, money or changes to a load is checked first: call back on the number in your company directory or vendor list, never a number the caller gives you.`,
            { dialog: [['Caller', 'Hi, it\'s Jordan, I just started as the new night manager. I need the fuel code for T-2210, the driver\'s stuck.'], ['You', 'Sure, Jordan. I\'ll call you straight back on the number in the company directory.'], ['Caller', 'I\'m not in the directory yet, just call me on this one.'], ['You', 'Then I\'ll check with the on-call manager and call the driver directly. I can\'t give codes to a number I can\'t check.'], ['note', 'The coordinator calls the driver of T-2210, who is asleep at a truck stop and needs nothing. The call is reported to the team leader.']] },
            { h: 'Practise with sound' },
            `Three Call Desk calls where knowing who decides is the whole job: [a shop that found "a few more things"](#/calldesk/maint-upsell), [a crash the driver says wasn't their fault](#/calldesk/safety-crash), and [a caller who says they're the new manager](#/calldesk/ah-unverified).`,
            `**Go deeper:** the full escalation chain, what to say and what to do when nobody answers is in [Your Contacts and the Escalation Chain](#/lesson/afterhours/m1/l2). Working with drivers and dispatch is in [Communicating with Drivers and Dispatch](#/lesson/beginner/m7/l1). Checking callers is in [Verify Before You Share](#/lesson/security/m1/l1).`
          ],
          example: { title: 'The right person first time', text: 'A driver reports that a state inspector has put the truck out of service for a brake problem. The night coordinator notes the details and calls the safety on-call contact first, because out-of-service orders belong to safety. Safety asks maintenance to arrange the repair, and the coordinator texts the dispatcher that the 08:00 delivery is at risk. Three people, one call each, every one with the facts.' },
          practical: { title: 'Who do you call?', blocks: [
            { h: '1. The right contact' },
            { exercise: { type: 'classify', prompt: 'Who needs each case first? (Your spending limit is $500.)', categories: ['Maintenance on-call', 'Safety on-call', 'Dispatch', '911'], items: [
              { text: 'A repair shop wants approval for $2,400 of extra work', answer: 'Maintenance on-call', why: 'Spending above your limit.' },
              { text: 'A driver hit a parked car while turning; nobody hurt', answer: 'Safety on-call', why: 'Every crash goes to safety, however small.' },
              { text: 'A truck can\'t be repaired until next week', answer: 'Maintenance on-call', why: 'They plan the repair and the replacement truck.' },
              { text: 'A driver sounds confused and slurs words, and says their chest hurts', answer: '911', why: 'A possible medical emergency: 911 first, then safety on-call.' },
              { text: 'A repair will finish at 05:00 and the 06:00 delivery is 3 hours away', answer: 'Dispatch', why: 'The delivery will be late. Dispatch decides what happens to it and tells the customer.' },
              { text: 'An inspector has put a driver out of service', answer: 'Safety on-call', why: 'Out-of-service orders belong to safety.' },
              { text: 'Flames under a trailer on the shoulder', answer: '911', why: 'Fire: 911 first, the driver away from the truck.' },
              { text: 'A tire vendor can come but only if you approve a tow as well', answer: 'Maintenance on-call', why: 'A new spend you didn\'t plan, and maybe above your limit.' }
            ] } },
            { h: '2. Nobody is answering' },
            { exercise: { type: 'order', prompt: 'A $900 tow needs approval at 02:10 and the maintenance on-call manager doesn\'t answer. Put your steps in order.', items: ['Leave a short message and text the two-line summary', 'Keep the driver safe and give a check-in time', 'Wait the time your procedure sets, then call again', 'Call the backup contact on your list', 'Go up the chain to the next manager', 'Record every try with its time in the case note'] } },
            { h: '3. The two-line summary' },
            { exercise: { type: 'choose', prompt: 'You call the safety on-call contact at 01:20. Which opening is best?', options: [
              { text: '"T-3355, I-65 northbound mile 41: rear-ended a car at low speed 01:05. Driver unhurt, other driver says neck pain, police on scene, car being towed. I need your decision on next steps and testing."', correct: true, why: 'Unit, place, what happened, injuries, tow, police, and the exact decision needed.' },
              { text: '"Sorry to bother you, there\'s been a bit of an accident, nothing serious I think, can you call the driver?"', correct: false, why: 'No facts, a guess ("nothing serious"), and it hands your job back to safety.' },
              { text: '"The driver says the car braked for no reason, so it\'s the car\'s fault. Just letting you know."', correct: false, why: 'Fault is not yours to decide, and the injury and the tow are missing: both matter for testing.' },
              { text: '"Can you call me back in the morning about a crash on 65?"', correct: false, why: 'A tow-away crash with an injury may need testing within hours. It can\'t wait for morning.' }
            ] } },
            { h: '4. Check the caller' },
            { exercise: { type: 'multi', prompt: 'Which of these callers should you verify (call back on a directory or vendor-list number) before you act? Select all that apply.', options: [
              { text: 'A "new manager" asking for a fuel code for a truck', correct: true, why: 'Codes go only to verified people. New voices get a call-back on a directory number.' },
              { text: 'A shop you don\'t recognise asking for payment to start work', correct: true, why: 'Call the shop back on the vendor-list number, and check there is an open case.' },
              { text: 'Someone saying they are police, asking where a load is right now', correct: true, why: 'Real police can be called back through their station\'s public number. Load locations are what thieves want.' },
              { text: 'A driver calling from the in-cab device of their own truck about a warning light', correct: false, why: 'Nothing sensitive is being asked for. Take the call, and follow your procedure if the driver later asks for codes or load changes.' },
              { text: 'A caller asking you to send a load to a different address "because the customer moved"', correct: true, why: 'Load changes are a classic theft trick. Dispatch confirms with the customer through known contacts.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'Who usually decides delivery times and customer updates?', o: ['The dispatcher or driver manager', 'The night coordinator on shift', 'The repair shop or road service vendor', 'The safety on-call contact'], a: 0, e: 'Dispatch (the dispatcher or driver manager) owns load plans and customer contact. You give them the facts early, such as the repair ETA. Shops fix trucks and the safety on-call handles safety questions; neither sets delivery times.' },
            { t: 'scenario', q: 'A vendor asks you to approve more work than your limit allows. Who do you contact?', o: ['The maintenance on-call contact', 'The safety on-call contact', 'The driver\'s dispatcher or driver manager', 'The customer receiving the load'], a: 0, e: 'Spending above your limit goes to the maintenance on-call contact, with the quote, the reason and the ETA. Safety on-call handles safety questions, dispatch handles loads, and a customer never approves repairs on your trucks.' },
            { t: 'wwyd', q: 'A driver says they are fine after a minor crash and asks you to keep it quiet. You:', o: ['Report it to safety, as procedure says', 'Agree, since nobody was hurt in the crash', 'Tell just the dispatcher in the morning', 'Wait to see whether there is any damage'], a: 0, e: 'Every crash goes to safety, however small: safety decides what reports and tests apply, and some have time limits. Keeping it quiet, telling only dispatch in the morning or waiting for damage to show all lose that time.' },
            { t: 'wwyd', q: 'The maintenance on-call manager doesn\'t answer and a $900 tow is waiting. You:', o: ['Text, wait the set time, then call the backup', 'Approve it, since nobody answered your call', 'Tell the driver to drive to the next exit', 'Leave it until the manager calls back'], a: 0, e: 'Waiting is not deciding. Keep the driver safe, follow the escalation steps in your procedure and record each try. You don\'t approve above your limit because a phone was off.' },
            { t: 'scenario', q: 'A caller says they are a new manager and asks for a fuel code. They aren\'t in the directory. What do you do?', o: ['Check with your on-call manager first', 'Give the code, since managers may ask', 'Call them back on the number they gave', 'Give the code but write it in the note'], a: 0, e: 'Codes go only to verified people. Calling back on a number the caller gives proves nothing, so check through your on-call manager and the driver directly.' }
          ],
          takeaways: ['Know who decides what before you promise anything.', 'Maintenance on-call: repairs, tows, money. Safety on-call: crashes, inspections, driver fitness. Dispatch: deliveries.', '911 first in an emergency.', 'Two-line summary: who and where, what happened, what you need.', 'Nobody answering is not a yes: follow the chain and record every try.', 'Verify new voices that ask for codes, money or load changes.'],
          tips: ['Save tonight\'s on-call names and numbers somewhere you can see them without searching.', 'Write the two-line summary before you dial.', 'Call vendors and managers back on the number in your list, not the one that called you.'],
          mistakes: ['Telling a driver "yes, go ahead" on something only a team leader can approve.', 'Calling one person and giving up when they don\'t answer.', 'Waking a manager with a story instead of a summary and a question.', 'Trusting a confident voice because it knows a manager\'s name.']
        }
      ]
    },
    /* ---------------- M3 ---------------- */
    {
      id: 'm3', title: 'Your Shift, Hour by Hour', summary: 'Starting, working and ending a shift.',
      lessons: [
        {
          id: 'l1', title: 'Starting the Shift', minutes: 11,
          objectives: ['Read the incoming handover and spot what needs action', 'Check open cases and promised call-backs', 'Prepare your contacts and tools before the first call'],
          body: [
            `The first 15 minutes of a shift decide how the rest goes. You start by learning what is already happening.`,
            { ol: ['Read the handover from the day team or the previous night coordinator', 'List every **open case** (a problem not yet finished) and its next step', 'Note every **promised call-back** and its time ("driver will call at 23:30 when the shop opens")', 'Check tonight\'s on-call contacts and any changes', 'Check weather and road warnings on the main routes', 'Open your systems and check you can sign in to each'] },
            { h: 'What a good handover tells you' },
            { table: { head: ['Item', 'Example'], rows: [
              ['Trucks down (not able to run)', 'T-221 at Smith Diesel, waiting on a part, ETA tomorrow 10:00'],
              ['Waiting for a vendor', 'TR-610 tire service ordered 20:40, ETA 23:00, driver 52 waiting'],
              ['Promised call-backs', 'Call driver 88 at 23:30 with the shop\'s answer'],
              ['Decisions already made', 'Team leader approved tow up to $900 for T-118'],
              ['Watch items', 'Snow expected on I-80 in Wyoming after midnight']
            ] } },
            { callout: { kind: 'tip', title: 'Ask before they leave', text: 'If anything in the handover is unclear, ask the person handing over before they go home. Ten seconds now saves an hour at 03:00.' } },
            `**Go deeper:** writing the handover at the other end of the shift is taught in [The Morning Handoff](#/lesson/afterhours/m5/l2).`
          ],
          example: { title: 'The promise nobody kept', text: 'A day coordinator told a driver "night shift will call you at 23:00 when the shop confirms." It wasn\'t in the handover. The driver waited, called at midnight, angry. The next night the coordinator started each shift by listing every promised call-back with a time, and set a reminder for each.' },
          practical: { title: 'What needs you first?', blocks: [
            { exercise: { type: 'choose', prompt: 'It is 22:05 and you have just read the handover. Which item needs your attention first?', options: [
              { text: 'Tire service for TR-610 was due at 22:00; check whether it arrived', correct: true, why: 'A driver is waiting on the roadside and the ETA has passed.' },
              { text: 'T-221 is at a shop waiting for a part due tomorrow at 10:00', correct: false, why: 'Nothing changes tonight; follow up in the morning.' },
              { text: 'A cracked mirror on T-404 is booked for repair next week', correct: false, why: 'Already planned; no action tonight.' },
              { text: 'Snow is forecast in Wyoming after midnight; check later tonight', correct: false, why: 'Worth watching later, but no one is waiting on it now.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'What is an "open case"?', o: ['A problem that isn\'t finished yet', 'A case any coordinator is allowed to read', 'A case with an invoice still unpaid', 'A repair booked in for next week'], a: 0, e: 'Open = not finished; it has a next step.' },
            { t: 'scenario', q: 'Why list promised call-backs at the start of a shift?', o: ['So no driver is left waiting for a call', 'So the day team knows you were working', 'So the vendors are paid on time', 'So the calls can be recorded for training'], a: 0, e: 'Missed call-backs break trust fast.' },
            { t: 'wwyd', q: 'A line in the handover makes no sense to you. The day coordinator is packing up. You:', o: ['Ask now, before they leave', 'Work it out yourself later', 'Leave it for the next day shift', 'Message their personal phone at night'], a: 0, e: 'Clarify while the person is still there.' }
          ],
          takeaways: ['Read the handover, list open cases and promised call-backs.', 'Check contacts, weather and your logins before the first call.', 'Ask about unclear items before the other person leaves.'],
          tips: ['Keep a simple list for the shift: case, next step, time due.'],
          mistakes: ['Starting with the first ringing phone before knowing what is already open.']
        },
        {
          id: 'l2', title: 'Quiet Hours Are Working Hours', minutes: 10,
          objectives: ['Use quiet time to move open cases forward', 'Update ETAs before people have to ask', 'Keep records finished as you go'],
          body: [
            `Many nights have quiet stretches. Good coordinators use them; the next busy hour is easier because of it.`,
            { table: { head: ['Task', 'Why it matters'], rows: [
              ['Check on vendors past their ETA', 'A driver waiting on a dark shoulder is a safety risk'],
              ['Call drivers before they call you', 'An update every 30-60 minutes (or as your procedure says) keeps them calm and informed'],
              ['Finish case notes now, not at 05:45', 'Details are fresh; the handover writes itself'],
              ['Check shops that open early for morning repairs', 'Trucks get booked in before the day team arrives'],
              ['Review your own notes for missing facts', 'Unit numbers, times and decisions are easy to miss on a busy call']
            ] } },
            { callout: { kind: 'info', title: 'Driver rest', text: 'Don\'t call a driver who is off duty and sleeping unless it can\'t wait. Drivers need their rest by law and for safety; send a message they can read when they wake.' } },
            `**Go deeper:** writing notes that stand on their own is taught in [Case Notes That Stand on Their Own](#/lesson/afterhours/m5/l1).`
          ],
          example: { title: 'The update that prevented a call', text: 'At 01:30 the road service truck for T-114 was 40 minutes late. The coordinator called the vendor (new ETA 02:15), then called the driver before he had to ask. The driver stayed in the cab with hazards on and didn\'t start walking along the highway to look for help.' },
          practical: { title: 'Good use of a quiet hour?', blocks: [
            { exercise: { type: 'classify', prompt: 'Is each activity a good use of a quiet hour?', categories: ['Good use', 'Poor use'], items: [
              { text: 'Calling a vendor whose ETA passed 20 minutes ago', answer: 'Good use', why: 'Someone may be waiting in an unsafe place.' },
              { text: 'Waking an off-duty driver to tell him nothing has changed', answer: 'Poor use', why: 'Send a message; let him rest.' },
              { text: 'Finishing the case note for a call you took an hour ago', answer: 'Good use', why: 'Details are still fresh.' },
              { text: 'Leaving all the notes for the last 15 minutes of the shift', answer: 'Poor use', why: 'Notes get rushed and facts get lost.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'A vendor is 30 minutes past their ETA. What do you do?', o: ['Call the vendor, then update the driver', 'Wait a while longer, since vendors are often late', 'Call a second vendor to come out straight away', 'Wait for the driver to call you first'], a: 0, e: 'Get a new ETA and pass it on before anyone has to ask.' },
            { t: 'scenario', q: 'When is the best time to write a case note?', o: ['During or right after the call', 'At the end of the shift, in one go', 'When the next shift asks for the details', 'Once the case is fully closed'], a: 0, e: 'Fresh details are accurate details.' },
            { t: 'wwyd', q: 'A driver is off duty and asleep. You have a small update. You:', o: ['Send a message he can read on waking', 'Call him so he knows about it straight away', 'Ask his dispatcher to call him instead', 'Wait until he calls you in the morning'], a: 0, e: 'Protect driver rest unless it can\'t wait.' }
          ],
          takeaways: ['Quiet time is for follow-ups, updates and notes.', 'Update people before they have to ask.', 'Protect drivers\' rest.'],
          tips: ['Set a timer for each ETA you are waiting on.'],
          mistakes: ['Treating quiet as finished.']
        },
        {
          id: 'l3', title: 'Ending the Shift', minutes: 9,
          objectives: ['Close or hand over every open case', 'Pass on decisions and promises clearly', 'Leave nothing only in your head'],
          body: [
            `The end of your shift is the start of someone else's. They should be able to carry on without calling you.`,
            { ol: ['Go through your shift list: every case is either **closed** or **handed over** with a next step and time', 'Check every promise made tonight is written down', 'Write which decisions were made and who made them', 'Flag anything that needs the day team first thing (a shop opening at 07:00, a safety report)', 'Walk the next person through it if they are there; answer their questions'] },
            { compare: {
              yes: { title: 'Handover line that works', items: ['"T-114: road service fixed fuel line 02:40, driver back on the road 03:05. Closed."', '"TR-610: tire shop opens 07:00, quote $480 pending approval, team leader asked to decide by 07:30."'] },
              no: { title: 'Handover line that fails', items: ['"Truck in Texas still broken."', '"Driver called again, sorted."'] }
            } },
            `**Go deeper:** the full handoff method is in [The Morning Handoff](#/lesson/afterhours/m5/l2).`
          ],
          example: { title: 'The handover that needed no phone call', text: 'At 06:00 the day coordinator read: "Three closed, two open. T-221: shop waiting for part, ETA 10:00, nothing to do before then. TR-610: tire quote $480 needs approval; maintenance team leader asked by text at 05:10, no reply yet; driver 52 parked safely, on rest until 09:00." She knew exactly what to do and didn\'t need to call anyone.' },
          practical: { title: 'Fix the handover line', blocks: [
            { exercise: { type: 'choose', prompt: 'Which handover line is ready to send?', options: [
              { text: 'T-309: amber light, safe to run per team leader 03:10; shop booked 09:00 Tulsa', correct: true, why: 'Unit, problem, decision, who, next step.' },
              { text: 'T-309 had a light on, told him it was probably fine to keep going', correct: false, why: 'No decision maker, no next step, and "probably" is a guess.' },
              { text: 'Truck with the light is sorted now, see my earlier notes', correct: false, why: 'No unit number and no detail.' },
              { text: 'Driver called about a light again, will need a call back', correct: false, why: 'Which driver, which truck, when?' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'At the end of a shift, every case should be:', o: ['Closed, or handed over with a next step', 'Closed, even if some work is still pending', 'Left for whoever answers the phone next', 'Sent to the team leader to decide on'], a: 0, e: 'Nothing is left without an owner and a next step.' },
            { t: 'scenario', q: 'What makes a handover line complete?', o: ['Unit, problem, decision, who, next step', 'The driver\'s name and personal phone number', 'A copy of each message sent tonight', 'The vendor\'s full invoice and price list'], a: 0, e: 'The next person needs facts and the next step.' },
            { t: 'wwyd', q: 'You promised a driver a call at 07:30, after your shift ends. You:', o: ['Write the promise and time in the handover', 'Call him at 07:30 from home after your shift', 'Hope he remembers to call in himself', 'Call him at 05:00 instead, even if not ready'], a: 0, e: 'Promises transfer with the handover.' }
          ],
          takeaways: ['Every case: closed or handed over with a next step.', 'Write down every promise and decision.', 'The next person shouldn\'t need to call you.'],
          tips: ['Start writing the handover an hour before the end, then update it.'],
          mistakes: ['Leaving a case "in your head" because you meant to finish it.']
        }
      ]
    },
    /* ---------------- M4 ---------------- */
    {
      id: 'm4', title: 'Tools and Permissions', summary: 'The kinds of systems you will use, and what you may do in them.',
      lessons: [
        {
          id: 'l1', title: 'The Systems on Your Desk', minutes: 12,
          objectives: ['Name the kinds of systems a night coordinator uses', 'Say what each one is for', 'Know where to find your company\'s own instructions'],
          body: [
            `Every company uses its own software. This course doesn't teach buttons or menus; it explains the **kinds** of systems you will meet and what each is for. Your company trains you on its own screens.`,
            { table: { head: ['Kind of system', 'What it does for you'], rows: [
              ['**Phone and call system**', 'Takes driver calls; may record calls or show who is calling'],
              ['**Maintenance or fleet system**', 'Holds each truck\'s details, open repairs, case notes and history'],
              ['**ELD and GPS (telematics) portal**', 'Shows where a truck is, its speed, fault codes and the driver\'s remaining hours (if your role may see them)'],
              ['**Messaging**', 'Messages to drivers\' in-cab devices, or company chat with team leaders'],
              ['**Maps**', 'Finding mile markers, truck stops, shops and road closures'],
              ['**Vendor list**', 'Approved repair shops, road service and tow companies by area'],
              ['**Desk Tools in this academy**', 'Practice versions of a call intake form, time zones and a unit converter (Practice Lab → Tools)']
            ] } },
            { callout: { kind: 'warning', title: 'Use only what you are given', text: 'Use your own sign-in, never a colleague\'s. If a system shows something you were not meant to see, tell your team leader. If you need access you don\'t have, ask; don\'t borrow.' } },
            `**Go deeper:** fleet systems used in the industry are introduced in the Software & Platforms pages (left menu). Tracking trucks with a fleet dashboard is in [Using the Fleet Dashboard](#/lesson/advanced/m7/l2).`
          ],
          example: { title: 'Three systems, one call', text: 'A driver reports a warning light. The coordinator opens the truck in the fleet system (is there an open repair already?), checks its location on the GPS map (I-35 north, mile 88, matches what the driver said) and looks up the nearest approved road service in the vendor list. All three feed one case note.' },
          practical: { title: 'Which system?', blocks: [
            { exercise: { type: 'classify', prompt: 'Which kind of system would you open first for each question?', categories: ['Fleet or maintenance system', 'ELD/GPS portal', 'Vendor list'], items: [
              { text: 'Was this truck repaired for the same problem last month?', answer: 'Fleet or maintenance system', why: 'Repair history lives there.' },
              { text: 'Where is the truck right now?', answer: 'ELD/GPS portal', why: 'Live location.' },
              { text: 'Which approved road service covers this area?', answer: 'Vendor list', why: 'Approved vendors by area.' },
              { text: 'How many driving hours does the driver have left?', answer: 'ELD/GPS portal', why: 'Hours come from the ELD, if your role may see them.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'Where would you check a truck\'s repair history?', o: ['The maintenance or fleet system', 'The phone and call recording system', 'The map application', 'The company chat channel'], a: 0, e: 'History, open repairs and notes live in the fleet system.' },
            { t: 'scenario', q: 'Why doesn\'t this course teach exact buttons and menus?', o: ['Each company uses its own systems', 'Buttons are easy to guess on the job', 'Systems look alike at most trucking companies', 'Menus are taught in the Expert level'], a: 0, e: 'Your company trains you on its own screens.' },
            { t: 'wwyd', q: 'A colleague offers you their login because yours can\'t see driver hours. You:', o: ['Decline, and ask your team leader for access', 'Use it for tonight and stop using it tomorrow', 'Use it, since you work for the same company', 'Ask the driver to read the hours out instead'], a: 0, e: 'Use only your own access; ask for what you need.' }
          ],
          takeaways: ['Know the kinds of systems and what each is for.', 'Your company teaches its own screens.', 'Your own login only; ask for access you need.'],
          tips: ['On your first shifts, write down where each piece of information lives.'],
          mistakes: ['Guessing at a screen you haven\'t been trained on during a live call.']
        },
        {
          id: 'l2', title: 'Permissions, Privacy and Payment Codes', minutes: 11,
          objectives: ['Explain why roles have different permissions', 'Protect driver and company information', 'Handle payment requests safely'],
          body: [
            `Not everyone can see or do the same things. A night coordinator may see a truck's location but not a driver's personal file; may request a repair but not approve it. That is on purpose.`,
            { table: { head: ['Information', 'Typical rule'], rows: [
              ['Driver\'s home address, personal phone, license number', 'Don\'t write in case notes or share; use the driver ID number'],
              ['Truck location and load details', 'Share only with people who need it for the job, after checking who they are'],
              ['Payment codes (for example fuel card or repair payment codes)', 'Never written in notes; given out only by people allowed to, through the approved process'],
              ['Medical or drug test information', 'Belongs to safety; not discussed on the desk']
            ] } },
            { callout: { kind: 'warning', title: 'Callers are not always who they say', text: 'Thieves call trucking companies pretending to be drivers, shops or police to get load locations or payment codes. Check who is calling using your company\'s process before you share anything.' } },
            `**Go deeper:** checking callers is taught in [Verify Before You Share](#/lesson/security/m1/l1) and protecting information in [Protecting Driver and Company Information](#/lesson/security/m1/l3). Payment approvals are covered in [Road Service Requests and Approvals](#/lesson/afterhours/m3/l2).`
          ],
          example: { title: 'The friendly "shop" call', text: 'At 03:10 a caller says he is from a tire shop working on T-214 and needs the payment code to start. T-214 has no open tire case. The coordinator says she will call the shop back on the number in the vendor list, checks the GPS (T-214 is parked at a truck stop, the driver asleep), and reports the call to her team leader. It was a scam.' },
          practical: { title: 'Share it or not?', blocks: [
            { exercise: { type: 'classify', prompt: 'Should this go in a case note?', categories: ['Fine to write', 'Keep it out'], items: [
              { text: 'Driver ID 52 and the unit number', answer: 'Fine to write', why: 'IDs identify without exposing personal data.' },
              { text: 'The driver\'s home address', answer: 'Keep it out', why: 'Personal data has no place in a case note.' },
              { text: 'The payment code given to the shop', answer: 'Keep it out', why: 'Codes are never written in notes.' },
              { text: 'The vendor\'s name, quote and ETA', answer: 'Fine to write', why: 'Facts the next person needs.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'Why do roles have different permissions?', o: ['So each person has what their job needs', 'So the night shift has less work to do on calls', 'Because the software can\'t be changed', 'So managers can check on staff quietly'], a: 0, e: 'Access follows the job, to protect people and the company.' },
            { t: 'scenario', q: 'How do you refer to a driver in a case note?', o: ['By driver ID number', 'By full name and home address', 'By personal phone number', 'By license number'], a: 0, e: 'Use IDs, not personal data.' },
            { t: 'wwyd', q: 'A caller says he is a shop working on your truck and needs a payment code now. You:', o: ['Verify him through your company\'s process', 'Give it, since the driver may be waiting for it', 'Give half of it now and the other half later', 'Ask him to email the request instead'], a: 0, e: 'Check who is calling before sharing anything.' }
          ],
          takeaways: ['Permissions match the job.', 'Use IDs, not personal data, in notes.', 'Payment codes never go in notes; verify callers first.'],
          tips: ['Call vendors back on the number in your vendor list, not the number they called from.'],
          mistakes: ['Sharing a load\'s location with an unverified caller "because he sounded genuine".']
        }
      ]
    },
    /* ---------------- M6: reporting and follow-up (placed before M5) ----------------
       Rules cited, checked against eCFR on 2026-12-10: 49 CFR 396.7 (unsafe
       operation forbidden), 390.5 (accident). Fleetio concepts (issues, work
       orders, service entries, comments) as described on fleetio.com and in the
       Software & Platforms page; no screens or menu names are reproduced. */
    {
      id: 'm6', title: 'Report It, Then Follow It', summary: 'Send reports a shop can act on, and act on the updates that come back.',
      lessons: [
        {
          id: 'l1', title: 'Reporting a Driver Issue: What the Shop Needs', minutes: 18,
          objectives: ['List the facts every issue report needs', 'Turn a driver\'s words into a report a shop can act on', 'Keep facts apart from guesses', 'Know when a report must also go to safety'],
          body: [
            `When a driver reports a problem, your report is often the only thing the road-service tech, the shop and the day team will ever see. They can't call the driver at 03:00 to ask which tire it was. **A report that answers their questions before they ask saves hours, and a vague one costs them.**`,
            { h: 'Who reads your report' },
            { accordion: [
              { title: 'Road-service tech', text: '**Needs:** exact location, which tire or part, loaded or empty, anything unsafe at the scene. **If it\'s missing:** searches the wrong stretch of road, or arrives with the wrong tire.' },
              { title: 'Shop or service writer', text: '**Needs:** the symptom in the driver\'s words, warning lights and codes, when it started, what changed. **If it\'s missing:** starts diagnosing from zero; the truck sits longer.' },
              { title: 'Day maintenance team', text: '**Needs:** what was done overnight, what was approved and by whom, what is still open. **If it\'s missing:** calls the driver and the vendor again for facts you already had.' },
              { title: 'Safety team', text: '**Needs:** injuries, crashes, inspections, a truck that must not move, hours problems. **If it\'s missing:** a deadline in the rules passes before anyone knows.' }
            ] },
            { h: 'The issue report checklist' },
            `Use the same order every time. After a few weeks you won't need the list, but you will still use the order.`,
            { ol: [
              '**Units.** Tractor and trailer numbers. "The truck" means nothing when dozens are on the road.',
              '**Where.** Road, direction and mile marker, or a full address. Is the truck somewhere safe?',
              '**What the driver sees, hears and smells**, in the driver\'s own words, in quotation marks.',
              '**Warning lights.** Color, any message on the dash, and fault codes if the driver can read them or send a photo.',
              '**When it started and what changed.** Power, temperature, noise, smoke, leaks, handling.',
              '**Can it move?** What the driver reports, and what your procedure says. A truck likely to cause a crash or a breakdown must not be driven (49 CFR 396.7), so never write "probably fine".',
              '**Load.** Loaded or empty, what it is, temperature-controlled or not, and the delivery time.',
              '**Driver.** Safe? Driving hours left?',
              '**Photos** when they help: tires, damage, the dash, a leak.',
              '**What you did and what happens next.** Vendor, quote, arrival time, who approved, when you will check in.'
            ] },
            { callout: { kind: 'tip', title: 'Quote the driver, then add your own line', text: 'Write what the driver said in quotes: "grinding noise when I brake". Don\'t turn it into a diagnosis such as "brakes failing": you can\'t know that, and the shop will read it as fact. If you add your own view, label it: "Coordinator: driver sounded unsure whether the noise is the brakes or the wheel."' } },
            { h: 'The same issue, reported two ways' },
            { tabs: [
              { label: 'Weak report', body: [
                { msg: { kind: 'bad', title: 'Issue report', text: 'T-2210 CEL on. Driver says running rough. Pls check.' } },
                { ul: ['No trailer, no location, no time.', '"Running rough" without the driver\'s words or what changed.', 'Nothing about the load, which is frozen food due at 08:00.', 'No decision recorded: can it move, who was told, what happens next?'] }
              ] },
              { label: 'Strong report', body: [
                { msg: { kind: 'good', title: 'Issue report', text: '01:15 T-2210 / TR-6614. Loaded, frozen food, set point -10°F, due 08:00.\nLocation: I-90 eastbound, truck stop at exit 78, parked safely.\nDriver: "Check engine light came on about 00:50, and it\'s losing power on the hills." Amber light; dash also shows a power-reduced message. No smoke, temperatures normal, no leaks. Driver sent a photo of the dash with the fault code.\nDriver OK, about 6 h driving left. Reefer running normally.\nAction: per procedure the truck stays parked until diagnosed. Mobile tech from the vendor list, arrival about 02:30, quote $185 (inside my $500 limit, approved). Dispatch told the delivery may be late. Check-in 02:45.' } },
                { p: 'Anyone can pick this up and act, without calling the driver again.' }
              ] }
            ] },
            { h: 'When a report also goes to safety' },
            `Some reports go to the safety team straight away, whatever the hour, through the route your procedure names:`,
            { ul: [
              '**Any injury**, or a crash that may be an "accident" under 49 CFR 390.5: someone killed, someone treated away from the scene, or a vehicle towed away because it can\'t be driven.',
              '**A roadside inspection**, especially one that puts the driver or the truck out of service.',
              '**A truck that must not move** because of brakes, steering, tires, lights at night or a leak.',
              '**An hours problem:** a driver who will run out of hours before reaching a safe place.',
              '**Anything involving hazardous materials.**'
            ] },
            `**Practise reporting:** [Trailer blowout on the interstate](#/scenarios/msah-tire-blowout), [Light and losing power](#/scenarios/msah-cel-derate), [Deer strike with a leak](#/scenarios/msah-deer-leak) and [Slid into the ditch](#/scenarios/msah-win-ditch) in the Scenario Simulator. **Practise with sound:** take a real-sounding call in the [Call Desk](#/calldesk/tire-blowout).`,
            `**Go deeper:** [Gathering Everything in One Call](#/lesson/afterhours/m2/l2), [Case Notes That Stand on Their Own](#/lesson/afterhours/m5/l1), and issues and work orders in the [Fleetio](#/software/fleetio) page.`
          ],
          example: { title: 'A tire report the vendor could act on', text: '"T-1918 / TR-5520, I-80 WB MM 212, right shoulder, flashers and triangles out. Trailer right rear axle, outer tire shredded, wheel looks undamaged, no smoke. Loaded, paper, 38,000 lb. Tire size on the sidewall: driver sent a photo." The vendor brought the right tire on the first trip, and the truck was rolling 70 minutes after the call.' },
          practical: { title: 'Build a report a shop can use', blocks: [
            { h: '1. Fact, or guess?' },
            { exercise: { type: 'classify', prompt: 'For each line, decide whether it belongs in your report as written, or is a guess you should ask about or leave out.', categories: ['Fact to report', 'Guess: ask or leave out'], items: [
              { text: 'Driver: "grinding noise when I brake"', answer: 'Fact to report', why: 'The driver\'s own words, quoted.' },
              { text: 'Brakes are failing', answer: 'Guess: ask or leave out', why: 'A diagnosis nobody has made. Quote the driver instead.' },
              { text: 'Amber light on the dash, message says CHECK ENGINE', answer: 'Fact to report', why: 'Color and wording are exactly what the shop needs.' },
              { text: 'Probably just a bad sensor', answer: 'Guess: ask or leave out', why: 'Guesses lead the shop the wrong way and can make an unsafe truck sound safe.' },
              { text: 'Losing power on hills since about 00:50', answer: 'Fact to report', why: 'What changed and when.' },
              { text: 'Truck is fine to drive', answer: 'Guess: ask or leave out', why: 'Whether it may move is a decision, made under your procedure, not a fact you write down on a hunch.' }
            ] } },
            { h: '2. Hear the facts' },
            { exercise: { type: 'extract', sourceLabel: 'What the driver said', source: 'Hey, it\'s T-2210, I\'m pulling the reefer, TR-6614. So the check engine light came on maybe 12:50, it\'s amber, and now it says something about reduced power. I\'m at the truck stop at exit 78 on 90 eastbound. Load is frozen, set at minus ten, it\'s due at 8 in the morning. No smoke or anything.', fields: [
              { label: 'Trailer unit number', accept: ['TR-6614', 'TR6614', 'tr-6614', '6614'] },
              { label: 'Exit number', accept: ['78', 'exit 78'] },
              { label: 'Color of the warning light', accept: ['amber', 'yellow', 'orange'] },
              { label: 'Reefer set point (°F)', accept: ['-10', 'minus 10', 'minus ten', '-10°F', '-10 f'] }
            ] } },
            { h: '3. What the vendor needs' },
            { exercise: { type: 'multi', prompt: 'A road-service vendor is about to drive out to a flat trailer tire. Which facts should your report give them? Select all that apply.', options: [
              { text: 'Highway, direction and mile marker', correct: true, why: 'Without it the tech searches the road.' },
              { text: 'Which axle and side, and inner or outer tire', correct: true, why: 'Decides what the tech brings and where to work.' },
              { text: 'Tire size from the sidewall, or a photo of it', correct: true, why: 'The right tire on the first trip.' },
              { text: 'The driver\'s home address', correct: false, why: 'Personal data the vendor doesn\'t need. Never share it.' },
              { text: 'Loaded or empty', correct: true, why: 'Affects the equipment needed to lift and change it safely.' },
              { text: 'The company\'s payment code', correct: false, why: 'Payment details go through the channel your procedure names, never in a report or case note.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'A driver says, "It\'s making a grinding noise when I brake." What goes in your report?', o: ['The driver\'s words, in quotes', '"Brakes failing"', '"Brake noise, probably pads"', '"Minor brake issue"'], a: 0, e: 'Quote the driver. "Brakes failing" or "probably pads" is a diagnosis nobody has made, and the shop may read it as fact. Your report records what was seen and heard; the tech decides what it means.' },
            { t: 'mc', q: 'Which detail most helps a road-service tech find the truck?', o: ['Highway, direction and mile marker', 'The name of the nearest town', '"Past the big truck stop"', 'The time the driver stopped'], a: 0, e: 'Road, direction and mile marker (or a GPS pin or full address) is the minimum to find a truck. A town name or a landmark can cover miles of road.' },
            { t: 'scenario', q: 'A driver reports a warning light and asks, "It\'s probably fine, right?" What do you write about whether the truck can move?', o: ['What your procedure decides, not "probably fine"', '"Probably fine" since the driver thinks so', 'Nothing until the shop opens', '"Fine to drive", to reassure the driver'], a: 0, e: 'A truck likely to cause a crash or a breakdown must not be driven (49 CFR 396.7). Whether it may move is decided under your procedure, and the report records that decision and who made it. "Probably fine" is a guess that can put a driver on the road in an unsafe truck.' },
            { t: 'scenario', q: 'At 02:00 a driver reports a scrape at a customer\'s dock. Nobody is hurt and the truck drives normally. Where does the report go?', o: ['Into the case note, flagged per procedure', 'Straight to 911', 'To the on-call manager by phone at once', 'Nowhere, since nobody was hurt'], a: 0, e: 'With no injury and no tow it is not an "accident" under 49 CFR 390.5, so it doesn\'t need a call at 02:00. Your procedure still wants it recorded, usually with photos, and flagged for safety to review in the morning.' }
          ],
          takeaways: ['Your report is often the only thing the shop, vendor and day team will see.', 'Same order every time: units, where, what, lights, when, can it move, load, driver, photos, next steps.', 'Quote the driver; label your own view; never write a guess as a fact.', 'Injuries, possible accidents, inspections, trucks that must not move and hours problems also go to safety, at once.'],
          tips: ['Ask for a photo of the dash and the tire sidewall: it removes most guessing.', 'Read your report back as if you were the shop at 07:00. Could you act on it without calling anyone?'],
          mistakes: ['Writing "the truck" instead of the unit numbers.', 'Turning the driver\'s words into a diagnosis.', 'Leaving out the load and delivery time on a temperature-controlled trailer.', 'Writing "fine to drive" without a decision behind it.']
        },
        {
          id: 'l2', title: 'When the Work Order Changes: Updates and Comments', minutes: 18,
          objectives: ['Spot what an update changes: price, time, scope or status', 'Decide who must hear about it and what you may approve', 'Write a comment back that the next person can act on', 'Know which updates can\'t wait for morning'],
          body: [
            `Reporting an issue opens a case; it doesn't close it. Overnight, the shop or vendor adds to the **work order**: a new price, a later finish time, a part that isn't in stock, a second problem they found. In maintenance software such as Fleetio, an update can show up as a **status change**, a **new line** on the work order, or a **comment**. Your job is to notice it, understand what changed, and make sure the right person acts.`,
            { note: 'This course doesn\'t teach any program\'s exact screens. Your company shows you where updates appear, who is notified and what you may change. The examples below use a simplified practice layout.' },
            { h: 'Four things an update can change' },
            { accordion: [
              { title: 'Price', text: '**Example:** "Wheel seal is leaking too. Adding $380, total $1,020." **What you do:** check the new total against your limit. Over it: call the person your procedure names before the vendor goes ahead. Within it: approve and record it.' },
              { title: 'Time', text: '**Example:** "Part arrives 14:00, truck ready about 17:00." **What you do:** tell dispatch (the delivery may need to move) and the driver (rest, hours, a hotel if your procedure allows). Record the new time.' },
              { title: 'Scope or safety', text: '**Example:** "Brake drum is cracked. Truck must not leave the shop." **What you do:** the truck stays down (49 CFR 396.7). Tell the on-call manager or safety per procedure, and dispatch so they can re-plan the load.' },
              { title: 'Status', text: '**Example:** "Repair complete, road-tested, OK to go." **What you do:** tell the driver and dispatch, confirm the truck is moving, record it, and make sure the work order is closed by whoever your procedure names.' }
            ] },
            { flow: ['Read the update', 'What changed?', 'Who must know?', 'Can I approve it?', 'Act', 'Comment back'], hl: [1] },
            { h: 'A night of updates on one work order' },
            { dialog: [
              ['note', '23:58 · Work order opened for T-1918 / TR-5520: trailer tire, road service, $640 approved by the on-call manager.'],
              ['Vendor', '00:55 · On site. Tire is off. Wheel seal on the same hub is leaking oil. Can replace now: $380 more.'],
              ['You', '01:02 · Total would be $1,020, over my $500 limit and over what was approved. Calling the on-call manager now. Please hold the extra work.'],
              ['You', '01:09 · Extra $380 for the wheel seal approved by the on-call manager (call 01:06). New total $1,020. Please go ahead; send the finish time.'],
              ['Vendor', '01:40 · Done. Tire and seal replaced, road-tested. Truck released.'],
              ['You', '01:44 · Driver told and rolling at 01:43. Dispatch told: new arrival about 07:40, customer informed by dispatch. Left open for the day team to attach the invoice.']
            ] },
            { h: 'Writing a comment back' },
            { compare: {
              yes: { title: 'A good comment', items: ['Starts with the time', 'Says what you decided, or who decided it and when', 'Gives the new total, time or status in numbers', 'Says who you told', 'Asks a clear question with a deadline if you need something'] },
              no: { title: 'Avoid', items: ['"ok", "thx", "noted"', 'Approving inside a comment without saying who approved', 'Payment card numbers or codes', 'Personal details about the driver', 'Opinions about the vendor or the driver'] }
            } },
            { callout: { kind: 'warning', title: 'No update is also an update', text: 'If the vendor said "arrival 01:05" and it is 01:20 with nothing in the work order, don\'t wait. Call the vendor, then the driver, and comment what you learned. A silent work order at night usually means a driver waiting in the dark.' } },
            { h: 'Updates that can\'t wait for morning' },
            { ul: [
              '**A safety finding:** the truck must not move, a leak, brakes, tires, lights needed for night driving.',
              '**A price over your limit** while the vendor waits on site.',
              '**A new time** that breaks a delivery or the driver\'s hours.',
              '**Driver welfare:** a driver stuck without heat, food or a safe place to rest, especially in winter.'
            ] },
            `Everything else (a part due tomorrow, an invoice to attach, a warranty question) goes in your handover for the day team.`,
            `**Practise updates:** [The road-service update](#/scenarios/msah-tire-update) and [Same light, after the repair](#/scenarios/msah-cel-repeat) in the Scenario Simulator, or hear the updates arrive in the [Call Desk](#/calldesk).`,
            `**Go deeper:** [Road Service Requests and Approvals](#/lesson/afterhours/m3/l2), [The Morning Handoff](#/lesson/afterhours/m5/l2), and work orders in the [Fleetio](#/software/fleetio) page.`
          ],
          example: { title: 'The update nobody read', text: 'At 03:10 a shop added a comment: "Air leak found in the trailer brake chamber, trailer must not move." The night coordinator was busy on another call and didn\'t see it. At 05:00 the driver, told earlier that the repair was "just a tire", hooked up and left. A roadside inspector found the leak two hours later and put the trailer out of service. Checking open work orders every hour, and after every call, would have caught it.' },
          practical: { title: 'Act on the updates', blocks: [
            { h: '1. Now, or in the handover?' },
            { exercise: { type: 'classify', prompt: 'Your limit is $500. For each work-order update, decide whether it needs action tonight or goes in the morning handover.', categories: ['Act tonight', 'Morning handover'], items: [
              { text: '"Found a cracked brake drum. Truck must not leave."', answer: 'Act tonight', why: 'A safety finding: the truck stays down and people must know now.' },
              { text: '"Invoice attached for last night\'s tow."', answer: 'Morning handover', why: 'Paperwork for the day team.' },
              { text: '"Extra $420 for a wheel seal, tech waiting on site. Total $1,060."', answer: 'Act tonight', why: 'Over your limit with the tech on site: call the person your procedure names now.' },
              { text: '"Part arrives tomorrow at 10:00. Truck already parked at the shop, driver at home."', answer: 'Morning handover', why: 'Nothing changes tonight and nobody is waiting.' },
              { text: '"Repair will take until 09:00." The load is due at 06:00.', answer: 'Act tonight', why: 'Dispatch needs to know now to move the delivery or send another truck.' },
              { text: '"Warranty may cover this, please check."', answer: 'Morning handover', why: 'A day-team task, with the details in your handover.' }
            ] } },
            { h: '2. Pick the comment' },
            { exercise: { type: 'choose', prompt: 'The vendor comments: "Second tire on the same axle is cut. Replace both? $310 more, total $950." The on-call manager approves on the phone at 02:15. Which comment do you add?', options: [
              { text: '02:17 Second tire approved by the on-call manager (call 02:15). New total $950. Please replace both and send the finish time. Driver told.', correct: true, why: 'Time, who approved and when, the new total, the instruction and who was told: the day team needs nothing else.' },
              { text: 'ok go ahead', correct: false, why: 'No time, no total, no record of who approved spending above your limit.' },
              { text: 'Approved. Charge it to code 4471-22.', correct: false, why: 'Says nothing about who approved it, and payment codes never go in a comment.' },
              { text: 'Why are both tires bad? This vendor always finds extra work.', correct: false, why: 'Opinions about the vendor don\'t belong in the record and don\'t move the repair forward.' }
            ] } },
            { h: '3. In order' },
            { exercise: { type: 'order', prompt: 'A work-order comment says: "Brake chamber leaking, trailer must not move." Put your steps in order.', items: ['Read it and confirm what changed: a safety finding', 'Tell the driver the trailer must not move', 'Call the on-call manager or safety, per procedure', 'Tell dispatch so they can re-plan the load', 'Comment back: time, who was told, what happens next'] } }
          ] },
          check: [
            { t: 'scenario', q: 'At 01:00 the vendor comments: "Extra $300 needed, total $800." Your limit is $500 and the tech is waiting. You:', o: ['Call the person your procedure names before approving', 'Approve it, since the tech is waiting', 'Leave it for the day team at 08:00', 'Tell the vendor to do half the work'], a: 0, e: 'The new total is over your limit, so the decision goes up, now, because the tech and the driver are waiting. Then comment who approved it and when. Approving it yourself breaks your authority; waiting until 08:00 leaves a truck and a driver stuck all night.' },
            { t: 'mc', q: 'Which comment would the day team find most useful?', o: ['"03:12 Part ETA now 14:00. Dispatch told 03:15; delivery moved."', '"Noted, thanks, will keep an eye on it overnight"', '"Part is late again, typical for this shop"', '"See phone call with the vendor earlier tonight"'], a: 0, e: 'A useful comment has the time, what changed, and who was told. "Noted" and "see phone call" force someone to chase the facts again; opinions add nothing.' },
            { t: 'scenario', q: 'A vendor promised an arrival at 01:05. At 01:25 there is nothing new on the work order. You:', o: ['Call the vendor, then the driver, then comment', 'Wait: no news is good news', 'Open a second work order with another vendor', 'Note it for the morning handover'], a: 0, e: 'A missed time with no update usually means a driver still waiting. Find out, tell the driver, and record what you learned. A second vendor may be the answer, but only after you know what happened to the first, and with the approval your procedure needs.' },
            { t: 'scenario', q: 'The shop comments that a trailer has a brake problem and has to stay parked. The driver wants to leave anyway. What applies?', o: ['It stays: unsafe trucks must not be driven', 'The driver decides, since the driver is there', 'It may leave if it is driven slowly', 'It may leave if the load is urgent'], a: 0, e: 'A vehicle must not be operated in a condition likely to cause an accident or a breakdown (49 CFR 396.7). Tell the driver it must not move, tell the person your procedure names, and record it. An urgent load is dispatch\'s problem to solve another way.' }
          ],
          takeaways: ['An update changes price, time, scope or status. Name which one first.', 'Over your limit: call before the vendor goes ahead. Within it: approve and record.', 'Safety findings, money with a tech waiting, broken deliveries and driver welfare can\'t wait for morning.', 'Comment back with the time, the decision, who decided, the numbers and who you told.', 'A missed time with no update is an update: chase it.'],
          tips: ['Check open work orders every hour and after every call, not only when a notification arrives.', 'Keep your limit and the on-call contact on a card next to your phone.'],
          mistakes: ['Reading an update and acting on it, but not commenting back.', 'Approving extra work above your limit because the tech is waiting.', 'Missing a safety comment because you only check notifications.', 'Putting payment codes or personal details in a comment.']
        }
      ]
    },
    /* ---------------- M5 ---------------- */
    {
      id: 'm5', title: 'Your First 30 Days', summary: 'A plan for learning the job, and where each topic goes deeper.',
      lessons: [
        {
          id: 'l1', title: 'A 30-Day Learning Plan', minutes: 12,
          objectives: ['Follow a week-by-week plan for your first month', 'Know which standalone lessons to take and when', 'Know when you are ready to work alone'],
          body: [
            `You won't learn this job in one course. This plan joins your training here with real shifts. Your team leader may change it; follow theirs.`,
            { table: { head: ['Week', 'On shift', 'In this academy'], rows: [
              ['**1**', 'Listen in on calls (shadowing); read handovers; learn the systems', 'Finish this level, then two After-Hours lessons'],
              ['**2**', 'Take simple calls with a coach listening', 'After-Hours Beginner modules 3 to 5, and two Maintenance lessons'],
              ['**3**', 'Take most calls; your coach checks your notes', 'Two Safety lessons and Security Beginner module 1'],
              ['**4**', 'Work a shift with a coach on call, not beside you', 'This level\'s final exam, then this department\'s Advanced level']
            ] } },
            `**Week 1 lessons:** [Safety First on Every Call](#/lesson/afterhours/m2/l1) and [Gathering Everything in One Call](#/lesson/afterhours/m2/l2).`,
            `**Week 2 lessons:** [Reading the Dashboard](#/lesson/beginner/m3/l3) and [Breakdowns, Safety-Critical Issues and Stop Decisions](#/lesson/beginner/m5/l1).`,
            `**Week 3 lessons:** [When a Crash Happens](#/lesson/safety/m5/l1), [Roadside Inspections and Out-of-Service Orders](#/lesson/safety/m4/l2) and [Verify Before You Share](#/lesson/security/m1/l1).`,
            { h: 'Ready to work alone?' },
            { ul: ['You ask the three questions without thinking about it', 'Your case notes need no follow-up questions', 'You know who to call for each kind of problem', 'You have handled at least one crash, one breakdown and one vendor delay with a coach', 'Your team leader signs you off'] },
            { callout: { kind: 'tip', title: 'Keep a learning log', text: 'After each shift, write one thing you learned and one question. Bring the questions to your coach.' } }
          ],
          example: { title: 'Week three', text: 'By week three a new coordinator was taking most calls. Her coach noticed she still forgot to ask whether trucks were loaded. They added "loaded?" to her call card, she took the Gathering Everything in One Call lesson again, and by the end of the week it was a habit.' },
          practical: { title: 'Order the first month', blocks: [
            { exercise: { type: 'order', prompt: 'Put the steps of your first month in order.', items: ['Shadow calls and learn the systems', 'Take simple calls with a coach listening', 'Take most calls while the coach checks your notes', 'Work a shift with the coach on call', 'Be signed off to work alone'] } }
          ] },
          check: [
            { t: 'scenario', q: 'What does "shadowing" mean?', o: ['Listening in while an experienced person works', 'Working a night shift alone, before any training', 'Checking a colleague\'s notes in secret', 'Following a truck on the GPS map'], a: 0, e: 'You learn by watching and listening first.' },
            { t: 'scenario', q: 'Who decides when you are ready to work alone?', o: ['Your team leader, after the plan', 'You, as soon as you feel confident', 'The drivers you have helped so far', 'The last person to hand over to you'], a: 0, e: 'Sign-off comes from your team leader.' },
            { t: 'wwyd', q: 'In week three you keep forgetting one question on calls. You:', o: ['Add it to your call card and practice it', 'Leave it for your coach to spot in your notes', 'Skip it when calls are busy', 'Ask drivers to remind you of it'], a: 0, e: 'Small tools build habits.' }
          ],
          takeaways: ['Shadow, take simple calls, take most calls, work with a coach on call.', 'Use the linked lessons each week.', 'Your team leader signs you off.'],
          tips: ['Bookmark the lessons you open most often.'],
          mistakes: ['Rushing to work alone before handling a crash and a breakdown with a coach.']
        }
      ]
    }
  ],
  final: { id: 'msah-final', kind: 'exam', title: 'Final: Your First Night', minutes: 15 }
};
TRACKS.push(MSAH);
