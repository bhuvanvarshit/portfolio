import { useRef, useState } from 'react';
import Icon from './Icon';
import { asset } from '../utils';

/* 3D screenshot carousel: the active screenshot sits in front, its neighbours sit behind it on either side.
   Click a side screenshot, rest the mouse on it, use the arrows / arrow keys, or swipe to move. It loops. */

const HOVER_DELAY = 220;   // ms the pointer must rest on a side screenshot before it comes forward
const HOVER_UNLOCK = 36;   // px the pointer must travel after a move before hover can switch again
const SWIPE = 40;          // px of horizontal drag that counts as a swipe

export default function ShotCarousel3D({ shots, name }) {
  const n = shots.length;
  const [active, setActive] = useState(0);
  const hover = useRef({ timer: 0, lock: null });
  const drag = useRef(null);

  const go = (i) => setActive(((i % n) + n) % n);
  const step = (d) => go(active + d);

  // Signed distance from the active shot, wrapped so the carousel loops: -n/2 ... n/2.
  const offsetOf = (i) => {
    let o = (i - active) % n;
    if (o < -n / 2) o += n;
    if (o >= n / 2) o -= n;
    return o;
  };
  const posOf = (o) => (o === 0 ? 'center' : o === -1 ? 'left' : o === 1 ? 'right' : o < 0 ? 'far-left' : 'far-right');

  /* Hover: a side screenshot comes forward once the pointer rests on it. After a move the pointer is
     left over the shot that just went back, so hover stays locked until the pointer travels a little. */
  const cancelHover = () => { clearTimeout(hover.current.timer); hover.current.timer = 0; };
  const onCardMove = (e, i) => {
    if (e.pointerType !== 'mouse') return;
    const h = hover.current;
    if (h.lock) {
      if (Math.hypot(e.clientX - h.lock.x, e.clientY - h.lock.y) < HOVER_UNLOCK) return;
      h.lock = null;
    }
    cancelHover();
    h.timer = setTimeout(() => {
      h.timer = 0;
      h.lock = { x: e.clientX, y: e.clientY };
      go(i);
    }, HOVER_DELAY);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
  };

  const onPointerDown = (e) => { drag.current = { x: e.clientX, y: e.clientY }; };
  const onPointerUp = (e) => {
    const d = drag.current;
    drag.current = null;
    if (!d || e.pointerType === 'mouse') return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(e.clientY - d.y)) step(dx < 0 ? 1 : -1);
  };

  const current = shots[active];

  return (
    <div className="stage3d" role="group" aria-roledescription="carousel" aria-label={`${name} screenshots`}>
      <div
        className="stage3d__viewport"
        tabIndex={0}
        aria-label="Screenshots. Use the left and right arrow keys to change the screenshot."
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { drag.current = null; }}
        onPointerLeave={() => { cancelHover(); hover.current.lock = null; }}
      >
        {shots.map((s, i) => {
          const o = offsetOf(i);
          const pos = posOf(o);
          const isCenter = pos === 'center';
          const isSide = pos === 'left' || pos === 'right';
          return (
            <figure className={`stage3d__card is-${pos}`} key={s.src} aria-hidden={isCenter || isSide ? undefined : true}>
              {isSide
                ? (
                  <button
                    className="stage3d__btn"
                    type="button"
                    aria-label={`Show ${s.caption || 'screenshot'}`}
                    onClick={() => { cancelHover(); go(i); }}
                    onPointerMove={(e) => onCardMove(e, i)}
                    onPointerLeave={cancelHover}
                  >
                    <img src={asset(s.src)} alt="" width="720" height="1595" loading="lazy" decoding="async" draggable="false" />
                  </button>
                )
                : <img src={asset(s.src)} alt={isCenter ? (s.alt || `${name} screenshot`) : ''} width="720" height="1595" loading="lazy" decoding="async" draggable="false" />}
            </figure>
          );
        })}
      </div>

      <div className="stage3d__bar">
        <button className="icon-btn" type="button" aria-label="Previous screenshot" onClick={() => step(-1)}><Icon name="chev-l" /></button>
        <p className="stage3d__caption" aria-live="polite">
          <strong>{current.caption}</strong>
          <span>{active + 1} / {n}</span>
        </p>
        <button className="icon-btn" type="button" aria-label="Next screenshot" onClick={() => step(1)}><Icon name="chev-r" /></button>
      </div>
    </div>
  );
}
