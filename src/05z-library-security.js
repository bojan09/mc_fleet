/* ===========================================================================
   VISUAL LIBRARY — security hardware and hazmat placards.
   The academy's own schematic drawings (no photos): simplified, not to
   scale, and not any manufacturer's product. Placard colors follow the
   class (red Class 3, green Division 2.2, black/white Class 8, striped
   Class 9); symbols are simplified or left out, so the drawings teach
   recognition, not the exact specification (49 CFR 172, Subpart F).
   =========================================================================== */
const artPlacard = (cx, cls) => {
  const d = (r) => `M${cx} ${42 - r} L${cx + r} 42 L${cx} ${42 + r} L${cx - r} 42 Z`;
  const W = '#ffffff', K = '#111111';
  const P = {
    '2.2': { bg: '#00843d', fg: W, word: 'NON-FLAMMABLE', word2: 'GAS', n: '2' },
    3: { bg: '#d2232a', fg: W, word: 'FLAMMABLE', n: '3', flame: true },
    8: { bg: W, fg: W, word: 'CORROSIVE', n: '8', split: true },
    9: { bg: W, fg: K, n: '9', stripes: true }
  }[cls];
  const clip = nextId('plc');
  let s = `<defs><clipPath id="${clip}"><path d="${d(34)}"/></clipPath></defs>`;
  s += `<path d="${d(34)}" style="fill:${P.bg};stroke:${K};stroke-width:0.8"/>`;
  if (P.split) s += `<rect x="${cx - 34}" y="46" width="68" height="30" clip-path="url(#${clip})" style="fill:${K}"/>`;
  if (P.stripes) s += `<g clip-path="url(#${clip})">${Array.from({ length: 7 }, (_, i) => `<rect x="${cx - 20 + i * 6}" y="8" width="3" height="34" style="fill:${K}"/>`).join('')}</g>`;
  if (P.flame) s += `<path d="M${cx - 6} 30 Q${cx - 9} 22 ${cx - 2} 14 Q${cx - 1} 21 ${cx + 2} 19 Q${cx + 8} 24 ${cx + 6} 30 Z" style="fill:${W}"/>`;
  s += `<path d="${d(30)}" style="fill:none;stroke:${P.split ? K : P.fg};stroke-width:0.9"/>`;
  if (P.split) s += `<path d="M${cx - 26} 46 L${cx + 26} 46" style="stroke:${W};stroke-width:0.6"/>`;
  const txt = (y, t, size, fill) => `<text x="${cx}" y="${y}" text-anchor="middle" style="font:700 ${size}px var(--font-sans);fill:${fill}">${t}</text>`;
  if (P.word) s += txt(P.split ? 53 : 44, P.word, 4.4, P.fg);
  if (P.word2) s += txt(49, P.word2, 4.4, P.fg);
  s += txt(70, P.n, 9, P.split ? W : P.fg);
  if (P.stripes) s += `<path d="M${cx - 4} 72 H${cx + 4}" style="stroke:${K};stroke-width:0.8"/>`;
  return s + aLabel(cx, 88, cls === '2.2' ? 'Division 2.2' : `Class ${cls}`);
};

Object.assign(ART, {
  boltseal: () => ({ vb: '0 0 200 120', svg:
    `<circle class="art-steel" cx="34" cy="56" r="11"/><rect class="art-steel" x="44" y="52" width="96" height="8" rx="2"/>` +
    `<rect class="art-hi" x="120" y="40" width="54" height="32" rx="6" style="stroke:var(--text-2);stroke-width:1"/>` +
    `<text x="147" y="54" text-anchor="middle" style="font:700 9px var(--font-sans);fill:#1b1b1b">H</text><text x="147" y="65" text-anchor="middle" style="font:600 6px var(--font-mono);fill:#1b1b1b">0 0 0 0 0 0</text>` +
    aLabel(34, 82, 'bolt head') + aLabel(90, 74, 'steel bolt') + aLabel(147, 86, 'locking barrel:') + aLabel(147, 96, 'unique number + "H" mark') +
    aLabel(100, 116, 'Pushed together it locks; only cutting removes it.', 'middle', 'art-label--sm') }),
  kingpinlock: () => ({ vb: '0 0 200 120', svg:
    `<rect class="art-body" x="10" y="18" width="180" height="12"/>` + aLabel(100, 13, 'underside of a parked trailer (side view)') +
    `<rect class="art-steel" x="94" y="30" width="12" height="30"/><rect class="art-steel" x="90" y="56" width="20" height="6" rx="1"/>` +
    `<rect class="art-hi" x="70" y="40" width="60" height="30" rx="4" style="stroke:var(--text-2);stroke-width:1"/>` +
    `<path class="art-line" d="M137 52 a8 8 0 0 1 16 0 v6"/><rect class="art-dark" x="133" y="56" width="24" height="18" rx="2"/>` +
    aLabel(100, 84, 'lock clamps around the kingpin') + aLabel(161, 70, 'key', 'start') +
    aLabel(100, 110, 'With it fitted, a fifth wheel can\'t couple to the trailer.', 'middle', 'art-label--sm') }),
  gladhandlock: () => ({ vb: '0 0 200 120', svg:
    `<path class="art-line" d="M8 60 H54"/><circle class="art-steel" cx="74" cy="60" r="20"/><circle class="art-inner" cx="74" cy="60" r="8"/>` +
    `<rect class="art-steel" x="92" y="54" width="16" height="12" rx="2"/>` + aLabel(46, 30, 'trailer glad hand (face)') +
    `<path class="art-hi" d="M120 34 H174 a8 8 0 0 1 8 8 V78 a8 8 0 0 1 -8 8 H120 Z" style="stroke:var(--text-2);stroke-width:1"/>` +
    `<circle class="art-dark" cx="160" cy="60" r="5"/><rect class="art-dark" x="158" y="60" width="4" height="10" rx="1"/>` +
    `<path class="art-arrow" d="M112 60 H118"/>` + aLabel(151, 97, 'lock cover over') + aLabel(151, 106, 'the coupling face') +
    aLabel(100, 118, 'No air line can connect, so the trailer brakes stay applied.', 'middle', 'art-label--sm') }),
  doorlock: () => ({ vb: '0 0 200 130', svg:
    `<rect class="art-body" x="30" y="8" width="140" height="104"/><path class="art-seam art-seam--strong" d="M100 8 V112"/>` +
    [46, 82, 118, 154].map((x) => `<rect class="art-steel" x="${x - 2}" y="10" width="4" height="100" rx="2"/>`).join('') +
    [82, 118].map((x) => `<path class="art-line" d="M${x} 60 v-6 h-16 v12 h16"/>`).join('') +
    `<rect class="art-hi" x="58" y="56" width="84" height="8" rx="3" style="stroke:var(--text-2);stroke-width:0.8"/><rect class="art-dark" x="94" y="64" width="12" height="11" rx="2"/>` +
    `<circle class="art-steel" cx="122" cy="76" r="3"/><rect class="art-hi" x="119" y="79" width="6" height="12" rx="2" style="stroke:var(--text-2);stroke-width:0.6"/>` +
    aLabel(30, 124, 'lock rods', 'start') + aLabel(130, 124, 'bar lock on the handles') + aLabel(129, 100, 'seal', 'start') }),
  tracker: () => ({ vb: '0 12 240 94', svg: aGround(240) + artVanBox(16, 222, { cut: true, cls: 'art-body--cut' }) +
    `<rect class="art-steel" x="214" y="22" width="10" height="8" rx="2"/>` +
    [40, 74, 108, 142].map((x) => `<rect class="art-cargo c2" x="${x}" y="58" width="30" height="30"/>`).join('') +
    `<rect class="art-hi" x="118" y="70" width="10" height="7" rx="1.5" style="stroke:var(--text-2);stroke-width:0.6"/>` +
    `<path class="art-arrow" d="M120 64 q3 -4 6 0 M117 60 q6 -8 12 0"/>` +
    aLabel(219, 18, 'visible unit', 'end') + aLabel(123, 48, 'covert tracker, hidden in the load') }),
  placards: () => ({ vb: '0 0 240 92', svg: artPlacard(30, '2.2') + artPlacard(90, 3) + artPlacard(150, 8) + artPlacard(210, 9) })
});

LIB_CATS.push(['security', 'Security & hazmat', 'shield']);
const LIB_SECURITY = [
  { id: 'boltseal', name: 'Bolt seal (high-security seal)', cat: 'security', art: 'boltseal', alt: 'Illustration of a bolt seal: a steel bolt and a locking barrel with a number and an H mark',
    short: 'A numbered, single-use seal on the trailer doors.',
    what: 'A steel bolt and a locking barrel. Once pushed together it can only be removed by cutting. Each seal has its own number. Seals that meet the ISO 17712 high-security standard are marked with an "H".',
    does: 'Shows whether the doors were opened since loading. It is tamper evidence, not a lock: a thief can cut it, but not without leaving a sign.',
    where: 'Applied by the shipper after loading; the number goes on the BOL. Checked at pickup, after stops where the trailer was left, and at delivery. CTPAT expects ISO 17712 high-security seals.',
    keys: ['Check it with View, Verify, Tug, Twist.', 'Seals are single-use: a number never appears on two trailers.', 'A number that doesn\'t match the BOL is reported, not fixed on the spot.'],
    lessons: ['security.m2.l2', 'secadvanced.m3.l1'], related: ['doorlock', 'dryvan'], terms: ['High-security seal', 'Seal discrepancy'] },
  { id: 'doorlock', name: 'Trailer door lock', cat: 'security', art: 'doorlock', alt: 'Illustration of trailer rear doors with lock rods, a bar lock across the handles and a seal',
    short: 'A lock across the rear door handles or lock rods.',
    what: 'A hardened bar or padlock that holds the door handles or lock rods closed. Many designs exist.',
    does: 'Slows a thief down. It doesn\'t prove the doors stayed shut: that is the seal\'s job, so loaded trailers usually have both.',
    where: 'High-value loads, drop yards and trailers left overnight. Parking with the doors against a wall or another trailer adds protection.',
    keys: ['A padlock slows thieves; a seal shows tampering.', 'Who holds the keys is recorded and limited.', 'Your company decides which loads need a lock.'],
    lessons: ['security.m2.l2', 'secadvanced.m2.l1', 'secexpert.m1.l2'], related: ['boltseal', 'kingpinlock'], terms: [] },
  { id: 'kingpinlock', name: 'Kingpin lock', cat: 'security', art: 'kingpinlock', alt: 'Illustration of a lock clamped around the kingpin under a parked trailer',
    short: 'Stops a tractor from coupling to a parked trailer.',
    what: 'A hardened lock that fits around or over a parked trailer\'s kingpin.',
    does: 'With it fitted, a tractor\'s fifth wheel can\'t lock onto the kingpin, so the trailer can\'t be hooked and pulled away.',
    where: 'Drop yards, customer lots and any loaded trailer left without a tractor.',
    keys: ['Remove it before a driver arrives to hook, or the pickup is delayed.', 'Keys are controlled like any other access.', 'A missing or damaged kingpin lock is reported to security.'],
    lessons: ['secadvanced.m2.l1'], related: ['kingpin', 'gladhandlock'], terms: [] },
  { id: 'gladhandlock', name: 'Glad-hand lock', cat: 'security', art: 'gladhandlock', alt: 'Illustration of a lock cover fitted over a trailer glad hand',
    short: 'Blocks the trailer\'s air connection.',
    what: 'A lockable cover that fits over a trailer\'s glad hand so an air line can\'t be connected.',
    does: 'Without air, the trailer\'s spring brakes stay applied, so the trailer can\'t easily be moved.',
    where: 'Parked trailers in yards and at customers, often together with a kingpin lock.',
    keys: ['Cheap and quick to fit.', 'Like any lock, it delays rather than stops a determined thief.', 'Record and control the keys.'],
    lessons: ['secadvanced.m2.l1', 'secexpert.m1.l2'], related: ['gladhands', 'kingpinlock'], terms: [] },
  { id: 'covert-tracker', name: 'Covert tracker', cat: 'security', art: 'tracker', alt: 'Illustration of a trailer cutaway with a small hidden tracker among the cargo and a visible telematics unit at the front',
    short: 'A hidden GPS device, separate from the visible telematics.',
    what: 'A small battery-powered GPS device hidden in the trailer or inside the freight. Only a few people know where it is.',
    does: 'If thieves find and disable the visible tracking unit, the covert tracker may still report a location that police can use for recovery.',
    where: 'High-value loads and high-risk lanes, as the security plan sets.',
    keys: ['Where trackers are placed is need-to-know.', 'Police handle recovery: nobody from the company chases.', 'Jammers can block GPS signals; several units going dark together is a warning sign.'],
    lessons: ['secadvanced.m5.l3', 'secexpert.m1.l2', 'secadvanced.m4.l4'], related: ['boltseal'], terms: ['Covert tracker'] },
  { id: 'placards', name: 'Hazmat placards', cat: 'security', art: 'placards', alt: 'Simplified drawings of four hazmat placards: green Division 2.2, red Class 3, black and white Class 8, striped Class 9',
    short: 'Diamond signs that show the hazard class of a load.',
    what: 'Diamond-shaped signs on all four sides of a vehicle carrying certain hazardous materials. The color, symbol and the class number in the bottom corner show the hazard. These drawings are simplified: some symbols are left out.',
    does: 'Tell emergency responders, inspectors and other drivers what is on board. A load that needs placards also needs a driver with the hazmat endorsement and correct shipping papers.',
    where: 'Some materials (49 CFR 172.504 Table 1) need placards in any amount; most others (Table 2) need them from 1,001 lb in non-bulk packages. Exceptions apply.',
    keys: ['Dispatch checks papers, placards and endorsement; safety confirms.', 'Never swap paperwork or skip placards to make a load work.', 'Exact designs are in 49 CFR 172, Subpart F.'],
    lessons: ['opsadvanced.m1.l3', 'opsadvanced.m4.l3'], related: ['tanker'], terms: ['Placard'] }
];
/* Items that other departments work with too, beyond the lessons each item
   links to (most items were first written for Maintenance lessons). Used by
   the Visual Library's department filter. */
const LIB_EXTRA_DEPTS = {
  operations: ['tractor', 'daycab', 'sleeper', 'straight', 'tow', 'dryvan', 'reefer', 'flatbed', 'stepdeck', 'rgn', 'tanker', 'chassis', 'container', 'doubles', 'dolly', 'reeferunit', 'liftgate', 'dock', 'eld', 'triangle', 'tandem', 'fifthwheel', 'kingpin', 'landinggear'],
  security: ['dryvan', 'reefer', 'eld', 'kingpin', 'gladhands', 'yard']
};
LIB_SECURITY.forEach((x) => { LIBRARY.push(x); LIB_MAP.set(x.id, x); (x.terms || []).forEach((t) => { if (!LIB_TERM.has(t.toLowerCase())) LIB_TERM.set(t.toLowerCase(), x); }); });
