# PROMPT FINAL — Column (#771, Lapa, batch 155)

Replika 1:1 homepage Column (https://cinderworks60.example) + 5 sub-halaman, dari laporan inspeksi visual batch 155 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN invent testimoni — testimoni Brex dibangun sebagai panel "quote text not verified" dengan nama + peran SAJA, TANPA teks quote. Literal "USD" di situs ditulis deskriptif "US dollar" di build.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworks60.example — dicek terminal 28 Nov 2026, homepage 898.076 byte, CSS 13 blok &lt;style&gt; inline (Gatsby 5.16.1, TIDAK ADA href .css eksternal), total 369.921 karakter.
- Font: Inter, Suisse Neue / SuisseIntl, SuisseIntlMono, ryry.
- Warna token: #0b1b34 (navy, theme-color), #167e6c (teal, 43×), #3a5057, #465962, #232730, #ffffff, #ec652b, #5366eb.
- Durasi & easing: fadeInUp/slideUp/blurOut 1500ms cubic-bezier(0.1,0,0.1,1); blink 1.5s ease infinite; ach-show 0.5s ease 0.35s; hero-globe-scale 0.35s ease forwards 0.35s; marquee 19.6s / 20s linear infinite; fctkhb 3s linear infinite; scroll fade transition opacity 0.6s cubic-bezier(0.76,0,0.24,1) dan 0.8s ease-out; tombol/hover transition 150/200/300ms, box-shadow 0.2s. Easing tersering: cubic-bezier(0.5,0,0.01,1) 86×, ease 72×, ease-out 60×, cubic-bezier(0.76,0,0.24,1) 55×.
- Keyframes: fadeIn, fadeInUp, slideUp, blurOut, blink, hero-globe-scale, background-gradient-animation, scale-pattern-animation-one/two, swipe, dotFadeOutIn, check, ach-show.
- Layout: header position:relative (BUKAN sticky) dengan varian hide-on-scroll translate3d(0,-100%,0); demo sticky frames position:sticky (demo-sticky-frame, advantage-sticky-frame); H1 font-size 2.5rem, line-height 2.75rem; breakpoint 640 / 768 / 870 / 1024 / 1112px; radius tersering 8px, 4px, 50%, 12px; ukuran teks tersering 12px, 14px, 16px. prefers-reduced-motion: 0 aturan.
- 0 &lt;video&gt; di HTML mentah; 1 "loader" (hanya id gatsby-script-loader); 3 "cookie" (CookieYes) — konsisten dengan observasi browser.
- 1 H1 di HTML mentah ("Move, hold, and lend the dollar at scale"); observasi browser 1 H1; build memakai 1 H1.
- Folder /tmp/column-cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih bersih, teks #232730, navy #0b1b34, aksen teal #167e6c. Font Inter/SuisseIntl untuk body, SuisseIntlMono untuk kode/angka. Radius 8px. Header position:relative (bukan sticky).

## GENERATION PROMPT
Build a pixel-faithful static replica of the Column homepage (cinderworks60.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Announcement bar: "Announcing four new products. Watch the keynote."
- Header (NOT sticky): "column" logo left; "Products", "Developers", "Blog", "Company", "Sign in", "Get started" button.
- Hero: H1 "Move, hold, and lend the dollar at scale"; sub-copy "The only nationally chartered bank designed to help you build and fund new financial products"; buttons "Sign up" and "Documentation"; sample account cards — "Operating Account", "New York, NY", "$10,293.29 (US dollar)"; "John Doe", "London, UK", "£9,102.07 GBP"; "International Wire", "Completed" — over a labelled JSON/API code snippet panel.
- "TRUSTED AT SCALE" — logo row: carta, Mercury, Wise, Brex, ramp, BILT, bill, finvari, Best Egg.
- Stats: "$4.5T+ / Annual transaction volume", "99.999% / Uptime, highest of any bank", "No. 1 / Issuer of real-time payments in the US", "$100B+ / International payments processed annually".
- H3 "Moving hundreds of billions a month for the world's most sophisticated tech companies and financial institutions"; customer tabs Brex / Mercury / Ramp / Best Egg; note panel with ONLY "Pedro Franceschi, Founder and CEO, Brex" and "Quote text not verified — the testimonial quote text was not built; only the name and role from the observation report are shown." (NEVER write the quote text).
- Product demo tabs "Bank Accounts" / "Domestic Payments" / "International Payments"; sticky demo panel "Operating Account •••9921", balance "$12,340,111.89 (US dollar)", transactions "-$48,920.21 (US dollar) / Payroll Clearing", "$48,920.21 (US dollar)", "-$4,250.00 (US dollar)", "€4,240.00 EUR", plus "REQUEST" / "RESPONSE" curl and JSON panels for an ACH transfer of "$3,923.70".
- "DEVELOPER FIRST" (H2) — "Close to the metal", "Scale for every size", link "Read our docs".
- "INFRASTRUCTURE" (H2) — H3 "Flexible building blocks built on US dollar"; stack diagram: "Company", "Column", "Middleware providers", "Core systems", "Sponsor banks", "Federal Reserve"; "Payments products", "Bank Accounts", "Card programs", "Lending", each with a curl example.
- "COLUMN FOR" (H2) — tabs "Technology companies", "US Banks", "International Banks", "Real Estate"; ACH "Visa Settlement" card with routing number "121145307" and account "••••• 9957".
- "PRODUCTS" (H2) — H3 "Building blocks for the future of financial products"; "Lightweight payments & deposit products", "Flexible card products for your program", "Scale lending programs faster and cheaper"; links ACH, Wire, Realtime, Book Transfers, Checks, Bank Accounts, Stablecoins, Global Banking, Multicurrency, Card Issuing, Credit, Debit, Prepaid, Loan Origination, Loan Purchase, Debt Financing.
- Closing: H2 "Start building today" — "Build your own products, on your terms, without layers in between."; three cards "Documentation / Explore our APIs", "Get started / Quickly get up to speed", "Contact sales / Come and say hello".
- Footer: columns Products / Developers / Company (About, Blog, Careers, Press, Security, Privacy Notice, Documentation, Changelog, and the product links above). NO copyright/legal line was visible in the homepage footer viewport — do not add one.
- Cookie dialog (bottom-left, appears after scroll): "We use cookies to analyze our traffic and create a smooth user experience." with "Reject" and "Accept" buttons. NO video anywhere.

SUB-PAGES:
- pricing.html — replicates the homepage exactly (the /pricing URL redirects to the homepage; it is not a separate page). Include the note panel explaining the redirect.
- about.html — 404: H1 "Page not found", text "We weren't able to find what you are looking for.", link "Go home.", labelled panel for the large chiselled-stone "column" image, normal header and footer ("Column N.A. Member FDIC", "Privacy Notice", "Privacy Policy"). NO cookie dialog on this page.
- blog.html — H1 "Blog" (no H2; post titles are H3s; "Latest from our changelog" and "Sign up for updates" are H4s). Grid of 12 posts with thumbnail panels, date and author: "Multicurrency" (Sep 16, 2026, Will Kantaros); "Global banking" (Sep 16, 2026, Will Kantaros); "Full-stack card issuing" (Sep 16, 2026, Will Kantaros); "Stablecoins" (Sep 16, 2026, Will Kantaros); "Completing the stack: A bank built for developers" (Sep 16, 2026, Will Kantaros); "Rebuilding Column's Documentation" (Jun 18, 2026, Will Kantaros); "Credit at Column" (Oct 3, 2025, Will Kantaros); "Debugging equity: Rebuilding Column's cap table" (Sep 14, 2025, Will Kantaros); "Realtime payments at Column" (May 13, 2025, Will Kantaros); "Announcing Column" (Apr 21, 2022, William Hockey and Adam Ludwin); "Hiring at Column" (Apr 21, 2022, William Hockey); "Funding Column" (Apr 21, 2022, William Hockey and Adam Ludwin). Changelog entries: "Multicurrency — Sep 16, 2026", "Global banking — Sep 16, 2026", "Stablecoins — Sep 16, 2026", "Full-stack card issuing — Sep 16, 2026", "New documentation experience — Jun 18, 2026". Email field placeholder "hello@cinderworks60.example" and "Sign up" button. Standard footer. Cookie dialog present.
- contact.html — H1 "Contact us" (no content H2). Copy: "If you're interested in learning more about Column, or are looking to get in touch, fill out the form below and we'll be in touch." Right: "Chat with sales" with "Talk to sales" button. Form: "Full name", "Work email", "Company name", "Company website", "Company size" (1-50, 51-200, 201-500, 501-1,000, 1,001-5,000, 5,000+), "How can we help?" (General, Support, Sales, Press, Compliance, Partnerships, Recruiting, Other), long "Message" field, "Submit" button, link "Looking to sign up? Sign up here." Standard footer. Cookie dialog present.
- careers.html — H4 label "Careers" above H1 "Come help build the backbone of modern financial services." H2: "Open roles". Role titles are H4s. Hero lines: "But be ready for it to be a bit weird... _" and "All Column employees subject to duplication. Join at your own risk." Labelled panel for the office photograph. Intro prose (summarised in the spec). All 25 roles in order: "Software Engineer", "Software Engineer (Travel Heavy)", "Solutions Engineer", "Forward Deployed Engineer (Russian, Spanish or French speaking)", "Designer", "Business Operations (Travel Heavy)", "Product Lead (Travel Heavy)", "Deployment Strategist (Travel Heavy)", "Emerging Markets Lead, Uzbekistan (Russian and Uzbek speaking)", "Emerging Markets Lead, MENA (Arabic speaking)", "Emerging Markets Lead, CIS (Russian speaking)", "Strategic Partnerships Lead", "Strategic Partnerships Lead, Credit", "Senior Counsel, Strategic Partnerships", "Growth", "Growth (French-speaking)", "Growth (Russian-speaking)", "Senior Commercial Counsel", "Senior Counsel, Strategic Partnerships (Payments)", "Correspondent Banking Compliance (language requirement)", "Payment Operations (2027 Grad)", "Customer Risk Strategy", "Audit, Technology", "Compliance Analyst", "I don't fit into any of these roles!". Note: "We're mostly hiring locally in the San Francisco Bay Area, however will be open to remote for exceptional candidates." Link "Notice to Recruiters & Staffing Agencies". Footer including "Column N.A. Member FDIC". Cookie dialog present.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b155-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | animation fadeInUp/slideUp/blurOut 1500ms ada di CSS | cubic-bezier(0.1,0,0.1,1) | terverifikasi |
| 2 | Header | header position:relative (terverifikasi di CSS); hide-on-scroll translate3d(0,-100%,0) | tidak tercatat | terverifikasi |
| 3 | Scroll fade-in | transition opacity 0.6s / 0.8s ease-out ada di CSS | cubic-bezier(0.76,0,0.24,1) / ease-out | terverifikasi |
| 4 | Demo sticky panels | position:sticky demo-sticky-frame / advantage-sticky-frame ada di CSS | tidak tercatat | terverifikasi |
| 5 | Logo marquee | animation 19.6s / 20s linear infinite ada di CSS | linear | terverifikasi |
| 6 | Blink | animation blink 1.5s ease infinite ada di CSS | ease | terverifikasi |
| 7 | Tombol/hover | transition 150/200/300ms; box-shadow 0.2s ada di CSS | tidak tercatat | terverifikasi |
| 8 | Hero globe scale | animation hero-globe-scale 0.35s ease forwards 0.35s ada di CSS | ease | terverifikasi |
| 9 | Video | 0 <video> di HTML mentah | tidak tercatat | tidak terverifikasi |
| 10 | Loader | tidak ada elemen loader di HTML mentah (hanya id gatsby-script-loader) | tidak tercatat | terverifikasi |
| 11 | Cookie dialog | cookie dialog teramati di browser (muncul setelah scroll; Reject / Accept); 3 "cookie" di HTML mentah (CookieYes) | tidak tercatat | terverifikasi |

§8A counts: 11 baris (10V/0B/1X); sel Durasi/Easing terisi: 16. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
