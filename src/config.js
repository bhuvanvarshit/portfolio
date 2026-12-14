/* ----------------------------------------------------------------------
   SITE CONFIG — edit these values. Empty values show as "coming soon"
   instead of linking to a made-up address.
   ---------------------------------------------------------------------- */
export const SITE_CONFIG = {
  // Opens a new Gmail compose window addressed to you (no account-chooser page; signed-in visitors land straight on "New message").
  email: 'https://mail.google.com/mail/?view=cm&fs=1&to=bhuvanvarshit2001@gmail.com',  // a web link, or a plain address like 'name@example.com'
  emailAddress: 'bhuvanvarshit2001@gmail.com',     // shown on the Email card and copied by "Copy Email" (leave '' to hide)
  phoneOnRequest: true,                        // true: the Contact section shows a phone button that opens "Request contact number" instead of a phone number

  // "Request contact number" pop-up. Paste the web-app URL of your Google Apps Script here (setup: apps-script/README.md).
  // Then each request emails you a "Review request" link, the recruiter gets an automatic "received" email, and when you click
  // Approve your number is emailed to them from your Gmail. Your number lives only in that script, never on the website.
  // If this is '' (or sending fails), the pop-up opens a Gmail draft to you instead.
  requestEndpoint: 'https://script.google.com/macros/s/AKfycbyuv8obpU2-UQtNO2S1-9-DYkwbO2aDA18L8qebbDXq5r_MYMTDHIy6CF6NJH1CEu0/exec',
  linkedin: 'https://www.linkedin.com/in/bhuvan-varshit-tamarana-81435a172/',
  github: 'https://github.com/bhuvanvarshit',
  resume: 'resume/Bhuvan_Varshit_Resume.pdf',  // put your PDF in /public/resume with this name
  joinDate: '2025-03-18',                      // ACS Technologies Limited joining date
  allowCvUpload: false                         // shows the "Upload CV" button in Contact (off for the public site)
};

import { asset } from './utils';

const isWebLink = (v) => /^https?:\/\//i.test(v);

/** How each config key becomes a link. `missing` is the message shown for an empty value. */
export const LINK_RULES = {
  // A web link (https://...) opens in a new tab; a plain address opens the visitor's mail app.
  email: { href: (v) => (isWebLink(v) ? v : 'mailto:' + v), text: (v) => (isWebLink(v) ? 'Gmail' : v), external: isWebLink, missing: 'Email will be added soon.' },
  linkedin: { href: (v) => v, text: (v) => v.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''), external: true, missing: 'LinkedIn link will be added soon.' },
  github: { href: (v) => v, text: (v) => v.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''), external: true, missing: 'GitHub link will be added soon.' },
  resume: { href: (v) => asset(v), text: () => 'Download PDF', external: false, missing: 'CV will be available soon.' }
};
