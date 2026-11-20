import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { SITE_CONFIG, LINK_RULES } from '../config';
import { asset } from '../utils';
import { clearCv, loadCv, saveCv } from '../cvStore';

const SiteContext = createContext(null);
export const useSite = () => useContext(SiteContext);

const MAX_CV_BYTES = 10 * 1024 * 1024;   // 10 MB

/**
 * Shared site services:
 *  - toast(message): short message in a polite live region
 *  - resumeOk: false when the published resume file is missing (checked only over http/https)
 *  - localCv / uploadCv / removeCv: a CV uploaded in this browser, used by the Download CV button
 */
export function SiteProvider({ children }) {
  const [toastText, setToastText] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [resumeOk, setResumeOk] = useState(true);
  const [localCv, setLocalCv] = useState(null);   // { url, name } or null
  const timer = useRef(null);

  const toast = useCallback((message) => {
    setToastText(message);
    setToastVisible(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToastVisible(false), 3200);
  }, []);

  // Is the published resume file really there?
  useEffect(() => {
    const resume = SITE_CONFIG.resume;
    if (!resume || !/^https?:$/.test(location.protocol)) return undefined;
    let cancelled = false;
    fetch(asset(resume), { method: 'HEAD' })
      .then((res) => {
        // Some dev servers answer unknown paths with index.html (status 200), so check the type too.
        const isPage = (res.headers.get('content-type') || '').includes('text/html');
        if (!cancelled && (!res.ok || isPage)) setResumeOk(false);
      })
      .catch(() => { /* offline: leave the link as is */ });
    return () => { cancelled = true; };
  }, []);

  // Restore a CV uploaded earlier in this browser.
  useEffect(() => {
    let cancelled = false;
    loadCv()
      .then((saved) => {
        if (cancelled || !saved) return;
        setLocalCv({ url: URL.createObjectURL(saved.blob), name: saved.name });
      })
      .catch(() => { /* storage unavailable */ });
    return () => { cancelled = true; };
  }, []);

  // Free the temporary file address when it is replaced or the page closes.
  useEffect(() => () => { if (localCv) URL.revokeObjectURL(localCv.url); }, [localCv]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const uploadCv = useCallback(async (file) => {
    if (!file) return;
    const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
    if (!isPdf) { toast('Please choose a PDF file.'); return; }
    if (file.size > MAX_CV_BYTES) { toast('That file is over 10 MB. Please choose a smaller PDF.'); return; }
    try {
      await saveCv(file);
      setLocalCv({ url: URL.createObjectURL(file), name: file.name });
      toast('CV saved in this browser. The Download CV buttons now use it.');
    } catch (e) {
      toast('Could not save the CV in this browser.');
    }
  }, [toast]);

  const removeCv = useCallback(async () => {
    try { await clearCv(); } catch (e) { /* nothing to clear */ }
    setLocalCv(null);
    toast('Uploaded CV removed.');
  }, [toast]);

  const value = useMemo(
    () => ({ toast, resumeOk, toastText, toastVisible, localCv, uploadCv, removeCv }),
    [toast, resumeOk, toastText, toastVisible, localCv, uploadCv, removeCv]
  );
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

/**
 * Turns a config key (email | linkedin | github | resume) into anchor props.
 * Missing values become a disabled link that shows a toast instead of a made-up address.
 * For `resume`, a CV uploaded in this browser takes priority over the published file.
 */
export function useSiteLink(key) {
  const { toast, resumeOk, localCv } = useSite();
  const rule = LINK_RULES[key];

  if (key === 'resume' && localCv) {
    return { disabled: false, text: rule.text(), props: { href: localCv.url, download: 'Bhuvan_Varshit_CV.pdf' } };
  }

  const value = (SITE_CONFIG[key] || '').trim();
  const disabled = !value || (key === 'resume' && !resumeOk);

  if (disabled) {
    return {
      disabled: true,
      text: key === 'resume' ? rule.text() : null,
      props: {
        'aria-disabled': 'true',
        onClick: (e) => { e.preventDefault(); toast(rule.missing); }
      }
    };
  }
  const props = { href: rule.href(value) };
  const external = typeof rule.external === 'function' ? rule.external(value) : rule.external;
  if (external) { props.target = '_blank'; props.rel = 'noopener noreferrer'; }
  if (key === 'resume') props.download = true;
  return { disabled: false, text: rule.text(value), props };
}

/** Address to open the CV in a new tab: the uploaded one first, then the published file (if it exists). */
export function useCvViewLink() {
  const { localCv, resumeOk } = useSite();
  if (localCv) return { href: localCv.url, source: 'uploaded' };
  if (SITE_CONFIG.resume && resumeOk) return { href: asset(SITE_CONFIG.resume), source: 'published' };
  return null;
}

/** Adds the `is-disabled` class used by the stylesheet. */
export const linkClass = (base, disabled) => (disabled ? `${base} is-disabled` : base);
