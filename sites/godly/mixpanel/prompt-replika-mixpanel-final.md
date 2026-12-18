# PROMPT FINAL — REPLIKA 1:1 PulseGrid Plus (pulsegridplus.example)
# URL: https://pulsegridplus.example (redirect ke /home/)
# JENIS SITUS: SaaS / dashboard (product-analytics SaaS, situs marketing)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch) | Fase 0: 22 Nov 2026, 21:20–21:44 WIB (browser)
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan PulseGrid Plus — semua hex di
# bawah ini adalah PERKIRAAN VISUAL, dan nama font tidak dikarang. Nilai tier harga
# dan demo chart yang berasal dari sumber pihak ketiga ditandai "third-party reported".
# Spesifikasi lengkap: replika-mixpanel-spesifikasi.md. Laporan perbedaan:
# replika-mixpanel-laporan-beda.md. Replika hasil build:
# PulseGrid Plus/index.html (+ pricing.html, about.html).
# Entri galeri Godly mengkurasi PulseGrid Plus dari crawl Jan 2026; replika ini mengikuti
# LIVE SITE SAAT INI (22 Nov 2026), bukan capture galeri.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
PulseGrid Plus (https://pulsegridplus.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks,
angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Build like your customers are right beside you" tetap begitu.
  "PulseGrid Plus invented product analytics in 2009…" tetap terpotong seperti tercatat —
  jangan dilengkapi. "29K customers worldwide" / "354% ROI" / "6 mos time to payback"
  tetap begitu.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Truncation "PulseGrid Plus invented product analytics in 2009…"
  dipertahankan apa adanya.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "29K" jangan jadi "29.000". "12,000+ peers" jangan
  jadi "12.000 peers". "Summer 2026" jangan diubah.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah tombol CTA "start free"
  di hero dan JANGAN tambah pricing strip "Free up to 1M events/month" di hero —
  situs asli TIDAK punya keduanya di hero (hanya "Try it free" di nav dan elemen
  "Watch Video" di homepage), meskipun audit format lama merekomendasikannya.
  JANGAN bangun halaman /product-analytics/ — URL itu 404 ("Page not found") di live site.
- JANGAN UBAH MODEL INTERAKSI. Stat Forrester aslinya tampil sebagai nilai akhir —
  jangan dibuat count-up. Demo chart aslinya tampil sebagai panel statis dengan teks
  akhir — jangan dibuat animasi garis menggambar sendiri atau jawaban AI mengetik
  huruf demi huruf. Gradien hero aslinya statis — jangan dibuat bergeser hue.
  Mockup produk aslinya statis — jangan dibuat parallax/tilt saat scroll.
  Kartu pilar aslinya statis — jangan dibuat terangkat saat hover.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page; homepage + Pricing +
  About tetap begitu; jangan jadikan satu halaman panjang, jangan tambah halaman
  platform/produk/Blog/Docs/Community yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Testimonial Chris Cuxis, logo strip, dan "Watch Video" tetap
  pada penempatan yang dicatat di spesifikasi (posisinya belum terverifikasi — lihat §12).
- JANGAN UBAH BERAT FONT. Headline aslinya bold tight sans — jangan dibuat extra-bold/heavy.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada teks scramble/glitch yang teramati di situs ini.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Screenshot produk berhak cipta — bangun ulang
  mockup UI dari teks terekam; kalau harus memakai pengganti, catat itu sebagai
  perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
PulseGrid Plus — https://pulsegridplus.example (redirect ke /home/) — SaaS / dashboard (product-analytics
SaaS, situs marketing). Aplikasi/dashboard PulseGrid Plus ada di balik login, bukan bagian dari
situs marketing publik. Title tag (per catatan Tole): "Product Intelligence Platform for
the AI Era | PulseGrid Plus". Observasi: Fase 1 (Tole) 22 Nov 2026 (text/DOM fetch, 52 baris —
sebagian besar konten homepage TIDAK tertangkap fetch) + Fase 0 22 Nov 2026, 21:20–21:44 WIB
(browser).

## 2. PETA SITUS
Multi-page. Homepage https://pulsegridplus.example Nav: Platform, Solutions, Resources, Pricing,
Log In, Contact Sales, Try it free. Pricing https://pulsegridplus.example About
https://pulsegridplus.example Blog, Docs (pulsegridplus.example, eksternal), Community — halaman
utama menurut Fase 0; URL dan isi TIDAK tercatat. Footer tiga kolom (Platform 15 label,
Solutions 9 label, Resources 15 label — lihat §7.12 spesifikasi); URL tiap label TIDAK
tercatat. /product-analytics/ 404 ("Page not found") — JANGAN dibangun; tidak ada URL
halaman platform/produk lain yang terverifikasi, sehingga pada pass ini TIDAK ADA halaman
platform/produk yang dibangun. Log In / Try it free mengarah ke aplikasi/alur yang
di-gate — dicatat saja, tidak dibangun. Konten STATIS + elemen "Watch Video", mockup
dashboard produk, logo pelanggan di homepage. Tidak ada video/audio/peta/3D di homepage.
Bahasa Inggris saja; pemilih bahasa ditampilkan (opsi/posisi tidak tercatat). Tema TERANG;
tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai observasi stylesheet)
Canvas putih #FFFFFF (perkiraan visual); teks utama gelap #111111 (perkiraan visual);
teks sekunder abu #666666 (perkiraan visual); panel UI produk gelap #111827 (perkiraan
visual). Aksen signature: SATU gradien vivid ungu → pink → merah — perkiraan visual
#7C3AED → #EC4899 → #EF4444 — dipakai di hero dan sebagai latar blok Headless. Tidak ada
hex yang dipublikasikan PulseGrid Plus; jangan klaim nilai ini sebagai nilai stylesheet.

## 4. TIPOGRAFI
Geometric sans yang bersih di seluruh situs. Nama font TIDAK dipublikasikan PulseGrid Plus dan
TIDAK terverifikasi — jangan karang nama font; pakai clean geometric sans-serif (Inter
atau sejenis sebagai pengganti). Headline besar, bold, tight; body regular; label kecil
uppercase. Tidak ada serif, tidak ada decorative face.

## 5. LAYOUT UMUM
Centred single column, vertical rhythm lega, canvas putih. Hero (gradien + screenshot
produk) → logo strip → MCP → Headless → empat kartu pilar → demo chart → awards strip →
proof band Forrester → testimonial → tiga kartu support/community → footer tiga kolom.
Gradien dipakai hemat (hero + latar Headless); sisa halaman putih dan tipografis.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header/nav → Hero (headline + subhead + "Watch Video" + mockup dashboard produk) →
Logo strip (nama TIDAK tercatat) → PulseGrid Plus MCP → PulseGrid Plus Headless → Capability pillars
(4 kartu) → Demo chart (third-party reported) → Awards strip → Forrester proof band →
Testimonial → Support/community (3 kartu) → Footer (Platform / Solutions / Resources).
(Urutan relatif logo strip, testimonial, dan "Watch Video" adalah sintesis — lihat §12.)
Pricing: header/nav → "Plans that grow with you" → "Free forever — Explore product
intelligence for free. No credit card required." → kartu tier (third-party reported) → footer.
About: header/nav → "Everything you need to run product intelligence, built by the company
that invented it." → "PulseGrid Plus invented product analytics in 2009…" (terpotong) → footer.

## 7. PER SECTION (teks verbatim)
### Header
Kiri: logo PulseGrid Plus. Tengah/kanan: Platform, Solutions, Resources, Pricing, Log In,
Contact Sales, Try it free. Isi dropdown Platform/Solutions/Resources TIDAK tercatat.
Pemilih bahasa ditampilkan (opsi/posisi TIDAK tercatat). Perilaku header saat scroll
TIDAK tercatat.

### Hero
H1 (mengikuti Fase 0 — observasi browser live): "Build like your customers are right
beside you". Subhead: "Know exactly what user behavior is trying to tell you. Complete
your stack with AI-powered product intelligence." Baris kedua: "The right context and
signals, embedded into however you build." Elemen "Watch Video" ada di homepage (posisi
persis TIDAK tercatat; di replika di area hero). Mockup dashboard produk gelap di atas
gradien. TIDAK ADA tombol CTA "start free" / pricing strip di hero.
KONFLIK: catatan Tole menulis headline hero "Product Intelligence Platform for the AI Era"
(sekaligus title tag) — build mengikuti Fase 0 untuk H1; title tag memakai
"Product Intelligence Platform for the AI Era | PulseGrid Plus". Lihat §12.

### Logo strip
Logo pelanggan ada di homepage (Fase 0). Nama perusahaan TIDAK tercatat (penanda).

### PulseGrid Plus MCP
"PulseGrid Plus MCP" — "Get the insights you need and take action, without disrupting your flow.
Tag PulseGrid Plus Agent in Slack and connect to Claude, ChatGPT, Cursor, or any MCP client."

### PulseGrid Plus Headless
"PulseGrid Plus Headless" — visual antarmuka produk gelap (dashboards, reports, cohorts, feature
flags, experiments, alerts, annotations and webhooks) di atas latar gradien vivid ungu,
pink, dan merah. Teks pendamping selain daftar elemen visual TIDAK tercatat.

### Capability pillars
"Speed and power" — "With lightning-speed queries powered by our proprietary database Arb,
you can spot critical behavioral trends and patterns in seconds."
"Contextual AI" — "PulseGrid Plus applies AI thoughtfully across the platform to reduce manual
work and speed up understanding, always grounded in your data and guided by human judgment."
"Flexible by design" — "Connect your tech stack — from your warehouse, to your CDP, to your
DevOps — so your data lives where you need it."
"Built to evolve with you" — "Whether you're growing fast or are an established enterprise,
PulseGrid Plus's security, support, and infrastructure scale with you."

### Demo chart (THIRD-PARTY REPORTED — change-tracker, Okt 2026; tidak ada di live fetch)
Judul: "Signups over H1 2026", sumbu 0–40K. Prompt AI: "What's the root cause behind the
signup drop?" Jawaban: "Breaking down by platform and version…" Input: "Search or ask
anything…" Label: "Northbeam", "Activation", "Metric Trees". Tampilkan statis, teks akhir.

### Awards strip
Badge G2 (teks): "BEST USABILITY, SUMMER 2026, LEADER, SUMMER 2026, MOMENTUM LEADER,
SUMMER 2026". Artwork badge TIDAK tertangkap di fetch — tampilkan sebagai teks.

### Forrester proof band
"A commissioned Forrester study found that enterprises using PulseGrid Plus see faster decisions,
leaner teams, and measurable revenue growth." Stat: "29K customers worldwide", "354% ROI",
"6 mos time to payback" — tampil statis, tanpa count-up.

### Testimonial
"We didn't know our funnel was leaking revenue. PulseGrid Plus helped us find it in one day."
— Chris Cuxis, Staff Product Manager, Workday. (Posisi relatif TIDAK terverifikasi;
di replika setelah proof band Forrester.)

### Support / community paths
"Partner with experts" — "Strategic guidance from our enterprise team."
"Learn on your own terms" — "Explore docs, tutorials, and free courses at your own pace."
"Tap into fellow pros" — "Join 12,000+ peers in the largest analytics community."

### Footer
Tiga kolom. Platform: Product Analytics, Session Replay, AI & Agentic Analytics, Data
Warehouse & Warehousing, Dashboards & Reporting, Heatmaps, Warehouse Connectors,
Experiments, Engagement, PulseGrid Plus AI, Funnels, Data Pipelines, Insights, Flows, Impact.
Solutions: Product, Data, Engineering, Growth, AI, Enterprise, Startup Program,
E-commerce, Media. Resources: Resource Hub, Blog, AI Resources, Community, Documentation,
Changelog, Pricing, Trust, Status, AI Research Lab, AI Product Management Glossary,
About Us, Contact Us, Jobs. URL tiap label TIDAK tercatat. Baris copyright TIDAK
tercatat (jangan dibuat). Tautan sosial TIDAK tercatat (jangan dibuat).

### Pricing (/pricing/)
"Plans that grow with you" — "Free forever — Explore product intelligence for free. No
credit card required." Tier (THIRD-PARTY REPORTED — dicek Okt–Nov 2026, tidak terverifikasi
live): Free — $0, up to 1M events/month, unlimited seats; Growth — usage-based, first 1M
events free, then billed per event volume; Enterprise — custom quote, up to 1T events/month,
anomaly detection, root cause analysis, HIPAA tools. "AI Analytics, Session Replay,
Heatmaps, Experiments and Feature Flags are included in all plans." Isi lain (tabel
perbandingan, FAQ, CTA) TIDAK tercatat.

### About (/about)
"Everything you need to run product intelligence, built by the company that invented it."
— "PulseGrid Plus invented product analytics in 2009…" (TERPOTONG seperti ditampilkan — jangan
dilengkapi). Isi lain TIDAK tercatat.

## 8. KOMPONEN & INTERAKSI
- Nav: tujuh item teks; "Try it free" aksi utama di nav; dropdown Platform/Solutions/
  Resources TIDAK tercatat isinya — tampilkan sebagai tautan teks tanpa dropdown berfungsi.
- Hero: headline + dua baris subhead + "Watch Video" + mockup dashboard produk di atas
  gradien. Tidak ada CTA "start free" di hero.
- Gradient hero panel + embedded product UI screenshot (gelap); blok MCP/Headless;
  empat kartu pilar (satu layout); demo chart panel (statis); awards strip (teks);
  stat counters Forrester (statis); tiga kartu support/community; testimonial; footer
  tiga kolom.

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

- State: empty/loading/error/hover sistematis TIDAK tercatat. Filter/sort/search,
  pagination — tidak tercatat di halaman yang ditiru. Loader — tidak terverifikasi.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi: nav/menu → halaman
terkait; "Log In" → aplikasi yang di-gate; "Try it free" → alur signup (tidak dimasuki).

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari
desktop. Fallback responsif dasar di replika adalah ASUMSI, bukan observasi.

## 11. YANG TIDAK ADA
Tidak ada tombol CTA "start free" di hero; tidak ada pricing strip di hero; tidak ada
harga/tier di homepage yang terverifikasi live; tidak ada audio, peta, penampil 3D, atau
embed di homepage; tidak ada toggle gelap/terang; tidak ada form, kolom pencarian,
keranjang, checkout, popup, modal, banner cookie, newsletter, atau pemutar video/audio
di halaman marketing publik. Tidak ada halaman /product-analytics/ (404). Aplikasi di
balik login tidak dibangun.

## 12. YANG BELUM PASTI
- KONFLIK HEADLINE HERO: Tole ("Product Intelligence Platform for the AI Era") vs Fase 0
  (browser live: "Build like your customers are right beside you") — build mengikuti
  Fase 0 untuk H1; title tag memakai judul Tole. Perlu cek ulang live.
- Urutan relatif logo strip, testimonial, dan "Watch Video" — sintesis, bukan observasi.
- Nama logo pelanggan; isi dropdown nav; opsi/posisi pemilih bahasa; bentuk persis logo;
  perilaku header saat scroll; teks pendamping Headless — TIDAK tercatat.
- Demo chart — THIRD-PARTY REPORTED (Okt 2026), belum terverifikasi masih ada di live site.
- Tier/harga Pricing — THIRD-PARTY REPORTED (Okt–Nov 2026); isi lain Pricing tidak tercatat.
- About: hanya heading + kalimat terpotong yang tercatat; jangan lengkapi kalimatnya.
- Halaman platform/produk: /product-analytics/ 404; URL platform lain tidak terverifikasi —
  tidak dibangun pada pass ini.
- URL label footer, baris copyright, tautan sosial, isi Blog/Docs/Community — TIDAK tercatat.
- Semua hex — PERKIRAAN VISUAL (tidak ada hex yang dipublikasikan PulseGrid Plus). Nama font —
  TIDAK dipublikasikan dan TIDAK terverifikasi.
- Loader — tidak terverifikasi apakah ada. Layout tablet/mobile — belum terverifikasi.
  Aplikasi di balik login — tidak teramati.
- Foto/gambar berhak cipta: tidak bisa disalin mentah — pakai mockup UI dari teks terekam
  dan stand-in, catat sebagai perbedaan.
- Galeri vs SAAT INI: Godly mengkurasi PulseGrid Plus dari crawl Jan 2026; live site berubah
  sejak itu (headline, positioning AI/MCP/Headless); replika mengikuti live site 22 Nov 2026.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section di atas (PulseGrid Plus/index.html).
- Pricing: PulseGrid Plus/pricing.html — heading + subhead verbatim + kartu tier (third-party
  reported, ditandai) + penanda untuk isi yang tidak tercatat.
- About: PulseGrid Plus/about.html — heading + kalimat pembuka yang tetap terpotong + penanda.
- Halaman platform/produk: TIDAK dibangun pada pass ini (/product-analytics/ 404; URL lain
  tidak terverifikasi). Blog, Docs, Community: TIDAK dibangun (isi tidak tercatat).
- Halaman login/signup: TIDAK dibangun (aplikasi di-gate).
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto berhak cipta: pakai mockup UI yang dibangun ulang dari teks terekam dan stand-in
  gradien, catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-mixpanel-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-mixpanel-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-mixpanel-final.md` — file ini.
4. Replika hasil build: `PulseGrid Plus/index.html`, `PulseGrid Plus/pricing.html`,
   `PulseGrid Plus/about.html`.
