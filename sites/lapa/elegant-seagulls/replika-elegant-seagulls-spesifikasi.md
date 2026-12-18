# SPESIFIKASI REPLIKA — Type & Grid Digital (typegriddigital.example)
# URL: https://typegriddigital.example
# JENIS SITUS: Company profile / landing page (agensi digital creative & brand)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live site + galeri Lapa Ninja).
# Fase 0: 22 Nov 2026, 21:20–21:30 WIB (browser)
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# TIDAK ADA nama font dan TIDAK ADA kode hex yang dipublikasikan di sumber mana pun
# (galeri Lapa Ninja, live text fetch, maupun hasil pencarian) — hal ini dinyatakan
# eksplisit oleh catatan Tole dan ditaati di sini: warna dan tipografi hanya dideskripsikan,
# hex hanya perkiraan visual yang ditandai di tiap tempat muncul.
# Sumber: ~/workspace/handoff-tole-98-sites/lapa-ninja/01-elegant-seagulls/prompt.md
# (catatan Fase 1 Tole) dan ~/workspace/replika-website-tole/lapa-fase-0-batch1-2026-11-22.md
# (Fase 0, bagian situs 1).
# PENTING: bila catatan Tole dan Fase 0 berbeda, build mengikuti FASE 0 (observasi browser
# live, paling baru). Semua konflik dicatat di section 12.

---

## 1. IDENTITAS
- Nama situs: Type & Grid Digital
- URL: https://typegriddigital.example
- JENIS SITUS: Company profile / landing page — agensi digital creative & brand ("A digital creative and brand agency where creative meets conversions."). Situs marketing multi-page; bukan toko, bukan blog, bukan dashboard.
- Entri galeri: Lapa Ninja, diterbitkan 2025-03-25 (Lapa Inspiration #13), https://typegriddigital.example
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:30 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text fetch live site (bukan screenshot visual) + halaman galeri Lapa Ninja + hasil pencarian web (hanya untuk nama layanan dan latar perusahaan, bukan warna/tipografi); Fase 0 dari pembukaan homepage dan halaman anak di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. — KONFLIK dengan generation prompt Tole yang menyebut "one single-page site": generation prompt itu format audit lama dan SALAH; Fase 0 memastikan situs ini multi-page. Build multi-page.
- Nav atas (terverifikasi di Fase 0, browser — URUTAN seperti tercantum di Fase 0): Work (/case-studies), About (/about), Services, Results, AI Strategy, Reach Out.
  - URL terverifikasi: Work https://typegriddigital.example About https://typegriddigital.example URL Services, Results, AI Strategy, Reach Out TIDAK tercatat — lihat section 12.
  - Catatan: catatan Fase 1 Tole TIDAK memverifikasi label nav (text fetch tidak mengembalikan label nav) — nav di atas berasal dari Fase 0. Rekonstruksi nav di generation prompt Tole (Work, Services, About, Contact + contact CTA) TIDAK dipakai; build mengikuti Fase 0.
- Halaman case-study (terverifikasi di Fase 0, URL saja — nama tampilan tidak tercatat): /case-studies/birchwood, /case-studies/national-photographic, /case-studies/the-aa, /case-studies/virgin-money.
- Urutan replikasi (per Fase 0): Home, Work/Case Studies, About, Services. Pada pass ini yang dibangun penuh: Home, Work, About, Services. Results, AI Strategy, Reach Out dibangun sebagai kerangka (isi tidak tercatat — lihat section 12); keempat halaman case-study Fase 0 dibangun sebagai kerangka (isi tidak tercatat).
- Halaman login/paywall: tidak ada login/paywall yang terlihat — tidak ada halaman yang di-gate.
- Sifat konten: sebagian besar konten marketing STATIS, dengan showreel (tombol "Play Video") dan gambar case-study. Tidak ada live data feed, kalkulator harga, atau data pengguna yang teramati. Video showreel TIDAK TERPUTAR saat Fase 0 (ditampilkan sebagai penanda — lihat section 7.2). Tidak ada audio, peta, atau embed 3D yang teramati. Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa. Tema: krem terang dengan aksen lime; TIDAK ADA toggle gelap/terang (terkonfirmasi Fase 0).

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
- Latar halaman: krem terang / off-white hangat — perkiraan visual (mis. #F5F0E6). Warna ini diamati di Fase 0 ("tema krem terang"); nilai hex-nya perkiraan, bukan dari stylesheet.
- Teks utama: near-black / hitam pekat — perkiraan visual (mis. #1A1A18).
- Teks sekunder: abu gelap — perkiraan visual (mis. #55534E); nilai persis tidak tercatat.
- Aksen: lime / hijau-kuning terang — perkiraan visual (mis. #C6E86B). Aksen ini diamati di Fase 0 ("aksen lime"); PENEMPATAN PERSIS aksen (tombol mana, tautan mana) TIDAK tercatat — lihat section 12. Di replika aksen dipakai hemat hanya pada dua tombol yang teramati ("Play Video", "See the results") dan ditandai sebagai pendekatan.
- Warna lain: TIDAK ADA palet merek yang dipublikasikan. Situs ini image-led: warna halaman datang dari fotografi case-study besar, bukan dari panel berwarna (per catatan Tole). Jangan mengarang palet tambahan.
- Tidak ada gradien yang tercatat; tidak ada mode gelap.

## 4. TIPOGRAFI
- Satu keluarga sans-serif yang bersih di seluruh situs. TIDAK ADA nama font yang dipublikasikan di sumber mana pun — jangan karang nama font; replika memakai tumpukan sans sistem (system-ui / Helvetica / Arial).
- Headline: sans-serif display BESAR dan BOLD ("Creative that converts") — berat bold seperti teramati di catatan Tole ("large, bold, confident sans-serif display type"). BUKAN extra-bold/heavy.
- Body copy: sans-serif berat regular.
- Service tags di bawah tiap kartu case-study: sans-serif kecil, tenang ("small uppercase-style service tags" per catatan Tole — huruf besar/kecil persis tiap tag mengikuti teks tercatat di section 7.3).
- Tidak ada serif, tidak ada decorative display face yang teramati.
- Radius sudut, bayangan, garis pemisah: tidak tercatat di kedua sumber — lihat section 12. Replika memakai sudut nyaris persegi dan tanpa bayangan berat (pendekatan, bukan observasi).

## 5. LAYOUT UMUM
- Single column terpusat dengan whitespace yang lega; hero hampir kosong (headline + satu baris copy); lalu grid kartu case-study yang image-led; lalu satu band statistik; lalu satu blok CTA penutup; lalu footer sederhana.
- Kartu case-study: gambar besar + nama proyek + 2–3 service tags — satu pola yang dipakai tujuh kali secara identik (per catatan Tole).
- Jumlah kolom grid, lebar maksimum container, dan padding sisi TIDAK tercatat di kedua sumber — lihat section 12. Replika memakai container terpusat dan grid 2 kolom di desktop yang menumpuk 1 kolom di mobile (pendekatan, bukan observasi).
- Konsistensi sangat tinggi: satu pola kartu, satu gaya headline, satu gaya CTA.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; posisi relatif showreel dicatat di section 12:
1. Header / nav (wordmark kiri; Work, About, Services, Results, AI Strategy, Reach Out)
2. Hero — headline + subhead (TANPA tombol CTA yang tercatat)
3. Showreel — panel video + tombol "Play Video" (hanya Fase 0; posisi relatif terhadap hero TIDAK terverifikasi — ditempatkan tepat setelah hero di replika dan ditandai sebagai pendekatan)
4. Featured case studies — heading "Featured case studies" + grid 7 kartu + tautan "View all projects"
5. Proof / results band — angka besar "99%" + satu kalimat
6. Closing CTA — kalimat + satu tombol "See the results"
7. Footer — wordmark + tagline + 4 tautan sosial (tanpa heading kolom, tanpa baris copyright yang tercatat)
Halaman Work (/case-studies):
1. Header / nav
2. Hero halaman — H1 "Work" + intro
3. Daftar case-study (isi daftar — lihat section 7.8)
4. Footer
Halaman About (/about):
1. Header / nav
2. Hero halaman — H1 "About us" + intro
3. Footer (isi lebih lanjut tidak tercatat — lihat section 12)
Halaman Services:
1. Header / nav
2. Daftar layanan — 7 layanan (lihat section 7.9; H1/intro halaman TIDAK tercatat)
3. Footer
Halaman Results, AI Strategy, Reach Out: isi TIDAK tercatat — dibangun sebagai kerangka saja (lihat section 12).
Halaman case-study (/case-studies/birchwood, /national-photographic, /the-aa, /virgin-money): isi TIDAK tercatat — dibangun sebagai kerangka saja (lihat section 12).

## 7. PER SECTION
### 7.1 Header / nav
- Kiri: wordmark teks "Type & Grid Digital". Bentuk logo (apakah ada mark/simbol burung camar) TIDAK tercatat — replika memakai wordmark teks saja; jangan tambah mark camar (itu rekomendasi audit Tole, bukan observasi — lihat section 11).
- Tautan nav (urutan Fase 0): Work, About, Services, Results, AI Strategy, Reach Out.
- TIDAK ADA tombol CTA di nav yang tercatat — generation prompt Tole merekonstruksi "contact CTA" di header, tetapi itu rekonstruksi dari fetch yang tidak menampilkan nav, BUKAN observasi. Replika TIDAK menambahkan tombol CTA di header.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang di header.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.

### 7.2 Hero (homepage)
- Headline H1 (verbatim, dua baris seperti tercatat): "Creative that converts"
- Subhead (verbatim): "A digital creative and brand agency where creative meets conversions."
- TIDAK ADA tombol di hero yang tercatat — tidak ada tombol CTA di bawah subhead.
- Showreel: panel video dengan tombol "Play Video" (teramati di Fase 0). Video TIDAK TERPUTAR saat Fase 0, jadi isi/durasi/sumber video TIDAK terverifikasi. Di replika showreel ditampilkan sebagai panel penanda dengan tombol "Play Video" yang tidak memutar video apa pun (tidak ada URL video yang tercatat); jangan tambah pemutar video yang berfungsi dengan video karangan.
- Deskripsi galeri Lapa Ninja (bukan teks live homepage — dilaporkan galeri, lihat section 12): "A digital creative and brand agency trusted by Audible, Redbull, & other enterprise scale organizations to deliver creative that converts." Kalimat ini TIDAK dibangun sebagai teks homepage karena sumbernya deskripsi galeri, bukan teks live yang terverifikasi.

### 7.3 Featured case studies (homepage)
- Heading (verbatim): "Featured case studies"
- Grid 7 kartu image-led, masing-masing: gambar besar + nama proyek + service tags (verbatim):
  - "Verint" — Branding, Logo Design, UX Design
  - "Clearco" — Brand Evolution, UX Design, UI Design
  - "Lyric" — UI/UX Strategy, Web Design, Webflow Development
  - "Dig Insights" — Creative Direction, Branding, Presentation Decks
  - "Booksy" — Web Design, Webflow Development, UI/UX
  - "Audible Gifting Quiz" — Web Development, 3D Motion, Creative
  - "Lionsgate" — UI/UX Strategy, Design System, Web Design
- Foto tiap kartu: fotografi case-study besar (gambar berhak cipta, tidak bisa disalin mentah — replika memakai stand-in gradien + nama proyek, lihat laporan verifikasi). Isi tiap foto TIDAK dideskripsikan di kedua sumber — jangan karang deskripsi foto spesifik.
- URL tiap kartu TIDAK tercatat — kartu di replika tidak menaut ke halaman detail (tautan "#" dengan komentar penjelas); jangan karang slug dari nama proyek.
- Tautan teks di bawah grid (verbatim): "View all projects" (mengarah ke /case-studies).

### 7.4 Proof / results band (homepage)
- Angka besar (verbatim): "99%"
- Kalimat (verbatim): "Quest Nutrition achieved a 99% increase in overall conversions."
- TIDAK ADA baris konteks tambahan (timeframe, baseline, sumber) — catatan Tole menandai ketiadaan ini sebagai kekurangan, tetapi aturan Moy melarang menambah: replika TIDAK menambahkan baris konteks.
- Angka "99%" ditampilkan STATIS sebagai teks — animasi count-up 0→99% di generation prompt Tole adalah instruksi format lama yang TIDAK teramati di situs asli; replika TIDAK membangun animasi count-up.

### 7.5 Closing CTA (homepage)
- Kalimat (verbatim): "Plant your flag. Work with Type & Grid Digital for beautiful work that delivers results."
- Satu tombol (verbatim): "See the results"
- TIDAK ADA elemen lain di blok ini yang tercatat (tidak ada form, tidak ada teks tambahan).

### 7.6 Footer (semua halaman)
- Tanpa heading kolom. Isi (verbatim, seperti teramati di Fase 0):
  - "Type & Grid Digital"
  - "Ugly birds, beautiful ideas"
  - Tautan sosial: LinkedIn, X, Instagram, Dribbble (URL tiap tautan TIDAK tercatat — tautan memakai "#" dengan komentar penjelas).
- Baris copyright / tahun / tautan legal: TIDAK tercatat — jangan dibangun.
- Footer TIDAK terekspos di text fetch Tole ("not verified") — isi di atas berasal dari Fase 0.

### 7.7 Halaman Work — /case-studies
- H1 (verbatim): "Work"
- Intro (verbatim): "We don't just create campaigns, we create movement. Explore our work and see how we've helped brands get seen, heard and remembered."
- Daftar case-study: ketujuh kartu dari section 7.3 (nama + tags, verbatim) ditampilkan lagi sebagai daftar lengkap halaman ini, DITAMBAH empat case-study yang URL-nya teramati di Fase 0 — /case-studies/birchwood, /case-studies/national-photographic, /case-studies/the-aa, /case-studies/virgin-money — yang nama tampilannya TIDAK tercatat. Nama tampilan keempatnya di replika diturunkan dari slug URL (Birchwood, National Photographic, The AA, Virgin Money) dan DITANDAI sebagai turunan slug, bukan teks terverifikasi; tags keempatnya tidak dibangun. KONFLIK set kartu (7 vs 4) dicatat di section 12.
- Tautan "View all projects" di homepage mengarah ke halaman ini.

### 7.8 Halaman About — /about
- H1 (verbatim): "About us"
- Intro (verbatim): "We're Type & Grid Digital — a digital creative and brand agency turning brands into movements. We believe great creative shouldn't just look good, it should work hard."
- Isi lebih lanjut (tim, sejarah, nilai, klien): TIDAK tercatat di kedua sumber — lihat section 12. Replika menampilkan H1 + intro + penanda; jangan karang isi About.

### 7.9 Halaman Services
- Daftar layanan (verbatim, seperti tercantum di Fase 0 — urutan seperti tercantum):
  1. Branding & Creative
  2. Creative Advertising
  3. AI Strategy & Marketing
  4. Websites & Digital
  5. Media Buying
  6. Animation & Motion
  7. Social Media
- H1/intro halaman Services TIDAK tercatat — replika memakai heading "Services" (label nav) + daftar di atas + penanda; jangan karang intro.
- URL halaman Services TIDAK tercatat — replika memakai services.html (pendekatan penamaan file, bukan URL terverifikasi).
- Catatan: catatan Tole menyebut struktur layanan "Strategy, Branding, Creative, plus AI strategy" dari halaman layanan yang ditemukan via pencarian — daftar Fase 0 (7 layanan) yang dipakai di build karena berasal dari observasi browser live yang lebih baru; perbedaan dicatat di section 12.

### 7.10 Halaman Results, AI Strategy, Reach Out (kerangka)
- Hanya nama nav-nya yang terverifikasi (Fase 0). H1, intro, dan isi TIDAK tercatat. Dibangun sebagai kerangka: header/nav + penanda "[Content … not recorded…]" + footer. Jangan karang isinya.

### 7.11 Halaman case-study individual (kerangka)
- Hanya URL-nya yang terverifikasi (Fase 0): /case-studies/birchwood, /case-studies/national-photographic, /case-studies/the-aa, /case-studies/virgin-money. Judul, isi, gambar, dan hasil TIDAK tercatat. Dibangun sebagai kerangka: header/nav + penanda + footer.

## 8. KOMPONEN & INTERAKSI
- Kartu case-study: gambar besar + nama proyek + 2–3 service tags; satu pola dipakai tujuh kali. Perilaku hover (scale gambar, panah) yang disarankan audit Tole TIDAK teramati — replika TIDAK membangun hover lift/scale; kartu ditampilkan statis.
- Tautan teks "View all projects": satu-satunya elemen navigasi sekunder di homepage.
- Band statistik: angka besar statis "99%" + satu kalimat (bukan odometer, bukan count-up — lihat 7.4).
- Tombol: "Play Video" (showreel) dan "See the results" (closing CTA). Perilaku klik "See the results" (tujuan tautan) TIDAK tercatat — di replika tombol memakai href="#" dengan komentar penjelas; jangan karang tujuan.
- Showreel: tombol "Play Video" — video tidak terputar saat Fase 0; di replika tombol tidak memutar apa pun (penanda).
- Dropdown/mega-menu: tidak ada yang tercatat. Filter/sort/pencarian di daftar case-study: tidak ada yang tercatat. Pagination/load more/infinite scroll: tidak ada yang tercatat. Accordion/tab/carousel: tidak ada yang tercatat.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 6 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Reveal section saat scroll | scroll | Section ("Featured case studies", band "99%", "Services", footer) muncul saat masuk tampilan; tidak ada scroll-jacking atau parallax yang teramati | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser) |
| 2 | Header tidak pinned saat scroll | scroll | Nav (WORK / ABOUT / SERVICES / RESULTS / AI STRATEGY) tersembunyi saat scroll ke bawah; hanya pill "REACH OUT" yang tersisa | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser) |
| 3 | Hero termuat tanpa preloader | load | Tidak ada teks/logo/counter preloader; hero awal putih kosong (satu gambar besar pending, 1804 × 361 px), setelah ~5 detik termuat: huruf raksasa "Creative" berisi kolase foto + disc/eyeball pink dengan tombol play hitam | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser) |
| 4 | Tidak ada gerakan kontinu | rest | Dua screenshot berjarak 5 detik setelah load identik; huruf kolase dan disc pink tidak bergerak; tidak ada marquee, counter, atau rotasi | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser) |
| 5 | Navigasi "View all projects" ke /case-studies | klik | Halaman berpindah ke /case-studies ("Work — Our work seamlessly blends creativity with conversions…"); nav WORK di-highlight pill kuning | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser) |
| 6 | Hover nav "WORK" | hover | Tidak ada perubahan terlihat di screenshot saat hover tautan nav "WORK" | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser) |
| 7 | Hover lift + scale gambar kartu case-study | hover | Klaim: kartu terangkat sedikit, gambar membesar halus, panah muncul — tidak terjadi saat hover kartu Verint (tidak ada perubahan terlihat) | tidak tercatat | TIDAK terverifikasi di observasi (live 23 Nov 2026; klaim dari catatan Tole / generation prompt lama) |
| 8 | Count-up angka "99%" 0→99% | scroll | Klaim: angka menghitung naik dari 0 ke 99% saat masuk viewport — angka "99%" adalah teks statis, tidak ada animasi counting yang terlihat | tidak tercatat | TIDAK terverifikasi di observasi (live 23 Nov 2026; klaim dari catatan Tole / generation prompt lama) |
| 9 | Fade-in headline hero saat load | load | Klaim: headline hero memudar masuk saat halaman dimuat — tidak ada fade yang tercatat saat observasi (hero awal putih kosong lalu termuat) | tidak tercatat | TIDAK terverifikasi di observasi (klaim dari catatan Tole / generation prompt lama) |
| 10 | Video showreel terputar | klik | Tombol "Play Video" memutar showreel | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Play Video" dan amati apakah video terputar, isi dan durasinya (tidak diklik saat observasi 23 Nov 2026 — aturan tanpa audio; Fase 0: video tidak terputar) |
| 11 | Hover tautan nav selain WORK | hover | Perubahan visual saat hover ABOUT / SERVICES / RESULTS / AI STRATEGY / REACH OUT | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap tautan nav dan amati perubahan visual |
| 12 | Alur REACH OUT / kontak | klik | Klik pill "REACH OUT" dan alur halaman/form kontak | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "REACH OUT" dan amati halaman/form kontak |
- State komponen: empty/no-data, loading, error, hover, aktif/nonaktif — TIDAK tercatat di kedua sumber.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di halaman yang teramati. Satu-satunya alur: navigasi — klik tautan nav → halaman terkait; klik "View all projects" → /case-studies; klik kartu case-study → halaman detail (URL hanya terverifikasi untuk 4 slug Fase 0).
- Tidak ada form yang dikirim saat observasi; tidak ada transaksi yang bisa diselesaikan. Halaman Reach Out (kontak) isinya tidak tercatat — alur kontak tidak dibangun.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Catatan Tole (tidak terverifikasi): grid kartu case-study adalah risiko utama — tujuh kartu gambar besar harus menumpuk satu kolom di mobile tanpa kehilangan service tags. Replika memakai fallback responsif dasar (grid menumpuk 1 kolom di bawah 720px, nav membungkus) — ini ASUMSI, bukan hasil observasi, dan dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada tombol CTA di hero; tidak ada tombol CTA di header (nav hanya tautan teks).
- Tidak ada testimonial/quote di homepage (terkonfirmasi di kedua sumber — Fase 0: "Tidak ada testimonial/quote ditemukan di homepage").
- Tidak ada strip logo klien di homepage — "trusted by Audible, Redbull…" hanya kalimat deskripsi galeri Lapa Ninja, BUKAN strip logo yang teramati; rekomendasi audit Tole untuk MENAMBAH strip logo (Audible, Red Bull, ESPN, Forbes) adalah instruksi format lama, BUKAN situs asli. Replika TIDAK membangun strip logo.
- Tidak ada form, kolom pencarian, keranjang, checkout, pricing di halaman yang teramati.
- Tidak ada popup, modal, atau banner cookie yang teramati selama kunjungan.
- Tidak ada newsletter signup yang teramati.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada mark/logo burung camar sebagai pembatas section — rekomendasi audit Tole ("add one restrained, repeatable brand motif, e.g. a seagull mark") adalah instruksi format lama, BUKAN situs asli. Replika TIDAK menambahkannya.
- Tidak ada baris konteks di bawah statistik "99%"; tidak ada filter kategori pada grid case-study; tidak ada animasi count-up pada "99%"; tidak ada lazy-load/responsive-image sebagai elemen visual (itu optimasi teknis, bukan elemen desain).
- Halaman di balik login tidak ada — tidak ada yang di-gate.
- Catatan format lama Tole (bagian "IMPROVEMENT RECOMMENDATIONS" dan "ROBUSTNESS" di generation prompt-nya) merekomendasikan MENAMBAH header CTA "Start a project", strip logo klien, baris konteks statistik, hover state kartu, dan animasi count-up/fade — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menerapkan satu pun dari rekomendasi itu. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK NAV: catatan Tole (text fetch tidak menampilkan nav) merekonstruksi nav (Work, Services, About, Contact + contact CTA); Fase 0 (browser live) mengamati nav Work, About, Services, Results, AI Strategy, Reach Out. Build mengikuti Fase 0. URL Services, Results, AI Strategy, Reach Out TIDAK tercatat.
- KONFLIK SHOWREEL: daftar section Tole TIDAK memuat showreel; Fase 0 mengamati showreel dengan tombol "Play Video". Build mengikuti Fase 0 (showreel dimasukkan). POSISI showreel relatif terhadap hero TIDAK terverifikasi — ditempatkan tepat setelah hero sebagai pendekatan. Isi/durasi/sumber video TIDAK terverifikasi (video tidak terputar saat Fase 0).
- KONFLIK ARSITEKTUR: generation prompt Tole menyebut "one single-page site"; Fase 0 memastikan multi-page. Build multi-page.
- KONFLIK SET CASE-STUDY: Tole mencatat 7 kartu featured (Verint, Clearco, Lyric, Dig Insights, Booksy, Audible Gifting Quiz, Lionsgate) dengan tags; Fase 0 mencatat 4 URL case-study (birchwood, national-photographic, the-aa, virgin-money) yang TIDAK SATU PUN cocok dengan ketujuh nama Tole. Kemungkinan keduanya adalah himpunan berbeda (featured vs daftar lengkap) atau halaman yang berbeda; perlu cek ulang live. Nama tampilan keempat slug (Birchwood, National Photographic, The AA, Virgin Money) diturunkan dari slug URL, BUKAN teks tampilan terverifikasi; tags keempatnya tidak tercatat.
- KONFLIK LAYANAN: Tole (via pencarian) menyebut struktur "Strategy, Branding, Creative, plus AI strategy"; Fase 0 mencatat 7 layanan (Branding & Creative, Creative Advertising, AI Strategy & Marketing, Websites & Digital, Media Buying, Animation & Motion, Social Media). Build mengikuti daftar Fase 0.
- "Trusted by Audible, Redbull, & other enterprise scale organizations…" — kalimat deskripsi GALERI Lapa Ninja, bukan teks live homepage yang terverifikasi; tidak dibangun sebagai teks homepage. Klaim "Based in Marquette, Michigan, USA" dan "Built on Next.js with Contentful CMS" — dari daftar tech-stack publik / profil publik (per catatan Tole), BUKAN dari teks live yang teramati; tidak dibangun di halaman mana pun.
- Semua nilai hex: PERKIRAAN VISUAL (Fase 0 hanya menyebut "krem terang + aksen lime"); tidak ada hex atau nama font yang dipublikasikan di sumber mana pun. Penempatan persis aksen lime (tombol/tautan mana) TIDAK tercatat.
- Isi halaman About selain H1 + intro (tim, sejarah, nilai, klien) TIDAK tercatat.
- H1/intro halaman Services, Results, AI Strategy, Reach Out TIDAK tercatat.
- Isi keempat halaman case-study individual TIDAK tercatat (hanya URL).
- Tujuan tautan tombol "See the results" TIDAK tercatat.
- URL tautan sosial footer (LinkedIn, X, Instagram, Dribbble) TIDAK tercatat.
- Judul halaman (title tag), perilaku header saat scroll, lebar container, jumlah kolom grid, radius sudut, bayangan, garis pemisah — TIDAK tercatat.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Layout tablet/mobile: belum terverifikasi.
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta: fotografi case-study tidak bisa disalin mentah — replika memakai stand-in gradien + nama proyek, dan mencatatnya sebagai perbedaan di laporan verifikasi.
