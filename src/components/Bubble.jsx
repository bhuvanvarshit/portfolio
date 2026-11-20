import { useEffect, useRef } from 'react';
import { TOUR } from '../data/tricky';
import { useTricky } from '../context/TrickyContext';

/**
 * Tricky's speech bubble. `variant` is 'hero' (big, beside the mascot) or 'guide' (floating widget).
 * Both share the same tour buttons; the guide bubble also has the mute switch.
 */
export default function Bubble({ variant }) {
  const { text, pulse, tour, muted, voiceOn, voiceSupported, guideOpen, startTour, prev, next, endTour, toggleMute, toggleVoice } = useTricky();
  const ref = useRef(null);
  const isGuide = variant === 'guide';
  const lastStep = tour.step === TOUR.length - 1;

  // Restart the pop-in animation whenever Tricky starts a new line.
  // (Class is toggled on the element directly so keyboard focus on the buttons is never lost.)
  useEffect(() => {
    const el = ref.current;
    if (!el || pulse[variant] === 0) return;
    el.classList.remove('is-new');
    void el.offsetWidth;
    el.classList.add('is-new');
  }, [pulse, variant]);

  return (
    <div ref={ref} className={`bubble bubble--${variant}`} data-bubble={variant} hidden={isGuide ? !guideOpen : undefined}>
      <p className="bubble__text" aria-hidden="true">{text[variant]}</p>
      <div className="bubble__actions" data-guide-actions>
        <button className="chip-btn" type="button" onClick={startTour} hidden={tour.active}>Take the tour</button>
        <button className="chip-btn" type="button" onClick={prev} hidden={!tour.active || tour.step === 0}>Back</button>
        <button className="chip-btn" type="button" onClick={next} hidden={!tour.active}>{lastStep ? 'Finish' : 'Next'}</button>
        <button className="chip-btn" type="button" onClick={endTour} hidden={!tour.active}>End tour</button>
        {voiceSupported && (
          <button className="chip-btn chip-btn--quiet" type="button" onClick={toggleVoice} aria-pressed={voiceOn && !muted} disabled={muted}>
            {voiceOn && !muted ? '🔊 Voice on' : '🔇 Voice off'}
          </button>
        )}
        {isGuide && (
          <button className="chip-btn chip-btn--quiet" type="button" onClick={toggleMute} aria-pressed={muted}>
            {muted ? 'Unmute Tricky' : 'Mute Tricky'}
          </button>
        )}
      </div>
    </div>
  );
}
