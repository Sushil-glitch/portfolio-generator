# FOLIO.STUDIO — QA Testing & Defect Audit Report

**Audit Date:** 2026-12-09  
**Scope:** Full static source audit, TypeScript type-check (`tsc --noEmit`), and Vite production build (`vite build`).  
**Note on Environment:** Browser automation (Playwright / Chrome DevTools MCP) was unavailable in this environment (`ENOTFOUND registry.npmjs.org` for Playwright; Chrome remote debugging approval timed out). All findings below explicitly distinguish **Build/Type-Check Verified**, **Static Code Findings**, and **Blocked Runtime/Browser Tests**. No application code was modified during this audit.

---

## 1. Test Execution Summary

| Category | Executed | Passed | Failed | Blocked | Notes |
| --- | ---: | ---: | ---: | ---: | --- |
| TypeScript (`tsc --noEmit`) | 1 | 1 | 0 | 0 | Passed cleanly (`0` errors) |
| Production Build (`vite build`) | 1 | 1 | 0 | 0 | `525` modules transformed in `1.43s`; 1 chunk size warning (`index-*.js` > 500 kB) |
| Static Code, Security & A11y Audit | 18 | 6 | 12 | 0 | Full inspection of `src/`, `public/`, `vite.config.ts`, `tsconfig.json`, `vercel.json` |
| Live Browser / E2E / Responsive / Lighthouse | 12 | 0 | 0 | 12 | Blocked: no local Playwright/Chromium and no live Chrome DevTools connection |
| **Total** | **32** | **7** | **12** | **12** | *(1 build warning noted under Performance)* |

---

## 2. Confirmed Defects by Severity

- **P0 (Critical):** 1
- **P1 (High):** 4
- **P2 (Medium):** 7
- **P3 (Low):** 3
- **Total Defects:** 15

### Defect Table

| ID | Page | Defect | Severity | Reproduction Steps | Expected Result | Actual Result | Evidence | Affected File | Recommended Fix |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| QA-01 | `/`, `/preview/mina`, `/build/mina` | External third-party image hosts (`images.higgs.ai`, `motionsites.ai`, `figma.site`) are a single point of failure | P0 | Open Mina portfolio when external hosts are blocked, rate-limited, or offline | All flagship portrait sprites, project shots, and marquee assets load reliably from owned/local assets | Portrait falls back to 3D `Character` and `BACKUP` swaps local WebPs for projects/GIFs, but the 59-sprite living portrait depends entirely on `images.higgs.ai` | Static code inspection (`GIFS`, `DECOR`, `REST`, `IDS`) | `src/samples/mina/assets.ts`, `src/samples/mina/Portrait.tsx`, `src/samples/mina/engine.js`, `src/lib/data.ts` | Self-host verified assets in `public/img/` or an owned CDN/storage bucket with documented licenses |
| QA-02 | All routes (`/`, `/samples`, `/build/*`) | Main JS bundle exceeds 500 kB (`1,307.38 kB` raw / `373.01 kB` gzip) | P1 | Run `npm run build` | Three.js / R3F / Motion are split into async chunks so non-3D routes stay lightweight | Vite emits chunk size warning for `index-DsVl5IZd.js` (`1,307.38 kB`) because `Stage` and `three` are eagerly imported on `Home` and shared chunks | `npm run build` output (`dist/assets/index-DsVl5IZd.js`) | `vite.config.ts`, `src/pages/Home.tsx`, `src/components/Stage.tsx` | Configure `build.rolldownOptions.output.manualChunks` (or `codeSplitting`) for `three`/`@react-three/fiber`/`motion` and lazy-load `Stage` |
| QA-03 | `/build/:id` | `localStorage` quota overflow when uploading multiple base64 images; no `beforeunload` guard | P1 | Upload portrait photo + multiple project images (up to 900px WebP) until ~5 MB `localStorage` limit is reached, then refresh | Images persist reliably or oversized uploads are blocked with a clear action; unsaved state warns on tab close | `saveDraft` catches `QuotaExceededError` and returns `false` (showing "Not saved" banner), but edits are silently lost on refresh/close | Static code inspection (`saveDraft`, `resize`, `edited`) | `src/pages/Builder.tsx`, `src/lib/storage.ts` | Store uploaded blobs in IndexedDB (or object storage when backend exists), enforce size limits on upload, and add a `beforeunload` warning when `saved === false` |
| QA-04 | `/build/:id` | Switching or opening a different template before editing loads prior `localStorage` draft instead of the new template's demo | P1 | Edit any field in `/build/mina`, then open `/build/orbit` in a new session/navigation before editing | Unedited template preview or explicit prompt to apply existing draft vs. template sample | `loadDraft(template.demo)` returns `folio.draft.v4` whenever it exists in `localStorage`, overriding `template.demo` | Static code inspection (`useState(() => loadDraft(...))`, `useEffect` on `[template]`) | `src/pages/Builder.tsx`, `src/lib/storage.ts` | Scope drafts per template or ask the user whether to keep their existing draft or load the new template's sample |
| QA-05 | `/preview/mina`, `/build/mina` | 3D `Character` fallback only wakes on `pointermove`/`pointerdown`; hover moods are unreachable on touchscreens | P1 | Open Mina fallback 3D character on a mobile touch device without moving a mouse cursor | Character wakes on touch/scroll or gentle idle animation, and moods are accessible via tap | `st.awake` starts `false` (eyes closed) and only sets `true` on `pointermove` or mesh `onPointerDown`; `hover` moods (`winkL`, `winkR`, `kiss`, `cross`) require pointer hover | Static code inspection (`Character.tsx` lines 33, 43-50, 72-95) | `src/samples/mina/Character.tsx` | Wake on touch/visibility or start awake on coarse-pointer (`pointer: coarse`) devices; cycle moods on tap |
| QA-06 | `/preview/*`, `/p/*`, `/build/*` | `ProjectDialog` lacks focus trap and uses `<div role="dialog">` instead of native `<dialog>` | P2 | Open any project modal and press `Tab` repeatedly | Focus stays trapped inside the modal until closed with `Escape` or `Close` | `Tab` moves focus to background page elements behind the `.dlg` overlay | Static code inspection (`ProjectDialog`) | `src/samples/shared.tsx` | Use native `<dialog>` (`showModal()`) or add a `Tab` focus-trap inside `ProjectDialog` |
| QA-07 | `/build/:id`, `/p/:id` | No input validation on email/URLs; phone number is included in public share links by default | P2 | Enter malformed email/URL (e.g. `"not a url"`) or enter a phone number and click "Copy share link" | Inline validation warns on invalid email/URL; phone number is opt-in for public sharing | `safeUrl()` prepends `https://` to arbitrary non-scheme strings; `phone` is serialized into the `#` share payload by default | Static code inspection (`Builder.tsx`, `safeUrl`, `encodeShare`) | `src/pages/Builder.tsx`, `src/lib/storage.ts` | Add inline email/URL validation feedback and an explicit "Include phone in public link" toggle (off by default) |
| QA-08 | `/p/:id` | `imageUrl()` allows arbitrary external `http(s)` URLs in shared portfolios | P2 | Open a crafted `/p/mina#...` link containing a third-party tracking URL in `photo` or `projects[].img1` | Only owned/bundled/approved image origins are rendered | Visitor's browser fetches the arbitrary external URL, exposing visitor IP/User-Agent | Static code inspection (`imageUrl`) | `src/lib/storage.ts` | Restrict `imageUrl()` to `/img/*`, `data:image/*`, and approved storage domains |
| QA-09 | `/build/:id`, `/` | `LiveFrame` scales iframes via CSS `transform: scale(...)`, altering `100vh`/`100svh` and `position: fixed` behavior in Phone preview | P2 | Switch Builder preview to `Phone` (`390px`) and inspect hero height or open `ProjectDialog` | Preview matches real `390px` mobile viewport proportions | `iframe` height is `size.h / scale` (`> 1000px` when scaled), stretching `100svh` hero sections vertically | Static code inspection (`LiveFrame.tsx`, `Builder.tsx`) | `src/components/LiveFrame.tsx`, `src/pages/Builder.tsx` | Constrain `Phone` preview container height to a realistic mobile aspect ratio (e.g. `390x844`) or provide an "Open in new tab" preview |
| QA-10 | `/preview/mina`, `/build/mina` | First-word name split breaks for initial-prefixed names (e.g. `"K. Karthik"`, `"Dr. A. P. J."`) | P2 | Enter `"K. Karthik"` in Builder Name field | Displays full name or smart given-name handling | `data.name.trim().split(/\s+/)[0]` renders `"Hi, i'm k."` | Static code inspection (`Hero` in `Mina.tsx`) | `src/samples/mina/Mina.tsx` | Handle single-letter/dot-terminated prefixes (e.g., `"Dr."`, `"K."`) or allow a display-name override |
| QA-11 | `/`, `/templates`, `/builder` | Duplicate routes (`/templates`, `/builder`) and unvalidated `VITE_RESUME_URL` anchor in `Nav` | P2 | Visit `/templates` or `/builder`, or set `VITE_RESUME_URL` to a non-http scheme | Canonical routes redirect cleanly; `VITE_RESUME_URL` is validated via `safeUrl` | Duplicate routes render directly without redirect; `Nav.tsx` renders `<a href={resumeUrl}>` raw | Static code inspection (`main.tsx`, `Nav.tsx`) | `src/main.tsx`, `src/components/Nav.tsx` | Redirect `/templates` -> `/samples` and `/builder` -> `/build`, and pass `resumeUrl` through `safeUrl()` with `rel="noreferrer"` |
| QA-12 | `/`, `/samples` | `Home` eagerly mounts a live `<LiveFrame src="/frame/mina?demo">` iframe on initial load | P2 | Load `/` | Heavy iframe + WebGL/GIFs in `Steps` section only mount when scrolled near | `Steps` mounts `<LiveFrame>` immediately on page load (with `loading="lazy"` attribute on iframe) | Static code inspection (`Home.tsx` line 136) | `src/pages/Home.tsx` | Mount `Steps` `LiveFrame` via `IntersectionObserver` when approaching the section |
| QA-13 | `/build/:id` | Dynamic list items (`projects`, `services`, `experience`, `education`, `awards`) use array index `key={i}` | P3 | Add 2+ projects, edit the 2nd, then delete the 1st | Remaining items retain clean DOM identity and focus | React reuses DOM nodes by index when earlier items are removed | Static code inspection (`Builder.tsx` lines 24, 215) | `src/pages/Builder.tsx` | Use stable client-side IDs or avoid relying on uncontrolled DOM state |
| QA-14 | Repo | No ESLint, Prettier, or automated test suite (`vitest`/`playwright`); `engine.js` is untyped JS | P3 | Inspect `package.json` scripts | `lint` and `test` scripts exist and run in CI | Only `dev`, `build`, `preview`, `push` exist; `engine.js` has no type checking | `package.json` inspection | `package.json`, `src/samples/mina/engine.js` | Add ESLint (`react-hooks`, `jsx-a11y`), Vitest unit tests (`storage.ts`), and Playwright smoke tests |
| QA-15 | `/preview/mina` | `portrait.css` wing-flap animation and `engine.js` reduced-motion check | P3 | Toggle `prefers-reduced-motion: reduce` while Mina `Living` portrait is active | All CSS animations and rAF loops respect dynamic reduced-motion changes | `.face-fly .wing` `@keyframes flap` has no `prefers-reduced-motion` CSS rule; `engine.js` reads `matchMedia` only once on init | Static code inspection (`portrait.css`, `engine.js`) | `src/samples/mina/portrait.css`, `src/samples/mina/engine.js` | Add `@media (prefers-reduced-motion: reduce)` rule in `portrait.css` and subscribe to `matchMedia.addEventListener('change', ...)` |

---

## 3. Build, Console, Network & Performance Measurements

- **TypeScript (`tsc --noEmit`):** Passed (`0` errors).
- **Vite Production Build (`npm run build`):** Passed in `1.43s` (`525` modules transformed).
  - `dist/index.html`: `0.53 kB` (`0.32 kB` gzip)
  - `dist/assets/index-DsVl5IZd.js`: `1,307.38 kB` (`373.01 kB` gzip) — **exceeds 500 kB warning threshold**
  - `dist/assets/PortfolioView-DlxEoTOa.js`: `53.39 kB` (`18.75 kB` gzip)
  - `dist/assets/layout-fetched-Bplj8DpK.js`: `36.55 kB` (`11.66 kB` gzip)
  - `dist/assets/Builder-CMate1rY.js`: `9.98 kB` (`3.48 kB` gzip)
  - `dist/assets/Samples-DXeTOeUL.js`: `4.69 kB` (`2.06 kB` gzip)
  - `dist/assets/index-CnPayayl.css`: `17.36 kB` (`7.00 kB` gzip)
  - `dist/assets/PortfolioView-BOMChnha.css`: `20.64 kB` (`4.89 kB` gzip)
- **Console / Network / Core Web Vitals / Lighthouse:** **Not measured** (blocked — no headless browser / Chrome DevTools connection in this environment).

---

## 4. Untested Functionality & Limitations

The following could **not** be executed at runtime due to missing browser automation:
1. Live rendering and WebGL frame rates across all 5 templates (`mina`, `orbit`, `terrain`, `skyline`, `paper`).
2. Real external image loading from `images.higgs.ai`, `motionsites.ai`, and `figma.site` in a GPU-enabled browser.
3. Computed horizontal overflow, layout shift (CLS), and touch interactions across `320px`, `375px`, `425px`, `768px`, `1024px`, `1440px`, and `1920px`.
4. Live end-to-end flow: Homepage name entry -> `/build/mina` -> template switch -> image upload -> `localStorage` persistence -> share link `/p/:id` -> JSON backup export/restore.
5. Lighthouse Accessibility / Performance / Best Practices scores and contrast ratio checks.

---

## 5. Recommended Fix Order

1. **Bundle Splitting (QA-02):** Configure Vite `manualChunks` for `three`, `@react-three/fiber`, and `motion` and lazy-load `Stage` so non-3D pages load fast.
2. **Asset Ownership (QA-01):** Self-host or replace third-party Mina images/sprites so the flagship template has zero external single points of failure.
3. **Builder Persistence & Draft Scoping (QA-03, QA-04, QA-07):** Add upload size feedback / IndexedDB for images, template-aware draft handling, inline input validation, and opt-in phone sharing.
4. **Touch & Accessibility Polish (QA-05, QA-06, QA-15):** Make 3D `Character` touch-friendly, add focus trapping to `ProjectDialog`, and complete reduced-motion CSS/JS listeners.
5. **Security & Routing Hygiene (QA-08, QA-11, QA-12):** Restrict `imageUrl()` origins, validate `VITE_RESUME_URL`, redirect duplicate routes, and lazy-mount `Steps` iframe on `/`.
6. **Automated QA Setup (QA-14):** Add ESLint, Vitest, and Playwright smoke tests + live browser verification across `320px–1920px`.
