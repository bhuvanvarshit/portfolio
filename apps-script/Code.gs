/**
 * Contact-number request service for the portfolio  (Google Apps Script, runs in YOUR Google account).
 *
 * How it works
 *   1. A recruiter enters their email in the portfolio's "Request contact number" pop-up.
 *   2. You get an email ("Contact number request from ...") with a "Review request" button.
 *      The recruiter gets an automatic "request received" email. Your number is NOT in it.
 *   3. You open the review page and click "Approve". Only then is a return email with your number
 *      sent to that recruiter, from your Gmail. "Decline" sends nothing.
 *
 * Your number lives only in this script (PHONE below), which is private to your Google account.
 * It is never in the website, the built files or GitHub.
 * Setup steps are in apps-script/README.md.
 */

const CONFIG = {
  OWNER_NAME: 'Bhuvan Varshit',
  OWNER_ROLE: 'Flutter Developer',
  PHONE: '+91-XXXXXXXXXX',   // <-- type your number here (keep the quotes)
  LINKEDIN: 'https://www.linkedin.com/in/bhuvan-varshit-tamarana-81435a172/',
  GITHUB: 'https://github.com/bhuvanvarshit',

  // false: every request waits for you to click Approve in your email (recommended: you decide who gets your number).
  // true:  the recruiter is emailed your number straight away, with no approval. Anyone who enters a working email
  //        address gets it, so keep this false if you want to screen requests first.
  AUTO_SEND_NUMBER: false,

  MAX_REQUESTS_PER_DAY: 30,  // all recruiters together; protects your Gmail sending quota from abuse
  REQUEST_TTL_DAYS: 14       // an unreviewed request stops being approvable after this long
};

const DAY_MS = 24 * 60 * 60 * 1000;
const ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const EMAIL_PATTERN = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/;

/* ------------------------------------------------------------------ web app entry points */

/** The website posts { email } here (as text/plain, so the browser sends no CORS pre-flight). */
function doPost(e) {
  let result;
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    result = newRequest_(String(data.email || ''));
  } catch (err) {
    result = { ok: false, error: 'Something went wrong. Please try again.' };
  }
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}

/** The "Review request" link in your email opens this page. Nothing is sent until you press a button. */
function doGet(e) {
  const id = e && e.parameter && e.parameter.id ? String(e.parameter.id) : '';
  if (!id) return HtmlService.createHtmlOutput('<p style="font-family:sans-serif">The contact-number request service is running.</p>').setTitle('Request service');
  return reviewPage_(id);
}

/* ------------------------------------------------------------------ new request */

function newRequest_(rawEmail) {
  const email = rawEmail.trim().toLowerCase();
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) return { ok: false, error: 'Please enter a valid email address.' };

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const props = PropertiesService.getScriptProperties();
    const now = Date.now();
    prune_(props, now);

    // Same address asked in the last 24 hours: answer "ok" but send nothing again (stops mail-bombing someone).
    const recent = JSON.parse(props.getProperty('recent') || '{}');
    if (recent[email] && now - recent[email] < DAY_MS) return { ok: true };

    const dayKey = 'count_' + Utilities.formatDate(new Date(now), 'UTC', 'yyyy-MM-dd');
    const count = Number(props.getProperty(dayKey) || 0);
    if (count >= CONFIG.MAX_REQUESTS_PER_DAY) return { ok: false, error: 'Too many requests today. Please try again tomorrow.' };

    // Automatic mode only works once a real number is set; otherwise it quietly falls back to asking you first.
    const auto = CONFIG.AUTO_SEND_NUMBER === true && phoneConfigured_();
    const id = Utilities.getUuid();
    recent[email] = now;
    const updates = { recent: JSON.stringify(recent) };
    updates['req_' + id] = JSON.stringify({ email: email, ts: now, status: auto ? 'approved' : 'pending', decidedAt: auto ? now : undefined });
    updates[dayKey] = String(count + 1);
    props.setProperties(updates);

    if (auto) {
      sendNumber_(email, true);       // recruiter: "Thank you for contacting me" + your number
      notifyOwnerSent_(email);        // you: "number was sent to ..."
    } else {
      notifyOwner_(id, email);        // you: "Review request" button
      acknowledge_(email);            // recruiter: "request received"
    }
    return { ok: true };
  } finally {
    lock.releaseLock();
  }
}

/** Removes old requests, old "recent" entries and old daily counters so storage stays small. */
function prune_(props, now) {
  const all = props.getProperties();
  const today = 'count_' + Utilities.formatDate(new Date(now), 'UTC', 'yyyy-MM-dd');
  Object.keys(all).forEach(function (key) {
    if (key.indexOf('req_') === 0) {
      let ts = 0;
      try { ts = JSON.parse(all[key]).ts; } catch (err) { /* unreadable: remove it */ }
      if (!ts || now - ts > CONFIG.REQUEST_TTL_DAYS * DAY_MS) props.deleteProperty(key);
    } else if (key.indexOf('count_') === 0 && key !== today) {
      props.deleteProperty(key);
    }
  });
  if (all.recent) {
    const recent = JSON.parse(all.recent);
    Object.keys(recent).forEach(function (email) { if (now - recent[email] >= DAY_MS) delete recent[email]; });
    props.setProperty('recent', JSON.stringify(recent));
  }
}

/* ------------------------------------------------------------------ emails */

const BRAND = '#566330';

/** True once PHONE holds a real number (not the placeholder). */
function phoneConfigured_() {
  return !/x/i.test(CONFIG.PHONE) && CONFIG.PHONE.replace(/\D/g, '').length >= 8;
}

/** Wraps an email body in one simple, professional layout. */
function layout_(heading, innerHtml, withSignature) {
  return '<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;color:#1F2420;line-height:1.6;font-size:15px">' +
    '<div style="border-top:4px solid ' + BRAND + ';padding-top:20px">' +
    '<h2 style="margin:0 0 14px;font-size:20px;line-height:1.3;color:#1F2420">' + esc_(heading) + '</h2>' +
    innerHtml +
    (withSignature ? signature_() : '') +
    '</div></div>';
}

function signature_() {
  return '<p style="margin:26px 0 0">Best regards,<br><strong>' + esc_(CONFIG.OWNER_NAME) + '</strong><br>' + esc_(CONFIG.OWNER_ROLE) + '<br>' +
    '<a href="' + CONFIG.LINKEDIN + '" style="color:' + BRAND + '">LinkedIn</a> &nbsp;|&nbsp; <a href="' + CONFIG.GITHUB + '" style="color:' + BRAND + '">GitHub</a></p>';
}

function button_(href, label, filled) {
  return '<a href="' + href + '" style="display:inline-block;margin:0 8px 8px 0;padding:11px 20px;border-radius:6px;text-decoration:none;font-weight:600;' +
    (filled ? 'background:' + BRAND + ';color:#ffffff;border:1px solid ' + BRAND : 'background:#ffffff;color:' + BRAND + ';border:1px solid ' + BRAND) + '">' + label + '</a>';
}

/** To you: a new request came in. */
function notifyOwner_(id, email) {
  const owner = Session.getEffectiveUser().getEmail();
  const link = ScriptApp.getService().getUrl() + '?id=' + id;
  MailApp.sendEmail({
    to: owner,
    subject: 'Contact number request from ' + email,
    body: [
      email + ' has asked for your contact number through your portfolio.',
      '',
      'Review the request and approve it to email your number to them:',
      link,
      '',
      'Nothing is sent to them until you approve. Reply to this email to write to them yourself.'
    ].join('\n'),
    htmlBody: layout_('New contact number request',
      '<p><strong>' + esc_(email) + '</strong> has asked for your contact number through your portfolio.</p>' +
      '<p>Click <strong>Review request</strong>, then <strong>Approve</strong>, and a professional email with your number is sent to them from your Gmail. Nothing is sent until you approve.</p>' +
      '<p>' + button_(link, 'Review request', true) + '</p>' +
      '<p style="color:#5C6259;font-size:13px">You can also reply to this email to write to them yourself.</p>', false),
    replyTo: email,
    name: 'Portfolio requests'
  });
}

/** To the recruiter, straight away: "received". It does not contain the number. */
function acknowledge_(email) {
  MailApp.sendEmail({
    to: email,
    subject: 'Your request has been received - ' + CONFIG.OWNER_NAME,
    body: [
      'Hi,',
      '',
      "Thank you for reaching out. I've received your request for my contact number. I'll review it and email you at this address shortly.",
      '',
      'In the meantime, you are welcome to look at my work:',
      'LinkedIn: ' + CONFIG.LINKEDIN,
      'GitHub: ' + CONFIG.GITHUB,
      '',
      'Best regards,',
      CONFIG.OWNER_NAME,
      CONFIG.OWNER_ROLE
    ].join('\n'),
    htmlBody: layout_('Your request has been received',
      '<p>Hi,</p>' +
      "<p>Thank you for reaching out. I've received your request for my contact number. I'll review it and email you at this address shortly.</p>" +
      '<p>In the meantime, you are welcome to look at my work:</p>' +
      '<p>' + button_(CONFIG.LINKEDIN, 'LinkedIn', false) + button_(CONFIG.GITHUB, 'GitHub', false) + '</p>', true),
    name: CONFIG.OWNER_NAME,
    replyTo: Session.getEffectiveUser().getEmail()
  });
}

/** To you, in automatic mode: a short note that the number was sent. */
function notifyOwnerSent_(email) {
  MailApp.sendEmail({
    to: Session.getEffectiveUser().getEmail(),
    subject: 'Contact number sent to ' + email,
    body: [
      email + ' asked for your contact number through your portfolio.',
      '',
      'Automatic sending is on, so your number was emailed to them. Reply to this email to write to them directly.'
    ].join('\n'),
    htmlBody: layout_('Contact number sent',
      '<p><strong>' + esc_(email) + '</strong> asked for your contact number through your portfolio.</p>' +
      '<p>Automatic sending is on, so your number was emailed to them. Reply to this email to write to them directly.</p>', false),
    replyTo: email,
    name: 'Portfolio requests'
  });
}

/** To the recruiter: the professional email with your number. `auto` is true when no approval was needed. */
function sendNumber_(email, auto) {
  const digits = CONFIG.PHONE.replace(/\D/g, '');   // with country code, e.g. 919876543210
  const call = 'tel:+' + digits;
  const whatsapp = 'https://wa.me/' + digits;
  const intro = auto
    ? "Thank you for contacting me through my portfolio, and for your interest. As requested, here is my contact number:"
    : "Thank you for your interest, and for getting in touch. I've reviewed your request and I'm happy to share my contact number:";
  MailApp.sendEmail({
    to: email,
    subject: auto ? 'Thank you for contacting me - ' + CONFIG.OWNER_NAME : 'Re: Your request for my contact number - ' + CONFIG.OWNER_NAME,
    body: [
      'Hi,',
      '',
      intro,
      '',
      '    ' + CONFIG.PHONE + '  (phone / WhatsApp)',
      '    WhatsApp: ' + whatsapp,
      '',
      'Please feel free to call or message me. If it is easier, reply to this email with a convenient time and a few details about the opportunity, and I will get back to you.',
      '',
      'Best regards,',
      CONFIG.OWNER_NAME,
      CONFIG.OWNER_ROLE,
      'LinkedIn: ' + CONFIG.LINKEDIN
    ].join('\n'),
    htmlBody: layout_(auto ? 'Thank you for contacting me' : 'Thank you - here is my contact number',
      '<p>Hi,</p>' +
      '<p>' + esc_(intro) + '</p>' +
      '<table role="presentation" style="width:100%;border:1px solid #D9D6CB;border-radius:8px;background:#F7F5EF;margin:16px 0"><tr><td style="padding:16px 18px">' +
      '<div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:' + BRAND + ';font-weight:700">Phone / WhatsApp</div>' +
      '<div style="font-size:22px;font-weight:700;margin-top:4px"><a href="' + call + '" style="color:#1F2420;text-decoration:none">' + esc_(CONFIG.PHONE) + '</a></div>' +
      '</td></tr></table>' +
      '<p>' + button_(call, 'Call', true) + button_(whatsapp, 'WhatsApp', false) + '</p>' +
      '<p>Please feel free to call or message me. If it is easier, reply to this email with a convenient time and a few details about the opportunity, and I will get back to you.</p>', true),
    name: CONFIG.OWNER_NAME,
    replyTo: Session.getEffectiveUser().getEmail()
  });
}

/* ------------------------------------------------------------------ review page (buttons call these two functions) */

function approveRequest(id) { return decide_(String(id), 'approved'); }
function declineRequest(id) { return decide_(String(id), 'declined'); }

function decide_(id, decision) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const props = PropertiesService.getScriptProperties();
    const req = loadRequest_(props, id);
    if (!req) return { ok: false, message: 'This request was not found or has expired.' };
    if (req.status !== 'pending') return { ok: false, message: 'This request was already ' + req.status + '.' };
    if (decision === 'approved' && !phoneConfigured_()) {
      return { ok: false, message: 'Your number is not set in the script yet. Open the script, set PHONE, deploy a new version, then approve again.' };
    }
    if (decision === 'approved') sendNumber_(req.email);
    req.status = decision;
    req.decidedAt = Date.now();
    props.setProperty('req_' + id, JSON.stringify(req));
    return {
      ok: true,
      message: decision === 'approved' ? 'Done. Your number was emailed to ' + req.email + '.' : 'Declined. Nothing was sent to ' + req.email + '.'
    };
  } finally {
    lock.releaseLock();
  }
}

function loadRequest_(props, id) {
  if (!ID_PATTERN.test(id)) return null;
  const raw = props.getProperty('req_' + id);
  if (!raw) return null;
  const req = JSON.parse(raw);
  if (Date.now() - req.ts > CONFIG.REQUEST_TTL_DAYS * DAY_MS) { props.deleteProperty('req_' + id); return null; }
  return req;
}

function reviewPage_(id) {
  const req = loadRequest_(PropertiesService.getScriptProperties(), id);
  let inner;
  if (!req) {
    inner = '<p>This request was not found or has expired.</p>';
  } else if (req.status !== 'pending') {
    inner = '<p>This request was already <strong>' + esc_(req.status) + '</strong>.</p>';
  } else {
    inner =
      '<p><strong>' + esc_(req.email) + '</strong> asked for your contact number on ' + esc_(new Date(req.ts).toUTCString()) + '.</p>' +
      '<p>Approving emails your number to this address. Declining sends nothing.</p>' +
      '<div class="row"><button id="approve" class="primary">Approve and email my number</button><button id="decline">Decline</button></div>' +
      '<script>' +
      'var ID = ' + JSON.stringify(id) + ';' +
      'function run(fn) {' +
      '  var b = document.querySelectorAll("button"); for (var i = 0; i < b.length; i++) b[i].disabled = true;' +
      '  google.script.run.withSuccessHandler(function (r) { document.querySelector(".row").style.display = "none"; document.getElementById("msg").textContent = r.message; })' +
      '    .withFailureHandler(function () { document.getElementById("msg").textContent = "Something went wrong. Please try again."; for (var i = 0; i < b.length; i++) b[i].disabled = false; })[fn](ID);' +
      '}' +
      'document.getElementById("approve").onclick = function () { run("approveRequest"); };' +
      'document.getElementById("decline").onclick = function () { run("declineRequest"); };' +
      '</script>';
  }
  const html =
    '<!doctype html><html><head><base target="_top"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<style>body{font-family:system-ui,sans-serif;max-width:520px;margin:12vh auto;padding:0 20px;color:#1F2420;line-height:1.6}' +
    'h1{font-size:1.3rem}.row{display:flex;gap:10px;flex-wrap:wrap;margin:20px 0}button{padding:12px 18px;border-radius:8px;border:1px solid #bbb;background:#fff;font-size:1rem;cursor:pointer}' +
    'button.primary{background:#566330;color:#fff;border-color:#566330}button:disabled{opacity:.5;cursor:default}#msg{font-weight:600;color:#2E7D32}</style></head>' +
    '<body><h1>Contact number request</h1>' + inner + '<p id="msg"></p></body></html>';
  return HtmlService.createHtmlOutput(html).setTitle('Contact number request');
}

function esc_(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Run this once from the editor (Run > authorizeOnce) so Google asks you to allow sending mail. */
function authorizeOnce() {
  Logger.log('Mail quota left today: ' + MailApp.getRemainingDailyQuota());
}
