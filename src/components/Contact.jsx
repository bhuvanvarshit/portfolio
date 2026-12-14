import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import Reveal from './Reveal';
import PhoneRequestModal from './PhoneRequestModal';
import { SITE_CONFIG } from '../config';
import { linkClass, useCvViewLink, useSite, useSiteLink } from '../context/SiteContext';

/** Copy text to the clipboard (with a fallback for browsers or pages where the Clipboard API is blocked). */
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    } catch (err) {
      return false;
    }
  }
}

const handle = (v) => v.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

/** Lets the site owner add a CV from the page. It is stored in this browser only. */
function CvUpload() {
  const { localCv, uploadCv, removeCv } = useSite();
  const view = useCvViewLink();
  const inputRef = useRef(null);

  const onChange = (e) => {
    uploadCv(e.target.files[0]);
    e.target.value = '';   // allow choosing the same file again
  };

  return (
    <Reveal className="cv-upload">
      <input ref={inputRef} type="file" accept="application/pdf,.pdf" hidden onChange={onChange} />
      <div className="cv-upload__actions">
        <button className="btn btn--secondary" type="button" onClick={() => inputRef.current.click()}>
          <Icon name="upload" /> {localCv ? 'Replace CV' : 'Upload CV'}
        </button>
        {view && (
          <a className="btn btn--ghost" href={view.href} target="_blank" rel="noopener noreferrer">
            <Icon name="eye" /> View CV
          </a>
        )}
        {localCv && <button className="chip-btn" type="button" onClick={removeCv}>Remove</button>}
      </div>
    </Reveal>
  );
}

/** One labelled form field. */
function Field({ label, id, wide, children }) {
  return (
    <div className={wide ? 'cx-field cx-field--wide' : 'cx-field'}>
      <label htmlFor={id}>{label}</label>
      {children}
    </div>
  );
}

export default function Contact() {
  const { toast } = useSite();
  const linkedin = useSiteLink('linkedin');
  const github = useSiteLink('github');
  const resume = useSiteLink('resume');

  const email = SITE_CONFIG.emailAddress || '';
  const phoneOnRequest = Boolean(SITE_CONFIG.phoneOnRequest);

  // Clicking the copy icon shows a green "Copied" beside it for two seconds.
  const [copied, setCopied] = useState(false);
  const copiedTimer = useRef(null);
  useEffect(() => () => clearTimeout(copiedTimer.current), []);
  const copyEmail = async () => {
    if (await copyText(email)) {
      setCopied(true);
      clearTimeout(copiedTimer.current);
      copiedTimer.current = setTimeout(() => setCopied(false), 2000);
    } else {
      toast('Could not copy. The address is ' + email);
    }
  };

  // The number is not published on the page. The phone button opens a request dialog for recruiters.
  const [requestOpen, setRequestOpen] = useState(false);
  const openRequest = () => {
    if (!email) { toast('Email address will be added soon.'); return; }
    setRequestOpen(true);
  };

  // There is no server behind this portfolio, so "Send message" opens a Gmail draft addressed to Bhuvan with the form filled in.
  const onSubmit = (e) => {
    e.preventDefault();
    if (!email) { toast('Email address will be added soon.'); return; }
    const f = new FormData(e.currentTarget);
    const get = (k) => String(f.get(k) || '').trim();
    const lines = [
      get('message'),
      '',
      '—',
      `Name: ${get('name')}`,
      `Email: ${get('email')}`,
      get('phone') && `Phone: ${get('phone')}`,
      get('company') && `Company: ${get('company')}`
    ].filter((l) => l !== false);
    const params = new URLSearchParams({
      view: 'cm', fs: '1', to: email,
      su: `Portfolio enquiry from ${get('name')}`,
      body: lines.join('\n')
    });
    window.open(`https://mail.google.com/mail/?${params.toString()}`, '_blank', 'noopener,noreferrer');
    toast('Opening a Gmail draft with your message.');
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-title" data-guide-section tabIndex={-1}>
      <div className="container">
        <div className="cx-split">
          {/* Left: plain contact details */}
          <Reveal className="cx-info" from="up">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title" className="section-title">Let's Connect</h2>
            <p className="cx-lead">Have a project in mind? Let's connect and discuss how I can help bring your ideas to life.</p>

            <h3 className="cx-info__title">Get in touch today</h3>
            <p className="cx-info__lead">I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.</p>

            <ul className="cx-lines">
              {email && (
                <li>
                  <Icon name="mail" />
                  <span>{email}</span>
                  <span className="cx-actions">
                    {copied && <span className="cx-copied" role="status"><Icon name="check" /> Copied</span>}
                    <button className="cx-icon-btn" type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address">
                      <Icon name="copy" />
                    </button>
                    {phoneOnRequest && (
                      <button className="cx-icon-btn" type="button" onClick={openRequest} aria-label="Request contact number by email" title="Request contact number">
                        <Icon name="call" />
                      </button>
                    )}
                  </span>
                </li>
              )}
              <li><Icon name="pin" /><span>Hyderabad, India</span></li>
            </ul>

            <div className="cx-links">
              <a className={linkClass('cx-link', github.disabled)} {...github.props}>
                <Icon name="github" />
                <span><strong>GitHub</strong><small>{SITE_CONFIG.github ? handle(SITE_CONFIG.github) : 'Coming soon'}</small></span>
              </a>
              <a className={linkClass('cx-link', linkedin.disabled)} {...linkedin.props}>
                <Icon name="linkedin" />
                <span><strong>LinkedIn</strong><small>{SITE_CONFIG.linkedin ? handle(SITE_CONFIG.linkedin) : 'Coming soon'}</small></span>
              </a>
              <a className={linkClass('cx-link cx-link--wide', resume.disabled)} {...resume.props}>
                <Icon name="file" />
                <span><strong>Download My Resume</strong></span>
              </a>
            </div>
          </Reveal>

          {/* Right: message form */}
          <Reveal as="form" className="cx-form" from="up" onSubmit={onSubmit} aria-label="Send me a message">
            <Field label="Name" id="cx-name"><input id="cx-name" name="name" type="text" placeholder="Your name" autoComplete="name" required /></Field>
            <Field label="Email" id="cx-email"><input id="cx-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></Field>
            <Field label="Phone" id="cx-phone"><input id="cx-phone" name="phone" type="tel" placeholder="Your phone number" autoComplete="tel" /></Field>
            <Field label="Company" id="cx-company"><input id="cx-company" name="company" type="text" placeholder="Your company (optional)" autoComplete="organization" /></Field>
            <Field label="Message" id="cx-message" wide><textarea id="cx-message" name="message" rows="5" placeholder="Please type your message here..." required></textarea></Field>
            <button className="cx-submit" type="submit">Send message</button>
          </Reveal>
        </div>

        {SITE_CONFIG.allowCvUpload && <CvUpload />}
      </div>

      {requestOpen && (
        <PhoneRequestModal
          email={email}
          onDraft={(failed) => toast(failed ? "Couldn't send it automatically, so a Gmail draft opened. Press Send there." : 'Opening a Gmail draft to request the number.')}
          onClose={() => setRequestOpen(false)}
        />
      )}
    </section>
  );
}
