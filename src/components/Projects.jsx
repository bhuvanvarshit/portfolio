import { lazy, Suspense, useState } from 'react';
import Icon from './Icon';
import Reveal from './Reveal';
import ShotCarousel3D from './ShotCarousel3D';
// The pop-up is only needed after a click, so it loads in its own chunk.
const ProjectModal = lazy(() => import('./ProjectModal'));
import { PROJECTS } from '../data/projects';
import { asset, pad } from '../utils';

/* Everything below is read from data/projects.js, so editing that file updates this section. */

function Tags({ project }) {
  return (
    <ul className="proj-tags" aria-label="Technologies">
      {project.tech.map((t) => <li key={t.name}>{t.name}</li>)}
    </ul>
  );
}

function Actions({ project, index, onOpen }) {
  return (
    <div className="proj-actions">
      <button className="btn btn--text" type="button" onClick={() => onOpen(index)}>
        View details <Icon name="arrow" />
        <span className="sr-only"> of {project.name}</span>
      </button>
      <ul className="proj-stats" aria-label="Project highlights">
        <li>{project.tech.length} technologies</li>
        <li>{project.features.length} key features</li>
      </ul>
    </div>
  );
}

/* The first project is shown large, with its real screenshots. */
function FeaturedProject({ project, index, onOpen }) {
  const shots = project.screenshots.slice(0, 3);
  return (
    <Reveal as="article" className="proj-feature" from="up">
      {shots.length > 0 && (
        <div className="proj-feature__shots">
          {shots.map((s) => (
            <img key={s.src} src={asset(s.src)} alt={s.alt || `${project.name} screenshot`} width="720" height="1595" loading="lazy" decoding="async" />
          ))}
        </div>
      )}
      <div>
        <span className="proj-num">{pad(index + 1)} · {project.category}</span>
        <h3 className="proj-title">{project.name}</h3>
        <p className="proj-desc">{project.overview.join(' ')}</p>
        <Tags project={project} />
        <Actions project={project} index={index} onOpen={onOpen} />
      </div>
    </Reveal>
  );
}

/* The remaining projects are compact rows. */
function ProjectRow({ project, index, onOpen }) {
  const shots = project.screenshots.slice(0, 2);
  const stage = project.carousel3d && project.screenshots.length >= 3;
  return (
    <Reveal as="article" className={`proj-row${stage ? ' proj-row--stage' : ''}`} from="up">
      <span className="proj-num">{pad(index + 1)}</span>
      <div>
        <h3 className="proj-title">{project.name}</h3>
        <p className="proj-desc">{project.overview[0]}</p>
        <Tags project={project} />
        <Actions project={project} index={index} onOpen={onOpen} />
      </div>
      {stage
        ? <ShotCarousel3D shots={project.screenshots} name={project.name} />
        : shots.length > 0
        ? (
          <div className="proj-row__thumbs">
            {shots.map((s) => (
              <img key={s.src} src={asset(s.src)} alt={s.alt || `${project.name} screenshot`} width="720" height="1595" loading="lazy" decoding="async" />
            ))}
          </div>
        )
        : <span className="proj-row__note">Screenshots coming soon</span>}
    </Reveal>
  );
}

export default function Projects() {
  const [openIndex, setOpenIndex] = useState(null);
  const open = (i) => setOpenIndex(i);
  const [featured, ...others] = PROJECTS;

  return (
    <section id="projects" className="section" aria-labelledby="projects-title" data-guide-section tabIndex={-1}>
      <div className="container">
        <Reveal as="header" className="section-head">
          <p className="eyebrow">Featured projects</p>
          <h2 id="projects-title" className="section-title">Things I've built</h2>
          <p className="section-lead">Choose a project to see how it was built, what it does and what I learned.</p>
        </Reveal>

        {featured && <FeaturedProject project={featured} index={0} onOpen={open} />}

        {others.length > 0 && (
          <div className="proj-rows">
            {others.map((p, i) => <ProjectRow key={p.id} project={p} index={i + 1} onOpen={open} />)}
          </div>
        )}
      </div>

      {openIndex !== null && (
        <Suspense fallback={null}>
          <ProjectModal project={PROJECTS[openIndex]} index={openIndex} onClose={() => setOpenIndex(null)} />
        </Suspense>
      )}
    </section>
  );
}
