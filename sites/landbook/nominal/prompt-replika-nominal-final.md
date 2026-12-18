# Replica Prompt — VantageGrid West (https://vantagegridwest.example)

- URL: https://vantagegridwest.example
- SITE TYPE: SaaS / company profile — Agentic AI Platform for accounting (multi-page)
- Observation date: Thursday 26 Nov 2026, ~08:52–08:56 +03 (Asia/Riyadh), live desktop, viewport 1919×998, by Agot
- Source of truth: `~/workspace/replika-website-270/inspeksi-visual-batch14-2026-11-26.md` (VantageGrid West section)
- Note: all hex values are visual estimates, not values from a stylesheet. All animation durations were not recorded.
- Batch: 14, site #67, 2145-template project (Landbook #67)

## §1 IDENTITY

- Site name: VantageGrid West
- URL: https://vantagegridwest.example
- Homepage title: "VantageGrid West • VantageGrid West | Agentic AI Platform That Runs Your Accounting"
- Site type: SaaS / company profile — Agentic AI platform for accounting (Agentic Performance Management), multi-page.
- Observation date: 26 Nov 2026.
- Loader: NONE. The homepage goes straight to the hero on first load and on reload. No logo, text, percentage, spinner, or progress bar.
- Video: NO video at all on any page that was opened. No `<video>` element, autoplay, play button, or video duration.
- Pricing: NO pricing anywhere. No pricing plans, tiers, or pricing table. No pricing link in the header or footer.
- Language: English. No dark/light mode observed. No multi-language observed.

## §2 SITEMAP

Multi-page site. Pages replicated:

| Page | Original URL | Replica file |
|---|---|---|
| Homepage | https://vantagegridwest.example | `index.html` |
| Platform (product page) | https://vantagegridwest.example | `our-platform.html` |
| About | https://vantagegridwest.example | `about.html` |
| Blog | https://vantagegridwest.example | `blog.html` |
| Contact | https://vantagegridwest.example | `contact.html` |
| Careers | https://vantagegridwest.example | `careers.html` |
| 404 (including /pricing/) | https://vantagegridwest.example | `not-found.html` |
| Not verified / not opened | — | `not-observed.html` |

Sitemap notes:

- A guessed `/platform/` returns 404; the correct product page is `/our-platform/`.
- `/pricing/` (redirected to `/pricing/`) returns 404: title "Error - Page Not Found", H1 "Page Not Found".
- Hierarchy: Homepage → Platform (`/our-platform/`), Company → About (`/company/about/`), Careers (`/company/careers/`), Blog (`/blog/`), Contact (`/contact-us/`).
- Anything behind sign-in ("Log in"): not opened, not verified.
- Header dropdown menus ("Agents", "Solutions", "Company", "Knowledge Base"): not opened, contents not verified.

## §3 COLOR PALETTE

All hex values below are VISUAL ESTIMATES from observation (not values from a stylesheet):

| Color | Estimated hex | Used for |
|---|---|---|
| Main dark background | #0A0C10 | Page background, hero |
| Surface / card background | #12151B | Cards, section panels |
| Primary text | #F5F6F8 | Headings, primary text |
| Secondary / muted text | #9BA3AD | Subtext, supporting text |
| Divider lines | #23272F | Dividers, card borders |
| Accent (visual estimate) | #6C7CFF | Buttons, links, accents |
| White | #FFFFFF | Text on dark backgrounds, hero pills |

## §4 TYPOGRAPHY

- Display / heading font: geometric sans-serif, medium–bold weight (observed), large H1, left-aligned (hero) and centered (some sections).
- Body font: sans-serif, regular weight, normal body size, relaxed line-height.
- Label / eyebrow font: sans-serif, small caps for section labels (e.g. "What We Do", "Outcomes", "Our Solutions", "Our Knowledge Base").
- No mono font observed as a main element.
- Font weights were not measured from a stylesheet; only what was observed visually is recorded.

## §5 GENERAL LAYOUT

- Centered container layout with side padding; sections stacked top to bottom.
- Header, one row: logo left, nav center, buttons right ("Log in", "Book a Demo").
- Large hero with multi-line left-aligned H1 and floating pills around the hero.
- Sections in the order given in §6, with large spacing between sections.
- Cards with small–medium rounded corners (visual estimate), thin dividers between sections.
- Multi-column footer with a legal and copyright row below.
- Cookie banner: floating dialog at the bottom right of every page.
- Responsive: only desktop was observed (viewport 1919×998). Tablet/mobile layout not verified.

## §6 SECTION ORDER PER PAGE

### Homepage (`index.html`)

1. Header (nav: "Platform", "Agents", "Solutions", "Company", "Knowledge Base"; buttons "Log in", "Book a Demo")
2. Hero — H1 "Every Close Is Different. Your Agents Should Be Built Around Yours." + subtext + link "Rated 4.7 out of 5 on G2. Read our reviews" + "Book a Demo" + floating pills
3. "Trusted by large, complex companies." — company logos
4. "What We Do" / "Introducing Agentic Performance Management" — Close / Consolidate / Intercompany
5. "Outcomes" / "Autonomous. Accurate. Always ready." — statistics + testimonial
6. "How it works" — sticky scroll-driven section, steps 01–04
7. "Our Solutions" / "ERP-agnostic by design" — ERP links
8. "Our Knowledge Base" / "Insights from the Agentic Era" — 3 articles + "Read More"
9. CTA — "Move from doing the work to running the business." + "Book a Demo"
10. Footer (6 columns + legal + copyright)
11. Cookie banner (dialog "We use cookies", bottom right, on every page)

### Platform (`our-platform.html`)

1. Header (same)
2. Hero — eyebrow "Introducing Agentic Performance Management", H1 "A new way to run accounting", subtext (2 paragraphs), button "Book a Demo"
3. "From Assistance to Execution" ("Automation assists. Agents execute.") — "Growth without headcount creep", "Always-on accounting work", "Control stays human"
4. "Meet the Agents" — Flux Analysis Agents, Bank Reconciliation Agents, Transaction Matching Agents, Trigger Agents (carousel marker "01 / 04")
5. "A New Operating Model for Accounting" / "How accounting becomes autonomous" — "The gap ERP was never meant to fill", "What makes Agentic Finance possible", "Finance has outgrown the ERP"
6. Comparison table "APM vs. Other Categories" / "How APM Fills the Gaps"
7. "ERP-agnostic by Design" ("Don't see yours? VantageGrid West works with any ERP.")
8. Knowledge Base preview (the same three latest blog posts as on the homepage)
9. Footer + cookie banner

### About (`about.html`)

1. Header (same)
2. Hero — H1 "Strategy over spreadsheets", subtext, button "Join Our Team"
3. "Our mission is to free finance professionals from manual work and vendor tyranny."
4. "Beyond modern accounting" (paragraph truncated on screen — see §7)
5. "Diversity in Leadership"
6. "VantageGrid West around the world" (locations: not recorded)
7. "Our Values" — 5 values
8. "Leadership team" — 4 people
9. CTA "Join VantageGrid West" / "View Openings", "Move from doing the work to running the business." / "Book a Demo"
10. Footer + cookie banner

### Blog (`blog.html`)

1. Header (same)
2. Hero — H1 "Insights from the Agentic Era", subtext
3. Featured article + "The Latest" (12 articles total)
4. Search box "Search articles" + filter buttons + "Load More"
5. Footer + cookie banner

### Contact (`contact.html`)

1. Header (same)
2. Hero — H1 "The future of finance, starts with a conversation", subtext
3. One contact form (see §7)
4. Footer + cookie banner

### Careers (`careers.html`)

1. Header (same)
2. Hero — H1 "Where experience meets drive and creativity", button "Open Roles"
3. "Our Culture"
4. "Candidate Journey" — 01–05
5. "Perks and Benefits" — 5 items
6. Footer + cookie banner

### 404 (`not-found.html`)

1. Header (same)
2. "Error - Page Not Found" / H1 "Page Not Found" + text + button "Return Home"
3. Footer + cookie banner

## §7 PER SECTION

### 7.1 Header (all pages)

- Nav: "Platform", "Agents", "Solutions", "Company", "Knowledge Base".
- Buttons: "Log in" and "Book a Demo".
- "Platform" links to `/our-platform/`. Dropdown contents for "Agents", "Solutions", "Company", "Knowledge Base": not opened, not verified.

### 7.2 Homepage — Hero

- H1: "Every Close Is Different. Your Agents Should Be Built Around Yours."
- Subtext: "VantageGrid West connects to your existing systems and runs your accounting workflows, giving your team more time to focus on the decisions that move the business forward."
- Hero buttons/links: "Rated 4.7 out of 5 on G2. Read our reviews" and "Book a Demo".
- Floating hero pills: "Variance & Monitoring", "Reconciliation", "Matching", "Intercompany", "Close Coordination", "Journal Entry". Pills appear in different positions with a blur/floating style.

### 7.3 Homepage — "Trusted by large, complex companies."

- Heading: "Trusted by large, complex companies."
- Logos (text wordmarks): Booksy, Doral, Cloudbeds, Butterfly MX, Green Street, Jiffy Lube, Wide Group, Vizion Health, South Mill Champs, Leanpay, Tropical Batteries, Daloopa, Perfect Day, Xactly.

### 7.4 Homepage — "What We Do" / "Introducing Agentic Performance Management"

- Label: "What We Do".
- Heading: "Introducing Agentic Performance Management".
- Text: "Traditional systems assist accounting teams. VantageGrid West's agents run the work."
- "Close" — "Everything required to close the books faster." — "Account Reconciliation", "Bank Reconciliation", "Journal Entries", "Close Management".
- "Consolidate" — "Multi-entity financial consolidation." — "Consolidation", "Reporting", "Flux Analysis".
- "Intercompany" — "Automate every intercompany workflow." — "Matching", "Balance & Resolve", "Settlement".

### 7.5 Homepage — "Outcomes" / "Autonomous. Accurate. Always ready."

- Label: "Outcomes".
- Heading: "Autonomous. Accurate. Always ready."
- Statistic observed: "3x" / "Operational Efficiency". Other outcome statistics: not recorded.
- Testimonial (quote TRUNCATED on screen — do not complete it): "The VantageGrid West implementation was almost effortless from my end. We gave them access to our accounting" — "Jan Grižon", "Head of Finance, Leanpay".
- This area has previous/next buttons (carousel controls, not clicked).

### 7.6 Homepage — "How it works" (sticky scroll-driven)

- A long scroll-driven sticky section; steps 01–04 change as the page is scrolled; pressing End does not skip past this section.
- 01 "Data" — "VantageGrid West connects to the systems you already use — improving your stack, not replacing it.", "We work with every ERP", "National and regional banks", "Procurement systems".
- 02 "Shadow Ledger" — "A unified, bi-directional data ledger across entities, systems, and currencies."
- 03 "Always-On Agents" — "Deterministic AI agents built for accuracy, auditability, and control."
- 04 "Close Management" — "A unified workspace where agents and human collaborate. Your team is always in control.", "Approval workflows at every step", "Full audit-trail for every action", "Feedback loops that improve accuracy".

### 7.7 Homepage — "Our Solutions" / "ERP-agnostic by design"

- Label: "Our Solutions".
- Heading: "ERP-agnostic by design".
- Text: "The VantageGrid West platform plugs seamlessly into any ERP, ledger, or data source. Our agents handle the work without locking you into any vendor or process."
- ERP links: Workday, Microsoft (Dynamics 365), Oracle, Sage, SAP.
- Text: "Don't see yours? VantageGrid West works with any ERP. Explore".

### 7.8 Homepage — "Our Knowledge Base" / "Insights from the Agentic Era"

- Label: "Our Knowledge Base".
- Heading: "Insights from the Agentic Era".
- Articles:
  - 9 Nov 2026 — "Agent Customization: Why Every Automated Account Starts With a Written SOP"
  - 30 Oct 2026 — "Data Preparation for the Close: The Step That Consumes the First Three Days"
  - 29 Oct 2026 — "AI Skills for Accountants: What Your Team Should Learn, and What They Should Never Have To"
- Link: "Read More".

### 7.9 Homepage — CTA

- Heading: "Move from doing the work to running the business."
- Button: "Book a Demo".

### 7.10 Footer (all pages)

- "Meet Our Agents": Flux Analysis Agents, Bank Reconciliation Agents, Trigger Agents, Transaction Matching Agents.
- "Solutions by Use Case": Close Acceleration & Accuracy, Intercompany & Multi-Entity Operations, Financial Consolidation & Reporting, Preparing for Scale & IPO.
- "Company": Our Platform, About Us, Careers, Security.
- "Connect": Email, LinkedIn, Instagram, YouTube, Contact us.
- "Solutions by ERP": ERP-Agnostic Orchestration, Workday, Microsoft Dynamics 365, Oracle, Sage Intaact, SAP.
- "Knowledge Base": Blog, Resources, Case Studies, Events, Press Room.
- Legal: "Privacy Policy", "Terms of Use".
- Copyright: "All rights reserved. 2026 © VantageGrid West".
- Also: "Site By Milkshake" and an "AICPA SOC compliance badge" image.
- NO postal address, email address, or phone number as text in the footer (Email is only a link label).

### 7.11 Cookie banner (all pages)

- A dialog "We use cookies" appears at the bottom right of every page; it was NOT clicked.
- Heading: "We use cookies".
- Body: "We use cookies to make our site work better, understand how it's used, and show you relevant content. Click "Accept All" to agree, or "Reject All" to use only essential cookies. See our Privacy Policy for more info."
- Buttons: "Accept", "Necessary only", "Manage preferences".
- NOTE: the body text mentions "Accept All"/"Reject All" but the visible buttons read "Accept" and "Necessary only" — reproduce both exactly as observed, do not harmonize them.

### 7.12 Pricing / currency

- NO pricing anywhere on any page that was opened. No pricing plans, tiers, or pricing table.
- `/pricing/` is a 404: title "Error - Page Not Found", H1 "Page Not Found", text "It seems the page you were looking for doesn't exist. Head back to our Homepage instead!", button "Return Home".
- The figures "$56,000", "$0.40", "$41,500.00", "$16,000.00" in a product diagram are NOT prices — label them "diagram figure" in the specification and the build.

### 7.13 Platform (`our-platform.html`)

- Eyebrow: "Introducing Agentic Performance Management".
- H1: "A new way to run accounting".
- Subtext: "Agentic Performance Management replaces manual accounting work with autonomous execution — across entities, systems, and cycles." / "VantageGrid West deploys agents that do the work, so teams can focus on judgment, not maintenance."
- Button: "Book a Demo".
- "From Assistance to Execution" ("Automation assists. Agents execute."), "Growth without headcount creep", "Always-on accounting work", "Control stays human".
- "Meet the Agents":
  - Flux Analysis Agents — "Automatically analyze variance and get clear explanations of what changed, why it changed, and what matters."
  - Bank Reconciliation Agents (description: not recorded)
  - Transaction Matching Agents (description: not recorded)
  - Trigger Agents (description: not recorded)
  - Carousel marker: "01 / 04".
- "A New Operating Model for Accounting" / "How accounting becomes autonomous", "The gap ERP was never meant to fill", "What makes Agentic Finance possible", "Finance has outgrown the ERP" (detailed content: not recorded).
- Comparison table "APM vs. Other Categories" / "How APM Fills the Gaps":
  - ERP — NetSuite, SAP — "Doesn't automate manual processes outside core transactions"
  - EPM — Anaplan, Adaptive (description: not recorded)
  - Close Management — Floqast, Blackline — "Just task lists - no automation of the actual work"
  - APM — "AI agents that DO the work, not just track or assist"
- "ERP-agnostic by Design" ("Don't see yours? VantageGrid West works with any ERP.").
- Knowledge Base preview with the same three latest blog posts as in §7.8.
- Product diagram (diagram figures, NOT prices): "$56,000", "$0.40", "$41,500.00", "$16,000.00".

### 7.14 About (`about.html`)

- Page title: "About VantageGrid West: Agentic Finance for Accounting Teams • VantageGrid West".
- H1: "Strategy over spreadsheets".
- Subtext: "Our journey began with a simple realization: the finance role has evolved, but its technology stack hasn't."
- Button: "Join Our Team".
- "Our mission is to free finance professionals from manual work and vendor tyranny."
- "Beyond modern accounting" ("VantageGrid West was born from the vision that companies deserve real-time financial clarity that looks as good as it functions…") — paragraph truncated on screen.
- "Diversity in Leadership".
- "VantageGrid West around the world" (locations: not recorded).
- "Our Values": "We win as a team", "Make it happen", "Ideas", "Truth over comfort", "Deliver Wow".
- Leadership team: Guy Leibovitz (Co-Founder and CEO), Golan Kopichinsky (Co-Founder & CTO), Stephanie Montelius (VP of Marketing), Yaara Hendel (VP of Product Management).
- CTA: "Join VantageGrid West" / "View Openings", "Move from doing the work to running the business." / "Book a Demo".

### 7.15 Blog (`blog.html`)

- Page title: "VantageGrid West Blog: Insights from the Agentic Era • VantageGrid West".
- H1: "Insights from the Agentic Era".
- Subtext: "Notes, perspectives, and field observations from teams building autonomous accounting."
- Featured article: "Agent Customization: Why Every Automated Account Starts With a Written SOP" — Samantha Sachs, Nov 9, 2026.
- "The Latest" — 12 articles total:
  1. "Agent Customization: Why Every Automated Account Starts With a Written SOP" — Samantha Sachs, Nov 9, 2026
  2. "Data Preparation for the Close: The Step That Consumes the First Three Days" — Ryan Baker, Oct 30, 2026
  3. "AI Skills for Accountants: What Your Team Should Learn, and What They Should Never Have To" — Yaara Hendel, Oct 29, 2026
  4. "The AI Harness: How Agents Execute a Close Checklist From ERP to Sign-Off" — author not recorded, Oct 9, 2026
  5. "Accrual Automation…" — author not recorded, Sep 30, 2026 (title truncated on screen)
  6. "Commission Accounting…" — Nick Masotti, Sep 30, 2026 (title truncated on screen)
  7. "Balance Sheet Account Reconciliation…" — Rafael Ataíde, Sep 23, 2026 (title truncated on screen)
  8. "Post-Merger Accounting Integration…" — Katherine Mejia, Sep 9, 2026 (title truncated on screen)
  9. "Transaction Matching: From First Pass to Signed-Off Balance" — author not recorded, Sep 8, 2026
  10. "Agentic Reconciliation…" — author not recorded, Sep 4, 2026 (title truncated on screen)
  11. "Autonomous Agents Vs Copilots…" — author not recorded, Sep 3, 2026 (title truncated on screen)
  12. "APM vs. RPA vs. AI Copilots…" — author not recorded, Aug 19, 2026 (title truncated on screen)
- Search box: "Search articles".
- Filter buttons: "All", "Close & Reconciliation", "Agentic Performance Management", "VantageGrid West Features", "Finance Trends", "AI Agents", "Beyond Spreadsheets", "Consolidation & Scaling", "Multi Entity Accounting", "Best Practice", "Finance Trends Strategy", "Agentic AI In Accounting".
- Button: "Load More".

### 7.16 Contact (`contact.html`)

- Page title: "Get in Touch with the VantageGrid West Team • VantageGrid West".
- H1: "The future of finance, starts with a conversation".
- Subtext: "Whether you want to see what Agentic Performance Management can do, get a live demo of our agents, or explore a partnership, we're ready to talk. Tell us why you're reaching out, and the right person on our team will follow up."
- ONE form (not filled in during observation):
  - "First Name*", "Last Name*", "Business Email*", "Phone Number*", "Company Name*"
  - "Job Title*" (dropdown, 14 options): Accountant / Accounting Staff, Accounting Manager, Chief Accounting Officer, Chief Executive Officer (CEO), Chief Financial Officer (CFO), Chief Technology Officer (CTO), Controller, Director of Accounting, Finance Director/Manager, Head of Finance, Vice President of Accounting (VP Accounting), Vice President of Finance (VP of Finance), Finance Consultant, Nothing from above
  - "Reason for contact*" (dropdown, 4 options): "I want to learn more about VantageGrid West's AI solutions", "I'd like to book a product demo", "I'd like to explore partnership opportunities", "I have other questions"
  - "Your message here*"
  - Consent text: "By providing your information, you agree to allow VantageGrid West to contact you regarding VantageGrid West services and solutions. You may unsubscribe from these communications at any time."
  - Button: "Submit"
- No address, phone, or email shown as text on this page.

### 7.17 Careers (`careers.html`)

- Page title: "Careers at VantageGrid West: Join the Agentic Finance Team • VantageGrid West".
- H1: "Where experience meets drive and creativity".
- Button: "Open Roles" (destination not opened; no role list shown on the page itself).
- "Our Culture" (detailed content: not recorded).
- "Candidate Journey": 01 Phone Screening, 02 First Interview, 03 Professional Assessment, 04 Second Interview, 05 HR Interview.
- "Perks and Benefits":
  - "Career Path" (description: not recorded)
  - "Working from Home" — "A hybrid working environment, with a WFH stipend"
  - "Growth" (description: not recorded)
  - "Health" — "Medical, dental, and vision insurance offered."
  - "Financial Benefits" — "Equity and 401K for all employees."

## §8 COMPONENTS & INTERACTIONS

- Header nav: static links; dropdowns ("Agents", "Solutions", "Company", "Knowledge Base") not opened — their interaction model is not verified.
- Hero pills: floating/blurred, in different positions.
- "How it works": scroll-pinned / sticky scroll-driven — steps change on scroll, not a click carousel.
- Outcomes: carousel with previous/next buttons (not clicked).
- "Meet the Agents" (Platform): carousel with marker "01 / 04" (not clicked).
- Blog: search box + filter buttons + "Load More" (not clicked).
- Contact form: one form with 2 dropdowns (see §7.16); not filled in or submitted during observation.
- Cookie banner: dialog at the bottom right of every page; buttons not clicked.
- No loader, no marquee, no rotating headline words, no confirmed animated counter.
- Hover effects: not recorded (not tested).

## §8A TABLE OF ANIMATIONS PER INDIVIDUAL MOVEMENT

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Pill hero mengambang ("Variance & Monitoring", "Reconciliation", "Matching", "Intercompany", "Close Coordination", "Journal Entry") | Saat halaman dimuat / terus-menerus | Pill muncul di posisi berbeda-beda dengan gaya blur/mengambang | tidak tercatat | V |
| 2 | "How it works" sticky scroll-driven — langkah 01 "Data" → 02 "Shadow Ledger" → 03 "Always-On Agents" → 04 "Close Management" | Scroll halaman | Langkah aktif berganti mengikuti scroll; section panjang dan menekan End tidak melompati section ini | tidak tercatat | V |
| 3 | Heading besar render kata-per-kata / scroll-reveal ("Move from doing the work to running the business.", "Autonomous. Accurate. Always ready.") | Scroll ke viewport | Heading muncul kata-per-kata saat masuk viewport | tidak tercatat | V |
| 4 | Cookie banner muncul kanan bawah ("We use cookies") | Saat halaman dimuat | Dialog muncul di kanan bawah di setiap halaman | 250ms ease (var --cc-modal-transition-duration; nilai .35s juga ada di CSS) | V |
| 5 | Carousel testimoni Outcomes — tombol previous/next | Klik tombol previous/next | Testimoni berganti (kontrol ada, tidak diklik saat observasi) | tidak tercatat | B |
| 6 | Carousel "Meet the Agents" — marker "01 / 04" | Klik kontrol carousel | Agen yang ditampilkan berganti (marker ada, tidak diklik saat observasi) | tidak tercatat | B |
| 7 | Counter "0" di samping "ERP Changes Required" | Saat masuk viewport (kemungkinan) | Angka "0" terlihat sebagai kemungkinan nilai awal counter; nilai akhir tidak tercatat | tidak tercatat | B |
| 8 | Filter blog — tombol filter kategori ("All", "Close & Reconciliation", dst.) | Klik tombol filter | Daftar artikel berubah (tidak diklik saat observasi) | tidak tercatat | B |
| 9 | Efek hover pada tombol/link/kartu | Hover | Tidak diuji saat observasi | tidak tercatat | B |
| 10 | Loader / preloader saat load halaman | Saat halaman dimuat | Tidak ada loader yang terlihat di load pertama maupun reload | tidak tercatat | X |
| 11 | Marquee / ticker berjalan | Terus-menerus | Tidak ada marquee yang teramati | tidak tercatat | X |
| 12 | Headline kata berputar (rotating words) | Terus-menerus | Tidak ada headline kata berputar yang teramati | tidak tercatat | X |
| 13 | Counter beranimasi yang terkonfirmasi (menghitung naik ke nilai akhir) | Scroll ke viewport | Tidak ada counter beranimasi yang terkonfirmasi; hanya angka "0" yang kemungkinan nilai awal (lihat #7) | tidak tercatat | X |

Documented: 4 movements. Not observed: 9 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vantagegridwest.example — dicek terminal 27 Nov 2026, homepage 249.020 byte, CSS 4 file, total 66.266 karakter.
- Font: STK Bureau Serif (H1, weight 300), Retorika (sans); file woff2 mis. `BMb6MC4j.woff2`, `CW_p4tq7.woff2`.
- Warna token: teks #151414; latar #fdfff8; panel #e0eadd / #f0f4f7; aksen hijau #95e6cd / #5adeb7 / #4fcba6; teks sekunder #767676 / #5a5a5a.
- Prompt box / elemen utama: tidak ada form prompt box di homepage; H1 polos `<h1><strong>…</strong></h1>` (tanpa class), font STK Bureau Serif, ukuran clamp(2.25rem, 2.62911vw + 1.6338rem, 4rem) = 36px → 64px, line-height 1.1, letter-spacing clamp(-.12rem … -.045rem). Tidak ada inline `style="transition-..."` di homepage.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Cookie modal (banner "We use cookies") | 250ms (nilai .35s juga ada di CSS) | ease | CSS: `transition:opacity var(--cc-modal-transition-duration) ease,visibility ... ,transform ...`, `--cc-modal-transition-duration:.25s` dan `.35s` |
  | Transisi umum (all / background-color) | 150ms / 250ms | tidak tercatat | CSS: `transition:all .15s`, `transition:all .25s`, `transition:background-color .15s` |
  | Warna (color / background-color / border-color) | 400ms | cubic-bezier(.2, .8, .2, 1) | CSS: `transition:color .4s cubic-bezier(.2,.8,.2,1)` |
  | Opacity / translate (muncul/hilang) | 200ms | cubic-bezier(.2, .8, .2, 1) | CSS: `transition:opacity .2s cubic-bezier(.2,.8,.2,1),translate .2s cubic-bezier(.2,.8,.2,1),visibility 0s .2s` |
  | Transform / background-color | 250ms | tidak tercatat | CSS: `transition:transform .25s,background-color .25s` |
  | Keyframes / animation | tidak ada | tidak ada | CSS: 0 `@keyframes`, 0 `animation:` — pill hero mengambang, scroll-reveal kata-per-kata, dan sticky "How it works" TIDAK punya animasi di CSS homepage (kemungkinan JS/Lottie) |
- Layout & mobile: tidak ada class container `max-w-[...]` / `grid-cols-*` di HTML mentah (layout via CSS komponen Nuxt); breakpoint 640px (`@media screen and (max-width:640px)` / `min-width:640px`) dan 58.75rem (940px); `prefers-reduced-motion` ada (1 aturan); radius 16px / 1rem / .5rem / 100%; font-size tersering .875rem (14px, 19x), lalu 1.75rem (28px, 7x).
- Yang BELUM TERAMATI: durasi pill hero mengambang, sticky scroll-driven "How it works", scroll-reveal kata-per-kata, carousel testimoni / "Meet the Agents", counter "0" ERP, filter blog, dan hover — tidak ada nilai yang bisa diatribusikan ke elemen-elemen itu di CSS; ukuran H1 HP vs desktop terpisah tidak tercatat (clamp fluid, bukan breakpoint); grid HP/tablet/desktop tidak tercatat.

## §9 FLOWS

- Contact form (`contact.html`): fill "First Name*" → "Last Name*" → "Business Email*" → "Phone Number*" → "Company Name*" → choose "Job Title*" (dropdown, 14 options) → choose "Reason for contact*" (dropdown, 4 options) → fill "Your message here*" → read the consent text → click "Submit". The form was not filled in or submitted during observation; error/success messages were not observed.
- Blog: type in "Search articles" / click a filter button / click "Load More" — result behaviour not observed (not clicked).
- "Book a Demo": button present in the hero and CTA; destination not opened.
- "Log in": destination not opened (behind sign-in).

## §10 RESPONSIVE

- Desktop (1919×998): verified, per the full specification above.
- Tablet: not verified (not checked).
- Mobile: not verified (not checked).

## §11 WHAT DOES NOT EXIST

- No loader/preloader.
- No pricing, pricing plans, tiers, or pricing table on any page.
- No video (no `<video>` element, play button, or autoplay).
- No marquee, rotating headline words, or confirmed animated counter.
- No form on the homepage, About, Blog, Careers, or Platform pages — a form exists only on Contact.
- No postal address, email address, or phone number as text in the footer or on the Contact page.
- No pop-up or modal other than the cookie banner.
- No role/job list on the Careers page (only the "Open Roles" button).
- No newsletter.

## §12 WHAT IS NOT YET CERTAIN

- All animation durations (hero pills, sticky "How it works", scroll-reveal, carousels): not recorded.
- Final counter value next to "ERP Changes Required": not recorded (only the "0" was observed as a possible initial value).
- Outcome statistics other than "3x" / "Operational Efficiency": not recorded.
- The Leanpay testimonial quote is TRUNCATED on screen — do not complete it; its full text is not verified.
- The "Beyond modern accounting" paragraph on About is truncated on screen; its full text is not verified.
- "VantageGrid West around the world" locations: not recorded.
- "Backed by industry leaders" names/logos: not readable as text, not verified.
- Descriptions for Bank Reconciliation Agents, Transaction Matching Agents, Trigger Agents: not recorded.
- Detailed content of "A New Operating Model for Accounting" ("The gap ERP was never meant to fill", "What makes Agentic Finance possible", "Finance has outgrown the ERP"): not recorded.
- EPM description in the comparison table: not recorded.
- Authors of some blog articles (see §7.15) and truncated article titles ("…"): not fully verified.
- Tablet/mobile layout: not verified.
- Hover state: not recorded (not tested).
- Pages/links NOT opened / NOT verified: dropdown menus (Agents, Solutions, Company, Knowledge Base), Resources, Case Studies, Events, Press Room, Security, individual agent/solution/ERP pages, the "Open Roles" destination, "Read More" article pages, "Manage preferences", Privacy Policy/Terms of Use, social links, anything behind sign-in ("Log in"). All of these are recorded as not verified and in the replica they point to `not-observed.html`.
- Hex colors and font details are visual estimates, not values from a stylesheet.

## BUILD RULES (from Replica Guide v2)

- Copy all text VERBATIM. Do not paraphrase, summarize, change case, or fix typos. Do not change numbers, prices, or dates.
- Do not add any section, page, text, button, form, pop-up, cookie banner, newsletter, badge, eyebrow label, marquee, or decoration that is not in this specification.
- Do not change the interaction model: the "How it works" section is sticky scroll-driven, not a click carousel.
- Do not use any `<video>` element. Do not write the three-letter currency code in the build (use "$" only).
- Do not generate preview images. The figures "$56,000", "$0.40", "$41,500.00", "$16,000.00" are diagram figures, not prices — label them as such.
- If a detail is uncertain, choose the closest version to the original, do not invent, and record it in §12.
