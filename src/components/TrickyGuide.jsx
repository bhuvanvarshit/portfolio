import { useCallback, useEffect, useRef, useState } from 'react';
import { useTricky } from '../context/TrickyContext';
import { useSite } from '../context/SiteContext';
import { reducedMotion } from '../utils';
import Bubble from './Bubble';
import TrickyRobot from './TrickyRobot';

/* Where Tricky hovers while he explains each section: which side of the screen and how far down (0 = top, 1 = bottom). */
const SPOTS = {
  home: { side: 'left', y: 0.92 },
  about: { side: 'right', y: 0.5 },
  skills: { side: 'left', y: 0.72 },
  projects: { side: 'right', y: 0.26 },
  experience: { side: 'left', y: 0.5 },
  beyond: { side: 'left', y: 0.28 },
  contact: { side: 'right', y: 0.5 }
};
const FALLBACK_SPOT = { side: 'right', y: 0.78 };
const MARGIN = 16;
const GAP = 10;

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const ease = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);   // ease in-out cubic

/**
 * Floating guide. Once the hero scrolls away, Tricky takes off from the hero robot and FLIES to a spot
 * beside whichever section he is explaining (an arc through the air with a jet flame and a sparkle trail),
 * then hovers there and talks. Scrolling back to the top sends him home into the hero.
 * The avatar and the speech bubble are positioned with CSS variables set here (see .guide in style.css).
 */
export default function TrickyGuide() {
  const { heroVisible, toggleGuide, announce, section } = useTricky();
  const { toastText, toastVisible } = useSite();
  const rootRef = useRef(null);
  const avatarRef = useRef(null);
  const sparksRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [flying, setFlying] = useState(false);

  const pos = useRef({ x: 0, y: 0 });     // where the avatar currently rests (viewport px, top-left)
  const anim = useRef(null);              // the flight in progress, if any
  const frame = useRef(0);
  const shown = useRef(false);
  const sectionRef = useRef(section);
  sectionRef.current = section;

  const avatarSize = () => (avatarRef.current ? avatarRef.current.offsetWidth : 82);

  /** Rest the avatar at `p` and put the speech bubble above or below it, on the matching side. */
  const place = useCallback((p) => {
    const root = rootRef.current;
    if (!root) return;
    const size = avatarSize();
    const above = p.y + size / 2 > window.innerHeight * 0.42;
    pos.current = { x: p.x, y: p.y };
    root.style.setProperty('--fx', `${p.x}px`);
    root.style.setProperty('--fy', `${p.y}px`);
    root.style.setProperty('--bside', `${MARGIN}px`);
    root.style.setProperty('--bbottom', `${window.innerHeight - p.y + GAP}px`);
    root.style.setProperty('--btop', `${p.y + size + GAP}px`);
    root.dataset.side = p.side || 'right';
    root.dataset.vert = above ? 'above' : 'below';
  }, []);

  const spotFor = useCallback((id) => {
    const size = avatarSize();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const s = SPOTS[id] || FALLBACK_SPOT;
    const y = vw < 700 ? Math.max(s.y, 0.78) : s.y;                 // phones: stay low so the bubble fits above
    return {
      side: s.side,
      x: s.side === 'left' ? MARGIN : vw - size - MARGIN,
      y: clamp(Math.round(vh * y - size / 2), 100, vh - size - MARGIN)
    };
  }, []);

  const heroSpot = useCallback(() => {
    const el = document.querySelector('.hero__robot');
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const size = avatarSize();
    return { side: 'right', x: r.left + r.width / 2 - size / 2, y: clamp(r.top + r.height * 0.4 - size / 2, -size, window.innerHeight) };
  }, []);

  /** A little cyan-and-gold spark that fades behind the flying robot. */
  const spark = useCallback(() => {
    const el = avatarRef.current;
    const layer = sparksRef.current;
    if (!el || !layer) return;
    const r = el.getBoundingClientRect();
    const s = document.createElement('span');
    s.className = 'guide__spark';
    s.style.left = `${r.left + r.width / 2 + (Math.random() * 20 - 10)}px`;
    s.style.top = `${r.top + r.height * 0.82 + (Math.random() * 10 - 5)}px`;
    layer.appendChild(s);
    const drift = Math.random() * 30 - 15;
    const a = s.animate(
      [{ opacity: 0.95, transform: 'translate(0, 0) scale(1)' }, { opacity: 0, transform: `translate(${drift}px, ${18 + Math.random() * 22}px) scale(.1)` }],
      { duration: 700, easing: 'ease-out' }
    );
    a.onfinish = () => s.remove();
  }, []);

  /** Fly from wherever Tricky is to `to`, along a curved path, leaning into the turn. */
  const flyTo = useCallback((to, onDone) => {
    const el = avatarRef.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    let from = pos.current;
    if (anim.current) {                                  // interrupted mid-flight: start from where he is now
      const r = el.getBoundingClientRect();
      from = { x: r.left + (r.width - avatarSize()) / 2, y: r.top + (r.height - avatarSize()) / 2 };
      const old = anim.current;
      anim.current = null;
      old.onfinish = null;
      old.cancel();
    }
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dist = Math.hypot(dx, dy);
    place(to);                                           // the resting position is the destination
    if (reducedMotion() || dist < 6 || typeof el.animate !== 'function') { setFlying(false); if (onDone) onDone(); return; }

    setFlying(true);
    const N = 32;
    const lift = Math.min(150, dist * 0.28);             // how high the arc bows upward
    const pts = [];
    for (let i = 0; i <= N; i++) {
      const e = ease(i / N);
      pts.push({ x: from.x + dx * e, y: from.y + dy * e - Math.sin(Math.PI * e) * lift });
    }
    const horizontal = dist ? Math.abs(dx) / dist : 0;
    const frames = pts.map((p, i) => {
      const vx = pts[Math.min(N, i + 1)].x - pts[Math.max(0, i - 1)].x;
      const lean = clamp((vx / ((dist / N) * 6 || 1)) * 22 * horizontal, -18, 18);   // lean into the direction of travel
      return { translate: `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`, rotate: `${lean.toFixed(1)}deg`, offset: i / N };
    });
    const flight = el.animate(frames, { duration: Math.round(Math.min(2200, 1000 + dist * 0.8)), easing: 'linear' });
    anim.current = flight;

    let last = 0;
    const trail = (t) => {
      if (anim.current !== flight) return;
      if (t - last > 38) { last = t; spark(); }
      frame.current = requestAnimationFrame(trail);
    };
    frame.current = requestAnimationFrame(trail);

    flight.onfinish = () => {
      if (anim.current !== flight) return;
      anim.current = null;
      cancelAnimationFrame(frame.current);
      setFlying(false);
      if (onDone) onDone();
    };
  }, [place, spark]);

  /* Follow the story: fly to the current section, or home to the hero. */
  useEffect(() => {
    if (heroVisible) {
      if (!shown.current) return;
      const home = heroSpot();
      const hide = () => { shown.current = false; setVisible(false); };
      if (home) flyTo(home, hide); else hide();
      return;
    }
    if (!shown.current) {                                // take off from the hero robot
      const start = heroSpot() || spotFor(sectionRef.current);
      place(start);
      shown.current = true;
      setVisible(true);
    }
    flyTo(spotFor(section));
  }, [heroVisible, section, flyTo, place, spotFor, heroSpot]);

  /* Keep the resting spot right when the window is resized. */
  useEffect(() => {
    let timer;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (shown.current && !anim.current) place(spotFor(sectionRef.current));
      }, 150);
    };
    window.addEventListener('resize', onResize);
    return () => { window.removeEventListener('resize', onResize); clearTimeout(timer); cancelAnimationFrame(frame.current); };
  }, [place, spotFor]);

  return (
    <>
      <aside ref={rootRef} className={visible ? 'guide is-visible' : 'guide'} data-side="right" data-vert="above" data-flying={String(flying)} aria-label="Tricky, portfolio guide">
        <Bubble variant="guide" />
        <button ref={avatarRef} className="guide__avatar" type="button" aria-label="Talk to Tricky" onClick={toggleGuide}>
          <span aria-hidden="true"><TrickyRobot flying={flying} /></span>
        </button>
        <div ref={sparksRef} className="guide__sparks" aria-hidden="true"></div>
      </aside>

      {/* Screen-reader announcements for Tricky's speech and toasts */}
      <p className="sr-only" role="status" aria-live="polite">{announce}</p>
      <div className={toastVisible ? 'toast is-visible' : 'toast'} role="status" aria-live="polite">{toastText}</div>
    </>
  );
}
