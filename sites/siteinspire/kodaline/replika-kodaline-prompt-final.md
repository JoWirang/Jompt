# Final Replica Prompt — Pebble Craft North (1:1)

- URL: https://pebblecraftnorth.example
- Site type: Band / musician site (single-page homepage + linked external store + site 404 page)
- Observation date: Thursday, 26 November 2026 (live visual desktop observation, approx. 13:14–13:18 +03)
- Source: `inspeksi-visual-batch30-2026-11-26.md` (section "Pebble Craft North")
- Note: hex values below are visual estimates / a practical approach, not values from the stylesheet — no hex value or font name was verified from the observation report.

Rebuild the website https://pebblecraftnorth.example so it is EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animation, and behaviour — without adding, changing, or "improving" anything. Copy text verbatim. Do not fix typos. Do not change numbers, prices, or dates. Do not add any section, page, text, button, form, pop-up, cookie banner, newsletter, badge, or decoration that is not in this specification. Photos are replaced with labelled CSS blocks (not the original photos).

## §1 IDENTITY

- Site name: Pebble Craft North
- URL: https://pebblecraftnorth.example
- Site type: Band (musician) site — a long single-page homepage with Tour, Video, Follow, and Newsletter sections; the store lives on the external domain https://pebblecraftnorth.example
- Homepage page title: "Pebble Craft North".
- New record: "WE WERE ONLY YOUNG" — described in the store catalogue as the band's "fifth and final studio album".
- There is NO subscription plan, billing toggle, free plan, or trial anywhere on this site — it is a band site, not a subscription service.
- Site language: English.
- No dark/light mode was observed.
- No sign-in was offered or tried.

## §2 SITEMAP

Mainly a single-page site (homepage) with a linked external store and a site 404 page for URLs that do not exist.

| Page | URL | Reached from |
|---|---|---|
| Homepage | https://pebblecraftnorth.example | — |
| Store (external store, not pebblecraftnorth.example) | https://pebblecraftnorth.example | Nav "STORE" |
| Site 404 | /pricing, /about, /blog, /contact, /careers | Direct URLs (all 404, no redirect) |
| New record (external) | https://pebblecraftnorth.example | Hero button "OUT NOW" |
| Facebook | https://pebblecraftnorth.example | FOLLOW section |
| X | https://pebblecraftnorth.example | FOLLOW section |
| TikTok | https://pebblecraftnorth.example | FOLLOW section |
| Spotify | https://pebblecraftnorth.example | FOLLOW section |
| Instagram | https://pebblecraftnorth.example | FOLLOW section |
| YouTube | https://pebblecraftnorth.example | FOLLOW section |
| Privacy Policy (Pebble Craft North) | https://pebblecraftnorth.example | Footer "PRIVACY POLICY" |
| Cookie Policy (Pebble Craft North) | https://pebblecraftnorth.example | Footer "COOKIE POLICY" |
| Terms (Pebble Craft North) | https://pebblecraftnorth.example | Footer "TERMS" |

- Pages that do NOT exist on this site: /pricing, /about, /blog, /contact, /careers — all return the site 404 page with the same title and text.
- No page behind a login was offered.

## §3 COLOUR PALETTE

Visual estimates / practical approach (not stylesheet values — no colour was verified from the observation report):

| Colour | Estimated hex | Used for |
|---|---|---|
| White | #FFFFFF | Main page background (estimate) |
| Black / main text | #111111 | Main text, logo, section titles |
| Dark grey | #333333 | Secondary text |
| Light grey | #F5F5F5 | Labelled photo-block background / neutral areas |
| Border grey | #E5E5E5 | Dividers, card borders |
| Black button | #000000 | "OUT NOW" button and "Continue" button (white text on black — estimate) |

- No prominent accent colour was verified from the observation report.
- Original photos are replaced with labelled CSS blocks in the replica (not the original photos).

## §4 TYPOGRAPHY

- Display / logo font: capital sans-serif, "Pebble Craft North", medium–bold weight (observed), left-aligned in the header.
- Body font: clean sans-serif, regular weight for body text, medium (observed) for section titles.
- Section titles ("TOUR", "VIDEO", "FOLLOW", "NEWSLETTER"): all capitals, left-aligned (observed).
- Hero title (H1): "WE WERE ONLY YOUNG", all capitals.
- Tour dates: all capitals, format "THURSDAY, NOVEMBER 26TH, 2026".
- Store prices: numbers with the £ symbol, format "£25.99".
- No font name was verified from the stylesheet.

## §5 GENERAL LAYOUT

- Full-width with a content container; one-row header (logo left, nav right).
- Hero at the top, then the TOUR, VIDEO, FOLLOW, NEWSLETTER sections, then the footer.
- Tour list: vertical date rows, each with a date, city/country, venue, and a "TICKETS" / "tickets" / "Notify Me" button.
- VIDEO section: a carousel with a main panel and "Previous slide" / "Next slide" controls.
- FOLLOW section: a row of social icons + an Instagram profile with a grid of 9 posts.
- Corner radius: 0 or very small (boxy/minimal look — estimate).
- Shadows: no shadows observed.
- Footer: links in order, then a copyright line.

## §6 SECTION ORDER PER PAGE

### Homepage (https://pebblecraftnorth.example)
1. Header (logo "Pebble Craft North" left; nav "TOUR", "VIDEO", "STORE", "FOLLOW", "NEWSLETTER")
2. Hero (eyebrow "THE NEW RECORD"; H1 "WE WERE ONLY YOUNG"; button "OUT NOW")
3. "TOUR" (date list + "SHOW ALL DATES" / "SHOW FEWER DATES" button)
4. "VIDEO" (10-item carousel + "Previous slide" / "Next slide" controls)
5. "FOLLOW" (6 icon-only social links + Instagram profile "Pebble Craft North" / "@pebblecraftnorth" + 9 posts + "View on Instagram")
6. "NEWSLETTER" (iframe "Openstage Fan Signup")
7. Footer ("PRIVACY POLICY", "COOKIE POLICY", "TERMS", "ACCESSIBILITY STATEMENT", "DECLARATION OF RIGHTS RESERVATION", "© 2026 Pebble Craft North RECORDS")

### Store (https://pebblecraftnorth.example — external)
1. Product catalogue (12 in-stock products with GBP prices — see §7.7)
2. Out-of-stock catalogue items (supplement, not the product list — see §7.8)

### Site 404 (/pricing, /about, /blog, /contact, /careers)
1. Header (same)
2. Title "Page Not Found - Pebble Craft North" + 404 text
3. Footer (same)

## §7 PER SECTION

### 7.1 Header (all pages)
- Left: logo "Pebble Craft North".
- Right, in order: "TOUR", "VIDEO", "STORE", "FOLLOW", "NEWSLETTER".
- "STORE" points to https://pebblecraftnorth.example (external).
- "TOUR", "VIDEO", "FOLLOW", "NEWSLETTER" are homepage section anchors.
- Behaviour on scroll: not recorded.

### 7.2 Hero (homepage)
- Eyebrow: "THE NEW RECORD".
- H1: "WE WERE ONLY YOUNG".
- Button: "OUT NOW" → https://pebblecraftnorth.example (external; not clicked during observation).
- The hero photo is replaced with a labelled block in the replica (the original photo is not copied).

### 7.3 "TOUR" (homepage)
- Title: "TOUR".
- 16 dates after clicking "SHOW ALL DATES" (the button then changes to "SHOW FEWER DATES").
- NO ticket prices are shown on the homepage.
- Exact list (date — city, country / city, venue — button):

| # | Date | City, country | City, venue | Button |
|---|---|---|---|---|
| 1 | THURSDAY, NOVEMBER 26TH, 2026 | Bruxelles, Belgium | Brussels, Ancienne Belgique | Notify Me |
| 2 | SATURDAY, NOVEMBER 28TH, 2026 | Hamburg, Germany | Hamburg, Grosse Freiheit | TICKETS |
| 3 | SUNDAY, NOVEMBER 29TH, 2026 | Berlin, Germany | Berlin, Huxleys | TICKETS |
| 4 | MONDAY, NOVEMBER 30TH, 2026 | Frankfurt Am Main, Germany | Frankfurt, Batschkapp | TICKETS |
| 5 | WEDNESDAY, DECEMBER 2ND, 2026 | Zurich, Switzerland | Zurich, X-Tra | tickets |
| 6 | THURSDAY, DECEMBER 3RD, 2026 | Milano, Italy | Milan, Alcatraz | TICKETS |
| 7 | SATURDAY, DECEMBER 5TH, 2026 | Karlín, Czechia | Prague, Forum Karlin | tickets |
| 8 | SUNDAY, DECEMBER 6TH, 2026 | Wien, Austria | Vienna, Gasometer | TICKETS |
| 9 | TUESDAY, DECEMBER 8TH, 2026 | München, Germany | Munich, Muffathalle | TICKETS |
| 10 | WEDNESDAY, DECEMBER 9TH, 2026 | Köln, Germany | Cologne, Carlwerk Victoria | TICKETS |
| 11 | THURSDAY, DECEMBER 10TH, 2026 | Utrecht, Netherlands | Utretch, Tivoli | tickets |
| 12 | SATURDAY, DECEMBER 12TH, 2026 | London, United Kingdom | London, Roundhouse | TICKETS |
| 13 | MONDAY, DECEMBER 14TH, 2026 | Glasgow, United Kingdom | Glasgow, 02 Academy | tickets |
| 14 | TUESDAY, DECEMBER 15TH, 2026 | Manchester, United Kingdom | Manchester, Albert Hall | TICKETS |
| 15 | WEDNESDAY, DECEMBER 16TH, 2026 | London, United Kingdom | O2 Shepherds Bush Empire | tickets |
| 16 | FRIDAY, DECEMBER 18TH, 2026 | Dublin, Ireland | Dublin, 3arena | tickets |

- Spelling note: date #11 is spelled "Utretch" in the venue link — replicate it as-is, do NOT "fix" it.
- Date #1 is the only date without "TICKETS" (its button is "Notify Me").
- Date #15 comes with a truncated bag-policy note beginning "Security -- Bag Policy: Large bags including rucksacks are not allowed." (full text not recorded).
- The number of dates shown BEFORE clicking "SHOW ALL DATES" is not recorded.
- All "TICKETS" / "tickets" / "Notify Me" links were NOT clicked — their destinations are unverified.

### 7.4 "VIDEO" (homepage)
- Title: "VIDEO".
- 10-item carousel; controls "Previous slide" / "Next slide" (labels "prev" / "next").
- There is NO `<video>` element in the homepage content, and no video plays.
- NO autoplay was observed and NO duration is shown for any video.
- The 10 items, each a thumbnail button labelled "Play: …":

| # | Video title |
|---|---|
| 1 | We Were Only Young (Official Music Video) |
| 2 | Saving Grace (Official Video) |
| 3 | Sometimes (Official video) |
| 4 | Wherever You Are (Official Video) |
| 5 | Wherever You Are (Live in Newcastle, UK) |
| 6 | Wherever You Are (Live in Leeds, UK) |
| 7 | Wherever You Are (Official Lyric Video) |
| 8 | 2019 Wrap Video |
| 9 | Pebble Craft North in India 2019 |
| 10 | Love Will Set You Free (Official Video) |

- The Play buttons were NOT clicked; in the replica, video items are shown as labelled panels, NOT `<video>` elements.

### 7.5 "FOLLOW" (homepage)
- Title: "FOLLOW".
- Six icon-only social links, in order:

| # | Social | URL |
|---|---|---|
| 1 | Facebook | https://pebblecraftnorth.example |
| 2 | X | https://pebblecraftnorth.example |
| 3 | TikTok | https://pebblecraftnorth.example |
| 4 | Spotify | https://pebblecraftnorth.example |
| 5 | Instagram | https://pebblecraftnorth.example |
| 6 | YouTube | https://pebblecraftnorth.example |

- Instagram profile: "Pebble Craft North" / "@pebblecraftnorth", 9 posts, with captions (summarised):
  1. "What an amazing night Utrecht!"
  2. "Paris, what a way to start the final leg of our farewell tour!"
  3. "Thank you for having me @mylessmithuk!"
  4. "As we head into the final month of Pebble Craft North…"
  5. "❤️"
  6. "We can't believe we'll be doing this for the last time next month!"
  7. "Who remembers this one? Acoustic version of High Hopes in Paris, 2013!"
  8. "Love moments like this…"
  9. "Cannot wait to hear all your voices again soon!"
- Link: "View on Instagram" → https://pebblecraftnorth.example
- The Instagram posts were NOT clicked.

### 7.6 "NEWSLETTER" (homepage)
- Title: "NEWSLETTER".
- Iframe "Openstage Fan Signup": "Pebble Craft North Newsletter", "Enter your email to get first access to tours, merch, new music and more.", field "Email", button "Continue", links "Privacy notice" and "Powered by Openstage © 2026".
- The form was NOT filled or submitted.
- The full iframe flow beyond the visible Email/Continue fields is NOT verified.
- In the replica, the form is shown as a labelled panel (not the real iframe); submission is prevented and labelled with an honest note.

### 7.7 Store — in-stock product catalogue (https://pebblecraftnorth.example)
- Catalogue prices (GBP, in stock) — NOT live storefront prices: these prices were NOT read visually on the storefront page; document them as catalogue prices, not live prices.
- NO shipping cost, tax, or other fee is shown.

| # | Product | Price | Sizes |
|---|---|---|---|
| 1 | We Were Only Young - Store Exclusive Split Colour LP | £25.99 | — |
| 2 | We Were Only Young - CD | £14.99 | — |
| 3 | Pebble Craft North - Black Tee | £29.99 | S/M/L/XL |
| 4 | We Were Only Young - Black Vinyl | £25.99 | — |
| 5 | We Were Only Young - Digital Download | £11.99 | — |
| 6 | Pebble Craft North - Tote Bag | £14.99 | — |
| 7 | Vinyl Collector Bundle | £45.00 | — |
| 8 | Store Exclusive Vinyl + Tee Bundle | £45.00 | S–XL |
| 9 | Store Exclusive Vinyl + CD Bundle | £35.00 | — |
| 10 | Store Exclusive Vinyl + Tote Bundle | £35.00 | — |
| 11 | CD + Tee Bundle | £36.00 | S–XL |
| 12 | Our Roots Run Deep - Digital Download | £10.00 | — |

### 7.8 Store — out-of-stock catalogue items (supplement, not the product list)
- Out-of-stock items listed in the catalogue as a supplement: £20.00 ("Silver Logo | T-shirt", "Ready To Change | T-shirt", "Logo T-shirt"; also the list price for the "Politics of Living" vinyl, 2018/2019 Tour Tees and "Ladies Tank Top"), £30.00 ("Repeat Logo T-shirt - White"), £7.00 ("Logo Patch"), £5.00 ("Politics of Living 'Live to Vinyl' | 10\" Blue Vinyl", "Politics Of Brewing | Mug"), £15.00 (list price for "Brother | Mug" and "Politics Of Brewing | Mug"), £10.00 (several out-of-stock items, including "Our Roots Run Deep - CD", "Politics Of Living | Vinyl", tour tees, "Brother | Mug", "Ladies Tank Top").

### 7.9 Footer (all pages)
- In order: "PRIVACY POLICY" (https://pebblecraftnorth.example), "COOKIE POLICY" (https://pebblecraftnorth.example), "TERMS" (https://pebblecraftnorth.example), "ACCESSIBILITY STATEMENT", "DECLARATION OF RIGHTS RESERVATION", "© 2026 Pebble Craft North RECORDS".
- The destinations of "ACCESSIBILITY STATEMENT" and "DECLARATION OF RIGHTS RESERVATION" are not recorded (not clicked).
- There is NO email address or phone number in the footer (or anywhere else on the homepage).

### 7.10 Site 404 page (/pricing, /about, /blog, /contact, /careers)
- Title: "Page Not Found - Pebble Craft North".
- Text: "The page you are looking for is no longer here, or never existed in the first place (bummer)."
- No redirect; all five URLs use the same 404 title and text.
- No full-page loading screen / preloader / spinner on any 404 page.

## §8 COMPONENTS & INTERACTIONS

- "SHOW ALL DATES" button: clicking it shows 16 dates and the button label changes to "SHOW FEWER DATES"; clicking again hides the extra dates (toggle behaviour in the replica; the initial count before clicking is not recorded).
- VIDEO carousel: the "Next slide" control advances the slide manually (verified: the main slide changed to "Pebble Craft North IN INDIA 2019", item 9 of 10); the "Previous slide" control exists but was not clicked during observation.
- Video Play buttons ("Play: …"): present on every video thumbnail; NOT clicked; no video plays.
- Newsletter iframe: a circular loading spinner was visible in the "Openstage Fan Signup" area when first scrolled to, then it changed into the email form; its duration was not measured.
- "OUT NOW", "TICKETS" / "tickets" / "Notify Me", social links, footer policy links, Instagram posts, store products, cart/checkout: NOT clicked; behaviour unverified.
- Newsletter form: "Email" field and "Continue" button visible; NOT filled or submitted.
- No cookie banner, pop-up, or modal appeared on the homepage or on any of the five 404 pages.
- No contact form.
- No `<video>` element.
- No full-page loading screen / preloader / spinner when the homepage loads (it renders directly).

## §8A TABEL ANIMASI / GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader / preloader saat halaman dimuat | Load halaman | Tidak ada loading screen full-page, preloader, atau spinner yang terlihat saat homepage dimuat; halaman langsung ter-render | tidak tercatat | X |
| 2 | Spinner loading di iframe newsletter | Scroll ke section NEWSLETTER | Spinner loading melingkar terlihat di area "Openstage Fan Signup" saat pertama kali di-scroll ke sana, lalu berubah menjadi form email | tidak tercatat | V |
| 3 | Carousel VIDEO maju saat "Next slide" diklik | Klik | Slide utama berubah menjadi "Pebble Craft North IN INDIA 2019" (item 9 dari 10) | tidak tercatat | V |
| 4 | Carousel VIDEO mundur saat "Previous slide" diklik | Klik | Kontrol "Previous slide" ada (label "prev"); tidak diklik saat observasi, jadi perubahan slide tidak teramati | tidak tercatat | B |
| 5 | Carousel VIDEO auto-advance | Otomatis / waktu | Tidak ada auto-advance yang teramati selama beberapa menit observasi; slide tetap diam sampai diklik | tidak tercatat | X |
| 6 | Tombol "SHOW ALL DATES" mengubah daftar tour dan labelnya | Klik | Daftar tour menampilkan 16 tanggal dan label tombol berubah menjadi "SHOW FEWER DATES" | tidak tercatat | V |
| 7 | Marquee / ticker berjalan | Otomatis | Tidak ada marquee yang teramati di homepage | tidak tercatat | X |
| 8 | Animated counter / angka menghitung naik | Scroll | Tidak ada animated counter yang teramati di homepage | tidak tercatat | X |
| 9 | Video autoplay / pemutaran video | Otomatis | Tidak ada elemen `<video>` di konten halaman homepage dan tidak ada video yang diputar | tidak tercatat | X |
| 10 | Tombol Play video ("Play: …") memutar video | Klik | Tombol Play ada di tiap thumbnail video; tidak diklik, jadi perilaku setelah diklik tidak teramati | tidak tercatat | B |
| 11 | Scroll reveal section saat scroll | Scroll | Scroll reveal tidak terverifikasi sebagai efek gerakan yang berbeda | tidak tercatat | B |
| 12 | Header sticky / menyusut saat scroll | Scroll | Perilaku header saat scroll tidak tercatat | tidak tercatat | B |
| 13 | Animasi hover baris tanggal tour | Hover | Tidak ada animasi hover yang teramati; hover tidak diuji | 300ms ease (transition umum tautan .3s, CSS) | B |
| 14 | Animasi hover tombol "OUT NOW" | Hover | Tidak ada animasi hover yang teramati; hover tidak diuji | 150ms linear (.x-btn, CSS) | B |
| 15 | Animasi hover ikon sosial FOLLOW | Hover | Tidak ada animasi hover yang teramati; hover tidak diuji | 300ms ease (transition umum tautan .3s, CSS) | B |
| 16 | Animasi hover link footer | Hover | Tidak ada animasi hover yang teramati; hover tidak diuji | 300ms ease (transition umum tautan .3s, CSS) | B |
| 17 | Alur submit form newsletter (setelah "Continue") | Klik | Field "Email" dan tombol "Continue" terlihat; form tidak diisi atau dikirim, jadi alur setelah submit tidak teramati | tidak tercatat | B |
| 18 | Animasi masuk teks hero | Load halaman | Tidak ada animasi masuk teks hero yang teramati | tidak tercatat | B |

Documented: 3 movement(s). Not observed: 15 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://pebblecraftnorth.example — dicek terminal 27 Nov 2026, homepage 216.963 byte, CSS 6 file, total 290.282 karakter (integrity-light.css 193.046; wpz-insta 65.683; swiper 15.563; google-fonts 8.808; magnific-popup 6.951; pro-child 225) + 7 blok <style> inline total 41.019 karakter.
- Font: Kanit + Lato (Google Fonts; Kanit 400/700, Lato 400/700); FontAwesome (ikon). Tidak ada file woff2 di HTML mentah.
- Warna token: #fff, #272727 (teks), #ff2a13 (merah tombol .x-btn), #262626, #f2f2f2.
- Prompt box / elemen utama: H1 `<h1 class="x-text-content-text-primary">We Were Only Young</h1>`, .h1 font-size 400%; tombol .x-btn transition all .15s linear; .x-slider-scroll-bottom transition all .3s ease; video di lightbox Instagram `<video controls muted preload="none">` (6 buah, di dalam swiper-slide wpz-insta-lightbox-item — video Instagram, bukan konten situs); iframe newsletter Openstage (eksternal, src Pebble Craft North.os.fan) — spinner di dalamnya BUKAN dari CSS situs ini.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi umum tautan/tombol | 300ms | ease | integrity-light.css (42x) |
  | Tombol .x-btn | 150ms | linear | integrity-light.css |
  | Transisi umum lain | 200ms / 250ms / 750ms / 1s | ease / ease-in-out | integrity-light.css |
  | Spinner tema xLoader | 2s infinite | ease-in-out | integrity-light.css |
  | Spinner form xCF7Spin | 1.25s infinite | linear | integrity-light.css |
  | Spinner Swiper preloader | 1s infinite | linear | swiper.css |
  | Shimmer lightbox Instagram | 1.5s infinite | ease-in-out | wpz-insta.css |
  | Easing tersering | — | ease (72x), linear (28x), cubic-bezier(.215,.61,.355,1) (7x) | CSS tema |
  | Keyframes lain (fadeIn, bounce, slideIn, dsb.) | pustaka animate.css bawaan tema; pemakaiannya tidak terpetakan ke gerakan §8A | — | integrity-light.css |
- Layout & mobile: breakpoint max-width 978.98/766.98/479.98px (tema X); radius tersering 4px (27x), 3px, 50%; font-size tersering 14px, 13px; prefers-reduced-motion: reduce ada (1 aturan).
- Yang BELUM TERAMATI: durasi pergantian slide carousel VIDEO (diatur JS Swiper, bukan CSS); durasi spinner iframe newsletter (iframe eksternal Openstage); durasi animasi masuk teks hero; durasi scroll-reveal; durasi auto-advance carousel (tidak ada di CSS).


## §9 FLOWS

- Observed flow: reading navigation of the homepage (scroll Hero → TOUR → VIDEO → FOLLOW → NEWSLETTER → footer); click "SHOW ALL DATES" → 16 dates shown, label becomes "SHOW FEWER DATES"; click "Next slide" → video slide changes to item 9.
- Newsletter flow: only the "Email" field and "Continue" button were visible; the full iframe flow beyond that is NOT verified (form not filled/submitted).
- "OUT NOW", "TICKETS" / "tickets" / "Notify Me", Play video, store products, cart/checkout flows: unverified (not clicked).
- Contact flow: no contact page or contact form; the nearest equivalents are the NEWSLETTER section on the homepage (https://pebblecraftnorth.example) and the FOLLOW social links.
- No sign-in, purchase, or form-submission flow was observed.

## §10 RESPONSIVE

- Observation was desktop viewport only (live desktop browser). Mobile/tablet layout is NOT verified — do not guess it.
- The replica uses a generic responsive layout (grid narrows, tour rows stack on small screens) as a practical approach; the original responsive behaviour is not recorded.

## §11 WHAT DOES NOT EXIST

- No subscription plan / pricing / billing toggle / free plan / trial.
- No ticket prices on the homepage.
- No price, currency, or fee on pebblecraftnorth.example itself.
- No shipping cost, tax, or other fee shown.
- No About, blog/news, contact, or careers page (all 404).
- No contact form; no email address or phone number anywhere observed.
- No cookie banner, pop-up, or modal.
- No full-page loading screen / preloader / spinner when the homepage loads.
- No `<video>` element; no video plays; no autoplay; no video durations.
- No marquee, animated counter, or carousel auto-advance.
- No checkout/ticket page in the replica (ticket links point to the original URLs / are labelled honestly).

## §12 WHAT IS STILL UNCERTAIN

- Mobile/tablet layout.
- The number of tour dates shown before clicking "SHOW ALL DATES".
- The full text of the bag-policy note for 16 December 2026 (only its opening was recorded).
- The destinations of the "TICKETS" / "tickets" / "Notify Me", "OUT NOW", social, footer policy, Instagram post, Play video, store product, and cart/checkout links (none were clicked).
- Whether the store catalogue prices match the live storefront display, and shipping/tax.
- The full newsletter iframe flow beyond the visible Email/Continue fields.
- The destinations of the footer links "ACCESSIBILITY STATEMENT" and "DECLARATION OF RIGHTS RESERVATION".
- Any page beyond the homepage, the five tested URLs, and the store catalogue.
- Hex colours and font names are estimates, not stylesheet values.
- The duration of every movement: not recorded (not measured).
