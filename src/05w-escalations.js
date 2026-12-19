/* ===========================================================================
   ESCALATION & APPROVAL MATRIX — who owns each decision an employee should
   not make alone, and any approval limit.
   - The rows below are TYPICAL owners in U.S. trucking, not this company's
     policy. Every row shows "Typical — not confirmed by your company" until a
     trainer confirms it for their group (supabase/08-escalations.sql).
   - Approval limits are never invented: a row that needs one shows "Set by
     your company" until a trainer enters it.
   - Learners see their group's confirmed version; it is cached on the device
     so it still shows offline.
   =========================================================================== */
const ESCALATIONS = [
  // Maintenance
  { id: 'm-estimate', dept: 'maintenance', limit: true, situation: 'A repair estimate is above your approval limit', owner: 'Maintenance manager', how: 'Send the estimate with the confirmed cause, the ETR and any warranty status. Wait for approval in writing before the shop starts.' },
  { id: 'm-unsafe', dept: 'maintenance', situation: 'A safety defect means the unit may not be safe to operate', owner: 'Maintenance manager and the safety department', how: 'Keep the unit out of service. Release it only after the repair is done and documented.' },
  { id: 'm-tow', dept: 'maintenance', limit: true, situation: 'A tow, mobile repair or roadside service is needed', owner: 'Maintenance manager', how: 'Share the location, the symptoms and the quotes. Follow the after-hours on-call list at night.' },
  { id: 'm-warranty', dept: 'maintenance', situation: 'A repair may be under warranty, or the same failure is back', owner: 'Maintenance manager or warranty administrator', how: 'Stop and check before work starts. Keep the failed part and the repair history.' },
  { id: 'm-invoice', dept: 'maintenance', situation: 'A shop invoice doesn\'t match the approved estimate', owner: 'Maintenance manager and accounts payable', how: 'Don\'t approve the difference yourself. Send both documents and the approval record.' },
  { id: 'm-crash', dept: 'maintenance', situation: 'A crash or an injury', owner: 'Safety manager', how: 'Call 911 first if anyone is hurt or in danger. Then notify safety right away, whatever the time.' },
  // Operations
  { id: 'o-hours', dept: 'operations', situation: 'A driver can\'t finish the load within their legal driving hours', owner: 'Dispatch supervisor or operations manager', how: 'Never ask a driver to drive past their legal hours. Escalate early with the hours left and the options (relay, reschedule, recovery).' },
  { id: 'o-late', dept: 'operations', situation: 'A load will miss its pickup or delivery appointment', owner: 'Dispatch supervisor', how: 'Tell the customer or broker as soon as you know, with a new ETA, following the account\'s rules.' },
  { id: 'o-rate', dept: 'operations', limit: true, situation: 'A rate, accessorial or charge goes beyond the rate confirmation', owner: 'Operations manager', how: 'Get it added to an updated rate confirmation in writing before agreeing to it.' },
  { id: 'o-osd', dept: 'operations', situation: 'Cargo is damaged, short, over or refused (OS&D)', owner: 'Operations manager or claims', how: 'Have the driver note it on the BOL and take photos. Don\'t admit fault or promise payment.' },
  { id: 'o-hazmat', dept: 'operations', situation: 'A question about hazmat papers, placards or whether a load is hazmat', owner: 'Safety or compliance department', how: 'Don\'t dispatch until it\'s answered. Hazmat rules are specific and the penalties are high.' },
  { id: 'o-carrier', dept: 'operations', situation: 'A new carrier or broker needs to be set up', owner: 'Carrier compliance or onboarding', how: 'Don\'t tender loads to a carrier that hasn\'t been vetted and approved.' },
  { id: 'o-complaint', dept: 'operations', situation: 'A customer complains or threatens to pull freight', owner: 'Account manager or operations manager', how: 'Acknowledge, gather the facts and pass it on the same day. Don\'t offer credits yourself.' },
  // Security
  { id: 's-bank', dept: 'security', situation: 'Someone asks to change bank or payment details', owner: 'Accounting manager', how: 'Verify by calling a number already on file, never one in the request. No change until verified.' },
  { id: 's-release', dept: 'security', situation: 'A pickup or release request you can\'t verify', owner: 'Security lead', how: 'Don\'t release the load, the trailer or the unit. Verify through known contacts.' },
  { id: 's-theft', dept: 'security', situation: 'Suspected theft in progress, or a unit stops reporting', owner: 'Security lead', how: 'Call 911 if people are in danger. Don\'t tell the driver to confront anyone.' },
  { id: 's-phish', dept: 'security', situation: 'A suspicious email, link or attachment, or you already clicked one', owner: 'IT or help desk', how: 'Report it right away, even after clicking. Don\'t forward it to coworkers.' },
  { id: 's-seal', dept: 'security', situation: 'A seal is missing, broken or doesn\'t match the paperwork', owner: 'Security lead', how: 'Don\'t break or replace the seal on your own. Record it, take photos and follow the customer\'s procedure.' },
  { id: 's-trafficking', dept: 'security', situation: 'Signs of possible human trafficking', owner: 'Security lead', how: 'Call 911 if someone is in immediate danger. The National Human Trafficking Hotline is 1-888-373-7888. Don\'t confront anyone.' },
  { id: 's-lost', dept: 'security', situation: 'A lost or stolen badge, key, phone or laptop', owner: 'Security lead and IT', how: 'Report it the same day so access can be shut off.' },
  { id: 'a-spend', dept: 'afterhours', situation: 'After hours: a repair or road service that can\'t wait for working hours', owner: 'After-hours team leader; if unreachable, the maintenance team leader', how: 'Send unit, location, why it can\'t wait, vendor, service, estimate and ETA. They decide and may approve with an EFS code. The agent never approves spending or shares codes.' },
  { id: 'a-wait', dept: 'afterhours', situation: 'After hours: a repair that can wait', owner: 'Day maintenance team (next working day)', how: 'Put it in the morning handoff with vendor and estimate so it can be approved through EFS in working hours.' },
  { id: 'a-emergency', dept: 'afterhours', situation: 'Injury, fire, crash or hazmat leak at night', owner: '911, then the after-hours team leader and safety', how: 'Emergency call first. Then tell your team leader and safety at once: some reports and tests have time limits.' },
  { id: 'a-hours', dept: 'afterhours', situation: 'A plan only works if the driver exceeds their hours or drives tired', owner: 'After-hours team leader and dispatch', how: 'Don\'t ask the driver to push on. Escalate so the delivery can be moved or a relay found.' },
  { id: 'c-eligible', dept: 'safety', situation: 'Doubt whether a driver may drive: licence, medical certificate, test result or Clearinghouse status', owner: 'Safety manager or designated employer representative', how: 'Keep the driver off CMV work until safety confirms. Send the driver, the doubt and where you heard it. Don\'t discuss test results with others.' },
  { id: 'c-crash', dept: 'safety', situation: 'Any crash, especially with a tow, an injury treated away from the scene or a death', owner: 'Safety on-call, at once (after 911 if anyone is hurt)', how: 'Unit, driver, place, time, injuries, tows, police report number, photos. Post-accident test limits run from the crash: alcohol 8 hours, drugs 32 hours.' },
  { id: 'c-oos', dept: 'safety', situation: 'A driver or vehicle placed out of service at a roadside inspection', owner: 'Safety, with maintenance for vehicle repairs', how: 'The unit does not move until the condition is fixed. Send the inspection report the same day; corrections are certified within 15 days, and the report goes back only if the state asks.' },
  { id: 'c-logs', dept: 'safety', situation: 'Log edits, unassigned driving, an ELD malfunction or pressure to run over hours', owner: 'Safety', how: 'Never edit or ask a driver to change a log. Report the facts and dates; pressure to break the rules may be coercion (49 CFR 390.6).' },
  { id: 's-insider', dept: 'security', situation: 'A concern about a coworker, vendor or insider', owner: 'Security lead or HR', how: 'Report it privately. Don\'t investigate on your own.' },
  // Samsara
  { id: 'sam-access', dept: 'samsara', situation: 'You need more access or a different role in Samsara', owner: 'Samsara administrator', how: 'Ask with the task you need to do. Don\'t borrow someone else\'s sign-in.' },
  { id: 'sam-logs', dept: 'samsara', situation: 'A driver log edit, or unassigned driving time', owner: 'Safety or compliance department', how: 'Only the right people should suggest log edits, and the driver must accept them.' },
  { id: 'sam-data', dept: 'samsara', situation: 'Someone asks for location history, video or a data export', owner: 'Samsara administrator and your manager', how: 'Don\'t send data outside the company without approval.' },
  // Fleetio
  { id: 'flt-access', dept: 'fleetio', situation: 'You need more access, or a new user added in Fleetio', owner: 'Fleetio administrator', how: 'Ask with the task you need to do. Don\'t share sign-ins.' },
  { id: 'flt-approve', dept: 'fleetio', limit: true, situation: 'A work order or purchase is above your approval limit', owner: 'Maintenance manager', how: 'Leave it for approval with the estimate attached.' },
  { id: 'flt-records', dept: 'fleetio', situation: 'Records need deleting, merging or bulk changes', owner: 'Fleetio administrator', how: 'Don\'t delete history yourself. Ask with the record numbers and the reason.' }
];
const ESC_BY_ID = new Map(ESCALATIONS.map((r) => [r.id, r]));
const ESC_CACHE = 'mca-esc';
const ESC = { group: null, data: {}, owned: [] };

const escClean = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);
function escSanitize(obj) {
  const out = {};
  Object.entries(obj && typeof obj === 'object' ? obj : {}).forEach(([id, r]) => {
    if (!ESC_BY_ID.has(id) || !r || typeof r !== 'object') return;
    const row = { owner: escClean(r.owner, 120), limit: escClean(r.limit, 80), note: escClean(r.note, 300), at: Number(r.at) || 0 };
    if (row.owner || row.limit || row.note) out[id] = row;
  });
  return out;
}
function escReadCache() { try { const c = JSON.parse(localStorage.getItem(ESC_CACHE) || 'null'); if (c && c.data) { ESC.group = c.group || null; ESC.data = escSanitize(c.data); } } catch (e) { /* storage blocked */ } }
function escWriteCache() { try { localStorage.setItem(ESC_CACHE, JSON.stringify({ group: ESC.group, data: ESC.data })); } catch (e) { /* storage blocked */ } }

/* Loads the learner's group matrix. A trainer sees the group they own; a
   member sees the first of their groups that has confirmed anything. */
async function escLoad() {
  escReadCache();
  if (!CLOUD.user && !cloudHasSession()) return;
  await cloudInit();
  if (!CLOUD.user) return;
  const { data, error } = await CLOUD.client.from('groups').select('id,name,owner,escalations').order('created_at');
  if (error) throw error;
  const rows = data || [];
  ESC.owned = rows.filter((g) => g.owner === CLOUD.user.id);
  const pick = ESC.owned[0] || rows.find((g) => Object.keys(g.escalations || {}).length) || rows[0] || null;
  ESC.group = pick ? { id: pick.id, name: pick.name, mine: pick.owner === CLOUD.user.id } : null;
  ESC.data = pick ? escSanitize(pick.escalations) : {};
  escWriteCache();
}

function escRowHTML(r) {
  const c = ESC.data[r.id];
  const owner = c && c.owner ? `<strong>${esc(c.owner)}</strong> <span class="badge badge--success">${icon('check', 'icon--sm')} Confirmed</span>`
    : `<strong>${esc(r.owner)}</strong> <span class="badge badge--warning">Typical — not confirmed by your company</span>`;
  const limit = !r.limit ? '<span class="muted">—</span>' : c && c.limit ? esc(c.limit) : '<span class="muted">Set by your company</span>';
  return `<tr><td>${esc(r.situation)}</td><td>${owner}</td><td>${limit}</td><td>${esc(r.how)}${c && c.note ? `<p class="small mt-1"><strong>Your company:</strong> ${esc(c.note)}</p>` : ''}</td></tr>`;
}
function escTableHTML(rows) {
  return `<div class="table-wrap"><table class="table"><thead><tr><th scope="col">Situation</th><th scope="col">Who to escalate to</th><th scope="col">Approval limit</th><th scope="col">What to do</th></tr></thead>
    <tbody>${rows.map(escRowHTML).join('')}</tbody></table></div>`;
}

/* Matrix sections: the departments, then the platforms with their own rows
   (Samsara, Fleetio), which are also shown on their Software & Platforms pages. */
const escGroups = () => [...DEPARTMENTS, ...SOFTWARE.filter((s) => ESCALATIONS.some((r) => r.dept === s.id)).map((s) => ({ id: s.id, short: s.name, icon: s.icon }))];
function viewEscalations() {
  escReadCache();
  const dp = deptPick('esc', ESCALATIONS);
  const body = () => {
    const confirmed = ESCALATIONS.filter((r) => ESC.data[r.id] && ESC.data[r.id].owner).length;
    const banner = confirmed
      ? `<div class="callout callout--info mb-6" role="note"><span class="callout__icon">${icon('check-circle')}</span><div><strong>${confirmed} of ${ESCALATIONS.length} confirmed${ESC.group ? ` for ${esc(ESC.group.name)}` : ''}.</strong><p>Rows marked "Typical" are not confirmed yet. Ask your supervisor before relying on them.</p></div></div>`
      : `<div class="callout callout--warning mb-6" role="note"><span class="callout__icon">${icon('alert')}</span><div><strong>Not confirmed by your company yet.</strong><p>These are typical owners in U.S. trucking, not your company's policy. Approval limits are left blank on purpose. Until your trainer confirms them, ask your supervisor who owns a decision.</p></div></div>`;
    const groups = escGroups().map((d) => [d, dp.list.filter((r) => r.dept === d.id)]).filter(([, rows]) => rows.length);
    return `${banner}${ESC.group && ESC.group.mine ? `<p class="mb-6"><button type="button" class="btn btn--primary" data-esc-edit>${icon('list-check', 'icon--sm')} Confirm for ${esc(ESC.group.name)}</button></p>` : ''}
      ${groups.map(([d, rows]) => `<section class="ref-section"><div class="section-head"><h2>${icon(d.icon, 'icon--sm')} ${esc(d.short)}</h2></div>${escTableHTML(rows)}</section>`).join('')}`;
  };
  const html = `<div class="page">${pageHead({ eyebrow: `${icon('users', 'icon--sm')} Reference`, title: 'Escalation & Approval Matrix', text: 'What you can decide on your own, and what goes to someone else. When a lesson says "escalate", this is who to.' })}
    ${dp.chips}<div id="escRoot">${body()}</div></div>`;
  return {
    html, title: 'Escalation & Approval Matrix', nav: 'escalations', crumbs: [['Escalation Matrix']],
    after: (v) => {
      dp.bind(v);
      const root = $('#escRoot', v);
      const wire = () => { const b = $('[data-esc-edit]', root); if (b) b.addEventListener('click', () => escEditDialog(() => { root.innerHTML = body(); wire(); })); };
      wire();
      escLoad().then(() => { if (root.isConnected) { root.innerHTML = body(); wire(); } }).catch((e) => console.warn('Escalations unavailable:', e));
    }
  };
}

/* Trainer: confirm owners, limits and notes for the group they own. */
function escEditDialog(done) {
  const g = ESC.group; if (!g || !g.mine) return;
  const field = (r, k, label, n, ph) => `<label class="field"><span>${label}</span><input class="input" data-esc="${r.id}" data-k="${k}" maxlength="${n}" value="${esc((ESC.data[r.id] || {})[k] || '')}" placeholder="${esc(ph)}"></label>`;
  openModal({
    title: `Confirm escalations for ${g.name}`,
    body: `<p class="small mb-4">Fill in who really owns each decision at your company. Leave a row blank to keep showing the typical owner as "not confirmed". Don't enter names of people outside your company, phone numbers or passwords: everyone in the group can read this.</p>
      ${escGroups().map((d) => { const rows = ESCALATIONS.filter((r) => r.dept === d.id); return rows.length ? `<h3 class="mt-6 mb-2">${esc(d.short)}</h3>${rows.map((r) => `<fieldset class="card card--pad-sm mb-4"><legend class="small"><strong>${esc(r.situation)}</strong></legend>
        ${field(r, 'owner', 'Who owns it', 120, `Typical: ${r.owner}`)}${r.limit ? field(r, 'limit', 'Approval limit', 80, 'e.g., up to $X without approval') : ''}${field(r, 'note', 'Note for your team (optional)', 300, '')}</fieldset>`).join('')}` : ''; }).join('')}`,
    foot: '<button class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary" id="escSave">Save for the group</button>',
    onOpen: (m, close) => $('#escSave', m).addEventListener('click', async () => {
      const next = {};
      $$('[data-esc]', m).forEach((i) => { const id = i.dataset.esc; next[id] = next[id] || {}; next[id][i.dataset.k] = i.value; });
      Object.values(next).forEach((r) => { r.at = Date.now(); });
      const clean = escSanitize(next);
      const btn = $('#escSave', m); btn.disabled = true;
      const { error } = await CLOUD.client.from('groups').update({ escalations: clean }).eq('id', g.id);
      btn.disabled = false;
      if (error) { toast({ kind: 'error', title: 'Could not save', text: error.message }); return; }
      ESC.data = clean; escWriteCache(); close(); toast({ kind: 'success', title: 'Escalations saved', text: 'Your group now sees the confirmed version.' }); done();
    })
  });
}

/* A pointer at the end of lessons that tell the learner to escalate. */
function escLessonLink(l, t) {
  if (!/escalat/i.test(JSON.stringify(l))) return '';
  const n = ESCALATIONS.filter((r) => r.dept === (t.dept || 'maintenance')).length;
  return `<p class="small muted mt-4">${icon('users', 'icon--sm')} Not sure who to escalate to? <a href="#/escalations">See the Escalation &amp; Approval Matrix</a>${n ? ` (${n} ${esc(deptOf(t).short)} situations)` : ''}.</p>`;
}
