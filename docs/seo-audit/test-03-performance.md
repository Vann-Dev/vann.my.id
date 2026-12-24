# test-03 — Independent Performance & Core Web Vitals Verification

- Repo: `/home/vann/Projects/vannmyid`, branch `next`, commit `d066f52` (`fix(brand): serve favicon from cache-safe assets`).
- Live target: `https://www.vann.my.id` (apex `https://vann.my.id` → 308 → www).
- Test routes: `/`, `/works`, `/works/helx`, `/experience/pt-diviza-global-sinergi`.
- Audit date: 2026-12-25 (Asia/Jakarta). Audit data: `/tmp/seo-audit/verify-perf/`.
- Tooling: Lighthouse 13.9.1, Chrome 158.0.8127.88, Astro 7.4.14, Node 24.16.0, Puppeteer-core 24.43.1, ImageMagick 7, avifenc 1.4.2.
- Build: source was copied byte-for-byte to `/tmp/seo-audit/repo-build` (repo tracked files unchanged) and built to `/tmp/seo-audit/build-test-perf`; served on `127.0.0.1:4513` with Brotli + gzip support. See “Limitations” below.
- Local server protocol: HTTP/1.1. Live server protocol: HTTP/2 (Vercel, apex via Cloudflare).

## Verdict

**7 PASS / 4 FAIL / 1 UNVERIFIED** across the 12 explicit criteria.

The mobile Lighthouse score is green (98–100) and the measured CWV metrics are green, but that result is partly a loader artifact: the opaque page loader covers the document until **2.26–2.53 s** on a fast local connection while Chrome still records LCP at **0.85–1.55 s** behind it. The site therefore passes the lab metric while delivering a blank/loader-first first impression. Hidden cursor-preview images and PNG image payloads are the other material failures.

## Pass / fail summary

| # | Check | Expected | Actual | Verdict | Severity |
|---:|---|---|---|---|---|
| 1 | Lighthouse Performance, mobile, all 4 routes | ≥ 90 | `/` 98; `/works` 100; `/works/helx` 100; `/experience/...` 100 | **PASS** | — |
| 2 | Lighthouse SEO ≥ 95 and Accessibility ≥ 90 | SEO ≥ 95, A11y ≥ 90 | SEO 100 all; A11y 97/96/96/96 mobile, 96/95/96/96 desktop | **PASS** | — |
| 3 | LCP ≤ 2.5 s (mobile) | ≤ 2.5 s | 0.9 / 0.9 / 1.6 / 0.9 s | **PASS*** | Medium note |
| 4 | CLS ≤ 0.1 | ≤ 0.1 | 0.000 on all 8 runs; 0 after scroll test | **PASS** | — |
| 5 | TBT ≤ 200 ms (lab INP proxy, mobile) | ≤ 200 ms | 170 / 10 / 40 / 70 ms | **PASS** | Medium (home near limit) |
| 6 | Total JS ≤ 250 KB compressed | ≤ 250 KB | 63.6 / 56.7 / 56.1 / 57.1 KB Brotli content; 66.7 / 58.9 / 58.1 / 59.3 KB LH transfer | **PASS** | — |
| 7 | HTML ≤ 100 KB compressed | ≤ 100 KB | 5.8 / 3.0 / 3.2 / 3.6 KB Brotli content | **PASS** | — |
| 8 | LCP image ≤ 250 KB and modern format | ≤ 250 KB + AVIF/WebP | Helx LCP image 44,378 B **PNG** (1200×600); no AVIF/WebP | **FAIL** | Medium |
| 9 | Fonts and hashed `/_astro/*` cached ≥ 1 week | ≥ 604,800 s | `/_astro/*` = `max-age=31536000, immutable`; fonts/images = `max-age=0, must-revalidate` | **FAIL** | Medium |
| 10 | No-JS visible AND loader gate ≤ 1 s | no-JS visible; ≤ 1 s gate | No-JS: loader `display:none`, content visible. With JS: visible reveal 2.26–2.53 s | **FAIL** | High |
| 11 | No visually hidden image > 50 KB | ≤ 50 KB | Home cursor 90,554 B; works cursor 90,554 B; experience cursor 171,257 B | **FAIL** | High |
| 12 | Field INP / CrUX available and ≤ 200 ms | available and ≤ 200 ms | PSI API 429 quota; no CrUX key | **UNVERIFIED** | — |

`*` The Lighthouse LCP value is real but loader-blind: Chrome records the hero text/image paint behind the opaque loader. The page becomes visually visible at 2.26–2.53 s (see PageLoader section). This does not change the literal Lighthouse LCP pass, but it makes the LCP metric misleading and puts real perceived LCP at/over the 2.5 s line on the local fast run.

## Lighthouse scores — route × form factor

| Route | Form | Perf | SEO | A11y | Best-prac | FCP | LCP | TBT | CLS | SI | TTFB | Bytes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | mobile | 98 | 100 | 97 | 100 | 0.9 s | 0.9 s | 170 ms | 0.000 | 1.9 s | 60 ms | 274 KiB |
| `/` | desktop | 100 | 100 | 96 | 100 | 0.4 s | 0.4 s | 0 ms | 0.000 | 0.8 s | 50 ms | 274 KiB |
| `/works` | mobile | 100 | 100 | 96 | 100 | 0.9 s | 0.9 s | 10 ms | 0.000 | 1.5 s | 30 ms | 202 KiB |
| `/works` | desktop | 100 | 100 | 95 | 100 | 0.4 s | 0.4 s | 0 ms | 0.000 | 0.6 s | 30 ms | 202 KiB |
| `/works/helx` | mobile | 100 | 100 | 96 | 100 | 0.9 s | 1.6 s | 40 ms | 0.000 | 1.6 s | 10 ms | 405 KiB |
| `/works/helx` | desktop | 100 | 100 | 96 | 100 | 0.4 s | 0.5 s | 0 ms | 0.000 | 0.6 s | 10 ms | 405 KiB |
| `/experience/pt-diviza-global-sinergi` | mobile | 100 | 100 | 96 | 100 | 0.9 s | 0.9 s | 70 ms | 0.000 | 1.6 s | 20 ms | 307 KiB |
| `/experience/pt-diviza-global-sinergi` | desktop | 100 | 100 | 96 | 100 | 0.4 s | 0.4 s | 0 ms | 0.000 | 0.7 s | 20 ms | 307 KiB |

LCP elements observed:

| Route | Mobile LCP element | Desktop LCP element |
|---|---|---|
| `/` | `p.hero-drop` — “Front-End and Full-Stack Developer…” | same `p.hero-drop` |
| `/works` | footer paragraph “I'm always looking to meet new people…” (0.85 s) | `h2.works-title` “All works” |
| `/works/helx` | `img[alt="Helx preview"]` → `/images/helx-preview.png` | same image |
| `/experience/...` | overview `p` “At Diviza, I design and build…” | `h1` “Frontend Developer (Part-time)” |

Lighthouse top opportunities (mobile):

| Route | Opportunity | Measured |
|---|---|---|
| `/` | Improve image delivery | 86 KiB est. savings; `gachastore-dashboard.png` 90,554 B → 87,781 B wasted for 336×163 display |
| `/` | Render-blocking CSS | `SiteFooter.DR5yDqV8.css` 8,608 B transfer, 170 ms est. |
| `/` | TBT / forced reflow | TBT 170 ms; forced reflow 81.7 ms ClientRouter + 39.1 ms GSAP; main-thread 1.5 s, Style & Layout 602 ms |
| `/works` | Improve image delivery | 86 KiB; hidden cursor preview `gachastore-dashboard.png` |
| `/works` | Render-blocking CSS | 8,608 B transfer, 200 ms est. |
| `/works/helx` | Improve image delivery | 227 KiB; `helx-workflow.png` 254,775 B → 213,050 B wasted at 648×405; `helx-preview.png` 44,378 B → 19,387 B wasted |
| `/works/helx` | Render-blocking CSS | 8,608 B transfer, 210 ms est. |
| `/works/helx` | LCP discovery | Preview image is discoverable/eager but has no `fetchpriority=high` |
| `/experience/...` | Improve image delivery | 24 KiB; visible logo `diviza-logo.png` 24,916 B at 40×40 |
| `/experience/...` | Render-blocking CSS | 8,608 B transfer, 210 ms est. |

## Resource weight (local build, exact route module graph)

Raw bytes are decoded file bytes; “br” is Brotli quality-11 content bytes (no HTTP headers). The “LH transfer” column is Lighthouse’s total transfer for the mobile run, including headers and transport overhead. Images/fonts are already compressed and are counted identically in raw and br.

| Route | HTML raw / br | CSS raw / br | JS raw / br | Font | Images raw | Total raw / br | LH transfer |
|---|---:|---:|---:|---:|---:|---:|---:|
| `/` | 50,485 / 5,799 | 43,718 / 8,370 | 183,049 / 63,567 | 44,872 | 162,791 | **485,937 / 286,421** | **280,980** (274 KiB) |
| `/works` | 25,353 / 2,985 | 43,718 / 8,370 | 163,850 / 56,668 | 44,872 | 90,554 | **369,369 / 204,471** | **207,061** (202 KiB) |
| `/works/helx` | 15,122 / 3,161 | 43,718 / 8,370 | 162,006 / 56,093 | 44,872 | 299,153 | **565,893 / 412,671** | **415,221** (405 KiB) |
| `/experience/...` | 18,549 / 3,638 | 43,718 / 8,370 | 165,006 / 57,084 | 44,872 | 196,173 | **469,340 / 311,159** | **313,953** (307 KiB) |

Per-route request counts (Lighthouse mobile): `/` 35 requests (18 images, 13 scripts, 1 CSS, 1 font, 1 document, 1 favicon/other); `/works` 14 (1 image); `/works/helx` 14 (2 images); `/experience/...` 15 (2 images).

Largest JS chunks / libraries:

| Asset | Raw | Brotli | Ships on |
|---|---:|---:|---|
| `_astro/client.2n-DNJQV.js` (React + ReactDOM runtime) | 220,230 | 58,581 | **Not requested on any route** (emitted dead chunk) |
| `_astro/gsap.Dm7UF3sG.js` | 69,976 | 24,592 | Every route |
| `_astro/ScrollTrigger.PHyRlFVX.js` | 42,814 | 15,798 | Every route |
| `_astro/Layout...MMTpbvMq.js` (contains ScrollSmoother) | 25,793 | 8,466 | Every route |
| `_astro/ClientRouter...D1flA_eR.js` | 16,686 | 5,054 | Every route |
| `_astro/Hero...-25FEO62.js` | 9,057 | 3,246 | `/` only |
| `_astro/SiteFooter.DR5yDqV8.css` | 43,718 | 8,370 | Every route |

Findings:

- **GSAP ships on every page** (24,838 B transfer), **ScrollTrigger ships on every page** (16,044 B), **ScrollSmoother is bundled in the every-page Layout chunk** (8,711 B transfer; source `src/layouts/Layout.astro:91-100, 151-165`), and **ClientRouter ships on every page** (5,299 B).
- **React does not ship on any of the eight Lighthouse runs**: no request to `client...js`; the chunk is emitted because `@astrojs/react` is configured (`astro.config.mjs:5,9`) but no client React component is used.
- No unused-JavaScript opportunity was reported on the tested routes; the JS is small because the React runtime is not loaded.

## PageLoader — measured coverage and reveal

Method: Puppeteer 390×844, mobile UA/touch, local server, `PerformanceObserver` for LCP/CLS/long tasks, `requestAnimationFrame` sampler for loader `getBoundingClientRect`/opacity and `#page-content` opacity. CPU 4× via CDP `Emulation.setCPUThrottlingRate`. Results: `/tmp/seo-audit/verify-perf/loader/results.json`, log `/tmp/seo-audit/verify-perf/loader/run.log`, screenshots in the same directory.

| Route | Full opaque cover ends | Loader no longer visible | Normal visible content | CPU 4× visible content | Lighthouse mobile LCP | No-JS loader / content |
|---|---:|---:|---:|---:|---:|---|
| `/` | 2.033 s | 2.550 s | **2.533 s** | **2.496 s** | 0.9 s | `display:none` / opacity 1, visible |
| `/works` | 1.775 s | 2.291 s | **2.275 s** | **2.379 s** | 0.9 s | `display:none` / opacity 1, visible |
| `/works/helx` | 1.783 s | 2.300 s | **2.283 s** | **2.344 s** | 1.6 s | `display:none` / opacity 1, visible |
| `/experience/...` | 1.758 s | 2.275 s | **2.258 s** | **2.344 s** | 0.9 s | `display:none` / opacity 1, visible |

LCP-vs-loader evidence:

- Home LCP entry: **204 ms**, element `p.hero-drop`, while visible content appears at **2.533 s**.
- Helx LCP entry: **64 ms**, element `img[alt="Helx preview"]`, while visible content appears at **2.283 s**.
- Experience LCP entry: **48 ms**, overview paragraph, while visible content appears at **2.258 s**.
- Lighthouse’s own LCP values (0.9–1.6 s) are also before the loader reveals. The loader therefore **does not gate the LCP metric**, because Chrome’s LCP ignores occlusion and records the paint behind the loader. It **does gate perceptual content** for ~2.26–2.53 s.

Source cause: `runPageIntro` hides the page with `gsap.set(content, { autoAlpha: 0, scale: 0.985 })` (`src/layouts/Layout.astro:422-425`), waits for a 1.1 s progress animation plus a 0.35 s finish (`Layout.astro:434-455`), then slides the loader for 1 s while fading content for 1.05 s (`Layout.astro:456-476`). The loader is an opaque fixed layer (`src/components/PageLoader.astro:1-5`). `document.fonts.ready` and `window.load` are part of the gate (`Layout.astro:444-447`), with a 4.5 s cap.

No-JS behavior: `@media (scripting: none) { #page-loader { display: none; } }` (`src/styles/global.css:62-66`). With JS disabled, the loader computes `display:none`, `#page-content` computes `opacity:1; visibility:visible`, `h1` text is present, and the home screenshot shows the hero immediately. **No blank page without JS.**

4× CPU: the reveal is essentially unchanged (2.34–2.50 s) because the GSAP timeline is wall-clock based; CPU load instead shows up as long tasks (home: 4 long tasks, 346 ms total, max 141 ms). A JS-enabled runtime failure before `hideLoader()` would still leave the opaque loader covering the page; only the `scripting:none` media feature protects the no-JS case.

## Hidden / eager images

Lighthouse image requests and computed visibility at rest after the loader finished (no hover), via `/tmp/seo-audit/verify-perf/hidden-images2.log` and `loader/results.json`.

| Route | Image requests | Hidden at rest | Offscreen | Largest hidden image | Byte evidence |
|---|---:|---:|---:|---|---|
| `/` | 18 | **17** | 3 | `/images/gachastore-dashboard.png` | **90,554 B**, `loading=auto`, opacity 0, parent `aria-hidden="true"` |
| `/works` | 1 | **1** | 0 | `/images/gachastore-dashboard.png` | **90,554 B**, 100% of image bytes / 44% of page transfer |
| `/works/helx` | 2 | 0 | 1 | `/images/workflows/helx-workflow.png` (not hidden; lazy offscreen) | 254,975 B loaded only when scrolled/Near viewport |
| `/experience/...` | 2 | **1** | 0 | `/images/diviza-mcu-2.png` | **171,257 B**, parent opacity 0/visibility hidden, `aria-hidden="true"` |

Home detail: 18 image requests but only one hero-stack logo is visible at any moment (the stack cycles every ~3.9 s); 17 images are hidden/offscreen at rest: one eager cursor preview (**90,554 B**), 13 inactive hero-stack SVG layers (~18–22 KB total depending on which logo is active), and 3 below-fold reveal images (diviza logo 24,916 B, mantera logo 9,709 B, QR 14,363 B). Total image bytes hidden at rest is approximately **158–161.5 KB of 162,791 B**.

Source evidence: `src/components/WorkCursor.astro:9-15` renders the cursor `<img>` with `alt=""`, `opacity-0`, no `width`/`height`, and no lazy loading; `WorkCursor` is mounted on `/` and `/works` with `featuredWorks[0]`/`works[0]`. `src/components/ExperienceCursor.astro:9-19` renders the experience cursor inside an `invisible opacity-0` frame. The first cursor image is `gachastore-dashboard.png` (1920×934, 90,554 B); the experience image is `diviza-mcu-2.png` (270×478, 171,257 B).

Additional LCP risk: after a pointer sweep over the works list, the hidden cursor image was swapped to `snapldr-home.png` and registered as an LCP candidate at **6,564 ms** with computed opacity 0. Hidden previews can therefore become LCP candidates without ever being visible.

## Gallery weight and format savings

Measured actual PNG bytes on `/works/helx` (gallery + LCP preview) and `/experience/pt-diviza-global-sinergi/mcu-platform` (the image-heavy child page of the tested experience route). Conversions were made at original dimensions with ImageMagick WebP q80 and `avifenc -s 10 -q 50`; they are format-only estimates, not resized srcset estimates.

| Page / image | Dimensions | PNG | WebP q80 | AVIF q50 | WebP saving | AVIF saving |
|---|---:|---:|---:|---:|---:|---:|
| `/works/helx` gallery — `helx-workflow.png` | 1600×1000 | 254,775 | 44,100 | 46,709 | **82.7%** | **81.7%** |
| `/works/helx` LCP — `helx-preview.png` | 1200×600 | 44,378 | 11,378 | 12,710 | **74.4%** | **71.4%** |
| MCU gallery — `diviza-mcu-1.png` | 270×478 | 135,372 | 13,492 | 10,046 | 90.0% | 92.6% |
| MCU gallery — `diviza-mcu-3.png` | 1280×960 | 804,432 | 60,708 | 49,932 | 92.5% | 93.8% |
| MCU gallery — `diviza-mcu-4.png` | 1280×960 | 899,194 | 76,594 | 59,248 | 91.5% | 93.4% |
| MCU gallery — `diviza-mcu-5.png` | 1280×960 | 917,453 | 77,348 | 57,808 | 91.6% | 93.7% |
| **MCU gallery total** | — | **2,756,451** | **208,602** | **177,034** | **92.4%** | **93.6%** |
| GachaStore gallery (extra) — 2 images | 1918×942/948 | 280,490 | 121,244 | 141,266 | 56.8% | 49.6% |

Lighthouse independently estimated **227 KiB** savings on `/works/helx` (213,050 B from the 1600×1000 gallery displayed at 648×405; 19,387 B from the 1200×600 preview displayed at 807×403) and **86 KiB** on `/` (hidden cursor PNG displayed at 336×163). The MCU child page loads 2.76 MB of gallery PNGs plus a 171,257 B preview.

The `/works/helx` preview is `<img src={image} width="1600" height="900">` with no `loading="lazy"`/`fetchpriority` (`src/pages/works/[id].astro:93-99`). Gallery images are lazy (`src/pages/works/[id].astro:115-118`) but still PNG and served at full native size. No `<picture>`, `srcset`, AVIF, or WebP is used.

## Live caching, compression, HTTP, HSTS

Evidence: `/tmp/seo-audit/verify-perf/live-headers.txt`, `/tmp/seo-audit/live-home-headers.txt`; commands in the appendix.

| Resource | HTTP | Content-Encoding | Cache-Control | Size / notes |
|---|---|---|---|---|
| `https://www.vann.my.id/` HTML | HTTP/2 | `br` | `public, max-age=0, must-revalidate` | 7,471 B transfer; `x-vercel-cache: HIT`, `age: 4134` |
| `https://www.vann.my.id/works/helx` HTML | HTTP/2 | `br` | `public, max-age=0, must-revalidate` | 4,048 B transfer; Vercel HIT |
| `/_astro/gsap.Dm7UF3sG.js` | HTTP/2 | `br` | `public, max-age=31536000, immutable` | hashed asset, 1 year |
| `/_astro/SiteFooter.DR5yDqV8.css` | HTTP/2 | `br` | `public, max-age=31536000, immutable` | hashed asset, 1 year |
| `/fonts/inter-tight-latin.woff2` | HTTP/2 | identity | `public, max-age=0, must-revalidate` | 44,872 B; **fails ≥1 week** |
| `/images/helx-preview.png` | HTTP/2 | identity | `public, max-age=0, must-revalidate` | 44,378 B; **fails ≥1 week** |
| `/images/workflows/helx-workflow.png` | HTTP/2 | identity | `public, max-age=0, must-revalidate` | 254,775 B; **fails ≥1 week** |
| `/favicon-star.svg` | HTTP/2 | `br` | `public, max-age=0, must-revalidate` | 1,022 B |

- Apex `https://vann.my.id/` → **308** to `https://www.vann.my.id/`; apex response via Cloudflare, www via Vercel.
- **HSTS present** on www and apex: `strict-transport-security: max-age=63072000` (2 years). No `includeSubDomains` or `preload` token observed.
- **Compression passes**: HTML/CSS/JS/SVG are Brotli; fonts/images correctly have no content-encoding.
- **Caching fails for fonts (and images)**: hashed `/_astro/*` is correctly 1-year immutable, but fonts and images are `max-age=0, must-revalidate`, so every navigation revalidates them. Live TTFB (curl, CDN): `/` 105 ms, `/works` 76 ms, `/works/helx` 73 ms, `/experience/...` 89 ms.

## Fonts

- Latin WOFF2: **44,872 B** (`inter-tight-latin.woff2`); Latin-ext WOFF2: **89,800 B** (`inter-tight-latin-ext.woff2`), not requested on these routes.
- Only the Latin font is requested (45,076 B transfer) and preloaded with `crossorigin` (`src/layouts/Layout.astro:27`).
- Both `@font-face` blocks use `font-display: swap`, variable weight `100 900`, and `unicode-range` subsetting (`src/styles/global.css:3-22`).
- CLS measured 0.000 on all routes, including after scrolling; no `size-adjust` fallback metric is defined, so a slow font swap remains a latent risk, but it did not manifest.
- Font can extend the loader: `Promise.all([document.fonts.ready, waitForWindowLoad()])` (`Layout.astro:444-447`), capped at 4.5 s. The loader reveal is therefore font/asset dependent.
- Cache is the failure: live font response is `max-age=0, must-revalidate`, not ≥1 week.

## CLS / accessibility / SEO extraction

- **CLS 0.000** in all 8 Lighthouse runs. Scroll tests on `/works/helx`, `/experience/.../mcu-platform`, and `/works/gachastore` also recorded 0 layout-shift score after scrolling to the bottom (`/tmp/seo-audit/verify-perf/scroll-cls.log`).
- Explicit dimensions: 20 of 23 page-level image elements have `width`/`height`; the 3 exceptions are the two WorkCursor images and the ExperienceCursor image. Lighthouse `unsized-images` fails on `/` and `/works` (score 0.5), but CLS stays 0 because these are fixed/overlay images and their layout is not in flow. Some gallery attributes also disagree with intrinsic ratios (`1200x900` vs `1600x1000` for Helx; `1400x1000` vs `1280x960` / `270x478` for MCU); lazy loading settled before the viewport, so the measured scroll CLS remained 0, but the markup is a latent CLS risk if loading behavior changes.
- Alt text: no image is missing an `alt` attribute. 17 of 18 home images use empty alt decoratively; `/works/helx` preview/detail have descriptive alt; gallery detail alt is generic (“Helx detail”).
- Heading order: `/works` has **no `h1`**; its top heading is `h2` “All works” (`src/pages/works.astro:22`). Home has an `h1` with duplicated letter text in extraction: “SStteevvaannVViinncceenntt”, because both the base and glitch spans contain the character (`src/components/Hero.astro:30-40,64-71`; observed in the no-JS screenshot). Other routes have a sane `h1 → h2 → h3` order.
- Focus: 12 consecutive Tab stops on `/` and `/works/helx` all show visible outlines (1 px auto or 2 px solid ink); no focus trap/obscured target found (`/tmp/seo-audit/verify-perf/focus-check.log`).
- Contrast: Lighthouse `color-contrast` fails on all four routes. The failures are **animation-time effective colors**: `#9d9d9d` on white = 2.71:1, `#9b9b9b` = 2.77:1, `#7f7f7f` = 4.0:1. Static tokens are fine (`--color-ink #101010` ≈ 18.9:1; `--color-muted #5f5f5f` ≈ 6.4:1; `global.css:25-27`). The long content fade/entrance exposes low-contrast text during load.
- Label/name mismatch: wordmark is `aria-label="Stevan Vincent, home"` but visible text is “©StevanVincent” (`src/components/SiteHeader.astro:10-11`). Lighthouse flags `label-content-name-mismatch` on all routes (serious, WCAG 2.5.3).
- SEO extraction: `/works` lacking an `h1`, home’s duplicated `h1` text, the wordmark mismatch, and repetitive “detail” alt text are extraction/accessibility issues even though Lighthouse SEO is 100.

## INP risk

No field INP is available. TBT is the lab proxy; Lighthouse mobile TBT max is **170 ms** (home), under the 200 ms limit. CPU-4× long-task totals from the loader run: home 346 ms (4 tasks, max 141 ms), works 101 ms, helx 89 ms, experience 126 ms.

Actual listener/rAF/quickTo load (instrumented `EventTarget.addEventListener` and `requestAnimationFrame`, mobile viewport, after intro + 2 s pointer sweep):

| Route | pointermove | pointerenter | pointerleave | scroll | resize | click | focusin/out | Total listeners | rAF calls / 9 s | rAF during 2 s sweep |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | 4 | 44 | 35 | 19 | 15 | 13 | 31/30 | 319 | 1,134 (~83/s) | 250 |
| `/works` | 2 | 31 | 34 | 9 | 6 | 11 | 33/32 | 261 | 1,030 (~74/s) | 250 |
| `/works/helx` | 3 | 23 | 25 | 8 | 5 | 11 | 23/22 | 212 | 982 (~75/s) | 207 |
| `/experience/...` | 2 | 21 | 24 | 13 | 8 | 11 | 23/22 | 224 | 983 (~75/s) | 207 |

- `gsap.quickTo` appears at **11 static call sites** (`grep -rn quickTo src`), but the magnetic cursor system wraps every text word and creates two quickTo tweens per word (`src/lib/cursorText.ts:95-96`, `:306` for the global pointermove). Observed cursor-word counts: **180 home, 36 works, 124 helx, 205 experience**. Home also creates 2 quickTo per approach word (26 words; `src/pages/index.astro:108-109`) and 2 for the work-cursor follow (`src/components/WorkList.astro:83-84`). Home therefore has at least 415 quickTo instances before interactive-link/hero-letter movers.
- ScrollSmoother is created on every route (`src/layouts/Layout.astro:151-165`, `smooth: 1.2`, `smoothTouch: 0`), even on mobile where touch smoothing is disabled; scroll listeners also exist for the progress bar (`Layout.astro:144`) and work/experience cursor hiding.
- TBT passes, but the home trace’s Style & Layout time is 602 ms and the continuous rAF/quickTo work is the main residual INP risk. **Field INP: UNVERIFIED.**

## No-JS experience

With JavaScript disabled in Chrome/Puppeteer (390×844):

| Route | Loader computed | Content computed | h1 / center content | Result |
|---|---|---|---|---|
| `/` | `display:none` | `opacity:1; visibility:visible` | h1 present; hero center text present | Visible immediately |
| `/works` | `display:none` | `opacity:1; visibility:visible` | “All works” content present | Visible immediately |
| `/works/helx` | `display:none` | `opacity:1; visibility:visible` | `h1` “Helx” | Visible immediately |
| `/experience/...` | `display:none` | `opacity:1; visibility:visible` | `h1` “Frontend Developer (Part-time)” | Visible immediately |

Screenshots: `/tmp/seo-audit/verify-perf/loader/home-nojs.png` (and route-name-nojs.png). No blank page without JS. The pass fails only on the JS-enabled gate duration (2.26–2.53 s > 1 s).

## Top 5 failures

1. **PageLoader gates visible content for ~2.26–2.53 s** (home 2.533 s, works 2.275 s, helx 2.283 s, experience 2.258 s), while Lighthouse LCP records 0.9–1.6 s behind the opaque layer. This is the largest perceived-performance failure; the LCP metric is blind to it. Source: `Layout.astro:422-476`; measurements `loader/results.json`.
2. **Hidden cursor-preview images exceed 50 KB and load eagerly**: home/works `gachastore-dashboard.png` 90,554 B at opacity 0; experience `diviza-mcu-2.png` 171,257 B inside an invisible frame. Home has 17/18 images hidden at rest (~160 KB of 162,791 image bytes). Source: `WorkCursor.astro:9-15`, `ExperienceCursor.astro:9-19`.
3. **LCP image is PNG, not AVIF/WebP**: `/works/helx` LCP `/images/helx-preview.png` is 44,378 B PNG at 1200×600; WebP q80 would be 11,378 B and AVIF q50 12,710 B. The gallery `helx-workflow.png` is 254,775 B PNG at 1600×1000 (WebP 44,100 B, AVIF 46,709 B); the MCU child gallery totals 2,756,451 B PNG (WebP 208,602 B, AVIF 177,034 B).
4. **Fonts and images have zero browser cache lifetime**: live fonts and `/images/*` return `cache-control: public, max-age=0, must-revalidate`; only hashed `/_astro/*` gets `max-age=31536000, immutable`. Fonts are 44,872 B on every route and images are 90–2,756 KB.
5. **Accessibility/SEO extraction issues remain despite a11y scores 95–97**: `/works` has no `h1`; home `h1` text extracts as “SStteevvaannVViinncceenntt”; wordmark `aria-label` omits visible “©StevanVincent” (2.5.3); Lighthouse contrast failures occur during the long opacity fade (effective 2.7–4.0:1). SEO remains 100 but extraction quality is reduced.

## Fixes tied to the failures above

1. **Loader gate (checks 10, and the LCP caveat):** cap the intro at ≤1 s and remove `autoAlpha: 0` on `#page-content`; hide the loader as soon as DOM + critical font are ready (or never hide the document behind an opaque full-screen layer). Do not gate the hero on a 1.1 s + 0.35 s + 1 s timeline; do not wait for `document.fonts.ready` beyond ~500 ms. If the brand loader remains, use a lightweight skeleton rather than an opaque blank.
2. **Hidden cursor images (check 11):** do not render the cursor `<img src>` in SSR. Use `data-src` and set `src` only on first pointerenter/focus, after intro; add `width`/`height`, `loading="lazy"`, `decoding="async"`, and `fetchpriority="low"`. Remove the ExperienceCursor source until its frame is visible. A 90–171 KB hidden image should never be in the initial request set.
3. **Modern LCP/gallery images (check 8):** serve `/images/helx-preview.png`, `helx-workflow.png`, and the MCU/Gacha galleries through `<picture>` with AVIF/WebP and a PNG fallback; add `srcset`/`sizes` for the actual display widths. Add `fetchpriority="high"` to the Helx preview and correct its intrinsic dimensions. The measured same-size conversions alone remove 74–94% of these PNG bytes.
4. **Font/image caching (check 9):** add Vercel response headers (or equivalent) for `/fonts/*` and `/images/*` with at least `public, max-age=604800` (ideally `31536000, immutable`, which requires hashed/versioned filenames). Keep HTML `max-age=0, must-revalidate`.
5. **A11y/SEO extraction (check 2 note and top failure 5):** add a real `h1` to `/works` (or change “All works” to `h1` and demote the rest); remove duplicate glitch text from the `h1` accessible/text tree (CSS pseudo-element or aria-hidden on one copy); make the wordmark accessible name contain “©StevanVincent” (or mark the visible text decorative); avoid fading text through contrast ratios below 4.5:1 during the intro. Use descriptive gallery alt text instead of “Helx detail.”

## Limitations

- **Lab vs field:** no CrUX field data and no field INP. PSI API returned HTTP 429 “Quota exceeded … Queries per day” on two attempts; no `PSI_API_KEY`/`CRUX_API_KEY` was present. Field INP/CrUX is **UNVERIFIED**, not assumed passing.
- **Local network:** Lighthouse ran against `127.0.0.1:4513` over local HTTP/1.1; live is HTTP/2 + CDN. Local TTFB is 10–60 ms vs live 73–105 ms. Lighthouse mobile uses its own simulated mobile network/4× CPU; the loader test used local fast network with optional 4× CPU only (no network throttling).
- **Single Lighthouse run per route/form:** TBT is noisy; repeated home-mobile runs produced 83 ms and 170 ms TBT. The report uses the fresh run set in `/tmp/seo-audit/verify-perf/lh/`; both are under 200 ms, but home is near the limit.
- **LCP occlusion:** Chrome records LCP for content painted behind the opaque loader. The 0.9–1.6 s LCP values are real metric values but do not represent the 2.26–2.53 s visual reveal. A real user on a slower connection may see a larger gap.
- **Build method:** a direct `astro build --outDir /tmp/...` failed with `EXDEV: cross-device link not permitted` while renaming prerender assets from the repo cache to `/tmp`; the failed attempt wrote only ignored build caches (`.astro`/Vite); no tracked file changed. To keep tracked repo files untouched, the final build used a byte-identical rsync copy under `/tmp/seo-audit/repo-build` (verified with `diff -rq`; `git status` shows no tracked changes). The built HTML references the same hashed `ClientRouter...D1flA_eR.js` and `SiteFooter...DR5yDqV8.css` as the live site.
- **Format savings:** WebP/AVIF numbers are same-dimension single-image conversions (q80/q50), not a full responsive pipeline; actual `<picture>` savings could be larger or smaller. AVIF decode support is not universal on older browsers; keep a fallback.
- **No INP field measurement** and no real-device low-end Android test.

## Evidence appendix

### Commands

```bash
# Build from the /tmp copy (tracked repo untouched)
rsync -a --exclude .git --exclude dist --exclude .astro --exclude seo-audit-specs \
  --exclude node_modules /home/vann/Projects/vannmyid/ /tmp/seo-audit/repo-build/
rsync -a /home/vann/Projects/vannmyid/node_modules/ /tmp/seo-audit/repo-build/node_modules/
cd /tmp/seo-audit/repo-build
pnpm astro build --outDir /tmp/seo-audit/build-test-perf
# log: /tmp/seo-audit/build-test-perf.log (14 pages, exit 0)

# Serve with Brotli/gzip (HTTP/1.1)
node /tmp/seo-audit/serve.mjs   # 127.0.0.1:4513

# Lighthouse: mobile (default) and desktop
cd /tmp/seo-audit/lighthouse
CHROME_PATH=/usr/bin/google-chrome-stable npx lighthouse http://127.0.0.1:4513/ \
  --only-categories=performance,seo,accessibility,best-practices \
  --output=json --output-path=/tmp/seo-audit/verify-perf/lh/home-mobile.json \
  --chrome-flags='--headless=new --no-sandbox --disable-dev-shm-usage --disable-gpu' --quiet
# desktop: add --preset=desktop
# repeated for /works, /works/helx, /experience/pt-diviza-global-sinergi

# PageLoader, hidden images, focus, scroll CLS
cd /tmp/seo-audit/lighthouse
node loader-measure.mjs
node hidden-images2.mjs
node focus-check.mjs
node scroll-cls.mjs

# Live headers and TTFB
curl -sS -I --compressed https://www.vann.my.id/
curl -sS -I --compressed https://www.vann.my.id/_astro/gsap.Dm7UF3sG.js
curl -sS -I --compressed https://www.vann.my.id/fonts/inter-tight-latin.woff2
curl -sS -I --compressed https://www.vann.my.id/images/helx-preview.png
curl -sS -I https://vann.my.id/

# Gallery conversions
convert helx-workflow.png -quality 80 helx-workflow.webp
avifenc -s 10 -q 50 helx-workflow.png helx-workflow.avif
```

### Key artifacts

| Artifact | Path |
|---|---|
| Lighthouse JSON, 8 runs | `/tmp/seo-audit/verify-perf/lh/{home,works,works-helx,experience-pt-diviza}-{mobile,desktop}.json` |
| Lighthouse run logs | same directory, `*.log` |
| PageLoader + visibility + image inventory | `/tmp/seo-audit/verify-perf/loader/results.json` |
| PageLoader run log / screenshots | `/tmp/seo-audit/verify-perf/loader/` |
| Hidden-image log | `/tmp/seo-audit/verify-perf/hidden-images2.log` |
| Focus log | `/tmp/seo-audit/verify-perf/focus-check.log` |
| Scroll CLS log | `/tmp/seo-audit/verify-perf/scroll-cls.log` |
| Live headers + TTFB | `/tmp/seo-audit/verify-perf/live-headers.txt` |
| Build log | `/tmp/seo-audit/build-test-perf.log` |
| Gallery conversion files | `/tmp/seo-audit/verify-perf/imgconv/` |
| PSI quota error | `/tmp/seo-audit/verify-perf/psi-home-mobile-2.json` (HTTP 429) |

### Key JSON values

- Home mobile: `performance=0.98`, `seo=1`, `accessibility=0.97`, `best-practices=1`, LCP `859.17 ms`, TBT `165.5 ms`, CLS `0`, TTFB `59 ms`, total bytes `280,980`.
- Works mobile: `1.0 / 1 / 0.96 / 1`, LCP `850.08 ms`, TBT `10 ms`, CLS `0`, TTFB `25 ms`, bytes `207,061`.
- Helx mobile: `1.0 / 1 / 0.96 / 1`, LCP `1552.53 ms`, TBT `39 ms`, CLS `0`, TTFB `14 ms`, bytes `415,221`; image-delivery opportunity 232,437 B.
- Experience mobile: `1.0 / 1 / 0.96 / 1`, LCP `866.55 ms`, TBT `70.5 ms`, CLS `0`, TTFB `16 ms`, bytes `313,953`.
- Home desktop: `1.0 / 1 / 0.96 / 1`, LCP `355.98 ms`, TBT `0`, CLS `0`, TTFB `51 ms`.
- PageLoader: home reveal `2533.2 ms` normal / `2495.5 ms` 4× CPU; helx `2283.2 / 2344.3 ms`; experience `2258.4 / 2343.7 ms`.
- LCP entries behind loader: home `204 ms`, helx `64 ms`, experience `48 ms`.
- Live font: `cache-control: public, max-age=0, must-revalidate`; live `/_astro/gsap...js`: `public, max-age=31536000, immutable`.
- HSTS: `strict-transport-security: max-age=63072000`; apex `HTTP/2 308` → `https://www.vann.my.id/`.
- PSI: HTTP `429`, “Quota exceeded for quota metric 'Queries' and limit 'Queries per day'”.

### File:line evidence

- Loader overlay and no-JS fallback: `src/components/PageLoader.astro:1-5`; `src/styles/global.css:62-66`.
- Content hidden, intro durations, loader slide: `src/layouts/Layout.astro:422-476`; `hideLoader` at `:168-173`; font/load gate at `:444-447`; ScrollSmoother at `:91-100,151-165`; ClientRouter/preload at `:27,29`.
- Hidden cursor images: `src/components/WorkCursor.astro:9-15`; `src/components/ExperienceCursor.astro:9-19`.
- Helx LCP/gallery: `src/pages/works/[id].astro:93-99` (preview), `:115-118` (lazy gallery); data `src/data/works/helx.json:5,12`.
- Fonts/subsetting/swap: `src/styles/global.css:3-22`; preload `src/layouts/Layout.astro:27`.
- React integration but unused runtime: `astro.config.mjs:5,9`; emitted `_astro/client.2n-DNJQV.js` 220,230 B / 58,581 B br; zero requests in all Lighthouse JSONs.
- Works lacks h1: `src/pages/works.astro:22`; home h1 duplicate letters: `src/components/Hero.astro:30-40,64-71`; wordmark label mismatch: `src/components/SiteHeader.astro:10-11`.
- Magnetic cursor / quickTo: `src/lib/cursorText.ts:95-96,306`; `src/pages/index.astro:108-109,144`; `src/components/WorkList.astro:83-84,132-146`; `src/components/ExperienceCursor.astro:43-47,129-149`.
