/* ===========================================================================
   EXPLANATIONS, second pass — the last explanations under six words.
   Same mechanism as 03zz7b-explanations.js: each entry is
   [start of the question, new explanation], the build stops if the question
   at that position has changed, and questions, options and answers are
   unchanged, so review lists and progress stay valid. Each new explanation
   says why the right answer is right and why the tempting wrong ones are not,
   using only what the lesson teaches.
   =========================================================================== */
const EXPLANATIONS_2 = {
  'beginner.m3.l4': { 3: ['A reefer won\'t hold', 'The reefer unit is its own refrigeration system, so it needs a refrigeration service vendor. A tire vendor or body shop can\'t repair it, and towing the trailer first wastes time while the load warms.'] },
  'beginner.m7.l2': { 5: ['What do fleet managers want first?', 'Managers decide, so lead with the decision you need, what it costs and the risk. A full call history or price list buries the ask, and the driver\'s opinion of the shop isn\'t a basis for a decision.'] },
  'advanced.m1.l2': { 4: ['A unit is overdue because the shop', 'The fix depends on why it is overdue. Here the cause is capacity, so book another slot or another shop. Stopping loads or reminding the driver doesn\'t create a bay, and marking it OK hides an overdue PM.'] },
  'advanced.m2.l1': {
    4: ['An inactive code means', 'An inactive code was stored earlier and isn\'t happening now. It doesn\'t mean the control module failed or that the truck must stop, and it isn\'t proof of a repair: it is history worth trending.'],
    5: ['A red STOP ENGINE lamp', 'A red stop-engine lamp means stop safely as soon as possible. Driving on to a shop or reading the code while moving risks engine damage and the driver\'s safety, and the lamp won\'t step down to amber on its own.']
  },
  'advanced.m2.l2': {
    3: ['One symptom, low power, can have', 'Low power is a symptom with many possible causes: fuel, air, sensors, aftertreatment and more. Assuming the DPF, waiting for a code, or taking the driver\'s guess skips the diagnosis that finds the real cause.'],
    4: ['The report has a plan A and a plan B', 'Give dispatch both ETRs and the condition that decides between them, so they can plan for either. Presenting plan A as certain, or giving no ETR at all, leaves dispatch planning blind.']
  },
  'advanced.m2.l3': { 6: ['A third forced regen in a month', 'Repeated forced regens mean something upstream is still loading the DPF. The regens clear the symptom, not the cause. Frozen DEF and idling can matter, but three in a month points to a fault that needs diagnosis.'] },
  'advanced.m3.l1': { 3: ['How is a labor line calculated?', 'Labor is hours × the shop\'s hourly rate. Parts are a separate line, so multiplying parts by the rate or hours by parts cost mixes two lines, and a flat fee is a different pricing method.'] },
  'advanced.m4.l2': { 3: ['How is towing often billed?', 'Towing is usually billed as a hookup fee plus mileage and hourly time, which is why long tows add up fast. It isn\'t normally a flat fee for any distance, or priced on cargo weight or the repair\'s value.'] },
  'advanced.m4.l3': {
    5: ['How many tires are on a standard five-axle', 'Eighteen: 2 on the steer axle, 8 on the two drive axles and 8 on the two trailer axles. That is where the name "18-wheeler" comes from.'],
    7: ['Who is the authority on how tread rules', 'Your safety department decides how tread rules apply to your fleet. The tire vendor, the driver and the shop can report what they measure, but they don\'t set the fleet\'s policy.']
  },
  'advanced.m5.l2': { 3: ['A part is very likely needed and diagnosis', 'Ordering the likely part while diagnosis runs puts the two steps in parallel and shortens downtime. Waiting for the full report adds the order time on top; approving a repair before diagnosis skips the facts.'] },
  'advanced.m6.l2': {
    3: ['Why raise recovery early when ETR', 'Recovery options such as a repower or a swap disappear as the day goes on. Raising it early keeps them open. It isn\'t about dispatch preference, shop speed or rental prices.'],
    4: ['Who chooses the recovery option?', 'You give the facts (ETR, confidence, location); dispatch chooses the recovery because it owns the load and the customer. The shop, driver and tow company give input but don\'t decide.']
  },
  'advanced.m7.l1': {
    4: ['A vendor\'s repairs keep coming back', 'Comebacks are a quality signal. Track them by vendor and raise it with facts. A low price doesn\'t offset repeat repairs, avoiding the area isn\'t a fix, and waiting for a big failure costs more.'],
    5: ['Why track open repairs?', 'Open repairs need follow-ups and ETR checks, or they stall. Tracking them isn\'t for ranking technicians, choosing tire sizes or setting home time.']
  },
  'advanced.m8.l1': {
    3: ['CPM is calculated as', 'Cost per mile is maintenance cost divided by miles driven. Dividing miles by cost flips it, and repairs per unit or labor hours per mile measure different things.'],
    5: ['Why is PM compliance a strong cost-control', 'Reactive repairs bring hidden costs: tows, after-hours premiums, downtime and recovery. Keeping PMs on time avoids many of them. It isn\'t because of shop discounts or because it changes the CPM formula.']
  },
  'advanced.m8.l2': {
    3: ['The cheapest invoice is', 'The lowest invoice can still be the most expensive repair once downtime and comeback risk are added. A low rate isn\'t a sign of quality and isn\'t the total cost.'],
    4: ['Downtime $800/day', 'Count downtime: A is $1,200 + 3 days × $800 = $3,600; B is $1,550 today. B costs less in total even though its invoice is $350 higher.'],
    5: ['What should vendor comparisons include?', 'Compare the total: rate × hours, parts, fees, towing and downtime. The labor rate alone, the number of bays or the distance from the office leave out what the repair really costs.']
  },
  'advanced.m9.l1': { 3: ['A used part is the only one available', 'Used parts carry limited or no warranty, so confirm the condition and get approval before fitting it. Fitting it silently, ordering without checks or refusing on principle all skip that decision.'] },
  'advanced.m9.l2': {
    4: ['Unreturned cores are on the shelf', 'A core carries a deposit you get back when you return it. Cores left on the shelf, kept as spares or scrapped are lost money, and suppliers don\'t always chase them.'],
    5: ['What is safety stock for?', 'Safety stock is a buffer for busy weeks and late deliveries, so you don\'t run out. It isn\'t for parts nobody uses, for cores, or for making inventory look bigger.']
  },
  'expert.m1.l1': { 3: ['Brake linings are changed on a fixed schedule', 'Brakes can be measured, so condition-based replacement fits: change linings on measured wear. Running to failure is unsafe, and a longer fixed interval still ignores how fast each unit actually wears.'] },
  'expert.m1.l2': { 4: ['Why does clean data win replacement', 'Clean failure and cost data makes the business case for replacing a unit sound and hard to argue with. Finance still decides, and data doesn\'t set prices or replace the budget.'] },
  'expert.m1.l3': {
    3: ['A positive variance means', 'Variance = actual − budget, so a positive number means you spent more than planned: over budget. Under budget gives a negative variance, and on budget gives zero.'],
    4: ['You\'re 14% over budget from two engine', 'Explain, don\'t just report: give the cause, any warranty or other recoveries, and the trend without those two repairs. A bare figure, a budget request or blaming the shop gives leaders nothing to act on.']
  },
  'expert.m2.l1': {
    4: ['Two coordinators use different repeat windows', 'If two people define a repeat differently, their rates can\'t be compared. Agree one definition first. Averaging, picking the lower number or dropping the KPI all hide the problem.'],
    5: ['Repeat rate 4% → 11%', 'Repeats measure repair quality. With breakdowns flat, units aren\'t failing more on the road, so the rise points to diagnosis or repair quality slipping. Better PM or lower CPM wouldn\'t raise repeats.']
  },
  'expert.m2.l2': {
    3: ['1,000 available hours, 60 downtime hours', 'Availability = (1,000 − 60) ÷ 1,000 = 94%. 6% is the downtime share, and 96% or 60% come from mixing up the numbers.'],
    4: ['MTTR is high but MTBF is fine', 'MTTR measures how long repairs take; MTBF measures how often units fail. Failures are fine, so look at what slows repairs: approvals, parts and shop waits, not PM intervals or replacements.']
  },
  'expert.m3.l2': { 3: ['Why did T-120\'s repairs keep failing?', 'Each repair fixed the loaded DPF, the immediate failure, but nobody found why it kept loading. Poor cleaning, the driver or a wrong sensor were not the root cause in this case.'] },
  'expert.m4.l1': {
    3: ['Why a running time-stamped log?', 'The log is the record workstream: it holds every decision and time for the review afterwards. It doesn\'t replace updates to people, it isn\'t a vendor requirement, and it doesn\'t lower the repair cost.'],
    4: ['When should the load track start?', 'Run the load track alongside the repair track from the start, so recovery options stay open. Waiting for diagnosis, a slipped ETR or a dispatch request loses time.']
  },
  'expert.m7.l1': { 3: ['Which makes an escalation easy to act on?', 'A clear ask with a deadline lets the leader decide quickly. A full email thread hides the ask, a summary with no numbers can\'t be judged, and an apology isn\'t a request.'] },
  'expert.m7.l2': { 3: ['What makes an escalation lead with impact?', 'Put the ask first, then the facts behind it. Starting with history, an apology or the vendor\'s view makes the leader dig for what you need.'] },
  'expert.m8.l1': {
    3: ['Stranded driver on a narrow shoulder', 'Life safety first: the driver on a narrow shoulder is in danger now. The warming reefer is a load risk and the lamp is a defect; both come after, and call order doesn\'t set priority.'],
    4: ['When is an overflow vendor at a higher rate', 'Compare total cost: a higher rate is worth it when the downtime it saves costs more. A busy usual shop, routine work or being closer to the office aren\'t reasons on their own.']
  },
  'expert.m8.l2': {
    3: ['In a surge, the scarce resource is', 'In a surge, shop bays run out first, so keep them for heavy work that needs a bay. Phone lines, fuel cards and trailers aren\'t what limits repairs.'],
    4: ['Which job goes to mobile instead of a bay?', 'Light jobs such as a tire change go to mobile service, keeping bays for work that needs them. Derate diagnosis, a full brake job and engine fault checks need a shop.']
  },
  'expert.m8.l3': {
    3: ['Main goal of an after-action review?', 'An after-action review is blame-free and focused on improving the process. Finding someone to blame stops people talking, and closing the file or reporting costs isn\'t the purpose.'],
    4: ['When should the AAR happen?', 'Hold it soon after, while people remember and still care. Waiting for leadership or the year-end loses detail, and during the disruption people are still busy with it.']
  },
  'expert.m9.l1': { 4: ['What should you do with inactive one-time codes?', 'Inactive one-time codes belong in the watch tier: trend them over time to see if they repeat. Acting at once or sending the unit to a shop overreacts, and deleting them loses the history.'] },
  'expert.m9.l2': {
    3: ['Years of work orders say "fixed truck."', 'Standard system codes on each work order let you count road calls by system. Detailed invoices, a bigger budget or longer driver notes don\'t give data you can sort and trend.'],
    4: ['Why require a meter reading on every event?', 'PM timing, warranty claims and MTBF all depend on mileage or hours at each event. Shops don\'t set rates by it, it doesn\'t replace timestamps, and it isn\'t how drivers are paid here.']
  },
  'operations.m5.l1': { 5: ['The tender says "deliver Tuesday" with no time', 'Ask the customer for the time or window. A guessed 08:00, a blank field or the driver\'s preference become missed appointments when the receiver expects something else.'] },
  'operations.m6.l1': { 4: ['When is a handoff complete?', 'A handoff is complete when the next owner confirms they have it. An email can go unread, a hallway mention is forgotten, and the end of your shift doesn\'t move the work to anyone.'] },
  'opsadvanced.m6.l1': { 3: ['On a 20-truck board, which line goes to the top?', 'A driver on the shoulder with a warning light is a safety problem now, so it outranks every other line. A truck on plan, an empty in two days and a pay question can wait their turn.'] },
  'opsexpert.m3.l1': {
    3: ['Revenue $4,000,000, expenses $3,880,000', 'Operating ratio = expenses ÷ revenue = $3,880,000 ÷ $4,000,000 = 97%. 3% is the operating profit left, 103% would mean a loss, and 88% doesn\'t come from these numbers.'],
    5: ['When a KPI moves, what should the first question be?', 'Ask why it moved: the cause tells you what to change. Blame fixes nothing, hiding it delays the fix, and waiting for the next meeting loses time.']
  },
  'security.m2.l3': { 3: ['What comes first in any driver emergency?', 'People come before freight: the driver\'s safety is first in every emergency. The load\'s value, the appointment and the trailer\'s location matter only once the driver is safe.'] },
  'security.m3.l1': { 3: ['Which clue most often gives a phishing email away?', 'Lookalike domains with a swapped letter imitate real companies and are a common giveaway. Signatures, logos and send times are easy to copy or normal, so they prove nothing.'] },
  'afterhours.m4.l2': { 3: ['A driver says they are too tired after a late repair', 'Tell a tired driver to rest safely and replan the load. Asking for one more hour or suggesting coffee pressures them to drive tired, and calling it a refusal punishes them for a safety decision.'] },
  'afterhours.m5.l1': { 3: ['You think the fault is the same as last week', 'Judgments are fine in a case note if they are labelled as yours, such as "Agent\'s note". Writing a guess as fact misleads the day team, leaving it out loses a useful lead, and blaming the shop is opinion.'] },
  'afhexpert.m2.l2': {
    3: ['Who should review a draft decision guide?', 'The agents who use it know the hard 03:00 cases and where the wording fails. Vendors and customers don\'t work the desk, and a lawyer can check later but can\'t test whether it works on a call.'],
    4: ['A procedure says "use judgment" for warm reefers', 'Decision guides need real examples from your own fleet, so agents can see where the line is. Length, brand names and legal wording don\'t help an agent decide at 03:00.'],
    5: ['A weekly check shows a good, complete handoff', 'Feedback includes what was good: tell the agent, so they keep doing it. Saying nothing, hunting for a small fault or waiting for the yearly review all waste the moment.']
  },
  'afhexpert.m3.l1': {
    4: ['Where does the review timeline come from?', 'Build the timeline from records: case notes and phone records with times. Memory a week later, a complaint email or the vendor\'s account are partial or biased.'],
    5: ['A month after a change, nobody has checked it', 'Follow-up is the last step of a review: check whether the change worked. No complaints doesn\'t prove it worked, and closing or moving on leaves the review unfinished.']
  },
  'afhexpert.m3.l2': { 3: ['Time to first action fell, but more repairs were wrong', 'Read speed together with quality: acting faster but getting more repairs wrong is worse, not better. Speed alone isn\'t the goal, and removing the measure hides the problem.'] },
  'dispatch.m1.l1': { 4: ['A reload offer and a smoking-brakes call', 'Safety comes before cost: smoking brakes can mean a fire or a brake failure, so that call comes first. The reload can wait minutes, and arrival order or asking your lead doesn\'t change that.'] },
  'dispatch.m1.l2': { 4: ['Line haul $1,900 and fuel $260', 'The rate con total is line haul plus fuel: $1,900 + $260 = $2,160. $1,900 leaves out fuel, $1,640 subtracts it, and $2,260 is an adding error.'] },
  'dspexpert.m2.l1': { 2: ['A driver says they were promised home time', 'Check the facts first: load history, messages and what was promised. Siding with the dispatcher or the driver without facts is unfair, and telling them to settle it leaves the dispute open.'] },
  'safety.m3.l2': { 5: ['How long are records of duty status', 'Under 395.8(k), records of duty status and supporting documents are kept for 6 months. 3 months is too short, and 1 or 3 years are not the period the rule sets for these records.'] },
  'safety.m4.l1': { 4: ['How long is an annual inspection report kept?', 'Under 396.21 the annual inspection report is kept for 14 months. 12 months, 3 months and 3 years are not the period the rule sets.'] },
  'safety.m5.l1': { 3: ['A towed-vehicle crash goes in the accident register', 'Under 390.15 the accident register is kept for 3 years after the accident. 1 year and 6 months are too short, and 5 years isn\'t the rule.'] },
  'safexpert.m4.l1': { 4: ['A driver\'s events dropped from 8 to 1', 'Keep checking and recognize the improvement. Stopping monitoring or removing the camera ends the follow-up, and coaching the same clips again ignores the change.'] },
  'ttadvanced.m1.l2': { 5: ['An expedite costs $1,100', 'Extra cost needs the customer\'s approval before you book it. Billing afterwards, splitting with the carrier without asking or hiding it from the notes leads to disputes and unpaid charges.'] },
  'ttadvanced.m2.l1': { 5: ['A high-value load goes quiet', 'High-value loads use shorter thresholds, such as 30 minutes, because the cost of a theft is higher. Waiting longer or treating it like any other load gives thieves more time.'] }
};
TRACKS.forEach((t) => t.modules.forEach((m) => m.lessons.forEach((l) => {
  const list = EXPLANATIONS_2[`${t.id}.${m.id}.${l.id}`];
  if (!list) return;
  Object.entries(list).forEach(([i, [was, e]]) => {
    const q = (l.check || [])[i];
    if (!q || !q.q.startsWith(was)) throw new Error(`explanations-2 for ${t.id}.${m.id}.${l.id}#${i}: expected "${was}…", found "${q ? q.q.slice(0, 50) : 'no question'}"`);
    q.e = e;
  });
})));
