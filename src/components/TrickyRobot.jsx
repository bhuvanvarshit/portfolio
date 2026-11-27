import { useEffect, useRef } from 'react';
import { useTricky } from '../context/TrickyContext';
import { rafThrottle, reducedMotion } from '../utils';

/**
 * Tricky, drawn as inline SVG. Animations live in animations.css and are driven by
 *   data-state   = idle | wave | think | fly | walk | swing | spin | jump | flip | dance | magic
 *   data-talking = true | false
 */
export default function TrickyRobot({ flying = false }) {
  const { robotState, talking } = useTricky();
  const svgRef = useRef(null);
  const eyesRef = useRef(null);
  const stateRef = useRef(robotState);
  stateRef.current = robotState;

  // Thinking tilts the eyes up via CSS, so drop any pointer-following offset.
  useEffect(() => {
    if (robotState === 'think' && eyesRef.current) eyesRef.current.style.transform = '';
  }, [robotState]);

  // Eyes follow the pointer (fine pointers only, never with reduced motion).
  useEffect(() => {
    if (reducedMotion() || !window.matchMedia('(pointer: fine)').matches) return undefined;
    const follow = rafThrottle((x, y) => {
      const svg = svgRef.current;
      const eyes = eyesRef.current;
      if (!svg || !eyes || stateRef.current === 'think') return;
      const rect = svg.getBoundingClientRect();
      if (!rect.width || rect.bottom < 0 || rect.top > window.innerHeight) return;
      const dx = (x - (rect.left + rect.width / 2)) / 400;
      const dy = (y - (rect.top + rect.height * 0.4)) / 400;
      const clamp = (v) => Math.max(-1, Math.min(1, v));
      eyes.style.transform = `translate(${(clamp(dx) * 5).toFixed(1)}px, ${(clamp(dy) * 4).toFixed(1)}px)`;
    });
    const onMove = (e) => follow(e.clientX, e.clientY);
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <svg ref={svgRef} className="tricky" viewBox="0 0 200 240" role="img" aria-label="Tricky, the portfolio guide robot" data-state={flying ? 'fly' : robotState} data-talking={String(talking)}>
      <ellipse className="tricky__shadow" cx="100" cy="230" rx="46" ry="6" />
      <g className="tricky__float">
        <g className="tricky__arm tricky__arm--left"><rect x="36" y="138" width="16" height="48" rx="8" /><circle cx="44" cy="190" r="9" /></g>
        <g className="tricky__arm tricky__arm--right">
          {/* Tricky's magic stick: held in the right hand, so it swings and waves with the arm */}
          <g className="tricky__stick">
            <line x1="160" y1="132" x2="160" y2="234" />
            <line x1="160" y1="132" x2="160" y2="234" />
            <path className="tricky__star" d="M160 112 L162.5 118.6 L169.5 118.9 L164 123.3 L165.9 130.1 L160 126.2 L154.1 130.1 L156 123.3 L150.5 118.9 L157.5 118.6 Z" />
            <g className="tricky__sparkles"><path d="M178 104v9M173.5 108.5h9" /><path d="M144 98v7M140.5 101.5h7" /><path d="M180 130v7M176.5 133.5h7" /></g>
          </g>
          <rect x="148" y="138" width="16" height="48" rx="8" /><circle cx="156" cy="190" r="9" />
        </g>
        <g className="tricky__jets"><path className="tricky__flame" d="M79 214 Q85 252 91 214 Z" /><path className="tricky__flame" d="M109 214 Q115 252 121 214 Z" /></g>
        <rect className="tricky__leg tricky__leg--l" x="76" y="198" width="18" height="16" rx="6" />
        <rect className="tricky__leg tricky__leg--r" x="106" y="198" width="18" height="16" rx="6" />
        <rect className="tricky__body" x="58" y="124" width="84" height="76" rx="24" />
        <path className="tricky__circuit" d="M72 140v18h12M128 140v18h-12M72 184h24M128 184h-24" />
        <circle className="tricky__node" cx="72" cy="140" r="2.5" /><circle className="tricky__node" cx="128" cy="140" r="2.5" />
        <circle className="tricky__ring" cx="100" cy="162" r="14" />
        <circle className="tricky__chest" cx="100" cy="162" r="8" />
        <rect className="tricky__pod" x="46" y="126" width="20" height="14" rx="7" /><rect className="tricky__pod" x="134" y="126" width="20" height="14" rx="7" />
        <g className="tricky__headgroup">
          <g className="tricky__antenna"><line x1="100" y1="34" x2="100" y2="56" /><circle className="tricky__bulb" cx="100" cy="28" r="7" /></g>
          <rect className="tricky__pod" x="35" y="80" width="12" height="28" rx="6" /><rect className="tricky__pod" x="153" y="80" width="12" height="28" rx="6" />
          <rect className="tricky__head" x="44" y="54" width="112" height="76" rx="28" />
          <rect className="tricky__face" x="56" y="66" width="88" height="52" rx="20" />
          <g ref={eyesRef} className="tricky__eyes"><rect className="tricky__eye" x="72" y="82" width="18" height="22" rx="9" /><rect className="tricky__eye" x="110" y="82" width="18" height="22" rx="9" /></g>
          <circle className="tricky__cheek" cx="66" cy="108" r="5" /><circle className="tricky__cheek" cx="134" cy="108" r="5" />
          <path className="tricky__mouth" d="M88 108 Q100 116 112 108" />
          <g className="tricky__think"><circle cx="160" cy="48" r="3" /><circle cx="170" cy="36" r="4" /><circle cx="182" cy="22" r="5" /></g>
        </g>
      </g>
    </svg>
  );
}
