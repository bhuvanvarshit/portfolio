import Icon from './Icon';
import Reveal from './Reveal';
import { asset } from '../utils';

/*
  Experience & Education timeline (shown under Featured projects).
  Each entry = a badge on the glowing spine + a detail card. Edit the text here.
*/
const ENTRIES = [
  {
    stage: 'Present · Work experience',
    logo: 'assets/logos/acs.png',
    label: 'ACS Technologies Limited',
    role: 'Software Engineer / Flutter Developer',
    org: 'ACS Technologies Limited',
    location: 'Hyderabad,Madhapur,India',
    date: '18 March 2025 – Present',
    dateTime: '2025-03-18',
    summary: 'Working as a Software Engineer, transitioning into Flutter development to build performant, user-centric mobile applications. Collaborating with cross-functional teams, solving debugging challenges, and continuously learning new paradigms to enhance active project deliverables.',
    points: [
      'Flutter & Dart cross-platform mobile app development',
      'State management using Provider & ChangeNotifier',
      'Interactive UI building & native feature integration',
      'Version control with Git & team-based workflow',
      'API integration, debugging & workflow optimization',
      'On-the-job adaptation & feature implementation'
    ],
    tags: ['Flutter', 'Dart', 'Provider', 'ChangeNotifier', 'REST APIs', 'Postman', 'Git']
  },
  {
    stage: 'Transition · Upskilling & project',
    logo: 'assets/logos/coding-ninjas.jpg',
    logoFill: true,   // the artwork is already a circle: let it fill the badge
    label: 'Coding Ninjas',
    role: 'Specialized Training & Personal Project',
    org: 'Coding Ninjas Platform',
    location: 'Online',
    date: '2023 – 2024',
    summary: 'Pivoted passionately into software development with intensive, hands-on training in the MERN Stack. Built a foundation in software engineering and web technologies, culminating in crafting real-world applications.',
    points: [
      'Completed a 2-year immersive web development curriculum',
      'Designed & built a Music Player Application',
      'Mastered frontend & backend logic (MERN Stack)',
      'Applied HTML, CSS, JavaScript & Bootstrap'
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'MERN Stack', 'Coding Ninjas']
  },
  {
    stage: 'Education',
    logo: 'assets/logos/avanthi.png',
    logoZoom: true,   // the artwork has wide white margins: crop in a little
    label: 'Avanthi Institute',
    role: 'Bachelor of Technology (B.Tech) - ECE',
    org: 'Avanthi Institute of Engineering and Technology',
    location: 'Visakhapatnam, India',
    date: '2019 – 2023',
    summary: 'Completed undergraduate engineering studies in Electronics and Communication Engineering (ECE), cultivating strong analytical, problem-solving, and logic-based skills that became the foundation for a transition into software engineering.',
    points: [
      'Focused on Signals, Systems & Digital Logic Design',
      'Translated logic & hardware concepts to software',
      'Built solid problem-solving & algorithmic skills',
      'ECE-focused teamwork and engineering projects'
    ],
    tags: ['ECE', 'Electronics & Communication', 'Problem Solving', 'Digital Logic', 'Algorithmic Foundation']
  }
];

export default function Experience() {
  return (
    <section id="experience" className="section section--alt" aria-labelledby="experience-title" data-guide-section tabIndex={-1}>
      <div className="container">
        <Reveal as="header" className="section-head section-head--center">
          <p className="eyebrow">Career Journey</p>
          <h2 id="experience-title" className="section-title">Experience &amp; Education</h2>
          <p className="section-lead">The evolution from an electronics background to building production-ready mobile apps.</p>
        </Reveal>

        <ol className="career">
          {ENTRIES.map((e, i) => (
            <li className="career__row" key={e.role}>
              {/* Left: stage label, glowing badge on the axis, company / school pill */}
              <Reveal className="career__spine" from="fade">
                <p className="career__stage">{e.stage}</p>
                <div className={['exp__logo', e.logoFill && 'exp__logo--fill', e.logoZoom && 'exp__logo--zoom'].filter(Boolean).join(' ')}>
                  <img src={asset(e.logo)} alt={`${e.label} logo`} width="88" height="88" loading="lazy" decoding="async" />
                </div>
                <p className="exp__label">{e.label}</p>
              </Reveal>

              {/* Right: detail card */}
              <Reveal as="article" className="exp__card" from="right" index={1}>
                <header className="exp__head">
                  <div>
                    <h3 className="exp__role">{e.role}</h3>
                    <p className="exp__sub">
                      {e.org} <span aria-hidden="true">•</span>
                      <span className="exp__loc"><Icon name="pin" /> {e.location}</span>
                    </p>
                  </div>
                  <p className="exp__date">
                    {e.dateTime ? <time dateTime={e.dateTime}>{e.date}</time> : e.date}
                  </p>
                </header>

                <div className="exp__body">
                  <p>{e.summary}</p>
                  <ul className="check-list exp__list">
                    {e.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>

                <footer className="exp__foot">
                  <ul className="chips" aria-label="Skills and tools">
                    {e.tags.map((t) => <li className="chip" key={t}>{t}</li>)}
                  </ul>
                </footer>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
