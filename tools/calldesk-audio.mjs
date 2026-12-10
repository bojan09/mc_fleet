// Makes the Call Desk audio: node tools/calldesk-audio.mjs [--all]
// Needs: build first (node tools/build.mjs), ffmpeg, and Piper TTS
// (pip install piper-tts) with the en_US-libritts_r-medium voice in
// PIPER_VOICE_DIR (default: ./.piper). Only clips whose text changed are made
// again; audio/calldesk/manifest.json records what each file was made from.
// Voice: Piper "libritts_r" medium, trained on LibriTTS-R (CC BY 4.0).
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { loadAcademy, root } from './load.mjs';
import { SPEAKERS, clips, clipHash } from './calldesk-lib.mjs';

const { CALLDESK } = loadAcademy(['CALLDESK']);
const dir = join(root, 'audio', 'calldesk'); mkdirSync(dir, { recursive: true });
const mfile = join(dir, 'manifest.json');
const manifest = existsSync(mfile) ? JSON.parse(readFileSync(mfile, 'utf8')) : {};
const voiceDir = process.env.PIPER_VOICE_DIR || join(root, '.piper');
const model = join(voiceDir, 'en_US-libritts_r-medium.onnx');
const all = process.argv.includes('--all');
const tmp = mkdtempSync(join(tmpdir(), 'calldesk-'));
const ff = (args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args]);
const R = '22050';

// Two US-style rings (440 + 480 Hz), 1.6 s on, 1.2 s off.
const ring1 = join(tmp, 'ring1.wav'); const ring = join(tmp, 'ring.wav');
ff(['-f', 'lavfi', '-i', `sine=f=440:d=1.6:r=${R}`, '-f', 'lavfi', '-i', `sine=f=480:d=1.6:r=${R}`, '-filter_complex', '[0][1]amix=inputs=2,volume=0.5,afade=t=in:d=0.02,afade=t=out:st=1.55:d=0.05,apad=pad_dur=1.2', '-ac', '1', ring1]);
ff(['-i', ring1, '-i', ring1, '-filter_complex', '[0][1]concat=n=2:v=0:a=1', ring]);

let made = 0;
for (const k of clips(CALLDESK)) {
  const h = clipHash(k); const out = join(dir, `${k.id}.mp3`);
  if (!all && manifest[k.id] === h && existsSync(out)) continue;
  const raw = join(tmp, `${k.id}.wav`); const call = join(tmp, `${k.id}-call.wav`);
  // Voice each phrase on its own, then join them with the planned silences.
  const segFiles = k.parts.map((part, i) => {
    const txt = join(tmp, `${k.id}-${i}.txt`); const wav = join(tmp, `${k.id}-${i}.wav`); const padded = join(tmp, `${k.id}-${i}p.wav`);
    writeFileSync(txt, part.t + '\n');
    execFileSync('python3', ['-m', 'piper', '-m', model, '-c', model + '.json', '-s', String(SPEAKERS[k.voice]), '--sentence-silence', '0.12', '--length-scale', String(part.rate), '--noise-scale', '0.8', '--noise-w-scale', '0.95', '-i', txt, '-f', wav], { stdio: ['ignore', 'ignore', 'inherit'] });
    ff(['-i', wav, '-af', `aresample=${R},apad=pad_dur=${part.pause}`, '-ac', '1', padded]);
    return padded;
  });
  ff([...segFiles.flatMap((f) => ['-i', f]), '-filter_complex', `${segFiles.map((f, i) => `[${i}]`).join('')}concat=n=${segFiles.length}:v=0:a=1`, '-ac', '1', raw]);
  const dur = parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', raw]).toString());
  // Phone line (300-3400 Hz band, light compression) over a faint road hum.
  ff(['-i', raw, '-f', 'lavfi', '-i', `anoisesrc=color=brown:amplitude=0.5:r=${R}:d=${(dur + 2).toFixed(2)}`, '-filter_complex',
    `[0]aresample=${R},adelay=400,apad=pad_dur=1.2,highpass=f=300,lowpass=f=3400,acompressor=threshold=-18dB:ratio=3[v];[1]lowpass=f=500,volume=${k.noise}[n];[v][n]amix=inputs=2:duration=shortest:normalize=0,highpass=f=250,lowpass=f=3600`, '-ac', '1', call]);
  const vd = spawnSync('ffmpeg', ['-i', call, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' }).stderr || '';
  const peak = parseFloat((vd.match(/max_volume: (-?[\d.]+)/) || [0, '0'])[1]);
  const gain = (-1 - peak).toFixed(1);
  if (k.ring) ff(['-i', ring, '-i', call, '-filter_complex', `[1]volume=${gain}dB[c];[0][c]concat=n=2:v=0:a=1`, '-ar', R, '-ac', '1', '-b:a', '40k', out]);
  else ff(['-i', call, '-af', `volume=${gain}dB`, '-ar', R, '-ac', '1', '-b:a', '40k', out]);
  manifest[k.id] = h; made++;
  console.log(`made ${k.id}.mp3`);
}
for (const id of Object.keys(manifest)) if (!clips(CALLDESK).some((k) => k.id === id)) delete manifest[id];
writeFileSync(mfile, JSON.stringify(manifest, null, 2) + '\n');
rmSync(tmp, { recursive: true, force: true });
console.log(`${made} clip(s) made, ${Object.keys(manifest).length} in the manifest.`);
