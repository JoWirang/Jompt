# Final Replica Prompt — Threadline House

- Website URL: https://threadlinehouse.example
- SITE TYPE: SaaS / AI ops — multi-page company profile / landing page (autonomous system for production)
- Observation date: 26 Nov 2026, 09:21–09:35 +03 (Asia/Riyadh), live desktop visual observation by Agot (Environment 1)
- Note: all hex values in this document are visual estimates, not values taken from a stylesheet.
- Source: visual inspection report batch 16 (`inspeksi-visual-batch16-2026-11-26.md`, "Threadline House" section) only. No additional observation.
- Canonical variant: the LIGHT variant (repeated on reload at 09:35). The dark variant observed 09:21–09:34 is fully documented in §12 and is NOT mixed into the light-variant build.

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends — able to analyse and rebuild a website to match the original exactly 1:1.

# GOAL

Rebuild the Threadline House website (https://threadlinehouse.example) so it matches the original EXACTLY 1:1 — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

# GROUND RULES

1. This is a rebuild task, not an audit. Do not stop at evaluation ("the design is good, score 8/10"). Record facts, then rebuild from those notes.
2. Work in 5 phases in order: IDENTIFY SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is complete and the specification is written.
3. Do not assume the shape of the site. Follow what EXISTS on the site.
4. What is copied is the DESIGN + CONTENT of the site itself (text, numbers, images, structure). This replica is for learning and design reference only, not for publication as another product.
5. Copy text VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Do not "fix" typos. Do not change numbers, prices, or dates. Do not add any section, page, text, button, form, pop-up, cookie banner, newsletter, badge, or decoration that is not in the specification.
6. Prices: write prices exactly as observed ("$" symbol only, no ISO currency code). Do NOT write any three-letter ISO currency code anywhere in the build (HTML/CSS/JS). There is NO Threadline House product price — do not build a pricing page with prices. "$1,200 Savings" and "~$840/mo in projected savings" are product DEMO EXAMPLES — label them as demo examples. Careers salaries ($200K–$400K etc.) are SALARIES, not product prices — label them as salaries on the Careers page.
7. Do NOT invent: anything unverified is written as "not recorded" / an honest placeholder. Photos are replaced with labelled placeholder panels. NO `<video>` tag in the build — the "Play the video with sound" button is replicated as a labelled panel (video does not play, duration not recorded). NO preview files (do not generate any images).

# PHASE 0 — SITE TYPE & SITEMAP

- Site type: SaaS / AI ops — multi-page landing page.
- Multi-page site. Pages to rebuild (5 pages):
  - Homepage — https://threadlinehouse.example (light variant, canonical)
  - Blog — https://threadlinehouse.example — title "Blog · Threadline House"
  - Book a Demo — https://threadlinehouse.example — title "Book a demo · Threadline House"
  - Careers — linked externally to https://threadlinehouse.example — title "Threadline House Jobs" (replicated as a role-listing page)
  - 404 page — for /pricing, /about, /contact (all three return the same 404)
- Pages NOT opened / do NOT build their contents: Docs, Guides, Glossary, Integrations, Trust Center, Terms, Privacy (footer links only, never opened); anything behind "Sign In" (never clicked); separate product pages for Anvil / Warden / Patrol / Finch (no separate page links were seen — these products appear as tabs/sections on the homepage).
- Hierarchy: Homepage → Blog, Careers, Book a Demo (from the header); Homepage → all footer pages; /pricing, /about, /contact are not linked in the header/footer — opened directly, they return 404.
- Content: mostly static text; one dynamic element — the statistics counters (see §8A). No `<video>` element was identified on any page opened. No dark/light mode is recorded beyond the two homepage variants (see §12).

# PHASE 1 — OBSERVATION (facts recorded, 26 Nov 2026)

## 1.1 Loader / preloader

- NO clear preloader was visible. On initial load, the first screenshot was a blank black screen, then an orange/brown gradient, then the hero text appeared with an orange-dot animation; on reload, a blank white screen briefly, then the hero appeared. No loader logo, text, percentage, spinner, or progress bar was visible. Duration: not recorded.

## 1.2 Header / navigation

- Logo (left): "Threadline House".
- Nav: "Blog", "Careers", "Sign In".
- CTA button (right): "Book a Demo".
- No dropdown, search box, or cart/account icon was recorded in the header.
- Header behaviour on scroll: not recorded.

## 1.3 Hero (homepage, light variant)

- H1 (verbatim): "Production that runs itself."
- Subtext (verbatim): "The autonomous system for production that diagnoses, fixes, and prevents issues across your environment."
- Hero button (only one on the light variant): "Book a Demo".
- Hero background: dark orange/brown/green gradient that changes while loading; hero text appears with an orange-dot animation forming the letters (see §8A).
- No hero photo was identified — gradient background + text.

## 1.4 Sections in order (homepage, light variant)

1. Header
2. Hero — H1 "Production that runs itself.", subtext, "Book a Demo" button
3. Product demo panel — "Why is checkout slower?" + demo statistic cards
4. "Trusted by engineering teams at" — Logitech, Wendy's, Infinite Machine, Hanover Park, Pocket
5. "How Threadline House works" — "Threadline House automates production engineering so your team can focus on building.", "Models your environment", "Triages incoming signals", "Shows what needs attention", "Fixes and verifies", "See Threadline House in action.", "Get Started"
6. Pocket customer story — "Threadline House helps us stay focused on product by resolving issues as they come in.", "Mihir Penugonda", "Head of Engineering, Pocket", "0 % fewer recurring incidents"
7. "Patrol finds what your alerts don't.", "Put Patrol to work", tabs Ledger / Surveyor / Tuner / Medic / Planner / Sentinel / Sleuth, "412 checks", "22% idle", "~$840/mo in projected savings", "Right-size idle staging capacity", "3.2× more capacity than the workload needs."
8. "Understand how your environment works.", "Connects the dots.", "Knows who owns what.", "Remembers your decisions."
9. "Your system, at your command.", "Ask questions. Direct the work.", "Works where you work."
10. Finch Legal customer story — "Compared to our internal bot, Threadline House is more comprehensive and connects the dots across our data", "Armando Canals", "Applied ML, Finch Legal", "0 % less time spent investigating issues"
11. Quote (TRUNCATED in extraction — do not complete): "You may be able to build software rapidly, but if people can't depend on it, if you can't figure ou", "Ben Lutch", "VP of Engineering", Google, button "Play the video with sound"
12. "Put Threadline House to work.", "Threadline House works alongside your team to understand your environment, keep it running, and make it bet" (TRUNCATED — do not complete), "Try Now"
13. "From the research log", "View all articles", 5 articles + "Previous articles" / "Next articles" buttons
14. Footer

## 1.5 Footer

- Column "Company": "Careers", "Blog"
- Column "Resources": "Docs", "Guides", "Glossary", "Integrations"
- Column "Compliance": "Trust Center", "Terms", "Privacy"
- Status line: "All Systems Normal"
- "Built in NYC"
- Tagline: "The Autonomous System for Production"
- "SOC 2, GDPR, and HIPAA compliant."
- Link: "Threadline House"
- No street address, email, or phone number in the footer. Copyright line: not recorded / not seen.

## 1.6 Blog (/blog)

- Page title: "Blog · Threadline House". H1: not recorded / not seen (highest heading seen: "Archive").
- Featured articles (verbatim): "We used Threadline House to resolve 76% of our production errors in one day", "Meet Threadline House — the autonomous system for production", "Introducing Threadline House for Coding Agents".
- Filters (verbatim): "All", "Engineering", "Product", "Research", "Browse all topics", "Archive".
- Form: "Search posts" field (not filled). No prices.

## 1.7 Book a Demo (/book-a-demo)

- Page title: "Book a demo · Threadline House". H1 (verbatim): "Book a demo".
- Intro (verbatim): "Tell us a little about yourself and your infrastructure. We'll take it from there."
- "What you get:" (verbatim): "A live walkthrough of Threadline House on your infrastructure", "A scoped plan for your first issue and improvement", "Answers from an engineer, not a sales rep".
- Form fields in order (not filled; "Submit" not clicked): "First name", "Last name", "Work email", "Company name", "Job title", "Company size", "What do you want Threadline House to do for you? (optional)", "I agree to receive marketing emails", button "Submit". No prices. Placeholders and required-field marks: not recorded.

## 1.8 Careers (Ashby external — https://threadlinehouse.example)

- Page title: "Threadline House Jobs". H1 (verbatim): "Open roles".
- Text (verbatim): "We're rebuilding production engineering from the ground up, with AI."
- Text (verbatim): "If you want to work on hard problems with a world-class team, this is the place."
- Link (verbatim): "Explore roles".
- List header (verbatim): "9 open roles", "All offices", "New York".
- Form: "Search" and "Filter by Team" fields (not filled).
- Roles (verbatim; salaries are SALARIES, not product prices — label them as salaries):
  1. "Applied ML Engineer, Platform" — salary $200K–$400K — New York
  2. "Applied ML Engineer, World Model" — salary $200K–$400K — New York
  3. "Applied ML Engineer, Anvil" — salary $200K–$400K — New York
  4. "Applied ML Engineer, Warden" — salary $200K–$400K — New York
  5. "Applied ML Engineer, Patrol" — salary $200K–$400K — New York
  6. "ML/Platform Engineer" — salary $200K–$400K — New York
  7. "Software Engineer, Security & Compliance" — salary $200K–$400K — New York
  8. "Visual Designer" — salary not recorded — New York
  9. "Technical SDR" — salary $100K–$200K — Remote - US
  10. "Marketing Manager" — salary $150K–$250K — Remote - US
- ANOMALY: the Ashby header says "9 open roles" but the observed list contains 10 roles (see §12). The replica keeps the header text "9 open roles" as observed and shows all 10 roles as observed.

## 1.9 404 pages (/pricing, /about, /contact)

- All three URLs return the same 404 page (tab title: "Threadline House").
- Text (verbatim): "Page not found", "The page you are looking for does not exist.", "Back home".
- No prices on any of them. There is NO published Threadline House product price — do not build a pricing page with prices.

## 1.10 Prices / currency

- NO price, plan, tier, or price table on any page opened (homepage, blog, Book a Demo, Careers).
- The only "$" amounts seen are product/demo examples ("$1,200 Savings", "~$840/mo in projected savings") and Careers salaries (see §1.8). No "€", "£", or currency code for the product was seen.

## 1.11 Video

- NO `<video>` element was identified in the page extraction. There is a "Play the video with sound" button on the homepage (not clicked). Autoplay: not recorded. Duration: not recorded.

## 1.12 Cookie banner / pop-up / modal / forms

- NO cookie banner, pop-up, or modal was seen on the homepage, blog, /pricing, /about, /contact, /book-a-demo, or Careers. No cookie button was clicked.
- Forms seen (none filled): Blog — "Search posts"; Book a Demo — fields listed in §1.7; Careers (Ashby) — "Search" and "Filter by Team".

## 1.13 Research log articles ("From the research log")

- "Denoising production alerts to make on-call easier" — Oct 23, 2026
- "Compressing Production Telemetry for Agents" — Aug 3, 2026
- "We used Threadline House to resolve 76% of our production errors in one day" — Jun 10, 2026
- "How we automated technical implementation" — Engineering, Jun 5, 2026
- "Introducing Threadline House for Coding Agents" — Product, Apr 16, 2026
- Categories of articles 1–3: not recorded. Article card images: not recorded in detail — use labelled placeholder panels.

# PHASE 2 — SPECIFICATION

## 2.1 Colours (all hex values are VISUAL ESTIMATES)

- Main background, light variant: white / warm white — approx. #FFFFFF / #FAFAF7.
- Main text: near-black — approx. #111111 / #1A1A1A.
- Secondary text: medium grey — approx. #6B7280.
- Orange accent (hero dots, product accents): bright orange — approx. #F97316 / #EA580C.
- Hero background: dark orange/brown/green gradient — approx. #2A1A0E (dark brown) → #C2410C (dark orange) with a dark green hint approx. #3F6212. The gradient changes while loading (see §8A).
- Demo panel: light background with white cards and thin grey divider lines — approx. #F3F4F6 (lines).
- Primary button: dark (white text on dark background) — approx. #111111; secondary button: light background with border.
- Footer: light background, same as the page body (no dark footer recorded on the light variant).

## 2.2 Typography

- Display font (hero H1 and section titles): grotesque sans-serif, medium weight (observed) — exact typeface not recorded.
- Body font: sans-serif, regular weight — exact typeface not recorded.
- Mono/label font: no mono font was positively identified — not recorded.
- Hero H1: large, left-aligned (observed on the light variant). Exact size not recorded.
- Section titles: medium-large, left-aligned (observed).
- General alignment: left-aligned for body text and titles. Line-height, exact relative sizes, and font names: not recorded.

## 2.3 General layout

- Centred container with a maximum width — exact width not recorded; side padding on left and right (not measured).
- Sections stacked vertically, one main column; product demo panel below the hero.
- Thin divider lines between some sections — exact thickness not recorded.
- Corner radius: cards/panels slightly rounded (estimate, not measured); buttons pill-shaped / rounded.
- Shadows: the demo panel uses a soft shadow (visual estimate).
- Full-bleed: the hero uses a full-width gradient background; text content sits inside the container.

## 2.4 Components & interaction

- Header: static nav; "Book a Demo" button goes to /book-a-demo; "Sign In" not clicked (behind sign-in, contents not replicated).
- Product demo panel: static panel with Issues/Improvements cards and indicators; animation behaviour of the indicators not observed.
- Patrol product tabs: seven buttons (Ledger / Surveyor / Tuner / Medic / Planner / Sentinel / Sleuth) that can be expanded/collapsed — click behaviour not verified (buttons not clicked).
- "From the research log" carousel: "Previous articles" / "Next articles" buttons — click behaviour not verified (not clicked).
- Blog filters: "All" / "Engineering" / "Product" / "Research" — click behaviour not verified.
- Book a Demo form: fields seen, not filled; "Submit" button not clicked.
- Video button: "Play the video with sound" — not clicked; no `<video>` element identified.
- "Get Started" (§1.4 item 5) and "Try Now" (§1.4 item 12) buttons: not clicked; behaviour not recorded.
- Scroll-reveal / hover: not recorded (not measured separately).
- Cookie banner / pop-up / modal: NONE seen on any page opened.

# PHASE 3 — BUILD 1:1 (from this specification only)

Build the site ONLY from this specification. Do not open the original site again to add anything beyond it.

- Multi-page site: build every main page per the sitemap, with working navigation between pages. Do NOT turn a multi-page site into one page, or vice versa.
- Pages: index.html (homepage), blog.html, book-a-demo.html, careers.html (Careers Ashby external — replica as a role-listing page), not-found.html (for /pricing, /about, /contact), style.css, external script.js — do NOT use inline scripts.
- Dynamic content: build with the data observed during observation; record in the diff report that values are a snapshot at observation time, not live.
- Pages behind login/paywall: build only their outward appearance as far as observed, and record the limitation in the diff report.
- Copyrighted photos/images: do not copy them raw; describe them and use the mockup atau gambar generated dengan komposisi dan mood warna yang setara.
- The statistics "0 % fewer recurring incidents" and "0 % less time spent investigating issues" are probably count-ups to 45% / 82% (image alt text) — replicate with an honest note that the final value was not verified live.
- Hero: text appears with an orange-dot animation forming the letters; orange/brown/green gradient background.
- Product demo: "Why is checkout slower?", "7 Patrols running", "5 Errors found", "$1,200 Savings", "24 Events", "Today's issues 3", "Today's improvements 2", "Checkout falling 0.9% of requests since deploy v3.2.1".
- Blog: "We used Threadline House to resolve 76% of our production errors in one day" (Jun 10, 2026) etc.
- Careers: 9 open roles header (Ashby, New York except SDR/Marketing Remote - US), salaries $200K–$400K (7 ML/Platform/Security roles), $100K–$200K Technical SDR, $150K–$250K Marketing Manager, Visual Designer salary not recorded.
- Footer: "All Systems Normal", "Built in NYC", "SOC 2, GDPR, and HIPAA compliant."

# PHASE 4 — VERIFY

Open the replica and the original side by side. For a multi-page site, verify page by page. Scroll both from top to bottom, section by section. Write a diff report in this format per item:

- No. | Page | Section | What the original has | What the replica has | Fix required | Priority (Critical/High/Medium/Low)

Order fixes from most damaging to similarity:
1. Wrong architecture (one page vs many pages), typography & word breaks, wrong interaction model (carousel vs scroll-pinned, accordion vs all-shown, pagination vs infinite scroll).
2. Missing elements (photos, preloader, paragraphs, meta lines, pages) and invented elements that must be removed.
3. Paraphrased text, "fixed" typos, changed numbers, wrong singular/plural spelling.
4. Small details: spacing, punctuation, date position, link styling, accent colour used too much.

The verification report is written separately from the specification, so the specification stays clean as the build reference.

## §8A. ANIMASI / GERAKAN

Satu baris per gerakan. Status: V = terverifikasi, B = belum teramati, X = tidak ada di situs.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Urutan pemuatan awal homepage | Pemuatan awal halaman | Layar pertama hitam kosong, lalu gradien oranye/cokelat, lalu teks hero muncul dengan animasi titik-titik oranye | tidak tercatat | V |
| 2 | Pemuatan ulang homepage | Reload halaman | Layar putih kosong sesaat, lalu hero muncul | tidak tercatat | V |
| 3 | Animasi titik oranye hero | Pemuatan hero | Teks hero muncul dengan animasi titik-titik oranye yang membentuk huruf (terlihat "Pro…" dengan titik-titik pada pemuatan awal) | .1s ease-out both per huruf (hdx-mint-stream-letter-in, CSS); .32s cubic-bezier(.22,1,.36,1) both (hdx-wf-text-out, CSS) | V |
| 4 | Perubahan gradien latar hero | Pemuatan halaman | Latar hero gradien gelap oranye/cokelat/hijau berubah saat pemuatan | tidak tercatat | V |
| 5 | Penghitung "0 % fewer recurring incidents" (kisah Pocket) | Scroll ke section kisah Pocket | Angka awal 0%; kemungkinan menghitung naik ke 45% (teks alt gambar menyebut "the after field is 45% emptier") — nilai akhir tidak terverifikasi live | tidak tercatat | B |
| 6 | Penghitung "0 % less time spent investigating issues" (kisah Finch Legal) | Scroll ke section kisah Finch Legal | Angka awal 0%; kemungkinan menghitung naik ke 82% (teks alt gambar menyebut "declining by 82%") — nilai akhir tidak terverifikasi live | tidak tercatat | B |
| 7 | Karusel "From the research log" | Klik "Previous articles" / "Next articles" | Karusel artikel bergeser ke artikel sebelumnya / berikutnya | tidak tercatat | B |
| 8 | Tab produk Patrol (Ledger / Surveyor / Tuner / Medic / Planner / Sentinel / Sleuth) | Klik tab | Tab diperluas/diciutkan dan panel konten berganti | patrol-lib-dot-in .35s, patrol-lib-fade-in .8s .3s, patrol-lib-result-in .6s .9s — cubic-bezier(.22,1,.36,1) (CSS) | B |
| 9 | Scroll-reveal section | Scroll halaman | Section muncul saat masuk viewport | .8s cubic-bezier(.22,1,.36,1) backwards (scroll-reveal, CSS) | B |
| 10 | Efek hover (tombol, tautan, kartu) | Hover kursor | Perubahan visual saat hover | 150ms (default transition, --default-transition-duration:.15s, CSS) | B |
| 11 | Indikator panel demo produk | Pemuatan / berjalan | Kartu Issues/Improvements dan indikator panel aplikasi berubah | ctx-type 1.1s ease-in-out infinite, ctx-caret 1s step-end infinite, ctx-flow .6s linear infinite (CSS) | B |
| 12 | Loader spinner / persentase / progress bar | Pemuatan halaman | Tidak ada logo, teks, persentase, spinner, atau progress bar loader yang terlihat | tidak tercatat | X |
| 13 | Marquee strip "Trusted by engineering teams at" | Pemuatan / berjalan | Tidak ada gerakan marquee yang teramati pada strip kepercayaan | tidak tercatat | X |
| 14 | Pemutaran video di balik tombol "Play the video with sound" | Klik "Play the video with sound" | Tidak ada elemen `<video>` yang teridentifikasi; tombol tidak diklik; autoplay dan durasi tidak tercatat | tidak tercatat | X |

Documented: 4 movements. Not observed: 10 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://threadlinehouse.example — dicek terminal 27 Nov 2026, homepage 581.630 byte, CSS 9 file, total 309.143 karakter (`2rbpgup-dr9yu.css` 156.647 byte, `341ehsvupew1c.css` 87.456 byte, `2tpl67a9yfwwe.css` 45.355 byte, `2j2yl0sfz4uly.css` 10.703 byte, `3quujvv-ybb9b.css` 5.827 byte, `1of9d7phe_f2b.css` 1.434 byte, `0gji-of-70nzf.css` 773 byte, `356dl1owvh58w.css` 514 byte, `0dnyki542fef3.css` 429 byte).
- Font: **GeistSans** (sans) + **GeistMono** (mono) + **signifier** (heading; class `font-heading` pada H1). File woff2: `Geist_Variable-s.p.2-i4fw5gbtlb7.woff2`, `GeistMono_Variable.p.0b02cdm7g7y6h.woff2`, `test_signifier_vf_roman-s.p.2_ftrqewpgu2_.woff2`, `test_signifier_vf_italic-s.p.1pixlzc0g2lrz.woff2`.
- Warna token: tidak tercatat — tidak ada token warna `--*` yang terpetakan dari CSS yang terdownload (CSS berbasis utility Tailwind); gradien hero gelap oranye/cokelat/hijau tidak terpetakan ke nilai hex token.
- Prompt box / elemen utama: H1 class `font-heading font-normal text-balance text-4xl` (36px; tanpa varian `md:` — ukuran desktop tidak tercatat terpisah). Inline `transition` di HTML: tidak ada (0).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Default transition | 150ms | `--default-transition-duration:.15s` | CSS |
  | Hero huruf titik (hdx-mint-stream-letter-in) | .1s | ease-out both, per huruf | CSS |
  | Hero teks keluar (hdx-wf-text-out) | .32s | cubic-bezier(.22,1,.36,1) both | CSS |
  | Reveal umum (reveal) | .45s | cubic-bezier(.2,.7,.2,1) (+ varian delay .28s) | CSS |
  | Scroll-reveal | .8s | cubic-bezier(.22,1,.36,1) backwards | CSS |
  | Enter UI (dm-enter / --ui-enter) | .38s | cubic-bezier(.22,1,.36,1) | CSS |
  | Mark UI (dm-mark / --ui-mark) | 1.6s | cubic-bezier(.4,0,.2,1) | CSS |
  | Fade UI (dm-fade) | .22s | cubic-bezier(.22,1,.36,1) | CSS |
  | Dialog surface (hdx-motion-dialog-in / --motion-surface-lg) | .26s | cubic-bezier(0,0,.2,1) | CSS |
  | Swap (hdx-motion-fade / --motion-swap) | .22s | cubic-bezier(.22,1,.36,1) | CSS |
  | Stagger antar elemen (--motion-stagger) | 40ms | — | CSS |
  | Typing demo (ctx-type) | 1.1s | ease-in-out infinite | CSS |
  | Caret demo (ctx-caret) | 1s | step-end infinite | CSS |
  | Flow demo (ctx-flow) | .6s | linear infinite | CSS |
  | Spinner demo (dm-spin) | 1.1s | linear infinite | CSS |
  | Shimmer demo (dm-shimmer) | 2s | linear infinite | CSS |
  | Pulse ring | 5s | ease-out infinite | CSS |
  | Patrol dot-in (patrol-lib-dot-in) | .35s | cubic-bezier(.22,1,.36,1) both | CSS |
  | Patrol fade-in (patrol-lib-fade-in) | .8s | delay .3s, both | CSS |
  | Patrol result-in (patrol-lib-result-in) | .6s | delay .9s, both | CSS |
  | Patrol sunset settle | 20s | ease-in-out infinite alternate (paused) | CSS |
  | Drop-in | .2s | ease-out | CSS |
  | Node-in | .5s | cubic-bezier(.2,.7,.2,1) backwards | CSS |
  | Duration classes | 200 / 300 / 500 / 600 / 800 / 1000 ms | — | CSS |
- Layout & mobile: breakpoint min-width 40rem (640px), 48rem (768px), 64rem (1024px), 80rem (1280px), 90rem (1440px), 96rem (1536px); grid `lg:grid-cols-12`, `md:grid-cols-6`, `sm:grid-cols-3`, `md:grid-cols-2`, `lg:grid-cols-3`; container class `page-grid`, `max-w-[36rem]` tercatat; radius tersering 50% (27×), lalu 999px (7×), .625rem/10px (6×), 8px (5×), 6px (5×); font-size tersering 11px (13×), 12px (9×); `prefers-reduced-motion: reduce` ada (13 aturan).
- Yang BELUM TERAMATI: durasi pasti intro-drop / intro-fade / hero-intro-failsafe (hanya `animation-name` di CSS, durasi tidak tercatat di aturan yang sama); durasi counter 0% → 45% / 82% (tidak ada animasi counter di CSS yang terdownload); durasi karusel "From the research log"; token warna hero; durasi perubahan gradien latar hero.


## §12. YANG BELUM PASTI (summary — see the specification for the full list)

- **TWO homepage variants were observed — the DARK variant (09:21–09:34) vs the LIGHT variant (repeated on reload 09:35).** Which one is canonical: not recorded. The build uses the LIGHT variant as canonical. The DARK variant observed (in full, for the record — DO NOT mix it into the light-variant build): same nav but hero buttons "Get Started" AND "Book a Demo" (two buttons, not one); trust strip "Trusted by product teams running on" — Amazon Web Services, Cloudflare, Google Cloud, Datadog, Databricks, Snowflake, Vercel; section "Every environment, finally legible"; section "Ask it anything."; product tabs Anvil / Warden / Patrol / Finch (not Ledger / Surveyor / Tuner / Medic / Planner / Sentinel / Sleuth); section "Your system, always in safe hands" (not "Your system, at your command."). Needs re-checking: which variant appears consistently, and whether the dark variant is an A/B test, a time/session-based view, or a different page.
- **Count-up statistics:** "0 % fewer recurring incidents" probably counts up to 45% and "0 % less time spent investigating issues" probably counts up to 82% (from image alt text: "the after field is 45% emptier" and "declining by 82%") — final values NOT verified live; animation duration not recorded.
- **Truncated text in extraction (do not complete with invention):** Ben Lutch quote ending "…if you can't figure ou"; "Put Threadline House to work." text ending "…keep it running, and make it bet"; descriptions of each point in "Understand how your environment works." and "Your system, at your command." not recorded.
- **Patrol tabs:** which tab was active during observation and each tab's panel content not recorded; only one set of panel figures was observed ("412 checks", "22% idle", "~$840/mo in projected savings", "Right-size idle staging capacity", "3.2× more capacity than the workload needs.").
- **Video:** whether a `<video>` element really exists behind "Play the video with sound" is unverified (button not clicked); duration and autoplay not recorded.
- **Careers — role count:** the Ashby header says "9 open roles" but the observed list contains 10 roles. Needs re-checking whether one role is duplicated/closed or the header is out of sync.
- **Careers — Visual Designer salary:** not recorded.
- **Blog:** H1 not recorded; full article list beyond the three featured articles not recorded; categories of research-log articles 1–3 not recorded; individual articles not opened.
- **Pages not opened:** Docs, Guides, Glossary, Integrations, Trust Center, Terms, Privacy; anything behind "Sign In"; "Get Started" and "Try Now" buttons (behaviour not recorded).
- **All animation durations:** not recorded.
- **Mobile/tablet layout:** not recorded.
- **Product availability/price:** no product price was published on any page opened — cannot be verified from this observation.
- **During the session, all tabs were briefly closed after opening a new tab (09:33)** and work continued by reopening the homepage in a new tab; no form was filled as a result of that incident.

---

*For every new URL, run the same five phases. Do not skip phases, do not shorten the observation, and do not build from memory — always from the written specification.*
