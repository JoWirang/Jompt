# FINAL PROMPT — 1:1 REPLICA OF Pantry & Co

- **Site URL:** https://pantryco.example
- **SITE TYPE:** Tex-Mex restaurant / company profile + online ordering (menu, locations, catering, specials, contact; ordering via subdomain pantryco.example powered by Olo)
- **Observation date:** 26 Nov 2026 (live visual observation by Agot, 05:33–05:42 +03, batch 3 of the 2145-template project)
- **Source of truth:** `~/workspace/replika-website-270/inspeksi-visual-batch3-2026-11-26.md`, section "13. Pantry & Co"
- **Note:** hex values are visual estimates. No preview image was generated for this replica.

---

## ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyse and rebuild a website so it matches the original exactly 1:1.

## GOAL

Rebuild the Pantry & Co website (https://pantryco.example) so it is EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

## GROUND RULES

1. This is a replica task, not an audit. Record facts, then rebuild from those facts.
2. Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
3. Follow what EXISTS on the site. If a point does not exist on the site, write "not present on this site" — do not invent it.
4. What is copied is the DESIGN + CONTENT of the site itself (text, numbers, images, structure). The replica is for learning and design reference only, not to be published as another product.
5. Copy text VERBATIM. Do not paraphrase, summarise, or change capitalisation or punctuation. Do not fix typos. Do not change numbers, prices, or dates. Do not add any section, page, text, button, form, pop-up, cookie banner, newsletter, badge, or decoration that is not in the specification. Do not change the interaction model.

---

## 1. IDENTITY

- **Site name:** Pantry & Co
- **URL:** https://pantryco.example
- **Site type:** US Tex-Mex restaurant — homepage + Menu, Locations, Our Story, Catering, Specials, Contact Support, and a separate ordering site (pantryco.example, powered by Olo).
- **Observation date:** 26 Nov 2026
- **Currency:** dollars ($). The only prices on the homepage are promo prices; the Menu page shows calories, not prices, and prices are stated to vary by location.

## 2. SITE MAP

A MULTI-PAGE site. Main pages to replicate first: homepage + Menu, Locations, Our Story, Catering, Specials, Order, Contact Support.

| Page | URL | Reached from |
|---|---|---|
| Homepage | / | — |
| Menu | /menu | Nav "MENU & NUTRITION" |
| Locations | /locations | Nav "LOCATIONS" / "FIND A LOCATION" |
| Our Story | /story | Nav "ABOUT" → "OUR STORY" (note: guessing /about/our-story/ returned "Page not found") |
| Catering | /catering | Nav "CATERING" |
| Specials | /promotions/specials-and-deals | Top row "SPECIALS" |
| Order | pantryco.example | "ORDER NOW" button (powered by Olo) |
| Contact Support | /contact | Footer "CONTACT SUPPORT" |
| Just In Queso Foundation | (URL not recorded) | Nav "ABOUT" → "JUST IN QUESO FOUNDATION" — not opened |
| Fundraising | (URL not recorded) | Nav "ABOUT" → "FUNDRAISING" — not opened |

No pages behind login/paywall were observed. "Sign In" on the ordering site was not clicked during observation.

## 3. COLOUR PALETTE

All hex values below are VISUAL ESTIMATES, not values from a stylesheet (no colour values were recorded in the inspection report).

| Colour | Estimated hex | Used for |
|---|---|---|
| Black (chalkboard texture) | #111111 | Header and footer |
| Hot pink | #E6007E | "ORDER NOW" button |
| Yellow | #FFD200 | "FIND A LOCATION" panel |
| White | #FFFFFF | Main page background |
| Black / dark text | #111111 | Main text |
| Light grey | #F5F5F5 | Food-photo card space while the image has not rendered yet (white/grey placeholder) |

## 4. TYPOGRAPHY

- Display: all caps, bold, for headlines and section titles ("FLAT OUT FRESH", "FIESTA TIME", "GIFT CARDS. PERFECT FOR WHATEVER.").
- Body: all caps for nav labels and buttons; normal sentences for descriptions.
- Font weight, relative sizes, and line-height: not recorded in the inspection report — do not guess.
- Alignment: hero headlines are baked into the images (not live text in the DOM); section titles left-aligned (observed).

## 5. GENERAL LAYOUT

- Full-bleed black header; content sections inside a container.
- Maximum width, side padding, and spacing between sections: not recorded in the inspection report — do not guess.
- Corner radius: not recorded.

## 6. SECTION ORDER PER PAGE

### Homepage (/), top to bottom
1. Header (top row + main nav + "ORDER NOW" button)
2. Hero carousel (6 image slides)
3. "FLAT OUT FRESH" ("CHECK THE FRESHNESS")
4. "FIESTA TIME" ("ORDER CATERING")
5. "GIFT CARDS. PERFECT FOR WHATEVER." ("GET GIFT CARDS", "CHECK CARD BALANCE")
6. "FOR THOSE WHO LIKE IT HOT…OR NOT" (Hot Bar, no button)
7. "WE LOVE TO GIVE BACK" ("GIVE BACK")
8. "HUNGRY? READY TO ORDER?" ("ORDER NOW")
9. Footer (black)

### Menu (/menu)
1. "STARTERS MENU"
2. Category tabs: "Starters", "Sides", "Desserts", "Drinks", "Lil' Lizards", "Entrées"
3. Starter list (calories only, no prices; each with "ORDER" and "NUTRITION" buttons)

### Locations (/locations)
1. "FIND A Pantry & Co LOCATION NEAR YOU"
2. Search field + state filters
3. Location list (first entry verified; total count not counted)

### Our Story (/story)
1. "OUR STORY"
2. Video player (buffering, 0:00)
3. "OUR CORE VALUES" (tabs: "RESPECT", "QUALITY", "OPPORTUNITY", "INTEGRITY", "INNOVATION", "FUN", "COMMUNITY")

### Catering (/catering)
1. "READY TO FIESTA?" / "Call your local Pantry & Co or book online!"
2. "ORDER CATERING ONLINE", "DOWNLOAD MENU", "LOCATIONS & PRICING", "FAQS"
3. Catering packages ("TACO & BOWL BARS", "BURRITOS BY THE DOZEN", "BOXED MEALS", "PARTY PACKS", "EXTRAS", "BEVERAGES")

### Specials (/promotions/specials-and-deals)
1. "TACO TUESDAZE"
2. "THROWBACK THURSDAZE"
3. "IT'S PAYBACK TIME" / "15% OFF FOR PUBLIC SERVANTS"

### Order (pantryco.example)
1. "Search" with Mapbox map
2. "In-store Pickup" / "Delivery", "ASAP" / "Later", address field, "Search", "Sign In"
3. Footer "Online Ordering by Olo.com"

### Contact Support (/contact)
1. "GET IN TOUCH" + form
2. FAQ group "GOT QUESTIONS?"
3. "TELL US ABOUT IT" / "TAKE SURVEY"

## 7. PER SECTION

### 7.1 Header
- Black, chalkboard texture. Logo "Pantry & Co" (a hot sauce bottle as the letter "I").
- Top row: "SPECIALS", "REWARDS", "FRANCHISE", "FIND A LOCATION".
- Main nav: "MENU & NUTRITION", "LOCATIONS", "ABOUT" (dropdown: "OUR STORY", "JUST IN QUESO FOUNDATION", "FUNDRAISING"), "CATERING".
- Pink button: "ORDER NOW".
- Behaviour on scroll: not recorded.

### 7.2 Hero carousel (homepage)
- Image carousel, 6 slides. There is NO live headline text in the DOM — headlines are baked into the images. In the replica, show the headline text on the image panels as image text.
- Slide 1: "THROWBACK THURSDAZE" / "$8.99 BURRITO OR BOWL, CHIPS + DRINK" / "PRICES VARY BY LOCATION".
- Slide 2: "CHIMIRRITO" / "WITH BARBACOA" / "Add Barbacoa to any entree for $1.50 more" / "NEW!" / "HEAVY METAL FLAVOR".
- Slide 3: "BUY $25 IN GIFT CARDS GET $5 IN BONUS BUCKS" / "LOCO FOR TACOS".
- Slide 4: "$50 OFF CATERING ORDERS OF $350" / "PROMO CODE HOLCAT26".
- Slide 5: "TOY DRIVE" / "HELP US GIVE A LITTLE MORE THIS HOLIDAY SEASON" / "Benefiting: AdventHealth for Children" / "ROUND IT UP AT CHECKOUT / PURCHASE QUESO / DONATE ONLINE".
- Slide 6: "the HOT LINE" / "IF IT'S SPICY, IT HITS HERE FIRST" / "TEXT HOTLINE TO 429603" / "JOIN THE HOT LINE FOR EXCLUSIVE OFFERS, SURPRISE REWARDS, AND YOUR CHANCE TO WIN FREE Pantry & Co FOR A YEAR."
- Controls: "Previous slide", "Next slide", dots "Go to slide 1"–"Go to slide 6".
- The carousel auto-advances (slide 1 shown, then slide 2 without a click); the interval was not recorded.

### 7.3 "FLAT OUT FRESH"
- Title: "FLAT OUT FRESH". Button: "CHECK THE FRESHNESS".
- Body paragraph text: not recorded in the inspection report.

### 7.4 "FIESTA TIME"
- Title: "FIESTA TIME". Button: "ORDER CATERING".
- Body paragraph text: not recorded.

### 7.5 "GIFT CARDS. PERFECT FOR WHATEVER."
- Title: "GIFT CARDS. PERFECT FOR WHATEVER.". Buttons: "GET GIFT CARDS" and "CHECK CARD BALANCE".
- Body paragraph text: not recorded.

### 7.6 "FOR THOSE WHO LIKE IT HOT…OR NOT"
- Title: "FOR THOSE WHO LIKE IT HOT…OR NOT". Hot Bar. NO button.
- Body paragraph text: not recorded.

### 7.7 "WE LOVE TO GIVE BACK"
- Title: "WE LOVE TO GIVE BACK". Button: "GIVE BACK".
- Body paragraph text: not recorded.

### 7.8 "HUNGRY? READY TO ORDER?"
- Title: "HUNGRY? READY TO ORDER?". Button: "ORDER NOW".
- Body paragraph text: not recorded.

### 7.9 Footer
- Black. Links: "GIFT CARDS", "FRANCHISE", "CAREERS", "FUNDRAISERS", "Join E-club" / "EMAIL UPDATES", "BLOG", "CONTACT SUPPORT", "ALLERGEN INFORMATION", "TERMS & CONDITIONS", "PRIVACY POLICY", "ACCESSIBILITY", "Facebook", "Instagram", "Twitter", "Tik Tok".
- "©2026 Pantry & Co Restaurants, LLC."

### 7.10 "FIND A LOCATION" panel
- Full-width yellow panel below the header (not a centred modal), opened from "FIND A LOCATION".
- "FIND A Pantry & Co" / "Enter city and state, or zip code, select your location and click search."
- Links "Use my current location" and "View All Locations", field "CITY, STATE, OR ZIP CODE", button "SEARCH", and a close link.
- Closed again without entering anything during observation.

### 7.11 Menu — /menu
- "STARTERS MENU". Category tabs: "Starters", "Sides", "Desserts", "Drinks", "Lil' Lizards", "Entrées".
- Starters are listed with CALORIES ONLY, NO PRICES. Do not invent per-item prices — prices are stated to vary by location.
- "BEEFY QUESO" 1250 CAL; "CHIPS + GUAC" 1010 CAL; "CHIPS + SALSA" 720 CAL; "CHIPS + QUESO" 1060 CAL; "NACHOS" 1090–1170 CAL; "Pantry & Co TRIO" 1070 CAL; "ATOM BOMBS" 1230 CAL.
- Each with "ORDER" and "NUTRITION" buttons.
- Contents of tabs other than "Starters": not recorded in the inspection report.

### 7.12 Locations — /locations
- "FIND A Pantry & Co LOCATION NEAR YOU".
- Search field "CITY, STATE, OR ZIP CODE" and "SEARCH" button.
- State filters: "Florida", "North Carolina", "Alabama", "Tennessee", "Kentucky".
- First entry: "ALOMA & LAKEMONT", "1955 Aloma Ave. Winter Park, Florida 32792", "Mon–Sat 10:30 AM – 10:00 PM / Sunday 10:30 AM – 9:00 PM", phone "407-679-2132", buttons "ORDER NOW", "CATERING", "DIRECTIONS", "DOWNLOAD MENU".
- The total number of locations was NOT counted — do not invent the number.

### 7.13 Our Story — /story
- "OUR STORY".
- Video player: black video player with loading spinner, play button, "0:00", fullscreen/menu controls; it did NOT autoplay and did NOT start in this session — duration and content are NOT verified. In the replica, show the player in its buffering/0:00 state with an honest note; do not invent duration or content.
- "OUR CORE VALUES", tabs: "RESPECT", "QUALITY", "OPPORTUNITY", "INTEGRITY", "INNOVATION", "FUN", "COMMUNITY". Contents of each tab: not recorded.

### 7.14 Catering — /catering
- "READY TO FIESTA?" / "Call your local Pantry & Co or book online!"
- "ORDER CATERING ONLINE", "DOWNLOAD MENU", "LOCATIONS & PRICING", "FAQS".
- Packages: "TACO & BOWL BARS", "BURRITOS BY THE DOZEN", "BOXED MEALS", "PARTY PACKS", "EXTRAS" ("MEGAJUANA TRIO", "CHURRO FRIES", "FLAUTAS PLATTER"), "BEVERAGES".
- Buttons: "PLACE MY ORDER" and "GET HELP WITH YOUR ORDER".
- Recorded upcharges: steak "$1.50 per burrito" / "$1.50 upcharge"; chafing dishes "for additional $30".

### 7.15 Specials — /promotions/specials-and-deals
- "TACO TUESDAZE" — "two tacos, chips, and a drink for $7.99 on Tuesdays".
- "THROWBACK THURSDAZE" — "a burrito or bowl, chips, and a drink for $8.99 on Thursdays".
- "IT'S PAYBACK TIME" / "15% OFF FOR PUBLIC SERVANTS" ("Teachers, Nurses, Firefighters, EMT, Military and Law Enforcement").
- Buttons: "ORDER NOW", "FIND A Pantry & Co".

### 7.16 Order — pantryco.example (powered by Olo)
- "Search" with Mapbox map, "In-store Pickup" / "Delivery", "ASAP" / "Later", field "Address, City and State, or Postal Code", "Search" button, "Sign In", footer "Online Ordering by Olo.com".
- With the browser location appearing to be New York, it showed: "We were unable to find any participating locations in your area for online ordering."
- No search was performed during observation; search results in other locations are not verified.

### 7.17 Contact Support — /contact
- "GET IN TOUCH" / "Need to get in touch with us? Complete the form below…".
- Form fields: "INQUIRY TYPE" (default "Mobile App & Reward Issues"), "STORE LOCATION", "DATE OF EXPERIENCE", "HUMAN", "FIRST NAME", "LAST NAME", "EMAIL", "PHONE", "MESSAGE", "HOW MANY MONTHS IN A YEAR?" ("Numbers only"), button "SEND IT" — not filled in during observation.
- FAQ group "GOT QUESTIONS?": "Catering", "Delivery", "Employment", "Flathead Rewards", "Franchise", "Gift Cards", "Menu", "Online Ordering", "Special Offers".
- "TELL US ABOUT IT" / "TAKE SURVEY".

## 8. COMPONENTS & INTERACTIONS

- Hero carousel: auto-advance + manual controls "Previous slide"/"Next slide" + dots "Go to slide 1"–"Go to slide 6".
- "ABOUT" dropdown: "OUR STORY", "JUST IN QUESO FOUNDATION", "FUNDRAISING".
- "FIND A LOCATION" panel: full-width yellow panel below the header, not a centred modal.
- Menu category tabs: "Starters", "Sides", "Desserts", "Drinks", "Lil' Lizards", "Entrées".
- Locations state filters: "Florida", "North Carolina", "Alabama", "Tennessee", "Kentucky".
- "OUR CORE VALUES" tabs: "RESPECT", "QUALITY", "OPPORTUNITY", "INTEGRITY", "INNOVATION", "FUN", "COMMUNITY".
- Our Story video player: black player, loading spinner, play button, "0:00", fullscreen/menu controls; no autoplay, did not start.
- Contact form: shown as an element only, not filled in, not submitted.
- NO loader, NO video on the homepage, NO cookie banner / consent pop-up / newsletter modal on any page visited.
- Most visible behaviour: slow image loading — large images stay blank/pending for several seconds before rendering; menu food photos first appear as empty white card space.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hero carousel auto-advance | Otomatis (autoplay) | Slide hero berganti otomatis tanpa klik (slide 1 tampil, lalu slide 2) | tidak tercatat | V |
| 2 | Hero carousel manual prev/next dan dot | Klik "Previous slide" / "Next slide" / dot "Go to slide 1"–"Go to slide 6" | Slide hero berganti sesuai kontrol yang diklik | tidak tercatat | V |
| 3 | Panel "FIND A LOCATION" buka/tutup | Klik "FIND A LOCATION" / tautan close | Panel kuning lebar penuh muncul di bawah header, lalu tertutup lagi | tidak tercatat | V |
| 4 | Load gambar lambat (hero dan menu) | Load halaman | Gambar besar tetap kosong/pending beberapa detik sebelum render; foto makanan mula-mula ruang kartu putih kosong | tidak tercatat | V |
| 5 | Dropdown "ABOUT" | Klik/hover "ABOUT" | Menu dropdown menampilkan "OUR STORY", "JUST IN QUESO FOUNDATION", "FUNDRAISING" | tidak tercatat | V |
| 6 | Tab kategori Menu berganti | Klik tab "Starters", "Sides", "Desserts", "Drinks", "Lil' Lizards", "Entrées" | Isi tab selain "Starters" tidak tercatat; pergantian tab tidak terverifikasi diklik | tidak tercatat | B |
| 7 | Filter negara bagian Locations | Klik filter "Florida", "North Carolina", "Alabama", "Tennessee", "Kentucky" | Filter tampil; hasil penyaringan tidak terverifikasi | tidak tercatat | B |
| 8 | Tab "OUR CORE VALUES" berganti | Klik tab "RESPECT", "QUALITY", "OPPORTUNITY", "INTEGRITY", "INNOVATION", "FUN", "COMMUNITY" | Isi tiap tab tidak tercatat; pergantian tab tidak terverifikasi | tidak tercatat | B |
| 9 | Grup FAQ Contact "GOT QUESTIONS?" buka/tutup | Klik grup "Catering", "Delivery", "Employment", "Flathead Rewards", "Franchise", "Gift Cards", "Menu", "Online Ordering", "Special Offers" | Grup tampil; model buka/tutup dan isinya tidak terverifikasi | tidak tercatat | B |
| 10 | Pencarian lokasi Order (Mapbox) | Isi field alamat lalu klik "Search" | Halaman tampil dengan peta Mapbox; pencarian tidak dilakukan selama observasi | tidak tercatat | B |
| 11 | Hover state (semua elemen) | Hover | Tidak dites selama observasi | tidak tercatat | B |
| 12 | Scroll-reveal section | Scroll, saat masuk viewport | Tidak ada timing scroll-reveal yang jelas teramati — section sekadar hadir saat scroll | tidak tercatat | B |
| 13 | Loader awal (load pertama / reload) | Load halaman | Tidak ada loader yang terlihat; load pertama hero kosong karena gambar lambat, bukan preloader bermerek | tidak tercatat | X |
| 14 | Video di homepage | — | Tidak ada video di homepage | tidak tercatat | X |
| 15 | Pemutaran video Our Story | Klik tombol play | Player buffering di 0:00, tidak autoplay dan tidak mulai di sesi ini; durasi dan isi tidak terverifikasi | tidak tercatat | B |
| 16 | Cookie banner / pop-up consent / modal newsletter | Load halaman | Tidak ada yang muncul di homepage maupun di Menu, Locations, Our Story, Catering, Specials, Contact, atau situs pemesanan | tidak tercatat | X |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://pantryco.example — dicek terminal 27 Nov 2026, homepage 152.602 byte, CSS 3 file, total 667.884 karakter (app.62493f48.css 606.087 byte, 0.8e868af8.css 30.493, mapbox-gl.css 31.301).
- Font: East Sea Dokdo, Francois One, Londrina Solid, Special Elite, chainprinter, tomarik-brush (display); Helvetica, Segoe UI (body) — font-family di app.62493f48.css; file woff2 tidak tercatat di HTML mentah.
- Warna token: #1ebbdb, #fd9125, #fff, #151515, #490d70, #fedc00, #fbfe00, #bfe52e, #fb6521, #d50232 (hex tersering di app CSS).
- Prompt box / elemen utama: tidak ada prompt box; H1 tidak ada di HTML mentah (headline hero menempel di gambar, sesuai laporan); tidak ada inline style="transition..." di HTML mentah (0).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Tangga transition-duration | 50ms–750ms (naik 50ms) | tidak tercatat | app.62493f48.css (15 nilai, masing-masing 1x) |
  | Swiper preloader spin | 1s steps(12) infinite | steps(12) | app.62493f48.css |
  | Mapbox spin | 2s infinite | linear | mapbox-gl.css |
  | Mapbox user-location dot pulse | 2s infinite | tidak tercatat | mapbox-gl.css |
  Easing tersering: ease-out (42x), ease-in (16x), ease-in-out (14x), ease (10x); cubic-bezier(.55, .085, .68, .53) / (.25, .46, .45, .94) / (.455, .03, .515, .955) masing-masing 3x. Keyframes: mapboxgl-spin, mapboxgl-user-location-dot-pulse, spinAround, swiper-preloader-spin.
- Layout & mobile: breakpoint max-width 768px (289 aturan), min-width 769px (66), 479px (61), 1023px, 1024px, 1216px, 1408px; radius tersering 15px (66), 20px (26), 10px (13); font-size tersering 18px (86), 22px (46), 20px (40), 40px (29); prefers-reduced-motion: tidak ada di CSS (0).
- Yang BELUM TERAMATI: interval auto-advance carousel hero (tidak ada nilai autoplay di CSS/HTML — 0 kemunculan "autoplay" di HTML mentah); durasi transisi ganti slide (Swiper; tidak ada di CSS); durasi buka/tutup panel lokasi, dropdown, tab, FAQ (tidak ada di CSS); durasi scroll-reveal & hover; ukuran H1 (tidak ada H1 di HTML mentah).

Terdokumentasi: 5 gerakan. Belum teramati: 11 gerakan.

## 9. FLOWS

- Ordering: click "ORDER NOW" → pantryco.example → choose "In-store Pickup"/"Delivery", "ASAP"/"Later", fill in the address field, click "Search". No search was performed during observation; with the browser location appearing to be New York it showed "We were unable to find any participating locations in your area for online ordering."
- Find a location: click "FIND A LOCATION" → yellow panel → fill in "CITY, STATE, OR ZIP CODE" → click "SEARCH". Nothing was entered during observation.
- Catering: "READY TO FIESTA?" → "ORDER CATERING ONLINE" / "PLACE MY ORDER". The catering order flow was not run.
- Contact: fill in the form → click "SEND IT". The form was not filled in or submitted.
- Gift cards: "GET GIFT CARDS" / "CHECK CARD BALANCE" — destination pages were not opened during observation.

## 10. RESPONSIVE

- Mobile/tablet behaviour: not verified during observation — do not guess.
- Observation was done on desktop (cloud browser).

## 11. WHAT DOES NOT EXIST

- Initial loader (first load hero is blank because of slow images, not a branded preloader; no loader text, percentage, logo animation, or spinner).
- Video on the homepage.
- Cookie banner, consent pop-up, or newsletter modal on any page visited.
- Per-item prices on the Menu page (calories only).
- Button in the "FOR THOSE WHO LIKE IT HOT…OR NOT" (Hot Bar) section.
- Item prices on the homepage other than promo prices.

## 12. WHAT IS STILL UNCERTAIN

- Hero carousel auto-advance interval and the duration/easing of any animation (not recorded).
- Duration, title, or content of the Our Story video (still buffering at 0:00).
- Exact total number of locations (long list covering five states; not counted one by one).
- Per-item menu prices (the Menu page shows calories, not prices, and prices are stated to vary by location).
- Contents of Menu tabs other than "Starters"; contents of the "OUR CORE VALUES" tabs; contents of the Contact FAQ groups.
- Full body paragraph text under each homepage section (only headings, labels, and short prices were quoted).
- Whether a cookie banner appears for other regions/visits (none appeared in this session).
- Just In Queso Foundation, Fundraising, Rewards, Franchise, Gift Cards, Careers, Blog, Allergen Information, Terms & Conditions, Privacy Policy, Accessibility pages (not opened).
- Exact colour hex values, font weights, font sizes, container width, padding, spacing between sections (not recorded).
- Hover behaviour and mobile/tablet behaviour.
