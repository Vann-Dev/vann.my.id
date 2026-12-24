# Independent crawl and indexability audit — `https://www.vann.my.id`

- Audit window: 2026-12-24 18:35–18:39 UTC (2026-12-25 01:35–01:39 Asia/Jakarta).
- Target: live production deployment; apex `https://vann.my.id` redirects to `https://www.vann.my.id`.
- Method: independent `curl` crawl plus one Chromium/Playwright ClientRouter check. No build and no repo writes. Raw evidence is under `/tmp/seo-audit/worker-0cd20e87/`.
- Source state: branch `next`, HEAD `d066f52b0a7ac5887f0a884c264cbd4301d18617` (2026-12-25 00:32:25 +07:00). The working tree had only the pre-existing untracked `seo-audit-specs/` before and after this audit.

## Outcome

**PASS criteria: 2/7.** Passes are: unknown routes return 404, and all extracted internal links/fragments resolve. The 14 expected routes all return 200 and each has a unique title and description, but every route is missing a canonical link; `/works` is missing an H1; three titles exceed the stated limit; there is no robots.txt or sitemap; duplicate path variants are served as 200 copies.

## Summary table

| Check | Expected | Actual | Verdict | Severity |
|---|---|---|---|---|
| robots.txt | 200 `text/plain`, absolute sitemap URL | 404 `text/plain`, 79 bytes, Vercel `NOT_FOUND` body; no sitemap reference | **FAIL** | High |
| Sitemap discovery | `/sitemap.xml` or `/sitemap-index.xml` is 200 XML, well formed, lists all canonical routes once | Both tested URLs are 404 `text/plain`; no sitemap exists to parse or validate | **FAIL** | High |
| Route inventory | 14 expected routes, all 200 HTML | 14/14 are 200 `text/html; charset=utf-8`, no redirects; bytes 14,581–50,485 | **PASS** | — |
| Titles | 14 unique, each 15–65 chars | 14 unique; 11/14 within range; lengths 88, 92, and 70 for the two experience pages and Pertamina | **FAIL** | Medium |
| Descriptions | 14 unique, each 70–165 chars | 14 unique; all 14 within range (77–153 chars) | **PASS** | — |
| H1 | Exactly one H1 per route | 13/14 routes have one H1; `/works` has none (`src/pages/works.astro:22` renders `<h2>All works</h2>`) | **FAIL** | Medium |
| Canonical | One absolute self-canonical per route | 0/14 routes contain `link[rel="canonical"]`; raw source has no canonical implementation | **FAIL** | Critical |
| Indexability signals | No meta/X-Robots noindex; no internal nofollow | No `noindex` in any body or response header; 0 nofollow internal links | **PASS** | — |
| Meta robots | Meta robots recorded per route | 0/14 contain `meta[name="robots"]`; absence defaults to indexable but fails the stated per-route tag check | **FAIL** | Low |
| Unknown routes | 404, not 200 or redirect | 3/3 tested unknown paths return 404 with 0 redirects | **PASS** | — |
| Custom 404 | Determine whether one exists | No custom page; Vercel default plain-text `The page could not be found / NOT_FOUND` | **FAIL** | Low |
| Host redirects | Apex and HTTP land on canonical HTTPS host in one hop | HTTPS apex is one 308; HTTP www is one 308; **HTTP apex is two redirects** (301 HTTP→HTTPS apex, then 308 apex→www) | **FAIL** | Low |
| Path variants | Redirect or canonicalise consistently | `/route`, `/route/`, and `/route/index.html` all return byte-identical 200 HTML for all 14 routes (42/42 variant URLs duplicated) | **FAIL** | High |
| Internal links | Every same-origin href and referenced anchor resolves | 19 unique internal URLs, all 200; 0 nofollow; all 14 routes have inbound links; `#approach`, `#work`, `#experience`, `#connect`, `#cv` exist | **PASS** | — |
| ClientRouter | Title, description, canonical, H1 change; Back restores | Client-side marker persisted and title/description changed; canonical is absent, and `/works` has no H1, so the full assertion fails | **FAIL** | High |
| Live/source drift | Deployment matches current source | 14 live routes and all metadata values match current source templates/data | **PASS** | — |
| Hosting headers | Compression, sane HTML cache, immutable `/_astro` assets, HSTS | All 14 HTML: `br`, `max-age=0, must-revalidate`, `x-vercel-cache: HIT`, HSTS; all 11 `/_astro` assets: `br`, `max-age=31536000, immutable` | **PASS** | — |

## Criteria scorecard (the seven stated PASS criteria)

1. robots.txt — **FAIL**
2. sitemap — **FAIL**
3. all route metadata/canonical/H1/indexability — **FAIL**
4. unknown routes 404 — **PASS**
5. apex/http one-hop redirects and duplicate variants — **FAIL**
6. internal links and anchors — **PASS**
7. ClientRouter metadata preservation/updating — **FAIL**

**Score: 2/7.**

## Route derivation from current source

`find src/pages -type f` yields `/`, `/works`, `/works/[id]`, `/experience/[id]`, and `/experience/[id]/[project]`. There are 7 files in `src/data/works/*.json` and 2 experience records plus 3 nested project records in `src/data/experience.ts`. Therefore: 1 home + 1 works index + 7 work details + 2 experience details + 3 experience-project details = **14** routes. The exact source slugs were enumerated from the filenames and `rg -n "slug: '" src/data/experience.ts`.

## Route inventory (live fetch, redirects followed)

| URL | Status | Content-Type | Bytes | Final URL | Redirects |
|---|---:|---|---:|---|---:|
| `/` | 200 | `text/html; charset=utf-8` | 50485 | `https://www.vann.my.id/` | 0 |
| `/works` | 200 | `text/html; charset=utf-8` | 25353 | `https://www.vann.my.id/works` | 0 |
| `/works/gachastore` | 200 | `text/html; charset=utf-8` | 14581 | `https://www.vann.my.id/works/gachastore` | 0 |
| `/works/helx` | 200 | `text/html; charset=utf-8` | 15122 | `https://www.vann.my.id/works/helx` | 0 |
| `/works/miru` | 200 | `text/html; charset=utf-8` | 15123 | `https://www.vann.my.id/works/miru` | 0 |
| `/works/overtunes` | 200 | `text/html; charset=utf-8` | 15153 | `https://www.vann.my.id/works/overtunes` | 0 |
| `/works/parleyai` | 200 | `text/html; charset=utf-8` | 15244 | `https://www.vann.my.id/works/parleyai` | 0 |
| `/works/snapldr` | 200 | `text/html; charset=utf-8` | 15507 | `https://www.vann.my.id/works/snapldr` | 0 |
| `/works/webkreatif` | 200 | `text/html; charset=utf-8` | 15197 | `https://www.vann.my.id/works/webkreatif` | 0 |
| `/experience/pt-diviza-global-sinergi` | 200 | `text/html; charset=utf-8` | 18549 | `https://www.vann.my.id/experience/pt-diviza-global-sinergi` | 0 |
| `/experience/freelance-frontend-developer` | 200 | `text/html; charset=utf-8` | 16942 | `https://www.vann.my.id/experience/freelance-frontend-developer` | 0 |
| `/experience/pt-diviza-global-sinergi/mcu-platform` | 200 | `text/html; charset=utf-8` | 16716 | `https://www.vann.my.id/experience/pt-diviza-global-sinergi/mcu-platform` | 0 |
| `/experience/pt-diviza-global-sinergi/pertamina-marine-solutions` | 200 | `text/html; charset=utf-8` | 14980 | `https://www.vann.my.id/experience/pt-diviza-global-sinergi/pertamina-marine-solutions` | 0 |
| `/experience/freelance-frontend-developer/mantera-murni` | 200 | `text/html; charset=utf-8` | 15766 | `https://www.vann.my.id/experience/freelance-frontend-developer/mantera-murni` | 0 |

All fetches used `curl -sS -L --max-time 30 -D headers -o body -w '%{http_code}\t%{url_effective}\t%{content_type}\t%{size_download}\t%{num_redirects}'`. Every row above has final URL equal to the requested canonical URL and 0 redirects.

## Route metadata matrix

Lengths are Unicode character counts from parsed live HTML. `Inbound` counts unique source routes containing a same-origin anchor to that page. Canonical and robots are shown as `MISSING` because no such element exists.

| URL | Status | Title (chars) | Description (chars) | H1 | Canonical | Robots meta | In sitemap | Inbound |
|---|---:|---|---|---|---|---|---|---:|---:|
| `/` | 200 | Stevan Vincent — Full-Stack Developer & AI Engineer (51) | Stevan Vincent, full-stack developer and AI engineer based in Indonesia, BSD, Tangerang Selatan. (96) | Stevan Vincent | MISSING | MISSING | No (sitemap 404) | 13 |
| `/works` | 200 | Works — Stevan Vincent (22) | Projects by Stevan Vincent, full-stack developer and AI engineer based in BSD, Tangerang Selatan. (97) | MISSING | MISSING | MISSING | No (sitemap 404) | 8 |
| `/works/gachastore` | 200 | GachaStore — Works — Stevan Vincent (35) | An automated B2C marketplace with more than 7,200 successful transactions and a 97% success rate. (97) | GachaStore | MISSING | MISSING | No (sitemap 404) | 3 |
| `/works/helx` | 200 | Helx — Works — Stevan Vincent (29) | A self-hosted PaaS with more than 30 one-click apps and deployment in under a minute. (85) | Helx | MISSING | MISSING | No (sitemap 404) | 3 |
| `/works/miru` | 200 | Miru — Works — Stevan Vincent (29) | An anime-focused mobile entertainment app with more than 1,000 downloads on Google Play. (88) | Miru | MISSING | MISSING | No (sitemap 404) | 2 |
| `/works/overtunes` | 200 | Overtunes — Works — Stevan Vincent (34) | A Discord music bot built for real-time listening, queue management, and thousands of servers. (94) | Overtunes | MISSING | MISSING | No (sitemap 404) | 2 |
| `/works/parleyai` | 200 | ParleyAi — Works — Stevan Vincent (33) | An embeddable AI agent that negotiates prices without crossing the seller's minimum. (84) | ParleyAi | MISSING | MISSING | No (sitemap 404) | 2 |
| `/works/snapldr` | 200 | Snapldr — Works — Stevan Vincent (32) | A real-time virtual photobooth with low-latency video and customisable group frames. (84) | Snapldr | MISSING | MISSING | No (sitemap 404) | 3 |
| `/works/webkreatif` | 200 | WebKreatif — Works — Stevan Vincent (35) | A WordPress hosting platform that provisions a new site in under two minutes. (77) | WebKreatif | MISSING | MISSING | No (sitemap 404) | 2 |
| `/experience/pt-diviza-global-sinergi` | 200 | Frontend Developer (Part-time) at PT Diviza Global Sinergi — Experience — Stevan Vincent (88) | Building React and TypeScript products for occupational health, recruitment, and workforce operations used by thousands of people across Indonesia. (147) | Frontend Developer (Part-time) | MISSING | MISSING | No (sitemap 404) | 4 |
| `/experience/freelance-frontend-developer` | 200 | Freelance Frontend Developer at PT Mantera Murni Internasional — Experience — Stevan Vincent (92) | Built a corporate website and product catalogue for PT Mantera Murni Internasional, with a Laravel and Filament CMS the team could operate independently. (153) | Freelance Frontend Developer | MISSING | MISSING | No (sitemap 404) | 3 |
| `/experience/pt-diviza-global-sinergi/mcu-platform` | 200 | MCU Platform — PT Diviza Global Sinergi — Stevan Vincent (56) | A React application that digitises medical check-up workflows for hospitals, HSSE teams, workers, and doctors. (110) | MCU Platform | MISSING | MISSING | No (sitemap 404) | 2 |
| `/experience/pt-diviza-global-sinergi/pertamina-marine-solutions` | 200 | Pertamina Marine Solutions — PT Diviza Global Sinergi — Stevan Vincent (70) | A suite of four workforce applications used by more than 7,000 people in Indonesia. (83) | Pertamina Marine Solutions | MISSING | MISSING | No (sitemap 404) | 2 |
| `/experience/freelance-frontend-developer/mantera-murni` | 200 | Mantera Murni — PT Mantera Murni Internasional — Stevan Vincent (63) | A corporate website and self-service product catalogue for PT Mantera Murni Internasional. (90) | Mantera Murni | MISSING | MISSING | No (sitemap 404) | 1 |

### Metadata aggregates

- Titles: 14/14 present once, 14/14 unique, 11/14 in the 15–65 range.
- Descriptions: 14/14 present once, 14/14 unique, 14/14 in the 70–165 range.
- H1: 13/14 exactly one; `/works` has zero.
- Canonical: 0/14 exactly one; all missing.
- Robots meta: 0/14 exactly one; all missing.
- `lang="en"`: 14/14 present exactly once; viewport: 14/14 present exactly once.
- Range failures: `/experience/pt-diviza-global-sinergi` title 88; `/experience/freelance-frontend-developer` title 92; `/experience/pt-diviza-global-sinergi/pertamina-marine-solutions` title 70.
- Indexing blockers: a case-insensitive scan of all 14 bodies found no `noindex` or `nofollow`; `grep -Hin 'x-robots-tag'` found no response header. Absence of `noindex` means indexable, but absence of the required robots tag and canonical remains a metadata failure.

## Redirect and URL-variant matrix

| Input | Status chain | Final URL | Result |
|---|---|---|---|
| `http://vann.my.id/` | 301 → 308 → 200 | `https://www.vann.my.id/` | 2 redirects, fails literal one-hop criterion |
| `http://www.vann.my.id/` | 308 → 200 | `https://www.vann.my.id/` | 1 redirect |
| `https://vann.my.id/` | 308 → 200 | `https://www.vann.my.id/` | 1 redirect |
| `https://www.vann.my.id/` | 200 | `https://www.vann.my.id/` | Canonical host; no www→apex redirect |
| `http://vann.my.id/works` | 301 → 308 → 200 | `https://www.vann.my.id/works` | 2 redirects |
| `https://vann.my.id/works` | 308 → 200 | `https://www.vann.my.id/works` | 1 redirect |
| `https://www.vann.my.id/works` | 200 | `https://www.vann.my.id/works` | Canonical control |
| `https://www.vann.my.id/works/` | 200 | `https://www.vann.my.id/works/` | No redirect; duplicate |
| `https://www.vann.my.id/works/index.html` | 200 | `https://www.vann.my.id/works/index.html` | No redirect; duplicate |
| `https://www.vann.my.id/index.html` | 200 | `https://www.vann.my.id/index.html` | No redirect; duplicate home |
| `https://www.vann.my.id/Works` | 404 | `https://www.vann.my.id/Works` | Case-sensitive 404 |

Exact chains from `redirect_chain.sh`: `http://vann.my.id/` returned `301` with `Location: https://vann.my.id/`; that URL returned `308` with `Location: https://www.vann.my.id/`; that URL returned `200`. HTTPS apex returned one `308`. HTTP www returned one `308`.

### Duplicate variant summary

| Route | Slash variant | index.html variant | Byte-identical to canonical? |
|---|---:|---:|---|
| `/` | 200 — `https://www.vann.my.id/` | 200 — `https://www.vann.my.id/index.html` | Yes (all 3 SHA-256 equal) |
| `/works` | 200 — `https://www.vann.my.id/works/` | 200 — `https://www.vann.my.id/works/index.html` | Yes (all 3 SHA-256 equal) |
| `/works/gachastore` | 200 — `https://www.vann.my.id/works/gachastore/` | 200 — `https://www.vann.my.id/works/gachastore/index.html` | Yes (all 3 SHA-256 equal) |
| `/works/helx` | 200 — `https://www.vann.my.id/works/helx/` | 200 — `https://www.vann.my.id/works/helx/index.html` | Yes (all 3 SHA-256 equal) |
| `/works/miru` | 200 — `https://www.vann.my.id/works/miru/` | 200 — `https://www.vann.my.id/works/miru/index.html` | Yes (all 3 SHA-256 equal) |
| `/works/overtunes` | 200 — `https://www.vann.my.id/works/overtunes/` | 200 — `https://www.vann.my.id/works/overtunes/index.html` | Yes (all 3 SHA-256 equal) |
| `/works/parleyai` | 200 — `https://www.vann.my.id/works/parleyai/` | 200 — `https://www.vann.my.id/works/parleyai/index.html` | Yes (all 3 SHA-256 equal) |
| `/works/snapldr` | 200 — `https://www.vann.my.id/works/snapldr/` | 200 — `https://www.vann.my.id/works/snapldr/index.html` | Yes (all 3 SHA-256 equal) |
| `/works/webkreatif` | 200 — `https://www.vann.my.id/works/webkreatif/` | 200 — `https://www.vann.my.id/works/webkreatif/index.html` | Yes (all 3 SHA-256 equal) |
| `/experience/pt-diviza-global-sinergi` | 200 — `https://www.vann.my.id/experience/pt-diviza-global-sinergi/` | 200 — `https://www.vann.my.id/experience/pt-diviza-global-sinergi/index.html` | Yes (all 3 SHA-256 equal) |
| `/experience/freelance-frontend-developer` | 200 — `https://www.vann.my.id/experience/freelance-frontend-developer/` | 200 — `https://www.vann.my.id/experience/freelance-frontend-developer/index.html` | Yes (all 3 SHA-256 equal) |
| `/experience/pt-diviza-global-sinergi/mcu-platform` | 200 — `https://www.vann.my.id/experience/pt-diviza-global-sinergi/mcu-platform/` | 200 — `https://www.vann.my.id/experience/pt-diviza-global-sinergi/mcu-platform/index.html` | Yes (all 3 SHA-256 equal) |
| `/experience/pt-diviza-global-sinergi/pertamina-marine-solutions` | 200 — `https://www.vann.my.id/experience/pt-diviza-global-sinergi/pertamina-marine-solutions/` | 200 — `https://www.vann.my.id/experience/pt-diviza-global-sinergi/pertamina-marine-solutions/index.html` | Yes (all 3 SHA-256 equal) |
| `/experience/freelance-frontend-developer/mantera-murni` | 200 — `https://www.vann.my.id/experience/freelance-frontend-developer/mantera-murni/` | 200 — `https://www.vann.my.id/experience/freelance-frontend-developer/mantera-murni/index.html` | Yes (all 3 SHA-256 equal) |

All 42 variant responses were 200 and each route's canonical, slash, and `index.html` bodies had the same SHA-256. Examples: `/works` was 25,353 bytes with SHA-256 `a3a7b49bb335efa2037c3fc3963bce4f7ec9ad64bdd6227643d57af88b2c1f11` for all three URLs; `/works/gachastore` was 14,581 bytes with SHA-256 `6b22af988268d7de733bc271db23af30a54cf8cc6e6e441f9a7f7224a439a5b2` for all three. With no canonical tag, each route exposes three indexable copies.

## 404 / soft-404 checks

| Input | Status | Redirects | Content-Type | Body |
|---|---:|---:|---|---|
| `/this-page-does-not-exist` | 404 | 0 | `text/plain; charset=utf-8` | `The page could not be found\n\nNOT_FOUND\n\n<request-id>` |
| `/works/does-not-exist` | 404 | 0 | `text/plain; charset=utf-8` | Same Vercel default body |
| `/experience/does-not-exist` | 404 | 0 | `text/plain; charset=utf-8` | Same Vercel default body |

The status requirement passes. No custom 404 page exists: `src/pages` contains no `404.astro`, and the live 404 is Vercel's 79-byte plain-text default rather than an HTML site page.

## Internal links, anchors, and orphans

Extraction from all 14 bodies produced 19 unique same-origin `<a href>` URLs (14 route paths plus 5 home fragments). Fetching each gave **19/19 200**. No internal link had `rel` containing `nofollow`. The four required home anchors are present: `#experience`, `#work`, `#connect`, `#approach`; the additional `#cv` is also present. No expected route is an orphan: inbound unique-source counts range from 1 to 13 (see matrix).

## ClientRouter check

Headless Chrome 158.0.8127.88 with playwright-core 1.65.2 was available and used. A `window.__seoNavMarker` set on `/` survived `/` → `/works` → `/works/gachastore` and Back, confirming client-side navigation rather than full reloads. Observed:

- `/`: title `Stevan Vincent — Full-Stack Developer & AI Engineer`, description present, H1 `Stevan Vincent`, canonical `null`, robots `null`.
- `/works` via ClientRouter: title `Works — Stevan Vincent`, description changed, H1 `null` (0 H1s), canonical `null`.
- `/works/gachastore` via ClientRouter: title `GachaStore — Works — Stevan Vincent`, description changed, H1 `GachaStore`, canonical `null`.
- Back to `/works`: title/description restored, H1 still absent, canonical still `null`.

`CHANGED home->works` = title true, description true, canonical false, H1 true; `CHANGED works->detail` = title true, description true, canonical false, H1 true; `BACK_RESTORED` = title true, description true, canonical true only in the trivial null-equals-null sense, H1 true only because both states lack an H1. No console or page errors were emitted. The full ClientRouter criterion therefore **FAILS** because canonical cannot be asserted and `/works` has no H1.

## Live vs source drift

The live route set exactly matches the 14 source-derived routes. Live titles and descriptions match the current templates and data at:

- `src/layouts/Layout.astro:11-29` (default title/description, `lang="en"`, viewport, title; no canonical or robots meta)
- `src/pages/works.astro:13-22` (works metadata and H2)
- `src/pages/works/[id].astro:30-32` (detail title/description)
- `src/pages/experience/[id].astro:29-31` (experience title/description)
- `src/pages/experience/[id]/[project].astro:43-45` (project title/description)
- `src/data/experience.ts:36,51,72,91,106` (2 experience and 3 project slugs)
- seven `src/data/works/*.json` files (seven work slugs)

The deployment appears current: git HEAD is `2026-12-25T00:32:25+07:00` (17:32 UTC), while live HTML `last-modified` is `2026-12-24 17:37:24 GMT` for `/` and 18:25–18:26 GMT for the other pages. No live/source drift was found. The missing canonical, robots, and sitemap are absent in both source and deployment, so this is a source defect, not stale deployment.

## Hosting headers

All 14 HTML routes returned `content-encoding: br`, `cache-control: public, max-age=0, must-revalidate`, `x-vercel-cache: HIT`, and `strict-transport-security: max-age=63072000`. Representative response:

```
HTTP/2 200
content-type: text/html; charset=utf-8
content-encoding: br
cache-control: public, max-age=0, must-revalidate
x-vercel-cache: HIT
strict-transport-security: max-age=63072000
etag: W/"daa7a5f6f435c129c78236f48bd2a06b"
```

All 11 `/_astro/*.css|js` assets referenced by `/` returned 200 with `content-encoding: br`, `cache-control: public, max-age=31536000, immutable`, and `x-vercel-cache: HIT`. Example: `/_astro/SiteFooter.DR5yDqV8.css` was 200, `text/css; charset=utf-8`, `br`, immutable. No tested immutable asset had a cache blocker.

The font `/fonts/inter-tight-latin.woff2` returned 200, `font/woff2`, 44,872 bytes, but `cache-control: public, max-age=0, must-revalidate`. This is a minor caching opportunity, not an `/_astro` immutable-asset failure. HSTS lacks `includeSubDomains`/`preload`, but HSTS is present and this was not a failed stated criterion.

## Top 5 failures

1. **Critical — canonical is absent on all 14 routes.** No `link rel=canonical` exists in live HTML or source. Every expected route therefore fails the absolute self-canonical requirement, and the duplicate host/path variants have no consolidation signal.
2. **High — robots.txt and sitemap are absent.** `/robots.txt`, `/sitemap.xml`, and `/sitemap-index.xml` all return Vercel 404 `text/plain`; there is no XML sitemap to enumerate the 14 canonical URLs.
3. **High — all URL path variants are indexable duplicates.** For every route, `/route`, `/route/`, and `/route/index.html` return 200 with byte-identical bodies. With no canonical, this creates 42 duplicate-content URLs.
4. **Medium — `/works` has no H1.** The page renders `<h2>All works</h2>` at `src/pages/works.astro:22`; 13/14 routes pass the H1 count.
5. **Medium — three titles exceed 65 characters.** The two experience titles are 88 and 92 chars; Pertamina Marine Solutions is 70 chars. All other titles and all descriptions are unique and within the stated lengths.

Additional non-top-five issues: no meta robots tag on 14/14 routes (low; they remain indexable by default), no custom 404 (low), and `http://vann.my.id` takes two redirects rather than one (low).

## Limitations

- This is a live crawl/indexability audit, not a Search Console index-status or ranking audit.
- No sitemap exists, so XML well-formedness and sitemap URL multiplicity could only be assessed as absent.
- ClientRouter was tested in one headless Chromium desktop path (`/` → `/works` → `/works/gachastore` → Back) with reduced motion; mobile and other browser engines were not tested.
- External destinations and query-string variants were outside scope. Search-engine caching and actual duplicate selection may change over time.
- No repo build was run. The live service was the primary target and the source comparison was read-only.
- One untracked `seo-audit-specs/` directory was already present and was not read or modified.

## Fixes tied to failed checks (no unrelated redesign)

1. Add exactly one absolute self-canonical in `Layout.astro` derived from the canonical deployment origin plus `Astro.url.pathname`; set the canonical origin explicitly so every route emits a stable `https://www.vann.my.id/...` URL. This also lets ClientRouter update canonical during navigation.
2. Add a sitemap generator covering all 14 static routes and a `robots.txt` with `Sitemap: https://www.vann.my.id/sitemap.xml`; verify the generated sitemap returns 200 XML and contains each canonical URL once.
3. Normalise `/route/` and `/route/index.html` to the canonical `/route` form (server redirects, or at minimum a canonical tag plus a single chosen trailing-slash policy); ensure duplicate variants no longer return byte-identical 200 pages.
4. Change the `/works` page heading from `<h2>` to the sole `<h1>` while preserving its existing visual classes and copy.
5. Shorten the three over-limit titles to 15–65 characters without changing the page content.
6. Add an explicit `meta name="robots" content="index,follow"` if the stated one-tag-per-route policy is required even though absence is not a noindex blocker.
7. Add a real `404.astro` page if a branded 404 is required; retain the correct 404 HTTP status.
8. If the literal one-hop requirement applies to bare HTTP apex traffic, configure the edge redirect to send `http://vann.my.id/*` directly to `https://www.vann.my.id/*` rather than HTTP→HTTPS apex followed by apex→www.

## Evidence appendix

### A. Route inventory command

```
$ n=0; while IFS= read -r path; do n=$((n+1)); f=$(printf 'route-%02d' "$n"); printf '%s\n' "$path" > "$f.path"; curl -sS -L --max-time 30 -D "$f.headers" -o "$f.body" -w '%{http_code}\t%{url_effective}\t%{content_type}\t%{size_download}\t%{num_redirects}\n' "https://www.vann.my.id$path" | tee -a route-fetch.tsv; done < routes.txt
```

Output (path pairing preserved in the route-inventory table above):

```
200  https://www.vann.my.id/                                          text/html; charset=utf-8  50485  0
200  https://www.vann.my.id/works                                     text/html; charset=utf-8  25353  0
200  https://www.vann.my.id/works/gachastore                          text/html; charset=utf-8  14581  0
200  https://www.vann.my.id/works/helx                               text/html; charset=utf-8  15122  0
200  https://www.vann.my.id/works/miru                               text/html; charset=utf-8  15123  0
200  https://www.vann.my.id/works/overtunes                          text/html; charset=utf-8  15153  0
200  https://www.vann.my.id/works/parleyai                           text/html; charset=utf-8  15244  0
200  https://www.vann.my.id/works/snapldr                            text/html; charset=utf-8  15507  0
200  https://www.vann.my.id/works/webkreatif                         text/html; charset=utf-8  15197  0
200  https://www.vann.my.id/experience/pt-diviza-global-sinergi      text/html; charset=utf-8  18549  0
200  https://www.vann.my.id/experience/freelance-frontend-developer  text/html; charset=utf-8  16942  0
200  https://www.vann.my.id/experience/pt-diviza-global-sinergi/mcu-platform text/html; charset=utf-8 16716 0
200  https://www.vann.my.id/experience/pt-diviza-global-sinergi/pertamina-marine-solutions text/html; charset=utf-8 14980 0
200  https://www.vann.my.id/experience/freelance-frontend-developer/mantera-murni text/html; charset=utf-8 15766 0
```

### B. Discovery evidence

```
$ for path in /robots.txt /sitemap.xml /sitemap-index.xml; do name=$(echo "$path" | sed 's|/|_|g; s|^_$|root|; s|^_||'); curl -sS -L --max-time 30 -D "$name.headers" -o "$name.body" -w 'status=%{http_code} final=%{url_effective} type=%{content_type} bytes=%{size_download} redirects=%{num_redirects}\n' "https://www.vann.my.id$path"; done
status=404 final=https://www.vann.my.id/robots.txt type=text/plain; charset=utf-8 bytes=79 redirects=0
status=404 final=https://www.vann.my.id/sitemap.xml type=text/plain; charset=utf-8 bytes=79 redirects=0
status=404 final=https://www.vann.my.id/sitemap-index.xml type=text/plain; charset=utf-8 bytes=79 redirects=0
```

Bodies: `The page could not be found`, blank line, `NOT_FOUND`, blank line, Vercel request ID. There is no sitemap XML, so "well-formed XML with every canonical URL exactly once" is not satisfied and cannot be meaningfully parsed.

### C. Metadata and status extraction

The parser counted `<title>`, `meta[name=description]`, `meta[name=robots]`, `h1`, `link[rel=canonical]`, `<html lang>`, and viewport tags in every saved body. Key output:

```
PATH\tTITLE_CT\tTITLE_LEN\tDESC_CT\tDESC_LEN\tH1_CT\tCANON_CT\tROBOTS_CT\tLANG\tVIEWPORT_CT
/	1	51	1	96	1	0	0	en	1
/works	1	22	1	97	0	0	0	en	1
/experience/pt-diviza-global-sinergi	1	88	1	147	1	0	0	en	1
/experience/freelance-frontend-developer	1	92	1	153	1	0	0	en	1
/experience/pt-diviza-global-sinergi/pertamina-marine-solutions	1	70	1	83	1	0	0	en	1

title unique=14 routes=14 duplicates={}
description unique=14 routes=14 duplicates={}
```

All 14 paths have `TITLE_CT=1`, `DESC_CT=1`, `LANG=en`, `VIEWPORT_CT=1`; all 14 have `CANON_CT=0` and `ROBOTS_CT=0`. H1 count is 1 except `/works` = 0.

### D. Canonical/noindex/no-follow grep

```
$ for f in route-*.body; do grep -Eio 'noindex|nofollow|rel="canonical"|rel=canonical' "$f"; done
NONE for all 14 routes

$ grep -Hin 'x-robots-tag' route-*.headers 404-*.headers
NONE (exit 1)
```

The 19 internal URLs had `NOFOLLOW_NONZERO` empty. All four required fragment targets were `OK=True`, including `/ -> /#experience`, `/ -> /#work`, `/ -> /#connect`, `/ -> /#approach`; `/ -> /#cv` also passed.

### E. Unknown-route evidence

```
$ for path in /this-page-does-not-exist /works/does-not-exist /experience/does-not-exist; do key=$(echo "$path" | sed 's|/|_|g; s|^_||'); curl -sS --max-time 30 -D "404-$key.headers" -o "404-$key.body" -w 'status=%{http_code} final=%{url_effective} type=%{content_type} bytes=%{size_download} redirects=%{num_redirects}\n' "https://www.vann.my.id$path"; done
/this-page-does-not-exist       404 0 text/plain; charset=utf-8 79
/works/does-not-exist           404 0 text/plain; charset=utf-8 79
/experience/does-not-exist      404 0 text/plain; charset=utf-8 79
```

The exact body was Vercel's `The page could not be found\n\nNOT_FOUND\n\n<request-id>`; there is no custom 404 page.

### F. Redirect/variant evidence

`redirect_chain.sh` followed one hop at a time and captured `http_code`, `redirect_url`, `Location`, type, and bytes. The matrix above records the exact chains. The variant crawl used:

```
while IFS= read -r path; do base="https://www.vann.my.id$path"; for variant in canonical slash index; do case "$variant" in canonical) u="$base";; slash) u="${base%/}/";; index) if [ "$path" = "/" ]; then u="https://www.vann.my.id/index.html"; else u="$base/index.html"; fi;; esac; curl -sS --max-time 30 -o var.tmp -w '%{http_code}\t%{url_effective}\n' "$u"; sha256sum var.tmp; done; done < routes.txt
```

Result: 42/42 responses were 200; every canonical/slash/index triple had one identical SHA-256. The full 42-row TSV is in `/tmp/seo-audit/worker-0cd20e87/variant-matrix.tsv`. Case test `/Works` returned 404, so case sensitivity is correct.

### G. Internal-link evidence

```
UNIQUE_INTERNAL_URLS 19
non-200=0
NOFOLLOW_NONZERO
  (none)
```

Inbound unique-source counts from the matrix: home 13, works 8, GachaStore 3, Helx 3, Miru 2, Overtunes 2, ParleyAi 2, Snapldr 3, WebKreatif 2, Diviza 4, Freelance 3, MCU 2, Pertamina 2, Mantera 1. No orphan route.

### H. ClientRouter evidence

```
home-initial: {"url":"https://www.vann.my.id/","title":"Stevan Vincent — Full-Stack Developer & AI Engineer","titles":1,"description":"Stevan Vincent, full-stack developer and AI engineer based in Indonesia, BSD, Tangerang Selatan.","canonical":null,"canonicallinks":0,"h1":"Stevan Vincent","h1s":1,"marker":"client-router-alive"}
works-client-nav: {"url":"https://www.vann.my.id/works","title":"Works — Stevan Vincent","titles":1,"description":"Projects by Stevan Vincent, full-stack developer and AI engineer based in BSD, Tangerang Selatan.","canonical":null,"canonicallinks":0,"h1":null,"h1s":0,"marker":"client-router-alive"}
gachastore-client-nav: {"url":"https://www.vann.my.id/works/gachastore","title":"GachaStore — Works — Stevan Vincent","titles":1,"description":"An automated B2C marketplace with more than 7,200 successful transactions and a 97% success rate.","canonical":null,"canonicallinks":0,"h1":"GachaStore","h1s":1,"marker":"client-router-alive"}
works-after-back: {"url":"https://www.vann.my.id/works","title":"Works — Stevan Vincent","canonical":null,"canonicallinks":0,"h1":null,"h1s":0,"marker":"client-router-alive"}
EVENTS []
CHANGED home->works {"title":true,"description":true,"canonical":false,"h1":true}
CHANGED works->detail {"title":true,"description":true,"canonical":false,"h1":true}
BACK_RESTORED {"title":true,"description":true,"canonical":true,"h1":true}
```

The last `canonical:true` is null-to-null and the H1 `true` is absence-to-absence at `/works`; neither satisfies the intended assertion.

### I. Header evidence

Command used `curl -sS -H 'Accept-Encoding: gzip, deflate, br' -D - -o /dev/null`. All 14 HTML routes had:

```
content-encoding: br
cache-control: public, max-age=0, must-revalidate
x-vercel-cache: HIT
strict-transport-security: max-age=63072000
```

All 11 `/_astro/*.js` and CSS files listed in `astro-assets.txt` had:

```
status=200
content-encoding: br
cache-control: public, max-age=31536000, immutable
x-vercel-cache: HIT
```

Full tables are in `cache-matrix.tsv` and `asset-cache.tsv`.

### J. Drift and safety evidence

```
$ git branch --show-current
next
$ git status --porcelain=v1
?? seo-audit-specs/
$ git log -1 --date=iso-strict --format='%H%n%ad%n%s'
d066f52b0a7ac5887f0a884c264cbd4301d18617
2026-12-25T00:32:25+07:00
fix(brand): serve favicon from cache-safe assets
```

No source file was edited, created, deleted, or staged by this audit. Work products are confined to `/tmp/seo-audit/worker-0cd20e87/` and this report at `/tmp/seo-audit/test-01-crawl.md`.
