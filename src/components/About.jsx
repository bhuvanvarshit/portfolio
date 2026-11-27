import Reveal from './Reveal';

const INTERESTS = [
  'Cross-platform mobile apps with Flutter',
  'State management with Provider and ChangeNotifier',
  'Integrating REST APIs and building them with FastAPI',
  'Exploring web development with JavaScript and React'
];

// A short "at a glance" list, taken from the CV.
const FACTS = [
  ['Based in', 'Hyderabad, India'],
  ['Currently', 'Software Engineer, ACS Technologies Limited'],
  ['Since', 'March 2025'],
  ['Education', 'Electronics & Communication Engineering, Avanthi Institute of Engineering and Technology'],
  ['Languages', 'English, Hindi, Telugu']
];

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title" data-guide-section tabIndex={-1}>
      <Reveal className="container about about-card" from="up">
        <header className="about__head">
          <p className="eyebrow">About</p>
          <h2 id="about-title" className="section-title">A developer who enjoys turning ideas into working apps</h2>
          <dl className="facts">
            {FACTS.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </header>

        <div className="about__copy">
          <p>I’m Bhuvan Varshit, a Software Engineer and Flutter Developer based in Hyderabad. At ACS Technologies Limited, I architect and build cross-platform mobile applications with Flutter and Dart, seamlessly integrating them with robust backend services.</p>
          <p>An engineering graduate from Avanthi Institute of Engineering and Technology, I thrive on turning complex problems into clean, intuitive user interfaces. My focus is simple: writing maintainable code that delivers smooth performance on every screen.</p>

          <h3 className="mini-title">Development interests</h3>
          <ul className="interest-list">
            {INTERESTS.map((text, i) => (
              <li key={text}><span>{String(i + 1).padStart(2, '0')}</span>{text}</li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
