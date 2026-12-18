# Final Replica Prompt — RelayFlow Craft (#130)

- **Site name:** RelayFlow Craft
- **URL:** https://relayflowcraft.example
- **Site type:** Company profile / SaaS landing page (continual learning AI platform) + blog (Field Notes) + contact page (Get In Touch)
- **Observation date:** Thursday, 26 November 2026, 09:23–09:29 UTC (live visual observation, desktop)
- **Source:** `~/workspace/replika-website-270/inspeksi-visual-batch26-2026-11-26.md` (RelayFlow Craft section) — the only source of visual truth
- **Note:** hex values are visual estimates, not values from the stylesheet. Text is copied verbatim from observation; passages truncated by the browser text extraction are marked "…" and recorded as unverified.

## Role

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends. Rebuild the website below so it is EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

## Identity

- Site name: RelayFlow Craft
- URL: https://relayflowcraft.example
- Site type: Company profile / SaaS landing page for a continual learning / post-training AI platform, with a Field Notes (blog) page and a Get In Touch (contact + form) page
- Observation date: 26 November 2026, 09:23–09:29 UTC
- Homepage title: "RelayFlow Craft | RelayFlow Craft"
- Product tagline: "Own your own value function" — train, evaluate, and deploy model improvements on your own weights, from production signals, with "Continual Grading" and "Group Size 1" (both labelled "Research preview")

## Sitemap

A MULTI-PAGE site. Pages to replicate:

| Page | URL | Observation status | Replica file |
|---|---|---|---|
| Homepage | https://relayflowcraft.example | Live | `index.html` |
| Field Notes | https://relayflowcraft.example | Live | `field-notes.html` |
| Get In Touch | https://relayflowcraft.example | Live | `get-in-touch.html` |
| Site 404 | https://relayflowcraft.example /about, /blog, /contact | All show the same site 404 | `not-found.html` |
| Careers | https://relayflowcraft.example (redirect from /careers) | Live on a separate Ashby domain | `careers.html` (representation; note the Ashby domain honestly) |
| Docs | https://relayflowcraft.example | Not opened — do not invent its contents | Not replicated (link only) |

- /pricing, /about, /blog, /contact ALL show the same site 404 ("404", H1 "Page not found", "The page you're looking for doesn't exist.", button "Back to home"). The URL does not change (no redirect).
- There is no standalone About page in the navigation; the closest equivalent is the "The Team" section on the homepage.
- There is no standalone Blog page; the equivalent is /field-notes.
- There is no standalone Contact page; the equivalent is /get-in-touch.
- /careers redirects to the Ashby domain (relayflowcraft.example) — not on relayflowcraft.example.
- Pages behind login ("Log in", "Sign up", "Book a demo") were not clicked/verified.

## Colour palette

Visual estimates from screenshots (hex values are visual estimates):

- Main background: white / clean off-white
- Hero: soft pastel sky — pale light blue, cream/white clouds, gold trajectory-line accent
- Primary text: black / very dark grey
- Secondary text: medium grey
- Dark button ("Sign up"): black / dark charcoal, white text
- Light button ("See how it works"): white/light with border
- Footer: dark (black/charcoal), light text
- Gold accent: RelayFlow Craft line in the hero art
- "SOC 2 Certified" badge: light chip/badge in the Security section
- Giant "RelayFlow Craft" wordmark in the footer over clouds (dark background)

## Typography

- Display font: modern geometric sans-serif, large H1 "Own your own value function"
- Body font: clean sans-serif, regular size
- Section H2: large, left-aligned (as observed)
- Eyebrow/small label: all caps ("RelayFlow Craft", "Get In Touch")
- Font weight: medium–bold for headings, regular for body (exact weights not recorded — do not guess extra-bold)
- Alignment: hero left-aligned (as observed); section text left-aligned

## General layout

- Centred container with side padding; sections in order from top to bottom
- Header, one row: logo left, nav centre, buttons right ("Log in", "Book a demo")
- Right dot nav (scroll-spy): Platform, Vision, Customers, Security, Team, Field Notes — highlights with scroll
- Dark footer with Navigation / Socials / Legal columns, "RelayFlow Craft © 2026", "AICPA SOC 2 compliant" image, giant "RelayFlow Craft" wordmark over clouds
- Softly rounded corners on cards and buttons (visual estimate)
- No loader; no cookie banner

## Section order per page

### Homepage (`index.html`)

1. Header (logo "RelayFlow Craft", nav "Platform", "Field Notes", "Docs ↗", "Careers ↗"; buttons "Log in", "Book a demo")
2. Hero (eyebrow, H1, subtext, buttons "Sign up" / "See how it works", pastel sky/cloud art with a fountain pen drawing a gold RelayFlow Craft line)
3. "Where leading AI keeps learning" — logo marquee: Mercor, Harvey, Rogo, NVIDIA (links open in a new tab)
4. (a) "The Platform" — H2 "The easiest way to train your models" + button "Watch it in action" + 4 step buttons + product UI mockup
5. (b) "The Vision" — H2 "Building intelligence that never stops learning" + 3 cards
6. (c) "Customers" — H2 "Already learning from real use" + Jensen Huang quote + labelled video panel + 3 testimonials
7. (d) "Security" — H2 "Your data, trained and deployed on your terms" + badge "SOC 2 Certified" + 3 H3s
8. (e) "The Team" — H2 "Built by lifelong learners" + "Built by researchers from" + "$60M Series A + Seed" + H3 "Backed by the people pushing frontier intelligence forward"
9. (f) "Field Notes" — H2 "Research, writing and thinking from the team" + button "View all" + carousel of 14 articles
10. Dark footer

### Field Notes (`field-notes.html`)

1. Header (same)
2. H1 "Field Notes" + intro
3. Featured article "Continual Grading"
4. Section "What's on the bookshelf" + filters "Format", "Author", "Sort: Latest" + 14 articles
5. Newsletter form "Field Notes Straight Into Your Inbox"
6. Dark footer

### Get In Touch (`get-in-touch.html`)

1. Header (same)
2. Eyebrow "Get In Touch", H1 "Drop Us A Message", intro
3. Contact form (5 fields + "Submit" button + Privacy Policy note)
4. Contact details: Sales hello@relayflowcraft.example, Press hello@relayflowcraft.example, Careers "See open roles ↗"
5. "Already in Motion" — logos Clay, Mercor, Harvey, Decagon, Rogo
6. Newsletter form "Field Notes Straight Into Your Inbox"
7. Dark footer

### Site 404 (`not-found.html`)

1. Header (same)
2. "404", H1 "Page not found", "The page you're looking for doesn't exist.", button "Back to home"
3. Newsletter form "Field Notes Straight Into Your Inbox"
4. Dark footer

### Careers (`careers.html`)

1. Representation of relayflowcraft.example (title "RelayFlow Craft Jobs")
2. "Open Positions (10)", filters Full time (8) / Intern (2), all San Francisco, On-site
3. List of 10 roles (see below)
4. Honest note: the original is on a separate Ashby domain, not relayflowcraft.example

## Per section

### Homepage — Header

- Logo/home link: "RelayFlow Craft"
- Nav: "Platform", "Field Notes", "Docs ↗", "Careers ↗"
- Buttons: "Log in" and "Book a demo"
- Right dot nav (scroll-spy): Platform, Vision, Customers, Security, Team, Field Notes

### Homepage — Hero

- Eyebrow: "RelayFlow Craft"
- H1: "Own your own value function"
- Subtext: "You know what good looks like. Now you can craft your models around your taste on one platform—and watch them learn from every customer interaction."
- Buttons: "Sign up" (dark) and "See how it works" (light)
- Hero art: pastel sky/clouds with a fountain pen drawing a gold RelayFlow Craft line. The original illustration is replaced in the replica by a labelled CSS illustration/panel (copyrighted assets are not copied).

### Homepage — "Where leading AI keeps learning"

- Label: "Where leading AI keeps learning"
- Logos: Mercor, Harvey, Rogo, NVIDIA (links open in a new tab)
- THIS MARQUEE REALLY SCROLLS — the order/position of the logos changed between screenshots ~10 seconds apart (Harvey / Rogo / NVIDIA / Mercor shifted left and looped); speed/duration NOT recorded. The replica MUST move it (CSS animation, stand-in duration with an honest note in §8A).

### Homepage — (a) "The Platform"

- H2: "The easiest way to train your models"
- Button: "Watch it in action" (NOT clicked — whether it opens a video is unverified; the replica uses a labelled panel)
- Step buttons:
  - "Bring your own agents" — "RelayFlow Craft works with any agent harness and takes just two code changes to get started."
  - "Train like a lab" — description not recorded
  - "Compare against the frontier" — description not recorded
  - "Deploy on demand" — "When you're ready to launch, push updates live with just a click."
- Product UI mockup (text): "Production Runs", "Training Harvey-1", "1.4k trajectories", "Grader", "Signal", "Model Accuracy 93.0% +18.6%", "Feedback" (4s / 8s), "5× More accurate", "11min avg. feedback time", example "Escalate billing disputes over $500"

### Homepage — (b) "The Vision"

- H2: "Building intelligence that never stops learning"
- Three cards:
  - "One unified training platform" (labels "YOUR WEIGHTS" / "PRODUCT")
  - "Continual Grading" ("Research preview" — "Define what good looks like for a subset of traces.")
  - "Group Size 1" ("Research preview" — "Enable your models to train on every production interaction with Group Size 1 instead of freezing at…" — truncated in extraction)

### Homepage — (c) "Customers"

- H2: "Already learning from real use"
- Jensen Huang quote: "“Here's RelayFlow Craft and Harvey using Nemotron, post-trained it and created their own frontier-level c[ustom model]”" (truncated in extraction — reproduce as recorded + note)
- Attribution: "Jensen Huang, Founder and CEO of NVIDIA, at GTC on RelayFlow Craft and Harvey post-training Nemotron into…" (truncated in extraction)
- Buttons: "Watch now" and "View on X" (not clicked)
- There is a video element on the homepage labelled "Jensen Huang, NVIDIA" with a centred play button — its frame did NOT change between observations, autoplay is NOT confirmed, no duration was visible, play was NOT clicked; the replica uses a LABELLED PANEL, NOT a video element.
- Testimonials ("Testimonial 1 of 3", buttons "Show Clay's / Decagon's / Harvey's testimonial"):
  - Clay — Kareem Amin, CEO — "“We're testing a model that's getting smarter over time from our users…"
  - Decagon — Cyrus Asgari, Research Engineer — "“Our collaboration is focused on how to measure and improve steerability…"
  - Harvey — Gabe Pereyra, President & Co-Founder — "“With RelayFlow Craft, we're building toward agents that can carry the evolving domain expertise behind i[t]…"
  - All quotes truncated in extraction — do not invent the continuations.
- The testimonial carousel stayed on "Testimonial 1 of 3" for several minutes — NO auto-advance.

### Homepage — (d) "Security"

- H2: "Your data, trained and deployed on your terms"
- Badge: "SOC 2 Certified"
- H3 "Decide which data trains" — "Our high data governance standards mean you define the boundaries of what your systems learn from."
- H3 "Ship with certainty" — "Every model update runs through your eval suite and approval workflow before it touches production."
- H3 "Maintain full visibility" — "Audit every training run and improvement."

### Homepage — (e) "The Team"

- H2: "Built by lifelong learners"
- Subtext: "We're researchers who brought continual learning to robotics, 3D foundation models, and SWE‑1."
- "Built by researchers from": Apple, Google DeepMind, Scale AI, MosaicML, OpenAI, Meta
- "$60M Series A + Seed"
- H3: "Backed by the people pushing frontier intelligence forward"
- Backers: Sequoia, Conviction, NVIDIA, Notion, Hugging Face, Dropbox, Braintrust, Modal
- Names: "Fei-Fei Li", "Jeff Dean"

### Homepage — (f) "Field Notes"

- H2: "Research, writing and thinking from the team"
- Button: "View all"
- Carousel "Previous field notes" / "Next field notes" with 14 articles (28 May–2 Nov 2026), latest "Continual Grading" (Neil Kale, November 2, 2026)
- The carousel showed NO automatic movement.

### Homepage — Dark footer

- Navigation: Field Notes, Contact, Docs, Careers
- Socials: LinkedIn, X
- Legal: Privacy Policy, Terms of Use
- "RelayFlow Craft © 2026"
- Image: "AICPA SOC 2 compliant"
- Giant "RelayFlow Craft" wordmark over clouds
- No email/phone in the footer. NO newsletter form in the homepage footer.

### Field Notes (/field-notes)

- Page title: "Field Notes — RelayFlow Craft"
- H1: "Field Notes"
- Intro: "Dispatches from the work of building continual learning. Research, customer stories, and other artifacts."
- Featured article: "Continual Grading" ("Field Report", "Latest", Neil Kale, November 2, 2026: "A few hours of expert examples teach a metagrader how the expert grades…")
- Section: "What's on the bookshelf" with filters "Format", "Author", "Sort: Latest" and 14 articles, including:
  - "Own Your Value Function: Introducing the RelayFlow Craft Platform" (The RelayFlow Craft Team, November 2, 2026)
  - "You Only Rollout Once" (Nikhil V. and Dian Ang Yap, November 2, 2026)
  - "Adam Smith Would Bet On Specialist AI" (Lucy Calcott, October 30, 2026)
- The other 11 of the 14 articles were not recorded — do not invent them; the replica lists the 3 verified articles + an honest note that the full list of 14 was not fully recorded.
- Newsletter form: see below.

### Get In Touch (/get-in-touch)

- Page title: "Get In Touch — RelayFlow Craft"
- Eyebrow: "Get In Touch"
- H1: "Drop Us A Message"
- Intro: "Whether you're working with models in production, or just trying to figure out if continual learning is right for you — we'd love to hear from you."
- Form (NOT filled/submitted during observation):
  - "I'm interested in" (required, placeholder "Using RelayFlow Craft in my company")
  - "Full Name" (required, placeholder "Jane Doe")
  - "Email" (required, placeholder "hello@relayflowcraft.example")
  - "Company" (required, placeholder "RelayFlow Craft")
  - "Leave us a message" (placeholder "What model are you running today? What are the bottlenecks?")
  - Button "Submit"
  - Note: "By submitting, you agree to our Privacy Policy."
- Contact details: Sales — hello@relayflowcraft.example; Press — hello@relayflowcraft.example; Careers — "See open roles ↗"
- Below the form: "Already in Motion" with logos Clay, Mercor, Harvey, Decagon, Rogo
- Newsletter form: see below.

### Site 404 page (for /pricing, /about, /blog, /contact)

- "404"
- H1: "Page not found"
- "The page you're looking for doesn't exist."
- Button: "Back to home"
- There is NO product pricing anywhere; the 1:1 replica must reproduce the 404, not invent plans/prices.
- Newsletter form: see below.

### Newsletter form (present on the 404, Field Notes, and Get In Touch pages — NOT on the homepage)

- Heading: "Field Notes Straight Into Your Inbox"
- Text: "Stay in touch with the team's latest research and writing."
- Field: "Email address" (required)
- Button: "Subscribe"

### Careers (redirect to relayflowcraft.example)

- Title: "RelayFlow Craft Jobs"
- "Open Positions (10)", all San Francisco, On-site
- Full time 8, Intern 2
- NO salaries shown
- Roles:
  - "Member of Business Staff"
  - "Founding Recruiter" (Member of Ops Staff)
  - "Founding Designer" (Member of Technical Staff)
  - "Member of Technical Staff - Design Eng"
  - "Member of Technical Staff - Generalist"
  - "Member of Technical Staff - Intern"
  - "Member of Technical Staff - ML Infra"
  - "Member of Technical Staff - Research"
  - "Member of Technical Staff - Research Intern"
  - "Product Engineer"
- Note: the original is on a separate Ashby domain (relayflowcraft.example), not relayflowcraft.example — the replica `careers.html` is a representation and says so honestly.

### Money figures (the only ones observed)

- "$500" — example inside the product UI ("Escalate billing disputes over $500")
- "$60M Series A + Seed" — funding, Team section
- NO product prices, plans, billing amounts, or salaries were observed anywhere.

## §8A — ANIMATION / MOVEMENT TABLE

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Marquee logo "Where leading AI keeps learning" (Mercor, Harvey, Rogo, NVIDIA) bergulir ke kiri dan melingkar | Otomatis | Urutan/posisi logo berubah antar screenshot ~10 detik; logo bergeser ke kiri dan melingkar | 44s linear infinite (marquee, --marquee-duration:44s inline HTML) | V |
| 2 | Nav dot kanan (scroll-spy) menyorot section aktif (Platform / Vision / Customers / Security / Team / Field Notes) | Scroll | Dot menyorot sesuai posisi scroll | tidak tercatat | V |
| 3 | Section terungkap saat scroll | Scroll | Section muncul saat masuk viewport saat halaman di-scroll | 1200ms ease-out-expo (reveal, delay 100ms per index, inline HTML) | V |
| 4 | Carousel testimoni — pergantian manual ("Show Clay's / Decagon's / Harvey's testimonial") | Klik | tidak tercatat — kontrol tidak diklik; apakah panel testimoni berganti tidak terverifikasi | tidak tercatat | B |
| 5 | Carousel Field Notes — "Previous field notes" / "Next field notes" | Klik | tidak tercatat — kontrol tidak diklik | tidak tercatat | B |
| 6 | Video Jensen Huang — autoplay | Load halaman | tidak tercatat — autoplay tidak terkonfirmasi; frame tidak berubah antar observasi | tidak tercatat | B |
| 7 | Video Jensen Huang — play saat tombol play / "Watch now" diklik | Klik | tidak tercatat — play tidak diklik | tidak tercatat | B |
| 8 | Tombol langkah Platform ("Bring your own agents" / "Train like a lab" / "Compare against the frontier" / "Deploy on demand") — ganti konten | Klik | tidak tercatat — tombol tidak diklik | tidak tercatat | B |
| 9 | "Watch it in action" / "See how it works" — membuka video | Klik | tidak tercatat — tombol tidak diklik; apakah membuka video tidak terverifikasi | tidak tercatat | B |
| 10 | Hover state (tombol, nav, kartu) | Hover | tidak tercatat — hover tidak diuji | 300ms cubic-bezier(.65,0,.35,1) (transition-tone, CSS) | B |
| 11 | Form Get In Touch — submit | Klik "Submit" | tidak tercatat — form tidak diisi/dikirim | tidak tercatat | B |
| 12 | Form newsletter — submit ("Subscribe") | Klik "Subscribe" | tidak tercatat — form tidak diisi/dikirim | tidak tercatat | B |
| 13 | Carousel testimoni — auto-advance | Otomatis | Tidak ada di situs — tetap di "Testimonial 1 of 3" selama beberapa menit; tidak ada auto-advance yang terlihat | tidak tercatat | X |
| 14 | Carousel Field Notes — gerakan otomatis | Otomatis | Tidak ada di situs — tidak menunjukkan gerakan otomatis | tidak tercatat | X |
| 15 | Ilustrasi hero (pena fountain / awan) — animasi | Otomatis | Tidak ada di situs — ilustrasi tidak berubah antar screenshot | tidak tercatat | X |
| 16 | Counter animasi statistik ("93.0%", "5×", "11min") | Scroll | Tidak ada di situs — statistik adalah teks statis | tidak tercatat | X |
| 17 | Loader / preloader | Load halaman | Tidak ada di situs — tidak ada loading screen, spinner, atau preloader yang teramati | tidak tercatat | X |
| 18 | Cookie banner | Load halaman | Tidak ada di situs — tidak ada cookie banner yang muncul di halaman mana pun yang teramati | tidak tercatat | X |

Documented: 3 movement(s). Not observed: 15 movements/elements.

Note on §8A: Row 1 (the marquee) is the only marquee in this batch whose movement was verified. The replica moves it with a CSS animation; its real duration is now measured from the terminal inspection of 27 Nov 2026: 44 seconds, linear, infinite (`--marquee-duration:44s` inline in the HTML) — row 1's Duration/Easing cell now holds this value. The build still uses the 30-second stand-in because the build was not rebuilt in this redo; this is noted honestly in the difference report.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://relayflowcraft.example — dicek terminal 27 Nov 2026, homepage 290.093 byte, CSS 3 file, total 182.855 karakter (`1--5dkw1zfrjn.css` 180.360 + `19rhlcx2srev9.css` 457 + `2bfx3o2azxtv_.css` 2.035).
- Font: Beltram (woff2 `BeltramTest_Regular-s.p.3f0fgixy9p343.woff2`, Medium, Bold, BoldItalic) + Inter + Fragment Mono.
- Warna token: hero wash #5a7dfc, ember #f0a074, glow blue #709cf0, background #fff, border #e5e5e5, teks #101214.
- Prompt box / elemen utama: tidak ada form/prompt box utama; H1 `type-hero-headline` (40px @md / 42px @lg) dengan reveal inline `transition-[opacity,translate] delay-[calc(var(--reveal-index,0)*100ms)] duration-1200 ease-out-expo`.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Marquee logo "Where leading AI keeps learning" | 44 detik | linear infinite | HTML inline `--marquee-duration:44s` (`animation:marquee var(--marquee-duration,24s) linear infinite`, CSS) |
  | Scroll-reveal (data-reveal, 101 kemunculan) | 1200ms | ease-out-expo, delay 100ms per index | inline HTML (`duration-1200 ease-out-expo`, `--ease-out-expo:cubic-bezier(.19,1,.22,1)`) |
  | Hover / tone (transition-tone) | 300ms | cubic-bezier(.65,0,.35,1) (warna .3s + delay .3s; background-color .9s) | CSS |
  | Iso-flow (diagram Vision, SVG stroke) | 0,7 detik | linear | CSS (`animation:.7s linear iso-flow`) |
  | Fade-up | 600ms | ease-out forwards | CSS (`--animate-fade-up:fade-up .6s ease-out forwards`) — terdefinisi tapi tidak dipakai di homepage |
  | Stage-timer | tidak tercatat (durasi inline tidak ada di homepage) | linear forwards | CSS (`--animate-stage-timer:stage-timer linear forwards`) — terdefinisi tapi tidak dipakai di homepage |
  | Default transition | 150ms | — | CSS (`--default-transition-duration:.15s`) |
  | Duration classes | 100–1200ms | — | CSS |
  | View-transition (page-in/page-out) | 1 detik | — | CSS (`animation-duration:1s` pada view-transition-old) |
- Layout & mobile: container `max-w-7xl` (1280px), px-5 HP / md:px-10 / lg:px-14; hero `w-[min(100%,80rem)]` (1280px); H1 40px @md / 42px @lg; grid 1 kolom HP / md:3 / md:4 / lg:2; breakpoint 810 / 1200 / 1360 / 1920; radius tersering 3px / 10px / 32px; `prefers-reduced-motion: reduce` ada (8 aturan).
- Yang BELUM TERAMATI: durasi carousel testimoni dan Field Notes (termasuk auto-advance), video Jensen Huang (play/autoplay), tombol langkah Platform, dan submit form (tidak ada nilai spesifik di CSS/HTML yang diunduh).
## Flows

- Get In Touch: choose "I'm interested in" → fill Full Name → Email → Company → "Leave us a message" → "Submit" (form not filled/submitted during observation; post-submit behaviour unverified)
- Newsletter: fill "Email address" → "Subscribe" (not filled/submitted; post-submit behaviour unverified)
- Careers: /careers redirects to relayflowcraft.example → list of 10 roles (individual role pages not opened)
- No cart/checkout (not a shop); no sign-in attempted
- "Log in", "Sign up", "Book a demo", "See how it works", "Watch it in action", "Watch now", "View on X" — destinations not clicked/verified

## Responsive

- Desktop only observed (screenshots 1919×998)
- Mobile/tablet layout unverified — do not guess
- Header behaviour on scroll not recorded separately

## What does NOT exist

- No pricing page (/pricing = site 404)
- No /about page (/about = site 404)
- No Blog page (/blog = site 404)
- No standalone Contact page (/contact = site 404)
- No product prices, plans, billing toggle, free plan/trial anywhere
- No loader/preloader
- No cookie banner, pop-up, or modal appeared
- No newsletter form in the homepage footer (only on the 404, Field Notes, and Get In Touch pages)
- No email/phone in the homepage footer
- No auto-advancing carousel, animated counter, or hero illustration animation
- No salaries in the Ashby jobs list
- No video element other than the Jensen Huang video in the Customers section (replicated as a labelled panel, not a video element)

## What is still uncertain

- The Jensen Huang quote and the three testimonials were truncated by the browser text extraction ("…" marks the tool's truncation, not site text) — continuations not invented
- The "Group Size 1" card was truncated ("instead of freezing at…") — continuation not recorded
- Descriptions of the "Train like a lab" and "Compare against the frontier" step buttons not recorded
- 11 of the 14 Field Notes articles were not recorded by title (only 3 verified + the featured article)
- Destinations of "Log in", "Sign up", "Book a demo", "See how it works", "Watch it in action", "Watch now", "View on X" (not clicked)
- Docs contents (relayflowcraft.example) — not opened
- Privacy Policy, Terms of Use, LinkedIn/X pages, individual job pages (and any salaries inside them), individual Field Notes articles
- Testimonial / Field Notes carousel controls, Vision diagram interaction ("PRODUCT" / "YOUR WEIGHTS" groups), newsletter or contact form submission, hover states
- Marquee logo duration (only the ~10-second interval between screenshots was recorded)
- Jensen Huang video duration, controls, and sound (play not clicked)
- Cookie behaviour on repeat visits; any prices behind sign-up or demo

## Build rules (hard rules)

- COPY TEXT VERBATIM. Do not paraphrase, summarise, or change capitalisation or punctuation.
- DO NOT FIX original typos/spelling. Do not change numbers, prices, or dates.
- DO NOT ADD anything: no extra section, page, text, button, form, cookie pop-up, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration not in the specification.
- DO NOT CHANGE the interaction model. If the original shows all rows at once, do not make an accordion. If the original is scroll-pinned, do not make a clickable carousel.
- DO NOT CHANGE the page architecture. Multi-page stays multi-page.
- DO NOT MOVE elements. A date that belongs to a section stays in that section, not in the footer.
- DO NOT CHANGE font weight. If the original is medium, do not make it extra-bold.
- DO NOT FREEZE transient animations. Scramble/glitch text must end as readable normal text.
- If a detail is uncertain, pick the version closest to the original, DO NOT INVENT, and write it under "What is still uncertain".
- No preview images are generated. The Jensen Huang video is a labelled panel, NOT a video element. No standalone "USD" word appears in the build.
