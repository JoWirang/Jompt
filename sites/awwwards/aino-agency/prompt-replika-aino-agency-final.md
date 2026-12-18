# FINAL PROMPT — REPLICA 1:1 monolithatelier.example

- **Website URL:** https://monolithatelier.example
- **SITE TYPE:** Scandinavian design/technology agency (agency portfolio — work gallery, case study, services, about, arcade games, journal, careers)
- **Observation date:** 26 Nov 2026 (live visual observation by Agot, 05:48–06:07 +03, batch 4 of the 2145-template project, site #18)
- **Single source of truth:** `~/workspace/replika-website-270/inspeksi-visual-batch4-2026-11-26.md`, section "## 18. monolithatelier.example" and "Catatan penutup"
- **Note:** all hex values below are **visual estimates**, not values from the stylesheet.

---

## ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyse and rebuild a website so it matches the original exactly 1:1.

## GOAL

Rebuild the website monolithatelier.example (https://monolithatelier.example) so it is EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

## GROUND RULES

1. The audit prompt is NOT the replica prompt. Do not stop at evaluation. Your job is to RECORD FACTS and then REBUILD from those records.
2. Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is finished and the specification is written.
3. Do not assume the shape of the site. Follow what EXISTS on the site — this agency site has no conventional headline, sections, or pricing on its homepage.
4. What is copied is the DESIGN + CONTENT of the site itself (text, numbers, images, structure), for learning and design reference only, not to be published as another commercial product.

---

## PHASE 0 — SITE TYPE & SITEMAP

- **Site type:** Scandinavian design/technology agency portfolio.
- **Multi-page site.** Pages: Homepage (/), Work (/work), case study Nudie Jeans (/work/nudie-jeans), Services (/services), About (/about), Play (/play), Journal (/journal), Careers (/careers). SETTINGS and CONTACT are slide-in panels from the nav, not separate pages.
- **Dynamic content:** a live clock in the footer ticking every second; a continuously morphing ASCII sculpture on the homepage; slow-loading large images.
- **Video/audio/map/3D/embed:** NO video anywhere. The motion is ASCII/canvas animation, not video. Play contains ASCII keyboard arcade games.
- **Dark/light mode:** a SETTINGS panel offers MOOD "DARK" / "LIGHT" (LIGHT selected) and IMG "IMAGE" (selected) / "TEXT" / "PIXEL". Whether the choices actually change the display was not verified.

---

## PHASE 1 — OBSERVATION (facts recorded, verbatim)

### Loader
- NO loader with text, percent, logo, or progress bar was visible on the first load or on either reload. The ASCII hero appeared directly.
- On reload there was only a brief transitional frame — once a mostly empty grey screen with a dashed line, once only a dashed ASCII shape with no nav — lasting at most a few seconds; no loader duration could be measured because there was no loader to measure.

### Header / navigation
- Fixed top nav: "Monolith Atelier" (logo, top left), "WORK", "SERVICES", "ABOUT", "PLAY" (centre), "SETTINGS" (button) and "CONTACT" (right).

### Homepage
- NO conventional written headline, section, or price — one continuously morphing ASCII-art sculpture on a pale grey background, filling the viewport.
- The sculpture takes different shapes at different scroll positions — a wide vase/hourglass shape, a thin vertical column, and a rotating double-helix ribbon — so its exact subject is unlabelled and cannot be stated definitively.
- At one point, after clicking the work, it changed into a giant ASCII wordmark reading "Monolith Atelier".
- Scrolling down ~16 screens and pressing End never reached any further section or footer; the page stayed on the ASCII animation throughout. No homepage footer was observed. The only CTA is the nav items.

### Video / cookie banner / pop-up / form
- NO video was observed on any page visited — no autoplay, player controls, or duration. The motion is ASCII/canvas-style animation, not video.
- NO cookie banner, consent pop-up, or form was visible on any page. No consent button was clicked and no form was filled.
- Two slide-in panels were opened from the nav and closed without changes:
  - SETTINGS — "SETTINGS", "MOOD", "DARK", "LIGHT" (selected), "IMG", "IMAGE" (selected), "TEXT", "PIXEL", "CLOSE" (while open, the hero behind appeared as a halftone-dot image).
  - CONTACT — "CONTACT", "Let's build something great.", "NEW BUSINESS", "Julie Nord", "hello@monolithatelier.example", buttons "OPEN GMAIL", "COPY EMAIL", "BOOK AN INTRO", "FOLLOW", "INSTAGRAM", "LINKEDIN", "GBG", "VIKTORIAGATAN 2A", "411 25", "GOTHENBURG, SWEDEN", "OSL", "STORGATA 36D", "0182", "OSLO, NORWAY". Contact is by email/buttons only — no contact form.

### Animation / motion
- The homepage ASCII sculpture morphs continuously and changes shape with scrolling; a click produced the "Monolith Atelier" wordmark once.
- Nav labels and list rows show a brief character-scramble effect (example: "SERVICES" was briefly scrambled in the page data); the text ends as normal readable text.
- The footer carries a live clock ticking every second, e.g. "THURSDAY 05:54:05", then "THURSDAY 05:56:39".
- Large images load slowly: the WORK grid thumbnails and the Nudie Jeans hero were empty pale grey for several seconds before the photo appeared.
- No animation duration could be measured — recorded as "tidak tercatat".

### Other pages
- WORK — /work ("PROJECTS", "GRID"/"LIST"): GRID shows 17 linked projects (A001 Nudie Jeans … A027 Hunkydory); LIST shows 41 rows, 001–041, 2019–2026, e.g. "001 NUDIE JEANS 2025", "003 AXEL ARIGATO 2026", "041 ACOS 2018" — black rows are links, grey rows are plain text. The grid thumbnails were never seen in a screenshot during the session (empty grey area), although LIST rendered clearly.
- Case study Nudie Jeans — /work/nudie-jeans: "A001", "Nudie Jeans", "Solutions", "E-commerce, Digital Design, Centra", "2025", "nudiejeans.com", six photos (denim jacket close-up; site screenshot shows "NEW ARRIVALS"), headings "More than Jeans", "Digital pioneers", "Bridging online and physical", "The fit guide", "How it's built" (tech list: "Platform Centra, headless", "CMS Storyblok", "Frontend Next.js, React", "Markets 54 countries, 11 currencies"), award "Silver," / "European Design Awards 2026", CTA "Let's talk" / "Start a conversation".
- SERVICES — /services: "A design agency that can build things, and a tech partner that cares about taste. We align brand, experience, and agentic engineering so the creative idea survives contact with real commerce." Three columns "E-COMMERCE STOREFRONTS" ("CENTRA", "SHOPIFY"), "DESIGN STUDIO", "INTELLIGENCE LAYER"; "EXPLORE OUR WORK" (Nudie Jeans, Samsøe Samsøe, Emma S, Beyond Medals); 21 "CAPABILITIES" from "Creative Direction" to "CRO+SEO"; link "FIND OUT MORE"; CTA "JOIN US IN BUILDING THE FUTURE OF DIGITAL COMMERCE." / "START A PROJECT".
- ABOUT — /about: "Scandinavian design and technology agency committed to innovation and collaboration. For over fifteen years, Monolith Atelier has helped brands find their inner voice and stay relevant in a sloppy digital world ruled by sameness." Values "TURNING SHOPPING INTO BRAND EXPERIENCE", "CREATIVE MEETS COMMERCIAL", "PEOPLE BEFORE PRODUCTS", "EMBRACE SIMPLICITY"; facts "FOUNDED 2011", "EMPLOYEES 11", Gothenburg + Oslo offices.
- PLAY — /play: "PLAY", ASCII arcade games "TEXTRIS", "SNEKST", "PAKKU", "ARROWS TO SELECT / ENTER TO PLAY", "HIGHSCORES" (TEXTRIS top "1. VDA 174244") and "GRAND CHAMPIONS" ("1. SAL 338022").
- JOURNAL — /journal: "JOURNAL", "Thinking on commerce, engineering, and the work we do.", 33 dated entries, newest "2026-10-25 Is frontend a solved problem?" (design).
- CAREERS — /careers: "Come work with us", speculative applications to "hello@monolithatelier.example", perks including "Hybrid remote", "6 weeks paid vacation", "Laptop", "Paid phone", "Noise cancelling headphones", "Great health insurance", "Pension package"; no specific open roles listed.
- Footer (seen on all inner pages, not on the homepage): giant wordmark "monolithatelier.example", "GBG/OSL", live clock, "NEW BUSINESS", "hello@monolithatelier.example", "JOURNAL", "CAREERS", "LINKEDIN", "INSTAGRAM".
- NO Monolith Atelier price or currency anywhere on the site; the only price seen is inside a client screenshot — "Barney Worker Jacket Black 1800 SEK" — a client product price, NOT an Monolith Atelier price.
- Observed quirk: clicking some links (Nudie Jeans, JOURNAL, CAREERS) changed the URL but left the previous page's content showing until the page was reloaded, after which the correct page rendered.

### NOT verified
- Whether the homepage has any footer at all (never reached visually despite ~16 screens of scrolling and End; the footer exists in inner-page data only).
- Whether the giant ASCII "Monolith Atelier" reveal is triggered by click or scroll position (seen once, after a click, not re-verified).
- The exact identity of the ASCII sculpture.
- The WORK grid thumbnails (not seen in screenshots in this session, although listed in page data).
- Whether the PLAY games are actually playable (not played — keyboard only, not tried).
- Any loader duration (there is no loader to measure); and any video, cookie, or form behaviour beyond the pages visited.

---

## PHASE 2 — SPECIFICATION

### 1. IDENTITAS
- Name: monolithatelier.example (Monolith Atelier). URL: https://monolithatelier.example Type: Scandinavian design/technology agency portfolio. Observation date: 26 Nov 2026.

### 2. PETA SITUS
Multi-page site. Homepage (/), Work (/work), case study Nudie Jeans (/work/nudie-jeans), Services (/services), About (/about), Play (/play), Journal (/journal), Careers (/careers). SETTINGS and CONTACT are slide-in panels, not pages. No login/paywall pages observed.

### 3. PALET WARNA (perkiraan visual)
- Pale grey #E8E8E6 — homepage background and loading image areas.
- White / off-white #F4F4F2 — inner-page background (estimate).
- Black #111111 — main text, link list rows.
- Medium grey #8A8A86 — secondary text, plain-text list rows.
- Dark grey #555555 — darker secondary text (estimate).

### 4. TIPOGRAFI
- Display: grotesque sans for nav labels, page titles, and the footer wordmark "monolithatelier.example" (regular/medium weight, as observed).
- Body: regular sans for paragraphs and list rows.
- Mono: monospace for the homepage ASCII sculpture, PLAY arcade games, and the live footer clock.
- Capitalised nav and titles; ASCII sculpture uses dense text characters forming a three-dimensional shape.
- Alignment: top nav; page titles left-aligned (as observed); footer wordmark spans the page width.
- Weight: regular/medium for main text; do NOT use extra-bold.

### 5. LAYOUT UMUM
- Full-width; the homepage is one full viewport of the ASCII sculpture, with no sections below it observed.
- Fixed top nav on all pages: logo left, menu centre, SETTINGS and CONTACT buttons right.
- Inner pages use a content container with standard side padding; a large footer below inner pages.
- Corner radius: 0 / near 0 (as observed); no shadows observed.

### 6. URUTAN SECTION PER HALAMAN
- Homepage (/): 1. Fixed top nav ("Monolith Atelier", "WORK", "SERVICES", "ABOUT", "PLAY", "SETTINGS", "CONTACT"). 2. Hero: continuously morphing ASCII-art sculpture filling the viewport on a pale grey background — NO written headline, section, price, or footer observed. 3. Slide-in SETTINGS and CONTACT panels (opened from the nav).
- Work (/work): "PROJECTS", "GRID"/"LIST" switch; GRID: 17 linked projects (A001 Nudie Jeans … A027 Hunkydory); LIST: 41 rows, 001–041, 2019–2026; inner-page footer.
- Case study Nudie Jeans (/work/nudie-jeans): "A001", "Nudie Jeans", "Solutions", "E-commerce, Digital Design, Centra", "2025", "nudiejeans.com"; six photos; "More than Jeans", "Digital pioneers", "Bridging online and physical", "The fit guide", "How it's built"; award "Silver," / "European Design Awards 2026"; CTA "Let's talk" / "Start a conversation"; inner-page footer.
- Services (/services): opening statement (verbatim in Phase 1); three columns "E-COMMERCE STOREFRONTS", "DESIGN STUDIO", "INTELLIGENCE LAYER"; "EXPLORE OUR WORK" (Nudie Jeans, Samsøe Samsøe, Emma S, Beyond Medals); 21 "CAPABILITIES"; link "FIND OUT MORE"; CTA "JOIN US IN BUILDING THE FUTURE OF DIGITAL COMMERCE." / "START A PROJECT"; inner-page footer.
- About (/about): opening statement (verbatim in Phase 1); values "TURNING SHOPPING INTO BRAND EXPERIENCE", "CREATIVE MEETS COMMERCIAL", "PEOPLE BEFORE PRODUCTS", "EMBRACE SIMPLICITY"; facts "FOUNDED 2011", "EMPLOYEES 11", Gothenburg + Oslo offices; inner-page footer.
- Play (/play): "PLAY", ASCII arcade games "TEXTRIS", "SNEKST", "PAKKU"; "ARROWS TO SELECT / ENTER TO PLAY"; "HIGHSCORES" and "GRAND CHAMPIONS"; inner-page footer.
- Journal (/journal): "JOURNAL", "Thinking on commerce, engineering, and the work we do.", 33 dated entries; inner-page footer.
- Careers (/careers): "Come work with us", speculative applications to "hello@monolithatelier.example", perks (see Phase 1); inner-page footer.

### 7. PER SECTION
- Homepage hero: NO written headline, section, or price. One ASCII-art sculpture morphing continuously on a pale grey background, filling the viewport. Shapes observed: wide vase/hourglass shape, thin vertical column, rotating double-helix ribbon. Once, after clicking the work, it became a giant ASCII wordmark reading "Monolith Atelier". Scrolling ~16 screens and pressing End never reached any further section or footer. NO homepage footer observed; the only CTA is the nav items.
- Nav + panels: as listed in Phase 1 (SETTINGS panel with "SETTINGS", "MOOD", "DARK", "LIGHT" (selected), "IMG", "IMAGE" (selected), "TEXT", "PIXEL", "CLOSE"; while open, the hero behind appears as a halftone-dot image. CONTACT panel with "CONTACT", "Let's build something great.", "NEW BUSINESS", "Julie Nord", "hello@monolithatelier.example", buttons "OPEN GMAIL", "COPY EMAIL", "BOOK AN INTRO", "FOLLOW", "INSTAGRAM", "LINKEDIN", "GBG", "VIKTORIAGATAN 2A", "411 25", "GOTHENBURG, SWEDEN", "OSL", "STORGATA 36D", "0182", "OSLO, NORWAY"). Contact by email/buttons only — no form.
- Work: GRID 17 linked projects, from "A001 Nudie Jeans" to "A027 Hunkydory"; project names in between were NOT recorded in the inspection report — only the endpoints are verified. LIST 41 rows, 001–041, 2019–2026; verified examples "001 NUDIE JEANS 2025", "003 AXEL ARIGATO 2026", "041 ACOS 2018"; black rows are links, grey rows are plain text; other row contents were NOT recorded. Grid thumbnails were never seen in screenshots (empty grey area), although LIST rendered clearly.
- Nudie Jeans case study, Services, About, Play, Journal, Careers, inner-page footer, pricing, and loader: exactly as recorded in Phase 1. The 21 CAPABILITIES list is NOT fully recorded — only "Creative Direction" (first) and "CRO+SEO" (last) are verified. The 32 Journal entries other than the newest were NOT recorded. Highscore entries other than "1. VDA 174244" (TEXTRIS) and "1. SAL 338022" (GRAND CHAMPIONS) were NOT recorded.
- Pricing: NO Monolith Atelier price or currency anywhere. The only price seen is inside a client screenshot — "Barney Worker Jacket Black 1800 SEK" — a client product price, NOT an Monolith Atelier price.

### 8. KOMPONEN & INTERAKSI
- Homepage ASCII sculpture: morphs continuously; changes shape with scrolling; once became the giant ASCII wordmark "Monolith Atelier" after a click (trigger unverified — see §8A).
- Slide-in panels: SETTINGS and CONTACT open from the nav and close without changes; while SETTINGS is open, the hero behind appears as a halftone-dot image.
- Scramble effect: nav labels and list rows show a brief character-scramble effect (example "SERVICES" was briefly scrambled); the text ends as normal readable text.
- Live footer clock: ticks every second.
- Slow-loading large images: WORK grid thumbnails and the Nudie Jeans hero were empty pale grey for several seconds before the photo appeared.
- Work GRID/LIST: "GRID"/"LIST" switch; black LIST rows are links, grey rows are plain text.
- PLAY games: game list + highscores shown; playability not verified.
- Video: NO video on any page — the motion is ASCII/canvas animation, not video.
- Cookie banner / pop-up / form: NO cookie banner, consent pop-up, or form on any page.
- Link quirk: clicking some links (Nudie Jeans, JOURNAL, CAREERS) changed the URL but left the previous page's content showing until the page was reloaded, after which the correct page rendered.

### §8A — Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Patung ASCII homepage morphing terus-menerus | Otomatis, terus-menerus | Bentuk ASCII berubah-ubah tanpa henti di latar abu-abu pucat, mengisi viewport | tidak tercatat | V |
| 2 | Bentuk patung berubah dengan scroll (vas/jam pasir lebar, kolom vertikal tipis, pita double-helix berputar) | Scroll | Di posisi scroll berbeda patung mengambil bentuk berbeda: vas/jam pasir lebar, kolom vertikal tipis, pita double-helix yang berputar | tidak tercatat | V |
| 3 | Reveal wordmark ASCII raksasa "Monolith Atelier" | Tidak terverifikasi (terlihat sekali, setelah klik karya itu) | Patung berubah menjadi wordmark ASCII raksasa bertuliskan "Monolith Atelier"; apakah dipicu klik atau posisi scroll tidak terverifikasi | tidak tercatat | B |
| 4 | Efek scramble karakter singkat pada label nav dan baris daftar | Load halaman / masuk view (contoh "SERVICES" sempat ter-scramble) | Karakter ter-scramble singkat lalu kembali menjadi teks normal yang bisa dibaca | tidak tercatat | V |
| 5 | Jam live footer berdetik tiap detik | Otomatis, tiap detik | Jam footer berdetik tiap detik, contoh "THURSDAY 05:54:05", lalu "THURSDAY 05:56:39" | tidak tercatat | V |
| 6 | Frame transisional singkat saat reload | Reload halaman | Sekali layar abu-abu yang sebagian besar kosong dengan garis putus-putus, sekali hanya bentuk ASCII putus-putus tanpa nav; berlangsung paling lama beberapa detik | tidak tercatat | V |
| 7 | Gambar besar load lambat (thumbnail grid WORK dan hero Nudie Jeans kosong abu-abu pucat sebelum foto muncul) | Load halaman | Area gambar kosong abu-abu pucat selama beberapa detik sebelum foto muncul | tidak tercatat | V |
| 8 | Panel SETTINGS slide-in | Klik tombol "SETTINGS" di nav | Panel slide-in terbuka dengan "SETTINGS", "MOOD", "DARK", "LIGHT" (terpilih), "IMG", "IMAGE" (terpilih), "TEXT", "PIXEL", "CLOSE"; ditutup tanpa perubahan | tidak tercatat | V |
| 9 | Panel CONTACT slide-in | Klik "CONTACT" di nav | Panel slide-in terbuka dengan "CONTACT", "Let's build something great.", "NEW BUSINESS", "Julie Nord", "hello@monolithatelier.example", tombol "OPEN GMAIL", "COPY EMAIL", "BOOK AN INTRO", "FOLLOW", "INSTAGRAM", "LINKEDIN", "GBG", "VIKTORIAGATAN 2A", "411 25", "GOTHENBURG, SWEDEN", "OSL", "STORGATA 36D", "0182", "OSLO, NORWAY"; ditutup tanpa perubahan | tidak tercatat | V |
| 10 | Hero di belakang panel SETTINGS tampil sebagai gambar halftone-dot | Panel SETTINGS terbuka | Hero ASCII di belakang panel tampil sebagai gambar halftone-dot selama panel terbuka | tidak tercatat | V |
| 11 | Thumbnail grid WORK tampil dengan foto | Load halaman /work | Thumbnail grid tidak pernah terlihat di screenshot selama sesi observasi (area abu-abu kosong), walau LIST render jelas | tidak tercatat | X |
| 12 | Loader berteks / persen / logo / progress bar | Load halaman | Tidak ada loader dengan teks, persen, logo, atau progress bar di load pertama maupun kedua reload; hero ASCII muncul langsung | tidak tercatat | X |
| 13 | Video autoplay / player / kontrol / durasi | — | Tidak ada video yang teramati di halaman mana pun; gerakannya animasi ASCII/canvas, bukan video | tidak tercatat | X |
| 14 | Cookie banner / pop-up consent muncul | — | Tidak ada cookie banner, pop-up consent, dan form yang terlihat di halaman mana pun | tidak tercatat | X |
| 15 | Game PLAY benar-benar bisa dimainkan (TEXTRIS, SNEKST, PAKKU) | Keyboard ("ARROWS TO SELECT / ENTER TO PLAY") | Tidak dimainkan saat observasi — keyboard saja, tidak dicoba; apakah game benar-benar bisa dimainkan tidak terverifikasi | tidak tercatat | B |
| 16 | Hover state (semua elemen) | Hover | Tidak dites / tidak tercatat saat observasi | tidak tercatat | B |
| 17 | Footer homepage tercapai saat scroll | Scroll ~16 layar + End | Tidak pernah tercapai secara visual meski ~16 layar scroll dan End; apakah homepage punya footer sama sekali tidak terverifikasi | tidak tercatat | B |
| 18 | Perubahan tampilan dari pilihan SETTINGS (DARK, TEXT, PIXEL) diterapkan | Klik pilihan di panel SETTINGS | Panel dibuka dan ditutup tanpa perubahan; efek penerapan pilihan DARK / TEXT / PIXEL tidak terverifikasi | tidak tercatat | B |

Terdokumentasi: 9 gerakan. Belum teramati: 9 gerakan/elemen.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://monolithatelier.example — dicek terminal 27 Nov 2026, homepage 24.363 byte, CSS 2 file, total 60.652 karakter. File CSS: `DjaBXRDm.css` (52.838 byte, CSS utama) dan `CjqTykxV.css` (7.820 byte), keduanya di `/assets/`. Homepage kecil karena situs ini SPA (konten di-render JS).
- Font: "abc" (`1wkj7SUF.woff2`, weight 100–800), "abcplus" (`CkjEfUvf.woff2`, weight 100–800), "mono" (`DGuULq6Q.woff2`, weight 400). Semua `font-display: swap`.
- Warna token: `#fff`, `#000`, `#333`, `#222`, `#d66262`, `#f5f5f0`, `#181818`.
- Prompt box / elemen utama: tidak ada form prompt di situs ini. Tidak ada inline `style="...transition..."` di HTML mentah (0 ditemukan).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Reveal fade (`[data-reveal=fade]`) | 400ms | tidak tercatat (tanpa easing eksplisit) | DjaBXRDm.css |
  | Reveal slide-up (`[data-reveal=slide-up]`, translateY 20px → 0) | 600ms (opacity + transform) | tidak tercatat | DjaBXRDm.css |
  | Kedip nav aktif / baris list aktif (animasi `blinker`) | 160ms, infinite | linear | DjaBXRDm.css |
  | Kedip (`.blink`) | 400ms, infinite | linear | DjaBXRDm.css |
  | Kedip cepat (`.blink-fast`) | 200ms, infinite | linear | DjaBXRDm.css |
  | Dot status agen (`.agent-status`, animasi `agent-pulse`) | 2s, infinite | ease-in-out | DjaBXRDm.css |
  | Transition umum (background/color/filter/opacity) | 100–600ms (paling sering 150–200ms) | ease-out (5x, tersering), ease-in-out (1x) | DjaBXRDm.css |
  | Keyframes | `blinker`, `agent-pulse` | — | DjaBXRDm.css |
- Layout & mobile: bukan Tailwind (tidak ada class `max-w-[...]` / `grid-cols-...` di HTML). Breakpoint utama: `max-width: 768px` (28 aturan), `800px`, `380px`; `min-width: 769px`. Container max-width yang muncul: 1400px. H1 ADA di HTML mentah (1): `<h1 class="mega stagger">A design and technology agency in Scandinavia. We design and build online stores for fashion and lifestyle brands.</h1>` — class `.mega`: font abcplus, weight 720, `font-size: calc(var(--font-size) * 3)` (desktop) / `* 2.2` (mobile), line-height `calc(var(--line) * 2.4)` / `* 1.8`; nilai dasar `--font-size` tidak tercatat di sini. Font-size tersering di CSS: 11px (4x); ukuran lain tersebar. Radius tersering: 4px (6x), 8px (5x), 50% (3x). `prefers-color-scheme: dark` ada (1 aturan); `prefers-reduced-motion` tidak ada di CSS ini.
- Yang BELUM TERAMATI: durasi morphing patung ASCII, perubahan bentuk saat scroll, reveal wordmark "Monolith Atelier", efek scramble, jam live, frame transisional reload, dan slide-in panel SETTINGS/CONTACT TIDAK ada di CSS (morphing/scramble digerakkan canvas/JS) — tetap `tidak tercatat` di §8A; reveal `.4s`/`.6s` di atas adalah mekanisme `[data-reveal]` umum, tidak dipetakan ke baris §8A spesifik mana pun. Tidak ada class container/grid yang bisa dibaca untuk mobile (HP/tablet/desktop tidak tercatat dari class).

### 9. ALUR
- Navigation: click a nav item → the corresponding page (WORK, SERVICES, ABOUT, PLAY; JOURNAL and CAREERS from the inner-page footer).
- SETTINGS panel: click "SETTINGS" → slide-in panel opens → choose an option / click "CLOSE" → panel closes without any verified change.
- CONTACT panel: click "CONTACT" → slide-in panel opens → click "OPEN GMAIL" / "COPY EMAIL" / "BOOK AN INTRO" or a social link → panel closes. Contact by email/buttons only — no form.
- Work: "GRID"/"LIST" switches the project listing; clicking a project (e.g. Nudie Jeans) → case study.
- Play: "ARROWS TO SELECT / ENTER TO PLAY" (playability not verified).
- Careers: speculative applications by email to "hello@monolithatelier.example" (no form).
- Quirk: clicking some links (Nudie Jeans, JOURNAL, CAREERS) changed the URL but the previous page's content stayed showing until reload.

### 10. RESPONSIF
- Not verified: tablet/mobile layout not observed; mobile menu not opened.
- Desktop: as described above.

### 11. YANG TIDAK ADA
- No written headline, section, price, or footer on the homepage.
- No loader with text/percent/logo/progress bar.
- No video on any page.
- No cookie banner, consent pop-up, or form on any page.
- No Monolith Atelier price or currency anywhere.
- No specific open roles in Careers.
- No homepage footer observed.

### 12. YANG BELUM PASTI
- Whether the homepage has any footer at all (never reached visually despite ~16 screens of scrolling and End; the footer exists in inner-page data only).
- Whether the giant ASCII "Monolith Atelier" reveal is triggered by click or scroll position (seen once, after a click, not re-verified).
- The exact identity of the ASCII sculpture — its subject is unlabelled and cannot be stated definitively.
- The WORK grid thumbnails (not seen in screenshots in this session, although listed in page data).
- Whether the PLAY games are actually playable (not played — keyboard only, not tried).
- Any loader duration (there is no loader to measure); all animation durations are "tidak tercatat".
- GRID project names between A001 Nudie Jeans and A027 Hunkydory; LIST row contents other than the recorded examples; the full list of 21 CAPABILITIES; titles/dates of the 32 Journal entries other than the newest.
- Any video, cookie, or form behaviour beyond the pages visited.
- The effect of applying SETTINGS choices (DARK / TEXT / PIXEL) and hover states.
- The link quirk where the URL changes but the old content stays showing until reload (observed; cause not recorded).

---

## PHASE 3 — BUILD 1:1 (from the specification only)

Build the site ONLY from the Phase 2 specification. Do not open the original site again to "add more" beyond the specification.
- This is a MULTI-PAGE site: build each main page per the sitemap, with working navigation between pages. Do NOT turn a multi-page site into one page, or vice versa.
- Dynamic content (live clock): build with the values observed at observation time, and note in the verification report that the values are a snapshot at observation time, not live — except the clock, which ticks live as observed.
- Copyrighted photos: where they cannot be reused, describe them and use the closest substitute, then record it as a difference in the verification report.
- Free choice of technology (HTML + CSS + JS; any framework).

### Most important rules
- COPY TEXT VERBATIM. Do not paraphrase, summarise, or change capitalisation or punctuation. Text that is all capitals in the original stays all capitals.
- DO NOT FIX ORIGINAL TYPOS/SPELLING. If the original writes "vertival", write "vertival".
- DO NOT CHANGE NUMBERS, PRICES, DATES. "224→340" must not become "224→360".
- DO NOT ADD ANYTHING: no extra section, page, text, button, form, pop-up, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or other decoration that is not in the specification.
- DO NOT CHANGE THE INTERACTION MODEL. If the original shows all rows at once, do not make an accordion. If the original is scroll-pinned, do not make a click carousel. If the original is a small chip, do not make a slanted stamp. If the original is pagination, do not make infinite scroll.
- DO NOT CHANGE THE PAGE ARCHITECTURE. One page stays one page; many pages stay many pages.
- DO NOT MOVE ELEMENTS. A date that belongs to a section stays in that section, not in the footer.
- DO NOT CHANGE FONT WEIGHT. If the original is medium, do not make it extra-bold — too-heavy fonts break words and change the layout.
- DO NOT FREEZE TRANSIENT ANIMATIONS. Scramble/glitch text must end as normal readable text, matching the final state on the original site.
- DO NOT SWAP PHOTOS CARELESSLY. Describe the original photo in as much detail as possible; if a substitute must be used, record it as a difference in the verification report.
- DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. Your job is to copy, not to redesign.
- If a detail is uncertain, choose the version closest to the original, DO NOT INVENT, and write it in the NOT-YET-CERTAIN section.

---

## PHASE 4 — VERIFY (compare replica vs original)

Open the replica and the original side by side. For a multi-page site, verify page by page. Scroll both from top to bottom, section by section.
Write a difference report in this format per item:
- No. | Page | Section | What is on the original site | What is in the replica | Fix required | Priority (Critical/High/Medium/Low)

Order fixes from most damaging to similarity:
1. Wrong architecture (one page vs many pages), typography & word breaking, wrong interaction model (carousel vs scroll-pinned, accordion vs show-all, pagination vs infinite scroll).
2. Missing elements (photo, preloader, paragraph, meta row, page) and invented elements that must be removed.
3. Paraphrased text, "fixed" typos, changed numbers, wrong singular/plural spelling.
4. Small details: spacing, punctuation, date position, link styling, accent colour used excessively.

The verification report is written separately from the specification, so the specification stays clean as the build reference.

---

## HONEST LIMITS (write these in the verification report if they occur)
- Content behind login/paywall cannot be fully replicated — only its outward appearance.
- Live data (prices, stock, feeds) can only be a snapshot at observation time.
- Copyrighted photos cannot be copied raw for commercial use — this replica is for learning.
- Mobile/tablet behaviour that was not observed is written as "unverified", not guessed.
