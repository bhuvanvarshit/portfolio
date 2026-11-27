export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** localStorage that never throws (private windows, blocked storage). */
export const store = {
  get(key) { try { return window.localStorage.getItem('pf:' + key); } catch (e) { return null; } },
  set(key, value) { try { window.localStorage.setItem('pf:' + key, value); } catch (e) { /* storage unavailable */ } }
};

/** Run `fn` at most once per animation frame (scroll / resize / pointer handlers). */
export function rafThrottle(fn) {
  let queued = false;
  return function (...args) {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; fn.apply(this, args); });
  };
}

/** Public-folder URL that works from every route (root-relative, honours vite's `base`). */
export const asset = (path) => import.meta.env.BASE_URL + String(path).replace(/^\/+/, '');

/** Smooth-scroll to a section and move focus there for keyboard / screen-reader users. */
export function scrollToSection(id, { updateHash = true } = {}) {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
  if (updateHash && history.pushState) history.pushState(null, '', '#' + id);
  target.focus({ preventScroll: true });
}

export const pad = (n) => String(n).padStart(2, '0');

/** "1 year 8 months" style duration between two dates. */
export function formatTenure(from, to = new Date()) {
  let months = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
  if (to.getDate() < from.getDate()) months -= 1;
  if (months < 1) return 'Less than a month';
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts = [];
  if (years) parts.push(years + (years === 1 ? ' year' : ' years'));
  if (rest) parts.push(rest + (rest === 1 ? ' month' : ' months'));
  return parts.join(' ');
}

/** "1 yr 7 mos" style duration, for compact badges. */
export function formatTenureShort(from, to = new Date()) {
  let months = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
  if (to.getDate() < from.getDate()) months -= 1;
  if (months < 1) return '< 1 mo';
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts = [];
  if (years) parts.push(years + (years === 1 ? ' yr' : ' yrs'));
  if (rest) parts.push(rest + (rest === 1 ? ' mo' : ' mos'));
  return parts.join(' ');
}
