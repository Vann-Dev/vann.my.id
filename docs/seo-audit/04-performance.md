# 04 — Performance, Core Web Vitals & Technical UX

**Scope:** Astro 7 static portfolio, live https://www.vann.my.id, branch `next`, audit date 2026-12-25 (Asia/Jakarta). Read-only: no repo source edits; `git status --short` remained `?? seo-audit-specs/` only (pre-existing).

**Workstream score: 82/100.** The lab CWV numbers are strong (mobile Performance 92-99, SEO 100, Best Practices 100), but the first-visit experience is deliberately gated behind a full-screen loader for ~2.7 s, one sampled mobile detail page fails the LCP "good" threshold at 3.1 s, and the image/caching pipeline is far behind the rest of the site. Fix the loader and image delivery and this is a 95+ performance site.

---

## 1. Verdict and scores

### 1.1 PSI availability

The keyless PageSpeed Insights API was quota-blocked on the first request:

- Endpoint: `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=https://www.vann.my.id/&strategy=mobile&category=performance&category=seo&category=accessibility&category=best-practices`
- HTTP **429**, `RATE_LIMIT_EXCEEDED`
- Message: `Quota exceeded for quota metric 'Queries' and limit 'Queries per day' ... for consumer 'project_number:583797351490'.`
- Saved response: `/tmp/seo-audit/psi/home-mobile.json` (1,346 B)

No PSI/CrUX field data was obtained. All CWV figures below are **lab** data from local Lighthouse **12.8.2 / Chrome 158.0.8127.88**, run against the live site. Mobile used Lighthouse's default mobile emulation and simulated throttling; desktop used `--preset=desktop`. One run per URL.

### 1.2 Scores and metrics

`TTFB*` is the TTFB phase of the LCP entry under Lighthouse simulation (includes connection/DNS/latency). Real warm edge TTFB measured with curl is much lower: 0.072-0.090 s (see 3.1).

| URL | Device | Perf | SEO | A11y | Best practices | LCP | CLS | TBT | TTFB* | FCP | SI |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | mobile | 97 | 100 | 96 | 100 | **2.0 s** | 0 | 50 ms | 0.61 s | 1.1 s | 3.9 s |
| `/` | desktop | 98 | 100 | 96 | 100 | **0.4 s** | 0 | 0 ms | 0.17 s | 0.3 s | 1.6 s |
| `/works` | mobile | 98 | 100 | 95 | 100 | **1.8 s** | 0 | 40 ms | 0.63 s | 1.0 s | 3.6 s |
| `/works` | desktop | 98 | 100 | 95 | 100 | **0.4 s** | 0 | 0 ms | 0.18 s | 0.3 s | 1.5 s |
| `/works/helx` | mobile | **92** | 100 | 100 | 100 | **3.1 s** | 0 | 70 ms | 0.61 s | 1.1 s | 3.6 s |
| `/works/helx` | desktop | 98 | 100 | 100 | 100 | **0.4 s** | 0 | 0 ms | 0.19 s | 0.3 s | 1.5 s |
| `/experience/pt-diviza-global-sinergi` | mobile | 99 | 100 | 100 | 100 | **1.4 s** | 0 | 50 ms | 0.63 s | 1.2 s | 3.4 s |
| `/experience/pt-diviza-global-sinergi` | desktop | 98 | 100 | 95 | 100 | **0.5 s** | 0 | 0 ms | 0.19 s | 0.3 s | 1.5 s |

All 8 runs: CLS 0, TBT 0-70 ms, SEO 100, Best Practices 100. The only "needs improvement" CWV metric is `/works/helx` mobile LCP (3.1 s > 2.5 s). Accessibility is 95-96 on `/`, `/works`, and `/experience/...` desktop; the failures are mostly animation-state contrast plus one real accessible-name mismatch (7.2).

### 1.3 LCP element and phase breakdown

| URL (mobile) | LCP element | LCP | TTFB | Load delay | Load time | Render delay |
|---|---|---:|---:|---:|---:|---:|
| `/` | `p.hero-drop` — "Front-End and Full-Stack Developer based in Indonesia [ BSD, Tangerang Selatan ]" | 1,957 ms | 607 ms | 0 | 0 | **1,350 ms (69%)** |
| `/works` | footer paragraph — "I'm always looking to meet new people..." | 1,830 ms | 630 ms | 0 | 0 | **1,200 ms (66%)** |
| `/works/helx` | `img` — `/images/helx-preview.png` (44,378 B, 1200x600) | 3,085 ms | 610 ms | 0 | **32 ms** | **2,443 ms (79%)** |
| `/experience/pt-diviza-global-sinergi` | overview paragraph — "At Diviza, I design and build..." | 1,376 ms | 626 ms | 0 | 0 | **750 ms (55%)** |

The `/works/helx` image itself loads in 32 ms; **2.44 s of the 3.1 s LCP is render delay from the page-intro loader/animation**, not image download. This is the single clearest CWV cause in the audit.

### 1.4 Reduced-motion control experiment

Running the same live mobile audit with `--force-prefers-reduced-motion`:

| URL | Normal Perf / LCP / TBT | Reduced-motion Perf / LCP / TBT |
|---|---|---|
| `/works/helx` | 92 / **3.1 s** / 70 ms | **100 / 1.5 s / 0 ms** |
| `/` | 97 / 2.0 s / 50 ms | 99 / 2.0 s / 0 ms |

This isolates the loader/intro as the cause on the work detail page: bypassing the intro halves LCP and removes all blocking time. `/` keeps a 2.0 s LCP, which is consistent with the hero paragraph still waiting on render/font timing, but its TBT also drops to zero.

### 1.5 What LCP does not show: real first-content delay

Local Playwright runs against the fresh build, unthrottled, measured `page:intro-done`:

- `/`: **2,735 ms** to finish the intro; reduced-motion **71 ms**
- `/works/helx`: **2,679 ms**; reduced-motion **52 ms**

LCP was reported at **104 ms** (`/`) and **44 ms** (`/works/helx`) in these local runs because Chrome recorded the LCP entry before the Layout script set `#page-content` to `autoAlpha: 0`. In other words, the loader can make the page look blank for ~2.7 s while LCP reports ~0.1 s. This is both a real UX problem and a CWV measurement blind spot. Source: `src/layouts/Layout.astro:422-480`.

---

## 2. Resource budget

### 2.1 Build output

`astro build --outDir /tmp/seo-audit/build-perf` succeeded from the repo root with a `/tmp` cache/cwd workaround (the first direct attempt hit `EXDEV` because Astro renames its prerender directory across filesystems). Output: **14 static pages, 91 files, ~11 MB**.

| Part | Bytes | Files | Notes |
|---|---:|---:|---|
| Images | 10,402,289 | 51 | 31 PNG (10,030,095 B), 3 JPG (329,936 B), 16 SVG (23,866 B), 1 WebP (18,392 B) |
| `_astro` | ~454 KB | 20 | 410,309 B JS + 43,739 B CSS |
| Fonts | 134,672 | 2 | 44,872 B Latin + 89,800 B Latin-ext WOFF2 |
| HTML | 264,718 | 14 | 14,980-50,485 B raw per page |
| Favicons | 66,120 | 4 | two 32,038 B `.ico` files plus two 1,022 B SVG files |

The deploy is 11 MB, but a first visit to `/` downloads only ~288 KiB; project pages reference 2.6-3.7 MB of image bytes when their galleries are scrolled.

### 2.2 Per-route network budget (mobile Lighthouse, live)

| Route | HTML raw | HTML br | CSS tx | JS raw | JS tx | Font tx | Image raw | Image tx | Total tx | Requests |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | 50,485 | 7,765 | 10,363 | 183,049 | 76,288 | 45,075 | 162,791 | 154,621 | **294,621 (288 KiB)** | 35 |
| `/works` | 25,353 | 4,176 | 10,363 | 163,850 | 67,665 | 45,053 | 90,554 | 90,784 | **218,588 (213 KiB)** | 14 |
| `/works/helx` | 15,122 | 4,354 | 10,363 | 162,006 | 66,676 | 45,049 | 299,153 | 299,720 | **426,691 (417 KiB)** | 14 |
| `/experience/pt-diviza-global-sinergi` | 18,549 | 5,027 | 10,363 | 165,006 | 68,044 | 45,075 | 196,173 | 196,616 | **325,650 (318 KiB)** | 15 |

CSS transfer is the same 10,363 B Brotli on every route. HTML Brotli size across all 14 routes is 3,870-7,471 B; raw 14,980-50,485 B.

### 2.3 All routes: HTML and referenced image bytes

Image bytes below are the sum of `<img src>` files present in the built HTML, including lazy images. They are potential bytes if the user scrolls; not all are fetched immediately.

| Route | HTML raw | HTML br | Referenced image bytes | Images |
|---|---:|---:|---:|---:|
| `/` | 50,485 | 7,471 | 139,542* | 4 |
| `/works` | 25,353 | 3,870 | 90,554 | 1 |
| `/works/gachastore` | 14,581 | 3,898 | 371,044 | 3 |
| `/works/snapldr` | 15,507 | 4,074 | 739,075 | 4 |
| `/works/helx` | 15,122 | 4,048 | 299,153 | 2 |
| `/works/parleyai` | 15,244 | 4,090 | 254,321 | 2 |
| `/works/webkreatif` | 15,197 | 4,067 | 268,108 | 2 |
| `/works/overtunes` | 15,153 | 4,040 | 272,956 | 2 |
| `/works/miru` | 15,123 | 4,043 | 268,737 | 2 |
| `/experience/pt-diviza-global-sinergi` | 18,549 | 4,707 | 196,173 | 2 |
| `/experience/pt-diviza-global-sinergi/mcu-platform` | 16,716 | 4,260 | **3,697,460** | 6 |
| `/experience/pt-diviza-global-sinergi/pertamina-marine-solutions` | 14,980 | 4,017 | 941,009 | 2 |
| `/experience/freelance-frontend-developer` | 16,942 | 4,529 | 685,469 | 2 |
| `/experience/freelance-frontend-developer/mantera-murni` | 15,766 | 4,061 | **2,610,075** | 4 |

`*` excludes the 14 small stack SVGs (~14.5 KB network total). The biggest page-weight outliers are the project pages, not the 7 work detail pages.

### 2.4 Largest assets

| Asset | Raw bytes | Transfer bytes | Where used | Comment |
|---|---:|---:|---|---|
| `/images/mantera-murni-about.png` | 1,195,384 | ~1.20 MB | Mantera project gallery | 1600x857 PNG, 1.2 MB |
| `/images/diviza-mcu-5.png` | 917,453 | ~917 KB | MCU project gallery | 1280x960 PNG |
| `/images/diviza-mcu-4.png` | 899,194 | ~899 KB | MCU project gallery | 1280x960 PNG |
| `/images/diviza-mcu-3.png` | 804,432 | ~804 KB | MCU project gallery | 1280x960 PNG |
| `/images/pertamina-marine-solutions-1.png` | 769,752 | ~770 KB | Pertamina project hero/gallery | 960x1280 PNG |
| `/images/workflows/helx-workflow.png` | 254,775 | 254,771 | Helx work gallery | First gallery image loads on mobile |
| `/images/gachastore-dashboard.png` | 90,554 | 90,832 | Hidden work cursor, `/` and `/works` | Displayed ~192x93; 1920x934 source |
| `_astro/gsap.Dm7UF3sG.js` | 69,976 | 28,856 | Every page | Brotli ~24.6 KB |
| `_astro/ScrollTrigger.PHyRlFVX.js` | 42,814 | 18,400 | Every page | Brotli ~15.8 KB |
| `_astro/SiteFooter.DR5yDqV8.css` | 43,718 | 10,363 | Every page | One render-blocking stylesheet |
| `fonts/inter-tight-latin.woff2` | 44,872 | 45,075 | Every page | Preloaded, WOFF2 |
| `_astro/Layout...js` | 25,793 | 9,917 | Every page | Includes ScrollSmoother + Layout logic |
| `_astro/ClientRouter...js` | 16,686 | 6,174 | Every page | Astro view transitions |
| `_astro/client.2n-DNJQV.js` (React) | 220,230 | **0** | Never requested | Dead build artifact |

### 2.5 Cost of React, GSAP, ScrollSmoother, ClientRouter

- **React: 0 runtime cost, 220,230 B dead build artifact.** `@astrojs/react` is configured (`astro.config.mjs:5,8`), but there are no `.tsx`/`.jsx` files and none of the four audited pages requested `client.2n-DNJQV.js`. Its raw size is 220,230 B (gzip 67,933 B, Brotli 58,581 B). Removing the integration/dependencies reduces build output and dependency surface; it will not move CWV.
- **GSAP core:** 69,976 B raw / 28,856 B transfer on every page (Brotli 24,592 B locally).
- **ScrollTrigger:** 42,814 B raw / 18,400 B transfer.
- **ScrollSmoother:** its minified module is 13,373 B. It is bundled into the `Layout` entry, whose total is 25,793 B raw / 9,917 B transfer (also contains all Layout logic). It is still initialized on mobile, although `smoothTouch: 0` and effects are disabled below 768 px (`src/layouts/Layout.astro:151-166`). On mobile the wrapper is created but no transform is applied; on desktop `#smooth-content` gets a `matrix3d` transform and the wrapper becomes fixed.
- **ClientRouter:** 16,686 B raw / 6,174 B transfer. It creates a 64-144 ms long task on some pages according to Lighthouse; it also adds a 0.36 s GSAP exit animation on internal navigation (`Layout.astro:498-533`). Initial-page SEO is fine; content remains in static HTML.
- Total page JS transfer: **76.3 KB home, 66.7-68.0 KB other sampled routes**. This is 16-31% of the total page weight.

### 2.6 Unused and duplicate code/assets

- React client chunk: 220,230 B, **0 requests** (see above).
- Unreferenced `public/images` files: **1,530,731 B**:
  - `exam2.png` 1,200,178 B
  - `hero-1.jpg` 138,703 B
  - `hero-2.jpg` 116,858 B
  - `hero-3.jpg` 74,375 B
  - two 301/316 B logo placeholders
- `public/images/exam2.png` is copied into the deploy even though nothing references it; `hero-*.jpg` likewise. `public/images/exam.webp` is only a fallback when `featuredWorks`/`works` is empty.
- Duplicate tracked copies at repo root: `exam.webp` (18,392 B) and `exam2.png` (1,200,178 B) are byte-identical to the `public/images` copies (`sha256` verified) and are not deployed. That is 1,218,570 B duplicated in the repo.
- Lighthouse unused-JS/unused-CSS audits scored 100; no additional runtime unused code was detected beyond the dead React chunk. Shared GSAP chunks are not duplicated per page.

---

## 3. Live delivery

### 3.1 HTML TTFB and size

Warm requests from Jakarta, HTTP/2, `curl --compressed`:

| URL | TTFB | Total | Compressed HTML |
|---|---:|---:|---:|
| `/` | 0.072-0.090 s (5 runs) | 0.073-0.090 s | 7,471 B (`br`) / 50,485 B raw |
| `/works` | 0.068 s | 0.069 s | 3,870 B / 25,353 B |
| `/works/helx` | 0.083 s | 0.084 s | 4,048 B / 15,122 B |
| `/experience/pt-diviza-global-sinergi` | 0.074 s | 0.074 s | 4,707 B / 18,549 B |

Response headers on `/`:

```
HTTP/2 200
server: Vercel
content-encoding: br
content-type: text/html; charset=utf-8
cache-control: public, max-age=0, must-revalidate
x-vercel-cache: HIT
age: 3121
strict-transport-security: max-age=63072000
```

HTML compression works with Brotli and falls back to gzip when requested. No HTML size/TTFB problem at the edge; Lighthouse's 0.61 s TTFB is simulated connection latency, not origin slowness.

### 3.2 Cache-control matrix

| Resource | Cache-Control | Compression | Edge | Assessment |
|---|---|---|---|---|
| HTML (`/`, `/works`, details) | `public, max-age=0, must-revalidate` | `br` | `x-vercel-cache: HIT`, age 253-3,121 s | Correct for HTML; browser revalidates but Vercel edge is warm |
| `/_astro/*.css`, `/_astro/*.js` | `public, max-age=31536000, immutable` | `br` | `x-vercel-cache: HIT` | Excellent |
| `/fonts/*.woff2` | `public, max-age=0, must-revalidate` | none (WOFF2) | `x-vercel-cache: HIT`, `content-length: 44872` | **Bad for repeat visits** |
| `/images/*` | `public, max-age=0, must-revalidate` | none (PNG/JPG) | `x-vercel-cache: HIT` | **Bad for repeat visits**; every image revalidates |
| `/favicon*` | `public, max-age=0, must-revalidate` | n/a | HIT | Minor |

The font/image cache policy is the clearest delivery defect: static, unversioned assets are forced to revalidate on every navigation. `_astro` assets are correctly fingerprinted and immutable.

### 3.3 Cloudflare vs Vercel

The task description says "behind Cloudflare", but only the apex is proxied:

- `www.vann.my.id` CNAME -> `cname.vercel-dns.com.`; A records 76.76.21.164 / 66.33.60.34.
- `www` response: `server: Vercel`, no `cf-ray`/`cf-cache-status`.
- `vann.my.id` (apex): `HTTP/2 308`, `server: cloudflare`, `cf-ray`, `cf-cache-status: DYNAMIC`, `location: https://www.vann.my.id/`.

So Cloudflare is DNS + apex redirect, not a proxy/cache/WAF in front of the actual site. Vercel's edge is doing the caching. This is not a CWV defect by itself, but Cloudflare cache/WAF rules will not affect `www`.

### 3.4 Render-blocking resources

- One render-blocking stylesheet: `/_astro/SiteFooter.DR5yDqV8.css`, 43,718 B raw / 10,363 B Brotli.
- Lighthouse estimates **150 ms** of render-blocking savings on `/`, `/works/helx`, and `/experience/...`; `/works` reported 0 in this run (variance/cache).
- All page scripts are ES modules (`type="module"`), therefore deferred; no parser-blocking JS was observed.
- Font preload is correctly non-blocking (`rel=preload as=font type=font/woff2 crossorigin`).
- HTML contains no inline `<script>` blocks; all scripts are external module entries.

---

## 4. Images

### 4.1 Actual network cost (mobile Lighthouse)

| Route | Image requests | Image transfer | Main contributors |
|---|---:|---:|---|
| `/` | 18 | 154,621 B | 90,832 B hidden work-cursor preview; 25,064 B diviza logo; 14,501 B QR; ~15 KB stack SVGs |
| `/works` | 1 | 90,784 B | Hidden work-cursor preview only |
| `/works/helx` | 2 | 299,720 B | 254,771 B workflow PNG + 44,649 B preview PNG |
| `/experience/pt-diviza-global-sinergi` | 2 | 196,616 B | 171,519 B hidden experience-cursor preview + 25,097 B logo |

The hidden cursor previews are **not** LCP images, but they are 31-52% of the page's total bytes:

- `WorkCursor.astro:10-15`: `<img src={image} ... opacity-0>` with no `loading` attribute, so 90,554 B (`gachastore-dashboard.png`, 1920x934) downloads on `/` and `/works` before any hover.
- `ExperienceCursor.astro:14-19`: `<img src={image} ...>` hidden in an `invisible` frame, so 171,257 B (`diviza-mcu-2.png`, 270x478) downloads on the Diviza experience page.
- Both are displayed at ~192-304 px but ship 1920 px / 171 KB sources.

### 4.2 Formats, dimensions, loading, srcset

- Delivered formats: PNG for screenshots/logos/QR, JPG only in unused hero files, SVG for stack icons. **No AVIF/WebP is delivered.** `public/images/exam.webp` exists but is an unused fallback.
- **No `srcset` or image `sizes` anywhere in `src/`** (only favicon `sizes` attributes). Every image is a single fixed source.
- `loading`/`decoding`:
  - Hero stack: first eager, rest lazy, `decoding=async`.
  - Work detail hero preview: eager, no `fetchpriority`.
  - Work/project galleries: `loading=lazy`, usually `decoding=async`.
  - Logos and QR: lazy.
  - **Both cursor previews: no `loading`, no `decoding`, no width/height** (WorkCursor), so eager.
- Declared dimensions are frequently wrong. **31 `<img>` declarations across 12 of 14 routes have a declared aspect ratio differing from the intrinsic ratio by >5%.** Examples:
  - Work gallery: declared `1200x900` (4:3), actual `1600x1000` (8:5).
  - Mantera gallery: declared `1400x1000` (1.4), actual `1600x857` (1.87).
  - MCU project hero: declared `1200x1500` (0.8), actual `270x478` (0.565).
  - Work detail preview: declared `1600x900`, actual `1200x600` (16:10), but the figure has `aspect-ratio:16/10`, so the container masks the mismatch.
- The WorkCursor image is the only image without explicit width/height (Lighthouse `unsized-images`).

### 4.3 Bandwidth/LCP risks

- **Project galleries are the bandwidth outliers:** MCU page references **3.70 MB** of images; Mantera **2.61 MB**. These are PNG screenshots, lazy-loaded but still multi-MB as the user scrolls.
- On `/works/helx`, the workflow PNG is **254,775 B** and is fetched immediately on mobile because it is within the lazy-load threshold. It is 2.4x the size of the entire JS payload.
- LCP preview images are moderate (44,378 B) but have no `fetchpriority="high"`; Lighthouse's `lcp-discovery-insight` flags `priorityHinted=false` for `/works/helx`.
- Several preview sources are far too low-resolution for their display box:
  - `parleyai-preview.png` is 142x142 (3,051 B) shown in a 16:10 hero.
  - `webkreatif-preview.png` is 280x280 (11,419 B) shown in a 16:10 hero.
  - `diviza-mcu-2.png` is 270x478 but 171,257 B, so it is both blurry and heavy.

### 4.4 Measured conversion opportunities

Conversions were made with ImageMagick in `/tmp/seo-audit/imgtest`; WebP q80, AVIF q45. These are illustrative, not pixel-diff-approved.

| Source | Original | WebP | AVIF | Saving |
|---|---:|---:|---:|---:|
| `gachastore-dashboard.png` resized to 384 px | 90,554 B | **3,588 B** | **2,474 B** | 96-97% |
| `helx-preview.png` (1200x600) | 44,378 B | **11,378 B** | **6,311 B** | 74-86% |
| `workflows/helx-workflow.png` | 254,775 B | **44,100 B** | **25,419 B** | 83-90% |
| `diviza-mcu-2.png` resized to 540 px | 171,257 B | **29,702 B** | **16,048 B** | 83-91% |
| `diviza-mcu-3.png` resized to 1200 px | 804,432 B | **56,564 B** | not tested | 93% |

The image pipeline is the highest-leverage bandwidth fix after the loader. Lighthouse independently estimates 213 KB savings for the Helx workflow image and 28 KB for the Helx preview.

### 4.5 Repo-only unused giants vs actual network cost

Do not confuse deploy contents with network cost:

- Actual network on sampled routes: 90-300 KB images (see 4.1).
- Copied but unreferenced `public/images`: **1,530,731 B**, including `exam2.png` 1.2 MB and three unused hero JPGs. These are not downloaded by any current page but are copied into the deploy.
- Duplicate repo-root copies of `exam.webp`/`exam2.png`: **1,218,570 B** tracked but not deployed.
- Project gallery images (e.g. 1.2 MB Mantera about) are referenced and will be downloaded when scrolled, even though they are lazy; that is real network cost, not repo-only.

---

## 5. Fonts

- Two self-hosted variable WOFF2 files:
  - `/fonts/inter-tight-latin.woff2`: **44,872 B**, Unicode `U+0000-00FF` plus punctuation/currency range. Preloaded on every page (`Layout.astro:27`), correct `crossorigin`.
  - `/fonts/inter-tight-latin-ext.woff2`: **89,800 B**, extended Latin. Not preloaded and not requested by any audited page; network showed only the Latin file.
- `font-display: swap` on both (`global.css:3-22`). No FOIT.
- Actual font transfer: 45,049-45,075 B per page (headers included).
- No `size-adjust`/fallback metric overrides, but measured CLS is **0** on all 8 runs because the loader covers the initial font swap on first load and the font is cached on client-side navigation.
- Subsetting opportunity: the variable font covers 100-900 but the site visibly uses normal/medium (400/500). Restricting the weight axis or serving two static weights could reduce 44.9 KB, but this is lower priority than image and loader fixes.
- Cache policy is the font problem, not the file size: `Cache-Control: public, max-age=0, must-revalidate` forces revalidation of the font and both image families.

---

## 6. Motion and JavaScript / INP risk

### 6.1 PageLoader

`src/layouts/Layout.astro:422-480`:

1. `gsap.set(content, { autoAlpha: 0, scale: 0.985 })` hides the entire page immediately.
2. Progress tween runs 1.1 s.
3. Waits for `document.fonts.ready` **and** `window.load`, capped at 4,500 ms.
4. 0.35 s progress completion.
5. 1.0 s loader exit + 1.05 s content reveal.

Minimum visual gate is ~2.45 s; worst case is ~5.85 s (1.1 + 4.5 + 0.35 + 1.0). Local measured `page:intro-done`: 2.735 s (`/`) and 2.679 s (`/works/helx`). The loader is only on the first hard load; client-side navigation uses the transition curtain instead.

**Failure mode:** if the JS modules fail (CDN issue, CSP/adblock, parse error), the full-screen `#page-loader` stays at `z-40`, `opacity: 1`, `visibility: visible` and covers the content forever. Playwright with all `/_astro/*.js` aborted reproduced this: 10 scripts blocked, loader still visible, content visible underneath but unusable. The only fallback is `@media (scripting: none)` (`global.css:62-66`), which does not cover "scripting enabled but script failed".

### 6.2 ScrollSmoother / ScrollTrigger

- `ScrollSmoother.create({ smooth: 1.2, smoothTouch: 0, effects })` in `Layout.astro:151-166`.
- On desktop, the wrapper becomes `position: fixed` and content gets a transform; on mobile, the wrapper is still created but stays relative with no transform. Mobile pays initialization/JS cost without the smoothing benefit.
- ScrollTrigger is imported on every page and adds 42.8 KB raw / 18.4 KB transfer.
- Desktop smooth scrolling and pinning are the main sources of forced synchronous layout in Lighthouse (`forced-reflow-insight` score 0 on all sampled pages).

### 6.3 cursorText magnetic effect

- `initCursorText()` walks every text node in `#page-content` and `#mobile-menu`, splits words, and wraps each word in a `span` with `data-cursor-text-word`, then creates two `gsap.quickTo` tweens (x and y) per word.
- After intro, runtime measurements:
  - `/`: **180 wrapped words**, 498 spans, 705 DOM nodes. Reduced motion: 0 words, 523 nodes.
  - `/works/helx`: **124 wrapped words**, 285 nodes. Reduced motion: 0 words, 161 nodes.
- This is a ~26-35% DOM inflation on the home page and one global `pointermove` listener. The handler itself only stores coordinates and schedules one `requestAnimationFrame`; the rAF loops all groups/movers and calls `getBoundingClientRect()` per group. It is pointer-batched, so it is not a per-event layout storm, but it is continuous work while the pointer moves over text.

### 6.4 Other follower/hover systems

- Hero stack tooltip follows pointer (`Hero.astro:350-369`).
- Hero letter glitch uses a 50 ms `setInterval` for 500 ms per hovered letter (`Hero.astro:198-204`).
- Hero drop uses pointer drag plus a GSAP ticker while active; it adds window-level pointer listeners and keydown handling.
- Approach statement: 14 words × 2 quickTo tweens driven by `pointermove` on the approach stage (`index.astro:101-152`).
- WorkList/ExperienceCursor: hover previews and cube rotations; 7 `pointermove` listeners total in source.
- Source has **136 `addEventListener` calls**, 5 `requestAnimationFrame` call sites, and `ScrollTrigger`/GSAP tickers. TBT is still low (40-70 ms) and no INP field data exists, so this is a latent risk rather than a measured failure.

### 6.5 Long tasks / INP proxy

Lighthouse long tasks on mobile:

| Route | Long tasks |
|---|---|
| `/` | 156 ms attributed to ScrollTrigger; 108 ms to ClientRouter |
| `/works` | 88 ms ScrollTrigger; 65 ms document |
| `/works/helx` | 119 ms + 72 ms ClientRouter |
| `/experience/...` | 144 ms ClientRouter; 64 ms document |

Max Potential FID is 160 ms on `/` (score 0.82). TBT stays low because some tasks fall outside the TBT window, but individual 100-156 ms tasks are INP risk on slower devices. Removing the loader and deferring ScrollSmoother/ScrollTrigger on touch would cut a large share of this.

### 6.6 `prefers-reduced-motion`

The site handles reduced motion broadly: PageLoader is skipped, ScrollSmoother is not created, cursorText is disabled, and most GSAP durations become 0. Reduced-motion Lighthouse confirms the benefit (Helx 100 perf, 1.5 s LCP, 0 TBT). However, GSAP/ScrollTrigger/ClientRouter are still downloaded and executed, and the loader's fallback logic is the main remaining gap.

---

## 7. CLS, accessibility, and technical UX

### 7.1 CLS

Measured CLS is **0** on all 8 Lighthouse runs. Font swap is protected by the loader; images above the fold are in fixed-aspect containers; overlays are fixed and outside `#smooth-content` (`Layout.astro:33-86`).

Residual CLS risk is below the fold:

- 31 declared width/height ratios are wrong (see 4.2). Lazy gallery images will change height when they load, shifting subsequent content. Example: a gallery declared `1200x900` but intrinsic `1600x1000` reserves 0.75×width then collapses to 0.625×width, a ~46 px jump at a 372 px viewport.
- WorkCursor has no width/height, but it is a fixed overlay, so it does not shift layout.

### 7.2 Accessibility findings from Lighthouse

- `/`: 96. `/works`: 95. `/experience/...` desktop: 95. All others 100.
- **Real failure:** wordmark accessible-name mismatch. Visible text is `©StevanVincent`; `aria-label="Stevan Vincent, home"` does not contain the visible text (`SiteHeader.astro:10-13`). Fails WCAG 2.5.3 / Lighthouse `label-content-name-mismatch`.
- **Contrast entries are mostly animation artifacts:**
  - Home/works: 3 decorative cube faces with `opacity: 0.05`, color `#f3f3f3` on white (1.1:1). They are `aria-hidden` and purely visual.
  - Diviza desktop: 23 entries with foreground `#ababab`/`#a1a1a1`, captured mid-GSAP intro fade. At rest the muted token is `#5f5f5f` on white = 6.39:1, which passes.
  - These still lower the Lighthouse score; do not treat them as persistent user-facing contrast failures without an at-rest check.
- No `image-alt` failures: meaningful images have alt text; decorative stack/logos/hero letters use empty alt + adjacent text.
- Landmarks and language are good: every page has `lang="en"`, one `<main>`, header/nav/footer.
- **`/works` has no `<h1>`**: `src/pages/works.astro:22` uses `<h2>All works</h2>` as the page title. Every other route has exactly one `<h1>`. Lighthouse SEO does not require an H1, but this weakens heading semantics and extraction.
- Hero drop uses `role="button"` + `tabindex="0"` and handles Enter/Space (`Hero.astro:744-782`); no keyboard blocker found.
- Mobile menu is outside `#smooth-content`, uses `aria-expanded`/`inert`/`aria-hidden`, and moves focus to the close button; no focus/overlay issue was found in static review.

### 7.3 Overlay and fixed-element handling

The scroll progress bar, page transition curtain, external-link overlay, and mobile menu are all outside `#smooth-wrapper`/`#smooth-content`, which is correct for ScrollSmoother. No `position: fixed` element was found inside the transformed content wrapper.

---

## 8. Hosting and trust headers

- HSTS present on `www` and apex: `strict-transport-security: max-age=63072000` (2 years), no `preload`.
- No CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, or `Permissions-Policy` observed on `www`. These are optional for SEO/CWV; CSP would be relevant if the site later needs to guarantee loader/JS failure behavior.
- `access-control-allow-origin: *` is sent on HTML; unnecessary for a same-origin site.
- HTTP/2 observed. Apex advertises `alt-svc: h3=":443"`; `www` does not advertise HTTP/3 in its response, although Vercel may still support it.
- `server: Vercel`, `x-vercel-cache: HIT`, HTML `age` up to 3,121 s. Apex uses Cloudflare for the 308 redirect only.

---

## 9. Findings

| ID | Severity | Issue | Evidence | Impact | Exact fix |
|---|---|---|---|---|---|
| **P-01** | **High** | Full-screen PageLoader hides all content for ~2.7 s and becomes a permanent white wall if JS fails. | `Layout.astro:422-480` sets `autoAlpha:0`, 1.1 s + font/window-load wait capped 4.5 s + 0.35 s + 1.0/1.05 s. Playwright local `page:intro-done` 2,735 ms (`/`), 2,679 ms (`/works/helx`). Aborting `/_astro/*.js` leaves loader `z-40`, `opacity:1`, `visibility:visible`. Only fallback is `@media (scripting:none)` in `global.css:62-66`. | First-visit users see a loader for ~2.7 s; worst-case ~5.85 s. LCP can be masked (local LCP 104 ms while intro ends at 2,735 ms). JS failure = unusable blank page. | Show content immediately; replace with a short 200-300 ms non-blocking intro. Remove `autoAlpha:0` and the window-load wait. Add a `<noscript>` hide rule plus an inline timeout that hides the loader after 2-3 s even if modules fail. Do not lock `body` overflow until JS is confirmed. |
| **P-02** | **High** | `/works/helx` mobile LCP is 3.1 s; 79% is render delay, not image load. | Lighthouse mobile: LCP 3,085 ms; TTFB 610 ms; image load time 32 ms; render delay 2,443 ms. Reduced-motion same URL: perf 100, LCP 1.5 s, TBT 0. | One key detail page fails "good" LCP on mobile; first impression is blocked by the intro. | P-01 plus `fetchpriority="high"` on the detail hero preview. Keep the preview eager but do not animate its opacity from 0 after a loader. |
| **P-03** | **High** | Hidden cursor preview images download eagerly, 90-171 KB each, at 192-304 px display sizes. | `WorkCursor.astro:10-15`: 90,554 B `gachastore-dashboard.png` on `/` and `/works`, `opacity-0`, no loading attr. `ExperienceCursor.astro:14-19`: 171,257 B `diviza-mcu-2.png` on `/experience/...`, inside `invisible` frame. These are 31-52% of the total page bytes. | Wasted bandwidth and decode time on every first visit; no visual benefit until hover. | Do not set `src` initially. Store `data-src`, assign on first hover/show, and serve a 384-540 px WebP/AVIF thumbnail. Add explicit width/height. |
| **P-04** | **High** | Image delivery is unoptimized: multi-MB PNG screenshots, no AVIF/WebP, no srcset. | MCU project page references 3,697,460 B images; Mantera 2,610,075 B; Helx workflow 254,775 B. No `srcset` in `src/`. Lighthouse estimates 213,095 B savings on the Helx workflow and 28,245 B on the Helx preview. Measured WebP conversions: 254,775 -> 44,100 B; 44,378 -> 11,378 B; 804,432 -> 56,564 B. | Project pages can download 2.6-3.7 MB; mobile Helx page is 417 KiB total. Slower LCP/SI and poor mobile UX. | Move screenshots to `src/assets` and use Astro `<Picture>` / `getImage()` with AVIF/WebP, widths `[480, 800, 1200, 1600]`, and `sizes`. Use q~45 AVIF / q~80 WebP. Add `fetchpriority=high` for hero previews and correct intrinsic width/height. |
| **P-05** | **Medium** | 31 image declarations across 12 routes have wrong aspect ratios, creating below-fold CLS risk. | Declared `1200x900` vs actual `1600x1000`; `1400x1000` vs `1600x857`; `1200x1500` vs `270x478`. Lighthouse CLS is 0 because the shifts occur below the viewport, not because the ratios are correct. | Gallery images reserve the wrong box, then jump when loaded; users scrolling project pages see content shift. | Use intrinsic dimensions from the file; wrap galleries in a fixed `aspect-ratio` matching the source. Keep lazy loading. |
| **P-06** | **Medium** | Fonts and images are served with `Cache-Control: public, max-age=0, must-revalidate`. | `/fonts/inter-tight-latin.woff2` and `/images/helx-preview.png` return `max-age=0, must-revalidate` with `x-vercel-cache: HIT`. `/_astro/*` correctly returns `max-age=31536000, immutable`. | Repeat visits revalidate every static image/font; more requests and latency for returning visitors. | Add `vercel.json` headers for `/fonts/(.*)` and `/images/(.*)`: `public, max-age=31536000, immutable` for fonts; 1 year for immutable image filenames or 1 week + `stale-while-revalidate` for mutable screenshots. |
| **P-07** | **Medium** | One 43.7 KB render-blocking CSS file delays FCP. | `/_astro/SiteFooter.DR5yDqV8.css` 43,718 B raw / 10,363 B br; Lighthouse render-blocking savings 150 ms on 3 of 4 sampled routes; FCP 1.0-1.2 s mobile. | Adds ~150 ms to first paint on every page, especially mobile. | Extract 3-5 KB of critical shell/loader/hero CSS inline; load the remainder non-blocking with a no-JS fallback, or split CSS per route. Do not inline the full 43 KB. |
| **P-08** | **Medium** | 66-76 KB of JS on every page; ScrollSmoother initialized on touch despite `smoothTouch:0`. | GSAP 28,856 B + ScrollTrigger 18,400 B + Layout/ScrollSmoother 9,917 B + ClientRouter 6,174 B transfer. Long tasks 65-156 ms; Max Potential FID 160 ms on `/`. Mobile wrapper is created without smoothing (`smoother.mjs` check). | Main-thread parse/evaluation and INP risk on low-end mobile; wasted mobile work. | Dynamically import ScrollSmoother/ScrollTrigger only when `(hover:hover) and (pointer:fine)` and motion is allowed; skip ScrollSmoother entirely on touch. Keep GSAP core for simple interactions, or replace those with CSS where possible. |
| **P-09** | **Medium** | `/works` has no `<h1>`. | Built `works/index.html` has `h1=0`; `src/pages/works.astro:22` renders `<h2>All works</h2>`. All other routes have exactly one H1. | Weak page-level heading semantics and extraction; missed primary topic signal. | Change `<h2>All works</h2>` to `<h1>All works</h1>` (keep the same utility classes). |
| **P-10** | **Low** | Wordmark accessible name does not contain its visible text; a11y score 95-96. | `SiteHeader.astro:10-13`: visible `©StevanVincent`, `aria-label="Stevan Vincent, home"`. Lighthouse `label-content-name-mismatch`. | Voice-control users cannot target the link by its visible label; WCAG 2.5.3 failure. | Use `aria-label="©StevanVincent, home"` or make the visible text "Stevan Vincent" with the © as decorative. Re-run axe. |
| **P-11** | **Low** | Lighthouse contrast failures are mostly transient/decorative, but they reduce the score. | Home/works: 3 cube faces at `opacity:.05`, `#f3f3f3` on white (1.1:1), `aria-hidden`. Diviza desktop: 23 entries `#ababab`/`#a1a1a1` captured mid-intro. At rest `#5f5f5f` = 6.39:1. | Score noise and potential real low-contrast during animation. | Make decorative cube faces non-text (pseudo-element/gradient) or increase opacity. Ensure intro text ends at full opacity before audit; avoid opacity fades on body copy. |
| **P-12** | **Low** | No `fetchpriority=high` on the LCP preview image. | `lcp-discovery-insight` on `/works/helx`: `priorityHinted=false`; image is discoverable and eager. | Minor LCP delay on detail pages; network load time was only 32 ms here, so lower priority than P-01/P-04. | Add `fetchpriority="high"` to the work/project hero preview `<img>`, with `loading="eager"` and `decoding="async"`. |
| **P-13** | **Info** | `www` is not proxied by Cloudflare; only apex is. | `www` CNAME -> `cname.vercel-dns.com`; response `server: Vercel`, no `cf-*`. Apex returns 308 with `server: cloudflare`, `cf-ray`, `cf-cache-status: DYNAMIC`. | Cloudflare cache/WAF/rules do not apply to the actual site; Vercel edge is the CDN. Not a CWV defect. | If Cloudflare proxy is intended, orange-cloud `www` and validate against Vercel; otherwise document that Cloudflare is DNS/apex only. |
| **P-14** | **Info** | React integration is dead weight in the build. | `astro.config.mjs:5,8`; `_astro/client.2n-DNJQV.js` 220,230 B raw / 58,581 B br; 0 requests on all sampled pages; no `.tsx/.jsx` in `src`. | No runtime CWV impact; larger deploy and unnecessary dependency surface. | Remove `@astrojs/react`, `react`, `react-dom`, and types if no React components are planned; rebuild and verify `client.*.js` disappears. |

---

## 10. Top 8 fixes ranked by CWV impact / effort

### 1. Remove the PageLoader gate and add a fail-safe (High impact, S effort)

**Code:** `src/layouts/Layout.astro:422-480`, `src/components/PageLoader.astro`, `src/styles/global.css:62-66`.

- Do not hide `#page-content` before first paint. Let the hero render immediately; if an intro is required, fade a small overlay that never covers text for more than ~300 ms.
- Delete `waitForWindowLoad()` and the 4,500 ms race. The intro currently waits for every eager image and the font before revealing the page.
- Add a fail-safe outside the module graph: inline `<script>setTimeout(() => document.documentElement.classList.add('intro-timeout'), 3000)</script>` and CSS `html.intro-timeout #page-loader { display:none }`; add `<noscript>` with the same rule.
- Do not set `body.style.overflow='hidden'` until the loader is confirmed running.

**Measured expectation:** local first content 2.68-2.74 s -> 0.05-0.07 s; Helx mobile LCP 3.1 s -> 1.5 s and TBT 70 -> 0 ms (measured with reduced motion); `/` TBT 50 -> 0 ms. This is the largest single UX/CWV win.

### 2. Build a real responsive image pipeline (High impact, M effort)

**Code:** `src/pages/works/[id].astro:93-99,115-118`, `src/pages/experience/[id]/[project].astro:91-99,148-156`, `src/pages/experience/[id].astro:64-72`, `WorkExperience.astro:43-50`, `CvSection.astro:50-58`.

- Move screenshot sources from `public/images` to `src/assets` and use `Picture`:

```astro
---
import { Picture } from 'astro:assets';
import helxPreview from '../assets/helx-preview.png';
---
<Picture
  src={helxPreview}
  formats={['avif', 'webp']}
  widths={[480, 800, 1200]}
  sizes="(min-width: 768px) 900px, 100vw"
  alt="Helx preview"
  loading="eager"
  fetchpriority="high"
/>
```

- Apply the same to galleries with `loading="lazy"`, `widths={[480, 800, 1200, 1600]}`, and `sizes` matching the column layout.
- Use the real intrinsic `width`/`height` (or a matching `aspect-ratio` wrapper) on every image.
- Re-export the low-resolution previews (`parleyai` 142x142, `webkreatif` 280x280) at proper resolution before compressing.

**Measured expectation:** Helx workflow 254.8 -> 25-44 KB; Helx preview 44.4 -> 6-11 KB; MCU project images 3.70 MB -> ~0.7-1.0 MB; Mantera 2.61 MB -> well under 1 MB. Mobile Helx page 417 -> ~180-200 KiB. Eliminates the below-fold CLS risk.

### 3. Stop eager-loading hidden cursor previews (High impact, S effort)

**Code:** `src/components/WorkCursor.astro:10-15`, `src/components/ExperienceCursor.astro:14-19`, `src/components/WorkList.astro:99-102`, `src/components/ExperienceCursor.astro:95-115`.

- Render `<img data-src={image} alt="" width="384" height="187">` with no `src`.
- On first hover, set `img.src`; use a 384 px WebP/AVIF thumbnail, not the 1920x934 original.
- Add `decoding="async"`; do not preload the hidden image.

**Measured expectation:** `/` and `/works` 90.8 KB -> ~2-4 KB until hover; Diviza experience 171.5 -> ~16-30 KB. Page weight drops 31-52% on those routes.

### 4. Fix static asset caching (Medium impact, S effort)

**Code:** `vercel.json` (add headers), or hash asset names at build time.

```json
{
  "headers": [
    { "source": "/fonts/(.*)", "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }] },
    { "source": "/images/(.*)", "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }] }
  ]
}
```

- Use immutable only for content-addressed image names; for mutable screenshots use `public, max-age=604800, stale-while-revalidate=86400`.
- Keep HTML at `max-age=0, must-revalidate` and `_astro` immutable.

**Measured expectation:** no first-visit CWV change; removes revalidation of the 45 KB font and 90-300 KB image sets on every repeat navigation. Improves repeat-visit TTFB/bandwidth.

### 5. Defer or skip ScrollSmoother/ScrollTrigger on touch and reduced motion (Medium impact, M effort)

**Code:** `src/layouts/Layout.astro:90-100,151-166`, `src/lib/cursorText.ts`, `Hero.astro`, `index.astro`.

- Gate the ScrollSmoother/ScrollTrigger imports rather than only the behavior:

```ts
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if (!reduceMotion && finePointer) {
  const { ScrollSmoother } = await import('gsap/ScrollSmoother');
  // create smoother
}
```

- Skip ScrollSmoother entirely on touch; keep native scrolling.
- Load ScrollTrigger only for sections that use scroll effects, not on every page.
- Consider reducing cursorText's DOM wrapping to elements that actually need magnetic text rather than every word in every paragraph.

**Measured expectation:** remove ~18-28 KB transfer and ScrollSmoother initialization from mobile; fewer 100-156 ms long tasks; TBT/INP headroom. Desktop behavior can remain unchanged.

### 6. Reduce render-blocking CSS (Medium impact, M effort)

**Code:** `src/styles/global.css`, `src/layouts/Layout.astro:19-29`.

- Extract a 3-5 KB critical subset (loader/header/hero/shell) and inline it in `<head>`.
- Load the remaining Tailwind output asynchronously or split per-route. Do not inline the full 43,718 B CSS because it would be re-downloaded on every navigation and hurt caching.

**Measured expectation:** FCP -100-150 ms on mobile; remove the 150 ms Lighthouse render-blocking estimate. Combined with P-01 this can move mobile FCP below 0.8 s.

### 7. Remove dead React integration (Low CWV impact, S effort)

**Code:** `astro.config.mjs:5,8`, `package.json` dependencies.

- Remove `@astrojs/react`, `react`, `react-dom`, `@types/react`, `@types/react-dom`.
- Rebuild; confirm `client.2n-DNJQV.js` (220,230 B) is gone.

**Measured expectation:** no runtime CWV change (0 requests today), but 220 KB less build output and one less integration/hydration path.

### 8. Fix semantic/accessibility details (Low impact, S effort)

**Code:** `src/pages/works.astro:22`, `src/components/SiteHeader.astro:10-13`, `src/components/WorkCursor.astro:10-15`.

- `works.astro`: `<h2>` -> `<h1>` for "All works".
- Wordmark: use `aria-label="©StevanVincent, home"` or make the visible text "Stevan Vincent".
- Add width/height to WorkCursor; remove the `unsized-images` failure.
- If the contrast audit noise matters, stop fading text through low-opacity colors during the intro and replace decorative cube text with non-text styling.

**Measured expectation:** `/works` gains a proper H1; a11y 95/96 -> 100 on the affected pages; no CWV regression.

---

## 11. Limitations

1. **No field data.** The keyless PSI API returned 429 daily-quota exhaustion on the first request. No CrUX/RUM/INP field data exists in this audit. Do not present these lab scores as field Core Web Vitals.
2. **Lab, not real devices.** Lighthouse 12.8.2 / Chrome 158 mobile emulation and simulated throttling, one run per URL. Run-to-run variance is real; the 92 Helx score and 3.1 s LCP are consistent with the phase breakdown but are not a distribution.
3. **Network location.** Live curl requests originated in Jakarta and hit Vercel's Singapore edge (`sin1`). TTFB 0.07-0.09 s is warm edge latency, not a global field TTFB.
4. **Local loader timing is unthrottled.** Playwright against `127.0.0.1:4411` measured `page:intro-done` at 2.68-2.74 s. Local LCP reported 44-104 ms because Chrome recorded the entry before the JS hid the content; that discrepancy is itself a finding, not a contradiction.
5. **PSI fallback scope.** Lighthouse ran against the live site, so results include Vercel/Cloudflare/network behavior; resource sizes were cross-checked against the fresh `/tmp` build and curl. The live CSS hash differs from the fresh build by 21 bytes (`SiteFooter.DR5yDqV8.css` 43,718 vs fresh `CONKgwXx.css` 43,739), suggesting the live deploy is very slightly behind current source. Metrics are from live; build sizes are from current source.
6. **No INP measurement.** TBT and long tasks are proxies. The cursorText/ScrollSmoother INP risk is qualitative plus task timing, not a field INP distribution.
7. **No WebPageTest / multi-region / throttled device matrix.** Mobile and desktop only; no slow 3G, no low-end Android device, no repeat-visit cache simulation.
8. **Read-only build workaround.** The first direct `astro build --outDir /tmp/...` failed with `EXDEV` because Astro renames prerender output across filesystems. The successful build used a `/tmp` cwd plus a temporary cache dir; `dist/` and tracked repo files were not modified.

---

## 12. Evidence index

- Build: `/tmp/seo-audit/build-perf/` (14 pages, 91 files)
- Lighthouse JSON: `/tmp/seo-audit/lh-home-{mobile,desktop}.json`, `lh-works-*`, `lh-helx-*`, `lh-diviza-*`, plus `lh-*-reduced.json`
- PSI 429: `/tmp/seo-audit/psi/home-mobile.json`
- Live HTML: `/tmp/seo-audit/live-index.html`
- Loader/DOM measurement: `/tmp/seo-audit/measure.mjs`
- JS-failure reproduction: `/tmp/seo-audit/noscript.mjs`
- ScrollSmoother mobile/desktop check: `/tmp/seo-audit/smoother.mjs`
- Image conversions: `/tmp/seo-audit/imgtest/`
- Curl header/caching checks: commands and outputs recorded in sections 3.1-3.3
