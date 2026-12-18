Bangun ulang website RelayFlow Two agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — RelayFlow Two

- URL: https://relayflowtwo.example
- Jenis situs: API inferensi AI terkurasi (marketplace inferensi)
- Tanggal observasi: 27 Nov 2026 (04:11–04:15 UTC / 07:11–07:15 +03), viewport desktop 1919×998; homepage discroll penuh; /pricing, /about dan /contact discroll sampai footer; homepage direload sekali; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: RelayFlow Two
- URL: https://relayflowtwo.example
- Jenis situs: API inferensi AI terkurasi (marketplace inferensi)
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (04:11–04:15 UTC), viewport desktop 1919×998

## §2. PETA SITUS

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| Pricing | /pricing | Termuat, tanpa redirect, tanpa 404 |
| About | /about | Termuat, tanpa redirect, tanpa 404 |
| Blog | /blog | 404 (hitam polos) |
| Contact | /contact | Termuat, tanpa redirect, tanpa 404 |
| Careers | /careers | 404 (hitam polos, identik dengan /blog) |

- /blog dan /careers menampilkan 404 yang sama: latar hitam polos, tanpa header, tanpa footer. Replika membangun satu 404.html bersama untuk keduanya.

## §3. DESAIN GLOBAL

- Hero hitam, panel hero biru terang, tombol kuning terang, section biru-abu pucat, strip samping abu-abu slate di /about dan /contact saja, blok bar chart putih dan abu-abu slate gelap, blok piksel pink dan biru di gambar fitur pricing.
- Tipografi sans-serif besar dan tebal untuk headline, label kapital kecil bergaya monospace seperti "CURATED INTELLIGENCE." dan "WHAT WE OFFER".

## §4. HEADER / NAVIGASI

- Header sticky/fixed: tetap terlihat di atas viewport di setiap posisi scroll yang diperiksa di homepage, /pricing, /about dan /contact, termasuk di footer. Header hitam/gelap. Kiri: mark grid geometris putih + "RelayFlow Two" kapital putih. Tengah/kanan: "INSTRUMENTS", "PRICING", "TRUST", "RESOURCES ▾" (tombol collapsed dengan segitiga bawah), tombol kuning terang "LAUNCH APP →".
- Tujuan pasti item header TIDAK terverifikasi (tidak ada yang diklik) — tampilkan label saja + catatan.

## §5. HOMEPAGE

Browser tab title: "RelayFlow Two | RelayFlow Two".

Section berurutan:
1. Hero (latar hitam). Eyebrow: "CURATED INTELLIGENCE." H1: "The last change you'll make to your provider config." Subheadline: "Stop wasting cycles tracking new models, pricing revisions, and endpoint deprecations. Select an instrument, we handle the rest." Tombol: "Get Started" (tombol putih dengan "→", di dalam panel biru). Tautan/kecil "Get Started" juga muncul di section berikutnya. Visual kanan: globe/sphere wireframe besar garis tipis terang di hitam, sebagian di belakang persegi biru terang yang memuat headline dan tombol. Dua dot kecil, outline berlian dan outline pil di kanan atas panel biru (panel berlabel + CSS).
2. "The model landscape keeps changing." (latar biru-abu pucat, H2). Teks: "Comparing launches, retirements, quality, and economics can become a full-time job. Curated routing keeps that work outside your application." Legenda: "LAUNCHED OR UPDATED" (kotak putih), "RETIRED" (outline merah), "PROJECTED" (kotak abu-abu slate gelap). Gambar (label di teks halaman): "Illustrative quarterly model launches and retirements, increasing from 2023 to 2027". Bar chart dengan label sumbu "23 Q1", "24 Q1", "25 Q1", "26 Q1", "27 Q1". Bar naik dari kiri ke kanan: bar putih 2023–2026 dengan persegi kecil outline merah di atas, bar abu-abu slate gelap yang lebih tinggi untuk 2026–2027 (proyeksi). TIDAK ADA nilai numerik yang tercetak pada bar di screenshot — JANGAN karang angka (replika pakai bar CSS tanpa angka + catatan).
3. "A simpler path from selection to production." (latar hitam; eyebrow: "BUILT TO REDUCE INFERENCE OVERHEAD"). Hanya dua langkah bernomor yang terlihat: "1 — Choose an Instrument" — "Pick the tier that matches your use case. No model-by-model evaluation required."; "2 — Swap three lines of code" — "OpenAI-compatible APIs make switching simple. Update your endpoint, API key, and Instrument." Lalu tautan "Get Started". TIDAK ADA langkah ketiga yang terlihat — JANGAN tambah.
4. "AI infrastructure without the upkeep." (H2; eyebrow: "WHAT WE OFFER"). Intro: "RelayFlow Two handles model selection, provider changes, and quality behind one API, so your inference stack stays simple as the market changes." Tiga item (masing-masing blok generik yang bisa diklik di teks halaman — TIDAK diklik, jadi state mengembang/menciut TIDAK terverifikasi): "Automatic Quality Assurance" — "Every instrument has defined performance requirements. RelayFlow Two automatically keeps the models behind it qualified, so you can trust the output you receive."; "Zero lock-in" — "You’re not tied to a specific model or provider. RelayFlow Two can change what runs underneath while your integration stays the same."; "Pay as you go" — "Fund your account as needed and use credits as you make requests. No long-term provider commitments or reserved capacity required."
5. "Built for teams at every scale." (H2; eyebrow: "EVERY INFERENCE PRICED, EVERY MODEL VISIBLE."). "Startups" — tagline: "Move fast without chasing model updates." Body: "RelayFlow Two handles model selection, provider changes, and pricing updates so your team can stay focused on building."; "Enterprise" — tagline: "Processing billions of tokens a month?" Body: "Match each workload to the right performance tier so you’re not paying premium rates for every token. At scale, those savings add up fast."; "Suppliers" — tagline: "Have inference capacity to sell?" Body: "RelayFlow Two helps you meet real-time demand and monetize your supply around the clock." Tautan: "Chat with our Sales Team". Gambar berlabel "Scale visual" di teks halaman (panel berlabel).
6. Closing CTA (latar biru-abu pucat, sama dengan area footer): H2: "Stop managing AI infrastructure. Start getting more from it." Tombol: "Get Started" (kuning terang, dengan "→", detail sudut terpotong di kiri bawah).
7. Footer (lihat §10).

- Statistik homepage: TIDAK ADA selain chart di atas dan tagline Enterprise "billions of tokens a month?". TIDAK ADA jumlah pelanggan, angka uptime, jumlah token atau statistik lain.
- Harga homepage: TIDAK ADA.

### Gerakan
- TIDAK ADA gerakan atau animasi yang benar-benar teramati. Antar screenshot yang berurutan satu-satunya perubahan adalah posisi scroll; headline, chart, globe, blok piksel dan tombol tidak tampak bergerak, berubah atau beranimasi di screenshot statis. TIDAK ADA loader, spinner, gerakan carousel atau efek hover yang teramati; TIDAK ADA durasi yang dinyatakan karena tidak ada yang diukur.

## §6. PRICING (pricing.html — dari /pricing)

- Judul tab: "AI Inference API Pricing and Markets | RelayFlow Two". H1: "Stop Overpaying for AI". Subheadline: "MULTIPLE SUPPLIERS COMPETE TO SERVE YOUR REQUESTS. YOU GET THE BEST PRICE PER TOKEN."
- Intro: H2 "Start building in minutes." Teks: "Sign up and start building. Market pricing means you get more performance for every dollar you spend" dan "Integrate and send your first request in <5 mins." Tautan: "Get Started". H2: "Get the best performance per dollar." Teks: "Up to 80% cheaper than any other provider." dan "Just choose your intelligence tier to get the same performance at lower costs."
- Kartu instrumen — semua ditampilkan sebagai tombol collapsed di teks halaman (TIDAK diklik, jadi detail tambahan TIDAK terverifikasi). Harga per "1M Tokens" seperti tercetak di tiap kartu. Tulis "$" persis seperti di halaman:
  - "Text Standard" — "Price-optimized, high-throughput text" — "SAVE UP TO 87%" — "$0.035" per "1M Tokens²" — "SERVING GPT-6 Luna", "GPT-OSS 120B".
  - "Text Prime" — "Reliable models for everyday tasks" — "SAVE UP TO 78%" — "$0.120" per "1M Tokens²" — "SERVING MiniMax-M3", "DeepSeek-V4.1-Flash-1017", "Kimi K2.6", "GLM-5.2".
  - "Text Max" — "Frontier models for complex reasoning" — "SAVE UP TO 16%" — "$1.709" per "1M Tokens²" — "SERVING Claude Opus 5.5".
  - "Code Standard" — "Price-optimized, high-throughput code" — "SAVE UP TO 79%" — "$0.035" per "1M Tokens²" — "SERVING GPT-6 Luna", "GPT-OSS 120B".
  - "Code Prime" — "Reliable models for daily coding work" — "SAVE UP TO 78%" — "$0.120" per "1M Tokens²" — "SERVING MiniMax-M3", "DeepSeek-V4.1-Flash-1017", "Kimi K2.6".
  - "Code Max" — "Frontier models for complex coding tasks" — "SAVE UP TO 50%" — "$1.709" per "1M Tokens²" — "SERVING Claude Opus 5.5".
  - "Agent Standard" — "Price-optimized, high-throughput agents" — "SAVE UP TO 79%" — "$0.035" per "1M Tokens²" — "SERVING GPT-6 Luna", "GPT-OSS 120B".
  - "Agent Prime" — "Reliable models for daily agent work" — "SAVE UP TO 82%" — "$0.120" per "1M Tokens²" — "SERVING MiniMax-M3", "DeepSeek-V4.1-Flash-1017", "GLM-5.2".
  - "Agent Max" — "Frontier models for complex agent tasks" — "SAVE UP TO 16%" — "$1.709" per "1M Tokens²" — "SERVING Claude Opus 5.5".
  - Kartu Lab Latest (catatan kaki 4):
    - "GPT Sol Latest" — "Latest qualifying route for GPT frontier supply" — "$1.821" per "1M Tokens⁴" — "SERVING GPT-6.1 Sol", "GPT-6 Sol", "GPT-5.6 Sol".
    - "Claude Opus Latest" — "Latest qualifying route for Claude Opus frontier supply" — "$1.709" per "1M Tokens⁴" — "SERVING Claude Opus 5.5", "Claude Opus 5".
    - "Gemini Pro Latest" — "Latest qualifying route for Gemini Pro frontier supply" — "$0.656" per "1M Tokens⁴" — "SERVING Gemini 3.1 Pro Preview", "Gemini 2.5 Pro".
    - "MiniMax Latest" — "Latest qualifying route for MiniMax supply" — "$0.118" per "1M Tokens⁴" — "SERVING MiniMax-M3".
    - "GLM Latest" — "Latest qualifying route for GLM supply" — "$0.355" per "1M Tokens⁴" — "SERVING GLM-5.3", "GLM-5.2".
    - "DeepSeek Pro Latest" — "Latest qualifying route for DeepSeek Pro supply" — "$0.444" per "1M Tokens⁴" — "SERVING DeepSeek-V4-Pro-0813".
    - "Kimi Latest" — "Latest qualifying route for Kimi supply" — "$1.000" per "1M Tokens⁴" — "SERVING Kimi K3", "Kimi K2.6".
    - "ByteDance Pro Latest" — "Latest qualifying route for ByteDance Pro supply" — "$0.220" per "1M Tokens⁴" — "SERVING Seed 2.0 Pro".
- Catatan kaki (sesuai screenshot dan teks halaman):
  - ¹ "Compared to consuming similar-grade models directly from individual providers."
  - ² "Prices are refreshed frequently, but they move in real time with the market. For the latest price, visit RelayFlow Two App."
  - ³ "The qualifying model list changes as new models meet the instrument spec and existing models are updated. Any model and supplier that qualifies the performance specification can serve requests on that instrument. The models listed here were recently active but are not guaranteed at any given time."
  - ⁴ "Lab Latest launch prices are single blended rates calculated from the current platform token mix: 10.30% input, 84.07% cache read, 3.39% cache write, and 2.25% output/reasoning. The mix is based on production usage from May 25–June 18, 2026."
- Lalu: "FEATURES" — H2: "Packed with the features you already rely on." Enam item fitur: "Function and Tool Calling", "Streaming", "Structured outputs", "Zero data retention", "OpenAI and Anthropic Compatible" (label item keenam TIDAK sepenuhnya terbaca di daftar teks halaman — tampilkan 5 item + catatan). Visual: kiri gambar gunung pixelated dengan blok piksel pink dan biru; kanan panel abu-abu slate berisi heading dan tile fitur dengan ikon (panel berlabel).
- "LEARN MORE ON OUR BLOG" — H2: "Read the Research". Tiga judul artikel tertaut dengan gambar: "Commoditizing AI Inference with Instruments", "Are you overpaying for brand-name LLMs?", "A blend of open-source models matched the top performers".
- Closing CTA dan footer, seperti di homepage.

## §7. ABOUT (about.html — dari /about)

- Judul tab: "About RelayFlow Two AI Inference Marketplace". H1: "About RelayFlow Two". Intro: "RelayFlow Two lets developers stop thinking about AI model updates. Each instrument has a published quality specification that RelayFlow Two uses to evaluate every qualifying model continuously, and the cheapest qualifying option fills each request."
- Section (semua H2):
  - "What RelayFlow Two does" — "RelayFlow Two turns LLM output into a fungible commodity. Instead of contracting with one model vendor at a time, you contract with RelayFlow Two for an instrument — a performance tier — and suppliers compete to serve it at the best market price." Kalimat kedua di teks halaman: "When you send a request, RelayFlow Two routes it to a qualifying supplier at the price the order book is showing right now."
  - "How teams use it" — "The Consumption API speaks OpenAI Chat Completions, and a beta Messages API speaks the Anthropic format — no retraining, no vendor-specific lock-in, and no code rewrite when models change." Kalimat kedua: "Buying is not one-way. Tokens held in a Trading account can be resold on the same order book they were bought on, so you can treat inference as inventory — buy low, hold, and sell when the price is right."
  - "Built for agents" — "An agent can onboard to RelayFlow Two over HTTP without a human copying a key out of a dashboard. The Platform API supports OAuth device flow and scoped keys, and agents can manage their own usage, billing, and capacity programmatically." Kalimat kedua: "Machine-readable descriptions of the product live at predictable URLs: llms.txt and llms-full.txt for orientation, openapi.json for API contracts, and brand-facts.json for structured facts about the company and product."
  - "The company" — "RelayFlow Two is operated by Grid Markets LLC and was built by Spectral Labs. The platform launched in 2025 and is live in production. In 2026, RelayFlow Two was selected to join the Techstars Los Angeles accelerator — a milestone that reflects its market approach to AI inference, not a change in ownership or governance." Paragraf kedua: "RelayFlow Two is not affiliated with Grid AI (grid.ai) or its successor Lightning AI, with GridAI Technologies, or with any other company using a similar name. RelayFlow Two is a marketplace for AI inference operated by Grid Markets LLC."
  - "Company facts" (daftar definisi): "OPERATING ENTITY" — "Grid Markets LLC"; "BUILT BY" — "Spectral Labs"; "FOUNDED" — "2025"; "STATUS" — "Live in production"; "HEADQUARTERS" — "United States"; "GOVERNING LAW" — "Delaware, United States"; "SUPPORT" — "hello@relayflowtwo.example".
  - "Where next" — tautan + deskripsi: "Contact — Support, sales, and capacity requests."; "Instruments — The catalog of quality tiers you can buy."; "Pricing — How market pricing works and what each instrument costs."; "Documentation — Product and API reference, with a Markdown twin for every page."; "Privacy policy — What we collect, why, and how to exercise your rights."; "Terms of use — The agreement that governs use of RelayFlow Two services."
- Closing CTA dan footer, seperti di homepage.
- Strip samping: di /about (dan /contact) ada strip vertikal abu-abu slate sempit di tepi kanan viewport, dengan ikon hamburger (dua garis horizontal) di dekat atas dan teks "MENU_" di bawahnya. Strip ini TIDAK terlihat di screenshot homepage atau /pricing. Strip TIDAK diklik, jadi apa yang dibukanya TIDAK terverifikasi (replika tampilkan strip + catatan).

## §8. CONTACT (contact.html — dari /contact)

- Judul tab: "Contact RelayFlow Two Support and Sales". H1: "Contact RelayFlow Two". Intro: "How to reach a human at RelayFlow Two, and which machine-readable endpoint to use when you would rather not. Support, sales, and capacity requests each have their own route, and agents can answer most product questions without contacting anyone."
- Section (semua H2):
  - "Support" — tautan "hello@relayflowtwo.example" — "Account questions, API errors, billing, key rotation, privacy requests, and reports about supplier data handling. This is also the address to use to register a dedicated OAuth application so that grants display your product name instead of the public CLI client."
  - "Sales and capacity" — tautan "hello@relayflowtwo.example" — "Inference capacity for a specific workload: high volume, latency-sensitive, private, region-constrained, or custom-model. Requests submitted through Terminal reach the same team."
  - "Terminal" — tautan "relayflowtwo.example" — "Submit a structured capacity request. Terminal is separate from RelayFlow Two app: it does not create a Grid account or provide API access."
  - "Documentation" — tautan "relayflowtwo.example" — "Product and API documentation. Every page has a Markdown twin at the same URL with a .md suffix, and a JSON version of the site index is available for agents."
  - "GitHub" — tautan "github.com/the-gridai" — "Open-source tooling, including RelayFlow Two CLI and the AgentSea launcher."
  - "For agents" — "Agents should try the machine-readable surfaces before opening a support thread: llms.txt for orientation, openapi.json for API contracts, and brand-facts.json for structured identity and product facts." Tautan: "llms.txt — Orientation map: what RelayFlow Two is and which surface answers what."; "openapi.json — Consumption, Trading, and Platform API contracts with OAuth scopes."; "MCP manifest — Connection metadata for the read-only MCP server at /mcp, including its transport and tools."; "brand-facts.json — Structured identity, product, and API facts."; "OAuth metadata — RFC 8414 discovery for the device flow, including every named scope."
  - "Company" — "Grid Markets LLC, built by Spectral Labs. United States. Agreements with RelayFlow Two are governed by the" [lalu tautan] "Terms of Use" ". How we handle personal data is described in the" "Privacy Policy" "."
- TIDAK ADA form kontak di halaman yang dimuat; hanya email dan tautan situs di atas. Closing CTA dan footer, seperti di homepage. Strip "MENU_" tepi kanan yang sama seperti di /about terlihat.

## §9. 404 (404.html — template yang sama untuk /blog + /careers)

- Judul tab: "Page Not Found | RelayFlow Two" (heading tab juga berbunyi "404 - Page not found: /blog | RelayFlow Two | RelayFlow Two"). URL tetap di https://relayflowtwo.example (atau /careers).
- Halaman: latar hitam polos, tanpa header, tanpa footer, tanpa konten lain.
- Teks: H1 "Page Not Found"; "Oops! Something Went Wrong, Please try again later"; tautan "Go To Homepage" (bergaris bawah; TIDAK diklik).

## §10. FOOTER (HOMEPAGE)

- Closing CTA di atas footer: heading "Stop managing AI infrastructure. Start getting more from it." + tombol kuning "Get Started →".
- Garis horizontal tipis dengan teks kecil di tengah "RelayFlow Two".
- Latar footer biru-abu pucat. Kanan: mark Grid geometris hitam besar + pola kotak piksel kecil di kanan bawah.
- Tiga kolom, masing-masing diawali mark crosshair/plus kecil:
  - "MENU_" — "INSTRUMENTS", "PRICING", "TRUST", "ABOUT" (setiap baris dengan "▶" di kanan).
  - "RESOURCES" — "DOCS", "BLOG", "MANIFESTO", "AGENTSEA" (dengan label biru kecil "NEW"), "TERMINAL", "RelayFlow Two GAME" (setiap baris dengan "▶" di kanan). Di /pricing kolom yang sama berbunyi "AGENTSEA Launch any agent in <2 mins, locally or in the cloud".
  - "FOLLOW US_" — "TWITTER (X)", "LINKEDIN", "GITHUB".
- Baris bawah, persis seperti ditampilkan: "2026 © RelayFlow Two. ALL RIGHTS RESERVED" + "Terms of Use" dan "Privacy Policy".
- Detail kontak di footer: TIDAK ADA. TIDAK ADA alamat email, nomor telepon atau alamat pos di footer. Satu-satunya alamat kontak yang terlihat ada di /contact dan /about: "hello@relayflowtwo.example" dan "hello@relayflowtwo.example".
- Teks footer di daftar teks browser menampilkan heading kolom sebagai "MENU_", "RESOURCES" dan "FOLLOW US_".

## §11. DIALOG COOKIE

- TIDAK ADA dialog cookie, banner cookie, popup atau teks consent yang terlihat di halaman mana pun yang diamati — JANGAN bangun dialog cookie.

## §12. CATATAN & ANOMALI

- TIDAK ADA gerakan atau animasi yang benar-benar teramati di situs ini — §8A berisi 0 gerakan terverifikasi.
- Nilai numerik di balik bar chart homepage TIDAK tercetak (hanya label sumbu "23 Q1"–"27 Q1" dan legenda) — JANGAN karang angka.
- Label item keenam di baris FEATURES /pricing TIDAK sepenuhnya terbaca — hanya 5 item yang dibangun + catatan.
- Kartu instrumen pricing ditampilkan sebagai tombol collapsed (TIDAK diklik — detail tambahan tidak terverifikasi).
- Apakah tautan "BLOG" di footer mengarah ke blog yang berfungsi: footer mencantumkan "BLOG", tapi path langsung /blog mengembalikan 404 di atas; tautan footer itu sendiri TIDAK diklik.
- Tujuan tautan/tombol apa pun (termasuk "Get Started", "LAUNCH APP", "RESOURCES", "MENU_") TIDAK terverifikasi karena tidak ada yang diklik.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader / spinner saat load | Load | Tidak ada loader atau spinner | Tidak ada | TIDAK ada |
| 2 | Dialog cookie muncul | Load | Tidak ada dialog cookie di halaman mana pun | Tidak ada | TIDAK ada |
| 3 | Carousel / slider bergerak | Otomatis | Tidak ada gerakan carousel yang teramati | Tidak ada | TIDAK ada |
| 4 | Kartu instrumen pricing mengembang (collapsed buttons) | Klik kartu | Detail tambahan tampil | Tidak terverifikasi | BELUM terverifikasi |
| 5 | Dropdown RESOURCES terbuka | Klik menu | Isi dropdown tampil | Tidak terverifikasi | BELUM terverifikasi |
| 6 | Strip "MENU_" di tepi kanan /about dan /contact terbuka | Klik strip | Menu tampil | 600ms cubic-bezier(.17,.84,.44,1) (transform panel menu) | BELUM terverifikasi |
| 7 | Hover pada tombol / kartu | Hover | State hover tampil | 300ms cubic-bezier(.17,.84,.44,1) (transisi hover tombol/link) | BELUM terverifikasi |
| 8 | Animasi bar chart homepage | Load/scroll | Bar chart bergerak | Tidak terverifikasi | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://relayflowtwo.example — dicek terminal 27 Nov 2026, homepage 312.945 byte, CSS 3 file, total 62.168 karakter (Nuxt) + 51.878 karakter inline.
- Font: r (sans) + dm + d — nama family satu huruf di CSS; tidak ada file woff2 di HTML mentah.
- Warna token: putih kebiruan #f0f3f5, hitam #0a0d0f, kuning #ffcd1a, biru #0049e6, slate #5d7788.
- Prompt box / elemen utama: tidak ada form prompt; transisi dominan situs 0.3s cubic-bezier(.17,.84,.44,1).
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber |
| Panel menu (strip MENU_) | 600ms | cubic-bezier(.17,.84,.44,1) | CSS `.menu` transition transform .6s cubic-bezier(.17,.84,.44,1), background-color .3s |
| Hover tombol / link / item menu | 300ms | cubic-bezier(.17,.84,.44,1) | CSS transisi color/background .3s cubic-bezier(.17,.84,.44,1) (51x di CSS) |
| Transisi umum (opacity) | 200ms / 250ms / 300ms | cubic-bezier(.17,.84,.44,1) | CSS transition opacity .2s/.25s/.3s |
| Transisi transform / padding | 600ms / 800ms | cubic-bezier(.17,.84,.44,1) | CSS transition transform .6s/.8s, padding .8s |
| Badge menu berkedip | 1.4s | cubic-bezier(.17,.84,.44,1) infinite | CSS `animation:1.4s cubic-bezier(.17,.84,.44,1) infinite menu-hero-badge-blink` |
| Progress accordion WHAT WE OFFER | 12s (default) | linear forwards | CSS `.accordion-item__progress.is--playing` animation progress-fill var(--progress-duration,12s) linear forwards — HANYA item WHAT WE OFFER di homepage; /pricing dicek terminal 27 Nov 2026: 0 accordion-item, jadi nilai ini TIDAK dipetakan ke kartu instrumen pricing |
| Video homepage | 0 `<video>` di HTML mentah | — | HTML mentah homepage |
| Video /pricing | 0 `<video>` di HTML mentah /pricing | — | HTML mentah https://relayflowtwo.example (dicek terminal 27 Nov 2026, 250.398 byte) |
- Layout & mobile: `:root{font-size:min(.0520833vw,.0925926vh)}` (mobile max-width 767.98px: .248756vw) → 1rem ≈ 1px; H1 `.hero__title` 72px desktop / 40px ≤767.98px; breakpoint utama max-width 767.98px (281 aturan); radius tersering 50% lalu 8rem; `prefers-reduced-motion` tidak ada.
- Yang BELUM TERAMATI: durasi kartu instrumen pricing mengembang (/pricing: 0 accordion-item di HTML mentah — durasi buka kartu tidak ada di code); durasi dropdown RESOURCES terbuka (panel `.menu-popup` tanpa transisi di CSS; hanya item di dalamnya yang punya transisi warna 300ms); durasi animasi bar chart homepage (tidak ada animasi chart di CSS); durasi loader (tidak ada loader di situs).
- Temuan: 0 `<video>` di HTML mentah homepage maupun /pricing — konsisten dengan observasi browser ("tidak ada gerakan yang teramati").
