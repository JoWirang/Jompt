# REPLICA PROMPT — Metrik Two (1:1)

Replicate the website https://metriktwo.example exactly as observed, 1:1, in English. This is site #46, batch 10, of the 2145-template project. Source of truth: the live visual inspection of Thursday 26 Nov 2026, ~07:43–07:52 +03 (Asia/Riyadh), desktop browser, observed live by Agot. If anything conflicts with other sources, the inspection report wins.

Page title: "The operating layer for AI | Metrik Two". H1: "The operating layer for AI" — the word rotates between screenshots: "operating" / "control" / "context" / "Metrik Two".

## Identity

- Name: Metrik Two. Positioning: "The operating layer for AI". Footer: "Copyright 2026 Anysource Inc."
- There is NO sign-in link anywhere. There is NO price, plan, tier, or Pricing page anywhere. The only money figures on the site are FUNDING, not prices: "raised over $200M cumulatively" (About), "We Raised $30M" / "bringing total funding to $42M" (Blog, 24 June 2026), "Metrik Two Raises $11M" (Blog, 17 Nov 2025). Label them as funding. DO NOT invent any price.

## Site map (build only these pages)

- Homepage — `index.html` — https://metriktwo.example
- Platform — `platform.html` — https://metriktwo.example
- About — `about.html` — https://metriktwo.example
- Blog — `blog.html` — https://metriktwo.example
- Customers — `customers.html` — https://metriktwo.example
- Integrations — `integrations.html` — https://metriktwo.example
- AI Transformation — `solutions-ai-transformation.html` — https://metriktwo.example
- Do NOT build: a Pricing page, a separate Contact page, a separate Careers page (link to `about.html#open-roles` instead — About carries the "Open roles" list), an Events page, individual product pages (Metrik Two Agents, Metrik Two Catalog, MCP Gateway, Shadow AI, Runtime Security, Agent IAM & Governance, ROI & Observability — link to anchors on `platform.html` instead), Solutions "AI Platform" / "IT & Security", individual case study or blog post pages, Docs, Trust Center, AI Maturity Assessment, Legal, Terms of Service, or Privacy Policy pages. Unverified links use `#` and are listed honestly in the diff report.
- "Book a demo" is the site's contact route — it scrolls to the demo form at the foot of each page.

## Announcement bar + header

- Announcement bar: "Meet us at AWS re:Invent" / "Book a meeting" (link target not recorded — use `#`).
- Logo "Metrik Two" on the left. Nav: "Product", "Solutions", "Integrations", "About", "Careers", "Customers", "Events NEW", "Blog". Button on the right: "Book a demo".
- "Product" was clicked and did NOT open any visible menu in the checked view — reproduce that honestly: a button that highlights on hover/click and opens no menu. The dropdown contents were never verified — do not invent them.
- "Integrations" → /integrations; "About" → /about; "Customers" → /customers; "Blog" → /blog; "Careers" → /about#open-roles; "Events" → `#`. "Book a demo" → scrolls to the demo form (`#book-demo`).

## Hero (homepage)

- H1: "The operating layer for AI" — the rotating word cycles: "operating" / "control" / "context" / "Metrik Two" (also seen as "The control layer for AI", "The context layer for AI", "The Metrik Two for AI").
- Subtext, verbatim: "Metrik Two takes your whole team from experimentation to all in on AI." and "Secure by design, governed by default, and built for enterprise scale."
- Controls: field "Email address" + button "Book a demo", plus a button "Pause background animation".
- The hero background animates. The pause button MUST be replicated and MUST work — it toggles the background animation off/on. Its click effect was not tested during observation (see §8A B3), so the working toggle is a disclosed replica choice.
- Logo strip (NOT a marquee — no marquee movement was observed): Decagon, Lemonade, Gusto, Opendoor, AngelList, PagerDuty, AppLovin, Baseten.

## "AI CONTROL PLANE"

- Eyebrow: "AI CONTROL PLANE". Heading: "Secure and control everything agents do".
- Four clickable tabs:
  - "See every agent, MCP, and skill in use"
  - "Govern every MCP and LLM call through one gateway"
  - "Define policies once, enforce them everywhere"
  - "Secure runtime execution with layered defenses"
- Dashboard cards/graphs appear in this section: "Tasks", "Top connectors by usage", "Usage", "Security alerts".
- Quote: "Metrik Two provides must-have visibility, control, and trust." — Travis McPeak, Head of Security • Cursor.
- Panel body text beyond the tab names was NOT recorded — do NOT invent it. Panels show the tab name, the dashboard cards, and an honest note.

## "AI ENABLEMENT"

- Eyebrow: "AI ENABLEMENT". Heading: "Turn every employee into an AI power user".
- Three clickable tabs:
  - "Give every agent the right context and capabilities"
  - "Let anyone create secure agents in seconds"
  - "Turn AI usage into ROI you can defend"
- Quote: "Metrik Two makes AI enterprise-ready." — David Soria Parra, Co-Creator of MCP • Anthropic.
- Panel body text beyond the tab names was NOT recorded — do NOT invent it.

## "The trusted platform for transformation"

- Three case-study cards:
  - Gusto — "Metrik Two helped us unlock a new, fundamentally different way to do our jobs." — Mike Wittig, CISO & CIO • Gusto
  - Jane — "Metrik Two has become the backbone of our AI strategy at Jane." — Mark Hazlett, Chief AI Transformation Officer • Jane
  - Homebase — "Metrik Two enabled us to drive AI transformation without every MCP, skill, or agent becoming another l…" (TRUNCATED in the page text — copy as-is with the same cut-off) — Justin Nazari, Senior Manager of AI Acceleration • Homebase
- Each with a "Read case study" link (individual case study pages were NOT opened — link to `#`).

## "What's new?"

- Four items:
  - "November 17" / "Metrik Two is a design partner of Personal Agent Protocol"
  - "November 17" / "Metrik Two now supports linked billing with Claude Platform"
  - "November 12" / "Agents aren't users: A practical guide to agent identity and least privilege"
  - "November 11" / "What the OCC's AI framework means for banks running agents"
- Link: "Read the blog" → /blog.

## "Frequently asked questions"

- Five questions, all CLOSED during observation (answers never opened, never verified):
  - "Who is Metrik Two for?"
  - "When should a company use Metrik Two?"
  - "How does Metrik Two work with our existing stack?"
  - "What does Metrik Two reduce or consolidate?"
  - "How is Metrik Two different from an MCP gateway?"
- Reproduce as a clickable accordion whose answers read: "Answer not verified — this FAQ item was closed and never opened during observation." DO NOT invent answers.

## "SEE THE PLATFORM IN ACTION" + "Book a demo" form

- Eyebrow: "SEE THE PLATFORM IN ACTION". Heading: "Make your company AI-native" (on AI Transformation the form heading is "Move from AI usage to delegated work").
- The "Book a demo" form appears at the foot of every page, with fields:
  - "Work email" (required), "First name" (required), "Last name" (required), "Company name", "Company size" (options: "1-50 employees", "51-200 employees", "201-500 employees", "501-1,000 employees", "1,001-5,000 employees", "5,000+ employees"), "Role" (options: "Executive", "VP / Head", "Manager", "Individual Contributor"), "How did you hear about us?" (options: "Friend or Colleague", "Event", "AI Chatbot", "Google", "LinkedIn", "X", "Other"), "Message (optional)", button "Book a demo".
- The form was never filled in or submitted during observation — on submit the replica shows an honest note, not a fake success flow.

## Footer

- "Platform" column: "Overview" (→ /platform).
- "ENABLEMENT" column: "Metrik Two Agents", "Metrik Two Catalog", "MCP Gateway" (→ anchors on /platform).
- "CONTROL" column: "Shadow AI", "Runtime Security", "Agent IAM & Governance", "ROI & Observability" (→ anchors on /platform).
- "Solutions" column: "AI Transformation" (→ /solutions/ai-transformation), "AI Platform", "IT & Security" (not opened → `#`).
- "Company" column: "About Us" (→ /about), "Careers" (→ /about#open-roles), "Customers" (→ /customers).
- "Resources" column: "Integrations" (→ /integrations), "Blog" (→ /blog), "Events", "AI Maturity Assessment", "Trust Center", "Docs", "Legal" (not opened → `#`).
- Social: "X", "LinkedIn" (URLs not recorded → `#`). "LLMS.TXT" (→ `#`).
- "Get an AI summary of this page": "Summarize this page with Claude" / "Summarize this page with ChatGPT" / "Summarize this page with Perplexity" (URLs not recorded → `#`).
- Badges as text (not badge images): "SOC 2 Certified", "HIPAA Compliant", "GDPR Compliant".
- "Copyright 2026 Anysource Inc.", "Terms of Service", "Privacy Policy" (not opened → `#`).

## Cookie notice (every page)

- Fixed bottom-right notice on EVERY page, exact text: "We use cookies to personalize content, run ads, and analyze traffic." Button: "Okay".
- The button was NOT clicked during observation — what happens after clicking was not verified. The replica hides the notice on click and records that as a replica choice.

## Platform — /platform

- Page title: "Metrik Two: AI Control Plane for Enterprise Agents". H1: "One platform to accelerate and control AI usage".
- Subtext: "Metrik Two gives teams a control plane for approved AI usage, a gateway for MCP requests, and the Metrik Two Agents runtime for agents created on Metrik Two infrastructure."
- Buttons: "Book a demo" / "Read the docs" ("Read the docs" → `#`, Docs not opened).
- Sections (names only — descriptions NOT recorded, do NOT invent them): "How Metrik Two works", "Metrik Two Agents", "Metrik Two Catalog", "MCP Gateway", "Shadow AI", "Runtime Security", "Agent IAM & Governance", "ROI & Observability".
- "Built for enterprise security and deployment": "SSO and SCIM", "Policy model", "Self-hosted deployment", "MDM rollout".
- No price, no video, same demo form and cookie notice.

## About — /about

- Page title: "About Metrik Two | The Simpler, Safer Way to Connect MCPs". H1: "Any tool. Any agent. Anywhere."
- Subtext TRUNCATED: "Metrik Two makes enterprise AI safe and simple. From the tools you already use to the agents you'll bu…" — copy as-is.
- "Our beliefs": "We're at an inflection point.", "Companies face two impossible choices.", "We're building that infrastructure."
- "Backed by the best minds in AI & security": investors "Khosla Ventures", "Felicis", "SVCI"; advisers "David Soria Parra" (Co-Creator of MCP - Anthropic), "Travis McPeak" (Head of Security - Cursor).
- "AI experts. Built this before." (no detail recorded).
- "Our values": "Say it.", "Ship it.", "Scale it."
- "Open roles" (recorded roles only — total count NOT recorded, do NOT invent it): "Founding Product Manager, Agents", "Member of Technical Staff - Site Reliability", "Forward Deployed Engineer".
- "raised over $200M cumulatively" — FUNDING, not a price.
- Same FAQ heading as the homepage. No price, no video, same demo form and cookie notice.

## Blog — /blog

- Page title: "Enterprise AI Blog | Enterprise AI Agent Insights & Resources". H1: "Featured Post".
- Featured post: "Secure Muse for the Enterprise via Metrik Two", "October 12, 2026" • "Andy Berman".
- "More Posts" including: "Metrik Two is a design partner of Personal Agent Protocol" ("November 17, 2026"), "Metrik Two now supports linked billing with Claude Platform" ("November 17, 2026"), "We Raised $30M" — "bringing total funding to $42M" (24 June 2026), "Metrik Two Raises $11M" (17 Nov 2025). The $30M/$42M/$11M figures are FUNDING, not prices.
- No price, no video, same demo form and cookie notice.

## Customers — /customers

- Page title: "Customer Results | Metrik Two". H1: "Customer results".
- Subtext: "See how teams across engineering, IT, and security use Metrik Two to connect every tool, agent, and MCP with the governance, visibility, and speed their business depends on."
- Hero: field "Email address" (placeholder "Enter your email...") + "Book a demo".
- "Featured case study": "How Lemonade Transformed Its MCPs Into a Governed AI Operating Model for 1700+ Employees With Metrik Two".
- Video: "Lemonade case study video" — a "Play video" button over a static poster; the video was NOT played, duration NOT recorded. Reproduce as a labelled thumbnail placeholder + "Play video" button. Clicking shows an honest note (playback/duration not verified). NO autoplay, 0 `<video>` tags anywhere.
- "More case studies": Gusto ("3,000+ Knowledge Workers"), Jane App ("800+ Knowledge Workers"), Homebase ("400+ Employees in Under 5 Months").
- No price; same demo form and cookie notice.

## Integrations — /integrations

- Page title: "MCP Server and AI Client Integrations | Metrik Two". H1: "Connect any MCP server to any AI client and roll it out with any MDM".
- Search box "Search MCP servers", selectors "AI client" and "MCP server" ("Choose an AI client" / "Choose an MCP server"), button "Show setup" (disabled until both are chosen).
- Tabs: "MCP servers 255", "AI clients 27", "MDM providers 11". "255 integrations found."
- Recorded integration examples (only these four — the full list of 255 was NOT recorded, do NOT invent more): Slack, Google Docs, GitHub, Datadog.
- "Identity providers": Okta, Microsoft Entra ID, Google Workspace, Rippling, "Any SAML 2.0 or OIDC provider".
- The contents of the "AI clients" and "MDM providers" tabs were NOT recorded — the replica shows an honest note for those tabs, not an invented list.
- No price, no video, same demo form and cookie notice.

## AI Transformation — /solutions/ai-transformation

- Page title: "Metrik Two for AI Transformation | Metrik Two". H1: "Transform AI newbies into AI natives".
- Subtext: "Give employees a golden path to useful agents, with platform and security controls built in."
- "Most AI usage still stops at chat": "Put approved capabilities where work happens", "Turn recurring work into agents", "Keep platform and security connected", "Expand from evidence".
- "Move from early adopters to broad usage", "Further reading", case-study quotes from Gusto, Jane, and Homebase (same text as on the homepage).
- Demo form with heading "Move from AI usage to delegated work"; same cookie notice. No price, no video.

## What does NOT exist

- NO loader/preloader (first load and both reloads went straight to the hero).
- NO video on the homepage, Platform, About, Blog, Integrations, or AI Transformation pages. The only video (Customers, Lemonade) is a static poster + "Play video" button, not autoplay.
- NO carousel or marquee.
- NO pricing, NO sign-in, NO separate Contact page, NO separate Careers/Events/Docs/Trust Center/Legal/Terms/Privacy page opened.
- NO pop-up or modal besides the cookie notice.

## Build rules

- All images are labelled CSS placeholders — NO generated images. No preview image was made (per Jo's order of 25 Nov 2026, previews are no longer generated).
- External JavaScript file only — 0 inline scripts. 0 `<video>` elements. Do NOT build a loader. Do NOT write "USD" anywhere in the build.
- The H1 word rotation interval (3 seconds) is a disclosed replica choice, since it was not recorded.
- The "Pause background animation" button must actually toggle the hero background animation.
- Tabs switch panels on click only (no auto-rotation). FAQ answers are honest "not verified" notes, not invented text.

### §8A — Gerakan individual

Ringkasan §8A: Documented: 10 movements. Not observed: 13 movements/elements. Not on the site: 10 elements.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| V1 | Kata H1 hero berputar (operating / control / context / Metrik Two) | Waktu berlalu / load halaman | Kata berputar: "operating" / "control" / "context" / "Metrik Two" — terlihat berbeda antar screenshot ("The operating layer for AI", "The control layer for AI", "The context layer for AI", "The Metrik Two for AI") | tidak tercatat | V |
| V2 | Animasi latar hero | Load halaman | Latar hero beranimasi; tombol "Pause background animation" tersedia di hero | tidak tercatat | V |
| V3 | Tab "AI CONTROL PLANE" menukar panel | Klik tab | Panel bertukar: "See every agent, MCP, and skill in use" / "Govern every MCP and LLM call through one gateway" / "Define policies once, enforce them everywhere" / "Secure runtime execution with layered defenses" | tidak tercatat | V |
| V4 | Tab "AI ENABLEMENT" menukar panel | Klik tab | Panel bertukar: "Give every agent the right context and capabilities" / "Let anyone create secure agents in seconds" / "Turn AI usage into ROI you can defend" | tidak tercatat | V |
| V5 | Kartu/grafik dashboard tampil | Load / scroll ke section | Kartu "Tasks", "Top connectors by usage", "Usage", "Security alerts" tampil di section control plane | tidak tercatat | V |
| V6 | Item FAQ tampil tertutup | Load halaman | Kelima pertanyaan FAQ tampil tertutup; jawaban tidak terlihat | tidak tercatat | V |
| V7 | Cookie notice muncul kanan bawah | Load halaman | Notice tampil di kanan bawah di setiap halaman: "We use cookies to personalize content, run ads, and analyze traffic." + tombol "Okay" | tidak tercatat | V |
| V8 | Tombol "Show setup" disabled | Load halaman Integrations | Tombol "Show setup" tampil disabled sebelum AI client dan MCP server dipilih | tidak tercatat | V |
| V9 | Form "Book a demo" tampil di kaki halaman | Load halaman | Form tampil dengan field Work email / First name / Last name / Company name / Company size / Role / How did you hear about us? / Message (optional) + tombol "Book a demo" | tidak tercatat | V |
| V10 | Field hero "Email address" + "Book a demo" tampil | Load homepage | Field "Email address" dan tombol "Book a demo" tampil di hero | tidak tercatat | V |
| B1 | Interval rotasi kata H1 | Waktu berlalu | Interval antar kata — tidak tercatat (gerakan teramati, angkanya tidak) | tidak tercatat | B |
| B2 | Durasi / easing animasi latar | Load halaman | Durasi dan easing animasi latar — tidak tercatat | tidak tercatat | B |
| B3 | Efek klik tombol "Pause background animation" | Klik tombol "Pause background animation" | Apakah animasi latar benar-benar berhenti/menyala saat diklik — tombol tidak diklik saat observasi | tidak tercatat | B |
| B4 | Transisi panel tab (Control Plane / Enablement) | Klik tab | Apakah ada transisi/fade saat panel bertukar dan durasinya — tidak diukur | tidak tercatat | B |
| B5 | Animasi kartu/grafik dashboard | Load / scroll | Apakah kartu/grafik beranimasi saat tampil dan durasinya — tidak diukur | tidak tercatat | B |
| B6 | Scroll-appear / scroll-reveal section | Scroll halaman | Section sekadar muncul saat scroll; apakah itu animasi scroll-reveal dan timing-nya — tidak diukur terpisah | tidak tercatat | B |
| B7 | Hover effect pada link / tombol | Hover | Efek hover — tidak diuji saat observasi | tidak tercatat | B |
| B8 | Jawaban FAQ saat item diklik | Klik pertanyaan FAQ | Isi jawaban tiap FAQ — semua item tertutup dan tidak dibuka saat observasi | tidak tercatat | B |
| B9 | Isi menu dropdown Product / Solutions | Klik "Product" / "Solutions" | Klik "Product" tidak membuka menu yang terlihat; isi dropdown tidak terverifikasi | tidak tercatat | B |
| B10 | Perilaku setelah klik "Okay" di cookie notice | Klik "Okay" | Apa yang terjadi setelah klik — tombol tidak diklik saat observasi | tidak tercatat | B |
| B11 | Validasi & submit form "Book a demo" | Isi form lalu klik "Book a demo" | Perilaku validasi dan apa yang terjadi setelah submit — form tidak diisi/dikirim saat observasi | tidak tercatat | B |
| B12 | Playback & durasi video Lemonade | Klik "Play video" di Customers | Apakah video diputar dan durasinya — video tidak diputar saat observasi | tidak tercatat | B |
| B13 | Layout mobile / tablet | Viewport sempit | Layout dan perilaku responsif — tidak dicek (hanya desktop) | tidak tercatat | B |
| X1 | Loader / preloader | — | Tidak ada loader/preloader di load pertama maupun kedua reload — langsung ke hero | — | X |
| X2 | Elemen video di homepage, Platform, About, Blog, Integrations, AI Transformation | — | Tidak ada elemen video di keenam halaman itu | — | X |
| X3 | Autoplay video | — | Video Lemonade di Customers tidak autoplay; tampil sebagai poster statis + tombol "Play video" | — | X |
| X4 | Carousel / marquee | — | Tidak ada carousel atau marquee yang teramati | — | X |
| X5 | Halaman Pricing / link "Pricing" | — | Tidak ada halaman Pricing; kata "Pricing" tidak ditemukan di teks homepage | — | X |
| X6 | Halaman Contact khusus | — | Tidak ada halaman Contact khusus; "Book a demo" adalah rute kontak yang ditampilkan | — | X |
| X7 | Link sign-in | — | Tidak ada link/tombol sign-in yang terlihat di header di halaman mana pun yang dikunjungi | — | X |
| X8 | Rotasi otomatis tab | — | Tidak ada auto-rotation tab yang teramati; tab hanya bertukar saat diklik | — | X |
| X9 | Harga / plan / tier | — | Tidak ada harga, plan, atau tier; angka $200M / $42M / $30M / $11M adalah pendanaan, bukan harga | — | X |
| X10 | Pop-up / modal lain | — | Tidak ada pop-up atau modal lain selain cookie notice | — | X |

Note on §8A: V = documented (observed in the inspection report), B = not observed, X = not on the site. All durations are "tidak tercatat" because no animation duration was actually measured during observation. The §8A table above is IDENTICAL row-by-row to the one in the specification (not translated).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://metriktwo.example — dicek terminal 27 Nov 2026, homepage 318.309 byte, CSS 2 file, total 228.941 karakter (`2od4agyqutp2i.css` 226.077 byte, `3tkr7cismrnql.css` 2.862 byte).
- Font: khTeka (sans utama; file `KHTeka_Medium-s.p.06xbeu3kc1oxl.woff2` dan `KHTeka_Regular-s.p.31bji3azy6049.woff2`), Fragment Mono (mono), Nothing You Could Do (handwriting).
- Warna token: `--color-primary: #fafafa` (background), teks `#1C1917`, aksen `#8b5cf6`, `--color-light-gray: #e5e7ec`, `--color-mid-gray: #888680`, `--color-accent-brown: #7d6553`, `--color-accent-gold: #a48977`.
- Prompt box / elemen utama: tidak ada inline `style="transition-..."` di form/button di HTML mentah. H1 class: `w-full text-[min(40px,calc(100cqw/11.9))] font-medium leading-[1.1] tracking-[-0.05em] text-[#1C1917] sm:text-[min(56px,...)] lg:text-[min(64px,...)]` — H1 40px (HP) / 56px (sm) / 64px (lg).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Default transition | 150ms | tidak tercatat | `--default-transition-duration:.15s` di `2od4agyqutp2i.css` |
  | Duration classes | 150 / 200 / 300 / 500ms | tidak tercatat | class `.duration-150/200/300/500` di CSS |
  | Fade-up (`rl-fade-up`) | 0,5 detik | cubic-bezier(.215, .61, .355, 1) (`--ease-out`) | `animation:rl-fade-up .5s var(--ease-out) both` di CSS |
  | Marquee hero carousel (`.cc-hero-carousel`) | 25 detik, linear, infinite | linear | `animation:25s linear infinite marquee-to-left/right` di CSS |
  | Spinner modal (`rl-modal-spin`) | 1,6 detik, linear, infinite | linear | `animation:1.6s linear infinite rl-modal-spin` di CSS |
  | Pagination kutipan (`.cc-quote-pagination`, lebar bar) | 4 detik, linear | linear | `transition:width 4s linear` di CSS |
  | Transisi umum (background/color/opacity/transform) | 0,15–0,4 detik | tersering cubic-bezier(.455,.03,.515,.955) (12×), lalu `ease` (43×) | `transition:` di CSS |
- Layout & mobile: container `--container-max: 1512px`; padding `px-4` (HP) / `md:px-6` / `lg:px-10`; grid `grid-cols-1` / `sm:grid-cols-2` / `md:grid-cols-3`–`4` / `lg:grid-cols-2`–`4`; breakpoint min-width 480 / 768 / 960 / 992 / 1512 / 1600px; `prefers-reduced-motion: reduce` ada (3 aturan di CSS); radius tersering 50% (4×), lalu `.25rem`, `4rem`, `4px`.
- Yang BELUM TERAMATI: class `rl-fade-up`, `.cc-hero-carousel`, dan `.cc-quote-pagination` TIDAK ada di HTML homepage mentah (kemungkinan dirender JS / dipakai halaman lain), sehingga durasi di atas tidak bisa dipetakan ke satu gerakan §8A tertentu — semua sel Durasi/Easing §8A tetap `tidak tercatat`. Interval rotasi kata H1 hero tidak ada di CSS/HTML. Tidak ada inline style transition di form/elemen utama.
