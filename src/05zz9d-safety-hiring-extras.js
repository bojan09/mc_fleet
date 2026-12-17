/* Safety hiring (src/03zz4b-safety-hiring.js): practice scenarios, glossary and flashcards. All people are fictional. */
/* ---------- Practice scenarios (message replies) ---------- */
SCENARIOS.push(
  { id: 'saf-hire-rush', dept: 'safety', title: 'He can start today, right?', cat: 'Driver hiring', level: 'Beginner', from: 'Recruiter', message: 'Driver 4105 signed the application this morning and has a Class A CDL. Ops needs him on a load at 15:00. MVR is ordered, drug test collected at 10:00. Can I tell dispatch he\'s good?',
    options: [
      { text: 'Not yet. He needs a verified negative drug test, the Clearinghouse full query and the medical and Registry check before any load. The MVR can follow within 30 days. I\'ll send dispatch a written release as soon as those are in.', grade: 'best', fb: 'Clear about what blocks the first drive and what can follow, with one release message to dispatch.' },
      { text: 'Yes, he has a CDL, so the rest is paperwork.', grade: 'poor', fb: 'A CDL doesn\'t replace the drug test, the query or the medical check.' },
      { text: 'Yes, as long as the drug test comes back clean later.', grade: 'poor', fb: 'No safety-sensitive work before a verified negative result (382.301).' },
      { text: 'Not until every MVR is back.', grade: 'ok', fb: 'Cautious, but the MVR has 30 days. The real blockers are the drug test, query and medical.' }
    ] },
  { id: 'saf-hire-psp', dept: 'safety', title: 'A crash he didn\'t list', cat: 'Driver hiring', level: 'Advanced', from: 'Safety assistant', message: 'PSP for applicant 4120 shows a towaway crash 2 years ago. His application says no accidents. Should I reject him?',
    options: [
      { text: 'Not yet. A crash on PSP isn\'t proof of fault. Ask him what happened and why it wasn\'t listed, check what the previous employer reported, then apply our standard and note the decision.', grade: 'best', fb: 'Fair, uses the other records, and ends with a documented decision.' },
      { text: 'Yes, he lied on the application.', grade: 'poor', fb: 'Maybe a mistake, maybe not. Ask first; a decision without the facts is hard to defend.' },
      { text: 'Ignore it, PSP is optional anyway.', grade: 'poor', fb: 'Using PSP is optional, but once you have the information you weigh it.' },
      { text: 'Ask him to explain in writing and hire him if he does.', grade: 'ok', fb: 'Asking is right, but check the previous employer\'s record and apply the standard too.' }
    ] }
);

/* ---------- Glossary and flashcards ---------- */
GLOSSARY.push(
  { term: 'MVR', full: 'Motor vehicle record (MVR)', cat: 'Regulatory', def: 'A driver\'s record from the state licensing agency: license status, convictions and, in some states, crashes. Carriers get one from each state that licensed the driver in the past 3 years at hire (391.23) and a new one every 12 months for the annual review (391.25).', simple: 'The state\'s record of a driver\'s license and tickets.', related: ['Driver qualification file'] },
  { term: 'PSP', full: 'Pre-Employment Screening Program (PSP)', cat: 'Regulatory', def: 'An FMCSA program that releases up to 5 years of a driver\'s crash data and 3 years of roadside inspection data, from FMCSA\'s MCMIS database. A carrier may request it only for pre-employment screening and only with the driver\'s written authorization. Voluntary for carriers and drivers; drivers can request their own record. It has no score, and a listed crash is not proof of fault.', simple: 'FMCSA\'s crash and inspection history for a driver you may hire.', related: ['MVR'] },
  { term: 'CDLIS MVR', full: 'CDLIS motor vehicle record', cat: 'Regulatory', def: 'The MVR for a CDL holder from the current licensing state through the Commercial Driver\'s License Information System. Before the first drive, the carrier verifies the driver\'s self-certified type of operation and, for interstate drivers, the medical certification on it (391.23(m)).', simple: 'The CDL record that shows medical status and type of driving.', related: ['MVR'] },
  { term: 'Safety performance history', full: 'Safety performance history (previous employer check)', cat: 'Regulatory', def: 'Information a hiring carrier must request from every DOT-regulated employer of the past 3 years: employment dates, accidents and, for testing employers, drug and alcohol violations. Previous employers must answer within 30 days. Kept in the driver investigation history file (391.23, 391.53).', simple: 'What past employers say about how the driver did.', related: ['Driver investigation history file'] },
  { term: 'Driver investigation history file', full: 'Driver investigation history file', cat: 'Documentation', def: 'A separate, secure file holding the driver\'s release for drug and alcohol history and every previous-employer reply or good-faith attempt. Used only for the hiring decision; the insurer may see it except the drug and alcohol data. Kept while the driver is employed and 3 years after (391.53).', simple: 'The locked file of past-employer checks for a new driver.', related: ['Safety performance history'] },
  { term: 'Road test certificate', full: 'Certificate of driver\'s road test', cat: 'Documentation', def: 'The certificate a carrier\'s examiner issues after a driver passes a road test covering pre-trip, coupling, controls, traffic, turning, braking, and backing and parking (391.31). A valid CDL for that vehicle type, except doubles, triples and tanks, or a certificate from the past 3 years may be accepted instead (391.33).', simple: 'Proof the driver passed your company\'s road test.', related: ['Driver qualification file'] }
);
Object.assign(GLOSSARY_DEPTS, { 'MVR': 'C', 'PSP': 'C', 'CDLIS MVR': 'C', 'Safety performance history': 'C', 'Driver investigation history file': 'C', 'Road test certificate': 'C' });

FLASHCARDS.push(...[
  ['Safety', 'MVR at hire', 'From each state that licensed the driver in the past 3 years, covering 3 years, filed within 30 days of the start of employment (391.23).'],
  ['Safety', 'PSP', 'FMCSA crash data (5 years) and inspection data (3 years), for pre-employment screening only, with the driver\'s written authorization. Voluntary; no score.'],
  ['Safety', 'Before the first drive', 'Verified negative drug test, Clearinghouse full query, medical certificate and Registry check, road test or equivalent.'],
  ['Safety', 'Previous employers', 'Ask every DOT employer of the past 3 years. They answer within 30 days; your file is due within 30 days of the start date.'],
  ['Safety', 'License suspended', 'Disqualified until restored. The driver must tell the carrier before the end of the next business day (391.15).']
].map(([deck, front, back]) => ({ deck, front, back, dept: 'safety' })));
