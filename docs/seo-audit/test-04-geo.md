# test-04 — GEO / AI-search readiness (independent verification)

**Target:** https://www.vann.my.id (apex `https://vann.my.id` → `308` → www)
**Repo:** `/home/vann/Projects/vannmyid`, branch `next` @ `d066f52` (2026-12-25 00:32 +0700)
**Run:** 2026-12-25 01:33–01:40 WIB (cloud `date` header `Thu, 24 Dec 2026 18:33 GMT`)
**Method:** fresh crawl with `curl` + parser extraction (`python3` + `beautifulsoup4/lxml`); no prior audit report was opened.
**Evidence dir:** `/tmp/seo-audit/test-04-evidence/` (raw bodies, headers, scripts, JSON dumps)
**Repo writes:** none (`git status --porcelain` before and after shows only the pre-existing untracked `seo-audit-specs/`).

## 1. Summary table

| # | Check | Expected | Actual | Verdict | Severity |
|---|-------|----------|--------|---------|----------|
| 1 | AI crawler transport (3 routes × 10 UAs) | 200, no challenge, identical bodies | 30/30 `200 text/html; charset=utf-8`; 1 unique SHA-256 per route across all 10 UAs; browser-UA body hash identical; no `x-robots-tag`, no `cf-mitigated` | **PASS** | — |
| 2 | `/robots.txt` | 200 + explicit crawler policy + `Sitemap:` | `404`, `text/plain`, 79 B (`The page could not be found` / `NOT_FOUND`), `x-vercel-error: NOT_FOUND` | **FAIL** | High |
| 3 | `/sitemap.xml` + `/sitemap-index.xml` | 200, well-formed XML, all 5 route URLs | both `404`, `text/plain`, 79 B; no XML to parse | **FAIL** | High |
| 4 | `/llms.txt` + `/llms-full.txt` | 200 with H1, blockquote summary, H2 link sections | both `404`, `text/plain`, 79 B | **FAIL** | High |
| 5 | JSON-LD on 5 pages | Person + WebSite + ProfilePage on home; BreadcrumbList on detail; CreativeWork/SoftwareApplication on work | **0** `application/ld+json` scripts on all 5 pages; repo-wide grep for `ld+json`/`schema.org` returns nothing | **FAIL** | Critical |
| 6 | Canonical + OG/Twitter | `<link rel=canonical>` + OG/Twitter per page | 0 canonical, 0 `og:*`, 0 `twitter:*` on all 5 pages | **FAIL** | High |
| 7 | H1 extraction | H1 extracts as clean text | home `textContent` = `S S t t e e v v a a n n V V i i n n c c e e n n t t`; aria-hidden-stripped = `''`; `/works` has **no** H1 (top heading is `<h2>All works`) | **FAIL** | High |
| 8 | Full name in body copy | "Stevan Vincent" contiguous in body text | 0 occurrences in `#page-content` on all 5 pages (only in `<title>`, meta description, `aria-label`, alt text) | **FAIL** | High |
| 9 | Duplicate-text ratio < 20% | < 20% | raw DOM extraction: 56.8% / 43.0% / 26.4% / 33.3% / 28.1% (home / works / gacha / experience / project) | **FAIL** | High |
| 10 | Retrieval with JS off, no login | Main content present in raw HTML | 200 HTML contains full copy for every route; main-copy extraction yields 168 words (home) down to 3 words (`/works`) | **PASS (degraded)** | Low |
| 11 | sameAs ↔ live identities | Site sameAs matches GitHub/LinkedIn/CV | No `sameAs` at all; roles/emails differ across sources; GitHub display name is "Vann" | **FAIL** | High |
| 12 | Index visibility | Home **and** key pages indexed by ≥1 major engine | Brave: home only (stale snippet), `/works` → "Too few matches"; Bing/Google/DDG/Mojeek unusable (see §7) | **FAIL (partial)** | High |
| 13 | Content depth / answer readiness | Enough prose to answer "who/what" | home 168 main-copy words; `/works` 3 words of main copy (7-link list, zero body paragraphs); detail pages 80–123 words | **FAIL** | Medium |
| 14 | Freshness signals | Machine-readable dates | `last-modified` 2026-12-24; no sitemap `lastmod`, no JSON-LD `dateModified`; Brave index still shows pre-rename title | **PARTIAL** | Low |

**Pass-criteria scorecard (the 8/9 criteria in the brief): 2 PASS, 7 FAIL** (index row is FAIL-with-UNVERIFIED-engines).

| Pass criterion | Verdict |
|---|---|
| AI bots 200 without challenge and byte-identical bodies | **PASS** |
| robots.txt 200 with explicit crawler policy and Sitemap | **FAIL** |
| sitemap 200, well-formed, contains every tested canonical URL | **FAIL** |
| llms.txt 200 with H1, blockquote summary, useful H2 link sections | **FAIL** |
| Valid Person + WebSite + ProfilePage on home; BreadcrumbList on detail | **FAIL** |
| sameAs URLs match live GitHub/LinkedIn/CV identities | **FAIL** |
| H1 clean + full name contiguous + duplicate ratio < 20% | **FAIL** (all three sub-criteria fail) |
| Homepage and key pages indexed by ≥1 major engine | **FAIL** (home yes in Brave; key pages no; Google/Bing/DDG UNVERIFIED) |
| Retrieval client gets main content with JS off, no login | **PASS** |

## 2. Findings (each tied to a failed check)

### F1 — No structured data anywhere (Critical)
`0` LD+JSON blocks on `/`, `/works`, `/works/gachastore`, `/experience/pt-diviza-global-sinergi`, `/experience/pt-diviza-global-sinergi/mcu-platform`.

Missing types on every page: `Person`, `WebSite`, `ProfilePage`, `BreadcrumbList`, `CreativeWork`, `SoftwareApplication`, `Organization`.

Required-field validation (per brief) therefore cannot pass:
- `Person` — `name` ✗, `url` ✗
- `WebSite` — `name` ✗, `url` ✗
- `ProfilePage` — `mainEntity` ✗
- `BreadcrumbList` — `itemListElement` ✗

Repo confirmation: `grep -rn "ld+json\|schema.org" src public dist` → no matches. `src/layouts/Layout.astro` `<head>` (lines 19–30) contains only charset/viewport/generator/description/theme-color/icons/preload/title.

Fix (only what this failure needs): emit `Person` + `WebSite` + `ProfilePage` JSON-LD in `Layout.astro` for `/`, and `BreadcrumbList` + `CreativeWork`/`SoftwareApplication` on work/project detail pages.

### F2 — Discovery files all 404 (High)
`robots.txt`, `sitemap.xml`, `sitemap-index.xml`, `llms.txt`, `llms-full.txt` → `HTTP/2 404`, `content-type: text/plain; charset=utf-8`, `content-length: 79`, `x-vercel-error: NOT_FOUND`.

Repo confirmation: `public/` has no `robots.txt`/`sitemap*`/`llms*`; `astro.config.mjs` has no `site` key and no `@astrojs/sitemap`; `package.json` has no sitemap dependency. Common Crawl's own robots fetch agrees (`status 404`, see §7).

Fix: add `public/robots.txt` (explicit `User-agent` groups for GPTBot/OAI-SearchBot/ChatGPT-User/ClaudeBot/Claude-Web/PerplexityBot/Google-Extended/Applebot-Extended/CCBot + `Sitemap:`), add `site` + `@astrojs/sitemap`, add `public/llms.txt` with H1 + blockquote + H2 link sections.

### F3 — Canonical/OG/Twitter absent, duplicate URLs served 200 (High)
- `canonical: []` on all 5 pages (parser output).
- `og:{}` and `twitter:{}` empty on all 5.
- `https://www.vann.my.id/` and `/index.html` are byte-identical (SHA `f9fe6eb5…`); `/works` and `/works/` are byte-identical (`a3a7b49b…`); both variants return `200`, with no canonical to consolidate them.

Fix: add `canonical`, `og:*`, `twitter:*` in `Layout.astro`; keep one URL form per page.

### F4 — Body text is corrupted by decorative letter-splitting; H1 unusable (High)
- Home H1 `textContent`: `S S t t e e v v a a n n V V i i n n c c e e n n t t` — each letter appears twice because the glitch layer duplicates it (`src/components/Hero.astro:32-43`).
- Stripping `aria-hidden` leaves the H1 **empty** (`''`) because the whole letter layer is `aria-hidden="true"`; the human-readable name exists only in `aria-label` (`Hero.astro:29`).
- Home `#page-content` has **170 of 426 tokens (39.9%)** that are single characters. The "Hello, my name is Stevan…" sentence is rendered letter-by-letter (140 single-char tokens) and then repeated as a clean `sr-only` copy (`src/pages/index.astro:29-47`), so raw extraction sees it twice.
- `/works` has no `<h1>` at all (`src/pages/works.astro:22` uses `<h2>All works</h2>`), and each work title is duplicated 5× in markup (base + 4 cube faces).
- "Stevan Vincent" appears **0** times contiguously in `#page-content` on all 5 pages. It appears only in `<title>`, `meta description`, `aria-label="Stevan Vincent, home"` and one image alt.

Fix: put a plain-text name inside the H1 (e.g. visually-hidden `Stevan Vincent` plus the decorative letters marked `aria-hidden`, or drop the glitch duplicate from the accessibility tree), give `/works` an `<h1>`, and render the intro sentence as normal text exactly once.

### F5 — Identity is inconsistent and unlinked (High)
| Attribute | Site | GitHub | CV (`cv.vann.my.id`) | LinkedIn |
|---|---|---|---|---|
| Name | Stevan Vincent | **Vann** (`Vann-Dev`) | STEVAN VINCENT | UNVERIFIED (999); Brave snippet "Stevan Vincent" |
| Role | title/meta: "Full-Stack Developer & AI Engineer"; body: "Front-End and Full-Stack Developer" (no "AI Engineer" in body text) | — | "Frontend Developer - Fullstack Developer" | "Web Developer … Full Stack Dev" (Brave snippet) |
| Location | BSD, Tangerang Selatan | Indonesia | Tangerang Selatan, Indonesia | UNVERIFIED |
| Email | me@vann.my.id | `null` | stevanvincent05@gmail.com | UNVERIFIED |
| Site link | — | `https://www.vann.my.id` | `sameAs: ["https://vann.my.id"]` | UNVERIFIED |
| Cross-links | LinkedIn, GitHub, CV | LinkedIn | none (only site/ubm/cert) | UNVERIFIED |

No `sameAs` on the site; the CV's only `sameAs` points at the apex URL that 308-redirects. Role and email disagree between site and CV.

### F6 — Thin answer content on `/works` (Medium)
`/works` is a 7-link list with **no descriptive prose**: after removing chrome and `aria-hidden` duplicates it yields **3 words** of main copy and contains **no body-copy `<p>`** (its only 4 paragraphs are footer boilerplate), and it has no H1. Home has 168 main-copy words (chrome excluded); detail pages 80–123 words with concrete facts (e.g. GachaStore "7,200 successful transactions … 97% success rate"), which is usable but shallow.

## 3. GEO score: **41 / 100**

| Dimension | Weight | Score | Basis |
|---|---|---|---|
| Access | 20 | **13** | bots 200/identical (10), no robots.txt policy (0), no llms.txt (0), no `x-robots-tag` block (3) |
| Extractability | 20 | **6** | server-rendered copy (6/6); H1 clean (0/5); name contiguous (0/5); dup <20% (0/4) |
| Entity / structured data | 20 | **0** | 0 JSON-LD, 0 canonical, 0 OG/Twitter |
| Answer content | 15 | **6** | some concrete facts/metrics; no Q&A, no definitions, 3–168 main-copy words per page |
| Structure / IA | 10 | **5** | clear nav + H2 sections + back links; no H1 on /works, H1 not extractable, no breadcrumb markup |
| Authority / corroboration | 10 | **5** | GitHub + CV + LinkedIn exist and are linked; no sameAs, role/name mismatch, LinkedIn blocks |
| Freshness | 5 | **3** | `last-modified` 2026-12-24, active commits; no sitemap `lastmod`/JSON-LD dates, stale Brave snippet |
| **Total** | **100** | **41** | |

## 4. Top 5 failures
1. **Zero structured data + zero canonical/OG** on every page — AI engines cannot resolve the person/site entity or pick a canonical URL.
2. **robots.txt, sitemap.xml, sitemap-index.xml, llms.txt, llms-full.txt all 404** — no discovery or AI-usage guidance, and no URL inventory.
3. **H1 and intro copy are letter-split/duplicated** — home H1 extracts as `S S t t e e v v a a n n…` (or empty), 39.9% of home tokens are single characters, and the full name never appears contiguously in body copy.
4. **Identity drift with no `sameAs`** — "AI Engineer" (site) vs "Frontend Developer - Fullstack Developer" (CV) vs "Vann" (GitHub); different emails; CV `sameAs` points at the redirecting apex.
5. **Index coverage is thin** — Brave has the home page only, with a pre-rename title; `/works` returns "Too few matches"; Common Crawl has 1 page (home). Google/Bing/DDG could not be verified.

## 5. What could not be verified
- **Google** — every request returned a 200 JS challenge interstitial (`enablejs` redirect, body text "Please click here if you are not redirected within a few seconds."). UNVERIFIED.
- **Bing** — interface returned unrelated results for `site:vann.my.id` (all YouTube) and for `site:example.com` control (unrelated adult-spam/`support.microsoft.com` pages), so its result surface was unusable from this network. UNVERIFIED (not counted as "no index").
- **DuckDuckGo** — 3 attempts, all network timeouts (`curl: (28)` after 40 s / 25 s / 60 s). UNVERIFIED.
- **Mojeek** — CAPTCHA ("JavaScript is required to complete this challenge"). UNVERIFIED.
- **LinkedIn profile** — `HTTP/2 999`, 1,530 B JS authwall redirect. UNVERIFIED (identity corroborated only via Brave's snippet and the GitHub profile's outbound link).
- **Cloudflare edge behaviour** — responses show `server: Vercel` with no `cf-ray`/`cf-cache-status`, i.e. no observable Cloudflare proxy layer for these requests; bot-challenge behaviour at the CF layer could not be tested.

## 6. Fixes (only for failed checks)
1. `Layout.astro`: add canonical, OG/Twitter, and JSON-LD (`Person` with `name`+`url`+`sameAs`, `WebSite` with `name`+`url`, `ProfilePage` with `mainEntity`); add `BreadcrumbList` and `CreativeWork`/`SoftwareApplication` on detail pages.
2. Add `public/robots.txt` (explicit AI-crawler groups + `Sitemap:`), `site` + `@astrojs/sitemap` in `astro.config.mjs`, and `public/llms.txt` (H1, blockquote, H2 link sections).
3. Make the H1 plain text: one clean `Stevan Vincent` string inside `<h1>`; keep animated letters `aria-hidden`; add an `<h1>` to `/works`.
4. Put the full name once in visible body copy (intro sentence), and stop emitting the letter-split duplicate of that sentence.
5. Add `sameAs` for GitHub, LinkedIn, CV; align role/email wording with CV/GitHub.
6. Emit a single URL form per page (no `/index.html` or trailing-slash duplicates served 200).

---

# Appendix — evidence

## A. Bot matrix (30 requests)

Script: `/tmp/seo-audit/test-04-evidence/ua/fetch.sh` (UA strings inline). `curl --compressed -A "$UA" -D headers -o body`.

| Route | UAs | Status | Content-Type | Transfer (br) | Decoded | x-robots-tag | cf-mitigated | SHA-256 (first 16) |
|---|---|---|---|---|---|---|---|---|
| `/` | all 10 | 200 ×10 | text/html; charset=utf-8 | 7,471 B | 50,485 B | absent ×10 | absent ×10 | `f9fe6eb58ed6dd0a` |
| `/works` | all 10 | 200 ×10 | text/html; charset=utf-8 | 3,870 B | 25,353 B | absent ×10 | absent ×10 | `a3a7b49bb335efa2` |
| `/works/gachastore` | all 10 | 200 ×10 | text/html; charset=utf-8 | 3,898 B | 14,581 B | absent ×10 | absent ×10 | `6b22af988268d7de` |

UAs tested: `GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-Web, PerplexityBot, Google-Extended, Bingbot, CCBot, Applebot-Extended`.

```
$ python3 … (per-UA table)
_root  Applebot-Extended 200 text/html;charset=utf-8 50485 - -
_root  Bingbot           200 text/html;charset=utf-8 50485 - -
_root  CCBot             200 text/html;charset=utf-8 50485 - -
_root  ChatGPT-User      200 text/html;charset=utf-8 50485 - -
_root  Claude-Web        200 text/html;charset=utf-8 50485 - -
_root  ClaudeBot         200 text/html;charset=utf-8 50485 - -
_root  GPTBot            200 text/html;charset=utf-8 50485 - -
_root  Google-Extended   200 text/html;charset=utf-8 50485 - -
_root  OAI-SearchBot     200 text/html;charset=utf-8 50485 - -
_root  PerplexityBot     200 text/html;charset=utf-8 50485 - -
… same for _works (25353) and _works_gachastore (14581)
statuses: ['200']   x-robots-tag: ['-']   cf-mitigated: ['-']
```

Hash comparison incl. browser UA (Chrome 131):

```
$ sha256sum pages/home.html ua/_root__GPTBot.body pages/works.html ua/_works__GPTBot.body pages/works_gachastore.html ua/_works_gachastore__GPTBot.body
f9fe6eb58ed6dd0af6e0c0a17a48844361b58428b917a2b333dac563a1897878  pages/home.html
f9fe6eb58ed6dd0af6e0c0a17a48844361b58428b917a2b333dac563a1897878  ua/_root__GPTBot.body
a3a7b49bb335efa2037c3fc3963bce4f7ec9ad64bdd6227643d57af88b2c1f11  pages/works.html
a3a7b49bb335efa2037c3fc3963bce4f7ec9ad64bdd6227643d57af88b2c1f11  ua/_works__GPTBot.body
6b22af988268d7de733bc271db23af30a54cf8cc6e6e441f9a7f7224a439a5b2  pages/works_gachastore.html
6b22af988268d7de733bc271db23af30a54cf8cc6e6e441f9a7f7224a439a5b2  ua/_works_gachastore__GPTBot.body
```

Full response headers for one bot request (all 30 identical shape; no CF headers):

```
HTTP/2 200 
access-control-allow-origin: *
age: 3348
cache-control: public, max-age=0, must-revalidate
content-disposition: inline
content-encoding: br
content-type: text/html; charset=utf-8
date: Thu, 24 Dec 2026 18:33:12 GMT
etag: W/"daa7a5f6f435c129c78236f48bd2a06b"
last-modified: Thu, 24 Dec 2026 17:37:24 GMT
server: Vercel
strict-transport-security: max-age=63072000
x-vercel-cache: HIT
x-vercel-id: sin1::nhs5p-1798137192437-d4796ec0aaee
```

Apex redirect: `apex_status=308 redirect=https://www.vann.my.id/`; www → `200 final=https://www.vann.my.id/`.

## B. Discovery files

```
$ for f in robots.txt sitemap.xml sitemap-index.xml llms.txt llms-full.txt; do curl -sS -A "$UA" -D "$f.headers" -o "$f.body" -w "$f HTTP=%{http_code} type=%{content_type} bytes=%{size_download}\n" "https://www.vann.my.id/$f"; done
robots.txt HTTP=404 type=text/plain; charset=utf-8 bytes=79
sitemap.xml HTTP=404 type=text/plain; charset=utf-8 bytes=79
sitemap-index.xml HTTP=404 type=text/plain; charset=utf-8 bytes=79
llms.txt HTTP=404 type=text/plain; charset=utf-8 bytes=79
llms-full.txt HTTP=404 type=text/plain; charset=utf-8 bytes=79
```

```
$ cat discovery/robots.txt.headers
HTTP/2 404 
cache-control: public, max-age=0, must-revalidate
content-type: text/plain; charset=utf-8
date: Thu, 24 Dec 2026 18:33:24 GMT
server: Vercel
strict-transport-security: max-age=63072000
x-vercel-error: NOT_FOUND
x-vercel-id: sin1::5b7qd-1798137204735-28f028346fb6
content-length: 79
```

Body: `The page could not be found` / `NOT_FOUND` (no XML to validate; well-formedness N/A because files do not exist).

Repo: `ls public` → `favicon-star.ico favicon-star.svg favicon.ico favicon.svg fonts images`; `grep -rn "sitemap\|robots\|llms" src public astro.config.mjs package.json` → no output.

## C. Structured data / head tags (5 pages)

```
$ python3 parse.py
/                      chars: ld+json count: 0 | canonical: [] | og keys: [] | twitter keys: [] | robots_meta: [] | hreflang: []
/works                 ld+json count: 0 | canonical: [] | og keys: [] | twitter keys: [] | robots_meta: []
/works/gachastore      ld+json count: 0 | canonical: [] | og keys: [] | twitter keys: [] | robots_meta: []
/experience/pt-diviza-global-sinergi                     ld+json count: 0 | canonical: [] …
/experience/pt-diviza-global-sinergi/mcu-platform        ld+json count: 0 | canonical: [] …
```

Titles/descriptions that DO exist (used only as noisy identity hints):

```
/                     Stevan Vincent — Full-Stack Developer & AI Engineer
                      Stevan Vincent, full-stack developer and AI engineer based in Indonesia, BSD, Tangerang Selatan.
/works                Works — Stevan Vincent
/works/gachastore     GachaStore — Works — Stevan Vincent
/experience/…         Frontend Developer (Part-time) at PT Diviza Global Sinergi — Experience — Stevan Vincent
/…/mcu-platform       MCU Platform — PT Diviza Global Sinergi — Stevan Vincent
```

Duplicate URL surface (no canonical):

```
https://www.vann.my.id/works/ -> 200 redirect=
https://www.vann.my.id/works/gachastore/ -> 200 redirect=
https://www.vann.my.id/index.html -> 200 redirect=
$ sha256sum pages/works.html pages/works_trailing.html pages/home.html pages/works_indexhtml.html
a3a7b49b…  pages/works.html
a3a7b49b…  pages/works_trailing.html
f9fe6eb5…  pages/home.html
f9fe6eb5…  pages/works_indexhtml.html
```

## D. Text extraction (raw HTML → parser, no JS)

Extractor: remove `script/style/noscript/template/svg`, then `get_text(' ')` ("raw", what a naive tool does) and `get_text('')` with `aria-hidden` nodes removed ("aria-aware").

| Page | Raw words | Single-char tokens | Raw dup ratio | Aria-aware words | Aria-aware dup | Content-only dup (no stopwords) | H1 (raw textContent) | Name contiguous |
|---|---|---|---|---|---|---|---|---|
| `/` | 426 | 170 (39.9%) | **56.8%** | 198 | 25.8% | 14.6% | `S S t t e e v v a a n n V V i i n n c c e e n n t t` | 0 |
| `/works` | 93 | 0 | **43.0%** | 33 | 9.1% | 7.4% | *(none)* | 0 |
| `/works/gachastore` | 144 | 6 | **26.4%** | 128 | 26.6% | 18.9% | `GachaStore` | 0 |
| `/experience/pt-diviza-global-sinergi` | 213 | 6 | **33.3%** | 188 | 29.3% | 22.6% | `Frontend Developer (Part-time)` | 0 |
| `/…/mcu-platform` | 153 | 3 | **28.1%** | 137 | 25.6% | 21.6% | `MCU Platform` | 0 |

Definition: duplicate ratio = `1 − distinct/total` over tokens `[A-Za-z0-9][A-Za-z0-9'’.-]*` on `#page-content`.

Main-copy word counts (aria-aware, header/footer/nav removed): `/` 168, `/works` 3, `/works/gachastore` 80, `/experience/pt-diviza-global-sinergi` 123, `/…/mcu-platform` 80. `/works` has 0 body-copy `<p>` elements (its 4 `<p>`s are footer boilerplate).

H1 detail:

```
h1 get_text: 'S S t t e e v v a a n n V V i i n n c c e e n n t t'
h1 aria-label: Stevan Vincent
h1 without aria-hidden: ''
home h1 tokens: 26 (26 single-char)
```

Heading outline (from live HTML):

```
/                   h1 'S S t t e e…' (aria-label 'Stevan Vincent'), h2×4, h3×2
/works             h2 'All works'   ← no h1
/works/gachastore  h1 'GachaStore', h2 '[ Overview ]', h2 '[ Gallery ]'
/experience/…      h1 'Frontend Developer (Part-time)', h2 '[ Overview ]', h2 '[ Selected work ]', h3×2
/…/mcu-platform    h1 'MCU Platform', h2 '[ Overview ]', h2 '[ Frames ]'
```

Source proof of the duplication: `src/pages/index.astro:31` marks the whole letter-split paragraph `aria-hidden="true"` and `:47` adds `<p class="sr-only">{approachStatement}</p>`; `src/components/Hero.astro:36-42` renders each letter's glitch copy.

`/works` list markup: 7 work links; each title appears 5× (`opacity-0` base + 4 cube faces), e.g. `GachaStore ×5`.

Readable home copy (first 200 chars of `#page-content`): "Front-End and Full-Stack Developer based in Indonesia [ BSD, Tangerang Selatan ] Click the words to play. Activate to drop every word with gravity. Drag any word and release it to make it fall again. Hello, my name is St…"

## E. Entity consistency

```
$ curl -sS https://api.github.com/users/Vann-Dev | jq '{login,name,blog,location,email,public_repos}'
{"login":"Vann-Dev","name":"Vann","blog":"https://www.vann.my.id","location":"Indonesia","email":null,"public_repos":42}

GitHub profile HTML: title "Vann-Dev (Vann) · GitHub"; .p-name "Vann"; location "Indonesia"; blog "https://www.vann.my.id"; outbound link https://www.linkedin.com/in/stevanvincent/
```

```
CV https://cv.vann.my.id/  (200, 33,835 B)
  title: STEVAN VINCENT — Frontend Developer - Fullstack Developer
  visible: "STEVAN VINCENT Frontend Developer - Fullstack Developer · Tangerang Selatan, Indonesia"
  email: stevanvincent05@gmail.com   tel: 085280423005   site: https://vann.my.id/
  JSON-LD: ProfilePage { mainEntity: Person { name:"STEVAN VINCENT",
            jobTitle:"Frontend Developer - Fullstack Developer",
            homeLocation:"Tangerang Selatan, Indonesia",
            sameAs:["https://vann.my.id"] } }
  no LinkedIn/GitHub sameAs links

LinkedIn https://www.linkedin.com/in/stevanvincent/
  HTTP/2 999  content-type: text/html  content-length: 1530
  body: window.location.href = "https://" + domain + "/authwall?trk=…"   (JS authwall)
```

Site-visible identity (`#page-content`): "Front-End and Full-Stack Developer based in Indonesia [ BSD, Tangerang Selatan ]", `me@vann.my.id`, `cv.vann.my.id`, links to `https://www.linkedin.com/in/stevanvincent/`, `https://github.com/Vann-Dev`. "AI Engineer" appears only in `<title>`/meta, **0** times in body text.

## F. Search-engine visibility

**Brave (independent index, responsive):**

```
$ curl -sS -A "$UA" 'https://search.brave.com/search?q=site%3Avann.my.id'
title: site:vann.my.id - Brave Search
"Only showing results from vann.my.id"
RESULT 1: Vann  https://vann.my.id
          "Stevan Vincent - Full Stack Developer — Fullstack Developer based in Indonesia,
           known as Vann-Dev at GitHub and Vann at Discord. Currently living in
           BSD City, Tangerang, Banten, Indonesia."
RESULT 2: Vann  https://absenin.vann.my.id  (different subdomain/project)
```

```
$ curl -sS 'https://search.brave.com/search?q=site%3Avann.my.id/works'
"search operators were not applied … Too few matches were found
 Not many great matches came back for your search: "site:vann.my.id/works""
```

```
$ curl -sS 'https://search.brave.com/search?q=site%3Avann.my.id+experience'
→ only the home page result; no /experience/* URLs
```

The indexed title ("Stevan Vincent - Full Stack Developer") is the **old** title, not the live "…— Full-Stack Developer & AI Engineer" → Brave's copy is stale.

**Common Crawl index (`CC-MAIN-2026-51`):**

```
{"url":"https://www.vann.my.id/","timestamp":"20261213203050","status":"200","mime":"text/html","length":"5020"}
{"url":"https://www.vann.my.id/robots.txt","timestamp":"20261213203050","status":"404","mime":"text/html","length":"3051"}
```

Only the home page is present (plus the 404 robots record); no `/works` or detail URLs returned.

**Google:**

```
google site: HTTP=200 bytes=94554
body text: "Google Search Please click here if you are not redirected within a few seconds.
            If you're having trouble accessing Google Search, please click here, or send feedback."
scripts: window.location … /httpservice/retry/enablejs?sei=…
→ JS challenge interstitial. UNVERIFIED.
```

**Bing (unusable interface):**

```
bing site:vann.my.id → title "site:vann.my.id - Search", .sb_count "12,700,000 results",
  all 10 results youtube.com (unrelated)
bing "vann.my.id" (RSS) → support.microsoft.com "File Explorer in Windows", elevenforum.com …
CONTROL site:example.com (RSS) → bit.ly/m/…, simonton.com, and unrelated adult-spam domains
→ Bing ignored the site: operator / served poisoned results; control query proves the interface
  is unreliable here. UNVERIFIED (not treated as "not indexed").
```

**DuckDuckGo:**

```
curl: (28) Connection timed out after 40004 milliseconds   (html.duckduckgo.com)
curl: (28) Connection timed out after 25004 milliseconds   (lite.duckduckgo.com)
curl: (28) Connection timed out after 60004 milliseconds   (duckduckgo.com, HTTP/1.1)
→ UNVERIFIED.
```

**Mojeek:** `title: Captcha` — body: "JavaScript is required to complete this challenge." → UNVERIFIED.

## G. Freshness

```
last-modified: Thu, 24 Dec 2026 17:37:24 GMT  (/)
last-modified: Thu, 24 Dec 2026 18:25:11 GMT  (/works, /works/gachastore)
last-modified: Thu, 24 Dec 2026 18:25:27 GMT  (/experience/*, /…/mcu-platform)
git log: d066f52 2026-12-25 00:32 +0700 fix(brand): serve favicon from cache-safe assets
```

No `lastmod` (no sitemap), no JSON-LD `dateModified` on the apex pages. CV JSON-LD carries `"dateModified":"2026-12-23T12:54:47.861Z"`.

## H. Limitations
- Single vantage point (one network/IP, one time window); results are non-deterministic across regions.
- Latency and rate limits prevented any Google/Bing/DDG confirmation; those are recorded as UNVERIFIED, never as FAIL.
- Cloudflare's edge was not observable (`server: Vercel`, no `cf-ray`); challenge behaviour at the CF layer could not be tested.
- The rubric scores are judgement calls anchored to the evidence above; sub-score weights are stated in §3.
