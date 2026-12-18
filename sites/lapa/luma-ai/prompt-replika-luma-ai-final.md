# PROMPT FINAL — REPLIKA 1:1 LatticeCore Digital (latticecoredigital.example)
# URL: https://latticecoredigital.example
# JENIS SITUS: SaaS / dashboard landing page (agen AI untuk pekerjaan kreatif — video/gambar/audio)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch) | Fase 0: 22 Nov 2026, 21:20–21:30 WIB (browser)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet LatticeCore Digital.
# Tidak ada nama font yang dipublikasikan LatticeCore Digital atau galeri Lapa Ninja.
# Spesifikasi lengkap: replika-luma-ai-spesifikasi.md. Laporan perbedaan:
# replika-luma-ai-laporan-beda.md. Replika hasil build:
# luma-ai/index.html (+ pricing.html, news.html).
# Entri galeri Lapa Ninja mengkurasi situs per Maret 2025; replika ini mengikuti
# LIVE SITE SAAT INI (22 Nov 2026), bukan capture galeri 2025.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
LatticeCore Digital (https://latticecoredigital.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks,
angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "LatticeCore Digital is your creative partner" tetap begitu.
  "Ten directions before the morning standup. Fifty variants by end of day." tetap begitu.
  "Our Mission is to build unified general intelligence that can generate, understand, and operate in t…"
  tetap TERPOTONG seperti tercatat di Fase 0 — JANGAN dilengkapi (konflik dengan catatan Tole
  yang mencatat kalimat lengkap "...operate in the physical world" dicatat di §12; build mengikuti Fase 0).
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Truncation "…operate in t…" dipertahankan apa adanya.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "Plus $30/month" jangan jadi "$30.00". "Nov 22, 2026"
  jangan jadi "22 November 2026". "10,000 credits" jangan jadi "10000 credits".
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah tombol CTA di hero
  ("Start creating"/"Get started") — situs asli TIDAK punya tombol CTA di hero (hanya kotak
  prompt interaktif), meskipun audit format lama merekomendasikannya. JANGAN tambah tombol
  close/dismiss pada banner. JANGAN tambah headline pada keempat kartu Recent News.
  JANGAN tambah ratusan entri News — hanya SATU artikel yang tercatat verbatim.
  JANGAN tambah baris tabel biaya kredit, harga yearly, field form subscribe, atau detail
  paket Team — semuanya TIDAK tercatat.
- JANGAN UBAH MODEL INTERAKSI. Kotak prompt hero aslinya kotak interaktif dengan chip saran —
  jangan dibuat form pengiriman. Toggle Monthly/Yearly aslinya mengganti tampilan harga —
  jangan dibuat kalkulator. Filter News aslinya menyaring daftar artikel — jangan dibuat
  pagination/infinite scroll. Marquee logo aslinya deretan logo — jangan dibuat carousel yang diklik.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page; homepage + Pricing + News
  tetap begitu; jangan jadikan satu halaman panjang, jangan tambah halaman Product/API/
  Enterprise/MCP/Join Us/halaman footer yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Baris misi yang terpotong tetap di posisinya, bukan dipindah ke footer.
  "Contact us" tetap pada kartu Enterprise, bukan di header.
- JANGAN UBAH BERAT FONT. Headline aslinya sedang (medium) — jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada teks scramble/glitch yang tercatat — jangan tambah.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Gambar produk sinematik berhak cipta — pakai stand-in
  gradien yang paling mirip, catat itu sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
  Jangan tambah crossfade hero, hover lift kartu, badge pulse, atau animasi scroll fade/rise —
  tidak satu pun terverifikasi di observasi (itu instruksi generation prompt format lama Tole).
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
LatticeCore Digital — https://latticecoredigital.example — SaaS / dashboard landing page (agen AI untuk pekerjaan
kreatif: video/gambar/audio). Aplikasi LatticeCore Digital ada di balik Sign In, bukan bagian dari landing publik.
Observasi: Fase 1 (Tole) 22 Nov 2026 (text/DOM fetch, 85 baris, 12 gambar) + Fase 0
22 Nov 2026, 21:20–21:30 WIB (browser).

## 2. PETA SITUS
Multi-page. Homepage https://latticecoredigital.example Halaman utama (per Fase 0): Home (/), Product,
Pricing (/pricing), API, Enterprise, MCP, News (/news), Join Us, plus halaman footer
(Ray, UNI-1, Case Studies, Learning Center, Creative Partner Program, Education Program,
Media kit, Terms, Privacy, Cookie Policy, Subprocessors). Sign In ada (tidak dimasuki).
Pada pass ini yang dibangun: Home, Pricing, News. Halaman lain TIDAK dibangun (isi tidak tercatat).
Konten STATIS + gambar produk; hero mencakup kotak prompt interaktif. Tidak ada video/audio/
peta/3D di homepage — DIKOREKSI observasi 23 Nov 2026: video hero ADA (start tertunda ~10 detik);
lihat §12. Bahasa Inggris saja (satu item News: antarmuka Arab native untuk pengguna
Saudi/berbahasa Arab). Hero GELAP, body TERANG — tanpa toggle gelap/terang.

## 3. PALET WARNA (semua hex = PERKIRAAN VISUAL)
Hero gelap near-black #0b0b0c dengan teks putih #ffffff; body putih #ffffff dengan teks
near-black #111111; teks sekunder abu #5f6368; garis pemisah abu terang #e5e5e5;
permukaan kartu #fafafa. Tidak ada warna aksen saturasi yang teridentifikasi — warna muncul
hampir hanya di dalam gambar produk sinematik.

## 4. TIPOGRAFI
Sans geometris bersih di seluruh situs; NAMA FONT TIDAK DIPUBLIKASIKAN — pakai tumpukan
sans sistem, jangan karang nama font. Headline pendek, deklaratif, sentence-case; body polos
dan langsung; nama produk (RAY3.2, UNI-1) sebagai label. Berat sedang (medium 500–600)
untuk headline, regular (400) untuk body — JANGAN extra-bold.

## 5. LAYOUT UMUM
Centred single column; hero gelap full-bleed di atas, body terang di bawahnya. Kartu model
tiga kolom, kartu komunitas dua kolom, grid berita empat gambar. Satu gaya headline, satu
gaya body, satu pola kartu; badge "new" dipakai sekali (RAY3.2).

## 6. URUTAN SECTION (homepage, atas ke bawah)
Banner → Header/nav → Hero (gelap: H1 + subhead + kotak prompt + visual) → Mission line
(TERPOTONG) → Social proof + marquee logo klien → "Where ideas become the work" →
Agents block ("LatticeCore Digital") → Research → Model cards → Recent News → Team & Community →
Footer (tiga kolom TANPA heading).
Pricing: header → H1 "Plans & Pricing" + subhead → toggle Monthly/Yearly → Individual
(Plus/Pro/Ultra) → Business (Team/Enterprise) → tabel biaya kredit (penanda) → footer.
News: header → H1 "News" + intro → filter + pencarian → daftar artikel (1 verbatim +
penanda) → form "Subscribe to Press Updates" (penanda) + Media Inquiries → footer.

## 7. PER SECTION (teks verbatim)
### Banner
"It's here! LatticeCore Digital is now in Claude and ChatGPT →" (tautan; tujuan tidak diikuti; TANPA tombol close).

### Header
Kiri: wordmark "LatticeCore Digital". Nav: Product, Pricing, API, Enterprise, MCP, News, Join Us.
Kanan: "Sign In". TIDAK ADA tombol CTA "Start creating"/"Get started" yang tercatat.

### Hero (gelap)
H1: "LatticeCore Digital is your creative partner". Subhead: "You have the idea. LatticeCore Digital helps make it real."
Kotak prompt: "What's due this week?" + chip saran "Product Hero Shots", "Paid Social Variants",
"Cut a Teaser". Visual sinematik besar (stand-in gradien). TIDAK ADA tombol CTA di hero.

### Mission line (TERPOTONG — jangan lengkapi)
"Our Mission is to build unified general intelligence that can generate, understand, and operate in t…"

### Social proof + marquee
"The fastest creative teams in the world make here." Marquee: Serviceplan, Dentsu, Humain,
Aperture, Publicis Groupe, Boundless, Mazda, Uncharted.

### "Where ideas become the work"
"Work that's right for your brand, your audience, and this exact moment. LatticeCore Digital is built to get you there, and to get there fast."

### Agents block
Heading: "LatticeCore Digital". Copy: "Agents research, generate, and refine across video, image, audio, and text, and your brand holds steady through all of it. Ten directions before the morning standup. Fifty variants by end of day. The client meeting opens with the work."

### Research
Heading: "Research". Copy: "Speed like this doesn't come from a wrapper. We build the models underneath LatticeCore Digital, and frontier research ships straight into the hands of working creatives."

### Model cards
- "The Open Physical AI Lab" — "An open science effort to solve generalization in physical AI, built in the open for the benefit of all humanity."
- "RAY3.2" + badge "new" — "Direct video the way you would direct a shoot. Ray 3.2 puts every frame under your control, holds continuity across every cut, and finishes in cinematic quality."
- "UNI-1" — "Uni-1 is brand intelligence at the model level. It understands your brand as deeply as it generates for it, carrying style references, character references, and visual grounding into every asset."

### Recent News (homepage)
Judul: "Recent News". Sub-copy: "Model releases, partnerships, and what creative teams are making with LatticeCore Digital."
Grid empat gambar. JUDUL ARTIKEL TIDAK TERCATAT — keempat kartu TANPA headline (penanda).

### Team & Community
Line: "Everything we can imagine should be real."
- "Careers" — "We're a lean, high-achieving team in Palo Alto building the future of creative intelligence. If you share our vision of AI that transcends current boundaries to enable extraordinary human expression, we'd love to talk."
- "Learning Center" — "Explore what you can create with LatticeCore Digital. Discover workflows, best practices, and new ways to bring ideas to life with an intelligent multimodal Agent by your side."

### Pricing (/pricing)
H1: "Plans & Pricing". Subhead: "Save up to 20% with yearly". Toggle: Monthly / Yearly
(harga yearly TIDAK tercatat — saat Yearly aktif tampilkan penanda, bukan angka karangan).
- Individual: "Plus" — "$30/month" — "10,000 credits"; "Pro" — "$90/month" — "40,000 credits" — "4x usage with the LatticeCore Digital Agents"; "Ultra" — "$300/month" — "150,000 credits" — "15x usage".
- Business: "Team" (detail TIDAK tercatat — penanda); "Enterprise" — "Contact us".
- Tabel biaya kredit: kategori tercatat "Cost Per Video/Image/Audio Generation" dan "Utilities";
  BARIS TABEL TIDAK TERCATAT — penanda, jangan karang baris.
- Daftar fitur per paket dan tombol CTA kartu TIDAK tercatat — jangan tambah.

### News (/news)
H1: "News". Intro: "Announcements, product launches, guides, and engineering innovations. Stay informed on new features, AI advancements, and industry trends in video and 3D creation."
Filter: All / Company / Product / Engineering / Guides. Kotak: "Search articles…"
SATU artikel verbatim: "AI Christmas Ads: What Coca-Cola's AI Holiday Spots Got Right, and How to Make One" — "Nov 22, 2026" (kategori TIDAK tercatat).
Satu item TANPA judul verbatim: peluncuran antarmuka berbahasa Arab native untuk pengguna Saudi/berbahasa Arab (penanda).
Sisa indeks (ratusan entri) TIDAK TERCATAT — penanda, JANGAN dikarang.
Akhir halaman: form "Subscribe to Press Updates" (field TIDAK tercatat — penanda; tidak dikirim)
dan "Media Inquiries" — "hello@latticecoredigital.example".

### Footer
TIGA kolom TANPA heading (jangan buat heading kolom):
- Kol 1: Product, Pricing, Ray, UNI-1, API, AI Video Generator, AI Video Generator from Image
- Kol 2: About LatticeCore Digital, Enterprise, Join Us, Case Studies, Creative Partner Program, Education Program, Learning Center
- Kol 3: Media kit, Terms of Service, Privacy Policy, Cookie Policy, Subprocessors
Logo LatticeCore Digital + sosial: Instagram, YouTube, X, TikTok, LinkedIn. Baris copyright TIDAK tercatat — jangan dibuat.

## 8. KOMPONEN & INTERAKSI
- Banner: tautan teks + "→"; tanpa tombol close.
- Kotak prompt hero: input "What's due this week?" + 3 chip saran; klik chip mengisi kotak
  (perilaku standar; tidak terverifikasi rinci).
- Marquee logo klien: deretan 8 nama (kecepatan/arahan gerak tidak tercatat).
- Toggle Monthly/Yearly: mengganti tampilan harga; Yearly menampilkan penanda (harga tidak tercatat).
- Filter News + "Search articles…": menyaring daftar artikel tercatat (artikel tercatat tanpa kategori → tampil di "All" saja).
- Form "Subscribe to Press Updates": tidak dikirim saat observasi; field tidak tercatat.
- Model cards: pola statis (nama + badge + paragraf).

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 11 gerakan. Belum teramati: 9 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Video montage latar hero autoplay (fade-in terlambat) | auto | Hero hitam dan statis ~10 detik pertama, lalu video montage latar fade-in: kolase fashion, lalu kaleng madu lavender bertuliskan "BLOSSOM BOTANICAL SPARKLING LAVENDER HONEY", lalu scene fashion dengan bunga jatuh | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 33) |
| 2 | Tidak ada preloader | load | Tidak ada preloader text, logo atau counter yang terlihat; hero termuat seketika ("LatticeCore Digital is your creative partner", "Try for free", kotak prompt "What's due this week?") | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 33) |
| 3 | Nav pinned saat scroll | scroll | Nav tetap pinned di atas (putih di halaman /app) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 33) |
| 4 | Section fade/lazy-load saat scroll | scroll | Section muncul (fade/lazy-load) setelah settle 3–4 detik — kartu pertama muncul sebagai kotak putih kosong, lalu gambarnya termuat; tidak ada section pinned, parallax atau scroll-jacking yang teramati; halaman sangat panjang, satu langkah scroll menempuh jarak besar | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 33) |
| 5 | Toggle pricing "Yearly" berganti | klik | Berganti seketika: pill "Yearly" jadi hitam/putih dan harga menunjukkan "$25", "$75", "$250" per bulan dengan "$300", "$900", "$3,000" ditagih tahunan | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 33) |
| 6 | FAQ "How do I use LatticeCore Digital?" terbuka | klik | Terbuka seketika: "+" menjadi "×" dan jawaban "The free plan is a great place to start…" muncul | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 33) |
| 7 | Dua video section "Deliver all formats. Any destination." tidak main | auto | Kedua video hanya menampilkan kotak abu kosong dengan teks halaman "Video" / "Unable to play media." [disabled] — tidak main | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 33) |
| 8 | Hover "Try for free" | hover | Tidak ada perubahan terlihat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 33 — tidak ada perubahan teramati) |
| 9 | Hover "PRODUCT" | hover | Tidak ada perubahan terlihat dan tidak ada dropdown | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 33 — tidak ada perubahan teramati) |
| 10 | Hover kartu "Infographics" | hover | Tidak ada perubahan terlihat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 33 — tidak ada perubahan teramati) |
| 11 | Klik link "PRODUCT" tidak menavigasi | klik | Klik kedua pada link "PRODUCT" yang terlihat tidak menavigasi dan tidak membuka menu (klik pertama dilaporkan tertutup nav duplikat; halaman kemudian berada di /app setelah scroll, jadi timing navigasi itu tidak pasti) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 33) |
| 12 | Marquee logo klien bergerak | auto | Deretan logo klien (Serviceplan, Dentsu, Humain, Aperture, Publicis Groupe, Boundless, Mazda, Uncharted); logo diduplikasi 3× di halaman, mengisyaratkan marquee | tidak tercatat | BELUM TERAMATI — perlu observasi ulang (gerakan marquee tidak teramati di sesi 23 Nov 2026; Fase 0 mencatat deretan logo klien sebagai marquee) |
| 13 | Crossfade hero antar dua gambar sinematik | auto | Gambar hero berganti perlahan dengan crossfade | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi 23 Nov menunjukkan video montage latar, bukan crossfade gambar) |
| 14 | Fade-and-rise tiap section saat scroll | scroll | Section memudar dan naik saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; yang teramati 23 Nov adalah fade/lazy-load tanpa rise yang tercatat — lihat baris 4) |
| 15 | Hover lift kartu model + badge "new" pulse sekali saat masuk | hover | Kartu terangkat saat hover; badge "new" berdenyut sekali saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 16 | Banner pengumuman bisa ditutup tombol close | klik | Banner ditutup dengan tombol close | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 17 | Gambar grid News scale halus saat hover | hover | Gambar grid berita membesar sangat sedikit saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 18 | Suara/unmute video hero | klik | Suara video hero / tombol unmute | tidak tercatat | BELUM TERAMATI — perlu observasi ulang (tidak dites di sesi 23 Nov 2026) |
| 19 | Destinasi "Try for free" / "Sign in" | klik | Tujuan tautan "Try for free" dan "Sign in" | tidak tercatat | BELUM TERAMATI — perlu observasi ulang (tidak diklik di sesi 23 Nov 2026) |
| 20 | Harga bulanan (Monthly) sebelum toggle diklik | klik | Harga bulanan tiap paket sebelum toggle "Yearly" diklik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang (tidak teramati di sesi 23 Nov 2026; harga $30/$90/$300 tercatat sebagai snapshot 22 Nov 2026) |
- TIDAK ADA accordion, carousel klik, pagination, atau "load more" yang tercatat.
- State empty/loading/error/hover sistematis TIDAK tercatat.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pembelian. Alur hanya navigasi (nav/footer → halaman
terkait; "Sign In" → aplikasi yang di-gate, tidak dimasuki); chip saran → mengisi kotak prompt;
toggle Monthly/Yearly → mengganti tampilan harga; filter/pencarian News → menyaring daftar artikel tercatat.

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari
desktop. URL gambar responsif (sampai 3840w) mengindikasikan responsive image delivery, tetapi
rendering-nya TIDAK terverifikasi. Fallback responsif dasar di replika adalah ASUMSI.

## 11. YANG TIDAK ADA
Tidak ada tombol CTA di hero/header; tidak ada testimonial/quote di homepage; tidak ada video,
audio, peta, penampil 3D, atau embed di homepage — DIKOREKSI observasi 23 Nov 2026: video hero ADA
(start tertunda ~10 detik) dan dua video di section "Deliver all formats. Any destination." ADA tapi
tidak main ("Unable to play media." [disabled]); lihat §12; tidak ada pengalih bahasa; tidak ada toggle
gelap/terang; tidak ada popup, modal, atau banner cookie; tidak ada kolom pencarian di header;
tidak ada keranjang/checkout; tidak ada baris copyright footer yang tercatat; tidak ada heading
kolom footer; tidak ada tombol close banner. Aplikasi di balik Sign In tidak dibangun.
Perbaikan audit format lama Tole (tambah hero CTA, dismiss banner, crossfade hero, hover lift,
badge pulse) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya.

## 12. YANG BELUM PASTI
- KONFLIK BARIS MISI: Fase 0 terpotong ("...operate in t…") vs Tole lengkap ("...operate in the physical world") — build mengikuti Fase 0; perlu cek ulang live.
- KONFLIK NAV: Tole tidak memverifikasi label nav dan generation prompt-nya mengarang nav (Products, Research, News, Careers) + tombol start-creating; Fase 0 mencatat halaman (Product, Pricing, API, Enterprise, MCP, News, Join Us, Sign In) — build mengikuti Fase 0; urutan persis label di header TIDAK tercatat.
- Urutan section homepage adalah SINTESIS (Tole + elemen Fase 0: kotak prompt, marquee); posisi persis marquee dan susunan dalam hero TIDAK terverifikasi rinci.
- Isi tiap gambar hero (12 gambar, still sinematik, Sanity CDN sampai 3840w) TIDAK dideskripsikan satu per satu — stand-in gradien.
- Judul keempat artikel "Recent News" homepage TIDAK tercatat.
- Warna badge "new", ukuran px persis tipografi, perilaku header saat scroll, title tag, loader/preloader — TIDAK tercatat.
- Harga yearly, detail Team, baris tabel biaya kredit, daftar fitur paket, tombol CTA kartu pricing — TIDAK tercatat.
- Indeks News ratusan entri (hanya 1 judul verbatim + 1 item tanpa judul); kategori artikel tercatat TIDAK tercatat; field form "Subscribe to Press Updates" TIDAK tercatat.
- Perilaku klik chip saran dan kecepatan/arahan marquee — TIDAK terverifikasi rinci.
- Isi Product, API, Enterprise, MCP, Join Us, dan semua halaman footer — TIDAK tercatat; tidak dibangun.
- Halaman di balik Sign In: aplikasi LatticeCore Digital — tidak teramati, tidak dibangun.
- Layout tablet/mobile: belum terverifikasi.
- 2025 vs SAAT INI: galeri Lapa Ninja (Mar 2025) menggambarkan "Creative Intelligence" / "multimodal general intelligence"; live site 22 Nov 2026 memakai "AI Agents for Creative Work" / "unified general intelligence" + produk baru (RAY3.2, UNI-1) + pengumuman Claude/ChatGPT. Replika mengikuti live site saat ini.
- Semua hex adalah PERKIRAAN VISUAL; nama font tidak dipublikasikan.
- Foto/gambar berhak cipta: tidak bisa disalin mentah — pakai stand-in, catat sebagai perbedaan.
- Konten dinamis: tidak ada live data yang teramati; harga dan tanggal artikel adalah snapshot 22 Nov 2026.
- REVISI 23 NOV 2026 (observasi live batch 33): video montage latar hero ADA tapi start-nya tertunda — hero hitam ~10 detik pertama sebelum video fade-in (kolase fashion → kaleng madu lavender "BLOSSOM BOTANICAL SPARKLING LAVENDER HONEY" → scene fashion bunga jatuh); ini membantah klaim §2/§11 "tidak ada video di homepage" — video ADA, hanya start-nya terlambat.
- REVISI 23 NOV 2026: dua video di section "Deliver all formats. Any destination." TIDAK MAIN — hanya kotak abu kosong dengan teks "Video" / "Unable to play media." [disabled]; jangan dicatat sebagai "no video".
- REVISI 23 NOV 2026: link "PRODUCT" di nav TIDAK menavigasi saat diklik (klik kedua pada link terlihat tidak menavigasi dan tidak membuka menu; timing navigasi ke /app tidak pasti).
- REVISI 23 NOV 2026: harga Yearly TERAMATI — "$25", "$75", "$250" per bulan, ditagih "$300", "$900", "$3,000" tahunan; ini melengkapi §7.12 yang mencatat harga yearly "TIDAK tercatat" (snapshot 22 Nov 2026). Harga bulanan sebelum toggle TIDAK teramati di sesi ini.
- REVISI 23 NOV 2026: nav TERAMATI pinned saat scroll (putih di /app); section fade/lazy-load setelah settle 3–4 detik; gerakan marquee logo klien TIDAK teramati di sesi ini (logo diduplikasi 3×, mengisyaratkan marquee) — perlu observasi ulang.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section di atas (luma-ai/index.html).
- Halaman Pricing: luma-ai/pricing.html — H1, subhead, toggle, kartu Individual + Business,
  penanda tabel biaya kredit.
- Halaman News: luma-ai/news.html — H1, intro, filter + pencarian, SATU artikel verbatim +
  penanda, form subscribe (penanda) + hello@latticecoredigital.example.
- Halaman Product/API/Enterprise/MCP/Join Us/halaman footer: TIDAK dibangun pada pass ini
  (isi tidak tercatat); tautan ke halaman tersebut memakai href "#" dengan komentar penjelas.
- Halaman Sign In: TIDAK dibangun (aplikasi di-gate).
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto berhak cipta: pakai stand-in gradien, catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo yang "diperbaiki", angka yang berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-luma-ai-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-luma-ai-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-luma-ai-final.md` — file ini.
4. Replika hasil build: `luma-ai/index.html`, `luma-ai/pricing.html`, `luma-ai/news.html`.
