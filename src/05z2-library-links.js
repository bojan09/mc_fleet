/* ---------------------------------------------------------------------------
   CONTENT — more Visual Library links
   Lessons that talk about a vehicle, trailer or part but had no "Study these
   visually" strip. Each link was picked by hand: the item has to be central
   to the lesson, not just mentioned once. Photos and their credits stay in
   LIB_PHOTOS; this file only adds lesson keys, kept in `strip` so they show
   the item in that lesson without changing which departments list it.
   --------------------------------------------------------------------------- */
const LIB_LESSON_LINKS = {
  // Maintenance
  'beginner.m1.l3': ['tractor', 'tandem', 'placards'],
  'beginner.m3.l3': ['dpf', 'def', 'ecm'],
  'beginner.m3.l5': ['tire', 'wheel'],
  'beginner.m4.l2': ['wheel', 'steering', 'radiator'],
  'beginner.m5.l1': ['tire', 'chamber', 'fifthwheel'],
  'beginner.m5.l2': ['tire', 'radiator', 'gladhands', 'tow'],
  'beginner.m5.l3': ['triangle', 'tow'],
  'beginner.m8.l2': ['turbo', 'alternator'],
  'beginner.m9.l1': ['gladhands', 'fifthwheel', 'tire'],
  'advanced.m1.l1': ['reeferunit', 'yard'],
  'advanced.m2.l1': ['dpf', 'def', 'ecm'],
  'advanced.m2.l2': ['dpf', 'ecm'],
  'advanced.m2.l3': ['dpf', 'def', 'injector'],
  'advanced.m3.l1': ['alternator', 'slack'],
  'advanced.m3.l2': ['battery', 'starter', 'alternator'],
  'advanced.m4.l2': ['tow', 'tire', 'chamber'],
  'advanced.m4.l3': ['tire', 'wheel', 'tandem'],
  'advanced.m6.l2': ['tractor', 'dryvan'],
  'advanced.m9.l1': ['turbo', 'injector', 'alternator'],
  'advanced.m9.l2': ['chamber', 'slack', 'airdryer'],
  'expert.m1.l1': ['drumbrake', 'slack'],
  'expert.m3.l1': ['radiator', 'turbo', 'belt'],
  'expert.m3.l2': ['dpf'],
  'expert.m6.l1': ['turbo', 'starter'],
  'expert.m6.l2': ['starter'],
  'expert.m8.l1': ['reefer', 'reeferunit'],
  'expert.m8.l3': ['battery'],
  'expert.m9.l1': ['dpf', 'def', 'radiator', 'ecm'],
  // Operations and dispatch
  'operations.m1.l2': ['eld', 'tandem'],
  'opsadvanced.m1.l3': ['reefer', 'reeferunit', 'flatbed', 'stepdeck'],
  'opsadvanced.m2.l1': ['boltseal', 'dock'],
  'opsadvanced.m3.l2': ['eld'],
  'opsadvanced.m4.l1': ['dock', 'dryvan', 'boltseal'],
  'opsadvanced.m4.l2': ['sleeper'],
  'opsadvanced.m4.l4': ['rgn', 'flatbed', 'stepdeck'],
  'opsadvanced.m5.l2': ['tractor', 'boltseal'],
  'opsexpert.m3.l2': ['eld'],
  'opsexpert.m5.l2': ['tractor', 'dryvan'],
  'opsexpert.m5.l5': ['apu'],
  'dispatch.m1.l2': ['reefer', 'flatbed'],
  'dispatch.m1.l3': ['boltseal', 'dock'],
  'dispatch.m2.l2': ['tandem', 'fifthwheel'],
  'dispatch.m2.l4': ['tow', 'triangle'],
  'dispatch.m3.l2': ['boltseal'],
  'dispatch.m3.l3': ['eld'],
  // Security
  'secadvanced.m1.l2': ['eld', 'tractor'],
  'secadvanced.m2.l1': ['boltseal', 'kingpinlock', 'gladhandlock'],
  'secadvanced.m3.l1': ['doorlock', 'boltseal'],
  'secadvanced.m4.l4': ['eld', 'covert-tracker'],
  'secadvanced.m5.l1': ['boltseal', 'kingpinlock'],
  'secadvanced.m5.l2': ['battery', 'tire', 'wheel'],
  'secexpert.m1.l1': ['covert-tracker'],
  'secexpert.m1.l2': ['boltseal', 'kingpinlock', 'gladhandlock'],
  'secexpert.m4.l1': ['boltseal'],
  // After-hours
  'afterhours.m3.l1': ['reeferunit'],
  'afterhours.m4.l1': ['reefer', 'reeferunit'],
  'afterhours.m4.l2': ['eld'],
  'afhadvanced.m1.l2': ['tire', 'tow'],
  'afhadvanced.m2.l2': ['tow', 'driveshaft'],
  'afhadvanced.m3.l2': ['kingpinlock'],
  // Safety
  'safety.m3.l2': ['eld'],
  'safety.m4.l2': ['chamber', 'tire', 'triangle'],
  'safadvanced.m5.l1': ['flatbed'],
  'safadvanced.m5.l2': ['placards', 'tanker'],
  // Maintenance & Safety After-Hours
  'msah.m1.l2': ['reefer', 'dryvan', 'flatbed', 'tow'],
  'msah.m4.l1': ['eld'],
  'msahadvanced.m1.l1': ['steering', 'tire', 'wheel', 'chamber'],
  'msahadvanced.m1.l2': ['tire', 'chamber'],
  'msahadvanced.m5.l1': ['reeferunit']
};
Object.entries(LIB_LESSON_LINKS).forEach(([key, ids]) => ids.forEach((id) => {
  const item = LIBRARY.find((x) => x.id === id);
  if (!item) throw new Error(`Visual Library link: no item "${id}"`);
  item.strip = item.strip || [];
  if (!item.lessons.includes(key) && !item.strip.includes(key)) item.strip.push(key);
}));
