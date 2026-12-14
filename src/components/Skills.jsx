import Icon from './Icon';
import Reveal from './Reveal';
import { asset } from '../utils';

const GROUPS = [
  {
    title: 'Mobile', icon: 'phone',
    skills: [
      ['Flutter', 'Cross-platform UI toolkit'],
      ['Dart', 'The language behind Flutter'],
      ['Provider', 'State management for Flutter'],
      ['ChangeNotifier', 'Observable state with notifyListeners()']
    ]
  },
  {
    title: 'Backend & data', icon: 'server',
    skills: [
      ['REST APIs', 'Consuming and integrating HTTP APIs'],
      ['Firebase', 'Backend services for apps'],
      ['FastAPI', 'Python framework for APIs'],
      ['Python', 'Scripting and backend logic'],
      ['PostgreSQL', 'Relational database']
    ]
  },
  {
    title: 'Web', icon: 'globe',
    skills: [
      ['JavaScript', 'The language of the web'],
      ['React', 'Component-based web UI']
    ]
  },
  {
    title: 'Tools', icon: 'branch',
    skills: [
      ['Git', 'Version control'],
      ['Postman', 'API testing and debugging']
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="section section--alt" aria-labelledby="skills-title" data-guide-section tabIndex={-1}>
      <div className="container">
        <Reveal as="header" className="section-head">
          <p className="eyebrow">Skills</p>
          <h2 id="skills-title" className="section-title">Tools I work with</h2>
          <p className="section-lead">Grouped by where they fit in an app.</p>
        </Reveal>

        <div className="skill-grid">
          {GROUPS.map((group, i) => (
            <Reveal as="article" className="skill-card" from="up" index={i} key={group.title}>
              <h3 className="skill-card__title">{group.title}</h3>
              <ul className="skill-list">
                {group.skills.map(([name, use]) => (
                  <li key={name}>
                    <div className="skill-list__text"><strong>{name}</strong><span>{use}</span></div>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {/* Opens the standalone guide in public/tech-stack-explorer.html */}
        <Reveal as="aside" className="stack-cta" from="up" aria-labelledby="stack-cta-title">
          <div className="stack-cta__copy">
            <p className="eyebrow">Under the hood</p>
            <h3 id="stack-cta-title" className="stack-cta__title">How this portfolio is built</h3>
            <p className="stack-cta__text">An interactive guide to the technologies behind this site (React, Vite, CSS and SVG), explained with the real code and files.</p>
          </div>
          <a className="btn btn--primary" href={asset('tech-stack-explorer.html')} target="_blank" rel="noopener noreferrer">
            Explore the tech stack <Icon name="external" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
