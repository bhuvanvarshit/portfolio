import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { GALLERIES } from '../data/beyond';
import { asset, scrollToSection } from '../utils';

/**
 * Pop-up gallery for a Beyond Coding card (native <dialog>: focus trap, Esc to close, dimmed backdrop).
 * Left: the themes / categories. Right: recent items. Picking a category spotlights its pictures.
 * `kind` chooses the content in data/beyond.js (GALLERIES); its `rgb` colours the pop-up.
 */
export default function GalleryModal({ kind, onClose }) {
  const g = GALLERIES[kind];
  const dialogRef = useRef(null);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.body.classList.add('modal-open');
    return () => document.body.classList.remove('modal-open');
  }, []);

  if (!g) return null;
  const pick = (id) => setActive((cur) => (cur === id ? null : id));
  const backHome = () => {
    dialogRef.current.close();
    scrollToSection('home');
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal modal--gallery"
      aria-labelledby={`${kind}-modal-title`}
      onClose={onClose}
      onClick={(e) => { if (e.target === dialogRef.current) dialogRef.current.close(); }}   // click on the dimmed backdrop
    >
      <div className="modal__dialog vmodal" style={{ '--rgb': g.rgb }}>
        <header className="vmodal__head">
          <span className="vmodal__icon" aria-hidden="true"><Icon name={g.icon} /></span>
          <div className="vmodal__titles">
            <h2 id={`${kind}-modal-title`} className="vmodal__title">{g.title}</h2>
          </div>
          <button className="vmodal__back" type="button" onClick={backHome}>Back to Home</button>
        </header>
        <p className="vmodal__intro">{g.intro}</p>

        <div className="vmodal__body">
          <section className="vmodal__cats" aria-labelledby={`${kind}-cats`}>
            <h3 id={`${kind}-cats`} className="vmodal__label">{g.catLabel}</h3>
            <ul className="vcats">
              {g.categories.map((c) => (
                <li key={c.id}>
                  <button className={`vcat${active === c.id ? ' is-active' : ''}`} type="button" aria-pressed={active === c.id} onClick={() => pick(c.id)}>
                    <span className="vcat__badge" aria-hidden="true"><img src={asset(c.badge)} alt="" width="56" height="56" loading="lazy" decoding="async" /></span>
                    <span className="vcat__text"><strong>{c.title}</strong><small>{c.sub}</small></span>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section className="vmodal__recent" aria-labelledby={`${kind}-recent`}>
            <h3 id={`${kind}-recent`} className="vmodal__label">{g.recentLabel}</h3>
            <ul className="vthumbs">
              {g.items.map((it) => {
                const dim = active && active !== it.category;
                return (
                  <li key={it.caption}>
                    <button className={`vthumb${active === it.category ? ' is-active' : ''}${dim ? ' is-dim' : ''}`} type="button" onClick={() => pick(it.category)} aria-label={it.caption}>
                      <img src={asset(it.img)} alt={it.alt} loading="lazy" decoding="async" />
                      <span className="vthumb__caption">{it.caption}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>
    </dialog>
  );
}
