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

## Step 2 — React + Vite + Tailwind rebuild (2026-12-23)

Rebuilt the static site as a React app in `client/`, scaffolded with
`npm create vite@latest client -- --template react`, then added Tailwind CSS
v4 via `@tailwindcss/vite` (no separate config file needed in v4).

Structure: one component per section in `client/src/components/`
(`Navbar`, `Hero`, `About`, `Skills`, `Experience`, `Projects`, `Education`,
`Contact`), assembled in `App.jsx`.

Concepts to go back and study:
- **JSX** — HTML-like syntax inside JavaScript functions, compiled by Vite.
  Every component file is a function that `return`s JSX and ends with
  `export default ComponentName`.
- **Props** — how data is passed into a component. See `SkillGroup.jsx`
  (takes `title` + `items`) and `ExperienceItem.jsx` (takes `dates`, `title`,
  `company`, `bullets`) — one component definition, reused with different
  data instead of copy-pasting markup. `Skills.jsx` and `Experience.jsx` show
  the calling side: an array of data, `.map()`'d into one `<Component />`
  per entry, each needing a unique `key` prop (React uses this to track
  which item is which across re-renders).
- **`useState`** — React's way of storing values that change and need to
  re-render the UI when they do. Used in `Navbar.jsx` to track whether the
  mobile menu is open (`const [open, setOpen] = useState(false)`), which
  also fixes the Phase 1 mobile-nav gap.
- **`useEffect` + `fetch`** — used in `Projects.jsx` to request data from
  the Phase 3 API once, when the component first loads, and store the
  result with `useState`. Worth re-reading closely — this is the bridge
  between frontend and backend.
- **Tailwind utility classes** — styling written directly in `className`
  instead of a separate CSS file (e.g. `className="bg-slate-900 text-teal-400"`).
  Trade-off to think about: faster to write and keeps styles colocated with
  markup, but class lists get long and the "what does this look like" is
  less obvious at a glance than a named CSS class.

Phase 2 closed here. Moving to Phase 3: Node.js + Express.

## Step 3 — Express API (2026-12-23)

Built `server/index.js`: a minimal Express server with two endpoints —
`GET /api/health` (returns `{ status: "ok" }`, useful for checking the
server is alive) and `GET /api/projects` (returns the project list, empty
for now until real project data is added in `server/data/projects.js`).

Concepts to go back and study:
- **What a backend server actually is** — a separate program (`server/`,
  port 3001) from the frontend (`client/`, port 5173). They're two
  independent processes that talk over HTTP, not one combined app.
- **REST endpoints** — a URL path (`/api/projects`) plus an HTTP method
  (`GET`) that returns JSON. `app.get(path, handler)` in Express is the
  pattern: define a path, define what to send back.
- **CORS** — browsers block a page on one origin (`localhost:5173`) from
  fetching data from another (`localhost:3001`) unless the server
  explicitly allows it. `app.use(cors())` is what grants that permission.
  Worth reading up on why this restriction exists (it's a security
  protection, not an arbitrary annoyance).
- **Environment variables via `.env`** — `PORT=3001` lives in `server/.env`
  (gitignored) and is read via `process.env.PORT` after `import 'dotenv/config'`.
  `.env.example` documents what variables are needed without real values,
  for anyone else setting up the project.
- **ES modules in Node** — `"type": "module"` in `server/package.json` is
  what allows `import`/`export` syntax (matching the frontend) instead of
  Node's older `require`/`module.exports` style.

Phase 3 closed here. Next: Phase 4, PostgreSQL (Neon) + Prisma, to replace
the empty in-memory `projects` array with a real database.

## Step 4 — Neon + Prisma database (2026-12-25)

Created a Neon Postgres project (console.neon.tech, free tier), linked it
with the Neon CLI (`neon init`), which populated `server/.env` with a real
`DATABASE_URL` and installed a Neon Claude Code plugin. Ran
`npx prisma migrate dev --name init`, which created the actual `Project`
table in that live database from `prisma/schema.prisma`.
`GET /api/projects` now queries real Postgres via Prisma Client — still
returns `[]` since no project rows exist yet, but it's a real database
query, not a hardcoded array.

Concepts to go back and study:
- **Migrations** — `prisma/migrations/20261225193150_init/migration.sql`
  is the actual SQL (`CREATE TABLE "Project" (...)`) that `migrate dev`
  generated from the schema and ran against Neon. Worth opening that file
  to see the SQL Prisma wrote on your behalf.
- **Why the frontend didn't need to change** — `Projects.jsx` was already
  written to fetch from `/api/projects` and expects a list back; it has no
  idea whether that list came from a JS array or Postgres. This is the
  payoff of the frontend/backend split from Phase 3.
- **Neon branching** (not yet used here, worth reading about) — Neon lets
  you create a separate copy of the database per feature/environment
  (like a Git branch, but for data), e.g. a "dev" branch vs. "production."
  We're using the single default "production" branch for now since this
  is a personal project with no real users yet.
- **`DATABASE_URL` vs `DATABASE_URL_UNPOOLED`** — Neon gives two
  connection strings; the pooled one (`DATABASE_URL`) is what a normal
  app server should use, the unpooled one is for tools that need a direct
  connection (like running migrations in some setups). Worth reading
  Neon's docs on connection pooling to understand why both exist.

Phase 4 closed here. Core app (frontend + backend + database) is now
feature-complete locally. Remaining work is hosting it live: Cloudflare
Pages for `client/` (done — see deployment notes) and Render for `server/`
(pending), then wiring the deployed frontend to the deployed backend.
