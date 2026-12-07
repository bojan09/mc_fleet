/* ===========================================================================
   DESK TOOL: VIN check and carrier lookup (#/tools/vin)
   VIN: 49 CFR 565.15. 17 characters, never I, O or Q. Position 9 is a check
   digit: each letter gets its Table III value, each position its Table IV
   weight, the weighted sum is divided by 11 and the remainder is the check
   digit (10 = X). Position 10 is the model year code, which repeats every 30
   years. The regulation's position-7 rule that picks the cycle applies only to
   passenger cars and light trucks up to 10,000 lb GVWR, so for heavy trucks
   both possible years are shown.
   This tool does not decode make or model: that needs a manufacturer
   database, and a guess would be worse than nothing.

   Carrier: SAFER (safer.fmcsa.dot.gov) is FMCSA's public company snapshot.
   The tool opens its search page and copies the USDOT number; it doesn't
   send anything itself.
   =========================================================================== */
const VIN_VALUES = { A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7, H: 8, J: 1, K: 2, L: 3, M: 4, N: 5, P: 7, R: 9, S: 2, T: 3, U: 4, V: 5, W: 6, X: 7, Y: 8, Z: 9 };
const VIN_WEIGHTS = [8, 7, 6, 5, 4, 3, 2, 10, 0, 9, 8, 7, 6, 5, 4, 3, 2];
const VIN_YEAR_CODES = 'ABCDEFGHJKLMNPRSTVWXY123456789';
const SAFER_URL = 'https://safer.fmcsa.dot.gov/CompanySnapshot.aspx';

/* Pure: text → { vin, length, bad: [{ pos, ch }], check: { given, calc, ok } | null, years: [y1, y2] | null, wmi, serial, problems: [] } */
function vinCheck(text) {
  const vin = String(text || '').toUpperCase().replace(/[\s-]/g, '');
  const problems = [];
  const bad = [];
  [...vin].forEach((ch, i) => { if (!/[0-9A-Z]/.test(ch) || 'IOQ'.includes(ch)) bad.push({ pos: i + 1, ch }); });
  if (bad.length) problems.push(`Not allowed in a VIN: ${bad.map((b) => `"${b.ch}" at position ${b.pos}`).join(', ')}.${bad.some((b) => 'IOQ'.includes(b.ch)) ? ' The letters I, O and Q are never used; it is probably 1 or 0.' : ''}`);
  if (vin.length && vin.length !== 17) problems.push(`A VIN has 17 characters; this has ${vin.length}.`);
  let check = null;
  if (vin.length === 17 && !bad.length) {
    const sum = [...vin].reduce((s, ch, i) => s + (/\d/.test(ch) ? +ch : VIN_VALUES[ch]) * VIN_WEIGHTS[i], 0);
    const r = sum % 11;
    const calc = r === 10 ? 'X' : String(r);
    check = { given: vin[8], calc, ok: vin[8] === calc };
    if (!check.ok) problems.push(`Check digit doesn't match: position 9 is "${vin[8]}", the other characters give "${calc}". One character is probably wrong: read it back again.`);
  }
  let years = null;
  if (vin.length >= 10) {
    const k = VIN_YEAR_CODES.indexOf(vin[9]);
    if (k >= 0) years = [1980 + k, 2010 + k];
    else if (!bad.some((b) => b.pos === 10)) problems.push(`Position 10 "${vin[9]}" is not a model year code.`);
  }
  return { vin, length: vin.length, bad, check, years, wmi: vin.slice(0, 3), serial: vin.length === 17 ? vin.slice(11) : '', problems };
}

/* Pure: USDOT number check: digits only, 1-8 digits. */
function usdotCheck(text) {
  const s = String(text || '').trim().replace(/^USDOT\s*#?\s*/i, '').replace(/^DOT\s*#?\s*/i, '');
  if (!s) return { ok: false, num: '', problem: '' };
  if (!/^\d{1,8}$/.test(s)) return { ok: false, num: s, problem: 'A USDOT number is digits only (up to 8).' };
  return { ok: true, num: s, problem: '' };
}

function vinHTML() {
  return `${deskSrHTML()}<div class="desk-two">
    <section class="card card--pad-sm" aria-labelledby="vin-h">
      <h2 class="desk-note__h" id="vin-h">${icon('truck', 'icon--sm')} VIN check</h2>
      <p class="small muted">Catches a wrong character while the caller is still on the phone. Spaces and dashes are ignored.</p>
      <div class="field"><label for="vin-in">VIN (17 characters)</label><input class="input num vin-in" id="vin-in" name="vin" maxlength="24" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="e.g., 1M8GDM9AXKP042788"></div>
      <div data-vin-out></div>
    </section>
    <section class="card card--pad-sm" aria-labelledby="dot-h">
      <h2 class="desk-note__h" id="dot-h">${icon('shield', 'icon--sm')} Carrier lookup (FMCSA SAFER)</h2>
      <p class="small muted">SAFER is FMCSA's free public company snapshot: legal name, operating status, authority and inspection summary.</p>
      <div class="field"><label for="dot-in">USDOT number</label><input class="input num" id="dot-in" name="usdot" maxlength="20" inputmode="numeric" autocomplete="off" placeholder="e.g., 1234567"></div>
      <div data-dot-out></div>
      <p class="small muted">Opens the SAFER search page in a new tab. Choose USDOT Number, paste the number and search. Nothing is sent from this app.</p>
    </section>
  </div>`;
}

function vinMount(root, api) {
  const render = () => {
    const r = vinCheck($('#vin-in', root).value);
    const out = $('[data-vin-out]', root);
    if (!r.length) out.innerHTML = '';
    else {
      const ok = r.length === 17 && !r.problems.length;
      const chars = [...r.vin].map((ch, i) => `<span class="vin-ch${r.bad.some((b) => b.pos === i + 1) ? ' is-bad' : ''}${i === 8 ? ' is-check' : ''}${i === 9 ? ' is-year' : ''}" title="Position ${i + 1}">${esc(ch)}</span>`).join('');
      out.innerHTML = `<div class="vin-chars num" aria-hidden="true">${chars}</div>
        ${r.length >= 9 ? `<p class="small muted vin-legend"><span class="vin-ch is-check">9</span> check digit <span class="vin-ch is-year">10</span> model year${r.bad.length ? ' <span class="vin-ch is-bad">!</span> not allowed' : ''}</p>` : ''}
        ${ok ? `<div class="callout callout--tip desk-alert"><span class="callout__icon">${icon('check-circle')}</span><div><h4>Valid VIN</h4><p>The check digit matches. That proves it was read correctly, not which truck it belongs to: compare it with the unit record.</p></div></div>`
          : r.problems.map((p) => `<div class="callout callout--warning desk-alert"><span class="callout__icon">${icon('alert')}</span><div><p>${esc(p)}</p></div></div>`).join('')}
        <dl class="vin-facts small">
          ${r.wmi.length === 3 ? `<dt>Manufacturer code (1–3)</dt><dd class="num">${esc(r.wmi)}</dd>` : ''}
          ${r.check ? `<dt>Check digit (9)</dt><dd class="num">${esc(r.check.given)}${r.check.ok ? '' : ` → should be ${esc(r.check.calc)}`}</dd>` : ''}
          ${r.years ? `<dt>Model year (10)</dt><dd>${r.years[0]} or ${r.years[1]} <span class="muted">(the code repeats every 30 years; the age of the truck tells which)</span></dd>` : ''}
          ${r.serial ? `<dt>Serial (12–17)</dt><dd class="num">${esc(r.serial)}</dd>` : ''}
        </dl>
        <p class="small"><strong>Read it back:</strong> <span class="num">${esc(spellPhonetic(r.vin))}</span></p>`;
    }
    deskSay($('[data-say]', root), !r.length ? '' : r.length === 17 && !r.problems.length ? 'Valid VIN.' : r.length === 17 || r.bad.length ? r.problems[0] : '');
    const d = usdotCheck($('#dot-in', root).value);
    $('[data-dot-out]', root).innerHTML = d.problem
      ? `<div class="callout callout--warning desk-alert"><span class="callout__icon">${icon('alert')}</span><div><p>${esc(d.problem)}</p></div></div>`
      : `<div class="row row--wrap dot-actions"><button type="button" class="btn btn--primary btn--sm" data-dot-open${d.ok ? '' : ' disabled'}>${icon('external', 'icon--sm')} Copy number and open SAFER</button></div>`;
    const btn = $('[data-dot-open]', root);
    if (btn) btn.addEventListener('click', async () => {
      // Open first (still inside the click, so pop-up blockers allow it), then copy.
      window.open(SAFER_URL, '_blank', 'noopener');
      await api.copy(d.num);
    });
  };
  root.addEventListener('input', () => { render(); api.save(); });
  render();
}

registerDeskTool({
  id: 'vin', title: 'VIN check and carrier lookup', icon: 'truck', depts: 'all', ownSave: true,
  summary: 'Check a VIN for typos with its check digit, see the model year and spell it back. Look up a carrier on FMCSA SAFER by USDOT number.',
  html: vinHTML, mount: vinMount
});
