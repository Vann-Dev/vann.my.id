# Audit SEO, GEO & Performa — vann.my.id

**Tanggal:** 25 Desember 2026  
**Live:** https://www.vann.my.id (apex `vann.my.id` → 308 → www)  
**Repo:** `/home/vann/Projects/vannmyid`, branch `next`  
**Stack:** Astro 7.4.14, Tailwind CSS 4.3.5, GSAP 3.15.1, React integration, Vercel  
**Metode:** 4 audit worker + 4 independent verification worker (semua agent baru, read-only), live crawl, source review, isolated build, Lighthouse, dan uji crawler AI.

> Skor di bawah adalah **readiness score**, bukan prediksi ranking atau traffic. Tidak ada akses Google Search Console, Bing Webmaster, CrUX, atau analytics pada audit ini.

> **Post-fix verification (25 Des 2026):** 11/11 kriteria final PASS pada snapshot commit `ecaf599` — 15/15 route, sitemap 15 URL, JSON-LD valid, branding Software Engineer, OG biru 1200×630, reveal content terlihat tanpa scroll, cursor lazy, dan WebP. Bukti lengkap: `docs/seo-audit/final-verification.md`. Follow-up kecil setelah snapshot: accessible name wordmark disamakan dengan teks terlihat.

---

## 1. Ringkasan eksekutif

**Skor komposit: 56/100.**

Situs ini bisa di-crawl dan cepat di lab, tetapi belum siap bersaing di Google maupun AI search. Masalah terbesarnya:

1. **Plumbing indexing belum ada** — tidak ada `site` config, canonical, sitemap, robots, atau custom 404. Ada 42 URL varian yang semuanya 200 dengan byte identik.
2. **Konten utama disembunyikan animasi** — 5 route hanya menampilkan 34–52% teks sebelum scroll. Google masih bisa membaca HTML mentah, tetapi rendered DOM, reader-mode, dan AI extractor kehilangan isi.
3. **Tidak ada identitas machine-readable** — 0 JSON-LD, 0 canonical, 0 OG/Twitter, 0 `llms.txt`.
4. **E-E-A-T dan kedalaman konten lemah** — tidak ada About page, headshot, kredensial, byline, tanggal, testimoni, atau case study yang cukup panjang. `/works` hanya 3 kata teks utama.
5. **First-visit experience tertahan loader** — konten terlihat setelah ~2.3–2.5 detik; gambar galeri 2.6–3.7 MB; gambar cursor tersembunyi 90–171 KB di-load eager.

### Skor per area

| Area | Skor | Verifikasi independen |
|---|---:|---|
| Technical SEO / crawl / indexability | **60/100** | 2/7 kriteria lulus |
| On-page / content / E-E-A-T | **41/100** | 3/9 kriteria lulus |
| GEO / AI-search readiness | **42/100** (verifikasi: 41/100) | 2/9 kriteria lulus |
| Performance / Core Web Vitals | **82/100** | 7 PASS / 4 FAIL / 1 UNVERIFIED |
| **Komposit** | **56/100** | — |

### Yang sudah bagus

- 14/14 route publik balik `200`, tanpa dead internal link atau orphan; unknown route balik `404` (bukan soft-404).
- Semua route punya title dan meta description unik (14/14).
- Semua route bisa dicapai dalam ≤2 klik dari homepage.
- 10 AI crawler yang diuji dapat `200` dengan body byte-identik; tidak ada cloaking atau bot wall.
- Konten lengkap ada di HTML server-rendered dan bisa dibaca tanpa JS.
- Lab performance mobile: `/` 98, `/works` 100, `/works/helx` 100, experience 100; CLS 0; TBT 10–170 ms; SEO 100; a11y 96–97.
- Beberapa case study punya angka konkret: GachaStore 8.275+ transaksi / 97,6% success rate, Pertamina Marine Solutions 7.000+ pengguna, Mantera Murni 10.000+ visitor/bulan, Miru 1.000+ download.

---

## 2. Bukti test independen

Setiap area diuji ulang oleh agent baru yang tidak membaca report audit lain.

### 2.1 Crawl & indexability — 2/7 PASS

| Kriteria | Hasil | Bukti |
|---|---|---|
| `robots.txt` 200 + `Sitemap:` | **FAIL** | 404 `text/plain`, 79 byte |
| Sitemap 200, valid, semua route | **FAIL** | `/sitemap.xml` dan `/sitemap-index.xml` 404 |
| Metadata + canonical + H1 + indexability | **FAIL** | Canonical 0/14; `/works` tanpa H1; 3 title >65 karakter |
| Unknown route 404 | **PASS** | 3/3 path acak balik 404 |
| Redirect + URL variant | **FAIL** | `/route`, `/route/`, `/route/index.html` = 42/42 duplikat 200; HTTP apex butuh 2 hop |
| Internal link + anchor | **PASS** | 19 URL internal, semuanya 200; anchor `#approach`, `#work`, `#experience`, `#connect`, `#cv` ada |
| ClientRouter head update | **FAIL** | Title/description berubah, tetapi canonical tidak ada dan `/works` tanpa H1 |

Detail: `docs/seo-audit/test-01-crawl.md`.

### 2.2 On-page, social metadata & E-E-A-T — 3/9 PASS

| Kriteria | Hasil | Bukti |
|---|---|---|
| Title/description unik dan panjang ideal | **FAIL** | 14/14 unik; 3 title >65 karakter; 12/14 description <120 karakter |
| Satu H1 bersih per route | **FAIL** | `/works` 0 H1; H1 home `textContent` = `SStteevvaannVViinncceenntt` |
| Rendered text ≥80% tanpa scroll | **FAIL** | Home 36%, Diviza 34%, MCU 46%, Pertamina 52%, Mantera 37% |
| Tidak ada title project >2× | **PASS** | 0–2 teks terbaca; DOM menyimpan 5 kopi (1 opacity 0 + 4 opacity 5%) |
| Canonical + 11 tag OG/Twitter | **FAIL** | 0/11 tag di 14/14 route |
| `og:image` reachable ≥1200×630 | **FAIL** | Tidak ada social card di `public/` |
| Alt text & image scaling | **FAIL** | 52 gambar, 27 alt generik; 3 logo upscale >2× (142→1363 px, 280→1363 px) |
| E-E-A-T di home | **PASS** | Nama, role, lokasi, email, GitHub, LinkedIn, CV terlihat |
| Reachability ≤2 klik | **PASS** | Semua 14 route ≤2 klik |

Detail: `docs/seo-audit/test-02-onpage.md`.

### 2.3 GEO / AI-search — 2/9 PASS, 41/100

| Kriteria | Hasil | Bukti |
|---|---|---|
| AI bots 200, byte-identik | **PASS** | 30/30 request, 1 SHA-256 per route |
| `robots.txt` + policy + sitemap | **FAIL** | 404 |
| Sitemap 200 + semua URL | **FAIL** | 404 |
| `llms.txt` / `llms-full.txt` | **FAIL** | Keduanya 404 |
| Person + WebSite + ProfilePage + BreadcrumbList | **FAIL** | 0 JSON-LD di 5/5 halaman |
| `sameAs` cocok dengan GitHub/LinkedIn/CV | **FAIL** | Tidak ada `sameAs`; nama/role/email berbeda |
| H1 bersih + nama kontigu + duplikasi <20% | **FAIL** | Nama 0× kontigu di body; duplikasi 26–57% |
| Homepage + halaman penting terindeks | **FAIL (partial)** | Brave hanya home; Google/Bing/DDG UNVERIFIED |
| Konten utama bisa diambil tanpa JS | **PASS (degraded)** | HTML lengkap; `/works` hanya 3 kata |

Detail: `docs/seo-audit/test-04-geo.md`.

### 2.4 Performance / Core Web Vitals — 7 PASS / 4 FAIL / 1 UNVERIFIED

| Kriteria | Hasil | Bukti |
|---|---|---|
| Performance mobile ≥90 | **PASS** | 98 / 100 / 100 / 100 |
| SEO ≥95 & a11y ≥90 | **PASS** | SEO 100; a11y 96–97 |
| LCP ≤2.5 s | **PASS** | 0.9 / 0.9 / 1.6 / 0.9 s |
| CLS ≤0.1 | **PASS** | 0.000 di 8 run |
| TBT ≤200 ms | **PASS** | 170 / 10 / 40 / 70 ms |
| JS ≤250 KB compressed | **PASS** | 56–67 KB transfer |
| HTML ≤100 KB compressed | **PASS** | 3–6 KB Brotli |
| LCP image modern format ≤250 KB | **FAIL** | Helx preview 44 KB tetapi PNG; tidak ada AVIF/WebP |
| Font & hashed asset cache ≥1 minggu | **FAIL** | `/_astro/*` 1 tahun; font/gambar `max-age=0` |
| Loader gate ≤1 s / no-JS visible | **FAIL** | No-JS visible; dengan JS konten baru terlihat 2.26–2.53 s |
| Tidak ada hidden image >50 KB | **FAIL** | Home/works 90.554 B; experience 171.257 B |
| Field INP / CrUX ≤200 ms | **UNVERIFIED** | PSI 429; tidak ada CrUX key |

Catatan: Lighthouse LCP 0.9–1.6 s tercatat untuk konten yang dicat **di belakang loader opaque**; pengguna baru melihat konten pada 2.26–2.53 s. Audit live juga mencatat `/works/helx` LCP 3.1 s dan PageLoader ~2.7 s. Angka lokal lebih cepat karena HTTP/1.1 + localhost, bukan bukti field.

Detail: `docs/seo-audit/test-03-performance.md`.

---

## 3. Temuan lengkap

### Critical

| ID | Temuan | Bukti | Perbaikan |
|---|---|---|---|
| **SEO-01** | Tidak ada canonical di 14/14 route dan `site` tidak dikonfigurasi | `Layout.astro:18–31`; `astro.config.mjs:8–13`; 0 canonical di live/build | Set `site: 'https://www.vann.my.id'`; generate canonical di Layout; `trailingSlash: 'never'`; enforce di Vercel |
| **SEO-02** | Konten utama hilang dari rendered DOM karena `gsap.from(..., { autoAlpha: 0 })` | `WorkExperience.astro:150–177`, `CvSection.astro:249–273`, `ConnectSection.astro:101–127`, `experience/[id].astro:253–276`, `project.astro:258–278` | Animasi konten hanya `y`/transform; jangan `autoAlpha` pada teks. Kalau ingin fade, pakai `ScrollTrigger.batch` + `onEnter` |
| **SEO-03** | 0 structured data di semua template | 0 JSON-LD di home, works, work detail, experience, project | Tambah `@graph` Person + WebSite + ProfilePage; `CollectionPage` + `ItemList`; `SoftwareApplication`/`CreativeWork` + `BreadcrumbList` |

### High

| ID | Temuan | Bukti | Perbaikan |
|---|---|---|---|
| **SEO-04** | `robots.txt`, `sitemap.xml`, `sitemap-index.xml` 404 | Live 404; `public/` kosong; tidak ada `@astrojs/sitemap` | `pnpm add @astrojs/sitemap`; tambah `sitemap()`; buat `src/pages/robots.txt.ts` |
| **SEO-05** | H1/heading dan judul work bermasalah | `/works` `<h2>All works</h2>`; home H1 dipecah per huruf; judul work 5× di DOM; base title opacity 0, cube faces opacity 5% | `/works` jadi `<h1>`; nama bersih di H1; base title selalu terlihat; kurangi duplikasi |
| **SEO-06** | 0 OG/Twitter/canonical/social image | 0/11 tag di 14/14 route; tidak ada file OG di `public/` | Tambah OG/Twitter; buat `public/og/default.png` 1200×630 |
| **SEO-07** | E-E-A-T tipis dan identitas tidak konsisten | Tidak ada About/headshot/kredensial/testimoni/byline/tanggal; situs `me@vann.my.id` vs CV `stevanvincent05@gmail.com`; GitHub “Vann”; role situs vs CV berbeda | Tambah `/about`, bio, foto, pendidikan/sertifikasi, availability, tanggal; samakan nama/role/email; tambah `sameAs` |
| **SEO-08** | Konten terlalu tipis | `/works` 3 kata teks utama; work pages 77–107 kata; tidak ada Problem/Approach/Impact | Intro `/works` + outcome table; perluas case study ke 300–500 kata dengan hasil terukur dan link bukti |
| **SEO-09** | PageLoader menahan first paint; blank jika module JS gagal sebelum `hideLoader()` | `Layout.astro:422–480`; konten terlihat 2.26–2.53 s; live ~2.7 s; abort module JS = loader permanen (no-JS via CSS tetap aman) | Jangan `autoAlpha: 0` pada content; loader maksimal 200–300 ms; `<noscript>` + inline timeout 2–3 s |
| **SEO-10** | Gambar berat dan format lama | MCU gallery 2.76 MB, Mantera 2.61 MB; PNG 10 MB dari build 11 MB; preview 142×142 upscale ke 1363×851 | `astro:assets` `<Picture>` AVIF/WebP + `srcset`; dimensi asli; lazy galeri; `fetchpriority=high` hanya hero |

### Medium

| ID | Temuan | Bukti | Perbaikan |
|---|---|---|---|
| **SEO-11** | URL varian duplikat + redirect chain | 42/42 varian 200 byte-identik; HTTP apex 301→308 | `trailingSlash: 'never'` + `vercel.json` `"trailingSlash": false`; canonical; rapikan redirect |
| **SEO-12** | Tidak ada custom 404 | Unknown route = plain text Vercel | `src/pages/404.astro` + `noindex`, tanpa canonical |
| **SEO-13** | Cache font/gambar `max-age=0` | `/fonts/*` dan `/images/*` `max-age=0`; `_astro/*` sudah immutable | `vercel.json` header: font 1 tahun immutable; gambar 1 minggu + `stale-while-revalidate` |
| **SEO-14** | Title/description belum optimal | 3 title >65; 12/14 description <120; `/works` title 22 karakter | Pakai rewrite table di `docs/seo-audit/02-onpage.md` §Rewrite table |
| **SEO-15** | Alt text generik + rasio gambar salah | 27/52 alt “preview/detail”; 31 deklarasi width/height tidak sesuai rasio asli | Alt spesifik; width/height intrinsik; wrapper `aspect-ratio` |
| **SEO-16** | Tidak ada analytics / GSC / Bing verification | 0 script analytics; tidak ada file verifikasi | Vercel Analytics/Plausible/GA4; GSC + Bing Webmaster; submit sitemap; IndexNow |
| **SEO-17** | Masalah aksesibilitas | `<footer>` di dalam `<main>`; wordmark `©StevanVincent` vs aria-label; tanpa skip link | Pindahkan footer keluar `<main>`; samakan aria-label; tambah skip link |

### Low / Info

| ID | Temuan | Perbaikan |
|---|---|---|
| **SEO-18** | React integration tidak dipakai; chunk 220 KB raw / 58 KB br, 0 request | Hapus `@astrojs/react`, `react`, `react-dom`, types jika tidak ada rencana React |
| **SEO-19** | `lang="en"` sementara CV `lang="id-ID"` dan target pasar Indonesia | Putuskan bahasa utama; kalau perlu tambah `/id/` + `hreflang` |
| **SEO-20** | Tidak ada `llms.txt` | Tambah `public/llms.txt` atau endpoint; supplementary, bukan ranking factor Google |
| **SEO-21** | Tidak ada tanggal update / `dateModified` | Tampilkan “Last updated”; isi `dateModified`; `lastmod` sitemap |

---

## 4. Prioritas perbaikan

### P0 — 0–7 hari

1. **Indexing plumbing**
   - `astro.config.mjs`: `site`, `trailingSlash: 'never'`, `sitemap()`.
   - `Layout.astro`: canonical absolut per URL.
   - `src/pages/robots.txt.ts`, `src/pages/404.astro`.
   - `vercel.json`: `trailingSlash: false` + cache headers.
2. **Hilangkan content loss**
   - Hapus `autoAlpha: 0` dari animasi teks.
   - Judul work terlihat tanpa hover.
   - H1 di `/works`; nama bersih di H1 home.
3. **Entity layer**
   - JSON-LD Person + WebSite + ProfilePage.
   - `CollectionPage`/`ItemList`; `SoftwareApplication`/`CreativeWork` + `BreadcrumbList`.
   - OG/Twitter + `og:image` 1200×630.
   - `llms.txt`.
4. **Perf quick wins**
   - Loader tidak menutup konten; fail-safe `<noscript>`.
   - Cursor preview images lazy.
   - Cache header font/gambar.

### P1 — 1–4 minggu

5. **About / E-E-A-T**: `/about`, bio, foto, lokasi, pendidikan, sertifikasi, pengalaman, availability, kontak; samakan nama/role/email; byline + tanggal.
6. **Case study depth**: Problem → Constraints → Role/Stack → Approach → Impact → Link bukti → Lesson; `/works` intro + outcome table.
7. **Image pipeline**: `Picture` AVIF/WebP + `srcset`; dimensi asli; lazy galeri; ganti preview 142/280 px.
8. **Metadata rewrite** 14 route.
9. **Measurement**: GSC + Bing Webmaster + sitemap submit; analytics + AI referrer tracking.

### P2 — 1–3 bulan

10. **Topical authority**: catatan teknis/case study mendalam.
11. **Off-site entity**: GitHub profile “Stevan Vincent”, bio/link konsisten; LinkedIn; CV; project live links; citation eksternal.
12. **Language strategy**: `/id/` + `hreflang` jika pasar Indonesia prioritas.
13. **Monitor AI visibility**: brand query, citation di AI Overviews/Perplexity/ChatGPT, AI referral.

---

## 5. Snippet implementasi

### 5.1 `astro.config.mjs`

```js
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

Jika React tidak dipakai, hapus `react()` dan dependency React.

### 5.2 Canonical + OG di `Layout.astro`

```astro
---
const {
  title = 'Stevan Vincent — Full-Stack Developer & AI Engineer',
  description = 'Stevan Vincent, full-stack developer and AI engineer based in Indonesia, BSD, Tangerang Selatan.',
  image = '/og/default.png',
  type = 'website',
} = Astro.props;

const path = Astro.url.pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '') || '/';
const canonical = new URL(path, Astro.site);
const ogImage = new URL(image, Astro.site);
---

<link rel="canonical" href={canonical} />
<meta property="og:type" content={type} />
<meta property="og:site_name" content="Stevan Vincent" />
<meta property="og:title" content={title} />
<meta property="og:description" content={description} />
<meta property="og:url" content={canonical} />
<meta property="og:image" content={ogImage} />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content={title} />
<meta name="twitter:description" content={description} />
<meta name="twitter:image" content={ogImage} />
```

### 5.3 `src/pages/robots.txt.ts`

```ts
import type { APIRoute } from 'astro';

export const GET: APIRoute = () =>
  new Response(
    `User-agent: *\nAllow: /\n\nUser-agent: GPTBot\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nSitemap: https://www.vann.my.id/sitemap-index.xml\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
```

### 5.4 `src/pages/404.astro`

```astro
---
import Layout from '../layouts/Layout.astro';
---

<Layout title="404 — Stevan Vincent" description="Page not found.">
  <main class="shell py-24">
    <p class="text-muted">[ 404 ]</p>
    <h1 class="mt-4 text-4xl">Page not found</h1>
    <p class="mt-4">The page may have moved. <a class="underline" href="/">Back home</a>.</p>
  </main>
</Layout>
```

Tambahkan `<meta name="robots" content="noindex" />` dan jangan pasang canonical di 404.

### 5.5 JSON-LD sitewide (home)

```astro
<script type="application/ld+json" set:html={JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://www.vann.my.id/#person',
      name: 'Stevan Vincent',
      alternateName: ['Vann', 'Vann-Dev'],
      url: 'https://www.vann.my.id/',
      email: 'mailto:me@vann.my.id',
      jobTitle: 'Full-Stack Developer & AI Engineer',
      description: 'Full-stack developer and AI engineer based in BSD, Tangerang Selatan, Indonesia.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Tangerang Selatan',
        addressRegion: 'Banten',
        addressCountry: 'ID',
      },
      worksFor: { '@type': 'Organization', name: 'PT Diviza Global Sinergi' },
      knowsAbout: ['React', 'TypeScript', 'Next.js', 'Go', 'Laravel', 'PostgreSQL', 'Redis', 'Docker', 'AI agents'],
      sameAs: [
        'https://github.com/Vann-Dev',
        'https://www.linkedin.com/in/stevanvincent/',
        'https://cv.vann.my.id/',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.vann.my.id/#website',
      url: 'https://www.vann.my.id/',
      name: 'Stevan Vincent',
      inLanguage: 'en',
      publisher: { '@id': 'https://www.vann.my.id/#person' },
    },
    {
      '@type': 'ProfilePage',
      '@id': 'https://www.vann.my.id/#webpage',
      url: 'https://www.vann.my.id/',
      name: 'Stevan Vincent — Full-Stack Developer & AI Engineer',
      isPartOf: { '@id': 'https://www.vann.my.id/#website' },
      about: { '@id': 'https://www.vann.my.id/#person' },
      mainEntity: { '@id': 'https://www.vann.my.id/#person' },
      inLanguage: 'en',
    },
  ],
})} />
```

Variant `CollectionPage`, `SoftwareApplication`, `BreadcrumbList`, dan `WebPage` ada di `docs/seo-audit/03-geo.md` §3.2.

### 5.6 `llms.txt`

```md
# Stevan Vincent

> Stevan Vincent is a full-stack developer and AI engineer based in BSD, Tangerang Selatan, Indonesia. He builds web products with React, TypeScript, Go, Laravel and PostgreSQL, and ships AI features such as ParleyAi.

This site is the personal portfolio of Stevan Vincent (GitHub: Vann-Dev). It documents seven independent projects built between 2024 and 2026 and two professional roles.

## About

- [Home](https://www.vann.my.id/): Who Stevan is, what he builds, current role, CV and contact.
- [CV](https://cv.vann.my.id/): Full role history, skills and education.

## Selected work

- [GachaStore](https://www.vann.my.id/works/gachastore): Automated marketplace; 8,275+ transactions, 97.6% success rate.
- [Snapldr](https://www.vann.my.id/works/snapldr): Real-time virtual photobooth.
- [Helx](https://www.vann.my.id/works/helx): Self-hosted PaaS with 30+ one-click apps.

## All work

- [Works index](https://www.vann.my.id/works): All seven projects, 2024–2026.

## Experience

- [Frontend Developer at PT Diviza Global Sinergi](https://www.vann.my.id/experience/pt-diviza-global-sinergi)
- [Freelance Frontend Developer at PT Mantera Murni Internasional](https://www.vann.my.id/experience/freelance-frontend-developer)

## Contact

- [Email](mailto:me@vann.my.id)
- [GitHub](https://github.com/Vann-Dev)
- [LinkedIn](https://www.linkedin.com/in/stevanvincent/)
- [CV](https://cv.vann.my.id/)
```

### 5.7 `vercel.json`

```json
{
  "trailingSlash": false,
  "headers": [
    {
      "source": "/fonts/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    },
    {
      "source": "/images/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=604800, stale-while-revalidate=86400" }
      ]
    }
  ]
}
```

### 5.8 Animasi konten

Jangan:

```js
gsap.from(section, {
  y: 24,
  autoAlpha: 0,
  scrollTrigger: { trigger: section, start: 'top 88%', once: true },
});
```

Ganti dengan transform saja:

```js
gsap.from(section, {
  y: 24,
  duration: 0.75,
  ease: 'power3.out',
  scrollTrigger: { trigger: section, start: 'top 88%', once: true },
});
```

Kalau tetap ingin fade:

```js
ScrollTrigger.batch('[data-reveal]', {
  start: 'top 88%',
  once: true,
  onEnter: (batch) => gsap.fromTo(batch,
    { y: 24, autoAlpha: 0 },
    { y: 0, autoAlpha: 1, duration: 0.75, stagger: 0.08, ease: 'power3.out' }
  ),
});
```

### 5.9 Judul work terlihat

Base title sekarang `opacity-0`; cube faces `opacity-5`. Jadikan base title selalu terlihat:

```astro
<span class="block text-[clamp(1.125rem,2vw,1.75rem)] font-medium leading-none tracking-[-0.02em]">
  {work.data.title}
</span>
```

### 5.10 Loader fail-safe

```astro
<noscript>
  <style>#page-loader { display: none !important; }</style>
</noscript>
<script is:inline>
  setTimeout(() => document.getElementById('page-loader')?.remove(), 3000);
</script>
```

Jangan set `#page-content` ke `autoAlpha: 0` sebelum paint.

### 5.11 Gambar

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
  alt="Helx self-hosted PaaS dashboard"
  loading="eager"
  fetchpriority="high"
/>
```

---

## 6. Rencana 30 / 60 / 90 hari

### 30 hari

- P0: canonical, sitemap, robots, 404, trailing slash, JSON-LD, OG, `llms.txt`.
- Hilangkan content loss; perbaiki H1 dan judul work.
- Loader fail-safe + lazy cursor images + cache header.
- GSC/Bing Webmaster; submit sitemap; request indexing homepage + `/works` + 3 detail.
- Samakan nama/role/email di situs, CV, GitHub, LinkedIn.

Ukuran sukses: sitemap 200 berisi 14 URL; 14/14 canonical; 0 halaman dengan teks utama <80% saat render; homepage + minimal 5 halaman penting terindeks.

### 60 hari

- `/about`, bio, headshot, kredensial, availability, tanggal update.
- 7 work + 3 project jadi 300–500 kata.
- Gambar AVIF/WebP + `srcset`.
- Rewrite 14 title/description.
- Analytics + AI referrer.

Ukuran sukses: LCP mobile ≤2.5 s; detail page <1 MB; impression brand query mulai terlihat.

### 90 hari

- 3–5 catatan teknis/case study mendalam.
- Off-site citation: GitHub, LinkedIn, CV, project live links, komunitas.
- Evaluasi `/id/` + `hreflang`.
- Audit GEO: citation di AI Overviews/Perplexity/ChatGPT, AI referral, brand query.

---

## 7. Batasan audit

- Tidak ada GSC, Bing Webmaster, analytics, atau CrUX; performance adalah **lab**, bukan field.
- PSI API 429; Lighthouse lokal dipakai. LCP dilaporkan lebih rendah dari persepsi karena loader opaque.
- Google JS challenge, Bing results rusak, DuckDuckGo timeout, Mojeek CAPTCHA, LinkedIn 999 → UNVERIFIED.
- Audit on-page memakai viewport desktop 1440×900; mobile-specific rendering belum diuji terpisah.
- Live deployment bisa sedikit berbeda dari source (CSS hash beda 21 byte).
- Route count sebenarnya **14**: 1 home + 1 works + 7 work + 2 experience + 3 project.
- Tidak ada perubahan kode oleh auditor; semua worker read-only.

---

## 8. Evidence

- `docs/seo-audit/01-technical.md`
- `docs/seo-audit/02-onpage.md`
- `docs/seo-audit/03-geo.md`
- `docs/seo-audit/04-performance.md`
- `docs/seo-audit/test-01-crawl.md`
- `docs/seo-audit/test-02-onpage.md`
- `docs/seo-audit/test-03-performance.md`
- `docs/seo-audit/test-04-geo.md`



