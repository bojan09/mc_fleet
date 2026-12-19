/* ---------------------------------------------------------------------------
   SAFETY & COMPLIANCE: HIRING DRIVERS, FROM RECRUIT TO ROAD.
   Adds module m6 to Safety Beginner (6 lessons) and module m6 to Safety
   Advanced (3 lessons): the hiring process from recruiting to the first
   dispatch, and the screening decisions safety owns.
   Rules checked on eCFR (title 49, up to date as of December 15, 2026):
   - 391.11 general qualifications (21+, English, experience, physically
     qualified, one license, not disqualified, road test or equivalent).
   - 391.15 disqualification (license loss; notify the carrier before the end
     of the next business day; disqualifying offenses 1 year first, 3 years
     subsequent, 6 months possession only; OOS order violations 90 days to
     1 year first, 1 to 5 years for a second in 10 years).
   - 391.21 application (3 years of addresses, accidents, violations,
     employers; CDL drivers 7 more years of CMV employers; signed
     certification; notice that previous employers will be contacted and of
     the driver's rights).
   - 391.23 investigations (MVR from each state, 3 years, within 30 days of
     employment start; safety performance history from DOT employers, 3
     years, within 30 days; previous employers answer within 30 days, even
     with nothing to report; Clearinghouse for FMCSA employers since
     January 6, 2023; no consent, no driving; review within 5 business days,
     correction answer within 15 days, rebuttal forwarded within 5 business
     days; information used only for hiring; no drug and alcohol data to
     insurers; medical certificate and National Registry check and the CDLIS
     MVR check before the first drive; FMCSA electronic data controls).
   - 391.25 annual MVR and review (reviewer name and date in the file; great
     weight to speeding, reckless driving, impaired driving).
   - 391.31 road test (eight skills, signed form, certificate) and 391.33
     equivalents (CDL without double/triple or tank endorsements for the
     equipment; road test certificate within 3 years; carrier may still test).
   - 391.53 driver investigation history file (secure, limited access, used
     only for hiring; kept while employed + 3 years for hired drivers).
   - 382.301 pre-employment drug test (verified negative before the first
     safety-sensitive function; exception rules; alcohol optional, all or none,
     after a contingent offer).
   - 382.701 and 382.703 Clearinghouse queries and consent (full query before
     hire; annual query; limited query hit means a full query within 24 hours;
     consent kept 3 years from the last query).
   PSP (FMCSA Pre-Employment Screening Program, 49 U.S.C. 31150): up to 5
   years of crash data and 3 years of roadside inspection data from FMCSA's
   MCMIS database, released to a carrier only for pre-employment screening
   and only with the driver's written authorization on the PSP disclosure
   form; voluntary for carriers and drivers; drivers may request their own
   record; no score; a crash may be marked not preventable after a data
   review (checked on psp.fmcsa.dot.gov FAQ, December 2026). Fees and portal
   details change: check the PSP site.
   Background reports from screening companies also fall under the federal
   Fair Credit Reporting Act; HR or legal owns the disclosure and
   adverse-action wording. Companies split recruiting, safety and orientation
   work differently; the lessons say so.
   All people, units and companies are fictional.
   --------------------------------------------------------------------------- */
const HIRING_SINCE = '2026-12-17T00:00:00Z';
const hiringChecks = (qs) => qs.map((q) => Object.assign({ since: HIRING_SINCE }, q));

SAFETY.outcomes.push('Follow a new driver from application to first dispatch and know which checks safety must finish first');

SAFETY.modules.push({
  id: 'm6', title: 'Hiring: From Recruit to Road', summary: 'The application, MVR and PSP, previous employers, the Clearinghouse, the road test and the release to dispatch.',
  lessons: [
    /* ---------- l1: who does what ---------- */
    {
      id: 'l1', title: 'Who Does What When a Driver Is Hired', minutes: 15,
      objectives: ['Name the minimum qualifications of a CMV driver', 'Describe the hand-offs from recruiting to safety to operations', 'Explain why safety, not recruiting or dispatch, releases a new driver'],
      body: [
        `Recruiting finds the driver. Safety proves the driver is **qualified**. Operations gets a driver it can dispatch. Each team owns a step, and a driver can't move to the next step until the last one is finished.`,
        { h: 'The legal minimum (49 CFR 391.11)' },
        { ul: ['At least **21 years old** for interstate driving', 'Reads and speaks **English** well enough to talk with the public, read signs, answer officials and fill in records', 'Has the **experience or training** to drive that type of vehicle safely', 'Is **physically qualified** (medical certificate)', 'Holds **one** valid commercial license', 'Is **not disqualified** (391.15)', 'Has passed a **road test**, or shown an accepted equivalent (391.31, 391.33)'] },
        `Your company can set higher standards: more experience, a cleaner record, a longer road test. It can't set lower ones.`,
        { h: 'The hand-off map' },
        { ig: 'process', icon: 'users', title: 'Recruit to road', items: [
          { icon: 'user', t: 'Recruiting', d: 'Finds the driver; gets the application and consents' },
          { icon: 'search', t: 'Safety', d: 'MVR, PSP, past employers, Clearinghouse, drug test' },
          { icon: 'check-circle', t: 'Safety', d: 'Medical, road test, file complete: releases the driver' },
          { icon: 'truck', t: 'Operations', d: 'Orientation, truck, first load' }
        ] },
        { table: { head: ['Team', 'Owns', 'Hands over when'], rows: [
          ['Recruiting', 'Ads, interviews, the signed application, consent forms', 'The application is complete and signed'],
          ['Safety', 'Every qualification check and the DQ file', 'Safety signs off: the driver is qualified'],
          ['Operations / orientation', 'Company policies, equipment, the first load', 'The driver is on the board'],
          ['HR', 'Payroll, benefits, background-check wording', 'Varies by company']
        ] } },
        { callout: { kind: 'warning', title: 'Companies split this differently', text: 'Some carriers have recruiters who also order MVRs; small fleets may have one person doing everything. The checks stay the same. What matters is that one named person signs that the driver is qualified before the first load.' } },
        { compare: {
          yes: { title: 'A clean release', items: ['Safety emails dispatch: "Driver 412 qualified, cleared to drive from 14:00"', 'Dispatch waits for that message', 'Orientation can start while checks finish, but no driving'] },
          no: { title: 'A risky shortcut', items: ['"He has a CDL, put him on a load, the paperwork can follow"', 'Recruiting tells dispatch the driver is ready', 'A road test "booked for Thursday" counts as done'] }
        } }
      ],
      example: { title: 'Ready on paper, not in fact', text: 'Recruiting told dispatch that driver 412 was "hired" on Monday. Dispatch planned a Tuesday load. Safety still had no drug test result and no road test. The safety specialist stopped the load, the road test was done Tuesday morning, the result came back Wednesday, and the driver ran Wednesday afternoon. Since then dispatch only plans drivers who have a written release from safety.' },
      practical: { title: 'Who owns it?', blocks: [
        { h: '1. Match the step to the team' },
        { exercise: { type: 'classify', prompt: 'In a typical carrier, who owns each step?', categories: ['Recruiting', 'Safety', 'Operations'], items: [
          { text: 'Interviewing the driver about the jobs on offer', answer: 'Recruiting', why: 'Finding and selling the job is recruiting\'s work.' },
          { text: 'Ordering the MVR from each state', answer: 'Safety', why: 'Driving records are a qualification check (391.23).' },
          { text: 'Assigning the first load', answer: 'Operations', why: 'Dispatch plans loads, but only after safety releases the driver.' },
          { text: 'Deciding the driver is qualified', answer: 'Safety', why: 'Safety signs that every check is done.' },
          { text: 'Showing the driver the truck and company apps', answer: 'Operations', why: 'Orientation to equipment is usually an operations job.' }
        ] } },
        { h: '2. Qualified or not?' },
        { exercise: { type: 'multi', prompt: 'Driver 418 wants to drive interstate for you. Which facts stop them being qualified today? Select all that apply.', options: [
          { text: 'They hold licenses from two states', correct: true, why: 'A driver may hold only one commercial license (391.11).' },
          { text: 'They are 24 years old', correct: false, why: 'The minimum for interstate driving is 21.' },
          { text: 'Their medical certificate expired last week', correct: true, why: 'They are not physically qualified until re-certified.' },
          { text: 'They have no road test or accepted equivalent on file', correct: true, why: 'A road test or equivalent is needed before driving.' },
          { text: 'They drove a different brand of tractor before', correct: false, why: 'Brand does not matter; the type of vehicle does.' },
          { text: 'They prefer regional runs to long haul', correct: false, why: 'A preference is not a qualification issue.' }
        ] } },
        { h: '3. Put the hand-offs in order' },
        { exercise: { type: 'order', prompt: 'Order the hiring steps.', items: ['Recruiting gets the signed application and consents', 'Safety runs the driving record and history checks', 'Safety confirms medical, drug test and road test', 'Safety releases the driver in writing', 'Operations assigns the first load'] } },
        { h: '4. The pushy request' },
        { exercise: { type: 'choose', prompt: 'A recruiter says: "He has 10 years of experience, just put him on a load today." The drug test result isn\'t back. You:', options: [
          { text: 'Agree, because his long experience lowers the risk', correct: false, why: 'Experience does not replace a verified negative result.' },
          { text: 'Let him drive with a trainer until the result comes', correct: false, why: 'A trainer riding along does not make the driver qualified.' },
          { text: 'Say no load until safety has the result and releases him', correct: true, why: 'No safety-sensitive work before a verified negative (382.301).' },
          { text: 'Ask the driver to sign that he will pass the test', correct: false, why: 'A promise is not a verified test result.' }
        ] } }
      ] },
      check: hiringChecks([
        { t: 'scenario', q: 'An applicant is 20 and wants to drive interstate loads. Under 391.11, what is the issue?', o: ['He needs a longer road test first', 'He is under the minimum age of 21', 'He needs a second state license', 'He must wait for an annual review'], a: 1, e: 'Interstate CMV drivers must be at least 21. A road test or a second license does not change that.' },
        { t: 'wwyd', q: 'Recruiting tells dispatch a new driver is "ready". Safety hasn\'t signed off. Dispatch should:', o: ['Plan a short local load to start with', 'Plan the load and ask safety later', 'Wait for safety\'s written release', 'Ask the driver if the checks are done'], a: 2, e: 'Only safety confirms the driver is qualified. Planning before the release invites a violation.' },
        { t: 'scenario', q: 'Your company wants 2 years of experience; the rule sets no number. Which applies?', o: ['Neither, since the rule sets no minimum', 'The company standard, as it is stricter', 'The rule, because it overrides policy', 'Whichever the recruiter prefers to use'], a: 1, e: 'Carriers can set higher standards than the rules, never lower ones.' }
      ]),
      takeaways: ['Qualified = 21+, English, experience, medical, one license, not disqualified, road test.', 'Recruiting finds, safety qualifies, operations dispatches.', 'One named person releases the driver in writing.'],
      tips: ['Ask dispatch to plan only from safety\'s written release.', 'Let orientation start while checks finish, but no driving.'],
      mistakes: ['Treating "hired" as "qualified".', 'Letting a booked road test count as done.']
    },

    /* ---------- l2: the application and driver rights ---------- */
    {
      id: 'l2', title: 'The Application and the Driver\'s Rights', minutes: 15,
      objectives: ['List what the employment application must contain', 'Spot an incomplete application', 'Explain the driver\'s rights over previous-employer information'],
      body: [
        `The application is the first record in the DQ file and the map for every later check. The employers listed on it are the ones safety contacts. The accidents and violations on it are compared with the MVR and PSP.`,
        { h: 'What the application must contain (391.21)' },
        { table: { head: ['Item', 'Period'], rows: [
          ['Name, address, date of birth, Social Security number', '—'],
          ['Every address lived at', 'Past 3 years'],
          ['Each commercial license: state, number, expiry', 'Current'],
          ['Driving experience and equipment types (tractor, doubles, tank…)', '—'],
          ['Accidents: date, what happened, injuries or deaths', 'Past 3 years'],
          ['Traffic convictions (not parking)', 'Past 3 years'],
          ['Any license denied, suspended or revoked, or a statement that none was', '—'],
          ['Employers: name, address, dates, reason for leaving, whether DOT-regulated and tested', 'Past 3 years'],
          ['CDL drivers: employers where they drove a CMV', '7 more years (10 in total)'],
          ['Signed certification that the information is true and complete', 'Dated']
        ] } },
        `The form is the carrier's own. The driver fills it in and signs it. The carrier may ask for more, never less.`,
        { h: 'Two written notices to the applicant' },
        { ul: ['That previous employers will be **contacted** about safety performance history (391.21(d))', 'The driver\'s **rights** over what those employers send, in writing, before any hiring decision (391.23(i))'] },
        { h: 'The driver\'s three rights' },
        { tabs: [
          { label: 'Review', body: ['The driver asks in writing (when applying, or up to 30 days after being hired or turned down). You provide the records within **5 business days** of the request, or of receiving them if they hadn\'t arrived yet.'] },
          { label: 'Correct', body: ['The driver asks the previous employer to correct an error. That employer corrects it and re-sends it, or tells the driver within **15 days** that it won\'t.'] },
          { label: 'Rebut', body: ['If they disagree, the driver sends a rebuttal to the previous employer, which forwards it to you within **5 business days** and attaches it to the record.'] }
        ] },
        { callout: { kind: 'info', title: 'Background checks from screening companies', text: 'Reports bought from a background screening company also fall under the federal Fair Credit Reporting Act: a separate written disclosure, the driver\'s written authorization, and set steps before turning someone down because of the report. HR or legal owns that wording.' } }
      ],
      example: { title: 'The ten-year gap', text: 'Driver 421 listed three employers from the past 3 years and nothing before. They hold a CDL, so the application also needed the 7 years before that for CMV jobs. The safety specialist sent it back. Driver 421 added two trucking employers from 2018 to 2022, and the history check included them.' },
      practical: { title: 'Check the application', blocks: [
        { h: '1. Complete or not?' },
        { exercise: { type: 'multi', prompt: 'A CDL applicant\'s form is in front of you. Which gaps must be fixed before you accept it? Select all that apply.', options: [
          { text: 'No addresses for the last 3 years', correct: true, why: 'Three years of addresses are required (391.21(b)(3)).' },
          { text: 'The "reason for leaving" boxes are blank', correct: true, why: 'Reasons for leaving are required for each employer.' },
          { text: 'No hobbies listed', correct: false, why: 'Hobbies are not part of the required content.' },
          { text: 'CMV employers only cover the last 3 years', correct: true, why: 'CDL drivers list CMV employers for 7 more years.' },
          { text: 'The certification isn\'t signed', correct: true, why: 'The applicant must sign the truth statement.' },
          { text: 'The phone number has no area code', correct: false, why: 'Worth fixing, but not one of the required items.' },
          { text: 'No preferred start date', correct: false, why: 'A start date is not required on the form.' }
        ] } },
        { h: '2. Which period?' },
        { exercise: { type: 'classify', prompt: 'How far back does each item go?', categories: ['3 years', '10 years', 'Current only'], items: [
          { text: 'Addresses lived at', answer: '3 years', why: 'Three years of addresses on the application.' },
          { text: 'Accidents the driver was in', answer: '3 years', why: 'Accidents in the past 3 years.' },
          { text: 'CMV employers for a CDL driver', answer: '10 years', why: 'Three years, plus 7 more years for CMV jobs.' },
          { text: 'Commercial licenses held', answer: 'Current only', why: 'Each unexpired license or permit.' },
          { text: 'Traffic convictions, other than parking', answer: '3 years', why: 'Convictions in the past 3 years.' }
        ] } },
        { h: '3. The review request' },
        { exercise: { type: 'extract', prompt: 'Read the case and answer.', sourceLabel: 'Request log', source: 'Driver 423 asks in writing to see previous-employer records on Monday, March 2.\nThe records already arrived on February 27.\nNo holidays that week.', fields: [
          { label: 'Deadline to provide them (weekday)', accept: ['monday', 'mon', 'monday march 9', 'march 9', 'mar 9'] },
          { label: 'Business days allowed', accept: ['5', 'five'] }
        ] } },
        { accordion: [{ title: 'Show the working', text: 'The records were already in hand, so the 5 business days start from the request: Tuesday, Wednesday, Thursday, Friday and Monday. The deadline is Monday, March 9.' }] },
        { h: '4. Which right?' },
        { exercise: { type: 'classify', prompt: 'Which right is the driver using?', categories: ['Review', 'Correction', 'Rebuttal'], items: [
          { text: '"Can I see what my last company sent you?"', answer: 'Review', why: 'Asking to see the records is the review right.' },
          { text: '"That crash was in 2019, not 2023. Please fix it."', answer: 'Correction', why: 'Asking for an error to be fixed is the correction right.' },
          { text: '"They won\'t change it, so attach my statement."', answer: 'Rebuttal', why: 'A statement attached to the record is the rebuttal right.' }
        ] } }
      ] },
      check: hiringChecks([
        { t: 'scenario', q: 'A CDL applicant lists employers for the past 3 years only. What is missing?', o: ['A reference letter from each employer', 'CMV employers for 7 more years', 'Their school and training history', 'Nothing more for a CDL applicant'], a: 1, e: 'CDL drivers list employers where they drove a CMV for the 7 years before the 3-year period (391.21(b)(11)).' },
        { t: 'scenario', q: 'When must the carrier tell the driver about their rights over previous-employer information?', o: ['After the first paycheck is issued', 'Once the driver asks about their rights', 'In writing, before the hiring decision', 'At the annual review of the record'], a: 2, e: '391.23(i) requires written notice before any hiring decision, on the application or another document.' },
        { t: 'wwyd', q: 'Driver 424 says a previous employer listed a crash that wasn\'t theirs. You tell them:', o: ['Ask that employer to correct it', 'Ask us to delete it from the file', 'Ask the state to remove it from the MVR', 'There is no process for that'], a: 0, e: 'Corrections go to the previous employer, which must correct it or answer within 15 days.' }
      ]),
      takeaways: ['The application is signed by the driver and maps every later check.', '3 years of addresses, accidents, convictions, employers; CDL drivers 7 more years of CMV jobs.', 'Drivers can review, correct and rebut previous-employer information.'],
      tips: ['Check the 10-year history for every CDL applicant.', 'Log the date of every review request.'],
      mistakes: ['Accepting an unsigned application.', 'Missing the 5-business-day review deadline.']
    },

    /* ---------- l3: MVR and PSP ---------- */
    {
      id: 'l3', title: 'Driving Records: MVR and PSP', minutes: 16,
      objectives: ['Explain what the MVR inquiry requires at hire and every year', 'Describe what a PSP report shows and needs', 'Choose the right record for a question about a driver'],
      body: [
        `Two records describe how a driver drives. The **MVR** (motor vehicle record) comes from the state that licensed the driver. The **PSP** (Pre-Employment Screening Program) report comes from FMCSA's records. They overlap, but each shows things the other doesn't.`,
        { h: 'MVR at hire (391.23)' },
        { ul: ['From **each state** where the driver held a license in the past 3 years', 'Covering **3 years** of driving history', 'In the DQ file **within 30 days** of the start of employment', 'If a state doesn\'t answer, document your good-faith effort'] },
        `For CDL drivers, the current state\'s **[[CDLIS MVR]]** also shows the driver\'s self-certified type of operation and, for interstate drivers, the medical certification. Safety checks both **before the first drive**. If FMCSA\'s electronic medical data and a paper certificate disagree, the electronic data wins.`,
        { h: 'MVR every year (391.25)' },
        `At least every **12 months**, get a new MVR from each licensing state and **review** it. The review must give great weight to speeding, reckless driving and impaired driving. Keep the MVR and a note with the **reviewer\'s name and the date**.`,
        { h: 'PSP' },
        { ul: ['Up to **5 years of crash** data and **3 years of roadside inspection** data from FMCSA', 'For **pre-employment screening only**, and only with the **driver\'s written authorization** on the PSP disclosure form', 'Carriers are **not required** to use it, but many do as part of hiring', 'A listed crash is **not proof of fault**. The record can show that a crash was found not preventable after a data review; otherwise, ask', 'Drivers can request their **own** PSP record at any time, and ask FMCSA to review data they think is wrong (DataQs)'] },
        { table: { head: ['Question', 'MVR', 'PSP', 'Previous employer'], rows: [
          ['Is the license valid or suspended?', 'Yes', 'No', 'No'],
          ['Speeding tickets and convictions', 'Yes', 'Only those cited in an inspection', 'Sometimes'],
          ['Roadside inspection violations', 'No', 'Yes, 3 years', 'Sometimes'],
          ['DOT-reportable crashes', 'Some states', 'Yes, 5 years', 'Yes, 3 years'],
          ['Drug and alcohol violations', 'No', 'No', 'Via the Clearinghouse']
        ] } },
        { callout: { kind: 'tip', title: 'Compare with the application', text: 'Lay the MVR and PSP next to what the driver wrote. A crash or ticket the driver left off is a question to ask, not an automatic no.' } }
      ],
      example: { title: 'What the application didn\'t say', text: 'Driver 430\'s application listed no crashes. Their PSP showed one crash 2 years ago, with a tow and no injuries. Asked about it, the driver said another truck backed into theirs at a dock. The previous employer\'s history said the same and called it non-preventable. Safety noted the explanation and the driver was hired.' },
      practical: { title: 'Use the right record', blocks: [
        { h: '1. Which record answers it?' },
        { exercise: { type: 'classify', prompt: 'Which record do you check first?', categories: ['MVR', 'PSP', 'Clearinghouse'], items: [
          { text: 'Is the driver\'s license suspended?', answer: 'MVR', why: 'License status comes from the state record.' },
          { text: 'How many roadside inspections did they have?', answer: 'PSP', why: 'PSP shows 3 years of inspections.' },
          { text: 'Did they fail a drug test at a past carrier?', answer: 'Clearinghouse', why: 'Drug and alcohol violations live in the Clearinghouse.' },
          { text: 'Do they have speeding convictions?', answer: 'MVR', why: 'Convictions come from the licensing state.' },
          { text: 'Were they in DOT-reportable crashes 4 years ago?', answer: 'PSP', why: 'PSP crash data goes back 5 years.' }
        ] } },
        { h: '2. MVR at hire' },
        { exercise: { type: 'extract', prompt: 'Read the file and answer.', sourceLabel: 'Hire record · driver 432', source: 'Licensed in Ohio 2019–2024, Indiana since March 2024.\nEmployment began: June 3.', fields: [
          { label: 'How many states to request an MVR from?', accept: ['2', 'two'] },
          { label: 'Latest day to file the MVRs', accept: ['july 3', 'jul 3', '3 july', '07/03'] }
        ] } },
        { accordion: [{ title: 'Show the working', text: 'Both Ohio and Indiana licensed the driver in the past 3 years, so both states. 30 days from June 3 is July 3.' }] },
        { h: '3. The annual review note' },
        { exercise: { type: 'multi', prompt: 'What must the DQ file show for the annual review? Select all that apply.', options: [
          { text: 'A new MVR from each licensing state', correct: true, why: 'Covering at least the past 12 months.' },
          { text: 'The driver\'s favourite routes for the year', correct: false, why: 'Not part of the review at all.' },
          { text: 'The name of the person who reviewed it', correct: true, why: 'The review note must name the reviewer.' },
          { text: 'The date of the review', correct: true, why: 'The review note must be dated.' },
          { text: 'A new road test certificate', correct: false, why: 'The road test is not repeated each year.' },
          { text: 'A new employment application', correct: false, why: 'The application is made once, at hire.' }
        ] } },
        { h: '4. A crash on the PSP' },
        { exercise: { type: 'choose', prompt: 'A PSP report shows a crash the driver didn\'t list. What does it prove?', options: [
          { text: 'The driver caused the crash', correct: false, why: 'A listed crash is not a finding of fault.' },
          { text: 'A DOT-reportable crash happened; ask the driver', correct: true, why: 'It is a fact to explain, not a verdict.' },
          { text: 'The driver is disqualified for a year', correct: false, why: 'A crash is not a disqualifying offense.' },
          { text: 'The previous employer lied about the history', correct: false, why: 'There is no evidence of that.' }
        ] } }
      ] },
      check: hiringChecks([
        { t: 'scenario', q: 'At hire, from which states do you request an MVR?', o: ['The state that issued the current license', 'Each state licensing them in the past 3 years', 'The state where the driver lives today', 'The states they drove through in 3 years'], a: 1, e: 'Each state where the driver held a license in the past 3 years (391.23(a)(1)).' },
        { t: 'scenario', q: 'What does a PSP report show?', o: ['Up to 5 years of crashes and 3 of inspections', 'The driver\'s drug and alcohol test results', 'Their license status in each state', 'A safety score for the driver'], a: 0, e: 'PSP shows FMCSA crash and inspection data. It has no score, no license status and no drug and alcohol results.' },
        { t: 'wwyd', q: 'You want a PSP report on an applicant. First you:', o: ['Order it, since PSP data is public', 'Ask the previous employer to order it', 'Get the driver\'s written consent', 'Wait until after the first load'], a: 2, e: 'PSP records are released only with the driver\'s written consent.' }
      ]),
      takeaways: ['MVR from each licensing state, 3 years, filed within 30 days.', 'Annual MVR and review with the reviewer\'s name and date.', 'PSP: 5 years of crashes, 3 of inspections, written authorization, hiring only.'],
      tips: ['Compare MVR and PSP with the application.', 'Check the CDLIS MVR\'s medical and self-certification before the first drive.'],
      mistakes: ['Pulling only the current state\'s MVR.', 'Reading a PSP crash as proof of fault.']
    },

    /* ---------- l4: previous employers and the Clearinghouse ---------- */
    {
      id: 'l4', title: 'Previous Employers and the Clearinghouse', minutes: 16,
      objectives: ['Describe the safety performance history check', 'Run the Clearinghouse checks with the right consent', 'Keep the driver investigation history file correctly'],
      body: [
        `Before a driver works for you, you ask every DOT-regulated employer from the past **3 years** how the driver did. Two parts:`,
        { table: { head: ['Part', 'From', 'What you get'], rows: [
          ['Safety performance history', 'Every employer where they drove a CMV in the past 3 years', 'Employment dates and accidents from the accident register'],
          ['Drug and alcohol history', 'FMCSA-regulated employers: through the **Clearinghouse**. Other DOT modes (aviation, rail, transit, pipeline, maritime): ask them directly', 'Violations, refusals, return-to-duty and follow-up testing']
        ] } },
        { h: 'Deadlines and records' },
        { ul: ['Replies, or proof of good-faith efforts, go in the **driver investigation history file within 30 days** of the start of employment', 'Previous employers must answer **within 30 days**, even if there is nothing to report', 'Write down each contact: employer name and address, date, attempts and what you got', 'A driver with no DOT jobs in 3 years: write that no investigation was possible', 'Employers who don\'t answer can be reported to FMCSA; keep a copy'] },
        { h: 'The Clearinghouse' },
        { ig: 'process', icon: 'search', title: 'Clearinghouse checks', items: [
          { icon: 'file', t: 'Consent', d: 'Driver gives electronic consent in the Clearinghouse' },
          { icon: 'search', t: 'Full query', d: 'Before any safety-sensitive work' },
          { icon: 'rotate', t: 'Every year', d: 'At least one query per driver' },
          { icon: 'clock', t: 'Hit?', d: 'Full query within 24 hours' }
        ] },
        { ul: ['A **full query** before hire releases records and needs the driver\'s specific electronic consent', 'A **limited query** (yearly) only says whether a record exists; consent can cover several years', 'If a limited query shows a record: full query **within 24 hours**, or the driver stops safety-sensitive work', 'A driver who **refuses consent** can\'t drive for you', 'Keep consent for 3 years after the last query'] },
        { h: 'The driver investigation history file (391.53)' },
        `Keep it **separate**, in a secure place, with access only for people involved in the hiring decision. It holds the driver\'s authorization for drug and alcohol history and every previous-employer reply or attempt. Use it **only** for the hiring decision. Your insurer may see it, **except** the drug and alcohol information. For a hired driver it is kept while they work for you and 3 years after.`
      ],
      example: { title: 'Three calls, then a letter', text: 'A previous employer of driver 440 didn\'t answer two emails and a phone call over 10 days. The safety specialist sent a letter with the driver\'s signed release and logged every attempt with dates. Day 26: still nothing. The file shows the good-faith efforts, and a copy of the complaint to FMCSA was added.' },
      practical: { title: 'Run the history', blocks: [
        { h: '1. Which route?' },
        { exercise: { type: 'classify', prompt: 'How do you get each past employer\'s drug and alcohol history?', categories: ['Clearinghouse', 'Ask the employer directly', 'No check needed'], items: [
          { text: 'A trucking company regulated by FMCSA', answer: 'Clearinghouse', why: 'FMCSA employers report through the Clearinghouse.' },
          { text: 'A regional airline where they worked as a mechanic', answer: 'Ask the employer directly', why: 'Other DOT modes are asked directly.' },
          { text: 'A transit bus company (FTA-regulated)', answer: 'Ask the employer directly', why: 'Another DOT mode, so ask directly.' },
          { text: 'A grocery store cashier job', answer: 'No check needed', why: 'Not DOT-regulated, so no testing history.' }
        ] } },
        { h: '2. Query or not?' },
        { exercise: { type: 'choose', prompt: 'A yearly limited query on driver 441 shows "record exists". It is 15:00. What now?', options: [
          { text: 'Wait for next year\'s query to see if it changes', correct: false, why: 'The rule gives 24 hours, not a year.' },
          { text: 'Ask the driver what the record is about', correct: false, why: 'You need the full query, not the driver\'s account.' },
          { text: 'Remove the driver from the company for good', correct: false, why: 'You don\'t yet know what the record says.' },
          { text: 'Get consent and run a full query by 15:00 tomorrow', correct: true, why: 'Full query within 24 hours, or no safety-sensitive work.' }
        ] } },
        { h: '3. The investigation file' },
        { exercise: { type: 'multi', prompt: 'Which statements about the driver investigation history file are correct? Select all that apply.', options: [
          { text: 'It is kept in a secure place with limited access', correct: true, why: 'Access only for those involved in hiring (391.53).' },
          { text: 'Dispatchers can read it to plan loads', correct: false, why: 'Use is limited to the hiring decision.' },
          { text: 'The insurer may see it, except drug and alcohol data', correct: true, why: 'Insurers are excluded from D&A information.' },
          { text: 'It holds every reply or good-faith attempt', correct: true, why: 'Contacts and attempts must be recorded.' },
          { text: 'It can be thrown away once the driver is hired', correct: false, why: 'Kept while employed and 3 years after.' }
        ] } },
        { h: '4. Count the days' },
        { exercise: { type: 'extract', prompt: 'Read and answer.', sourceLabel: 'Driver 442', source: 'Employment began: September 8.\nRequest sent to previous employer: September 1.', fields: [
          { label: 'Date the replies or efforts must be on file', accept: ['october 8', 'oct 8', '8 october', '10/08'] },
          { label: 'Days the previous employer has to answer', accept: ['30', 'thirty'] }
        ] } },
        { accordion: [{ title: 'Show the working', text: 'The 30 days for your file run from the start of employment: September 8 + 30 days = October 8. Separately, the previous employer has 30 days from receiving your request.' }] }
      ] },
      check: hiringChecks([
        { t: 'scenario', q: 'A driver won\'t give consent for the pre-employment Clearinghouse query. Then:', o: ['Run a limited query in its place', 'They may not drive for you', 'Ask a previous employer instead', 'Run the query without consent'], a: 1, e: 'Without consent no query can be run, and the driver may not perform safety-sensitive work (382.703, 391.23(f)).' },
        { t: 'scenario', q: 'A previous employer has nothing to report on a driver. Must they still reply?', o: ['Yes, within 30 days, confirming it', 'No, silence means a clean record', 'No, unless the driver had a crash', 'No, unless you have called them twice'], a: 0, e: 'Previous employers must answer within 30 days, even to confirm there is no data (391.23(g)).' },
        { t: 'wwyd', q: 'A manager asks to read a driver\'s investigation file to decide a promotion. You:', o: ['Share it, since the driver is now hired', 'Share only the drug and alcohol part', 'Decline: it is only for hiring decisions', 'Send it to the insurer for their view'], a: 2, e: 'The file is used only for the hiring decision, and access is limited (391.53).' }
      ]),
      takeaways: ['Ask every DOT employer from the past 3 years; file it within 30 days.', 'Clearinghouse: full query with consent before hire; yearly query after.', 'The investigation file is secure, limited and only for hiring.'],
      tips: ['Log every attempt with a date.', 'Set a 24-hour alert for any limited-query hit.'],
      mistakes: ['Skipping non-FMCSA DOT employers.', 'Treating silence from an employer as a clean record.']
    },

    /* ---------- l5: drug test, medical, road test, release ---------- */
    {
      id: 'l5', title: 'Drug Test, Medical and Road Test: Releasing the Driver', minutes: 16,
      objectives: ['Explain the pre-employment drug test rule', 'Describe the road test and its accepted equivalents', 'Use a release checklist before the first drive'],
      body: [
        { h: 'Pre-employment drug test (382.301)' },
        `No safety-sensitive work until the carrier has a **verified negative** result from the MRO (the medical review officer: a doctor who reviews every lab result before the carrier hears it) or its service agent. A collected sample or a "should be fine" from the clinic isn\'t enough.`,
        { accordion: [
          { title: 'The exception, used rarely', text: 'You may skip the test only if the driver was in a DOT drug testing program in the past 30 days, AND was tested in the past 6 months or was in a random program for the past 12 months, AND no known employer has a violation on record in the past 6 months. You must contact the program, verify all of it and keep the records. Most carriers simply test.' },
          { title: 'Pre-employment alcohol testing', text: 'Optional. A carrier that does it must test everyone in safety-sensitive jobs, after a conditional job offer, and the result must be below 0.04.' }
        ] },
        { h: 'Medical' },
        `Before the first drive, the DQ file needs the medical examiner\'s certificate (and any variance), with proof the examiner was on the **National Registry**. For CDL drivers, the CDLIS MVR shows the medical status; FMCSA\'s electronic data wins over paper.`,
        { h: 'Road test (391.31) or equivalent (391.33)' },
        { table: { head: ['Skill tested', ''], rows: [
          ['Pre-trip inspection', 'Use of controls and emergency equipment'],
          ['Coupling and uncoupling (combination units)', 'Driving in traffic and passing'],
          ['Placing the vehicle in operation', 'Turning'],
          ['Braking and slowing without the brakes', 'Backing and parking']
        ] } },
        `The examiner rates each skill on a form and signs it, then issues the **road test certificate**. Equivalents the carrier may accept: a valid **CDL** for that type of vehicle (but not if the driver will pull doubles or triples or a tank, which need the road test), or a **road test certificate issued within 3 years**. Keep a legible copy. The carrier can still require its own road test.`,
        { h: 'The release checklist' },
        { msg: { kind: 'good', title: 'Release · driver 450', text: 'Application signed ✓\nMVRs ordered (2 states) ✓ · CDLIS MVR: medical and self-certification checked ✓\nClearinghouse full query: no record ✓\nPrevious employers: 2 of 3 replied, 1 attempt log ✓ (30-day clock running)\nDrug test: verified negative 10:14 ✓\nMedical certificate + Registry check ✓\nRoad test certificate ✓\nReleased to dispatch 11:00, safety specialist J. Ortiz' } },
        { callout: { kind: 'info', title: 'What may still be open', text: 'The MVR and the previous-employer replies have 30 days from the start of employment, so a driver can be released while those are still arriving, if your company policy allows. The drug test, Clearinghouse query, medical and road test have to be done before the first drive.' } }
      ],
      example: { title: 'Wednesday, not Tuesday', text: 'Driver 452 finished orientation Tuesday at 15:00. The clinic said the sample "looked fine", but the MRO hadn\'t verified it. Dispatch wanted to send them at 17:00. Safety said no. The verified negative came Wednesday at 09:40 and the driver left at 10:30, with the release logged.' },
      practical: { title: 'Release or hold?', blocks: [
        { h: '1. Before the first drive or within 30 days?' },
        { exercise: { type: 'classify', prompt: 'When must each item be done?', categories: ['Before the first drive', 'Within 30 days of starting'], items: [
          { text: 'Verified negative drug test', answer: 'Before the first drive', why: 'No safety-sensitive work before it (382.301).' },
          { text: 'Clearinghouse full query', answer: 'Before the first drive', why: 'Required before safety-sensitive work (382.701).' },
          { text: 'MVRs from each licensing state in the file', answer: 'Within 30 days of starting', why: '391.23(b) gives 30 days.' },
          { text: 'Medical certificate and Registry check', answer: 'Before the first drive', why: '391.23(m) requires it first.' },
          { text: 'Previous-employer replies in the file', answer: 'Within 30 days of starting', why: '391.23(c) gives 30 days.' },
          { text: 'Road test or accepted equivalent', answer: 'Before the first drive', why: '391.31 says before driving.' }
        ] } },
        { h: '2. Road test or CDL?' },
        { exercise: { type: 'choose', prompt: 'Driver 454 has a Class A CDL and will pull doubles. They passed a CDL skills test in a single-trailer tractor. What do you need?', options: [
          { text: 'A copy of the CDL is enough on its own', correct: false, why: 'Doubles are excluded from the CDL equivalent.' },
          { text: 'Nothing, since Class A covers all trailers', correct: false, why: 'The rule treats doubles differently.' },
          { text: 'A road test on the doubles they will pull', correct: true, why: 'The CDL equivalent excludes doubles and triples.' },
          { text: 'A road test only if they ask for one', correct: false, why: 'It is required, not optional, here.' }
        ] } },
        { h: '3. Read the release' },
        { exercise: { type: 'extract', prompt: 'Is driver 456 ready?', sourceLabel: 'Release sheet · driver 456', source: 'Application ✓ · Clearinghouse full query ✓ · Medical status on CDLIS MVR ✓\nRoad test certificate ✓\nDrug test: sample collected 08:10, result pending\nMVRs: ordered, 1 of 2 back', fields: [
          { label: 'Can they drive today? (yes/no)', accept: ['no'] },
          { label: 'What blocks it?', accept: ['drug test', 'the drug test', 'drug test result', 'pending drug test', 'drug result'] }
        ] } },
        { h: '4. Road test skills' },
        { exercise: { type: 'multi', prompt: 'Which skills must a 391.31 road test cover? Select all that apply.', options: [
          { text: 'Pre-trip inspection', correct: true, why: '391.31(c) lists the pre-trip inspection.' },
          { text: 'Backing and parking', correct: true, why: '391.31(c) lists backing and parking.' },
          { text: 'Filling in an ELD log', correct: false, why: 'Not one of the road test skills.' },
          { text: 'Coupling and uncoupling combination units', correct: true, why: 'Required if they will drive combinations.' },
          { text: 'Changing a tire on the roadside', correct: false, why: 'Not one of the road test skills.' },
          { text: 'Talking with a customer at the dock', correct: false, why: 'Not one of the road test skills.' }
        ] } }
      ] },
      check: hiringChecks([
        { t: 'scenario', q: 'The clinic says a new driver\'s sample "looks fine". Can they drive?', o: ['Yes, a clean sample is enough', 'Yes, if a trainer rides along', 'No, not until a verified negative', 'No, not until 30 days have passed'], a: 2, e: 'Only a verified negative result from the MRO or service agent allows safety-sensitive work (382.301).' },
        { t: 'scenario', q: 'A driver shows a road test certificate from a carrier 2 years ago, same type of truck. May you accept it?', o: ['No, it must be from this year', 'Yes, it was issued within 3 years', 'No, a CDL is the accepted substitute', 'Yes, but just for local work'], a: 1, e: 'A road test certificate issued within the past 3 years may be accepted as an equivalent (391.33).' },
        { t: 'wwyd', q: 'Two MVRs are back, one is still pending; all other checks are done. Company policy allows it. You:', o: ['Hold the driver until all MVRs arrive', 'Release; track the last MVR by day 30', 'Release; skip the last MVR', 'Ask the driver to bring a copy'], a: 1, e: 'MVRs have 30 days from the start of employment. Track the deadline and record any good-faith efforts.' }
      ]),
      takeaways: ['Verified negative drug test before any safety-sensitive work.', 'Road test, or a CDL or certificate equivalent, except for doubles, triples and tanks.', 'Release in writing with a checklist; know what has 30 days.'],
      tips: ['Name the person who released the driver and the time.', 'Track 30-day items on a calendar.'],
      mistakes: ['Treating "sample collected" as a result.', 'Accepting a CDL for a doubles job.']
    },

    /* ---------- l6: disqualification and staying qualified ---------- */
    {
      id: 'l6', title: 'Staying Qualified: Disqualifications and the Yearly Cycle', minutes: 15,
      objectives: ['Recognize when a driver is disqualified', 'Explain the driver\'s duty to report a suspension', 'Plan the checks that repeat every year'],
      body: [
        `Being qualified isn\'t a one-time event. A driver can lose it any day, and some checks come back every year.`,
        { h: 'Disqualified (391.15)' },
        { table: { head: ['Reason', 'How long'], rows: [
          ['License suspended, revoked or withdrawn', 'Until restored'],
          ['On duty: driving a CMV under the influence (0.04+ or state law), or refusing the state\'s test', '1 year first time; 3 years if again within 3 years'],
          ['On duty: driving under a listed drug, or having or using one', '1 year (6 months if only transporting or possessing); 3 years if again'],
          ['Leaving the scene of an accident in a CMV', '1 year; 3 years if again'],
          ['A felony involving a CMV', '1 year; 3 years if again'],
          ['Convicted of violating an out-of-service order', '90 days to 1 year the first time; 1 to 5 years for a second within 10 years']
        ] } },
        { callout: { kind: 'warning', title: 'The driver must tell you', text: 'A driver who gets a notice that their license is suspended, revoked or withdrawn must tell the carrier before the end of the next business day (391.15(b)(2)). Make sure every driver knows who to tell.' } },
        { h: 'The yearly cycle' },
        { ig: 'process', icon: 'rotate', title: 'Every 12 months', items: [
          { icon: 'file', t: 'MVR', d: 'From each licensing state' },
          { icon: 'search', t: 'Review', d: 'Name and date in the file' },
          { icon: 'shield', t: 'Clearinghouse', d: 'At least one query' },
          { icon: 'clipboard', t: 'Medical', d: 'Track the expiry date' }
        ] },
        { compare: {
          yes: { title: 'A calendar that works', items: ['Each driver\'s MVR and review due date on a list', '30-day warning before it is due', 'Medical expiry dates shared with dispatch'] },
          no: { title: 'Finding out at audit', items: ['Reviews done "when there\'s time"', 'Expired medical found at a roadside inspection', 'A suspension discovered at the yearly MVR'] }
        } }
      ],
      example: { title: 'The Friday text', text: 'Driver 460 texted dispatch on a Friday night: a court letter said their license was suspended for unpaid fines. Dispatch forwarded it to safety at once and took the driver off Monday\'s load. Safety confirmed the suspension with the state on Monday. The driver paid the fines, the license was restored on Thursday, a new MVR confirmed it, and the driver went back on the board.' },
      practical: { title: 'Qualified today?', blocks: [
        { h: '1. Disqualified or not?' },
        { exercise: { type: 'classify', prompt: 'Is the driver disqualified under 391.15?', categories: ['Disqualified', 'Not disqualified', 'Ask safety to check'], items: [
          { text: 'License suspended last week, not yet restored', answer: 'Disqualified', why: 'Disqualified until the license is restored.' },
          { text: 'Convicted of leaving the scene of a CMV crash', answer: 'Disqualified', why: 'A listed disqualifying offense.' },
          { text: 'One speeding ticket in a car, paid', answer: 'Not disqualified', why: 'Not a 391.15 offense; weigh it at review.' },
          { text: 'Charged, not yet convicted, of a CMV felony', answer: 'Ask safety to check', why: 'Disqualification follows conviction; safety decides next steps.' }
        ] } },
        { h: '2. The deadline' },
        { exercise: { type: 'extract', prompt: 'Read and answer.', sourceLabel: 'Driver 462', source: 'Suspension notice received: Thursday afternoon.\nNo holidays.', fields: [
          { label: 'Tell the carrier by the end of which day?', accept: ['friday', 'fri'] }
        ] } },
        { h: '3. How long?' },
        { exercise: { type: 'choose', prompt: 'A driver is convicted of a first violation of an out-of-service order (no hazmat or passengers). The disqualification is:', options: [
          { text: '6 months exactly', correct: false, why: 'Six months is a possession-only drug case.' },
          { text: '1 to 5 years', correct: false, why: 'That is a second violation within 10 years.' },
          { text: '3 years', correct: false, why: 'Three years is a repeat disqualifying offense.' },
          { text: '90 days to 1 year', correct: true, why: 'First OOS order violation (391.15(d)).' }
        ] } },
        { h: '4. Build the calendar' },
        { exercise: { type: 'multi', prompt: 'What goes on each driver\'s yearly safety calendar? Select all that apply.', options: [
          { text: 'MVR request and review due date', correct: true, why: 'Every 12 months (391.25).' },
          { text: 'Clearinghouse query', correct: true, why: 'At least once a year (382.701).' },
          { text: 'A new employment application', correct: false, why: 'The application is made once.' },
          { text: 'Medical certificate expiry', correct: true, why: 'Expired means not qualified.' },
          { text: 'A new pre-employment drug test', correct: false, why: 'Pre-employment testing is done once, at hire.' },
          { text: 'A new road test', correct: false, why: 'Not repeated each year by the rules.' },
          { text: 'A new PSP report', correct: false, why: 'Carriers may request PSP only for pre-employment screening.' }
        ] } }
      ] },
      check: hiringChecks([
        { t: 'scenario', q: 'A driver is convicted of driving a CMV with 0.05 alcohol concentration, a first offense. Disqualified for:', o: ['90 days', '6 months', '1 year', '3 years'], a: 2, e: 'A first disqualifying offense under 391.15(c) means 1 year. A second within 3 years means 3 years.' },
        { t: 'wwyd', q: 'A driver mentions on Monday that a suspension letter came last Wednesday. You:', o: ['Note it for the next yearly review', 'Take them off the board and tell safety', 'Let them finish the week, then check', 'Ask them to call the state themselves'], a: 1, e: 'A suspended license disqualifies the driver until restored. Safety confirms with the state.' },
        { t: 'scenario', q: 'Which check repeats every 12 months for every driver?', o: ['The road test', 'The employment application', 'The pre-employment drug test', 'The MVR and its review'], a: 3, e: '391.25 requires a new MVR and a documented review at least every 12 months.' }
      ]),
      takeaways: ['Suspended license = disqualified until restored.', 'Listed offenses: 1 year first, 3 years repeat; OOS order violations 90 days to 1 year first.', 'Yearly: MVR and review, Clearinghouse query; track medical expiry.'],
      tips: ['Tell drivers exactly who to notify about a suspension.', 'Put a 30-day warning on every yearly due date.'],
      mistakes: ['Waiting for the yearly MVR to find a suspension.', 'Letting a driver finish the week while disqualified.']
    }
  ]
});

SAFETY_ADV.modules.push({
  id: 'm6', title: 'Hiring Decisions', summary: 'Reading a driver\'s history, handling gaps and red flags, and auditing new-hire files.',
  lessons: [
    /* ---------- l1: reading the history ---------- */
    {
      id: 'l1', title: 'Reading MVR, PSP and History Together', minutes: 16,
      objectives: ['Weigh a driver\'s record against written hiring standards', 'Separate disqualifying facts from judgment calls', 'Record a hiring decision so it is consistent and defensible'],
      body: [
        `The rules set a floor: a driver must not be disqualified, and the yearly review must give **great weight** to speeding, reckless driving and impaired driving (391.25). Above the floor, each carrier writes its own hiring standards. The job is to apply them the same way to every applicant.`,
        { h: 'Three kinds of finding' },
        { table: { head: ['Kind', 'Example', 'Decision'], rows: [
          ['Rule: disqualifying', 'License suspended; DUI in a CMV within the period', 'Cannot drive. No judgment involved'],
          ['Rule: prohibited', 'Clearinghouse violation without completed return-to-duty', 'Cannot do safety-sensitive work'],
          ['Company standard', 'Three moving violations in 3 years; two preventable crashes', 'Apply the written standard'],
          ['Judgment', 'A PSP crash with a credible non-preventable explanation', 'Decide, document why']
        ] } },
        { h: 'One applicant, three records' },
        { dialog: [
          ['Recruiter', 'Driver 470 has 8 years experience. Can we hire?'],
          ['Safety analyst', 'MVR: one speeding ticket, 11 over, 2 years ago. PSP: 14 inspections, two with violations, both a lamp out. One crash, towed, non-preventable per the previous employer. Clearinghouse: no record.'],
          ['Recruiter', 'So?'],
          ['Safety analyst', 'Our standard allows up to two minor moving violations in 3 years and no preventable crashes. He meets it. I\'ll note the crash explanation in the file.']
        ] },
        { compare: {
          yes: { title: 'Consistent and defensible', items: ['Written standards, same for every applicant', 'Decision note: what was found, which standard, who decided, when', 'Explanations recorded for anything unusual'] },
          no: { title: 'Inconsistent', items: ['"We need drivers this week, let it go"', 'Different answers for the same record', 'No note on why a record was accepted'] }
        } },
        { callout: { kind: 'info', title: 'Turning someone down because of a report', text: 'If the decision is based on a report from a background screening company, the Fair Credit Reporting Act requires set notice steps before and after the decision. Follow your HR or legal process.' } }
      ],
      example: { title: 'The hot week', text: 'In a week with 12 open trucks, an applicant had two speeding convictions over 15 mph in 18 months. The company standard said no. Operations asked for an exception. The safety manager held the line and wrote why. Two months later an audit sampled the file; the consistent notes were praised.' },
      practical: { title: 'Decide and record', blocks: [
        { h: '1. Rule, standard or judgment?' },
        { exercise: { type: 'classify', prompt: 'Which kind of finding is each?', categories: ['Rule', 'Company standard', 'Judgment'], items: [
          { text: 'License currently suspended', answer: 'Rule', why: 'A suspended license disqualifies the driver under 391.15.' },
          { text: 'Four moving violations in 3 years; policy allows two', answer: 'Company standard', why: 'The written policy decides.' },
          { text: 'A crash the previous employer called non-preventable', answer: 'Judgment', why: 'Weigh the explanation and document it.' },
          { text: 'Clearinghouse violation, return-to-duty not complete', answer: 'Rule', why: 'Prohibited from safety-sensitive work.' },
          { text: 'Gap of 5 months between jobs, explained as family leave', answer: 'Judgment', why: 'A reasonable explanation; record it and decide.' }
        ] } },
        { h: '2. Write the decision note' },
        { exercise: { type: 'multi', prompt: 'What belongs in a hiring decision note? Select all that apply.', options: [
          { text: 'What the records showed', correct: true, why: 'The facts behind the decision.' },
          { text: 'Which written standard was applied', correct: true, why: 'Naming the standard shows every applicant is treated the same.' },
          { text: 'Who decided and when', correct: true, why: 'Accountability for the decision.' },
          { text: 'The recruiter\'s opinion of the driver\'s personality', correct: false, why: 'Not a safety fact.' },
          { text: 'How urgently operations needed drivers', correct: false, why: 'Need doesn\'t change the standard.' }
        ] } },
        { h: '3. Apply the standard' },
        { exercise: { type: 'extract', prompt: 'Standard: max 2 moving violations in 3 years; no preventable crashes in 3 years.', sourceLabel: 'Driver 472 records', source: 'MVR: speeding (2025), improper lane change (2024), following too closely (2024).\nPSP: no crashes.\nClearinghouse: no record.', fields: [
          { label: 'Moving violations in 3 years', accept: ['3', 'three'] },
          { label: 'Meets the standard? (yes/no)', accept: ['no'] }
        ] } },
        { h: '4. The exception request' },
        { exercise: { type: 'choose', prompt: 'Operations asks to hire an applicant who fails the written standard "just this once". You:', options: [
          { text: 'Agree, but keep it off the decision note', correct: false, why: 'Hidden exceptions are indefensible.' },
          { text: 'Agree, since operations owns hiring needs', correct: false, why: 'Safety owns the qualification standard.' },
          { text: 'Decline and record the request and the reason', correct: true, why: 'Consistency is what makes decisions defensible.' },
          { text: 'Ask the applicant to apply again next week', correct: false, why: 'The record will be the same.' }
        ] } }
      ] },
      check: hiringChecks([
        { t: 'scenario', q: 'What must the yearly MVR review give great weight to?', o: ['Parking tickets and fines', 'Speeding, reckless and impaired driving', 'The number of states driven in', 'Gaps between jobs on the application'], a: 1, e: '391.25(b)(2) names speeding, reckless driving and driving under the influence as signs of disregard for public safety.' },
        { t: 'wwyd', q: 'Two applicants have the same record. One was hired last month. Today\'s should be:', o: ['Decided by how busy operations is', 'Decided by the newest recruiter', 'Decided the same way, by the standard', 'Turned down to be on the safe side'], a: 2, e: 'Written standards applied the same way make decisions consistent and defensible.' },
        { t: 'scenario', q: 'A PSP crash has a credible non-preventable explanation. You:', o: ['Reject the driver: a crash is a crash', 'Decide and record the explanation', 'Give it no weight, as PSP is voluntary', 'Ask the driver to delete it from PSP'], a: 1, e: 'A listed crash is not proof of fault. Weigh the explanation, then document it.' }
      ]),
      takeaways: ['Rules set the floor; written company standards go above it.', 'Separate rule, standard and judgment.', 'Record facts, standard, decider and date.'],
      tips: ['Keep the hiring standard on one page.', 'Record exception requests, even refused ones.'],
      mistakes: ['Different answers for the same record.', 'Lowering the standard in a busy week.']
    },

    /* ---------- l2: gaps and red flags ---------- */
    {
      id: 'l2', title: 'Gaps, Red Flags and Missing Answers', minutes: 16,
      objectives: ['Handle previous employers who don\'t answer', 'Follow up on a drug and alcohol history', 'Spot red flags and ask about them fairly'],
      body: [
        { h: 'When an employer doesn\'t answer' },
        { ig: 'process', icon: 'phone', title: 'Good-faith effort', items: [
          { icon: 'file', t: 'Request', d: 'With the driver\'s release and your contact details' },
          { icon: 'phone', t: 'Follow up', d: 'Calls and emails, each logged with a date' },
          { icon: 'alert', t: 'Report', d: 'Non-response can be reported to FMCSA' },
          { icon: 'clipboard', t: 'File', d: 'Every attempt in the investigation file by day 30' }
        ] },
        `A missing answer doesn\'t block the hire by itself, if your efforts are documented. A company policy may still require it.`,
        { h: 'Drug and alcohol history that needs follow-up' },
        { table: { head: ['Finding', 'What you need'], rows: [
          ['Violation, return-to-duty completed, follow-up tests remaining', 'The follow-up testing plan from the previous employer; you manage the remaining tests'],
          ['Violation, previous employer doesn\'t know if the SAP process was finished', 'Proof of completing the SAP referral, directly from the driver'],
          ['Violation, return-to-duty not completed', 'Prohibited: no safety-sensitive work'],
          ['Previous job in another DOT mode', 'Ask that employer directly; it is not in the Clearinghouse']
        ] } },
        { h: 'Red flags, asked fairly' },
        { compare: {
          yes: { title: 'Ask', items: ['"Your PSP shows an inspection in Texas in 2025. The application doesn\'t list that job. Tell me about it."', '"There\'s a gap from March to October 2024. What were you doing?"'] },
          no: { title: 'Don\'t', items: ['Assume the worst and reject without asking', 'Ask about things that aren\'t job-related', 'Ignore a mismatch because the driver is needed'] }
        } },
        { table: { head: ['Red flag', 'Ask about'], rows: [
          ['Inspections under a carrier not on the application', 'An unlisted employer'],
          ['Gaps in employment', 'What happened; possible unlisted driving jobs'],
          ['Many short jobs', 'Reasons for leaving'],
          ['Accidents on the PSP not on the application', 'What happened; why it was left off']
        ] } }
      ],
      example: { title: 'The unlisted carrier', text: 'Driver 480\'s PSP showed two inspections under a carrier that wasn\'t on the application. Asked, the driver said it was a 3-month job they forgot. Safety added it, sent a history request and ran the check. The employer replied with no issues, and the file now matched the records.' },
      practical: { title: 'Work the gaps', blocks: [
        { h: '1. What do you need?' },
        { exercise: { type: 'classify', prompt: 'Match the finding to the next step.', categories: ['Get follow-up plan', 'Get SAP proof from the driver', 'No safety-sensitive work'], items: [
          { text: 'Return-to-duty done, 4 follow-up tests left', answer: 'Get follow-up plan', why: 'You take over the remaining follow-up tests.' },
          { text: 'Past employer fired them after a positive and doesn\'t know what followed', answer: 'Get SAP proof from the driver', why: 'The driver provides proof of finishing the SAP referral.' },
          { text: 'Clearinghouse shows "prohibited"', answer: 'No safety-sensitive work', why: 'Return-to-duty is not complete.' }
        ] } },
        { h: '2. Good-faith log' },
        { exercise: { type: 'order', prompt: 'Order the good-faith steps for a silent employer.', items: ['Send the request with the driver\'s release', 'Follow up by phone and email, logging dates', 'Send a final written request', 'Report non-response to FMCSA', 'File every attempt by day 30'] } },
        { h: '3. Fair or not?' },
        { exercise: { type: 'classify', prompt: 'Is the question fair and job-related?', categories: ['Fair', 'Not appropriate'], items: [
          { text: '"Tell me about the gap from March to October."', answer: 'Fair', why: 'A gap may hide an unlisted driving job.' },
          { text: '"Why isn\'t the Texas carrier on your application?"', answer: 'Fair', why: 'It checks an unlisted employer.' },
          { text: '"Are you planning to have children soon?"', answer: 'Not appropriate', why: 'Not job-related; leave it out.' },
          { text: '"What happened in the crash on your PSP?"', answer: 'Fair', why: 'It asks for the facts behind a record.' }
        ] } },
        { h: '4. The silent employer' },
        { exercise: { type: 'choose', prompt: 'Day 28: one previous employer still hasn\'t answered despite four logged attempts. Your policy allows hiring on documented efforts. You:', options: [
          { text: 'Remove the driver until the employer answers', correct: false, why: 'Not required when efforts are documented and policy allows.' },
          { text: 'File the attempts and report the non-response', correct: true, why: 'Documented good faith satisfies the rule.' },
          { text: 'Ask the driver to get the employer to reply', correct: false, why: 'Fine to ask, but it doesn\'t replace your record.' },
          { text: 'Mark the history as clean in the file', correct: false, why: 'Silence is not a clean record.' }
        ] } }
      ] },
      check: hiringChecks([
        { t: 'scenario', q: 'A driver completed return-to-duty but has follow-up tests left. Before hiring, you need:', o: ['A new SAP evaluation', 'The follow-up testing plan', 'A note from the driver\'s doctor', 'Nothing more; it is finished'], a: 1, e: 'The new employer requests the follow-up testing plan from the previous employer and manages the remaining tests.' },
        { t: 'wwyd', q: 'A PSP shows inspections under a carrier missing from the application. You:', o: ['Reject the driver for lying', 'Skip the question, as PSP use is voluntary', 'Ask the driver and add the employer', 'Ask the carrier to delete the records'], a: 2, e: 'Ask fairly, add the employer and run the history check on it.' },
        { t: 'scenario', q: 'A previous employer was a regional airline (FAA). Where is their drug and alcohol history?', o: ['In the FMCSA Clearinghouse', 'On the driver\'s PSP report', 'From the airline directly', 'On the state MVR'], a: 2, e: 'Other DOT modes are not in the Clearinghouse; ask them directly (391.23(e)(4)(ii)).' }
      ]),
      takeaways: ['Documented good faith covers a silent employer.', 'Follow-up plans and SAP proof complete the drug and alcohol picture.', 'Ask about red flags fairly and record the answers.'],
      tips: ['Log every attempt the day it happens.', 'Check PSP carriers against the application.'],
      mistakes: ['Treating silence as a clean record.', 'Rejecting without asking about a mismatch.']
    },

    /* ---------- l3: auditing new-hire files ---------- */
    {
      id: 'l3', title: 'Auditing New-Hire Files', minutes: 16,
      objectives: ['Audit a new-hire DQ file and investigation file', 'Find missed deadlines and missing documents', 'Fix gaps the right way'],
      body: [
        `Auditors sample files. A good internal audit finds the same gaps first. Two files per driver: the **DQ file** and the separate **driver investigation history file**. Drug and alcohol records stay in their own confidential file.`,
        { h: 'Audit checklist' },
        { table: { head: ['Item', 'Check', 'Deadline'], rows: [
          ['Application', 'Complete, signed, 10-year CMV history for CDL', 'Before hire'],
          ['MVR at hire', 'Each state, 3 years', 'Within 30 days of start'],
          ['CDLIS MVR check', 'Self-certification and medical verified', 'Before the first drive'],
          ['Previous-employer history', 'Replies or good-faith log', 'Within 30 days of start'],
          ['Clearinghouse', 'Full query, consent kept', 'Before the first drive'],
          ['Drug test', 'Verified negative (in the D&A file)', 'Before the first drive'],
          ['Medical', 'Certificate and Registry check', 'Before the first drive'],
          ['Road test', 'Certificate or accepted equivalent copy', 'Before the first drive'],
          ['Annual', 'MVR and review note with name and date', 'Every 12 months']
        ] } },
        { h: 'Fixing a gap' },
        { compare: {
          yes: { title: 'Right fix', items: ['Do the missing check now, dated today', 'Note when the gap was found and why', 'Fix the process so it doesn\'t repeat'] },
          no: { title: 'Wrong fix', items: ['Back-date a document', 'Write "done" without proof', 'Remove the file from the audit sample'] }
        } },
        { callout: { kind: 'warning', title: 'Never back-date', text: 'A late check, done and dated honestly, is a finding. A back-dated document is falsification.' } },
        { h: 'Read the dates' },
        { msg: { kind: 'note', title: 'File · driver 490', text: 'Started: April 1. First drive: April 1, 16:00.\nDrug test verified negative: April 2, 09:00.\nMVRs filed: April 20. History replies: April 28.\nRoad test: April 1, 10:00. Medical + Registry: March 28.' } },
        `The driver drove on April 1 before the verified negative on April 2: a violation. Everything else met its deadline.`
      ],
      example: { title: 'Five files, two findings', text: 'A safety analyst audited five new-hire files before an outside audit. Two findings: one missing review note on a yearly MVR, and one previous-employer check with no record of attempts. Both were done and dated that week, the reasons recorded, and the checklist was added to the release step. The outside audit sampled the same files with no new findings.' },
      practical: { title: 'Audit the files', blocks: [
        { h: '1. Which file?' },
        { exercise: { type: 'classify', prompt: 'Where does each record belong?', categories: ['DQ file', 'Investigation history file', 'Drug and alcohol file'], items: [
          { text: 'Road test certificate', answer: 'DQ file', why: 'Part of qualification (391.51).' },
          { text: 'Previous employer\'s safety performance reply', answer: 'Investigation history file', why: '391.53 keeps it separate.' },
          { text: 'Pre-employment drug test result', answer: 'Drug and alcohol file', why: 'Kept confidential under Part 382.' },
          { text: 'Annual MVR and review note', answer: 'DQ file', why: '391.25(c) places it in the DQ file.' },
          { text: 'Log of attempts to reach a silent employer', answer: 'Investigation history file', why: 'Good-faith efforts are recorded there.' }
        ] } },
        { h: '2. Find the violation' },
        { exercise: { type: 'extract', prompt: 'Audit the dates.', sourceLabel: 'File · driver 492', source: 'Started: May 4. First drive: May 6.\nClearinghouse full query: May 7.\nDrug test verified negative: May 5.\nMVRs filed: May 30.\nRoad test: May 4.', fields: [
          { label: 'Which check was late?', accept: ['clearinghouse', 'clearinghouse query', 'clearinghouse full query', 'the clearinghouse query', 'full query'] },
          { label: 'Days the driver drove before it', accept: ['1', 'one'] }
        ] } },
        { accordion: [{ title: 'Show the working', text: 'The full query must come before the first drive (May 6). It was run May 7, one day late. The drug test (May 5) was in time, and the MVRs (May 30) were within 30 days of May 4.' }] },
        { h: '3. The right fix' },
        { exercise: { type: 'choose', prompt: 'An annual review note is missing for a driver whose MVR was pulled 3 months ago. You:', options: [
          { text: 'Write a note dated 3 months ago', correct: false, why: 'Back-dating a review note is falsification.' },
          { text: 'Review it today, date it today and note the gap', correct: true, why: 'An honest, dated fix plus a record.' },
          { text: 'Wait for next year\'s MVR and review then', correct: false, why: 'Leaves the gap open for 9 months.' },
          { text: 'Take the file out of the audit sample', correct: false, why: 'Hiding a file is worse than the gap.' }
        ] } },
        { h: '4. Order the audit' },
        { exercise: { type: 'order', prompt: 'Order an internal file audit.', items: ['Pick a sample of new-hire files', 'Check each item against its deadline', 'Record findings with dates', 'Fix gaps honestly, dated today', 'Change the process so it doesn\'t repeat'] } }
      ] },
      check: hiringChecks([
        { t: 'scenario', q: 'Where does a previous employer\'s safety performance reply go?', o: ['In the separate investigation file', 'In the DQ file next to the yearly MVR', 'In the confidential drug and alcohol file', 'In the driver\'s personnel and payroll file'], a: 0, e: 'Safety performance history replies go in the driver investigation history file (391.53).' },
        { t: 'wwyd', q: 'An audit finds a driver drove a day before the full Clearinghouse query. You:', o: ['Back-date the query to the start date', 'Record the finding and fix the release step', 'Remove the file from the audit sample', 'Re-run the query today and close the matter'], a: 1, e: 'Record the finding honestly and change the process so a driver can\'t be released before the query.' },
        { t: 'scenario', q: 'Which deadline is "within 30 days of the start of employment"?', o: ['The drug test result', 'The Clearinghouse full query', 'The MVRs from each state', 'The road test certificate'], a: 2, e: 'MVRs and previous-employer replies have 30 days. The drug test, query, medical and road test come before the first drive.' }
      ]),
      takeaways: ['Audit both the DQ file and the investigation file.', 'Before the first drive vs within 30 days: know which is which.', 'Fix gaps today, dated today; never back-date.'],
      tips: ['Audit a sample of new-hire files every quarter.', 'Put the release checklist at the first-drive step.'],
      mistakes: ['Back-dating a missing document.', 'Releasing a driver before the full query.']
    }
  ]
});
