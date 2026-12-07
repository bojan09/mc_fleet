/* ===========================================================================
   DESK TOOL: Message builder (#/tools/messages)
   Four plain-text messages a desk sends every shift, built from the same
   facts: a dispatch update, an escalation to the team leader, the morning
   handoff and a short leadership update. "Fill from call intake" copies the
   matching fields from the intake draft (same field names) into empty fields
   only, so nothing typed here is overwritten.

   The escalation carries what the team leader needs to decide, including an
   EFS request (vendor, service, estimate). The EFS code itself is never typed
   here: it is a payment credential (see DESK_PRIVACY).
   =========================================================================== */
const MSG_KINDS = [
  ['dispatch', 'Dispatch update', 'Status, location and new ETA for dispatch.'],
  ['escalation', 'Escalation', 'Ask the team leader for a decision or an EFS approval.'],
  ['handoff', 'Morning handoff', 'What waits for working hours, and who picks it up.'],
  ['leadership', 'Leadership update', 'A short summary of one incident.']
];
/* Fields this tool shares with the call intake (same names). */
const MSG_FROM_INTAKE = ['unit', 'trailer', 'loadno', 'location', 'problem', 'moves', 'loadtype', 'appt', 'reefer_set', 'reefer_actual', 'reefer_running', 'canwait', 'escalated', 'actions', 'next_update'];

/* Pure: (kind, fields) → { subject, text, missing }. Tested by tools/desk-test.mjs. */
function msgBuild(kind, f, now = new Date()) {
  const v = (k) => String(f[k] == null ? '' : f[k]).trim();
  const missing = [];
  const need = (ok, label) => { if (!ok) missing.push(label); };
  const time = now.toLocaleString(undefined, { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false, timeZoneName: 'short' });
  const L = [];
  const line = (label, text) => { if (text) L.push(`${label}: ${text}`); };
  const unitTxt = [v('unit') && `Truck ${v('unit')}`, v('trailer') && `trailer ${v('trailer')}`, v('loadno') && `load/trip ${v('loadno')}`].filter(Boolean).join(', ');
  const moves = { yes: 'yes', no: 'NO', unsure: 'not sure' }[v('moves')];
  const loadTxt = [v('loadtype') && v('loadtype').toLowerCase(), v('appt') && `delivery appointment ${v('appt')}`].filter(Boolean).join(', ');
  const reefer = v('loadtype') === 'Refrigerated' ? [v('reefer_set') && `set ${v('reefer_set')}°F`, v('reefer_actual') && `actual ${v('reefer_actual')}°F`, { yes: 'unit running', no: 'UNIT NOT RUNNING' }[v('reefer_running')]].filter(Boolean).join(', ') : '';
  const repair = [v('vendor'), v('service'), v('amount') && `estimate ${v('amount')}`, v('vendor_eta') && `vendor ETA ${v('vendor_eta')}`].filter(Boolean).join(', ');
  const efs = v('approval') === 'yes';
  const urgent = v('canwait') === 'no';
  const short = v('unit') ? `Unit ${v('unit')}` : 'Unit ?';
  const where = v('location') ? ` at ${v('location')}` : '';

  need(v('unit'), 'Truck unit number');
  need(v('location'), 'Location');
  need(v('problem'), 'What happened');
  let subject = '';
  if (kind === 'escalation') {
    need(v('decision'), 'Decision you need');
    need(v('why_now'), 'Why it can\'t wait');
    if (efs) { need(v('vendor'), 'Vendor'); need(v('service'), 'Service needed'); need(v('amount'), 'Estimate amount'); }
    need(v('next_update'), 'Next update time');
    subject = `${urgent ? 'URGENT: ' : ''}Decision needed: ${short}${efs ? ', EFS approval' : ''}`;
    L.push(`${urgent ? 'URGENT ' : ''}ESCALATION — decision needed — ${time}`);
    line('Decision needed', v('decision'));
    line('Why it can\'t wait', v('why_now'));
    line('Unit', unitTxt); line('Location', v('location')); line('Problem', v('problem'));
    line('Can move safely', moves); line('Load', loadTxt); line('Reefer', reefer);
    if (efs) line('EFS approval requested', repair || 'details below');
    else line('Repair option', repair);
    line('Done so far', v('actions'));
    line('Next update', v('next_update'));
  } else if (kind === 'handoff') {
    need(v('waiting'), 'What it waits for');
    need(v('owner'), 'Who picks it up');
    if (efs) { need(v('vendor'), 'Vendor'); need(v('amount'), 'Estimate amount'); }
    subject = `Morning handoff: ${short}`;
    L.push(`MORNING HANDOFF — ${time}`);
    line('Unit', unitTxt); line('Location', v('location')); line('Problem', v('problem'));
    line('Can move safely', moves); line('Load', loadTxt); line('Reefer', reefer);
    line('Overnight', v('actions'));
    line('Waiting for', v('waiting'));
    if (efs) line('Needs EFS approval', repair);
    else line('Repair option', repair);
    line('Escalated to', v('escalated'));
    line('Picks it up', v('owner'));
    line('Status now', v('status'));
  } else if (kind === 'leadership') {
    need(v('impact'), 'Impact');
    need(v('status'), 'Status now');
    subject = `Incident: ${short}${where}`;
    L.push(`INCIDENT SUMMARY — ${time}`);
    line('What', [unitTxt, v('problem')].filter(Boolean).join(': '));
    line('Where', v('location'));
    line('Impact', v('impact'));
    line('Status', v('status'));
    line('Escalated to', v('escalated'));
    line('Next update', v('next_update'));
  } else {
    need(v('status'), 'Status now');
    need(v('next_update'), 'Next update time');
    subject = `${short} update${where}`;
    L.push(`DISPATCH UPDATE — ${time}`);
    line('Unit', unitTxt); line('Location', v('location'));
    line('Status', v('status')); line('Problem', v('problem'));
    line('Can move safely', moves); line('Load', loadTxt); line('Reefer', reefer);
    line('Delivery', v('eta'));
    line('Repair', repair);
    line('Next update', v('next_update'));
  }
  // Missing fields show beside the form, not in the message that gets sent.
  return { subject, text: L.join('\n'), missing };
}

/* Copies intake fields into empty fields of this form. Returns how many were filled. */
function msgFillFromIntake(fields, intake) {
  let n = 0;
  MSG_FROM_INTAKE.forEach((k) => {
    const val = intake[k];
    if (val == null || val === '' || val === false) return;
    if (fields[k] != null && String(fields[k]).trim() !== '') return;
    fields[k] = val; n++;
  });
  return n;
}

function msgHTML() {
  const radio = (name, opts) => `<div class="seg" role="radiogroup">${opts.map(([val, label]) => `<label class="seg__opt"><input type="radio" name="${name}" value="${val}"><span>${label}</span></label>`).join('')}</div>`;
  const text = (name, label, ph = '', hint = '', max = 120, show = '') => `<div class="field"${show ? ` data-show="${show}"` : ''}><label for="ms-${name}">${label}</label><input class="input" id="ms-${name}" name="${name}" maxlength="${max}" autocomplete="off" placeholder="${esc(ph)}">${hint ? `<span class="hint">${hint}</span>` : ''}</div>`;
  const area = (name, label, ph = '', show = '') => `<div class="field"${show ? ` data-show="${show}"` : ''}><label for="ms-${name}">${label}</label><textarea class="textarea" id="ms-${name}" name="${name}" maxlength="400" rows="2" placeholder="${esc(ph)}"></textarea></div>`;
  const q = (label, inner, show = '', hint = '') => `<div class="field"${show ? ` data-show="${show}"` : ''}><span class="label">${label}</span>${inner}${hint ? `<span class="hint">${hint}</span>` : ''}</div>`;
  return `<div class="desk-split">
    <form class="desk-form" autocomplete="off" onsubmit="return false">
      <fieldset class="desk-fs"><legend>1. Message</legend>
        ${q('What are you sending?', radio('kind', MSG_KINDS.map(([k, l]) => [k, l])))}
        <p class="small muted" data-kind-hint></p>
        <div data-intake-row hidden><button type="button" class="btn btn--ghost btn--sm" data-fill>${icon('clipboard', 'icon--sm')} Fill from call intake</button> <span class="small muted">Fills empty fields only.</span></div>
      </fieldset>
      <fieldset class="desk-fs"><legend>2. Unit and situation</legend>
        <div class="grid grid--2 desk-grid">
          ${text('unit', 'Truck unit', 'e.g., T-114', '', 20)}
          ${text('trailer', 'Trailer', 'e.g., TR-532', '', 20)}
          ${text('loadno', 'Load or trip number', '', '', 30)}
          ${q('Can it move safely?', radio('moves', [['yes', 'Yes'], ['no', 'No'], ['unsure', 'Not sure']]))}
        </div>
        ${text('location', 'Location', 'e.g., I-40 eastbound, mile marker 142', '', 160)}
        ${area('problem', 'What happened', 'e.g., lost power uphill, amber check-engine light')}
        ${text('status', 'Status now', 'e.g., waiting for road service', '', 160, 'dispatch handoff leadership')}
      </fieldset>
      <fieldset class="desk-fs"><legend>3. Load</legend>
        <div class="grid grid--2 desk-grid">
          ${q('Load type', `<select class="select" name="loadtype" aria-label="Load type"><option value=""></option><option>Dry</option><option>Refrigerated</option><option>Hazmat</option><option>High value</option><option>Other</option></select>`)}
          ${text('appt', 'Delivery appointment', 'e.g., 08:00 Central, Tue', '', 60)}
        </div>
        <div data-reefer hidden><div class="grid grid--2 desk-grid">${text('reefer_set', 'Reefer set point (°F)', 'e.g., 34', '', 8)}${text('reefer_actual', 'Reefer actual (°F)', 'e.g., 36', '', 8)}</div>
          ${q('Reefer unit running?', radio('reefer_running', [['yes', 'Yes'], ['no', 'No']]))}</div>
        ${text('eta', 'Delivery impact', 'e.g., new ETA 11:00 Central, customer not told yet', '', 120, 'dispatch')}
        ${text('impact', 'Impact', 'e.g., load 3 hours late; no injuries', 'Safety, cargo, customer, cost.', 160, 'leadership')}
      </fieldset>
      <fieldset class="desk-fs" data-show="dispatch escalation handoff"><legend>4. Repair and approval</legend>
        ${q('Needs spending approval (EFS)?', radio('approval', [['yes', 'Yes'], ['no', 'No']]), 'escalation handoff', 'Type the request, never the EFS code.')}
        <div class="grid grid--2 desk-grid">
          ${text('vendor', 'Vendor', 'e.g., road service company name', '', 80)}
          ${text('service', 'Service needed', 'e.g., road call, tow, tire', '', 80)}
          ${text('amount', 'Estimate', 'e.g., $450', 'From the vendor, in writing if you can.', 30)}
          ${text('vendor_eta', 'Vendor ETA', 'e.g., 90 minutes', '', 40)}
        </div>
      </fieldset>
      <fieldset class="desk-fs"><legend>5. Decision and next step</legend>
        ${area('decision', 'Decision you need', 'e.g., approve road service, or wait until 07:00', 'escalation')}
        ${area('why_now', 'Why it can\'t wait', 'e.g., reefer down, load at 41°F and rising', 'escalation')}
        ${q('Can it wait for working hours?', radio('canwait', [['yes', 'Yes'], ['no', 'No'], ['unsure', 'Not sure']]), 'escalation handoff')}
        ${text('waiting', 'Waits for', 'e.g., shop opening at 07:00, EFS approval', '', 160, 'handoff')}
        ${text('owner', 'Who picks it up', 'e.g., day maintenance coordinator', 'A role or team, not a personal phone.', 80, 'handoff')}
        <div class="field" data-show="handoff leadership"><label for="ms-escalated">Escalated to</label><select class="select" id="ms-escalated" name="escalated">${INTAKE_ESC.map(([val, l]) => `<option value="${esc(val)}">${l}</option>`).join('')}</select></div>
        ${area('actions', 'Done so far', 'e.g., driver safe off the road; called road service', 'escalation handoff')}
        ${text('next_update', 'Next update time', 'e.g., 03:00', '', 40, 'dispatch escalation leadership')}
      </fieldset>
    </form>
    <aside class="desk-out" aria-label="Message">
      <div class="card card--pad-sm desk-note">
        <div class="row row--between"><h2 class="desk-note__h">Subject</h2><button type="button" class="btn btn--ghost btn--sm" data-copy-subject>${icon('clipboard', 'icon--sm')} Copy</button></div>
        <p class="desk-msg__subject" data-subject></p>
        <div class="row row--between mt-2"><h2 class="desk-note__h">Message</h2><button type="button" class="btn btn--primary btn--sm" data-copy>${icon('clipboard', 'icon--sm')} Copy message</button></div>
        <pre class="desk-note__text" data-note tabindex="0" aria-label="Message text"></pre>
        <div class="desk-missing" data-missing aria-live="polite"></div>
      </div>
    </aside>
  </div>`;
}

function msgMount(root, api) {
  const kindOf = (f) => (MSG_KINDS.some(([k]) => k === f.kind) ? f.kind : 'dispatch');
  if (!$('input[name="kind"]:checked', root)) $('input[name="kind"][value="dispatch"]', root).checked = true;
  const render = () => {
    const f = deskFields(root);
    const kind = kindOf(f);
    $$('[data-show]', root).forEach((el) => { el.hidden = !el.dataset.show.split(' ').includes(kind); });
    $('[data-reefer]', root).hidden = f.loadtype !== 'Refrigerated';
    $('[data-kind-hint]', root).textContent = MSG_KINDS.find(([k]) => k === kind)[2];
    const out = msgBuild(kind, f);
    $('[data-subject]', root).textContent = out.subject;
    $('[data-note]', root).textContent = out.text;
    $('[data-missing]', root).innerHTML = out.missing.length
      ? `<p class="small"><strong>Still to fill (${out.missing.length}):</strong></p><ul class="small">${out.missing.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>`
      : `<p class="small desk-missing--done">${icon('check-circle', 'icon--sm')} Ready to send.</p>`;
    const intake = deskDraft('intake');
    $('[data-intake-row]', root).hidden = !MSG_FROM_INTAKE.some((k) => intake[k] != null && intake[k] !== '' && intake[k] !== false);
  };
  root.addEventListener('input', render);
  root.addEventListener('change', render);
  $('[data-fill]', root).addEventListener('click', () => {
    const f = deskFields(root);
    const n = msgFillFromIntake(f, deskDraft('intake'));
    deskFill(root, f); api.save(f); render();
    toast(n ? { kind: 'success', title: `Filled ${n} field${n === 1 ? '' : 's'}`, text: 'Check them before you send.', timeout: 2500 }
      : { kind: 'info', title: 'Nothing to fill', text: 'Those fields already have text, or the intake is empty.', timeout: 2500 });
  });
  $('[data-copy]', root).addEventListener('click', () => api.copy($('[data-note]', root).textContent));
  $('[data-copy-subject]', root).addEventListener('click', () => api.copy($('[data-subject]', root).textContent));
  render();
}

registerDeskTool({
  id: 'messages', title: 'Message builder', icon: 'message', depts: 'all',
  summary: 'Dispatch update, escalation to the team leader, morning handoff or leadership update, ready to paste. Can start from your call intake.',
  html: msgHTML, mount: msgMount
});
