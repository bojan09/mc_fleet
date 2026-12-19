/* ---------------------------------------------------------------------------
   CONTENT — OPERATIONS ADVANCED, modules 4–5: equipment and special loads,
   complex loads and recovery. Regulations cited (49 CFR): 395.1(g)
   (sleeper berth), 172 Subpart F (placarding), 177.817 (shipping papers),
   383.93 (hazmat endorsement), 397 (hazmat routing); federal width limit
   23 CFR 658.15. Size and weight permits are issued by each state.
   Cross-border procedures change often: lessons describe the shape of the
   work and send people to the customs broker and compliance team for the
   current rules. Loads, people and amounts are fictional.
   --------------------------------------------------------------------------- */
OPS_ADV.modules.push(
  {
    id: 'm4', title: 'Equipment and Special Loads', summary: 'Drop-and-hook and power-only, team and relay planning, hazmat and oversize loads.',
    lessons: [
      {
        id: 'l1', title: 'Drop-and-Hook, Power-Only and Trailer Pools', minutes: 14,
        objectives: ['Compare live loads with drop-and-hook', 'Explain power-only and trailer pools', 'Track trailers so pools don\'t leak'],
        body: [
          `How a load is picked up shapes how many hours the driver loses at the dock.`,
          { table: { head: ['Model', 'How it works', 'Trade-off'], rows: [
            ['Live load / live unload', 'The driver waits while the dock loads or unloads', 'Simple, but waiting time eats hours; detention disputes'],
            ['Drop-and-hook', 'The driver drops one trailer and hooks another that is already loaded or unloaded, instead of waiting at the dock', 'Fast for the driver; needs extra trailers at the site'],
            ['Power-only', 'The carrier supplies tractor and driver; the trailer belongs to the shipper, broker or a leasing company', 'No trailer needed; check trailer condition and paperwork'],
            ['Trailer pool', 'A set of trailers kept at a customer site for drop-and-hook', 'Needs tracking and regular audits']
          ] } },
          { h: 'Keep the pool honest' },
          { ul: ['Know how many trailers should be at each pool, and check against GPS or yard checks.', 'Record every drop and hook: trailer number, time, loaded or empty, seal number.', 'Watch for trailers sitting too long; they cost money and may be forgotten loads.', 'On power-only, the driver inspects the trailer before hooking. Defects are reported before leaving.'] },
          { compare: {
            yes: { title: 'You can do', items: ['Plan drops and hooks', 'Record trailer moves and seals', 'Run pool counts and flag gaps', 'Refuse a trailer with safety defects'] },
            no: { title: 'Escalate, don\'t decide', items: ['Adding or pulling pool trailers (manager)', 'Missing trailers (security, maintenance)', 'Damage to a customer\'s trailer (claims, manager)'] }
          } }
        ],
        example: { title: 'The pool that shrank', text: 'A customer pool should hold 12 trailers. A monthly yard check finds 9. GPS shows two at another customer\'s site, dropped by mistake months ago, and one with no signal. The two are recovered; the third is reported to security. The fleet adds a weekly GPS pool count.' },
        practical: { title: 'Pick the model', exercise: { type: 'classify', prompt: 'Which model fits?', categories: ['Live load', 'Drop-and-hook', 'Power-only'], items: [
          { text: 'A shipper with two trailers of yours at the dock, loading overnight', answer: 'Drop-and-hook', why: 'Swap trailers on arrival.' },
          { text: 'A small shipper with one dock and no room for extra trailers', answer: 'Live load', why: 'No space to drop.' },
          { text: 'A broker supplies its own trailer and needs a truck and driver', answer: 'Power-only', why: 'Tractor and driver only.' }
        ] } },
        check: [
          { t: 'mc', q: 'What is drop-and-hook?', o: ['The driver waits while the trailer is loaded at the dock', 'The driver drops one trailer and hooks one that is already loaded or emptied', 'The carrier supplies only a trailer, with no tractor', 'Freight is moved from one trailer to another'], a: 1, e: 'It saves the driver waiting time.' },
          { t: 'mc', q: 'On power-only, who usually owns the trailer?', o: ['The carrier that is hauling it', 'The shipper, broker or a leasing company', 'The driver, who leases it personally', 'The receiver named on the delivery'], a: 1, e: 'The carrier supplies tractor and driver only.' },
          { t: 'tf', q: 'Trailer pools need regular counts against GPS or yard checks.', a: true, e: 'Without audits, trailers go missing or sit forgotten.' }
        ],
        takeaways: ['Live loads cost hours; drop-and-hook saves them.', 'Power-only means someone else\'s trailer: inspect it.', 'Count pools regularly and record every move.'],
        tips: ['Keep pool targets and counts on one shared sheet or TMS screen.', 'Flag trailers idle longer than your company\'s threshold.'],
        mistakes: ['Dropping at the wrong customer and not recording it.', 'Hooking a trailer without checking the seal and condition.']
      },
      {
        id: 'l2', title: 'Team and Relay Planning', minutes: 14,
        objectives: ['Plan a team load within each driver\'s hours', 'Explain the sleeper berth split options', 'Design a relay that keeps freight moving'],
        body: [
          `Some loads must move faster than one driver's hours allow. Two ways to do it: **teams** (two drivers in one truck) or **relays** (drivers swap the trailer at points along the way).`,
          { h: 'Teams' },
          `Each team driver keeps their own log and limits. While one drives, the other rests in the sleeper berth. Under 49 CFR 395.1(g), a driver can split the required 10 hours off duty into two periods (one of at least 7 hours in the sleeper berth and the other at least 2 hours), as long as the two add up to at least 10. Compliance decides which options your fleet uses.`,
          { h: 'Relays' },
          `In a relay, driver A takes the trailer halfway and swaps with driver B, who takes it on, often swapping back on the return. Both drivers sleep at home or at the relay point more often. Relays need a secure swap point, matching timing, and paperwork showing the seal at each handover.`,
          { table: { head: ['', 'Team', 'Relay'], rows: [
            ['Speed', 'Very high; truck rarely stops', 'High, if swaps are on time'],
            ['Driver life', 'Hard: sleeping in a moving truck', 'Better: more nights at home'],
            ['Cost', 'Two drivers per truck', 'More trucks and planning'],
            ['Security', 'Truck rarely parked', 'Seal checks at every swap']
          ] } },
          { compare: {
            yes: { title: 'You can do', items: ['Plan team and relay loads within hours', 'Record seal numbers at each swap', 'Adjust swap times with both drivers'] },
            no: { title: 'Escalate, don\'t decide', items: ['Which sleeper berth options the fleet uses (compliance)', 'Pairing drivers into teams (manager)', 'Swap points that aren\'t secure (security)'] }
          } }
        ],
        example: { title: 'The swap at the truck stop', text: 'A 1,400-mile expedited load runs as a relay. Driver A leaves at 06:00, drives 600 miles, and meets driver B at a secure truck stop at 18:00. They check the seal together, record it, and swap trailers. B delivers the next morning; A takes B\'s trailer home. Both sleep in their own beds that week.' },
        practical: { title: 'Team or relay?', exercise: { type: 'choose', prompt: 'A 2,200-mile load must deliver in 48 hours, and no relay points exist on the lane. Best plan?', options: [
          { text: 'A solo driver, pushing hard', correct: false, why: 'Not legally possible in 48 hours.' },
          { text: 'A team, with each driver within their own limits', correct: true, why: 'A team keeps the truck moving legally.' },
          { text: 'Two solo drivers in two trucks', correct: false, why: 'Doesn\'t make one load faster.' }
        ] } },
        check: [
          { t: 'mc', q: 'In a team, how are hours of service tracked?', o: ['One shared log for the truck', 'Each driver keeps their own log and limits', 'Only the lead driver logs', 'Teams are exempt from hours rules'], a: 1, e: 'Each driver has their own limits.' },
          { t: 'mc', q: 'Which split of the 10-hour break is allowed under 395.1(g)?', o: ['5 hours plus 5 hours, taken anywhere at all', '7+ hours in the sleeper plus 2+ hours, totaling 10+', 'Ten separate one-hour breaks during the day', '4 hours in the sleeper plus 4 hours off duty'], a: 1, e: 'One period of 7+ hours in the sleeper and another of 2+ hours (or 8/2).' },
          { t: 'tf', q: 'At each relay swap, the seal number should be checked and recorded.', a: true, e: 'It proves the load wasn\'t opened between drivers.' }
        ],
        takeaways: ['Teams: two drivers, each with their own limits.', 'Sleeper berth splits: one period of 7+ hours in the sleeper berth plus one of 2+ hours, totalling 10+ (for example 7/3 or 8/2).', 'Relays: better driver life, seal check at every swap.'],
        tips: ['Plan relay swaps at secure, staffed locations.', 'Confirm both drivers\' hours before setting a swap time.'],
        mistakes: ['Treating a team as one driver with 22 hours.', 'Swapping trailers without recording the seal.']
      },
      {
        id: 'l3', title: 'Hazmat Basics for Dispatch', minutes: 15,
        objectives: ['Recognize when a load is hazardous material', 'Check the driver, truck and paperwork a hazmat load needs', 'Plan hazmat routes and respond to incidents correctly'],
        body: [
          `Hazardous materials (hazmat) include fuels, gases, corrosives, some batteries, chemicals and many everyday products in bulk. They are regulated by 49 CFR Parts 171–180 and 397. Dispatch doesn't classify hazmat (the shipper does), but must make sure the load goes with the right driver, truck and paperwork.`,
          { h: 'Before accepting' },
          { table: { head: ['Check', 'Why'], rows: [
            ['Shipper\'s shipping papers describe the hazmat (UN number, class, quantity)', 'Required; the driver must keep them within reach (49 CFR 177.817)'],
            ['Placards required?', 'Depends on class and quantity (49 CFR 172 Subpart F); the shipper should provide them'],
            ['Driver endorsement', 'A CDL with a hazmat (H or X) endorsement is required when the load needs placards (49 CFR 383.93)'],
            ['Carrier authority and insurance', 'Some materials need a federal hazmat safety permit and higher insurance'],
            ['Emergency response information', 'Must travel with the load']
          ] } },
          { h: 'Routing' },
          `Some tunnels, bridges and city areas ban or restrict hazmat. States designate hazmat routes for certain materials (49 CFR 397). Plan the route before dispatch, not on the road.`,
          { callout: { kind: 'warning', title: 'Spills and leaks', text: 'If a hazmat load leaks or is in a crash, the driver moves away upwind if safe and calls 911. Never ask the driver to inspect a leak or move the truck unless emergency services say so. Then notify safety and compliance immediately; there are reporting rules.' } },
          { compare: {
            yes: { title: 'You can do', items: ['Check paperwork, placards and endorsements', 'Plan legal hazmat routes', 'Assign only qualified drivers'] },
            no: { title: 'Escalate, don\'t decide', items: ['Classifying a product as hazmat or not (shipper, compliance)', 'Loads needing permits you don\'t have (compliance)', 'Spills, leaks and incident reports (safety, compliance)'] }
          } }
        ],
        example: { title: 'The driver without the endorsement', text: 'A placarded load of paint thinner is booked. The only available driver doesn\'t have a hazmat endorsement. The dispatcher declines to swap the paperwork or skip the placards and asks the broker to move the pickup by six hours, when a qualified driver is free.' },
        practical: { title: 'Ready to go?', exercise: { type: 'multi', prompt: 'A placarded hazmat load. Which must be in place before dispatch? Select all that apply.', options: [
          { text: 'Driver with a hazmat endorsement', correct: true, why: 'Required for placarded loads.' },
          { text: 'Shipping papers within the driver\'s reach', correct: true, why: '49 CFR 177.817 requires the papers within reach.' },
          { text: 'A route checked for hazmat restrictions', correct: true, why: 'Tunnels and some areas restrict hazmat.' },
          { text: 'A driver with at least 10 years of experience', correct: false, why: 'Not a regulatory requirement, though some shippers ask for it.' },
          { text: 'A trailer less than two years old', correct: false, why: 'Trailer age isn\'t a hazmat requirement.' }
        ] } },
        check: [
          { t: 'mc', q: 'Who classifies a product as hazardous material?', o: ['The dispatcher booking the load', 'The shipper', 'The driver at pickup', 'The receiver'], a: 1, e: 'The shipper classifies and describes it on the shipping papers.' },
          { t: 'mc', q: 'A load needs placards. What must the driver have?', o: ['A tanker endorsement only', 'A CDL with a hazmat endorsement', 'A passenger endorsement', 'Nothing extra'], a: 1, e: '49 CFR 383.93.' },
          { t: 'wwyd', q: 'A hazmat load is leaking after a minor crash. You tell the driver to:', o: ['Check the leak and tighten the valve', 'Move away upwind if safe and call 911', 'Keep driving to the receiver', 'Cover the leak with a tarp'], a: 1, e: 'Safety first; emergency services handle the leak.' }
        ],
        takeaways: ['The shipper classifies; dispatch checks driver, truck, paperwork and route.', 'Placarded loads need a hazmat-endorsed driver.', 'Shipping papers and emergency info travel with the load.', 'Leaks: upwind, 911, then safety.'],
        tips: ['Keep a list of drivers with hazmat endorsements and their expiry dates.', 'Check routes for tunnel and city restrictions in advance.'],
        mistakes: ['Assuming small quantities never need placards.', 'Assigning any free driver to a placarded load.']
      },
      {
        id: 'l4', title: 'Oversize and Overweight Permits', minutes: 14,
        objectives: ['Recognize when a load is oversize or overweight', 'Explain how state permits shape the route and schedule', 'Plan escorts, travel times and communication'],
        body: [
          `A load is **oversize** when it is wider, taller or longer than legal limits, and **overweight** when it exceeds weight limits. Moving it needs a permit from every state on the route.`,
          { table: { head: ['Dimension', 'Typical limit'], rows: [
            ['Width', '8 ft 6 in (102 in) on federal highways (23 CFR 658.15)'],
            ['Height', 'Set by each state, often 13 ft 6 in to 14 ft'],
            ['Length', 'Set by states; 53 ft trailers are common'],
            ['Weight', '80,000 lb gross on the Interstate, plus axle limits']
          ] } },
          { h: 'What permits decide' },
          { ul: ['The exact route, which must be followed', 'Travel days and hours (many states ban moves at night, on weekends or holidays)', 'Escort or pilot cars, signs, flags and lights', 'Sometimes a route survey for very tall or heavy loads'] },
          `Each state is different, and permits take time. Many fleets use a permit service. Changing the route or date usually means a new permit.`,
          { compare: {
            yes: { title: 'You can do', items: ['Spot loads that need permits', 'Plan schedules around permit travel times', 'Coordinate escorts and pickup times'] },
            no: { title: 'Escalate, don\'t decide', items: ['Applying for and changing permits (permits team or service)', 'Moving without a valid permit (never)', 'Super loads or route surveys (manager, permits team)'] }
          } }
        ],
        example: { title: 'The Friday afternoon excavator', text: 'An 11-foot-wide excavator is booked for Friday afternoon pickup. The permits for the three states on the route allow daylight travel only and ban weekend moves in one state. The dispatcher moves the pickup to Monday morning so the load can run in daylight hours, instead of sitting loaded on a trailer all weekend.' },
        practical: { title: 'Permit needed?', exercise: { type: 'classify', prompt: 'Does the load need an oversize or overweight permit?', categories: ['Permit needed', 'Legal'], items: [
          { text: 'A 10-foot-wide machine on a flatbed', answer: 'Permit needed', why: 'Over 8 ft 6 in wide.' },
          { text: 'Palletized freight, 44,000 lb, in a 53-foot van', answer: 'Legal', why: 'A normal van load stays within legal limits.' },
          { text: 'A one-piece 52,000 lb transformer that puts the truck at 86,000 lb gross', answer: 'Permit needed', why: 'It can\'t be split, and 86,000 lb is over the 80,000 lb federal gross limit, so it needs a permit.' }
        ] } },
        check: [
          { t: 'mc', q: 'What is the federal width limit for trucks on federal highways?', o: ['8 ft 0 in', '8 ft 6 in', '9 ft 6 in', '10 ft 0 in'], a: 1, e: '102 inches (23 CFR 658.15).' },
          { t: 'mc', q: 'Who issues oversize permits?', o: ['The broker', 'Each state on the route', 'The shipper', 'The truck manufacturer'], a: 1, e: 'Every state the load travels through.' },
          { t: 'tf', q: 'A permitted load may use any route the driver prefers.', a: false, e: 'Permits set the route and travel times.' }
        ],
        takeaways: ['Width over 8 ft 6 in, height or length over state limits, or weight over limits needs permits.', 'Every state on the route issues its own permit.', 'Permits set route, times and escorts.'],
        tips: ['Ask for dimensions and weight before quoting.', 'Plan for daylight-only and weekend restrictions.'],
        mistakes: ['Booking a Friday afternoon oversize pickup.', 'Changing the route without new permits.']
      }
    ]
  },
  {
    id: 'm5', title: 'Complex Loads and Recovery', summary: 'Cross-border basics, repowers, the TMS lifecycle and service failures.',
    lessons: [
      {
        id: 'l1', title: 'Cross-Border Loads: The Basics', minutes: 14,
        objectives: ['Describe the main parties in a cross-border load', 'Explain why customs filings must be done before arrival', 'Know which questions go to the customs broker'],
        body: [
          `Loads to or from Canada and Mexico add customs, more documents and more parties. Most delays come from paperwork that wasn't ready before the truck reached the border.`,
          { table: { head: ['Party', 'Role'], rows: [
            ['Customs broker', 'Files the import entry with customs on behalf of the importer'],
            ['Carrier', 'Files the electronic cargo manifest ahead of arrival, as required by the destination country'],
            ['Driver', 'Carries the right identity and border documents and presents the load'],
            ['Importer / exporter', 'Provides commercial invoices and product details'],
            ['Drayage or transfer carrier (Mexico)', 'Often moves the trailer across the border between U.S. and Mexican carriers']
          ] } },
          { h: 'Before the truck rolls' },
          { ul: ['Customs broker confirmed for the importer, and the documents sent to them.', 'Electronic manifest filed ahead of arrival by the required deadline.', 'Driver documents and eligibility checked by compliance.', 'Truck and trailer meet the other country\'s requirements.'] },
          { callout: { kind: 'info', title: 'Rules change: ask the experts', text: 'Deadlines, programs and documents change. Use your compliance team and the customs broker for the current rules. Cabotage rules also limit foreign drivers and trucks moving domestic freight.' } },
          { compare: {
            yes: { title: 'You can do', items: ['Collect documents early', 'Confirm the customs broker and manifest status', 'Plan border crossing times and delays'] },
            no: { title: 'Escalate, don\'t decide', items: ['Customs classifications or values (customs broker)', 'Driver eligibility to cross (compliance)', 'Held or inspected loads (customs broker, manager)'] }
          } }
        ],
        example: { title: 'Six hours at the bridge', text: 'A truck arrives at the Canadian border, but the importer never sent the commercial invoice to its customs broker. The entry can\'t be released, and the truck waits six hours. The dispatcher now asks for "broker confirmed, documents sent" before every northbound load leaves the shipper.' },
        practical: { title: 'Who handles it?', exercise: { type: 'classify', prompt: 'Who handles each task?', categories: ['Dispatch', 'Customs broker or compliance'], items: [
          { text: 'Confirming documents reached the customs broker', answer: 'Dispatch', why: 'Coordinating before departure is dispatch\'s job.' },
          { text: 'Deciding the tariff classification of the goods', answer: 'Customs broker or compliance', why: 'Classification is specialist work for the customs broker.' },
          { text: 'Planning extra time for the border crossing', answer: 'Dispatch', why: 'Part of the ETA.' },
          { text: 'Confirming whether a driver may legally cross', answer: 'Customs broker or compliance', why: 'Eligibility belongs to compliance.' }
        ] } },
        check: [
          { t: 'mc', q: 'Who usually files the import entry with customs?', o: ['The driver at the booth', 'The customs broker for the importer', 'The receiver after delivery', 'The tire vendor'], a: 1, e: 'The customs broker acts for the importer.' },
          { t: 'mc', q: 'Why must the electronic manifest be filed before arrival?', o: ['To earn a fuel discount at the border', 'Customs requires it ahead of the truck arriving', 'It replaces the driver\'s logbook', 'Brokers charge less for it'], a: 1, e: 'Late filing means delays or refusal.' },
          { t: 'tf', q: 'Dispatch should decide the customs value of goods if the broker is slow.', a: false, e: 'Customs values and classifications belong to the importer and their broker.' }
        ],
        takeaways: ['More parties: customs broker, importer, carrier, driver, sometimes drayage.', 'Filings before arrival; documents ready before departure.', 'Rules change: ask compliance and the customs broker.'],
        tips: ['Make "broker confirmed" a dispatch checklist item for cross-border loads.', 'Track border wait times for your crossings.'],
        mistakes: ['Dispatching before documents reach the broker.', 'Giving customs advice yourself.']
      },
      {
        id: 'l2', title: 'Repowering and Recovering a Load', minutes: 13,
        objectives: ['Choose between waiting, repowering and transferring freight', 'Keep the chain of custody intact during a recovery', 'Record recovery costs and who pays'],
        body: [
          `When a truck can't finish a load, through a breakdown, an injury, or a driver out of hours, dispatch recovers the load. The goal is to deliver safely, on the best possible time, with the freight's custody provable.`,
          { table: { head: ['Option', 'When', 'Watch'], rows: [
            ['Wait for repair', 'Short repair, flexible delivery', 'Driver hours and lodging; reefer fuel'],
            ['Repower', 'Trailer is fine, tractor or driver isn\'t', 'New driver\'s hours; seal check at handover'],
            ['Transfer freight', 'Trailer damaged', 'New seal, photos, piece count, customer approval'],
            ['Return to shipper', 'Load damaged or refused', 'Claims and customer instructions']
          ] } },
          { h: 'Custody' },
          `Every handover is a point where freight could go missing or be blamed on you. Record the seal number (old and new), time, location, people, photos and piece count. High-value loads may need security approval before any transfer.`,
          { h: 'Costs' },
          `Recovery costs money: extra truck, tow, lodging, transfer labor. Record each cost against the load, and note the cause. Whether the customer, the carrier or insurance pays depends on the contract and the cause.`,
          { compare: {
            yes: { title: 'You can do', items: ['Choose and run the recovery plan within your authority', 'Record seals, photos and counts at every handover', 'Update the customer'] },
            no: { title: 'Escalate, don\'t decide', items: ['Transfers on high-value loads (security, customer)', 'Who pays for recovery (manager, billing)', 'Damaged freight and claims (claims)'] }
          } }
        ],
        example: { title: 'The new seal', text: 'A trailer\'s door is damaged in a yard accident and the freight is transferred. The dispatcher has both drivers photograph the old seal, the piece count and the new seal, and has the broker approve the transfer in writing. When the receiver later counts one pallet short, the photos show 22 pallets at transfer, and the claim goes to the right party.' },
        practical: { title: 'Choose the recovery', exercise: { type: 'choose', prompt: 'A driver falls ill 200 miles from delivery. Tractor and trailer are fine. Delivery is tomorrow 08:00. Best plan?', options: [
          { text: 'Ask the driver to push through', correct: false, why: 'Never; driver safety and coercion rules.' },
          { text: 'Repower with a nearby driver who has hours, with a seal check at handover', correct: true, why: 'Fastest safe option, with custody recorded.' },
          { text: 'Transfer the freight to another trailer', correct: false, why: 'Unneeded; the trailer is fine.' }
        ] } },
        check: [
          { t: 'mc', q: 'When is a repower the right choice?', o: ['When the trailer is damaged and can\'t be moved', 'When the trailer is fine but the tractor or driver can\'t continue', 'When the customer refuses the load at delivery', 'When the load is running early for its appointment'], a: 1, e: 'A new tractor and driver take the same trailer.' },
          { t: 'mc', q: 'What must be recorded at a freight transfer?', o: ['The new driver\'s name and phone number', 'Old and new seals, photos, piece count, time and place', 'The weather and road conditions at the site', 'Nothing, as long as the customer agrees by phone'], a: 1, e: 'Chain of custody protects against claims.' },
          { t: 'tf', q: 'Who pays recovery costs depends on the contract and the cause.', a: true, e: 'Record costs and cause; the manager and billing decide.' }
        ],
        takeaways: ['Wait, repower, transfer, or return.', 'Record custody at every handover.', 'Record costs and cause; let the contract decide who pays.'],
        tips: ['Keep a list of drivers and partners who can repower on short notice.', 'Use the same photo checklist for every handover.'],
        mistakes: ['Transfers with no photos or seal records.', 'Promising the customer a free recovery.']
      },
      {
        id: 'l3', title: 'The TMS: From Order to Invoice', minutes: 13,
        objectives: ['Follow a load through each stage in the TMS', 'Keep load data accurate at each stage', 'Fix data errors before they reach billing'],
        body: [
          `A transportation management system (TMS) holds every load from order to payment. Each stage depends on the one before. A wrong rate entered at booking becomes a wrong invoice weeks later.`,
          { flow: ['Order entry', 'Planning and dispatch', 'Tracking and check calls', 'Delivery and POD', 'Billing', 'Payment'] },
          { table: { head: ['Stage', 'Data that must be right'], rows: [
            ['Order entry', 'Customer, rate con, stops, appointments, references, rate and accessorials'],
            ['Dispatch', 'Driver, tractor, trailer, planned times'],
            ['Tracking', 'Arrival and departure times (they prove detention)'],
            ['Delivery', 'Signed POD, exceptions noted (short, damaged)'],
            ['Billing', 'Rate, accessorials with proof, documents attached']
          ] } },
          { h: 'Fix it at the source' },
          `When billing finds an error, fix it in the load record, not only on the invoice, and tell whoever made the entry. Repeated errors at the same stage point to a training or process fix.`,
          { compare: {
            yes: { title: 'You can do', items: ['Enter and update loads accurately', 'Record arrival and departure times', 'Attach rate cons and PODs'] },
            no: { title: 'Escalate, don\'t decide', items: ['Changing rates after billing (billing, manager)', 'TMS setup and workflows (TMS admin)', 'Deleting loads (manager)'] }
          } }
        ],
        example: { title: 'The detention that couldn\'t be billed', text: 'A truck waited 5 hours at a receiver, but the dispatcher never entered arrival and departure times. The broker refused the detention charge for lack of proof. The fleet now makes arrival and departure times required fields before a load can be marked delivered.' },
        practical: { title: 'Order the stages', exercise: { type: 'order', prompt: 'Put the TMS stages in order.', items: ['Order entry', 'Planning and dispatch', 'Tracking and check calls', 'Delivery and POD', 'Billing'] } },
        check: [
          { t: 'mc', q: 'Where should a rate error found by billing be fixed?', o: ['Only on the invoice', 'In the load record, and the source told', 'Nowhere; it will balance out', 'In a spreadsheet'], a: 1, e: 'Fix it at the source so it doesn\'t repeat.' },
          { t: 'mc', q: 'Which data proves detention?', o: ['The driver\'s pay rate', 'Arrival and departure times', 'The truck\'s color', 'The fuel price'], a: 1, e: 'Timestamps prove how long the truck waited.' },
          { t: 'tf', q: 'A wrong entry at booking can cause a wrong invoice weeks later.', a: true, e: 'Every stage builds on the one before.' }
        ],
        takeaways: ['Order, dispatch, tracking, delivery, billing, payment.', 'Each stage needs specific data to be right.', 'Fix errors at the source.'],
        tips: ['Attach the rate con at order entry.', 'Enter times as they happen, not at the end of the day.'],
        mistakes: ['Correcting only the invoice.', 'Missing arrival and departure times.']
      },
      {
        id: 'l4', title: 'Recovering from a Service Failure', minutes: 12,
        objectives: ['Respond quickly and honestly when service fails', 'Find the root cause, not just the symptom', 'Prevent the same failure from repeating'],
        body: [
          `Every carrier misses sometimes: a late delivery, a missed pickup, damaged freight. Customers judge you less by the miss than by how you handle it.`,
          { h: 'Respond' },
          { ol: ['Tell the customer as soon as you know, with facts and a new plan.', 'Take ownership of what you control; don\'t blame the driver to the customer.', 'Deliver the recovery plan and confirm when it\'s done.'] },
          { h: 'Find the root cause' },
          `Ask "why" until you reach something you can change. A late load because "the driver was slow" might really be because the ETA ignored hours of service, or the appointment was booked without checking the driver's availability.`,
          { h: 'Prevent' },
          { ul: ['Fix the process: a checklist step, a required field, a rule.', 'Share the lesson with the team.', 'Track repeat failures by customer, lane and cause.'] },
          { compare: {
            yes: { title: 'You can do', items: ['Inform the customer quickly', 'Run the recovery plan', 'Write up the cause and suggest a fix'] },
            no: { title: 'Escalate, don\'t decide', items: ['Credits, discounts or penalties (manager)', 'Changes to customer agreements (manager, sales)', 'Discipline of drivers or staff (manager, HR)'] }
          } }
        ],
        example: { title: 'Three late Mondays', text: 'A grocery customer\'s Monday loads arrived late three weeks running. The cause looked like "slow drivers". Asking why five times led to the real cause: the loads were assigned on Friday to drivers who also ran weekend loads, so by Monday morning they had only a few hours left on their 70-hour limit and had to stop short. Planning Monday loads with drivers fresh from a 34-hour restart fixed it.' },
        practical: { title: 'Root cause', exercise: { type: 'choose', prompt: 'A load missed its appointment. Which is the root cause you can fix?', options: [
          { text: '"The driver was late."', correct: false, why: 'A symptom. Why was the driver late?' },
          { text: '"The ETA was set without checking the driver\'s remaining hours."', correct: true, why: 'A process cause you can fix.' },
          { text: '"Traffic was bad."', correct: false, why: 'Partly true, but not something you control.' }
        ] } },
        check: [
          { t: 'mc', q: 'What do customers judge most after a service failure?', o: ['How fast you blamed someone', 'How quickly and honestly you handled it', 'Whether you sent a discount', 'How long the email was'], a: 1, e: 'Fast, honest, owned recovery.' },
          { t: 'mc', q: 'Who decides on a credit or discount for the customer?', o: ['The dispatcher on the call', 'A manager', 'The driver', 'The broker\'s night desk'], a: 1, e: 'Credits are a manager decision.' },
          { t: 'tf', q: 'Asking "why" several times helps reach a cause you can change.', a: true, e: 'Keep asking until you reach a process cause.' }
        ],
        takeaways: ['Tell the customer fast, with facts and a plan.', 'Find the root cause, not the symptom.', 'Fix the process and share the lesson.'],
        tips: ['Keep a simple failure log: date, customer, lane, cause, fix.', 'Review it monthly with the team.'],
        mistakes: ['Blaming the driver to the customer.', 'Fixing the symptom and moving on.']
      }
    ]
  }
);
OPS_ADV.outcomes.push('Plan drop-and-hook, power-only, team, relay, hazmat and oversize loads', 'Recover loads with custody intact, keep TMS data right, and fix the causes of service failures');
