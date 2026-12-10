// Shared by tools/calldesk-audio.mjs (makes the Call Desk clips) and
// tools/check.mjs (fails when a clip is missing or its text has changed).
import { createHash } from 'node:crypto';

export const SPEAKERS = { a: 3, c: 120 };
const RECIPE = 2; // bump when the audio recipe changes, to force regeneration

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

// Every clip in the case list, with how it should sound.
export function clips(CALLDESK) {
  const out = [];
  for (const c of CALLDESK) {
    const adv = c.level !== 'Beginner';
    const add = (clip, ring) => {
      const driver = clip.who.startsWith('Driver');
      out.push({ id: clip.id, voice: clip.voice, ring, text: clip.lines.map(speakable),
        rate: driver ? 0.93 : 1.0, noise: driver ? (adv ? 0.07 : 0.04) : 0.025 });
    };
    add(c.call, true); add(c.answer, false);
    c.updates.filter((u) => u.kind === 'call').forEach((u) => add(u.clip, true));
  }
  return out;
}

export const clipHash = (k) => createHash('sha1').update(JSON.stringify([RECIPE, k.voice, k.ring, k.text, k.rate, k.noise])).digest('hex').slice(0, 16);
