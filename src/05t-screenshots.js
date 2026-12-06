/* ===========================================================================
   VERIFIED SCREENSHOTS — real screens from the company's own software
   accounts (Samsara, Fleetio, ...), shown inside lessons.
   - Lessons only declare a slot: { shot: 'samsara.fleet-map' }. The slot's
     title and "what to capture" text live in SHOT_SLOTS below.
   - Nothing about the image is in this public repo. A trainer uploads it for
     their group (supabase/07-screenshots.sql): a private bucket, visible only
     to that group's trainer and members, through 10-minute signed links.
   - By default the academy shows no screenshots at all: each slot is a
     text screen guide (what the screen is for, in plain words, with no
     invented button or menu names) and a link to the vendor's own help
     article. A trainer may still add a real, redacted screen for their
     group if their company allows it; it then replaces the guide.
   - Uploads are re-drawn on a canvas before upload, which drops hidden
     metadata (camera, location), and the trainer must confirm a redaction
     checklist first.
   =========================================================================== */
const SHOT_SLOTS = [];
const SHOT_BY_SLOT = new Map();
function registerShots(list) { list.forEach((s) => { SHOT_SLOTS.push(s); SHOT_BY_SLOT.set(s.slot, s); }); }

const SHOT_REDACTION = [
  'No driver names, phone numbers, emails or photos are readable',
  'No license plates, VINs or unit numbers that identify real vehicles, unless your company approves',
  'No live locations, home addresses or customer sites are readable',
  'No account IDs, API keys, invoices, prices or payment details',
  'This is our company\'s own account and we may use its screens for internal training'
];
const SHOT_MAX_MARKERS = 12;

/* The block in a lesson: a text screen guide with the vendor's help article.
   hydrateShots swaps in a picture only if the learner's group has one. */
function shotBlockHTML(slot) {
  const s = SHOT_BY_SLOT.get(slot) || { slot, title: 'Software screen', show: '' };
  const about = s.about || (s.show ? `This screen shows ${s.show}.` : '');
  const help = Array.isArray(s.help) && /^https:\/\//.test(s.help[1] || '') ? s.help : null;
  return `<figure class="shot shot--guide" data-shot="${esc(slot)}">
    <div class="shot__guide">
      <div class="shot__guide-head">${icon('monitor', 'icon--sm')}<strong>Screen guide</strong><span class="badge badge--outline">No screenshot</span></div>
      ${about ? `<p>${esc(about)}</p>` : ''}
      ${help ? `<p class="shot__help"><a href="${esc(help[1])}" target="_blank" rel="noopener noreferrer">${icon('external', 'icon--sm')} ${esc(s.app || 'Vendor')} help: ${esc(help[0])}</a></p>` : ''}
      <p class="small muted">Names, menus and options differ by account, role and license, and vendors update their software. Your company's own account and your trainer are the source of truth.</p>
    </div>
    <figcaption class="small"><strong>${esc(s.title)}</strong>${s.app ? ` · ${esc(s.app)}` : ''}</figcaption>
  </figure>`;
}
const cleanMarkers = (list) => (Array.isArray(list) ? list : []).slice(0, SHOT_MAX_MARKERS)
  .map((m) => ({ x: clamp(Number(m && m.x) || 0, 0, 100), y: clamp(Number(m && m.y) || 0, 0, 100), label: String((m && m.label) || '').slice(0, 120) }));
function shotFilledHTML(s, row, url) {
  const marks = cleanMarkers(row.markers);
  return `<div class="shot__frame"><img src="${esc(url)}" alt="${esc(row.caption || s.title)}" loading="lazy" decoding="async">
      ${marks.map((m, i) => `<span class="shot__mark" style="left:${m.x}%;top:${m.y}%" aria-hidden="true">${i + 1}</span>`).join('')}</div>
    ${marks.length ? `<ol class="shot__legend small">${marks.map((m) => `<li>${esc(m.label)}</li>`).join('')}</ol>` : ''}
    <figcaption class="small"><strong>${esc(row.caption || s.title)}</strong>${s.app ? ` · ${esc(s.app)}` : ''}
      <span class="shot__verified">${icon('check-circle', 'icon--sm')} Verified screenshot · captured ${esc(new Date(row.captured_on + 'T12:00:00').toLocaleDateString())}</span>
      <span class="muted"> Screens change: if yours looks different, tell your trainer.</span></figcaption>`;
}

/* Fill every shot block on the page that the learner's group has a picture for. */
async function hydrateShots(root) {
  const figs = $$('[data-shot]', root);
  if (!figs.length) return;
  if (!CLOUD.user && !cloudHasSession()) return;
  try {
    await cloudInit();
    if (!CLOUD.user) return;
    const slots = [...new Set(figs.map((f) => f.dataset.shot))];
    const { data, error } = await CLOUD.client.from('screenshots').select('slot,path,caption,markers,captured_on,updated_at').in('slot', slots).order('updated_at', { ascending: false });
    if (error) throw error;
    const best = new Map(); (data || []).forEach((r) => { if (!best.has(r.slot)) best.set(r.slot, r); });
    if (!best.size) return;
    const rows = [...best.values()];
    const signed = await CLOUD.client.storage.from('screenshots').createSignedUrls(rows.map((r) => r.path), 600);
    if (signed.error) throw signed.error;
    const urls = new Map((signed.data || []).filter((x) => x.signedUrl).map((x) => [x.path, x.signedUrl]));
    figs.forEach((f) => {
      const row = best.get(f.dataset.shot); const url = row && urls.get(row.path);
      if (row && url && f.isConnected) f.innerHTML = shotFilledHTML(SHOT_BY_SLOT.get(row.slot) || { title: 'Software screen' }, row, url);
    });
  } catch (e) { console.warn('Screenshots unavailable:', e); }
}

/* ---------- Trainer: manage screenshots ---------- */
function viewShotManager() {
  const signIn = stateBlock({ ic: 'image', title: 'Sign in to manage screenshots', text: 'Verified screenshots belong to a trainer group. Sign in, then create or open your group.', action: '<button type="button" class="btn btn--primary" data-cloud="in">Sign in</button>' });
  const pending = !!CLOUD.user || cloudHasSession();
  const html = `<div class="page tr">
    ${pageHead({ eyebrow: `${icon('image', 'icon--sm')} Trainer groups`, title: 'Verified screenshots', text: 'Optional. Lessons already show a text screen guide and the vendor\'s help article for every screen. Add a real, redacted screen from your company\'s own account only if your company allows it. Only you and your group\'s members can see it.' })}
    <div id="shotRoot">${pending ? '<div class="skeleton" style="height:180px;border-radius:12px"></div>' : signIn}</div>
  </div>`;
  return {
    html, title: 'Verified screenshots', nav: 'trainer', crumbs: [['Trainer groups', '#/trainer'], ['Screenshots']],
    after: (v) => {
      if (!pending) return;
      const root = $('#shotRoot', v);
      cloudInit().catch(() => {}).then(() => { if (!root.isConnected) return; if (CLOUD.user) shotManagerLoad(root); else root.innerHTML = signIn; });
    }
  };
}

async function shotManagerLoad(root, gid) {
  try {
    const db = CLOUD.client;
    const owned = await db.from('groups').select('id,name').eq('owner', CLOUD.user.id).order('created_at');
    if (owned.error) throw owned.error;
    const groups = owned.data || [];
    if (!groups.length) { root.innerHTML = stateBlock({ ic: 'users', title: 'Create a group first', text: 'Screenshots are shared with one trainer group. Create a group on the Trainer groups page, then come back.', action: '<a class="btn btn--primary" href="#/trainer">Trainer groups</a>' }); return; }
    const g = groups.find((x) => x.id === gid) || groups[0];
    const r = await db.from('screenshots').select('slot,path,caption,captured_on,updated_at').eq('group_id', g.id);
    if (r.error) throw r.error;
    const have = new Map((r.data || []).map((x) => [x.slot, x]));
    const apps = [...new Set(SHOT_SLOTS.map((s) => s.app))];
    root.innerHTML = `
      ${groups.length > 1 ? `<label class="field mb-6" style="max-width:360px"><span>Group</span><select class="select" id="shotGroup">${groups.map((x) => `<option value="${esc(x.id)}" ${x.id === g.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>` : `<p class="small muted mb-6">Group: <strong>${esc(g.name)}</strong></p>`}
      <p class="small muted mb-6">${have.size}/${SHOT_SLOTS.length} screenshots added.</p>
      ${SHOT_SLOTS.length ? apps.map((app) => `<section class="tr-sec"><div class="section-head"><div><h2>${esc(app)}</h2></div></div>
        <ul class="shot-list">${SHOT_SLOTS.filter((s) => s.app === app).map((s) => { const h = have.get(s.slot); return `<li class="card card--pad shot-item">
          <div class="grow"><strong>${esc(s.title)}</strong><p class="small muted mt-1">Should show: ${esc(s.show)}</p>
            <p class="small mt-1">${h ? `${icon('check-circle', 'icon--sm')} Added · captured ${esc(new Date(h.captured_on + 'T12:00:00').toLocaleDateString())}` : `${icon('monitor', 'icon--sm')} Not added: learners see the text screen guide`}</p></div>
          <div class="row" style="gap:8px"><button type="button" class="btn btn--sm ${h ? '' : 'btn--primary'}" data-shot-up="${esc(s.slot)}">${icon('plus', 'icon--sm')} ${h ? 'Replace' : 'Add'}</button>
            ${h ? `<button type="button" class="btn btn--ghost btn--sm" data-shot-del="${esc(s.slot)}">Remove</button>` : ''}</div></li>`; }).join('')}</ul></section>`).join('')
        : stateBlock({ ic: 'image', title: 'No screenshot slots yet', text: 'Screenshot slots appear here once the software lessons that use them are added.' })}`;
    const sel = $('#shotGroup', root); if (sel) sel.addEventListener('change', () => shotManagerLoad(root, sel.value));
    $$('[data-shot-up]', root).forEach((b) => b.addEventListener('click', () => shotUploadDialog(g, SHOT_BY_SLOT.get(b.dataset.shotUp), have.get(b.dataset.shotUp), () => shotManagerLoad(root, g.id))));
    $$('[data-shot-del]', root).forEach((b) => b.addEventListener('click', async () => {
      const h = have.get(b.dataset.shotDel);
      if (!h || !confirm('Remove this screenshot for your group? Learners will see the text screen guide again.')) return;
      const del = await db.from('screenshots').delete().eq('group_id', g.id).eq('slot', h.slot);
      if (del.error) { toast({ kind: 'error', title: 'Could not remove', text: del.error.message }); return; }
      await db.storage.from('screenshots').remove([h.path]);
      toast({ kind: 'success', title: 'Screenshot removed' }); shotManagerLoad(root, g.id);
    }));
  } catch (e) {
    root.innerHTML = stateBlock({ ic: 'alert', error: true, title: 'Could not load screenshots', text: String(e.message || e) });
  }
}

/* Re-encode on a canvas: drops metadata and limits size (max 1600 px wide). */
async function shotEncode(file) {
  const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('That file is not a readable image.')); i.src = URL.createObjectURL(file); });
  const scale = Math.min(1, 1600 / img.naturalWidth);
  const c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * scale); c.height = Math.round(img.naturalHeight * scale);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  URL.revokeObjectURL(img.src);
  for (const q of [0.9, 0.8, 0.65, 0.5]) {
    const blob = await new Promise((res) => c.toBlob(res, 'image/webp', q));
    if (blob && blob.size <= 2 * 1024 * 1024) return blob;
  }
  throw new Error('The image is too large even after compression. Crop it and try again.');
}

function shotUploadDialog(g, s, existing, done) {
  if (!s) return;
  let marks = []; let previewUrl = '';
  openModal({
    title: `${existing ? 'Replace' : 'Add'} screenshot: ${esc(s.title)}`, size: 'modal--lg',
    body: `<form class="shot-form" novalidate>
      <p class="small muted">Should show: ${esc(s.show)} (${esc(s.app)})</p>
      <label class="field mt-3"><span>Screenshot (PNG, JPEG or WebP)</span><input class="input" type="file" name="file" accept="image/png,image/jpeg,image/webp" required></label>
      <div class="shot-edit mt-3" hidden><p class="small muted">Click the picture to add numbered markers (up to ${SHOT_MAX_MARKERS}), then describe each one.</p>
        <div class="shot__frame shot__frame--edit"><img alt="Preview of the screenshot being added"></div><ol class="shot-edit__list"></ol></div>
      <label class="field mt-3"><span>Caption</span><input class="input" name="caption" maxlength="300" required placeholder="What the learner is looking at"></label>
      <label class="field mt-3" style="max-width:220px"><span>Captured on</span><input class="input" type="date" name="captured" required value="${todayStr()}"></label>
      <fieldset class="shot-redact mt-4"><legend class="small"><strong>Before uploading, confirm:</strong></legend>
        ${SHOT_REDACTION.map((t, i) => `<label class="row small" style="gap:8px;align-items:flex-start"><input type="checkbox" name="r${i}" required> <span>${esc(t)}</span></label>`).join('')}</fieldset>
      <p class="small muted mt-3">Blur or crop anything sensitive before uploading. The app removes hidden photo data (such as location) automatically.</p>
      <p class="shot-form__err small" role="alert"></p>
    </form>`,
    foot: `<button class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary" id="shotSave">${icon('check', 'icon--sm')} Save screenshot</button>`,
    onOpen: (m, close) => {
      const form = $('.shot-form', m); const err = $('.shot-form__err', m);
      const edit = $('.shot-edit', m); const img = $('img', edit); const frame = $('.shot__frame', edit); const list = $('.shot-edit__list', m);
      const draw = () => {
        $$('.shot__mark', frame).forEach((x) => x.remove());
        marks.forEach((k, i) => frame.insertAdjacentHTML('beforeend', `<span class="shot__mark" style="left:${k.x}%;top:${k.y}%" aria-hidden="true">${i + 1}</span>`));
        list.innerHTML = marks.map((k, i) => `<li class="row" style="gap:8px"><input class="input grow" maxlength="120" data-mk="${i}" value="${esc(k.label)}" placeholder="What is at marker ${i + 1}?" aria-label="Description for marker ${i + 1}"><button type="button" class="btn btn--ghost btn--sm" data-mk-del="${i}" aria-label="Remove marker ${i + 1}">${icon('x', 'icon--sm')}</button></li>`).join('');
        $$('[data-mk]', list).forEach((inp) => inp.addEventListener('input', () => { marks[+inp.dataset.mk].label = inp.value; }));
        $$('[data-mk-del]', list).forEach((b) => b.addEventListener('click', () => { marks.splice(+b.dataset.mkDel, 1); draw(); }));
      };
      form.file.addEventListener('change', () => {
        const f = form.file.files[0]; if (!f) return;
        if (previewUrl) URL.revokeObjectURL(previewUrl);
        previewUrl = URL.createObjectURL(f); img.src = previewUrl; marks = []; draw(); edit.hidden = false;
      });
      img.addEventListener('click', (e) => {
        if (marks.length >= SHOT_MAX_MARKERS) return;
        const r = img.getBoundingClientRect();
        marks.push({ x: Math.round(((e.clientX - r.left) / r.width) * 1000) / 10, y: Math.round(((e.clientY - r.top) / r.height) * 1000) / 10, label: '' }); draw();
        const last = $(`[data-mk="${marks.length - 1}"]`, list); if (last) last.focus();
      });
      $('#shotSave', m).addEventListener('click', async () => {
        err.textContent = '';
        const f = form.file.files[0];
        if (!f) { err.textContent = 'Choose a screenshot file.'; return; }
        if (!/^image\/(png|jpeg|webp)$/.test(f.type)) { err.textContent = 'Use a PNG, JPEG or WebP image.'; return; }
        if (!form.caption.value.trim()) { err.textContent = 'Add a caption.'; return; }
        if (!form.captured.value) { err.textContent = 'Add the date the screenshot was taken.'; return; }
        if (SHOT_REDACTION.some((_, i) => !form[`r${i}`].checked)) { err.textContent = 'Confirm every item in the checklist. Blur or crop the screenshot first if needed.'; return; }
        if (marks.some((k) => !k.label.trim())) { err.textContent = 'Describe every marker, or remove the empty ones.'; return; }
        const btn = $('#shotSave', m); btn.disabled = true;
        try {
          const blob = await shotEncode(f);
          const path = `${g.id}/${s.slot}/${Date.now()}.webp`;
          const db = CLOUD.client;
          const up = await db.storage.from('screenshots').upload(path, blob, { contentType: 'image/webp', upsert: false });
          if (up.error) throw up.error;
          const row = { group_id: g.id, slot: s.slot, path, caption: form.caption.value.trim(), markers: cleanMarkers(marks), captured_on: form.captured.value, redaction_confirmed: true, uploaded_by: CLOUD.user.id, updated_at: new Date().toISOString() };
          const save = await db.from('screenshots').upsert(row, { onConflict: 'group_id,slot' });
          if (save.error) { await db.storage.from('screenshots').remove([path]); throw save.error; }
          if (existing && existing.path !== path) await db.storage.from('screenshots').remove([existing.path]);
          if (previewUrl) URL.revokeObjectURL(previewUrl);
          close(); toast({ kind: 'success', title: 'Screenshot saved', text: 'Your group will see it in the lesson.' }); done();
        } catch (e) { err.textContent = `Could not save: ${e.message || e}`; btn.disabled = false; }
      });
    }
  });
}
