# Learning Log

Notes for myself, one entry per step, newest at the bottom.

## Step 0 — Environment setup (2026-12-21)

Verified my tools are installed and working:
- Git 2.54.0 — version control (local snapshots of my code)
- Node.js v26.15.1 — runs JavaScript outside the browser
- npm 11.21.3 — installs and manages packages (bundled with Node)
- GitHub CLI 2.108.0 — talk to GitHub from the terminal, already logged in
- VS Code 1.151.1 — my code editor

Created the base folder structure for the project:
- `static-site/` — Phase 1 (plain HTML/CSS/JS)
- `client/` — Phase 2+ (React app)
- `server/` — Phase 3+ (Express API)
- `LEARNING.md` — this file

## Step 1 — Static site built (2026-12-22)

Built `static-site/index.html` + `static-site/css/style.css`: a single-page
portfolio with Hero, About, Skills, Experience, Projects (placeholder),
Education, and Contact sections, built from my resume content.

Concepts learned:
- Semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`) vs generic `<div>`s
- Mobile-first CSS: base styles target small screens, `@media (min-width: ...)`
  adjusts for larger ones
- CSS variables (`:root { --accent: ... }`) to keep colors/spacing in one place
- Separation of concerns: HTML = content, CSS = appearance, kept in separate files

Known gaps, intentionally deferred to Phase 2 (since the page gets rebuilt in
React anyway, no point fixing twice):
- Mobile nav is currently invisible below 640px — needs a hamburger menu + JS
- Projects section is still a placeholder, waiting on real project details

Phase 1 closed here. Moving to Phase 2: React + Vite.
