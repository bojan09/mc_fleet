/* ===========================================================================
   AUDIT: MAINTENANCE EXPERT (December 2026 accuracy and clarity pass)
   Runs after the lesson depth module and the audit helpers, before the last
   plain-language pass. For the Maintenance Coordination & Fleet Management
   Expert track it:
   - corrects or tightens facts (recall rules, the order of a difficult
     conversation, a triage board that mixed ranks and levels);
   - defines jargon a newcomer would trip on (SPN/FMI, derate, DPF, CPM, RO);
   - rewrites one-word feedback on practice exercises so each answer says
     why, adds believable wrong options to thin multi-selects and a third
     category to two-way sorts where the lesson teaches one;
   - rewords knowledge checks that repeated an earlier check in the same
     lesson so they test another point the lesson teaches (same position),
     and replaces one- to three-word check explanations with real ones.
   Sources for changed facts are listed in the audit report.
   =========================================================================== */

/* ---------- Facts and plain-language clarity ---------- */
fixText('expert.m6.l1',
  'A safety recall is a defect the manufacturer must fix at no charge. Recalls cover trucks, trailers, tires and equipment. Check every unit\'s VIN on NHTSA\'s free recall search (nhtsa.gov/recalls) or the truck maker\'s recall page when a unit joins the fleet, and before each PM or annual inspection.',
  'A safety recall is a defect the manufacturer must fix at no charge (by federal law, free for vehicles first sold within the last 15 years and tires within the last 5). Recalls cover trucks, trailers, tires and equipment. Check every unit when it joins the fleet and before each PM or annual inspection: search its VIN on NHTSA\'s free recall search (nhtsa.gov/recalls) and on the truck or trailer maker\'s own recall page. NHTSA\'s VIN search covers only some medium and heavy truck makers, so for a unit it doesn\'t cover, search by make, model and year, or ask the dealer.');
fixText('expert.m6.l1', 'Previous RO date, mileage, vendor', 'Previous repair order ([[RO]]) date, mileage, vendor');
fixText('expert.m8.l1', '1 — life safety', '1st: life safety (level 1)');
fixText('expert.m8.l1', '2 — time-critical cargo', '2nd: time-critical cargo (level 3)');
fixText('expert.m8.l1', '3 — revenue impact', '3rd: revenue, loaded unit (level 4)');
fixText('expert.m8.l1', '4 — capacity', '4th: revenue, empty units (level 4)');
fixText('expert.m8.l1', 'Order follows the triage pyramid: people, safety defects, time-critical cargo, revenue, then routine work.',
  'Order follows the triage pyramid: people, safety defects, time-critical cargo, revenue, then routine work. No unit on this board has a safety-critical defect (level 2) or only routine work (level 5), so those levels are skipped.');
fixText('expert.m9.l1', 'Used badly, it buries you in alerts.',
  'Used badly, it buries you in alerts. A fault code on a heavy truck has two main parts: the **SPN** (suspect parameter number) says which part or reading has the problem, and the **FMI** (failure mode identifier) says what kind of problem it is, such as too high, too low or no signal.');
fixText('expert.m3.l2', 'has had repeated aftertreatment problems. Review the history.',
  'has had repeated [[Aftertreatment|aftertreatment]] problems: the exhaust filter (the [[DPF|DPF]]) kept clogging with soot, and the engine cut its own power to protect itself (a [[Derate|derate]]). Review the history.');
fixText('expert.m1.l3', 'and that CPM without those two events', 'and that [[CPM|cost per mile]] without those two events');
fixText('expert.m1.l2', 'Early warning on units with rising CPM', 'Early warning on units with rising cost per mile ([[CPM]])');

/* ---------- Check explanations that were one to three words ---------- */
fixText('expert.m1.l1', 'A plan is a set of choices.', 'Strong fleets choose a strategy per item: intervals for fluids, measurements for brakes and tires, fault data for aftertreatment, and run-to-failure only for cheap non-safety items. One strategy for everything services some items too early and others too late, and safety systems are never run to failure.');
fixText('expert.m1.l2', 'Data wins.', 'Leadership and finance decide replacements; clean cost, downtime and repair data is what makes their business case sound. Data doesn\'t remove finance from the decision, set the purchase price or replace the budget.');
fixText('expert.m1.l3', 'Variance = actual − budget.', 'Variance = actual − budget, so a positive number means you spent more than planned: over budget. Spending less than budget gives a negative number, and spending exactly the budget gives zero.');
fixText('expert.m1.l3', 'Explain, not just report.', 'A useful variance report gives the cause (two engine repairs), any recovery in progress (a warranty claim) and the trend without the one-offs. The bare 14% figure, a request for more budget or blaming the shop give leadership nothing to decide on.');
fixText('expert.m2.l2', 'MTTR is about repair speed.', 'MTTR measures how long repairs take, so when only MTTR is high, look at what slows repairs: approval waits, parts delays and shop queues. Recurring failures, PM intervals and old units show up in MTBF, which is fine here.');
fixText('expert.m3.l1', 'Failure fix returns the truck; root-cause fix keeps it running.', 'Fixing the failure gets this truck back on the road; fixing the root cause stops the same failure coming back, on this unit and across the fleet. It doesn\'t make today\'s repair faster or cheaper, and PM inspections are still needed.');
fixText('expert.m3.l1', 'Five is a guide; stop at an actionable cause.', 'Five is a guide, not a rule: stop when you reach a cause you can change, usually a gap in a process. Stopping when someone is blamed or when the truck runs again leaves the real cause in place.');
fixText('expert.m4.l1', 'The record workstream.', 'The record workstream keeps a time-stamped log, so every decision, time and approval can be checked later: in an after-action review, a dispute or a warranty claim. It doesn\'t replace updates or lower the repair bill, and vendors don\'t need it to get paid.');
fixText('expert.m4.l1', 'Parallel workstreams.', 'Workstreams run in parallel: start the load track together with the repair track, so a recovery plan is ready if the repair news is bad. Waiting for the diagnosis, a slipped ETR or a call from dispatch loses hours the load may not have.');
fixText('expert.m6.l1', 'Nobody checked, so the fleet paid.', 'When nobody checks warranty before approving, the fleet pays for repairs the manufacturer or the shop should have covered. Warrantors don\'t charge late fees, shops don\'t add premiums to warranty work, and recalls don\'t get dearer each year.');
fixText('expert.m7.l1', 'Recommendation and timing.', 'An escalation is easy to act on when it ends with a clear ask and a deadline, the R in SBAR, so the manager can answer in one reply. A full email thread, a summary with no numbers or an apology still leave them to work out what you need.');
fixText('expert.m7.l2', 'Lead with the ask.', 'Putting the ask first tells the reader at once what decision you need and by when; the history and options follow as support. Starting with the history, an apology or the vendor\'s view makes them read to the end to find out what you want.');
fixText('expert.m8.l1', 'Compare total cost.', 'An overflow vendor at a higher rate pays off when the downtime it saves costs more than the extra rate, for example on a loaded unit or a time-critical load. A busy shop alone isn\'t a reason, routine work can wait, and distance from the office doesn\'t matter.');
fixText('expert.m8.l2', 'Keep bays for heavy work.', 'In a surge, shop bays run out first, so keep them for jobs that need a lift, heavy tools or long labor and send light jobs to mobile service. Phone lines, fuel cards and trailers aren\'t the bottleneck the lesson describes.');
fixText('expert.m8.l3', 'Capture lessons while attention lasts.', 'Hold the AAR soon after the event, while people still remember what happened and why; attention drops once things are back to normal. Waiting for leadership or the year end loses the details, and during the disruption everyone is still busy working it.');
fixText('expert.m9.l1', 'Watch tier.', 'Inactive, one-time codes go in the watch tier: trend them over time and act if they come back or start to rise. Acting on each one at once feeds alert fatigue, deleting them loses the trend, and a shop visit isn\'t needed yet.');
fixText('expert.m9.l2', 'Mileage drives many decisions.', 'PM due points, warranty limits and MTBF all depend on the miles or hours at each event: without the meter reading you can\'t tell whether a repair is in warranty or a PM is late. Shops don\'t set rates from it, timestamps are a separate rule, and drivers aren\'t paid from it.');

/* ---------- Checks that repeated an earlier check: now test another point ---------- */
fixCheck('expert.m1.l1', 3, 'Brake linings are changed on a fixed schedule', {
  q: 'Every winter about 6 of your 40 tractors fail to start on cold mornings, nearly all with batteries more than 4 years old. Which strategy fits the batteries?',
  o: ['Run them to failure, since a battery is a cheap part', 'Test them each fall and replace the weak ones on plan', 'Replace every battery at each PM, old or new', 'Wait for telematics to show a no-start code first'],
  a: 1,
  e: 'The failures are predictable (old batteries, cold weather) and each one strands a truck, so predict and replace on plan, as the lesson\'s matrix shows for batteries before winter. Run-to-failure ignores the road call each failure causes, replacing every battery at each PM throws away good ones, and a no-start code means the truck is already stuck.'
});
fixCheck('expert.m1.l2', 3, 'As a unit ages, generally', {
  q: 'Over six months, 7 brake jobs done by Shop D came back within 30 days. Brake jobs at your other shops rarely came back. What does this trend point to?',
  o: ['A design problem with that model year\'s brakes', 'Vendor quality: Shop D\'s repairs aren\'t holding', 'Route conditions wearing out the brakes early', 'Drivers riding the brakes on those units'],
  a: 1,
  e: 'When one shop\'s repairs keep coming back and the same work at other shops holds, the pattern points to that vendor\'s quality. A model-year problem would show across shops on one model, a route problem on one lane whoever did the repair, and driver habits would follow the drivers, not one shop.'
});
fixCheck('expert.m2.l1', 3, '40 PMs due; 34 on time', {
  q: 'A 20-unit fleet had 14,400 available hours last month (20 × 720). Units were down a combined 720 hours. What is the downtime %?',
  o: ['36 hours', '5%', '95%', '0.05%'],
  a: 1,
  e: 'Downtime % = downtime hours ÷ available hours × 100 = 720 ÷ 14,400 × 100 = 5%. 36 hours is the average per unit, not a share; 95% is the availability, the opposite measure; and 0.05% is the decimal 0.05 written as a percent without multiplying by 100.'
});
fixCheck('expert.m2.l1', 4, 'Two coordinators use different repeat windows', {
  q: 'Last quarter your fleet had 12 road calls in 300,000 miles. What is the breakdown frequency per 100,000 miles?',
  o: ['25,000', '40', '4', '0.4'],
  a: 2,
  e: 'Breakdown frequency = road calls ÷ miles × 100,000 = 12 ÷ 300,000 × 100,000 = 4. 25,000 is miles per road call, the number turned upside down; 40 is the rate per million miles and 0.4 the rate per 10,000 miles: the right data on the wrong scale.'
});
fixCheck('expert.m2.l1', 5, 'Repeat rate 4% → 11%', {
  q: 'Unit A cost $3,000 in maintenance last month over 12,000 miles. Unit B cost $3,000 over 4,000 miles. What does cost per mile show?',
  o: ['They cost the same: $3,000 each', 'A costs more, since it ran more miles', 'B costs three times as much per mile', 'B is cheaper, since it ran fewer miles'],
  a: 2,
  e: 'Cost per mile makes units with different mileage comparable: A is $3,000 ÷ 12,000 = $0.25 a mile and B is $3,000 ÷ 4,000 = $0.75, three times as much. The equal totals hide that difference, and more or fewer miles don\'t make a unit dearer or cheaper by themselves.'
});
fixCheck('expert.m2.l2', 3, '1,000 available hours, 60 downtime hours', {
  q: 'Last quarter 15 repairs kept units down a combined 390 hours. What is the MTTR?',
  o: ['390 hours', '15 hours', '26 hours', '5,850 hours'],
  a: 2,
  e: 'MTTR = total repair (downtime) hours ÷ number of repairs = 390 ÷ 15 = 26 hours. 390 hours is the total, 15 is the number of repairs, and 5,850 multiplies the two instead of dividing. A lower MTTR means faster repairs.'
});
fixCheck('expert.m3.l1', 4, 'T-114 had three turbos at three shops', {
  q: 'Before testing causes of T-120\'s repeat derates, the team sorts possible causes under People, Process, Parts, Equipment, Environment and Information. What is this fishbone for?',
  o: ['Proving which cause is the root cause', 'Organizing possible causes before testing them', 'Deciding which department pays for the repairs', 'Replacing the 5 Whys with a quicker method'],
  a: 1,
  e: 'A fishbone diagram sorts possible causes by category so nothing is missed; evidence then decides which ones are real. It proves nothing by itself, it isn\'t for sharing out costs or blame, and it works alongside the 5 Whys rather than replacing them.'
});
fixCheck('expert.m3.l2', 3, 'Why did T-120\'s repairs keep failing', {
  q: 'Road calls last year: aftertreatment 46, tires 31, electrical 22, cooling 11, brakes 8, other 7. Where should root-cause work start?',
  o: ['Equal effort on all six causes', 'The top three: about 80% of the calls', 'Cooling, as overheating can ruin engines', 'Other, since unknown causes hide risk'],
  a: 1,
  e: 'The top three causes are 99 of 125 road calls, about 80%: the Pareto pattern. Fixing their root causes removes the most failures for the effort. Spreading effort evenly, or starting with a smaller group such as cooling or "other", leaves most road calls untouched.'
});
fixCheck('expert.m4.l2', 4, 'Dispatch asks to run a truck with a brake warning', {
  q: 'You are writing your update to dispatch about a loaded tractor that is down. Which item can you leave out?',
  o: ['The repair ETR and how sure you are of it', 'Recovery options with their times', 'The full list of diagnostic fault codes', 'When you will send the next update'],
  a: 2,
  e: 'Dispatch plans the load, so it needs the status, the ETR with your confidence, recovery options and the next update time. The full code list helps the shop and maintenance, not dispatch. Leaving out the confidence, the options or the next update forces dispatch to guess or chase you.'
});
fixCheck('expert.m5.l2', 4, 'A shop fixed its comeback problem', {
  q: 'A shop\'s improvement plan has missed every target for three months. What is the next step on the vendor ladder?',
  o: ['Remove the shop today, without telling management', 'Reduce volume: fewer referrals until it improves', 'Go back to direct feedback and start over', 'Keep full volume and extend the plan a year'],
  a: 1,
  e: 'The ladder runs direct feedback, documented review, improvement plan, reduced volume, then removal with management approval. After a failed plan, fewer referrals is the next step. Removal skips a step and needs approval, starting over ignores three months of data, and a year-long extension rewards missed targets.'
});
fixCheck('expert.m6.l1', 3, 'A warrantor asks for PM history', {
  q: 'When should you check a unit for open safety recalls?',
  o: ['After the recalled part fails on the road', 'On joining the fleet, and before each PM', 'Once a year, when the budget is set', 'While the unit is under base warranty'],
  a: 1,
  e: 'Check every unit when it joins the fleet and before each PM or annual inspection, so open recalls are done during a planned visit. Waiting for the part to fail risks a breakdown, a yearly budget check leaves months uncovered, and recall repairs are free whether or not the base warranty has ended.'
});
fixCheck('expert.m7.l1', 2, 'An upset dispatcher is shouting', {
  q: 'An upset dispatcher is shouting about a late truck. In what order do you answer?',
  o: ['Options first, then facts if they ask', 'Limits first, so they stop pushing', 'Acknowledge, then facts, limits, options', 'Empathy, then promise what they want'],
  a: 2,
  e: 'Acknowledge the pressure first so they can listen, then give the facts, say what you can and can\'t do, and offer options. Options first skips the facts, limits first sounds like a wall, and promising what they want breaks the limits.'
});
fixCheck('expert.m8.l1', 3, 'Stranded driver on a narrow shoulder', {
  q: 'A storm puts several units down at 06:00. In the communication rhythm, what do you do in the first 15 minutes?',
  o: ['Share the status board with leadership', 'Confirm every driver is safe', 'Send the end-of-day summary', 'Call each vendor for an ETA'],
  a: 1,
  e: 'The rhythm starts with safety confirmed for every driver in the first 15 minutes. The board goes to dispatch and leadership within 30 minutes, then short hourly updates, and the summary at the end of the day. Vendor ETAs matter, but people come first.'
});
fixCheck('expert.m8.l2', 4, 'Which job goes to mobile instead of a bay', {
  q: 'In the last cold snap, units down peaked at 07:00 and fell off by noon. How does knowing that curve help next time?',
  o: ['Start winter PMs at 07:00 on cold mornings', 'Book overflow help and updates before the peak', 'Wait to send updates until after the peak', 'Close the shop early once the peak is over'],
  a: 1,
  e: 'Knowing when the surge peaks lets you arrange overflow vendors and set the update rhythm before trucks start failing. Winter PMs belong before winter, not on a bad morning; holding updates until after the peak leaves leadership blind when it matters; and units keep arriving at the shop after the roadside peak.'
});
fixCheck('expert.m8.l3', 3, 'Main goal of an after-action review', {
  q: 'Which item belongs under "worked well" in the cold-snap AAR?',
  o: ['Six gelled-fuel no-starts', 'PM slots lost to a shop closure', 'Triage by life safety, hourly updates', 'Winter-prep tracker, owner J. Taylor'],
  a: 2,
  e: '"Worked well" records the habits worth repeating: triage by life safety and hourly leadership updates. The no-starts are what happened, the lost PM slots are why it happened, and the tracker is what changes.'
});
fixCheck('expert.m9.l1', 3, 'An active NOx sensor code appears', {
  q: 'Telematics shows a DEF fault with a derate warning on T-140. There is no derate yet and the truck runs normally. Which tier is it?',
  o: ['Act now: stop the truck where it is', 'Act today: plan a shop visit today', 'Plan it: add it to the next PM', 'Watch: trend it for a few weeks'],
  a: 1,
  e: 'Aftertreatment and DEF faults with a derate risk are act-today alerts: the truck can run, but a derate is coming if nobody acts. Act now is for stop-engine, oil pressure, coolant and air-brake faults; the next PM or a watch list is too late for a derate risk.'
});
fixCheck('expert.m9.l2', 3, 'Years of work orders say', {
  q: 'Two of T-120\'s work orders say "DPF lamp, fixed." Which data rule would show the repeat and what caused it?',
  o: ['A meter reading on every event', 'Complaint, cause, correction required', 'Down and released timestamps', 'Vendor and invoice linked to the case'],
  a: 1,
  e: 'Complaint, cause and correction on every work order record what failed and what was done, which is what RCA and repeat detection need. Meter readings support PM, warranty and MTBF; timestamps give downtime; invoice links give cost per vendor. None of them says why the lamp came on.'
});

/* ---------- Exercise repairs: feedback that says why, stronger options ---------- */
/* m1.l1 Maintenance Planning and Fleet Reliability */
repairExercise('expert.m1.l1', 'Choose the most suitable strategy', { why: {
  'Annual inspection': 'Federal rules (49 CFR 396.17) require every truck and trailer to pass a periodic inspection at least once every 12 months, so the calendar sets it.'
} });
repairExercise('expert.m1.l1', 'Match the approach.', { why: {
  'Oil every fixed mileage': 'Service happens at a set mileage whatever the oil\'s condition, which is what interval-based means.',
  'Brake linings replaced when': 'The part is replaced because a measurement shows real wear, not because a date came round.',
  'Fault trends flag': 'Fault-code data predicts the DPF is heading for trouble before it fails on the road.',
  'Interior light bulb': 'A dead cab bulb is cheap and puts nobody at risk, so letting it fail first is a sensible choice.'
} });
repairExercise('expert.m1.l1', 'Which goal does each measure?', { why: {
  'Breakdown frequency': 'Both count how rarely units fail in service, which is the definition of reliability.',
  'Share of time ready': 'Availability is the share of time a unit can work; every hour down, planned or not, lowers it.',
  'Cost per mile': 'These measure money: what maintenance spends, including the hidden costs a failure adds.'
} });
repairExercise('expert.m1.l1', 'Match the limitation.', { why: {
  'May service too early': 'A fixed interval ignores real condition, so some parts are changed while still good and others wear out first.',
  'Needs good data': 'Measuring wear only works if every PM records the readings the same way, every time.',
  'Requires data systems': 'Predicting failures needs telematics or fault data and someone who analyses the trends.'
} });
repairExercise('expert.m1.l1', 'When is run-to-failure acceptable?', { why: {
  'For non-critical, low-cost': 'When a failure is cheap and endangers nobody, fixing it after it fails costs less than checking it.',
  'For brakes': 'Brakes are a safety system; a tight budget never makes it acceptable to let them fail on the road.',
  'For any item the driver': 'Being easy to check isn\'t the test; what matters is how bad and costly a failure would be.',
  'For engines nearing': 'An engine failure is expensive and strands a loaded truck, so it needs planning, not waiting.'
} });

/* m1.l2 Failure Trends, Lifecycle and Replacement Planning */
repairExercise('expert.m1.l2', 'What do you bring to a replacement review?', {
  why: {
    'CPM trend': 'A cost per mile that keeps rising with age is the core of the keep-or-replace math.',
    'Downtime per unit': 'Days in the shop are days the truck earns nothing; old units often lose most here.',
    'Major repairs, past and upcoming': 'A known overhaul or transmission coming up can tip the decision toward replacing now.',
    'The final decision': 'Replacing a truck is a capital decision for leadership and finance; you supply the data.'
  },
  addOptions: [
    { text: 'The driver\'s view of how the truck rides', correct: false, why: 'Driver comments add colour, but they don\'t show whether keeping the unit costs more than replacing it.' },
    { text: 'A list of every shop that worked on it this year', correct: false, why: 'A shop list with no costs or downtime doesn\'t show the trend leadership needs to decide.' }
  ]
});
repairExercise('expert.m1.l2', 'What does each pattern point to?', { why: {
  'EGR coolers failing': 'The same part failing on units of one model year, whoever repairs them, points to a design or spec issue.',
  'Shop D\'s brake jobs': 'When one shop\'s repairs keep coming back and others\' don\'t, the problem is that vendor\'s quality.',
  'Tires wear early': 'Fast wear tied to one lane, whatever the truck or shop, points to the road conditions on that route.'
} });

/* m1.l3 Maintenance Budgeting and Forecasting */
repairExercise('expert.m1.l3', 'Sort each statement.', {
  why: {
    'Set at the start of the year': 'The budget is the plan agreed before the year starts; it stays fixed so you can compare against it.',
    'Updated with what is actually': 'A forecast is the plan brought up to date with actual spending, so it shows where the year will land.',
    'Adds a newly known overhaul': 'Adding a repair you now know about changes the expected total, which is what a forecast does.'
  },
  categories: ['Budget', 'Forecast', 'Variance'],
  addItems: [
    { text: 'Actual spend minus the budget', answer: 'Variance', why: 'Variance compares what you spent with the plan: actual − budget, where a positive number means over budget.' },
    { text: 'February came in $7,900 over plan', answer: 'Variance', why: 'A gap between one month\'s actual and its budget is a variance, not a new plan or an updated forecast.' }
  ]
});
repairExercise('expert.m1.l3', 'What makes a variance explanation useful?', {
  why: {
    'The specific events': 'Naming what caused the overrun, such as two engine repairs, tells leadership whether it will repeat.',
    'Any recoveries in progress': 'A warranty claim in progress shows part of the money may come back, which changes the real cost.',
    'The underlying trend': 'Taking out one-off events shows whether normal spending is on plan, the true picture.',
    'A general apology': 'An apology carries no facts; leadership needs causes and numbers to decide anything.'
  },
  addOptions: [
    { text: 'The variance figure on its own, with no cause', correct: false, why: 'A bare number like "14% over" gives leadership nothing to decide on or fix.' },
    { text: 'A plan to skip next month\'s PMs to make up the money', correct: false, why: 'Cutting PMs to balance a budget trades a visible overrun for hidden failures later.' }
  ]
});

/* m2.l1 Cost, Downtime and Compliance KPIs */
repairExercise('expert.m2.l1', 'Match KPI to what it shows.', { why: {
  'Cost per mile': 'Dividing spend by miles lets you compare units that ran different distances, so it shows spend efficiency.',
  'PM compliance': 'It counts PMs done on time out of those due, which shows how disciplined the PM program is.',
  'Repeat repair rate': 'Repairs that come back show the first diagnosis or repair didn\'t fix the fault.',
  'Breakdown frequency': 'Road calls per 100,000 miles show how often trucks fail while working.'
} });
repairExercise('expert.m2.l1', 'What must be defined before measuring?', {
  why: {
    'Whether downtime includes PMs': 'Counting PM time in some months and not others makes downtime jump for no real reason.',
    'The repeat window': 'A 30-day and a 90-day window give very different repeat rates for the same work.',
    'What "on time" means': 'Without an agreed due window, one person\'s on-time PM is another\'s late one.',
    'The colour of the dashboard': 'How the dashboard looks doesn\'t change how anything is counted.'
  },
  addOptions: [
    { text: 'Which coordinator types each repair into the system', correct: false, why: 'Who enters the record doesn\'t change the number; how each term is counted does.' },
    { text: 'The target you hope to reach this year', correct: false, why: 'A target comes later; first agree what counts, or the number can\'t be compared with any target.' }
  ]
});

/* m2.l2 Reliability Metrics, Vendor Performance and Availability
   Two exercises share this prompt (the lesson exercise and its practice copy),
   so both get the same full explanations. */
(function () {
  const hits = auditExercises(lessonAt('expert.m2.l2')).filter((x) => String(x.prompt || '').startsWith('Which KPI does each improvement'));
  if (hits.length !== 2) throw new Error(`maint-expert m2.l2: expected 2 KPI exercises, found ${hits.length}`);
  const whys = {
    'Pre-approving common repairs': 'Repairs no longer wait for an approval call, so each one finishes sooner: lower MTTR.',
    'Eliminating a recurring sensor failure': 'Fewer failures means more operating hours between them, which raises MTBF.',
    'Scheduling PMs during': 'PMs fit around the driver\'s time off, so more of them happen by their due date.',
    'Stocking common parts at': 'Trucks stop waiting for parts to arrive, which shortens each repair and lowers MTTR.'
  };
  hits.forEach((ex) => ex.items.forEach((it) => {
    const k = Object.keys(whys).find((s) => String(it.text).startsWith(s));
    if (!k) throw new Error(`maint-expert m2.l2: no explanation for "${it.text}"`);
    it.why = whys[k];
  }));
})();
repairExercise('expert.m2.l2', 'What belongs on a vendor scorecard?', {
  why: {
    'Turnaround time': 'How fast a vendor gets a unit back decides how long the truck earns nothing.',
    'Cost vs estimate': 'Invoices that drift above approved estimates show whether a vendor\'s quotes can be trusted.',
    'Comeback rate': 'Repairs that fail again soon after cost a second round of downtime, towing and labor.',
    'Communication': 'On-time diagnoses and updates let you plan loads instead of chasing the shop.',
    'Owner\'s favourite truck brand': 'A personal brand preference says nothing about how well the vendor repairs trucks.'
  },
  addOptions: [
    { text: 'Labor rate alone, as the main measure', correct: false, why: 'Rate is part of cost, but judging on rate alone hides comebacks and slow repairs.' },
    { text: 'How friendly the service writer sounds on the phone', correct: false, why: 'A pleasant manner isn\'t a measure; communication means on-time diagnoses and useful updates.' }
  ]
});

/* m3.l1 Symptom → Failure → Root Cause */
repairExercise('expert.m3.l1', 'Sort each finding.', { why: {
  'Truck overheating': 'Overheating is what the driver sees and reports, so it is the symptom.',
  'Water pump leaking': 'The pump is the component that actually failed and let coolant out.',
  'Wrong coolant mix': 'The wrong mix is why the seal broke down early; fixing it stops pumps failing again.',
  'Drivers had no approved coolant': 'This is the process gap behind the wrong mix, and you can change it with a top-off standard.'
} });
repairExercise('expert.m3.l1', 'Where do you get evidence?', {
  why: {
    'Repair history': 'Dates, mileage, parts and vendors show when and how often the same failure came back.',
    'Driver reports': 'Drivers see the symptoms first; their reports and inspection notes show when trouble started.',
    'Returned parts': 'A failed part can be inspected to show how it failed, such as wear, heat or contamination.',
    'Fault code history': 'Telematics records which faults appeared and when, often before the breakdown.',
    'A supervisor\'s hunch': 'A hunch is an assumption; it may point where to look, but it proves nothing.'
  },
  addOptions: [
    { text: 'What another coordinator thinks usually causes it', correct: false, why: 'An opinion is a lead to check, not evidence; root-cause work needs records, data or the part.' },
    { text: 'The part maker\'s sales brochure', correct: false, why: 'Marketing claims say nothing about why this part failed on this truck.' }
  ]
});
repairExercise('expert.m3.l1', 'Someone says "the driver must have abused it."', { why: {
  'Ask what evidence shows that': 'Asking for evidence keeps the review on facts: ECM data or reports may support the claim, or rule it out.',
  'Accept it and close': 'Closing on a guess leaves any real cause in place, so the failure can come back.',
  'Add it as the root cause': 'Writing down a guess as the cause makes it look proven and stops the search.',
  'Change the driver': 'Moving the driver acts on blame with no proof, and the truck may fail again with someone else.'
} });

/* m3.l2 RCA in Practice: The Repeat Failure */
repairExercise('expert.m3.l2', 'Which were contributing factors for T-120?', { why: {
  'A failing sensor since April': 'The dealer later found a failed sensor; it may have been failing since April and blocking regens.'
} });
repairExercise('expert.m3.l2', 'What does each action address?', { why: {
  'Monitor regen data': 'Watching regen data after the repair shows whether the fix really held.',
  'Idling guidance': 'Heavy idling kept the exhaust too cool to burn off soot, so cutting it removes a contributing factor.',
  'Check warranty on April/May work': 'Repeat work within months may be covered, so checking can win back money already spent.',
  'Review similar idle profiles': 'Other units that idle as much may be heading for the same derates, so you prevent them elsewhere.'
} });
repairExercise('expert.m3.l2', 'Why do repeat failures persist across vendors?', { why: {
  'Each shop sees only': 'Without the history, each shop fixes today\'s symptom and never sees the pattern, so send it with the truck.',
  'Vendors don\'t know how to clean': 'The DPF was cleaned properly; the problem was that nobody asked why it kept loading.',
  'Drivers report faults too late': 'The derates were reported promptly; late reporting isn\'t what made the repairs repeat.',
  'Codes can\'t be read': 'All three shops read the codes; what they lacked was the earlier history.'
} });

/* m4.l1 Running Parallel Workstreams */
repairExercise('expert.m4.l1', 'Which workstream does each action belong to?', { why: {
  'Confirm warning triangles': 'Warning devices protect the driver and other road users, so they belong to the safety track.',
  'Ask the dealer for parts': 'Parts decide when the truck can be fixed, which is the repair track.',
  'Ask dispatch for a recovery tractor': 'A backup tractor protects the freight and the delivery, which is the load track.',
  'Book a hotel for the driver': 'Looking after the driver while the truck is down is the people track.'
} });
repairExercise('expert.m4.l1', 'Which workstream is each task?', { why: {
  'Driver off the shoulder': 'Getting the driver clear and warning devices out protects people, so safety comes first.',
  'Parts ETA from the vendor': 'Parts timing decides when the truck is fixed, which is the repair track.',
  'Swap plan with dispatch': 'A swap protects the freight and the delivery, which is the load track.',
  'Hotel and hours for the driver': 'Lodging and legal driving hours are about looking after the driver, the people track.',
  'Approval above your limit': 'Getting money approved within the rules is the cost track.'
} });
repairExercise('expert.m4.l1', 'At any moment you ask:', {
  why: {
    'What is the next decision?': 'Naming the next decision keeps you working on what moves the truck and load forward.',
    'Who makes it?': 'Each decision has an owner; knowing who tells you whom to brief.',
    'What information do they need?': 'Once you know what the decision-maker needs, your job is to get it to them.',
    'Who caused the breakdown?': 'Blame doesn\'t help now; causes are reviewed after the event, with evidence.'
  },
  addOptions: [
    { text: 'Which caller is the most senior?', correct: false, why: 'Rank doesn\'t set the order; the decision that moves the truck and load comes first.' },
    { text: 'Which task is quickest to finish?', correct: false, why: 'Clearing easy tasks feels productive but can leave the decision that matters waiting.' }
  ]
});
repairExercise('expert.m4.l1', 'Dispatch, the customer\'s contact and your manager', { why: {
  'A fixed update rhythm': 'When everyone knows when the next update comes, the status calls stop and you can work the case.',
  'Answer each call as it comes': 'Answering every call fills your time with status and leaves the next decision waiting.',
  'Stop answering until': 'Silence leaves dispatch and the customer guessing, and they call even more.',
  'Ask your manager to take over': 'Handing off doesn\'t fix the call volume; a set update rhythm does.'
} });

/* m4.l2 Simulation: Breakdown Under Pressure */
repairExercise('expert.m4.l2', 'Which workstream does each task belong to?', {
  why: {
    'Book a mobile tech': 'A diagnosis finds the fault, the first step to fixing the truck itself.',
    'Find a spare tractor': 'A nearby tractor is a backup way to deliver the load if the repair runs long.',
    'Check parts availability': 'Finding the part is what lets the repair finish sooner.',
    'Ask the broker if delivery': 'Moving the delivery time is a recovery option on the customer side, not part of the repair.',
    'Approve the tow': 'The tow gets the truck to the shop that will repair it.'
  },
  categories: ['Repair', 'Recovery plan', 'Inform and record'],
  addItems: [
    { text: 'Send dispatch the ETR and how confident you are', answer: 'Inform and record', why: 'This doesn\'t fix the truck or move the load; it lets dispatch plan with honest timing.' },
    { text: 'Log each decision with its time in the case', answer: 'Inform and record', why: 'A time-stamped record supports the review, billing and any claim afterwards.' }
  ]
});
repairExercise('expert.m4.l2', 'What should your update to dispatch include?', {
  why: { 'Unit, location and status': 'Dispatch first needs to know which truck, where it is and whether it can move.' },
  addOptions: [
    { text: 'The best-case ETR only, so dispatch stays calm', correct: false, why: 'A best case given as if certain is a listed mistake; dispatch needs the range and your confidence.' },
    { text: 'The shop\'s labor rate and parts prices', correct: false, why: 'Cost details go to your approver; dispatch needs timing and options to plan the load.' }
  ]
});

/* m5.l1 Building a Vendor Scorecard */
repairExercise('expert.m5.l1', 'Which criterion does each piece of data measure?', { why: {
  'Same brake issue back': 'A repair that fails again within 30 days is a comeback, the scorecard\'s quality measure.',
  'Diagnosis call came 6 hours': 'Missing a promised update time is a communication failure, even if the repair itself is fine.',
  'Invoices average 18%': 'Comparing invoices with approved estimates measures cost accuracy, not speed or quality.'
} });
repairExercise('expert.m5.l1', 'Which make a vendor comparison fair?', {
  why: { 'The number of jobs beside': 'A rate from a handful of jobs can swing on one bad day, so show how many jobs it rests on.' },
  addOptions: [
    { text: 'Treating a 5-job rate the same as a 40-job rate', correct: false, why: 'With only 5 jobs one bad day decides the rate; show the job count and wait for more.' },
    { text: 'Comparing a tire shop\'s repair times with an engine shop\'s', correct: false, why: 'Tire and engine jobs take very different times; compare like with like or score by job type.' }
  ]
});

/* m5.l2 Managing Vendor Relationships */
repairExercise('expert.m5.l2', 'Which message to a shop works best?', { why: {
  '"3 of our last 9 repairs': 'It names the units and the numbers and asks for a meeting, so the shop knows what to look at and when.',
  '"Your work has been bad': 'No cases and a hostile tone put the shop on the defensive with nothing to fix.',
  '"We\'re thinking of moving': 'A threat with no data gives the shop no way to improve and damages the relationship.',
  '"Some repairs had issues': 'Without units, dates or an ask, the shop can\'t tell which jobs to review.'
} });
repairExercise('expert.m5.l2', 'What does the fleet owe a good vendor?', {
  why: {
    'Clear approval rules': 'Known limits and steps stop the shop doing work you never approved, and stop arguments later.',
    'Unlimited approval for any repair': 'Approvals stay controlled by limits; a blank cheque removes the fleet\'s check on cost.'
  },
  addOptions: [
    { text: 'All your work, whatever its scorecard shows', correct: false, why: 'Work follows performance; guaranteeing all your work removes the reason to stay good.' },
    { text: 'Paying invoices without checking them against estimates', correct: false, why: 'Paying on agreed terms doesn\'t mean skipping checks; invoices are still matched to approved estimates.' }
  ]
});

/* m6.l1 Identifying Warranty Opportunities */
repairExercise('expert.m6.l1', 'Should you investigate warranty before approving?', {
  categories: ['Check warranty', 'Unlikely', 'Open recall'],
  addItems: [
    { text: 'Brake valve on a unit whose VIN check shows an open recall for that valve', answer: 'Open recall', why: 'The manufacturer pays to fix a recalled part, so book it with an authorized dealer instead of paying a shop.' },
    { text: 'Steer tire whose DOT code matches a tire recall', answer: 'Open recall', why: 'Tires are recalled by the DOT code on the sidewall; a match means the tire maker\'s recall program replaces it.' }
  ]
});
repairExercise('expert.m6.l1', 'Match each coverage.', { why: {
  'New vehicle defects': 'The base warranty covers a new truck for a set time or mileage, counted from its in-service date.',
  'Engine or transmission terms': 'Major components often have their own terms, tracked by the component\'s serial number.',
  'Purchased coverage beyond base': 'An extended warranty is bought separately; its contract sets the terms and any deductible.',
  'A shop\'s repair, months or miles': 'A shop guarantees its own parts and labor for a period, found on the earlier repair order.'
} });
repairExercise('expert.m6.l1', 'T-122 needs a brake valve.', { why: {
  'Have the recall done': 'The recall means the manufacturer pays for the fix, done by a dealer authorized to do recall work.',
  'Replace it at the usual shop': 'The fleet pays for work the manufacturer would have done free, and the recall may stay open.',
  'Ignore the recall': 'A failing part that is also under recall is exactly what the recall covers.',
  'Wait until the next PM': 'The valve needs replacing now and it is a brake part, so it can\'t wait for the PM.'
} });
repairExercise('expert.m6.l1', 'When do you check warranty?', { why: {
  'Before approving the repair': 'Checking first lets the claim be set up and the work sent to a facility that can file it.',
  'When the invoice is paid': 'After payment, recovering money is much harder, and the failed part may be gone.',
  'Only for trucks under one year': 'Shop repair warranties and component coverage apply to older trucks too.',
  'When the shop suggests it': 'Shops rarely raise warranty first; checking is the coordinator\'s job.'
} });

/* m6.l2 Warranty Communication and Documentation */
repairExercise('expert.m6.l2', 'Is each repair worth a warranty check?', {
  why: {
    'Alternator fails 5 months': 'The same part failing months after a shop fitted it is the classic case for the shop\'s warranty.',
    'Mirror broken by a driver': 'Hitting a pole is damage, not a defect in the part, so warranty doesn\'t cover it.',
    'Turbo fails on a 9-month-old': 'A failure this early on a new truck is likely covered by the manufacturer\'s warranty.',
    'Tires worn after 120,000': 'Wearing out after long use is normal wear, which warranties don\'t cover.'
  },
  categories: ['Check warranty', 'Normal wear', 'Damage, not a defect'],
  answers: { 'Mirror broken by a driver': 'Damage, not a defect', 'Tires worn after 120,000': 'Normal wear' },
  addItems: [
    { text: 'Brake pads worn out after two years', answer: 'Normal wear', why: 'Pads are meant to wear down with use; two years of service is expected wear, not a defect.' },
    { text: 'Trailer door bent when it hit a dock', answer: 'Damage, not a defect', why: 'A collision caused the damage, so it isn\'t a warranty matter.' }
  ]
});
repairExercise('expert.m6.l2', 'What goes in the claim packet?', {
  why: {
    'VIN and mileage at failure': 'They identify the exact unit and show the failure happened inside the warranty limits.',
    'The original repair order': 'It shows when and where the part was fitted, which starts the warranty clock.',
    'Technician diagnosis': 'The findings and codes show what failed and why, which the warrantor reviews.',
    'The failed part, if requested': 'Many warrantors inspect the part before paying, so it must not be thrown away.',
    'The driver\'s opinion of the shop': 'An opinion isn\'t evidence and doesn\'t show the part failed within warranty.'
  },
  addOptions: [
    { text: 'What the fleet has spent at that shop this year', correct: false, why: 'Spend history doesn\'t prove this part failed within its warranty window.' },
    { text: 'Photos of the truck\'s paint and interior', correct: false, why: 'Photos help only when they show the failed part or the failure the claim is about.' }
  ]
});

/* m7.l1 Escalation and Difficult Conversations */
repairExercise('expert.m7.l1', 'Place each sentence in the SBAR structure.', { why: {
  'Five units are down': 'It says what is happening right now, in one sentence: the situation.',
  'Our main shop lost': 'It explains the context behind today\'s problem: the background.',
  'Without added capacity': 'It is your judgment of what will happen and the risk: the assessment.',
  'Approve overflow to Dealer C': 'It says what you propose and need from the reader: the recommendation.'
} });
repairExercise('expert.m7.l1', 'Which SBAR part is each line?', { why: {
  'T-120 down, third derate': 'This is what is happening now, the situation the reader must grasp first.',
  'Repairs at three vendors': 'The repair history is the context the reader needs: the background.',
  'Likely root cause unresolved': 'This is your reading of the facts, the assessment.',
  'Approve $450 diagnosis': 'A specific ask with a deadline is the recommendation.'
} });
repairExercise('expert.m7.l1', 'Escalate, or handle within your role?', {
  why: {
    'Estimate above your approval limit': 'Spending above your limit needs someone with the authority to approve it.',
    'Routine PM booking': 'Booking PMs is everyday coordinator work, inside your role and procedure.',
    'Manager asks to release a truck': 'A safety-critical defect is never released, so pressure to move it goes up the line.',
    'Vendor ETR update to dispatch': 'Passing repair timing to dispatch is part of your normal job.'
  },
  categories: ['Escalate', 'Handle', 'Route through operations'],
  addItems: [
    { text: 'A customer asks maintenance for a direct repair update', answer: 'Route through operations', why: 'Customers are normally handled by operations or customer service; give them your facts to pass on.' },
    { text: 'A broker calls you asking why the load will be late', answer: 'Route through operations', why: 'The broker is the customer on that load, so dispatch or customer service answers, using your ETR.' }
  ]
});
repairExercise('expert.m7.l1', 'A customer wants a direct update from maintenance.', { why: {
  'Coordinate through operations': 'Operations or customer service own the customer conversation unless your company gives you that role.',
  'Call the customer directly': 'Going around operations risks mixed messages, and repair history isn\'t what a customer needs.',
  'Ignore the request': 'The request still needs an answer; route your facts to whoever speaks to the customer.',
  'Ask the driver to update': 'Drivers aren\'t the channel for customer updates, and they may not have the full picture.'
} });

/* m7.l2 Leadership Scenarios (trust habits stay two-way: build or lose) */
repairExercise('expert.m7.l2', 'Does each habit build or lose trust?', { why: {
  'ETRs that hold': 'When your times prove right, people plan on them and start trusting your word.',
  'Promises not followed up': 'Each missed follow-up teaches people they must chase you, which loses trust.',
  'Bringing options with a problem': 'Options make you useful: the other person can decide instead of solving it alone.',
  'Hopeful ETRs that slip': 'Optimistic times that slip make every later ETR you give less believable.'
} });
repairExercise('expert.m7.l2', 'Who needs this message most?', { why: {
  'Unit down, ETR 15:00': 'Dispatch has to re-plan loads now, so the status and ETR go to them first.',
  'Repair costs rising': 'A cost trend calls for a decision on budget or replacement, which is the fleet manager\'s.',
  'Full repair history': 'The shop needs the history to diagnose a repeat instead of fixing only today\'s symptom.'
} });
repairExercise('expert.m7.l2', 'Taking a rising-cost unit to the fleet manager', {
  why: {
    'The numbers and trend': 'Cost and downtime figures over time are the evidence the decision rests on.',
    'Options with costs': 'Choices with prices, such as repair, overhaul or replace, let the manager decide quickly.',
    'Your recommendation': 'You know the unit best, so lead with what you would do and why.',
    'A complaint about the shop': 'A complaint alone isn\'t analysis and doesn\'t help the manager decide about the unit.'
  },
  addOptions: [
    { text: 'Every invoice for the unit, with no summary', correct: false, why: 'Raw invoices make the manager do your analysis; bring the trend and the options instead.' },
    { text: 'Just the problem, asking what they want done', correct: false, why: 'A problem with no options hands your work back to the manager.' }
  ]
});
repairExercise('expert.m7.l2', 'Which belong on your self-check?', {
  why: {
    'Do I lead escalations with the ask?': 'Leading with the ask is what makes an escalation quick to act on.',
    'Do I present options': 'Options with a problem are what make you useful to the people you depend on.',
    'Do I follow up on commitments?': 'Follow-through is where trust and influence without authority come from.',
    'Do I avoid escalating': 'Avoiding escalation to look capable is a mistake; escalate early when needed.'
  },
  addOptions: [
    { text: 'Do I give the best-case ETR so people stay calm?', correct: false, why: 'Hopeful ETRs that slip lose trust; honest ETRs with your confidence build it.' },
    { text: 'Do I copy senior managers on every message?', correct: false, why: 'Copying managers doesn\'t earn trust; reliable information and follow-through do.' }
  ]
});

/* m8.l1 Operating Under Disruption */
repairExercise('expert.m8.l1', 'Which level is each?', { why: {
  'Driver in dangerous weather': 'A person at risk always comes first, before any truck or load.',
  'Steering fault': 'A steering defect makes the truck unsafe to move, so it is a safety-critical defect.',
  'Reefer load with hard deadline': 'The cargo spoils or misses its deadline if it waits, so it is time-critical.',
  'Wiper blade on a parked': 'A parked empty unit with a small defect can be fixed later, so it is routine work.'
} });
repairExercise('expert.m8.l1', 'How do you stretch limited capacity?', {
  why: {
    'Bays to highest combined impact': 'Scarce bays go where safety and operational impact are highest, not to whoever is next.',
    'Mobile service for jobs': 'Light jobs done on site keep bays free for heavy work.',
    'Overflow vendor when downtime': 'A higher rate is worth paying when the downtime it saves costs more.',
    'First come, first served': 'Call order ignores impact; a lamp could take a bay a brake job needs.'
  },
  addOptions: [
    { text: 'Give bays to the cheapest repairs first so more trucks move', correct: false, why: 'Cheap and quick doesn\'t mean important; impact decides who gets a bay.' },
    { text: 'Keep routine PMs in the bays to stay on schedule', correct: false, why: 'Routine work is deferred in a surge so bays go to units with real impact.' }
  ]
});
repairExercise('expert.m8.l1', 'In a disruption, drivers may run out of hours', { why: {
  'Coordinate with dispatch and safety': 'Hours, lodging and safety are shared with dispatch and the safety team, and welfare stays a priority.',
  'Leave drivers to sort out lodging': 'A stranded driver without lodging is a welfare and safety risk the fleet has to manage.',
  'Ask drivers to keep going': 'Driving past legal hours or in dangerous weather puts the driver and the public at risk.',
  'Handle hours questions yourself': 'Hours of service belong to dispatch and safety; acting alone risks a wrong call.'
} });

/* m8.l2 Disruption Drill */
repairExercise('expert.m8.l2', 'Where does each job go?', {
  why: {
    'Engine diagnosis with derate': 'A derate diagnosis takes long labor and shop equipment, so it needs a bay.',
    'Lamp out on a trailer': 'A lamp is a quick job a mobile technician can do on site, keeping a bay free.',
    'Brake chamber and linings': 'Brake work needs a lift and heavy tools, so it goes to a bay.',
    'Flat tire': 'Tire service comes to the truck, so it doesn\'t need a bay.'
  },
  categories: ['Bay', 'Mobile', 'Defer until the surge ends'],
  addItems: [
    { text: 'Torn seat cover on a spare tractor', answer: 'Defer until the surge ends', why: 'It isn\'t a safety item and the tractor isn\'t needed today, so it waits until bays and techs are free.' },
    { text: 'Faded decal on an empty trailer in the yard', answer: 'Defer until the surge ends', why: 'Cosmetic work is routine; in a surge it is scheduled for later.' }
  ]
});
repairExercise('expert.m8.l2', 'Dispatch wants an empty trailer\'s lamp', { why: {
  'Driver first, then plan the lamp': 'A person in danger comes first; the lamp is a light job mobile service can do afterwards.',
  'Fix the lamp first': 'Dispatch\'s need for the trailer doesn\'t outrank a driver who is at risk.',
  'Send both jobs to the same bay': 'Call order ignores triage, and a lamp doesn\'t need a bay at all.',
  'Ask dispatch to decide': 'Life safety isn\'t a choice to hand over; it comes first whatever dispatch needs.'
} });

/* m8.l3 After-Action Reviews */
repairExercise('expert.m8.l3', 'Sort each statement.', {
  why: {
    'The tow took four hours': 'A fact from the timeline of the event, so it goes under what happened.',
    'Nobody had checked that lane': 'The out-of-date tow list explains why the tow was slow, so it is a cause.',
    'Two loads missed appointments': 'A result recorded in the timeline, so it is what happened.',
    'PM slots were lost': 'Losing PM slots explains why units missed winter prep: a cause.'
  },
  categories: ['What happened', 'Why', 'What changes'],
  addItems: [
    { text: 'Check each lane\'s tow list every quarter, with an owner', answer: 'What changes', why: 'An owned, repeatable step that fixes the cause is an action for next time.' },
    { text: 'Winter-prep tracker reviewed weekly, owner J. Taylor', answer: 'What changes', why: 'It changes the process before next winter and has a named owner.' }
  ]
});
repairExercise('expert.m8.l3', 'Which is a strong AAR action?', { why: {
  'Winter-prep tracker': 'It is a specific process change with a named owner and a due date, so it can be checked later.',
  'Everyone should prepare better': 'With no owner, no date and no specific step, nothing is likely to change.',
  'Remind the team to be careful': 'A reminder changes no process, so the same gap is there next winter.',
  'Note that the cold snap': 'Describing the weather explains nothing you can act on.'
} });
repairExercise('expert.m8.l3', 'What belongs under "worked well"?', {
  why: {
    'Triage by life safety': 'Putting people first worked, so it is a habit to keep for the next event.',
    'Hourly leadership updates': 'A steady update rhythm cut interruptions, so record it to repeat it.',
    'Gelled-fuel no-starts': 'This is what happened during the event, not something that worked.'
  },
  addOptions: [
    { text: 'PM slots lost to a shop closure in November', correct: false, why: 'That is the cause of the gap, the why, not something that went well.' },
    { text: 'A winter-prep tracker with an owner and a due date', correct: false, why: 'That is the change for next time, not something that worked during the event.' }
  ]
});

/* m9.l1 Telematics and Remote Diagnostics */
repairExercise('expert.m9.l1', 'Assign each alert to a tier.', { why: {
  'Air pressure dropping': 'Falling air pressure means the brakes may not work properly, a safety-critical fault to act on now.'
} });
repairExercise('expert.m9.l1', 'Which tier?', { why: {
  'Low oil pressure': 'Running on low oil pressure can wreck an engine within minutes, so the driver is contacted at once.',
  'DEF fault, derate risk': 'An aftertreatment fault can bring a derate, so a shop visit is planned the same day.',
  'Minor code fixable at next PM': 'It can wait without risk, so it is combined with the next planned visit.',
  'Inactive one-time code': 'A code that came once and stopped is trended; act if it comes back.'
} });
repairExercise('expert.m9.l1', 'An aftertreatment fault with derate shows', { why: {
  'Send the unit to a shop that can': 'The code tells you the kind of shop needed, one with aftertreatment software and skills, so it is fixed first time.',
  'Send it to the nearest shop': 'The nearest shop may lack the software or experience, which means a second trip.',
  'Wait for the driver to call': 'Telematics exists so you can act before the driver calls and before it gets worse.',
  'Clear the code remotely': 'Clearing a code hides the fault; it doesn\'t repair anything.'
} });
repairExercise('expert.m9.l1', 'T-120\'s active alerts rise', { why: {
  'Plan a proactive dealer visit': 'A rising row of alerts shows a unit heading for a roadside failure, so get it checked first.',
  'Mute T-120\'s alerts': 'Muting removes the warning without fixing the fault behind it.',
  'Wait for a stop-engine alert': 'By the time a stop-engine alert shows, the truck may already be stranded.',
  'Ask the driver to ignore': 'Telling a driver to ignore a warning lamp is unsafe and leaves the fault growing.'
} });

/* m9.l2 Building a Data-Driven Maintenance Program (leading vs lagging stays two-way) */
repairExercise('expert.m9.l2', 'Classify each metric.', { why: {
  'Units with PM overdue': 'Missed PMs raise the chance of failures in the weeks ahead, so they warn early.',
  'Open safety defects': 'Open defects are known risks not yet fixed, which predict trouble ahead.',
  'Quarterly maintenance cost per mile': 'Cost per mile is totalled after the money is spent, so it reports the past.'
} });
repairExercise('expert.m9.l2', 'Which decision does each rule enable?', { why: {
  'Standard system codes': 'Coded systems let you group and count repairs, which shows trends by system.',
  'Meter reading on every event': 'PM due points, warranty limits and MTBF all need the miles or hours at each event.',
  'Complaint, cause, correction': 'Recording what failed and why is what root-cause work and repeat detection need.',
  'Down and released timestamps': 'Down and released times give the hours each unit was out, the base of downtime KPIs.'
} });
repairExercise('expert.m9.l2', 'Sort each indicator.', { why: {
  'Open DVIR defects': 'Defects drivers reported but nobody fixed yet point to failures still to come.',
  'Road calls': 'Road calls count failures that already happened, so they report the past.',
  'Overdue inspections': 'Missed inspections raise the chance of defects going unnoticed, which predicts trouble.',
  'Cost per mile': 'Spend per mile is worked out after the fact, so it reports results.'
} });
repairExercise('expert.m9.l2', 'What feeds a maintenance system?', {
  why: {
    'Telematics': 'Fault codes, meter readings and idle time arrive from the truck automatically.',
    'DVIRs': 'Driver inspection reports bring in defects found before and after each trip.',
    'Work orders and invoices': 'They record what was repaired and what it cost, by unit and vendor.',
    'Inspections': 'Annual and roadside inspection results show defects and compliance status.',
    'Drivers\' personal messages': 'Personal messages are private and say nothing reliable about a unit\'s repairs.'
  },
  addOptions: [
    { text: 'Fuel prices from a news site', correct: false, why: 'Market fuel prices don\'t describe your trucks\' condition or repairs.' },
    { text: 'A competitor fleet\'s repair records', correct: false, why: 'Another fleet\'s data isn\'t yours to hold and doesn\'t describe your units.' }
  ]
});
