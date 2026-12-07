/* Departments: each groups three levels (Beginner, Advanced, Expert), each
   level a normal track with its own lessons, final and certificate. A
   department appears once it has at least one track. */
const DEPARTMENTS = [
  { id: 'maintenance', title: 'Maintenance Academy', short: 'Maintenance', icon: 'wrench', color: 'var(--track-beginner)',
    summary: 'From zero knowledge to expert fleet maintenance coordination: trucks and trailers, cases and vendors, repairs and approvals, compliance, costs and running a maintenance operation.',
    certTitle: 'Master Coordinator',
    roles: [
      { role: 'New coordinator', icon: 'user', levels: ['Beginner', 'Advanced'], why: 'Start with the fundamentals, then the daily workflows.' },
      { role: 'Experienced coordinator', icon: 'wrench', levels: ['Advanced', 'Expert'], why: 'Skim Beginner, then build toward leading the operation.' },
      { role: 'Maintenance supervisor or manager', icon: 'users', levels: ['Expert'], why: 'Costs, compliance, vendors and leading the team.' }
    ] },
  { id: 'operations', title: 'Operations Academy', short: 'Operations', icon: 'route', color: 'var(--track-operations)',
    summary: 'The freight side of trucking: brokers and carriers, dispatch, Hours of Service, appointments, exceptions, invoicing, and managing lanes, costs and capacity.',
    certTitle: 'Transportation Operations Master',
    roles: [
      { role: 'Maintenance coordinator', icon: 'wrench', levels: ['Beginner'], why: 'Understand how loads, hours and appointments shape repair decisions.' },
      { role: 'Dispatcher or load planner', icon: 'route', levels: ['Beginner', 'Advanced'], why: 'The daily work of moving and billing loads.' },
      { role: 'Operations manager', icon: 'users', levels: ['Advanced', 'Expert'], why: 'Lanes, pricing, KPIs and capacity.' }
    ] },
  { id: 'security', title: 'Security Academy', short: 'Security', icon: 'shield', color: 'var(--track-security)',
    summary: 'Protect drivers, cargo, vehicles and company information: verification and fraud, seals and stops, assets and custody, incidents and evidence, and running a security program.',
    certTitle: 'Security Program Master',
    roles: [
      { role: 'Maintenance coordinator', icon: 'wrench', levels: ['Beginner', 'Advanced'], why: 'You know where units are and who may release them, which makes you a target.' },
      { role: 'Dispatcher', icon: 'route', levels: ['Beginner', 'Advanced'], why: 'You hold live load details and often see a stop or deviation first.' },
      { role: 'Security or safety staff', icon: 'shield', levels: ['Beginner', 'Advanced', 'Expert'], why: 'You own the response and the program.' },
      { role: 'Terminal or fleet manager', icon: 'users', levels: ['Advanced', 'Expert'], why: 'Yards, vendor custody, insider risk and reporting land on your desk.' }
    ] },
  { id: 'afterhours', title: 'After-Hours Academy', short: 'After-Hours', icon: 'moon', color: 'var(--track-afterhours)',
    summary: 'Cover the desk when the office is closed: take calls safety first, gather everything the next person needs, decide what can wait for working hours, escalate the rest to the right team leader, and hand off cleanly in the morning.',
    certTitle: 'After-Hours Master',
    roles: [
      { role: 'New after-hours agent', icon: 'user', levels: ['Beginner'], why: 'The night desk from the first call to the morning handoff.' },
      { role: 'Experienced after-hours agent', icon: 'moon', levels: ['Beginner', 'Advanced'], why: 'Several incidents at once, crashes, tows, weather and security at night.' },
      { role: 'After-hours or maintenance team leader', icon: 'users', levels: ['Advanced', 'Expert'], why: 'Approving after-hours spending, coverage, procedures and quality.' }
    ] }
].map((d) => Object.assign(d, { tracks: TRACKS.filter((t) => t.dept === d.id) })).filter((d) => d.tracks.length);
const DEPT_BY_ID = Object.fromEntries(DEPARTMENTS.map((d) => [d.id, d]));
