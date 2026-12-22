# ModerniMan CV Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor `ModerniMan/mywebsite` into a compact, dark-themed bilingual (HE/EN) personal CV with clean A4 print-to-PDF support, zero `/admin` surface, and automatic server-side GitHub public repository syncing alongside curated featured projects.

**Architecture:** `app/page.js` becomes an `async` Next.js Server Component that fetches public repositories for `ModerniMan` via `lib/github.js` (cached hourly with `next: { revalidate: 3600 }`) and passes them to a client `PortfolioApp` shell (`app/components/PortfolioApp.js`). All static CV copy lives in `lib/translations.js` (no `/admin`, no `/api/admin/*`, no filesystem writes), while `app/globals.css` keeps the existing dark palette on screen and switches to a crisp white A4 layout in `@media print`.

**Tech Stack:** Next.js 14.2 (`output: 'standalone'`), React 18, Framer Motion 11, react-icons, Node built-in `node:test`, Docker / Railway.

**Spec:** `docs/superpowers/specs/2026-12-22-cv-refresh-design.md`

## Global Constraints
- Preserve Railway Docker deployment (`Dockerfile`, `railway.json`) and Next.js `output: 'standalone'`.
- Keep bilingual HE (`rtl`) / EN (`ltr`) switching with `document.documentElement.dir`/`lang` sync and CSS logical properties.
- Keep WCAG AA contrast on dark theme (`--text-muted: #8e8ea3`) and clean high-contrast white background in `@media print`.
- Zero admin routes, auth endpoints, `ADMIN_PASS` references, or `/app/data` writes.
- Zero business/hiring copy ("שותפי דרך", "מחפשים אותך", "מחפשים שיתוף פעולה").
- No new npm dependencies required.

## Review Focus
1. **GitHub API unreachable, 403 rate-limited, or slow:** `fetchGithubProjects` must time out cleanly (5s) and return `[]` without throwing or breaking SSR of `/`.
2. **Unsafe or malformed `homepage` URLs in GitHub repos:** `normalizeGithubRepos` must reject non-`http(s)` URLs (e.g. `javascript:`) and normalize bare whitespace to `null`.
3. **Public repos with `description: null` and empty `topics: []` (the current real state of `ModerniMan` repos):** `Projects.js` must render clean fallback copy and language tags without empty badges or broken layout.
4. **Forks, archived repos, and meta repos (`ModerniMan`, `mywebsite`):** Must be filtered out case-insensitively so only real projects appear.
5. **Print / PDF output (`@media print`):** Interactive nav/buttons/glows must hide, printed contact details (email, phone, location, GitHub/LinkedIn) must appear cleanly in the header, and cards/experience rows must avoid mid-block page splits (`break-inside: avoid`).

---

### Task 1: Remove Admin Panel, API Routes, and Business Team Section

**Files:**
- Delete: `app/admin/page.js`, `app/admin/login/page.js`, `app/api/admin/auth/route.js`, `app/api/admin/content/route.js`, `lib/data.js`, `app/components/Team.js`
- Modify: `Dockerfile`, `next.config.mjs`, `lib/LangContext.js`

**Interfaces:**
- Produces: `LangProvider({ children })` and `useLang()` returning `{ lang, t, dir, toggle }` sourced synchronously from `lib/translations.js` (no network fetch).

- [ ] **Step 1: Delete admin pages, API routes, `lib/data.js`, and `app/components/Team.js`**

Remove the files and empty directories (`app/admin`, `app/api`).

- [ ] **Step 2: Clean `Dockerfile` and `next.config.mjs`**

Remove the `/app/data` directory creation block from `Dockerfile` and remove the `/api/:path*` header entry from `next.config.mjs`. Keep security headers and `output: 'standalone'` intact.

- [ ] **Step 3: Simplify `lib/LangContext.js`**

Remove `content` state and the `fetch('/api/admin/content')` effect; read `translations[lang]` directly while keeping the `useEffect` that syncs `document.documentElement.lang` and `document.documentElement.dir`.

- [ ] **Step 4: Verify no leftover admin or `Team` references in removed paths**

Run: `rg -n "api/admin|/admin|lib/data|Team" app lib next.config.mjs Dockerfile || true`
Expected: Only temporary reference in `app/page.js` / `lib/translations.js` / `Navbar.js` (to be cleaned in Tasks 3–4); zero hits in `LangContext.js`, `next.config.mjs`, `Dockerfile`.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "chore: remove admin panel, API routes, and team section"
```

---

### Task 2: GitHub Public Repos Fetcher (`lib/github.js`) with Unit Tests

**Files:**
- Create: `lib/github.js`
- Test: `tests/github.test.mjs`

**Interfaces:**
- Produces:
  - `normalizeGithubRepos(rawRepos, options = {})` → `Array<{ id: number|string, name: string, description: string, tags: string[], link: string|null, repoUrl: string, language: string|null, stars: number, updatedAt: string|null }>`
  - `fetchGithubProjects(username = 'ModerniMan', options = {})` → `Promise<Array<NormalizedRepo>>`

- [ ] **Step 1: Write failing unit tests in `tests/github.test.mjs`**

Use `node:test` and `node:assert/strict` to test:
1. `normalizeGithubRepos` filters out `fork: true`, `archived: true`, and meta repos (`ModerniMan`, `mywebsite`, case-insensitive).
2. `normalizeGithubRepos` handles `description: null` and empty `topics: []`, deduplicates `language` + `topics` case-insensitively, caps tags at 5.
3. `normalizeGithubRepos` accepts `https://` / `http://` `homepage` URLs and turns `javascript:alert(1)` or blank strings into `null`.
4. `fetchGithubProjects` parses a mocked successful `fetch` response and passes `User-Agent` and `Accept` headers.
5. `fetchGithubProjects` returns `[]` on HTTP 403/500, malformed JSON, or rejected/timed-out `fetch`.

- [ ] **Step 2: Run tests to verify they fail**

Run: `node --test tests/github.test.mjs`
Expected: FAIL with module not found (`lib/github.js`).

- [ ] **Step 3: Implement `lib/github.js`**

Export `DEFAULT_EXCLUDED_REPOS`, `normalizeGithubRepos(rawRepos, options)`, and `fetchGithubProjects(username = 'ModerniMan', options = {})`:
- `fetchGithubProjects` accepts optional `{ fetchImpl = fetch, revalidate = 3600, timeoutMs = 5000, exclude }` so unit tests can inject `fetchImpl` cleanly without network calls.
- Uses `next: { revalidate }` on `fetchImpl` options for Next.js App Router hourly ISR caching and `AbortSignal.timeout(timeoutMs)` for fail-safe SSR.
- Catches all errors and returns `[]`.

- [ ] **Step 4: Run tests to verify they pass**

Run: `node --test tests/github.test.mjs`
Expected: PASS (all 5 test cases green, 0 failures).

- [ ] **Step 5: Commit**

```bash
git add lib/github.js tests/github.test.mjs
git commit -m "feat: add server-side GitHub public repo fetcher with tests"
```

---

### Task 3: CV Copy, Metadata, and Server-to-Client Wiring

**Files:**
- Modify: `lib/translations.js`
- Modify: `app/layout.js`
- Create: `app/components/PortfolioApp.js`
- Modify: `app/page.js`

**Interfaces:**
- Consumes: `fetchGithubProjects` from `lib/github.js`, `LangProvider`/`useLang` from `lib/LangContext.js`.
- Produces: `PortfolioApp({ githubProjects })` client shell rendering sections in CV order (`Navbar`, `Hero`, `Experience`, `Skills`, `Projects`, `Contact`, `Footer`), and `app/page.js` Server Component passing `githubProjects`.

- [ ] **Step 1: Update `lib/translations.js` for CV positioning and hybrid Projects labels**

- Remove `team` from both `he` and `en`, and remove `nav.team`.
- Update `hero` copy for CV framing: keep name/title/subtitle, add `printPdf` (`הדפסה / שמירה כ-PDF` / `Print / Save PDF`), `location` (`חיפה והקריות` / `Haifa & Krayot, Israel`), `contactCta` (`יצירת קשר` / `Contact`), `experienceCta` (`ניסיון תעסוקתי` / `Experience`).
- Add `projects.featuredTitle` (`פרויקטים נבחרים` / `Featured Projects`), `projects.githubTitle` (`פרויקטים ציבוריים ב-GitHub` / `Public GitHub Repositories`), `projects.githubSubtitle` (`מתעדכן אוטומטית מהפרופיל שלי ב-GitHub` / `Synced automatically from my GitHub profile`), `projects.noDescription` (`פרויקט ציבורי ב-GitHub` / `Public repository on GitHub`).
- Update `contact.subtitle` to personal CV copy (`זמין להזדמנויות חדשות ולשיחת היכרות` / `Open to new opportunities — feel free to reach out`).

- [ ] **Step 2: Update `app/layout.js` metadata**

Update `metadata.title` to `'Lipaz Nussen | CV'` and `metadata.description` to `'Lipaz Nussen — Operations, Technology & Management Resume / CV'`, keeping `viewport` export and `<html lang="he" dir="rtl">`.

- [ ] **Step 3: Create `app/components/PortfolioApp.js` and refactor `app/page.js` to Server Component**

- `app/components/PortfolioApp.js` (`'use client'`): wraps `<LangProvider>` and renders sections in recruiter-first CV order: `Navbar`, `<main>` containing `Hero`, `Experience`, `Skills`, `<Projects githubProjects={githubProjects} />`, `Contact`, then `Footer`.
- `app/page.js` (Server Component, no `'use client'`): exports `revalidate = 3600` and `export default async function Home()` that awaits `fetchGithubProjects('ModerniMan')` and renders `<PortfolioApp githubProjects={githubProjects} />`.

- [ ] **Step 4: Commit**

```bash
git add lib/translations.js app/layout.js app/components/PortfolioApp.js app/page.js
git commit -m "feat: switch homepage to Server Component CV layout with GitHub sync"
```

---

### Task 4: Compact Dark CV Components & Clean A4 Print Stylesheet

**Files:**
- Modify: `app/components/Navbar.js`
- Modify: `app/components/Hero.js`
- Modify: `app/components/Projects.js`
- Modify: `app/components/Contact.js`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: `useLang()` from `lib/LangContext.js`, `githubProjects` prop on `Projects({ githubProjects = [] })`.

- [ ] **Step 1: Update `app/components/Navbar.js`**

- Reorder links to CV order: `#experience`, `#skills`, `#projects`, `#contact` (no `#team`).
- Add a compact Print/PDF button (`onClick={() => window.print()}`) next to the `EN`/`עב` toggle.
- Add `no-print` class on `<nav>`.

- [ ] **Step 2: Update `app/components/Hero.js` into a compact CV header**

- Remove `100vh` landing layout in favor of a tight CV header block (`className="hero cv-header"`).
- Show avatar, name, title, concise subtitle, location badge (`t.hero.location`), inline print-visible contact bar (`lipaz@moderniman.co.il`, `053-219-1924`, `github.com/ModerniMan`, `linkedin.com/in/lipaznussen`), social icon links, and action buttons: primary **Print / Save PDF** button (`onClick={() => window.print()}`) + secondary `#contact` button.

- [ ] **Step 3: Update `app/components/Projects.js` for hybrid Featured + GitHub repos**

- Accept `{ githubProjects = [] }`.
- Render curated featured projects (`t.projects.items`) in the compact grid.
- When `githubProjects.length > 0`, render a clean `Public GitHub Repositories` sub-block below with each repo's `name`, `description || t.projects.noDescription`, `tags`, `repoUrl` (`t.projects.viewCode`), and optional `link` (`t.projects.viewLive`).

- [ ] **Step 4: Update `app/components/Contact.js`**

- Include Location (`t.contact.location` / `t.contact.locationValue`) alongside Email, WhatsApp, and Phone in a balanced 2×2 or 4-column responsive grid.

- [ ] **Step 5: Refine `app/globals.css` for compact CV rhythm and `@media print`**

- Remove unused `.team-*` styles.
- Tighten `.hero` / `.cv-header` and `.section` vertical spacing so the page scans cleanly like a CV while preserving the existing dark palette (`#0a0a0f`, `#16161f`, `#6366f1`, `--text-muted: #8e8ea3`).
- Style `.cv-meta`, `.cv-print-contacts`, `.github-projects-block`, `.github-repo-card`, and `.nav-print-btn`.
- Add `@media print` rules: `@page { size: A4; margin: 14mm; }`, white background (`#ffffff`), high-contrast dark ink (`#111827`, `#374151`), hide `.no-print` / `.hero-buttons` / `.hero-socials` / `.hero::before`, reveal `.cv-print-contacts`, reset Framer Motion inline opacity/transform so every section prints even if not scrolled into view (`opacity: 1 !important; transform: none !important;`), and add `break-inside: avoid` on `.timeline-item`, `.skill-category`, `.project-card`, `.github-repo-card`.

- [ ] **Step 6: Commit**

```bash
git add app/components/Navbar.js app/components/Hero.js app/components/Projects.js app/components/Contact.js app/globals.css
git commit -m "feat: compact dark CV UI, GitHub repos section, and A4 print CSS"
```

---

### Task 5: Full Verification (Unit Tests, Production Build, Runtime Check)

**Files:**
- Verify only (no code edits unless fixing a discovered issue).

- [ ] **Step 1: Run unit tests**

Run: `node --test tests/github.test.mjs`
Expected: Exit code 0, all tests pass.

- [ ] **Step 2: Run production build**

Run: `npm run build`
Expected: Exit code 0; no `/admin` or `/api/admin/*` routes in route manifest; `/icon.svg` present; `/` builds cleanly.

- [ ] **Step 3: Check for leftover admin/team strings**

Run: `rg -n "api/admin|/admin|שותפי דרך|מחפשים אותך|ADMIN_PASS" app lib Dockerfile next.config.mjs || true`
Expected: Zero matches.

- [ ] **Step 4: Smoke-test the built server output**

Start the standalone server briefly on a local port (e.g. `PORT=3123 node .next/standalone/server.js`), verify HTTP 200 on `/` contains `ליפז נוסן`, `סלקום`, and at least one fetched GitHub repo (`yken_staic` or `WOSBOT`), and `/admin` returns 404, then stop the temporary process.
