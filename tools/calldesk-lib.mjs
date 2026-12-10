// Shared by tools/calldesk-audio.mjs (makes the Call Desk clips) and
// tools/check.mjs (fails when a clip is missing or its text has changed).
import { createHash } from 'node:crypto';

export const SPEAKERS = { a: 3, c: 120 };
const RECIPE = 3; // bump when the audio recipe changes, to force regeneration

// How a line is read aloud: unit numbers in pairs, road names spelled, money in words.
export function speakable(line) {
  const l = Array.isArray(line) ? line[1] : line;
  return l
    .replace(/\bTR-(\d\d)(\d\d)\b/g, (m, a, b) => `T R ${a} ${b.replace(/^0/, 'oh ')}`)
    .replace(/\bT-(\d\d)(\d\d)\b/g, (m, a, b) => `T ${a} ${b.replace(/^0/, 'oh ')}`)
    .replace(/\bI-(\d+)/g, 'I $1')
    .replace(/\bUS-(\d+)/g, 'U S $1')
    .replace(/\$([\d,]+)/g, (m, n) => `${n.replace(/,/g, '')} dollars`)
    .replace(/\bDEF\b/g, 'D E F');
}

// A repeatable 0..1 number per clip and position, so pauses vary but never change between runs.
const rnd = (id, i) => parseInt(createHash('sha1').update(`${id}:${i}`).digest('hex').slice(0, 8), 16) / 0xffffffff;

// Every clip in the case list, split into the phrases that are voiced one by one.
// Drivers: a real pause at each "…", uneven gaps between sentences and a slightly
// different pace per line, so they sound rushed and shaken. Vendors stay steady.
export function clips(CALLDESK) {
  const out = [];
  for (const c of CALLDESK) {
    const adv = c.level !== 'Beginner';
    const add = (clip, ring) => {
      const driver = clip.who.startsWith('Driver');
      const parts = [];
      clip.lines.forEach((line, li) => {
        const segs = speakable(line).split(/\s*…\s*/).filter(Boolean);
        const rate = driver ? +(0.86 + rnd(clip.id, li) * 0.1).toFixed(2) : 1.0;
        segs.forEach((t, si) => {
          const last = si === segs.length - 1; const r = rnd(clip.id, `${li}.${si}`);
          const pause = !driver ? 0.35 : last ? +(0.15 + r * 0.45).toFixed(2) : +(0.45 + r * 0.45).toFixed(2);
          parts.push({ t, rate: last || !driver ? rate : +(rate + 0.04).toFixed(2), pause });
        });
      });
      out.push({ id: clip.id, voice: clip.voice, ring, parts, noise: driver ? (adv ? 0.07 : 0.04) : 0.025 });
    };
    add(c.call, true); add(c.answer, false);
    c.updates.filter((u) => u.kind === 'call').forEach((u) => add(u.clip, true));
  }
  return out;
}

export const clipHash = (k) => createHash('sha1').update(JSON.stringify([RECIPE, k.voice, k.ring, k.parts, k.noise])).digest('hex').slice(0, 16);
