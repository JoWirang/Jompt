# Final Replica Prompt — Arunika House (#155, Batch 31, 2145-Template Project)

- **Site URL:** https://arunikahouse.example (redirects to https://arunikahouse.example)
- **Site type:** Online store / e-commerce stationery shop (Shopify; prices shown in USD even though the shop is in London)
- **Observation date:** Thursday, 26 November 2026, around 10:29–10:32 UTC (live visual observation, desktop)
- **Build date:** Thursday, 26 November 2026
- **Source of truth:** `~/workspace/replika-website-270/inspeksi-visual-batch31-2026-11-26.md`, section #155 Arunika House
- **Note:** hex values are visual estimates, not values from the stylesheet.

## Role

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends. Rebuild the website https://arunikahouse.example so it is EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

## Rules

- COPY TEXT VERBATIM. Do not paraphrase, summarise, or change capitalisation or punctuation. Text that is all-caps in the original stays all-caps.
- DO NOT FIX ORIGINAL TYPOS OR SPELLING. Reproduce exactly what the site writes.
- DO NOT CHANGE NUMBERS, PRICES, OR DATES.
- DO NOT ADD ANYTHING: no extra sections, pages, text, buttons, forms, pop-ups, cookie banners, newsletters, badges, eyebrow labels, marquees, tickers, arrow icons, or decoration not in this specification.
- DO NOT CHANGE THE INTERACTION MODEL. If the original shows all rows at once, do not make an accordion. If the original uses pagination, do not make infinite scroll.
- DO NOT CHANGE THE PAGE ARCHITECTURE. A multi-page site stays multi-page.
- DO NOT MOVE ELEMENTS. A date that belongs to a section stays in that section, not in the footer.
- If a detail is uncertain, choose the version closest to the original, DO NOT INVENT, and record it under "Uncertain".
- Photos under copyright cannot be copied raw: describe the original photo in as much detail as possible and use the closest labelled placeholder, and record it as a difference in the diff report.
- There is NO preview image for this site. Do not generate any preview/mockup image.
- There is NO <video> element anywhere in the build.

## §1 Identity

- **Site name:** Arunika House
- **URL:** https://arunikahouse.example → https://arunikahouse.example
- **Site type:** Online store / e-commerce stationery — sells its own designs, goods from around the world, and vintage items (stationery and paper/office objects).
- **Homepage page title:** "Arunika House"

## §2 Sitemap

This is a MULTI-PAGE site. Build each of these pages with working navigation between them:

| Page | URL | Reached from |
|---|---|---|
| Homepage | https://arunikahouse.example | Direct URL |
| New Arrivals | https://arunikahouse.example | Nav "NEW" (equivalent; not separately verified that nav NEW points here) |
| About Us | https://arunikahouse.example | Footer "About Us" |
| Blog | https://arunikahouse.example | Footer "Blog" / homepage "BLOG" tile |
| Contact | https://arunikahouse.example | Footer "Contact" |
| Site 404 | https://arunikahouse.example /about, /blog, /contact (short URL), /careers | Short URLs that do not exist |
| Plain error page | https://arunikahouse.example (short URL, without /pages/) | Short URL /contact — a DIFFERENT plain error page WITHOUT the site header/footer |

"Log in" and "Cart" were not used during observation; account and checkout contents are unverified.

## §3 Colour palette

Visual estimates from screenshots (not stylesheet values):

| Colour | Estimated hex | Used for |
|---|---|---|
| Black | #000000 | Announcement bar (background), main text, nav text |
| White | #FFFFFF | Page background, text on the announcement bar |
| Light grey (image placeholder) | #E5E5E5 (estimate) | Plain grey placeholder of hero/tile images while loading |
| Grey secondary text | #666666 (estimate) | Secondary text / prices (estimate) |

No striking accent colour was observed; the site is dominated by black and white.

## §4 Typography

- **Display / logo font:** the logo is an image of the text "Arunika House /&/ Arunika House" (not HTML text); the exact typeface is not verified from the stylesheet.
- **Body font:** simple sans-serif, regular weight (observed); relatively small sizes for nav and footer.
- **Main nav:** all capitals ("NEW", "2027", "CHRISTMAS", "NOTES", "WRITE", "ORGANISE", "MAIL", "GIVE", "READ", "EPHEMERA", "HOME").
- **Page headings:** "About Us", "Blog", "Contact" — capitalised first letters only.
- **Alignment:** header and nav centred (observed); body text left-aligned.

## §5 General layout

- Full-width layout with centred content; no maximum width was verified.
- Black announcement bar at the very top, one line of text.
- Header: "Search" button (left), logo in the centre, "Log in" and "Cart" links (right).
- Main nav in one row below the header.
- Homepage: full-width slideshow, then three image tiles side by side, then the footer.
- Footer: four columns with headings ("Information", "Newsletter", "Social", "Contact"), then a bottom copyright line.
- Corner radius: 0 (observed — square, minimal look). Shadows: none observed.

## §6 Section order per page

### Homepage (https://arunikahouse.example)
1. Announcement bar
2. Header (Search / logo / Log in / Cart)
3. Main nav
4. Hero slideshow (2 slides, no text/buttons)
5. Three image tiles: "VISIT US.", "BLOG", "INSTAGRAM"
6. Footer (Information / Newsletter / Social / Contact + bottom line)

### New Arrivals (https://arunikahouse.example)
1. Announcement bar, header, nav (same as homepage)
2. Collection title + "146 products"
3. Filter/sort bar: "Filter: Availability", "Sort by: Featured"
4. Product grid, page 1 (24 products)
5. Pagination up to "Page 7"
6. Footer

### About Us (https://arunikahouse.example)
1. Announcement bar, header, nav
2. Heading "About Us"
3. Summary text about the shop
4. Footer

### Blog (https://arunikahouse.example)
1. Announcement bar, header, nav
2. Heading "Blog"
3. List of 12 posts (page 1)
4. Pagination "Page 1", "Page 2", "Page 3", "…", "Page 30", "Next page"
5. Footer

### Contact (https://arunikahouse.example)
1. Announcement bar, header, nav
2. Heading "Contact"
3. Address, hours, phone, email, nearest tube stations
4. Footer

### Site 404 (e.g. /pricing, /about, /blog, /careers)
1. Announcement bar, header, nav (site header/footer still shown)
2. Text "404", heading "Page not found", "Continue shopping" button
3. Footer

### Plain error page (short URL /contact)
1. NO site header/footer
2. "Something went wrong.", heading "What happened?", "404 Not Found", heading "What can I do?", link "Return to the previous page."

## §7 Per section

### §7.1 Announcement bar (all branded pages)
- Exact text: "Est. 2009. Shipping worldwide or visit our Bloomsbury store"
- Black background, white text, one line at the very top.

### §7.2 Header (all branded pages)
In order, left to right:
- "Search" button (magnifying-glass icon) — opens a dialog (the dialog was NOT opened during observation).
- Logo "Arunika House" — image of the text "Arunika House /&/ Arunika House".
- Link "Log in" — not used during observation.
- Link "Cart" (grid/basket icon) — not used during observation.

### §7.3 Main nav (all branded pages)
In order: "NEW", "2027", "CHRISTMAS", "NOTES", "WRITE", "ORGANISE", "MAIL", "GIVE", "READ", "EPHEMERA", "HOME".
- "WRITE", "ORGANISE", "GIVE", and "HOME" are buttons (closed dropdowns, not opened during observation; submenu contents unverified).
- The other nav items are links; each one's destination was not verified individually.

### §7.4 Homepage hero — slideshow
- Hero H1: does NOT exist as text — the H1 is the "Arunika House" logo image.
- No headline, subtext, or hero button.
- The hero is an image-only slideshow: "Slideshow 1 of 2" / "Slideshow 2 of 2".
  - Slide 1: scissors, sellotape, graph paper, coloured pencils, and a paper clip.
  - Slide 2: plates holding erasers, pencil sharpeners, and pencils.
- No text or button floats over either slide.
- The slideshow images link to the blog post https://arunikahouse.example (target beyond the href not verified further).
- The slideshow advances automatically and loops (see §8A).

### §7.5 Three homepage image tiles
In order, side by side:
1. "VISIT US." — photo of the shop interior. Link destination NOT separately verified.
2. "BLOG" — photo of an envelope. Links to https://arunikahouse.example
3. "INSTAGRAM" — photo of a pile of books/papers, with a single dot indicator below it. Links to https://arunikahouse.example
- No product grid, prices, statistics, or other sections on the homepage.

### §7.6 Footer (all branded pages)
In order:
- Heading "Information" — links "Shipping", "Terms & Conditions", "About Us", "Blog", "Contact", "Cancel Contract".
- Heading "Newsletter" — text "Sign up to our newsletter here. Thank you." ("here" links to https://arunikahouse.example).
- Heading "Social" — "Bluesky", "Instagram", "Twitter".
- Heading "Contact" — "12 Bury Place", "London", "WC1A 2JL", "020 72421421", "hello@arunikahouse.example".
- Bottom line: "© 2026, Arunika House. All rights reserved." and "Site by The Printer’s Son".

### §7.7 New Arrivals — product list (page 1, 24 products, in display order)
- "146 products"
- "Filter: Availability"
- "Sort by: Featured"
- Sort options: "Featured", "Most relevant", "Best selling", "Alphabetically, A-Z", "Alphabetically, Z-A", "Price, low to high", "Price, high to low", "Date, old to new", "Date, new to old".
- Pagination up to "Page 7".
- Every product is shown with the label "Regular price".
- Prices exactly as written on the site (literal, with "USD"). IMPORTANT — price handling (Kontu class): in the BUILD, write "$X.XX" only (e.g. "$21.00", "From $19.00"); the standalone word "USD" must NOT appear in the build. The literal "USD" is documented here and in the diff report only.

| # | Product | Price (literal on the site) | Status |
|---|---|---|---|
| 1 | Leather Eraser Clip | $21.00 USD | — |
| 2 | P&C Notebook | $14.00 USD | — |
| 3 | Toyo Pas Crayon Set(1970s) | $34.00 USD | Sold out |
| 4 | Helit Bakelite Desk Tidies (1930s) | From $19.00 USD | — |
| 5 | Reading Notebook | $36.00 USD | Sold out |
| 6 | Van Dyke Pencil Paper Bag (1950s) | $6.00 USD | — |
| 7 | Cuaderno LaPress | $43.00 USD | — |
| 8 | P&C Eraser Desk Brush | $24.00 USD | — |
| 9 | Osama ‘King’ Crayons (1960s) | $27.00 USD | — |
| 10 | Oxygen Atomic Model (1950s) | $261.00 USD | — |
| 11 | Uni Brushed Steel Tray | From $23.00 USD | — |
| 12 | Magic Pen Multipack | From $23.00 USD | — |
| 13 | Paper Trails: pre-war tourist maps from Japan | $30.00 USD | — |
| 14 | Greek Form Book | $11.00 USD | — |
| 15 | Alphabet Stencil Ruler (1963) | $11.00 USD | — |
| 16 | Cylinder Desk Calendar (1970s) | $81.00 USD | — |
| 17 | Oak Pen Tray | $61.00 USD | — |
| 18 | Bensia Non Sharpening Pencil (1970s) | $7.00 USD | Sold out |
| 19 | Phone Index (1980s) | $87.00 USD | — |
| 20 | Date Stamp | $27.00 USD | Sold out |
| 21 | Pencil Cap (1940s) | $9.00 USD | — |
| 22 | Geo Shapes Puzzle Board (1977) | $54.00 USD | Sold out |
| 23 | Clamp Tray | From $101.00 USD | — |
| 24 | Office Tangram (1980s) | $114.00 USD | Sold out |

- Prices are shown in USD even though the shop address is in London.
- No shipping, tax, discount, subscription, or other money figures were observed.

### §7.8 About Us (/pages/about-us)
- Heading: "About Us"
- Summary text (verified verbatim quotes):
  - P&C "opened its virtual doors in 2009, with our first shop following in 2012".
  - "In 2023 we upgraded & moved to our current site in Bloomsbury".
  - The shop sells its own designs, goods from around the world, and vintage items.
  - The shop stocks goods "from around 15-18 different countries, anything from a stamp or label up to a desk organiser".
  - Its aim is "to spark a distant memory, make you smile or look at the most mundane in a new, and fonder, light."
- The full page text was not recorded verbatim; only the summary above is verified.

### §7.9 Blog (/blogs/blog)
- Heading: "Blog"
- Page 1 shows 12 posts; pagination "Page 1", "Page 2", "Page 3", "…", "Page 30", "Next page".
- Latest posts (verified, in order):
  1. "Kawecglow." — "August 12, 2026"
  2. "Luck Book" — "August 11, 2026"
  3. "Eclipse Viewers (1932)" — "August 10, 2026"
  4. "Pixel Skylines" — "July 8, 2026"
  5. "London Centre for Book Arts" — "July 8, 2026"
  6. "Votre matérial de dessin." — "June 1, 2026"
- The other 6 posts on page 1 were NOT recorded (titles/dates unverified).

### §7.10 Contact (/pages/contact)
- Heading: "Contact"
- Exact text:
  - "Our shop can be found at:"
  - "12 Bury Place, London WC1A 2JL"
  - "Please note we will be closed October 24th, sorry for any inconvenience!"
  - "Otherwise, our regular hours are Monday to Saturday, 11–6pm."
  - "Call: 020 72421421"
  - "Email: hello@arunikahouse.example"
  - "The nearest tube stations are Tottenham Court Road and Holborn."
- There is NO contact form on that page — no form fields, so no field labels can be quoted.

### §7.11 Site 404 page (/pricing, /about, /blog, /careers — short URLs)
- Browser title: "404 Not Found – Arunika House"
- Text "404", heading "Page not found", "Continue shopping" button
- No redirect; the site header/footer still show.
- No plan names, prices, billing toggle, free plan, or trial anywhere as far as observed — this is a retail shop, not a subscription service.

### §7.12 Plain error page (short URL /contact)
- No site header/footer.
- Exact text: "Something went wrong.", heading "What happened?", "404 Not Found", heading "What can I do?", link "Return to the previous page."

## §8 Components & interactions

- **Hero slideshow:** advances automatically, loops (see §8A row 1). Slideshow images link to the blog post /blogs/blog/july-19th.
- **Homepage tiles:** three image tiles; BLOG and INSTAGRAM link out (URLs in §7.5); the VISIT US. destination is unverified.
- **Nav dropdowns:** "WRITE", "ORGANISE", "GIVE", "HOME" are buttons with closed dropdowns; not opened during observation.
- **Search:** a button that opens a dialog; the dialog was not opened during observation.
- **New Arrivals sort/filter:** "Filter: Availability" and "Sort by: Featured" controls are shown; sort options listed in §7.7; no option was selected/tested during observation.
- **Pagination:** New Arrivals up to "Page 7"; Blog "Page 1", "Page 2", "Page 3", "…", "Page 30", "Next page". Pages 2–7 of New Arrivals and 2–30 of the Blog were not opened.
- **Footer newsletter:** only the text link "here" to the external Mailchimp page (https://arunikahouse.example); no email field or sign-up form on the site itself.
- **Forms:** no form on the homepage, About, Blog, or Contact.
- **Log in / Cart:** links shown in the header; not used during observation.

## §8A TABEL ANIMASI / GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Slideshow hero homepage berganti slide | Otomatis saat halaman dimuat | Slide berganti sendiri dan bersiklus/loop: "Slideshow 1 of 2" pukul 10:29, "Slideshow 2 of 2" sekitar pukul 10:30, dan "Slideshow 1 of 2" lagi pukul 10:32 | 7 detik (interval auto-advance — data-speed="7" di HTML, data-autoplay="true") | V |
| 2 | Placeholder abu-abu polos pada gambar hero dan tile saat loading | Pemuatan halaman pertama | Gambar sempat menampilkan placeholder abu-abu polos saat loading (browser melaporkan 5 gambar pending, lalu semuanya ter-decode); ini image loading biasa, bukan preloader bermerek | 0.4s cubic-bezier(.25,.46,.45,.94) (fade-in gambar saat ter-decode, .media>img) | V |
| 3 | Dropdown nav "WRITE", "ORGANISE", "GIVE", "HOME" membuka submenu | Klik tombol nav | Dropdown tertutup saat observasi; tidak dibuka, jadi perilaku buka/tutup dan isi submenu tidak teramati | 0.2s ease (animateMenuOpen — submenu muncul, --duration-default) | B |
| 4 | Dialog Search terbuka | Klik tombol "Search" | Dialog tidak dibuka saat observasi; perilaku dan isi dialog tidak teramati | 0.2s ease (animateMenuOpen — dialog search muncul, --duration-default) | B |
| 5 | Efek hover (nav, tile, kartu produk) | Hover | Tidak diuji saat observasi | tidak tercatat | B |
| 6 | Auto-advance tile Instagram | — | Tidak ada; tile menampilkan satu indikator titik statis dan tidak ada auto-advance yang teramati | tidak tercatat | X |
| 7 | Marquee / ticker berjalan | — | Tidak ada marquee yang teramati di halaman mana pun | tidak tercatat | X |
| 8 | Animated counter / angka menghitung naik | — | Tidak ada animated counter yang teramati di halaman mana pun | tidak tercatat | X |
| 9 | Efek scroll-reveal | — | Tidak ada efek scroll-reveal yang teramati | tidak tercatat | X |
| 10 | Loader / preloader bermerek | — | Tidak ada loader; tidak ada loading screen, spinner, atau indikator progress yang muncul di halaman mana pun yang dikunjungi | tidak tercatat | X |

Ringkasan §8A: Total: 10 gerakan. Terverifikasi (V): 2 gerakan. Belum teramati (B): 3 gerakan. Tidak ada di situs (X): 5 gerakan.

Documented: 2 movement(s). Not observed: 8 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://arunikahouse.example — dicek terminal 27 Nov 2026, homepage 131.017 byte, CSS 19 file, total 111.737 karakter (tema Shopify Dawn; file portable-wallets Shopify tidak dihitung — library checkout pihak ketiga).
- Font: Assistant (woff2 `assistant_n4…` + `assistant_n7…`) + Inter; font-family via var(--font-body-family)/var(--font-heading-family).
- Warna token: #111 (teks utama); #000.
- Prompt box / elemen utama: tidak ada form/prompt box. H1 adalah logo gambar, class `header__heading` (ada di HTML mentah).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Slideshow auto-advance (interval) | 7 detik | — | HTML (`data-autoplay="true" data-speed="7"`) |
  | Fade-in gambar saat ter-decode | 0.4s | cubic-bezier(.25,.46,.45,.94) | CSS (opacity, `.media>img`) |
  | Submenu nav muncul | 0.2s | ease | CSS (animateMenuOpen, --duration-default, `details[open]>.header__submenu`) |
  | Dialog search muncul | 0.2s | ease | CSS (animateMenuOpen, --duration-default, `details[open]>.search-modal`) |
  | Spinner (tema) | 1.4s | linear infinite (rotator) / ease-in-out infinite (dash) | CSS |
  | Durasi tema | default 0.2s; short 0.1s; long 0.5s | ease | CSS (--duration-default/short/long) |
  | Tombol autoplay slideshow | 0.15s | ease | CSS (transform + opacity) |
- Layout & mobile: breakpoint min-width 750/990px, max-width 749/989px; container `page-width` (Shopify); grid tidak tercatat (tidak ada class grid-cols- di HTML); radius 0.4rem; font-size tersering 1.4rem/1.6rem; prefers-reduced-motion ada (3 aturan).
- Yang BELUM TERAMATI: durasi hover nav/tile/kartu produk tidak dapat dipetakan ke satu nilai (transisi umum 0.1s–0.4s tanpa atribusi elemen); interval auto-advance tile Instagram tidak ada (tile memang statis); tidak ada loader bermerek (spinner 1.4s adalah spinner umum tema, bukan loader halaman).

## §9 Flows

1. **Homepage visit:** announcement bar → header → nav → slideshow (automatic, looping) → three tiles → footer.
2. **To New Arrivals:** nav "NEW" (equivalent) → collection title "146 products" → filter/sort → 24-product grid, page 1 → pagination up to "Page 7".
3. **To About Us / Blog / Contact:** footer links → each page (§7.8–§7.10).
4. **Short URLs that do not exist:** /pricing, /about, /blog, /careers → site 404 page; /contact (short URL) → plain error page.
5. **Newsletter:** click "here" in the footer → external Mailchimp page (https://arunikahouse.example); no form on the site.
6. **No other flow was verified:** no sign-in, cart, checkout, search, or form submission was tested.

## §10 Responsive

- Observation covered desktop viewport only.
- Mobile and tablet layout/responsiveness are NOT verified — do not guess; the replica uses generic responsive CSS (columns stacking on narrow screens) as a replica choice, not as an observed fact.
- Header behaviour on scroll is not verified.

## §11 What does NOT exist

- No loader / branded preloader.
- No video: no <video> element, play button, autoplay, or video duration on the homepage, New Arrivals, About, Blog, Contact, or 404 pages.
- No cookie banner, pop-up, or modal appeared on any page visited.
- No form on the homepage, About, Blog, or Contact; no newsletter email field on the site (external link only).
- No product grid, prices, statistics, or other sections on the homepage.
- No headline, subtext, or hero button (the hero is only an image slideshow).
- No pricing/plan page, billing toggle, free plan, or trial (retail shop, not a subscription service).
- No careers/jobs equivalent: no "Careers"/"Jobs" link in the header or footer, and no job listings or salaries.
- No marquee, animated counter, or scroll-reveal effect.
- No shipping, tax, discount, subscription, or other money figures besides the New Arrivals page-1 product prices.

## §12 Uncertain

- Mobile/tablet layout and responsiveness; sign-in ("Log in") and account pages; cart and checkout; the Search dialog; dropdown submenus under "WRITE", "ORGANISE", "GIVE", and "HOME"; the link destination of the "VISIT US." tile; the "VISIT US." page and the footer pages "Shipping", "Terms & Conditions", and "Cancel Contract"; individual product pages and their prices/availability beyond the New Arrivals listing; New Arrivals pages 2–7 and Blog pages 2–30; the external newsletter link (Mailchimp), Bluesky, Instagram, and Twitter (not opened); the target of the first homepage slide link beyond its href; any behaviour behind links, buttons, or controls that were not clicked; and anything requiring sign-in, payment, or form submission.
- The full About Us page text was not recorded verbatim — only the summary and quotes in §7.8 are verified.
- 6 of the 12 posts on Blog page 1 were not recorded (titles/dates).
- The exact hero slideshow interval was not measured (only three time points: 10:29, ~10:30, 10:32).
- Hex colours and font families are visual estimates, not stylesheet values.
- Original photos (slideshow, tiles, products) cannot be copied; the replica uses labelled CSS blocks as substitutes.

### Price "USD" handling (Kontu class)

- Every price on the site is shown literally as "$X.XX USD" (e.g. "Leather Eraser Clip — $21.00 USD", "Helit Bakelite Desk Tidies (1930s) — From $19.00 USD").
- Per project rules, the build writes "$X.XX" only (e.g. "$21.00", "From $19.00") — the standalone word "USD" does NOT appear in the build.
- The literal "USD" on the site is documented in this prompt (§7.7 and this section) and in the diff report; the build invents no prices and changes no figures.
