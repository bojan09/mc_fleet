/* ===========================================================================
   AUDIT: SECURITY EXPERT (December 2026 accuracy, clarity and depth pass)
   Runs after the lesson depth module and the audit helpers.
   - Depth: every Security Expert lesson not already deepened gets a "why it
     matters" section, a plain explanation of the core idea, a worked example
     (numbers, a dialog or a weak-versus-strong comparison), a common
     confusion cleared up, two or three new exercises and two new checks.
   - Repairs: short explanations rewritten, multi-selects given real wrong
     options, two-way sorts given a third category.
   - Fixes: two knowledge checks reworded (an option that was also true, and
     two near-identical wrong options); positions kept.
   Companies, people, units, amounts and domains are invented for training.
   Real laws and standards cited: 18 U.S.C. 659, the FCRA, Illinois BIPA,
   New York Civil Rights Law 52-c, NIST CSF 2.0, TAPA FSR/TSR 2023, CTPAT.
   =========================================================================== */

repairExercise('secexpert.m1.l1', 'Rate each situation.', {
  categories: ['Low', 'Medium', 'High'],
  why: {
    'Empty trailer parked': 'Nothing to steal inside, a fenced and gated site, and only a short wait: both scales score low.',
    'Loaded electronics trailer': 'Easy-to-resell freight, an open yard and a long holiday weekend: the likelihood and the impact are both high.',
    'Load of building insulation': 'Cheap, bulky freight that is hard to resell, moving in daylight with one stop: little reason for thieves to target it.',
    'Pharmaceutical load': 'Valuable, often-targeted freight with a driver who has never run the lane: both scales go up.'
  },
  addItems: [
    { text: 'Load of tires worth $60,000 parked one night at an approved secure lot', answer: 'Medium', why: 'Tires are a common theft target, but one night at a secure lot keeps the likelihood moderate.' },
    { text: 'Snack foods dropped for 6 hours on a weekday at a customer\'s fenced yard', answer: 'Medium', why: 'Food and beverage is often stolen, but a short drop at a fenced yard limits the chance.' }
  ]
});

/* ---------- M1 L3 Vetting (already deepened): repairs only ---------- */
repairExercise('secexpert.m1.l3', 'Sort each finding.', { why: {
  'Phone in the email': 'A valid company record with different contact details is the classic sign that someone is using that carrier\'s identity.',
  'Authority granted 5 weeks ago': 'New authority isn\'t proof of fraud, but there is no track record yet, so check more before trusting it.',
  'Ten-year carrier': 'Every check passed: details match the record and the insurer confirmed coverage, so normal booking goes ahead.',
  'Contact email changed': 'Identity hijacks often begin by changing the contact details on the FMCSA record, so verify through older known contacts.',
  'Lookalike domain': 'One swapped letter can fool a quick glance; compare it letter by letter with the domain on record before replying.'
} });
repairExercise('secexpert.m1.l3', 'A new carrier sends a PDF insurance certificate.', { why: {
  'Call the agent listed': 'A number you find yourself reaches the real agent, who can confirm the policy is active and covers this carrier.',
  'Check the PDF looks': 'A certificate PDF is easy to edit or copy, so a professional look proves nothing about the policy.',
  'Call the number printed': 'If the certificate is forged, the number printed on it may ring the fraudster, who will happily "confirm" it.',
  'Ask the carrier to confirm': 'The carrier confirming its own certificate is not an independent check; a fraudster would simply say yes.'
} });
repairExercise('secexpert.m1.l3', 'A new repair vendor will hold your loaded trailers overnight.', {
  why: {
    'The business is real': 'Look it up from sources you choose, not from the vendor\'s own message, to be sure it exists at that address.',
    'Secure parking': 'Your loaded trailers sit there overnight, so fences, lights and cameras protect your freight directly.',
    'How they release units': 'Releasing a unit to whoever knows the unit number is a common theft route; agree a named driver with ID or a release code.',
    'How many social media followers': 'Followers can be bought and say nothing about fences, release rules or insurance.'
  },
  addOptions: [
    { text: 'Whether they quote the lowest hourly rate in the area', correct: false, why: 'Price matters to purchasing, but a cheap rate says nothing about whether your loaded trailers are safe there.' },
    { text: 'Whether one of their managers knows someone at your company', correct: false, why: 'A personal connection isn\'t verification; impostors often claim one, and the checks still need doing.' }
  ]
});

fixCheck('secexpert.m2.l2', 2, 'A load moving from Texas to Ohio', {
  t: 'scenario',
  q: 'A load of TVs was stolen and will probably be resold. Police have the report. Why also alert a reporting network such as CargoNet?',
  o: ['Others can watch for the load and spot patterns', 'It replaces the police report for the insurer', 'Networks send their own teams to get trailers back', 'It is a legal requirement within 24 hours'],
  a: 0,
  e: 'Reporting networks share theft alerts so carriers, shippers and police can watch for the load, and they collect pattern data across the industry. They don\'t replace the police report, they don\'t recover trailers themselves, and reporting to them is good practice, not a legal deadline.'
});

/* ---------- M3 L1 Procedures, Contacts and Drills (already deepened): repairs ---------- */
repairExercise('secexpert.m3.l1', 'Is each procedure step usable at 3 a.m.?', {
  categories: ['Usable', 'Needs rewriting', 'Belongs elsewhere'],
  why: {
    'Call the driver; if no answer': 'It says what to do, how long to wait and what comes next, so a night agent can follow it.',
    'Escalate as appropriate': 'It names neither who to escalate to nor when, so the agent has to guess at the worst moment.',
    'Contact Mike if anything': 'One named person with no backup and no clear trigger; if Mike is asleep or has left, the step fails.',
    'Save camera footage for the yard gate': 'It names the camera and the exact time window, so anyone can do it correctly.',
    'Use common sense about police': 'No trigger and no time limit: two agents would call police at very different times.'
  },
  addItems: [
    { text: 'Background: why cargo theft matters to the company', answer: 'Belongs elsewhere', why: 'Useful in training, but at 3 a.m. the agent needs actions, not background reading.' },
    { text: 'The company\'s values statement on safety', answer: 'Belongs elsewhere', why: 'It belongs in policy or onboarding; it tells the agent nothing to do in an incident.' }
  ]
});
repairExercise('secexpert.m3.l1', 'Which kind of exercise is each?', {
  categories: ['Tabletop', 'Live drill', 'Training (not an exercise)'],
  why: {
    'The team talks through': 'The team only discusses what it would do; nothing is done for real, which is what makes it a tabletop.',
    'At 02:00 the night agent calls': 'A real call to the real number tests whether the step works at night: a live drill.',
    'The team practices saving camera': 'Doing the actual task on the real system is a live drill of that step.',
    'A facilitator reads a cargo-fraud': 'A scenario read out in stages and discussed is the classic tabletop format.'
  },
  addItems: [
    { text: 'New agents watch a 20-minute video on the theft procedure', answer: 'Training (not an exercise)', why: 'It teaches the procedure but tests nothing; record it as training, then exercise it later.' },
    { text: 'A short quiz on the contact tree during onboarding', answer: 'Training (not an exercise)', why: 'A quiz checks knowledge, not whether the steps and numbers work in practice.' }
  ]
});

repairExercise('secexpert.m3.l2', 'Sort each metric.', {
  categories: ['Leading', 'Lagging', 'Not a useful measure'],
  addItems: [
    { text: 'Number of security cameras bought this year', answer: 'Not a useful measure', why: 'It counts spending, not whether the cameras work, are watched or reduce losses.' },
    { text: 'Pages in the security policy manual', answer: 'Not a useful measure', why: 'A longer manual says nothing about whether anyone follows it.' }
  ]
});

repairExercise('secexpert.m4.l1', 'Which control area does each requirement belong to?', {
  why: {
    'Fenced, lit yard': 'Fences, lighting and gates protect the site itself, which is physical security.',
    'Background screening': 'Checking the people who hold sensitive jobs is personnel security, part of People.',
    'Seal logs at pickup': 'A record made at each step shows the procedure was followed, so it sits under procedures and records.',
    'Security awareness training records': 'Training is about the people doing the work; the records prove who was trained and when.'
  },
  addItems: [
    { text: 'Kingpin locks on parked high-value trailers', answer: 'Physical security', why: 'A lock that stops a thief hooking up the trailer protects the asset physically.' },
    { text: 'Incident reports filed and reviewed after each event', answer: 'Procedures and records', why: 'A written report and review show the incident process runs and leads to change.' }
  ]
});

repairExercise('secexpert.m4.l2', 'Match each control to a function.', {
  why: {
    'Two-step sign-in': 'A second step stops someone with a stolen password getting in, so it protects before an attack.',
    'Alerts on unusual sign-ins': 'Alerts tell you an attack may be under way, which is the job of Detect.',
    'Restoring from offline backups': 'Restoring gets systems and data back after an attack, the core of Recover.'
  },
  addItems: [
    { text: 'Removing accounts of staff who have left', answer: 'Protect', why: 'Old accounts are doors an attacker can use; closing them prevents access.' },
    { text: 'A warning when many files are renamed in minutes', answer: 'Detect', why: 'Mass renaming is a sign of ransomware at work, so the alert detects it early.' },
    { text: 'Running dispatch from the printed board until the TMS is back', answer: 'Recover', why: 'Keeping the business running and returning to normal operations is part of recovery.' }
  ]
});

repairExercise('secexpert.m4.l3', 'Which findings need action?', {
  why: {
    'Tow company with a shared login': 'Nobody can tell which tow driver used it, and it probably shows the whole fleet, not only units being recovered.',
    'Former IT provider': 'A remote tool left after the contract is an open door nobody watches; remove access when work ends.',
    'Current repair vendor': 'Named, limited to contracted hours and tied to current work: this is how vendor access should look.',
    'Factoring company contract': 'Without a breach-notice clause you may not hear of a breach of your invoice and customer data; add security terms.'
  },
  addOptions: [
    { text: 'Telematics vendor\'s named support accounts with two-step sign-in, reviewed last quarter', correct: false, why: 'Named, protected and recently reviewed: the vendor access rules are already met here.' },
    { text: 'Tow company that sees a unit\'s location only during an active recovery job', correct: false, why: 'Access limited to the job and the time it needs is least privilege working.' }
  ]
});

repairExercise('secexpert.m4.l4', 'Which group needs this training most?', {
  why: {
    'Verifying bank detail changes': 'Accounts payable sends the money, so a fake bank change succeeds or fails at their desk.',
    'Red zone and safe parking': 'Drivers decide where to stop, and thieves target trucks parked near pickup.',
    'Matching releases to drivers': 'Gate staff are the last check before a unit leaves the yard, so they must match release, ID and trailer.'
  },
  addItems: [
    { text: 'Spotting a fictitious pickup at the gate', answer: 'Gate staff', why: 'A fake driver with a real-looking release is stopped, or not, at the gate.' },
    { text: 'Using the duress word on check calls', answer: 'Drivers', why: 'Only the driver can say it, so drivers must know it and when to use it.' },
    { text: 'Calling back on the number on file before paying a new account', answer: 'Accounts payable', why: 'The callback before payment is the control that stops most payment redirects.' }
  ]
});

repairExercise('secexpert.m5.l1', 'Which crisis role handles each task?', {
  why: {
    'Move dispatch to the backup site': 'Operations keeps freight moving and drivers safe, so switching dispatch is its job.',
    'Statement to customers and media': 'Communications gives one consistent voice, so customers and media hear the same facts.',
    'Support for staff affected': 'HR looks after people and families, including pay, leave and support after the event.'
  },
  addItems: [
    { text: 'Text drivers where to fuel and park while the terminal is closed', answer: 'Operations', why: 'Routing and parking drivers is part of keeping operations running safely.' },
    { text: 'Call families of staff who were hurt', answer: 'HR', why: 'Contact with families needs care and accurate records, which HR owns.' },
    { text: 'Post the holding statement on the company website', answer: 'Communications', why: 'Public statements come from one owner so they stay consistent.' }
  ]
});

fixCheck('secexpert.m5.l2', 1, 'An investigation needs to interview an employee', {
  t: 'scenario',
  q: 'An investigation needs to interview an employee about missing parts. Who usually does it?',
  o: ['HR or a trained investigator, with a witness', 'The coordinator who first found the shortage', 'The employee\'s direct supervisor, alone', 'A coworker the employee trusts and talks to'],
  a: 0,
  e: 'HR or trained investigators lead interviews, usually with a second person present and notes kept, and with legal involved. The coordinator who found it and a trusted coworker are witnesses, not neutral interviewers, and a supervisor alone has no witness and may not be neutral.'
});

repairExercise('secexpert.m5.l3', 'Does it need legal or HR review first?', {
  categories: ['Review first', 'Routine', 'Don\'t do it'],
  why: {
    'Adding driver-facing cameras': 'It starts new monitoring of people, which raises notice and privacy rules that legal and HR must check.',
    'Replacing a broken yard camera': 'Same camera, same place, same purpose: an existing control kept working, nothing new about people.',
    'Starting fingerprint access': 'Fingerprints are biometrics, and some states require specific written consent before collecting them.',
    'Quarterly access review': 'Reviewing who has access is a normal control that collects nothing new about anyone.'
  },
  addItems: [
    { text: 'A camera in the drivers\' restroom to stop thefts', answer: 'Don\'t do it', why: 'Cameras don\'t go in private areas such as restrooms, whatever the reason.' },
    { text: 'A background check on a candidate without telling them', answer: 'Don\'t do it', why: 'The FCRA requires a written disclosure and written permission before a screening company\'s check.' }
  ]
});

repairExercise('secexpert.m5.l4', '4 fuel theft events a year', { why: {
  '$10,500': 'Three prevented events save 3 × $6,500 = $19,500; minus the $9,000 cost leaves $10,500 a year.',
  '$26,000': 'That is the whole current loss (4 × $6,500), not the benefit after paying for the caps.',
  '−$2,500': 'That counts only one prevented theft ($6,500 − $9,000); the caps are expected to stop three.'
} });
