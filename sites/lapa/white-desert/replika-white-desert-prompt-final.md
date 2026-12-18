# Final Replica Prompt — Alder Systems 46
- URL: https://aldersystems46.example
- Site type: Company profile / landing page for an Antarctic expedition operator (multi-page site)
- Observation date: Thursday, 26 November 2026, around 09:10–09:15 UTC (live visual observation on desktop, viewport 1919×998)
- Source: ~/workspace/replika-website-270/inspeksi-visual-batch25-2026-11-26.md, Alder Systems 46 section (#121)
- Note: hex values below are visual estimates, not values from the stylesheet.

## Role
You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends. Rebuild the website https://aldersystems46.example (Alder Systems 46) so it is EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

## Ground rules
- The audit prompt is NOT the replica prompt. Record facts, then rebuild from those facts.
- Work in 5 phases: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
- Copy text VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is all capitals in the original stays all capitals.
- Do NOT fix typos/spelling in the original. Do NOT change numbers, prices, or dates. "US $75,250" stays "US $75,250".
- Do NOT add anything: no extra section, page, text, button, form, popup, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration that is not in the specification.
- Do NOT change the interaction model. If the original shows all rows at once, do not make an accordion. If the original is scroll-pinned, do not make a clickable carousel.
- Do NOT change the page architecture. A multi-page site stays multi-page.
- Do NOT move elements. A date that belongs to a section stays in that section, not in the footer.
- Do NOT freeze transient animations. Scramble/glitch text must end as readable normal text, matching the final state on the original site.
- If a detail is uncertain, pick the version closest to the original site, do NOT invent, and write it under "NOT YET CERTAIN".

## §1 — IDENTITY
- Site name: Alder Systems 46
- URL: https://aldersystems46.example
- Site type: Company profile / landing page for an Antarctic expedition operator (multi-page site)
- Observation date: Thursday, 26 November 2026, around 09:10–09:15 UTC
- Homepage page title: "Luxury Adventures in Antarctica | Alder Systems 46"

## §2 — SITEMAP
- Multi-page site.
- Homepage: https://aldersystems46.example (main page to replicate)
- /prices — "Dates & Rates" (the pricing replacement; season selector "2026 – 2027" / "2027 – 2028")
- /about/founders — "Founders" (the /about replacement)
- /enquire — "Enquire" (the /contact redirect target)
- The site's own 404 page: /pricing and /about return a "NOT FOUND" / "The page you're looking for doesn't exist." page with no redirect
- /blog redirects to the homepage (no separate Blog page)
- /contact redirects to /enquire
- /careers redirects to /about/founders
- Hierarchy: homepage → /prices, /about/founders, /enquire; the footer links Itineraries, Camps, Antarctica, About, Social (individual itinerary/camp/region pages were not opened — unverified)
- Main pages to replicate: homepage + /prices + /about/founders + /enquire + the site's 404 page

## §3 — COLOUR PALETTE (visual estimates)
- Main background: white / very light ice (#FFFFFF / #F7F8F7 estimated)
- Main text: near-black / charcoal (#111111 estimated)
- Secondary text: dark grey (#555555 estimated)
- Hover accent: orange (observed on the header "Rates" button on hover; hex not recorded)
- Hero: photo of the view from an aeroplane window over icebergs / ice shelf (ice blue, white)
- Image placeholder while loading: plain grey (observed before the hero photo and the 404 banner photo loaded)
- No dark/light mode observed.

## §4 — TYPOGRAPHY
- Display: large capital letters, grotesque sans-serif, medium–bold weight (observed); hero H1 "ANTARCTICA" is gigantic, centred
- Body: sans-serif, regular, relatively small–medium size
- Labels/coordinates: small capital letters with wide tracking (e.g. camp coordinates, "CPT – WFR")
- Alignment: hero centred; section body text left-aligned (observed)
- Font weights were not measured from the stylesheet — recorded from visual observation.

## §5 — GENERAL LAYOUT
- Full-bleed hero with photo; section content inside a wide container
- Header: "Alder Systems 46" logo centred; left, three buttons "Experience", "Operation", "About"; right, links "Rates" and "Enquire"
- Large breathing space between sections; thin divider lines between content groups (observed)
- Corner radius: small / near 0 on cards (observed)
- No sidebar.

## §6 — SECTION ORDER PER PAGE

### Homepage (https://aldersystems46.example)
1. Header/nav
2. Hero — H1 "ANTARCTICA"
3. Intro — "VAST, MAJESTIC AND UNIMAGINABLY BEAUTIFUL — SETTING FOOT IN ANTARCTICA'S FABLED INTERIOR REMAINS A RARE AND EXTRAORDINARY EXPERIENCE." + "OUR SEASON"
4. "OUR TRIPS" — five cards
5. Quote — "Patrick Woodhead", "Co-Founder & CEO"
6. "OUR CAMPS" / "POLAR COMFORT" — three camps
7. Quote — "STANLEY STEWART"
8. Flight — "CPT – WFR", "TO THE END OF THE EARTH"
9. CTA — "START PLANNING YOUR ADVENTURE"
10. "HOW IT WORKS" — six steps
11. Footer

### /prices ("DATES & RATES")
1. Header/nav
2. Heading "DATES & RATES" + rates intro per person sharing + season selector "2026 – 2027" / "2027 – 2028"
3. Six itinerary cards with prices
4. Footer

### /about/founders ("FOUNDERS")
1. Header/nav
2. H1 "FOUNDERS" / "HOW IT ALL STARTED" / "OUR STORY"
3. Tabs/buttons "Founders" / "Foundation" / "Sustainability" / "Our Partner"
4. Origin summary + Patrick Woodhead quote ("Polar Explorer")
5. Cards "FOUNDATION" / "OPERATION" / "SUSTAINABILITY" / "REGIONS" (each with "Learn More")
6. Footer

### /enquire ("START PLANNING")
1. Header/nav
2. H1 "START PLANNING" + Guest Relations subtext
3. Enquiry form (not filled in)
4. Quote "NICK REMSEN"
5. Footer

### Site 404 page (/pricing, /about)
1. Header/nav
2. H1 "NOT FOUND" + "The page you're looking for doesn't exist." + mountain photo
3. Footer

## §7 — PER SECTION

### Homepage — Header
- "Alder Systems 46" logo centred (link)
- Left: three dropdown-style buttons — "Experience", "Operation", "About" (not clicked; menu contents unverified)
- Right: links "Rates" (to /prices) and "Enquire" (to /enquire)

### Homepage — Hero
- H1 "ANTARCTICA"
- Subtext: "Luxury and adventure in the most remote place on Earth" and "The Last Continent"
- Button "Watch Film" (labelled "Video preview Watch Film")
- Hero image: view from an aeroplane window over icebergs / ice shelf
- Pinned / scroll-driven hero: the hero image and the giant "ANTARCTICA" text stay visible over a long scroll distance, with mist/cloud overlays ("Mist transition", "Clouds overlay", "Clouds overlay 2")

### Homepage — Intro
- Heading: "VAST, MAJESTIC AND UNIMAGINABLY BEAUTIFUL — SETTING FOOT IN ANTARCTICA'S FABLED INTERIOR REMAINS A RARE AND EXTRAORDINARY EXPERIENCE."
- Sub-heading: "OUR SEASON"
- Summary: November–February season, flights from Cape Town, camps limited to 12 guests, "a team of over 100 on the ground"

### Homepage — "OUR TRIPS"
- Five cards:
  - "Baby Penguins & Blue Tunnels" — US $75,250 — "Early Season"
  - "South Pole & Penguins" — US $115,500 — (no season label on the homepage)
  - "South Pole & Blue Rivers" — US $115,500 — "Late Season"
  - "The Long Stay" — US $110,500 — "Late Season"
  - "Antarctica in a Day" — US $16,500 — "Entire Season"
- Prices are written exactly "US $" as on the site (not "$" alone and not "USD")
- Whether the cards sit in a carousel is not recorded

### Homepage — Patrick Woodhead quote
- Name "Patrick Woodhead", role "Co-Founder & CEO"
- Quote about two decades of Alder Systems 46; long text summarised, not quoted in full

### Homepage — "OUR CAMPS" / "POLAR COMFORT"
- Text: "With only six suites per camp…"
- Three camps:
  - "WHICHAWAY" — "Our original camp, newly reimagined." — "[70º 48' 00\" S, 11º 23' 00\" E]"
  - "ECHO" — "Inspired by astronauts, used by explorers." — "[71°32'47\" S, 8°50'11\" E]"
  - "EXPLORER" — "Polar adventure meets chalet-style." — "[71º 31' 37\" S, 8º 51' 20\" E]"

### Homepage — Stanley Stewart quote
- Name "STANLEY STEWART"
- Quote: "…the coldest, driest, highest, windiest space on the planet. But its beauty is what will break your heart."

### Homepage — Flight "CPT – WFR"
- Heading: "TO THE END OF THE EARTH"
- "Cape Town" — "33º 58' 17\" S 18º 36' 13\" E"
- "Wolf's Fang Runway" — "71° 31' S, 08° 48' E"
- "Flying time" — "05:30 HRS"
- "Distance" — "4,220 KM / 2,610 MI"
- "Average summer temp. on ice" — "-5°C / 23° F"
- Second "Watch Film" button here

### Homepage — CTA
- "START PLANNING YOUR ADVENTURE", link "Get in touch"

### Homepage — "HOW IT WORKS"
- Six steps (text present on the page): "1. Consultation", "2. Confirmation", "3. Planning", "4. On-Boarding", "5. Safety Briefing", "6. Departure"; a "Close" button is also listed
- A deposit is mentioned (amount not stated), travel insurance / medical check "within 30 days", safety briefing in Cape Town at "16 Loop Street", and an online Boutique
- Not clicked to open it, so whether this is an expandable panel or a section is not recorded

### Homepage — Footer
- Contact groups:
  - "Guests Enquiries" — hello@aldersystems46.example, "+27 82 572 8582", "Schedule a call"
  - "Trade Enquiries" — hello@aldersystems46.example, "+27 64 890 1472"
  - "Other Enquiries" — hello@aldersystems46.example, hello@aldersystems46.example, hello@aldersystems46.example
- Link columns:
  - "Itineraries" — the five trips above plus "Discovery Week", "View All"
  - "Camps" — "Whichaway Camp", "Echo Base", "Explorer Camp", "View All"
  - "Antarctica" — "The High Polar Plateau", "Ice Shelf Coast", "Emperor Penguin Ice Fields", "The Mountains", "The Rock Oasis", "Aviation", "View All"
  - "About" — "Founders", "Echo Charlie"
  - "Social" — "Instagram", "LinkedIn", "Facebook", "Youtube"
- Buttons/links: third "Watch Film", "Dates & Rates", "Enquire now", "Newsletter Signup"
- Award/badge images: "IAATO", "Carbon Neutral", "Global Vision Awards", "Condé Nast", "TripAdvisor", "20 Years"
- Quote: "“We all have our own white South”" — "SIR ERNEST SHACKLETON"
- Legal: "Website Terms of Use", "Booking Terms", "Privacy Policy", "Cookies Policy", "Website by Malvah"
- Copyright exactly: "Whitedesert©2026. All rights reserved." (no space after "White")
- Round dark live-chat button (chat-bubble icon) visible bottom right in the homepage footer view; not clicked

### /prices — "DATES & RATES"
- Intro: "Our trip dates are fixed, with rates priced per person, sharing. Solo travellers are welcome, as are exclusive-use families and groups, from age 10 to 85 years old."
- Season selector "2026 – 2027" / "2027 – 2028" (2026–2027 shown; 2027–2028 prices not checked)
- Six itineraries, priced per person sharing:
  - "Baby Penguins & Blue Tunnels" — Whichaway Camp/Echo Base US $75,250; Explorer Camp US $65,000. "See Emperor chicks take their first steps and explore the Blue Ice Tunnels on this early-season journey."
  - "South Pole & Penguins" — Whichaway/Echo US $115,500; Explorer US $95,000. "Our most popular itinerary, which includes a journey to the South Pole — visited by fewer than 500 people each year — and a visit to the Emperor Penguin colony."
  - "South Pole & Blue Rivers" — Whichaway/Echo US $115,500 (no Explorer price listed). "Our newest itinerary."
  - "The Long Stay" — Whichaway/Echo US $110,500 (no Explorer price listed). "Experience both of our main camps — Whichaway and Echo — on our longest itinerary".
  - "Antarctica in a Day" — US $16,500 (no camp label). "Cape Town to Antarctica and back — descend into an ice cave, rappel down a glacier and toast with champagne in our ice bar".
  - "Discovery Week" — Explorer Camp US $45,000 (no Whichaway/Echo price listed; not shown in the homepage trip list, only in the footer and on /prices). "Join a one-of-a-kind week immersed in the awe-inspiring landscapes of Antarctica, led by renowned scientists".
- Every /prices card has "Trip Dates", "More info"/"More Info", and "Start planning" controls — none clicked, so specific trip dates are not recorded
- Inclusions (from homepage/prices text; no separate inclusions list was visible): Airbus business-class flight Cape Town–Wolf's Fang Runway, camp stay (six suites per camp, heated pods, fresh running water, gourmet-chef food, wine), guided activities

### /about/founders — "FOUNDERS"
- Page title: "About Alder Systems 46 | Founders"
- H1 "FOUNDERS" / "HOW IT ALL STARTED" / "OUR STORY"
- Tabs/buttons "Founders", "Foundation", "Sustainability", "Our Partner" (not clicked)
- Origin summary: "a handful of tents" becoming a "world-leading Antarctic enterprise"
- Patrick Woodhead quote ("Polar Explorer")
- Cards "FOUNDATION" ("Making an impact at the edge of the world."), "OPERATION", "SUSTAINABILITY", "REGIONS", each with "Learn More" (not clicked)

### /enquire — "START PLANNING"
- Page title: "Enquire | Alder Systems 46"
- H1 "START PLANNING"
- Subtext: "Please share a few details, and our Guest Relations team will be in touch within 24 hours to discuss your Antarctic adventure."
- Form (NOT filled in). Fields/sections:
  - "When do you want to travel?" ("This Season Nov 2026 - Feb 2027", "Next Season Nov 2027 - Feb 2028")
  - "Travel Month?" ("November", "December", "January", "Not sure", "Day trip from Cape Town")
  - "What are you interested in?" ("Baby Penguins", "South Pole", "Ice Tunnels", "Blue Rivers", "Science Week", "Not sure")
  - "Contact Information" ("Name*", "Surname*", "Email Address*", "Country" dropdown, "City / Zip / Time Zone", telephone country-code dropdown "+ext" plus "Phone Number", "Tell us more about your trip: number of travellers, celebrations, aspirations, etc.")
  - "Submit Form" button (appeared disabled in the page view)
- Quote on the page: "NICK REMSEN"

### Site 404 page
- H1 "NOT FOUND"
- Text: "The page you're looking for doesn't exist."
- Page title: "Alder Systems 46 | Luxury adventures in Antarctica"
- Mountain photo (appears after a brief grey placeholder)
- Applies to /pricing and /about (no redirect)

## §8 — COMPONENTS & INTERACTIONS
- Header dropdowns "Experience", "Operation", "About": dropdown-style, not clicked — contents and behaviour unverified
- Pinned / scroll-driven hero (see §8A)
- Trip and camp cards: static in the views seen; whether a carousel is not recorded
- "HOW IT WORKS": six steps listed as text; open/close panel behaviour unverified
- /prices controls "Trip Dates", "More info"/"More Info", "Start planning": not clicked — behaviour not recorded
- /prices season selector "2026 – 2027" / "2027 – 2028": only the 2026–2027 season was checked
- "Watch Film" buttons (3×): not clicked; no video element observed on any page
- Cookie banner: appears on every page, bottom right; "Accept"/"Reject" buttons not clicked
- Round dark live-chat button: not clicked
- "Newsletter Signup": not clicked
- /enquire form: not filled in; "Submit Form" appeared disabled
- No marquee, auto-advancing carousel, animated counter, rotating headline words, or cursor effect observed

## §8A — ANIMATION MOVEMENT TABLE

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hero pinned / scroll-driven — gambar hero dan teks raksasa "ANTARCTICA" tetap terlihat untuk jarak scroll yang panjang, dengan overlay kabut/awan ("Mist transition", "Clouds overlay", "Clouds overlay 2") | Scroll | Hero tetap di layar saat scroll awal; konten utama lalu bergerak melalui section di atasnya | tidak tercatat | V |
| 2 | Gambar memudar / memuat — foto hero dan banner 404 muncul setelah placeholder abu-abu awal | Load halaman | Placeholder abu-abu polos, lalu foto muncul | 250ms ease-in-out (fadeIn, CSS) | V |
| 3 | Hover tombol header "Rates" tersorot oranye | Hover | Tombol "Rates" terlihat tersorot oranye saat kursor di atasnya | 300ms (transition: color .3s, CSS) | V |
| 4 | Panel "HOW IT WORKS" buka/tutup | Klik | Tidak tercatat — tidak diklik, apakah panel bisa diperluas atau section statis tidak terverifikasi | tidak tercatat | B |
| 5 | Kartu trip dan camp — carousel atau statis | Scroll / klik | Tidak tercatat — apakah kartu berada dalam carousel tidak terverifikasi | tidak tercatat | B |
| 6 | Kontrol "MORE INFORMATION" di /prices | Klik | Tidak tercatat — tidak diklik, apakah membuka modal/panel tidak terverifikasi | tidak tercatat | B |
| 7 | Tombol "Watch Film" (3×: hero, section flight, footer) — memutar film | Klik | Tidak tercatat — tidak diklik, tidak ada video yang diputar | tidak tercatat | B |
| 8 | Pemilih musim /prices "2026 – 2027" / "2027 – 2028" — ganti harga | Klik | Tidak tercatat — hanya musim 2026–2027 yang dicek | tidak tercatat | B |
| 9 | Kontrol kartu /prices "Trip Dates", "More info", "Start planning" | Klik | Tidak tercatat — tidak ada yang diklik; tanggal trip spesifik tidak tercatat | tidak tercatat | B |
| 10 | Cookie banner — tombol "Accept" / "Reject" menutup banner | Klik | Tidak tercatat — tidak ada tombol yang diklik | tidak tercatat | B |
| 11 | Tombol live-chat bundar gelap — membuka chat | Klik | Tidak tercatat — tidak diklik | tidak tercatat | B |
| 12 | Tombol footer "Newsletter Signup" | Klik | Tidak tercatat — tidak diklik | tidak tercatat | B |
| 13 | Menu dropdown header "Experience", "Operation", "About" — membuka menu | Klik / hover | Tidak tercatat — tidak dibuka | tidak tercatat | B |
| 14 | Scroll reveal — section muncul saat masuk viewport | Scroll | Tidak tercatat — konten hanya muncul saat scroll; tidak diverifikasi sebagai gerakan terpisah | 1.4s (reveal-opacity); 1.4s cubic-bezier(.16,1,.3,1) (reveal-transform, CSS) | B |
| 15 | Loader / preloader | Load halaman | Tidak ada di situs — tidak ada loading screen, spinner, atau preloader yang teramati di halaman mana pun | tidak tercatat | X |
| 16 | Marquee / ticker teks berjalan | Otomatis | Tidak ada di situs | tidak tercatat | X |
| 17 | Carousel yang maju otomatis | Otomatis | Tidak ada di situs | tidak tercatat | X |
| 18 | Counter animasi / angka menghitung naik | Scroll | Tidak ada di situs | tidak tercatat | X |
| 19 | Headline kata berputar | Otomatis | Tidak ada di situs | tidak tercatat | X |
| 20 | Efek kursor kustom | Gerakan mouse | Tidak ada di situs | tidak tercatat | X |
| 21 | Video autoplay | Load halaman | Tidak ada di situs — tidak ada elemen video yang teramati di halaman mana pun | tidak tercatat | X |

Documented: 3 movement(s). Not observed: 18 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystems46.example — dicek terminal 27 Nov 2026, homepage 166.308 byte, CSS 14 file, total 99.683 karakter.
- Font: Cardinal Classic Long (display/serif), Inter Tight, Oswald; variabel --font-display / --font-sans / --font-condensed. File woff2 tidak tercatat di HTML mentah.
- Warna token: #fff (17x), #000 (10x), #1f2a44 (navy), #f2f2f2, aksen oranye #ff7e15.
- Prompt box / elemen utama: hero memakai elemen `<video autoPlay loop muted playsInline preload="metadata" class="hero-banner_video">` (sumber video Cloudflare Stream mp4). H1 "ANTARCTICA" tidak ada di HTML mentah (di-render JS) — ukuran H1 tidak tercatat di HTML mentah.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | fadeIn (gambar memudar saat load) | 250ms | ease-in-out | CSS (`animation:.25s ease-in-out 50ms forwards fadeIn`) |
  | page-enter (transisi masuk halaman) | 800ms | cubic-bezier(.76,0,.24,1) | CSS |
  | page-exit (transisi keluar halaman) | 800ms | cubic-bezier(.25,1,.5,1) | CSS |
  | reveal-opacity / reveal-transform (scroll-reveal) | 1.4s | — / cubic-bezier(.16,1,.3,1) | CSS (`animation:1.4s both reveal-opacity,1.4s cubic-bezier(.16,1,.3,1) both reveal-transform`) |
  | pulsed (denyut) | 2s (--pulse-duration) | ease-out infinite | CSS (`animation:pulsed var(--pulse-duration) ease-out infinite`) |
  | Transisi umum (token) | 300ms / 450ms | ease-in-out / cubic-bezier(.5,1,.89,1) / cubic-bezier(.76,0,.24,1) | CSS (`--transition-ease-in-out:all .3s ease-in-out`; `--transition-ease-out:all .3s cubic-bezier(.5,1,.89,1)`; `--transition-wd:all .45s cubic-bezier(.76,0,.24,1)`) |
  | Hover (warna) | 300ms | — | CSS (`transition:color .3s`) |
  | Opacity | 200–400ms | ease-in-out / ease-out | CSS |
  | Transform | 200ms / 600ms / 1s | — / cubic-bezier(.4,0,.2,1) / cubic-bezier(.16,1,.3,1) | CSS |
  | Easing tersering | — | ease-out (73x), lalu ease-in-out (11x) | CSS |
- Layout & mobile: breakpoint max-width 767/768/1023/1279px, min-width 768/769/1560px; radius tersering .125rem (2px, 7x) lalu .275rem (6x); H1, container, dan grid tidak tercatat di HTML mentah (class ter-hash / di-render JS); `prefers-reduced-motion` tidak ada di CSS.
- Yang BELUM TERAMATI: ukuran H1 / container / grid di HTML mentah; durasi panel "HOW IT WORKS", dropdown header, cookie banner, dan kontrol /prices (tidak ada nilai spesifik di CSS); durasi marquee/carousel (tidak ada di CSS).
- Catatan: HTML mentah homepage mengandung elemen `<video>` hero (autoplay, loop, muted) — berbeda dengan laporan observasi browser batch 25 yang mencatat "tidak ada elemen <video>". Dicatat di sini; perlu verifikasi ulang saat observasi berikutnya, bukan keputusan sepihak di sini. Durasi video tidak tercatat (tidak ada nilai durasi di HTML/CSS).


## §9 — FLOWS
- Enquiry (/enquire): pick season → pick travel month → pick interest → fill Contact Information → "Submit Form" (appeared disabled; form not filled in or submitted during observation)
- "HOW IT WORKS": "1. Consultation" → "2. Confirmation" (deposit, amount not stated) → "3. Planning" → "4. On-Boarding" (travel insurance / medical check "within 30 days") → "5. Safety Briefing" (Cape Town, "16 Loop Street") → "6. Departure"
- No cart/checkout (not an online shop); no sign-in seen or attempted

## §10 — RESPONSIVE
- Desktop only observed (screenshot 1919×998)
- Mobile/tablet layout unverified — do not guess
- Header behaviour on scroll not recorded separately

## §11 — WHAT DOES NOT EXIST
- No pricing page (/pricing = 404)
- No /about page (/about = 404)
- No Blog/Journal page (/blog redirects to the homepage)
- No separate Careers page (/careers redirects to /about/founders; no job list)
- No loader/preloader
- No video element on any page opened
- No marquee, auto-advancing carousel, animated counter, rotating headline words, cursor effect
- No monthly/annual prices, billing toggle, free plan/trial (not a subscription product)
- No deposit amount, other currencies, tax/fee figures
- No pop-up or modal other than the cookie banner

## §12 — NOT YET CERTAIN
- Header menus "Experience", "Operation", "About" (not opened)
- Individual itinerary pages, camp pages, Antarctica region pages, "View All" links (not opened)
- "Trip Dates" and "More info", "Start planning", "Schedule a call" controls (not clicked)
- Footer links "Dates & Rates" / "Enquire now", "Newsletter Signup", social media links, legal/policy pages (not clicked/opened)
- "Watch Film" buttons (not clicked; video autoplay/duration not recorded)
- "MORE INFORMATION" on /prices (not clicked)
- 2027–2028 season prices (not checked)
- Tabs "Foundation" / "Sustainability" / "Our Partner" and "Learn More" cards on the Founders page (not clicked)
- Specific trip dates (not recorded; only the seasons and the note "specific to a week to week schedule")
- Loader duration, animation durations, and exact trip dates (not recorded)
- Text cut off by the browser view in some long paragraphs/quotes (summarised, not quoted in full)
- "HOW IT WORKS" panel open/close behaviour (not verified by clicking)
- Mobile layout (desktop only observed)

## Build instructions
Build the site ONLY from this specification. Do not open the original site again to add anything beyond the specification.
- Multi-page site: build each main page with working navigation between pages. Do not collapse a multi-page site into one page, or vice versa.
- Dynamic content (live prices, stock, feeds): build with the values observed during observation, and note in the verification report that the values are a snapshot at observation time, not live.
- Copyrighted photos: if they cannot be reused, describe them and use the mockup atau gambar generated dengan komposisi dan mood warna yang setara.
- Free choice of technology (HTML + CSS + JS; any framework).
- The three "Watch Film" buttons are labelled panels, NOT video elements. Do not use any `<video>` element in the build.
- Prices are written exactly "US $" as on the site.
- The site's 404 pages (/pricing, /about) are replicated as the site's own 404 page.
- No preview images are generated for this replica.
