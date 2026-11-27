import { useEffect, useRef, useState } from 'react';
import { reducedMotion } from '../utils';

/** True once the element has entered the viewport (observed once; immediately when motion is reduced). */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window) || reducedMotion()) {
      setVisible(true);
      return undefined;
    }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setVisible(true); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return [ref, visible];
}

/**
 * Renders `as` (default div) with the scroll-reveal classes. It adds no wrapper element,
 * so the DOM stays identical to the original markup.
 *   from  - where it comes from: 'up' (default), 'left', 'right', 'scale' (up + slight zoom-in) or 'fade'
 *   index - staggers siblings: 100ms per step, capped at 600ms
 */
export default function Reveal({ as: Tag = 'div', className = '', from = 'up', index, style: extraStyle, children, ...rest }) {
  const [ref, visible] = useReveal();
  const classes = [className, 'reveal', `reveal--${from}`, visible ? 'is-visible' : ''].filter(Boolean).join(' ');
  const style = index === undefined && !extraStyle ? undefined : { ...(index === undefined ? null : { '--delay': Math.min(index * 100, 600) + 'ms' }), ...extraStyle };
  return <Tag ref={ref} className={classes} style={style} {...rest}>{children}</Tag>;
}
