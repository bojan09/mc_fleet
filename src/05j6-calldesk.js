/* ===========================================================================
   CALL DESK — audio practice calls (Maintenance & Safety After-Hours).
   Each case: an incoming call (AI-generated voice), calming a stressed
   caller, spotting what is missing, hearing the answers, typing the report,
   a decision, then one or two updates (a vendor call or a work-order comment).
   Real drivers are rarely clear: these callers are stressed, give facts out of
   order, leave things out and blame others. The learner gets the facts anyway,
   without arguing and without writing blame down as fact.

   Audio: audio/calldesk/<clip id>.mp3, made by tools/calldesk-audio.mjs (Piper
   TTS, "libritts_r" medium voice, trained on LibriTTS-R, CC BY 4.0). Voice "a" is
   speaker 3, voice "c" is speaker 120. check.mjs fails when a clip is missing or
   its text changed since it was made. Transcripts are always available.

   Rules cited (eCFR text checked 2026-12-10):
   49 CFR 393.75 (no driving on a flat, a tire with tread or sidewall separation,
   or exposed ply; tread at least 4/32 in on front tires, 2/32 in on others),
   396.7 (no driving a vehicle likely to cause a crash or breakdown), 393.9
   (required lamps working), 392.22 (flashers at once, warning devices within
   10 minutes), 390.5 (accident: death, injury treated away from the scene, or
   tow-away for disabling damage), 382.303 (post-accident tests: alcohol within
   8 h, drugs within 32 h, decided by safety), 392.3 (no driving while too tired
   or ill), 392.14 (extreme caution in snow and ice; stop when too dangerous),
   395.1(b)(1) and 395.2 (adverse driving conditions: only conditions not known
   or reasonably knowable at dispatch).
   The $500 limit belongs to the fictional practice company. Units, people,
   vendors and the company are fictional.
   =========================================================================== */
const CALLDESK_VOICE_NOTE = 'AI-generated voices, fictional people. Voices made with Piper TTS from the LibriTTS-R dataset (CC BY 4.0).';

const CALLDESK = [
  {
    id: 'tire-blowout', title: 'Blowout, and it\'s the shop\'s fault', cat: 'Tires', level: 'Beginner', time: '02:10',
    start: '02:10  T-2304. Driver reported a trailer tire blowout.',
    brief: 'Night shift, 02:10. Your practice company lets you approve up to $500 on your own.',
    call: { id: 'tire-blowout-1', voice: 'a', who: 'Driver · T-2304', lines: [
      'Yeah, hello? Hello? Finally.',
      'Look… look, I just lost a tire. Trailer tire. It blew, it just blew right out.',
      'And I\'m telling you right now, that tire was bald. Bald! I told the shop last week. Nobody… nobody listens to drivers.',
      'I\'m on I-70, going east, just past the… the weigh station. On the shoulder.',
      'It\'s shredded, there\'s rubber all over the road. I don\'t know, it\'s on the back. Somewhere on the back, OK?',
      'So what are you going to do? I\'ve got a delivery at nine. Nine!'
    ] },
    calm: { ask: 'The driver is angry and blaming the shop. What do you say first?', choices: [
      { t: 'That sounds rough. Are you OK, and are your flashers on and triangles out? Then we get you help, and I\'ll write down what you said about the tire.', best: true, fb: 'Safety first, and listening is not agreeing. Writing the complaint down in the driver\'s own words lets the day team check it. Arguing now only keeps the driver on a live shoulder longer.' },
      { t: 'Drivers do a pre-trip inspection. If it was bald, you should have caught it.', fb: 'Maybe, maybe not, but it starts a fight while the driver stands next to traffic. Who missed what is for the day team to look into, with facts, not for an argument at 02:10.' },
      { t: 'Yeah, the shop keeps messing up. I\'ll put that in the report.', fb: 'You don\'t know that. Blame written as fact is unfair to the shop and misleads anyone who reads the case later. Quote the driver instead: "Driver says the tire was bald and was reported to the shop last week."' }
    ], reply: 'Yeah, I\'m fine. Flashers are on. I\'ll put the triangles out now.', note: 'Driver unhurt, on the shoulder; flashers on, triangles going out (49 CFR 392.22). Driver says: "That tire was bald. I told the shop last week."' },
    missing: { ask: 'What do you still need before you call road service? Select all that apply.', options: [
      { t: 'The exact mile marker', correct: true, why: '"Just past the weigh station" is not a place a tech can drive to at night.' },
      { t: 'The trailer number', correct: true, why: 'The vendor, the work order and the day team all need it.' },
      { t: 'Which tire: axle, side, inner or outer', correct: true, why: '"Somewhere on the back" won\'t get the right tire onto the truck.' },
      { t: 'Loaded or empty', correct: true, why: 'Changes the equipment needed to lift the trailer safely.' },
      { t: 'Which shop did the last service', correct: false, why: 'Useful for the day team\'s follow-up, not for getting help moving now.' },
      { t: 'The driver\'s home address', correct: false, why: 'Personal and never needed for road service.' }
    ] },
    answer: { id: 'tire-blowout-2', voice: 'a', who: 'Driver · T-2304', lines: [
      'Mile marker… hang on… 253. I-70 east.',
      'The trailer is, uh… TR-7711. Yeah, seventy-seven eleven.',
      'It\'s the right side, the very back axle, the outside one. The wheel looks OK, I think. I think.',
      'Yeah, I\'m loaded. Auto parts, pretty heavy. Can we… can we hurry this up?'
    ] },
    report: [
      { label: 'Trailer number', need: [['7711']], show: 'TR-7711' },
      { label: 'Road and direction', need: [['70']], show: 'I-70 eastbound' },
      { label: 'Mile marker', need: [['253']], show: '253' },
      { label: 'Which tire', need: [['right', 'passenger']], show: 'Right side, rear axle, outer' },
      { label: 'Load', need: [['auto', 'parts', 'loaded']], show: 'Loaded, auto parts' }
    ],
    decide: { context: 'A vendor from the company list quotes $420 for the call-out and a new tire, arriving in about 60 minutes.', ask: 'What do you do?', choices: [
      { t: 'Approve it and record who approved, tell the driver the arrival time and when you\'ll call back, and warn dispatch the 09:00 delivery may be tight.', best: true, fb: '$420 is inside your $500 limit, so it is your call: make it, record it, and let the people affected know now.' },
      { t: 'Call the on-call manager to approve the $420.', fb: 'Safe, but it wakes someone up for a decision that is yours. Use your limit; send up only what is above it.' },
      { t: 'Ask the driver to roll slowly to the next exit on the rim.', fb: 'Driving on a flat tire is not allowed (49 CFR 393.75(a)), and it can wreck the wheel, the brakes and the road surface. The truck waits for the tech.' }
    ], note: 'Road service: vendor from list, quote $420 (inside $500 limit, approved by me), arrival about 03:10. Dispatch told the 09:00 delivery may be tight.' },
    updates: [
      { kind: 'call', time: '03:25', clip: { id: 'tire-blowout-3', voice: 'c', who: 'Road-service tech', lines: [
        'Hey, this is the tech out on I-70 for your trailer. The tire\'s off.',
        'Bad news. When it blew, it took out an air line and bent the mud flap bracket. The air line\'s leaking.',
        'I can fix all of it now. It\'s another $260, so $680 total. You want me to go ahead?'
      ] }, ask: 'The total is now $680. What do you say?', choices: [
        { t: 'Please hold the extra work for a few minutes. I\'ll call the on-call manager now and call you straight back.', best: true, fb: '$680 is over your $500 limit. A leaking air line feeds the brakes, so it will almost certainly be approved, but by the person allowed to approve it. A quick call-back keeps the tech on site.' },
        { t: 'Go ahead. It\'s a safety repair.', fb: 'Right instinct, wrong authority. Safety repairs still need the approval your procedure names. It takes two minutes and protects you.' },
        { t: 'Just do the tire. The shop can fix the air line in the morning.', fb: 'A leaking air line is part of the brake system. Driving like that is the kind of operation 49 CFR 396.7 forbids. Splitting a repair to stay under your limit leaves an unsafe truck on the road.' }
      ], note: '03:25 Tech found a leaking air line and a bent mud flap bracket. Extra $260, total $680, over my limit: extra work held, on-call manager called.' },
      { kind: 'wo', time: '04:40', who: 'Work order comment · Road-service vendor', text: 'Repair complete 04:35. New tire right side, rear axle, outer. Air line replaced, bracket straightened. Note: right rear INNER tire on the same axle measures 3/32 in. Recommend replacing at next shop visit. Total $680, approved by on-call manager 03:31.', ask: 'What do you do with this comment?', choices: [
        { t: 'Tell the driver the truck is ready, confirm it is moving, and put the 3/32 tire and the driver\'s complaint about the old tire in the handover.', best: true, fb: '3/32 in is above the 2/32 in minimum for a trailer tire (49 CFR 393.75(c)), so the truck may go, but it is close. The day team decides on the replacement and checks the driver\'s claim about last week, with facts.' },
        { t: 'Keep the truck parked until the inner tire is replaced.', fb: 'The minimum for a trailer tire is 2/32 in (49 CFR 393.75(c)), and 3/32 is above it. Holding a legal, repaired truck misses the delivery for nothing. Flag it; don\'t strand it.' },
        { t: 'Reply "ok thx" and close the case.', fb: 'The worn tire and the driver\'s complaint would be lost. A comment back and a handover line keep them alive for the day team.' }
      ], note: '04:35 Repair complete, total $680. Right rear inner tire at 3/32 in (legal, low): flagged for the day team. Driver says the old tire was reported worn last week: day team to check.' }
    ]
  },
  {
    id: 'tire-steer', title: 'Bulge on the steer tire, and a hot load', cat: 'Tires', level: 'Advanced', time: '03:05',
    start: '03:05  T-2418. Driver reported a bulge on the left front (steer) tire at a fuel stop.',
    brief: 'Night shift, 03:05. Your limit is $500.',
    call: { id: 'tire-steer-1', voice: 'c', who: 'Driver · T-2418', lines: [
      'Hey, it\'s T-2418. Listen… listen, I\'m at the fuel island and I see a, like, a bubble. A bubble on my front tire. Driver side.',
      'It\'s holding air, OK? It\'s holding air. Pressure\'s fine. I\'m not stopping for this.',
      'I\'ve got a hot load, medical supplies, and dispatch already… dispatch already chewed me out once tonight. If I miss this appointment, that\'s on you guys. Not me.',
      'So just… just put it in the system and I\'ll get it looked at when I\'m back.'
    ] },
    calm: { ask: 'The driver wants to keep going. What do you say?', choices: [
      { t: 'I hear you, and I\'ll call dispatch about the appointment for you. But a bulge on a steer tire can blow at highway speed. Please don\'t move the truck. Can you send me a photo?', best: true, fb: 'Taking the dispatch call yourself takes the pressure off the driver. A bulge usually means the tread or sidewall is separating, and 49 CFR 393.75(a) forbids driving on a tire with a separation. A steer tire blowout can put the truck across the median.' },
      { t: 'If it\'s holding air, go slowly and get it checked at the delivery.', fb: 'Holding air doesn\'t make a separating tire safe. A front tire blowout at speed is one of the most dangerous failures a truck can have.' },
      { t: 'Not my problem if you miss the appointment. The rules are the rules.', fb: 'Right about the truck, wrong about the person. A driver who feels dismissed stops calling in. Own the dispatch problem so the driver doesn\'t have to.' }
    ], reply: 'Fine. I\'m sending a photo. But you\'re calling dispatch.', note: 'Driver at a fuel island, sees a bulge on the left steer tire. Driver wanted to continue: told not to move the truck. Photo requested.' },
    missing: { ask: 'What do you need to set up the repair and protect the load? Select all that apply.', options: [
      { t: 'Where exactly the truck is: road, exit, truck stop', correct: true, why: 'The tire shop or mobile tech has to find it.' },
      { t: 'The tire size from the sidewall', correct: true, why: 'So the right tire is brought or held in stock.' },
      { t: 'The appointment time and what the load is', correct: true, why: 'Dispatch needs both to re-plan or warn the customer.' },
      { t: 'How many driving hours the driver has left', correct: true, why: 'A two-hour repair can run into the hours limit; dispatch and safety must know early.' },
      { t: 'Who sold the company that tire', correct: false, why: 'A question for the day team, if anyone.' },
      { t: 'Whether the driver has had tickets before', correct: false, why: 'Not relevant, and not something to dig into on a breakdown call.' }
    ] },
    answer: { id: 'tire-steer-2', voice: 'c', who: 'Driver · T-2418', lines: [
      'I\'m at the truck stop at, uh… exit 145. I-40 westbound. The photo\'s in the app.',
      ['Tire size is… 295/75R22.5.', 'Tire size is… two ninety-five, seventy-five, R twenty-two point five.'],
      'The appointment\'s at six. Six! It\'s medical stuff, not frozen.',
      'And I\'ve got, like, four hours left on my clock. Four. So you better hurry.'
    ] },
    report: [
      { label: 'Road and direction', need: [['40']], show: 'I-40 westbound' },
      { label: 'Exit', need: [['145']], show: 'Exit 145, truck stop' },
      { label: 'Tire size', need: [['29575']], show: '295/75R22.5' },
      { label: 'Appointment time', need: [['6', '0600']], show: '06:00' },
      { label: 'Driving hours left', need: [['4', 'four']], show: 'About 4 h' }
    ],
    decide: { context: 'The photo shows a clear bulge on the left steer tire. The tire shop at the truck stop can replace it in about 90 minutes for $495.', ask: 'What do you do?', choices: [
      { t: 'Approve the tire shop, keep the truck parked until it\'s done, and call dispatch now about the 06:00 appointment and the driver\'s hours.', best: true, fb: 'Inside your limit, and the truck stays put until the tire is replaced. Dispatch hears about the appointment and the hours while there is still time to re-plan.' },
      { t: 'Approve it, and tell the driver to leave as soon as it\'s done and drive fast to make up time.', fb: '"Make up time" is pressure to speed. Managing the appointment is dispatch\'s job, not the driver\'s to beat.' },
      { t: 'Let the driver go now and book the tire for after the delivery, since it\'s medical supplies.', fb: 'An urgent load doesn\'t change 49 CFR 393.75. If the tire fails, the load doesn\'t arrive at all, and people get hurt.' }
    ], note: 'Tire shop at the truck stop: $495 (inside limit, approved by me), about 90 min. Truck stays parked until done. Dispatch told about the 06:00 appointment and the driver\'s 4 h left.' },
    updates: [
      { kind: 'call', time: '04:10', clip: { id: 'tire-steer-3', voice: 'c', who: 'Driver · T-2418', lines: [
        'Hey. Hey. Dispatch says I\'m going to miss the appointment anyway.',
        'And now I\'m… I\'m burning my hours just sitting here. This is your fault. Your fault.',
        'Can I just log this as, like… off duty or something?'
      ] }, ask: 'The driver asks how to log the waiting time. What do you say?', choices: [
        { t: 'I can\'t tell you how to log it. Log your time the way the rules and our policy say. I\'ll tell dispatch and safety you\'re getting low on hours so they can re-plan.', best: true, fb: 'The driver is responsible for their own log, and policy questions go to safety. Suggesting an entry can make you part of a false log. Your job is to flag the hours problem early.' },
        { t: 'Sure, log it as off duty. You\'re only waiting.', fb: 'Whether waiting counts as on duty depends on the rules and the situation, and that isn\'t your call. Coaching a log entry puts you and the company at risk.' },
        { t: 'That\'s between you and dispatch.', fb: 'Technically true, but it leaves the driver alone with a problem you can help with. An hours problem is a report to dispatch and safety, per procedure.' }
      ], note: '04:10 Driver upset about hours, asked how to log the waiting time: told to log it per the rules and policy. Dispatch and safety told the driver is getting low on hours.' },
      { kind: 'wo', time: '05:20', who: 'Work order comment · Tire shop', text: 'Left steer tire replaced, torqued and checked. Invoice $585 (includes $90 for new valve stem and balancing).', ask: 'You approved $495. What now?', choices: [
        { t: 'Ask the vendor in a comment why the total rose by $90 without a call, and send the difference to the on-call manager or the morning team, per procedure. Don\'t approve it silently.', best: true, fb: '$585 is over your limit, and price changes are supposed to come before the work. Recording the question keeps the vendor honest and the decision with the right person.' },
        { t: 'Approve it. It\'s close enough to the limit.', fb: 'Approving a quiet increase after the fact, over your limit, teaches vendors to add extras without calling.' },
        { t: 'Refuse the $90 and tell the vendor to take the valve stem back off.', fb: 'The work is done and it may well be needed. Disputing it isn\'t your decision at night: record it and send it up.' }
      ], note: '05:20 Tire replaced. Invoice $585 vs $495 approved: asked vendor in the work order why it rose without a call; difference sent to on-call manager per procedure.' }
    ]
  },
  {
    id: 'cel-def', title: 'Light\'s on, and it\'s the fuel station\'s fault', cat: 'Warning lights', level: 'Beginner', time: '23:50',
    start: '23:50  T-3106. Driver reported a check engine light and loss of power.',
    brief: 'Night shift, 23:50. Your procedure: an amber engine light with a power loss means the truck stays parked until a tech diagnoses it. Your limit is $500.',
    call: { id: 'cel-def-1', voice: 'a', who: 'Driver · T-3106', lines: [
      'Hi, yeah, this is T-3106. My check engine light\'s on and the truck\'s got… it\'s got no power. Like, forty miles an hour, tops.',
      'And I know exactly what it is. I know exactly. That last fuel stop sold me bad fuel. It\'s their fault, not mine. I want that written down.',
      'I pulled off at a… a rest area.',
      'Oh, and there was a message about, I don\'t know… emissions or something. And it smoked. It smoked a bit when I started it.',
      'Can I just keep going slow? I\'ve only got eighty miles left. Eighty.'
    ] },
    calm: { ask: 'The driver is sure it\'s bad fuel and wants to keep going. What do you say?', choices: [
      { t: 'I\'ll write down that you think it\'s the fuel, in your words. Nobody knows the cause yet, so let\'s get the facts. Please stay parked while we sort it out.', best: true, fb: 'You record the driver\'s view without confirming it. Whether it was the fuel is for a tech to find out. Staying parked follows your procedure for a light with a power loss.' },
      { t: 'Bad fuel, got it. I\'ll report the fuel station.', fb: 'You don\'t know that. Writing the driver\'s guess as the cause can send the repair the wrong way and wrongly blame a business.' },
      { t: 'Sounds minor. Keep going slow, it\'s only 80 miles.', fb: 'A truck doing 40 mph on a highway is a danger in itself, and the smoke and warning say something is wrong. 49 CFR 396.7 forbids driving a truck likely to break down or cause a crash.' }
    ], reply: 'Fine. I\'m parked. But write down it was the fuel.', note: 'Amber check engine light, power loss (about 40 mph top speed), emissions message, some smoke at start. Driver says: "That last fuel stop sold me bad fuel." Truck parked at a rest area.' },
    missing: { ask: 'What do you still need? Select all that apply.', options: [
      { t: 'Which rest area: road, direction, mile marker', correct: true, why: 'The tech has to find it.' },
      { t: 'The exact dash message or a photo of it', correct: true, why: '"Emissions or something" isn\'t enough. The message or code points the tech the right way.' },
      { t: 'The color of the light', correct: true, why: 'Amber and red mean different things, and your procedure treats them differently.' },
      { t: 'The trailer number and the load', correct: true, why: 'Dispatch needs them to re-plan.' },
      { t: 'Which brand of fuel station it was', correct: false, why: 'The receipt shows that later if it matters. It doesn\'t change what you do now.' },
      { t: 'Where the driver worked before', correct: false, why: 'Not relevant.' }
    ] },
    answer: { id: 'cel-def-2', voice: 'a', who: 'Driver · T-3106', lines: [
      'Rest area on I-35 north… mile marker, uh, 92.',
      'The light\'s yellow. It says… uh… DEF fluid quality, engine power reduced. I sent you a picture.',
      'The trailer\'s TR-4420. Dry van, empty. I was going to pick up in the morning. In the morning!'
    ] },
    report: [
      { label: 'Road and direction', need: [['35']], show: 'I-35 northbound, rest area' },
      { label: 'Mile marker', need: [['92']], show: '92' },
      { label: 'Light color', need: [['amber', 'yellow']], show: 'Amber' },
      { label: 'Dash message', need: [['def']], show: '"DEF fluid quality, engine power reduced" (photo in app)' },
      { label: 'Trailer and load', need: [['4420'], ['empty', 'mt']], show: 'TR-4420, empty dry van' }
    ],
    decide: { context: 'The truck is parked at the rest area.', ask: 'What do you do?', choices: [
      { t: 'Keep the truck parked and send a mobile tech from the vendor list. Tell the driver the plan and when you\'ll call back.', best: true, fb: 'Follows your procedure and gets a diagnosis instead of a guess.' },
      { t: 'Tell the driver to switch the engine off and on until the light clears.', fb: 'Restarting hides the problem and can clear what the tech needs to see. The power loss will come back, maybe on a highway.' },
      { t: 'Let the driver go slowly to the pickup. The trailer is empty, so it\'s safe.', fb: 'An empty trailer doesn\'t fix the engine. A truck at 40 mph on an interstate is a crash risk (49 CFR 396.7).' }
    ], note: 'Mobile tech from the vendor list sent. Driver told to stay parked; check-in set.' },
    updates: [
      { kind: 'call', time: '01:40', clip: { id: 'cel-def-3', voice: 'c', who: 'Mobile tech', lines: [
        'Yeah, I\'m at your truck at the rest area. So, the DEF tank. Somebody put diesel in it. It smells like diesel, it\'s the wrong color.',
        'The whole DEF system needs to be drained and flushed. Maybe a new pump. I can\'t do that out here.',
        'It needs a tow to the shop, and the shop can\'t start until eight. The tow is $390. The repair\'s probably a couple thousand.'
      ] }, ask: 'What do you do?', choices: [
        { t: 'Approve the $390 tow (inside your limit), send the repair estimate to the on-call manager, and tell dispatch the morning pickup is at risk.', best: true, fb: 'The tow is yours to approve. The repair is far above your limit, so it goes up. Dispatch hears now, not at 08:00.' },
        { t: 'Tell the driver they put diesel in the DEF tank and it\'ll come out of their pay.', fb: 'Nobody has established who did what, and pay or discipline isn\'t your decision. Accusing a driver on the phone at night is unfair and may be wrong.' },
        { t: 'Ask the tech to drain the tank at the rest area so the driver can continue.', fb: 'The tech has said it can\'t be done there. Pushing a roadside fix on a contaminated system risks far bigger damage, and the power loss stays.' }
      ], note: '01:40 Tech found diesel in the DEF tank; needs drain, flush, maybe a pump; shop opens 08:00. Tow $390 approved by me. Repair estimate (about $2,000) sent to on-call manager. Dispatch told the pickup is at risk.' },
      { kind: 'wo', time: '06:15', who: 'Work order comment · Shop intake', text: 'Unit received 03:50. Confirmed diesel in DEF tank. Fuel receipt from last stop (photo in app) shows diesel and DEF bought at the same pump island. Driver statement: "bad fuel at the last stop."', ask: 'What goes in your handover?', choices: [
        { t: 'The facts only: what the tech found, the receipt and the driver\'s words in quotes. Flag it for the day team and safety, per procedure; they decide any follow-up.', best: true, fb: 'Facts in, conclusions out. The people who decide on follow-up get everything they need, and nobody is judged in a handover note.' },
        { t: '"Driver error: driver put diesel in the DEF tank."', fb: 'A conclusion nobody has reached yet. It may be right, but it\'s not yours to write down as fact.' },
        { t: 'Leave the receipt out, so the driver doesn\'t get in trouble.', fb: 'Hiding facts protects nobody and costs you trust when it comes out. Report what is known, fairly.' }
      ], note: '06:15 Shop confirmed diesel in the DEF tank. Receipt shows diesel and DEF bought at the same pump island. Driver says: "bad fuel at the last stop." Flagged for the day team and safety; no conclusion drawn.' }
    ]
  },
  {
    id: 'deer', title: 'It came out of nowhere', cat: 'Animal strike', level: 'Beginner', time: '23:30',
    start: '23:30  T-1752. Driver reported hitting a deer.',
    brief: 'Night shift, 23:30. Your limit is $500.',
    call: { id: 'deer-1', voice: 'c', who: 'Driver · T-1752', lines: [
      'Oh man. Oh man, oh man. I just hit a deer. A big one.',
      'It came out of nowhere, I swear. I swear. There was nothing I could do.',
      'Please… please don\'t write me up for this. I was doing the speed limit.',
      'I\'m OK, I think. The front\'s all… it\'s all smashed. One headlight\'s out.',
      'There\'s something dripping under the front. Kind of a… a sweet smell.',
      'I think I can still drive it, though. I just want to get to the yard. It\'s like thirty miles.'
    ] },
    calm: { ask: 'The driver is shaken and worried about blame. What do you say first?', choices: [
      { t: 'Deer strikes happen. I\'m writing down what happened, not blaming you. First: are you hurt at all, and are you off the road with your flashers on?', best: true, fb: 'Reassurance gets you clear facts, because a scared driver leaves things out. Injury and the stopped truck come before the damage.' },
      { t: 'Were you speeding? Most deer strikes can be avoided.', fb: 'An interrogation at the scene makes the driver defensive and slows everything down. If anyone needs to review speed, the truck\'s data will show it later.' },
      { t: 'If it drives, go to the yard and we\'ll look in the morning.', fb: 'A leak with a sweet smell is usually coolant, and a missing headlight at night breaks the lighting rules (49 CFR 393.9). Don\'t send this truck anywhere yet.' }
    ], reply: 'I\'m not hurt. I\'m on the shoulder, flashers on.', note: 'Driver unhurt, on the shoulder, flashers on. Front damage, one headlight out, something dripping with a sweet smell. Driver says: "It came out of nowhere, there was nothing I could do."' },
    missing: { ask: 'What do you still need? Select all that apply.', options: [
      { t: 'The exact location', correct: true, why: 'Road, direction and mile marker for the tech or tow.' },
      { t: 'The trailer number and the load', correct: true, why: 'Dispatch will need to re-plan.' },
      { t: 'Whether any other vehicle or person was involved', correct: true, why: 'Changes who must be called, police included.' },
      { t: 'Any warning lights or gauges, and whether it\'s still leaking', correct: true, why: 'A rising temperature with a coolant leak means the engine must be shut down.' },
      { t: 'How many deer the driver has hit before', correct: false, why: 'Not relevant tonight, and it sounds like blame.' },
      { t: 'The driver\'s own insurance company', correct: false, why: 'A company truck is the company\'s matter. Not needed.' }
    ] },
    answer: { id: 'deer-2', voice: 'c', who: 'Driver · T-1752', lines: [
      'Highway 20, eastbound… mile marker 117. 117.',
      'Nobody else. Just me and the deer. The deer\'s in the ditch.',
      'I\'m pulling TR-3307. Loaded. Lumber.',
      'The temperature gauge is going up… going up a little. And yeah, it\'s still dripping. Green stuff.'
    ] },
    report: [
      { label: 'Road and direction', need: [['20']], show: 'Highway 20 eastbound' },
      { label: 'Mile marker', need: [['117']], show: '117' },
      { label: 'Trailer number', need: [['3307']], show: 'TR-3307, loaded, lumber' },
      { label: 'What is leaking (driver\'s description)', need: [['green', 'coolant', 'antifreeze', 'sweet']], show: 'Green fluid, sweet smell (likely coolant)' },
      { label: 'Light damage', need: [['headlight', 'headlamp', 'light']], show: 'One headlight out' }
    ],
    decide: { context: 'The temperature gauge is rising and one headlight is out. It\'s 23:40.', ask: 'What do you do?', choices: [
      { t: 'Engine off, truck stays put. Get a tech or a tow from the vendor list, and go to the on-call manager if the price is over your limit.', best: true, fb: 'A coolant leak with a rising temperature can destroy the engine within miles (49 CFR 396.7), and a missing headlight at night breaks 49 CFR 393.9.' },
      { t: 'Drive slowly to the yard with the flashers on.', fb: 'Flashers don\'t replace a headlight, and 30 miles with a coolant leak can cost an engine.' },
      { t: 'Top up the radiator with water and keep going.', fb: 'Opening a hot radiator can scald the driver, the leak continues and the headlight is still out.' }
    ], note: 'Engine off, truck stays. Temperature gauge rising, coolant leaking. Road service requested from the vendor list.' },
    updates: [
      { kind: 'call', time: '00:20', clip: { id: 'deer-3', voice: 'a', who: 'Road-service tech', lines: [
        'I\'m with your truck on Highway 20. The radiator\'s punctured, the fan shroud\'s broken, and the headlight assembly\'s gone.',
        'It\'s not fixable on the road. It needs a tow to a shop. The closest one\'s forty miles.',
        'The tow is $1,150.'
      ] }, ask: 'What do you do?', choices: [
        { t: 'Call the on-call manager for the $1,150 tow, and tell safety per procedure that the truck is being towed because of damage from a collision.', best: true, fb: 'Over your limit, so it goes up. A tow-away because of disabling damage can make this an accident under 49 CFR 390.5 even with nobody hurt. Safety decides what follows; you make sure they know tonight.' },
        { t: 'Approve the tow and leave safety out of it. Nobody was hurt.', fb: 'Over your limit, and "nobody hurt" doesn\'t settle it: a tow-away for disabling damage is part of the accident definition (49 CFR 390.5).' },
        { t: 'Ask the tech to patch the radiator so the driver can reach the yard.', fb: 'The tech has said it can\'t be fixed on the road. A patched radiator and no headlight is still an unsafe truck (49 CFR 396.7, 393.9).' }
      ], note: '00:20 Radiator punctured, fan shroud broken, headlight assembly gone: tow needed, $1,150, closest shop 40 miles. On-call manager called for approval. Safety told: tow-away after a collision (possible accident, 49 CFR 390.5).' },
      { kind: 'wo', time: '03:05', who: 'Work order comment · Shop', text: 'Unit at shop. Radiator, fan shroud and left headlamp assembly ordered, ETA tomorrow 14:00. Driver asking about a hotel.', ask: 'What do you do?', choices: [
        { t: 'Tell dispatch the truck is down until about 14:00 so the lumber load can be re-planned, arrange the driver\'s hotel per procedure, and put it all in the handover.', best: true, fb: 'Dispatch needs hours to re-plan a load. Telling them at 03:00 instead of 08:00 can save the delivery. The driver\'s rest is part of the job.' },
        { t: 'Leave the load for the day team. It\'s not urgent.', fb: 'Every hour you wait is an hour dispatch loses. A loaded trailer stuck until 14:00 is exactly what they need to hear about early.' },
        { t: 'Reply "ok" in the comment.', fb: 'No decision, nothing recorded, and the driver is still asking about a hotel.' }
      ], note: '03:05 Parts ordered, truck ready about 14:00 tomorrow. Dispatch told (lumber load to re-plan). Driver hotel arranged per procedure.' }
    ]
  },
  {
    id: 'win-ditch', title: 'Slid off the ramp', cat: 'Winter', level: 'Beginner', time: '01:45',
    start: '01:45  T-2077. Driver reported sliding off an icy ramp.',
    brief: 'Night shift, 01:45. Snow and ice across the region.',
    call: { id: 'win-ditch-1', voice: 'a', who: 'Driver · T-2077', lines: [
      'Hey! Hey! I\'m, I\'m in the ditch. I slid off the ramp.',
      'The ramp\'s a sheet of ice. They didn\'t salt anything! Nothing!',
      'And dispatch knew it was bad out here. They knew. They pushed me to go anyway. This is not on me.',
      'The truck\'s leaning. The trailer\'s kind of… sticking out.',
      'I don\'t know. I\'m fine, I guess. My shoulder… my shoulder hurts a bit.'
    ] },
    calm: { ask: 'The driver is panicking and blaming the road and dispatch. What do you say first?', choices: [
      { t: 'You\'re talking to me, that\'s good. You said your shoulder hurts: do you need an ambulance? And is the trailer in a lane of traffic?', best: true, fb: 'Injury and traffic first. The salt and dispatch complaints get written down later, in the driver\'s words, for the people who review it.' },
      { t: 'Did dispatch really push you? Tell me exactly what they said.', fb: 'A fair question for later. Right now it delays the two things that matter: the injury and the trailer in the road.' },
      { t: 'How fast were you going on that ice?', fb: 'Blame-sounding questions shut a scared driver down. Speed is for the data and the safety review, not this minute.' }
    ], reply: 'No ambulance. It\'s just sore. But yeah, the back of the trailer is in the right lane a bit.', note: 'Driver says shoulder hurts, declined an ambulance. Trailer partly in the right lane. Driver says: "The ramp wasn\'t salted" and "dispatch pushed me to go."' },
    missing: { ask: 'What do you still need? Select all that apply.', options: [
      { t: 'The exact ramp: road, direction, exit', correct: true, why: 'For police and the recovery company.' },
      { t: 'The trailer number and the load', correct: true, why: 'Recovery needs the weight; dispatch needs to re-plan.' },
      { t: 'Engine running, heat, fuel level', correct: true, why: 'A long wait in the cold is the next danger.' },
      { t: 'Flashers on and triangles out', correct: true, why: 'A truck partly in a lane at night must be marked (49 CFR 392.22).' },
      { t: 'Who was supposed to salt the ramp', correct: false, why: 'Not your question tonight.' },
      { t: 'The dispatcher\'s name', correct: false, why: 'Useful in the handover later. It doesn\'t help now.' }
    ] },
    answer: { id: 'win-ditch-2', voice: 'a', who: 'Driver · T-2077', lines: [
      'It\'s the exit ramp off I-94 westbound. Exit… 201.',
      'The engine\'s running. Heat\'s on. I\'ve got, uh… half a tank.',
      'Flashers are on. The triangles are out.',
      'The trailer is TR-9025. Loaded, paper towels.'
    ] },
    report: [
      { label: 'Road and direction', need: [['94']], show: 'I-94 westbound, exit ramp' },
      { label: 'Exit', need: [['201']], show: 'Exit 201' },
      { label: 'Trailer number', need: [['9025']], show: 'TR-9025, loaded, paper towels' },
      { label: 'Injury reported', need: [['shoulder']], show: 'Sore shoulder, ambulance declined' },
      { label: 'Blocking traffic?', need: [['lane', 'yes']], show: 'Yes, trailer partly in the right lane' }
    ],
    decide: { context: 'The trailer is partly in a lane and the driver says the shoulder hurts.', ask: 'What do you do?', choices: [
      { t: 'Have the driver call 911 now (or call it yourself), because the trailer is in a lane, then order a heavy recovery and tell the on-call manager and safety, per procedure.', best: true, fb: 'A trailer in a live lane on ice is a crash waiting to happen: police come first. Safety needs to know tonight, because an injury treated away from the scene or a tow-away can make this an accident (49 CFR 390.5).' },
      { t: 'Order a wrecker. The driver can call the police if they want.', fb: 'Leaving it to the driver risks nobody calling. A blocked lane at night on ice needs police now.' },
      { t: 'Ask the driver to try driving out of the ditch slowly.', fb: 'A leaning truck on ice can roll over or jackknife into traffic. Recovery is a job for a heavy wrecker.' }
    ], note: '911 called: trailer partly in the right lane. Heavy recovery requested. On-call manager and safety told (possible accident: injury reported, tow likely).' },
    updates: [
      { kind: 'call', time: '03:10', clip: { id: 'win-ditch-3', voice: 'c', who: 'Recovery company', lines: [
        'Recovery company here. We\'ve got your unit on I-94. The state\'s got that ramp closed.',
        'It\'s a heavy recovery, two trucks. It\'s going to be at least four hours before we can get there.',
        'It\'s $2,400, minimum.'
      ] }, ask: 'What do you do?', choices: [
        { t: 'Get the on-call manager\'s approval, and check the driver can stay warm: fuel, heat, and the exhaust kept clear of snow while the engine idles.', best: true, fb: 'Over your limit, so it goes up. Four hours in a snowbank is the next risk: a blocked exhaust can fill the cab with carbon monoxide.' },
        { t: 'Look for a cheaper wrecker first.', fb: 'The ramp is closed and every recovery company is busy in a storm. Shopping around costs hours the driver spends in a ditch.' },
        { t: 'Tell the driver to walk to the nearest gas station to wait.', fb: 'Walking along a closed, icy ramp at night is more dangerous than staying in a warm cab with a clear exhaust.' }
      ], note: '03:10 Recovery: ramp closed by the state, at least 4 h, $2,400 minimum: on-call manager approval requested. Driver: engine running, heat on, half a tank; told to keep the exhaust clear of snow.' },
      { kind: 'wo', time: '06:20', who: 'Work order comment · Recovery company', text: 'Unit recovered 06:05. Tractor: bumper and fairing damage, drivable. Trailer TR-9025: landing gear bent, not safe to move. Driver taken to urgent care by police to have the shoulder checked.', ask: 'What do you do now?', choices: [
        { t: 'Tell safety now: the driver was taken for treatment and the trailer is damaged, so this may be an accident under the rules. Then tell dispatch the trailer can\'t move.', best: true, fb: 'An injury treated away from the scene makes this an accident under 49 CFR 390.5. Post-accident testing has deadlines (alcohol within 8 hours, drugs within 32, 49 CFR 382.303) that safety decides on, so they need it now, not at 08:00.' },
        { t: 'Put it in the handover for 08:00.', fb: 'By 08:00 the alcohol-test window may be closing. Safety decisions with deadlines don\'t wait for the day shift.' },
        { t: 'Tell the driver to drive the tractor back to the yard after urgent care.', fb: 'Whether the driver is fit to drive, and whether testing comes first, are safety\'s decisions, not yours.' }
      ], note: '06:20 Recovered 06:05. Tractor drivable (bumper, fairing). Trailer TR-9025 not safe to move (landing gear). Driver taken to urgent care: safety told at once (accident, 49 CFR 390.5). Dispatch told.' }
    ]
  },
  {
    id: 'win-gel', title: 'Freezing, and nobody called back', cat: 'Winter', level: 'Advanced', time: '02:30',
    start: '02:30  T-2690. Driver reported a gelled fuel breakdown at -18°F, after waiting two hours for a call back.',
    brief: 'Night shift, 02:30, -18°F outside. You just started; the driver says an earlier call went unanswered.',
    call: { id: 'win-gel-1', voice: 'c', who: 'Driver · T-2690', lines: [
      'Finally! Finally. I called two hours ago and nobody called me back! Nobody!',
      'The truck died. The fuel\'s gelled. It\'s minus eighteen out here.',
      'Somebody at the yard didn\'t put additive in. That\'s on them. That\'s on them.',
      'I\'ve got no heat. The bunk heater won\'t… it won\'t run either.',
      'I\'m freezing. I can\'t feel my fingers. What are you people… what are you doing?'
    ] },
    calm: { ask: 'The driver is cold, angry and was let down earlier. What do you say?', choices: [
      { t: 'I\'m sorry nobody called you back. I\'m on it now and I\'ll stay on it. First: can you get somewhere warm? Is there a building or truck stop near you?', best: true, fb: 'Apologise once, without blaming a colleague, and move straight to the danger: cold. Numb fingers at -18°F are a warning sign. If the driver can\'t get warm, it\'s a 911 call.' },
      { t: 'That wasn\'t me. The evening shift must have dropped it.', fb: 'True or not, blaming a colleague makes the company look worse and doesn\'t warm anyone up. The missed call goes in the handover, as a fact.' },
      { t: 'Did you add anti-gel at your last stop? Drivers usually carry it.', fb: 'Blame now, when the driver is in danger, is the worst timing. How the fuel gelled is a question for later.' }
    ], reply: 'There\'s a truck stop maybe half a mile up. I could walk, I guess.', note: 'Truck dead, fuel gelled, -18°F, no heat (bunk heater not working). Driver says the first call two hours ago went unanswered, and: "Somebody at the yard didn\'t put additive in."' },
    missing: { ask: 'What do you still need? Select all that apply.', options: [
      { t: 'The exact location', correct: true, why: 'For the fuel service and, if needed, 911.' },
      { t: 'Whether the driver can walk there safely, and how the hands are', correct: true, why: 'Cold injury can get serious fast. You need to know when to call 911.' },
      { t: 'The trailer, the load and whether the reefer is running', correct: true, why: 'A temperature-controlled load can be lost too.' },
      { t: 'The driver\'s hours left', correct: true, why: 'After a long wait the hours can run out before the truck runs again.' },
      { t: 'Who at the yard fuelled the truck', correct: false, why: 'A question for the day team. It changes nothing tonight.' },
      { t: 'The driver\'s opinion of the fuel brand', correct: false, why: 'Not needed.' }
    ] },
    answer: { id: 'win-gel-2', voice: 'c', who: 'Driver · T-2690', lines: [
      'US-2, eastbound, about… mile marker 340.',
      'The trailer\'s TR-6180. It\'s a reefer, produce, it has to stay at thirty-four degrees. The reefer\'s still running on its own tank.',
      'I\'ve got maybe… five hours left.',
      'My fingers are just cold. I\'ve got gloves. I\'ll… I\'ll walk to the truck stop.'
    ] },
    report: [
      { label: 'Road and direction', need: [['2'], ['east', 'eb']], show: 'US-2 eastbound' },
      { label: 'Mile marker', need: [['340']], show: 'About 340' },
      { label: 'Trailer number', need: [['6180']], show: 'TR-6180, reefer, produce' },
      { label: 'Reefer set point (°F)', need: [['34']], show: '34°F, reefer running on its own fuel' },
      { label: 'Driving hours left', need: [['5', 'five']], show: 'About 5 h' }
    ],
    decide: { context: 'The driver will walk half a mile to a truck stop. You still need a fuel-service vendor.', ask: 'What do you do?', choices: [
      { t: 'Tell the driver to go to the truck stop now and call you when they get there, then find a fuel-service vendor. If the driver feels worse on the way, call 911.', best: true, fb: 'Warmth first, then the truck. A check-in call tells you the driver made it.' },
      { t: 'Tell the driver to stay in the cab until the vendor comes. Walking out there is risky.', fb: 'A cab with no heat at -18°F becomes dangerous within hours. A short walk to warmth is the safer choice for a driver who says they can make it.' },
      { t: 'Ask the driver to keep trying to start the engine.', fb: 'Gelled fuel won\'t start that way. It drains the batteries the tech will need, and keeps the driver in the cold.' }
    ], note: 'Driver walking to a truck stop about half a mile ahead; to call when there. Fuel-service vendor being found. 911 if the driver gets worse.' },
    updates: [
      { kind: 'call', time: '03:30', clip: { id: 'win-gel-3', voice: 'a', who: 'Fuel-service vendor', lines: [
        'Fuel service. We can come treat the fuel and change the filters.',
        'But we\'re booked solid with gelled trucks tonight. The earliest is six a.m.',
        'It\'ll be $650.'
      ] }, ask: 'What do you do?', choices: [
        { t: 'Book it, get the on-call manager\'s OK for the $650, make sure the driver can wait at the truck stop, and tell dispatch the produce load will be late.', best: true, fb: 'A confirmed 06:00 slot beats nothing on a storm night. Over your limit, so it goes up. Dispatch hears about the late load now.' },
        { t: 'Book it and tell the driver to wait in the truck.', fb: 'There is no heat in the truck. The driver waits somewhere warm.' },
        { t: 'Don\'t book it. Keep calling vendors until one can come sooner.', fb: 'You may lose the only slot. Book it, then keep looking for a faster one if you want.' }
      ], note: '03:30 Fuel service booked for 06:00, $650: on-call manager approval requested. Driver waiting at the truck stop. Dispatch told the produce load will be late.' },
      { kind: 'call', time: '07:10', clip: { id: 'win-gel-4', voice: 'c', who: 'Driver · T-2690', lines: [
        'The truck\'s running. But man… I\'ve been up all night. All night.',
        'And the roads are still bad. Ice everywhere.',
        'Dispatch wants me rolling right now. Right now. What do I… what do I do?'
      ] }, ask: 'The driver is exhausted and the roads are icy. What do you say?', choices: [
        { t: 'If you\'re too tired or the roads are too dangerous, you don\'t drive. The rules back you on that. I\'ll tell dispatch and safety right now so they can talk to you about the hours and the load.', best: true, fb: 'Nobody may drive while too tired to drive safely (49 CFR 392.3), and driving stops when conditions get too dangerous (49 CFR 392.14). The decision to drive is the driver\'s; you make sure dispatch and safety know.' },
        { t: 'Dispatch is in charge of the load. Do what they say.', fb: 'Dispatch manages loads, not fatigue or road safety. A carrier may not require a driver to drive while too tired (49 CFR 392.3).' },
        { t: 'You\'re allowed two extra hours for bad weather, so you\'ll be fine.', fb: 'That exception only covers conditions not known or reasonably knowable at dispatch (49 CFR 395.2), and it never makes tired driving safe. It\'s not your call to make.' }
      ], note: '07:10 Truck running. Driver says they are exhausted and the roads are icy; dispatch wants them moving. Told not to drive if too tired or conditions too dangerous (49 CFR 392.3, 392.14). Dispatch and safety told at once.' }
    ]
  }
];

/* Text matching for the report fields: lower case, letters and digits only. */
const cdNorm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
const cdFieldOk = (f, v) => { const n = cdNorm(v); return !!n && f.need.every((alts) => alts.some((a) => n.includes(cdNorm(a)))); };
const cdLine = (l) => (Array.isArray(l) ? l[0] : l);
const cdAudio = (clip) => `audio/calldesk/${clip.id}.mp3`;

function cdPlayer(clip, ring) {
  return `<div class="cd-call" data-cd-clip="${clip.id}">
    <div class="cd-call__head"><span class="cd-call__icon">${icon('phone')}</span><div><strong>${esc(clip.who)}</strong><span class="small muted">${ring ? 'Incoming call' : 'On the line'}</span></div></div>
    <audio controls preload="none" src="${cdAudio(clip)}"></audio>
    <details class="cd-call__tx"><summary>Transcript</summary>${clip.lines.map((l) => `<p>${esc(cdLine(l))}</p>`).join('')}</details>
  </div>`;
}

function mountCallDesk(el, c) {
  el.innerHTML = `<div class="sim fc cd">
    <div class="sim__head"><span class="sim__tag">${icon('phone', 'icon--sm')} Call Desk</span><h2>${esc(c.title)}</h2></div>
    <div class="sim__brief"><p>${esc(c.brief)} Listen to each call, then choose, select or type your answer. If you pick something that would go wrong, you'll see what it would cause and can choose again.</p></div>
    ${simLabel(CALLDESK_VOICE_NOTE)}
    <div class="dialog fc__log" role="log" aria-label="The case so far" data-cd-log></div>
    <div data-cd-stage></div>
  </div>`;
  const log = $('[data-cd-log]', el); const stage = $('[data-cd-stage]', el);
  let pts; let max; let missed; let notes; let reportLines;
  const bubble = (who, text, k) => log.insertAdjacentHTML('beforeend', `<div class="bubble bubble--${k}">${k !== 'note' ? `<span class="bubble__who">${esc(who)}</span>` : ''}${inline(text)}</div>`);
  // Calls stay collapsed in the log, so the report is written from listening, not copied.
  const clipBubble = (clip, time) => log.insertAdjacentHTML('beforeend', `<div class="bubble bubble--them"><span class="bubble__who">${esc(clip.who)} · ${esc(time)}</span><details class="cd-call__tx"><summary>${icon('phone', 'icon--sm')} Call taken · transcript</summary>${clip.lines.map((l) => `<p>${esc(cdLine(l))}</p>`).join('')}</details></div>`);
  const stopAudio = () => $$('audio', el).forEach((a) => { try { a.pause(); } catch (e) { /* ignore */ } });
  const playIn = (box) => { const a = $('audio', box); if (!a) return; stopAudio(); const p = a.play(); if (p && p.catch) p.catch(() => {}); };
  // Choice step: a wrong pick shows what it would cause; the learner chooses again.
  const choose = (head, s, skill, onDone) => {
    max++;
    stage.innerHTML = `<div class="fc__step">${head}<p class="fc__ask"><strong>${esc(s.ask)}</strong></p>
      <div class="fc__choices">${shuffle(s.choices.map((x, k) => k)).map((k) => `<button type="button" class="btn btn--outline fc__choice" data-k="${k}">${esc(s.choices[k].t)}</button>`).join('')}</div>
      <div class="fc__fb" aria-live="polite" data-cd-fb></div></div>`;
    let tried = false;
    $$('[data-k]', stage).forEach((b) => b.addEventListener('click', () => {
      const ch = s.choices[+b.dataset.k];
      if (!ch.best) {
        if (!tried) missed.push(skill);
        tried = true; b.disabled = true; b.classList.add('is-wrong');
        $('[data-cd-fb]', stage).innerHTML = `<ul class="sim-fbs">${simFb(false, 'What this would cause', ch.fb + ' Choose again.')}</ul>`;
        return;
      }
      if (!tried) pts++;
      stopAudio();
      bubble('You', ch.t, 'me');
      onDone(`<ul class="sim-fbs">${simFb(true, tried ? 'That\'s the move' : 'Right first time', ch.fb)}</ul>`);
    }));
  };
  const next = (fb, fn) => { stage.innerHTML = `${fb}<button type="button" class="btn btn--primary btn--sm mt-4" data-cd-next>Continue ${icon('arrow-r', 'icon--sm')}</button>`; const b = $('[data-cd-next]', stage); b.addEventListener('click', fn); b.focus({ preventScroll: true }); };

  const stepRing = () => {
    stage.innerHTML = `<div class="fc__step"><span class="eyebrow">${esc(c.time)} · Your phone rings</span>
      <button type="button" class="btn btn--primary cd-answer" data-cd-answer>${icon('phone', 'icon--sm')} Answer the call</button></div>`;
    $('[data-cd-answer]', stage).addEventListener('click', () => {
      stage.innerHTML = `<div class="fc__step"><span class="eyebrow">${esc(c.time)} · Listen</span>${cdPlayer(c.call, true)}
        <button type="button" class="btn btn--primary btn--sm" data-cd-heard>I've heard the driver ${icon('arrow-r', 'icon--sm')}</button></div>`;
      playIn(stage);
      $('[data-cd-heard]', stage).addEventListener('click', () => { clipBubble(c.call, c.time); stepCalm(); });
    });
  };
  const replay = (clip) => `<details class="cd-replay"><summary>${icon('play', 'icon--sm')} Hear the call again</summary>${cdPlayer(clip, false)}</details>`;
  const stepCalm = () => choose(`<span class="eyebrow">Step 1 · Handle the caller</span>${replay(c.call)}`, c.calm, 'Calm the caller, keep blame out', (fb) => {
    bubble(c.call.who, c.calm.reply, 'them'); notes.push(c.calm.note); next(fb, stepMissing);
  });
  const stepMissing = () => {
    const m = c.missing; max++;
    stage.innerHTML = `<div class="fc__step"><span class="eyebrow">Step 2 · What's missing?</span>${replay(c.call)}<p class="fc__ask"><strong>${esc(m.ask)}</strong></p>
      <div class="cd-multi">${shuffle(m.options.map((o, k) => k)).map((k) => `<label class="cd-opt"><input type="checkbox" value="${k}"> <span>${esc(m.options[k].t)}</span></label>`).join('')}</div>
      <button type="button" class="btn btn--primary btn--sm" data-cd-check>Check</button><div aria-live="polite" data-cd-fb></div></div>`;
    $('[data-cd-check]', stage).addEventListener('click', () => {
      const picked = new Set($$('input:checked', stage).map((i) => +i.value));
      const right = m.options.every((o, k) => o.correct === picked.has(k));
      if (right) pts++; else missed.push('Spot the missing facts');
      $$('.cd-opt', stage).forEach((lab) => { const k = +$('input', lab).value; const o = m.options[k]; $('input', lab).disabled = true; lab.classList.add(o.correct === picked.has(k) ? 'is-ok' : 'is-bad'); lab.insertAdjacentHTML('beforeend', `<span class="cd-opt__why">${o.correct ? 'Needed' : 'Not needed'}: ${esc(o.why)}</span>`); });
      $('[data-cd-check]', stage).remove();
      $('[data-cd-fb]', stage).innerHTML = `<ul class="sim-fbs">${simFb(right, right ? 'You spotted everything you need' : 'Compare your picks with the notes above', right ? '' : 'Ask for every missing fact in one go, before you call anyone.')}</ul>
        <button type="button" class="btn btn--primary btn--sm mt-4" data-cd-ask>${icon('phone', 'icon--sm')} Ask the driver</button>`;
      $('[data-cd-ask]', stage).addEventListener('click', stepAnswer);
    });
  };
  const stepAnswer = () => {
    bubble('You', 'Asks for the missing facts.', 'me');
    stage.innerHTML = `<div class="fc__step"><span class="eyebrow">Step 3 · Listen for the facts</span>${cdPlayer(c.answer, false)}
      <button type="button" class="btn btn--primary btn--sm" data-cd-heard>Write the report ${icon('arrow-r', 'icon--sm')}</button></div>`;
    playIn(stage);
    $('[data-cd-heard]', stage).addEventListener('click', () => { clipBubble(c.answer, c.time); stepReport(); });
  };
  const stepReport = () => {
    max += c.report.length;
    stage.innerHTML = `<div class="fc__step"><span class="eyebrow">Step 4 · Your report</span>${replay(c.answer)}<p class="fc__ask"><strong>Type the facts the way you would put them in the report.</strong></p>
      <form class="cd-form" data-cd-form novalidate>${c.report.map((f, k) => `<label class="cd-field"><span>${esc(f.label)}</span><input class="input" id="cd-${c.id}-${k}" autocomplete="off"></label>`).join('')}
      <button type="submit" class="btn btn--primary btn--sm">Check my report</button></form><div aria-live="polite" data-cd-fb></div></div>`;
    $('[data-cd-form]', stage).addEventListener('submit', (e) => {
      e.preventDefault();
      let ok = 0;
      c.report.forEach((f, k) => { const inp = $(`#cd-${c.id}-${k}`, stage); const good = cdFieldOk(f, inp.value); if (good) ok++; inp.readOnly = true; inp.closest('.cd-field').classList.add(good ? 'is-ok' : 'is-bad'); inp.closest('.cd-field').insertAdjacentHTML('beforeend', `<span class="cd-field__ans">${good ? icon('check', 'icon--sm') : icon('x', 'icon--sm')} ${esc(f.show)}</span>`); });
      pts += ok; if (ok < c.report.length) missed.push('Hear and write the facts');
      reportLines = c.report.map((f) => `${f.label}: ${f.show}`);
      $('button[type=submit]', stage).remove();
      $('[data-cd-fb]', stage).innerHTML = `<ul class="sim-fbs">${simFb(ok === c.report.length, `${ok}/${c.report.length} facts right`, ok === c.report.length ? 'A report the next person can act on.' : 'The right answers are shown under each field. Use the transcript to see where each fact was said.')}</ul>
        <button type="button" class="btn btn--primary btn--sm mt-4" data-cd-next>Continue ${icon('arrow-r', 'icon--sm')}</button>`;
      $('[data-cd-next]', stage).addEventListener('click', stepDecide);
    });
  };
  const stepDecide = () => {
    bubble('', c.decide.context, 'note');
    choose('<span class="eyebrow">Step 5 · Decide</span>', c.decide, 'Make the call inside your authority', (fb) => { notes.push(c.decide.note); next(fb, () => stepUpdate(0)); });
  };
  const stepUpdate = (u) => {
    if (u >= c.updates.length) { finish(); return; }
    const up = c.updates[u]; const head = `<span class="eyebrow">Update ${u + 1} of ${c.updates.length} · ${esc(up.time)}</span>`;
    const ask = () => choose(`${head}${up.kind === 'call' ? replay(up.clip) : `<div class="cd-wo"><span class="cd-wo__who">${icon('clipboard', 'icon--sm')} ${esc(up.who)} · ${esc(up.time)}</span><p>${esc(up.text)}</p></div>`}`, up, u ? 'Act on a work-order update' : 'Act on a price or scope change', (fb) => { notes.push(up.note); next(fb, () => stepUpdate(u + 1)); });
    if (up.kind === 'call') {
      stage.innerHTML = `<div class="fc__step">${head}<p class="small muted">Your phone rings again.</p>
        <button type="button" class="btn btn--primary cd-answer" data-cd-answer>${icon('phone', 'icon--sm')} Answer: ${esc(up.clip.who)}</button></div>`;
      $('[data-cd-answer]', stage).addEventListener('click', () => {
        stage.innerHTML = `<div class="fc__step">${head}${cdPlayer(up.clip, true)}<button type="button" class="btn btn--primary btn--sm" data-cd-heard>Respond ${icon('arrow-r', 'icon--sm')}</button></div>`;
        playIn(stage);
        $('[data-cd-heard]', stage).addEventListener('click', () => { clipBubble(up.clip, up.time); ask(); });
      });
    } else {
      bubble(up.who, up.text, 'them'); ask();
    }
  };
  const finish = () => {
    stopAudio();
    const pct = Math.round((pts / max) * 100);
    const uniq = [...new Set(missed)];
    stage.innerHTML = `<div class="sim-result ${pct >= 80 ? 'is-ok' : ''}" role="status"><strong>${pts}/${max} points · ${pct}%</strong>
      <p class="small">${pct >= 90 ? 'A calm, complete case: facts first, blame left out, every decision made by the right person.' : pct >= 70 ? 'A solid case. Look again at the steps listed below: they are the habits that make real calls feel calm.' : 'The case ended well because you corrected course. Run it again with the transcript closed until it comes first time.'}</p>
      ${uniq.length ? `<p class="small"><strong>Practise:</strong> ${uniq.map(esc).join(' · ')}</p>` : ''}</div>
      <div class="msg msg--note msg--good fc__note"><div class="msg__head">${icon('file')}<strong>Your case note</strong></div><div class="msg__body">${esc([c.start, ...reportLines.map((r) => '- ' + r), ...notes.map((n) => '- ' + n), 'Next: confirm the truck is moving or parked safely, update dispatch, add to the morning handover.'].join('\n'))}</div></div>
      <div class="row mt-4" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn btn--outline btn--sm" data-cd-again>${icon('rotate', 'icon--sm')} Take this call again</button><a class="btn btn--outline btn--sm" href="#/calldesk">All calls</a></div>`;
    $('[data-cd-again]', stage).addEventListener('click', start);
    state.exercises[`calldesk:${c.id}`] = 1; save(); checkAchievements();
  };
  const start = () => { pts = 0; max = 0; missed = []; notes = []; reportLines = []; log.innerHTML = ''; stepRing(); };
  start();
  return stopAudio;
}

function viewCallDesk(id) {
  const c = id && CALLDESK.find((x) => x.id === id);
  const crumbs = c ? [['Practice Lab', '#/practice'], ['Call Desk', '#/calldesk'], [c.title]] : [['Practice Lab', '#/practice'], ['Call Desk']];
  if (c) {
    return { html: `<div class="page page--narrow"><div data-cd></div></div>`, title: `${c.title} · Call Desk`, nav: 'practice', bottom: 'practice', crumbs,
      after: (v) => { const stop = mountCallDesk($('[data-cd]', v), c); viewCleanup = stop; } };
  }
  const done = CALLDESK.filter((x) => state.exercises[`calldesk:${x.id}`]).length;
  const html = `<div class="page">${pageHead({ eyebrow: `${icon('phone', 'icon--sm')} Practice Lab`, title: 'Call Desk', text: 'Take real-sounding calls from stressed drivers, shops, dealers and techs, for the night desk, maintenance and safety. Calm the caller, spot what\'s missing, write the report, then handle the updates as they come in.' })}
    <p class="small muted cd-voice">${icon('info', 'icon--sm')} ${esc(CALLDESK_VOICE_NOTE)} Every call has a transcript.</p>
    <p class="small muted">${done}/${CALLDESK.length} calls taken</p>
    ${DEPARTMENTS.filter((d) => CALLDESK.some((x) => (x.dept || 'msah') === d.id)).map((d) => `<section class="cd-dept" style="--c:${d.color}" aria-labelledby="cd-${d.id}"><h2 id="cd-${d.id}" class="cd-dept__title"><span class="track-icon">${icon(d.icon)}</span>${esc(d.short || d.title)} <span class="small muted">${CALLDESK.filter((x) => (x.dept || 'msah') === d.id).length} calls</span></h2>
    <div class="grid grid--3 stagger">${CALLDESK.filter((x) => (x.dept || 'msah') === d.id).map((x) => `<a class="card card--hover cd-card" href="#/calldesk/${x.id}">
      <div class="cd-card__top"><span class="badge badge--outline">${esc(x.cat)}</span><span class="badge badge--info">${esc(x.level)}</span>${state.exercises[`calldesk:${x.id}`] ? `<span class="badge badge--success">${icon('check', 'icon--sm')} Done</span>` : ''}</div>
      <h3>${esc(x.title)}</h3><p class="small">“${esc(((t) => (t.length > 150 ? t.slice(0, t.lastIndexOf(' ', 147)) + '…' : t))(x.call.lines.slice(0, 2).map(cdLine).join(' ')))}”</p>
      <span class="cd-card__go">${icon('phone', 'icon--sm')} Take the call · ${x.updates.filter((u) => u.kind === 'call').length + 2} clips</span></a>`).join('')}</div></section>`).join('')}</div>`;
  return { html, title: 'Call Desk', nav: 'practice', bottom: 'practice', crumbs };
}
