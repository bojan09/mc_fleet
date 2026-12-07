/* ===========================================================================
   SECURITY PRACTICE — simulations, a risk calculator, scenarios, decision
   trees, flashcards, glossary terms, quick-reference sheets and the Security
   view of the Fleet Board. Everything is tagged dept: 'security'.
   Facts follow the Security lessons: View, Verify, Tug, Twist (CTPAT seal
   procedure, ISO 17712 seals), business email compromise controls, the first
   hour of an active theft, incident reports (facts, not opinions) and
   expected annual loss. Every name, unit, seal, company and amount is
   fictional. Owners and limits are set by each company: see the Escalation
   Matrix.
   =========================================================================== */

/* ---------- Simulations ---------- */
Object.assign(SIMS, {
  /* Seal number doesn't match at delivery. */
  'sim:seal': (el) => {
    const REC = ['The seal number found on the doors', 'The seal number on the BOL', 'Photos of the seal, door hardware and BOL', 'Time, place and who was present', 'Who you told, and when', 'Your guess about who opened the trailer', 'The driver\'s opinion of the shipper'];
    opsSim(el, {
      id: 'sim:seal', ic: 'lock', title: 'Check a seal at delivery', bar: 'Delivery · T-262 / TR-752',
      label: 'Fictional units and seals. Your company\'s procedure decides who opens the doors.',
      brief: `<p><strong>07:15.</strong> Driver <strong>L. Novak</strong> calls from the receiver's dock before the doors are opened.</p>
        <div class="table-wrap"><table class="table"><tbody><tr><th scope="row">Seal on the BOL</th><td class="mono">HS 3307716</td></tr><tr><th scope="row">Seal on the doors</th><td class="mono">HS 3307761</td></tr><tr><th scope="row">Seal condition</th><td>No visible damage; doesn't pull apart or turn</td></tr></tbody></table></div>`,
      form: `${simRadios('match', 'Does the seal match?', ['Yes: same prefix and nearly the same number', 'No: the last two digits are different', 'It doesn\'t matter if the seal is intact'])}
        ${simRadios('step', 'Which of View, Verify, Tug, Twist caught it?', ['View', 'Verify', 'Tug', 'Twist'])}
        ${simRadios('act', 'What happens now?', ['The driver cuts the seal to check whether anything is missing', 'Doors stay closed; the driver notes both numbers on the BOL and takes photos; you report to security, who decides when and how the doors are opened', 'Deliver normally: it\'s probably a typo at the shipper', 'Put a new seal on so the numbers match'])}
        ${simChecks('rec', 'What goes in the report? Pick everything that belongs.', REC.map(esc))}`,
      grade: (f) => {
        const pick = new Set(f.getAll('rec')); const ok = ['0', '1', '2', '3', '4'].every((x) => pick.has(x)) && !pick.has('5') && !pick.has('6');
        return [
          [f.get('match') === '1', 'Seal number', '…716 on the BOL, …761 on the doors. One wrong digit is a mismatch.'],
          [f.get('step') === '1', 'The check', 'Verify: the number must match the BOL exactly. View, Tug and Twist test the seal itself.'],
          [f.get('act') === '1', 'Next step', f.get('act') === '1' ? 'The trailer is evidence until security says otherwise. It may still be a shipper typo, but that is for the investigation to show.' : 'Opening the doors, resealing or ignoring it destroys evidence. Record it, keep the doors closed and report.'],
          [ok, 'Report', ok ? 'Facts, times, photos and notifications. No guesses.' : 'Record both numbers, photos, time, place, who was there and who was told. Leave out guesses and opinions.']
        ];
      },
      done: () => '<p class="small mt-3">Most mismatches turn out to be paperwork errors. You still treat each one as possible tampering until security clears it.</p>'
    });
  },

  /* Vendor bank-change email. */
  'sim:bankchange': (el) => {
    const FLAGS = [['Sent from ridgeline-tire.example, not ridgelinetire.example', true], ['A deadline before Friday\'s payment run', true], ['"Please don\'t call our office"', true], ['The invoice amount matches the usual monthly order', false], ['New bank details requested by email', true], ['Signed with the contact\'s real name', false]];
    opsSim(el, {
      id: 'sim:bankchange', ic: 'mail', title: 'Spot a bank-change request', bar: 'Email · accounts payable inbox',
      label: 'Fictional vendor and addresses. Who may change payee details is set by your company.',
      brief: `<div class="sim__mail"><p><strong>From:</strong> Dana Wells &lt;accounts@ridgeline-tire.example&gt;<br><strong>Subject:</strong> Updated remittance details</p>
        <p>Hello, we've moved banks. Please update our details before Friday's payment run so invoice RT-8841 ($14,260) isn't delayed. New account letter attached. Please don't call our office this week; our phones are being upgraded.<br>Dana Wells, Ridgeline Tire Supply</p></div>
        <p class="small muted">Ridgeline Tire Supply (fictional) is a genuine vendor in your vendor file at ridgelinetire.example.</p>`,
      form: `${simChecks('flag', 'Which details are warning signs? Pick every one.', FLAGS.map(([t]) => esc(t)))}
        ${simRadios('verify', 'How do you check the request?', ['Reply to the email and ask them to confirm', 'Call the number in the email signature', 'Call Ridgeline on the phone number already in the vendor file', 'Look at their website'])}
        ${simRadios('who', 'Who changes the payee details?', ['You, once the call confirms it', 'Accounts payable, with a second approval, as the procedure says', 'The vendor, through the attachment', 'IT'])}
        ${simRadios('paid', 'You find last week\'s payment already went to the new account. First step?', ['Wait to see if the vendor complains', 'Tell accounts payable and your manager right away: the bank\'s chance of stopping it drops by the hour', 'Email the sender and ask for the money back', 'Delete the email so nobody else falls for it'])}`,
      grade: (f) => {
        const pick = new Set(f.getAll('flag')); const wrong = FLAGS.filter(([, bad], i) => pick.has(String(i)) !== bad);
        return [
          [!wrong.length, 'Warning signs', !wrong.length ? 'Lookalike domain, deadline, "don\'t call" and a bank change by email.' : 'Warning signs: the lookalike domain, the deadline, "don\'t call us" and a bank change by email. A normal amount and a real name prove nothing: both are easy to copy from a hijacked thread.'],
          [f.get('verify') === '2', 'Verification', 'Only a number you already had is safe. The email, its signature and its attachment may all be the fraudster\'s.'],
          [f.get('who') === '1', 'Authority', 'Changing payee details belongs to accounts payable with two approvals. You spot and report; you don\'t change it.'],
          [f.get('paid') === '1', 'Money already sent', 'Minutes count. Finance contacts the bank and reports it; keep every email as evidence.']
        ];
      },
      done: () => '<p class="small mt-3">Forward the email to IT or security as your procedure says; don\'t delete it.</p>'
    });
  },

  /* Incident report: facts, first steps, evidence. */
  'sim:incident': (el) => {
    const FACTS = [['TR-731 not in its spot at 06:10 (yard check by J. Alvarez)', true], ['Seal HS 6620419 recorded on the BOL when the trailer was dropped at 22:40', true], ['Gate camera: a tractor with no markings left towing a white 53\' van at 02:14', true], ['Fence cut near gate 3, found at 06:25', true], ['The night guard was probably involved', false], ['Must be the same gang as last month', false]];
    opsSim(el, {
      id: 'sim:incident', ic: 'file', title: 'Write the incident report', bar: 'Incident · drop yard, Joliet IL',
      label: 'Fictional yard, trailer, seal and people. Your company\'s procedure decides who calls police and the customer.',
      brief: `<p><strong>06:10.</strong> A loaded trailer, <strong>TR-731</strong> (paper goods, about $48,000), is missing from the company's drop yard. You're the first to know.</p>`,
      form: `${simChecks('fact', 'Which belong in the report? Pick every one.', FACTS.map(([t]) => esc(t)))}
        ${simRadios('first', 'What do you do first?', ['Call the customer to warn them', 'Escalate to security or the on-call manager now, with trailer, seal, cargo and last known GPS', 'Drive around the area looking for it', 'Post the trailer number on social media'])}
        ${simRadios('ev', 'The cut fence and the camera footage?', ['Repair the fence now so nothing else goes missing', 'Leave the fence untouched; ask an authorized person to save the camera footage and export the trailer\'s GPS history', 'Nothing: the police will ask for what they need', 'Copy the footage to your own phone'])}`,
      grade: (f) => {
        const pick = new Set(f.getAll('fact')); const wrong = FACTS.filter(([, ok], i) => pick.has(String(i)) !== ok);
        return [
          [!wrong.length, 'Facts', !wrong.length ? 'Timed, sourced facts only.' : 'Keep the four timed facts. Guesses about the guard or a gang can mislead the investigation and harm people.'],
          [f.get('first') === '1', 'First step', 'Escalate at once. Security decides on police, the customer and insurers. Nobody searches or chases.'],
          [f.get('ev') === '1', 'Evidence', 'Cameras overwrite and GPS detail expires. Authorized people save it now; the scene stays as found.']
        ];
      },
      done: () => '<p class="small mt-3">Add the times you made each call. A clean timeline is what police and insurers ask for first.</p>'
    });
  },

  /* Phishing sort and what to do after a click. */
  'sim:phish': (el) => {
    const MSG = [
      ['Text: "Fuel card locked. Verify at fuelcard-unlock.example within 1 hour."', 0, 'Urgency plus a link to a site that isn\'t your fuel card provider.'],
      ['Payday notice that your pay stub is ready. You open the payroll app from your own bookmark.', 1, 'Expected message, and you didn\'t use its link.'],
      ['Email from the "CEO": buy five gift cards today and send the codes. Busy in meetings, can\'t talk.', 0, 'Gift cards plus "can\'t talk" is a classic scam.'],
      ['Calendar invite for Tuesday\'s safety meeting from your manager\'s usual address, no links or attachments.', 1, 'Expected sender, nothing to click.'],
      ['"Shared invoice" from a broker you don\'t work with, asking you to sign in to view it.', 0, 'Unknown sender asking for a sign-in: a password trap.'],
      ['A call from "IT" asking for the six-digit code just sent to your phone.', 0, 'Nobody legitimate asks for your sign-in code.']
    ];
    opsSim(el, {
      id: 'sim:phish', ic: 'shield', title: 'Sort the messages', bar: 'Inbox · dispatch desk',
      label: 'Fictional messages. Report suspicious messages the way your IT team asks.',
      brief: '<p>Six messages arrived this morning. Decide which are likely phishing.</p>',
      form: `${MSG.map(([t], i) => simRadios(`m${i}`, esc(t), ['Likely phishing', 'Likely fine'])).join('')}
        ${simRadios('clicked', 'You clicked a link and typed your password before noticing. Now?', ['Say nothing and change it later', 'Report to IT right away, then change the password the way IT tells you', 'Close the browser; that undoes it', 'Forward the email to coworkers to warn them'])}`,
      grade: (f) => [
        ...MSG.map(([t, a, why], i) => [f.get(`m${i}`) === String(a), t.length > 48 ? t.slice(0, 46) + '…' : t, why]),
        [f.get('clicked') === '1', 'After a click', 'Report at once: IT can reset access and check the account before it is used. Forwarding spreads the link.']
      ],
      done: () => '<p class="small mt-3">Reporting a click fast is never a mistake. Hiding it is.</p>'
    });
  }
});
SIM_LIST.push(
  ['sim:seal', 'Check a seal at delivery', 'Cargo & seals', { href: '#/lesson/security/m2/l2', name: 'Seals and Discrepancies' }, 'security'],
  ['sim:bankchange', 'Spot a bank-change request', 'Payment fraud', { href: '#/lesson/secadvanced/m4/l1', name: 'Responding to Payment and Email Fraud' }, 'security'],
  ['sim:incident', 'Write the incident report', 'Reporting', { href: '#/lesson/secadvanced/m3/l1', name: 'Incident Reporting and Evidence' }, 'security'],
  ['sim:phish', 'Sort the messages', 'Phishing', { href: '#/lesson/security/m3/l1', name: 'Spotting Phishing' }, 'security']
);

/* ---------- Calculator (merged into CALCS by the engine) ---------- */
const SEC_CALCS = {
  secloss: { dept: 'security', title: 'Expected loss & control value', icon: 'shield', desc: 'Compare a security control\'s yearly cost with the loss it is expected to prevent. Estimates only: use your own incident history.', formula: 'Expected annual loss = events per year × average loss · Net = loss prevented − control cost',
    inputs: [['events', 'Events per year now', 3, '', '/yr', 0.5], ['avg', 'Average loss per event', 120000, '$'], ['after', 'Events per year with the control', 1, '', '/yr', 0.5], ['cost', 'Control cost per year', 60000, '$']],
    calc: (v) => {
      const now = v.events * v.avg; const later = Math.min(v.after, v.events) * v.avg; const saved = now - later; const net = saved - v.cost;
      return { big: `${fmtMoney(net)}<small> net per year</small>`, rows: [['Expected annual loss now', fmtMoney(now)], ['With the control', fmtMoney(later)], ['Loss prevented', fmtMoney(saved)], ['Control cost', fmtMoney(v.cost)], ['Net yearly benefit', fmtMoney(net), true]],
        bar: [['Cost', Math.min(v.cost, saved || v.cost) / ((saved || v.cost) || 1), 'var(--ig-2)'], ['Net', Math.max(net, 0) / (saved || 1), 'var(--success)']],
        verdict: v.after > v.events ? ['bad', 'Events with the control should be fewer than now.'] : net > 0 ? ['good', `Worth presenting: prevents ${fmtMoney(saved)} for ${fmtMoney(v.cost)}. Add hidden costs (insurance, lost customers, staff time) and let leadership decide.`] : ['warn', 'Costs more than the loss it prevents on these numbers. Check the estimates, or look for a cheaper control.'] };
    } }
};

/* ---------- Scenarios ---------- */
SCENARIOS.push(
  { id: 'sec-red-zone', dept: 'security', title: 'Stopping right after pickup', cat: 'Security', level: 'Beginner', from: 'Driver · T-241', message: 'Picked up the electronics load. Gonna grab breakfast at the diner 20 minutes down the road.', ctx: ['High-value load', 'Rule: no stop before 200 mi', 'Driver: full fuel, 10.5 h left'],
    options: [
      { text: 'Glad you\'re loaded. This one is high-value, so no stops until you\'re past the first 200 miles. There\'s a staffed, fenced truck stop at about 230 miles. Can you eat there?', grade: 'best', fb: 'Thieves follow from the shipper and strike at the first stop. Offering a safe option makes the rule easy to follow.' },
      { text: 'Sure, enjoy.', grade: 'poor', fb: 'A loaded high-value trailer, 20 minutes from the shipper, unattended: exactly the red-zone risk.' },
      { text: 'No stops. Rules are rules.', grade: 'ok', fb: 'Right rule, but explain why and offer a safe place. Drivers follow rules they understand.' },
      { text: 'Fine, but park where you can see the truck.', grade: 'poor', fb: 'Watching from a window doesn\'t stop a theft and can put the driver at risk.' }
    ] },
  { id: 'sec-fake-pickup', dept: 'security', title: 'The wrong truck at the shipper', cat: 'Security', level: 'Advanced', from: 'Shipper · shipping office', message: 'Your driver for load SKY-20431 is here, but his truck has a different company name and he says he\'s a contractor for you. Okay to load?', ctx: ['Assigned: T-226, K. Brooks', 'K. Brooks 40 mi away', '13:05'],
    options: [
      { text: 'Please don\'t load or release anything. That isn\'t our assigned truck. I\'m calling our security now and will call you back on your office number within 10 minutes.', grade: 'best', fb: 'Stops a possible fictitious pickup without confrontation, and the callback uses a number you know.' },
      { text: 'Get his name and MC number and I\'ll check.', grade: 'ok', fb: 'Useful, but first tell the shipper not to load. A fake driver can have a convincing story and a stolen MC.' },
      { text: 'Okay, maybe dispatch subcontracted it. Go ahead.', grade: 'poor', fb: 'Unknown truck, unverified story: the classic fictitious pickup.' },
      { text: 'Tell the driver to wait while I come down there.', grade: 'poor', fb: 'Staff don\'t confront suspects. Hold the freight, escalate to security.' }
    ] },
  { id: 'sec-tailgate', dept: 'security', title: 'Through the badge door', cat: 'Security', level: 'Beginner', from: 'In person · terminal side door', message: 'Hold the door! I\'m with the tire vendor, forgot my badge in the truck.', ctx: ['Badge-only door', 'Reception open', 'Hi-vis vest, clipboard'],
    options: [
      { text: 'Sorry, I can\'t let anyone in on my badge. Reception is around the front; they\'ll sign you in.', grade: 'best', fb: 'Polite and firm. Real vendors sign in; a vest and clipboard prove nothing.' },
      { text: 'Sure, come on in.', grade: 'poor', fb: 'Tailgating is how strangers reach dispatch desks, keys and paperwork.' },
      { text: 'Which vendor? Show me your ID.', grade: 'ok', fb: 'Better than holding the door, but checking IDs isn\'t your job. Send them to reception.' },
      { text: 'Ignore them and let the door close.', grade: 'ok', fb: 'Safe, but point them to reception, and tell security if they keep trying.' }
    ] },
  { id: 'sec-clicked', dept: 'security', title: 'A coworker clicked', cat: 'Security', level: 'Beginner', from: 'Coworker · billing desk', message: 'I clicked a link in a "fuel card" email and typed my password. I feel stupid. Please don\'t tell anyone.', ctx: ['Happened 5 min ago', 'Same password as email', 'IT help desk open'],
    options: [
      { text: 'It happens to everyone. Let\'s call IT right now; reporting fast is what protects you and the company.', grade: 'best', fb: 'Supportive and fast. IT can reset access before the password is used.' },
      { text: 'Okay, just change your password and we\'ll forget it.', grade: 'poor', fb: 'The password may already be in use, and other accounts may share it. IT needs to know.' },
      { text: 'You should be more careful.', grade: 'poor', fb: 'Blame makes people hide the next click. Report first.' },
      { text: 'I\'ll report it for you later today.', grade: 'ok', fb: 'Right idea, wrong timing. Minutes matter after a stolen password.' }
    ] },
  { id: 'sec-skimmer', dept: 'security', title: 'Strange card reader', cat: 'Security', level: 'Advanced', from: 'Driver · T-219', message: 'Card reader at pump 6 is loose and looks different from the others. Should I use it?', ctx: ['Fuel card in hand', 'Station staffed', '04:50'],
    options: [
      { text: 'Don\'t use it. Use another pump or pay inside, tell the staff about pump 6, and send me a photo if it\'s safe. I\'ll let the fuel card admin know.', grade: 'best', fb: 'Avoids the skimmer, alerts the station and gets the right person to watch the card.' },
      { text: 'Pull the reader off and bring it to the office.', grade: 'poor', fb: 'Tampering with it destroys evidence and may be unsafe. Report it instead.' },
      { text: 'Just use it this once.', grade: 'poor', fb: 'A skimmer copies the card and PIN; fraud can follow within hours.' },
      { text: 'Use another pump.', grade: 'ok', fb: 'Protects this card, but the station and your fuel card admin should know.' }
    ] },
  { id: 'sec-trafficking', dept: 'security', title: 'Something wrong at the truck stop', cat: 'Security', level: 'Advanced', from: 'Driver · T-247', message: 'A young girl is going truck to truck here, looks scared. An older guy in a car is watching her. What do I do?', ctx: ['Truck stop, night', 'Driver in the cab', '23:40'],
    options: [
      { text: 'Stay in your cab and don\'t approach them. If anyone is in immediate danger, call 911. Otherwise call the National Human Trafficking Hotline at 1-888-373-7888 with what you see: descriptions, vehicle, plate, location, time.', grade: 'best', fb: 'Safe for the driver, and gives trained responders the details they need.' },
      { text: 'Go talk to her and ask if she needs help.', grade: 'poor', fb: 'Confronting can put the driver and the victim in danger.' },
      { text: 'Not our business, keep driving.', grade: 'poor', fb: 'A call with good details can help someone. It takes two minutes.' },
      { text: 'Take a photo of the guy and post it.', grade: 'poor', fb: 'Public posts can alert the trafficker and endanger the victim. Report to the hotline or 911.' }
    ] }
);

/* ---------- Decision trees ---------- */
Object.assign(TREES, {
  'sec-seal-tree': { id: 'sec-seal-tree', dept: 'security', title: 'Seal problem at pickup', level: 'Beginner', intro: 'A driver checks the seal after loading. Guide the decisions.', start: 'n1', nodes: {
    n1: { text: 'Driver: "The shipper put the seal on. Do I need to check it?"', choices: [
      { label: 'Yes: View, Verify, Tug, Twist, and the number must match the BOL', next: 'n2' },
      { label: 'No, the shipper is responsible', next: 'x1' }
    ] },
    x1: { end: true, outcome: 'bad', title: 'Unchecked', text: 'If the number is wrong at pickup and nobody noticed, the problem looks like it happened on your truck.' },
    n2: { text: 'The number on the BOL has one digit different from the seal.', choices: [
      { label: 'Ask the shipper to correct it before leaving; both sign the correction, and the driver photographs the seal and BOL', next: 'n3' },
      { label: 'Leave; it\'s only a typo', next: 'w1' }
    ] },
    w1: { end: true, outcome: 'warn', title: 'Trouble at delivery', text: 'The receiver will find a mismatch and the load may be refused or investigated.' },
    n3: { text: 'Corrected and photographed. Anything else before leaving?', choices: [
      { label: 'Tell dispatch the correct seal number so it is on the load record', next: 'g1' },
      { label: 'Nothing; the paperwork is fixed', next: 'w2' }
    ] },
    g1: { end: true, outcome: 'good', title: 'Clean chain of custody', text: 'Seal checked, paperwork corrected and the number recorded by dispatch.' },
    w2: { end: true, outcome: 'warn', title: 'Partly recorded', text: 'Dispatch and security can only spot a later swap if they have the right number.' }
  } },
  'sec-payment': { id: 'sec-payment', dept: 'security', title: 'A payment-change request', level: 'Advanced', intro: 'A broker\'s "accounting" asks you to resend a payment to a new account.', start: 'n1', nodes: {
    n1: { text: 'The email is in a real thread with the broker, but the address is slightly different. What first?', choices: [
      { label: 'Treat it as a possible hijacked thread; don\'t reply or click', next: 'n2' },
      { label: 'Reply asking them to confirm', next: 'x1' }
    ] },
    x1: { end: true, outcome: 'bad', title: 'You confirmed it with the fraudster', text: 'A reply goes to whoever controls the lookalike address.' },
    n2: { text: 'How do you check?', choices: [
      { label: 'Call the broker on the number already in your records', next: 'n3' },
      { label: 'Call the number in the new email', next: 'x2' }
    ] },
    x2: { end: true, outcome: 'bad', title: 'Fraudster answered', text: 'The number in the email is theirs. Only a number you already had is safe.' },
    n3: { text: 'The broker never sent it. What now?', choices: [
      { label: 'Report to accounts payable and IT, and keep the email as evidence', next: 'g1' },
      { label: 'Delete it and move on', next: 'w1' }
    ] },
    g1: { end: true, outcome: 'good', title: 'Fraud stopped', text: 'Accounts payable can block the change, and IT can check whether a mailbox was compromised.' },
    w1: { end: true, outcome: 'warn', title: 'Risk remains', text: 'Others may get the same email, and the evidence is gone.' }
  } },
  'sec-theft': { id: 'sec-theft', dept: 'security', title: 'The first hour of a theft', level: 'Expert', intro: 'A loaded trailer is moving with no tractor assigned. Work through the first hour.', start: 'n1', nodes: {
    n1: { text: '23:58. The trailer tracker shows TR-722 moving at 55 mph. Its driver is asleep at the yard. First?', choices: [
      { label: 'Is anyone in danger? Then escalate to security or the on-call manager immediately', next: 'n2' },
      { label: 'Drive after it to get the plate', next: 'x1' }
    ] },
    x1: { end: true, outcome: 'bad', title: 'Never chase', text: 'Nobody from the company follows or confronts thieves. Police handle recovery.' },
    n2: { text: 'Security is on the line. What do you give them?', choices: [
      { label: 'Units, plates, trailer description, seal, cargo and value, last location, speed and direction', next: 'n3' },
      { label: 'Just the trailer number; they can look the rest up', next: 'w1' }
    ] },
    w1: { end: true, outcome: 'warn', title: 'Slower response', text: 'Every minute spent looking up details is distance the trailer covers.' },
    n3: { text: 'Security calls police. The customer\'s logistics manager calls you asking what\'s going on.', choices: [
      { label: 'Keep it brief and refer them to security, as procedure says; log the call in the timeline', next: 'g1' },
      { label: 'Tell them everything you know, including your theory', next: 'w2' }
    ] },
    g1: { end: true, outcome: 'good', title: 'Clean first hour', text: 'Fast escalation, complete details, one voice to the customer, and a timeline for police and insurers.' },
    w2: { end: true, outcome: 'warn', title: 'Mixed messages', text: 'Customer and insurer communication goes through security; guesses can cause problems later.' }
  } }
});

/* ---------- Flashcards ---------- */
FLASHCARDS.push(...[
  ['Cargo & seals', 'View, Verify, Tug, Twist', 'Look for damage, match the number to the BOL, pull it, turn it. The CTPAT seal check.'],
  ['Cargo & seals', 'Seal vs lock', 'A seal is tamper evidence, not a lock. It shows whether the doors were opened.'],
  ['Cargo & seals', 'ISO 17712 "H" seal', 'A high-security seal, usually a bolt seal, expected by CTPAT.'],
  ['Cargo & seals', 'Seal mismatch at delivery', 'Doors stay closed. Note both numbers, photograph, report to security.'],
  ['Cargo & seals', 'Red zone', 'The first stretch after pickup. Leave with hours and fuel to drive a set distance before stopping (often 200–250 miles).'],
  ['Cargo & seals', 'Fictitious pickup', 'A thief poses as the assigned carrier to collect a load. Verify the truck, driver and company before release.'],
  ['Cargo & seals', 'Strategic theft', 'Theft by deception (fake carriers, double brokering) rather than force.'],
  ['Cargo & seals', 'Safe parking', 'Staffed, lit, fenced lot; doors backed against a wall or another trailer.'],
  ['Cyber & fraud', 'Callback verification', 'Call back on a number already on file, never one given in the message.'],
  ['Cyber & fraud', 'Bank-change request', 'Always a fraud warning sign. Verify by known number; accounts payable changes it with two approvals.'],
  ['Cyber & fraud', 'Lookalike domain', 'An address one character off the real one, such as ridgeline-tire.example for ridgelinetire.example.'],
  ['Cyber & fraud', 'Sign-in code request', 'Never share a sign-in code. Nobody legitimate asks for it.'],
  ['Cyber & fraud', 'Clicked a bad link', 'Report to IT right away, then change the password the way IT says.'],
  ['Cyber & fraud', 'Gift-card request', 'An urgent request for gift cards from a "manager" is a scam.'],
  ['Cyber & fraud', 'Money already sent to fraudster', 'Tell accounts payable and your manager at once; finance contacts the bank. Report to IC3 per procedure.'],
  ['Cyber & fraud', 'Skimmer signs', 'Loose, mismatched or bulky reader; broken pump seal. Use another pump and report.'],
  ['Cyber & fraud', 'Tailgating', 'Following someone through a secured door. Send visitors to reception.'],
  ['Reporting & response', 'First hour of a theft', 'Life safety, escalate, locate, describe, report, record, notify.'],
  ['Reporting & response', 'Never chase', 'Nobody follows, blocks or confronts thieves. Police handle recovery.'],
  ['Reporting & response', 'Incident report', 'What, when, where, who, how you know, actions and notifications with times, evidence saved.'],
  ['Reporting & response', 'Facts vs opinions', '"Seal found: 0417321" is a fact. "Driver was probably asleep" is an opinion: leave it out.'],
  ['Reporting & response', 'Evidence that expires', 'Dash camera footage overwrites; GPS detail expires. Ask an authorized person to save it now.'],
  ['Reporting & response', 'Driver in danger', 'Stay in the locked cab and call 911.'],
  ['Reporting & response', 'Trafficking signs', 'Don\'t confront. 911 if immediate danger; otherwise the National Human Trafficking Hotline, 1-888-373-7888.'],
  ['Reporting & response', 'Expected annual loss', 'Events per year × average loss per event.']
].map(([deck, front, back]) => ({ deck, front, back, dept: 'security' })));

/* ---------- Glossary ---------- */
GLOSSARY.push(
  { term: 'Callback verification', full: 'Callback verification', cat: 'Security', def: 'Confirming a request by calling the person or company back on a number already on file, never one supplied in the request.', simple: 'Call them back on the number you already had.', example: 'A "vendor" asks for new bank details; AP calls the number in the vendor file.', related: ['Business email compromise', 'Social engineering'] },
  { term: 'Lookalike domain', full: 'Lookalike domain', cat: 'Security', def: 'An internet address made to resemble a real one, with a swapped, added or missing character, used for phishing and payment fraud.', simple: 'A fake address that looks almost right.', example: 'ridgeline-tire.example instead of ridgelinetire.example.', related: ['Spoofing', 'Phishing'] },
  { term: 'Account takeover', full: 'Account takeover', cat: 'Security', def: 'A criminal gains control of a real account (email, load board, fuel card portal) and uses it to commit fraud.', simple: 'Someone else is in your account.', example: 'A stolen password lets a fraudster post loads as your company.', related: ['Multi-factor authentication', 'Phishing'] },
  { term: 'Pretexting', full: 'Pretexting', cat: 'Security', def: 'Inventing a believable story (a role, an emergency) to get information or access.', simple: 'A made-up story to get you to help.', example: '"I\'m the new driver, I lost the load number, can you read it to me?"', related: ['Social engineering'] },
  { term: 'Tailgating', full: 'Tailgating (piggybacking)', cat: 'Security', def: 'Following an authorized person through a secured door or gate without using your own access.', simple: 'Slipping in behind someone with a badge.', example: 'A "vendor" asks you to hold the badge door.', related: ['Social engineering'] },
  { term: 'Smishing', full: 'SMS phishing', cat: 'Security', def: 'Phishing by text message, usually with a link and a deadline.', simple: 'A scam text.', example: '"Fuel card locked. Verify within 1 hour."', related: ['Phishing', 'Vishing'] },
  { term: 'Vishing', full: 'Voice phishing', cat: 'Security', def: 'Phishing by phone call, often posing as IT, a bank or a manager.', simple: 'A scam call.', example: '"IT" asks for the code just sent to your phone.', related: ['Phishing', 'Smishing'] },
  { term: 'Seal discrepancy', full: 'Seal discrepancy', cat: 'Security', def: 'A seal that is missing, damaged or has a number different from the shipping papers. Treated as possible tampering until cleared.', simple: 'The seal isn\'t what the papers say.', example: 'BOL HS 3307716; doors HS 3307761.', related: ['High-security seal', 'Chain of custody'] },
  { term: 'Covert tracker', full: 'Covert tracker', cat: 'Security', def: 'A hidden GPS device placed in a trailer or load, separate from the visible telematics, to help police recover stolen freight.', simple: 'A hidden backup tracker.', example: 'The tractor unit went dark but the covert tracker kept reporting.', related: ['GPS jammer', 'Geofence'] },
  { term: 'Insider risk', full: 'Insider risk', cat: 'Security', def: 'Harm, intended or not, by people with legitimate access: employees, contractors or vendors.', simple: 'Risk from people already inside.', example: 'A contractor keeps yard access after the contract ends.', related: ['Least privilege'] },
  { term: 'Least privilege', full: 'Principle of least privilege', cat: 'Security', def: 'Giving each person only the access their job needs, and removing it when the job changes.', simple: 'Only the keys you need.', example: 'Dispatchers can view the vendor file but can\'t change bank details.', related: ['Insider risk', 'Dual approval'] },
  { term: 'Dual approval', full: 'Dual approval (two-person rule)', cat: 'Security', def: 'Two people must approve a sensitive action, such as a bank-detail change or a large payment.', simple: 'Two people sign off.', example: 'AP enters the change; the controller approves it after a callback.', related: ['Business email compromise', 'Least privilege'] },
  { term: 'Expected annual loss', full: 'Expected annual loss', cat: 'Security', def: 'Events per year multiplied by the average loss per event. Used to compare security controls with their cost.', simple: 'How much a risk costs you in a typical year.', example: '3 thefts a year × $120,000 = $360,000.', related: ['Security ROI'] },
  { term: 'Security ROI', full: 'Return on a security control', cat: 'Security', def: 'Loss prevented by a control, minus what it costs. A positive number supports the budget request.', simple: 'Does the control save more than it costs?', example: 'Prevents $240,000 a year for $60,000: net $180,000.', related: ['Expected annual loss'] },
  { term: 'Incident report', full: 'Incident report', cat: 'Security', def: 'A factual, timed record of what happened, how you know, what was done, who was told and what evidence was saved.', simple: 'The written facts of what happened.', example: '"02:44 told driver not to open doors; 02:50 security notified."', related: ['Chain of custody', 'Evidence preservation'] },
  { term: 'Evidence preservation', full: 'Evidence preservation', cat: 'Security', def: 'Keeping footage, data, messages and physical items unchanged and saved before they are overwritten, deleted or disturbed.', simple: 'Save it before it disappears.', example: 'An authorized person saves dash camera clips before they overwrite.', related: ['Chain of custody', 'Incident report'] },
  { term: 'IC3', full: 'FBI Internet Crime Complaint Center', cat: 'Security', def: 'The FBI\'s channel for reporting internet-enabled crime, including business email compromise. Companies report through their own procedure.', simple: 'Where internet fraud gets reported to the FBI.', example: 'Finance files an IC3 report after a fraudulent wire.', related: ['Business email compromise'] }
);

/* ---------- Quick reference ---------- */
Object.assign(REF, {
  secSeal: { ig: 'process', icon: 'lock', title: 'Seal check: View, Verify, Tug, Twist', items: [
    { icon: 'search', t: 'View', d: 'Seal and door hardware for damage or tampering' },
    { icon: 'file', t: 'Verify', d: 'Number matches the BOL exactly' },
    { icon: 'arrow-r', t: 'Tug', d: 'Pull: it must not come apart' },
    { icon: 'rotate', t: 'Twist', d: 'Turn: it must not unscrew' }
  ], note: 'At pickup, after any stop where the trailer was left, and at delivery. Some sources list Twist before Tug; doing all four is what matters.' },
  secSealDisc: { ig: 'table', icon: 'alert', title: 'Seal problems: what to do', head: ['Found', 'Driver does', 'Escalate to'], rows: [
    ['Number doesn\'t match, at pickup', 'Shipper corrects the BOL before leaving; photos', 'Dispatch: update the load record'],
    ['Number doesn\'t match, at delivery', 'Doors stay closed; note both numbers; photos', 'Security decides how the doors are opened'],
    ['Seal broken or missing', 'Don\'t open the doors; photos; stay with the trailer if safe', 'Security, right away'],
    ['Seal cut by an official (inspection)', 'Get the officer\'s name and the new seal number on paper', 'Dispatch and security']
  ], note: 'Never reseal over a problem. A new seal after an inspection is recorded, not hidden.' },
  secFirstHour: { ig: 'process', icon: 'zap', title: 'The first hour of a theft', items: [
    { icon: 'users', t: 'Life safety', d: 'Anyone in danger? 911 first' },
    { icon: 'phone', t: 'Escalate', d: 'Security or the on-call manager, now' },
    { icon: 'pin', t: 'Locate', d: 'Last positions, speed, direction' },
    { icon: 'truck', t: 'Describe', d: 'Units, plates, seal, cargo, value' },
    { icon: 'file', t: 'Record', d: 'A timeline of every call and data point' }
  ], note: 'Security reports to police and notifies the customer and insurer per procedure. Nobody chases or confronts.' },
  secVerify: { ig: 'table', icon: 'phone', title: 'Verify before you act', head: ['Request', 'Verify by', 'Never'], rows: [
    ['New bank details', 'Call the number in the vendor file; AP changes it with two approvals', 'Use the number or link in the request'],
    ['Driver or load details by phone', 'Call back on the number on file', 'Read details to an unverified caller'],
    ['Different truck at pickup', 'Check against dispatch; call the shipper back on a known number', 'Approve release by phone on the spot'],
    ['"IT" or "manager" needs a code or gift cards', 'Call IT or the manager on a known number', 'Share sign-in codes or buy gift cards']
  ], note: 'Who approves what is set by your company: see the Escalation Matrix.' },
  secPhish: { ig: 'table', icon: 'mail', title: 'Phishing warning signs', head: ['Sign', 'Example'], rows: [
    ['Urgency or a deadline', '"Within 1 hour or your card is cancelled"'],
    ['Lookalike sender', 'ridgeline-tire.example for ridgelinetire.example'],
    ['Asks you to sign in or for a code', '"Sign in to view the shared invoice"'],
    ['Money by a new route', 'New bank account, gift cards, crypto'],
    ['Discourages checking', '"Don\'t call, I\'m in meetings"']
  ], note: 'Clicked anyway? Report to IT right away. Fast reporting is never a mistake.' },
  secReport: { ig: 'table', icon: 'clipboard', title: 'Incident report fields', head: ['Field', 'Write'], rows: [
    ['What happened', 'Plain facts: "TR-731 not in its spot at 06:10"'],
    ['When and where', 'Times and exact location'],
    ['Who', 'Names, units and roles involved'],
    ['How you know', 'Source: call, photo, GPS, camera'],
    ['Actions and notifications', 'Each with the time'],
    ['Evidence saved', 'Photos, footage, GPS export, messages']
  ], note: 'Facts, not opinions or guesses. Write it soon after: details fade.' }
});
REF_SECTIONS.push(
  ['Cargo, seals & theft', ['secSeal', 'secSealDisc', 'secFirstHour'], 'security'],
  ['Fraud, cyber & reporting', ['secVerify', 'secPhish', 'secReport'], 'security']
);

/* ---------- Fleet board: Security view ---------- */
// Practice alerts at board time 10:00. Each type has fixed actions split into
// what the person on duty may do and what must go to the owner.
const SEC_TYPES = {
  dark: { sev: 'critical', label: 'Tracker dark', can: ['Call the driver now', 'Check the covert tracker and last known position, speed and direction'], esc: ['Security: immediately if the driver can\'t be reached'] },
  yard: { sev: 'critical', label: 'Unplanned yard exit', can: ['Check the trailer has no dispatch assignment', 'Note the time and gate'], esc: ['Security: now. They review cameras and decide on police'] },
  login: { sev: 'critical', label: 'Unusual sign-in', can: ['Don\'t use or investigate the account yourself'], esc: ['IT: now. They reset access and check the mailbox'] },
  stop: { sev: 'warning', label: 'Stop in the red zone', can: ['Call the driver and confirm the reason', 'Offer a secure lot past the red zone'], esc: ['Security if no answer or the reason doesn\'t fit'] },
  door: { sev: 'warning', label: 'Door opened in transit', can: ['Call the driver', 'Ask for a seal check (View, Verify, Tug, Twist) and photos'], esc: ['Security if the seal doesn\'t match or the driver didn\'t open it'] },
  fuel: { sev: 'warning', label: 'Fuel card pattern', can: ['Ask the driver whether they made the purchases'], esc: ['Fuel card admin: freeze or replace the card per policy'] },
  bank: { sev: 'info', label: 'Bank-change request', can: ['Don\'t reply or click; keep the email'], esc: ['Accounts payable: callback on the number on file, two approvals'] }
};
const SEC_EVENTS = [
  { id: 'SE-1041', type: 'dark', unit: 'T-226 / TR-718', time: '09:42', age: 18, detail: 'High-value load. Telematics offline 18 min, last seen 3 mi off route.' },
  { id: 'SE-1042', type: 'yard', unit: 'TR-752', time: '02:14', age: 466, detail: 'Trailer left the Joliet drop yard geofence; no dispatch assignment.', open: true },
  { id: 'SE-1043', type: 'stop', unit: 'T-241', time: '09:35', age: 25, detail: 'Electronics load stopped 22 mi from the shipper for 25 min.' },
  { id: 'SE-1044', type: 'door', unit: 'T-219 / TR-611', time: '08:51', age: 69, detail: 'Rear door sensor opened 4 min at a rest area. Driver hasn\'t reported a stop.' },
  { id: 'SE-1045', type: 'fuel', unit: 'Card for T-262', time: '07:20', age: 160, detail: 'Three purchases in 40 min at two stations 30 mi apart.' },
  { id: 'SE-1046', type: 'login', unit: 'dispatch2 mailbox', time: '06:05', age: 235, detail: 'Sign-in from another country while the user was at their desk.' },
  { id: 'SE-1047', type: 'bank', unit: 'Vendor: Ridgeline Tire Supply', time: '09:10', age: 50, detail: 'Email from a lookalike domain asking to change bank details.' }
];
const secAt = (e) => SEC_TYPES[e.type];
function secBoardHTML() {
  const crit = SEC_EVENTS.filter((e) => secAt(e).sev === 'critical').length;
  const old = SEC_EVENTS.filter((e) => secAt(e).sev === 'critical' && e.age > 30).length;
  const rank = { critical: 0, warning: 1, info: 2 };
  const list = [...SEC_EVENTS].sort((a, b) => rank[secAt(a).sev] - rank[secAt(b).sev] || a.age - b.age);
  return `<div class="fleet-board" data-sec>
    <div class="kpis stagger">
      <div class="kpi"><div class="kpi__label">${icon('shield')} Open alerts</div><div class="kpi__value">${SEC_EVENTS.length}</div><div class="kpi__delta">on the board</div></div>
      <div class="kpi kpi--critical"><div class="kpi__label">${icon('alert')} Critical</div><div class="kpi__value">${crit}</div><div class="kpi__delta down">escalate now</div></div>
      <div class="kpi"><div class="kpi__label">${icon('clock')} Critical over 30 min</div><div class="kpi__value">${old}</div><div class="kpi__delta ${old ? 'down' : ''}">should already be with the owner</div></div>
      <div class="kpi"><div class="kpi__label">${icon('flag')} Warnings</div><div class="kpi__value">${SEC_EVENTS.filter((e) => secAt(e).sev === 'warning').length}</div><div class="kpi__delta">check with the driver first</div></div>
    </div>
    <p class="small muted mb-2">Board time: Tuesday 10:00. Sorted by severity. Open an alert to see what you may do and what to escalate.</p>
    <div class="table-wrap fleet-table-wrap"><table class="table fleet-table"><caption class="sr-only">Security alerts — select a row for details</caption><thead><tr>
      <th scope="col">Alert</th><th scope="col">Type</th><th scope="col">Unit or account</th><th scope="col">Time</th><th scope="col">Severity</th></tr></thead>
      <tbody>${list.map((e) => { const t = secAt(e);
        return `<tr tabindex="0" data-sec-ev="${e.id}"><td><span class="unit">${e.id}</span></td><td>${esc(t.label)}</td><td>${esc(e.unit)}</td><td class="mono xs">${e.time} · ${e.age} min ago</td><td><span class="badge badge--${t.sev}">${t.sev === 'critical' ? 'Critical' : t.sev === 'warning' ? 'Warning' : 'Info'}</span></td></tr>`; }).join('')}</tbody></table></div></div>`;
}
function mountSec(el) {
  const open = (id) => {
    const e = SEC_EVENTS.find((x) => x.id === id); if (!e) return; const t = secAt(e);
    const li = (xs) => xs.map((x) => `<li>${esc(x)}</li>`).join('');
    openModal({
      title: `<span class="mono">${e.id}</span> <span class="muted" style="font-weight:400;font-size:var(--fs-md)">${esc(t.label)}</span>`, size: 'modal--lg',
      body: `<p>${esc(e.detail)}</p><p class="small muted">${esc(e.unit)} · ${e.time} (${e.age} min ago)</p>
        <div class="grid grid--2 mt-4" style="gap:var(--sp-6)"><div class="verdict verdict--good">${icon('check-circle')}<div><strong>You can do</strong><ul>${li(t.can)}</ul></div></div>
        <div class="verdict verdict--${t.sev === 'critical' ? 'bad' : 'warn'}">${icon('alert')}<div><strong>Escalate, don't decide</strong><ul>${li(t.esc)}</ul></div></div></div>
        <p class="small muted mt-4">Practice data. Who owns each step at your company is in the <a href="#/escalations" data-close>Escalation Matrix</a>.</p>`,
      foot: '<button class="btn btn--primary" data-close>Done</button>'
    });
  };
  el.addEventListener('click', (ev) => { const r = ev.target.closest('[data-sec-ev]'); if (r) open(r.dataset.secEv); });
  el.addEventListener('keydown', (ev) => { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches('tr[data-sec-ev]')) { ev.preventDefault(); open(ev.target.dataset.secEv); } });
}
