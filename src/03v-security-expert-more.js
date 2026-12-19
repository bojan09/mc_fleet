/* ---------------------------------------------------------------------------
   CONTENT — SECURITY EXPERT, modules 4–5: standards, cyber and third
   parties; crisis, investigations and governance. Sources (public, general):
   TAPA FSR and TSR standards; CBP CTPAT minimum security criteria; NIST
   Cybersecurity Framework 2.0 functions; Fair Credit Reporting Act
   (background checks). Laws vary by state and country; lessons point to
   legal and HR for specifics. People and amounts are fictional.
   --------------------------------------------------------------------------- */
SECURITY_EXP.modules.push(
  {
    id: 'm4', title: 'Standards, Cyber and Third Parties', summary: 'TAPA and CTPAT, cyber risk, vendor access and security training.',
    lessons: [
      {
        id: 'l1', title: 'TAPA and CTPAT in Practice', minutes: 15,
        objectives: ['Explain what TAPA and CTPAT are and who asks for them', 'Map their requirements to your own controls', 'Prepare for an audit or validation'],
        body: [
          `Customers, especially shippers of high-value or imported goods, increasingly ask carriers to meet recognized security standards. Two common ones:`,
          { table: { head: ['', 'TAPA', 'CTPAT'], rows: [
            ['Who', 'Transported Asset Protection Association, an industry body', 'U.S. Customs and Border Protection (CBP), a voluntary government program'],
            ['Focus', 'Protecting high-value goods in facilities (FSR, Facility Security Requirements) and trucking (TSR, Trucking Security Requirements)', 'Supply chain security for goods entering the U.S.'],
            ['Levels', 'FSR A, B, C and TSR 1, 2, 3; A and 1 are the strictest, C and 3 the entry levels (C and 3 can be self-certified)', 'Minimum security criteria by business type'],
            ['Proof', 'Audits and certification', 'Application, security profile, validation by CBP'],
            ['Benefit', 'Access to customers who require it', 'Fewer inspections, faster border processing for members']
          ] } },
          { h: 'Mapping to your controls' },
          `Both cover similar ground: risk assessment, physical security, access control, personnel screening, seals, procedures, training, and incident reporting. Map each requirement to an existing control, find the gaps, and fix them with an owner and a date.`,
          { h: 'Audit readiness' },
          { ul: ['Written procedures that match what people actually do', 'Records: training, seal logs, access reviews, incident reports', 'Evidence of review and improvement after incidents', 'Staff who can explain their part'] },
          { compare: {
            yes: { title: 'Security lead does', items: ['Gap analysis against the standard', 'Owners and dates for each gap', 'Audit evidence and preparation'] },
            no: { title: 'Escalate, don\'t decide alone', items: ['Committing to a certification (executive)', 'Investments to close gaps (finance)', 'Customer contract clauses (legal, sales)'] }
          } }
        ],
        example: { title: 'Procedures on paper only', text: 'A carrier\'s written procedure required seal checks at every stop, but drivers had never been trained on it. A customer audit found no seal logs. The carrier trained drivers, added seal fields to the driver app, and passed the re-audit three months later with real records.' },
        practical: { title: 'Map the requirement', exercise: { type: 'classify', prompt: 'Which control area does each requirement belong to?', categories: ['Physical security', 'People', 'Procedures and records'], items: [
          { text: 'Fenced, lit yard with controlled gates', answer: 'Physical security', why: 'Fences, lights and gates protect the site.' },
          { text: 'Background screening for staff in sensitive roles', answer: 'People', why: 'Screening is personnel security.' },
          { text: 'Seal logs at pickup, stops and delivery', answer: 'Procedures and records', why: 'Seal logs are a documented practice.' },
          { text: 'Security awareness training records', answer: 'People', why: 'Training records belong to the people area.' }
        ] } },
        check: [
          { t: 'mc', q: 'Who runs CTPAT?', o: ['A cargo insurance company', 'U.S. Customs and Border Protection', 'A national trucking association', 'A group of trailer manufacturers'], a: 1, e: 'CTPAT is a CBP program.' },
          { t: 'mc', q: 'What does TAPA TSR cover?', o: ['Tire and wheel safety standards', 'Security requirements for trucking', 'Fuel efficiency targets for fleets', 'Driver pay and working conditions'], a: 1, e: 'TSR = Trucking Security Requirements.' },
          { t: 'tf', q: 'For an audit, written procedures must match what people actually do.', a: true, e: 'Auditors check practice and records, not just documents.' }
        ],
        takeaways: ['TAPA (industry) and CTPAT (CBP) are common customer requirements.', 'Map requirements to controls; fix gaps with owners and dates.', 'Evidence and real practice pass audits.'],
        tips: ['Keep a requirement-to-control matrix.', 'Run an internal audit before the real one.'],
        mistakes: ['Writing procedures nobody follows.', 'No records to show the controls work.']
      },
      {
        id: 'l2', title: 'Cyber Risk for Fleets', minutes: 15,
        objectives: ['Identify the cyber risks specific to fleets', 'Use a framework to organize cyber controls', 'Prepare to keep moving freight during a cyber incident'],
        body: [
          `Fleets depend on email, the TMS, ELDs and telematics, fuel cards, payroll and banking. A ransomware attack or a stolen login can stop dispatch, billing and payroll at the same time.`,
          { table: { head: ['Risk', 'Example'], rows: [
            ['Ransomware', 'Systems encrypted; dispatch and billing stop'],
            ['Email compromise', 'Payments redirected; load details stolen'],
            ['Account takeover', 'A TMS or load board login used to steal loads'],
            ['Third-party breach', 'A vendor\'s system holding your data is hacked'],
            ['Telematics misuse', 'Unauthorized access to vehicle locations']
          ] } },
          { h: 'A framework helps' },
          `The NIST Cybersecurity Framework (CSF 2.0, published in 2024 by the U.S. National Institute of Standards and Technology) groups controls into six functions: **Govern, Identify, Protect, Detect, Respond, Recover**. Use it to see what you have and what's missing, with IT.`,
          { h: 'Basics that matter most' },
          { ul: ['Two-step sign-in on email, TMS, banking and remote access', 'Regular backups, with at least one copy offline, tested by restoring', 'Prompt updates and removing old accounts', 'Least privilege access', 'An incident response plan, including manual dispatch and billing workarounds'] },
          { compare: {
            yes: { title: 'Security lead does', items: ['Joint risk review with IT', 'Manual fallback procedures for operations', 'Tabletop exercises'] },
            no: { title: 'Escalate, don\'t decide alone', items: ['Paying a ransom (executive, legal, law enforcement advice)', 'Breach notifications (legal)', 'Cyber insurance (executive, broker)'] }
          } }
        ],
        example: { title: 'Dispatch on paper', text: 'Ransomware encrypts a fleet\'s TMS at 04:00. Because the fleet had practiced, dispatch switches to the printed board from the previous night\'s export and calls drivers from a printed phone list. Loads keep moving while IT restores from offline backups. Billing is delayed three days, but no freight is lost.' },
        practical: { title: 'Which NIST function?', exercise: { type: 'classify', prompt: 'Match each control to a function.', categories: ['Protect', 'Detect', 'Recover'], items: [
          { text: 'Two-step sign-in on the TMS', answer: 'Protect', why: 'It protects by preventing access.' },
          { text: 'Alerts on unusual sign-ins', answer: 'Detect', why: 'Alerts detect attacks in progress.' },
          { text: 'Restoring from offline backups', answer: 'Recover', why: 'Backups recover systems after an attack.' }
        ] } },
        check: [
          { t: 'mc', q: 'Which control best limits ransomware damage?', o: ['Longer passwords only', 'Tested offline backups', 'A bigger email inbox', 'More printers'], a: 1, e: 'Offline backups let you restore without paying.' },
          { t: 'mc', q: 'Which are NIST CSF 2.0 functions?', o: ['Plan, Do, Check, Act, Review, Improve', 'Govern, Identify, Protect, Detect, Respond, Recover', 'Assess, Build, Test, Deploy, Monitor', 'Prevent, Deter, Delay, Deny, Defend'], a: 1, e: 'The six CSF 2.0 functions.' },
          { t: 'tf', q: 'Operations should have manual workarounds for a TMS outage.', a: true, e: 'Freight keeps moving while IT restores.' }
        ],
        takeaways: ['Fleets face ransomware, email compromise, account takeover and vendor breaches.', 'Use NIST CSF to organize controls with IT.', 'Two-step sign-in, offline backups, updates, least privilege.', 'Practice manual operations.'],
        tips: ['Print an emergency driver contact list monthly.', 'Run a yearly tabletop exercise with IT and dispatch.'],
        mistakes: ['Backups that were never tested.', 'No plan for dispatch without the TMS.']
      },
      {
        id: 'l3', title: 'Vendor and Third-Party Access', minutes: 14,
        objectives: ['Inventory which outside parties have access to systems, sites and data', 'Set access rules and contract terms for vendors', 'Review and remove vendor access'],
        body: [
          `Shops, tow companies, IT providers, telematics vendors, brokers and contractors all get some access: to yards, keys, systems or data. Each one extends your attack surface.`,
          { h: 'Inventory' },
          { table: { head: ['Vendor', 'Access', 'Owner'], rows: [
            ['Mobile repair vendor', 'Yard after hours, keys', 'Maintenance manager'],
            ['Telematics provider', 'Vehicle location and driver data', 'Operations / IT'],
            ['IT support company', 'Remote access to systems', 'IT'],
            ['Tow company', 'Unit locations during recovery', 'Maintenance / dispatch'],
            ['Factoring company', 'Invoices and customer data', 'Finance']
          ] } },
          { h: 'Rules' },
          { ul: ['Give the minimum access, for the time needed.', 'Named accounts for vendor staff, not shared logins.', 'Security terms in contracts: confidentiality, breach notice, data return, background checks where needed.', 'Review vendor access quarterly; remove it when work ends.'] },
          { compare: {
            yes: { title: 'Security lead does', items: ['Maintain the vendor access inventory', 'Quarterly access reviews', 'Security requirements for contracts'] },
            no: { title: 'Escalate, don\'t decide alone', items: ['Contract terms (legal, purchasing)', 'Vendors with major breaches (executive)', 'Removing a key vendor (operations, executive)'] }
          } }
        ],
        example: { title: 'The old IT provider', text: 'Two years after switching IT providers, a review finds the old provider\'s remote access tool still installed and active on three servers. Nobody owned the offboarding. The tool is removed, and vendor offboarding becomes a checklist item with a named owner.' },
        practical: { title: 'Fix the access', exercise: { type: 'multi', prompt: 'Which findings need action? Select all that apply.', options: [
          { text: 'Tow company with a shared login to the telematics map', correct: true, why: 'Shared and probably broader than needed.' },
          { text: 'Former IT provider\'s remote tool still installed', correct: true, why: 'Remove access when work ends.' },
          { text: 'Current repair vendor with a named yard badge valid during contracted hours', correct: false, why: 'The access is appropriate, so no action is needed.' },
          { text: 'Factoring company contract without a breach-notice clause', correct: true, why: 'Add security terms so they must tell you about breaches.' },
          { text: 'Payroll access removed the day an employee left', correct: false, why: 'Access was removed on time, so no action is needed.' }
        ] } },
        check: [
          { t: 'mc', q: 'What should vendor access be based on?', o: ['Whatever the vendor asks for', 'The minimum needed, for the time needed', 'Full admin rights for simplicity', 'The vendor\'s size'], a: 1, e: 'Least privilege applies to vendors too.' },
          { t: 'mc', q: 'Which contract term helps after a vendor breach?', o: ['A breach-notice clause', 'A longer payment term', 'A discount', 'Free training'], a: 0, e: 'You need to know quickly.' },
          { t: 'tf', q: 'Vendor access should be removed when the work ends.', a: true, e: 'Old access is a common entry point.' }
        ],
        takeaways: ['Inventory every vendor\'s access and its owner.', 'Minimum access, named accounts, security contract terms.', 'Review quarterly; offboard vendors too.'],
        tips: ['Add vendor offboarding to the contract end checklist.', 'Ask vendors how they protect your data.'],
        mistakes: ['Shared vendor logins.', 'Access that outlives the contract.']
      },
      {
        id: 'l4', title: 'Security Training and Awareness Programs', minutes: 13,
        objectives: ['Design training by role and risk', 'Measure whether training changes behavior', 'Keep awareness going between formal training'],
        body: [
          `Training works when it fits the job, is short and practical, and is measured by behavior, not attendance.`,
          { table: { head: ['Role', 'Focus'], rows: [
            ['Drivers', 'Red zone, parking, seals, duress, reporting'],
            ['Dispatch and coordinators', 'Verification, social engineering, monitoring, escalation'],
            ['Accounts payable', 'Payment fraud, bank changes'],
            ['Yard and gate', 'Gate checks, visitors, keys'],
            ['Managers', 'Incident response, insider risk, reporting culture']
          ] } },
          { h: 'Measure behavior' },
          { ul: ['Phishing simulation report rates (reports matter more than clicks)', 'Seal log completion', 'Verification callbacks done on test calls', 'Time from incident to report'] },
          { h: 'Keep it going' },
          `Short monthly reminders, real (anonymized) cases, and recognizing people who report give better results than one long annual course.`,
          { compare: {
            yes: { title: 'Security lead does', items: ['Role-based training plans', 'Behavior measures', 'Monthly awareness content'] },
            no: { title: 'Escalate, don\'t decide alone', items: ['Mandatory training policy (HR, executive)', 'Consequences for repeated failures (HR)', 'Training budget (finance)'] }
          } }
        ],
        example: { title: 'Rewarding reports', text: 'A fleet\'s phishing tests showed 18% clicking and 5% reporting. It stopped publishing "who clicked" lists and started thanking people who reported. Within a year, clicks dropped to 6% and reports rose to 45%: more people catching attacks early.' },
        practical: { title: 'Right training', exercise: { type: 'classify', prompt: 'Which group needs this training most?', categories: ['Drivers', 'Accounts payable', 'Gate staff'], items: [
          { text: 'Verifying bank detail changes', answer: 'Accounts payable', why: 'Accounts payable pays vendors, so they verify bank changes.' },
          { text: 'Red zone and safe parking', answer: 'Drivers', why: 'Drivers face these risks on the road.' },
          { text: 'Matching releases to drivers and trailers', answer: 'Gate staff', why: 'Gate staff do these checks.' }
        ] } },
        check: [
          { t: 'mc', q: 'Which measure best shows training works?', o: ['Attendance numbers for each course', 'Behavior, such as reporting rates and seal logs', 'The length of the training course', 'Scores on a quiz taken the same day'], a: 1, e: 'Measure what people do.' },
          { t: 'mc', q: 'In phishing tests, which number matters most?', o: ['How many people clicked', 'How many people reported', 'How many emails were sent', 'The subject line'], a: 1, e: 'Reports catch real attacks.' },
          { t: 'tf', q: 'Short, regular reminders work better than one long annual course.', a: true, e: 'Spacing and relevance help retention.' }
        ],
        takeaways: ['Train by role and risk.', 'Measure behavior, especially reporting.', 'Keep awareness going monthly; recognize reporters.'],
        tips: ['Use your own anonymized incidents as examples.', 'Test verification with friendly mystery calls.'],
        mistakes: ['Shaming people who click.', 'Counting attendance as success.']
      }
    ]
  },
  {
    id: 'm5', title: 'Crisis, Investigations and Governance', summary: 'Crisis management, investigations, legal and privacy limits, and security budgets.',
    lessons: [
      {
        id: 'l1', title: 'Crisis Management and Business Continuity', minutes: 15,
        objectives: ['Set up a crisis team with clear roles', 'Plan to keep critical operations running', 'Communicate during a crisis'],
        body: [
          `A crisis is an event that threatens people, operations or the company's reputation beyond what normal procedures handle: a major crash, a large theft, a cyber attack, a terminal fire, a severe storm.`,
          { h: 'Crisis team' },
          { table: { head: ['Role', 'Responsibility'], rows: [
            ['Crisis lead', 'Decisions and priorities'],
            ['Operations', 'Keep freight moving, drivers safe'],
            ['Safety / security', 'Incident response, police, evidence'],
            ['IT', 'Systems and data'],
            ['Communications', 'Staff, customers, media'],
            ['HR', 'People, families, support'],
            ['Legal / finance', 'Obligations, insurance, money']
          ] } },
          { h: 'Continuity' },
          { ul: ['List critical processes: dispatch, driver communication, billing, payroll.', 'For each, define how long it can stop and the fallback (manual board, phone tree, backup site).', 'Keep contact lists and plans available offline.', 'Exercise the plan yearly.'] },
          { h: 'Communication' },
          `Communicate early and factually, with one spokesperson. Staff and drivers hear first, from the company, not the news. Don't speculate about causes or blame.`,
          { compare: {
            yes: { title: 'Security lead does', items: ['Maintain the plan and contacts', 'Run exercises', 'Coordinate response'] },
            no: { title: 'Escalate, don\'t decide alone', items: ['Declaring a crisis (executive)', 'Media statements (communications, executive)', 'Legal notices (legal)'] }
          } }
        ],
        example: { title: 'The terminal fire', text: 'A fire closes a terminal at 02:00. The crisis lead activates the plan: operations moves dispatch to a second terminal using the offline contact list, HR contacts staff, communications tells customers by 07:00, and the insurer is notified. Freight is delayed a day, not a week.' },
        practical: { title: 'Who does it?', exercise: { type: 'classify', prompt: 'Which crisis role handles each task?', categories: ['Operations', 'Communications', 'HR'], items: [
          { text: 'Move dispatch to the backup site', answer: 'Operations', why: 'Operations keeps freight moving.' },
          { text: 'Statement to customers and media', answer: 'Communications', why: 'Communications gives one voice.' },
          { text: 'Support for staff affected', answer: 'HR', why: 'HR supports the people affected.' }
        ] } },
        check: [
          { t: 'mc', q: 'Who should speak to the media during a crisis?', o: ['Any employee asked', 'One designated spokesperson', 'Drivers at the scene', 'Nobody, ever'], a: 1, e: 'One voice, factual.' },
          { t: 'mc', q: 'Where should crisis contact lists be kept?', o: ['Only in the email system', 'Available offline as well', 'In one person\'s head', 'On a sticky note'], a: 1, e: 'Systems may be down.' },
          { t: 'tf', q: 'A continuity plan should be exercised regularly.', a: true, e: 'Practice finds gaps.' }
        ],
        takeaways: ['A crisis team with clear roles.', 'Critical processes with fallbacks, plans offline.', 'Communicate early, factually, with one voice.'],
        tips: ['Keep a printed crisis card in each terminal.', 'Update contacts quarterly.'],
        mistakes: ['Plans stored only on the systems that fail.', 'Several people talking to the media.']
      },
      {
        id: 'l2', title: 'Investigations and the Evidence Chain', minutes: 15,
        objectives: ['Plan an internal investigation fairly', 'Preserve evidence and its chain of custody', 'Know when to involve HR, legal and police'],
        body: [
          `When an incident may involve wrongdoing (a theft with inside help, fraud, misconduct), the company may investigate. A sloppy investigation can harm innocent people, destroy evidence and create legal risk.`,
          { h: 'Plan' },
          { ul: ['Define the question: what happened, and who was involved?', 'Decide who investigates: trained staff, HR, legal or outside investigators.', 'Keep it confidential and need-to-know.', 'Presume nothing; follow the facts.'] },
          { h: 'Evidence and chain of custody' },
          `Collect evidence in a way that shows it hasn't been changed: who collected it, when, from where, and where it has been since. Preserve originals (emails, GPS data, video, documents); work on copies. Legal may need to issue a hold so nothing is deleted.`,
          { h: 'Interviews' },
          `Interviews are usually done by HR or trained investigators, often with two people present, and documented. Never threaten or make promises.`,
          { compare: {
            yes: { title: 'Security lead does', items: ['Scope and plan the investigation', 'Preserve evidence with custody records', 'Report facts to decision makers'] },
            no: { title: 'Escalate, don\'t decide alone', items: ['Interviews and discipline (HR)', 'Legal holds and privilege (legal)', 'Police referral (legal, executive)'] }
          } }
        ],
        example: { title: 'The overwritten video', text: 'After a yard theft, a manager reviewed camera footage on the recorder and exported the clip to his phone. Thirty days later the recorder overwrote the original. In court, the defense challenged the phone copy. The fleet now exports originals the same day, logs who exported them, and stores them securely.' },
        practical: { title: 'Preserve it', exercise: { type: 'order', prompt: 'Order the evidence steps.', items: ['Secure the original (video, data, documents)', 'Record who collected it, when and where', 'Make working copies', 'Store originals securely with access logged', 'Hand over to legal or police per procedure'] } },
        check: [
          { t: 'mc', q: 'What is chain of custody?', o: ['A list of suspects kept by security', 'A record showing who handled evidence, when and where', 'A type of high-security trailer seal', 'The form police use for a theft report'], a: 1, e: 'It proves evidence wasn\'t changed.' },
          { t: 'mc', q: 'Who usually conducts employee interviews?', o: ['Any available manager', 'HR or trained investigators', 'Coworkers of the person', 'The affected customer'], a: 1, e: 'Trained people, documented.' },
          { t: 'tf', q: 'Investigators should work on copies and preserve originals.', a: true, e: 'Originals stay unchanged.' }
        ],
        takeaways: ['Plan, keep it confidential, follow the facts.', 'Preserve originals with chain of custody.', 'HR and legal lead interviews and holds.'],
        tips: ['Know how long each camera system keeps footage.', 'Use a standard evidence log.'],
        mistakes: ['Copying video to personal phones.', 'Accusing before the facts are in.']
      },
      {
        id: 'l3', title: 'Legal and Privacy Boundaries', minutes: 14,
        objectives: ['Recognize where monitoring and screening need legal review', 'Handle background checks with consent and fairness', 'Balance security with employee and driver privacy'],
        body: [
          `Security programs collect data about people: locations, video, background checks, access logs. Laws limit how. They vary by state and country, so security works with HR and legal.`,
          { table: { head: ['Area', 'Typical considerations'], rows: [
            ['Background checks', 'Under the U.S. Fair Credit Reporting Act, a third-party check needs written disclosure and consent, and steps before acting on it. Some states and cities add limits'],
            ['Cameras', 'Notice to employees; no cameras in private areas; driver-facing camera policies'],
            ['Location tracking', 'Clear policy on what is tracked, when, and who may see it'],
            ['Biometrics', 'Some states have strict consent rules for fingerprints or face data'],
            ['Data retention', 'Keep only as long as needed; follow legal holds']
          ] } },
          { h: 'Principles' },
          { ul: ['Purpose: collect for a clear security or safety reason.', 'Notice: tell people what is collected and why.', 'Minimum: collect and keep only what is needed.', 'Access: limit who can see it; log access.', 'Review: involve legal when adding new monitoring.'] },
          { compare: {
            yes: { title: 'Security lead does', items: ['Propose controls with purpose and scope', 'Limit and log access to security data', 'Follow retention schedules'] },
            no: { title: 'Escalate, don\'t decide alone', items: ['New monitoring or biometrics (legal, HR)', 'Background check policy (HR, legal)', 'Data requests from police or lawyers (legal)'] }
          } }
        ],
        example: { title: 'Fingerprint time clocks', text: 'A terminal manager installed fingerprint time clocks to stop buddy punching, without written consent. In a state with a biometric privacy law, this created significant legal exposure. Legal paused the system, added consent and retention policies, and then restarted it.' },
        practical: { title: 'Needs legal review?', exercise: { type: 'classify', prompt: 'Does it need legal or HR review first?', categories: ['Review first', 'Routine'], items: [
          { text: 'Adding driver-facing cameras fleet-wide', answer: 'Review first', why: 'New monitoring of people.' },
          { text: 'Replacing a broken yard camera with the same model', answer: 'Routine', why: 'It restores an existing control.' },
          { text: 'Starting fingerprint access to the parts room', answer: 'Review first', why: 'Biometric data has legal rules, so review first.' },
          { text: 'Quarterly access review of the TMS', answer: 'Routine', why: 'A normal control needs no extra review.' }
        ] } },
        check: [
          { t: 'mc', q: 'What does the FCRA require before a third-party background check?', o: ['Nothing beyond a job application', 'Written disclosure and the person\'s consent', 'A manager\'s approval, in writing', 'A report from the local police'], a: 1, e: 'Disclosure and consent, plus steps before adverse action.' },
          { t: 'mc', q: 'Which is a privacy principle for security data?', o: ['Collect everything in case it\'s useful', 'Collect only what is needed for a clear purpose', 'Share it with all staff for transparency', 'Keep it forever in case of a lawsuit'], a: 1, e: 'Purpose and minimization.' },
          { t: 'tf', q: 'Biometric systems may need specific consent under some state laws.', a: true, e: 'Check with legal.' }
        ],
        takeaways: ['Monitoring and screening are legally regulated.', 'Background checks need disclosure and consent.', 'Purpose, notice, minimum, access, review.'],
        tips: ['Write a one-page purpose statement for each monitoring tool.', 'Ask legal before buying, not after installing.'],
        mistakes: ['Installing monitoring without notice.', 'Keeping security data forever.']
      },
      {
        id: 'l4', title: 'Security Budgets and Return on Investment', minutes: 14,
        objectives: ['Estimate the expected loss a control reduces', 'Compare controls by cost and risk reduction', 'Present a security budget that leaders can decide on'],
        body: [
          `Security competes for money with trucks, drivers and technology. A clear case wins: what risk, how much it costs today, what the control reduces, and what it costs.`,
          { h: 'Expected loss' },
          `A simple estimate: **expected annual loss = how often per year × average loss per event**. Example: 3 trailer thefts a year × $120,000 average = $360,000 a year.`,
          { h: 'Compare controls' },
          { table: { head: ['Control', 'Annual cost', 'Expected reduction', 'Net'], rows: [
            ['Yard fence, lights and cameras', '$60,000', 'Thefts 3 → 1: $240,000', '+$180,000'],
            ['Covert trackers on high-value loads', '$25,000', 'Recovery rate up: $90,000', '+$65,000'],
            ['Guard 24/7', '$220,000', 'Thefts 3 → 0.5: $300,000', '+$80,000']
          ] } },
          { note: 'Numbers are illustrative. Include hidden costs of incidents: insurance increases, lost customers, downtime and staff time.' },
          { h: 'Presenting' },
          `Lead with the risk in business terms, show two or three options with costs and expected effect, recommend one, and say how you'll measure whether it worked.`,
          { compare: {
            yes: { title: 'Security lead does', items: ['Risk and loss estimates', 'Option comparison', 'Results measurement'] },
            no: { title: 'Escalate, don\'t decide alone', items: ['Budget approval (executive, finance)', 'Insurance changes (executive, broker)', 'Long contracts (legal, purchasing)'] }
          } }
        ],
        example: { title: 'From "we need cameras" to approval', text: 'A security lead\'s request for "better cameras" was rejected twice. The third time, they showed four years of yard losses ($410,000), the insurer\'s premium increase, and three options. Leadership approved the fence-and-lighting option with a one-year review. Yard losses fell by two thirds.' },
        practical: { title: 'Expected loss', exercise: { type: 'choose', prompt: '4 fuel theft events a year, averaging $6,500 each. Locking fuel caps for the fleet cost $9,000 a year and are expected to prevent 3 of the 4. Net yearly benefit?', options: [
          { text: '$10,500', correct: true, why: '3 × 6,500 = 19,500 saved − 9,000 = 10,500.' },
          { text: '$26,000', correct: false, why: 'That\'s the total current loss.' },
          { text: '−$2,500', correct: false, why: 'That subtracts the cap cost from one event; 3 × $6,500 − $9,000 = $10,500.' }
        ] } },
        check: [
          { t: 'mc', q: 'How is expected annual loss estimated?', o: ['Cost of the control × 2', 'Events per year × average loss per event', 'Number of employees × average wage', 'Annual revenue ÷ number of trucks'], a: 1, e: 'Frequency times impact.' },
          { t: 'mc', q: 'What should a security budget request lead with?', o: ['The technology\'s features', 'The risk in business terms', 'Competitor gossip', 'A vendor\'s brochure'], a: 1, e: 'Leaders decide on risk and money.' },
          { t: 'tf', q: 'Hidden costs such as insurance increases belong in the loss estimate.', a: true, e: 'They are real costs of incidents.' }
        ],
        takeaways: ['Expected loss = frequency × impact.', 'Compare controls by cost and reduction.', 'Lead with risk, show options, recommend, measure.'],
        tips: ['Keep a loss history including indirect costs.', 'Review results one year after each investment.'],
        mistakes: ['Asking for tools without a risk case.', 'Counting only the direct loss.']
      }
    ]
  }
);
SECURITY_EXP.outcomes.push('Meet TAPA and CTPAT expectations, manage cyber and vendor risk, and run training that changes behavior', 'Lead crises and investigations within legal limits, and make the business case for security');
