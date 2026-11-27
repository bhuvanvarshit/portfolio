/* ==========================================================================
   Tricky's voice.

   Every line Tricky normally says is pre-recorded as an MP3 in public/assets/voice (made with
   scripts/make_voice.py using Microsoft's cute neural "Ana" voice). Playing a file is smooth and
   sounds the same on every device. Any line without a recording falls back to the browser's
   built-in Web Speech API. A little WebAudio "beep-boop" adds the robot flavour.

   Browsers only allow sound after the visitor has clicked, tapped or pressed a key once,
   so TrickyContext calls unlockAudio() on that first gesture.
   ========================================================================== */

import { asset } from './utils';
import { lineKey } from './voiceKey';
import RECORDED from './data/voice-keys.json';

const recorded = new Set(RECORDED);
const player = typeof Audio !== 'undefined' ? new Audio() : null;
const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
export const voiceSupported = Boolean(player) || (Boolean(synth) && typeof SpeechSynthesisUtterance !== 'undefined');
const canSynth = Boolean(synth) && typeof SpeechSynthesisUtterance !== 'undefined';

/* Voices that sound bright and friendly, best first. */
const FRIENDLY = /zira|aria|jenny|samantha|susan|hazel|karen|tessa|moira|victoria|fiona|heera|neerja|female/i;

let voices = [];
function loadVoices() { voices = synth ? synth.getVoices() : []; }
if (synth) {
  loadVoices();
  if (synth.addEventListener) synth.addEventListener('voiceschanged', loadVoices);
}

function pickVoice() {
  const english = voices.filter((v) => /^en/i.test(v.lang));
  // Local voices honour `pitch`; some cloud voices ignore it, so try those first.
  return (
    english.find((v) => v.localService && FRIENDLY.test(v.name)) ||
    english.find((v) => FRIENDLY.test(v.name)) ||
    english.find((v) => v.localService) ||
    english[0] ||
    null
  );
}

/** Keep the spoken text natural: no symbols or code-ish characters read aloud. */
const clean = (text) => text.replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/…/g, '...').replace(/\s+/g, ' ').trim();

/** Browser-voice fallback for lines that have no recording. Gentler pitch than before: extreme pitch sounds choppy. */
function speakWithBrowser(text, { onStart, onEnd } = {}) {
  if (!canSynth) { if (onEnd) onEnd(); return; }
  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(clean(text));
  const voice = pickVoice();
  if (voice) { utterance.voice = voice; utterance.lang = voice.lang; } else { utterance.lang = 'en-US'; }
  utterance.pitch = 1.3;
  utterance.rate = 1.0;
  utterance.volume = 1;
  let finished = false;
  const done = () => { if (!finished) { finished = true; if (onEnd) onEnd(); } };
  utterance.onstart = () => { if (onStart) onStart(); };
  utterance.onend = done;
  utterance.onerror = done;
  // Chrome sometimes drops an utterance queued in the same tick as cancel(); a short delay avoids that.
  setTimeout(() => { try { synth.speak(utterance); } catch (e) { done(); } }, 50);
}

/**
 * Say `text` out loud in Tricky's voice, replacing anything still being spoken.
 * onStart / onEnd let the robot's mouth follow the real speech.
 */
export function speak(text, { onStart, onEnd } = {}) {
  if (!voiceSupported) return false;
  stopSpeaking();
  const key = lineKey(text);
  if (player && recorded.has(key)) {
    let finished = false;
    const done = () => { if (!finished) { finished = true; if (onEnd) onEnd(); } };
    player.onplaying = () => { if (onStart) onStart(); };
    player.onended = done;
    const fallback = () => {                       // file missing or blocked: use the browser voice instead
      if (finished) return;
      finished = true;
      speakWithBrowser(text, { onStart, onEnd });
    };
    player.onerror = fallback;
    player.src = asset(`assets/voice/${key}.mp3`);
    player.play().catch((e) => { if (e && e.name !== 'AbortError') fallback(); });
    return true;
  }
  speakWithBrowser(text, { onStart, onEnd });
  return true;
}

export function stopSpeaking() {
  if (player) { player.onended = null; player.onerror = null; player.onplaying = null; player.pause(); }
  if (canSynth) synth.cancel();
}

/* ---------- Robot beeps ---------- */
let audio = null;

/** Call from a user gesture (click / tap / key) so the browser lets sound play. */
export function unlockAudio() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audio) audio = new Ctx();
    if (audio.state === 'suspended') audio.resume();
  } catch (e) { /* audio unavailable */ }
}

const CHIRPS = {
  hello: [660, 880, 1320],
  boop: [880, 520],
  whee: [520, 780, 1040, 1560],
  tada: [784, 988, 1175, 1568]
};

/** A short, quiet "beep-boop". Does nothing until audio has been unlocked. */
export function chirp(kind = 'boop') {
  if (!audio || audio.state !== 'running') return;
  const notes = CHIRPS[kind] || CHIRPS.boop;
  const start = audio.currentTime + 0.01;
  notes.forEach((freq, i) => {
    const t = start + i * 0.085;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.05, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);
    osc.stop(t + 0.1);
  });
}
