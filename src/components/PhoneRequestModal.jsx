import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { SITE_CONFIG } from '../config';

/**
 * "Request contact number" pop-up (native <dialog>: focus trap, Esc to close, dimmed backdrop).
 * The number is not published on the page. A recruiter enters just their email:
 *   - with SITE_CONFIG.requestEndpoint set, the email goes to the site owner's Google Apps Script (apps-script/Code.gs),
 *     which emails the owner a review link and the recruiter a "received" message. The owner's approval then
 *     emails the number to the recruiter. The website never sees or holds the number;
 *   - with no endpoint, or if sending fails, a Gmail draft to the owner opens instead.
 *   email   - the owner's address (used for the Gmail draft)
 *   onDraft - called when the Gmail draft was opened instead of sending; its argument is true if sending failed
 *   onClose - called when the dialog closes, however it was closed
 */

/** Sends the request to the Apps Script. Throws if it was not accepted. */
async function sendRequest(endpoint, from) {
  const res = await fetch(endpoint, {
    method: 'POST',
    // text/plain is a "simple" request, so the browser sends no CORS pre-flight (which Apps Script cannot answer).
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ email: from })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.ok !== true) throw new Error(data.error || 'Request was not accepted');
}

export default function PhoneRequestModal({ email, onDraft, onClose }) {
  const dialogRef = useRef(null);
  const [status, setStatus] = useState('idle');   // idle | sending | sent
  const [sentTo, setSentTo] = useState('');
  const endpoint = (SITE_CONFIG.requestEndpoint || '').trim();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.body.classList.add('modal-open');
    return () => document.body.classList.remove('modal-open');
  }, []);

  const close = () => dialogRef.current.close();

  /** Fallback: a Gmail draft the visitor sends themselves. */
  const openDraft = (from, failed = false) => {
    const params = new URLSearchParams({
      view: 'cm', fs: '1', to: email,
      su: `Contact number request from ${from}`,
      body: ['Hi Bhuvan,', '', "I'd like to request your contact number.", '', `You can reach me at: ${from}`].join('\n')
    });
    window.open(`https://mail.google.com/mail/?${params.toString()}`, '_blank', 'noopener,noreferrer');
    onDraft(failed);
    close();
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    const f = new FormData(e.currentTarget);
    const from = String(f.get('email') || '').trim();
    if (String(f.get('website') || '')) { setSentTo(from); setStatus('sent'); return; }   // hidden field filled in: a bot, so pretend it worked

    if (!endpoint) { openDraft(from); return; }
    setStatus('sending');
    try {
      await sendRequest(endpoint, from);
      setSentTo(from);
      setStatus('sent');
    } catch (err) {
      setStatus('idle');
      openDraft(from, true);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal modal--request"
      aria-labelledby="req-title"
      aria-describedby="req-desc"
      onClose={onClose}
      onClick={(e) => { if (e.target === dialogRef.current) close(); }}   // click on the dimmed backdrop
    >
      <div className="modal__dialog reqmodal">
        <button className="icon-btn modal__close" type="button" aria-label="Close" onClick={close}>
          <Icon name="x" />
        </button>

        {status === 'sent' ? (
          <div className="reqmodal__done" role="status">
            <span className="reqmodal__icon reqmodal__icon--ok" aria-hidden="true"><Icon name="check" /></span>
            <h2 id="req-title" className="reqmodal__title">Request sent</h2>
            <p id="req-desc" className="reqmodal__text">
              Thank you for contacting me! Please check the inbox of <strong>{sentTo}</strong> (and your spam folder). You will receive an email from me shortly.
            </p>
            <div className="reqmodal__actions">
              <button className="btn btn--primary" type="button" onClick={close}>Done</button>
            </div>
          </div>
        ) : (
          <>
            <header className="reqmodal__head">
              <span className="reqmodal__icon" aria-hidden="true"><Icon name="call" /></span>
              <div>
                <h2 id="req-title" className="reqmodal__title">Request contact number</h2>
                <p id="req-desc" className="reqmodal__text">
                  My number isn't listed publicly. Enter your email and I'll send it to you.
                </p>
              </div>
            </header>

            <form className="reqmodal__form" onSubmit={onSubmit}>
              <div className="cx-field">
                <label htmlFor="req-email">Your email</label>
                <input id="req-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required disabled={status === 'sending'} />
              </div>
              {/* Hidden from people; spam bots fill it in and are ignored. */}
              <input className="reqmodal__trap" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />

              <p className="reqmodal__note">
                <Icon name="mail" /> {endpoint
                  ? "Your request goes straight to me, and you will get an email from me shortly. Please check your spam folder too."
                  : 'Sending opens a Gmail draft addressed to me. Press Send there to raise the request.'}
              </p>

              <div className="reqmodal__actions">
                <button className="btn btn--ghost" type="button" onClick={close}>Cancel</button>
                <button className="btn btn--primary" type="submit" disabled={status === 'sending'}>
                  <Icon name="send" /> {status === 'sending' ? 'Sending…' : 'Send request'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
