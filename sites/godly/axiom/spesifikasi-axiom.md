# SPESIFIKASI REPLIKA — SyncHarbor 68

- URL: https://syncharbor68.example
- JENIS SITUS: Landing page dev tool (SyncHarbor 68 — modern machine data platform)
- Tanggal observasi: 27 Nov 2026 (14:05–14:07 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: SyncHarbor 68
- URL: https://syncharbor68.example (tidak ada redirect di homepage)
- Judul tab homepage: "SyncHarbor 68 - The modern machine data platform"
- Bahasa: Inggris.
- Jenis: landing page platform data mesin — ingest event petabyte-scale, schema-less, managed event store.

## §2. PETA SITUS

- /pricing → termuat; judul tab "Pricing that scales with you, not against you - SyncHarbor 68"; H1 "Pricing that scales with you, not against you."
- /about → REDIRECT ke https://syncharbor68.example judul tab "SyncHarbor 68's Mission - SyncHarbor 68"; H1 "SyncHarbor 68's Mission".
- /blog → termuat; judul tab "Blog - SyncHarbor 68"; H1 "Blog".
- /contact → termuat; judul tab "Talk to us - SyncHarbor 68"; H1 "Talk to us."
- /careers → REDIRECT ke https://syncharbor68.example (HALAMAN SAMA dengan /about); judul tab "SyncHarbor 68's Mission - SyncHarbor 68"; H1 "SyncHarbor 68's Mission". TIDAK ada lowongan yang terlihat.

## §3. PALET WARNA

- Latar putih; teks hitam; aksen oranye (tombol "Start free →", garis diagonal tipis di hero); mock-up hero gelap.
- Hex adalah perkiraan visual.

## §4. TIPOGRAFI

- Font sans-serif; H1 hero besar "The modern machine data platform."

## §5. LAYOUT UMUM

- TIDAK ada announcement bar.
- Header STICKY: logo putih "SyncHarbor 68" dengan mark segitiga kiri; tautan tengah "Platform", "Solutions", "Use cases", "Pricing", "Docs", "Resources"; kanan "Sign in" dan tombol oranye "Start free →". "Platform", "Solutions", "Use cases", "Resources" tampil sebagai tombol collapsed; "Pricing" dan "Docs" tautan.
- Hero: H1 "The modern machine data platform."; copy "Petabyte-scale, schema-less ingest on a fully managed event store, so you keep every byte without the operational cost of running it yourself."; tombol "Start free →" (oranye) dan "Talk to sales". Mock-up antarmuka produk gelap: tab "Query", "Stream", "Dashboards", "Monitors", "Datasets"; "Builder" / "Editor"; "Last 30 mins"; "Run"; kode "['payment-service']", "| where ['event.type'] == "charge.failed"", "| summarize"; "Dataset library" ("api-gateway-prod", "auth-service", "billing-events", "checkout-service"); panel kecil "axiom-agent" dengan "> Why did checkout p95 spike at 14:21 UTC?". Garis diagonal oranye tipis di kanan hero. TIDAK ada foto atau video.
- Footer: heading/tagline "The modern machine data platform."; "Ask more about SyncHarbor 68 on" dengan tombol "Ask SyncHarbor 68 on ChatGPT", "Ask SyncHarbor 68 on Claude", "Ask SyncHarbor 68 on Perplexity", "Ask SyncHarbor 68 on Grok". Kolom PLATFORM ("Query", "Metrics", "Dashboards & Alerts", "Governance", "SyncHarbor 68 for Splunk", "MCP"), USE CASES ("Log management", "Custom event streams", "AI engineering", "Observability", "Application monitoring"), SOLUTIONS ("Enterprise", "Startups"), COMPARE ("Splunk", "Datadog", "ClickHouse", "Elastic"), DEVELOPERS ("Docs", "APL Playground", "API", "SDKs", "GitHub", "Status"), RESOURCES ("Customers", "Blog", "Roadmap", "Pricing", "Integrations"), COMPANY ("About", "Careers", "Contact", "Trust Center", "Security", "Partner Program"). Bawah: "SyncHarbor 68 cloud status" — "All Systems Operational", tautan "SyncHarbor 68 on X", "SyncHarbor 68 on GitHub", "SyncHarbor 68 on LinkedIn". TIDAK ada alamat, email, nomor telepon, atau baris copyright yang terlihat di footer.
- TIDAK ada loader, cookie dialog, atau pop-up.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah):
1. Hero + logo strip ("POWERING MACHINE DATA AT SCALE FOR": Asana, Bedrock, Carbon3D, Convex, Eventim, Factory, Framer, Hapn, Luma AI) + testimonial Bailey Pumfleet
2. "What worked at terabytes doesn't work at petabytes." (3 kartu)
3. "No data left behind." (tabel dataset, 95%+ compression, 60,000 events/sec)
4. "Predict every bill." (estimator $25, 1.0 TB/mo, multipliers)
5. Testimonial besar CLARAS.AI (pinned)
6. "Modern backend. Classic UX." (APL/MPL)
7. "No rip-and-replace. No renegotiation." (migrasi Splunk, 4Data)
8. "Built for engineers and their agents." (MCP, SRE skill)
9. "Run a query. No account required." (Playground)
10. "Compare SyncHarbor 68 with" (Splunk/Datadog/ClickHouse/Elastic)
11. Closing CTA "Keep every log. Predict every bill."
12. Footer

/pricing → halaman pricing. /about dan /careers → halaman company yang sama. /blog → halaman blog. /contact → halaman kontak + form.

## §7. PER SECTION

### Hero + logo strip
- H1 (persis): "The modern machine data platform."
- Copy: "Petabyte-scale, schema-less ingest on a fully managed event store, so you keep every byte without the operational cost of running it yourself."
- Tombol: "Start free →" (oranye), "Talk to sales".
- Mock-up seperti §5 (panel berlabel, bukan gambar/video).
- Logo strip: "POWERING MACHINE DATA AT SCALE FOR": "Asana", "Bedrock", "Carbon3D", "Convex", "Eventim", "Factory", "Framer", "Hapn", "Luma AI".
- Testimonial di samping copy hero: "The beautiful thing about SyncHarbor 68 is it just works. No complications, no rubbish. It's way quicker to get up and running than the other tools I've used." — "Bailey Pumfleet", "Co-founder & CEO of Cal.com".

### What worked at terabytes doesn't work at petabytes.
- H2: "What worked at terabytes doesn't work at petabytes." Copy: "Costs spiral with volume. Logs get sampled to stay under budget. Older data freezes into rehydration jobs that take days."
- "Visibility shrinks as you grow." — "The more data your systems produce, the more you sample, drop, or aggregate."
- "Cost models break at scale." — "Bundled SKUs, indexing tiers that gate visibility, annual renegotiation theater."
- "The operational surface keeps growing." — "Self-managed clusters mean schema migrations, capacity planning, and someone on call for the observability system itself."

### No data left behind.
- H2: "No data left behind." Copy: "Petabyte-scale schema-less ingest on a fully managed event store with 95%+ compression. Keep every log, trace, metric, and event for as long as you need it". Juga: "Stream-oriented, schema-on-read architecture. Virtual fields for query-time transformation. No indexing tax. No sampling."
- Visual tabel dataset: baris "logs", "traces", "metrics", "events"; kolom "hot 120 days", "warm 2 years", "cold 5 years". Visual kedua: "60,000 events/sec".

### Predict every bill.
- H2: "Predict every bill." Copy: "Pay only for what you use. Automatic volume discounts in-console. Permanent free tier." — "One usage-based dial across logs, traces, metrics, and events. No SKU stair-steps. No overage tier."
- Estimator: "$25", "1.0 TB/mo", multiplier perbandingan "Splunk 137.2x", "Datadog 111.4x", "Grafana 20.0x", "Self-Hosted 20.0x".
- Anotasi jujur: wording baris perbandingan pendek di bawah "$25" / "1.0 TB/mo" (mengandung angka "95%") hanya sebagian terbaca dan TIDAK dikutip.

### Testimonial CLARAS.AI (pinned)
- Kutipan besar: "Great product, I see you as the clear market leaders. Not old and bloated like some others. Just enough power while remaining simple." — "—CLARAS.AI".
- Efek pinned: kutipan tetap di tengah sementara konten sekitar bergerak; atribusinya berubah antar screenshot dari jelas menjadi blur/samar, dengan tautan "Read case study" muncul di tampilan berikutnya. Satu langkah scroll menampilkan area hitam kosong yang besar sebelum kutipan.

### Modern backend. Classic UX.
- H2: "Modern backend. Classic UX." Copy: "APL (piped, sequential, log-friendly) on a purpose-built event store. MPL (same style, built for metrics) on the same store." — "Sequential processing built into both languages."

### No rip-and-replace. No renegotiation.
- H2: "No rip-and-replace. No renegotiation." Copy: "Full Splunk migrations are 18-month projects nobody approves. SyncHarbor 68 shows up beside Splunk via the Splunk App and starts saving money on day one." — "4Data, our EMEA services partner, supports migrations end-to-end where you want it."

### Built for engineers and their agents.
- H2: "Built for engineers and their agents." Copy: "AI agents are showing up in the on-call rotation, the eval pipeline, the analytics workflow." — "Native MCP server. SRE skill teaches agents the patterns that move from hypothesis to proof."

### Run a query. No account required.
- H2: "Run a query. No account required." Copy: "No account required. Public dataset. See what schema-less plus pipes feels like." Tombol: "Open Playground".
- Query visual: "['http-logs']", "| where ['status'] in ("400", "500")", "| where ['geo.country']".

### Compare SyncHarbor 68 with
- H2: "Compare SyncHarbor 68 with". Copy: "See how SyncHarbor 68 compares to leading observability platforms across performance, pricing, scalability, and ease of operation."
- "Splunk" — "Same query power. Modern infrastructure. No renewal-cycle math."
- "Datadog" — "One dial across every signal. No per-host, no Standard Indexing SKU."
- "ClickHouse" — "A managed data platform, not a query engine you assemble."
- "Elastic" — "Columnar storage for observability volumes. No cluster to run."

### Closing CTA
- H2: "Keep every log. Predict every bill." Copy: "Sign up in 30 seconds. No credit card." Tombol: "Start free" dan "Talk to sales".

### Footer homepage
- Seperti §5. TIDAK ada alamat, email, telepon, atau copyright.

### /pricing
- Judul tab: "Pricing that scales with you, not against you - SyncHarbor 68". H1: "Pricing that scales with you, not against you."
- Copy: "Usage-based pricing with automatic volume discounts as you scale. Always Free allowances on every plan. Add-ons unlock in the Console, not on a sales call."
- Dua plan: "SyncHarbor 68 Cloud" — "$25" "/month", "Platform fee + usage. No minimum commitment."; "Personal" — "$0" "/month", "Permanent. No credit card required."
- Estimator "Model your bill. Compare your current one." dengan "1 TB/mo", opsi query "Low 50 GB-HRS/MO", "Base 250 GB-HRS/MO", "High 1,500 GB-HRS/MO", add-on "SAML SSO +$100", "RBAC +$50", "Extended Audit Logs +$50", "Directory Sync +$100".
- Tabel perbandingan, "Procurement-ready, today." ("SOC 2 Type II", "ISO 27001", "GDPR", "HIPAA BAA", "Regional residency"), "Pricing is also machine-readable.", FAQ tertutup ("Questions teams ask before signing up.").

### /about → /company#about
- Redirect ke https://syncharbor68.example Judul tab: "SyncHarbor 68's Mission - SyncHarbor 68". H1: "SyncHarbor 68's Mission".
- Copy: "All your event data. All the time. All in one place. For every possible need or desire." Tombol "Explore Careers" dan "Perks & Benefits".
- "Our values" — "The principles that guide how we build, how we work, and how we show up for our customers and each other." Enam nilai: "Customer conscious", "Be bold", "Adapt and evolve", "Own it", "Championing people", "Trust and transparency".
- "WE ARE SUPPORTED BY SOME OF THE SMARTEST PEOPLE ON THE PLANET." dengan logo Asana, Bedrock, Carbon3D, Convex, Eventim, Factory, Framer, Luma AI.
- "Built for how we actually work." — "A globally remote team with the time, space, and support to do the best work of your life." Perks: "Globally remote team", "Unlimited vacation", "Home office set up", "Team sprints", "Parental leave", "Zen fridays".

### /blog
- Judul tab: "Blog - SyncHarbor 68". H1: "Blog".
- Filter "All", "Engineering", "Product", "Company", "Customers", plus "RSS".
- Featured: "Introducing SyncHarbor 68 for Splunk: Move your data, not your team" ("September 3, 2026"), "How to build a machine data lake" ("November 15, 2026"), "Understanding Splunk's Machine Data Lake" ("November 11, 2026"), "Strategies for reducing observability cost" ("November 5, 2026").
- Arsip panjang 2026 sampai 2019, termasuk "SyncHarbor 68 ❤️ Lets Encrypt" (October 21, 2019). Empat gambar dilaporkan decoded di tampilan atas.

### /contact
- Judul tab: "Talk to us - SyncHarbor 68". H1: "Talk to us."
- Copy: "Sales, support, security, or press — reach the right team below, or send a note and we will route it."
- Tautan: "Sales— pricing, migrations, and enterprise terms Email →", "Support— questions about a workspace you run Open →", "Security— reports, reviews, and disclosure View →".
- Form (tidak diisi): "Full name", "Work email", "Title [optional]", "Company name [optional]", "Employees [optional]", "Tell us about your use case.", tombol "Submit". Placeholder: "John Doe", "hello@syncharbor68.example", "Software Engineer", "Acme Inc.", "I'd like to get in touch about...".
- Bawah: "Procurement-ready, today." dengan SOC 2 Type II, ISO 27001, GDPR, HIPAA BAA, regional residency.

### /careers → /company#careers (HALAMAN SAMA dengan /about)
- Redirect ke https://syncharbor68.example Judul tab: "SyncHarbor 68's Mission - SyncHarbor 68". H1: "SyncHarbor 68's Mission" (halaman company yang sama dengan /about).
- Isi yang ditampilkan sama: mission copy, tombol "Explore Careers" dan "Perks & Benefits", "Our values", "Built for how we actually work."
- TIDAK ada lowongan, judul peran, lokasi, atau form lamaran yang terlihat di page content tab ini.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky saat scroll | Scroll | Header tetap terlihat di atas di setiap screenshot scroll | header position:sticky top-0 (terverifikasi di HTML mentah) | Terverifikasi |
| 2 | Testimonial CLARAS.AI pinned (tetap di tengah saat konten bergerak) | Scroll | Kutipan CLARAS.AI tetap di tengah sementara konten sekitarnya bergerak; section testimonial tinggi dan terasa pinned | scroll-linked (animation-timeline:scroll), 1ms ease-in-out — tanpa durasi waktu | Terverifikasi |
| 3 | Atribusi testimonial berubah (jelas lalu blur/samar) | Scroll | Atribusi berubah antar screenshot dari jelas "—CLARAS.AI" menjadi blur/samar, dengan tautan "Read case study" muncul di tampilan berikutnya | scroll-linked (animation-timeline:scroll), 1ms ease-in-out — tanpa durasi waktu | Terverifikasi |
| 4 | Mock-up hero / tabel dataset / estimator termuat tanpa loading state | Load | Mock-up query hero, tabel dataset, dan estimator pricing sudah ter-render saat masuk tampilan; tidak ada loading state yang terlihat | 0 elemen loader di HTML mentah; tw-shimmer 2 detik linear infinite hanya definisi di CSS (tidak dipakai di HTML mentah) | Terverifikasi |
| 5 | Loader / spinner | Load | Tidak ada loader, spinner, atau fade yang terukur | 0 'loader' di HTML mentah dan CSS | TIDAK ada |
| 6 | Cookie dialog / banner | Load | Tidak ada cookie banner, dialog, atau pop-up yang muncul | 0 'cookie' di HTML mentah dan CSS | TIDAK ada |
| 7 | Announcement bar | Load | Tidak ada announcement bar di atas header | tidak ada elemen announcement bar di HTML mentah | TIDAK ada |
| 8 | Video hero | Load | Tidak ada video atau kontrol play yang terlihat di hero; hero berupa mock-up antarmuka produk | 0 <video> di HTML mentah | TIDAK ada |
| 9 | Pop-up / dialog | Load | Tidak ada pop-up atau dialog yang muncul di halaman mana pun | 0 elemen <dialog>/modal di HTML mentah | TIDAK ada |
| 10 | Jawaban FAQ pricing | Klik | Semua item FAQ pricing tertutup (collapsed) dan tidak dibuka — jawabannya tidak terverifikasi | accordion-down/up 0,2 detik ease-out | BELUM terverifikasi |
| 11 | Wording baris perbandingan estimator ("95%") | Load | Wording baris perbandingan pendek di bawah "$25" / "1.0 TB/mo" (mengandung angka "95%") hanya sebagian terbaca antara screenshot dan ekstraksi teks — tidak dikutip | Tidak ditiming | BELUM terverifikasi |
| 12 | Playground query dijalankan | Klik | Tidak ada query playground yang dijalankan — perilaku playground tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 3 gerakan. Tidak ada: 5 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Header sticky; dropdown "Platform", "Solutions", "Use cases", "Resources" tidak dibuka.
- Testimonial CLARAS.AI pinned; atribusi berubah antar screenshot.
- Form kontak tidak diisi/dikirim; FAQ pricing tidak dibuka; playground tidak dijalankan.
- TIDAK ada loader, cookie dialog, pop-up, video, atau announcement bar.

## §9. ALUR

- Tidak ada alur yang terverifikasi (semua tautan dan tombol tidak diklik).

## §10. RESPONSIF

- Hanya desktop 1919 × 998 yang diobservasi. Tablet/mobile BELUM terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada alamat, email, telepon, atau copyright di footer.
- Tidak ada lowongan di /careers (halaman company yang sama dengan /about).
- Tidak ada alamat email langsung di /contact (tautan Sales hanya menampilkan "Email →").
- Tidak ada loader, cookie dialog, pop-up, video hero, atau announcement bar.

## §12. YANG BELUM PASTI

- Copy terpotong: beberapa paragraf terpotong di page view (berakhir "th…" / "…"), termasuk bagian "Championing people", "Team sprints", "Parental leave", "Zen fridays" di /about, dan banyak kutipan blog. Wording di luar yang dikutip di atas tidak dilengkapi.
- Gambar yang belum termuat / tidak terverifikasi: browser melaporkan 0 decoded HTML images di sebagian besar tampilan homepage, pricing, about, contact, dan careers, jadi tidak dapat diverifikasi apakah strip logo, mock-up produk, dan diagram adalah HTML image, SVG, atau CSS; penampilan visualnya dideskripsikan, bukan loading file-nya. Tampilan atas blog melaporkan 4 decoded images.
- Semua elemen yang tidak diklik: dropdown, tautan "Learn more" / "Learn More", jawaban FAQ pricing (semua tertutup), slider pricing atau kontrol "Compare to providers", query playground, "Start free", "Talk to sales", "Sign in", tautan footer, posting blog, tautan kontak Sales/Support/Security, "Explore Careers", dan form tidak disubmit. Tujuan dan jawaban FAQ tetap tidak terverifikasi.
- Heading/statistik yang tidak pasti: wording baris perbandingan pendek di bawah "$25" / "1.0 TB/mo" (mengandung angka "95%") hanya sebagian terbaca dan tidak dikutip; multiplier "137.2x" dst. dikutip apa adanya. Volume tabel dataset dan angka agent/invoice di dalam mock-up produk hanya terlihat kecil di screenshot dan, kecuali yang dikutip, tidak diverifikasi verbatim.
- Footer: tidak ada alamat, email, telepon, atau copyright yang terlihat; tidak dapat dipastikan apakah ada di tempat lain — hanya tidak terlihat di footer homepage sampai bawah halaman.
- Careers: tidak ada lowongan yang terlihat di /company#careers; apakah ada section lowongan terpisah di bawah konten yang terdaftar untuk halaman itu tidak terverifikasi karena tab itu tidak di-scroll.
- Contact: tidak ada alamat email langsung yang ditampilkan; alamat di balik tautan Sales tidak terverifikasi karena tautan tidak diklik.
- Tidak ada video, loader, cookie consent, atau pop-up yang terlihat, jadi ketiadaannya di luar sesi ini, dan durasi animasi apa pun, tidak dapat diverifikasi.
