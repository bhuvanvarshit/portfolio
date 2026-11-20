import { useState } from 'react';
import Icon from './Icon';
import Reveal from './Reveal';
import { asset } from '../utils';

const INTERESTS = [
  { icon: 'phone', text: 'Cross-platform mobile apps with Flutter' },
  { icon: 'code', text: 'State management with Provider and ChangeNotifier' },
  { icon: 'server', text: 'Integrating REST APIs and building them with FastAPI' },
  { icon: 'globe', text: 'Exploring web development with JavaScript and React' }
];

export default function About() {
  // If the photo is missing, show the initials card instead.
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section id="about" className="section" aria-labelledby="about-title" data-guide-section tabIndex={-1}>
      <div className="container about about-card">
        <Reveal className="about__photo" from="left">
          <div className="photo-frame">
            {/* Photo lives at public/assets/images/profile.jpg. If it is missing, initials are shown instead. */}
            <img
              src={asset('assets/images/profile.jpg')}
              alt="Portrait of Bhuvan Varshit, wearing glasses and a cream blazer over a maroon shirt"
              width="1080" height="1260" loading="lazy" decoding="async"
              hidden={photoFailed}
              onError={() => setPhotoFailed(true)}
            />
            <div className="photo-frame__fallback" aria-hidden="true" hidden={!photoFailed}>BV</div>
            <div className="photo-frame__caption">
              <div><strong>Bhuvan Varshit</strong><span>Flutter Developer · Hyderabad</span></div>
              <span className="pulse-dot" aria-hidden="true"></span>
            </div>
          </div>
        </Reveal>

        <Reveal className="about__copy" from="right">
          <header className="section-head">
            <p className="eyebrow">About</p>
            <h2 id="about-title" className="section-title">A developer who enjoys turning ideas into working apps</h2>
          </header>
          <p>I’m Bhuvan Varshit, a Software Engineer and Flutter Developer based in Hyderabad. At ACS Technologies Limited, I architect and build cross-platform mobile applications with Flutter and Dart, seamlessly integrating them with robust backend services.</p>
          <p>An engineering graduate from Avanthi Institute of Engineering and Technology, I thrive on turning complex problems into clean, intuitive user interfaces. My focus is simple: writing maintainable code that delivers smooth performance on every screen.</p>

          <h3 className="mini-title">Development interests</h3>
          <ul className="interest-list">
            {INTERESTS.map((item, i) => (
              <Reveal as="li" from="scale" index={i} key={item.text}><Icon name={item.icon} /> {item.text}</Reveal>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
