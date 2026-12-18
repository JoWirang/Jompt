# Final Prompt — Replica of Adcker (https://adcker.com/)

- Site URL: https://adcker.com/
- SITE TYPE: Company profile / landing page — social media agency for beauty, fashion, and wellness brands (multi-page site)
- Observation date: 26 Nov 2026
- hex values are visual estimates

Sole source of truth: the live visual inspection report in `~/workspace/replika-website-270/inspeksi-visual-batch5-2026-11-26.md`, section "## 22. Adcker" and the closing notes. Text fetch is only a supplement; if it conflicts, the inspection report wins. Anything unverified is written honestly as unverified / not recorded. Do not invent facts that are not in the report.

## Role

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyse and rebuild a website so it matches the original exactly 1:1.

## Goal

Rebuild the Adcker website (https://adcker.com/) so it is EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "fixing" anything.

## Rules

- The audit prompt is NOT the replica prompt. Record facts, then rebuild from those notes.
- Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
- Copy text VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is all capitals in the original stays all capitals.
- Do NOT fix original typos or spelling.
- Do NOT change numbers, prices, or dates.
- Do NOT add anything: no extra section, page, text, button, form, popup, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration that is not in the specification.
- Do NOT change the interaction model. If the original shows all rows at once, do not make an accordion. If the original is scroll-pinned, do not make a click carousel.
- Do NOT change the page architecture. A multi-page site stays multi-page (here: one main page plus inner pages as sections/anchors in a single build).
- Do NOT move elements. A date that belongs to a section stays in that section, not in the footer.
- Do NOT change font weight. Medium stays medium — a font that is too heavy breaks words and changes the layout.
- Do NOT freeze transient animations. Scramble/glitch text must end as readable normal text, matching the final state on the original site.
- Do NOT swap photos carelessly. Describe the original photo in as much detail as possible; if a substitute must be used, record it as a difference in the verification report.
- Do NOT "beautify" or "improve" the design. The job is to imitate, not to redesign.
- If a detail is uncertain, pick the version closest to the original, do NOT invent, and write it under UNCERTAIN.

## 1. IDENTITY

- Site name: Adcker
- URL: https://adcker.com/
- SITE TYPE: Company profile / landing page — social media agency for beauty, fashion, and wellness brands
- Observation date: 26 Nov 2026
- Language: English (every page visited is in English)
- No price or currency is shown anywhere on the homepage or on any page visited; there is no shop.

## 2. SITE MAP

- This is a MULTI-PAGE site.
- Main pages to replicate: homepage + Services + Our Work + About + TOTY project detail.
- Pages / URLs:
  - `/` — homepage
  - `/services/` — Services ("WHAT WE DO")
  - `/our-work/` — Our Work ("THIS IS OUR WORK")
  - `/about/` — About ("WE ARE ADCKER")
  - `/work/toty/` — TOTY project detail
  - Contact is NOT a separate page: the menu "CONTACT" points to `/about/#contact`, which scrolls to the footer contact area.
- All pages are reached through the top nav ("adcker" / "Menu"), the menu overlay, the footer, and links inside the pages.
- No page sits behind a login / paywall.

## 3. COLOUR PALETTE

hex values are visual estimates.

| Colour | Estimated hex | Used for |
|---|---|---|
| Light grey / off-white | #EDEAE3 | Loader screen (full screen) and main site background |
| Black | #111111 | Main text, loader asterisk, full-screen menu overlay |
| White | #FFFFFF | Text on the black menu overlay |
| Grey text | #6B6B6B | Secondary text (estimate) |

- No bright accent colour was verified as a dominant accent.
- Exact values from the stylesheet were not verified; all hex values above are visual estimates.

## 4. TYPOGRAPHY

- Display font: grotesque sans-serif, uppercase for large headlines — medium weight (observed), not extra-bold.
- Body font: sans-serif, regular, for paragraphs and service descriptions.
- Label font: small capitals / wide tracking for labels such as "Our Services", "Featured Projects", "Brands we've worked with".
- Hero headline: "THE ART * ( ) OF HACKING" — capital letters mixed with an asterisk and large brackets as a visual element.
- Alignment: left-aligned for most text; hero headline left-aligned.
- Relative sizes: hero headline very large; section titles large; body text medium; labels small.
- Exact pixel sizes and line-height were not recorded.

## 5. GENERAL LAYOUT

- Full-bleed with side padding; content left-aligned.
- Top nav is a single row: "adcker" top left, "Menu" top right.
- Large gaps between sections; sections are separated by empty space, not by a thick recorded rule.
- Corner radius: no radius recorded (elements appear sharp-cornered).
- Shadows: no shadow recorded.
- Exact maximum width, side padding, and spacing between sections were not recorded.

## 6. SECTION ORDER PER PAGE

### Homepage (`/`)

1. Top nav: "adcker" (top left), "Menu" (top right)
2. Hero: "THE ART * ( ) OF HACKING" + "Showreel" beside the brackets + "We're built for" (the word "SOCIAL" is revealed on scroll) + small hero photo that grows to full-screen on scroll
3. "LET'S MAKE SOME NOISE" — "Our Services" — "FOR BEAUTY FASHION & WELLNESS BRANDS" + "( image ) Click me" + list of 5 numbered services
4. "Featured Projects" — TOTY, Pacifica Beauty, Pixi Beauty, Isabella Ladera + "See all our work →"
5. "Brands we've worked with" — numbered carousel "1 / 8" to "8 / 8"
6. "WHAT OUR CLIENTS SAY" — testimonial by Sari, TOTY
7. Closing CTA: "We don't just do social media, we master it. …" + "Don't be shy, contact us now" / "Don't be shy, contact us now →"
8. Footer: "( Menu ) Index / Services / Our Work / About", "( Reach out ) Email / Instagram", "© 2025", "By ( Emele Collab )"

### Services (`/services/`)

1. Heading "WHAT WE DO", "In 2025", "* ( ) Showreel"
2. "Our Services" + five numbered services with short descriptions
3. Closing "We don't just do social media, we master it." + the same CTA/footer as the homepage

### Our Work (`/our-work/`)

1. "THIS IS OUR * ( ) WORK", "Where we shine", "Projects"
2. "We craft and deliver top-tier social media solutions for visionary brands."
3. Four projects: TOTY, Pixi Beauty, Pacifica Beauty, Isabella Ladera
4. Same CTA/footer as the homepage

### About (`/about/`)

1. "WE ARE * ( ) ADCKER"
2. "Our story is built on a deep understanding of beauty, fashion, and wellness."
3. "The team", "The minds behind the magic" — Ana Haack — Founder; Gabriela Osuna; Laisha Elkadi; Valentina Castaño
4. Same CTA/footer as the homepage; contact area at `#contact`

### TOTY project detail (`/work/toty/`)

1. "TOTY's 360° social media engine, from strategy to execution, their right hand for building brand identity and digital presence across Instagram, TikTok, Facebook, UGC, paid media, and beyond."
2. Section "OUR ROLE"
3. Section "THE WORK AND" — "Full management of Instagram, TikTok, and Facebook with 25+ posts and 150+ stories monthly."; "Produced 8+ UGC and 20+ in-house TikTok videos monthly."
4. Section "OUTCOME" — "Consistent, data-driven execution drove 1.5% avg. monthly IG growth, 10% TikTok growth, and a 0.8% boost in engagement…"
5. "Gallery ( 01 )" to "( 09 )"
6. "Other projects you might be interested in" — Pixi Beauty, Pacifica Beauty, Isabella Ladera

## 7. PER SECTION

### 7.1 Loader (all pages)

- PRESENT on every page load and navigation, not only the first one.
- Full light-grey/off-white screen.
- Black asterisk in the centre and large brackets "* ( [small photo] )" with a percent on the right, e.g. "0%", "46%", "93%", "100%".
- NO "adcker" wordmark or other text is shown in the loader.
- The small photo inside the brackets varies (a couple, a woman in a striped shirt).
- Observed durations: first load about 90 seconds (0% → 01% → 05% → 46% → loaded); later re-navigation loaded in ~20–30 seconds; the second reload reached 100% within seconds.
- HONEST ANOMALY: one reload attempt timed out with ERR_TIMED_OUT and had to be re-navigated, so load time appears to depend on network/cache, not fixed.
- HONEST ANOMALY (loader duration): the real duration varies a lot between visits. The replica uses a much shorter, reasonable loader duration (about 2–3 seconds), NOT a 90-second loader. The exact real duration is unverified.

### 7.2 Top nav (all pages)

- "adcker" (top left) and "Menu" (top right) only.
- No other nav links, CTA button, search field, or cart/account icon in the top nav.

### 7.3 Menu overlay

- Black full-screen overlay.
- Contents: "INDEX — Home", "SERVICES — What we do", "OUR WORK — Projects", "ABOUT — Who we are", "CONTACT — Get in touch", plus "* ( ) Showreel", "( Email )" and "( Instagram )".
- How the overlay is closed was not recorded in detail in the report.

### 7.4 Homepage hero

- Headline, verbatim: "THE ART * ( ) OF HACKING" with "Showreel" beside the brackets.
- Below it: "We're built for" (the word "SOCIAL" is revealed on scroll).
- On scroll, the small hero photo grows to a full-screen image.
- HONEST ANOMALY: the hero "Showreel" media is NOT confirmed to be a video or a photo. The hero "Showreel" element is a still photo inside the brackets that grows to full screen on scroll; clicking the photo or the word "Showreel" does not open a player, modal, or new page and shows no play/pause controls, timeline, or duration, and no audio was heard. Whether the enlarged hero media is a video or a still image could not be verified from what was visible. The replica shows it as an image (labelled placeholder) with this honest note.

### 7.5 Homepage services

- "LET'S MAKE SOME NOISE" — "Our Services" — "FOR BEAUTY FASHION & WELLNESS BRANDS" with "( image ) Click me".
- HONEST ANOMALY: the "( image ) Click me" pill was NOT clicked during observation, so its function is unverified. The replica shows the pill as-is, with no invented function.
- Services listed as:
  - "01 Social Media Management"
  - "02 Content Creation"
  - "03 Paid Media & Ads"
  - "04 UGC"
  - "05 Brand Design & Development"
- Service descriptions on the Services page (`/services/`), recorded verbatim:
  - 01: "We handle the full social ecosystem — strategy, content, posting, and community — so your brand shows up consistently and converts followers into loyal customers."
  - 04 UGC: "Real content from real people. We connect your brand with creators who produce scroll-stopping, authentic content your audience actually trusts."
  - 05: "From logos to full visual identities, we design brands that stand out, feel premium, and stay unforgettable."
  - The descriptions of services 02 and 03 were not recorded word for word in the report — they are not invented in the replica.

### 7.6 Homepage Featured Projects

- "Featured Projects" — "TOTY", "Pacifica Beauty", "Pixi Beauty", "Isabella Ladera", with "See all our work →".
- Project order on the homepage as recorded above; order on the Our Work page: TOTY, Pixi Beauty, Pacifica Beauty, Isabella Ladera.

### 7.7 Brands we've worked with

- "Brands we've worked with" — numbered carousel "1 / 8" to "8 / 8" (logos are images; brand names are not readable as text).
- HONEST ANOMALY: the 8 brand names in the carousel could not be read (logos are images, not text). The replica shows 8 numbered placeholder slides ("Brand 1" to "Brand 8") with an honest note that the brand names are unverified.

### 7.8 Testimonial

- "WHAT OUR CLIENTS SAY" — testimonial: "They've become an extension of our team, bringing fresh ideas and flawless execution every time." by "Sari, TOTY" (role shown as "Marketing Director" in the page text).

### 7.9 Closing CTA + footer

- Closing CTA: "We don't just do social media, we master it. From scroll-stopping content to high-impact designs that drive real results, we make brands impossible to ignore. Let's create something unforgettable." and "Don't be shy, contact us now" / "Don't be shy, contact us now →".
- Footer: "( Menu ) Index / Services / Our Work / About", "( Reach out ) Email / Instagram", "© 2025" and "By ( Emele Collab )".
- Contact is only via email/Instagram: the "Email" link is mailto:ana@adcker.com and "Instagram" is https://www.instagram.com/adcker_/ (verified from the link targets).
- The destination of the "By ( Emele Collab )" link was not recorded.

### 7.10 About — team

- "WE ARE * ( ) ADCKER", "Our story is built on a deep understanding of beauty, fashion, and wellness.", "The team", "The minds behind the magic".
- Team members: "Ana Haack — Founder", "Gabriela Osuna", "Laisha Elkadi", "Valentina Castaño".
- HONEST ANOMALY: the roles of the three team members other than Ana Haack are unverified. The replica shows their names with no invented roles.

### 7.11 TOTY project detail

- "TOTY's 360° social media engine, from strategy to execution, their right hand for building brand identity and digital presence across Instagram, TikTok, Facebook, UGC, paid media, and beyond."
- Section "OUR ROLE" — its content was not recorded word for word in the report.
- Section "THE WORK AND": "Full management of Instagram, TikTok, and Facebook with 25+ posts and 150+ stories monthly."; "Produced 8+ UGC and 20+ in-house TikTok videos monthly."
- Section "OUTCOME": "Consistent, data-driven execution drove 1.5% avg. monthly IG growth, 10% TikTok growth, and a 0.8% boost in engagement…"
- "Gallery ( 01 )" to "( 09 )" — the content of each gallery image was not recorded; only the numbering.
- "Other projects you might be interested in" — Pixi Beauty, Pacifica Beauty, Isabella Ladera.

## 8. COMPONENTS & INTERACTIONS

- The loader appears on every page load and navigation (not only the first load).
- Top nav / page links: clicking "Menu" opens the black full-screen overlay; menu links go to the pages (INDEX — Home, SERVICES — What we do, OUR WORK — Projects, ABOUT — Who we are, CONTACT — Get in touch → /about/#contact).
- Headline letters slide/reveal on page entry (e.g. "THIS IS OUR WORK", "WE ARE ADCKER").
- The hero image scales up to full screen on scroll.
- Sections reveal on scroll.
- On Our Work, hovering/scrolling the project list shows a large preview photo for the highlighted project (TOTY, then Pixi Beauty).
- The brands section is a numbered carousel ("1 / 8" … "8 / 8").
- No animation duration was recorded — "tidak tercatat" for durations, because none could be measured from the screen.
- No video was confirmed; no cookie banner, pop-up, modal, or form.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Persen loader menghitung naik | Load halaman / navigasi | Angka persen di kanan kurung loader menghitung naik, contoh "0%", "46%", "93%", "100%" | tidak tercatat | V |
| 2 | Asterisk hitam + kurung "( foto )" di loader | Load halaman / navigasi | Layar penuh abu-abu muda menampilkan asterisk hitam di tengah dan kurung besar "* ( [foto kecil] )" | tidak tercatat | V |
| 3 | Foto kecil di kurung loader berganti | Load halaman yang berbeda | Foto kecil di dalam kurung bervariasi antar load (sepasang kekasih, wanita berbaju garis) | tidak tercatat | V |
| 4 | Loader tampil di setiap load dan navigasi | Load halaman / navigasi antar halaman | Loader muncul bukan hanya di load pertama, tetapi di setiap load halaman dan navigasi | tidak tercatat | V |
| 5 | Loader hilang, homepage tampil | Persen mencapai 100% | Loader tertutup dan konten halaman tampil | tidak tercatat | V |
| 6 | Huruf headline slide/reveal saat masuk halaman | Masuk halaman | Huruf headline slide/reveal saat masuk halaman (contoh "THIS IS OUR WORK", "WE ARE ADCKER") | tidak tercatat | V |
| 7 | Kata "SOCIAL" terungkap saat scroll | Scroll di hero | Kata "SOCIAL" setelah "We're built for" terungkap saat scroll | tidak tercatat | V |
| 8 | Foto hero kecil membesar ke full-screen saat scroll | Scroll di hero | Foto hero kecil membesar ke gambar full-screen saat scroll | tidak tercatat | V |
| 9 | Section reveal saat scroll | Scroll, saat masuk viewport | Section muncul saat di-scroll ke viewport | tidak tercatat | V |
| 10 | Menu overlay hitam full-screen terbuka | Klik "Menu" | Menu membuka sebagai overlay hitam full-screen | 1000ms, ease-custom-less (transition-all pada link menu di dalam overlay; delay stagger 0,067–0,333s; durasi overlay sendiri tidak tercatat) | V |
| 11 | Foto preview besar proyek yang di-highlight di Our Work | Hover/scroll daftar proyek | Hover/scroll daftar proyek menampilkan foto preview besar untuk proyek yang di-highlight (TOTY, lalu Pixi Beauty) | tidak tercatat | V |
| 12 | Carousel brands bernomor maju | Navigasi carousel | Carousel "Brands we've worked with" bernomor maju ("1 / 8" sampai "8 / 8") | tidak tercatat | V |
| 13 | Tautan Email | Klik "Email" | Tautan mailto:ana@adcker.com (terverifikasi dari target tautan) | tidak tercatat | V |
| 14 | Tautan Instagram | Klik "Instagram" | Tautan https://www.instagram.com/adcker_/ (terverifikasi dari target tautan) | tidak tercatat | V |
| 15 | Tautan "See all our work →" menuju Our Work | Klik "See all our work →" | Tautan dari Featured Projects menuju halaman Our Work | tidak tercatat | V |
| 16 | Fungsi pill "( image ) Click me" | Klik pill "Click me" | Pill tidak diklik selama observasi; fungsinya tidak terverifikasi | tidak tercatat | B |
| 17 | Peran tiga anggota tim selain Ana Haack | Tampil di halaman About | Nama Gabriela Osuna, Laisha Elkadi, Valentina Castaño tampil tanpa peran; peran mereka tidak terverifikasi | tidak tercatat | B |
| 18 | Deskripsi layanan 02 Content Creation dan 03 Paid Media & Ads | Tampil di halaman Services | Deskripsi kedua layanan ini tidak tercatat kata per kata di laporan | tidak tercatat | B |
| 19 | Isi section "OUR ROLE" halaman TOTY | Tampil di /work/toty/ | Judul section tercatat, isinya tidak tercatat kata per kata di laporan | tidak tercatat | B |
| 20 | Cara menutup menu overlay | Di dalam menu overlay | Cara menutup overlay (tombol close) tidak tercatat rinci di laporan | tidak tercatat | B |
| 21 | Isi Gallery TOTY (02)–(09) | Tampil di /work/toty/ | Hanya penomoran "Gallery ( 01 )" sampai "( 09 )" yang tercatat; isi tiap gambar tidak tercatat | tidak tercatat | B |
| 22 | Tujuan tautan "By ( Emele Collab )" | Klik "By ( Emele Collab )" di footer | Tujuan tautan tidak tercatat | tidak tercatat | B |
| 23 | Efek hover umum | Hover elemen lain | Efek hover di luar preview proyek Our Work tidak dites selama observasi | tidak tercatat | B |
| 24 | Layout / transisi mobile dan tablet | Ukuran layar kecil | Layout mobile/tablet tidak terverifikasi | tidak tercatat | B |
| 25 | Media hero "Showreel" video atau foto | Tampil di hero | Tidak ada kontrol, durasi, atau audio yang teramati; apakah media itu video atau foto tidak terverifikasi | tidak tercatat | B |
| 26 | Video terkonfirmasi / player / kontrol play / durasi / audio | — | Tidak ada video yang terkonfirmasi di situs: klik foto maupun kata "Showreel" tidak membuka player, modal, atau halaman baru | tidak tercatat | X |
| 27 | Cookie banner / pop-up / modal / form | — | Tidak ada cookie banner, pop-up, modal, dan form (kontak, newsletter, atau lainnya) di halaman mana pun yang dikunjungi | tidak tercatat | X |
| 28 | Harga / mata uang | — | Tidak ada harga atau mata uang yang ditampilkan di mana pun | tidak tercatat | X |
| 29 | Wordmark "adcker" di loader | — | Tidak ada wordmark "adcker" atau teks lain yang ditampilkan di loader | tidak tercatat | X |
| 30 | Halaman Contact terpisah | — | Contact bukan halaman terpisah; menu "CONTACT" mengarah ke /about/#contact | tidak tercatat | X |
| 31 | Tombol Add to Cart / Buy / checkout | — | Tidak ada tombol beli atau checkout di situs (bukan toko) | tidak tercatat | X |

Ringkasan §8A: 15 V (terverifikasi) / 10 B (belum teramati / tidak terverifikasi) / 6 X (tidak ada di situs). Total 31 baris.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://adcker.com/ — dicek terminal 27 Nov 2026, homepage 59.401 byte, CSS 1 file, total 0 karakter (file CSS gagal didownload).
- Font: tidak tercatat (tidak ada @font-face / file woff2 / Google Fonts di HTML mentah; class font-ks, font-nhm, font-psl, font-psr terlihat, definisinya ada di file CSS yang gagal didownload)
- Warna token: tidak tercatat (file CSS gagal didownload)
- Prompt box / elemen utama: tidak ada prompt box; elemen utama terukur dari class + inline style di HTML mentah (lihat tabel durasi)
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Link menu di dalam overlay (class js-menu-links, translate-y-[102%] → is-visible:translate-y-0) | 1000ms | ease-custom-less (nilai cubic-bezier tidak ada di HTML mentah) | class + inline style HTML |
  | Delay stagger link menu | 0,067–0,333 dtk (0.0667s / 0.1333s / 0.2s / 0.2667s / 0.3333s) | — (hanya delay, tanpa durasi/easing di inline style) | inline style HTML |
  | Label "Showreel" (group-hover shift, desktop) | 700ms | ease-custom-less | class HTML |
  | Semua gerakan lain (loader, headline reveal, hero scale, section reveal, carousel) | tidak tercatat | tidak tercatat | durasi tidak ada di HTML mentah; file CSS gagal didownload |
- Layout & mobile: grid grid-cols-12 / grid-cols-5 / md:grid-cols-4; max-w 100vw / 85vw / 75vw terlihat di HTML; container persis tidak tercatat
- Yang BELUM TERAMATI: file CSS https://adcker.com/wp-content/cache/autoptimize/css/autoptimize_264680bec9a1201605b2c9b23256b85e.css gagal didownload 2x (HTTP 000, server tidak merespons — 1x percobaan + 1x retry, sesuai panduan); H1 "THE ART … OF HACKING" dan kata "SOCIAL" tidak ada di HTML mentah (di-render JS); nama font persis, warna token, breakpoint, radius, dan ukuran teks tidak tercatat; pemindaian duration-* hanya dari 1 unduhan homepage yang berhasil (percobaan unduh ulang untuk pemindaian lengkap gagal, server tidak merespons). Catatan HTML: elemen <video> autoplay muted loop playsinline dengan sumber .mp4 terlihat di HTML mentah (media hero/showreel) — nama file tidak dicatat.

## 9. FLOWS

- Entry: page load → loader asterisk + "( foto )" + percent counting up → 100% → homepage appears.
- Navigation: click "Menu" → black full-screen overlay → click a menu item → loader appears again → target page appears.
- Page navigation: homepage → Services (`/services/`) → Our Work (`/our-work/`) → About (`/about/`) → TOTY detail (`/work/toty/`).
- Contact: click "CONTACT" in the menu → `/about/#contact` → scrolls to the footer contact area; contact only via Email (mailto:ana@adcker.com) and Instagram (https://www.instagram.com/adcker_/).
- Our Work: hover/scroll the project list → large preview photo of the highlighted project appears (TOTY, then Pixi Beauty).
- Brands: numbered carousel "1 / 8" to "8 / 8".
- No purchase flow, form, checkout, or sign-up.

## 10. RESPONSIVE

- Observation was done on desktop (cloud browser).
- Mobile/tablet layout: unverified during observation — not guessed.
- No responsive behaviour was recorded.

## 11. WHAT DOES NOT EXIST

- No price or currency anywhere; no shop, cart, or checkout.
- No confirmed video (no player, play/pause controls, timeline, or duration).
- No cookie banner, pop-up, modal, or form (contact, newsletter, or other) on any page visited.
- No "adcker" wordmark in the loader.
- No separate Contact page.
- No Add to Cart / Buy button.

## 12. UNCERTAIN

- The exact loader duration (varies a lot between visits: about 90 seconds on first load, ~20–30 seconds on re-navigation, seconds on the second reload; one reload ERR_TIMED_OUT).
- Whether the hero/showreel media is a video or a photo (no controls, duration, or audio observed).
- The eight brand names in the "Brands we've worked with" carousel (logos are images, not text).
- The roles of the three team members other than Ana Haack (Founder).
- What the "( image ) Click me" pill does (not clicked).
- The descriptions of services 02 Content Creation and 03 Paid Media & Ads (not recorded word for word).
- The content of the "OUR ROLE" section on the TOTY page.
- The content of each TOTY Gallery image (02)–(09); only the numbering was recorded.
- How the menu overlay is closed and the destination of the "By ( Emele Collab )" link.
- General hover effects and mobile/tablet layout.
- The content of any page beyond what is listed above.

## BUILD

Build the site ONLY from this specification. Do not open the original site again to "add more" beyond the specification.

- One main page plus inner pages as sections/anchors in a single build (`index.html` + `style.css` + `script.js`).
- JavaScript must be external (`src="script.js"`); no inline `<script>` in `index.html`.
- No preview images are generated for this replica.
- Photos/copyrighted images: describe them and use the closest substitute, then record it as a difference in the verification report.
- Dynamic content: build with the data observed at observation time and note in the verification report that the values are a snapshot at observation time, not live.
- The loader in the replica uses a much shorter, reasonable duration (~2–3 seconds) with an honest note that the real duration varies and is unverified — do NOT build a 90-second loader.
- The hero "Showreel" media is shown as an image placeholder with an honest note that video-vs-photo is unverified.
- The 8 brand carousel slides are numbered placeholders with an honest note that the brand names are unreadable.
- The three team members other than Ana Haack are shown by name only, with no invented roles.
- The "( image ) Click me" pill is shown with no invented function.

## VERIFY

Open the replica and the original site side by side. For multi-page sites, verify page by page. Scroll both from top to bottom, section by section. Write a difference report in this format per item:

- No. | Page | Section | What is on the original site | What is in the replica | Fix needed | Priority (Critical/High/Medium/Low)

Order fixes from most damaging to likeness:
1. Wrong architecture (one page vs many pages), typography & word breaking, wrong interaction model (carousel vs scroll-pinned, accordion vs show-all, pagination vs infinite scroll).
2. Missing elements (photo, preloader, paragraph, meta row, page) and invented elements that must be removed.
3. Paraphrased text, "fixed" typos, changed numbers, wrong singular/plural spelling.
4. Small details: spacing, punctuation, date position, link styling, accent colour used excessively.

The verification report is written separately from the specification, so the specification stays clean as the build reference.

## HONEST LIMITS (write these in the verification report if they occur)

- Content behind login/paywall cannot be fully replicated — only its outside appearance.
- Live data (prices, stock, feeds) can only be a snapshot at observation time.
- Copyrighted photos cannot be copied raw for commercial use — this replica is for learning.
- Unobserved mobile/tablet behaviour is written as "unverified", not guessed.
