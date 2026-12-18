# Final Prompt — Replica of Vectora Co (#96)

- **URL:** https://vectoraco.example
- **SITE TYPE:** Company profile / multi-page studio site (digital studio & branding)
- **Observation date:** 26 Nov 2026, 07:37–07:45 UTC (live visual observation by Agot; desktop, viewport 1919×998)
- **Note:** hex values are visual estimates.
- **Source:** visual inspection report batch 20 (`inspeksi-visual-batch20-2026-11-26.md`), Vectora Co section. No opening of the original site, no web fetch, no invention. Anything unverified is written as "not recorded".

## Role

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyze and rebuild a website to match the original exactly 1:1.

## Goal

Rebuild the website Vectora Co (https://vectoraco.example) to be EXACTLY 1:1 with the original — appearance, text, numbers, colors, layout, components, animations, and behavior — without adding, changing, or "improving" anything.

## Ground rules

1. The audit prompt is NOT the replica prompt. Record facts, then rebuild from those notes.
2. Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
3. Do not assume the shape of the site. Follow what EXISTS on the site.
4. What is copied is the DESIGN + CONTENT of the site itself (text, numbers, images, structure). The replica is for learning and design reference only, not for publication as another product.
5. COPY TEXT VERBATIM. Do not paraphrase, summarize, or change capitalization or punctuation.
6. DO NOT FIX ORIGINAL TYPOS/SPELLING. Do not change numbers, prices, or dates.
7. DO NOT ADD ANYTHING: no extra section, page, text, button, form, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration not in the specification.
8. DO NOT CHANGE THE INTERACTION MODEL. If the original shows all rows at once, do not make an accordion. If the original is scroll-pinned, do not make a clickable carousel.
9. DO NOT CHANGE THE PAGE ARCHITECTURE. A multi-page site stays multi-page.
10. DO NOT MOVE ELEMENTS. A date that originally sits in a section stays in that section, not in the footer.
11. DO NOT CHANGE FONT WEIGHT. If the original is medium, do not make it extra-bold.
12. DO NOT FREEZE TRANSIENT ANIMATIONS. Scramble/glitch text must end as readable normal text, matching the final state on the original site.
13. If a detail is uncertain, pick the version closest to the original site, DO NOT INVENT, and write it in the NOT YET CERTAIN section.

## 1. IDENTITY

- **Site name:** Vectora Co (vectoraco.example)
- **URL:** https://vectoraco.example
- **Homepage title:** "vectoraco.example | We make cool shit that performs."
- **SITE TYPE:** Company profile / multi-page studio site — digital studio & branding powerhouse
- **Observation date:** 26 Nov 2026
- **Content nature:** mostly static; dynamic content observed: the live "Online" count (changing 4–7), the client name in the "Trusted by [client]" heading which changes, other visitors' cursors appearing, and a running timer on the 404 page. Language: English. Dark/light mode: there is a "HUMAN / MACHINE" toggle (its behavior is not recorded — it was not clicked).
- **Prices:** There are NO money amounts anywhere on the site. No pricing page, no price matrix, no salaries, fees, or example prices on any visited page. A text search for "$" on the homepage returned nothing. Do not invent prices.

## 2. SITE MAP

Multi-page site.

| Page | URL | Reached from |
|---|---|---|
| Homepage | https://vectoraco.example | logo / Home |
| Services | https://vectoraco.example | header "Services" (also the redirect target of /about) |
| Showcase | https://vectoraco.example | header "Showcase (26)" |
| People | https://vectoraco.example | header "People" (also the redirect target of /careers) |
| Blog | https://vectoraco.example | header "Blog (30)" |
| Lab | https://vectoraco.example | header "Lab" |
| Contact | https://vectoraco.example | "Contact Us" button / footer |
| Custom 404 | used for /pricing (and any unknown URL) | direct URL (no Pricing link in header/footer) |
| Vectora Co Ventures | https://vectoraco.example (external, opens in a new tab) | footer "Ventures (opens in a new tab)", Services "Get More Info →" |

- **NO pricing page:** /pricing = custom 404. DO NOT create pricing.html.
- **NO standalone /about page:** /about redirects to /services. DO NOT create about.html.
- **NO standalone /careers page:** /careers redirects to /people. DO NOT create careers.html.
- **Individual case-study pages were not opened:** only the Showcase index was checked. DO NOT create invented individual case pages — project cards in the replica link to a labelled "#".
- **Individual Blog articles were not opened; individual People profiles were not opened; Lab "SOURCE" links were not opened.** In the replica, those links use a labelled "#".
- **The Ventures site was not opened:** only its href was verified (https://vectoraco.example). In the replica, that link uses the real href with the label "(opens in a new tab)".
- **Main pages to replicate:** index (homepage), services, showcase, people, blog, lab, contact, not-found.

## 3. COLOR PALETTE

Hex values are visual estimates.

| Color | Estimated hex | Used for |
|---|---|---|
| Black (main background) | #000000 | main site background and viewport on load (observed: the viewport looked black) |
| Deep black (night scene) | #0A0A0A | background of the night-time 3D room scene (visual estimate) |
| White / main text | #FFFFFF | main text, headings |
| Grey secondary text | #9CA3AF | secondary text, meta (visual estimate) |
| Grey lines | #2A2A2A | dividers, borders (visual estimate) |
| Light grey (placeholder panel) | #1A1A1A | placeholder panels for photos / 3D scenes (dark build choice, not an original color) |
| Red (REC / Online dot) | #FF0000 | "● REC" dot on the 404 page and "● Online" dot (visual estimate) |
| Green (online indicator) | #22C55E | "● Online" dot — exact color not recorded; green used as a build choice |

- Overall theme: dark/black, white text — a studio site with a full-screen night-time 3D room scene.
- Exact accent colors not recorded — not recorded.

## 4. TYPOGRAPHY

- **Font:** grotesque sans-serif (exact font name not recorded — not recorded).
- **Weight:** hero heading very large, bold (observed); body regular; small labels regular–medium. Do not make anything extra-bold beyond what was observed.
- **H1 homepage:** "A digital studio & branding powerhouse making cool shit that performs" — the words "making cool shit that performs" are displayed very large (observed in the screenshot).
- **H1 Services:** "Services"
- **H1 Showcase:** "Showcase"
- **H1 People:** "People"
- **H1 Blog:** "Blog"
- **H1 Lab:** "Lab" (in the page title; the page has almost no HTML text)
- **H1 Contact:** "Contact us"
- **H1 404:** "ERROR - 404"
- **Alignment:** generally left-aligned; hero left-aligned (observed).

## 5. GENERAL LAYOUT

- Full-bleed layout for the full-screen 3D scene; text content inside a container (exact maximum width not recorded — not recorded).
- One-row header: logo left, menu center, "Turn music on" and "Contact Us" buttons right, "● Online (5)" indicator.
- Fixed toggle at the bottom: "HUMAN / MACHINE".
- Footer: large "BSMNT.26" graphic, link columns, newsletter block, social row, copyright line.
- Thin dividers between sections (exact values not recorded).
- Mobile/tablet layout not verified (desktop only).

## 6. SECTION ORDER PER PAGE

### Homepage (index.html)
1. Header/nav (logo "Vectora Co.", Home, Services, Showcase (26), People, Blog (30), Lab, "Turn music on" button, "Contact Us" button, "● Online (5)", tooltip "Press [/] to chat") + fixed bottom toggle "HUMAN / MACHINE"
2. Hero — H1 + subtext (no hero CTA button) over a full-screen 3D room scene
3. "Trusted by" — heading "Trusted by Together.ai" (client name changes) + grid of 40 logos
4. "Featured Projects" — 4 cards, each with a "View more" button, then a "View all Projects" button
5. Capabilities — heading "We're here to create the extraordinary." + subheading + 4 columns
6. Contact — heading "Let's make an impact together." + hello@vectoraco.example link
7. Footer — "BSMNT.26" graphic, links, newsletter, socials, copyright

### Services (services.html)
1. Header/nav + "HUMAN / MACHINE" toggle
2. H1 "Services" + intro + 3D scene (night living room, person on a sofa)
3. Four service columns (same as homepage Capabilities)
4. Guillermo Rauch quote (CEO Vercel)
5. Awards — "x32" (32 entries)
6. Vectora Co Ventures — "Get More Info →"
7. Footer

### Showcase (showcase.html)
1. Header/nav + "HUMAN / MACHINE" toggle
2. H1 "Showcase" + "26" + Grid/Rows toggle (Grid selected) + category filters
3. 3D shelf scene above the grid
4. Grid of 26 projects
5. Footer

### People (people.html)
1. Header/nav + "HUMAN / MACHINE" toggle
2. H1 "People" + intro + white wireframe office 3D scene
3. Values (3 values)
4. "The Crew — 38" — Management (11), Design (18), Development (9)
5. "Join the Crew" + "Open Positions" (2 open, 9 closed)
6. Footer

### Blog (blog.html)
1. Header/nav + "HUMAN / MACHINE" toggle
2. H1 "Blog" + "30" + categories + 3D scene (living room, person reading "Vectora Co Chronicles" and a pug)
3. Post list (newest first)
4. Footer

### Lab (lab.html)
1. Header/nav + "HUMAN / MACHINE" toggle
2. 3D arcade machine scene (canvas) with an item list on the machine screen
3. Footer

### Contact (contact.html)
1. Header/nav + "HUMAN / MACHINE" toggle
2. H1 "Contact us" + form (Name, Company, Email required, Budget optional, Message required, "Submit Message ↗" button)
3. hello@vectoraco.example + socials
4. Footer

### 404 (not-found.html)
1. Header/nav + "HUMAN / MACHINE" toggle
2. "ERROR - 404", "SECURITY CAM 4870", "● REC", running timer, "GO BACK HOME" button
3. Footer

## 7. PER SECTION

### 7.1 Header / nav (all pages)

- Logo: "Vectora Co." (left).
- Menu (exact order): "Home", "Services", "Showcase (26)", "People", "Blog (30)", "Lab".
- Buttons: "Turn music on" (audio, not video; not clicked during observation), "Contact Us".
- Indicator: "● Online (5)" — the number changes live (4, 5, 6, 7 observed).
- Tooltip: "Press [/] to chat" (chat was not opened during observation).
- Fixed toggle at the bottom: "HUMAN / MACHINE" ("MACHINE" mode not recorded — not clicked).
- Site-wide contact overlay exists in the DOM on every page: "CONTACT US / CLOSE / SEND MESSAGE →" (not opened — no "Contact Us" button was clicked during observation).

### 7.2 Homepage hero

- H1: "A digital studio & branding powerhouse making cool shit that performs" (the words "making cool shit that performs" are displayed very large).
- Subtext, verbatim: "We partner with the world’s most ambitious startups, scale-ups and brands to unlock their true potential and growth through the convergence of creativity, design, and technology."
- NO hero CTA button was observed.
- The hero is a full-screen 3D room scene: person on a sofa, laptop, posters, plants, night window. Moving imagery on the site is canvas/3D, not video elements.

### 7.3 Trusted by (homepage)

- Heading read "Trusted by Together.ai" in the captured view — the client name changes (other client names were not recorded one by one; the verified displayed name is "Together.ai").
- Grid of 40 logos (the following names are verified as grid contents): SpaceX AI, X, Vercel, Next.js, Linear, Cursor, Scale, World Labs, Eleven Labs, Mintlify, Harvey, Baseten, Together.ai, Black Forest Labs, Profound, Rox, Factory, Until Labs, Modal, Xbow, Krea, Apollo GraphQL, Cal.com, Speakeasy, Graphite, Spiral, Native, Base, Flox, MrBeast, Daylight, EDGLRD, KidSuper, USAvionix, Serval, Latent, General Catalyst, Accel, Greylock, a16z Infra.
- A logo tile is highlighted on hover (observed).

### 7.4 Featured Projects (homepage)

Four cards, each with a "View more" button. Titles and descriptions verbatim:

1. "Vercel: A Partnership That Keeps Scaling" — "Partnering with Vercel since 2020, we’ve crafted countless touchpoints — from flagship websites to marketing campaigns — shaping the world’s fastest-growing cloud platform."
2. "Next.js Conf: Raising the Bar, Again" — "Two years after the last in-person event, we brought back the conf experience that every Next.js developer has been waiting for."
3. "Cursor: AI-Powered Growth" — "From homepage to brand system, we partnered with Cursor to reimagine their entire digital experience and brand identity."
4. "Scale AI: A Partnership Built for Growth" — "From landing pages to a full website overhaul, we craft digital experiences that support Scale AI's mission to accelerate AI development."

Then a "View all Projects" button (destination not opened during observation).

### 7.5 Capabilities (homepage and Services)

- Heading: "We're here to create the extraordinary."
- Subheading: "No shortcuts, just bold, precision-engineered work that elevates the game & leaves a mark."
- Four columns (text + tags verbatim):

1. "Websites & Features" — "From pre-launch landing pages to complete website redesigns, we create next-generation digital experiences that capture attention and inspire action." Tags: Product Strategy, UX/UI Design, Engineering, 3D & Motion Design.
2. "Visual Branding" — "From lean identities for early startups to comprehensive brand platforms for industry leaders, we craft scalable brand systems that are impossible to ignore." Tags: Visual Identity, Branding Systems.
3. "IRL Experience Design" — "From annual summits to local meetups, we design unforgettable in-real-life events, creating moments that engage audiences and build brand love." Tags: Space Design, Keynote Design, Digital & Interactive.
4. "Marketing Execution" — "From brand to product marketing, we collaborate with marketing teams to create assets that drive awareness, demand, and conversions." Tags: Omni-channel Campaign Content, Growth Experiments, Sales Materials.

### 7.6 Contact (homepage section)

- Heading: "Let's make an impact together."
- Link: "hello@vectoraco.example".
- No postal address or phone number was visible.

### 7.7 Footer (all pages)

- Large graphic: "BSMNT.26".
- Links: Home, Services, Showcase (26), People, Blog (30), Lab, "Ventures (opens in a new tab)" (href https://vectoraco.example), "Contact Us".
- Newsletter text, verbatim: "Ready to tap into the Vectora Co vibe? Sign up for our newsletter and stay plugged into all the cool stuff we’re cooking up."
- Email field: "Enter your Email". Button: "Roll Me In" (disabled until an email is entered — not filled during observation).
- Social: X (Twitter), Instagram, GitHub, LinkedIn.
- Copyright: "© vectoraco.example LLC 2026 all rights reserved".
- No postal address or phone number.

### 7.8 Services (services.html)

- H1: "Services".
- Intro, verbatim: "We craft digital experiences and brands that inspire action, turn heads, and bring communities together for companies that move fast, think big, and expect results. From early-stage disruptors to multi-billion-dollar category leaders, we create digital ecosystems that captivate, convert, and scale."
- 3D scene: night living room with a person on a sofa.
- The same four service columns as §7.5.
- Quote, verbatim: "“Vectora Co has shipped some of the fastest and most sophisticated frontend experiences on the web.” — Guillermo Rauch - @rauchg, CEO at Vercel".
- "Awards" section titled "x32" — 32 entries listed. Two verified examples: "Awwwards Developer Award — USAvionix — September 9, 2026" and "Awwwards Site of the Day — vectoraco.example 2025 — April 25, 2025". The other 30 entries were not recorded one by one.
- "Vectora Co Ventures — An early-stage venture studio incubating and investing in disruptive companies at their earliest stages. Get More Info →" (destination not opened).

### 7.9 Showcase (showcase.html)

- H1: "Showcase". Number: "26".
- Grid/Rows toggle — Grid selected (observed).
- Category filters: "Websites & Features", "Marketing Execution", "Visual Branding", "IRL Experience Design".
- Above the grid there is a 3D shelf scene.
- The grid lists all 26 projects (exact titles):
  1. Vercel: A Partnership That Keeps Scaling
  2. Next.js Conf: Raising the Bar, Again
  3. Cursor: AI-Powered Growth
  4. Scale AI: A Partnership Built for Growth
  5. ElevenLabs: Visual rebrand for the voice of AI
  6. MrBeast: Built to Handle the Beast
  7. World Labs: A New Dimension of AI
  8. Profound: Fueling Growth Together
  9. Harvey: From Seed to Series D
  10. Daylight: Simplicity in Motion
  11. Mintlify: Documentation, Reimagined
  12. Until Labs: A Healthcare-First Rebrand
  13. Vercel Ship: A Home for Innovation
  14. Factory: Precision in the Age of Autonomy
  15. Baseten: When Brand Meets Business
  16. Geist: Strengthening Vercel’s Visual Identity
  17. Black Forest Labs: Raising the Bar for Visual AI
  18. EDGLRD: Where Chaos Shapes Icons
  19. Speakeasy: On-Site, On-Point, Built to Scale
  20. Rox: Designed to Drive Growth
  21. Apollo: A Brand Built for Liftoff
  22. KidSuper: Breaking the Norm
  23. Vectora Co Chronicles: The Internet Needs You
  24. Cal.com: Time Well Spent
  25. Trunk.io: Rolling Out a New Standard
  26. Ranboo: One Merch Drop at a Time
- Per-project categories were not recorded — in the replica the filter only changes the active button state (see §8).
- Individual case-study pages were not opened.

### 7.10 People (people.html)

- H1: "People".
- Intro, verbatim: "We’re creating a space where creatives truly belong. Where arts and crafts are part of everyday life, and where enthusiasts can create without limits. By merging content and technology, we’re pushing the boundaries of what’s possible to shape the future of the web."
- 3D scene: white wireframe office.
- Values: "Fueled by Passion", "Push Together as a Team", "Improve by 1% Every Day".
- "The Crew — 38", grouped: Management (11 people, including "Facundo Santana — Co-Founder" and "Jose Rago — Co-Founder"), Design (18), Development (9). Other member names were not recorded — no individual profile was opened.
- "Join the Crew" — text, verbatim: "If you're passionate enough to help shape one of the best creative studios in the world, and you never settle when faced with new challenges, you might just belong here…"
- "Open Positions" (Role / Type / Location). 11 roles listed; only 2 open with "Apply Now":
  - "Visual Designer — Design — Argentina (Remote)" (open)
  - "Frontend Developer — Development — Remote" (open)
  - The other 9 are marked "(closed)": Brand Strategist, Creative Director, Integrated Producer, Marketing Manager, 3D Designer, Art Director, Motion Designer, Sr. Brand Designer, Creative Developer.
- No salary is shown for any role.

### 7.11 Blog (blog.html)

- H1: "Blog". Number: "30".
- Categories: 3D, Case Study, Design, Development, Laboratory, Typeface.
- 3D scene: living room with a person reading "Vectora Co Chronicles" and a pug.
- Newest posts (title, category, date — verbatim):
  1. "Building a brand with no fluff (real thoughts included)" — Case Study — November 25, 2026
  2. "From Experiment to Framework: The Road to xmcp v1" — Development — August 25, 2026
  3. "The Making of Shader Lab" — Development / Laboratory — May 1, 2026
- Verified older posts:
  4. "Rox: Rebuilding the Digital Presence of a Top-100 AI Company" — November 26, 2025
  5. "Serving Millions of Users on the New MrBeast Storefront" — October 21, 2022
- The other 25 posts were not recorded one by one (30 total). Individual articles were not opened.

### 7.12 Lab (lab.html)

- H1 "Lab" in the page title; the page is a 3D arcade machine scene rendered on canvas, with almost no HTML text.
- What is visible on the machine screen (rendered on canvas, not HTML), each with "SOURCE":
  - "3D WIREFRAME REVEAL"
  - "BUNKER SCENE"
  - "CAMERA RAIL"
  - "CARPENTER SCENE"
  - "CD REFLECTIONS"
  - "CIRCULAR FOG SHADER"
  - "COLLISION LIGHTNING"
  - Plus one more partially visible row (text unreadable) and a "b." logo.
- "SOURCE" links were not opened during observation.

### 7.13 Contact (contact.html)

- Page title: "Contact Us | vectoraco.example". H1: "Contact us".
- There IS a form, not filled/submitted during observation. Fields (observed order): "Name", "Company", "Email" (required), "Budget (optional)", "Message" (required). Button: "Submit Message ↗".
- The site-wide contact overlay uses the same text: "CONTACT US / CLOSE / SEND MESSAGE →".
- Also shown: "hello@vectoraco.example" and X, Instagram, GitHub, LinkedIn.
- No address or phone number.

### 7.14 Custom 404 (not-found.html)

- Used for /pricing and any unknown URL.
- Text: "ERROR - 404", "SECURITY CAM 4870", "● REC", a running timer (e.g. "00:04:39:42"), a "GO BACK HOME" button.
- No plans, prices, currency, or toggles of any kind on this page.

### 7.15 Prices / currency

- NO prices, currency symbols, or currency codes on the homepage, Services, Showcase, People, Blog, Lab, Contact, or 404 pages.
- Non-money numbers actually seen: "x32" (Awards), "38" (crew), "26" (Showcase), "30" (Blog), "Online (4–7)" (live visitor count), "ERROR - 404 / SECURITY CAM 4870" with a running timer, "Top-100 AI Company" (blog title), "Improve by 1% Every Day" (value), "multi-billion-dollar" (Services intro, no figure), "BSMNT.26" (footer graphic, a year marker, not a price), and award/blog dates.
- The "Budget (optional)" field on Contact is an empty free-text field — not a price.
- Do not write money amounts, currency symbols, or currency codes anywhere in the build.

## 8. COMPONENTS & INTERACTIONS

- "HUMAN / MACHINE" toggle: fixed at the bottom; "MACHINE" mode not recorded (not clicked). In the replica the button only switches its label and visual theme.
- "Turn music on" button: audio, not video; not clicked during observation. In the replica the button switches its label to "Turn music off" when clicked (no real audio).
- "Press [/] to chat" tooltip: chat was not opened during observation. In the replica the chat control opens nothing beyond a note.
- "Contact Us" overlay: in the DOM on every page ("CONTACT US / CLOSE / SEND MESSAGE →"); not opened during observation. In the replica the overlay can be opened from the "Contact Us" button and closed with "CLOSE".
- Grid/Rows toggle on Showcase: Grid selected (observed). In the replica the toggle switches the grid/rows view.
- Showcase category filters: options "Websites & Features", "Marketing Execution", "Visual Branding", "IRL Experience Design". Per-project categories were not recorded, so in the replica the filter only changes the active button state (see the difference report).
- "View more" on each Featured Projects card and "View all Projects": destinations not opened; labelled "#" in the replica.
- "Get More Info →" (Vectora Co Ventures): destination not opened; the replica uses href https://vectoraco.example (only the href was verified).
- Lab "SOURCE" links, Blog titles, individual Showcase cards, People profiles: not opened; labelled "#" in the replica.
- Footer newsletter: "Enter your Email" field, "Roll Me In" button disabled until an email is entered (not filled during observation). In the replica the button becomes active after an email is entered, and submitting only shows a note (no real sending).
- Contact form: not filled/submitted during observation. In the replica the form validates the required fields and shows a note that the form is not sent (replica only).
- Loader: NO named loader — do not build a named preloader. What was observed: the viewport is black at first except for the header and the "HUMAN / MACHINE" toggle, then the full-screen 3D scene renders after a short delay.
- Cookie banner / pop-up / modal on load: NONE — do not build any.
- Video: NO video element on any opened page; moving imagery is canvas/3D. The replica MUST NOT contain any video tag — scenes are replaced with labelled panels.
- The live "Online" count changes (4–7) and other visitors' cursors appear (e.g. a 🇦🇪 flag) — both observed live.
- No marquee, carousel, animated counter (other than the live Online count and the 404 timer), or rotating word was observed.
- Other hover/scroll effects not tested: not recorded.

### §8A: Animasi / gerakan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Scene ruang 3D interaktif layar penuh (homepage, Services, People, Blog, Showcase) | Scroll halaman | Kamera/scene berubah saat halaman di-scroll; Services menampilkan ruang tamu malam dengan orang di sofa, People menampilkan kantor wireframe putih, Blog menampilkan ruang tamu dengan orang membaca "Vectora Co Chronicles" dan seekor pug | tidak tercatat | V |
| 2 | Scene mesin arcade 3D Lab (canvas) | Load halaman | Mesin arcade 3D di-render di canvas dengan daftar item di layar mesin, masing-masing dengan "SOURCE" | tidak tercatat | V |
| 3 | Heading "Trusted by [klien]" — nama klien berubah | Otomatis / interval | Nama klien pada heading berubah (teramati: "Trusted by Together.ai") | tidak tercatat | V |
| 4 | Tile logo "Trusted by" ter-highlight saat hover | Hover pada tile logo | Tile logo ter-highlight saat hover | tidak tercatat | V |
| 5 | Jumlah "Online" live berubah | Otomatis / live | Jumlah pengunjung live berubah (4, 5, 6, 7 teramati) | tidak tercatat | V |
| 6 | Kursor pengunjung lain muncul di halaman | Otomatis / live | Kursor pengunjung lain dengan bendera muncul di atas halaman (mis. bendera 🇦🇪) | tidak tercatat | V |
| 7 | Timer halaman 404 berjalan + indikator "● REC" | Load halaman 404 | Timer berjalan (mis. "00:04:39:42") dan indikator "● REC" tampil | tidak tercatat | V |
| 8 | Scene 3D ter-render setelah viewport hitam saat load pertama | Load halaman | Viewport tampak hitam kecuali header dan toggle "HUMAN / MACHINE", lalu scene 3D layar penuh ter-render setelah jeda singkat | tidak tercatat | V |
| 9 | Mode "MACHINE" (toggle "HUMAN / MACHINE") | Klik toggle "HUMAN / MACHINE" | Perilaku mode "MACHINE" tidak tercatat — toggle tidak diklik saat observasi | 1.4s steps(32,end) (machine-reveal) + 0.18s steps(3,end) (machine-flicker) | B |
| 10 | Tombol "Turn music on" | Klik tombol "Turn music on" | Perilaku audio tidak tercatat — tombol tidak diklik saat observasi | tidak tercatat | B |
| 11 | Chat "Press [/] to chat" | Tekan [/] / klik tooltip chat | Chat tidak dibuka saat observasi | tidak tercatat | B |
| 12 | Overlay "Contact Us" site-wide | Klik tombol "Contact Us" | Overlay "CONTACT US / CLOSE / SEND MESSAGE →" tidak dibuka saat observasi | tidak tercatat | B |
| 13 | Pengiriman form newsletter ("Roll Me In") / form Contact ("Submit Message ↗") | Isi dan kirim form | Form tidak diisi/dikirim saat observasi | tidak tercatat | B |
| 14 | Tujuan "View all Projects" | Klik "View all Projects" | Tujuan tidak dibuka saat observasi | tidak tercatat | B |
| 15 | Tujuan "Get More Info →" (Vectora Co Ventures) | Klik "Get More Info →" | Tujuan tidak dibuka saat observasi (hanya href https://vectoraco.example yang terverifikasi) | tidak tercatat | B |
| 16 | Link "SOURCE" Lab | Klik "SOURCE" | Link tidak dibuka saat observasi | tidak tercatat | B |
| 17 | Halaman proyek Showcase individual / artikel Blog / profil People | Klik kartu / judul / profil | Halaman tidak dibuka saat observasi | tidak tercatat | B |
| 18 | Efek hover / efek scroll lain | Hover / scroll | Tidak diuji saat observasi di luar tile logo "Trusted by" | tidak tercatat | B |
| 19 | Durasi animasi dan durasi loader persis | Load / scroll halaman | Durasi animasi dan durasi jeda render scene 3D tidak diukur saat observasi | tidak tercatat | B |
| 20 | Loader / preloader bernama | Load halaman | Tidak ada teks loader, logo, atau indikator progress yang teramati | tidak tercatat | X |
| 21 | Elemen video | Load halaman | Tidak ada elemen video yang tercantum di struktur halaman mana pun yang dibuka; citra bergerak adalah canvas/3D | tidak tercatat | X |
| 22 | Cookie banner / pop-up / modal saat load | Load halaman | Tidak ada cookie banner yang muncul di halaman mana pun yang dibuka, dan kata "cookie" tidak muncul di teks homepage; tidak ada pop-up atau modal yang muncul saat load | tidak tercatat | X |
| 23 | Marquee / carousel / kata berputar / counter animasi | Scroll / load halaman | Tidak ada marquee, carousel, kata berputar, atau counter animasi yang terverifikasi (selain jumlah Online live dan timer 404) | tidak tercatat | X |

Documented: 8 movements. Not observed: 15 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vectoraco.example — dicek terminal 27 Nov 2026, homepage 234.016 byte, CSS 2 file, total 118.835 karakter (0mqjjonkx9iz9.css 72.624 + 2v_oqpqzy6za3.css 46.211).
- Font: Geist (sans, variable 100–900; woff2 latin `caa3a2e1cccd8315-s.p.0zr6hhvz-h9nw.woff2`), Geist Mono (woff2 latin `797e433ab948586e-s.p.1v5bejj26fx9h.woff2`), flauta (display, TTF `flauta-s.p.2mx9b8xba-ztv.ttf`).
- Warna token: aksen #ff4d00 (21x), #fff, #000, #757575, #e6e6e6.
- Prompt box / elemen utama: tidak ada prompt box; form newsletter footer class `flex max-w-[26.25rem] flex-col gap-1 text-f-h4-mobile lg:text-f-h4`, tanpa inline style transition.
- Durasi & easing: default transition 150ms (.15s, 13x di CSS; duration class 0/100/200/300/500); accordion 200ms ease-out (accordion-down/up — class tidak ada di HTML homepage); fade-in 300ms ease-out dan 1.5s ease-in-out; tile logo "Trusted by" memakai animate-fade-in-out / fade-out-in dengan --anim-duration:16s inline (delay 1.5s/13.5s/25.5s teramati); MACHINE mode: machine-reveal 1.4s steps(32,end) forwards + machine-flicker 0.18s steps(3,end); hover gambar proyek: subtle-pulse 1s ease-in-out infinite (group-hover:animate-subtle-pulse); spin 1s linear infinite; pulse 2s cubic-bezier(.4,0,.6,1) infinite; diagonalPatternAnimation 6s linear infinite; actionable-blink var(--anim-duration .25s/.3s) linear forwards. Easing tersering: cubic-bezier(.4,0,.2,1) 14x, ease-in-out 10x.
- Layout & mobile: H1 `text-f-h0-mobile` 46px (2.875rem, line-height 2.45rem) HP / `lg:text-[5.4375rem]` 87px (leading 4.875rem) desktop; grid grid-cols-2/3/4/6/12, lg:grid-cols-8/10, xl:grid-cols-8; breakpoint 640/768/1024/1280/1536/1920; prefers-reduced-motion 2 aturan; radius tersering .25rem–.5rem dan 9999px.
- Yang BELUM TERAMATI: durasi rotasi nama klien pada heading "Trusted by" (span hanya punya inline opacity/transform, tanpa durasi di CSS — animasi 16s di atas milik tile logo, bukan heading); durasi render scene 3D setelah viewport hitam saat load; durasi timer halaman 404; class machine-reveal/machine-flicker tidak ada di HTML homepage (mode MACHINE tidak aktif saat dicek — durasi dicatat dari CSS karena nama class-nya mengikat langsung ke mode MACHINE).


## 9. FLOWS

- **Browse the site:** header/footer → Homepage / Services / Showcase / People / Blog / Lab / Contact / 404 for /pricing.
- **Redirects:** /about → /services; /careers → /people.
- **Contact:** click "Contact Us" → overlay "CONTACT US / CLOSE / SEND MESSAGE →" (not opened during observation); /contact page → form (Name, Company, Email required, Budget optional, Message required) → "Submit Message ↗" (not submitted during observation).
- **Newsletter:** footer → fill "Enter your Email" → "Roll Me In" button becomes active → click (not done during observation).
- **Showcase:** Grid/Rows toggle → switch view; category filter → filter the grid (per-project categories not recorded).
- **404:** unknown URL (e.g. /pricing) → "ERROR - 404" → "GO BACK HOME" → homepage.
- No cart/checkout/purchase or sign-in flow.

## 10. RESPONSIVE

- Observation was desktop only (viewport 1919×998). Mobile/tablet layout NOT verified — do not guess.
- The replica uses a basic responsive layout (columns stacking on narrow screens) as a build choice, not as an observed fact.

## 11. WHAT DOES NOT EXIST

- No pricing page (NO prices anywhere on the site); /pricing = custom 404.
- No standalone /about page (/about redirects to /services); no standalone /careers page (/careers redirects to /people).
- No hero CTA button.
- No postal address or phone number on any page.
- No named loader/preloader.
- No cookie/consent banner, pop-up, or modal on load.
- No video element.
- No marquee, carousel, rotating word, or animated counter (other than the live Online count and the 404 timer).
- No sign-in.
- No money amounts, currency symbols, or currency codes on any page.

## 12. NOT YET CERTAIN & ANOMALIES

### Anomalies (verified during observation — recorded honestly)
- NO pricing page (/pricing = custom 404 with "SECURITY CAM 4870", "● REC", and a running timer).
- /about redirects to /services; /careers redirects to /people.
- NO cookie banner/pop-up/modal on load; NO named loader (black viewport first, then the 3D scene renders — duration not recorded).
- NO video element on any page; moving imagery is canvas/3D (room scenes and the Lab arcade machine).
- The live "Online" count changes (4–7) and other visitors' cursors appear (e.g. a 🇦🇪 flag).
- The "Trusted by [client]" heading changes its client name (observed: "Trusted by Together.ai").
- Large footer graphic "BSMNT.26"; newsletter button "Roll Me In" disabled until an email is entered.
- Only 2 of 11 People roles are open ("Visual Designer" and "Frontend Developer"); 9 are marked "(closed)". No salaries.
- Services Awards "x32" — only 2 of the 32 entries were verified one by one.

### Not yet certain
- Mobile/tablet layout.
- "MACHINE" site mode and the "Turn music on" button (not clicked).
- "Press [/] to chat" chat (not opened).
- "Contact Us" overlay (not opened; its content was only read from the page DOM).
- Newsletter and Contact forms (not filled/submitted).
- Individual Showcase project pages, Blog articles, People profiles, and Lab "SOURCE" links (not opened).
- The Ventures site at https://vectoraco.example (only its href was verified, its content was not opened).
- Destinations of "View all Projects" and "Get More Info →".
- Exact loader/preloader duration, animation durations, and any video/audio behavior.
- Other client names in the "Trusted by [client]" heading besides "Together.ai"; the order and interval of the name rotation.
- The other 30 Awards entries; the other 25 Blog posts; the other 36 Crew member names.
- Exact accent colors and font names (hex values are visual estimates).
