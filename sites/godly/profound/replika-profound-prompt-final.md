# Final Replica Prompt — BriefcaseOps Lab

- Website URL: https://briefcaseopslab.example
- SITE TYPE: SaaS / AI marketing — multi-page company profile / landing page (AI platform for marketing, "AI Marketer")
- Observation date: 26 Nov 2026 (live desktop observation by Agot, 09:21–09:28 +03 Asia/Riyadh)
- Note: all hex values in this document are visual estimates, not values taken from a stylesheet.

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends — able to analyse and rebuild a website to match the original exactly 1:1.

# GOAL

Rebuild the BriefcaseOps Lab website (https://briefcaseopslab.example) so it matches the original EXACTLY 1:1 — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

# GROUND RULES

1. This is a rebuild task, not an audit. Do not stop at evaluation ("the design is good, score 8/10"). Record facts, then rebuild from those notes.
2. Work in 5 phases in order: IDENTIFY SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is complete and the specification is written.
3. Do not assume the shape of the site. Follow what EXISTS on the site.
4. What is copied is the DESIGN + CONTENT of the site itself (text, numbers, images, structure). This replica is for learning and design reference only, not for publication as another product.

# PHASE 0 — SITE TYPE & SITEMAP

- Site type: SaaS / AI marketing — multi-page landing page.
- Multi-page site. Pages to rebuild (7 pages): Homepage (https://briefcaseopslab.example), Pricing (https://briefcaseopslab.example), Blog (https://briefcaseopslab.example), Careers (https://briefcaseopslab.example), Contact Sales (https://briefcaseopslab.example), Aim product page (https://briefcaseopslab.example), 404 page for /about (https://briefcaseopslab.example).
- Pages behind sign-in / not opened — DO NOT build: "Log in" (not opened), the header Platform / Resources / Solutions dropdowns (not expanded — contents unverified), and footer links other than the pages above (Enterprise, Newsroom, Media, Integrations, Research Hub, BriefcaseOps Lab Index, Articles, Events, Webinars, BriefcaseOps Lab Knowledge Base, Changelog, Brand Assets, Engineering Blog, AEO Report, Vulnerability Reporting, AI Instructions, Legal, Projects, Agents, Documents, Collaboration, MCP, Prompt Volumes, Agent Analytics, Answer Engine Insights, Pages, Shopping, Customers, AEO Teams, Content Teams, PR & Brand Teams, Agencies, Twitter, Linkedin) — replicate those as labelled links only.
- Notes: /contact redirects to /contact-sales. /about does NOT exist — it shows the site's 404 page (tab title stays "The AI Platform to Power Your Marketing | BriefcaseOps Lab").
- Content: mostly static text. No video element exists on any page opened. Theme throughout: black background, white text, grey secondary text, white pill buttons, thin dashed vertical grid lines.

# PHASE 1 — OBSERVATION (facts recorded, 26 Nov 2026)

## 1.1 Loader / preloader
- NO loader was visible on any page. No logo, text, percentage, spinner, or progress bar appeared while opening the homepage, /pricing, /about, /blog, /contact (redirected), /careers, or /features/aim; each tab went straight to its content. Duration: not recorded.

## 1.2 Header / navigation
- Logo: "BriefcaseOps Lab".
- Menu: "Platform", "Resources", "Solutions", "Customers", "Pricing", "Careers", "Log in", "Get a Demo".
- Announcement bar on every page: "Webinar — Join our webinar on the future of marketing teams, featuring Forrester. Register here →" (a static bar, not a modal).

## 1.3 Hero (homepage)
- H1 (final word rotates — seen as "ChatGPT" in the first screenshot and as "AI search platforms" in the DOM text): "The AI marketing platform to win in ChatGPT" / "The AI marketing platform to win in AI search platforms".
- Subtext (truncated in the DOM view): "Multiply what you can accomplish with an AI Marketer trained on what consumers prompt, what agents crawl, and how Answer Engines talk about you."
- Hero button: "Get a Demo".

## 1.4 Sections in order (homepage)
(a) "See your AI Marketer at work" — demo tabs "AEO content", "Paid ads campaign" (selected), "Landing page"; animated chat "Create a paid ads campaign for Wrenfield around battery life and health." / "Working" / "2s"; read-only textbox "Message" with buttons "Add files and more", "Dictate", and "Stop generation" (disabled).
(b) "Powering leading marketing teams" — Zoom, RBC, Figma, Cursor, Walmart, Comcast; link "Meet our customers".
(c) "The rise of AI Search created an impossible amount of work for marketers" — above an animated constellation/network of small brand icons.
(d) "Your AI Marketer makes it possible" — "It identifies the work worth doing, drafts it, and pings you for approval." Tabs "AEO/SEO", "Content", "Social", "Growth", "PR and Comms", "Product Marketing", "Brand"; AEO/SEO heading "Wins AI answers by creating, optimizing, and influencing the pages behind them".
(e) "Underpinned by the context marketers need" — "Every AI Search signal and a living synthesis of your brand's data." Articles "Know what people are asking AI", "Understand what AI says back", "Real-time brand context to power Agents you trust".
(f) "Engineered for marketers with higher standards" — "The world's first AI harness for marketing built for masters of their craft." Customer carousel, 5 stories: Plaid "50% increase in Plaid's AI Search visibility while saving time with BriefcaseOps Lab Agents" (Hannah Hughes, Chief Marketing Officer); MongoDB "30% Time saved using BriefcaseOps Lab Agents" (Fiona Erickson); Gr0 "100x Increase in monthly revenue from AI systems for one client." (Kevin Miller, CEO); Ramp "7x Increase in brand visibility for key topic" (Robert Lipman); Zoom "16 competitors surpassed in visibility rankings for key topic" (Marla Davies).
(g) "Reinforced by every new data point" — "Your AI Marketer learns from what worked, closing the loop between action and result." 5 capabilities: "Prove impact on AI-driven traffic", "Benchmark your site against peers", "Verify the accuracy of AI claims", "Measure your brand's sentiment in Answer Engines", "Track how visible your products are in ChatGPT Shopping".
(h) "Enterprise capabilities trusted by a third of the Fortune 100" — "Track real transformation with Command Center", "RBAC, SCIM, SOC 2", "200+ Integrations"; Command Center panel ("Agent Runs", "Usage by Category", "Active Users", "Power Users"); Power Users panel: "3,140 Hours saved", "1,642 Agent runs", "4,039 Hours saved", "1,728 Agent runs", "2,684 Hours saved", "894 Agent runs".
(i) "Backed by industry-leading research and data science" — "Stay at the frontier of agentic marketing and AI Search with proprietary, bleeding-edge insights." Popular articles: "The AI mention effect" (1 Jul, 2026, Nikolas Laskaris), "Commercial conversations in ChatGPT more than doubled in a year" (13 Aug, 2026, Davis McCain), "Is once a day enough?" (8 Jul, 2026, Jennifer Zou).
(j) Final CTA: "The frontier marketing platform to win AI Search" — "Reach millions of consumers who are using AI to discover new products and brands." Button "Get a Demo".
- "Brand records" cards (homepage, auto-rotating, 6 cards): Company 23 references, Audience 33, Competitor 18, Offerings 36, Strategy 19, Execution 21; note "Press Escape to stop automatic rotation."
- Logos and section headings fade/blur in on scroll (a logo was briefly blurry, then sharp).

## 1.5 Footer (same on all pages)
- Platform: Aim, Projects, Agents, Documents, Collaboration, MCP, Prompt Volumes, Agent Analytics, Answer Engine Insights, Pages, Shopping.
- Resources: Articles, Events, Webinars, BriefcaseOps Lab Knowledge Base, Customers, Blog, Changelog, Brand Assets, Engineering Blog, AEO Report, Integrations.
- Company: Enterprise, Pricing, Careers, Newsroom, Contact us, Media, Vulnerability Reporting, AI Instructions, Legal.
- Solutions: AEO Teams, Content Teams, PR & Brand Teams, Agencies.
- Data: BriefcaseOps Lab Index, Research Hub.
- Social: Twitter, Linkedin.
- No street address, email address, or phone number is shown in the footer. "All services are online". Copyright: "© 2026 BriefcaseOps Lab" / "All rights reserved."

## 1.6 Prices
- There is NO numeric price anywhere on any page observed. The Pricing page (https://briefcaseopslab.example title "Pricing | BriefcaseOps Lab") has H1 "Flexible plans for every brand" (brands view) / "Flexible plans for every agency" (agencies view), toggle "For brands" / "For agencies". The only tier shown in both views: "Enterprise" / "Agency Enterprise", price "Custom", "Tailored packages" / "Tailored pricing terms". No currency symbol or currency code is shown.
- Brands text: "From solo founders to global enterprises, BriefcaseOps Lab delivers the visibility, insights, and control you need to win in AI Search." / "For large enterprises managing complex, multi-market AI visibility."
- Features include "Answer Engine Insights", "BriefcaseOps Lab Agents", "AI Marketer (Aim)", "All 10 platforms tracked", "Agents", "BriefcaseOps Lab Sheets", "Opportunities", "Unlimited" domain, "All time" history, exports "CSV, JSON", "API — Yes", "SSO — Yes", "Dedicated Slack", "Dedicated Specialist with 24 hour SLA".
- Agencies view: "Agency mode to manage Workspaces", "Tailored Client Workspaces", "Dedicated agency partner", "Dedicated go-to-market support", "Premium Slack support"; logos Golin, Edelman, Dentsu, Wpromote.
- FAQ heading "Frequently asked questions", "Last updated: November 16, 2026".
- No prices on the Aim, Careers, Blog, or Contact pages either.

## 1.7 Video
- NO video element was observed in the DOM of the homepage, Pricing, Blog, Contact Sales, Careers, or Aim page. No autoplay, play button, or video duration was found. NOT clicked: the first Blog card (24 Nov 2026, "YouTube is the most cited domain in Google AI Overviews and AI Mode") uses a thumbnail image containing a YouTube play-icon graphic; the homepage demo "See your AI Marketer at work" is an animated product chat UI, not a video. Replicate the Blog thumbnail as a labelled panel (not clickable, not playing) and never use a video tag in the build.

## 1.8 Cookie dialog / pop-up / modal / forms
- Cookie dialog on every page, bottom right, not clicked: heading "Cookie preferences"; body "We use cookies to improve the site and further, as described in our Cookie Policy. You can opt out of certain cookies."; buttons "Accept all", "Reject all", "Customize". Replicate it as a dialog that can be dismissed; never auto-accept. No other pop-up or modal was visible.
- Forms (seen, not filled in): Contact Sales — heading "How can we help?", fields "Full name*", "Work email*", "Company*", "Company size*" (dropdown), "How did you hear about us?*" (textarea), checkbox "We're an agency", button "Send message", link text "You can also email us at our sales email" (the actual address is not shown in the text — do not invent it). Blog newsletter: "Never miss an update" / "Get all the news and updates about BriefcaseOps Lab, directly to your inbox.", field "Email*", button "Subscribe". No forms on Pricing, Careers, or Aim.

## 1.9 Other pages
- Blog (https://briefcaseopslab.example), title "AI Marketing News and Updates | BriefcaseOps Lab", H1 "News and updates about BriefcaseOps Lab", button "Subscribe", filters "All posts", "Insights", "Company", "AI", "Research", "Technology", "Product", search "Search posts". Latest posts: 24 Nov 2026 / Research "YouTube is the most cited domain in Google AI Overviews and AI Mode" (Davis McCain; "appearing in 37% and 27% of US answers"); 24 Nov 2026 / Product "Introducing the Amazon PDP Integration in BriefcaseOps Lab"; 23 Nov 2026 / Research "How people use Muse" (Allison Huang); 18 Nov 2026 / Research "The B2B buyer journey with AI". No prices.
- Contact Sales (https://briefcaseopslab.example), title "Contact Sales — Book a BriefcaseOps Lab Demo | BriefcaseOps Lab", H1 "Talk to our sales team", subtext "Connect with our sales team to explore how we can support your use case.", bullets "Demo of the BriefcaseOps Lab platform", "Custom report of your brand's visibility", quote from Ashley Nguyen, SEO Strategist at Ramp: "Identifying and analyzing LLM insights for AEO has been a key priority for the Ramp team. BriefcaseOps Lab allowed us to uncover behavioral patterns that traditional SEO tools couldn't fully capture."; form as in §1.8; heading "The teams we empower". No prices, no email address shown.
- Careers (https://briefcaseopslab.example), title "Careers at BriefcaseOps Lab | BriefcaseOps Lab", H1 "Help us build the marketing platform for the AI era", subtext "Join a team of ambitious builders shaping how marketing gets done", button "View open roles". Sections: "Life at BriefcaseOps Lab" / "Our culture is the best product we've built"; "Our mission" — "BriefcaseOps Lab enables marketing teams to win in the age of superintelligence"; "Core values" — "Clear, egoless communication", "Fractal speed", "Obsessive craftsmanship"; benefits "Competitive compensation" ("Strong base salary and significant equity in a company that raised over $300M and scaled from Seed to Series D in 18 months."), "Growth potential", "Flexible time off", "Daily meals", "Late night Ubers", "Health & wellness", "Retirement planning". "Open Positions" — "90 open positions", filters Department / Location; example roles only (NOT a complete list): "Head of Design" (New York), "Member of Technical Staff, Backend" (New York / San Francisco / Buenos Aires), "Enterprise Account Executive" (New York / San Francisco / Singapore / London). No prices, no per-role salary recorded.
- Aim (https://briefcaseopslab.example), title "Aim: Your AI Marketer | BriefcaseOps Lab", sub-nav "AI Marketer" / "Projects", H1 "Meet your AI Marketer", subtext "Research, write, report, and collaborate with a superintelligent teammate who knows your brand.", button "Get a Demo". Example projects: "Address the security objection heard on 40% of demos with…", "Optimize pricing page for higher AI readability", "Turn the recurring QuickBooks migration question into a help doc", "Trending Prompt Volumes: Publish a NetSuite alternatives page", "Earn citations on 'best ERP for manufacturing'". Moving icon/project row: "Security", "Pricing", "Quickbooks migrations", "Competition", etc. Quote: "The projects Aim surfaces are literally gold. They are perfectly aligned to what we're trying to accomplish." (Sarah Shaffer, Organic Growth Manager). Steps [01] "Identify — Get alerted to the opportunities that matter most to your brand's success", [02] "Plan — Get data-backed briefs that turn every opportunity into a plan", [03] "Execute — Get one-click handoffs to BriefcaseOps Lab Agents", [04] "Measure — Get a system that closes the loop with impact measurement" (Visibility Score "48.3%", Citation Share "27.4%"), [05] "Co-work — Get an AI marketing expert trained on your data". Cross-links: "Documents — A unified document layer for Agent outputs and collaboration", "Sheets — Run Agents at scale across structured data inputs", "Agents — Automate AI-optimized marketing workflows", "Skills — Reusable instructions to accelerate and standardize". FAQ questions (folded, not opened): "What is BriefcaseOps Lab AI Marketer?", "What is a BriefcaseOps Lab Project?", "What data does AI Marketer look at when creating Projects?", "What kinds of opportunities does AI Marketer surface?", "How is AI Marketer different from a general AI assistant or copilot?", "Who is AI Marketer built for?". No prices, no form.
- 404 /about (https://briefcaseopslab.example), tab title stays "The AI Platform to Power Your Marketing | BriefcaseOps Lab", H1 "404: Page Not Found", "Oops! It seems you've ventured into uncharted territory.", button "Return to Home". There is no "About" link in the header or footer.

## 1.10 Colours & typography
- Colours (visual estimates): main background black, main text white, secondary text grey, main pill buttons white (white background, black text), thin dashed vertical grid lines in dark grey. No bright accent colour recorded; the site is black-white-grey throughout.
- Typography: grotesque sans-serif, medium–bold for H1 (exact weight not recorded); regular sans-serif body; monospace for small labels/statistics where shown. Hero H1 and body text left-aligned. Copy all text verbatim, including capitalisation and punctuation.

# PHASE 2 — SPECIFICATION

Write the specification in the 12-heading v2 format (Identitas, Peta Situs, Palet Warna, Tipografi, Layout Umum, Urutan Section per Halaman, Per Section, Komponen & Interaksi, Alur, Responsif, Yang Tidak Ada, Yang Belum Pasti) in Bahasa Indonesia, from the observation above only. Do not invent anything; what is unverified is written as "tidak tercatat" / an honest placeholder.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Kata akhir H1 hero berputar ("ChatGPT" ↔ "AI search platforms") | Otomatis | Kata akhir H1 berganti antara "ChatGPT" (terlihat di screenshot pertama) dan "AI search platforms" (terlihat di teks DOM) | tidak tercatat | V |
| 2 | Chat demo hero beranimasi ("Working" / timer "2s") | Otomatis saat demo tampil | Panel chat menampilkan prompt "Create a paid ads campaign for Wrenfield around battery life and health." lalu status "Working" dengan timer "2s" | working-shimmer 1s linear infinite; running-dot-pulse 1.3s ease-in-out infinite (CSS) | V |
| 3 | Logo dan heading section fade/blur masuk saat scroll | Scroll, saat masuk viewport | Logo sempat blur lalu menjadi tajam; heading section masuk dengan fade/blur saat scroll | logo-blur-in/out .5s cubic-bezier(.25,.46,.45,.94) both; fadeBlurInUp .3s ease-out forwards (CSS) | V |
| 4 | Jaringan/konstelasi ikon brand mengambang | Otomatis | Ikon-ikon brand kecil membentuk jaringan/konstelasi animasi di balik "The rise of AI Search created an impossible amount of work for marketers" | grid-walk 10s linear infinite; shape-drift 14s cubic-bezier(.4,0,.2,1) infinite alternate; zero-click-gradient 8s linear forwards infinite (CSS) | V |
| 5 | Kartu "Brand records" berputar otomatis (6 kartu) | Otomatis | Kartu berputar otomatis: Company 23 references, Audience 33, Competitor 18, Offerings 36, Strategy 19, Execution 21; catatan "Press Escape to stop automatic rotation." | context-card-enter .45s cubic-bezier(.15,0,.01,1) .3s backwards; context-card-arrive .7s (CSS) — interval rotasi tidak tercatat | V |
| 6 | Carousel cerita customer (5 cerita) | Otomatis / klik Previous/Next | Carousel menampilkan 5 cerita: Plaid, MongoDB, Gr0, Ramp, Zoom | ramp-card-reveal 2s cubic-bezier(.25,.46,.45,.94) forwards; ramp-cards-reveal 1s (CSS) | V |
| 7 | Carousel kemampuan platform (5 kemampuan) | Otomatis / klik | Carousel menampilkan 5 kemampuan: "Prove impact on AI-driven traffic", "Benchmark your site against peers", "Verify the accuracy of AI claims", "Measure your brand's sentiment in Answer Engines", "Track how visible your products are in ChatGPT Shopping" | tidak tercatat | V |
| 8 | Panel Command Center tampil (Agent Runs, Usage by Category, Active Users, Power Users) | Load halaman / scroll | Panel menampilkan "Agent Runs", "Usage by Category", "Active Users", "Power Users" ("3,140 Hours saved", "1,642 Agent runs", "4,039 Hours saved", "1,728 Agent runs", "2,684 Hours saved", "894 Agent runs") | tidak tercatat | V |
| 9 | Baris ikon dan kartu proyek halaman Aim dalam layout bergerak/carousel | Otomatis | Baris ikon dan kartu proyek ("Security", "Pricing", "Quickbooks migrations", "Competition", dst.) tampil dalam layout bergerak/carousel | tidak tercatat | V |
| 10 | Toggle Pricing "For brands" / "For agencies" | Klik toggle | Toggle mengganti tampilan: H1 "Flexible plans for every brand" (tier "Enterprise") ↔ H1 "Flexible plans for every agency" (tier "Agency Enterprise") | tidak tercatat | V |
| 11 | Pergantian tab demo ("AEO content" / "Paid ads campaign" / "Landing page") | Klik tab | Tab "Paid ads campaign" terpilih saat observasi; tab lain tidak diklik, isi dan perilaku pergantiannya belum terverifikasi | tidak tercatat | B |
| 12 | Pergantian tab kemampuan AI Marketer ("AEO/SEO", "Content", "Social", "Growth", "PR and Comms", "Product Marketing", "Brand") | Klik tab | Hanya heading tab "AEO/SEO" tercatat ("Wins AI answers by creating, optimizing, and influencing the pages behind them"); tab lain tidak diklik, isinya belum terverifikasi | tidak tercatat | B |
| 13 | Pergantian tab kategori riset ("Popular" / "Answer Engines" / "Industry verticals") | Klik tab | Tab kategori ada; tab selain default tidak diklik, isi tiap kategori belum terverifikasi | tidak tercatat | B |
| 14 | Tombol carousel customer "Previous" / "Next" | Klik tombol | Tombol ada; tidak diklik saat observasi, perilaku perpindahan cerita belum terverifikasi | tidak tercatat | B |
| 15 | Accordion FAQ halaman Aim (6 pertanyaan) | Klik pertanyaan | Pertanyaan terlipat dan tidak dibuka saat observasi; perilaku buka/tutup dan isi jawaban belum terverifikasi | accordion-down/up .2s ease-out (CSS) | B |
| 16 | Tombol dialog cookie ("Accept all" / "Reject all" / "Customize") | Klik tombol | Dialog ada di setiap halaman; tidak ada tombol yang diklik saat observasi, efek pilihan belum terverifikasi | tidak tercatat | B |
| 17 | Filter dan pencarian Blog ("All posts", "Insights", "Company", "AI", "Research", "Technology", "Product", "Search posts") | Klik filter / ketik pencarian | Filter dan pencarian ada; tidak dipakai saat observasi, hasil penyaringan belum terverifikasi | tidak tercatat | B |
| 18 | Detail state hover | Hover | State hover: tidak tercatat detailnya | 150ms (default transition, --default-transition-duration:.15s, CSS) | B |
| 19 | Durasi / interval rotasi kata akhir H1 hero | Otomatis | Kata berputar, tetapi durasi tampil tiap kata dan interval pergantiannya tidak diukur | tidak tercatat | B |
| 20 | Durasi / interval rotasi otomatis kartu "Brand records" | Otomatis | Kartu berputar otomatis, tetapi interval pergantian kartunya tidak diukur | tidak tercatat | B |
| 21 | Pengiriman form (Contact Sales "Send message", newsletter Blog "Subscribe") | Klik tombol kirim | Form terlihat dan tidak diisi; tombol kirim tidak diklik, hasil pengiriman belum terverifikasi | tidak tercatat | B |
| 22 | "Press Escape to stop automatic rotation." | Tekan Escape | Catatan ada di halaman; tombol Escape tidak ditekan saat observasi, perilaku berhentinya belum terverifikasi | tidak tercatat | B |
| 23 | Loader / preloader | — | Tidak ada loader di halaman mana pun yang dibuka | tidak tercatat | X |
| 24 | Elemen video | — | Tidak ada elemen video yang teramati di DOM homepage, Pricing, Blog, Contact Sales, Careers, atau halaman Aim | tidak tercatat | X |
| 25 | Marquee logo / teks berjalan | — | Tidak ada marquee yang teramati | tidak tercatat | X |
| 26 | Counter angka beranimasi | — | Tidak ada counter angka beranimasi yang teramati (angka Power Users tampil statis) | tidak tercatat | X |
| 27 | Pop-up / modal selain dialog cookie | — | Tidak ada pop-up atau modal lain yang terlihat; strip "Webinar" adalah bar pengumuman statis, bukan modal | tidak tercatat | X |

Documented: 10 movements. Not observed: 17 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://briefcaseopslab.example — dicek terminal 27 Nov 2026, homepage 531.861 byte, CSS 7 file, total 594.138 karakter (`00xhinw8qit-3.css` 493.445 byte, `2_ika5o_t_373.css` 36.990 byte, `0xq8gcge4lm3f.css` 31.763 byte, `0gxfksicpld66.css` 13.975 byte, `1bejz8w_d5932.css` 13.259 byte, `3fi6obffgm39t.css` 4.031 byte, `1e8zhgxgsd_1j.css` 678 byte).
- Font: **Inter** (interVariable; fallback SF Pro Display, system-ui) + mono `var(--font-mono)`. File woff2: `InterVariable-s.p.2v4uvb3i5caxn.woff2`.
- Warna token: tidak tercatat — tidak ada token warna `--*` yang terpetakan dari CSS yang terdownload (CSS berbasis utility Tailwind).
- Prompt box / elemen utama: H1 class `h2-mobile md:h2-desktop` — 36px HP (line-height 40px) / 48px desktop (line-height 56px), font-weight 500, letter-spacing -0.81px HP / -1.08px desktop. Container `max-w-272` (1088px), padding inline mobile 20px / desktop 16px (`--container-padding-inline-mobile/desktop`). Inline style: hanya `transition-delay` (0 / 25 / 280 / 305ms) pada elemen dot — durasi transisi tidak tercatat di inline style.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Default transition | 150ms | `--default-transition-duration:.15s` | CSS |
  | Logo blur in/out (Sz6MSG_logo-blur-in/out) | .5s | cubic-bezier(.25,.46,.45,.94) both | CSS |
  | Fade-blur masuk (fadeBlurInUp) | .3s | ease-out forwards | CSS |
  | Stagger fade-in | .6s | cubic-bezier(.25,.46,.45,.94) forwards | CSS |
  | Stagger fade-in soft | .9s | cubic-bezier(.25,.46,.45,.94) forwards | CSS |
  | Working shimmer demo (GrKW-a_working-shimmer) | 1s | linear infinite | CSS |
  | Running dot pulse (_3F2B1W_running-dot-pulse) | 1.3s | ease-in-out infinite | CSS |
  | Success halo (I24L8a_successHalo) | 1.2s | ease-in-out forwards | CSS |
  | Grid walk konstelasi (grid-walk) | 10s | linear infinite | CSS |
  | Shape drift (shape-drift) | 14s | cubic-bezier(.4,0,.2,1) infinite alternate | CSS |
  | Zero-click gradient | 8s | linear forwards infinite | CSS |
  | Context card enter | .45s | cubic-bezier(.15,0,.01,1), delay .3s, backwards | CSS |
  | Context card arrive | .7s | cubic-bezier(.15,0,.01,1), delay .3s, backwards | CSS |
  | Ramp card reveal | 2s | cubic-bezier(.25,.46,.45,.94) forwards (default --duration) | CSS |
  | Ramp cards reveal | 1s | cubic-bezier(.25,.46,.45,.94) forwards | CSS |
  | Accordion buka/tutup (accordion-down/up) | .2s | ease-out | CSS |
  | Header banner masuk (header-banner-enter) | 1.4s | cubic-bezier(.19,1,.22,1), delay .4s, both | CSS |
  | Skeleton loading | 8s | ease-in-out infinite | CSS |
  | Skeleton fade out (profoundSkeletonFadeOut) | .52s | ease-out forwards | CSS |
  | Chart pattern shimmer | 1.45s | ease-in-out infinite | CSS |
  | Blink caret | 1s | step-end infinite | CSS |
  | Marquee (marqueeScroll) | 50s | linear infinite (+ reverse) | CSS — tetapi tidak teramati di observasi browser |
  | Sheet rise (_3F2B1W_sheet-rise) | .42s | cubic-bezier(.19,1,.22,1) | CSS |
  | Card enter (_3F2B1W_card-enter) | .32s | cubic-bezier(.25,.46,.45,.94) both | CSS |
  | Progress sweep (_7Gk3pG_progress-sweep) | 1.6s | cubic-bezier(.25,.46,.45,.94) infinite | CSS |
  | Duration classes | 0 / 100 / 120 / 150 / 200 / 250 / 300 / 400 / 500 / 600 / 700 / 1000 / 1800 ms | — | CSS |
- Layout & mobile: breakpoint min-width 40rem (640px), 48rem (768px), 64rem (1024px), 80rem (1280px), 96rem (1536px); grid `grid-cols-1/2/3/4`, `md:grid-cols-2/3/4`, `lg:grid-cols-6`; radius tersering 9999px (pil, 17×), lalu 12px (9×); font-size tersering 16px (24×), 14px (22×), 18px (15×); `prefers-reduced-motion: reduce` ada (20 aturan).
- Yang BELUM TERAMATI: durasi tampil tiap kata dan interval rotasi kata akhir H1 hero (interval JS, tidak ada di CSS); interval rotasi otomatis kartu "Brand records" (tidak ada di CSS); durasi demo-diagonal-enter tercatat (.25s / .85s) tetapi pemetaan ke tab demo tidak dipastikan; token warna.


# PHASE 3 — BUILD 1:1 (from the specification only)

- Build the 7 pages above (index, pricing, blog, careers, contact-sales, aim, not-found) with working navigation between them. External stylesheet and external script only — no inline script.
- Copy all text verbatim. Do not paraphrase, summarise, fix typos, or change numbers, dates, or capitalisation.
- Write prices exactly as observed: there are NO numeric prices anywhere — only the "Enterprise" / "Agency Enterprise" tiers with price "Custom", "Tailored packages" / "Tailored pricing terms". Do not invent any price. Do not write any currency code in the build.
- The hero H1 final word rotates between the two verbatim variants ("ChatGPT" ↔ "AI search platforms").
- The hero chat demo is an animated product UI, not a video. The first Blog thumbnail with the YouTube play-icon graphic is replicated as a labelled panel (not clickable, not playing). NEVER use a video tag in the build.
- Original photos are replaced with labelled placeholder panels.
- The cookie dialog appears on every page, bottom right, and can be dismissed; never auto-accept.
- Do not add anything not in the specification: no loader, no marquee, no extra sections, pages, buttons, forms, pop-ups, or newsletter beyond what is recorded.
- Responsive behaviour was not observed (desktop only); use a simple responsive layout without claiming it matches the original mobile layout.

# PHASE 4 — VERIFY

Compare the replica against the original page by page and write a difference report (replika-profound-laporan-beda.md) in the format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas (Critical/High/Medium/Low). Do not generate preview images.

# WHAT IS NOT VERIFIED (write honestly)

- All durations (loader, hero word rotation, Brand records rotation, chat demo, carousels, counters): not recorded.
- Mobile/tablet layout: not recorded (desktop only).
- Anything behind "Log in": not opened.
- Header dropdown contents, footer links other than the pages rebuilt, demo tabs other than "Paid ads campaign", AI Marketer tabs other than "AEO/SEO", research tabs other than the default, FAQ answers on Pricing and Aim, and article descriptions in "Underpinned by the context marketers need".
- Exact hex colours and exact font weights: visual estimates only.
