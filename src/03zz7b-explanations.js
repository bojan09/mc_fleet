/* ===========================================================================
   EXPLANATIONS — say why the wrong options are wrong
   A learner who picks a wrong option needs to see why it was wrong, in the
   words of the lesson, not only what the right answer was. These replace
   explanations that stated the answer alone. Each entry is
   [start of the question, new explanation]; the build stops if the
   question at that position has changed. Questions and options are
   unchanged, so answers, review lists and progress stay valid.
   =========================================================================== */
const EXPLANATIONS = {
  /* ---------- M&S After-Hours Beginner ---------- */
  'msah.m1.l1': {
    0: ['A friend asks', 'The night coordinator keeps trucks and drivers safe and moving at night and hands over cleanly. Repairs are done by technicians and shops, next-day load plans by dispatch, and hiring checks by the safety team.'],
    1: ['A flat tire on a highway', 'One call usually touches all three: the tire is a repair (maintenance), a truck on a shoulder is a danger to the driver and traffic (safety), and it happens when the office is closed (after-hours). Treating it as only one of them misses the others.'],
    2: ['Your company\'s procedure', 'The course teaches the general job; your company\'s procedure is the rule where you work. Follow it and ask your team leader about the difference. Speed is no reason to pick a rule, and leaving a case until morning can leave a driver stuck.']
  },
  'msah.m1.l2': {
    0: ['A driver says he is', 'A reefer is a refrigerated trailer, and "empty" means no freight in it. A broken or out-of-fuel cooling unit would be a reefer problem, not an empty reefer, and a trailer left at a customer is a dropped trailer.'],
    1: ['What does "the truck is out', 'Out of service (OOS) is an order from an inspector: the truck may not move until the problem is fixed. A rest break, waiting for a load or a booked service are normal parked time, not an order.'],
    2: ['A driver uses a word', 'Ask him to explain it while he is on the line and write it down. A guess can send the wrong part or the wrong vendor, and asking later or looking it up after the call is too late for the decision you make now.']
  },
  'msah.m2.l1': {
    0: ['Which question always', 'People first, then the truck, then the timing. Whether it is loaded, which shop is closest and the delivery time all matter, but only after you know nobody is in danger.'],
    2: ['A driver with a smoking', 'A smoking engine can be a fire. Check he is safe and away from traffic first; the delivery time can be replanned later. Working out the time, transferring him or asking him to call back all leave the danger unchecked.']
  },
  'msah.m2.l2': {
    0: ['Who usually decides delivery', 'Dispatch (the dispatcher or driver manager) owns load plans and customer contact. You give them the facts, such as the repair ETA. Shops fix trucks and the safety on-call handles safety questions; neither sets delivery times.'],
    1: ['A vendor asks you to approve', 'Spending above your limit goes to the maintenance on-call contact. Safety on-call handles safety questions, dispatch handles loads, and a customer never approves repairs on your trucks.'],
    2: ['A driver says he is fine', 'Every crash goes to safety, however small: safety decides what reports and tests apply, and some have time limits. Keeping it quiet, telling only dispatch in the morning or waiting for damage to show all lose that time.']
  },
  'msah.m3.l1': {
    0: ['What is an "open case"', 'An open case is a problem that isn\'t finished: it still has a next step. Who can read it, an unpaid invoice or a repair booked for next week describe other things.'],
    1: ['Why list promised call-backs', 'A driver waiting for a promised call loses trust fast, so the list makes sure every promise is kept. It isn\'t there to prove you worked, to pay vendors or for training recordings.'],
    2: ['A line in the handover makes', 'Ask now, while the person who wrote it is still there. Working it out later is a guess, leaving it passes the problem on, and messaging someone\'s personal phone at night isn\'t the way.']
  },
  'msah.m3.l2': {
    0: ['A vendor is 30 minutes', 'Call the vendor for a new ETA, then update the driver before he has to ask. Waiting leaves the driver in the dark, a second vendor may be wasted money, and waiting for the driver to call means he chased you.'],
    1: ['When is the best time to write', 'Write the note during or right after the call, while the details are fresh. At the end of the shift, when someone asks or once the case closes, you are working from memory and the details that matter get lost.'],
    2: ['A driver is off duty and asleep', 'Driver rest is protected. A small update can be a message he reads on waking. Calling him, or having dispatch call him, breaks his rest for nothing urgent; waiting for him to call means he may not get it in time.']
  },
  'msah.m3.l3': {
    0: ['At the end of a shift, every case', 'Every case ends the shift closed, or handed over with a next step. Closing unfinished work hides it, and leaving it for whoever answers next or sending everything to the team leader leaves no clear owner.'],
    1: ['What makes a handover line', 'A complete line has the unit, the problem, the decision, who owns it and the next step. Personal phone numbers don\'t belong in notes, and copies of every message or full price lists bury what matters.'],
    2: ['You promised a driver a call', 'Promises transfer with the handover: write the promise and the time so the next shift keeps it. Calling from home after your shift, hoping he calls, or calling early before you have news all break the plan.']
  },
  'msah.m4.l1': {
    0: ['Where would you check a truck', 'Repair history, open repairs and notes live in the maintenance or fleet system. The phone system records calls, the map shows where trucks are, and chat is for messages, not records.'],
    1: ['Why doesn\'t this course teach', 'Each company uses its own systems and setup, so your company trains you on its own screens. Buttons aren\'t safe to guess, systems differ between companies, and no level of this course teaches menus.'],
    2: ['A colleague offers you their login', 'Use only your own access and ask your team leader for what you need. Sharing a login is a security breach even for one night or inside the same company, and asking the driver to read his hours isn\'t a fix for missing access.']
  },
  'msah.m4.l2': {
    0: ['Why do roles have different', 'Access follows the job: each person gets what their work needs, which protects people\'s private data and the company. It isn\'t about workload, software limits or watching staff.'],
    1: ['How do you refer to a driver', 'Use the driver ID number. Full names with home addresses, personal phone numbers and license numbers are personal data that stays out of case notes.'],
    2: ['A caller says he is a shop', 'Verify the caller through your company\'s process before sharing anything: payment codes are a target for fraud. Giving it because someone is waiting, or giving half of it, still hands it to a possible thief, and an email can be faked as easily as a call.']
  },
  'msah.m5.l1': {
    0: ['What does "shadowing" mean', 'Shadowing means listening in while an experienced person works, so you learn by watching first. Working alone comes later, reading someone\'s notes in secret isn\'t training, and following a truck on GPS is tracking.'],
    1: ['Who decides when you are ready', 'Your team leader signs you off after the 30-day plan. Feeling confident, drivers\' opinions or the last person who handed over to you aren\'t a sign-off.'],
    2: ['In week three you keep forgetting', 'Add the question to your call card and practice it: small tools build habits. Waiting for your coach, skipping it on busy calls or relying on drivers to remind you leaves the gap in place.']
  },

  /* ---------- M&S After-Hours Advanced ---------- */
  'msahadvanced.m1.l1': {
    0: ['Which defect family', 'Brakes, tires, steering and lights decide whether the truck can be driven safely, so they are almost always safety questions. Comfort items, paint and body panels, and cab cleanliness can usually wait for the shop.'],
    1: ['A driver wrote a brake defect', 'Under 396.11, a defect that affects safe operation is repaired, and the repair certified, before the truck is driven again. Waiting for the next service, leaving it to the next driver or letting dispatch approve the trip all skip the repair.'],
    2: ['You can\'t tell whether a defect', 'When you aren\'t sure, the truck stays parked safely while someone qualified decides. The driver isn\'t the decision-maker on a defect, "should be fine" is a guess, and driving slowly is still driving it.']
  },
  'msahadvanced.m1.l2': {
    0: ['Which repair must safety hear', 'Repairs of out-of-service defects feed the roadside report, which must be certified and returned within 15 days (396.9). A heater fan, a radio or a resealed door are ordinary repairs with no deadline.'],
    1: ['What proof should you collect', 'Before the mechanic leaves, get the invoice or work order number and a photo of the repair: records, payment and safety all need them. A personal phone number, the driver\'s signature or a promise of email next week aren\'t proof.'],
    2: ['A vendor says "I\'ll send', 'Get the minimum proof now, the invoice number and a photo, then let the paperwork follow. Closing the case without it leaves no record, you can\'t hold a vendor on site, and the driver isn\'t the one to chase paperwork.']
  },
  'msahadvanced.m2.l1': {
    0: ['The truck is fixed but the driver', 'A driver too tired to drive safely must not drive (392.3), however good the truck is now. He rests and dispatch is told the load will be late. Driving slowly is still driving tired, and he doesn\'t need a call from safety to stop.'],
    1: ['A driver asks how to log', 'Hours-of-service log questions go to safety or the contact your procedure names. What seems fair to you, the mechanic\'s view or the customer\'s wishes aren\'t a rule, and a wrong log is the driver\'s and the company\'s problem.'],
    2: ['A driver on the phone sounds', 'Confusion and slurred speech can be a stroke or another medical emergency: call 911 for him, or have him call, then tell safety. Resting, waiting for a call back or only telling dispatch can lose the minutes that matter.']
  },
  'msahadvanced.m2.l2': {
    0: ['Who can overrule a safety decision', 'Only the people your procedure names can decide that an unsafe truck may move. Dispatch owns the load, the driver reports what he sees and the customer wants the freight, but none of them can overrule safety under pressure.'],
    1: ['A manager tells a driver', 'Threatening a driver\'s job or truck to make him break the hours rules is coercion, prohibited by 390.6. It isn\'t normal pressure, a load decision or the driver\'s call to make.'],
    2: ['A driver and a dispatcher are arguing', 'Stay neutral, keep the truck parked and escalate with the facts to the person allowed to decide. Taking a side makes you the decision-maker, and ending the call leaves the truck question open.']
  },
  'msahadvanced.m3.l1': {
    0: ['Why does the exact time of a crash', 'Post-accident testing limits run from the crash time: alcohol within 8 hours and drugs within 32 hours (382.303). The time doesn\'t decide who pays, the handover time or the vendor.'],
    1: ['Which fact can make a crash', 'A crash is recordable if someone dies, someone is treated away from the scene, or a vehicle needs a tow because it can\'t be driven (390.5). Experience, weather and delivery time don\'t change that.'],
    2: ['A driver says "it\'s just a scratch', 'You ask the questions and pass the facts to safety; safety decides whether it counts. A note for the morning loses time, telling him it doesn\'t count is a decision you can\'t make, and waiting for photos delays the report.']
  },
  'msahadvanced.m3.l2': {
    0: ['Which team looks first for the police', 'Safety needs the police report number and any citation to decide recordability and testing. Maintenance looks at damage and repairs, dispatch at the load, and billing at costs.'],
    1: ['Why write "driver says', 'Case notes can be read later in claims and reviews, so write what people said as theirs, not your opinion. It isn\'t about length, what drivers like, or moving opinions to the handover.'],
    2: ['Maintenance and safety both need', 'Write one note with a section for each team, so there is one version of the facts. Different versions for each team contradict each other later, a call leaves no record, and the morning is too late for testing limits.']
  },
  'msahadvanced.m4.l1': {
    1: ['Why send safety a photo of a clean', 'Inspections with no violations count in the company\'s favor in its safety data, so safety wants the record. Safety doesn\'t approve each result, it doesn\'t replace the annual inspection, and drivers aren\'t paid per clean inspection.'],
    2: ['The driver thinks the inspector', 'Note why he thinks it is wrong and pass it to safety, who can challenge real errors through DataQs later. Arguing at the roadside doesn\'t help, an out-of-service truck may not move, and reports can be corrected.']
  },
  'msahadvanced.m5.l1': {
    0: ['Which case comes first', 'Danger to people comes first: chest pain is a medical emergency. The crash has testing clocks running, the reefer has cargo at risk and the parked air leak is safe for now, so they follow in that order.'],
    1: ['Why does a crash rank above', 'Legal clocks come before loads at risk: post-accident testing limits are already running. Cost, a morning fix or short calls aren\'t the reason.'],
    2: ['You have three cases for the same', 'Call once: give your ranking first, then the details. Three calls or three messages take the team leader longer, and starting with the easiest case puts the most urgent one last.']
  },
  'msahadvanced.m5.l2': {
    0: ['What is the purpose of reviewing', 'Review is for learning: find your own habits to fix before they cause a problem. It isn\'t to prove effort, to blame drivers or to delete notes.'],
    1: ['The procedure doesn\'t cover', 'Handle it safely now, escalate to your team leader, and suggest a fix to the procedure afterwards. You can\'t write your own rule, the next shift needs it handled now, and an old job\'s procedure doesn\'t apply here.'],
    2: ['Your review finds a mistake you made', 'Tell your team leader and fix the habit: sharing it improves the procedure. Keeping quiet or waiting to be found out repeats the mistake, and changing an old note to look correct falsifies the record.']
  },
  /* ---------- Maintenance Beginner ---------- */
  'beginner.m9.l2': {
    0: ["A Level II inspection writes up", "A defect on the truck, such as a stop lamp out, counts toward the Vehicle Maintenance BASIC. Unsafe Driving is for things like speeding, Hours-of-Service Compliance for log violations, and Driver Fitness for license and medical problems."]
  },

  /* ---------- Operations Beginner ---------- */
  'operations.m5.l1': {
    0: ["Why does order entry matter", "Dispatch, delivery and billing all work from the order, so a mistake at entry turns into a missed pickup or a rejected invoice later. Auditors, tender speed and driver pay aren't why the lesson calls it the foundation."],
    1: ["A tender is unclear about", "Ask the customer or broker before you accept. A guess becomes a missed appointment, a blank field passes the problem to dispatch, and rejecting the tender loses a load that one question could have saved."],
    2: ["Two stops are in different time zones", "Record each appointment in the stop's local time, with the zone noted: that is the time the dock works to. Office time, the driver's home time or UTC all need converting, and every conversion is a chance for a wrong appointment."],
    3: ["The rate in the TMS", "True. The rate in the TMS becomes the invoice, and every amount on the invoice must trace back to the rate confirmation. A mismatch means a rejected or disputed invoice."]
  },
  'operations.m5.l2': {
    0: ["What should an exception message", "A good exception message says what happened, the impact, the plan and when the next update comes. An apology with no plan, blame, or a new ETA without a plan and next update leaves the customer with questions."],
    1: ["A customer asks for a refund", "Don't promise what you don't control. Pass the request to the person who owns refunds and tell the customer when they'll hear back. Agreeing to a refund, refusing it outright or waiting for them to ask again all go past your role or ignore the customer."],
    2: ["Customers should hear about a delay", "True. Customers leave when they find out late, from someone else, without a plan. An early call with a new ETA lets them plan, as in the reefer example."]
  },
  'operations.m6.l1': {
    0: ["Where do most operational problems", "Most problems happen at handoffs between teams, where everyone thinks someone else has it. Road problems, order entry and month-end matter too, but the lesson shows the handoff is where work gets dropped."],
    1: ["What makes a good handoff", "A good handoff says what it is, which load or unit, what you did and what you need. A short FYI has no request, a forwarded thread makes the reader dig, and a call leaves nothing written."],
    2: ["Hours-of-service questions from drivers", "True. Safety and compliance own the hours rules. Dispatch plans around the hours but doesn't give rulings on them."]
  },
  'operations.m6.l2': {
    0: ["What makes a daily report useful", "A report is useful when the lines that need action get an owner and a deadline. Printing it, sending it to customers or reading it at the end of the week changes nothing on the loads."],
    1: ["Why does the report of delivered loads", "Delivered loads without an invoice are usually missing documents, and every day missing is a day later the company is paid. The report isn't about driver speed, customer requests or the shop."],
    2: ["A load with no update for hours", "True. An ETA is only as good as its last update. A load that has gone quiet may already be late even though the screen still shows the old ETA."]
  },

  /* ---------- After-Hours Beginner ---------- */
  'afterhours.m1.l2': {
    1: ["A driver reports flames under", "Fire means a life is at risk: 911 first, then the escalation chain. The team leader, safety on-call and maintenance team leader all hear about it, but after the emergency call."]
  },
  'afterhours.m2.l1': {
    0: ["What do you ask first on a breakdown", "Ask whether anyone is hurt first. The unit, the load and photos matter, but none of them comes before a person in danger."]
  },
  'afterhours.m2.l2': {
    0: ["Which location lets a vendor drive", "A vendor needs the road, direction and mile marker (or a full address). \"Near Amarillo\", \"past the big truck stop\" or \"an hour from the yard\" can each describe miles of road."],
    1: ["Why read back the unit and the mile", "Reading back takes ten seconds and catches most wrong unit numbers and locations before a vendor drives to the wrong place. It isn't filler, a favor to the driver, or a way to change facts later."],
    2: ["A driver's home address belongs", "False. Road service needs the truck's location, not the driver's home. Home addresses, personal phones and license numbers stay out of case notes."]
  },
  'afterhours.m3.l1': {
    0: ["What is the key question for", "Ask what happens if nobody acts until working hours. Something being wrong, an upset driver or an open vendor don't tell you whether waiting is safe or costly."],
    1: ["Which warning means the truck shouldn't", "Low air means the brakes may not work, so it is a stop-now warning, like a red stop-engine lamp or high temperature. An amber lamp with normal power, a side light in daylight or a service reminder can usually wait."],
    2: ["If you are not sure whether it can wait", "True. \"Not sure\" is an answer: escalate with the facts. Your team leader decides; your job is to make sure they know."]
  },
  'afterhours.m3.l2': {
    0: ["What should you have before calling", "Have the vendor, the service, the estimate and the ETA ready, so the team leader can decide in one call. The driver's description alone isn't enough to approve, you never hand out payment codes yourself, and an invoice only exists after the work."],
    1: ["Who may approve after-hours service", "The after-hours team leader approves, or the maintenance team leader if the first can't be reached. Agents don't approve spending, vendors don't approve their own work, and dispatch doesn't approve repairs."]
  },
  'afterhours.m4.l1': {
    0: ["Which reefer problem usually can't", "Loaded, frozen, unit shut down and box warming means the cargo is at risk now. An empty trailer, routine service next week or a display light on a unit that is holding temperature can wait."],
    1: ["Which reading tells you most about", "The trend tells you how much time you have: how fast the box is moving away from the set point. One reading can't show direction, and the model year or the distance to delivery don't show the risk."],
    2: ["To check the cargo, tell the driver", "False. Opening a sealed load can break the seal record and affect the claim, so it is the customer's and your team leader's decision, not the agent's."]
  },
  'afterhours.m4.l2': {
    0: ["A repair will finish at 04:30", "The 14-hour window ends at 05:00 whatever happens at the shop, so the driver rests after the repair and dispatch replans. Keeping going breaks the rules, a 30-minute break doesn't reset the window, and changing the log is a safety or compliance matter."],
    1: ["Where do you get the driver's exact", "The driver and their ELD have the real hours left. A guess from the trip, the vendor or the appointment time can't tell you."]
  },
  'afterhours.m5.l1': {
    0: ["What must a case note let", "A case note must let the next person act without calling you. Your opinion of the driver doesn't belong in it, payment codes never go in notes, and a list of every call buries what matters."],
    1: ["Which line is written as a fact", "Facts are what was said or seen, with a time: \"driver says smoke at 01:20; photo shows no flames\". \"Probably blown\", \"panicking\" and \"will likely find a big repair\" are guesses and opinions."],
    2: ["It is better to write the note at the end", "False. A note written during the call, with times, keeps the details. Written from memory at the end of the shift, the details that matter get lost."]
  },
  'afterhours.m5.l2': {
    0: ["What goes first in a morning handoff", "Start with the cases that have the earliest deadline or a load at risk. Closed cases need no action, alphabetical order ignores urgency, and the longest case isn't always the most urgent."],
    1: ["How should \"who picks it up\"", "Write a role or team, such as the day maintenance coordinator, so it doesn't depend on one person being in. Personal phone numbers stay out, \"whoever reads it first\" means nobody owns it, and a vendor doesn't pick up your case."],
    2: ["Repairs that waited for working hours", "True. Listing the vendor and the estimate lets the day team approve through EFS without calling anyone."]
  },

  /* ---------- Dispatch ---------- */
  'dispatch.m2.l3': {
    1: ["55 mph gusts are forecast", "High wind can blow over empty or light trailers. The loaded dry van, the flatbed of steel and the loaded reefer are heavy enough to be far less at risk."]
  },
  'dispatch.m3.l1': {
    1: ["How much financial security", "Property brokers must keep $75,000 in financial security, as a bond or trust fund, on file with FMCSA (49 CFR 387.307). $10,000 was the old amount, $250,000 isn't the rule, and it is federal, not set by each state."],
    2: ["When should a truck be dispatched", "Dispatch after the written rate confirmation matches what was agreed. A phone agreement can be remembered differently, and the driver's confirmation or the first check call come too late to fix the terms."],
    3: ["Checking whether the driver can reach", "True. If the driver can't reach pickup and delivery inside their hours, the load isn't possible, whatever it pays."]
  },
  'dispatch.m3.l2': {
    0: ["What is the best way to give a driver", "Give written instructions in a set order, then confirm the driver has read them and can make the times. Details by phone while driving are unsafe and get lost, a raw rate confirmation leaves the driver to work it out, and half the details now invites mistakes."],
    1: ["The receiver changes the delivery time", "Update the written instructions and the TMS and tell the driver now. Waiting for the next check call or an email wastes the time the driver needs, and drivers can't know about a change nobody passed on."],
    2: ["A driver's reply confirming they can make", "True. The reply shows the driver read and accepted the plan, which matters if the appointment is later missed or disputed."]
  },
  'dispatch.m3.l3': {
    0: ["Which time counts toward the 60/70", "All on-duty time counts toward 60/70 hours: driving, loading, fueling, inspections and waiting at the dock. Counting only driving, or leaving out fueling, overstates the hours a driver has."],
    1: ["What does a 34-hour restart do", "34 or more consecutive hours off duty restarts the 7- or 8-day count at zero. It doesn't add driving time, replace the daily 10-hour break or remove the 30-minute break."],
    2: ["A delay puts a driver's promised home", "Tell the driver early and offer options: home time is a promise. Saying nothing or waiting for them to ask breaks trust, and asking them to drive faster is unsafe."],
    3: ["A plan that only works if the driver", "False. A plan that needs a driver to break the rules may not be booked, even if the driver agrees. Pressure to break them is coercion (49 CFR 390.6)."]
  },

  /* ---------- Safety Beginner ---------- */
  'safety.m1.l1': {
    1: ["An inspector puts a truck out of service", "CVSA (the Commercial Vehicle Safety Alliance) writes the North American Standard Out-of-Service Criteria inspectors use. Carriers, brokers and state DMVs don't write it."],
    2: ["A dispatcher hears that a driver's license", "Tell safety now: whether a driver may drive is safety's decision, and a suspended license may mean he can't. Finishing the week, deciding yourself or moving him to local loads all let him keep driving before anyone qualified has checked."]
  },
  'safety.m1.l2': {
    0: ["A dispatcher asks whether a driver may", "Part 395 covers Hours of Service, including the 34-hour restart. Part 391 is driver qualification, 396 inspection and maintenance, and 382 drug and alcohol testing."],
    1: ["You need the exact wording of the rule", "Read the current official text on eCFR.gov; FMCSA guidance explains it. Forum posts, old handouts and sales brochures can be wrong or out of date."]
  },
  'safety.m2.l1': {
    0: ["An auditor asks for proof that a driver", "The driver qualification (DQ) file holds the proof (391.51): application, driving records, previous employer checks, road test, medical and annual reviews. Payroll, truck files and rate confirmations don't."],
    1: ["A driver was hired 13 months ago", "A new driving record (MVR) and review are due at least every 12 months (391.25). The road test, application and previous employer inquiry are done once, at hiring."],
    2: ["A driver left the company in January 2026", "The DQ file is kept while the driver works for the carrier and for three years after they leave: January 2029. One year, six months or five years don't match the rule."]
  },
  'safety.m2.l2': {
    0: ["An examiner gives a driver with high", "A certificate lasts up to 24 months, and examiners may give a shorter one to monitor a condition such as high blood pressure. Twelve months isn't the new maximum, the carrier doesn't set it, and a failed exam gives no certificate at all."],
    2: ["A driver's medical certificate expired", "An expired certificate means the driver isn't medically qualified, so they do no CMV work until re-certified. A booked exam or empty miles don't change that."]
  },
  'safety.m2.l3': {
    0: ["What is the 2026 FMCSA minimum random", "For 2026 the FMCSA minimum random rates are 50% of drivers for drugs and 10% for alcohol. 25% and 100% aren't the rate, and 10% is the alcohol rate."],
    2: ["A coworker asks why driver 309", "Testing is confidential: coworkers learn that it's a safety matter, not why. Explaining the random test, guessing he failed or sending them to the driver all share what they don't need to know."]
  },
  'safety.m3.l1': {
    0: ["A driver came on duty at 06:00", "The 14-hour window runs 14 hours from coming on duty: 06:00 + 14 = 20:00. Breaks don't extend it, and the 11-hour driving limit is a separate limit inside the window."],
    1: ["A log audit shows 2 hours of driving", "Driving the ELD records with nobody logged in is unassigned driving; it must be assigned to the right driver or explained. Personal conveyance, yard moves and split sleeper periods are things a logged-in driver records."],
    2: ["A dispatcher asks you to \"make the hours", "The plan must fit the hours, and logs must be true, so help replan. Logging driving or waiting as off duty is falsifying, a one-off exception is still a violation, and leaving it to the driver puts pressure on them."]
  },
  'safety.m3.l2': {
    0: ["Safety finds a log error", "The carrier proposes an edit and the driver accepts or rejects it: the driver certifies their own records. Safety, the ELD vendor and dispatch can't change a driver's log on their own."],
    1: ["A driver's ELD malfunctions on Monday", "The carrier must repair or replace a malfunctioning ELD within 8 days unless FMCSA grants more time (395.34). 24 hours is when the driver must tell the carrier; 30 days and the next annual are too late."]
  },
  'safety.m4.l1': {
    0: ["A driver writes \"left brake chamber", "Before the truck runs, the carrier repairs the defect or certifies that a repair isn't needed (396.11). Leaving it to the next pre-trip, just filing the report or initialing it again doesn't fix the brake."],
    1: ["How often does a CMV need a periodic", "At least every 12 months (396.17). 24 months is too long, a PM service isn't the periodic inspection unless a qualified inspector does it, and 6 months is a company choice, not the rule."],
    2: ["How long does the carrier keep a DVIR", "The DVIR with its repair certification is kept for three months (396.11). 14 months is the annual inspection report, 6 months the driver's logs, and 3 years the accident register."]
  },
  'safety.m4.l2': {
    0: ["An inspector checks a driver's license", "Level III is the driver-only inspection: license, medical, hours and paperwork. Level I is a full inspection of driver and vehicle, Level II a walk-around of both, and Level V a vehicle-only inspection without the driver present."],
    1: ["A truck is placed out of service for brakes", "An out-of-service truck may not move until the condition is fixed: repair it where it is or tow it. Driving slowly, using back roads or having the driver agree are all still driving it."],
    2: ["An inspection report lists a violation", "Safety challenges real errors through DataQs, with evidence. Arguing with the inspector by phone doesn't change the record, waiting leaves the error counting against you, and the company can't delete FMCSA data."]
  },
  'safety.m5.l1': {
    0: ["A driver calls: crash on the interstate", "Life safety comes first: make sure 911 is called. The police report number, who caused it and the insurer all come later."],
    2: ["A crash with a tow happens at 23:00", "Call safety on-call now: post-accident test limits are running (alcohol within 8 hours, drugs within 32). An email, waiting until 06:00 or the morning handoff can let the alcohol window close."]
  },
  'safety.m5.l2': {
    0: ["A coordinator finds a DVIR with the wrong", "Records are evidence: correct them by adding a dated correction and keeping the original. Overwriting or shredding destroys the original record, and leaving a known error isn't honest record-keeping."]
  },
  /* ---------- Maintenance Advanced ---------- */
  'advanced.m2.l1': {
    1: ["A code points to a DPF temperature sensor", "A code is a clue, not a diagnosis: the wiring, a connector or another part of the system can set the same code. Fitting the sensor or a DPF on a guess pays for parts that may not fix it, and clearing the code hides the problem without testing anything."]
  },
  'advanced.m2.l2': {
    2: ["The report says: \"Replace sensor, perform parked regen", "The plan is conditional, so the ETR is too: give one for the regen working and warn that plan B (DPF cleaning) takes longer. A fixed time ignores plan B, assuming the DPF comes off ignores plan A, and \"no ETR\" gives dispatch nothing to plan with."]
  },
  'advanced.m2.l3': {
    2: ["The shop says the DEF doser is fine but", "The path is engine → DOC → DPF → DEF dosing → SCR → stack. The catalyst after the DEF doser is the SCR. The DOC and DPF come before dosing, and the EGR cooler isn't in the exhaust path after the engine."]
  },
  'advanced.m3.l1': {
    1: ["An estimate shows 3.5 h labor at $185/h", "Labor is hours × rate: 3.5 × $185 = $647.50, so $740 is wrong and you query it. \"Normal range\" isn't a check, parts belong on their own lines, and asking for a discount doesn't fix the error."]
  },
  'advanced.m4.l1': {
    1: ["Shop A is 8 miles away but can't look", "Compare total downtime, not distance: Shop B starts in an hour, Shop A loses a day. A short tow isn't always cheaper once downtime counts, a driver waiting overnight is lost time too, and waiting for your own shop adds even more."]
  },
  'advanced.m4.l2': {
    1: ["Your preferred shop is 140 miles away", "A tow billed by hookup, mileage and hours can cost more over 140 miles than the $300 saved, plus the extra downtime. Compare the total. A discount doesn't win by itself, two moves pay for two tows, and the driver's trust isn't a cost comparison."]
  },
  'advanced.m4.l3': {
    2: ["At a fuel stop a driver hears a steady hiss", "A leaking tire is a safety risk: it overheats and can fail at speed. Keep the unit parked and send mobile tire service with the exact position. Airing up and driving on, continuing to the destination or a roadside swap by the driver all keep the risk on the road."],
    3: ["An inspection measures T-140's right steer", "U.S. minimums (393.75) are 4/32 in on steer tires and 2/32 in on all other positions. The steer tire at 3/32 is below its minimum; the trailer tire at 3/32 is legal. 4/32 everywhere or 2/32 everywhere both mix up the positions."],
    4: ["A trailer tire's DOT code ends in 0322", "The last four digits of the DOT code are the week, then the year: 03 = week 3, 22 = 2022. They aren't a month, and the year is the last two digits, not the first."]
  },
  'advanced.m5.l1': {
    1: ["A report shows T-120's downtime as", "Downtime is all the time the unit couldn't work, from breakdown to back in service: 08:00 to 20:00 is 12 hours, broken into stages. Technician hours, leaving out parts waits, or starting the clock at the shop all hide where time was lost."]
  },
  'advanced.m5.l2': {
    0: ["Dispatch asks for T-131's ETR", "Be honest about confidence and give dispatch something to plan with: no ETR until diagnosis at 13:00, plan for tomorrow at least. \"Probably this afternoon\" and \"end of day\" are guesses dispatch will plan on, and \"I can't say anything\" gives them nothing."],
    1: ["The shop's supplier quotes two days", "$140 for a courier that saves a day of downtime is worth it, and it is within your limit. Courier fees can be approved like other repair costs, driving a broken truck to fetch a part is unsafe, and waiting two days costs far more."],
    2: ["Diagnosis will take 3 hours and one part", "Run stages in parallel: check stock and order the very likely part while diagnosis runs. Waiting adds the part's lead time after diagnosis, skipping the road test cuts quality, and booking a pickup doesn't shorten the repair."]
  },
  'advanced.m6.l1': {
    0: ["To recover a loaded trailer, dispatch sends", "Deadhead miles are driven with no revenue load, so they are a cost. Customers don't pay for them, shops don't pay repower miles, and out-of-route miles are extra miles on a loaded trip."],
    2: ["At 05:30, a tractor due at a 07:00", "Tell dispatch now: at 05:30 they can still reschedule the pickup or send another truck. At 07:00 the pickup is already missed, at 10:00 it is far too late, and waiting to see if it slips more only shrinks their options."]
  },
  'advanced.m6.l2': {
    0: ["TR-640's axle is damaged and it can't move", "When the trailer can't move but the cargo and tractor are fine, move the cargo: a trailer swap (transload). A power swap needs a trailer that can move, waiting makes the load late, and towing a loaded trailer to delivery is costly and slow."],
    1: ["T-118's ETR is \"low confidence", "Low confidence means raise recovery options now, while dispatch still has trucks and time. A firm ETR tomorrow, waiting for the appointment to slip or for the customer to call all come after the options are gone."],
    2: ["Dispatch sends T-140 to take T-118's trailer", "The load moving doesn't end your case: arrange the trailer's release at the shop and T-118's own repair plan. A swap doesn't need a new driver, and the shop owes no refund for repair time."]
  },
  'advanced.m7.l2': {
    2: ["The board shows TR-415 overdue for PM", "Each board view is a to-do list: overdue with no case means you open one and book the PM with dispatch now. Waiting for a problem is how PMs become breakdowns, marking it out of service isn't your fix, and next month leaves it overdue longer."]
  },
  'advanced.m8.l1': {
    2: ["Comparing a PM-driven tractor with a reactive", "Road calls and tows come with failures, so they appear on the reactive side. Both trucks have PMs and planned repairs, tires and driver pay; those costs aren't what separates them."]
  },
  'advanced.m8.l2': {
    2: ["Downtime costs $800 a day. Shop A", "Add downtime to each price: Shop A is $1,200 + 3 × $800 = $3,600; Shop B is $1,550 with no extra days. Comparing prices alone, or adding only one day to each, misses most of Shop A's downtime."]
  },
  'advanced.m9.l1': {
    2: ["T-150 is still under engine warranty", "Ask first whether a non-OEM part affects the warranty: a voided engine warranty can cost far more than two days. Price, speed and discounts matter only once you know the warranty is safe."]
  },
  'advanced.m9.l2': {
    0: ["A shop uses 1 brake chamber a day", "Reorder point = daily usage × lead time + safety stock = 1 × 2 + 2 = 4. Safety stock alone (2) leaves nothing for the delivery days, 3 leaves out part of the safety stock, and 6 doubles the lead-time usage for no reason."]
  },

  /* ---------- Maintenance Expert ---------- */
  'expert.m1.l2': {
    0: ["T-101 is 8 years old", "Lifecycle thinking: maintenance cost per mile rises with age while resale value falls, so at some point keeping the truck costs more than replacing it. Costs don't level off, paying off the truck doesn't lower its repair costs, and value and cost are linked through age."]
  },
  'expert.m1.l3': {
    1: ["February budget $56,000, actual $63,900", "Variance = actual − budget = $7,900 over (actual is higher, so over, not under). Percent = $7,900 ÷ $56,000 (the budget) = 14.1%. Dividing by the actual gives 12.4%, and $63,900 is the actual, not the variance."],
    2: ["Planned miles are 1,200,000 at $0.17", "Baseline + known major repairs: 1,200,000 × $0.17 = $204,000, plus the $24,000 overhaul = $228,000. $204,000 leaves out the overhaul; $180,000 and $244,000 don't come from these numbers."]
  },
  'expert.m2.l1': {
    0: ["40 PMs were due last month", "PM compliance = PMs done on time ÷ PMs due = 34 ÷ 40 = 85%. Counting late PMs as done gives 95%, dividing by PMs done uses the wrong base, and late ÷ due measures the misses."],
    2: ["Your repeat-repair rate rose from 4%", "The repeat-repair rate measures the quality of diagnosis and repair, so a rise means faults aren't fixed the first time. Breakdowns stayed flat, so it isn't more road failures, and late PMs or high labor rates show up in other KPIs."]
  },
  'expert.m2.l2': {
    0: ["A fleet logged 60,000 operating hours", "MTBF = operating time ÷ number of failures = 60,000 ÷ 20 = 3,000 h. 1,200, 300 and 20 h come from dividing by the wrong number or using the failure count itself."],
    2: ["A unit had 1,000 available hours", "Availability = (available hours − downtime hours) ÷ available hours × 100 = 940 ÷ 1,000 = 94%. 6% is the downtime share, 60% confuses hours with percent, and 1.06 divides the wrong way."]
  },
  'expert.m4.l1': {
    0: ["A loaded reefer has a brake failure at 05:30", "Safety is first and non-negotiable: driver off the roadway and triangles out. Recovery, the estimate and the case log all matter, and they run in parallel once the driver and the road are safe."],
    1: ["During a complex breakdown, dispatch", "A predictable update rhythm (every 45 minutes or at milestones) stops the status calls so you can work the problem. Voicemail and \"wait for an email\" leave people blind, and sending them to the vendor splits the information."]
  },
  'expert.m4.l2': {
    1: ["Dispatch pushes to run a truck with a brake", "A brake defect is safety-critical, and safety-critical defects are never negotiable, even for 40 miles. Decline and offer fast safe options (mobile repair, a swap). Driving slowly, booking the repair after delivery or leaving it to the driver all move an unsafe truck."],
    2: ["A tractor breaks down mid-load and the ETR", "Send recovery options to dispatch now, with the repair plan: run recovery in parallel when confidence is low. Waiting for a firm ETR, a missed appointment or parts orders closes the options dispatch still has."]
  },
  'expert.m5.l1': {
    2: ["Vendor A did 40 jobs with 4 comebacks", "Compare rates, not counts: A is 4 ÷ 40 = 10%, B is 1 ÷ 5 = 20%, and B's 5 jobs are too few to be sure. Counting comebacks favors the vendor with fewer jobs, and \"at least one each\" ignores how many jobs each did."]
  },
  'expert.m5.l2': {
    0: ["Three of your last nine repairs at Dana's", "Good feedback is specific and factual, with a requested action and a follow-up: name the three units and agree steps. \"Quality has dropped\" gives nothing to act on, moving work quietly gives the shop no chance to fix it, and waiting allows a fourth comeback."],
    1: ["A shop's communication score rose", "Recognize good performance too: tell them and keep sharing the scorecard, which builds the relationship. Stopping reviews lets it slip back, demanding a lower rate punishes improvement, and silence wastes the chance to reinforce it."],
    2: ["A vendor's ETRs slipped on 5 of the last 8", "Vendor management runs set expectations, measure, review, address, then decide: share the data and agree a fix with a review date. Dropping them skips the steps, padding ETRs hides the problem, and complaining about staff isn't data."]
  },
  'expert.m6.l1': {
    1: ["An engine maker reviewing a claim asks", "Warrantors can ask for maintenance records, such as PM history, to check the claim. It doesn't mean the claim is refused or already paid, and sharing your own records with the warrantor is normal."],
    2: ["T-122 is due a brake valve replacement", "An open safety recall is repaired by an authorized dealer at no charge. Paying a shop to replace it wastes money and may leave the recall open, a recall isn't closed because the part still works, and waiting for failure risks a brake fault."]
  },
  'expert.m6.l2': {
    0: ["T-126 is back with a no-start four months", "A warranty request needs the original repair order (RO 7731), its date, the mileage then and now, and the current complaint, so the shop can match it to its warranty. A discount request, \"fix it quickly\" or a complaint give it nothing to check."],
    1: ["Leadership asks if warranty checks on every", "Warranty recovered ($18,400 in six months) shows what the checks are worth. Vendor counts, labor rates and repair counts don't measure money recovered."],
    2: ["A warranty claim is approved for $1,340", "Record the claim number, the amount and the date, with what was covered, so the recovery can be tracked and audited. A note without the reference, the amount alone or a thank-you email can't be traced later."]
  },
  'expert.m7.l1': {
    0: ["Your escalation lists the situation", "SBAR is Situation, Background, Assessment, Recommendation. Ending after the risks leaves out the R: what you propose and what you need from them, by when. Longer history, blame or a copy list don't replace it."],
    1: ["A senior manager asks you to release a truck", "Safety-critical is non-negotiable at any level: explain it and offer two fast alternatives. Releasing it, even with a note that you were overruled, moves an unsafe truck, and refusing with no options leaves the manager with nothing."],
    2: ["An upset dispatcher is shouting", "The order that works is facts, acknowledge the pressure, state the limits, then options. Options first skips the facts, limits first sounds like a wall, and promising what they want breaks the limits."]
  },
  'expert.m7.l2': {
    0: ["Dispatch doesn't report to you", "Influence without authority comes from reliability: accurate ETRs, clear messages and doing what you said. Job titles, copying managers or always agreeing don't earn trust."],
    1: ["Repair costs on one unit are climbing", "Bring the data, the options and your recommendation, so the fleet manager can decide. The problem alone hands them your work, a complaint isn't analysis, and raw invoices with no summary make them dig."],
    2: ["A unit-down update matters to dispatch now", "Match each message to its audience, channel and timing: dispatch gets the unit-down update now, the fleet manager gets the cost trend in the monthly review. Sending both to everyone, waiting for a weekly report or phoning about both gets one of them wrong."]
  },
  'expert.m8.l1': {
    0: ["One shop bay is free and four units are down", "Give scarce capacity to the unit with the most combined safety and operational impact. Call order, cheapest repair or nearest location ignore what each unit's downtime costs."],
    1: ["In a cold snap, nine units are down", "One shared status list, updated on a fixed cadence, gives everyone the same picture. Hourly emails make three lists, calls interrupt the people fixing trucks, and no tracking loses units."],
    2: ["Three calls: a driver stranded on a narrow", "Life safety first, then time-critical cargo, then the rest: the driver on the shoulder, then the reefer, then the lamp. Call order isn't a priority."]
  },
  'expert.m8.l2': {
    1: ["Dispatch wants an empty trailer with a lamp", "Life safety always comes before revenue and routine work: the driver in the unsafe location first. Dispatch's need for the trailer, splitting the vendor or the cheaper job don't outrank a person at risk."],
    2: ["Two shop bays are free and four units are down", "Keep bays for work that needs a lift, heavy tools or long labor. A single lamp is a light job a mobile technician can do on site; an internal engine fault, a transmission that won't shift and a full brake job need the bay."]
  },
  'expert.m8.l3': {
    0: ["After a cold snap, your manager schedules", "An after-action review is a short, blame-free debrief to improve the process for next time. It isn't to find who caused it, to record overtime or to show effort."],
    1: ["An AAR ends with \"we should prepare better", "An action with no owner and no date doesn't happen. Winter is in scope, AARs avoid blame, and who writes it matters less than who owns each action."],
    2: ["Which statement belongs under \"why it happened\"", "\"What happened\" is the timeline: the tow arrived late, units were stuck, the driver called at 02:10. \"Why\" is the cause behind it: nobody had checked that lane's tow list in a year."]
  },
  'expert.m9.l1': {
    0: ["Your team gets 400 telematics alerts a day", "Alert fatigue: so many low-value alerts that critical ones get missed. Tier them (act now, act today, plan, watch). Low oil pressure is an act-now alert, the alert wasn't late, and more alerts make it worse."],
    1: ["Telematics shows an active NOx sensor code", "Codes guide; technicians confirm. Check symptoms with the driver and route the truck to a shop for diagnosis. Ordering the sensor pays for a guess, clearing the code hides it, and waiting for a derate lets it get worse."],
    2: ["Telematics shows an aftertreatment fault", "The code tells you what kind of shop is needed: one with the software and skills for aftertreatment work. The nearest shop of any kind or a tire shop may not be able to fix it, and the code won't clear on its own while the fault is there."]
  },
  'expert.m9.l2': {
    1: ["You want a number that warns of road calls", "A leading indicator moves before the outcome: falling PM compliance warns that road calls will rise. Last month's road calls, tow costs and breakdowns per million miles are lagging: they report what already happened."],
    2: ["A coordinator tracks cases in email", "A CMMS (maintenance management system) brings cases, work orders, PMs, parts and costs into one place. It doesn't replace shops, driver conversations or telematics."]
  },
  /* ---------- After-Hours Advanced ---------- */
  'afhadvanced.m1.l1': {
    0: ["Three incidents are open. Which do you", "Work what gets worse fastest, starting with people and safety. Call order, load value or a quick close ignore that one case may be getting dangerous while you work another."],
    1: ["What does a running board add", "A running board has one line per open case with its next check time, so no case is forgotten on a busy night. It isn't a payroll record, a customer report, and payment codes never go on it."],
    2: ["Calling your team leader for help", "False. Asking early on a busy night is part of the job: it prevents missed cases. Waiting until cases slip is the real failure."]
  },
  'afhadvanced.m1.l2': {
    0: ["Your usual vendor is closed", "Start with your company's approved vendor list or road service network: those vendors are already checked and priced. A search result, a number on a sign or whoever answers fastest may be unvetted or a scam."],
    2: ["It is fine to give load details to a vendor", "False. Sounding professional proves nothing. Confirm the business through a number you looked up yourself before sharing load details."]
  },
  'afhadvanced.m2.l1': {
    0: ["When should safety hear about a crash", "Right away, once 911 is called and the driver is safe: reports and post-accident tests can have strict time limits. The morning handoff, waiting for a citation or the tow loses that time."],
    1: ["What should the driver avoid at the scene", "The driver gives facts to police and avoids admitting fault or arguing about blame; fault is decided later. Cooperating with police, taking photos when safe and calling the desk with changes are all things the driver should do."],
    2: ["The agent decides whether a post-accident", "False. Safety decides which tests apply. The agent's job is to make sure safety knows at once, while the time limits allow testing."]
  },
  'afhadvanced.m2.l2': {
    0: ["Why tell the tow company the load weight", "Weight and position decide the equipment: a loaded truck on its side may need a heavy-duty wrecker or a rotator. It isn't for a lower price, the customer or the police."],
    1: ["Police ordered a tow after a crash", "Record the tow company, where the truck and load are going, and the release contact: you need them to recover both and limit storage fees. The crash time and report number alone don't find the truck, the driver's opinion isn't a record, and the invoice comes too late."]
  },
  'afhadvanced.m3.l1': {
    0: ["Who decides to stop driving because", "The driver decides: they must use extreme caution in hazardous conditions and stop if it's unsafe (49 CFR 392.14). The desk, the customer and dispatch support that decision; they don't overrule it."],
    1: ["Where do you check for road closures", "Use official, current sources: state 511 services and DOT road maps. Driver chats are hearsay, the customer's website doesn't cover roads, and last week's weather is out of date."],
    2: ["If a delivery is important, the agent may", "False. Never pressure a driver to keep driving in dangerous conditions; the driver decides. Pressure can also be coercion (390.6)."]
  },
  'afhadvanced.m3.l2': {
    0: ["What makes a stranded driver a priority", "Safety and health come first: no safe place to rest, or extreme heat or cold in the cab, makes it a priority. A bad mood, routine service or a request for an earlier load don't."],
    1: ["What do you bring your team leader", "Bring decision-ready options with prices and distances; the leader approves. The problem alone hands them your work, you don't book and pay without approval, and card details are never shared."],
    2: ["If the choice is the driver's safety", "False. The driver comes first: they leave, you secure the truck as far as possible and tell security."]
  },
  'afhadvanced.m4.l1': {
    0: ["A caller at night asks where a loaded trailer", "Verify first by calling back on the number on file. Unit numbers are easy to learn, a few questions can be answered by a thief who studied the load, and texting the location to the calling number gives it to whoever is calling."],
    1: ["Someone calls at 01:00 to change a driver's", "Changes to contact or payment details are a classic fraud step. Don't change them at night; pass the request to the owner in working hours. Knowing a driver ID, an email or telling security later doesn't make a night change safe."],
    2: ["If nothing was shared, there is no need", "False. An attempt shows a load or unit is being targeted, and the risk for it tonight goes up. Report it even if you shared nothing."]
  },
  'afhadvanced.m4.l2': {
    0: ["A dropped, loaded trailer is moving", "Escalate at once: security on-call, and 911 with the location if asked or in doubt. Waiting gives thieves time, following it puts a driver in danger, and the customer email can come later."],
    1: ["A driver sounds unusually formal", "Those can be duress signs. Keep the call normal so you don't tip off anyone listening, end it, then escalate to security and 911. Asking directly could put him in danger, ignoring it misses a robbery, and a yard order may be heard."],
    2: ["A driver may follow a stolen trailer", "False. Nobody chases or follows: it can turn violent. Report the location and let police handle recovery."]
  },

  /* ---------- After-Hours Expert ---------- */
  'afhexpert.m1.l1': {
    0: ["Where does safety sit in the after-hours", "Safety sits above the cost trade-off: if people are at risk, you act. It isn't one cost among others, it doesn't depend on a low price, and it can't wait for the morning."],
    1: ["When is waiting the right decision", "Waiting is right when nothing is lost by waiting and morning brings a better price or a better diagnosis. A fixed amount alone, an unsure vendor or a driver's preference don't tell you the cost of waiting."],
    2: ["Recording the options and numbers", "True. Writing down the options and numbers shows the reasoning, not just the outcome, so the decision can be defended and reviewed later."]
  },
  'afhexpert.m1.l2': {
    0: ["What should a case note record about an EFS", "Record who issued it, when, for whom and how much, so it can be traced without exposing the code. The code itself never goes in a note, \"payment was handled\" can't be traced, and vendor bank details don't belong there."],
    1: ["Why should someone other than the issuer", "Separation of duties: the person who issues payment codes shouldn't also check them, so errors and misuse get caught. It isn't about workload, night shifts or a vendor rule."],
    2: ["A vendor asking by text to raise the amount", "False. A text can be fraud. Call the vendor on a known number, get a revised written estimate, and have the approver decide on the new amount."]
  },
  'afhexpert.m2.l1': {
    0: ["How do you know an on-call number works", "Test it: call it in a quiet moment. A number that was right last year, confirmed at hiring or never complained about can still be wrong tonight."],
    1: ["When should the escalation chain be checked", "Before every weekend and holiday, when rosters change most. Only when someone leaves, once a year, or after a missed escalation is too rare or too late."],
    2: ["A backup agent is only needed on holidays", "False. Every hour the office is closed needs a named agent and a named backup; agents are sick or busy on ordinary nights too."]
  },
  'afhexpert.m2.l2': {
    0: ["Who is an after-hours procedure written for", "Write it for the tired agent on the phone with a driver at 03:00: short, clear, usable under pressure. Auditors, vendors and new managers aren't the people using it on the call."],
    1: ["How do you know agents follow the procedure", "Check a few case notes and handoffs each week and give feedback. A yearly question is too rare, call counts don't show how calls were handled, and complaints come after the damage."],
    2: ["A procedure should state what the agent may do", "True. Clear authority prevents both delay (an agent unsure what they may do) and overreach (an agent deciding what should be escalated)."]
  },
  'afhexpert.m3.l1': {
    0: ["What is the aim of an after-hours incident review", "A blameless review fixes the system so it doesn't happen again. Blame makes people hide mistakes, and bonuses or customer satisfaction aren't the aim."],
    1: ["Which is a strong fix for a missed escalation", "System-level changes, like a decision guide and a tested backup chain, help every agent on every night. Telling one agent to be careful, a file warning or a reminder email change little."],
    2: ["Each action from a review needs an owner", "True. An action with no owner belongs to nobody, and one with no date never comes due. Give each action a named owner and a date, and check them at the next review."]
  },
  'afhexpert.m3.l2': {
    0: ["Why should agents NOT be judged on low", "Measures change behavior: judged on low escalation counts, agents would escalate less, even when they should. Counting is easy, leaders don't want more calls for their own sake, and escalations aren't free; the risk is the missed one."],
    1: ["How often should trends be reviewed", "Look regularly, for example monthly: one bad night is a review, a trend is a procedure, training or staffing question. After every call is too soon to see a trend, after a big loss is too late, and once a year is too rare."],
    2: ["A measure should be clearly defined before", "True. If a measure isn't defined first, numbers from different months or agents can't be compared."]
  },

  /* ---------- Dispatch Expert ---------- */
  'dspexpert.m1.l1': {
    0: ["How should board size be set", "Set board size from the work: messages, exceptions and the type of freight. The same number for everyone, seniority or what fits on a screen ignore how much work each truck creates."],
    1: ["What is a main weakness of the driver manager", "In the driver manager model, each dispatcher owns a group of drivers end to end: strong relationships, but uneven workload and gaps when that dispatcher is out. Relationships are its strength, and it doesn't need more trucks or over-serve customers."],
    2: ["Every board should have a named backup", "True. A named backup who knows the board (drivers, loads, customer rules) can take over when the dispatcher is out, sick or overloaded. Without one, loads and drivers are left without anyone to call."]
  },
  'dspexpert.m1.l2': {
    0: ["Who decides that a driver should stop", "The driver decides to stop in unsafe weather; the floor supports it and replans. Dispatch, the lead and the customer can't overrule that decision for a delivery time."],
    1: ["What makes escalation work on a dispatch floor", "Escalation works with a simple rule, a named lead on each shift and no blame for escalating in doubt. Waiting until a load fails is too late, sending everything to the operations manager jams them, and deciding everything alone removes the check."],
    2: ["Dispatch may approve repair spending when", "False. Repair spending is a maintenance decision, even when a driver is waiting. Dispatch passes the facts to maintenance."]
  },
  'dspexpert.m2.l1': {
    0: ["How do you make load assignment visibly fair", "Fairness needs clear rules, a record of choices that aren't obvious, and checking miles and pay across drivers so drivers can see it. Seniority, first-come picks or a fixed rotation that ignores hours and location all look unfair to someone."],
    1: ["A dispatcher threatens a driver with worse loads", "Threatening worse loads to make a driver break the hours rules is coercion, prohibited by 49 CFR 390.6: stop it and report it. It isn't normal pressure, a customer need doesn't excuse it, and it isn't a pay dispute."],
    2: ["In a driver dispute, check load history", "True. Check the facts first, load history, messages and what was promised, before deciding."]
  },
  'dspexpert.m2.l2': {
    0: ["What is the first step in setting up the floor", "Name one person in charge of the floor for the day, so decisions don't conflict. Customer calls come next with a plan, cancelling loads is rarely needed, and waiting for systems or weather wastes the day."],
    1: ["Why write everything down on paper during", "During an outage, paper keeps actions and times so they can be entered when systems return: billing, claims and the next shift need the record. It isn't for insurers, speed or driver signatures."],
    2: ["On a storm day the floor should plan", "True. Drivers decide to stop in hazardous conditions, so plan for it: tell customers early and protect drivers' hours and parking."]
  },
  'dspexpert.m3.l1': {
    0: ["What is the aim of a load review", "Find the system cause and change it, so the next person doesn't face the same problem. Deciding who pays, writing a customer report or grading the dispatcher aren't the aim."],
    1: ["Why review some good saves too", "Good saves show what works and are easier to learn from, so good practice spreads. Balancing numbers, customer requests or bonuses aren't the reason."],
    2: ["Each action from a load review needs", "True. An action with no owner belongs to nobody, and one with no date never comes due. Give each action from a load review a named owner and a date, and check them at the next review."]
  },
  'dspexpert.m3.l2': {
    0: ["What does standard work do for dispatchers", "Standard work settles common tasks so attention is free for the hard parts; judgment stays for the rest. It doesn't remove judgment, replace training or replace the TMS."],
    1: ["When should a new dispatcher move to the next", "Move to the next step when the work shows they are ready. A fixed date ignores how they're doing, staff shortages rush them, and asking isn't evidence."],
    2: ["Standards should be dated, owned and reviewed", "True. Date each standard, name an owner and review it after incidents and changes, or it goes out of date."]
  },
  /* ---------- Operations Advanced ---------- */
  'opsadvanced.m1.l1': {
    2: ["Your plan has a driver finishing 30 minutes", "Plan inside the limits and re-plan when it doesn't fit: reschedule, relay or move the pickup. Driving faster is unsafe, there is no 30-minute tolerance on the 14-hour window, and logging it differently doesn't make it legal."]
  },
  'opsadvanced.m1.l2': {
    0: ["A truck waited 4 hours with 2 hours free", "Detention is usually denied when the broker wasn't told before free time ended and there are no signed in/out times. A lumper fee is a different charge, arriving early isn't the usual reason, and there is no 6-hour rule."],
    1: ["Your truck reaches the shipper and the broker", "TONU (truck ordered, not used) covers a load cancelled after the truck was dispatched. Detention is for waiting at a load that happens, layover for an overnight delay, and lumper for paid unloading help."],
    2: ["A receiver pushes delivery to tomorrow", "Layover usually needs advance approval: get the broker's approval and terms in writing now. Billing it later without asking invites a dispute, the receiver causing it is the reason to claim it, and drivers don't collect cash from receivers."]
  },
  'opsadvanced.m1.l3': {
    0: ["A driver wants to run a produce load in cycle", "Setpoint, mode (continuous or cycle) and pre-cool come from the shipper's instructions, so it runs continuous at 34°F. Cycle mode lets the temperature swing, and neither the driver nor dispatch can change the shipper's instructions to save fuel."],
    1: ["A flatbed driver asks how many straps", "The number of tiedowns is set by federal cargo securement rules, based on the cargo's weight and length. Experience, the rate con or the straps on hand don't decide it."]
  },
  'opsadvanced.m2.l1': {
    0: ["A shipper files a claim for two crushed pallets", "Claims are won on records made the same day: a clean BOL at pickup, photos and the exceptions noted at delivery. Memory isn't evidence, a clean delivery receipt with no exceptions works against the carrier here, and an insurance certificate doesn't prove what happened."]
  },
  'opsadvanced.m2.l2': {
    0: ["A truck broke down overnight with a load due", "A useful update is early and specific: load number, cause, new ETA and a proposed solution. \"We'll update you\" has no ETA or plan, an after-hours voicemail with no ETA gives nothing to act on, and the shop's name and estimate don't tell the broker when the load arrives."],
    1: ["At 11:00 your driver is 90 minutes behind", "Tell the broker now, while there is time to move the appointment. At 14:30 it's too late to rebook, after delivery is far too late, and hearing it from the receiver first loses trust."],
    2: ["You told a broker about a delay by phone", "A written update, in the load record or by email, is a record you can show in a detention or claim dispute. Another call leaves no more proof, a driver call isn't recorded, and one update at delivery is too late."]
  },
  'opsadvanced.m2.l3': {
    1: ["Load A pays $1,800 for 620 total miles", "Revenue per total mile: $1,800 ÷ 620 = $2.90 for A; $2,000 ÷ 800 = $2.50 for B. B pays more in total, but less for each mile driven, so A pays more per mile."],
    2: ["A rate con offers 4 hours free time and no TONU", "Negotiate before you accept: once you accept, the rate con's terms apply to the load. After a delay or at invoicing it's too late, and rate con terms can be negotiated beforehand."]
  },
  'opsadvanced.m3.l1': {
    0: ["A truck ran 2,000 loaded and 500 empty miles", "Empty mile % = empty miles ÷ total miles = 500 ÷ 2,500 = 20%. 25% divides by loaded miles only, 80% is the loaded share, and 4% isn't a ratio of these miles."],
    1: ["Two trucks earn $3.10 per loaded mile", "Revenue per total mile counts the empty miles too, so it shows which truck really earns more. Revenue per loaded mile is the same for both, and on-time rate and load counts don't measure empty miles."]
  },
  'opsadvanced.m4.l1': {
    0: ["A customer offers drop-and-hook instead", "With drop-and-hook the driver drops one trailer and hooks one that is already loaded, saving the hours a live load costs. Waiting at the dock is live loading, drivers don't unload in either, and the tractor stays the same."],
    2: ["A customer pool should hold 12 trailers", "Count pools regularly against GPS and yard checks, and record every move, so a missing trailer shows up within days. Relying on the customer, adding trailers or checking only at renewal lets losses grow unseen."]
  },
  'opsadvanced.m4.l2': {
    0: ["A team runs 1,400 miles. How are their hours", "Each team driver keeps their own log and has their own limits. There is no shared log, one driver can't log for the other, and teams have the same daily limits per driver."],
    1: ["A driver wants to split the 10-hour break", "Under 395.1(g) the split needs one period of at least 7 hours in the sleeper berth and another of at least 2 hours, together at least 10. 5 + 5 and 4 + 6 don't include a 7-hour sleeper period, and 6 + 2 is too short."],
    2: ["Two relay drivers meet at a truck stop", "Check and record the seal together at every swap, so custody of the load stays clear. Rushing skips it, breaking the seal ruins the record, and leaving it to the receiver loses who had the load when."]
  },
  'opsadvanced.m4.l3': {
    1: ["A load needs placards. What must the driver", "A placarded hazmat load needs a driver with a CDL and a hazmat endorsement. A tanker endorsement is for tank vehicles, years of experience aren't the requirement, and dispatch can't approve it."],
    2: ["A hazmat load is leaking after a minor crash", "Move away and upwind if it's safe, call 911, then tell safety. Trying to stop the leak, driving the leaking truck or staying in the cab next to it exposes the driver to the hazard."]
  },
  'opsadvanced.m4.l4': {
    0: ["An excavator load is 9 feet wide", "The federal width limit is 8 ft 6 in (102 inches), so 9 feet needs permits. 8 ft and 10 ft aren't the limit, and construction equipment within the limits needs no permit just for what it is."],
    1: ["An oversize load crosses three states", "Each state on the route issues its own permit. There is no single federal permit, and the loading state or the broker can't permit travel in other states."],
    2: ["A driver on a permitted oversize load wants", "The permit sets the route, travel times and escorts. Leaving the permitted route, even for a highway or to save time, breaks the permit and may hit low bridges or weight limits."]
  },
  'opsadvanced.m5.l1': {
    0: ["A northbound load is booked into Canada", "The importer's customs broker usually files the import entry. The driver presents documents at the border, dispatch doesn't file entries, and the shipper's sales team isn't involved in customs."],
    1: ["The electronic manifest wasn't sent before", "Customs needs the electronic manifest before the truck arrives, so without it the truck is held. It can't be filed at the booth on arrival, and the load isn't simply fined and released or sent back automatically."]
  },
  'opsadvanced.m5.l2': {
    0: ["A tractor breaks down with a loaded trailer", "A repower sends another tractor for the same trailer, so it fits when the tractor or the driver can't continue. Damaged freight needs a transload, a flat trailer tire needs tire service, and an early load needs no recovery."],
    1: ["Freight is moved from a damaged trailer", "Record custody at every handover: old and new seal numbers, photos, piece count, time and place. Trailer numbers and names alone, the new seal only or a repair estimate don't show the freight was all moved intact."],
    2: ["A recovery cost $1,800. The broker says", "Who pays depends on the contract and the cause, so record both and let the contract decide. Neither side always pays, and booking the recovery doesn't make you liable for it."]
  },
  'opsadvanced.m5.l3': {
    0: ["Billing finds a load invoiced at the wrong", "Fix it at the source, the load record, and tell whoever entered it so it doesn't repeat. Fixing only the invoice, a billing spreadsheet or a later credit leaves the wrong data in the system."],
    1: ["A broker refused detention for a 5-hour wait", "Arrival and departure times in the TMS prove how long the truck waited. A phone log, total miles or the rate don't show time on site."],
    2: ["A booker enters the wrong customer on a load", "Each stage relies on data from the one before, so a wrong customer can travel all the way to the invoice and show up weeks later. The TMS can't know the customer is wrong, billing works from the load record, and the driver doesn't see who is billed."]
  },
  'opsadvanced.m5.l4': {
    0: ["A customer's load arrived a day late", "Customers judge you less on the miss than on how you handle it: fast, honest, with facts and a plan. Arguing about fault, discounts or your on-time record don't repair the trust."],
    1: ["An upset customer asks the dispatcher for a credit", "Credits and discounts are a manager's decision. The dispatcher passes the request on, the driver has no say in billing, and the broker doesn't decide your company's credits."]
  },
  'opsadvanced.m6.l1': {
    0: ["A board of 18 trucks: what should rise", "Work the exceptions: late ETAs, empty trucks with no next load, low hours and open issues; on-plan trucks get scheduled checks. Name order, rate or how often a driver calls don't show which truck needs you."],
    1: ["Why block time for planning", "Blocked planning time gets tomorrow's loads planned before they become tomorrow's crisis; a dispatcher who only reacts never gets ahead. It isn't about quiet, driver call times or longer breaks."],
    2: ["When a truck moves to another dispatcher", "True. Home time and other agreements with the driver are part of the handoff; a promise the new dispatcher doesn't know about gets broken."]
  },
  'opsadvanced.m6.l2': {
    0: ["Why compare loads on revenue per total mile", "Empty miles to the pickup cost fuel, hours and wear but earn nothing, so revenue per total mile shows what a load really pays. Brokers quote other ways, it doesn't inflate reports, and customers don't ask for it on invoices."],
    1: ["What is a backhaul", "A backhaul brings the truck back toward where you need it, cutting empty miles to your network or the driver's home. It isn't about axles, refused freight or a return fee."],
    2: ["Load A pays $1,500 with 180 empty", "Revenue per total mile = $1,500 ÷ (180 + 500) = $2.21. $3.00 uses loaded miles only, $2.50 and $8.33 come from dividing by the wrong mileage."],
    3: ["The driver's hours and home time come before", "True. A plan that looks good on paper but breaks the driver's hours or week is a bad plan."]
  },
  'opsadvanced.m6.l3': {
    0: ["Why use templates for dispatch messages", "Templates are faster to write, easier to read and leave out fewer fields. Contracts don't usually require them, they don't replace calls when something is urgent, and the TMS stores any message."],
    1: ["Where should load communication be kept", "Keep it in the load record or company messaging, so others can follow it and billing and claims can use it. A personal phone, a desk notebook or the driver's own messages can't be found by the team."],
    2: ["Drivers should read and answer dispatch messages", "True. Reading or typing messages while driving takes the driver's eyes off the road, and texting while driving a CMV is banned under 49 CFR 392.80. Drivers reply when safely stopped; if something can't wait, dispatch calls."]
  },
  /* ---------- Operations Expert ---------- */
  'opsexpert.m1.l1': {
    2: ["Costs were $20,500 for 10,000 total miles", "Cost per mile = total costs ÷ total miles, empty miles included: $20,500 ÷ 10,000 = $2.05. $2.41 divides by loaded miles only, $1.74 multiplies instead, and the cost isn't spread over loaded miles."]
  },
  'opsexpert.m1.l2': {
    0: ["A customer asks how your fuel surcharge", "Fuel surcharge programs commonly follow the EIA (U.S. Energy Information Administration) weekly on-highway diesel price, a public index both sides can check. Your own pump prices, broker rates or crude oil prices aren't what the program is tied to."],
    1: ["A Chicago–Miami lane is priced on loaded miles", "Lane price = (loaded + empty miles) × cost per mile + margin. The 300 empty miles cost fuel, hours and wear on every trip, so a price on loaded miles alone loses money. Customers don't pay empty miles, and the other options aren't how lanes are priced."],
    2: ["Your contract freight runs heavy southbound", "Contract freight covers the core lanes; spot freight fills the gaps and backhauls around them, here the light northbound side. Replacing contract with spot adds risk, ignoring spot leaves trucks empty, and spot doesn't set contract rates."]
  },
  'opsexpert.m1.l3': {
    0: ["A fleet runs Atlanta to Chicago loaded", "The backhaul is the return direction, usually with less freight. The headhaul is the busy outbound leg, a relay is a driver handoff, and deadhead means running empty, not the name of a leg."],
    1: ["Drivers ask for the most predictable home time", "Dedicated routes for one customer repeat, so home time is predictable. One-way irregular, spot and long-haul freight go wherever the loads are."],
    2: ["Chicago–Atlanta runs mostly empty", "Triangle routing turns the empty return into loaded legs: Chicago–Nashville–Atlanta runs loaded all the way. It cuts empty miles rather than adding them, and it isn't about fewer loads or more nights out."]
  },
  'opsexpert.m2.l1': {
    0: ["Brokers report fewer trucks on the road during", "During inspection blitzes like CVSA International Roadcheck some drivers stay off the road, so capacity often tightens. Highways don't close, carriers aren't ordered to park, and fuel prices don't follow the blitz."],
    1: ["Your fleet finds trucks in the shop every November", "Move PMs and planned repairs out of peaks, with maintenance: September and October, before November. During peak takes trucks off the road when they're most needed, January is too late, and waiting for breakdowns is the worst option."],
    2: ["You're building a peak forecast", "Start from last year's volumes by customer and lane, then adjust for what you know has changed. Doubling this month, a market-wide broker estimate or your truck count aren't your customers' volumes."]
  },
  'opsexpert.m2.l2': {
    0: ["Exit interviews show drivers leaving within six months", "Many reasons drivers leave are operational, and unpredictable home time is one operations can fix directly through planning. Pay scales and benefits are set by HR, and distance to the terminal isn't something operations changes."],
    1: ["A driver says they're too tired to take a load", "Fatigue is the driver's call, even inside legal hours: a driver too tired to drive safely must not drive. Dispatch re-plans; the dispatcher, broker and fleet manager can't overrule it."],
    2: ["Turnover on one dispatcher's board is twice", "Tracking turnover by dispatcher shows where operations may be part of the cause, such as home time or communication on that board. Blaming the drivers, moving the board without looking, or calling it random skips finding out why."]
  },
  'opsexpert.m2.l3': {
    0: ["A new broker offers a load $1.00 a mile over market", "Fake brokers often have contact details that don't match FMCSA records, rates well above market and pressure to move fast: check the record and call the number on file. Email rate cons, early pickups and well-known load boards are normal."],
    1: ["A new customer asks to be set up today with net-30", "New partners and payment changes need checks (authority, references, credit) and a second approver. One sales rep's approval is a single point of failure, and a card on file or a signed agreement doesn't prove who they are."]
  },
  'opsexpert.m3.l1': {
    0: ["The quarter's operating ratio came in at 103%", "Operating ratio = operating expenses ÷ revenue. At 103%, costs were higher than revenue: an operating loss. It isn't a margin, revenue growth or miles."],
    1: ["Fourteen trucks sat without drivers all quarter", "A truck without a driver earns nothing but still costs money, so revenue per truck per week falls. Revenue per loaded mile, on-time rate and empty mile % only measure the trucks that run."],
    2: ["Fleet A's operating ratio is 92%; Fleet B's", "A lower operating ratio means less cost per dollar of revenue, so Fleet A at 92% is more profitable. They aren't equal, and operating ratio is designed to compare fleets of different sizes."]
  },
  'opsexpert.m3.l2': {
    2: ["Maintenance calls a truck \"1127\"", "Use the same unit number in every system so data can be matched between them. Translating, letting each team choose or labeling the truck keeps two numbers and errors."]
  },
  'opsexpert.m4.l1': {
    0: ["A large shipper sends you an RFP", "An RFP (request for proposal) asks carriers to bid on the shipper's lanes. A fleet list or insurance proof may be part of it, but they aren't what it asks for, and it isn't a refund request."],
    1: ["A lane you won leaves each truck 300 miles", "The bid priced the loaded miles but left out the empty miles to reload, so the real cost came in higher. Fuel surcharge, driver speed and late payment don't explain a gap that size on every trip."],
    2: ["A shipper offers 200 loads a month at a rate below", "If each load is below cost, more volume loses more money. Bid for network fit and margin: volume below cost doesn't pay off over time, next year's increase may not happen, and keeping trucks moving at a loss is still a loss."]
  },
  'opsexpert.m4.l2': {
    0: ["A dedicated account grows to 40% of revenue", "The main risk of dedicated work is customer concentration: if one account is 40% of revenue, losing it hurts badly. Dedicated work usually gives predictable home time, few empty miles and good retention."],
    1: ["A carrier starts brokering loads to other carriers", "Brokerage trades control for flexibility: you rely on other carriers' service, and carrier fraud is a real risk, so vet carriers. Fuel, driver turnover and trailer counts in your own fleet aren't its main risks."],
    2: ["A fleet runs dedicated, one-way and brokerage", "Mixing models needs clear rules on which freight gets which trucks. Case-by-case decisions keep the fights going, dropping models loses their value, and highest-pay-first breaks dedicated commitments."]
  },
  'opsexpert.m4.l3': {
    0: ["Your truck rear-ends a car and injures", "Auto liability pays for injury and damage to others. Cargo insurance covers the freight, physical damage covers your own truck, and workers' comp covers your own employees."],
    1: ["A receiver files a $38,000 interstate cargo damage", "The Carmack Amendment generally makes carriers liable for loss or damage to interstate freight; documents are the defense. Hours rules, CSA and the ELD rule are safety rules, not cargo liability."],
    2: ["Leadership asks why insurance premiums rose", "Operations' plans and practices drive many claims (rushed schedules, fatigue, poor documentation), and claims drive premiums. Premiums aren't only market-set, operations affects auto liability too, and it isn't only safety's issue."]
  },
  'opsexpert.m4.l4': {
    0: ["A budget assumed 100 trucks but revenue came in", "Trucks only earn with drivers, so budgets use seated trucks based on actual driver numbers. Counting owned trucks overstates revenue; fuel price, miles per truck or surcharge revenue wouldn't explain a 12% shortfall alone."],
    1: ["Your manager asks for next quarter's revenue", "Give a range with plans for the high and the low end, because forecasts are uncertain. A single number hides the risk, and last quarter's number or the budget aren't forecasts."],
    2: ["Revenue was $180,000 under budget", "Explain variances in operational terms leaders can act on: twelve trucks had no drivers, so fewer loads ran. \"Lower than expected\" restates the number, \"a softer market\" is vague, and costs don't explain revenue."]
  },
  'opsexpert.m5.l1': {
    1: ["After a compliance review, which rating could FMCSA", "FMCSA safety ratings are Satisfactory, Conditional and Unsatisfactory. Probationary, Provisional and Acceptable aren't ratings."],
    2: ["A roadside inspection in your record lists a truck", "Incorrect records on FMCSA systems are challenged through DataQs, with evidence such as the bill of sale. Waiting leaves it counting against you, a trooper can't delete it, and records can be corrected."]
  },
  'opsexpert.m5.l2': {
    0: ["A fleet thinks it needs 60 more trailers", "Check trailer dwell at customers first: in the lesson, dwell found 85 trailers idle 7+ days, more than enough to avoid buying. Tractor miles, trailer repair costs and driver turnover don't show idle trailers."],
    1: ["A tractor is seven years old and its repair costs", "Replace on cost and reliability: when keeping it costs more than replacing it, counting resale. A set age ignores the truck's real costs, a driver's wish isn't the test, and waiting for a failed inspection risks a breakdown."],
    2: ["A fleet moves from live loading to drop-and-hook", "Drop-and-hook leaves trailers waiting at customers, so the fleet needs more trailers per tractor, not fewer or the same."]
  },
  'opsexpert.m5.l3': {
    0: ["You're sizing boards. Which freight usually needs", "Size boards by freight complexity: regional freight with many stops creates more messages and exceptions, so each dispatcher can handle fewer trucks. Long-haul one-stop, dedicated repeat and drop-and-hook freight is simpler per truck."],
    1: ["You're reviewing a dispatcher's work", "Outcomes say the most: driver feedback, service, home time, safety and accuracy. Calls handled, desk hours and messages sent measure activity, not results."]
  },
  'opsexpert.m5.l4': {
    0: ["A vendor demo of a load optimizer impresses", "Define the problem and how you'll measure success first, then judge the tool against it. Rushing to lock in demo pricing, picking the most features or buying first and training later all skip whether it solves your problem."],
    1: ["You're signing with a new TMS vendor", "Data export rights let you take your data with you if you leave. Discounts, seats and training matter while you stay, but don't protect you when you go."]
  },
  'opsexpert.m5.l5': {
    0: ["A fleet's fuel use rises every winter", "Idling the engine for heat burns fuel; fuel-fired cab heaters keep drivers warm with far less. Higher speeds use more fuel, low tire pressure is unsafe and wastes fuel, and a cheaper supplier doesn't cut the gallons burned."],
    1: ["Driver A gets 6.1 MPG on flat regional lanes", "Compare drivers against others on similar lanes, loads and terrain: mountains lower MPG for anyone. A direct comparison blames B for the terrain, and truck age or miles alone don't make it fair."],
    2: ["A fuel bonus pays for top MPG. Drivers start", "Coasting in neutral downhill is unsafe, so change the program so it can't reward it. Keeping or raising the bonus rewards the unsafe habit, and coasting on short hills is still unsafe."]
  },
  /* ---------- Safety Advanced ---------- */
  'safadvanced.m1.l1': {
    0: ["A car is towed after a crash and our driver", "Under 382.303 a crash with disabling damage needing a tow, plus a citation to our driver, requires both tests. No injury doesn't remove the test, police don't decide it, and the rule covers drugs as well as alcohol."],
    1: ["A citation arrives 14 hours after a crash", "Alcohol attempts stop at 8 hours, so record why no alcohol test was done; drugs can still be tested up to 32 hours. The 8-hour limit is for alcohol only, so the drug test still happens."],
    2: ["An alcohol test was done 3 hours after a crash", "If the alcohol test isn't done within 2 hours, the file must record why. Being inside 8 hours doesn't remove that record, a second test isn't required, and a fault statement isn't part of testing."]
  },
  'safadvanced.m1.l2': {
    0: ["An auditor asks for the accident register", "The accident register is kept for three years after each accident (390.15). One year or six months is too short, and five years isn't the rule."],
    1: ["A lawsuit is likely after a crash", "Preserve all of it: when a lawsuit is likely, nothing is deleted and a legal hold may follow. Keeping only helpful clips or deleting on the usual schedule can be treated as destroying evidence, and you don't send it to the other side's insurer yourself."],
    2: ["Where are post-accident test results kept", "Testing records are confidential and kept separately under Part 382. The crash file, the DQ file and the accident register are seen by more people and must not hold test results."]
  },
  'safadvanced.m1.l3': {
    2: ["What most often decides a CPDP request", "Evidence decides it: the police report, photos and video showing the crash wasn't preventable. Check the crash type is eligible first. Company age, driver experience and fleet size aren't evidence."]
  },
  'safadvanced.m2.l1': {
    0: ["A pool averaged 120 drivers in 2026", "The minimum is 50% of the average pool for drugs: 120 × 50% = 60. 12 is the 10% alcohol rate, 120 is everyone, and 30 is 25%."],
    1: ["A driver tested in March is selected again", "Every driver has the same chance at each selection, so a driver picked again is tested again. Skipping him, picking someone else or delaying breaks random selection."],
    2: ["A selected driver is mid-load 30 minutes", "Once notified, a selected driver goes to the collection site promptly, so send him now and replan the load. Waiting until Friday, picking another driver or testing at home time breaks the program."]
  },
  'safadvanced.m2.l2': {
    0: ["A dispatcher hears a rumour that a driver", "A reasonable suspicion test needs specific, current observations of the driver's appearance, behavior, speech or body odor by a supervisor trained for it. A rumour, even repeated, isn't an observation, and a random test can't be used to target someone."],
    1: ["A driver leaves the collection site before", "Leaving before the test is complete is a refusal, treated like a positive result. It isn't a missed test to reschedule, a negative, or something the driver can explain away."],
    2: ["How much training does a supervisor need", "Supervisors who make reasonable suspicion decisions need 60 minutes of training on drugs and 60 on alcohol (382.603). 30 minutes total, an online quiz or driving experience don't meet it."]
  },
  'safadvanced.m2.l3': {
    0: ["A driver's drug test is verified positive", "He is removed from safety-sensitive work at once. Finishing the load, waiting for the Clearinghouse or asking the SAP all let him keep driving after a violation."],
    1: ["What is the minimum follow-up testing in the first", "The SAP sets follow-up testing of at least 6 tests in the first 12 months, and it can continue for up to 5 years. 2 and 4 are too few, and 12 isn't the minimum."],
    2: ["Must a carrier rehire a driver who completed", "No: the rules control safety-sensitive work, not hiring. Whether to rehire is company policy. The law doesn't require rehiring, and after return-to-duty he may drive again."]
  },
  'safadvanced.m3.l1': {
    0: ["An inspection finds a driver using a hand-held phone", "Phone use while driving is a driving behavior, so it feeds the Unsafe Driving BASIC. Driver Fitness is licenses and medical, HOS Compliance is logs and hours, and the Crash Indicator is built from crash history."],
    1: ["How many months of data does the SMS use", "SMS uses 24 months of data, with recent events weighted more. 12 and 6 months are too short, and 36 isn't the window."]
  },
  'safadvanced.m3.l2': {
    0: ["A driver's citation from an inspection was dismissed", "File a DataQs request with the court record attached. The record won't update on its own, the inspector can't delete it by phone, and your own files don't change FMCSA's data."],
    1: ["How often should safety review the carrier's SMS", "Monthly reviews catch errors and trends while they can still be fixed. Yearly, after audits or when asked is too late."],
    2: ["What makes a DataQs request most likely to succeed", "State the error, what the record should say, and attach proof. A long letter without documents, repeated filings or political pressure don't prove an error."]
  },
  'safadvanced.m3.l3': {
    0: ["A property carrier gets a proposed Unsatisfactory", "A proposed Unsatisfactory rating becomes final on day 61 after the notice for property carriers; day 46 applies to hazmat and passenger carriers. It isn't immediate, and it doesn't wait for another audit."],
    1: ["Investigators find the carrier has no drug and alcohol", "Having no drug and alcohol program is an acute violation: one instance is enough. Critical violations show a pattern across records, and minor or advisory aren't the category."],
    2: ["A carrier fixed the problems behind a Conditional", "A carrier can ask FMCSA for a rating change at any time, with evidence of the fixes (385.17). Ratings don't expire after 5 years, DataQs is for data errors, not ratings, and waiting for an investigation leaves the rating in place."]
  },
  'safadvanced.m4.l1': {
    0: ["A new carrier received its DOT number in March", "Property carriers get their new entrant safety audit within 12 months; the monitoring period lasts 18 months. 6, 18 and 24 months aren't the audit deadline."],
    1: ["Which finding causes a new entrant to fail", "Having no drug and alcohol testing program is an automatic failure. A late repair certification, an inspection a week overdue or a missing fuel receipt are problems, but not automatic failures."],
    2: ["How often must a carrier update its MCS-150", "The MCS-150 is updated every 24 months, and whenever the information changes (390.19). Every 12 months or 5 years isn't the rule, and it doesn't wait for an audit."]
  },
  'safadvanced.m4.l2': {
    0: ["How long is a verified positive drug test record", "Verified positive drug tests and other violation records are kept for five years (382.401). One year is for negative results, and 3 years or 6 months isn't the rule for positives."],
    1: ["A record is past its retention period but a lawsuit", "A legal hold overrides the retention schedule: keep the record until the hold is lifted. Shredding it can be destroying evidence, and originals don't go to the driver or a manager's home."]
  },
  'safadvanced.m5.l1': {
    0: ["Cargo weighs 10,000 lb. What is the minimum total", "The total working load limit of the tie-downs must be at least half the cargo weight: 10,000 ÷ 2 = 5,000 lb. 2,500 lb is too little; 10,000 and 20,000 lb are more than the minimum."],
    1: ["A flatbed driver left the shipper 40 minutes ago", "The driver checks the cargo and securement within the first 50 miles (392.9), then at set intervals. After 3 hours, the next fuel stop or the receiver is too late for the first check."],
    2: ["A driver asks how many chains a steel coil needs", "Some cargo, like steel coils, has its own securement rules; rule questions go to safety. Dispatch, the forklift operator and maintenance don't answer what the regulation requires."]
  },
  'safadvanced.m5.l2': {
    0: ["A dock worker was trained on hazmat three", "Hazmat employees are retrained at least every 3 years (172.704), so at three and a half years they're overdue. Waiting for an audit, 5 years or a job change leaves them untrained now."],
    1: ["Shipping papers on a placarded load have no emergency", "The shipper is responsible for the shipping papers, including the emergency response number, so the load waits until the shipper fixes them. The driver or dispatch can't add numbers, and the load can't go and be fixed later."],
    2: ["A dispatcher prepares hazmat shipping papers", "Anyone who prepares hazmat shipping papers is a hazmat employee and needs hazmat training, renewed every 3 years. Training isn't only for drivers or warehouse staff, and once in a career isn't enough."]
  },
  'safadvanced.m5.l3': {
    0: ["A driver was fired 2 months ago after refusing", "Retaliation for refusing to break safety rules is an STAA complaint to OSHA, within 180 days, so he still has time. FMCSA takes coercion complaints within 90 days, not 30, and the DMV and the insurer don't handle retaliation."],
    2: ["A driver reported a supervisor. A month later", "Protect people who report: check whether the drop in miles is retaliation and fix it if so. Calling it normal, leaving the supervisor to explain or sending the driver to OSHA skip safety's own check."]
  },
  /* ---------- Safety Expert ---------- */
  'safexpert.m1.l1': {
    0: ["Speeding events keep recurring for the same drivers", "The events are being seen, but nothing changes for those drivers, so the weak process is meaningful action. Hiring, policies and training may be fine; the gap is what happens after an event."],
    1: ["An audit finds expired medical cards", "Renewing the cards fixes today; an owner and a monthly expiry report stop it happening again. A newsletter reminder or random dispatch checks leave nobody responsible."],
    2: ["Why do FMCSA investigators use the Safety Management", "The Safety Management Cycle links violations to the weak process behind them (policies, roles, hiring, training, monitoring, action). It doesn't set premiums, pick random tests or calculate BASIC percentiles."]
  },
  'safexpert.m1.l2': {
    0: ["A dispatcher wants to let an unqualified driver", "A driver who isn't qualified may not drive a CMV, so nobody can approve it: not dispatch, not a written note, not safety, and not the driver accepting the risk."],
    1: ["What makes a safety policy usable on the night", "A usable policy names the owner and the backup, so people know who decides when the owner is away. Long policies don't get read at 02:00, signatures at hire don't help tonight, and a policy in one office can't be found."],
    2: ["A coordinator stopped a load over a brake concern", "Back the stop, then review the facts: stop-work authority only works if people are protected for using it. Overruling it or disciplining the coordinator teaches everyone not to stop unsafe trucks, and leaving it to the driver alone drops your responsibility."]
  },
  'safexpert.m2.l1': {
    0: ["Crashes rose from 5 to 6, but miles doubled", "Normalize by exposure: crashes per million miles. With miles doubled and crashes up by one, the rate fell. The raw count rising doesn't mean safety got worse, and the numbers can be used once they're rates."],
    1: ["Which is a leading indicator", "Leading indicators come before the harm, like coaching sessions done on time. Injury claims, out-of-service orders and recordable crashes are lagging: they count harm that already happened."],
    2: ["Leadership wants a safety dashboard", "Start with a few measures, each with an owner and a planned response. Exporting every number buries the signal, raw counts ignore exposure, and naming drivers in a ranking damages trust."]
  },
  'safexpert.m2.l2': {
    0: ["A 30-truck fleet had 2 crashes this month", "Small fleets have small numbers that swing month to month, so watch the rolling 12-month rate. \"Risk doubled\" and \"the program works\" both read too much into one month, and stopping reports hides the data."],
    1: ["Backing is frequent but cheap; rear-ends are rare", "Risk is severity and frequency together, so rank by weighing both. Ranking only by how often, only by cost, or by the latest event misses part of the risk."],
    2: ["What closes a priority on the plan", "Close a priority on results: the measure improved by the review date. Scheduling training or emailing a policy is activity, and one quiet month can be luck."]
  },
  'safexpert.m3.l1': {
    0: ["Your board finds a crash preventable", "Your board's finding is internal; FMCSA's crash data changes only through its own Crash Preventability Determination Program (CPDP). FMCSA doesn't copy board results, insurers don't change it, and DataQs isn't the route for preventability."],
    1: ["What keeps board decisions consistent", "One written standard, applied to the same kinds of facts every time. Changing chairs, letting the driver's manager decide or deciding from the first call makes outcomes depend on who is in the room."],
    2: ["What should every board outcome include", "Actions, owners and a follow-up date: the point of the board is change, tracked to completion. Automatic penalties, fleet-wide copies or press statements aren't the purpose."]
  },
  'safexpert.m3.l2': {
    0: ["A review ends at \"driver error\"", "Ask why the error happened here, and keep asking until you reach a cause the company controls (schedule, training, equipment). Penalties, tenure and the insurer's view stop the review at blame."],
    1: ["Which control is strongest", "The strongest controls remove the risk: change the schedule so no rush is needed. Newsletters, posters and reminders rely on people remembering under pressure."],
    2: ["When is a corrective action closed", "Closed means done and checked to work. Assigning an owner starts it, a meeting ending doesn't do the work, and a signed form doesn't prove the change happened."]
  },
  'safexpert.m4.l1': {
    0: ["A hard-brake clip shows a car cutting in", "Look at the context first: braking hard to avoid a car that cut in is good driving, so recognize it. Coaching or scoring it punishes the right reaction, and the clip isn't a false alarm; it's a good example."],
    1: ["A driver manager wants to browse cab video", "Access to footage follows written policy: named roles for stated reasons. Being in the office, working hours or the driver not knowing don't make browsing allowed."],
    2: ["Your carrier plans inward-facing cameras with audio", "Consent and privacy rules for recording, especially audio, vary by state, so check state law and get legal advice first. Price, whether drivers notice, and resolution come after it's lawful."]
  },
  'safexpert.m4.l2': {
    0: ["Two drivers made the same unsafe choice; one crashed", "Respond to the behavior, not the luck: the same unsafe choice gets the same response. Being harder on the one who crashed, or only warning the other, makes the outcome the rule."],
    1: ["A driver honestly misread a sign at a confusing", "An honest error points to the system: console the driver and fix what confused them, such as the yard signs. Warnings, suspension or sharing the clip punish a mistake anyone could have made there."],
    2: ["A driver's drug test is verified positive. Does a fair", "No. Removal after a verified positive is set by regulation and isn't up for judgment. Fair culture applies to honest errors, not regulatory outcomes; clean records and board votes don't change it."]
  },
  'safexpert.m5.l1': {
    0: ["Where must entry-level driver training come from", "Entry-level driver training must come from a provider listed on FMCSA's Training Provider Registry (Part 380, subpart F). A mentor, an online course of the driver's choice or the licensing office don't count unless registered."],
    1: ["How do you choose refresher topics", "Aim refreshers at your real risks, using your own loss and event data. Last year's plan, the shortest courses or popular requests don't target what's hurting you."],
    2: ["An investigator asks for proof of a securement", "Records prove training happened: attendance, the content version and the date. An email about plans, the trainer's word or a yard photo don't show who was trained on what."]
  },
  'safexpert.m5.l2': {
    0: ["Your mock audit finds both a typo on one log", "Fix acute and critical gaps first: having no random testing program is acute. A typo is minor, equal priority wastes time on it, and waiting for FMCSA invites a failed audit."],
    1: ["What makes an upgrade request strong", "An upgrade request under 385.17 needs evidence that each corrective action is in place. History letters, promises and customer statements don't show the problems are fixed."],
    2: ["A mock audit finds a missing road test record", "Document the gap and correct it with today's date. A record dated 2023 now is false, removing the file from the sample hides it, and leaving it for the auditor wastes the mock audit."]
  },
  'safexpert.m5.l3': {
    0: ["A loss run shows many small claims and two very large", "Look at both: the causes behind the large claims, and the patterns in the small ones, which often warn of the next large one. Only one side, or leaving it all to the insurer, misses part of the risk."],
    1: ["Leadership asks if better safety will cut the premium", "Safety results can help, but they're one factor; the insurer and the market decide. Promising a set percent sets you up to fail, saying safety doesn't matter is wrong, and insurers look at more than CSA scores."],
    2: ["What belongs in a one-page safety report", "Trends, the top risk, the actions and one clear ask: short, with a decision to make. Full incident detail, named driver rankings or regulation text don't fit on one page or lead to a decision."]
  },
  /* ---------- Security Advanced ---------- */
  'secadvanced.m1.l1': {
    0: ["Four overnight stops are on the board", "Read each stop against route, time and place: off route near the shipper, with GPS dark and the driver silent, has several warning signs at once. A truck stop 10 hours into a shift is a normal rest, a rest area on route is a break, and a customer lot before the appointment is ordinary early arrival."],
    1: ["T-301 stopped off route at 02:10", "Start with an open, calm question and listen, including for a duress code. Accusing the driver puts them on the defensive, a yes/no robbery question is dangerous if someone is listening, and announcing that security is coming could put the driver at risk."],
    2: ["A high-value load may be being stolen 5 miles", "Escalate to security fast and keep other drivers away. Sending a driver to look, block the truck or confirm puts a person near a possible crime; that's for police."]
  },
  'secadvanced.m1.l2': {
    1: ["Which mismatch suggests the wrong person may be driving", "The ELD login should match the driver dispatch assigned, so a different login points to a different person. A different fuel stop, a different phone or running 10 minutes late are everyday changes."],
    2: ["At 01:00 a truck is moving with no driver logged in", "A moving unit nobody can explain is escalated at once with live location. Waiting for it to stop or for day shift loses time, and an ELD message may reach whoever took the truck."]
  },
  'secadvanced.m2.l1': {
    0: ["A loaded trailer is dropped in an open lot for the weekend", "A kingpin lock covers the kingpin so no tractor can couple to the trailer and drive it away. It doesn't lock the doors (a door lock and seal do), protect the tracker or stop tire theft."],
    1: ["Your manager asks why yard checks run every Monday", "Yard checks match the trailers actually on site with what the system shows, so a missing unit is found fast. Tire checks, PM counts and driver arrival times are other tasks."],
    2: ["A shop calls: \"A different driver is here for your truck", "Any driver change at a vendor is confirmed through dispatch and the assigned driver first. Knowing the unit number, holding a valid CDL or a plausible story don't prove the company sent him."]
  },
  'secadvanced.m2.l2': {
    0: ["TR-118 is missing from Monday's yard check", "Check last GPS, dispatch history and the last customer first; most \"missing\" trailers are just somewhere else. Reporting it stolen at once risks a false police report, searching sends people out blind, and waiting a day loses time if it was stolen."],
    1: ["Security asks for details to report a stolen trailer", "Police enter stolen vehicles in the national database (NCIC) by VIN and plate, the identifiers that find it. Make and color, the last driver and the load value help describe it, but can't identify it."],
    2: ["Tracking shows a stolen trailer parked in a lot 20 minutes", "Give security the location for police; never go to recover a stolen unit yourself. Going in pairs, in daylight or with a call-in still puts people near the thieves."]
  },
  'secadvanced.m3.l1': {
    0: ["Which statement belongs in an incident report", "Reports hold facts with times and sources, like the GPS times. Guesses about the driver, opinions about the area and \"likely about an hour\" aren't facts."],
    1: ["Someone tried a trailer's doors at a rest area on Friday", "Camera systems record over old footage after a while, so ask on the day. Police don't require footage to take a report, charges aren't the reason, and footage saved later can still be evidence if it still exists."],
    2: ["You find a wrong time in your case notes", "Add a dated correction and keep the original, so the record shows what changed and when. Editing or deleting looks like tampering, and leaving errors can hurt the case later."]
  },
  'secadvanced.m3.l2': {
    0: ["In a suspected theft with no one in danger, who usually decides", "Security owns the incident and decides on police, unless a life is at risk; then call 911 first. Dispatch, the driver and maintenance report to security."],
    2: ["You hand a suspected theft to security", "Hand off facts, what's done and what isn't, so security doesn't repeat or miss steps. Your theory isn't fact, a unit and location alone leave gaps, and the invoice isn't what security needs first."]
  },
  'secadvanced.m3.l3': {
    0: ["A coworker from another department keeps asking which loads", "Don't share, note the dates and report it confidentially. Working at the same company doesn't mean they need the information, questioning them or setting your team to watch tips them off and isn't your role."],
    1: ["You noticed odd tire orders but worry that reporting", "Reporting shares facts; others look into them and judge. You don't need to be sure or have proof, and reporting can be named or anonymous."],
    2: ["You've reported an internal concern", "Carry on as normal and keep it confidential while others look into it. Asking coworkers to watch, searching files or telling the person can ruin the investigation and be unfair."]
  },
  'secadvanced.m4.l1': {
    0: ["A reply in a long invoice thread asks for payment", "A look-alike address in a real thread asking to redirect payment is business email compromise (BEC). A routine bank change comes from the real vendor, a spam filter error doesn't make a fake address, and it isn't a duplicate invoice."],
    1: ["A vendor emails new bank details", "Call the vendor on a number already on file. Replying or calling the number in the email reaches the fraudster if the email is fake, and a domain can look right and still be spoofed or taken over."],
    2: ["A $14,000 payment went to a fraudster's account", "Tell the bank within minutes; the sooner it's reported, the better the chance to stop or recall the money. Waiting for the vendor or writing a full report first loses that time, and emailing the fraudster tells them you know."]
  },
  'secadvanced.m4.l2': {
    0: ["A truck arrives with convincing paperwork, but the carrier", "A fake carrier collecting real freight with convincing paperwork is a fictitious pickup. Double brokering re-brokers a load without permission, and a repower or relay swap is a planned change the carrier confirms."],
    1: ["Two hours before pickup, an email says a different truck", "Confirm last-minute changes by phone on a number already on file. Replying to the email or passing it to the shipper trusts the message, and an email that looks like the carrier's can be fake."],
    2: ["A truck at the shipper doesn't match the booking", "Hold the freight until it's confirmed. A BOL can be faked, checking after release is too late, and a noted seal number doesn't bring stolen freight back. Pressure to hurry is a warning sign."]
  },
  'secadvanced.m4.l3': {
    1: ["You need to confirm a carrier booking", "Use official records (FMCSA) or a number you already have on file. The rate con, email signature and driver's phone all come from the party you're trying to check."],
    2: ["Double brokering is suspected on a load that has delivered", "Hold payment until it's resolved, so you don't pay the wrong party. Paying either carrier or splitting it before the facts are known risks paying twice or paying a fraudster."]
  },
  'secadvanced.m4.l4': {
    0: ["A loaded truck's tractor gateway, trailer tracker and ELD", "Separate devices going dark in the same minute, where coverage is good, points to jamming. A dead battery or update wouldn't take out all three at once, and a gap doesn't fit good coverage."],
    1: ["A driver says he uses a GPS jammer for privacy", "Using a GPS jammer is illegal in the U.S. for anyone, for any reason. Off duty, telling the company or a low-power model doesn't make it legal."],
    2: ["A loaded unit goes dark and the driver doesn't answer", "Escalate to security now with the last known data. Waiting 30 minutes or calling only the driver loses time, and sending a nearby driver puts a person at risk."]
  },
  'secadvanced.m5.l1': {
    0: ["A driver at the gate wants to leave with a loaded trailer", "The release, driver, truck and trailer must all match: no release, no exit. A badge, a seal color or a plate and CDL alone don't prove this driver may take this trailer."],
    1: ["A yard check finds a trailer the system doesn't show", "Look into gaps the same day, while the trail is fresh. Month end, next week or when someone asks lets a problem grow."],
    2: ["A loaded trailer arrives at the yard and leaves two days later", "Record the seal in and out, so you can show it wasn't broken while in your yard. Only one end leaves the yard time unproven, and the receiver's check at delivery is too late."]
  },
  'secadvanced.m5.l2': {
    0: ["Three Mondays in a row, trucks along the back fence", "Trucks that won't start point to stolen batteries, a common target with fuel, parts and tires. Mirrors, seat covers and mudflaps don't stop a truck from starting."],
    1: ["Parts used in the shop don't match work orders", "Inventory counts and a sign-out show where parts go. More stock, one supplier or fewer work orders don't track use."],
    2: ["You suspect a colleague is taking fuel", "Report facts through the proper channel. Watching them, asking them or telling your team is investigating yourself, which can tip them off and be unfair."]
  },
  'secadvanced.m5.l3': {
    0: ["A trailer is moving from a drop yard at 03:10", "Life safety always comes first: keep the nearby driver safe. Location, paperwork and the shipper come after."],
    1: ["A stolen truck is passing a truck stop where one of your drivers", "Keep the driver away and update security; never chase or confront. Following, blocking or photographing puts the driver near the thieves."],
    2: ["Security is on the phone with police about an active theft", "Police need units, plates, description and location to find the truck now. Load value, driver history and the rate con or BOL help later, not in the first minutes."]
  },
  'secadvanced.m5.l4': {
    0: ["Which could be a sign of trafficking at a truck stop", "A person who seems controlled and can't speak for themselves is a known sign. A driver eating alone, two drivers arguing over parking and a family using the restrooms are everyday sights."],
    2: ["A driver isn't sure what they saw is trafficking", "Yes: report what was seen; trained staff judge it. Waiting to be sure or for money to change hands means it may never be reported, and talking to the person involved can put people in danger."]
  },

  /* ---------- Security Expert ---------- */
  'secexpert.m1.l1': {
    0: ["Two loads leave the same warehouse: paper towels", "Rate risk on likelihood (how attractive to thieves) and impact (what a loss costs). Distance, weight, trailer type and rate don't measure either."],
    1: ["Which load is most likely to be targeted", "Phones are small, valuable and easy to resell, which raises likelihood. Steel beams, sand and empty pallets are heavy, cheap or hard to sell."],
    2: ["A manager wants one standard set of security controls", "Controls should match each load's risk: more for high-value, less for low, up to declining a load. One standard over-protects cheap loads and under-protects valuable ones; cost of training and customers aren't the main issue."]
  },
  'secexpert.m1.l2': {
    0: ["A dispatcher has to decide at 22:00", "A written value threshold triggers the controls, so nobody has to judge at night. Asking the shipper or driver leaves it to opinion, and controls on every load waste effort on low-risk freight."],
    1: ["A high-value load is booked. Who should see its commodity", "Only people who need it for the job. Every dispatcher, every driver or anyone who asks spreads information thieves look for."]
  },
  'secexpert.m1.l3': {
    0: ["A carrier's email gives a phone number that differs", "Call the number on the FMCSA record. The email's number may belong to someone using the carrier's name, replying reaches the same sender, and a domain can look right and be fake."],
    1: ["A new carrier sends a PDF insurance certificate", "Confirm directly with the insurer or agent, using contacts you find yourself. A PDF's dates can be edited, a resent signed copy is still from the carrier, and the number on the certificate may be fake."],
    2: ["A carrier you've used for ten years changed its phone", "Recent contact changes are a common sign of identity theft, so check before the next booking. Long history doesn't protect against a takeover, booking as usual skips the check, and dropping a carrier without facts isn't needed."]
  },
  'secexpert.m2.l1': {
    0: ["A new dispatcher asks for admin rights", "Least privilege gives the access the job needs and no more. Rights on request, everything-then-cut-back, or the same access for the whole team give extra power that can be misused."],
    1: ["Which setup breaks separation of duties", "One person ordering, approving and paying lets them hide fraud. Two approvers, manager review and paying only approved POs are separation of duties working."],
    2: ["A dispatcher left in March. In June", "Remove all access on the day someone leaves. A quarterly review might catch it months late, a yearly shared-password change leaves the gap open, and asking leavers to log out removes nothing."]
  },
  'secexpert.m2.l2': {
    1: ["A reporter calls the terminal about a theft", "One named spokesperson or management speaks to the media, with no speculation. The coordinator, the driver or whoever answers aren't authorized and may say what shouldn't be shared."],
    2: ["A load moving from Texas to Ohio is stolen in Arkansas", "Theft from an interstate shipment can be a federal crime (18 U.S.C. 659), so federal law may apply. State law can apply too, but it isn't the only one; it is criminal, not only civil; and insurance terms aren't law."]
  },
  'secexpert.m2.l3': {
    0: ["After a trailer theft, leadership schedules a post-incident review", "The review finds control gaps and fixes them. Discipline, claims and closing the file are separate tasks; a review aimed at blame stops people speaking openly."],
    1: ["A high-value alert went unwatched overnight", "System changes beat reminders: route alerts to a named desk with a time limit. A reminder, a memo or training rely on people remembering a shared inbox."],
    2: ["A fictitious pickup was stopped at the gate; nothing was lost", "Yes: near misses show weak controls at no cost. Reviewing only losses or waiting for a second attempt waits for harm, and the gate working once doesn't mean every control did."]
  },
  'secexpert.m3.l1': {
    2: ["When should the security contact tree be checked", "Check it on a schedule, e.g. monthly, so numbers and backups are right before they're needed. After an incident is too late, and people change jobs for more reasons than a manager leaving."]
  },
  'secexpert.m3.l2': {
    0: ["A terminal reported zero incidents for a quarter", "Yard checks done on schedule is a leading indicator: it measures controls before a loss. Thefts, claims and police reports are lagging: they count losses that already happened."],
    1: ["Why count attempted thefts that failed", "Attempts show who's targeting you and whether controls held. Budget, insurer rules and staff ranking aren't why they're counted."],
    2: ["A manager offers a bonus to the terminal with the fewest incidents", "Rewarding low numbers teaches staff to stop reporting, so problems hide. Unpaid hours, budget competition and future costs aren't the main risk."]
  },
  'secexpert.m4.l1': {
    0: ["A customer asks if your fleet is CTPAT certified", "CTPAT is run by U.S. Customs and Border Protection (CBP). TAPA is an industry association with its own standards, FMCSA regulates carrier safety, and TSA runs other security programs."],
    1: ["A customer requires TAPA TSR", "TSR is TAPA's security standard for trucking. Warehouses and other sites fall under FSR, and hours of service and insurance limits are other rules."],
    2: ["A procedure required seal checks at every stop", "Audits look for evidence that practice matches the procedure; with no seal logs it didn't. A signed procedure alone or signatures after the fact don't show seals were checked, and the finding is about the seals, not just training."]
  },
  'secexpert.m4.l2': {
    0: ["Ransomware encrypts the TMS at 04:00", "Tested offline backups let you restore without the attacker. A spam filter or longer passwords help prevent attacks but don't fix this one, and paying doesn't guarantee your data back."],
    1: ["IT says it organizes controls with NIST CSF 2.0", "CSF 2.0 has six functions: Govern, Identify, Protect, Detect, Respond, Recover. Plan-Do-Check-Act and the other lists aren't the CSF."],
    2: ["The TMS is down for two days", "A printed board and phone list, practiced ahead, keeps loads moving. Waiting stops the business, personal email is insecure and unrecorded, and drivers planning their own loads loses control."]
  },
  'secexpert.m4.l3': {
    0: ["An IT vendor asks for permanent admin access", "Give the minimum access needed, for the time needed, through named accounts. What the vendor wants, in-house-level access or full access for speed all give more than the work needs."],
    1: ["Your TMS vendor is breached", "A breach-notice term means you hear quickly and can act. Price, training and auto-renewal terms don't help in a breach."],
    2: ["Two years after switching IT providers", "Remove vendor access when the work ends. Leaving it \"just in case\", a yearly password change or leaving it to the new provider keeps a door open."]
  },
  'secexpert.m4.l4': {
    0: ["Leadership asks if security training works", "Behavior shows it works: reporting rates and seal logs. Completions, quiz scores and time spent show attendance, not changed habits."],
    1: ["Phishing tests show 6% clicking and 45% reporting", "Reporting matters most: every report lets the team warn others and block the attack early. Clicks matter, but someone will always click; opens and ignores tell you little."],
    2: ["A fleet runs one long security course each January", "Short, regular reminders keep awareness going through the year. A longer course, a second long course or shaming who failed don't fix forgetting between sessions."]
  },
  'secexpert.m5.l1': {
    0: ["A terminal fire is on the local news", "One designated spokesperson speaks to the media, so the message is consistent and accurate. The site manager, any available manager or the first employee contacted may not have the facts or authority."],
    1: ["A fire closes the terminal and its servers at 02:00", "Keep the list offline as well as online, because the systems may be down. The file server, an email inbox or the office whiteboard may all be unreachable in the fire."],
    2: ["A continuity plan was written three years ago", "An untested plan may fail when needed: wrong numbers, missing steps. Detail, cost and length aren't the main risk; testing finds the gaps."]
  },
  'secexpert.m5.l2': {
    0: ["Camera footage was copied to a manager's phone", "Chain of custody records who handled the file, when and where; without it the copy can be challenged. A better camera, another phone copy or a witness don't prove the file wasn't changed."],
    1: ["An investigation needs to interview an employee", "HR or trained investigators lead interviews, with legal. Coworkers, peers or the coordinator who found it aren't trained or neutral."],
    2: ["An investigator needs to review footage", "Work on copies and keep the originals with chain of custody. Working on or editing the original can change evidence, and a phone clip breaks the chain."]
  },
  'secexpert.m5.l3': {
    0: ["HR wants a third-party background check", "The FCRA requires a written disclosure, in a document of its own, and written consent before the check. A verbal OK, notice afterwards or the old employer's approval don't meet it."],
    1: ["Security wants to keep all driver location data forever", "Collect and keep only what's needed for a clear use. Keeping everything because storage is cheap, sharing on request or storing on personal devices raise privacy and security risk."],
    2: ["A terminal installs fingerprint time clocks", "Some state laws (e.g. Illinois BIPA) require specific written consent for biometrics. Speed and gloves are practical issues, not the legal risk, and telling staff in a meeting isn't written consent."]
  },
  'secexpert.m5.l4': {
    0: ["A yard has about 4 thefts a year", "Expected annual loss = events per year × average loss: 4 × $25,000 = $100,000. $25,000 is one event, $29,000 adds instead of multiplying, and $625,000 squares the average."],
    1: ["A request for \"better cameras\" was rejected twice", "Lead with the risk in business terms (expected loss, costs), then options and a recommendation. Specs, quotes and camera age don't tell leadership why it's worth paying for."],
    2: ["You're estimating yard theft losses for a budget case", "Include losses plus hidden costs such as higher premiums, downtime and admin time. Item value alone, insurer payouts only or one month's sample understate the real cost."]
  }
};
TRACKS.forEach((t) => t.modules.forEach((m) => m.lessons.forEach((l) => {
  const list = EXPLANATIONS[`${t.id}.${m.id}.${l.id}`];
  if (!list) return;
  Object.entries(list).forEach(([i, [was, e]]) => {
    const q = (l.check || [])[i];
    if (!q || !q.q.startsWith(was)) throw new Error(`explanations for ${t.id}.${m.id}.${l.id}#${i}: expected "${was}…", found "${q ? q.q.slice(0, 50) : 'no question'}"`);
    q.e = e;
  });
})));
