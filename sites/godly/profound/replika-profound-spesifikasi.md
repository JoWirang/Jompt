# Spesifikasi Replika — BriefcaseOps Lab

- URL situs: https://briefcaseopslab.example
- JENIS SITUS: SaaS / AI marketing — company profile / landing page multi-halaman (platform AI untuk marketing, "AI Marketer")
- Tanggal observasi: 26 Nov 2026 (observasi live desktop oleh Agot, browser desktop, Environment 1, 09:21–09:28 +03 Asia/Riyadh)
- Catatan: semua nilai hex di dokumen ini adalah perkiraan visual dari screenshot, bukan nilai dari stylesheet.

## 1. IDENTITAS

- Nama situs: BriefcaseOps Lab
- URL: https://briefcaseopslab.example
- Jenis situs: SaaS / AI marketing — landing page + halaman produk (Aim), pricing, blog, careers, contact sales, halaman 404 (banyak halaman)
- Tanggal observasi: 26 Nov 2026
- Judul homepage: "The AI Platform to Power Your Marketing | BriefcaseOps Lab"

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama yang ditiru (7 halaman):

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://briefcaseopslab.example | — |
| Pricing | https://briefcaseopslab.example | header "Pricing", footer "Pricing" |
| Blog | https://briefcaseopslab.example | footer "Blog" |
| Careers | https://briefcaseopslab.example | header "Careers", footer "Careers" |
| Contact Sales | https://briefcaseopslab.example | redirect dari /contact; footer "Contact us" |
| Aim (produk) | https://briefcaseopslab.example | footer Platform "Aim" |
| 404 (untuk /about) | https://briefcaseopslab.example | URL langsung (tidak ada link "About" di header atau footer) |

Halaman di balik login / tidak dibuka (JANGAN dibangun): "Log in" (tidak dibuka), "Get a Demo" (mengarah ke Contact Sales — dibangun sebagai halaman Contact Sales), dropdown header Platform / Resources / Solutions (tidak diperluas — isinya tidak terverifikasi), link footer selain halaman di atas (mis. Enterprise, Newsroom, Media, Integrations, Research Hub, BriefcaseOps Lab Index, Articles, Events, Webinars, BriefcaseOps Lab Knowledge Base, Changelog, Brand Assets, Engineering Blog, AEO Report, Vulnerability Reporting, AI Instructions, Legal, Projects, Agents, Documents, Collaboration, MCP, Prompt Volumes, Agent Analytics, Answer Engine Insights, Pages, Shopping, Customers, AEO Teams, Content Teams, PR & Brand Teams, Agencies, Twitter, Linkedin) — tidak dibuka, hanya ditulis sebagai tautan berlabel.

Catatan peta situs:
- /contact dialihkan (redirect) ke /contact-sales.
- /about TIDAK ada — menampilkan halaman 404 situs (judul tab tetap "The AI Platform to Power Your Marketing | BriefcaseOps Lab").

## 3. PALET WARNA

Perkiraan visual (bukan nilai stylesheet):

- Latar utama: hitam — perkiraan visual `#000000`.
- Teks utama: putih — perkiraan visual `#ffffff`.
- Teks sekunder: abu-abu — perkiraan visual `#9a9a9a`.
- Tombol pil utama: putih (latar putih, teks hitam) — perkiraan visual.
- Garis grid vertikal: tipis putus-putus, abu-abu gelap — perkiraan visual.
- Kartu / panel: hitam dengan garis tepi abu-abu gelap tipis — perkiraan visual.
- Tidak ada warna aksen cerah yang tercatat; situs sepenuhnya hitam-putih-abu-abu.

## 4. TIPOGRAFI

- Font display / judul: sans-serif grotesque, tebal sedang–tebal untuk H1 — berat pasti tidak tercatat, tulis "medium–bold (teramati)".
- Font isi: sans-serif regular.
- Font mono / label: monospace untuk label kecil / angka statistik bila tampil — berat pasti tidak tercatat.
- Alignment: judul hero rata kiri (teramati); teks isi rata kiri; teks kartu rata kiri.
- Huruf besar/kecil disalin verbatim dari observasi (mis. H1 "The AI marketing platform to win in ChatGPT"; "404: Page Not Found").

## 5. LAYOUT UMUM

- Layout container terpusat dengan padding sisi; lebar maksimum tidak tercatat.
- Bar pengumuman satu baris di atas header, di setiap halaman.
- Header satu baris: logo "BriefcaseOps Lab" kiri, nav tengah, tombol "Log in" dan "Get a Demo" kanan.
- Garis grid vertikal tipis putus-putus membentang di latar halaman (tema khas situs).
- Section berurutan dari atas ke bawah sesuai §6; jarak antar-section tidak diukur.
- Tombol berbentuk pil (radius besar).
- Footer multi-kolom (6 kolom: Platform, Resources, Company, Solutions, Data, Social) dengan baris status dan copyright di bawah.
- Radius sudut: besar untuk tombol pil; kecil untuk kartu/panel — tidak diukur pasti.
- Bayangan: tidak tercatat secara pasti — replika tidak memakai bayangan mencolok.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (https://briefcaseopslab.example)
1. Bar pengumuman "Webinar — Join our webinar on the future of marketing teams, featuring Forrester. Register here →"
2. Header nav
3. Hero — H1 "The AI marketing platform to win in ChatGPT" / "…AI search platforms" (kata akhir berputar)
4. "See your AI Marketer at work" — tab demo + chat animasi
5. "Powering leading marketing teams" — logo Zoom, RBC, Figma, Cursor, Walmart, Comcast; link "Meet our customers"
6. "The rise of AI Search created an impossible amount of work for marketers" — konstelasi/jaringan animasi ikon brand
7. "Your AI Marketer makes it possible" — tab kemampuan AEO/SEO, Content, Social, Growth, PR and Comms, Product Marketing, Brand
8. "Underpinned by the context marketers need" — 3 artikel
9. "Engineered for marketers with higher standards" — carousel customer (5 cerita)
10. "Reinforced by every new data point" — 5 kemampuan
11. "Enterprise capabilities trusted by a third of the Fortune 100" — Command Center + panel Power Users
12. "Backed by industry-leading research and data science" — 3 artikel populer
13. CTA akhir — "The frontier marketing platform to win AI Search"
14. Footer

### 6.2 Pricing (https://briefcaseopslab.example)
1. Bar pengumuman + header
2. H1 "Flexible plans for every brand" / "Flexible plans for every agency" + toggle "For brands" / "For agencies"
3. Kartu tier Enterprise / Agency Enterprise (harga "Custom")
4. Fitur plan (daftar)
5. "Frequently asked questions" ("Last updated: November 16, 2026")
6. Footer

### 6.3 Blog (https://briefcaseopslab.example)
1. Bar pengumuman + header
2. H1 "News and updates about BriefcaseOps Lab" + tombol "Subscribe"
3. Filter "All posts", "Insights", "Company", "AI", "Research", "Technology", "Product" + pencarian "Search posts"
4. Daftar artikel (4 artikel tercatat)
5. Newsletter footer Blog — "Never miss an update"
6. Footer

### 6.4 Careers (https://briefcaseopslab.example)
1. Bar pengumuman + header
2. Hero — H1 "Help us build the marketing platform for the AI era" + tombol "View open roles"
3. "Life at BriefcaseOps Lab" — "Our culture is the best product we've built"
4. "Our mission" — "BriefcaseOps Lab enables marketing teams to win in the age of superintelligence"
5. "Core values" — "Clear, egoless communication", "Fractal speed", "Obsessive craftsmanship"
6. Benefit (7 benefit tercatat)
7. "Open Positions" — "90 open positions", filter Department / Location, contoh peran
8. Footer

### 6.5 Contact Sales (https://briefcaseopslab.example)
1. Bar pengumuman + header
2. H1 "Talk to our sales team" + subtext + bullet + kutipan Ashley Nguyen (Ramp)
3. Form Contact Sales — "How can we help?"
4. "The teams we empower"
5. Footer

### 6.6 Aim (https://briefcaseopslab.example)
1. Bar pengumuman + header
2. Sub-nav "AI Marketer" / "Projects"
3. Hero — H1 "Meet your AI Marketer" + tombol "Get a Demo"
4. Contoh proyek (5 proyek tercatat) + baris ikon/kartu bergerak
5. Kutipan Sarah Shaffer (Organic Growth Manager)
6. 5 langkah [01] Identify – [05] Co-work
7. Cross-link: Documents, Sheets, Agents, Skills
8. FAQ (6 pertanyaan, terlipat)
9. Footer

### 6.7 404 /about (https://briefcaseopslab.example)
1. Bar pengumuman + header
2. H1 "404: Page Not Found" + "Oops! It seems you've ventured into uncharted territory." + tombol "Return to Home"
3. Footer

## 7. PER SECTION

### 7.1 Bar pengumuman (semua halaman)
- Teks: "Webinar — Join our webinar on the future of marketing teams, featuring Forrester. Register here →"
- Bar statis, bukan modal.

### 7.2 Header (semua halaman)
- Logo: "BriefcaseOps Lab"
- Nav: "Platform", "Resources", "Solutions", "Customers", "Pricing", "Careers", "Log in", "Get a Demo"
- Dropdown header Platform / Resources / Solutions tidak diperluas saat observasi — replika sebagai tombol berlabel saja, tanpa isi dropdown.
- "Pricing" → pricing.html; "Careers" → careers.html; "Get a Demo" → contact-sales.html; "Log in" tidak dibuka (tombol berlabel saja).

### 7.3 Hero homepage
- H1: "The AI marketing platform to win in ChatGPT" — kata akhir berputar, varian kedua: "The AI marketing platform to win in AI search platforms"
- Subtext (terpotong di tampilan DOM): "Multiply what you can accomplish with an AI Marketer trained on what consumers prompt, what agents crawl, and how Answer Engines talk about you."
- Tombol hero: "Get a Demo"

### 7.4 "See your AI Marketer at work" (homepage)
- Tab demo: "AEO content", "Paid ads campaign" (terpilih), "Landing page"
- Chat animasi: "Create a paid ads campaign for Wrenfield around battery life and health." / "Working" / "2s"
- Textbox "Message" read-only dengan tombol "Add files and more", "Dictate", dan "Stop generation" yang disabled.

### 7.5 "Powering leading marketing teams" (homepage)
- Logo/nama: Zoom, RBC, Figma, Cursor, Walmart, Comcast
- Link: "Meet our customers"

### 7.6 "The rise of AI Search created an impossible amount of work for marketers" (homepage)
- Judul saja yang tercatat verbatim; deskripsi lanjutan tidak tercatat.
- Di atas konstelasi/jaringan animasi ikon brand kecil.

### 7.7 "Your AI Marketer makes it possible" (homepage)
- Teks: "It identifies the work worth doing, drafts it, and pings you for approval."
- Tab: "AEO/SEO", "Content", "Social", "Growth", "PR and Comms", "Product Marketing", "Brand"
- Heading tab AEO/SEO: "Wins AI answers by creating, optimizing, and influencing the pages behind them"
- Isi tab lain tidak tercatat.

### 7.8 "Underpinned by the context marketers need" (homepage)
- Teks: "Every AI Search signal and a living synthesis of your brand's data."
- Artikel: "Know what people are asking AI", "Understand what AI says back", "Real-time brand context to power Agents you trust"
- Deskripsi artikel tidak tercatat.

### 7.9 "Engineered for marketers with higher standards" (homepage)
- Teks: "The world's first AI harness for marketing built for masters of their craft."
- Carousel customer, 5 cerita:
  1. Plaid — "50% increase in Plaid's AI Search visibility while saving time with BriefcaseOps Lab Agents" (Hannah Hughes, Chief Marketing Officer)
  2. MongoDB — "30% Time saved using BriefcaseOps Lab Agents" (Fiona Erickson)
  3. Gr0 — "100x Increase in monthly revenue from AI systems for one client." (Kevin Miller, CEO)
  4. Ramp — "7x Increase in brand visibility for key topic" (Robert Lipman)
  5. Zoom — "16 competitors surpassed in visibility rankings for key topic" (Marla Davies)

### 7.10 "Reinforced by every new data point" (homepage)
- Teks: "Your AI Marketer learns from what worked, closing the loop between action and result."
- 5 kemampuan: "Prove impact on AI-driven traffic", "Benchmark your site against peers", "Verify the accuracy of AI claims", "Measure your brand's sentiment in Answer Engines", "Track how visible your products are in ChatGPT Shopping"

### 7.11 "Enterprise capabilities trusted by a third of the Fortune 100" (homepage)
- Teks: "Track real transformation with Command Center", "RBAC, SCIM, SOC 2", "200+ Integrations"
- Panel Command Center: "Agent Runs", "Usage by Category", "Active Users", "Power Users"
- Panel Power Users: "3,140 Hours saved", "1,642 Agent runs", "4,039 Hours saved", "1,728 Agent runs", "2,684 Hours saved", "894 Agent runs"

### 7.12 "Backed by industry-leading research and data science" (homepage)
- Teks: "Stay at the frontier of agentic marketing and AI Search with proprietary, bleeding-edge insights."
- Artikel populer:
  - "The AI mention effect" (1 Jul, 2026, Nikolas Laskaris)
  - "Commercial conversations in ChatGPT more than doubled in a year" (13 Aug, 2026, Davis McCain)
  - "Is once a day enough?" (8 Jul, 2026, Jennifer Zou)

### 7.13 CTA akhir (homepage)
- Judul: "The frontier marketing platform to win AI Search"
- Teks: "Reach millions of consumers who are using AI to discover new products and brands."
- Tombol: "Get a Demo"

### 7.14 Footer (semua halaman)
- Kolom Platform: Aim, Projects, Agents, Documents, Collaboration, MCP, Prompt Volumes, Agent Analytics, Answer Engine Insights, Pages, Shopping
- Kolom Resources: Articles, Events, Webinars, BriefcaseOps Lab Knowledge Base, Customers, Blog, Changelog, Brand Assets, Engineering Blog, AEO Report, Integrations
- Kolom Company: Enterprise, Pricing, Careers, Newsroom, Contact us, Media, Vulnerability Reporting, AI Instructions, Legal
- Kolom Solutions: AEO Teams, Content Teams, PR & Brand Teams, Agencies
- Kolom Data: BriefcaseOps Lab Index, Research Hub
- Kolom Social: Twitter, Linkedin
- Tidak ada alamat jalan, alamat email, atau nomor telepon yang ditampilkan di footer.
- "All services are online"
- Copyright: "© 2026 BriefcaseOps Lab" / "All rights reserved."

### 7.15 Pricing (https://briefcaseopslab.example)
- Judul: "Pricing | BriefcaseOps Lab"
- H1 (brands): "Flexible plans for every brand"
- H1 (agencies): "Flexible plans for every agency"
- Toggle: "For brands" / "For agencies"
- TIDAK ADA harga numerik di mana pun di halaman ini. Satu-satunya tier yang ditampilkan di kedua tampilan: "Enterprise" / "Agency Enterprise", harga "Custom", "Tailored packages" / "Tailored pricing terms".
- Tidak ada simbol mata uang atau kode mata uang yang ditampilkan.
- Teks brands: "From solo founders to global enterprises, BriefcaseOps Lab delivers the visibility, insights, and control you need to win in AI Search." / "For large enterprises managing complex, multi-market AI visibility."
- Fitur termasuk: "Answer Engine Insights", "BriefcaseOps Lab Agents", "AI Marketer (Aim)", "All 10 platforms tracked", "Agents", "BriefcaseOps Lab Sheets", "Opportunities", "Unlimited" domain, "All time" history, ekspor "CSV, JSON", "API — Yes", "SSO — Yes", "Dedicated Slack", "Dedicated Specialist with 24 hour SLA"
- Tampilan agencies: "Agency mode to manage Workspaces", "Tailored Client Workspaces", "Dedicated agency partner", "Dedicated go-to-market support", "Premium Slack support"; logo Golin, Edelman, Dentsu, Wpromote
- Heading FAQ: "Frequently asked questions", "Last updated: November 16, 2026"
- Isi pertanyaan/jawaban FAQ Pricing tidak tercatat — replika menulis heading + "tidak tercatat".

### 7.16 Blog (https://briefcaseopslab.example)
- Judul: "AI Marketing News and Updates | BriefcaseOps Lab"
- H1: "News and updates about BriefcaseOps Lab"
- Tombol: "Subscribe"
- Filter: "All posts", "Insights", "Company", "AI", "Research", "Technology", "Product"
- Pencarian: "Search posts"
- Post terbaru:
  1. 24 Nov 2026 / Research — "YouTube is the most cited domain in Google AI Overviews and AI Mode" (Davis McCain; "appearing in 37% and 27% of US answers") — thumbnail berisi grafis ikon play YouTube (panel berlabel, bukan video, tidak diklik)
  2. 24 Nov 2026 / Product — "Introducing the Amazon PDP Integration in BriefcaseOps Lab"
  3. 23 Nov 2026 / Research — "How people use Muse" (Allison Huang)
  4. 18 Nov 2026 / Research — "The B2B buyer journey with AI"
- Newsletter footer Blog: "Never miss an update" / "Get all the news and updates about BriefcaseOps Lab, directly to your inbox.", field "Email*", tombol "Subscribe"
- Tidak ada harga di halaman ini.

### 7.17 Careers (https://briefcaseopslab.example)
- Judul: "Careers at BriefcaseOps Lab | BriefcaseOps Lab"
- H1: "Help us build the marketing platform for the AI era"
- Subtext: "Join a team of ambitious builders shaping how marketing gets done"
- Tombol: "View open roles"
- "Life at BriefcaseOps Lab" / "Our culture is the best product we've built"
- "Our mission" — "BriefcaseOps Lab enables marketing teams to win in the age of superintelligence"
- "Core values" — "Clear, egoless communication", "Fractal speed", "Obsessive craftsmanship"
- Benefit: "Competitive compensation" ("Strong base salary and significant equity in a company that raised over $300M and scaled from Seed to Series D in 18 months."), "Growth potential", "Flexible time off", "Daily meals", "Late night Ubers", "Health & wellness", "Retirement planning"
- "Open Positions" — "90 open positions", filter Department / Location
- Contoh peran (BUKAN daftar lengkap): "Head of Design" (New York), "Member of Technical Staff, Backend" (New York / San Francisco / Buenos Aires), "Enterprise Account Executive" (New York / San Francisco / Singapore / London)
- Tidak ada harga; tidak ada gaji per peran yang tercatat.

### 7.18 Contact Sales (https://briefcaseopslab.example)
- Judul: "Contact Sales — Book a BriefcaseOps Lab Demo | BriefcaseOps Lab"
- H1: "Talk to our sales team"
- Subtext: "Connect with our sales team to explore how we can support your use case."
- Bullet: "Demo of the BriefcaseOps Lab platform", "Custom report of your brand's visibility"
- Kutipan dari Ashley Nguyen, SEO Strategist di Ramp: "Identifying and analyzing LLM insights for AEO has been a key priority for the Ramp team. BriefcaseOps Lab allowed us to uncover behavioral patterns that traditional SEO tools couldn't fully capture."
- Form — heading "How can we help?", field "Full name*", "Work email*", "Company*", "Company size*" (dropdown), "How did you hear about us?*" (textarea), checkbox "We're an agency", tombol "Send message", teks link "You can also email us at our sales email" (alamat sebenarnya tidak ditampilkan di teks)
- Heading: "The teams we empower"
- Tidak ada harga; tidak ada alamat email yang ditampilkan.

### 7.19 Aim (https://briefcaseopslab.example)
- Judul: "Aim: Your AI Marketer | BriefcaseOps Lab"
- Sub-nav: "AI Marketer" / "Projects"
- H1: "Meet your AI Marketer"
- Subtext: "Research, write, report, and collaborate with a superintelligent teammate who knows your brand."
- Tombol: "Get a Demo"
- Contoh proyek: "Address the security objection heard on 40% of demos with…", "Optimize pricing page for higher AI readability", "Turn the recurring QuickBooks migration question into a help doc", "Trending Prompt Volumes: Publish a NetSuite alternatives page", "Earn citations on 'best ERP for manufacturing'"
- Baris ikon/kartu proyek bergerak: "Security", "Pricing", "Quickbooks migrations", "Competition", dst.
- Kutipan: "The projects Aim surfaces are literally gold. They are perfectly aligned to what we're trying to accomplish." (Sarah Shaffer, Organic Growth Manager)
- Langkah:
  - [01] "Identify — Get alerted to the opportunities that matter most to your brand's success"
  - [02] "Plan — Get data-backed briefs that turn every opportunity into a plan"
  - [03] "Execute — Get one-click handoffs to BriefcaseOps Lab Agents"
  - [04] "Measure — Get a system that closes the loop with impact measurement" (Visibility Score "48.3%", Citation Share "27.4%")
  - [05] "Co-work — Get an AI marketing expert trained on your data"
- Cross-link: "Documents — A unified document layer for Agent outputs and collaboration", "Sheets — Run Agents at scale across structured data inputs", "Agents — Automate AI-optimized marketing workflows", "Skills — Reusable instructions to accelerate and standardize"
- Pertanyaan FAQ (terlipat, tidak dibuka): "What is BriefcaseOps Lab AI Marketer?", "What is a BriefcaseOps Lab Project?", "What data does AI Marketer look at when creating Projects?", "What kinds of opportunities does AI Marketer surface?", "How is AI Marketer different from a general AI assistant or copilot?", "Who is AI Marketer built for?"
- Tidak ada harga, tidak ada form.

### 7.20 Halaman 404 /about (https://briefcaseopslab.example)
- Judul tab tetap: "The AI Platform to Power Your Marketing | BriefcaseOps Lab"
- H1: "404: Page Not Found"
- Teks: "Oops! It seems you've ventured into uncharted territory."
- Tombol: "Return to Home"
- Tidak ada link "About" di header atau footer.

### 7.21 Dialog cookie (semua halaman, kanan bawah)
- Heading: "Cookie preferences"
- Body: "We use cookies to improve the site and further, as described in our Cookie Policy. You can opt out of certain cookies."
- Tombol: "Accept all", "Reject all", "Customize"
- Dialog dibiarkan tidak disentuh saat observasi; tidak ada tombol yang diklik.
- Replika sebagai dialog yang bisa ditutup; jangan auto-terima.

### 7.22 Kartu "Brand records" (homepage)
- 6 kartu, berputar otomatis: Company 23 references, Audience 33, Competitor 18, Offerings 36, Strategy 19, Execution 21
- Catatan: "Press Escape to stop automatic rotation."

## 8. KOMPONEN & INTERAKSI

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

Terdokumentasi: 10 gerakan. Belum teramati: 17 gerakan/elemen.

### 8B. Komponen lain
- Dialog cookie di setiap halaman, kanan bawah (lihat §7.21) — replika sebagai dialog yang bisa ditutup.
- Chat demo homepage punya textbox "Message" read-only dengan tombol "Add files and more", "Dictate", dan "Stop generation" yang disabled.
- Foto asli diganti panel placeholder berlabel di replika (termasuk thumbnail Blog pertama dengan grafis ikon play YouTube).
- Demo chat homepage adalah UI produk animasi, bukan video.

## 9. ALUR

1. Navigasi utama: header → "Pricing" ke `pricing.html`; "Careers" ke `careers.html`; "Get a Demo" ke `contact-sales.html`; "Log in" tidak dibuka.
2. Footer: "Aim" → `aim.html`; "Blog" → `blog.html`; "Pricing" → `pricing.html`; "Careers" → `careers.html`; "Contact us" → `contact-sales.html`; tautan footer lain tidak dibuka.
3. /contact dialihkan ke /contact-sales; /about menampilkan halaman 404 (`not-found.html`, tombol "Return to Home" → `index.html`).
4. Pricing: pilih toggle "For brands" / "For agencies" → H1 dan tier berganti (Enterprise ↔ Agency Enterprise).
5. Contact Sales: isi "Full name*", "Work email*", "Company*", "Company size*", "How did you hear about us?*", centang "We're an agency" bila perlu → klik "Send message" (tidak diisi/diklik saat observasi; hasil tidak terverifikasi).
6. Blog: pilih filter kategori / ketik "Search posts" → daftar tersaring (tidak dipakai saat observasi; hasil tidak terverifikasi).
7. Newsletter Blog: isi "Email*" → klik "Subscribe" (tidak diisi/diklik saat observasi).
8. Tidak ada alur keranjang/checkout, tidak ada pembelian.

## 10. RESPONSIF

- Observasi hanya desktop (1919×998). Layout mobile/tablet: tidak tercatat — belum terverifikasi, jangan ditebak.
- Replika memakai layout responsif sederhana (grid menyusut, nav membungkus) tanpa mengklaim sama dengan mobile asli.

## 11. YANG TIDAK ADA

- Tidak ada loader / preloader.
- Tidak ada elemen video di halaman mana pun (demo chat adalah UI produk animasi; thumbnail Blog pertama hanya grafis ikon play).
- Tidak ada harga numerik di mana pun — hanya tier "Enterprise" / "Agency Enterprise" dengan harga "Custom", "Tailored packages" / "Tailored pricing terms". Tidak ada simbol atau kode mata uang yang ditampilkan.
- Tidak ada pop-up / modal selain dialog cookie.
- Tidak ada marquee, tidak ada counter angka beranimasi.
- Tidak ada halaman /about (menampilkan 404); tidak ada link "About" di header atau footer.
- Tidak ada alamat jalan, alamat email, atau nomor telepon di halaman mana pun yang diamati.
- Tidak ada form di Pricing, Careers, atau Aim.
- Tidak ada daftar lowongan lengkap di Careers (hanya "90 open positions" dan contoh peran).

## 12. YANG BELUM PASTI

- Semua durasi (loader, animasi rotasi kata hero, rotasi kartu Brand records, chat demo, carousel, counter): tidak tercatat.
- Layout mobile/tablet: tidak tercatat.
- Apa pun di balik "Log in": tidak dibuka.
- Isi dropdown header Platform / Resources / Solutions (tidak diperluas) dan link footer selain halaman yang ditiru (Enterprise, Newsroom, Media, Integrations, Research Hub, dst.).
- Isi tab demo selain "Paid ads campaign", isi tab kemampuan AI Marketer selain "AEO/SEO", isi tab kategori riset selain default.
- Jawaban FAQ Pricing dan FAQ Aim (pertanyaan Aim tercatat, jawaban tidak dibuka).
- Deskripsi artikel section "Underpinned by the context marketers need" dan teks lengkap beberapa subtext yang terpotong di tampilan DOM.
- Warna hex pasti dan berat font pasti: hanya perkiraan visual.
- Perlu cek ulang live: interval rotasi kata hero dan kartu Brand records, perilaku tombol cookie, carousel Previous/Next, dan pengiriman form.
