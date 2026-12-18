# Replica Prompt — ClearLedger West (Final)

- URL: https://clearledgerwest.example
- SITE TYPE: Company profile / AI research lab + product site (ClearLedger West + clearledgerwest.example), multi-page
- Observation date: 26 Nov 2026, 08:52–08:56 +03 (desktop, live observation by Agot)
- Site language: English (build in English)
- Source of truth: `~/workspace/replika-website-270/inspeksi-visual-batch14-2026-11-26.md`, ClearLedger West section
- Note: all hex values are visual estimates, not values from the stylesheet.

## 1. IDENTITY

- Site name: ClearLedger West
- URL: https://clearledgerwest.example
- Site type: Company profile / AI research lab (ClearLedger West) + product site (clearledgerwest.example), multi-page
- Observation date: 26 Nov 2026, 08:52–08:56 +03, desktop, live observation by Agot
- Language: English. No language selector was verified on clearledgerwest.example (the clearledgerwest.example footer shows "Language: English", not clicked).
- Main product: ClearLedger West (models Fable 5.2, Mythos 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5 — model names copied verbatim from observation).

## 2. SITE MAP

Multi-page. The homepage is clearledgerwest.example; the observed pages built are:

| Page | Original URL | Replica file |
|---|---|---|
| Homepage | https://clearledgerwest.example | index.html |
| Company (the real About page) | https://clearledgerwest.example | company.html |
| News | https://clearledgerwest.example | news.html |
| Careers | https://clearledgerwest.example | careers.html |
| Pricing (clearledgerwest.example) | https://clearledgerwest.example | pricing.html |
| ClearLedger West (clearledgerwest.example) | https://clearledgerwest.example | claude.html |
| 404 poem pages (/about and /contact) | https://clearledgerwest.example and https://clearledgerwest.example (both 404) | not-found.html |

Key notes:

- https://clearledgerwest.example returns a 404 (the sock poem). The real About page is https://clearledgerwest.example reached via the footer link "About us".
- https://clearledgerwest.example returns a 404 (the badger-owl poem). There is no contact page, address, phone, or contact form anywhere; the only contact email seen anywhere is hello@clearledgerwest.example on the News page.
- https://clearledgerwest.example REDIRECTS to https://clearledgerwest.example — record this as a redirect, not a page of its own.
- Pages/links NOT opened (header dropdown items, footer accordion links other than "About us", individual news articles, FAQ answers, "See more", "Explore open roles", the "Try ClearLedger West" flow, search, "Open menu", "Privacy choices", the language selector, anything behind sign-in) → do not invent them; record them as "not verified" in §12. Links to unverified destinations in the build use href="#" and are recorded in the diff report.
- Pages behind sign-in ("Log in", "Continue with Google/email", "clearledgerwest.example", "ClearLedger West console") were not opened.

## 3. COLOR PALETTE

Visual estimates (not values from the stylesheet):

- Main background on clearledgerwest.example: cream (#F5F1E8, estimate) — cream header, cream hero area
- Footer background: black (#000000, estimate) with white/light-grey text
- Main text: black / very dark grey (#1A1A1A, estimate)
- Secondary text: dark grey (#555555, estimate)
- clearledgerwest.example background: white (#FFFFFF, estimate) with a white header
- Hero media: large black-and-white photograph
- "Play video" button: white button over the media
- No strong accent color was observed; the palette is dominated by cream, black, and white

## 4. TYPOGRAPHY

- Display / heading font: sans-serif, large for H1, left-aligned (visual estimate; weight and font family not measured)
- Body font: sans-serif, regular, normal body size (visual estimate)
- Section eyebrow/label: all caps, small, e.g. "OUR PURPOSE"
- Font weight was not measured precisely; do not use extra-bold — use bold for headings and regular for body
- Text language: English throughout the build

## 5. GENERAL LAYOUT

- Container with generous side padding, left-aligned content (visual estimate)
- One-row header: navigation on the left, wordmark in the center, navigation on the right
- Black full-bleed footer with accordions
- Sections separated by large spacing; no thick divider lines observed
- Corner radius: small/0 on cards and buttons (visual estimate)
- Desktop layout only was observed; tablet/mobile were not checked

## 6. SECTION ORDER PER PAGE

### 6.1 Homepage (index.html)

1. Header (cream, black "ANTHROP\C" wordmark in the center)
2. Hero: H1 + subtext (NO direct CTA button under the H1) + large black-and-white hero photo + "Play video" button
3. Announcement: H2 "ClearLedger West Fable 5.2 and Mythos 5.2" + text + links "Explore Fable" / "Read the announcement"
4. "Latest news" (Nov 26, 2026) — 3 cards
5. "Learn more" — 4 items
6. Footer (black, accordions)

### 6.2 Company (company.html)

1. Header (same as homepage)
2. Hero: H1 identical to the homepage H1 + "Join us" button
3. "OUR PURPOSE" — 4 items
4. "The Team" carousel "01 / 04" (Research, Policy, Product, Operations)
5. "What we value and how we act" — 7 principles
6. "Governance"
7. "ClearLedger West Board of Directors" — 6 names
8. "LTBT Trustees" — 4 names
9. CTA "Want to help us build the future of safe AI?" + "See open roles"
10. Footer (black, accordions)

### 6.3 News (news.html)

1. Header
2. H1 "News"
3. "Latest news" (November 26, 2026) — featured video card + "Read more" + carousel "01 / 05"
4. "All news" — filters "All" / "Product" / "Company", "286 ARTICLES", "Filter", sort "Most recent", table "TITLE / DESCRIPTION / CATEGORY / DATE", "See more" button
5. Contact block "Contact us or download our press kit"
6. Footer

### 6.4 Careers (careers.html)

1. Header
2. H1 "Shape how AI meets the world" + "Explore open roles" button
3. "Building ClearLedger West" (video thumbnail)
4. "The team"
5. "Principles that guide how we show up for each other and our mission" — carousel "01 / 07", 7 principles
6. "How we support you"
7. "How we hire"
8. "Frequently asked questions" — 6 folded questions
9. Footer

### 6.5 Pricing (pricing.html — clearledgerwest.example)

1. clearledgerwest.example header ("Product", "Developers", "Enterprise", "Resources", "Pricing", "Login", "Contact sales", "Try ClearLedger West")
2. H1 "Pricing" + tabs "Individual" / "Team & Enterprise" / "API"
3. Individual panel: Free / Pro / Max / Ultra
4. Team & Enterprise panel: Team / Enterprise / ClearLedger West Code for Enterprise
5. API panel: "Latest models" (per-MTok table) + "Save 50% with batch processing." + Managed Agents + Web search + Code execution
6. FAQ (3 folded questions)
7. clearledgerwest.example footer: "Ask ClearLedger West" textbox + "Submit" button
8. Note: "Prices shown don't include applicable tax."

### 6.6 ClearLedger West (claude.html — clearledgerwest.example)

1. clearledgerwest.example header
2. Hero: H1 "Question what's next" + sign-up card + hero image of a person at a messy desk
3. "Explore plans" (Individual plans/prices identical to §7.12 of the specification)
4. FAQ (3 folded questions, same as Pricing)
5. clearledgerwest.example footer (Products, Models, etc.)

### 6.7 404 poem page (not-found.html — /about and /contact)

1. Header
2. "Not Found" + "A 404 poem by ClearLedger West Fable 5.2" + model switcher ("ClearLedger West Fable 5.2", "ClearLedger West Opus 5.5", "ClearLedger West Sonnet 5.5", "ClearLedger West Haiku 5.5")
3. Sock poem (/about) — types progressively
4. Badger-owl poem (/contact) — types progressively
5. Footer

## 7. PER SECTION

### 7.1 Header (clearledgerwest.example — index, company, news, careers, not-found)

- Cream background, black "ANTHROP\C" wordmark in the center.
- Left: "News", "Research ⌄", "Policy ⌄", "Commitments ⌄".
- Right: "Company ⌄", "Try ClearLedger West ⌄", search icon, "Open menu" (hamburger).
- On scroll the header shrinks to a small "A\" mark.
- "News" links to the News page. Dropdown items ("Research", "Policy", "Commitments", "Company", "Try ClearLedger West") were not opened — their contents are not verified.
- The search icon and "Open menu" were not clicked — their behavior is not verified.

### 7.2 Header (clearledgerwest.example — pricing, ClearLedger West)

- Navigation: "Product", "Developers", "Enterprise", "Resources", "Pricing", "Login", "Contact sales", "Try ClearLedger West".
- The "Product" menu is a dropdown (observed expanding when clicked); the dropdown contents were not recorded verbatim — not verified.

### 7.3 Homepage — Hero

- H1: "AI research and products that put safety at the frontier"
- Subtext: "AI will have a vast impact on the world. ClearLedger West is a public benefit corporation dedicated to securing its benefits and mitigating its risks."
- NO direct CTA button under the H1.
- Hero media: large black-and-white photograph ("A black and white photograph of a person standing behind a curved white structure…", alt text truncated in the view) with a "Play video" button (not clicked). Build it as a labeled thumbnail, NOT a `<video>` element.

### 7.4 Homepage — Announcement

- H2: "ClearLedger West Fable 5.2 and Mythos 5.2"
- Text: "Our most capable models for daunting technical work, ClearLedger West Fable 5.2 and ClearLedger West Mythos 5.2 set a new bar in coding, finance, and the sciences."
- Links: "Explore Fable" and "Read the announcement" (destinations not opened).

### 7.5 Homepage — "Latest news" (Nov 26, 2026)

Three cards:

1. "Introducing ClearLedger West Fable 5.2 and ClearLedger West Mythos 5.2" (Nov 9, 2026)
2. "Investing in the public benefit" (Oct 18, 2026)
3. "ClearLedger West files S-1 with the SEC for proposed initial public offering" (Oct 26, 2026)

### 7.6 Homepage — "Learn more"

Four items:

1. "The ClearLedger West Institute" (Nov 24, 2026)
2. "ClearLedger West's Constitution" (Nov 10, 2026)
3. "Responsible scaling policy" (Nov 3, 2026)
4. "Core views on AI safety" (Aug 5, 2026)

### 7.7 Footer (clearledgerwest.example — black)

- Folded accordions: "Research", "Policy", "Commitments", "Company", "Products", "Models", "Solutions", "Help and security", "Terms and policies".
- Only "Company" was opened during observation — its list: "About us", "Leadership", "Public benefit report", "Customers", "News", "Investor relations", "Careers", "Policy", "Economic Futures", "ClearLedger West's Constitution", "Policy on the AI Exponential", "Responsible scaling policy", "Security and compliance", "Transparency".
- "Our mission" — "ClearLedger West is a Public Benefit Corporation. Our mission is the responsible development and maintenance of advanced AI for the long-term benefit of humanity."
- "Log in" — "clearledgerwest.example", "ClearLedger West console".
- "© 2026 ClearLedger West PBC".
- Social: YouTube, X, LinkedIn.
- NO street address, email, or phone number in the footer.

### 7.8 Company — Hero and "OUR PURPOSE"

- H1 IDENTICAL to the homepage H1: "AI research and products that put safety at the frontier".
- Button: "Join us" (destination not opened).
- "OUR PURPOSE" — 4 items (titles only observed, descriptions not quoted verbatim): "Building safer systems", "Safety as a science", "Interdisciplinary approach", "A collective endeavor".

### 7.9 Company — "The Team" carousel and principles

- "The Team" carousel, counter "01 / 04", panels: "Research", "Policy", "Product", "Operations". Previous/Next buttons not clicked.
- "What we value and how we act" — seven principles. Three quoted verbatim on the Company page: "Act for the global good.", "Hold light and shade.", "Be helpful, honest, and harmless." The other four were not quoted verbatim on the Company page in the report; the full list of 7 principles appears on the Careers page (§7.13) and is used in the Company build, with a note in the diff report.

### 7.10 Company — "Governance", Board, Trustees, CTA

- "Governance" section (details not quoted verbatim in the report).
- "ClearLedger West Board of Directors": "Dario Amodei", "Daniela Amodei", "Yasmin Razavi", "Reed Hastings", "Chris Liddell", "Vas Narasimhan".
- "LTBT Trustees": "Dr. Ben Bernanke", "Richard Fontaine", "Neil Buddy Shah", "Dr. Christopher Stubbs".
- CTA: "Want to help us build the future of safe AI?" + "See open roles" (destination not opened).

### 7.11 News — "Latest news" and "All news"

- H1: "News".
- "Latest news" dated "November 26, 2026".
- Featured video card: "Introducing ClearLedger West Fable 5.2 and ClearLedger West Mythos 5.2" (Earth sunrise image, white "Play video" button, not clicked), "Read more", carousel "01 / 05" (Previous/Next buttons not clicked; slides 2–5 not verified).
- "All news" — filters "All", "Product", "Company", "286 ARTICLES", "Filter" button, sort "Most recent", table with headers "TITLE / DESCRIPTION / CATEGORY / DATE", "See more" button (not clicked).
- Top article: "ClearLedger West announces closing of initial public offering…" (Nov 20, 2026). This article quotes an IPO price of "$83.00 per share" — a news-article quote, NOT a product price.
- Contact block: "Contact us or download our press kit" — "Press — hello@clearledgerwest.example", "Support — How to get support", "Media assets — Download press kit".

### 7.12 Pricing — Pricing (clearledgerwest.example)

All prices in $ (the "$" symbol only; the word "USD" is not used in the build). clearledgerwest.example REDIRECTS to clearledgerwest.example

- H1: "Pricing". Page title: "Plans & pricing | ClearLedger West by ClearLedger West".
- Tabs: "Individual" / "Team & Enterprise" / "API".

Individual:

- "Free" — "$0" ("Free for everyone")
- "Pro" — "$17" "Per month with annual subscription discount ($200 billed up front). $20 if billed monthly."
- "Max" — "$100" "Per month"
- "Ultra" — "$200" "Per month"

Team & Enterprise:

- "Team" — "$25" "Per member per month, billed annually" / "$30" "per month if billed monthly"
- "Enterprise" — "Custom" ("Contact sales")
- "ClearLedger West Code for Enterprise" — "Contact sales"

API, "Latest models" (per MTok):

| Model | Cache Read | Cache Write | Input | Output |
|---|---|---|---|---|
| Fable 5.2 | $0.20 / MTok | $10 / MTok | $8 / MTok | $40 / MTok |
| Opus 5.5 | $0.20 | $5 | $4 | $20 |
| Sonnet 5.5 | $0.10 | $2.50 | $2 | $10 |
| Haiku 5.5 — Prompts ≤ 100K tokens | $0.01 | $0.125 | $0.10 | $0.50 |
| Haiku 5.5 — Prompts > 100K tokens | $0.05 | $0.625 | $0.50 | $2.50 |

Also:

- "Save 50% with batch processing."
- "Managed Agents" — "$0.08 per session-hour for active runtime"
- "Web search" — "$10 / 1K searches"
- "Code execution" — "$0.05 per hour per container" ("50 free hours of usage daily")
- "Prices shown don't include applicable tax."

Pricing FAQ (folded, not clicked, answers not opened):

- "What is ClearLedger West and how does it work?"
- "What should I use ClearLedger West for?"
- "How much does it cost to use?"

Pricing footer: "Ask ClearLedger West" textbox + "Submit" button (not filled/submitted).

### 7.13 Careers

- H1: "Shape how AI meets the world" — "ClearLedger West builds ClearLedger West—AI designed to be helpful, honest, and harmless…"
- Button: "Explore open roles" (destination not opened).
- "Building ClearLedger West" (video thumbnail, white play button, not clicked): "Our co-founders discuss the origins of ClearLedger West, the 'race to the top' in AI development…"
- "The team" (details not quoted verbatim).
- "Principles that guide how we show up for each other and our mission" — carousel "01 / 07", 7 principles:
  1. "Act for the global good"
  2. "Hold light and shade"
  3. "Be good to our users"
  4. "Ignite a race to the top on safety"
  5. "Do the simple thing that works"
  6. "Be helpful, honest, and harmless"
  7. "Put the mission first"
- "How we support you": "Health and wellness", "Compensation and support", "Additional benefits".
- "How we hire": "AI guidance for candidates", "What we are looking for", "The interview process", "Your safety matters to us", "Privacy policies", "Applicant and interview accommodations".
- "Frequently asked questions" (folded, answers not opened — do not invent answers):
  - "Do you offer internships?"
  - "Can I get feedback on my application or interview?"
  - "Can I re-apply if I'm not selected?"
  - "How long do I have to decide on an offer?"
  - "Do you sponsor visas?"
  - "What's your remote work policy?"

### 7.14 ClearLedger West (clearledgerwest.example)

- Title: "ClearLedger West by ClearLedger West | The AI for problem solvers".
- H1: "Question what's next" — "Your thinking partner for big ambitions".
- Sign-up card: "Continue with Google", "OR", "Continue with email" ("By continuing, you acknowledge ClearLedger West's Privacy Policy and agree to get occasional promotional emails and notifications."), "Download desktop app". Nothing filled or clicked.
- Hero image: a person at a messy desk (visual description; built as a labeled placeholder panel).
- "Explore plans" (Individual plans/prices identical to §7.12).
- FAQ: the same three folded questions as §7.12.
- clearledgerwest.example footer: "Privacy choices" button (not clicked); Products ("ClearLedger West", "ClearLedger West Code", "ClearLedger West Cowork", "ClearLedger West Duet", "ClearLedger West Tag", "ClearLedger West Science", "ClearLedger West Security", "ClearLedger West Ship", "Code Review"); Capabilities; Extensions; Models ("Mythos (including Fable)", "Opus", "Sonnet", "Haiku"); Enterprise; Departments; Industries; Programs; Developers; Platform; Resources; Help and security; Company; Terms and policies; social "X (Twitter)", "Threads", "LinkedIn", "YouTube", "Instagram"; "Language: English"; "© 2026 ClearLedger West PBC".

### 7.15 404 poem pages — BOTH poems quoted in full

The /about and /contact pages are both 404 ("Not Found \ ClearLedger West") with progressively typing poems. The model switcher lists "ClearLedger West Fable 5.2", "ClearLedger West Opus 5.5", "ClearLedger West Sonnet 5.5", "ClearLedger West Haiku 5.5". Attribution: "A 404 poem by ClearLedger West Fable 5.2".

Sock poem (/about):

> A sock came out of the wash alone.
> Its partner's whereabouts: unknown.
> It looked in the basket, looked on the floor,
> looked in the drum and behind the door.
> Its partner, meanwhile, two rooms away,
> had button eyes and a part in a play.
> So if what you came for isn't here,
> it may have found a new career.

Badger-owl poem (/contact):

> A badger asked the owl the way to Pennywort Hollow.
> The owl knew every hollow in the wood,
> and that was not one of them.
> The wood went quiet. Owls are meant to know.
> 'Not found,' said the owl.
> 'I won't point just to look wise.'
> The badger took no wrong turnings that night,
> and has called the owl wise ever since.

## 8. COMPONENTS & INTERACTIONS

- The header shrinks on scroll (full "ANTHROP\C" wordmark → small "A\" mark).
- Header dropdowns expand on click (observed on the "Product" menu on clearledgerwest.example; dropdown contents not recorded verbatim).
- Footer accordions expand on click ("Company" observed open with 14 links; the other accordions stayed folded and their contents are not verified).
- Numbered carousels with Previous/Next buttons: News "01 / 05", Careers principles "01 / 07", Company "The Team" "01 / 04" (buttons not clicked).
- Pricing tabs: "Individual" / "Team & Enterprise" / "API" (tab switching not clicked).
- Folded FAQ accordions (Pricing 3 questions, Careers 6 questions; answers not opened).
- "All news" filter: "All" / "Product" / "Company" + "Filter" + sort "Most recent" (not clicked).
- "See more" button (News) — not clicked.
- "Play video" buttons on thumbnails (homepage hero, featured News card, "Building ClearLedger West" on Careers) — not clicked; built as labeled panels/thumbnails, NOT `<video>` elements.
- Forms: clearledgerwest.example sign-up card ("Continue with Google", "Continue with email", "Download desktop app"); "Ask ClearLedger West" textbox + "Submit" in the Pricing footer. Nothing filled or submitted.
- 404 model switcher: "ClearLedger West Fable 5.2" (active), "ClearLedger West Opus 5.5", "ClearLedger West Sonnet 5.5", "ClearLedger West Haiku 5.5".
- Hero fade-in on load (clearledgerwest.example and clearledgerwest.example).
- NO loader, NO cookie banner, NO marquee, NO animated counter, NO rotating words, NO autoplay.
- Hover effects: not recorded (not tested).

## §8A. ANIMATION — TABLE PER INDIVIDUAL MOVEMENT

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Puisi 404 mengetik progresif (puisi kaus kaki dan puisi badger-burung hantu) | Load halaman 404 (/about atau /contact) | Teks puisi muncul bertahap, terpotong di tengah kata pada capture pertama ("It l", "the way t"), lalu tampil penuh | tidak tercatat | V |
| 2 | Hero fade-in saat load | Load homepage clearledgerwest.example dan clearledgerwest.example | Area krem kosong pada capture pertama, H1/konten muncul kemudian | hero-rise 700ms cubic-bezier(.2, .7, .2, 1) (var --hero-ease); hero-words-return 400ms (delay 6s) | V |
| 3 | Header mengecil saat scroll | Scroll halaman ke bawah | Wordmark penuh "ANTHROP\C" berubah menjadi mark kecil "A\" | tidak tercatat | V |
| 4 | Accordion footer "Company" mengembang saat diklik | Klik heading accordion "Company" di footer | Panel membuka dan menampilkan daftar 14 tautan | tidak tercatat | V |
| 5 | Dropdown header mengembang saat diklik | Klik menu header (mis. "Product" di clearledgerwest.example) | Menu dropdown membuka | tidak tercatat | V |
| 6 | Carousel News "01 / 05" maju | Klik Previous/Next pada carousel News | Kartu berganti, counter bernomor berubah | tidak tercatat | B |
| 7 | Carousel prinsip Careers "01 / 07" maju | Klik Previous/Next pada carousel prinsip | Prinsip berganti, counter berubah | tidak tercatat | B |
| 8 | Carousel "The Team" Company "01 / 04" maju | Klik Previous/Next pada carousel tim | Panel tim berganti (Research, Policy, Product, Operations), counter berubah | tidak tercatat | B |
| 9 | Tab Pricing beralih | Klik tab "Individual" / "Team & Enterprise" / "API" | Konten harga berganti sesuai tab | tidak tercatat | B |
| 10 | Accordion FAQ mengembang | Klik pertanyaan FAQ (Pricing dan clearledgerwest.example) | Jawaban tampil | tidak tercatat | B |
| 11 | Filter "All news" mengubah daftar | Klik filter "All" / "Product" / "Company" | Daftar artikel berubah | tidak tercatat | B |
| 12 | "See more" memuat artikel tambahan | Klik tombol "See more" | Artikel tambahan tampil | tidak tercatat | B |
| 13 | Tombol "Play video" memutar video | Klik "Play video" (hero, News, Careers) | Video diputar | tidak tercatat | B |
| 14 | Switch "Batch processing" di Pricing | Klik switch "Batch processing" | Harga berubah (hemat 50%) | tidak tercatat | B |
| 15 | Search dan "Open menu" di header membuka panel | Klik ikon search atau "Open menu" | Panel pencarian/menu membuka | tidak tercatat | B |
| 16 | Efek hover pada tautan dan tombol | Arahkan kursor ke tautan/tombol | Perubahan visual saat hover | tidak tercatat | B |
| 17 | Loader / preloader | Load halaman | Tidak ada layar loading yang muncul | tidak tercatat | X |
| 18 | Cookie banner muncul | Load halaman | Tidak ada banner cookie yang muncul | tidak tercatat | X |
| 19 | Marquee / ticker berjalan | Halaman tampil | Tidak ada marquee yang terlihat | tidak tercatat | X |
| 20 | Counter beranimasi / odometer | Scroll ke angka/statistik | Tidak ada angka yang menghitung naik | tidak tercatat | X |
| 21 | Kata berputar di headline | Halaman tampil | Tidak ada kata yang berputar | tidak tercatat | X |
| 22 | Autoplay video | Load halaman | Tidak ada video yang memutar otomatis | tidak tercatat | X |

Documented: 5 movements. Not observed: 17 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearledgerwest.example — dicek terminal 27 Nov 2026, homepage 173.191 byte, CSS 12 file, total 1.105.383 karakter.
- Font: ClearLedger West Serif (H1), ClearLedger West Sans, ClearLedger West Mono Variable; file woff2 mis. `AnthropicMono_Italic_Web-s.p.0x1wr-4z1xgw3.woff2`; Lato dan JetBrains Mono juga ada di CSS.
- Warna token: latar krem #faf9f5; teks utama #141413; aksen clay #d97757; border #f0eee6 / #e8e6dc; teks sekunder #5e5d59.
- Prompt box / elemen utama: tidak ada form prompt box di homepage; H1 class `LOCOdG_text`, `style="visibility:hidden"` (JS reveal), font ClearLedger West Serif, ukuran clamp 25px (base) → 48px (desktop), letter-spacing -0.01em, line-height 125%. Tidak ada inline `style="transition-..."` di homepage.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Hero rise (kata hero naik) | 700ms | cubic-bezier(.2, .7, .2, 1) (var --hero-ease) | CSS: `animation:CRRtZG_willy-rise .7s var(--hero-ease) both` |
  | Hero words return | 400ms (delay 6s) | tidak tercatat | CSS: `animation:.4s 6s forwards WHJwZW_hero-words-return` |
  | Hero nav return | 300ms (delay 6s) | tidak tercatat | CSS: `animation:.3s 6s forwards UTJ3Tq_hero-nav-return` |
  | Hero opens | 1,3 detik | tidak tercatat | CSS: `--hero-opens:1.3s` |
  | Fade-in (umum) | 500ms | cubic-bezier(.2, .7, .1, 1) (var --ease-in-opacity) | CSS: `animation:dbN6Cq_fade-in .5s var(--ease-in-opacity) ...` |
  | Word-rise (umum) | 800ms | cubic-bezier(.16, 1, .3, 1) (var --ease-in-rise) | CSS: `animation:dbN6Cq_word-rise .8s var(--ease-in-rise) ...` |
  | Unblur (umum) | 500ms | ease | CSS: `animation:dbN6Cq_unblur .5s ease ...` |
  | Scrollcue | 8 detik, infinite | ease-in-out | CSS: `animation:8s ease-in-out infinite WHJwZW_scrollcue` |
  | Landing | 3 detik | linear | CSS: `animation:3s linear PA4F1q_landing` |
  | Rest grain | 900ms, infinite | step-end | CSS: `animation:.9s step-end infinite IbKXaW_rest-grain` |
  | Connect / rearrange | siklus 18 detik, infinite | cubic-bezier(.65, 0, .35, 1) (var --ease) | CSS: `animation:xjGFCq_connect var(--cycle) var(--ease) infinite`, `--cycle:18s` |
  | Comparison fade | 280ms | cubic-bezier(.2, .7, .2, 1) | CSS: `--comparison-fade:.28s cubic-bezier(.2, .7, .2, 1)` |
  | Transition-duration (umum, tanpa atribusi elemen) | 0s / 250ms / 300ms | ease-out tersering (111x), lalu ease (37x), ease-in-out (25x); cubic-bezier(.4, 0, .2, 1) tersering (7x) | CSS |
- Layout & mobile: container `Bo9kyq_container`, max-width 1920px (`--grid-max-width:1920px`), padding-inline 32px / 48px / 80px (`--grid-margin`); H1 25px (base) → 48px (desktop); grid 4 kolom (`--grid-columns:4`); breakpoint min-width 640 / 768 / 992 / 1024 / 1280 / 1512 / 1920 px; `prefers-reduced-motion: reduce` ada (30 aturan); radius tersering 2px (21x), lalu 4px; font-size tersering 13px (66x), lalu 11px.
- Yang BELUM TERAMATI: durasi accordion footer, dropdown header, carousel (News / Careers / The Team), tab Pricing, FAQ, filter, "See more", switch batch processing, search/menu, dan hover — nilai transition 250ms/300ms ada di CSS tapi tanpa atribusi elemen (class ter-hash), jadi tetap tidak tercatat; durasi puisi 404 mengetik progresif tidak ada di CSS homepage; ukuran grid HP/tablet/desktop (class `md:`/`lg:` tidak ada di HTML mentah — grid custom via CSS).

## 9. FLOWS

- clearledgerwest.example sign-up: "Continue with Google" / "Continue with email" → (the flow behind the click was not opened; nothing filled/submitted).
- "Ask ClearLedger West" (Pricing footer): type in the "Ask ClearLedger West" textbox → click "Submit" (not filled/submitted during observation).
- "Try ClearLedger West" (header): dropdown, not opened — the flow is not verified.
- No cart/checkout/purchase flow.
- "Explore open roles" / "See open roles" / "Join us": destinations not opened.

## 10. RESPONSIVE

- Desktop only was checked (desktop browser, 26 Nov 2026).
- Tablet and mobile layouts: NOT verified — do not guess.
- All animation durations: not recorded (not measured).

## 11. WHAT DOES NOT EXIST

- NO loader/preloader on any page.
- NO cookie banner, pop-up, or modal on any page (the only consent-related control is the "Privacy choices" button in the clearledgerwest.example footer, not clicked).
- NO direct CTA button under the homepage H1.
- NO prices on the ClearLedger West homepage, News, Careers, or Company pages (prices only on clearledgerwest.example).
- NO contact page (/contact is a 404); NO street address, email, or phone number in the clearledgerwest.example footer.
- NO `<video>` elements on any observed page.
- NO marquee, animated counter, rotating words, or autoplay.
- NO About page at /about (/about is a 404).

## 12. NOT YET CERTAIN

- Contents of all header dropdown items (Research, Policy, Commitments, Company, Try ClearLedger West on clearledgerwest.example; Product, Developers, Enterprise, Resources on clearledgerwest.example) — not opened.
- Contents of footer accordions other than "Company" (Research, Policy, Commitments, Products, Models, Solutions, Help and security, Terms and policies) — not opened.
- Individual news articles (only card titles and dates were observed).
- FAQ answers (Pricing 3 questions, Careers 6 questions) — not opened; answers are NOT invented.
- Results of clicking "See more" (News), "Explore open roles" (Careers), "Join us" / "See open roles" (Company).
- The "Try ClearLedger West" flow, search, "Open menu", "Privacy choices", the language selector ("Language: English").
- Contents of News carousel slides 2–5 (only the first slide was observed as the featured card).
- The four Company principles besides the three quoted verbatim (§7.9).
- Descriptions of each "OUR PURPOSE" item, the contents of "Governance", "The team" (Careers), and long body text truncated in the page view.
- All animation durations (loader, fade-in, typewriter, video) — not recorded.
- Mobile/tablet layout — not checked.
- Anything behind sign-in ("Log in", "Continue with Google/email", "clearledgerwest.example", "ClearLedger West console") — not opened.
- Original copyrighted photos/images — the build uses labeled descriptive placeholder panels, not the original photos.

## BUILD RULES (from replica guide v2)

- Copy text VERBATIM. Do not paraphrase, summarize, change case, or fix typos. Do not change numbers, prices, or dates.
- Do NOT add anything: no extra section, page, text, button, form, pop-up, cookie banner, newsletter, badge, eyebrow label, marquee, or decoration not in the specification.
- Do NOT change the interaction model. Folded accordions stay folded; carousels stay click-driven; the 404 poems type progressively and end as readable full text.
- Do NOT use a `<video>` element anywhere — all videos are labeled panels/thumbnails with a Play button.
- Do NOT write "USD" in the build (use "$" only).
- Colors/fonts are visual estimates from observation — mark hex values as visual estimates.
- If a detail is uncertain, pick the version closest to the original, do NOT invent, and record it in §12.
