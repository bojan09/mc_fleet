/* ===========================================================================
   DESK TOOL: Call intake → case note (#/tools/intake)
   Safety first, then everything the next person needs, so nobody has to call
   the driver back for a detail. Builds a plain-text case note as you type,
   lists what is still unknown, and shows safety prompts for what was entered.

   Rules the prompts rely on (checked December 2026):
   - 49 CFR 392.22: a CMV stopped on the traveled lane or shoulder turns on
     hazard flashers at once and sets out warning devices within 10 minutes.
   - 49 CFR 172.604: a hazmat shipping paper carries an emergency response
     telephone number.
   Who approves what after hours follows the company chain taught in the
   academy: the after-hours team leader, then the maintenance team leader;
   they may approve with an EFS code. The desk gathers and escalates; it
   does not approve spending.
   =========================================================================== */
const NATO = { A: 'Alfa', B: 'Bravo', C: 'Charlie', D: 'Delta', E: 'Echo', F: 'Foxtrot', G: 'Golf', H: 'Hotel', I: 'India', J: 'Juliett', K: 'Kilo', L: 'Lima', M: 'Mike', N: 'November', O: 'Oscar', P: 'Papa', Q: 'Quebec', R: 'Romeo', S: 'Sierra', T: 'Tango', U: 'Uniform', V: 'Victor', W: 'Whiskey', X: 'X-ray', Y: 'Yankee', Z: 'Zulu' };
const DIGITS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
/* "T-114" → "Tango · dash · One · One · Four" (for reading unit numbers and VINs over the phone). */
function spellPhonetic(text) {
  return [...String(text).toUpperCase()].map((c) => NATO[c] || (/\d/.test(c) ? DIGITS[+c] : c === '-' ? 'dash' : c === '/' ? 'slash' : c === ' ' ? '|' : null))
    .filter(Boolean).join(' · ').replace(/ · \| · /g, '  /  ').replace(/\|/g, '');
}

const INTAKE_LAMPS = [['lamp_amber', 'Amber check-engine'], ['lamp_red', 'Red stop-engine'], ['lamp_air', 'Low air'], ['lamp_temp', 'High coolant temp'], ['lamp_abs', 'ABS'], ['lamp_def', 'DEF / aftertreatment']];
const INTAKE_HAZ = [['haz_fire', 'Smoke or fire'], ['haz_leak', 'Fuel or fluid leak'], ['haz_traffic', 'Blocking or close to traffic']];
const INTAKE_ESC = [['', 'Not escalated'], ['After-hours team leader', 'After-hours team leader'], ['Maintenance team leader', 'Maintenance team leader'], ['Safety', 'Safety'], ['Security', 'Security'], ['Dispatch', 'Dispatch']];

/* Pure: fields → { note, missing, alerts }. Tested by tools/desk-test.mjs. */
function intakeBuild(f, now = new Date()) {
  const v = (k) => String(f[k] == null ? '' : f[k]).trim();
  const yes = (k) => f[k] === true || f[k] === 'yes';
  const missing = []; const alerts = [];
  const need = (ok, label) => { if (!ok) missing.push(label); };

  need(v('injury'), 'Is anyone hurt?');
  need(v('place'), 'Is the vehicle in a safe place?');
  need(v('unit'), 'Truck unit number');
  need(v('location'), 'Exact location (road, direction, mile marker or address)');
  need(v('caller'), 'Who is calling');
  need(v('problem'), 'What happened, in the caller\'s words');
  need(v('moves'), 'Can it move safely?');
  need(v('loaded'), 'Loaded or empty');
  if (v('loadtype') === 'Refrigerated') need(v('reefer_set') && v('reefer_actual'), 'Reefer set point and actual temperature');
  need(v('canwait'), 'Can it wait for working hours?');
  need(v('next_update'), 'Next update time');

  if (v('injury') === 'yes') alerts.push(['critical', 'Someone is hurt', 'Make sure 911 has been called. Then tell your after-hours team leader and safety right away. Don\'t ask anyone to move the vehicle.']);
  if (yes('haz_fire')) alerts.push(['critical', 'Smoke or fire', 'The driver gets away from the vehicle and calls 911. Nobody goes back for the load or belongings.']);
  if (v('loadtype') === 'Hazmat' && (yes('haz_leak') || yes('haz_fire'))) alerts.push(['critical', 'Hazmat involved', 'Keep people away and call 911. The shipping papers list an emergency response phone number (49 CFR 172.604); read it to responders. Tell your team leader and safety now.']);
  if (v('place') === 'lane' || yes('haz_traffic')) alerts.push(['critical', 'In or near traffic', 'If the driver can leave the cab safely, they wait away from traffic. Hazard flashers on now. Call 911 if the truck blocks a lane.']);
  if (['lane', 'shoulder'].includes(v('place')) && !yes('triangles')) alerts.push(['warning', 'Stopped on the road or shoulder', 'Hazard flashers on at once, warning devices out within 10 minutes (49 CFR 392.22). Confirm with the driver and tick "Warning devices out".']);
  if (yes('lamp_red') || yes('lamp_air') || yes('lamp_temp')) alerts.push(['warning', 'Stop-now warning', 'A red stop-engine, low-air or high-temperature warning means stop safely and don\'t keep driving. This usually can\'t wait for working hours.']);
  if (v('loadtype') === 'Refrigerated' && v('reefer_running') === 'no') alerts.push(['warning', 'Reefer not running', 'Cargo can be lost within hours. Escalate to your after-hours team leader now with the set point, actual temperature and delivery time.']);
  if (v('caller') && v('caller') !== 'Dispatch' && v('verified') !== 'yes') alerts.push(['info', 'Caller not verified yet', 'Check the caller against the assigned driver or a known contact before sharing load or location details.']);
  if (v('canwait') === 'no' && !v('escalated')) alerts.push(['warning', 'Can\'t wait: escalate', 'Call your after-hours team leader; if you can\'t reach them, the maintenance team leader. They decide and may approve with an EFS code. Don\'t approve spending yourself.']);
  if (v('canwait') === 'yes') alerts.push(['info', 'Waits for working hours', 'Write the morning handoff: what happened, what was checked, what needs EFS approval, and where the truck is.']);

  const time = now.toLocaleString(undefined, { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false, timeZoneName: 'short' });
  const L = [];
  const line = (label, text) => { if (text) L.push(`${label}: ${text}`); };
  L.push(`CASE NOTE — ${time}`);
  line('Unit', [v('unit') && `Truck ${v('unit')}`, v('trailer') && `trailer ${v('trailer')}`, v('loadno') && `load/trip ${v('loadno')}`].filter(Boolean).join(', '));
  line('Caller', [v('caller'), v('caller_name'), v('verified') === 'yes' ? 'verified against assignment' : v('caller') ? 'NOT verified yet' : '', v('callback') && `callback ${v('callback')}`].filter(Boolean).join(', '));
  line('Location', [v('location'), v('landmark') && `near ${v('landmark')}`, { lane: 'IN A TRAVEL LANE', shoulder: 'on the shoulder', offroad: 'off the road (lot, ramp, yard)' }[v('place')], yes('gps') && 'matches telematics'].filter(Boolean).join(', '));
  const haz = INTAKE_HAZ.filter(([k]) => yes(k)).map(([, l]) => l.toLowerCase());
  line('Safety', [v('injury') === 'yes' ? 'INJURY REPORTED' : v('injury') === 'no' ? 'no injuries' : '', haz.length ? `hazards: ${haz.join(', ')}` : v('injury') ? 'no hazards reported' : '', ['lane', 'shoulder'].includes(v('place')) ? (yes('triangles') ? 'flashers on, warning devices out' : 'warning devices NOT confirmed') : ''].filter(Boolean).join('; '));
  line('Problem', [v('problem') && `"${v('problem')}"`, v('started') && `started ${v('started')}`].filter(Boolean).join(', '));
  const lamps = INTAKE_LAMPS.filter(([k]) => yes(k)).map(([, l]) => l.toLowerCase());
  line('Warning lamps', lamps.join(', ') || (v('problem') ? 'none reported' : ''));
  line('Can move safely', { yes: 'yes', no: 'NO', unsure: 'not sure' }[v('moves')]);
  line('Load', [{ loaded: 'loaded', empty: 'empty' }[v('loaded')], v('loaded') === 'loaded' && v('loadtype') && v('loadtype').toLowerCase(), v('appt') && `delivery appointment ${v('appt')}`].filter(Boolean).join(', '));
  if (v('loadtype') === 'Refrigerated') line('Reefer', [v('reefer_set') && `set ${v('reefer_set')}°F`, v('reefer_actual') && `actual ${v('reefer_actual')}°F`, { yes: 'unit running', no: 'UNIT NOT RUNNING' }[v('reefer_running')]].filter(Boolean).join(', '));
  line('Driver', [v('hos') && `${v('hos')} driving time left`, v('driver_ok') === 'no' ? 'driver needs rest or help' : v('driver_ok') === 'yes' ? 'driver OK' : '', { requested: 'photos requested', received: 'photos received' }[v('photos')]].filter(Boolean).join(', '));
  line('Can it wait', { yes: 'yes, for working hours', no: 'NO', unsure: 'not sure' }[v('canwait')]);
  line('Escalated to', [v('escalated'), v('escalated_at') && `at ${v('escalated_at')}`].filter(Boolean).join(' '));
  line('Actions taken', v('actions'));
  line('Next update', v('next_update'));
  if (missing.length) L.push(`Still unknown: ${missing.join('; ')}`);
  return { note: L.join('\n'), missing, alerts };
}

function intakeHTML() {
  const radio = (name, opts) => `<div class="seg" role="radiogroup">${opts.map(([val, label]) => `<label class="seg__opt"><input type="radio" name="${name}" value="${val}"><span>${label}</span></label>`).join('')}</div>`;
  const yn = (name) => radio(name, [['yes', 'Yes'], ['no', 'No'], ['unsure', 'Not sure']]);
  const box = (name, label) => `<label class="desk-check"><input type="checkbox" name="${name}"><span>${label}</span></label>`;
  const text = (name, label, ph = '', hint = '', max = 120) => `<div class="field"><label for="in-${name}">${label}</label><input class="input" id="in-${name}" name="${name}" maxlength="${max}" autocomplete="off" placeholder="${esc(ph)}">${hint ? `<span class="hint">${hint}</span>` : ''}</div>`;
  const q = (label, inner, hint = '') => deskQ(label, inner, '', hint);
  return `${deskSrHTML()}<div class="desk-alerts-top" data-alerts-top></div>
  <div class="desk-split">
    <form class="desk-form" autocomplete="off" onsubmit="return false">
      <fieldset class="desk-fs desk-fs--safety"><legend>${icon('alert', 'icon--sm')} 1. Safety first</legend>
        ${q('Is anyone hurt?', radio('injury', [['yes', 'Yes'], ['no', 'No']]))}
        ${q('Where is the vehicle?', radio('place', [['lane', 'In a travel lane'], ['shoulder', 'On the shoulder'], ['offroad', 'Off the road']]))}
        <div class="desk-checks">${INTAKE_HAZ.map(([k, l]) => box(k, l)).join('')}${box('triangles', 'Hazard flashers on and warning devices out')}</div>
      </fieldset>
      <fieldset class="desk-fs"><legend>2. Caller and unit</legend>
        <div class="grid grid--2 desk-grid">
          ${q('Who is calling?', `<select class="select" name="caller" aria-label="Who is calling"><option value=""></option><option>Driver</option><option>Shop or vendor</option><option>Dispatch</option><option>Customer or broker</option><option>Police or other</option></select>`)}
          ${text('caller_name', 'Name or driver ID', 'e.g., driver 52', 'Company ID is enough.', 60)}
          ${text('callback', 'Callback number', 'e.g., company phone, or "on file"', 'Work numbers only.', 40)}
          ${q('Caller verified?', radio('verified', [['yes', 'Yes'], ['no', 'Not yet']]), 'Matches the assigned driver or a known contact.')}
          ${text('unit', 'Truck unit', 'e.g., T-114', '', 20)}
          ${text('trailer', 'Trailer', 'e.g., TR-532', '', 20)}
          ${text('loadno', 'Load or trip number', '', '', 30)}
        </div>
        <details class="desk-spell"><summary>Spell it over the phone</summary>
          <div class="field mt-2"><label for="in-spell">Unit number, VIN or code</label><input class="input" id="in-spell" maxlength="40" autocomplete="off" placeholder="e.g., T-114"></div>
          <p class="desk-spell__out num" data-spell aria-live="polite"></p>
        </details>
      </fieldset>
      <fieldset class="desk-fs"><legend>3. Location</legend>
        ${text('location', 'Exact location', 'e.g., I-40 eastbound, mile marker 142', 'Road, direction and mile marker or exit, or a full street address.', 160)}
        ${text('landmark', 'Landmark', 'e.g., past the weigh station', '', 80)}
        <div class="desk-checks">${box('gps', 'Location matches telematics')}</div>
      </fieldset>
      <fieldset class="desk-fs"><legend>4. What happened</legend>
        <div class="field"><label for="in-problem">In the caller's words</label><textarea class="textarea" id="in-problem" name="problem" maxlength="400" rows="3" placeholder="e.g., lost power going uphill, check-engine light came on"></textarea></div>
        ${text('started', 'When did it start?', 'e.g., 20 minutes ago', '', 60)}
        <span class="label">Warning lamps on</span>
        <div class="desk-checks">${INTAKE_LAMPS.map(([k, l]) => box(k, l)).join('')}</div>
        ${q('Can it move safely?', yn('moves'))}
      </fieldset>
      <fieldset class="desk-fs"><legend>5. Load and driver</legend>
        ${q('Loaded or empty?', radio('loaded', [['loaded', 'Loaded'], ['empty', 'Empty']]))}
        <div class="grid grid--2 desk-grid">
          ${q('Load type', `<select class="select" name="loadtype" aria-label="Load type"><option value=""></option><option>Dry</option><option>Refrigerated</option><option>Hazmat</option><option>High value</option><option>Other</option></select>`)}
          ${text('appt', 'Delivery appointment', 'e.g., 08:00 Central, Tue', '', 60)}
        </div>
        <div class="desk-reefer" data-reefer hidden>
          <div class="grid grid--2 desk-grid">${text('reefer_set', 'Reefer set point (°F)', 'e.g., 34', '', 8)}${text('reefer_actual', 'Reefer actual (°F)', 'e.g., 36', '', 8)}</div>
          ${q('Reefer unit running?', radio('reefer_running', [['yes', 'Yes'], ['no', 'No']]))}
        </div>
        <div class="grid grid--2 desk-grid">
          ${text('hos', 'Driving time left', 'e.g., 4 h 10 min', 'From the driver or the ELD.', 30)}
          ${q('Driver OK?', radio('driver_ok', [['yes', 'Yes'], ['no', 'Needs rest or help']]))}
        </div>
        ${q('Photos', radio('photos', [['requested', 'Requested'], ['received', 'Received']]))}
      </fieldset>
      <fieldset class="desk-fs"><legend>6. Decision and next step</legend>
        ${q('After hours: can it wait for working hours?', yn('canwait'), 'Usually can\'t wait: injury, fire, hazmat, in traffic, a stop-now warning, or a reefer load at risk.')}
        <div class="grid grid--2 desk-grid">
          ${q('Escalated to', `<select class="select" name="escalated" aria-label="Escalated to">${INTAKE_ESC.map(([val, l]) => `<option value="${esc(val)}">${l}</option>`).join('')}</select>`)}
          ${text('escalated_at', 'Escalated at', 'e.g., 02:20', '', 20)}
        </div>
        <div class="field"><label for="in-actions">Actions taken</label><textarea class="textarea" id="in-actions" name="actions" maxlength="400" rows="2" placeholder="e.g., told driver to stay off the road; called team leader"></textarea></div>
        ${text('next_update', 'Next update time', 'e.g., 03:00', 'When you or the driver will call again.', 40)}
      </fieldset>
    </form>
    <aside class="desk-out" aria-label="Case note">
      <div data-alerts></div>
      <div class="card card--pad-sm desk-note">
        <div class="row row--between"><h2 class="desk-note__h">Case note</h2><button type="button" class="btn btn--primary btn--sm" data-copy>${icon('clipboard', 'icon--sm')} Copy note</button></div>
        <pre class="desk-note__text" data-note tabindex="0" aria-label="Case note text"></pre>
        <div class="desk-missing" data-missing></div>
      </div>
    </aside>
  </div>`;
}

function intakeMount(root, api) {
  let spoken = new Set(intakeBuild(deskFields(root)).alerts.map(([, t]) => t));
  const render = () => {
    const f = deskFields(root);
    const out = intakeBuild(f);
    $('[data-reefer]', root).hidden = f.loadtype !== 'Refrigerated';
    $('[data-note]', root).textContent = out.note;
    $('[data-missing]', root).innerHTML = out.missing.length
      ? `<p class="small"><strong>Still to ask (${out.missing.length}):</strong></p><ul class="small">${out.missing.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>`
      : `<p class="small desk-missing--done">${icon('check-circle', 'icon--sm')} All key details collected.</p>`;
    const card = ([kind, title, text]) => `<div class="callout callout--${kind === 'critical' ? 'safety' : kind} desk-alert"><span class="callout__icon">${icon(kind === 'info' ? 'info' : 'alert')}</span><div><h4>${esc(title)}</h4><p>${esc(text)}</p></div></div>`;
    // Phones: the note sits below the form, so safety and warning prompts also
    // show above it (info prompts stay beside the note, to keep the form close).
    $('[data-alerts]', root).innerHTML = out.alerts.map(card).join('');
    $('[data-alerts-top]', root).innerHTML = out.alerts.filter(([k]) => k !== 'info').map(card).join('');
    // Screen readers hear a prompt once, when it first appears; safety ones at once.
    const fresh = out.alerts.filter(([, title]) => !spoken.has(title));
    spoken = new Set(out.alerts.map(([, title]) => title));
    const now = fresh.filter(([k]) => k === 'critical'); const later = fresh.filter(([k]) => k !== 'critical');
    if (now.length) deskSay($('[data-say-now]', root), now.map(([, t, x]) => `${t}. ${x}`).join(' '));
    if (later.length) deskSay($('[data-say]', root), later.map(([, t]) => `Prompt: ${t}.`).join(' '));
  };
  root.addEventListener('input', render);
  root.addEventListener('change', render);
  const spell = $('#in-spell', root); const spellOut = $('[data-spell]', root);
  spell.addEventListener('input', () => { spellOut.textContent = spellPhonetic(spell.value); });
  $('[data-copy]', root).addEventListener('click', () => api.copy($('[data-note]', root).textContent));
  render();
}

registerDeskTool({
  id: 'intake', title: 'Call intake and case note', icon: 'clipboard', depts: 'all',
  summary: 'Take a call safety first, collect everything the next person needs, and get a clean case note to paste. Shows what is still missing.',
  html: intakeHTML, mount: intakeMount
});
