# Final Replica Prompt — Northstack Collective

- Site URL: https://northstackcollective.example
- SITE TYPE: SaaS / CRM (multi-page company profile / landing page)
- Observation date: Thursday 26 Nov 2026, 09:04–09:10 Asia/Riyadh (desktop, Environment 1)
- Source: `~/workspace/replika-website-270/inspeksi-visual-batch15-2026-11-26.md` (Northstack Collective section, Godly #72)
- Note: all hex values are visual estimates, not values from the stylesheet.

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends — able to analyse and rebuild a website to match the original exactly 1:1.

# GOAL

Rebuild the Northstack Collective website (https://northstackcollective.example) so it matches the original EXACTLY 1:1 — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

# GROUND RULES — READ BEFORE STARTING

1. The audit prompt is NOT the replica prompt. Do not stop at evaluation. Your job is to RECORD FACTS, then REBUILD from those notes.
2. Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
3. Do not assume the shape of the site. Follow what EXISTS on the site.
4. What is copied is the DESIGN + CONTENT of the site itself. The replica is for learning and design reference only, not for publication as another product.
5. COPY TEXT VERBATIM. Do not paraphrase, summarise, or change capitalisation or punctuation. Do not "fix" typos. Do not change numbers, prices, or dates. Do not add any section, page, text, button, form, pop-up, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration that is not in the specification. Do not change the interaction model. Do not move elements. Do not freeze transient animations. If a detail is uncertain, choose the version closest to the original, do NOT invent, and write it under "NOT YET CERTAIN".
6. The customer-count discrepancy is real and must be kept as-is: the homepage says "Trusted by 30,000+ customers." while the About page says "35,000+ Customers". Do NOT harmonise them.
7. All prices use the "$" symbol only, with no ISO currency code anywhere in the build. Do NOT write the three-letter ISO currency code in any build file (HTML/CSS/JS).
8. There is NO video element in the build. The Careers video player is a labelled panel, not a video tag.
9. No preview images are generated.

# PHASE 0 — SITE TYPE & SITEMAP

- Site type: SaaS / CRM — multi-page landing site.
- Sitemap (pages observed): Homepage (https://northstackcollective.example), Pricing (https://northstackcollective.example), About (https://northstackcollective.example), Blog (https://northstackcollective.example), Careers (https://northstackcollective.example), Ask Northstack Collective product page (https://northstackcollective.example), Contact (https://northstackcollective.example — "Page not found"), Platform (https://northstackcollective.example — "Page not found").
- Build each main page as its own page with working navigation between them. Do NOT collapse the multi-page site into one page.
- Behind sign-in: anything behind "Sign in" was not opened and is not verified. "Talk to sales" was not opened.
- Content is static text plus a price snapshot; the Careers video player is iframe-based (no video element).

# PHASE 1 — OBSERVATION (facts recorded, verbatim)

## Loader

No loader was seen on any page opened. No logo, text, percentage, spinner, or progress bar for a preloader was observed. On first load, the header and top banner appeared at once while the hero area was empty white with a faint vertical-line gradient; the hero heading, subtext, and product UI then appeared — a fade-in, not a preloader. Duration: not recorded.

## Header / navigation

- Logo: "Northstack Collective" (left).
- Nav: "Platform" (dropdown), "Resources" (dropdown), "Developers", "Customers", "Pricing"; buttons "Sign in" and "Start for free".
- Dropdown contents for "Platform" and "Resources" were not recorded — only "Ask Northstack Collective" is verified as a Platform menu destination.
- Top banner: "The new architecture for agentic revenue is here →" with a "Dismiss banner" button (not clicked).
- "Open Intercom Messenger" collapsed button at bottom right of every page (not clicked).

## Hero (homepage)

- H1: "Welcome to agentic revenue."
- Subtext: "Start building with Northstack Collective, your agentic CRM for every step of the customer journey."
- Buttons: "Start for free" and "Talk to sales".
- Hero product UI: "Product Demo w/ GreenLeaf", transcript ("Everything's in spreadsheets right now…", "Six, on the Pro plan."), "@northstackcollective what deals should I focus on today?", "GreenLeaf (verbal yes, no quote out) and Ramp (stalled in Legal 5d).", "Find yesterday's demo call and create the right follow-up task.", "Ran 3 commands", "▶▶ auto", "Opus 4.8 · 1M context".

## Homepage sections, in order

- Logo grid (static two-row grid, NO moving marquee): "Granola", "turbopuffer", "parallel", "Modal", "Wispr Flow", "Railway", "Listen", "taskrabbit", "AIUC", "WORDSMITH".
- Platform: "The intelligent system that never sleeps." / "Picks up leads at 2am. Catches renewals before they slip. Hands you the answer before you ask." Tabs: "Build pipeline", "Convert leads", "Run sales motions", "Forecast revenue", "Retain and expand". Articles include "Your team, amplified.", "Free your reps to sell.", "Agents dig. You close.", "Speed to lead, every time.", "Run every motion, your way.", "Catch changes to the deal.", "Skip the review scramble.", "For the people who own the number.", "Keep more. Grow more.", "Spot the shift early.", "The move's ready. You make the call."
- Self-building: "Live from day one." / "Connect your inbox and calendar. Northstack Collective learns your business and builds itself around you." Button: "Start for free".
- "The only CRM with" / "Universal Context ™" — "It logs itself.", "Emails, calls, product, billing, captured automatically.", "Your tools finally talk.", "Granola, Slack, your whole stack, always in sync.", "Gets to know you.", "Ask, and it's there.", "No agent left guessing."
- Signals: "All of the signals, none of the noise." / "Ready to act on." Link: "See more". Buttons: "Agents + automations", "Ecosystem".
- Connectivity: "Your whole stack, connected." / "Claude, Slack, Clay, Linear, Notion, and anything your team and agents run on." Link: "Explore the ecosystem".
- "SDK. API. MCP. Build anything on Northstack Collective." Link: "View docs".
- Quote: "When I first opened Northstack Collective, I instantly got the feeling this was the next generation of CRM." — "Margaret Shen", "Head of Business Operations · Modal".
- Build to scale: "Run at any scale." / "Production-grade for your team and agents." Stats: "30M MCP tool calls/month", "2.6B API requests/month", "76k active customer agents", "15M emails synced/day".
- Customer stories: "Trusted by 30,000+ customers." / "From first agent to enterprise scale." Link: "Read more". Featured: "Artificial Intelligence: 83% faster lead triage." / "How Granola turns product signals into revenue at scale." Story tabs: "Granola", "Railway", "Modal", "Taskrabbit".
- Changelog: "Better as you grow." / "New features every week to keep pace with you." Link: "View all". Entries dated "October 29, 2026": "Activities — Capture anything that moves a deal.", "Workflows updates — Put more of your process on autopilot.", "Your new inbox — Stay on top of what needs you most.", "Redesigned record pages — All your data right where you need it."
- Newsletter: "Stay ahead of GTM." / "Product updates in your inbox." Field: "Your email address", button: "Subscribe" (not filled in).
- Final CTA: "Agentic revenue runs on Northstack Collective." Buttons/links: "Talk to sales", "Start for free".

## Footer (all pages)

- "Platform" ("Refer a team New", "Changelog", "Gmail extension", "iOS app", "Android app"), "Company" ("Customers", "Announcements", "Engineering blog New", "Careers", "About", "Manifesto", "Brand", "Become a partner"), "Import from" ("Salesforce", "Hubspot", "Pipedrive", "Zoho", "Excel", "CSV"), "Northstack Collective for" ("Startups", "Deal flow"), "Apps" ("Gmail", "Outlook", "Segment", "Mailchimp", "Slack", "Outreach", "Mixmax", "Typeform", "Zapier"), "Resources" ("Startup program", "Help center", "Developers", "System status", "Hire an expert", "Downloads", "Trust Center", "Northstack Collective on LinkedIn", "Northstack Collective on X", "Northstack Collective on Dribbble", "Northstack Collective on YouTube"). Copyright: "© 2026 Northstack Collective Ltd. All rights reserved.", plus "Services Agreement", "Privacy Policy", "LLMs", "Cookie settings", "Your Privacy Choices". No street address, email address, or phone number is shown in the footer.

## Pricing (/pricing)

- Page title: "Plans & Pricing | Northstack Collective". H1: "Revenue around the clock." Subtext: "Start for free with plans for every stage of growth, whether startup or enterprise."
- Toggle: "Monthly" / "Annual", "Save 20% with annual billing". Prices below are as shown with Annual selected:
  - "Free" — "$0", "Up to 3 users.", "For individuals to get started with Northstack Collective."
  - "Plus" — "$40 mo/workspace", "Includes 1 user.", "Add users for $35/mo each." (monthly rate shown in page data as $44, add users $44)
  - "Pro" — "Most popular", "$100 mo/workspace", "Includes 1 user.", "Add users for $79/mo each." (monthly rate $99, add users $99)
  - "Ultra" — "$1,000 mo/workspace", "Includes 5 users, annual billing.", "Add users for $189/mo each."
  - All four have a "Start for free" button. Comparison table: "Compare plans".
- Additional amounts: extra workspace credits "Starting at $85 / $70 /mo"; additional records "$300 / $240 /mo per 1M records"; extra objects "$500 / $400 /mo each"; credit packs in the FAQ: "5,000 credits: $70 billed annually, or $85 billed monthly", "10,000 credits: $120 billed annually, or $150 billed monthly", "25,000 credits: $260 billed annually, or $330 billed monthly", "50,000 credits: $475 billed annually, or $595 billed monthly".
- FAQ also states: "Every new Northstack Collective workspace starts with a 14-day free trial of the Pro plan", "Venture-backed startups with up to 10 users get 80% off the annual Pro plan".
- FAQ headings: "Does Northstack Collective have a free plan?", "Can I try Northstack Collective before I pay?", "Is there a discount for paying annually?", "Which Northstack Collective plan is right for my team?", "Can I get SSO on the Pro plan?", "Do I need to talk to sales to buy Ultra?", "Can I change or cancel my plan at any time?", "How do credits work in Northstack Collective?", "How much do additional credits cost?", "What are my payment options?", "Does Northstack Collective offer discounts for startups?", "Can I use Northstack Collective with Claude, ChatGPT, or other AI tools?", "Can Northstack Collective help me migrate from another CRM?" (answers exist in the page content but are truncated in places — write what was observed, the rest as "not recorded").
- No prices on the homepage, About, Blog, Careers, or Ask Northstack Collective.

## About (/about)

- Page title: "About | Northstack Collective". H1: "We help teams raise the ceiling on what's possible." Team group photo ("The Northstack Collective team together at the company offsite") — reproduce as a labelled placeholder panel, not the original photo.
- H2: "Northstack Collective is the platform for agentic revenue." Pillars: "Context", "Orchestration", "Ecosystem".
- "Our story" tabs: "London", "Nick and Alex", "Today", "The foundation", "Our team".
- "Companies at the frontier have already chosen Northstack Collective."
- Leadership: "Nicolas Sharp — Founder and CEO", "Alexander Christie — Co-founder and CTO".
- Key facts: "200+ People in the team", "130+ Countries served", "35,000+ Customers" (note: the homepage says "30,000+ customers").
- "Backed by leading names" — "We've raised $116M from some of the world's best investors." Investors shown: "GV (Google Ventures)", "Redpoint", "Balderton", "Point Nine", "01A".
- CTA: "If you're looking to join a team of highly ambitious builders, we'd love to hear from you." / "Come build with us". No prices; no form.

## Blog (/blog)

- Page title: "Insights & updates | Northstack Collective Blog". NO H1 is listed in the page content.
- Featured article (H2): "Introducing the architecture for Agentic Revenue", "OCT '26 [COMPANY] 4 MIN READ", "Nicolas Sharp CEO & Co-founder". Also featured: "Inside the system that runs Northstack Collective's GTM", "What AI can't change: Behind Northstack Collective's latest brand campaign", "Northstack Collective raises $52m Series B".
- Section: "Latest articles". Filters: "All articles [35]", "Company [6]", "Guides [4]", "How Northstack Collective uses Northstack Collective [1]", "Inside Northstack Collective [4]", "Perspectives [4]", "Product [16]".
- Latest titles include "Five unsolved problems worth building a career on" (OCT '26), "Why Northstack Collective hires graduates", "Northstack Collective does the math", "Inconvo is joining Northstack Collective", "Workflows: orchestrate revenue agents, on every account", "Work anywhere with Northstack Collective", "Permissions in Northstack Collective", "Introducing Ask Northstack Collective", "Meet the Northstack Collective Developer Platform", "We held our first hackathon", "Introducing Call Intelligence", "Introducing AI Attributes", "How we chose the name Northstack Collective", "Northstack Collective raises $33 million in funding", "Northstack Collective raises $23.5m Series A round", "Announcing our $7.7m seed round led by Point Nine". No prices; no form.

## Careers (/careers)

- Page title: "Careers | Northstack Collective". H1: "Careers". H2: "Our mission is to build the platform for agentic revenue." Button: "Join the team".
- "+190" / "Features, improvements, milestones over time."
- Video: "INSIDE Northstack Collective" / "What it's like building the future of CRM at Northstack Collective.", "Play video" button (not clicked); player controls as in § Video. "Join a team of builders." / "We're looking for highly ambitious and talented people to help us drive real change.", "190+ team members." / "Building from our HQ in London, and across Europe and the US."
- Values: "Build with love.", "Context over control.", "Challenge ideas, not people.", "Break it down, amp it up."
- "Open positions." — "22 open positions match the current filters." Groups: "Engineering [9]", "GTM [6]", "Marketing [3]", "Operations [3]", "Open Applications [1]", e.g. "Senior Platform Engineer — London-Remote, United Kingdom [Remote]", "Account Executive — New York [Hybrid]", "Communications Lead — London-On-Site [Hybrid]", "GTM Recruiter — London-Hybrid [Hybrid]", "General Application — All locations".
- "Right role, right time." / "We'll share relevant opportunities when they open up." (email field + "Subscribe", not filled in). No prices.

## Ask Northstack Collective (/platform/ask)

- Page title: "Ask Northstack Collective | Northstack Collective". H1: "Ask Northstack Collective." Subtext: "Every question, answered. Every follow-up, sent. Every task, done." Tagline: "Engineered for performance. Unified by design. Powered by Universal Context." Buttons: "Talk to sales", "Start for free".
- Sections: "Simply powerful customer intelligence." (tabs "Marketing", "Success", "Sales", "Founders", "Venture capital"), "Win faster when every call is perfectly prepped.", "Universal Context ™" — "Semantic search delivers instant retrieval even as your data scales.", "Say hello. Hola. Olá. Bonjour. Hallo. Buongiorno. Ask Northstack Collective in any language.", "Intelligence built for how you work and what you do." ("Good morning, Alex", "Ask anything…"), "Real information, not AI invention.", "Your permissions, enforced.", "Intelligent suggestions. Human decisions.", "From one expert to everyone." / "Best practice becomes standard practice with the prompt library."
- Quote: "Ask Northstack Collective is a core part of how we run marketing and sales at Listen Labs. It saves our team hours…" — "Diana Lim", "Growth Engineer · Listen Labs".
- Final H2: "Ask more from CRM. Ask Northstack Collective." No prices; no form.
- Note: https://northstackcollective.example itself is also "Page not found" — reproduce it as the same 404 page.

## 404 page (/contact and /platform)

- H1: "This page doesn't exist." Text: "The page you're looking for may have been moved, deleted, or never existed." Button: "Back to homepage". No "Contact" link is visible in the header or footer; the nearest contact route is "Talk to sales" (not opened).

## Video / cookie banner / pop-up / modal / form

- Video: NO video element is listed/visible on the homepage, Pricing, About, Blog, or Ask Northstack Collective. ONE video player is found on Careers: a "video player" region with an iframe, "play", "mute", "enter fullscreen mode" controls, and a "seek" slider at 0, plus a "Play video" button over a blurred thumbnail. The video was not clicked or played during observation. Autoplay: not recorded. Duration: not recorded. Reproduce it as a labelled panel, NOT a video tag.
- Cookie banner: present on every page visited, bottom left, not clicked: "We use cookies to improve your experience. You can opt out of certain cookies. Find out more in our privacy policy." Buttons: "Continue", "Reject". The footer also has a "Cookie settings" button (not clicked). No other pop-up or modal was opened. "Open Intercom Messenger" collapsed button at bottom right on all pages (not clicked).
- Forms (none filled in): homepage newsletter — textbox "Your email address", button "Subscribe"; Careers — combobox "Filter by location" and "Filter by team", textbox "Search open positions", plus a second newsletter. No contact form was found (see Contact 404).

## Animation (all durations not recorded)

- Fade-in of the hero / product UI on load (homepage and Ask Northstack Collective; duration not recorded); the same delayed fade-in on Ask Northstack Collective, where the H1 appears before the buttons.
- Platform showcase sticky, scroll-driven — the highlighted tab and article change while scrolling ("Build pipeline" → "Convert leads" → "Run sales motions" → "Forecast revenue" → "Retain and expand").
- Scroll-reveal of sections as they enter view (duration not recorded).
- "Platform" dropdown menu opens.
- "Key facts" counter on About counts from "0+" to "200+", "130+", "35,000+" (duration not recorded).
- The Ask Northstack Collective prompt-library list repeats its items ("Daily brief", "Product feedback", "Objection handling", "Run account research", "Follow-up email", "Deal brief", "Meeting prep", "Shipped feature outreach", "QBR Prep", "Recap call", "Sales coach", "Update deal", "Suggest next steps", "Onboarding prep", "Product engagement").
- NO moving marquee was seen — the homepage logo grid is a static two-row grid. No rotating words, autoplay carousel, or measurable counting-animation duration.

## Not verified

- All animation/loader/video durations: not recorded. Mobile layout: not recorded (desktop only, screenshot 1919×998). Anything behind "Sign in": not recorded (no sign-in). Pages/links not opened: "Talk to sales", Platform menu links other than "Ask Northstack Collective", Resources menu links, customer story pages, Changelog, "Northstack Collective 101", "Startup program", "Hire an expert", individual blog articles and job posts, and all other footer links. Controls not clicked: cookie "Continue"/"Reject" and "Cookie settings", "Dismiss banner", "Play video", Intercom messenger, pricing Monthly/Annual toggle (prices reported as shown with Annual selected), Platform showcase tabs, blog filters, Careers filters, FAQ accordion (answers exist in the page content but are truncated in places), and newsletter "Subscribe" buttons. Some long headings, article quotes, FAQ answers, and "Our story" tab texts were truncated in the page content; their exact full wording is therefore not verified.

# PHASE 2 — SPECIFICATION

## Colours (visual estimates)

- Main background: white (#ffffff, visual estimate).
- Main text: black / near-black (#111111, visual estimate).
- Secondary text: dark grey (#555555–#6b7280, visual estimate).
- Divider / faint vertical lines in the hero: very light grey (#eeeeee, visual estimate).
- Primary button: dark (black, visual estimate) with white text; secondary button: white background with a border.
- No dominant accent colour was recorded — the site is dominated by white/black/grey.

## Typography

- Display font (headings): grotesque sans-serif, medium–bold weight (observed); large H1 in the hero, left-aligned.
- Body font: sans-serif, regular weight; hero subtext and section copy left-aligned.
- Mono/label font: no specific mono font was recorded.
- Capitalisation: headings use sentence case ("Welcome to agentic revenue."), not all caps; some labels are all caps ("SDK. API. MCP. Build anything on Northstack Collective.").
- Alignment: left-aligned for most text; hero left-aligned.
- Line-height and relative sizes: not measured — not recorded.

## Layout

- Container layout with a maximum width (not measured); content left-aligned inside the container.
- Side padding with empty space left and right of the content (not measured).
- Generous vertical space between sections (not measured).
- Thin dividers between some sections; the hero uses a faint vertical-line gradient.
- Cards/panels with small rounded corners (not measured); pill-shaped / rounded buttons.
- The hero product UI panel has a soft shadow (observed, not measured).

## Section order per page

- Homepage: banner → header → hero + product UI → logo grid → Platform showcase → Self-building → "The only CRM with" / "Universal Context ™" → Signals → Connectivity → "SDK. API. MCP." → quote (Margaret Shen) → Build to scale + stats → Customer stories → Changelog → Newsletter → final CTA → footer.
- Pricing: banner + header → hero ("Revenue around the clock.") → Monthly/Annual toggle → four plan cards (Free, Plus, Pro, Ultra) → "Compare plans" table → additional amounts → FAQ (13 questions) → footer.
- About: banner + header → hero + team photo → "Northstack Collective is the platform for agentic revenue." + pillars → "Our story" tabs → "Companies at the frontier have already chosen Northstack Collective." → leadership → key facts (200+ / 130+ / 35,000+) → "Backed by leading names" ($116M raised) + investors → "Come build with us" CTA → footer.
- Blog: banner + header → featured articles → "Latest articles" → filters → latest titles → footer.
- Careers: banner + header → hero ("Careers") → "+190" → video "INSIDE Northstack Collective" → "Join a team of builders." → values → "Open positions." (22 open positions) + filters + search + role groups → "Right role, right time." + newsletter → footer.
- Ask Northstack Collective: banner + header → hero ("Ask Northstack Collective.") → "Simply powerful customer intelligence." (tabs) → "Win faster when every call is perfectly prepped." → "Universal Context ™" → multilingual greeting → "Intelligence built for how you work and what you do." → "Real information, not AI invention." → "Your permissions, enforced." → "Intelligent suggestions. Human decisions." → "From one expert to everyone." + prompt library → quote (Diana Lim) → "Ask more from CRM. Ask Northstack Collective." → footer.
- 404: banner + header → "This page doesn't exist." → "Back to homepage" → footer.

## §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Fade-in hero (heading, subtext, UI produk) — homepage | Load halaman | Header dan banner tampil sekaligus sementara area hero kosong putih dengan gradien garis vertikal samar; heading hero, subtext, dan UI produk kemudian muncul (fade-in) | 0,6–1,1 dtk cubic-bezier(.45,0,.55,1) (infra-fade-in); H1 mulai opacity:0 + blur(1.5px) | V |
| 2 | Fade-in Ask Northstack Collective (H1 sebelum tombol) | Load halaman /platform/ask | H1 "Ask Northstack Collective." muncul sebelum tombol "Talk to sales" dan "Start for free" | 0,6–1,1 dtk (infra-fade-in) | V |
| 3 | Showcase Platform sticky scroll-driven | Scroll | Tab dan artikel yang disorot berubah saat scroll: "Build pipeline" → "Convert leads" → "Run sales motions" → "Forecast revenue" → "Retain and expand" | scroll-driven, linear (scroll-edge-reveal) — durasi mengikuti scroll, bukan ms | V |
| 4 | Scroll-reveal section saat masuk tampilan | Scroll, saat masuk viewport | Section muncul saat masuk tampilan | 1,2 dtk var(--ease-reveal) (infra-reveal-to-right); scroll-edge-reveal linear (scroll-driven) | V |
| 5 | Dropdown menu "Platform" terbuka | Klik/hover "Platform" di header | Menu dropdown Platform terbuka | 0,2 dtk var(--ease-in-out-cubic) + fade 0,1 dtk (navigation-enter) | V |
| 6 | Counter "Key facts" About menghitung naik | Scroll / masuk tampilan (About) | Angka tampil dari "0+" menuju "200+", "130+", "35,000+" | tidak tercatat | V |
| 7 | Daftar prompt-library Ask Northstack Collective mengulang itemnya | Otomatis / load halaman | Daftar mengulang item: "Daily brief", "Product feedback", "Objection handling", "Run account research", "Follow-up email", "Deal brief", "Meeting prep", "Shipped feature outreach", "QBR Prep", "Recap call", "Sales coach", "Update deal", "Suggest next steps", "Onboarding prep", "Product engagement" | tidak tercatat | V |
| 8 | Pemutar video Careers tampil sebagai panel | Load halaman /careers | Wilayah "video player" dengan iframe, kontrol "play", "mute", "enter fullscreen mode", slider "seek" di 0, tombol "Play video" di atas thumbnail blur; video tidak diputar; direplika sebagai panel berlabel, bukan tag video | 4 dtk ease-out infinite (video-hero-pulse/ripple) | V |
| 9 | Perilaku tombol "Dismiss banner" | Klik "Dismiss banner" | Banner atas tidak diklik; apakah banner hilang dan berapa lama: tidak teramati | tidak tercatat | B |
| 10 | Perilaku cookie banner ("Continue" / "Reject") | Klik "Continue" / "Reject" | Banner tidak diklik; efek pilihan cookie: tidak teramati | tidak tercatat | B |
| 11 | Perilaku toggle pricing Monthly / Annual | Klik toggle "Monthly" / "Annual" | Toggle tidak diklik; harga dilaporkan seperti yang ditampilkan dengan Annual terpilih ("Save 20% with annual billing") | tidak tercatat | B |
| 12 | Perilaku klik tab showcase Platform | Klik tab "Build pipeline" / "Convert leads" / dst. | Tab tidak diklik; pergantian via klik belum terverifikasi (yang teramati hanya perubahan saat scroll) | tidak tercatat | B |
| 13 | Perilaku tab cerita customer (Granola / Railway / Modal / Taskrabbit) | Klik tab cerita | Tab tidak diklik; pergantian cerita belum terverifikasi | tidak tercatat | B |
| 14 | Perilaku tab Ask Northstack Collective (Marketing / Success / Sales / Founders / Venture capital) | Klik tab | Tab tidak diklik; pergantian konten belum terverifikasi | tidak tercatat | B |
| 15 | Perilaku tab "Our story" About (London / Nick and Alex / Today / The foundation / Our team) | Klik tab | Tab tidak diklik; isi tiap tab belum terverifikasi | tidak tercatat | B |
| 16 | Perilaku filter blog ("All articles [35]" dst.) | Klik filter | Filter tidak diklik; penyaringan daftar artikel belum terverifikasi | tidak tercatat | B |
| 17 | Perilaku filter/pencarian Careers ("Filter by location", "Filter by team", "Search open positions") | Pilih filter / ketik pencarian | Filter dan pencarian tidak dipakai; perubahan jumlah "22 open positions" belum terverifikasi | tidak tercatat | B |
| 18 | Perilaku accordion FAQ Pricing | Klik pertanyaan FAQ | Accordion tidak dibuka; perilaku buka/tutup dan jawaban lengkap belum terverifikasi (jawaban terpotong di beberapa tempat) | tidak tercatat | B |
| 19 | Perilaku submit newsletter ("Subscribe") | Klik "Subscribe" | Tombol tidak diklik dan field tidak diisi; hasil submit belum terverifikasi | tidak tercatat | B |
| 20 | Perilaku tombol "Open Intercom Messenger" | Klik tombol messenger | Tombol tidak diklik; panel messenger belum terverifikasi | tidak tercatat | B |
| 21 | Autoplay dan durasi video Careers | Load / klik "Play video" | Video tidak diputar; autoplay dan durasi: tidak tercatat | tidak tercatat | B |
| 22 | Loader / preloader | — | Tidak ada loader di halaman mana pun yang dibuka | tidak tercatat | X |
| 23 | Marquee logo bergerak | — | Grid logo homepage adalah grid statis dua baris; tidak ada marquee bergerak | tidak tercatat | X |
| 24 | Kata berputar di headline | — | Tidak ada kata berputar yang teramati di headline mana pun | tidak tercatat | X |
| 25 | Autoplay carousel | — | Tidak ada autoplay carousel yang teramati | tidak tercatat | X |
| 26 | Elemen video (tag video HTML) | — | Tidak ada elemen video di halaman mana pun yang dibuka (pemutar Careers berbasis iframe) | tidak tercatat | X |

Documented: 8 movements. Not observed: 18 movements/elements.

## What does NOT exist

- No loader / preloader on any page.
- No video element on the homepage, Pricing, About, Blog, or Ask Northstack Collective.
- No moving marquee (static logo grid).
- No rotating words in headlines.
- No autoplay carousel.
- No contact form; /contact is a 404.
- No street address, email address, or phone number in the footer.
- No prices on the homepage, About, Blog, Careers, or Ask Northstack Collective.
- No H1 listed on the Blog page.
- No pop-up or modal other than the cookie banner (which was not opened).

## Not yet certain

- All animation/loader/video durations: not recorded.
- Mobile/tablet layout: not recorded (desktop only).
- Anything behind "Sign in": not recorded (no sign-in).
- "Platform" dropdown contents (other than "Ask Northstack Collective") and "Resources" dropdown contents: not recorded.
- "Talk to sales", customer story pages, Changelog, "Northstack Collective 101", "Startup program", "Hire an expert", individual blog articles, individual job posts, and all other footer links: not opened, not verified — DO NOT build them.
- Pricing FAQ answers other than the two observed answers: truncated / not recorded.
- Contents of each "Our story" tab on About: truncated / not recorded.
- Careers filter options ("Filter by location", "Filter by team"): not recorded.
- Hex colours and font weights: visual estimates, not stylesheet values.
- Customer-count discrepancy (homepage "30,000+" vs About "35,000+"): as shown on each page — write as-is, do not harmonise.

# PHASE 3 — BUILD 1:1 (from the specification only)

Build the site ONLY from the Phase 2 specification. Do not open the original site again to "add more" beyond the specification.

- Multi-page site: build each main page (index, pricing, about, blog, careers, ask-attio, not-found for /contact and /platform) with working navigation between pages.
- Original photos are replaced with labelled placeholder panels.
- The Careers video player is a labelled panel, NOT a video tag. No video tag anywhere in the build.
- Prices use "$" only. Do NOT write the ISO currency code in any build file.
- One external JS file (script.js); NO inline scripts in the HTML.
- No preview images are generated.
- If a detail is uncertain, choose the version closest to the original, do NOT invent, and write "not recorded" / an honest placeholder.

# PHASE 4 — VERIFY

Open the replica and the original side by side. For a multi-page site, verify page by page. Scroll both from top to bottom, section by section. Write the difference report separately from the specification, in this format per item:

- No. | Page | Section | What the original has | What the replica has | Fix required | Priority (Critical/High/Medium/Low)

Order fixes from most damaging to likeness: (1) wrong architecture, typography & word breaks, wrong interaction model; (2) missing elements and invented elements to remove; (3) paraphrased text, "fixed" typos, changed numbers, wrong singular/plural; (4) small details: spacing, punctuation, date position, link styling, overused accent colour.

# HONEST LIMITATIONS (write in the verification report if they occur)

- Content behind login/paywall cannot be fully replicated — only its outside appearance.
- Live data (prices, stock, feeds) can only be a snapshot at observation time.
- Copyrighted photos cannot be copied raw for commercial use — the replica is for learning.
- Mobile/tablet behaviour not observed is written "unverified", not guessed.

# OUTPUT FILES

1. Specification: `replika-attio-spesifikasi.md`
2. Difference report: `replika-attio-laporan-beda.md`
3. Final combined prompt (audit + specification + build): `replika-attio-prompt-final.md`
4. Build: `index.html`, `pricing.html`, `about.html`, `blog.html`, `careers.html`, `ask-attio.html`, `not-found.html`, `style.css`, `script.js`

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northstackcollective.example — dicek terminal 27 Nov 2026, homepage 1.076.032 byte, CSS 4 file, total 526.790 karakter.
- Font: Inter (inter, sans) + Inter Display (interDisplay, display) + Tiempos Text (tiemposText, serif) + JetBrains Mono (mono). File woff2 mis. `inter_regular-s.p.2bb4e2w2f8b5l.woff2`, `inter_display_bold-s.p.2k3a9i_yln7se.woff2`, `tiempos_text_regular-s.p.2zim17452b7pq.woff2`.
- Warna token: biru utama #266df0 (`#245bc2` hover); teks #1c1d1f / #232529; border #e4e7ec / #e6e7ea; latar #eeeff1 / #edeff3; aksen merah gelap #672322.
- Prompt box / elemen utama: tidak ada kotak prompt/form di homepage (hanya newsletter). H1 class `-mb-[0.15em] text-balance pb-[0.15em] font-display font-semibold text-primary-foreground leading-[0.95]` dengan inline `style="font-size:clamp(64px, calc(16px + 5.333svh), 80px);letter-spacing:clamp(-2.4px, calc(2.08px - 0.3733svh), -1.28px);filter:blur(1.5px);opacity:0"` (H1 mulai blur + opacity 0, lalu fade-in). Inline transition di HTML: `transition:box-shadow 0.26s cubic-bezier(0.33, 1, 0.68, 1)` (kartu) dan `transition-delay:0s;transition-duration:0.3s` (beberapa elemen).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  |---|---|---|---|
  | Default transition | 150ms | ease | `--default-transition-duration:.15s`; enter/exit `var(--tw-duration,.15s) var(--tw-ease,ease)` |
  | Fade-in hero / infra | 0,6–1,1 dtk | cubic-bezier(.45,0,.55,1) / var(--ease-reveal) | `animation:infra-fade-in .6s var(--ease-reveal) both`; `animation:1.1s cubic-bezier(.45,0,.55,1) both infra-fade-in` |
  | Scroll-reveal ke kanan | 1,2 dtk | var(--ease-reveal) = cubic-bezier(0, 0, .58, 1) | `animation:infra-reveal-to-right 1.2s var(--ease-reveal) both` |
  | Scroll-edge reveal | mengikuti scroll | linear | `animation:linear both scroll-edge-reveal` (scroll-driven, bukan ms) |
  | Dropdown / navigasi masuk | 0,2 dtk + fade 0,1 dtk | var(--ease-in-out-cubic) / var(--ease-out-cubic) | `--animate-navigation-enter-from-left/right:navigation-enter-from-... .2s var(--ease-in-out-cubic)` + `navigation-fade-in .1s var(--ease-out-cubic)`; keluar 0,2 dtk + fade-out 0,1 dtk |
  | Dialog scale in/out | 0,2 dtk | var(--ease-in-out-quad) | `--animate-dialog-scale-in/out:dialog-scale-in/out .2s var(--ease-in-out-quad)` |
  | Slide down/up | 0,3 dtk | cubic-bezier(.65, 0, .35, 1) | `--animate-slideDown/Up:slideDown/Up .3s cubic-bezier(.65, 0, .35, 1)` |
  | Caret blink | 0,5 dtk | cubic-bezier(.42, 0, .58, 1) infinite | `--animate-caret-blink:caret-blink .5s cubic-bezier(.42, 0, .58, 1) infinite` |
  | Pulse / ping / spin | 2 dtk / 1 dtk / 1 dtk | cubic-bezier(.4, 0, .6, 1) / cubic-bezier(0, 0, .2, 1) / linear, infinite | `--animate-pulse:pulse 2s ... infinite`; `--animate-ping:ping 1s ... infinite`; `--animate-spin:spin 1s linear infinite` |
  | Video hero pulse/ripple | 4 dtk | ease-out infinite | `animation:4s ease-out infinite video-hero-pulse` (+ ripple-inner/outer) |
  | Search shine | 1 dtk | ease-in-out infinite | `--animate-search-shine:search-shine 1s ease-in-out infinite` |
  | Target highlight | 1,2 dtk | var(--ease-out-cubic) | `--animate-target-highlight:target-highlight 1.2s var(--ease-out-cubic)` |
  | Productivity intro | 0,8 dtk | linear | `--animate-productivity-intro-height/width:productivity-intro-height/width .8s linear` |
  | Transisi umum | 150–300ms (paling sering 300ms, 150ms) | ease tersering (129×), ease-out (50×), ease-in-out (41×) | `transition-duration` tersering `.3s` (10×), `.15s` (9×); duration class 0–2000ms |
- Layout & mobile: container `max-w-[1440px]`; H1 `clamp(64px, calc(16px + 5.333svh), 80px)`; grid `grid-cols-1`, `grid-cols-2`, `grid-cols-4`, `grid-cols-5`, `lg:grid-cols-2`, `lg:grid-cols-5`, `xl:grid-cols-2`; breakpoint 375 / 576 / 768 / 992 / 1200 / 1536 px; radius tersering 5px, 7px, 9px (pill 2147483647px); `prefers-reduced-motion: reduce` ada (7 aturan).
- Yang BELUM TERAMATI: durasi counter "Key facts", daftar prompt-library, dismiss banner, cookie banner, toggle pricing, tab showcase/cerita/Ask/"Our story", filter blog/careers, accordion FAQ, submit newsletter, Intercom, autoplay/durasi video Careers — tidak ada nilai spesifik per elemen di CSS/HTML yang diunduh (transisi generik 150–300ms ada tapi tidak bisa dikaitkan ke satu elemen).
