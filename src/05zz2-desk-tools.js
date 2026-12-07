/* ===========================================================================
   DESK TOOLS — job aids for live work, for every department (#/tools).
   Unlike the Practice Lab, these are meant to be used during a real call or
   shift: they build notes and messages, convert units and check numbers.

   Privacy (the same rule for every tool):
   - What is typed stays in this browser: localStorage "mca.tools", never in
     the synced progress, the export or any upload.
   - Drafts are cleared after DESK_DRAFT_DAYS, or at once with Clear.
   - Every tool shows the notice: no personal driver data, passwords or
     payment codes (EFS codes included).

   A tool registers itself with registerDeskTool({ id, title, icon, depts,
   summary, html(draft), mount(root, api) }). depts lists department ids, or
   'all'. mount gets an api: { draft, save(fields), clear(), copy(text) }.
   The page and its nav link stay hidden until at least one tool exists.
   =========================================================================== */
const DESK_TOOLS = [];
const DESK_TOOL_MAP = new Map();
const DESK_KEY = 'mca.tools';
const DESK_DRAFT_DAYS = 7;
function registerDeskTool(t) {
  if (DESK_TOOL_MAP.has(t.id)) throw new Error(`desk tool ${t.id} registered twice`);
  DESK_TOOLS.push(t); DESK_TOOL_MAP.set(t.id, t);
}
const deskToolDepts = (t) => (t.depts === 'all' ? DEPARTMENTS.map((d) => d.id) : t.depts);

/* ---------- Drafts: this browser only, expire after DESK_DRAFT_DAYS ---------- */
function deskDrafts() {
  let all = {};
  try { all = JSON.parse(localStorage.getItem(DESK_KEY) || '{}') || {}; } catch (e) { all = {}; }
  const cutoff = Date.now() - DESK_DRAFT_DAYS * DAY_MS;
  let dropped = false;
  Object.keys(all).forEach((id) => { if (!all[id] || !(all[id].at > cutoff)) { delete all[id]; dropped = true; } });
  if (dropped) deskDraftsWrite(all);
  return all;
}
function deskDraftsWrite(all) {
  try { if (Object.keys(all).length) localStorage.setItem(DESK_KEY, JSON.stringify(all)); else localStorage.removeItem(DESK_KEY); } catch (e) { /* storage blocked: the tool still works, nothing is kept */ }
}
function deskDraft(id) { const d = deskDrafts()[id]; return d ? d.fields : {}; }
function deskDraftSave(id, fields) {
  const all = deskDrafts();
  const empty = !Object.values(fields).some((v) => v !== '' && v !== false && v != null);
  if (empty) delete all[id]; else all[id] = { at: Date.now(), fields };
  deskDraftsWrite(all);
}
function deskDraftClear(id) { const all = deskDrafts(); delete all[id]; deskDraftsWrite(all); }
function deskDraftsClearAll() { try { localStorage.removeItem(DESK_KEY); } catch (e) { /* storage blocked */ } }

/* ---------- Copy to the clipboard, with a fallback for older browsers ---------- */
async function deskCopy(text) {
  let ok = false;
  try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); ok = true; } } catch (e) { ok = false; }
  if (!ok) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
  }
  toast(ok ? { kind: 'success', title: 'Copied', text: 'Paste it into your case, email or chat.', icon: 'check-circle', timeout: 2500 }
    : { kind: 'warning', title: 'Couldn\'t copy', text: 'Select the text and copy it yourself.' });
  return ok;
}

/* Screen readers: speak a short line only when it changes (not on every
   keystroke). The regions are visually hidden; the page shows the full text. */
function deskSay(el, text) { if (el && el.textContent !== text) el.textContent = text; }
const deskSrHTML = () => '<div class="sr-only" role="status" aria-live="polite" data-say></div><div class="sr-only" aria-live="assertive" data-say-now></div>';
let deskLabelSeq = 0;
/* Field with a visible question; radio groups inside get it as their name. */
function deskQ(label, inner, attrs = '', hint = '') {
  const id = `dq-${++deskLabelSeq}`;
  return `<div class="field"${attrs}><span class="label" id="${id}">${label}</span>${inner.replace('role="radiogroup"', `role="radiogroup" aria-labelledby="${id}"`)}${hint ? `<span class="hint">${hint}</span>` : ''}</div>`;
}

/* Form fields with a name attribute are saved as you type and restored. */
function deskFields(root) {
  const out = {};
  $$('[name]', root).forEach((el) => {
    if (el.type === 'checkbox') out[el.name] = el.checked;
    else if (el.type === 'radio') { if (el.checked) out[el.name] = el.value; else if (!(el.name in out)) out[el.name] = ''; }
    else out[el.name] = el.value;
  });
  return out;
}
function deskFill(root, fields) {
  $$('[name]', root).forEach((el) => {
    if (!(el.name in fields)) return;
    const v = fields[el.name];
    if (el.type === 'checkbox') el.checked = !!v;
    else if (el.type === 'radio') el.checked = el.value === v;
    else el.value = v;
  });
}

const DESK_PRIVACY = 'Stays on this device only and is cleared after 7 days, or now with Clear. Use unit and case numbers. Don\'t type drivers\' personal details (home address, personal phone, license number), passwords or payment codes, including EFS codes.';
const deskPrivacyHTML = () => `<p class="desk-privacy" role="note">${icon('shield', 'icon--sm')}<span>${esc(DESK_PRIVACY)}</span></p>`;

/* ---------- Pages ---------- */
function viewDeskTools(id) {
  if (!DESK_TOOLS.length) return viewNotFound();
  if (id) return viewDeskTool(id);
  const dp = deptPick('tools', DESK_TOOLS, deskToolDepts);
  const html = `<div class="page desk-hub">${pageHead({ eyebrow: `${icon('briefcase', 'icon--sm')} Desk Tools`, title: 'Desk Tools', text: 'Job aids for live calls and shifts: build notes and messages, convert units and check numbers. Practice belongs in the Practice Lab; these are for real work.' })}
    ${deskPrivacyHTML()}
    ${dp.chips}
    <div class="grid grid--3 stagger">${dp.list.map((t) => `<a class="card card--hover" href="#/tools/${t.id}"><div class="lab-card"><span class="lab-card__icon">${icon(t.icon)}</span><h2>${esc(t.title)}</h2><p>${esc(t.summary)}</p><span class="small muted">${t.depts === 'all' ? 'All departments' : esc(t.depts.map((d) => (DEPT_BY_ID[d] || {}).short || d).join(' · '))}</span></div></a>`).join('')}</div>
  </div>`;
  return { html, title: 'Desk Tools', nav: 'tools', crumbs: [['Desk Tools']], after: (v) => dp.bind(v) };
}
function viewDeskTool(id) {
  const t = DESK_TOOL_MAP.get(id); if (!t) return viewNotFound();
  const draft = deskDraft(t.id);
  const html = `<div class="page desk-tool" data-desk="${esc(t.id)}">${pageHead({ eyebrow: `${icon('briefcase', 'icon--sm')} Desk Tools`, title: esc(t.title), text: esc(t.summary),
    right: `<button type="button" class="btn btn--ghost btn--sm" data-desk-clear>${icon('x', 'icon--sm')} Clear</button>` })}
    ${deskPrivacyHTML()}
    <div class="desk-tool__body">${t.html(draft)}</div>
  </div>`;
  return {
    html, title: t.title, nav: 'tools', crumbs: [['Desk Tools', '#/tools'], [t.title]],
    after: (v) => {
      const root = $('.desk-tool__body', v);
      deskFill(root, draft);
      const api = {
        draft,
        save: (fields) => deskDraftSave(t.id, fields || deskFields(root)),
        clear: () => { deskDraftClear(t.id); },
        copy: deskCopy
      };
      // Tools that keep their own state pass fields to api.save; plain forms save on input.
      if (!t.ownSave) root.addEventListener('input', () => api.save());
      $('[data-desk-clear]', v).addEventListener('click', () => { api.clear(); router(); toast({ kind: 'info', title: 'Cleared', text: 'Nothing from this tool is kept on this device now.', timeout: 2500 }); });
      if (t.mount) t.mount(root, api);
    }
  };
}
