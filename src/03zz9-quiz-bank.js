/* ===========================================================================
   MODULE QUIZ BANKS — applied questions that are NOT in the lessons, so a
   module quiz tests whether the learner can use what they learned on a new
   case, not whether they remember a question they already answered.
   addQuizBank('track', { m1: [questions], ... }) attaches m.quiz; the build
   moves it into content/<track>.json. Rules are checked by tools/check.mjs:
   four options, one defensible answer, wrong options that are real desk
   mistakes, an explanation of why the answer is right and why the most
   tempting wrong one is wrong, and answer positions spread out.
   =========================================================================== */
function addQuizBank(tid, banks) {
  const t = TRACKS.find((x) => x.id === tid);
  if (!t) throw new Error(`quiz bank: no track ${tid}`);
  Object.entries(banks).forEach(([mid, qs]) => {
    const m = t.modules.find((x) => x.id === mid);
    if (!m) throw new Error(`quiz bank: no module ${tid}.${mid}`);
    m.quiz = (m.quiz || []).concat(qs.map((q) => Object.assign({ bank: true }, q)));
  });
}
