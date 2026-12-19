/* ---------------------------------------------------------------------------
   CONTENT — SECURITY BEGINNER, modules 3–4: digital security basics, fraud,
   facilities, driver parking safety and reporting. General good practice;
   company procedures may differ and lessons say "follow your company's
   procedure" where they do. People, units and amounts are fictional.
   --------------------------------------------------------------------------- */
SECURITY.modules.push(
  {
    id: 'm3', title: 'Digital Security Basics', summary: 'Phishing, passwords and sign-in, phones and devices, and personal data.',
    lessons: [
      {
        id: 'l1', title: 'Spotting Phishing', minutes: 13,
        objectives: ['Recognize the signs of a phishing email, text or message', 'Check a link or attachment safely before acting', 'Report phishing, including when you already clicked'],
        body: [
          `**Phishing** is a fake message that tries to get you to click a link, open a file, enter a password or send money. In trucking it often looks like a load tender (an offer of a load), a [[Rate confirmation|rate con]] (the written deal for one load), an invoice, a fuel card alert or a message from the ELD or telematics provider.`,
          { tiles: [
            { icon: 'clock', title: 'Urgency', text: '"Your account will be locked in 1 hour." "Pay today or the load is cancelled."' },
            { icon: 'users', title: 'Familiar name, wrong address', text: 'The name says a known broker; the email address is slightly different.' },
            { icon: 'external', title: 'Links that don\'t match', text: 'The text says one site; the real link goes somewhere else.' },
            { icon: 'file', title: 'Unexpected attachments', text: 'A "rate con" or "invoice" you weren\'t expecting, especially a ZIP or a file that asks to enable macros.' }
          ] },
          { h: 'Check before you click' },
          { ul: ['Look at the sender\'s full address, not just the name.', 'Hover over a link (or long-press on a phone) to see where it really goes.', 'If in doubt, don\'t use the message. Go to the site yourself, or call the sender on a number you already have.', 'Never enter your password on a page you reached from an unexpected message.'] },
          { callout: { kind: 'warning', title: 'Clicked? Report it now', text: 'If you clicked a link, opened a file or entered a password, tell IT or security immediately. Minutes matter. You won\'t be in trouble for reporting; hiding it is what causes damage.' } },
          { compare: {
            yes: { title: 'You can do', items: ['Delete obvious spam', 'Report suspicious messages using the company\'s method', 'Verify a sender by calling a known number', 'Report right away if you clicked'] },
            no: { title: 'Escalate, don\'t decide', items: ['Anything you clicked or entered a password into (IT, security)', 'Messages asking for payments or bank changes (accounts payable)', 'Phishing that names real loads or customers (security)'] }
          } }
        ],
        example: { title: 'The "rate con" ZIP', text: 'A dispatcher receives "Rate Confirmation 88213" from a broker she knows, with a ZIP attached. The sender\'s address ends in a misspelled domain. She doesn\'t open it, calls the broker on the number in their file (the broker sent nothing), and reports the email. IT blocks the domain for the whole company that afternoon.' },
        practical: { title: 'Phish or fine?', exercise: { type: 'classify', prompt: 'Sort each message.', categories: ['Likely phishing', 'Likely fine'], items: [
          { text: '"Your fuel card is suspended. Log in here within 1 hour." from an unknown address', answer: 'Likely phishing', why: 'Urgency, login request, unknown sender.' },
          { text: 'A rate con you asked for, from the broker\'s usual address, as a PDF', answer: 'Likely fine', why: 'Expected, known sender, normal format.' },
          { text: 'An invoice ZIP from a vendor you never use', answer: 'Likely phishing', why: 'Unexpected attachment, unknown relationship.' },
          { text: 'A text asking you to buy gift cards for "the CEO"', answer: 'Likely phishing', why: 'Urgent gift-card requests are a classic scam.' }
        ] } },
        check: [
          { t: 'mc', q: 'Which is a common sign of phishing?', o: ['A message you were expecting', 'Urgency plus a request to log in or pay', 'A sender you speak to every week', 'A plain-text message with no links'], a: 1, e: 'Pressure plus a login or payment request is the classic pattern.' },
          { t: 'mc', q: 'How do you check where a link really goes?', o: ['Click it and see', 'Hover over it or long-press to see the address', 'Reply and ask the sender', 'Forward it to a colleague to test'], a: 1, e: 'Look at the real address before clicking.' },
          { t: 'tf', q: 'If you already entered your password on a fake page, the best thing is to report it immediately.', a: true, e: 'Fast reporting lets IT reset access before damage is done.' }
        ],
        takeaways: ['Phishing looks like normal trucking messages.', 'Check the sender address and the real link.', 'Verify through a channel you already have.', 'Report fast, especially if you clicked.'],
        tips: ['Bookmark the sites you log into, and use the bookmark.', 'Learn your company\'s "report phishing" method.'],
        mistakes: ['Trusting the display name.', 'Staying quiet after clicking.']
      },
      {
        id: 'l2', title: 'Passwords, Sign-In Codes and Account Takeover', minutes: 12,
        objectives: ['Create and store strong, unique passwords', 'Use two-step sign-in and protect the codes', 'Recognize and report signs your account was taken over'],
        body: [
          `Most break-ins don't need hacking skills. They use a password that was reused, guessed or phished. One stolen login to the TMS, ELD portal, fuel card site or email can give a criminal loads, locations and payments.`,
          { h: 'Strong and unique' },
          { ul: ['Use a long passphrase (several random words), not a short complex word.', 'Use a different password for every system. Reuse is how one leak becomes many.', 'Use the password manager your company approves. Don\'t keep passwords on sticky notes or in a text file.'] },
          { h: 'Two-step sign-in' },
          `Two-step (multi-factor) sign-in adds a code from an app, a text or a security key. It stops most stolen-password attacks, but only if you never share the code. Nobody legitimate asks for it: not IT, not the vendor, not your manager.`,
          { callout: { kind: 'warning', title: 'Unexpected sign-in prompts', text: 'If your phone asks you to approve a sign-in you didn\'t start, deny it and report it. Someone has your password.' } },
          { h: 'Signs of takeover' },
          { ul: ['Emails in your sent folder you didn\'t write', 'New inbox rules forwarding or hiding mail', 'Password reset emails you didn\'t ask for', 'Colleagues asking about odd messages "from you"'] },
          { compare: {
            yes: { title: 'You can do', items: ['Change your own password', 'Set up two-step sign-in', 'Deny unexpected sign-in prompts', 'Report signs of takeover'] },
            no: { title: 'Escalate, don\'t decide', items: ['Resetting someone else\'s account (IT)', 'Sharing an account for a shift (not allowed; ask IT)', 'A suspected takeover (IT, security, immediately)'] }
          } }
        ],
        example: { title: 'Ten approvals at midnight', text: 'A coordinator\'s phone buzzes with sign-in approval requests at midnight, again and again. Half-asleep, he almost taps "Approve" to make it stop. Instead he denies every one and calls the IT on-call line right away. IT finds his password in a leak from an old shopping site where he had reused it. They reset it that night: the second step (his approval) was the only thing that had kept the attacker out.' },
        practical: { title: 'Good practice?', exercise: { type: 'classify', prompt: 'Good practice or risk?', categories: ['Good practice', 'Risk'], items: [
          { text: 'A different passphrase for email and the TMS, stored in the company password manager', answer: 'Good practice', why: 'Unique and stored safely.' },
          { text: 'Approving a sign-in prompt you didn\'t start, to make it stop', answer: 'Risk', why: 'That lets the attacker in.' },
          { text: 'Reading your sign-in code to "IT" on the phone', answer: 'Risk', why: 'Nobody legitimate asks for it.' },
          { text: 'Turning on two-step sign-in for the fuel card portal', answer: 'Good practice', why: 'Blocks most stolen-password attacks.' }
        ] } },
        check: [
          { t: 'mc', q: 'Why use a different password for every system?', o: ['It\'s easier to remember', 'One leaked password can\'t open the others', 'Systems require it by law', 'It makes two-step sign-in unnecessary'], a: 1, e: 'Reuse turns one leak into many break-ins.' },
          { t: 'wwyd', q: 'Your phone shows a sign-in request you didn\'t start. You:', o: ['Approve it to see what happens', 'Deny it and report it', 'Ignore it and keep working', 'Turn off two-step sign-in'], a: 1, e: 'Someone has your password. Deny and report.' },
          { t: 'mc', q: 'Which is a sign your email was taken over?', o: ['A new forwarding rule you didn\'t create', 'A newsletter you signed up for', 'An email from your manager', 'A full inbox'], a: 0, e: 'Attackers add rules to hide or forward mail.' }
        ],
        takeaways: ['Long, unique passphrases in a password manager.', 'Two-step sign-in, and never share the code.', 'Deny unexpected prompts and report them.', 'Know the signs of takeover.'],
        tips: ['Turn on two-step sign-in everywhere it\'s offered.', 'Check your mailbox rules now and then.'],
        mistakes: ['Reusing a personal password at work.', 'Approving prompts to make them stop.']
      },
      {
        id: 'l3', title: 'Phones, Tablets and Devices', minutes: 12,
        objectives: ['Secure a work phone or tablet', 'Handle a lost or stolen device quickly', 'Recognize risky apps, networks and USB devices'],
        body: [
          `Phones and tablets hold the same access as a laptop: email, the TMS, messaging with drivers, sometimes the ELD or telematics app. A lost phone without a lock can expose all of it.`,
          { ul: ['Use a screen lock (PIN or biometrics) and let it lock quickly.', 'Install updates when they arrive.', 'Install apps only from the official store and only those your company allows.', 'Don\'t share work devices with family or friends.', 'Avoid sensitive work on open public Wi-Fi unless the company provides a secure connection.', 'Don\'t plug in unknown USB sticks or cables; they can carry malware.'] },
          { callout: { kind: 'warning', title: 'Lost or stolen? Report within minutes', text: 'Tell IT or your manager right away, even if you think you just misplaced it. IT can often lock or wipe it remotely, and reset your accounts.' } },
          { compare: {
            yes: { title: 'You can do', items: ['Lock and update your devices', 'Use approved apps', 'Report a lost device at once'] },
            no: { title: 'Escalate, don\'t decide', items: ['Installing unapproved apps for work (IT)', 'Connecting personal devices to company systems (IT, per policy)', 'A found USB stick (give it to IT; don\'t plug it in)'] }
          } }
        ],
        example: { title: 'The tablet in the truck stop', text: 'A driver leaves a company tablet on a truck stop counter. He notices 20 minutes later and calls dispatch, who calls IT. IT locks the tablet remotely before anyone can use it. It turned up later at the counter, but with the TMS app open and no lock, it could have exposed every load on the board.' },
        practical: { title: 'Safe or not?', exercise: { type: 'choose', prompt: 'You find a USB stick labeled "Payroll Q3" in the parking lot. You:', options: [
          { text: 'Plug it in to find the owner', correct: false, why: 'Dropped USB sticks are a known way to spread malware.' },
          { text: 'Hand it to IT or security without plugging it in', correct: true, why: 'They can handle it safely.' },
          { text: 'Throw it away', correct: false, why: 'It may be evidence of an attack; let IT decide.' }
        ] } },
        check: [
          { t: 'mc', q: 'What should you do first if a work phone is lost?', o: ['Wait a day to see if it turns up', 'Report it to IT or your manager right away', 'Buy a new one yourself', 'Change your phone wallpaper'], a: 1, e: 'Fast reports let IT lock or wipe it.' },
          { t: 'tf', q: 'Unknown USB sticks are safe to plug in if you have antivirus.', a: false, e: 'Don\'t plug them in. Give them to IT.' },
          { t: 'mc', q: 'Which helps keep a device secure?', o: ['Postponing updates', 'A screen lock and prompt updates', 'Sharing it with family', 'Apps from any website'], a: 1, e: 'Locks and updates are the basics.' }
        ],
        takeaways: ['Lock, update, approved apps only.', 'Report lost devices within minutes.', 'No unknown USB devices; careful with public Wi-Fi.'],
        tips: ['Set the screen to lock after a minute or two.', 'Keep IT\'s number in your phone and on paper.'],
        mistakes: ['No screen lock on a work phone.', 'Waiting a day before reporting a lost device.']
      },
      {
        id: 'l4', title: 'Personal Data and Privacy Basics', minutes: 12,
        objectives: ['Recognize personal data in daily work', 'Share personal data only when the job needs it', 'Store and dispose of personal data properly'],
        body: [
          `Trucking offices handle a lot of personal data: drivers' names, phone numbers, home addresses, license and medical card details, pay, location history and camera video. Misused, it can cause identity theft, harassment, or legal trouble for the company.`,
          { table: { head: ['Data', 'Who usually needs it'], rows: [
            ['Driver phone number', 'Dispatch, maintenance for a repair (better: a three-way call)'],
            ['Home address', 'HR, payroll; rarely anyone else'],
            ['License and medical card', 'Safety and compliance'],
            ['Pay and bank details', 'Payroll only'],
            ['Location history and video', 'Dispatch, safety, as the job needs']
          ] } },
          { h: 'Rules of thumb' },
          { ul: ['**Need to know**: share only what this task needs, with people who need it.', '**Right channel**: use company systems, not personal email or chat groups.', '**Store properly**: no spreadsheets of driver data on your desktop or USB sticks.', '**Dispose properly**: shred paper; delete files according to company procedure.', 'Follow your company\'s privacy policy and the laws where you work.'] },
          { compare: {
            yes: { title: 'You can do', items: ['Use personal data your job needs', 'Give the minimum to a verified person who needs it', 'Shred paperwork with personal data'] },
            no: { title: 'Escalate, don\'t decide', items: ['Requests from outside the company for driver data (supervisor)', 'Data sent to the wrong person (privacy or IT, at once)', 'Requests from police or lawyers (manager, legal)'] }
          } }
        ],
        example: { title: 'The group chat', text: 'To speed things up, a dispatcher posts a spreadsheet with all drivers\' phone numbers and home addresses in a chat group that includes two outside vendors. A driver later complains that a vendor showed up at his house about a bill. The fleet removes the file, reports the incident to its privacy lead, and limits who can export driver data.' },
        practical: { title: 'Share or not?', exercise: { type: 'classify', prompt: 'Should you share it?', categories: ['Share (minimum, verified)', 'Don\'t share; escalate'], items: [
          { text: 'Connecting the shop fixing T-122 with its driver on a three-way call', answer: 'Share (minimum, verified)', why: 'The job needs contact.' },
          { text: 'A driver\'s home address to a caller claiming to be a lawyer', answer: 'Don\'t share; escalate', why: 'Unverified, outside the company.' },
          { text: 'A driver\'s pay rate to another driver', answer: 'Don\'t share; escalate', why: 'Pay rates are private payroll data.' },
          { text: 'A truck\'s location to the verified tow company you dispatched', answer: 'Share (minimum, verified)', why: 'Needed for the job.' }
        ] } },
        check: [
          { t: 'mc', q: 'Who usually needs a driver\'s home address?', o: ['Everyone in dispatch', 'HR and payroll', 'Every vendor', 'Brokers'], a: 1, e: 'Home addresses rarely belong outside HR and payroll.' },
          { t: 'mc', q: 'What is "need to know"?', o: ['Share everything with anyone in the company', 'Share only what the task needs, with people who need it', 'Keep all data to yourself, whoever asks for it', 'Share whatever is asked, as long as it\'s by email'], a: 1, e: 'The minimum, to the right person.' },
          { t: 'tf', q: 'If you send personal data to the wrong person, you should report it right away.', a: true, e: 'Quick reports limit the harm and may be legally required.' }
        ],
        takeaways: ['Driver data is personal data.', 'Need to know, right channel.', 'Store and dispose of it properly.', 'Report mistakes fast.'],
        tips: ['Use three-way calls instead of handing out driver numbers.', 'Ask before exporting lists of drivers.'],
        mistakes: ['Posting driver lists in group chats.', 'Keeping driver spreadsheets on personal devices.']
      }
    ]
  },
  {
    id: 'm4', title: 'Fraud, Facilities and Reporting', summary: 'Fuel card fraud, office and terminal security, parking safety, and how to report.',
    lessons: [
      {
        id: 'l1', title: 'Fuel Card Fraud and Skimmers', minutes: 13,
        objectives: ['Recognize common fuel card fraud patterns', 'Help drivers avoid skimmers and card scams', 'Report suspected fuel fraud correctly'],
        body: [
          `Fuel cards are a frequent target because fuel is easy to sell. Fraud comes from outside (skimmers, phishing, stolen cards) and sometimes inside (fuel for personal vehicles).`,
          { table: { head: ['Pattern', 'What it looks like'], rows: [
            ['Skimming', 'A hidden device in the pump reader copies the card; fraudulent purchases follow elsewhere'],
            ['Phishing', 'A fake "card suspended" call or text asks the driver for the card number and PIN'],
            ['Over-tank fill', 'More gallons than the truck\'s tanks can hold (a separate reefer fuel line on the receipt is normal)'],
            ['Odd time or place', 'Fuel far from the truck\'s location, two fills close together, or many small purchases at odd hours'],
            ['Wrong product', 'Gasoline on a diesel truck, or items the card policy doesn\'t allow']
          ] } },
          { h: 'Help drivers protect cards' },
          { ul: ['Use pumps closer to the building or pay inside when something looks wrong.', 'Check the reader: loose parts, tape, or a reader that sticks out.', 'Never give the card number or PIN by phone or text, even if the caller says they are the card company.', 'Report a lost card at once.'] },
          { compare: {
            yes: { title: 'You can do', items: ['Pass on safe-fueling tips', 'Flag odd transactions to your manager', 'Report a lost or stolen card at once'] },
            no: { title: 'Escalate, don\'t decide', items: ['Accusing or questioning a driver about fraud (manager, security)', 'Cancelling or limiting cards, if not your role (fuel card admin)', 'Contacting police (security, manager)'] }
          } }
        ],
        example: { title: 'Fuel in two states at once', text: 'A fuel report shows two purchases on one card 25 minutes apart, 300 miles apart. The truck\'s GPS matches the first. The card admin cancels the card and issues a new one; the driver confirms he used a pump with a loose reader that morning. The company reports the skimmer location to the truck stop.' },
        practical: { title: 'Flag it?', exercise: { type: 'multi', prompt: 'Which transactions should you flag? Select all that apply.', options: [
          { text: '260 gallons on a truck with 200-gallon tanks', correct: true, why: 'More than the tanks hold.' },
          { text: '140 gallons at the usual stop on the route', correct: false, why: 'It fits the tanks, the route and the usual stop, so nothing points to misuse.' },
          { text: 'Gasoline purchase on a diesel tractor\'s card', correct: true, why: 'A diesel tractor doesn\'t use gasoline, so flag it.' },
          { text: 'Purchase 200 miles from where the truck\'s GPS shows it', correct: true, why: 'Card used away from the truck.' },
          { text: 'DEF purchase at the fuel stop on the route', correct: false, why: 'Diesel trucks use DEF, so a normal purchase isn\'t suspicious.' }
        ] } },
        check: [
          { t: 'mc', q: 'What is a skimmer?', o: ['A fuel additive sold at truck stops', 'A hidden device that copies card data at the pump', 'A type of fuel discount for fleet cards', 'A sensor that reports the tank\'s fuel level'], a: 1, e: 'Skimmers copy card details for later fraud.' },
          { t: 'tf', q: 'A driver should give the card PIN to a caller who says they are from the fuel card company.', a: false, e: 'Never share the PIN by phone or text.' },
          { t: 'mc', q: 'You suspect a driver of buying fuel for a personal car. You:', o: ['Confront the driver on the phone', 'Report it to your manager or security', 'Cancel the driver\'s pay', 'Post about it in the drivers\' chat'], a: 1, e: 'Investigation belongs to the manager or security.' }
        ],
        takeaways: ['Know the patterns: skimming, phishing, over-tank fills, odd times and places.', 'Never share card numbers or PINs.', 'Flag, don\'t investigate.'],
        tips: ['Compare fuel locations with GPS when something looks odd.', 'Share a short safe-fueling tip sheet with drivers.'],
        mistakes: ['Ignoring small, repeated odd purchases.', 'Confronting drivers yourself.']
      },
      {
        id: 'l2', title: 'Office and Terminal Physical Security', minutes: 12,
        objectives: ['Control who enters the office, shop and yard', 'Protect keys, documents and screens', 'Handle visitors and tailgating politely and firmly'],
        body: [
          `Many thefts start inside the fence: a stranger in the shop, a key board in plain sight, load paperwork on a desk by the window.`,
          { ul: ['**Doors and gates**: keep them closed; don\'t prop them open.', '**Tailgating**: don\'t let someone follow you through a badge door without checking who they are.', '**Visitors**: sign them in, give a visitor badge, and escort them where policy requires.', '**Keys**: truck and trailer keys in a locked box or system, signed out and back in.', '**Desks and screens**: lock your screen; don\'t leave load paperwork, seals or keys in view.', '**Vendors**: check their work order or appointment before letting them into the shop or yard.'] },
          { callout: { kind: 'tip', title: 'Polite and firm', text: '"Hi, can I help you? I need to sign you in first." Most people expect it. A real visitor won\'t mind; someone who shouldn\'t be there often leaves.' } },
          { compare: {
            yes: { title: 'You can do', items: ['Ask unknown people who they are visiting', 'Sign in and escort visitors', 'Keep keys and paperwork locked away', 'Report propped doors and broken locks'] },
            no: { title: 'Escalate, don\'t decide', items: ['Someone refuses to identify themselves (security, manager)', 'Missing keys (security, maintenance)', 'Physical confrontations (never; call for help)'] }
          } }
        ],
        example: { title: 'The "new mechanic"', text: 'A man in a work shirt follows a technician through the shop door and starts looking at a tractor. The shop lead asks who he\'s with. He says he\'s the new mechanic from the agency. The lead checks the agency schedule (no one booked) and asks him to wait at the front desk. He leaves. That night, the fleet moves the key board out of the shop and into a locked cabinet.' },
        practical: { title: 'Secure or not?', exercise: { type: 'classify', prompt: 'Sort each situation.', categories: ['Secure', 'Fix or report'], items: [
          { text: 'Shop side door propped open with a cone', answer: 'Fix or report', why: 'Anyone can walk in.' },
          { text: 'Tractor keys in a locked box with a sign-out log', answer: 'Secure', why: 'Keys are controlled and every use is tracked.' },
          { text: 'Bills of lading for tonight\'s loads on a desk by the lobby window', answer: 'Fix or report', why: 'Load details in view.' },
          { text: 'Vendor technician signed in with a work order and badge', answer: 'Secure', why: 'The visitor is checked and identified.' }
        ] } },
        check: [
          { t: 'mc', q: 'What is tailgating?', o: ['Driving too close behind another truck on the road', 'Following someone through a secure door without checking in', 'Parking a trailer at the dock with its doors open', 'Leaving the terminal early before the shift ends'], a: 1, e: 'Tailgating bypasses access control.' },
          { t: 'mc', q: 'How should truck keys be kept?', o: ['On a hook by the shop door for quick access', 'In a locked box or system, signed out and in', 'In the ignition of each truck in the yard', 'With each driver, in their personal car'], a: 1, e: 'Control and track key access.' },
          { t: 'wwyd', q: 'A stranger refuses to say who they are visiting. You:', o: ['Let them in, since they seem to know the place', 'Don\'t let them in, and call security or your manager', 'Stand in the doorway and physically block them', 'Ignore them and go back to your work'], a: 1, e: 'Don\'t confront; get help.' }
        ],
        takeaways: ['Closed doors, controlled gates, no tailgating.', 'Sign in and escort visitors.', 'Lock up keys, seals and paperwork.', 'Polite and firm; never confront.'],
        tips: ['Keep a visitor log at the front desk.', 'Check vendor appointments before opening the shop door.'],
        mistakes: ['Propping doors for convenience.', 'Key boards in plain view.']
      },
      {
        id: 'l3', title: 'Driver Parking and Overnight Safety', minutes: 13,
        objectives: ['Help drivers choose safer places to stop', 'Apply the red-zone idea to new loads', 'Respond when a driver feels unsafe where they are parked'],
        body: [
          `Most cargo theft happens while a truck is parked, and drivers are most exposed at night in poorly lit or isolated spots. Dispatch can reduce the risk by planning stops.`,
          { h: 'Safer stops' },
          { ul: ['Secure, well-lit lots with other trucks, cameras and staff, such as known truck stops or fenced lots.', 'Avoid ramps, shoulders, empty lots and industrial streets, except in an emergency.', 'For loaded trailers, especially high value: back the trailer doors against a wall or another trailer where possible, lock the cab, and keep the load details private.'] },
          { h: 'The red zone' },
          `Thieves often follow a loaded truck from the shipper and strike at the first stop. Many fleets require drivers to leave with enough hours and fuel to drive a set distance (often around 200–250 miles) before stopping. Follow your company's rule.`,
          { callout: { kind: 'warning', title: 'A driver who feels unsafe', text: 'If a driver feels unsafe, support moving to a safer place if they can do so legally and safely. If they are threatened, they should stay in the locked cab and call 911. Their safety comes before the load.' } },
          { compare: {
            yes: { title: 'You can do', items: ['Plan stops at safer locations', 'Plan pickups so drivers can clear the red zone', 'Support a driver moving to a safer spot'] },
            no: { title: 'Escalate, don\'t decide', items: ['A threat or crime in progress (911, then security)', 'Exceptions to the red-zone rule (security, manager)', 'Moving a driver beyond their legal hours (never)'] }
          } }
        ],
        example: { title: 'Ten hours, then a pickup', text: 'A driver with 3 hours left is offered a high-value pickup 20 miles away. He could load, but would have to park within the red zone overnight. The dispatcher schedules the pickup for the next morning after his 10-hour break, so he leaves fresh with the hours and fuel to clear the red zone.' },
        practical: { title: 'Where to stop?', exercise: { type: 'choose', prompt: 'A loaded electronics trailer, 6 p.m. Which stop is best?', options: [
          { text: 'An on-ramp shoulder, 30 miles from the shipper', correct: false, why: 'Exposed, unsafe and inside the red zone.' },
          { text: 'A staffed, lit, fenced truck stop 260 miles out, doors backed against a wall', correct: true, why: 'Clears the red zone with a secure, watched lot.' },
          { text: 'An empty industrial street near the shipper', correct: false, why: 'Isolated and inside the red zone.' }
        ] } },
        check: [
          { t: 'mc', q: 'When is a loaded truck most often stolen?', o: ['While driving on the highway', 'While parked', 'While being loaded at the dock', 'At the receiver'], a: 1, e: 'Most cargo theft happens while the truck is parked.' },
          { t: 'mc', q: 'What does the red zone refer to?', o: ['Lower speed limits on highways near large cities', 'The first stretch after pickup, where thieves strike at the first stop', 'A painted area on the dock where trailers can\'t park', 'The list of defects that put a truck out of service'], a: 1, e: 'Leave with enough hours and fuel to clear it.' },
          { t: 'tf', q: 'A threatened driver should stay in the locked cab and call 911.', a: true, e: 'Life safety first; never confront.' }
        ],
        takeaways: ['Most theft happens while parked.', 'Plan secure, staffed, lit stops.', 'Clear the red zone before the first stop.', 'Driver safety comes before cargo.'],
        tips: ['Keep a list of secure lots on your main lanes.', 'Schedule high-value pickups so drivers start fresh.'],
        mistakes: ['Loading high-value freight at the end of a driver\'s day.', 'Telling drivers to park anywhere and "watch the load".']
      },
      {
        id: 'l4', title: 'How to Report a Security Concern', minutes: 11,
        objectives: ['Know what to report', 'Report quickly with the facts that matter', 'Choose the right channel, including for concerns about colleagues'],
        body: [
          `A report that arrives early, with clear facts, is the most useful thing a front-line employee can give the security team. Small things matter: many big losses were preceded by "odd" calls nobody mentioned.`,
          { h: 'What to report' },
          { ul: ['Suspicious calls, emails or messages', 'Strangers in the office, shop or yard', 'Missing keys, seals, devices or paperwork', 'Odd GPS behavior or unexplained movements', 'Fuel or payment anomalies', 'Concerns about anyone\'s behavior, including colleagues'] },
          { h: 'What to include' },
          { table: { head: ['Fact', 'Example'], rows: [
            ['When', 'Tuesday 14:22'],
            ['What happened', 'Caller asked for the seal number on TR-540'],
            ['Who and how', 'Caller number, email address, name given'],
            ['What you did', 'Declined and called the driver back on file'],
            ['Evidence', 'Screenshot, email kept (not deleted), notes']
          ] } },
          { callout: { kind: 'info', title: 'Channels', text: 'Use your company\'s security contact for most concerns, 911 for danger to life, and IT for computer problems. For concerns about a colleague or manager, use HR or an ethics line if your company has one. Report facts, not accusations.' } },
          { compare: {
            yes: { title: 'You can do', items: ['Report concerns, even small ones', 'Keep the evidence as it is', 'Write facts, times and numbers'] },
            no: { title: 'Escalate, don\'t decide', items: ['Investigating on your own (security)', 'Confronting a suspect (never)', 'Talking to police or media about an incident unless asked (security, manager)'] }
          } }
        ],
        example: { title: 'The third odd call', text: 'Three dispatchers each got one odd call that week asking about Friday\'s loads. Nobody reported it because each seemed harmless. When the fourth call came, a new dispatcher reported it. Security connected all four and put extra controls on Friday\'s high-value loads. An attempted pickup with fake paperwork failed at the gate.' },
        practical: { title: 'Build the report', exercise: { type: 'multi', prompt: 'Which belong in your report about a suspicious caller? Select all that apply.', options: [
          { text: 'Time of the call and the caller\'s number', correct: true, why: 'Time and number are the key facts.' },
          { text: 'What they asked for, in their words', correct: true, why: 'Shows what they were after.' },
          { text: 'Your guess about which colleague leaked the information', correct: false, why: 'Report facts, not accusations.' },
          { text: 'What you did in response', correct: true, why: 'Security needs to know.' },
          { text: 'The caller\'s likely motive, as you imagine it', correct: false, why: 'Speculation isn\'t a fact; report what was said and done.' }
        ] } },
        check: [
          { t: 'mc', q: 'Which concern is worth reporting?', o: ['Thefts that have already been completed', 'Small odd events, such as unusual calls', 'Events you can prove with documents', 'Whatever a manager asks you to look into'], a: 1, e: 'Small events, combined, often reveal a plan.' },
          { t: 'mc', q: 'What should you do with a suspicious email?', o: ['Delete it right away', 'Keep it and report it per procedure', 'Forward it to all staff', 'Reply to ask who sent it'], a: 1, e: 'Evidence helps security, so don\'t delete it.' },
          { t: 'mc', q: 'Where should a concern about a colleague go?', o: ['A group chat', 'HR or an ethics line, with facts', 'The colleague directly', 'Social media'], a: 1, e: 'Use the right channel and report facts.' }
        ],
        takeaways: ['Report early, even small things.', 'When, what, who, what you did, evidence.', 'Right channel: security, 911, IT, HR or ethics line.', 'Facts, not accusations.'],
        tips: ['Keep your security contact in your phone.', 'Write notes during the call, not afterward.'],
        mistakes: ['Deleting evidence.', 'Deciding it\'s "probably nothing" without telling anyone.']
      }
    ]
  }
);
SECURITY.outcomes.push('Spot phishing, protect passwords, sign-in codes and devices, and handle personal data correctly', 'Recognize fuel card fraud, keep facilities secure, plan safer parking and report concerns well');
