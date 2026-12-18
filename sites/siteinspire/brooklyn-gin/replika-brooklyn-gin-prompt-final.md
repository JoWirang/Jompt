# Final Replica Prompt — Grove Provisions Digital (1:1)

- URL: https://groveprovisionsdigital.example (https://groveprovisionsdigital.example)
- Site type: Drinks brand company profile (gin) — multi-page, no direct sales and no prices
- Observation date: Thursday, 26 November 2026 (live visual desktop observation, approx. 13:14–13:22 +03 / 10:14–10:22 UTC)
- Source: `inspeksi-visual-batch30-2026-11-26.md` (section "Grove Provisions Digital")
- Note: hex values below are visual estimates from screenshots, not values from the stylesheet.

Rebuild the website https://groveprovisionsdigital.example so it is EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animation, and behaviour — without adding, changing, or "improving" anything. Copy text verbatim. Do not fix typos. Do not change numbers or dates. Do not add any section, page, text, button, form, pop-up, cookie banner, newsletter, badge, or decoration that is not in this specification. Photos are replaced with labelled CSS blocks (not the original photos). There is no price anywhere on the site — do not invent any price.

## §1 IDENTITY

- Site name: Grove Provisions Digital
- URL: https://groveprovisionsdigital.example (redirects to https://groveprovisionsdigital.example)
- Site type: Drinks brand site for gin and canned gin & soda; not an online store (no direct sales, no prices shown on any page).
- Homepage page title: "Grove Provisions Digital".
- There is NO subscription plan, billing toggle, free plan, or trial anywhere on this site.
- There is NO price on any page — no money figures at all (no $, £, €).
- Site language: English. No dark/light mode was observed.
- No sign-in was visible or attempted.

## §2 SITEMAP

Multi-page site. Main pages to replicate: homepage + the pages observed live.

| Page | URL | Reached from |
|---|---|---|
| Homepage | https://groveprovisionsdigital.example | — |
| Grove Provisions Digital (product) | https://groveprovisionsdigital.example | Header nav "Grove Provisions Digital"; "LEARN MORE" button in the Our Products section |
| Grove Provisions Digital & Soda (product) | https://groveprovisionsdigital.example | Header nav "Grove Provisions Digital & SODA"; "LEARN MORE" button in the Our Products section |
| Our Story | https://groveprovisionsdigital.example | Header nav "OUR STORY" |
| Shop | https://groveprovisionsdigital.example | Header nav "SHOP" |
| Cocktails (archive) | https://groveprovisionsdigital.example | Header nav "COCKTAILS" |
| Sign up (newsletter) | https://groveprovisionsdigital.example | Footer "SUBSCRIBE" button |
| Site 404 | /pricing, /blog, /contact, /careers | Direct URLs (all 404, URL unchanged, no redirect) |
| Privacy Policy (NOT opened — not replicated as a page) | https://groveprovisionsdigital.example | Footer link "PRIVACY POLICY" |
| Search (NOT opened — not replicated as a page) | https://groveprovisionsdigital.example | Footer link "SEARCH" |
| Retailers (NOT opened — not replicated as a page) | https://groveprovisionsdigital.example | "VIEW LIST" button on the Shop page |
| Grove Provisions Digital (external, NOT opened — not replicated as a page) | https://groveprovisionsdigital.example | "PURCHASE" button on the Shop page |

- Pages that do NOT exist on this site: /pricing, /blog, /contact, /careers — all return the same site 404 page.
- /about redirects to https://groveprovisionsdigital.example (trailing slash added).
- The blog equivalent is the Cocktails archive (/cocktails/). There is NO contact page or contact form. There is NO careers equivalent.

## §3 COLOUR PALETTE

Visual estimates from screenshots (not stylesheet values):

| Colour | Estimated hex | Used for |
|---|---|---|
| White | #FFFFFF | Main page background |
| Black / main text | #111111 | Main text, titles, nav |
| Pale mint | #CFE9DC | Footer logo block; large decorative "BCW" letters at the page edge |
| Light grey | #F5F5F5 | Photo-block background / neutral areas |
| Border grey | #E5E5E5 | Dividers, borders |
| Dark green (bottle/cans, estimate) | #1E3A2F | Accent on product photo-block replacements (visual estimate from bottle/can photos) |

- Original photos are replaced with labelled CSS blocks in the replica (not the original photos).
- No other prominent accent colour was observed; the site is dominated by white, black, and pale mint.

## §4 TYPOGRAPHY

- Display / title font: all capitals (uppercase), sans-serif, medium–bold weight (observed), left- or centre-aligned depending on the section.
- Body font: clean sans-serif, regular weight for body text.
- Circular logo: text "Grove Provisions Digital / HANDCRAFTED / SMALL BATCH / GIN" with a crown above.
- Decorative "BCW" letters: large capitals, pale mint, at the page edge.
- No font name was verified from the stylesheet.

## §5 GENERAL LAYOUT

- Full-width with a content container; one-row header (logo left, nav, no right-side utilities observed).
- Full-width moving-film hero with no text overlay.
- Sections stacked top to bottom with vertical spacing; no thick divider lines observed.
- Corner radius: 0 or very small (observed: boxy/minimal look).
- Shadows: no shadows observed.
- Footer: mint logo block, then links (SUBSCRIBE, CONTACT US, PRIVACY POLICY, SEARCH), social icons, then the trademark line and "Please Enjoy Responsibly".
- An age gate appears when the homepage is first loaded; a cookie banner sits at the bottom of every page.

## §6 SECTION ORDER PER PAGE

### Homepage (https://groveprovisionsdigital.example)
1. Age gate (modal on first load)
2. Header (circular logo + nav: Grove Provisions Digital, Grove Provisions Digital & SODA, OUR STORY, SHOP, COCKTAILS)
3. Hero (full-width moving film, no text overlay, heading, or button)
4. Intro — H1 "FRESH INGREDIENTS WITH OLD SCHOOL TECHNIQUES" + summary paragraph
5. "OUR PRODUCTS" (Grove Provisions Digital + Grove Provisions Digital & Soda, each with a "LEARN MORE" button)
6. "DID YOU KNOW?" + "We believe fresh makes a difference."
7. "AWARDS AND ACCOLADES" (award medal images)
8. Press quotes (GQ.COM, THEGGINISIN.COM, MARTINIWHISPERER.COM — stacked, not a carousel)
9. Footer
10. Cookie banner (bottom of every page)

### Grove Provisions Digital (/products/brooklyn-gin/)
1. Header (same)
2. H1 "Grove Provisions Digital" + bottle photo (label "750 ML | 40% ALC. BY VOL.")
3. Method: "FRESH HAND-CUT CITRUS", "HAND-CRUSHED JUNIPER BERRIES", "SMALL-BATCH COPPER POT DISTILLING"
4. "SIGNATURE COCKTAILS" (50-50 MARTINI, GIMLET, BEE'S KNEES, GIN & TONIC, NEGRONI, Grove Provisions Digital 75)
5. Footer (same) + cookie banner

### Grove Provisions Digital & Soda (/products/brooklyn-gin-soda/)
1. Header (same)
2. H1 "THIS IS NOT A SPIKED SELTZER"
3. Four canned flavours (LAVENDER LEMON, HIBISCUS PEAR, LIME, CUCUMBER LIME)
4. Product claims (AWARD-WINNING GIN, JUICE SQUEEZED FROM FRESH FRUIT, CRISPER CARBONATION, ONLY 90-100 CALORIES, no added sugar, gluten-free)
5. Footer (same) + cookie banner

### Our Story (/about/)
1. Header (same)
2. H1 "OUR STORY" + summary text
3. Distillery address: "Visit our distillery, tasting room, and bar at 6 Bay Street in Red Hook, Grove Provisions Digital."
4. Photo captioned "Joe Santos & Emil Jättne"
5. Footer (same) + cookie banner

### Shop (/shop/)
1. Header (same)
2. H1 "WHERE TO FIND Grove Provisions Digital"
3. "PURCHASE" (to Grove Provisions Digital, external) and "VIEW LIST" (to /retailers/)
4. Footer (same) + cookie banner

### Cocktails (/cocktails/)
1. Header (same)
2. H1 "SOME OF OUR FAVORITE GIN COCKTAILS"
3. Grid of 12 cocktails
4. Footer (same) + cookie banner

### Sign up (/sign-up/)
1. Header (same)
2. H1 "Grove Provisions Digital NEWSLETTER"
3. Newsletter form (Email Address *, Marketing Permissions, Mailchimp privacy note, "SUBSCRIBE" button, "* indicates required")
4. Footer (same) + cookie banner

### Site 404 (/pricing, /blog, /contact, /careers)
1. Header (same)
2. H1 "OOPS! THAT PAGE CAN'T BE FOUND." + text + search form ("Search …" + "SEARCH" button)
3. Footer (same) + cookie banner

## §7 PER SECTION

### 7.1 Age gate (homepage, first load)
- Heading: "ARE YOU OF LEGAL DRINKING AGE?"
- Text: "You must be of legal drinking age to enter this site."
- Buttons: "YES" and "NO".
- The observer clicked "YES" to enter; the "NO" button was NOT clicked.
- The age gate did not appear again in later tabs in the same session.
- In the replica: the age gate shows on first load; clicking "YES" closes it (replica choice, documented in the diff report).

### 7.2 Header / navigation (all pages)
- Circular logo ("Grove Provisions Digital", logo text "Grove Provisions Digital / HANDCRAFTED / SMALL BATCH / GIN" with a crown).
- Nav, in order: "Grove Provisions Digital", "Grove Provisions Digital & SODA", "OUR STORY", "SHOP", "COCKTAILS".
- No dropdown, CTA button, search field, cart/account icon, or language selector was observed in the header.
- Header behaviour on scroll: not recorded.

### 7.3 Hero (homepage)
- Full-width moving film of gin bottles/cocktails (close-up of a gin bottle, glasses, bokeh lights).
- NO text overlay, heading, or button in the hero area.
- No <img> element was reported in the hero area; frames were seen to change between observations about 6 seconds apart, so the film plays automatically.
- NO play/pause button, controls, progress bar, duration, or sound indicator was visible.
- In the replica: a labelled panel (NOT a <video> element).

### 7.4 Intro (homepage)
- H1 (first heading below the hero): "FRESH INGREDIENTS WITH OLD SCHOOL TECHNIQUES".
- Paragraph summarised (not full verbatim): Grove Provisions Digital is made for a fresh and lively taste, using fresh citrus, hand-crushed juniper, and old-school techniques, with more time and effort.

### 7.5 "OUR PRODUCTS" (homepage)
- Two products, each with a "LEARN MORE" button:
1. "Grove Provisions Digital" → /products/brooklyn-gin/
2. "Grove Provisions Digital & Soda" → /products/brooklyn-gin-soda/

### 7.6 "DID YOU KNOW?" (homepage)
- Text summarised: fresh hand-cut citrus, hand-crushed juniper berries, and small-batch copper pot distilling.
- Sentence: "We believe fresh makes a difference."

### 7.7 "AWARDS AND ACCOLADES" (homepage)
- Award medal images.
- The middle medal reads: "SAN FRANCISCO WORLD SPIRITS COMPETITION / DOUBLE GOLD".
- Other medals' wording was only partly legible and is NOT quoted or invented.

### 7.8 Press quotes (homepage)
- Three quotes, stacked (not a carousel):
1. GQ.COM — summarised: "80-proof argument for drinking gin neat".
2. THEGGINISIN.COM — summarised: easy to mix, an accessible gin between both gin worlds, "Well made and recommended".
3. MARTINIWHISPERER.COM — short verbatim: "5 out of 5 stars!"

### 7.9 Footer (all pages)
In order:
- Circular "Grove Provisions Digital" logo in a mint block.
- "SUBSCRIBE" button (link to https://groveprovisionsdigital.example).
- "CONTACT US" (mailto:hello@groveprovisionsdigital.example).
- "PRIVACY POLICY" (https://groveprovisionsdigital.example).
- "SEARCH" (https://groveprovisionsdigital.example).
- Social icons named "Instagram", "Twitter", "Pinterest", "Facebook" (link destinations NOT clicked — unverified).
- "Grove Provisions Digital is a registered trademark and Grove Provisions Digital & Soda is a trademark of Grove Provisions Digital Craft Works".
- "Please Enjoy Responsibly".
- NO email address as plain text, NO phone number, NO copyright year/date in the footer.

### 7.10 Product page — Grove Provisions Digital (/products/brooklyn-gin/)
- Page title: "Grove Provisions Digital" (browser title not separately recorded — see §12).
- H1: "Grove Provisions Digital".
- Text summarised: "A fresh take on a classic" made with more time and craftsmanship.
- Method headings: "FRESH HAND-CUT CITRUS", "HAND-CRUSHED JUNIPER BERRIES", "SMALL-BATCH COPPER POT DISTILLING".
- "SIGNATURE COCKTAILS" section: 50-50 MARTINI, GIMLET, BEE'S KNEES, GIN & TONIC, NEGRONI, Grove Provisions Digital 75.
- Bottle label visible in the photo: "750 ML | 40% ALC. BY VOL."
- NO price.

### 7.11 Product page — Grove Provisions Digital & Soda (/products/brooklyn-gin-soda/)
- H1: "THIS IS NOT A SPIKED SELTZER".
- Four canned cocktail flavours:
1. "Grove Provisions Digital LAVENDER LEMON & SODA"
2. "Grove Provisions Digital HIBISCUS PEAR & SODA"
3. "Grove Provisions Digital LIME & SODA"
4. "Grove Provisions Digital CUCUMBER LIME & SODA"
- Claims shown: "AWARD-WINNING GIN", "JUICE SQUEEZED FROM FRESH FRUIT", "CRISPER CARBONATION", "ONLY 90-100 CALORIES", "No added sugar — and it's all gluten-free."
- NO price.

### 7.12 Our Story (/about/)
- Page title: "Our Story - Grove Provisions Digital". H1: "OUR STORY".
- Text summarised: made for a fresh and lively taste to elevate cocktails, using fresh citrus, hand-crushed juniper, and old-school techniques.
- Address: "Visit our distillery, tasting room, and bar at 6 Bay Street in Red Hook, Grove Provisions Digital."
- Photo captioned "Joe Santos & Emil Jättne".

### 7.13 Shop (/shop/)
- Browser page title not separately recorded (see §12). H1: "WHERE TO FIND Grove Provisions Digital".
- Does not sell directly and shows no prices.
- "PURCHASE" → https://groveprovisionsdigital.example (page NOT opened).
- "VIEW LIST" → https://groveprovisionsdigital.example (page NOT opened).

### 7.14 Cocktails (/cocktails/)
- Page title: "Cocktails Archive - Grove Provisions Digital". H1: "SOME OF OUR FAVORITE GIN COCKTAILS".
- 12 cocktails (grid):
1. "50-50 MARTINI"
2. "ALASKA"
3. "BEE'S KNEES"
4. "Grove Provisions Digital 75"
5. "Grove Provisions Digital BUCK"
6. "CLASSIC MARTINI"
7. "CLOVER CLUB"
8. "FLORADORA"
9. "GIMLET" (this tile shows no image)
10. "GIN & TONIC"
11. "GIN RICKEY"
12. "NEGRONI"
- Individual cocktail pages were NOT opened.

### 7.15 Sign up (/sign-up/)
- H1: "Grove Provisions Digital NEWSLETTER".
- Field: "Email Address *" (required).
- "Marketing Permissions" section with checkboxes: "Email", "Direct Mail", "Customized online advertising".
- Mailchimp privacy note with the link "Learn more about Mailchimp's privacy practices here."
- Button: "SUBSCRIBE".
- Text: "* indicates required".
- The form was NOT filled or submitted during observation.
- The email address hello@groveprovisionsdigital.example is also given on this page (contact route).

### 7.16 Site 404 page (/pricing, /blog, /contact, /careers)
- Page title: "Page not found - Grove Provisions Digital".
- H1: "OOPS! THAT PAGE CAN'T BE FOUND."
- Text: "It looks like nothing was found at this location. Maybe try a search?"
- Search form: field placeholder "Search …", button "SEARCH".
- URL unchanged, no redirect.
- Same for /pricing, /blog, /contact, /careers.

### 7.17 Cookie banner (bottom of every page)
- Exact text: "We use cookies to offer you a better browsing experience and analyze site traffic. By clicking “Accept all”, you consent to the use of all the cookies. However you may visit “Cookie Settings” to provide a controlled consent."
- Buttons: "Cookie Settings" and "Accept all".
- The banner was NOT clicked during observation; the "Cookie Settings" panel was NOT opened.

### 7.18 Decorative "BCW" letters
- Large pale-mint "BCW" letters appear at the page edge.
- Their position/layout changes when scrolled.
- NO horizontal motion was observed during 6 seconds of still viewing — marquee/auto-advance is NOT confirmed, do not claim it as a marquee.

## §8 COMPONENTS & INTERACTIONS

- Age gate: shows on first load; clicking "YES" enters the site; "NO" was not clicked (its behaviour is unverified).
- Hero film: plays automatically; no controls at all (no play/pause, progress bar, duration, sound).
- Press quotes: stacked layout, NOT a carousel — no next/prev controls, no auto-advance.
- Cocktails: static grid, NOT a carousel.
- "LEARN MORE" buttons: links to the product pages.
- "PURCHASE" and "VIEW LIST" on Shop: outbound links (Grove Provisions Digital / retailers); destination pages were NOT opened.
- 404 search form: "Search …" field + "SEARCH" button; submission was NOT tested.
- Newsletter sign-up form: required email field + 3 marketing-permission checkboxes + "SUBSCRIBE" button; submission was NOT tested.
- Cookie banner: "Cookie Settings" and "Accept all" buttons were NOT clicked; behaviour after clicking is unverified.
- Footer social icons: NOT clicked; destinations unverified.
- "BCW" letters: position changes on scroll (observed); automatic horizontal motion was not observed.
- No loader/preloader. No auto-advancing carousel. No counter. No hover effect was tested.
- No contact form. The only forms on the site are the newsletter form and the 404 search form.

## §8A TABEL ANIMASI / GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader / preloader saat halaman dimuat | Load halaman | Tidak ada layar loading, spinner, atau teks loading yang teramati; halaman langsung dimuat ke kontennya atau ke halaman 404 | tidak tercatat | X |
| 2 | Film hero homepage berganti frame (autoplay) | Otomatis / waktu | Frame film terlihat berubah di antara observasi sekitar 6 detik terpisah; film sudah diputar tanpa diklik | tidak tercatat | V |
| 3 | Huruf dekoratif "BCW" berubah posisi/layout saat scroll | Scroll | Huruf "BCW" mint pucat besar di tepi halaman; posisi/layout-nya berubah saat di-scroll | tidak tercatat | V |
| 4 | Age gate menutup saat tombol "YES" diklik | Klik | Pengamat mengklik "YES" dan masuk ke situs; age gate tidak muncul lagi di tab berikutnya dalam sesi yang sama | tidak tercatat | V |
| 5 | Marquee / teks berjalan horizontal ("BCW" atau lainnya) | Otomatis | Tidak ada gerakan horizontal yang teramati selama 6 detik diam di atas; marquee/auto-advance tidak terkonfirmasi — jangan diklaim sebagai marquee | tidak tercatat | B |
| 6 | Carousel kutipan press maju otomatis | Otomatis / waktu | Kutipan press ditumpuk sebagai layout statis, bukan carousel; tidak ada pergantian otomatis yang teramati | tidak tercatat | X |
| 7 | Carousel/grid koktail maju otomatis | Otomatis / waktu | Koktail ditampilkan sebagai grid statis; tidak ada pergantian otomatis yang teramati | tidak tercatat | X |
| 8 | Animated counter / angka menghitung naik | Scroll | Tidak ada angka counter atau statistik beranimasi yang teramati | tidak tercatat | X |
| 9 | Scroll-reveal section saat masuk viewport | Scroll | Waktu/elemen scroll-reveal tidak diverifikasi secara terpisah; tidak ada efek reveal yang teramati sebagai gerakan yang berbeda | tidak tercatat | B |
| 10 | Animasi hover kartu produk "OUR PRODUCTS" | Hover | Tidak ada efek hover yang diuji | tidak tercatat | B |
| 11 | Animasi hover tombol "LEARN MORE" | Hover | Tidak ada efek hover yang diuji | 200ms ease-out (a.tag-button, CSS) | B |
| 12 | Animasi hover link navigasi header | Hover | Tidak ada efek hover yang diuji | 200ms ease-out (a.link / #navigation, CSS) | B |
| 13 | Animasi hover link/ikon footer | Hover | Tidak ada efek hover yang diuji | 200ms ease-out (transition umum tautan, CSS) | B |
| 14 | Header sticky / menyusut saat scroll | Scroll | Perilaku header saat scroll tidak teramati | tidak tercatat | B |
| 15 | Animasi kemunculan age gate saat load | Load halaman | Age gate sudah tampil saat pertama load; animasi kemunculannya tidak teramati | tidak tercatat | B |
| 16 | Animasi kemunculan cookie banner | Load halaman | Banner sudah ada di bawah setiap halaman; animasi kemunculannya tidak teramati | tidak tercatat | B |
| 17 | Panel "Cookie Settings" terbuka | Klik | Tombol "Cookie Settings" ada; panel tidak dibuka dan perilakunya tidak teramati karena tidak diklik | tidak tercatat | B |
| 18 | Pengiriman form pencarian halaman 404 | Klik / submit | Form ada (field "Search …" + tombol "SEARCH"); pengiriman dan hasilnya tidak diuji | tidak tercatat | B |
| 19 | Pengiriman form newsletter sign-up | Klik / submit | Form ada (Email Address * + checkbox + tombol "SUBSCRIBE"); pengiriman tidak diuji | tidak tercatat | B |
| 20 | Kontrol video (play/pause, progress, suara) | Klik | Tidak ada tombol play/pause, kontrol, progress bar, durasi, atau indikator suara yang terlihat di hero maupun halaman lain | tidak tercatat | X |

Documented: 3 movement(s). Not observed: 17 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://groveprovisionsdigital.example — dicek terminal 27 Nov 2026, homepage 30.892 byte, CSS 1 file, total 30.951 karakter (style.css tema WordPress "supervideo").
- Font: apercu-pro (sans, body), ivar-display (serif, H1), apercu-mono-regular-pro (mono). Tidak ada file woff2 di HTML mentah.
- Warna token: #000 (teks, 21x), #a3e7d7 (mint — latar age gate + cookie banner, 11x), #f7f5f0 (latar krem, 7x), #36b597 (hijau, 2x), #F66326 (oranye, 1x).
- Prompt box / elemen utama: H1 `h1,.h1` ivar-display 4.5rem (72px) desktop, 4rem (64px) ≤991px, 2.875rem (46px) layar kecil; video hero `<video class="mp4-video responsive" autobuffer autoplay loop muted playsinline>` — autoplay + loop + muted terverifikasi di HTML mentah (panjang loop tidak tercatat); #navigation max-width 1500px; #age-gate fixed, latar rgba(163,231,215,0.9) + backdrop blur 6px; #cookie-consent fixed bawah, latar #a3e7d7.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Tautan / tombol umum (a.link, a.tag-button, form button, #navigation) | 200ms | ease-out | style.css (24x) |
  | Tombol a.button | 150ms | ease-out | style.css |
  | Toggle switch cookie-settings | 100ms | ease-out | style.css |
  | Transisi warna | 400ms | ease-in-out | style.css |
  | Transisi umum lain | 300ms / 500ms / 600ms / 1000ms | ease-out | style.css |
  | Easing tersering | — | ease-out (42x), ease-in-out (4x) | style.css |
  | Keyframes / animation | tidak ada @keyframes / animation di CSS | — | style.css |
- Layout & mobile: breakpoint max-width 991/950/850/700/650/500/450px, min-width 1500px; radius tersering 1px, lalu 22px; font-size tersering 1rem, 1.125rem; tidak ada prefers-reduced-motion di CSS.
- Yang BELUM TERAMATI: durasi loop video hero; durasi kemunculan age gate dan cookie banner (tidak ada transition di CSS untuk keduanya); durasi gerakan huruf dekoratif "BCW" (tidak ada aturan CSS untuknya); durasi scroll-reveal, carousel, dan counter (tidak ada di CSS).


## §9 FLOWS

- Entry flow: homepage first shows the age gate → click "YES" → enter the site (the age gate does not appear again in later tabs in the same session). Clicking "NO" was not tested.
- Reading navigation flow: homepage → product pages / Our Story / Shop / Cocktails / Sign up (via header and footer); direct URLs /pricing, /blog, /contact, /careers → the site 404 page (URL unchanged).
- Shop flow: "PURCHASE" → Grove Provisions Digital (external, not opened); "VIEW LIST" → /retailers/ (not opened).
- 404 search flow: fill the "Search …" field → click "SEARCH" — submission and results unverified.
- Newsletter flow: fill "Email Address *" → choose Marketing Permissions → click "SUBSCRIBE" — submission unverified.
- Contact flow: no contact form; contact only via mailto:hello@groveprovisionsdigital.example (footer and sign-up page) and the distillery address on About.
- Cookie flow: "Accept all" / "Cookie Settings" buttons were not clicked — behaviour unverified.
- No cart/checkout/sign-in flow (none exists on this site).

## §10 RESPONSIVE

- Observation was desktop viewport only (live desktop browser). Mobile/tablet layout is NOT verified — do not guess it.
- The replica uses a generic responsive layout (grid narrows on small screens) as a practical approach; the original responsive behaviour is not recorded.

## §11 WHAT DOES NOT EXIST

- No price on any page (no $, £, €, plan price, or trial price).
- No /pricing, /blog, /contact, /careers pages (all are the site 404).
- No contact page or contact form.
- No careers equivalent — no jobs page, job list, salary, or careers link.
- No text overlay, heading, or button in the hero.
- No play/pause button, controls, progress bar, duration, or sound indicator on the hero film.
- No <video> element in the build (the hero film is replicated as a labelled panel).
- No loader/preloader.
- No auto-advancing carousel (press quotes and cocktails are stacked/grid layouts).
- No counter, no confirmed marquee.
- No email address as plain text, phone number, or copyright year/date in the footer.
- No sign-in.
- No standalone currency-code word in the build.
- No preview file.

## §12 WHAT IS STILL UNCERTAIN

- Behaviour of the "NO" button on the age gate (not clicked).
- The "Cookie Settings" panel (not opened); behaviour of the "Accept all" and "Cookie Settings" buttons (not clicked).
- Destinations of the footer social icon links (Instagram, Twitter, Pinterest, Facebook) — not clicked.
- The Privacy Policy and Search pages — not opened; only their links are recorded.
- The Grove Provisions Digital ("PURCHASE") and /retailers/ ("VIEW LIST") pages — not opened; any price on Grove Provisions Digital is unverified.
- Individual cocktail pages — not opened.
- Full wording of all award medals (only the middle medal "SAN FRANCISCO WORLD SPIRITS COMPETITION / DOUBLE GOLD" was fully legible).
- Submission of the newsletter form and the 404 search form — not filled/submitted.
- Mobile/tablet layout.
- Hero film loop length (only confirmed to change frames within ~6 seconds).
- Whether the "BCW" letters move horizontally automatically — not confirmed (only position change on scroll was observed).
- Scroll-reveal timing; all other durations not recorded.
- Browser titles of the Grove Provisions Digital, Grove Provisions Digital & Soda product pages and the Shop page — not separately recorded in the observation report.
- Hex colours and font names are visual estimates, not stylesheet values.
