# Harikrishnan P — Portfolio

Personal portfolio of **Harikrishnan P**, AI Application Engineer at Thirdwave Corporation, Japan.

**Live site:** https://harikrishnanportfolio.web.app

## Tech Stack

- **React 18** + **Vite 7** (needs Node 20.19+ or 22.12+)
- **Tailwind CSS 3** — near-black / electric-lime terminal-inspired design system
- **Framer Motion** — scroll reveals, streaming terminal, palette transitions
- **Firebase Hosting** — static hosting with security headers (CSP etc. in `firebase.json`) and a 404 page.
  If you add a new third-party script, font or API, add its domain to the CSP there or the browser will block it.
- **Web3Forms** — serverless contact form

## Features

- **Live hero terminal** that streams `whoami` output character-by-character like an LLM
- **Command palette (Ctrl+K)** — keyboard-first navigation: jump to sections, copy email, download CV, open socials
- Single-page scroll with shell-command section headers (`cat ./about.md`, `ls ./projects`, …)
- Filterable project grid styled as terminal windows
- Experience log with live "current" indicator, education records
- Auto-playing credentials carousel with keyboard navigation and next-slide preloading
- Live Tokyo (JST) clock in the contact section
- Contact form with loading / success / error states
- Film grain, scanlines, and blinking block cursors for texture

## Development

```bash
npm install
npm run dev       # start dev server
npm run build     # production build → dist/
npm run preview   # preview the production build
```

## Deployment

```bash
npm run build
firebase deploy --only hosting
```

## Updating content

Two files hold everything:

- `src/data.js` — **structure**: ids, images, tech tags, links, dates.
- `src/i18n.jsx` — **text**: every sentence, once under `en` and once under `ja`.
  A missing `ja` entry falls back to English, so you can write the Japanese later.

The hero line "N projects · N credentials" and the footer year update by themselves.

### Convert an image to webp first

All site images are `.webp`, max 1600px wide. From the repo root:

```bash
node -e "require('sharp')('IN.png').resize({width:1600,withoutEnlargement:true}).webp({quality:82}).toFile('OUT.webp')"
```

### Add a certification or achievement

1. Convert the image to `public/assets/images/certifications/certification-9.webp`
   (use the next free number; for achievements, `achievements/achievement-9.webp`).
2. In `src/data.js`, add an entry to `certifications` (or `achievements`).
   The array order is the display order, so put a new one at the top:

   ```js
   {
     id: 'aws-ml-specialty',     // unique, lowercase
     image: '/assets/images/certifications/certification-9.webp',
     title: 'AWS Certified Machine Learning – Specialty',
     issuer: 'Amazon Web Services',
     date: '2027-01',            // 'YYYY-MM'; shown as "Jan 2027" / "2027年1月"
     url: 'https://…',           // optional: adds a "verify" link
   },
   ```
3. Optional: a Japanese title in `src/i18n.jsx` → `ja.credentials.titles['<id>']`
   (useful for achievements like "1st place"; certificate names can stay in English).

### Add a project

1. Convert a screenshot (16:9 works best) to `public/assets/images/projects/<id>.webp`.
2. In `src/data.js`, add an entry to `projects` (the array order is the display order):

   ```js
   {
     id: 'my-app',               // short, lowercase; shown as my-app.app / .apk
     title: 'My App',
     category: 'web',            // 'web' or 'mobile'
     work: true,                 // only for work projects: shows the "work" badge
     fit: 'contain',             // only for tall or odd-shaped screenshots
     image: '/assets/images/projects/my-app.webp',
     tech: ['react', 'firebase'],
     github: '#',                // '#' hides the link
     live: '#',
   },
   ```
3. In `src/i18n.jsx`, add the description under `en.projects.desc['my-app']`
   and `ja.projects.desc['my-app']`. If the Japanese title differs, also add it to `ja.projects.titles`.

### Add a job or a new point at work

1. In `src/data.js`, add `{ company, current: true }` to the top of `experience`.
   Remove `current: true` from the old job.
2. In `src/i18n.jsx`, add `role`, `place`, `period` and `points` under `en.experience.items['<company>']`
   and `ja.experience.items['<company>']` (`ja` can also set `company` for the Japanese name).
   Write `period` per language, e.g. `'2027 — present'` / `'2027年 — 現在'`.

### Add a skill

Add `{ name, icon, color }` to a group in `src/components/Skills.jsx`.
Brand icons come from `react-icons/si` (search https://react-icons.github.io/react-icons/icons/si/);
anything without a brand icon can use a `lucide-react` icon.

### Update the CV

Replace `public/assets/P.HARIKRISHNAN Resume.pdf` (English) or
`public/assets/Harikrishnan_Rirekisho.pdf` (Japanese) with a file of the same name.

### Check, then publish

```bash
npm run dev                       # look at it in both languages (日本語 / EN toggle)
npm run build
firebase deploy --only hosting
git add -A && git commit -m "Add ..." && git push
```

## Project Structure

```
src/
├── App.jsx                    # Assembles nav, palette, sections, footer
├── main.jsx                   # Entry point
├── data.js                    # Structure: project ids, images, tech tags, links, dates
├── i18n.jsx                   # All visible text, English + Japanese
├── index.css                  # Palette, grain, scanlines, cursor, scrollbars
├── hooks/
│   └── useTypewriter.js       # Looping typewriter for hero roles
└── components/
    ├── Nav.jsx                # Fixed top bar
    ├── CommandPalette.jsx     # Ctrl+K action palette
    ├── Hero.jsx               # Big type + streaming terminal
    ├── Section.jsx            # Shared section shell with $ command header
    ├── About.jsx              # Bio, modules, clients
    ├── Projects.jsx           # Filterable terminal-window project cards
    ├── Experience.jsx         # Work log + education
    ├── Skills.jsx             # Grouped skill chips
    ├── Credentials.jsx        # Achievements / certifications tabs
    ├── Carousel.jsx           # Reusable image carousel
    ├── Contact.jsx            # Info rows, JST clock, Web3Forms form
    └── Footer.jsx
```
