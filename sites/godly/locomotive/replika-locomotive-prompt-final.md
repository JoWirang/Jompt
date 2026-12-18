# Final Prompt — Replica of Tessa Mercer Works (#94)

- **URL:** https://tessamercerworks.example
- **SITE TYPE:** Company profile / digital-first agency + multi-page site (portfolio / case studies)
- **Observation date:** 26 Nov 2026 (live observation by Agot; desktop, 07:20–07:31 UTC)
- **Note:** hex values are visual estimates.
- **Source:** visual inspection report batch 19 (`inspeksi-visual-batch19-2026-11-26.md`), Tessa Mercer Works section. No live opening of the original site, no web fetch, no invention. Anything unverified is written as "tidak tercatat" (not recorded).

## 1. IDENTITY

- **Site name:** Tessa Mercer Works
- **URL:** https://tessamercerworks.example (English homepage redirects to https://tessamercerworks.example)
- **Homepage title:** "Tessa Mercer Works | Montreal web agency"
- **SITE TYPE:** Company profile / digital-first agency + multi-page site — a digital-first design agency in Montreal; portfolio case studies, agency page, careers, blog, contact, and an external store
- **Observation date:** 26 Nov 2026
- **Content nature:** mostly static; no live prices, stock, or dynamic feeds observed on the main site. Language: English (redirect to /en); a "Français" link exists (French version not opened — not recorded). Dark/light mode: not recorded.
- **Service prices:** NO service prices, project fees, or salaries appear anywhere on the main site pages that were opened. The only money figures are on the external store (see §7, Store page).

## 2. SITE MAP

A MULTI-PAGE site.

| Page | URL | Reached from |
|---|---|---|
| Homepage | https://tessamercerworks.example (redirect from https://tessamercerworks.example) | logo / home |
| Work (project index) | https://tessamercerworks.example | header "Work", footer "Work", homepage "See all projects" |
| Agency | https://tessamercerworks.example | header "Agency", homepage "Agency →" |
| About (redirect) | https://tessamercerworks.example → https://tessamercerworks.example | direct URL (redirect observed) |
| Careers | https://tessamercerworks.example | header "Careers", homepage "Careers →" |
| Contact ("Let's talk") | https://tessamercerworks.example | header "Let's talk", footer "Let's talk" |
| Blog | https://tessamercerworks.example | footer "Blog", homepage "Our blog" |
| Case study Lightship | https://tessamercerworks.example | homepage "Featured work", Work index |
| Store (EXTERNAL) | https://tessamercerworks.example | header "Store", footer "Store", homepage "Check out our gear ↗" |
| Store on the main site (404) | https://tessamercerworks.example = 404 | direct URL |
| Pricing (404) | https://tessamercerworks.example = 404 | direct URL (no pricing link in header/footer) |
| 404 (Page Not Found) | used for /en/pricing and /en/store | direct URL |

- **NO pricing page:** /en/pricing returns "Page Not Found". DO NOT create pricing.html.
- **NO standalone About page:** /about redirects to /agency. DO NOT create about.html — About links go to agency.html.
- **NO Store page on the main site:** /en/store = 404; the Store is an external site at https://tessamercerworks.example Replicate it as a separate store.html with an honest note that it is an external site.
- **Main pages replicated:** index (homepage), work, agency, careers, contact, blog, lightship (case study), store (replica of the external site), not-found.
- **Pages not opened / not verified:** the other 46 case-study pages (only Lightship was opened); individual job detail pages; individual blog article pages (only the blog index was opened); the Privacy page; external links "Tessa Mercer Works Scroll", "Annual trips", "Dynasty"; store product, bag/cart, and checkout pages; the French version ("Français"). Only their names/URLs are recorded; their contents are not recorded.

## 3. COLOUR PALETTE

Hex values are visual estimates.

| Colour | Estimated hex | Used for |
|---|---|---|
| Black | #000000 | full-screen loader; cookie dialog |
| White | #FFFFFF | main background of all pages; isometric grid on the 404 page |
| Black / main text | #111111 | main text, headings |
| Grey secondary text | #666666 | secondary text, meta (visual estimate) |
| Red (hero film) | #D32F2F | hero film frames (red-coloured face) — visual estimate |
| Blue (hero film) | #1E40AF | hero film frames (blue close-up face) — visual estimate |
| Grey lines | #E5E5E5 | separators, borders (visual estimate) |

- Overall theme: white/light, black text, full black loader, red/blue hero film.
- Exact accent colours not recorded — not recorded.

## 4. TYPOGRAPHY

- **Fonts:** grotesque sans-serif for body copy (exact font name not recorded — not recorded); serif for "Tessa Mercer Works®" in the loader and "Page Not Found" on the 404 page (observed).
- **Weights:** large headings medium–bold (observed); body regular; small labels regular–medium. Do not use extra-bold.
- **Homepage H1:** "Tessa Mercer Works® Digital-first Design Agency" — large, left-aligned (observed).
- **Other H1s:** Agency H1 not recorded exactly (page title "Agency | Tessa Mercer Works"); Blog H1: "Blog"; Careers H1: "Careers"; Contact page title: "Let's talk | Tessa Mercer Works"; 404 H1: "Page Not Found" (large serif).
- **Alignment:** mostly left-aligned.

## 5. GENERAL LAYOUT

- Container layout with a maximum width (exact value not recorded — not recorded), side padding, spacing between sections.
- Full-bleed hero film (expands to full-bleed on scroll — observed).
- Thin separators between sections; small corner radius (exact value not recorded).
- One-row header: "Tessa Mercer Works®" logo left, menu centre, "Let's talk" right.
- Multi-column footer (Menu / Social / External) + address and contact details.
- Mobile/tablet layout not verified (desktop only).

## 6. SECTION ORDER PER PAGE

### Homepage (index.html)
1. Loader (full black screen — see §8)
2. Header/nav
3. Hero — H1 "Tessa Mercer Works® Digital-first Design Agency", badge "OPS DES DEV", full-screen moving film, "Scroll to see our work ↓", "©2008-2026"
4. "Seven Years Running 2018-2024" + link "The dynasty →"
5. "Featured work" (Lightship, Wolverine Worldwide, The Drake Hotel, Dulcedo, Scout Motors)
6. "All Work" / "See all projects" — list of 47 projects by year
7. Agency intro + links "Agency →" and "Careers →" + "Always looking for top shelf talent"
8. "Extras (13)" — Articles (6 links), "Culture" trips (2017–2024), "Store" / "Check out our gear ↗"
9. CTA "Let's talk"
10. "Our blog" — three latest articles
11. Footer
12. Cookie dialog (bottom right, every page)

### Work (work.html)
1. Header/nav
2. "All projects ⁴⁷" + intro + filter (All 47, Branding 15, Digital 46, Experience 34, E-commerce 07, Content 10)
3. Project list (columns: name / sector / location)
4. Footer + cookie dialog

### Agency (agency.html)
1. Header/nav
2. Agency intro + "Digital-first Design™" + "Made in Montréal" + manifesto + "Watch film" button "[01:11]"
3. "Capabilities" — Digital, Branding
4. Team — "Design 9 people", "Development 11 people", "Operations 8 people" (28 people)
5. "Awards & Recognitions (287)"
6. Footer + cookie dialog

### Careers (careers.html)
1. Header/nav
2. H1 "Careers" + intro (truncated in reading) + "View jobs↓"
3. "Culture"
4. "Trips (5)" — latest "Panama", "April 2025", "Watch film"
5. "Our Values" (1–4)
6. "Positions(5)" — open (3) and "Closed" (2)
7. Footer + cookie dialog

### Contact (contact.html)
1. Header/nav
2. "Let's talk" — contact text (email / phone / address); NO form
3. Footer + cookie dialog

### Blog (blog.html)
1. Header/nav
2. H1 "Blog" — 11 articles, each "Read the article →"
3. "Dossiers" (10 dossiers)
4. Footer + cookie dialog

### Lightship case study (lightship.html)
1. Header/nav
2. "Case Study" + categories + "©2025" + sector + location + tagline
3. "About"
4. "Awards (2)"
5. "Mandate"
6. "Approach"
7. "Credits"
8. "Next Project: The Drake Hotel ©2025 Hospitality Toronto, Canada"
9. Footer + cookie dialog

### External store (store.html)
1. Store header "Tessa Mercer Works Store®" + honest note that it is an external site
2. "Ships Worldwide", "Open 24/7", "New collection Spring — 2024"
3. Grid of 11 products + prices
4. Store cookie banner (different from the main site)

### 404 (not-found.html)
1. White isometric grid + small walking figure, cut off
2. "Page Not Found" in large serif + "The page you are looking for could not be found." + "← Back to homepage"

## 7. PER SECTION

### 7.1 Homepage — header
- Logo: "Tessa Mercer Works®" (left).
- Menu (exact order): "Work", "Agency", "Careers", "Store", "Let's talk".
- No search field, cart, or account observed.

### 7.2 Homepage — hero
- H1 (verbatim): "Tessa Mercer Works® Digital-first Design Agency".
- Badge: "OPS DES DEV".
- Full-screen moving film: close-up of a face (red and blue on different visits) with pixel blocks over the eyes. Frames seen on different visits: a woman in a red hoodie, a man's face in red, a close-up face in blue — all with pixel blocks over the eyes.
- Line (verbatim): "Scroll to see our work ↓".
- Text (verbatim): "©2008-2026".
- In the replica, the hero is a labelled panel (not a video) — there is no `<video>` tag in the build.

### 7.3 Homepage — "Seven Years Running 2018-2024"
- Heading (verbatim): "Seven Years Running 2018-2024".
- Link (verbatim): "The dynasty →".

### 7.4 Homepage — "Featured work"
- Heading (verbatim): "Featured work".
- Five projects: Lightship, Wolverine Worldwide, The Drake Hotel, Dulcedo, Scout Motors — each with "Read more about this project".
- Only Lightship was opened as a case study; the other four are names in the list only (their case-study contents are not recorded).

### 7.5 Homepage — "All Work" / 47-project list
- Heading (verbatim): "All Work" / "See all projects".
- List of 47 projects grouped by year (2025, 2024…) in name / sector / location columns.
- Example rows observed (verbatim): "FinalFinal — Music — New York, USA", "Air Inuit — Transportation — Montreal, Canada", "SiriusXM — Media — New York, USA", "Zap Energy — Energy", "Truck'n Roll — Logistics", "Wolverine Worldwide — Fashion", "Zero.fun — Curator", "Dulcedo — Talent management", "Lightship — Automotive — San Francisco, USA".
- The full 47-project list was not recorded in full — only the examples above were observed; other rows carry an honest placeholder.

### 7.6 Homepage — agency intro
- Text (verbatim): "Design and code are only tools of expression. What sets us and our work apart is people."
- Text (verbatim): "From strategy to deployment and maintenance, we're the ultimate digital one-stop shop."
- Links (verbatim): "Agency →", "Careers →".
- Text (verbatim): "Always looking for top shelf talent".

### 7.7 Homepage — "Extras (13)"
- Heading (verbatim): "Extras (13)".
- "Articles" (6 links), examples (verbatim): "Tessa Mercer Works x Lightship : Innovation Needs a Companion ↗", "Why don't we use front-end frameworks at Tessa Mercer Works? ↗". The other 4 article titles are not recorded.
- "Culture" trips (2017–2024), example (verbatim): "(2024) Tessa Mercer Works in Jamaica ↗". Other trips are not recorded.
- "Store" / "Check out our gear ↗": "Pros de l'internet White T-Shirt" — $30; "Pros de l'internet Sand Hat" — $25; each "Buy now→".
- Honest price note: the site writes these store teaser prices literally as "30 USD" and "25 USD". In the build, prices are written as "$30" and "$25" only (no ISO code), per this task's price rule.

### 7.8 Homepage — CTA "Let's talk" and "Our blog"
- CTA (verbatim): "Let's talk".
- "Our blog" with the three latest articles (10 Nov 2026, 1 Oct 2026, 16 June 2026). Their full titles are in §7.12.

### 7.9 Homepage — footer
- Column "Menu": Work, Agency, Careers, Let's talk, Privacy, Français, "Cookie preferences" button, Blog, "Newsletter ↓".
- Column "Social": Instagram, Twitter, LinkedIn, Behance, GitHub.
- Column "External": Store, Tessa Mercer Works Scroll, Annual trips, Dynasty.
- Address (verbatim): "1211 Jean-Talon Est Montréal (QC), Canada H2R 1W1".
- Phone (verbatim): "Telephone +1 514 524 5678".
- Email (verbatim): "hello@tessamercerworks.example".
- Copyright (verbatim): "©2026".

### 7.10 Work — project index
- Heading (verbatim): "All projects ⁴⁷".
- Intro (verbatim): "We design, develop and ship digital products that drive success for our clients through fresh websites, strong brand systems and compelling creative content."
- Filter (verbatim): "All 47, Branding 15, Digital 46, Experience 34, E-commerce 07, Content 10".
- Project rows: see examples in §7.5. The filter was not clicked during observation.

### 7.11 Agency
- Intro (verbatim): "We are an independent agency with a deep skill set, big ideas, lots of heart and a global reputation."
- Text (verbatim): "Digital-first Design™"; "Made in Montréal".
- Manifesto (observed summary): "Our mission is to help brands build a future where design and code are integral to their success…" — the full manifesto text is not recorded.
- "Triforce" of operations, design, and development; founded 2008 by three founders (founder names not recorded).
- "Watch film" button labelled "[01:11]" next to "Manifesto" — not clicked/played.
- "Capabilities" — Digital: Digital strategy, Content strategy, User experience, Copywriting, Art direction, Web design, Web development, Hosting, E-commerce. Branding: Brand identity, Logo design, Naming, Design system, Campaign, Content creation, Motion design, Photo direction, Video production.
- Team in three groups: "Design 9 people", "Development 11 people", "Operations 8 people" (28 people, each with a "Read more" button, joined 2008–2026). Individual team member names are not recorded.
- "Awards & Recognitions (287)", including Awwwards "7 Agency of the Year", "79 Site of the Day", "64 Developer award", "36 Mobile Excellence".

### 7.12 Blog
- H1 (verbatim): "Blog".
- 11 articles listed; latest (verbatim): "An agency that understands AI search: how we make websites ready for AI assistants", "November 10, 2026"; "Seven years as Awwwards Agency of the Year: what we learned", "October 1, 2026"; "Lessons from brand-led online stores: Mate Libre, Stenger Bike, Pangram Pangram", "June 16, 2026"; then articles from Aug 2023 and Jan 2023 (titles not recorded).
- Each "Read the article →".
- "Dossiers" — "In-depth collections on the topics we know best." (10 dossiers, examples verbatim: "Working with Tessa Mercer Works (5)", "Planning a website project (7)", "Choosing an agency (12)"). The other 7 dossiers are not recorded.

### 7.13 Contact — NO form
- Page title: "Let's talk | Tessa Mercer Works".
- NO contact form. The page only contains:
  - "Start a project, join the team or just drop us a line. Reach Tessa Mercer Works directly:"
  - "Email: hello@tessamercerworks.example"
  - "Phone: +1 514 524 5678"
  - "Studio: 1211 Jean-Talon Est, Montréal (QC) H2R 1W1, Canada"
- ANOMALY (see §12): that contact text is in the page data but the screenshot shows an empty white area (only the header and the cookie dialog).
- In the replica, the contact text is still shown in full (per the page data), with the anomaly noted in the difference report.

### 7.14 Careers
- H1 (verbatim): "Careers".
- Intro (truncated in reading): "We believe in the potential of every individual, no matter their background. We're on the lookout fo…" — the rest is not recorded.
- Link (verbatim): "View jobs↓".
- "Culture" (contents not recorded).
- "Trips (5)" — latest (verbatim): "Panama", "April 2025", "Watch film" (Panama trip film not played).
- "Our Values" (verbatim): "1 Embrace flexibility", "2 Cultivate genuine friendships", "3 Have room to grow", "4 Have your team's back".
- "Positions(5)": open — "Project Manager", "UX Strategist", "Front-end developer" (each "Read more about this position ↗"); "Closed" — "Art Director", "Back-end Developer".
- No salary figures are shown for any role.

### 7.15 Lightship case study
- Page title: "Lightship | Tessa Mercer Works".
- Label (verbatim): "Case Study".
- Categories (verbatim): "Digital, Experience, Content".
- Meta (verbatim): "©2025", "Automotive", "San Francisco, USA".
- Tagline (verbatim): "Electric mobility reimagined for the road."
- Text (verbatim): "All-electric, aerodynamic and adventure-ready."
- Sections: "About", "Awards (2)" (Site of the Day and Developer award, Awwwards), "Mandate", "Approach", "Credits" (Client Lightship RV; Creative Director Dust Leblanc).
- The detailed contents of each section are not recorded (only the section titles and credits above were observed).
- Image area with a "Next →" button (not clicked).
- "Next Project: The Drake Hotel ©2025 Hospitality Toronto, Canada".

### 7.16 External store (tessamercerworks.example)
- The Store is an external site at https://tessamercerworks.example — NOT part of tessamercerworks.example. In the replica, store.html is a separate page with an honest note that it is an external site.
- Store header (verbatim): "Tessa Mercer Works Store®", "Ships Worldwide", "Open 24/7", "New collection Spring — 2024".
- 11 products (names + prices below; the site writes prices literally with a currency code, e.g. "$30.00 USD" — in the build, prices are written as "$30.00" only, no ISO code; see the honest note below):
  1. Black Oversized Tote Bag — $30.00
  2. Pros de l'internet Sand Hat — $25.00
  3. Pros de l'internet Sea foam T-Shirt — $30.00 (Out of stock)
  4. Summer Breeze Ivy T-Shirt — $30.00
  5. Cotton Socks — $20.00
  6. Summer Breeze Brass T-Shirt — $30.00
  7. Pros de l'internet White T-Shirt — $30.00 (Out of stock)
  8. Black Hooded Sweatshirt — $90.00
  9. Blue Ribbed Knit Beanie Hat — $20.00 (Out of stock)
  10. Black Plain Knit Beanie Hat — $20.00 (Out of stock)
  11. Dynasty Ring — $66,666.00
- Store cookie banner (different from the main site, not clicked): "We value your privacy" — "We and our partners use cookies and other technologies to improve your experience, measure performance, and tailor marketing.", buttons "Accept", "Decline", "Manage preferences", link "Privacy Policy".
- Store product, bag/cart, and checkout pages were not opened — not recorded.

### 7.17 404 page
- Visual: white isometric grid + a small walking figure, cut off.
- Heading (verbatim, large serif): "Page Not Found".
- Text for /en/pricing (verbatim): "The page you are looking for could not be found." + "← Back to homepage" (URL stays /en/pricing).
- Movement of the walking figure: not recorded.

### 7.18 Cookie dialog (main site)
- Black dialog, bottom right, on every page, not clicked.
- Heading (verbatim): "We use cookies!".
- Text (verbatim): "Hi, this website uses essential cookies to ensure its proper operation and tracking cookies to understand how you interact with it. The latter will be set only after consent."
- Link (verbatim): "Let me choose"; buttons (verbatim): "Accept All" and "Accept Necessary"; link (verbatim): "privacy policy".
- The footer also has a "Cookie preferences" button and a folded "Newsletter ↓" button — neither was clicked, and no newsletter form was visible.

## 8. COMPONENTS & INTERACTIONS

- Loader: full black screen on every page (see §8A rows 1–2).
- Hero film: a moving film panel, not an observed `<video>` element (see §8A row 3).
- Sections appear on scroll (see §8A row 4).
- Cookie dialog: appears on every page (see §8A row 5); "Accept All" / "Accept Necessary" close the dialog in the replica; "Let me choose" / "Cookie preferences" were not opened during observation.
- Work filter: not clicked during observation; in the replica it only changes the visual active state.
- "Watch film" buttons (Agency [01:11], Careers Panama): not clicked/played; in the replica they are labelled panels with a play button and duration, not video.
- "Next →" button on Lightship: not clicked; in the replica it only shows a note.
- "Newsletter ↓": folded, not clicked; in the replica only a visual state.
- Links "Français", "Tessa Mercer Works Scroll", "Annual trips", "Dynasty", "Privacy": not opened; in the replica they are labelled "#" links.
- There is no form on the Contact page — do not build a form.
- There is no pricing page — do not build pricing.html.
- Prices: write "$" only. The site writes a literal currency code on its external store ("30 USD", "$30.00 USD") — in the build, write store prices as "$30.00" only; DO NOT write the ISO code in any build file (HTML/CSS/JS).
- Video: NO `<video>` element was observed — do not put a `<video>` tag in the build; films are labelled panels with a play button, duration, and an honest note.
- Original photos are replaced with labelled placeholder panels.
- Hover effects, detailed scroll effects, and the 404 figure movement: not recorded — not tested.

### §8A: Animasi / gerakan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader overlay layar hitam penuh "Tessa Mercer Works®" di setiap halaman | Load halaman | Layar hitam penuh dengan "Tessa Mercer Works®" huruf serif putih di tengah menutupi konten sampai hilang | tidak tercatat | V |
| 2 | Teks scrambling/glitching di loader yang berubah menjadi frasa | Load halaman | Baris teks berputar cepat, glitching/scrambled, lalu berubah menjadi frasa seperti "Digital-First Design", "Digital-First Agency", dan "Based in Montreal, Canada" | tidak tercatat | V |
| 3 | Film hero berganti frame dan warna (merah/biru) antar kunjungan, melebar menjadi full-bleed saat scroll | Load halaman / scroll | Frame hero berbeda di kunjungan berbeda (wajah merah, close-up biru, blok pixel di mata); film melebar menjadi full-bleed saat scroll | tidak tercatat | V |
| 4 | Section muncul saat scroll (featured work, daftar proyek, agency/capabilities, Extras) | Scroll | Section muncul saat masuk viewport saat scroll | tidak tercatat | V |
| 5 | Dialog cookie hitam muncul kanan bawah di setiap halaman | Load halaman | Dialog "We use cookies!" muncul di kanan bawah setelah load | 0.35s ease (modal cookie consent — --cc-modal-transition-duration: .35s di CSS) | V |
| 6 | Tombol "Watch film" Agency "[01:11]" di samping "Manifesto" | Klik tombol | Memutar film manifesto (tidak diputar saat observasi) | tidak tercatat | B |
| 7 | Tombol "Watch film" Careers untuk film trip Panama | Klik tombol | Memutar film trip Panama (tidak diputar saat observasi) | tidak tercatat | B |
| 8 | Kontrol "Next →" pada area gambar case study Lightship | Klik tombol | Berganti ke gambar berikutnya (tidak diklik saat observasi) | tidak tercatat | B |
| 9 | Filter Work (All 47, Branding 15, Digital 46, Experience 34, E-commerce 07, Content 10) | Klik filter | Mengubah daftar proyek yang ditampilkan (tidak diklik saat observasi) | tidak tercatat | B |
| 10 | Kontrol "Newsletter ↓" yang terlipat di footer | Klik kontrol | Membuka form/panel newsletter (tidak diklik; tidak ada form newsletter yang terlihat) | tidak tercatat | B |
| 11 | Panel "Let me choose" / tombol "Cookie preferences" | Klik link/tombol | Membuka panel pilihan cookie (tidak diklik saat observasi) | tidak tercatat | B |
| 12 | Figur kecil berjalan di halaman 404 (grid isometrik putih) | Load halaman | Figur berjalan di grid isometrik (gerakan tidak tercatat) | tidak tercatat | B |
| 13 | Efek hover / efek scroll pada kontrol yang tidak diuji | Hover / scroll | Tidak diuji saat observasi | tidak tercatat | B |
| 14 | Counter animasi (angka menghitung naik) | Scroll / load halaman | Tidak ada counter animasi yang diukur atau dikonfirmasi | tidak tercatat | X |
| 15 | Marquee / carousel / kata berputar | Scroll / load halaman | Tidak ada marquee, carousel, atau efek kata berputar yang diukur atau dikonfirmasi | tidak tercatat | X |
| 16 | Video autoplay / elemen `<video>` | Load halaman / klik play | Tidak ada elemen `<video>`, autoplay, tombol play, atau durasi video yang teramati di daftar elemen yang bisa diakses | tidak tercatat | X |

Documented: 5 movements. Not observed: 11 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://tessamercerworks.example — dicek terminal 27 Nov 2026, homepage 71.791 byte, CSS 1 file, total 211.753 karakter (main.css).
- Font: HelveticaNowDisplay + LocomotiveNew (custom). File woff2 di CSS: ../fonts/HelveticaNowDisplay-Regular.woff2, ../fonts/PPLocomotiveNew-Light.woff2.
- Warna token: #fff / #000 (tema hitam-putih; --color-bg #000000 / #FFFFFF); aksen #312DFB (biru), #DA382E (merah).
- Prompt box / elemen utama: tidak ada prompt box. H1 `<h1 class="c-heading -h1" data-allow-shuffle>`; --font-size-h1 4.6667rem (desktop) / 3.3333rem (≤1024px) / 2.4rem (≤699px). Preloader ada di HTML mentah (`<div class="c-preloader" id="preloader">` — logo + head + content); tidak ada durasi/transisi preloader di CSS — teks scramble di-drive JS.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Modal cookie consent | 0.35s | ease | main.css — --cc-modal-transition-duration: .35s (opacity/visibility/transform) |
  | Spinner upload file (.c-lisa_loading, lisaLoader) | 0.3s | linear infinite | main.css — BUKAN loader halaman |
  | Flash "All projects" (featuredProjectsAllFlash) | 2s | linear infinite | main.css |
  | Disclaimer flash/procedure (lisaDisclaimerFlash / lisaDisclaimerProcedure) | 500ms | linear infinite | main.css |
  | Spinner swiper preloader | 1s | linear infinite | main.css |
  | Spin | 1s | linear infinite | main.css |
  | Shake (filepond invalid) | 0.65s | linear both | main.css |
  | Fall (filepond) | 0.5s (+delay 0.125s) | linear both | main.css |
  | Loader halaman (layar hitam + teks scramble) | tidak tercatat | — | tidak ada durasi di CSS; di-drive JS |
  | Film hero, section reveal saat scroll, figur 404 berjalan | tidak tercatat | — | tidak ada durasi khusus di CSS; transisi umum tersering transform .3s cubic-bezier(0.215,0.61,0.355,1) |
- Layout & mobile: breakpoint 699 / 1024px (grid 4 kolom ≤699px, 12 kolom desktop; --grid-margin 1.3333rem); radius 50% (tersering), 10px; `prefers-reduced-motion` 5× di CSS.
- Yang BELUM TERAMATI: durasi loader halaman dan teks scramble-nya, film hero, section reveal saat scroll, dan figur 404 berjalan — tidak ada nilainya di CSS/HTML mentah.

## 9. FLOWS

- No form/cart/checkout flow on the main site: Contact has NO form (only email/phone/address).
- Navigation flow: header/footer → Work / Agency / Careers / Store (external) / Let's talk (Contact) / Blog.
- External store flow (bag/cart/checkout): not opened — not recorded; in the replica the "Buy now" buttons are labelled links only, with no checkout.
- Cookie flow: dialog appears → "Accept All" / "Accept Necessary" close the dialog (in the replica); "Let me choose" was not opened.

## 10. RESPONSIVE

- Desktop only was observed (viewport 1919×998 in the batch report; Tessa Mercer Works observation 07:20–07:31 UTC).
- Mobile/tablet layout and any responsive behaviour: not verified — not recorded. The replica uses a basic responsive layout (columns stack on narrow screens) as a build choice.
- French version ("Français"): not opened — not recorded.

## 11. WHAT DOES NOT EXIST

- No pricing page (/en/pricing = 404).
- No standalone About page (/about redirects to /agency).
- No Store page on the main site (/en/store = 404; the Store is an external site).
- No form on the Contact page.
- No newsletter form visible (only a folded "Newsletter ↓" button).
- No `<video>` element observed in the accessible element list.
- No service prices, project fees, or salaries on the main site.
- No marquee, carousel, counter animation, or rotating words confirmed.
- No pop-up or modal other than the cookie dialog.

## 12. WHAT IS STILL UNCERTAIN (anomalies & items to re-check)

- **ANOMALY — language redirect:** the English homepage redirects to /en (https://tessamercerworks.example → https://tessamercerworks.example).
- **ANOMALY — no pricing:** there is NO pricing page; /en/pricing = 404 ("Page Not Found" — "The page you are looking for could not be found.").
- **ANOMALY — /about redirect:** /about redirects to /agency.
- **ANOMALY — /en/store = 404:** the Store is an external site at https://tessamercerworks.example (11 products); /en/store on the main site is a 404.
- **ANOMALY — Contact has no form + empty white area:** Contact has NO form (only email/phone/address) + the contact text is in the page data but the screenshot shows an empty white area (only the header and the cookie dialog). Whether this is a loading/reveal issue is not verified.
- **ANOMALY — loader on every page:** full black screen "Tessa Mercer Works®" + scrambling/glitching text that turns into phrases ("Digital-First Design" etc.) — the homepage was still spinning at first reading, gone after waiting ~6 seconds; the exact duration is not recorded. On Careers and other pages it was still black after about 4–5 seconds.
- **ANOMALY — hero is a moving film:** red/blue face frames, pixel blocks over the eyes — replica as a labelled panel, not a video; no `<video>` element was observed.
- **ANOMALY — "Watch film" button [01:11] on Agency and the Panama trip film on Careers (not played).**
- **ANOMALY — 404 uses a white isometric grid visual + a walking figure.**
- **ANOMALY — store prices:** the site writes a literal currency code on its external store ("30 USD", "$30.00 USD") — in the build, store prices are written as "$30.00" only; DO NOT write the ISO code in build files.
- Observed statistics: 47 projects, 287 awards, 28 team members; Awwwards "7 Agency of the Year", "79 Site of the Day".
- Not verified: mobile layout; French version; the "Watch film" videos and the Lightship "Next" control; the "Newsletter ↓" and "Cookie preferences" controls; individual job detail pages, individual blog article pages, and the other 46 case-study pages; external links "Tessa Mercer Works Scroll", "Annual trips", "Dynasty"; Privacy page contents; store product, bag/cart, and checkout pages; exact loader, hero film, and animation durations; the full Agency manifesto text; team member and founder names; the other 4 "Articles" titles in Extras; the full 47-project list; the Aug 2023 and Jan 2023 blog article titles; the other 7 dossiers.

---

# BUILD INSTRUCTIONS (from the v2 replica guide)

Rebuild Tessa Mercer Works (https://tessamercerworks.example) 1:1 from this specification only. Copy text verbatim. Do not paraphrase, do not fix typos, do not change numbers, prices, or dates. Do not add any section, page, text, button, form, pop-up, cookie banner, newsletter, badge, eyebrow label, marquee, or decoration that is not in this specification. Do not change interaction models. Do not freeze transient scramble/glitch animation as final text — the loader text must end as readable text. Photos are replaced with labelled placeholder panels; films are labelled panels with a play button, duration, and an honest note — never a `<video>` tag. Prices use "$" only; never write the ISO currency code in build files. The replica is for study and design reference only.
