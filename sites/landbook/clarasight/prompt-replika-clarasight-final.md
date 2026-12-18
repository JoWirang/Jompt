# REPLICA PROMPT — VantageGrid Collective (FINAL)

Replicate the website https://vantagegridcollective.example 1:1 as a static multi-page site (index.html, platform.html, blog.html, company.html, security.html, book-a-demo.html, automation-workflows.html, community.html, free-tools.html, white-papers.html, professional-services.html, not-observed.html, plus style.css and script.js). VantageGrid Collective is an AI platform for enterprise travel & expense. The single source of truth is the live visual inspection report of 26 Nov 2026 (Agot, desktop browser). Do NOT invent content that was not observed. Where the report says something was not recorded, truncated, or unopened, reproduce the honest placeholder or note described below — never fabricate.

## Global rules

- No preview images. Do not generate any images. Use labelled CSS placeholders where an image would be.
- 0 inline scripts — all JavaScript lives in external script.js. 0 `<video>` elements anywhere.
- No loader. No cookie banner, no pop-up, no modal.
- No standalone Pricing page — /pricing redirects to /book-a-demo in the original, so any Pricing link points to book-a-demo.html. No standalone Contact page — contact is via "Request a demo" (/book-a-demo).
- No prices, packages, tiers, or price currency anywhere. Do not write "USD" anywhere in the build. The only "$" figures are the statistics "$5B" and "$1.5T", whose full labels were truncated in view — write them exactly as observed, with the note that the label was not recorded.
- The word "Free" appears in "Sign up for free →", "Free Tools", "Free to join" and "2 free tools" — with no price attached.
- Clean design: white-dominant body, dark text, dark-blue-to-light gradient hero with a dot/globe pattern, purple accent for the "Request a demo" button and the big VantageGrid Collective logo. Desktop layout; mobile/tablet layout was not observed. Hex values are visual estimates, not stylesheet values.
- Copy all text verbatim. Do not fix typos, do not change numbers, do not paraphrase. Truncated text stays truncated exactly as observed.

## Announcement bar + header (every page)

- Announcement bar: "VantageGrid Collective launches Corporate Travel AI Network | Sign up for free →" ("Sign up for free" links to community.html).
- Header (floating white pill): logo "VantageGrid Collective", "Platform", "Solutions", "Community", "Resources", "Sign in", purple button "Request a demo" (links to book-a-demo.html).
- The header dropdown contents were NOT verified — clicking/hovering showed no extra links in the page structure. Do not invent menu contents. "Platform" links to platform.html, "Community" links to community.html, "Sign in" links to not-observed.html; "Solutions" and "Resources" link to not-observed.html because their dropdown contents were not verified.

## Homepage (index.html)

- Page title: "VantageGrid Collective – The AI Platform for Enterprise Travel & Expense"
- Hero H1: "The AI platform for trusted travel data, decisions and automation"
- Subtext: "Purpose-built operating system for enterprise travel and finance leaders to move faster, work smarter and automate savings."
- Hero buttons: "Request a demo" and "See how it works ›"
- Hero background: dark-blue-to-light gradient with a dot/globe pattern. On first load the hero text appears blurry then sharpens (fade/blur-in); on later loads it is sharp immediately.
- Below the hero: "Trusted by modern enterprise teams running complex global travel programs" with the logos AstraZeneca, SCANIA, HubSpot, Milliman, T.Rowe Price, WHITE & CASE, Debevoise & Plimpton, CLYDE & CO. The logo strip is a marquee shifting left (AstraZeneca clipped at the left edge).

### "See how it works" / "How It Works" — "Turn asks into action"

- Section "Ask & Act" with these example prompts, verbatim:
  - "Summarize last quarter's travel spend by region"
  - "Show all bookings made outside policy in the last 6 months"
  - "What were our top 3 travel destinations last quarter?"
  - "How much did we spend on travel with our top supplier last quarter?"
- The "How It Works" grid is a pinned section on scroll, and a big purple VantageGrid Collective logo appears covering a dashboard as the user scrolls.

### "Why VantageGrid Collective"

- Heading: "Travel is more than a line item. It's a strategic lever."
- Cards: "Traveler Wellbeing", "Cost & Savings", "Sustainability". Card body copy was not recorded in full — show the card titles only, with no invented body copy.

### "Outcomes"

- Heading: "Real outcomes. Proven results."
- Visible figures: "90%" / "Faster processing".
- Also show "$5B" and "$1.5T" exactly as observed, with the honest note "label not recorded (truncated in view)". Do not invent the other figures — they were truncated on screen and not recorded.

### "What makes VantageGrid Collective different"

- Heading only as recorded. Body copy was not recorded in full — show the heading plus an honest note, with no invented copy.

### Testimonial carousel

- First testimonial: "Mia Andersson" / "Head of Global Travel" — "VantageGrid Collective has completely changed how I operate. It puts the critical information I need at my fing…" (truncated exactly as observed).
- Controls: "Previous slide" / "Next slide" buttons.
- The second slide was NOT verified — clicking next shows the honest note "Slide 2 not verified during observation", not an invented testimonial.

### "FAQs" — "Questions? Answers."

- 6 questions, verbatim:
  1. "What is VantageGrid Collective?"
  2. "Is VantageGrid Collective a replacement for our TMC, booking tool, expense platform, or card?"
  3. "How does VantageGrid Collective work?"
  4. "Is VantageGrid Collective just another analytics dashboard?"
  5. "Can we trust AI in an enterprise travel program?"
  6. "Will VantageGrid Collective fit our existing environment?"
- The answers were closed and never read: each answer must read "Answer not verified — this FAQ item was closed and never opened during observation." Do not invent answers.

### Final CTA

- Heading: "Cut costs. Enforce policy. Recover time."
- Text: "See how VantageGrid Collective turns siloed data into actionable intelligence to improve cost, compliance, control, and traveler experience."
- Button: "Request a demo".

## Footer (every page)

- "Platform": Overview, Security, Request a Demo.
- "Use Cases": Automation & Workflows, Supplier Management, Forecasts & Budgets, Policy & Approvals, Sustainability, Meetings Management.
- "Industries": Professional Services, Technology, Pharmaceuticals.
- "Resources": Blog, White Papers, Free Tools, Webinars.
- "Company": About Us, Community, Careers, Legal.
- "Learn more about VantageGrid Collective's security protocols" (links to security.html).
- "Get an AI summary of VantageGrid Collective" (ChatGPT, Gemini, Claude, Perplexity).
- "© 2026 VantageGrid Collective. All rights reserved."
- Icons: LinkedIn, X, YouTube.
- Links to unobserved pages (Supplier Management, Forecasts & Budgets, Policy & Approvals, Sustainability, Meetings Management, Technology, Pharmaceuticals, Webinars, Careers, Legal, ChatGPT/Gemini/Claude/Perplexity, LinkedIn/X/YouTube) point to not-observed.html. Overview links to platform.html; Security links to security.html; Request a Demo links to book-a-demo.html; Blog links to blog.html; White Papers links to white-papers.html; Free Tools links to free-tools.html; About Us links to company.html; Community links to community.html; Automation & Workflows links to automation-workflows.html; Professional Services links to professional-services.html.

## Platform (platform.html)

- Title: "Platform – VantageGrid Collective"
- H1: "Automate the workflows your travel and expense program runs on."
- "The pressure is growing. Your team isn't."
- "It's not better decisions. It's the decisions you didn't have to make." — statistics: 100% humans vs 45% AI autonomously / 40% AI with human oversight / 15% humans.
- "You lead the strategy, VantageGrid Collective does the work."
- "Turn asks into action."
- "Human in the lead. Agents in the workflow."
- "Your stack, connected. Your data, unified."
- "Your data is mission critical. We protect it that way." (ISO 27001, ISO 27701, SOC 2, GDPR).
- The Platform hero subtext was truncated — not recorded in full; do not invent it.

## Blog (blog.html)

- Title: "Blog – VantageGrid Collective"
- H1: "The Travel Desk" / "Ideas, analysis, and news for travel, finance, and procurement leaders."
- "6 articles":
  1. "From AI User to AI Creator: How CTAN Is Changing the Way I Work" (November 18, 2026)
  2. "VantageGrid Collective Partners with Nowadays" (November 16, 2026)
  3. "VantageGrid Collective Announces Automated AI Insights" (October 13, 2026)
  4. "CTAN London Sept 2026 Dinner Recap: The State of the Travel Industry" (September 22, 2026)
  5. "VantageGrid Collective Announces Supplier Intelligence" (date not recorded)
  6. "Why I Joined the Corporate Travel AI Network: A Place to Be Open, Curious, and Learn Together" (date not recorded)
- "Email Form": field "Enter your work email" + "Subscribe" button (disabled), text "Unsubscribe anytime.", filter "Resource Filters" (All topics / Latest).

## Company (company.html)

- Title: "Company – VantageGrid Collective"
- H1: "Let's make travel fun again"
- "The principles behind how we work." — values: "Positivity creates possibility", "Make stone soup", "Aspire to wow".
- "Built for health, growth, and ownership."
- Hubs: "Boston, London, NYC and Lisbon".
- "Open Roles" — "Join us in defining what's next." — Customer Success Manager, Lead, Forward Deployed Engineering, Enterprise Account Executive.

## Security (security.html)

- Title: "Security – VantageGrid Collective"
- H1: "Enterprise-grade security for modern travel teams"
- Items: "Enterprise-ready governance", "Granular access control", "SSO and identity management", "Private, isolated data", "Encrypted end to end", "Auditability and oversight".
- "Security certifications and compliance standards."

## Book a Demo (book-a-demo.html)

- Title: "Book a Demo – VantageGrid Collective"
- H1: "See how VantageGrid Collective helps enterprise teams run travel with more control."
- Points: "Works with your stack; no rip-and-replace required", "Built for enterprise control, governance, and scale", "Fast to deploy, easy to prove, built to grow".
- Form "book-a-demo-form": "First Name *" (placeholder "Enter your first name…"), "Last name *", "Email *" (placeholder "Enter your work email…"), "Company *", "Job function *" (dropdown with 14 options: Accounting/Finance, Administrative, Client Relations/Success/Support, ESG/Sustainability, Human Resources (HR), Information Technology (IT), Legal / Compliance, Marketing, Operations, Procurement, Product/Design/Engineering (PDE), Project Management, Travel/Expense, Other), "Company size", "What is your biggest pain point?", electronic-consent checkbox with links "Privacy Policy" and "Terms of Service", "Submit" button.
- Submitting shows an honest note, not a fake success flow — the form was never filled or submitted during observation.

## Automation & Workflows (automation-workflows.html)

- H1: "Recover strategic time with travel workflow automation"
- "AI agents for workflow automation."
- "Humans-in-the-lead at every step."
- One-column form: "Enter your work email" + "Request a demo" button (disabled).

## Community (community.html)

- Title: "Corporate Travel AI Network – VantageGrid Collective"
- H1: "Join the Corporate Travel AI Network"
- "Exclusively for Travel Buyers"
- "Free to join. No required time commitment."
- Benefits: "1:1 peer introductions", "Peer benchmarks", "Hands-on workshops", "Private subject-matter expert sessions", "Exclusive dinners at Michelin-awarded restaurants", "Guided Q&A forums".
- "Apply to join" form: "First Name:*", "Last Name:*", "Work Email:*", "What is your role in the travel industry?*", "How would you describe your current experience with AI in corporate travel?", "Which areas of corporate travel are you most interested in exploring AI solutions for?", the same consent checkbox, "Apply to join" button, text "Free to join. No required time commitment. Applications are reviewed to keep the network high-signal."
- Submitting shows an honest note, not a fake success flow.

## Free Tools (free-tools.html)

- H1: "Practical tools for better travel and expense decisions"
- "2 free tools": "Airfare Savings Modeler", "SAF Calculator".

## White Papers (white-papers.html)

- H1: "Deep research for enterprise travel and expense leaders"
- "6 white papers":
  1. "How To Forecast Travel Spend Before Tickets Are Booked"
  2. "Forecasting Business Travel Spend and Emissions"
  3. "Business Travel Carbon and Spend Benchmarks: Performance Trends in Finance, Insurance, and Law Industries"
  4. "Pharma's Carbon Dilemma: Balancing Growth with Sustainability"
  5. "Pioneering a Net Zero Future: Insights from Leading Law Firms"
  6. "The Definitive Guide to Implementing Sustainable Travel Programs"
- Carousel with "Previous slide" / "Next slide" buttons; slides beyond the first were not verified — show the honest note, not invented slides.

## Professional Services (professional-services.html)

- H1: "Travel program management designed for the specific needs of professional services"
- "What if you could predict and control T&E for every client engagement?"
- "Every trip mapped cleanly", "Protect client engagement margin", "Billable vs non-billable visibility".
- One-column form: "Enter your work email" + "Request a demo" button (disabled).

## Not observed (not-observed.html)

- An honest placeholder page for every link whose destination was not opened during observation: the other 5 use cases (Supplier Management, Forecasts & Budgets, Policy & Approvals, Sustainability, Meetings Management), the other 2 industries (Technology, Pharmaceuticals), Webinars, Careers, Legal, individual blog articles, individual white papers, anything behind "Sign in", and the AI-summary/social links. The page states plainly that the destination was not observed and was not invented.

## §8A — Individual movements

Ringkasan §8A: Total: 22 gerakan. Terverifikasi (V): 6 gerakan. Belum teramati (B): 10 gerakan/elemen. Tidak ada di situs (X): 6 elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| V1 | Hero blur-in (teks buram menajam / fade-in) | Load pertama halaman | Teks hero muncul buram lalu menajam; pada 2 reload berikutnya hero langsung tajam | tidak tercatat | V |
| V2 | Marquee logo "Trusted by…" bergeser ke kiri | Otomatis saat halaman tampil | Logo (AstraZeneca terpotong di tepi kiri) bergeser ke kiri secara berulang | tidak tercatat | V |
| V3 | Reveal section saat scroll | Scroll | Section muncul saat masuk viewport ketika halaman di-scroll | tidak tercatat | V |
| V4 | Section pinned saat scroll (grid "How It Works"; logo VantageGrid Collective ungu besar menutupi dashboard) | Scroll | Grid "How It Works" menempel saat scroll; logo VantageGrid Collective ungu besar muncul menutupi dashboard saat scroll | tidak tercatat | V |
| V5 | Carousel testimoni | Klik "Previous slide" / "Next slide" | Testimoni berganti; slide pertama "Mia Andersson" / "Head of Global Travel" | tidak tercatat | V |
| V6 | Carousel white paper | Klik "Previous slide" / "Next slide" | White paper berganti | tidak tercatat | V |
| B1 | Jawaban FAQ (6 pertanyaan) | Klik pertanyaan FAQ | Jawaban tampil; jawaban tertutup dan tidak dibaca saat observasi | tidak tercatat | B |
| B2 | Filter Blog "Resource Filters" (All topics / Latest) | Klik filter | Daftar artikel tersaring; perilaku tidak diuji | tidak tercatat | B |
| B3 | Submit "Email Form" Blog (tombol "Subscribe" disabled) | Klik "Subscribe" | Form terkirim / langkah berikut; tombol disabled dan form tidak diisi saat observasi | tidak tercatat | B |
| B4 | Submit form "book-a-demo-form" | Klik "Submit" | Form terkirim / langkah berikut; form tidak diisi atau disubmit saat observasi | tidak tercatat | B |
| B5 | Submit form "Apply to join" Community | Klik "Apply to join" | Form terkirim / langkah berikut; form tidak diisi atau disubmit saat observasi | tidak tercatat | B |
| B6 | Menu dropdown header ("Platform", "Solutions", "Community", "Resources") | Klik / hover menu | Menu terbuka; klik/hover tidak menampilkan daftar tambahan di struktur halaman — isi tidak terverifikasi | tidak tercatat | B |
| B7 | Submit form email satu kolom di halaman Use Case / Industri (tombol "Request a demo" disabled) | Klik "Request a demo" | Form terkirim / langkah berikut; tombol disabled dan form tidak diisi saat observasi | tidak tercatat | B |
| B8 | Hover state (nav, tombol, kartu) | Hover | Efek hover; tidak diukur | 200–300ms (transition .2s/.3s di CSS; easing umumnya tidak tertulis) | B |
| B9 | Slide kedua (dan seterusnya) carousel testimoni | Klik "Next slide" | Slide berganti; isi slide kedua tidak terverifikasi | tidak tercatat | B |
| B10 | Slide kedua (dan seterusnya) carousel white paper | Klik "Next slide" | Slide berganti; isi slide kedua tidak terverifikasi | tidak tercatat | B |
| X1 | Loader / preloader | — | Tidak ada preloader yang terlihat di load pertama maupun 2 reload | tidak tercatat | X |
| X2 | Cookie banner / pop-up / modal | — | Tidak ada cookie banner, pop-up, atau modal di halaman mana pun yang dibuka; pencarian "cookie" di homepage kosong | tidak tercatat | X |
| X3 | Elemen video / tombol play video / autoplay | — | Tidak ada elemen video, tombol play video, atau autoplay di halaman mana pun yang dibuka | tidak tercatat | X |
| X4 | Halaman Pricing mandiri | — | Tidak ada halaman Pricing; /pricing dialihkan ke /book-a-demo | tidak tercatat | X |
| X5 | Halaman Contact mandiri | — | Tidak ada halaman Contact terpisah; kontak lewat "Request a demo" (/book-a-demo) | tidak tercatat | X |
| X6 | Harga / paket / tier / mata uang harga | — | Tidak ada harga, paket, tier, atau mata uang harga di mana pun yang dikunjungi | tidak tercatat | X |

Note on §8A: V = terverifikasi, B = belum teramati, X = tidak ada di situs. All durations are "tidak tercatat" except B8 (200–300ms, from transition .2s/.3s in the site CSS — see INSPEKSI TERMINAL section below). The §8A table above is IDENTICAL row-by-row to the one in the specification (not translated).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vantagegridcollective.example — dicek terminal 27 Nov 2026, homepage 255.485 byte, CSS 1 file, total 333.269 karakter (clarasight-staging.webflow.shared.4e74f2ec0.css 333.280 byte; hanya 1 href CSS di homepage — tidak ada file CSS halaman terpisah yang tertaut).
- Font: "TWK Lausanne" (primary), Inter (secondary). Tidak ada @font-face di CSS yang didownload (font dimuat via webfont.js); tidak ada file woff2 di HTML mentah.
- Warna token: ungu VantageGrid Collective #514fee (dengan alpha 10–90%), midnight-purple #070628 (teks utama), off-white #f7f7ff, #fff, #fafafa. Tidak ada token --ds-* / --v0-* (situs Webflow).
- Prompt box / elemen utama: tidak ada prompt box (situs SaaS; elemen utama adalah form demo). H1: `<h1 class="heading xl cc-gradient-text">`, font-size 3.25rem (52px) desktop → 2.75rem → 2.25rem → 2rem, line-height 105%. Tidak ada inline style transition di HTML mentah.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi umum / hover (all, color, opacity, transform) | 200ms | tidak tertulis di CSS (tanpa easing eksplisit) | transition: all .2s / color .2s / opacity .2s / transform .2s di CSS Webflow |
  | Transisi all .2s (satu elemen) | 200ms | cubic-bezier(.4, 0, .2, 1) | transition: all .2s cubic-bezier(.4, 0, .2, 1) di CSS Webflow |
  | Transisi margin / padding / all | 300ms | tidak tertulis di CSS | transition: all .3s / margin .3s / padding .3s di CSS Webflow |
  | Transisi cepat (background-color, color) | 100ms | tidak tertulis di CSS | transition: background-color .1s, color .1s di CSS Webflow |
  | Spin (elemen 40px di CSS; tidak teramati sebagai loader di browser) | 0.8s linear infinite | linear | animation: .8s linear infinite spin di CSS Webflow |
  | Hero blur-in (teks buram menajam) | tidak tercatat | tidak tercatat | tidak ada keyframes/animation blur di CSS; digerakkan JS (GSAP 3.15) |
  | Marquee logo "Trusted by…" | tidak tercatat | tidak tercatat | tidak ada keyframes marquee di CSS; digerakkan JS |
  | Scroll-reveal / section pinned | tidak tercatat | tidak tercatat | digerakkan JS (GSAP ScrollTrigger), tidak ada durasi di CSS |
  | Carousel testimoni / white paper | tidak tercatat | tidak tercatat | digerakkan JS (Finsweet CMS Slider), tidak ada durasi di CSS |
  | Default transition | tidak tercatat | tidak tercatat | tidak ada --default-transition-duration di CSS |
  Easing tersering di CSS: linear (39x), ease (6x), cubic-bezier(.4, 0, .2, 1) (1x). Keyframes di CSS: hanya spin.
- Layout & mobile: container max-width var --_layout---max-widths--xl = 1280px (1152px di satu breakpoint), --_layout---max-widths--2xl = 1440px; H1 .heading.xl 3.25rem desktop → 2rem kecil; breakpoint Webflow max-width 991px / 767px / 479px + min-width 1440px; radius token 8/10/12/14/20/24/32/40/48px; grid kolom tidak tercatat (class grid Webflow tidak dibedah).
- Yang BELUM TERAMATI: durasi hero blur-in, marquee, scroll-reveal/pinned, dan carousel tidak ada di CSS (digerakkan JS — GSAP/Finsweet); tidak ada nilai default-transition-duration; tidak ada @font-face / file woff2 di CSS/HTML mentah; hanya 1 file CSS yang tertaut di homepage (tidak ada CSS halaman terpisah).
