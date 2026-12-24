# Independent Final Verification — https://www.vann.my.id

**Verdict: 11/11 criteria PASS; 15/15 routes PASS. No blocking failures.**

- Repo: `/home/vann/Projects/vannmyid`, branch `next`, HEAD `ecaf5992a2901edc83b3445b4415c8dece41439c` (`feat(nav): show wordmark beside favicon mark`).
- Live target: `https://www.vann.my.id` (apex `https://vann.my.id` → `308` → `https://www.vann.my.id/`).
- Verification time: 2026-12-25 ~03:04–03:10 Asia/Jakarta. Read-only: nothing in the repo was edited or staged; evidence is under `/tmp/final-verify/`.
- Live/build alignment: all 11 `/_astro/*` JS/CSS URLs in live `/` match the fresh build (`diff` empty); live HTML was re-captured after a redeploy that reached HEAD `ecaf599`.
- Tools: `pnpm build` (Astro 7.4.14), `curl`, Python 3 HTML parser, Pillow, Playwright 1.66.1 + Chromium 1259, Lighthouse 13.9.1 mobile.

## PASS / FAIL table

Severity is the worst-case impact if the item had failed.

| # | Criterion | Verdict | Severity | Evidence |
|---|---|---|---|---|
| 1 | Build: 16 pages (15 + 404), sitemap index + 15-URL sitemap | **PASS** | Critical | `pnpm build`: `16 page(s) built`; `find dist -name '*.html'` = 16; `dist/sitemap-index.xml` and `dist/sitemap-0.xml` exist; sitemap `<loc>` count = 15 |
| 2 | Discovery: robots, sitemap index, sitemap-0, llms | **PASS** | Critical | All 200: `/robots.txt`, `/sitemap-index.xml`, `/sitemap-0.xml`, `/llms.txt`; robots contains `Sitemap: https://www.vann.my.id/sitemap-index.xml`; `llms.txt` has 1 H1, 1 blockquote, 7 H2 sections |
| 3 | 15 routes: 200, one title/description/canonical/H1, no noindex | **PASS** | Critical | 15/15 `200`; 15/15 exactly 1 title, 1 description, 1 canonical, 1 H1; no robots noindex meta and no `X-Robots-Tag: noindex`; `/about` exists |
| 4 | JSON-LD validity/types; 404 noindex/no canonical | **PASS** | Critical | 15/15 pages + 404: one valid `application/ld+json` graph each; required types present; 404 returns HTTP 404, `noindex, follow`, no canonical |
| 5 | Branding: zero full-stack variants; Software Engineer present | **PASS** | High | Case-insensitive `full[- ]?stack` over all 15 live HTML + 404 + `/llms.txt`: 0 matches; “Software Engineer” in home title, OG/Twitter image alt, Person.jobTitle and body |
| 6 | OG image: 200, PNG, 1200x630, blue, no “01”/stack list | **PASS** | High | `image/png`, 1200x630; corners `#F6FAFF`, centre `#DDE9F8`, lower-right `#E4EFFB`; 0 pink-ish of 47,400 sampled pixels; visual + OCR show no “01” and no stack list |
| 7 | Reveal content visible without scroll, ≥80% innerText | **PASS** | High | `/`, `/experience/pt-diviza-global-sinergi`, `.../mcu-platform`: intro seen, `scrollY=0`; normalized innerText/textContent ratios 1.040 / 1.025 / 1.028; five home content sections and all tested sections `visibility:visible; opacity:1` |
| 8 | Work list H1, sr-only titles, lazy cursor | **PASS** | High | `/works`: exactly 1 H1 (“All works”); 7/7 work links contain `.sr-only` title; cursor `src` initially `null`, after first row hover `src=/images/gachastore-dashboard.webp` (loaded, opacity 1) |
| 9 | Images 200, WebP content, gallery dimensions | **PASS** | High | 46/46 unique image URLs return 200; all content images `.webp` except allowed `/images/cv-qr-code.png` + SVG logos/icons; 10/10 gallery images match natural dimensions |
| 10 | Visual smoke, overflow, console | **PASS** | Medium | 10 screenshots at 1440x1000 and 390x844 for `/`, `/works`, `/about`, `/works/helx`, MCU project; `scrollWidth == innerWidth` in all 10; 0 console errors/page errors |
| 11 | Lighthouse mobile on `/` and `/works/helx` | **PASS** | Medium | `/`: performance 100, SEO 100, a11y 97, LCP 0.9 s, CLS 0, TBT 70 ms. `/works/helx`: 100/100/96, LCP 1.1 s, CLS 0, TBT 40 ms |

## Build and discovery evidence

- `build.log`: `16 page(s) built in 2.05s`; `sitemap-index.xml` created; 16 HTML files; `sitemap-0.xml` has exactly 15 `<loc>` entries, set-equal to the 15 expected canonicals.
- Sitemap URLs include `/` and all 14 non-root routes; the 404 is excluded by `astro.config.mjs:15` (`filter: (page) => !page.endsWith('/404')`); `trailingSlash: 'never'` is set at `astro.config.mjs:11`.
- `/sitemap-index.xml` body: one `<sitemap><loc>https://www.vann.my.id/sitemap-0.xml</loc></sitemap>`.
- `/llms.txt`: 3,294 bytes; first line `# Stevan Vincent`; one `>` blockquote; seven `##` sections (About, Selected work, All work, Experience, Experience projects, Contact and profiles, Optional).
- `/robots.txt`: 207 bytes, 200, `text/plain; charset=utf-8`, includes the sitemap index URL.
- `/about`: 200, not redirected, one title/description/canonical/H1.

## Route and metadata table (live, re-fetched)

| Route | Status | Title | Desc | Canonical | H1 | Page-specific JSON-LD type(s) |
|---|---|---|---|---|---|---|
| `/` | 200 | Stevan Vincent — Software Engineer, Indonesia | 1 | `https://www.vann.my.id/` | 1 | ProfilePage |
| `/about` | 200 | About — Stevan Vincent, Software Engineer | 1 | `https://www.vann.my.id/about` | 1 | AboutPage, BreadcrumbList |
| `/works` | 200 | Projects — Stevan Vincent, Software Engineer | 1 | `https://www.vann.my.id/works` | 1 | CollectionPage, ItemList |
| `/works/gachastore` | 200 | GachaStore — Case Study — Stevan Vincent | 1 | `https://www.vann.my.id/works/gachastore` | 1 | BreadcrumbList, CreativeWork |
| `/works/snapldr` | 200 | Snapldr — Case Study — Stevan Vincent | 1 | `https://www.vann.my.id/works/snapldr` | 1 | BreadcrumbList, CreativeWork |
| `/works/helx` | 200 | Helx — Case Study — Stevan Vincent | 1 | `https://www.vann.my.id/works/helx` | 1 | BreadcrumbList, CreativeWork |
| `/works/parleyai` | 200 | ParleyAi — Case Study — Stevan Vincent | 1 | `https://www.vann.my.id/works/parleyai` | 1 | BreadcrumbList, CreativeWork |
| `/works/webkreatif` | 200 | WebKreatif — Case Study — Stevan Vincent | 1 | `https://www.vann.my.id/works/webkreatif` | 1 | BreadcrumbList, CreativeWork |
| `/works/overtunes` | 200 | Overtunes — Case Study — Stevan Vincent | 1 | `https://www.vann.my.id/works/overtunes` | 1 | BreadcrumbList, CreativeWork |
| `/works/miru` | 200 | Miru — Case Study — Stevan Vincent | 1 | `https://www.vann.my.id/works/miru` | 1 | BreadcrumbList, CreativeWork |
| `/experience/pt-diviza-global-sinergi` | 200 | Frontend Developer (Part-time) at PT Diviza Global Sinergi | 1 | `https://www.vann.my.id/experience/pt-diviza-global-sinergi` | 1 | BreadcrumbList, WebPage |
| `/experience/freelance-frontend-developer` | 200 | Freelance Frontend Developer at PT Mantera Murni Internasional | 1 | `https://www.vann.my.id/experience/freelance-frontend-developer` | 1 | BreadcrumbList, WebPage |
| `/experience/pt-diviza-global-sinergi/mcu-platform` | 200 | MCU Platform — PT Diviza Global Sinergi | 1 | `https://www.vann.my.id/experience/pt-diviza-global-sinergi/mcu-platform` | 1 | BreadcrumbList, CreativeWork |
| `/experience/pt-diviza-global-sinergi/pertamina-marine-solutions` | 200 | Pertamina Marine Solutions — PT Diviza Global Sinergi | 1 | `https://www.vann.my.id/experience/pt-diviza-global-sinergi/pertamina-marine-solutions` | 1 | BreadcrumbList, CreativeWork |
| `/experience/freelance-frontend-developer/mantera-murni` | 200 | Mantera Murni — PT Mantera Murni Internasional | 1 | `https://www.vann.my.id/experience/freelance-frontend-developer/mantera-murni` | 1 | BreadcrumbList, CreativeWork |

Notes: all canonicals are absolute `https://www.vann.my.id` and the 14 non-root canonicals have no trailing slash. The homepage canonical is `https://www.vann.my.id/` (root slash), which is the URL the apex redirects to; this is the standard root form, but it is the one literal exception to “no trailing slash”. No live response carried `X-Robots-Tag`.

## JSON-LD type matrix

Every page has exactly one `application/ld+json` block, and all 16 blocks (15 routes + 404) parsed as valid JSON.

| Page(s) | `@type` values in `@graph` |
|---|---|
| `/` | Country, Organization, Person, PostalAddress, ProfilePage, WebSite |
| `/about` | AboutPage, BreadcrumbList, Country, ListItem, Organization, Person, PostalAddress, WebSite |
| `/works` | CollectionPage, Country, ItemList, ListItem, Organization, Person, PostalAddress, WebSite |
| `/works/gachastore`, `/works/snapldr`, `/works/helx`, `/works/parleyai`, `/works/webkreatif`, `/works/overtunes`, `/works/miru`, `/experience/pt-diviza-global-sinergi/mcu-platform`, `/experience/pt-diviza-global-sinergi/pertamina-marine-solutions`, `/experience/freelance-frontend-developer/mantera-murni` | BreadcrumbList, Country, CreativeWork, ListItem, Organization, Person, PostalAddress, WebSite |
| `/experience/pt-diviza-global-sinergi`, `/experience/freelance-frontend-developer` | BreadcrumbList, Country, ListItem, Organization, Person, PostalAddress, WebPage, WebSite |
| `404` (unknown URL) | `Country`, `Organization`, `Person`, `PostalAddress`, `WebSite` — plus `<meta name="robots" content="noindex, follow">` and no canonical |

Required-type checks: `Person` + `WebSite` on all 15 + 404; `ProfilePage` on `/`; `AboutPage` on `/about`; `CollectionPage` + `ItemList` on `/works`; `CreativeWork` + `BreadcrumbList` on all work/project detail pages. Experience index pages use `WebPage` + `BreadcrumbList` and still carry `Person` + `WebSite`.

## Branding and role

- `grep -rilE 'full[- ]?stack'` over `live2/*.html`, `live2/404.body`, `live2/llms.txt.body`: **no matches** (0 occurrences of full-stack/fullstack/Full-Stack, case-insensitive).
- Home `<title>`: `Stevan Vincent — Software Engineer, Indonesia`.
- `og:image:alt` and `twitter:image:alt`: `Stevan Vincent — Software Engineer`.
- JSON-LD `Person.jobTitle`: `Software Engineer` (`src/lib/seo.ts:22`).
- Visible home body includes “Software Engineer” (hero role line); body count 2 in parsed visible text.

## OG image

- URL `https://www.vann.my.id/og/default.png` → `200`, `content-type: image/png`, 71,685 bytes; PNG 1200x630 RGBA.
- Sampled pixels: `(10,10)=#F6FAFF`, `(600,300)=#DDE9F8`, `(1190,620)=#E4EFFB`, `(60,50)=#F6FAFF`. Blue-tinted gradient; pink-ish sample count `0 / 47,400` (300x158 downsample).
- Visual inspection and tesseract OCR: `PORTFOLIO / 2026`, `STEVAN VINCENT`, `SOFTWARE ENGINEER`, tagline, `www.vann.my.id`, `BSD, TANGERANG SELATAN`. No “01”, no stack list.

## Reveal / content visibility

Method: Playwright navigated each URL, waited for `html[data-page-intro="done"]`, waited 2.2–2.5 s, never scrolled, then read `main.innerText` / `main.textContent` and computed styles. Mobile rows come from a second 390x844 run.

| URL | Viewport | Intro done | scrollY | innerText / textContent (normalized) | Sections | All visible & opacity 1 | scrollWidth / innerWidth |
|---|---|---|---|---|---|---|---|
| `https://www.vann.my.id/` | 1440x1000 | True | 0 | 1678 / 1614 = 1.040 | 6 | YES | 1440 = 1440 |
| `https://www.vann.my.id/experience/pt-diviza-global-sinergi` | 1440x1000 | True | 0 | 1258 / 1227 = 1.025 | 2 | YES | 1440 = 1440 |
| `https://www.vann.my.id/experience/pt-diviza-global-sinergi/mcu-platform` | 1440x1000 | True | 0 | 858 / 835 = 1.028 | 2 | YES | 1440 = 1440 |
| `https://www.vann.my.id/` | 390x844 | True | 0 | ratio 1.004 | 6 | YES | 390 = 390 |
| `https://www.vann.my.id/experience/pt-diviza-global-sinergi` | 390x844 | True | 0 | ratio 1.017 | 2 | YES | 390 = 390 |
| `https://www.vann.my.id/experience/pt-diviza-global-sinergi/mcu-platform` | 390x844 | True | 0 | ratio 1.028 | 2 | YES | 390 = 390 |

The five home reveal sections are `#approach`, `#work`, `#experience`, `#cv`, `#connect` (plus the hero section). All five report `visibility: visible` and `opacity: 1`; the crawlable approach copy is present in an `sr-only` paragraph (`src/pages/index.astro:62`).

## Work list and cursor

- `/works`: one H1 (`All works`); 7 work links: `/works/gachastore`, `snapldr`, `helx`, `parleyai`, `webkreatif`, `overtunes`, `miru`.
- Every link has an exact `.sr-only` title: `GachaStore`, `Snapldr`, `Helx`, `ParleyAi`, `WebKreatif`, `Overtunes`, `Miru` (`src/components/WorkList.astro:27`).
- Cursor `<img data-src=...>` has no `src` attribute in initial HTML (`src/components/WorkCursor.astro:10-18`); Playwright read `getAttribute('src') = null` after load. Hovering the first row set `src="/images/gachastore-dashboard.webp"`; image loaded (`naturalWidth/naturalHeight = 1920x934`, opacity 1).

## Images

46 unique image URLs referenced by live `<img>`/`srcset`/icon links (including cursor `data-src`). **All 46 returned 200.**

- Content images: `.webp` only, except `/images/cv-qr-code.png` (explicitly allowed). The only other non-WebP `/images/*` files are `.svg` stack logos/icons. `/favicon-star.ico` and `.svg` are icons. The OG PNG is a social image, not page content.
- Gallery dimension check: 10/10 gallery images across the 7 work case studies have `width`/`height` equal to their decoded natural dimensions.

| Route | Image | Attribute | Natural | Result |
|---|---|---|---|---|
| `/works/gachastore` | `/images/gachastore-statistic.webp` | 1918x942 | 1918x942 | MATCH |
| `/works/gachastore` | `/images/gachastore-transactions.webp` | 1918x948 | 1918x948 | MATCH |
| `/works/helx` | `/images/workflows/helx-workflow.webp` | 1600x1000 | 1600x1000 | MATCH |
| `/works/miru` | `/images/workflows/miru-workflow.webp` | 1600x1000 | 1600x1000 | MATCH |
| `/works/overtunes` | `/images/workflows/overtunes-workflow.webp` | 1600x1000 | 1600x1000 | MATCH |
| `/works/parleyai` | `/images/workflows/parleyai-workflow.webp` | 1600x1000 | 1600x1000 | MATCH |
| `/works/snapldr` | `/images/snapldr-features.webp` | 1600x857 | 1600x857 | MATCH |
| `/works/snapldr` | `/images/snapldr-how-it-works.webp` | 1600x857 | 1600x857 | MATCH |
| `/works/snapldr` | `/images/snapldr-faq.webp` | 1600x857 | 1600x857 | MATCH |
| `/works/webkreatif` | `/images/workflows/webkreatif-workflow.webp` | 1600x1000 | 1600x1000 | MATCH |

Reported non-gallery dimension mismatches (not a criterion failure; possible CLS/aspect/crop risk):

| Route | Image | Attribute | Natural | Aspect attr vs natural |
|---|---|---|---|---|
| `/experience/freelance-frontend-developer` | `/images/mantera-murni-logo.webp` | 128x128 | 80x80 | 1.000 vs 1.000 |
| `/experience/freelance-frontend-developer` | `/images/mantera-murni-home.webp` | 600x450 | 1600x1000 | 1.333 vs 1.600 |
| `/experience/pt-diviza-global-sinergi` | `/images/diviza-logo.webp` | 128x128 | 512x360 | 1.000 vs 1.422 |
| `/experience/pt-diviza-global-sinergi` | `/images/diviza-mcu-2.webp` | 600x450 | 270x478 | 1.333 vs 0.565 |
| `/experience/pt-diviza-global-sinergi/mcu-platform` | `/images/pertamina-marine-solutions-1.webp` | 800x600 | 960x1280 | 1.333 vs 0.750 |
| `/experience/pt-diviza-global-sinergi/pertamina-marine-solutions` | `/images/diviza-mcu-2.webp` | 800x600 | 270x478 | 1.333 vs 0.565 |
| `/` | `/images/diviza-logo.webp` | 128x128 | 512x360 | 1.000 vs 1.422 |
| `/` | `/images/mantera-murni-logo.webp` | 128x128 | 80x80 | 1.000 vs 1.000 |
| `/` | `/images/gachastore-dashboard.webp` | 384x187 | 1920x934 | 2.053 vs 2.056 |
| `/works` | `/images/gachastore-dashboard.webp` | 384x187 | 1920x934 | 2.053 vs 2.056 |

<details>
<summary>Full 46-image status table</summary>

| URL | Status | Content-Type |
|---|---|---|
| `/favicon-star.ico` | 200 | image/vnd.microsoft.icon |
| `/favicon-star.svg` | 200 | image/svg+xml |
| `/images/cv-qr-code.png` | 200 | image/png |
| `/images/diviza-logo.webp` | 200 | image/webp |
| `/images/diviza-mcu-1.webp` | 200 | image/webp |
| `/images/diviza-mcu-2.webp` | 200 | image/webp |
| `/images/diviza-mcu-3.webp` | 200 | image/webp |
| `/images/diviza-mcu-4.webp` | 200 | image/webp |
| `/images/diviza-mcu-5.webp` | 200 | image/webp |
| `/images/gachastore-dashboard.webp` | 200 | image/webp |
| `/images/gachastore-statistic.webp` | 200 | image/webp |
| `/images/gachastore-transactions.webp` | 200 | image/webp |
| `/images/helx-preview.webp` | 200 | image/webp |
| `/images/mantera-murni-about.webp` | 200 | image/webp |
| `/images/mantera-murni-contact.webp` | 200 | image/webp |
| `/images/mantera-murni-home.webp` | 200 | image/webp |
| `/images/mantera-murni-logo.webp` | 200 | image/webp |
| `/images/mantera-murni-products.webp` | 200 | image/webp |
| `/images/miru-preview.webp` | 200 | image/webp |
| `/images/overtunes-preview.webp` | 200 | image/webp |
| `/images/parleyai-preview.webp` | 200 | image/webp |
| `/images/pertamina-marine-solutions-1.webp` | 200 | image/webp |
| `/images/snapldr-faq.webp` | 200 | image/webp |
| `/images/snapldr-features.webp` | 200 | image/webp |
| `/images/snapldr-home.webp` | 200 | image/webp |
| `/images/snapldr-how-it-works.webp` | 200 | image/webp |
| `/images/stack/cloudflare.svg` | 200 | image/svg+xml |
| `/images/stack/codex.svg` | 200 | image/svg+xml |
| `/images/stack/docker.svg` | 200 | image/svg+xml |
| `/images/stack/firebase.svg` | 200 | image/svg+xml |
| `/images/stack/githubactions.svg` | 200 | image/svg+xml |
| `/images/stack/go.svg` | 200 | image/svg+xml |
| `/images/stack/laravel.svg` | 200 | image/svg+xml |
| `/images/stack/nextdotjs.svg` | 200 | image/svg+xml |
| `/images/stack/postgresql.svg` | 200 | image/svg+xml |
| `/images/stack/prisma.svg` | 200 | image/svg+xml |
| `/images/stack/react.svg` | 200 | image/svg+xml |
| `/images/stack/redis.svg` | 200 | image/svg+xml |
| `/images/stack/tailwindcss.svg` | 200 | image/svg+xml |
| `/images/stack/typescript.svg` | 200 | image/svg+xml |
| `/images/webkreatif-preview.webp` | 200 | image/webp |
| `/images/workflows/helx-workflow.webp` | 200 | image/webp |
| `/images/workflows/miru-workflow.webp` | 200 | image/webp |
| `/images/workflows/overtunes-workflow.webp` | 200 | image/webp |
| `/images/workflows/parleyai-workflow.webp` | 200 | image/webp |
| `/images/workflows/webkreatif-workflow.webp` | 200 | image/webp |

</details>

## Visual smoke test

Screenshots (viewport, not full-page), taken after intro completion, with console/error capture:

| File | Viewport | scrollWidth / innerWidth | Horizontal overflow | Console errors |
|---|---|---|---|---|
| `/tmp/final-verify/shots/home-1440x1000.png` | 1440x1000 | 1440 / 1440 | NO | 0 |
| `/tmp/final-verify/shots/works-1440x1000.png` | 1440x1000 | 1440 / 1440 | NO | 0 |
| `/tmp/final-verify/shots/about-1440x1000.png` | 1440x1000 | 1440 / 1440 | NO | 0 |
| `/tmp/final-verify/shots/work-helx-1440x1000.png` | 1440x1000 | 1440 / 1440 | NO | 0 |
| `/tmp/final-verify/shots/project-mcu-1440x1000.png` | 1440x1000 | 1440 / 1440 | NO | 0 |
| `/tmp/final-verify/shots/home-390x844.png` | 390x844 | 390 / 390 | NO | 0 |
| `/tmp/final-verify/shots/works-390x844.png` | 390x844 | 390 / 390 | NO | 0 |
| `/tmp/final-verify/shots/about-390x844.png` | 390x844 | 390 / 390 | NO | 0 |
| `/tmp/final-verify/shots/work-helx-390x844.png` | 390x844 | 390 / 390 | NO | 0 |
| `/tmp/final-verify/shots/project-mcu-390x844.png` | 390x844 | 390 / 390 | NO | 0 |

Visually, `/`, `/works`, `/about`, `/works/helx` and the MCU project render without broken layout at both widths. One design observation is recorded under residual risks: `/works` project names are intentionally at `opacity-5` until hover/focus, so they are nearly invisible in static/touch screenshots.

## Lighthouse mobile

Latest run after the redeploy (Lighthouse 13.9.1, mobile form factor, headless Chromium):

| URL | Performance | SEO | Accessibility | LCP | CLS | TBT |
|---|---|---|---|---|---|---|
| `https://www.vann.my.id/` | 100 | 100 | 97 | 0.9 s | 0 | 70 ms |
| `https://www.vann.my.id/works/helx` | 100 | 100 | 96 | 1.1 s | 0 | 40 ms |

A preceding run scored `/` 99/100/97 and `/works/helx` 99/100/100 with the same CLS 0; mobile Lighthouse is noisy. A separate accessibility-only run on `/works` scored 100.

Observed a11y deductions (not a pass criterion):
- `color-contrast`: cursor-text/muted spans, e.g. `#919191` on `#ffffff` at 11 px = 3.15:1 on `/`; `#818181` on white at 13 px = 3.89:1 on `/works/helx`.
- `label-content-name-mismatch`: header `.wordmark` has `aria-label="Stevan Vincent, home"` while visible text is `StevanVincent` (`src/components/SiteHeader.astro:10-21`), so visible label is not contained in the accessible name.

## Top failures

**None at criterion level.** All 11 checks and all 15 routes passed.

## Residual risks / findings (non-blocking)

1. **Work-list titles are nearly invisible until hover/focus.** `src/components/WorkList.astro:37` sets faces to `opacity-5`; desktop screenshots show light-gray names and the 390 px `/works` screenshot shows the same. Touch users have no hover, so project names are effectively unreadable while the year/arrow remain visible. Accessibility name is preserved by the `.sr-only` title, and Lighthouse did not flag it on `/works` because the visible copy is `aria-hidden`.
2. **Non-gallery intrinsic dimensions do not match decoded bytes in 10 cases.** Gallery is clean (10/10), but logos and preview thumbnails declare different aspect ratios (table above). This is a CLS/cropping risk if layout depends on them; `object-cover` masks it visually.
3. **Home H1 raw `textContent` is doubled** (“SStteevvaannVViinncceenntt”) because of two rendered layers; `innerText` is `Stevan\nVincent` and the H1 has `aria-label="Stevan Vincent"` plus `aria-hidden` glitch copies (`src/components/Hero.astro:31-56`). Rendered/accessible text is correct; raw HTML parsers may see duplicate letters.
4. **Homepage canonical includes the root slash** (`https://www.vann.my.id/`). Correct for the root URL but a literal exception to “no trailing slash”; all 14 subpage canonicals are slash-free.
5. **Lighthouse a11y is 96–97, not 100** on the two sampled pages (contrast + wordmark name mismatch). Performance/SEO are 100.
6. **Live was briefly behind HEAD during the audit**: first capture served the pre-`ecaf599` header; the final capture (used for every result above) matches the current build’s asset hashes. The workspace is shared and HEAD moved from `efbb15c` to `ecaf599` while the audit ran.

## Limitations

- Read-only constraint was respected: no repo edits, staging, or commits. The required `pnpm build` wrote only generated `dist/` output; all audit artifacts are under `/tmp/final-verify/`.
- The workspace changed concurrently: HEAD advanced and two `untitled*.excalidraw` deletions plus untracked `seo-audit-specs/` appeared. Results are a snapshot pinned to HEAD `ecaf599` and the live HTML whose asset hashes match that build.
- Natural image dimensions were decoded from downloaded bytes with Pillow (equivalent to browser `naturalWidth/Height`); SVG logos were excluded from the dimension comparison.
- Gallery dimension check covers the 7 work case-study galleries (10 images); it does not assert that every non-gallery thumbnail uses exact intrinsic dimensions.
- Reveal tests were done at 1440x1000 and 390x844 after the intro signal, without scrolling; they check computed visibility/opacity and text ratios, not animation smoothness.
- Lighthouse is a single latest run per URL (mobile, cold-ish), so scores can vary run-to-run; no field data/CrUX was available.
- OG inspection used pixel sampling plus visual/OCR inspection; there is no automated semantic check for every possible hidden glyph.
- Console capture covered page errors and `console.error` during the screenshot runs; it did not monitor network request failures beyond the explicit image-status sweep.

## Artifacts

- `report.md` (this file), `build.log`, `routes2.json`, `meta_validation.json`, `jsonld2.json`, `imgstatus2.json`, `imgdims2.json`, `pwresults2.json`, `lh2-home.json`, `lh2-helx.json`, `lh2-works-a11y.json`, `live2/`, `shots/`.
