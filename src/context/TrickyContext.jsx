import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { ACTS, LINES, POKE_FIRST, SCRIPT, TOUR } from '../data/tricky';
import { reducedMotion, scrollToSection, store } from '../utils';
import { chirp, speak, stopSpeaking, unlockAudio, voiceSupported } from '../voice';

const TrickyContext = createContext(null);
export const useTricky = () => useContext(TrickyContext);

/**
 * Tricky's brain: what the robot is doing (idle / wave / think, talking), what it says
 * (hero bubble vs. floating guide bubble), the guided tour, narration while scrolling,
 * and the mute switch.
 *
 * Mutable bookkeeping lives in a ref (so timers and observers never see stale values);
 * anything the UI renders lives in state.
 */
export function TrickyProvider({ children }) {
  const [robotState, setRobotState] = useState('idle');
  const [talking, setTalking] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);   // the hero is a photo layout now: Tricky is always the floating guide
  const [text, setText] = useState({ hero: SCRIPT.home.text, guide: '', coach: '' });
  const [pulse, setPulse] = useState({ hero: 0, guide: 0, coach: 0 });   // bumps restart the bubble pop-in animation
  const [guideOpen, setGuideOpen] = useState(false);
  const [muted, setMuted] = useState(() => store.get('muted') === '1');
  const [voiceOn, setVoiceOn] = useState(() => store.get('voice') !== '0');   // spoken voice is on unless the visitor turned it off
  const [tour, setTour] = useState({ active: false, step: 0 });
  const [announce, setAnnounce] = useState('');
  const [section, setSection] = useState('home');   // the section Tricky is explaining (he flies there)

  const R = useRef({
    heroVisible: false,
    muted,
    voiceOn,
    state: 'idle',
    speaking: false,     // the browser is currently speaking Tricky's line
    typingNow: false,    // the bubble text is still being typed
    speechId: 0,         // lets a late "ended" event from an old line be ignored
    activated: false,    // the visitor has clicked / tapped / pressed a key (browsers need this before sound)
    hasSpoken: false,
    pokes: 0,
    lastAct: '',
    tour: { active: false, step: 0 },
    guideOpen: false,
    current: 'home',
    last: SCRIPT.home.text,
    narrated: new Set(['home']),
    timers: {},
    typing: null
  });

  const api = useMemo(() => {
    const r = R.current;

    const writeText = (target, value) => setText((t) => ({ ...t, [target]: value }));
    const bump = (target) => setPulse((p) => ({ ...p, [target]: p[target] + 1 }));
    const openGuide = (open) => { r.guideOpen = open; setGuideOpen(open); };
    const updateTour = (t) => { r.tour = t; setTour(t); };

    const syncTalking = () => setTalking(r.typingNow || r.speaking);

    function setState(state, duration) {
      clearTimeout(r.timers.state);
      r.state = state;
      setRobotState(state);
      if (duration) r.timers.state = setTimeout(() => setState('idle'), duration);
    }

    function typeInto(target, message, instant) {
      clearInterval(r.typing);
      bump(target);
      if (instant || reducedMotion()) {
        writeText(target, message);
        r.typingNow = false;
        syncTalking();
        return;
      }
      let i = 0;
      writeText(target, '');
      r.typingNow = true;
      syncTalking();
      r.typing = setInterval(() => {
        i += 2;
        writeText(target, message.slice(0, i));
        if (i >= message.length) { clearInterval(r.typing); r.typingNow = false; syncTalking(); }
      }, 22);
    }

    /* ---------- Voice ---------- */
    function stopSpeech() {
      r.speechId += 1;
      r.speaking = false;
      stopSpeaking();
      syncTalking();
    }

    /** Speak a line out loud (cute voice). Silent when muted, switched off, unsupported or before the first click. */
    function speakLine(message) {
      if (r.muted || !r.voiceOn || !voiceSupported || !r.activated) return;
      r.hasSpoken = true;
      const id = ++r.speechId;
      speak(message, {
        onStart: () => { if (r.speechId === id) { r.speaking = true; syncTalking(); } },
        onEnd: () => { if (r.speechId === id) { r.speaking = false; syncTalking(); } }
      });
    }

    const beep = (kind) => { if (!r.muted && r.voiceOn && r.activated) chirp(kind); };

    function scheduleAutoHide() {
      clearTimeout(r.timers.hide);
      if (r.tour.active || r.heroVisible) return;
      r.timers.hide = setTimeout(() => openGuide(false), 14000);
    }

    /**
     * Make Tricky say something.
     * mood: 'wave' | 'think' plays that animation around the speech; instant skips typing.
     */
    function say(message, { mood, instant = false, target: forced } = {}) {
      if (!forced) r.last = message;
      setAnnounce('');
      setTimeout(() => setAnnounce(message), 50);   // re-announce even if the text repeats

      // `forced` = 'coach' speaks inside the project pop-up and leaves the other bubbles alone.
      const target = forced || (r.heroVisible ? 'hero' : 'guide');
      if (!forced) openGuide(target === 'guide');

      clearTimeout(r.timers.think);
      const deliver = () => { typeInto(target, message, instant); speakLine(message); if (!forced) scheduleAutoHide(); };

      if (mood === 'think' && !reducedMotion()) {
        setState('think');
        writeText(target, '…');
        r.timers.think = setTimeout(() => { setState('idle'); deliver(); }, 900);
      } else {
        if (mood === 'wave') setState('wave', 2600);
        deliver();
      }
    }

    /** The hero scrolled in/out of view: move the current line into the right bubble. */
    function relocate(visible) {
      r.heroVisible = visible;
      setHeroVisible(visible);
      clearInterval(r.typing);
      r.typingNow = false;
      syncTalking();
      if (visible) {
        openGuide(false);
        writeText('hero', r.last);
      } else {
        writeText('guide', r.last);
        openGuide(r.tour.active);   // during a tour keep the speech visible
        setState('wave', 1800);
        scheduleAutoHide();
      }
    }

    function goToStep(step) {
      const s = Math.max(0, Math.min(TOUR.length - 1, step));
      updateTour({ active: true, step: s });
      const id = TOUR[s];
      setSection(id);
      scrollToSection(id, { updateHash: false });
      const line = SCRIPT[id];
      say(line.text, { mood: line.mood });
    }

    function endTour(message) {
      updateTour({ active: false, step: r.tour.step });
      say(message || LINES.tourOver, { mood: 'wave' });
    }

    /** Tricky does a silly move with his stick; unless `quiet`, he also says something funny out loud. */
    function act(name, { quiet = false } = {}) {
      const def = ACTS[name];
      if (!def) return;
      r.lastAct = name;
      setState(name, def.dur);
      beep(def.chirp);
      if (!quiet) say(def.lines[Math.floor(Math.random() * def.lines.length)]);
    }

    const randomAct = () => {
      const names = Object.keys(ACTS).filter((n) => n !== r.lastAct);
      return names[Math.floor(Math.random() * names.length)];
    };

    return {
      say,
      act,
      randomAct,
      stopSpeech,
      speakLine,
      isSpeaking: () => r.speaking,
      setState,
      relocate,
      typeInto,
      scheduleAutoHide,
      startTour: () => goToStep(0),
      prev: () => goToStep(r.tour.step - 1),
      next: () => {
        if (r.tour.step >= TOUR.length - 1) endTour(LINES.tourDone);
        else goToStep(r.tour.step + 1);
      },
      endTour: () => endTour(),
      toggleMute: () => {
        r.muted = !r.muted;
        setMuted(r.muted);
        store.set('muted', r.muted ? '1' : '0');
        if (r.muted) { openGuide(false); stopSpeech(); }
        else say(LINES.unmute, { mood: 'wave' });
      },
      toggleGuide: () => {
        if (!r.guideOpen) say((SCRIPT[r.current] || SCRIPT.home).text, { mood: 'wave' });
        else openGuide(false);
      },
      /** Click on Tricky: a friendly hello the first time, then a different silly move every time. */
      poke: () => {
        r.pokes += 1;
        if (r.pokes === 1) { beep('hello'); say(POKE_FIRST, { mood: 'wave' }); }
        else act(randomAct());
      },
      toggleVoice: () => {
        r.voiceOn = !r.voiceOn;
        setVoiceOn(r.voiceOn);
        store.set('voice', r.voiceOn ? '1' : '0');
        if (!r.voiceOn) { stopSpeech(); return; }
        r.activated = true;   // this click is itself a user gesture
        unlockAudio();
        beep('hello');
        say(LINES.voiceOn, { mood: 'wave' });
      },
      /** Tricky speaking inside the project pop-up. */
      coachSay: (message, opts = {}) => say(message, { ...opts, target: 'coach' })
    };
  }, []);

  /* ---------- Scroll awareness + boot ---------- */
  useEffect(() => {
    const r = R.current;
    const cleanups = [];

    if ('IntersectionObserver' in window) {
      // Narrate each section once, when it reaches the middle of the screen.
      let narrationTimer;
      const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          r.current = id;
          clearTimeout(narrationTimer);
          narrationTimer = setTimeout(() => {
            if (r.current !== id) return;
            setSection(id);                                  // Tricky flies over to this section
            if (r.muted || r.tour.active || r.narrated.has(id) || !SCRIPT[id]) return;
            r.narrated.add(id);
            api.say(SCRIPT[id].text, { mood: SCRIPT[id].mood });
          }, 700);
        });
      }, { rootMargin: '-40% 0px -40% 0px' });
      document.querySelectorAll('[data-guide-section]').forEach((s) => spy.observe(s));
      cleanups.push(() => { spy.disconnect(); clearTimeout(narrationTimer); });
    }

    // Browsers only allow sound after a first click / tap / key press. When it happens, say hello out loud
    // (unless that same click already made Tricky speak).
    const unlock = () => {
      if (r.activated) return;
      r.activated = true;
      unlockAudio();
      ['pointerdown', 'keydown', 'touchstart'].forEach((ev) => window.removeEventListener(ev, unlock, true));
      r.timers.greet = setTimeout(() => {
        if (r.hasSpoken || r.muted || !r.voiceOn || !r.guideOpen) return;   // never talk without showing the words
        api.setState('wave', 2600);
        api.speakLine(r.last);
      }, 350);
    };
    ['pointerdown', 'keydown', 'touchstart'].forEach((ev) => window.addEventListener(ev, unlock, { capture: true, passive: true }));
    cleanups.push(() => ['pointerdown', 'keydown', 'touchstart'].forEach((ev) => window.removeEventListener(ev, unlock, true)));

    // Idle antics: every so often Tricky does a silly move with his stick (silent, so he never nags).
    let anticTimer;
    const scheduleAntic = () => {
      anticTimer = setTimeout(() => {
        if (!document.hidden && !reducedMotion() && !r.tour.active && r.state === 'idle') api.act(api.randomAct(), { quiet: true });
        scheduleAntic();
      }, 9000 + Math.random() * 7000);
    };
    scheduleAntic();
    cleanups.push(() => clearTimeout(anticTimer));

    // Stop talking when the tab is hidden.
    const onHide = () => { if (document.hidden) api.stopSpeech(); };
    document.addEventListener('visibilitychange', onHide);
    cleanups.push(() => document.removeEventListener('visibilitychange', onHide));

    // Welcome: wave and type the greeting.
    const boot = setTimeout(() => {
      api.setState('wave', 2800);
    }, 700);
    cleanups.push(() => clearTimeout(boot));

    return () => {
      cleanups.forEach((fn) => fn());
      Object.values(r.timers).forEach(clearTimeout);
      clearInterval(r.typing);
      api.stopSpeech();
    };
  }, [api]);

  const value = useMemo(() => ({
    ...api, robotState, talking, heroVisible, text, pulse, guideOpen, muted, voiceOn, voiceSupported, tour, announce, section
  }), [api, robotState, talking, heroVisible, text, pulse, guideOpen, muted, voiceOn, tour, announce, section]);

  return <TrickyContext.Provider value={value}>{children}</TrickyContext.Provider>;
}
