# REPLICA PROMPT — Stackline Digital (FINAL)

- Website: https://stacklinedigital.example
- Site type: Company profile / SaaS enterprise AI, multi-page
- Observation date: Thursday 26 Nov 2026, ~08:35–08:43 +03 (Asia/Riyadh), desktop browser, Environment 1, live observation by Agot
- Source: `~/workspace/replika-website-270/inspeksi-visual-batch13-2026-11-26.md`, section "## Stackline Digital"
- Number: #62, batch 13, 2145-template project
- Note: all hex values are visual estimates, not values from the stylesheet.

## ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends — able to analyze and rebuild a website to match the original exactly 1:1.

## GOAL

Rebuild the Stackline Digital website (https://stacklinedigital.example) so it matches the original EXACTLY 1:1 — appearance, text, numbers, colors, layout, components, animations, and behavior — without adding, changing, or "improving" anything.

## GROUND RULES

1. This is a rebuild task, not an audit. Record facts, then BUILD from those notes.
2. Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
3. Do not assume the site's shape. Follow what EXISTS on the site.
4. What is copied is the site's own DESIGN + CONTENT (text, numbers, images, structure). The replica is for learning and design reference only, not to be published as another product.
5. COPY TEXT VERBATIM. Do not paraphrase, summarize, change capitalization, or change punctuation. Do not fix typos. Do not change numbers, prices, or dates.
6. DO NOT ADD ANYTHING: no extra section, page, text, button, form, popup, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration that is not in the specification.
7. DO NOT CHANGE THE INTERACTION MODEL. If the original shows all rows at once, do not make an accordion. If the original is a carousel, do not make it scroll-pinned. If the original uses pagination, do not make infinite scroll.
8. DO NOT CHANGE PAGE ARCHITECTURE. A multi-page site stays multi-page.
9. DO NOT MOVE ELEMENTS. A date that belongs to a section stays in that section.
10. DO NOT CHANGE FONT WEIGHT. If the original is medium, do not make it extra-bold.
11. DO NOT FREEZE TRANSIENT ANIMATIONS. Scramble/glitch text must end as readable normal text.
12. If a detail is uncertain, pick the version closest to the original, DO NOT INVENT, and write it in the NOT YET CERTAIN section.

## 1. IDENTITY

- Site name: Stackline Digital
- URL: https://stacklinedigital.example
- Site type: Company profile / SaaS enterprise AI, multi-page
- Observation date: Thursday 26 Nov 2026, ~08:35–08:43 +03, desktop browser, Environment 1, live observation by Agot

## 2. SITEMAP

Multi-page. Pages to replicate: homepage + North + Pricing + About + Blog.

- Homepage — https://stacklinedigital.example — title: "Enterprise AI: Private, Secure, Customizable | Stackline Digital"
- North — https://stacklinedigital.example — title: "North 2 | Enterprise AI Without Compromises | Stackline Digital"
- Pricing — https://stacklinedigital.example — title: "Pricing | Secure and Scalable Enterprise AI | Stackline Digital"
- About — https://stacklinedigital.example — title: "About Our Company | Stackline Digital"
- Blog — https://stacklinedigital.example — title: "The Stackline Digital Blog"
- There is no separate Contact page — "Contact sales" leads to a demo/request form.
- Pages NOT opened (Product Overview, Compass, Command, Transcribe, Embed, Rerank, Aya, Parse, North Small Translate, Models Overview, Customization, Customer Stories, Developers, Documentation, LLM University, Help Center, Research, Partners, Events, Webinars, Careers, Newsroom, Legal Center, Trust Center, Privacy Policy, Terms of Use, footer industry/solutions/deployment pages) — not verified; in the replica they are represented by an honest `not-observed.html` placeholder.
- "Sign in" — not opened (outside observation scope).

## 3. COLOR PALETTE

Visual estimates from screenshots:

- Main background: white
- Main text: black / very dark grey
- Secondary text: medium grey
- Green accent: textured band above the footer (green, visual estimate); other accents not recorded with certainty
- Footer: black (dark background), white Stackline Digital mark
- Cards/panels: white with thin light-grey borders (visual estimate)
- Cookie banner: white card
- All hex values are visual estimates, not values from the stylesheet.

## 4. TYPOGRAPHY

- Font: clean modern sans-serif (exact typeface not recorded)
- Hero H1: large, bold, left-aligned: "Your AI. Your rules."
- Section H2: large, bold, left-aligned
- Body text: regular, left-aligned
- Small labels / eyebrows: "NORTH" (North page), article category labels ("Product Launch", "Enterprise AI", "Glossary"), tab labels ("ADVANCED SEARCH AND RETRIEVAL", "GENERATIVE AI WITH GUARDRAILS", "WORKFLOW AUTOMATION")
- Exact font weights not recorded; do not use extra-bold

## 5. GENERAL LAYOUT

- Centered container with side padding; sections stacked vertically top to bottom
- Header, one row: "Stackline Digital" logo left, nav center, "Sign in" and "Request a demo" right
- Hero: text left/top, large North interface screenshot visual below it
- Client logo row full-width, logo set duplicated (marquee)
- Article cards 3 columns; capability cards 8 items (grid); "Accelerate impact and outcomes" cards 3 columns
- Black multi-column footer + textured green band above it + white Stackline Digital mark
- Corner radius: small–medium (visual estimate); shadows: light or none (not recorded with certainty)

## 6. SECTION ORDER PER PAGE

### Homepage (index.html)

1. Header
2. Hero — "Your AI. Your rules."
3. "Organizations that trust us" (logo marquee + "Pause animation")
4. "North 2: Enterprise AI without compromises" (3 article cards)
5. "More mindspace, less mayhem" (8 capabilities)
6. "Accelerate impact and outcomes" (Discover / Create / Automate)
7. "Put AI to work" (tabs Legal / Sales / Finance / Operations)
8. "Private. Secure. Compliant." (4 points)
9. "Why enterprises and innovators choose Stackline Digital" (testimonial carousel)
10. "News and insights" (3 articles + pagination "1", "2")
11. "Ready to put AI to work?" (demo CTA)
12. Footer
13. Cookie banner (bottom right, all pages)

### North (north.html)

1. Header
2. Hero — eyebrow "NORTH", H1 "North 2: Enterprise AI without compromises", links "Learn more", "Contact sales"
3. Video thumbnail "Introducing North 2" + "Play video" button
4. "Organizations that trust us"
5. "More mindspace, less mayhem"
6. "Accelerate impact and outcomes"
7. "Put AI to work"
8. "Private. Secure. Compliant."
9. "Why enterprises and innovators choose Stackline Digital"
10. "News and insights"
11. Form "Accelerate your AI roadmap" ("Request access" button)
12. Footer + cookie banner

### Pricing (pricing.html)

1. Header
2. Hero — H1 "Empower your team to put AI to work", links "Contact sales", "Explore private deployments"
3. Price tabs: "Workplace systems", "Generative models", "Advanced retrieval models", "Coding models"
4. Section "Model Vault" + table "Model Vault Pricing"
5. "Frequently asked questions"
6. "Why enterprises and innovators choose Stackline Digital" (Fujitsu quote)
7. Demo form "Ready to put AI to work?" ("Submit" button)
8. Footer + cookie banner

### About (about.html)

1. Header
2. Hero — H1 "Where enterprise AI meets real-world purpose"
3. "OUR MISSION"
4. "OUR STORY" — "From Toronto startup to enterprise AI" (timeline 2019 / 2021–2024 / 2022 / 2025–PRESENT)
5. Geoffrey Hinton quote
6. "Meet our team" (Founders + executives)
7. "Born in Canada 🇨🇦 Building worldwide" (office list)
8. "Want to help build the future of enterprise AI?" — "Join us"
9. "News and insights"
10. "Ready to put AI to work?" — "Request a demo"
11. Footer + cookie banner

### Blog (blog.html)

1. Header
2. Hero — H1 "Blog", categories + "Open blog search" button
3. Featured articles (4 articles)
4. Carousel "Product launches" (7 articles)
5. "EXPLORE BY TOPIC" (8 topics)
6. "Browse all posts" (pagination up to page 32)
7. Footer + cookie banner

## 7. PER SECTION

### 7.1 Header (all pages)

- Logo: "Stackline Digital"
- Nav: "Products", "Solutions", "Resources", "Blog", "Research", "Company", "Sign in", "Request a demo"
- Nav dropdown contents not recorded (not opened)

### 7.2 Homepage hero

- H1: "Your AI. Your rules."
- Subtext: "Unify security, intelligence, governance, and control in Stackline Digital's agentic AI platform that runs where your data lives."
- Hero links (not buttons): "Read the announcement", "Explore North"
- Hero text: "North 2 is Stackline Digital's biggest upgrade yet — unifying enterprise-grade security, intelligence, cost governance, and full-stack control into a single agentic AI platform that runs wherever your data lives."
- Hero visual: screenshot of the North interface. Example content inside it: "Q3 Revenue Analysis", "$127.5m", "$85.2m", "$42.3m", "$12.8m" — this is EXAMPLE DATA in the screenshot, not pricing; label it "example data" in the build.

### 7.3 "Organizations that trust us"

- Logo row: "Oracle", "LG CNS", "Ottawa", "Royal Bank of Canada", "Northwell", "Perplexity", "Bell", "S&P Global", "AON", "Jazz", "Fujitsu", "Nubank", "Notion", "Amdocs", "Accenture", "Daiwa Securities Group", "TD", "World Economic Forum"
- Set duplicated on the page (scrolling marquee); "Pause animation" button exists.

### 7.4 "North 2: Enterprise AI without compromises" (homepage)

- Text: "North 2 is Stackline Digital's biggest upgrade yet — unifying enterprise-grade security, intelligence, cost governance, and full-stack control into a single agentic AI platform that runs wherever your data lives."
- Three cards:
  - "Introducing North Automations: Intelligent workflow orchestration", "JUL 27, 2026", "Product Launch", "Enterprise AI"
  - "North 2: Enterprise AI without compromises", "OCT 05, 2026", "4 MIN READ"
  - "Introducing North Mini Code: Stackline Digital's first model for developers", "JUN 09, 2026", "3 MIN READ"

### 7.5 "More mindspace, less mayhem"

- Text: "North sets the standard for business performance by helping teams automate work and accelerate decisions that drive results — all in one scalable, secure workspace."
- Eight capabilities (each with a "Learn more" link):
  - "Agents" — "Empower agents with your organization's knowledge — wherever its stored."
  - "Automations" — "Build automations with natural language and monitor with analytics."
  - "Skills" — "Reusable capabilities agents can call on, so no employee wastes time rebuilding logic."
  - "Libraries" — "Shared knowledge and assets the whole org can draw from."
  - "Applications" — "Prototype and ship decks, dashboards, documents, and apps from chat."
  - "Memory" — "Keep context, instead of starting cold every time."
  - "Guardrails" — "Control where and how users interact with AI — and when flags need to be raised."
  - "Admin" — "Your control panel for managing at a systems-level, down to users and agents."

### 7.6 "Accelerate impact and outcomes"

- Text: "Enable seamless human-agent collaboration, automate routine tasks, and transform fragmented data into actionable insights."
- Three tabs/cards (each with "Start instant demo"):
  - "ADVANCED SEARCH AND RETRIEVAL" / "Discover" — "From basic Q&A to complex decision making, North surfaces verifiable insights grounded in your company's unique knowledge graph."
  - "GENERATIVE AI WITH GUARDRAILS" / "Create" — "Create applications, generate summaries, and produce tables and charts instantly, supported with tools, skills, memory, and libraries to work more efficiently."
  - "WORKFLOW AUTOMATION" / "Automate" — "Deploy and share AI agents and automations across teams to eliminate tedious tasks and accelerate complex workflows."

### 7.7 "Put AI to work"

- Text: "No matter the team, and no matter the task, North frees your teams to focus on the work that propels your business forward."
- Tabs: "Legal", "Sales", "Finance", "Operations"
- Legal card: "Optimizing legal operations" — "Accelerate contract review and redlining, ensure compliance, and uncover insights from large volumes of data to improve accuracy and reduce risk."
- Contents of the Sales / Finance / Operations tab panels not recorded (not opened).

### 7.8 "Private. Secure. Compliant."

- Text: "This is what enterprise-ready AI looks like"
- Four points:
  - "Secure by design" — "Safeguard sensitive data with a zero-trust security framework, precise access controls, and audit-ready visibility."
  - "Fully customizable" — "Design and deploy agent-powered workflows tailored to your team's tools, processes, and objectives."
  - "Natively interoperable" — "Connect North to existing tools, data, and monitoring systems with flexible APIs and built-in connectors."
  - "Privately deployable" — "Run North in your own VPC, on-prem environment, or through Stackline Digital's secure Model Vault inference platform."
- Link: "Learn more"

### 7.9 "Why enterprises and innovators choose Stackline Digital" (testimonial carousel)

- Buttons "Previous" / "Next"
- First quote shown: "North gives enterprises a secure, practical foundation for turning agentic AI into real business value. Our experience using North within LG CNS and bringing it to customers across Korea has reinforced our confidence in its ability to scale intelligent automation across the enterprise." — "Yohan Jin, Head of AI Center"
- Contents of later slides not recorded (not opened).

### 7.10 "News and insights" (homepage)

- "Introducing North Automations: Intelligent workflow orchestration", "JUL 27, 2026", "Product Launch", "Enterprise AI"
- "Introducing North: The next era of enterprise AI", "AUG 06, 2025", "6 MIN READ"
- "Defining AI automation: A new kind of workplace", "JUN 13, 2025", "13 MIN READ", "Enterprise AI", "Glossary"
- Pagination "1", "2"

### 7.11 "Ready to put AI to work?" (homepage + About)

- "Request a demo and see how Stackline Digital's secure and private AI platform can unlock productivity for your team"
- "See how Stackline Digital's AI models can accommodate your specific enterprise use cases"
- "Determine the best deployment options for your enterprise"
- "Learn how Stackline Digital can swiftly move AI into production"
- About: only "Request a demo" recorded.

### 7.12 Footer (all pages)

- Black, textured green band above it; white Stackline Digital mark.
- Column "Platforms" — "North", "Compass", "Product Overview"
- Column "Models" — "Command", "Transcribe", "Embed", "Rerank", "Aya", "Parse", "North Small Translate", "Models Overview", "Customization", "Pricing"
- Column "Industries" — "Financial Services", "Public Sector", "Telecommunications", "Technology", "Energy and Utilities", "Healthcare", "Life Sciences", "Manufacturing", "Solutions Overview"
- Column "Deployment" — "Model Vault", "Private Deployments", "Security", "Deployment Options"
- Column "Resources" — "Blog", "Customer Stories", "Developers", "Documentation", "LLM University", "Help Center"
- Column "Connect" — "Research", "Partners", "Events", "Webinars"
- Column "Company" — "About", "Careers", "Newsroom"
- Column "Legal" — "Legal Center", "Trust Center", "Privacy Policy", "Terms of Use"
- Social: "LinkedIn", "X", "Instagram", "Discord", "Reddit", "Youtube", "Email"
- Bottom: "Stackline Digital ©2026", "Manage Cookies", "English"

### 7.13 Cookie banner (all pages)

- Bottom right, white card, no heading.
- Body (verbatim): "We and our partners use cookies, scripts and certain similar technologies ("Cookies") to collect data from visitors to this site, including IP address, clicks, and other details about them and their use of the site and other sites. This helps us operate site features, identify visitors, understand use of our site, and provide personalized advertisements on and off our site, including ads based on your browsing habits. Click "Accept all" to accept all Cookies, or use another button to adjust the optional ones. See our Privacy Policy."
- Buttons/links: "Accept all", "Reject optional", "Settings" (with a "Privacy Policy" link inside the text).
- No cookie button was clicked; the "Settings" dialog was not opened. The footer also has a "Manage Cookies" button (not clicked).

### 7.14 North page (/north)

- Title: "North 2 | Enterprise AI Without Compromises | Stackline Digital"
- Eyebrow: "NORTH"
- H1: "North 2: Enterprise AI without compromises"
- Subtext: "North 2 is Stackline Digital's biggest upgrade yet — unifying enterprise-grade security, intelligence, cost governance, and full-stack control into a single agentic AI platform that runs wherever your data lives."
- Links: "Learn more", "Contact sales"
- Video: one thumbnail "Introducing North 2" with a circular "Play video" button (play triangle) in the middle; no autoplay (static thumbnail on load); duration not recorded; video not played.
- Sections: same as homepage (§7.3, §7.5–§7.10) + form "Accelerate your AI roadmap" (see §9).
- Pricing: none visible.

### 7.15 Pricing page (/pricing)

- Title: "Pricing | Secure and Scalable Enterprise AI | Stackline Digital"
- H1: "Empower your team to put AI to work"
- Subtext: "Move from proof of concept into production with our enterprise-ready AI solutions — private, secure, and built to work with your existing systems."
- Buttons/links: "Contact sales", "Explore private deployments"
- Tabs: "Workplace systems", "Generative models", "Advanced retrieval models", "Coding models"
- The page states "All prices in USD. Pricing does not indicate GPU availability." — in the BUILD write "$" only, NEVER write "USD" (see difference report).
- Workplace systems tab: "North" — "Custom pricing"; "Compass" — "Custom pricing"; "North AI Workspace: Enterprise-grade agentic AI platform for the modern enterprise" and "Compass: Intelligent search & discovery built for the enterprise", both "Contact sales".
- Generative models tab (per 1M tokens, input / output): "Command A" $2.50 / $10.00; "Command A Vision" $2.50 / $10.00; "Command A Translate" $1.50 / $2.50; "Aya Expanse 8B" $0.50 / $1.50; "Aya Expanse 32B" $0.50 / $1.50; "Aya Vision 8B" $0.50 / $1.50; "Aya Vision 32B" $0.50 / $1.50; "North Small Translate" $0.10 / $0.30; "Command R7B" $0.0375 / $0.15; "Command R+" $2.50 / $10.00.
- Legacy (FAQ): "Command pricing is $1.00/1M tokens for input and $2.00/1M tokens for output"; "Command-light pricing is $0.30/1M tokens for input and $0.60/1M tokens for output"; "Command R 03-2024 pricing is $0.50/1M tokens for input and $1.50/1M tokens for output"; "Command R+ 04-2024 pricing is $3.00/1M tokens for input and $15.00/1M tokens for output"; "Command R+ 08-2024 pricing is $2.50/1M tokens for input and $10.00/1M tokens for output"; "Aya Expanse models (8B and 32B) on the API are charged at $0.50/1M tokens for input and $1.50/1M tokens for output".
- Advanced retrieval models tab: "Embed v4" $0.12 / 1M tokens; "Embed v4.0" $0.12 / 1M tokens; "Embed Multilingual v3.0" $0.12 / 1M tokens; "Embed English v3.0" $0.12 / 1M tokens; "Embed English Light v3.0" $0.06 / 1M tokens; "Rerank 3.5" $2.00 / 1,000 searches; "Rerank 3.0" $2.00 / 1,000 searches; "Rerank 2.0" $2.00 / 1,000 searches; "Rerank 1.0" $2.00 / 1,000 searches.
- Coding models tab: "North Mini Code" — "API key $0 / Free", "Model download $0 / Free"; "30B total; 3B active parameter efficiency", "Privately deployable", "Apache 2.0".
- Section "Model Vault": "Model Vault is our dedicated, fully managed platform to run Stackline Digital's latest models, alongside leading open models in your own dedicated environment.", "Pricing is based on the GPUs your model runs on and the number of replicas."
- Table "Model Vault Pricing" (On-Demand Hourly Price (/GPU) / Promotional Hourly Price (through March 31 '27)): "L4 24GB*" $3.00 / $1.00; "A100 40GB" $3.25 / $2.25; "A100 80GB" $3.50 / $2.25; "MI300X 192GB" $6.00 / $4.00; "H100 80GB" $6.25 / $4.25; "H200 141GB" $7.25 / $5.50; "H100 80GB" (Model Vault Encrypted, with Confidential Compute) $9.00 / $4.25; "B200 192GB" $9.75 / $8.00; "B200 192GB" (Encrypted) $12.00 / $8.00; "GB200 192GB" $12.50 / $10.00.
- Model Vault notes: "Reserved capacity available.", "Monthly and annual commit pricing available. Further promotional pricing available for…", "Fixed or Flex pricing plans available".
- FAQ ("Frequently asked questions"): "How do I inquire about model customization and private deployment?", "How do I get a Trial API key?", "How do I get a Production API key?", "Where do I find pricing for our legacy models?" (answers not recorded).
- "Why enterprises and innovators choose Stackline Digital" — Fujitsu quote from "Vivek Mahajan, Corporate Vice President, CTO and CPO" (quote text not recorded in the inspection report).
- Demo form "Ready to put AI to work?" (see §9).

### 7.16 About page (/about)

- Title: "About Our Company | Stackline Digital"
- H1: "Where enterprise AI meets real-world purpose"
- Subtext: "Stackline Digital builds foundational models and AI solutions that help teams turn everyday effort into extraordinary impact."
- "OUR MISSION" — "We believe AI's highest purpose is to enhance human wellbeing. We're committed to realizing that potential by empowering businesses to scale innovation, boost productivity, and drive progress that reaches everyone."
- "OUR STORY" — "From Toronto startup to enterprise AI":
  - "2019" / "Foundations" — "Stackline Digital was founded in 2019 in Toronto with a bold vision: to do whatever it takes to scale intelligence…"
  - "2021 – 2024" / "Early growth" — "Between 2021 and 2024, we secured four major funding rounds (Series A through D), raising nearly $1 billion."
  - "2022" / "Research focus" — "In 2022, we launched Stackline Digital Labs, our open science initiative for solving complex machine learning problems… Today, Stackline Digital Labs has 4,500+ community members and has published over 100 research papers."
  - "2025 – PRESENT" / "Agentic AI for the enterprise" — "In 2025, we launched North, our turnkey AI platform for workplace productivity."
  - (Three story paragraphs were truncated in the browser text extraction; truncated words are written complete with "…" per the inspection report.)
- Quote from "Geoffrey Hinton", "2024 Nobel Laureate in Physics", "University Professor Emeritus, Computer Science, University of Toronto": "Very large language models are now giving computers a much better understanding of human communication…"
- "Meet our team" — Founders: "Aidan Gomez" ("Co-founder and CEO"), "Nick Frosst" ("Co-founder"), "Ivan Zhang" ("Co-founder"); executives: "Joelle Pineau" ("Chief AI Officer"), "François Chadwick" ("Chief Financial Officer"), "Frank O'Dowd" ("Chief Revenue and Commercial Officer"), "Phil Blunsom" ("Chief Technology Officer"), "Jaya Baloo" ("Chief Information Security Officer"), "Nora Beatty" ("SVP, People Operations"), "Melika Carroll" ("SVP, Corporate Affairs"), "Ondrej Vlcek" ("SVP, Stackline Digital Cyber").
- "Born in Canada 🇨🇦 Building worldwide" — offices: "Toronto", "London", "Berlin", "Paris", "Montreal", "Ottawa", "New York", "Seoul", "Prague", "San Francisco".
- "Want to help build the future of enterprise AI?" — "Join us".
- "News and insights" (article contents on the About page not recorded).
- "Ready to put AI to work?" — "Request a demo".
- Pricing: none (only the funding figure "raising nearly $1 billion" and the blog headline "Stackline Digital advances C$4 billion commitment…" — not product pricing).
- Form: none visible. Video: none visible.

### 7.17 Blog page (/blog)

- Title: "The Stackline Digital Blog"
- H1: "Blog"
- Subtext: "Keep up-to-date on the latest company news, product launches, and industry insights."
- Categories: "Enterprise AI", "Research", "AI for Developers", "Product Launch", "Company News"; "Open blog search" button (not opened).
- Featured:
  - "Stackline Digital Expands Its Sovereign AI Platform with AISLE and cubic", "NOV 13, 2026", "4 MIN READ", "Company News", "Sovereign AI"
  - "AI readiness assessment: Is your enterprise prepared?", "NOV 23, 2026", "10 MIN READ"
  - "Crunchbase in North: Private market signals for growth-stage companies", "NOV 17, 2026", "2 MIN READ"
  - "Video intelligence: Make every moment in your video library searchable", "NOV 16, 2026", "4 MIN READ"
- Carousel "Product launches":
  - "Introducing Rerank 5: precise, efficient enterprise document retrieval", "OCT 21, 2026", "8 MIN READ"
  - "North 2: Enterprise AI without compromises", "OCT 05, 2026", "4 MIN READ"
  - "Introducing Embed 5—A new family of frontier embedding models", "SEP 30, 2026", "7 MIN READ"
  - "Compass is coming to the cloud", "SEP 25, 2026", "5 MIN READ"
  - "Introducing North Small Translate: A leading sovereign open-weight machine translation model", "SEP 10, 2026", "5 MIN READ"
  - "Introducing Parse: Enterprise document intelligence at scale", "AUG 27, 2026", "5 MIN READ"
  - "Introducing North Automations: Intelligent workflow orchestration", "JUL 27, 2026", "3 MIN READ"
- "EXPLORE BY TOPIC": "Technology", "Financial Services", "Healthcare & Life Sciences", "Manufacturing", "Energy & Utilities", "Public Sector", "Partner", "Secure AI"
- "Browse all posts" — pagination up to page 32 ("Go to page 2", "Go to page 3", "Go to page 32").
- Pricing: none as product pricing. Form: none. Video: none visible (the "Video intelligence" article is only an image/link).

## 8. COMPONENTS & INTERACTIONS

- Logo marquee "Organizations that trust us": duplicated logo set, scrolling; "Pause animation" button stops the marquee; speed/duration not recorded
- Testimonial carousel: manual "Previous" / "Next" controls; auto-advance not recorded; contents of slides beyond the first not recorded
- Article carousels on homepage and North/Blog: manual "Previous" / "Next" controls; auto-advance not recorded
- Tabs "Put AI to work": tabs "Legal", "Sales", "Finance", "Operations"; Legal card verified; non-default panel contents not recorded
- Pricing tabs: 4 tabs switch the price-table panel; transition duration not recorded
- Tabs/cards "Accelerate impact and outcomes": "Discover" / "Create" / "Automate", each with "Start instant demo"; whether they switch panels on click not recorded
- Blog pagination: "1", "2" … "Go to page 32"; contents of pages 2–32 not recorded
- Cookie banner: appears bottom right on every page; buttons "Accept all", "Reject optional", "Settings" not clicked; "Settings" dialog contents not recorded
- Video thumbnail "Introducing North 2" (North page): panel + circular "Play video" button; no autoplay; not clicked — playback/duration not recorded; in the build it is NOT a video element
- First load: white empty hero area, then the hero image appears (image-loading behavior, NOT a loader)
- Scroll reveal: sections appear on scroll; timing not recorded
- Pricing demo form + North form: visible only, not filled/submitted; validation & submit behavior not recorded
- Hover effects: not measured
- No loader, no other pop-up/modal, no video element on homepage/Pricing/About/Blog

### §8A — Gerakan individual

Ringkasan §8A: Total: 39 gerakan. Terverifikasi (V): 11 gerakan. Belum teramati (B): 19 gerakan/elemen. Tidak ada di situs (X): 9 elemen. Terdokumentasi: 11 gerakan. Belum teramati: 28 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| V1 | Marquee baris logo "Organizations that trust us" bergeser (scroll) | Waktu berlalu / load halaman | Set logo yang diduplikasi bergeser horizontal seperti marquee | 69000ms (69 detik) linear infinite — inline `style="--marquee-duration:69000ms"` pada elemen ticker homepage; keyframes `marquee` di CSS | V |
| V2 | Tombol "Pause animation" menghentikan marquee logo | Klik "Pause animation" | Marquee berhenti bergerak | tidak tercatat | V |
| V3 | Carousel testimoni "Why enterprises and innovators choose Stackline Digital" berganti slide | Klik "Previous" / "Next" | Kutipan testimoni berganti | tidak tercatat | V |
| V4 | Carousel artikel homepage "News and insights" berganti | Klik "Previous" / "Next" | Kartu artikel berganti | tidak tercatat | V |
| V5 | Carousel artikel halaman North / Blog berganti | Klik "Previous" / "Next" | Kartu artikel berganti | tidak tercatat | V |
| V6 | Gambar hero muncul setelah area putih kosong di load pertama | Load halaman pertama | Area bawah header putih kosong, lalu gambar hero (1824×751) ter-render | tidak tercatat | V |
| V7 | Scroll reveal — section muncul saat halaman di-scroll | Scroll halaman | Konten section ter-render/muncul saat scroll | tidak tercatat | V |
| V8 | Tab "Put AI to work" tampil (Legal / Sales / Finance / Operations); kartu Legal terlihat | Load halaman | Empat tab tampil; kartu "Optimizing legal operations" terlihat | tidak tercatat | V |
| V9 | Tab Pricing (Workplace systems / Generative models / Advanced retrieval models / Coding models) mengganti panel harga | Klik tab | Panel tabel harga berganti sesuai tab | tidak tercatat | V |
| V10 | Pagination blog "1", "2" … "Go to page 32" tampil | Load halaman Blog | Nomor halaman tampil; halaman 1 aktif | tidak tercatat | V |
| V11 | Cookie banner muncul di kanan bawah setiap halaman | Load halaman | Kartu putih tanpa heading muncul di kanan bawah | tidak tercatat | V |
| B1 | Durasi / easing marquee baris logo | Waktu berlalu | Kecepatan dan easing putaran marquee — tidak diukur | 69000ms (69 detik) linear infinite — inline `style="--marquee-duration:69000ms"` pada elemen ticker homepage; keyframes `marquee` di CSS | B |
| B2 | Durasi / easing transisi carousel testimoni | Klik "Previous" / "Next" | Durasi dan easing pergantian slide — tidak diukur | tidak tercatat | B |
| B3 | Durasi / easing transisi carousel artikel | Klik "Previous" / "Next" | Durasi dan easing pergantian kartu artikel — tidak diukur | tidak tercatat | B |
| B4 | Auto-advance carousel testimoni | Waktu berlalu | Apakah carousel berputar sendiri tanpa klik — tidak tercatat | tidak tercatat | B |
| B5 | Auto-advance carousel artikel | Waktu berlalu | Apakah carousel berputar sendiri tanpa klik — tidak tercatat | tidak tercatat | B |
| B6 | Durasi / easing scroll-reveal section | Scroll halaman | Timing kemunculan konten section — tidak diukur | tidak tercatat | B |
| B7 | Durasi / easing transisi tab "Put AI to work" | Klik tab Legal / Sales / Finance / Operations | Durasi dan easing pergantian panel tab — tidak diukur | tidak tercatat | B |
| B8 | Durasi / easing transisi tab Pricing | Klik tab Pricing | Durasi dan easing pergantian panel harga — tidak diukur | tidak tercatat | B |
| B9 | Efek hover pada link / tombol / kartu | Hover | Efek hover — tidak diukur | tidak tercatat | B |
| B10 | Isi slide testimoni di luar slide pertama | Klik "Next" | Kata-kata slide testimoni berikutnya — tidak dibuka, tidak tercatat | tidak tercatat | B |
| B11 | Isi panel tab Sales / Finance / Operations | Klik tab non-default | Isi panel tab selain Legal — tidak dibuka, tidak tercatat | tidak tercatat | B |
| B12 | Apakah Discover / Create / Automate berganti panel saat diklik | Klik Discover / Create / Automate | Apakah ketiganya tab yang berganti panel atau kartu statis — tidak diklik, tidak tercatat | tidak tercatat | B |
| B13 | Perilaku klik "Start instant demo" | Klik "Start instant demo" | Tujuan dan isi demo — link tidak diklik, tidak tercatat | tidak tercatat | B |
| B14 | Playback / durasi setelah klik "Play video" thumbnail "Introducing North 2" | Klik "Play video" | Video tidak diputar saat observasi; durasi tidak tercatat | tidak tercatat | B |
| B15 | Perilaku tombol "Open blog search" | Klik "Open blog search" | Tombol tidak dibuka; isi pencarian tidak tercatat | tidak tercatat | B |
| B16 | Isi dialog "Settings" cookie dan tombol footer "Manage Cookies" | Klik "Settings" / "Manage Cookies" | Keduanya tidak diklik; isi dialog tidak tercatat | tidak tercatat | B |
| B17 | Validasi & submit form (form demo Pricing, form "Accelerate your AI roadmap" North) | Isi field lalu submit | Perilaku validasi dan apa yang terjadi setelah submit — form tidak diisi/dikirim | tidak tercatat | B |
| B18 | Layout mobile / tablet | Viewport sempit | Layout responsif — hanya desktop yang diamati, tidak tercatat | tidak tercatat | B |
| B19 | Isi di balik "Sign in" | Klik "Sign in" | Tidak sign-in; isi di baliknya tidak tercatat | tidak tercatat | B |
| X1 | Loader / preloader | — | Tidak ada loader; load pertama + 2 reload langsung ke header + hero | — | X |
| X2 | Elemen video / autoplay video di homepage | — | Tidak ada elemen video, tombol play, autoplay, atau durasi di homepage | — | X |
| X3 | Elemen video di Pricing / About / Blog | — | Tidak ada elemen video atau tombol play di ketiga halaman itu | — | X |
| X4 | Pop-up / modal lain selain cookie banner | — | Tidak ada pop-up atau modal lain yang terlihat di halaman mana pun yang dibuka | — | X |
| X5 | Form di homepage | — | Tidak ada form di homepage | — | X |
| X6 | Form di Blog | — | Tidak ada form di Blog; hanya tombol "Open blog search" | — | X |
| X7 | Form di About | — | Tidak ada form di About; hanya link "Request a demo" | — | X |
| X8 | Harga / plan / tier di homepage | — | Tidak ada harga di homepage; angka "$…" adalah data contoh di screenshot produk North | — | X |
| X9 | Halaman Contact terpisah | — | Tidak ada halaman Contact; "Contact sales" mengarah ke form demo/request | — | X |

Note on §8A: V = verified (observed in the inspection report), B = not yet observed, X = not present on the site. Durations are "tidak tercatat" except the logo marquee (V1, B1): 69000ms linear infinite, measured from the terminal inspection 27 Nov 2026 (see "INSPEKSI TERMINAL — NILAI CSS TERUKUR" below). Other CSS animation durations in the replica (reveal, tab/carousel transitions) are disclosed replica choices, not measured facts. The §8A table above is identical row-by-row to the §8A table in the specification (`replika-cohere-spesifikasi.md`): same row count, same content, same statuses. The §8A summary in English: Total: 39 movements. Verified (V): 11 movements. Not yet observed (B): 19 movements/elements. Not present on the site (X): 9 elements. Documented: 11 movements. Not yet observed: 28 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://stacklinedigital.example — dicek terminal 27 Nov 2026, homepage 523.691 byte, CSS 7 file, total 465.639 karakter (`0ilwdazxh5fku.css` 2.550 + `1873cnaek6-qr.css` 161.612 + `1ga6bbuxsnqsn.css` 57.545 + `1t9g9psqs9-mb.css` 598 + `1xnkipx590edx.css` 9.914 + `2uyfy99e6qd6a.css` 165.116 + `3ctkzb38rvpav.css` 68.304).
- Font: CohereText (body; `CohereText-Regular.2hnqq9npo38r1.woff2`, variable `CohereVariable.14rd3idw_4066.woff2`), CohereHeadline (`CohereHeadline-Regular.3xesjleuqiczm.woff2`, `CohereHeadline-Bold.0r1n9nqjbhijz.woff2`), CohereMono (`CohereMono-Regular.28bhzpw4n-elp.woff2`), Unica77 Stackline Digital Web; stack body `CohereText, Space Grotesk, Inter, ui-sans-serif, system-ui, sans-serif`.
- Warna token (hex tersering di CSS): `#4c6ee6` (30x), `#ff7759` (28x), `#fafafa` (26x), `#17171c` (24x), `#d18ee2` (22x), `#7670c5` (15x), `#e0e0e0`, `#d7cfc1`, `#9b60aa`, `#212121`, `#ffd9d0`.
- Prompt box / elemen utama: tidak ada prompt box; elemen utama: hero H1 class `text-web3-60 lg:text-web3-96 font-body-web2` — `font-size: 3.75rem` (60px), `lg: 6rem` (96px), `line-height: 100%`, `letter-spacing: -.02em`; inline `style="transition-delay:0ms / 40ms / 80ms"` pada elemen hero (staggered reveal, tanpa durasi di inline style); tidak ada inline `transition-duration` di HTML mentah.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber (CSS/HTML) |
|---|---|---|---|
| Marquee baris logo "Organizations that trust us" (`.animate-marquee`, `style="--marquee-duration:69000ms"`) | 69000ms (69 detik) linear infinite | linear | homepage.html (inline style pada elemen ticker) + CSS (`animation: marquee var(--marquee-duration,30s) linear infinite`, keyframes `marquee`); default fallback 30s tidak dipakai di homepage karena nilai inline 69000ms |
| Marquee lain (`.animate-scroll` / `.animate-scroll4`, keyframes `scroll`) | 40s / 50s linear infinite | linear | CSS (bukan baris logo homepage — elemen pemakainya tidak teridentifikasi di homepage) |
| Scroll reveal (`fadeInUp` / `fadeInUp2` / `fadeInDown` / `fadeInSpot` / `fadeInLeft` / `fadeInRight`) | 200ms / 350ms / 400ms / 500ms / 700ms / 800ms / 1000ms / 2000ms (varian) | ease-in-out / ease-out / linear | CSS — tidak ada satu nilai yang dapat dipetakan ke satu section tertentu, jadi §8A V7/B6 tetap "tidak tercatat" |
| Transisi umum (`transition-duration`) | 150ms (tersering, 30x) / 100ms / 200ms / 300ms / 500ms / 650ms / 700ms / 1000ms | tidak tercatat | CSS |
| Kelas durasi Tailwind (`.duration-0/100/150/200/300/500/700/1000`) | 0 / 100 / 150 / 200 / 300 / 500 / 700 / 1000ms | tidak tercatat | CSS |
| Modal video campaign (`campaign-video-modal-shell-in` / `frame-in` / `close-in`) | 360ms / 400ms / 280ms | cubic-bezier(.16,1,.3,1) | CSS — modal campaign, bukan thumbnail "Play video" North 2, jadi §8A B14 tetap "tidak tercatat" |
| Easing tersering | — | ease-in-out (56x), cubic-bezier(.4,0,.2,1) (33x), ease-out (29x), ease-in (15x) | CSS |
- Layout & mobile: container `.max-w-web3-internal-wrapper` `max-width: 1920px`; `max-w-[1128px]` (md) / `max-w-[1880px]` (2xl) pada konten hero; H1 3.75rem / 6rem @lg (lihat di atas); breakpoint `@media (min-width: 640px / 768px / 1024px / 1280px / 1440px / 1536px / 2560px)`; `prefers-reduced-motion: reduce` ada (9 aturan); radius tersering 20px lalu 12px, 8px, 22px; ukuran teks tersering 1.125rem, 1.5rem, 1rem, 14px, 2rem.
- Yang BELUM TERAMATI: durasi spesifik transisi carousel (testimoni/artikel), transisi tab ("Put AI to work", Pricing), auto-advance carousel, durasi reveal per section, durasi/ perilaku setelah klik "Play video" North 2, dan durasi hover — nilai-nilai generik di atas tidak dapat dipetakan ke gerakan-gerakan itu, jadi kolom Durasi/Easing §8A untuk baris-baris tersebut tetap "tidak tercatat"; tidak ada variabel `--default-transition-duration` di CSS situs ini.

## 9. FLOWS

- Pricing demo form ("Ready to put AI to work?"): fields "First name", "Last name", "Business email", "Job Title", "Country/Region" (Select...), "Phone number (optional)", "Company size (no. of employees)" (options "1-5", "5-25", "25-50", "50-100", "100-500", "500-4999", "5000+"), "Deployment preference" (options "Amazon Web Services (AWS)", "Microsoft Azure", "Oracle Cloud Infrastructure (OCI)", "Google Cloud Platform (GCP)", "IBM Cloud", "Tencent Cloud", "Alibaba Cloud", "Private Deployment", "Stackline Digital Infrastructure (SaaS)", "Other"), "Product of interest" (options "North", "Compass", "Command", "Embed", "Rerank", "Parse", "Transcribe", "North Mini Code", "Video Intelligence", "FDE", "North Code"), "How do you plan to use AI?", marketing checkbox "Yes, I would like to receive personalized marketing emails about Stackline Digital products, updates, and event…", "Submit" button. Not filled/submitted during observation.
- North form ("Accelerate your AI roadmap"): fields "First name", "Last name", "Company", "Business email", "Country/Region" (Select...), "Industry" (Select...), "Company size (no. of employees)" (Select...), "How do you plan to use AI?", same marketing email checkbox, "Request access" button. Not filled/submitted during observation.
- "Contact sales" (Pricing, North) leads to the demo/request form; there is no separate Contact page.

## 10. RESPONSIVE

- Only desktop browser was observed (per instructions). Mobile/tablet layout not recorded — not guessed.
- In the replica: layout adapts to screen width in a simple way (grids wrap, nav wraps); the original site's exact responsive behavior is not verified.

## 11. WHAT DOES NOT EXIST

- Loader / preloader (not on the original site)
- Video element / autoplay on homepage, Pricing, About, Blog (only the "Play video" thumbnail on North)
- Pop-up / modal other than the cookie banner
- Form on homepage, Blog, About
- Pricing / plan / tier on homepage
- Separate Contact page
- Nav dropdowns: contents not recorded, so in the replica the nav has no dropdowns (direct links / honest placeholder)

## 12. NOT YET CERTAIN

- All animation durations (marquee, carousel, tabs, scroll-reveal): not recorded
- Duration of the "Introducing North 2" video and what happens after "Play video" is clicked: not recorded
- Contents of testimonial slides beyond the first; Fujitsu quote text on Pricing (only the attribution "Vivek Mahajan, Corporate Vice President, CTO and CPO" was recorded)
- Contents of the Sales / Finance / Operations tabs ("Put AI to work"); whether Discover / Create / Automate switch panels on click
- Contents of the cookie "Settings" dialog and the "Manage Cookies" button; destination of the "Start instant demo" links; behavior of the "Open blog search" button
- Pricing FAQ answers (only the questions were recorded)
- Contents of the "News and insights" articles on the About page (only the heading was recorded)
- About story paragraphs and the Hinton quote truncated in the browser text extraction (marked "…" above)
- Mobile/tablet layout; contents behind "Sign in"; header nav dropdown contents
- Pages/links not opened (see §2): contents not verified
- Exact hex colors and font weights: visual estimates, not stylesheet values

## BUILD NOTES (hard rules for this replica)

- Do NOT generate any preview images (zero preview files).
- Do NOT use a `<video>` tag anywhere in the build.
- Do NOT write "USD" in the build (HTML/CSS/JS) — write "$" only. The Pricing page sentence "All prices in USD." is rendered in the build as "All prices in $." (disclosed in the difference report).
- The "Introducing North 2" video is built as a labelled panel + Play button, NOT a video element.
- The Pricing price tabs (4 tabs + Model Vault table) must work.
- Header/footer/cookie banner are consistent on all pages.
- External `script.js` only — NO inline scripts in HTML.
