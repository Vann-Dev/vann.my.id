# Technical SEO, Crawlability & Indexability Audit — vann.my.id

- **Audited:** 2026-12-25 01:24–01:34 WIB (2026-12-24 18:24–18:34 UTC), branch `next` @ `/home/vann/Projects/vannmyid`
- **Stack verified:** Astro 7.4.14, Tailwind CSS 4.3.5, @astrojs/react 7.1.9, GSAP 3.15.1, Node 24.16.0, pnpm 10.34.4
- **Method:** live curl (HTTP/2), a 14-route breadth-first crawl from `/`, headless Chromium 1259 (Playwright 1.66.1) with JS on and off, plus an isolated build in `/tmp/seo-audit/build-tech` and a fix-validation build in `/tmp/seo-audit/build-tech-fix`.
- **Repo state:** read-only. No repo files were edited, created, deleted or staged. Only `/tmp/seo-audit/**` was written.

---

## 1. Verdict and score

**Verdict: Needs work (60/100).** The site is fast, fully server-rendered, and genuinely crawlable: all 14 public routes return HTTP 200, all are reachable from the homepage, there are no dead internal links, unknown routes correctly return a real 404 (not a soft 404 or SPA shell), and every route has a unique title and description. The fundamental indexing plumbing is missing, however: **no canonical tags, no sitemap, no robots.txt, no `site` in Astro config, no custom 404, and byte-identical duplicate URL forms**. These are cheap, high-leverage fixes.

| Area | Weight | Score | Why |
|---|---:|---:|---|
| Crawl controls (robots/sitemap/llms) | 20 | 5 | robots.txt, sitemap.xml, sitemap-index.xml and llms.txt all 404 |
| Canonicity / URL forms | 20 | 5 | 0 canonical tags; `/works`, `/works/`, `/works/index.html` are identical 200 pages |
| Indexability / error handling | 20 | 14 | Real 404 status and no SPA fallback; but no custom 404 page |
| Route inventory / internal links | 15 | 15 | 14/14 routes 200, all reachable, 0 dead links, anchors resolve |
| HTML delivery / rendering | 15 | 13 | Full content in server HTML; ClientRouter updates head; minor heading issue |
| Hosting / headers / perf | 10 | 8 | HTTP/2, Brotli, 70–90 ms TTFB; asset caching and some headers weak |
| **Total** | **100** | **60** | |

---

## 2. Findings

| ID | Severity | Issue | Evidence | Impact | Fix |
|---|---|---|---|---|---|
| **TS-01** | **High** | No canonical link on any page, and `site` is not configured, so none can be generated reliably. | `Layout.astro:19–30` emits title/description/icons but no `<link rel="canonical">`. `astro.config.mjs:8–13` has no `site`. Live HTML for `/`, `/works`, `/works/gachastore`, `/experience/pt-diviza-global-sinergi`, `/experience/.../mantera-murni`: 0 canonical tags each. Fresh build: `dist/index.html` and `dist/works/index.html` contain 0 canonical tags. | Duplicate forms (`/works` vs `/works/` vs `/works/index.html`, query strings, any alternate hostname) each stand as independent URLs. Google must guess which to index; link equity and reporting are split. | Add `site: 'https://www.vann.my.id'` to `astro.config.mjs` and a canonical in `Layout.astro` (code in §10). Source validation: after the fix the built home emitted `https://www.vann.my.id/` and the project page emitted `https://www.vann.my.id/experience/pt-diviza-global-sinergi/mcu-platform`. |
| **TS-02** | **High** | Directory routes serve both with and without a trailing slash, and the raw `index.html` path also serves 200 with the *same bytes*. No URL form is canonicalised. | `https://www.vann.my.id/works`, `/works/` and `/works/index.html` all return `HTTP/2 200` and the **identical MD5** `cf7492785ec71ce2f82b5b1bddc769ef`. Same pattern for `/works/gachastore/`, `/experience/pt-diviza-global-sinergi/` (all 200). `/index.html` is also 200. `/[id].astro`/`[project].astro` build to `index.html` directories. `astro.config.mjs` has no `trailingSlash`; no `vercel.json` exists. | Classic duplicate-content and crawl-budget waste; with no canonical (TS-01) Google can pick the wrong variant. External links using trailing slashes will not consolidate. | Set `trailingSlash: 'never'` in Astro **and** enforce at Vercel with `vercel.json` `"trailingSlash": false`, then canonicalise (TS-01). See §10 for both files. Astro-only config does not add edge redirects for static output. |
| **TS-03** | **High** | No XML sitemap exists at any conventional path. | Live: `/sitemap.xml`, `/sitemap-index.xml` → `HTTP/2 404`, `content-type: text/plain`, body `The page could not be found\n\nNOT_FOUND`. `public/` contains no sitemap. `package.json` has no `@astrojs/sitemap`. Fresh build in `/tmp`: no `dist/sitemap*.xml`. | Slower discovery of the 7 work and 5 experience/project URLs; no sitemap to submit in Search Console/Bing; new pages rely entirely on links. | `pnpm add @astrojs/sitemap`, add `sitemap()` to `integrations`, set `site` (TS-01). Validated in `/tmp/seo-audit/build-tech-fix`: emits `sitemap-index.xml` + `sitemap-0.xml` with exactly 14 `<loc>` entries, zero trailing slashes, and no 404 page. @astrojs/sitemap 3.7.8 has no peerDependency constraint and built successfully with Astro 7.4.14. |
| **TS-04** | **Medium** | `robots.txt` is missing; there is no `Sitemap:` declaration and no explicit crawler policy. | Live `/robots.txt` → `HTTP/2 404`, `x-vercel-error: NOT_FOUND`. Apex `https://vann.my.id/robots.txt` → 308 to www → 404 (2 requests). `public/robots.txt` absent; build output has none. | Crawling is allowed by default, so this is **not** a blocker, but bots get no sitemap hint and there is no explicit policy (including for AI crawlers). It also produces avoidable 404 noise. | Add `src/pages/robots.txt.ts` (code in §10), validated to emit exactly `User-agent: * / Allow: / / Sitemap: https://www.vann.my.id/sitemap-index.xml`. |
| **TS-05** | **Medium** | No custom 404 page. Unknown routes return Vercel’s plain-text error page. | `/Works`, `/works/does-not-exist`, `/experience/nonexistent`, `/some-random-path-xyz` → `HTTP/2 404`, `content-type: text/plain; charset=utf-8`, body `The page could not be found\n\nNOT_FOUND\nsin1::…`, `x-vercel-error: NOT_FOUND`. `src/pages/404.astro` does not exist; fresh build has no `dist/404.html`. | Status code is correct (good — no soft 404), but users get an unbranded dead end with no navigation. Weak trust/UX and no recovery path. | Add `src/pages/404.astro` (code in §10). Astro emits `dist/404.html`, which Vercel serves for unknown paths while preserving the 404 status. Validated: 15 pages built including `404.html`. Add `noindex` and omit the canonical on that page. |
| **TS-06** | **Medium** | `/works` has no `<h1>`; the page starts at `<h2>All works</h2>`. | `src/pages/works.astro:22` is `<h2 class="works-title …">All works</h2>`. Live `https://www.vann.my.id/works`: 0 `<h1>` tags (also 0 with JS disabled). Other templates each have exactly one h1. | Weakest topical heading on the main index of all projects; inconsistent document outline. | Change that element to `<h1>` and keep the classes. One h1 per page. |
| **TS-07** | **Medium** | Apex→www redirect takes two hops from plain HTTP, and permanent redirects mix 301 and 308. Apex is Cloudflare-proxied while www is direct Vercel. | `http://vann.my.id/` → `301 https://vann.my.id/` (server: cloudflare) → `308 https://www.vann.my.id/` (server: cloudflare, `x-vercel-id`, `refresh: 0;url=…`). `http://www.vann.my.id/` → `308 https://www.vann.my.id/` (server: Vercel). `https://vann.my.id/` → `308 https://www.vann.my.id/`. DNS: apex A → 172.67.209.182 / 104.21.45.50 (Cloudflare); www CNAME → cname.vercel-dns.com. www responses have no `cf-ray`. | Extra round trip for every HTTP apex hit; mixed signal types; any future host change requires edits in two control planes. Not an indexing blocker. | Keep `https://www.vann.my.id` as canonical. In Cloudflare, add one Redirect Rule that sends **both** `http://vann.my.id/*` and `https://vann.my.id/*` directly to `https://www.vann.my.id/$1` with **301**, before “Always Use HTTPS”. Result: one hop. |
| **TS-08** | **Low** | No Open Graph, Twitter Card, or JSON-LD structured data. | All sampled pages: 0 `property="og:*"` tags, 0 `application/ld+json` blocks. Layout head ends at `Layout.astro:29`. No obvious 1200×630 social card in `public/images`. | No control over LinkedIn/X/Slack previews; no Person/ProfilePage entity markup for Google. Does not block crawling or indexing. | Add `og:title`, `og:description`, `og:type`, `og:url` (canonical) and `twitter:card` in `Layout.astro`; create a real 1200×630 image before adding `og:image`. Optionally add a `Person` JSON-LD block with name, jobTitle, url, sameAs (GitHub/LinkedIn already linked on the home page). |
| **TS-09** | **Low** | Public images and fonts are served with `cache-control: public, max-age=0, must-revalidate`; only hashed `/_astro/*` is immutable. | `/images/gachastore-dashboard.png` and `/fonts/inter-tight-latin.woff2` → 200 with `cache-control: public, max-age=0, must-revalidate` (`x-vercel-cache: HIT`). `/_astro/ClientRouter…js` → `public, max-age=31536000, immutable`, Brotli. | Repeat visits revalidate every image/font; slower LCP/CLS-adjacent experience. Not a crawl issue. | Add Vercel `headers` rules for `/images/(.*)` and `/fonts/(.*)` (code in §10). Do not change hashed `_astro` behaviour. |
| **TS-10** | **Low** | Five of seven work pages are marked archived but remain fully indexable and listed alongside active work. | `src/data/works/*.json`: `helx`, `miru`, `overtunes`, `parleyai`, `webkreatif` have `"archived": true`; `/works` renders all 7 (`WorkList.astro:19–54`). All 7 return 200, none has noindex. | Minor index-bloat / mixed-intent risk if archived work is low value. Only 14 URLs total, so impact is small and arguably intentional for a portfolio. | Editorial decision. If archived pages should not rank, pass `noindex={archived}` from `works/[id].astro:30–33` and exclude them from the sitemap; otherwise leave as-is. |
| **TS-11** | **Low** | Two experience titles exceed typical SERP width; `/works` title is unusually short. | Live title lengths: `/experience/pt-diviza-global-sinergi` = 88 chars, `/experience/freelance-frontend-developer` = 92 chars; `/works` = 22 chars. Source templates: `experience/[id].astro:30`, `works.astro:14`. | Truncation in results; weaker query matching on the short works title. | Shorten to e.g. `` `${role} — ${company} — Stevan Vincent` `` and use “Selected Works — Stevan Vincent” for `/works`. |
| **TS-12** | **Info** | `llms.txt` is absent. | `https://www.vann.my.id/llms.txt` → 404. | No standard search-engine requirement; optional AI-crawler aid only. | Optional: add `public/llms.txt` or a route. Not needed for Google/Bing indexing. |
| **TS-13** | **Info** | Security headers are limited to HSTS; no CSP, `X-Content-Type-Options`, `Referrer-Policy`, or `Permissions-Policy`. | www and apex send `strict-transport-security: max-age=63072000`; no other security headers were present. | Trust/security hardening only; no direct crawl impact. | Optional `headers` block in `vercel.json`; keep HSTS and consider `includeSubDomains` only after verifying all subdomains (cv.vann.my.id exists). |
| **TS-14** | **Info** | The home h1’s `textContent` is letter-doubled; its rendered/accessible text is correct. | `Hero.astro:31–57` renders each base letter plus an `aria-hidden` glitch duplicate. Chromium: `h1.textContent` = `SStteevvaannVViinncceenntt`, `h1.innerText` = `Stevan Vincent`. | Not a defect for Google (rendered text/accessibility tree are correct), but naive `textContent` scrapers can misread it. | No change required; the duplicates are already `aria-hidden`. |

---

## 3. Crawl controls (Q1)

| URL | Status | Content / headers |
|---|---|---|
| `https://www.vann.my.id/robots.txt` | **404** | `text/plain; charset=utf-8`, 79 bytes: `The page could not be found\n\nNOT_FOUND\n…`, `x-vercel-error: NOT_FOUND` |
| `https://www.vann.my.id/sitemap.xml` | **404** | same Vercel plain-text 404 |
| `https://www.vann.my.id/sitemap-index.xml` | **404** | same |
| `https://www.vann.my.id/llms.txt` | **404** | same |
| `https://vann.my.id/robots.txt` | 308→www then 404 | one extra hop before the 404 |
| `https://www.vann.my.id/favicon.svg` | 200 | `image/svg+xml` |
| `https://www.vann.my.id/favicon.ico` | 200 | `image/vnd.microsoft.icon` |
| `https://www.vann.my.id/_astro/ClientRouter…js` | 200 | `application/javascript`, `content-encoding: br`, `cache-control: public, max-age=31536000, immutable` |

- `public/` contains fonts, images and two favicon pairs, but **no** `robots.txt`, sitemap or `llms.txt` (`find public -maxdepth 2 -type f`).
- `astro.config.mjs:8–13` has **no `site`**, no `trailingSlash`, and only the React integration. `package.json` has no sitemap package.
- A fresh build (same lockfile) produced 14 HTML pages and **no** robots/sitemap/404 artifacts.
- Astro 7 does not generate a sitemap on its own; `@astrojs/sitemap` is a separate integration. With `site` configured, `sitemap()` generated `sitemap-index.xml` pointing at `sitemap-0.xml` containing exactly 14 URLs (verified in `/tmp/seo-audit/build-tech-fix`).

**Required config:** `site: 'https://www.vann.my.id'` is the root prerequisite — it feeds the sitemap, canonical URLs and any absolute internal URL. Without it, `Astro.site` is `undefined` and canonical/sitemap helpers cannot work.

---

## 4. Canonicity and hosts (Q2)

**Canonical tags:** none. `Layout.astro:19–30` has no canonical element; live checks on all five templates and a fresh build of `/` and `/works` show 0 occurrences.

**Hosts and redirects (verified):**

| Request | Response | Chain |
|---|---|---|
| `http://vann.my.id/` | 301 | → `https://vann.my.id/` → 308 → `https://www.vann.my.id/` (**2 hops**) |
| `https://vann.my.id/` | 308 | → `https://www.vann.my.id/` (1 hop) |
| `http://www.vann.my.id/` | 308 | → `https://www.vann.my.id/` (1 hop) |
| `https://www.vann.my.id/` | 200 | canonical host, HTTP/2 |
| `https://www.vann.my.id//works` | 308 | → `/works` (path normalisation, good) |
| `https://www.vann.my.id/works/` | 200 | duplicate bytes vs `/works` |
| `https://www.vann.my.id/works/index.html` | 200 | duplicate bytes vs `/works` |
| `https://www.vann.my.id/Works` | 404 | case-sensitive (good) |
| `https://www.vann.my.id/works/GachaStore` | 404 | case-sensitive (good) |
| `https://www.vann.my.id/works?x=1` | 200 | same page; canonical needed |
| `https://www.vann.my.id/works.html` | 404 | no `.html` alias (good) |

- **Canonical host recommendation:** `https://www.vann.my.id`. It is the only host that returns 200; apex permanently redirects. Keep it consistent in `site`, sitemap, canonical, OG URLs and internal links.
- **Trailing-slash policy recommendation:** **no trailing slash** (`/works`, `/works/<id>`), matching every internal link in the generated HTML. Enforce with `trailingSlash: 'never'` **and** Vercel `trailingSlash: false`; canonical must also strip a trailing slash.
- **Cloudflare/Vercel split:** apex is Cloudflare-proxied (A records 172.67.209.182 / 104.21.45.50; `cf-ray`, `server: cloudflare`), www is direct Vercel (CNAME `cname.vercel-dns.com`; `server: Vercel`, no `cf-ray`). Any Cloudflare bot/WAF policy therefore does not apply to the canonical host.
- **Redirect types:** 301 (Cloudflare HTTP→HTTPS) and 308 (Vercel apex→www) are both permanent and treated as such by Google, but standardising on 301 and collapsing the chain is cleaner.

---

## 5. Indexability (Q3)

- **Meta robots:** 0 occurrences on every sampled route. No `noindex`/`nofollow`.
- **X-Robots-Tag:** absent on `/`, `/works`, `/works/gachastore`, both experience templates.
- Therefore all 14 routes are indexable by default (correct for public portfolio pages).
- **Unknown routes:** real `HTTP 404` from Vercel with `x-vercel-error: NOT_FOUND`; content-type `text/plain`. No soft 404, no 200 shell.
- **SPA fallback risk:** none observed. `/some-random-path-xyz`, `/works/does-not-exist`, `/experience/nonexistent`, `/Works` all 404. Astro is static output, so requests are served from the filesystem; there is no catch-all rewrite.
- **5xx:** none observed during the audit.
- **Custom 404:** absent (`src/pages/404.astro` missing; no `dist/404.html`). The 404 status is right, but the page is an unbranded Vercel plain-text body.

---

## 6. Route inventory and internal link graph (Q4)

**Fresh build:** “14 page(s) built” (`/tmp/seo-audit/build.log`). Crawl from `/`: 14 visited, 14×200, **0 dead internal links**.

| URL | Source template | Live | In sitemap | Canonical | Indexable | Internal links in* |
|---|---|---:|---:|---:|---:|---:|
| `/` | `src/pages/index.astro` | 200 | N | N | Y | 13 |
| `/works` | `src/pages/works.astro` | 200 | N | N | Y | 8 |
| `/works/gachastore` | `works/[id].astro` + `getWorks()` | 200 | N | N | Y | 3 |
| `/works/helx` | same | 200 | N | N | Y | 3 |
| `/works/miru` | same | 200 | N | N | Y | 2 |
| `/works/overtunes` | same | 200 | N | N | Y | 2 |
| `/works/parleyai` | same | 200 | N | N | Y | 2 |
| `/works/snapldr` | same | 200 | N | N | Y | 3 |
| `/works/webkreatif` | same | 200 | N | N | Y | 2 |
| `/experience/pt-diviza-global-sinergi` | `experience/[id].astro` | 200 | N | N | Y | 4 |
| `/experience/freelance-frontend-developer` | same | 200 | N | N | Y | 3 |
| `/experience/pt-diviza-global-sinergi/mcu-platform` | `experience/[id]/[project].astro` | 200 | N | N | Y | 2 |
| `/experience/pt-diviza-global-sinergi/pertamina-marine-solutions` | same | 200 | N | N | Y | 2 |
| `/experience/freelance-frontend-developer/mantera-murni` | same | 200 | N | N | Y | 1 |

\* Distinct pages linking to the route, excluding self-links; computed from the BFS edge graph. “In sitemap = N” because no sitemap exists, not because pages are excluded.

**Sources:** 7 work slugs come from `src/data/works/*.json` via the glob loader; 2 experience slugs and 3 project slugs come from `src/data/experience.ts`.

**What links where:**
- Home → `/works`, `/works/gachastore`, `/works/helx`, `/works/snapldr`, `/experience/pt-diviza-global-sinergi`, `/experience/freelance-frontend-developer`.
- `/works` → all 7 work pages.
- Each work page → `/works` (“All works”) and the next work.
- Each experience page → its projects, the other experience, and `/`.
- Each project page → its parent experience, the next project and `/`.
- **Orphans:** none. All 14 routes are reachable from `/`; deepest click depth is 2 (`/works/<id>`, `/experience/<id>/<project>`).
- **Dead internal links:** none (14/14 200).

**Home anchors — all targets exist:**

| Anchor | Target | Linked from |
|---|---|---|
| `#work` | `index.astro:50` | header `SiteHeader.astro:16`, mobile menu |
| `#experience` | `WorkExperience.astro:5` | header `:20`, mobile menu |
| `#approach` | `index.astro:27` | header `:24`, mobile menu |
| `#cv` | `CvSection.astro:5` | header `:31`, mobile menu |
| `#connect` | `ConnectSection.astro:5` | header `:35`, mobile menu |
| `#contact` | `SiteFooter.astro:1` | footer only |

Subpages pass `base="/"`, so their nav emits `/#work`, `/#experience`, etc. (verified in live HTML). All resolve.

**Navigation gap (low):** the header’s “Work” item points to `/#work`, not `/works`. `/works` is reachable only via the home “See all works” CTA and the “All works” back-link on each work page. Not an orphan, but the main index is not in the primary nav.

---

## 7. HTML delivery and ClientRouter (Q5)

- **Core content is in the initial HTML.** `curl https://www.vann.my.id/` returns 50,485 bytes and contains “Selected works”, “GachaStore”, “PT Diviza Global Sinergi”, “Connect”, “CV”. Work/experience pages contain their full summaries and descriptions in raw HTML. No client fetch is required for primary copy.
- **No-JS rendering works.** With JavaScript disabled, `/works` had 747 characters of body text, all 7 work links and the archive labels; the loader is hidden by `@media (scripting: none) { #page-loader { display: none } }` (`global.css:63–67`). `/` likewise rendered its hero and sections.
- **No JS-only content that blocks extraction.** GSAP only animates already-present elements. The initial loader is a full-screen overlay but is removed by JS and CSS-hidden when scripting is unavailable.
- **ClientRouter navigation verified in Chromium:**
  - Click `/` → `/works`: `performance.getEntriesByType('navigation').length` stayed **1** and a `window` flag set before the click persisted, proving client-side routing. Title changed from “Stevan Vincent — Full-Stack Developer & AI Engineer” to “Works — Stevan Vincent”; description changed to the works description.
  - Click `/works` → `/works/gachastore`: same single navigation entry; title became “GachaStore — Works — Stevan Vincent”; description became the project summary.
  - Back navigation restored the works title/description.
  - Canonical was `null` at every step because none exists.
- **Canonical behaviour after a fix:** Astro’s `swapHeadElements` removes every non-persisted head element and appends the new document’s head (`@astrojs/runtime/dist/internal/transitions/swap-functions.js:62–107`). A normal `<link rel="canonical">` in `Layout.astro` will therefore be replaced on each route change — verified indirectly by the title/description updates, which use the same mechanism. Do **not** add `transition:persist` to the canonical.
- **H1 text:** home `h1.textContent` is `SStteevvaannVViinncceenntt` because each letter has an `aria-hidden` glitch twin; `h1.innerText` and the accessibility tree are `Stevan Vincent`. Not an SEO defect, but a caveat for naive extraction tools. `/works` genuinely has no h1 (TS-06).

---

## 8. URL structure, language, duplicates, bloat (Q6)

- **URL structure is good:** lowercase, hyphenated, descriptive slugs; flat work URLs (`/works/<work>`), nested experience/project URLs (`/experience/<company>/<project>`); no IDs, no parameters, no dates. Deepest path is 3 segments.
- **Language:** `<html lang="en">` on all templates; body copy is English. No `hreflang`/alternate tags — correct for a single-language site. The business is Indonesia-based, but that is location data, not a second language version. No `lang="id"` page exists, so hreflang is unnecessary.
- **Duplicate listings:** the same featured work appears on `/` and `/works` (expected navigation, not duplicate pages). `/works` lists all 7 works including 5 archived ones.
- **Index bloat:** 14 public URLs total. This is small; no pagination, tag, author or search-result URLs. The only real duplication is the URL-form issue (TS-02), not page count.
- **Indexable utility/error URLs:** `/index.html`, `/works/index.html` return 200 with the same bytes — should be canonicalised or redirected. `.html` aliases (`/works.html`) correctly 404.

---

## 9. Hosting, caching and headers (Q7)

| Check | Result |
|---|---|
| TLS/HTTP | HTTPS works on www and apex; **HTTP/2** on all successful HTML responses (curl `%{http_version}=2`) |
| HTTP/3 | Advertised on apex via `alt-svc: h3=":443"; ma=86400`; not verifiable here (curl lacks HTTP/3 support and fell back to HTTP/2) |
| Compression | HTML, JS and CSS served with `content-encoding: br` when requested; woff2 is already compressed |
| TTFB (from Jakarta) | `/` 72–83 ms; `/works` 67–91 ms; `/works/gachastore` 65–73 ms; total 66–94 ms |
| HTML cache | `cache-control: public, max-age=0, must-revalidate`, `x-vercel-cache: HIT`, `age` up to ~3060 s |
| Hashed assets | `/_astro/*` → `public, max-age=31536000, immutable`; Brotli |
| Images/fonts | `public, max-age=0, must-revalidate` (inefficient browser caching) |
| 404 cache | `public, max-age=0, must-revalidate` |
| HSTS | `strict-transport-security: max-age=63072000` on www and apex |
| Other security headers | No CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` observed |
| Server/edge | www: `server: Vercel`, no `cf-ray`; apex: `server: cloudflare` with `cf-ray`, `cf-cache-status`, `x-vercel-id` |
| SPA fallback | none; unknown paths are real Vercel 404s |

Crawling is not impeded by hosting. The only performance-adjacent concerns are unhashed image/font revalidation and the HTML `max-age=0` policy (edge still serves HIT; not a crawl problem). Security headers affect trust/defence-in-depth, not indexability.

---

## 10. Concrete Astro 7 fixes (validated in `/tmp/seo-audit/build-tech-fix`)

### 10.1 `astro.config.mjs`

```js
// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.vann.my.id',
  trailingSlash: 'never',
  integrations: [react(), sitemap()],
  vite: { plugins: [tailwindcss()] },
});
```

Install with `pnpm add @astrojs/sitemap`. Validation result: 15 pages built (14 + 404), `sitemap-index.xml` + `sitemap-0.xml` with 14 URLs, all without trailing slashes.

### 10.2 Canonical in `src/layouts/Layout.astro`

```astro
---
import '../styles/global.css';
// …existing imports…
interface Props {
  title?: string;
  description?: string;
  noindex?: boolean;
}
const {
  title = 'Stevan Vincent — Full-Stack Developer & AI Engineer',
  description = 'Stevan Vincent, full-stack developer and AI engineer based in Indonesia, BSD, Tangerang Selatan.',
  noindex = false,
} = Astro.props;
const canonical = new URL(Astro.url.pathname.replace(/\/+$/, '') || '/', Astro.site);
---
<head>
  <!-- …existing meta… -->
  {noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={canonical.href} />}
</head>
```

Validated output: `/` → `https://www.vann.my.id/`, `/works` → `https://www.vann.my.id/works`, project page → `https://www.vann.my.id/experience/pt-diviza-global-sinergi/mcu-platform`. The trailing-slash strip keeps canonical aligned with the `never` policy.

### 10.3 `src/pages/robots.txt.ts`

```ts
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site)}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
```

Validated output:

```
User-agent: *
Allow: /

Sitemap: https://www.vann.my.id/sitemap-index.xml
```

### 10.4 `src/pages/404.astro`

```astro
---
import Layout from '../layouts/Layout.astro';
---
<Layout
  title="Page not found — Stevan Vincent"
  description="The page you are looking for does not exist."
  noindex
>
  <main class="shell flex min-h-svh flex-col justify-center">
    <h1 class="m-0 text-[clamp(2.5rem,8vw,6rem)] font-medium tracking-[-0.04em]">404</h1>
    <p class="mt-4 text-muted">This page does not exist. <a class="underline" href="/">Go home</a>.</p>
  </main>
</Layout>
```

Validated: build emits `dist/404.html` (15 pages total). With `noindex`, the 404 page gets `noindex` instead of a `/404` canonical. Vercel serves it for unknown paths while keeping the 404 status.

### 10.5 Trailing slash and asset caching: `vercel.json`

```json
{
  "trailingSlash": false,
  "headers": [
    {
      "source": "/images/(.*)",
      "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }]
    },
    {
      "source": "/fonts/(.*)",
      "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }]
    }
  ]
}
```

`trailingSlash: false` is required at the edge; Astro’s static build alone still emits `works/index.html`, and live Vercel currently serves `/works` and `/works/` as 200. This Vercel setting is documented but was **not** deployed/verified in this read-only audit.

### 10.6 `/works` h1

`src/pages/works.astro:22`:

```astro
<h1 class="works-title m-0 text-[clamp(2rem,4.4vw,3.75rem)] font-medium leading-none tracking-[-0.035em]">All works</h1>
```

### 10.7 Host redirect (Cloudflare)

Keep `https://www.vann.my.id` canonical. Add a Cloudflare Redirect Rule matching both `http://vann.my.id/*` and `https://vann.my.id/*`, destination `https://www.vann.my.id/$1`, status **301**, evaluated before “Always Use HTTPS”. That collapses the current `301 → 308` chain to one hop. Leave the Vercel apex→www redirect as a fallback.

### 10.8 Metadata enrichment (optional)

```astro
<meta property="og:type" content="website" />
<meta property="og:title" content={title} />
<meta property="og:description" content={description} />
<meta property="og:url" content={canonical.href} />
<meta name="twitter:card" content="summary_large_image" />
<!-- add og:image only after creating a real 1200×630 asset -->
```

Shorten experience titles at `experience/[id].astro:30` to `` `${role} — ${company} — Stevan Vincent` `` and use “Selected Works — Stevan Vincent” at `works.astro:14`.

---

## 11. Prioritised top 5

1. **Add `site` + canonical tags** (TS-01) — one config line plus one Layout element; eliminates the site’s largest ambiguity.
2. **Add sitemap + robots.txt** (TS-03/04) — `@astrojs/sitemap` plus one route; makes all 14 URLs explicitly discoverable.
3. **Enforce one URL form** (TS-02) — `trailingSlash: 'never'` + `vercel.json` `"trailingSlash": false`; stops byte-identical duplicates at the source.
4. **Ship a real 404 page** (TS-05) — preserves the correct status while giving users navigation.
5. **Fix `/works` h1** (TS-06), then shorten experience titles (TS-11) — small on-page wins.

Host-chain consolidation (TS-07) is a close sixth and is a quick Cloudflare rule.

---

## 12. 30 / 60 / 90-day sequence

**0–30 days**
- Add `site`, canonical, `@astrojs/sitemap`, `robots.txt.ts`, `404.astro`, `/works` h1, Vercel `trailingSlash: false`.
- Deploy, then re-run: `curl -sSI https://www.vann.my.id/robots.txt`, `/sitemap-index.xml`, `/works/` (expect redirect), `/works/index.html` (expect redirect or canonical), and a random path (expect 404 + branded HTML).
- Submit `https://www.vann.my.id/sitemap-index.xml` in Google Search Console and Bing Webmaster Tools; verify the canonical host property (www).
- Inspect “Page indexing” for duplicate/alternate-page reports after 1–2 weeks.

**30–60 days**
- Collapse apex→www to a single 301 at Cloudflare; confirm no 301→308 chains.
- Add OG/Twitter metadata and a real social card; add `Person` JSON-LD on `/`.
- Decide the archived-work policy (index vs `noindex` + sitemap exclusion).
- Shorten experience titles; review SERP snippet quality.

**60–90 days**
- Review GSC coverage, query/page mapping and Core Web Vitals field data.
- Add immutable caching for `/images` and `/fonts`; assess remaining security headers.
- Optional: `llms.txt`, richer structured data, internal-link improvements from `/works` into experience pages.
- Re-run this audit to confirm canonical/sitemap consistency after any template changes.

---

## 13. Limitations

- **No search-engine console or analytics access.** I could not verify actual indexing, impressions, rankings, crawl stats, backlinks or traffic; all conclusions are from live HTTP/DOM/build evidence.
- **HTTP/3 not verified.** Apex advertises `alt-svc: h3`; the local curl lacked HTTP/3 support and negotiated HTTP/2, so only HTTP/2 is proven.
- **No Googlebot run.** Rendering checks used local headless Chromium 1259 (Playwright 1.66.1), with and without JavaScript. Google’s renderer can differ.
- **Vercel `trailingSlash` / `cleanUrls` behaviour after deployment is not live-verified.** The Astro-side output, canonical and sitemap were validated in an isolated build; the edge redirect requires a deploy.
- **Live deployment commit not verified.** Branch `next` was clean and the build matched live route output, but I could not confirm the exact deployed commit SHA.
- **Cloudflare bot management/WAF and preview `*.vercel.app` hostnames were not tested.** Alternate preview hosts could serve duplicate 200 content if publicly reachable; that requires access to Vercel project metadata.
- **Build environment:** fresh builds used a `/tmp` copy with the repo’s `node_modules` and lockfile; no repo files or `dist/` were touched. The repo’s existing `dist/` is stale (contains only `boostle`/`mymovielist`) and was not used as evidence.
- **Repo note:** an untracked `seo-audit-specs/` directory existed before this audit and was left untouched.
