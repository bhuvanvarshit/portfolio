import { lazy, Suspense, useState } from 'react';
import Icon from './Icon';
import Reveal from './Reveal';
// The gallery pop-up is only needed after a click, so it loads in its own chunk.
const GalleryModal = lazy(() => import('./GalleryModal'));
import { HOBBIES } from '../data/beyond';

export default function Beyond() {
  const [openGallery, setOpenGallery] = useState(null);   // 'video' | 'photo' | 'music' | 'movies' | 'fashion' | null

  return (
    <section id="beyond" className="section section--alt" aria-labelledby="beyond-title" data-guide-section tabIndex={-1}>
      <div className="container">
        <Reveal as="header" className="section-head">
          <p className="eyebrow">Beyond coding</p>
          <h2 id="beyond-title" className="section-title">What I enjoy off the keyboard</h2>
        </Reveal>

        <div className="hobby-grid">
          {HOBBIES.map((hobby, i) => (
            <Reveal as="article" className="hobby-card" from="up" index={i} key={hobby.title}>
              <span className="hobby-card__icon" aria-hidden="true"><Icon name={hobby.icon} /></span>
              <h3>{hobby.title}</h3>
              <p>{hobby.text}</p>
              {hobby.opens && (
                <button className="btn btn--text" type="button" aria-haspopup="dialog" onClick={() => setOpenGallery(hobby.opens)}>
                  View gallery <Icon name="arrow" />
                  <span className="sr-only"> of {hobby.title}</span>
                </button>
              )}
            </Reveal>
          ))}
        </div>
      </div>

      {openGallery && (
        <Suspense fallback={null}>
          <GalleryModal key={openGallery} kind={openGallery} onClose={() => setOpenGallery(null)} />
        </Suspense>
      )}
    </section>
  );
}
