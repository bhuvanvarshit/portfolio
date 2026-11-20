import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import SkillLogo, { hasSkillLogo } from './SkillLogo';
import TrickyRobot from './TrickyRobot';
import { asset } from '../utils';
import { TABS } from '../data/projects';
import { LAYER_ICONS, explainLayer, explainStep, explainTech, tabIntro } from '../data/explainers';
import { useTricky } from '../context/TrickyContext';
import { pad, rafThrottle, reducedMotion } from '../utils';

/* ==========================================================================
   Project details pop-up. Tricky sits inside it as a coach: opening a tab, or tapping
   any card, makes Tricky explain it. Flow and architecture can also be played as a
   narrated walkthrough.
   ========================================================================== */

/** A clickable card that asks Tricky to explain it. */
function ICard({ icon, iconKind = '', active, onClick, index = 0, className = '', children }) {
  return (
    <button type="button" className={`icard${active ? ' is-active' : ''}${className ? ' ' + className : ''}`} aria-pressed={active} onClick={onClick} style={{ '--i': index }} title="Tap and Tricky will explain this">
      {icon && <span className={`icard__icon${iconKind ? ' icard__icon--' + iconKind : ''}`} aria-hidden="true">{icon}</span>}
      <span className="icard__body">{children}</span>
      <span className="icard__ask" aria-hidden="true"><Icon name="chat" /></span>
    </button>
  );
}

/** Auto-plays through `count` items, calling explainAt(i) for each. Stops when the tab is hidden. */
function useWalkthrough(count, visible, explainAt) {
  const { isSpeaking } = useTricky();
  const [playing, setPlaying] = useState(false);
  const [index, setIndex] = useState(null);
  const explainRef = useRef(explainAt);
  explainRef.current = explainAt;

  useEffect(() => {
    if (!playing || index === null) return undefined;
    explainRef.current(index);
    let timer;
    const advance = () => {
      if (isSpeaking()) { timer = setTimeout(advance, 300); return; }   // let Tricky finish the sentence first
      if (index + 1 >= count) setPlaying(false);
      else setIndex(index + 1);
    };
    timer = setTimeout(advance, 5400);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, index, count]);

  useEffect(() => { if (!visible) setPlaying(false); }, [visible]);

  return {
    playing,
    index,
    start: () => { setIndex(0); setPlaying(true); },
    stop: () => setPlaying(false),
    select: (i) => { setPlaying(false); setIndex(i); explainRef.current(i); }
  };
}

function PlayBar({ walk, count, label, hint }) {
  const progress = walk.index === null ? 0 : ((walk.index + 1) / count) * 100;
  return (
    <>
      <div className="panel-actions">
        <p>{hint}</p>
        <button className="chip-btn chip-btn--play" type="button" onClick={walk.playing ? walk.stop : walk.start}>
          <Icon name={walk.playing ? 'stop' : 'play'} /> {walk.playing ? 'Stop' : label}
        </button>
      </div>
      <div className="walk-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
    </>
  );
}

const Stat = ({ label, value }) => <div className="fact"><dt>{label}</dt><dd>{value}</dd></div>;

/* ---------- Tab panels ---------- */
function OverviewPanel({ project, ask }) {
  const [active, setActive] = useState(null);
  const cards = [
    { icon: 'book', label: 'What it is', text: project.overview[0] },
    ...(project.overview[1] ? [{ icon: 'star', label: 'The goal', text: project.overview[1] }] : [])
  ];
  return (
    <>
      <div className="icard-grid icard-grid--2">
        {cards.map((c, i) => (
          <ICard key={c.label} icon={<Icon name={c.icon} />} index={i} active={active === i} onClick={() => { setActive(i); ask(c.text); }}>
            <small className="icard__label">{c.label}</small>
            <span className="icard__text">{c.text}</span>
          </ICard>
        ))}
      </div>
      <dl className="facts-row">
        <Stat label="Category" value={project.category} />
        <Stat label="Technologies" value={project.tech.length} />
        <Stat label="Key features" value={project.features.length} />
        <Stat label="Screenshots" value={project.screenshots.length || 'Coming soon'} />
      </dl>
    </>
  );
}

function ListPanel({ items, icon, ask, lead }) {
  const [active, setActive] = useState(null);
  return (
    <div className="icard-grid icard-grid--2">
      {items.map((text, i) => (
        <ICard key={text} icon={<Icon name={icon} />} index={i} active={active === i} onClick={() => { setActive(i); ask(`${lead} ${text}`); }}>
          <span className="icard__text icard__text--strong">{text}</span>
        </ICard>
      ))}
    </div>
  );
}

function TechPanel({ project, ask }) {
  const [active, setActive] = useState(null);
  return (
    <div className="icard-grid">
      {project.tech.map((t, i) => (
        <ICard
          key={t.name}
          index={i}
          active={active === i}
          icon={hasSkillLogo(t.name) ? <SkillLogo name={t.name} /> : <Icon name="code" />}
          iconKind={hasSkillLogo(t.name) ? 'logo' : ''}
          onClick={() => { setActive(i); ask(explainTech(t)); }}
        >
          <strong>{t.name}</strong>
          <span>{t.use}</span>
        </ICard>
      ))}
    </div>
  );
}

function StepsPanel({ project, ask }) {
  const [active, setActive] = useState(null);
  const steps = project.implementation;
  return (
    <ol className="stepper">
      {steps.map((s, i) => (
        <li key={s.title} className={active !== null && i < active ? 'is-done' : ''}>
          <ICard icon={<span className="icard__num">{i + 1}</span>} index={i} active={active === i} onClick={() => { setActive(i); ask(explainStep(steps, i)); }}>
            <strong>{s.title}</strong>
            <span>{s.text}</span>
          </ICard>
        </li>
      ))}
    </ol>
  );
}

function FlowPanel({ project, ask, visible }) {
  const steps = project.internals;
  const walk = useWalkthrough(steps.length, visible, (i) => ask(explainStep(steps, i)));
  return (
    <>
      <PlayBar walk={walk} count={steps.length} label="Play walkthrough" hint="One user action, from tap to updated screen." />
      <ol className="flow">
        {steps.map((s, i) => (
          <li key={s.title} className={walk.index !== null && i < walk.index ? 'is-done' : ''}>
            <ICard icon={<span className="icard__num">{i + 1}</span>} index={i} active={walk.index === i} onClick={() => walk.select(i)}>
              <strong>{s.title}</strong>
              <span>{s.text}</span>
            </ICard>
          </li>
        ))}
      </ol>
    </>
  );
}

function ArchPanel({ project, ask, visible }) {
  const layers = project.architecture;
  const walk = useWalkthrough(layers.length, visible, (i) => ask(explainLayer(layers, i)));
  return (
    <>
      <PlayBar walk={walk} count={layers.length} label="Trace a request" hint="Watch a request travel down through the layers." />
      <ol className="arch" aria-label="Application layers, top to bottom">
        {layers.map((l, i) => (
          <li key={l.layer} className={walk.index !== null && i < walk.index ? 'is-done' : ''}>
            <ICard icon={<Icon name={LAYER_ICONS[l.layer] || 'code'} />} index={i} active={walk.index === i} onClick={() => walk.select(i)}>
              <strong>{l.layer}</strong>
              <span>{l.detail}</span>
            </ICard>
          </li>
        ))}
      </ol>
    </>
  );
}

function ChallengesPanel({ project, ask }) {
  const [active, setActive] = useState(null);
  return (
    <div className="icard-grid icard-grid--2">
      {project.challenges.map((c, i) => (
        <ICard key={c.challenge} className="icard--challenge" icon={<Icon name="branch" />} index={i} active={active === i} onClick={() => { setActive(i); ask(`Challenge: ${c.challenge} What Bhuvan learned: ${c.learning}`); }}>
          <small className="icard__label">{active === i ? 'Challenge' : 'Challenge · tap to see the lesson'}</small>
          <span className="icard__text icard__text--strong">{c.challenge}</span>
          <span className="icard__more"><span className="icard__more-inner"><span><small className="icard__label">What I learned</small>{c.learning}</span></span></span>
        </ICard>
      ))}
    </div>
  );
}

/* ---------- Screenshot carousel: scroll or use the arrows; tap a screenshot to hear about it ---------- */
function ShotCarousel({ shots, name, ask }) {
  const trackRef = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const update = rafThrottle(() => {
      setEdge({
        start: track.scrollLeft <= 8,       // small tolerance: scroll-snap rests a few pixels in
        end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 8
      });
    });
    update();
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { track.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  const move = (dir) => {
    const track = trackRef.current;
    if (track) track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: reducedMotion() ? 'auto' : 'smooth' });
  };

  return (
    <div className="shot-carousel" role="region" aria-roledescription="carousel" aria-label={`${name} screenshots`}>
      <button className="icon-btn shot-carousel__btn shot-carousel__btn--prev" type="button" aria-label="Previous screenshots" disabled={edge.start} onClick={() => move(-1)}>
        <Icon name="chev-l" />
      </button>
      <ul className="shot-carousel__track" ref={trackRef} tabIndex={0} aria-label="Scroll to see more screenshots">
        {shots.map((s) => (
          <li className="shot-carousel__item" key={s.src}>
            <figure className="shot">
              <button className="shot__btn" type="button" onClick={() => ask(`${s.caption || 'Screenshot'}: ${s.alt || ''}`)}>
                <img src={asset(s.src)} alt={s.alt || `${name} screenshot`} width="720" height="1595" loading="lazy" decoding="async" />
              </button>
              {s.caption && <figcaption>{s.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
      <button className="icon-btn shot-carousel__btn shot-carousel__btn--next" type="button" aria-label="Next screenshots" disabled={edge.end} onClick={() => move(1)}>
        <Icon name="chev-r" />
      </button>
    </div>
  );
}

function MediaPanel({ project, ask }) {
  return (
    <>
      {project.screenshots.length
        ? <ShotCarousel shots={project.screenshots} name={project.name} ask={ask} />
        : (
          <div className="shots">
            {[1, 2, 3].map((n) => (
              <figure className="shot" key={n}>
                <div className="shot__placeholder" role="img" aria-label="Screenshot not available yet">Screenshot coming soon</div>
              </figure>
            ))}
          </div>
        )}
      <div className="link-row">
        {project.links.map((l) => (l.url
          ? <a className="link-pill" key={l.label} href={l.url} target="_blank" rel="noopener noreferrer">{l.label} <Icon name="arrow" /></a>
          : <span className="link-pill" key={l.label}>{l.label}: not available yet</span>))}
      </div>
    </>
  );
}

const PANEL = {
  overview: (props) => <OverviewPanel {...props} />,
  role: ({ project, ask }) => <ListPanel items={project.role} icon="check" ask={ask} lead="Part of Bhuvan's role:" />,
  tech: (props) => <TechPanel {...props} />,
  implementation: (props) => <StepsPanel {...props} />,
  internals: (props) => <FlowPanel {...props} />,
  architecture: (props) => <ArchPanel {...props} />,
  features: ({ project, ask }) => <ListPanel items={project.features} icon="star" ask={ask} lead="One of the main features:" />,
  challenges: (props) => <ChallengesPanel {...props} />,
  media: (props) => <MediaPanel {...props} />
};

/* ---------- Tricky coach bar ---------- */
function Coach({ onExplain, onNext, isLast }) {
  const { text, pulse } = useTricky();
  const ref = useRef(null);

  useEffect(() => {          // pop-in animation whenever Tricky starts a new line
    const el = ref.current;
    if (!el || pulse.coach === 0) return;
    el.classList.remove('is-new');
    void el.offsetWidth;
    el.classList.add('is-new');
  }, [pulse.coach]);

  return (
    <div className="coach" ref={ref}>
      <div className="coach__robot" aria-hidden="true"><TrickyRobot /></div>
      <div className="coach__bubble">
        <p className="coach__label"><span className="pulse-dot" aria-hidden="true"></span> Tricky</p>
        <p className="coach__text" aria-hidden="true">{text.coach || 'Hi! Tap any card and I will explain it.'}</p>
        <div className="coach__actions">
          <button className="chip-btn" type="button" onClick={onExplain}>Explain this tab</button>
          {!isLast && <button className="chip-btn" type="button" onClick={onNext}>Next topic →</button>}
        </div>
      </div>
    </div>
  );
}

/* ---------- The pop-up (native <dialog>: focus trap, Esc to close, backdrop) ---------- */
export default function ProjectModal({ project, index, onClose }) {
  const { coachSay, muted } = useTricky();
  const dialogRef = useRef(null);
  const tabRefs = useRef({});
  const [tab, setTab] = useState(TABS[0].key);
  const ask = (message) => coachSay(message);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.body.classList.add('modal-open');
    const intro = setTimeout(() => {
      if (!muted) coachSay(`Hi! I'm Tricky. Let me show you around ${project.name}. ${tabIntro(project, 'overview')}`, { mood: 'wave' });
    }, 400);
    return () => { clearTimeout(intro); document.body.classList.remove('modal-open'); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const select = (key, { focus = false } = {}) => {
    setTab(key);
    coachSay(tabIntro(project, key));
    const el = tabRefs.current[key];
    if (el) {
      if (focus) el.focus();
      el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  };

  // ARIA tabs pattern with arrow-key roving focus.
  const onTabKeyDown = (e) => {
    const i = TABS.findIndex((t) => t.key === tab);
    const keys = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: TABS.length - 1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    select(TABS[(keys[e.key] + TABS.length) % TABS.length].key, { focus: true });
  };

  const tabIndex = TABS.findIndex((t) => t.key === tab);

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby={`${project.id}-modal-title`}
      onClose={onClose}
      onClick={(e) => { if (e.target === dialogRef.current) dialogRef.current.close(); }}   // click on the dimmed backdrop
    >
      <div className="modal__dialog">
        <button className="icon-btn modal__close" type="button" aria-label="Close details" onClick={() => dialogRef.current.close()}>
          <Icon name="x" />
        </button>

        <header className="project__head">
          <span className="project__index" aria-hidden="true">{pad(index + 1)}</span>
          <div className="project__titles">
            <h3 className="project__title" id={`${project.id}-modal-title`}>{project.name}</h3>
            <p className="project__tagline">{project.tagline}</p>
          </div>
        </header>
        {!project.verified && <p className="notice">Working summary: fuller technical details for this project are being finalised.</p>}

        <div className="tabs" role="tablist" aria-label={`${project.name} details`} onKeyDown={onTabKeyDown}>
          {TABS.map((t) => (
            <button
              key={t.key}
              ref={(el) => { tabRefs.current[t.key] = el; }}
              className="tab"
              type="button"
              role="tab"
              id={`${project.id}-tab-${t.key}`}
              aria-controls={`${project.id}-panel-${t.key}`}
              aria-selected={tab === t.key}
              tabIndex={tab === t.key ? 0 : -1}
              onClick={() => select(t.key)}
            >{t.label}</button>
          ))}
        </div>

        {TABS.map((t) => (
          <div
            key={t.key}
            className="tabpanel"
            role="tabpanel"
            id={`${project.id}-panel-${t.key}`}
            aria-labelledby={`${project.id}-tab-${t.key}`}
            hidden={tab !== t.key}
          >{PANEL[t.key]({ project, ask, visible: tab === t.key })}</div>
        ))}

        <Coach
          onExplain={() => coachSay(tabIntro(project, tab))}
          onNext={() => select(TABS[tabIndex + 1].key)}
          isLast={tabIndex === TABS.length - 1}
        />
      </div>
    </dialog>
  );
}
