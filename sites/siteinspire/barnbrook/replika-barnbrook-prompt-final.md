# Final Replica Prompt — Tessa Mercer Plus

- **Website name:** Tessa Mercer Plus
- **URL:** https://tessamercerplus.example
- **Site type:** Graphic design studio portfolio (work gallery / case studies)
- **Observation date:** Thursday, 26 November 2026, around 10:29–10:34 UTC
- **Project number (2145 templates):** #154 (Batch 31, SiteInspire)
- **Note:** hex values are visual estimates, not values from the stylesheet. The visual observation report for batch 31 is the single source of visual truth. Text fetch is only a supplement; live observation wins.

## Role

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyse and rebuild a website to match the original exactly 1:1.

## Goal

Rebuild the Tessa Mercer Plus website (https://tessamercerplus.example) so it is EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

## Ground rules

1. The audit prompt is NOT the replica prompt. Do not stop at evaluation. Record facts, then rebuild from those records.
2. Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
3. Do not assume the shape of the site. Follow what EXISTS on the site.
4. What is copied is the DESIGN + CONTENT of the site itself (text, numbers, images, structure). The replica is for learning and design reference only, not for publication as another product.

## §1 IDENTITY

Tessa Mercer Plus is an independent graphic design studio based in London, United Kingdom. Its site is a portfolio of the studio's work: branding, posters, books, exhibitions, film, websites, music, and custom fonts, plus activism work and typefaces sold through an external shop. Homepage page title: "Home — Tessa Mercer Plus".

## §2 SITEMAP

A MULTI-PAGE site. Pages to replicate:

| Page | Original URL | Replica file |
|---|---|---|
| Home (project grid) | https://tessamercerplus.example | index.html |
| About / Overview | https://tessamercerplus.example (redirect from /about) | about.html |
| Fonts | https://tessamercerplus.example | fonts.html |
| Activism | https://tessamercerplus.example | activism.html |
| Contact | https://tessamercerplus.example | contact.html |
| Blog Comments | https://tessamercerplus.example (redirect from /blog) | blog-comments.html |
| Video project: John Foxx — Clicktrack | https://tessamercerplus.example | clicktrack.html |
| Site 404 page | (e.g. /pricing, /careers) | not-found.html |
| Shop (EXTERNAL) | https://tessamercerplus.example | external link only, not a replica page |

Hamburger menu (tested on the Contact page; the header is the same on every page) shows, in order: "Projects", "Activism", "Fonts", "Studio", "Shop". "Projects" expands to: "All", "Featured", "Branding", "Posters", "Books", "Exhibitions", "Film", "Websites", "Music", "Custom Fonts". "Activism" links to https://tessamercerplus.example "Fonts" to https://tessamercerplus.example "Shop" to https://tessamercerplus.example The exact destination of the "Studio" menu item was not verified: clicking it displayed About text without changing the URL from /contact/; in the replica, "Studio" links to about.html.

URLs that do NOT exist (they show the site's 404 page, heading "Nothing found.", browser title "Page not found — Tessa Mercer Plus", no redirect): /pricing, /pricing/, /careers, /careers/. /about redirects to /about/overview/. /blog redirects to /blog-comments/.

## §3 COLOUR PALETTE (visual estimates)

| Colour | Estimated hex | Used for |
|---|---|---|
| White | #FFFFFF | Main page background, About/Contact/Fonts content background |
| Black | #000000 | Wordmark, text, full-screen black hamburger menu overlay, Clicktrack video viewport |
| Dark grey (project images) | not recorded | Full-bleed project images on the homepage (image content varies per project) |

No accent colour was observed. The design is predominantly black and white.

## §4 TYPOGRAPHY

- The "Tessa Mercer Plus" wordmark at the top left of the header is rendered in a different typeface on different pages (the exact typeface per page was not recorded).
- Body text uses a sans-serif face; exact weight and sizes were not recorded.
- Project titles on the homepage appear only as link text/alt text of images, not as headings.
- There is no hero H1 on the homepage. The H1 observed: "Nothing found." (404 page).

## §5 GENERAL LAYOUT

- Homepage: one long image-based project grid; the first viewport is a full-bleed project image; no text container.
- Header: one row — "Tessa Mercer Plus" wordmark top left, search icon and hamburger icon top right; no visible text navigation.
- No conventional footer on the homepage and no copyright line was found.
- About, Contact, Blog Comments, and Fonts pages: text content under the same header.

## §6 SECTION ORDER PER PAGE

### Homepage (index.html)
1. Header: "Tessa Mercer Plus" wordmark + search icon + hamburger icon.
2. Image-based project grid (long; 227 project links + logo link = 455 refs in the page list). The project order DIFFERS between observations (the first item changed between loads), so no fixed scroll order can be relied on. The replica uses the order recorded in the observation report.
3. No footer was observed.

### About / Overview (about.html)
1. Header (same).
2. Studio introduction text.
3. Retrospective and exhibition ("Friendly Fire", "Collateral Damage").
4. "Awards".
5. "Internships" (statement contradicting /contact/ — see §7).
6. Closing contact block (contents not recorded in detail; see §12).

### Fonts (fonts.html)
1. Header (same).
2. List of typefaces (names as image/link, no prices shown).

### Activism (activism.html)
1. Header (same).
2. List of projects in the Activism category — list contents not recorded (see §12).

### Contact (contact.html)
1. Header (same).
2. Address and contact details.
3. "Jobs".
4. "Internships".
5. Closing contact block.

### Blog Comments (blog-comments.html)
1. Header (same).
2. A single post "Blog Comments", dated "30/04/2009".

### Clicktrack (clicktrack.html)
1. Header (same).
2. Black video area (one iframe on the original site) + small info "i" button.

### 404 (not-found.html)
1. Header (same).
2. H1 "Nothing found." and no other text.

## §7 CONTENT PER SECTION

### Homepage — project grid
- No hero H1, subtext, or hero button. The homepage has no text content at all (its text view is empty) and no heading.
- Project titles recorded (as link text/alt text), in the order recorded in the observation report: "California Designing Freedom", "Art Basel 2013-14", "Roppongi Hills", "Gulf War: Truth, Lies & Consequences", "California: Designing Freedom", "David Bowie: Blackstar", "Purity", "John Foxx: Clicktrack Short experimental music video", "Bastard", "Bourgeois", "Clicktrack".
- Honest note: only 11 project titles were recorded verbatim; 216 of the other 227 homepage project pages were not opened and their titles were not recorded one by one. Only "John Foxx: Clicktrack" was opened.
- No section headings, statistics, prices, or buttons are visible on the homepage.

### About / Overview
- Describes Tessa Mercer Plus as "one of Britain’s most well-known and highly regarded independent creative studios, based in London".
- Retrospective "Friendly Fire" (Design Museum, 2007; Ginza Graphic Gallery, 2004) and touring exhibition "Collateral Damage".
- Under "Awards": "59th Annual Grammy Awards – Winner of Best Recording Package for Blackstar, 2016" and "The Design Museum Beazley Design of The Year – Winner of Graphic Design of the Year for Blackstar, 2016", plus "And many more…".

### Fonts
- Typefaces listed (as image/link names, no prices): "Bastard", "BOURGEOIS", "BOURGEOIS ROUNDED" (marked "NEW!"), "BOURGEOIS SLAB" (marked "NEW!"), "COMA", "DELUX", "Doctrine", "Doctrine Stencil". Further typefaces below the fold were not fully recorded.

### Contact
- Address: "Unit 1", "37 Bavaria Road", "London N19 4EU", "United Kingdom".
- "Twitter @barnbrookstudio", "Instagram @barnbrookstudio".
- "General Enquiries us(at)tessamercerplus.example", "New Business elle(at)tessamercerplus.example", and a "Press" note to contact "us(at)tessamercerplus.example".
- No contact form and no form fields are visible. No telephone number was visible on any page checked.
- "Jobs": "We are a small studio and vacancies rarely come up, but nevertheless, we are interested in hearing from experienced designers who might be able to contribute in future. Send work samples to: portfolio(at)tessamercerplus.example". No job listings and no salaries anywhere.
- "Internships": "We offer a paid internship programme for talented and thoughtful designers with potential. Send work samples to: portfolio(at)tessamercerplus.example".
- CONTRADICTION DOCUMENTED AS-IS: /about/overview/ states under "Internships": "We do not offer internships as we work from home." — both statements are recorded; the replica does not choose one.

### Blog Comments
- A single post titled "Blog Comments", dated "30/04/2009", explaining comments were disabled because of spam and giving "hello@tessamercerplus.example". No blog index was found (no "Blog" item in the menu).

### Clicktrack project page
- Title: "John Foxx: Clicktrack — Tessa Mercer Plus"; described on the homepage as "Short experimental music video".
- Contains one iframe and a small info "i" button; its viewport is black with no play button, duration, or controls visible. It was not played.

### External shop (https://tessamercerplus.example) — NOTED ONLY, not replicated as a store
- Categories: "All", "David Bowie", "Book", "Cd", "Vinyl", "Poster", "T-shirt".
- Products include "David Bowie, The Next Day Original Signed Flyposter 8", "Signed David Bowie Black Star Vinyl (SOLD OUT AT PRESENT)", "Tessa Mercer Plus Bible Signed Book", "The Rihanna Book", "I am Iman Book", "Bastard Limited Edition T-shirt", "Moron Limited Edition T-shirt".
- Prices exactly as written (detail pages only; the shop listing shows no prices): "£400.00" — "David Bowie, The Next Day Original Signed Flyposter 8", "600mm x 900mm. Only 3 available for sale."; "£35.00" — "Tessa Mercer Plus Bible Signed Book"; "£50.00" — "Bastard Limited Edition T-shirt" (sizes shown: "XS" selected, "L (Sold Out)" disabled).
- The shop header shows "Cart 0" / "0 items in cart". Product pages show a quantity selector ("1", "Decrease quantity by 1" / "Increase quantity by 1"), a "Size:" selector where applicable, and an "Add To Cart" button; nothing was added to the cart and no form was filled or submitted.
- No other money figures are visible on the homepage, /about/, /contact/, /blog-comments/, /fonts/, or the shop listing pages. No currency other than GBP (£) was seen.

### Site 404 page
- Browser title "Page not found — Tessa Mercer Plus", heading (H1) "Nothing found.", and no other text.

## §8A TABEL ANIMASI / GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Scroll homepage menampilkan gambar proyek full-bleed berikutnya | Scroll halaman | Gambar proyek berikutnya muncul saat scroll ke bawah; halaman adalah grid panjang berbasis gambar | 0.6s ease (fade-in gambar splash, #homesplash .boxcontainer .box.image); 0.7s ease-in (unveil gambar grid saat scroll, .worklist .box img.unveil) | V |
| 2 | Menu hamburger membuka overlay full-screen hitam | Klik ikon hamburger | Overlay full-screen hitam menutupi halaman, menampilkan lima item menu berurutan: "Projects", "Activism", "Fonts", "Studio", "Shop" | tidak tercatat | V |
| 3 | Menu hamburger menutup lewat tombol close "X" | Klik tombol close "X" putih di kanan atas | Overlay menu tertutup dan halaman kembali terlihat | tidak tercatat | V |
| 4 | Submenu "Projects" mengembang | Klik "Projects" di menu | Menampilkan, berurutan: "All", "Featured", "Branding", "Posters", "Books", "Exhibitions", "Film", "Websites", "Music", "Custom Fonts" | tidak tercatat | V |
| 5 | Pemutaran video di halaman proyek Clicktrack | Klik / pemutaran | Halaman berisi satu iframe dan tombol info "i" kecil; viewport hitam tanpa tombol play, durasi, atau kontrol yang terlihat; tidak diputar saat observasi | tidak tercatat | B |
| 6 | Efek hover (tautan, gambar proyek, item menu) | Hover | Tidak diuji saat observasi; perilaku hover tidak terverifikasi | 0.3s ease (all — tautan dan span link proyek, a / .worklist .box a.worklink span.inlineblock) | B |
| 7 | Fungsi search (ikon search di header) | Klik ikon search | Ikon terlihat di kanan atas header; tidak diklik dan perilakunya tidak terverifikasi | tidak tercatat | B |
| 8 | Carousel auto-advance | — | Tidak ada carousel auto-advance yang teramati di halaman mana pun | tidak tercatat | X |
| 9 | Marquee / ticker berjalan | — | Tidak ada marquee yang teramati di halaman mana pun | tidak tercatat | X |
| 10 | Animated counter / angka menghitung naik | — | Tidak ada animated counter yang teramati di halaman mana pun | tidak tercatat | X |
| 11 | Video autoplay | — | Tidak ada autoplay yang teramati di halaman mana pun yang diperiksa | tidak tercatat | X |
| 12 | Loader / preloader | — | Tidak ada loader yang teramati; setiap halaman yang diperiksa dimuat langsung ke kontennya tanpa loading screen, spinner, atau indikator progress | tidak tercatat | X |

Documented: 4 movement(s). Not observed: 8 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://tessamercerplus.example — dicek terminal 27 Nov 2026, homepage 194.555 byte, CSS 3 file, total 42.149 byte (style.css 30.469 + responsif.css 4.197 + mobile.css 7.483).
- Font: Doctrine (Bold/Light/Regular Italic) + Priori Sans + NoSpace; tidak ada @font-face di 3 file CSS yang terdownload; tidak ada file woff2 di HTML mentah.
- Warna token: #FFFFFF; #1A1A1A; aksen merah #FF3333 / #FF0033 / #D83837; #A3A3A3.
- Prompt box / elemen utama: tidak ada form/prompt box. H1 tidak ada di HTML mentah (homepage tidak punya heading — sesuai observasi).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Fade-in gambar splash homepage | 0.6s | ease | CSS (opacity, `#homesplash .boxcontainer .box.image`) |
  | Unveil gambar grid saat scroll | 0.7s | ease-in | CSS (opacity, `.worklist .box img.unveil`) |
  | Hover tautan / link proyek | 0.3s | ease | CSS (all, `a` / `.worklist .box a.worklink span.inlineblock`) |
  | Lightbox overlay | 0.3s | ease-in | CSS (fadeIn, `.lightboxoverlay` — bukan gerakan §8A) |
  | Transisi umum | 0.2s linear / 0.5s linear (all); left 0.3s ease | — | CSS |
- Layout & mobile: breakpoint max-width 54.786em (~767px) dan 22.786em (~320px); container/grid tidak tercatat (tidak ada class max-w-/grid-cols- di HTML); tidak ada nilai border-radius di CSS; tidak ada nilai font-size px/rem di CSS (ukuran teks diatur via em/kelas tema).
- Yang BELUM TERAMATI: H1 tidak ada di HTML mentah; durasi buka/tutup menu hamburger dan submenu Projects tidak ada di CSS (kemungkinan JS); durasi pemutaran video Clicktrack dan fungsi search tidak ada di CSS; tidak ada prefers-reduced-motion di CSS.

## §9 FLOWS

1. **Homepage visit:** header (wordmark + search + hamburger) → full-bleed project grid → scrolling reveals the next project; no footer.
2. **Hamburger menu:** click hamburger → black overlay → click "Projects" expands to 10 subcategories; "Activism" → /projectcategories/activism/; "Fonts" → /fonts/; "Studio" → shows About text (URL unchanged from /contact/ when tested); "Shop" → external shop.
3. **Non-existent short URLs:** /pricing, /careers → site 404 page ("Nothing found.").
4. **Redirects:** /about → /about/overview/; /blog → /blog-comments/.
5. **External shop:** pick a product → detail page shows price, quantity selector, "Size:" selector where applicable, "Add To Cart" button (nothing was added to the cart during observation; checkout, shipping, and returns not verified).

## §10 RESPONSIVE

- Observation was desktop viewport only.
- Mobile layout/responsiveness is NOT verified — do not guess; the replica uses generic responsive CSS (the project grid collapses to one column on narrow screens) as a replica choice, not as an observed fact.

## §11 WHAT DOES NOT EXIST

- No hero H1, subtext, or hero button on the homepage; the homepage has no text content.
- No conventional footer and no copyright line on the homepage.
- No loader / preloader.
- No auto-advance carousel, marquee, animated counter, or video autoplay.
- No &lt;video&gt; element and no play button visible on the homepage, About, Contact, Blog, Fonts, or shop listing pages.
- No cookie banner, pop-up, or consent notice on any page checked.
- No form on any tessamercerplus.example page checked (homepage, About, Contact, Blog Comments, Fonts, 404 page).
- No /pricing page: no plan names, prices, billing toggle, free plan, or trial anywhere on tessamercerplus.example.
- No /careers page: no job listings and no salaries anywhere.
- No telephone number visible on any page checked.
- No blog index.
- No prices on the homepage, /about/, /contact/, /blog-comments/, /fonts/, or shop listing pages.

## §12 WHAT IS UNCERTAIN

- The homepage project order differing between observations is recorded but not verified as an animation; no fixed scroll order can be relied on.
- Mobile layout/responsiveness.
- Sign-in (nothing visible/tried).
- Search function (icon visible, not clicked).
- Exact destination of the "Studio" menu item.
- 226 of the other 227 homepage project pages (only "John Foxx: Clicktrack" was opened).
- Individual font detail pages and font prices/licences.
- Shop checkout, shipping, and returns.
- Full Fonts list below the fold.
- Whether there is a footer at the very bottom of the homepage beyond the point reached by scrolling/"End".
- Contents of the project list on the Activism page (/projectcategories/activism/) — not recorded.
- Detailed contents of the contact block closing the About and Contact pages.
- Any link/control not clicked, including social links, the "All/Featured/Branding…" category filters, and shop product pages other than the three priced ones.

## Build rules (from the replica guide v2)

- COPY TEXT VERBATIM. Do not paraphrase, summarise, or change capitalisation or punctuation.
- DO NOT FIX ORIGINAL TYPOS OR SPELLING.
- DO NOT CHANGE NUMBERS, PRICES, OR DATES.
- DO NOT ADD ANYTHING: no extra section, page, text, button, form, cookie pop-up, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration not in the specification.
- DO NOT CHANGE THE INTERACTION MODEL.
- DO NOT CHANGE THE PAGE ARCHITECTURE. Multi-page stays multi-page.
- DO NOT MOVE ELEMENTS.
- DO NOT CHANGE FONT WEIGHT.
- DO NOT FREEZE TRANSIENT ANIMATIONS.
- DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. The task is to copy, not to redesign.
- If a detail is uncertain, choose the version closest to the original, DO NOT INVENT, and write it under WHAT IS UNCERTAIN.
- No preview images are generated. No &lt;video&gt; element in the build — video/iframe is replaced by a labelled panel. The site 404 page is replicated as the site's own 404 page. The external shop is recorded as an external link plus the three observed priced product pages only — do not build a full store.
