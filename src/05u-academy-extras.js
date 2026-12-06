/* Samsara and Fleetio academies: screenshot slots and final exams.
   Slots describe what a trainer's verified screenshot should show. They name
   no buttons or menus: the real screen does that once it is uploaded.
   All units, people, vendors and amounts in the exams are fictional. */
registerShots([
  { slot: 'samsara.home', app: 'Samsara', title: 'The Samsara dashboard after sign-in', show: 'the first screen a coordinator sees after signing in, with the main menu visible',
    about: 'After sign-in you see an overview of your fleet. The menu lists sections such as Safety, Compliance and Maintenance, but which ones you see depends on your company\'s licenses and your role.', help: ['Dashboard Menus', 'https://kb.samsara.com/hc/en-us/articles/48621492984589-Dashboard-Menus'] },
  { slot: 'samsara.fleet-map', app: 'Samsara', title: 'Finding a vehicle on the map', show: 'the live map with one vehicle selected and the time of its last update visible',
    about: 'The fleet map shows each vehicle\'s location. Selecting one shows a short preview, such as location, speed and driver, with a way to open its full details. Always check when the location last updated.', help: ['Monitor Your Fleet on the Fleet Overview Map', 'https://kb.samsara.com/hc/en-us/articles/41266933936269-Monitor-Your-Fleet-on-the-Fleet-Overview-Map'] },
  { slot: 'samsara.vehicle', app: 'Samsara', title: 'A vehicle\'s page', show: 'one vehicle\'s page with its location, status, driver and any active faults',
    about: 'A vehicle\'s details bring together its location, driver, diagnostics and other data. What appears depends on the vehicle and the hardware installed.', help: ['Current Asset Diagnostic Data', 'https://kb.samsara.com/hc/en-us/articles/4405442076301-Current-Asset-Diagnostic-Data'] },
  { slot: 'samsara.dvir-list', app: 'Samsara', title: 'DVIRs with defects', show: 'the list of recent DVIRs, with defects clearly marked',
    about: 'DVIRs record drivers\' inspections. A defect that isn\'t resolved carries over to the next DVIR for that vehicle, so the next driver sees it.', help: ['View or Complete a DVIR', 'https://kb.samsara.com/hc/en-us/articles/12017949275405-View-or-Complete-a-DVIR'] },
  { slot: 'samsara.dvir-detail', app: 'Samsara', title: 'A DVIR defect and its review', show: 'one DVIR with a reported defect and where the repair review or sign-off is recorded',
    about: 'Resolving a defect is recorded separately from the DVIR\'s safe or unsafe status, so check both before a unit goes back out.', help: ['Resolve a Defect in a DVIR', 'https://kb.samsara.com/hc/en-us/articles/4406022633741-Resolve-a-Defect-in-a-DVIR'] },
  { slot: 'samsara.fault', app: 'Samsara', title: 'An engine fault alert', show: 'an engine fault with its description, active status and the vehicle it came from',
    about: 'Fault codes come from the vehicle\'s own diagnostics. Samsara points to the manufacturer or dealer as the best source for what a specific code means, and marks its AI severity ratings as experimental.', help: ['Diagnostic Trouble Codes (DTCs)', 'https://kb.samsara.com/hc/en-us/articles/216768138-Diagnostic-Trouble-Codes-DTCs'] },
  { slot: 'samsara.hos', app: 'Samsara', title: 'A driver\'s remaining hours', show: 'where a coordinator reads a driver\'s remaining Hours of Service (read-only view)',
    about: 'Admins can see each driver\'s time until break, drive time, shift time and cycle time remaining. Coordinators normally read these; changes to logs go through the people authorized to make them.', help: ['Hours of Service Report', 'https://kb.samsara.com/hc/en-us/articles/360043794691-Hours-of-Service-Report'] },
  { slot: 'samsara.safety-event', app: 'Samsara', title: 'A safety event (as safety shares it)', show: 'a safety event summary of the kind safety staff share with maintenance, with no driver face or name readable',
    about: 'Safety staff review detected events and set statuses such as needs review or needs coaching. Maintenance usually sees only what safety chooses to share.', help: ['Reviewing Safety Events in the Safety Inbox', 'https://kb.samsara.com/hc/en-us/articles/360052743772-Reviewing-Safety-Events-in-the-Safety-Inbox'] },
  { slot: 'samsara.alerts', app: 'Samsara', title: 'Alerts you receive', show: 'the list or notification of alerts that reach the maintenance team',
    about: 'Alerts send an email, push notification or text when a condition is met, such as a fault code or a DVIR defect. Creating or changing alerts needs admin permissions.', help: ['Create or Edit Alerts', 'https://kb.samsara.com/hc/en-us/articles/217296157-Create-or-Edit-Alerts'] },
  { slot: 'samsara.users', app: 'Samsara', title: 'Users and roles (administrators)', show: 'the administrator\'s view of users and roles, with names and emails redacted',
    about: 'Built-in roles range from full admin to read-only, plus narrower roles; tags can limit which vehicles and drivers a user sees. Only admins change roles.', help: ['Administrative Roles', 'https://kb.samsara.com/hc/en-us/articles/4411870638733-Administrative-Roles'] },
  { slot: 'samsara.reports', app: 'Samsara', title: 'A fleet report', show: 'one report used by managers, such as offline devices or vehicle usage, with no driver names readable',
    about: 'Reports summarize fleet data for managers. Which reports you can open depends on your role.', help: ['Samsara Reports for Fleet Management', 'https://kb.samsara.com/hc/en-us/articles/24481045744909-Samsara-Reports'] },
  { slot: 'fleetio.dashboard', app: 'Fleetio', title: 'The Fleetio dashboard after sign-in', show: 'the first screen a coordinator sees after signing in, with the main menu visible',
    about: 'The dashboard summarizes fleet activity after sign-in. What you can open depends on your role and record sets.', help: ['Dashboard Overview', 'https://help.fleetio.com/en_US/dashboard-overview'] },
  { slot: 'fleetio.vehicle', app: 'Fleetio', title: 'A vehicle record', show: 'one vehicle record with its meters, open issues, service reminders and history',
    about: 'A vehicle\'s details page has tabs. Its overview shows key fields such as make, model and meter, with open issues and service reminders alongside.', help: ['Vehicle Overview', 'https://help.fleetio.com/vehiculos/vehicle-overview'] },
  { slot: 'fleetio.inspection', app: 'Fleetio', title: 'A submitted inspection', show: 'a submitted inspection with one failed item and its photo or comment',
    about: 'When an inspection item fails, an issue can be created (many forms do it automatically) or the failure acknowledged if no action is needed.', help: ['Inspections: Item Failures', 'https://help.fleetio.com/inspections/inspections-item-failures'] },
  { slot: 'fleetio.issue', app: 'Fleetio', title: 'An open issue', show: 'an open issue on a vehicle, with its status and where it links to a work order',
    about: 'Issues track a problem on a vehicle until it is resolved, often through a work order.', help: ['Issues Overview', 'https://help.fleetio.com/en_US/maintenance/issues-overview'] },
  { slot: 'fleetio.fuel-entry', app: 'Fleetio', title: 'A fuel entry', show: 'a fuel entry with date, vehicle, quantity, price and meter',
    about: 'A fuel entry records the date, meter and volume. Price per unit is needed for cost figures, and fuel economy needs two consecutive entries.', help: ['Fuel Entry Overview', 'https://help.fleetio.com/en_US/using-fleetio/fuel-entry-overview'] },
  { slot: 'fleetio.work-order', app: 'Fleetio', title: 'A work order with line items', show: 'a work order with separate line items, parts, labor and notes',
    about: 'Work orders hold line items: service tasks, labor and parts. A work order has to be completed to resolve the service reminders linked to it.', help: ['Work Order Line Items: Service Tasks, Labor, Parts', 'https://help.fleetio.com/en_US/work-order-line-items-service-tasks-labor-parts'] },
  { slot: 'fleetio.reminders', app: 'Fleetio', title: 'Service reminders', show: 'the service reminder list with due-soon and overdue items',
    about: 'Service reminders move from OK to due soon to overdue by time or meter, and reset when the task is recorded on a service entry or a completed work order.', help: ['Service Reminders Overview', 'https://help.fleetio.com/en_US/service-reminders-schedules/service-reminders-overview'] },
  { slot: 'fleetio.service-entry', app: 'Fleetio', title: 'A service entry from a vendor invoice', show: 'a completed service entry with the vendor invoice attached (prices may be redacted)',
    about: 'A service entry records completed work, often from a vendor invoice, with a cost summary of labor, parts and tax.', help: ['Service Entry Overview', 'https://help.fleetio.com/en_US/service-entry-overview'] },
  { slot: 'fleetio.users', app: 'Fleetio', title: 'Users and roles (administrators)', show: 'the administrator\'s view of users and roles, with names and emails redacted',
    about: 'Roles control what a user can do; record sets control which vehicles and other records they can see. Only administrators change them.', help: ['User Roles & Permissions', 'https://help.fleetio.com/en_US/manage-account-settings-permissions/user-roles-permissions'] },
  { slot: 'fleetio.reports', app: 'Fleetio', title: 'A cost report', show: 'a maintenance cost report by vehicle, with vendor prices redacted if required',
    about: 'The operating cost summary splits costs into service, fuel and other, with cost per meter, for a chosen period.', help: ['Operating Cost Summary Report', 'https://help.fleetio.com/en_US/operating-cost-summary-report-5'] }
]);

EXAMS.samsara = {
  passing: 0.75,
  intro: 'Monday, 07:00. You\'re on the maintenance desk with Samsara open. Work through the morning\'s items and decide what is yours and what to escalate. Each step is scored; 75% is required to pass.',
  caseFile: [['Desk', 'Maintenance coordination'], ['Units', 'T-402, T-418, T-427 (fictional)'], ['Your approval limit', '$1,500']],
  steps: [
    { label: 'Access', title: 'A colleague\'s offer',
      blocks: [{ dialog: [['Colleague', 'You can\'t see the video tab? Just use my login today, it\'s quicker.']] }],
      exercise: { type: 'choose', prompt: 'What do you do?', options: [
        { text: 'Use the login for today only.', correct: false, why: 'Shared logins break the audit trail and the access rules.' },
        { text: 'Decline, and ask your supervisor whether you need that access.', correct: true, why: 'Roles are deliberate. Ask for access through the right person.' },
        { text: 'Ask the colleague to send you screenshots of the videos instead.', correct: false, why: 'That shares video outside the access rules.' }
      ] } },
    { label: 'Location', title: 'Where is T-427?',
      blocks: [{ msg: { kind: 'note', title: 'Map · T-427', text: 'Stopped at a rest area · last update 3 h 05 min ago\nDriver call: "Flat on the right steer, I\'m on the shoulder."' } }],
      exercise: { type: 'choose', prompt: 'Before booking a tire vendor, you:', options: [
        { text: 'Book the vendor at the rest area on the map.', correct: false, why: 'The position is three hours old.' },
        { text: 'Confirm the exact location with the driver and note the reporting gap.', correct: true, why: 'Old data can be miles off; the gap needs a check.' },
        { text: 'Wait for the map to update before doing anything.', correct: false, why: 'The driver is on the shoulder now. Confirm by phone.' }
      ] } },
    { label: 'DVIR', title: 'Overnight defects',
      exercise: { type: 'classify', prompt: 'Sort the defects reported overnight.', categories: ['Fix before next trip', 'Schedule repair'], items: [
        { text: 'T-418: brake chamber air leak', answer: 'Fix before next trip', why: 'Brake safety item.' },
        { text: 'T-402: dome light out in the sleeper', answer: 'Schedule repair', why: 'Comfort item.' },
        { text: 'T-418: right turn signal out', answer: 'Fix before next trip', why: 'Required lighting.' },
        { text: 'T-402: driver seat cushion torn', answer: 'Schedule repair', why: 'Not a safety item.' }
      ] } },
    { label: 'Sign-off', title: 'Dispatch needs T-418',
      blocks: [{ dialog: [['Dispatcher', 'T-418 has to roll at 09:00. Can you just mark the defects fixed? The shop will get to it tonight.']] }],
      exercise: { type: 'choose', prompt: 'What do you say?', options: [
        { text: '"Sure, I\'ll mark them fixed now."', correct: false, why: 'Signing off work that wasn\'t done is falsifying a safety record.' },
        { text: '"It can\'t roll until they\'re repaired and signed off. I\'ll try to get the shop on it now."', correct: true, why: 'The rule requires repair or certification before the next trip.' },
        { text: '"Have the driver take a different route."', correct: false, why: 'The route doesn\'t fix the brakes.' }
      ] } },
    { label: 'Fault', title: 'An engine fault alert',
      blocks: [{ msg: { kind: 'note', title: 'Alert · T-402', text: 'Engine fault active · I-40 WB\nDriver: "Red stop lamp just came on and it\'s losing power."' } }],
      exercise: { type: 'order', prompt: 'Put your steps in order.', items: ['Tell the driver to stop safely', 'Arrange roadside service at the confirmed location', 'Tell dispatch about the delay', 'Record the fault, symptoms and decision'] } }
  ]
};

EXAMS.samadvanced = {
  passing: 0.75,
  intro: 'Thursday, 18:00. You\'re covering the overnight shop desk. Repairs, road tests and alerts keep coming. Handle each one within your role. Each step is scored; 75% is required to pass.',
  caseFile: [['Shop', 'In-house, two technicians on nights'], ['Units', 'T-411, T-416, T-421 (fictional)'], ['Compliance on-call', 'In the contact list']],
  steps: [
    { label: 'Road test', title: 'Before the road test',
      blocks: [{ dialog: [['Technician', 'Brakes on T-421 are done. I\'ll take it round the block for a road test.']] }],
      exercise: { type: 'choose', prompt: 'What do you make sure of?', options: [
        { text: 'Nothing; road tests don\'t count as driving.', correct: false, why: 'Movement without a logged-in driver shows as unassigned driving.' },
        { text: 'The move is logged per procedure, and the work order notes who drove, when and why.', correct: true, why: 'Then compliance can explain the segment.' },
        { text: 'The technician logs in as the regular driver.', correct: false, why: 'That falsifies the driver\'s record.' }
      ] } },
    { label: 'Logs', title: 'A log that looks wrong',
      blocks: [{ msg: { kind: 'note', title: 'Driver message', text: 'My log shows me driving yesterday 14:10-14:35 but that was the shop road testing my truck. Can you fix it?' } }],
      exercise: { type: 'choose', prompt: 'What do you do?', options: [
        { text: 'Edit the log from the office.', correct: false, why: 'Log edits belong to compliance and need the driver\'s acceptance.' },
        { text: 'Send compliance the work order note showing the road test, and tell the driver compliance will handle it.', correct: true, why: 'You supply the facts; compliance owns the edit.' },
        { text: 'Tell the driver to ignore it.', correct: false, why: 'Wrong logs are a compliance risk for the driver.' }
      ] } },
    { label: 'ELD', title: 'A failed ELD',
      blocks: [{ msg: { kind: 'note', title: 'Driver · T-411', text: 'ELD screen is dead since this morning. I\'m on paper logs.' } }],
      exercise: { type: 'multi', prompt: 'What applies? Select all that apply.', options: [
        { text: 'The carrier has 8 days to repair or replace the ELD, unless FMCSA grants more time', correct: true, why: '49 CFR 395.34.' },
        { text: 'Book the device repair and track the deadline', correct: true, why: 'Coordinator work, per procedure.' },
        { text: 'Tell compliance about the malfunction', correct: true, why: 'They track the driver\'s paper logs and any extension.' },
        { text: 'The truck must be parked until the ELD is fixed', correct: false, why: 'The driver may use paper logs while the repair is arranged.' }
      ] } },
    { label: 'Safety', title: 'Harsh braking, again',
      blocks: [{ msg: { kind: 'note', title: 'From safety', text: 'T-416: 7 harsh-braking events in 10 days, 3 different drivers. Two drivers said the brakes "grab".' } }],
      exercise: { type: 'choose', prompt: 'What does maintenance do?', options: [
        { text: 'Book a brake inspection before the next trip and update safety.', correct: true, why: 'A pattern across drivers plus a symptom points to the truck.' },
        { text: 'Ask safety to coach all three drivers.', correct: false, why: 'Coaching won\'t fix a mechanical fault.' },
        { text: 'Download the clips and send them to the shop.', correct: false, why: 'Video stays with safety; describe the symptom.' }
      ] } },
    { label: 'Alerts', title: 'The overnight inbox',
      exercise: { type: 'classify', prompt: 'Act on it, or hand it off?', categories: ['Act on it', 'Hand it off'], items: [
        { text: 'Active engine fault on T-411', answer: 'Act on it', why: 'Maintenance triage.' },
        { text: 'Trailer leaving a closed yard at 02:40', answer: 'Hand it off', why: 'Security and dispatch, now.' },
        { text: 'Speeding alert on T-402', answer: 'Hand it off', why: 'Safety owns it.' },
        { text: 'T-421 left the shop geofence with its work order open', answer: 'Act on it', why: 'Confirm the release.' }
      ] } }
  ]
};

EXAMS.samexpert = {
  passing: 0.75,
  intro: 'You\'re the new Samsara administrator. Your manager asks for an account review before the quarter ends. Each step is scored; 75% is required to pass.',
  caseFile: [['Account', '180 vehicles, 26 office users, 210 drivers (fictional)'], ['Alerts', 'About 900 a week'], ['Integrations', 'Maintenance system, fuel card provider']],
  steps: [
    { label: 'Access', title: 'The access review',
      exercise: { type: 'multi', prompt: 'Which findings need action? Select all that apply.', options: [
        { text: 'Four dispatchers with video review access', correct: true, why: 'Not needed for dispatch.' },
        { text: 'A login for a contractor who left in March', correct: true, why: 'Remove leavers.' },
        { text: 'Maintenance coordinators with access to faults and DVIRs', correct: false, why: 'Fits the job.' },
        { text: 'One "nightshift" login shared by three people', correct: true, why: 'Shared logins break accountability.' }
      ] } },
    { label: 'Tokens', title: 'An old integration',
      blocks: [{ msg: { kind: 'note', title: 'Integration list', text: 'Fuel analytics vendor · token created 2024 · contract ended last year' } }],
      exercise: { type: 'choose', prompt: 'What do you do?', options: [
        { text: 'Leave it; it might be useful later.', correct: false, why: 'Unused credentials are a risk.' },
        { text: 'Revoke the token and record the change.', correct: true, why: 'Revoke credentials when the vendor relationship ends.' },
        { text: 'Email the token to the vendor so they can delete it.', correct: false, why: 'Never send credentials by email.' }
      ] } },
    { label: 'Alerts', title: 'Alert or report?',
      exercise: { type: 'classify', prompt: 'Redesign the alerts.', categories: ['Real-time alert', 'Weekly report'], items: [
        { text: 'Idle time by unit', answer: 'Weekly report', why: 'A trend.' },
        { text: 'Movement from a closed yard at night', answer: 'Real-time alert', why: 'Possible theft.' },
        { text: 'Active engine fault, stop-now severity', answer: 'Real-time alert', why: 'Safety.' },
        { text: 'Fuel economy by driver', answer: 'Weekly report', why: 'Coaching trend.' }
      ] } },
    { label: 'Escalation', title: 'Unanswered alerts',
      exercise: { type: 'choose', prompt: 'After-hours movement alerts sometimes go unanswered. The best fix is:', options: [
        { text: 'Send them to every manager.', correct: false, why: 'Creates fatigue; nobody owns it.' },
        { text: 'A named owner on the overnight desk, a response time, and escalation to a backup.', correct: true, why: 'Owner, time limit and escalation.' },
        { text: 'Turn them off at night.', correct: false, why: 'Night is when they matter most.' }
      ] } },
    { label: 'Data', title: 'A suspicious report',
      blocks: [{ msg: { kind: 'note', title: 'Monthly report', text: 'T-409: 0 miles in May. Dispatch: ran every week. Gateway replaced in April.' } }],
      exercise: { type: 'choose', prompt: 'Most likely cause, and fix?', options: [
        { text: 'The truck was parked; no fix needed.', correct: false, why: 'Dispatch records say it ran.' },
        { text: 'The new gateway isn\'t linked to the vehicle; re-link it and add that step to the device-swap procedure.', correct: true, why: 'A device swap without re-linking leaves a data gap.' },
        { text: 'Delete May from the report.', correct: false, why: 'Hiding the gap doesn\'t fix the data.' }
      ] } }
  ]
};

EXAMS.fleetio = {
  passing: 0.75,
  intro: 'Tuesday, 07:30. You open Fleetio for the morning review. Work through the overnight inspections, records and entries. Each step is scored; 75% is required to pass.',
  caseFile: [['Desk', 'Maintenance coordination'], ['Units', 'T-506, T-519, T-523, V-5508 (fictional)'], ['Your approval limit', '$1,500']],
  steps: [
    { label: 'Records', title: 'A duplicate vehicle',
      blocks: [{ msg: { kind: 'note', title: 'Vehicle list', text: 'Two records for T-506: one with 3 years of history, one created last week with 2 work orders.' } }],
      exercise: { type: 'choose', prompt: 'What do you do?', options: [
        { text: 'Delete the new record.', correct: false, why: 'Its work orders would be lost.' },
        { text: 'Report it to the administrator to merge it per procedure.', correct: true, why: 'Controlled clean-up keeps history.' },
        { text: 'Leave both and use whichever you like.', correct: false, why: 'Splits the history.' }
      ] } },
    { label: 'Inspection', title: 'Failed items',
      exercise: { type: 'order', prompt: 'A driver failed "mud flap missing" on V-5508. Order the steps.', items: ['Read the failed item and photo', 'Make sure an issue exists', 'Plan the repair in a work order', 'Resolve the issue through the completed work order'] } },
    { label: 'Meters', title: 'Meter history',
      blocks: [{ msg: { kind: 'note', title: 'T-519 meter', text: '388,410 → 389,920 → 391,350 → 39,180' } }],
      exercise: { type: 'choose', prompt: 'What do you do?', options: [
        { text: 'Flag the last reading as a likely typo and get it corrected per procedure.', correct: true, why: 'A backwards meter breaks reminders and costs.' },
        { text: 'Accept it; the newest reading is right.', correct: false, why: 'It dropped by 350,000 miles.' },
        { text: 'Reset all reminders on T-519.', correct: false, why: 'That hides the problem.' }
      ] } },
    { label: 'Fuel', title: 'Fuel imports',
      exercise: { type: 'multi', prompt: 'Which fuel entries need flagging? Select all that apply.', options: [
        { text: 'T-523: 310 gallons; tanks hold about 240', correct: true, why: 'More than the tank holds.' },
        { text: 'T-506: 165 gallons at the usual fuel stop', correct: false, why: 'Normal.' },
        { text: 'T-519: two fills 35 minutes apart, 60 miles apart', correct: true, why: 'Possible card misuse.' }
      ] } },
    { label: 'Access', title: 'An approval request',
      blocks: [{ dialog: [['Shop', 'The alternator job on T-506 is $2,300. Can you approve it now so we can start?']] }],
      exercise: { type: 'choose', prompt: 'Your limit is $1,500. You:', options: [
        { text: 'Approve it; the truck is needed.', correct: false, why: 'Above your limit.' },
        { text: 'Get the estimate in writing and the manager\'s approval before work starts, and record it.', correct: true, why: 'Approval within the rules, on record.' },
        { text: 'Split it into two work orders under $1,500.', correct: false, why: 'Splitting to dodge limits is a policy violation.' }
      ] } }
  ]
};

EXAMS.fltadvanced = {
  passing: 0.75,
  intro: 'Monday. You\'re planning the shop week in Fleetio and recording last week\'s vendor repairs. Each step is scored; 75% is required to pass.',
  caseFile: [['Units', 'T-531, T-538, T-544, T-549, T-551 (fictional)'], ['Your approval limit', '$2,500'], ['Manager', 'R. Okafor']],
  steps: [
    { label: 'Work order', title: 'Line items',
      exercise: { type: 'choose', prompt: 'T-551 needs PM A, a headlamp and a brake adjustment. How do you build the work order?', options: [
        { text: 'One line for everything, labeled "service".', correct: false, why: 'Hides each job\'s cost and history.' },
        { text: 'One line item per job, each with its own parts and labor.', correct: true, why: 'Clear costs, history and warranty.' },
        { text: 'Three separate vehicles.', correct: false, why: 'It\'s one vehicle.' }
      ] } },
    { label: 'Notes', title: 'The three Cs',
      exercise: { type: 'classify', prompt: 'Which C is each note?', categories: ['Complaint', 'Cause', 'Correction'], items: [
        { text: 'Driver reports pulling to the right when braking', answer: 'Complaint', why: 'What was reported.' },
        { text: 'Right front brake chamber leaking', answer: 'Cause', why: 'What was found.' },
        { text: 'Replaced the chamber; road test passed', answer: 'Correction', why: 'What was done.' }
      ] } },
    { label: 'PM', title: 'Plan the PM week',
      exercise: { type: 'order', prompt: 'Order the PM work.', items: ['T-544: overdue by 2,100 miles', 'T-538: overdue by 300 miles', 'T-551: due soon, with an open brake issue', 'T-531: due soon, nothing else open'] } },
    { label: 'Overdue', title: 'A green report',
      blocks: [{ dialog: [['Colleague', 'Just push T-544\'s reminder forward a month so the report looks clean.']] }],
      exercise: { type: 'choose', prompt: 'You:', options: [
        { text: 'Push it forward.', correct: false, why: 'Hides overdue PM.' },
        { text: 'Refuse, tell the manager it\'s overdue and why, and agree on a date.', correct: true, why: 'Report it instead of hiding it.' },
        { text: 'Delete the reminder.', correct: false, why: 'Removes the safeguard entirely.' }
      ] } },
    { label: 'Invoice', title: 'A vendor invoice',
      blocks: [{ msg: { kind: 'note', title: 'Invoice · T-549', text: 'Steer tire replacement, right front. Service history: same vendor replaced the right front steer tire 4 days ago.' } }],
      exercise: { type: 'choose', prompt: 'What do you do?', options: [
        { text: 'Record it and send it for payment.', correct: false, why: 'Possible double billing.' },
        { text: 'Hold it and query the vendor about the duplicate.', correct: true, why: 'Check before paying.' },
        { text: 'Delete the earlier service entry.', correct: false, why: 'That destroys the evidence.' }
      ] } }
  ]
};

EXAMS.fltexpert = {
  passing: 0.75,
  intro: 'Quarter end. As maintenance manager and Fleetio administrator, you review access, schedules and the cost report before the leadership meeting. Each step is scored; 75% is required to pass.',
  caseFile: [['Fleet', '120 tractors, 300 trailers, 8 yard tractors (fictional)'], ['Users', '34'], ['Meeting', 'Thursday']],
  steps: [
    { label: 'Access', title: 'Roles and limits',
      exercise: { type: 'classify', prompt: 'Who should be able to do this?', categories: ['Coordinator', 'Manager or administrator'], items: [
        { text: 'Approve an $800 repair', answer: 'Coordinator', why: 'Within a typical limit.' },
        { text: 'Change PM intervals fleet-wide', answer: 'Manager or administrator', why: 'Affects every unit.' },
        { text: 'Delete a vehicle and its history', answer: 'Manager or administrator', why: 'Irreversible.' },
        { text: 'Record a vendor service entry', answer: 'Coordinator', why: 'Daily work.' }
      ] } },
    { label: 'Records', title: 'Sold trucks',
      exercise: { type: 'choose', prompt: '15 tractors were sold this quarter. Their records:', options: [
        { text: 'Delete them to tidy the list.', correct: false, why: 'History is needed for audits, warranty and disputes.' },
        { text: 'Retire them per procedure and keep the history.', correct: true, why: 'Keeps history without cluttering active lists.' },
        { text: 'Reuse them for new trucks.', correct: false, why: 'Mixes two vehicles\' histories.' }
      ] } },
    { label: 'Schedule', title: 'Yard tractors',
      blocks: [{ msg: { kind: 'note', title: 'Finding', text: 'Yard tractors drive ~4,000 mi/year. PM is miles-only every 25,000 mi. One unit had no PM for 26 months.' } }],
      exercise: { type: 'choose', prompt: 'Best fix?', options: [
        { text: 'Add a time limit and track engine hours: "25,000 mi or 12 months, whichever comes first".', correct: true, why: 'Low-use units still need periodic service.' },
        { text: 'Shorten the interval to 5,000 miles for every unit.', correct: false, why: 'Over-services the line-haul fleet.' },
        { text: 'Leave it; low miles mean low wear.', correct: false, why: 'Time and engine hours still wear components.' }
      ] } },
    { label: 'Cost', title: 'Cost per mile',
      exercise: { type: 'choose', prompt: 'T-560: $18,400 maintenance over 115,000 miles. Cost per mile?', options: [
        { text: '$0.16', correct: true, why: '18,400 ÷ 115,000.' },
        { text: '$1.60', correct: false, why: 'Off by ten.' },
        { text: '$6.25', correct: false, why: 'Inverted.' }
      ] } },
    { label: 'Data', title: 'Before the meeting',
      exercise: { type: 'multi', prompt: 'Which checks belong before presenting? Select all that apply.', options: [
        { text: 'Spot-check meters on a few units against telematics', correct: true, why: 'Stale meters distort cost per mile.' },
        { text: 'Look for zero-cost work orders and missing invoices', correct: true, why: 'Missing costs make units look cheap.' },
        { text: 'Confirm the integrations are still syncing', correct: true, why: 'A silent sync failure skews everything.' },
        { text: 'Remove outliers without mentioning them', correct: false, why: 'Explain outliers; don\'t hide them.' }
      ] } }
  ]
};
