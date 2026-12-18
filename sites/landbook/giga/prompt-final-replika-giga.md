# Metrik East — B2B SaaS AI Support Agents Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds polished B2B SaaS landing pages: white canvas, black text, an orange accent, a pixel-style display H1, small mono eyebrows, scroll-linked hero colour strips, pinned scroll sections and dark chat panels.

## Goal
Rebuild the Metrik East website EXACTLY 1:1 with the source site — look, copy, numbers, colours, layout, components, motion and behaviour — without adding, changing or "fixing" anything. Metrik East is a fictional company selling AI support agents ("AI support agents that improve your metrics"). Follow the replica guide v2 and the specification below. Build ONLY from this specification. Views: homepage, `#/news` (the /blog redirect target), `#/contact`, `#/careers`, and the shared 404 for `#/pricing` and `#/about`.

## Rules
- Copy every text verbatim. Do not change numbers or dates.
- Do not add sections, pages, text, buttons, forms, popups, cookie banners, newsletters or other decoration that is not in the specification. The first-load cookie dialog IS part of the source and must be built.
- Video, moving images, WebGL or 3D canvas become labelled panels with CSS animation, NOT a video tag. All imagery is CSS gradients or inline SVG.
- Technology: HTML + CSS + JS in one self-contained `index.html` (inline CSS and JS, no external files or requests, 0 video tags).
- Do not write three-letter currency codes in the build. "$61M" is a Series A figure as shown, not a price.
- Hex values are visual estimates; fonts are described generically — use generic sans-serif and monospace stacks only.

---

# Replica Specification

- URL: https://metrikeast.example
- Site type: Company profile / B2B SaaS landing page — AI support agents
- Observation date: 27 Nov 2026 (08:22–08:28 +03), desktop viewport 1919×998; homepage scrolled fully, then reloaded once; all five paths opened in separate tabs — live desktop visual observation in a browser.
- Note: hex values are visual estimates.

## §1 Identity
- Site name: Metrik East
- URL: https://metrikeast.example
- Site type: Company profile / B2B SaaS landing page — "Metrik East: AI support agents that improve your metrics"
- Language: English
- Observation date: 27 Nov 2026 (08:22–08:28 +03), desktop viewport 1919×998

## §2 Site Map
| Page | Requested URL | Final URL | Observation status |
|---|---|---|---|
| Homepage | / | https://metrikeast.example | Loaded |
| Pricing | /pricing | https://metrikeast.example | 404 ("This one didn’t make orbit") |
| About | /about | https://metrikeast.example | 404 (same as /pricing) |
| Blog | /blog | https://metrikeast.example | REDIRECT to /news — loaded |
| Contact | /contact | https://metrikeast.example | Loaded |
| Careers | /careers | https://metrikeast.example | Loaded |

- /pricing and /about use ONE shared 404 page.
- /blog redirects to /news — the replica uses the news view; there is NO separate blog page.

## §3 Global Design
- White background; black text; orange accent ("SEE A DEMO" button) and a gradient of vertical colour strips in the hero (orange-red at the top to blue-teal at the bottom).
- Dark header on the homepage; white header on /news, /contact, /careers; dark brown header on the 404 page.
- Sans-serif typography; large H1; small mono labels for eyebrows.
- Black vertical "F. Honors" badge on the right edge while scrolling the homepage.

Measured CSS values (terminal inspection, 27 Nov 2026; homepage 425,646 bytes; 5 CSS files, 734,321 characters in total — 2-0j8bdp66x1n.css 4,400 + 2ex5rarj7yhk9.css 49,511 + 3av-nrncho56-.css 402,795 + 431i1_kcytkzj.css 1,311 + page.css 276,304 — plus 4 inline `<style>` blocks, 31,288 characters):
- Fonts: a custom sans + a custom mono + a custom pixel-line display face (pixel H1) + a variable sans; woff2 files: sans 400/500/600, mono 400 latin, pixel line, variable sans core. Use generic sans-serif / monospace stacks.
- Colour tokens: #fff, #000, #f2f1ec (cream background), #e8edef; default transition 150ms (--default-transition-duration: .15s).
- Main elements: H1 .hl-live 72px/64px, font var(--pixel) = pixel-line display, mono, monospace; utility-CSS duration classes 100/150/200/300/500/700/1000ms.
- Durations and easing:
  | element | duration | easing | source |
  |---|---|---|---|
  | hero-rise | 0.7 s | cubic-bezier(.16,1,.3,1) | page.css |
  | header-fade-in | 0.28 s | ease-out both | page.css |
  | header-letter-in | 0.28 s | cubic-bezier(.22,1,.36,1) both | page.css |
  | news-unfold | 0.24 s | cubic-bezier(.2,.7,.2,1) | page.css |
  | hero parallax drift | scroll-linked, no time duration | linear both, animation-timeline: scroll() | 3av-nrncho56-.css |
  | marquee | 18 s | linear infinite | page.css |
  | film-player-in / film-player-out | 0.4 s / 0.26 s | var(--film-ease) — value not found in the homepage CSS | page.css |
  | sheet open / close / lead / text | 480ms / 300ms / 240ms / 320ms | — | page.css |
  | chat caret (chat-caret) | 1.06 s | step-end infinite | page.css |
  | cb-wake / cb-call-in / cb-call-out | 0.55 s ease-out (delay 0.1 s) / 0.6 s cubic-bezier(.22,1.4,.36,1) (delay 0.7 s) / 0.32 s cubic-bezier(.4,0,.9,.4) | — | page.css |
  | cb-eq | 1.9 s | ease-in-out infinite alternate | page.css |
  | rocket-beacon | 1.5 s | step-end infinite | page.css |
  | cinema-drift | 24 s | ease-in-out infinite alternate | page.css |
  | news-beam-spin | 1.96 s | linear infinite | page.css |
- Layout and mobile: breakpoints 640 / 810 / 1024 / 1200 / 1280px; H1 72px; most frequent radius 12px (50×) and 50% (50×); prefers-reduced-motion present (57 rules); most frequent easing cubic-bezier(.16,.84,.32,1) (44×).
- NOT YET OBSERVED: 0 `<video>` in the raw homepage HTML. The header entrance (header-fade-in 0.28 s) is measured but not mapped to §8A row 2, because that row is about stickiness on scroll, not the load entrance. The pinned "Agents that keep getting better" section (§8A row 4): its scroll mechanism was not found as a named CSS rule on the homepage — stays "Not timed". Industry panel (§8A row 7) and cookie dialog (§8A row 1): no duration in the CSS. A gradient-drift keyframe exists but no animation uses it in the homepage CSS. No loader element in the raw HTML (0 occurrences of "loader").

## §4 Header / Navigation
- Sticky/fixed header: stays at the top throughout the homepage scroll, including at the footer.
- Homepage header: dark bar with the "Metrik East" logo on the left, dropdown buttons "Platform", "Solutions", "Industries", "Company" (all collapsed; NOT clicked), a "Sign in" link on the right and the orange "SEE A DEMO" button.
- On /news, /contact and /careers the same header appears on a white background. On the 404 page it appears on a dark brown background.
- Black vertical "F. Honors" badge stays on the right edge while scrolling the homepage.

## §5 Cookie Dialog — First Load Only
- The cookie dialog appears on the first load only, bottom left, as a white card. Exact text: "Your privacy choices" / "We use cookies and may “sell” or “share” personal information for advertising, as defined by California law. We honor the Global Privacy Control (GPC) signal." / links "Cookie Policy" · "Privacy Policy" / buttons "Customize", "Accept" and "Do Not Sell or Share My Personal Information". NO cookie button was clicked.
- After the first scroll down the dialog was no longer visible in the screenshots, and after a homepage reload the dialog did NOT appear again at the top. It could NOT be verified whether scrolling alone closes it or whether it only shows once per session.

## §6 Homepage — Section Order
1. Hero. 2. Customer logos. 3. "Metrik East agents are flexible." (industries). 4. "Agents that keep getting better." (pinned, steps 01–05). 5. "Turn every conversation into a better agent." (Build/Observe/Improve scroll animation). 6. Dashway customer story. 7. "See what Metrik East would resolve at your company." 8. Compliance strip + footer.

### Hero
- Eyebrow: "AI AGENTS FOR CUSTOMER EXPERIENCE". H1 (level 1): "No time to wait." Subheadline: "AI agents that resolve issues instantly across every channel and turn support from a cost center into a revenue generator."
- Below: "try talking to our agent" (appears twice in the page text), "Enter your work email to unlock Voice and Chat.", field "Work email", button "Continue", and "Used to personalize your five-minute demo and follow up."
- Large demo panel showing "Metrik East", "VOICE" (pressed), "CHAT", button "TALK" / "Talk to the Metrik East agent", and small controls labelled "Screw, left" and "Screw, right" (labelled panel in the replica).
- Hero background: vertical coloured strips / a curtain shifting from orange-red at the top to blue-teal at the bottom; colours and layout change on scroll, but NO duration was measured.

### Customer logos
- "Postwise", "Riva", "Dashway", "Ledgerline", "Afrisend", "Crumb", "Remedia Health", "Flexa", "Shiftly", "Pawhaven" (logos only, NO numbers beside them).

### Metrik East agents are flexible.
- Eyebrow "INDUSTRIES", subheadline "Swap rigid workflows for agents that adapt to your industry and its unique needs."
- Panel headed "See how Metrik East will improve your business." with "Explore your industry, or leave your work email and we’ll build a page for your company.", field "Your work email" and button "BUILD MY PAGE", controls "Previous panel" (disabled) and "Next panel" (NOT clicked), and industry buttons "Fintech", "Banking", "Technology", "Retail", "Telecom", "Healthcare", "Freight & Logistics", "Hospitality".
- The panel image strip shows a hand holding a payment terminal and a building detail (labelled panel in the replica).

### Agents that keep getting better.
- Subheadline "Orders, billing, accounts, and subscriptions, updated during the conversation."
- Steps: "01 The customer asks", "02 Metrik East checks the card", "03 Metrik East raises the limit", "04 Metrik East upgrades the card", "05 Metrik East gets better", beside a dark chat panel with a "Message" field and a "Send" button (disabled) and the word "waiting" at the start.
- This section is pinned on scroll and the highlighted step moves 01–05 as you scroll.
- The full chat messages are NOT quoted verbatim (the messages change on scroll and are small in the dark panel).

### Turn every conversation into a better agent.
- Eyebrow "HOW IT WORKS", subheadline "Bring your knowledge and tools together, follow every conversation, and use what you learn to improve your agent."
- Stage buttons "BUILD", "OBSERVE", "IMPROVE" and link "EXPLORE THE PLATFORM". The animated image is described on the page as "an AI agent built from your knowledge, tools, and guidance" and "Scroll through one continuous animation. Chapter titles appear and clear as the scene transforms. Use the stage buttons to jump between Build, Observe, and Improve."
- Visible stages: "Build." — "Bring your knowledge, tools, and guidance together." with "Knowledge", "Tools", "Guidance" merging into "Your agent"; "Observe." — "Conversations become a cloud of signal." with a large particle cloud; "Improve." — "What you learn becomes part of your agent." / "Your agent, but better" with a rising "Resolution rate" chart and "Agent updated".
- At one later scroll position the wording "Build." appeared again, so a single linear progression could NOT be verified; NO duration was measured.

### Dashway customer story
- "Dashway handles delivery issues end to end with Metrik East." — eyebrow "CUSTOMER STORY", image described as "A courier hands a red Dashway bag to a customer at her front door." (labelled panel in the replica).
- The quote begins "“At Dashway, we operate at a massive scale across services, platforms, and languages. Metrik East leveraged usage data to deliver measurable improvements, including fewer escalations, faster resolution paths, and more efficient workflows across our teams.”", "Jonah Reyes", "Co-Founder, Dashway", "Dashway result:" "90%+", "Did We Resolve Rate (DWR)", link "READ THE STORY" (NOT clicked).

### See what Metrik East would resolve at your company.
- Eyebrow "AI AGENTS FOR CUSTOMER SUPPORT", "AI agents for email, chat, and voice.", "Enter your work email to see what they’d resolve.", field "Work email" and button "SHOW ME".

### Homepage prices & statistics
- Prices: NONE visible on the homepage. NO price, plan or "$" figure in the homepage screenshots or page text.
- Statistics: "90%+" Did We Resolve Rate (DWR) for Dashway; "90+ languages" only appears in the /contact panel ("Multi-channel in 90+ languages."), NOT in the homepage hero text; the blog/footer claim "over 90% resolution accuracy in production" appears on /news (see §8).

## §7 Footer (homepage and subpages, same content)
- "COMPLIANT" — "SOC 2 Type II" (described as "SOC 2 Type II (AICPA) Independently audited security, availability, and confidentiality controls for SaaS systems."), "ISO 42001", "ISO 27001", "PCI DSS 4.0.1", and "1 more certification — view all on the Metrik East trust center" with "+1".
- Social links as "Metrik East on X" and "Metrik East on LinkedIn" (icons/links only; NO visible handle).
- Columns: "PLATFORM" — "Platform overview", "Build agents", "Observe outcomes", "Improve with Scout", "Agent Canvas", "Scout", "CLI", "Browser Agent"; "SOLUTIONS" — "Omnichannel", "Voice Experience", "Insights"; "INDUSTRIES" — "Fintech", "Banking", "Technology", "Retail", "Telecom", "Healthcare", "Freight & Logistics", "Hospitality", "All industries"; "COMPANY" — "Careers", "Blog", "Design", "Press kit", "Contact", "Trust Center".
- Legal: "Privacy Policy", "Cookie Policy", "Terms of Service", "Enterprise Pilot Terms", "Prohibited Use Policy", "Data Processing Addendum", "Your Privacy Choices", "Do Not Sell or Share My Personal Information".
- Copyright: "© 2026 Metrik East AI, Inc." The footer also holds the link "Metrik East, an Honorable Mention on Folio Awards". NO street address, phone number or email address in the footer.

## §8 Subpages

### /pricing and /about — 404 (ONE shared template)
- The URL stays as requested. Browser title: "Page not found | Metrik East". Exact 404 message: "ERROR 404" / heading "This one didn’t make orbit" / "The link is broken, or the page moved." / buttons/links "BACK TO HOME", "Platform", "Industries", "Blog" / "ALL OTHER SYSTEMS NOMINAL".
- Rocket line drawing labelled "DIALOG CAPSULE", "REASONING CORE", "VOICE I/O", "GUARDRAIL RING", "GRID FINS / TOOLS", "MEMORY INTERSTATE", "4X TOOL ENGINES", "INTEGRATIONS STAGE" (labelled panel in the replica). NO redirect. NO prices.

### /blog → /news — LOADED (redirect)
- Requested https://metrikeast.example, redirected to https://metrikeast.example. Browser title: "Blog | Metrik East". Heading: "Metrik East BLOG" / "The Metrik East Times", dated on the page "Thursday, November 26, 2026". Filters: "All", "Product & Technology", "Research", "Guides", "Filter", "Sort", "Ctrl K" search.
- Featured story: "Research" / "Nov 6, 2026" / "We rewrote one weight matrix to teach a 0.8B model conversation classification" / "Aster 5.1 took Openleaf-0.8B, a small open model, and doubled its accuracy on a classification task without fine-tuning it: no gradient steps, no adapters, no new parameters." / "By Mira Solano and Arjun Pell".
- "Latest" list: "Nov 6, 2026 — How we rebuilt Lumen in two days"; "Oct 22, 2026 — Event Telemetry: see exactly where a customer request went wrong"; "Sep 10, 2026 — A natural voice at every turn"; "Research — Sep 4, 2026 — Teaching a language model to stop thinking out loud"; "Aug 13, 2026 — Real-Time Synthetic Voice Detection Comes to Metrik East"; "Aug 11, 2026 — Scheduled callbacks for Metrik East voice agents"; "Research — Sep 28, 2026 — Teaching a frozen LLM to see — Projector-only vision for a production support agent".
- "More stories": "Jul 27, 2026 — Scout, now in Chatwell — Dashboards tell you what happened. Scout tells you why."; "Jul 14, 2026 — Introducing the Metrik East CLI — The Metrik East CLI puts the whole platform on the command line — agents, tickets, tests, KPIs, secrets, knowledge base, and deploys. Anything you can do in the console, you can now do from your terminal, a script, a CI job, or a coding agent."
- "From the archive": "May 7, 2026 — Real-Time Hallucination Correction at Zero Latency Cost", "Jan 22, 2026 — Agentic AI that Executes", "Dec 4, 2025 — Building a Prefill-First Classifier LLM", "Nov 5, 2025 — Metrik East Series A", "Oct 19, 2025 — Introducing Insights", "Oct 5, 2025 — Fluent by design", "Sep 28, 2025 — Introducing Intents & Tags", "Sep 21, 2025 — Introducing DWR surveys", "Aug 25, 2025 — Unveiling the new Metrik East identity", "Aug 25, 2025 — Scaling RAG to 100K+ Documents Without Lag".
- "Films": "Introducing Scout — Play the film — 2:37", "Our $61M Series A — 2:15", "A natural voice at every turn", "Introducing Metrik East CLI", "Introducing Scout", "Hallucination correction", "The browser agent", "Teo and Mira with Launchpad’s Dana Ruiz", "The hardest problems Metrik East’s AI solves", "Multi-party coordination at Dashway", "The next trillion-dollar AI platform" (labelled panels in the replica; films were NOT played).
- Newsletter: "The Metrik East Times, by email" / "New stories, in your inbox." / "Email address" / "Subscribe" / "By subscribing you agree to the Privacy Policy."
- Guide counts: "Choosing a platform — 17 guides", "Voice and languages — 15 guides", "Workflows and automation — 13 guides", "Architecture and integrations — 12 guides", "Reliability and governance — 11 guides", "Metrics and insight — 18 guides", "All 86 guides".
- Closing CTA: "GET A PERSONALIZED DEMO" / "Ready to see the Metrik East AI agent in action?" / "Metrik East's AI agents handle complex workflows at scale, from live delivery issues to compliance decisions, while maintaining over 90% resolution accuracy in production." / "SEE A DEMO".

### /contact — LOADED
- The URL stays. Browser title: "Contact | Metrik East". Heading in the page text: "Contact Metrik East". The visible top part is the "Request a demo" form: "Get started by connecting with our team", fields "First Name *" (placeholder "John"), "Last Name *" (placeholder "Doe"), "Email *" (placeholder "Work email address"), checkbox text "By completing this form, I agree to receive communications from Metrik East. I can unsubscribe at any time. For more information, please review our Privacy Policy.", button "Continue". NO form was filled/submitted.
- Right panel: "Enterprise AI that runs itself" with "Agents that get smarter on their own.", "Multi-channel in 90+ languages.", "Live in weeks, not months.", a Dashway card quoting "Partnerships like this are critical to delivering better outcomes for consumers on a global scale.", "40+ Countries", "50M Monthly consumers", "Jonah Reyes — Co-founder", "Trusted by world-class innovators" with the logos "DASHWAY" and "ledgerline", and "Enterprise-grade security" with badges SOC2, HIPAA, PCI, GDPR and ISO 42001.
- NO email address, phone number or street address on this page.

### /careers — LOADED
- The URL stays. Browser title: "Careers | Metrik East". Eyebrow "CAREERS". Heading: "Help build the future of human-like AI agents". Subheadline: "Our mission is to reprogram each of the world’s largest companies using AI, potentially reaching every human in the world." Button: "SEE OPEN ROLES".
- A large board shows many handwritten signatures and, at its foot, "ENGINEERING — 14 OPEN ROLES", "DESIGN — 1 OPEN ROLE", "SALES — 15 OPEN ROLES", "STRATEGY & OPERATIONS — 2 OPEN ROLES"; the page text also gives "32 open positions", "Engineering (14)", "Design (1)", "Sales (15)", "Strategy & Operations (2)", with filters "All teams" and "All locations" (NOT clicked).
- Five numbered principles shown in the text WITHOUT visible titles: (01) "We believe great products are born from great detail. Whether you’re an engineer, designer, or operator, we expect you to set a high bar and never compromise on quality. If your work is meaningful to you, it will be meaningful at Metrik East."; (02) "Don’t wait for permission. Do the research, ask AI, and figure it out. When you see a problem, you solve it. Every person at Metrik East has the agency to drive change and the responsibility to deliver."; (03) "Our advantage is speed, moving fast without breaking trust. We build and ship at a pace that surprises customers and competitors alike, while still holding ourselves to enterprise-grade standards."; (04) "We exist to give time back to humanity, starting with our customers. That means listening intently, responding quickly, and building solutions that directly move the needle for them."; (05) "Voice has never been perfected in tech history. We’re making it happen. Curiosity and bold ideas are how we get there. At Metrik East, you’re encouraged to experiment, question, and push past what seems possible."
- Benefits: "At Metrik East, we believe people do their best work when they feel their best." — "01 Full medical, dental, and vision coverage", "02 Monthly wellness benefit", "03 Catered lunches, snacks, and Dashway credits", "04 Monthly commuting stipend".
- "FILMS": "A natural voice at every turn — 1:37", "Introducing Metrik East CLI — 1:09", "Introducing Scout — 2:37", "Hallucination correction — 1:29", "The browser agent — 1:17", "Our $61M Series A — 2:15", "Teo and Mira with Launchpad’s Dana Ruiz — 35:56" (labelled panels in the replica; films were NOT played).
- Closing: "JOIN OUR TEAM" / "Join the team shaping how enterprises around the world communicate, solve problems, and scale support with human-like intelligence." / "SEE OPEN ROLES".

## §9 Components & Interaction
- Sticky/fixed header; "F. Honors" badge stays on the right edge.
- Cookie dialog: first load only; NOT clicked.
- "Agents that keep getting better" section pinned on scroll; steps 01–05 change.
- "Turn every conversation into a better agent" scroll animation: Build/Observe/Improve stages; a single linear progression NOT verified.
- Industry panel: "Previous panel" (disabled) / "Next panel" controls NOT clicked.
- Hero demo panel (VOICE/CHAT, TALK button): NOT tested.
- Email forms ("Continue", "BUILD MY PAGE", "SHOW ME") and the /contact form: NOT filled/submitted.
- Films on /news and /careers: NOT played.

## §10 Flows
- Hero form: Work email → "Continue". Industry form: Your work email → "BUILD MY PAGE". CTA form: Work email → "SHOW ME". /contact form: First Name* → Last Name* → Email* → consent checkbox → "Continue". NONE tested through to submit.

## §13 Not Yet Certain
- Contents of the Platform / Solutions / Industries / Company dropdown menus; any industry accordion panel; Previous / Next panel behaviour.
- Full verbatim chat messages in "Agents that keep getting better." (step titles and the initial "waiting" state are visible; individual messages change on scroll and are small in the dark panel, so they are NOT quoted verbatim).
- Results of the voice/chat demo, the email forms, or "BUILD MY PAGE" / "SHOW ME" (NO form was filled/submitted).
- Destinations of footer links, "READ THE STORY", "EXPLORE THE PLATFORM" or the social links.
- Individual role titles on careers (only team counts are visible on the first screen).
- The lower parts of /news, /contact and /careers from scrolling, because those pages were observed mainly at the top of the page + their page text — lower sections, article contents and film lists are reported from page text, NOT from step-by-step scrolling.
- Animation durations; and whether the privacy dialog appears again in a fresh browser profile.
- NO three-letter currency label is visible or used on any page; "$61M" is the Series A figure as shown, not a price.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Cookie dialog "Your privacy choices" appears on first load | Load | White card bottom left; after the first scroll it is no longer visible and it does not appear again after reload | Not timed | Verified |
| 2 | Sticky / fixed header | Scroll | Header stays at the top throughout the homepage scroll, including at the footer | Not timed | Verified |
| 3 | Hero background (vertical colour strips) changes on scroll | Scroll | Colours and layout change from orange-red at the top to blue-teal at the bottom | scroll-linked, no time duration (hero-parallax-drift, animation-timeline: scroll(), page.css) | Verified |
| 4 | "Agents that keep getting better" section pinned; highlighted step 01–05 moves | Scroll | The section sticks while scrolling and the highlighted step moves 01–05 with the scroll | Not timed | Verified |
| 5 | "Turn every conversation into a better agent" scroll animation (Build / Observe / Improve) | Scroll | Chapter titles appear and clear as the scene changes; Build, Observe, Improve stages are visible; at one scroll position "Build." appears again, so a single linear progression is NOT verified | film-player-in 0.4 s; film-player-out 0.26 s (easing var --film-ease, value not found in the homepage CSS) | Verified |
| 6 | "F. Honors" badge stays on the right edge while scrolling | Scroll | Black vertical badge stays on the right edge while scrolling the homepage | Not timed | Verified |
| 7 | Industry panel (Previous / Next panel) changes | Click | "Next panel" control NOT clicked; industry panel change NOT verified | Not timed | NOT verified |
| 8 | Hero demo panel (VOICE / CHAT) animates | Click / load | Demo panel NOT tested; demo animation NOT verified | cb-wake 0.55 s ease-out (delay 0.1 s); cb-call-in 0.6 s cubic-bezier(.22,1.4,.36,1) (delay 0.7 s); cb-call-out 0.32 s cubic-bezier(.4,0,.9,.4); caret 1.06 s step-end infinite (page.css) | NOT verified |
| 9 | Loader / spinner on load | Load | No loader or spinner | no loader element in the raw HTML (0 occurrences of 'loader' in homepage.html) | Does NOT exist |

§8A summary: documented: 6 motions. Not yet observed: 2 motions. Does not exist: 1 motion.

Status key: Verified = motion seen directly during observation; NOT verified = motion may exist but was not observed; Does NOT exist = motion does not exist on the source site.

## Responsive
- Only the desktop viewport 1919×998 was observed. Tablet/mobile behaviour is NOT verified. Use the measured breakpoints (640 / 810 / 1024 / 1200 / 1280px) as a neutral fallback: grids collapse to one or two columns, the pinned sections un-pin under 810px.
- Respect prefers-reduced-motion: no scroll-linked drift, no stage cross-fades, caret steady.

## What Does Not Exist
- NO standalone pricing/about pages (both 404); NO separate blog page (/blog redirects to /news).
- NO "$" prices on the homepage.
- NO email address, phone number or street address in the footer or on /contact.
- NO loader.
- NO video tags; no external fonts, images or scripts; no three-letter currency codes.

## Build
One `index.html` with inline CSS and JS. Fixed dark header (white on news/contact/careers, dark brown on 404) with dropdown buttons, "Sign in" and orange "SEE A DEMO"; vertical "F. Honors" badge fixed on the right edge. Hero with mono eyebrow, pixel-style H1 drawn with a monospace stack, email form, labelled demo panel and vertical colour strips that drift from orange-red to blue-teal with scroll. Customer logo row; industries panel with disabled "Previous panel"; pinned 01–05 steps section with a dark chat panel showing "waiting"; sticky Build/Observe/Improve stage section that swaps chapters with scroll and stage buttons; Dashway story; "SHOW ME" CTA; compliance strip and footer. Hash routes `#/news`, `#/contact`, `#/careers`, and `#/pricing` / `#/about` (404). Cookie card bottom left on first load only (session storage), hidden after the first scroll or a button press.

## Verify
- All copy matches §4–§8 verbatim, including curly quotes and apostrophes.
- No prices on the homepage; "$61M" only as the Series A figure.
- Steps 01–05 highlight in order while the section is pinned; Build/Observe/Improve stages change with scroll.
- Cookie card appears once and disappears on scroll; no loader.
- No `<video>`, no external requests, no http(s) URLs.
