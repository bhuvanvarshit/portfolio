// Lists every line Tricky can say, so scripts/make_voice.py can record them.
// Run: node scripts/collect-voice-lines.mjs
import { writeFileSync } from 'node:fs';
import { SCRIPT, ACTS, POKE_FIRST, LINES } from '../src/data/tricky.js';
import { PROJECTS, TABS } from '../src/data/projects.js';
import { tabIntro, explainTech, explainStep, explainLayer } from '../src/data/explainers.js';
import { lineKey, normalizeLine } from '../src/voiceKey.js';

const lines = new Set();
const add = (t) => { if (t && normalizeLine(t)) lines.add(normalizeLine(t)); };

Object.values(SCRIPT).forEach((s) => add(s.text));
Object.values(ACTS).forEach((a) => a.lines.forEach(add));
add(POKE_FIRST);
Object.values(LINES).forEach(add);

// The project pop-up (mirrors what ProjectModal.jsx asks Tricky to say)
for (const p of PROJECTS) {
  add(`Hi! I'm Tricky. Let me show you around ${p.name}. ${tabIntro(p, 'overview')}`);
  TABS.forEach((t) => add(tabIntro(p, t.key)));
  add(p.overview[0]); if (p.overview[1]) add(p.overview[1]);
  p.role.forEach((t) => add(`Part of Bhuvan's role: ${t}`));
  p.features.forEach((t) => add(`One of the main features: ${t}`));
  p.tech.forEach((t) => add(explainTech(t)));
  p.implementation.forEach((_, i) => add(explainStep(p.implementation, i)));
  p.internals.forEach((_, i) => add(explainStep(p.internals, i)));
  p.architecture.forEach((_, i) => add(explainLayer(p.architecture, i)));
  p.challenges.forEach((c) => add(`Challenge: ${c.challenge} What Bhuvan learned: ${c.learning}`));
  p.screenshots.forEach((s) => add(`${s.caption || 'Screenshot'}: ${s.alt || ''}`));
}

const out = [...lines].map((text) => ({ key: lineKey(text), text }));
writeFileSync(new URL('./voice-lines.json', import.meta.url), JSON.stringify(out, null, 2));
console.log(out.length + ' lines written to scripts/voice-lines.json');
