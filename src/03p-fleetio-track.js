/* ---------------------------------------------------------------------------
   CONTENT — FLEETIO ACADEMY (department): Beginner, Advanced and Expert.
   Same rules as the Samsara Academy (03o): no invented screens or click
   paths (screenshot slots only, registered in 05u), a "you can do /
   escalate" split in every lesson, and role-dependent screens. Product
   facts come from the Fleetio sources on the Fleetio platform page
   (03l-software.js). Units, people, vendors and amounts are fictional.
   --------------------------------------------------------------------------- */
const FLEETIO = {
  id: 'fleetio', dept: 'fleetio', tier: 'Beginner',
  level: 'Fleetio Beginner', title: 'Fleetio Essentials', short: 'Flt. Beginner',
  icon: 'wrench', color: 'var(--track-fleetio)', certTitle: 'Fleetio Essentials Certified',
  summary: 'The everyday Fleetio tasks for coordinators: work safely within your role, read a vehicle record, turn a failed inspection item into an issue, and keep meters and fuel entries accurate.',
  outcomes: ['Work in Fleetio within your role and keep records accountable', 'Read a vehicle record: meters, reminders, issues and history', 'Turn a failed inspection item into a tracked issue', 'Enter meters and fuel accurately and fix mistakes the right way'],
  modules: [
    {
      id: 'm1', title: 'Getting Started', summary: 'Your account and role, and reading a vehicle record.',
      lessons: [
        {
          id: 'l1', title: 'Your Fleetio Account, Role and Records', minutes: 12,
          objectives: ['Describe what Fleetio is used for and by whom', 'Explain why your role limits what you can do', 'Keep every record accountable to the person who made it'],
          body: [
            `Fleetio is the company's maintenance and fleet-records system, a kind of [[CMMS]]. Each vehicle has a record, and everything planned, reported, repaired and spent hangs off that record. People work in a web browser, and drivers and technicians often use the Fleetio Go mobile app.`,
            { shot: 'fleetio.dashboard' },
            { table: { head: ['Who', 'Typically does in Fleetio'], rows: [
              ['Driver', 'Submits inspections, reports problems, may log fuel'],
              ['Maintenance coordinator', 'Watches issues and reminders, opens and follows work orders, records vendor repairs, keeps meters right'],
              ['Technician', 'Works assigned issues and work orders, records parts and labor'],
              ['Fleet or maintenance manager', 'Approves costs, sets up maintenance schedules, reviews reports'],
              ['Administrator', 'Users, roles, settings and integrations']
            ] } },
            { h: 'Your role decides what you can do' },
            `Your company decides who may create work orders, approve costs, close issues, or edit vehicles. Two coordinators can have different options. If you need something you don't have, ask; don't work around it.`,
            roleNote('Fleetio'),
            { h: 'Records must be accountable' },
            { ul: ['Use your own login, so the history shows who entered what.', 'Write notes a stranger could follow: what was wrong, what was done, who approved it.', 'Don\'t delete records to "clean up". Ask whoever owns the data how to correct or retire them.', 'Treat costs, vendor prices and driver details as internal information.'] },
            { compare: {
              yes: { title: 'You can do', items: ['Use the features your role shows', 'Add clear notes and attachments', 'Ask for access you need for your job', 'Report records that look wrong'] },
              no: { title: 'Escalate, don\'t decide', items: ['Changing roles, users or settings (administrator)', 'Deleting vehicles or history (manager, administrator)', 'Approving costs above your limit (manager)', 'Sharing cost or vendor data outside the company (manager)'] }
            } },
            howNote('Fleetio')
          ],
          example: { title: 'The duplicate truck', text: 'A coordinator finds two records for T-512: one with three years of history and one, created last week, with two new work orders. Instead of deleting the new one, they tell the administrator, who moves the work orders to the right record and retires the duplicate according to company procedure. No history is lost.' },
          practical: { title: 'Yours or escalate?', exercise: { type: 'classify', prompt: 'Sort each task for a coordinator.', categories: ['Mine to do', 'Escalate'], items: [
            { text: 'Add the vendor\'s invoice PDF to a work order', answer: 'Mine to do', why: 'Attachments support the record.' },
            { text: 'Delete a vehicle record that looks like a duplicate', answer: 'Escalate', why: 'Deleting can lose history. The administrator decides.' },
            { text: 'Approve a $6,800 repair when your limit is $1,500', answer: 'Escalate', why: 'Above your limit.' },
            { text: 'Write complaint, cause and correction notes on a repair', answer: 'Mine to do', why: 'Good notes are core coordinator work.' }
          ] } },
          check: [
            { t: 'mc', q: 'What kind of system is Fleetio?', o: ['A dispatch system for loads', 'A maintenance and fleet-records system', 'A GPS tracking device', 'A payroll system'], a: 1, e: 'Fleetio is a CMMS-style maintenance and records system.' },
            { t: 'tf', q: 'If your account can\'t approve a repair, you may use a manager\'s login to approve it while they are away.', a: false, e: 'Never use another login. Get the approval from the person who holds it.' },
            { t: 'mc', q: 'Why does each person need their own login?', o: ['So the history shows who entered what', 'To save on license costs for the company', 'So drivers can see the vendor prices', 'So nobody needs to write notes'], a: 0, e: 'Accountable records need individual logins.' }
          ],
          takeaways: ['Fleetio is the maintenance memory: everything hangs off the vehicle record.', 'Roles differ; ask for access instead of working around it.', 'Own login, clear notes, no casual deletions.'],
          tips: ['Learn your approval limit and who approves above it.', 'Report duplicate or wrong records instead of fixing them alone.'],
          mistakes: ['Deleting a record to tidy up.', 'Vague notes like "fixed" with no detail.']
        },
        {
          id: 'l2', title: 'Reading a Vehicle Record', minutes: 13,
          objectives: ['Find a vehicle\'s meters, open issues and due reminders', 'Spot a meter reading that can\'t be right', 'Use the service history before booking a repair'],
          body: [
            `Before you book anything, read the vehicle record. In two minutes it tells you what's open, what's due and what was done before.`,
            { shot: 'fleetio.vehicle' },
            { table: { head: ['Look at', 'Why it matters'], rows: [
              ['Meters (miles or engine hours)', 'Reminders and cost per mile depend on them'],
              ['Open issues', 'Problems you can fix in the same shop visit'],
              ['Service reminders due soon or overdue', 'PM you can combine with the repair'],
              ['Open work orders', 'Avoid booking the same job twice'],
              ['Service history', 'Repeat repairs, warranty, recent parts']
            ] } },
            { h: 'Sanity-check the meter' },
            `A meter typo breaks everything that depends on it. If a tractor jumped from 412,880 to 4,128,800 miles, or went backwards, reminders and costs are wrong. Compare with the last few readings and with telematics if your company imports them.`,
            { compare: {
              yes: { title: 'You can do', items: ['Read the full record before booking', 'Combine due PM with a repair visit', 'Flag a suspicious meter reading', 'Check history for repeat repairs or warranty'] },
              no: { title: 'Escalate, don\'t decide', items: ['Editing meter history entered by others, unless your procedure allows it (administrator, manager)', 'Changing a vehicle\'s status, such as out of service, if your role doesn\'t own it (manager)', 'Changing PM intervals (manager)'] }
            } },
            howNote('Fleetio')
          ],
          example: { title: 'Two jobs, one visit', text: 'T-506 needs a new alternator. Before booking, the coordinator opens the record: PM A is due in 900 miles and there\'s an open issue for a cracked mud flap bracket. One shop visit covers all three, so the truck is down once instead of three times.' },
          practical: { title: 'Read the meter history', exercise: { type: 'choose', prompt: 'T-519\'s meter readings: 388,410 → 389,920 → 391,350 → 39,180. What do you do?', options: [
            { text: 'Nothing; the newest reading is the right one', correct: false, why: 'Going backwards by 350,000 miles is a typo.' },
            { text: 'Flag the last reading as a likely typo and get it corrected per procedure', correct: true, why: 'It breaks reminders and cost per mile until fixed.' },
            { text: 'Delete the vehicle and create a new one', correct: false, why: 'That loses the history.' }
          ] } },
          check: [
            { t: 'mc', q: 'Why read the vehicle record before booking a repair?', o: ['To find due PM and open issues to combine', 'To change the vehicle\'s make and model', 'To reset all the service reminders', 'To see the driver\'s pay rate'], a: 0, e: 'Combining jobs cuts downtime.' },
            { t: 'mc', q: 'Which meter reading is most likely a typo?', o: ['412,880 after 412,100', '41,288 after 412,880', '413,050 after 412,880', '412,990 after 412,880'], a: 1, e: 'A large drop is almost always a typo.' },
            { t: 'tf', q: 'Service history can show whether a part is still under warranty.', a: true, e: 'Recent repairs and parts in the history help you claim warranty.' }
          ],
          takeaways: ['Read meters, issues, reminders, open work orders and history first.', 'Meter typos break reminders and costs; flag them.', 'Combine jobs into one visit.'],
          tips: ['Check the last three meter readings, not just one.', 'Look for the same repair twice in six months.'],
          mistakes: ['Booking a job that already has an open work order.', 'Ignoring a meter that went backwards.']
        }
      ]
    },
    {
      id: 'm2', title: 'Daily Tasks', summary: 'Inspections and issues, meters and fuel.',
      lessons: [
        {
          id: 'l1', title: 'From Failed Inspection to Issue', minutes: 14,
          objectives: ['Read a submitted inspection and its failed items', 'Make sure every failed item becomes a tracked issue', 'Keep an issue open until the problem is actually fixed'],
          body: [
            `Drivers submit inspections in Fleetio Go. Each item passes or fails, often with a photo or comment. A failed item that nobody tracks is how defects get forgotten.`,
            { shot: 'fleetio.inspection' },
            { h: 'Every failure becomes an issue' },
            `An **issue** is an unplanned problem on a vehicle. It stays open until it is resolved. Depending on your company's setup, failed items may create issues automatically, or someone must create them. Learn which applies to your account.`,
            { flow: ['Driver fails an item', 'Issue is open', 'Repair is planned', 'Work is done', 'Issue resolved with notes'] },
            { shot: 'fleetio.issue' },
            { h: 'Close it honestly' },
            `Resolve an issue only when the work is done, ideally through the work order or service entry that fixed it, so the history links problem and repair. If you decide not to fix something, the reason and the person who decided belong in the notes. For safety defects that's a [[DVIR]] decision with legal rules; see the Samsara Academy DVIR lesson.`,
            { compare: {
              yes: { title: 'You can do', items: ['Review new inspections on your units', 'Make sure each failed item has an issue', 'Ask the driver for a photo or detail', 'Plan the repair and link the issue to it'] },
              no: { title: 'Escalate, don\'t decide', items: ['Closing an issue without a repair (maintenance lead)', 'Releasing a unit with an open safety defect (never without proper sign-off)', 'Changing inspection forms (administrator)'] }
            } },
            roleNote('Fleetio'),
            howNote('Fleetio')
          ],
          example: { title: 'The forgotten mud flap', text: 'For three weeks, drivers of V-5508 failed "mud flaps" on their inspections. Each time, someone saw the failure, but nobody created an issue, so it never reached a work order. A roadside inspector wrote the trailer up. After that, the fleet set failed items to create issues automatically, and the coordinator checks open issues every morning.' },
          practical: { title: 'Put it in order', exercise: { type: 'order', prompt: 'Order the steps for a failed inspection item.', items: ['Read the failed item and photo', 'Make sure an issue exists for it', 'Plan the repair in a work order', 'Technician completes the work', 'Issue is resolved through the work order'] } },
          check: [
            { t: 'mc', q: 'What is an issue in Fleetio?', o: ['A planned, recurring service such as a PM', 'An unplanned problem that stays open until resolved', 'A fuel purchase record from a card import', 'A vendor invoice waiting for approval'], a: 1, e: 'Issues track unplanned problems until they\'re fixed.' },
            { t: 'mc', q: 'When should an issue be resolved?', o: ['When the driver stops reporting it', 'When the work that fixes it is done', 'At the end of each week', 'When dispatch needs the unit'], a: 1, e: 'Resolve after the repair, linked to the record that fixed it.' },
            { t: 'tf', q: 'A failed inspection item that nobody turns into an issue can be forgotten.', a: true, e: 'That\'s why every failure needs a tracked issue.' }
          ],
          takeaways: ['Every failed item needs a tracked issue.', 'Link issues to the work that fixes them.', 'Don\'t close issues without a repair or a documented decision.'],
          tips: ['Check open issues first thing every day.', 'Sort issues by unit to plan one visit per truck.'],
          mistakes: ['Seeing a failure and assuming someone else will log it.', 'Closing issues to clean up the list.']
        },
        {
          id: 'l2', title: 'Recording Meters and Fuel Correctly', minutes: 13,
          objectives: ['Enter a meter reading that fits the history', 'Record a fuel entry with the details that matter', 'Correct a wrong entry the right way'],
          body: [
            `Meters and fuel drive two things managers care about: **when PM is due** and **what each mile costs**. Bad entries quietly break both.`,
            { shot: 'fleetio.fuel-entry' },
            { h: 'Meters' },
            { ul: ['If your company imports meters from telematics, don\'t type over them unless procedure says so.', 'Read the number twice. Check that it is higher than the last one and that the jump makes sense.', 'Use the correct meter: engine hours for a reefer unit, miles for a tractor.'] },
            { h: 'Fuel entries' },
            { table: { head: ['Field', 'Why it matters'], rows: [
              ['Date and vehicle', 'Links the fuel to the right unit'],
              ['Quantity and price', 'Cost per mile and fuel economy'],
              ['Meter at fill-up', 'Fuel economy calculation'],
              ['Vendor and receipt', 'Audit and fraud checks']
            ] } },
            `Fuel card integrations may import transactions automatically. Then your job is to review flagged ones, such as fuel bought for the wrong unit or more gallons than the tank holds, rather than enter them.`,
            { callout: { kind: 'warning', title: 'Fuel anomalies can be fraud', text: 'A fill larger than the tank, two fills an hour apart, or fuel bought far from the truck\'s location can mean card misuse. Report it to your manager or security. Don\'t confront the driver yourself.' } },
            { compare: {
              yes: { title: 'You can do', items: ['Enter readings and fuel per procedure', 'Correct your own typos per procedure', 'Flag suspicious fuel transactions'] },
              no: { title: 'Escalate, don\'t decide', items: ['Editing or deleting others\' entries (manager, administrator)', 'Suspected fuel card misuse (manager, security)', 'Changing how integrations import data (administrator)'] }
            } },
            howNote('Fleetio')
          ],
          example: { title: 'The 310-gallon fill', text: 'A fuel import shows 310 gallons on T-523, whose tanks hold about 240. The coordinator doesn\'t edit or delete it. They flag it to the fleet manager, who finds that the card was also used to fuel a second vehicle. The card is cancelled and the case goes to security.' },
          practical: { title: 'Spot the bad entry', exercise: { type: 'multi', prompt: 'Which entries need to be flagged? Select all that apply.', options: [
            { text: 'Tractor meter 501,220 after 500,640 the day before', correct: false, why: '580 miles in a day is plausible.' },
            { text: 'Tractor meter 50,122 after 500,640', correct: true, why: 'Went backwards: a typo.' },
            { text: '310 gallons in a truck with 240-gallon tanks', correct: true, why: 'More than the tank holds.' },
            { text: 'Two fills 40 minutes apart at different stations', correct: true, why: 'Possible card misuse.' },
            { text: 'Reefer unit hours 6,412 after 6,398', correct: false, why: 'A normal increase.' }
          ] } },
          check: [
            { t: 'mc', q: 'Which two things do bad meter and fuel entries break?', o: ['Driver pay and load rates', 'PM timing and cost per mile', 'Tire pressure and wheel alignment', 'Dash-cam video and GPS'], a: 1, e: 'Reminders and costs depend on these entries.' },
            { t: 'mc', q: 'Which fuel entry is a fraud warning sign?', o: ['A fill near the truck\'s route', 'A fill larger than the tank holds', 'A fill with a receipt attached', 'A fill at the usual fuel stop'], a: 1, e: 'More fuel than the tank holds means it went somewhere else.' },
            { t: 'wwyd', q: 'You find a wrong meter reading entered by a colleague. You:', o: ['Delete it right away so reports stay clean', 'Flag it and correct it per procedure, or ask who may', 'Leave it, because a colleague entered it', 'Enter a new, higher reading on top of it'], a: 1, e: 'Follow the correction procedure so the history stays accountable.' }
          ],
          takeaways: ['Meters and fuel drive PM timing and cost per mile.', 'Check each reading against history before saving.', 'Flag fuel anomalies; don\'t investigate drivers yourself.', 'Correct entries through procedure, not deletion.'],
          tips: ['Attach receipts to manual fuel entries.', 'Use the right meter type for each unit.'],
          mistakes: ['Typing over imported readings.', 'Deleting fuel transactions that look wrong.']
        }
      ]
    }
  ],
  final: { id: 'fleetio-final', kind: 'exam', title: 'Fleetio Essentials Final: Morning Review', minutes: 20 }
};

const FLEETIO_ADV = {
  id: 'fltadvanced', dept: 'fleetio', tier: 'Advanced',
  level: 'Fleetio Advanced', title: 'Fleetio Workflows', short: 'Flt. Advanced',
  icon: 'wrench', color: 'var(--track-fleetio)', certTitle: 'Fleetio Workflows Certified',
  summary: 'The repair and cost workflows: build complete work orders, keep PM on schedule without hiding overdue work, and record outside vendor repairs that match the invoice, within your approval limits.',
  outcomes: ['Build a complete work order with clear notes, parts and labor', 'Keep service reminders on schedule and handle overdue PM properly', 'Record vendor repairs that match the invoice and flag disputes'],
  modules: [
    {
      id: 'm1', title: 'Repairs and PM', summary: 'Work orders and service reminders.',
      lessons: [
        {
          id: 'l1', title: 'Building a Complete Work Order', minutes: 15,
          objectives: ['Structure a work order with one line per job', 'Write complaint, cause and correction notes', 'Respect approval limits before work starts'],
          body: [
            `A [[Work order|work order]] is the full record of a repair: what was wrong, what was done, which parts and how much labor, who did it and what it cost. Done well, it answers every question someone will ask later.`,
            { shot: 'fleetio.work-order' },
            { h: 'One line per job' },
            `Put each job on its own line item (for example, the PM service, the headlamp and the brake adjustment), each with its own parts and labor. Mixing everything into one line hides what each job cost and breaks history and warranty tracking.`,
            { h: 'The three Cs' },
            { table: { head: ['Note', 'Answers', 'Example'], rows: [
              ['Complaint', 'What was reported?', 'Driver reports air leak at the rear of the tractor'],
              ['Cause', 'What did the technician find?', 'Cracked air line at the rear axle'],
              ['Correction', 'What was done?', 'Replaced the air line; leak test passed']
            ] } },
            { h: 'Approve before work starts' },
            `Know your limit. If the estimate is above it, get approval from the person who holds that authority before the shop starts, and record who approved and when.`,
            { compare: {
              yes: { title: 'You can do', items: ['Create and assign work orders, if your role allows', 'Approve within your limit', 'Link issues to line items', 'Attach estimates and photos'] },
              no: { title: 'Escalate, don\'t decide', items: ['Approving above your limit (manager)', 'Completing a work order before work is verified', 'Changing labor rates or vendor prices (manager, purchasing)'] }
            } },
            roleNote('Fleetio'),
            howNote('Fleetio')
          ],
          example: { title: 'The $3,900 surprise', text: 'A shop calls to say T-531\'s "brake job" will be $3,900 because both drums are cracked. The coordinator\'s limit is $2,500. They ask the shop for the estimate in writing, get the fleet manager\'s approval by email, attach both to the work order, and note "Approved by R. Okafor, 10:42". When accounting later asks why the bill was so high, the answer is already in the record.' },
          practical: { title: 'Write the correction', exercise: { type: 'classify', prompt: 'Which C does each note belong to?', categories: ['Complaint', 'Cause', 'Correction'], items: [
            { text: 'Driver says the trailer ABS lamp stays on', answer: 'Complaint', why: 'What was reported.' },
            { text: 'Damaged ABS sensor wire at the left rear', answer: 'Cause', why: 'What was found.' },
            { text: 'Repaired the wire and cleared the code; lamp test passed', answer: 'Correction', why: 'What was done.' }
          ] } },
          check: [
            { t: 'mc', q: 'Why put each job on its own line item?', o: ['It makes the work order shorter', 'Each job\'s cost and history stay clear', 'Vendors require it for payment', 'It skips the approval step'], a: 1, e: 'Separate lines keep costs, history and warranty clear.' },
            { t: 'mc', q: 'Which is a "cause" note?', o: ['Driver reports vibration at highway speed', 'Front tire has a separated belt', 'Replaced the front tire and balanced it', 'Truck released to dispatch'], a: 1, e: 'Cause is what was found.' },
            { t: 'wwyd', q: 'An estimate is above your approval limit and the shop wants to start now. You:', o: ['Approve it, since the truck is needed', 'Get approval from the authorized person first and record it', 'Split it into two smaller work orders', 'Tell the shop to start and approve later'], a: 1, e: 'Approval before work, recorded. Splitting to dodge limits is a policy violation.' }
          ],
          takeaways: ['One line per job.', 'Complaint, cause, correction.', 'Approval before work, recorded with name and time.'],
          tips: ['Attach the estimate before approval and the invoice after.', 'Ask the shop for cause and correction in writing.'],
          mistakes: ['Splitting a job to stay under a limit.', 'Notes that say only "repaired".']
        },
        {
          id: 'l2', title: 'Service Reminders and PM Compliance', minutes: 14,
          objectives: ['Read due-soon and overdue reminders and plan the work', 'Complete PM so the reminder updates correctly', 'Handle overdue PM without hiding it'],
          body: [
            `A **service reminder** tracks a recurring service task, such as a PM, against miles, engine hours or time. It shows as **due soon** before the deadline and **overdue** after it.`,
            { shot: 'fleetio.reminders' },
            { h: 'Plan from the list' },
            { ul: ['Start each week with overdue, then due soon.', 'Combine PM with open issues on the same unit.', 'Coordinate with dispatch for a time the unit can be off the road.'] },
            { h: 'Complete it so the next one is right' },
            `When the PM is recorded as done, on a completed work order or a service entry, the reminder resets and calculates the next due point. If the work isn't linked to the right service task, or the meter is wrong, the next due point will be wrong too.`,
            { h: 'Never hide overdue work' },
            `Some setups let users snooze or change reminders. Moving a deadline to make a report look green hides risk. If a PM can't be done in time, tell your manager, record why, and agree on a date.`,
            { compare: {
              yes: { title: 'You can do', items: ['Plan PM from due-soon and overdue lists', 'Schedule with dispatch', 'Complete PM linked to the right service task', 'Report PM you can\'t meet'] },
              no: { title: 'Escalate, don\'t decide', items: ['Snoozing or changing reminders (manager, per policy)', 'Changing PM intervals (manager)', 'Running a unit well past an overdue safety PM (manager)'] }
            } },
            roleNote('Fleetio'),
            howNote('Fleetio')
          ],
          example: { title: 'The green report', text: 'A monthly report showed 100% PM compliance. An audit found that several overdue reminders had been pushed forward by hand to clear the list. Two of those trucks were 9,000 miles past their PM. The fleet removed the ability to change reminders from most roles and added a weekly overdue report for the manager.' },
          practical: { title: 'Plan the week', exercise: { type: 'order', prompt: 'Order this week\'s PM work.', items: ['T-544: PM overdue by 2,100 miles', 'T-538: PM overdue by 300 miles', 'T-551: PM due soon, also has an open brake issue', 'T-547: PM due soon, nothing else open'] } },
          check: [
            { t: 'mc', q: 'What resets a service reminder?', o: ['Opening the vehicle record and saving it', 'Recording the service as completed against that task', 'Calling the shop to book an appointment', 'Sending the driver a reminder message'], a: 1, e: 'Completed work linked to the service task resets the reminder.' },
            { t: 'tf', q: 'Moving an overdue reminder forward is a fine way to keep the report clean.', a: false, e: 'It hides risk. Report it and agree on a date with your manager.' },
            { t: 'mc', q: 'If the meter is wrong when PM is completed, what happens?', o: ['Nothing changes on the reminder', 'The next due point is calculated wrong', 'The work order is deleted automatically', 'The vendor is charged for the PM again'], a: 1, e: 'The next due point is based on the meter.' }
          ],
          takeaways: ['Overdue first, then due soon.', 'Link PM to the right task so the reminder resets.', 'Never hide overdue PM; report it.'],
          tips: ['Combine PM with open issues.', 'Ask your manager to review overdue PM weekly.'],
          mistakes: ['Snoozing reminders to clear the list.', 'Recording PM on the wrong service task.']
        }
      ]
    },
    {
      id: 'm2', title: 'Vendors and Costs', summary: 'Recording outside repairs that match the invoice.',
      lessons: [
        {
          id: 'l1', title: 'Recording Outside Vendor Repairs', minutes: 14,
          objectives: ['Choose between a work order and a service entry', 'Match the record to the vendor\'s invoice', 'Flag invoice problems before payment'],
          body: [
            `Many repairs happen at outside shops or on the roadside. Fleetio offers two ways to record them: a full work order, or a simpler **service entry** for completed work. Your company decides which to use when.`,
            { table: { head: ['Use', 'Typically when'], rows: [
              ['Work order', 'You plan and track the repair from the start, especially with approvals or several jobs'],
              ['Service entry', 'Logging completed outside work after the fact, such as a roadside tire repair from the invoice']
            ] } },
            { shot: 'fleetio.service-entry' },
            { h: 'Match the invoice' },
            { ul: ['Unit, date and meter match the actual visit.', 'Each job on the invoice is a line in the record.', 'Parts and labor match the approved estimate, or the difference is approved.', 'The invoice is attached.'] },
            { h: 'Flag problems before payment' },
            { table: { head: ['Problem', 'Action'], rows: [
              ['Labor hours above the estimate', 'Ask the vendor; get approval or a correction'],
              ['Parts you didn\'t approve', 'Hold; ask the vendor and your manager'],
              ['Same repair billed twice', 'Hold; dispute with the vendor'],
              ['New bank details on the invoice', 'Don\'t act on it; it\'s a fraud warning. Tell accounts payable to verify by phone on the number on file']
            ] } },
            { compare: {
              yes: { title: 'You can do', items: ['Record the repair against the invoice', 'Attach invoices and estimates', 'Query differences with the vendor', 'Hold the record for approval'] },
              no: { title: 'Escalate, don\'t decide', items: ['Approving amounts over the estimate beyond your limit (manager)', 'Disputes the vendor rejects (manager, purchasing)', 'Payment or bank detail changes (accounts payable)'] }
            } },
            roleNote('Fleetio'),
            howNote('Fleetio')
          ],
          example: { title: 'Billed twice', text: 'A tire vendor\'s invoice for T-549 lists a steer tire replacement. While recording it, the coordinator checks the service history: the same position was replaced by the same vendor four days earlier. The vendor confirms a billing mistake and issues a credit. Without the history check, it would have been paid twice.' },
          practical: { title: 'Check the invoice', exercise: { type: 'multi', prompt: 'Approved estimate: 2.0 h labor + brake chamber. Invoice: 3.5 h labor + brake chamber + slack adjuster. Which actions are right? Select all that apply.', options: [
            { text: 'Ask the vendor why labor rose and why the slack adjuster was added', correct: true, why: 'Differences need an explanation.' },
            { text: 'Record it as invoiced and send it for payment', correct: false, why: 'Unapproved extras shouldn\'t pass unchecked.' },
            { text: 'Get approval for the difference if it\'s justified, and record who approved', correct: true, why: 'Approval within the rules, on record.' },
            { text: 'Attach the invoice and the original estimate', correct: true, why: 'Both support the decision.' }
          ] } },
          check: [
            { t: 'mc', q: 'Which record suits logging a completed roadside repair from the invoice?', o: ['A service entry', 'A fuel entry', 'An inspection', 'A new vehicle record'], a: 0, e: 'A service entry is the simpler record of completed work, per company practice.' },
            { t: 'mc', q: 'An invoice shows the same repair the vendor billed four days ago. You:', o: ['Pay it, since vendors are careful', 'Hold it and query the vendor', 'Delete the earlier record', 'Split the cost across two units'], a: 1, e: 'Possible double billing: hold and dispute.' },
            { t: 'tf', q: 'An invoice with new bank details can be updated in the vendor record by the coordinator.', a: false, e: 'It\'s a fraud warning sign. Accounts payable verifies by phone on the number on file.' }
          ],
          takeaways: ['Use a work order or service entry as your company specifies.', 'The record must match the invoice, with the invoice attached.', 'Query differences and duplicates before payment.', 'Bank detail changes go to accounts payable.'],
          tips: ['Check service history before recording any vendor repair.', 'Keep estimates with the record.'],
          mistakes: ['Recording invoices without reading them.', 'Accepting unapproved extras silently.']
        }
      ]
    }
  ],
  final: { id: 'fltadvanced-final', kind: 'exam', title: 'Fleetio Workflows Final: The Shop Week', minutes: 25 }
};

const FLEETIO_EXP = {
  id: 'fltexpert', dept: 'fleetio', tier: 'Expert',
  level: 'Fleetio Expert', title: 'Fleetio Administration and Reporting', short: 'Flt. Expert',
  icon: 'wrench', color: 'var(--track-fleetio)', certTitle: 'Fleetio Administration Certified',
  summary: 'For administrators and maintenance managers: set roles and approvals, keep records clean, build PM schedules from real requirements, and report costs and downtime from data you can trust.',
  outcomes: ['Set roles, approval limits and offboarding on least privilege', 'Keep vehicle records and history clean without losing data', 'Build PM schedules from manufacturer and regulatory requirements', 'Report cost per mile and downtime from verified data'],
  modules: [
    {
      id: 'm1', title: 'Setup and Control', summary: 'Users, approvals, record hygiene and PM schedules.',
      lessons: [
        {
          id: 'l1', title: 'Users, Approvals and Record Hygiene', minutes: 15,
          objectives: ['Assign roles and approval limits by job', 'Offboard users and review access regularly', 'Retire records without losing history'],
          body: [
            `In Fleetio, roles decide who may create, approve, edit and delete. Clean setup prevents expensive mistakes: unapproved repairs, lost history and access that outlives employment.`,
            { shot: 'fleetio.users' },
            { table: { head: ['Job', 'Typical access', 'Typical limits'], rows: [
              ['Driver', 'Inspections, issues, maybe fuel', 'No costs, no editing others\' records'],
              ['Technician', 'Assigned issues and work orders, parts used', 'No approvals'],
              ['Coordinator', 'Work orders, service entries, issues, meters', 'Approval up to a set amount'],
              ['Manager', 'Approvals, reminders, reports', 'Above coordinator limits'],
              ['Administrator', 'Users, roles, settings, integrations', 'Changes logged and reviewed']
            ] } },
            { note: 'Use the roles and options your Fleetio account offers. Compare them with this table; don\'t assume option names your screen doesn\'t show.' },
            { h: 'Hygiene rules' },
            { ul: ['Offboard on the last day, including contractors and vendor technicians with logins.', 'Review users and roles quarterly.', 'Retire sold or scrapped vehicles according to your procedure instead of deleting them; history matters for audits, warranty and resale.', 'Merge or fix duplicates in one controlled way, by one owner.'] },
            { compare: {
              yes: { title: 'Administrator decides', items: ['Roles and limits per company policy', 'Quarterly access review', 'Removing leavers', 'Record clean-up procedures'] },
              no: { title: 'Escalate, don\'t decide alone', items: ['Approval limits (finance, management)', 'Deleting historical data (compliance, management)', 'New integrations or data sharing (management, IT)'] }
            } }
          ],
          example: { title: 'Deleted, then needed', text: 'To tidy up, an admin deleted 30 sold trucks from the system. Six months later, a warranty claim and a buyer\'s dispute both needed the service history of two of them. It was gone. The fleet changed its procedure: retired units keep their records, and only the administrator can delete, after manager approval.' },
          practical: { title: 'Set the limits', exercise: { type: 'classify', prompt: 'Who should be able to do this?', categories: ['Coordinator', 'Manager or administrator'], items: [
            { text: 'Approve a $900 repair', answer: 'Coordinator', why: 'Within a typical coordinator limit.' },
            { text: 'Change PM intervals for all tractors', answer: 'Manager or administrator', why: 'Affects the whole fleet.' },
            { text: 'Create a service entry from an invoice', answer: 'Coordinator', why: 'Daily records work.' },
            { text: 'Delete a vehicle and its history', answer: 'Manager or administrator', why: 'Irreversible; needs control.' }
          ] } },
          check: [
            { t: 'mc', q: 'What should happen to a sold truck\'s record?', o: ['Delete it right away', 'Retire it per procedure and keep the history', 'Give it to the buyer\'s login', 'Rename it to the next unit number'], a: 1, e: 'History is needed for audits, warranty and disputes.' },
            { t: 'mc', q: 'When should a departing user\'s access be removed?', o: ['At the next quarterly review', 'On their last day', 'When their replacement starts', 'Only if they ask'], a: 1, e: 'Access should end with the job.' },
            { t: 'tf', q: 'Approval limits should be set by the business, not chosen by each user.', a: true, e: 'Limits are a finance and management decision.' }
          ],
          takeaways: ['Roles and limits by job.', 'Offboard on the last day; review quarterly.', 'Retire, don\'t delete.', 'One owner for clean-ups.'],
          tips: ['Document each role\'s purpose and limits.', 'Log administrator changes and review them.'],
          mistakes: ['Everyone an administrator.', 'Deleting records to tidy up.']
        },
        {
          id: 'l2', title: 'Building PM Schedules', minutes: 14,
          objectives: ['Base PM intervals on manufacturer and regulatory requirements', 'Choose the right meter or time basis for each task', 'Control changes to PM schedules'],
          body: [
            `Service reminders are only as good as the schedule behind them. A good PM schedule is based on evidence, fits each type of equipment, and changes under control.`,
            { h: 'Where intervals come from' },
            { ul: ['**Manufacturer recommendations** for each engine, transmission and component, adjusted for severe service if that applies.', '**Regulation**: for example, the periodic (annual) inspection under 49 CFR 396.17.', '**Your own history**: repeat failures may justify shorter intervals.', '**Warranty terms**: missing scheduled service can void coverage.'] },
            { h: 'Pick the right basis' },
            { table: { head: ['Equipment', 'Usual basis'], rows: [
              ['Tractor engine service', 'Miles, with a time limit for low-mileage units'],
              ['Reefer unit', 'Engine hours'],
              ['Annual inspection', 'Time (12 months)'],
              ['Trailer service', 'Time or miles, depending on available data']
            ] } },
            { h: 'Change control' },
            `Changing an interval affects every unit on the schedule. Write down the reason and the evidence, get approval, change it once, and check the new due dates on a few units.`,
            { compare: {
              yes: { title: 'Manager decides', items: ['Intervals with evidence', 'Which units each schedule applies to', 'When to review the schedule'] },
              no: { title: 'Escalate, don\'t decide alone', items: ['Going beyond manufacturer intervals (OEM, warranty, management)', 'Dropping a regulatory inspection (never)', 'Mass changes without testing on a few units'] }
            } },
            roleNote('Fleetio')
          ],
          example: { title: 'The low-mileage yard tractor', text: 'A yard tractor drives only 4,000 miles a year, so its miles-only PM never came due. It ran 26 months without service. The fix was to add a time limit to the schedule ("every 25,000 miles or 12 months, whichever comes first") and to track its engine hours.' },
          practical: { title: 'Pick the basis', exercise: { type: 'classify', prompt: 'Choose the main basis for each schedule.', categories: ['Miles', 'Engine hours', 'Time'], items: [
            { text: 'Line-haul tractor oil service', answer: 'Miles', why: 'Usage is best measured in miles.' },
            { text: 'Reefer unit service', answer: 'Engine hours', why: 'Reefers run while parked.' },
            { text: 'Annual periodic inspection', answer: 'Time', why: 'Required every 12 months.' }
          ] } },
          check: [
            { t: 'mc', q: 'Which is the best starting point for a PM interval?', o: ['A colleague\'s guess', 'Manufacturer recommendations and regulations', 'Whatever fits the shop\'s calendar', 'The longest interval possible'], a: 1, e: 'Evidence first; adjust for severe service and history.' },
            { t: 'mc', q: 'Why add a time limit to a miles-based schedule?', o: ['So low-mileage units still get serviced', 'To make reports longer', 'To avoid using meters', 'To reduce costs by skipping PM'], a: 0, e: 'Units that drive little still need periodic service.' },
            { t: 'tf', q: 'An interval change should be tested on a few units before it\'s applied everywhere.', a: true, e: 'Check new due dates on a sample to catch mistakes.' }
          ],
          takeaways: ['Base intervals on manufacturer, regulation, history and warranty.', 'Match the basis to the equipment.', 'Change schedules under control, with a test.'],
          tips: ['Add "whichever comes first" time limits.', 'Review schedules yearly against failure history.'],
          mistakes: ['Miles-only schedules for low-use units.', 'Changing intervals without evidence.']
        }
      ]
    },
    {
      id: 'm2', title: 'Reporting', summary: 'Costs and downtime from trustworthy data.',
      lessons: [
        {
          id: 'l1', title: 'Cost, Downtime and Data You Can Trust', minutes: 15,
          objectives: ['Calculate and explain cost per mile and downtime', 'Check report inputs before using them', 'Present results that lead to decisions'],
          body: [
            `Fleetio reports turn records into decisions: which units to replace, which vendors cost most, where downtime comes from. A report built on bad records leads to bad decisions.`,
            { shot: 'fleetio.reports' },
            { h: 'Core measures' },
            { table: { head: ['Measure', 'How', 'Depends on'], rows: [
              ['Maintenance cost per mile', 'Maintenance cost ÷ miles driven', 'Complete costs, correct meters'],
              ['Downtime', 'Time a unit is unavailable for maintenance', 'Accurate start and end of repairs'],
              ['PM compliance', 'PM done on time ÷ PM due', 'Reminders not altered to look on time'],
              ['Repeat repairs', 'Same job on the same unit within a set period', 'Line items per job']
            ] } },
            { h: 'Check before you present' },
            { ul: ['Spot-check meters on a few units against telematics.', 'Look for missing invoices or zero-cost work orders.', 'Check that integrations (meters, faults, fuel) are still syncing.', 'Exclude or explain outliers instead of hiding them.'] },
            { h: 'Lead to a decision' },
            `Good reports end with a recommendation: replace these five units, renegotiate this vendor, shorten this interval. Show how numbers are calculated so others can trust them.`,
            { compare: {
              yes: { title: 'Manager does', items: ['Monthly cost and downtime reports', 'Data checks before presenting', 'Recommendations with evidence'] },
              no: { title: 'Escalate, don\'t decide alone', items: ['Sharing costs or vendor prices outside the company (management)', 'Replacement budgets (finance)', 'Vendor contract changes (purchasing)'] }
            } }
          ],
          example: { title: 'The cheapest truck', text: 'A cost report showed T-560 as the cheapest unit to maintain. A quick check showed why: its meter hadn\'t updated in four months, and three vendor repairs were never recorded. After the data was fixed, it was one of the most expensive units, and it went on the replacement list.' },
          practical: { title: 'Cost per mile', exercise: { type: 'choose', prompt: 'A unit has $18,400 in maintenance costs over 115,000 miles. What is its maintenance cost per mile?', options: [
            { text: '$0.16 per mile', correct: true, why: '18,400 ÷ 115,000 = 0.16.' },
            { text: '$1.60 per mile', correct: false, why: 'Off by a factor of ten.' },
            { text: '$6.25 per mile', correct: false, why: 'That divides miles by cost.' }
          ] } },
          check: [
            { t: 'mc', q: 'What makes cost per mile wrong?', o: ['Accurate meters and costs', 'Missing invoices or stale meters', 'Line items for each job', 'Monthly reporting'], a: 1, e: 'Missing costs or wrong miles distort the result.' },
            { t: 'mc', q: 'Before presenting a report, you should:', o: ['Spot-check its inputs', 'Remove the outliers silently', 'Round the numbers to thousands', 'Leave out how it was calculated'], a: 0, e: 'Check the inputs and explain outliers.' },
            { t: 'mc', q: 'A good report ends with:', o: ['A list of raw numbers', 'A recommendation backed by evidence', 'As many charts as the tool can make', 'A request for more data next quarter'], a: 1, e: 'Reports exist to support decisions.' }
          ],
          takeaways: ['Cost per mile, downtime, PM compliance and repeat repairs are core measures.', 'Check the inputs before presenting.', 'End with a recommendation.'],
          tips: ['Show how each measure is calculated.', 'Compare units of the same type and age.'],
          mistakes: ['Trusting a "cheap" unit without checking its data.', 'Reports with no recommendation.']
        }
      ]
    }
  ],
  final: { id: 'fltexpert-final', kind: 'exam', title: 'Fleetio Expert Final: The Quarterly Review', minutes: 25 }
};

TRACKS.push(FLEETIO, FLEETIO_ADV, FLEETIO_EXP);
