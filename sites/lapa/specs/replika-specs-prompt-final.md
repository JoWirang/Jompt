# Replica Prompt — Lumen Craft 17 (Final)

- URL: https://lumencraft17.example
- SITE TYPE: Company profile / product site — AR glasses (multi-page: homepage + product page + Lens Experiences + Support + 404)
- Observation date: Thursday, 26 November 2026, 11:57–12:00 +03, live visual observation on desktop
- Source: `~/workspace/replika-website-270/inspeksi-visual-batch24-2026-11-26.md`, section "Lumen Craft 17"
- Note: hex values are visual estimates, not values from the stylesheet.

## Role

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyse and rebuild a website exactly 1:1.

## Goal

Rebuild the Lumen Craft 17 website (https://lumencraft17.example) so it is EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "fixing" anything.

## Hard rules

- COPY TEXT VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is all capitals in the original stays all capitals.
- DO NOT FIX ORIGINAL TYPOS/SPELLING. The Support Category dropdown lists "Pre-order & Purchase" twice — copy it exactly as observed, do not "fix" it.
- DO NOT CHANGE NUMBERS, PRICES, OR DATES. "Starting from $2,195.00" stays "Starting from $2,195.00".
- DO NOT ADD ANYTHING: no extra section, page, text, button, form, popup, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration not in this specification.
- DO NOT CHANGE THE INTERACTION MODEL. FAQ questions stay closed (their answers were never opened during observation). Product tabs stay as listed tabs whose contents were never opened.
- DO NOT CHANGE THE PAGE ARCHITECTURE. This is a multi-page site — build each main page with working navigation between pages.
- DO NOT MOVE ELEMENTS. A date or text that belongs to one section stays in that section.
- DO NOT USE a `<video>` element anywhere in the build. Video assets are represented as labelled panels only.
- DO NOT write "USD" as a standalone word anywhere in the build. Prices use "$" only. The site locale label "EN/USD" is documented in the specification §12 only — it must NOT appear in the build.
- DO NOT generate preview images/mockups.
- If a detail is uncertain, choose the version closest to the original, DO NOT invent anything, and note it honestly in the diff report.

## 1. IDENTITY

- Site name: Lumen Craft 17 (Lumen Craft 17)
- URL: https://lumencraft17.example
- Site type: Company profile / product site — AR glasses from Lumen Craft 17
- Observation date: Thursday, 26 November 2026, 11:57–12:00 +03, desktop, live visual observation
- Homepage title: "Homepage"

## 2. SITE MAP

Multi-page site. Main pages to replicate: homepage, Lumen Craft 17 product page, Lens Experiences, Support, and the 404 page.

- Homepage — https://lumencraft17.example (title "Homepage")
- Main product — https://lumencraft17.example (title "Lumen Craft 17")
- Lens Experiences — https://lumencraft17.example (title "Lens Experiences", H1 "LENS EXPERIENCES")
- Support — https://lumencraft17.example (title "Lumen Craft 17 Support | Help and Product Information", H1 "Support")
- 404 — https://lumencraft17.example (title "404 - Not Found", heading "Well, this is awkward!")
- URLs that redirect to /404: /pricing, /about, /blog, /contact, /careers
- The footer "Careers" link points to https://lumencraft17.example (when opened live it redirected to a Lumen Craft 17 Inc. 404 page with a ghost illustration — do not replicate it as its own page; note it in §12)
- The footer "Terms of Service" link opens a Lumen Craft 17 tab (https://lumencraft17.example title "Lumen Craft 17 Terms of Service"); its contents were not read — do not replicate
- Linked pages not opened during observation (do not build as separate pages, only note them): "Lumen Craft 17 Los Angeles", "Robert Downey Jr.", "Lens Explorer", "Lumen Craft 17 Intelligence", "Companion App", "Try Lumen Craft 17", "Privacy Philosophy", "Build on Lumen Craft 17", "Enterprise", and the Legal pages (Privacy Policy, Terms of Service, User Agreement, Cookie Policy, Cookie Settings)

## 3. COLOUR PALETTE

Visual estimates from screenshots (hex values are visual estimates):

- Main background: white (#FFFFFF estimated) — one hero slide shows black Lumen Craft 17 glasses on white
- Main text: black (#000000 estimated)
- Accent: black/white dominant; black Lumen Craft 17 glasses
- Thin blue progress bar at the very top of the page during 404 navigation (blue, estimated #2563EB — not verified from the stylesheet)
- No other colour palette was verified by observation

## 4. TYPOGRAPHY

- Display / body font: clean sans-serif, regular–medium weight (observed); weight was not measured from the stylesheet — not recorded
- Some section titles use all capitals ("LENS EXPERIENCES", "WANT TO KNOW MORE?", "FAQ", "CONTACT US") — copy exactly as written
- Alignment: hero caption text left-aligned (observed); per-section alignment was not measured — not recorded
- Line-height / relative sizes: not recorded

## 5. GENERAL LAYOUT

- Full-screen hero slideshow (full-bleed)
- Sections appear in sequence on scroll, with full-screen parallax-style imagery (observed)
- Single-row header: "MENU", "LENSES", "Lumen Craft 17" logo in the centre, "VIRTUAL TRY-ON", language/location picker, "PRE-ORDER"
- Multi-column footer (SHOP / EXPLORE / SUPPORT / DEVELOPERS / LEGAL) followed by a newsletter block, social links, a "Scroll to top" button, and the language/location picker
- Corner radius, shadows, maximum width, side padding: not recorded

## 6. SECTION ORDER PER PAGE

### Homepage (https://lumencraft17.example)

1. Header: "MENU", "LENSES", "Lumen Craft 17" logo, "VIRTUAL TRY-ON", language/location picker, "PRE-ORDER"
2. Full-screen hero slideshow ("Home imagery slideshow") — caption "See your world through a new Lens" / "Pre-order now"
3. "In the Lumen Craft 17 Lab with Robert Downey Jr." — button "WATCH NOW"
4. "Watch the Lumen Craft 17 Launch Event" — link "Watch Now"
5. "Featured Lenses" — 5 cards + "SEE ALL LENS EXPERIENCES"
6. "Designed for real life" + "Inside the frame"
7. "Lumen Craft 17 Intelligence" — "LEARN MORE", "Built to anticipate what you need", "Lumen Craft 17 app" / "Preview Lumen Craft 17 Intelligence for iOS" / "DOWNLOAD"
8. "Explore a new era of AR" / "What if your glasses could see what you see, hear what you hear, and help you get things done in the moment?" — related headings "A new era of spatial computing" and "Built for the real world"
9. "Exceptional craft meets everyday comfort"
10. FAQ — "WANT TO KNOW MORE?" / "FAQ", 9 closed questions + "SEE ALL FAQS"
11. Footer

### Product page (/smart-glasses/specs-27)

1. Header (same)
2. "Lumen Craft 17" / "Lumen Craft 17 AR glasses" / "New Orders Ship Early 2027" / "Starting from $2,195.00" / "PRE-ORDER" / "From $105/month, or 4 payments at 0% interest with Klarna" / link "Check purchase power" / "TRY ON"
3. Tabs/headings "Product details" / "What's included" / "Payment options" / "Shipping & returns" (contents not opened)
4. "A closer look" (10 items)
5. Five Lens cards + "SEE ALL LENS EXPERIENCES"
6. Lumen Craft 17 Intelligence section
7. FAQ (same questions as Support, plus "Why don't I see the option to add Lumen Craft 17 to my cart?")
8. Footer (same)

### Lens Experiences (/lens-experiences)

1. Header (same)
2. H1 "LENS EXPERIENCES" — intro "Discover new ways to work, learn, create, and immerse yourself in the world around you."
3. Call-out "Lumen Craft 17 LA" — "Visit Lumen Craft 17 LA, a new, free, interactive gallery at the intersection of culture and technology." — "TRY Lumen Craft 17 IN PERSON" / "EXPLORE THE GALLERY"
4. Lens cards (5 Featured cards + 6 additional cards) + "SEE ALL LENS EXPERIENCES"
5. Footer (same)

### Support (/support)

1. Header (same)
2. H1 "Support" — subtext "Find answers to your questions about Lumen Craft 17 and its Lenses."
3. "FAQ" — 10 closed questions + "SEE ALL FAQS"
4. Closed control "Ask a Question"
5. "CONTACT US" — form (Email address*, Support Category*, "What would you like help with?*", button "SUBMIT")
6. "Live Chat" icon bottom right
7. Footer (same)

### 404 (/404)

1. Header (same)
2. Heading "Well, this is awkward!" / "We could not find what you were looking for." — links "HOME" and "PRE-ORDER"
3. Footer (same)

## 7. PER SECTION

### 7.1 Header (all pages)

- Left: "MENU", "LENSES"; centre: "Lumen Craft 17" logo; right: "VIRTUAL TRY-ON", language/location picker button, "PRE-ORDER"
- The language/location picker button has the accessibility label "Open language and location settings"
- MENU overlay contains: "Home"; SHOP — "Lumen Craft 17", "Lumen Craft 17 Los Angeles"; EXPLORE — "Robert Downey Jr.", "Lenses", "Lens Explorer", "Lumen Craft 17 Intelligence", "Companion App", "Try Lumen Craft 17", "Privacy Philosophy"; SUPPORT — "Contact Us", "FAQ", "Live Chat"; DEVELOPERS — "Build on Lumen Craft 17", "Enterprise", "Careers"; plus "PRE-ORDER" and "TRY ON"
- There is no Pricing, About, or Blog entry in the menu or footer

### 7.2 Homepage hero — full-screen slideshow

- Slideshow labelled "Home imagery slideshow", with controls "Previous slide", "Next slide", "Stop slideshow", and "Pause"
- Visible caption card: "See your world through a new Lens" / "Pre-order now"
- One slide shows black Lumen Craft 17 glasses on white; the next slide shows a portrait of a man wearing them
- No separate H1 label was verified in the accessibility view — the hero text above is the main text actually visible

### 7.3 "In the Lumen Craft 17 Lab with Robert Downey Jr."

- Title: "In the Lumen Craft 17 Lab with Robert Downey Jr."
- Text: "Join Chief Customer Experience Officer, RDJ, as he puts Lumen Craft 17 AR glasses to the test."
- Button: "WATCH NOW" (not clicked)

### 7.4 "Watch the Lumen Craft 17 Launch Event"

- Title: "Watch the Lumen Craft 17 Launch Event"
- Text: "CEO Evan Spiegel shares the first in-depth look at Lumen Craft 17."
- Link: "Watch Now" (not clicked)

### 7.5 "Featured Lenses"

- Title: "Featured Lenses"
- Intro: "Discover new ways to work, learn, create, and immerse yourself in the world around you."
- Carousel with per-card buttons and a "Pause" control (seen in pressed state on "Pause Step into the wizarding world")
- 5 cards, each with "EXPLORE LENS":
  1. "Step into the wizarding world" — "Experience iconic moments from the new Harry Potter HBO series."
  2. "Jump into the action" — "Bring the energy of the NBA out of the arena and onto your court."
  3. "Stream anywhere" — "Never miss a game or a new episode with a large, vibrant virtual screen with 16 million colors…"
  4. "Explore with confidence" — "Get heads-up directions and tips as you navigate any space."
  5. "Brainstorm outside the box" — "Sketch ideas and collaborate on a portable digital whiteboard."
- Link: "SEE ALL LENS EXPERIENCES"

### 7.6 "Designed for real life" + "Inside the frame"

- Title: "Designed for real life" (summary: Lumen Craft 17 brings computing into the world around you so you can learn, work, and play while staying present — the long paragraph was truncated in the browser view, full verbatim text not recorded)
- Title: "Inside the frame"
  - "See the big picture" — 51° field of view, waveguide with billions of nanostructures (full verbatim text not recorded)
  - "Hear clearly and speak confidently" — custom stereo speakers and 6x high-SNR MEMS microphones (full verbatim text not recorded)
  - "Feel the difference" — Swiss TR90 polymer, "weighs just 134 g" (full verbatim text not recorded)

### 7.7 "Lumen Craft 17 Intelligence"

- Title: "Lumen Craft 17 Intelligence"
- Text: "A more personal way to get ahead. Lumen Craft 17 Intelligence learns what matters to you, connects the details across your apps and devices, and suggests the next move before you have to ask."
- Link/button: "LEARN MORE"
- Sub-heading: "Built to anticipate what you need" (summary: can draft replies, organise details, and track goals, needs approval before acting; works on iPhone, Mac, and Lumen Craft 17 AR glasses — full verbatim text not recorded)
- "Lumen Craft 17 app" / "Preview Lumen Craft 17 Intelligence for iOS" / "DOWNLOAD"

### 7.8 "Explore a new era of AR"

- Title: "Explore a new era of AR"
- Text: "What if your glasses could see what you see, hear what you hear, and help you get things done in the moment?"
- Related headings: "A new era of spatial computing" and "Built for the real world"
- Long paragraph truncated in the browser view — full verbatim text not recorded

### 7.9 "Exceptional craft meets everyday comfort"

- Title: "Exceptional craft meets everyday comfort"
- Body text: not recorded (paragraph truncated in the browser view)

### 7.10 Homepage FAQ

- Label: "WANT TO KNOW MORE?" / "FAQ"
- 9 closed questions (answers not opened during observation):
  1. "How do I pick the right size frame?"
  2. "Can I try Lumen Craft 17 AR glasses in person?"
  3. "How do I pre-order Lumen Craft 17 AR glasses?"
  4. "Where are Lumen Craft 17 AR glasses available for pre-order?"
  5. "When will Lumen Craft 17 start shipping?"
  6. "Why don't I see the option to add Lumen Craft 17 AR glasses to my cart?"
  7. "What happens after I place my pre-order?"
  8. "If I change my mind, can I cancel my pre-order?"
  9. "What is the return policy and warranty?"
- Link: "SEE ALL FAQS"

### 7.11 Footer (all pages)

- SHOP — "Lumen Craft 17", "Lumen Craft 17 Los Angeles"
- EXPLORE — "Robert Downey Jr.", "Lenses", "Lens Explorer", "Lumen Craft 17 Intelligence", "Companion App", "Try Lumen Craft 17", "Privacy Philosophy"
- SUPPORT — "Contact Us", "FAQ", "Live Chat"
- DEVELOPERS — "Build on Lumen Craft 17", "Enterprise", "Careers"
- LEGAL — "Privacy Policy", "Terms of Service", "User Agreement", "Cookie Policy", "Cookie Settings"
- Then: "Early access and updates, delivered to your inbox as we prepare to launch.", button "STAY UPDATED", links "Instagram", "X", "Snapchat", "TikTok", button "Scroll to top", "Language and Location" / language/location picker
- NO contact address, phone number, email address, or copyright line was visible in the footer — not recorded

### 7.12 Product page (/smart-glasses/specs-27)

- Page title: "Lumen Craft 17"
- "Lumen Craft 17 AR glasses"
- "New Orders Ship Early 2027"
- "Starting from $2,195.00"
- Button: "PRE-ORDER"
- "From $105/month, or 4 payments at 0% interest with Klarna"
- Link: "Check purchase power"
- Link/button: "TRY ON"
- Intro (summary): the glasses bring the digital world into physical space while staying present, made with restraint and powered by intuitive intelligence — full verbatim text not recorded
- Tabs/headings "Product details", "What's included", "Payment options", "Shipping & returns" — listed but contents not opened
- "A closer look":
  1. "51° field of view" — "Engineered for richer spatial viewing, the 51° field of view delivers an expansive display comparable to a 115-inch screen from ten feet away."
  2. "Transparent waveguide technology with 16 million colors"
  3. "Swiss TR90 frame"
  4. "Adaptive tint"
  5. "Low-profile interface" — 5-pin magnetic interface, USB-C streaming cable
  6. "Discreet open-ear audio"
  7. "Dual Snapdragon processors"
  8. "Prescription-ready lenses"
  9. "Privacy by design" — a light turns on to let others know when you are recording; on-device processing
  10. "Stay connected on the go" — "Verizon is the Official Lumen Craft 17 Connectivity Partner in the U.S., offering a compatible data plan for Lumen Craft 17 Wi-Fi + Cellular."
- This page also repeats the five Lens cards, "SEE ALL LENS EXPERIENCES", the Lumen Craft 17 Intelligence section, and the FAQ (same questions as Support, plus "Why don't I see the option to add Lumen Craft 17 to my cart?")

### 7.13 Lens Experiences (/lens-experiences)

- Page title: "Lens Experiences"
- H1: "LENS EXPERIENCES"
- Intro: "Discover new ways to work, learn, create, and immerse yourself in the world around you."
- Call-out: "Lumen Craft 17 LA" — "Visit Lumen Craft 17 LA, a new, free, interactive gallery at the intersection of culture and technology." — "TRY Lumen Craft 17 IN PERSON", "EXPLORE THE GALLERY"
- Cards: the 5 Featured cards ("Step into the wizarding world", "Jump into the action", "Stream anywhere", "Explore with confidence", "Brainstorm outside the box") + "Plan your next adventure" (TripAdvisor), "Learn by doing", "Feel the beat", "See the big picture", "Play to win", "Create together"
- Link: "SEE ALL LENS EXPERIENCES"
- No prices on this page

### 7.14 Support (/support)

- Page title: "Lumen Craft 17 Support | Help and Product Information"
- H1: "Support"
- Subtext: "Find answers to your questions about Lumen Craft 17 and its Lenses."
- "FAQ" — 10 closed questions, including "How do I pick the right size frame?", "How do I pre-order Lumen Craft 17?", "When will Lumen Craft 17 start shipping?", "What is the return policy and warranty?", "Where are Lumen Craft 17 available for pre-order?" (the full list of 10 questions was not recorded; answers not opened)
- Link: "SEE ALL FAQS"
- Closed control: "Ask a Question" (not clicked)
- "CONTACT US" — form: fields "Email address*", "Support Category*" (visible dropdown options: "Pre-order & Purchase", "Lumen Craft 17 AR Glasses", "Lenses", "Apps & Software", "Pre-order & Purchase"), "What would you like help with?*", button "SUBMIT" — form not filled in or submitted
- "Live Chat" icon shown bottom right; not clicked
- No phone number or email address is displayed

### 7.15 404 page (/404)

- Page title: "404 - Not Found"
- Heading: "Well, this is awkward!"
- Text: "We could not find what you were looking for."
- Links: "HOME" and "PRE-ORDER"
- A thin blue progress bar appears at the very top of the page during 404 navigation (duration not recorded)

### 7.16 Pricing

- NO pricing page and NO plan matrix. https://lumencraft17.example redirects to https://lumencraft17.example
- NO monthly/annual toggle, free plan, or trial was visible anywhere
- The only price on the site is the single product price: "Starting from $2,195.00" and "From $105/month, or 4 payments at 0% interest with Klarna" — do not treat it as a pricing plan
- Non-money figures seen as context: "51° field of view", "115-inch screen from ten feet away", "16 million colors", "134 g", "6x high-SNR MEMS microphones", "5-pin interface"

## 8. COMPONENTS & INTERACTIONS

- Hero slideshow: full-screen slideshow with controls "Previous slide", "Next slide", "Stop slideshow", "Pause" — slides changed between observations (product photo → portrait of a man)
- Featured Lenses carousel: carousel with per-card buttons and a "Pause" control — auto-advance not verified
- MENU overlay: opened and closed during observation; open/close animation not recorded
- Homepage FAQ (9 questions) and Support FAQ (10 questions): questions closed; answers not opened; open/close behaviour on click not verified — in the replica, questions appear closed with a note that the answer was not recorded
- Product tabs "Product details" / "What's included" / "Payment options" / "Shipping & returns": listed, contents not opened — in the replica they appear as tabs with a note that the contents were not recorded
- "Ask a Question" control on Support: closed, not clicked
- "CONTACT US" form: observed only, not filled in or submitted
- Scrolling shows sections in sequence (full-screen parallax-style imagery)
- Video: NO video element was played. Evidence of video assets is first frames of .mp4 files (e.g. "Untitled design.mp4", "01-5alt_NBA_WNBA_Practice_prep_260914_VFX_g2", "04-2_Youtube_260914_VFX_g2_v14_16x9.mp4", "1P_Navigation_01_UHD.mp4", "1P_Measure_Fixed_UHD_WEB.mp4") + controls "Pause", "Pause video", "Stop slideshow" — in the replica use labelled panels, WITHOUT any video element
- Loader: NO preloader/spinner on the homepage — the hero appears directly. A thin blue progress bar appears only during 404 navigation
- Cookie banner: NO cookie banner, popup, or consent modal appeared on any page during observation; the footer "Cookie Policy" and "Cookie Settings" links exist but were not clicked
- No marquee, rotating words, counter, or cursor effect was visible

### §8A — Table of animation movements

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Slideshow hero berganti slide ("Home imagery slideshow") | Otomatis / kontrol "Previous slide" / "Next slide" | Slide berubah antar observasi: kacamata Lumen Craft 17 hitam di atas putih → potret pria memakainya; kontrol "Stop slideshow" dan "Pause" terlihat | tidak tercatat | V |
| 2 | Carousel "Featured Lenses" berpindah kartu | Kontrol per kartu / kontrol "Pause" | Carousel dengan tombol per kartu dan kontrol "Pause" terverifikasi ada; perpindahan kartu dan auto-advance tidak terverifikasi | tidak tercatat | B |
| 3 | Scroll menampilkan section berurutan, imagery penuh layar bergaya parallax | Scroll | Section tampil berurutan saat scroll; efek parallax hanya dicatat gayanya, timing tidak terverifikasi | tidak tercatat | B |
| 4 | Overlay MENU dibuka/ditutup | Klik "MENU" | Overlay dibuka dan ditutup saat observasi; animasi buka/tutup tidak tercatat | tidak tercatat | B |
| 5 | Bar progress biru tipis di bagian atas halaman saat navigasi 404 | Navigasi ke /404 | Bar terlihat di screenshot; durasi dan perilaku lengkap tidak tercatat | tidak tercatat | B |
| 6 | FAQ homepage — 9 pertanyaan tertutup dibuka | Klik pertanyaan (tidak diklik saat observasi) | Pertanyaan tertutup; jawaban tidak dibuka, perilaku buka/tutup tidak terverifikasi | tidak tercatat | B |
| 7 | FAQ Support — 10 pertanyaan tertutup dibuka | Klik pertanyaan (tidak diklik saat observasi) | Pertanyaan tertutup; jawaban tidak dibuka, perilaku buka/tutup tidak terverifikasi | tidak tercatat | B |
| 8 | Tab produk "Product details" / "What's included" / "Payment options" / "Shipping & returns" berganti isi | Klik tab (tidak diklik saat observasi) | Tab tercantum; isinya tidak dibuka, pergantian tab tidak terverifikasi | tidak tercatat | B |
| 9 | Kontrol "Ask a Question" di Support | Klik kontrol (tidak diklik saat observasi) | Kontrol tertutup; perilaku saat diklik tidak terverifikasi | tidak tercatat | B |
| 10 | Panel aset video (first frame .mp4) dengan kontrol "Pause" / "Pause video" | Tampil di halaman / kontrol Pause | First frame berlabel nama file .mp4 terverifikasi; tidak ada video yang diputar, autoplay dan durasi tidak tercatat | tidak tercatat | B |
| 11 | Loader / preloader di homepage | Saat halaman dimuat | Tidak ada preloader, spinner, atau layar loading yang teramati di homepage | tidak tercatat | X |
| 12 | Marquee / kata berputar / counter animasi | — | Tidak ada marquee, kata berputar, atau counter yang teramati | tidak tercatat | X |
| 13 | Efek hover / scroll-reveal yang terukur | Scroll / hover | Tidak ada efek hover atau scroll-reveal yang terukur | tidak tercatat | X |
| 14 | Banner cookie / consent muncul | Saat halaman dimuat | Tidak ada banner cookie, pop-up, atau modal consent yang muncul di halaman mana pun | tidak tercatat | X |

Documented: 1 movement(s). Not observed: 13 movements/elements.

## 9. FLOWS

- Pre-order: homepage / product page → "PRE-ORDER" (not clicked — destination and checkout flow not verified)
- Virtual try-on: "VIRTUAL TRY-ON" / "TRY ON" (not clicked — flow not verified)
- Watching: "WATCH NOW" / "Watch Now" (not clicked — destination not verified)
- Support: Support → "CONTACT US" → fill in "Email address*", "Support Category*", "What would you like help with?*" → "SUBMIT" (form not filled in/submitted during observation)
- 404 navigation: /pricing, /about, /blog, /contact, /careers → redirect to /404 → links "HOME" and "PRE-ORDER"
- No cart/checkout flow was verified; no purchase was made

## 10. RESPONSIVE

- Desktop only was verified
- Mobile/tablet layout: not recorded (not yet verified — do not guess)

## 11. WHAT DOES NOT EXIST

- NO pricing page (/pricing redirects to /404). NO price matrix, plan names, monthly/annual toggle, free plan, or trial
- NO About page (/about redirects to /404), NO Blog page (/blog redirects to /404), NO Contact page (/contact redirects to /404 — the real contact route is /support)
- NO standalone Careers page (/careers redirects to /404; the footer link points to lumencraft17.example and redirects to a Lumen Craft 17 404)
- NO Pricing, About, or Blog entry in the menu or footer
- NO preloader on the homepage; NO cookie banner; NO contact address, phone number, email address, or copyright line visible in the footer
- NO video element played on the site

## 12. WHAT IS STILL UNCERTAIN

- The site locale label "EN/USD" is a site locale label, not a price — in the build, prices are written with "$" only (Kontu-class handling: DO NOT write "USD" in the build; the literal "EN/USD" is documented in this specification only, §12)
- Full verbatim text of long paragraphs truncated in the browser view: the "Designed for real life" block, "Explore a new era of AR", "Exceptional craft meets everyday comfort", and the "Inside the frame" sub-texts — only summaries were recorded
- Full list of the 10 Support FAQ questions: only 5 were recorded by name ("How do I pick the right size frame?", "How do I pre-order Lumen Craft 17?", "When will Lumen Craft 17 start shipping?", "What is the return policy and warranty?", "Where are Lumen Craft 17 available for pre-order?"); the other 5 were not recorded; all FAQ answers (homepage, product, Support) were not opened
- Contents of the product tabs "Product details" / "What's included" / "Payment options" / "Shipping & returns" were not opened
- Controls not clicked and therefore not verified: "PRE-ORDER", "TRY ON" / "VIRTUAL TRY-ON", "WATCH NOW" / "Watch Now", "STAY UPDATED", "Live Chat", "SEE ALL FAQS" / "SEE ALL LENS EXPERIENCES", the language/location picker
- Linked pages not opened: "Lumen Craft 17 Los Angeles", "Robert Downey Jr.", "Lens Explorer", "Lumen Craft 17 Intelligence", "Companion App", "Try Lumen Craft 17", "Privacy Philosophy", "Build on Lumen Craft 17", "Enterprise", and the Legal pages (Privacy Policy, Terms of Service, User Agreement, Cookie Policy, Cookie Settings) except the Terms tab title recorded in §2
- Durations of the slideshow, carousel, scroll effect, and the 404 progress bar: not recorded
- Mobile layout; anything behind sign-in (none encountered); the Lumen Craft 17 Careers destination beyond its live 404 redirect
- Visible "Support Category*" dropdown options: "Pre-order & Purchase", "Lumen Craft 17 AR Glasses", "Lenses", "Apps & Software", "Pre-order & Purchase" — "Pre-order & Purchase" was recorded twice in the observation report; copy it as-is, do not "fix" it

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://lumencraft17.example — dicek terminal 27 Nov 2026, homepage 209.055 byte, CSS 2 file, total 588.962 karakter.
- Font: "Lumen Craft 17 Sans" (Helvetica, Tahoma, Arial, sans-serif; --h1-font-family); juga Graphik, Temml, Program OT, Lumen Craft 17 Sans Arabic. File woff2: /fonts/SpecsSans-Regular.woff2, /fonts/SpecsSans-Medium.woff2.
- Warna token: tidak ada token warna bernama di CSS; warna yang muncul: backdrop overlay #0006 dengan blur 12px; skeleton/ring memakai variabel durasi (--stinson-progress-ring-duration, nilainya tidak ditemukan definisinya di CSS yang diunduh).
- Prompt box / elemen utama: tidak ada form prompt di situs ini; elemen utama overlay/panel (sistem panelOpen/backdrop) dan header dengan tombol MENU.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Panel overlay buka (panelOpen*/backdropOpen) | 750 ms | cubic-bezier(.8, 0, .2, 1) | main-K2TFBT3T.css — animation: .75s cubic-bezier(.8, 0, .2, 1) slideInFromBottom/Left/Right/Top; backdropOpen blur 12px, bg #0006 |
  | Fade in / fade out panel | 500 ms | ease-out | main-K2TFBT3T.css — animation: .5s ease-out fadeIn_JQBU0W / fadeOut_JQBU0W; slideDown/slideUp .5s |
  | Animasi dot | 450 ms | ease-in / ease-out, forwards | main-K2TFBT3T.css — animation: .45s dot-animation* |
  | Segment slide | 600 ms | ease-in-out, infinite alternate | main-K2TFBT3T.css — animation: .6s ease-in-out infinite alternate segmentSlide |
  | Spin / pulse / skeleton | 1 detik (spin), 1,2–1,5 detik (pulse), 2 detik (skeleton) | linear / ease-in-out, infinite | main-K2TFBT3T.css — spin 1s linear infinite; pulse 1.2s/1.5s ease-in-out infinite; skeleton 2s infinite |
  | Transisi umum | 100 / 125 / 150 / 200 / 250 / 300 / 500 ms | linear (tersering, 54×), cubic-bezier(.8, 0, .2, 1) (32×), ease-in-out (31×) | main-K2TFBT3T.css |
- Layout & mobile: H1 (sistem desain) --h1-mobile-font-size 24px / --h1-desktop-font-size 28px, font "Lumen Craft 17 Sans" (catatan: observasi browser tidak memverifikasi H1 terpisah di homepage); breakpoint utama 768px (403 aturan max-width:768px, 273 min-width:769px), plus 480/1024/1025/1241/1441px; container max-width 1140/1240/1440px; radius tersering 50% (30×), lalu 4px; ukuran teks tersering 14px (96×), 12px (92×), 16px (57×); prefers-reduced-motion: reduce ada (31 aturan).
- Yang BELUM TERAMATI: durasi slideshow hero (interval tidak ada di CSS/HTML — digerakkan JS); durasi carousel Featured Lenses; durasi efek parallax scroll; durasi buka/tutup overlay MENU — animasi panel overlay 750ms ada di CSS tetapi kelas panelOpen* TIDAK muncul di HTML mentah (overlay di-render JS), jadi belum dipastikan panel MENU memakai kelas itu; durasi bar progress biru 404 (variabel --stinson-progress-ring-duration tidak ditemukan definisinya); durasi buka/tutup accordion FAQ dan pergantian tab produk (tidak ada nilai spesifik di CSS untuk itu); atribut autoplay muncul 8× di HTML mentah tetapi tidak ada video yang diputar saat observasi, durasi tidak tercatat.
