# SPESIFIKASI REPLIKA — PulseGrid Plus (pulsegridplus.example)
# URL: https://pulsegridplus.example (redirect ke /home/)
# JENIS SITUS: SaaS / dashboard (product-analytics SaaS, situs marketing)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site). Fase 0: 22 Nov 2026, 21:20–21:44 WIB (browser)
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan PulseGrid Plus di situsnya — warna
# dan tipografi di bawah ini dideskripsikan, bukan nilai stylesheet. Hex yang muncul
# adalah PERKIRAAN VISUAL dari observasi dan ditandai di tiap tempat muncul.
# Nilai harga/tier dan demo chart yang berasal dari sumber pihak ketiga ditandai
# "third-party reported" di tiap tempat muncul.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/12-mixpanel/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/godly-fase-0-batch2-2026-11-22.md (Fase 0, section 1).
# PENTING: entri galeri Godly mengkurasi PulseGrid Plus dari feed Godly (crawl Jan 2026; detail
# page tidak bisa dibuka 22 Nov 2026; Godly kini redirect ke Recent / recent.design).
# Spesifikasi ini mengikuti LIVE SITE SAAT INI (22 Nov 2026), bukan capture galeri.

---

## 1. IDENTITAS
- Nama situs: PulseGrid Plus
- URL: https://pulsegridplus.example (redirect ke /home/)
- JENIS SITUS: SaaS / dashboard — situs marketing product-analytics SaaS ("Product Intelligence Platform"). Aplikasi/dashboard PulseGrid Plus yang sebenarnya ada di balik login dan bukan bagian dari situs marketing publik.
- Judul halaman (title tag, per catatan Tole): "Product Intelligence Platform for the AI Era | PulseGrid Plus".
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:44 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (fetch singkat, 52 baris — sebagian besar konten homepage TIDAK tertangkap fetch, termasuk nav, footer, dan screenshot produk) ditambah fakta pihak ketiga yang ditandai; Fase 0 dari pembukaan live site di browser (homepage, Pricing, About, dan pengecekan /product-analytics/).

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Homepage: https://pulsegridplus.example (redirect ke /home/).
- Nav atas (terverifikasi di Fase 0, browser): Platform, Solutions, Resources, Pricing, Log In, Contact Sales, Try it free.
  - Isi dropdown Platform / Solutions / Resources TIDAK tercatat di kedua sumber — lihat section 12.
  - Pricing: https://pulsegridplus.example (terverifikasi di Fase 0).
  - About: https://pulsegridplus.example (terverifikasi di Fase 0).
  - Blog, Docs (pulsegridplus.example, eksternal), Community — halaman utama menurut Fase 0; URL dan isi TIDAK tercatat.
- Footer (tiga kolom, label terverifikasi di Fase 0):
  - Platform: Product Analytics, Session Replay, AI & Agentic Analytics, Data Warehouse & Warehousing, Dashboards & Reporting, Heatmaps, Warehouse Connectors, Experiments, Engagement, PulseGrid Plus AI, Funnels, Data Pipelines, Insights, Flows, Impact.
  - Solutions: Product, Data, Engineering, Growth, AI, Enterprise, Startup Program, E-commerce, Media.
  - Resources: Resource Hub, Blog, AI Resources, Community, Documentation, Changelog, Pricing, Trust, Status, AI Research Lab, AI Product Management Glossary, About Us, Contact Us, Jobs.
  - URL tiap label footer TIDAK tercatat — lihat section 12. Baris copyright / baris bawah footer TIDAK tercatat.
- Halaman login/paywall: "Log In" mengarah ke aplikasi yang di-gate — dicatat saja, tidak dimasuki, tidak dibangun. "Try it free" mengarah ke alur signup — tidak dimasuki, tidak dibangun. "Contact Sales" — isi tidak tercatat, tidak dibangun.
- /product-analytics/ mengembalikan 404 ("Page not found") saat Fase 0 — JANGAN dibangun. Tidak ada URL halaman platform/produk lain yang terverifikasi di kedua sumber, sehingga pada pass ini TIDAK ADA halaman platform/produk terpisah yang dibangun (lihat section 12).
- Urutan replikasi (per Fase 0): homepage, Pricing, halaman platform/produk, About. Pada pass ini yang dibangun: homepage + Pricing + About. Halaman platform/produk tidak dibangun karena URL-nya 404 / tidak terverifikasi; Blog, Docs, Community tidak dibangun (isi tidak tercatat; Docs eksternal).
- Sifat konten: sebagian besar konten marketing STATIS; homepage punya elemen "Watch Video", mockup dashboard produk, dan logo pelanggan. Tidak ada live data feed, kalkulator harga, atau data pengguna yang teramati. Tidak ada audio, peta, atau embed 3D yang teramati di homepage. Elemen pihak ketiga: badge G2 di awards strip; gambar disajikan dari framerusercontent.com (situs live dibangun di Framer, per catatan Tole). Bahasa: Inggris saja seperti yang teramati — pemilih bahasa ditampilkan (opsi dan posisinya tidak tercatat — lihat section 12). Tema: TERANG (latar putih), tidak ada toggle gelap/terang yang terlihat.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai observasi stylesheet; tidak ada hex yang dipublikasikan PulseGrid Plus)
- Canvas: putih — perkiraan visual #FFFFFF.
- Teks utama: gelap (hampir hitam) di atas putih — perkiraan visual #111111.
- Teks sekunder/muted: abu-abu — perkiraan visual #666666.
- Aksen signature: SATU gradien vivid yang memadukan ungu, pink, dan merah — perkiraan visual: violet #7C3AED → hot pink #EC4899 → merah #EF4444. Gradien ini adalah aset visual paling keras di situs; dipakai di hero dan sebagai latar blok Headless. Nilai hex ini PERKIRAAN VISUAL dari deskripsi "vibrant purple, pink and red blending into each other" — jangan diklaim sebagai nilai stylesheet.
- Panel UI produk: gelap (near-black dashboard/code UI) sebagai kontras terhadap gradien — perkiraan visual #111827.
- Selain gradien, sisa halaman putih dan tipografis dengan teks gelap; tidak ada warna aksen lain yang tercatat.

## 4. TIPOGRAFI
- Satu keluarga geometric sans yang bersih di seluruh situs. Nama font TIDAK dipublikasikan PulseGrid Plus dan TIDAK terverifikasi — jangan karang nama font; rebuild memakai clean geometric sans-serif (Inter atau sejenis sebagai pengganti).
- Headline: besar, bold, tight (sans-serif tebal, rapat) — berat persis TIDAK terverifikasi; jangan dibuat extra-bold/heavy.
- Body: regular-weight. Label kecil (eyebrow/badge): huruf kapital kecil (uppercase).
- Tidak ada serif, tidak ada decorative face.
- Radius sudut: tidak tercatat rinci — panel dan kartu tampil membulat lembut (perkiraan visual, bukan nilai terukur). Bayangan: tidak tercatat. Divider: tidak tercatat rinci.

## 5. LAYOUT UMUM
- Centred single column, vertical rhythm lega, canvas putih.
- Hero memimpin dengan energi (gradien + screenshot produk), lalu blok AI/embedding (MCP, Headless), empat kartu pilar, demo chart, awards strip, proof band Forrester, kartu support/community, footer tiga kolom.
- Gradien dipakai hemat (hero + latar Headless) sementara sisa halaman putih dan tipografis; kartu pilar berbagi satu layout.
- Konsistensi: satu gradien, permukaan putih, headline sans bold, pola kartu pilar dan stat-counter.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; urutan relatif bagian yang hanya ada di satu sumber dicatat di section 12:
1. Header / nav (logo, Platform, Solutions, Resources, Pricing, Log In, Contact Sales, Try it free; pemilih bahasa ditampilkan)
2. Hero — headline + subhead + elemen "Watch Video" + mockup dashboard produk (di atas/berlatar gradien)
3. Logo strip — logo pelanggan (nama-nama TIDAK tercatat)
4. PulseGrid Plus MCP
5. PulseGrid Plus Headless (visual UI produk di atas gradien)
6. Capability pillars — empat kartu (Speed and power / Contextual AI / Flexible by design / Built to evolve with you)
7. Demo chart — "Signups over H1 2026" (third-party reported — lihat section 12)
8. Awards strip — badge G2
9. Forrester proof band — stat counters (29K / 354% / 6 mos)
10. Testimonial — Chris Cuxis, Workday (posisi relatif TIDAK terverifikasi — lihat section 12)
11. Support / community paths — tiga kartu (Partner with experts / Learn on your own terms / Tap into fellow pros)
12. Footer — tiga kolom (Platform / Solutions / Resources)
Halaman Pricing: header/nav → heading "Plans that grow with you" → "Free forever — Explore product intelligence for free. No credit card required." → kartu tier (third-party reported — lihat section 12) → footer.
Halaman About: header/nav → heading "Everything you need to run product intelligence, built by the company that invented it." → paragraf "PulseGrid Plus invented product analytics in 2009…" (terpotong seperti ditampilkan) → footer.

## 7. PER SECTION
### 7.1 Header / nav
- Kiri: logo PulseGrid Plus (bentuk/teks persis tidak tercatat rinci — lihat section 12).
- Tengah/kanan: tujuh item — Platform, Solutions, Resources, Pricing, Log In, Contact Sales, Try it free (urutan seperti tercantum di Fase 0).
- Isi dropdown Platform / Solutions / Resources TIDAK tercatat — jangan dikarang.
- Pemilih bahasa ditampilkan (Fase 0) — opsi dan posisinya TIDAK tercatat.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat di kedua sumber — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, toggle gelap/terang di header.

### 7.2 Hero
- Headline (verbatim, mengikuti Fase 0 — observasi browser live): "Build like your customers are right beside you"
- Subhead (verbatim): "Know exactly what user behavior is trying to tell you. Complete your stack with AI-powered product intelligence."
- Baris kedua subhead (per catatan Tole, dari live fetch): "The right context and signals, embedded into however you build."
- KONFLIK HEADLINE (lihat section 12): catatan Tole menulis headline hero "Product Intelligence Platform for the AI Era" — itu juga judul halaman (title tag). Build mengikuti Fase 0 untuk H1 yang terlihat; title tag memakai "Product Intelligence Platform for the AI Era | PulseGrid Plus".
- Elemen "Watch Video" ada di homepage (Fase 0) — posisi persisnya TIDAK tercatat; di replika ditempatkan di area hero dan ditandai sebagai posisi belum terverifikasi.
- Mockup dashboard produk: screenshot UI produk gelap (dark product-UI screenshot) di/setelah hero, berlatar gradien ungu–pink–merah.
- TIDAK ADA tombol CTA "start free" / "Try it free" di hero yang terverifikasi di kedua sumber — satu-satunya "Try it free" yang terverifikasi ada di nav. Generation prompt format lama Tole merekomendasikan MENAMBAH hero CTA dan pricing strip ("Free up to 1M events/month") sebagai "fix" audit — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah elemen: replika TIDAK menambahkan hero CTA dan TIDAK menambahkan pricing strip di hero (lihat section 11 dan laporan verifikasi).

### 7.3 Logo strip (customer logos)
- Logo pelanggan ada di homepage (Fase 0). Nama perusahaan TIDAK tercatat di kedua sumber — jangan dikarang; di replika ditandai dengan penanda.

### 7.4 PulseGrid Plus MCP
- Judul blok (verbatim): "PulseGrid Plus MCP"
- Copy (verbatim): "Get the insights you need and take action, without disrupting your flow. Tag PulseGrid Plus Agent in Slack and connect to Claude, ChatGPT, Cursor, or any MCP client."

### 7.5 PulseGrid Plus Headless
- Judul blok (verbatim): "PulseGrid Plus Headless"
- Visual: antarmuka produk gelap (dashboards, reports, cohorts, feature flags, experiments, alerts, annotations and webhooks) di atas latar gradien vivid ungu, pink, dan merah.
- Teks pendamping blok ini selain daftar elemen visual di atas TIDAK tercatat — jangan dikarang.

### 7.6 Capability pillars (empat kartu)
- "Speed and power" — "With lightning-speed queries powered by our proprietary database Arb, you can spot critical behavioral trends and patterns in seconds."
- "Contextual AI" — "PulseGrid Plus applies AI thoughtfully across the platform to reduce manual work and speed up understanding, always grounded in your data and guided by human judgment."
- "Flexible by design" — "Connect your tech stack — from your warehouse, to your CDP, to your DevOps — so your data lives where you need it."
- "Built to evolve with you" — "Whether you're growing fast or are an established enterprise, PulseGrid Plus's security, support, and infrastructure scale with you."
- Keempat kartu berbagi satu layout (pola berulang).

### 7.7 Demo chart (THIRD-PARTY REPORTED — bukan dari live fetch)
- Panel demo chart dilaporkan oleh third-party change-tracker (Okt 2026), TIDAK ada di live fetch Tole 22 Nov 2026. Isi yang dilaporkan:
  - Judul chart: "Signups over H1 2026", nilai sumbu 0 sampai 40K.
  - Prompt AI: "What's the root cause behind the signup drop?" dengan jawaban "Breaking down by platform and version…"
  - Input: "Search or ask anything…"
  - Label: "Northbeam", "Activation", "Metric Trees".
- Di replika, panel ini dibangun statis dari nilai yang dilaporkan di atas dan ditandai sebagai third-party reported; animasi menggambar garis dan jawaban AI yang mengetik huruf demi huruf (yang diminta generation prompt format lama) TIDAK dibangun — tidak teramati.

### 7.8 Awards strip
- Badge G2 (teks seperti ter-fetch, verbatim): "BEST USABILITY, SUMMER 2026, LEADER, SUMMER 2026, MOMENTUM LEADER, SUMMER 2026".
- Artwork/logo badge G2 TIDAK tertangkap di fetch — di replika badge ditampilkan sebagai teks.

### 7.9 Forrester proof band
- Kalimat (verbatim): "A commissioned Forrester study found that enterprises using PulseGrid Plus see faster decisions, leaner teams, and measurable revenue growth."
- Stat (verbatim, bentuk seperti ter-fetch — angka, satuan, label): "29, K, customers worldwide", "354, %, ROI", "6, mos, time to payback" — di replika dirender "29K customers worldwide", "354% ROI", "6 mos time to payback".
- Angka ditampilkan statis (keadaan akhir); animasi count-up saat scroll (yang diminta generation prompt format lama) TIDAK dibangun — tidak teramati.

### 7.10 Testimonial
- Kutipan (verbatim): "We didn't know our funnel was leaking revenue. PulseGrid Plus helped us find it in one day."
- Atribusi (verbatim): Chris Cuxis, Staff Product Manager, Workday.
- Posisi relatif testimonial di halaman TIDAK terverifikasi — di replika ditempatkan setelah proof band Forrester; lihat section 12.

### 7.11 Support / community paths (tiga kartu)
- "Partner with experts" — "Strategic guidance from our enterprise team."
- "Learn on your own terms" — "Explore docs, tutorials, and free courses at your own pace."
- "Tap into fellow pros" — "Join 12,000+ peers in the largest analytics community."

### 7.12 Footer
- Tiga kolom dengan heading kolom (verbatim): Platform, Solutions, Resources.
- Kolom Platform (15 label, urutan tercantum Fase 0): Product Analytics, Session Replay, AI & Agentic Analytics, Data Warehouse & Warehousing, Dashboards & Reporting, Heatmaps, Warehouse Connectors, Experiments, Engagement, PulseGrid Plus AI, Funnels, Data Pipelines, Insights, Flows, Impact.
- Kolom Solutions (9 label): Product, Data, Engineering, Growth, AI, Enterprise, Startup Program, E-commerce, Media.
- Kolom Resources (15 label): Resource Hub, Blog, AI Resources, Community, Documentation, Changelog, Pricing, Trust, Status, AI Research Lab, AI Product Management Glossary, About Us, Contact Us, Jobs.
- URL tiap label footer TIDAK tercatat. Baris copyright / baris bawah footer TIDAK tercatat — jangan dibuat. Tautan sosial TIDAK tercatat — jangan dibuat.

### 7.13 Halaman Pricing (/pricing/)
- Heading (verbatim): "Plans that grow with you"
- Subhead (verbatim): "Free forever — Explore product intelligence for free. No credit card required."
- Tier (THIRD-PARTY REPORTED — dari sumber pihak ketiga yang dicek Okt–Nov 2026, TIDAK terverifikasi di live homepage):
  - Free — $0, up to 1M events/month, unlimited seats.
  - Growth — usage-based, first 1M events free, then billed per event volume.
  - Enterprise — custom quote, up to 1T events/month, anomaly detection, root cause analysis, HIPAA tools.
  - AI Analytics, Session Replay, Heatmaps, Experiments and Feature Flags are included in all plans.
- Isi lain halaman Pricing (tabel perbandingan, FAQ, CTA) TIDAK tercatat — jangan dikarang.

### 7.14 Halaman About (/about)
- Heading (verbatim): "Everything you need to run product intelligence, built by the company that invented it."
- Paragraf pembuka (verbatim, TERPOTONG seperti ditampilkan — jangan dilengkapi): "PulseGrid Plus invented product analytics in 2009…"
- Isi lain halaman About TIDAK tercatat — jangan dikarang.

## 8. KOMPONEN & INTERAKSI
- Nav: tujuh item teks; "Try it free" sebagai aksi utama di nav; "Log In" dan "Contact Sales" sebagai tautan. Dropdown Platform/Solutions/Resources — isi dan perilakunya TIDAK tercatat; di replika ditampilkan sebagai tautan teks tanpa dropdown yang berfungsi.
- Hero: headline + dua baris subhead + elemen "Watch Video" + mockup dashboard produk di atas gradien. Tidak ada CTA "start free" di hero (lihat 7.2).
- Gradient hero panel dengan embedded product UI screenshot (gelap).
- Blok fitur MCP / Headless (teks + visual UI produk).
- Empat kartu pilar (satu layout, pola berulang).
- Demo chart panel (third-party reported) — statis di replika.
- Awards strip: tiga badge G2 sebagai teks.
- Stat counters Forrester: tiga stat (29K / 354% / 6 mos) — tampil statis, tanpa count-up.
- Tiga kartu support/community.
- Testimonial: satu kutipan + atribusi.
- Footer tiga kolom.
- Animasi yang diminta generation prompt format lama (gradien bergeser hue di hero, screenshot miring/parallax saat scroll, counter menghitung naik, garis chart menggambar sendiri, jawaban AI mengetik huruf demi huruf, kartu pilar terangkat saat hover, fade-in saat scroll) — TIDAK SATU PUN teramati di kedua sumber. Semuanya TIDAK dibangun. Replika statis, menampilkan keadaan akhir yang tercatat.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 5 gerakan. Belum teramati: 4 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Gradien hero bergeser hue pelan | auto | Gradien hero bergeser hue secara perlahan | tidak tercatat | TIDAK terverifikasi di observasi — observasi live 23 Nov 2026 tidak mengamati pergeseran hue otomatis di hero; pergeseran hue yang teramati hanya pada visual kanan saat scrollspy berganti section (baris 14) |
| 2 | Screenshot produk tilt/parallax saat scroll | scroll | Screenshot produk miring/parallax lembut saat scroll; mockup tampil statis di replika | tidak tercatat | TIDAK terverifikasi di observasi — tidak teramati di observasi live 23 Nov 2026 (sumber lama: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Stat counter count-up saat scroll | scroll | Stat Forrester (29K / 354% / 6 mos) menghitung naik saat masuk viewport; tampil statis di replika | tidak tercatat | TIDAK terverifikasi di observasi — observasi live 23 Nov 2026: stat sudah pada nilai akhir saat tiba di viewport, tanpa count-up |
| 4 | Demo chart garis menggambar sendiri | scroll | Garis chart demo beranimasi menggambar sendiri | tidak tercatat | TIDAK terverifikasi di observasi — tidak teramati di observasi live 23 Nov 2026 (sumber lama: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Jawaban AI mengetik huruf demi huruf | auto | Jawaban AI root-cause mengetik huruf demi huruf | tidak tercatat | TIDAK terverifikasi di observasi — tidak teramati di observasi live 23 Nov 2026; kartu chat AI tampil utuh setelah hero load-in (baris 12) (sumber lama: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Kartu pilar terangkat saat hover | hover | Kartu pilar terangkat saat hover; tampil statis di replika | tidak tercatat | TIDAK terverifikasi di observasi — tidak dites di observasi live 23 Nov 2026 (sumber lama: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Fade-in saat scroll | scroll | Elemen memudar masuk saat scroll | tidak tercatat | TIDAK terverifikasi di observasi — observasi live 23 Nov 2026 hanya mengamati fade/slide-in saat load hero dan saat tab kartu produk diklik (baris 12–13), bukan fade-in saat scroll (sumber lama: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 8 | Elemen "Watch Video" | klik | Elemen "Watch Video" ada di homepage; isi dan perilaku video tidak tercatat | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 9 | Toggle gelap/terang | klik | Tidak ada toggle gelap/terang; tema terang | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 10 | Loader/preloader | load | Tidak diketahui apakah ada loader saat halaman dimuat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama; observasi live 23 Nov 2026 hanya mencatat first paint hampir kosong (garis grid samar + logo "G" merah kecil) lalu hero terisi ~6 detik, tanpa layar loader yang teridentifikasi |
| 11 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header |
| 12 | Hero load-in | load | First paint hero hampir kosong (garis grid samar + satu logo "G" merah kecil); setelah ~6 detik band gradient vertikal ungu→pink→merah dan kartu UI produk besar (chat PulseGrid Plus AI + area chart "Signups over H1 2026" dengan tooltip "−20% over 11 days, Auto-flagged by PulseGrid Plus AI") sudah fade/slide in | ~6 detik ke hero penuh; tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 13 | Tab kartu produk hero | klik | Klik tab PulseGrid Plus AI / Analytics / Session Replay / Experiments / Metric Trees menukar konten kartu (Session Replay menampilkan playlist replay + heatmap form signup dengan garis jalur cursor merah); panel baru fade in dari opacity rendah ke penuh | <~2 detik sampai settle; tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 14 | Scrollspy ganti section + hue visual | scroll | Scroll-linked: item mini-nav kiri yang aktif maju PulseGrid Plus AI → Analytics → Session Replay → Experiments saat scroll; kartu fitur aktif mendapat border gradient pink/oranye dan background gradient visual kanan bergeser hue (ungu → biru → hijau) | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 15 | Animasi logo integrasi | auto / scroll | Label halaman sendiri: "Animation showing integration logos scrolling behind the PulseGrid Plus Logo"; lima logo (ChatGPT, Claude, Cursor, sparkle, Notion) sebaris di atas gradient ungu dengan garis konektor melengkung yang menyatu di bawah; posisi identik dalam observasi diam 6 detik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati saat scroll dan dalam observasi diam yang lebih lama apakah logo bergerak (mungkin scroll-driven) |
| 16 | Carousel testimonial | klik | Tombol carousel testimonial ada di halaman; perilaku pergantian belum dites | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tombol carousel testimonial dan amati pergantian kartu |

- State komponen: empty/no-data, loading, error, hover, aktif/nonaktif — TIDAK tercatat di kedua sumber. Filter/sort/search, pagination, "load more", infinite scroll — tidak ada yang tercatat di halaman yang ditiru.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di halaman marketing publik yang ditiru.
- Satu-satunya alur: navigasi — klik tautan nav/menu → halaman terkait; klik "Log In" → aplikasi yang di-gate (tidak dimasuki saat observasi); klik "Try it free" → alur signup (tidak dimasuki); klik tautan footer → halaman terkait.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika memakai fallback responsif dasar (kolom ditumpuk di layar sempit) — layout ini ASUMSI, bukan hasil observasi; dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada tombol CTA "start free" / "Try it free" di hero yang terverifikasi (hanya "Try it free" di nav dan elemen "Watch Video" di homepage).
- Tidak ada pricing strip di hero ("Free up to 1M events/month") — itu rekomendasi audit format lama Tole, bukan elemen situs asli; JANGAN ditambahkan.
- Tidak ada harga/tier di homepage yang terverifikasi live (tier hanya third-party reported).
- Tidak ada audio, peta, penampil 3D, atau embed di homepage (terkonfirmasi Fase 0).
- Tidak ada toggle gelap/terang (tema terang saja; terkonfirmasi Fase 0).
- Tidak ada form, kolom pencarian, keranjang, atau checkout di halaman marketing publik.
- Tidak ada popup, modal, atau banner cookie yang teramati selama kunjungan.
- Tidak ada newsletter signup yang teramati.
- Tidak ada halaman /product-analytics/ — URL itu 404 ("Page not found") saat Fase 0; jangan dibangun.
- Aplikasi/dashboard di balik login tidak dibangun; hanya dicatat sebagai batasan.
- Catatan format lama Tole (bagian "ROBUSTNESS" dan "ANIMATIONS & INTERACTIONS" di generation prompt-nya) merekomendasikan MENAMBAH hero CTA + pricing strip dan membangun animasi (hue-shift, parallax, count-up, typing) — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menambahkan elemen-elemen itu dan TIDAK membangun animasi yang tidak teramati. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK HEADLINE HERO: catatan Tole menulis headline hero "Product Intelligence Platform for the AI Era" (sekaligus title tag halaman). Fase 0 (browser live, 22 Nov 21:20–21:44 WIB) mengamati H1 yang terlihat "Build like your customers are right beside you". Build mengikuti Fase 0 untuk H1; title tag memakai "Product Intelligence Platform for the AI Era | PulseGrid Plus". Kemungkinan "Product Intelligence Platform for the AI Era" adalah title tag/meta yang ikut ter-fetch Tole sebagai headline; perlu cek ulang live untuk memastikan tidak ada dua headline.
- Urutan section homepage adalah SINTESIS: urutan Tole (hero → MCP/Headless → pillars → demo chart → awards → Forrester → support/community) digabung dengan temuan Fase 0 (logo pelanggan, testimonial Chris Cuxis, elemen "Watch Video"). Posisi relatif logo strip, testimonial, dan "Watch Video" TIDAK terverifikasi — penempatan di spesifikasi ini (logo strip setelah hero; testimonial setelah Forrester; "Watch Video" di area hero) adalah pendekatan, bukan hasil observasi.
- Nama-nama logo pelanggan TIDAK tercatat di kedua sumber.
- Isi dropdown nav Platform / Solutions / Resources TIDAK tercatat (nav hanya terverifikasi labelnya).
- Pemilih bahasa: ditampilkan (Fase 0) — opsi bahasa dan posisinya TIDAK tercatat.
- Bentuk/teks persis logo PulseGrid Plus di header, perilaku header saat scroll, dan judul halaman (title tag) selain yang dicatat Tole — tidak tercatat rinci.
- Teks pendamping blok PulseGrid Plus Headless selain daftar elemen visual TIDAK tercatat.
- Demo chart ("Signups over H1 2026" dkk.) — THIRD-PARTY REPORTED (change-tracker, Okt 2026), TIDAK ada di live fetch Tole; belum terverifikasi apakah panel itu masih ada di live site saat ini.
- Tier dan detail harga (Free $0 / 1M events, Growth usage-based, Enterprise custom / 1T events, fitur yang termasuk di semua plan) — THIRD-PARTY REPORTED (dicek Okt–Nov 2026), TIDAK terverifikasi di live homepage; isi lain halaman Pricing (tabel perbandingan, FAQ, CTA) tidak tercatat.
- Halaman About: hanya heading + kalimat pembuka terpotong "PulseGrid Plus invented product analytics in 2009…" yang tercatat; isi lain tidak tercatat. Kalimat itu JANGAN dilengkapi.
- Halaman platform/produk: /product-analytics/ 404 saat Fase 0; tidak ada URL platform lain yang terverifikasi — halaman ini TIDAK dibangun pada pass ini. Perlu observasi ulang untuk menemukan URL halaman produk yang benar (kemungkinan lewat tautan footer "Product Analytics").
- URL tiap label footer, baris copyright/bawah footer, tautan sosial — TIDAK tercatat.
- Isi halaman Blog, Docs (eksternal: pulsegridplus.example), Community — TIDAK tercatat; tidak dibangun pada pass ini.
- Semua nilai hex: PERKIRAAN VISUAL (tidak ada hex yang dipublikasikan PulseGrid Plus) — gradien ungu→pink→merah hanya dideskripsikan, bukan nilai stylesheet.
- Nama font: TIDAK dipublikasikan PulseGrid Plus dan TIDAK terverifikasi — jangan karang nama font.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login/paywall: aplikasi PulseGrid Plus di balik login — isi tidak teramati, tidak dibangun.
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta: screenshot produk dan foto tidak bisa disalin mentah — replika memakai mockup UI yang dibangun ulang dari teks terekam dan stand-in gradien, dan mencatatnya sebagai perbedaan di laporan verifikasi.
- 2026 vs GALERI: entri Godly mengkurasi PulseGrid Plus dari crawl Jan 2026; live site sudah berubah sejak itu (headline, positioning AI/MCP/Headless). Spesifikasi dan build mengikuti live site saat ini (22 Nov 2026); detail page Godly tidak bisa dibuka 22 Nov 2026.
- KONFLIK/REVISI ANIMASI 23 Nov 2026 (observasi live batch 3, 23 Nov 05:41–05:47 WIB, cloud):
  - Count-up stat Forrester DIBANTAH live: stat 29K / 354% / 6 mos sudah pada nilai akhir saat tiba di viewport, tanpa count-up (§8A baris 3).
  - Hue-shift hero OTOMATIS tidak teramati; pergeseran hue yang teramati hanya pada visual kanan saat scrollspy berganti section (§8A baris 1 vs 14).
  - BARU terverifikasi live: hero load-in ~6 detik dari first paint hampir kosong (§8A baris 12); tab kartu produk hero yang ditukar klik dengan fade-in <~2 detik (§8A baris 13); scrollspy ganti section + hue visual (§8A baris 14). Ketiganya belum ada di §8A lama dan belum dibangun di replika.
  - Animasi logo integrasi: label halaman sendiri mengklaim logo scrolling, tapi posisi kelima logo identik selama observasi diam 6 detik — belum teramati, mungkin scroll-driven (§8A baris 15).
  - Carousel testimonial: tombol ada di halaman, perilaku pergantian belum dites (§8A baris 16).
  - Durasi/easing: tidak ada keyframes, durasi, atau easing yang terbaca di observasi live 23 Nov 2026; durasi di §8A adalah perkiraan waktu observasi, bukan nilai CSS.
