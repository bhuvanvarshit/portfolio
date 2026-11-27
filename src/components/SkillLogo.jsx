/*
  Simple inline-SVG logos for the skills section. They are hand-drawn simplifications
  (no external images), each in its own coordinate box so they can be edited freely.
*/
const LOGOS = {
  Flutter: (
    <svg viewBox="0 0 48 48">
      <path fill="#54C5F8" d="M28.6 4 10 22.6l5.6 5.6L40 4z" />
      <path fill="#01579B" d="M28.6 22.4 19.8 31.2l8.8 8.8H40l-8.8-8.8L40 22.4z" />
      <path fill="#29B6F6" d="m15.6 28.2 5.6 5.6 5.6-5.6-5.6-5.6z" />
    </svg>
  ),
  Dart: (
    <svg viewBox="0 0 48 48">
      <path fill="#01579B" d="M6 24 14 16v16z" />
      <path fill="#29B6F6" d="M14 16h18l10 10-16 16-12-10z" />
      <path fill="#40C4FF" d="M14 16 22 8h18v18l-8-10z" />
      <path fill="#0277BD" d="M26 42 42 26v14l-2 2z" />
    </svg>
  ),
  Provider: (
    <svg viewBox="0 0 48 48" fill="none" strokeWidth="3.6">
      <circle cx="24" cy="16" r="10.5" stroke="#42A5F5" />
      <circle cx="15.5" cy="30" r="10.5" stroke="#7C4DFF" />
      <circle cx="32.5" cy="30" r="10.5" stroke="#26C6DA" />
    </svg>
  ),
  ChangeNotifier: (
    <svg viewBox="0 0 48 48" fill="none" strokeWidth="3.6" strokeLinecap="round">
      <circle cx="24" cy="24" r="3.6" fill="#FF9800" stroke="none" />
      <path d="M17 16.5a10.5 10.5 0 0 0 0 15" stroke="#2196F3" />
      <path d="M10.5 10a19.5 19.5 0 0 0 0 28" stroke="#2196F3" />
      <path d="M31 16.5a10.5 10.5 0 0 1 0 15" stroke="#FF9800" />
      <path d="M37.5 10a19.5 19.5 0 0 1 0 28" stroke="#FF9800" />
    </svg>
  ),
  'REST APIs': (
    <svg viewBox="0 0 48 48">
      <g stroke="#64B5F6" strokeWidth="1.6">
        <path d="M24 24 41 24M24 24 32.5 38.7M24 24 15.5 38.7M24 24 7 24M24 24 15.5 9.3M24 24 32.5 9.3" />
      </g>
      <g fill="#90CAF9">
        <circle cx="41" cy="24" r="3.4" /><circle cx="32.5" cy="38.7" r="3.4" /><circle cx="15.5" cy="38.7" r="3.4" />
        <circle cx="7" cy="24" r="3.4" /><circle cx="15.5" cy="9.3" r="3.4" /><circle cx="32.5" cy="9.3" r="3.4" />
      </g>
      <circle cx="24" cy="24" r="10" fill="#1E88E5" />
      <text x="24" y="27.4" textAnchor="middle" fontSize="9" fontWeight="800" fontFamily="Arial, sans-serif" fill="#fff">API</text>
    </svg>
  ),
  Firebase: (
    <svg viewBox="0 0 32 32">
      <path fill="#FFCA28" d="M5 25 8 4.4c.2-1 1.5-1.3 2-.4l3.4 6.1z" />
      <path fill="#FFA000" d="M5 25 17 2.2c.4-.8 1.5-.7 1.8.1l4.2 8.2z" />
      <path fill="#F57C00" d="M5 25 23 10.5 27 25 16 31z" />
      <path fill="#FFCA28" d="M13.4 10.1 17 2.8l-5 14.6z" opacity=".55" />
    </svg>
  ),
  FastAPI: (
    <svg viewBox="0 0 48 48">
      <circle cx="24" cy="24" r="21" fill="#009688" />
      <path fill="#fff" d="M26.5 8 14 26h8l-3 14 14-20h-9z" />
    </svg>
  ),
  Python: (
    <svg viewBox="0 0 48 48">
      <path fill="#3776AB" d="M23.7 5C15 5 15.6 8.8 15.6 8.8v4H24V14H12.3S6 13.3 6 23.6s5.5 9.9 5.5 9.9H15v-4.8s-.2-5.5 5.4-5.5h9.5s5.3.1 5.3-5.1V10.4S36 5 23.7 5z" />
      <path fill="#FFD43B" d="M24.3 43c8.7 0 8.1-3.8 8.1-3.8v-4H24V34h11.7S42 34.7 42 24.4s-5.5-9.9-5.5-9.9H33v4.8s.2 5.5-5.4 5.5h-9.5s-5.3-.1-5.3 5.1v8.1S12 43 24.3 43z" />
      <circle cx="19.4" cy="9.8" r="1.8" fill="#fff" /><circle cx="28.6" cy="38.2" r="1.8" fill="#fff" />
    </svg>
  ),
  PostgreSQL: (
    <svg viewBox="0 0 48 48">
      <circle cx="26" cy="20" r="14" fill="#336791" />
      <circle cx="13.5" cy="25" r="7.5" fill="#26527A" />
      <path d="M33 29c4 8 .5 13-4 12" fill="none" stroke="#336791" strokeWidth="5.5" strokeLinecap="round" />
      <circle cx="30" cy="17" r="2.4" fill="#fff" />
      <path d="M22 8c2-2 6-3 9-1" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity=".6" />
    </svg>
  ),
  JavaScript: (
    <svg viewBox="0 0 48 48">
      <rect width="48" height="48" rx="4" fill="#F7DF1E" />
      <text x="43" y="42" textAnchor="end" fontSize="24" fontWeight="800" fontFamily="Arial, sans-serif" fill="#111">JS</text>
    </svg>
  ),
  React: (
    <svg viewBox="0 0 48 48" fill="none" stroke="#61DAFB" strokeWidth="2.4">
      <ellipse cx="24" cy="24" rx="20" ry="7.6" />
      <ellipse cx="24" cy="24" rx="20" ry="7.6" transform="rotate(60 24 24)" />
      <ellipse cx="24" cy="24" rx="20" ry="7.6" transform="rotate(120 24 24)" />
      <circle cx="24" cy="24" r="3.6" fill="#61DAFB" stroke="none" />
    </svg>
  ),
  Git: (
    <svg viewBox="0 0 48 48">
      <rect x="8" y="8" width="32" height="32" rx="4.5" transform="rotate(45 24 24)" fill="#F05033" />
      <g stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M21.5 15.5v17M21.5 22l9 6" />
      </g>
      <g fill="#fff"><circle cx="21.5" cy="15" r="3.2" /><circle cx="21.5" cy="33" r="3.2" /><circle cx="31" cy="28.5" r="3.2" /></g>
    </svg>
  ),
  Postman: (
    <svg viewBox="0 0 48 48">
      <circle cx="24" cy="24" r="21" fill="#FF6C37" />
      <path d="M15 33 32 16" stroke="#fff" strokeWidth="4.2" strokeLinecap="round" />
      <circle cx="34" cy="14" r="4.4" fill="#fff" />
      <circle cx="14" cy="34" r="3.6" fill="#fff" />
      <path d="M26 31c3 2 7 1 8-2" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" fill="none" />
    </svg>
  )
};

export const hasSkillLogo = (name) => Boolean(LOGOS[name]);

export default function SkillLogo({ name }) {
  const logo = LOGOS[name];
  return <span className="skill-logo" aria-hidden="true">{logo}</span>;
}
