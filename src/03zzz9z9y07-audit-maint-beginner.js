/* ===========================================================================
   AUDIT — MAINTENANCE BEGINNER (December 2026 accuracy and clarity pass)
   The Maintenance Coordinator Fundamentals track is written for people with
   no trucking background. This module, run after the lesson depth module,
   1. corrects facts that changed or were wrong (49 CFR 396.9 roadside
      reports after the June 2026 final rule, 396.11 DVIR certification,
      the federal single-axle limit, workflow step order);
   2. adds short plain-word explanations where a newcomer would be lost
      (NOx, U-joint, aftertreatment);
   3. repairs practice exercises: every one-to-three-word explanation is
      rewritten to say why, multi-selects get at least two wrong options,
      and two-way sorts get a third category that a coordinator really uses.
   Knowledge checks keep their position (ids and progress are positional);
   exercise prompts are unchanged. Companies, people and units are invented.
   =========================================================================== */

/* ---- 1. Facts ---- */

// 49 CFR 396.9(d)(3) as amended by the final rule of 22 June 2026 (effective
// 22 July 2026): certify within 15 days, return to the State only if it asks.
fixCheck('beginner.m9.l2', 4, 'A roadside report lists two vehicle violations, neither', {
  o: ['Fix, certify within 15 days, keep a copy', 'File the report, since nothing was OOS', 'Fix them at the next annual inspection', 'Wait for FMCSA to ask about the report'],
  a: 0,
  e: 'Every violation on a roadside report must be repaired and the report certified within 15 days (49 CFR 396.9(d)), and you keep a copy for 12 months. Since July 2026 the signed report goes back to the State only if the State asks for it. Violations need certifying even when nothing was out of service; the annual inspection is too late; and nobody will ask you first.'
});
// The lesson's own compare list and practice say a move the inspector allows is
// possible, so that cannot be a wrong option here.
fixCheck('beginner.m9.l2', 3, 'A trailer brake is marked out of service at the scale', {
  o: ['No: send a brake-qualified mobile tech, or tow it', 'Yes, with flashers on and under 25 mph all the way', 'Yes, once our safety manager signs off on the move', 'Yes, once the driver adjusts the brake on site'],
  a: 0,
  e: 'An out-of-service vehicle may not be driven until the repairs are done (49 CFR 396.9(c)), not even to the next exit. Bring the repair to it, or tow it; any move before the repair is the inspector\'s call alone. Low speed and flashers don\'t make the brake work, your own safety manager can\'t lift a roadside order, and only a qualified repair, not a quick adjustment by the driver, clears it.'
});
// 396.11(a)(3): the motor carrier or its agent repairs and certifies; in practice
// the mechanic who did the work signs, as company procedure sets.
fixCheck('beginner.m9.l1', 2, 'A post-trip DVIR lists a cracked air line', {
  e: 'The coordinator turns the defect into a case and gets it repaired before dispatch. The repair is certified on the DVIR for the carrier, usually by the mechanic who did the work, as company procedure sets (49 CFR 396.11(a)(3)). Signing it yourself on the shop\'s word certifies work you didn\'t see; the next driver shouldn\'t be the first to catch a known defect; and safety doesn\'t own the repair case.'
});
// The stalled-approval case (T-108) is in the next lesson, not this one.
fixCheck('beginner.m2.l1', 0, 'You opened a case for T-108 on Monday morning', {
  e: 'Owning a case means a scheduled next step until it closes. In the T-108 case in the next lesson, the shop had waited since Monday afternoon for an approval nobody chased: two days of downtime from one missing call. The shop, dispatch and the fleet manager each own part of the job, but chasing a stalled case is the owner\'s task, not theirs.'
});
// The practice and the checks use the 20,000 lb single-axle limit; teach it.
fixText('beginner.m1.l3', '34,000 lb per tandem axle group and 80,000 lb gross', '20,000 lb on a single axle, 34,000 lb per tandem axle group and 80,000 lb gross');
// The extract now accepts mileage, so the check that says mileage is the missing fact agrees with it.
fixCheck('beginner.m4.l2', 2, 'Call log: "T-127, Plains Fuel Center', {
  e: 'Every call captures unit, location, mileage, symptom and time. The odometer is missing; it\'s needed for warranty and PM records. Location, symptom and unit are all in the log: Plains Fuel Center exit 76, hissing near the drive axles, T-127. (Warning lamps and whether it\'s safe are missing too, but they aren\'t among these options.)'
});

/* ---- 2. Plain words for a newcomer ---- */

fixText('beginner.m3.l1', 'to convert NOx into nitrogen and water', 'to convert NOx (nitrogen oxides, a pollutant in diesel exhaust) into nitrogen and water');
fixText('beginner.m3.l1', 'Driveshaft / U-joint', 'Driveshaft / U-joint (universal joint: the flexing link at each end of the driveshaft)');
fixText('beginner.m1.l1', 'Engine, aftertreatment, electrical, tires, brakes', 'Engine, [[Aftertreatment|aftertreatment]] (exhaust cleaning), electrical, tires, brakes');

/* ---- 3. Exercise repairs ---- */

// m1.l1
repairExercise('beginner.m1.l1', 'Is each part of the tractor or the trailer?', {
  why: {
    'Engine': 'The tractor is the power unit; the engine that pulls the whole rig lives under its hood.',
    'Reefer unit': 'The refrigeration unit is bolted to the trailer\'s front wall and cools only that trailer\'s cargo.',
    'Sleeper bunk': 'The sleeper is part of the tractor\'s cab, where the driver rests on multi-day runs.',
    'Landing gear': 'Landing gear are the trailer\'s front legs that hold it up when no tractor is hooked to it.',
    'Drive axles': 'The drive axles are under the tractor\'s rear and receive the engine\'s power to move the rig.'
  },
  categories: ['Tractor', 'Trailer', 'Both'],
  addItems: [
    { text: 'Brake chambers on each axle', answer: 'Both', why: 'Every axle on the tractor and on the trailer has its own air brakes, so a brake case can be on either unit.' },
    { text: 'Tires and lamps', answer: 'Both', why: 'Both units roll on their own tires and carry their own lamps; always note which unit the defect is on.' }
  ]
});
repairExercise('beginner.m1.l1', 'Which trailer type fits each load?', {
  why: {
    'Frozen chicken': 'Frozen food must stay cold the whole trip, so it needs a reefer with a refrigeration unit.',
    'Boxed paper towels': 'Boxed freight that only needs protection from weather rides in an enclosed dry van, no cooling needed.',
    'Steel beams': 'Long, heavy steel is loaded by crane or forklift from the side or top, which an open flatbed allows.',
    'Liquid fuel': 'Liquids are hauled in bulk in a tank trailer, not in boxes or drums on a van.'
  }
});
repairExercise('beginner.m1.l1', 'A dealer needs to confirm the exact vehicle', {
  why: {
    'The 17-character VIN': 'The VIN is unique to one vehicle worldwide and is what dealers use to look up warranty and build data.',
    'The unit number only': 'The unit number is your company\'s own label; the dealer has no way to look it up.',
    'The driver\'s name': 'Drivers move between trucks, so a name does not identify which vehicle the claim is for.',
    'The license plate only': 'Plates can be moved or renewed, and dealers file warranty claims by VIN, not by plate.'
  }
});

// m1.l2
repairExercise('beginner.m1.l2', 'Who does each?', {
  why: {
    'Reports a defect': 'The driver inspects the truck before and after each trip and is first to see and report a defect.',
    'Reassigns a load': 'The dispatcher plans which truck carries which load, so moving a load to another truck is their call.',
    'Decides what is mechanically wrong': 'Only a qualified technician diagnoses; the coordinator passes on symptoms, not a diagnosis.',
    'Approves a large repair': 'Repairs above the coordinator\'s limit go to the fleet manager, who owns the maintenance budget.'
  }
});
repairExercise('beginner.m1.l2', 'What does each person most need from you?', {
  why: {
    'When the truck can move again': 'Dispatch plans loads around each truck, so the time it can roll again matters most to them.',
    'The driver\'s complaint in detail': 'The shop diagnoses from the symptoms, so it needs the driver\'s exact words and what they noticed.',
    'Unit, VIN and part needed': 'Parts are looked up by VIN, so unit, VIN and part name get the right part the first time.',
    'Updates when the ETA changes': 'A slipped ETA changes dispatch\'s plan for the load, so they need to hear it right away.'
  }
});
repairExercise('beginner.m1.l2', 'Which parts request gets the right part', {
  why: {
    '"Water pump for T-114': 'It names the unit, the VIN for the exact part, where to deliver and by when: nothing left to guess.',
    '"Need a water pump ASAP"': 'It names no truck and no VIN, so the parts counter cannot tell which pump fits.',
    '"Water pump for a Kenworth"': 'One make has many engines and model years, so a brand alone does not identify the right pump.',
    '"Same pump as last time"': 'The counter does not know which truck or which order you mean; give the VIN every time.'
  }
});

// m1.l3
repairExercise('beginner.m1.l3', 'Which load type is each?', {
  why: {
    'One shipper fills the trailer': 'One shipper using the whole trailer, going straight to one receiver, is a full truckload (FTL).',
    'Freight from 30 shippers': 'Many small shipments sharing trailers and moving through terminals is less-than-truckload (LTL).',
    'Two large shipments': 'A partial is a few larger shipments sharing one trailer, with few stops and no terminal rehandling.'
  }
});
repairExercise('beginner.m1.l3', 'On the Interstate, is each axle group within the federal limit?', {
  why: {
    'Tandem at 33,600': 'A tandem axle group may carry up to 34,000 lb on the Interstate, so 33,600 lb is within the limit.',
    'Tandem at 34,800': 'At 34,800 lb the tandem is 800 lb over the 34,000 lb federal tandem limit, even if the gross is fine.',
    'Gross at 80,400': 'The federal gross limit is 80,000 lb, so 80,400 lb is over no matter how the weight is spread.',
    'Single axle at 19,500': 'A single axle may carry up to 20,000 lb on the Interstate, so 19,500 lb is within the limit.'
  },
  categories: ['Within limit', 'Over', 'Can\'t tell yet'],
  addItems: [
    { text: 'Gross at 78,900 lb, axle weights not known yet', answer: 'Can\'t tell yet', why: 'A legal gross can still hide an overweight tandem; you need each axle group\'s scale weight to know.' }
  ]
});
repairExercise('beginner.m1.l3', 'A customer switches from live loading to drop and hook', {
  why: {
    'More trailers in the pool': 'Trailers now wait at customers to be loaded, so the fleet needs more of them, each needing PMs and checks.',
    'Fewer trailers overall': 'Drop and hook usually needs more trailers, because some always sit at customer docks.',
    'Longer driver waits at docks': 'The driver swaps trailers instead of waiting for loading, so dock waits get shorter, not longer.',
    'Nothing changes': 'The trailer pool grows and spreads out to customers, which changes where and when PMs happen.'
  }
});

// m2.l1
repairExercise('beginner.m2.l1', 'Where can today\'s first case come from', {
  why: {
    'Overnight telematics fault alerts': 'Trucks report faults by telematics at any hour, so overnight alerts can start a case before anyone calls.',
    'DVIRs from yesterday\'s post-trips': 'Defects drivers wrote up on yesterday\'s post-trip reports must be repaired before those units go out.',
    'Open cases with no update': 'A case with no next step is stalled; reviewing open cases each morning catches it.',
    'The weather forecast for next month': 'A long-range forecast may shape planning, but it is not a defect or repair that opens a case.'
  },
  addOptions: [
    { text: 'Last month\'s paid invoices', correct: false, why: 'Paid invoices belong to closed cases; they are records, not a new repair to start today.' },
    { text: 'The freight rate board', correct: false, why: 'Freight rates are a sales and dispatch matter and say nothing about a truck needing repair.' }
  ]
});
repairExercise('beginner.m2.l1', 'You opened a case Monday.', {
  why: {
    'Yours: you own the case': 'The person who owns a case follows up unasked until it closes; a stalled case is theirs to catch.',
    'The shop\'s': 'The shop should call when blocked, but chasing the case to closure is still the case owner\'s job.',
    'The driver\'s': 'The driver reports the defect and waits for news; they do not manage the repair case.',
    'Dispatch\'s': 'Dispatch needs the truck back, but the maintenance coordinator owns the repair case and its follow-up.'
  }
});

// m2.l2
repairExercise('beginner.m2.l2', 'Does a coordinator do each?', {
  why: {
    'Route an estimate for approval': 'Sending an estimate to the right approver per company procedure is a core coordinator task.',
    'Tell a technician how to repair': 'How to repair a truck is the qualified technician\'s decision; the coordinator manages the case.',
    'Track downtime': 'Recording when the unit went down and came back is part of every case the coordinator owns.',
    'Approve spend over their limit': 'Spend above the coordinator\'s limit is passed up to the manager who holds that authority.',
    'Tell a driver to keep driving': 'Nobody should send a driver on with a known safety defect; it puts lives and the company at risk.'
  },
  categories: ['Does it', 'Leaves it to someone else', 'Nobody should do it'],
  answers: {
    'Route an estimate for approval': 'Does it',
    'Tell a technician how to repair': 'Leaves it to someone else',
    'Track downtime': 'Does it',
    'Approve spend over their limit': 'Leaves it to someone else',
    'Tell a driver to keep driving': 'Nobody should do it'
  }
});
repairExercise('beginner.m2.l2', 'Before closing a case, confirm:', {
  why: {
    'The repair is complete': 'The shop or mobile tech must have finished every approved repair before the case can close.',
    'The driver has the unit': 'The truck is back with its driver and in service, so downtime has really ended.',
    'The complaint is resolved': 'The original problem the driver reported is gone, which proves the right thing was fixed.',
    'The invoice is paid': 'Payment usually follows on its own schedule; the case closes on the repair, not on billing.'
  },
  addOptions: [
    { text: 'The driver\'s next load is booked', correct: false, why: 'Booking loads is dispatch\'s job and has nothing to do with whether the repair is finished.' },
    { text: 'The fleet manager reviewed the case', correct: false, why: 'Routine cases within your authority close without a manager review; the repair and complaint matter.' }
  ]
});
repairExercise('beginner.m2.l2', 'Shop: "Driver says it\'s the turbo.', {
  why: {
    '"Please diagnose first': 'A diagnosis finds the real cause before parts are bought, and the estimate lets you approve the spend.',
    '"Yes, the driver knows': 'The driver\'s idea is a guess; replacing parts on a guess can cost thousands and miss the fault.',
    '"Replace it and anything else': 'That is a blank check: the shop could bill any work without your approval.',
    '"Ask the dispatcher."': 'Dispatch plans loads and has no say in repairs; the approval is yours or your manager\'s.'
  }
});

// m3.l1
repairExercise('beginner.m3.l1', 'Which system is each part in?', {
  why: {
    'Water pump': 'The water pump pushes coolant through the engine and radiator, so it belongs to the cooling system.',
    'Injectors': 'Injectors spray fuel into each cylinder, so they are part of the fuel system.',
    'DPF': 'The diesel particulate filter traps soot from the exhaust; it is part of aftertreatment.',
    'Differential': 'The differential lets the drive wheels turn at different speeds in turns; it is part of the drivetrain.',
    'DEF tank': 'The DEF tank holds the fluid the SCR system sprays into the exhaust, which is aftertreatment.'
  }
});
repairExercise('beginner.m3.l1', 'Which system does each symptom point to?', {
  why: {
    'Temperature gauge climbing': 'A rising coolant temperature means the engine is not shedding heat: a cooling system problem.',
    'Derate with a DEF message': 'A DEF message with power cut points to the SCR and DEF side of aftertreatment.',
    'Won\'t shift out of 3rd': 'Trouble changing gears points to the transmission, not the engine or exhaust.',
    'Regen won\'t complete': 'A regen burns soot out of the DPF; when it cannot finish, aftertreatment is the system to check.'
  }
});
repairExercise('beginner.m3.l1', 'Driver: "Truck won\'t go over 5 mph, DEF message."', {
  why: {
    'What is the DEF level?': 'An empty or low DEF tank is a common cause of a 5 mph derate and is quick to fix.',
    'What exactly does the message say?': 'The exact wording or code tells the technician where to start and saves diagnosis time.',
    'Any other warning lights?': 'Other lamps show whether more systems are involved and how urgent the case is.',
    'What did you have for lunch?': 'The driver\'s meal has no bearing on a DEF derate and only wastes a stressed driver\'s time.'
  },
  addOptions: [
    { text: 'When was the last oil change?', correct: false, why: 'Oil service history does not explain a DEF derate; ask about the DEF level and message instead.' },
    { text: 'What did the last DEF repair cost?', correct: false, why: 'Past costs matter for the record, not for understanding today\'s symptom on the call.' }
  ]
});
repairExercise('beginner.m3.l1', 'Driver: "Steam from the hood', {
  why: {
    'Pull over safely and shut down': 'Stopping and shutting down protects the driver and keeps an overheating engine from destroying itself.',
    'Keep driving to the next exit': 'Twenty more miles in the red can warp heads or seize the engine, turning a hose into an engine job.',
    'Add water while the engine is hot': 'Opening a hot cooling system can spray scalding coolant on the driver; let it cool first.',
    'Turn up the AC': 'The air conditioner adds load to the engine and does nothing to cool the coolant.'
  }
});

// m3.l2
repairExercise('beginner.m3.l2', 'Sort each complaint.', {
  why: {
    'Gauge drops each time': 'An air gauge that drops with each brake application means air loss in the brake system: stop now.',
    'Extra play in the steering': 'Loose steering can mean a failing tie rod or gear; losing steering at speed is deadly, so stop now.',
    'Cracked mirror housing': 'The mirror still works, so the driver can see; fix the housing at a planned visit.',
    'Brakes won\'t release': 'Dragging brakes overheat and can catch fire, so the truck must stop and be repaired.'
  },
  categories: ['Stop now', 'Fix before the next trip', 'Plan soon'],
  addItems: [
    { text: 'Clearance lamp out, found at the end-of-day inspection', answer: 'Fix before the next trip', why: 'The truck is already parked, but required lamps must work before it is driven again.' },
    { text: 'Torn wiper blade, found at the post-trip', answer: 'Fix before the next trip', why: 'Wipers are required equipment; replace the blade before the next trip, not at some later visit.' }
  ]
});
repairExercise('beginner.m3.l2', 'A shop quotes "pads and rotors"', {
  why: {
    'Confirm the brake type': 'Disc brakes use pads and rotors, drum brakes use shoes and drums; the wrong quote means the wrong parts.',
    'Approve; pads and shoes are the same': 'Pads and shoes are different parts for different brake designs and are not interchangeable.',
    'Order shoes as well': 'Buying both wastes money; confirm which brakes the trailer has before anything is ordered.',
    'Ask the driver to check': 'The shop has the trailer in front of it and can confirm the brake type with certainty.'
  }
});
repairExercise('beginner.m3.l2', '"The trailer won\'t couple;', {
  why: {
    'The trailer: the kingpin': 'The kingpin is the steel pin under the trailer\'s nose, so the repair case goes on the trailer.',
    'The tractor: it does the coupling': 'The fifth wheel is on the tractor, but the damaged pin is on the trailer, so the trailer gets the case.',
    'Both units': 'Only the trailer\'s kingpin is damaged; opening a tractor case would send the shop to the wrong unit.',
    'The yard': 'A damaged kingpin is an equipment repair on a specific trailer, not a yard or facility issue.'
  }
});

// m3.l3
repairExercise('beginner.m3.l3', 'Sort each lamp.', {
  why: {
    'Green cruise control lamp': 'Green lamps only tell the driver a system is switched on; nothing is wrong.',
    'Amber check engine, power normal': 'Amber means a fault to diagnose soon; with normal power the truck can usually finish its run.',
    'Red STOP ENGINE': 'Red means stop safely now: running on can destroy the engine or put the driver in danger.',
    'Low-air warning': 'Low air means the brakes may not work as they should, so the driver must stop safely.'
  }
});
repairExercise('beginner.m3.l3', 'What do you ask about any warning?', {
  why: {
    'What exactly does it say': 'Symbols and colors vary by make, so the exact words and color tell you how serious it is.',
    'Is the reading steady': 'A reading that keeps climbing or falling is more urgent than one that holds steady.',
    'Did anything else change': 'Loss of power, new noises or smoke are clues that can turn an amber lamp into a stop-now case.',
    'Has it happened before?': 'A repeat fault may point to an earlier repair that did not fix the real cause.',
    'Can you cover it with tape?': 'Hiding a warning does not fix anything and leaves the driver blind to a getting-worse fault.'
  },
  addOptions: [
    { text: 'Can you disconnect the battery to reset it?', correct: false, why: 'Resetting clears the codes the technician needs and does not fix the fault behind the lamp.' },
    { text: 'Can you keep going until it turns red?', correct: false, why: 'Waiting for red lets a fault that could be fixed cheaply now grow into a breakdown.' }
  ]
});
repairExercise('beginner.m3.l3', '"One air gauge reads normal', {
  why: {
    'One air system is leaking': 'Trucks have two air circuits; one gauge falling means air is escaping from that circuit, so stop safely.',
    'The gauge is broken': 'Never assume a gauge fault when it shows brake air loss; have it checked before the truck moves on.',
    'Normal: the gauges always differ': 'Small differences can be normal, but a gauge that keeps falling is not.',
    'Fuel is low': 'Both gauges here show brake air pressure, not fuel.'
  }
});
repairExercise('beginner.m3.l3', 'Driver idling at a truck stop: "HEST lamp on.', {
  why: {
    'Normal during regen': 'HEST means high exhaust temperature while the DPF cleans itself; it is normal if nothing flammable is near the pipe.',
    'Shut down at once and call a tow': 'The HEST lamp alone is not a fault; shutting down can interrupt a needed regen.',
    'Book an engine replacement': 'Nothing points to engine damage; the lamp reports a normal cleaning cycle.',
    'Pour water on the exhaust': 'Water on very hot exhaust parts can crack them and scald people nearby.'
  }
});

// m3.l4
repairExercise('beginner.m3.l4', 'Which power unit fits each job?', {
  why: {
    'Five-day run': 'Multi-day runs need a sleeper cab so the driver can rest legally on the road.',
    'Local deliveries with a box body': 'A straight truck has the cargo box on its own chassis, ideal for city stops with a liftgate.',
    'Moving trailers around a warehouse yard': 'A yard tractor (spotter) only shuttles trailers inside a yard and is not built for highways.',
    'Regional runs, home every night': 'A day cab has no sleeper, which is fine when the driver sleeps at home each night.'
  }
});
repairExercise('beginner.m3.l4', 'Which trailer fits each load?', {
  why: {
    'Machinery too tall': 'A step deck\'s lower main deck gives taller cargo more room under the legal height.',
    'Lumber, loaded from the side': 'An open flatbed lets a forklift load lumber from the side and is strapped and tarped.',
    'Ice cream': 'Frozen food must stay cold, so it rides in a reefer with a refrigeration unit.',
    'Boxed electronics': 'Boxed goods that need weather protection but no cooling ride in an enclosed dry van.'
  }
});
repairExercise('beginner.m3.l4', 'A 6x2 tractor spins its wheels', {
  why: {
    'Only one drive axle is powered': 'A 6x2 sends power to one rear axle; a 6x4 powers both, giving more grip on ice.',
    'The trailer brakes are off': 'Trailer brakes affect stopping, not whether the tractor\'s wheels can grip to pull.',
    'Wrong fuel': 'Bad fuel affects engine power, not wheels spinning on ice.',
    'Reefer is running': 'The reefer unit runs on its own engine and has no effect on the tractor\'s traction.'
  }
});
repairExercise('beginner.m3.l4', 'Reefer trailer: 41,000 miles since PM', {
  why: {
    'Engine hours on the refrigeration unit': 'A reefer unit runs even when the trailer is parked, so its PM follows engine hours.',
    'Trailer miles': 'Miles drive the trailer\'s own PM (brakes, tires), which is a separate schedule from the reefer unit.',
    'Calendar days only': 'Calendar time is a backstop; at 3,100 hours the unit is already past its 3,000-hour interval.',
    'The driver\'s opinion': 'Use the hour meter reading; how the unit seems to run is not a PM schedule.'
  }
});

// m3.l5
repairExercise('beginner.m3.l5', 'Is each tire at or above the U.S. minimum?', {
  why: {
    'Steer at 5/32': 'Steer tires need at least 4/32 in of tread (49 CFR 393.75), so 5/32 is legal where it is.',
    'Steer at 3/32': 'Below the 4/32 steer minimum; the tire must come off the steer axle, though 3/32 meets the 2/32 rule elsewhere.',
    'Drive at 2/32': 'Drive and trailer tires need at least 2/32 in, so 2/32 is legal on a drive axle, but just barely.',
    'Trailer at 1/32': 'Below the 2/32 minimum that applies to every non-steer position, so it is too worn for any axle.'
  },
  categories: ['Legal where it is', 'Too worn to steer, legal elsewhere', 'Below minimum anywhere'],
  answers: {
    'Steer at 5/32': 'Legal where it is',
    'Steer at 3/32': 'Too worn to steer, legal elsewhere',
    'Drive at 2/32': 'Legal where it is',
    'Trailer at 1/32': 'Below minimum anywhere'
  },
  addItems: [
    { text: 'Drive at 1/32', answer: 'Below minimum anywhere', why: 'Under 2/32 in is below the minimum for drive and trailer tires, and far below the steer minimum.' }
  ]
});
repairExercise('beginner.m3.l5', 'Which position does each tread suggest?', {
  why: {
    'Deep blocky lugs': 'Deep lugs bite into the road for traction, which the powered drive axles need.',
    'Rib tread, front axle': 'Rib tread on the front axle gives steady handling for steering.',
    'Rib tread, free-rolling': 'Trailer tires only roll and carry load, so they use a plain rib tread.'
  }
});
repairExercise('beginner.m3.l5', 'A vendor arrives with an 11R22.5', {
  why: {
    'The size wasn\'t confirmed': 'A 445/50R22.5 is a wide-base single that replaces two tires on one wheel; an 11R22.5 needs a different wheel.',
    'Nothing; the sizes are interchangeable': 'The two sizes differ in width and wheel, so one cannot simply replace the other.',
    'The vendor should carry every size': 'No truck carries every size; confirming the size on the call is the coordinator\'s job.',
    'The trailer has the wrong tires': 'Wide-base singles are a normal fitment; the problem was the order, not the trailer.'
  }
});

// m4.l1
repairExercise('beginner.m4.l1', 'Which of the seven questions does each answer?', {
  why: {
    '"Grinding noise': 'The grinding noise is the symptom itself, so it answers what happened.',
    '"Started after I fueled': 'It says when the problem began, which helps link it to an event such as fueling.',
    '"Front, driver side"': 'It says where on the truck the problem is, which steers the technician to the right part.',
    '"Louder every mile"': 'A noise that grows is getting worse, which raises the urgency of the call.'
  }
});
repairExercise('beginner.m4.l1', 'Sort each statement.', {
  why: {
    '"I hear hissing': 'The driver is reporting what they actually hear, which is a fact the technician can use.',
    '"It\'s probably the turbo"': 'The driver is guessing at a cause; only a technician\'s diagnosis can confirm it.',
    '"Amber light says Check Engine"': 'The lamp and its words are something the driver can see and read, so it is a fact.',
    '"Must be bad fuel"': 'This is a guess at the cause, not something the driver saw or heard.'
  },
  categories: ['Fact (symptom)', 'Guess (opinion)', 'Load or schedule detail'],
  addItems: [
    { text: '"I deliver in Tulsa at 13:00"', answer: 'Load or schedule detail', why: 'It is not about the truck\'s condition, but dispatch needs it to judge the impact of the repair.' },
    { text: '"I\'m loaded with 40,000 lb of paper"', answer: 'Load or schedule detail', why: 'The load matters for towing and timing, but it says nothing about what is wrong with the truck.' }
  ]
});
repairExercise('beginner.m4.l1', 'Which of the seven questions can change everything', {
  why: {
    'Is the vehicle safe?': 'If the answer is no, the driver stops now and every other question waits.',
    'When did it start?': 'Timing helps diagnosis, but it does not by itself decide whether the truck must stop.',
    'Is performance affected?': 'Performance shapes urgency, but a safety risk can exist even with normal power.',
    'Where is it?': 'Location matters for sending help, yet it does not decide whether the truck can keep going.'
  }
});
repairExercise('beginner.m4.l1', 'Which description should you send the shop?', {
  why: {
    '"Vibration in steering wheel': 'It gives the symptom, when it happens, what started it and the lamps, so the shop can diagnose.',
    '"Needs alignment"': 'That is a guess at the repair with no symptoms, and the real cause may be a damaged tire or part.',
    '"Driver says it feels bad"': 'It gives no symptom, no location on the truck and no timing for the shop to work from.',
    '"Same issue as last month"': 'The shop may not have last month\'s notes; describe the symptom again in full.'
  }
});

// m4.l2
repairExercise('beginner.m4.l2', 'Sort each call.', {
  why: {
    'Steering wheel shakes': 'Shaking after a pothole can mean a damaged steer tire or front end, which affects control: act now.',
    'Amber Check Engine, driving normally': 'Amber with normal driving needs a diagnosis soon, but the run can usually continue.',
    'Smoke from a wheel': 'Smoke can mean a dragging brake or hot hub with fire risk; get the driver to act now.',
    'Driver seat won\'t recline': 'A comfort fault does not affect safe driving, so book it at a convenient time.'
  },
  categories: ['911 first', 'Act now', 'Schedule soon'],
  addItems: [
    { text: 'Flames under the trailer', answer: '911 first', why: 'Fire puts lives at risk: the driver gets clear and calls 911 before any repair is arranged.' },
    { text: 'Crash with an injured driver', answer: '911 first', why: 'Injuries come first; emergency services are called before anyone thinks about the truck.' }
  ]
});
repairExercise('beginner.m4.l2', 'Amber check engine, driving normally, load due tonight.', {
  why: {
    'Let them deliver': 'Amber with normal driving can usually finish the run, as long as a diagnosis is booked and the driver calls if anything changes.',
    'Stop now and tow': 'A tow costs time and money when the truck is running normally with only an amber lamp.',
    'Ignore it until the next PM': 'An amber fault can get worse and become a breakdown; it needs a diagnosis soon.',
    'Tell the driver to clear the code': 'Clearing the code hides the fault and erases information the technician needs.'
  }
});
repairExercise('beginner.m4.l2', 'What helps on a messy call?', {
  why: {
    'Short questions, one at a time': 'A stressed driver answers one short question more clearly than a long list.',
    'Writing while you listen': 'Notes taken live keep unit numbers, locations and times from being lost or misremembered.',
    'Reading back the key facts': 'Repeating unit, location and symptom lets the driver catch any mistake before help is sent.',
    'Talking over a stressed driver': 'Interrupting raises stress and makes you miss facts the driver was about to give.'
  },
  addOptions: [
    { text: 'Ask every routine question before the safety one', correct: false, why: 'Safety comes first; if the truck is unsafe, the routine questions can wait.' },
    { text: 'Promise a repair time before the vendor confirms', correct: false, why: 'A guessed time sets false hopes; give the time only once the vendor has confirmed it.' }
  ]
});

// m5.l1
repairExercise('beginner.m5.l1', 'Should the vehicle continue, or stop for service first?', {
  categories: ['Stop — get service', 'Continue to the next safe stop, fix there', 'Continue — schedule repair'],
  addItems: [
    { text: 'Low DEF warning, power still normal, 40 miles from a fuel stop', answer: 'Continue to the next safe stop, fix there', why: 'Refill DEF at the next stop; if it runs dry the engine will lose power, so do not wait for the yard.' },
    { text: 'Tire monitor shows one trailer tire 15 psi low, no damage seen', answer: 'Continue to the next safe stop, fix there', why: 'A low tire can overheat and fail, so it needs air and a check at the next safe place, not next week.' }
  ]
});
repairExercise('beginner.m5.l1', 'Sort each case.', {
  why: {
    'Engine won\'t start': 'The truck cannot move, so this is a breakdown that needs help where it sits.',
    'Blowout on a steer tire': 'A failed steer tire stops the truck on the road: a breakdown needing roadside help.',
    'Amber lamp, normal operation': 'The truck still runs normally, so book a diagnosis as a maintenance issue.',
    'PM due next week': 'Preventive maintenance is planned ahead and is not a breakdown.'
  },
  categories: ['Breakdown', 'Hold before dispatch', 'Maintenance issue'],
  addItems: [
    { text: 'Trailer brake lamps out, found at the pre-trip in the yard', answer: 'Hold before dispatch', why: 'The truck is safe in the yard, but it must not leave until the required lamps are repaired.' },
    { text: 'Annual inspection expired yesterday', answer: 'Hold before dispatch', why: 'A vehicle without a current annual inspection must not be dispatched until it is inspected.' }
  ]
});
repairExercise('beginner.m5.l1', 'Which category is each?', {
  why: {
    'Missing lug nuts': 'Missing lug nuts can let a wheel come off, so this is a tires and wheels defect.',
    'Turn signal out': 'Turn signals let others see what the truck will do; this is a lighting defect.',
    'Truck pulls hard to one side': 'A hard pull affects control of where the truck goes, so it is a steering concern.',
    'Brakes dragging': 'Dragging brakes are a brake defect that can overheat and fail.'
  }
});
repairExercise('beginner.m5.l1', 'Which defects hold the unit until repaired?', {
  why: {
    'Headlight out': 'Required lamps must work so the truck can see and be seen; the unit waits for the repair.',
    'Bulge on a tire sidewall': 'A sidewall bulge means internal damage and blowout risk, so the tire is replaced first.',
    'Fifth wheel jaw not locking': 'If the jaw does not lock, the trailer can separate from the tractor; it must be fixed first.',
    'Radio not working': 'A broken radio is a comfort item and does not affect safe operation.'
  },
  addOptions: [
    { text: 'Cab dome light out', correct: false, why: 'An interior dome light is not required safety lighting; schedule it at a convenient time.' },
    { text: 'Small windshield chip outside the driver\'s view', correct: false, why: 'Small damage outside the driver\'s viewing area is usually allowed; repair it when convenient.' }
  ]
});
repairExercise('beginner.m5.l1', 'Dispatch wants a truck with a brake warning light', {
  why: {
    'Hold it for inspection': 'A brake warning is a safety issue; hold the truck and help dispatch move the load to another unit.',
    'Let it finish if the driver agrees': 'The driver\'s agreement does not make the brakes safe; a qualified check decides.',
    'Let it finish at a lower speed': 'Driving slower does not fix a brake fault; the truck still may not stop when needed.',
    'Clear the light and continue': 'Clearing the warning hides the fault without fixing it, and the danger remains.'
  }
});

// m5.l2
repairExercise('beginner.m5.l2', 'Which help fits each problem?', {
  why: {
    'Flat drive tire': 'A mobile tire service can bring and fit a new tire on the shoulder.',
    'Reefer unit shut down': 'The tractor is fine, so a reefer specialist is needed to save the cargo.',
    'Engine knocked': 'An engine that knocked and won\'t restart needs a shop, so tow it in.',
    'Small air line leak': 'A small air line can be replaced on site by a mobile mechanic.'
  }
});
repairExercise('beginner.m5.l2', 'Is each okay for a coordinator to tell the driver?', {
  why: {
    '"Stop safely and shut down."': 'Safety guidance is part of your job; it protects the driver without diagnosing the truck.',
    '"Don\'t open a hot radiator cap."': 'Warning about scalding coolant is safety advice any coordinator should give.',
    '"It\'s the water pump': 'Naming the failed part and the repair is a diagnosis, which is the technician\'s decision.',
    '"Bypass the sensor and drive on."': 'Bypassing a sensor defeats a safety or emissions system and can be illegal; never say it.'
  },
  categories: ['Safety guidance (okay)', 'Fact-finding question (okay)', 'Mechanical decision (no)'],
  addItems: [
    { text: '"What exactly does the dash message say?"', answer: 'Fact-finding question (okay)', why: 'Asking for exact words gathers facts for the technician without making a mechanical call.' },
    { text: '"Which tire is it, inside or outside?"', answer: 'Fact-finding question (okay)', why: 'Pinning down the exact position helps send the right tire; it is a question, not a diagnosis.' }
  ]
});
repairExercise('beginner.m5.l2', 'T-230\'s reefer stops cooling', {
  why: {
    'A mobile reefer service vendor': 'The cargo is at risk and the tractor is fine, so a reefer specialist on site is the fastest fix.',
    'A tow for the whole truck': 'The tractor runs fine; a tow costs time while the ice cream warms.',
    'A tire service': 'A tire vendor cannot repair a refrigeration unit.',
    'Wait until delivery': 'Ice cream can melt long before delivery; waiting risks losing the whole load.'
  }
});

// m5.l3
repairExercise('beginner.m5.l3', 'Match each number.', {
  why: {
    'Tires on a standard': 'A five-axle tractor-trailer has 18 tires: 2 on the steer axle and 4 on each of the other four axles.',
    'Minimum steer tread': '49 CFR 393.75 sets 4/32 in as the minimum tread for steer tires.',
    'Minutes to place': '49 CFR 392.22 gives a stopped driver 10 minutes to put out the warning triangles.'
  }
});
repairExercise('beginner.m5.l3', 'A driver calls from the shoulder without flashers on.', {
  why: {
    'Ask them to turn the flashers on': 'Hazard flashers must go on as soon as the truck stops on the shoulder, so traffic can see it.',
    'Finish the questions first': 'Questions can wait a few seconds; a truck nobody sees is a crash risk.',
    'Tell them to wait for the vendor': 'The vendor may be an hour away; the flashers protect the driver right now.',
    'Ask them to put triangles out first': 'Triangles follow within 10 minutes; the flashers go on first because they take a second.'
  }
});

// m6.l1
repairExercise('beginner.m6.l1', 'What do you need from the diagnosis call?', {
  why: {
    'The cause': 'The cause goes in the record so the next person knows what failed and why.',
    'The estimate': 'The estimate lets you approve the repair within your limit or send it up for approval.',
    'The ETR': 'The estimated time of repair lets dispatch plan the load and tell the customer.',
    'The technician\'s home address': 'Personal details about the technician are not part of the case and are not needed.'
  },
  addOptions: [
    { text: 'Vendor payment terms and tax ID', correct: false, why: 'Billing setup belongs to accounts payable; the diagnosis call is about cause, cost and time.' },
    { text: 'The driver\'s next load', correct: false, why: 'Dispatch knows the next load; the technician cannot tell you anything about it.' }
  ]
});
repairExercise('beginner.m6.l1', 'Which skipped step causes each problem?', {
  why: {
    'A brake issue treated': 'If urgency is never set, a safety defect waits in line like a routine bulb change.',
    'The problem returns': 'Without the driver confirming the repair, a fix that did not work is only found on the road.',
    'Nobody knows the part': 'If the repair is not recorded, nobody can see the part was already replaced, and it may be bought again.'
  }
});
repairExercise('beginner.m6.l1', 'You have unit, location, symptoms and lamps.', {
  why: {
    'Set urgency': 'Once the facts are gathered, decide how urgent it is; that decides what help you send.',
    'Close the case': 'Nothing has been repaired yet, so closing now would lose the case entirely.',
    'Pay the vendor': 'No vendor has been chosen or done any work, so there is nothing to pay.',
    'Confirm the repair': 'You can only confirm a repair after one has been done.'
  }
});

// m6.l2
repairExercise('beginner.m6.l2', 'Who acts at each step?', {
  why: {
    'Reports the ABS lamp': 'The driver sees the lamp after coupling and makes the first report.',
    'Sets urgency and finds the vendor': 'Deciding urgency and arranging help are the coordinator\'s steps in the workflow.',
    'Finds a damaged sensor connector': 'Finding the cause is diagnosis, which the technician does.',
    'Confirms the lamp is off': 'The driver checks that the problem is gone before the case closes.'
  }
});
repairExercise('beginner.m6.l2', 'The shop recommends $2,900 of preventive work', {
  why: {
    'Release with the approved fix': 'The approved repair is done, so the trailer rolls; the extra work goes to the manager who can approve it.',
    'Approve it; it\'s preventive': 'Preventive or not, $2,900 is above your limit and needs the manager\'s approval.',
    'Hold the trailer until the manager decides': 'The approved repair is finished; holding the trailer adds downtime for work nobody has approved.',
    'Decline it permanently': 'Turning it down for good is also beyond your authority; let the manager decide.'
  }
});

// m7.l1
repairExercise('beginner.m7.l1', 'Which principle does each follow?', {
  why: {
    '"T-214 at Lone Star Dallas': 'It names the unit, the shop and a time, which makes it specific.',
    'Updating dispatch the moment': 'Telling dispatch as soon as the time slips, before they ask, is timely.',
    '"I don\'t know yet': 'It admits what is unknown and says when the answer will come, which is honest.',
    '"I know it\'s frustrating': 'It recognizes how the driver feels before giving the plan, which is respectful.'
  }
});
repairExercise('beginner.m7.l1', 'What goes in every dispatch update?', {
  why: {
    'Unit': 'Dispatch tracks many trucks, so every update must say which unit it is about.',
    'Status and short cause': 'A short status and cause tell dispatch what is happening without technical detail.',
    'ETR': 'The estimated time of repair is what dispatch plans the load around.',
    'Impact on the load': 'Saying whether the delivery will be late lets dispatch warn the customer early.',
    'The technician\'s life story': 'Personal stories add length and nothing dispatch can plan with.'
  },
  addOptions: [
    { text: 'The full repair estimate in dollars', correct: false, why: 'Costs go to whoever approves them; dispatch needs time and impact, not the bill.' },
    { text: 'The fault codes, word for word', correct: false, why: 'Codes help the shop, not dispatch; give dispatch a short cause in plain words.' }
  ]
});
repairExercise('beginner.m7.l1', 'The pressure test is due 11:30.', {
  why: {
    '"ETR unknown until 11:30': 'It is honest about what is unknown, says when the next update comes and helps dispatch plan a backup.',
    '"Should be fine."': 'It is a guess that could leave dispatch with no truck and no backup.',
    '"It\'ll be ready at noon."': 'Nobody knows the time until the test is done, so this is a promise you cannot back.',
    'Nothing until the test is done': 'Silence leaves dispatch unable to plan the 16:00 load.'
  }
});
repairExercise('beginner.m7.l1', 'Which message to a stranded driver is best?', {
  why: {
    '"Tire tech Luis': 'It says who is coming, when they will arrive and when you will check in again.',
    '"Someone is coming."': 'It gives no name, no company and no time, so the driver cannot plan or check.',
    '"Help is on the way, be patient."': 'Without a time the driver has no idea how long to wait.',
    '"Call the vendor yourself."': 'Arranging and tracking the vendor is the coordinator\'s job, not the stranded driver\'s.'
  }
});

// m7.l2
repairExercise('beginner.m7.l2', 'Who needs each detail most?', {
  why: {
    'Complaint, codes and history': 'The shop diagnoses from the complaint, fault codes and past repairs.',
    'VIN, quantity': 'The parts vendor needs the VIN to match the part, plus how many, when and where to deliver.',
    'Decision, cost and risk': 'The fleet manager approves spending, so they need the decision, cost and risk of each choice.',
    '"Call before work beyond diagnosis"': 'This authorization rule tells the shop when it must stop and ask before spending more.'
  }
});
repairExercise('beginner.m7.l2', 'A parts vendor quotes a pump.', {
  why: {
    'Core charge': 'A core charge is added to the price unless the old part is returned, so it changes the real cost.',
    'Availability and lead time': 'If the pump is days away, the truck sits longer, which changes the ETR.',
    'Does it match the VIN?': 'Matching the VIN makes sure the pump fits this exact truck.',
    'Their favorite sports team': 'Small talk is fine, but it has nothing to do with ordering the right part.'
  },
  addOptions: [
    { text: 'The labor rate to install it', correct: false, why: 'A parts vendor sells the part; labor rates come from the shop doing the repair.' },
    { text: 'Whether to buy the cheapest pump regardless of VIN', correct: false, why: 'A cheap pump that does not fit costs more in delays; the VIN decides what fits.' }
  ]
});
repairExercise('beginner.m7.l2', 'Which authorization line belongs in a repair request?', {
  why: {
    '"Call with diagnosis and estimate': 'It lets the shop diagnose but makes it call before spending more, so you control the cost.',
    '"Fix whatever you find."': 'It is a blank check: the shop can do and bill any work without approval.',
    '"No need to call, just bill us."': 'You lose any chance to approve or question the work before it is done.',
    '"Do the cheapest fix."': 'The cheapest fix may not solve the problem; diagnose first, then choose.'
  }
});
repairExercise('beginner.m7.l2', 'The manager asks "What\'s going on with T-114?"', {
  why: {
    'The approval you need': 'A busy manager needs to know first what decision you need, what it costs and by when.',
    'The driver\'s full call transcript': 'The full transcript buries the decision under detail the manager does not need.',
    'The shop\'s history': 'Background on the shop can come later if asked; it is not the point of the update.',
    '"It\'s complicated."': 'It gives the manager nothing to decide on and wastes the conversation.'
  }
});

// m8.l1
repairExercise('beginner.m8.l1', 'Which of the three Cs is each line?', {
  why: {
    '"Driver reports grinding': 'This is what the driver reported, so it is the complaint.',
    '"Brake linings worn': 'This is what the technician found, so it is the cause.',
    '"Replaced linings and drums': 'This is what was done to fix it, so it is the correction.'
  }
});
repairExercise('beginner.m8.l1', 'Which reading should drive each unit\'s PM?', {
  why: {
    'Long-haul sleeper': 'A highway truck covers many miles at steady speed, so its PM follows the odometer.',
    'Yard tractor': 'A yard tractor idles and creeps, so its engine wears by hours long before the miles add up.',
    'Reefer unit on a trailer': 'The reefer unit runs on its own engine even when parked, so it follows engine hours.'
  },
  categories: ['Miles', 'Engine hours', 'Calendar (months)'],
  addItems: [
    { text: 'Spare trailer parked most of the year, 3,000 miles', answer: 'Calendar (months)', why: 'It barely moves, so a time-based PM catches seals, brakes and tires that age while it sits.' },
    { text: 'Backup day cab used twice a month', answer: 'Calendar (months)', why: 'Low use means miles and hours build slowly; the months since the last PM come due first.' }
  ]
});
repairExercise('beginner.m8.l1', 'What does the next shift need from your handover?', {
  why: {
    'Each open case': 'Listing every open case and its next step means nothing stalls at shift change.',
    'Times and who to call': 'With times and contacts, the next shift can act without calling you at home.',
    'Anything waiting on parts': 'Items waiting on parts or drivers need someone to follow up, or they are forgotten.',
    'Closed cases from last month': 'Old closed cases need no action and only bury what matters tonight.'
  },
  addOptions: [
    { text: 'A full copy of every call log', correct: false, why: 'A full log buries the few open items; the note should list only what needs action.' },
    { text: 'Cases closed earlier today', correct: false, why: 'Closed cases need no action from the next shift, so they do not belong in the note.' }
  ]
});
repairExercise('beginner.m8.l1', 'An RO reads: "Complaint: coolant leak.', {
  why: {
    'The cause': 'The cause, what the technician found, is missing, so nobody knows why the pump failed.',
    'The complaint': 'The complaint is there: "coolant leak".',
    'The correction': 'The correction is there: "replaced water pump".',
    'Nothing': 'An RO needs all three Cs, and this one has no cause.'
  }
});

// m8.l2
repairExercise('beginner.m8.l2', 'Where does each detail belong?', {
  why: {
    'Core charge': 'A core charge is part of the price of the part, refunded when the old part is returned.',
    'Hours billed and rate': 'Hours worked and the hourly rate make up the labor line.',
    'PO number and total': 'The PO number and total tie the bill to your approval, so they go on the invoice.',
    'Warranty status of the part': 'Warranty belongs to the part record, so a later failure can be claimed.'
  }
});
repairExercise('beginner.m8.l2', 'The final invoice is $240 over the approved estimate.', {
  why: {
    'Ask the shop why': 'Find out what the extra is for, then route it for approval per procedure before it is paid.',
    'Pay it; small differences': 'Unexplained extras add up across a fleet; check first, then route for approval.',
    'Refuse to pay anything': 'The approved work was done and is owed; only the extra needs an explanation.',
    'Change the estimate to match': 'Editing the approved estimate after the fact falsifies the record.'
  }
});

// m9.l1
repairExercise('beginner.m9.l1', 'How should each DVIR item be handled?', {
  categories: ['Repair before dispatch', 'Certify: no repair needed', 'Schedule repair'],
  addItems: [
    { text: 'Driver noted a "rattle"; the mechanic checked and found nothing wrong', answer: 'Certify: no repair needed', why: 'The DVIR still needs a signed note that the repair was unnecessary (49 CFR 396.11) before the next trip.' },
    { text: 'Low tire written up; the shop found the pressure in spec, no leak', answer: 'Certify: no repair needed', why: 'Nothing needed fixing, but the defect must be signed off as checked before the unit is dispatched.' }
  ]
});
repairExercise('beginner.m9.l1', 'Which do drivers check on inspections?', {
  why: {
    'Brakes and air system': 'Service brakes and the air system are on the DVIR list in 49 CFR 396.11.',
    'Lighting and reflectors': 'Lamps and reflectors are on the DVIR list so the truck can see and be seen.',
    'Tires, wheels and rims': 'Tires, wheels and rims are on the list because their failure can cause a crash.',
    'Coupling devices': 'The fifth wheel and other coupling devices are on the list because they hold the trailer on.',
    'The radio presets': 'Radio settings have nothing to do with safe operation and are not on the list.'
  },
  addOptions: [
    { text: 'The engine\'s fault-code history', correct: false, why: 'Stored codes are read by a technician with a scan tool; they are not a driver inspection item.' },
    { text: 'The truck\'s fuel economy for the week', correct: false, why: 'Fuel economy is a cost report, not a safety item on the driver\'s inspection.' }
  ]
});
repairExercise('beginner.m9.l1', 'Before dispatch, hold the unit or schedule?', {
  why: {
    'Cracked air line': 'A cracked air line can leak brake air, so the unit is held until it is repaired.',
    'Torn seat cover': 'A torn seat cover is a comfort issue and can be scheduled.',
    'Brake light out': 'Brake lamps warn following traffic, so the unit is held until the lamp works.',
    'Broken cup holder': 'A cup holder has no effect on safe operation, so schedule it.'
  },
  categories: ['Hold until repaired', 'Repaired: sign off before dispatch', 'Schedule'],
  addItems: [
    { text: 'Brake lamp bulb replaced at 22:00, DVIR not yet signed', answer: 'Repaired: sign off before dispatch', why: 'The fix is done, but the repair must be certified on the DVIR before the truck leaves.' },
    { text: 'Air line replaced overnight, certification blank', answer: 'Repaired: sign off before dispatch', why: 'Until someone certifies the repair, the next driver has no record that the defect was fixed.' }
  ]
});
repairExercise('beginner.m9.l1', 'Cracked air line on a post-trip DVIR.', {
  why: {
    'Reports it on the DVIR': 'The driver finds the defect on the post-trip inspection and writes it on the DVIR.',
    'Opens a case and arranges': 'Opening the case and getting the repair done before dispatch is the coordinator\'s step.',
    'Repairs and certifies': 'The mechanic who repairs it certifies the repair on the DVIR for the carrier.',
    'Reviews and signs before driving': 'The next driver reviews the DVIR and signs that the repair was made before driving.'
  }
});

// m9.l2
repairExercise('beginner.m9.l2', 'Which CVSA level is described?', {
  why: {
    'Inspector checks the driver\'s documents and walks': 'A Level II walk-around checks the driver and what can be seen without going under the truck.',
    'Full vehicle inspection': 'Level I, the North American Standard Inspection, covers the driver and the whole vehicle, underneath included.',
    'Only the driver\'s license': 'Level III is a driver-only inspection: license, medical card and hours, not the vehicle.'
  }
});
repairExercise('beginner.m9.l2', 'How long is each record kept?', {
  why: {
    'DVIR with repair certification': 'A DVIR with its repair certification is kept for 3 months from the date of the report (49 CFR 396.11).',
    'Annual inspection report': 'An annual inspection report is kept for 14 months from the report date (49 CFR 396.21).',
    'Vehicle maintenance file': 'The maintenance file is kept 1 year at the garage and 6 months after the vehicle leaves the fleet (49 CFR 396.3).'
  }
});
repairExercise('beginner.m9.l2', 'Which inspection level is each?', {
  why: {
    'Full inspection including under': 'Level I is the full North American Standard Inspection, including under the vehicle.',
    'Walk-around without going underneath': 'Level II is a walk-around of the driver and vehicle without going underneath.',
    'Driver documents only': 'Level III checks only the driver\'s license, medical card and hours, not the truck.'
  }
});
repairExercise('beginner.m9.l2', 'A trailer stop lamp is written up at a Level II.', {
  why: {
    'Vehicle Maintenance': 'Equipment defects such as lamps and brakes count in the Vehicle Maintenance BASIC.',
    'Unsafe Driving': 'Unsafe Driving covers how the truck is driven, such as speeding, not equipment defects.',
    'HOS Compliance': 'HOS Compliance covers hours-of-service and log violations, not equipment.',
    'Driver Fitness': 'Driver Fitness covers license and medical qualification, not the trailer\'s lamps.'
  }
});
repairExercise('beginner.m9.l2', 'A trailer brake is OOS at the scale;', {
  why: {
    'No: mobile repair or tow': 'An out-of-service vehicle may not be driven until repaired, so bring the repair to it unless the inspector allows a move.',
    'Yes, at walking speed': 'Low speed does not lift the out-of-service order; moving it at any speed breaks the rule.',
    'Yes, with flashers on': 'Flashers make the truck visible but do not fix the brake or lift the order.',
    'Yes, after dark': 'Driving at night does not make an out-of-service brake legal or safe.'
  }
});
