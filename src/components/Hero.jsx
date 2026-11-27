import { useState } from 'react';
import Icon from './Icon';
import Reveal from './Reveal';
import TrickyRobot from './TrickyRobot';
import { useTricky } from '../context/TrickyContext';
import { linkClass, useSiteLink } from '../context/SiteContext';
import { asset } from '../utils';

function SocialLink({ k, label, icon }) {
  const link = useSiteLink(k);
  return (
    <li>
      <a className={linkClass('social-link', link.disabled)} aria-label={label} {...link.props}><Icon name={icon} /></a>
    </li>
  );
}

export default function Hero() {
  const { startTour, tour } = useTricky();
  const resume = useSiteLink('resume');
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title" data-guide-section tabIndex={-1}>
      <div className="container hero__grid">
        <Reveal className="hero__copy" from="left">
          <p className="hero__eyebrow"><Icon name="pin" /> Hyderabad, India</p>
          <h1 id="hero-title" className="hero__title">Hi, I'm <span className="text-gradient">Bhuvan Varshit</span></h1>
          <p className="hero__role">
            Flutter Developer
            <svg className="hero__role-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.3 2 5 11.3l2.8 2.8L20 2z" /><path d="M14.3 11.2 9.9 15.6l4.4 4.4H20l-4.4-4.4L20 11.2z" opacity=".75" /><path d="m7.8 14.1 2.8 2.8 2.8-2.8-2.8-2.8z" opacity=".5" /></svg>
          </p>
          <p className="hero__lead">I build cross-platform mobile apps with Flutter and Dart, connect them to REST APIs, and keep the code clean with thoughtful state management.</p>

          <div className="hero__actions">
            <a className={linkClass('btn btn--primary', resume.disabled)} {...resume.props}>
              <Icon name="download" /> Download CV
            </a>
            <a className="btn btn--secondary" href="#projects">View projects <Icon name="arrow" /></a>
          </div>

          <ul className="social-list" aria-label="Social links">
            <SocialLink k="github" label="GitHub" icon="github" />
            <SocialLink k="linkedin" label="LinkedIn" icon="linkedin" />
            <SocialLink k="email" label="Email" icon="mail" />
          </ul>

          {/* Tricky: introduced on purpose, with a clear label and a way to start the tour */}
          <div className={tour.active ? 'tricky-intro is-touring' : 'tricky-intro'}>
            <div className="tricky-intro__bot" aria-hidden="true"><TrickyRobot /></div>
            <p className="tricky-intro__text">
              <strong>Meet Tricky, your guide</strong>
              <span>A short voice tour of my work. You can mute it at any time.</span>
            </p>
            <button className="btn btn--primary btn--sm" type="button" onClick={startTour}>Take the tour</button>
          </div>
        </Reveal>

        <Reveal as="figure" from="right" className="hero-photo">
          <div className="hero-photo__frame">
            {/* Photo lives at public/assets/images/profile.jpg. If it is missing, initials are shown instead. */}
            <img
              src={asset('assets/images/profile.jpg')}
              alt="Portrait of Bhuvan Varshit, wearing glasses and a cream blazer over a maroon shirt"
              width="1080" height="1260" decoding="async" fetchPriority="high"
              hidden={photoFailed}
              onError={() => setPhotoFailed(true)}
            />
            <div className="hero-photo__fallback" aria-hidden="true" hidden={!photoFailed}>BV</div>
          </div>
          <figcaption>
            <span><strong>Bhuvan Varshit</strong> · Flutter Developer</span>
            <span>Hyderabad</span>
          </figcaption>
        </Reveal>
      </div>
    </section>
  );
}
