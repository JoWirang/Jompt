# Replica Prompt — Papertrail House (#132) — Final Prompt (English)

- **Site name:** Papertrail House (Papertrail House)
- **URL:** https://papertrailhouse.example
- **Site type:** Company profile / human-first, AI-native design and technology agency + Ideas (blog/press) + Contact (form) + Careers pages
- **Observation date:** Thursday, 26 November 2026, 12:37–12:43 +03 (09:37–09:43 UTC, live visual observation, desktop)
- **Source:** `~/workspace/replika-website-270/inspeksi-visual-batch27-2026-11-26.md` (Papertrail House section) — the only source of visual truth
- **Note:** hex values are visual estimates, not values from the stylesheet. Text is copied verbatim from the observation; passages truncated by the browser text extraction are marked "…" and recorded as not confirmed.

## ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends — able to analyse and rebuild a website to match the original exactly 1:1.

## GOAL

Rebuild the website Papertrail House (https://papertrailhouse.example) so it is EXACTLY 1:1 with the original — look, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

## 1. IDENTITY

- Site name: Papertrail House
- URL: https://papertrailhouse.example
- Site type: Human-first, AI-native design and technology agency — no packaged product, no shop, no sign-in
- Observation date: 26 November 2026, 12:37–12:43 +03
- Homepage title: "Papertrail House."

## 2. SITEMAP

This is a MULTI-PAGE site. Replicate these pages:

| Page | URL | Observation status | Replica file |
|---|---|---|---|
| Homepage | https://papertrailhouse.example | Live | `index.html` |
| Company | https://papertrailhouse.example | Live (redirect from /about) | `company.html` |
| Ideas | https://papertrailhouse.example | Live (replacement for /blog) | `ideas.html` |
| Solutions | https://papertrailhouse.example | Live | `solutions.html` |
| Contact | https://papertrailhouse.example | Live | `contact.html` |
| Careers | https://papertrailhouse.example | Live | `careers.html` |
| Site 404 | https://papertrailhouse.example /blog | Both show the same site 404, URL unchanged | `not-found.html` |

- /pricing does NOT exist — it shows the site 404 template ("404.", "Lost the thread.", "This page doesn’t exist - or hasn’t been written yet.", button "Back to Hello."). There is no plan name, price, billing toggle, free plan, or free trial anywhere examined.
- /about REDIRECTS to /company (title "Company | Papertrail House").
- /blog shows the same site 404 as /pricing; its equivalent replacement is /ideas (title "Ideas. | Papertrail House").
- /contact is LIVE (title "Contact | Papertrail House"). /careers is LIVE (title "Careers | Papertrail House").
- The Work and Approach pages are linked in the navigation/homepage but were outside the observation scope — do not replicate them as standalone pages; their links point to the related sections on the homepage.
- There is no sign-in page — no sign-in link was visible in the header or footer.

## 3. COLOUR PALETTE

Visual estimates from screenshots (hex values are visual estimates):

- Main background: clean white
- Main text: black / very dark grey
- "Papertrail House" logo: bright pink (visual estimate #FF2E7E)
- Jelly "H" in the hero: bright red on a grey-green (sage) background
- Pink "H" pattern on the "Play showreel" card
- Secondary text: medium grey
- Dividers: light grey
- Cookie banner: light background with dark/light buttons

## 4. TYPOGRAPHY

- Display font: modern geometric sans-serif, very large for "Hello.", "Bye.", "Since ’99.", "Want in?", "Let’s build what’s next.", "Make it.", "On record."
- Body font: clean sans-serif, regular size
- Section titles end with a full stop ("Our work.", "Solutions.", "Ideas & news.", "Bye.", "Talk soon.", "Doors open.", "Made it.", "Still going.")
- Font weight: medium–bold for headings, regular for body (exact weight not recorded — do not guess extra-bold)
- Alignment: left-aligned (observed)

## 5. GENERAL LAYOUT

- Centred container with side padding; sections in order from top to bottom
- One-row header: pink "Papertrail House" logo on the left, nav in the centre ("Work", "Solutions", "Approach", "Company", "Ideas", "Careers"), CTA button "Let’s talk" on the right
- Footer: newsletter "Get Papertrail House in your DMs." + footer links + "Copyright © 2026 Papertrail House. All rights reserved"
- Corner radius: buttons and cards softly rounded (visual estimate)
- Cookie banner fixed at the bottom of every page
- No loader; no video element

## 6. SECTION ORDER PER PAGE

### Homepage (`index.html`)

1. Header (pink "Papertrail House" logo, nav "Work", "Solutions", "Approach", "Company", "Ideas", "Careers"; CTA "Let’s talk")
2. Hero (H1 "Hello.", subtext, jelly "H" canvas)
3. H2 "We make things that matter to people." (last word rotates)
4. Papertrail House statement + links: "See the work.", "Discover our solutions.", "Check our approach.", "Latest ideas & news.", "This is Papertrail House.", "Want to join us?"
5. Client logos: Planet Fitness, Rapha, PepsiCo, UNC Health, Darling Ingredients, Hand & Stone
6. "Our work." — 5 clients (floating "Play showreel" card appears after scrolling past the hero, above this section)
7. "Never one and done."
8. "Solutions." — 6 numbered services 01–06
9. "Ideas & news." — featured "The hidden costs of convenience."
10. Call to action: "Work." / "Check our latest work." / "Explore."; "Contact." / "Ready to talk?" / "Contact."
11. Closing: "Bye."
12. Footer (newsletter "Get Papertrail House in your DMs.")

### Company (`company.html`)

1. Header (same)
2. H1 "Since ’99." + intro (truncated in extraction — see §12)
3. "Papertrail House by numbers." — 4 numbers
4. Values — 4 values
5. Closing: "Still going."
6. Footer (same)

### Ideas (`ideas.html`)

1. Header (same)
2. H1 "On record." + subtext
3. Filters: "All", "Ideas", "News", "Makers" + first 5 items + "Load more" button
4. Footer (same)

### Solutions (`solutions.html`)

1. Header (same)
2. H1 "Make it." + intro
3. 6 services (2 taglines differ from the homepage — see §7)
4. "Leadership." carousel
5. "Working with us." principles — 4 principles
6. Closing: "Made it."
7. Footer (same)

### Contact (`contact.html`)

1. Header (same)
2. H1 "Let’s build what’s next." + intro (truncated in extraction)
3. Contact form (toggle "Inquiry type", 4 required fields, "Submit" button)
4. "How else can we help?" — 3 email addresses + "Want a job?" link
5. 7 offices with address + phone
6. Closing: "Talk soon."
7. Footer (same)

### Careers (`careers.html`)

1. Header (same)
2. H1 "Want in?" + intro + "See open roles" button
3. Values marquee
4. "Make something that matters."
5. "Benefits." accordion (only "Papertrail House Holidays" expanded)
6. "The axe."
7. "Remote + Offices." carousel — 14 offices
8. "It matters how we show up." — 4 values
9. "Your next job." — stated "14 roles", filters, 7 rendered role titles
10. Closing: "Doors open."
11. Footer (same)

### Site 404 (`not-found.html`)

1. Header (same)
2. "404.", "Lost the thread.", "This page doesn’t exist - or hasn’t been written yet.", button "Back to Hello."
3. Footer (same)

## 7. PER SECTION

### 7.1 Homepage — Header

- Logo/home link: "Papertrail House" (pink)
- Nav: "Work", "Solutions", "Approach", "Company", "Ideas", "Careers"
- CTA button: "Let’s talk"
- No sign-in link in the header

### 7.2 Homepage — Hero

- H1: "Hello."
- Subtext: "Hope this beats your last meeting. Working hard or avoiding Slack? Just another perfectly normal weekday."
- No hero CTA button in the DOM; instead there is a canvas "Interactive jelly H. Press and drag to poke, or press Space" — a large red jelly-like letter "H" on a grey-green background. The replica uses a simple interactive canvas element (not a photo).
- Next H2: "We make things that matter to people." — the last word rotates; "people", "teams", "culture", and "users" were all seen.

### 7.3 Homepage — Papertrail House statement

- "Anyone can make. Creating experiences that resonate with culture and business is the hard part."
- Links: "See the work.", "Discover our solutions.", "Check our approach.", "Latest ideas & news.", "This is Papertrail House.", "Want to join us?"
- Client logos: Planet Fitness, Rapha, PepsiCo, UNC Health, Darling Ingredients, Hand & Stone

### 7.4 Homepage — "Our work."

- "NBCU." — "Enabling friction-free discovery of Olympics scheduling with AI."
- "CoinTracker." — "Crypto tax reporting, made effortless."
- "Big Green Egg." — "Enabling a blend of commerce and cooking for a luxury BBQ brand."
- "Darling Ingredients." — "Reimagining a brand to drive investor and talent appeal."
- "Google." — "A 14+ year partnership driving their biggest bets."
- Each client's original photo is replaced in the replica by a labelled CSS block (not a generated image).

### 7.5 Homepage — "Never one and done."

- "We co-create the future with our clients, measure the impact and do it again."
- Google: "14 years. Multiple businesses. Constant reinvention."
- Hublot: "Disrupting tradition with a new digital brand expression."
- Also recorded (without a verified client attribution in the views examined): "Enabling a suite of intelligent digital products.", "Composable commerce for a luxury BBQ brand.", "Building a brand that can carry the weight of clinical science.", "Engaging gamer audiences for blockbuster releases."

### 7.6 Homepage — "Solutions."

- Intro: "AI-native. Systems-driven. Expert-led. The capabilities that turn ideas into impact."
- 01 "Brand strategy & design." — "Brands that move with culture."
- 02 "Marketing & content." — "Insight and creative that cut through."
- 03 "Products & platforms." — "From idea to adoption, fast."
- 04 "Composable commerce." — "Commerce built around your business."
- 05 "Customer experience." — "Experiences that meet every moment."
- 06 "AI activation." — "Transforming how teams work, today."

### 7.7 Homepage — "Ideas & news."

- Featured: "The hidden costs of convenience.", "8 min read", "November 18, 2026"
- Other item titles were not recorded — do not invent them.

### 7.8 Homepage — Call to action + closing + footer

- "Work." / "Check our latest work." / "Explore."
- "Contact." / "Ready to talk?" / "Contact."
- Closing: "Bye."
- Footer newsletter: heading "Get Papertrail House in your DMs.", field "Company email", button "Subscribe", "We respect your inbox. See our privacy policy." (A hidden field "Do not fill this in" was also recorded — noted but not used; the replica does NOT reproduce it as an active field.)
- Footer links: "Work.", "Solutions.", "Approach.", "Company.", "Ideas.", "Newsletter.", "Join us.", "Contact us.", "Linkedin.", "Instagram.", "X.", "Legal notices.", "Privacy."
- No email or phone number is shown in the footer.
- Copyright: "Copyright © 2026 Papertrail House. All rights reserved"

### 7.9 Company (/company)

- Page title: "Company | Papertrail House"
- H1: "Since ’99."
- Intro (summarised from truncated extraction): "We’re Papertrail House, a human-first, AI-native design and technology company built for moments when technology [changes]…" — the full text was not recorded.
- "Papertrail House by numbers.": "600+ Papertrail House humans.", "14 Offices and hubs.", "9 Industries and sectors.", "100+ Clients served."
- Values: "Give a shit.", "Cultivate curiosity.", "Speak authentically.", "Build together."
- Closing: "Still going."

### 7.10 Ideas (/ideas)

- Page title: "Ideas. | Papertrail House"
- H1: "On record."
- Subtext: "Fresh thinking, company news and practical perspectives from the people making what matters."
- Filters: "All", "Ideas", "News", "Makers"; "Load more" button (not clicked)
- First five items:
  - "Adobe Partner Papertrail House named a Semrush Enterprise Partner for AIO and SEO." (News, 4 min read, 18 Nov 2026)
  - "Makers #12: Hiroki Murakami and Liam Grant." (11 min, 9 Nov 2026)
  - "The culture marketing flywheel." (Ideas, 7 min, 12 Nov 2026)
  - "Papertrail House named Contentstack’s 2026 Agency Partner of the Year." (News, 2 min, 30 Oct 2026)
  - "Claude made me buy that." (Ideas, 2 min, 23 Oct 2026)
- Items beyond the first five were not recorded — do not invent them.

### 7.11 Solutions (/solutions)

- H1: "Make it."
- Intro: "Decades of know-how codified, orchestrated by AI, led by experts who know how to make your work matter."
- 6 services — 4 taglines match the homepage; 2 differ:
  - Brand: "Living brands shaped with taste and intelligence." (homepage: "Brands that move with culture.")
  - Customer experience: "Interactions that meet every moment." (homepage: "Experiences that meet every moment.")
  - Marketing & content: "Insight and creative that cut through."
  - Products & platforms: "From idea to adoption, fast."
  - Composable commerce: "Commerce built around your business."
  - AI activation: "Transforming how teams work, today."
- "Leadership." carousel — only first names were recorded: Josh — Chief Executive Officer; Lauren — Chief Client Officer; Angela — Chief Growth Officer; Peter — Chief Strategy Officer; Marc — Chief Technology Officer; Anna — Executive VP, Program Delivery; Adrienne — Chief Talent Officer. Last names were not recorded.
- "Working with us." principles: "Shared vision of success.", "Own your intelligence.", "A better way to work.", "Real-world outcomes."
- Closing: "Made it."

### 7.12 Contact (/contact)

- Page title: "Contact | Papertrail House"
- H1: "Let’s build what’s next."
- Intro (truncated in extraction): "We work with bold companies to design, build and operate the products and experiences that define th[eir future]."
- Form (NOT filled in or submitted during observation):
  - Toggle "Inquiry type": "New Business" (selected by default) / "Press"
  - Required fields: "Name", "Email address", "Company name", "Message"
  - Button: "Submit"
- "How else can we help?":
  - "Become a client." — hello@papertrailhouse.example
  - "Press inquiries." — hello@papertrailhouse.example
  - "Everything else." — hello@papertrailhouse.example
  - Link: "Want a job?"
- Offices (7):
  - New York — Headquarters — "53 W 23rd St New York, NY 10010", +1 (718) 625-4843
  - London — "16 Brunswick Place London N1 6DZ", +44 20 3356 1900
  - Chicago — "500 W Madison, Suite 850 Chicago, IL 60661", +1 (800) 760-4376
  - Philadelphia — "10 Shurs Lane #201 Philadelphia, PA 19127", +1 (800) 760-4376
  - Austin — "2535 Brockton Dr. #475 Austin, TX 78578" as displayed, +1 (800) 760-4376
  - Medellín — "Carrera 43E #5-106 Medellín, CO 050015", +57 4 576 0900
  - Bogota — "Calle 97A #13A-57, Suite 202 Bogotá, CO 110221", +57 1 621 8080
- Closing: "Talk soon."

### 7.13 Careers (/careers)

- Page title: "Careers | Papertrail House"
- H1: "Want in?"
- Intro: "Bring your best to a place that backs your ambition, respects your life and trusts you to do great work."
- Button: "See open roles"
- Values marquee: "Give a shit." / "Cultivate curiosity." / "Speak authentically." / "Build together." / "Make something that matters." (repeating — movement not measured)
- "Make something that matters."
- "Benefits." accordion — "Papertrail House Holidays" (expanded: "We pause together so we can recharge together. Enjoy company-wide extended holidays and long weekend[s]…"), "Summer Fridays", "Flex Vacation Time", "Sick and Safe Leave", "The GOAT (Go Away Time)", "Life Essentials". The closed items were not opened — their content was not recorded.
- "The axe." — "After five years at Papertrail House, you get a real axe. It doesn’t get anyone fired; it’s a symbol for never s[ettling]."
- "Remote + Offices." — "A global network of 14 offices and hubs, built around how people actually work.", 14-office carousel (New York — Headquarters; London; Chicago; Ho Chi Minh City; Medellín; Bogotá; Philadelphia; Austin; Atlanta; Bay Area; Los Angeles; Toronto; Detroit — Hub; Washington, D.C. — Hub). Carousel controls "Previous slide" / "Next slide" were not clicked.
- "It matters how we show up." (the same four values as §7.9)
- "Your next job." — stated "14 roles", filters "All", "Client Partnership", "Creative", "Growth", "Strategy", "Technology & Data". Only 7 role links were visible in the view examined:
  - "Associate Creative Director, Art" (Creative, United States)
  - "Creative Director" (Growth, United States)
  - "Design Director, Visual Design" (Creative, United States)
  - "Director, AI Product Strategy" (Strategy, United States)
  - "Director, Alliances" (Growth, United States)
  - "Director, Growth" (Growth, United Kingdom)
  - "Director, Technology" (Technology & Data, Colombia)
  - The other 7 roles were not recorded — do not invent them. NO salary was shown for any role.
- Closing: "Doors open."

### 7.14 Site 404 (/pricing and /blog)

- "404."
- "Lost the thread."
- "This page doesn’t exist - or hasn’t been written yet."
- Button: "Back to Hello."
- URL does not change (no redirect).

### 7.15 Cookie banner (on every page)

- Fixed banner at the bottom of every page, NOT clicked.
- Text: "By clicking “Accept All Cookies”, you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts."
- Buttons: "Cookies Settings", "Reject All", "Accept All Cookies", and "Close" (×); the banner carries the pink "Papertrail House" logo.

### 7.16 Prices / currency

- None. No money figure was found on the homepage, /pricing (404), /company, /ideas, /solutions, /contact, or /careers as examined — no plan prices, salaries, or fees.
- The only numbers are counts/durations, e.g. "600+", "14", "9", "100+", "14 years", "14+ year partnership". The phone numbers in §7.12 are contact numbers, not prices.

## §8A — ANIMATION MOVEMENTS TABLE

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Canvas jelly "H" di hero berubah bentuk/posisi (tegak di atas, meregang/berputar setelah scroll); label mengajak drag/poke | Load halaman / drag / Space | "H" merah berubah bentuk/posisi antar tampilan; label: "Interactive jelly H. Press and drag to poke, or press Space" | tidak tercatat | V |
| 2 | Kata headline berputar di "We make things that matter to …" ("people", "teams", "culture", "users") | Otomatis | "people", "teams", "culture", dan "users" masing-masing terlihat di tampilan yang berbeda | tidak tercatat | V |
| 3 | Kartu mengambang "Play showreel" muncul setelah scroll melewati hero | Scroll | Kartu muncul di atas "Our work." setelah scroll melewati hero | tidak tercatat | V |
| 4 | Section terungkap saat scroll (heading besar seperti "Hello.", "Our work.", "Bye.", "Talk soon.", "Doors open.", "Made it." memenuhi viewport) | Scroll | Heading/section terlihat saat scroll | tidak tercatat | V |
| 5 | Marquee nilai di Careers ("Give a shit." / "Cultivate curiosity." / "Speak authentically." / "Build together." / "Make something that matters.", berulang) | Otomatis | tidak tercatat — region marquee ada; gerakannya tidak diukur | tidak tercatat | B |
| 6 | Carousel Careers "Remote + Offices." — "Previous slide" / "Next slide" | Klik | tidak tercatat — kontrol tidak diklik; gerakan slide tidak terverifikasi | tidak tercatat | B |
| 7 | Carousel Solutions "Leadership." | Klik | tidak tercatat — kontrol tidak diklik | tidak tercatat | B |
| 8 | Tombol "Load more" di /ideas | Klik | tidak tercatat — tombol tidak diklik | tidak tercatat | B |
| 9 | Toggle "Inquiry type" Contact — varian "Press" | Klik | tidak tercatat — varian "Press" tidak diverifikasi | tidak tercatat | B |
| 10 | Accordion "Benefits." — buka/tutup item (selain "Papertrail House Holidays") | Klik | tidak tercatat — hanya "Papertrail House Holidays" yang diperluas; item tertutup tidak dibuka | tidak tercatat | B |
| 11 | Filter role Careers ("All", "Client Partnership", "Creative", "Growth", "Strategy", "Technology & Data") | Klik | tidak tercatat — filter tidak diklik | tidak tercatat | B |
| 12 | Filter /ideas ("All", "Ideas", "News", "Makers") | Klik | tidak tercatat — filter tidak diklik | tidak tercatat | B |
| 13 | Hover state (tombol, nav, kartu) | Hover | tidak tercatat — hover tidak diuji | 700ms cubic-bezier(.625,.05,0,1) (lingkaran + warna teks tombol, CSS) | B |
| 14 | Form newsletter — submit ("Subscribe") | Klik "Subscribe" | tidak tercatat — form tidak diisi/dikirim | tidak tercatat | B |
| 15 | Form Contact — submit ("Submit") | Klik "Submit" | tidak tercatat — form tidak diisi/dikirim | tidak tercatat | B |
| 16 | Cookie banner — tombol "Cookies Settings" / "Reject All" / "Accept All Cookies" / "Close" | Klik | tidak tercatat — tombol tidak diklik | tidak tercatat | B |
| 17 | Kartu "Play showreel" — klik / pemutaran | Klik | tidak tercatat — kartu tidak diklik; tujuan, format, perilaku autoplay, dan durasi tidak terverifikasi | 450ms cubic-bezier(.33,1,.68,1) (fade-in lightbox showreel saat expanding, CSS) | B |
| 18 | Loader / preloader | Load halaman | Tidak ada di situs — tidak ada loading screen, spinner, atau indikator progres yang teramati | tidak tercatat | X |
| 19 | Elemen video — autoplay | Load halaman | Tidak ada di situs — tidak ada elemen video di DOM yang diperiksa di halaman mana pun | tidak tercatat | X |
| 20 | Counter animasi statistik ("600+", "14", "9", "100+") | Scroll | Tidak ada di situs — angka adalah teks statis | tidak tercatat | X |
| 21 | Carousel — gerakan otomatis (auto-advance) | Otomatis | Tidak ada di situs — tidak ada gerakan otomatis carousel yang teramati | tidak tercatat | X |

Documented: 4 movement(s). Not observed: 17 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://papertrailhouse.example — dicek terminal 27 Nov 2026, homepage 314.022 byte, CSS 10 file, total 123.992 karakter.
- Font: matter (HugeMatter — Regular/Medium/SemiBold; woff2 `HugeMatter_Regular-s.32lqnzwbom6ac.woff2`, `HugeMatter_Medium-s.3nd21ffn6rpmc.woff2`, `HugeMatter_SemiBold-s.1u99r6p5m5pve.woff2`); display dan body sama-sama matter.
- Warna token: brand pink #ff0090, brand green #00ff75, surface cream #f7f4ee, teks utama #0d0b0a, teks sekunder #76726e.
- Prompt box / elemen utama: tidak ada prompt box; tombol CTA (`.btn`) — lingkaran hover `transform .7s cubic-bezier(.625,.05,0,1)`, teks `color .7s cubic-bezier(.625,.05,0,1)`.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Default transition | 150ms | cubic-bezier(.4,0,.2,1) | CSS (`--default-transition-duration:.15s`, Tailwind) |
  | Hover tombol — lingkaran + warna teks | 700ms | cubic-bezier(.625,.05,0,1) | CSS (`.btn__circle`, `.btn__text`) |
  | Animasi huruf tombol | 600ms | cubic-bezier(.625,.05,0,1) | CSS (`[data-button-animate-chars] span`) |
  | Lightbox showreel — expanding | 450ms | cubic-bezier(.33,1,.68,1) | CSS (`.hero-showreel__box[data-phase=expanding]`) |
  | Lightbox showreel — collapsing | 450ms, delay 100ms | cubic-bezier(.65,0,.35,1) | CSS (`[data-phase=collapsing]`) |
  | Cursor marquee (teks mengikuti kursor) | 10 detik | linear infinite (paused) | CSS (`.cursor-marquee__text-span { animation:10s linear infinite paused translateXCursor }`) |
  | Spinner | 1 detik | linear infinite | CSS (`--animate-spin: spin 1s linear infinite`) |
  | Pulse | 2 detik | cubic-bezier(.4,0,.6,1) infinite | CSS (`--animate-pulse`) |
  | Easing tersering: ease (23×), cubic-bezier(.625,.05,0,1) (11×). |
- Layout & mobile: H1 `text-display-2xl`, desktop `lg:text-[min(28.5vw,17.8rem)]`, HP `max-lg:text-[min(41.5vw,11.4rem)]`; container situs tidak tercatat sebagai satu nilai (max-w-[400px] hanya pada satu elemen); grid `grid-cols-2` / `md:grid-cols-2`; breakpoint 48rem (768px), 64rem (1024px), 90rem (1440px), 112.5rem (1800px), 160rem; radius tersering 50% lalu 8px; `prefers-reduced-motion: reduce` ada (19 aturan).
- Yang BELUM TERAMATI: durasi marquee nilai Careers (`.marquee-advanced` tanpa `animation:` di CSS — digerakkan JS), kata headline berputar (`[data-rotating-words]` tanpa transition di CSS), scroll-reveal (`[data-reveal-group]` hanya state pending opacity 0 + translateY(2em) — durasi diatur JS), canvas jelly "H" (canvas/JS), carousel (kecepatan slide diatur Swiper/JS), accordion Benefits.

Note on §8A: Rows 1 (jelly H) and 2 (rotating word) are the two movements genuinely verified live. The replica implements them with a simple canvas/JS and word rotation; the durations used in the build are stand-ins because the original durations were not recorded — this is honestly noted in the difference report. The Careers marquee (row 5) is replicated as moving with a CSS animation as a stand-in because the marquee region exists, but its movement was not measured.
## 8. COMPONENTS & INTERACTIONS

- Jelly H canvas: interactive (drag/poke, Space) — replicate as a simple interactive canvas, not a photo
- Rotating headline word: cycles "people", "teams", "culture", "users"
- Floating "Play showreel" card: appears after scrolling past the hero; NOT clicked — replicate as a labelled panel, NOT a video element
- Careers values marquee: repeating values region
- Carousels: Careers "Remote + Offices." (14 slides, "Previous slide" / "Next slide") and Solutions "Leadership." — controls not clicked
- Accordion: Careers "Benefits." — only "Papertrail House Holidays" expanded in the observed view
- Filters: Ideas ("All" / "Ideas" / "News" / "Makers") and Careers roles — not clicked
- Forms: Contact form (toggle + 4 required fields + "Submit") and footer newsletter ("Company email" + "Subscribe") — neither filled in nor submitted
- Cookie banner: fixed at the bottom of every page — not clicked

## 9. FLOWS

- Contact: choose "Inquiry type" ("New Business" default / "Press") → fill "Name" → "Email address" → "Company name" → "Message" → "Submit" (form not filled in/submitted during observation; behaviour after submit not verified)
- Newsletter footer: fill "Company email" → "Subscribe" (not filled in/submitted; behaviour after submit not verified)
- Ideas: choose a filter ("All" / "Ideas" / "News" / "Makers") → click "Load more" (not clicked; behaviour not verified)
- Careers: click "See open roles" → filter roles → open a role (filters and the 7 role links not clicked; the other 7 roles not recorded)
- 404: click "Back to Hello." → back to the homepage
- No cart/checkout (not a shop); no sign-in attempted
- "Play showreel", "See the work.", "Discover our solutions.", "Check our approach.", "Latest ideas & news.", "This is Papertrail House.", "Want to join us?" — destinations not clicked/verified

## 10. RESPONSIVE

- Only desktop was observed (viewport 1919×998)
- Mobile/tablet layout not verified — not guessed
- Header behaviour on scroll not recorded separately

## 11. WHAT DOES NOT EXIST

- No pricing page (/pricing = site 404)
- No standalone /about page (/about redirects to /company)
- No standalone /blog page (/blog = site 404; its replacement is /ideas)
- No product prices, plans, billing toggle, free plan/trial, or salaries anywhere
- No loader/preloader
- No video element on any page examined
- No pop-up or modal other than the cookie banner
- No email/phone in the homepage footer
- No sign-in page
- No animated counter or auto-advancing carousel
- No active newsletter field "Do not fill this in" (only recorded as a hidden field; not replicated as an active field)

## 12. WHAT IS NOT CONFIRMED

- Full text of the Company intro ("…when technology [changes]…") and the Contact intro ("…define th[eir future]") truncated in browser text extraction — continuations not invented
- Ideas article summaries truncated in extraction — full text not recorded
- "Play showreel" destination (destination, format, duration, autoplay) — not clicked
- "Load more" on /ideas; Careers filters and 7 role links, and the other 7 roles of the stated "14 roles" (only 7 titles rendered, no salaries)
- "Press" variant of the Contact form; closed Benefits accordion items; carousel controls "Previous slide"/"Next slide" (Careers and Leadership)
- Footer/social/legal links ("Linkedin.", "Instagram.", "X.", "Legal notices.", "Privacy."), newsletter "Subscribe", and Contact "Submit" — not clicked
- Work and Approach pages (linked but outside the observation scope)
- Leadership last names on /solutions (only first names recorded)
- Jelly H duration, rotating-word interval, and Careers marquee speed — all not recorded
- Any hover, counter animation, or loader timing

## BUILD RULES (from the replica guide v2)

- COPY TEXT VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation.
- DO NOT FIX ORIGINAL TYPOS. Do not change numbers, prices, or dates.
- DO NOT ADD ANYTHING: no extra section, page, text, button, form, pop-up, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration that is not in the specification.
- DO NOT CHANGE THE INTERACTION MODEL. If the original shows all rows at once, do not make an accordion. If the original is scroll-pinned, do not make a clickable carousel.
- DO NOT CHANGE THE PAGE ARCHITECTURE. Multi-page stays multi-page.
- DO NOT MOVE ELEMENTS. A date that belongs to a section stays in that section, not in the footer.
- DO NOT FREEZE TRANSIENT ANIMATIONS. Scramble/glitch text must end as readable normal text.
- DO NOT REPLACE PHOTOS CARELESSLY. Original photos are replaced by labelled CSS blocks in this replica; record that as a difference in the difference report.
- DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. The task is to imitate, not to redesign.
- If a detail is uncertain, choose the version closest to the original, DO NOT INVENT, and write it in WHAT IS NOT CONFIRMED.
