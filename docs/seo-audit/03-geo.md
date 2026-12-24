# 03 — GEO / AI-search readiness audit

- Target: https://www.vann.my.id (apex https://vann.my.id)
- Repo: /home/vann/Projects/vannmyid, branch `next` @ clean tree (only untracked `seo-audit-specs/`)
- Audit date: 2026-12-25 (Asia/Jakarta). Live responses dated `Thu, 24 Dec 2026 18:25–18:27 GMT`.
- Mode: read-only. Nothing in the repo was modified, created, staged or committed. All artifacts in /tmp.
- Scope: AI crawler access, machine-readable entity, extractability without JS, answer-engine content, off-site corroboration, freshness, visibility evidence, measurement.

---

## 0. Verdict

**GEO readiness score: 42 / 100.**

The site is *technically reachable* by every major AI crawler (all 10 user agents tested return `200` with byte-identical HTML, no challenge, no `X-Robots-Tag`), and the detail pages already contain genuinely quotable, quantified case-study copy. What is missing is the machine-readable layer: **zero structured data on every template**, **no llms.txt**, **no robots.txt**, no canonical/OG tags, and an HTML layer whose *extracted text* is degraded by decorative duplication (the H1 extracts as `S S t t e e v v a a n n V V i i n n c c e e n n t t`) and whose body copy never states the full name as a contiguous string. A retrieval-augmented LLM that fetches these URLs today can read the work pages; it cannot reliably learn *who* the page is about or *when* it was updated.

| Dimension | Weight | Score | Why |
|---|---|---|---|
| AI crawler access | 20 | **16** | 10/10 bots `200`, no CDN challenge, no `x-robots-tag`, brotli. Loses points for no `robots.txt` policy and no `llms.txt` (both 404). |
| Extractability without JS | 20 | **8** | All copy is server-rendered (good), but H1 is character-split + duplicated, work titles repeat 5×, 46% of home text is decoration, `/works` has no H1, loader paints a full-screen blank without JS. |
| Entity / structured data | 20 | **2** | 0 `application/ld+json` on 5/5 templates; no canonical; no OG/Twitter; name not contiguous in body text. |
| Answer-engine content | 15 | **5** | Excellent quantified outcomes on work pages; no answer-first summaries, no FAQ/Q&A, no glossary, no author bio, no availability statement. |
| Structure / IA | 10 | **6** | Consistent H1→H2 on detail pages, real `<dl>` fact tables; `/works` is H2-only and 71 words; no `/experience` index; no breadcrumbs. |
| Authority / corroboration | 10 | **3** | GitHub + LinkedIn + CV links exist and resolve, but GitHub display name is "Vann" with no role; LinkedIn 999-blocked; no citations; not present in name SERPs tested. |
| Freshness / trust | 5 | **1** | No `<time>`, no `dateModified`, no changelog, no "last updated"; only a 4-digit year. |
| Measurement | 10 | **1** | No analytics of any kind in shipped HTML; no GSC/Bing verification artifact; no AI-referrer tracking possible today. |
| **Total** | **100** | **42** | |

---

## 1. AI crawler access (verified)

### 1.1 Fetch matrix

`curl -A "<UA>"` against three URLs. Bodies are identical across user agents (same byte count, same HTML content) ⇒ **no UA-based cloaking, no bot wall**.

| URL | GPTBot | OAI-SearchBot | ChatGPT-User | ClaudeBot | Claude-Web | PerplexityBot | Google-Extended | Bingbot | CCBot | Applebot-Extended |
|---|---|---|---|---|---|---|---|---|---|---|
| `https://www.vann.my.id/` | 200 / 50 485 B | 200 / 50 485 | 200 / 50 485 | 200 / 50 485 | 200 / 50 485 | 200 / 50 485 | 200 / 50 485 | 200 / 50 485 | 200 / 50 485 | 200 / 50 485 |
| `https://www.vann.my.id/works` | 200 / 25 353 B | 200 / 25 353 | 200 / 25 353 | 200 / 25 353 | 200 / 25 353 | 200 / 25 353 | 200 / 25 353 | 200 / 25 353 | 200 / 25 353 | 200 / 25 353 |
| `https://www.vann.my.id/works/gachastore` | 200 / 14 581 B | 200 / 14 581 | 200 / 14 581 | 200 / 14 581 | 200 / 14 581 | 200 / 14 581 | 200 / 14 581 | 200 / 14 581 | 200 / 14 581 | 200 / 14 581 |

Representative response headers (`/`, any UA):

```
HTTP/2 200
content-type: text/html; charset=utf-8
cache-control: public, max-age=0, must-revalidate
content-encoding: br            (with Accept-Encoding: gzip, br)
content-length: 50485           (raw; 7 270 B over the wire with br)
etag: "daa7a5f6f435c129c78236f48bd2a06b"
last-modified: Thu, 24 Dec 2026 17:37:24 GMT
server: Vercel
strict-transport-security: max-age=63072000
x-vercel-cache: HIT
age: 2875
```

No `x-robots-tag`, no `cf-mitigated`, no `403`/`429`, no JS challenge on any of the 30 requests.

Byte-identity check (rules out UA cloaking): all 10 bodies fetched for `/works/gachastore` hash to the same md5 `a78dfd82c62f97c4685e6951f0da7dda`; `/` fetched as `GPTBot/1.2` and as `Googlebot/2.1` both hash to `daa7a5f6f435c129c78236f48bd2a06b`, which is also the `etag` value. Same bytes for training bots, search bots and browsers.

### 1.2 Cloudflare is only in front of the apex

- `https://vann.my.id/` → `HTTP/2 308`, `server: cloudflare`, `cf-ray: a6f1a6acc88b577a-SIN`, `cf-cache-status: DYNAMIC`, `location: https://www.vann.my.id/` (+ `refresh: 0;url=…`).
- `https://www.vann.my.id/` → `server: Vercel`, **no `cf-ray`**, `x-vercel-cache: HIT`.

So the content host is **not proxied by Cloudflare**; Cloudflare only terminates the apex redirect. Consequence: no Cloudflare Bot Management / WAF / bot-analytics telemetry for the pages AI crawlers actually read (see §9.4).

### 1.3 robots.txt and CDN controls

| Path | Status | Body |
|---|---|---|
| `/robots.txt` | **404** | `The page could not be found` / `NOT_FOUND` (Vercel 79-byte plaintext) |
| `/sitemap.xml` | **404** | same |
| `/sitemap-index.xml` | **404** | same |
| `/llms.txt` | **404** | same |
| `/llms-full.txt` | **404** | same |

`public/` contains only `favicon*.ico/svg`, `fonts/`, `images/` — no `robots.txt`. `dist/` (last build in repo) likewise has no `robots.txt`, `sitemap*` or `llms*` (`find dist -iname '*robots*' -o -iname '*sitemap*' -o -iname '*llms*'` → empty). `astro.config.mjs` has no `site`, no sitemap integration.

### 1.4 What a 404 robots.txt means (and does not mean)

Per RFC 9309 §2.2.1.3, a crawler that receives **404/410** for `/robots.txt` MUST assume **no restrictions** — i.e. *allow all*. It is not a block, and it is not an error state for the crawler. Contrast:

| Response | Crawler behaviour (RFC 9309 / Google) |
|---|---|
| `404` / `410` | Treat as "no robots.txt" → everything allowed. |
| `2xx` with rules | Apply rules; unlisted paths allowed. |
| `401` / `403` | Treat as "complete disallow". |
| `429` / `5xx` | Google treats as full disallow for up to ~30 days (temporary). |

Right now the site is in the safest-but-least-explicit state: **all bots allowed by default**. There is no way to express intent (e.g. "index for search, allow AI answer engines, deny training"), and no `Sitemap:` directive for crawlers to discover.

**Verdict:** access = fine today (16/20). The risk is not that a bot is blocked; it is that you have no policy, no discovery file, and no telemetry to know who is reading.

---

## 2. llms.txt (404) + proposal

**Status: `https://www.vann.my.id/llms.txt` → 404.** No such file in `public/`, none in `dist/`, no Astro endpoint for it.

### 2.1 Ready-to-paste `/llms.txt`

Facts below are all sourced from `src/data/experience.ts`, `src/data/socials.ts`, `src/data/works/*.json` and verified live pages. Nothing invented.

```markdown
# Stevan Vincent

> Stevan Vincent is a full-stack developer and AI engineer based in BSD, Tangerang Selatan, Indonesia. He builds web products with React, TypeScript, Go, Laravel and PostgreSQL, and ships AI features such as ParleyAi, an embeddable AI agent that negotiates prices without crossing the seller's minimum.

This site is the personal portfolio of Stevan Vincent (GitHub: Vann-Dev). It documents seven independent projects built between 2024 and 2026 and two professional roles, with quantified outcomes where available: GachaStore has processed more than 7,200 transactions at a 97% success rate; a workforce application suite built at PT Diviza Global Sinergi is used by more than 7,000 people in Indonesia; the Mantera Murni catalogue serves more than 10,000 visitors per month; Miru passed 1,000 Google Play downloads. Currently he is a part-time frontend developer at PT Diviza Global Sinergi (since Feb 2026) and is available for freelance and full-time work.

## About

- [Home](https://www.vann.my.id/): Who Stevan is, what he builds, current role, CV link and contact.
- [Curriculum vitae](https://cv.vann.my.id/): Live CV with full role history, skills and education.

## Selected work

- [GachaStore](https://www.vann.my.id/works/gachastore): Automated B2C marketplace; 7,200+ transactions, 97% success rate, end-to-end order in ~1 minute; two vendor REST/webhook integrations, web scraping, four-seller fallback on Digiflazz.
- [Snapldr](https://www.vann.my.id/works/snapldr): Real-time virtual photobooth with low-latency video and customisable group frames. Live at https://snapldr.com/.
- [Helx](https://www.vann.my.id/works/helx): Self-hosted PaaS; 30+ one-click apps, deploys in under a minute. Open source: https://github.com/helx-app/web.

## All work

- [Works index](https://www.vann.my.id/works): All seven projects, 2024–2026, with archived status.
- [ParleyAi](https://www.vann.my.id/works/parleyai): Embeddable AI agent that negotiates prices without crossing the seller's minimum. Archived.
- [WebKreatif](https://www.vann.my.id/works/webkreatif): WordPress hosting platform that provisions a new site in under two minutes. Archived.
- [Overtunes](https://www.vann.my.id/works/overtunes): Discord music bot for real-time listening, queue management and thousands of servers. Archived.
- [Miru](https://www.vann.my.id/works/miru): Anime-focused mobile entertainment app; 1,000+ Google Play downloads. Archived.

## Experience

- [Frontend Developer at PT Diviza Global Sinergi](https://www.vann.my.id/experience/pt-diviza-global-sinergi): Part-time, Feb 2026 – present, Jakarta. React/TypeScript products for occupational health, recruitment, contracts and payroll; Redux Toolkit → React Context migration across two apps.
- [Freelance Frontend Developer at PT Mantera Murni Internasional](https://www.vann.my.id/experience/freelance-frontend-developer): Feb 2025 – Apr 2025, Tangerang. Corporate site + product catalogue with Laravel and Filament CMS; 10,000+ visitors per month.

## Experience projects

- [MCU Platform](https://www.vann.my.id/experience/pt-diviza-global-sinergi/mcu-platform): Digitises medical check-up workflows for hospitals, HSSE teams, workers and doctors.
- [Pertamina Marine Solutions](https://www.vann.my.id/experience/pt-diviza-global-sinergi/pertamina-marine-solutions): Suite of four workforce applications used by more than 7,000 people in Indonesia.
- [Mantera Murni](https://www.vann.my.id/experience/freelance-frontend-developer/mantera-murni): Corporate website and self-service product catalogue. Live at https://www.manteramurni.com/.

## Contact and profiles

- [Email](mailto:me@vann.my.id): me@vann.my.id
- [GitHub](https://github.com/Vann-Dev): Source repositories, including this site.
- [LinkedIn](https://www.linkedin.com/in/stevanvincent/): Professional profile.
- [CV](https://cv.vann.my.id/): Machine-readable ProfilePage with the same Person entity.

## Optional

- [llms-full.txt](https://www.vann.my.id/llms-full.txt): Complete text of every page in this site concatenated for single-fetch ingestion.
- [Sitemap](https://www.vann.my.id/sitemap-index.xml): XML sitemap (add once the sitemap integration ships).
```

Implementation that cannot drift from the data (Astro 7, static):

```ts
// src/pages/llms.txt.ts  — emitted as /llms.txt at build time
import type { APIRoute } from 'astro';
import { experiences } from '../data/experience';
import { getWorks } from '../lib/works';
import { socialLinks } from '../data/socials';

const SITE = 'https://www.vann.my.id';
export const GET: APIRoute = async () => {
  const works = await getWorks();
  // build the markdown from works[]/experiences[]/socialLinks[] exactly as above
  return new Response(md, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
```

### 2.2 `/llms-full.txt` outline

Purpose: one fetch gives a cold model every page. Keep it generated, not hand-written.

```
# Stevan Vincent — full site text
> Generated from src/data at build time. Source: https://www.vann.my.id. Format: llms-full.txt.

## Site summary
   (same blockquote + detail paragraph as llms.txt)

## Page: / (home)
   H1: Stevan Vincent
   Role line: Front-End and Full-Stack Developer based in Indonesia [BSD, Tangerang Selatan]
   Current role: Frontend Developer (Part-time), PT Diviza Global Sinergi, Feb 2026 – Now, Jakarta
   Approach paragraph (plain text, once)
   Selected works: GachaStore (2026), Snapldr (2026), Helx (2026, archived) — one line + key result each

## Page: /works
   Table: Year | Project | One-line outcome | Archived | URL

## Page: /works/<slug>   (× 7, in this order: gachastore, snapldr, helx, parleyai, webkreatif, overtunes, miru)
   Role · Stack · Year
   Summary (the JSON `summary`)
   Overview paragraphs (the JSON `description[]`)
   Links (external project URLs from the JSON `links[]`)

## Page: /experience/<slug>   (× 2)
   Company · Role · Period · Location
   Summary + Overview paragraphs
   Projects with one-line summaries

## Page: /experience/<id>/<project>   (× 3)
   Company · Year · Summary · Overview paragraphs · external link if any

## Facts for citation
   - Email me@vann.my.id; based in BSD, Tangerang Selatan, Indonesia.
   - Availability: open to freelance and full-time work (site copy: "always looking to … collaborate on new projects").
   - Source of truth for numbers: the work pages listed above.

## Last updated
   Build timestamp (injected at build from `new Date().toISOString()`), e.g. 2026-12-24T17:37:24Z
```

**Caveat (state it, don't sell it):** no major vendor (Google, OpenAI, Anthropic, Microsoft, Perplexity) documents *reading* `llms.txt` for answer generation. Treat it as a low-cost, no-regret discovery file and a single-fetch convenience for agents that choose to use it — not a ranking lever. The real leverage is §3–§5.

---

## 3. Machine-readable entity (0 JSON-LD today)

`grep -c 'application/ld+json'` on live HTML: **0** for `/`, `/works`, `/works/gachastore`, `/experience/pt-diviza-global-sinergi`, `/experience/…/mcu-platform`. Also `0` for `<link rel="canonical">`, `og:*`, `twitter:*`, `<meta name="robots">` on all five.

`Layout.astro` has no structured-data slot; `Layout.astro:5-10` only accepts `title`/`description`. (`src/layouts/Layout.astro`, head at lines 21-32.)

### 3.1 Sitewide `@graph` (home `/`)

Every value traced to a source is marked. Economic rule applied: **no `alumniOf`, no award, no `image`** — the repo has no education data, no awards, and no portrait image.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://www.vann.my.id/#person",
      "name": "Stevan Vincent",
      "alternateName": ["Vann", "Vann-Dev"],
      "url": "https://www.vann.my.id/",
      "email": "mailto:me@vann.my.id",
      "jobTitle": "Full-Stack Developer & AI Engineer",
      "description": "Full-stack developer and AI engineer based in BSD, Tangerang Selatan, Indonesia. Builds React, TypeScript and Go products and ships AI features for real business workflows.",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Tangerang Selatan",
        "addressRegion": "Banten",
        "addressCountry": "ID"
      },
      "areaServed": { "@type": "Country", "name": "Indonesia" },
      "worksFor": {
        "@type": "Organization",
        "name": "PT Diviza Global Sinergi",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Jakarta",
          "addressCountry": "ID"
        }
      },
      "knowsAbout": [
        "React", "TypeScript", "Next.js", "Go", "Laravel",
        "Tailwind CSS", "PostgreSQL", "Redis", "Prisma",
        "Docker", "GitHub Actions", "Cloudflare",
        "AI agents", "Large language model integration"
      ],
      "sameAs": [
        "https://github.com/Vann-Dev",
        "https://www.linkedin.com/in/stevanvincent/",
        "https://cv.vann.my.id/"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://www.vann.my.id/#website",
      "url": "https://www.vann.my.id/",
      "name": "Stevan Vincent",
      "inLanguage": "en",
      "publisher": { "@id": "https://www.vann.my.id/#person" },
      "copyrightYear": 2026
    },
    {
      "@type": "ProfilePage",
      "@id": "https://www.vann.my.id/#webpage",
      "url": "https://www.vann.my.id/",
      "name": "Stevan Vincent — Full-Stack Developer & AI Engineer",
      "description": "Stevan Vincent, full-stack developer and AI engineer based in Indonesia, BSD, Tangerang Selatan.",
      "isPartOf": { "@id": "https://www.vann.my.id/#website" },
      "about": { "@id": "https://www.vann.my.id/#person" },
      "mainEntity": { "@id": "https://www.vann.my.id/#person" },
      "inLanguage": "en",
      "dateModified": "2026-12-24T17:37:24Z"
    }
  ]
}
```

Provenance of the risky-looking fields:

| Field | Source | Note |
|---|---|---|
| `name` "Stevan Vincent" | `<title>` + `Layout.astro` default title, `aria-label` on H1 and wordmark | — |
| `alternateName` "Vann", "Vann-Dev" | GitHub API `name: "Vann"`, `login: "Vann-Dev"` (verified 2026-12-25) | Optional; drop if you want a single canonical name. |
| `jobTitle` | Homepage `<title>`: "Stevan Vincent — Full-Stack Developer & AI Engineer" | CV says "Frontend Developer - Fullstack Developer" — see consistency note §6. |
| `email` | `src/data/socials.ts:21-22` + footer `me@vann.my.id` | Already public. |
| `address` | Footer: "Based in : BSD, Tangerang Selatan" | `addressRegion: Banten` is a geographic fact about Tangerang Selatan, not a repo claim — drop it if you want zero inference. |
| `worksFor` | `experience.ts` entry `slug: 'pt-diviza-global-sinergi'`, `period: 'Feb 2026 — Now'` | Still current as of 2026-12. **Regenerate from data** so it flips to `alumniOf` when the period changes. |
| `knowsAbout` | Hero stack list (`Hero.astro:2-17`) + experience `tags` + ParleyAi description | Only technologies actually displayed. |
| `dateModified` | Live `last-modified` header of the build | Better: inject build time at build time. |
| `alumniOf` | **absent** | No education data anywhere in the repo → must not be invented. |
| `image` | **absent** | No portrait in `public/images`; only project screenshots and the CV's rxresu.me upload. |

### 3.2 Per-template variants

`/works` (add `CollectionPage` + `ItemList`):

```json
{
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://www.vann.my.id/works#webpage",
  "url": "https://www.vann.my.id/works",
  "name": "Works — Stevan Vincent",
  "isPartOf": { "@id": "https://www.vann.my.id/#website" },
  "mainEntity": {
    "@type": "ItemList",
    "numberOfItems": 7,
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "url": "https://www.vann.my.id/works/gachastore", "name": "GachaStore" },
      { "@type": "ListItem", "position": 2, "url": "https://www.vann.my.id/works/snapldr", "name": "Snapldr" },
      { "@type": "ListItem", "position": 3, "url": "https://www.vann.my.id/works/helx", "name": "Helx" },
      { "@type": "ListItem", "position": 4, "url": "https://www.vann.my.id/works/parleyai", "name": "ParleyAi" },
      { "@type": "ListItem", "position": 5, "url": "https://www.vann.my.id/works/webkreatif", "name": "WebKreatif" },
      { "@type": "ListItem", "position": 6, "url": "https://www.vann.my.id/works/overtunes", "name": "Overtunes" },
      { "@type": "ListItem", "position": 7, "url": "https://www.vann.my.id/works/miru", "name": "Miru" }
    ]
  }
}
```

`/works/gachastore` (`SoftwareApplication` + `BreadcrumbList`; repeat per work, swapping the facts):

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.vann.my.id/works/gachastore#app",
      "name": "GachaStore",
      "url": "https://www.vann.my.id/works/gachastore",
      "description": "An automated B2C marketplace that processes orders end to end in around one minute. It has handled more than 7,200 successful transactions with a 97% success rate.",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web",
      "creator": { "@id": "https://www.vann.my.id/#person" },
      "keywords": "REST APIs, Webhooks, Web scraping, PostgreSQL, Redis",
      "dateCreated": "2026",
      "isPartOf": { "@id": "https://www.vann.my.id/#website" }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.vann.my.id/" },
        { "@type": "ListItem", "position": 2, "name": "Works", "item": "https://www.vann.my.id/works" },
        { "@type": "ListItem", "position": 3, "name": "GachaStore" }
      ]
    }
  ]
}
```

Notes and honest caveats:

- `dateCreated: "2026"` — ISO 8601 permits reduced precision (YYYY). Google may ignore partial dates; if you want zero risk, omit `dateCreated` and rely on the visible year + `<time datetime="2026">`.
- `applicationCategory` is an editorial choice (`BusinessApplication` for a marketplace, `DeveloperApplication` for Helx, `EntertainmentApplication` for Miru, `MultimediaApplication` for Overtunes/Snapldr). Schema.org does not require a specific vocabulary; pick one and stay consistent. `operatingSystem: "Web"` is true for GachaStore/Helx/Snapldr/WebKreatif/ParleyAi; Overtunes is a Discord bot (use `"Discord"` or omit), Miru is Android ("1,000+ downloads on Google Play" → `"Android"` is a fair reading, but it is an inference).
- Use `CreativeWork` instead of `SoftwareApplication` for anything you do not want read as an installable app (e.g. the Mantera Murni *website* is a `WebSite`, the MCU Platform is a `SoftwareApplication`).
- `/experience/<id>` → `ProfilePage`-adjacent is wrong; use `WebPage` + `mainEntity: Organization` + `about` Person, plus `BreadcrumbList` of Home → (Experience is not a page today, so Home → Role).
- Nested project page → `SoftwareApplication`/`CreativeWork` + `isPartOf` the experience `WebPage` + `BreadcrumbList`.
- Put JSON-LD in `Layout.astro` behind a prop (`<slot name="head" />` or `jsonLd={…}`) so it is one file, not five.

---

## 4. Extractability without executing JS

### 4.1 What a text-only crawler receives

All core copy is server-rendered — `curl` returns the full body, no hydration needed. That is the good news and it is why access scored 16/20.

Body text word counts (own HTML parser, `<script>/<style>/<head>` removed):

| Page | `textContent` words | words with `aria-hidden` subtrees skipped | duplication overhead |
|---|---|---|---|
| `/` | 487 | 262 | **+86%** |
| `/works` | 138 | 71 | +94% |
| `/works/gachastore` | 193 | 160 | +21% |
| `/experience/pt-diviza-global-sinergi` | 268 | 232 | +16% |
| `/experience/…/mcu-platform` | 213 | 180 | +18% |

Readability's `textContent`-based extractor (and most "HTML → text" pipelines, incl. many RAG fetchers) do **not** honour `aria-hidden`. They see the left column.

### 4.2 The H1 extracts as a broken string

`Hero.astro:27-78` renders the name as one `<span>` per character, and each character has a second, absolutely-positioned "glitch" copy (`data-hero-letter-glitch`, `aria-hidden="true"`).

Live extraction of the H1:

```
H1 | aria-label=Stevan Vincent | S S t t e e v v a a n n V V i i n n c c e e n n t t
```

The meaning survives only in the `aria-label` attribute. `textContent`-based extractors see 22 character tokens. `innerText`-based ones get "Stevan Vincent" (the glitch copies are `visibility:hidden`), so behaviour differs by extractor — which is exactly the fragility to remove.

### 4.3 Work titles are repeated 5× on every list

`WorkList.astro:28-42`: one base `<span class="… opacity-0">` plus four cube faces (`data-work-face`, `opacity-5`, `aria-hidden="true"`) per project.

Verified textContent of `/works`:

```
… All works ← Back home 2026 GachaStore GachaStore GachaStore GachaStore GachaStore → 2026 Snapldr Snapldr Snapldr Snapldr Snapldr → 2026 Helx Helx …
```

Counted: `GachaStore` 5×, `Helx` 5×, `Miru` 5×, `Overtunes` 5×, `Snapldr` 5×, `ParleyAI`/`ParleyAi` 5×, `WebKreatif` 5× on both `/` and `/works`.

### 4.4 The approach statement is opacity-5 + duplicated sr-only

`src/pages/index.astro:29-47`: the visible statement is per-character `<span class="text-ink opacity-5">` (visually ~5% ink, i.e. a "ghost" line that reveals on hover/scroll), immediately followed by `<p class="sr-only">{approachStatement}</p>` — the same sentence again.

Net: the sentence is present twice for a text extractor, at 5% visual contrast for a human/screenshot model. Both copies are needed for the current animation; the fix is one attribute, not a redesign (see G3).

### 4.5 Full name never appears as contiguous body text

| Page | `<title>` has "Stevan Vincent" | body textContent occurrences of the exact string |
|---|---|---|
| `/` | yes | **0** |
| `/works` | yes | **0** |

Body-only variants an extractor actually sees: `©StevanVincent` (wordmark, no space), `Hello, my name is Stevan.`, `Stevan Vincent's CV` (image alt), footer `Based in : BSD, Tangerang Selatan`.

For "who is this page about", the strongest signals are the `<title>`, the `aria-label`, and the meta description — all attributes/head, all discardable by naive extraction. This is the single highest-leverage copy fix in the audit, and it is one sentence.

### 4.6 Loader and the JS-less render

`PageLoader.astro` renders a **visible** full-screen overlay: `fixed inset-0 z-40 select-none bg-paper`, no `hidden`/`opacity-0`, `aria-hidden="true"`. It is removed only in JS (`hideLoader()` → `gsap.set(loader, { autoAlpha: 0 })`, `Layout.astro:168-173`).

- With JS: hidden after `window.load` + `document.fonts.ready` (capped at 4.5 s, `Layout.astro:443-447`), then a 1 s curtain + 1.05 s content fade.
- With `prefers-reduced-motion`: intro skipped, `hideLoader()` runs immediately (`Layout.astro:385-403`).
- **With JS disabled or blocked:** overlay never hides → screenshot/viewport of the page is a blank white rectangle, with the "0%" counter. Text is in the DOM but invisible in the only render a browser-automation agent will see.

This matches the ≥3 s blank-then-pop first impression, which is also a Core Web Vitals concern for the performance workstream.

### 4.7 Heading structure (verified from live HTML)

| Page | H1 | H2 | H3 |
|---|---|---|---|
| `/` | "Stevan Vincent" (aria-label only; text is char-split) | Selected works, Work experience, Curriculum vitae, Connect with me | Frontend Developer (Part-time), Freelance Frontend Developer |
| `/works` | **none** | All works | — |
| `/works/<slug>` | project title | `[ Overview ]`, `[ Gallery ]` | — |
| `/experience/<slug>` | role | `[ Overview ]`, `[ Selected work ]` | project names |
| `/experience/<id>/<project>` | project title | `[ Overview ]`, `[ Frames ]` | — |

`/works` shipping without an H1 is a straight defect: `src/pages/works.astro:22` uses `<h2 class="works-title …">All works</h2>` where every sibling template uses `<h1>`.

### 4.8 Lists, tables and fact markup

There is real structured markup worth keeping: `<dl>` fact rows on work pages (`[ Role ] / [ Stack ] / [ Year ]`, `works/[id].astro:68-84`) and `<ul>` for the work list. There is **no `<table>`** anywhere and **no `<time>`** anywhere (`grep '<time' ` on 5 live pages → nothing). All metadata labels are bracketed motif text — `[ Overview ]`, `[ Stack ]` — which reads as decoration to a model; "Stack: REST APIs, Webhooks, …" parses better.

Navigation note (IA): the header links are all home-page anchors — `SiteHeader.astro:17-36` builds the links as template literals `${base}#work`, `${base}#experience`, `${base}#approach`, `${base}#cv`, `${base}#connect`. Nothing in the header points at `/works` or `/experience/<id>`. `/works` is reachable only from the home "See all works" action and per-page "All works" back-links, and experience pages only from the home `#experience` list. That is fine for crawling (the links exist and are followed) but thin for entity reinforcement: 14 pages with a single conversational inbound path each.

### 4.9 Verdict for §4

An LLM that *fetches HTML* today can quote the work summaries and overviews, which are genuinely good. It cannot reliably (a) recover the person's full name as a token sequence, (b) tell that 5 identical project titles are one project, (c) find the page's H1 on `/works`, or (d) cite a date. Those are four small, surgical fixes.

---

## 5. Answer-engine content gaps + templates

Question classes an AI answer engine will test against this site, and what exists:

| Likely question | Answerable today from crawlable text? | Missing |
|---|---|---|
| Who is Stevan Vincent? | Partly — title/description say it; body never states the full name | One answer-first sentence in `<main>` |
| What does he do / what is he good at? | Partly — tag soup ("React TypeScript Chakra UI API integration"), no sentence | Skills paragraph + `knowsAbout` |
| Where is he based / does he work remotely? | Location yes ("BSD, Tangerang Selatan"), availability no | Availability + timezone line |
| Is he available for hire? | No — only "always looking to meet new people, collaborate…" | Explicit statement + `seeks`/`availableFor` copy |
| What are his strongest results? | **Yes** on work pages (7,200 transactions / 97% / ~1 min; 7,000 users; 10,000 visitors/month; 1,000 downloads; 30+ apps; <2 min provisioning) — but not on `/` or `/works` | Outcome column on `/works`, one hero metric on `/` |
| How do you contact him? | Yes (`me@vann.my.id`, footer + socials) | — |
| When was this updated? | No | `<time>`, `dateModified`, "Last updated" |
| What is MCU / HSSE / PaaS? | No glossary | Optional glossary section |
| What did he do at Diviza? | Yes, well written | Dates as `<time>`, employer `@id` |

### 5.1 Home — answer-first block (place directly under the H1, before `#approach`)

```html
<p class="mt-6 max-w-[60ch] text-lg">
  I'm <strong>Stevan Vincent</strong>, a full-stack developer and AI engineer based in
  BSD, Tangerang Selatan, Indonesia. I build web products with React, TypeScript, Go and
  PostgreSQL, and ship AI features like ParleyAi — an agent that negotiates prices without
  crossing the seller's minimum. I'm currently a part-time frontend developer at
  PT Diviza Global Sinergi, and I take on freelance and full-time work.
</p>
<p class="mt-3 text-sm text-muted">
  Recent results: 7,200+ transactions at a 97% success rate (GachaStore) ·
  7,000+ people using a workforce suite I built (Pertamina Marine Solutions) ·
  10,000+ visitors a month (Mantera Murni).
</p>
```

Then a compact fact list (real `<dl>`, not bracketed labels):

```html
<dl>
  <dt>Based in</dt><dd>BSD, Tangerang Selatan, Indonesia</dd>
  <dt>Current role</dt><dd>Frontend Developer (part-time), PT Diviza Global Sinergi — since Feb 2026</dd>
  <dt>Focus</dt><dd>React · TypeScript · Go · Laravel · AI agents</dd>
  <dt>Availability</dt><dd>Freelance and full-time — <a href="mailto:me@vann.my.id">me@vann.my.id</a></dd>
  <dt>Last updated</dt><dd><time datetime="2026-12-24">24 December 2026</time></dd>
</dl>
```

FAQ block (JSON-LD `FAQPage` optional — Google restricts FAQ rich results, but the *text* is what AI engines quote; do not expect a SERP feature):

```markdown
### What does Stevan Vincent do?
He is a full-stack developer and AI engineer. He builds React and TypeScript web products
for workforce and operations teams, and ships AI features such as ParleyAi, an embeddable
agent that negotiates prices without crossing the seller's minimum.

### Where is Stevan Vincent based?
BSD, Tangerang Selatan, Indonesia. He currently works part-time for PT Diviza Global
Sinergi in Jakarta.

### Is Stevan Vincent available for work?
Yes. He is open to freelance projects and full-time roles; the fastest contact is
me@vann.my.id.

### What has Stevan Vincent shipped?
GachaStore (7,200+ transactions, 97% success), Snapldr (real-time virtual photobooth),
Helx (self-hosted PaaS, 30+ apps), ParleyAi (AI price negotiator), WebKreatif, Overtunes and
Miru (1,000+ Google Play downloads).
```

### 5.2 `/works` — index needs a real summary + outcome column

Current crawlable text of `/works`: 71 meaningful words for 7 projects, no H1, no years-and-outcomes. Template:

```markdown
# Works

Seven independent products I designed and built between 2024 and 2026 — three still live,
four archived. Each one shipped to real users; the numbers below are what the product
actually did, not projections.

| Year | Project | What it is | Outcome | Status |
|---|---|---|---|---|
| 2026 | GachaStore | Automated B2C marketplace | 7,200+ transactions, 97% success, ~1 min per order | Live |
| 2026 | Snapldr | Real-time virtual photobooth | Low-latency video, custom group frames | Live |
| 2026 | Helx | Self-hosted PaaS | 30+ one-click apps, deploy < 1 min | Archived |
| 2026 | ParleyAi | Embeddable AI price negotiator | Never crosses seller's minimum | Archived |
| 2025 | WebKreatif | WordPress hosting platform | New site provisioned in < 2 min | Archived |
| 2024 | Overtunes | Discord music bot | Used across thousands of servers | Archived |
| 2024 | Miru | Anime mobile app | 1,000+ Google Play downloads | Archived |
```

`<table>` is the right element here: 7×5 facts, machine- and human-readable, and it survives extraction perfectly.

### 5.3 Experience pages — add the three missing fields

Per role, above `[ Overview ]`:

```markdown
## Role at a glance
- Company: PT Diviza Global Sinergi — Jakarta, Indonesia
- Role: Frontend Developer (Part-time)
- Period: <time datetime="2026-02">February 2026</time> – present
- Scope: React and TypeScript products for occupational health, recruitment, contracts and payroll
- Users: thousands of people across Indonesia; the Pertamina Marine Solutions suite alone serves more than 7,000
- Stack: React, TypeScript, Chakra UI, API integration
- Migration: two applications moved from Redux Toolkit to React Context
```

Plus a one-sentence "what this proves" line for the model to quote:

> In this role I replaced manual email-and-spreadsheet coordination with automated notifications
> and Excel imports, cutting the handoff between hospitals, HSSE teams, workers and doctors from
> a chain of messages to a single status flow.

### 5.4 Author bio + trust block (sitewide, footer area)

```markdown
## About this site
Written and maintained by Stevan Vincent, a full-stack developer and AI engineer in
BSD, Tangerang Selatan, Indonesia. Project numbers on these pages come from the products'
own dashboards. Code for this site is public at github.com/Vann-Dev/vann.my.id. Last
updated <time datetime="2026-12-24">24 December 2026</time>. Found an error? Email
me@vann.my.id and it will be corrected with a note here.
```

Add a changelog (`/changelog` or an anchored section): one line per update with a date. It costs nothing and is the cheapest freshness signal that an AI engine can cite.

### 5.5 Glossary (optional, high value for citation)

Terms your case studies use without explanation: `MCU` (medical check-up), `HSSE` (health, safety, security, environment), `PaaS` (platform as a service), `Filament PHP`, `RTK → Context migration`. A `/glossary` page with one-sentence definitions gives AI answers something citable and is the standard way portfolio sites become the "source" for niche queries.

---

## 6. Entity corroboration / off-site (verified 2026-12-25)

| Surface | Result | Evidence | Entity quality |
|---|---|---|---|
| `https://github.com/Vann-Dev` + `api.github.com/users/Vann-Dev` | **200** | `login: Vann-Dev`, **`name: "Vann"`**, `company: null`, `blog: https://www.vann.my.id`, `location: Indonesia`, `bio: "Eat Sleep Eat Sleep Code Sleep"`, `public_repos: 42`, `followers: 83`, `created_at: 2021-04-22` | **Name mismatch** ("Vann" ≠ "Stevan Vincent"); no `company`, no role in bio; blog field correctly links the site. Repos include `vann.my.id` (Astro, source of this site), `curriculum-vitae`, `portfolio-site`. |
| `https://www.linkedin.com/in/stevanvincent/` | **999** (blocked) | `location: https://www.linkedin.com/in/stevanvincent`, 1 530-byte interstitial | Not verifiable from here. Do **not** claim the profile's contents. |
| `https://cv.vann.my.id/` | **200**, 33 835 B | Has `application/ld+json`: `ProfilePage` → `Person` `name: "STEVAN VINCENT"`, `jobTitle: "Frontend Developer - Fullstack Developer"`, `homeLocation: "Tangerang Selatan, Indonesia"`, `sameAs: ["https://vann.my.id"]`, `dateModified: 2026-12-23T12:54:47.861Z` | **Best existing machine-readable entity.** Two defects: `sameAs` points at the apex (which 308s to www) and does not include GitHub/LinkedIn; `jobTitle` differs from the site's "Full-Stack Developer & AI Engineer". |
| `https://www.manteramurni.com/`, `https://snapldr.com/`, `https://github.com/helx-app/web`, `github.com/VannApps/*`, `github.com/ParleyAI`, `github.com/webkreatif` | Linked from work data | Listed in `src/data/works/*.json` `links[]` | These are the only outbound citations on the site. Good for trust; they should be visible links on the pages (they are parsed from data but rendered as `[ Visit website ]`-style actions). |

Caveat on the source data: `src/data/socials.ts:8` carries the comment "Replace the placeholder URLs and handles with your own profiles." The GitHub link is nevertheless verified as the site owner (that account's `blog` field points to `https://www.vann.my.id`, and it owns the `vann.my.id` Astro repo), so it is real, not a placeholder. The LinkedIn link cannot be verified from here, so treat its correctness as unknown.

Consistency matrix to fix (one canonical string everywhere):

| Field | Website | CV | GitHub | Recommended canonical |
|---|---|---|---|---|
| Name | Stevan Vincent | STEVAN VINCENT | **Vann** | `Stevan Vincent` (+ `alternateName: Vann` in JSON-LD) |
| Job title | Full-Stack Developer & AI Engineer | Frontend Developer - Fullstack Developer | — | `Full-Stack Developer & AI Engineer` sitewide; CV subtitle `Full-Stack Developer` |
| URL | https://www.vann.my.id | `sameAs: https://vann.my.id` | `blog: https://www.vann.my.id` | `https://www.vann.my.id` |
| Location | BSD, Tangerang Selatan | Tangerang Selatan, Indonesia | Indonesia | `BSD, Tangerang Selatan, Indonesia` |
| Handle | — | — | `Vann-Dev` | `Vann-Dev` on GitHub; add it as `alternateName` |

Highest-value off-site actions (all free, all verifiable):

1. GitHub profile: set **Name = "Stevan Vincent"**, Bio = "Full-stack developer & AI engineer · React, TypeScript, Go · BSD, Indonesia", Website already correct. This is the cheapest entity fix that exists.
2. LinkedIn headline should repeat "Full-stack developer and AI engineer" (cannot verify from here).
3. Add `sameAs` on cv.vann.my.id → `https://www.vann.my.id/`, `https://github.com/Vann-Dev`, `https://www.linkedin.com/in/stevanvincent/`, and point `url` at the www host.
4. Add the site to a few legitimate, non-spammy developer indexes you actually qualify for (e.g. your own GitHub org READMEs). Do **not** buy directory links; I found no backlink data I can verify, so no backlink claims are made here.

---

## 7. Freshness and trust signals

| Signal | Status | Evidence |
|---|---|---|
| Visible "last updated" | **absent** | no occurrence on any page |
| `<time datetime>` | **absent** | `grep '<time'` → 0 on 5 live pages |
| `dateModified` in structured data | **absent** | 0 JSON-LD at all |
| Visible dates | year only ("2026"), period strings ("Feb 2026 — Now") | `works/[id].astro:49`, `experience.ts:37` |
| Server `last-modified` | present, = deploy time | `last-modified: Thu, 24 Dec 2026 17:37:24 GMT` |
| Changelog | absent | no route, no section |
| Author attribution on work/experience pages | implicit only ("Stevan Vincent" in title) | no byline, no author block |
| Outbound citations | 4 project links + 3 socials | `works/*.json` `links[]`, `socials.ts` |
| Trust pages (about/contact/privacy) | contact = footer anchor `#contact`; no about page, no privacy page | `SiteFooter.astro` |

For AI answers, "as of when" is a first-class citation attribute. A visible date plus `dateModified` costs one line of code and directly improves quotability.

---

## 8. Actual visibility evidence (what could and could not be measured)

All attempts were anonymous, no auth, no scraping behind a login.

| Engine / endpoint | Result | Evidence |
|---|---|---|
| Bing HTML `site:vann.my.id` | **Unusable** — returned 10 results for *YouTube help articles*, while echoing the query in `<title>` ("site:vann.my.id - Search") and a bogus "1,480 results" counter | `b_algo` blocks: "Turn Restricted Mode on or off on YouTube", "Verify your YouTube account", … |
| Bing RSS `site:vann.my.id` | **Unusable** — 10 items from zhihu.com / it.ccm.net / instagram-troubleshooting pages | `<item><title>知乎 …`, `Instagram密码正确但就是登录不了?` |
| Bing RSS `"vann.my.id"` | 1 item, irrelevant: `WhatsApp Web — https://web.whatsapp.com/` | — |
| Bing RSS `vann.my.id` | 10 irrelevant items: dafont fonts, zhihu, 52pojie | — |
| Bing RSS `"Stevan Vincent"` | 10 items, **none from vann.my.id**: Stevan Pasaribu (Wikipedia id), his YouTube video, his Instagram (655K followers), a UI lecturer, KPMG's Stevan P, Stevan.com, Stevan Motorcars, unrelated Kompas/Pikiran Rakyat news | titles above |
| Bing RSS `"Stevan Vincent" developer` / `… AI engineer` | Same set; **no vann.my.id, no github.com/Vann-Dev, no LinkedIn /in/stevanvincent** | — |
| Bing mobile HTML `site:vann.my.id` (`setlang=en&cc=us`, iPhone UA) | Unusable — 5 `b_algo` blocks with empty titles | — |
| DuckDuckGo `html.duckduckgo.com/html/?q=site:vann.my.id` | **Blocked** — connection timed out after 25 s (`curl (28)`) | — |
| DuckDuckGo `lite.duckduckgo.com/lite/?q=site:vann.my.id` | **Blocked** — same timeout | — |
| Google `google.com/search?q=site:vann.my.id` | **Blocked** — 200 but body is a redirect/consent interstitial: "Klik di sini jika Anda tak dialihkan dalam beberapa detik…", `<title>Google Search</title>`, no results | — |
| Mojeek `site:vann.my.id` | **Blocked** — "JavaScript is required to complete this challenge" captcha page | — |

**Conclusion I am willing to defend:** the personal name "Stevan Vincent" collides with several well-established Indonesian entities, and in the one engine that answered coherently (Bing, via RSS) **none of the top 10 results for the name, name+developer, or name+AI engineer belong to this site** — not even the GitHub profile. That is a brand/entity-disambiguation problem, not just an SEO problem, and it is consistent with the on-site gaps in §3/§4.

**What I am *not* concluding:** that the site is not indexed. Bing's anonymous endpoints returned obviously degraded/canned SERPs for `site:` queries (YouTube help, WhatsApp Web, dafont), so indexed-URL coverage cannot be established from here. Google and DDG were blocked outright. Only Search Console / Bing Webmaster Tools can answer "how many URLs are indexed" credibly. Keep this as an open question, not a finding against the site.

---

## 9. Measurement plan

### 9.1 Verification (week 1)

1. **Google Search Console** — verify `vann.my.id` as a *Domain property* (DNS TXT, covers apex + www). Submit `/sitemap-index.xml` once the technical workstream ships it. Watch: Pages → "Crawled – currently not indexed", and Performance → query filter `site:vann.my.id` is not available, so track brand queries (`stevan vincent`, `vann.my.id`, `stevan vincent developer`).
2. **Bing Webmaster Tools** — import from GSC. This matters twice: it is the index behind Copilot, and it gives the only reliable `site:` coverage view available without scraping.
3. Confirm robots/sitemap/llms after deploy: `curl -sI https://www.vann.my.id/robots.txt` must be 200 with `Content-Type: text/plain`.

### 9.2 AI referrers

Add one analytics layer (this site currently ships **none** — verified: no `gtag`, no `va.vercel-scripts`, no `cloudflareinsights` in `/` HTML). Vercel Web Analytics or a Cloudflare-proxied host both work; the important part is **referrer + landing-page dimensions**. Track these referrer hosts as a named channel:

`chatgpt.com`, `chat.openai.com`, `perplexity.ai`, `copilot.microsoft.com`, `www.bing.com` (with `form=COPILOT*` / `q=` AI params), `gemini.google.com`, `www.google.com` with `udm=50` (AI Mode) or `sourceid=chrome` + `aep` params, `claude.ai`, `duckduckgo.com` (DuckAssist).

Caveats to write down before you read the first report: modern AI surfaces often strip the referrer (no-referrer policy) or route through an app, so **referrer attribution undercounts**. Combine with server-log UA hits for `OAI-SearchBot`, `GPTBot`, `PerplexityBot`, `ClaudeBot` — those prove *reading*, not *citing*.

### 9.3 Brand-query tracking

Weekly, manually, in a logged-in browser (not curl): `Stevan Vincent`, `Stevan Vincent developer`, `Stevan Vincent AI engineer`, `vann.my.id`, `Stevan Vincent GachaStore`. Record for each: does an AI Overview / AI Mode answer appear, is the site cited, what is the snippet. A plain spreadsheet of 5 queries × 4 weeks is enough; do not spend money on rank trackers for a personal name.

### 9.4 Cloudflare bot analytics

Today `www.vann.my.id` is **DNS-only** in Cloudflare (no `cf-ray` on responses — verified). So Cloudflare's bot analytics only see the apex redirect. Either (a) proxy `www` through Cloudflare (orange cloud) and keep Vercel as origin, then use Security → Bots / Analytics → "Bot traffic" to see verified-bot hits, or (b) stay on Vercel and read bot traffic from Vercel logs / a log drain. Pick one before launch; without it you cannot answer "is GPTBot actually reading /works/parleyai".

### 9.5 llms.txt adoption caveats

- No vendor publishes that it *reads* `llms.txt` for AI answers or training. It is a proposed convention (llmstxt.org), not a standard with a consumer.
- Do not expect it to change rankings; expect it to make a *cooperative* agent's single fetch cheaper and more accurate.
- Measure it as: 200 response, valid format, and a `llms-full.txt` that regenerates with the build. Do not build a KPI on it.
- Keep it derived from `src/data/*` so it cannot drift from the site (the failure mode that makes llms.txt actively harmful: stale numbers).

### 9.6 What "working" looks like in 90 days

| Metric | Baseline (today) | 90-day target |
|---|---|---|
| JSON-LD present | 0/14 pages | 14/14 |
| Contiguous "Stevan Vincent" in body text | 0 on `/` and `/works` | ≥1 on every page |
| llms.txt / robots.txt / sitemap | 404 / 404 / 404 | 200 / 200 / 200 |
| Bing `site:` coverage | unknown | known, ≥14 URLs |
| Brand queries with site in top 10 | 0 of 3 tested | ≥1 of 3 |
| AI-referrer channel | not measurable | instrumented |

---

## 10. Findings table

Severity: **critical** = blocks the entity from being understood; **high** = degrades every AI answer; **medium** = degrades some; **low** = polish.

| ID | Sev | Issue | Evidence | Impact | Exact fix |
|---|---|---|---|---|---|
| G1 | critical | **No structured data on any page** | `application/ld+json` count = 0 on `/`, `/works`, `/works/gachastore`, `/experience/pt-diviza-global-sinergi`, `/experience/…/mcu-platform` | No machine identity: engines cannot resolve Person/Project/Organization, cannot attach `sameAs`, cannot show rich entity panels | Add `@graph` from §3.1 to `Layout.astro` (new `jsonLd` prop, injected in `<head>`); per-template variants §3.2 |
| G2 | critical | **H1 text is character-split and duplicated** — the name extracts as `S S t t e e v v a a n n …` | live H1 inner text; `Hero.astro:27-78` (base + `data-hero-letter-glitch` copies) | Highest-weight on-page signal for "who is this" is unusable to text extractors | Render one real `<h1>Stevan Vincent</h1>` (e.g. visually hidden inside the hero, or `aria-label` moved to a `<span>` wrapper) and keep the per-letter animation on `aria-hidden="true"` spans |
| G3 | high | **Decorative duplication pollutes extracted text** — work titles ×5, approach sentence ×2, home text 487 words vs 262 meaningful | `/works` textContent `GachaStore GachaStore GachaStore GachaStore GachaStore`; `WorkList.astro:28-42`; `index.astro:28-47` | Models see repetition as low-quality/boilerplate; token waste; wrong "5 products named GachaStore" reading | Keep one copy marked `aria-hidden="true"` **and** add `hidden`/`sr-only`-free base copy as the only text node; or drop the four cube faces to a CSS `::before/::after` (static, non-text) — minimum change: set the base `<span>` from `opacity-0` to the accessible copy and mark the 4 faces `aria-hidden` + `data-text=""` |
| G4 | high | **`/llms.txt` and `/robots.txt` both 404** — no declared AI policy, no discovery | §1.3 status table; no file in `public/`; `dist/` has none | No `Sitemap:` hint; no intent signal for AI crawlers; default-allow is accidental, not chosen | Ship `/robots.txt` (allow + `Sitemap:`) and `/llms.txt` + `/llms-full.txt` from §2; both generated in `src/pages/*.ts` |
| G5 | high | **Full name never appears as contiguous body text** | body textContent count of `Stevan Vincent` = **0** on `/` and `/works`; only `©StevanVincent`, "my name is Stevan" | Retrieval models cannot confidently bind the page to the person; brand queries stay ambiguous | One sentence with the full name in body copy on `/`, `/works`, and each detail template (§5.1) |
| G6 | medium | **`/works` has no H1 and 71 meaningful words for 7 projects** | `works.astro:22` uses `<h2>`; text dump §4.7 | Index page contributes almost nothing to an answer about the portfolio | `<h1>Works</h1>` + intro paragraph + outcome table (§5.2) |
| G7 | medium | **Loader paints a full-screen blank over content and only JS removes it** | `PageLoader.astro:1-11` `fixed inset-0 z-40 … bg-paper`; `Layout.astro:168-173` `hideLoader()`; no `<noscript>` | JS-less renderers and screenshot agents see a white page; slow first paint for everyone | Add `<noscript><style>#page-loader{display:none}</style></noscript>` (or `hidden` + class toggled by JS), and shorten the 4.5 s cap |
| G8 | medium | **No canonical, OG/Twitter, or meta robots on any template** | grep on 5 live pages → none; `Layout.astro:19-30` | Duplicate-host ambiguity (apex vs www) for the entity URL; no social/AI preview card | Add `<link rel="canonical" href={Astro.url}>` + `og:*` in `Layout.astro` (coordinate with 01-technical) |
| G9 | medium | **No dates: no `<time>`, no `dateModified`, no "last updated"** | `grep '<time'` = 0 on all templates; only `year: "2026"` | AI answers cannot state freshness; recency re-ranking penalises the site | `<time datetime="2026">2026</time>` in work/experience headers; `dateModified` in JSON-LD; visible "Last updated" line (§5.4) |
| G10 | medium | **No answer-first summary, FAQ, author bio, availability or glossary** | §5 table | Question-shaped queries ("who is…", "is … available") have nothing to quote | Add §5.1 home block, §5.2 table, §5.3 role-at-a-glance, §5.4 bio, §5.5 glossary |
| G11 | low | **No `/experience` index; nav "Experience" is an anchor into the home page** | `/experience` → 404; nav href `/#experience` (`SiteHeader.astro`) | No crawlable parent for the 2 experience pages; no `ItemList` for roles | Either create `/experience` (index like `/works`) or breadcrumb Home → Home#experience → Role |
| G12 | low | **Only 4 outbound project links; no citations elsewhere** | `works/*.json` `links[]`; `socials.ts` | Trust/verifiability weaker than it could be; no corroborating sources to cite | Surface the existing links as visible text links in the work header, not just an action button |
| G13 | low | **Off-site name mismatch and thin profiles** | GitHub API: `name: "Vann"`, `company: null`, bio has no role; CV `sameAs` only apex; LinkedIn 999 | Entity resolution across surfaces fails; competitors with the same name win the brand query | §6 checklist (GitHub name/bio, CV `sameAs`, LinkedIn headline) |
| G14 | low | **No analytics at all** | no `gtag`/`va.vercel-scripts`/`cloudflareinsights` in `/` HTML; no analytics in `src/` | No AI-referrer or bot-read telemetry; every GEO decision stays blind | §9.2 — one analytics layer with referrer dimensions |
| G15 | info | **Search visibility not measurable from here** | Bing `site:` returned YouTube/WhatsApp/zhihu canned results; DDG timed out; Google interstitial; Mojeek captcha | Prevents any index-coverage claim in this report | Use GSC + Bing Webmaster; re-test manually in a browser |

---

## 11. Top 5 priorities (ordered by leverage per hour)

1. **Ship the entity graph** (G1 + G5). One `jsonLd` prop in `Layout.astro`, the §3.1 graph on `/`, the two variants on detail pages, and one full-name sentence in body copy. This is the difference between "a portfolio site" and "a known person with seven named projects" to every engine.
2. **Un-break the text layer** (G2 + G3). Real `<h1>Stevan Vincent</h1>`, single copy of each project title, single copy of the approach statement. Surgical, no visual change, biggest extractability win.
3. **Add `/llms.txt`, `/llms-full.txt`, `/robots.txt`** (G4). Generated from `src/data/*` so the numbers cannot drift. Low cost, removes the "no declared policy" state.
4. **Turn `/works` into an answer** (G6 + G9). H1, two-sentence intro, 7×5 outcome table with `<time>` years. Today it is 71 words; this is the page AI engines will cite most.
5. **Instrument before optimising** (G14 + §9). Analytics with referrer dimensions + GSC + Bing Webmaster, then re-run the brand queries in 30 days. Without this, everything above is unmeasured.

Runner-up (do it, it's free): fix the GitHub display name to "Stevan Vincent" and the bio to the role — G13.

---

## 12. Limitations

- **Search visibility is unverified.** Google, DuckDuckGo and Mojeek blocked anonymous automated access (interstitial, timeout, captcha); Bing's anonymous HTML/RSS endpoints returned clearly degraded canned SERPs for `site:` queries. I therefore make **no claim** about Bing/Google indexed-URL counts, rankings, or AI Overview presence. The only defensible visibility statement is the negative one for the personal name in Bing RSS (§8), and even that is one engine, one moment.
- **LinkedIn unreadable** (HTTP 999). Any statement about the profile's headline/experience would be a guess and is omitted.
- **No backlink data.** No authority metric can be computed from here; the authority score (3/10) is based on verified profile existence and consistency, not on links.
- **Vendor crawler semantics are background knowledge, not re-fetched.** The audit verifies *what the server returns to each UA*; the mapping of UA → product feature is not independently re-verified in this session.
- **Text extraction was measured with two models** (raw `textContent`-style stripping, and `aria-hidden`-aware stripping). Real extractors vary (Readability, Jina, vendor pipelines); the duplication and character-splitting findings hold under any of them, but exact word counts will differ slightly.
- **JS-render behaviour was inferred from source**, not measured with a headless browser (the performance workstream owns that). The loader/`autoAlpha` reasoning follows `Layout.astro:370-403` and `PageLoader.astro` exactly.
- **Route count in the brief is wrong:** verified routes are 7 works, **2 experiences** (`pt-diviza-global-sinergi`, `freelance-frontend-developer`) and **3 nested projects** (`mcu-platform`, `pertamina-marine-solutions`, `mantera-murni`). 14 pages total including `/` and `/works`; `/experience` is 404. All 14 returned `200`.
- **Freshness claim**: `last-modified` reflects the last deploy (2026-12-24T17:37:24Z); it is not a content-review date.

---

## Appendix A — verified URL matrix

| URL | Status | Bytes | Template |
|---|---|---|---|
| `/` | 200 | 50 485 | `src/pages/index.astro` |
| `/works` | 200 | 25 353 | `src/pages/works.astro` |
| `/works/gachastore` | 200 | 14 581 | `src/pages/works/[id].astro` |
| `/works/snapldr` | 200 | 15 507 | ″ |
| `/works/helx` | 200 | 15 122 | ″ |
| `/works/parleyai` | 200 | 15 244 | ″ |
| `/works/webkreatif` | 200 | 15 197 | ″ |
| `/works/overtunes` | 200 | 15 153 | ″ |
| `/works/miru` | 200 | 15 123 | ″ |
| `/experience/pt-diviza-global-sinergi` | 200 | 18 549 | `src/pages/experience/[id].astro` |
| `/experience/pt-diviza-global-sinergi/mcu-platform` | 200 | 16 716 | `src/pages/experience/[id]/[project].astro` |
| `/experience/pt-diviza-global-sinergi/pertamina-marine-solutions` | 200 | 14 980 | ″ |
| `/experience/freelance-frontend-developer` | 200 | 16 942 | `src/pages/experience/[id].astro` |
| `/experience/freelance-frontend-developer/mantera-murni` | 200 | 15 766 | `/experience/[id]/[project].astro` |
| `/experience` | **404** | 79 | — |
| `/works/` | 200 | — | trailing slash tolerated |
| `/works/GachaStore` | 404 | — | case-sensitive slugs |

## Appendix B — verified data facts used in proposals

- Works (7): GachaStore 2026, Snapldr 2026, Helx 2026 (archived), ParleyAi 2026 (archived), WebKreatif 2025 (archived), Overtunes 2024 (archived), Miru 2024 (archived). `featured: true` → GachaStore, Snapldr, Helx.
- Quantified outcomes present in data: 7,200+ transactions / 97% success / ~1 min order (GachaStore); 30+ one-click apps / <1 min deploy (Helx); 1,000+ Google Play downloads (Miru); "thousands of servers" (Overtunes); <2 min provisioning (WebKreatif); 7,000+ users (Pertamina Marine Solutions); 10,000+ visitors/month (Mantera Murni).
- Experience (2): PT Diviza Global Sinergi — Frontend Developer (Part-time), Feb 2026 — Now, Jakarta; PT Mantera Murni Internasional — Freelance Frontend Developer, Feb 2025 — Apr 2025, Tangerang.
- Contact: `me@vann.my.id`; location "BSD, Tangerang Selatan"; GitHub `@Vann-Dev`; LinkedIn `/in/stevanvincent/`; CV `cv.vann.my.id`.
- Stack shown on the home hero: TypeScript, React, Next.js, Go, Laravel, Tailwind CSS, Prisma, Docker, PostgreSQL, Redis, Firebase, GitHub Actions, Cloudflare, Codex.

## Appendix C — commands used (reproducible)

```sh
# AI crawler matrix (3 URLs x 10 UAs)
for ua in GPTBot OAI-SearchBot ChatGPT-User ClaudeBot Claude-Web PerplexityBot \
          Google-Extended Bingbot CCBot Applebot-Extended; do
  curl -sS -A "$ua" -o /tmp/b_$ua.html -D /tmp/h_$ua.txt \
       -w '%{http_code} %{size_download}\n' https://www.vann.my.id/works
done

# machine-readable surface
for p in /robots.txt /sitemap.xml /sitemap-index.xml /llms.txt /llms-full.txt; do
  curl -sS -o /dev/null -w "$p %{http_code}\n" "https://www.vann.my.id$p"
done
curl -sS https://www.vann.my.id/ | grep -c application/ld+json      # 0
curl -sS https://www.vann.my.id/ | grep -o '<link rel="canonical"[^>]*>'  # none
curl -sS -H 'Accept-Encoding: gzip, br' -D - -o /dev/null https://www.vann.my.id/ | grep -i content-encoding  # br

# entity surfaces
curl -sS -H 'Accept: application/vnd.github+json' https://api.github.com/users/Vann-Dev
curl -sSL -o /dev/null -w '%{http_code} %{url_effective}\n' https://cv.vann.my.id/
curl -sSL -o /dev/null -w '%{http_code}\n' -A 'Mozilla/5.0 …' https://www.linkedin.com/in/stevanvincent/   # 999

# visibility
curl -sS 'https://www.bing.com/search?q=site%3Avann.my.id&format=rss'
curl -sS 'https://html.duckduckgo.com/html/?q=site%3Avann.my.id'   # timeout
```
