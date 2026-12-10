/* ===========================================================================
   SCENARIO PACK — tires, check-engine lights, deer strikes and winter, for
   Maintenance & Safety After-Hours. Every case runs report → decide → update.
   Rules cited, checked against eCFR on 2026-12-10: 49 CFR 396.7 (unsafe
   operation forbidden), 392.22 (flashers, warning devices within 10 minutes),
   392.14 (hazardous conditions: slow down; stop when too dangerous), 393.9
   (required lamps must work), 390.5 (accident), 395.1(b)(1) and 395.2 (adverse
   driving conditions: up to 2 more hours, only for conditions not known
   before the driver set out or was dispatched).
   Units, people, vendors and numbers are fictional. One option per scenario
   is 'best'; the order is shuffled on screen.
   =========================================================================== */
SCENARIOS.push(
  /* ---------- Tires ---------- */
  { id: 'msah-tire-blowout', dept: 'msah', title: 'Trailer blowout on the interstate', cat: 'Tires', level: 'Beginner', from: 'Driver · T-2104', message: 'Big bang, trailer tire blew. I\'m on the shoulder. Truck seems fine otherwise.', ctx: ['23:15', 'I-40 westbound', 'Loaded'],
    options: [
      { text: 'Are you OK? Flashers on and triangles out, then tell me the mile marker, which tire, and whether you see smoke or damage to the wheel or lines.', grade: 'best', fb: 'Person, protection, place, then the tire. Flashers at once and triangles within 10 minutes are required for a truck stopped on a shoulder (49 CFR 392.22), and the wheel and air-line check tells road service what to bring.' },
      { text: 'Can you get to the next exit? It\'s safer than the shoulder.', grade: 'poor', fb: 'Running on a blown tire can wreck the wheel and brake parts and start a fire. A truck likely to break down must not be driven (396.7).' },
      { text: 'Send me the tire size and I\'ll find a shop for the morning.', grade: 'ok', fb: 'The tire size helps, but you skipped the driver\'s safety and warning devices, and the truck shouldn\'t sit on a shoulder until morning.' },
      { text: 'Change it yourself if you have a spare, and keep going.', grade: 'poor', fb: 'A tire change on a live shoulder at night is dangerous work. Whether drivers may do it is set by your procedure, not offered as a shortcut.' }
    ] },
  { id: 'msah-tire-shipper', dept: 'msah', title: 'Flat at the shipper', cat: 'Tires', level: 'Beginner', from: 'Driver · T-2117', message: 'Loaded and ready to leave the shipper, but I see a trailer tire is flat. Inside dual, left side. The shipper wants me off the dock.', ctx: ['04:30', 'Customer site', 'Appointment 11:00'],
    options: [
      { text: 'Don\'t pull out on it. Ask the shipper where you can park off the dock, send me a photo of the tire, and I\'ll get road service to you there.', grade: 'best', fb: 'A flat dual overloads its partner tire, which can then fail too. Moving off the dock to a safe spot on site is fine; driving out on the road isn\'t. The photo tells the vendor what to bring.' },
      { text: 'It\'s an inside dual, the outside one will carry it. Go.', grade: 'poor', fb: 'Running on one tire of a dual pair overloads it. That is how a flat becomes a blowout on the highway.' },
      { text: 'Drive to the truck stop 5 miles away and get it fixed there.', grade: 'ok', fb: 'Shorter than the whole trip, but still driving on a flat. Road service on site is safer, unless the shipper truly can\'t give you a spot, and then the decision goes up.' },
      { text: 'Tell the shipper it\'s their problem; you\'re staying on the dock.', grade: 'poor', fb: 'Being difficult with a customer solves nothing. Ask for a safe spot and get the repair moving.' }
    ] },
  { id: 'msah-tire-tread', dept: 'msah', title: 'Tread coming off', cat: 'Tires', level: 'Advanced', from: 'Driver · T-2125', message: 'Pre-trip at the truck stop. Steer tire has a bulge on the sidewall and some tread is lifting. It still holds air.', ctx: ['05:10', 'Load due 09:00', 'Nearest shop opens 07:00'],
    options: [
      { text: 'The truck stays parked. A bulge on a steer tire can fail without warning. I\'m calling road service now and telling dispatch about the 09:00 delivery.', grade: 'best', fb: 'A steer tire failure can take away steering control. Holding air doesn\'t make it safe (396.7). Road service now, dispatch told early, and the delivery problem goes to the people who can solve it.' },
      { text: 'If it holds air, drive slowly to the shop at 07:00.', grade: 'poor', fb: 'A bulging sidewall is a tire about to fail. "Slowly" on a steer tire doesn\'t make it safe.' },
      { text: 'Wait for the shop at 07:00; it\'s cheaper than road service.', grade: 'ok', fb: 'Waiting parked is safe, so this isn\'t wrong, but road service may save the delivery. Check the cost against your limit and let the approver decide.' },
      { text: 'Rotate it to the trailer and put the trailer tire on the steer.', grade: 'poor', fb: 'A damaged tire is unsafe on any axle, and tire work is for a trained tech with the right tools.' }
    ] },
  { id: 'msah-tire-update', dept: 'msah', title: 'The road-service update', cat: 'Tires', level: 'Advanced', from: 'Vendor · work-order comment', message: 'On site. The blown tire took out the mud flap bracket and an air line. Can repair both now: $460 more, total $1,100. Tech is waiting.', ctx: ['00:40', 'Your limit: $500', 'Approved so far: $640'],
    options: [
      { text: 'Hold the extra work for a few minutes. I\'m calling the on-call manager now, then I\'ll comment the approval and the new total.', grade: 'best', fb: 'The new total is over both your limit and what was approved. One call while the tech waits, then a comment with the time, who approved and the total.' },
      { text: 'Go ahead, it all has to be fixed anyway.', grade: 'poor', fb: 'Probably true, but it isn\'t your money to approve. Spending above your limit without the approver is how coordinators lose trust.' },
      { text: 'Fix the tire only. The rest can wait for the shop.', grade: 'poor', fb: 'A damaged air line can affect the brakes. Leaving it means a truck that may not be safe to move (396.7).' },
      { text: 'Ask the vendor for a lower price first.', grade: 'ok', fb: 'Fair to ask, but it doesn\'t change who has to approve it, and the tech and driver are waiting.' }
    ] },

  /* ---------- Check-engine light ---------- */
  { id: 'msah-cel-amber', dept: 'msah', title: 'Amber light, running fine', cat: 'Warning lights', level: 'Beginner', from: 'Driver · T-2201', message: 'Check engine light just came on. It\'s amber. Truck drives the same, no smoke, temps normal.', ctx: ['21:30', 'Empty', '3 hours from the yard'],
    options: [
      { text: 'Thanks. Is there a message or code on the dash? Send a photo if you can. Keep an eye on power and temperature, and call me at once if anything changes. I\'ll open an issue for the shop.', grade: 'best', fb: 'Amber usually means "get it checked soon", not "stop now". Record the light, the code and the driver\'s words, open the issue so the shop sees it in the morning, and tell the driver exactly what would change the plan.' },
      { text: 'Pull over and wait for road service.', grade: 'ok', fb: 'Safe, but likely more than this needs. Your procedure decides; an amber light with no symptoms usually means record it and keep watching.' },
      { text: 'Ignore it, it\'s only amber.', grade: 'poor', fb: 'Not recording it means the shop never hears about it, and the first sign of a bigger fault is lost.' },
      { text: 'Turn the engine off and on again to clear it.', grade: 'poor', fb: 'Resetting can hide the fault from the shop and doesn\'t fix anything. Never coach drivers to clear codes.' }
    ] },
  { id: 'msah-cel-derate', dept: 'msah', title: 'Light and losing power', cat: 'Warning lights', level: 'Beginner', from: 'Driver · T-2210', message: 'Check engine is on and it says reduced power. I can only do about 5 miles an hour on the hills. Traffic is coming up fast behind me.', ctx: ['01:05', 'Interstate, two lanes', 'Reefer: frozen'],
    options: [
      { text: 'Get off the road at the next safe spot, the shoulder if you must, flashers on. Then read me the message and any code. I\'ll get a tech to you.', grade: 'best', fb: 'A truck crawling in traffic is a crash risk. Get it safe first, then the facts. A power reduction like this is the engine protecting itself, and it needs a tech.' },
      { text: 'Keep going to the next town, it\'ll get you there slowly.', grade: 'poor', fb: 'Five miles an hour on an interstate with fast traffic behind is exactly the danger. Safety first, distance second.' },
      { text: 'Pull over and turn it off and on; it often clears.', grade: 'ok', fb: 'Stopping is right, but resetting can lose the fault information and the problem comes back. Get the code first.' },
      { text: 'Call me back when you reach a truck stop.', grade: 'poor', fb: 'That leaves a crawling truck in traffic with no plan. Decide with the driver now.' }
    ] },
  { id: 'msah-cel-red', dept: 'msah', title: 'Red STOP ENGINE', cat: 'Warning lights', level: 'Beginner', from: 'Driver · T-2216', message: 'Red light, says STOP ENGINE, and it\'s beeping. The next exit is 12 miles.', ctx: ['02:20', 'Highway', 'Loaded'],
    options: [
      { text: 'Stop safely as soon as you can, on the shoulder if needed, and shut down as you were trained. Flashers and triangles, then read me the message.', grade: 'best', fb: 'Red with STOP ENGINE means a serious condition such as oil pressure or engine temperature. Twelve more miles can destroy an engine or leave the truck stopped somewhere worse.' },
      { text: 'Make the exit, 12 miles isn\'t far.', grade: 'poor', fb: 'Driving on with a red STOP ENGINE lamp risks a destroyed engine or a breakdown in a dangerous spot (396.7).' },
      { text: 'Slow down to 40 and keep an eye on the gauges.', grade: 'poor', fb: 'Speed doesn\'t make a red lamp safe. The instruction is to stop.' },
      { text: 'Pull into the next rest area if it\'s close, otherwise stop.', grade: 'ok', fb: 'Close, but "if it\'s close" invites the driver to push on. Stop at the first safe place.' }
    ] },
  { id: 'msah-cel-repeat', dept: 'msah', title: 'Same light, after the repair', cat: 'Warning lights', level: 'Advanced', from: 'Driver · T-2230', message: 'Check engine is back on. Same thing they fixed yesterday at the shop. Amber, losing a bit of power.', ctx: ['23:50', 'Work order closed yesterday 16:00'],
    options: [
      { text: 'Get the code and symptoms, then open a new issue linked to yesterday\'s work order and flag it for the day team as a possible comeback.', grade: 'best', fb: 'A repeat fault soon after a repair is a "comeback": the shop may owe the repair under its warranty. Linking it to the earlier work order is what lets the day team claim that.' },
      { text: 'Send it back to the same shop tonight, they have to fix it free.', grade: 'ok', fb: 'Maybe, but you don\'t know yet if it\'s the same fault, or if that shop is open. Record it properly first; the day team handles warranty.' },
      { text: 'Just add a note that the light is on.', grade: 'poor', fb: 'Without the link to yesterday\'s work order, the comeback is lost and the company pays twice.' },
      { text: 'Tell the driver to ignore it; they just fixed it.', grade: 'poor', fb: 'A returning light is new information. Ignoring it is how a small fault becomes a breakdown.' }
    ] },

  /* ---------- Deer ---------- */
  { id: 'msah-deer-minor', dept: 'msah', title: 'Hit a deer, truck seems fine', cat: 'Animal strike', level: 'Beginner', from: 'Driver · T-2301', message: 'Just hit a deer. I\'m stopped on the shoulder. Bumper is cracked but the truck seems OK. I\'m fine.', ctx: ['22:40', 'Rural highway', 'Dark'],
    options: [
      { text: 'Glad you\'re OK. Flashers and triangles first. Then with a flashlight, from the safe side: are both headlights working, any coolant or oil leaking, anything hanging or touching the tires? Send photos.', grade: 'best', fb: 'Deer strikes often damage what you can\'t see from the cab: lights, the radiator, hoses and air lines. Lamps must work at night (393.9), and a leak can mean the truck shouldn\'t move (396.7). Photos also support the damage report.' },
      { text: 'If it drives, keep going and report it at the yard.', grade: 'poor', fb: 'A leaking radiator or a dead headlight may only show up miles later, at night, on a dark road.' },
      { text: 'Move the deer off the road first.', grade: 'poor', fb: 'Walking into the road at night to handle an injured animal puts the driver in danger. If the animal blocks the road, that\'s a call for the police.' },
      { text: 'Call the police and wait for them.', grade: 'ok', fb: 'Needed if the animal blocks traffic or your procedure requires a report, but first check the driver is protected and whether the truck is safe to move.' }
    ] },
  { id: 'msah-deer-leak', dept: 'msah', title: 'Deer strike with a leak', cat: 'Animal strike', level: 'Beginner', from: 'Driver · T-2312', message: 'Hit a deer. There\'s green stuff dripping under the front and the passenger headlight is out. Temp gauge is normal for now.', ctx: ['01:30', 'Two-lane road', '40 miles to the nearest shop'],
    options: [
      { text: 'Don\'t drive it. A coolant leak can overheat the engine and the headlight is required at night. I\'m sending a tow or mobile tech, and I\'ll report it per procedure.', grade: 'best', fb: 'Green fluid is usually coolant; the gauge can look normal until the engine overheats. Required lamps must work (393.9) and a truck likely to break down must not be driven (396.7).' },
      { text: 'Drive slowly with the high beams on and watch the gauge.', grade: 'poor', fb: 'High beams don\'t replace a required lamp, and watching a gauge until it climbs means stopping somewhere worse.' },
      { text: 'Top up with water and keep going.', grade: 'ok', fb: 'A known short-term fix in some fleets, but the leak and the light remain, at night, on a dark road. Your procedure decides; most will keep it parked.' },
      { text: 'Wait until daylight, then drive it to the shop.', grade: 'poor', fb: 'Daylight fixes the headlight problem, not the leak.' }
    ] },
  { id: 'msah-deer-tow', dept: 'msah', title: 'Deer strike, truck towed', cat: 'Animal strike', level: 'Advanced', from: 'Driver · T-2320', message: 'Hit a deer and went into the ditch avoiding a car. Truck won\'t move. I\'m OK, nobody else hurt. Tow is coming, police are here.', ctx: ['03:10', 'Police on scene', 'Tow arranged by police'],
    options: [
      { text: 'Glad you\'re safe. Because the truck is being towed away, this may count as an accident: I\'m calling the safety team now, whatever the hour. Please get the police report number and photos.', grade: 'best', fb: 'A crash where a vehicle is towed away with disabling damage is an "accident" under 49 CFR 390.5, even when the cause was a deer. Safety may need to act within hours, so they hear now, not at 08:00.' },
      { text: 'A deer isn\'t a real accident. Note it for the morning.', grade: 'poor', fb: 'The rule looks at the result (here, a tow-away with disabling damage), not at what caused it.' },
      { text: 'Ask the police to let the driver drive it out of the ditch.', grade: 'poor', fb: 'A truck that won\'t move after going into a ditch needs a tow and an inspection, not a driver trying it.' },
      { text: 'Arrange your own tow company instead.', grade: 'ok', fb: 'Some procedures prefer company vendors, but the police have arranged one at the scene. Note it and let the day team handle any change.' }
    ] },

  /* ---------- Winter ---------- */
  { id: 'msah-win-brakes', dept: 'msah', title: 'Brakes frozen in the morning', cat: 'Winter', level: 'Beginner', from: 'Driver · T-2405', message: 'It was -5 overnight. Trailer brakes won\'t release, I think they\'re frozen. Should I just rock it free?', ctx: ['05:30', 'Truck stop', 'Load due 10:00'],
    options: [
      { text: 'Don\'t force it. No flame near the brakes or lines. I\'ll get a road-service tech to thaw and check them, and tell dispatch the delivery may be late.', grade: 'best', fb: 'Frozen brakes or moisture frozen in the air lines can leave brakes dragging or not working once moving. Forcing it can damage parts, and an open flame near air lines and tires is a fire risk. A tech checks they work before it moves.' },
      { text: 'Rock it back and forth until they break free.', grade: 'poor', fb: 'Brakes that break free may not work properly afterwards, and the force can damage the trailer.' },
      { text: 'Wait for the sun to warm it up.', grade: 'ok', fb: 'Safe, but slow, and it doesn\'t confirm the brakes work. A tech check protects the driver and the load.' },
      { text: 'Pour hot water on the brakes.', grade: 'poor', fb: 'The water refreezes quickly, often worse than before.' }
    ] },
  { id: 'msah-win-gel', dept: 'msah', title: 'Fuel gelled overnight', cat: 'Winter', level: 'Advanced', from: 'Driver · T-2412', message: 'Truck won\'t stay running. It starts, then dies. It was really cold last night. I think the fuel gelled.', ctx: ['06:00', '-10°F', 'Driver in the cab'],
    options: [
      { text: 'Are you warm and safe? Keep yourself warm, don\'t keep cranking it. I\'m sending a road-service tech who handles fuel gelling, and I\'ll check on you every 30 minutes.', grade: 'best', fb: 'In hard cold, diesel can thicken and block the fuel filter. Repeated cranking drains the batteries. The tech brings heat, the right additive and a filter. And at -10°F the driver\'s safety and warmth come first.' },
      { text: 'Pour in some gasoline to thin the diesel.', grade: 'poor', fb: 'Dangerous advice: it can damage the engine and creates a fire risk. Never suggest mixing fuels.' },
      { text: 'Keep cranking until it catches.', grade: 'poor', fb: 'It won\'t catch while the filter is blocked, and the driver ends up with dead batteries and no heat.' },
      { text: 'Wait until it warms up this afternoon.', grade: 'ok', fb: 'It may restart, but the driver has no engine heat at -10°F until then. Welfare comes first: get help moving now.' }
    ] },
  { id: 'msah-win-chains', dept: 'msah', title: 'Chain law on the pass', cat: 'Winter', level: 'Advanced', from: 'Driver · T-2420', message: 'Signs say chains required for trucks over the pass. I\'ve never chained up. Dispatch says the load is hot.', ctx: ['19:45', 'Mountain pass ahead', 'Snowing'],
    options: [
      { text: 'Don\'t start the pass unchained. Park somewhere safe before it. I\'ll check the state road-condition line and tell dispatch. Whether to chain, wait or reroute goes to the on-call manager.', grade: 'best', fb: 'Chain requirements are state law and are enforced. A driver who has never chained shouldn\'t learn on a snowy shoulder. Extreme caution in snow and ice is required, and driving stops when it gets too dangerous (49 CFR 392.14). A hot load is dispatch\'s problem to re-plan.' },
      { text: 'Go slowly over without chains; it\'s only a few miles.', grade: 'poor', fb: 'That breaks the posted chain requirement and risks a slide or a jackknife on the pass.' },
      { text: 'Look up a video and chain up on the shoulder.', grade: 'ok', fb: 'Some drivers do learn this way, but chaining for the first time, in snow, by traffic, is risky. Let the decision go up.' },
      { text: 'Tell dispatch you\'re going and hope it clears.', grade: 'poor', fb: 'Hope isn\'t a plan. Get the facts on the road conditions and let the right person decide.' }
    ] },
  { id: 'msah-win-ditch', dept: 'msah', title: 'Slid into the ditch', cat: 'Winter', level: 'Beginner', from: 'Driver · T-2433', message: 'Black ice, slid off into the ditch. I\'m OK. Truck is upright but stuck. Nobody else involved.', ctx: ['04:15', 'Rural road', '12°F'],
    options: [
      { text: 'Glad you\'re OK. Stay in the cab if it\'s safe and warm, flashers on, put triangles out only if you can do it safely. Where are you exactly? I\'m arranging a recovery tow and calling safety.', grade: 'best', fb: 'Driver warmth and safety first. A truck towed out because it can\'t be driven may make this an "accident" under 49 CFR 390.5, so safety hears now. Exact location for the recovery company.' },
      { text: 'Try to drive it out slowly.', grade: 'poor', fb: 'Spinning on ice can slide the truck further or tip it. Recovery is a job for a trained tow operator.' },
      { text: 'Walk to the road and flag someone down.', grade: 'poor', fb: 'Walking on an icy road at night is the most dangerous thing the driver could do.' },
      { text: 'Wait for daylight and then call a tow.', grade: 'ok', fb: 'Waiting until daylight can be part of the plan, but the call, the location and safety\'s notification happen now, and the driver needs heat and check-ins.' }
    ] },
  { id: 'msah-win-whiteout', dept: 'msah', title: '"I can push through it"', cat: 'Winter', level: 'Advanced', from: 'Driver · T-2441', message: 'It\'s a whiteout, can\'t see the lines. But I\'ve got 40 minutes of hours left and the delivery is 30 minutes away. I can push through it.', ctx: ['17:30', 'Blowing snow', 'Driver started at 06:30'],
    options: [
      { text: 'Please don\'t. Get off the road at the first safe place and stop until it\'s safe. I\'ll tell dispatch and safety now; the delivery can move, you can\'t be replaced.', grade: 'best', fb: 'When conditions get dangerous enough, driving must stop until it is safe (49 CFR 392.14). Snow can also count as adverse driving conditions, which may allow up to 2 more hours to reach safety (395.1), but only for conditions not known in advance, and safety decides how that applies.' },
      { text: 'OK, take it slow, you know the road.', grade: 'poor', fb: 'Agreeing to drive in a whiteout puts the driver and everyone around at risk.' },
      { text: 'You get 2 extra hours in snow, so you\'re fine on hours.', grade: 'poor', fb: 'The adverse-conditions extension only covers conditions that couldn\'t be known in advance, and it is never a reason to drive in a whiteout. That decision belongs to safety.' },
      { text: 'Stop on the shoulder right where you are.', grade: 'ok', fb: 'Stopping is right, but a shoulder in a whiteout is easy for others to hit. The first safe exit or parking spot is better, with flashers on.' }
    ] },
  { id: 'msah-win-cold-driver', dept: 'msah', title: 'Stranded in the cold', cat: 'Winter', level: 'Beginner', from: 'Driver · T-2450', message: 'Road service says 4 hours because of the storm. The truck won\'t start, so there\'s no heat. It\'s 8°F.', ctx: ['02:10', 'Truck stop, building open 24 hours', 'Driver has a coat'],
    options: [
      { text: 'Go inside the truck stop and stay warm there. Lock the truck, keep your phone charged, and I\'ll call you every 30 minutes and tell you when the tech is close.', grade: 'best', fb: 'The driver\'s welfare comes before the truck. A heated 24-hour building nearby solves the immediate danger. Regular check-ins and a charged phone keep the driver reachable.' },
      { text: 'Stay in the cab with blankets until road service comes.', grade: 'poor', fb: 'Four hours in an unheated cab at 8°F is a real danger when a heated building is right there.' },
      { text: 'Find a hotel on your own and send me the receipt.', grade: 'ok', fb: 'Kind, but hotels usually need approval under your procedure, and the open truck stop is warm right now. Raise the hotel with the approver if the wait grows.' },
      { text: 'Try another vendor; four hours is too long.', grade: 'ok', fb: 'Worth a try in parallel, but it doesn\'t help the driver who is cold now.' }
    ] }
);
