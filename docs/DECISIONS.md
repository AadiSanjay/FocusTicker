# Decisions

Each entry has three lines: what we chose, what we rejected, and why.
Write the "why" in your own words; this file is interview prep.
Entries marked *(draft)* were seeded by Claude from the project plan. Rewrite
them in your own words before treating them as yours.

---

### 2026-11-22: Fixed time, variable scope *(draft)*
- **Chose:** about 170h ending mid-May 2027, split into cycles with time
  budgets and a cut list decided ahead of time.
- **Rejected:** a ~300h "everything, done properly" plan that ran to
  fall 2027.
- **Why:** the recruiting cycle that matters opens summer 2027. A finished,
  explainable project with real users beats a bigger unfinished one.
  (Basecamp's Shape Up: fixed time, variable scope.)

### 2026-11-22: Boring stack, no extra infrastructure *(draft)*
- **Chose:** one Node service, one Postgres database (Neon), managed hosting,
  about a dozen integration tests, minimal CI.
- **Rejected:** microservices, Redis, queues, GraphQL, staging, Kubernetes.
- **Why:** none of them solves a problem 79 users have. Each one adds things
  to learn and maintain, and adding them without a reason is a red flag in
  interviews.

### 2026-11-22: Server language: TypeScript + Node *(draft)*
- **Chose:** TypeScript on Node.js.
- **Rejected:** Python + FastAPI.
- **Why:** it's the same async model (Promises, the event loop) I already use
  in the extension. It's one language across the extension, server, and
  dashboard, so they can share code like the site list. It also has fewer
  hidden layers than FastAPI's automatic validation and dependency injection.
  Trade-off I'm accepting: I have to learn TypeScript too.

### 2026-11-22: Database: PostgreSQL *(draft)*
- **Chose:** PostgreSQL.
- **Rejected:** SQLite (single file, awkward on hosted servers with several
  instances); MongoDB and other document stores (our data is small and
  regular, so tables fit it).
- **Why:** per-site daily totals are rows with a fixed shape, and we need
  aggregation for the dashboard. Postgres is also the most common production
  SQL database, so the skill carries over.

### 2026-11-22: Plain SQL through `pg`, no ORM yet *(draft)*
- **Chose:** handwritten SQL with the `pg` library.
- **Rejected:** Prisma, Drizzle, and other ORMs, for now.
- **Why:** an ORM writes SQL for you. I want to understand the queries first,
  so I can tell later what an ORM is doing and when it's doing it badly.

### 2026-11-22: The extension stays JavaScript *(draft; superseded 2026-11-26, see "React + Vite + TypeScript for extension pages")*
- **Chose:** keep the extension in plain JavaScript.
- **Rejected:** migrating it to TypeScript now.
- **Why:** it works and has users. Migrating would add a build step and risk
  to tracking accuracy without adding features. Revisit when we add sync code.

### 2026-11-22: Store only per-site daily totals *(draft)*
- **Chose:** store (site domain, date, seconds) on the server.
- **Rejected:** URLs, page titles, and per-visit event logs.
- **Why:** it's the least data that still powers sync and the dashboard.
  Less data means less to leak, a simpler privacy policy, and easier deletion.

### 2026-11-25: X support through an optional host permission *(draft)*
- **Chose:** keep the manifest's required hosts as they are. Add x.com under
  `optional_host_permissions`. A "Turn on X" button on the options page calls
  `permissions.request`, and the X content script is registered at runtime
  with `scripting.registerContentScripts`.
- **Rejected:** adding x.com to `content_scripts.matches`. If Chrome treats it
  as a new warning, it disables FocusTicker for every existing user until they
  accept, and some never would.
- **Why:** nobody gets paused on update. Trade-off I'm accepting: X needs one
  click for every user, so it isn't fully "on by default". This adds the
  `scripting` permission, so I check its warning with the update testing tool
  before shipping. M3's custom sites reuse the same mechanism.

### 2026-11-25: One release for X + escalating timer + listing fixes *(draft)*
- **Chose:** Release 1 bundles X support, M1 (color stages, pulse, soft
  limit, settings), and the store listing fixes (privacy URL, data boxes, a
  description with no brand list) in one submission.
- **Rejected:** shipping X on its own first, then M1 later.
- **Why:** one update for users and one review. X and M1 both need the new
  options page anyway. Trade-off: X ships a few weeks later, and a bug after
  release is harder to trace to one change.

### 2026-11-25: Telling existing users about X *(draft)*
- **Chose:** a one-time line in the overlay's details panel ("New: X support,
  turn it on in settings"). Clicking it messages the background, which opens
  the options page.
- **Rejected:** opening a "what's new" tab on update (too intrusive);
  settings page only (almost nobody would find it).
- **Why:** it fits the non-intrusive principle. Trade-off: people who never
  open the details panel won't see it.

### 2026-11-26: Why a backend at all *(draft)*
- **Chose:** build an optional backend with accounts.
- **Rejected:** local-only stats.
- **Why:** users should keep their history when they switch laptops and sign
  in to the same account. That needs data on a server I control. A year of
  history alone wouldn't need one: about 365 days × 11 sites of daily totals
  is ~100 KB, and `storage.local` holds 10 MB.

### 2026-11-26: Stats page lives inside the extension *(draft)*
- **Chose:** a full extension page opened in its own tab (a
  `chrome-extension://` URL), linked from the popup.
- **Rejected:** a public website dashboard, for now.
- **Why:** it reads local data directly and works offline. Once the backend
  exists it can fetch from the server too. A website would need hosting, a
  domain, CORS, and a second sign-in flow, because `chrome.identity` only
  works inside the extension. Revisit if users want stats on a phone.

### 2026-11-26: React + Vite + TypeScript for extension pages; overlay unchanged *(draft)*
- **Chose:** React + Vite + TypeScript for the popup, options page, and stats
  page. The overlay (`content.js`) stays plain JavaScript.
- **Rejected:** plain HTML/JS for the new pages; React in the overlay.
- **Why:** a year of stats is a real UI, and Vite's build step makes
  TypeScript nearly free. One toolset for all new pages. The overlay works
  and users rely on it. Rewriting it would load React into every page on 10+
  sites and risk host-page layout bugs, for no user benefit. Convert existing
  code only after baseline tests exist.
- **Timing (2026-11-26):** the options page ships as plain HTML/JS in
  Release 1 and is rebuilt in React in Release 2. Rejected: React already in
  Release 1 (two big new things at once) and keeping it plain for good. The
  cost is redoing one small page.

### 2026-11-26: Express 5 for the server *(draft)*
- **Chose:** Express 5 on Node + TypeScript.
- **Rejected:** Fastify (built-in validation and structure, more conventions
  to learn first); Hono (modern and small, fewer examples).
- **Why:** the easiest to learn, the most help available when I'm stuck, and
  the most widely recognized. Express 5 is current, so I avoid Express 4
  tutorials.

### 2026-11-26: Migrations with node-pg-migrate, written in SQL *(draft)*
- **Chose:** node-pg-migrate, with each migration written as SQL.
- **Rejected:** dbmate (a standalone tool, also good); ORM or query-builder
  migration tools (they'd hide the SQL).
- **Why:** schema changes are versioned in git and run in the same order on
  my laptop, in tests, and in production, exactly once each. Writing them in
  SQL is SQL practice. It fits the raw-SQL decision.

### 2026-11-26: Vitest for all tests *(draft)*
- **Chose:** Vitest for the extension, the stats page, and the server.
- **Rejected:** Node's built-in test runner (no dependency, fewer features);
  Jest (older, extra setup for TypeScript and Vite).
- **Why:** the natural pair with Vite, TypeScript works out of the box, and
  there's one runner to learn.

### 2026-11-26: Hosting: Render free + Neon free *(draft)*
- **Chose:** Render's free web service for the server, Neon's free Postgres
  for the database. $0 to start.
- **Rejected:** Render's free Postgres (historically deleted after a set
  time); Railway (no real free tier); Fly.io (more ops than I need).
- **Why:** capacity isn't the limit. 78 users syncing every 5 minutes is
  ~0.3 requests/second, and a year of data is ~300k small rows. The cost of
  free is that the server sleeps when idle, so the first request is slow.
  The outbox and retry cover that. Upgrade to Render's ~$7/month plan if it
  hurts. Check current limits before relying on them.

### 2026-11-26: Quality tools now vs. later *(draft)*
- **Chose now:** Vitest unit and API tests, GitHub Actions CI, input
  validation, and security basics (HTTPS, CORS, rate limiting, secrets in
  environment variables).
- **Deferred:** Playwright, uptime checks, error tracking, Docker.
- **Why:** add each one when a real problem needs it. Error tracking in the
  extension would send data to a third party, which is a privacy and
  disclosure change.

### 2026-11-26: One new technology at a time *(draft)*
- **Chose:** each milestone introduces at most one major new technology.
- **Rejected:** learning TypeScript, React, Vite, Node, Postgres, OAuth, and
  deployment together.
- **Why:** at 8 hours a week, learning several new things at once is how
  projects stall, and it makes bugs harder to place.

### Open
- **V4 go/no-go:** late January, after SQL basics and asking users whether
  they'd use accounts and sync.
- **M3 custom sites:** only if demand is confirmed.
