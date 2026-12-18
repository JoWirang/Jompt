# Final Replica Prompt — Sable & Co Plus (1:1)

- **Site URL:** https://sablecoplus.example (root redirects to https://sablecoplus.example)
- **Site name:** Sable & Co Plus
- **Site type:** Portfolio / company profile of a design & production studio (Montréal, Canada), English/French site
- **Observation date:** Thursday, 26 November 2026, 13:02–13:07 +03 (live visual desktop observation, 1919×998)
- **Observation source:** `~/workspace/replika-website-270/inspeksi-visual-batch29-2026-11-26.md`, section "Sable & Co Plus"
- **Note:** hex values below are visual estimates from screenshots, not values from the original stylesheet.

## ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyze and rebuild a website exactly 1:1.

## GOAL

Rebuild Sable & Co Plus (https://sablecoplus.example) EXACTLY 1:1 — appearance, text, numbers, colors, layout, components, animations, and behavior — without adding, changing, or "fixing" anything.

## HARD RULES

- COPY TEXT VERBATIM. Do not paraphrase, summarize, or change capitalization or punctuation. Text that is all-caps in the original stays all-caps.
- DO NOT FIX ORIGINAL TYPOS OR SPELLING. Reproduce discrepancies as-is — the footer says "©2024" while the menu says "© 2026"; keep both exactly.
- DO NOT CHANGE NUMBERS, PRICES, OR DATES. Budget bands are written exactly as "10K - 25K", "25K - 60K", "60K - 100K", "100K - 200K", "More than 200K" — with NO currency symbol or code ($, €, CAD). There is no "USD" anywhere in the build.
- DO NOT ADD ANYTHING: no extra sections, pages, text, buttons, forms, popups, cookie banners, newsletters, badges, eyebrow labels, marquees, arrow icons, or decoration not in this specification.
- DO NOT CHANGE THE INTERACTION MODEL. The hero image strip is an auto-rotating carousel with no visible controls — do not add arrows or play/pause buttons. The fullscreen menu content comes from the DOM (it was never opened live) — build it as an openable/closable fullscreen menu with exactly that content.
- DO NOT CHANGE THE PAGE ARCHITECTURE. This is a multi-page site: Home, About, Let's Talk, and a site 404 page.
- DO NOT MOVE ELEMENTS. A date or meta line that belongs to one section stays in that section.
- DO NOT FREEZE TRANSIENT ANIMATIONS. The live clock must tick in real time; the loader must fade into the page.
- PHOTOS: original photos are replaced with labeled CSS blocks (no original photos). Note this honestly in the diff report.
- If a detail is uncertain, choose the version closest to the original, DO NOT INVENT, and record it under "NOT YET CERTAIN".

## §1 IDENTITY

- **Name:** Sable & Co Plus
- **URL:** https://sablecoplus.example → redirects to https://sablecoplus.example
- **Site type:** Portfolio of a graphic design and production studio (Montréal, Canada), English/French.
- **Observation date:** Thursday, 26 November 2026, 13:02–13:07 +03.
- **Character:** White-dominant background, large black stencil display typography, a live circular clock in the hero, a full-width auto-rotating image strip, a project list with category filters, an About page with a persistent oversized black stencil/bracket graphic, a black-background Let's Talk page with a form.
- **Absent:** service prices, plans, billing toggle, free trial, sign-in, cart/checkout, blog, pricing page, separate contact page, separate careers page.

## §2 SITEMAP

A MULTI-PAGE site. Pages observed live and replicated:

| Page | Original URL | Replica file | Reached from |
|---|---|---|---|
| Home | https://sablecoplus.example | `index.html` | Root URL (redirect) |
| About | https://sablecoplus.example | `about.html` | "About us" link (homepage teaser), "ABOUT" (menu/footer) |
| Let's Talk | https://sablecoplus.example | `let-s-talk.html` | "Let's work together" (homepage), "LET'S TALK" (menu/footer) |
| Page Not Found | (site 404) | `not-found.html` | Non-existent URLs, e.g. /pricing, /blog, /contact, /careers |

Category pages whose URLs were verified ONLY from link targets, NOT opened, and NOT replicated as pages (links in the build point to `not-found.html`):

- Identity — https://sablecoplus.example
- Advertising — https://sablecoplus.example
- Multimedia — https://sablecoplus.example
- CGI + Motion — https://sablecoplus.example

URLs that return the site 404 (browser title "Sable & Co Plus", H1 "PAGE NOT FOUND!", text "THE PAGE YOU ARE LOOKING FOR COULD NOT BE FOUND."), with no redirect: /pricing and /en/pricing, /blog and /en/blog, /contact and /en/contact, /careers and /en/careers.

The French version ("Français" link in the menu) was not clicked and is not replicated. Individual project pages were not opened and are not replicated.

## §3 COLOR PALETTE

All hex values are VISUAL ESTIMATES from screenshots.

| Color | Estimated hex | Used for |
|---|---|---|
| White | #FFFFFF | Homepage, About, loader, and 404 page backgrounds |
| Black | #111111 / #000000 | Main text, stencil H1, About stencil graphic, hamburger |
| Deep black | #000000 | Let's Talk page background, white stencil text on it |
| White (text on black) | #FFFFFF | "LET'S TALK" heading, form labels on the Let's Talk page |
| Faint grey | #999999 (estimate) | "Loading..." text in the middle of the loader |
| Image colors | varied | Labeled replacement blocks for project images (green/gold fabric, cat calendar, blue stage, silver texture, red 3D shape on About) — original photos replaced with labeled CSS blocks |

No dominant accent color besides black/white; project images are the only source of color.

## §4 TYPOGRAPHY

- **Display font:** large black stencil typography, all caps — used for H1 "DESIGN, PRODUCTION & CRAFTSMANSHIP", the "LET'S TALK" heading, the About headline "EVERYTHING CAN BECOME UNIQUE GIVEN ENOUGH LOVE", "ART X ENERGY = MOVEMENT", and H1 "PAGE NOT FOUND!". Weight: bold (observed). Stencil letterforms with characteristic cut gaps.
- **Body font:** regular grotesque sans-serif — used for paragraphs, service descriptions, project text, footer, and form labels.
- **Label/navigation font:** all-caps sans-serif — used for menu items ("IDENTITY 77", "ABOUT", "LET'S TALK"), project filters, and social links.
- **Alignment:** hero H1 left-aligned (observed); section text left-aligned; Let's Talk heading left-aligned.
- **Relative sizes:** hero H1 very large (several lines); section H2 ("Contact us") large; body text regular size; footer/menu text small.
- **Line-height:** not recorded (not measured).

## §5 GENERAL LAYOUT

- Full-bleed: full-width hero image strip; text content uses wide side padding (observed on a 1919×998 desktop screenshot).
- Header: one row — "Sable & Co Plus" top left, circular hamburger "Toggle menu" top right. No recorded change on scroll.
- Spacing between sections: large, with generous white space.
- Dividers: no prominent divider lines recorded.
- Corner radius: 0 (sharp, square) on most elements; the hamburger button is circular.
- Shadows: none recorded.

## §6 SECTION ORDER PER PAGE

### Homepage (https://sablecoplus.example)
1. Loader (white "Loading..." screen, then the page)
2. Header (closed state): "Sable & Co Plus" + hamburger "Toggle menu"
3. Hero: live circular clock + H1 "DESIGN, PRODUCTION & CRAFTSMANSHIP"
4. Full-width image strip (auto-rotating carousel)
5. "SERVICES" — 4 numbered services 01–04
6. "Contact us" (H2) + text + "Let's work together" link
7. "All Projects (115)" + category filters + 25 listed projects
8. About teaser + statistics + "About us" link
9. Footer

### About (https://sablecoplus.example)
1. Loader (white "Loading..." screen)
2. Header (same as homepage)
3. Persistent oversized black stencil/bracket graphic ("Sable & Co Plus" in the middle + small tilted project image in the middle)
4. Headline "EVERYTHING CAN BECOME UNIQUE GIVEN ENOUGH LOVE" (twice)
5. Intro (summarized in the observation)
6. "↓ Holistic approach ↓" + text
7. Service list (11 services)
8. Clients "45+"
9. Team (only Jean-Sébastien Sable & Co Plus) + "Apply here"
10. "Join our team"
11. Awards
12. Closing "ART X ENERGY = MOVEMENT"
13. Footer

### Let's Talk (https://sablecoplus.example)
1. Brief all-black screen (before render), then the black-background page
2. Header (same as homepage; also shows "hello@sablecoplus.example ↗︎")
3. White stencil heading "LET'S TALK"
4. Form (7 fields + "SEND" button)
5. Footer (black background)

### Page Not Found (site 404)
1. Loader (white "Loading..." screen)
2. Header (same as homepage)
3. H1 "PAGE NOT FOUND!" + text "THE PAGE YOU ARE LOOKING FOR COULD NOT BE FOUND."
4. Footer

## §7 PER SECTION

### Homepage — Header (closed state)
- Top left: "Sable & Co Plus".
- Top right: circular hamburger labeled "Toggle menu".
- The fullscreen menu was NEVER opened during observation; its content is known from the DOM (see below).

### Homepage — Fullscreen menu (content from the DOM; menu never opened)
Menu content, in DOM order:
- "Français"
- "© 2026"
- "IDENTITY 77"
- "ADVERTISING 9"
- "MULTIMEDIA 25"
- "CGI + MOTION 12"
- "ABOUT"
- "LET'S TALK"
- "Instagram", "Behance", "Vimeo", "LinkedIn", "Facebook"
- "Sable & Co Plus 773 rue Rachel E Montréal, Canada ↗︎"
- "+1 514 889 1853 ↗︎"

### Homepage — Hero
- Live circular clock with the letters "Sable & Co Plus" around the dial; numbers 5–60 on the dial; hands showing about 1:05–1:07 at observation time.
- H1, exactly: "DESIGN, PRODUCTION & CRAFTSMANSHIP" (large black stencil typography).
- NO hero subtext.
- NO hero button.

### Homepage — Full-width image strip (below the H1)
- The image changed between consecutive observations: green/gold fabric, cat calendar, blue stage, silver texture (one change also showed a beige manuscript).
- An auto-rotating hero image strip/carousel, with no visible play/pause control or arrows.
- Rotation interval not recorded.

### Homepage — SERVICES
Section title: "SERVICES". Four services, text truncated with "…" exactly as observed (do not complete it):

- "01 BRAND IDENTITY" — "We build identities that connect brands with people…"
- "02 ADVERTISING" — "We create ideas that push the boundaries of advertising"
- "03 MULTIMEDIA" — "We design immersive experiences that captivate and inspire"
- "04 CGI + MOTION" — "We create computer-generated imagery that brings brands to life"

### Homepage — Contact us
- H2: "Contact us"
- Text: "We leverage the power of culture to create unique and meaningful experiences for brands and their audience."
- Link: "Let's work together" → /en/let-s-talk.

### Homepage — All Projects (115)
- Title: "All Projects (115)".
- Filters: "IDENTITY 77", "ADVERTISING 9", "MULTIMEDIA 25", "CGI + MOTION 12".
- 25 projects listed on the homepage, ALL of them (format "Title – Client Category"):
  1. "MUSE – AURA Multimédia"
  2. "La semaine japonaise – YATAI Identity"
  3. "Le Printemps du MAC – MAC Multimedia"
  4. "Ciel – Hologramme CGI + Motion"
  5. "Aire commune – Aire commune Identity"
  6. "The Clock – Sable & Co Plus CGI + Motion"
  7. "The Advertising & Design Club of Canada – ADCC Identity"
  8. "Sublime – Centre Phi Multimedia"
  9. "Catlendar – Sable & Co Plus Identity"
  10. "Tennis Québec – Tennis Québec Identity"
  11. "TUX – TUX Identity"
  12. "DANS LES MÉDIAS – Festival du nouveau cinéma Identity"
  13. "HOMY – HOMY Studio Identity"
  14. "Age of Union – Age of Union Identity"
  15. "Ic3y Mag – Ic3y Mag Identity"
  16. "La Semaine Japon – YATAI Identity"
  17. "The Locomotive – Locomotive Identity"
  18. "Maché Shoni – Maché Shoni Identity"
  19. "La Semaine Japon 2024 – YATAI Identity"
  20. "Printemps Numérique – Printemps Numérique Identity"
  21. "Tennis Québec – Tennis Québec Identity"
  22. "Moog Audio – Moog Audio Identity"
  23. "Soubois – Soubois Identity"
  24. "Red Bull Music Academy – Red Bull Music Academy Identity"
  25. "MutekMX – MUTEK Identity"
- 115 projects in total; only 25 are recorded — the other 90 projects are not recorded.

### Homepage — About teaser
- Text, exactly: "Sable & Co Plus, Montreal based, is a graphic design and production company that designs and creates immersive experiences for brands and their audience. We are passionate about what we do, and we believe that design can change the world."
- Statistics: "Est. 2014", "45+", "115 Projects", "20 Awards".
- Link: "About us".

### Homepage — Footer
Footer content, in order:
- "Sable & Co Plus"
- "©2024"
- "IDENTITY 77", "ADVERTISING 9", "MULTIMEDIA 25", "CGI + MOTION 12"
- "ABOUT", "LET'S TALK"
- "Instagram", "Behance", "Vimeo", "LinkedIn", "Facebook"
- "Sable & Co Plus 773 rue Rachel E Montréal, Canada ↗︎"
- "+1 514 889 1853 ↗︎"
- NOTE: the footer says "©2024" while the menu says "© 2026" — replicate as-is, do not "fix" it.
- NO email address in the homepage footer; the studio email hello@sablecoplus.example appears on the Let's Talk page.

### About — Headline & intro
- Headline (appears twice): "EVERYTHING CAN BECOME UNIQUE GIVEN ENOUGH LOVE".
- Intro: summarized in the observation — design and emotional experiences bring people closer and help brands reach their full potential. The full verbatim intro text was not recorded.
- "↓ Holistic approach ↓" — "We move brands beyond the boundaries of modern communication…"
- Persistent oversized black stencil/bracket graphic with "Sable & Co Plus" in the middle and a small tilted project image (red 3D shape) in the middle, still visible while scrolling (a scroll-driven hero graphic, not a loader).

### About — Services
Service list, exactly: "Creative Direction, Artistic Direction, Visual Identity, Branding, Graphic Design, Print, Scenography, Installation, Signage, Video Content, Web Design".

### About — Clients
- "45+", including: "45 Degrees, 4U2C, Age of Union, Ballets Jazz de Montréal, C2 Montréal, Cirque du Soleil, Kia, Moment Factory, MUTEK, Shopify, Red Bull Music Academy".

### About — Team
- Only one person listed: "Jean-Sébastien Sable & Co Plus — Creative Director, Founder".
- "Apply here" → mailto:hello@sablecoplus.example.

### About — Join our team
- Text: "We are always looking for talented people to join our team. If you are interested in working with us, please send us your portfolio and resume."
- "Apply here ↗︎" → mailto:hello@sablecoplus.example.
- NO job list and NO salary anywhere.

### About — Awards
- "ADCC Awards 2025 5 prizes – Gold, Silver, Bronze – Tennis Québec, MAPP_MTL, Ic3y Mag"
- "Applied Arts Awards 2025 10 prizes"
- "IDEA Awards 2024 Gold for Locomotive – Manifesto"
- "IDEA Awards 2023 14 prizes – 8 Silver"

### About — Closing
- "ART X ENERGY = MOVEMENT".

### Let's Talk — Header & heading
- Black page background.
- The header also shows "hello@sablecoplus.example ↗︎".
- White stencil heading: "LET'S TALK".

### Let's Talk — Form (NOT filled in, NOT submitted during observation)
Fields/labels, exactly, in order:
1. "My name is*" — placeholder "Name"
2. "I work for*" — placeholder "Company"
3. "I would like my project to be completed for the" — date, placeholder "mm/dd/yyyy"
4. "My budget is approximately around" — dropdown "Choose a ball park": "10K - 25K", "25K - 60K", "60K - 100K", "100K - 200K", "More than 200K"
5. "Please Contact me at*" — placeholder "hello@sablecoplus.example"
6. "I have contacted other agencies" — placeholder "Yes or no?": "Yes", "No", "I don't want to answer"
7. "I'm looking for a partner to assist me with*" — large textbox, placeholder "Describe your project"
- Button: "SEND".
- Hidden success text on the page (from the DOM): "Thank you! Thank you for contacting us! We'll get back to you as soon as possible, please check your mailbox for a confirmation of your request."
- The error string "contact.generic_error" exists in the DOM — documented here, not shown in the build.
- The only money figures observed anywhere on the site are the budget bands above, with NO currency symbol or code — write them exactly as "10K - 25K" etc., do not add $, €, or CAD.

### Page Not Found (site 404)
- Browser title: "Sable & Co Plus".
- H1: "PAGE NOT FOUND!"
- Text: "THE PAGE YOU ARE LOOKING FOR COULD NOT BE FOUND."
- No redirect; the URL stays at the requested address.

## §8 COMPONENTS & INTERACTIONS

- **Live hero clock:** second/minute/hour hands follow real time; the letters "Sable & Co Plus" surround the dial; numbers 5–60.
- **Fullscreen menu:** opened/closed via the hamburger "Toggle menu" — interaction model not observed (menu never opened; content from the DOM).
- **Hero image carousel:** changes images automatically; no visible play/pause control or arrows; interval not recorded.
- **Project filter:** filter buttons "IDENTITY 77", "ADVERTISING 9", "MULTIMEDIA 25", "CGI + MOTION 12" — filter behavior not tested live (not clicked).
- **Loader:** white "Loading..." screen on every navigation/reload; on the Let's Talk page the first screenshot was entirely black before the black page rendered; duration not recorded.
- **Scroll reveal:** project images/sections are revealed while scrolling down the homepage.
- **About stencil graphic:** the oversized graphic stays in the viewport while scrolling (sticky).
- **Let's Talk form:** submitting shows the hidden success message (text from the DOM); submit behavior not tested (form not filled in/submitted).
- **"close popup" button:** present as the first element in the DOM on every page, but no popup is visible and it was not clicked.
- **Hover states:** not tested.
- **Absent:** marquee, animated counter, carousel arrows, cookie banner, `<video>` elements, embedded video player, visible popup/modal, newsletter.

## §8A TABEL ANIMASI / GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Jarum jam hero bergerak real-time | Otomatis (waktu nyata) | Jarum detik/menit/jam maju mengikuti waktu nyata; jarum detik terlihat maju di antara observasi | tidak tercatat | V |
| 2 | Strip gambar hero berganti otomatis | Otomatis (interval) | Gambar full-width di bawah H1 berubah di antara observasi berurutan (kain hijau/emas → naskah beige → kalender kucing → panggung biru → tekstur perak); tanpa kontrol play/pause atau panah yang terlihat | tidak tercatat | V |
| 3 | Layar "Loading..." memudar ke halaman | Load / navigasi / reload | Layar putih dengan "Sable & Co Plus" kiri atas, dial jam kecil kanan bawah, teks samar "Loading..." di tengah, lalu berganti ke halaman; di Let's Talk layar pertama justru seluruhnya hitam sebelum halaman hitam ter-render | 300ms cubic-bezier(0.215,0.61,0.355,1) (opacity, .c-loading) | V |
| 4 | Gambar/section proyek terungkap saat scroll | Scroll (homepage) | Gambar dan section proyek muncul/terungkap saat di-scroll ke bawah | 600ms cubic-bezier(0.215,0.61,0.355,1) (transform, .u-anim-title is-inview; stagger per baris) | V |
| 5 | Grafik stencil oversized About tetap di viewport | Scroll (halaman About) | Grafik stencil/bracket hitam dengan "Sable & Co Plus" di tengah dan gambar proyek kecil miring (bentuk 3D merah) tetap terlihat saat scroll (sticky) | tidak tercatat | V |
| 6 | Menu fullscreen dibuka/ditutup via hamburger | Klik hamburger "Toggle menu" | Menu fullscreen muncul/menghilang — model transisi tidak teramati karena menu tidak pernah dibuka; isi menu diketahui dari DOM | 600ms cubic-bezier(0.645,0.045,0.355,1), delay 200ms (.c-nav::before transform/background); 800ms (height/z-index, .c-nav) | B |
| 7 | Filter proyek mengubah daftar proyek | Klik filter "IDENTITY 77" / "ADVERTISING 9" / "MULTIMEDIA 25" / "CGI + MOTION 12" | Daftar proyek tersaring berdasarkan kategori — perilaku tidak diuji live (filter tidak diklik) | tidak tercatat | B |
| 8 | Hover state pada link/tombol/gambar proyek | Hover | Perubahan visual saat hover — tidak diuji | tidak tercatat | B |
| 9 | Tombol "close popup" | Klik (tidak diklik) | Elemen pertama di DOM setiap halaman berlabel "close popup"; tidak ada popup yang terlihat, tombol tidak diklik | tidak tercatat | B |
| 10 | Pesan sukses form Let's Talk muncul setelah submit | Submit form | Pesan "Thank you! Thank you for contacting us! …" tampil setelah submit — perilaku submit tidak diuji (form tidak diisi/dikirim); teks pesan diketahui dari DOM | tidak tercatat | B |
| 11 | Marquee / ticker teks berjalan | — | Tidak ada di situs | — | X |
| 12 | Animated counter (angka menghitung naik) | — | Tidak ada di situs; statistik "45+", "115 Projects", "20 Awards" tampil statis | — | X |
| 13 | Panah / kontrol play-pause pada carousel hero | — | Tidak ada di situs; carousel hero berputar otomatis tanpa kontrol yang terlihat | — | X |
| 14 | Cookie banner muncul | — | Tidak ada di situs; pencarian teks "cookie" tidak menghasilkan konten | — | X |
| 15 | Video autoplay / pemutaran video | — | Tidak ada di situs; tidak ada elemen `<video>`; video hanya disebut dalam copy ("Video Content", "Video Production", "Photography and Videography") | — | X |

Documented: 5 movement(s). Not observed: 10 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://sablecoplus.example (redirect ke /en) — dicek terminal 27 Nov 2026, homepage 115.171 byte, CSS 1 file, total 315.030 karakter.
- Font: "Sable & Co Plus" (stencil, H1) + "NeueMontreal" (Regular/Medium); file woff2: BaillatStudio-Stencil.woff2, NeueMontreal-Regular.woff2, NeueMontreal-Medium.woff2.
- Warna token: latar #fafafa; teks #000; aksen lime #e1ff33; #131313; #fff.
- Prompt box / elemen utama: H1 class `c-project-list-header_heading o-text -caps-big`, opacity 0 → 1 dengan transition opacity .6s; jam hero `.c-project-list_header_clock` (canvas, 23vh) opacity/transform .6s.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  |---|---|---|---|
  | Layar "Loading..." memudar | 300ms | cubic-bezier(0.215,0.61,0.355,1) | opacity, .c-loading, main.css |
  | Menu fullscreen (panel) | 600ms, delay 200ms | cubic-bezier(0.645,0.045,0.355,1) | transform/background, .c-nav::before; height/z-index 0s .8s, .c-nav |
  | Menu sekunder muncul | 600ms, delay 400ms | cubic-bezier(0.215,0.61,0.355,1) | opacity, .c-nav_secondary_menu saat .has-nav-open |
  | Judul reveal saat scroll | 600ms (stagger per baris) | cubic-bezier(0.215,0.61,0.355,1) | transform, .u-anim-title is-inview |
  | Hero clip-path reveal | 1s, delay 300ms | cubic-bezier(0.645,0.045,0.355,1) | clip-path, .c-hero_main |
  | Video hero fade-in | 600ms, delay 200ms | cubic-bezier(0.215,0.61,0.355,1) | opacity, .c-hero_main_visual video |
  | Logo hero | 1.2s | (tidak tertulis) | transition-duration, .c-hero_logo_item |
  | Spinner loading | 1s infinite | linear | loadingSpinner |
  | Spinner form | 800ms linear infinite | linear | formLoader, .c-form_loader svg |
  | Easing tersering | — | cubic-bezier(0.215,0.61,0.355,1) (95x) | main.css |
- Layout & mobile: H1 6.25rem (100px) desktop / 7.5vw / 8vw / 2.875rem (46px) mobile, line-height .9, font "Sable & Co Plus"; breakpoint 699 / 700 / 1000 / 1200 px; radius 50% (melingkar) lalu 10px.
- Yang BELUM TERAMATI: interval rotasi strip gambar hero (diatur JS, tidak ada di CSS); gerakan jarum jam real-time (canvas, digerakkan JS — hanya entrance elemen jam yang terukur .6s); durasi filter proyek dan hover; tidak ada prefers-reduced-motion di CSS.
- Catatan: HTML mentah homepage mengandung 2 elemen `<video class="js-page-video" src="uploads/video/Reel_Overall_C.mp4" loop muted playsinline preload="none">` — berbeda dari observasi browser batch 29 yang mencatat tidak ada elemen <video> di homepage. Dicatat di sini; perlu verifikasi ulang saat observasi berikutnya, bukan keputusan sepihak.

## §9 FLOWS

### Let's Talk form flow (not run to completion during observation)
1. Open /en/let-s-talk (black background, "LET'S TALK" heading).
2. Fill "My name is*" (required), "I work for*" (required), target completion date, pick a budget band from the dropdown, fill "Please Contact me at*" (required), pick an answer for "I have contacted other agencies", fill the project description in the large textbox.
3. Click "SEND".
4. (From the DOM, untested) Success message appears: "Thank you! Thank you for contacting us! We'll get back to you as soon as possible, please check your mailbox for a confirmation of your request."
5. The form was not sent anywhere during observation; no submission was tested.

### Navigation flow
1. Homepage → click "About us" / "ABOUT" → /en/about.
2. Homepage → click "Let's work together" / "LET'S TALK" → /en/let-s-talk.
3. Homepage → click a category filter → project list is filtered (behavior untested).
4. Non-existent URLs (/pricing, /blog, /contact, /careers) → site 404 page "PAGE NOT FOUND!" with no redirect.

## §10 RESPONSIVE

- Only the desktop viewport (1919×998) was verified.
- Mobile/tablet layout NOT verified — do not guess; the build uses a viewport meta tag and relative sizes, and the mobile appearance is unverified.
- Header behavior on scroll not recorded.

## §11 WHAT IS ABSENT

- Pricing page (site 404), plans, service prices, billing toggle, free plan/trial.
- Blog page (site 404).
- Separate contact page (site 404) — replaced by Let's Talk.
- Separate careers page (site 404) — replaced by the "Join our team" section on About; no job list and no salary.
- Hero subtext and hero button.
- Cookie banner (a text search for "cookie" returned no content).
- Visible popup/modal; newsletter.
- `<video>` elements, play buttons, video autoplay, embedded player (Vimeo is only linked in the menu/footer).
- Email address in the homepage footer (hello@sablecoplus.example only on the Let's Talk page).
- Marquee, animated counter, carousel arrows, play/pause controls.
- Sign-in / account.
- Individual project pages (not opened).

## §12 NOT YET CERTAIN

- The fullscreen menu was never opened: its content is known from the DOM; the open/close transition/animation model, layout, and visual order are unverified.
- The hero image strip rotation interval is not recorded; the transition type between images (fade/slide/cut) is not recorded; the exact image order is not recorded (only 5 views were observed).
- The "Loading..." loader duration is not recorded (it disappeared within seconds, not measured).
- Project filter behavior was not tested (not clicked); 90 of 115 projects are not recorded (only 25 are listed on the homepage).
- Homepage service texts are truncated with "…" — the continuation text was not recorded.
- The About intro was summarized in the observation — the full verbatim text was not recorded.
- The four category pages (Identity, Advertising, Multimedia, CGI + Motion): URLs verified only from link targets, pages NOT opened.
- The French version ("Français" link) was not clicked.
- Social links (Instagram, Behance, Vimeo, LinkedIn, Facebook) were not clicked; destination URLs unverified.
- The "close popup" button (first element in the DOM on every page) was not clicked; no popup is visible.
- Let's Talk form submit behavior and the "SEND" button were not tested; the error string "contact.generic_error" exists only in the DOM.
- Hover states were not tested.
- Mobile/tablet layout is unverified.
- Hex values are visual estimates from screenshots, not original stylesheet values.
- Exact font family names are unverified from the stylesheet; what is recorded is the observed type (stencil display + sans-serif body).
