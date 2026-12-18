# SPESIFIKASI REPLIKA — Cinder Press 15 (cinderpress15.example)
# URL: https://cinderpress15.example
# JENIS SITUS: Portofolio (creative developer)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 — LIVE NOT VERIFIED (fetch kena
# rate-limit HTTP 429, situs live tidak pernah dimuat). Fase 0: 22 Nov 2026,
# 21:20–21:34 WIB (browser, live) — sumber utama.
# Catatan: TIDAK ADA nilai hex atau nama font yang dipublikasikan oleh situs atau
# galeri. Semua hex di bawah ini adalah PERKIRAAN VISUAL dari observasi Fase 0,
# ditandai di tiap tempat muncul. Warna dan tipografi di luar itu dideskripsikan
# dengan kata-kata saja, tidak dikarang.
# Sumber: ~/workspace/handoff-tole-98-sites/lapa-ninja/28-stas-bondar/prompt.md
# (catatan Fase 1 Tole) dan
# ~/workspace/replika-website-tole/lapa-fase-0-batch3-2026-11-22.md (Fase 0, situs 8).
# PENTING: catatan Tole untuk situs ini secara eksplisit LIVE NOT VERIFIED.
# Di mana Tole dan Fase 0 bertentangan, build mengikuti FASE 0 (observasi live).
# Konfliknya dicatat di section 12.

---

## 1. IDENTITAS
- Nama situs: Cinder Press 15
- URL: https://cinderpress15.example
- JENIS SITUS: Portofolio (creative developer) — portofolio personal seorang
  multidisciplinary freelancer / creative developer; situsnya sendiri adalah
  demonstrasi keahlian (efek canvas/WebGL, teks fisika, showcase interaktif).
- Entri galeri: Lapa Ninja — Published 2025-01-03 (Lapa Inspiration #11);
  halaman galeri: https://cinderpress15.example
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (fetch live gagal, HTTP 429);
  Fase 0: 22 Nov 2026, 21:20–21:34 WIB (browser, live).
- Sumber observasi: catatan Fase 1 Tole ditulis dari halaman galeri Lapa Ninja,
  roundup Lapa Inspiration #11, studi kasus Awwwards "Cinder Press 15 '25", dan
  liputan pendukung (blog Astro, Muzli, htmlburger) — BUKAN dari situs live;
  Fase 0 dari pembukaan homepage dan halaman Cases di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman.
- Homepage: https://cinderpress15.example (/)
- Halaman utama (terverifikasi di Fase 0, browser): CASES (/cases),
  CONTACTS (/contact), plus tombol "LET'S TALK" (mailto:hello@cinderpress15.example).
- Nav atas (terverifikasi di Fase 0): HOME (/), CASES (/cases), CONTACTS (/contact),
  tombol "LET'S TALK". Tidak ada dropdown/mega-menu yang teramati.
- Catatan: catatan Fase 1 Tole TIDAK memverifikasi label nav ("menu labels were
  not confirmed on the live site") — label nav di atas berasal dari Fase 0.
- Halaman login/paywall: tidak ada — tanpa login/paywall.
- Urutan replikasi (per Fase 0): Home, Cases, Contacts. Pada pass ini yang
  dibangun: homepage + Cases + Contacts sebagai kerangka bertanda (isi Contacts
  tidak tercatat — lihat section 12).
- Sifat konten: DINAMIS / BERBASIS CANVAS. Homepage adalah scene gelap bergaya
  WebGL yang ter-render HITAM POLOS di browser observasi (hanya teks hero yang
  terlihat); halaman Cases juga ter-render hitam di awal dan grid gambarnya baru
  muncul setelah ~15 detik. Tidak ada video, audio, peta, atau model 3D yang
  terlihat selain scene canvas. Tidak ada live data (harga/stok/feed) yang teramati.
  Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa.
  Tema: GELAP (latar hitam, aksen merah/oranye). Tidak ditemukan toggle
  gelap/terang.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai dari stylesheet)
- Canvas: hitam pekat, bukan hitam murni — perkiraan visual #0a0a0a.
- Teks utama: near-white — perkiraan visual #f2f2f2.
- Teks sekunder: abu terang — perkiraan visual #b8b8b8.
- Aksen: merah/oranye — perkiraan visual #ff3d00 — dipakai hemat (tombol
  "LET'S TALK" dan detail aksen). Nilai ini PERKIRAAN VISUAL dari observasi
  Fase 0, bukan nilai dari stylesheet.
- KONFLIK WARNA (lihat section 12): catatan Tole (studi kasus + liputan Muzli)
  melaporkan aksen hijau-kuning vivid / hijau vivid ("vivid yellow-green details",
  "vivid green as the accent"). Fase 0 live mengamati aksen MERAH/ORANYE.
  Build mengikuti Fase 0.
- Tidak ada warna lain yang teramati; tidak ada gradien yang teramati (scene
  canvas ter-render hitam polos, isinya tidak tercatat).

## 4. TIPOGRAFI
- Display: bold, oversized, sans-serif — dideskripsikan dalam studi kasus sebagai
  "bold, oversized display typography" (Lapa: "bold typography"). TIDAK ADA nama
  font yang dipublikasikan situs — jangan karang nama font.
- Berat: bold (seperti dideskripsikan) — jangan dibuat extra-bold/heavy.
- Isi/nav: sans-serif bersih yang lebih kecil untuk teks body, caption, dan
  navigasi (seperti dideskripsikan Tole; tidak terverifikasi live).
- Alignment hero: tidak tercatat persis (teks hero terlihat di atas canvas hitam;
  posisi rata kiri/kanan/tengah tidak tercatat) — lihat section 12.
- Radius sudut: tidak tercatat. Bayangan: tidak tercatat. Garis pemisah: tidak
  tercatat.

## 5. LAYOUT UMUM
- Full-bleed dark canvas; scene canvas menutupi halaman homepage.
- Header/nav minimal di atas canvas gelap.
- Hero memenuhi viewport: scene canvas hitam + teks besar + satu tombol.
- Halaman Cases: heading di atas, grid gambar berulang di bawahnya.
- Tidak ada container sempit yang teramati; lebar maksimum, padding sisi, dan
  jarak antar-section TIDAK tercatat — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — hanya yang teramati di Fase 0:
1. Header / nav (HOME, CASES, CONTACTS, tombol "LET'S TALK")
2. Hero — scene canvas gelap + "Creative Developer" / "Developer" / "Creative"
   + tombol "LET'S TALK". Tanpa subhead.
3. [Konten di bawah hero TIDAK TERLIHAT di Fase 0 — kanvas menutupi halaman.
   Section yang dilaporkan studi kasus (awards cube, about/process) dicatat di
   section 7.3 dan 12, bukan dibangun sebagai konten.]
4. Footer — [tidak ada heading kolom atau teks footer yang terlihat di homepage
   (kanvas menutupi halaman) — tidak dibangun.]

Halaman Cases (/cases):
1. Header / nav (sama seperti homepage)
2. Heading "Case studies by Cinder Press 15" (tanpa paragraf intro)
3. Grid gambar berulang — lima case
4. Footer — [tidak tercatat — tidak dibangun.]

Halaman Contacts (/contact):
1. Header / nav (sama seperti homepage)
2. [Isi TIDAK TERCATAT — halaman teridentifikasi dari nav tapi tidak dibuka
   saat Fase 0. Dibangun hanya sebagai kerangka bertanda.]

## 7. PER SECTION
### 7.1 Header / nav (semua halaman)
- Kiri: wordmark/logo — BENTUK DAN TEKSNYA TIDAK TERCATAT di kedua sumber
  (lihat section 12). Di replika dirender sebagai teks polos "Cinder Press 15"
  (nama situs) dan ditandai sebagai pendekatan, bukan hasil observasi.
- Tengah/kanan: tiga tautan teks, dalam urutan ini — HOME (/), CASES (/cases),
  CONTACTS (/contact).
- Tombol: "LET'S TALK" — mailto:hello@cinderpress15.example.
- Tidak ada: dropdown/mega-menu, kolom pencarian, ikon keranjang/akun,
  pengalih bahasa, toggle gelap/terang.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat —
  lihat section 12.

### 7.2 Hero (homepage)
- Latar: scene gelap bergaya WebGL (canvas) yang ter-render HITAM POLOS di
  browser observasi. ISI SCENE TIDAK TERCATAT — jangan dikarang. Di replika,
  hero ditampilkan sebagai halaman hitam dengan teks hero + penanda bahwa scene
  canvas tidak teramati isinya.
- Semua teks hero, persis kata per kata (terverifikasi Fase 0):
  - "Creative Developer"
  - "Developer"
  - "Creative"
- TANPA SUBHEAD — tidak ada teks subhead di hero.
- Tombol: "LET'S TALK" (satu-satunya tombol di hero; mailto:hello@cinderpress15.example).
- Efek teks fisika (DILAPORKAN STUDI KASUS, tidak terverifikasi live): "The text
  appears normal but breaks apart as users scroll" — teks tampil normal saat
  diam, pecah saat scroll, lalu kembali utuh (Matter.js + GSAP). Keadaan akhir
  yang bisa dibaca adalah ketiga baris di atas — jangan bekukan teks acak
  tengah animasi sebagai teks final.
- Simulasi fluida (DILAPORKAN STUDI KASUS, tidak terverifikasi live): "a subtle
  fluid simulation runs beneath the whole site" — efek halus di bawah seluruh
  situs.

### 7.3 Konten homepage di bawah hero (DILAPORKAN STUDI KASUS — tidak terverifikasi live)
Bagian ini TIDAK terlihat di Fase 0 (kanvas menutupi halaman). Yang ada di
bawah ini adalah kutipan verbatim dari studi kasus Awwwards "Cinder Press 15 '25"
dan halaman galeri Lapa, seperti dicatat Tole — BUKAN hasil observasi live.
Di replika, bagian ini HANYA ditandai dengan penanda, bukan dibangun sebagai
konten situs:
- Copy galeri (verbatim, dari halaman galeri Lapa): "An award-winning
  multidisciplinary freelancer that is competent in solving tasks of any level:
  from designing a unique design concept to creating advanced animation."
- KONFLIK: kalimat galeri di atas TIDAK muncul sebagai teks hero di observasi
  live Fase 0 (hero live hanya tiga baris di 7.2, tanpa subhead). Lihat
  section 12.
- Cases (studi kasus): "What began as a standard grid evolved into a playful,
  interactive showcase featuring independently scrolling columns" — KONFLIK
  dengan observasi live Fase 0 (grid gambar berulang, lihat 7.4). Build
  mengikuti Fase 0.
- Awards — interactive 3D cube (studi kasus): "Visitors encounter a complex
  feature: a 3D cube highlighting awards. The cube uses CSS 3D transforms and
  GSAP for animations, reacting to scroll and mouse movements."
- Riwayat awards (dari catatan publik, bukan situs live): Awwwards Site of the
  Day untuk portofolio Cinder Press 15 (Apr 2022), CSS Design Awards Site of the
  Day (Jun 2023, Portfolio 2.0), GSAP Site of the Week / Site of the Month
  untuk versi '25.
- About / process (studi kasus): "how can I share not just my work, but also
  my thought process?" dan "a portfolio that does more than display my work —
  it demonstrates my approach to web development through every interaction."
- Penulis (studi kasus): "This is the fifth portfolio I've created for myself…
  each new folio takes longer to complete than the last" dan versi '25 memakan
  "more than a year of late nights, iterative design". Design direction oleh
  Den Potapov. Dibangun dengan Astro + GSAP + Three.js.
- Versi sebelumnya (dilaporkan liputan Muzli + htmlburger, bukan live): latar
  hitam dengan detail hijau-kuning vivid dan dua mode — "casual" (black
  background with green details) dan "fancy" (green background with black
  interface elements); foto portrait animasi dengan efek pixel-distortion saat
  hover; falling letters.

### 7.4 Halaman Cases (/cases)
- Heading (verbatim): "Case studies by Cinder Press 15"
- TANPA PARAGRAF INTRO — tidak ada teks pengantar di bawah heading.
- Grid gambar berulang — lima case, dalam urutan ini (verbatim):
  - "# 001 Runway"
  - "# 002 Depo Studio"
  - "# 003 Dima Kutsenko"
  - "# 004 Orb Space"
  - "# 005 Bulletproof"
- Pola tiap kartu: area gambar + label bernomor "# 00N" + judul case. Isi tiap
  gambar TIDAK TERCATAT (gambar hanya terlihat sebagai grid setelah ~15 detik)
  — di replika dipakai stand-in gelap dan dicatat sebagai perbedaan.
- Perilaku muat: halaman ter-render hitam di awal; grid gambar baru muncul
  setelah ~15 detik (kemungkinan lazy-load / efek masuk yang lambat).
- Apakah tiap kartu menaut ke halaman studi kasus TIDAK TERCATAT — lihat
  section 12. Di replika, kartu tidak diberi tautan (jangan karang tujuan tautan).
- Tidak ada: filter kategori, sort, pagination, "load more" yang teramati.

### 7.5 Halaman Contacts (/contact)
- Teridentifikasi dari nav. TIDAK DIBUKA saat Fase 0 — tidak ada satu pun teks,
  form, atau kontak halaman ini yang tercatat.
- Satu-satunya kontak terverifikasi di situs ini adalah tombol "LET'S TALK"
  (mailto:hello@cinderpress15.example) di nav — itu tautan nav, bukan isi halaman
  Contacts.
- Di replika, halaman ini hanya kerangka: header/nav yang sama + penanda bahwa
  isinya tidak terobservasi. JANGAN bangun form, alamat, atau tautan sosial
  untuk halaman ini.

### 7.6 Footer
- TIDAK ADA heading kolom atau teks footer yang terlihat di homepage (kanvas
  menutupi halaman). Tidak ada baris copyright, tautan legal, kredit, email,
  atau sosial media footer yang tercatat di kedua sumber.
- Di replika, footer tidak dibangun — hanya penanda.

## 8. KOMPONEN & INTERAKSI
- Nav: tiga tautan teks + tombol "LET'S TALK" (mailto). Tidak ada dropdown.
- Hero: scene canvas gelap (WebGL-style) + tiga baris teks display + tombol
  "LET'S TALK". Teks fisika: tampil normal saat diam, pecah saat scroll, kembali
  utuh — DILAPORKAN studi kasus (Matter.js + GSAP), tidak terverifikasi live.
  Di replika, efek pecah-saat-scroll diterapkan ringan dan SELALU berakhir
  menjadi teks normal yang bisa dibaca; dengan reduced-motion, teks statis.
- Simulasi fluida di bawah seluruh situs — DILAPORKAN studi kasus, tidak
  terverifikasi live; tidak terlihat di browser observasi (scene hitam polos).
  Di replika tidak dibangun sebagai efek yang berfungsi (tidak teramati).
- Awards cube 3D interaktif (CSS 3D + GSAP, bereaksi terhadap scroll dan mouse)
  — DILAPORKAN studi kasus, tidak terverifikasi live; tidak dibangun di replika
  (bukan konten teramati).
- Cases: grid gambar berulang (Fase 0) — BUKAN kolom yang scroll independen
  (studi kasus). Build mengikuti Fase 0. Grid muncul setelah ~15 detik di live;
  di replika grid tampil langsung (tanpa menunda 15 detik) — lihat laporan
  verifikasi.
- Pixel-distortion hover pada foto portrait hero + falling letters — dilaporkan
  untuk VERSI SEBELUMNYA (htmlburger), tidak terverifikasi untuk versi live
  saat ini; tidak dibangun.
- State komponen: empty/no-data, loading, error, hover, aktif/nonaktif —
  TIDAK tercatat. Filter/sort/search — tidak ada yang tercatat.
- Pagination/load more/infinite scroll — tidak tercatat di halaman Cases.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 19 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Intro layar hitam lalu hero fade/scramble-in | load | URL termuat sekaligus, tetapi paint pertama layar hitam polos tanpa teks preloader atau spinner; hero (grid angka merah, wordmark outline raksasa "Cinder Press 15", pill merah "MENU" dan "LET'S TALK") lalu fade/scramble-in; pada reload berikutnya intro hitam yang sama berulang, dengan heading masih mid-scramble pada +6 detik; nav bisa dipakai begitu pill muncul | ~5 detik layar hitam, lalu ~5 detik fade/scramble-in; nav bisa dipakai ~5–10 detik setelah navigasi; durasi scramble persis tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 2 | Letter-scramble heading berputar berulang | auto / masuk viewport | Heading menjalankan efek letter-scramble yang berputar berulang — contoh "Building Loopsii for freelancers" tertangkap mid-cycle sebagai "B u i l k h l f s l h t s i i f o r f c o r e y r e h r s", lalu resolve dan scramble lagi saat masuk kembali ke viewport; "Nominee Independent of the Year '25 by Awwwards" dan label "Telegram"/"WhatsApp" scramble dengan cara yang sama | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 3 | Rolling counter grid angka merah | auto | Nilai grid angka merah berubah antar screenshot sementara posisi tetap — nilai kanan atas berputar 950 → 185 → 589/654/719; rolling counter lambat | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 4 | Kolase gambar halftone fade-in di kanan atas | load / rest | Kolase gambar halftone fade-in di kanan atas selama ~10 detik pertama saat diam; pada satu titik menampilkan motif glitch "404" dekoratif | ~10 detik; easing tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 5 | Pill "MENU" dan "LET'S TALK" pinned dan invert warna | scroll | Pill tetap fixed kiri atas sepanjang scroll, membalik warna (merah di hitam → putih di merah) mengikuti section di belakangnya | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 6 | Huruf "Creative Developer" tersebar saat scroll (teks fisika hero) | scroll | Scroll hero pinned yang panjang menyebar huruf-huruf "Creative Developer" ke seluruh viewport (berotasi, melayang terpisah); ini bentuk teramati dari teks fisika yang dilaporkan studi kasus (tampil normal saat diam, pecah saat scroll, lalu kembali utuh) — mekanisme Matter.js + GSAP tidak terverifikasi | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026; laporan studi kasus Awwwards — bentuk scroll-nya terverifikasi live, mekanismenya tidak) |
| 7 | Wordmark outline raksasa "Cinder Press 15" bergeser/menskala saat scroll | scroll | Wordmark outline raksasa "Cinder Press 15" bergeser dan berskala mengikuti scroll; saat diam terpotong sebagian di tepi bawah viewport | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 8 | Kolase foto halftone masuk diagonal di kanan atas | scroll | Kolase foto halftone bergeser masuk secara diagonal di kanan atas saat scroll hero pinned | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 9 | Wipe hijau-olive layar penuh | scroll | Setelah hero pinned, wipe hijau-olive layar penuh menutupi viewport | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 10 | Ruangan kubus 3D scroll-driven (awards cube) | scroll | Ruangan kubus 3D yang digerakkan scroll (merah, lalu hitam) berisi panel berulang "Nominee Independent of the Year '25" / "Now building Loopsii" yang dilewati kamera saat scroll; ini bentuk teramati dari awards cube 3D yang dilaporkan studi kasus — reaksi terhadap mouse tidak teramati | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026; laporan studi kasus Awwwards — bentuk scroll-nya terverifikasi live, reaksi mouse tidak) |
| 11 | Marquee gambar case | scroll | Marquee gambar case muncul dalam urutan scroll setelah ruangan kubus 3D, sebelum kontak/footer | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 12 | Pill nav "CASES" putih → merah saat hover | hover | Pill nav "CASES" berubah putih → merah saat hover (jelas, instan) | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 13 | "MENU" mengembangkan nav di tempat | klik | Klik "MENU" seketika mengembangkan nav di tempat — pill putih "HOME", "CASES", "CONTACTS" muncul di sampingnya, tanpa panel overlay | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 14 | Transisi cube-flip 3D layar penuh ke /cases | klik | Klik "CASES" bernavigasi ke /cases lewat transisi cube-flip 3D layar penuh; masih mid-flip ~1 detik setelah klik, settle dalam 5 detik | masih mid-flip ~1 detik setelah klik, settle dalam 5 detik; durasi persis tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 15 | Kolom /cases auto-scroll vertikal (kolom scroll independen) | auto | /cases adalah grid staggered lima kartu (#001 Runway, #002 Depo Studio, #003 Dima Kutsenko, #004 Orb Space, #005 Bulletproof), diduplikasi untuk loop, yang kolomnya auto-scroll vertikal saat diam; ini bentuk teramati dari "independently scrolling columns" yang dilaporkan studi kasus | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026; laporan studi kasus Awwwards — bentuk auto-scroll-nya terverifikasi live) |
| 16 | Wipe "blinds" bar krem vertikal ke halaman case | klik | Klik "Runway" bernavigasi ke /cases/runway di balik wipe "blinds" bar krem vertikal; halaman case settle dalam 5 detik di latar krem dengan label merah tersebar, heading raksasa "Runway" dan foto pesawat, plus link "Visit Live Site" dan footer "Depo Studio Next Project" | halaman case settle dalam 5 detik; durasi persis tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 17 | Hover link footer "Telegram"/"WhatsApp" — tidak ada perubahan terlihat | hover | Hover link footer "Telegram"/"WhatsApp" tidak menunjukkan perubahan terlihat | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026 — ketiadaan perubahan teramati) |
| 18 | Hover kartu case "Runway" di /cases — tidak ada efek hover berbeda | hover | Hover kartu case "Runway" di /cases tidak menunjukkan efek hover yang berbeda; grid terus auto-scroll | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026 — ketiadaan efek teramati) |
| 19 | Elemen video di halaman case Runway tidak main | load | Halaman /cases/runway mengekspos elemen video yang dilaporkan "Unable to play media." [disabled] — video yang tidak main; tidak ada video autoplay di homepage | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 20 | Grid Cases muncul setelah ~15 detik | load | Halaman Cases ter-render hitam di awal; grid gambar baru muncul setelah ~15 detik (klaim Fase 0) | tidak tercatat | TIDAK terverifikasi di observasi (sumber: observasi Chrome 23 Nov 2026 — /cases settle dalam 5 detik setelah transisi cube-flip, tanpa penundaan 15 detik yang teramati) |
| 21 | Simulasi fluida di bawah seluruh situs | auto | Simulasi fluida halus berjalan di bawah permukaan seluruh halaman (klaim studi kasus) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati homepage live dengan WebGL berfungsi dan catat apakah ada simulasi fluida di bawah permukaan halaman |
| 22 | Pixel-distortion hover pada foto portrait + falling letters | hover | Foto portrait hero terdistorsi pixel saat hover; huruf-huruf jatuh (dilaporkan untuk versi sebelumnya) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati foto portrait hero live dan hover-nya, serta apakah ada huruf jatuh; catat apakah efek ini ada di versi live saat ini |
| 23 | Audio via tombol "UNMUTE" | klik | Tombol "UNMUTE" ada di homepage; perilaku audio saat diklik tidak diketahui | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "UNMUTE" (dengan izin audio) dan catat apakah audio main, jenisnya, dan kontrolnya |
| 24 | Hasil klik "LET'S TALK", "VISIT LOOPSII", "Open the Loopsii page" | klik | Tujuan/perilaku klik ketiga tautan/tombol ini tidak diketahui | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik masing-masing dan catat tujuan (mailto, URL, halaman) serta transisinya |
| 25 | Daftar awards (AWWWARDS SOTD / DEV AWARD, contoh "LOLO | APR '26", "CIRIDAE | FEB '26") | auto / scroll | Entri awards ada di data halaman tetapi tidak pernah terlihat secara visual; gerakan/animasi daftar ini tidak diketahui | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage sampai daftar awards terlihat dan catat entri serta animasinya |
| 26 | Halaman case selain Runway (Depo Studio, Dima Kutsenko, Orb Space, Bulletproof) | klik | Isi dan animasi halaman case selain Runway tidak diketahui | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka tiap halaman case dan catat transisi, layout, dan animasinya |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian. Satu-satunya alur:
  navigasi — klik tautan nav → halaman terkait; klik "LET'S TALK" → mailto:
  hello@cinderpress15.example (membuka aplikasi email pengguna, bukan halaman situs).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat
  observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (browser Fase 0). Layout tablet dan mobile BELUM
  TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Catatan Tole (tidak terverifikasi): interaksi desktop-first (teks fisika, cube
  3D, kolom Cases multi-scroll) membutuhkan fallback mobile yang disengaja —
  tidak ada fallback yang teramati.

## 11. YANG TIDAK ADA
- Tidak ada subhead di hero (hanya tiga baris teks + tombol "LET'S TALK").
- Tidak ada paragraf intro di halaman Cases.
- Tidak ada teks footer yang teramati (tidak ada heading kolom, copyright,
  tautan legal, kredit, atau sosial footer).
- Tidak ada form, kolom pencarian, keranjang, atau checkout.
- Tidak ada popup, modal, atau banner cookie yang teramati.
- Tidak ada newsletter signup yang teramati.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada testimonial/quote yang teramati.
- Tidak ada video, audio, peta, atau embed di luar scene canvas.
- Halaman Contacts: isinya tidak ada yang tercatat (halaman tidak dibuka).
- PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole
  menginstruksikan SATU HALAMAN dengan nav (Work/Cases, Awards, About, Contact),
  hero berisi kalimat galeri + portrait dengan pixel-distortion, section Cases
  dengan kolom scroll independen + "clearly placeholder case titles", awards
  cube 3D yang berfungsi, section About, dan contact block dengan social links.
  Itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang
  menambah/mengubah: replika TIDAK membangun satu halaman (aslinya multi-page),
  TIDAK memakai label nav karangan, TIDAK menaruh kalimat galeri sebagai hero,
  TIDAK membangun cube/about/contact block yang tidak terverifikasi live, dan
  TIDAK memakai judul case placeholder (judul case live tercatat di Fase 0).
  Penyimpangan sadar ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK AKSEN WARNA: Tole (studi kasus + Muzli) melaporkan aksen hijau-kuning
  vivid / hijau vivid; Fase 0 (browser live, 22 Nov 2026) mengamati aksen
  MERAH/ORANYE. Build mengikuti Fase 0. Kemungkinan: versi situs berubah, atau
  aksen berbeda per section; perlu cek ulang live.
- KONFLIK LAYOUT CASES: studi kasus menyebut "independently scrolling columns";
  Fase 0 mengamati grid gambar berulang. Build mengikuti Fase 0 (grid).
  Kemungkinan: kolom independen adalah konsep awal yang berubah, atau hanya
  terlihat setelah interaksi/scroll; perlu cek ulang live.

- KONFLIK VIDEO RUNWAY (observasi Chrome 23 Nov 2026): spesifikasi/laporan sebelumnya menyatakan tidak ada video di luar scene canvas; halaman case /cases/runway ternyata mengekspos elemen video yang dilaporkan "Unable to play media." [disabled] — video ada tetapi tidak main. Perlu observasi ulang apakah video itu memang rusak/nonaktif atau hanya gagal di browser observasi.
- KONFLIK GRID CASES ~15 DETIK (observasi Chrome 23 Nov 2026): Fase 0 mencatat grid Cases baru muncul setelah ~15 detik; di Chrome 23 Nov /cases settle dalam 5 detik setelah transisi cube-flip, tanpa penundaan 15 detik yang teramati. Penundaan itu mungkin artefak browser/GPU observasi Fase 0, atau perilaku muat yang berubah; perlu cek ulang live.
- KONFLIK SCRAMBLE PERMANEN (observasi Chrome 23 Nov 2026): heading "Nominee Independent of the Year '25" tetap permanen mid-scramble di accessibility tree bahkan saat terlihat resolve secara visual — scramble tampaknya berjalan terus, bukan animasi sekali jalan yang berakhir di teks final.
- OBSERVASI 23 NOV 2026 (Chrome Jo, cinderpress15.example — menyelesaikan sebagian §12 lama): footer kini teramati — "Drop me a line: Telegram / WhatsApp", "copy: hello@cinderpress15.example", "Social Media: Awwwards / LinkedIn / X | Twitter", "Cinder Press 15 © 2026"; kartu case MENAut ke halaman studi kasus — "Runway" membuka /cases/runway (latar krem, label merah tersebar, heading raksasa "Runway", foto pesawat, link "Visit Live Site", footer "Depo Studio Next Project"); wordmark hero kini teramati sebagai outline raksasa "Cinder Press 15" yang terpotong sebagian di tepi bawah viewport saat diam; kolase kanan atas sempat menampilkan motif glitch "404" dekoratif; awards cube dan kolom Cases independen kini terverifikasi dalam bentuk ruangan kubus 3D scroll-driven dan kolom auto-scroll (lihat §8A baris 10 dan 15). Masih belum teramati: audio "UNMUTE", klik "LET'S TALK"/"VISIT LOOPSII"/"Open the Loopsii page", daftar awards secara visual, halaman case selain Runway, dan durasi/easing persis scramble, cube-flip, dan wipe.
- KONFLIK TEKS HERO: kalimat galeri "An award-winning multidisciplinary
  freelancer that is competent in solving tasks of any level: from designing a
  unique design concept to creating advanced animation." (verbatim dari halaman
  galeri Lapa) TIDAK muncul di hero live Fase 0 — hero live hanya tiga baris
  "Creative Developer" / "Developer" / "Creative", tanpa subhead. Kalimat itu
  mungkin ada di section lain (mis. About) atau hanya copy galeri; perlu cek
  ulang live. Build mengikuti Fase 0.
- KONFLIK NAV: Tole tidak memverifikasi label nav; Fase 0 memverifikasi
  HOME / CASES / CONTACTS + "LET'S TALK". Build mengikuti Fase 0.
- ISI SCENE CANVAS homepage: ter-render hitam polos di browser observasi —
  isi scene WebGL (bentuk, warna, gerakan) TIDAK TERCATAT. Jangan dikarang.
  Di replika, hero adalah halaman hitam + teks + penanda.
- KONTEN HOMEPAGE DI BAWAH HERO: tidak terlihat di Fase 0 (kanvas menutupi
  halaman). Apakah awards cube, about/process, dan section lain ada di homepage
  live saat ini TIDAK TERVERIFIKASI — hanya dilaporkan studi kasus. Perlu scroll
  homepage live sampai bawah.
- FOOTER: tidak ada teks footer yang tercatat di kedua sumber (homepage
  tertutup kanvas; halaman Cases tidak mencatat footer). Baris copyright,
  email, sosial, tautan legal — semuanya belum pasti.
- HALAMAN CONTACTS (/contact): teridentifikasi dari nav tapi TIDAK DIBUKA —
  seluruh isinya belum pasti (teks, form, kontak, sosial).
- WORDMARK/LOGO header: bentuk dan teksnya tidak tercatat di kedua sumber.
  Replika memakai teks polos "Cinder Press 15" sebagai pendekatan — bukan hasil
  observasi.
- LOADER/PRELOADER: tidak disebutkan di kedua sumber — tidak terverifikasi
  apakah ada; jangan asumsikan.
- Judul halaman (title tag): tidak tercatat di kedua sumber.
- Perilaku header saat scroll (fixed? menyusut? hilang?): tidak tercatat.
- Alignment hero (rata kiri/kanan/tengah) dan posisi persis tombol "LET'S TALK"
  di hero: tidak tercatat rinci.
- Isi gambar kelima case (Runway, Depo Studio, Dima Kutsenko, Orb Space,
  Bulletproof): tidak tercatat — hanya label bernomor + judul yang terlihat.
- Apakah kartu case menaut ke halaman studi kasus (dan URL-nya): tidak tercatat.
- Lebar maksimum, padding sisi, jarak antar-section, radius sudut, garis
  pemisah: tidak tercatat.
- Layout tablet/mobile: belum terverifikasi.
- Semua nilai hex: PERKIRAAN VISUAL dari observasi Fase 0, bukan nilai dari
  stylesheet. Tidak ada nama font yang dipublikasikan situs.
- Foto/gambar berhak cipta: gambar case dan scene canvas tidak bisa disalin
  mentah — replika memakai stand-in gelap, dicatat sebagai perbedaan di
  laporan verifikasi.
- Konten dinamis: scene canvas adalah konten dinamis; yang direplikasi adalah
  keadaan teramati saat observasi (22 Nov 2026), bukan live.
- Versi situs: galeri Lapa mengkurasi versi '25; liputan Muzli/htmlburger
  menggambarkan versi SEBELUMNYA (mode casual/fancy, portrait distortion).
  Spesifikasi dan build mengikuti LIVE SITE SAAT INI (22 Nov 2026) sejauh
  teramati di Fase 0; detail versi lama hanya dicatat sebagai laporan, bukan
  dibangun.
