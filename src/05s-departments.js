/* Departments: each groups three levels (Beginner, Advanced, Expert), each
   level a normal track with its own lessons, final and certificate. A
   department appears once it has at least one track. A department may offer
   paths (Operations: Dispatch or Operations) that share some levels; role
   levels may name a tier or a track id. */
const DEPARTMENTS = [
  { id: 'msah', title: 'Maintenance & Safety After-Hours', short: 'M&S After-Hours', levelPrefix: 'Night Coordinator', icon: 'moon', color: 'var(--track-msah)',
    summary: 'Start here. The night coordinator job for people new to trucking: the words you will hear, how maintenance, safety and the night desk fit together, a shift from handover to handover, your tools and permissions, and real night cases that cross departments. Each lesson links to the standalone academies that go deeper.',
    certTitle: 'Night Coordinator Certified',
    roles: [
      { role: 'New to trucking', icon: 'user', levels: ['Beginner'], why: 'Start here before any other department.' },
      { role: 'New night coordinator', icon: 'moon', levels: ['Beginner', 'Advanced'], why: 'Learn the job, then the cases where maintenance and safety meet.' },
      { role: 'Experienced coordinator or team leader', icon: 'users', levels: ['Advanced'], why: 'Cross-department judgment calls on real night cases.' }
    ] },
  { id: 'maintenance', title: 'Maintenance Academy', short: 'Maintenance', icon: 'wrench', color: 'var(--track-beginner)',
    summary: 'From zero knowledge to expert fleet maintenance coordination: trucks and trailers, cases and vendors, repairs and approvals, compliance, costs and running a maintenance operation.',
    certTitle: 'Master Coordinator',
    roles: [
      { role: 'New coordinator', icon: 'user', levels: ['Beginner', 'Advanced'], why: 'Start with the fundamentals, then the daily workflows.' },
      { role: 'Experienced coordinator', icon: 'wrench', levels: ['Advanced', 'Expert'], why: 'Skim Beginner, then build toward leading the operation.' },
      { role: 'Maintenance supervisor or manager', icon: 'users', levels: ['Expert'], why: 'Costs, compliance, vendors and leading the team.' }
    ] },
  { id: 'safety', title: 'Safety & Compliance Academy', short: 'Safety', icon: 'clipboard', color: 'var(--track-safety)',
    summary: 'The DOT rules a carrier lives by: qualified drivers, drug and alcohol testing, hours and logs, inspections, crashes and audits, and running a safety program that keeps the company allowed to operate.',
    certTitle: 'Safety & Compliance Master',
    roles: [
      { role: 'Dispatcher or driver manager', icon: 'route', levels: ['Beginner'], why: 'Hours, testing, crashes and what to bring to safety.' },
      { role: 'Maintenance coordinator', icon: 'wrench', levels: ['Beginner'], why: 'DVIRs, annual inspections and out-of-service orders.' },
      { role: 'After-hours agent', icon: 'moon', levels: ['Beginner'], why: 'Crash calls and why safety must hear at once.' },
      { role: 'Safety or compliance staff', icon: 'shield', levels: ['Beginner', 'Advanced', 'Expert'], why: 'You run the files, the tests, the audits and the program.' },
      { role: 'Fleet or operations manager', icon: 'users', levels: ['Beginner', 'Expert'], why: 'Ratings, audits, culture and the decisions only managers make.' }
    ] },
  { id: 'afterhours', title: 'After-Hours Academy', short: 'After-Hours', icon: 'moon', color: 'var(--track-afterhours)',
    summary: 'Cover the desk when the office is closed: take calls safety first, gather everything the next person needs, decide what can wait for working hours, escalate the rest to the right team leader, and hand off cleanly in the morning.',
    certTitle: 'After-Hours Master',
    roles: [
      { role: 'New after-hours agent', icon: 'user', levels: ['Beginner'], why: 'The night desk from the first call to the morning handoff.' },
      { role: 'Experienced after-hours agent', icon: 'moon', levels: ['Beginner', 'Advanced'], why: 'Several incidents at once, crashes, tows, weather and security at night.' },
      { role: 'After-hours or maintenance team leader', icon: 'users', levels: ['Advanced', 'Expert'], why: 'Approving after-hours spending, coverage, procedures and quality.' }
    ] },
  { id: 'operations', title: 'Operations & Dispatch Academy', short: 'Ops & Dispatch', levelPrefix: 'Operations', icon: 'route', color: 'var(--track-operations)',
    summary: 'The freight side of trucking: brokers and carriers, dispatch, track and trace, Hours of Service, appointments, exceptions, invoicing, and managing lanes, costs and capacity.',
    certTitle: 'Transportation Operations Master',
    paths: [
      { id: 'dispatch', title: 'Dispatch path', icon: 'route', who: 'Dispatchers, driver managers and dispatch leads: book and plan loads, run the board, look after drivers and lead the floor.', tracks: ['dispatch', 'opsadvanced', 'dspexpert'] },
      { id: 'operations', title: 'Operations path', icon: 'briefcase', who: 'Operations, customer service and billing staff, and managers: orders, customers, invoicing, and running the business side.', tracks: ['operations', 'opsadvanced', 'opsexpert'] },
      { id: 'tracking', title: 'Track & Trace path', icon: 'pin', who: 'Track and trace agents at brokers, 3PLs and carriers: follow loads from dispatch to proof of delivery, keep customers informed, handle exceptions, fraud and theft risk, and run the tracking desk.', tracks: ['tracking', 'ttadvanced', 'opsexpert'] }
    ],
    roles: [
      { role: 'Maintenance coordinator', icon: 'wrench', levels: ['operations'], why: 'Understand how loads, hours and appointments shape repair decisions.' },
      { role: 'New dispatcher', icon: 'route', levels: ['dispatch', 'opsadvanced'], why: 'The daily desk, booking and assigning loads, then load management.' },
      { role: 'Track and trace agent', icon: 'pin', levels: ['tracking', 'ttadvanced'], why: 'Check calls, tracking data, ETAs, appointments, customer updates and PODs.' },
      { role: 'Customer service or billing', icon: 'file', levels: ['operations', 'opsadvanced'], why: 'Orders, customer updates, documents and invoicing.' },
      { role: 'Dispatch lead or supervisor', icon: 'users', levels: ['opsadvanced', 'dspexpert'], why: 'Running the board and leading the dispatch floor.' },
      { role: 'Operations manager', icon: 'briefcase', levels: ['opsadvanced', 'opsexpert'], why: 'Lanes, pricing, KPIs and capacity.' }
    ] },
  { id: 'security', title: 'Security Academy', short: 'Security', icon: 'shield', color: 'var(--track-security)',
    summary: 'Protect drivers, cargo, vehicles and company information: verification and fraud, seals and stops, assets and custody, incidents and evidence, and running a security program.',
    certTitle: 'Security Program Master',
    roles: [
      { role: 'Maintenance coordinator', icon: 'wrench', levels: ['Beginner', 'Advanced'], why: 'You know where units are and who may release them, which makes you a target.' },
      { role: 'Dispatcher', icon: 'route', levels: ['Beginner', 'Advanced'], why: 'You hold live load details and often see a stop or deviation first.' },
      { role: 'Security or safety staff', icon: 'shield', levels: ['Beginner', 'Advanced', 'Expert'], why: 'You own the response and the program.' },
      { role: 'Terminal or fleet manager', icon: 'users', levels: ['Advanced', 'Expert'], why: 'Yards, vendor custody, insider risk and reporting land on your desk.' }
    ] }
].map((d) => {
  // Levels in order; inside a level, tracks follow the order of the paths.
  const tier = (t) => ['Beginner', 'Advanced', 'Expert'].indexOf(t.tier);
  const pathPos = (t) => { const i = (d.paths || []).findIndex((p) => p.tracks.includes(t.id)); return i < 0 ? 99 : i; };
  const tracks = TRACKS.filter((t) => t.dept === d.id).map((t, i) => [t, i]).sort((a, b) => tier(a[0]) - tier(b[0]) || pathPos(a[0]) - pathPos(b[0]) || a[1] - b[1]).map(([t]) => t);
  return Object.assign(d, { tracks });
}).filter((d) => d.tracks.length);
const DEPT_BY_ID = Object.fromEntries(DEPARTMENTS.map((d) => [d.id, d]));
