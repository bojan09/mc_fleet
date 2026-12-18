/* ===========================================================================
   AUDIT: OPERATIONS EXPERT AND DISPATCH EXPERT (December 2026)
   Beginner-clarity, accuracy and depth pass over the Operations Management
   (opsexpert) and Leading the Dispatch Floor (dspexpert) tracks. Runs after
   the lesson depth module and uses the helpers in 03zzz9z0-audit-helpers.js:
   - deepen2: why it matters, a worked example with real numbers, a weak vs
     good conversation, a common confusion, new practice and two new
     scenario checks per lesson (opsexpert.m1.l3 was deepened earlier, so it
     only gets repairs here);
   - repairExercise: explanations of 4+ words, multi-selects with 2+ wrong
     options, classify exercises with 3+ categories;
   - fixCheck: the six true/false checks in Dispatch Expert become scenario
     questions at the same position.
   Regulatory facts added here are cited in the audit report (49 CFR 385.13,
   387.307, 390.6, 392.3, 392.14; 49 U.S.C. 14706(e); DOE idling estimate;
   ATRI 2026 cost report; CVSA Roadcheck). Companies, people, units, loads and
   amounts in examples are fictional.
   =========================================================================== */

/* ---------- Operations Expert: Cost per Mile ---------- */
deepen2('opsexpert.m1.l1', {
  minutes: 23,
  body: [
    { h: 'Why it matters' },
    `Every "yes" to a load is a bet that the rate beats what the miles cost. If the fleet thinks a mile costs $1.90 when it really costs $2.20, every load priced between those two numbers looks profitable and loses up to 30 cents a mile. On a truck running 9,000 miles a month that can be $2,700 a month, per truck, that nobody sees until the year-end numbers.`,
    { h: 'Cost per mile and break-even per loaded mile' },
    `Two numbers get mixed up all the time. **Cost per mile** divides total cost by **all** miles, loaded and empty ([[Deadhead|deadhead]]). The **break-even rate per loaded mile** divides the same cost by loaded miles only, because only loaded miles are paid. With 15% empty miles, a $2.05 cost per mile means each loaded mile must bring in about $2.41 just to break even.`,
    { ig: 'formulas', icon: 'calc', title: 'Two numbers, two uses', items: [
      { t: 'Cost per mile', f: 'total cost ÷ total miles', d: 'What each mile you run costs. Use it to compare trucks and months.' },
      { t: 'Break-even per loaded mile', f: 'total cost ÷ loaded miles', d: 'What each paid mile must earn before any profit.' },
      { t: 'Quick conversion', f: 'cost per mile ÷ (1 − empty share)', d: '$2.05 ÷ 0.85 ≈ $2.41 when 15% of miles are empty.' }
    ], note: 'Compare a rate per loaded mile with the break-even per loaded mile, never with cost per total mile.' },
    { h: 'Worked example: one truck, two months' },
    { table: { head: ['', 'Busy month', 'Slow month'], rows: [
      ['Total miles', '9,000', '6,000'],
      ['Fixed cost (payment, insurance, overhead)', '$5,200', '$5,200'],
      ['Variable cost at $1.47 a mile', '$13,230', '$8,820'],
      ['Total cost', '$18,430', '$14,020'],
      ['Cost per mile', '$2.05', '$2.34']
    ] } },
    `Total spending fell by $4,410 in the slow month, yet every mile cost 29 cents more. That is the trap: a quiet month feels cheaper, but the trucks earn less against the same payments and insurance.`,
    { h: 'Talking about cost with a dispatcher' },
    { tabs: [
      { label: 'Fuel-only thinking', body: [
        { dialog: [['Dispatcher', 'This load pays $1.95 a mile. Fuel is about 62 cents a mile, so we make money.'], ['Manager', 'OK, book it.']] },
        { ul: ['Prices the load against fuel alone.', 'Forgets driver pay, maintenance and the fixed costs that run every day.'] }
      ] },
      { label: 'Full-cost thinking', body: [
        { dialog: [['Dispatcher', 'This load pays $1.95 a loaded mile for 500 miles and leaves the truck 120 miles from the next pickup.'], ['Manager', 'Our cost is $2.05 a mile. 620 miles is about $1,271 of cost against $975 of revenue, so about $296 short on its own.'], ['Dispatcher', 'The load out of there pays $2.60 for 700 miles. Together the two loads clear cost.'], ['Manager', 'Then book them as a pair and note why on the load.']] },
        { ul: ['Uses full cost per mile, empty miles included.', 'Judges the pair of loads together, then records the reason.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: your cost versus the benchmark', text: 'ATRI\'s 2026 cost report put the industry-average cost of running a truck in 2025 at about $2.34 a mile. That is an average across many fleets. Your own number can be well above or below it, depending on equipment age, lanes, pay and insurance. Price on your own number; use the benchmark to ask "why are we so different?"' } }
  ],
  practice: [
    { h: 'Work out cost and break-even' },
    { exercise: { type: 'extract', sourceLabel: 'Truck T-318, March (fictional)', source: 'Fixed costs: $5,600\nVariable cost: $1.50 per mile\nLoaded miles: 8,500\nEmpty miles: 1,500', fields: [
      { label: 'Total miles', accept: ['10000', '10,000'] },
      { label: 'Cost per mile ($)', accept: ['2.06', '$2.06'] },
      { label: 'Break-even per loaded mile ($)', accept: ['2.42', '2.424', '2.4235', '$2.42'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'Total miles 8,500 + 1,500 = 10,000. Variable cost $1.50 × 10,000 = $15,000; total cost $15,000 + $5,600 = $20,600. Cost per mile $20,600 ÷ 10,000 = $2.06. Break-even per loaded mile $20,600 ÷ 8,500 ≈ $2.42.' }] },
    { h: 'Fixed, variable or both?' },
    { exercise: { type: 'classify', prompt: 'How does each cost behave?', categories: ['Fixed (per month)', 'Variable (per mile)', 'Mixed (part fixed, part per mile)'], items: [
      { text: 'Insurance premium paid monthly', answer: 'Fixed (per month)', why: 'The premium is the same whether the truck runs 2,000 or 12,000 miles.' },
      { text: 'Diesel', answer: 'Variable (per mile)', why: 'Every mile driven burns fuel, so the cost rises with miles.' },
      { text: 'Dispatch and office salaries', answer: 'Fixed (per month)', why: 'Staff are paid the same in a slow month, so their cost per mile rises when miles fall.' },
      { text: 'Tires, replaced by miles run', answer: 'Variable (per mile)', why: 'Tread wears with distance, so tire cost follows the miles.' },
      { text: 'Truck lease: $2,100 a month plus 6 cents a mile over 10,000 miles', answer: 'Mixed (part fixed, part per mile)', why: 'The monthly payment is fixed and the excess-mile charge is variable.' },
      { text: 'Driver pay: a weekly minimum, or mileage pay if that is higher', answer: 'Mixed (part fixed, part per mile)', why: 'In slow weeks the minimum acts like a fixed cost; in busy weeks pay follows the miles.' }
    ] } },
    { h: 'Same lane, two trucks' },
    { exercise: { type: 'choose', prompt: 'Trucks A and B each have $5,600 fixed costs a month and $1.50 variable cost a mile. A runs 10,000 miles a month, B runs 7,000. A lane pays $2.15 per total mile. What is true?', options: [
      { text: 'It covers truck A ($2.06 a mile) but not truck B ($2.30 a mile)', correct: true, why: 'A: $5,600 ÷ 10,000 = $0.56 + $1.50 = $2.06. B: $5,600 ÷ 7,000 = $0.80 + $1.50 = $2.30.' },
      { text: 'It covers both, since variable cost is the same $1.50 for each', correct: false, why: 'Fixed cost per mile differs: B spreads the same $5,600 over fewer miles.' },
      { text: 'It covers neither, since fixed costs are $5,600 a month', correct: false, why: 'Fixed costs must be divided by miles before comparing with a per-mile rate.' },
      { text: 'Truck B is cheaper per mile because it burns less fuel in total', correct: false, why: 'Total fuel is lower, but fuel per mile is the same, and fixed cost per mile is higher.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Your fleet\'s cost is $2.10 a mile and its lanes average 20% empty miles. A broker offers $2.40 per loaded mile. Does that cover cost?', o: ['No: break-even is about $2.63 a loaded mile', 'Yes: $2.40 is 30 cents a mile over the $2.10 cost', 'No: it needs $2.52, which is cost plus 20%', 'Yes, as long as fuel stays under 70 cents a mile'], a: 0, e: 'Only loaded miles are paid, so divide cost per mile by the loaded share: $2.10 ÷ 0.80 ≈ $2.63. Comparing $2.40 with $2.10 mixes a loaded-mile rate with a total-mile cost, adding 20% to $2.10 gives the wrong number, and fuel alone is not the cost.' },
    { t: 'scenario', q: 'In a slow month total costs fell by $40,000, and leadership calls it a good month. What do you point out?', o: ['Cost per mile rose: fixed costs spread over fewer miles', 'Costs fell, so the margin on every load we hauled improved', 'Variable costs per mile rose because the trucks sat idle', 'Nothing changed, since cost per mile is set by the lanes'], a: 0, e: 'Fewer miles cut fuel and wear, but payments, insurance and overhead stay the same, so each mile carries more of them. Margins per load fall, variable cost per mile stays about the same, and cost per mile depends on the fleet\'s own costs and miles.' }
  ],
  takeaways: ['Cost per mile uses all miles; break-even per loaded mile uses paid miles only.', 'A quiet month can cut spending and still raise cost per mile.'],
  tips: ['Show both numbers, cost per mile and break-even per loaded mile, in every lane review.'],
  mistakes: ['Comparing a rate per loaded mile with a cost per total mile.']
});

/* ---------- Operations Expert: Pricing Lanes and Fuel Surcharge ---------- */
deepen2('opsexpert.m1.l2', {
  minutes: 22,
  body: [
    { h: 'Why it matters' },
    `Diesel can move 50 cents a gallon in a few weeks, and a contract lane usually runs a year. A lane priced in January with no surcharge can turn from profitable to losing by spring. The surcharge exists so that neither side gambles on diesel: the carrier is paid more when diesel rises, and the shipper pays less when it falls.`,
    { h: 'How the surcharge moves, in plain numbers' },
    `Most programs pay per mile: (index price − base price) ÷ assumed MPG. At 6.0 MPG, every 6 cents the index rises adds 1 cent a mile. On a 1,000-mile load, a 30-cent jump in diesel adds about $50 to the surcharge, which is about what a 6 MPG truck's extra fuel costs on that trip.`,
    { table: { head: ['EIA weekly diesel', 'Above the $1.25 base', 'FSC per mile at 6.0 MPG', 'On a 1,000-mile load'], rows: [
      ['$3.55', '$2.30', '$0.383', '$383'],
      ['$3.85', '$2.60', '$0.433', '$433'],
      ['$4.15', '$2.90', '$0.483', '$483']
    ] } },
    `The index is published weekly by the U.S. Energy Information Administration, as a national average and by region. Contracts say which price is used (national or regional), which week's price applies to a load, and the base price and MPG. Read those lines before you quote.`,
    { h: 'Quoting a contract lane' },
    { tabs: [
      { label: 'All-in, today\'s fuel', body: [
        { dialog: [['Customer', 'Can you do Chicago to Miami at $2.60 a mile all-in for the year?'], ['You', 'Diesel is cheap right now, so yes, $2.60 all-in works.']] },
        { ul: ['Locks today\'s fuel price in for twelve months.', 'Prices loaded miles only; nothing about the empty miles out of Miami.'] }
      ] },
      { label: 'Line haul plus a fuel table', body: [
        { dialog: [['Customer', 'Can you do Chicago to Miami at $2.60 a mile all-in for the year?'], ['You', 'We\'d quote $2.35 a mile line haul plus your fuel table, using the EIA national weekly price. Miami has little freight back north, so that rate includes the empty miles to reload.'], ['You', 'If you also ship northbound out of Florida, we can price both lanes together lower.'], ['Customer', 'Send it with the table attached, and I\'ll ask our Florida plant.']] },
        { ul: ['Separates line haul from fuel so diesel moves are shared fairly.', 'Explains the empty miles and offers a way to cut them.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: the surcharge is not a profit line', text: 'A fuel table should roughly cover the extra fuel, no more. If the table\'s MPG is higher than your trucks really get, it pays too little: at $3.85 diesel and a $1.25 base, a 7.0 MPG table pays $0.371 a mile, while trucks getting 6.2 MPG burn $0.419 a mile of extra fuel. That is about 5 cents a mile lost on every loaded mile. Check every table\'s MPG against your fleet\'s real MPG.' } }
  ],
  practice: [
    { h: 'Work out the surcharge' },
    { exercise: { type: 'extract', sourceLabel: 'Fuel table (fictional contract)', source: 'Base price: $1.20 a gallon\nAssumed MPG: 6.5\nEIA weekly diesel this week: $4.05 a gallon\nLoaded miles on the load: 1,300', fields: [
      { label: 'Surcharge per mile ($)', accept: ['0.44', '.44', '0.438', '0.4385', '$0.44'] },
      { label: 'Surcharge for the load ($)', accept: ['570', '570.00', '$570'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '$4.05 − $1.20 = $2.85 above base. $2.85 ÷ 6.5 ≈ $0.438 a mile. × 1,300 miles = $570.' }] },
    { h: 'Contract, spot, or neither?' },
    { exercise: { type: 'classify', prompt: 'How would you handle each piece of freight?', categories: ['Contract', 'Spot', 'Re-price or decline'], items: [
      { text: 'A shipper\'s 8 loads a week on your core southbound lane', answer: 'Contract', why: 'Steady volume on a core lane is worth a rate agreed for the year.' },
      { text: 'Filling a truck stuck in Miami on a Friday', answer: 'Spot', why: 'A one-off gap is what the spot market is for: book the best load available that day.' },
      { text: 'A one-time project load next month', answer: 'Spot', why: 'No repeat volume, so price it at the market for that load.' },
      { text: 'Weekly northbound freight out of Florida for a customer who ships every week', answer: 'Contract', why: 'Repeat backhaul freight fixes a weak lane; lock it in with a contract.' },
      { text: 'A year of loads at a rate below your cost per mile', answer: 'Re-price or decline', why: 'Volume below cost loses more money the more you haul.' },
      { text: 'A two-year flat all-in rate with no fuel surcharge on a long lane', answer: 'Re-price or decline', why: 'Two years of diesel risk with no surcharge can wipe out the margin; ask for a fuel table.' }
    ] } },
    { h: 'Read the change' },
    { exercise: { type: 'choose', prompt: 'Diesel rises from $3.60 to $4.20 over two months. Your lane\'s table uses a $1.25 base and 6.0 MPG. What happens to the surcharge?', options: [
      { text: 'It rises by 10 cents a mile', correct: true, why: 'The 60-cent rise divided by 6.0 MPG is $0.10 more per mile.' },
      { text: 'It rises by 60 cents a mile', correct: false, why: 'That is the change per gallon; divide by MPG to get the change per mile.' },
      { text: 'It stays the same until the contract renews', correct: false, why: 'The table follows the weekly index, so it moves every week.' },
      { text: 'It rises by 6 cents a mile', correct: false, why: 'That divides by 10 instead of the 6.0 MPG in the table.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A customer\'s fuel table assumes 7.0 MPG; your trucks average 6.2. Diesel is $3.85 and the base is $1.25. What does that mean for you?', o: ['You recover about 5 cents a mile less than fuel costs you', 'You recover more than fuel costs, since 7.0 is higher', 'Nothing changes, since the EIA index alone sets the surcharge', 'You lose 80 cents a mile, the 0.8 MPG gap in dollars'], a: 0, e: 'The table pays $2.60 ÷ 7.0 ≈ $0.371 a mile, but your trucks burn $2.60 ÷ 6.2 ≈ $0.419 of extra fuel a mile: about 5 cents short. A higher table MPG pays less, the MPG in the table matters as much as the index, and an MPG gap isn\'t a dollar amount.' },
    { t: 'scenario', q: 'Spot rates jumped 25% this month. Sales wants to move two core contract lanes to spot. What is the main risk?', o: ['Spot can fall again; core freight isn\'t promised', 'Spot loads come without any fuel surcharge', 'Contract customers won\'t let you haul spot loads', 'Spot freight is meant for brokers, not asset fleets'], a: 0, e: 'Contract freight gives steady volume on core lanes; spot rates swing, and when they fall the volume and the rate are gone together. Spot rates are usually all-in rather than surcharge-free, customers don\'t ban spot work, and asset fleets use spot to fill gaps.' }
  ],
  takeaways: ['FSC per mile = (index − base) ÷ MPG; check the table\'s MPG against your own.', 'Quote line haul and fuel separately on contract lanes.'],
  tips: ['Keep a one-line surcharge calculator next to the rate sheet so anyone can check a quote.'],
  mistakes: ['Quoting "all-in" for a year when diesel happens to be cheap.']
});

/* ---------- Operations Expert: Network and Lane Planning (repairs only) ---------- */
repairExercise('opsexpert.m1.l3', 'Using the lane table above', { why: {
  'Nashville: 10 out': 'Nashville ships 10 and receives 8, close to balanced, so trucks there already find loads home.'
} });
repairExercise('opsexpert.m1.l3', 'Match each description to its term.', { why: {
  'Atlanta to Chicago': 'This is the strong direction: more freight than trucks, so rates are better.'
} });

/* ---------- Operations Expert: Capacity Planning, Peaks and Disruptions ---------- */
repairExercise('opsexpert.m2.l1', 'It\'s August. Which steps prepare for retail peak?', { addOptions: [
  { text: 'Keep November PMs on their due dates so nothing runs early', correct: false, why: 'PMs can be done early with maintenance; leaving them in November takes trucks off the road at peak.' },
  { text: 'Promise new customers extra peak loads now to win their business', correct: false, why: 'Promising loads before you know your capacity sets up dropped tenders and angry customers in November.' }
] });
deepen2('opsexpert.m2.l1', {
  minutes: 22,
  body: [
    { h: 'Why it matters' },
    `Peak and disruption weeks are when customers decide which carriers they keep. A carrier that covers its promised loads when trucks are scarce earns next year's contract; one that drops tenders loses it. The costs land fast too: a truck in the shop during peak misses the loads paying well above normal, and a driver on unplanned leave leaves a seated truck idle.`,
    { h: 'Plan in weeks, not days' },
    `Retail peak runs from late summer to the holidays, so the planning starts in August. Each line below is a conversation with someone outside dispatch: maintenance, drivers, partner carriers and customers.`,
    { ig: 'gantt', icon: 'clock', title: 'A retail peak plan (example)', from: 0, to: 22, ticks: [[0, 'Aug'], [4, 'Sep'], [8, 'Oct'], [13, 'Nov'], [17, 'Dec'], [21, 'Jan']], rows: [
      { l: 'Forecast by customer and lane', s: 0, e: 2 },
      { l: 'Agree driver time off', s: 1, e: 4 },
      { l: 'Move PMs and repairs forward', s: 4, e: 12, tone: 'warning' },
      { l: 'Line up partner carriers', s: 4, e: 10 },
      { l: 'Agree customer priorities', s: 8, e: 11 },
      { l: 'Retail peak', s: 12, e: 20, tone: 'critical' },
      { l: 'Review the peak', s: 21, e: 22, tone: 'success' }
    ], note: 'Every bar before the peak is a conversation with someone outside dispatch.' },
    { h: 'Worked example: the November gap' },
    { table: { head: ['', 'Normal week', 'Peak week (forecast)'], rows: [
      ['Loads offered by contract customers', '200', '260'],
      ['Seated trucks', '90', '90'],
      ['Loads per truck per week', '2.2', '2.2'],
      ['Loads the fleet can haul', '198', '198'],
      ['Gap', '2', '62']
    ] } },
    `A gap of 62 loads a week can't be closed by working harder. The levers are: more seated trucks (time off moved, new drivers started early), more loads per truck (PMs out of the way, less waiting at docks), partner carriers for overflow, and an agreed priority list so the loads you can't cover are the ones customers can most easily move.`,
    { h: 'Asking maintenance for help' },
    { tabs: [
      { label: 'A vague ask', body: [
        { dialog: [['Operations', 'Can you do all our PMs before November?'], ['Shop', 'All ninety trucks? We have two bays.'], ['Operations', 'Just do what you can.']] },
        { ul: ['No list, no dates, no priorities.', 'Ends with a hope, not a plan.'] }
      ] },
      { label: 'A plan the shop can check', body: [
        { dialog: [['Operations', '34 trucks have PMs due between November 1 and December 20. Can we pull them forward into September and October, about four a week?'], ['Shop', 'Four a week fits if they come in Mondays and Tuesdays.'], ['Operations', 'Done. I\'ll send the list by unit with drop days, and plan the loads around the days they\'re in.']] },
        { ul: ['A number, a window and a rate the shop can say yes to.', 'Operations plans the downtime instead of finding out about it.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: Roadcheck week is not a road closure', text: 'CVSA\'s International Roadcheck is a 72-hour inspection event held each spring (May 12–14 in 2026; May 11–13 is set for 2027). Highways stay open and trucks keep running; capacity tightens because some drivers and carriers sit the week out. Treat it like a small peak, and fix defects before it, not during it.' } }
  ],
  practice: [
    { h: 'Put the plan in order' },
    { exercise: { type: 'order', prompt: 'Put the August peak plan in a sensible order.', items: ['Forecast peak volume by customer and lane from last year', 'Compare the forecast with seated trucks to size the gap', 'Move PMs and time off out of peak with maintenance and drivers', 'Line up partner carriers for what is still uncovered', 'Agree priorities with customers for loads you can\'t cover'] } },
    { h: 'Size the gap' },
    { exercise: { type: 'extract', sourceLabel: 'Peak forecast (fictional)', source: 'Contract loads forecast for peak week: 240\nSeated trucks: 80\nLoads per truck per week: 2.5\nPartner carrier commitments: 25 loads a week', fields: [
      { label: 'Loads your own trucks can haul', accept: ['200'] },
      { label: 'Gap before partner carriers', accept: ['40'] },
      { label: 'Gap after partner carriers', accept: ['15'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '80 trucks × 2.5 loads = 200. 240 − 200 = 40 loads short. Partners cover 25, so 15 loads a week still need a plan: priorities agreed with customers, or more seated trucks.' }] },
    { h: 'Which plan applies?' },
    { exercise: { type: 'classify', prompt: 'Which disruption plan does each event need?', categories: ['Weather plan', 'System outage plan', 'Customer facility plan'], items: [
      { text: 'Ice storm forecast across two states tomorrow', answer: 'Weather plan', why: 'Plan for trucks stopping, safe parking and early customer messages.' },
      { text: 'The ELD provider\'s service is down for the afternoon', answer: 'System outage plan', why: 'Drivers follow the ELD malfunction rules on paper logs, and dispatch works from the backup board.' },
      { text: 'A key receiver\'s distribution center closes for a fire inspection', answer: 'Customer facility plan', why: 'Someone must reroute or hold the loads and call the customer.' },
      { text: 'A hurricane is forecast to close coastal highways', answer: 'Weather plan', why: 'Move trucks and drivers out of the path early and tell customers what will wait.' },
      { text: 'The TMS won\'t load the board after an update', answer: 'System outage plan', why: 'Switch to the printed or exported board and log every change on paper.' },
      { text: 'A shipper\'s dock workers strike for two days', answer: 'Customer facility plan', why: 'Loads there can\'t move; agree new dates and use the trucks elsewhere.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'It\'s mid-September. Your peak forecast shows 260 loads a week against capacity for 198. Which step closes the most gap with the least risk?', o: ['Book partner overflow now and clear PMs out of peak', 'Accept the full 260 and cover it with overtime in November', 'Raise customer rates until volume drops back to 198', 'Hold off until November tenders, then decide case by case'], a: 0, e: 'Partner capacity is easy to book in September and hard in November, and PMs moved out of peak add truck-days when they matter. Overtime can\'t add 62 loads a week legally, raising rates to push volume away risks contract customers, and waiting until November leaves nothing to book.' },
    { t: 'scenario', q: 'A hurricane is forecast to reach the coast in 3 days. Two of your trucks are booked into the area. What comes first?', o: ['Check on the drivers and plan the loads around the storm', 'Keep the loads as booked, since relief freight pays well', 'Cancel every load in the state without asking customers', 'Let each driver work out alone where to park and when to stop'], a: 0, e: 'Safety first: know where the drivers will be, plan safe parking and re-plan the loads with customers. Keeping the plan as booked ignores the risk, cancelling everything without talking breaks promises that could have been kept, and drivers need the floor\'s help with parking and timing.' }
  ],
  takeaways: ['Size the peak gap with numbers: forecast loads minus what seated trucks can haul.', 'Every peak lever is a conversation with someone outside dispatch.'],
  tips: ['Ask maintenance for a weekly PM pull-forward number, not "as many as you can".'],
  mistakes: ['Treating Roadcheck week or a storm forecast as a surprise.']
});

/* ---------- Operations Expert: Driver Retention and Home Time ---------- */
deepen2('opsexpert.m2.l2', {
  minutes: 21,
  body: [
    { h: 'Why it matters' },
    `A truck without a driver still has its payment, insurance and parking, and earns nothing. A driver who quits also takes their knowledge of customers, routes and the truck, and the replacement needs recruiting, orientation and weeks to settle in. The reasons drivers give for leaving often sound like operations problems: home time that slips, unpaid waiting, and dispatchers who don't call back.`,
    { h: 'Worked example: what one quit costs' },
    { table: { head: ['Item (fictional fleet)', 'Cost'], rows: [
      ['Recruiting and advertising for one hire', '$2,500'],
      ['Orientation and training (pay and trainer time)', '$3,000'],
      ['Truck idle 3 weeks until it is seated again ($220 fixed cost a day × 21)', '$4,620'],
      ['Margin lost on loads not hauled (3 weeks × $900)', '$2,700'],
      ['Total', '$12,820']
    ] } },
    `On a 100-truck fleet losing 40 drivers a year, that is over $500,000, before counting the service problems a new driver brings while they learn the customers. Seen that way, a dispatcher who keeps two more drivers a year than average pays for a large part of their own desk.`,
    { h: 'Keeping the home-time promise' },
    { tabs: [
      { label: 'Promise, then surprise', body: [
        { dialog: [['Driver (Monday)', 'Am I still home Friday?'], ['Dispatcher', 'Should be. I\'ll see what comes up.'], ['Dispatcher (Thursday 16:00)', 'Sorry, I need you on one more load. You\'ll be home Saturday night.']] },
        { ul: ['A vague promise, broken at the last minute.', 'The driver hears that the load matters more than their family.'] }
      ] },
      { label: 'Planned backward, told early', body: [
        { dialog: [['Dispatcher (Monday)', 'You\'re home Friday by 15:00. I built the week backward from that: Thursday\'s load delivers 60 miles from home.'], ['Driver', 'Great, thanks.'], ['Dispatcher (Wednesday)', 'Thursday\'s receiver moved us to 14:00, so you\'d be home about 17:00, not 15:00. I can swap you to an 08:00 delivery if you\'d rather. Your choice.']] },
        { ul: ['Plans from the home day backward.', 'Says early when something slips, and offers a choice.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: retention isn\'t only pay', text: 'Pay matters, and operations doesn\'t set it. But a raise doesn\'t fix a promise broken every third Friday. Operations owns the levers it controls: planned home time, honest updates, detention paid through to drivers where the pay plan allows, and trucks fixed when drivers report problems.' } }
  ],
  practice: [
    { h: 'Who can fix it?' },
    { exercise: { type: 'classify', prompt: 'Who can fix each driver complaint most directly?', categories: ['Dispatch and operations', 'Maintenance', 'HR or leadership'], items: [
      { text: '"My home time keeps slipping."', answer: 'Dispatch and operations', why: 'Home time is planned by dispatch, so planning it in and keeping it is an operations fix.' },
      { text: '"I sit at the same receiver for 4 hours every week, unpaid."', answer: 'Dispatch and operations', why: 'Operations can bill detention, change appointments or price the slow customer.' },
      { text: '"My truck has had three air leaks this month."', answer: 'Maintenance', why: 'A repeat failure needs a proper diagnosis and repair, not another quick fix.' },
      { text: '"The health insurance plan costs too much."', answer: 'HR or leadership', why: 'Benefits are set by HR and leadership, not by the dispatch floor.' },
      { text: '"Our per-mile pay is below other fleets in the area."', answer: 'HR or leadership', why: 'Pay scales are a leadership decision; operations can pass on the feedback with data.' },
      { text: '"The APU on my truck fails every winter."', answer: 'Maintenance', why: 'A repeat seasonal failure is an equipment problem for maintenance to fix before winter.' }
    ] } },
    { h: 'Plan the week' },
    { exercise: { type: 'choose', prompt: 'Two loads on Thursday. Driver Lee is promised home Friday 15:00; driver Ortiz is out until Monday. Load A delivers near Lee\'s home Friday 08:00. Load B goes 600 miles the other way. Who takes which?', options: [
      { text: 'Lee takes A, Ortiz takes B', correct: true, why: 'Load A ends Lee\'s week near home in time; Ortiz has days left for a long run.' },
      { text: 'Lee takes B, since it pays more and Lee has more experience', correct: false, why: 'B takes Lee 600 miles from home the day before a promised home time.' },
      { text: 'Ortiz takes A, so Lee gets a short Friday at the terminal', correct: false, why: 'This strands Lee away from home and gives Ortiz a short load with days to spare.' },
      { text: 'Book a partner carrier on A and keep Lee for B', correct: false, why: 'Paying a partner for the load that gets your own driver home wastes the plan.' }
    ] } },
    { h: 'Answer a resignation' },
    { exercise: { type: 'multi', prompt: 'A good driver says they\'re quitting because of missed home time. What belongs in your response? Select all that apply.', options: [
      { text: 'Look up each missed date and why it happened', correct: true, why: 'Facts show whether planning, customers or breakdowns caused the misses.' },
      { text: 'Fix the planning cause you find, and tell the driver what changed', correct: true, why: 'A visible change shows the driver it won\'t keep happening.' },
      { text: 'Commit to the next home date you can actually keep', correct: true, why: 'One kept promise rebuilds more trust than a big one.' },
      { text: 'Offer a one-time bonus and keep the plan the same', correct: false, why: 'The cause stays, so the driver will likely leave later anyway.' },
      { text: 'Tell them every driver has the same problem', correct: false, why: 'Dismissive, and it confirms the complaint instead of answering it.' },
      { text: 'Promise home every Friday from now on, whatever the freight', correct: false, why: 'A promise you can\'t plan for will be broken again.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Driver turnover is 30% on Board A and 70% on Board B. Both boards have the same freight and pay. What do you look at first?', o: ['Home time kept and call-backs on Board B', 'Which recruiting ads brought in Board B\'s drivers', 'The pay scale on Board B compared with Board A', 'Whether Board A\'s drivers are just more loyal'], a: 0, e: 'With the same freight and pay, the difference is likely how the board is run: home time kept and whether the dispatcher calls back. Pay is the same on both boards, ads don\'t explain why drivers leave after joining, and calling it loyalty skips finding the cause.' },
    { t: 'scenario', q: 'On Wednesday you see a driver\'s Friday home time will slip by 3 hours. When do you tell them?', o: ['Now, with the reason and any option to fix it', 'Friday morning, once the delay is certain', 'Thursday night, after trying to fix it quietly', 'When the driver asks about Friday'], a: 0, e: 'Telling early, with the reason and a choice, lets the driver plan and keeps trust. Waiting until Friday or Thursday night turns a small slip into a broken promise, and waiting for the driver to ask means they find out from someone else.' }
  ],
  takeaways: ['A driver quitting costs real money: an idle truck, recruiting, training and lost loads.', 'Plan home time backward from the home day, and say early when it slips.'],
  tips: ['When a plan slips, give the driver a choice, even a small one.'],
  mistakes: ['Hiding a slipping home time until the last day.']
});

/* ---------- Operations Expert: Freight Partners and Fraud ---------- */
repairExercise('opsexpert.m2.l3', 'Sort each request.', {
  why: {
    'Regular broker sends': 'A known partner using its usual system and contacts is normal business, so no extra checks are needed.',
    'New broker, rate well above': 'A new name, a rate far above market and a rush are classic fraud signs, so check first.',
    'Partner carrier asks to be paid': 'Bank changes are how payment diversion works; confirm by the phone number on file and get a second approver.',
    'A carrier you use often': 'A familiar name on a new email domain can be identity theft, so verify on the number you already have.'
  },
  categories: ['Proceed normally', 'Check and second approver', 'Stop and alert security'],
  addItems: [
    { text: 'Your booked carrier says another company\'s truck will pick up and asks you to give it the pickup number', answer: 'Stop and alert security', why: 'Handing your load to an unknown truck is how double brokering and cargo theft happen; hold the pickup.' },
    { text: 'FMCSA shows the broker\'s authority was revoked last month, but it still offers you loads', answer: 'Stop and alert security', why: 'A company without active broker authority may not broker freight; decline and report the contact.' }
  ]
});
deepen2('opsexpert.m2.l3', {
  minutes: 21,
  body: [
    { h: 'Why it matters' },
    `Freight fraud rarely looks like a crime at the time. It looks like a good rate, a busy broker or a carrier with a familiar name. When it works, the fleet hauls a load and is never paid, a thief picks up a load using your booking, or a payment goes to a criminal's bank account. Each one costs the full value, and stolen cargo can also cost you the customer.`,
    { h: 'What the records can and can\'t tell you' },
    { table: { head: ['Check', 'Where', 'What it tells you'], rows: [
      ['Broker authority is active', 'FMCSA\'s public registration records', 'The company is registered to broker freight'],
      ['Bond or trust fund in place', 'FMCSA\'s licensing and insurance record', 'Brokers must keep a $75,000 bond or trust fund (49 CFR 387.307); claims can be made against it if the broker doesn\'t pay'],
      ['Phone and email match the record', 'The record, then a call to the number on it', 'You are talking to the real company, not someone using its name'],
      ['Recent changes to contact details', 'The record\'s history', 'A new phone, email or address a few weeks ago is a warning sign'],
      ['Insurance on file', 'A call to the insurer, not only the certificate', 'The certificate is real and the policy is still active']
    ] } },
    { h: 'The verification call' },
    { tabs: [
      { label: 'The caller\'s contacts', body: [
        { dialog: [['Caller', 'This is Ridgeway Freight Brokers. Dallas to Denver, $3.80 a mile, has to roll in an hour.'], ['You', 'Great rate. Send the rate con to this email and we\'ll dispatch.']] },
        { ul: ['Uses the contact details the caller gave.', 'The time pressure decides, not the checks.'] }
      ] },
      { label: 'The record\'s contacts', body: [
        { dialog: [['You', 'Thanks. Before we book, I\'ll call you back on the number in your FMCSA record.'], ['Real broker (number on record)', 'Ridgeway here. We have no Dallas to Denver load today, and that email domain isn\'t ours.'], ['You', 'Thanks. I\'ll send you what we received for your fraud team, and our security team will report it.']] },
        { ul: ['Calls back on the number from the record, not the one given.', 'Makes the rush wait for the checks. A real load survives a ten-minute call.'] }
      ] }
    ] },
    { callout: { kind: 'warning', title: 'Common confusion: a real record doesn\'t prove a real caller', text: 'Identity thieves use the names and [[MC number|MC numbers]] of real, active brokers and carriers. The record can be perfect while the person on the phone is not that company. That is why the call-back goes to the number on the record, and why email domains are compared letter by letter: [[Lookalike domain|look-alike domains]] differ by one character.' } }
  ],
  practice: [
    { h: 'A change of bank details' },
    { exercise: { type: 'multi', prompt: 'A carrier you use often emails: "We changed banks, please update our payment details." Which steps are right? Select all that apply.', options: [
      { text: 'Call the carrier on the phone number you already have on file', correct: true, why: 'A number from your own records reaches the real company, not whoever sent the email.' },
      { text: 'Have a second person approve the change after the call', correct: true, why: 'A second approver stops one person under pressure from changing payments alone.' },
      { text: 'Hold payments to the new account until the change is confirmed', correct: true, why: 'A short delay costs little; a payment to a criminal\'s account is usually gone.' },
      { text: 'Reply to the email asking them to confirm', correct: false, why: 'If the email account is hacked, the reply goes straight to the fraudster.' },
      { text: 'Update it, since the email domain looks right', correct: false, why: 'Domains can be spoofed or copied with one letter changed; a look is not a check.' },
      { text: 'Ask for a voided check by email and treat that as proof', correct: false, why: 'A document sent by the same email channel can be forged as easily as the email.' }
    ] } },
    { h: 'Order the checks' },
    { exercise: { type: 'order', prompt: 'Put the checks on a new broker in order.', items: ['Look up the broker\'s authority and bond in FMCSA records', 'Compare the caller\'s phone and email with the record', 'Call back on the number from the record', 'Check payment history or references', 'Get a second approver before the first load'] } },
    { h: 'A change at pickup' },
    { exercise: { type: 'choose', prompt: 'The carrier you booked calls: "Another truck will pick up instead. Here\'s their driver\'s name; please send them the pickup number." What does this suggest?', options: [
      { text: 'Possible double brokering or theft: hold the pickup and verify', correct: true, why: 'A carrier handing your load to an unknown truck is a classic sign; verify before anything moves.' },
      { text: 'A normal swap: send the number so the load isn\'t late', correct: false, why: 'Sending the number lets an unknown truck collect your customer\'s freight.' },
      { text: 'A billing question for accounting to handle next week', correct: false, why: 'The risk is at pickup today, not in the invoice next week.' },
      { text: 'Nothing unusual, as long as the rate stays the same', correct: false, why: 'The rate isn\'t the risk; who collects the freight is.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A broker\'s FMCSA record shows its phone and email changed 10 days ago. Today it offers you a load well above market. What do you do?', o: ['Treat it as a warning sign and verify before booking', 'Book it, since the authority and bond are both still active', 'Book it, but ask for a shorter payment term', 'Decline any broker whose record has changed'], a: 0, e: 'Recently changed contact details plus a rate far above market match the identity-theft pattern, so verify through an older trusted contact or the company itself before booking. Active authority doesn\'t prove who is calling, shorter terms don\'t stop a fake broker, and many real companies update their records.' },
    { t: 'scenario', q: 'Sales wants a new customer set up today on net-30 terms so a big first load can move. Who approves it?', o: ['Credit checks, then a second approver', 'Sales alone, since they know the customer', 'Dispatch, since it books the load', 'The driver, after meeting the shipper at pickup'], a: 0, e: 'New partners and payment terms need checks and a second approver: fraud works when one person under time pressure can say yes alone. Sales and dispatch both want the load to move, and a driver at the dock can\'t check credit.' }
  ],
  takeaways: ['A real record doesn\'t prove a real caller: call back on the number of record.', 'Brokers must keep a $75,000 bond or trust fund; check it is active.'],
  tips: ['Keep partners\' known contact details on file so any change stands out.'],
  mistakes: ['Verifying a caller with the phone number or email they gave you.']
});

/* ---------- Operations Expert: KPIs and Operating Ratio ---------- */
deepen2('opsexpert.m3.l1', {
  minutes: 21,
  body: [
    { h: 'Why it matters' },
    `Trucking runs on thin margins. At an [[Operating ratio|operating ratio]] of 95%, a fleet keeps 5 cents of each revenue dollar as operating profit. A cost increase of 2 cents per revenue dollar that nobody notices for a quarter wipes out 40% of that profit. KPIs are how you notice it in week three instead of at year-end.`,
    { h: 'Worked example: two numbers that disagree' },
    { table: { head: ['', 'Last quarter', 'This quarter'], rows: [
      ['Revenue per loaded mile', '$2.50', '$2.65'],
      ['Loaded miles per truck per week', '2,000', '1,700'],
      ['Revenue per truck per week', '$5,000', '$4,505'],
      ['Operating ratio', '94%', '99%']
    ] } },
    `Revenue per mile went up 6%, so the rate story looks good. But each truck ran 300 fewer loaded miles a week, so it earned $495 less a week while its fixed costs stayed the same. The operating ratio caught it; the split shows why: utilization, not price.`,
    { h: 'Presenting the numbers' },
    { tabs: [
      { label: 'A list of numbers', body: [
        { dialog: [['Manager', 'Operating ratio was 99%. Revenue per mile was up. Fuel was up. Empty miles were 14%. Any questions?'], ['Director', 'So is that good or bad? And what are you doing about it?']] },
        { ul: ['Numbers with no trend, cause or action.', 'The director has to do the thinking.'] }
      ] },
      { label: 'Trend, cause, action', body: [
        { dialog: [['Manager', 'Operating ratio rose from 94% to 99%. The cause is utilization: loaded miles per truck fell from 2,000 to 1,700 a week, mainly 9 trucks without drivers and longer waits at two receivers.'], ['Manager', 'Actions: recruiting aims to seat 6 trucks by March 31, and we start charging detention at both receivers next month. I\'ll report miles per truck weekly.'], ['Director', 'Clear. Go ahead.']] },
        { ul: ['Trend, cause, action, owner and date.', 'One number leads to the next until the fix is clear.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: operating ratio versus margin', text: 'They are two views of the same thing. An operating ratio of 92% is an operating margin of 8%. Lower ratio is better; higher margin is better. Mixing them in a report ("our ratio improved to 8%") confuses everyone, so pick one and label it.' } }
  ],
  practice: [
    { h: 'Calculate' },
    { exercise: { type: 'extract', sourceLabel: 'Q2 results (fictional)', source: 'Operating revenue: $3,200,000\nOperating expenses: $3,040,000\nTotal miles: 1,280,000', fields: [
      { label: 'Operating ratio (%)', accept: ['95', '95%'] },
      { label: 'Operating margin (%)', accept: ['5', '5%'] },
      { label: 'Operating profit per total mile ($)', accept: ['0.125', '.125', '0.13', '$0.125'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '$3,040,000 ÷ $3,200,000 = 0.95, so 95%. Margin 100% − 95% = 5%. Operating profit $160,000 ÷ 1,280,000 miles = $0.125 a mile.' }] },
    { h: 'Which number shows it first?' },
    { exercise: { type: 'classify', prompt: 'Which KPI shows each problem first?', categories: ['Operating ratio', 'Empty mile %', 'On-time %', 'Revenue per truck per week'], items: [
      { text: 'Trucks deliver in Phoenix and drive home with nothing', answer: 'Empty mile %', why: 'Miles run with no freight raise the empty share directly.' },
      { text: 'Ten trucks have no drivers for a month', answer: 'Revenue per truck per week', why: 'Unseated trucks earn nothing, so average revenue per truck falls.' },
      { text: 'A receiver\'s new check-in process makes drivers miss appointments', answer: 'On-time %', why: 'Missed appointments show up in on-time before anywhere else.' },
      { text: 'Insurance renewal adds 3 cents per revenue dollar across the business', answer: 'Operating ratio', why: 'A cost rise spread over the whole business moves the ratio of costs to revenue.' },
      { text: 'Trucks wait 5 hours at docks, so each runs fewer loads a week', answer: 'Revenue per truck per week', why: 'Waiting hours cut the loads, and so the revenue, each truck brings in.' },
      { text: 'Fuel surcharge recovery lags a sudden diesel spike', answer: 'Operating ratio', why: 'Costs rise faster than revenue, so the ratio climbs even if miles and rates look normal.' }
    ] } },
    { h: 'Fix the report' },
    { exercise: { type: 'choose', prompt: 'Your KPI report has 28 measures. Leadership reads nothing past the first page. What do you do?', options: [
      { text: 'Keep 6–8 core KPIs with owners and targets up front; move the rest to an appendix', correct: true, why: 'A short set with owners gets read and acted on; detail stays available.' },
      { text: 'Shrink the font so all 28 fit on one page', correct: false, why: 'Still 28 numbers with no story; the problem was too many, not the layout.' },
      { text: 'Send all 28 daily so problems show sooner', correct: false, why: 'More often doesn\'t mean read; it spreads the same noise faster.' },
      { text: 'Drop the operating ratio, since leaders already know it', correct: false, why: 'It is the one number that sums up the operation; keep it at the top.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Operating ratio rose from 93% to 97% while revenue per mile stayed flat. Which split helps most first?', o: ['Cost per mile by line item, and miles per truck', 'Revenue per mile by customer, since rates set it', 'Driver names on the boards with the most late loads', 'The ratio by month for the last five years'], a: 0, e: 'With rates flat, the ratio rose because costs per mile rose or each truck ran fewer miles against fixed costs, so split those. Rates didn\'t move, late loads by driver don\'t explain a cost ratio, and a five-year history shows a trend but not this cause.' },
    { t: 'scenario', q: 'Fleet A has a 91% operating ratio on $10M revenue. Fleet B has 96% on $30M. Which made more operating profit?', o: ['Fleet B: $1.2M against Fleet A\'s $0.9M', 'Fleet A, since a lower ratio always means more profit', 'They made the same, since the ratio evens out size', 'Fleet B, since its ratio is the higher one'], a: 0, e: 'Profit = revenue × (1 − operating ratio): A makes $10M × 9% = $0.9M, B makes $30M × 4% = $1.2M. A is more efficient, but B earns more dollars. The ratio compares efficiency, not size, and a higher ratio is never good in itself.' }
  ],
  takeaways: ['Operating margin = 100% − operating ratio; a lower ratio is better.', 'When the ratio moves, split it: rate, cost per mile, miles per truck.'],
  tips: ['Report each KPI as trend, cause, action, owner and date.'],
  mistakes: ['Celebrating a higher rate per mile while miles per truck fall.']
});

/* ---------- Operations Expert: Operations Systems and Data ---------- */
repairExercise('opsexpert.m3.l2', 'Which of these will cause bad decisions?', { addOptions: [
  { text: 'A weekly exceptions report checked by the data owner', correct: false, why: 'This control finds bad data early; it prevents bad decisions instead of causing them.' },
  { text: 'One unit number format agreed for every system', correct: false, why: 'Shared unit numbers let systems match records, so this removes a cause of bad decisions.' }
] });
deepen2('opsexpert.m3.l2', {
  minutes: 20,
  body: [
    { h: 'Why it matters' },
    `Every report in this course, from cost per mile to on-time, is only as good as the data behind it. Bad data rarely shows as an error. It shows as a confident number that is wrong: an on-time rate that leaves out a third of loads, a truck that looks available while it sits in the shop, detention never billed because nobody recorded the arrival time.`,
    { h: 'Follow one load through the systems' },
    { ig: 'process', icon: 'monitor', title: 'One load, five data handoffs', items: [
      { icon: 'file', t: 'Order in the TMS', d: 'Customer, rate, stops, appointments' },
      { icon: 'truck', t: 'Assign a unit', d: 'Available per the maintenance system' },
      { icon: 'pin', t: 'Arrival and departure', d: 'Geofence times from telematics' },
      { icon: 'clipboard', t: 'Documents', d: 'BOL, POD and receipts scanned' },
      { icon: 'dollar', t: 'Invoice', d: 'Line haul, fuel surcharge, accessorials' }
    ], note: 'A gap at any step shows up later as a wrong KPI or a lost charge.' },
    { h: 'Worked example: the missing stop times' },
    `A fleet's on-time report shows 96%. A data check finds that 30% of loads have no arrival time, and the report quietly leaves them out. When a planner fills the gaps from geofence records, on-time drops to 88%, and 41 loads had waits long enough for detention that was never billed. At $75 an hour for an average of 2 billable hours, that is $6,150 left unbilled in one month.`,
    { tabs: [
      { label: 'A reminder', body: [
        { dialog: [['Planner', 'Stop times are missing on a third of loads again.'], ['Manager', 'Send everyone a reminder to enter them.']] },
        { ul: ['A reminder asks people to remember; next month the gap is back.', 'No cause found, no owner, no check.'] }
      ] },
      { label: 'A process fix', body: [
        { dialog: [['Planner', 'Stop times are missing on a third of loads, mostly drop-and-hook stops where drivers don\'t send an arrival message.'], ['Manager', 'Then let\'s not rely on the message. Can geofences record arrival and departure at those customers?'], ['Planner', 'Yes. 14 sites need a geofence drawn.'], ['Manager', 'You own it: draw them this week, and the weekly exceptions report will show whether the gaps close.']] },
        { ul: ['Finds where the gap starts.', 'Changes the process, names an owner and checks the result.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: "the new system will fix it"', text: 'A new TMS or integration doesn\'t clean data by itself; it copies whatever goes in. Before connecting systems, agree one unit number format, one name per customer account and who owns each field. Then the integration moves good data instead of spreading bad data faster.' } }
  ],
  practice: [
    { h: 'Source of truth' },
    { exercise: { type: 'classify', prompt: 'Which system should be the source of truth for each fact?', categories: ['TMS', 'ELD and telematics', 'Maintenance system'], items: [
      { text: 'The rate agreed for load 51877', answer: 'TMS', why: 'Rates and loads are commercial data, which the TMS owns.' },
      { text: 'When the truck crossed the receiver\'s geofence', answer: 'ELD and telematics', why: 'Location and arrival times come from the truck\'s own devices.' },
      { text: 'Whether unit 4512 is in the shop today', answer: 'Maintenance system', why: 'Shop status lives with maintenance and should feed planning.' },
      { text: 'How many driving hours the driver has left today', answer: 'ELD and telematics', why: 'Hours of service are recorded by the ELD.' },
      { text: 'The detention charge on the invoice', answer: 'TMS', why: 'Charges and invoices are billed from the TMS, using times the devices recorded.' },
      { text: 'The date of unit 3301\'s next PM', answer: 'Maintenance system', why: 'PM schedules are kept by maintenance, by unit.' }
    ] } },
    { h: 'Fix a wrong report' },
    { exercise: { type: 'order', prompt: 'A report shows the wrong on-time rate. Put the data fix in order.', items: ['Find which records are wrong or missing', 'Trace where in the process the gap starts', 'Change the process or capture so it can\'t recur', 'Name an owner and a weekly exceptions check', 'Re-run the report and compare'] } },
    { h: 'Set the billing rule' },
    { exercise: { type: 'choose', prompt: 'Billing wants to invoice at delivery. At that point 20% of loads still lack a POD or lumper receipt. What rule do you set?', options: [
      { text: 'Invoice when the load file is complete, and chase missing papers within 24 hours', correct: true, why: 'Complete files get paid without disputes, and a 24-hour chase keeps cash moving.' },
      { text: 'Invoice at delivery and send the papers when they turn up', correct: false, why: 'Brokers often reject or short-pay invoices without a POD, and receipts get lost.' },
      { text: 'Invoice at the end of the month for every load at once', correct: false, why: 'Waiting a month delays cash without fixing the missing papers.' },
      { text: 'Leave accessorials off invoices to avoid disputes', correct: false, why: 'That gives away detention and lumper money the fleet earned.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Your on-time KPI is 96%, but 30% of loads have no arrival time recorded. What is the honest read?', o: ['The real rate is unknown until the gaps are filled', 'It\'s 96%, since the missing loads were most likely on time', 'It\'s about 67%, counting every missing load as late', 'It\'s fine, since 70% of loads is a large sample'], a: 0, e: 'Loads with no arrival time aren\'t a random sample: they cluster at certain customers and stops, so the real rate can\'t be read from the rest. Assuming they were on time or late are both guesses, and a large sample doesn\'t help when the missing part is different.' },
    { t: 'scenario', q: 'Planning keeps assigning trucks that are in the shop, though both systems now use the same unit numbers. What is the next fix?', o: ['Feed shop status into planning automatically or daily', 'Ask drivers to text dispatch whenever their truck goes in the shop', 'Add a spare truck to every load as a backup', 'Tell planners to call the shop before each load'], a: 0, e: 'Matching unit numbers lets the systems talk; now the shop status must actually reach planning. Driver texts and phone calls depend on someone remembering, and a spare truck on every load hides the gap at a high cost.' }
  ],
  takeaways: ['Bad data shows up as a confident wrong number, not as an error.', 'Fix the capture step, give the field an owner, then check with an exceptions report.'],
  tips: ['Draw geofences for every regular customer so arrival times record themselves.'],
  mistakes: ['Reporting KPIs that silently drop records with missing data.']
});

/* ---------- Operations Expert: Customer Contracts, RFPs and Bids ---------- */
repairExercise('opsexpert.m4.l1', 'Should the fleet bid on each lane?', {
  why: {
    'Lane fits existing reloads': 'It reloads trucks you already run and covers cost plus margin, so it strengthens the network.',
    'Volume needs 15 more trucks': 'Bid the share your seated trucks can cover; promising volume you can\'t haul loses the customer.'
  },
  categories: ['Bid', 'Bid part, or with conditions', 'Pass or price higher'],
  answers: { 'Volume needs 15 more trucks': 'Bid part, or with conditions' },
  addItems: [
    { text: 'A good lane at a fair rate, but the RFP asks for net 90 payment', answer: 'Bid part, or with conditions', why: 'The lane fits, so bid, but price the slow payment or ask for shorter terms in the cover note.' },
    { text: 'A good lane, but every load more than 30 minutes late carries a $250 fine', answer: 'Bid part, or with conditions', why: 'Bid with a price that covers spare capacity, or ask to replace the fine with a scorecard.' }
  ]
});
deepen2('opsexpert.m4.l1', {
  minutes: 23,
  body: [
    { h: 'Why it matters' },
    `An RFP award sets a year of work in one afternoon. Bid a lane 10 cents a mile too low on 5 loads a week of 600 miles, and the fleet loses $15,600 over the year on that lane alone, with no chance to reprice until the next RFP. Bid too high everywhere and you win nothing. The skill is knowing your cost on each lane and what each lane does to the rest of the network.`,
    { h: 'Terms that hide cost' },
    { ig: 'table', icon: 'file', title: 'Reading an RFP for hidden cost', head: ['Term', 'Hidden cost', 'What to do'], rows: [
      ['Net 60 payment', 'You pay drivers and fuel two months before you are paid', 'Price it, or ask for shorter terms'],
      ['Accept 95% of tenders', 'Trucks held back for this customer', 'Bid only volume you can cover'],
      ['Drop trailers at the shipper', 'Trailers tied up full time', 'Count and price the trailers'],
      ['Fines for late loads', 'Spare capacity needed', 'Price the buffer or negotiate the fine'],
      ['Detention after 3 hours free', 'Unpaid waiting', 'Ask for 2 hours free and a fair hourly rate']
    ], note: 'A rate that looks fine can lose money once these are counted.' },
    `Payment terms are the easiest to miss. At [[Net terms|net 60]] the fleet pays drivers weekly and buys fuel daily, then waits two months for the money. If borrowing costs 9% a year, waiting 60 days instead of 30 on a $1,000 invoice costs about $7.40, on every load, all year.`,
    { h: 'Worked example: pricing one lane' },
    { table: { head: ['Step', 'Number'], rows: [
      ['Loaded miles per trip', '600'],
      ['Empty miles to the next reload', '90'],
      ['Cost per mile', '$2.10'],
      ['Cost per trip (690 × $2.10)', '$1,449'],
      ['Price for a 12% margin ($1,449 ÷ 0.88)', '$1,647'],
      ['Bid per loaded mile ($1,647 ÷ 600)', 'about $2.74']
    ] } },
    `Then check the market. If the lane usually pays $2.55 to $2.65, a $2.74 bid will likely lose. Either the lane needs a backhaul that cuts the 90 empty miles, or it isn't a lane for this fleet. Bidding $2.60 to win means accepting a margin of about 4%, and that should be a decision, not an accident.`,
    { h: 'Answering the shipper' },
    { tabs: [
      { label: 'Yes to everything', body: [
        { dialog: [['Shipper', 'We\'d like you on all 12 lanes, 40 loads a week.'], ['Sales', 'Yes, we\'ll take them all at your target rates.']] },
        { ul: ['No check of cost, capacity or network fit.', 'A "yes" that turns into rejected tenders by month two.'] }
      ] },
      { label: 'A lane-by-lane answer', body: [
        { dialog: [['Shipper', 'We\'d like you on all 12 lanes, 40 loads a week.'], ['Operations', 'We priced each lane. Seven fit our network, and we can cover 22 loads a week on them at the attached rates. Two more work at your target if you can add the Charlotte backhaul. Three we\'ll pass on; we\'d strand trucks there.'], ['Shipper', 'That\'s clear. Send the lane sheet.']] },
        { ul: ['Bids what the fleet can cover, priced lane by lane.', 'Turns a weak lane into an offer instead of a loss.'] }
      ] }
    ] }
  ],
  practice: [
    { h: 'Price an RFP lane' },
    { exercise: { type: 'extract', sourceLabel: 'RFP lane (fictional)', source: 'Loaded miles: 500\nEmpty miles to reload: 100\nCost per mile: $2.00\nTarget margin: 10% of price', fields: [
      { label: 'Cost per trip ($)', accept: ['1200', '1,200'] },
      { label: 'Price per trip ($)', accept: ['1333', '1,333', '1333.33', '1,333.33'] },
      { label: 'Bid per loaded mile ($)', accept: ['2.67', '2.666', '2.6667'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '600 total miles × $2.00 = $1,200. A 10% margin of price means price = $1,200 ÷ 0.90 ≈ $1,333. Per loaded mile: $1,333 ÷ 500 ≈ $2.67.' }] },
    { h: 'Spot the hidden costs' },
    { exercise: { type: 'multi', prompt: 'Which RFP terms change your cost even when the rate looks fine? Select all that apply.', options: [
      { text: 'Net 75 payment terms', correct: true, why: 'You fund two and a half months of fuel and pay before the money comes in.' },
      { text: 'Carrier keeps 4 empty trailers at the shipper', correct: true, why: 'Four trailers tied up full time are a cost you must price.' },
      { text: 'Fines for any load more than 30 minutes late', correct: true, why: 'Strict service rules need spare trucks, which cost money.' },
      { text: 'Detention free time of 4 hours', correct: true, why: 'Long free time means more unpaid waiting on every load.' },
      { text: 'Rates quoted per loaded mile rather than per load', correct: false, why: 'Just a unit; you convert it and price it directly.' },
      { text: 'A fuel table at a $1.25 base and 6.0 MPG that matches your fleet', correct: false, why: 'A table that matches your real MPG shares fuel risk fairly.' }
    ] } },
    { h: 'Decide' },
    { exercise: { type: 'choose', prompt: 'An RFP lane would likely win at $2.55. Your break-even is $2.62, and the lane strands trucks in a weak market. What do you do?', options: [
      { text: 'Pass, or bid above break-even and ask for a backhaul to pair with it', correct: true, why: 'Below break-even every load loses; a backhaul is the only thing that changes the math.' },
      { text: 'Bid $2.55 to win, then cut costs on the lane later', correct: false, why: 'The empty miles are the cost, and they don\'t go away after the award.' },
      { text: 'Bid $2.55 and plan to raise the rate mid-year', correct: false, why: 'Contract rates are fixed for the term; mid-year increases rarely happen.' },
      { text: 'Bid $3.20 to be safe on cost', correct: false, why: 'Far above market loses the lane and tells the shipper you didn\'t price it.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'An RFP lane is 400 loaded miles plus 100 empty. Your cost is $2.00 a mile and you want a 10% margin on price. What is the bid per loaded mile?', o: ['$2.78', '$2.50', '$2.75', '$2.20'], a: 0, e: 'Cost per trip is 500 × $2.00 = $1,000. A 10% margin on price means $1,000 ÷ 0.90 ≈ $1,111, and $1,111 ÷ 400 ≈ $2.78. $2.50 has no margin, $2.75 adds 10% to cost instead of taking 10% of price, and $2.20 forgets the empty miles.' },
    { t: 'scenario', q: 'A shipper offers 30 loads a week, and you can cover 18. The RFP says carriers must accept 95% of tenders. What is the sound bid?', o: ['Bid 18 loads a week and say so in the bid', 'Bid 30 and hire drivers once the lane is won', 'Bid 30 at a lower rate to make the award likely', 'Skip it, since you can\'t cover the whole lane'], a: 0, e: 'Bid what your seated trucks can cover: under a 95% tender rule, winning 30 you can\'t run means rejected tenders and a lost customer. Hiring takes weeks, a lower rate makes it worse, and shippers routinely split lanes between carriers.' }
  ],
  takeaways: ['Price each RFP lane from its full trip cost, then check it against the market.', 'Payment terms, tender rules, trailer pools and fines are costs: price them.'],
  tips: ['Return a lane sheet: yes, yes with conditions, or no, with a reason for each.'],
  mistakes: ['Bidding every lane at the shipper\'s target rate to win the award.']
});

/* ---------- Operations Expert: Business Models ---------- */
repairExercise('opsexpert.m4.l2', 'Which model fits each customer need?', { why: {
  'Daily store deliveries': 'The same stops every day suit trucks and drivers assigned to one customer.',
  'Occasional loads': 'Loads to changing places fit a one-way network that goes where the freight goes.',
  'A surge of loads': 'Loads beyond your own trucks can move on partner carriers that you arrange as a broker.'
} });
deepen2('opsexpert.m4.l2', {
  minutes: 22,
  body: [
    { h: 'Why it matters' },
    `The model decides who carries the risk when freight changes. In one-way work the fleet carries the risk of empty miles and rate swings. In dedicated work the customer usually pays for the trucks whether it uses them or not, but the fleet carries the risk of losing the whole account at once. In brokerage the fleet owns no trucks for those loads but carries the risk of a partner carrier failing, or being a fraud.`,
    { ig: 'versus', watchLabel: 'Watch for', icon: 'briefcase', title: 'Three models, three risks', items: [
      { t: 'One-way', sub: 'Trucks go where the loads go.', facts: [['Paid', 'Per load or per mile'], ['Empty miles', 'The carrier\'s problem']], watch: 'Rates swing with the market.' },
      { t: 'Dedicated', sub: 'Trucks and drivers assigned to one customer.', facts: [['Paid', 'Often a fixed weekly charge per truck plus a per-mile rate'], ['Empty miles', 'Usually built into the price']], watch: 'Losing the account idles the trucks.' },
      { t: 'Brokerage', sub: 'Another carrier hauls; you earn the difference.', facts: [['Paid', 'Shipper rate minus carrier rate'], ['Needs', 'Broker authority and a $75,000 bond or trust fund']], watch: 'Carrier vetting and service control.' }
    ], key: 'Choose the model by who should carry which risk, then price that risk.' },
    { h: 'Worked example: margin per load, two models' },
    { table: { head: ['', 'Own truck (one-way)', 'Brokered load'], rows: [
      ['Customer pays', '$2,000', '$2,000'],
      ['Direct cost', 'Truck and driver: $1,780', 'Partner carrier: $1,720'],
      ['Margin per load', '$220 (11%)', '$280 (14%)'],
      ['Still to pay from that margin', 'Little: the cost per mile already includes overhead', 'Brokerage staff, carrier vetting, claims, and paying carriers before the shipper pays you']
    ] } },
    `The brokered load shows the bigger margin on paper, but it carries costs the truck doesn't: the people who find and vet carriers, the fraud and claims risk, and cash paid to carriers weeks before the shipper pays. Compare models on the profit left after their own costs, not on the load margin alone.`,
    { h: 'A customer asks for dedicated' },
    { tabs: [
      { label: 'Priced like one-way', body: [
        { dialog: [['Customer', 'We want 10 dedicated trucks for three years.'], ['Sales', 'Great, we\'ll do it at the same per-mile rate we charge on one-way.']] },
        { ul: ['A per-mile price leaves the fleet unpaid in the customer\'s slow weeks.', 'Nothing about what happens when the account ends.'] }
      ] },
      { label: 'Priced as dedicated', body: [
        { dialog: [['Operations', 'For dedicated we price a weekly fixed charge per truck plus a per-mile rate, so the trucks you reserve are paid for in a slow week.'], ['Operations', 'On a three-year term we\'d want notice and a wind-down period if volumes change. This account would be about 25% of our revenue, so we\'ll keep growing our one-way network alongside it.'], ['Customer', 'Fair. Send the proposal.']] },
        { ul: ['Prices the trucks being held for the customer.', 'Plans for the account\'s end on day one.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: power-only is not brokerage', text: 'In [[Power-only|power-only]] work your tractor and driver pull a trailer owned by the customer or a trailer pool. You are still the carrier; you just don\'t supply the trailer. Brokerage means another carrier hauls the load and you arrange it, which needs broker authority of its own.' } }
  ],
  practice: [
    { h: 'Whose risk?' },
    { exercise: { type: 'classify', prompt: 'Which model carries each risk most?', categories: ['One-way', 'Dedicated', 'Brokerage'], items: [
      { text: 'Market rates drop 15% in a soft month', answer: 'One-way', why: 'One-way loads are priced at the market, so falling rates hit revenue directly.' },
      { text: 'The one customer closes its distribution center', answer: 'Dedicated', why: 'All the trucks on the account lose their work at once.' },
      { text: 'A partner carrier never shows up for the pickup', answer: 'Brokerage', why: 'You promised the load but someone else controls the truck.' },
      { text: 'Trucks deliver in a weak market and run 300 miles empty', answer: 'One-way', why: 'Trucks follow the freight, so weak markets mean empty miles you pay for.' },
      { text: 'A partner carrier is using a stolen identity', answer: 'Brokerage', why: 'Vetting carriers is the broker\'s job, and fraud lands on the broker.' },
      { text: 'The customer\'s volume drops but its drivers still expect their routes', answer: 'Dedicated', why: 'Dedicated drivers and trucks sit idle unless the contract pays for them anyway.' }
    ] } },
    { h: 'Concentration' },
    { exercise: { type: 'extract', sourceLabel: 'Revenue by customer (fictional)', source: 'Total revenue: $24,000,000\nLargest customer: $7,200,000\nSecond customer: $3,600,000', fields: [
      { label: 'Largest customer\'s share (%)', accept: ['30', '30%'] },
      { label: 'Top two customers\' share (%)', accept: ['45', '45%'] }
    ] } },
    { h: 'Decide' },
    { exercise: { type: 'choose', prompt: 'Your fleet caps any one customer at 20% of revenue. Your dedicated account is at 28% and asks for 5 more trucks. What do you do?', options: [
      { text: 'Take it to leadership with a plan to grow other accounts or price the extra risk', correct: true, why: 'The cap is a leadership rule; an exception needs their decision and a plan to reduce the risk.' },
      { text: 'Add the trucks, since a bigger account is good news', correct: false, why: 'It deepens the exact risk the cap exists to limit.' },
      { text: 'Refuse and cut the account back to 20% at once', correct: false, why: 'Cutting a large customer suddenly can lose the account and the revenue.' },
      { text: 'Add the trucks quietly so the rule doesn\'t block it', correct: false, why: 'Hiding a breach of a leadership rule removes the check it was meant to give.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A dedicated customer pays $2.40 a mile with no fixed charge. Its volume falls 30% for two months. What happens to the fleet?', o: ['Trucks stay assigned but earn 30% less', 'Nothing, since dedicated revenue is guaranteed', 'The customer pays for the unused trucks anyway', 'Drivers move to one-way loads at once by contract'], a: 0, e: 'With a per-mile price only, fewer miles means less revenue while the trucks and drivers stay reserved. That is why dedicated is usually priced with a weekly fixed charge per truck. Revenue isn\'t guaranteed without it, the customer pays nothing extra, and drivers don\'t move automatically.' },
    { t: 'scenario', q: 'Sales wants to broker overflow loads for a top customer. What must be in place first?', o: ['Broker authority, a $75,000 bond and carrier vetting', 'A spare trailer ready for each brokered load', 'A signed letter from each partner carrier\'s driver', 'Our own insurance extended to cover each partner carrier\'s trucks'], a: 0, e: 'Brokering needs broker registration with FMCSA, a $75,000 bond or trust fund (49 CFR 387.307) and a process to vet carriers. The partner carrier brings its own trailer and insurance, and its drivers don\'t sign anything with you.' }
  ],
  takeaways: ['Each model shifts a different risk: the market, one customer, or a partner.', 'Compare models on profit after their own costs, not on load margin alone.'],
  tips: ['Price dedicated with a fixed weekly charge per truck plus a per-mile rate.'],
  mistakes: ['Pricing dedicated work per mile only, so the customer\'s slow weeks cost you.']
});

/* ---------- Operations Expert: Insurance, Claims and Risk Strategy ---------- */
repairExercise('opsexpert.m4.l3', 'Which documents help defend a cargo claim?', { addOptions: [
  { text: 'The rate confirmation showing what the load paid', correct: false, why: 'The rate shows the price, not the freight\'s condition, so it doesn\'t defend a damage claim.' },
  { text: 'The tractor\'s last annual inspection report', correct: false, why: 'It shows the truck passed inspection, not how the cargo was loaded or delivered.' }
] });
deepen2('opsexpert.m4.l3', {
  minutes: 23,
  body: [
    { h: 'Why it matters' },
    `Insurers price a fleet on its record: crashes, claims, safety results and how incidents were handled. A few bad years follow the fleet to every renewal through its [[Loss run|loss runs]], the claims history insurers ask to see. Operations writes much of that record: who is dispatched, how tight schedules are, whether seals and photos are checked, and how fast a claim is answered.`,
    { h: 'Cargo claims: the clock and the defenses' },
    { table: { head: ['Point', 'What applies'], rows: [
      ['Time to file a claim', 'A carrier may not set less than 9 months for filing a claim (49 U.S.C. 14706(e))'],
      ['Time to sue after a denial', 'At least 2 years from the carrier\'s written notice that it disallowed the claim (14706(e))'],
      ['Who must prove what', 'The claimant shows the freight was handed over in good condition and arrived damaged or short, and the amount'],
      ['Carrier defenses', 'The damage was caused by the shipper, an act of God, a public enemy, public authority or the nature of the goods; proof comes from documents']
    ] } },
    { h: 'Worked example: the same claim, with and without documents' },
    { tabs: [
      { label: 'No documents', body: [
        { dialog: [['Receiver', 'Four pallets arrived crushed. We\'re claiming $12,400.'], ['Claims', 'Driver, what did the freight look like at pickup?'], ['Driver', 'I didn\'t see it loaded, and I didn\'t take any photos.']] },
        { ul: ['No notes on the BOL, no seal record, no photos.', 'The carrier is likely to pay most or all of the claim.'] }
      ] },
      { label: 'Documents', body: [
        { dialog: [['Receiver', 'Four pallets arrived crushed. We\'re claiming $12,400.'], ['Claims', 'Our BOL says "shipper load and count": the driver never saw the freight loaded. Seal 4471902 was intact at delivery, and your receiving clerk signed for it. The driver photographed the sealed doors at both ends.'], ['Receiver', 'Then we\'ll take it up with the shipper.']] },
        { ul: ['An intact seal and a "shipper load and count" note point back to how the trailer was loaded.', 'A minute of photos and notes saved $12,400.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: a bigger deductible means cheaper insurance?', text: 'A higher deductible or self-insured retention lowers the premium, but the fleet then pays every small claim itself. That only works if operations keeps small claims rare. Leadership and the insurance broker decide coverage; operations brings the claims data that shows what the fleet can carry.' } }
  ],
  practice: [
    { h: 'Which coverage pays?' },
    { exercise: { type: 'classify', prompt: 'Which coverage responds to each event?', categories: ['Auto liability', 'Cargo', 'Physical damage', 'Workers\' compensation'], items: [
      { text: 'Your trailer swings into a parked car and dents it', answer: 'Auto liability', why: 'Damage to someone else\'s property caused by your truck is auto liability.' },
      { text: 'Frozen food spoils when the reefer fails', answer: 'Cargo', why: 'Loss of the freight itself is a cargo claim.' },
      { text: 'Your tractor\'s hood and windshield are damaged by a deer', answer: 'Physical damage', why: 'Damage to your own equipment is covered by physical damage.' },
      { text: 'An employee driver hurts their back unloading', answer: 'Workers\' compensation', why: 'Injuries to your own employees at work fall under workers\' compensation.' },
      { text: 'Your driver rear-ends a pickup and injures its driver', answer: 'Auto liability', why: 'Injury to other people caused by your truck is auto liability.' },
      { text: 'Pallets tip over in transit and boxes are crushed', answer: 'Cargo', why: 'Damaged freight is a cargo claim, defended with loading and securement records.' }
    ] } },
    { h: 'Handle a damage report' },
    { exercise: { type: 'order', prompt: 'A receiver calls: 6 cartons damaged. Put the carrier\'s steps in order.', items: ['Ask the driver to note the damage on the delivery receipt and photograph it', 'Collect the BOL, seal numbers and pickup photos', 'Ask for the claim in writing with the amount', 'Investigate the cause and decide with the claims team', 'Review the cause at the monthly claims meeting'] } },
    { h: 'Find the fix' },
    { exercise: { type: 'choose', prompt: 'Cargo claims rose 40% this year. 70% of them are reefer temperature claims on one customer\'s loads. What is the best operations fix?', options: [
      { text: 'Check the pre-cool and setpoint steps on that customer\'s loads and fix the procedure', correct: true, why: 'A cluster on one customer points to a process gap you can find and close.' },
      { text: 'Raise the cargo deductible to save on the premium', correct: false, why: 'The fleet would pay more of the same claims itself; the cause stays.' },
      { text: 'Stop hauling reefer freight altogether', correct: false, why: 'Gives up the business instead of fixing one customer\'s process.' },
      { text: 'Ask drivers to be more careful with reefers', correct: false, why: 'Vague advice doesn\'t change the steps that cause the claims.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A shipper files a cargo claim 7 months after delivery. Your bill of lading terms say claims must be filed within 60 days. What applies?', o: ['It\'s in time: carriers can\'t set less than 9 months', 'It\'s late: the 60-day term on the bill of lading controls', 'It\'s late: federal law gives 6 months to file', 'It\'s in time: there is no deadline for cargo claims'], a: 0, e: 'Under 49 U.S.C. 14706(e) a carrier may not set less than 9 months for filing a claim, so a 60-day term can\'t cut it shorter. There is no 6-month federal limit, and there is a deadline: the carrier may set one of 9 months or more.' },
    { t: 'scenario', q: 'Premiums rose 18% at renewal. The insurer points to 3 rear-end crashes on one dedicated lane with tight appointments. What does operations do?', o: ['Re-plan that lane\'s schedule with safety', 'Switch insurers to find a lower premium', 'Raise the deductible and keep the lane as is', 'Retrain the three drivers involved'], a: 0, e: 'Crashes clustered on a tight-schedule lane point to the plan pushing drivers. Re-planning with safety fixes the cause. A new insurer sees the same loss runs, a higher deductible leaves the cause in place, and retraining three drivers misses the schedule the next driver gets.' }
  ],
  takeaways: ['Loss runs follow the fleet to every renewal, and operations writes much of them.', 'Carriers can\'t set less than 9 months to file a cargo claim, or less than 2 years to sue after a denial.'],
  tips: ['Photograph the sealed doors and the seal number at pickup and delivery on every load.'],
  mistakes: ['Treating claims as the insurer\'s job instead of a cause to fix.']
});

/* ---------- Operations Expert: Budgeting and Forecasting ---------- */
deepen2('opsexpert.m4.l4', {
  minutes: 22,
  body: [
    { h: 'Why it matters' },
    `The budget is the promise operations makes to the rest of the company: this many trucks running, this many miles, this much revenue at this cost. Finance plans cash, loans and hiring on it. A budget built on hopes, with every truck seated and every lane full, looks good in December and becomes a cash problem by March.`,
    { h: 'Worked example: one month, budget against actual' },
    `Budget: 60 seated trucks × 8,000 loaded miles × $2.50 = $1,200,000. Actual: 55 seated trucks ran 7,600 loaded miles each at $2.55 = $1,065,900. Revenue missed by $134,100 (11%).`,
    { ig: 'waterfall', icon: 'bar', title: 'Where the revenue miss came from (example)', fmt: '$', items: [
      { l: 'Budget', v: 1200000, type: 'start' },
      { l: '5 trucks unseated', v: -100000, tone: 'critical' },
      { l: '400 fewer miles per truck', v: -55000, tone: 'critical' },
      { l: 'Better rate', v: 20900, tone: 'success' },
      { l: 'Actual', v: 1065900, type: 'total' }
    ], note: 'Unseated trucks: 5 × 8,000 × $2.50. Fewer miles: 55 × 400 × $2.50. Rate: 418,000 miles × $0.05.' },
    `"Revenue was down 11%" tells leadership nothing to do. The split says: recruit to seat 5 trucks, and find out why each seated truck ran 400 fewer miles (here, waiting at two new customers). Rates actually helped.`,
    { h: 'Forecast a range' },
    { table: { head: ['Case', 'Seated trucks', 'Loaded miles per truck per month', 'Revenue at $2.50'], rows: [
      ['Low', '54', '7,600', '$1,026,000'],
      ['Expected', '57', '7,900', '$1,125,750'],
      ['High', '60', '8,200', '$1,230,000']
    ] } },
    `Each case gets a plan. At the low end: which costs you cut first and which customers get priority. At the high end: where partner carriers or extra hires come from. A single number gives leadership nothing to prepare with.`,
    { h: 'Explaining a variance' },
    { tabs: [
      { label: 'Vague', body: [
        { dialog: [['CFO', 'Why are we $134,000 short this month?'], ['Operations', 'The market was soft and a few things didn\'t go our way.']] },
        { ul: ['No cause anyone can act on.', 'Sounds like nothing can be done.'] }
      ] },
      { label: 'Operational', body: [
        { dialog: [['Operations', 'Three causes. Five trucks had no drivers all month: $100,000. Seated trucks ran 400 fewer loaded miles each, mostly waiting at two new customers: $55,000. Rates beat budget and gave back $20,900.'], ['Operations', 'Recruiting has four drivers starting this month, and we add detention terms at both customers next month.'], ['CFO', 'So the fix is people and waiting time, not price. Send me the seated count weekly.']] },
        { ul: ['Each cause in dollars, each with an action.', 'Leadership knows what to watch.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: budget versus forecast', text: 'The budget is set once and stays as the yardstick for the year. The forecast is updated each month with what you now know. Rewriting the budget to match a bad month hides the variance; keep the budget and update the forecast.' } }
  ],
  practice: [
    { h: 'Build a revenue line' },
    { exercise: { type: 'extract', sourceLabel: 'Budget inputs (fictional)', source: 'Seated trucks: 40\nLoaded miles per truck per week: 2,100\nRate per loaded mile: $2.45\nWeeks in the period: 4', fields: [
      { label: 'Loaded miles for the 4 weeks', accept: ['336000', '336,000'] },
      { label: 'Revenue ($)', accept: ['823200', '823,200', '$823,200'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '40 trucks × 2,100 miles × 4 weeks = 336,000 loaded miles. 336,000 × $2.45 = $823,200.' }] },
    { h: 'Name the variance' },
    { exercise: { type: 'classify', prompt: 'Which kind of variance does each cause create?', categories: ['Volume (trucks or loads)', 'Utilization (miles per truck)', 'Rate', 'Cost per mile'], items: [
      { text: 'Six trucks unseated for the month', answer: 'Volume (trucks or loads)', why: 'Fewer trucks running means fewer loads, whatever each truck does.' },
      { text: 'Average waiting at receivers rose 2 hours a load', answer: 'Utilization (miles per truck)', why: 'Hours at docks cut the miles each seated truck can run.' },
      { text: 'Spot rates fell on backhaul lanes', answer: 'Rate', why: 'The same miles earn less, so the rate line moves.' },
      { text: 'Diesel rose faster than the surcharge recovered it', answer: 'Cost per mile', why: 'Fuel is a per-mile cost; under-recovery raises cost per mile.' },
      { text: 'A key customer cut 20 loads a week', answer: 'Volume (trucks or loads)', why: 'Fewer loads offered is a volume change.' },
      { text: 'Tire prices rose 12%', answer: 'Cost per mile', why: 'Tires wear by the mile, so a price rise lifts cost per mile.' }
    ] } },
    { h: 'Keep the yardstick' },
    { exercise: { type: 'choose', prompt: 'In May revenue is 8% under budget. A manager suggests lowering the budget so the variance goes away. What do you suggest?', options: [
      { text: 'Keep the budget, update the forecast and explain the gap by cause', correct: true, why: 'The budget stays the yardstick; the forecast and the explanation show what changed.' },
      { text: 'Lower the budget to match, since May is already known', correct: false, why: 'Moving the target hides the miss and the lesson in it.' },
      { text: 'Raise next month\'s budget to make up the gap', correct: false, why: 'Adds hope to the plan without a reason to expect more revenue.' },
      { text: 'Stop reporting variances until the year-end', correct: false, why: 'Problems found in May can still be fixed in June; at year-end they can\'t.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Budget: 50 seated trucks × 8,000 loaded miles a month × $2.40. Actual: 46 trucks ran 8,000 miles each at $2.40. What is the variance, and its cause?', o: ['$76,800 short, from 4 unseated trucks', '$76,800 short, from lower rates per mile', '$7,680 short, from 4 unseated trucks', '$96,000 short, from fewer miles per truck'], a: 0, e: 'Budget $960,000; actual 46 × 8,000 × $2.40 = $883,200, so $76,800 short. Miles per truck and the rate matched budget, so the whole gap is the 4 trucks without drivers. $7,680 drops a zero, and $96,000 doesn\'t come from these numbers.' },
    { t: 'scenario', q: 'Leadership asks for next year\'s revenue. Driver hiring is uncertain. What do you hand over?', o: ['Low, expected and high cases with a plan for each', 'The expected case on its own, to keep it simple', 'The high case, to set a stretch goal for the team', 'Last year\'s revenue plus inflation'], a: 0, e: 'With hiring uncertain, a range with plans for each end lets leadership prepare. One number hides the risk, a stretch case invites a cash shortfall, and last year plus inflation ignores how many trucks will actually be seated.' }
  ],
  takeaways: ['Split a revenue miss into trucks, miles per truck and rate.', 'Keep the budget fixed; update the forecast each month.'],
  tips: ['Build the budget from seated trucks and real miles per truck.'],
  mistakes: ['Rewriting the budget to hide a variance.']
});

/* ---------- Operations Expert: CSA, Safety Ratings and Operations ---------- */
repairExercise('opsexpert.m5.l1', 'Which BASIC does each violation affect?', { why: {
  'Driving beyond the 11-hour limit': 'Driving past the 11-hour limit breaks the hours rules, so it counts in HOS Compliance.',
  'Inoperative brake lamp': 'A broken lamp is an equipment defect found at roadside, which counts in Vehicle Maintenance.',
  'Speeding 15 mph': 'Speeding is a driving behavior, so it counts in Unsafe Driving.'
} });
deepen2('opsexpert.m5.l1', {
  minutes: 23,
  body: [
    { h: 'Why it matters' },
    `CSA results decide who looks at your fleet. FMCSA uses them to pick carriers for warning letters and investigations; brokers, shippers and insurers check them before giving you freight or a quote. And an Unsatisfactory safety rating ends the business: once it takes effect, the carrier may not operate, from the 61st day after FMCSA's notice for most carriers and the 46th day for placarded hazmat and passenger carriers (49 CFR 385.13).`,
    { h: 'How a schedule becomes a violation' },
    { ig: 'process', icon: 'shield', title: 'From plan to CSA score', items: [
      { icon: 'clock', t: 'Tight appointment', d: 'The plan leaves no slack' },
      { icon: 'truck', t: 'Driver runs behind', d: 'Speeds or runs short on hours' },
      { icon: 'search', t: 'Roadside inspection', d: 'A violation is written' },
      { icon: 'bar', t: 'BASIC rises', d: 'Weighted by severity and how recent' },
      { icon: 'alert', t: 'Intervention', d: 'Warning letter or investigation' }
    ], note: 'Operations controls the first step, which is the cheapest place to fix it.' },
    { h: 'Worked example: reading your own BASICs' },
    `A regional fleet's monthly review shows 23 [[HOS|hours-of-service]] violations in six months. Sorted by lane, 15 come from two dedicated lanes whose 180-mile runs are planned at 60 mph through city traffic. The trucks really average about 47 mph there, which adds about 50 minutes to each run. Moving the appointments an hour later costs one call to the customer; leaving them means drivers keep running over their hours or speeding to make up time.`,
    { tabs: [
      { label: 'Push the drivers', body: [
        { dialog: [['Operations', 'Drivers, you have to hit those 06:00 appointments. No excuses.'], ['Driver', 'Then I\'m speeding or running out of hours every time.']] },
        { ul: ['Puts the pressure on drivers, who can only speed or break hours rules.', 'Pressing drivers to break the rules can be coercion under 49 CFR 390.6.'] }
      ] },
      { label: 'Change the plan', body: [
        { dialog: [['Operations', 'Our data shows the 06:00 slot needs 60 mph through rush hour on a 180-mile run. Real speed is about 47 mph, so the plan is 50 minutes short. Can we move to 07:00, or load the night before?'], ['Customer', '07:00 works for the dock.']] },
        { ul: ['Uses data to change the plan, not the driver\'s speed.', 'Fixes the cause of the violations.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: DataQs is for wrong records, not unwelcome ones', text: '[[DataQs|DataQs]] corrects records that are wrong: the wrong carrier or unit, a violation that doesn\'t match the facts, or a crash that qualifies for FMCSA\'s crash preventability review. A correct violation stays, however unfair the timing felt. Attach evidence such as ELD records, photos or repair orders; without it the reviewer has nothing to change.' } },
    `FMCSA approved changes to its Safety Measurement System in late 2024, including renaming the BASICs "compliance categories". Check FMCSA's CSA website for which method is in use when you read your scores.`
  ],
  practice: [
    { h: 'Sort the violations' },
    { exercise: { type: 'classify', prompt: 'Which BASIC does each roadside violation count against?', categories: ['Unsafe Driving', 'Hours-of-Service Compliance', 'Vehicle Maintenance', 'Driver Fitness'], items: [
      { text: 'Following too closely', answer: 'Unsafe Driving', why: 'How the vehicle is driven is an Unsafe Driving violation.' },
      { text: 'No record of duty status for the current day', answer: 'Hours-of-Service Compliance', why: 'Missing or false logs count in HOS Compliance.' },
      { text: 'Brake out of adjustment', answer: 'Vehicle Maintenance', why: 'An equipment defect found at roadside counts in Vehicle Maintenance.' },
      { text: 'Driving without a valid medical certificate', answer: 'Driver Fitness', why: 'Licenses, medical cards and qualifications count in Driver Fitness.' },
      { text: 'Using a hand-held phone while driving', answer: 'Unsafe Driving', why: 'Phone use while driving is a driving behavior.' },
      { text: 'Tire tread below the minimum depth', answer: 'Vehicle Maintenance', why: 'Worn tires are an equipment defect.' }
    ] } },
    { h: 'Build the request' },
    { exercise: { type: 'choose', prompt: 'An inspection on your record lists unit 2207, which you sold 8 months earlier. What do you attach to a DataQs request?', options: [
      { text: 'The bill of sale and the date the unit left the fleet', correct: true, why: 'It proves the unit wasn\'t yours on the inspection date.' },
      { text: 'A letter saying the fleet disagrees with the officer', correct: false, why: 'Disagreement isn\'t evidence; the reviewer needs proof.' },
      { text: 'The driver\'s statement that they drive carefully', correct: false, why: 'It says nothing about who owned the unit that day.' },
      { text: 'Nothing, since DataQs checks ownership by itself', correct: false, why: 'DataQs reviews what you send; it doesn\'t look up your sale.' }
    ] } },
    { h: 'Run the monthly review' },
    { exercise: { type: 'order', prompt: 'Put a monthly BASIC review in order.', items: ['Pull last month\'s inspections and violations', 'Sort violations by BASIC, lane, customer and driver', 'Find where operations plans cause a cluster', 'Agree fixes with safety and maintenance, each with an owner', 'Challenge any wrong records through DataQs'] } }
  ],
  checks: [
    { t: 'scenario', q: 'Your Vehicle Maintenance BASIC is rising. 60% of the violations are lighting defects found at roadside. Which fix works best?', o: ['Add a lighting check to every pre-trip and PM', 'Challenge every lighting violation in DataQs', 'Ask drivers to avoid known inspection sites', 'Wait for the violations to age out of the score'], a: 0, e: 'Lighting defects are cheap to find and fix before the truck leaves. DataQs is for wrong records, not correct ones, avoiding inspections doesn\'t fix lamps and can look like evasion, and new violations keep coming while old ones age out.' },
    { t: 'scenario', q: 'FMCSA\'s notice proposes an Unsatisfactory rating for your general-freight fleet. What does that mean for operations?', o: ['You may not operate from day 61 unless it\'s upgraded', 'Trucks keep running; the rating just raises insurance', 'You must park the trucks the day the notice arrives', 'Nothing changes until your next roadside inspection'], a: 0, e: 'Under 49 CFR 385.13, a general-freight carrier rated Unsatisfactory may not operate from the 61st day after the notice (the 46th for placarded hazmat and passenger carriers), unless it shows corrective action and gets an upgrade. It is more than an insurance issue, it isn\'t immediate, and inspections don\'t change it.' }
  ],
  takeaways: ['CSA data decides who FMCSA and customers look at; operations plans drive much of it.', 'An Unsatisfactory rating stops a carrier: day 61 for most, day 46 for hazmat and passenger carriers.'],
  tips: ['Sort violations by lane and customer; clusters point to schedules.'],
  mistakes: ['Telling drivers to hit appointments the data shows can\'t be met legally.']
});

/* ---------- Operations Expert: Equipment Strategy and Utilization ---------- */
repairExercise('opsexpert.m5.l2', 'A fleet has 200 tractors and 560 trailers.', { why: {
  '2.8 to 1': 'Divide trailers by tractors: 560 ÷ 200 = 2.8 trailers for each tractor.',
  '0.36 to 1': 'That divides tractors by trailers (200 ÷ 560), which turns the ratio upside down.',
  '3.6 to 1': 'No step of 560 ÷ 200 gives 3.6; redo the division, which gives 2.8.'
} });
deepen2('opsexpert.m5.l2', {
  minutes: 22,
  body: [
    { h: 'Why it matters' },
    `Tractors and trailers are among the biggest purchases a fleet makes. A unit that sits idle ties up money that could pay drivers; a worn-out unit kept too long costs breakdowns, tows and missed loads. Utilization numbers tell you which mistake you are making before finance does.`,
    { h: 'Worked example: the trailer request' },
    { table: { head: ['Question', 'Answer (fictional fleet)'], rows: [
      ['Tractors', '120'],
      ['Trailers', '300 (2.5 per tractor)'],
      ['Trailers at customers for 7+ days', '48'],
      ['Of those, empty and waiting to be collected', '31'],
      ['Trailers in the shop', '14']
    ] } },
    `Operations asked for 40 more trailers. The [[Dwell time|dwell]] report shows 31 empty trailers sitting at customers for more than a week. Collecting them, and charging trailer detention where the contract allows it, covers most of the 40 without spending capital. What remains, about 9 trailers, is now a real number for finance to decide on.`,
    { ig: 'bars', icon: 'wrench', title: 'Maintenance cost per mile by tractor age (example)', unit: '¢/mi', items: [['Year 1', 8], ['Year 2', 11], ['Year 3', 14], ['Year 4', 19], ['Year 5', 26], ['Year 6', 33, 'critical']], note: 'Costs climb with age. Replace when keeping the unit costs more than a newer one, counting downtime and resale.' },
    { h: 'Making the replacement case' },
    { tabs: [
      { label: 'A feeling', body: [
        { dialog: [['Operations', 'Unit 412 broke down again. Drivers hate it. Let\'s replace it.'], ['Finance', 'With what money, and why that truck rather than any other?']] },
        { ul: ['A complaint, not a case.', 'Finance can\'t compare it with anything.'] }
      ] },
      { label: 'A case', body: [
        { dialog: [['Operations', 'Unit 412 cost 33 cents a mile in maintenance last year against 14 cents for our year-3 trucks, and spent 11 days in the shop. At 110,000 miles a year that is about $20,900 more in repairs, before lost loads.'], ['Operations', 'A replacement costs about $27,600 a year in payments, but it gives back the shop days and we can sell 412 now while it still has resale value.'], ['Finance', 'Send it with the resale quote and we\'ll compare.']] },
        { ul: ['Numbers finance can check.', 'Counts downtime and resale, not just repair bills.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: utilization is more than miles', text: 'A tractor can run high miles and still be badly used if a third of them are empty. Read loaded miles per tractor, the share of [[Seated truck|seated]] tractors and trailer dwell together.' } }
  ],
  practice: [
    { h: 'Read the report' },
    { exercise: { type: 'extract', sourceLabel: 'Equipment report (fictional)', source: 'Tractors: 80\nSeated tractors: 72\nTrailers: 208\nTrailers idle at customers 7+ days: 26', fields: [
      { label: 'Trailer-to-tractor ratio (trailers per tractor)', accept: ['2.6', '2.6:1', '2.6 to 1'] },
      { label: 'Seated tractors (%)', accept: ['90', '90%'] },
      { label: 'Trailers idle 7+ days (%)', accept: ['12.5', '12.5%', '13'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: '208 ÷ 80 = 2.6. 72 ÷ 80 = 90%. 26 ÷ 208 = 12.5%.' }] },
    { h: 'What does it point to?' },
    { exercise: { type: 'classify', prompt: 'What does each fact point to?', categories: ['Recover or manage what you have', 'Replace the unit', 'Buy more units'], items: [
      { text: 'Trailers sit 9 days on average at two customers', answer: 'Recover or manage what you have', why: 'The trailers exist; they are stuck. Collect them and charge detention.' },
      { text: 'A 7-year-old tractor costs twice the fleet average per mile to maintain', answer: 'Replace the unit', why: 'Keeping it costs more than the newer units around it.' },
      { text: 'Every trailer is in use, dwell is on target, and loads are being turned away', answer: 'Buy more units', why: 'The fleet is using what it has well and still short, so the need is real.' },
      { text: 'Ten tractors have no drivers', answer: 'Recover or manage what you have', why: 'The trucks are there; seat them before buying more.' },
      { text: 'A trailer model with repeated floor failures past its useful life', answer: 'Replace the unit', why: 'Repeat failures on old units cost more than replacing them.' },
      { text: 'A new contract needs 15 drop trailers at the shipper, and none are spare', answer: 'Buy more units', why: 'New committed work with no spare trailers needs more units, priced into the contract.' }
    ] } },
    { h: 'Drop-and-hook' },
    { exercise: { type: 'choose', prompt: 'One customer moves from live loading to [[Drop and hook|drop-and-hook]], 4 loads a day. What equipment change is likely?', options: [
      { text: 'More trailers, so loaded and empty ones can wait at the dock', correct: true, why: 'Drop-and-hook needs trailers waiting at the customer as well as on the road.' },
      { text: 'Fewer trailers, since trucks no longer wait', correct: false, why: 'Tractors wait less, but trailers now wait instead, so you need more of them.' },
      { text: 'More tractors, since each load takes longer', correct: false, why: 'Drop-and-hook is faster for the tractor, not slower.' },
      { text: 'No change, since drop-and-hook only changes paperwork', correct: false, why: 'It changes where trailers sit, so the trailer count must change.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Trailer dwell at customers averages 5 days against a 2-day target. Operations asks for 30 more trailers. What do you ask for first?', o: ['A dwell report by customer and a recovery plan', 'A lease quote for 30 trailers before peak', 'Quotes for 30 new trailers from two dealers', 'Higher rates for every customer that holds trailers'], a: 0, e: 'With dwell at more than twice the target, owned trailers are sitting idle at customers. Find where and get them back first. Leasing or buying covers poor dwell control with capital, and raising rates for everyone punishes customers who return trailers on time.' },
    { t: 'scenario', q: 'Unit 518 costs 30 cents a mile to maintain against a 15-cent fleet average, and runs 100,000 miles a year. What is its extra repair cost a year?', o: ['$15,000', '$30,000', '$1,500', '$45,000'], a: 0, e: 'The extra is 15 cents a mile × 100,000 miles = $15,000. $30,000 is its whole maintenance cost, $1,500 drops a zero, and $45,000 adds the two rates together.' }
  ],
  takeaways: ['Recover idle trailers and seat idle tractors before buying.', 'Replace a unit when keeping it costs more than replacing it, counting downtime and resale.'],
  tips: ['Report trailer dwell by customer every week, with names.'],
  mistakes: ['Replacing units by age alone, without the cost-per-mile numbers.']
});

/* ---------- Operations Expert: Leading Dispatch Teams ---------- */
repairExercise('opsexpert.m5.l3', 'Which measures fit a dispatcher scorecard?', {
  why: {
    'On-time pickup and delivery': 'On-time service is a result customers feel, so it belongs on the scorecard.',
    'Driver home time kept': 'Home time kept is a result drivers feel and a main reason they stay.',
    'Hours violations on their board': 'Violations show whether the board\'s plans fit legal hours, a safety result.',
    'Number of phone calls made': 'Calls count effort, not results; a dispatcher fixing their own mistakes makes many.'
  },
  addOptions: [
    { text: 'Hours logged in to the TMS each shift', correct: false, why: 'Time at the screen shows effort, not whether loads, drivers and customers were served well.' },
    { text: 'Total loads booked, whatever the rate', correct: false, why: 'Booking volume without margin rewards cheap loads and can hurt the fleet\'s profit.' }
  ]
});
deepen2('opsexpert.m5.l3', {
  minutes: 22,
  body: [
    { h: 'Why it matters' },
    `A dispatcher is the person most drivers talk to most. A burned-out dispatcher with an oversized board stops calling back, plans late and leans on drivers to make up time. Those habits show up months later as driver quits, late loads and hours violations, long after anyone connects them to how the board was run.`,
    { h: 'Worked example: sizing boards from the work' },
    { table: { head: ['Board', 'Trucks', 'Calls and messages per truck per day', 'Contacts per day'], rows: [
      ['Regional, multi-stop', '18', '14', '252'],
      ['Long-haul one-way', '30', '6', '180'],
      ['Dedicated, repeat routes', '35', '4', '140']
    ] } },
    `By truck count the dedicated board is the biggest. By the work, the regional board is almost twice as heavy. If the regional dispatcher is always behind, the fix is a smaller regional board, not a talk about working faster.`,
    { h: 'A coaching conversation' },
    { tabs: [
      { label: 'Pressure', body: [
        { dialog: [['Manager', 'Your on-time is down again. You need to push your drivers harder.'], ['Dispatcher', 'They\'re already running hard.'], ['Manager', 'Then plan better.']] },
        { ul: ['Vague, and it invites pressure on drivers.', 'No real case, no skill to change.'] }
      ] },
      { label: 'Coaching on one load', body: [
        { dialog: [['Manager', 'Let\'s look at Tuesday\'s load 7731. It delivered 3 hours late. Walk me through the plan.'], ['Dispatcher', 'The driver had 9 hours of driving left, and the run was 520 miles. I thought it would fit.'], ['Manager', 'At a 50 mph average that\'s 10.4 hours of driving, more than the 9 left. What could you have done instead?'], ['Dispatcher', 'Relayed it, or asked to move the appointment before I offered the load.'], ['Manager', 'Good. Check hours left against miles before every offer.']] },
        { ul: ['A real case, one skill, and the dispatcher finds the answer.', 'Safety and service improve together.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: busy is not the same as good', text: 'The dispatcher who looks busiest is often fighting fires their own planning lit. Measure outcomes (on-time, home time kept, hours violations, billing accuracy) and listen to what drivers say. Activity counts reward motion, not results.' } }
  ],
  practice: [
    { h: 'Measure the work' },
    { exercise: { type: 'extract', sourceLabel: 'Board workload (fictional)', source: 'Board A: 20 trucks, 12 contacts per truck per day\nBoard B: 32 trucks, 5 contacts per truck per day', fields: [
      { label: 'Board A contacts per day', accept: ['240'] },
      { label: 'Board B contacts per day', accept: ['160'] },
      { label: 'Heavier board (A or B)', accept: ['A', 'a', 'Board A'] }
    ] } },
    { h: 'Ramp up a new dispatcher' },
    { exercise: { type: 'order', prompt: 'Put a new dispatcher\'s first months in order.', items: ['Shadow an experienced dispatcher on a full board', 'Run a small board with a daily review', 'Take a normal board with weekly case reviews', 'Work independently, with a monthly scorecard review'] } },
    { h: 'Back the dispatcher' },
    { exercise: { type: 'choose', prompt: 'A dispatcher refused to ask a driver to skip a break, and a load was 2 hours late. The customer complains to you. What do you tell the dispatcher?', options: [
      { text: 'Thank them, and handle the customer yourself', correct: true, why: 'They protected safety; leaders back that in public and take the customer call.' },
      { text: 'Write them up for the late load', correct: false, why: 'Punishing a safe call teaches every dispatcher to push drivers next time.' },
      { text: 'Ask them to call the customer and apologize for the delay', correct: false, why: 'It makes the dispatcher carry blame for doing the right thing.' },
      { text: 'Agree that next time they should push a little harder', correct: false, why: 'Pressing a driver to skip required rest is unsafe and can be coercion.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Board A has 18 regional trucks at 14 contacts each a day. Board B has 30 long-haul trucks at 6 each. Board A\'s dispatcher is always behind. What do you do?', o: ['Make Board A smaller, since it carries more work', 'Give Board A more trucks to even out the counts', 'Coach Board A\'s dispatcher to work faster', 'Swap the two dispatchers for a month'], a: 0, e: 'Board A has 252 contacts a day against Board B\'s 180, so it is the heavier board despite fewer trucks. Size by the work. More trucks makes it worse, coaching speed ignores the load, and swapping moves the problem to someone else.' },
    { t: 'scenario', q: 'Your best dispatcher by on-time has drivers who say "they never call back." What is the right read?', o: ['Good service, but a retention risk: check board load', 'It\'s fine, since on-time is the best on the floor', 'Drivers complain anyway; on-time is what counts most', 'Move the dispatcher to a smaller desk at once'], a: 0, e: 'Driver feedback is one of the best signals of how a board runs. Strong on-time with no call-backs often means an overloaded board, and those drivers may leave. Ignoring the feedback misses that, and moving the dispatcher before checking skips finding the cause.' }
  ],
  takeaways: ['Size boards by contacts and exceptions, not by truck count.', 'Coach on one real load and one skill at a time.'],
  tips: ['Back dispatchers in public when they put safety first, and handle the customer yourself.'],
  mistakes: ['Telling a struggling dispatcher to "push harder".']
});

/* ---------- Operations Expert: Choosing and Rolling Out Technology ---------- */
deepen2('opsexpert.m5.l4', {
  minutes: 22,
  body: [
    { h: 'Why it matters' },
    `Software costs show up twice: the price in the contract, and the months people spend learning it, working around it or quietly going back to spreadsheets. A tool that half the floor doesn't use costs the full license and delivers none of the savings promised in the sales deck.`,
    { h: 'Worked example: comparing two quotes' },
    { table: { head: ['', 'Vendor A', 'Vendor B'], rows: [
      ['License, 3 years', '$54,000', '$36,000'],
      ['Hardware', '$0', '$18,000'],
      ['Connecting it to your TMS', 'Included', '$15,000'],
      ['Training', 'Included', '$6,000'],
      ['Data export if you leave', 'Free, standard format', 'Fee, vendor\'s own format'],
      ['3-year total', '$54,000', '$75,000']
    ] } },
    `Vendor B looked a third cheaper on the license line. Over three years it costs $21,000 more, and leaving is harder. Total cost over the contract, not the headline price, is the number to compare.`,
    { h: 'Reviewing a pilot' },
    { tabs: [
      { label: 'Enthusiasm', body: [
        { dialog: [['Vendor', 'Your pilot team loved it!'], ['Manager', 'Great, let\'s roll it out to everyone on Monday.']] },
        { ul: ['"Loved it" is not a result.', 'No success measure, no fallback, no training plan.'] }
      ] },
      { label: 'Results', body: [
        { dialog: [['Manager', 'Our goal was to halve unbilled detention. In 60 days on the pilot board it fell from 38 loads a month to 15, and dispatchers say automatic arrival times save them 20 minutes a shift.'], ['Manager', 'Two problems: drop-and-hook stops don\'t record, and night shift hasn\'t been trained.'], ['Director', 'Fix those two, then roll out board by board.']] },
        { ul: ['Measured against the goal set before the pilot.', 'Names the gaps and fixes them before rollout.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: security and data aren\'t IT\'s problem alone', text: 'Every system that holds driver, customer or location data is a target for fraud and carries a privacy duty. Before signing, ask who can see the data, how users sign in ([[Multi-factor authentication|multi-factor sign-in]]), where data is stored, how you get it back if you leave, and what happens if the vendor is breached. Bring IT and legal in before the contract, not after.' } }
  ],
  practice: [
    { h: 'Compare the costs' },
    { exercise: { type: 'extract', sourceLabel: 'Two quotes (fictional)', source: 'Tool X: $1,500 a month, nothing else\nTool Y: $1,000 a month, plus $12,000 setup', fields: [
      { label: 'Tool X over 3 years ($)', accept: ['54000', '54,000'] },
      { label: 'Tool Y over 3 years ($)', accept: ['48000', '48,000'] },
      { label: 'Month in which Y\'s total catches up with X\'s', accept: ['24'] }
    ] } },
    { accordion: [{ title: 'Show the working', text: 'X: $1,500 × 36 = $54,000. Y: $1,000 × 36 + $12,000 = $48,000. Y saves $500 a month, so the $12,000 setup is paid back after 24 months.' }] },
    { h: 'Evaluate before signing' },
    { exercise: { type: 'multi', prompt: 'Which belong in your evaluation before signing? Select all that apply.', options: [
      { text: 'Demos on your own awkward scenarios', correct: true, why: 'Your real freight shows whether the tool fits; the vendor\'s script shows its best case.' },
      { text: 'Reference calls with fleets your size', correct: true, why: 'Similar fleets tell you what went wrong as well as what went right.' },
      { text: 'Total cost over the contract, including exit costs', correct: true, why: 'Setup, training and leaving can cost more than the license.' },
      { text: 'How data is exported if you leave', correct: true, why: 'Without it, your own history stays locked in the vendor\'s system.' },
      { text: 'The list of features you don\'t need yet', correct: false, why: 'Extra features add cost and confusion without solving your problem.' },
      { text: 'A promise to sign before the quarter-end discount ends', correct: false, why: 'A deadline set by the vendor\'s sales calendar rushes you past the checks.' }
    ] } },
    { h: 'Who decides?' },
    { exercise: { type: 'classify', prompt: 'Who leads each part of a technology project?', categories: ['Operations leads', 'IT or legal', 'Executive or finance'], items: [
      { text: 'Writing the success measure for the pilot', answer: 'Operations leads', why: 'Operations knows the problem and what a fix would look like.' },
      { text: 'Data security terms in the contract', answer: 'IT or legal', why: 'Security and data ownership need IT and legal review.' },
      { text: 'Approving the 3-year spend', answer: 'Executive or finance', why: 'Spending decisions belong to leadership and finance.' },
      { text: 'Training dispatchers before go-live', answer: 'Operations leads', why: 'Operations runs the floor and owns adoption.' },
      { text: 'Connecting the tool to the TMS', answer: 'IT or legal', why: 'Integrations between systems are IT work.' },
      { text: 'Signing the contract', answer: 'Executive or finance', why: 'Contracts are signed by people with authority to commit the company.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Vendor A costs $2,000 a month all-in. Vendor B costs $1,400 a month plus $18,000 setup. Over a 2-year contract, which costs less?', o: ['Vendor A, by $3,600', 'Vendor B, by $14,400', 'Vendor B, by $3,600', 'They cost the same'], a: 0, e: 'A: $2,000 × 24 = $48,000. B: $1,400 × 24 + $18,000 = $51,600. A is $3,600 cheaper. $14,400 compares monthly fees and forgets the setup, and the totals aren\'t equal.' },
    { t: 'scenario', q: 'After a 60-day pilot, unbilled detention fell 60% on the pilot board, but night shift wasn\'t trained. What next?', o: ['Train night shift, then roll out board by board', 'Roll out to every board on Monday', 'Extend the pilot another 6 months to be sure', 'Stop: one untrained shift means the tool failed'], a: 0, e: 'The pilot beat its goal, so close the gap it found and roll out in steps. Rolling out at once repeats the untrained-shift problem everywhere, six more months delays a proven saving, and a training gap isn\'t a tool failure.' }
  ],
  takeaways: ['Compare total cost over the contract, including setup, training and exit.', 'Judge a pilot against the success measure set before it started.'],
  tips: ['Keep the old process available until the new one meets its target.'],
  mistakes: ['Rolling out to everyone after a pilot that measured only enthusiasm.']
});

/* ---------- Operations Expert: Fuel Efficiency Programs ---------- */
repairExercise('opsexpert.m5.l5', 'Driver A averages 6.1 MPG', { why: {
  'Coach driver B': 'B\'s lower MPG comes from mountains and heavy loads; nothing yet shows a driving habit.',
  'Compare each driver': 'Comparing drivers on similar lanes and loads separates driving habits from terrain and weight.',
  'Give driver A a bonus': 'A\'s light, flat lanes make high MPG easier; a bonus now rewards the lane, not the driving.'
} });
deepen2('opsexpert.m5.l5', {
  minutes: 21,
  body: [
    { h: 'Why it matters' },
    `Fuel is one of the biggest lines in cost per mile, so small MPG changes move real money. A 100-truck fleet running 110,000 miles a truck each year at 6.5 MPG burns about 1.69 million gallons. At 6.8 MPG it burns about 1.62 million: roughly 75,000 gallons saved, about $300,000 at $4.00 a gallon.`,
    { h: 'Idling: the easiest gallons' },
    `The U.S. Department of Energy estimates that a heavy-duty truck burns about 0.8 gallon of fuel an hour while idling. A truck that idles 8 hours a night for heat or cooling, 200 nights a year, burns about 1,280 gallons that move nothing: about $5,100 a year at $4.00 a gallon. Cab heaters and [[APU|APUs]] do the same job on a fraction of the fuel.`,
    { ig: 'bars', icon: 'gauge', title: 'Where one fleet\'s yearly fuel savings came from (example)', unit: ' gal', items: [['Idle reduction', 32000, 'success'], ['Lower governed speed', 21000], ['Fewer empty miles', 18000], ['Tire pressure program', 14000]], note: 'Idling and speed are usually the biggest levers; equipment and planning add the rest.' },
    { h: 'Comparing drivers fairly' },
    { tabs: [
      { label: 'Raw MPG', body: [
        { dialog: [['Manager', 'Driver B, your MPG is 5.7. Driver A gets 6.1. You need to do better.'], ['Driver B', 'I haul heavy loads over the mountains. A runs light on flat roads.']] },
        { ul: ['Compares unlike lanes and loads.', 'The driver learns the program is unfair.'] }
      ] },
      { label: 'Like with like', body: [
        { dialog: [['Manager', 'Among drivers on mountain lanes with heavy loads, you\'re at 5.7 MPG against a group average of 5.5, near the top. Your idle time is 22% though; the group\'s is 12%.'], ['Driver B', 'I didn\'t know it was that high. I idle overnight for heat.'], ['Manager', 'Try the cab heater on overnight stops this month and we\'ll compare.']] },
        { ul: ['Compares with drivers on similar lanes and loads.', 'Finds one specific habit to change.'] }
      ] }
    ] },
    { callout: { kind: 'warning', title: 'Common confusion: a fuel bonus can pay for unsafe driving', text: 'A bonus based only on MPG can reward coasting downhill in neutral, or switching off climate control on hot nights and driving tired. Build safety into the program: no bonus in a month with a safety event, and targets set for each lane and load group.' } }
  ],
  practice: [
    { h: 'Put a number on idling' },
    { exercise: { type: 'extract', sourceLabel: 'Idle report (fictional)', source: 'Trucks: 50\nAverage idle hours per truck per week: 18\nIdle fuel use: 0.8 gallon per hour\nDiesel: $4.00 a gallon', fields: [
      { label: 'Idle gallons per truck per week', accept: ['14.4'] },
      { label: 'Fleet idle gallons per week', accept: ['720'] },
      { label: 'Fleet idle cost per week ($)', accept: ['2880', '2,880', '$2,880'] }
    ] } },
    { h: 'Name the lever' },
    { exercise: { type: 'classify', prompt: 'Which lever does each action pull?', categories: ['Driver behavior', 'Equipment', 'Planning and purchasing'], items: [
      { text: 'Coaching drivers to use cruise control on flat highways', answer: 'Driver behavior', why: 'Steady speed is a driving habit that coaching can change.' },
      { text: 'Fitting trailer side skirts', answer: 'Equipment', why: 'Skirts cut air drag at highway speed; it is a change to the trailer.' },
      { text: 'Cutting empty miles with a backhaul customer', answer: 'Planning and purchasing', why: 'Fewer empty miles means fewer gallons per loaded mile, a network decision.' },
      { text: 'Fitting automatic tire inflation systems', answer: 'Equipment', why: 'Keeping pressure right lowers rolling resistance without anyone remembering to check.' },
      { text: 'Buying fuel at stops with network discounts on the route', answer: 'Planning and purchasing', why: 'This lowers the price per gallon, not the gallons used.' },
      { text: 'Shutting the engine off instead of idling at docks', answer: 'Driver behavior', why: 'A driver\'s choice to idle or not, which coaching and data can change.' }
    ] } },
    { h: 'Fix the bonus' },
    { exercise: { type: 'choose', prompt: 'An MPG bonus pays the top 10% of drivers. Drivers on heavy-load mountain lanes never win. What change makes it fair?', options: [
      { text: 'Set targets by lane and load group, and reward improvement', correct: true, why: 'Each driver competes against similar work and is paid for getting better.' },
      { text: 'Remove mountain drivers from the program', correct: false, why: 'They have savings to find too, especially idling; excluding them wastes it.' },
      { text: 'Pay everyone the same bonus regardless of MPG', correct: false, why: 'Then the bonus no longer rewards anything.' },
      { text: 'Give mountain drivers lighter loads so they can compete', correct: false, why: 'Freight goes where customers need it; you can\'t plan loads around a bonus.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A truck idles 10 hours a night, 150 nights a year, at 0.8 gallon an hour. Diesel is $4.00. What does the idling cost a year?', o: ['$4,800', '$6,000', '$1,200', '$3,840'], a: 0, e: '10 × 150 × 0.8 = 1,200 gallons × $4.00 = $4,800. $6,000 treats each idle hour as a full gallon, $1,200 is the gallons read as dollars, and $3,840 applies the 0.8 twice.' },
    { t: 'scenario', q: 'Fleet MPG rose 4% after a fuel bonus started, but hard-braking events rose 30%. What do you do?', o: ['Add a safety gate and coach those drivers', 'Keep it as is, since MPG rose and fuel cost fell', 'End the fuel program and go back to no targets', 'Raise the bonus so more drivers will join in'], a: 0, e: 'A bonus that comes with more hard braking may be rewarding risky habits such as coasting. Gate the bonus on safety and coach the drivers involved. Keeping or raising it rewards the problem, and dropping the program throws away the real savings.' }
  ],
  takeaways: ['Idling burns about 0.8 gallon an hour for nothing; it is the easiest saving.', 'Compare MPG within lane and load groups, never fleet-wide.'],
  tips: ['Put idle percentage next to MPG on the monthly driver scorecard.'],
  mistakes: ['Paying an MPG bonus with no safety condition.']
});

/* ===========================================================================
   DISPATCH EXPERT: Leading the Dispatch Floor
   =========================================================================== */

/* ---------- Designing the Board ---------- */
fixCheck('dspexpert.m1.l1', 2, 'Every board should have a named backup', { t: 'scenario', q: 'Dispatcher Alex runs a 25-truck reefer board and calls in sick at 05:30. Who should take the board?', o: ['The named backup who has worked that board', 'Whoever arrives first on the morning shift', 'The shift lead, on top of their own board', 'Nobody: drivers call the main line all day'], a: 0, e: 'A named backup who has worked the board knows its drivers, customer rules and temperatures, so the loads keep moving. Whoever arrives first doesn\'t know them, a lead running two boards drops both, and a main line spreads the drivers across strangers.' });
deepen2('dspexpert.m1.l1', {
  minutes: 22,
  body: [
    { h: 'Why it matters' },
    `The board design decides who a driver calls at 02:00, who notices a truck going empty, and what happens when a dispatcher is sick. A poor design doesn't fail loudly. It shows up as one person always behind, drivers repeating their story to three people, and loads that fall through the gap between two desks.`,
    { h: 'Worked example: who a driver talks to' },
    { table: { head: ['Event on one load', 'Driver manager', 'Planner + driver manager', 'Customer desks'], rows: [
      ['Load offered', 'Driver manager', 'Planner', 'Desk for customer A'],
      ['Delay at the shipper', 'Driver manager', 'Driver manager', 'Desk for customer A'],
      ['Next load booked', 'Driver manager', 'Planner', 'Desk for customer B'],
      ['Home-time question', 'Driver manager', 'Driver manager', 'Whoever answers']
    ] } },
    `In the [[Driver manager|driver manager]] model the driver has one contact for everything. With planners, the driver still has one contact for the trip, and a specialist plans the loads. With customer desks, a driver may talk to a new person on every load, which is when drivers start saying "nobody here knows me".`,
    { h: 'Handing over a shift' },
    { tabs: [
      { label: 'A loose handover', body: [
        { dialog: [['Day dispatcher', 'Nothing much going on. Unit 214 might be late.'], ['Night dispatcher', 'Late where? Does the customer know?']] },
        { ul: ['No times, no promises, no next step.', 'The night dispatcher starts the shift by phoning around.'] }
      ] },
      { label: 'A written handover', body: [
        { dialog: [['Day dispatcher', 'Three things. Unit 214 is 2 hours behind for a 06:00 delivery; the receiver knows, and the driver has 4 hours of driving left, so check at 23:00.'], ['Day dispatcher', 'Unit 330 is empty in Memphis with no load yet; two options are in the notes. Unit 118\'s driver asked for a home-time call before 21:00.'], ['Night dispatcher', 'Got it. I\'ll call 118 first and check 214 at 23:00.']] },
        { ul: ['Unit, problem, what is done, what is next and when.', 'The night dispatcher can act without calling anyone.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: a bigger board isn\'t more efficient', text: 'Adding trucks to a board that is already behind doesn\'t save a salary; it moves the cost into late loads, missed [[Check call|check calls]] and drivers who quit. Size boards from messages, exceptions and empty trucks per day, and check again when the freight mix changes.' } }
  ],
  practice: [
    { h: 'Measure two boards' },
    { exercise: { type: 'extract', sourceLabel: 'Two boards (fictional)', source: 'Board 1: 22 trucks, 11 messages per truck per day, 7 exceptions a day\nBoard 2: 30 trucks, 5 messages per truck per day, 3 exceptions a day', fields: [
      { label: 'Board 1 messages a day', accept: ['242'] },
      { label: 'Board 2 messages a day', accept: ['150'] },
      { label: 'Board with more work (1 or 2)', accept: ['1', 'Board 1', 'one'] }
    ] } },
    { h: 'Pick the model' },
    { exercise: { type: 'classify', prompt: 'Which model fits each operation best?', categories: ['Driver manager', 'Planner + driver manager', 'Customer desks'], items: [
      { text: 'A 40-truck regional fleet whose drivers value one contact', answer: 'Driver manager', why: 'A small fleet can give each driver one person for everything.' },
      { text: 'A 300-truck one-way fleet where planning across the network matters', answer: 'Planner + driver manager', why: 'Specialist planners match loads across a big network; drivers keep one trip contact.' },
      { text: 'A dedicated operation where each customer has complex rules and daily schedules', answer: 'Customer desks', why: 'Deep knowledge of each customer\'s rules matters more than one contact per driver.' },
      { text: 'A small fleet with five dispatchers and long-serving drivers', answer: 'Driver manager', why: 'Strong long-term relationships suit one owner per group of drivers.' },
      { text: 'A large fleet that needs specialists to book and optimize loads', answer: 'Planner + driver manager', why: 'Separating planning from driver care lets each be done well at scale.' },
      { text: 'Two big shippers with their own portals, appointment systems and daily calls', answer: 'Customer desks', why: 'Each shipper\'s systems and contacts take a dedicated desk to run well.' }
    ] } },
    { h: 'Write the handover' },
    { exercise: { type: 'multi', prompt: 'What belongs in a written shift handover? Select all that apply.', options: [
      { text: 'Loads at risk, with times', correct: true, why: 'The next shift must know what could fail and when to check.' },
      { text: 'Trucks with no next load', correct: true, why: 'An empty truck left unplanned overnight loses a day of revenue.' },
      { text: 'Promises made to drivers or customers', correct: true, why: 'A promise the next shift doesn\'t know about gets broken.' },
      { text: 'What you already did on each open issue', correct: true, why: 'Saves the next shift from repeating calls or undoing your work.' },
      { text: 'A list of every load running normally', correct: false, why: 'Normal loads bury the few that need attention.' },
      { text: 'Your opinion of which drivers are difficult', correct: false, why: 'Opinions about people aren\'t facts the next shift can act on, and they color how drivers are treated.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'One dispatcher\'s board falls behind every Friday, though its truck count matches the others. What do you check first?', o: ['Messages and exceptions by day of week on that board', 'Whether the dispatcher leaves early on Fridays', 'How many trucks the other boards carry on Fridays', 'The dispatcher\'s typing speed and TMS shortcuts'], a: 0, e: 'Size and timing problems show in the work: that board may get its customers\' changes and empty trucks on Fridays. Check the workload by day before looking at the person. Other boards\' counts and typing speed don\'t explain a Friday pattern.' },
    { t: 'scenario', q: 'You\'re moving from driver managers to planners plus driver managers. Drivers worry they\'ll lose their contact. What keeps the change safe?', o: ['Keep one named contact per driver; pilot on one board', 'Switch the boards together in one week to avoid confusion', 'Let drivers call the planner for anything they need', 'Delay it until every driver agrees to the change'], a: 0, e: 'A named driver manager keeps the relationship, and a pilot shows the handoff problems on one board before every board has them. Switching all at once spreads the teething problems, routing drivers to planners undoes the split, and waiting for every driver\'s agreement stalls a decision that is leadership\'s to make.' }
  ],
  takeaways: ['Each board model changes how many people a driver must talk to.', 'Handovers name the unit, the problem, what is done and when to check next.'],
  tips: ['Count messages and exceptions per board for two weeks before resizing.'],
  mistakes: ['Handovers that say "nothing much going on".']
});

/* ---------- Decision Rights and Escalations ---------- */
repairExercise('dspexpert.m1.l2', 'Who owns each decision?', { why: {
  'Which of two on-plan loads': 'Choosing between loads that both fit the plan is everyday dispatch work.',
  'A rate below the lane minimum': 'Going below the lane minimum is a pricing decision above the dispatcher\'s authority.',
  'Stopping because of black ice': 'The driver decides to stop in hazardous conditions; the floor supports it and replans.',
  'Approving a $1,200 repair': 'Repair spending belongs to maintenance, even when the driver is waiting.'
} });
fixCheck('dspexpert.m1.l2', 2, 'Dispatch may approve repair spending', { t: 'scenario', q: 'A driver waits at a shop at 22:00. The mechanic wants approval for a $1,200 repair. Who approves it?', o: ['Maintenance, even though the driver is waiting', 'The dispatcher, to get the truck moving tonight', 'The driver, since they\'re at the shop', 'The customer, since their load is waiting'], a: 0, e: 'Repair spending is a maintenance decision, at any hour: maintenance knows the truck\'s history, warranty and whether the repair is right. Dispatch passes on the facts and plans around the delay; the driver and the customer don\'t approve repairs.' });
deepen2('dspexpert.m1.l2', {
  minutes: 21,
  body: [
    { h: 'Why it matters' },
    `Most floor mistakes aren't made by careless people. They come from someone making a decision they didn't know wasn't theirs, or waiting for an answer from someone who didn't know they owned it. A written decision list makes the everyday decisions faster and sends the risky ones to the right person.`,
    { h: 'Put limits on the list' },
    { table: { head: ['Decision', 'Dispatcher alone', 'Shift lead', 'Manager or other owner'], rows: [
      ['Hotel for a stranded driver', 'Up to $150 a night', 'Up to $400', 'Above $400'],
      ['Rate below the lane minimum', 'No', 'Up to 5% below, with a reason', 'More than 5% below'],
      ['Repair or tow', 'No: pass to maintenance', 'No: pass to maintenance', 'Maintenance decides'],
      ['Driver stops for safety', 'Support it', 'Support it', 'Never overridden']
    ] } },
    `These are example limits for a fictional fleet; use your company's own list and the escalation matrix. Limits turn "can I?" into a quick look-up. Without them, one dispatcher approves a $3,000 hotel and rental bill at night while another wakes the manager over $90.`,
    { h: 'Escalating well' },
    { tabs: [
      { label: 'A vague escalation', body: [
        { dialog: [['Dispatcher', 'Hey, there\'s a problem with a load. What should I do?'], ['Lead', 'Which load? What problem?']] },
        { ul: ['The lead has to pull every fact out.', 'Slow, and easy to get wrong.'] }
      ] },
      { label: 'A ready-to-decide escalation', body: [
        { dialog: [['Dispatcher', 'Load 8841, unit 227: the receiver is closed until Monday for a fire inspection. The driver has 6 hours left today.'], ['Dispatcher', 'Options: a layover near the receiver at about $150 a night, which the broker has agreed to pay, or reload here and swap trailers Monday. I recommend the layover. I need your call in 15 minutes.'], ['Lead', 'Go with the layover. Get the broker\'s approval in writing.']] },
        { ul: ['Facts, options, a recommendation and a deadline.', 'The lead can decide in one reply.'] }
      ] }
    ] },
    { callout: { kind: 'safety', title: 'Common confusion: "the driver decides" doesn\'t mean "the driver is on their own"', text: 'The driver owns the call to stop for weather, fatigue or illness. A carrier may not require or permit a driver to drive when fatigue or illness makes it unsafe (49 CFR 392.3), and hazardous conditions call for extreme caution and, when dangerous enough, stopping (392.14). The floor\'s job is to back the decision: find parking, move appointments and tell the customer.' } }
  ],
  practice: [
    { h: 'Use the limits' },
    { exercise: { type: 'classify', prompt: 'Using the example limits above, who decides?', categories: ['Dispatcher alone', 'Shift lead', 'Manager or other owner'], items: [
      { text: 'A $120 hotel for a stranded driver', answer: 'Dispatcher alone', why: 'Under the $150 limit, so the dispatcher books it and notes why.' },
      { text: 'A $320 hotel during a storm', answer: 'Shift lead', why: 'Above the dispatcher\'s $150 but inside the lead\'s $400.' },
      { text: 'A rate 3% below the lane minimum, with a reason', answer: 'Shift lead', why: 'Up to 5% below with a reason is the lead\'s call.' },
      { text: 'A rate 12% below the lane minimum', answer: 'Manager or other owner', why: 'More than 5% below goes to the manager or pricing.' },
      { text: 'A $550 tow for a breakdown', answer: 'Manager or other owner', why: 'Tows and repairs belong to maintenance, the other owner, whatever the amount.' },
      { text: 'A $600 hotel and rental car bill', answer: 'Manager or other owner', why: 'Above the lead\'s $400, so it goes up a level.' }
    ] } },
    { h: 'A driver who sounds wrong' },
    { exercise: { type: 'choose', prompt: 'It\'s 01:30. A dispatcher thinks a driver sounds confused on the phone, though the driver says they\'re fine. What does the dispatcher do?', options: [
      { text: 'Escalate to the shift lead and safety now, with what they heard', correct: true, why: 'Confusion can be fatigue or a medical problem; safety decides with the facts, fast.' },
      { text: 'Accept the driver\'s word, since driving is their decision', correct: false, why: 'The driver decides to stop, but a carrier may not permit an impaired driver to drive; it needs a check.' },
      { text: 'Tell the driver to keep going and check in an hour', correct: false, why: 'An hour of driving impaired is exactly the risk to stop.' },
      { text: 'Leave a note for the morning manager to decide', correct: false, why: 'The risk is happening now, not in the morning.' }
    ] } },
    { h: 'Build the message' },
    { exercise: { type: 'order', prompt: 'Put a good escalation message in order.', items: ['Load and unit', 'What happened, in one line', 'What you already did', 'Options and your recommendation', 'When you need an answer'] } }
  ],
  checks: [
    { t: 'scenario', q: 'A dispatcher messages the lead: "Problem with a load, what do I do?" What should your floor standard ask for instead?', o: ['Load, facts, options, a recommendation and a deadline', 'A call straight to the operations manager, skipping the lead', 'A written report once the load has delivered', 'The driver\'s opinion before any facts'], a: 0, e: 'An escalation with the load, facts, options, a recommendation and a deadline lets the lead decide in one reply. Skipping the lead jams the manager, a report after delivery is too late to decide anything, and opinions without facts slow it down.' },
    { t: 'scenario', q: 'Your fleet lets dispatchers approve hotels up to $150. A driver stranded by a storm needs $210 and the lead isn\'t answering. What does the dispatcher do?', o: ['Call the next person on the list, then book it', 'Leave the driver to pay and claim it back later', 'Book $210 and say nothing, since it\'s close', 'Tell the driver to drive on to a cheaper area'], a: 0, e: 'A decision list should name who to call when the lead doesn\'t answer; the driver needs a safe place to stop tonight. Leaving the driver to pay shifts the company\'s cost onto them, booking silently breaks the limit, and pushing a driver to keep driving in a storm is unsafe.' }
  ],
  takeaways: ['Put dollar and time limits on decisions so "can I?" has a quick answer.', 'Escalate with load, facts, options, a recommendation and a deadline.'],
  tips: ['List the next person to call when the shift lead doesn\'t answer.'],
  mistakes: ['Escalations that start with "there\'s a problem" and no facts.']
});

/* ---------- Fair Load Assignment and Driver Disputes ---------- */
fixCheck('dspexpert.m2.l1', 2, 'In a driver dispute, check load history', { t: 'scenario', q: 'A driver says they were promised the Friday run home, and it went to someone else. What do you do before answering?', o: ['Check load history, messages and what was promised', 'Ask the dispatcher whether the driver is reliable', 'Tell the driver the decision stands, so the board stays calm', 'Give this driver the next Friday run to settle it'], a: 0, e: 'Check the facts first: load history, messages and what was actually promised. Asking about the driver\'s reliability judges the person instead of the facts, defending the decision unchecked confirms the complaint, and handing out the next run settles nothing if the rules weren\'t followed.' });
deepen2('dspexpert.m2.l1', {
  minutes: 22,
  body: [
    { h: 'Why it matters' },
    `Drivers compare notes at every fuel island. When a few drivers seem to get the long, well-paid runs and home time on request, the rest stop trusting what dispatch tells them, and trust is what makes a driver accept a bad load when you need them to. A fairness problem nobody checks becomes a retention problem, and sometimes a formal complaint.`,
    { h: 'Worked example: checking the miles' },
    { ig: 'bars', icon: 'users', title: 'Paid miles per week, 8-week average (example)', unit: ' mi', items: [['Driver 1', 2450], ['Driver 2', 2380], ['Driver 3', 2350], ['Driver 4', 2310], ['Driver 5', 1720, 'warning'], ['Driver 6', 2290]], note: 'Same board, same equipment. One driver stands out.' },
    `Five drivers on the same board and equipment run between 2,290 and 2,450 miles a week. Driver 5 runs 1,720. Before anyone calls it unfair, check: did Driver 5 take time off, ask for shorter runs, or have a truck in the shop? If none of those, look at how loads were assigned. Either answer is worth telling the driver.`,
    { h: 'Hearing a dispute' },
    { tabs: [
      { label: 'Defend first', body: [
        { dialog: [['Driver', 'Why does Riley always get the Atlanta runs?'], ['Lead', 'Dispatch decides. That\'s how it works.']] },
        { ul: ['No facts, no reason, no check.', 'The driver leaves sure there are favorites.'] }
      ] },
      { label: 'Check, then explain', body: [
        { dialog: [['Lead', 'Let me check before I answer. I\'ll call you by 16:00.'], ['Lead (15:40)', 'I looked at eight weeks. Riley had 5 of 11 Atlanta runs because Riley lives near Atlanta and those runs end the week there. You had 2, both when your home time fit. There was one week you should have had it and didn\'t; that was our miss.'], ['Lead', 'From next week, Atlanta runs go first to drivers ending their week near there, then by rotation. I\'ve written that rule down.']] },
        { ul: ['Checks the records and keeps the call-back time.', 'Admits the one miss and writes the rule down.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: fair isn\'t the same as equal', text: 'Fair doesn\'t mean every driver gets the same miles. A driver who asks for every weekend at home, or for short runs, will earn less. Fair means the rules are written down, applied the same way to everyone, and the reasons for unusual choices are recorded, so you can show any driver why.' } }
  ],
  practice: [
    { h: 'The assignment rule' },
    { exercise: { type: 'order', prompt: 'Put the assignment checks in the order this lesson gives them.', items: ['Hours available for the load', 'Location: who can get there in time', 'Equipment the load needs', 'Promised home time', 'Rotation among the drivers left'] } },
    { h: 'Fair, recorded or wrong?' },
    { exercise: { type: 'classify', prompt: 'How do you judge each assignment choice?', categories: ['Fair under the rules', 'Fair, but record the reason', 'Not acceptable'], items: [
      { text: 'A driver with hours who is near the shipper gets the load', answer: 'Fair under the rules', why: 'Hours and location come first in the rule, so the choice explains itself.' },
      { text: 'A newer driver gets a long run because the senior driver\'s reefer is in the shop', answer: 'Fair, but record the reason', why: 'Fair, but it looks odd later unless the reason is written down.' },
      { text: 'A driver who refused an illegal schedule yesterday gets only short loads this week', answer: 'Not acceptable', why: 'Punishing a driver for refusing to break the rules is retaliation, which the law protects drivers against.' },
      { text: 'Rotation gives the next driver in line a load that fits their home time', answer: 'Fair under the rules', why: 'This is the rule working as written.' },
      { text: 'A driver gets a run out of turn because the customer needs someone trained on their site', answer: 'Fair, but record the reason', why: 'A real customer requirement, worth noting so other drivers can see why.' },
      { text: 'The dispatcher gives the best loads to drivers who never complain', answer: 'Not acceptable', why: 'It rewards silence, not the rules, and drivers notice quickly.' }
    ] } },
    { h: 'Answer the complaint' },
    { exercise: { type: 'choose', prompt: 'A driver complains: "My home time was missed 3 times this month." Records show 2 misses came from shipper delays and 1 from a planning error. What do you tell the driver?', options: [
      { text: 'All three facts, an apology for the planning miss, and what you changed', correct: true, why: 'Honest about each cause, owns the one that was yours, and shows a fix.' },
      { text: 'That shipper delays happen, so none of it counts', correct: false, why: 'Dismisses a real complaint and hides the planning error.' },
      { text: 'That all three were the shipper\'s fault', correct: false, why: 'Not true: one was your planning, and drivers find out.' },
      { text: 'That you\'ll look into it, with no date to come back', correct: false, why: 'An open promise with no date sounds like a brush-off.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A driver refused to drive past their hours last week and has had only short, low-paid loads since. Records confirm it. What is this?', o: ['Possible retaliation: stop it, fix it, report it', 'Normal rotation, since short loads happen to everyone', 'A pay issue for payroll to settle with the driver', 'The driver\'s choice, since they refused a load'], a: 0, e: 'Worse loads after refusing to break hours rules looks like retaliation, which federal law protects drivers against, and the threat of it is coercion under 49 CFR 390.6. Stop it, put the assignments right and report it. Rotation doesn\'t explain a pattern that started with the refusal, and it isn\'t a pay question.' },
    { t: 'scenario', q: 'Two drivers share a board: one averages 2,400 miles a week, the other 1,700. The lower one says it\'s favoritism. What do you check first?', o: ['Time off, requests and truck downtime, then assignments', 'Which driver has been with the fleet longer', 'Which driver the dispatcher gets on with better', 'Whether the lower-mile driver turned down any loads this year'], a: 0, e: 'Start with the explanations that are fair (time off, requested short runs, a truck in the shop), then check how loads were assigned. Seniority isn\'t in the rule, a dispatcher\'s liking is the problem you\'re testing for, and refused loads are only one of the reasons to check.' }
  ],
  takeaways: ['Fair means written rules applied the same way, with reasons recorded.', 'Punishing a driver for refusing to break the rules is retaliation: stop it and report it.'],
  tips: ['Run a monthly miles and home-time check per board and look at the outliers.'],
  mistakes: ['Answering a fairness complaint before checking the records.']
});

/* ---------- Running a Disruption Day ---------- */
fixCheck('dspexpert.m2.l2', 2, 'On a storm day the floor should plan', { t: 'scenario', q: 'A winter storm is forecast for tomorrow across your main lanes. What do you do today?', o: ['Plan for trucks stopping and warn customers now', 'Book extra loads so trucks run ahead of the storm', 'Tell drivers to push through to beat the weather', 'Plan to call customers once trucks actually stop'], a: 0, e: 'Drivers decide to stop in hazardous conditions, so plan for it today: parking, hours and new times, and tell customers early. Extra loads and pushing drivers add risk, and calling customers only after trucks stop gives them no time to plan.' });
deepen2('dspexpert.m2.l2', {
  minutes: 22,
  body: [
    { h: 'Why it matters' },
    `On a normal day, forty small decisions made by different people mostly work out. On a storm or outage day they collide: two dispatchers promise the same spare truck, three customers get three different stories, and nobody knows which drivers have stopped. One plan and one person in charge turn the chaos into a list.`,
    { h: 'The first hour' },
    { ig: 'gantt', icon: 'clock', title: 'The first three hours of a storm day (example)', from: '06:00', to: '09:00', ticks: ['06:00', '06:30', '07:00', '07:30', '08:00', '08:30', '09:00'], rows: [
      { l: 'Name the floor lead', s: '06:00', e: '06:10', tone: 'critical' },
      { l: 'Check on drivers in the storm area', s: '06:10', e: '07:10', tone: 'critical' },
      { l: 'Build the disruption board', s: '06:10', e: '06:40' },
      { l: 'Apply the priority rule', s: '06:40', e: '07:20', tone: 'warning' },
      { l: 'First customer updates', s: '07:20', e: '07:50' },
      { l: 'Update management', s: '07:50', e: '08:00' },
      { l: 'Next round of driver checks', s: '08:40', e: '09:00' }
    ], note: 'Drivers first, then the board, then customers and management on a set rhythm.' },
    { h: 'Worked example: two spare trucks, five problems' },
    { table: { head: ['Item', 'What it is', 'Due', 'Priority'], rows: [
      ['A', 'Driver stranded at a road closure, low on fuel', 'Now', '1: safety'],
      ['B', 'Frozen food in a reefer', 'Tomorrow 06:00', '2: temperature'],
      ['C', 'Hospital supplies', 'Tomorrow 10:00', '2: time-critical'],
      ['D', 'Key customer, dry freight', 'Tomorrow', '3: key customer'],
      ['E', 'Spot load at a high rate', 'Any day this week', '4: the rest']
    ] } },
    `Item A isn't a load; it's a person, so it comes first, whatever it takes. The two spare trucks go to B and C. D and E get early calls with new times. The rule decides, so nobody argues about who shouted loudest.`,
    { h: 'A customer update on a storm day' },
    { tabs: [
      { label: 'Vague', body: [
        { dialog: [['Customer', 'Where\'s my load?'], ['Dispatcher', 'There\'s a storm, everything\'s late. We\'ll let you know.']] },
        { ul: ['No load number, no time, no next update.', 'The customer will call again in an hour.'] }
      ] },
      { label: 'Specific', body: [
        { dialog: [['Dispatcher', 'Load 6620: the driver stopped at 05:40 because the interstate is closed by ice, and the state police expect it to reopen about 14:00.'], ['Dispatcher', 'New ETA is tomorrow 08:00 instead of today 16:00. Can your dock take an 08:00 slot? I\'ll update you at 14:00.'], ['Customer', '08:00 is fine.']] },
        { ul: ['Load, cause, new time, a question, and the next update.', 'Says the driver stopped, and doesn\'t push them to go.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: a fallback nobody has tested', text: 'A fallback plan in a drawer fails on the day you need it: the printer is out of toner, the export is a month old, the phone list has old numbers. Test it: once a quarter, run one hour on the paper board and fix whatever broke.' } }
  ],
  practice: [
    { h: 'Apply the priority rule' },
    { exercise: { type: 'classify', prompt: 'Where does each item go on the priority rule?', categories: ['1: Safety', '2: Time-critical or temperature', '3: Key customers', '4: The rest'], items: [
      { text: 'A driver reports chest pain at a rest area', answer: '1: Safety', why: 'A person in danger comes first: get emergency help to them now, before any freight decision.' },
      { text: 'An insulin shipment in a reefer, due tomorrow', answer: '2: Time-critical or temperature', why: 'Temperature-controlled medicine is harmed by delay or warmth.' },
      { text: 'A dedicated grocery account\'s daily dry load', answer: '3: Key customers', why: 'A key account with agreed priority, but dry freight can wait a little.' },
      { text: 'A spot load with flexible delivery', answer: '4: The rest', why: 'No promise or harm from a delay; rebook it in order.' },
      { text: 'A driver stuck overnight on a closed highway with no food', answer: '1: Safety', why: 'The driver\'s wellbeing comes before every load on the board.' },
      { text: 'Frozen seafood with a reefer alarm', answer: '2: Time-critical or temperature', why: 'An alarm means the product may be warming; act before it spoils.' }
    ] } },
    { h: 'When the TMS goes down' },
    { exercise: { type: 'multi', prompt: 'The TMS goes down at 07:00. Which steps are right? Select all that apply.', options: [
      { text: 'Open the latest board export and the phone list', correct: true, why: 'The tested fallback lets the floor keep working from known data.' },
      { text: 'Log every call, change and time on paper', correct: true, why: 'Billing, claims and the next shift need the record later.' },
      { text: 'Name one person to decide conflicting requests', correct: true, why: 'Stops two desks from promising the same truck.' },
      { text: 'Enter the paper log once systems return', correct: true, why: 'The record isn\'t complete until it is back in the system.' },
      { text: 'Stop dispatching until the TMS is back', correct: false, why: 'Drivers and freight keep moving; stopping strands both.' },
      { text: 'Let each dispatcher keep notes their own way', correct: false, why: 'Mixed notes are hard to enter and easy to lose.' }
    ] } },
    { h: 'What went wrong?' },
    { exercise: { type: 'choose', prompt: 'On a storm day two dispatchers promise the last spare truck to two different customers. What failed?', options: [
      { text: 'There was no single person in charge and no single disruption board', correct: true, why: 'One board shows the truck is taken; one lead settles the conflict.' },
      { text: 'One of the dispatchers didn\'t work fast enough', correct: false, why: 'Speed makes it worse when two people work from different lists.' },
      { text: 'The fleet should have had more spare trucks', correct: false, why: 'More trucks hides the gap; the next conflict happens anyway.' },
      { text: 'The customers called at the same time', correct: false, why: 'Customers will always call together on a storm day; the floor needs one plan.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A storm closes a highway. A key customer demands its load anyway, and the driver has stopped. What do you tell the customer?', o: ['The driver stopped safely; here is a new ETA and update time', 'You\'ll ask the driver to try a back road around the closure', 'The load will still arrive on time if the road reopens soon', 'Another truck will drive through the closure for them'], a: 0, e: 'Drivers decide to stop in hazardous conditions, and the floor backs them: give the customer facts, a new time and the next update. Back roads around a closure and a second truck put drivers at the same risk, and an "if" promise sets up another broken time.' },
    { t: 'scenario', q: 'After a 6-hour TMS outage, what makes the review useful?', o: ['Two or three changes to the plan, each with an owner', 'A list of who made mistakes during the outage', 'A thank-you email and a return to normal', 'Agreement that outages are rare and need no plan'], a: 0, e: 'A review is useful when it changes the plan: a daily export, a better phone list, a clearer lead role, each with an owner. Listing mistakes by person makes people hide them, thanks alone changes nothing, and outages come back.' }
  ],
  takeaways: ['On a disruption day the priority rule decides, not the loudest customer.', 'Test the fallback before you need it.'],
  tips: ['Keep a one-page storm-day message template for customers.'],
  mistakes: ['A fallback plan that has never been tried.']
});

/* ---------- Load Reviews: Learning From Failed Loads ---------- */
repairExercise('dspexpert.m3.l1', 'Is each action a strong or weak fix?', {
  why: {
    'Add check-in instructions': 'A field in the template helps every dispatcher on every future load, not just this one.',
    'Tell the dispatcher to read': 'It relies on one person remembering and doesn\'t change what the next person faces.',
    'Store receiver rules': 'Rules kept in the customer record are findable by everyone who books that receiver.',
    'Send a reminder': 'Reminders fade within weeks, and nothing in the process changes.'
  },
  categories: ['Strong (system)', 'Weak (person)', 'Follow-up check'],
  addItems: [
    { text: 'Count missed appointments at that receiver again next month', answer: 'Follow-up check', why: 'It doesn\'t fix anything itself; it checks whether the fix you made worked.' },
    { text: 'At the next review, ask whether the new template field is being filled in', answer: 'Follow-up check', why: 'It checks the system fix is actually used, so it doesn\'t fade unnoticed.' }
  ]
});
fixCheck('dspexpert.m3.l1', 2, 'Each action from a load review needs', { t: 'scenario', q: 'A review ended with: "Update the receiver instructions in the customer record." Six weeks later nothing has changed. What was missing?', o: ['A named owner and a due date', 'A longer description of the problem', 'The customer\'s approval first', 'A second review to confirm the cause'], a: 0, e: 'An action with no owner belongs to nobody, and one with no date never comes due. A longer write-up, the customer\'s approval or another review doesn\'t make anyone do it.' });
deepen2('dspexpert.m3.l1', {
  minutes: 21,
  body: [
    { h: 'Why it matters' },
    `A failed load costs money once: a missed-appointment fee, unbilled detention, a rejected load. The same failure next week costs it again, plus the customer's patience. Reviews are cheap: twenty minutes, a timeline and one or two changes. Skipping them is how a floor keeps paying for the same mistake.`,
    { h: 'Worked example: asking "why" until you reach the system' },
    { ig: 'process', icon: 'search', title: 'Load 4471: from refusal to fix', items: [
      { icon: 'thermo', t: 'Load refused', d: 'Product arrived at 41°F; the shipper set 34°F' },
      { icon: 'rotate', t: 'Why warm?', d: 'The reefer ran in cycle mode, not continuous' },
      { icon: 'user', t: 'Why cycle?', d: 'The driver set the unit from habit; the dispatch had no mode' },
      { icon: 'file', t: 'Why no mode?', d: 'The template has a setpoint field but no mode field' },
      { icon: 'clipboard', t: 'The fix', d: 'Add mode and pre-cool fields to the reefer template, this week' }
    ], note: 'Stop asking "why" when you reach something the floor can change for every future load.' },
    { h: 'Running it without blame' },
    { tabs: [
      { label: 'Looking for a name', body: [
        { dialog: [['Lead', 'Who set the reefer wrong?'], ['Dispatcher', 'Not me, I sent the setpoint.'], ['Lead', 'Well, someone messed up. Everyone be more careful.']] },
        { ul: ['Starts with a name, so people defend themselves.', 'Ends with "be careful", which changes nothing.'] }
      ] },
      { label: 'Looking for the gap', body: [
        { dialog: [['Lead', 'Let\'s build the timeline from the messages. 14:02, dispatch sent setpoint 34°F, no mode. 15:30, the driver pre-cooled and loaded. So the instruction never said continuous. Where else could that happen?'], ['Dispatcher', 'On every reefer load that uses that template.'], ['Lead', 'Then the template is the fix. I\'ll add mode and pre-cool fields today. Can you check last month\'s reefer loads for the same gap?']] },
        { ul: ['Starts from the record, not from a name.', 'Finds the fix that protects every future load.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: blameless doesn\'t mean nobody is accountable', text: 'A blameless review looks for the system cause first because that is what prevents a repeat. It doesn\'t excuse deliberate rule-breaking or coercion; those go to the manager through the normal process. Most failures, though, come from a gap the next person would fall into too.' } }
  ],
  practice: [
    { h: 'Run the review' },
    { exercise: { type: 'order', prompt: 'Put a 20-minute load review in order.', items: ['Build the timeline from the load record and messages', 'Find where the plan and reality split', 'Ask why until you reach a system cause', 'Agree one or two actions with owners and dates', 'Check next month whether the fix worked'] } },
    { h: 'Pick the strongest fix' },
    { exercise: { type: 'choose', prompt: 'A review finds three late loads at one receiver because its check-in moved to a different gate. Which action is strongest?', options: [
      { text: 'Update the customer record and the dispatch template with the new gate', correct: true, why: 'Every future load to that receiver carries the right gate automatically.' },
      { text: 'Tell the three drivers to read their messages more carefully', correct: false, why: 'The gate wasn\'t in the messages; the next driver hits the same problem.' },
      { text: 'Email the team about the new gate', correct: false, why: 'Emails are forgotten and new staff never see them.' },
      { text: 'Note the late loads in the drivers\' files', correct: false, why: 'Punishes people for a gap in the information they were given.' }
    ] } },
    { h: 'Choose what to review' },
    { exercise: { type: 'multi', prompt: 'Which loads belong on this month\'s review list? Select all that apply.', options: [
      { text: 'A refused reefer load', correct: true, why: 'A refusal has a clear customer impact and usually a process cause.' },
      { text: 'Detention that was never billed', correct: true, why: 'Lost money with a cause that will repeat if nothing changes.' },
      { text: 'A clever recovery that saved a hospital delivery', correct: true, why: 'Good saves show what works so it can become standard.' },
      { text: 'A dispatcher pressured to push a tired driver', correct: true, why: 'Safety pressure from the dispatch side always deserves a review.' },
      { text: 'Every load that delivered on time', correct: false, why: 'Too many to review, and most teach nothing new.' },
      { text: 'A load 5 minutes late with no customer impact', correct: false, why: 'Reviews go where the cost or the risk is.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Three loads failed this month at different customers, each because a dispatcher missed an appointment change sent by email. What is the system cause to fix?', o: ['Appointment changes arrive by email, outside the board', 'Three dispatchers who don\'t read their emails carefully enough', 'Customers who change appointments too often', 'Too few dispatchers on the floor that month'], a: 0, e: 'The same miss by three people points to the process: changes arrive in email, where they are easy to miss, instead of on the board. Blaming three people won\'t stop the fourth, customers will keep changing times, and staffing wasn\'t the pattern.' },
    { t: 'scenario', q: 'In a review, the timeline shows a dispatcher told a driver to keep driving past their hours. What happens?', o: ['Refer the coercion to the manager; also check the plan', 'Keep it blameless and fix the template', 'Close the review, since the load was delivered on time', 'Let the driver decide whether to report it'], a: 0, e: 'Blameless reviews don\'t cover coercion: telling a driver to break the hours rules goes to the manager through the normal process (49 CFR 390.6). The review still asks why the plan didn\'t fit the driver\'s hours. A delivered load doesn\'t excuse it, and reporting isn\'t the driver\'s burden.' }
  ],
  takeaways: ['Ask why until you reach something the floor can change.', 'Blameless reviews still send coercion and deliberate rule-breaking to the manager.'],
  tips: ['Start each review from the timeline in the messages, not from a name.'],
  mistakes: ['Ending a review with "be more careful".']
});

/* ---------- Standard Work for Dispatch ---------- */
fixCheck('dspexpert.m3.l2', 2, 'Standards should be dated, owned', { t: 'scenario', q: 'A refused reefer load shows the reefer checklist was two years old and nobody knew who updates it. What prevents a repeat?', o: ['An owner, a date and review after incidents', 'A new checklist written by each dispatcher', 'A yearly reminder email about the checklist', 'Printing the checklist on bright paper'], a: 0, e: 'A standard with a named owner and a date, reviewed after incidents and changes, stays current. Personal checklists split the standard into many versions, a yearly email doesn\'t update anything, and bright paper makes an old checklist easier to see, not right.' });
deepen2('dspexpert.m3.l2', {
  minutes: 21,
  body: [
    { h: 'Why it matters' },
    `Without standards, every dispatcher builds their own way of booking a load, and the floor runs at the level of whoever is on shift. New dispatchers learn whichever version they sit next to, and the same miss, such as a missing appointment number or an unrecorded detention start, repeats across boards.`,
    { h: 'Worked example: a booking checklist' },
    { ig: 'card', icon: 'clipboard', title: 'A one-minute booking checklist', form: 'Booking checklist (example)', rows: [
      ['Customer and load number', 'Both on the dispatch'],
      ['Pickup and delivery appointments', 'Confirmation numbers recorded'],
      ['Driver hours', 'Hours left cover the trip with a margin'],
      ['Equipment', 'Trailer type; reefer setpoint and mode'],
      ['Special instructions', 'Gate, check-in, safety gear, lumper'],
      ['Detention terms', 'Free time and notice rule from the rate con']
    ] },
    `Six lines, one minute. The checklist doesn't decide anything for the dispatcher; it makes sure the facts the decision needs are in front of them, every time.`,
    { h: 'Updating a standard' },
    { tabs: [
      { label: 'Fix it later', body: [
        { dialog: [['Dispatcher', 'The reefer checklist doesn\'t mention continuous mode.'], ['Lead', 'Just remember it. I\'ll fix the document when I get time.']] },
        { ul: ['The gap stays for everyone else.', 'Soon three edited copies sit on different drives.'] }
      ] },
      { label: 'Fix it today', body: [
        { dialog: [['Dispatcher', 'The reefer checklist doesn\'t mention continuous mode.'], ['Lead', 'Good catch, thank you. I own that one. I\'ll update it today, date it and replace the old version in the shared folder.'], ['Lead', 'Can you tell the night shift at handover? I\'ll add a change note at the top.']] },
        { ul: ['One owner, one place, a date and a change note.', 'The person who found the gap is thanked, so they report the next one.'] }
      ] }
    ] },
    { callout: { kind: 'info', title: 'Common confusion: standard work versus judgment', text: 'Standards handle the parts that should be the same every time: what to record, in what order, in which template. Judgment stays for the parts that differ: which driver, which option, what to tell a worried customer. A floor with no standards spends its judgment on remembering steps.' } }
  ],
  practice: [
    { h: 'Standardize, judge or escalate?' },
    { exercise: { type: 'classify', prompt: 'How should each be handled?', categories: ['Standardize', 'Judgment', 'Escalate'], items: [
      { text: 'The fields on every dispatch instruction', answer: 'Standardize', why: 'The same facts are needed every time, so a template should hold them.' },
      { text: 'Which of two good drivers gets a load', answer: 'Judgment', why: 'The rule narrows it down; the final choice depends on the day.' },
      { text: 'The end-of-shift handover format', answer: 'Standardize', why: 'A fixed format makes sure nothing is left out between shifts.' },
      { text: 'How to calm a customer whose load is late', answer: 'Judgment', why: 'Each customer and situation is different; a template can\'t cover the conversation.' },
      { text: 'A rate below the lane minimum', answer: 'Escalate', why: 'It is above the dispatcher\'s authority under the decision list.' },
      { text: 'A $900 hotel bill at night', answer: 'Escalate', why: 'Above the dispatcher\'s spending limit, so it goes to the lead or manager.' }
    ] } },
    { h: 'Ready for the next step?' },
    { exercise: { type: 'choose', prompt: 'A new dispatcher has run a small board for 3 weeks with no missed check calls, clean handovers and two good escalations. What next?', options: [
      { text: 'Move to a normal board with daily check-ins', correct: true, why: 'The work shows readiness, so move on, still with support.' },
      { text: 'Keep them on the small board for the full 8 weeks the plan lists', correct: false, why: 'Readiness, not a date, decides; holding them back wastes a good start.' },
      { text: 'Put them on nights alone to test them', correct: false, why: 'Skipping steps and support sets them up to fail.' },
      { text: 'Move them to a full board with no check-ins', correct: false, why: 'Still needs daily check-ins on the first normal board.' }
    ] } },
    { h: 'Keep standards current' },
    { exercise: { type: 'multi', prompt: 'What keeps a standard current? Select all that apply.', options: [
      { text: 'A named owner', correct: true, why: 'Someone is responsible for updating it when things change.' },
      { text: 'A date and a change note', correct: true, why: 'People can see if it is current and what changed.' },
      { text: 'One copy in one known place', correct: true, why: 'Nobody works from an old copy by mistake.' },
      { text: 'A review after incidents and customer changes', correct: true, why: 'Changes and failures show where it has gone out of date.' },
      { text: 'Printed copies at every desk', correct: false, why: 'Paper copies go stale and stay on desks after the update.' },
      { text: 'Each dispatcher keeping an edited version', correct: false, why: 'Many versions means nobody knows which is right.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'Two dispatchers book reefer loads differently, and one forgets the reefer mode every few weeks. What do you change?', o: ['One reefer checklist with a mode line, owned and dated', 'Ask the forgetful dispatcher to copy the other one', 'Let each keep their own way, since both mostly work', 'Send a monthly reminder about reefer mode to the floor'], a: 0, e: 'One owned, dated checklist with a mode line puts the fact in front of every dispatcher every time. Copying a colleague spreads a habit, not a standard, two ways that "mostly work" still fail on some loads, and reminders fade.' },
    { t: 'scenario', q: 'A new hire with five years of dispatch experience starts Monday. How do you use the onboarding steps?', o: ['Same steps, faster if their work shows it', 'Skip to a full board, since they have experience', 'Hold them on shadowing for the full first month', 'Let them choose which steps they need'], a: 0, e: 'Experience helps, but your customers, systems and rules are new to them, so use the same steps and move on as their work shows readiness. Skipping to a full board is the listed mistake, a fixed month ignores their progress, and choosing their own steps skips the evidence.' }
  ],
  takeaways: ['A short checklist puts the facts a decision needs in front of the dispatcher.', 'Every standard has one owner, one place, a date and a change note.'],
  tips: ['Thank the person who reports an out-of-date standard, then fix it that day.'],
  mistakes: ['Several versions of a checklist on different drives.']
});
