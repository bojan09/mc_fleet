/* Operations and Security finals: extra steps covering the lessons added in
   Phases 5–7. Appended to the existing exams so earlier steps keep their
   order. All units, people and amounts are fictional. */
EXAMS.operations.steps.push(
  { label: 'Hours', title: 'Can the ETA hold?',
    blocks: [{ msg: { kind: 'note', title: 'Driver · 06:00', text: '480 miles to the receiver. Appointment 15:00. Full 11 hours of driving available. Average about 50 mph with stops.' } }],
    exercise: { type: 'choose', prompt: 'What do you tell the broker at 06:05?', options: [
      { text: '"On time for 15:00."', correct: false, why: '480 ÷ 50 ≈ 9.6 h of driving, plus the 30-minute break and fuel: about 16:30 at the earliest.' },
      { text: '"Realistic arrival about 16:30. Can we move the appointment?"', correct: true, why: 'Bad news early, with a realistic time based on hours and breaks.' },
      { text: '"The driver will skip the break to make it."', correct: false, why: 'The 30-minute break after 8 hours of driving is required.' }
    ] } },
  { label: 'Weight', title: 'The scale ticket',
    blocks: [{ msg: { kind: 'note', title: 'Scale ticket', text: 'Steer 11,600 lb · Drives 35,200 lb · Trailer tandem 31,900 lb · Gross 78,700 lb' } }],
    exercise: { type: 'choose', prompt: 'What do you tell the driver?', options: [
      { text: '"Under 80,000, you\'re legal. Go."', correct: false, why: 'The drive tandem is over 34,000 lb.' },
      { text: '"Slide the trailer tandems forward, then rescale."', correct: true, why: 'Tandems forward moves weight off the drives onto the trailer axles, which have room (31,900 lb). Rescale before leaving.' },
      { text: '"Ask the shipper to remove half the load."', correct: false, why: 'Gross is legal; the weight just needs to be redistributed.' }
    ] } }
);

EXAMS.opsadvanced.steps.push(
  { label: 'Hazmat', title: 'A placarded load',
    exercise: { type: 'multi', prompt: 'A placarded hazmat load is tendered. What must be in place before dispatch? Select all that apply.', options: [
      { text: 'A driver with a hazmat endorsement', correct: true, why: 'Required when placards are required.' },
      { text: 'Shipping papers within the driver\'s reach', correct: true, why: '49 CFR 177.817 requires the papers within reach.' },
      { text: 'A route checked for hazmat restrictions', correct: true, why: 'Tunnels and some areas restrict hazmat.' },
      { text: 'Dispatch decides the hazard class', correct: false, why: 'The shipper classifies the material.' }
    ] } },
  { label: 'Recovery', title: 'Repower at night',
    blocks: [{ msg: { kind: 'note', title: 'Driver · 22:40', text: 'Tractor won\'t restart. Trailer and reefer are fine, running at 34°F. Delivery 06:00, 210 miles away.' } }],
    exercise: { type: 'order', prompt: 'Order your steps.', items: ['Confirm the driver is safe and warning devices are out', 'Hand the tractor repair to maintenance', 'Find a nearby driver with hours to repower', 'Record the seal and reefer temperature at handover', 'Tell the broker the plan and new ETA'] } }
);

EXAMS.opsexpert.steps.push(
  { label: 'Bid', title: 'The RFP lane',
    blocks: [{ msg: { kind: 'note', title: 'RFP lane', text: 'Into a region with little outbound freight. Offered rate covers loaded cost only. 40 loads a week.' } }],
    exercise: { type: 'choose', prompt: 'Your recommendation?', options: [
      { text: 'Bid at the offered rate to win volume.', correct: false, why: 'Empty miles out of the region make it a loss.' },
      { text: 'Bid only at a rate that covers the empty miles, or pair it with outbound freight.', correct: true, why: 'Price the real lane cost and network fit.' },
      { text: 'Bid and cover the losses with fuel surcharge.', correct: false, why: 'Fuel surcharge offsets fuel prices, not empty miles.' }
    ] } },
  { label: 'CSA', title: 'Unsafe Driving rising',
    exercise: { type: 'choose', prompt: 'Speeding violations cluster on one customer\'s lane with tight appointments. Best action?', options: [
      { text: 'Discipline the drivers on that lane.', correct: false, why: 'The schedule is the cause.' },
      { text: 'Renegotiate appointment times so the lane has realistic slack, and monitor the BASIC.', correct: true, why: 'Fix the operations cause.' },
      { text: 'Challenge every violation through DataQs.', correct: false, why: 'DataQs is for incorrect records, not real violations.' }
    ] } }
);

EXAMS.security.steps.push(
  { label: 'Phishing', title: 'An unexpected "rate con"',
    blocks: [{ msg: { kind: 'note', title: 'Email', text: 'From: dispatch@northgate-freight.co (the broker you know uses northgatefreight.com)\nSubject: URGENT rate confirmation 88213\nAttachment: ratecon_88213.zip' } }],
    exercise: { type: 'choose', prompt: 'What do you do?', options: [
      { text: 'Open the ZIP to check the load.', correct: false, why: 'Lookalike domain, urgency and a ZIP: classic phishing.' },
      { text: 'Don\'t open it; call the broker on the number on file and report the email.', correct: true, why: 'Verify through a known channel and report.' },
      { text: 'Reply asking if it\'s real.', correct: false, why: 'The attacker controls that address.' }
    ] } },
  { label: 'Fuel', title: 'Fuel transactions',
    exercise: { type: 'multi', prompt: 'Which transactions do you flag? Select all that apply.', options: [
      { text: '260 gallons on a truck with 200-gallon tanks', correct: true, why: 'More than the tanks hold.' },
      { text: 'Gasoline on a diesel tractor\'s card', correct: true, why: 'Wrong product.' },
      { text: 'A normal fill at the usual stop on the route', correct: false, why: 'It fits the tanks, the route and the usual stop, so nothing points to misuse.' },
      { text: 'A fill 200 miles from where GPS shows the truck', correct: true, why: 'Card used away from the truck.' }
    ] } }
);

EXAMS.secadvanced.steps.push(
  { label: 'Pickup', title: 'A new-driver email',
    blocks: [{ msg: { kind: 'note', title: 'Email · 2 h before pickup', text: '"Change of plan: a different driver and truck will collect the load. Details below."' } }],
    exercise: { type: 'choose', prompt: 'What do you do?', options: [
      { text: 'Send the new details to the shipper.', correct: false, why: 'Last-minute changes by email are a common interception tactic.' },
      { text: 'Call the carrier on the number on file; tell the shipper to release only to the original driver until confirmed.', correct: true, why: 'Verify and hold.' },
      { text: 'Reply to the email to confirm.', correct: false, why: 'The sender may be the thief.' }
    ] } },
  { label: 'Theft', title: 'The first minutes',
    exercise: { type: 'order', prompt: 'A covert tracker shows a loaded trailer moving from a closed drop yard at 03:10. Order the response.', items: ['Check whether anyone is in danger; call 911 if so', 'Escalate to security now', 'Gather plates, description and the live location', 'Police are given the details', 'Keep the timeline and notify per procedure'] } }
);

EXAMS.secexpert.steps.push(
  { label: 'Cyber', title: 'Ransomware at 04:00',
    exercise: { type: 'multi', prompt: 'The TMS is encrypted. Which actions are right? Select all that apply.', options: [
      { text: 'Switch dispatch to the practiced manual process and printed contacts', correct: true, why: 'Keep freight moving.' },
      { text: 'IT restores from tested offline backups', correct: true, why: 'Recovery without paying.' },
      { text: 'Security decides alone whether to pay the ransom', correct: false, why: 'That\'s an executive and legal decision.' },
      { text: 'Legal assesses notification duties', correct: true, why: 'Breach notices are legal work.' }
    ] } },
  { label: 'Budget', title: 'Make the case',
    exercise: { type: 'choose', prompt: '3 yard thefts a year at $120,000 each. Fence, lights and cameras cost $60,000 a year and are expected to cut thefts to 1. Net yearly benefit?', options: [
      { text: '$180,000', correct: true, why: '2 × 120,000 = 240,000 avoided − 60,000.' },
      { text: '$360,000', correct: false, why: 'That\'s the current yearly loss.' },
      { text: '$300,000', correct: false, why: 'Doesn\'t subtract the cost correctly.' }
    ] } }
);

/* Glossary terms used by the Phase 5–7 lessons. */
GLOSSARY.push(
  { term: 'Phishing', full: 'Phishing', cat: 'Security', def: 'A fake email, text or message that tries to get someone to click a link, open a file, enter a password or send money, often posing as a known company or person.', simple: 'A fake message that tries to trick you.', example: 'An "urgent rate confirmation" ZIP from a lookalike broker address.', related: ['Social engineering', 'Spoofing'] },
  { term: 'Business email compromise', full: 'Business email compromise (BEC)', cat: 'Security', def: 'Fraud in which a criminal impersonates or takes over a real business email account to redirect payments or obtain data.', simple: 'Fake or hacked email used to steal payments.', example: 'A reply in a real invoice thread asks to pay a "new" bank account.', related: ['Phishing'] },
  { term: 'Multi-factor authentication', full: 'Multi-factor (two-step) authentication', cat: 'Security', def: 'Signing in with something you know (a password) plus something you have or are, such as an app code, security key or fingerprint.', simple: 'A second step after the password.', example: 'A code from an authenticator app is needed to open the TMS.', related: ['Phishing'] },
  { term: 'Skimmer', full: 'Card skimmer', cat: 'Security', def: 'A hidden device fitted to a card reader, often at a fuel pump, that copies card data for later fraud.', simple: 'A hidden gadget that copies cards at the pump.', example: 'A loose reader at a fuel island had a skimmer inside.', related: ['Phishing'] },
  { term: 'Strategic theft', full: 'Strategic cargo theft', cat: 'Security', def: 'Cargo theft by deception rather than force, such as fictitious pickups, identity theft of carriers and double brokering.', simple: 'Stealing loads by tricking people, not breaking in.', example: 'A thief using a stolen carrier identity books a load and sends a driver with matching paperwork.', related: ['Fictitious pickup', 'Double brokering'] },
  { term: 'GPS jammer', full: 'GPS / cellular jammer', cat: 'Security', def: 'A device that blocks satellite and cellular signals so trackers can\'t report. Operating one is illegal in the United States.', simple: 'A gadget thieves use to blind trackers.', example: 'Tractor, trailer and ELD all stop reporting in the same minute.', related: ['Strategic theft'] },
  { term: 'CTPAT', full: 'Customs Trade Partnership Against Terrorism', cat: 'Security', def: 'A voluntary U.S. Customs and Border Protection program in which supply chain companies meet minimum security criteria in exchange for benefits such as fewer inspections.', simple: 'A CBP security program for importers and carriers.', example: 'A shipper asks carriers on cross-border lanes to complete its CTPAT security questionnaire.', related: ['TAPA'] },
  { term: 'TAPA', full: 'Transported Asset Protection Association', cat: 'Security', def: 'An industry association whose security standards for facilities (FSR) and trucking (TSR) many shippers of high-value goods require.', simple: 'Industry security standards for high-value freight.', example: 'An electronics shipper requires TSR-level controls, such as no unattended stops in the first 200 miles.', related: ['CTPAT'] },
  { term: 'Power-only', full: 'Power-only', cat: 'Operations', def: 'A service where the carrier supplies the tractor and driver, and the trailer belongs to someone else, such as the shipper, a broker or a leasing company.', simple: 'Truck and driver only, someone else\'s trailer.', example: 'The tractor hooks to a shipper\'s preloaded trailer in its yard and delivers it.', related: ['Drop and hook'] },
  { term: 'Repower', full: 'Repower', cat: 'Operations', def: 'Replacing the tractor and/or driver on a load in transit so another truck completes the trip with the same trailer.', simple: 'Another truck finishes the trip.', example: 'T-241 picks up the reefer trailer after T-233 breaks down.', related: ['Power-only'] },
  { term: 'Hazmat', full: 'Hazardous materials', cat: 'Regulatory', def: 'Materials regulated for transport under 49 CFR Parts 171–180 because they can pose a risk to health, safety or property, such as fuels, gases, corrosives and some batteries.', simple: 'Dangerous goods with special rules.', example: 'A load of paint and aerosol cans needs shipping papers and may need placards.', related: ['Placard'] },
  { term: 'Placard', full: 'Hazmat placard', cat: 'Regulatory', def: 'A diamond-shaped sign on a vehicle showing the hazard class of the hazardous materials it carries, required by class and quantity under 49 CFR 172 Subpart F.', simple: 'The diamond sign that shows a truck carries dangerous goods.', example: 'A tanker of diesel shows a red Class 3 placard with the UN number on each side.', related: ['Hazmat'] },
  { term: 'RFP', full: 'Request for proposal', cat: 'Finance', def: 'A shipper\'s formal request for carriers to bid rates and capacity on a set of lanes, usually for a year.', simple: 'A shipper asking carriers to bid on lanes.', example: 'A shipper sends 40 lanes in a spreadsheet and asks for rates by month end.', related: ['Rate confirmation'] },
  { term: 'DataQs', full: 'DataQs', cat: 'Regulatory', def: 'FMCSA\'s online system for requesting a review of federal and state data, such as inspection or crash records, that a carrier or driver believes is wrong.', simple: 'Where you challenge a wrong inspection or crash record.', example: 'A carrier files a DataQs request when an inspection is recorded on the wrong unit.', related: ['CSA'] },
  { term: 'Cabotage', full: 'Cabotage', cat: 'Regulatory', def: 'Moving freight between two points within one country by a foreign carrier or driver, which is generally restricted.', simple: 'A foreign truck hauling a domestic load, usually not allowed.', example: 'A Canadian driver can deliver into the U.S. but generally can\'t pick up a load between two U.S. cities.', related: ['CTPAT'] }
);
