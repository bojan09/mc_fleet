/* ===========================================================================
   AUDIT HELPERS (December 2026 beginner-clarity and accuracy pass)
   Shared by the src/03zzz9z9y<nn>-audit-*.js modules that run after the lesson depth
   module. Three tools, each of which stops the build when what it expects
   to find has changed, so a repair never lands on the wrong item:

   deepen2(key, spec)   deepen() with this pass's date on new checks
   repairExercise(key, promptStart, spec)
                        better feedback and stronger practice for one
                        exercise, found by the start of its prompt:
                          why:  { 'start of item or option text': 'new explanation' }
                          addOptions: [{ text, correct: false, why }]   (multi/choose)
                          categories: [...] and answers: { 'item start': 'category' }
                                      (classify: a third category, items re-sorted)
                          addItems: [{ text, answer, why }]              (classify)
   fixText(key, was, now)
                        replace one exact piece of lesson text (body,
                        example, practical, takeaways, tips, mistakes,
                        checks) where a fact was wrong or unclear; the
                        build stops unless `was` appears exactly once.
   fixCheck(key, index, was, { q, o, a, e })
                        reword the knowledge check at that position; `was`
                        must match the start of the current question.
                        Position, so ids, progress and review, is kept.
   =========================================================================== */
const AUDIT_SINCE = '2026-12-18T12:00:00Z';
function deepen2(key, spec) {
  deepen(key, Object.assign({}, spec, { checks: (spec.checks || []).map((c) => Object.assign({ since: AUDIT_SINCE }, c)) }));
}
function auditExercises(l) {
  const out = [];
  const walk = (x) => {
    if (Array.isArray(x)) { x.forEach(walk); return; }
    if (!x || typeof x !== 'object') return;
    if (x.exercise && typeof x.exercise === 'object' && x.exercise.type) out.push(x.exercise);
    Object.values(x).forEach(walk);
  };
  walk([l.body, l.example, l.practical]);
  return [...new Set(out)];
}
function repairExercise(key, promptStart, { why = {}, addOptions = [], categories, answers = {}, addItems = [] } = {}) {
  const l = lessonAt(key);
  let hits = auditExercises(l).filter((x) => String(x.prompt || '').startsWith(promptStart));
  // A later depth module may add a second exercise with the same prompt: pick the one whose items the repair names, else the original.
  if (hits.length > 1) {
    const keys = [...Object.keys(why), ...Object.keys(answers)];
    if (keys.length) hits = hits.filter((x) => keys.every((k) => (x.options || x.items || []).filter((p) => String(p.text).startsWith(k)).length === 1));
    if (hits.length > 1) hits = [hits[0]]; // the later copy extends the original: repair the original, which this pass audited
  }
  if (hits.length !== 1) throw new Error(`repairExercise ${key}: ${hits.length} exercises start "${promptStart}"`);
  const ex = hits[0];
  const parts = ex.options || ex.items || [];
  const find = (start) => {
    const m = parts.filter((p) => String(p.text).startsWith(start));
    if (m.length !== 1) throw new Error(`repairExercise ${key} "${promptStart}": ${m.length} items start "${start}"`);
    return m[0];
  };
  Object.entries(why).forEach(([start, text]) => { find(start).why = text; });
  if (addOptions.length) {
    if (!ex.options) throw new Error(`repairExercise ${key} "${promptStart}": addOptions on a ${ex.type} exercise`);
    ex.options.push(...addOptions);
  }
  if (categories) {
    if (ex.type !== 'classify') throw new Error(`repairExercise ${key} "${promptStart}": categories on a ${ex.type} exercise`);
    ex.categories = categories;
    Object.entries(answers).forEach(([start, cat]) => { find(start).answer = cat; });
  }
  if (addItems.length) {
    if (ex.type !== 'classify') throw new Error(`repairExercise ${key} "${promptStart}": addItems on a ${ex.type} exercise`);
    ex.items.push(...addItems);
  }
  if (ex.type === 'classify') ex.items.forEach((it) => { if (!ex.categories.includes(it.answer)) throw new Error(`repairExercise ${key} "${promptStart}": "${it.text}" sorted into missing category "${it.answer}"`); });
}
function fixText(key, was, now) {
  const l = lessonAt(key);
  let n = 0;
  const swap = (s) => { const k = s.split(was).length - 1; n += k; return k ? s.split(was).join(now) : s; };
  const walk = (x) => {
    if (Array.isArray(x)) { x.forEach((v, i) => { if (typeof v === 'string') x[i] = swap(v); else walk(v); }); return; }
    if (!x || typeof x !== 'object') return;
    Object.keys(x).forEach((k) => { if (typeof x[k] === 'string') x[k] = swap(x[k]); else walk(x[k]); });
  };
  ['body', 'example', 'practical', 'takeaways', 'tips', 'mistakes', 'check', 'objectives'].forEach((f) => { if (l[f]) { if (typeof l[f] === 'string') l[f] = swap(l[f]); else walk(l[f]); } });
  if (n !== 1) throw new Error(`fixText ${key}: "${was.slice(0, 60)}" found ${n} times (expected exactly 1)`);
}
function fixCheck(key, index, was, repl) {
  const l = lessonAt(key);
  const q = (l.check || [])[index];
  if (!q || !String(q.q).replace(/\[\[[^\]|]*\|([^\]]*)\]\]|\[\[([^\]]*)\]\]/g, '$1$2').startsWith(was)) throw new Error(`fixCheck ${key}#${index}: question no longer starts "${was}"`);
  Object.assign(q, repl, { since: AUDIT_SINCE });
}
