/* ===========================================================================
   OPERATIONS PRACTICE — simulations, calculators, scenarios, decision trees,
   flashcards, glossary terms, quick-reference sheets and the Loads board for
   the Operations department. Everything here is tagged dept: 'operations'
   so the Practice Lab filters show it under Operations.
   Facts follow the Operations lessons: Hours of Service (49 CFR 395.3),
   weight limits (23 CFR 658.17), securement checks (49 CFR 392.9), coercion
   (49 CFR 390.6), Carmack (49 U.S.C. 14706). Units, loads, companies, rates
   and terms are fictional.
   =========================================================================== */

/* ---------- Simulations ---------- */
Object.assign(SIMS, {
  /* Rate confirmation against what was agreed by phone. */
  'sim:ratecon': (el) => {
    const ITEMS = [
      ['Linehaul: $2,450 all-in', true, 'The phone agreement was $2,650 all-in.'],
      ['Stops: pickup in Dallas, delivery in Kansas City', true, 'The Tulsa stop you agreed to is missing. Without it on the rate con, the stop charge is easy to refuse.'],
      ['Detention: $50/hr after 2 hours free', false, 'Matches what was agreed.'],
      ['TONU: not listed', true, 'You agreed $150 TONU. If it isn\'t written, a cancellation after dispatch pays nothing.'],
      ['Equipment: 53\' reefer', true, 'You agreed a 53\' dry van. Wrong equipment can mean a refused load or a wrong claim later.'],
      ['Pickup: Tue 08:00 appointment', false, 'Matches what was agreed.']
    ];
    opsSim(el, {
      id: 'sim:ratecon', ic: 'file', title: 'Check the rate confirmation', bar: 'Rate con · Load SKY-20417',
      label: 'Fictional broker, carrier, load and rates.',
      brief: `<p><strong>Monday 15:10.</strong> You agreed this load by phone with Northgate Freight Brokerage (fictional): <strong>53' dry van</strong>, pickup Dallas Tue 08:00, a stop in <strong>Tulsa</strong>, delivery Kansas City, <strong>$2,650 all-in</strong>, detention $50/hr after 2 hours free, <strong>TONU $150</strong>.</p>
        <p>The rate confirmation just arrived. Compare it with what you agreed.</p>`,
      form: `${simChecks('bad', 'Which lines don\'t match the agreement? Pick every one.', ITEMS.map(([t]) => esc(t)))}
        ${simRadios('act', 'What do you do before dispatching?', ['Sign it. The phone call is enough to bill the agreed amounts', 'Ask the broker for a revised rate con with the agreed rate, the Tulsa stop, TONU and a dry van, and don\'t dispatch until it arrives', 'Dispatch now and fix it on the invoice', 'Cancel the load'])}`,
      grade: (f) => {
        const pick = new Set(f.getAll('bad'));
        const wrong = ITEMS.filter(([, bad], i) => pick.has(String(i)) !== bad);
        return [
          [!wrong.length, 'Discrepancies', !wrong.length ? 'All four found: rate, missing stop, missing TONU and the wrong equipment.' : wrong.map(([t, bad, why]) => `${t}: ${bad ? 'doesn\'t match. ' : 'this line is fine. '}${why}`).join(' ')],
          [f.get('act') === '1', 'Before dispatch', f.get('act') === '1' ? 'The rate con is the contract for this load. Get it right in writing before the truck rolls.' : 'Billing is paid from the rate con, not the phone call. Get a corrected one before dispatch; afterwards you have no leverage.']
        ];
      },
      done: () => '<p class="small mt-3">Keep the revised rate con with the load. Every invoice line will trace back to it.</p>'
    });
  },

  /* Trip plan: driving hours fit, the 14-hour window doesn't. */
  'sim:tripplan': (el) => {
    opsSim(el, {
      id: 'sim:tripplan', ic: 'clock', title: 'Plan the trip within driving hours', bar: 'Trip plan · T-214 · load PLX-5530',
      label: 'Property-carrying driver, basic limits only (49 CFR 395.3). Your safety department decides exceptions.',
      brief: `<p>Driver <strong>M. Ortiz</strong> came on duty at <strong>06:00</strong> after a full 10-hour break, with plenty of weekly hours. Loading takes until <strong>09:30</strong>. The trip is <strong>520 miles</strong>; plan <strong>50 mph</strong>, a <strong>30-minute break</strong> and a <strong>20-minute fuel stop</strong>. The receiver wants the load at <strong>20:30</strong> tonight.</p>`,
      form: `<div class="sim-form__grid">
          <label class="field"><span>Driving time (hours, one decimal)</span><input class="input" name="drive" inputmode="decimal" autocomplete="off"></label>
          <label class="field"><span>Planned arrival (hh:mm)</span><input class="input" name="arr" autocomplete="off" placeholder="hh:mm"></label>
          <label class="field"><span>The 14-hour window ends at</span><select class="select" name="win"><option value="">Choose…</option><option>17:00</option><option>19:30</option><option>20:00</option><option>23:30</option></select></label>
        </div>
        ${simRadios('fit', 'Can the driver legally make 20:30?', ['Yes: 10.4 hours of driving is under the 11-hour limit', 'No: the driving fits, but the 14-hour window closes before arrival', 'Yes, if the driver skips the 30-minute break', 'No: 520 miles is always a two-day trip'])}
        ${simRadios('act', 'What do you do now, at 08:00?', ['Ask the driver to make it work', 'Tell the broker now and offer a next-morning delivery, or arrange a relay', 'Wait and see how the trip goes', 'Tell the driver to log the loading time as off duty'])}`,
      grade: (f) => {
        const drive = simNum(f.get('drive')); const arr = String(f.get('arr') || '').trim();
        return [
          [Math.abs(drive - 10.4) < 0.05, 'Driving time', '520 ÷ 50 = 10.4 hours of driving.'],
          [/^20:4[0-9]$/.test(arr), 'Arrival', '09:30 + 10 h 24 min driving + 30 min break + 20 min fuel ≈ 20:44.'],
          [f.get('win') === '20:00', '14-hour window', 'On duty at 06:00 + 14 hours = 20:00. Loading time counts: the window doesn\'t pause.'],
          [f.get('fit') === '1', 'Does it fit?', f.get('fit') === '1' ? 'Right: the 11-hour limit isn\'t the problem, the window is.' : 'Driving 10.4 hours is fine, but the driver can\'t drive after 20:00. Skipping the break is illegal after 8 hours of driving.'],
          [f.get('act') === '1', 'Next step', f.get('act') === '1' ? 'Early notice gives the broker options. A relay or a morning appointment keeps the load legal.' : 'Pressure or false logs are illegal (49 CFR 390.6, 395.8). Tell the broker now, while there are options.']
        ];
      },
      done: () => '<p class="small mt-3">Check the window, not just the 11 hours. Loading and waiting eat the window first.</p>'
    });
  },

  /* Scale ticket and axle groups. */
  'sim:scale': (el) => {
    opsSim(el, {
      id: 'sim:scale', ic: 'gauge', title: 'Read the scale ticket', bar: 'Scale ticket · T-226 / TR-718',
      label: 'Federal Interstate limits (23 CFR 658.17): 80,000 lb gross, 34,000 lb tandem. States and the bridge formula can be stricter.',
      brief: `<p>The driver scaled after loading 40,800 lb of canned goods:</p>
        <div class="table-wrap"><table class="table"><thead><tr><th scope="col">Axle group</th><th scope="col">Weight</th></tr></thead><tbody>
        <tr><td>Steer</td><td>11,900 lb</td></tr><tr><td>Drive tandem</td><td>34,600 lb</td></tr><tr><td>Trailer tandem</td><td>32,800 lb</td></tr></tbody></table></div>`,
      form: `<div class="sim-form__grid"><label class="field"><span>Gross weight (lb)</span><input class="input" name="gross" inputmode="numeric" autocomplete="off"></label></div>
        ${simRadios('over', 'Is the truck legal?', ['Yes: the gross is under 80,000 lb', 'No: the drive tandem is over 34,000 lb', 'No: the steer axle is over its limit', 'No: the trailer tandem is over 34,000 lb'])}
        ${simRadios('fix', 'What usually fixes it?', ['Slide the trailer tandems forward to move weight from the drives to the trailer axles', 'Slide the trailer tandems back', 'Let some air out of the drive tires', 'Nothing: drive to the next scale and hope'])}
        ${simRadios('after', 'After the slide: steer 11,900, drives 33,800, trailer 33,600. Now?', ['Legal on gross and every tandem', 'Still over on the trailer', 'Still over on the drives', 'Over gross'])}`,
      grade: (f) => {
        const g = simNum(f.get('gross'));
        return [
          [g === 79300, 'Gross', '11,900 + 34,600 + 32,800 = 79,300 lb, under 80,000.'],
          [f.get('over') === '1', 'Axle groups', 'Under gross can still be overweight on an axle group: the drives are 600 lb over 34,000.'],
          [f.get('fix') === '0', 'The fix', 'Tandems forward moves weight onto the trailer axles, which have 1,200 lb of room. Check your state\'s kingpin-to-axle limit before sliding.'],
          [f.get('after') === '0', 'Rescale', '33,800 and 33,600 are both under 34,000, and the gross didn\'t change.']
        ];
      },
      done: () => '<p class="small mt-3">Keep the scale ticket with the load paperwork. If sliding can\'t fix it, the load has to be reworked at the shipper.</p>'
    });
  },

  /* Repower a reefer load after a breakdown. */
  'sim:repower': (el) => {
    const REC = ['Seal number on the trailer, and the new seal if one is applied', 'Photos of the trailer, seal and doors', 'Reefer setpoint and the temperature reading', 'Time and place of the swap', 'BOL and paperwork handed to the new driver', 'The broken-down driver\'s personal phone contacts', 'Fuel price at the truck stop'];
    opsSim(el, {
      id: 'sim:repower', ic: 'truck', title: 'Repower a load', bar: 'Breakdown · T-233 · reefer load FRZ-1108',
      label: 'Fictional units, drivers and distances. Plan 50 mph.',
      brief: `<p><strong>22:30.</strong> T-233 lost its turbo <strong>180 miles</strong> from a <strong>07:00</strong> frozen delivery. The trailer and reefer are fine, holding <strong>−10°F</strong>. Maintenance says the tractor needs a shop for a day.</p>
        <ul><li><strong>T-241</strong>: empty, <strong>60 miles</strong> away, driver has <strong>7 hours</strong> of driving left, but a 14-hour window that ends at <strong>01:00</strong>.</li>
        <li><strong>T-250</strong>: at the terminal <strong>210 miles</strong> away, fresh driver with 11 hours.</li></ul>`,
      form: `${simRadios('who', 'Which truck do you send?', ['T-241: closest, but after 60 miles to the trailer it still needs about 3.6 hours of driving, and its window ends at 01:00', 'T-250: 210 + 180 miles is about 7.8 hours of driving with a fresh window; arrival close to 07:00, so warn the receiver now', 'Neither: wait for the repair', 'T-241, and tell the driver to finish after 01:00'])}
        ${simChecks('rec', 'What gets recorded at the swap? Pick everything that belongs.', REC.map(esc))}
        ${simRadios('tell', 'Who hears about it, and when?', ['The broker, now, with the plan and a realistic ETA', 'The broker after delivery', 'Nobody if it delivers on time', 'Only maintenance'])}`,
      grade: (f) => {
        const pick = new Set(f.getAll('rec')); const want = ['0', '1', '2', '3', '4'];
        const miss = want.filter((x) => !pick.has(x)); const extra = ['5', '6'].filter((x) => pick.has(x));
        return [
          [f.get('who') === '1', 'Which truck', f.get('who') === '1' ? 'T-250 is legal for the whole run. Close to the appointment, so the receiver hears about it now.' : 'T-241 reaches the trailer around 23:45 but can\'t drive after its window closes at 01:00, and asking it to is coercion. T-250 has the hours.'],
          [!miss.length && !extra.length, 'Swap record', !miss.length && !extra.length ? 'Seal, photos, temperatures, time, place and paperwork protect the carrier in any claim.' : 'Record the seal, photos, reefer setpoint and reading, time and place, and the paperwork handover. Personal contacts and fuel prices don\'t belong.'],
          [f.get('tell') === '0', 'Communication', 'Tell the broker now, with the cause, the plan and the new ETA, in writing.']
        ];
      },
      done: () => '<p class="small mt-3">Who pays for the repower depends on the contract and the cause. Keep every time and record.</p>'
    });
  }
});
SIM_LIST.push(
  ['sim:ratecon', 'Check the rate confirmation', 'Dispatch', { href: '#/lesson/operations/m3/l2', name: 'Reading a Rate Confirmation and Load Tender' }, 'operations'],
  ['sim:tripplan', 'Plan the trip within driving hours', 'Hours of Service', { href: '#/lesson/opsadvanced/m1/l1', name: 'Appointments, Load Planning and Hours' }, 'operations'],
  ['sim:scale', 'Read the scale ticket', 'Weight limits', { href: '#/lesson/operations/m4/l2', name: 'Weight Limits and Load Securement Basics' }, 'operations'],
  ['sim:repower', 'Repower a load', 'Breakdowns', { href: '#/lesson/opsadvanced/m5/l2', name: 'Repowering and Recovering a Load' }, 'operations']
);

/* ---------- Calculators (merged into CALCS by the engine) ---------- */
const OPS_CALCS = {
  hos: { dept: 'operations', title: 'Driving hours left', icon: 'clock', desc: 'Practice estimate for a property-carrying driver under the basic limits. The ELD is the record, and your safety department decides exceptions.', formula: 'Driving left = smallest of (11 − driven), (14 − hours since on duty), (60/70 − cycle hours used)',
    inputs: [['driven', 'Driving since the last 10-hour break', 4.5, '', 'h', 0.25], ['onduty', 'Hours since coming on duty', 6, '', 'h', 0.25], ['sinceBreak', 'Driving since the last 30-minute break', 4.5, '', 'h', 0.25], ['used', 'On-duty hours used in the 7/8-day period', 52, '', 'h', 0.25], ['cycle', 'Weekly limit (60 or 70)', 70, '', 'h']],
    calc: (v) => {
      const a = Math.max(0, 11 - v.driven), b = Math.max(0, 14 - v.onduty), c = Math.max(0, v.cycle - v.used); const left = Math.min(a, b, c);
      const brk = Math.max(0, 8 - v.sinceBreak); const which = left === b ? '14-hour window' : left === a ? '11-hour driving limit' : 'weekly limit';
      const bad = v.cycle !== 60 && v.cycle !== 70;
      return { big: `${left.toFixed(2)}<small> h driving left</small>`, rows: [['11-hour limit', `${a.toFixed(2)} h`], ['14-hour window', `${b.toFixed(2)} h`], ['Weekly limit', `${c.toFixed(2)} h`], ['30-minute break due in', `${brk.toFixed(2)} h of driving`, true]],
        verdict: bad ? ['bad', 'The weekly limit is 60 hours in 7 days or 70 in 8, depending on the carrier\'s schedule.'] : left <= 0 ? ['bad', `No driving until the driver has rested: the ${which} is used up.`] : [brk < left ? 'warn' : 'good', `The ${which} runs out first.${brk < left ? ` Plan a 30-minute break within ${brk.toFixed(2)} h of driving.` : ''} Confirm with the ELD before promising a time.`] };
    } },
  eta: { dept: 'operations', title: 'Trip time & ETA', icon: 'route', desc: 'Realistic transit time: average speed, the 30-minute break and stops, checked against the driving hours left.', formula: 'Trip = miles ÷ average mph + 0.5 h break (if over 8 h driving) + stops',
    inputs: [['miles', 'Miles', 470, '', 'mi'], ['mph', 'Average speed', 50, '', 'mph'], ['stops', 'Fuel and other stops', 20, '', 'min'], ['left', 'Driver\'s driving hours left', 11, '', 'h', 0.25], ['window', 'Hours left in the 14-hour window', 12, '', 'h', 0.25]],
    calc: (v) => {
      const drive = v.mph ? v.miles / v.mph : 0; const brk = drive > 8 ? 0.5 : 0; const total = drive + brk + v.stops / 60;
      const hm = (h) => `${Math.floor(h)} h ${String(Math.round((h % 1) * 60)).padStart(2, '0')} min`;
      const fitsDrive = drive <= v.left, fitsWin = total <= v.window;
      return { big: `${hm(total)}<small> door to door</small>`, rows: [['Driving', hm(drive)], ['30-minute break', brk ? '30 min' : 'not needed'], ['Stops', `${v.stops} min`], ['Fits driving hours?', fitsDrive ? 'Yes' : 'No', true], ['Fits the 14-hour window?', fitsWin ? 'Yes' : 'No', true]],
        verdict: fitsDrive && fitsWin ? ['good', 'Fits today. Add a buffer for traffic, weather and the dock before you promise an ETA.'] : ['bad', 'Doesn\'t fit today. Plan a 10-hour break, a relay or a new appointment, and tell the broker now.'] };
    } },
  rpm: { dept: 'operations', title: 'Rate per mile', icon: 'dollar', desc: 'What a load really pays once empty miles are counted, against your cost per mile.', formula: 'Per total mile = rate ÷ (loaded + empty miles) · Margin = rate − cost per mile × total miles',
    inputs: [['rate', 'Rate (linehaul + fuel surcharge)', 1800, '$'], ['loaded', 'Loaded miles', 600, '', 'mi'], ['empty', 'Empty miles to the pickup', 120, '', 'mi'], ['cpm', 'Your cost per mile', 2.05, '$', '/mi', 0.01]],
    calc: (v) => {
      const tot = v.loaded + v.empty; const rl = v.loaded ? v.rate / v.loaded : 0; const rt = tot ? v.rate / tot : 0; const cost = v.cpm * tot; const m = v.rate - cost;
      return { big: `$${rt.toFixed(2)}<small>/total mile</small>`, rows: [['Per loaded mile', `$${rl.toFixed(2)}`], ['Empty miles', `${tot ? ((v.empty / tot) * 100).toFixed(1) : 0}%`], ['Trip cost', fmtMoney(cost)], ['Margin on this load', fmtMoney(m), true]],
        bar: [['Cost', Math.min(cost, v.rate) / (v.rate || 1), 'var(--ig-2)'], ['Margin', Math.max(m, 0) / (v.rate || 1), 'var(--success)']],
        verdict: m >= 0 ? ['good', `Covers your cost with ${fmtMoney(m)} left. Also weigh where the truck ends up for its next load.`] : ['bad', `Loses about ${fmtMoney(-m)} once empty miles are counted. Negotiate, or take it only for a strong reload.`] };
    } },
  detention: { dept: 'operations', title: 'Detention charge', icon: 'clock', desc: 'Billable detention from time at the facility, free time and the agreed rate. Billing rules vary: use the rate con.', formula: 'Billable = (hours on site − free hours), in the agreed increments × hourly rate',
    inputs: [['onsite', 'Hours at the facility (check-in to check-out)', 4.75, '', 'h', 0.25], ['free', 'Free hours', 2, '', 'h', 0.25], ['rate', 'Detention rate', 60, '$', '/h'], ['inc', 'Billing increment', 15, '', 'min']],
    calc: (v) => {
      const raw = Math.max(0, v.onsite - v.free); const inc = v.inc > 0 ? v.inc : 60; const bill = Math.floor((raw * 60) / inc + 1e-9) * inc / 60; const due = bill * v.rate;
      return { big: `${fmtMoney(due)}`, rows: [['Time past free time', `${raw.toFixed(2)} h`], ['Billable (whole increments)', `${bill.toFixed(2)} h`], ['Rate', `$${v.rate}/h`, true]],
        verdict: due > 0 ? ['warn', 'Only payable with signed in/out times and notice to the broker as the rate con requires. Send the notice before free time ends.'] : ['good', 'Inside free time: no detention.'] };
    } },
  opratio: { dept: 'operations', title: 'Operating ratio', icon: 'bar', desc: 'Operating expenses as a share of operating revenue. Lower is better; above 100% the operation loses money.', formula: 'Operating ratio = operating expenses ÷ operating revenue × 100',
    inputs: [['rev', 'Operating revenue', 2400000, '$'], ['exp', 'Operating expenses', 2256000, '$']],
    calc: (v) => {
      const or = v.rev ? (v.exp / v.rev) * 100 : 0; const op = v.rev - v.exp;
      return { big: `${or.toFixed(1)}<small>%</small>`, rows: [['Operating profit', fmtMoney(op)], ['Profit per revenue dollar', `${v.rev ? ((op / v.rev) * 100).toFixed(1) : 0}¢`, true]],
        bar: [['Expenses', Math.min(v.exp, v.rev) / (v.rev || 1), 'var(--ig-2)'], ['Profit', Math.max(op, 0) / (v.rev || 1), 'var(--success)']],
        verdict: or > 100 ? ['bad', 'Expenses exceed revenue: the operation is losing money.'] : [or > 97 ? 'warn' : 'good', `${(100 - or).toFixed(1)} cents of every revenue dollar is operating profit.`] };
    } }
};

/* ---------- Scenarios ---------- */
SCENARIOS.push(
  { id: 'ops-push', dept: 'operations', title: 'Broker wants the driver to push', cat: 'Hours', level: 'Beginner', from: 'Broker · Northgate Freight Brokerage', message: 'Your driver has to make the 18:00 delivery. Just have him push through, the customer is screaming.', ctx: ['Driver: 40 min of driving left', '70 min from receiver', '16:20'],
    options: [
      { text: 'He can\'t legally drive that far today. I can give you a new ETA of 08:00 tomorrow, or ask the receiver about a later appointment. Which works?', grade: 'best', fb: 'Clear, legal and solution-focused. Pressure to break hours is coercion (49 CFR 390.6), and the broker needs options fast.' },
      { text: 'Okay, I\'ll ask him to push it a little.', grade: 'poor', fb: 'Asking a driver to drive past their hours is illegal for you and the broker, and dangerous.' },
      { text: 'Not my problem, the driver is out of hours.', grade: 'ok', fb: 'True, but unhelpful. Offer a new ETA and options so the broker can manage the customer.' },
      { text: 'Tell him to log the rest as off duty.', grade: 'poor', fb: 'Falsifying logs is illegal and can cost the carrier its authority.' }
    ] },
  { id: 'ops-detention', dept: 'operations', title: 'Three hours at the receiver', cat: 'Billing', level: 'Beginner', from: 'Driver · T-219', message: 'Been here since 06:30 for my 07:00 appointment. Still not in a door. It\'s 09:45.', ctx: ['Rate con: 2 h free, $50/h', 'Notice required', 'Next load 14:00'],
    options: [
      { text: 'Thanks. Make sure your check-in time is on the BOL or a time sheet. I\'m telling the broker now that detention has started and that your next pickup is at risk.', grade: 'best', fb: 'Notice plus proof is what gets detention paid, and the next load gets protected early.' },
      { text: 'Just wait, they\'ll get to you.', grade: 'poor', fb: 'Nothing recorded, nobody told: the detention won\'t be paid and the next load may fail.' },
      { text: 'Leave and go to your next pickup.', grade: 'poor', fb: 'Abandoning a delivery creates a service failure and possibly a claim.' },
      { text: 'I\'ll bill detention later from the GPS.', grade: 'ok', fb: 'GPS helps, but many rate cons require notice before free time ends and signed in/out times.' }
    ] },
  { id: 'ops-extra-stop', dept: 'operations', title: 'Extra stop by phone', cat: 'Dispatch', level: 'Advanced', from: 'Driver · T-208', message: 'The broker just called me directly and asked me to drop two pallets at a second warehouse 40 miles away. Should I?', ctx: ['Rate con: one stop', 'Driver: 3 h left', 'In transit'],
    options: [
      { text: 'Hold off. I\'ll get it on a revised rate con with a stop charge and confirm your hours. I\'ll call you back in 15 minutes.', grade: 'best', fb: 'Changes go through dispatch and in writing. Unwritten stops are hard to bill and can wreck the driver\'s hours.' },
      { text: 'Sure, do whatever the broker says.', grade: 'poor', fb: 'Nothing written, no charge agreed, and nobody checked the driver\'s hours.' },
      { text: 'No, never do extra stops.', grade: 'ok', fb: 'Safe, but extra stops can be good business when agreed and paid. Get it in writing.' },
      { text: 'Do it, and we\'ll add $150 to the invoice.', grade: 'poor', fb: 'A charge not on the rate con will likely be refused.' }
    ] },
  { id: 'ops-refused', dept: 'operations', title: 'Load refused for temperature', cat: 'Claims', level: 'Advanced', from: 'Driver · T-233', message: 'Receiver refused the whole load. They say the product is 41 degrees. My setpoint is 34. What do I do?', ctx: ['Reefer download available', 'Fresh produce', '05:40'],
    options: [
      { text: 'Stay calm and stay there. Write "refused, temperature 41°F" on the BOL, take photos of the product, the reefer display and the paperwork, and don\'t leave until I call back with disposition instructions from the broker.', grade: 'best', fb: 'Document the refusal and wait for disposition. The reefer download will show whether the unit held setpoint.' },
      { text: 'Dump it somewhere, it\'s spoiled anyway.', grade: 'poor', fb: 'Disposing freight without instructions makes the carrier liable for the whole load.' },
      { text: 'Take it back to the shipper.', grade: 'ok', fb: 'Maybe, but only once the broker gives disposition instructions.' },
      { text: 'Argue with the receiver until they take it.', grade: 'poor', fb: 'Arguing wastes time. Record the facts and let the broker handle the customer.' }
    ] },
  { id: 'ops-chains', dept: 'operations', title: 'Chain law and a nervous driver', cat: 'Safety', level: 'Beginner', from: 'Driver · T-247', message: 'They just put chain controls on the pass and it\'s snowing hard. I don\'t feel good about this. I\'m at the bottom.', ctx: ['Delivery tomorrow 10:00', 'Safe lot available', '19:15'],
    options: [
      { text: 'Your call is the right one. Park somewhere safe and let me know where. I\'ll update the broker and replan for when the road reopens.', grade: 'best', fb: 'Drivers must slow down or stop when conditions are too dangerous (49 CFR 392.14). Support the decision and replan.' },
      { text: 'Chain up and go, everyone else is.', grade: 'poor', fb: 'Pushing a driver who says it\'s unsafe can be coercion and risks a crash.' },
      { text: 'Can you try for an hour and see?', grade: 'poor', fb: 'Still pressure. The driver on the road decides when it is too dangerous.' },
      { text: 'Okay. Call me in the morning.', grade: 'ok', fb: 'Supportive, but tell the broker now and plan the recovery.' }
    ] },
  { id: 'ops-not-ready', dept: 'operations', title: 'Shipper isn\'t ready', cat: 'Dispatch', level: 'Advanced', from: 'Driver · T-212', message: 'Shipper says the load won\'t be ready until 14:00. I was here at 08:00 for my appointment. Delivery is tomorrow 06:00, 600 miles.', ctx: ['Detention: 2 h free', 'Driver: fresh', '08:40'],
    options: [
      { text: 'Get your arrival time on paper. I\'ll tell the broker now: detention from 10:00, and at 14:00 we can\'t make 06:00 legally, so we need a new delivery appointment.', grade: 'best', fb: 'Protects the money (detention) and the plan (a legal appointment), early and in writing.' },
      { text: 'Wait quietly, we\'ll make it up overnight.', grade: 'poor', fb: '600 miles after a 14:00 pickup won\'t fit tonight without breaking hours.' },
      { text: 'Leave and charge TONU.', grade: 'ok', fb: 'An option if the broker agrees, but talk to the broker first: the load may still work with a new appointment.' },
      { text: 'Tell the broker tomorrow when we\'re late.', grade: 'poor', fb: 'Late notice removes every option and damages the relationship.' }
    ] },
  { id: 'ops-short', dept: 'operations', title: 'Two pallets short', cat: 'Claims', level: 'Advanced', from: 'Driver · T-219', message: 'Receiver counted 22 pallets. BOL says 24. Seal was intact, I watched them cut it. They want me to sign.', ctx: ['Shipper-load and count', 'Seal intact', '11:10'],
    options: [
      { text: 'Sign, but write "2 pallets short, seal intact on arrival, seal number ___" on the BOL and take photos of the seal and the count. I\'ll tell the broker.', grade: 'best', fb: 'An intact seal on a shipper-loaded trailer points back to the shipper. Exceptions noted on the BOL protect the carrier.' },
      { text: 'Refuse to sign anything.', grade: 'poor', fb: 'The delivery still needs a signed record. Note the exception instead.' },
      { text: 'Sign clean so you can leave.', grade: 'poor', fb: 'A clean signature says all 24 arrived and makes the carrier look liable.' },
      { text: 'Count the pallets yourself before signing.', grade: 'ok', fb: 'Good if possible, but the key is noting the exception and the intact seal.' }
    ] },
  { id: 'ops-new-broker', dept: 'operations', title: 'Too-good rate from a new broker', cat: 'Fraud', level: 'Expert', from: 'Email · dispatch@quickfreight-loads.example', message: 'URGENT high-paying load, $1.00/mile above market, pickup in 2 hours. Reply with your MC and driver cell to book.', ctx: ['New broker', 'Free email domain', 'Friday 15:00'],
    options: [
      { text: 'Look up the broker\'s MC number in FMCSA\'s records and call the phone listed there, not the one in the email. No booking and no driver details until it checks out.', grade: 'best', fb: 'Fraudsters impersonate real brokers. Verification through the official record beats any email.' },
      { text: 'Book it fast before someone else does.', grade: 'poor', fb: 'Urgency plus a rate far above market are classic fraud signs.' },
      { text: 'Reply asking for their MC number.', grade: 'ok', fb: 'A start, but a stolen MC number proves nothing. Check the contact details on the FMCSA record.' },
      { text: 'Send the driver\'s cell so they can coordinate.', grade: 'poor', fb: 'Driver contact details help criminals divert loads. Share nothing until verified.' }
    ] }
);

/* ---------- Decision trees ---------- */
Object.assign(TREES, {
  'ops-late': { id: 'ops-late', dept: 'operations', title: 'A load is running late', level: 'Beginner', intro: 'Traffic has a truck 90 minutes behind for a 13:00 delivery. Work through it.', start: 'n1', nodes: {
    n1: { text: 'It\'s 10:30. The ETA now shows 14:30 for a 13:00 appointment. What first?', choices: [
      { label: 'Check the driver\'s hours and confirm the new ETA with the driver', next: 'n2' },
      { label: 'Wait: traffic may clear', next: 'x1' }
    ] },
    x1: { end: true, outcome: 'bad', title: 'Too late to help', text: 'Waiting removes options. Receivers can often move appointments with notice, but not at 12:55.' },
    n2: { text: 'The driver confirms 14:30 and has hours to spare. Next?', choices: [
      { label: 'Tell the broker now: load number, cause, new ETA, and ask whether the receiver can take it at 14:30', next: 'n3' },
      { label: 'Ask the driver to speed up to make up time', next: 'x2' }
    ] },
    x2: { end: true, outcome: 'bad', title: 'Unsafe', text: 'Speed doesn\'t recover 90 minutes safely and puts the driver at risk. Communicate instead.' },
    n3: { text: 'The broker says the receiver can\'t take it after 14:00 today. Options?', choices: [
      { label: 'Ask for the first appointment tomorrow, and check the driver\'s hours and a safe place to park overnight', next: 'g1' },
      { label: 'Tell the driver to show up anyway and argue', next: 'w1' }
    ] },
    g1: { end: true, outcome: 'good', title: 'Recovered with notice', text: 'Early notice, a confirmed new appointment and a legal overnight plan. Ask whether layover pay applies, and record everything.' },
    w1: { end: true, outcome: 'warn', title: 'Wasted trip', text: 'The receiver may refuse, and the driver loses hours. Get a confirmed appointment first.' }
  } },
  'ops-breakdown': { id: 'ops-breakdown', dept: 'operations', title: 'Breakdown with a load on board', level: 'Advanced', intro: 'A loaded truck breaks down on the road. Decide as dispatch.', start: 'n1', nodes: {
    n1: { text: 'Driver: "Lost power, I\'m on the shoulder." What first?', choices: [
      { label: 'Is the driver safe? Hazard lights and triangles out, location, and is the load at risk?', next: 'n2' },
      { label: 'How long until it\'s fixed? The delivery is at 07:00.', next: 'x1' }
    ] },
    x1: { end: true, outcome: 'bad', title: 'Wrong priority', text: 'Safety first: triangles within 10 minutes of stopping (49 CFR 392.22) and a safe position. The schedule comes second.' },
    n2: { text: 'Safe, triangles out. Maintenance says 6+ hours to repair. Delivery is in 9 hours, 200 miles away.', choices: [
      { label: 'Look for a repower: a truck with hours that can reach the trailer and deliver', next: 'n3' },
      { label: 'Wait for the repair and hope', next: 'w1' }
    ] },
    w1: { end: true, outcome: 'warn', title: 'Probably late', text: '6 hours of repair plus 4 of driving misses 07:00. A repower or an early warning to the broker would have kept options open.' },
    n3: { text: 'T-241 can get there in 1.5 hours and has enough hours. What do you set up?', choices: [
      { label: 'The swap: seal check, photos, paperwork handover, and tell the broker the plan and ETA now', next: 'g1' },
      { label: 'Just send T-241; the drivers will sort it out', next: 'w2' }
    ] },
    g1: { end: true, outcome: 'good', title: 'Load saved', text: 'A documented swap protects the carrier in any claim, and the broker can manage the receiver.' },
    w2: { end: true, outcome: 'warn', title: 'Delivered, but exposed', text: 'Without seal numbers and photos at the swap, any shortage or damage is hard to defend.' }
  } },
  'ops-osd': { id: 'ops-osd', dept: 'operations', title: 'Problem at delivery (OS&D)', level: 'Advanced', intro: 'The receiver finds a problem with the freight. Guide the driver.', start: 'n1', nodes: {
    n1: { text: 'Driver: "They say 3 cases are crushed. They want me to sign." What do you say?', choices: [
      { label: 'Note the damage on the BOL before signing, with photos', next: 'n2' },
      { label: 'Sign clean so you can leave', next: 'x1' }
    ] },
    x1: { end: true, outcome: 'bad', title: 'Claim lost', text: 'A clean signature records the freight as delivered in good condition. Exceptions must be written on the BOL.' },
    n2: { text: 'Noted and photographed. The receiver now refuses the whole load. Next?', choices: [
      { label: 'Driver stays; you ask the broker for disposition instructions', next: 'n3' },
      { label: 'Driver leaves with the load to the next pickup', next: 'x2' }
    ] },
    x2: { end: true, outcome: 'bad', title: 'Freight abandoned to your truck', text: 'Leaving without disposition instructions can turn a 3-case claim into a whole-load claim.' },
    n3: { text: 'The broker says: return the load to the shipper. What do you make sure of?', choices: [
      { label: 'Get it in writing with who pays the return miles, and record the time spent waiting', next: 'g1' },
      { label: 'Just go back; we\'ll sort out the money later', next: 'w1' }
    ] },
    g1: { end: true, outcome: 'good', title: 'Handled cleanly', text: 'Written disposition, return charges agreed and every exception recorded: the claim can be settled on facts.' },
    w1: { end: true, outcome: 'warn', title: 'Unpaid miles', text: 'Return trips are rarely paid without written agreement.' }
  } }
});

/* ---------- Flashcards ---------- */
FLASHCARDS.forEach((c) => { if (['Shipper vs broker vs carrier', 'BOL / POD', 'TONU', 'FSC', 'Detention calculation', 'Invoice packet', 'Net 30', 'Freight factoring', 'Deadhead', 'Dispatch update checklist'].includes(c.front)) c.dept = 'operations'; });
FLASHCARDS.push(...[
  ['Dispatch', 'Rate confirmation', 'The written agreement for one load: stops, times, equipment, rate and accessorial terms. Every invoice line traces back to it.'],
  ['Dispatch', 'Appointment vs FCFS', 'Appointment: a set time slot. FCFS (first come, first served): served in order of arrival during open hours.'],
  ['Dispatch', 'Loaded check call', 'Confirm piece count, seal number, weight and BOL number, and that the driver has the paperwork.'],
  ['Dispatch', 'Late-load update', 'Load number, cause, new ETA and your proposed solution, sent as soon as you know.'],
  ['Dispatch', 'Repower', 'Another tractor and driver take the trailer to finish the trip.'],
  ['Dispatch', 'Relay', 'Drivers hand the same load over at set points so it keeps moving beyond one driver\'s hours.'],
  ['Dispatch', 'Drop-and-hook', 'Drop one trailer and hook another that is already loaded or emptied, instead of waiting at the dock.'],
  ['Dispatch', 'Power-only', 'Carrier supplies the tractor and driver; the trailer belongs to someone else.'],
  ['Dispatch', 'Disposition', 'Instructions on what to do with refused or damaged freight. Wait for them before moving it.'],
  ['Dispatch', 'Swap record', 'Seal numbers, photos, piece count, reefer readings, time, place and the paperwork handover.'],
  ['Hours & safety', '11 / 14 / 30 / 60-70', '11 h driving after 10 h off; no driving after the 14th hour on duty; 30 min break after 8 h driving; 60 h in 7 days or 70 h in 8.'],
  ['Hours & safety', '34-hour restart', '34 consecutive hours off duty restarts the 7/8-day period.'],
  ['Hours & safety', 'Sleeper berth split', 'The 10-hour break can be split: at least 7 h in the sleeper plus at least 2 h, totaling 10 or more (49 CFR 395.1(g)).'],
  ['Hours & safety', 'Coercion (49 CFR 390.6)', 'Carriers, shippers, receivers and brokers must not pressure a driver to break safety rules, such as hours.'],
  ['Hours & safety', 'Personal conveyance', 'Personal use of the truck while off duty. It can\'t be used to move a load forward for the company.'],
  ['Hours & safety', 'Warning devices', 'Hazard lights on, triangles out within 10 minutes of stopping on the road (49 CFR 392.22).'],
  ['Hours & safety', 'Securement checks', 'Within the first 50 miles, then at each change of duty status or every 3 hours or 150 miles (49 CFR 392.9).'],
  ['Hours & safety', 'Federal weight limits', '80,000 lb gross, 20,000 lb single axle, 34,000 lb tandem on the Interstate (23 CFR 658.17).'],
  ['Hours & safety', 'Tandems forward', 'Moves weight from the drive axles to the trailer axles.'],
  ['Hours & safety', 'Hazmat endorsement', 'Needed on the CDL to drive a load that requires placards (49 CFR 383.93).'],
  ['Billing & money', 'Revenue per total mile', 'Rate ÷ (loaded + empty miles). Shows what the truck really earns.'],
  ['Billing & money', 'Empty mile %', 'Empty miles ÷ total miles × 100.'],
  ['Billing & money', 'Operating ratio', 'Operating expenses ÷ operating revenue. Lower is better; above 100% loses money.'],
  ['Billing & money', 'Markup vs margin', 'Markup is added to cost (cost × 1.1). Margin is a share of the price (cost ÷ 0.9 for 10%).'],
  ['Billing & money', 'Layover', 'Pay for a truck held overnight or longer, usually only with advance approval.'],
  ['Billing & money', 'Lumper', 'Paid help to unload; reimbursed with the receipt.'],
  ['Billing & money', 'Carmack claim deadline', 'Carriers can\'t set less than 9 months to file a cargo claim on interstate freight (49 U.S.C. 14706).'],
  ['Billing & money', 'Clean BOL', 'Signed with no exceptions: says the freight was delivered complete and undamaged.'],
  ['Billing & money', 'Fuel surcharge formula', '(Current diesel index − base price) ÷ assumed mpg = surcharge per mile.'],
  ['Billing & money', 'Fixed vs variable cost', 'Fixed costs (truck payment, insurance) stay; variable costs (fuel, driver pay per mile) rise with miles.']
].map(([deck, front, back]) => ({ deck, front, back, dept: 'operations' })));

/* ---------- Glossary ---------- */
GLOSSARY.push(
  { term: 'Appointment', full: 'Delivery or pickup appointment', cat: 'Operations', def: 'A set time slot for loading or unloading at a facility. Missing it can mean a long wait, a reschedule or a refusal.', simple: 'The booked time at the dock.', example: 'Pickup Tue 08:00 appointment, delivery Wed 06:00.', related: ['FCFS', 'Detention'] },
  { term: 'FCFS', full: 'First come, first served', cat: 'Operations', def: 'A facility that loads or unloads trucks in order of arrival during open hours, without appointments.', simple: 'Get in line and wait your turn.', example: 'Open 06:00–14:00, FCFS: arrive early.', related: ['Appointment'] },
  { term: 'Check call', full: 'Check call', cat: 'Operations', def: 'A scheduled update from the driver or tracking: loaded, in transit, arrived, empty. Loaded calls confirm pieces, seal and paperwork.', simple: 'A planned "where are you and how is it going" update.', example: 'Loaded call: 24 pallets, seal 5531902, BOL 4410.', related: ['ETA'] },
  { term: 'Lane', full: 'Lane', cat: 'Operations', def: 'A regular origin-to-destination route, such as Dallas to Atlanta, used for pricing and planning.', simple: 'A route you run again and again.', example: 'The Dallas–Atlanta lane pays well outbound and poorly back.', related: ['Backhaul'] },
  { term: 'Backhaul', full: 'Backhaul', cat: 'Operations', def: 'A load that brings the truck back toward its home area after a delivery, reducing empty miles.', simple: 'A load for the trip home.', example: 'After delivering in Atlanta, a backhaul to Dallas avoids 780 empty miles.', related: ['Deadhead', 'Lane'] },
  { term: 'Spot rate', full: 'Spot market rate', cat: 'Finance', def: 'The price for a single load booked now, set by current supply and demand, as opposed to a contract rate.', simple: 'Today\'s price for one load.', example: 'Spot rates jumped during the produce season.', related: ['Contract rate'] },
  { term: 'Contract rate', full: 'Contract rate', cat: 'Finance', def: 'A price agreed for a lane over a period, usually after an RFP, in exchange for expected volume.', simple: 'A price agreed in advance for regular freight.', example: 'A one-year contract rate of $2.40 a mile on 10 loads a week.', related: ['Spot rate', 'RFP'] },
  { term: 'Linehaul', full: 'Linehaul rate', cat: 'Finance', def: 'The base transportation charge for moving a load from origin to destination, before fuel surcharge and accessorials.', simple: 'The basic price for the trip.', example: 'Linehaul $1,900 plus $250 fuel surcharge.', related: ['Fuel surcharge', 'Accessorial'] },
  { term: 'All-in rate', full: 'All-in rate', cat: 'Finance', def: 'One price that includes linehaul and fuel surcharge. Accessorials may still be extra unless stated.', simple: 'Linehaul and fuel in one number.', example: '$2,650 all-in, detention extra.', related: ['Linehaul'] },
  { term: 'Operating ratio', full: 'Operating ratio (OR)', cat: 'Finance', def: 'Operating expenses divided by operating revenue. Lower is better; above 100% the operation loses money.', simple: 'How many cents of each revenue dollar go to costs.', example: 'An OR of 94% leaves 6 cents of operating profit per dollar.', related: ['CPM'] },
  { term: 'Relay', full: 'Relay', cat: 'Operations', def: 'Moving one load with several drivers who hand it over at set points, so it keeps moving past one driver\'s hours.', simple: 'Drivers pass the load along like a baton.', example: 'Driver A hands the trailer to driver B at 18:00 at a secure lot.', related: ['Team drivers', 'Repower'] },
  { term: 'Team drivers', full: 'Team drivers', cat: 'Operations', def: 'Two drivers in one truck who take turns driving and resting, each keeping their own hours, so the truck keeps moving.', simple: 'Two drivers sharing one truck.', example: 'A team runs 2,200 miles in about two days.', related: ['Relay', 'Sleeper berth split'] },
  { term: 'Sleeper berth split', full: 'Sleeper berth provision', cat: 'Regulatory', def: 'Under 49 CFR 395.1(g), the 10-hour break can be split into at least 7 hours in the sleeper plus at least 2 hours, totaling at least 10.', simple: 'Splitting the 10-hour rest into two parts.', example: '8 hours in the sleeper plus 2 hours off duty.', related: ['HOS'] },
  { term: 'Personal conveyance', full: 'Personal conveyance (PC)', cat: 'Regulatory', def: 'Moving a truck for personal reasons while off duty. It can\'t be used to advance a load or for the company\'s benefit.', simple: 'Personal use of the truck, off the clock.', example: 'Driving from the receiver to a nearby safe parking spot, per company policy.', related: ['HOS', 'ELD'] },
  { term: 'Coercion', full: 'Driver coercion (49 CFR 390.6)', cat: 'Regulatory', def: 'Pressuring a driver, with threats of lost work or pay, to break safety rules such as Hours of Service. Prohibited for carriers, shippers, receivers and brokers.', simple: 'Pushing a driver to break the rules.', example: '"Drive past your hours or you lose this lane."', related: ['HOS'] },
  { term: '14-hour window', full: '14-hour duty window', cat: 'Regulatory', def: 'A property-carrying driver can\'t drive after the 14th hour since coming on duty, even with breaks (49 CFR 395.3).', simple: 'The clock that starts when the shift starts.', example: 'On duty at 06:00: no driving after 20:00.', related: ['HOS'] },
  { term: 'Carmack Amendment', full: 'Carmack Amendment (49 U.S.C. 14706)', cat: 'Regulatory', def: 'The federal law that generally makes interstate carriers liable for loss or damage to freight, with limited defenses. Carriers can\'t set less than 9 months to file a claim.', simple: 'The law behind cargo claims.', example: 'A receiver files a damage claim within 9 months.', related: ['OS&D'] },
  { term: 'Scale ticket', full: 'Scale ticket', cat: 'Documentation', def: 'The printed weights from a certified scale, usually by axle group and gross. Proves the truck is legal.', simple: 'Proof of what the truck weighs.', example: 'Steer 11,900, drives 33,800, trailer 33,600, gross 79,300 lb.', related: ['Bridge formula'] },
  { term: 'Tandem slide', full: 'Sliding the trailer tandems', cat: 'Equipment', def: 'Moving the trailer\'s rear axle group along the frame to shift weight between the tractor drive axles and the trailer axles.', simple: 'Moving the trailer wheels to balance weight.', example: 'Tandems forward moved 800 lb off the drives.', related: ['Scale ticket'] },
  { term: 'Disposition', full: 'Disposition instructions', cat: 'Operations', def: 'Instructions from the broker or shipper on what to do with refused, damaged or unclaimed freight.', simple: 'What to do with freight nobody accepted.', example: 'Return to shipper; broker pays return miles.', related: ['OS&D'] },
  { term: 'Dwell time', full: 'Dwell time', cat: 'Operations', def: 'How long a truck or trailer sits at a facility. Long dwell ties up drivers and trailers.', simple: 'Time spent waiting or parked.', example: 'Average trailer dwell at one customer: 6 days.', related: ['Detention'] },
  { term: 'Seated truck', full: 'Seated truck', cat: 'Operations', def: 'A truck with an assigned driver. Budgets based on owned trucks instead of seated trucks overstate revenue.', simple: 'A truck that has a driver.', example: '100 trucks owned, 90 seated.', related: ['Fleet availability'] },
  { term: 'Customs broker', full: 'Customs broker', cat: 'Operations', def: 'A licensed agent who files import entries and handles customs for the importer. Dispatch confirms documents reached them; it doesn\'t decide classifications or values.', simple: 'The paperwork expert at the border.', example: 'The importer\'s customs broker needs the commercial invoice before arrival.', related: ['Cabotage'] },
  { term: 'Tender', full: 'Load tender', cat: 'Operations', def: 'A shipper\'s or broker\'s offer of a specific load to a carrier, which the carrier accepts or rejects.', simple: 'A load offered to you.', example: 'A contract customer tenders 12 loads for next week.', related: ['Rate confirmation'] },
  { term: 'Triangle routing', full: 'Triangle routing', cat: 'Operations', def: 'Linking three or more lanes so the truck stays loaded instead of returning empty.', simple: 'Going around in a loop instead of back and forth.', example: 'Dallas → Atlanta → Chicago → Dallas.', related: ['Backhaul', 'Deadhead'] }
);

/* ---------- Quick reference ---------- */
Object.assign(REF, {
  opsCheckCall: { ig: 'table', icon: 'phone', title: 'Check calls: what to confirm', head: ['When', 'Confirm', 'Record'], rows: [
    ['Dispatched', 'Driver has the load number, stops, appointments and hours to do it', 'Dispatch time, driver and units'],
    ['Loaded', 'Piece count, seal number, weight, BOL number, reefer setpoint if any', 'Times in and out, seal, any exceptions on the BOL'],
    ['In transit', 'ETA still good, hours, any problem', 'Location and updated ETA'],
    ['Arrived', 'Checked in and the time', 'Arrival time (detention starts from here)'],
    ['Empty', 'Signed BOL/POD, exceptions noted, lumper receipt', 'Departure time and documents']
  ], note: 'Fewer, better calls: tracking covers location; calls cover what tracking can\'t see.' },
  opsAccessorials: { ig: 'table', icon: 'dollar', title: 'Accessorials and the proof they need', head: ['Charge', 'When', 'Proof'], rows: [
    ['Detention', 'Held past free time', 'Signed in/out times; notice to the broker if the rate con requires it'],
    ['Layover', 'Held overnight or longer', 'Advance approval and the reason'],
    ['TONU', 'Load cancelled after the truck was dispatched', 'TONU terms on the rate con and the cancellation in writing'],
    ['Lumper', 'Paid unloading help', 'Lumper receipt'],
    ['Extra stop', 'A stop added after booking', 'Revised rate con with the stop and its charge']
  ], note: 'If it isn\'t on the rate con or approved in writing, expect a dispute.' },
  opsLimits: { ig: 'stats', icon: 'gauge', title: 'Federal size and weight limits (Interstate)', items: [
    { v: '80,000', u: 'lb', l: 'gross vehicle weight (23 CFR 658.17)', tone: 'info' },
    { v: '20,000', u: 'lb', l: 'single axle', tone: 'info' },
    { v: '34,000', u: 'lb', l: 'tandem axle group', tone: 'warning' },
    { v: '102', u: 'in', l: 'width (8 ft 6 in, 23 CFR 658.15)', tone: 'info' }
  ], note: 'Also limited by the federal bridge formula. Height is set by states, often 13 ft 6 in to 14 ft. Over any limit needs permits.' },
  opsLate: { ig: 'process', icon: 'clock', title: 'When a load will be late', items: [
    { icon: 'users', t: 'Check the driver', d: 'Safe? Hours left? Confirm the real ETA' },
    { icon: 'message', t: 'Tell the broker now', d: 'Load number, cause, new ETA, proposed fix' },
    { icon: 'clock', t: 'Get a new appointment', d: 'Confirmed in writing' },
    { icon: 'route', t: 'Replan legally', d: 'Relay, repower or overnight within hours' },
    { icon: 'file', t: 'Record it', d: 'Times, messages and who agreed what' }
  ], note: 'Never solve lateness with speed or hours. Early notice is the most valuable thing dispatch can give.' },
  opsOsd: { ig: 'table', icon: 'alert', title: 'OS&D at delivery', head: ['Problem', 'Driver does', 'Dispatch does'], rows: [
    ['Over', 'Notes extra pieces on the BOL', 'Tells the broker; arranges return of the extra'],
    ['Short', 'Notes the shortage and whether the seal was intact', 'Tells the broker; checks the pickup count and seal'],
    ['Damaged', 'Notes damage and takes photos before signing', 'Tells the broker; keeps the photos and BOL'],
    ['Refused', 'Notes the reason; stays with the load', 'Gets written disposition instructions']
  ], note: 'Never sign a clean BOL over a known problem, and never move refused freight without instructions.' },
  opsMath: { ig: 'formulas', icon: 'calc', title: 'Operations math', items: [
    { t: 'Revenue per total mile', f: 'rate ÷ (loaded + empty miles)', d: 'What the truck really earns' },
    { t: 'Empty mile %', f: 'empty ÷ total miles × 100', d: 'Lower is better' },
    { t: 'Cost per mile', f: 'fixed ÷ miles + variable per mile', d: 'Rises when trucks run fewer miles' },
    { t: 'Operating ratio', f: 'operating expenses ÷ operating revenue', d: 'Above 100% loses money' },
    { t: 'Detention', f: '(hours on site − free hours) × rate', d: 'Only with notice and signed times' },
    { t: 'Fuel surcharge', f: '(index − base price) ÷ mpg', d: 'Per mile, from the EIA weekly diesel price' }
  ] }
});
REF_SECTIONS.push(
  ['Dispatch desk', ['opsCheckCall', 'opsLate', 'opsOsd'], 'operations'],
  ['Money and limits', ['opsAccessorials', 'opsMath', 'opsLimits'], 'operations']
);

/* ---------- Fleet board: Loads view ---------- */
// mins: minutes from "now" (10:00) to the appointment; eta: minutes to arrival;
// drive: driving hours the remaining trip needs; left: driver's driving hours left;
// call: minutes since the last check call; onsite: hours at the facility.
const LOADS = [
  { id: 'SKY-20417', unit: 'T-214', driver: 'M. Ortiz', lane: 'Dallas TX → Kansas City MO', stage: 'In transit', appt: 'Tue 16:00', mins: 360, eta: 330, drive: 5.2, left: 7.5, call: 95, onsite: 0, broker: 'Northgate Freight Brokerage' },
  { id: 'PLX-5530', unit: 'T-219', driver: 'A. Chen', lane: 'Memphis TN → Atlanta GA', stage: 'At receiver', appt: 'Tue 07:00', mins: -180, eta: 0, drive: 0, left: 6, call: 40, onsite: 3.5, broker: 'Direct: Harbor Foods Co.' },
  { id: 'FRZ-1108', unit: 'T-250', driver: 'J. Patel', lane: 'Laredo TX → San Antonio TX', stage: 'Repower', appt: 'Tue 13:00', mins: 180, eta: 230, drive: 3.2, left: 11, call: 20, onsite: 0, broker: 'Northgate Freight Brokerage' },
  { id: 'NFB-448213', unit: 'T-226', driver: 'K. Brooks', lane: 'Dallas TX → Atlanta GA', stage: 'In transit', appt: 'Wed 07:00', mins: 1260, eta: 1200, drive: 9.1, left: 3.5, call: 30, onsite: 0, broker: 'Northgate Freight Brokerage' },
  { id: 'SKY-20398', unit: 'T-208', driver: 'R. Diaz', lane: 'Tulsa OK → Denver CO', stage: 'In transit', appt: 'Tue 12:00', mins: 120, eta: 185, drive: 3.1, left: 8, call: 260, onsite: 0, broker: 'Northgate Freight Brokerage' },
  { id: 'LRK-7702', unit: 'T-233', driver: 'S. Okafor', lane: 'Fresno CA → Phoenix AZ', stage: 'Broken down', appt: 'Tue 15:00', mins: 300, eta: null, drive: 9, left: 9, call: 15, onsite: 0, broker: 'Direct: Harbor Foods Co.' },
  { id: 'QBX-3310', unit: 'T-247', driver: 'L. Novak', lane: 'Salt Lake City UT → Reno NV', stage: 'Parked: weather', appt: 'Tue 18:00', mins: 480, eta: 600, drive: 8.3, left: 11, call: 60, onsite: 0, broker: 'Northgate Freight Brokerage' },
  { id: 'PLX-5541', unit: 'T-212', driver: 'D. Morgan', lane: 'Houston TX → Little Rock AR', stage: 'At shipper', appt: 'Tue 08:00', mins: -120, eta: 0, drive: 0, left: 11, call: 50, onsite: 2.25, broker: 'Direct: Harbor Foods Co.' },
  { id: 'NFB-448260', unit: 'T-241', driver: 'P. Singh', lane: 'Oklahoma City OK → Wichita KS', stage: 'In transit', appt: 'Tue 13:30', mins: 210, eta: 170, drive: 2.8, left: 6.5, call: 45, onsite: 0, broker: 'Northgate Freight Brokerage' },
  { id: 'SKY-20422', unit: 'T-205', driver: 'B. Lewis', lane: 'Austin TX → El Paso TX', stage: 'Delivered', appt: 'Tue 09:00', mins: -60, eta: 0, drive: 0, left: 4, call: 30, onsite: 0, broker: 'Northgate Freight Brokerage', note: 'POD not yet received' }
];
function loadFlags(l) {
  const f = [];
  if (l.stage === 'Broken down') f.push(['critical', 'Breakdown: driver safety first, then repower options and an early update to the broker.']);
  if (l.drive > l.left) {
    const room = l.mins >= (l.drive + 10) * 60; // time for a 10-hour break before the appointment
    f.push(room ? ['warning', `Needs ${l.drive} h of driving, driver has ${l.left} h. Plan the 10-hour break now so the appointment still works.`]
      : ['critical', `Needs ${l.drive} h of driving, driver has ${l.left} h. Can't finish legally in time: relay, repower or a new appointment, and tell the broker.`]);
  }
  if (l.eta != null && l.eta > l.mins && l.mins > 0) f.push(['warning', `ETA is ${l.eta - l.mins} min past the appointment. Tell the broker now with a new ETA.`]);
  if (l.onsite > 2) f.push(['warning', `${l.onsite} h on site. Detention likely: confirm notice was sent and the in time is recorded.`]);
  if (l.call > 180) f.push(['warning', `No check call for ${Math.round(l.call / 60)} h. Reach the driver and confirm status.`]);
  if (l.stage === 'Parked: weather') f.push(['info', 'Driver stopped for conditions: support it, update the broker and replan.']);
  if (l.stage === 'Repower') f.push(['info', 'Repower in progress: confirm the swap record (seal, photos, temperatures, paperwork).']);
  if (l.note) f.push(['info', `${l.note}: chase it so the load can be invoiced.`]);
  return f;
}
function loadsBoardHTML() {
  const flagged = LOADS.filter((l) => loadFlags(l).some(([k]) => k !== 'info'));
  const crit = LOADS.filter((l) => loadFlags(l).some(([k]) => k === 'critical')).length;
  const late = LOADS.filter((l) => l.eta != null && l.eta > l.mins && l.mins > 0).length;
  return `<div class="fleet-board" data-loads>
    <div class="kpis stagger">
      <div class="kpi"><div class="kpi__label">${icon('route')} Active loads</div><div class="kpi__value">${LOADS.length}</div><div class="kpi__delta">on the board</div></div>
      <div class="kpi kpi--critical"><div class="kpi__label">${icon('alert')} Critical</div><div class="kpi__value">${crit}</div><div class="kpi__delta down">hours or breakdowns</div></div>
      <div class="kpi"><div class="kpi__label">${icon('clock')} Running late</div><div class="kpi__value">${late}</div><div class="kpi__delta ${late ? 'down' : ''}">ETA past appointment</div></div>
      <div class="kpi"><div class="kpi__label">${icon('flag')} Need attention</div><div class="kpi__value">${flagged.length}</div><div class="kpi__delta">open a load to see why</div></div>
    </div>
    <p class="small muted mb-2">Board time: Tuesday 10:00. Open a load for recommended actions.</p>
    <div class="table-wrap fleet-table-wrap"><table class="table fleet-table"><caption class="sr-only">Loads — select a row for details</caption><thead><tr>
      <th scope="col">Load</th><th scope="col">Stage</th><th scope="col">Lane</th><th scope="col">Appointment</th><th scope="col">Driving needed / left</th><th scope="col">Last check call</th><th scope="col">Flags</th></tr></thead>
      <tbody>${LOADS.map((l) => { const fl = loadFlags(l); const worst = fl.some(([k]) => k === 'critical') ? 'critical' : fl.some(([k]) => k === 'warning') ? 'warning' : fl.length ? 'info' : 'success';
        return `<tr tabindex="0" data-load="${l.id}"><td><span class="unit">${l.id}</span><br><span class="xs muted">${l.unit} · ${esc(l.driver)}</span></td><td>${esc(l.stage)}</td><td>${esc(l.lane)}</td><td class="mono xs">${esc(l.appt)}</td>
          <td class="num">${l.drive ? `${l.drive} / ${l.left} h` : '—'}</td><td class="num">${l.call} min</td><td><span class="badge badge--${worst}">${fl.length ? `${fl.length} flag${fl.length > 1 ? 's' : ''}` : 'OK'}</span></td></tr>`; }).join('')}</tbody></table></div></div>`;
}
function mountLoads(el) {
  const open = (id) => {
    const l = LOADS.find((x) => x.id === id); if (!l) return;
    const fl = loadFlags(l);
    openModal({
      title: `<span class="mono">${l.id}</span> <span class="muted" style="font-weight:400;font-size:var(--fs-md)">${esc(l.lane)}</span>`, size: 'modal--lg',
      body: `<div class="grid grid--2" style="gap:var(--sp-6)"><div><dl class="case-file" style="border:0"><div class="case-file__head">${icon('route')} Load details</div><dl>
        <dt>Stage</dt><dd>${esc(l.stage)}</dd><dt>Truck / driver</dt><dd>${l.unit} · ${esc(l.driver)}</dd><dt>Customer</dt><dd>${esc(l.broker)}</dd><dt>Appointment</dt><dd class="mono">${esc(l.appt)}</dd>
        <dt>ETA</dt><dd>${l.eta == null ? 'Unknown' : l.eta === 0 ? '—' : `in ${Math.floor(l.eta / 60)} h ${l.eta % 60} min`}</dd><dt>Driving needed / left</dt><dd>${l.drive ? `${l.drive} h / ${l.left} h` : '—'}</dd><dt>Last check call</dt><dd>${l.call} min ago</dd>${l.onsite ? `<dt>On site</dt><dd>${l.onsite} h</dd>` : ''}</dl></dl></div>
        <div><h3 class="mb-4" style="font-size:var(--fs-md)">Recommended actions</h3><div class="stack-sm">${(fl.length ? fl : [['success', 'No action needed. Keep monitoring.']]).map(([k, t]) => `<div class="verdict verdict--${k === 'critical' ? 'bad' : k === 'success' ? 'good' : 'warn'}">${icon(k === 'critical' ? 'alert' : k === 'success' ? 'check-circle' : 'info')}<span>${esc(t)}</span></div>`).join('')}</div>
        <p class="small muted mt-4">Practice data. Your TMS and ELD hold the real numbers.</p></div></div>`,
      foot: '<button class="btn btn--primary" data-close>Done</button>'
    });
  };
  el.addEventListener('click', (e) => { const r = e.target.closest('[data-load]'); if (r) open(r.dataset.load); });
  el.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('tr[data-load]')) { e.preventDefault(); open(e.target.dataset.load); } });
}
