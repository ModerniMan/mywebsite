# ModerniMan CV Refresh — Design Doc

**Date:** 2026-12-22  
**Repo:** `ModerniMan/mywebsite`  
**Size:** Small, focused refactor (~10 files modified/removed)

## Intent & Why
Transform `moderniman.co.il` from a business/agency-style portfolio into a sharp, recruiter-ready personal **CV / resume** while keeping the existing dark aesthetic and bilingual HE (RTL) / EN (LTR) support. Because the repository is public, remove the `/admin` dashboard and server-side JSON persistence entirely so all resume content lives cleanly in Git with zero auth surface.

## Goals, Non-Goals & Anti-Goals
- **Goals:**
  - Read immediately as a personal CV (compact header, experience first, scannable skills & projects, direct contact details including location).
  - Clean one-click **Print / Save as PDF** (`window.print()`) with a dedicated `@media print` A4 light stylesheet.
  - Zero admin panel, zero auth endpoints, zero runtime file writes — static-first content from `lib/translations.js`.
  - Preserve Railway Docker deployment (`Dockerfile`, `railway.json`) and all previously verified bug fixes (RTL logical properties, WCAG contrast, `icon.svg`, `viewport` export, safe `Projects.js` rendering).
- **Non-Goals:**
  - Light/dark theme switcher on screen (keeps the existing dark theme on screen; print uses clean white A4 styling).
  - New backend services, analytics, or contact form submission endpoints.
- **Anti-Goals:**
  - Any leftover agency/hiring framing ("שותפי דרך", "מחפשים אותך", "מחפשים שיתוף פעולה").
  - Printing dark backgrounds onto PDF/paper.

## Approaches Considered
1. **Light Editorial Single-Column CV:** Clean document look on screen, trades away the site's familiar dark identity.
2. **Two-Column Sidebar CV:** Classic split layout, feels tighter with 7 projects on desktop.
3. **Compact CV Refresh on Existing Dark Theme (Selected):** Keeps the dark visual style the user likes, strips all business/admin clutter, restructures into CV hierarchy, and adds clean Print-to-PDF support.

## Concrete Design & Decisions

### 1. Removals (Admin & Business Framing)
- Delete `app/admin/page.js`, `app/admin/login/page.js`, `app/api/admin/auth/route.js`, `app/api/admin/content/route.js`, `lib/data.js`, and `app/components/Team.js`.
- Remove `/api/admin/content` client fetch from `lib/LangContext.js` (read `translations` directly).
- Remove `/app/data` writable directory setup from `Dockerfile` and `/api/:path*` cache headers from `next.config.mjs`.
- Remove `team` section and nav links from `lib/translations.js`, `app/page.js`, and `app/components/Navbar.js`.

### 2. Page Structure & Section Order (My Call — Confirmable)
1. **Navbar (`Navbar.js`):** Compact sticky header with `LN` monogram, links in CV order (`ניסיון` / `מיומנויות` / `פרויקטים` / `יצירת קשר`), quick Print/PDF button, and `EN`/`עב` toggle.
2. **Compact CV Header (`Hero.js`):** Replaces the `100vh` landing hero with a tight top header (`padding-top` below navbar, no wasted full-viewport empty space): avatar, name, role title, concise summary, location pill (`חיפה והקריות` / `Haifa & Krayot, Israel`), inline contact/social chips, and primary action button **"הורדה / הדפסה כ-PDF"** (`window.print()`) + secondary jump to Experience/Contact.
3. **Experience (`Experience.js`):** Promoted to first content section below the header. Shows year, role, **company name** (my call to keep visible — core CV info), and concise description along the RTL/LTR logical-property timeline.
4. **Skills (`Skills.js`):** Placed directly after Experience so recruiters see technical + operational breadth immediately.
5. **Projects (`Projects.js` + `lib/github.js`):** Hybrid model (approved):
   - Curated private/featured projects from `lib/translations.js` (with Hebrew & English descriptions) remain displayed as Featured Projects.
   - Public GitHub repositories for `ModerniMan` are fetched automatically on the server via `https://api.github.com/users/ModerniMan/repos?sort=pushed&per_page=100` (`next: { revalidate: 3600 }`), filtering out `fork`, `archived`, and meta repos (`ModerniMan`, `mywebsite`), and rendered as an "Open Source / GitHub" subsection (with repo link, live demo `homepage` link if present, primary language, topics, and updated date). Falls back gracefully to curated projects only if GitHub is unreachable.
   - `app/page.js` becomes a Server Component that fetches GitHub repos and passes them to a client `PortfolioApp` wrapper, avoiding any client-side rate-limit or CORS issues.
6. **Contact (`Contact.js`):** Updated subtitle from business collaboration to personal CV contact ("זמין להזדמנויות ושיחת היכרות" / "Open to opportunities — let's connect"), showing Email, WhatsApp, Phone, and Location.
7. **Footer (`Footer.js`):** Minimal personal CV footer.

### 3. Print / Save as PDF (`@media print` in `globals.css`)
- Clean white background (`#ffffff`), dark ink text (`#111827` / `#374151`), subtle borders (`#d1d5db`), no glows/shadows/animations.
- Hide navbar, interactive buttons, and decorative backgrounds; render inline printed contact info (email, phone, location, GitHub/LinkedIn URLs) cleanly in the header.
- Set `break-inside: avoid` on experience items, skill categories, and project cards so PDF pages split cleanly.

### 4. Metadata (`app/layout.js`)
- Update title to `Lipaz Nussen | CV` and description to reflect personal resume/CV.
- Keep `app/icon.svg`, `export const viewport`, and `<html lang="he" dir="rtl">`.

## Open to Builder
- Exact CSS spacing, typography rhythm, subtle border/card refinements, and print margin tuning (`@page { margin: 14mm; }`) while staying faithful to the existing dark palette (`#0a0a0f`, `#16161f`, `#6366f1`).
