# Bridgeport Pay Studio — Venture Studio Company Profile (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds a calm, off-white venture-studio landing page with a dark-green brand colour, gold accents and JS-driven fade-ins and counters.

## Goal
Build a 1:1 replica of the fictional venture studio Bridgeport Pay Studio (bridgeportpaystudio.example): one long single page. English copy verbatim, including truncated fragments ending in "…" exactly where the source clipped them.

## Rules
- Do not add pages, prices, stats, testimonials or content that is not in this spec. Never complete a truncated fragment.
- Photos become labelled neutral panels; no `<img>`, no `<video>`.
- Generic sans stack only (system UI sans). Write unicode characters directly.
- "AZD" stays as written; never convert currency.
- The source has a loader and an always-open cookie dialog; both are built (see §2).

---

# Replica Specification

## §1 Identity
Bridgeport Pay Studio — venture studio and technology investment, based in Azura, AZC (Azure Coast Federation). Tab title: "Bridgeport Pay Studio — Venture Studio & Technology Investment | Azura, AZC". Language English.
Tokens: background #fafaf7, foreground #1a1a18, primary #1b3a2d, primary-dark #0f2218, primary-light #2d5a44, gold #b8935a, gold-light #d4a96a, border #e2e0d8, muted #f2f1ec, muted-foreground #7a7a72. Container max-width 1280px; radii 8/16/24px and pills. H1 clamp(36px,5vw,60px).

## §2 Loader and fixed chrome
- Loader: plain off-white screen, small dark spinning arc in the centre (1s linear infinite), spaced capitals "LOADING" below; then the hero fades in.
- Fixed header (transition-all 300ms): logo = dark-green circle with white "V", beside it "Bridgeport Pay Studio" over "VENTURES". Nav: Home, Studio Model, Portfolio, Sectors, Methodology, About, Contact. Dark-green button "Partner With Us →→".
- Cookie dialog, bottom left, open the whole time: "🍪 We use cookies" / "We use essential cookies to make the site work and analytics cookies to understand how you interact with it. Read our Cookie Policy." Buttons "Accept All" (dark green) and "Decline" (white).
- Round green chat button fixed bottom right: "Chat on ChatLine".

## §3 Hero
Eyebrow "VENTURE STUDIO". H1 "Building and Scaling" / "AI-First Companies" (second line dark green). Copy: "Bridgeport Pay Studio is the venture studio behind category-defining technology companies. We deploy capital, assemble world-class teams, and build AI-first businesses from zero to scale — from Azura to the world." Buttons "Explore Portfolio→" (dark green), "Pitch Your Startup→" (outlined). Stats: "7 Active Ventures", "15+ Products in Development", "Azura AZC Based". Hero card (lower right): "Azura, AZC", "7 Ventures", "DELIVERY — 10 Days MVP", "STAGE — Seed → Series A".

## §4 Portfolio
Eyebrow "OUR PORTFOLIO", H2 "Our Portfolio Companies", sub "Category-defining technology companies built and scaled by the Bridgeport Pay Studio venture studio.", button "View Full Portfolio →→". Six cards, each with "Learn More→":
1. Lexora AI — "AI-powered legal assistant for AZC & Gulf region. Instant legal guidance, document generation, and simplifie…" — Stage: In Progress — Industry: LegalTech
2. Swapnest.example — "Modern online marketplace for buying and selling pre-owned items. Simple, local transactions that he…" — Active — Marketplace
3. Fixly — "Verified services marketplace in the AZC. Find and book trusted service providers for free — fast, t…" — Active — Services Marketplace
4. PitchLane — "Smarter pitches. Stronger fundraising. PitchLane connects founders with the right investors throug…" — In Progress — FinTech Fundraising
5. Pitch Arena — "Global startup entertainment and investment show in Azura. Experts rate, the crowd decides — powered…" — In Progress — Entertainment
6. PlateDeals — "Azura's curated dining marketplace. Handpicked restaurant packages at fixed AZD pricing — from AZD 6…" — Active — F&B Marketplace

## §5 Process
Eyebrow "OUR PROCESS", H2 "How We Build Category Leaders". Steps: 01. Ideate — "Market thesis development, problem validation, and initial concept stress-testing with seasoned oper…"; 02. Validate — "Customer discovery interviews, competitive landscape mapping, and unit economics modeling before a s…"; 03. Build; 04. Launch; 05. Scale; 06. Invest (titles only).

## §6 Stats band (dark green)
Counters count up from 0 to the captured values: "4 VENTURES BUILT", "9+ PRODUCTS UNDER DEVELOPMENT", "6 Days AVERAGE MVP DELIVERY", "29% LOWER DEVELOPMENT COSTS". Restart from 0 on reload.

## §7 Why Bridgeport Pay Studio
Large "Azura" with "BASED · GLOBAL VISION". Eyebrow "WHY Bridgeport Pay Studio", H2 "Built Different. By Design.", sub "Five structural advantages that separate the Bridgeport Pay Studio model from passive capital and traditional acc…". Cards: Full-Stack Company Building ("Capital, team assembly, product strategy, go-to-market execution, and operational playbooks — deploy…"), AZC-Anchored, Globally Executed, Proven Studio Methodology, Equity-Aligned Partnership, Sector Depth at Every Stage.

## §8 Founder, About, Sectors, Ecosystem, Contact, Footer
- Founder: eyebrow "FOUNDER", H2 "Darian Okoro", "CEO & Founder, Bridgeport Pay Studio", intro "Entrepreneur and product builder with a passion for AI and digital transformation. Building AI-first…", "in" link, portrait panel (man in a dark suit). Dark-green CTA panel: "Ready to Build Something Category-Defining?", "Whether you are a founder seeking a co-builder with capital and operational depth, or an investor se…", "Book a Meeting→". Statement: "Most VCs write checks and wait. We move in." / "When you build with Bridgeport Pay Studio, you gain a co-builder who takes genuine equity-aligned risk alongside…" / "We are operators first. We have sat in the founder seat, made the hard product calls, hired the firs…" / "Our equity-aligned model means there is no management fee mentality here. We only win when you win." Button "Build With Us →→".
- About: eyebrow "ABOUT Bridgeport Pay Studio", H2 "Why Founders Choose Bridgeport Pay Studio"; stats "25+ OPERATORS & ADVISORS", "6 STAGE METHODOLOGY", "48h RESPONSE WINDOW", "100% EQUITY-ALIGNED".
- Sectors: eyebrow "SECTOR FOCUS", H2 "Where We Build", sub "Four high-conviction sectors where we combine deep operator expertise with structural market tailwin…". Tabs: Artificial Intelligence (active), SaaS & Cloud, LegalTech, FinTech. Panel: "VERTICAL 01", H3 "Artificial Intelligence", "Foundation models, vertical AI applications, and AI-native SaaS businesses redefining enterprise pro…", numbered buttons 01–04. Other panels are not built.
- Ecosystem: eyebrow "ECOSYSTEM", H2 "Our Ecosystem Partners", sub "We operate within the world's leading innovation ecosystems — partnering with the institutions, acce…". Marquee (40s linear infinite) of: Harbor Innovation Hub, Hub Eightyeight, Future Coast Foundation, Cloudnest Launch, Windowcraft for Startups, Searchlight for Startups, Plug & Grow, Stagbridge, Redwood Scout, Coastal Fund — duplicated.
- Contact: eyebrow "CONTACT", H2 "Start the Conversation", "Whether you are a founder with a vision, an investor seeking portfolio access, or a strategic partne…". Info: "EMAIL — hello@bridgeportpaystudio.example", "HEADQUARTERS — Azura, Azure Coast Federation / Operating globally · MENA · EU · Asia", "RESPONSE TIME — Within 48 hours / Every conversation is confidential". Form: FULL NAME*, COMPANY NAME, EMAIL ADDRESS*, PHONE NUMBER (OPTIONAL), I AM A... (Select...), TELL US ABOUT YOUR OPPORTUNITY (placeholder "Tell us about your venture, thesis, or opportunity..."); "By submitting you agree to our Privacy Policy."; "Send Message →→".
- Footer (dark green): logo; "Venture Builder and Investor focused on building and scaling AI-first companies from Azura to the world."; social Instagram, in, X, Email. NAVIGATION: Portfolio, About Us, How We Build, Team, Blog. LEGAL: Privacy Policy, Terms of Service. CONTACT: "📍 Azura, AZC", "✉ hello@bridgeportpaystudio.example", "🌐 bridgeportpaystudio.example". Bottom bar: "© 2026 Bridgeport Pay Studio. All rights reserved." · Privacy Policy · Cookie Policy · Terms of Use · Built by Webloom Works.

## §8A Motion Table
| # | Motion | Trigger | Status | Timing |
|---|---|---|---|---|
| 1 | Loader spinner + "LOADING", then hero fade-in | load | verified | spin 1s linear infinite |
| 2 | Sections fade in on entering viewport | scroll | verified | JS, opacity + translateY 24px |
| 3 | Stats band counters count up | load/view | verified | JS, not recorded |
| 4 | Cookie dialog stays open | load | verified | static |
| 5 | Ecosystem partner marquee | auto | unobserved | 40s linear infinite |
| 6 | Sector tab colour change | click | unobserved | .15s cubic-bezier(.4,0,.2,1) |
| 7 | Button hover (Learn More, Send Message) | hover | unobserved | .15s cubic-bezier(.4,0,.2,1) |
| 8 | Header transition | scroll | verified (fixed) | 300ms |

## Responsive
Only desktop observed. Grids collapse to one column below 768px; nav collapses to logo + button.

## What Does Not Exist
Pricing section, video, testimonial quotes, built panels for sector tabs 02–04. /pricing, /about, /blog, /contact, /careers are minimal 404 pages ("— 404", "Page Not Found", "Return Home →").

## Build
One `index.html` with inline CSS and JS; IntersectionObserver fade-ins and counters; CSS marquee; reduced motion disables loader spin, fades, counters and marquee.

## Verify
- Counters end at 4 / 9+ / 6 Days / 29%; truncated fragments unchanged; cookie dialog open bottom left; no external URLs.
