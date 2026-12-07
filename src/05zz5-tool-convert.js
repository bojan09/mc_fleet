/* ===========================================================================
   DESK TOOL: Unit converter and US time zones (#/tools/convert)
   Converter: exact factors (NIST SP 811 / international definitions):
     1 US gallon = 3.785411784 L, 1 mile = 1.609344 km, 1 lb = 0.45359237 kg,
     1 ft = 0.3048 m, 1 psi = 6.894757 kPa = 0.06894757 bar, °C = (°F − 32) × 5/9.
   Time zones: the browser's own time zone database (Intl), so daylight saving
   dates come from the device, not from rules written here. A wall time that
   doesn't exist (clocks jump forward) or happens twice (clocks fall back) is
   flagged instead of silently guessed.
   =========================================================================== */
const CONV_ROWS = [
  // id, left unit, right unit, left→right, right→left, decimals
  ['temp', '°F', '°C', (x) => (x - 32) * 5 / 9, (x) => x * 9 / 5 + 32, 1, 'Reefer set points and readings'],
  ['bar', 'psi', 'bar', (x) => x * 0.0689475729, (x) => x / 0.0689475729, 2, 'Tire and air pressure'],
  ['kpa', 'psi', 'kPa', (x) => x * 6.894757293, (x) => x / 6.894757293, 1, 'Tire pressure on metric gauges'],
  ['gal', 'US gal', 'L', (x) => x * 3.785411784, (x) => x / 3.785411784, 1, 'Fuel and DEF'],
  ['mi', 'mi', 'km', (x) => x * 1.609344, (x) => x / 1.609344, 1, 'Distance'],
  ['mph', 'mph', 'km/h', (x) => x * 1.609344, (x) => x / 1.609344, 0, 'Speed'],
  ['lb', 'lb', 'kg', (x) => x * 0.45359237, (x) => x / 0.45359237, 0, 'Weight'],
  ['ft', 'ft', 'm', (x) => x * 0.3048, (x) => x / 0.3048, 2, 'Height and length (13 ft 6 in = 13.5 ft)']
];
const CONV_MAP = new Map(CONV_ROWS.map((r) => [r[0], r]));
/* Pure: convert(id, 'a'|'b', text) → formatted other side, or '' when the input isn't a number. */
function convert(id, from, text) {
  const r = CONV_MAP.get(id); if (!r) return '';
  const s = String(text).trim().replace(',', '.');
  if (!/^-?\d*\.?\d+$/.test(s)) return '';
  const out = (from === 'a' ? r[3] : r[4])(parseFloat(s));
  return String(Number(out.toFixed(r[5])));
}

const TZ_ZONES = [
  ['America/New_York', 'Eastern'], ['America/Chicago', 'Central'], ['America/Denver', 'Mountain'],
  ['America/Phoenix', 'Arizona (no DST)'], ['America/Los_Angeles', 'Pacific'],
  ['America/Anchorage', 'Alaska'], ['Pacific/Honolulu', 'Hawaii (no DST)']
];
/* Offset of a zone from UTC at instant ms, in ms (e.g. Central in winter = −6 h). */
function tzOffset(ms, zone) {
  const p = {};
  new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' })
    .formatToParts(new Date(ms)).forEach(({ type, value }) => { p[type] = value; });
  return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second) - Math.floor(ms / 1000) * 1000;
}
/* Pure: wall time in a zone → { ms, gap, twice }. gap: that time doesn't exist
   (spring forward; ms is the moment an hour later). twice: it happens twice
   (fall back; ms is the first one). */
function tzWallToUtc(y, mo, d, h, mi, zone) {
  const wall = Date.UTC(y, mo - 1, d, h, mi);
  const offs = [...new Set([tzOffset(wall - 864e5 / 2, zone), tzOffset(wall + 864e5 / 2, zone)])];
  const hits = offs.map((o) => wall - o).filter((ms) => tzOffset(ms, zone) === wall - ms).sort((a, b) => a - b);
  if (hits.length) return { ms: hits[0], gap: false, twice: hits.length > 1 };
  return { ms: wall - Math.min(...offs), gap: true, twice: false };
}
/* Pure: instant → "Tue, Dec 8, 03:30 EST" in a zone, plus its date key (YYYY-MM-DD). */
function tzFormat(ms, zone) {
  const f = new Intl.DateTimeFormat('en-US', { timeZone: zone, weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZoneName: 'short' });
  const k = new Intl.DateTimeFormat('en-CA', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' });
  return { text: f.format(new Date(ms)), day: k.format(new Date(ms)) };
}
/* Pure: { date: 'YYYY-MM-DD', time: 'HH:MM', zone } → rows for every US zone. */
function tzTable(date, time, zone) {
  const dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date || ''); const tm = /^(\d{1,2}):(\d{2})$/.exec(time || '');
  if (!dm || !tm || !TZ_ZONES.some(([z]) => z === zone)) return null;
  const r = tzWallToUtc(+dm[1], +dm[2], +dm[3], +tm[1], +tm[2], zone);
  const rows = TZ_ZONES.map(([z, label]) => {
    const t = tzFormat(r.ms, z);
    const rel = t.day < date ? 'previous day' : t.day > date ? 'next day' : '';
    return { zone: z, label, text: t.text, rel, from: z === zone };
  });
  return { rows, gap: r.gap, twice: r.twice };
}

function convHTML() {
  const zoneOpts = TZ_ZONES.map(([z, l]) => `<option value="${z}">${l}</option>`).join('');
  return `<div class="desk-two">
    <section class="card card--pad-sm" aria-labelledby="conv-h">
      <h2 class="desk-note__h" id="conv-h">${icon('calc', 'icon--sm')} Unit converter</h2>
      <p class="small muted">Type on either side.</p>
      <div class="conv-list">${CONV_ROWS.map(([id, a, b, , , , hint]) => `<div class="conv-row">
        <span class="conv-row__hint small muted">${esc(hint)}</span>
        <label class="conv-in"><input class="input num" inputmode="decimal" name="c_${id}_a" data-conv="${id}" data-side="a" maxlength="12" autocomplete="off" aria-label="${esc(a)}"><span>${esc(a)}</span></label>
        <span class="conv-row__eq" aria-hidden="true">=</span>
        <label class="conv-in"><input class="input num" inputmode="decimal" name="c_${id}_b" data-conv="${id}" data-side="b" maxlength="12" autocomplete="off" aria-label="${esc(b)}"><span>${esc(b)}</span></label>
      </div>`).join('')}</div>
    </section>
    <section class="card card--pad-sm" aria-labelledby="tz-h">
      <h2 class="desk-note__h" id="tz-h">${icon('clock', 'icon--sm')} US time zones</h2>
      <p class="small muted">Daylight saving dates come from this device's time zone data.</p>
      <div class="grid grid--2 desk-grid">
        <div class="field"><label for="tz-date">Date</label><input class="input" type="date" id="tz-date" name="tz_date"></div>
        <div class="field"><label for="tz-time">Time</label><input class="input" type="time" id="tz-time" name="tz_time"></div>
      </div>
      <div class="row row--wrap tz-from">
        <div class="field"><label for="tz-from">In time zone</label><select class="select" id="tz-from" name="tz_from">${zoneOpts}</select></div>
        <button type="button" class="btn btn--ghost btn--sm" data-tz-now>${icon('clock', 'icon--sm')} Now</button>
      </div>
      <div data-tz-warn aria-live="polite"></div>
      <table class="tz-table"><tbody data-tz-out></tbody></table>
    </section>
  </div>`;
}

function convMount(root, api) {
  const fillOther = (inp) => {
    const other = $(`[data-conv="${inp.dataset.conv}"][data-side="${inp.dataset.side === 'a' ? 'b' : 'a'}"]`, root);
    other.value = convert(inp.dataset.conv, inp.dataset.side, inp.value);
  };
  const renderTz = () => {
    const t = tzTable($('#tz-date', root).value, $('#tz-time', root).value, $('#tz-from', root).value);
    const warn = $('[data-tz-warn]', root);
    const html = !t ? '' : t.gap
      ? `<div class="callout callout--warning desk-alert"><span class="callout__icon">${icon('alert')}</span><div><p>That time doesn't exist in this zone: clocks jump forward an hour that night. Shown as one hour later.</p></div></div>`
      : t.twice ? `<div class="callout callout--info desk-alert"><span class="callout__icon">${icon('info')}</span><div><p>That time happens twice in this zone: clocks fall back an hour that night. Shown for the first time; say which one you mean.</p></div></div>` : '';
    if (warn.innerHTML !== html) warn.innerHTML = html;
    $('[data-tz-out]', root).innerHTML = !t ? '<tr><td class="small muted">Pick a date and time.</td></tr>'
      : t.rows.map((r) => `<tr${r.from ? ' class="is-from"' : ''}><th scope="row">${esc(r.label)}</th><td class="num">${esc(r.text)}${r.rel ? ` <span class="badge">${r.rel}</span>` : ''}</td></tr>`).join('');
  };
  const setNow = () => {
    const zone = $('#tz-from', root).value;
    const k = tzFormat(Date.now(), zone).day;
    const hm = new Intl.DateTimeFormat('en-US', { timeZone: zone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date());
    $('#tz-date', root).value = k; $('#tz-time', root).value = hm;
  };
  // First visit: the device's zone if it is a US zone, else Central; time = now.
  if (!api.draft.tz_from) {
    let dev = ''; try { dev = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { dev = ''; }
    $('#tz-from', root).value = TZ_ZONES.some(([z]) => z === dev) ? dev : 'America/Chicago';
  }
  if (!$('#tz-date', root).value || !$('#tz-time', root).value) setNow();
  // Restored drafts: recompute the right side from the left one.
  $$('[data-conv][data-side="a"]', root).forEach((inp) => { if (inp.value) fillOther(inp); });
  root.addEventListener('input', (e) => {
    if (e.target.dataset && e.target.dataset.conv) fillOther(e.target);
    renderTz(); api.save();
  });
  root.addEventListener('change', () => { renderTz(); api.save(); });
  $('[data-tz-now]', root).addEventListener('click', () => { setNow(); renderTz(); api.save(); });
  renderTz();
}

registerDeskTool({
  id: 'convert', title: 'Unit converter and time zones', icon: 'calc', depts: 'all', ownSave: true,
  summary: 'Temperature, pressure, fuel, distance, speed, weight and height, both ways. Convert a time between US time zones, daylight saving included.',
  html: convHTML, mount: convMount
});
