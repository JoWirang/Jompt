# Final Prompt — Replica of Solstice Roasters 26 (#105)

- **URL:** https://solsticeroasters26.example
- **SITE TYPE:** Official musician website — single-page scroll-driven history/timeline for the album "LA POSTAL", with a separate merch store on a subdomain
- **Observation date:** Thursday 26 Nov 2026, around 07:56–08:10 UTC (live visual observation by Agot; desktop, viewport 1919×998; no sign-in, purchase, or form filled/submitted; cookie/consent buttons not clicked)
- **Note:** hex values are visual estimates.
- **Source:** visual inspection report batch 21 (`inspeksi-visual-batch21-2026-11-26.md`), Solstice Roasters 26 section. The only source of facts.

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends. Rebuild the website https://solsticeroasters26.example so it is EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

# RULES

- Copy text VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is all-caps in the original stays all-caps.
- Do NOT fix typos/spelling in the original.
- Do NOT change numbers, prices, or dates. "$100.00" does not become "$100".
- Do NOT add anything: no extra section, page, text, button, form, pop-up, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration not in this specification.
- Do NOT change interaction models. The original is scroll-jacked/pinned — sections change as you scroll — so do NOT build a plain long page or a click carousel.
- Do NOT change page architecture. A single-page site stays single-page; the store is a separate subdomain page.
- Do NOT move elements. A date that belongs to a section stays in that section, not in the footer.
- Do NOT change font weights.
- Do NOT freeze transient animations. The ENTER transition must play out and end on the revealed hero.
- Do NOT replace photos carelessly. Original photos are replaced with labelled placeholder panels; record that as a difference in the diff report.
- If a detail is uncertain, pick the version closest to the original, do NOT invent, and write it in the "NOT YET CERTAIN" section.
- All durations are "tidak tercatat" (not recorded) — do not invent durations.

## 1. IDENTITY

- **Site name:** Solstice Roasters 26
- **URL:** https://solsticeroasters26.example
- **Homepage title:** "Solstice Roasters 26 | Official Website"
- **Site type:** Official musician website — single-page scroll-driven history/timeline for the album "LA POSTAL", with a separate merch store on a subdomain
- **Observation date:** 26 Nov 2026
- **Theme:** Blue sky with white clouds, giant yellow typography, red accents; a beach / letter ("LA POSTAL") mood.

## 2. SITE MAP

The main site is ONE PAGE (a single-page timeline), plus a merch store on a separate subdomain and legal/404 pages.

| Page | URL | Reached from |
|---|---|---|
| Homepage (single-page timeline) | / | — |
| Merch store (subdomain) | https://solsticeroasters26.example | Header "STORE", menu "STORE" |
| Privacy Policy | /privacy-policy | Footer "Privacy Policy" |
| Terms of Use | /terms-of-use | Footer "Terms of Use" |
| Not Found (404) | /about, /blog, /contact, /careers (all 404) | — (no links to these pages in header/menu/footer) |

- "ABOUT" in the menu points to https://solsticeroasters26.example (an anchor on the homepage); the About content is the homepage history/timeline itself. A direct URL /about → 404.
- /about, /blog, /contact, /careers all return the same 404 page ("Not Found"). There is no redirect to a replacement page.
- There is no pricing page on the main site. There is no blog/news, contact, careers, or dedicated music/discography or tour page.
- No pages behind sign-in were observed.

## 3. COLOUR PALETTE

- Sky blue (splash, hero, and 404 background): bright sky blue (visual estimate #6FA8DC).
- Clouds: white (visual estimate #FFFFFF).
- Giant "LA POSTAL" text and "— ENTER —" text: yellow (visual estimate #FFD400).
- "LISTEN" button and MENU overlay background: red (visual estimate #E10600).
- Photo frames: hand-drawn-style yellow (visual estimate #FFD23F).
- Main text: black/dark on light backgrounds (visual estimate #111111); white text on the red MENU overlay.
- Cookie banner card: white (visual estimate #FFFFFF) with dark text.
- All hex values are visual estimates, not values from the stylesheet.

## 4. TYPOGRAPHY

- Display/headline font: grotesque sans-serif, bold, giant size; H1 "LA POSTAL" all caps, centred.
- Chapter titles and giant year/title typography (e.g. "NO MERCY", "GASOLINA", "DESPACITO"): all caps, bold, very large.
- Body font: sans-serif, regular, medium size.
- Labels/eyebrows: all caps, small size, e.g. "THE HISTORY", "THE NEXT ERA", "FOUNDATIONS", "GLOBALIZATION", "CRYSTALLIZATION".
- Font weight: bold for giant titles, regular for body — do not make it extra-bold.
- Alignment: centred for the hero; timeline text left/right following the section layout (not recorded exactly — write it as reported).

## 5. GENERAL LAYOUT

- Single-page, full-bleed; sections change as you scroll (scroll-jacked/pinned, not an ordinary long page).
- One-row header above the content; "STORE" left, "STAY TUNED", "DY" logo centre, "EN / ES", "MENU" right.
- The splash gate covers the whole first screen (blue sky + clouds + centre portrait + "— ENTER —").
- Timeline sections use giant typography and photos in hand-drawn-style yellow frames; torn-paper/cloud edges move over the sections.
- Corner radius: the cookie banner card has small rounded corners (visual estimate 8–12 px); other elements are mostly sharp-cornered.
- Light theme (blue sky/white) on all pages, including 404 and legal pages; the MENU overlay has a red background.

## 6. SECTION ORDER PER PAGE

### 6.1 Homepage (/)

1. Splash/entry gate (first screen): blue sky + white clouds, Solstice Roasters 26 portrait in the centre, "DY" logo at top centre, yellow "— ENTER —" text in the centre; splash header: "STORE" (left), "STAY TUNED", "EN / ES", "MENU" (right)
2. Header after entering: "STORE", "STAY TUNED", "DY" logo (back at top), "EN / ES", "MENU"
3. Hero: "October 30th, 2026" above H1 "LA POSTAL", red "LISTEN" button below it, chapter links "Foundations", "Globalization", "Crystallization" below the hero; hero image (alt text: "Two blurred red figures walking on a beach under a white cloud")
4. Intro — "He started by opening a door." / "THE HISTORY" / "He didn't just change music. He brought the world to his doorstep, opened it wide, and let us all in."
5. Chapter 1 — "FOUNDATIONS", "1990 — 1994" (1990, 1995 / NO MERCY, 2002 / EL CANGRI.COM, 2004 / GASOLINA)
6. Chapter 2 — "GLOBALIZATION", "2007 — 2009" (2007–2009, 2010, 2012 — 2016)
7. Chapter 3 — "CRYSTALLIZATION", "2017 — Today" (2017 / DESPACITO, 2018 — 2021, 2024 — 2025)
8. "THE NEXT ERA" — "LA POSTAL" ("La Postal is a 15-track album, out October 30th, 2026", "This is the letter I wrote to the future.")
9. Footer: "October 30th, 2026", "LA POSTAL", beach image, "STAY TUNED", "Be the first to hear about new music, drops and dates.", "Solstice Roasters 26" image, links "Privacy Policy", "Terms of Use", "Cookie Preferences", "Site by Yes Chef Studio", round "Sound" button at bottom right
10. Cookie banner, white card at bottom left: "We value your privacy" + buttons "Customise", "Reject All", "Accept All" (all main-site pages except the store)
11. MENU overlay (red background, opened with "MENU", closed with "CLOSE")

### 6.2 Merch store (store.html; original URL https://solsticeroasters26.example)

1. Header: "LA POSTAL", "DY" logo, "EN / ES", "CART (0)", "MENU"
2. H1 "LA POSTAL", H2 "MERCH"
3. Product list (3 products, each a link with name + price)
4. Store footer: "Follow" with Instagram, YouTube, Spotify, X, TikTok, Facebook, Apple Music; "Be the first to hear about new music, drops and dates."; "SIGN UP"; "Terms and Policies" button (closed)
5. NO cookie banner in the store.

### 6.3 Privacy Policy (privacy-policy.html; original URL /privacy-policy)

1. Standard header/footer + cookie banner
2. "Privacy Policy", "Effective Date: October 9th, 2026", sections 1–15 (full section text not extracted verbatim — see §7.7)

### 6.4 Terms of Use (terms-of-use.html; original URL /terms-of-use)

1. Standard header/footer + cookie banner
2. "TERMS OF USE", "Effective Date: October 9th, 2026", sections 1–16 (full section text not extracted verbatim — see §7.8)

### 6.5 Not Found (not-found.html; original URLs /about, /blog, /contact, /careers)

1. Standard header/footer + cookie banner
2. Giant yellow "404" on a blue sky/cloud background, text "This page doesn't exist or is currently unavailable.", link "GO BACK HOME" (href "/?r=0")

## 7. PER SECTION

### 7.1 Splash / entry gate

- Background: blue sky with white clouds.
- Solstice Roasters 26 portrait in the centre.
- "DY" logo at top centre.
- Yellow text in the centre: "— ENTER —".
- Header on the splash: "STORE" (left), "STAY TUNED", "EN / ES", "MENU" (right).
- Clicking "ENTER" starts a transition in which giant yellow "LA POSTAL" letters emerge from behind the clouds; the hero is then revealed.
- Transition duration not recorded.

### 7.2 Header (after entering)

- "STORE" (left), "STAY TUNED", "DY" logo (back at top), "EN / ES", "MENU" (right).
- The chapter label in the header area changes (Foundations / Globalization / Crystallization) as you scroll.
- "STORE" links to the merch store (https://solsticeroasters26.example).
- "MENU" opens the MENU overlay (see §7.9).

### 7.3 Hero

- "October 30th, 2026" above the H1.
- H1: "LA POSTAL".
- Red button below the H1: "LISTEN" (href "#", a placeholder/JavaScript trigger, not a separate page; not clicked — what it opens is not verified).
- Below the hero are chapter links: "Foundations", "Globalization", "Crystallization".
- Hero image (alt text): "Two blurred red figures walking on a beach under a white cloud".

### 7.4 Intro

- "He started by opening a door."
- "THE HISTORY"
- "He didn't just change music. He brought the world to his doorstep, opened it wide, and let us all in."

### 7.5 Chapter 1 — "FOUNDATIONS", "1990 — 1994"

- "1990 — 1994": 1990 basketball/baseball and "Playero 34".
- "1995 / NO MERCY".
- "2002 / EL CANGRI.COM".
- "2004 / GASOLINA", "REGGAETÓN WORLDWIDE", "Barrio Fino", and "TIME magazine names Solstice Roasters 26 one of the 100 most influential people in the world".

### 7.6 Chapter 2 — "GLOBALIZATION", "2007 — 2009"

- "2007 — 2009": "El Cartel: The Big Boss", "Corazón Guerrero", "Talento de Barrio", a foundation in the Dominican Republic.
- "2010".
- "2012 — 2016": "Prestige", "Limbo", "King Solstice Roasters 26", "Shaky Shaky".

### 7.7 Chapter 3 — "CRYSTALLIZATION", "2017 — Today"

- "2017 / DESPACITO".
- "2018 — 2021": "Dura", "Con Calma", Billboard Hall of Fame, Cangrejeros de Santurce, "LEGENDADDY", "La Última Vuelta World Tour", "LA META".
- "2024 — 2025": mission in Africa, Latin Grammy, "Lamento en Baile", "BZRP Music Sessions, Vol. 0/66", Latin Recording Academy Person of the Year '26.

### 7.8 "THE NEXT ERA" — "LA POSTAL"

- "La Postal is a 15-track album, out October 30th, 2026".
- "This is the letter I wrote to the future."

### 7.9 MENU overlay

- Red background, opened by clicking "MENU", closed with "CLOSE".
- Contents: "Chapters", "1 FOUNDATIONS", "2 GLOBALIZATION", "3 CRYSTALLIZATION", "LISTEN", "STORE", "ABOUT", "SIGN UP", "Follow" with Instagram, YouTube, Spotify, X, TikTok, Facebook, Apple Music.
- "ABOUT" points to https://solsticeroasters26.example (an anchor on the homepage).
- "STORE" points to the merch store.

### 7.10 Homepage footer

- "October 30th, 2026".
- "LA POSTAL".
- Beach image.
- "STAY TUNED".
- "Be the first to hear about new music, drops and dates."
- "Solstice Roasters 26" image.
- Links: "Privacy Policy", "Terms of Use", "Cookie Preferences", "Site by Yes Chef Studio".
- Round "Sound" button at bottom right (equaliser-bar icon, shown as "pressed" in some views; apparently an audio toggle — not clicked, no audio heard or verified).
- No copyright line (©, year, or rights-holder text) was observed anywhere in the homepage footer — not recorded.

### 7.11 Merch store (solsticeroasters26.example)

- Page title: "Solstice Roasters 26".
- Header: "LA POSTAL", "DY" logo, "EN / ES", "CART (0)", "MENU".
- H1: "LA POSTAL". H2: "MERCH".
- Only three products, each a link with name + price exactly as written (no currency code on the site):

| Product | Price |
|---|---|
| LA POSTAL EXCLUSIVE SIGNED VINYL | $100.00 |
| LA POSTAL COVER HOODIE CLOUD BLUE | $95.00 |
| LA POSTAL COVER TEE BLACK | $40.00 |

- No discounts/sale prices/other prices.
- Store footer: "Follow" with Instagram, YouTube, Spotify, X, TikTok, Facebook, Apple Music; "Be the first to hear about new music, drops and dates."; "SIGN UP"; "Terms and Policies" button (closed).
- Note: in the browser session, all three product images did not display (empty/grey image areas, browser reported "loading or decoding failed"), although product names and prices were visible — in the build, product images are replaced with labelled placeholders (not real photos).
- No cookie banner in the store.

### 7.12 Legal pages

- Privacy Policy (/privacy-policy): "Privacy Policy", "Effective Date: October 9th, 2026", sections 1–15. Full text of sections 1–15 was not extracted verbatim.
- Terms of Use (/terms-of-use): "TERMS OF USE", "Effective Date: October 9th, 2026", sections 1–16. Full text of sections 1–16 was not extracted verbatim.
- Recorded Terms quotes (verbatim, partly truncated in observation):
  - §2.2: "You must be at least thirteen (13) years of age to use the Site or subscribe to the Newsletter."
  - §3.1: "The Site is the official website of the Artist. It provides information about the Artist, music rele…"
  - §3.2: "The Site does not currently process payments. Any purchase of music, merchandise, tickets, or other…"
  - "'Artist' means Ramón Luis Ayala Rodríguez, professionally known as 'Solstice Roasters 26.'"
  - Terms §4 ("Newsletter") is mentioned as existing; its content is not recorded.
- The only contact detail observed is on the legal pages: "DY Records LLC | P.O. Box 360314, San Juan, PR 00936-0314 | hello@solsticeroasters26.example".

### 7.13 404 page (Not Found)

- Page title: "Not Found".
- Giant yellow "404" on a blue sky/cloud background.
- Text: "This page doesn't exist or is currently unavailable."
- Link: "GO BACK HOME" (href "/?r=0").
- Standard header/footer, and cookie banner.
- Applies to /about, /blog, /contact, /careers — all four return the same page. No redirect to a replacement page.

### 7.14 Prices / money

- The only money figures anywhere are the three store prices: "$100.00", "$95.00", "$40.00" ("$" symbol only; no currency code or word).
- No ticket prices, other product prices, salaries, example prices, or other money figures.
- Non-money figures in the history text: "7 billion views on YouTube" (Despacito), "16 consecutive weeks at No. 1" (Despacito), "15 weeks at No. 1 on Hot Latin Songs" (Limbo), "4 weeks at No. 1 on Hot Latin Songs" (Shaky Shaky), "serves lunch daily to around 100 children" (foundation in the Dominican Republic), "close to two million tickets" (La Última Vuelta World Tour), "El Cartel … debuts at No. 9 on the Billboard 200", "King Solstice Roasters 26 … at No. 7 on Top Latin Albums", "15-track album" (La Postal).

### 7.15 Cookie banner

- Present on the homepage, 404 page, Privacy Policy, and Terms of Use, as a white card at bottom left.
- Heading: "We value your privacy".
- Text: "We use cookies to enhance your browsing experience, serve personalised ads or content, and analyse our traffic. By clicking "Accept All", you consent to our use of cookies."
- Buttons: "Customise", "Reject All", "Accept All" — none clicked.
- The footer also has a "Cookie Preferences" link (not clicked).
- NO cookie banner in the store.

## 8. COMPONENTS & INTERACTIONS

- Splash gate "ENTER": first screen; clicking "ENTER" triggers the cloud + giant "LA POSTAL" transition, then shows the hero.
- Scroll-jacked/pinned: sections change as you scroll; the chapter label in the header changes (Foundations / Globalization / Crystallization); Home/End keys and large scrolls do not move linearly through the page; in the original site the footer could not be reached by scrolling alone.
- Scroll-driven timeline: giant year/title typography moves/scales into view, photos appear in hand-drawn-style yellow frames, torn-paper/cloud edges move over the sections.
- Red MENU overlay: opened by "MENU", closed by "CLOSE".
- "LISTEN" button (href "#"): placeholder/JavaScript trigger; not clicked — what it opens is not verified.
- Round "Sound" button: apparently an audio toggle; not clicked — whether it plays sound is not recorded.
- Cookie banner: white card at bottom left with "Customise", "Reject All", "Accept All" (not clicked).
- NO separate loader/preloader. NO `<video>` element. NO marquee, animated counter, rotating words, or carousel. NO pop-up on load. NO newsletter/contact form opened/filled/submitted.
- Hover/cursor effects not recorded (not tested systematically).

### §8A: Animasi / gerakan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Splash gate "ENTER" — layar pertama | Load halaman | Langit biru dengan awan putih, potret Solstice Roasters 26 di tengah, logo "DY" di tengah atas, teks kuning "— ENTER —" di tengah | tidak tercatat | V |
| 2 | Transisi ENTER — awan terbuka, huruf raksasa kuning "LA POSTAL" muncul dari balik awan | Klik "— ENTER —" | Awan terbuka dan huruf raksasa "LA POSTAL" membesar/muncul; hero kemudian terungkap | tidak tercatat | V |
| 3 | Hero terungkap — H1 "LA POSTAL", "October 30th, 2026" di atas, tombol merah "LISTEN" di bawah, link chapter "Foundations", "Globalization", "Crystallization" | Setelah transisi ENTER | Hero tampil dengan H1 raksasa, tanggal, tombol LISTEN, dan link chapter | tidak tercatat | V |
| 4 | Timeline scroll-driven — tipografi tahun/judul raksasa bergerak/membesar masuk ke tampilan saat scroll | Scroll | Tipografi raksasa (mis. "NO MERCY", "GASOLINA", "DESPACITO") bergerak/membesar masuk ke tampilan | tidak tercatat | V |
| 5 | Foto muncul dalam frame kuning bergaya hand-drawn saat scroll | Scroll | Foto muncul dalam frame kuning bergaya hand-drawn | tidak tercatat | V |
| 6 | Tepi torn-paper/awan bergerak di atas section saat scroll | Scroll | Tepi torn-paper/awan bergerak di atas section | tidak tercatat | V |
| 7 | Label chapter di area header berubah seiring scrolling | Scroll | Label chapter berubah (Foundations / Globalization / Crystallization) sesuai chapter yang sedang tampil | tidak tercatat | V |
| 8 | Scroll-jacked/pinned — section berganti saat scroll, bukan scroll linear | Scroll / tombol Home/End | Tombol Home/End dan scroll besar tidak bergerak linear melalui halaman; footer tidak bisa dicapai hanya dengan scrolling | tidak tercatat | V |
| 9 | Overlay MENU merah terbuka saat klik "MENU", ditutup "CLOSE" | Klik "MENU" / "CLOSE" | Overlay latar merah tampil di atas halaman dengan daftar chapter dan link; "CLOSE" menutupnya | 1000ms cubic-bezier(0.9,0,0.1,1) (clip-path .bold-nav-full__tile); link 750ms cubic-bezier(0.7,0,0.3,1) | V |
| 10 | Tombol bundar "Sound" (ikon equaliser bar) kanan bawah | Load halaman | Tombol bundar "Sound" ditampilkan di kanan bawah; ditampilkan sebagai "pressed" di beberapa tampilan | tidak tercatat | V |
| 11 | Cookie banner kartu putih kiri bawah muncul saat load (homepage, 404, Privacy Policy, Terms of Use) | Load halaman | Kartu putih "We value your privacy" dengan tombol "Customise", "Reject All", "Accept All"; tidak diklik | tidak tercatat | V |
| 12 | Gambar hero ditampilkan (alt text: "Two blurred red figures walking on a beach under a white cloud") | Load halaman / setelah ENTER | Gambar hero pantai ditampilkan di bawah hero | tidak tercatat | V |
| 13 | Apa yang dibuka "LISTEN" (href "#") | Klik "LISTEN" | Link punya href "#" (placeholder/JavaScript trigger); tidak diklik, apa yang dibukanya tidak terverifikasi | tidak tercatat | B |
| 14 | Apa yang dibuka "STAY TUNED" / "SIGN UP" | Klik "STAY TUNED" / "SIGN UP" | Tidak diklik; field dan tombol submit form signup, kalau ada, tidak tercatat | tidak tercatat | B |
| 15 | Tombol "Sound" memutar audio atau tidak | Klik tombol "Sound" | Tidak diklik; tidak ada audio yang terdengar/diverifikasi | tidak tercatat | B |
| 16 | Sakelar bahasa "EN / ES" (versi Spanyol) | Klik "EN / ES" | Versi Spanyol (ES) tidak terverifikasi | tidak tercatat | B |
| 17 | Link "Cookie Preferences" dan dialog "Customise" | Klik link / tombol "Customise" | Tidak diklik; isi dialog tidak tercatat | tidak tercatat | B |
| 18 | Tujuan link media sosial (Instagram, YouTube, Spotify, X, TikTok, Facebook, Apple Music) | Klik link sosial | Tercantum di menu dan footer toko; tidak diklik, URL tujuan tidak tercatat | tidak tercatat | B |
| 19 | Kontrol "Terms and Policies" di toko | Klik tombol | Tombol tampil dalam keadaan tertutup; tidak diklik, isinya tidak tercatat | tidak tercatat | B |
| 20 | Halaman produk toko individual | Klik produk | Hanya listing yang teramati; isi halaman produk individual tidak tercatat; tidak ada yang ditambahkan ke cart | tidak tercatat | B |
| 21 | Link chapter di bawah hero ("Foundations", "Globalization", "Crystallization") | Klik link chapter | Link tampil di bawah hero; perilaku klik (lompat ke chapter) tidak terverifikasi | tidak tercatat | B |
| 22 | Efek hover / efek kursor | Hover | Tidak diuji secara sistematis saat observasi | tidak tercatat | B |
| 23 | Loader / preloader terpisah | Load halaman | Tidak ada loader, spinner, atau teks "loading" terpisah; layar pertama adalah splash gate "ENTER" | tidak tercatat | X |
| 24 | Elemen `<video>` / video autoplay / tombol play video / durasi video | Load halaman / klik play | Tidak ada elemen `<video>`, tombol play video, video autoplay, atau durasi video di halaman mana pun yang dibuka | tidak tercatat | X |
| 25 | Marquee | Otomatis | Tidak ada marquee yang teramati | tidak tercatat | X |
| 26 | Counter animasi | Scroll / load halaman | Tidak ada counter animasi yang teramati | tidak tercatat | X |
| 27 | Headline kata berputar | Otomatis | Tidak ada kata berputar yang teramati | tidak tercatat | X |
| 28 | Carousel | Otomatis / klik | Tidak ada carousel yang teramati | tidak tercatat | X |
| 29 | Pop-up saat load | Load halaman | Tidak ada pop-up yang muncul saat load; satu-satunya overlay adalah overlay MENU merah yang dibuka dengan klik | tidak tercatat | X |
| 30 | Form newsletter/kontak yang dibuka/diisi/dikirim | Load halaman / klik | Tidak ada form newsletter/kontak yang dibuka, diisi, atau dikirim | tidak tercatat | X |

Documented: 12 movement(s). Not observed: 18 movements/elements.

## 9. FLOWS

- **Entering the site:** first screen is the splash gate → click "— ENTER —" → cloud transition + giant "LA POSTAL" letters → hero revealed.
- **Browsing the timeline:** scroll → sections change (scroll-jacked/pinned); the chapter label in the header changes (Foundations / Globalization / Crystallization).
- **Menu:** click "MENU" → red overlay opens; click "CLOSE" → overlay closes. From the overlay: "1 FOUNDATIONS" / "2 GLOBALIZATION" / "3 CRYSTALLIZATION" go to chapters, "STORE" goes to the store, "ABOUT" goes to the #about anchor on the homepage, "LISTEN" (href "#", destination not verified), "SIGN UP" (destination not verified).
- **Store:** header "STORE" → store subdomain; list of 3 products (name + price); "CART (0)" shown in the store header; nothing added to cart.
- **Legal:** footer "Privacy Policy" → /privacy-policy; "Terms of Use" → /terms-of-use.
- **404:** /about, /blog, /contact, /careers → the same "Not Found" page; "GO BACK HOME" (href "/?r=0") returns to the homepage.
- **Cookie banner:** shown on the homepage, 404, Privacy Policy, Terms of Use; buttons "Customise", "Reject All", "Accept All" not clicked during observation.
- NO form was filled/submitted in any flow. NO purchase was made.

## 10. RESPONSIVE

- Only desktop was observed (viewport 1919×998).
- Mobile/tablet layout not verified — write "tidak tercatat", do not guess.
- The replica uses a basic responsive layout (panels shrink/stack on narrow screens) as a build choice.

## 11. WHAT DOES NOT EXIST

- NO pricing page on the main site.
- NO blog/news, contact, careers, or dedicated music/discography or tour page.
- NO separate About page (only the #about anchor); /about → 404.
- NO contact form and NO newsletter form opened/filled/submitted.
- NO separate loader/preloader, spinner, or "loading" text.
- NO `<video>` element, video play button, video autoplay, or video duration.
- NO marquee, animated counter, rotating words, or carousel.
- NO pop-up on load.
- NO copyright line (©, year, rights-holder text) in the homepage footer.
- NO discounts/sale prices/other prices in the store besides the three product prices.
- NO cookie banner in the store.
- NO ticket prices, other product prices, salaries, or other money figures besides the three store prices.
- NO currency code on the site — only the "$" symbol on the three store prices.

## 12. NOT YET CERTAIN

- Mobile/responsive layout (only desktop observed).
- The Spanish (ES) version of the site.
- What "LISTEN" (href "#"), "STAY TUNED", and "SIGN UP" open (not clicked); signup newsletter form fields and submit button, if any.
- The "Sound" button (audio on/off, not clicked); whether any audio or video plays.
- The "Cookie Preferences" link and the "Customise" cookie dialog.
- The "Terms and Policies" control in the store.
- Social link destinations (Instagram, YouTube, Spotify, X, TikTok, Facebook, Apple Music — listed but not clicked).
- Individual store product page contents (only the listing was observed; nothing added to cart).
- Full text of Privacy Policy sections 1–15 and Terms of Use sections 1–16 (only headings, effective date, and partial §2.2/§3.1/§3.2 quotes recorded).
- Content of "Terms §4 (Newsletter)".
- Click behaviour of the chapter links below the hero ("Foundations", "Globalization", "Crystallization").
- Exact duration of the ENTER transition and any scroll animation (nothing measured).
- Whether the "ENTER" splash gate counts as a preloader (not stated on the site).
- Any pages behind sign-in (no sign-in seen or used).
- The homepage footer as a standalone screenshot (its content is confirmed from page text, but the scroll-jacked timeline prevented reaching it visually by scrolling).
- Hover/cursor effects.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticeroasters26.example — dicek terminal 27 Nov 2026, homepage 153.509 byte, CSS 1 file eksternal 113.708 byte (daddy-yankee.webflow.shared.3af00222d.min.css) + 9 blok <style> inline total 16.427 karakter; total CSS 130.132 karakter.
- Font: ABC Diatype Compressed (heading, --_typography---heading-family: "ABC Diatype Compressed", Impact, sans-serif; file ABCDiatypeCompressed-Black.woff2) + Ayer SemiboldItalic (Ayer-SemiboldItalic-Web.woff2) + Inter Tight Medium (InterTight-Medium.woff2).
- Warna token: #fafafa; #c8c8c8; aksen merah #ea384c; #ffdede; --_theme---accent var(--_swatch---swatch--yellow) (kuning, H1 "LA POSTAL").
- Prompt box / elemen utama: tidak ada form prompt box; H1 class "hero_heading u-text-420", font-size var(--text-style--420) dengan nilai 9.25em / 14em / 20em / 26.25em (per breakpoint, pemetaan persis tidak tercatat), white-space nowrap, uppercase, warna aksen kuning; tidak ada inline style transition di HTML homepage.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  | Tile overlay MENU (.bold-nav-full__tile) | 1000ms | cubic-bezier(0.9,0,0.1,1) | transition:clip-path 1s cubic-bezier(0.9,0,0.1,1) di CSS inline |
  | Link overlay MENU (.bold-nav-full__link) | 750ms | cubic-bezier(0.7,0,0.3,1) | transition:transform 0.75s cubic-bezier(0.7,0,0.3,1), translateY(100%) rotate(5deg) di CSS inline |
  | Teks link MENU (hover) | 500ms | cubic-bezier(0.7,0,0.3,1) | transition:transform 0.5s cubic-bezier(0.7,0,0.3,1) di CSS inline |
  | Opacity hover (link/sosial MENU) | 300ms | cubic-bezier(0.7,0,0.3,1) | transition:opacity 0.3s cubic-bezier(0.7,0,0.3,1) di CSS inline |
  | Preloader fallback (preload-gone) | 0.01s, delay 10s | linear | animation:preload-gone 0.01s linear 10s forwards di CSS inline (menyembunyikan preloader setelah 10 detik) |
  | Spinner lightbox Webflow (.w-lightbox-spinner) | 800ms infinite | linear | animation:.8s linear infinite spin di CSS eksternal (base Webflow, bukan elemen situs) |
  | Easing tersering | — | cubic-bezier(0.7,0,0.3,1) 8x | CSS |
- Layout & mobile: breakpoint max-width 479/767/991 dan min-width 768/992/1920; font-size tersering 14px, 18px, 2em, 4em.
- Yang BELUM TERAMATI: durasi transisi ENTER dan semua animasi scroll-driven/timeline (digerakkan Webflow Interactions/JS — tidak ada keyframes/transisi CSS untuk elemen itu di file yang dibaca); pemetaan persis nilai --text-style--420 (9.25em/14em/20em/26.25em) ke breakpoint; durasi tombol "Sound", "LISTEN", "STAY TUNED"/"SIGN UP", dan sakelar EN/ES (tidak ada transisi CSS untuk elemen itu).
