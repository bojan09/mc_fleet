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
  { id: 'samsara', title: 'Samsara Academy', short: 'Samsara', icon: 'activity', color: 'var(--track-samsara)',
    summary: 'Task-based training on the company\'s Samsara account: finding vehicles, DVIR defects, fault alerts, Hours of Service data, safety events and alerts, through to administration and data quality. Every task says what you may do and what to escalate.',
    certTitle: 'Samsara Master',
    roles: [
      { role: 'Maintenance coordinator', icon: 'wrench', levels: ['Beginner', 'Advanced'], why: 'Faults, DVIRs, location and the compliance edges of your work.' },
      { role: 'Dispatcher', icon: 'route', levels: ['Beginner'], why: 'Location, status and what to hand to maintenance or safety.' },
      { role: 'Safety or compliance staff', icon: 'shield', levels: ['Advanced', 'Expert'], why: 'Logs, events, alerts and access.' },
      { role: 'Samsara administrator or fleet manager', icon: 'users', levels: ['Expert'], why: 'Roles, alerts, integrations and reports.' }
    ] },
  { id: 'fleetio', title: 'Fleetio Academy', short: 'Fleetio', icon: 'wrench', color: 'var(--track-fleetio)',
    summary: 'Task-based training on the company\'s Fleetio account: vehicle records, inspections and issues, meters and fuel, work orders, PM reminders and vendor repairs, through to administration and cost reporting. Every task says what you may do and what to escalate.',
    certTitle: 'Fleetio Master',
    roles: [
      { role: 'Maintenance coordinator', icon: 'wrench', levels: ['Beginner', 'Advanced'], why: 'The daily records, repairs and PM work.' },
      { role: 'Technician or parts staff', icon: 'wrench', levels: ['Beginner'], why: 'Issues, work orders and accurate records.' },
      { role: 'Maintenance manager or Fleetio administrator', icon: 'users', levels: ['Advanced', 'Expert'], why: 'Approvals, schedules, access and reporting.' }
    ] }
].map((d) => Object.assign(d, { tracks: TRACKS.filter((t) => t.dept === d.id) })).filter((d) => d.tracks.length);
const DEPT_BY_ID = Object.fromEntries(DEPARTMENTS.map((d) => [d.id, d]));
