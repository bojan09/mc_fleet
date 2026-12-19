/* ===========================================================================
   PLAIN LANGUAGE — Beginner levels explain every abbreviation
   Beginner levels are for people with no trucking experience. The first
   time an abbreviation appears in a Beginner lesson without being spelled
   out, it becomes a glossary link: tap or hover shows what it means. Later
   uses in the same lesson stay plain, so the text doesn't fill with links.
   Abbreviations the lesson already spells out, e.g. "driver inspection
   reports (DVIRs)", are left alone. tools/check.mjs fails if a link has no
   glossary entry.
   =========================================================================== */
const PLAIN_TERMS = {
  ABS: 'ABS', APU: 'APU', BOL: 'BOL', CFR: 'CFR', CLP: 'CLP', CMV: 'CMV', CTPAT: 'CTPAT', CVSA: 'CVSA', DC: 'DC',
  DEF: 'DEF', DER: 'DER', DOT: 'DOT', DPF: 'DPF', DQ: 'Driver qualification file', DVIR: 'DVIR', EDI: 'EDI', EFS: 'EFS code',
  ELD: 'ELD', ETA: 'ETA', ETR: 'ETR', FMCSA: 'FMCSA', GVWR: 'GVWR', HEST: 'HEST', HOS: 'HOS', IFTA: 'IFTA', LTL: 'LTL',
  MC: 'MC number', OOS: 'OOS', PHMSA: 'PHMSA', PO: 'PO', POD: 'POD', RODS: 'RODS', SAFER: 'SAFER', SAP: 'SAP', SCR: 'SCR',
  TMS: 'TMS', TONU: 'TONU', USDOT: 'USDOT number', VIN: 'VIN'
};
// The pass is a function so it can run again at the end of the build
// (03zzz9zz-plain-language-all.js) over text added later and over the
// Advanced and Expert levels too. Running it twice changes nothing twice:
// an abbreviation already linked or spelled out in a lesson is left alone.
function plainLanguagePass(tierOk) {
  const acr = Object.keys(PLAIN_TERMS).sort((a, b) => b.length - a.length).join('|');
  // An abbreviation on its own (optionally plural "DVIRs"), not part of a unit or load number such as "DC-4" or "MC-1234".
  const RE = new RegExp(`(^|[^\\w\\[|\\-/#])(${acr})(s?)(?![\\w\\-/])`, 'g');
  const linkFirst = (s, done) => {
    // Leave existing links, HTML tags and markdown links untouched: split them out first.
    return s.split(/(\[\[[^\]]*\]\]|<[^>]+>|\[[^\]]*\]\([^)]*\))/).map((part, i) => {
      if (i % 2) return part;
      return part.replace(RE, (m, pre, a, pl) => {
        if (done.has(a)) return m;
        done.add(a);
        const term = PLAIN_TERMS[a];
        return `${pre}[[${term}|${a}${pl}]]`;
      });
    }).join('');
  };
  const textOf = (l) => JSON.stringify([l.body, l.example, l.practical, l.takeaways, l.tips, l.mistakes, l.check]);
  TRACKS.filter((t) => tierOk(t.tier)).forEach((t) => t.modules.forEach((m) => m.lessons.forEach((l) => {
    const all = textOf(l);
    const done = new Set();
    Object.keys(PLAIN_TERMS).forEach((a) => {
      const linked = new RegExp(`\\[\\[(${a}|${PLAIN_TERMS[a]})(\\|[^\\]]*)?\\]\\]|\\[\\[[^\\]|]*\\|${a}s?\\]\\]`).test(all);
      const spelled = new RegExp(`\\(${a}s?\\)|\\b${a}s? \\(`).test(all);
      if (linked || spelled) done.add(a);
    });
    const fix = (s) => (typeof s === 'string' ? linkFirst(s, done) : s);
    (l.body || []).forEach((b, i) => {
      if (typeof b === 'string') { l.body[i] = fix(b); return; }
      if (!b || typeof b !== 'object') return;
      if (b.ul) b.ul = b.ul.map(fix);
      if (b.ol) b.ol = b.ol.map(fix);
      if (b.callout) b.callout.text = fix(b.callout.text);
      if (b.tiles) b.tiles.forEach((x) => { x.text = fix(x.text); });
      if (b.note) b.note = fix(b.note);
      if (b.table) b.table.rows = b.table.rows.map((r) => r.map(fix));
    });
    if (l.example && l.example.text) l.example.text = fix(l.example.text);
    // Question wording is shown with the same markup, so an abbreviation first met in a question gets its link too.
    (l.check || []).forEach((q) => { q.q = fix(q.q); });
  })));
}
plainLanguagePass((tier) => tier === 'Beginner');
