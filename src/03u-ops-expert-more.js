/* ---------------------------------------------------------------------------
   CONTENT — OPERATIONS EXPERT, modules 4–5: commercial strategy and fleet
   leadership. Regulations cited: 49 CFR 387.9 (minimum financial
   responsibility), 49 U.S.C. 14706 (Carmack cargo liability), FMCSA CSA /
   SMS BASICs and safety ratings (49 CFR 385). Numbers in examples are
   fictional and for practice.
   --------------------------------------------------------------------------- */
OPS_EXP.modules.push(
  {
    id: 'm4', title: 'Commercial Strategy', summary: 'Contracts and bids, business models, insurance and claims, budgets and forecasts.',
    lessons: [
      {
        id: 'l1', title: 'Customer Contracts, RFPs and Bids', minutes: 15,
        objectives: ['Read the terms that matter in a transportation contract', 'Build a bid from lane costs and capacity', 'Decide which lanes to bid on, and which to decline'],
        body: [
          `Large shippers buy transportation through **RFPs** (requests for proposal), usually once a year, awarding lanes to carriers at contracted rates. Winning the wrong lanes at the wrong price can lose money all year.`,
          { h: 'Terms that matter' },
          { table: { head: ['Term', 'Why it matters'], rows: [
            ['Volume and commitment', 'Is volume guaranteed, or just estimated? Must you accept every tender?'],
            ['Rates and fuel surcharge', 'Rate per mile or per load; how fuel is adjusted'],
            ['Accessorials', 'Detention free time and rates, layover, stops'],
            ['Service levels and penalties', 'On-time targets and fines'],
            ['Liability and insurance', 'Cargo limits, indemnity, required coverage'],
            ['Payment terms', 'Days to pay; affects cash flow']
          ] } },
          { h: 'Building a bid' },
          { ol: ['Know your cost per mile for that lane, including empty miles to and from it.', 'Check capacity: can you serve the volume with your drivers and equipment?', 'Look at network fit: does the lane give your trucks a reload, or strand them?', 'Price to cover cost and margin; don\'t chase volume below cost.'] },
          { compare: {
            yes: { title: 'Operations leads', items: ['Cost and capacity analysis', 'Lane fit recommendations', 'Service level feasibility'] },
            no: { title: 'Escalate, don\'t decide alone', items: ['Signing contracts (executive, legal)', 'Liability and indemnity terms (legal, insurance)', 'Rates below cost for strategic reasons (executive)'] }
          } }
        ],
        example: { title: 'The lane that stranded trucks', text: 'A fleet won a large RFP lane into a region with little outbound freight. Every delivery left a truck 300 miles from a reload. After six months, the lane\'s real cost per loaded mile was 22% higher than bid. At the next RFP, the fleet bid only on lanes that paired with existing outbound freight.' },
        practical: { title: 'Bid or pass?', exercise: { type: 'classify', prompt: 'Should the fleet bid on each lane?', categories: ['Bid', 'Pass or price higher'], items: [
          { text: 'Lane fits existing reloads; rate covers cost plus margin', answer: 'Bid', why: 'Good fit and price.' },
          { text: 'Lane strands trucks; offered rate is at cost', answer: 'Pass or price higher', why: 'Empty miles turn it into a loss.' },
          { text: 'Volume needs 15 more trucks than you have', answer: 'Pass or price higher', why: 'Capacity you can\'t deliver.' },
          { text: 'Backhaul lane for a busy outbound lane, at slightly lower rate', answer: 'Bid', why: 'Reduces empty miles network-wide.' }
        ] } },
        check: [
          { t: 'mc', q: 'What is an RFP in transportation?', o: ['A roadside inspection form used by state officers', 'A shipper\'s request for carriers to bid on lanes', 'A fuel purchase program with network discounts', 'A driver training plan required for new hires'], a: 1, e: 'Shippers award lanes through RFPs.' },
          { t: 'mc', q: 'Why include empty miles in a lane bid?', o: ['They cost nothing because no freight is moving', 'Getting to and from the lane is part of its real cost', 'Shippers pay for them separately on each invoice', 'They lower the fuel surcharge the shipper pays'], a: 1, e: 'Empty miles change the true cost.' },
          { t: 'tf', q: 'Winning more volume is always better, even below cost.', a: false, e: 'Below-cost volume loses money on every load.' }
        ],
        takeaways: ['Read volume, rates, accessorials, penalties, liability and payment terms.', 'Bid from real lane cost including empty miles.', 'Bid for network fit, not just volume.'],
        tips: ['Keep a lane scorecard: cost, rate, reload, service.', 'Involve legal early on liability terms.'],
        mistakes: ['Bidding on volume without checking capacity.', 'Ignoring payment terms.']
      },
      {
        id: 'l2', title: 'Business Models: Dedicated, One-Way, Brokerage', minutes: 14,
        objectives: ['Compare the main trucking business models', 'Match a model to a customer\'s needs', 'Recognize the risks each model carries'],
        body: [
          `The same trucks and drivers can be sold in different ways. Each model changes risk, margin and how operations runs.`,
          { table: { head: ['Model', 'How it works', 'Strength', 'Risk'], rows: [
            ['One-way (irregular route)', 'Trucks go where loads go', 'Flexible, broad market', 'Empty miles, rate swings'],
            ['Dedicated', 'Trucks and drivers assigned to one customer, often under a multi-year contract', 'Stable revenue, predictable driver schedules', 'Customer concentration; contract terms'],
            ['Regional / local', 'Short trips, drivers home daily or weekly', 'Driver retention', 'More stops, more dock time'],
            ['Brokerage / logistics', 'Arranges other carriers\' trucks for a margin', 'Asset-light, scalable', 'Carrier fraud, service control'],
            ['Power-only / drop trailer programs', 'Pull customer or pool trailers', 'Fast turns', 'Trailer tracking and pool management']
          ] } },
          { h: 'Mixing models' },
          `Many fleets mix them: dedicated contracts for stability, one-way to fill gaps, brokerage to serve customers when their own trucks are full. The mix needs clear rules so dispatch isn't fighting itself for the same trucks.`,
          { compare: {
            yes: { title: 'Operations leads', items: ['Model costs and capacity per model', 'Rules for which freight gets which trucks', 'Service performance by model'] },
            no: { title: 'Escalate, don\'t decide alone', items: ['Entering a new business model (executive)', 'Brokerage authority and bonds (compliance, legal)', 'Long dedicated contracts (executive, legal)'] }
          } }
        ],
        example: { title: 'One customer, 40% of revenue', text: 'A fleet grows a dedicated account to 40% of its revenue. When the customer moves a distribution center, half the dedicated trucks lose their work overnight. The fleet now caps any one customer at 20% of revenue and keeps a one-way network to absorb changes.' },
        practical: { title: 'Pick the model', exercise: { type: 'classify', prompt: 'Which model fits each customer need?', categories: ['Dedicated', 'One-way', 'Brokerage'], items: [
          { text: 'Daily store deliveries with the same drivers every day', answer: 'Dedicated', why: 'Stable, repeating routes fit a dedicated model.' },
          { text: 'Occasional loads to many destinations', answer: 'One-way', why: 'Varied lanes fit a flexible one-way network.' },
          { text: 'A surge of loads beyond your fleet\'s capacity', answer: 'Brokerage', why: 'Brokerage moves the extra loads with partner carriers.' }
        ] } },
        check: [
          { t: 'mc', q: 'What is a main risk of dedicated contracts?', o: ['Too many empty miles', 'Dependence on one customer', 'No predictable schedule', 'No trucks needed'], a: 1, e: 'Concentration risk if the customer changes.' },
          { t: 'mc', q: 'What is a main risk of brokerage?', o: ['Owning too many trucks for the freight', 'Carrier fraud and less control over service', 'Keeping its own drivers\' home time', 'Fuel costs on its own fleet of trucks'], a: 1, e: 'You depend on other carriers.' },
          { t: 'tf', q: 'Mixing business models needs clear rules about which freight gets which trucks.', a: true, e: 'Otherwise teams compete for the same capacity.' }
        ],
        takeaways: ['One-way, dedicated, regional, brokerage, power-only.', 'Each trades flexibility, stability and risk.', 'Mix with clear rules and limit customer concentration.'],
        tips: ['Track revenue share per customer quarterly.', 'Give each model its own profit view.'],
        mistakes: ['Letting one customer grow too large.', 'Mixing models without allocation rules.']
      },
      {
        id: 'l3', title: 'Insurance, Claims and Risk Strategy', minutes: 15,
        objectives: ['Explain the main types of trucking insurance', 'Describe carrier cargo liability and how claims work', 'Reduce claims cost through operations'],
        body: [
          `Insurance is one of a trucking company's largest costs, and it grows with claims. Operations decisions drive most claims: who drives, how loads are planned, how incidents are handled.`,
          { table: { head: ['Coverage', 'What it covers'], rows: [
            ['Auto liability', 'Injury and damage to others. Federal minimums apply to interstate carriers (49 CFR 387.9), for example $750,000 for general freight and more for some hazmat'],
            ['Cargo', 'Loss or damage to freight; customers often require specific limits'],
            ['Physical damage', 'The company\'s own trucks and trailers'],
            ['Workers\' compensation', 'Employee injuries'],
            ['General liability and others', 'Premises, trailer interchange, cyber and more, as needed']
          ] } },
          { h: 'Cargo liability' },
          `Under the Carmack Amendment (49 U.S.C. 14706), a carrier is generally liable for loss or damage to interstate freight, with limited defenses and time limits for filing claims. Contracts can change limits. Good documents (clean BOLs, seals, photos, signed PODs) are the best defense.`,
          { h: 'Operations levers' },
          { ul: ['Hire, train and coach drivers well; safety drives premiums.', 'Reduce cargo claims with seal discipline, securement and reefer checks.', 'Handle incidents fast and document them.', 'Review claims monthly for causes you can fix.'] },
          { compare: {
            yes: { title: 'Operations leads', items: ['Claims prevention practices', 'Incident documentation quality', 'Monthly claims cause review'] },
            no: { title: 'Escalate, don\'t decide alone', items: ['Buying or changing coverage (executive, broker)', 'Settling claims (claims, legal)', 'Contract liability terms (legal)'] }
          } }
        ],
        example: { title: 'Photos that saved a claim', text: 'A receiver files a $38,000 damage claim, saying pallets arrived crushed. The driver\'s photos at pickup show the pallets already damaged, noted on the BOL, with the shipper\'s signature. The claim is denied. The fleet adds pickup photos to every load checklist.' },
        practical: { title: 'Best defense', exercise: { type: 'multi', prompt: 'Which documents help defend a cargo claim? Select all that apply.', options: [
          { text: 'BOL with exceptions noted and signed', correct: true, why: 'Shows condition at pickup.' },
          { text: 'Seal numbers recorded at pickup and delivery', correct: true, why: 'Shows the trailer wasn\'t opened.' },
          { text: 'Reefer temperature records', correct: true, why: 'Shows the cold chain held.' },
          { text: 'The driver\'s fuel receipts', correct: false, why: 'Not relevant to cargo condition.' },
          { text: 'The driver\'s annual MVR', correct: false, why: 'A driving record doesn\'t show the cargo\'s condition.' }
        ] } },
        check: [
          { t: 'mc', q: 'Which coverage pays for injury and damage to others?', o: ['Cargo insurance', 'Auto liability', 'Physical damage', 'Workers\' compensation'], a: 1, e: 'Auto liability covers third parties.' },
          { t: 'mc', q: 'Which law generally makes interstate carriers liable for cargo loss or damage?', o: ['The Carmack Amendment', 'The Clean Air Act', 'The ELD rule', 'The Jones Act'], a: 0, e: '49 U.S.C. 14706.' },
          { t: 'tf', q: 'Operations decisions have little effect on insurance costs.', a: false, e: 'Safety and claims drive premiums.' }
        ],
        takeaways: ['Know auto liability, cargo, physical damage and workers\' comp.', 'Carmack generally makes carriers liable for cargo; documents defend you.', 'Operations drives claims; review causes monthly.'],
        tips: ['Standardize pickup and delivery photos.', 'Share claims trends with dispatch and safety.'],
        mistakes: ['Treating insurance as fixed overhead.', 'Losing claims for lack of documents.']
      },
      {
        id: 'l4', title: 'Budgeting and Forecasting', minutes: 14,
        objectives: ['Build an operations budget from drivers, miles and costs', 'Forecast volume and capacity for the next quarter', 'Track budget versus actual and act on variances'],
        body: [
          `A budget is the operations plan in numbers. It answers: how many trucks and drivers, how many miles, at what cost, for what revenue.`,
          { h: 'Building blocks' },
          { table: { head: ['Driver', 'Example input'], rows: [
            ['Trucks and drivers', 'Seated trucks, turnover and hiring plan'],
            ['Miles', 'Miles per truck per week, loaded and empty'],
            ['Revenue', 'Rate per loaded mile plus accessorials'],
            ['Variable costs', 'Driver pay per mile, fuel, maintenance, tires, tolls'],
            ['Fixed costs', 'Truck payments, insurance, terminal and staff costs']
          ] } },
          { h: 'Forecasting' },
          `Use history (last year, last quarter), customer forecasts and contract volumes, and the market (seasonal peaks). Forecast a range, not a single number, and plan what you'll do at the high and low ends.`,
          { h: 'Variance' },
          `Compare actuals with the budget monthly. Explain big variances in operational terms: "empty miles 4 points higher because two lanes lost their backhaul", not just "cost was over".`,
          { compare: {
            yes: { title: 'Operations leads', items: ['Operational inputs to the budget', 'Monthly variance explanations', 'Capacity forecasts'] },
            no: { title: 'Escalate, don\'t decide alone', items: ['Approving the budget (executive, finance)', 'Capital purchases (executive)', 'Headcount changes (executive, HR)'] }
          } }
        ],
        example: { title: 'Seated trucks, not owned trucks', text: 'A budget assumed 100 trucks at 2,200 miles a week. But only 88 trucks had drivers on average, because turnover was higher than planned. Revenue came in 12% short. The next budget used "seated trucks" based on actual driver numbers and a realistic hiring plan.' },
        practical: { title: 'Revenue estimate', exercise: { type: 'choose', prompt: '90 seated trucks × 2,000 loaded miles per week × $2.40 per loaded mile. Weekly line-haul revenue?', options: [
          { text: '$432,000', correct: true, why: '90 × 2,000 × 2.40 = 432,000.' },
          { text: '$180,000', correct: false, why: 'That leaves out the rate.' },
          { text: '$4,320,000', correct: false, why: 'Off by a factor of ten.' }
        ] } },
        check: [
          { t: 'mc', q: 'Which input most often makes a trucking budget too optimistic?', o: ['Counting owned trucks instead of seated trucks', 'Using last year\'s actual results as a base', 'Including fuel at the current price', 'Explaining variances in operational terms'], a: 0, e: 'Unseated trucks earn nothing.' },
          { t: 'mc', q: 'How should a forecast be expressed?', o: ['As a single exact number for each month', 'As a range, with plans for high and low ends', 'In words only, without any numbers', 'As last year\'s number plus a fixed percentage'], a: 1, e: 'Ranges reflect uncertainty.' },
          { t: 'tf', q: 'Variances should be explained in operational terms.', a: true, e: 'That shows what to fix.' }
        ],
        takeaways: ['Budget from seated trucks, miles, rates and costs.', 'Forecast ranges, with plans for both ends.', 'Explain variances operationally, monthly.'],
        tips: ['Track seated trucks weekly.', 'Separate loaded and empty miles in the budget.'],
        mistakes: ['Budgeting on owned trucks.', 'Single-number forecasts.']
      }
    ]
  },
  {
    id: 'm5', title: 'Fleet and Team Leadership', summary: 'Safety ratings, equipment strategy, leading dispatch, technology and fuel efficiency.',
    lessons: [
      {
        id: 'l1', title: 'CSA, Safety Ratings and Operations', minutes: 15,
        objectives: ['Explain the CSA BASICs and where the data comes from', 'Connect operations decisions to safety scores', 'Challenge incorrect records through DataQs'],
        body: [
          `FMCSA's **Compliance, Safety, Accountability (CSA)** program uses roadside inspections, crash reports and investigation results to measure carriers in seven **BASICs** (Behavior Analysis and Safety Improvement Categories). Customers, brokers and insurers look at these measures when choosing carriers.`,
          { table: { head: ['BASIC', 'Operations link'], rows: [
            ['Unsafe Driving', 'Speeding, tight schedules, phone use'],
            ['Crash Indicator', 'Crash history'],
            ['Hours-of-Service Compliance', 'Planning loads within legal hours'],
            ['Vehicle Maintenance', 'Defects found at roadside'],
            ['Controlled Substances/Alcohol', 'Testing and hiring'],
            ['Hazardous Materials Compliance', 'Placards, papers, securement'],
            ['Driver Fitness', 'Licenses, medical cards, qualifications']
          ] } },
          { h: 'Safety ratings' },
          `After an investigation, FMCSA can assign a safety rating of Satisfactory, Conditional or Unsatisfactory (49 CFR 385). An Unsatisfactory rating can stop a carrier from operating.`,
          { h: 'DataQs' },
          `If an inspection or crash record is wrong, for example a crash the carrier didn't cause that qualifies for review, or a violation recorded on the wrong carrier, it can be challenged through FMCSA's DataQs system with evidence.`,
          { compare: {
            yes: { title: 'Operations leads', items: ['Plans that keep drivers within hours and speed', 'Clean inspections through maintenance', 'Monthly BASIC review with safety'] },
            no: { title: 'Escalate, don\'t decide alone', items: ['DataQs challenges (safety, compliance)', 'Responding to investigations (safety, legal)', 'Driver discipline (safety, HR)'] }
          } }
        ],
        example: { title: 'The schedule that caused tickets', text: 'Unsafe Driving measures rise for a regional fleet. The safety team finds speeding tickets cluster on one customer\'s lane, where appointments left no slack. Operations renegotiates the appointment times. Speeding violations on the lane drop within two months.' },
        practical: { title: 'Which BASIC?', exercise: { type: 'classify', prompt: 'Which BASIC does each violation affect?', categories: ['Hours-of-Service Compliance', 'Vehicle Maintenance', 'Unsafe Driving'], items: [
          { text: 'Driving beyond the 11-hour limit', answer: 'Hours-of-Service Compliance', why: 'Hours violations feed HOS Compliance.' },
          { text: 'Inoperative brake lamp at roadside', answer: 'Vehicle Maintenance', why: 'An equipment defect feeds Vehicle Maintenance.' },
          { text: 'Speeding 15 mph over the limit', answer: 'Unsafe Driving', why: 'Speeding is a driving behavior: Unsafe Driving.' }
        ] } },
        check: [
          { t: 'mc', q: 'Where does CSA data mainly come from?', o: ['Customer satisfaction surveys sent each year', 'Roadside inspections, crashes and investigations', 'Fuel receipts submitted by the carrier', 'Load board postings and rate history'], a: 1, e: 'Inspection and crash records drive the measures.' },
          { t: 'mc', q: 'Which is an FMCSA safety rating?', o: ['Gold', 'Conditional', 'Preferred', 'Level 3'], a: 1, e: 'Satisfactory, Conditional or Unsatisfactory.' },
          { t: 'tf', q: 'Incorrect inspection or crash records can be challenged through DataQs.', a: true, e: 'With evidence, through FMCSA\'s DataQs.' }
        ],
        takeaways: ['CSA measures seven BASICs from inspections, crashes and investigations.', 'Operations plans drive Unsafe Driving and HOS results.', 'Ratings: Satisfactory, Conditional, Unsatisfactory.', 'Challenge wrong records via DataQs.'],
        tips: ['Review BASICs monthly with safety and maintenance.', 'Look for violations clustering by lane or customer.'],
        mistakes: ['Treating CSA as a safety-only problem.', 'Ignoring wrong records instead of challenging them.']
      },
      {
        id: 'l2', title: 'Equipment Strategy and Utilization', minutes: 14,
        objectives: ['Measure tractor and trailer utilization', 'Set a sensible trailer-to-tractor ratio', 'Plan replacement using cost and reliability'],
        body: [
          `Trucks and trailers are expensive. Too few, and you turn away loads; too many, and money sits idle. Equipment strategy balances them.`,
          { table: { head: ['Measure', 'What it shows'], rows: [
            ['Miles per tractor per week', 'How hard tractors work'],
            ['Seated tractor percentage', 'Trucks with drivers'],
            ['Trailer-to-tractor ratio', 'Trailers per tractor; drop-and-hook needs more'],
            ['Trailer dwell time', 'How long trailers sit at customers'],
            ['Maintenance cost per mile by age', 'When older units cost too much']
          ] } },
          { h: 'Replacement' },
          `Replace when the cost of keeping a unit (repairs, downtime, fuel) rises above the cost of a new one, considering resale value. Plan replacement in cycles so the fleet doesn't age all at once, and involve maintenance, finance and drivers.`,
          { compare: {
            yes: { title: 'Operations leads', items: ['Utilization and dwell tracking', 'Ratio recommendations', 'Replacement input with maintenance'] },
            no: { title: 'Escalate, don\'t decide alone', items: ['Buying or leasing equipment (executive, finance)', 'Selling units (finance)', 'Spec changes (maintenance, executive)'] }
          } }
        ],
        example: { title: 'Trailers parked at customers', text: 'A fleet thinks it needs 60 more trailers. A dwell report shows 85 trailers sitting more than 7 days at customers, many unused. Charging trailer detention and pulling idle trailers back frees enough capacity without buying new ones.' },
        practical: { title: 'Ratio', exercise: { type: 'choose', prompt: 'A fleet has 200 tractors and 560 trailers. What is the trailer-to-tractor ratio?', options: [
          { text: '2.8 to 1', correct: true, why: '560 ÷ 200 = 2.8.' },
          { text: '0.36 to 1', correct: false, why: 'That\'s tractors per trailer.' },
          { text: '3.6 to 1', correct: false, why: '560 ÷ 200 is 2.8, not 3.6.' }
        ] } },
        check: [
          { t: 'mc', q: 'What does trailer dwell time show?', o: ['Fuel use per trailer', 'How long trailers sit at customers', 'Trailer paint condition', 'Driver hours'], a: 1, e: 'Long dwell ties up capacity.' },
          { t: 'mc', q: 'When should a unit be replaced?', o: ['After exactly five years, whatever its condition', 'When keeping it costs more than replacing it, considering resale', 'When the drivers assigned to it ask for a new one', 'Only once it can no longer pass an inspection'], a: 1, e: 'Use cost and reliability.' },
          { t: 'tf', q: 'Drop-and-hook operations usually need more trailers per tractor.', a: true, e: 'Trailers wait at customers while tractors keep moving.' }
        ],
        takeaways: ['Track miles per tractor, seated percentage, ratios and dwell.', 'Recover idle trailers before buying more.', 'Replace on cost and reliability, in cycles.'],
        tips: ['Report dwell by customer monthly.', 'Track maintenance cost per mile by model year.'],
        mistakes: ['Buying trailers to cover poor dwell control.', 'Replacing the whole fleet at once.']
      },
      {
        id: 'l3', title: 'Leading Dispatch Teams', minutes: 14,
        objectives: ['Set a sustainable workload for dispatchers', 'Train and coach dispatchers', 'Build a team culture that supports drivers and safety'],
        body: [
          `Dispatchers make hundreds of decisions a day under pressure. How they are led shows up in driver turnover, safety and service.`,
          { h: 'Workload' },
          `Track trucks per dispatcher and the complexity of the freight. Regional work with many stops needs fewer trucks per dispatcher than long-haul one-way freight. Overloaded dispatchers cut corners and burn out.`,
          { h: 'Training and coaching' },
          { ul: ['New dispatchers shadow, then work a small board with review.', 'Coach with real cases: what went well, what to change.', 'Measure what matters: on-time service, driver miles and home time, safety, accuracy.', 'Share driver feedback with dispatchers; it\'s the best signal of how they work.'] },
          { h: 'Culture' },
          `Make it clear, by example, that safety beats service and that no one is punished for refusing to pressure a driver. Recognize dispatchers who catch problems early.`,
          { compare: {
            yes: { title: 'Manager decides', items: ['Board sizes and workload', 'Training plans and coaching', 'Team measures and recognition'] },
            no: { title: 'Escalate, don\'t decide alone', items: ['Headcount and pay (executive, HR)', 'Discipline and terminations (HR)', 'Changes in driver pay (executive)'] }
          } }
        ],
        example: { title: 'Fifty trucks, one dispatcher', text: 'Driver turnover on one board runs twice the fleet average. The board has 50 trucks and one dispatcher, who has no time to call drivers back. Splitting it into two boards of 25 cuts turnover on that board by a third within six months.' },
        practical: { title: 'What would you measure?', exercise: { type: 'multi', prompt: 'Which measures fit a dispatcher scorecard? Select all that apply.', options: [
          { text: 'On-time pickup and delivery', correct: true, why: 'On-time performance measures service.' },
          { text: 'Driver home time kept as promised', correct: true, why: 'Keeping home-time promises helps retain drivers.' },
          { text: 'Hours violations on their board', correct: true, why: 'It measures safety and compliance on their board.' },
          { text: 'Number of phone calls made', correct: false, why: 'Calls are activity, not an outcome.' },
          { text: 'Total miles driven by the whole fleet', correct: false, why: 'Fleet totals aren\'t under one dispatcher\'s control.' }
        ] } },
        check: [
          { t: 'mc', q: 'Which freight usually needs fewer trucks per dispatcher?', o: ['Long-haul one-way', 'Regional with many stops', 'Dedicated single-stop', 'Drop-and-hook'], a: 1, e: 'More stops mean more decisions per truck.' },
          { t: 'mc', q: 'Which signal says most about a dispatcher\'s work?', o: ['Their desk tidiness', 'Driver feedback and outcomes', 'Hours logged in the office', 'Email count'], a: 1, e: 'Drivers feel the dispatcher\'s work first.' },
          { t: 'tf', q: 'Dispatchers should never be punished for refusing to pressure a driver.', a: true, e: 'Safety culture depends on it.' }
        ],
        takeaways: ['Size boards by freight complexity.', 'Train by shadowing, coach with real cases.', 'Measure outcomes: service, home time, safety, accuracy.', 'Lead safety by example.'],
        tips: ['Hold short weekly case reviews.', 'Ask drivers about their dispatcher in stay interviews.'],
        mistakes: ['Measuring activity instead of outcomes.', 'Boards too big to call drivers back.']
      },
      {
        id: 'l4', title: 'Choosing and Rolling Out Technology', minutes: 14,
        objectives: ['Define requirements before choosing a system', 'Evaluate vendors on fit, data and cost', 'Roll out a system with training and measured results'],
        body: [
          `TMS, telematics, ELDs, load boards, visibility and fuel tools all promise savings. Most failures come from buying before defining the problem, or rolling out without training.`,
          { h: 'Before buying' },
          { ol: ['Define the problem and the measure of success (for example "cut detention billing losses by half").', 'List must-have requirements from the people who will use it.', 'Map the data: what goes in, what comes out, which systems it must connect to.', 'Check security and privacy: access control, data ownership, where data is stored.'] },
          { h: 'Evaluate' },
          { ul: ['Demos with your own real scenarios, not the vendor\'s script.', 'Reference calls with fleets like yours.', 'Total cost: licenses, hardware, integration, training, support, exit costs.', 'Contract terms: data export if you leave.'] },
          { h: 'Roll out' },
          `Pilot with a small team, train before go-live, keep a fallback, and measure the success target after 90 days.`,
          { compare: {
            yes: { title: 'Operations leads', items: ['Requirements and pilots', 'Training and adoption', 'Measuring results'] },
            no: { title: 'Escalate, don\'t decide alone', items: ['Contracts and spending (executive, finance)', 'Security and data terms (IT, legal)', 'Integrations with other systems (IT)'] }
          } }
        ],
        example: { title: 'The tool nobody used', text: 'A fleet bought a load-planning optimizer after a polished demo. Dispatchers found it didn\'t handle their drop-and-hook pools and went back to spreadsheets. A year later, the next project began with a pilot using the fleet\'s own scenarios and dispatchers on the selection team.' },
        practical: { title: 'Order the project', exercise: { type: 'order', prompt: 'Put the technology project steps in order.', items: ['Define the problem and success measure', 'Gather requirements from users', 'Evaluate vendors with real scenarios', 'Pilot with a small team', 'Roll out with training and measure results'] } },
        check: [
          { t: 'mc', q: 'What should come first in a technology project?', o: ['Signing the vendor\'s contract', 'Defining the problem and success measure', 'Training all users on the new tool', 'Choosing the vendor with the lowest price'], a: 1, e: 'Start with the problem.' },
          { t: 'mc', q: 'Which contract term protects you if you leave the vendor?', o: ['A longer contract', 'Data export rights', 'More licenses', 'Free training'], a: 1, e: 'You need your data back.' },
          { t: 'tf', q: 'Demos should use your own real scenarios.', a: true, e: 'Scripted demos hide gaps.' }
        ],
        takeaways: ['Problem and success measure first.', 'Evaluate on real scenarios, total cost and data terms.', 'Pilot, train, measure.'],
        tips: ['Put users on the selection team.', 'Ask references what went wrong, not just what went right.'],
        mistakes: ['Buying from a demo.', 'No data export clause.']
      },
      {
        id: 'l5', title: 'Fuel Efficiency Programs', minutes: 13,
        objectives: ['Identify the main drivers of fuel consumption', 'Build a fuel program with measurable targets', 'Engage drivers fairly in fuel savings'],
        body: [
          `Fuel is one of the largest operating costs. Small improvements in miles per gallon add up across a fleet.`,
          { table: { head: ['Lever', 'How it helps'], rows: [
            ['Speed', 'Fuel use rises quickly at higher speeds; governed speeds help'],
            ['Idle time', 'Idling burns fuel without moving; use idle reduction and APUs where appropriate'],
            ['Tire pressure and alignment', 'Low pressure and poor alignment raise rolling resistance'],
            ['Aerodynamics', 'Trailer skirts, tails, gap reducers'],
            ['Route and empty miles', 'Fewer empty miles means less fuel per loaded mile'],
            ['Fuel purchasing', 'Network discounts and buying at the right stops']
          ] } },
          { h: 'Running the program' },
          { ul: ['Measure MPG by truck, driver and lane, adjusted for load and terrain.', 'Set targets and review monthly.', 'Coach with data, not blame; compare like with like.', 'Reward improvement in a way that never encourages unsafe driving.'] },
          { compare: {
            yes: { title: 'Operations leads', items: ['Fuel targets and reporting', 'Route and empty-mile reduction', 'Driver coaching with safety'] },
            no: { title: 'Escalate, don\'t decide alone', items: ['Speed governor settings (safety, executive)', 'Fuel bonus programs (HR, executive)', 'Equipment purchases (finance)'] }
          } }
        ],
        example: { title: 'Idle time in winter', text: 'A fleet\'s idle time doubles each winter as drivers run engines overnight for heat. Installing fuel-fired cab heaters on the worst-affected units cuts winter idling sharply, keeps drivers warm and saves more than the heaters cost in one season.' },
        practical: { title: 'Fair comparison', exercise: { type: 'choose', prompt: 'Driver A averages 6.1 MPG on flat lanes with light loads. Driver B averages 5.7 MPG on mountain lanes with heavy loads. What is fair?', options: [
          { text: 'Coach driver B for low MPG', correct: false, why: 'Terrain and weight differ.' },
          { text: 'Compare each driver to others on similar lanes and loads', correct: true, why: 'Terrain and weight affect MPG, so compare like with like.' },
          { text: 'Give driver A a bonus', correct: false, why: 'Not a fair comparison yet.' }
        ] } },
        check: [
          { t: 'mc', q: 'Which change usually cuts fuel use?', o: ['Higher cruising speed', 'Less idling', 'Lower tire pressure', 'More empty miles'], a: 1, e: 'Idling burns fuel without moving.' },
          { t: 'mc', q: 'How should driver MPG be compared?', o: ['Against the fleet average for everyone', 'With drivers on similar lanes, loads and terrain', 'By the age of the truck they drive', 'By driver seniority and years of service'], a: 1, e: 'Fair comparisons build trust.' },
          { t: 'tf', q: 'Fuel bonuses must never encourage unsafe driving.', a: true, e: 'Safety comes first.' }
        ],
        takeaways: ['Speed, idling, tires, aero, routes and purchasing drive fuel use.', 'Measure fairly and coach with data.', 'Never reward unsafe driving.'],
        tips: ['Track idle percentage by truck monthly.', 'Combine tire pressure checks with PM visits.'],
        mistakes: ['Comparing drivers without adjusting for lanes.', 'Fuel targets that push drivers to skip safety.']
      }
    ]
  }
);
OPS_EXP.outcomes.push('Win the right freight: contracts and bids, business models, insurance and budgets', 'Lead the fleet: CSA results, equipment strategy, dispatch teams, technology and fuel programs');
