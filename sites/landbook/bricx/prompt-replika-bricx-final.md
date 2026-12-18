# REPLICA PROMPT — ClearLedger 45 (FINAL)

Replicate the website https://clearledger45.example 1:1 as a static multi-page site (index.html, services.html, about.html, blog.html, case-studies.html, careers.html, strategy-call.html, plus style.css and script.js). ClearLedger 45 is an award-winning design studio for fast-growing, venture-backed B2B and AI SaaS companies. The single source of truth is the live visual inspection report of 26 Nov 2026 (Agot, desktop browser). Do NOT invent content that was not observed. Where the report says something was not recorded, truncated, or unopened, reproduce the honest placeholder or note described below — never fabricate.

## Global rules

- No preview images. Do not generate any images. Use labelled CSS placeholders where an image would be.
- 0 inline scripts — all JavaScript lives in external script.js. 0 `<video>` elements anywhere.
- No loader. No cookie banner. No pricing page, no standalone Product/Platform page, no standalone Contact page. The contact route is /strategy-call ("Book a call"). "FAQ" links to /#faq.
- No copyright line in the footer — none was visible.
- Do not write "USD" anywhere in the build. Money appears only as the "$" symbol: "$20K" (trial eligibility) and "$25,000" (About).
- Clean minimal design, white-dominant, dark text. Desktop layout; mobile layout was not observed.

## Header (every page)

- Left nav: "Portfolio New", "Services" (collapsed button — its menu was NOT opened during observation, so do not invent its contents; the button opens nothing), "Careers".
- Center: a "ClearLedger 45 home" icon linking to the homepage. No text wordmark "ClearLedger 45" is visible in the header besides the center icon/link.
- Right: "Chat on WhatsApp", "Book a call" (links to strategy-call.html).

## Homepage (index.html)

- Page title: "ClearLedger 45 | ClearLedger 45"
- H1: "Hire the award-winning design studio free for 3 days"
- NO subtext paragraph under the H1 — none was observed.
- Under the H1: a "Work email" field (placeholder "Enter work email") + "Start 3-Day Free Trial" button, live clocks labelled "SAN FRANCISCO" and "DELHI", and the text "Trusted by SF's top AI & SaaS companies".
- Hero Clutch badge that rotates between awards on successive loads: "Top UX Company 2026 by Clutch." / "Top Enterprise UX Company 2026 by Clutch." / "Top UX Strategy Company 2026 by Clutch." Implement the rotation; the interval is a disclosed replica choice (3 seconds), not a measured fact.
- Live clocks: real ticking clocks for San Francisco and Delhi (America/Los_Angeles and Asia/Kolkata), updating every second.

### Trusted-by client logos

"Writesonic (YC S21)", "Sybill", "Hobbes", "Digit", "CAMB.AI", "Billdr", "LTV.ai", "Sarj", "Gigamind (YC S26)", "Kearney", "And many more". The client logo buttons are marked as opening a dialog (haspopup=dialog) but the dialog was never opened — do not invent its contents; clicking a logo shows an honest note.

### "Impeccable taste for ambitious brands"

- Text: "From YC-backed startups like Writesonic and Gigamind to Kearney, 50+ venture-backed teams have shipped with us"
- Case links: "View Hobbes case study" ("Agent-Led Demos"), "View Digit case study" ("AI-First ERP"), "View Thrust case study" ("Web3 Social Platform"), "View Camb AI case study" ("AI Localisation Infra").

### "The full-stack partner for all creative needs"

- Text: "Five disciplines, one team, and a 5.0 Clutch rating from 25+ happy clients"
- Link: "Explore all services"
- Accordion: "(01) Product Design", "(02) Web Design", "(03) Brand Design", "(04) Motion & Videos" ("Motion that explains what a paragraph can't: product demos, launch films, and the small interface mo…" — truncated exactly as observed; items: "Product demos and explainer videos", "Launch and campaign films", "3D renders and motion graphics", "UI micro-interactions and transitions", "Social cutdowns and ad variants"), "(05) Engineering". Accordion open/close behaviour was not tested — make it clickable, with the untested behaviour disclosed in the diff report.

### "Don't Take Our Word. Take Theirs."

- Testimonial carousel with "Previous testimonial" / "Next testimonial" buttons.
- Only three reviewer names were recorded — show exactly these, plus an honest note that the full list of 19 named reviewers was not recorded: "Mehak Aggarwal, Founder @clearledger45", "Samanyou Garg, CEO @clearledger45", "Chirag Kulkarni, CEO @clearledger45". Do not invent the other 16 names.

### Trial CTA

- "Three days, with the #1 rated team."
- "Zero risk. Real design work delivered before you commit to anything."
- "Work email" field + "Start 3-Day Free Trial" button.

### "The humans behind the cursor"

- Text: "Most design agencies get in the way - slow timelines, account managers, decks full of jargon, and a…" (truncated exactly as observed).
- Buttons: "Show Siddharth", "Show Divij", "Show Rajdeep", "Show Lakshay", "Show Shubham", "Show Aishwarya", "Show Deeksha", "Show Tanmay", "Show Suvineet", "Show Vamsi", "Show Navaneeth", "Show Priyanshu". Clicking a button highlights that person (name shown); the click effect was not tested, so this is a disclosed replica choice.
- Links: "Book a call", "Talk to Founder".

### FAQ — "All your Questions, Answered." (id="faq")

- Subtext: "Need help?" / "Try us free for 3 days, before you commit to anything."
- 9 questions. The first is expanded on load with its full answer:
  1. "Who qualifies for the free 3-day trial?" — "The trial is for funded teams: you raised in the last 12 months or have a budget of $20K or more, you want to start within 30 days, and the person who signs off joins the call. In 3 working days we design your homepage hero and page structure, or 1-2 key product screens, in your brand. Not quite there yet? Book anyway. We'll talk it through and recommend the best next step for you."
  2. "Why should I choose ClearLedger 45 over traditional design agencies?"
  3. "How is ClearLedger 45 different from hiring an in-house designer?"
  4. "How long does it take to see results?"
  5. "What services does ClearLedger 45 offer?"
  6. "Do you have experience in my industry?"
  7. "Will I be locked into a long-term contract?"
  8. "How do you ensure collaboration with our team?"
  9. "How do I know if ClearLedger 45 is the right fit for me?"
- Questions 2–9 were never opened: their answers must read "Answer not verified — this FAQ item was closed and never opened during observation." Do not invent answers.

### "Our Work" / "Work Samples"

- Headings only; the items were not readable as text. Show the headings plus the honest placeholder: "[Placeholder: work samples — content not readable as text during observation]".

## Footer (every page)

- "ClearLedger 45" / "Award-winning design studio for venture-backed AI startups"
- "Build": "Website design", "Product design", "Brand identity", "Launch video", "Frontend engineering"
- "Optimize": "Website redesign", "Product redesign", "UX audit", "AI MVP design"
- "Scale": "Webflow development", "Framer development", "Custom development", "Design team extension", "Design system"
- "Resources": "Blogs", "Top UX Agencies", "All Services", "Case Studies"
- "Company": "FAQ", "About ClearLedger 45", "Investors", "Careers", "Privacy Policy", "Refund Policy", "Terms & Conditions"
- "Agency guides": "SaaS website design agencies", "Product design agencies", "UX design agencies", "Branding agencies for startups", "Design system agencies", "UX audit agencies", "Motion graphics studios"
- "Contact": "Book a Call", "X", "Dribbble", "LinkedIn"
- "Ask AI about ClearLedger 45": "Ask ChatGPT about ClearLedger 45", "Ask Claude about ClearLedger 45", "Ask Google AI Mode about ClearLedger 45", "Ask Grok about ClearLedger 45", "Ask Perplexity about ClearLedger 45"
- Clutch badges: "Clutch 1000, 2025", "Clutch: Top User Experience Company, 2026", "Clutch: Top UX Strategy Company, 2026", "Clutch: Top User Experience Company, Enterprise, 2026"
- Button: "Play the ClearLedger 45 brick-breaker game" — the game is an iframe, NOT a video; the button was never played. Clicking it shows an honest note that the game was not played during observation. 0 `<video>` tags.
- Giant wordmark: "ClearLedger 45"
- NO copyright line.

## Services (services.html)

- Title: "ClearLedger 45 | Design and Engineering Services for B2B SaaS"
- H1: "Design and engineering services for B2B SaaS"
- "Fourteen capabilities, one senior team behind them." / "The same designers and engineers run all of it, on one retainer."
- Capabilities (01)–(14): "Website design", "Product design", "Brand identity", "Launch video", "Frontend engineering", "Website redesign", "Product redesign", "UX audit", "AI MVP design", "Webflow development", "Framer development", "Custom development", "Design team extension", "Design system" — each with a "WHAT WE DELIVER" list of 5 items and a "Work email" / "Start 3-Day Free Trial" pair. The per-capability deliverable lists were NOT recorded in full — show the label "WHAT WE DELIVER" with the honest note "Deliverable list not recorded in full — not invented", not a fabricated list.
- Stats: "4.9 /5 Client Ratings", "99.7% Client Satisfaction", "30+ Industries", "50+ Projects".
- Engagement table (no prices): columns "Typical length", "Who you get", "Commitment", "What is included"; rows: Design Sprint "2 to 3 weeks", Embedded team "Rolling, monthly", Project build "8 to 16 weeks". Column contents other than "Typical length" were not recorded in full — mark them with an honest note, do not invent.
- No prices on this page (no "$" was found in text search).

## About (about.html)

- Title: "ClearLedger 45 | Company Facts, Pricing and Reviews at a Glance"
- H1: "ClearLedger 45 at a glance"
- "ClearLedger 45 is a design studio for venture-backed B2B and AI SaaS companies. It designs and builds websites, brands and products, and because design engineering is in-house, the team ships what it designs. Projects start at $25,000."
- Facts: "5.0 Clutch rating, 32 reviews", "$25,000 Projects start at", "50+ Websites shipped in two years", "2023 Founded", "10 to 49 People on the team", "Dubai, Delhi Where the team works"
- Founders: "Divij Rakhra Co-Founder & CMO", "Siddharth Vij Co-Founder & Design Lead"
- "Last updated Nov 13, 2026"
- Legal entity: "ClearLedger 45 (ClearLedger 45 Labs), legal entity Creativenectar Digital Pvt Ltd"
- "Recognition Fall 2026 Clutch Global winner, Webflow Certified Partner, Framer Expert"
- Contact: "hello@clearledger45.example"
- Sections: "Clients", "Case studies", "Key facts", "What ClearLedger 45 does", "Pricing and engagement models", "Process and timelines" ("Landing page 2 to 3 weeks", "Full website, design and build 5 to 6 weeks", "Full product redesign 8 to 16 weeks"), "Reviews and recognition", "Team and locations".
- Engagement models (no prices): "Fixed-scope project", "Monthly retainer", "Embedded team", "Paid pilot sprint".
- "Not a fit for: non-software businesses and budgets under $25,000."
- No form except the recurring trial email field.

## Blog (blog.html)

- Title: "ClearLedger 45 | Blog"
- H1: "SaaS UX Design Blog"
- "Featured Blogs" carousel ("Previous featured blog" / "Next featured blog"): "ClearLedger 45 Named a Fall 2026 Clutch Global Winner in UX Strategy and User Experience" (Siddharth Vij, 12 Nov 2026, 3 min read), "Eleken Review (2026): Pricing, Plans, Pros, Cons and Who It's For", "10 AI UX Patterns From Shipped B2B AI Products (2026)".
- Filters: "All", "Product Design", "Website Design", "Insights", "Practices", "Resource"
- Searchbox: "Search for blogs"
- Other posts: "Framer vs Webflow in 2026: Which Should a SaaS Company Build On?", "Website Design RFP Template for SaaS Companies (2026)", "How Much Does Branding Cost for a SaaS Startup? (2026)", "7 Best Ramotion Alternatives for B2B SaaS Teams (2026)", "Clay Global Review (2026): Pricing, Clients and Clutch Reviews", "Metalab Review (2026): What the Design Agency Costs, Who It Works With, and Is It Worth It".
- Pagination: "1"–"5 … 23 24 Next page".
- No ClearLedger 45 prices.

## Case Studies (case-studies.html)

- Title: "ClearLedger 45 | Case Studies"
- H1: "UX Case Studies With Craft, Taste, and Detail"
- 8 studies:
  1. "Building Billdr's brand and AI-first website for contractors" (Brand Design, Website Design)
  2. "Building the product UX behind Hobbes AI demos" (AI, Product Design)
  3. "Branding and building Thrust's gamified Web3 MVP" (Brand Design, Web3)
  4. "Rebranding Camb.ai across brand, product, and website" (Brand Design)
  5. "Giving Digit a brand and website worth trusting" (Website Design, AI)
  6. "Rebranding Hobbes AI and rebuilding its website" (AI, Website Design)
  7. "Designing the product UX behind Sybill's AI sales assistant" (AI, Product Design)
  8. "Designing Writesonic's AI search visibility platform" (Product Design, AI)
- No prices. Individual case-study detail pages were NOT opened — do not build them.

## Careers (careers.html)

- Title: "ClearLedger 45 | Careers"
- H1: "Join our team Careers at ClearLedger 45"
- "A small, senior team designing and shipping products for funded B2B and AI SaaS companies. No layers…"
- "Open roles, all remote." — 6 roles: "Head of Design Design Remote", "Senior Product Designer Design Remote", "Brand Designer Design Remote", "3D Motion Designer Design Remote", "Head of Social Marketing Remote", "Off-Page SEO Strategist Marketing Remote".
- "Do not see your role? Send the one project you are proudest of, and the part of it you would do diff…" via "hello@clearledger45.example".
- Perks: "Remote, genuinely", "Senior-only team", "Real ownership", "No timesheets", "Learning budget", "Flexible hours", "Team meetup", "Work that compounds".
- No salaries, no form fields.

## Book a Call (strategy-call.html)

- Title: "ClearLedger 45 | Book a Call"
- H1: "See what an award-winning SaaS design team can do for you in 3 days"
- "Planning a redesign? ClearLedger 45 shows you in 3 days what most agencies take a month to deliver."
- "We're a fit if:" — "Your brand still describes the company you were a year ago", "You need great work for a raise or launch in weeks, not months", "Your brand doesn't make investors or enterprise buyers take you seriously".
- "What happens after you book": "1 Book your call — Fill the form and pick a 30-minute slot that suits you.", "2 Meet a founder", "3 Get your 3-day trial", "4 Go live — Love what you see and your project goes live in 4-6 weeks."
- FAQ including: "Is the 3-day trial for everyone?", "What do I get in the 3-day trial?", "What does a project cost?", "How fast is it?", "Do you build it too?", "How do revisions work?", "Who will actually work on my project?", "What if I don't like the trial?" — answers were NOT read; show the honest note, not invented answers.
- Form "Apply for the trial": "Name" (placeholder "John"), "Work email" ("hello@clearledger45.example"), "Tell us about your project" ("What you want to redesign, and by when"), "How did you find us?" (dropdown), "Proceed to call booking" button, note "Takes 30 seconds to fill. Pick a time with the founder next."
- No price amount was read on this page.

## Money — record exactly, never harmonise

- Homepage: "5.0 Clutch rating from 25+ happy clients"
- Services: "4.9 /5 Client Ratings" / "30+ verified reviews on Clutch."
- About: "5.0 from 32 verified reviews"
- The Clutch numbers differ between pages as observed — write each one exactly as it appears on its own page; do not make them agree.

## §8A — Individual movements

Ringkasan §8A: Total: 26 gerakan. Terverifikasi (V): 6 gerakan. Belum teramati (B): 12 gerakan/elemen. Tidak ada di situs (X): 8 elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| V1 | Jam live "SAN FRANCISCO" / "DELHI" | Waktu berlalu | Detik jam berubah antar capture (mis. "SAN FRANCISCO[21:00:55]" / "DELHI[10:30:55]") — jam live nyata | tidak tercatat | V |
| V2 | Badge Clutch hero berputar antar award | Load halaman berurutan | Badge menampilkan award berbeda di load berurutan: "Top UX Company 2026" / "Top Enterprise UX Company 2026" / "Top UX Strategy Company 2026" (oleh Clutch) | tidak tercatat | V |
| V3 | Carousel testimoni "Don't Take Our Word. Take Theirs." | Klik "Previous testimonial" / "Next testimonial" | Testimoni berganti; 19 reviewer bernama terlihat | tidak tercatat | V |
| V4 | Carousel "Featured Blogs" | Klik "Previous featured blog" / "Next featured blog" | Blog unggulan berganti | tidak tercatat | V |
| V5 | Halaman pertama tertangkap putih kosong lalu ter-render | Load halaman / scroll | Services, About, Blog, Case Studies pertama tertangkap sebagian besar putih kosong lalu ter-render di pengamatan ulang | 900ms cubic-bezier(.22,1,.36,1) (page-enter) | V |
| V6 | FAQ homepage item pertama mengembang | Load halaman | Pertanyaan "Who qualifies for the free 3-day trial?" tampil mengembang dengan jawaban penuh | 200ms ease-out (accordion-down/up, CSS) | V |
| B1 | Accordion layanan "(01) Product Design"–"(05) Engineering" | Klik accordion | Item mengembang/menutup; perilaku buka/tutup tidak diuji | 200ms ease-out (accordion-down/up, CSS) | B |
| B2 | FAQ homepage pertanyaan 2–9 | Klik pertanyaan | Jawaban tampil; jawaban tidak dibuka saat observasi | 200ms ease-out (accordion-down/up, CSS) | B |
| B3 | Tombol "Show Siddharth" dst. (12 tombol tim) | Klik tombol | Anggota tim ditampilkan; efek klik tidak diuji | tidak tercatat | B |
| B4 | Dialog logo client (haspopup=dialog) | Klik logo client | Dialog terbuka; isi dialog tidak dibuka saat observasi | 150ms ease (enter/exit, CSS) | B |
| B5 | Game brick-breaker | Klik "Play the ClearLedger 45 brick-breaker game" | Game (iframe) dimainkan; tombol tidak dimainkan saat observasi | tidak tercatat | B |
| B6 | Hover state (nav, tombol, kartu) | Hover | Efek hover; tidak diukur | tidak tercatat | B |
| B7 | Scroll-reveal section/gambar | Scroll | Section/gambar ter-render saat scroll / setelah jeda singkat; timing tidak diukur | 1100ms cubic-bezier(.33,1,.68,1) (reveal-card-in); 800ms (reveal-item-in) | B |
| B8 | Interval rotasi badge Clutch hero | Waktu berlalu | Badge berputar; interval rotasi tidak diukur | tidak tercatat | B |
| B9 | Submit form trial ("Work email" / "Apply for the trial") | Submit form | Form terkirim / langkah berikut; form tidak diisi atau disubmit saat observasi | tidak tercatat | B |
| B10 | Filter dan search Blog | Klik filter / ketik searchbox | Daftar post tersaring; perilaku tidak diuji | tidak tercatat | B |
| B11 | Isi section "Work Samples" | Scroll | Item work tampil; isi tidak terbaca dalam bentuk teks saat observasi | tidak tercatat | B |
| B12 | Menu header "Services" (collapsed) | Klik tombol "Services" | Menu terbuka; menu tidak dibuka saat observasi | tidak tercatat | B |
| X1 | Loader / preloader | — | Tidak ada loader yang terlihat di load pertama maupun reload | tidak tercatat | X |
| X2 | Cookie banner / consent | — | Tidak ada cookie banner yang terlihat di halaman mana pun yang dibuka | tidak tercatat | X |
| X3 | Elemen video / autoplay video | — | Tidak ada elemen video, tombol play video, atau autoplay di halaman mana pun | tidak tercatat | X |
| X4 | Marquee / teks berjalan | — | Tidak ada marquee yang terkonfirmasi | tidak tercatat | X |
| X5 | Halaman Pricing mandiri | — | Tidak ada halaman Pricing yang tertaut di header atau footer | tidak tercatat | X |
| X6 | Halaman Product / Platform mandiri | — | Tidak ada halaman Product/Platform mandiri | tidak tercatat | X |
| X7 | Halaman Contact mandiri | — | Tidak ada halaman Contact mandiri; rute kontak adalah /strategy-call | tidak tercatat | X |
| X8 | Baris copyright di footer | — | Tidak ada baris copyright yang terlihat di footer | tidak tercatat | X |

Note on §8A: V = terverifikasi, B = belum teramati, X = tidak ada di situs. All durations are "tidak tercatat" because no animation duration was actually measured during observation. The §8A table above is IDENTICAL row-by-row to the one in the specification (not translated). Durations filled in the table come from terminal inspection on 27 Nov 2026 (measured CSS values); cells still reading "tidak tercatat" mean no value exists in the raw CSS/HTML.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearledger45.example — dicek terminal 27 Nov 2026, homepage 460.707 byte, CSS 2 file, total 302.931 karakter (27.662 + 275.289).
- Font: Inter, Geist, Geist Mono, DM Sans. File woff2 bernama hash (mis. 345c85a432359eed-s.p.0zem_9y19rte6.woff2).
- Warna token: #fafafa (27x), #000, #111, #121212; aksen ungu #5615b8 (16x); #fff, #efefef, #e5e5e5.
- Prompt box / elemen utama: tidak ada prompt box; H1 tidak ada di HTML mentah (di-render JS).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  | Page enter | 0.9s | cubic-bezier(.22,1,.36,1) | animation page-enter, CSS |
  | Accordion (down/up) | 200ms | ease-out | animation accordion-down/up, CSS |
  | Enter / exit (dialog/modal) | 150ms | ease | animation enter/exit, CSS |
  | Reveal kartu | 1.1s, stagger 240ms per kartu | cubic-bezier(.33,1,.68,1) (--reveal-ease) | reveal-card-in, --reveal-card-dur:1.1s, CSS |
  | Reveal item | 0.8s (satu pemakaian .52s), stagger 150ms | cubic-bezier(.33,1,.68,1) | reveal-item-in, --reveal-item-dur:.8s, CSS |
  | Marquee | 40s linear infinite (default var --marquee-duration) | linear | animation marquee-x, CSS |
  | Nav badge shine | 3.2s ease-in-out infinite | ease-in-out | animation nav-badge-shine, CSS |
  | Guide drift | 6s ease-in-out infinite | ease-in-out | animation guide-drift, CSS |
  | mm-row-in | 0.76s | cubic-bezier(.22,1,.36,1) | animation mm-row-in, CSS |
  | Investor logo in | 0.5s / 0.6s | var(--reveal-ease) | animation investor-in / investor-logo-in, CSS |
  | Thrust (case study) | 0.34s-2.4s (heart-pop .34s, burst-dot .56s +90ms, chevron-pingpong .75s infinite alternate, star-twinkle 2.4s infinite, s7-rise .7s, s7-gather 1.2s, vignette 2s) | cubic-bezier(.23,1,.32,1) / (.33,1,.68,1) / ease-in-out | CSS |
  | Perk icons | 0.5s-0.65s | ease-in-out | perk-*, CSS |
  | Pulse / spin | 2s / 1s infinite | cubic-bezier(.4,0,.6,1) / linear | --animate-pulse / --animate-spin, CSS |
  | Default transition | 150ms | — | --default-transition-duration:.15s (Tailwind default) |
  | Transisi lain | 300ms (7x), 500ms (3x), 420ms (3x), 520ms (3x), 150-600ms | ease tersering (96x) | transition-duration, CSS |
- Layout & mobile: container max-w-[1800px] di HTML mentah; grid 1 / 2 / 3 kolom, lg:6; H1 tidak ada di HTML mentah (di-render JS) — ukuran H1 tidak tercatat di HTML mentah; breakpoint sm 640 / md 768 / lg 1024 (plus 40rem/48rem/64rem/80rem/96rem, max-width 639px); radius tersering 10px, 999px, 12px; prefers-reduced-motion: reduce ada (7 aturan), no-preference (16 aturan).
- Yang BELUM TERAMATI: interval rotasi badge Clutch hero (nav-badge-shine 3.2s adalah animasi kilau, bukan interval pergantian award — intervalnya tidak ada di CSS); durasi transisi carousel testimoni/Featured Blogs; durasi spesifik hover; ukuran H1 tidak tercatat di HTML mentah.

