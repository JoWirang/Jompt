# REPLICA PROMPT — Alba Botanicals Craft (1:1)

- **Site URL:** https://albabotanicalscraft.example (live redirect to https://albabotanicalscraft.example)
- **SITE TYPE:** Online store / e-commerce (handmade furniture and accessories)
- **Observation date:** Thursday, 26 November 2026, approx. 10:29–10:34 UTC (13:29–13:34 +03)
- **Observation source:** `inspeksi-visual-batch31-2026-11-26.md`, section #153 Alba Botanicals Craft (live visual desktop observation)
- **Note:** hex values below are visual estimates from screenshots, not values from the stylesheet.

## ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyse and rebuild a website to be exactly 1:1 with the original.

## GOAL

Rebuild the Alba Botanicals Craft website (https://albabotanicalscraft.example) to be EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

## HARD RULES

- COPY TEXT VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is all-caps in the original stays all-caps.
- DO NOT FIX ORIGINAL TYPOS/SPELLING. The site writes "Email adress" — keep "Email adress". It writes "Accessoires" — keep "Accessoires".
- DO NOT CHANGE NUMBERS, PRICES, OR DATES. "€2,290" stays "€2,290". "175×215×25cm" stays "175×215×25cm".
- DO NOT ADD ANYTHING: no extra section, page, text, button, form, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration that is not in this specification. The site has NO cookie banner — do not add one. The site has NO contact form — do not add one.
- DO NOT CHANGE THE INTERACTION MODEL. The FAQ questions were never clicked during observation, so their open/close behaviour is unverified — build them as simple expandable rows and note the uncertainty in the diff report.
- DO NOT CHANGE THE PAGE ARCHITECTURE. This is a multi-page site — build each main page with working navigation between pages. Do not turn it into a single long page.
- DO NOT MOVE ELEMENTS. A date that belongs to one section stays in that section, not in the footer.
- DO NOT CHANGE FONT WEIGHT. Nothing extra-bold was observed — do not make headings extra-bold.
- DO NOT FREEZE TRANSIENT ANIMATIONS. The newsletter marquee must keep moving left.
- DO NOT REPLACE PHOTOS CARELESSLY. Describe the original photo as precisely as possible; where a substitute is used, note it as a difference in the diff report.
- DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. Your job is to imitate, not to redesign.
- If a detail is uncertain, pick the version closest to the original, DO NOT INVENT, and write it in the UNCERTAIN section.

## §1 IDENTITY

- **Site name:** Alba Botanicals Craft
- **Entered URL:** https://albabotanicalscraft.example — redirects to https://albabotanicalscraft.example (live)
- **Homepage page title:** "Alba Botanicals Craft"
- **Site type:** Online store / e-commerce — a Berlin-based furniture and design studio selling handmade furniture and accessories, mainly solid oak wood.
- **Language:** English (the live version observed); a "DE" language switch exists in the footer and was not clicked — the German version is unverified.

## §2 SITEMAP

A MULTI-PAGE site. Hierarchy (parent → child):

- **Homepage** — https://albabotanicalscraft.example
  - **Tables category listing** — https://albabotanicalscraft.example
  - **Ease Bed product page** — https://albabotanicalscraft.example
  - **About** — https://albabotanicalscraft.example
  - **Journal** — https://albabotanicalscraft.example
  - **Contact** — https://albabotanicalscraft.example
  - **Service** — https://albabotanicalscraft.example (reached via the "Contact" link in the footer)
- **Short URLs that DO NOT exist (generic 404):** /pricing, /about, /blog, /contact (all generic 404 without the site header/footer). /careers is different: it redirects to https://albabotanicalscraft.example and returns "403 Forbidden" (text "nginx"); https://albabotanicalscraft.example is a generic 404.
- **Generic site 404 page:** title "Page Not Found :(", heading "Not found :(", text "Sorry, but the page you were trying to view does not exist.", "It looks like this was the result of either:", bullet points "a mistyped address" and "an out-of-date link", with no site header or footer.
- **Shop menu categories (not opened except Tables):** "Tables", "Chairs", "Benches", "Stools", "Beds", "Shelves", "Sideboards", "Sofas", "Sofa tables", "Accessoires".
- **Main pages to replicate first:** homepage + Tables + Ease Bed + About + Journal + Contact + Service + the generic 404 page.

## §3 COLOUR PALETTE (visual estimates)

- **Main background:** white (#FFFFFF estimate) — page background, header, footer.
- **Main text:** black / near-black (#111111 estimate).
- **Secondary text:** dark grey (estimate) for small labels.
- **Photos:** natural-colour product and interior photos (light oak wood, white, warm bedroom tones) — photos are the main content of the pages.
- **Accent:** no strong accent colour observed; the site is dominated by white, black, and photo colours.
- **Newsletter button:** shown disabled (grey, estimate).

## §4 TYPOGRAPHY

- **Display / heading font:** grotesque sans-serif, regular–medium (observed), uppercase for the large footer H1 "N u t s & W o o d s" with wide letter spacing.
- **Body font:** sans-serif, regular, small–medium size, left-aligned.
- **Hero H1s:** "Ease Bed" (bottom left) and "Shop" (bottom right), large, aligned left/right by position.
- **Marquee H3:** large, one repeating line.
- **Font weight:** no extra-bold observed; do not use extra-bold.
- **Spelling kept as-is:** "Email adress" (not "address"), "Accessoires".

## §5 GENERAL LAYOUT

- **Full-bleed:** the hero bedroom photo is full-screen (viewport width).
- **Header:** one row, sticky (stays visible at the top while scrolling); left "Alba Botanicals Craft", centre "Shop, Journal, About", right "Bag (0)".
- **Content:** image-based product tiles; no narrow container explicitly observed.
- **Footer:** three link columns, then a "2025©" and "DE" row, then the large H1 "N u t s & W o o d s" across the page.
- **Corner radius:** no large radius observed; sharp corners (0).
- **Shadows:** no shadows observed.

## §6 SECTION ORDER PER PAGE

### Homepage (https://albabotanicalscraft.example)
1. Header (sticky): "Alba Botanicals Craft" | "Shop, Journal, About" | "Bag (0)"
2. Hero: full-screen bedroom photo; H1 "Ease Bed" (bottom left), H1 "Shop" (bottom right); no headline subtext, no separate button
3. Image-based product tiles, each with a "Shop" link: "Ease Bed", "Aluminium Shelf", "Design your Oak Shelf System", "Curtain Rail", "Atelier Table"
4. Newsletter / marquee: H3 "Receive exclusive offers and news and become part of our community.–" (repeating), textbox "Email adress", button "Receive Updates & Benefits" (shown disabled)
5. Footer: column 1 "Contact", "Shipping", "Materials guide", "Return policy", "Payment"; column 2 "About", "Projects", "Retailer", "Imprint", "Privacy", "Terms of Service"; column 3 "Instagram", "Pinterest", "Facebook"; then "2025©", "DE", large H1 "N u t s & W o o d s"

### Tables listing (https://albabotanicalscraft.example)
1. Header (same as homepage)
2. H1 "Tables"
3. Sub-links: "Dining & work tables", "Sofa tables"
4. Product list (name + "Shop" link, no prices): "Atelier Table", "Atelier Table Round", "Workshop Table", "Monolith Table", "Oak Steel Table Round", "Oak Table Slim", "Oak Box Table", "Universal Table", "Circular Sofa Table"
5. Newsletter / marquee (same as homepage)
6. Footer (same as homepage)

### Ease Bed product page (https://albabotanicalscraft.example)
1. Header (same as homepage)
2. Browser title "Alba Botanicals Craft – Ease Bed"; H1 "Ease Bed"
3. Price "€2,290" (160 cm, without headboard); finance line "finance from €95 per month at 0%"
4. Product options: "Size:" "120 cm", "140 cm", "160 cm" (selected), "180 cm", "200 cm", button "Custom build"; "Headboard:" "without headboard" (selected), "with headboard"; "Dimensions (W/L/H):" "175×215×25cm"; "Delivery (" button "U.S." ")"; link "Add to cart"
5. Sections: "Product details", "Dimensions", "Material", "Slatted frame", "Longevity", "Grain & Surface", "Environment", "Low maintenance", "Shipping", "FAQ", "What our customers say", "Inspiration"
6. Related products ("Starting from €…" prices): "Oak Box Table Starting from €820", "Universal Table Starting from €790", "Akoya Bench Starting from €860"
7. Newsletter / marquee (same as homepage)
8. Footer (same as homepage)

### About (https://albabotanicalscraft.example)
1. Header (same as homepage)
2. H1: "We are a Berlin-based furniture and design studio forging contemporary expressions for time-honoured artisanal traditions."
3. Summary: craft centred on natural materials and sustainable production, a collection launched in 2013, and a studio store in Berlin Mitte, with a link "Learn more about the Studio Store" (not clicked)
4. Newsletter / marquee (same as homepage)
5. Footer (same as homepage)

### Journal (https://albabotanicalscraft.example)
1. Header (same as homepage)
2. H1 "Inspiration"; sub-nav "Inspiration" / "Projects"
3. Entries (each with a "Read" link): "Inspiration Living Room", "Inspiration Bedroom", "Inspiration Dining Room", "Curtain Rail Guide", "Inspiration Shelf Systems"
4. H1 "Projects" with "Our collection" and a "Read" link
5. Newsletter / marquee (same as homepage)
6. Footer (same as homepage)

### Contact (https://albabotanicalscraft.example)
1. Header (same as homepage)
2. H1 "Contact"; "Alba Botanicals Craft"; "Choriner Straße 55"; "10435 Berlin"; "Phone:" "+49 30 31193166"; "Email:" "hello@albabotanicalscraft.example"; link "Go to home page"
3. Newsletter / marquee (same as homepage)
4. Footer (same as homepage)

### Service (https://albabotanicalscraft.example)
1. Header (same as homepage)
2. H1 "Service"; sections "Contact", "Visit us", "Delivery", "Love & care", "Return policy", "Payment", "Retailer", "Projects"
3. Observed content: the studio store is at "Rykestraße 7 in Berlin" (appointment in advance via hello@albabotanicalscraft.example), large furniture is usually delivered "within 10 working days", returns "within 15 days", shipping cost is calculated during checkout, payment half in advance and half after delivery, or full in advance for a bonus gift
4. Newsletter / marquee (same as homepage)
5. Footer (same as homepage)

### Generic 404 page
1. Title "Page Not Found :("
2. Heading "Not found :("
3. Text "Sorry, but the page you were trying to view does not exist."
4. Text "It looks like this was the result of either:"
5. Bullet points "a mistyped address" and "an out-of-date link"
6. NO site header or footer

## §7 PER SECTION (verbatim text)

### Homepage
- **Header:** "Alba Botanicals Craft" (left), "Shop, Journal, About" (centre, comma as shown; "Shop" is a clickable control), "Bag (0)" (right).
- **Shop menu list** (present in the page content, not shown expanded in the header in the screenshot on load): "Tables", "Chairs", "Benches", "Stools", "Beds", "Shelves", "Sideboards", "Sofas", "Sofa tables", "Accessoires", "About", "Contact", "Materials guide", "Terms of Service", "Privacy", "Imprint".
- **Hero:** full-screen bedroom photo (paper lantern, bed, side table); no headline subtext and no separate button; the only hero text is H1 "Ease Bed" (bottom left) and H1 "Shop" (bottom right).
- **Product tiles:** "Ease Bed", "Aluminium Shelf", "Design your Oak Shelf System", "Curtain Rail", "Atelier Table" — each with a "Shop" link.
- **Newsletter/marquee:** H3 "Receive exclusive offers and news and become part of our community.–" (repeating); textbox "Email adress" (spelling "adress" as-is); button "Receive Updates & Benefits" (shown disabled).
- **Footer:** column 1 "Contact", "Shipping", "Materials guide", "Return policy", "Payment"; column 2 "About", "Projects", "Retailer", "Imprint", "Privacy", "Terms of Service"; column 3 "Instagram", "Pinterest", "Facebook"; then "2025©", "DE", and the large H1 "N u t s & W o o d s". No email address or phone number in the footer.

### Tables
- **H1:** "Tables". **Sub-links:** "Dining & work tables", "Sofa tables".
- **Products (no prices in the listing):** "Atelier Table", "Atelier Table Round", "Workshop Table", "Monolith Table", "Oak Steel Table Round", "Oak Table Slim", "Oak Box Table", "Universal Table", "Circular Sofa Table" — each with a "Shop" link.

### Ease Bed
- **Browser title:** "Alba Botanicals Craft – Ease Bed". **H1:** "Ease Bed".
- **Price:** "€2,290" (160 cm, without headboard). **Finance:** "finance from €95 per month at 0%".
- **Options:** "Size:" "120 cm", "140 cm", "160 cm" (selected), "180 cm", "200 cm", button "Custom build"; "Headboard:" "without headboard" (selected), "with headboard"; "Dimensions (W/L/H):" "175×215×25cm"; "Delivery (" button "U.S." ")"; link "Add to cart".
- **Sections:** "Product details", "Dimensions", "Material", "Slatted frame", "Longevity", "Grain & Surface", "Environment", "Low maintenance", "Shipping", "FAQ", "What our customers say", "Inspiration".
- **FAQ (questions only; answers not recorded):** "Are shorter delivery times possible?", "Are special sizes and overlengths possible?", "Do you offer an assembly service for the bed?", "What size should I choose?"
- **Testimonials (names only recorded):** "Huynh-Thi Truong", "Patrick Wetzel", "Floran Müller".
- **Related products:** "Oak Box Table Starting from €820", "Universal Table Starting from €790", "Akoya Bench Starting from €860".

### About
- **H1:** "We are a Berlin-based furniture and design studio forging contemporary expressions for time-honoured artisanal traditions."
- **Summary:** craft centred on natural materials and sustainable production, a collection launched in 2013, and a studio store in Berlin Mitte, with a link "Learn more about the Studio Store" (not clicked). No job listings.

### Journal
- **H1:** "Inspiration". **Sub-nav:** "Inspiration" / "Projects".
- **Entries (each with a "Read" link):** "Inspiration Living Room", "Inspiration Bedroom", "Inspiration Dining Room", "Curtain Rail Guide", "Inspiration Shelf Systems". No dates or authors shown.
- **H1:** "Projects" with "Our collection" and a "Read" link.

### Contact
- **H1:** "Contact". **Content:** "Alba Botanicals Craft", "Choriner Straße 55", "10435 Berlin", "Phone:" "+49 30 31193166", "Email:" "hello@albabotanicalscraft.example", link "Go to home page".

### Service
- **H1:** "Service". **Sections:** "Contact", "Visit us", "Delivery", "Love & care", "Return policy", "Payment", "Retailer", "Projects".
- **Observed content:** the studio store is at "Rykestraße 7 in Berlin" (appointment in advance via hello@albabotanicalscraft.example), large furniture is usually delivered "within 10 working days", returns "within 15 days", shipping cost is calculated during checkout, payment half in advance and half after delivery, or full in advance for a bonus gift.

### Prices / currency (every money figure observed, exactly as written)
- "€2,290" (Ease Bed, 160 cm, without headboard)
- "finance from €95" "per month at 0%" (Ease Bed finance line)
- "Starting from €820" (Oak Box Table)
- "Starting from €790" (Universal Table)
- "Starting from €860" (Akoya Bench)
- No other money figures on the homepage, About, Journal, Contact, Service, or Tables pages. Currency is shown as €; no three-letter currency code was stated.
- Money statements without amounts: pay half in advance and half after delivery, a "bonus gift" for paying in full in advance, and shipping cost calculated during checkout (Service page).

### Pricing / plans
- There is NO pricing page: https://albabotanicalscraft.example stays at that URL and shows a generic 404; https://albabotanicalscraft.example is also a 404 with the same text. No plan names, plan prices, billing toggle, free plan, or free trial anywhere. Closest equivalent: individual product prices (above).

### Loader / preloader
- NONE observed: no loading screen, spinner, progress bar, or loading text on any page. On first homepage load, the hero area was briefly white while its image was still pending (browser image check: 1 pending), then the image appeared; the duration was not measured. Later loads showed the image decoded immediately.

### Video
- NONE observed: no video element, play button, autoplay, or video duration on the homepage, About, Journal, Contact, Service, Ease Bed, or Tables pages. All observed visuals are still photos. No playable video controls.

### Cookie banner / pop-up / modal / form
- NO cookie/consent banner was visible on any page visited, and no consent button was clicked.
- **Newsletter pop-up/modal** APPEARED in the homepage tab after about two minutes (observed when returning to the tab; not clicked, not filled in): heading "Join the inner Circle", text "Get early access to new products, exclusive offers and more!", field "Email adress", button "Receive Updates & Benefits", link "How we protect your data", and a close control "X" at the top right. The exact time/trigger is unverified.
- **Forms present (not filled in):** the footer newsletter form on every live page — textbox "Email adress" and button "Receive Updates & Benefits" (shown disabled); the same fields in the pop-up above.
- **NO contact form** — no contact page has a form; contact is by email/phone only.
- **Ease Bed product controls (not used):** size/headboard labels, "Custom build", shipping-country button "U.S.", link "Add to cart".

## §8 COMPONENTS & INTERACTIONS

- **Shop menu:** "Shop" is a clickable control; its menu list is present in the page content but was not shown expanded in the header in the screenshot on load; it was not clicked during observation.
- **Newsletter marquee:** a large repeating line moving left (see §8A row 1).
- **Sticky header:** stays visible at the top while scrolling (see §8A row 2).
- **Lazy-loaded images:** product images load when scrolled into view (see §8A row 3).
- **Newsletter pop-up:** appears after about two minutes in the homepage tab (see §8A row 4); not clicked, not filled in, not closed during observation.
- **Ease Bed product options:** size/headboard labels, "Custom build", shipping-country button "U.S.", link "Add to cart" — none used; the effect of choosing an option on price/dimensions is unverified.
- **Ease Bed FAQ:** questions are listed; whether they are accordions/expanders is unverified (not clicked).
- **Newsletter form:** textbox "Email adress" + button "Receive Updates & Benefits" (shown disabled); not filled in/submitted.
- **No carousel** observed; no counter; no hover effect tested.

## §8A TABEL ANIMASI / GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Marquee newsletter bergerak ke kiri | Otomatis saat halaman dimuat | Baris besar "Receive exclusive offers and news and become part of our community. –" berulang di sepanjang halaman, bergerak ke kiri; terverifikasi di posisi scroll yang sama dalam dua screenshot berjarak 10 detik: teks di tepi kiri berubah dari "…xclusive offers and news and…" menjadi "…he part of our community. – R…" | 80s linear infinite (marquee, .effect-marquee) | V |
| 2 | Header sticky tetap di atas saat scroll | Scroll halaman | Header tetap terlihat di atas saat scrolling | tidak tercatat | V |
| 3 | Gambar produk dimuat saat di-scroll ke tampilan | Scroll ke viewport | Gambar dilaporkan pending, lalu ter-decode saat masuk tampilan | tidak tercatat | V |
| 4 | Pop-up newsletter muncul | Waktu (sekitar dua menit di tab homepage) | Modal "Join the inner Circle" muncul menutupi halaman; waktu/pemicu persis tidak terverifikasi; tidak diklik, tidak diisi | tidak tercatat | V |
| 5 | Menu Shop mengembang | Klik "Shop" | Daftar menu ada di konten halaman tetapi tidak tampil mengembang di screenshot saat dimuat; perilaku buka/tutup tidak terverifikasi karena tidak diklik | tidak tercatat | B |
| 6 | Efek hover (tautan, tombol, kartu produk) | Hover | Tidak ada efek hover yang diuji | tidak tercatat | B |
| 7 | Expander FAQ Ease Bed membuka/menutup | Klik pertanyaan FAQ | Pertanyaan FAQ tercantum ("Are shorter delivery times possible?" dll.), tetapi tidak diklik; perilaku buka/tutup dan isi jawaban tidak terverifikasi | tidak tercatat | B |
| 8 | Pemilih ukuran/headboard mengubah harga/dimensi | Klik opsi ukuran atau headboard | Kontrol opsi ada (ukuran 120–200 cm, headboard, "Custom build", tombol negara "U.S.", "Add to cart") tetapi tidak dipakai; efek terhadap harga/dimensi tidak terverifikasi | tidak tercatat | B |
| 9 | Umpan balik submit form newsletter | Submit form newsletter | Form tidak diisi/dikirim saat observasi; pesan sukses/error tidak terverifikasi | tidak tercatat | B |
| 10 | Aksi close pop-up newsletter ("X") | Klik "X" di kanan atas pop-up | Kontrol close ada tetapi tidak diklik; perilaku menutup tidak terverifikasi | tidak tercatat | B |
| 11 | Scroll reveal / animasi masuk viewport | Scroll halaman | Tidak terverifikasi selain lazy-load gambar (baris 3); tidak ada reveal lain yang teramati | 1s cubic-bezier(0.21, 1, 0.4, 0.98) (emerge — reveal kata per kata saat masuk viewport, delay stagger 0.08s per kata; varian huruf .emerge-letters 1s cubic-bezier(0, 0.98, 0.2, 0.94), delay 0.066s per huruf) | B |
| 12 | Switch bahasa "DE" | Klik "DE" di footer | Kontrol ada tetapi tidak diklik; perilaku dan isi versi Jerman tidak terverifikasi | tidak tercatat | B |
| 13 | Carousel auto-advance | — | Tidak ada carousel yang teramati di halaman mana pun | tidak tercatat | X |
| 14 | Animated counter / angka menghitung naik | — | Tidak ada animated counter yang teramati di halaman mana pun | tidak tercatat | X |
| 15 | Loader / preloader | — | Tidak ada loader yang teramati; hero sempat putih karena gambar pending, bukan loader bermerek | tidak tercatat | X |
| 16 | Video autoplay / elemen video | — | Tidak ada elemen video, tombol play, atau autoplay yang teramati di halaman mana pun | tidak tercatat | X |

Documented: 4 movement(s). Not observed: 12 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://albabotanicalscraft.example — dicek terminal 27 Nov 2026, homepage 39.747 byte, CSS 1 file, total 198.901 karakter (desktop-main.css).
- Font: ABCMonumentGrotesk + Apercu (font-family); tidak ada file woff2 di HTML mentah.
- Warna token: #fff; aksen #ff6759; #000; #dadada; #6c6c6c; #ebe8df.
- Prompt box / elemen utama: tidak ada form/prompt box. H1 class "emerge words" / "emerge-letters" (ada di HTML mentah).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Marquee newsletter | 80s | linear infinite | CSS (marquee, `.effect-marquee.effect-marquee-show>span>span`) |
  | Reveal kata (emerge) | 1s | cubic-bezier(0.21, 1, 0.4, 0.98), delay stagger 0.08s per kata | CSS (`.emerge.emerge-show`) |
  | Reveal huruf (emerge-letters) | 1s | cubic-bezier(0, 0.98, 0.2, 0.94), delay 0.066s per huruf | CSS (`.emerge-letters.emerge-show`) |
  | Transisi umum | 0.2s–1.5s (all, opacity, height, color) | ease / cubic-bezier(0.21, 1, 0.4, 0.98) tersering (31x) | CSS |
  | Spinner | tidak ada | — | CSS hanya punya keyframes marquee + marquee-reverse |
- Layout & mobile: header `position:fixed`, tinggi calc(5.4vw + 24px); breakpoint desktop min-width 1024px / mobile max-width 1023px; H1 bervariasi per halaman (aturan h1 50–150px; H1 hero class "emerge words" — ukuran pastinya tidak dapat dipetakan dari CSS saja); radius tidak dominan (45/16/13/2/40/21/23px masing-masing 1x); prefers-reduced-motion: reduce ada (1 aturan).
- Yang BELUM TERAMATI: durasi menu Shop mengembang, expander FAQ, pemilih ukuran/headboard, submit newsletter, dan close pop-up tidak dapat dipetakan pasti ke satu transisi (beberapa transisi height 0.4s/0.5s/0.6s ada tanpa atribusi jelas); durasi lazy-load gambar bukan animasi (decode, bukan ms); ukuran H1 hero pastinya tidak tercatat.

## §9 FLOWS

1. **Homepage visit:** header → bedroom hero photo ("Ease Bed" / "Shop") → product tiles (each a "Shop" link) → newsletter/marquee → footer; the newsletter pop-up appears after about two minutes.
2. **Category navigation:** header "Shop" → menu list (not clicked during observation) → Tables listing → product page (Ease Bed).
3. **Ease Bed product page:** H1 → price "€2,290" → finance line → choose size/headboard → "Add to cart" (not used during observation).
4. **Newsletter form:** fill in "Email adress" → "Receive Updates & Benefits" (shown disabled; not filled in/submitted during observation).
5. **Contact:** no form; contact only via email hello@albabotanicalscraft.example or phone +49 30 31193166.
6. **Short URLs that do not exist:** /pricing, /about, /blog, /contact → generic 404 (no header/footer); /careers → 403 Forbidden; /en/careers.php → generic 404.

## §10 RESPONSIVE

- Observation was desktop viewport only.
- Mobile and tablet layouts are NOT verified — do not guess; the replica uses generic responsive CSS (tiles stacking, footer columns stacking on narrow screens) as a replica choice, not as an observed fact.

## §11 WHAT DOES NOT EXIST

- No loader / preloader.
- No cookie/consent banner.
- No carousel, animated counter, or video element.
- No pricing/plan page, billing toggle, free plan, or trial (an e-commerce store, not SaaS).
- No contact form on any page.
- No email address or phone number in the footer.
- No prices in the Tables category listing (prices only on product pages).
- No dates or authors on Journal entries.
- No job listings, salaries, or "Careers"/jobs link in the header or footer.
- No sign-in visible on the site.
- No headline subtext or separate button in the homepage hero.

## §12 WHAT IS UNCERTAIN

- **Full-loop marquee duration:** not recorded (not measured); only the direction of movement (to the left) and its change within 10 seconds are verified.
- **Exact time/trigger of the newsletter pop-up:** not recorded; only "after about two minutes" was observed.
- **Shop menu behaviour when clicked:** not recorded (not clicked).
- **Ease Bed FAQ answers:** not recorded (not clicked).
- **Effect of choosing a size/headboard on price and dimensions:** not recorded (not used).
- **Shop menu categories other than Tables:** not opened; their listing contents are not recorded.
- **Journal "Read" entries:** not opened; their article contents are not recorded.
- **Footer links other than About/Contact** (Shipping, Materials guide, Return policy, Payment, Projects, Retailer, Imprint, Privacy, Terms of Service, Instagram, Pinterest, Facebook): not clicked; their destinations are not recorded.
- **"DE" language switch:** not clicked; the German version of the site is unverified.
- **"Bag (0)"/cart, "Add to cart", the Ease Bed shipping-country selector, the finance link, "Learn more about the Studio Store", care-tips links, "Custom build", pop-up close/submit actions and newsletter submit:** not clicked/used; the checkout and payment flow is unverified.
- **Mobile/tablet layout:** unverified.
- **Any page beyond those listed in §2 and §6:** not checked.
