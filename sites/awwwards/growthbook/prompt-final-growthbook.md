# SignalOps Nine — Experimentation, Feature Flags & Product Analytics SaaS (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds polished B2B SaaS marketing sites: sticky header, aurora hero, logo marquees, tabbed product sections, carousels, pricing and a five-column footer.

## Goal
Build a 1:1 replica of the marketing site of SignalOps Nine, a fictional warehouse-native, open-source platform for experimentation, feature flags and product analytics. Six pages as hash views: Home, Pricing, About, Blog, Contact, Careers. Shared: purple announcement bar, sticky white header, navy footer, purple live-chat bubble.

## Rules
- Copy text verbatim. Keep the original placeholder anomaly: the string "This is some text inside of a div block." appears repeatedly in small monospace text on Home, Pricing, About and Contact.
- No loader, no cookie dialog, no autoplay video (dashboard is a static labelled panel; "Play video" is inert), no 404 page.
- Carousels, tabs and dropdowns exist but start in their first state; build them as simple working components.
- Long paragraphs were summarised in the original; keep short copy in that spirit.
- Self-Hosted pricing tab figures were not observed: show the tab but the panel text "Contact us for self-hosted pricing" only.
- Real customers, people and investors are replaced by fictional ones; no external images; logos are text chips.
- Respect `prefers-reduced-motion`: stop the logo marquee.

---

# Replica Specification

## §1 Identity
**SignalOps Nine**; open source, 8,662 GitHub stars shown. Page titles: Home "SignalOps Nine | Experimentation, Feature Flags & Product Analytics Platform"; Pricing "Predictable Pricing – Free Tiers, Enterprise Plans | SignalOps Nine"; About "About SignalOps Nine | Leadership, Mission, Vision"; Blog "The Uplift - Modern Product Development Blog | SignalOps Nine"; Contact "Contact Us | SignalOps Nine"; Careers "Careers at SignalOps Nine | Join Our Team".

## §2 Colour Palette
| Token | Value | Use |
|---|---|---|
| `--white` | `#FFFFFF` | Header, cards |
| `--page` | `#F5F5FA` | Page ground |
| `--navy` | `#0E1B33` | Hero, final CTA, footer |
| `--purple` | `#7C3AED` | Announcement bar, primary buttons, chat bubble |
| `--green` | `#22A06B` | Pricing check marks |
Hero background: purple / blue / teal aurora gradient.

## §3 Typography
Large bold clean sans-serif (stand-in "Inter") for headlines; regular smaller sans for body; small monospace eyebrow labels ("About SignalOps Nine", "For engineers") and placeholder text; medium-weight buttons with arrow icons.

## §4 Layout
Single centred column ~1,300px with large whitespace; sticky header; centred hero with wide dashboard below; three-column product/pricing cards; horizontal logo strip; two-column Cloud / Self-Hosted and contact form; five-column footer.

## §5 Shared chrome
- Announcement bar (purple): "Live Group Demo | Led by a SignalOps Nine technical expert →" and link "Choose Your Date".
- Header: logo, "Products", "Solutions", "Resources" (dropdown buttons), "Pricing", "Docs", GitHub icon "8,662", "Sign In", outline "Book a Demo", solid purple "Start for Free".
- Footer: "SignalOps Nine is the warehouse-native platform for experimentation, feature flags, and product analytics trusted by AI-native product teams at 4,000+ companies worldwide." Social icons (YouTube, GitHub, LinkedIn, X), round badges "AICPA SOC2" and "GDPR". Columns — Product: Feature Flags, Experiments, Product Analytics, MCP Server, Integrations, Agent-Ready, "AI Visual Editor NEW", Pricing. Solutions: Developers, Data Analysts, Product Managers, Growth Teams, Fintech, Healthtech, Edtech, AI Software. Platform: Warehouse Native, Self-Hosted, Security, Compare, Why SignalOps Nine. Resources: Docs, Blog, Podcast, Events, "Product Updates NEW", Games, Slack Community, Insights, Customer Stories, Get Started for Free. Company: About, Careers, Contact Us, Swag Shop, Support, Legal. Bottom: "©2026 SignalOps Nine, Inc.", "Terms of Use", "Privacy Policy".
- Round purple live-chat button bottom right ("Open live chat").

## §6 Home
1. **Hero** (navy + aurora): H1 "Build smarter. Ship safely. Grow at the speed of AI." Sub: a warehouse-native platform for experimentation, feature flags and product analytics. Buttons "Book a Demo", "Start for Free". Three tabs "Experimentation" (selected), "Feature Flags", "Product Analytics" over a large dark dashboard panel.
2. **Trusted by** — "Trusted by 4,000+ companies worldwide"; logo chips (duplicated for a marquee): Quizmint, Sonique, Formwise, Deezo, Mistwind AI, Zephyr, Treatwave, TickUp, Wikiverse, Upstep, Masterclub, Dropnest, Kiln Academy, Metro Times, Operon, Pepto.
3. **Platform / demo** — "One platform for your team and your agents"; "5-minute SignalOps Nine demo"; bullets: ship safely, product analytics, run experiments from templates; buttons "Join a Live Demo", "Play video" (inert).
4. **Three product blocks** — "Experimentation / Faster results, bigger impact / Explore Experimentation"; "Feature Flag Management / Ship fast with a safety net / Explore Feature Flags"; "Product Analytics / Turn data into insights for growth / Explore Product Analytics".
5. **Customer stories** — "Teams shipping today at the speed of AI"; "Read Customer Stories"; carousel "1 / 15": Dropnest — "3 billion" feature evaluations daily; Wikiverse Foundation — "+30%" account creation, "15B+ monthly page views"; Zephyr Airways — "$1MM+" incremental monthly revenue; The Metro Inquirer — "+126%" premium subscriptions; TonightTix — "24%" page view lift; Kiln Academy — "+6.1%" correctness; Odi — "400+" experiments run; Lingotots — "3.5M+" customers benefiting from tests.
6. **Stats / hosting** — "1T+" Feature flag lookups per day; "5x" More experiments; "1/2" The cost of other solutions. "SignalOps Nine Cloud — Instant updates, low maintenance, and warehouse-native." "Start for Free"; "Self-Hosted SignalOps Nine — Same features, same product, 100% on your cloud or on prem." "Download Now".
7. **Integrations** — "Seamlessly integrates with your stack"; built by engineers for engineers; "View All Integrations"; small logo tiles.
8. **Why** — "Why product teams prefer SignalOps Nine"; tabs "Why SignalOps Nine" (selected), "For Engineers", "For Data Teams", "For Product Managers"; items "Built for AI-native development", "Warehouse-native architecture", "Open source and transparent", "Self-hosted option for total control", "Powerful & flexible statistical model"; "Speed and scale at half the cost" + "Plans & Pricing".
9. **The latest uplift** — four cards: "The Rivalab hack and what it means for experimentation platform security" (Experiments); "What 50 experimentation leaders had to say about the value of being wrong" (The Edge Podcast); "Why migrate from a legacy tool to SignalOps Nine" (Guides); "Why summing your experiment wins overstates impact" (Experiments).
10. **SDKs** — "Framework compatible SDKs"; "24+ SDKs designed for modern apps and websites with 50% smaller SDKs, zero network calls, plus serve…" (cut); "Start for Free", "View Docs"; "Select Stack" dropdown (HTML, JavaScript, React, Vue, Kotlin, Flutter, Swift, React Native, Node.js, Next.js, PHP, Ruby, Python, Java, Go, Rust); code snippet "HTML Script Tag"; "Read the Docs".
11. **Testimonials** — carousel "1 / 14" with Previous slide / Next slide; first: "SignalOps Nine was a game-changer for our speed. We can launch new test iterations without code changes" — Alejandra Marín, Engineering Manager, Lingotots. Others: Alex Kessler (Dropnest), Adam Bosco (Wikiverse), Kelli Hart (Kiln Academy), Merrick Ahn (Zephyr Airways), Diego Acosta (Upstep).
12. **Final CTA** (dark) — "Ready to ship faster?" "No credit card required. Start with feature flags, experimentation, and product analytics — free." "Get Started", "Book a Demo".

## §7 Pricing
H1 "Learn faster with predictable pricing"; tabs "Cloud" (selected) / "Self-Hosted". Cards: Starter — "Free", "No credit card required", "Up to 3 users", "1 project", "Unlimited feature flags", "Unlimited experiments", "Unlimited traffic"; Pro — "$40" "/ seat / month", "Up to 30 users", "3 projects"; Enterprise — "Custom", "Pricing tailored to your scale and licensing requirements". Then "SignalOps Nine Managed Warehouse"; "Compare Cloud Plans" (limits "2M events/mo (then $30/M)", "2M/mo (then $10/M)" CDN requests, "20GB/mo (then $1/GB)" CDN bandwidth); "Compare SignalOps Nine" vs Rival A, Rival B, Rival C; trusted-by; testimonials; "FAQs" with tabs Plans and Billing, Product Capabilities, Security & Enterprise (first question "Does SignalOps Nine really have a free plan?"); "Ready to ship faster?".

## §8 About
Dark hero, eyebrow "About SignalOps Nine", H1 "Ship with confidence backed by your data", button "Join our team". Trusted-by; "Our mission"; "Our vision"; "SignalOps Nine leadership": Graham Mallory (Co-Founder & CEO), Jerome Dalton (Co-Founder & CTO), Augustin Allen (Head of Technical Support), Cristina Diaz (Head of Customer Success), Ryan Mercer (Chief Revenue Officer), Jennifer Pham (Head of Operations), Lukas Sandvik (Head of Experimentation), Ashley Stirling (Chief Marketing Officer). "Our story" (founders met at a learning startup; founded 2020; "4,000 companies process more than 1 trillion event lookups"). "Our philosophy": "Your data should stay yours", "Transparency builds trust", "Your tools should feel custom-built", "Cost per experiment should decline with scale". "SignalOps Nine investors" — backed by the firms behind leading consumer and fintech companies. Testimonials; final CTA.

## §9 Blog
H1 "The Uplift Blog", "Subscribe". Featured post: "The Rivalab hack and what it means for experimentation platform security", Jerome Dalton, "Nov 18, 2026", "5 min read". "Filter results": "Featured" checked, dropdown "All Topics…" (Experiments, Feature Flags, Analytics, AI, Platform, Data Science, The Edge Podcast, Guides, Releases, Product Updates), "Search...". Posts (Jul–Nov 2026): "What teams really want when they build an in-house experimentation platform" (Jake Hollis, November 25, 2026); "Everything you can do with SignalOps Nine for free" (Jack Varga, November 20, 2026); "PayWell's $180 million experimentation win" (September 30, 2026); "SignalOps Nine 5.2: Interleaving experiments and Human in the Loop for agents" (November 3, 2026).

## §10 Contact
H1 "We're here to help". "Have a question about SignalOps Nine? Complete the form and we'll put you in touch with the right person or resource." chips "Ship faster", "Build smarter", "Accelerate growth". Form: "First name*", "Last name", "Business email*", "Company name", "Reason for contacting us today*" (Please Select / Talk to Sales / Technical Support / Billing Support / Partner Ecosystem / Other), "How can we help?", "Privacy Notice", "Submit" (inert). Below: "Need technical help?" — "Join our community" ("5,000 users…", "Join Slack"), "Ask the docs" ("Go to Docs"); "Predictable pricing, flexible plans for every team" ("See Pricing & Plans"); "Supporting billions of feature evaluations daily" with a 9-item customer carousel.

## §11 Careers
Dark hero, eyebrow "For engineers", H1 "Join our team", "See open positions". Fully remote team building feature flagging, experimentation and product analytics. Trusted-by. "Our values": Continuous growth, Mutual respect, Diversity, Humanity, Creativity. "Why work at SignalOps Nine": "Rewarding technical challenges — Solve complex problems at scale with a modern tech stack"; "Equity & ownership — We offer generous equity in a fast-growing company"; "Remote-first — 100% remote work from anywhere"; "Unlimited PTO and great benefits — Unlimited vacation time, comprehensive insurance, paid parental leave, and more"; "Off-sites"; "Open source". Second "Join our team" with "See open positions" and a team photo panel. No individual job listings.

## §12 Interactions
Logo marquee; carousels with Previous / Next; tab switches; dropdown menus; hash routing. No scroll-reveal timing was observed.

## Responsive
Only desktop 1919×998 was observed. Below 900px stack columns and hide the header links behind a menu button.

## What Does Not Exist
No loader, no autoplay video, no cookie dialog, no 404, no individual job postings.

## Build
One self-contained `index.html`, inline CSS / JS, hash routing, text-chip logos, CSS dashboard placeholder.

## Verify
- Six routes render with exact headlines and the placeholder anomaly.
- Pricing numbers and overage figures exact.
