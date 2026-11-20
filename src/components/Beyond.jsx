import { lazy, Suspense, useState } from 'react';
import Icon from './Icon';
import Reveal from './Reveal';
// The gallery pop-up is only needed after a click, so it loads in its own chunk.
const GalleryModal = lazy(() => import('./GalleryModal'));
import { HOBBIES } from '../data/beyond';

/** Faint decoration in the corner of each card (all decorative, hidden from screen readers). */
function HobbyArt({ kind }) {
  switch (kind) {
    case 'video':   // player controls
      return (
        <svg className="hobby-art hobby-art--video" viewBox="0 0 90 24" aria-hidden="true">
          <path d="M20 4 8 12l12 8zM34 4 22 12l12 8z" /><path d="M43 3v18l16-9z" /><path d="M70 4l12 8-12 8zM84 4l12 8-12 8z" transform="translate(-4 0)" />
        </svg>
      );
    case 'lens':    // camera aperture
      return (
        <svg className="hobby-art hobby-art--lens" viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="54" /><circle cx="60" cy="60" r="30" />
          <path d="M60 6 82 40M114 60 80 82M60 114 38 80M6 60 40 38M96 22 66 32M98 98 88 68M24 98 54 88M22 24 32 54" />
        </svg>
      );
    case 'music':   // equaliser + wave
      return (
        <svg className="hobby-art hobby-art--music" viewBox="0 0 140 60" aria-hidden="true">
          <path className="wave" d="M0 30c12-22 24-22 36 0s24 22 36 0 24-22 36 0 24 22 32 0" />
          <rect x="88" y="34" width="6" height="22" rx="2" /><rect x="98" y="24" width="6" height="32" rx="2" /><rect x="108" y="14" width="6" height="42" rx="2" />
          <rect x="118" y="28" width="6" height="28" rx="2" /><rect x="128" y="38" width="6" height="18" rx="2" />
        </svg>
      );
    case 'film':    // film strip
      return (
        <svg className="hobby-art hobby-art--film" viewBox="0 0 150 70" aria-hidden="true">
          <rect x="4" y="8" width="142" height="54" rx="6" />
          <path d="M4 22h142M4 48h142" />
          <path d="M14 12v6M28 12v6M42 12v6M56 12v6M70 12v6M84 12v6M98 12v6M112 12v6M126 12v6M14 52v6M28 52v6M42 52v6M56 52v6M70 52v6M84 52v6M98 52v6M112 52v6M126 52v6" />
        </svg>
      );
    case 'suit':    // lapel lines
      return (
        <svg className="hobby-art hobby-art--suit" viewBox="0 0 120 120" aria-hidden="true">
          <path d="M20 118 62 20 112 60M62 20 40 118M62 20 86 118M20 70l70 8" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Beyond() {
  const [openGallery, setOpenGallery] = useState(null);   // 'video' | 'photo' | null

  return (
    <section id="beyond" className="section section--alt" aria-labelledby="beyond-title" data-guide-section tabIndex={-1}>
      <div className="container">
        <Reveal as="header" className="section-head section-head--center">
          <p className="eyebrow">Beyond coding</p>
          <h2 id="beyond-title" className="section-title">What I enjoy off the keyboard</h2>
        </Reveal>

        <div className="hobby-grid">
          {HOBBIES.map((hobby, i) => {
            const body = (
              <>
                <HobbyArt kind={hobby.art} />
                <span className="hobby-card__icon"><Icon name={hobby.icon} /></span>
                <h3>{hobby.title}</h3>
                <p>{hobby.text}</p>
                {hobby.opens && <span className="hobby-card__open" aria-hidden="true"><Icon name="arrow" /></span>}
              </>
            );
            const style = { '--rgb': hobby.rgb };
            return hobby.opens
              ? (
                <Reveal as="button" type="button" className="hobby-card hobby-card--link" from="scale" index={i} key={hobby.title} style={style}
                  aria-haspopup="dialog" aria-label={`${hobby.title}: open the gallery`} onClick={() => setOpenGallery(hobby.opens)}>
                  {body}
                </Reveal>
              )
              : <Reveal as="article" className="hobby-card" from="scale" index={i} key={hobby.title} style={style}>{body}</Reveal>;
          })}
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
