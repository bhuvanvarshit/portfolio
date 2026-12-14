import { useEffect, useRef, useState } from 'react';
import { asset, rafThrottle, scrollToSection } from '../utils';

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'beyond', label: 'Beyond Coding' }
];
const CONTACT = { id: 'contact', label: 'Contact' };
const SPY_IDS = [...LINKS, CONTACT].map((l) => l.id);

const MOBILE_QUERY = '(max-width: 768px)';   // keep in sync with the tablet breakpoint in styles/responsive.css

/** Fixed header: brand, responsive nav, scroll spy and the reading-progress bar. */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(null);
  const toggleRef = useRef(null);
  const progressRef = useRef(null);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.classList.toggle('nav-open', open);
    return () => document.body.classList.remove('nav-open');
  }, [open]);

  // Esc closes the menu; leaving the mobile breakpoint closes it too.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && open) { setOpen(false); toggleRef.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const onChange = (e) => { if (!e.matches) setOpen(false); };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Smooth in-page navigation for every #anchor on the page.
  useEffect(() => {
    const onClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link || link.getAttribute('aria-disabled') === 'true') return;
      const id = link.getAttribute('href').slice(1);
      if (!id || !document.getElementById(id)) return;
      e.preventDefault();
      setOpen(false);
      scrollToSection(id);
    };
    document.addEventListener('click', onClick);

    // Honour a hash in the URL on first load.
    const id = location.hash.slice(1);
    let onLoad;
    if (id && document.getElementById(id)) {
      onLoad = () => scrollToSection(id, { updateHash: false });
      if (document.readyState === 'complete') onLoad();
      else window.addEventListener('load', onLoad);
    }
    return () => {
      document.removeEventListener('click', onClick);
      if (onLoad) window.removeEventListener('load', onLoad);
    };
  }, []);

  // Scroll spy: a thin band in the middle of the viewport decides the current section.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    SPY_IDS.forEach((id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
    return () => spy.disconnect();
  }, []);

  // Header background + progress bar.
  useEffect(() => {
    const onScroll = rafThrottle(() => {
      const y = window.scrollY;
      setScrolled(y > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0).toFixed(4) + ')';
    });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <header className={scrolled ? 'site-header is-scrolled' : 'site-header'}>
        <div className="container site-header__inner">
          <a className="brand" href="#home" aria-label="Bhuvan Varshit, back to home">
            <img className="brand__avatar" src={asset('assets/images/profile-sm.jpg')} alt="" width="44" height="44" decoding="async" />
            <span className="brand__name">Bhuvan Varshit</span>
          </a>

          <nav id="primary-nav" className={open ? 'site-nav is-open' : 'site-nav'} aria-label="Primary">
            <ul className="site-nav__list">
              {LINKS.map(({ id, label }) => (
                <li key={id}>
                  <a className={active === id ? 'site-nav__link is-active' : 'site-nav__link'} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>{label}</a>
                </li>
              ))}
              {/* Contact appears in the dropdown on mobile; on larger screens it is the pill on the right. */}
              <li className="site-nav__item--mobile">
                <a className={active === CONTACT.id ? 'site-nav__link is-active' : 'site-nav__link'} href={`#${CONTACT.id}`} aria-current={active === CONTACT.id ? 'location' : undefined}>{CONTACT.label}</a>
              </li>
            </ul>
          </nav>

          <a className={active === CONTACT.id ? 'header-cta is-active' : 'header-cta'} href={`#${CONTACT.id}`} aria-current={active === CONTACT.id ? 'location' : undefined}>{CONTACT.label}</a>

          <button ref={toggleRef} className="nav-toggle" type="button" aria-expanded={open} aria-controls="primary-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((v) => !v)}>
            <span className="nav-toggle__bar"></span>
            <span className="nav-toggle__bar"></span>
            <span className="nav-toggle__bar"></span>
          </button>
        </div>
        <div className="scroll-progress" aria-hidden="true"><span ref={progressRef}></span></div>
      </header>
      <div className={open ? 'nav-backdrop is-open' : 'nav-backdrop'} aria-hidden="true" onClick={() => setOpen(false)}></div>
    </>
  );
}
