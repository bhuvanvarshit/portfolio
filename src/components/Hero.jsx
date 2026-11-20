import { useState } from 'react';
import Icon from './Icon';
import Reveal from './Reveal';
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
  const { startTour } = useTricky();
  const resume = useSiteLink('resume');
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title" data-guide-section tabIndex={-1}>
      {/* Atmosphere: blue glows, a faint grid and a few particles */}
      <div className="hero__bg" aria-hidden="true">
        <span className="orb orb--violet"></span>
        <span className="orb orb--teal"></span>
        <span className="orb orb--blue"></span>
        <span className="dots"></span>
      </div>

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
            <button className="btn btn--ghost" type="button" onClick={startTour}>Meet Tricky</button>
          </div>

          <ul className="social-list" aria-label="Social links">
            <SocialLink k="github" label="GitHub" icon="github" />
            <SocialLink k="linkedin" label="LinkedIn" icon="linkedin" />
            <SocialLink k="email" label="Email" icon="mail" />
          </ul>

          <p className="highlights__label">Quick highlights</p>
          <ul className="highlights">
            <li><Icon name="phone" /> Cross-platform apps</li>
            <li><Icon name="code" /> Flutter &amp; Dart</li>
            <li><Icon name="server" /> REST API integration</li>
          </ul>
        </Reveal>

        <Reveal as="figure" from="right" className="hero__stage hero-photo">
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
            <figcaption className="hero-photo__caption">
              <strong>Bhuvan Varshit</strong>
              <span>Flutter Developer • Hyderabad</span>
            </figcaption>
          </div>
        </Reveal>
      </div>

      <a className="scroll-hint" href="#about" aria-label="Scroll down to About">
        <span className="scroll-hint__label">Scroll Down</span>
        <span className="scroll-hint__mouse"><i></i></span>
      </a>
    </section>
  );
}
