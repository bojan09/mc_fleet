/* ===========================================================================
   LESSON DEPTH — Security Beginner and Operations Beginner.
   First-level lessons get exercises and short worked cases rather than
   more reading. Existing questions keep their positions, so saved progress
   and review ids stay valid. Uses deepen() from 03zzz9z-lesson-depth.js.
   All companies, people, loads and amounts are fictional.
   =========================================================================== */
deepen('security.m1.l1', {
  minutes: 17,
  body: [
    { h: 'Worked call: verify, then share' },
    { dialog: [
      ['Caller', 'Hi, it\'s Mike in T-214. Where\'s trailer TR-618 parked? I need to hook it.'],
      ['Coordinator', 'Hi Mike. I\'ll call you right back on the number we have for you.'],
      ['Coordinator', '(calls the number on file) Mike, did you just call about TR-618?'],
      ['Mike', 'Yes, that was me. Phone\'s fine.'],
      ['Coordinator', 'Thanks. It\'s at the Joliet yard, row C.']
    ] },
    `A call-back to the number on file takes one minute and proves who is asking. If Mike had said "I didn't call", the coordinator would have shared nothing and told security.`
  ],
  practiceTitle: 'Who gets the answer?',
  practice: [
    { exercise: { type: 'classify', prompt: 'Share, verify first, or refuse?', categories: ['Share now', 'Verify first', 'Refuse and report'], items: [
      { text: 'Your own dispatcher asks in the company system for TR-618\'s location', answer: 'Share now', why: 'A known colleague in a company system.' },
      { text: 'A caller says they\'re the driver, from an unknown number', answer: 'Verify first', why: 'Call back on the number on file.' },
      { text: 'A stranger asks which trailers hold electronics this week', answer: 'Refuse and report', why: 'Nobody outside needs that information.' },
      { text: 'The broker on the rate con asks for an ETA on their load', answer: 'Verify first', why: 'Check the caller matches the broker contact on file.' },
      { text: 'A "new driver" emails asking for the yard gate code', answer: 'Refuse and report', why: 'Gate codes never go out by email.' },
      { text: 'Your shift lead asks for the seal number on the case record', answer: 'Share now', why: 'A colleague with a work need.' }
    ] } },
    { exercise: { type: 'order', prompt: 'Put the verification steps in order.', items: [
      'Say you will call back',
      'Find the number already on file',
      'Call that number and confirm the request',
      'Share only what they need'
    ] } },
    { exercise: { type: 'choose', prompt: 'The caller gets angry when you say you will call back. What do you do?', options: [
      { text: 'Stay calm and still call back on the number on file', correct: true, why: 'Pressure is a common trick; the check protects everyone.' },
      { text: 'Give the location so they calm down', correct: false, why: 'Angry pressure is exactly how thieves get information.' },
      { text: 'Hang up and ignore any later calls', correct: false, why: 'A real driver may need help; call back.' },
      { text: 'Ask them to email you instead', correct: false, why: 'Email is just as easy to fake.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Which number do you use to call back a caller?', o: ['The one already on file', 'The one on caller ID', 'The one they read out to you', 'The one in their last text'], a: 0, e: 'Only a number you had before the call can\'t be faked by the caller.' },
    { t: 'scenario', q: 'You call back and the driver says they never called. What do you do?', o: ['Share nothing and tell security', 'Give the location to the first caller anyway', 'Tell the driver it was probably a mix-up', 'Change the trailer location record'], a: 0, e: 'Someone pretended to be the driver; security needs to know.' },
    { t: 'mc', q: 'Why share only what the person needs?', o: ['Less shared means less to leak', 'It keeps calls short for billing', 'Drivers prefer short answers', 'It saves space in the notes'], a: 0, e: 'Need to know limits harm if information gets out.' }
  ],
  takeaways: ['Call back on the number on file before sharing.', 'Share only what the person needs.'],
  tips: ['Keep driver and vendor numbers where you can find them fast.'],
  mistakes: ['Trusting caller ID or a number the caller gives you.']
});

deepen('security.m1.l2', {
  minutes: 17,
  body: [
    { h: 'Spot the tricks' },
    { table: { head: ['Message', 'Trick used'], rows: [
      ['"I\'m the new manager, I need the fuel card list in 10 minutes."', 'Authority and urgency'],
      ['"IT here, read me the code we just sent you."', 'Pretending to be IT'],
      ['"Our bank changed, please pay the new account today."', 'Payment change and urgency'],
      ['"Hey, it\'s Joe from the Dallas terminal, quick favour…"', 'Friendly name-dropping']
    ] } },
    `Each one pushes you to act fast or skip a check. When you feel rushed, slow down and verify.`
  ],
  practiceTitle: 'Don\'t get tricked',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which trick is this?', categories: ['Urgency or authority', 'Pretending to be IT', 'Payment change'], items: [
      { text: '"The CEO needs this right now, no time to check."', answer: 'Urgency or authority', why: 'Pressure from a big name.' },
      { text: '"Read me the six-digit code you just got."', answer: 'Pretending to be IT', why: 'Real IT never asks for your code.' },
      { text: '"Please send this week\'s payment to our new bank."', answer: 'Payment change', why: 'A classic way to steal payments.' },
      { text: '"Do it in the next five minutes or you\'ll be in trouble."', answer: 'Urgency or authority', why: 'Threats and deadlines push you to skip checks.' },
      { text: '"Install this tool so I can fix your computer."', answer: 'Pretending to be IT', why: 'Remote tools give strangers access.' },
      { text: '"Update our account number before paying invoice 4471."', answer: 'Payment change', why: 'Bank changes need a call to a known number.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A caller from "IT" asks for the code your phone just received. What do you do?', options: [
      { text: 'Refuse, hang up, and report it to IT on the known number', correct: true, why: 'The code lets someone into your account.' },
      { text: 'Read it out; IT needs it to help', correct: false, why: 'Real IT never asks for sign-in codes.' },
      { text: 'Text it to them instead', correct: false, why: 'Sharing it by text is just as dangerous.' },
      { text: 'Give half the code to be safe', correct: false, why: 'Any part helps an attacker.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'Which are warning signs of social engineering? Select all that apply.', options: [
      { text: 'Pressure to act right now', correct: true, why: 'Urgency stops you checking.' },
      { text: 'A request to skip the normal process', correct: true, why: 'Rules exist to stop fraud.' },
      { text: 'Asking for codes or passwords', correct: true, why: 'Nobody legitimate needs them.' },
      { text: 'A colleague using the normal ticket system', correct: false, why: 'That follows the usual process.' },
      { text: 'A vendor sending an invoice to the usual account', correct: false, why: 'Nothing about the request has changed.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What should you do when a request makes you feel rushed?', o: ['Slow down and verify', 'Act fast to avoid trouble', 'Ask a colleague to do it', 'Do half now, half later'], a: 0, e: 'Urgency is the attacker\'s main tool.' },
    { t: 'scenario', q: 'A "new manager" emails asking for the driver phone list. You don\'t know them. What do you do?', o: ['Check with your lead before sending anything', 'Send it, since managers can usually see staff lists', 'Reply to the same email asking them to confirm', 'Send only the names, without the numbers'], a: 0, e: 'Confirm the person and the need through someone you know.' },
    { t: 'mc', q: 'Why report a trick you stopped?', o: ['Others may be targeted next', 'You get a reward for it', 'It is needed for your pay', 'It cancels the caller\'s phone'], a: 0, e: 'A report helps security warn colleagues.' }
  ],
  takeaways: ['Urgency, authority and payment changes are warning signs.', 'Never share codes; verify through a known contact.'],
  tips: ['Say "I\'ll call you back" whenever you feel pushed.'],
  mistakes: ['Reading out a sign-in code to someone claiming to be IT.']
});

deepen('security.m1.l3', {
  minutes: 15,
  body: [
    { h: 'What to share with whom' },
    { table: { head: ['Who asks', 'Share', 'Don\'t share'], rows: [
      ['Repair shop for T-411', 'Unit number, location, problem, driver\'s first name', 'Load value, home address'],
      ['Customer on their load', 'ETA, status', 'Driver\'s phone or route home'],
      ['Driver group chat', 'General safety tips', 'Load values, gate codes, addresses'],
      ['Unknown caller', 'Nothing until verified', 'Anything about loads or drivers']
    ] } }
  ],
  practiceTitle: 'Protect the information',
  practice: [
    { exercise: { type: 'classify', prompt: 'Is this okay to share?', categories: ['Okay to share', 'Don\'t share', 'Verify first'], items: [
      { text: 'Unit number and location to the shop fixing it', answer: 'Okay to share', why: 'The shop needs it to do the repair.' },
      { text: 'A driver\'s home address to a caller', answer: 'Don\'t share', why: 'Private and not needed by callers.' },
      { text: 'Load value in the driver group chat', answer: 'Don\'t share', why: 'It advertises valuable freight.' },
      { text: 'An ETA to someone saying they\'re the customer', answer: 'Verify first', why: 'Confirm they are the real customer contact.' },
      { text: 'General winter safety tips to all drivers', answer: 'Okay to share', why: 'Nothing sensitive in it.' },
      { text: 'Gate code to a "new driver" on the phone', answer: 'Verify first', why: 'Confirm with the lead before any access is given.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A colleague offers their login so you can cover their board. What do you do?', options: [
      { text: 'Use your own login and ask for the access you need', correct: true, why: 'Shared logins hide who did what.' },
      { text: 'Use theirs; it\'s just for today', correct: false, why: 'Actions can\'t be traced to the right person.' },
      { text: 'Write their password down for later', correct: false, why: 'That spreads the password further.' },
      { text: 'Share your login back with them', correct: false, why: 'Two shared logins double the problem.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'Which habits protect information? Select all that apply.', options: [
      { text: 'Lock your screen when you step away', correct: true, why: 'Stops others reading or using it.' },
      { text: 'Keep printouts with load details off the counter', correct: true, why: 'Visitors can read them.' },
      { text: 'Use your own login every time', correct: true, why: 'Each action stays traceable to one person.' },
      { text: 'Post load values in group chats for speed', correct: false, why: 'Group chats leak easily.' },
      { text: 'Leave your password on a sticky note', correct: false, why: 'Anyone passing can read it.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What does a repair shop need from you?', o: ['Unit, location and the problem', 'The load value and driver\'s address', 'The full list of company trucks', 'Your login to see the work order'], a: 0, e: 'Give what the job needs and no more.' },
    { t: 'scenario', q: 'You step away from your desk for coffee. What do you do first?', o: ['Lock your screen', 'Leave it open for your colleague', 'Turn off the monitor only', 'Log out of your phone'], a: 0, e: 'A locked screen stops others seeing or using your session.' },
    { t: 'mc', q: 'Why keep load values out of group chats?', o: ['Chats can be forwarded or seen by outsiders', 'Drivers are not cleared to know what a load is worth', 'Chat apps delete older messages automatically', 'Values change too often to post'], a: 0, e: 'Valuable load details attract thieves if they leak.' }
  ],
  takeaways: ['Share only what the job needs.', 'Own login, locked screen, nothing sensitive in chats.'],
  tips: ['Before sharing, ask: does this person need this to do their job?'],
  mistakes: ['Using a colleague\'s login to save time.']
});

deepen('security.m2.l2', {
  minutes: 16,
  body: [
    { h: 'Worked seal check' },
    { table: { head: ['Step', 'What the driver does', 'Example'], rows: [
      ['View', 'Look at the seal for damage', 'No cracks or marks'],
      ['Verify', 'Compare the number to the BOL, digit by digit', 'Seal 0417382, BOL 0417382: match'],
      ['Tug', 'Pull the seal firmly', 'Holds'],
      ['Twist', 'Twist to check it isn\'t cut and glued', 'Doesn\'t spin apart']
    ] } },
    `If any step fails, the driver doesn\'t open the doors. They take photos and call dispatch.`
  ],
  practiceTitle: 'Check the seal',
  practice: [
    { exercise: { type: 'order', prompt: 'Put the seal check in order.', items: ['View', 'Verify', 'Tug', 'Twist'] } },
    { exercise: { type: 'classify', prompt: 'What does the driver do?', categories: ['Continue', 'Stop, photograph and call', 'Call 911'], items: [
      { text: 'Seal intact and number matches the BOL', answer: 'Continue', why: 'Every check on the list passes.' },
      { text: 'Seal number is one digit off the BOL', answer: 'Stop, photograph and call', why: 'A mismatch may mean the seal was replaced.' },
      { text: 'Seal broken at a truck stop', answer: 'Stop, photograph and call', why: 'Don\'t open; record and report.' },
      { text: 'Someone is cutting the seal while the driver watches', answer: 'Call 911', why: 'A crime in progress; stay safe.' },
      { text: 'Seal spins apart when twisted', answer: 'Stop, photograph and call', why: 'It may have been cut and glued.' },
      { text: 'Seal tight, number matches, no damage', answer: 'Continue', why: 'The seal is good.' }
    ] } },
    { exercise: { type: 'extract', prompt: 'Compare the numbers.', sourceLabel: 'At delivery', source: 'Seal on trailer: 0417321\nSeal on BOL: 0417382', fields: [
      { label: 'Do they match? (yes/no)', accept: ['no', 'No', 'NO'] },
      { label: 'First position (from the left) that differs', accept: ['6', '6th', 'sixth'] }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What should a driver do before opening a trailer with a wrong seal number?', o: ['Keep it shut; photograph it and call', 'Open it carefully to check the load is still there', 'Fit a new seal and continue', 'Throw the old seal away'], a: 0, e: 'Keep the evidence and let dispatch and security decide.' },
    { t: 'scenario', q: 'At pickup the driver forgets to write the seal number on the BOL. Why does it matter?', o: ['Nobody can prove which seal was on at pickup', 'The receiver will refuse to unload without the number', 'The driver loses an hour of driving', 'The reefer won\'t keep temperature'], a: 0, e: 'The BOL seal number is the record that protects the carrier.' },
    { t: 'mc', q: 'Why twist the seal as well as tug it?', o: ['A cut and glued seal may hold a tug but spin apart', 'Twisting tightens the seal so it holds for the whole trip', 'It resets the seal number', 'It is required to open the doors'], a: 0, e: 'Twisting catches seals that were cut and glued back.' }
  ],
  takeaways: ['View, Verify, Tug, Twist.', 'Any failed step: don\'t open, photograph, call.'],
  tips: ['Read seal numbers digit by digit out loud.'],
  mistakes: ['Opening the doors to "check" after a seal problem.']
});

deepen('security.m2.l3', {
  minutes: 16,
  body: [
    { h: 'Worked emergency call' },
    { dialog: [
      ['Driver', 'Two guys with bolt cutters at the back of my trailer. I\'m in the cab.'],
      ['Dispatcher', 'Stay in the cab with the doors locked. Call 911 now, or I will. Where are you?'],
      ['Driver', 'Pilot, I-80 exit 56, back row.'],
      ['Dispatcher', 'I\'m calling 911 and security. Don\'t go out. Let the load go if you have to.']
    ] },
    `Safety first, location second, load last. The dispatcher never asks the driver to protect the freight.`
  ],
  practiceTitle: 'Emergencies and duress',
  practice: [
    { exercise: { type: 'classify', prompt: 'What does the dispatcher say first?', categories: ['Stay safe, call 911', 'Ask a calm question', 'Escalate quietly to security'], items: [
      { text: 'Driver says someone is breaking into the trailer', answer: 'Stay safe, call 911', why: 'A crime in progress puts the driver at risk.' },
      { text: 'Driver is unusually short on the phone but says all is fine', answer: 'Ask a calm question', why: 'Check gently without alarming anyone.' },
      { text: 'Driver uses the agreed duress word', answer: 'Escalate quietly to security', why: 'Act without letting anyone near the driver know.' },
      { text: 'Driver is threatened with a weapon', answer: 'Stay safe, call 911', why: 'Life comes before the load.' },
      { text: 'Driver gives the wrong truck number in a formal tone', answer: 'Escalate quietly to security', why: 'It may be a hidden signal of trouble.' },
      { text: 'Driver sounds tired and stops answering mid-sentence', answer: 'Ask a calm question', why: 'Check in before assuming the worst.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A driver is being robbed and asks what to do about the load. You say:', options: [
      { text: '"Let it go. Your safety matters more than the freight."', correct: true, why: 'No load is worth a person getting hurt.' },
      { text: '"Try to lock the trailer doors."', correct: false, why: 'Approaching robbers is dangerous.' },
      { text: '"Get the plate number up close."', correct: false, why: 'Getting close puts the driver at risk.' },
      { text: '"Drive away with the trailer doors open."', correct: false, why: 'Sudden moves can provoke violence.' }
    ] } },
    { exercise: { type: 'order', prompt: 'Put the dispatcher\'s steps in order.', items: [
      'Tell the driver to stay safe and call 911',
      'Get the exact location',
      'Call security',
      'Write down times and details'
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What comes first in any driver emergency?', o: ['The driver\'s safety', 'The value of the load', 'The customer\'s appointment', 'The trailer\'s location'], a: 0, e: 'People always come before freight.' },
    { t: 'scenario', q: 'A driver uses the duress word on a check call. How do you respond on the call?', o: ['Stay calm and normal, then escalate at once', 'Ask clearly whether they are in danger right now', 'Repeat the duress word back to them', 'Tell them to hang up and call 911 straight away'], a: 0, e: 'Sounding normal protects the driver if someone is listening.' },
    { t: 'mc', q: 'What should the dispatcher write down during an emergency?', o: ['Times, location and what was said', 'Their own opinion of how the driver sounded', 'The driver\'s pay for the trip', 'A best guess at who might be involved'], a: 0, e: 'Facts with times help police and security.' }
  ],
  takeaways: ['Safety first, location second, load last.', 'A duress signal: stay calm on the call, escalate at once.'],
  tips: ['Know your company\'s duress word and what it means.'],
  mistakes: ['Asking a driver to protect the freight.']
});

deepen('security.m3.l1', {
  minutes: 16,
  body: [
    { h: 'Read this email' },
    { msg: { kind: 'message', title: 'From: billing@northgate-freiqht.com · "Rate con needs your signature now"', text: 'Hi, your rate con for load 58213 is waiting. Sign within 1 hour or the load is cancelled. View it here: northgate-freiqht.com/ratecon' } },
    { table: { head: ['Clue', 'What it shows'], rows: [
      ['"freiqht" with a q', 'A lookalike domain'],
      ['"within 1 hour or cancelled"', 'Pressure to click without thinking'],
      ['Link to a sign-in page', 'Built to steal your password']
    ] } }
  ],
  practiceTitle: 'Spot the phish',
  practice: [
    { exercise: { type: 'classify', prompt: 'Phishing, suspicious, or normal?', categories: ['Phishing', 'Suspicious: check first', 'Normal'], items: [
      { text: 'Lookalike domain asking you to sign in within the hour', answer: 'Phishing', why: 'Fake domain plus urgency.' },
      { text: 'Known broker sends a rate con from their usual address', answer: 'Normal', why: 'Usual sender and usual request.' },
      { text: 'Your manager emails asking for gift cards', answer: 'Phishing', why: 'A classic impersonation trick.' },
      { text: 'A shipping notice you didn\'t expect, with an attachment', answer: 'Suspicious: check first', why: 'Unexpected attachments can carry malware.' },
      { text: 'IT\'s monthly newsletter from the internal address', answer: 'Normal', why: 'Expected and from a known source.' },
      { text: 'A "password expiry" email with a link', answer: 'Suspicious: check first', why: 'Go to the system directly instead of clicking.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'You typed your password into a fake page. What do you do?', options: [
      { text: 'Tell IT now and change your password', correct: true, why: 'Fast action stops the attacker using it.' },
      { text: 'Wait to see if anything happens', correct: false, why: 'Attackers act within minutes.' },
      { text: 'Delete the email and forget it', correct: false, why: 'Your password is still exposed.' },
      { text: 'Use the password elsewhere less often', correct: false, why: 'It must be changed now.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'How do you check a link safely? Select all that apply.', options: [
      { text: 'Hover over it to see the real address', correct: true, why: 'Shows where it really goes.' },
      { text: 'Type the known website yourself instead', correct: true, why: 'Avoids the link entirely.' },
      { text: 'Check the spelling of the domain carefully', correct: true, why: 'Lookalike addresses swap or add letters.' },
      { text: 'Click it to see what happens', correct: false, why: 'Clicking can be enough to cause harm.' },
      { text: 'Forward it to your personal email to open', correct: false, why: 'Moves the danger, doesn\'t remove it.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Which clue most often gives a phishing email away?', o: ['A domain with a swapped letter', 'A long email signature with several phone numbers', 'A company logo at the top', 'Being sent early in the morning'], a: 0, e: 'Lookalike domains imitate real companies.' },
    { t: 'scenario', q: 'An email says your account will close today unless you sign in. What do you do?', o: ['Go to the site yourself, not via the link', 'Click the link to keep the account open', 'Reply with your username', 'Forward it to all colleagues'], a: 0, e: 'Typing the known address avoids fake pages.' },
    { t: 'mc', q: 'Where do you report a phishing email?', o: ['To IT or security, as your company says', 'To the sender, asking whether the message is real', 'Nowhere; delete it and move on', 'To the customer it mentions'], a: 0, e: 'Reports help IT block it for everyone.' }
  ],
  takeaways: ['Check the domain, the pressure and the link.', 'Clicked or typed a password? Tell IT at once.'],
  tips: ['When in doubt, open the site yourself instead of the link.'],
  mistakes: ['Waiting to see if a mistake causes trouble.']
});

deepen('security.m3.l2', {
  minutes: 15,
  body: [
    { h: 'Strong and weak sign-ins' },
    { table: { head: ['Setup', 'Risk'], rows: [
      ['Same password on work email and a shopping site', 'High: one leak opens both'],
      ['Long passphrase, unique to work, plus a sign-in code', 'Low'],
      ['Approving every sign-in prompt on your phone without thinking', 'High: attackers send prompts until you tap yes'],
      ['Password manager with unique passwords', 'Low']
    ] } },
    `If prompts appear that you didn\'t start, someone has your password. Deny them, change your password and tell IT.`
  ],
  practiceTitle: 'Lock your accounts',
  practice: [
    { exercise: { type: 'classify', prompt: 'Strong habit, weak habit, or a sign of takeover?', categories: ['Strong habit', 'Weak habit', 'Sign of takeover'], items: [
      { text: 'A unique long passphrase for work', answer: 'Strong habit', why: 'A leak elsewhere can\'t open it.' },
      { text: 'Reusing your work password on other sites', answer: 'Weak habit', why: 'One leak exposes every account.' },
      { text: 'Sign-in prompts you didn\'t start at midnight', answer: 'Sign of takeover', why: 'Someone is trying your password.' },
      { text: 'Turning on sign-in codes for email', answer: 'Strong habit', why: 'A stolen password alone won\'t work.' },
      { text: 'Writing your password on a sticky note', answer: 'Weak habit', why: 'Anyone nearby can read it.' },
      { text: 'Sent emails you didn\'t write in your Sent folder', answer: 'Sign of takeover', why: 'Someone is using your account.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'Your phone keeps asking you to approve sign-ins you didn\'t start. What do you do?', options: [
      { text: 'Deny them, change your password and tell IT', correct: true, why: 'Someone has your password and is trying to get in.' },
      { text: 'Approve one to make them stop', correct: false, why: 'That lets the attacker in.' },
      { text: 'Turn off your phone until morning', correct: false, why: 'The attacker keeps your password.' },
      { text: 'Ignore them; they\'ll stop eventually', correct: false, why: 'Your password is still stolen.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'Which make a password stronger? Select all that apply.', options: [
      { text: 'Length, such as a four-word passphrase', correct: true, why: 'Longer is much harder to guess.' },
      { text: 'Using it for work only', correct: true, why: 'Other leaks can\'t expose it.' },
      { text: 'Keeping it in a password manager', correct: true, why: 'Lets you use unique passwords safely.' },
      { text: 'Your pet\'s name and birth year', correct: false, why: 'Easy to find on social media.' },
      { text: 'The same password everywhere', correct: false, why: 'One leak opens every account.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why does a sign-in code help if your password leaks?', o: ['The attacker also needs your phone', 'It makes your password longer and harder to guess', 'It hides your email address', 'It deletes old passwords'], a: 0, e: 'A second step blocks attackers who only have the password.' },
    { t: 'scenario', q: 'A site you used years ago reports a leak. You used your work password there. What do you do?', o: ['Change your work password now', 'Wait until IT asks you to', 'Delete your account on that site only', 'Nothing; the site is old'], a: 0, e: 'Attackers try leaked passwords on work accounts.' },
    { t: 'mc', q: 'Who should know your work password?', o: ['Only you', 'You and your lead', 'You and IT support', 'Your whole team'], a: 0, e: 'Nobody else, including IT, needs your password.' }
  ],
  takeaways: ['Long, unique passwords plus sign-in codes.', 'Unexpected prompts: deny, change, tell IT.'],
  tips: ['Use a password manager if your company provides one.'],
  mistakes: ['Approving a sign-in prompt just to stop the alerts.']
});

deepen('security.m3.l3', {
  minutes: 15,
  body: [
    { h: 'Worked lost-phone case' },
    { table: { head: ['Time', 'Action'], rows: [
      ['13:05', 'Can\'t find work phone after lunch'],
      ['13:07', 'Check the car: not there'],
      ['13:10', 'Report to IT so they can lock or wipe it'],
      ['13:40', 'Phone found at the café; IT unlocks it after checks']
    ] } },
    `Reporting fast costs nothing if the phone turns up. Waiting gives a thief time with your email and load data.`
  ],
  practiceTitle: 'Keep devices safe',
  practice: [
    { exercise: { type: 'classify', prompt: 'Safe, unsafe, or report to IT?', categories: ['Safe habit', 'Unsafe habit', 'Report to IT now'], items: [
      { text: 'Screen lock with a PIN on the dispatch tablet', answer: 'Safe habit', why: 'Stops anyone picking it up.' },
      { text: 'Plugging in a USB stick found in the car park', answer: 'Unsafe habit', why: 'It may carry malware.' },
      { text: 'Your work phone is missing', answer: 'Report to IT now', why: 'IT can lock or wipe it.' },
      { text: 'Installing updates when prompted', answer: 'Safe habit', why: 'Updates fix security holes.' },
      { text: 'Lending your work tablet to a friend', answer: 'Unsafe habit', why: 'Company data on a shared device.' },
      { text: 'A pop-up says your phone has a virus and to call a number', answer: 'Report to IT now', why: 'A scam trying to get access.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'You find a USB stick labelled "Payroll Q3" in the car park. What do you do?', options: [
      { text: 'Hand it to IT without plugging it in', correct: true, why: 'Dropped sticks are a known trick to spread malware.' },
      { text: 'Plug it in to find the owner', correct: false, why: 'That can infect your computer.' },
      { text: 'Take it home to check', correct: false, why: 'Spreads the risk to your own devices.' },
      { text: 'Throw it in the bin', correct: false, why: 'IT should know someone may be targeting the company.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'Which settings keep a dispatch tablet safe? Select all that apply.', options: [
      { text: 'Screen lock with a PIN', correct: true, why: 'Protects it if left or lost.' },
      { text: 'Automatic updates on', correct: true, why: 'Updates close known security holes.' },
      { text: 'Apps only from the company\'s approved store', correct: true, why: 'It keeps harmful apps off the device.' },
      { text: 'No lock, so drivers can grab it fast', correct: false, why: 'Anyone could open it.' },
      { text: 'Updates turned off to avoid restarts', correct: false, why: 'Leaves security holes open.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'When should you report a missing work phone?', o: ['As soon as you can\'t find it', 'After searching for a day', 'Only if it holds load data', 'When you buy a new one'], a: 0, e: 'Fast reports let IT lock it before misuse.' },
    { t: 'scenario', q: 'A pop-up says your tablet is infected and to call a number. What do you do?', o: ['Close it and tell IT', 'Call the number for help', 'Install the tool it offers', 'Pay to remove the virus'], a: 0, e: 'Fake virus alerts are scams to get money or access.' },
    { t: 'mc', q: 'Why install updates promptly?', o: ['They fix security holes', 'They make the screen brighter', 'They free up storage', 'They are needed for GPS'], a: 0, e: 'Attackers target devices that skip updates.' }
  ],
  takeaways: ['Lock, update, approved apps only.', 'Lost device or strange USB: tell IT.'],
  tips: ['Know IT\'s number without needing your work phone.'],
  mistakes: ['Waiting a day before reporting a lost phone.']
});

deepen('security.m3.l4', {
  minutes: 15,
  body: [
    { h: 'Who may see personal data?' },
    { table: { head: ['Data', 'Who needs it', 'Who doesn\'t'], rows: [
      ['Driver\'s home address', 'HR, payroll', 'Callers, vendors, other drivers'],
      ['Driver\'s phone number', 'Dispatch, safety', 'Customers, unknown callers'],
      ['Medical card details', 'Safety and compliance', 'Dispatch board, group chats'],
      ['Driver\'s first name', 'Shop fixing their truck', '—']
    ] } }
  ],
  practiceTitle: 'Handle personal data',
  practice: [
    { exercise: { type: 'classify', prompt: 'What do you do?', categories: ['Share', 'Refuse politely', 'Pass to HR, legal or your lead'], items: [
      { text: 'Shop needs to reach the driver of the truck they\'re fixing', answer: 'Share', why: 'Connect them through dispatch, as the job needs.' },
      { text: 'A caller asks for a driver\'s home address', answer: 'Refuse politely', why: 'Home addresses never go to callers.' },
      { text: 'A "lawyer" asks for a driver\'s records', answer: 'Pass to HR, legal or your lead', why: 'Legal requests go to legal.' },
      { text: 'A customer asks for the driver\'s personal mobile', answer: 'Refuse politely', why: 'Customers contact dispatch, not the driver.' },
      { text: 'Police ask for a driver\'s location history', answer: 'Pass to HR, legal or your lead', why: 'Legal checks official requests.' },
      { text: 'Safety asks for a driver\'s medical card expiry', answer: 'Share', why: 'Safety needs it for compliance.' }
    ] } },
    { exercise: { type: 'order', prompt: 'You emailed a driver list to the wrong vendor. Put the steps in order.', items: [
      'Tell your lead or privacy contact right away',
      'Ask the vendor to delete it and confirm',
      'Write down what was sent, to whom and when',
      'Follow the company\'s next steps'
    ] } },
    { exercise: { type: 'choose', prompt: 'The shop fixing T-122 wants the driver\'s phone. What is the best way?', options: [
      { text: 'Connect them through dispatch, or share only with the driver\'s okay', correct: true, why: 'It meets the need while protecting the driver\'s number.' },
      { text: 'Give the number straight away', correct: false, why: 'Share personal numbers only when needed and allowed.' },
      { text: 'Refuse to help the shop at all', correct: false, why: 'The repair still needs to happen.' },
      { text: 'Post the number in the group chat', correct: false, why: 'Spreads it to many people.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Who should handle a request from a lawyer for driver records?', o: ['Legal or HR', 'The dispatcher who answered', 'The driver\'s team lead alone', 'The customer on the load'], a: 0, e: 'Legal requests need checking by legal or HR.' },
    { t: 'scenario', q: 'You sent personal data to the wrong person. When do you report it?', o: ['Right away, as soon as you notice', 'At the end of the week in your summary', 'When the person who got it complains', 'Later, once they promise to delete it'], a: 0, e: 'Fast reports limit harm and meet legal duties.' },
    { t: 'mc', q: 'Why keep medical card details off the dispatch board?', o: ['Only safety needs them', 'They change every day', 'They make the board slow', 'Drivers asked for it'], a: 0, e: 'Personal health data stays with the people who need it.' }
  ],
  takeaways: ['Personal data goes only to people who need it.', 'Mistakes and legal requests go up at once.'],
  tips: ['Connect people through dispatch instead of giving out numbers.'],
  mistakes: ['Hiding a data mistake instead of reporting it.']
});

deepen('security.m4.l1', {
  minutes: 16,
  body: [
    { h: 'Worked fuel report' },
    { table: { head: ['Time', 'Card 4471', 'Location', 'Truck GPS'], rows: [
      ['14:02', '120 gal diesel', 'Amarillo TX', 'Amarillo TX'],
      ['14:27', '118 gal diesel', 'Oklahoma City OK', 'Amarillo TX'],
      ['14:51', '115 gal diesel', 'Tulsa OK', 'Amarillo TX']
    ] } },
    `The truck never left Amarillo, but the card was used 260 and 360 miles away within an hour. The card was copied, probably by a skimmer. Lock it and report it.`
  ],
  practiceTitle: 'Stop fuel card fraud',
  practice: [
    { exercise: { type: 'classify', prompt: 'Normal, suspicious, or fraud?', categories: ['Normal', 'Suspicious: ask the driver', 'Likely fraud: lock the card'], items: [
      { text: 'Diesel bought where the truck\'s GPS shows it', answer: 'Normal', why: 'Card and truck match.' },
      { text: 'Purchases 300 miles apart within 25 minutes', answer: 'Likely fraud: lock the card', why: 'Impossible travel means a copied card.' },
      { text: 'Gasoline bought on a diesel truck\'s card', answer: 'Suspicious: ask the driver', why: 'May be personal use or an error.' },
      { text: 'Fuel bought at the usual network stop on route', answer: 'Normal', why: 'Expected location and product.' },
      { text: 'Several purchases at one stop where the truck never went', answer: 'Likely fraud: lock the card', why: 'The card is being used without the truck.' },
      { text: 'A larger than usual fill-up after a long run', answer: 'Suspicious: ask the driver', why: 'Probably fine, but worth a quick check.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A driver texts: "Card company says my card is suspended and wants my PIN." You reply:', options: [
      { text: '"Don\'t give it. It\'s a scam. I\'ll check the card for you."', correct: true, why: 'Card companies don\'t ask for PINs by phone.' },
      { text: '"Give it so the card works again."', correct: false, why: 'The scammer would use the card.' },
      { text: '"Give half the PIN only."', correct: false, why: 'Any part helps the scammer.' },
      { text: '"Call them back on the number they gave."', correct: false, why: 'That number belongs to the scammer.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'Which signs suggest a skimmer on a pump? Select all that apply.', options: [
      { text: 'A card slot that is loose or sticks out', correct: true, why: 'Skimmers often sit over the real slot.' },
      { text: 'A broken security seal on the pump door', correct: true, why: 'Someone may have opened the pump.' },
      { text: 'A keypad that feels thick or spongy', correct: true, why: 'Fake keypads record PINs.' },
      { text: 'A pump that shows the price clearly', correct: false, why: 'This is normal behaviour for a pump.' },
      { text: 'A receipt printed at the end', correct: false, why: 'Printing a receipt is normal at the end.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What is a skimmer?', o: ['A device that copies card details at a pump', 'A tool for measuring how much fuel is left in a tank', 'A report showing fuel use per truck', 'A cover that protects the fuel nozzle'], a: 0, e: 'Skimmers steal card data so thieves can make copies.' },
    { t: 'scenario', q: 'Card purchases appear while the truck is parked at the terminal. What do you do?', o: ['Lock the card and report it', 'Ask the driver to pay it back', 'Wait for the monthly statement', 'Raise the card\'s limit'], a: 0, e: 'Use without the truck means the card is compromised.' },
    { t: 'mc', q: 'Why compare fuel card purchases with the truck\'s GPS location?', o: ['A card used far from the truck may be skimmed', 'GPS data sets the price the company pays per gallon', 'It shows which pump brand is cheapest', 'Drivers earn points for each match'], a: 0, e: 'A mismatch between card and truck location is a warning sign.' }
  ],
  takeaways: ['Compare card use with truck GPS.', 'Never share PINs; lock cards used without the truck.'],
  tips: ['Remind drivers to check pumps for loose parts and broken seals.'],
  mistakes: ['Giving a PIN to a caller who says they\'re the card company.']
});

deepen('security.m4.l2', {
  minutes: 15,
  body: [
    { h: 'Worked tailgating case' },
    { dialog: [
      ['Visitor', 'Hold the door? I\'m the new mechanic from the agency.'],
      ['Coordinator', 'Welcome. I can\'t let you through on my badge. Let me walk you to the front desk so they can sign you in.'],
      ['Visitor', 'It\'s fine, the shop is expecting me.'],
      ['Coordinator', 'Then they\'ll be glad to meet you at the desk. This way.']
    ] },
    `Polite, firm and helpful. A real new mechanic is happy to sign in; someone who isn\'t will usually leave.`
  ],
  practiceTitle: 'Secure the terminal',
  practice: [
    { exercise: { type: 'classify', prompt: 'Good practice, poor practice, or call security?', categories: ['Good practice', 'Poor practice', 'Call security'], items: [
      { text: 'Keys kept in a locked key box with a sign-out log', answer: 'Good practice', why: 'Keys are controlled and tracked.' },
      { text: 'Holding the badge door open for someone you don\'t know', answer: 'Poor practice', why: 'Lets strangers in without checks.' },
      { text: 'A stranger refuses to say who they\'re visiting', answer: 'Call security', why: 'Unexplained visitors need checking.' },
      { text: 'Visitors sign in and wear a badge', answer: 'Good practice', why: 'Everyone on site is known.' },
      { text: 'Leaving tractor keys in the cab overnight', answer: 'Poor practice', why: 'Keys left there make theft easy.' },
      { text: 'Someone is photographing the yard gate and trailers', answer: 'Call security', why: 'Could be planning a theft.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'Where should tractor keys be kept?', options: [
      { text: 'In a locked box with a sign-out log', correct: true, why: 'Access stays controlled and traceable.' },
      { text: 'In the cab so drivers can find them', correct: false, why: 'Anyone could drive away.' },
      { text: 'On a hook by the door', correct: false, why: 'Visitors can take them.' },
      { text: 'In each driver\'s jacket pocket', correct: false, why: 'Keys get lost and can\'t be tracked.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'Which help keep the office secure? Select all that apply.', options: [
      { text: 'Everyone uses their own badge', correct: true, why: 'Shows who came in.' },
      { text: 'Visitors are met and signed in', correct: true, why: 'Strangers are known and escorted.' },
      { text: 'Screens locked when you step away', correct: true, why: 'Protects information on screen.' },
      { text: 'Propping the back door open for deliveries', correct: false, why: 'Anyone can walk in.' },
      { text: 'Sharing the door code with friendly vendors', correct: false, why: 'Codes spread beyond control.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What is "tailgating" at a door?', o: ['Following someone through without badging', 'Parking a truck too close to the building entrance', 'Leaving a door unlocked at night', 'Using a badge that has expired'], a: 0, e: 'Following a badge holder in skips the access check.' },
    { t: 'scenario', q: 'A visitor says the shop is expecting them but won\'t go to the front desk. What do you do?', o: ['Keep them out and call security', 'Let them in since the shop is expecting them', 'Give them your badge to use', 'Tell them the shop\'s door code'], a: 0, e: 'Real visitors sign in; refusal is a warning sign.' },
    { t: 'mc', q: 'Why log who signs out keys?', o: ['You know who has each unit', 'Drivers are paid by key use', 'It is needed for fuel cards', 'It keeps the key box tidy'], a: 0, e: 'A log shows who took which key and when.' }
  ],
  takeaways: ['Own badge, no tailgating, visitors signed in.', 'Keys locked and logged.'],
  tips: ['Offer to walk visitors to the desk; it is polite and safe.'],
  mistakes: ['Holding the door for someone to be polite.']
});

deepen('security.m4.l3', {
  minutes: 16,
  body: [
    { h: 'Worked parking plan' },
    { table: { head: ['Option', 'Fenced and lit', 'Distance from pickup', 'Verdict'], rows: [
      ['Truck stop at exit 12', 'Lit, busy, cameras', '20 miles', 'Too close for a high-value load'],
      ['Approved secure lot, exit 58', 'Fenced, gated, lit', '210 miles', 'Best: past the risky first stretch'],
      ['Ramp shoulder', 'No', '150 miles', 'Never: unsafe and illegal in many places']
    ] } },
    `Thieves often follow loaded trucks from the shipper and strike at the first stop. Planning the first stop far from pickup, at a secure lot, cuts that risk.`
  ],
  practiceTitle: 'Park safely',
  practice: [
    { exercise: { type: 'classify', prompt: 'Good parking choice, poor choice, or move now?', categories: ['Good choice', 'Poor choice', 'Move now if legal to drive'], items: [
      { text: 'Fenced, lit, gated lot on the planned route', answer: 'Good choice', why: 'Security and lighting deter thieves.' },
      { text: 'Dark lot 10 miles from a high-value pickup', answer: 'Poor choice', why: 'Close to pickup and unlit.' },
      { text: 'A car keeps circling and the driver feels unsafe', answer: 'Move now if legal to drive', why: 'Leave the risk if hours allow.' },
      { text: 'Busy, well-lit truck stop with cameras', answer: 'Good choice', why: 'Activity and cameras deter theft.' },
      { text: 'Parking with the trailer doors facing open space', answer: 'Poor choice', why: 'Back doors against a wall or another trailer are safer.' },
      { text: 'Someone knocks on the cab at 02:00 asking about the load', answer: 'Move now if legal to drive', why: 'Don\'t open the door; leave or call for help.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A driver with 3 hours left is offered a high-value pickup 20 miles away tonight. Best plan?', options: [
      { text: 'Pick up tomorrow with a full day of hours', correct: true, why: 'Avoids parking a loaded high-value trailer near the shipper overnight.' },
      { text: 'Pick up tonight and park at the nearest truck stop', correct: false, why: 'The first stop near pickup is the riskiest.' },
      { text: 'Pick up tonight and drive past the hours limit', correct: false, why: 'Driving past the limit is illegal and unsafe.' },
      { text: 'Pick up tonight and park on the ramp', correct: false, why: 'Unsafe and easy to target.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'What makes overnight parking safer? Select all that apply.', options: [
      { text: 'Fences, gates and lighting', correct: true, why: 'They deter and slow thieves.' },
      { text: 'Back doors against a wall or another trailer', correct: true, why: 'Hard to open the doors.' },
      { text: 'Doors locked and not opened to strangers', correct: true, why: 'Locked doors protect the driver.' },
      { text: 'Telling people at the counter what you\'re hauling', correct: false, why: 'Talking about cargo advertises the load.' },
      { text: 'Parking in the darkest corner for quiet', correct: false, why: 'Dark corners help thieves.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why avoid stopping soon after a high-value pickup?', o: ['Thieves often follow trucks from the shipper', 'Drivers lose hours on their clock by stopping early', 'Shippers fine early stops', 'Fuel is cheaper further away'], a: 0, e: 'Many thefts happen at the first stop near the pickup.' },
    { t: 'scenario', q: 'A stranger knocks at 02:00 asking what the driver is hauling. What should the driver do?', o: ['Keep the door shut; call for help if worried', 'Open the door a little to find out what they want', 'Tell them the load to be polite', 'Show them the paperwork'], a: 0, e: 'Never open up or share load details with strangers.' },
    { t: 'mc', q: 'How should a parked trailer be positioned?', o: ['Back doors against a wall or another trailer', 'Back doors facing the road where cameras can see them', 'Across two parking spaces', 'Front facing the fence'], a: 0, e: 'Blocking the doors makes the cargo hard to reach.' }
  ],
  takeaways: ['First stop far from pickup, at a secure lot.', 'Doors against a wall; never open to strangers.'],
  tips: ['Keep a list of approved secure lots on common lanes.'],
  mistakes: ['Parking a high-value load near the shipper overnight.']
});

deepen('security.m4.l4', {
  minutes: 14,
  body: [
    { h: 'Worked report' },
    { msg: { kind: 'note', title: 'Report to security · Tue 10:15', text: 'Tue 09:40, call to dispatch line from 555-0142. Caller said they were "from the broker" and asked which trucks pick up at Grainfield Foods Friday. Refused; offered a call back to the broker on file. Caller hung up. No information shared. — J. Lee, dispatch' } },
    `What, when, who, what was shared (nothing), and who reports. Two minutes to write, and security can spot a pattern across reports.`
  ],
  practiceTitle: 'Report it',
  practice: [
    { exercise: { type: 'classify', prompt: 'Report it, and to whom?', categories: ['Security', 'IT', 'HR or ethics line'], items: [
      { text: 'A caller fishing for Friday pickup addresses', answer: 'Security', why: 'It may be someone planning a theft.' },
      { text: 'A phishing email asking you to sign in', answer: 'IT', why: 'IT can block it for everyone.' },
      { text: 'A colleague seems to pass load details to outsiders', answer: 'HR or ethics line', why: 'Insider concerns go through HR or an ethics line, as policy says.' },
      { text: 'A stranger photographing the yard', answer: 'Security', why: 'It is a physical security concern.' },
      { text: 'Your account shows sign-ins you didn\'t make', answer: 'IT', why: 'It may be an account takeover attempt.' },
      { text: 'Someone pressured you to bend a rule for a friend', answer: 'HR or ethics line', why: 'Conduct concerns go to HR or ethics.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'What belongs in a security report? Select all that apply.', options: [
      { text: 'What happened, with the time', correct: true, why: 'These are the basic facts needed.' },
      { text: 'Phone number or email used', correct: true, why: 'It helps security link related reports.' },
      { text: 'What was shared, if anything', correct: true, why: 'It shows how serious the risk is.' },
      { text: 'Your guess about who it was', correct: false, why: 'Reports should stick to observed facts.' },
      { text: 'A complaint about your workload', correct: false, why: 'Not part of the report.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'You refused one odd call this week and nothing was lost. Do you report it?', options: [
      { text: 'Yes: small reports help security see patterns', correct: true, why: 'Several small reports can reveal a planned theft.' },
      { text: 'No: nothing happened', correct: false, why: 'Security can\'t spot patterns without reports.' },
      { text: 'Only if it happens three times', correct: false, why: 'Report the first time.' },
      { text: 'Only if your lead asks', correct: false, why: 'Report on your own initiative.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why report attempts that failed?', o: ['They show security what is being tried', 'They count toward a reward for spotting scams', 'It is needed for your pay', 'It closes the caller\'s account'], a: 0, e: 'Failed attempts reveal targets and methods.' },
    { t: 'scenario', q: 'You are unsure whether something is worth reporting. What do you do?', o: ['Report it anyway', 'Hold off until you are sure it is real', 'Ask the caller if it was real', 'Post it in the group chat first'], a: 0, e: 'Security would rather get a report that turns out fine.' },
    { t: 'mc', q: 'How soon should you report a security concern?', o: ['As soon as you can', 'At the end of the month', 'After your shift ends', 'Only when asked'], a: 0, e: 'Fresh reports are more useful and can stop harm.' }
  ],
  takeaways: ['Report what, when, who, what was shared.', 'Small and failed attempts count.'],
  tips: ['Keep the security contact on your desk card.'],
  mistakes: ['Not reporting because "nothing happened".']
});

/* ---------- Operations Beginner ---------- */
deepen('operations.m1.l1', {
  minutes: 19,
  body: [
    { h: 'Worked load: who does what' },
    { table: { head: ['Step', 'Who', 'Example'], rows: [
      ['Has freight to move', 'Shipper', 'Harbor Foods, 22 pallets to Joliet'],
      ['Finds a truck', 'Broker', 'Northgate Freight Brokerage posts it on a load board'],
      ['Books it', 'Carrier dispatch', 'Crestline books it for T-212'],
      ['Hauls it', 'Carrier driver', 'Picks up, delivers, gets the POD signed'],
      ['Fixes a breakdown on the way', 'Carrier maintenance', 'Sends tire service to T-212'],
      ['Gets paid', 'Carrier billing', 'Invoices Northgate with rate con, BOL and POD']
    ] } }
  ],
  practiceTitle: 'Know the players',
  practice: [
    { exercise: { type: 'classify', prompt: 'Who does this?', categories: ['Shipper', 'Broker', 'Carrier'], items: [
      { text: 'Owns the freight and needs it moved', answer: 'Shipper', why: 'The shipper sends the goods.' },
      { text: 'Arranges a truck from another company for a fee', answer: 'Broker', why: 'Brokers connect shippers and carriers.' },
      { text: 'Owns the truck and employs the driver', answer: 'Carrier', why: 'The carrier does the hauling.' },
      { text: 'Fixes its own truck\'s flat tire on the road', answer: 'Carrier', why: 'Repairs belong to the truck\'s owner.' },
      { text: 'Posts the load on a load board', answer: 'Broker', why: 'Brokers often post loads to find trucks.' },
      { text: 'Signs the BOL at pickup as the sender', answer: 'Shipper', why: 'The shipper hands over the freight.' }
    ] } },
    { exercise: { type: 'order', prompt: 'Put a brokered load in order.', items: [
      'Shipper tenders the load to a broker',
      'Broker books a carrier and sends a rate con',
      'Carrier picks up and delivers',
      'Carrier sends the invoice with documents',
      'Broker pays the carrier'
    ] } },
    { exercise: { type: 'choose', prompt: 'Harbor Foods calls your office to book a truck directly, with no broker. Who is your customer?', options: [
      { text: 'Harbor Foods, the shipper', correct: true, why: 'With no broker, the shipper pays the carrier.' },
      { text: 'Northgate, the broker you used last week', correct: false, why: 'Northgate is not part of this load.' },
      { text: 'The receiver at the delivery address', correct: false, why: 'The receiver signs for freight but did not book it.' },
      { text: 'The driver who hauls the load', correct: false, why: 'The driver works for the carrier.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What is a load board?', o: ['A marketplace where loads are posted', 'A whiteboard in the shop listing trucks under repair', 'A list of a driver\'s hours', 'A form signed at delivery'], a: 0, e: 'Brokers and shippers post loads; carriers find freight there.' },
    { t: 'scenario', q: 'The reefer unit fails on a brokered load. Who sends the reefer technician?', o: ['Your maintenance team', 'The broker\'s carrier sales rep', 'The shipper\'s warehouse team', 'The receiver\'s dock manager'], a: 0, e: 'The carrier owns and repairs its trucks.' },
    { t: 'mc', q: 'Why does maintenance need to know about the load?', o: ['Repair timing affects the delivery', 'Maintenance invoices the customer', 'Mechanics choose the route', 'The load decides the part price'], a: 0, e: 'A slow repair can miss an appointment or spoil a reefer load.' }
  ],
  takeaways: ['Shipper sends, broker arranges, carrier hauls.', 'Repairs are always the carrier\'s job.'],
  tips: ['Check the unit is on your fleet list before sending a vendor.'],
  mistakes: ['Assuming the broker handles breakdowns.']
});

deepen('operations.m1.l2', {
  minutes: 19,
  body: [
    { h: 'Worked repair and hours' },
    { table: { head: ['Time', 'Event', '14-hour window'], rows: [
      ['05:30', 'Driver comes on duty', 'Ends 19:30'],
      ['09:00', 'Breakdown; truck to shop', 'Keeps running'],
      ['15:00', 'Repair done', '4.5 hours left'],
      ['15:00', 'Delivery is 5 hours away', 'Can\'t make it today: plan a 10-hour break or a relay']
    ] } },
    `The repair finished "on time" for the shop, but the driver\'s window ran out. Tell dispatch the finish time early so they can plan.`
  ],
  practiceTitle: 'Repairs, hours and fuel',
  practice: [
    { exercise: { type: 'extract', prompt: 'Work out the hours left.', sourceLabel: 'Driver day', source: 'On duty: 06:00\nRepair done: 13:30\nDriving so far today: 3 hours', fields: [
      { label: '14-hour window ends at', accept: ['20:00', '8 pm', '8:00 pm', '2000'] },
      { label: 'Hours of window left after repair', accept: ['6.5', '6.5 h', '6.5 hours', '6:30'] }
    ] } },
    { exercise: { type: 'classify', prompt: 'Which team should hear about this first?', categories: ['Dispatch', 'Maintenance', 'Fuel tax team'], items: [
      { text: 'The repair will finish 3 hours late', answer: 'Dispatch', why: 'They replan the load and driver.' },
      { text: 'T-118\'s MPG dropped 15% on the same lanes', answer: 'Maintenance', why: 'A sudden MPG drop can mean a mechanical problem.' },
      { text: 'Miles driven in each state last quarter', answer: 'Fuel tax team', why: 'They file fuel tax by state.' },
      { text: 'The driver will run out of hours before delivery', answer: 'Dispatch', why: 'Dispatch owns the driver\'s plan.' },
      { text: 'A warning light came on after the repair', answer: 'Maintenance', why: 'The repair may need checking.' },
      { text: 'Trips to out-of-state shops', answer: 'Fuel tax team', why: 'Those miles count for fuel tax too.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A fuel card shows 180 gallons bought for T-122, which has 150-gallon tanks. What do you do?', options: [
      { text: 'Flag it for whoever reviews fuel transactions', correct: true, why: 'More fuel than the tanks hold needs an explanation.' },
      { text: 'Approve it because the numbers are close', correct: false, why: 'Thirty extra gallons cannot fit in the truck.' },
      { text: 'Deduct it from the driver\'s pay at once', correct: false, why: 'Find out what happened before blaming anyone.' },
      { text: 'Delete the transaction from the report', correct: false, why: 'Hiding records makes the problem worse.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Does shop time count toward the 30-minute break?', o: ['Yes, if it is 30 straight minutes not driving', 'No, a break must be spent in the sleeper berth', 'Yes, but just when the shop is a dealer', 'No, shop time is counted as driving time'], a: 0, e: 'Any 30 consecutive minutes not driving satisfies the break.' },
    { t: 'scenario', q: 'A repair will finish at 17:00 and the driver\'s window ends at 18:00. What do you do?', o: ['Tell dispatch now so they can replan', 'Say nothing until the repair is done', 'Ask the driver to drive past the window', 'Tell the shop to hurry'], a: 0, e: 'Early notice lets dispatch plan a break or a relay.' },
    { t: 'mc', q: 'Why does a sudden MPG drop matter to maintenance?', o: ['It can point to a mechanical problem', 'It changes how much the driver is paid for the trip', 'It sets the fuel tax rate', 'It means the tank is too small'], a: 0, e: 'Dragging brakes, low tires or engine faults burn more fuel.' }
  ],
  takeaways: ['Repair timing must fit the driver\'s hours.', 'Choose truck-safe routes to shops.'],
  tips: ['Give dispatch the repair finish time as soon as you know it.'],
  mistakes: ['Treating a repair as done without checking the driver\'s hours.']
});

deepen('operations.m2.l1', {
  minutes: 19,
  body: [
    { h: 'Worked invoice' },
    { table: { head: ['Field', 'Example'], rows: [
      ['From', 'Crestline Freight Lines (the carrier)'],
      ['Bill to', 'Northgate Freight Brokerage (the broker)'],
      ['Invoice number', 'CFL-1045'],
      ['Load number', 'NFB-448213 (the broker\'s number)'],
      ['Line haul', '$1,900'],
      ['Fuel surcharge', '$240'],
      ['Detention', '$100'],
      ['Total', '$2,240']
    ] } }
  ],
  practiceTitle: 'Read an invoice',
  practice: [
    { exercise: { type: 'extract', prompt: 'Total the invoice.', sourceLabel: 'Invoice CFL-1052', source: 'Line haul: $2,050\nFuel surcharge: $310\nLumper: $150', fields: [
      { label: 'Invoice total ($)', accept: ['2510', '2,510', '$2,510', '$2510'] },
      { label: 'Charges besides line haul ($)', accept: ['460', '$460'] }
    ] } },
    { exercise: { type: 'classify', prompt: 'Who goes on the Bill To line?', categories: ['The broker', 'The shipper', 'The factoring company collects'], items: [
      { text: 'A broker arranged the load', answer: 'The broker', why: 'The carrier\'s customer is the broker.' },
      { text: 'The shipper booked your truck directly', answer: 'The shipper', why: 'No broker, so the shipper pays you.' },
      { text: 'You sold the invoice to a factor', answer: 'The factoring company collects', why: 'The factor collects payment from your customer.' },
      { text: 'A 3PL booked you on a rate con', answer: 'The broker', why: 'The 3PL acts as the broker on that load.' },
      { text: 'A manufacturer hired your truck with no middleman', answer: 'The shipper', why: 'The manufacturer is your customer.' },
      { text: 'Your company factors all invoices', answer: 'The factoring company collects', why: 'Payments go to the factor.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'Why can a perfect delivery still earn nothing?', options: [
      { text: 'No correct invoice was sent', correct: true, why: 'No invoice, no payment.' },
      { text: 'The driver didn\'t smile at the receiver', correct: false, why: 'Payment depends on paperwork, not manners.' },
      { text: 'The truck was clean', correct: false, why: 'Truck condition doesn\'t affect billing.' },
      { text: 'The broker forgot the load', correct: false, why: 'The carrier must still invoice to be paid.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Who sends the invoice on a load?', o: ['The carrier that hauled it', 'The shipper who sent the freight', 'The receiver who signed', 'The driver personally'], a: 0, e: 'The carrier bills for the work done.' },
    { t: 'scenario', q: 'Line haul $1,700, fuel $220, detention $75. What is the total?', o: ['$1,995', '$1,920', '$1,775', '$2,095'], a: 0, e: '$1,700 + $220 + $75 = $1,995.' },
    { t: 'mc', q: 'Which load number goes on an invoice to a broker?', o: ['The broker\'s load number', 'Your truck number only', 'The driver\'s employee number', 'Any number you choose'], a: 0, e: 'Brokers match invoices to their own load numbers.' }
  ],
  takeaways: ['Carrier invoices its customer: the broker or the shipper.', 'Use the customer\'s load number.'],
  tips: ['Add every line and check the total twice.'],
  mistakes: ['Billing the shipper on a brokered load.']
});

deepen('operations.m2.l2', {
  minutes: 18,
  body: [
    { h: 'Worked packet check' },
    { table: { head: ['Invoice line', 'Support needed', 'In packet?'], rows: [
      ['Line haul $1,900', 'Rate con', 'Yes'],
      ['Detention $100', 'In/out times on BOL or time sheet', 'Yes'],
      ['Lumper $185', 'Lumper receipt', 'No: get it or remove the line'],
      ['Delivery', 'Signed POD', 'Yes']
    ] } }
  ],
  practiceTitle: 'Match the documents',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which document supports this?', categories: ['Rate con', 'BOL or POD', 'Receipt'], items: [
      { text: 'The agreed rate for the load', answer: 'Rate con', why: 'The rate con sets the price.' },
      { text: 'Proof the freight was delivered', answer: 'BOL or POD', why: 'A signed POD proves delivery.' },
      { text: 'A $185 lumper charge', answer: 'Receipt', why: 'The lumper receipt proves the payment.' },
      { text: 'Detention terms and hourly rate', answer: 'Rate con', why: 'Accessorial terms are in the rate con.' },
      { text: 'Piece count at pickup', answer: 'BOL or POD', why: 'The BOL lists what was loaded.' },
      { text: 'A scale ticket charge', answer: 'Receipt', why: 'The ticket proves the cost.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'The packet has the rate con and POD, but the $120 scale charge has no ticket. What do you do?', options: [
      { text: 'Get the scale ticket or remove the charge', correct: true, why: 'An unsupported charge will be refused.' },
      { text: 'Send it and explain the charge by phone later', correct: false, why: 'Brokers pay on documents, not calls.' },
      { text: 'Raise the line haul by $120 to cover it', correct: false, why: 'The line haul must match the rate con.' },
      { text: 'Write the ticket number from memory', correct: false, why: 'A made-up number is not proof.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'Which make a document packet ready to send? Select all that apply.', options: [
      { text: 'Every charge traces to the rate con or a written approval', correct: true, why: 'Unsupported charges get refused.' },
      { text: 'Signed, readable POD', correct: true, why: 'A signed POD proves delivery.' },
      { text: 'Receipts for every extra charge', correct: true, why: 'Shows what was paid.' },
      { text: 'Charges added that nobody approved', correct: false, why: 'They will be rejected.' },
      { text: 'A blurry photo of the POD', correct: false, why: 'Unreadable documents get rejected.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What does a signed POD prove?', o: ['The freight was delivered', 'The rate was agreed', 'The driver was on time', 'The truck passed inspection'], a: 0, e: 'Proof of delivery shows the receiver got the freight.' },
    { t: 'scenario', q: 'The rate con allows detention after 2 free hours. Which document proves how long you waited?', o: ['A time record with in and out times', 'The rate con, because it lists the detention terms', 'The invoice cover letter', 'The driver\'s fuel receipt'], a: 0, e: 'In and out times are the proof of waiting.' },
    { t: 'mc', q: 'Why match every invoice line to a document?', o: ['Customers check each line against paperwork', 'Longer invoices with more pages are paid faster', 'Drivers are paid per document', 'It is needed for fuel tax'], a: 0, e: 'Unsupported lines delay or block payment.' }
  ],
  takeaways: ['Every charge needs a document behind it.', 'Rate con, BOL/POD and receipts make the packet.'],
  tips: ['Check the packet line by line before sending.'],
  mistakes: ['Sending an invoice with a missing or unreadable POD.']
});

deepen('operations.m2.l3', {
  minutes: 19,
  body: [
    { h: 'Worked workflow' },
    { table: { head: ['Step', 'Done?', 'Problem caught'], rows: [
      ['Rate con checked and signed', 'Yes', '—'],
      ['BOL collected at pickup', 'Yes', 'Piece count matched'],
      ['Delivery with in/out times', 'Yes', 'Times written on BOL'],
      ['POD uploaded to TMS', 'Yes', 'Signature readable'],
      ['Invoice built', 'Yes', 'Load number checked against rate con'],
      ['Submitted via broker portal', 'Yes', 'Not emailed: broker only accepts portal']
    ] } }
  ],
  practiceTitle: 'Run the workflow',
  practice: [
    { exercise: { type: 'order', prompt: 'Put the invoicing steps in order.', items: [
      'Check and sign the rate con',
      'Collect the BOL at pickup',
      'Record in and out times at delivery',
      'Upload the signed POD',
      'Build the invoice and submit it the customer\'s way'
    ] } },
    { exercise: { type: 'classify', prompt: 'At which step does this go wrong?', categories: ['Booking and rate con', 'Pickup and delivery', 'Billing'], items: [
      { text: 'Detention terms never added to the rate con', answer: 'Booking and rate con', why: 'Missing terms make detention hard to bill.' },
      { text: 'No out time written at delivery', answer: 'Pickup and delivery', why: 'Without times there is no detention proof.' },
      { text: 'Invoice emailed when the broker only takes its portal', answer: 'Billing', why: 'Wrong channel delays payment.' },
      { text: 'Piece count differs from the BOL', answer: 'Pickup and delivery', why: 'Should be fixed at the shipper.' },
      { text: 'Rate agreed by phone but never confirmed in writing', answer: 'Booking and rate con', why: 'Unwritten deals cause disputes.' },
      { text: 'Load number typed with two digits swapped', answer: 'Billing', why: 'The broker can\'t match the invoice.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'The BOL shows 22 pallets loaded, but the POD says 20 with no note. What do you do before billing?', options: [
      { text: 'Find out what happened to the 2 pallets', correct: true, why: 'A shortage can become a claim against you.' },
      { text: 'Bill for 22 pallets and say nothing about it', correct: false, why: 'The broker will see the POD count.' },
      { text: 'Change the POD count to 22', correct: false, why: 'Altering a signed document is not allowed.' },
      { text: 'Bill for 20 and leave out the BOL', correct: false, why: 'Hiding a document causes bigger disputes.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why check the rate con before the truck is dispatched?', o: ['Errors are easier to fix before the load moves', 'The rate con sets which route the driver must take', 'Brokers pay faster on Mondays', 'It replaces the BOL at pickup'], a: 0, e: 'A wrong rate or missing term is hard to fix after delivery.' },
    { t: 'scenario', q: 'The invoice\'s load number has two digits swapped. What is the likely result?', o: ['The broker can\'t match it, so payment is delayed', 'The broker corrects it and pays on the normal date', 'The driver\'s pay changes', 'The fuel tax bill goes up'], a: 0, e: 'Brokers match invoices to their own load numbers.' },
    { t: 'mc', q: 'Why record in and out times at every stop?', o: ['They prove detention', 'They set the driver\'s pay', 'They count for fuel tax', 'They update the GPS'], a: 0, e: 'Times are the evidence for detention charges.' }
  ],
  takeaways: ['Each step protects the invoice.', 'Submit the way the customer requires.'],
  tips: ['Check each broker\'s submission method before the first invoice.'],
  mistakes: ['Emailing invoices to a portal-only broker.']
});

deepen('operations.m2.l4', {
  minutes: 20,
  body: [
    { h: 'Worked detention and factoring' },
    { table: { head: ['Item', 'Working', 'Result'], rows: [
      ['Arrived / left receiver', '08:00 to 12:30', '4.5 hours on site'],
      ['Free time', '2 hours', '2.5 billable hours'],
      ['Detention rate', '2.5 × $60', '$150'],
      ['Invoice total', '$2,000 line haul + $150', '$2,150'],
      ['Factoring fee 3%', '$2,150 × 0.03', '$64.50'],
      ['Carrier receives in total', '$2,150 − $64.50', '$2,085.50']
    ] } }
  ],
  practiceTitle: 'Bill the extras',
  practice: [
    { exercise: { type: 'extract', prompt: 'Work out the detention.', sourceLabel: 'Stop record', source: 'Arrived: 09:15\nDeparted: 13:15\nFree time: 2 hours\nRate: $50 per hour', fields: [
      { label: 'Billable hours', accept: ['2', '2 h', '2 hours', '2.0'] },
      { label: 'Detention ($)', accept: ['100', '$100', '100.00'] }
    ] } },
    { exercise: { type: 'classify', prompt: 'Which accessorial is this?', categories: ['Detention', 'Lumper', 'TONU'], items: [
      { text: 'Truck held 3 hours past free time at the receiver', answer: 'Detention', why: 'Waiting beyond free time is detention.' },
      { text: 'Paid a crew $175 to unload', answer: 'Lumper', why: 'A lumper is paid unloading help.' },
      { text: 'Load cancelled after the truck arrived', answer: 'TONU', why: 'Truck ordered, not used.' },
      { text: 'Driver waited 4 hours at pickup for freight to be ready', answer: 'Detention', why: 'Detention applies at pickup too.' },
      { text: 'Receipt from the warehouse\'s unloading service', answer: 'Lumper', why: 'That receipt supports the lumper charge.' },
      { text: 'Shipper says "we have no freight" when the truck arrives', answer: 'TONU', why: 'The truck came but hauled nothing.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'An invoice dated 03/10 is on Net 30 terms. When is it due?', options: [
      { text: '04/09', correct: true, why: '30 days after 03/10 is 04/09.' },
      { text: '03/30', correct: false, why: 'That is only 20 days later.' },
      { text: '04/10', correct: false, why: 'March has 31 days, so 30 days lands on 04/09.' },
      { text: '03/10 of next year', correct: false, why: 'Net 30 means 30 days, not a year.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'What does Net 45 mean on an invoice?', o: ['Payment is due 45 days after the invoice date', 'The carrier pays a $45 processing fee to the broker', 'Payment is due within 45 hours', 'Only 45% is paid upfront'], a: 0, e: 'Net terms count days from the invoice date.' },
    { t: 'scenario', q: 'On site 5 hours with 2 free hours at $40 an hour. How much detention?', o: ['$120', '$200', '$80', '$160'], a: 0, e: '5 hours on site minus 2 free = 3 × $40 = $120.' },
    { t: 'mc', q: 'Why do carriers use factoring?', o: ['To get cash now instead of waiting weeks', 'To lower their insurance premium for the year', 'To avoid sending documents', 'To raise the rate on the load'], a: 0, e: 'The factor pays early for a fee.' }
  ],
  takeaways: ['Accessorials need terms and proof.', 'Factoring trades a fee for faster cash.'],
  tips: ['Subtract free time before multiplying by the rate.'],
  mistakes: ['Billing detention for the whole time on site.']
});

deepen('operations.m5.l1', {
  minutes: 18,
  body: [
    { h: 'Worked tender' },
    { msg: { kind: 'message', title: 'Tender from Harbor Foods', text: 'Pickup: Harbor Foods DC, Elgin IL, Tue 08:00. Deliver: FreshMart DC, Joliet IL, Tue 14:00-16:00. 53\' reefer at 34°F. 22 pallets, 38,000 lb. Rate $950 all in. PO 77120.' } },
    { table: { head: ['TMS field', 'Entered', 'Check'], rows: [
      ['Pickup', 'Elgin IL, Tue 08:00', 'Matches tender'],
      ['Delivery window', 'Tue 14:00–16:00', 'Window, not one time'],
      ['Equipment', '53\' reefer, 34°F', 'Unit written with the number'],
      ['Weight / count', '38,000 lb, 22 pallets', 'Matches tender'],
      ['Rate', '$950', 'Matches the rate con'],
      ['Reference', 'PO 77120', 'Needed at delivery and on the invoice']
    ] } }
  ],
  practiceTitle: 'Enter it right',
  practice: [
    { exercise: { type: 'extract', prompt: 'Pull the key fields from the tender.', sourceLabel: 'Tender', source: 'Load for Crestline: pick up Lakeview Paper, Kenosha WI, Mon 07:00. Deliver Midway Print, Gary IN, Mon 13:00. Dry van. 18 pallets. Rate $780. Ref PO 55312.', fields: [
      { label: 'PO number', accept: ['55312', 'PO 55312'] },
      { label: 'Rate ($)', accept: ['780', '$780'] },
      { label: 'Equipment', accept: ['dry van', 'Dry van', 'van'] }
    ] } },
    { exercise: { type: 'classify', prompt: 'What goes wrong later if this is entered wrong?', categories: ['Missed appointment', 'Rejected invoice', 'Wrong truck sent'], items: [
      { text: 'Delivery time entered in the wrong time zone', answer: 'Missed appointment', why: 'The driver arrives an hour off.' },
      { text: 'PO number left out', answer: 'Rejected invoice', why: 'The customer can\'t match the bill.' },
      { text: 'Reefer load entered as dry van', answer: 'Wrong truck sent', why: 'Dispatch books the wrong equipment.' },
      { text: 'Rate typed as $1,590 instead of $1,950', answer: 'Rejected invoice', why: 'The bill won\'t match the rate con.' },
      { text: 'Pickup date typed as Wednesday instead of Tuesday', answer: 'Missed appointment', why: 'The truck shows up a day late.' },
      { text: 'Flatbed load entered as a 53\' van', answer: 'Wrong truck sent', why: 'A van can\'t carry this freight.' }
    ] } },
    { exercise: { type: 'order', prompt: 'Put order entry in order.', items: [
      'Receive the tender',
      'Check stops, times, equipment, rate and references',
      'Ask the customer about anything unclear',
      'Enter the load in the TMS and attach documents',
      'Hand the load to dispatch for planning'
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why write the temperature unit with a reefer set-point?', o: ['34 with no unit could mean °F or °C', 'The TMS rejects numbers entered without a unit', 'Drivers are paid by degree', 'Brokers charge extra for units'], a: 0, e: 'A wrong unit can freeze or spoil the load.' },
    { t: 'scenario', q: 'The tender says "deliver Tuesday" with no time. You:', o: ['Ask the customer for the time or window', 'Enter 08:00 as a guess', 'Leave it blank for dispatch to sort out', 'Pick the driver\'s preferred time'], a: 0, e: 'Guessed times become missed appointments.' },
    { t: 'mc', q: 'Where does the PO number from a tender get used later?', o: ['At delivery and on the invoice', 'Only in the driver\'s logbook', 'On the fuel tax report', 'In the truck\'s maintenance file'], a: 0, e: 'Receivers and billing both need the reference.' }
  ],
  takeaways: ['Order entry errors become missed loads and rejected bills.', 'Ask when the tender is unclear.'],
  tips: ['Read the tender twice: once to enter, once to check.'],
  mistakes: ['Guessing missing details instead of asking.']
});

deepen('operations.m5.l2', {
  minutes: 17,
  body: [
    { h: 'Worked exception update' },
    { table: { head: ['Part', 'Example'], rows: [
      ['What happened', 'T-212 had a tire failure on I-80 at 10:15.'],
      ['Impact', 'New ETA 17:30; appointment was 15:00.'],
      ['Plan', 'Tire service on site; truck rolling by 13:00.'],
      ['What we need', 'Can the receiver take us at 17:30?'],
      ['Next update', '13:00, or sooner if anything changes.']
    ] } },
    { compare: { yes: { title: 'Good update', items: ['Early, before the customer asks', 'Facts, new ETA and plan', 'Sets the next update time'] }, no: { title: 'Weak update', items: ['After the appointment is missed', '"Running late, sorry."', 'Blames the shipper or driver'] } } }
  ],
  practiceTitle: 'Write the update',
  practice: [
    { exercise: { type: 'order', prompt: 'Put the parts of an exception message in order.', items: [
      'What happened, in one sentence',
      'The impact, such as the new ETA',
      'The plan and who is doing what',
      'What you need from the customer',
      'When the next update comes'
    ] } },
    { exercise: { type: 'classify', prompt: 'Which part of the message is this?', categories: ['Impact', 'Plan', 'Next update'], items: [
      { text: 'New ETA tomorrow 07:30 instead of today 18:00', answer: 'Impact', why: 'It says how the customer is affected.' },
      { text: 'A relay driver takes over in Toledo', answer: 'Plan', why: 'It says what you are doing about it.' },
      { text: 'We\'ll call again at 20:00', answer: 'Next update', why: 'It sets the next contact time.' },
      { text: 'Reefer temperature stayed at 34°F throughout', answer: 'Impact', why: 'It tells the customer the freight is safe.' },
      { text: 'Tire service arrives in 45 minutes', answer: 'Plan', why: 'It is the action being taken.' },
      { text: 'I\'ll confirm once the truck is rolling', answer: 'Next update', why: 'It promises the next contact.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'A load will miss its 14:00 appointment. It is now 09:00. When do you tell the customer?', options: [
      { text: 'Now, with a new ETA and a plan', correct: true, why: 'Early notice gives them time to adjust.' },
      { text: 'At 14:00, when the appointment is missed', correct: false, why: 'Too late for the receiver to replan.' },
      { text: 'Only if the customer calls to ask', correct: false, why: 'They should hear it from you first.' },
      { text: 'Tomorrow, after delivery', correct: false, why: 'The customer finds out from someone else.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why give a time for the next update?', o: ['The customer knows when they\'ll hear more', 'Promising a time makes the delay itself shorter', 'It is needed for billing', 'It sets the driver\'s break'], a: 0, e: 'A promised update time reduces worried calls.' },
    { t: 'scenario', q: 'The delay was caused by the shipper loading late. How do you tell the customer?', o: ['State the facts and the plan without blame', 'Say it was the shipper\'s fault and stop there', 'Say nothing about the cause or the new ETA', 'Blame the driver to protect the shipper'], a: 0, e: 'Facts and a plan build trust; blame doesn\'t.' },
    { t: 'mc', q: 'What do customers most dislike about a delay?', o: ['Finding out late with no plan', 'Getting an early warning', 'Receiving a new ETA', 'Being asked about a new slot'], a: 0, e: 'Late news without a plan loses customers.' }
  ],
  takeaways: ['Tell customers early, with facts, impact and a plan.', 'Always set the next update time.'],
  tips: ['Write the next update time in the TMS notes so you keep the promise.'],
  mistakes: ['Sending "running late" with no ETA or plan.']
});

deepen('operations.m6.l1', {
  minutes: 17,
  body: [
    { h: 'Worked handoff' },
    { dialog: [
      ['Driver', 'Brake warning lamp just came on, I\'m at the Gary truck stop.'],
      ['Dispatcher Kai', 'Are you parked safely? I\'m sending this to maintenance now.'],
      ['Kai to maintenance', 'T-212, brake warning lamp, parked at Gary truck stop, loaded, delivery Joliet 15:00. Driver on 555-0142.'],
      ['Maintenance lead Rowan', 'Got it. Mobile tech by 11:30. I\'ll update you by 12:00.'],
      ['Kai to customer service', 'T-212 may be late for Joliet 15:00; update at 12:00.']
    ] },
    `Each handoff says what, where, the impact and how to reach the driver. Each owner confirms and sets a time for the next update.`
  ],
  practiceTitle: 'Who owns it?',
  practice: [
    { exercise: { type: 'classify', prompt: 'Which team owns this?', categories: ['Customer service', 'Dispatch', 'Maintenance', 'Billing'], items: [
      { text: 'Customer adds a second delivery stop', answer: 'Customer service', why: 'They take customer changes and update the order.' },
      { text: 'Choosing which driver takes the load', answer: 'Dispatch', why: 'Dispatch decides which driver takes loads.' },
      { text: 'Trailer due for its annual inspection', answer: 'Maintenance', why: 'Inspections are maintenance work.' },
      { text: 'Broker short-paid the invoice by $75', answer: 'Billing', why: 'Billing handles payment disputes.' },
      { text: 'Driver needs a new plan after a breakdown', answer: 'Dispatch', why: 'Dispatch owns the driver\'s plan.' },
      { text: 'Lumper receipt missing from the packet', answer: 'Billing', why: 'Billing assembles the packet.' }
    ] } },
    { exercise: { type: 'multi', prompt: 'Which belong in a good handoff? Select all that apply.', options: [
      { text: 'Unit number and location', correct: true, why: 'The next team needs to find the truck.' },
      { text: 'Impact on the load', correct: true, why: 'They can judge how urgent it is.' },
      { text: 'How to reach the driver', correct: true, why: 'Saves a round of calls.' },
      { text: '"Can someone look at this?" with no details', correct: false, why: 'Nobody knows what or where.' },
      { text: 'A long story of how the day went', correct: false, why: 'Facts first; the rest slows them down.' }
    ] } },
    { exercise: { type: 'choose', prompt: 'You emailed maintenance about a brake lamp an hour ago and got no reply. What do you do?', options: [
      { text: 'Call the maintenance lead to confirm someone owns it', correct: true, why: 'A handoff isn\'t done until someone accepts it.' },
      { text: 'Assume they are on it and move on', correct: false, why: 'That is how problems fall between teams.' },
      { text: 'Tell the driver to keep driving', correct: false, why: 'A brake warning needs a check first.' },
      { text: 'Send the same email again tomorrow', correct: false, why: 'A safety item can\'t sit overnight.' }
    ] } }
  ],
  checks: [
    { t: 'scenario', q: 'A customer changes the delivery time. Who should hear first?', o: ['Customer service, who update the order', 'Maintenance, so they can plan repairs around it', 'Billing, so they can change the invoice', 'The fuel tax team, for the miles'], a: 0, e: 'The order changes first, then the driver\'s plan.' },
    { t: 'mc', q: 'When is a handoff complete?', o: ['When the next owner confirms they have it', 'When you send the email with all the details', 'When you mention it in the hallway', 'At the end of your shift'], a: 0, e: 'Unconfirmed handoffs get dropped.' },
    { t: 'mc', q: 'Why name a time for the next update in a handoff?', o: ['Both teams know when to check back', 'A set time makes the repair itself cheaper', 'It is needed on the invoice', 'It sets the driver\'s pay rate'], a: 0, e: 'A set time stops the issue going quiet.' }
  ],
  takeaways: ['Problems happen at handoffs.', 'A handoff is done when the next owner confirms.'],
  tips: ['Include unit, location, impact and driver contact in every handoff.'],
  mistakes: ['Assuming an email means someone owns the problem.']
});

deepen('operations.m6.l2', {
  minutes: 17,
  body: [
    { h: 'Worked morning report' },
    { table: { head: ['Load', 'ETA', 'Appointment', 'Last update', 'Action'], rows: [
      ['70411', '13:10', '14:00', '20 min ago', 'On track: no action'],
      ['70415', '15:40', '14:00', '4 hours ago', 'Confirm ETA with driver; warn receiver'],
      ['70420', '—', 'Pickup today 10:00', 'Not covered', 'Dispatch: cover now or tell customer'],
      ['70428', '09:30', '16:00', '1 hour ago', 'Early: ask if receiver can take it sooner']
    ] } }
  ],
  practiceTitle: 'Act on the report',
  practice: [
    { exercise: { type: 'classify', prompt: 'What does this report line need?', categories: ['Act now', 'Watch', 'No action'], items: [
      { text: 'Pickup today at 10:00, no truck assigned', answer: 'Act now', why: 'The pickup will be missed.' },
      { text: 'ETA 30 minutes before appointment, updated 2 hours ago', answer: 'Watch', why: 'Tight and slightly stale.' },
      { text: 'ETA 3 hours early, updated 15 minutes ago', answer: 'No action', why: 'Well ahead and fresh.' },
      { text: 'ETA past the appointment', answer: 'Act now', why: 'The customer needs a warning and plan.' },
      { text: 'Uncovered load picking up next week', answer: 'Watch', why: 'Not urgent yet, but track it.' },
      { text: 'Delivered with POD uploaded', answer: 'No action', why: 'The load is finished and documented.' }
    ] } },
    { exercise: { type: 'extract', prompt: 'Read the report line.', sourceLabel: 'At-risk report', source: 'Load 70433 | ETA 16:20 | Appointment 15:00 | Last update 09:05 | Now 12:00', fields: [
      { label: 'Minutes late vs appointment', accept: ['80', '80 min', '80 minutes', '1h20', '1:20'] },
      { label: 'Hours since last update', accept: ['3', '2.9', '3 h', '3 hours', 'about 3'] }
    ] } },
    { exercise: { type: 'order', prompt: 'Order the morning review from most to least urgent.', items: [
      'Uncovered pickups for today',
      'Loads with an ETA past the appointment',
      'Loads with no update for hours',
      'Trucks empty tomorrow without a load',
      'Delivered loads missing a POD'
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'When does a daily report actually help the operation?', o: ['When someone reads it and acts on it', 'When it is printed and filed each morning', 'When it has as many columns as possible', 'When it is emailed to every employee'], a: 0, e: 'A report nobody acts on changes nothing.' },
    { t: 'scenario', q: 'A load shows on time, but its last update was 6 hours ago. You:', o: ['Confirm the real position with the driver', 'Trust the ETA because the report says on time', 'Remove it from the report', 'Mark it delivered to clear the list'], a: 0, e: 'A stale ETA can hide a problem.' },
    { t: 'mc', q: 'Why look at trucks that will be empty tomorrow?', o: ['Dispatch can line up loads before they sit', 'Maintenance must wash them before the next load', 'Billing invoices empty trucks', 'They count for fuel tax'], a: 0, e: 'Empty trucks earn nothing; planning ahead fills them.' }
  ],
  takeaways: ['Reports matter only when someone acts.', 'Stale updates are a warning sign.'],
  tips: ['Start with today\'s uncovered pickups.'],
  mistakes: ['Trusting an "on time" ETA that hasn\'t updated in hours.']
});

deepen('operations.m2.l5', {
  minutes: 22,
  body: [
    { h: 'Worked correction' },
    { table: { head: ['Draft line', 'Problem', 'Corrected line'], rows: [
      ['Line haul $2,100', 'Rate con says $1,900', 'Line haul $1,900'],
      ['Detention 5 h × $50 = $250', '2 hours were free', 'Detention 3 h × $50 = $150'],
      ['Lumper $185', 'Receipt attached', 'Lumper $185 (no change)'],
      ['Load # NFB-448231', 'Digits swapped', 'Load # NFB-448213'],
      ['Total $2,535', 'Recalculate', 'Total $2,235']
    ] } },
    { msg: { kind: 'note', title: 'Resubmission note', text: 'Corrected invoice CFL-1045 for NFB-448213: line haul now matches the rate con, detention reduced to 3 billable hours. Full packet attached.' } }
  ],
  practiceTitle: 'Fix and resubmit',
  practice: [
    { exercise: { type: 'extract', prompt: 'Correct the invoice total.', sourceLabel: 'Draft invoice', source: 'Line haul: $1,850 (rate con: $1,850)\nFuel surcharge: $260\nDetention: 4 h × $50 = $200 (2 hours free in rate con)\nLumper: $150 (receipt attached)', fields: [
      { label: 'Correct detention ($)', accept: ['100', '$100'] },
      { label: 'Correct total ($)', accept: ['2360', '2,360', '$2,360', '$2360'] }
    ] } },
    { exercise: { type: 'order', prompt: 'Put the rejection fix in order.', items: [
      'Read the rejection reason',
      'Compare the invoice with the rate con and documents',
      'Correct the error or get the missing document',
      'Resubmit the full packet with a short note',
      'Track it until it is paid'
    ] } },
    { exercise: { type: 'choose', prompt: 'The broker says "already invoiced" for NFB-448213. Your system shows only one invoice. What do you do?', options: [
      { text: 'Ask which invoice number they have on file and compare', correct: true, why: 'Another invoice may have gone out by mistake, or theirs is wrong.' },
      { text: 'Send the same invoice again with a new number', correct: false, why: 'That creates a real duplicate.' },
      { text: 'Write the load off as unpaid', correct: false, why: 'You may still be owed the money.' },
      { text: 'Bill the shipper directly instead of the broker', correct: false, why: 'The broker is your customer on this load.' }
    ] } }
  ],
  checks: [
    { t: 'mc', q: 'Why send the full packet when you resubmit?', o: ['The reviewer may not have the first one', 'A bigger packet is paid at a higher rate', 'It resets the payment terms to zero', 'Brokers charge less for full packets'], a: 0, e: 'A complete packet avoids a second rejection.' },
    { t: 'scenario', q: 'Your invoice number CFL-1046 was used twice by mistake. What do you do?', o: ['Give the second invoice a new number and tell the broker', 'Leave both as they are and let the broker sort it out', 'Delete the first invoice from your records', 'Combine both loads on one invoice'], a: 0, e: 'Each invoice needs a unique number.' },
    { t: 'mc', q: 'What should a resubmission note say?', o: ['What changed and what is attached', 'Why the broker was wrong to reject it', 'The driver\'s name and phone number', 'A request to pay double next time'], a: 0, e: 'A short factual note speeds up review.' }
  ],
  takeaways: ['Fix the cause, then resubmit the whole packet.', 'Track rejected invoices until paid.'],
  tips: ['Keep a list of each broker\'s common rejection reasons.'],
  mistakes: ['Resubmitting the same error a second time.']
});
