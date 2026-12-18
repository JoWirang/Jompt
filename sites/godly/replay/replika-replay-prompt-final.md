# Final Replica Prompt — PulseGrid Prime (#101)

- **URL:** https://pulsegridprime.example
- **SITE TYPE:** SaaS / Dev tool (autonomous QA testing) — company profile + multi-page site
- **Observation date:** Thursday 26 Nov 2026, 10:56–11:06 +03 (07:56–08:06 UTC; live visual observation by Agot; desktop, viewport 1919×998; no sign-in, purchase, or form filling/submission; no cookie/consent button clicked — none appeared)
- **Note:** hex values are visual estimates.
- **Source:** batch 21 visual inspection report (`inspeksi-visual-batch21-2026-11-26.md`), PulseGrid Prime section. The only source of facts.

## Role

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends. Rebuild the website below so it is EXACTLY 1:1 with the original — appearance, text, numbers, colors, layout, components, animations, and behavior — without adding, changing, or "improving" anything.

## Rules

- COPY TEXT VERBATIM. Do not paraphrase, summarize, change capitalization, or change punctuation. Text that is all capitals in the original stays all capitals.
- DO NOT FIX ORIGINAL TYPOS OR SPELLING.
- DO NOT CHANGE NUMBERS, PRICES, OR DATES. "$20" stays "$20". "$1,000+" stays "$1,000+".
- DO NOT ADD ANYTHING: no extra sections, pages, text, buttons, forms, popups, cookie banners, newsletters, badges, eyebrow labels, marquees/tickers, arrow icons, or other decoration not in the specification.
- DO NOT CHANGE THE INTERACTION MODEL. If the original shows all rows at once, do not make an accordion. If the original is a toggle, keep the toggle.
- DO NOT CHANGE THE PAGE ARCHITECTURE. A multi-page site stays multi-page.
- DO NOT MOVE ELEMENTS. A date that belongs to one section stays in that section, not in the footer.
- DO NOT CHANGE FONT WEIGHT.
- DO NOT FREEZE TRANSIENT ANIMATIONS. Scramble/glitch text must end as readable normal text.
- If a detail is uncertain, pick the version closest to the original, DO NOT INVENT, and write it in the "NOT YET CERTAIN" section.
- Build ONLY from this specification. Do not open the original site again to add things beyond the specification.

## 1. IDENTITY

- **Site name:** PulseGrid Prime (PulseGrid Prime QA)
- **URL:** https://pulsegridprime.example
- **Homepage page title:** "PulseGrid Prime QA – Autonomous app testing for fast-moving teams"
- **Site type:** SaaS / Dev tool (autonomous QA testing) — company profile + multi-page site
- **Observation date:** 26 Nov 2026
- **Theme:** light/clean with pink/purple gradient glow accents (glow behind the footer and CTA areas; a radial pink line burst behind the Web Application Testing hero; a dark starfield on the 404 page).

## 2. SITEMAP

This is a MULTI-PAGE site. The main page is the homepage (https://pulsegridprime.example).

| Page | URL | Reached from |
|---|---|---|
| Homepage | / | — |
| Pricing | /pricing | Header "Pricing", footer "Pricing" |
| About | /about | Header "About", footer "About" |
| Blog | /blog | Header "Blog", footer "Blog" |
| Contact | /contact | Footer "Contact" |
| How It Works | /how-it-works | Header "How It Works" |
| Compare | /compare | Footer "Compare" |
| Bug Gallery | /bugs | Footer "Bug Gallery" |
| Web Application Testing | /web-application-testing | Footer "Use cases" |
| Page Not Found (404) | /careers (404), /bug-gallery (404) | — (no "Careers" link in the header/footer; the footer "Bug Gallery" link points to /bugs, not /bug-gallery) |

- /careers returns the site 404 (page title "Not found 404", H1 "Page Not Found"). /bug-gallery also returns a 404.
- The 5 other Use cases pages in the footer (Continuous testing, Automated QA testing, Software factories, Agencies & Dev Shops, App Builder Platforms) were not opened — their content is not recorded.
- The 12 individual sub-Compare pages were not opened — their content is not recorded.
- The Security, Status, Privacy Policy, and Terms of Use pages were not opened — their content is not recorded.
- Anything behind Sign In was not observed.

## 3. COLOR PALETTE

- Main background: light/white (visual estimate #FFFFFF).
- Main text: dark/black (visual estimate #111111).
- Secondary text: dark gray (visual estimate #555555).
- Lines/dividers: light gray (visual estimate #E5E5E5).
- Accent: pink/purple gradient (visual estimates pink #FF5CA8 and purple #8B5CF6) — used for the glow behind the footer and CTA areas, and the radial pink line burst behind the Web Application Testing hero.
- 404 page: dark background with a starfield (visual estimate #0A0A14).
- All hex values are visual estimates, not values from the stylesheet.

## 4. TYPOGRAPHY

- Display/headings: grotesque sans-serif, bold, large; H1 left-aligned in the homepage hero.
- Body: sans-serif, regular, medium size.
- Labels/eyebrows: all capitals, small size, e.g. "BUG GALLERY", "THE PROBLEM", "HOW PulseGrid Prime QA WORKS", "HOW IT FITS YOUR WORKFLOW", "SETUP", "WHAT YOU GET", "WHAT GETS TESTED", "OPTIONAL SECURITY SCAN", "WHERE WE STARTED", "WHERE WE'RE GOING".
- Font weight: not measured exactly — record what was observed (bold for headings, regular for body).

## 5. GENERAL LAYOUT

- Container layout with a maximum width (visual estimate ~1200 px), side padding.
- One-row header: logo on the left, menu in the center, "Sign In" and "Try PulseGrid Prime QA" buttons on the right.
- Top banner on every page, above the header.
- Sections stacked top to bottom with generous spacing between sections.
- Multi-column footer with a divider line above it.
- Corner radius: small–medium on buttons and cards (visual estimate).
- Responsive: only desktop was observed (viewport 1919×998).

## 6. SECTION ORDER PER PAGE

### Homepage (/)
1. Top banner (every page)
2. Header/navigation
3. Hero
4. How it works — 4 steps
5. Bug Gallery — 6 bug cards + link "More bugs (20)" + 7 FAQ questions (titles only)
6. The Problem
7. How PulseGrid Prime QA Works — "Explore", "Test & Record", "Investigate & Report" + 3 FAQs
8. How It Fits Your Workflow — 6 items
9. Testimonials — 3 quotes
10. Setup — 3 steps
11. Frequently asked questions — 9 questions (titles only)
12. CTA — "Test it on your own repo"
13. Footer

### Pricing (/pricing)
1. Top banner
2. Header/navigation
3. Pricing hero (H1 "Simple pricing. Based on usage.")
4. Monthly / Annual toggle
5. Plan cards (Free, Starter, Pro, Private Cloud, On-Prem)
6. Link "Calculate your team's ROI →"
7. Testimonials (2 quotes)
8. FAQ — 8 questions (the first one open by default)
9. Footer

### About (/about)
1. Top banner
2. Header/navigation
3. Hero (H1 "We make the invisible visible.")
4. Where We Started
5. Where We're Going
6. How we work — 3 values
7. The team — 8 people
8. The code behind our code / Embedded values
9. CTA "Test your app for free." + "Your app URL" field + "Test my app for free" button
10. Footer

### Blog (/blog)
1. Top banner
2. Header/navigation
3. Hero (H1 "Engineering stories, shipped.")
4. Search + category filters
5. Post list — 12 posts on the first screen
6. Button "Load more (157 remaining)"
7. Footer

### Contact (/contact)
1. Top banner
2. Header/navigation
3. Hero (H1 "Contact us")
4. Contact form
5. Footer

### How It Works (/how-it-works)
1. Top banner
2. Header/navigation
3. Hero (H1 "PulseGrid Prime QA acts like a swarm of seasoned app testers.")
4. 6 steps (01–06)
5. CTA + "Your app URL" field + "Test my app for free"
6. Footer

### Compare (/compare)
1. Top banner
2. Header/navigation
3. Hero (H1 "How PulseGrid Prime QA compares")
4. Works alongside PulseGrid Prime QA / Works as an alternative to PulseGrid Prime QA — comparison cards
5. Side-by-side table
6. Footer

### Bug Gallery (/bugs)
1. Top banner
2. Header/navigation
3. Hero (H1 "The bugs only a time-travel debugger catches.")
4. Category filters
5. Bug list (20 total)
6. Footer

### Web Application Testing (/web-application-testing)
1. Top banner
2. Header/navigation
3. Hero (H1 "A web application testing service that needs only a URL")
4. What You Get
5. What Gets Tested
6. From URL to bug report in six steps
7. Optional Security Scan
8. FAQ
9. CTA "Test your web app today"
10. Footer

### Page Not Found (404)
1. Top banner
2. Header/navigation
3. 404 content (H1 "Page Not Found", button "Go Back Home")
4. Footer

## 7. PER SECTION

### 7.1 Top banner (every page)

- Verbatim text: "NEW Turn user frustration into verified fixes with Self-healing Mode. Learn more"
- The destination of the "Self-healing Mode — Learn more" banner is not recorded (not clicked).

### 7.2 Header / navigation (every page)

- Logo: "PulseGrid Prime" (left).
- Menu: "Home", "How It Works", "Pricing", "About", "Blog" (in that order).
- Right: "Sign In"; button "Try PulseGrid Prime QA".
- No dropdown was observed in the header.

### 7.3 Homepage — Hero

- H1: "Autonomous QA for teams shipping faster than ever before."
- Subtext (summary): PulseGrid Prime QA autonomously explores every new build, reproduces failures, and sends evidence to fix them before users find the bugs.
- Buttons: "Test PulseGrid Prime QA on my app" and "Copy prompt".
- Notes: "No credit card. No existing test suite required." and "Want your coding agent to do it?"

### 7.4 Homepage — How it works (4 steps)

- 4 steps: "Explores", "Tests", "Records", "Reports".
- 4 video elements in the How-it-works tab area (titles/durations not recorded; none played).

### 7.5 Homepage — Bug Gallery

- Eyebrow + heading: "BUG GALLERY — Real bugs PulseGrid Prime QA found, with the evidence."
- 6 bug cards shown.
- Link: "More bugs (20)".
- Example bug: "The button says Pay $117.00", checkout image "Total $130.00".
- Followed by 7 FAQ questions (titles only, answers not opened — not recorded).
- 6 bug gallery images failed to load in the live view (broken/empty image areas).

### 7.6 Homepage — The Problem

- Eyebrow + heading: "THE PROBLEM — Your team ships more pull requests than anyone can review."
- Content (summary): agents write most of the code, static analysis passes it without running the app, the happy path looks fine, users report a broken checkout three days later, reproducing it takes an afternoon, fixing it takes twenty minutes.

### 7.7 Homepage — How PulseGrid Prime QA Works

- Eyebrow + heading: "HOW PulseGrid Prime QA WORKS — An agentic testing harness that works like a swarm of QA testers".
- 3 steps: "Explore", "Test & Record", "Investigate & Report".
- 1 video element in this section (title/duration not recorded; not played).
- Plus 3 FAQ questions (titles only, answers not recorded).

### 7.8 Homepage — How It Fits Your Workflow

- Eyebrow + heading: "HOW IT FITS YOUR WORKFLOW — It runs where your team already works".
- 6 items: "Connect a repo, then forget it", "Set your testing schedule", "Test across every environment", "Every pull request gets checked", "Bugs land in your tracker", "Everyone on the team can read it".

### 7.9 Homepage — Testimonials

- 3 quotes. One quote recorded verbatim: "Love the tooling! Our QA workflows and bug discovery has become 10X faster." — Harshil Tomar, @Hartdrawss.
- Two other names recorded: Peter Mick; Kaitee — their quote contents are not recorded.

### 7.10 Homepage — Setup

- Eyebrow + heading: "SETUP — Connect a GitHub repo in 5 minutes or less".
- 3 steps (step contents not recorded in detail).
- 1 video element in this section (title/duration not recorded; not played).

### 7.11 Homepage — Frequently asked questions

- Heading: "Frequently asked questions".
- 9 questions (titles only, answers not opened — not recorded).

### 7.12 Homepage — CTA

- Heading: "Test it on your own repo".
- Button: "Test PulseGrid Prime QA on my app".
- Note: "No credit card. No existing test suite required."
- Text: "Running PulseGrid Prime QA across a lot of projects? Talk to us or see plans."

### 7.13 Footer (every page)

- Navigation column: "Home, Pricing, Compare, Bug Gallery, About, Blog, Contact".
- "Use cases: Web application testing, Continuous testing, Automated QA testing, Software factories, Agencies & Dev Shops, App Builder Platforms".
- Social: "Discord, GitHub, X, YouTube, LinkedIn".
- Badges: "FEATURED ON Product Hunt 418" and "FEATURED ON THERE'S AN AI FOR THAT".
- "Copyright 2026 © pulsegridprime.example".
- "Security, Status, Privacy Policy, Terms of Use".
- No email address, phone number, or postal address is shown in the footer — not recorded.
- Pink/purple gradient glow behind the footer area.

### 7.14 Pricing — Hero and toggle

- Page title: "PulseGrid Prime QA Pricing: Start Free with 25 Credits".
- H1: "Simple pricing. Based on usage."
- Subtext: "Start free with 25 credits a month. Upgrade when you need more."
- Toggle: "Monthly" / "Annual Save 15%" — the page loads in the Annual view; Monthly was clicked once to verify the monthly prices.
- Link: "Calculate your team's ROI →" (the ROI calculator was not opened — not recorded).

### 7.15 Pricing — Plan cards

- Monthly (billed monthly):
  - Free — "$0", "always free", "25 credits a month, no time limit, no credit card required."
  - Starter — "$20", "per month · billed monthly", "50 credits a month"
  - Pro — "$200", "per month · billed monthly", "500 credits a month", "MOST POPULAR"
  - Private Cloud — "$1,000+", "per month · starting price"
  - On-Prem — "$5,000+", "per month · starting price"
- Annual:
  - Starter — "$17", "per month · billed annually"
  - Pro — "$170", "per month · billed annually"
  - Free, Private Cloud, and On-Prem prices do not change in the annual view.
- No currency code is written on the site; only "$" as above.
- A detailed per-plan feature comparison matrix was not observed on this page — not recorded.

### 7.16 Pricing — Testimonials and FAQ

- Testimonials: "Next.js 13.4 wouldn't have been possible without PulseGrid Prime." — Tim Neutkins, Co-author of Next.js, Vercel; "pulsegridprime.example is galaxy brain tooling. Real gamechanger." — Dan Abramov, React Maintainer.
- FAQ (8 questions): "What's the difference between the plans?", "Can I upgrade or downgrade at any time?", "What counts as a credit?", "What happens if I hit my credit limit?", "How is this different from Datadog, Sentry, or LogRocket?", "Does the Security Scan cost extra credits?", "Can I schedule PulseGrid Prime QA to run on a set cadence?", "Does PulseGrid Prime QA work with my existing tooling?" — the first one is open by default; the others were not opened, so their answers are not recorded.
- FAQ/ROI: "Starter ($20/mo)", "Pro ($200/mo)", ROI estimate "$2,600 a month".

### 7.17 About

- Title: "About PulseGrid Prime — Making Software Visible".
- H1: "We make the invisible visible."
- Subtext (summary): PulseGrid Prime started from the belief that if you cannot see what software does, you cannot fix it.
- Section "WHERE WE STARTED" (the founder spent a decade at Mozilla working on Firefox; PulseGrid Prime records exactly what software does).
- Section "WHERE WE'RE GOING" (PulseGrid Prime QA autonomously explores, records, and surfaces real bugs).
- "How we work" — "Clarity over cleverness", "Long-term over fast", "Open over closed".
- "The team" — 8 people: Brian Hackett (CEO), Mark Erikson (Software Engineer), Dominik Seifert (Software Engineer), Thomas Daly (Head of Product), Strider Wilson (Software Engineer), Michael Ward (Dev Ops), Brett Lamy (Software Engineer), Mateusz Burzyński (Software Engineer).
- "The code behind our code" and "Embedded values" with a "Learn more" link.
- CTA "Test your app for free." with a "Your app URL" field and a "Test my app for free" button (not filled in).
- A YouTube iframe ("YouTube video player") shown as a black rectangle, not played.

### 7.18 Blog

- Title: "PulseGrid Prime Blog: Debugging, Testing and Changelog".
- H1: "Engineering stories, shipped."
- Subtext: "Product updates, case studies, and debugging insights from the PulseGrid Prime team."
- Search box "Search posts…", filters "All, Case studies, Changelog, Company, Tech", link "Browse the full archive".
- 12 posts visible on the first screen, including:
  - "PulseGrid Prime Time Travelogue: Revisiting Nadia's Next.js bugs, with server recording" — Mark Erikson, "November 16, 2026"
  - "PulseGrid Prime Node 26" — "November 15, 2026"
  - "Full Stack Debugging" — "November 10, 2026"
  - "An end to buggy web apps" — "November 3, 2026"
  - "Customer profile: Andres Zubillaga, Audos, on supporting a million donkeycorns" — "October 30, 2026"
  - 7 other posts on the first screen — titles not recorded.
- Button: "Load more (157 remaining)" — not clicked.

### 7.19 Contact

- Title: "Contact PulseGrid Prime: Talk to the Team".
- H1: "Contact us".
- Text: "We'd love to hear from you. Reach out with the form, say hi on Discord, or browse our documentation."
- Form (not filled in or submitted): "Name" (required, placeholder "Your name"), "Email" (required, "hello@pulsegridprime.example"), "Company (optional)" ("Acme Inc."), "Message" (required, "How can we help?"), button "Send message".
- No email address is shown directly on the page — not recorded.

### 7.20 How It Works

- Title: "How PulseGrid Prime QA Works: From URL to Bug Report".
- H1: "PulseGrid Prime QA acts like a swarm of seasoned app testers."
- Six steps:
  - "01 Start — Drop in a URL. PulseGrid Prime QA takes it from there."
  - "02 Exploration — It discovers the user journeys"
  - "03 Testing — It tests your app thoroughly"
  - "04 Analysis — It analyzes the failed tests" (bug types listed: "Deep runtime bugs", "UI glitches", "Accessibility failures", "Performance problems", "Security vulnerabilities")
  - "05 Bug Reports — It writes detailed bug reports"
  - "06 The Loop — Fix. Ship. Verify."
- 6 videos on this page, e.g. "A URL being typed into PulseGrid Prime QA to kick off a test run", "Parallel agent sessions running user journeys…", "An agent scrubbing a PulseGrid Prime Recording timeline…" (not played; durations not recorded).
- CTA with a "Your app URL" field and "Test my app for free".

### 7.21 Compare

- Title: "PulseGrid Prime QA Alternatives & Comparisons".
- H1: "How PulseGrid Prime QA compares".
- Text: "12 comparisons · Last verified November 3, 2026 · Jump to the side-by-side table".
- Sections "Works alongside PulseGrid Prime QA" and "Works as an alternative to PulseGrid Prime QA".
- Cards: "PulseGrid Prime QA vs QA Wolf", "PulseGrid Prime QA vs Meticulous", "PulseGrid Prime QA vs BrowserStack", "PulseGrid Prime QA vs Sauce Labs", "PulseGrid Prime QA vs Playwright", "PulseGrid Prime QA vs Qodo", "PulseGrid Prime QA vs Datadog", "PulseGrid Prime QA vs Sentry", "PulseGrid Prime QA vs LogRocket", "PulseGrid Prime QA vs Momentic", "PulseGrid Prime QA vs Ranger", "PulseGrid Prime QA vs Tester Army", "PulseGrid Prime QA vs PostHog".
- Side-by-side table (PulseGrid Prime QA vs Playwright vs QA Wolf vs Momentic vs Ranger vs Tester Army vs Meticulous vs BrowserStack vs Sauce Labs vs Qodo vs Datadog vs Sentry vs LogRocket vs PostHog).
- Competitor prices in the table: Momentic "$125/mo"; Ranger "$50/user/mo"; Tester Army "$99/mo" (250 runs), "$299/mo" (1,000 runs); PostHog "$15 per self-driving PR"; QA Wolf "1¢ per AI credit", "15¢ per runner minute"; BrowserStack Automate "from $59/mo"; Sauce Labs Live "from $39/mo"; Qodo Pro Team "from $30". PulseGrid Prime QA "$20/mo", "$200/mo".
- The 12 individual sub-Compare pages were not opened — their content is not recorded.

### 7.22 Bug Gallery (/bugs)

- Title: "Bug gallery: real bugs found by PulseGrid Prime QA".
- H1: "The bugs only a time-travel debugger catches."
- Filters: "All 20", "Races & ordering 4", "Hidden state corruption 8", "Sub-second glitches 2", "Swallowed failures 2", "Render & network forensics 4".
- Examples: "Checkout charges the pre-discount total after a promo code" (High, Hidden state corruption), "Search shows results for the previous keystroke" (Medium), "Users with 9 notes are told they have none for 760ms".
- 3 bug gallery images failed to load in the live view on /bugs.
- The correct URL is /bugs (the footer link points to /bugs; /bug-gallery = 404).

### 7.23 Web Application Testing

- Title: "Web Application Testing Service — Paste a URL | PulseGrid Prime QA".
- H1: "A web application testing service that needs only a URL".
- Buttons: "Start free" and "How it works".
- Section "WHAT YOU GET — Bug reports your coding agent deserves" ("Video recording", "Annotated screenshots", "Root cause analysis", "Suggested fix").
- Section "WHAT GETS TESTED — Functional, UI, accessibility, and performance in one pass".
- 6 steps "From URL to bug report in six steps" (step contents not recorded in detail).
- Section "OPTIONAL SECURITY SCAN — Add a security pass to the same run".
- FAQ (titles and answers not recorded in detail; one answer was open on the page — its content is not recorded).
- CTA: "Test your web app today".
- 1 video: "PulseGrid Prime QA bug report walkthrough showing root cause, suggested fix, and recording" (not played; duration not recorded).
- Text: "Free includes 25 credits a month, and an average app uses about" (sentence cut off in the visible text; no price).
- A radial pink line burst behind the hero.
- The 5 other Use cases pages were not opened — not recorded.

### 7.24 Page Not Found (404)

- Page title: "Not found 404".
- H1: "Page Not Found".
- Text: "The page you are looking for doesn't exist or has been moved."
- Button: "Go Back Home".
- Dark starfield in the page background.
- No "Careers" link in the header or footer.

## 8. COMPONENTS & INTERACTIONS

- Pricing toggle "Monthly" / "Annual Save 15%": clicking switches Starter "$20" ↔ "$17" and Pro "$200" ↔ "$170"; Free, Private Cloud, On-Prem do not change. The page loads in the Annual view.
- Pricing FAQ: accordion; the first question is open by default; the other questions were not opened during observation.
- Homepage FAQs (7 + 9 questions) and the "How PulseGrid Prime QA Works" FAQ (3 questions): only the titles are recorded; open/close behavior was not tested.
- Bug Gallery filters ("All 20", "Races & ordering 4", etc.): shown; filter behavior was not tested.
- Blog filters ("All, Case studies, Changelog, Company, Tech") and the "Search posts…" search box: shown; behavior was not tested.
- Button "Load more (157 remaining)" on the Blog: shown; not clicked.
- Button "Copy prompt" in the homepage hero: shown; behavior was not tested.
- "Your app URL" field + "Test my app for free" button (About, How It Works, homepage CTA): not filled in.
- Contact form: not filled in or submitted.
- Video elements: homepage 6 (4 in the How-it-works tab area, 1 in "How PulseGrid Prime QA Works", 1 in Setup); How It Works 6; Web Application Testing 1; About: a black YouTube iframe, not played. No play button was visible, and no duration or autoplay status could be verified — all not recorded.
- NO loader. NO cookie banner, pop-up, or modal on the 10 pages opened.
- NO marquee, rotating words, animated counter, or scroll-triggered effect verified as moving.
- The homepage testimonial area and the How-it-works video tabs imply moving/carousel content, but were not verified as moving — not recorded.

### §8A: Animasi / gerakan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Glow gradien pink/ungu di belakang area footer dan CTA | Load halaman | Glow gradien pink/ungu terlihat di belakang footer dan CTA | 2.5s ease-in-out infinite (glowPulse, glow tombol CTA) | V |
| 2 | Semburan garis radial pink di belakang hero Web Application Testing | Load halaman | Semburan garis radial pink terlihat di belakang hero | tidak tercatat | V |
| 3 | Starfield gelap di halaman 404 | Load halaman | Latar gelap berbintang terlihat di halaman 404 | tidak tercatat | V |
| 4 | Toggle Pricing "Monthly" / "Annual Save 15%" mengganti harga | Klik toggle | Harga Starter berubah "$20" ↔ "$17" dan Pro "$200" ↔ "$170"; Free, Private Cloud, On-Prem tidak berubah | tidak tercatat | V |
| 5 | FAQ Pricing: pertanyaan pertama terbuka secara default | Load halaman | Jawaban pertama terbuka saat halaman dimuat | tidak tercatat | V |
| 6 | Elemen video di homepage (6: 4 di tab How-it-works, 1 di "How PulseGrid Prime QA Works", 1 di Setup) | Load halaman | Elemen video tercantum di struktur halaman; tidak ada yang diputar, judul/durasi tidak tercatat | tidak tercatat | V |
| 7 | Elemen video di How It Works (6 video) | Load halaman | 6 video tercantum di struktur halaman, mis. "A URL being typed into PulseGrid Prime QA to kick off a test run"; tidak ada yang diputar | tidak tercatat | V |
| 8 | Video di Web Application Testing (1 video) | Load halaman | Video "PulseGrid Prime QA bug report walkthrough showing root cause, suggested fix, and recording" tercantum; tidak diputar | tidak tercatat | V |
| 9 | Iframe YouTube di About ditampilkan sebagai persegi hitam | Load halaman | Iframe "YouTube video player" tampil sebagai persegi hitam, tidak diputar | tidak tercatat | V |
| 10 | Filter Bug Gallery dan filter Blog ditampilkan | Load halaman | Chip filter "All 20", "Races & ordering 4", dst. dan "All, Case studies, Changelog, Company, Tech" terlihat di halaman | tidak tercatat | V |
| 11 | Testimonial homepage bergerak / carousel | Otomatis / klik | Area testimonial menyiratkan konten bergerak/carousel, tapi tidak terverifikasi bergerak selama observasi | tidak tercatat | B |
| 12 | Tab video How-it-works berganti konten | Klik tab | Tab video menyiratkan konten bergerak, tapi pergantian tab tidak diuji dan tidak terverifikasi bergerak | tidak tercatat | B |
| 13 | Accordion FAQ homepage (7 + 3 + 9 pertanyaan) membuka/menutup | Klik pertanyaan | Hanya judul yang tercatat; jawaban dan perilaku buka/tutup tidak diuji | tidak tercatat | B |
| 14 | Accordion FAQ Pricing selain pertanyaan pertama (7 pertanyaan) | Klik pertanyaan | Tidak dibuka saat observasi; jawaban tidak tercatat | tidak tercatat | B |
| 15 | Tombol "Copy prompt" di hero homepage | Klik tombol | Tombol terlihat; perilaku salin tidak diuji | tidak tercatat | B |
| 16 | Pencarian dan filter Blog ("Search posts…", filter kategori) | Ketik / klik filter | Kotak pencarian dan filter terlihat; perilaku pencarian/filter tidak diuji | tidak tercatat | B |
| 17 | Filter Bug Gallery mengubah daftar bug | Klik filter | Chip filter terlihat; hasil filter tidak diuji | tidak tercatat | B |
| 18 | Tombol "Load more (157 remaining)" di Blog | Klik tombol | Tombol terlihat; tidak diklik, perilaku tidak tercatat | tidak tercatat | B |
| 19 | Efek hover pada kartu, tombol, dan link | Hover | Tidak diuji secara sistematis saat observasi | 150ms (transition border-color/box-shadow .15s, CSS) | B |
| 20 | Animasi scroll-triggered | Scroll | Tidak ada animasi scroll-triggered yang terverifikasi bergerak selama observasi | tidak tercatat | B |
| 21 | Loader / preloader | Load halaman | Tidak ada layar loading, spinner, atau progress bar yang teramati di 10 halaman yang dibuka | tidak tercatat | X |
| 22 | Cookie banner / pop-up / modal | Load halaman | Tidak ada cookie banner, pop-up, atau modal yang muncul di 10 halaman yang dibuka | tidak tercatat | X |
| 23 | Marquee | Otomatis / scroll | Tidak ada marquee yang teramati | tidak tercatat | X |
| 24 | Counter animasi | Scroll / load halaman | Tidak ada counter animasi yang teramati | tidak tercatat | X |
| 25 | Headline kata berputar | Otomatis | Tidak ada headline kata berputar yang teramati | tidak tercatat | X |
| 26 | Video autoplay / tombol play / durasi video | Load halaman / klik play | Tidak ada tombol play, autoplay, atau durasi video yang terverifikasi; tidak ada video yang diputar | tidak tercatat | X |

Documented: 10 movement(s). Not observed: 16 movements/elements.

## 9. FLOWS

- **Site navigation:** header/footer → Homepage / Pricing / About / Blog / Contact / How It Works / Compare / Bug Gallery (/bugs) / Web Application Testing / 404.
- **Pricing toggle:** page loads Annual → click "Monthly" → Starter "$20", Pro "$200" (per month · billed monthly). Click "Annual" again → Starter "$17", Pro "$170" (per month · billed annually).
- **Pricing FAQ:** first question open by default; clicking another question opens its answer (not tested).
- **Contact form:** "Name" (required) → "Email" (required) → "Company (optional)" → "Message" (required) → "Send message" button. Not filled in or submitted — the replica form does not send anywhere.
- **"Test my app for free" flow:** "Your app URL" field → "Test my app for free" button (not filled in; the flow behind it was not observed).
- **Blog:** type in "Search posts…" / click a category filter / click "Load more (157 remaining)" (not tested).
- **Bug Gallery:** click a filter chip (not tested).

## 10. RESPONSIVE

- Only desktop was observed (viewport 1919×998).
- Mobile/tablet layout is not verified — write "not recorded", do not guess.
- The replica uses a basic responsive layout (columns stacking on narrow screens) as a build choice.

## 11. WHAT DOES NOT EXIST

- NO loader/preloader.
- NO cookie banner, pop-up, or modal on the 10 pages opened.
- NO /careers page (404) and NO "Careers" link in the header/footer.
- NO /bug-gallery page (404); the correct Bug Gallery URL is /bugs.
- NO email address, phone number, or postal address in the footer.
- NO marquee, animated counter, rotating headline words, or verified scroll-triggered animation.
- NO video played, no play button, autoplay, or verified video duration.
- NO detailed per-plan feature matrix in Pricing.
- NO currency code written on the site; only "$".

## 12. NOT YET CERTAIN

- Mobile/tablet layout.
- Anything behind Sign In; the "Try PulseGrid Prime QA" / "Start free" / "Test my app for free" flows and the GitHub connection.
- FAQ answers other than the one Pricing answer open by default and one open answer on Web Application Testing.
- Individual bug report pages, individual blog posts, and "Load more (157 remaining)".
- The 12 individual sub-Compare pages.
- The 5 unopened Use cases pages (Continuous testing, Automated QA testing, Software factories, Agencies & Dev Shops, App Builder Platforms).
- The Security, Status, Privacy Policy, and Terms of Use pages.
- The Discord/GitHub/X/YouTube/LinkedIn destinations; the ROI calculator; the "Self-healing Mode — Learn more" banner destination; the "Copy prompt" behavior.
- The detailed per-plan feature list in Pricing.
- Video playback, durations, and autoplay; any loader duration.
- 7 other blog post titles on the first screen; the contents of the 2 homepage testimonial quotes other than Harshil Tomar's; the contents of the 3 Setup steps; the contents of the 6 Web Application Testing steps.
- The homepage FAQ titles (7 + 3 + 9) and the Web Application Testing FAQ.
- Exact H1 tag semantics where the page text does not label the heading level.
- Exact color hex values (all hex values in §3 are visual estimates).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://pulsegridprime.example — dicek terminal 27 Nov 2026, homepage 185.154 byte, CSS 3 file, total 109.194 karakter (05bkwcq79ev3-.css 4.083; 0zv0jid9wvmpq.css 12.901; 44e8p_087rg1c.css 92.210).
- Font: Inter (body, --font-inter) + Lexend (heading/display, --font-lexend). File woff2 preload: 83afe278b6a6bb3c-s.p.45535valc9rzk.woff2 dan ca31d6821328a4e9-s.p.2h1t2m6r9t_36.woff2 (pemetaan file-ke-font tidak tercatat di HTML mentah).
- Warna token: --background #fff; --foreground #0b0b0f; --primary #0a84ff; --muted #f2f2f7; aksen pink #f02d5e; teks gray-900 #111827; border #e5e7eb.
- Prompt box / elemen utama: tidak ada form prompt box di homepage; elemen utama hero: H1 class "font-display text-balance text-4xl font-bold leading-[1.1] tracking-tight text-gray-900 sm:text-5xl md:text-6xl"; tidak ada inline style transition di HTML homepage.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  | Sub-teks hero (fadeInUp) | 0.9s | ease-out | .animate-fadeInUp di 44e8p_087rg1c.css |
  | Latar hero canvas (fadeIn) | 1s | ease-in-out | .animate-fadeIn di 44e8p_087rg1c.css |
  | Glow tombol CTA (glowPulse) | 2.5s infinite | ease-in-out | .animate-glowPulse di 44e8p_087rg1c.css |
  | Cincin conic tombol CTA (borderSpin) | 2.5s infinite | linear | .animate-borderSpin di 44e8p_087rg1c.css |
  | Pulse (animate-pulse) | 2s infinite | cubic-bezier(.4,0,.6,1) | CSS |
  | Spinner (animate-spin) | 1s infinite | linear | CSS |
  | Transisi default (border-color/box-shadow) | 150ms | tidak tercatat | transition:border-color .15s,box-shadow .15s di CSS |
  | Opacity/transform/visibility | 140ms | tidak tercatat | transition:opacity .14s,transform .14s,visibility .14s di CSS |
  | Box-shadow | 300ms | tidak tercatat | transition:box-shadow .3s di CSS |
  | Kelas duration-* | 100/200/300ms | — | CSS |
  | Accordion FAQ (accordion-down/up) | tidak tercatat | tidak tercatat | keyframes accordion tidak ada di 3 file CSS homepage |
  | Easing tersering | — | cubic-bezier(.4,0,.2,1) 8x | CSS |
- Layout & mobile: container max-w-7xl (1280px), px-4 HP / sm:px-6 / lg:px-8; hero max-w-3xl; H1 36px HP (text-4xl) / 48px sm (text-5xl) / 60px md (text-6xl); grid sm:2 / md:2-3 / lg:3-4 kolom; breakpoint 640/768/1024/1280/1536; prefers-reduced-motion: reduce ada (2 aturan); radius tersering 10px dan 6px.
- Yang BELUM TERAMATI: durasi accordion FAQ (keyframes accordion-down/up tidak ada di CSS homepage yang terdownload); inline style transition pada form/elemen utama (tidak ada di HTML homepage); pemetaan file woff2 ke Inter vs Lexend; durasi toggle Pricing, tab video, dan carousel testimonial (tidak ada animasi khusus untuk elemen itu di CSS homepage).
