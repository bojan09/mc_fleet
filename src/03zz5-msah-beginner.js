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
              { text: 'The driver who wanted to drive past the hours limit, and that dispatch took the decision', correct: true, why: 'Hours issues go to the day team so safety can follow up.' },
              { text: 'Drivers who called with quick questions already answered', correct: false, why: 'Answered questions aren\'t cases; the day team has nothing to do.' }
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
              ['**Fifth wheel**', 'The flat, round coupling plate on the back of the tractor. Jaws inside it lock onto a pin under the front of the trailer (the [[Kingpin|kingpin]]); if they don\'t lock, the trailer can come loose']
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
              { text: 'Reefer', answer: 'The truck', why: 'A reefer is a refrigerated trailer.' },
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
              { text: 'It is -20°F and the truck won\'t restart', correct: true, why: 'Now it is a danger question: a driver without heat in extreme cold.' },
              { text: 'The driver would like a hotel instead of the sleeper', correct: false, why: 'Worth arranging, but it doesn\'t make the repair urgent.' }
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
            { t: 'scenario', q: 'A driver backed into a pole at a customer. Nobody hurt; the repair can wait. What still needs doing tonight?', o: ['Reporting it to safety, per procedure', 'Ordering the replacement parts tonight', 'Booking the truck into a shop tonight', 'Calling the customer\'s insurer tonight'], a: 0, e: 'The repair can wait, but the damage report shouldn\'t. Many companies want any damage, even minor, reported to safety the same night, while the details are fresh and the customer site is known. Parts and shop bookings can wait until morning. Calling the customer\'s insurer isn\'t yours to do; safety decides who is contacted.' },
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
              { text: 'A caller asking you to send a load to a different address "because the customer moved"', correct: true, why: 'Load changes are a classic theft trick. Dispatch confirms with the customer through known contacts.' },
              { text: 'The on-call manager you called on the directory number', correct: false, why: 'You placed the call to a known number, so they\'re verified.' }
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
          id: 'l1', title: 'Starting the Shift', minutes: 16,
          objectives: ['Read the incoming handover and spot what needs action first', 'Build a shift list of open cases, call-backs and watch items', 'Prepare your contacts, tools and sign-ins before the first call', 'Ask the right questions before the outgoing person leaves'],
          body: [
            `The first 15 minutes of a shift decide how the rest goes. If you answer the first ringing phone before you know what is already open, you will promise things that clash with what the last shift promised, and you will miss the driver who has been waiting since 21:00. You start by learning what is already happening.`,
            { h: 'The first 15 minutes' },
            { timeline: [
              { title: 'Minutes 0-5 · Read the handover', text: 'Read it all once, without acting. Mark anything unclear.', owner: 'Before the outgoing person leaves' },
              { title: 'Minutes 5-8 · Ask your questions', text: 'Unclear lines, missing times, "who approved this?". Ten seconds now saves an hour at 03:00.', owner: 'Face to face or by phone' },
              { title: 'Minutes 8-11 · Build your shift list', text: 'Every open case with its next step and due time; every promised call-back; every watch item.', owner: 'Your own list' },
              { title: 'Minutes 11-13 · Check contacts', text: 'Who is on call tonight for maintenance and safety? Any changes, backups, people on leave?', owner: 'Contact list' },
              { title: 'Minutes 13-15 · Sign in and look out', text: 'Sign in to each system; check weather and road warnings on the main routes; set reminders for every due time.', owner: 'Your desk' }
            ] },
            { h: 'What a good handover tells you' },
            { table: { head: ['Item', 'Example'], rows: [
              ['Trucks down (not able to run)', 'T-221 at Smith Diesel, waiting on a part, ETA tomorrow 10:00'],
              ['Waiting for a vendor', 'TR-610 tire service ordered 20:40, ETA 23:00, driver 52 waiting'],
              ['Promised call-backs', 'Call driver 88 at 23:30 with the shop\'s answer'],
              ['Decisions already made', 'Team leader approved tow up to $900 for T-118'],
              ['Watch items', 'Snow expected on I-80 in Wyoming after midnight']
            ] } },
            { h: 'Sort it: now, tonight, morning' },
            `Read every handover line with one question: **when does this need me?** Then sort it.`,
            { compare: {
              yes: { title: 'Needs you now', items: ['A driver waiting on a roadside, especially past the vendor\'s ETA', 'A call-back promised for a time that has passed or is close', 'A decision someone is waiting for (an approval, a "can I go?")', 'Anything with a safety condition: a truck that must not move, an injured driver'] },
              no: { title: 'Can wait for its time', items: ['A truck in a shop with a part due tomorrow', 'A call-back due at 04:00 (set a reminder)', 'A repair already booked for next week', 'A weather warning for later tonight (check again at the set time)'] }
            } },
            { h: 'Your shift list' },
            `A handover is written for you; your shift list is written by you. Keep it simple: one line per item, with a time. Update it after every call.`,
            { msg: { kind: 'good', title: 'Shift list, 22:10', text: '22:15 TR-610 tire service: ETA 22:00 passed, call vendor, then driver 52\n23:30 Call driver 88 with Smith Diesel answer on T-305\n00:00 Check I-80 WY snow; trucks on route: T-412, T-509\n04:00 T-118 tow (approved to $900): confirm truck at shop\n06:00 T-221: part ETA 10:00, nothing tonight, hand over' } },
            { h: 'Ask before they leave' },
            `The person handing over knows things that never made it into the handover. Ask while they are still there.`,
            { dialog: [['You', 'For T-118, the tow is approved up to $900. Who approved it, and is there a quote yet?'], ['Day coordinator', 'Pat on maintenance, at 19:40. Quote was $780 from Valley Towing, they said by 23:00.'], ['You', 'And driver 88: what exactly did you promise?'], ['Day coordinator', 'That we\'d call by 23:30 with Smith Diesel\'s answer on whether they can do the brake job tonight.'], ['You', 'Got it. Anything you\'re worried about that isn\'t written down?'], ['Day coordinator', 'Driver 52 was pretty upset. Call them first.']] },
            { callout: { kind: 'tip', title: 'The last question', text: '"Anything you\'re worried about that isn\'t written down?" is the best question you can ask at a handover. It turns up the upset driver, the vendor who sounded unsure, the manager who asked to be called.' } },
            { h: 'When the handover is missing or thin' },
            `Sometimes there is no handover, or one line: "all quiet". Don't take it on trust. Check the open cases in the fleet system, the last few hours of messages from drivers, and the trucks stopped on the GPS map in places they shouldn't be. Then tell your team leader the handover was missing, so it gets fixed.`,
            { callout: { kind: 'warning', title: 'A missed call is an open case', text: 'If the handover or the call log shows a driver called and nobody called back, that driver is your first call, whatever else is on the list. A driver who feels ignored at night may start making their own decisions, like driving a doubtful truck to the next town.' } },
            { h: 'Practise with sound' },
            `In the Call Desk, take [a driver at -18°F whose earlier call went unanswered](#/calldesk/win-gel): you have just started your shift and the driver is already angry. Then try [a driver stranded at a closed customer](#/calldesk/ah-stranded), the kind of case a handover often leaves open.`,
            `**Go deeper:** writing the handover at the other end of the shift is taught in [The Morning Handoff](#/lesson/afterhours/m5/l2).`
          ],
          example: { title: 'The promise nobody kept', text: 'A day coordinator told a driver "night shift will call you at 23:00 when the shop confirms." It wasn\'t in the handover. The driver waited, called at midnight, angry, and had nearly decided to drive the truck to the shop with a brake warning on. The next night the coordinator started each shift by listing every promised call-back with a time, set a reminder for each, and asked "did you promise anyone anything?" at every handover.' },
          practical: { title: 'Start the shift', blocks: [
            { h: '1. What needs you first?' },
            { exercise: { type: 'choose', prompt: 'It is 22:05 and you have just read the handover. Which item needs your attention first?', options: [
              { text: 'Tire service for TR-610 was due at 22:00; check whether it arrived', correct: true, why: 'A driver is waiting on the roadside and the ETA has passed.' },
              { text: 'T-221 is at a shop waiting for a part due tomorrow at 10:00', correct: false, why: 'Nothing changes tonight; follow up in the morning.' },
              { text: 'A cracked mirror on T-404 is booked for repair next week', correct: false, why: 'Already planned; no action tonight.' },
              { text: 'Snow is forecast in Wyoming after midnight; check later tonight', correct: false, why: 'Worth watching later, but no one is waiting on it now.' }
            ] } },
            { h: '2. Read the handover' },
            { exercise: { type: 'extract', sourceLabel: 'Handover from the evening shift, 21:55', source: 'Busy evening. T-305 at Smith Diesel for air brakes, they\'re checking if they can do it tonight, I told driver 88 we\'d call by 23:30. TR-610 flat on I-29 NB MM 61, Quick Tire ordered 20:40 ETA 22:00, driver 52 waiting, pretty upset. T-118 tow approved up to $900 by Pat at 19:40, Valley Towing quote $780. T-221 waiting on a part, nothing until 10:00 tomorrow.', fields: [
              { label: 'Time you promised to call driver 88', accept: ['23:30', '2330'] },
              { label: 'Vendor ETA for TR-610', accept: ['22:00', '2200'] },
              { label: 'Tow approval limit for T-118 (dollars)', accept: ['900', '$900'] },
              { label: 'Who approved the T-118 tow', accept: ['Pat'] },
              { label: 'Truck with nothing to do tonight', accept: ['T-221', '221'] }
            ] } },
            { h: '3. Before the first call' },
            { exercise: { type: 'multi', prompt: 'Which of these belong in your first 15 minutes, before you take new calls? Select all that apply.', options: [
              { text: 'List every promised call-back with its time and set reminders', correct: true, why: 'Missed call-backs are the fastest way to lose a driver\'s trust.' },
              { text: 'Check who is on call tonight for maintenance and safety', correct: true, why: 'On-call people change; you need the right number before a crash call, not during it.' },
              { text: 'Sign in to each system and check it works', correct: true, why: 'Finding out your login has expired during a breakdown call wastes minutes you don\'t have.' },
              { text: 'Re-read all of last week\'s closed cases', correct: false, why: 'Useful for learning on a quiet night, not in the first 15 minutes.' },
              { text: 'Check weather and road warnings on the main routes', correct: true, why: 'Snow, closures and storms tell you which trucks may call later.' },
              { text: 'Call every driver on the road to say you\'re on shift', correct: false, why: 'Many are resting. Call the ones waiting on you; message others only if your procedure asks.' }
            ] } },
            { h: '4. In what order?' },
            { exercise: { type: 'order', prompt: 'Put the start-of-shift steps in order.', items: ['Read the whole handover once', 'Ask the outgoing person about anything unclear', 'Build your shift list with times', 'Check tonight\'s on-call contacts', 'Sign in and check weather and roads', 'Make your first call: the most urgent item on the list'] } }
          ] },
          check: [
            { t: 'scenario', q: 'What is an "open case"?', o: ['A problem that isn\'t finished yet', 'A case any coordinator is allowed to read', 'A case with an invoice still unpaid', 'A repair booked in for next week'], a: 0, e: 'An open case is a problem that isn\'t finished: it still has a next step. Who can read it, an unpaid invoice or a repair booked for next week describe other things.' },
            { t: 'scenario', q: 'Why list promised call-backs at the start of a shift?', o: ['So no driver is left waiting for a call', 'So the day team knows you were working', 'So the vendors are paid on time', 'So the calls can be recorded for training'], a: 0, e: 'A driver waiting for a promised call loses trust fast, so the list makes sure every promise is kept. It isn\'t there to prove you worked, to pay vendors or for training recordings.' },
            { t: 'wwyd', q: 'A line in the handover makes no sense to you. The day coordinator is packing up. You:', o: ['Ask now, before they leave', 'Work it out yourself later', 'Leave it for the next day shift', 'Message their personal phone at night'], a: 0, e: 'Ask now, while the person who wrote it is still there. Working it out later is a guess, leaving it passes the problem on, and messaging someone\'s personal phone at night isn\'t the way.' },
            { t: 'scenario', q: 'The call log shows a driver called at 21:40 and nobody called back. Your shift starts at 22:00. When do you call?', o: ['First, before the other items', 'After you have built your shift list', 'When the driver calls again', 'At the next planned check-in time'], a: 0, e: 'A missed call is an open case, and the driver may already be deciding alone. Call first. Building your list can wait two minutes; waiting for the driver to call again leaves them feeling ignored.' },
            { t: 'wwyd', q: 'The handover says only "all quiet". You:', o: ['Check open cases, messages and the map', 'Accept it and wait for the first call', 'Call the day coordinator at home to ask', 'Write "all quiet" in your own handover'], a: 0, e: 'A thin handover isn\'t proof of a quiet night. Check the open cases, recent driver messages and stopped trucks yourself, then tell your team leader the handover was missing. Calling someone at home is a last resort for a real gap, not a first step.' }
          ],
          takeaways: ['Read the handover before you take the first call.', 'Sort every line: needs you now, or can wait for its time.', 'Build your own shift list with times, and set reminders.', 'Ask before they leave, including "anything you\'re worried about that isn\'t written down?"', 'A missed call is an open case: call that driver first.'],
          tips: ['Keep a simple list for the shift: case, next step, time due.', 'Set a phone or desk reminder for every promised time, five minutes early.', 'Check the on-call list every shift, even when you think you know it.'],
          mistakes: ['Starting with the first ringing phone before knowing what is already open.', 'Trusting "all quiet" without checking.', 'Letting the outgoing person leave before your questions are answered.', 'Keeping the shift list in your head.']
        },
        {
          id: 'l2', title: 'Quiet Hours Are Working Hours', minutes: 15,
          objectives: ['Use quiet time to move open cases forward', 'Update drivers and dispatch before they have to ask', 'Chase a late vendor and decide when to try another', 'Keep records finished as you go, and protect drivers\' rest'],
          body: [
            `Many nights have quiet stretches, often between 02:00 and 04:00. Good coordinators use them: the next busy hour is easier because of it. A quiet phone doesn't mean nothing is happening; it means nobody is asking yet.`,
            { h: 'Five jobs for a quiet hour' },
            { accordion: [
              { title: '1. Check on vendors past their ETA', text: 'A driver waiting on a dark shoulder is a safety risk, and every minute past the ETA they wonder whether anyone is coming. Call the vendor for a new ETA, then pass it on.' },
              { title: '2. Call drivers before they call you', text: 'An update every 30-60 minutes (or as your procedure says) keeps a waiting driver calm and stops them making their own plans, like walking along the highway or driving a doubtful truck.' },
              { title: '3. Finish case notes now, not at 05:45', text: 'Details are fresh: the unit numbers, the quotes, who approved what at which time. Notes finished as you go make the handover write itself.' },
              { title: '4. Set up the morning', text: 'Check which shops open early, line up repairs for trucks that are down, and prepare the questions the day team will need answered first.' },
              { title: '5. Review your own notes', text: 'Unit numbers, times and decisions are easy to miss on a busy call. Read each open case as if you were the day coordinator: could you act on it without calling anyone?' }
            ] },
            { h: 'Chasing a late vendor' },
            `Vendors run late for real reasons: another job ran long, a part wasn't on the truck, the road is closed. Your job is to find out, set a new time, and decide whether waiting is still the right plan.`,
            { dialog: [['You', 'Hi, it\'s the night desk for the company, calling about T-114 on I-35 northbound, mile 88. You gave us an ETA of 01:30. Where is your tech?'], ['Vendor', 'Yeah, sorry, he got held up on a job in town. He\'s leaving now.'], ['You', 'What\'s the new ETA?'], ['Vendor', 'Forty-five minutes. 02:15.'], ['You', 'Thanks. If that changes by more than 15 minutes, please call me on this number. The driver is on the shoulder with flashers on.'], ['note', 'The coordinator writes the new ETA in the case note, sets a reminder for 02:15, and calls the driver straight away.']] },
            { callout: { kind: 'info', title: 'When to try another vendor', text: 'If a vendor has slipped twice, can\'t give a firm time, or the driver is somewhere unsafe, ask your procedure and your on-call manager whether to call a second vendor. Calling two vendors without telling either can mean paying two call-out fees.' } },
            { h: 'Update before they ask' },
            `A two-line update takes 30 seconds and saves a ten-minute angry call later. Tell the driver what changed, the new time, and what to do meanwhile.`,
            { compare: {
              yes: { title: 'A useful update', items: ['"Road service is running late: new ETA 02:15. Stay in the cab with flashers on. I\'ll call again at 02:20 if they\'re not there."', '"Shop says the part arrives at 07:00, so no repair tonight. Get your rest; I\'ve told dispatch the delivery will be late."'] },
              no: { title: 'Not an update', items: ['"Still waiting."', '"They should be there soon, I think."'] }
            } },
            `Dispatch needs updates too: a repair that slips can make a delivery late. Tell them when the ETA moves, not when the customer calls them.`,
            { h: 'Protect the driver\'s rest' },
            { callout: { kind: 'info', title: 'Driver rest', text: 'Don\'t call a driver who is off duty and sleeping unless it can\'t wait. Drivers need their rest by law (they need 10 hours off before driving again) and for safety; send a message they can read when they wake.' } },
            { table: { head: ['Wake the driver?', 'Example'], rows: [
              ['**Yes, call**', 'The vendor is at the truck and needs keys or the driver; the truck is parked somewhere that just became unsafe; a severe weather warning for their location'],
              ['**No, message**', 'A repair time moved; tomorrow\'s shop is booked; nothing has changed']
            ] } },
            { h: 'One quiet hour, done well' },
            { timeline: [
              { title: '02:05 · Vendor check', text: 'Road service for T-114 is 35 minutes past its ETA. Call: new ETA 02:15. Reminder set.', owner: 'Open case' },
              { title: '02:08 · Driver update', text: 'Call the T-114 driver with the new time and "stay in the cab, flashers on".', owner: 'Open case' },
              { title: '02:12 · Dispatch', text: 'Message the T-114 dispatcher: the 06:00 delivery may be 30 minutes late.', owner: 'Open case' },
              { title: '02:15 · Notes', text: 'Finish the 23:40 crash note: add the safety on-call\'s decision and the time it was made.', owner: 'Record' },
              { title: '02:35 · Morning setup', text: 'Smith Diesel opens at 06:00: send the T-221 details so they can start first thing.', owner: 'Morning' },
              { title: '02:50 · Self-check', text: 'Read every open case as the day team would. One note is missing the trailer number: fixed.', owner: 'Record' }
            ] },
            { h: 'Practise with sound' },
            `In the Call Desk, [a reefer alarm with a loaded trailer](#/calldesk/ah-reefer) and [a tire case where the shop's updates keep arriving](#/calldesk/tire-blowout) both need follow-ups after the first call: listen for what you promised and when. For text practice, try [the tire update scenario](#/scenarios/msah-tire-update).`,
            `**Go deeper:** writing notes that stand on their own is taught in [Case Notes That Stand on Their Own](#/lesson/afterhours/m5/l1).`
          ],
          example: { title: 'The update that prevented a call', text: 'At 01:30 the road service truck for T-114 was 40 minutes late. The coordinator called the vendor (new ETA 02:15), then called the driver before the driver had to ask. The driver stayed in the cab with hazards on and didn\'t start walking along the highway to look for help. The coordinator also told dispatch, who moved the delivery appointment before the customer\'s receiving team arrived.' },
          practical: { title: 'Use the quiet hour', blocks: [
            { h: '1. Good use of a quiet hour?' },
            { exercise: { type: 'classify', prompt: 'Is each activity a good use of a quiet hour?', categories: ['Good use', 'Poor use'], items: [
              { text: 'Calling a vendor whose ETA passed 20 minutes ago', answer: 'Good use', why: 'Someone may be waiting in an unsafe place.' },
              { text: 'Waking an off-duty driver to say nothing has changed', answer: 'Poor use', why: 'Send a message; let the driver rest.' },
              { text: 'Finishing the case note for a call you took an hour ago', answer: 'Good use', why: 'Details are still fresh.' },
              { text: 'Leaving all the notes for the last 15 minutes of the shift', answer: 'Poor use', why: 'Notes get rushed and facts get lost.' },
              { text: 'Telling dispatch that a repair ETA slipped by an hour', answer: 'Good use', why: 'Dispatch can move the delivery before the customer is waiting.' },
              { text: 'Sending shop details for a down truck to a shop that opens at 06:00', answer: 'Good use', why: 'The repair starts first thing instead of mid-morning.' },
              { text: 'Calling two more vendors "just in case" without telling anyone', answer: 'Poor use', why: 'You may pay two call-out fees. Check your procedure and the on-call manager first.' }
            ] } },
            { h: '2. Write the update' },
            { exercise: { type: 'choose', prompt: 'The vendor for T-509 just told you the new ETA is 03:40, an hour late. The driver is at a truck stop, awake. Which message do you send?', options: [
              { text: '"Road service is running late: new ETA 03:40. You\'re fine to stay at the truck stop. I\'ll call you at 03:45 if they\'re not there."', correct: true, why: 'What changed, the new time, what to do and when you\'ll call.' },
              { text: '"Vendor is late, sorry."', correct: false, why: 'No new time and no plan: the driver will call you back within minutes.' },
              { text: '"Should be there soon."', correct: false, why: 'A guess. When "soon" passes, the driver trusts you less.' },
              { text: 'No message: tell the driver when the tech arrives', correct: false, why: 'The driver is awake and waiting. Silence for an hour invites them to make their own plans.' }
            ] } },
            { h: '3. Wake or message?' },
            { exercise: { type: 'classify', prompt: 'The driver is off duty and asleep in the cab. Do you call, or send a message?', categories: ['Call now', 'Message for later'], items: [
              { text: 'The tech has arrived and needs the driver to unlock the cab', answer: 'Call now', why: 'The repair can\'t start without the driver.' },
              { text: 'Tomorrow\'s shop appointment moved from 08:00 to 09:00', answer: 'Message for later', why: 'Nothing changes before the driver wakes.' },
              { text: 'The truck stop says the truck must move: it is blocking a fuel lane', answer: 'Call now', why: 'The parking has become a problem that can\'t wait.' },
              { text: 'The part for the repair is confirmed for 07:00', answer: 'Message for later', why: 'Good news that can wait until morning.' },
              { text: 'A tornado warning has just been issued for that county', answer: 'Call now', why: 'Severe weather is a danger question. The driver needs to know now.' }
            ] } },
            { h: '4. Chase the vendor' },
            { exercise: { type: 'order', prompt: 'Road service is 30 minutes past its ETA. Put your steps in order.', items: ['Call the vendor and ask where the tech is', 'Get a new, specific ETA', 'Ask them to call you if it changes again', 'Write the new ETA in the case note and set a reminder', 'Call the driver with the new time and what to do meanwhile', 'Tell dispatch if the delivery is now at risk'] } }
          ] },
          check: [
            { t: 'scenario', q: 'A vendor is 30 minutes past their ETA. What do you do?', o: ['Call the vendor, then update the driver', 'Wait a while longer, since vendors are often late', 'Call a second vendor to come out straight away', 'Wait for the driver to call you first'], a: 0, e: 'Call the vendor for a new ETA, then update the driver before they have to ask. Waiting leaves the driver in the dark, a second vendor may be wasted money, and waiting for the driver to call means they chased you.' },
            { t: 'scenario', q: 'When is the best time to write a case note?', o: ['During or right after the call', 'At the end of the shift, in one go', 'When the next shift asks for the details', 'Once the case is fully closed'], a: 0, e: 'Write the note during or right after the call, while the details are fresh. At the end of the shift, when someone asks or once the case closes, you are working from memory and the details that matter get lost.' },
            { t: 'wwyd', q: 'A driver is off duty and asleep. You have a small update. You:', o: ['Send a message they can read on waking', 'Call so they know about it straight away', 'Ask their dispatcher to call them instead', 'Wait until they call you in the morning'], a: 0, e: 'Driver rest is protected. A small update can be a message read on waking. Calling, or having dispatch call, breaks their rest for nothing urgent; waiting for them to call means they may not get it in time.' },
            { t: 'scenario', q: 'A repair ETA slipped from 03:00 to 05:00 and the delivery is at 07:00. Who else needs to know, besides the driver?', o: ['The driver\'s dispatcher', 'The safety on-call contact', 'The customer\'s receiving team', 'The vendor\'s other customers'], a: 0, e: 'A slipped repair can make the delivery late, and dispatch owns the delivery. Tell them when the ETA moves so they can replan. Dispatch, not you, contacts the customer; safety isn\'t involved in a late repair.' },
            { t: 'wwyd', q: 'A vendor has slipped twice and can\'t give a firm time. The driver is on a dark shoulder. You:', o: ['Ask your on-call manager about a second vendor', 'Keep waiting, since a second vendor costs more', 'Call two more vendors without telling anyone', 'Tell the driver to drive to the next exit'], a: 0, e: 'A vendor who can\'t commit, with a driver somewhere unsafe, is the time to look for another option, but through your procedure and on-call manager so you don\'t pay two call-out fees. Driving a broken truck to an exit isn\'t yours to suggest.' }
          ],
          takeaways: ['Quiet time is for follow-ups, updates, notes and setting up the morning.', 'Chase late vendors for a specific new ETA, and pass it on.', 'Update drivers and dispatch before they have to ask.', 'Protect drivers\' rest: message unless it can\'t wait.', 'Read your own notes as the day team would.'],
          tips: ['Set a timer for each ETA you are waiting on.', 'Give every update a next time: "I\'ll call again at 02:20."', 'Ask vendors to call you if the ETA changes by more than 15 minutes.'],
          mistakes: ['Treating quiet as finished.', 'Saying "soon" instead of a time.', 'Calling a second vendor without approval.', 'Waking a resting driver for news that can wait.']
        },
        {
          id: 'l3', title: 'Ending the Shift', minutes: 15,
          objectives: ['Close or hand over every open case', 'Pass on decisions, money and promises clearly', 'Write handover lines the next person can act on without calling you', 'Put the most urgent items first'],
          body: [
            `The end of your shift is the start of someone else's. They should be able to carry on without calling you. A handover that makes the day coordinator ring you at home at 07:15 has failed, however hard the night was.`,
            { h: 'The last hour' },
            { ol: [
              'Go through your shift list: every case is either **closed** or **handed over** with a next step and time',
              'Check every promise made tonight is written down, with its time',
              'Write which decisions were made, who made them and when, and any money approved',
              'Flag anything that needs the day team first thing (a shop opening at 07:00, a safety report)',
              'Walk the next person through it if they are there; answer their questions'
            ] },
            { callout: { kind: 'tip', title: 'Start at 05:00, not 05:50', text: 'Write the handover an hour before the end of the shift, then update it as things change. A handover written in the last ten minutes, while a phone is ringing, is where facts get lost.' } },
            { h: 'The order of a handover' },
            `Put the most urgent items first. The day coordinator will read the top of the handover carefully and skim the rest.`,
            { flow: ['Safety items', 'Open cases', 'Decisions waiting', 'Promises', 'Closed cases', 'Watch items'], hl: [0] },
            { accordion: [
              { title: '1. Safety items', text: 'A truck that must not move, an injured driver, a crash still being handled, an out-of-service order. These go at the very top, even if they are also open cases.' },
              { title: '2. Open cases', text: 'Every case still moving: unit, where it is, what is happening, the next step and when.' },
              { title: '3. Decisions waiting for the day team', text: 'Approvals you asked for that haven\'t come back, a manager who needs to decide by a time, a safety review.' },
              { title: '4. Promises', text: 'Every call-back promised to a driver, a vendor or dispatch, with its time: "Call driver 88 at 07:30 with Smith Diesel\'s answer."' },
              { title: '5. Closed cases', text: 'Briefly: what happened, who approved any money, and that it is finished. The day team needs to know about money and safety events even when they are closed.' },
              { title: '6. Watch items', text: 'Weather, a vendor who was unreliable, a truck with a repeat problem.' }
            ] },
            { h: 'A line that works' },
            `Every handover line should answer five things: **unit, problem, decision (and who made it), current status, next step with a time.**`,
            { compare: {
              yes: { title: 'Handover line that works', items: ['"T-114: road service fixed fuel line 02:40, driver back on the road 03:05. Closed."', '"TR-610: tire shop opens 07:00, quote $480 pending approval, team leader asked to decide by 07:30."'] },
              no: { title: 'Handover line that fails', items: ['"Truck in Texas still broken."', '"Driver called again, sorted."'] }
            } },
            { h: 'A whole handover' },
            { tabs: [
              { label: 'Weak', body: [
                { msg: { kind: 'bad', title: 'Handover 05:55', text: 'Busy night. The tire thing on 80 got sorted. Truck in Texas still broken, shop will call. Had a crash but it\'s fine. Driver 52 wants a call. Snow.' } },
                { ul: ['No unit numbers, so the day team has to search for every case.', '"It\'s fine" on a crash: what did safety decide? Was there a test?', 'When does driver 52 want the call, and about what?', 'Nothing on money approved overnight.'] }
              ] },
              { label: 'Strong', body: [
                { msg: { kind: 'good', title: 'Handover 05:55', text: 'SAFETY FIRST\nT-3355 crash I-65 NB MM 41 at 01:05: reported to safety on-call (R. Kim) 01:20; R. Kim arranged testing, driver tested 02:40. Truck towed to Valley Body. Safety to follow up 08:00.\n\nOPEN\nTR-610 flat I-29 NB MM 61: tire shop opens 07:00, quote $480 over my limit, Pat (maint on-call) texted 05:10, no reply yet. Driver 52 parked safely, on rest until 09:00.\nT-221 at Smith Diesel: part ETA 10:00. Nothing before then.\n\nPROMISES\nCall driver 88 at 07:30 with Smith Diesel\'s answer on the T-305 brake job.\n\nCLOSED\nT-1918 trailer tire I-80 WB MM 212: fixed 01:30, $640 approved by Pat 23:58.\n\nWATCH\nSnow I-80 Wyoming until 10:00; T-412 and T-509 on that route.' } },
                { ul: ['Safety first, with who decided and when.', 'Every open case has a status and a next step.', 'Money approvals named, with the approver and time.', 'The day team can start without calling anyone.'] }
              ] }
            ] },
            { h: 'Closed or open?' },
            `A case is **closed** only when nothing more needs to happen: the truck is fixed and moving, the money is approved and recorded, the report is made. If anything is still waiting (an invoice, a photo, a safety follow-up), it is open, and it goes in the handover with its next step.`,
            { callout: { kind: 'warning', title: 'Never close to tidy up', text: 'Closing a case that isn\'t finished makes your list look neat and hides the work. The next person won\'t know it exists until a driver or a vendor calls them about it.' } },
            { h: 'Practise' },
            `Many Call Desk calls end with something still open. After [the multi-incident night](#/calldesk/ah-multi), write the handover lines for each case as if your shift ended now. Use the [call intake and case note](#/tools/intake) desk tool to draft them.`,
            `**Go deeper:** the full handoff method is in [The Morning Handoff](#/lesson/afterhours/m5/l2).`
          ],
          example: { title: 'The handover that needed no phone call', text: 'At 06:00 the day coordinator read: "Three closed, two open. T-221: shop waiting for part, ETA 10:00, nothing to do before then. TR-610: tire quote $480 needs approval; maintenance team leader asked by text at 05:10, no reply yet; driver 52 parked safely, on rest until 09:00." The day coordinator knew exactly what to do, called the team leader at 07:00 for the approval, and didn\'t need to call anyone from the night shift.' },
          practical: { title: 'Hand it over', blocks: [
            { h: '1. Fix the handover line' },
            { exercise: { type: 'choose', prompt: 'Which handover line is ready to send?', options: [
              { text: 'T-309: amber light, safe to run per team leader 03:10; shop booked 09:00 Tulsa', correct: true, why: 'Unit, problem, decision, who, next step.' },
              { text: 'T-309 had a light on, told the driver it was probably fine to keep going', correct: false, why: 'No decision maker, no next step, and "probably" is a guess.' },
              { text: 'Truck with the light is sorted now, see my earlier notes', correct: false, why: 'No unit number and no detail.' },
              { text: 'Driver called about a light again, will need a call back', correct: false, why: 'Which driver, which truck, when?' }
            ] } },
            { h: '2. Put the handover in order' },
            { exercise: { type: 'order', prompt: 'Put these handover sections in the order the day team should read them.', items: ['A truck that must not move until inspected', 'A tire repair still waiting for a vendor', 'A $480 quote waiting for the manager\'s approval', 'A call-back promised to a driver at 07:30', 'A breakdown fixed at 02:40, truck rolling', 'Snow on I-80 until 10:00'] } },
            { h: '3. Closed or handed over?' },
            { exercise: { type: 'classify', prompt: 'At 05:50, is each case closed or does it go in the handover as open?', categories: ['Closed', 'Open: hand it over'], items: [
              { text: 'Tire replaced, truck rolling, $320 approved and recorded', answer: 'Closed', why: 'Nothing more needs to happen.' },
              { text: 'Truck fixed, but the vendor\'s invoice number hasn\'t arrived', answer: 'Open: hand it over', why: 'The record isn\'t complete; someone must get the invoice.' },
              { text: 'Crash reported to safety, who will follow up at 08:00', answer: 'Open: hand it over', why: 'Safety\'s follow-up is still to come. It goes at the top.' },
              { text: 'Amber light, safe to run per procedure, shop booked 09:00', answer: 'Open: hand it over', why: 'The shop visit is the next step. Hand it over so it isn\'t missed.' },
              { text: 'Driver asked about tomorrow\'s route; dispatch answered at 01:00', answer: 'Closed', why: 'Answered by the owner; nothing more for anyone.' }
            ] } },
            { h: '4. Write the line' },
            { exercise: { type: 'extract', sourceLabel: 'Your case note', source: '03:40 T-2564 / TR-9012, reefer loaded with produce, due 08:00. Reefer alarm, box temp rising. Reefer vendor Cold Chain Services, $420 within limit, ETA 05:30. Driver on 10-hour rest from 04:00. Dispatch told 03:50. Vendor not yet arrived at 05:50.', fields: [
              { label: 'Trailer unit number', accept: ['TR-9012', '9012'] },
              { label: 'Vendor ETA', accept: ['05:30', '0530', '5:30'] },
              { label: 'Approved amount (dollars)', accept: ['420', '$420'] },
              { label: 'Delivery time', accept: ['08:00', '0800', '8:00'] }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'At the end of a shift, every case should be:', o: ['Closed, or handed over with a next step', 'Closed, even if some work is still pending', 'Left for whoever answers the phone next', 'Sent to the team leader to decide on'], a: 0, e: 'Every case ends the shift closed, or handed over with a next step. Closing unfinished work hides it, and leaving it for whoever answers next or sending everything to the team leader leaves no clear owner.' },
            { t: 'scenario', q: 'What makes a handover line complete?', o: ['Unit, problem, decision, who, next step', 'The driver\'s name and personal phone number', 'A copy of each message sent tonight', 'The vendor\'s full invoice and price list'], a: 0, e: 'A complete line has the unit, the problem, the decision, who owns it and the next step. Personal phone numbers don\'t belong in notes, and copies of every message or full price lists bury what matters.' },
            { t: 'wwyd', q: 'You promised a driver a call at 07:30, after your shift ends. You:', o: ['Write the promise and time in the handover', 'Call at 07:30 from home after your shift', 'Hope the driver remembers to call in', 'Call at 05:00 instead, even if not ready'], a: 0, e: 'Promises transfer with the handover: write the promise and the time so the next shift keeps it. Calling from home after your shift, hoping the driver calls, or calling early before you have news all break the plan.' },
            { t: 'scenario', q: 'What goes at the very top of a handover?', o: ['Safety items, such as a truck that must not move', 'Closed cases, so the night looks finished', 'Watch items, such as weather on main routes', 'Promised call-backs, sorted by their time'], a: 0, e: 'The day team reads the top carefully and skims the rest, so safety items come first: a truck that must not move, a crash still being handled. Closed cases and weather go near the end; promises come after open cases and decisions.' },
            { t: 'wwyd', q: 'A truck is fixed but the invoice number hasn\'t arrived. It is 05:50. You:', o: ['Hand it over as open, with the next step', 'Close it, since the truck is moving again', 'Leave it off the handover as minor', 'Stay late until the invoice arrives'], a: 0, e: 'The case isn\'t finished until the record is complete. Hand it over as open with the next step ("get invoice number from Quick Tire"). Closing it hides the work, and staying late isn\'t needed when the handover carries it.' }
          ],
          takeaways: ['Every case: closed, or handed over with a next step.', 'Safety items first, then open cases, decisions, promises, closed cases, watch items.', 'Each line: unit, problem, decision and who, status, next step with a time.', 'Write down every promise and every money approval.', 'The next person shouldn\'t need to call you.'],
          tips: ['Start writing the handover an hour before the end, then update it.', 'Read your handover as the day coordinator: could you act on every line?', 'Use the same section headings every night so the day team knows where to look.'],
          mistakes: ['Leaving a case "in your head" because you meant to finish it.', 'Closing a case to tidy up while something is still waiting.', 'Burying a safety item in the middle of the handover.', 'Leaving out who approved money and when.']
        }
      ]
    },
    /* ---------------- M4 ---------------- */
    {
      id: 'm4', title: 'Tools and Permissions', summary: 'The kinds of systems you will use, and what you may do in them.',
      lessons: [
        {
          id: 'l1', title: 'The Systems on Your Desk', minutes: 15,
          objectives: ['Name the kinds of systems a night coordinator uses', 'Say which system answers which question on a call', 'Check what a driver says against what the systems show', 'Know what to do when a system is down or you lack access'],
          body: [
            `Every company uses its own software. This course doesn't teach buttons or menus; it explains the **kinds** of systems you will meet and what each is for. Your company trains you on its own screens.`,
            { h: 'The kinds of systems' },
            { accordion: [
              { title: 'Phone and call system', text: '**For:** taking driver calls. May record calls or show who is calling. **On a call:** note the time the call came in; it starts the clock on every promise you make.' },
              { title: 'Maintenance or fleet system', text: '**For:** each truck\'s details, open repairs, case notes and history. **On a call:** check for an open repair on the same unit before you send anyone, and look for repeat problems.' },
              { title: 'ELD and GPS (telematics) portal', text: '**For:** where a truck is, its speed, engine fault codes and the driver\'s remaining hours (if your role may see them). **On a call:** check the location the driver gives against the map.' },
              { title: 'Messaging', text: '**For:** messages to drivers\' in-cab devices, or company chat with team leaders. **On a call:** send a written summary to the driver after a long call, so they have the plan in front of them.' },
              { title: 'Maps', text: '**For:** finding mile markers, truck stops, shops and road closures. **On a call:** find the nearest safe parking or truck stop if the driver must move a short way.' },
              { title: 'Vendor list', text: '**For:** approved repair shops, road service and tow companies by area, with their phone numbers. **On a call:** use only listed vendors, and call them on the listed number.' },
              { title: 'Desk Tools in this academy', text: 'Practice versions of a [call intake form](#/tools/intake), time zones and a unit converter (Practice Lab → Tools). They are for practice, not company records.' }
            ] },
            { callout: { kind: 'warning', title: 'Use only what you are given', text: 'Use your own sign-in, never a colleague\'s. If a system shows something you were not meant to see, tell your team leader. If you need access you don\'t have, ask; don\'t borrow.' } },
            { h: 'Which system answers which question?' },
            `On a live call you don't have time to open everything. Know where each answer lives.`,
            { tiles: [
              { icon: 'pin', title: 'Where is it?', text: 'GPS portal and maps' },
              { icon: 'wrench', title: 'Has this happened before?', text: 'Fleet or maintenance system: repair history' },
              { icon: 'clock', title: 'How long can the driver drive?', text: 'ELD portal, if your role may see hours' },
              { icon: 'zap', title: 'What fault is the engine showing?', text: 'Telematics portal: fault codes' },
              { icon: 'phone', title: 'Who can come tonight?', text: 'Vendor list for the area' },
              { icon: 'users', title: 'Who decides?', text: 'On-call contact list' }
            ] },
            { h: 'Check what you hear' },
            `Drivers are stressed and sometimes wrong about where they are or what happened. The systems help you check, kindly. If the GPS shows the truck 20 miles from where the driver says, ask again before you send road service to the wrong place.`,
            { dialog: [['Driver', 'I\'m on I-35 north, about mile 90.'], ['note', 'The GPS shows T-2304 stopped on I-35 southbound at mile 88.'], ['You', 'Thanks. My map shows you on the southbound side near mile 88. Can you check the last sign you passed?'], ['Driver', 'Oh… yeah, you\'re right, I\'m heading south. 88.'], ['note', 'Road service is sent to the right side of the highway. Without the check, it would have driven to the northbound side and lost 30 minutes turning around.']] },
            { callout: { kind: 'info', title: 'Systems can be wrong too', text: 'GPS can lag, a tracking unit can be unplugged, and a fault code can be old. When the driver and the system disagree, ask more questions; don\'t simply believe one or the other.' } },
            { h: 'One call, three systems' },
            { flow: ['Fleet system: open repair?', 'GPS: where exactly?', 'Vendor list: who covers it?', 'Case note'], hl: [3] },
            `A driver reports a warning light. The coordinator opens the truck in the fleet system (is there an open repair already?), checks its location on the GPS map (I-35 north, mile 88, matches what the driver said) and looks up the nearest approved road service in the vendor list. All three feed one case note.`,
            { h: 'When a system is down' },
            `Systems go down at night: updates, outages, an expired password. Your procedure should have a fallback. Usually it looks like this:`,
            { ul: [
              '**Write it on paper or in a plain document** with times, and enter it in the system when it is back. Don\'t lose a case because the screen is down.',
              '**Ask the driver for what the system would show**: location from signs, the warning message on the dash.',
              '**Keep a printed or offline copy** of tonight\'s on-call list and the main vendor numbers.',
              '**Tell your team leader or IT support** per procedure, with the time it went down.'
            ] },
            { h: 'Practise' },
            `In the Call Desk, [the deer strike call](#/calldesk/deer) and [the slide off an icy ramp](#/calldesk/win-ditch) both need you to pin the location before anything else. Practise turning a call into a clean record with the [call intake and case note](#/tools/intake) desk tool.`,
            `**Go deeper:** fleet systems used in the industry are introduced in the Software & Platforms pages (left menu). Tracking trucks with a fleet dashboard is in [Using the Fleet Dashboard](#/lesson/advanced/m7/l2).`
          ],
          example: { title: 'The repeat repair', text: 'A driver reports a coolant leak on T-1402. Before calling road service, the coordinator opens the truck in the fleet system and sees the same leak was repaired four days ago, under warranty, at a dealer 40 miles away. The note says so, and the on-call manager decides to tow the truck back to the dealer instead of paying a road service for a second repair. One look at the history saved money and kept the warranty claim clean.' },
          practical: { title: 'Use the systems', blocks: [
            { h: '1. Which system?' },
            { exercise: { type: 'classify', prompt: 'Which kind of system would you open first for each question?', categories: ['Fleet or maintenance system', 'ELD/GPS portal', 'Vendor list'], items: [
              { text: 'Was this truck repaired for the same problem last month?', answer: 'Fleet or maintenance system', why: 'Repair history lives there.' },
              { text: 'Where is the truck right now?', answer: 'ELD/GPS portal', why: 'The ELD/GPS portal shows live location.' },
              { text: 'Which approved road service covers this area?', answer: 'Vendor list', why: 'Approved vendors by area.' },
              { text: 'How many driving hours does the driver have left?', answer: 'ELD/GPS portal', why: 'Hours come from the ELD, if your role may see them.' },
              { text: 'Is there already an open work order for this trailer?', answer: 'Fleet or maintenance system', why: 'Open repairs are kept with the unit.' },
              { text: 'What is the phone number of the tow company near exit 62?', answer: 'Vendor list', why: 'Call vendors on the listed number.' },
              { text: 'What fault code did the engine send ten minutes ago?', answer: 'ELD/GPS portal', why: 'Telematics sends engine fault codes.' }
            ] } },
            { h: '2. The driver and the map disagree' },
            { exercise: { type: 'choose', prompt: 'A driver says they are at mile 140 eastbound. The GPS shows the truck at mile 112 westbound, last updated 3 minutes ago. What do you do?', options: [
              { text: 'Tell the driver what the map shows and ask them to check the next sign', correct: true, why: 'Kind, quick, and it settles the place before you send anyone.' },
              { text: 'Send road service to mile 140 eastbound; the driver is there', correct: false, why: 'If the driver is wrong, road service loses half an hour on the wrong side of the highway.' },
              { text: 'Send road service to the GPS location; the system is right', correct: false, why: 'The GPS can be wrong or lagging too. Ask before you send.' },
              { text: 'Ask the driver to send a photo of the truck', correct: false, why: 'A photo of a truck doesn\'t show where it is. A mile marker or exit sign does.' }
            ] } },
            { h: '3. The system is down' },
            { exercise: { type: 'multi', prompt: 'The fleet system goes down at 02:00 during a breakdown call. Which of these are right? Select all that apply.', options: [
              { text: 'Write the case on paper or a plain document with times', correct: true, why: 'The case goes into the system when it is back; nothing is lost.' },
              { text: 'Use your offline copy of the on-call list and vendor numbers', correct: true, why: 'This is why you keep one.' },
              { text: 'Tell the driver to call back when the system is up', correct: false, why: 'The driver\'s problem doesn\'t wait for your system.' },
              { text: 'Tell your team leader or IT support, with the time it went down', correct: true, why: 'They can fix it or warn others, and the gap in records is explained.' },
              { text: 'Log in with a colleague\'s account that still works', correct: false, why: 'Never use someone else\'s login, even in an outage.' }
            ] } },
            { h: '4. In what order?' },
            { exercise: { type: 'order', prompt: 'A driver reports a warning light. Put your system checks in order.', items: ['Check the driver is safe and get the unit number', 'Fleet system: is there an open repair or a repeat problem?', 'GPS: confirm the exact location', 'Vendor list: find approved road service for that area', 'Write the case note with what each system showed'] } }
          ] },
          check: [
            { t: 'scenario', q: 'Where would you check a truck\'s repair history?', o: ['The maintenance or fleet system', 'The phone and call recording system', 'The map application', 'The company chat channel'], a: 0, e: 'Repair history, open repairs and notes live in the maintenance or fleet system. The phone system records calls, the map shows where trucks are, and chat is for messages, not records.' },
            { t: 'scenario', q: 'Why doesn\'t this course teach exact buttons and menus?', o: ['Each company uses its own systems', 'Buttons are easy to guess on the job', 'Systems look alike at most trucking companies', 'Menus are taught in the Expert level'], a: 0, e: 'Each company uses its own systems and setup, so your company trains you on its own screens. Buttons aren\'t safe to guess, systems differ between companies, and no level of this course teaches menus.' },
            { t: 'wwyd', q: 'A colleague offers you their login because yours can\'t see driver hours. You:', o: ['Decline, and ask your team leader for access', 'Use it for tonight and stop using it tomorrow', 'Use it, since you work for the same company', 'Ask the driver to read the hours out instead'], a: 0, e: 'Use only your own access and ask your team leader for what you need. Sharing a login is a security breach even for one night or inside the same company, and asking the driver to read their hours isn\'t a fix for missing access.' },
            { t: 'wwyd', q: 'The driver\'s location and the GPS disagree by 25 miles. You:', o: ['Ask the driver to check the next sign', 'Send road service to the driver\'s location', 'Send road service to the GPS location', 'Wait for the GPS to update itself'], a: 0, e: 'Either one can be wrong: drivers misread signs when stressed, and GPS can lag. Ask the driver to check a sign before you send anyone, so road service goes to the right place first time.' },
            { t: 'scenario', q: 'Why check the fleet system before sending road service for a leak?', o: ['There may be an open or recent repair', 'The fleet system sets the vendor\'s price', 'Road service needs your system login', 'It shows the driver\'s home address'], a: 0, e: 'A recent repair on the same problem may be under warranty, or a work order may already be open. Paying a second vendor can cost money and spoil a warranty claim. The fleet system doesn\'t set prices, and vendors don\'t use your login.' }
          ],
          takeaways: ['Know the kinds of systems and which question each one answers.', 'Check what the driver says against the systems, and ask when they disagree.', 'Look for open and recent repairs before sending anyone.', 'When a system is down, write it down and use your offline lists.', 'Your own login only; ask for access you need.'],
          tips: ['On your first shifts, write down where each piece of information lives.', 'Keep an offline copy of tonight\'s on-call list and main vendor numbers.', 'Open the fleet system and the map at the start of every call.'],
          mistakes: ['Guessing at a screen you haven\'t been trained on during a live call.', 'Sending road service without checking for an open repair.', 'Trusting the driver or the GPS blindly when they disagree.', 'Stopping work when a system goes down.']
        },
        {
          id: 'l2', title: 'Permissions, Privacy and Payment Codes', minutes: 16,
          objectives: ['Explain why roles have different permissions', 'Keep personal and sensitive information out of case notes', 'Verify a caller before sharing anything', 'Handle payment requests through the approved process only'],
          body: [
            `Not everyone can see or do the same things. A night coordinator may see a truck's location but not a driver's personal file; may request a repair but not approve it above a limit. That is on purpose: each role gets what its work needs, which protects drivers' private data, the company's money and the loads on the road.`,
            { h: 'What you share, and with whom' },
            { accordion: [
              { title: 'Driver\'s home address, personal phone, license number', text: '**Rule:** don\'t write in case notes or share. Use the driver ID number. **Why:** case notes are read by many people and kept for years.' },
              { title: 'Truck location and load details', text: '**Rule:** share only with people who need it for the job, after checking who they are. **Why:** a load\'s location is exactly what cargo thieves want.' },
              { title: 'Payment codes (fuel card, repair payment, check codes)', text: '**Rule:** never written in notes; given out only by people allowed to, through the approved process. **Why:** a code is money. Anyone who has it can spend it.' },
              { title: 'Medical or drug test information', text: '**Rule:** belongs to safety; not discussed on the desk or written in maintenance notes. **Why:** it is private by law and by company policy.' },
              { title: 'Crash details', text: '**Rule:** to safety, through the crash procedure. Don\'t discuss fault with other drivers, vendors or callers. **Why:** what is said after a crash can matter in a claim.' }
            ] },
            { h: 'What a case note should and shouldn\'t hold' },
            { compare: {
              yes: { title: 'Belongs in the note', items: ['Driver ID and unit numbers', 'Where the truck is, what happened, what the driver saw', 'Vendor name, quote, ETA, invoice number', 'Who approved what, and when', 'Next step and time'] },
              no: { title: 'Keep it out', items: ['Home address, personal phone, license number', 'Payment codes or card numbers', 'Medical details or test results', 'Opinions about the driver ("seemed lazy")', 'Guesses about fault in a crash'] }
            } },
            { h: 'Callers are not always who they say' },
            `Thieves and fraudsters call trucking companies at night, when fewer people are around to check. They pretend to be drivers, managers, shops or police to get load locations, payment codes, or a load sent to a different address. They often sound confident, know a manager's first name and create urgency: "the driver's stuck, I need it now".`,
            { ig: 'process', icon: 'shield', title: 'Verify before you share', items: [
              { icon: 'phone', t: '1. Pause', d: 'A new voice asking for codes, money, locations or load changes' },
              { icon: 'search', t: '2. Check the case', d: 'Is there an open case that matches what they say?' },
              { icon: 'users', t: '3. Call back', d: 'On the number in your directory or vendor list, never one they give' },
              { icon: 'alert', t: '4. Report', d: 'Tell your team leader about any call that didn\'t check out' }
            ], note: 'Real shops, managers and police don\'t mind being called back. Pressure to skip the check is itself a warning sign.' },
            { h: 'A real-sounding scam' },
            { dialog: [['Caller', 'Hey, this is Mike from Interstate Tire, we\'ve got a tech on your truck T-214 on the 40. He needs the payment code to start, the driver\'s been waiting an hour.'], ['You', 'Thanks, Mike. I\'ll call you straight back on the number in our vendor list.'], ['Caller', 'Come on, we\'re in the middle of the job, just give it to me now.'], ['You', 'It\'ll take a minute. That\'s our process for everyone.'], ['note', 'The coordinator checks: T-214 has no open tire case, and the GPS shows it parked at a truck stop with the engine off. The vendor list number for Interstate Tire is answered by a sleepy owner who has no tech out. The coordinator reports the call to the team leader.']] },
            { callout: { kind: 'warning', title: 'Warning signs', text: 'Urgency ("right now"), a number you don\'t recognise, a request to change where a load goes, a payment to a new account, someone who won\'t be called back, and a case you can\'t find in the system. Any one of them is a reason to check; two or more is a reason to stop.' } },
            { h: 'Payment requests' },
            `When a real vendor needs paying, follow your company's approved process: the right person issues payment, through the approved channel, after the work or quote is confirmed. Your part is usually to check the case, confirm the amount is within the approval, and record who approved it.`,
            { ul: [
              '**Never** read a payment code over the phone to someone you haven\'t verified.',
              '**Never** write a code in a case note, a chat or a text.',
              '**Never** approve a payment to a new bank account or a new vendor because the caller asks. New vendors and changed bank details are checked by the day team.',
              '**Always** record the amount, the vendor, the approver and the time.'
            ] },
            { h: 'Practise with sound' },
            `In the Call Desk, take [the caller who says they're the new manager](#/calldesk/ah-unverified): a confident voice, a manager's name, and pressure to skip the check.`,
            `**Go deeper:** checking callers is taught in [Verify Before You Share](#/lesson/security/m1/l1) and protecting information in [Protecting Driver and Company Information](#/lesson/security/m1/l3). Payment approvals are covered in [Road Service Requests and Approvals](#/lesson/afterhours/m3/l2).`
          ],
          example: { title: 'The friendly "shop" call', text: 'At 03:10 a caller says they are from a tire shop working on T-214 and need the payment code to start. T-214 has no open tire case. The coordinator says they will call the shop back on the number in the vendor list, checks the GPS (T-214 is parked at a truck stop, the driver asleep), and reports the call to the team leader. It was a scam. The next week, the same caller tried another company; that company paid $1,900 to a shop that had never sent anyone.' },
          practical: { title: 'Protect it', blocks: [
            { h: '1. Share it or not?' },
            { exercise: { type: 'classify', prompt: 'Should this go in a case note?', categories: ['Fine to write', 'Keep it out'], items: [
              { text: 'Driver ID 52 and the unit number', answer: 'Fine to write', why: 'IDs identify without exposing personal data.' },
              { text: 'The driver\'s home address', answer: 'Keep it out', why: 'Personal data has no place in a case note.' },
              { text: 'The payment code given to the shop', answer: 'Keep it out', why: 'Codes are never written in notes.' },
              { text: 'The vendor\'s name, quote and ETA', answer: 'Fine to write', why: 'Facts the next person needs.' },
              { text: 'Who approved the $640 and at what time', answer: 'Fine to write', why: 'Approvals must be traceable.' },
              { text: 'The driver\'s drug test result', answer: 'Keep it out', why: 'Test results belong to safety, not the desk.' },
              { text: '"Driver seemed lazy and was probably speeding"', answer: 'Keep it out', why: 'Opinions and guesses about fault don\'t belong in a record.' },
              { text: 'The invoice number from the road service', answer: 'Fine to write', why: 'It links the case to the payment.' }
            ] } },
            { h: '2. Spot the warning signs' },
            { exercise: { type: 'multi', prompt: 'A caller at 02:40 says they are a dispatcher at your company and asks you to send a load to a new address "because the customer moved". Which are warning signs? Select all that apply.', options: [
              { text: 'A change to where a load goes', correct: true, why: 'Redirecting loads is a classic cargo theft trick.' },
              { text: 'It is the middle of the night', correct: true, why: 'Fraudsters call when fewer people can check.' },
              { text: 'They ask you to call them back on the directory number', correct: false, why: 'That is what a real colleague does. It is a good sign, not a warning.' },
              { text: 'They say the customer will cancel if it isn\'t done now', correct: true, why: 'Urgency is used to make you skip the check.' },
              { text: 'You can\'t find them in the company directory', correct: true, why: 'Check with your on-call manager before acting.' },
              { text: 'They give the right load number', correct: false, why: 'Not a warning sign, though load numbers can be stolen too.' }
            ] } },
            { h: '3. What do you say?' },
            { exercise: { type: 'choose', prompt: 'A caller says they are state police and asks where truck T-2210 is right now. What do you say?', options: [
              { text: '"I\'ll call you back through your station\'s public number, and let my manager know."', correct: true, why: 'Real police can be called back. Locations are what thieves want.' },
              { text: '"It\'s at the truck stop at exit 62."', correct: false, why: 'You haven\'t checked who is calling.' },
              { text: '"I can\'t tell you anything." (and hang up)', correct: false, why: 'If it is real police, you\'ve blocked them. Verify instead of refusing.' },
              { text: '"Give me your badge number and I\'ll tell you."', correct: false, why: 'A badge number can be invented. Call back through a number you can check.' }
            ] } },
            { h: '4. Verify the caller' },
            { exercise: { type: 'order', prompt: 'A caller who says they are a shop asks for a payment code. Put your steps in order.', items: ['Say you will call them back, calmly', 'Check for an open case on that unit', 'Find the shop\'s number in the vendor list', 'Call the shop on the listed number', 'If it doesn\'t check out, tell your team leader'] } }
          ] },
          check: [
            { t: 'scenario', q: 'Why do roles have different permissions?', o: ['So each person has what their job needs', 'So the night shift has less work to do on calls', 'Because the software can\'t be changed', 'So managers can check on staff quietly'], a: 0, e: 'Access follows the job: each person gets what their work needs, which protects people\'s private data and the company. It isn\'t about workload, software limits or watching staff.' },
            { t: 'scenario', q: 'How do you refer to a driver in a case note?', o: ['By driver ID number', 'By full name and home address', 'By personal phone number', 'By license number'], a: 0, e: 'Use the driver ID number. Full names with home addresses, personal phone numbers and license numbers are personal data that stays out of case notes.' },
            { t: 'wwyd', q: 'A caller says they are a shop working on your truck and need a payment code now. You:', o: ['Verify them through your company\'s process', 'Give it, since the driver may be waiting for it', 'Give half of it now and the other half later', 'Ask them to email the request instead'], a: 0, e: 'Verify the caller through your company\'s process before sharing anything: payment codes are a target for fraud. Giving it because someone is waiting, or giving half of it, still hands it to a possible thief, and an email can be faked as easily as a call.' },
            { t: 'scenario', q: 'A caller gives you a callback number and says, "call me on this to check". Is that a check?', o: ['No: use a number from your own list', 'Yes: calling any number back is a check', 'Yes, if the number has a local area code', 'Yes, if the caller knows a manager\'s name'], a: 0, e: 'A number the caller gives you reaches the caller, so it proves nothing. Only a number from your directory or vendor list checks who they are. Local area codes and known names are easy to fake.' },
            { t: 'mc', q: 'Where does a driver\'s drug test result belong?', o: ['With the safety team, not the desk', 'In the case note for that shift', 'In the morning handover', 'In the driver\'s messages'], a: 0, e: 'Test results are private and belong to safety. They don\'t go in case notes, handovers or messages, where many people can read them.' }
          ],
          takeaways: ['Permissions match the job.', 'Use IDs, not personal data, in notes; keep opinions and fault guesses out.', 'Payment codes never go in notes, chats or texts.', 'Verify new voices by calling back on a number from your own list.', 'Urgency and load changes are warning signs; report calls that don\'t check out.'],
          tips: ['Call vendors back on the number in your vendor list, not the number they called from.', 'Keep a calm line ready: "I\'ll call you straight back. That\'s our process for everyone."', 'When unsure who is calling, check the case and the GPS before saying anything.'],
          mistakes: ['Sharing a load\'s location with an unverified caller "because they sounded genuine".', 'Treating a callback to the caller\'s own number as a check.', 'Writing a payment code in a note "so the day team has it".', 'Refusing to talk to real police instead of verifying them.']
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
          id: 'l1', title: 'A 30-Day Learning Plan', minutes: 16,
          objectives: ['Follow a week-by-week plan for your first month', 'Know which lessons and practice calls to take each week', 'Use a learning log and coach feedback to fix gaps', 'Know the signs that you are ready to work alone'],
          body: [
            `You won't learn this job in one course. This plan joins your training here with real shifts: each week you do a little more on the desk, and the academy gives you the lessons and practice calls for what you will meet next. Your team leader may change it; follow theirs.`,
            { h: 'Week by week' },
            `Open each week to see what you do on shift, what to study, and how to check yourself.`,
            { accordion: [
              { title: 'Week 1 · Watch and learn', text: '**On shift:** listen in on calls (shadowing); read every handover; learn where each system keeps what. **Study:** finish this level, then [Safety First on Every Call](#/lesson/afterhours/m2/l1) and [Gathering Everything in One Call](#/lesson/afterhours/m2/l2). **Practise:** [Your first call](#/lesson/msah/m1/l1) simulation and two Beginner calls in the [Call Desk](#/calldesk). **Check yourself:** can you say the call order (danger, place, truck, who decides, next, record) without looking?' },
              { title: 'Week 2 · Simple calls, coach listening', text: '**On shift:** take simple calls (warning lights, tire calls) with a coach listening in. **Study:** After-Hours Beginner modules 3 to 5, [Reading the Dashboard](#/lesson/beginner/m3/l3) and [Breakdowns, Safety-Critical Issues and Stop Decisions](#/lesson/beginner/m5/l1). **Practise:** [the amber light](#/scenarios/msah-cel-amber) and [the 02:00 tire](#/scenarios/msah-tire-call) scenarios. **Check yourself:** does your coach have to ask any follow-up questions about your case notes?' },
              { title: 'Week 3 · Most calls, coach checks notes', text: '**On shift:** take most calls; your coach reads your notes and handovers. **Study:** [When a Crash Happens](#/lesson/safety/m5/l1), [Roadside Inspections and Out-of-Service Orders](#/lesson/safety/m4/l2) and [Verify Before You Share](#/lesson/security/m1/l1). **Practise:** [a crash call](#/calldesk/safety-crash) and [an unverified caller](#/calldesk/ah-unverified) in the Call Desk. **Check yourself:** do you know who to call for each kind of problem without opening the contact list?' },
              { title: 'Week 4 · Coach on call, not beside you', text: '**On shift:** work a shift alone with your coach on call by phone. **Study:** this level\'s final exam, then this department\'s Advanced level. **Practise:** [two calls at once](#/calldesk/ah-multi) in the Call Desk. **Check yourself:** go through the readiness list below with your coach.' }
            ] },
            { h: 'Your learning log' },
            `After each shift, write one thing you learned and one question. Bring the questions to your coach. It takes two minutes and it turns every shift into a lesson.`,
            { msg: { kind: 'note', title: 'Learning log, week 2', text: 'Mon: Learned: a "derate" means the truck cuts its own power. Question: does procedure let a derated truck drive to a shop 5 miles away?\nTue: Learned: ask for the direction with the mile marker; road service went to the wrong side. Question: none.\nWed: Learned: drivers say "clipped" or "touched" for a crash. Question: does a mirror strike on a parked truck count as a crash for safety?\nThu: Forgot to ask "loaded?" twice. Adding it to my call card.' } },
            { h: 'Using feedback' },
            `Your coach will point out gaps. The useful response is to ask exactly what to change, then practise that one thing until it is a habit.`,
            { dialog: [['Coach', 'Your notes are good, but twice this week you forgot to ask whether the truck was loaded.'], ['You', 'OK. Which calls?'], ['Coach', 'The T-1402 light and the tire on 29. Dispatch had to call the driver back to find out.'], ['You', 'I\'ll add "loaded? due when?" to my call card, and redo the Gathering Everything lesson tonight. Can you check my next three notes for it?'], ['Coach', 'Deal.']] },
            { h: 'Ready to work alone?' },
            { ul: ['You ask the three questions without thinking about it', 'Your case notes need no follow-up questions', 'You know who to call for each kind of problem', 'You have handled at least one crash, one breakdown and one vendor delay with a coach', 'You have verified at least one caller before sharing anything', 'Your handovers let the day team start without calling you', 'Your team leader signs you off'] },
            { callout: { kind: 'warning', title: 'Don\'t rush the sign-off', text: 'Feeling confident after two good weeks is normal. But the calls you haven\'t met yet (a crash, an injury, a caller who isn\'t who they say) are the ones that go wrong alone. Meet them with a coach first.' } },
            { callout: { kind: 'tip', title: 'Keep a learning log', text: 'After each shift, write one thing you learned and one question. Bring the questions to your coach.' } }
          ],
          example: { title: 'Week three', text: 'By week three a new coordinator was taking most calls. The coach noticed they still forgot to ask whether trucks were loaded. They added "loaded? due when?" to the call card, took the Gathering Everything in One Call lesson again, and practised three Call Desk calls that night. By the end of the week it was a habit, and the coach stopped checking for it.' },
          practical: { title: 'Plan your month', blocks: [
            { h: '1. Order the first month' },
            { exercise: { type: 'order', prompt: 'Put the steps of your first month in order.', items: ['Shadow calls and learn the systems', 'Take simple calls with a coach listening', 'Take most calls while the coach checks your notes', 'Work a shift with the coach on call', 'Be signed off to work alone'] } },
            { h: '2. Which week?' },
            { exercise: { type: 'classify', prompt: 'In which week of the plan does each activity belong?', categories: ['Week 1', 'Week 2', 'Week 3', 'Week 4'], items: [
              { text: 'Listening in while an experienced coordinator takes calls', answer: 'Week 1', why: 'Shadowing comes first, in week 1.' },
              { text: 'Taking warning-light and tire calls with a coach listening', answer: 'Week 2', why: 'Simple calls, with support.' },
              { text: 'Taking most calls while your coach reads your notes', answer: 'Week 3', why: 'More calls, and feedback on records.' },
              { text: 'Working a shift alone with your coach reachable by phone', answer: 'Week 4', why: 'The last step before sign-off.' },
              { text: 'Taking this level\'s final exam', answer: 'Week 4', why: 'After the lessons and practice of weeks 1 to 3.' },
              { text: 'Learning where each system keeps what', answer: 'Week 1', why: 'You need the systems before you take calls.' }
            ] } },
            { h: '3. Ready or not?' },
            { exercise: { type: 'multi', prompt: 'Which of these show you are ready to work alone? Select all that apply.', options: [
              { text: 'Your notes need no follow-up questions from the day team', correct: true, why: 'Clean records are a core skill.' },
              { text: 'You have handled a crash call with a coach', correct: true, why: 'The rare, high-stakes calls must be met with support first.' },
              { text: 'You feel confident after two good weeks', correct: false, why: 'Confidence is good, but it isn\'t a sign-off. Some call types may not have come up yet.' },
              { text: 'You verified a caller before sharing anything', correct: true, why: 'Fraud calls come at night; you need the habit.' },
              { text: 'Drivers say you\'re friendly on the phone', correct: false, why: 'Nice to hear, but it doesn\'t show you know the procedure.' },
              { text: 'Your team leader has signed you off', correct: true, why: 'Sign-off comes from your team leader.' }
            ] } },
            { h: '4. Use the feedback' },
            { exercise: { type: 'choose', prompt: 'Your coach says your handovers bury safety items in the middle. What do you do?', options: [
              { text: 'Ask for an example, then use fixed headings with safety first every night', correct: true, why: 'A specific fix, practised until it is a habit.' },
              { text: 'Explain that the night was busy and you ran out of time', correct: false, why: 'True, maybe, but it doesn\'t change the next handover.' },
              { text: 'Write longer handovers so nothing is missed', correct: false, why: 'Longer isn\'t clearer. The order is the problem.' },
              { text: 'Wait for the team leader to raise it too', correct: false, why: 'The coach has told you; fix it now.' }
            ] } }
          ] },
          check: [
            { t: 'scenario', q: 'What does "shadowing" mean?', o: ['Listening in while an experienced person works', 'Working a night shift alone, before any training', 'Checking a colleague\'s notes in secret', 'Following a truck on the GPS map'], a: 0, e: 'Shadowing means listening in while an experienced person works, so you learn by watching first. Working alone comes later, reading someone\'s notes in secret isn\'t training, and following a truck on the map is a different task.' },
            { t: 'scenario', q: 'Who decides when you are ready to work alone?', o: ['Your team leader, after the plan', 'You, as soon as you feel confident', 'The drivers you have helped so far', 'The last person to hand over to you'], a: 0, e: 'Your team leader signs you off after the 30-day plan. Feeling confident, drivers\' opinions or the last person who handed over to you aren\'t a sign-off.' },
            { t: 'wwyd', q: 'In week three you keep forgetting one question on calls. You:', o: ['Add it to your call card and practice it', 'Leave it for your coach to spot in your notes', 'Skip it when calls are busy', 'Ask drivers to remind you of it'], a: 0, e: 'Add the question to your call card and practice it: small tools build habits. Waiting for your coach, skipping it on busy calls or relying on drivers to remind you leaves the gap open.' },
            { t: 'scenario', q: 'Why handle a crash call with a coach before working alone?', o: ['Rare calls go wrong most when met alone', 'Crash calls are the most common at night', 'Coaches must sign the crash reports', 'Crash calls are kept for week four'], a: 0, e: 'Crashes are rare but high-stakes: testing deadlines, reports, injuries. Meeting one first with support means you know the steps when it happens alone. They aren\'t the most common calls, and coaches don\'t sign reports.' },
            { t: 'mc', q: 'What goes in a learning log after each shift?', o: ['One thing learned and one question', 'A full copy of every case note', 'The names of drivers you spoke to', 'A score for how the shift went'], a: 0, e: 'One thing learned and one question: short enough to keep doing, and the questions go to your coach. Case notes live in the fleet system, and driver names don\'t belong in a personal log.' }
          ],
          takeaways: ['Shadow, take simple calls, take most calls, work with a coach on call.', 'Each week: lessons for what you will meet next, and practice calls.', 'Keep a learning log: one thing learned, one question.', 'Turn feedback into one specific habit.', 'Meet a crash, a breakdown and a vendor delay with a coach before working alone; your team leader signs you off.'],
          tips: ['Bookmark the lessons you open most often.', 'Take one Call Desk call before each shift in your first month.', 'Bring your learning log questions to every coach check-in.'],
          mistakes: ['Rushing to work alone before handling a crash and a breakdown with a coach.', 'Hearing feedback without changing a specific habit.', 'Studying only what is easy instead of what is coming next week.']
        }
      ]
    }
  ],
  final: { id: 'msah-final', kind: 'exam', title: 'Final: Your First Night', minutes: 15 }
};
TRACKS.push(MSAH);
