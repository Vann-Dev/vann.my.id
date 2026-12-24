# On-page, content, entity, E-E-A-T and social-metadata audit

**Site:** https://www.vann.my.id (apex 308 → www)
**Audited:** 2026-12-25
**Scope:** on-page/content SEO, heading semantics, E-E-A-T, internal linking, images, OG/Twitter/entity metadata, query mapping, language/market.
**Method:** fetched live HTML for all 14 existing routes with `curl`; parsed titles/meta/H1/H2/links/images with Python stdlib; read Astro templates and data; rendered the site in headless Chrome 158 at 1440×1000, waited 10 s, read computed styles and `innerText`; captured screenshots. No repo files were changed.

## Score: 41 / 100 for on-page/entity readiness

This is a weighted audit score, not a traffic or ranking prediction.

| Area | Score | Why |
|---|---:|---|
| Metadata, titles, descriptions | 13/20 | Unique titles/descriptions on all 14 routes; many descriptions are too short; 4 titles exceed 60 chars. |
| Heading structure, semantics, visibility | 6/20 | Works index has no H1; scroll-triggered GSAP hides a large share of rendered text on several templates. |
| Content depth and proof | 7/20 | Case studies are 64–84 words of main copy; some good quantified outcomes; no Problem/Approach/Impact structure. |
| E-E-A-T and entity signals | 4/20 | No About page, headshot, credentials, testimonials, byline or explicit years on the site. |
| Internal linking | 7/10 | No orphans and shallow depth, but hidden/empty/duplicated anchor text and no breadcrumbs. |
| Images | 3/10 | Alt coverage exists but is templated; several images are 142–280 px logos stretched into 1600×900 slots. |
| Social/entity metadata | 1/10 | Zero OG/Twitter tags, zero canonical tags, no OG image, no manifest. |

### Route-count discrepancy (verified)

The brief says “7 experience pages”. Source and live both contain **2 experience pages** and **3 nested project pages**:

- `src/data/experience.ts:34-132` defines exactly two experiences.
- Live `/experience/pt-diviza-global-sinergi`, `/experience/freelance-frontend-developer` return 200.
- Nested: `/experience/pt-diviza-global-sinergi/mcu-platform`, `/experience/pt-diviza-global-sinergi/pertamina-marine-solutions`, `/experience/freelance-frontend-developer/mantera-murni`.
- All 14 routes audited: `/`, `/works`, 7 × `/works/<work>`, 2 × `/experience/<experience>`, 3 × `/experience/<experience>/<project>`.

If five experience pages were expected, they are absent from both source and production and cannot be audited.

---

## 1. Metadata inventory for every template/route

All route titles and descriptions are unique (14/14 titles, 14/14 descriptions). Template patterns:

- Home: `Stevan Vincent — Full-Stack Developer & AI Engineer`
- Works: `Works — Stevan Vincent`
- Work: `${title} — Works — Stevan Vincent`
- Experience: `${role} at ${company} — Experience — Stevan Vincent`
- Project: `${project} — ${company} — Stevan Vincent`

| Route | Title (chars) | Meta description (chars) | H1 | H2s |
|---|---|---|---|---|
| `/` | `Stevan Vincent — Full-Stack Developer & AI Engineer` (51) | `Stevan Vincent, full-stack developer and AI engineer based in Indonesia, BSD, Tangerang Selatan.` (96) | `SStteevvaannVViinncceenntt` in raw HTML; accessible name `Stevan Vincent` | Selected works; Work experience; Curriculum vitae; Connect with me |
| `/works` | `Works — Stevan Vincent` (22) | `Projects by Stevan Vincent, full-stack developer and AI engineer based in BSD, Tangerang Selatan.` (97) | **none** | All works |
| `/works/gachastore` | `GachaStore — Works — Stevan Vincent` (35) | `An automated B2C marketplace with more than 7,200 successful transactions and a 97% success rate.` (97) | GachaStore | [ Overview ]; [ Gallery ] |
| `/works/snapldr` | `Snapldr — Works — Stevan Vincent` (32) | `A real-time virtual photobooth with low-latency video and customisable group frames.` (84) | Snapldr | [ Overview ]; [ Gallery ]; [ Links ] |
| `/works/helx` | `Helx — Works — Stevan Vincent` (29) | `A self-hosted PaaS with more than 30 one-click apps and deployment in under a minute.` (85) | Helx | [ Overview ]; [ Gallery ]; [ Links ] |
| `/works/parleyai` | `ParleyAi — Works — Stevan Vincent` (33) | `An embeddable AI agent that negotiates prices without crossing the seller's minimum.` (84) | ParleyAi | [ Overview ]; [ Gallery ]; [ Links ] |
| `/works/webkreatif` | `WebKreatif — Works — Stevan Vincent` (35) | `A WordPress hosting platform that provisions a new site in under two minutes.` (77) | WebKreatif | [ Overview ]; [ Gallery ]; [ Links ] |
| `/works/overtunes` | `Overtunes — Works — Stevan Vincent` (34) | `A Discord music bot built for real-time listening, queue management, and thousands of servers.` (94) | Overtunes | [ Overview ]; [ Gallery ]; [ Links ] |
| `/works/miru` | `Miru — Works — Stevan Vincent` (29) | `An anime-focused mobile entertainment app with more than 1,000 downloads on Google Play.` (88) | Miru | [ Overview ]; [ Gallery ]; [ Links ] |
| `/experience/pt-diviza-global-sinergi` | `Frontend Developer (Part-time) at PT Diviza Global Sinergi — Experience — Stevan Vincent` (88) | `Building React and TypeScript products for occupational health, recruitment, and workforce operations used by thousands of people across Indonesia.` (147) | Frontend Developer (Part-time) | [ Overview ]; [ Selected work ] |
| `/experience/freelance-frontend-developer` | `Freelance Frontend Developer at PT Mantera Murni Internasional — Experience — Stevan Vincent` (92) | `Built a corporate website and product catalogue for PT Mantera Murni Internasional, with a Laravel and Filament CMS the team could operate independently.` (153) | Freelance Frontend Developer | [ Overview ]; [ Selected work ] |
| `/experience/pt-diviza-global-sinergi/mcu-platform` | `MCU Platform — PT Diviza Global Sinergi — Stevan Vincent` (56) | `A React application that digitises medical check-up workflows for hospitals, HSSE teams, workers, and doctors.` (110) | MCU Platform | [ Overview ]; [ Frames ] |
| `/experience/pt-diviza-global-sinergi/pertamina-marine-solutions` | `Pertamina Marine Solutions — PT Diviza Global Sinergi — Stevan Vincent` (70) | `A suite of four workforce applications used by more than 7,000 people in Indonesia.` (83) | Pertamina Marine Solutions | [ Overview ] |
| `/experience/freelance-frontend-developer/mantera-murni` | `Mantera Murni — PT Mantera Murni Internasional — Stevan Vincent` (63) | `A corporate website and self-service product catalogue for PT Mantera Murni Internasional.` (90) | Mantera Murni | [ Overview ]; [ Frames ]; [ Links ] |

### Title/description assessment

- **Title lengths:** 10/14 are ≤60 chars. Over 60: the two experience pages (88, 92), Pertamina (70), Mantera (63). The experience titles will be truncated in most SERPs. Works titles are short (29–35) because the template spends characters on “— Works — Stevan Vincent”.
- **Description lengths:** only 2/14 are in the recommended 120–160 range (the two experience pages, 147 and 153). 12/14 are 77–110 chars. None exceed 160, so there is no truncation risk; the risk is Google rewriting weak snippets.
- **Intent match:** home matches brand + role; work pages match project names; experience pages match company + role; project pages match project + company. `/works` matches only “works”, which is a weak query; “projects” or “portfolio” would match better.
- **H1 alignment:** home H1 is the name only, no role; experience H1 is the role only, no company; works index has no H1. Work/project H1s are correct names.
- **Keyword stuffing:** home description `Indonesia, BSD, Tangerang Selatan` reads like a location keyword list rather than a benefit statement.

Site page source: `src/pages/index.astro:21-25`; `src/pages/works.astro:13-16`; `src/pages/works/[id].astro:30-33`; `src/pages/experience/[id].astro:29-32`; `src/pages/experience/[id]/[project].astro:43-46`.

---

## 2. Heading, landmark and semantic structure

### Heading counts and hierarchy

| Template | H1 count | Hierarchy | Notes |
|---|---:|---|---|
| Home | 1 | h1 → 4 h2 → 2 h3 | H1 name only; no H2 for the approach/About section; “About” nav points to an unlabeled section. |
| Works index | **0** | h2 only | The only heading is `<h2>All works</h2>` (`src/pages/works.astro:22`). |
| Work detail | 1 | h1 → 2–3 h2 | Clean: project name, Overview, Gallery, Links. |
| Experience detail | 1 | h1 → 2 h2 → 1–2 h3 | H1 role only; company is a paragraph below it. `[ Overview ]` and `[ Selected work ]` H2s. |
| Project detail | 1 | h1 → 1–3 h2 | Clean: project name, Overview, Frames, Links. |

### Landmarks

- Present: `header`, labeled `nav` (“Primary”), `main`, `footer`, article on detail pages, second labeled `nav` (“Mobile”).
- The **footer is rendered inside `<main>`** on every page: `src/pages/index.astro:68`, `src/pages/works.astro:36`, `src/pages/works/[id].astro:174`. A `<footer>` scoped inside `<main>` is not exposed as the page-level `contentinfo` landmark in the usual way.
- No skip link to main content.
- No visible breadcrumb on work/experience/project detail pages; only “All works” / “All experience” links.
- Mobile menu is `aria-hidden="true" inert` while closed (`src/components/MobileMenu.astro:9`), so it is correctly removed from the accessibility tree.

### Hidden-vs-visible: what each consumer actually gets

**Verified with live headless Chrome 158, 1440×1000, 10 s after load, no scrolling:**

| Element | Raw HTML (`curl`) | Rendered Chrome, no scroll | Screen reader / AX |
|---|---|---|---|
| Hero H1 | `SStteevvaannVViinncceenntt` — 26 chars, no space, base + glitch duplicate | `innerText` = `Stevan\nVincent`; `aria-label="Stevan Vincent"` | Accessible name from aria-label = “Stevan Vincent”; glitch spans aria-hidden. Correct for SR. |
| Approach statement | Text appears twice: faint characters + `sr-only` duplicate | `innerText` appears twice | One copy: visual paragraph `aria-hidden`, `sr-only` copy exposed. Correct for SR; duplicate for text extraction. |
| Work list titles | Each title appears **5×** per row: 1 base + 4 cube faces | Base `opacity: 0`; all 4 faces `opacity: 0.05` permanently (until hover) | Base title is in AX; faces `aria-hidden`. Screen readers can read the title, but sighted users cannot. |
| Work experience / CV / Connect sections | Full text present | `visibility: hidden` and `opacity: 0` until their ScrollTrigger fires; no scroll = hidden | Excluded from AX tree and `innerText` until scrolled. |
| Experience detail Overview / Selected work | Full text present | `visibility: hidden` at rest; all overview paragraphs and project H3s hidden | Excluded from AX/reader text until scrolled. |
| Project detail Overview / Frames | Full text present | `visibility: hidden` at rest | Excluded from AX/reader text until scrolled. |
| Page loader | Full-screen `#page-loader` overlay with “0%” | Visible for the intro; hidden by JS after ~2.5 s (up to ~7 s worst case) | `aria-hidden="true"`; ignored by SR. No-JS users are stuck behind it. |
| Mobile menu | Full nav present | `invisible`/`opacity-0` while closed | `inert` + `aria-hidden`; correctly hidden. |
| External-link overlay | “You're heading to an external link.” | `visibility: hidden` at rest | `aria-hidden`; correctly hidden. |

**Measured rendered text loss (body.textContent vs body.innerText):**

| Page | textContent chars | innerText chars | What disappears from innerText |
|---|---:|---:|---|
| Home | 1,984 | 1,006 | Entire Work experience, Curriculum vitae, and Connect sections; approach copy is duplicated. |
| Experience (Diviza) | 1,596 | 723 | Overview paragraphs, Selected work H2, project H3s and summaries. |
| Project (MCU Platform) | 1,204 | 682 | Overview, the 2026 · role line, both description paragraphs, Frames H2. |
| Work detail (GachaStore) | 1,040 | 956 | Only the aria-hidden loader/external overlay text. Detail content is visible. |
| Works index | 723 | 671 | Only hidden overlays. The page still has no H1 and almost no copy. |

This is the largest on-page issue: on the default non-reduced-motion path, major copy is hidden by `gsap.from(..., { autoAlpha: 0, scrollTrigger: ... })`:

- `src/components/WorkExperience.astro:150-177` (heading + rows, trigger at 82–85% viewport)
- `src/components/CvSection.astro:249-273`
- `src/components/ConnectSection.astro:101-127`
- `src/pages/experience/[id].astro:253-276`
- `src/pages/experience/[id]/[project].astro:258-278`

Google can still see the raw HTML, so this is not a guaranteed deindexing problem, but it reduces the rendered/visible text, weakens snippet extraction, and removes content from the accessibility tree until a visual scroll happens. Reader-mode implementations vary; a visibility-based extractor would drop the same text.

### Source detail for the hero duplication

`src/components/Hero.astro:27-78`: the H1 has `aria-label="Stevan Vincent"` (line 29), then two aria-hidden word spans (lines 32 and 64), each letter rendered twice: a base letter (line 35/67) and a glitch duplicate (lines 37–39/69–71). The raw text has no space between “Stevan” and “Vincent” and doubles every character. Rendered `innerText` is correct because the glitch copy is visually hidden.

### Screen-reader assessment

Good: H1 aria-label gives the correct name; glitch copies are aria-hidden; the approach section exposes exactly one `sr-only` copy; links with overlay anchors have explicit `aria-label`s; mobile menu is inert; loader is aria-hidden; landmarks include labeled navs.

Bad/risky: the hidden scroll sections are removed from the AX tree; the `footer` is nested in `main`; no skip link; the “About” nav target has no heading; the works index has no H1; work-list titles are visually unreadable; the hero role statement is a `p role="button"` rather than a heading, so the key “Front-End and Full-Stack Developer based in Indonesia” value proposition is not a heading or a normal paragraph.

---

## 3. Content quality and depth

Word counts below are whitespace-token counts of main content excluding header, nav and footer. The work-list titles are repeated 5× and the approach sentence is duplicated, so unique prose is even lower than the raw counts.

| Template | Main tokens | What is there | What is missing |
|---|---:|---|---|
| Home | 231 | Name/role, one-sentence approach (duplicated), 3 featured project names, 2 experience summaries, CV CTA, contact footer | No proper bio/About, no services/offer, no personal photo, no years, no credentials, no testimonials, no project summaries in the list |
| Works index | **11 tokens** | “All works”, 7 project names/years (each name repeated 5×), “Back home”; zero prose | No intro, no filter/category, no summaries, no proof, no descriptive context; the visible titles are near-invisible |
| Work case studies | 64–84 | Year, role, stack, 2 paragraphs, gallery, some external links | No Problem/Approach/Impact sections, no client/team, no duration, no testimonial, no dated update, no byline, no measurable outcome for some (Snapldr, WebKreatif) |
| Experience pages | 104–129 | Company, period, location, focus tags, 2 paragraphs, 1–2 project rows | No company link, no team size, no outcomes in headings, no testimonial, no byline/date |
| Project pages | 69–87 | Year, role, company, stack, 2 paragraphs, gallery | No explicit problem/approach/outcome structure, no client quote, no dates beyond year, no byline |

### Quantified outcomes present (self-reported)

- GachaStore: 7,200+ successful transactions; 97% success rate; ~1 minute per order (`src/data/works/gachastore.json:7-12`).
- Helx: 30+ one-click apps; deploy under a minute (`src/data/works/helx.json:8-13`).
- Miru: 1,000+ Google Play downloads (`src/data/works/miru.json:8-14`).
- Overtunes: 6,000+ servers; 14,000 users; no paid promotion (`src/data/works/overtunes.json:8-14`).
- ParleyAi: 40 negotiation simulations without violating floor (`src/data/works/parleyai.json:8-14`).
- WebKreatif: new site in under two minutes (`src/data/works/webkreatif.json:8-14`).
- Snapldr: ~6 photos combined in 3–5 seconds (`src/data/works/snapldr.json:10-13`).
- Diviza: products used by thousands; 7,000+ people for Pertamina Marine Solutions (`src/data/experience.ts:42-43,77-79`).
- Mantera Murni: 10,000+ visitors per month (`src/data/experience.ts:97-103`).

These are meaningful, but mostly self-reported and not linked to live evidence. GachaStore has no external link; Helx/Miru/Overtunes/ParleyAi/WebKreatif link GitHub only; Snapldr and Mantera Murni have live sites. Add dates and a “how measured” note for each metric.

### Structure and depth

There are no “Problem / Approach / Impact” headings. The strongest problem framing is in the experience pages (`src/data/experience.ts:45-47,100-102`) and the MCU project (`src/data/experience.ts:66-67`), but it is buried in two paragraphs. A portfolio case study needs at least: context/problem, constraints, role/stack/team, approach, outcome with dates, proof link, and what the author learned. Current 64–84-word work pages are too thin to rank for project-name queries or to establish expertise.

---

## 4. E-E-A-T audit

| Signal | Status | Evidence |
|---|---|---|
| Real name | Present | “Stevan Vincent” in titles, hero aria-label, CV |
| Role | Present but inconsistent | Site: “Full-Stack Developer & AI Engineer”; hero: “Front-End and Full-Stack Developer”; CV: “Frontend Developer - Fullstack Developer”; Diviza role: “Frontend Developer (Part-time)” |
| Location | Present but inconsistent | Meta: “Indonesia, BSD, Tangerang Selatan”; footer: “BSD, Tangerang Selatan”; CV: “Tangerang Selatan, Indonesia” |
| Email | Present but inconsistent | Site/footer/socials: `me@vann.my.id` (`src/data/socials.ts:20-23`, `SiteFooter.astro:16`); CV: `stevanvincent05@gmail.com` plus phone |
| About/bio | Weak | One sentence in `src/pages/index.astro:16-17`; no About page |
| Photo/headshot | Absent | No personal headshot is used by any template; all images are stack logos, company logos, project screenshots, QR and cursor previews |
| Years of experience | Absent | Site never states years; dates imply 2025–present roles and 2024–present projects. Do not invent a number; derive it from verifiable dates. |
| Education/credentials | Absent from site | CV shows SMK Strada Daan Mogot (Animation, 2020–2023), Universitas Bunda Mulia (Information Systems, 2023–expected 2027), IC3 GS6 Level 1 (Dec 2022, ID 90088748), AIBIZ (Dec 2026, CertNexus link). None appear on the portfolio. |
| CV link | Present | `CvSection.astro:2,23-32,43-59`; CV live at https://cv.vann.my.id (200) but `lang="id-ID"` |
| Social profiles | Partial | GitHub verified 200; API name “Vann”, bio, blog `https://www.vann.my.id`, 42 repos, 83 followers. LinkedIn returned HTTP 999 (bot-blocked), so profile content could not be verified. No `rel="me"`. |
| Author byline | Absent | No visible “By Stevan Vincent” and no `meta name="author"` on any page |
| Dates/updates | Weak | Work/project pages show year only; no published/updated date |
| Testimonials | Absent | No testimonial field in data or copy on any of the 14 pages |
| Client/proof | Partial | Company logos in experience; live links only for some projects; quantified self-reported metrics; no client quotes or press links on-site (off-site mentions not researched) |
| Availability | Vague | Footer “[ Open ]” plus “always looking to meet new people” (`SiteFooter.astro:5-9`); no role type, start date, or timezone |
| Languages | Inconsistent | Site English (`lang="en"`); CV Indonesian (`lang="id-ID"`); no language switch on the portfolio |

### Entity/brand consistency

| Surface | Identity used |
|---|---|
| Page titles | Stevan Vincent |
| Header wordmark | `©StevanVincent` (no space; `SiteHeader.astro:10-13`) |
| Footer | `©2026` only; no name (`SiteFooter.astro:2`) |
| GitHub | login `Vann-Dev`, display name “Vann” |
| LinkedIn | `/in/stevanvincent/` (unverified HTTP 999) |
| Email | `me@vann.my.id` on site; `stevanvincent05@gmail.com` on CV |
| CV | `cv.vann.my.id`, Indonesian, title “Frontend Developer - Fullstack Developer” |
| Domains | `www.vann.my.id`, `cv.vann.my.id`; apex redirects 308 to www |

This fragments the entity: “Stevan Vincent”, “StevanVincent”, “Vann”, and two emails. Add one canonical name/role/email and a `sameAs` set (GitHub, LinkedIn, CV) via Person/ProfilePage schema and `rel="me"`.

### What is missing or inconsistent

Missing: About page, real bio, headshot, years, education/certifications on-site, testimonials, client names/quotes, byline, published/updated dates, availability detail, on-site press/mention links (off-site mentions not researched), services/engagement model.

Inconsistent: site email vs CV email; site “AI Engineer” vs CV “Frontend/Fullstack”; GitHub “Vann” vs “Stevan Vincent”; `©StevanVincent`/`©2026` vs full name; English site vs Indonesian CV.

---

## 5. Internal linking

### Link graph (verified from live HTML)

| Destination | Inbound internal links | Click depth from `/` |
|---|---:|---:|
| `/` | 13 | 0 |
| `/works` | 8 | 1 |
| Featured works (`gachastore`, `snapldr`, `helx`) | 2–3 | 1 |
| Other works (`miru`, `overtunes`, `parleyai`, `webkreatif`) | 2 | 2 (via `/works`) |
| `/experience/pt-diviza-global-sinergi` | 4 | 1 |
| `/experience/freelance-frontend-developer` | 3 | 1 |
| `mcu-platform` | 2 | 2 |
| `pertamina-marine-solutions` | 2 | 2 |
| `mantera-murni` | 1 | 2 |

No orphans among the 14 routes. All are reachable in 0–2 clicks. Work detail pages chain via “Next project” through all 7 and cycle back to GachaStore. Experience detail pages chain between the two roles. Diviza’s two projects cycle to each other; Mantera has no next-project link (guard `next.slug !== project.slug`).

### Anchor-text quality

- **Bad:** work-list anchor text is the project title repeated 5× and rendered at 0%/5% opacity. Live example: `/works/gachastore` anchor text = `2026GachaStoreGachaStoreGachaStoreGachaStoreGachaStore→`. Source: `src/components/WorkList.astro:27-42`.
- **Bad:** experience-row links and project-row links are empty overlay anchors with only `aria-label`:
  - `src/pages/experience/[id].astro:98-103` — `aria-label="View experience: ..."`, no text.
  - `src/pages/experience/[id].astro:156-161` — `aria-label="View project: ..."`, no text.
  Live anchor text is literally empty for these links. Google may use aria-label as a fallback, but this is weak anchor text for the site’s most important paths (home → experience → project).
- **Generic but acceptable:** header “Work”, “Experience”, “About”, “CV”, “Connect”; “See all works”; “All works”; “Back home”; footer “say hello”.
- **Good:** next-project links include `[ Next project ]` + destination title + year/role; work/project headings are descriptive.
- **Missing:** no footer navigation (only email/location); no breadcrumbs; no related-content links between works and experience; no “Back to top”.

### Discovery

`/robots.txt`, `/sitemap.xml`, and `/sitemap-index.xml` all return 404 (technical workstream, but relevant to discovery). Internal links do reach every page, so missing sitemap is a reinforcement/verification issue rather than an orphan cause.

---

## 6. Images

### Coverage

- Images with `alt`: all `<img>` elements have an `alt` attribute (present, sometimes empty) on all 14 routes.
- Home: 18 images, 17 `alt=""` (14 stack logos, 2 company logos, 1 WorkCursor hover preview), 1 descriptive CV QR alt.
- Works index: 1 image (`alt=""` WorkCursor preview); no project thumbnails.
- Work detail: 1 preview + 2–4 gallery images; all have alt, but the gallery alt is the template `${title} detail`.
- Experience detail: company logo `alt=""` and cursor preview `alt=""`; company name is adjacent, so empty alt is acceptable; the cursor preview is decorative.
- Project detail: preview `${title} preview`, gallery `${title} detail ${n}`, next thumbnail `alt=""`; next thumbnail is redundant with link text, acceptable.
- No human headshot. `hero-1/2/3.jpg` are scenery, not used by the hero (the hero uses stack SVGs).

### Alt quality and content-bearing images

Content-bearing: every work/project preview and gallery screenshot (UI/product evidence), company logos (identity/proof, though adjacent text makes empty alt acceptable), CV QR (functional), hero stack icons (expertise signal but currently no textual equivalent).

Decorative: WorkCursor/ExperienceCursor hover previews, next-project thumbnail (redundant), stack icons if treated as pure decoration.

The gallery alt text is not useful: “GachaStore detail”, “MCU Platform detail 1”, etc. `src/pages/works/[id].astro:115-118` and `src/pages/experience/[id]/[project].astro:146-157`.

### Technical image quality (verified files)

| Asset | Actual dimensions | Declared/displayed | Problem |
|---|---|---|---|
| `parleyai-preview.png` | 142×142 (logo) | Work preview `1600×900` | Logo stretched into a 16:10 screenshot slot; extremely blurry |
| `webkreatif-preview.png` | 280×280 (logo) | Work preview `1600×900` | Same; logo cropped/stretched |
| `diviza-mcu-2.png` | 270×478 | Project hero `1200×1500` | 4.4× upscale; aspect ratio mismatch (0.565 vs 0.8) |
| `diviza-mcu-1.png` | 270×478 | Gallery `1400×1000` | 5× upscale; wrong aspect ratio |
| `diviza-mcu-3/4/5.png` | 1280×960 | Gallery `1400×1000` | Near-match but 0.75–1.0 MB each |
| `pertamina-marine-solutions-1.png` | 960×1280 | Project hero `1200×1500` | Upscaled |
| `mantera-murni-about/products/contact.png` | 1600×857 | Gallery `1400×1000` | Aspect mismatch (1.87 vs 1.4) |
| `gachastore-dashboard.png` | 1920×934 | Preview `1600×900` | Oversized; near aspect match |
| `snapldr-home.png` | 1600×1000 | Preview `1600×900` | Aspect mismatch |
| `helx/miru/overtunes-preview.png` | 1200×600 (or 1200×600) | Preview `1600×900` | Upscaled/letterboxed |
| `diviza-logo.png` | 512×360 | Logo `128×128` | Non-square; object-contain, acceptable |

All content images are PNG; several are 0.7–0.9 MB. The repository contains `hero-1/2/3.jpg` (900×900 scenery) and `exam.webp` (512×512) but they are not the main case-study images. No WebP/AVIF variants of the actual screenshots.

`src/pages/works/[id].astro:93-99` hardcodes preview `width="1600" height="900"`; project preview at `src/pages/experience/[id]/[project].astro:91-99` hardcodes `1200×1500`; gallery at lines 148–156 hardcodes `1400×1000`. These attributes do not match actual files, so the browser reserves the wrong aspect ratio and/or upscales. Preview `<img>` in work detail has no `loading` attribute, so it is eager; gallery images are lazy.

### Alt-text rules to adopt

1. Describe what the image shows and why it matters: product + screen + key data. Example: `alt="GachaStore transaction dashboard showing 7,200 completed orders and 97% success rate"`.
2. Use 8–16 words, unique per gallery image; no “image of”, no keyword stuffing, no filename.
3. If the image is adjacent to the same text (company logo next to company name, next-project thumbnail next to project title), use `alt=""` and treat it as decorative.
4. If an image is the only content of a link, its alt must describe the destination, not “click here”.
5. QR codes: describe the destination (`QR code to open Stevan Vincent's CV at cv.vann.my.id`) — already correct at `CvSection.astro:52`.
6. Charts/metrics: describe the trend and key value in alt, and repeat the data in a caption or adjacent table.
7. Stack icons: either `alt=""` with a visible/sr-only “TypeScript, React, Next.js, Go…” list, or `alt="TypeScript"` etc. if they are meant to carry meaning.
8. Hero glitch/letter duplicates must be aria-hidden; never put the real accessible name only in a duplicated visual span.

### OG image spec

- **Default:** 1200×630 px, sRGB, JPEG/PNG/WebP, <300 KB, absolute URL `https://www.vann.my.id/og/default.png`.
- Content: “Stevan Vincent” + “Full-Stack Developer & AI Engineer” + “vann.my.id”, safe margins ≥60 px, high contrast; no tiny text.
- **Work:** project screenshot or logo-friendly composition + project name + “Case study”; do not stretch a 142 px logo.
- **Experience:** company name/logo + role + dates.
- **Project:** project title + company + screenshot.
- Add `og:image:width="1200"`, `og:image:height="630"`, `og:image:alt`, `twitter:card="summary_large_image"`, `twitter:image:alt`.
- Test with Facebook Sharing Debugger, LinkedIn Post Inspector and X Card Validator after deployment (not available in this audit).

---

## 7. Social/entity metadata

### Verified on all 14 live pages

- `og:*`: **0 tags**.
- `twitter:*`: **0 tags**.
- `rel="canonical"`: **0 tags**.
- `meta name="author"`: **0 tags**.
- `application/ld+json`: **0 blocks**.
- `hreflang`: **0 tags**.
- `<html lang="en">` on all portfolio pages.
- `meta name="theme-color" content="#ffffff"` present (`src/layouts/Layout.astro:24`).
- Favicons: `/favicon-star.svg` (200), `/favicon-star.ico` (200), `/favicon.ico` (200), `/favicon.svg` (200). The ICO contains 64×64 and 48×48 images but the link declares `sizes="32x32"` (`Layout.astro:25-26`).
- `/site.webmanifest`: **404**. `/apple-touch-icon.png`: **404**. `/og-image.png`: **404**.

### Consequences

- Sharing any page on LinkedIn, X, WhatsApp, Slack or Discord produces a blank/generic card.
- Search engines must infer page titles/descriptions without `og:title`/`og:description`; the `<title>`/meta description still work for search, but social/entity previews are broken.
- No canonical means query-string/hash variants and any HTTP/HTTPS or apex duplicates rely on the 308 redirect alone; add self-referencing canonicals.
- No Person/ProfilePage/WebSite schema or `sameAs`; entity consolidation between `vann.my.id`, GitHub, LinkedIn and `cv.vann.my.id` is left to chance.
- No manifest/apple-touch-icon weakens install/mobile brand presentation.

`Layout.astro:20-29` is the entire head template; it has description, theme-color, two favicons, font preload and title, but no OG/Twitter/canonical/manifest.

---

## 8. Keyword/query map

These are query classes and page mappings, not traffic or volume estimates.

| Query class | Example queries | Best page | Current status |
|---|---|---|---|
| Brand | “Stevan Vincent”, “Stevan Vincent developer”, “vann.my.id”, “Vann-Dev” | `/` | Title/H1 name strong; no Person schema; entity split across Vann/StevanVincent/GitHub |
| Role + location | “full stack developer Indonesia”, “frontend developer Tangerang Selatan”, “React developer Indonesia”, “AI engineer portfolio Indonesia” | `/` and future `/about` | Home meta/title include role/location; H1 only name; no body heading for the role; “AI Engineer” claim not backed by an AI role/case study index |
| Stack | “React developer”, “Next.js developer”, “Go developer”, “Laravel developer” | `/` (hero icons + tags) | Stack icons are unlabeled decorative images; stack appears in experience tags and project meta, not in indexable headings |
| Project names | “GachaStore”, “Helx PaaS”, “Snapldr photobooth”, “Overtunes Discord bot”, “ParleyAi”, “WebKreatif”, “Miru app” | `/works/<work>` | Unique pages exist and H1 matches; copy is 64–84 words, so ranking depth is weak |
| Experience/company | “PT Diviza Global Sinergi frontend developer”, “PT Mantera Murni website” | `/experience/<slug>` | Titles include company + role; descriptions are good; H1 omits company; company not linked |
| Project + company | “MCU Platform Diviza”, “Pertamina Marine Solutions dashboard”, “Mantera Murni product catalogue” | `/experience/<slug>/<project>` | Good title/H1; thin content; project rows on parent experience page use empty anchor text |
| Local service | “jasa pembuatan website Tangerang Selatan”, “freelance web developer Jakarta” | **none** | No Services/Contact/local page; site is English-only |
| Hiring | “hire full stack developer Indonesia”, “remote React developer” | `/` | No visible availability/engagement model; footer “[ Open ]” is vague |
| CV | “Stevan Vincent CV”, “Stevan Vincent resume” | `cv.vann.my.id` | CV is linked and live; separate subdomain, Indonesian, different email/role; no `rel=me`/sameAs |

### Cannibalisation and gaps

- `/` and `/works` both list projects; home says “Selected works”, works says “All works”. Low-level cannibalisation for “works”/“projects”. Make `/works` the project hub with a unique H1/intro and keep home brand-led.
- Experience pages contain H3 project names (“MCU Platform”, “Pertamina Marine Solutions”) while project pages own those H1s. Strengthen the project page as the canonical detail and make the experience H3 a real descriptive link, or accept the experience page as a supporting mention.
- `cv.vann.my.id` may compete for “Stevan Vincent CV”; keep it as the CV destination, link it with `rel="me"`, and align name/role/email.
- Missing pages: About, Services/Engagements, Contact, Blog/Notes, Testimonials. A personal portfolio with no About/Contact route leaves brand, hiring and local-service intent to the homepage.
- No category/tag pages for “AI”, “React”, “Go”, “Laravel”; stack queries have no dedicated target.
- No Indonesian pages; local commercial queries have no target.

---

## 9. Language and market

Verified: all portfolio pages are `<html lang="en">` and English copy; the CV is `<html lang="id-ID">` and Indonesian. There is no language switch or `hreflang`.

Assessment (assumption: the site is meant to support both remote/international opportunities and Indonesia-based freelance work; the site itself does not state a target market):

- If the primary goal is **international remote roles or global clients**, English is the right default. Keep English case studies, but make location and timezone explicit (“BSD, Tangerang Selatan, Indonesia · UTC+7”) and align the CV language/link.
- If the primary goal is **Indonesian local clients**, English-only home/contact/service copy will miss queries such as “jasa pembuatan website Tangerang Selatan” or “freelance web developer Jakarta”. Add `/id/` versions of Home, About, Services and Contact, with Indonesian copy, Indonesian case-study summaries, `hreflang` and a visible language switch. Do not machine-translate every deep case study; localize the commercial pages first.
- If both: English at `/`, Indonesian at `/id/`, `hreflang` pairs, and a clear “CV (English / Bahasa Indonesia)” link. The current CV is Indonesian; either add an English CV or label it.

The current `lang="en"` is technically correct for the English copy, but the entity/market story is inconsistent because the CV (the strongest credential document) is Indonesian and uses a different email.

---

## Findings table

Severity: Critical = blocks core content evaluation or creates a serious accessibility/visibility defect; High = materially limits rankings, trust or sharing; Medium = meaningful but fixable; Low = polish.

| ID | Severity | Issue | Evidence | Impact | Exact fix |
|---|---|---|---|---|---|
| ONP-01 | **Critical** | Scroll-triggered GSAP hides core copy from rendered text and the accessibility tree until the user scrolls | `WorkExperience.astro:150-177`, `CvSection.astro:249-273`, `ConnectSection.astro:101-127`, `experience/[id].astro:253-276`, `experience/[id]/[project].astro:258-278`. Live Chrome no-scroll: exp `innerText` 723 vs `textContent` 1,596; project 682 vs 1,204; home 1,006 vs 1,984; computed `visibility:hidden` | Google’s rendered text, snippets, reader modes and screen readers lose 45–57% of the copy on experience/project pages and all of experience/CV/connect on home. Raw HTML still contains it, so this is a risk, not a guaranteed deindex. | Remove `autoAlpha: 0` from scroll-triggered `gsap.from` calls; animate `y`/`scale` only. If a fade is required, use `immediateRender: false` and ensure the resting state is visible. Keep reduced-motion paths. Verify `document.body.innerText` contains “Work experience”, “Overview” and project H3s at 10 s without scrolling. |
| ONP-02 | **High** | Work-list titles are effectively invisible and repeated 5× in the DOM/anchor text | `WorkList.astro:27-42`: base span `opacity-0`; 4 cube faces `opacity-5`, all `aria-hidden`. Live computed all faces `0.05`, base `0`; screenshot shows only years/arrows; anchor text `2026GachaStoreGachaStoreGachaStoreGachaStoreGachaStore→` | Sighted users cannot read project names on `/works` or the home selected list, especially touch (no hover). Search engines see hidden/duplicated anchor text — a hidden-text risk and poor anchor quality. | Keep one visible title at `opacity: 1`; use at most one decorative duplicate for the cube effect; animate transform/opacity on hover but never hide the real anchor text. Remove the `aria-hidden` duplicate title copies from the DOM if possible (CSS pseudo-element or one face). |
| ONP-03 | **High** | Works index has no H1 and almost no content | `src/pages/works.astro:19-34` has only `<h2>All works</h2>`; live H1 count = 0; main content is only 11 whitespace tokens (project names/years, each name repeated 5×), with zero prose | No page-level topic signal; weak for “projects/portfolio” queries; thin-content risk on the hub page that should support all 7 case studies. | Change the heading to `<h1>Projects</h1>` (or “Selected projects”); add a 60–100-word intro about the work, roles and outcomes; add a one-line summary per project. |
| ONP-04 | **High** | No OG/Twitter/canonical metadata or OG image on any page | `Layout.astro:20-29`; live all 14 pages have 0 `og:*`, 0 `twitter:*`, 0 `rel=canonical`; `/og-image.png` 404 | Blank social cards; poor entity consolidation; no canonical defense against variants; social clicks lose context. | Add Layout props for `ogImage`, `ogType`, `canonical`; output `og:title`, `og:description`, `og:url`, `og:image` (absolute), `og:image:width/height/alt`, `og:type`, `og:site_name`; `twitter:card=summary_large_image`, title/description/image; self-referencing canonical. |
| ONP-05 | **High** | Several case-study images are tiny logos stretched into large screenshot slots, and declared dimensions do not match files | `parleyai-preview.png` 142×142, `webkreatif-preview.png` 280×280, `diviza-mcu-2.png` 270×478, `diviza-mcu-1.png` 270×478; templates declare 1600×900 (`works/[id].astro:93-99`), 1200×1500 (`[project].astro:91-99`), 1400×1000 (`[project].astro:148-156`) | Blurry/cropped hero images, wrong aspect reservation/CLS, poor perceived quality on the pages that must prove the work. | Replace logo files with real 1600×1000 or 1920×1080 screenshots. Correct `width`/`height` to the actual aspect. Use Astro `<Image>`/`<Picture>` with WebP/AVIF and responsive `srcset`; keep galleries lazy and hero eager. |
| ONP-06 | **High** | E-E-A-T is thin: no About page, bio, headshot, years, credentials, testimonials or author byline on-site | Home approach is one sentence (`index.astro:16-17`); no `testimonial/education/certification` in `src`; CV has the credentials but is external; no `name="author"` on any page | Weak trust/experience signals for a personal brand; “AI Engineer” and “full-stack” claims are not evidenced by on-site credentials or proof. | Add `/about` with 150–250-word bio, headshot, location, years (derived from dates), education, IC3/AIBIZ certs, stack, languages, availability. Add bylines/dates to case studies and permissioned testimonials. |
| ONP-07 | **Medium** | Home H1 raw text is doubled and missing a space; only aria-label makes it correct | `Hero.astro:27-78`; live `h1.textContent` = `SStteevvaannVViinncceenntt`; `innerText` = `Stevan\nVincent`; `aria-label="Stevan Vincent"` | Text-only crawlers, SEO tools, copy/paste and some reader modes see a garbled name; rendered Chrome and screen readers are correct. | Put a clean `<span class="sr-only">Stevan Vincent</span>` as the H1's real text and mark all visual letter spans `aria-hidden`; generate the glitch duplicate with a CSS pseudo-element or after load so raw HTML stays clean. |
| ONP-08 | **Medium** | Descriptions are mostly under 120 chars and 4 titles exceed 60; works title is underused | Inventory above: 12/14 descriptions 77–110; experience titles 88/92; Pertamina 70; Mantera 63; `/works` title 22 | Google will rewrite short snippets; long titles truncate; `/works` wastes title space that could carry “Projects”/“Portfolio”. | Apply the rewrite table below; keep descriptions 120–160 and titles ≤60; put the project name first and brand last. |
| ONP-09 | **Medium** | Experience and project internal links have empty anchor text, relying only on aria-label | `experience/[id].astro:98-103` and `:156-161`: empty `<a>` with `aria-label`; live anchor text `''` for both rows | The most important home → experience → project paths provide no visible anchor text; Google may use aria-label, but it is weaker than real text. | Put a `<span class="sr-only">View project: ${title}</span>` inside each overlay anchor, or wrap the visible row content in the anchor. Keep the same visual overlay. |
| ONP-10 | **Medium** | Case studies and experience pages are too thin for their query targets | Main-content words: works index 11; work pages 64–84; project pages 69–87; experience 104–129; home 231. No Problem/Approach/Impact headings | Hard to rank for project/role queries; readers get a summary, not evidence of expertise. | Use a consistent case-study template: Context/Problem (80–120 words), Role & constraints, Approach (120–200), Outcome with dates and metrics, Proof links, Learnings. Target 350–600 words per work/project. |
| ONP-11 | **Medium** | Gallery alt text is templated and interchangeable | `works/[id].astro:115-118`: `${title} detail`; `[project].astro:146-157`: `${title} detail ${n}` | Alt provides no information; image search and screen-reader context are lost; repeated alts look auto-generated. | Give every content screenshot a unique 8–16-word alt describing the screen and data; use `alt=""` only for decorative/adjacent logos and hover previews. |
| ONP-12 | **Medium** | Full-screen page loader has no no-JS fallback and delays content visibility | `Layout.astro:32`; `PageLoader.astro:1-15`; `runPageIntro` at `Layout.astro:422-425` sets content `autoAlpha: 0`; initial screenshot at 21% is a blank page; no `<noscript>` | No-JS users see a permanent “0%” overlay; JS-enabled users wait through a full-screen loader before content; rendered crawlers may capture the loader state. | Hide the loader by default; let JS add an `is-loading` class only when it can remove it. Add a `<noscript>` fallback that hides the loader. Cap the intro at ~1.5 s. |
| ONP-13 | **Medium** | Brand/contact/role identity is inconsistent across site, CV, GitHub and LinkedIn | `SiteHeader.astro:10-13` “©StevanVincent”; `SiteFooter.astro:2` “©2026”; `socials.ts:20-23` `me@vann.my.id`; CV uses `stevanvincent05@gmail.com` + phone and `lang=id-ID`; GitHub display name “Vann”; site says “AI Engineer”, CV says “Frontend Developer - Fullstack Developer” | Fragmented entity; users cannot tell whether Vann/StevanVincent/Stevan Vincent are the same person, or which email/role is current. | Use “Stevan Vincent” everywhere (wordmark can keep “Vann” as a mark, with aria-label). Add name to footer. Use one email on site + CV. Align role wording or add explicit “AI projects” evidence. Add `sameAs`/`rel="me"` for GitHub, LinkedIn, CV. |
| ONP-14 | **Medium** | No About, Services, Contact or Blog/Notes routes; local-service intent has no target | `src/pages` contains only index, works, works/[id], experience/[id], experience/[id]/[project]; nav has “About” pointing to `#approach`, not a page | Brand/hiring/local queries are forced onto the homepage; no place for services, availability, testimonials, or long-form expertise. | Add `/about`, `/contact` (or `/hire`), and optionally `/services` and `/notes`. Put them in the header/footer. Keep `/` as the brand overview. |
| ONP-15 | **Medium** | No author byline, publish/update dates, or breadcrumbs on case studies | No `meta name="author"`, no byline, work/project pages show year only; no `BreadcrumbList`/visible breadcrumb | Weak authorship/recency signals; users cannot judge when a case study was written or how current the metrics are. | Add “By Stevan Vincent · Updated 25 Dec 2026” near the H1; add `datePublished`/`dateModified`; add visible breadcrumbs and `BreadcrumbList` on work/experience/project pages. |
| ONP-16 | **Low** | Footer landmark is nested inside `main`; no skip link | `index.astro:68`, `works.astro:36`, `works/[id].astro:174`; `SiteFooter.astro:1`; no skip link | The footer is not a page-level `contentinfo` landmark; keyboard users must tab through navigation on every page. | Move `<SiteFooter />` outside `</main>` in every template; add a visible-on-focus “Skip to content” link to `#main`; give `<main id="main">`. |
| ONP-17 | **Low** | Manifest/apple-touch-icon missing; favicon size declaration is inaccurate | `Layout.astro:25-26`; `/site.webmanifest` 404; `/apple-touch-icon.png` 404; ICO contains 64/48 but link says 32×32 | Weaker install/mobile brand presentation; minor. | Add `manifest.webmanifest` with 192/512 icons, `apple-touch-icon` 180×180, and correct ICO `sizes` or separate 32×32 PNG. |
| ONP-18 | **Medium** | `lang="en"` with an Indonesian CV and no bilingual strategy | `Layout.astro:18`; CV `lang="id-ID"`; no `hreflang` or language switch | If local Indonesian clients are a target, English-only commercial pages miss their queries; if global, the Indonesian CV is an inconsistent credential link. | Decide the market. For Indonesia, add `/id/` Home/About/Services/Contact with Indonesian copy + `hreflang`. For global, keep English and add an English CV or label the Indonesian one. |

---

## Rewrite table

Titles ≤60 chars; descriptions 120–160; H1s are recommended on-page H1s (not just metadata).

| Route/template | Recommended title | Recommended description | Recommended H1 | Primary query |
|---|---|---|---|---|
| `/` | `Stevan Vincent — Full-Stack Developer, Indonesia` (48) | `Full-stack developer and AI engineer in Tangerang Selatan, Indonesia. React, Go and Next.js case studies with measurable product outcomes.` (138) | `Stevan Vincent — Full-Stack Developer` (keep the visual name; add a clean sr-only role/name span) | `Stevan Vincent full-stack developer Indonesia` |
| `/works` | `Projects — Stevan Vincent, Full-Stack Developer` (47) | `Selected product work by Stevan Vincent: GachaStore, Snapldr, Helx, ParleyAi and more, with stack, role and measurable results.` (127) | `Projects` (or `Selected projects`) | `Stevan Vincent projects` |
| `/works/gachastore` | `GachaStore — Automated Marketplace Case Study` (45) | `How Stevan Vincent built GachaStore, an automated B2C marketplace with 7,200+ orders and a 97% success rate using APIs and Redis.` (129) | `GachaStore` | `GachaStore marketplace case study` |
| `/works/snapldr` | `Snapldr — Real-Time Virtual Photobooth Case Study` (49) | `How Stevan Vincent built Snapldr's Go, WebSocket and WebRTC photobooth, combining six photos into a custom frame in three to five seconds.` (138) | `Snapldr` | `Snapldr virtual photobooth` |
| `/works/helx` | `Helx — Self-Hosted PaaS with 30+ One-Click Apps` (47) | `Helx is Stevan Vincent's self-hosted PaaS: 30+ one-click apps, Docker and Traefik, and deployments completed in under a minute.` (127) | `Helx` | `Helx self-hosted PaaS` |
| `/works/parleyai` | `ParleyAi — AI Price Negotiation Agent Case Study` (48) | `How Stevan Vincent built an embeddable AI agent that negotiates e-commerce prices without crossing the seller's minimum, using Next.js and OpenAI.` (146) | `ParleyAi` | `ParleyAi AI negotiation agent` |
| `/works/webkreatif` | `WebKreatif — WordPress Hosting Platform Case Study` (50) | `How Stevan Vincent built WebKreatif, a Next.js and Docker WordPress hosting platform that provisions a new site in under two minutes.` (133) | `WebKreatif` | `WebKreatif WordPress hosting` |
| `/works/overtunes` | `Overtunes — Discord Music Bot for 6,000+ Servers` (48) | `Overtunes is Stevan Vincent's Discord music bot with real-time audio, queue management, and growth to 6,000+ servers and 14,000 users.` (134) | `Overtunes` | `Overtunes Discord music bot` |
| `/works/miru` | `Miru — Anime Mobile App with 1,000+ Downloads` (45) | `Miru is Stevan Vincent's React Native anime discovery app for Android, designed and shipped independently with Firebase and 1,000+ downloads.` (141) | `Miru` | `Miru anime app` |
| `/experience/pt-diviza-global-sinergi` | `Frontend Developer at PT Diviza Global Sinergi` (46) | `Frontend developer at PT Diviza Global Sinergi, building React and TypeScript workforce products used by 7,000+ people across Indonesia.` (136) | `Frontend Developer (Part-time), PT Diviza Global Sinergi` | `PT Diviza Global Sinergi frontend developer` |
| `/experience/freelance-frontend-developer` | `Freelance Frontend Developer — Mantera Murni` (44) | `Freelance frontend work for PT Mantera Murni Internasional: a Laravel and Filament product catalogue serving 10,000+ visitors per month.` (136) | `Freelance Frontend Developer, PT Mantera Murni Internasional` | `PT Mantera Murni website developer` |
| `/experience/pt-diviza-global-sinergi/mcu-platform` | `MCU Platform — Medical Check-Up Workflow App` (44) | `MCU Platform is a React app by Stevan Vincent that digitises medical check-up workflows for hospitals, HSSE teams, workers and doctors.` (135) | `MCU Platform` | `MCU Platform medical check-up app` |
| `/experience/pt-diviza-global-sinergi/pertamina-marine-solutions` | `Pertamina Marine Solutions — Workforce Apps Case Study` (54) | `How Stevan Vincent built four React workforce applications for Pertamina Marine Solutions, used by more than 7,000 people across Indonesia.` (139) | `Pertamina Marine Solutions` | `Pertamina Marine Solutions workforce apps` |
| `/experience/freelance-frontend-developer/mantera-murni` | `Mantera Murni — Corporate Website and Catalogue` (47) | `How Stevan Vincent built a Laravel and Filament product catalogue for PT Mantera Murni Internasional, now serving 10,000+ visitors monthly.` (139) | `Mantera Murni` | `Mantera Murni product catalogue` |

Character counts verified with Python; all recommended titles ≤60 and descriptions 127–146.

---

## E-E-A-T content blocks to add

### 1. About page or expanded `#approach`

- 150–250-word first-person bio: name, role, location, current work, what kind of products and problems, how you work, availability.
- Headshot with descriptive alt (`Stevan Vincent, full-stack developer, in BSD, Tangerang Selatan`) and consistent name.
- “At a glance” facts: location/timezone, years of experience (derived from dates), languages, current role, education, certifications.
- “What I do” list: front-end, full-stack, AI integrations, design systems, performance, CMS/automation. Link to case studies for each.

### 2. Credentials and experience block

Use the CV data, but publish it on the site:

- Education: SMK Strada Daan Mogot, Animation (2020–2023); Universitas Bunda Mulia, Information Systems (2023–expected 2027).
- Certifications: IC3 GS6 Level 1 (Certiport, Dec 2022, ID 90088748); AIBIZ (CertNexus, Dec 2026, with the verification link from the CV).
- Roles: PT Diviza Global Sinergi, Frontend Developer (Part-time), Feb 2026–present; PT Mantera Murni Internasional, Freelance Frontend Developer, Feb–Apr 2025.
- Only state years if derived from these dates; do not invent a number.

### 3. Case-study byline/proof block (every work/project page)

- `By Stevan Vincent · Role: … · Timeline: … · Updated: 25 Dec 2026`
- `Outcome:` one metric with a date and a methodology note (“self-reported from the production dashboard, Dec 2026”).
- `Proof:` live product, GitHub repo, screenshot caption, or client quote.
- `My role:` what you owned vs what the team owned.
- `What I learned:` 2–3 sentences.

### 4. Testimonials / client proof (only with permission)

- Quote + name + role + company + link/logo.
- If no testimonial yet, use verifiable employer/client logos linked to the company site, and label the relationship (“Employer”, “Client”).
- Do not invent clients or metrics.

### 5. Contact/availability block

- `Email: me@vann.my.id`; `LinkedIn`; `GitHub`; `CV`; `Location: BSD, Tangerang Selatan, Indonesia`; `Timezone: Asia/Jakarta (UTC+7)`.
- `Available for:` freelance projects / contract / full-time (choose), with a start date or “currently open”.
- Response-time expectation; preferred project types.

### 6. Entity markup

- `Person` or `ProfilePage` with `name`, `jobTitle`, `url`, `image`, `email`, `address` (locality/region/country), `sameAs` (GitHub, LinkedIn, CV), `alumniOf`, `knowsAbout`, `hasCredential`.
- `WebSite` with `name`, `url`, `inLanguage`.
- `BreadcrumbList` on work/experience/project pages.
- `Article`/`CaseStudy` (or `CreativeWork`) with `author`, `datePublished`, `dateModified`, `about`.
- Add `<link rel="me" href="https://github.com/Vann-Dev">`, LinkedIn, and CV.
- Keep schema copy consistent with visible content.

---

## Top 5 priorities

1. **Fix ONP-01 (Critical): stop hiding content with scroll-triggered `autoAlpha`.** This is the single largest on-page/accessibility defect: 45–57% of experience/project copy and all home experience/CV/connect copy disappears from rendered text and the AX tree until a visual scroll. Animate transforms only; verify `innerText` without scrolling.
2. **Add ONP-04: OG/Twitter/canonical/OG images sitewide.** This is cheap, high-leverage and currently completely absent. It fixes blank social cards and starts entity consolidation.
3. **Fix ONP-02 + ONP-03: make the works hub a real page.** Add an H1, intro and project summaries; make titles visible; remove the 5× hidden duplicate anchor text. This affects both users and crawlers on the main portfolio path.
4. **Build ONP-06 + ONP-15 E-E-A-T:** About page with headshot/bio, credentials from the CV, explicit years/availability, bylines and dates, testimonials/proof. Align name/role/email across site, CV, GitHub and LinkedIn (ONP-13).
5. **Fix ONP-05 + ONP-08 + ONP-11:** replace 142–280 px logo “previews” with real 1600×1000 screenshots, correct dimensions/format, write unique alt text, and apply the rewrite table.

Optional next: ONP-14 (About/Services/Contact routes), ONP-18 (bilingual decision), ONP-12 (loader/no-JS), ONP-16 (footer/skip link).

---

## Limitations

- **No traffic, rankings, impressions, backlink or Search Console data.** Nothing here claims a ranking or traffic outcome.
- **Experience-page count:** the brief says 7 experience pages; source and production contain 2 (plus 3 nested project pages). Five pages could not be audited because they do not exist in `src/data/experience.ts` or on the live site.
- **Headless browser is a proxy for Googlebot.** I used Chrome 158 at 1440×1000, 10 s after load, without scrolling. Googlebot’s rendering viewport, wait policy and text extraction can differ; the `innerText`/`textContent` measurements are strong evidence of the hidden-content mechanism, not a guarantee of Google’s final index.
- **Reader mode was not directly exercised.** The assessment is based on computed `visibility`/`opacity` and a visibility-based text extraction (`innerText`); different reader implementations vary.
- **LinkedIn returned HTTP 999** (bot-blocked), so the profile’s content/name could not be verified. GitHub was verified via the public API; CV was fetched from `cv.vann.my.id` (200).
- **No social-card debugger runs** (Facebook/LinkedIn/X). The absence of OG/Twitter tags and the 404 on `/og-image.png` are verified directly; the rendering of a future card is not.
- **No visual QA of every viewport/breakpoint.** Screenshots were used to confirm the loader and work-list opacity; other visual judgments are source/computed-style based.
- **CV is a separate subdomain** and not part of this repository; its `lang="id-ID"`, email, phone and credentials are cited as external evidence.
- The repository was read-only for this audit. The only files written are under `/tmp/seo-audit/` (report, scratch HTML/JSON, screenshots).
