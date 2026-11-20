import { lazy, Suspense, useState } from 'react';
import Icon from './Icon';
import Reveal from './Reveal';
// The pop-up is only needed after a click, so it loads in its own chunk.
const ProjectModal = lazy(() => import('./ProjectModal'));
import { PROJECTS } from '../data/projects';
import { pad } from '../utils';

/* ---------- One showcase card ---------- */
function ProjectCard({ project, index, onOpen }) {
  return (
    <Reveal as="article" className="proj-card" from="scale" index={index}>
      <div className="proj-card__banner">
        <span className="proj-card__pill"><Icon name="phone" /> {project.category}</span>
        <span className="proj-card__badge" aria-hidden="true"><Icon name={project.icon} /></span>
      </div>

      <div className="proj-card__body">
        <h3 className="proj-card__title">{project.name}</h3>
        <p className="proj-card__desc">{project.overview.join(' ')}</p>
        <ul className="proj-card__tags" aria-label="Technologies">
          {project.tech.map((t) => <li className="proj-card__tag" key={t.name}>{t.name}</li>)}
        </ul>
      </div>

      <div className="proj-card__footer">
        <button className="proj-card__btn" type="button" onClick={() => onOpen(index)}>
          View Details <Icon name="arrow" />
          <span className="sr-only"> of {project.name}</span>
        </button>
        {/* Counts come straight from the project data, so they stay correct when you edit it. */}
        <ul className="proj-card__stats" aria-label="Project highlights">
          <li><Icon name="code" /> {project.tech.length} technologies</li>
          <li><Icon name="star" /> {project.features.length} key features</li>
        </ul>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  const [openIndex, setOpenIndex] = useState(null);
  const open = (i) => setOpenIndex(i);

  return (
    <section id="projects" className="section" aria-labelledby="projects-title" data-guide-section tabIndex={-1}>
      <div className="container">
        <Reveal as="header" className="section-head section-head--center">
          <p className="eyebrow">Featured projects</p>
          <h2 id="projects-title" className="section-title">Things I've built</h2>
          <p className="section-lead">Choose a project to see how it was built, what it does and what I learned.</p>
        </Reveal>

        <div className="proj-grid">
          {PROJECTS.map((p, i) => <ProjectCard key={p.id} project={p} index={i} onOpen={open} />)}
        </div>
      </div>

      {openIndex !== null && (
        <Suspense fallback={null}>
          <ProjectModal project={PROJECTS[openIndex]} index={openIndex} onClose={() => setOpenIndex(null)} />
        </Suspense>
      )}
    </section>
  );
}
