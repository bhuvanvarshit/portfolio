/* Maps a line of Tricky's speech to the name of its pre-recorded audio file.
   Pure and dependency-free so the build script (scripts/collect-voice-lines.mjs) and the browser agree. */
export const normalizeLine = (text) => String(text).replace(/\s+/g, ' ').trim();

export function lineKey(text) {
  const t = normalizeLine(text);
  let h = 0x811c9dc5;                                   // FNV-1a hash
  for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 0x01000193) >>> 0;
  return h.toString(36) + t.length.toString(36);
}
