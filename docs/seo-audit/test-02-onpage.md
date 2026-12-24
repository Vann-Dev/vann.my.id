# On-page, Social Metadata & E-E-A-T Audit — test-02

**Target:** live production, https://www.vann.my.id (apex `vann.my.id` → `308` → `https://www.vann.my.id/`)  
**Repo:** `/home/vann/Projects/vannmyid`, branch `next` (read-only; used only for file:line corroboration)  
**Audit date:** 2026-12-25 (Asia/Jakarta) · **Routes:** 14/14 returned HTTP 200 · **Renderer:** headless Chromium 160 (Playwright 1.62.1), viewport 1440×900, default motion  
**Method:** live HTML via `curl`; JS-disabled static DOM and JS-enabled pre-scroll/post-scroll DOM via Playwright; visible text = text nodes with `display/visibility` visible and cumulative `opacity ≥ 0.05`, `<footer>` excluded, after full scroll unless stated. No build. No other audit reports read or reused.

## Verdict

**3 PASS / 6 FAIL** on the nine explicit pass criteria. The two most material problems are (1) every work title shown on `/` (3 titles) and `/works` (7 titles) is rendered at **0–5% opacity** at rest (≈1.1:1 contrast, effectively invisible), and (2) **no route has a canonical tag or any Open Graph/Twitter tag** (0/11 required social tags on all 14 routes).

## Summary: pass criteria

| # | Check | Expected | Actual | Verdict | Severity |
|---|---|---|---|---|---|
| 1 | Metadata inventory | Unique title 15–65 chars; unique description 70–165 chars on all 14 routes | 14/14 unique titles and 14/14 unique descriptions, but 3 titles exceed 65 chars: 88, 92, 70. Descriptions 77–153 chars | **FAIL** | High |
| 2 | H1 | Exactly one visible, clean H1 per route | 13/14 have one clean visible H1; `/works` has **zero H1** (only `<h2>All works</h2>`). Home H1 is clean visually (“Stevan Vincent”) but its DOM textContent is doubled and its accessible name comes from `aria-label` | **FAIL** | High |
| 3 | Rendered text vs raw HTML | Main rendered text ≥80% of raw-HTML text without user scroll | 5 routes render only **34–52%** of static text before scroll: home 36%, Diviza 34%, MCU 46%, Pertamina 52%, Mantera 37%. All reach 100% after scroll; no content is missing from the DOM | **FAIL** | High |
| 4 | Repeated project titles | No project title more than twice in visible text | 0–2 readable occurrences per page. However `/` and `/works` carry **5 DOM copies** of every work title (1 base at `opacity:0` + 4 cube faces at `0.05`), all effectively invisible | **PASS** (stacked duplicates flagged) | Medium |
| 5 | Social metadata | Absolute self-canonical + og:title/description/url/image + twitter:card on every route | **0/11 required tags on all 14 routes**: no canonical, no `og:*`, no `twitter:*`. Source contains zero OG/Twitter/canonical code | **FAIL** | High |
| 6 | Social image | og:image absolute, reachable, ≥1200×630 | No `og:image` on any route; `public/` contains no social-card image at all | **FAIL** | High |
| 7 | Images | No content image missing alt or using only generic alt; no logo stretched >2× natural width | 52 images, 0 missing `alt`; **27 generic alts** (“… preview”, “… detail 1”); **3 images upscaled >2×**: 142×142 → 1363×851 (9.6×), 280×280 → 1363×851 (4.9×), 270×478 → 667×1180 (2.47×) | **FAIL** | High |
| 8 | Home E-E-A-T | Full name, role, location, contact and external profiles in visible text | All present: “Stevan Vincent”, “Front-End and Full-Stack Developer”, “BSD, Tangerang Selatan”, `me@vann.my.id`, LinkedIn `/in/stevanvincent`, GitHub `@Vann-Dev`, CV `cv.vann.my.id` | **PASS** | — |
| 9 | Internal reachability | Key routes reachable within 2 clicks from home | All 14 routes ≤2 clicks; no orphans. Depth 0: `/`; depth 1: `/works`, 3 works, 2 experiences; depth 2: 4 works, 3 projects | **PASS** | — |

Supporting checks (not part of the nine gates): heading hierarchy/landmarks **FAIL** (`/works` no H1; `<footer>` nested inside `<main>` on all 14); content depth **FAIL** (case studies 77–107 words, no explicit problem/impact structure); internal-link anchor quality **WARN** (experience/connect anchors have no text, only `aria-label`).

## 1. Per-route metadata inventory

| Route | Title (chars) | Description chars | Visible H1 | Words* | Canonical | OG / Twitter | Title/desc verdict |
|---|---|---|---|---|---|---|---|
| `/` | Stevan Vincent — Full-Stack Developer & AI Engineer (51) | 96 | Stevan Vincent | 168 | MISSING | 0 / 0 | OK |
| `/works` | Works — Stevan Vincent (22) | 97 | — (none) | 3 | MISSING | 0 / 0 | OK |
| `/works/gachastore` | GachaStore — Works — Stevan Vincent (35) | 97 | GachaStore | 96 | MISSING | 0 / 0 | OK |
| `/works/helx` | Helx — Works — Stevan Vincent (29) | 85 | Helx | 80 | MISSING | 0 / 0 | OK |
| `/works/miru` | Miru — Works — Stevan Vincent (29) | 88 | Miru | 77 | MISSING | 0 / 0 | OK |
| `/works/overtunes` | Overtunes — Works — Stevan Vincent (34) | 94 | Overtunes | 77 | MISSING | 0 / 0 | OK |
| `/works/parleyai` | ParleyAi — Works — Stevan Vincent (33) | 84 | ParleyAi | 91 | MISSING | 0 / 0 | OK |
| `/works/snapldr` | Snapldr — Works — Stevan Vincent (32) | 84 | Snapldr | 96 | MISSING | 0 / 0 | OK |
| `/works/webkreatif` | WebKreatif — Works — Stevan Vincent (35) | 77 | WebKreatif | 84 | MISSING | 0 / 0 | OK |
| `/experience/pt-diviza-global-sinergi` | Frontend Developer (Part-time) at PT Diviza Global Sinergi — Experience — Stevan Vincent (88) | 147 | Frontend Developer (Part-time) | 157 | MISSING | 0 / 0 | TITLE TOO LONG |
| `/experience/freelance-frontend-developer` | Freelance Frontend Developer at PT Mantera Murni Internasional — Experience — Stevan Vincent (92) | 153 | Freelance Frontend Developer | 140 | MISSING | 0 / 0 | TITLE TOO LONG |
| `/experience/pt-diviza-global-sinergi/mcu-platform` | MCU Platform — PT Diviza Global Sinergi — Stevan Vincent (56) | 110 | MCU Platform | 107 | MISSING | 0 / 0 | OK |
| `/experience/pt-diviza-global-sinergi/pertamina-marine-solutions` | Pertamina Marine Solutions — PT Diviza Global Sinergi — Stevan Vincent (70) | 83 | Pertamina Marine Solutions | 93 | MISSING | 0 / 0 | TITLE TOO LONG |
| `/experience/freelance-frontend-developer/mantera-murni` | Mantera Murni — PT Mantera Murni Internasional — Stevan Vincent (63) | 90 | Mantera Murni | 101 | MISSING | 0 / 0 | OK |

\* Words = visible `main` text after full scroll, `<footer>` excluded, opacity ≥0.05. `/works` = 3 readable words; its `innerText` contains 51 words because the 7 titles are repeated 5× at 0–5% opacity. Totals: 14/14 unique titles, 14/14 unique descriptions; descriptions all within 70–165 (max 153).

Longest titles (truncation risk):

- `/experience/pt-diviza-global-sinergi` — 88 chars: `Frontend Developer (Part-time) at PT Diviza Global Sinergi — Experience — Stevan Vincent`
- `/experience/freelance-frontend-developer` — 92 chars: `Freelance Frontend Developer at PT Mantera Murni Internasional — Experience — Stevan Vincent`
- `/experience/pt-diviza-global-sinergi/pertamina-marine-solutions` — 70 chars: `Pertamina Marine Solutions — PT Diviza Global Sinergi — Stevan Vincent`

All 14 descriptions are unique and 77–153 chars, so they should not be truncated. No description is too short.

## 2. Social metadata

Required: `link rel=canonical`, `og:title`, `og:description`, `og:type`, `og:url`, `og:image`, `og:site_name`, `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`.

**Result: 0 of 11 present on every one of the 14 routes.**

Evidence:

```text
$ grep -c 'rel="canonical"' raw/*.html
raw/home.html:0 … raw/__works__webkreatif.html:0   (all 14 files = 0)
$ grep -c 'property="og:"' raw/*.html
0   (all 14 files)
$ grep -c 'name="twitter:"' raw/*.html
0   (all 14 files)
$ grep -rn 'og:\|twitter:\|rel="canonical"' src
(no matches; og-src-count: 0)
```

`src/layouts/Layout.astro:18–31` emits only charset, viewport, generator, description, theme-color, icons, font preload, `<title>` and `<ClientRouter>`. There is no canonical and no social head block anywhere in `src/`. `public/` has no OG/banner/social image (`find public -iname '*og*' -o -iname '*social*' -o -iname '*banner*'` → empty), so og:image resolution/reachability cannot be satisfied. A 1200×630 (or 1.91:1) card has to be created.

## 3. Heading structure and landmarks

| Route | H1 count / text | DOM heading sequence | header / nav / main / footer | Notes |
|---|---|---|---|---|
| `/` | 1 / Stevan Vincent | h1,h2,h2,h3,h3,h2,h2 | 1/2/1/1 | H1 visible text clean; textContent doubled (`SStteevvaannVViinncceenntt`); visible letters are `aria-hidden`, name from `aria-label` |
| `/works` | 0 / — | h2 | 1/2/1/1 | **NO H1**; page starts at h2 |
| `/works/gachastore` | 1 / GachaStore | h1,h2,h2 | 2/3/1/1 |  |
| `/works/helx` | 1 / Helx | h1,h2,h2,h2 | 2/3/1/1 |  |
| `/works/miru` | 1 / Miru | h1,h2,h2,h2 | 2/3/1/1 |  |
| `/works/overtunes` | 1 / Overtunes | h1,h2,h2,h2 | 2/3/1/1 |  |
| `/works/parleyai` | 1 / ParleyAi | h1,h2,h2,h2 | 2/3/1/1 |  |
| `/works/snapldr` | 1 / Snapldr | h1,h2,h2,h2 | 2/3/1/1 |  |
| `/works/webkreatif` | 1 / WebKreatif | h1,h2,h2,h2 | 2/3/1/1 |  |
| `/experience/pt-diviza-global-sinergi` | 1 / Frontend Developer (Part-time) | h1,h2,h2,h3,h3 | 2/3/1/1 | landmark “header” count includes article header + global header |
| `/experience/freelance-frontend-developer` | 1 / Freelance Frontend Developer | h1,h2,h2,h3 | 2/3/1/1 | landmark “header” count includes article header + global header |
| `/experience/pt-diviza-global-sinergi/mcu-platform` | 1 / MCU Platform | h1,h2,h2 | 2/3/1/1 | project page |
| `/experience/pt-diviza-global-sinergi/pertamina-marine-solutions` | 1 / Pertamina Marine Solutions | h1,h2 | 2/3/1/1 | project page |
| `/experience/freelance-frontend-developer/mantera-murni` | 1 / Mantera Murni | h1,h2,h2,h2 | 2/2/1/1 | project page |

Findings:

- `/works` has **no H1**. `src/pages/works.astro:19–22` renders `<main data-page="works">` with `<h2 class="works-title">All works</h2>`. This breaks the “exactly one H1” and “no skipped levels” requirements (document begins at h2).
- All other 13 routes have exactly one H1 and no skipped levels: home `h1 → h2 → h3`; work pages `h1 → h2`; experience pages `h1 → h2 → h3`; project pages `h1 → h2`.
- Home H1 (`src/components/Hero.astro:27–29`) is visually “Stevan Vincent” and reads correctly, but every letter is split into two copies (base + hidden glitch layer), so `textContent` is `SStteevvaannVViinncceenntt` (26 chars vs 13 visible). The visible word spans are `aria-hidden="true"`; the accessible name comes solely from `aria-label="Stevan Vincent"`. This is a fragile/duplicated H1 even though rendered sighted text is clean.
- Landmarks exist on every route, but `<footer>` is nested **inside `<main>`** on all 14 routes (e.g. `src/pages/index.astro:24,68–69`; `src/pages/works.astro:19,36`). A footer scoped to `main` is not a page-level `contentinfo` landmark, so search/accessibility tooling may report “no footer landmark”. Detail pages also have two `<header>` elements (global + article header); that is valid HTML but produces two header landmarks in audits.

## 4. Rendered vs raw text (GSAP loss)

| Route | Static raw words* | No-scroll visible | % | After full scroll | % | Hidden at load | Verdict |
|---|---|---|---|---|---|---|---|
| `/` | 168 | 60 | 36% | 168 | 100% | Experience, CV and Connect copy (plus approach chars) at `autoAlpha:0`/opacity .05 | FAIL (no-scroll) |
| `/works` | 3 | 3 | 100% | 3 | 100% | No JS hiding; titles are hidden by CSS opacity, not JS | PASS on %, but only 3 readable words |
| `/works/gachastore` | 96 | 96 | 100% | 96 | 100% | none (text sections are not scroll-hidden) | PASS |
| `/works/helx` | 80 | 80 | 100% | 80 | 100% | none (text sections are not scroll-hidden) | PASS |
| `/works/miru` | 77 | 77 | 100% | 77 | 100% | none (text sections are not scroll-hidden) | PASS |
| `/works/overtunes` | 77 | 77 | 100% | 77 | 100% | none (text sections are not scroll-hidden) | PASS |
| `/works/parleyai` | 91 | 91 | 100% | 91 | 100% | none (text sections are not scroll-hidden) | PASS |
| `/works/snapldr` | 96 | 96 | 100% | 96 | 100% | none (text sections are not scroll-hidden) | PASS |
| `/works/webkreatif` | 84 | 84 | 100% | 84 | 100% | none (text sections are not scroll-hidden) | PASS |
| `/experience/pt-diviza-global-sinergi` | 157 | 53 | 34% | 157 | 100% | [Overview] and [Selected work] sections: opacity 0, visibility hidden | FAIL (no-scroll) |
| `/experience/freelance-frontend-developer` | 140 | 125 | 89% | 140 | 100% | [Selected work] section: hidden (Overview is above trigger) | PASS |
| `/experience/pt-diviza-global-sinergi/mcu-platform` | 107 | 49 | 46% | 107 | 100% | [Overview] and [Frames]: opacity 0, visibility hidden | FAIL (no-scroll) |
| `/experience/pt-diviza-global-sinergi/pertamina-marine-solutions` | 93 | 48 | 52% | 93 | 100% | [Overview]: opacity 0, visibility hidden | FAIL (no-scroll) |
| `/experience/freelance-frontend-developer/mantera-murni` | 101 | 37 | 37% | 101 | 100% | [Overview], [Frames], [Links]: opacity 0, visibility hidden | FAIL (no-scroll) |

\* Static raw words = same page loaded with **JavaScript disabled** and CSS applied, footer excluded; this isolates JS-induced loss. No JS-hidden route loses content permanently: after scrolling, rendered text returns to 100% of static. The `/works` CSS-hidden titles are the exception: they are never revealed by scroll; see section 6. The failures are initial-render visibility, not DOM removal.

Runtime evidence (Playwright, 1440×900, default motion):

- `/experience/pt-diviza-global-sinergi`: pre-scroll `h2 [Overview]` at `opacity:0; visibility:hidden`; pre 53 words vs 157 static (34%). After scroll: 157/157.
- `/experience/pt-diviza-global-sinergi/mcu-platform`: `[Overview]` and `[Frames]` at `opacity:0`; 49/107 (46%) pre; 107/107 post.
- `/experience/…/pertamina-marine-solutions`: 48/93 (52%) pre; 93/93 post.
- `/experience/freelance-frontend-developer/mantera-murni`: `[Overview]`, `[Frames]`, `[Links]` at `opacity:0`; 37/101 (37%) pre; 101/101 post.
- `/`: 60/168 (36%) pre; 168/168 post. The pinned approach statement ships all 145 characters at `opacity:0.05` until scroll (measured `ops:["0.05"]` at load), and the WorkList titles are 0/0.05 as described below. The 60-word pre-scroll count *includes* the 26-word approach statement at 5% opacity, so the comfortably readable pre-scroll text is only ~34 words.
- `/experience/freelance-frontend-developer` is the only detail page that passes at load: 125/140 = 89%.

Source cause: `src/pages/experience/[id].astro:253–271` and `src/pages/experience/[id]/[project].astro:260–274` use `gsap.from(..., { autoAlpha: 0, scrollTrigger: { start: 'top 88%', once: true } })`. `gsap.from` immediate-renders the hidden state, so everything below the trigger is `visibility:hidden` until scrolled. `prefers-reduced-motion` sets `autoAlpha:1` for these targets, so reduced-motion users are unaffected; default users and a non-scrolling crawler viewport are affected.

## 5. Content depth and case studies

| Route | Words* | Role | Stack | Date | Problem → Approach → Impact | Quantified outcome on page |
|---|---|---|---|---|---|---|
| `/works/gachastore` | 96 | ✓ Independent full-stack | ✓ 5 items | 2026 | Partial (marketplace context → vendor/webhook/scrape → retry fallback) | 7,200 transactions; 97% success |
| `/works/helx` | 80 | ✓ Independent full-stack | ✓ 5 items | 2026 | Partial (Heroku-style platform → Docker/Traefik/Portainer → under-a-minute deploy) | 30+ apps; <1 min deploy |
| `/works/miru` | 77 | ✓ Independent design/dev | ✓ 4 items | 2024 | Partial (anime app → browsing UI → released) | 1,000+ downloads |
| `/works/overtunes` | 77 | ✓ Independent design/dev | ✓ 3 items | 2024 | Partial (Discord bot → streaming/queues → growth) | 6,000+ servers; 14,000 users |
| `/works/parleyai` | 91 | ✓ Independent AI/full-stack | ✓ 5 items | 2026 | Partial (negotiation agent → constraint logic → simulation) | 40 simulations |
| `/works/snapldr` | 96 | ✓ Independent full-stack | ✓ 5 items | 2026 | Partial (remote booth → WebRTC/image service → 3–5 s output) | 3–5 s composition |
| `/works/webkreatif` | 84 | ✓ Independent full-stack | ✓ 6 items | 2025 | Partial (WP hosting → Docker provisioning → under-two-minute site) | <2 min provision |
| `/experience/pt-diviza-global-sinergi/mcu-platform` | 107 | ✓ Frontend development | ✓ 4 items | 2026 | Partial (manual coordination → React/API/Excel → automation) | No page-level metric (7,000 users only on parent) |
| `/experience/pt-diviza-global-sinergi/pertamina-marine-solutions` | 93 | ✓ Frontend development | ✓ 4 items | 2026 | Partial (4 workforce apps → Chakra modules/Context migration → reuse) | 7,000+ people |
| `/experience/freelance-frontend-developer/mantera-murni` | 101 | ✓ Frontend development | ✓ 3 items | 2025 | Partial (catalogue need → Laravel/Filament CRUD → self-service) | 10,000+ visitors/month |

\* Post-scroll visible words, footer excluded. Experience index pages: 157 words (Diviza) and 140 (Mantera) with role, company, period, location, focus, overview and selected work.

Depth findings:

- **All 10 case studies are thin: 77–107 words.** None reaches 150 words of project copy. They are concise and outcome-oriented, but there is no explicit “Problem / Approach / Impact” section, no client quote or testimonial, and no month-level dates (year only).
- Role, stack and year are present on every work/project page; experience index pages add company, period and location. This part is consistent.
- `/works` has **3 words of readable text**: “All works”, “Back home”, year/`ARCHIVED` labels. The 7 project names are not readable at rest. `innerText` counts 51 words only because each name exists 5× at 0–5% opacity. This is the thinnest and most damaged page in the set.
- Home is 168 words including the hero, one-sentence bio, two experience summaries, CV block and Connect block. It is a single-page portfolio, but the bio is one sentence and there is no credentials/education/testimonial content.

## 6. Duplicate text and near-invisible text

| Page | Title | Readable occurrences | DOM copies | Evidence |
|---|---|---|---|---|
| `/` (Selected works) | GachaStore, Snapldr, Helx | 0 | 5 each | Base span `opacity-0`; 4 cube faces `opacity-5`/GSAP `0.05`; screenshot `/tmp/seo-audit/work/home-work.png` |
| `/works` | all 7 titles | 0 | 5 each | Same `WorkList.astro:28,36,168`; screenshot `/tmp/seo-audit/work/works-top.png` |
| `/works/gachastore` | GachaStore | 2 | 2 | H1 + “Next work” nav |
| `/works/helx`, `/works/miru`, `/works/overtunes`, `/works/parleyai`, `/works/snapldr`, `/works/webkreatif` | own title | 2 | 2 | H1 + next-work nav |
| `/experience/freelance-frontend-developer` | Mantera Murni | 2 standalone + 4 inside “PT Mantera Murni Internasional” | 6 substring hits | Project row + overview prose; company-name mentions inflate naive substring counts |
| `/experience/…/mantera-murni` | Mantera Murni | 2 standalone + 2 inside company name | 4 substring hits | H1 + “Mantera Murni needed a company site…” |
| `/` (H1) | Stevan Vincent | 1 | 2 per-character layers | `innerText` “Stevan Vincent”; `textContent` “SStteevvaannVViinncceenntt” |

The strict “more than twice in visible text” rule is not violated anywhere (0–2 readable). But the implementation relies on stacked decorative layers: `/` and `/works` each render every work title **five times** in the DOM. The four cube faces sit at `opacity:0.05` (text colour `rgb(16,16,16)` over white ≈ **1.1:1** contrast); the base copy is `opacity:0`. Hover sets faces to `opacity:1`; `prefers-reduced-motion` also sets faces to `1`. Anyone with default motion sees near-invisible titles until hover, which is a critical content/UX failure even though the duplicate-count gate technically passes.

The approach statement is also duplicated intentionally: a visible per-character layer (`aria-hidden`, opacity 0.05 at rest) plus an `.sr-only` copy. That is acceptable for screen readers but should not be the only readable copy of the bio before scroll.

## 7. Images

| Route | Images | Missing alt | Empty alt (decorative) | Generic alt | >2× upscale | Notes |
|---|---|---|---|---|---|---|
| `/` | 18 | 0 | 17 | 0 | 0 | 1 img without decoding; 1 img without width/height attrs |
| `/works` | 1 | 0 | 1 | 0 | 0 | 1 img without decoding; 1 img without width/height attrs |
| `/works/gachastore` | 3 | 0 | 0 | 3 | 0 | 3 img without decoding |
| `/works/helx` | 2 | 0 | 0 | 2 | 0 | 2 img without decoding |
| `/works/miru` | 2 | 0 | 0 | 2 | 0 | 2 img without decoding |
| `/works/overtunes` | 2 | 0 | 0 | 2 | 0 | 2 img without decoding |
| `/works/parleyai` | 2 | 0 | 0 | 2 | 1 | upscale: parleyai-preview.png; 2 img without decoding |
| `/works/snapldr` | 4 | 0 | 0 | 4 | 0 | 4 img without decoding |
| `/works/webkreatif` | 2 | 0 | 0 | 2 | 1 | upscale: webkreatif-preview.png; 2 img without decoding |
| `/experience/pt-diviza-global-sinergi` | 2 | 0 | 2 | 0 | 0 | 1 img without decoding; 1 img without width/height attrs |
| `/experience/freelance-frontend-developer` | 2 | 0 | 2 | 0 | 0 | 1 img without decoding; 1 img without width/height attrs |
| `/experience/pt-diviza-global-sinergi/mcu-platform` | 6 | 0 | 1 | 5 | 1 | upscale: diviza-mcu-1.png |
| `/experience/pt-diviza-global-sinergi/pertamina-marine-solutions` | 2 | 0 | 1 | 1 | 0 | — |
| `/experience/freelance-frontend-developer/mantera-murni` | 4 | 0 | 0 | 4 | 0 | — |
| **Total** | **52** | **0** | **24** | **27** | **3** | — |

Distortion/attribute details:

| File | Natural | Displayed (CSS px) | Factor | Declared width×height | alt | Problem |
|---|---|---|---|---|---|---|
| `parleyai-preview.png` | 142×142 | 1363.1×851.2 | **9.6×** | 1600×900 | “ParleyAi preview” | 142 px logo blown up to a full-width 16:10 preview; square image is also cropped by `object-cover` |
| `webkreatif-preview.png` | 280×280 | 1363.1×851.2 | **4.9×** | 1600×900 | “WebKreatif preview” | 280 px logo used as full-width preview; square crop |
| `diviza-mcu-1.png` | 270×478 | 666.6×1180.1 | **2.47×** | 1400×1000 | “MCU Platform detail 1” | Portrait image, declared as landscape 1400×1000; large CLS/aspect error |
| `helx-preview.png` | 1200×600 | 1363.1×851.2 | 1.14× | 1600×900 | “Helx preview” | 2:1 asset in 16:10 frame; declared 16:9; `object-cover` crops the sides |
| `miru-preview.png`, `overtunes-preview.png` | 1200×600 | 1363.1×851.2 | 1.14× | 1600×900 | “... preview” | Same 2:1 → 16:10 crop |
| `gachastore-dashboard.png` | 1920×934 | 1363.1×851.2 | 0.71× | 1600×900 | “GachaStore preview” | Declared ratio/height do not match intrinsic 1920×934 |

- **0 content-bearing images lack `alt`.** The 24 empty alts are decorative stack icons, company logos adjacent to the company name, WorkCursor previews, and next-project thumbnails adjacent to text — acceptable as decorative.
- **27 generic alts** on the 10 case-study pages: every project preview is `"<Title> preview"` and every gallery/frame is `"<Title> detail"` or `"<Title> detail N"`. These describe position, not content. Examples: `GachaStore detail` ×2, `Snapldr detail` ×3, `MCU Platform detail 1..4`.
- Work-detail galleries use `alt={`${title} detail`}` and omit `decoding="async"` (`src/pages/works/[id].astro:117`); project galleries use `alt={`${project.title} detail ${index + 1}`}` (`src/pages/experience/[id]/[project].astro`).
- `WorkCursor`’s preview image has no width/height/loading/decoding attributes (4 pages), but it is decorative and hidden at rest.

## 8. Internal linking

Link graph derived from server-rendered `href`s (hash links resolved to their page):

- **Depth 0:** `/`
- **Depth 1:** `/works`; `/works/gachastore`; `/works/snapldr`; `/works/helx`; `/experience/pt-diviza-global-sinergi`; `/experience/freelance-frontend-developer`
- **Depth 2:** `/works/miru`; `/works/overtunes`; `/works/parleyai`; `/works/webkreatif`; `/experience/pt-diviza-global-sinergi/mcu-platform`; `/experience/pt-diviza-global-sinergi/pertamina-marine-solutions`; `/experience/freelance-frontend-developer/mantera-murni`
- **Orphans:** none. Every route has ≥1 inbound link; minimum is 1 (`mantera-murni`). **Max click depth = 2 → PASS.**

Anchor-text quality:

- Work rows: the `<a>` contains the year + title + arrow, but because of the 4 decorative faces the raw `innerText` is `"2026 GachaStore GachaStore GachaStore GachaStore GachaStore →"`. Accessible name should collapse to `"2026 GachaStore"` (`aria-hidden` faces), but the visible text is unreadable at rest.
- Experience rows and Connect rows use an absolutely positioned **empty** `<a>` overlay with `aria-label` (e.g. `View experience: Frontend Developer (Part-time) at PT Diviza Global Sinergi`; `LinkedIn: /in/stevanvincent`). The visible labels are sibling `div`s, not link text. Search engines can read `aria-label`, but classic anchor-text extraction gets nothing — a WARN for internal-link quality.
- Work pages link back to `/works` and forward to the next work; project pages link back to the experience and forward to the next project; experience pages expose both projects. No dead ends except the last item’s “next” omission (expected).

## 9. E-E-A-T

| Signal | Status | Evidence / gap |
|---|---|---|
| Visible full name | ✓ | Home H1 `Stevan Vincent`; wordmark `©StevanVincent` (`SiteHeader.astro`). Body says “my name is Stevan” only. |
| Role | ✓ | Hero: “Front-End and Full-Stack Developer based in Indonesia”; experience roles incl. “Frontend Developer (Part-time)”. |
| Location | ✓ | Hero and footer: “BSD, Tangerang Selatan”; experience locations Jakarta/Tangerang. |
| Bio / about | WARN | One sentence: “Hello, my name is Stevan. I design and build calm, thoughtful interfaces…” — rendered at `opacity:0.05` until scroll; sr-only duplicate exists. No longer about narrative. |
| Contact | ✓ | `mailto:me@vann.my.id` in footer and Connect; visible `me@vann.my.id`. |
| CV | ✓ | “Open CV” + QR → `https://cv.vann.my.id/` (curl HTTP 200); `CvSection.astro:2`. |
| LinkedIn | ✓ / unverified live | Visible handle `/in/stevanvincent`; link `https://www.linkedin.com/in/stevanvincent/`; curl returned 999 (LinkedIn bot block), so profile reachability not verified. |
| GitHub | ✓ | Visible `@Vann-Dev`; `https://github.com/Vann-Dev` → HTTP 200. |
| Credentials / education | ✗ | No degree, certification, or credential text anywhere in the 14 live pages. |
| Years of experience | ✗ | No total (“X years”) claim. Only dated roles 2025–2026 and project years 2024–2026. |
| Clients / testimonials | ✗ | Employers are named (PT Diviza Global Sinergi, PT Mantera Murni Internasional); no client roster, logos with permission, quotes or testimonials. |
| Quantified proof | ✓ (project pages) | 7,200 tx/97%, 30+ apps/<1 min, 1,000+ downloads, 6,000+ servers/14,000 users, 40 simulations, <2 min provisioning, 7,000+ people, 10,000+ visitors/month. **Absent from the home page.** |
| Availability | WARN | Only “I’m always looking to meet new people…” — no “open to work”, start date, or scheduling link. |
| Dates | ✓ | Experience periods (“Feb 2026 — Now”, “Feb 2025 — Apr 2025”) and work years; no month-level project dates. |
| Consistency | WARN | Home title/meta claim “AI Engineer”, but no “AI engineer” claim or AI work appears in home body copy; only the ParleyAi work page role says “Independent AI and full-stack development”. |

Verdict on the explicit home E-E-A-T gate: **PASS** (name, role, location, contact, external profiles are all visible). The credibility gaps above are advisory, not part of that gate.

## 10. Query fit

| Query intent | Where the terms appear | Verdict |
|---|---|---|
| Brand “Stevan Vincent” | All 14 titles; home H1; home/works descriptions; wordmark | Strong |
| “full-stack developer” | Home title, description, hero body; `/works` description; work roles (“Independent full-stack development”) | Strong |
| “frontend developer” | Hero body (“Front-End and Full-Stack Developer”); experience H1s/titles | Strong |
| “AI engineer” | Home `<title>` and meta description **only**; absent from H1 and body | Weak |
| Project-name queries | Each work/project title in `<title>`, H1 and body; summary in meta description | Strong |
| Location queries (“Indonesia”, “Tangerang Selatan”) | Home description/hero/footer; experience locations | Strong |
| “portfolio” | Not used; `/works` uses “Works” / “All works” | Minor gap |

No keyword volumes are asserted or invented.

## Top 5 failures

1. **CRITICAL — Work titles are effectively invisible, and `/works` has no H1.** At 1440×900 the first `/works` row computes `base opacity:0`, `face opacity:0.05`, 4 faces per title. Screenshot shows the titles as faint ghosts (`/tmp/seo-audit/work/works-top.png`; home: `home-work.png`). `/works` has 0 H1 and only 3 readable words. Root: `src/components/WorkList.astro:28,36,168` and `src/pages/works.astro:22`.
2. **HIGH — All social metadata is absent site-wide.** 14/14 routes have 0 canonical, 0 `og:*`, 0 `twitter:*`; `src/layouts/Layout.astro:18–31` has no head component for them; `public/` has no 1200×630 card. Every shared link will fall back to the browser’s generic title/favicon or no preview.
3. **HIGH — Scroll-triggered `autoAlpha:0` hides 48–66% of main text at load on 5 routes.** Concrete pre-scroll ratios: home 36%, Diviza 34%, MCU 46%, Pertamina 52%, Mantera 37% (all 100% after scroll). The [Overview]/[Selected work]/[Frames]/[Links] blocks are `visibility:hidden` until scrolled; a non-scrolling renderer leaves them `visibility:hidden` (Google may discount hidden text). Source: `experience/[id].astro:253–271`, `experience/[id]/[project].astro:260–274`.
4. **HIGH — Low-resolution logos are stretched to full-width previews, with generic alt text.** `parleyai-preview.png` is **142×142** rendered **1363×851 (9.6×)**; `webkreatif-preview.png` is **280×280** rendered **1363×851 (4.9×)**; `diviza-mcu-1.png` is 270×478 rendered 667×1180. Declared `width/height` are wrong (1600×900 for 142×142; 1400×1000 for 270×478 portrait), causing crop/CLS. 27 alts are only “<Title> preview/detail”.
5. **MEDIUM — Three titles exceed the 65-char limit, and the case studies are thin.** 88/92/70 chars (`Diviza`, `Freelance`, `Pertamina`) risk SERP truncation. Work/project copy is 77–107 words with role/stack/year but no explicit problem/impact structure, no month dates, and no testimonial or credentials; `/works` has essentially no descriptive copy.

## Evidence log (key outputs)

```text
$ curl -sS -o /dev/null -w 'apex: %{http_code} -> %{redirect_url}' https://vann.my.id/
apex: 308 -> https://www.vann.my.id/

$ for each of 14 routes: curl -o raw/<route>.html -w '%{http_code}'
/ 200 · /works 200 · /works/gachastore 200 · /works/helx 200 · /works/miru 200 ·
/works/overtunes 200 · /works/parleyai 200 · /works/snapldr 200 · /works/webkreatif 200 ·
/experience/pt-diviza-global-sinergi 200 · /experience/freelance-frontend-developer 200 ·
/experience/pt-diviza-global-sinergi/mcu-platform 200 ·
/experience/pt-diviza-global-sinergi/pertamina-marine-solutions 200 ·
/experience/freelance-frontend-developer/mantera-murni 200

$ file public/images/parleyai-preview.png public/images/webkreatif-preview.png public/images/diviza-mcu-1.png
parleyai-preview.png: PNG image data, 142 x 142
webkreatif-preview.png: PNG image data, 280 x 280
diviza-mcu-1.png: PNG image data, 270 x 478

$ Playwright /works (default motion)
{"baseOpacity":"0","faceOpacity":"0.05","facesPerRow":4,"gachaCount":5,"innerTextWordsIncludingFooter":82,"rowCount":7} (≈51 excluding the footer)
$ Playwright /works (prefers-reduced-motion: reduce)
{"baseOpacity":"0","faceOpacity":"1","facesPerRow":4,"gachaCount":5,"innerTextWordsIncludingFooter":82} (≈51 excluding the footer)

$ Playwright home, approach chars at load
{"chars":145,"ops":["0.05"],"stageTop":898.5}

$ curl -o /dev/null -w '%{http_code}' -L https://cv.vann.my.id/
200
$ curl ... https://github.com/Vann-Dev
200
$ curl ... https://www.linkedin.com/in/stevanvincent/
999   (LinkedIn bot block; unverified)
```

## Limitations

- Desktop Chromium 160 at **1440×900 only**; no mobile/tablet viewport pass. Mobile menu, mobile H1 wrapping, and touch hover behavior are untested.
- “Visible text” uses a custom DOM walker (cumulative opacity ≥0.05, visibility/display aware, `aria-hidden` skipped, footer excluded). It is not identical to Googlebot’s text extraction or to a WCAG contrast audit. Text at exactly 5% opacity is *included* by the ≥0.05 threshold (so home’s 60-word pre-scroll figure includes the 5%-opacity approach statement); it is called near-invisible separately because its contrast is ≈1.1:1.
- The static baseline is the same page loaded with JavaScript disabled (CSS applied). Pure `textContent` differs because of intentional decorative/sr-only duplicates (home `innerText` 246 vs readable 168; `/works` `innerText` 51 vs readable 3). Both are reported where relevant.
- Googlebot/SERP pixel truncation and ranking are not emulated; title-length findings use the task’s 65-char rule plus a 60-char truncation heuristic. No keyword volumes were invented.
- No `og:image` exists, so reachability/dimensions are reported as missing, not tested. LinkedIn returned HTTP 999 to curl, so the profile URL is unverified.
- The live deployment may lag branch `next`. Repo files were used only for file:line corroboration; no build was produced and no repo file was modified.
- No Lighthouse/axe/HTML validator run; landmark and heading findings are structural observations.

## Fixes tied to failed checks (no redesign beyond the failures)

1. **Work title legibility + `/works` H1.** In `WorkList.astro`, remove the `opacity-0` base and default the four faces to `opacity:1` (or at least ≥0.8) so titles are readable at rest; keep only the cube rotation on hover. In `works.astro`, promote “All works” to the single `<h1>` (keep the rest of the layout). This fixes checks 2, 4’s stacked-layer problem, and the content-depth failure on `/works`.
2. **Social head block.** Add a shared `<Seo>`/head partial used by `Layout.astro` with: absolute self-canonical (`Astro.url`), `og:title`, `og:description`, `og:type`, `og:url`, `og:image`, `og:site_name`, `twitter:card=summary_large_image`, `twitter:title`, `twitter:description`, `twitter:image`. Create a 1200×630 card in `public/` (none exists) and verify it returns 200. Fixes checks 5 and 6.
3. **Initial-render visibility.** In `experience/[id].astro` and `experience/[id]/[project].astro`, stop hiding content with `autoAlpha:0` on `gsap.from`; animate `y` only, or set the from state to `opacity:1` and reveal via transform. If a fade is required, apply it only when the trigger is already in view and ensure the final visible state is set immediately for non-scrolled/crawler renders. This fixes check 3.
4. **Image quality, dimensions and alt.** Replace `parleyai-preview.png` (142×142) and `webkreatif-preview.png` (280×280) with real ≥1600×1000 screenshots; re-export `diviza-mcu-1.png` at its true portrait ratio and correct the `width`/`height` attributes for every preview/gallery to the intrinsic ratio. Add descriptive alts (what the screen shows, not “detail 1”). Fixes check 7.
5. **Title length and thin proof.** Shorten the three >65-char titles, e.g. `Frontend Developer — Diviza — Stevan Vincent` (49), `Freelance Frontend Developer — Stevan Vincent` (47), `Pertamina Marine Solutions — Stevan Vincent` (42). Add one short problem/approach/impact paragraph and one credential or testimonial line to the thinnest case studies. Fixes check 1 and the content-depth failure.

---
Report generated from live measurements only. Working data, raw HTML and screenshots: `/tmp/seo-audit/work/` (`audit.json`, `summary.json`, `finalmeasure.json`, `works-top.png`, `home-work.png`).
