/* ===========================================================================
   LESSON COVERAGE — teach it before you test it
   A question audit compared every lesson check and final-exam step with the
   lesson text. Where a question relied on a fact the lesson never taught
   (a lamp name, a code format, a calculation step), the fact is added here,
   in the lesson the question belongs to. Questions are unchanged, so
   progress, review lists and question ids stay as they are.
   =========================================================================== */
const LESSON_COVERAGE = {
  /* ---------- Maintenance Beginner ---------- */
  'beginner.m1.l2': [
    { callout: { kind: 'info', title: 'Asking parts for a part', text: 'A parts request needs four things: the **VIN** (or the exact part number), the **part and quantity**, **where** it goes (the shop name and address) and **by when**. A model year is not enough to pick the right part, and your unit number means nothing to an outside vendor.' } }
  ],
  'beginner.m2.l2': [
    { callout: { kind: 'tip', title: '"Want us to just replace it?"', text: 'Shops sometimes offer to fit the part the driver guessed. Ask for a diagnosis first, then a call with the **cause and the estimate**. Approving a part before diagnosis pays for a guess, even when the amount is under your limit.' } }
  ],
  'beginner.m3.l1': [
    { callout: { kind: 'safety', title: 'Signs of a coolant leak', text: 'A **sweet smell**, a **temperature gauge creeping up** and **steam** from under the hood point to a coolant leak and an overheating engine. Driving on can destroy the engine. The driver stops safely as soon as possible and shuts down as trained (never opening a hot radiator cap), and it becomes a roadside case.' } }
  ],
  'beginner.m3.l3': [
    { callout: { kind: 'info', title: 'The HEST lamp', text: 'Trucks with a diesel particulate filter (DPF) burn off soot in a **regeneration** ("regen"). On many trucks a **HEST lamp** (high exhaust system temperature) comes on when the exhaust is very hot during a regen at low speed or while parked. By itself it is a **caution, not a fault**: park clear of anything that can burn, such as dry grass, fuel or paper. It matters more if other lamps or a loss of power come with it.' } }
  ],
  'beginner.m6.l1': [
    { h: 'What two of the steps mean' },
    { ul: [
      '**Obtain diagnosis**: from the technician you need the **cause** (for the record), the **estimate** (to approve it or send it up) and the **ETR**, the estimated time of repair (for dispatch).',
      '**Confirm repair**: before you close, the **driver confirms the complaint is gone** (no leak, no lamp, normal power). Then you record notes, invoice, parts, labor, times, costs and downtime, and close the case.'
    ] }
  ],
  'beginner.m8.l2': [
    { callout: { kind: 'tip', title: 'Downtime across midnight', text: 'Split it at midnight. Down 22:30 Monday, released 03:10 Tuesday: 22:30 to midnight is 1h 30m, midnight to 03:10 is 3h 10m, so downtime is **4h 40m**.' } }
  ],

  /* ---------- Maintenance Advanced ---------- */
  'advanced.m4.l3': [
    { callout: { kind: 'info', title: 'How old is this tire?', text: 'The **DOT code** on the sidewall ends in four digits: the **week** and the **year** the tire was made. "2519" means week 25 of 2019. Shops and inspectors use it to spot old tires, and many fleets have an age policy as well as a tread policy.' } }
  ],

  /* ---------- Maintenance Expert ---------- */
  'expert.m8.l2': [
    { callout: { kind: 'tip', title: 'Bays for heavy work, mobile for light work', text: 'In a surge, shop bays are the scarce resource. Keep them for jobs that need a lift, heavy tools or long labor, such as brakes, engines or a derate diagnosis. Send light jobs a mobile technician can do on site (a lamp, a tire, an air line) to mobile service.' } }
  ],
  'expert.m8.l3': [
    { callout: { kind: 'info', title: '"What happened" or "why"?', text: '**What happened** is the timeline: the tow took four hours, two loads missed their appointments. **Why** is the cause behind it: no one had checked that lane\'s tow list in a year, so the first two numbers were out of date. Actions fix the "why".' } }
  ],
  'expert.m9.l1': [
    { callout: { kind: 'tip', title: 'Codes guide, technicians confirm', text: 'An active code, such as a **NOx sensor** code (the sensor that measures exhaust emissions), tells you where to look, not which part to buy. Confirm the symptoms with the driver and route the truck to a shop for diagnosis. For aftertreatment faults (DPF, DEF, NOx sensors), choose a shop that has the diagnostic software and experience for that work.' } }
  ],

  /* ---------- Operations ---------- */
  'operations.m1.l2': [
    { h: 'Weight on the route' },
    'On Interstate highways the federal limits are **80,000 lb gross**, **20,000 lb on a single axle** and **34,000 lb on a tandem** (two axles close together), subject to the bridge formula (23 CFR 658.17). A truck can be under 80,000 lb and still over on one axle group.',
    { callout: { kind: 'tip', title: 'Over on the drives?', text: 'If the scale shows the drive tandem over 34,000 lb but the trailer tandem has room, the usual fix is to **slide the trailer tandems forward**, which moves weight off the drives onto the trailer axles, then **rescale** before leaving. If the gross is over 80,000 lb, sliding can\'t fix it: freight has to come off.' } }
  ],
  'operations.m2.l4': [
    { callout: { kind: 'tip', title: 'Detention with minutes', text: 'Turn minutes into hours before you multiply: 15 min = 0.25 h, 30 min = 0.5 h, 45 min = 0.75 h. Example: arrived 08:10, left 11:40 = 3 h 30 min on site; minus 2 free hours = 1.5 h; at $60 per hour = **$90**.' } }
  ],
  'operations.m2.l5': [
    { callout: { kind: 'info', title: 'Not paid yet: is it late?', text: 'Before chasing a payment, check the terms. An invoice on Net 30 that went in two weeks ago is not due yet. Follow up politely once it passes its due date, and don\'t send it again or under a new number: duplicates cause holds.' } }
  ],

  /* ---------- Dispatch ---------- */
  'dispatch.m1.l1': [
    'The **proof of delivery (POD)** is the delivery receipt signed by the receiver. Billing needs it, so missing PODs get chased, but a day-old POD can wait an hour while a safety problem or a missed appointment can\'t.'
  ],

  /* ---------- Safety Advanced ---------- */
  'safadvanced.m4.l1': [
    { callout: { kind: 'warning', title: 'Found a gap? Never back-date', text: 'If a file is missing a record, such as a previous employer check, do the check **now**, date it **today**, and add a short note explaining the gap. A document dated in the past to hide a gap is a false record, and far worse in an audit than the gap itself.' } }
  ]
};
Object.entries(LESSON_COVERAGE).forEach(([key, add]) => enrich(key, { add }));
