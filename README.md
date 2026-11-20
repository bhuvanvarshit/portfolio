# Bhuvan Varshit — Portfolio (React edition)

A **React + Vite** portfolio. It began as a plain HTML/CSS/JS site and was converted with the
look unchanged: the three stylesheets are the originals, and the markup and class names were kept.

## Run

```bash
npm install        # once
npm run dev        # http://localhost:5173 with hot reload
npm run build      # production build into dist/
npm run preview    # serve dist/ locally
```

## Project structure

```
Bhuvan_Portfolio_React/
  index.html                 SEO metadata, fonts, JSON-LD, <div id="root">
  vite.config.js
  public/                    copied to the site root as-is
    assets/images/profile.jpg
    assets/projects/         project screenshots
    resume/                  Bhuvan_Varshit_Resume.pdf goes here
  src/
    main.jsx                 entry point; imports the 3 stylesheets
    App.jsx                  page layout and providers
    config.js                SITE_CONFIG: email, LinkedIn, GitHub, resume, join date
    utils.js                 small helpers (smooth scroll, tenure, storage)
    styles/                  style.css, animations.css, responsive.css (unchanged)
    data/
      projects.js            project content (edit here)
      tricky.js              what Tricky says, tour order, tab hints
    context/
      SiteContext.jsx        toast + link handling (missing links become "coming soon")
      TrickyContext.jsx      Tricky's state: speech, mood, tour, narration, mute
    components/
      Header, Hero, About, Skills, Projects, Experience, Beyond, Contact
      TrickyRobot (the SVG robot), Bubble (speech bubble), TrickyGuide (floating widget)
      Reveal (scroll reveal), Icon (SVG sprite)
```

## Things to fill in

| What | Where |
| --- | --- |
| Email, LinkedIn, GitHub | `src/config.js` |
| Resume PDF | `public/resume/Bhuvan_Varshit_Resume.pdf` |
| Profile photo | `public/assets/images/profile.jpg` (already added) |
| Project text, screenshots, links | `src/data/projects.js` (set `verified: true` after reviewing) |
| Experience & education timeline | `src/components/Experience.jsx` (`ENTRIES`) |
| Colours | CSS variables at the top of `src/styles/style.css` |

Nothing is invented: missing links render as disabled "coming soon" items, and missing
screenshots show placeholders.

## Deploy

`npm run build` creates a static site in `dist/` (relative paths, so it works from any folder).


- **Netlify / Vercel / Cloudflare Pages:** connect the repo, build command `npm run build`, publish directory `dist`.
- **GitHub Pages:** upload the contents of `dist/` (or use a Pages action that runs the build).
- After deploying, add `og:url`, `og:image` and a canonical link to `index.html`.

## Where the logic lives

| Feature | Files |
| --- | --- |
| Links, toast, resume check | `config.js`, `SiteContext.jsx` |
| Scroll reveal, timeline, time in role | `Reveal.jsx` |
| Navigation, scroll spy, mobile menu | `Header.jsx` |
| Project cards and details pop-up | `data/projects.js`, `Projects.jsx` |
| Tricky (speech, tour, mood, mute) | `TrickyContext.jsx`, `TrickyRobot.jsx`, `Bubble.jsx`, `TrickyGuide.jsx` |
