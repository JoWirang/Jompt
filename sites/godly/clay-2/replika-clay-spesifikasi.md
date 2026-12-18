# Spesifikasi Replika — KinetixOps Press (#92)

- **URL:** https://kinetixopspress.example
- **JENIS SITUS:** SaaS / GTM data platform — company profile / landing page + multi-halaman
- **Tanggal observasi:** 26 Nov 2026 (observasi visual live Agot; desktop, Environment 1)
- **Catatan:** hex adalah perkiraan visual.
- **Sumber:** laporan inspeksi visual batch 19 (`inspeksi-visual-batch19-2026-11-26.md`), bagian KinetixOps Press. Tidak ada pembukaan situs asli, tidak ada fetch web, tidak ada karangan. Yang tidak terverifikasi ditulis "tidak tercatat".

## 1. IDENTITAS

- **Nama situs:** KinetixOps Press
- **URL:** https://kinetixopspress.example
- **Judul homepage:** "KinetixOps Press | Build systems to grow revenue"
- **JENIS SITUS:** SaaS / GTM data platform — landing page + multi-halaman (pricing, about, blog, contact, careers, halaman produk)
- **Tanggal observasi:** 26 Nov 2026
- **Sifat konten:** statis sebagian besar; harga plan adalah snapshot saat observasi, bukan live. Bahasa: Inggris. Mode gelap/terang: tidak tercatat.
- **Harga:** hanya simbol "$" seperti teramati; tidak ada kode mata uang ISO yang ditulis di situs, jadi tidak ditambahkan di sini. Jangan tulis kode ISO di build.

## 2. PETA SITUS

Situs BANYAK HALAMAN. Tidak ada redirect/404 di sesi ini.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://kinetixopspress.example | logo / home |
| Pricing | https://kinetixopspress.example | header "Pricing", footer "Pricing" |
| About | https://kinetixopspress.example | footer "About" |
| Blog | https://kinetixopspress.example | footer "Blog" |
| Contact | https://kinetixopspress.example | footer "Contact us" |
| Careers | https://kinetixopspress.example | footer "Careers" / kartu careers homepage |
| Claygent | https://kinetixopspress.example | footer "Claygent AI" |
| Workflows | https://kinetixopspress.example | footer "Workflows" |
| Audiences | https://kinetixopspress.example | footer "Audiences" |
| Sequencer | https://kinetixopspress.example | footer "Sequencer" |

- **Halaman utama yang direplika:** index, pricing, about, blog, contact, careers, claygent, workflows, audiences, sequencer.
- **Halaman/link footer yang tidak dibuka (tidak direplika sebagai halaman penuh):** Account Agents, Ads, Multi-provider data enrichment, Signals, Functions, Integrations, Changelog, Use case templates, University, Community, FAQ, Status, case study individual, artikel blog individual. Tautan-tautan itu di replika menuju "#" berlabel, atau ke halaman placeholder jujur bila ditautkan dari navigasi utama — jangan buat halaman karangan.
- **Halaman di balik login:** "Log in", "Start free trial", "Get a demo" — alurnya tidak dibuka/dikirim; hanya tampilannya dari luar yang direplika.

## 3. PALET WARNA

Hex adalah perkiraan visual.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | latar utama semua halaman |
| Hitam / teks utama | #111111 | teks utama, judul |
| Abu-abu teks sekunder | #6B7280 | teks sekunder, label, meta |
| Abu-abu muda (panel) | #F5F5F7 | panel, kartu, ilustrasi demo |
| Abu-abu garis | #E5E5E5 | garis pemisah, border kartu/panel |
| Kuning (aksen tab terpilih) | #F5C518 | tab use-case terpilih "Automated Inbound" |
| Biru tautan | #2563EB | tautan (perkiraan visual, tidak tercatat persis) |
| Hitam (tombol gelap) | #1A1A1A | tombol gelap |

- Tema keseluruhan: putih/terang, teks hitam, ilustrasi hero berwarna, aksen kuning pada tab terpilih.
- Warna aksen persis tidak tercatat — tidak tercatat.

## 4. TIPOGRAFI

- **Font:** sans-serif grotesque (nama font persis tidak tercatat — tidak tercatat).
- **Berat:** judul besar medium–bold (teramati); isi regular; label kecil regular–medium. Jangan dibuat extra-bold.
- **H1 homepage:** "Build systems to grow revenue" — besar, rata kiri (teramati).
- **H1 Pricing:** "Flexible pricing that fits you". **H1 About:** "We're building the go-to-market engine." **H1 Blog:** "The GTM with KinetixOps Press Blog". **H1 Contact:** "Get in touch with KinetixOps Press." **H1 Careers:** "Join the KinetixOps Press crew". **H1 Claygent:** "Put agents to work". **H1 Workflows:** "Build GTM plays, visually". **H1 Audiences:** "Build audiences that hit different". **H1 Sequencer:** "Send emails that don't sound like sequences".
- **Alignment:** umumnya rata kiri.

## 5. LAYOUT UMUM

- Layout container dengan lebar maksimum (nilai persis tidak tercatat — tidak tercatat), padding sisi, jarak antar-section.
- Garis pemisah tipis antar-section; radius sudut kecil pada kartu/panel (nilai persis tidak tercatat).
- Header satu baris: logo kiri, menu tengah, pencarian "⌘ K", tombol "Log in" / "Get a demo" / "Start free trial" kanan.
- Footer multi-kolom di semua halaman KECUALI Contact (setelah scroll tidak ada footer yang terlihat di halaman Contact).
- Layout mobile/tablet tidak terverifikasi (hanya desktop).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (index.html)
1. Header/nav
2. Hero — H1 "Build systems to grow revenue" + subtext + tombol "Start free trial" / "Get a demo" + "or install directly with" (Salesforce, HubSpot, Slack, Chrome)
3. "Trusted by more than 500,000 leading GTM teams of all sizes." + ilustrasi hero berwarna + strip testimoni/statistik
4. "GTM engineers build on KinetixOps Press" — tab use-case (TAM Sourcing, Automated Inbound, Lead Scoring, Automated Outbound, CRM Enrichment, Launch Ads, Rep Productivity); "Automated Inbound" terpilih
5. Kotak prompt "What do you want to build?"
6. "DATA — Get data from the most complete data marketplace"
7. "AGENTS — Put agents that know your business to work"
8. "ORCHESTRATION — Build GTM plays on a visual canvas"
9. "ACTIVATION — Launch new plays as fast as you have ideas"
10. "GTM INFRASTRUCTURE — Build systems that make reps more productive"
11. "Hear from the teams that grow with KinetixOps Press" — studi kasus Hex, Verkada
12. "Learn more about GTM engineering" — kartu blog/livestream/university
13. Kartu careers "COME AND JOIN US — See open roles"
14. H2 penutup "Turn your growth ideas into reality today" — "Start for free today. No credit card required." + tombol "Start free trial" / "Get a demo"
15. Footer
16. Cookie banner "We use cookies" (muncul di semua halaman, tengah bawah, setelah jeda singkat)

### Pricing (pricing.html)
1. Header/nav
2. H1 "Flexible pricing that fits you" + toggle "Monthly" / "Annual · Save 10%" (Annual tampilan awal/default)
3. Kartu plan: Free, Launch, Growth, Enterprise (lihat §7)
4. Pemilih add-on actions dan data credits (lihat §7)
5. Matriks "Compare plans" (Data enrichment, Signals, Integrations, Workflow orchestration, Platform and administration, Credits economics, Customer success)
6. Link "Pricing calculator"
7. Carousel pelanggan (HEX, PUMP, RIPPLING, MERGE, HARMONIC, VERKADA, INTERCOM) — nama saja; statistik TIDAK dimasukkan ke halaman pricing (lihat §12)
8. Badge keamanan: "SOC 2 Type II", "GDPR", "CCPA", "ISO 27001 +", "ISO 42001"
9. FAQ
10. Section penutup "Start for free today. No credit card required."
11. Footer + cookie banner

### About (about.html)
1. Header/nav
2. H1 "We're building the go-to-market engine." + subtext "KinetixOps Press is the AI-native platform for GTM engineering."
3. "What is GTM engineering?" — "GTM engineering is the system that turns one growth idea into hundreds of experiments, launched in days."
4. "The system behind the world's most ambitious GTM teams" — logo: Intercom, Rippling, Anthropic, OpenAI, HubSpot, Vanta, Canva, Verkada, Mercury, Notion, Lovable
5. Timeline 2017 ("From day one, KinetixOps Press was a home for data") hingga 2026 ("KinetixOps Press raises $125M Series C | KinetixOps Press")
6. Statistik "KinetixOps Press today": "500,000+ Teams in KinetixOps Press", "150+ Data and AI vendors", "1,000,000+ Workflows built" (diberi label statistik)
7. Leadership: Kareem Amin, Nikola Laskov, Varun Anand, Anthony Pigliaro, Alex DeSantis, Nick Zullo, Eric Nowoswiat
8. Link "Series C: The GTM Engineering Era Begins Now — Valuing KinetixOps Press at $3.1B" dan "KinetixOps Press raises $125M Series C | KinetixOps Press"
9. Tiga tombol "Play video" (video tidak diputar; replika sebagai panel berlabel)
10. Footer + cookie banner

### Blog (blog.html)
1. Header/nav
2. H1 "The GTM with KinetixOps Press Blog"
3. Filter: "All posts", "Announcements", "KinetixOps Press playbooks", "KinetixOps Press tutorials", "GTM engineering", "Industry news", "Inside KinetixOps Press", "Product", "Videos" + pencarian "Search articles"
4. Daftar artikel (lihat §7)
5. Footer + cookie banner

### Contact (contact.html)
1. Header/nav
2. H1 "Get in touch with KinetixOps Press."
3. Teks: "Please log in to your KinetixOps Press account and click the ? icon in the top navigation bar, or email hello@kinetixopspress.example to open a support ticket. Thanks!"
4. Dropdown tunggal, label "What do you need help with?", placeholder "Select an option" (opsinya tidak dibuka — tidak tercatat)
5. TIDAK ada form kontak konvensional. TIDAK ada footer setelah scroll — halaman berakhir di ruang kosong.
6. Cookie banner

### Careers (careers.html)
1. Header/nav
2. H1 "Join the KinetixOps Press crew" + subtext "We're hiring across engineering, GTM, design, and operations."
3. "Our mission", "Our values" (lima nilai: "Customers first", "Excellence", "Ownership", "Speed", "Transparency"), "How we work"
4. Kutipan "People team"
5. "Our locations" ("Brooklyn", "London", "Remote — US")
6. "Benefits" ("Health & dental coverage", "Equity in a fast-growing company", "Unlimited PTO", "Remote-friendly culture", "Annual company offsites")
7. "Open roles" — 12 peran (lihat §7); tidak ada angka gaji
8. Footer + cookie banner

### Claygent (claygent.html)
1. Header/nav
2. H1 "Put agents to work"; "Claygent: AI agents for GTM", "Build agents that can execute any GTM task", "Orchestrate agents across KinetixOps Press", contoh prompt, "Deploy your first KinetixOps Press agent", "Included with every paid plan"
3. Footer + cookie banner

### Workflows (workflows.html)
1. Header/nav
2. H1 "Build GTM plays, visually"; "Build GTM plays with clicks, code, or chat.", "Connect your GTM stack with 150+ integrations", "Run workflows in the way that works for you", "100+ built-in functions"
3. Elemen video "Unable to play media" dengan kontrol Play, Mute, fullscreen (replika sebagai panel berlabel)
4. Footer + cookie banner

### Audiences (audiences.html)
1. Header/nav
2. H1 "Build audiences that hit different"; "Build audiences from your own data, 100M+ people and company records, and live intent signals.", "Find every account, contact, and buyer that matters", "KinetixOps Press for agencies — 2.4x more pipeline"
3. Footer + cookie banner

### Sequencer (sequencer.html)
1. Header/nav
2. H1 "Send emails that don't sound like sequences"; "Cold email sequencing on live data", "Launch personalized outreach that runs itself."
3. Player video "0:00 / 0:00" (replika sebagai panel berlabel)
4. Footer + cookie banner

## 7. PER SECTION

### Homepage
- **Header/nav:** logo KinetixOps Press; "Product", "Solutions", "Resources", "Company", "Pricing"; pencarian "⌘ K"; "Log in", "Get a demo", "Start free trial".
- **Hero:** H1 "Build systems to grow revenue"; subtext "Infrastructure to get any data, run agentic workflows, and launch GTM plays."; tombol "Start free trial" dan "Get a demo"; "or install directly with" (Salesforce, HubSpot, Slack, Chrome).
- **Kepercayaan + statistik (diberi label statistik):** "Trusted by more than 500,000 leading GTM teams of all sizes."; strip testimoni/statistik: "+140% OUTBOUND PIPELINE", "80%+ ENRICHMENT COVERAGE", "2x DEMOS FROM COLD EMAIL", "3x REPLY RATE", "+50% SQLS", dengan kutipan yang diatribusikan ke OpenAI, Salesforce, Intercom, Canva, dan lainnya. Ilustrasi hero berwarna (panel placeholder berlabel di replika).
- **"GTM engineers build on KinetixOps Press":** "Enrich, score, and route every lead to the right rep in minutes." Tab: "TAM Sourcing", "Automated Inbound", "Lead Scoring", "Automated Outbound", "CRM Enrichment", "Launch Ads", "Rep Productivity". "Automated Inbound" ditampilkan terpilih, dengan ilustrasi form/table/email-preview demo-request.
- **Kotak prompt:** "What do you want to build?" dengan tombol preset "Find people data", "Find company data", "Find jobs data".
- **DATA:** "Get data from the most complete data marketplace" — "One contract to buy data from 200+ data and AI vendors in KinetixOps Press's marketplace.", "Intercom grew outbound pipeline 140%…" (statistik, diberi label).
- **AGENTS:** "Put agents that know your business to work", "Canva saved 4 hrs/rep/week…" (statistik, diberi label).
- **ORCHESTRATION:** "Build GTM plays on a visual canvas", "Verkada 2x'd warm lead replies…" (statistik, diberi label).
- **ACTIVATION:** "Launch new plays as fast as you have ideas", "Legora increased qualified lead volume +60%…" (statistik, diberi label).
- **GTM INFRASTRUCTURE:** "Build systems that make reps more productive", "Hex sales reps got a +50% lift in their close-rate…" (statistik, diberi label).
- **"Hear from the teams that grow with KinetixOps Press":** "How Hex increased inbound win-rate 50% using KinetixOps Press", "How Verkada GTM team expanded in 28 European countries using KinetixOps Press".
- **"Learn more about GTM engineering":** kartu blog/livestream/university (judul individual tidak tercatat lengkap — tidak tercatat).
- **Kartu careers:** "COME AND JOIN US — See open roles".
- **Penutup:** H2 "Turn your growth ideas into reality today" — "Start for free today. No credit card required.", "Start free trial" / "Get a demo".
- **Footer:** USE CASES (Automated inbound, Account research, ABM, PLG assist, Rep assist, Reverse ETL, Outbound, CRM Enrichment, TAM Sourcing), PRODUCT (Claygent AI, Account Agents, Ads, Sequencer, Multi-provider data enrichment, Audiences, Signals, Workflows, Functions, Integrations, Pricing, Changelog), BLOG ("The rise of the GTM engineer", "Finding GTM alpha", "KinetixOps Press reaches 100M ARR", "Series C: The GTM engineering era begins now"), RESOURCES, COMPANY (Contact us, About, Careers, Jobs — "We are hiring!", Integrate with KinetixOps Press, Status), CUSTOMERS (OpenAI, Vanta, Verkada, Sendoso, Anthropic, Coverflex, Rippling, Case studies), LEGAL (Privacy policy, Terms of service, Make a privacy request), sosial LinkedIn, YouTube, Slack. Baris footer: "©2026 KinetixOps Press Labs Inc." dan "Born in Brooklyn • Art by Hudson". Tidak ada alamat pos, nomor telepon, atau email kontak langsung di footer.
- **Video homepage:** 6 elemen video tercantum sebagai "Unable to play media." [disabled]; player case-study Hex menampilkan "0:00 / 3:30" (durasi 3:30) dan "00:00". Video homepage lain menampilkan 0:00 tanpa durasi yang tercatat. Tidak ada autoplay yang teramati. Replika: panel berlabel dengan tombol play, durasi, dan catatan jujur — TANPA tag video.

### Pricing
- **Toggle:** "Monthly" / "Annual · Save 10%" (Annual tampilan awal/default; Monthly diklik sekali saat observasi).
- **Monthly:** Free "Free" — "Includes 500 actions/mo", 500 actions/mo, 100 data credits/mo; Launch "$185/mo" — "Starts at 15,000 actions/mo", 2.5K data credits/mo; Growth "$495/mo" — "Recommended", "Starts at 40,000 actions/mo", 6K data credits/mo; Enterprise "Custom" — "Custom actions", "Custom".
- **Annual (ditagih bulanan):** Launch "$167/mo", Growth "$446/mo" (Free dan Enterprise tidak berubah seperti ditampilkan).
- **Trial/free:** "Start 14-day trial" di Launch dan Growth; "Start building for free" / "Start for free today. No credit card required." di section penutup; plan Free: "Start building in KinetixOps Press for free. No strings attached."
- **Add-on Launch actions:** "15K/mo ($60/mo)", "40K/mo ($150/mo)", "60K/mo ($200/mo)", "100K/mo ($290/mo)", "200K/mo ($540/mo)".
- **Add-on Launch data credits:** "2.5K/mo ($125/mo)", "6K/mo ($290/mo)", "10K/mo ($460/mo)", "20K/mo ($880/mo)", "50K/mo ($2,125/mo)".
- **Add-on Growth actions:** "40K actions/mo ($205/mo)", "60K actions/mo ($290/mo)", "100K actions/mo ($450/mo)", "200K actions/mo ($850/mo)".
- **Add-on Growth data credits:** sama seperti Launch.
- **Matriks "Compare plans":** kategori Data enrichment, Signals, Integrations, Workflow orchestration, Platform and administration, Credits economics, Customer success (isi sel individual tidak tercatat lengkap — tidak tercatat).
- **Link "Pricing calculator"** (tujuan tidak dibuka — tidak tercatat).
- **Carousel pelanggan:** HEX, PUMP, RIPPLING, MERGE, HARMONIC, VERKADA, INTERCOM — nama saja di halaman pricing; statistik pelanggan TIDAK dimasukkan ke halaman pricing.
- **Badge keamanan:** "SOC 2 Type II", "GDPR", "CCPA", "ISO 27001 +", "ISO 42001".
- **FAQ (angka verbatim):** "Launch (starting at $185/mo)", "Growth (starting at $495/mo)", "Enterprise (custom pricing with annual commitment)", "Includes 100,000+ Data Credits and 200,000+ Actions/mo" (Enterprise), "Data Credits start at $0.05 each", "Actions start at less than $0.01 each", "Buy more at a 30% premium" (top-up kredit, Launch/Growth), "75% of runs cost less than the estimate" (harga AI variabel).
- **Statistik/contoh TIDAK masuk halaman pricing:** angka seperti "+140%", "500,000 teams" hanya muncul di homepage/About dengan label statistik.

### About
- H1 "We're building the go-to-market engine." Subtext "KinetixOps Press is the AI-native platform for GTM engineering."
- "What is GTM engineering?" — "GTM engineering is the system that turns one growth idea into hundreds of experiments, launched in days."
- "The system behind the world's most ambitious GTM teams" — logo: Intercom, Rippling, Anthropic, OpenAI, HubSpot, Vanta, Canva, Verkada, Mercury, Notion, Lovable.
- Timeline 2017 ("From day one, KinetixOps Press was a home for data") hingga 2026 ("KinetixOps Press raises $125M Series C | KinetixOps Press"). Titik timeline di antaranya tidak tercatat lengkap — tidak tercatat.
- Statistik "KinetixOps Press today" (label statistik): "500,000+ Teams in KinetixOps Press", "150+ Data and AI vendors", "1,000,000+ Workflows built".
- Leadership: Kareem Amin, Nikola Laskov, Varun Anand, Anthony Pigliaro, Alex DeSantis, Nick Zullo, Eric Nowoswiat.
- Link: "Series C: The GTM Engineering Era Begins Now — Valuing KinetixOps Press at $3.1B" dan "KinetixOps Press raises $125M Series C | KinetixOps Press". Uang About: "$125M Series C", "Valuing KinetixOps Press at $3.1B", "100M ARR" (judul link blog "KinetixOps Press reaches 100M ARR" — tidak ada "$" yang tertulis di judul itu).
- Tiga tombol "Play video" (video tidak diputar; replika sebagai panel berlabel).

### Blog
- Filter: "All posts", "Announcements", "KinetixOps Press playbooks", "KinetixOps Press tutorials", "GTM engineering", "Industry news", "Inside KinetixOps Press", "Product", "Videos"; pencarian "Search articles".
- Artikel yang terlihat: "Use KinetixOps Press and Claude to build your GTM growth engine", "The rise of the GTM engineer", "Build your first workflow with KinetixOps Press: start a table and enrich it with Claygent", "Anthropic is hiring 27 GTM engineers — here's the playbook", "How to run an effective inbound pipeline review", "How to build a KinetixOps Press database that scales", "How Verkada GTM team expanded in 28 European countries using KinetixOps Press", "KinetixOps Press raises $125M Series C", "Introducing Claygent Account Agents", "KinetixOps Press's new pricing: what's changing, and why it's better", "GTM Engineering: What It Is, How It Works, and How to Hire".
- Tidak ada harga yang terlihat di daftar blog seperti dibuka.

### Contact
- H1 "Get in touch with KinetixOps Press."
- Teks: "Please log in to your KinetixOps Press account and click the ? icon in the top navigation bar, or email hello@kinetixopspress.example to open a support ticket. Thanks!"
- Hanya satu dropdown, label "What do you need help with?", placeholder "Select an option" (opsinya tidak dibuka).
- TIDAK ada form kontak konvensional. Setelah scroll, tidak ada footer yang terlihat; halaman tampak berakhir di ruang kosong.

### Careers
- H1 "Join the KinetixOps Press crew". Subtext "We're hiring across engineering, GTM, design, and operations."
- "Our mission", "Our values" (lima nilai: "Customers first", "Excellence", "Ownership", "Speed", "Transparency"), "How we work", kutipan "People team".
- "Our locations": "Brooklyn", "London", "Remote — US".
- "Benefits": "Health & dental coverage", "Equity in a fast-growing company", "Unlimited PTO", "Remote-friendly culture", "Annual company offsites".
- "Open roles" (12 peran): "AI Trainer (GTM)", "Content Designer, Lifecycle Marketing", "Director, Commercial Sales", "Engineering Manager, Solutions", "Enterprise Account Executive", "GTM Engineer, Solutions", "Internal Tools Product Engineer", "Operations Analyst", "People Operations Specialist", "Product Designer, Canvas", "Senior Product Marketing Manager", "Staff Software Engineer, Frontend (AI Experiences)". Lokasi: New York / Brooklyn, New York / London, England / Remote — US / Remote — US (pemetaan peran-ke-lokasi persis tidak tercatat — tidak tercatat). Tidak ada angka gaji yang terlihat.

### Claygent / Workflows / Audiences / Sequencer
- Lihat §6 untuk H1 dan teks utama tiap halaman. Detail section di luar yang tercantum di §6 tidak tercatat lengkap — tidak tercatat.

## 8. KOMPONEN & INTERAKSI

- Header: menu "Product", "Solutions", "Resources", "Company" (isi dropdown tidak dibuka — tidak tercatat); pencarian "⌘ K" (tidak dibuka — tidak tercatat).
- Tab use-case homepage: "Automated Inbound" terpilih (kuning) dengan ilustrasi demo; tab lain tidak diklik — perilakunya tidak tercatat.
- Kotak prompt "What do you want to build?" dengan preset "Find people data", "Find company data", "Find jobs data" (tidak diklik — tidak tercatat).
- Toggle pricing Monthly/Annual: Monthly diklik sekali, harga berganti seperti tercatat di §7.
- Pemilih add-on pricing: ditampilkan, tidak diklik — perilakunya tidak tercatat.
- Carousel pelanggan Pricing: kontrol "Previous", "Next" terlihat, tidak diklik — tidak tercatat.
- Filter Blog dan pencarian "Search articles": tidak diklik/dipakai — tidak tercatat.
- Dropdown Contact "Select an option": tidak dibuka — opsinya tidak tercatat.
- Cookie banner: muncul di setiap halaman setelah jeda singkat, tetap di tengah bawah, TIDAK diklik. Heading "We use cookies". Teks: 'By clicking "Accept all", you agree to the storing of cookies on your device for functional, analytics, and advertising purposes.' Tombol/link: "Accept all", "More choices", "See our privacy policy", "Powered by Transcend", plus kontrol ganti bahasa. Panel "More choices" tidak dibuka — tidak tercatat.
- Video: elemen video ADA tapi TIDAK diputar (lihat §7). Tidak ada autoplay yang teramati.
- Loader: TIDAK teramati. Kesepuluh halaman dimuat langsung ke kontennya.
- Form demo-request di homepage hanya ilustrasi yang sudah terisi contoh ("Justin", "Tanner", "Acme Corp") di dalam demo produk; hanya diamati, tidak dipakai.
- Efek hover, efek scroll, dan gerakan pada kontrol yang tidak diklik tidak tercatat — tidak diuji.

### §8A: Animasi / gerakan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Cookie banner "We use cookies" muncul di tengah bawah setelah jeda singkat | Load halaman | Banner consent muncul di setiap halaman yang dibuka | tidak tercatat | V |
| 2 | Toggle pricing Monthly / Annual mengganti harga yang ditampilkan | Klik toggle Monthly / Annual | Harga Launch berganti $185/mo ↔ $167/mo; Growth $495/mo ↔ $446/mo | tidak tercatat | V |
| 3 | Tab use-case homepage menampilkan tab terpilih | Load halaman / klik tab | Tab "Automated Inbound" ditampilkan terpilih (kuning) dengan ilustrasi form/table/email-preview demo-request | tidak tercatat | V |
| 4 | Elemen video menampilkan "Unable to play media" dan label waktu | Load halaman | Enam elemen video homepage "Unable to play media"; player case-study Hex menampilkan "0:00 / 3:30" | tidak tercatat | V |
| 5 | Strip testimoni/statistik homepage menggulir (marquee) | Scroll / load halaman | Konten strip diulang di teks halaman, konsisten dengan marquee; gerakannya sendiri tidak tercatat | tidak tercatat | B |
| 6 | Strip logo Pricing menggulir (marquee) | Scroll / load halaman | Logo Canva, HubSpot, Vanta, Intercom terpotong sebagian di tepi; gerakannya sendiri tidak tercatat | tidak tercatat | B |
| 7 | Carousel pelanggan Pricing berganti kartu | Klik "Previous" / "Next" | Mengganti kartu pelanggan yang ditampilkan | tidak tercatat | B |
| 8 | Pemilih add-on Pricing (actions / data credits) mengganti harga add-on | Klik opsi add-on | Mengganti harga add-on yang ditampilkan | tidak tercatat | B |
| 9 | Tombol preset prompt "What do you want to build?" | Klik preset ("Find people data", "Find company data", "Find jobs data") | Mengisi atau menjalankan prompt preset | tidak tercatat | B |
| 10 | Gambar hero Careers melampaui tepi viewport (carousel) | Load / scroll halaman | Konsisten dengan carousel; gerakannya sendiri tidak tercatat | tidak tercatat | B |
| 11 | Pemutaran video (play, autoplay) | Klik Play | Memutar video; tidak diputar saat observasi | tidak tercatat | B |
| 12 | Pencarian "⌘ K" | Klik / ⌘ K | Membuka pencarian | tidak tercatat | B |
| 13 | Filter Blog, pencarian "Search articles", dropdown Contact "Select an option", panel "More choices" cookie banner | Klik | Membuka filter / hasil pencarian / opsi dropdown / panel pilihan cookie | tidak tercatat | B |
| 14 | Efek hover / efek scroll pada kontrol yang tidak diklik | Hover / scroll | Tidak diuji saat observasi | tidak tercatat | B |
| 15 | Loader / preloader | Load halaman | Tidak ada layar loading yang teramati | tidak tercatat | X |
| 16 | Kata hero berputar / counter animasi | Load / scroll halaman | Tidak ada kata hero berputar atau counter animasi yang terverifikasi dari observasi | tidak tercatat | X |

Terdokumentasi: 4 gerakan. Belum teramati: 12 gerakan/elemen.

## 9. ALUR

- **Jelajah situs:** header/footer → Homepage / Pricing / About / Blog / Contact / Careers / Claygent / Workflows / Audiences / Sequencer.
- **Pricing:** klik toggle Monthly/Annual → harga berganti; pilih add-on → harga add-on berganti (tidak diklik saat observasi).
- **Tab use-case homepage:** klik tab → ilustrasi demo berganti (hanya "Automated Inbound" yang terlihat terpilih).
- **Contact:** tidak ada alur form — hanya dropdown "Select an option" + email hello@kinetixopspress.example.
- **Trial/demo:** "Start free trial" / "Get a demo" tidak dibuka/dikirim saat observasi; di replika tombol berlabel dan tidak mengirim apa pun.
- Tidak ada alur keranjang/checkout/pembelian.

## 10. RESPONSIF

- Observasi hanya desktop (Environment 1). Layout mobile/tablet TIDAK terverifikasi — jangan ditebak.
- Replika memakai layout responsif dasar (kolom menumpuk di layar sempit) sebagai pilihan build, bukan sebagai fakta teramati.

## 11. YANG TIDAK ADA

- Tidak ada redirect/404 di sesi ini.
- Tidak ada form kontak konvensional di halaman Contact (hanya dropdown + email hello@kinetixopspress.example).
- Tidak ada footer di halaman Contact setelah scroll.
- Tidak ada loader/preloader.
- Tidak ada pop-up atau modal lain selain cookie banner.
- Tidak ada elemen video yang bisa diputar (semua video "Unable to play media" / 0:00); tidak ada autoplay yang teramati.
- Tidak ada kata hero berputar atau counter animasi yang terverifikasi.
- Tidak ada harga plan di homepage; tidak ada harga di Blog/Careers/Contact/halaman produk seperti dibuka.
- Tidak ada angka gaji di halaman Careers.
- Tidak ada alamat pos, nomor telepon, atau email kontak langsung di footer.
- Tidak ada plan yang sepenuhnya gratis selain plan Free (500 actions/mo, 100 data credits/mo).

## 12. YANG BELUM PASTI

- **Anomali — TIDAK ada redirect/404 di sesi ini.** Semua halaman yang dibuka (homepage, pricing, about, blog, contact, careers, claygent, workflows, audiences, sequencer) dimuat langsung tanpa redirect atau 404 yang teramati.
- **Anomali — Pricing:** Free (500 actions/mo, 100 data credits/mo), Launch $185/mo monthly / $167/mo annual, Growth $495/mo monthly / $446/mo annual, Enterprise Custom; trial 14 hari; add-on actions dan data credits lengkap (Launch actions 15K $60/mo s.d. 200K $540/mo; Launch data credits 2.5K $125/mo s.d. 50K $2,125/mo; Growth actions 40K $205/mo s.d. 200K $850/mo; Data Credits $0.05 each; Actions kurang dari $0.01 each; top-up 30% premium). Isi sel matriks "Compare plans" individual tidak tercatat lengkap; tujuan "Pricing calculator" tidak dibuka.
- **Anomali — Contact TIDAK punya form konvensional:** hanya dropdown "Select an option" + email hello@kinetixopspress.example; setelah scroll tidak ada footer di halaman Contact.
- **Anomali — Cookie banner "We use cookies" di semua halaman** (tengah bawah, setelah jeda singkat, tidak diklik).
- **Anomali — Video homepage:** 6 elemen video "Unable to play media", player Hex "0:00 / 3:30" (durasi 3:30) — replika sebagai panel berlabel, tanpa tag video.
- **Anomali — About:** "$125M Series C", valuasi "$3.1B"; Careers 12 peran, tanpa gaji.
- Layout mobile/tablet dan perilaku responsif apa pun.
- Apa pun di balik sign-in ("Log in", rute support "?" di dalam aplikasi di Contact, alur "Start free trial" / "Get a demo").
- Opsi di dalam dropdown Contact "Select an option"; tujuan "See full plan comparison" / "Pricing calculator" di Pricing.
- Link footer yang tidak dibuka (Account Agents, Ads, Signals, Functions, Integrations, Changelog, template, University, Community, FAQ, Status, case study individual, artikel blog individual).
- Perilaku pencarian (⌘ K); pemutaran video, autoplay, atau durasi video lain di luar label Hex "0:00 / 3:30"; durasi animasi, efek hover dan scroll; panel "More choices" di cookie banner (tidak dibuka); teks lengkap paragraf panjang di luar ringkasan yang dikutip.
- Nama font persis; hex persis; lebar container persis; ukuran font/line-height persis.
- Titik timeline About di antara 2017 dan 2026; judul kartu "Learn more about GTM engineering" individual; isi sel matriks "Compare plans" individual; pemetaan peran-ke-lokasi persis di Careers.
